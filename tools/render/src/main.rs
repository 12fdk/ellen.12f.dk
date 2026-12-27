//! Path tracer for the boards and marbles on the landing page.
//!
//!   render board <shape> <empty|start|won> <px> <spp> <out.png>   overhead, transparent
//!   render tilt  <shape> <empty|start|won> <w> <h> <spp> <out.png> perspective, transparent
//!   render marble <variant> <px> <spp> <out.png>                   one marble, no shadow
//!   render shadow <px> <spp> <out.png>                             its shadow on the board
//!
//! One unit = the distance between two holes. The board top is z = 0, the light comes
//! from the top left. The layout numbers (extent, positions) are repeated in
//! src/game/layout.ts, so change both together.

use std::f32::consts::PI;
use std::ops::{Add, Mul, Sub};

#[derive(Clone, Copy, Debug)]
struct V(f32, f32, f32);
impl Add for V { type Output = V; fn add(self, o: V) -> V { V(self.0 + o.0, self.1 + o.1, self.2 + o.2) } }
impl Sub for V { type Output = V; fn sub(self, o: V) -> V { V(self.0 - o.0, self.1 - o.1, self.2 - o.2) } }
impl Mul<f32> for V { type Output = V; fn mul(self, k: f32) -> V { V(self.0 * k, self.1 * k, self.2 * k) } }
impl Mul<V> for V { type Output = V; fn mul(self, o: V) -> V { V(self.0 * o.0, self.1 * o.1, self.2 * o.2) } }
impl V {
    fn dot(self, o: V) -> f32 { self.0 * o.0 + self.1 * o.1 + self.2 * o.2 }
    fn len(self) -> f32 { self.dot(self).sqrt() }
    fn norm(self) -> V { self * (1.0 / self.len().max(1e-9)) }
    fn cross(self, o: V) -> V { V(self.1 * o.2 - self.2 * o.1, self.2 * o.0 - self.0 * o.2, self.0 * o.1 - self.1 * o.0) }
}

struct Rng(u64);
impl Rng {
    fn f(&mut self) -> f32 {
        self.0 ^= self.0 << 13; self.0 ^= self.0 >> 7; self.0 ^= self.0 << 17;
        ((self.0 >> 40) as f32) / 16777216.0
    }
}

// ---------- board shapes ----------

fn grid(s: &str) -> i32 { match s { "english" | "european" => 7, "triangle" => 5, "strip" => 3, _ => 9 } }

fn valid(s: &str, r: i32, c: i32) -> bool {
    let n = grid(s);
    if r < 0 || c < 0 || r >= n || c >= n { return false; }
    match s {
        "english" => !((r < 2 || r > 4) && (c < 2 || c > 4)),
        "european" => match r { 0 | 6 => (2..=4).contains(&c), 1 | 5 => (1..=5).contains(&c), _ => true },
        "triangle" => c <= r,
        "strip" => r == 1,
        "diamond" => (r - 4).abs() + (c - 4).abs() <= 4,
        "plus" => (3..=5).contains(&c) || (3..=5).contains(&r),
        "circle" => (r - 4).pow(2) + (c - 4).pow(2) <= 16,
        _ => r == 4 || c <= 4 - (r - 4).abs(),
    }
}

/// Half the width of the picture, in units. Room for the shadow is included.
fn extent(s: &str) -> f32 { match s { "triangle" => 4.0, "strip" => 2.4, "diamond" => 6.5, "english" | "european" => 5.0, _ => 6.0 } }

fn place(s: &str, r: i32, c: i32) -> (f32, f32) {
    let m = (grid(s) - 1) as f32 / 2.0;
    if s == "triangle" { (c as f32 - r as f32 / 2.0, (r as f32 - 2.0) * 0.866 + 0.42) } else { (c as f32 - m, r as f32 - m) }
}

const HOLE_R: f32 = 0.42;
const HOLE_Z: f32 = 0.2466;
const BALL_R: f32 = 0.39;
const BALL_Z: f32 = 0.2166;
const THICK: f32 = 0.62;

struct Scene { shape: String, holes: Vec<(f32, f32)>, balls: Vec<(f32, f32, f32)>, slab: bool, h: f32 }

impl Scene {
    fn new(shape: &str, state: &str) -> Scene {
        let n = grid(shape);
        let e = if n == 5 { (0, 0) } else { (n / 2, n / 2) };
        let (mut holes, mut balls) = (vec![], vec![]);
        for r in 0..n { for c in 0..n { if valid(shape, r, c) {
            let p = place(shape, r, c);
            holes.push(p);
            let on = match state { "start" => (r, c) != e, "won" => (r, c) == e, _ => false };
            if on { balls.push((p.0, p.1, (r * 31 + c * 17) as f32)); }
        } } }
        Scene { shape: shape.into(), holes, balls, slab: true, h: (n - 1) as f32 / 2.0 + 1.22 }
    }

    fn outline(&self, x: f32, y: f32) -> f32 {
        let (ax, ay) = (x.abs(), y.abs());
        match self.shape.as_str() {
            "flat" => -10.0,
            "triangle" => {
                // rounded equilateral triangle, centre of the holes at y = 0.42 + ...
                let k = 3f32.sqrt();
                let rr = 0.55; let s = 3.42 - rr;
                let (mut px, mut py) = (x.abs() - s, -(y - 0.92) + s / k);
                if px + k * py > 0.0 { let t = (px - k * py) / 2.0; py = (-k * px - py) / 2.0; px = t; }
                px -= px.clamp(-2.0 * s, 0.0);
                -(px * px + py * py).sqrt() * py.signum() - rr
            }
            "strip" => { let rr = 0.3; let (a, b) = (ax - 1.75 + rr, ay - 0.78 + rr); a.max(b).min(0.0) + (a.max(0.0).powi(2) + b.max(0.0).powi(2)).sqrt() - rr }
            "diamond" => { let rr = 0.45; (ax + ay - (5.62 - rr * 1.414)) * 0.7071 - rr }
            _ => {
                let h = self.h; let cut = 2.0 * h * 0.2;
                let b = (ax - h).max(ay - h).max((ax + ay - (2.0 * h - cut)) * 0.7071);
                b
            }
        }
    }

    fn near_hole(&self, x: f32, y: f32) -> Option<(f32, f32)> {
        self.holes.iter().copied().min_by(|a, b| ((a.0 - x).powi(2) + (a.1 - y).powi(2)).total_cmp(&((b.0 - x).powi(2) + (b.1 - y).powi(2))))
    }

    fn board(&self, p: V) -> f32 {
        let d2 = self.outline(p.0, p.1);
        let r = 0.13;
        let (a, b) = (d2 + r, (p.2 + THICK / 2.0).abs() - THICK / 2.0 + r);
        let mut d = a.max(b).min(0.0) + (a.max(0.0).powi(2) + b.max(0.0).powi(2)).sqrt() - r;
        if d < 0.6 {
            // the groove that catches the marbles you have taken
            if self.shape != "flat" && self.shape != "strip" {
                let g = ((d2 + 0.4).powi(2) + (p.2 - 0.05).powi(2)).sqrt() - 0.13;
                d = smax(d, -g, 0.04);
            }
            if let Some(c) = self.near_hole(p.0, p.1) {
                let s = (p - V(c.0, c.1, HOLE_Z)).len() - HOLE_R;
                d = smax(d, -s, 0.05);
            }
        }
        d
    }

    /// Nearest hit: (distance, 0 board / 1 ball / 2 ground, ball index)
    fn hit(&self, o: V, d: V, ground: bool) -> Option<(f32, u8, usize)> {
        let mut best: Option<(f32, u8, usize)> = None;
        for (i, b) in self.balls.iter().enumerate() {
            let oc = o - V(b.0, b.1, BALL_Z);
            let bb = oc.dot(d); let q = bb * bb - (oc.dot(oc) - BALL_R * BALL_R);
            if q > 0.0 { let t = -bb - q.sqrt(); if t > 1e-3 && best.map_or(true, |x| t < x.0) { best = Some((t, 1, i)); } }
        }
        if ground && d.2 < 0.0 {
            let t = (-THICK - o.2) / d.2;
            if t > 1e-3 && best.map_or(true, |x| t < x.0) { best = Some((t, 2, 0)); }
        }
        if self.slab {
            // march only between z = 0.02 and the bottom
            let far = best.map_or(1e9, |x| x.0);
            let mut t = 1e-3f32;
            if o.2 > 0.02 { if d.2 >= 0.0 { return best; } t = t.max((0.02 - o.2) / d.2); }
            for _ in 0..160 {
                let p = o + d * t;
                if t > far || p.2 > 0.05 && d.2 > 0.0 || p.2 < -THICK - 0.05 { break; }
                let s = self.board(p);
                if s < 0.0008 { return Some((t, 0, 0)); }
                t += s.max(0.0012) * 0.85;
            }
        }
        best
    }

    fn normal(&self, p: V) -> V {
        let e = 0.002;
        let f = |v: V| self.board(v);
        V(f(p + V(e, 0., 0.)) - f(p - V(e, 0., 0.)), f(p + V(0., e, 0.)) - f(p - V(0., e, 0.)), f(p + V(0., 0., e)) - f(p - V(0., 0., e))).norm()
    }
}

fn smax(a: f32, b: f32, k: f32) -> f32 { let h = (k - (a - b).abs()).max(0.0) / k; a.max(b) + h * h * k * 0.25 }

// ---------- wood ----------

fn hash(x: i32, y: i32, z: i32) -> f32 {
    let mut h = (x.wrapping_mul(374761393)).wrapping_add(y.wrapping_mul(668265263)).wrapping_add(z.wrapping_mul(2147483647 ^ 0x5bd1e995)) as u32;
    h = (h ^ (h >> 13)).wrapping_mul(1274126177); h ^= h >> 16; h = h.wrapping_mul(0x85ebca6b); h ^= h >> 13;
    (h & 0xffffff) as f32 / 16777215.0
}
fn noise(p: V) -> f32 {
    let (ix, iy, iz) = (p.0.floor(), p.1.floor(), p.2.floor());
    let s = |t: f32| t * t * t * (t * (t * 6.0 - 15.0) + 10.0);
    let (fx, fy, fz) = (s(p.0 - ix), s(p.1 - iy), s(p.2 - iz));
    let (x, y, z) = (ix as i32, iy as i32, iz as i32);
    let l = |a: f32, b: f32, t: f32| a + (b - a) * t;
    let g = |dz| l(l(hash(x, y, z + dz), hash(x + 1, y, z + dz), fx), l(hash(x, y + 1, z + dz), hash(x + 1, y + 1, z + dz), fx), fy);
    l(g(0), g(1), fz)
}
fn fbm(p: V) -> f32 { noise(p) * 0.5 + noise(p * 2.03 + V(7.1, 3.3, 1.7)) * 0.28 + noise(p * 4.1 + V(1.3, 9.2, 4.4)) * 0.15 + noise(p * 8.3) * 0.07 }
fn lin(c: V) -> V { let f = |x: f32| x.powf(2.2); V(f(c.0), f(c.1), f(c.2)) }
fn mix(a: V, b: V, t: f32) -> V { a + (b - a) * t.clamp(0.0, 1.0) }

/// Growth rings, long fibres and pores. The grain runs along x.
fn wood(p: V, ring: f32, fibre: f32) -> (f32, f32, f32) {
    let w = V(p.0 * 0.16, p.1, p.2);
    let warp = fbm(w * 0.75 + V(3.0, 1.0, 5.0)) * 2.6;
    let r = (((p.1 + 5.3 + warp).powi(2)) + ((p.2 - 2.2) * 1.0 + p.0 * 0.05).powi(2)).sqrt() * ring + fbm(w * 3.0) * 0.6;
    let f = r - r.floor();
    let band = (f * 1.12).min(1.0).powf(1.6) * (1.0 - ((f - 0.9) / 0.1).clamp(0.0, 1.0));
    let fib = fbm(V(p.0 * 1.1, p.1 * fibre, p.2 * fibre));
    let pore = noise(V(p.0 * 5.0, p.1 * 70.0, p.2 * 70.0));
    (band, fib, ((pore - 0.76) / 0.12).clamp(0.0, 1.0))
}

fn walnut(p: V) -> V {
    let (band, fib, pore) = wood(p, 1.15, 26.0);
    let tone = fbm(V(p.0 * 0.12, p.1 * 0.45, 2.0));
    let c = mix(lin(V(0.60, 0.38, 0.215)), lin(V(0.33, 0.185, 0.095)), band * 0.75 + (tone - 0.5) * 0.9 + 0.12);
    c * (0.72 + fib * 0.56) * (1.0 - pore * 0.45)
}

fn maple(p: V, seed: f32) -> V {
    // turn the grain differently for each marble
    let (s, c) = (seed * 2.399).sin_cos();
    let q = V(p.0 * c - p.1 * s, p.0 * s + p.1 * c, p.2);
    let (s2, c2) = (0.4 + seed * 0.7).sin_cos();
    let q = V(q.0 * c2 - q.2 * s2, q.1, q.0 * s2 + q.2 * c2) + V(seed * 1.7, seed * 0.31, seed * 0.77);
    let (band, fib, _) = wood(q * 1.3, 3.4, 22.0);
    mix(lin(V(0.95, 0.79, 0.54)), lin(V(0.76, 0.54, 0.305)), band * 0.62 + (fib - 0.5) * 0.5)
}

// ---------- light ----------

const SUN: V = V(-0.52, -0.62, 1.0);
const SUN_POW: f32 = 2.3;
const SUN_COS: f32 = 0.95;

fn sky(d: V, spec: bool) -> V {
    let up = d.2.max(0.0);
    let mut c = V(1.0, 0.95, 0.88) * (0.24 + 0.36 * up);
    if d.2 < 0.0 { c = V(0.85, 0.55, 0.16) * 0.35; } // the amber table
    if spec {
        // a softbox with an edge, so the varnish has something to reflect
        let s = SUN.norm(); let k = d.dot(s);
        c = c + V(1.0, 0.96, 0.9) * (((k - 0.93) / 0.05).clamp(0.0, 1.0) * 4.0);
        c = c + V(1.0, 0.98, 0.95) * (((d.dot(V(0.75, 0.35, 0.6).norm()) - 0.965) / 0.02).clamp(0.0, 1.0) * 0.7);
    }
    c
}
fn basis(n: V) -> (V, V) { let a = if n.0.abs() > 0.8 { V(0., 1., 0.) } else { V(1., 0., 0.) }; let t = n.cross(a).norm(); (t, n.cross(t)) }
fn cosine(n: V, r: &mut Rng) -> V { let (t, b) = basis(n); let (u, v) = (r.f(), r.f() * 2.0 * PI); let s = u.sqrt(); (t * (s * v.cos()) + b * (s * v.sin()) + n * (1.0 - u).sqrt()).norm() }
fn sun_dir(r: &mut Rng) -> V { let s = SUN.norm(); let (t, b) = basis(s); let z = 1.0 - r.f() * (1.0 - SUN_COS); let v = r.f() * 2.0 * PI; let q = (1.0 - z * z).sqrt(); t * (q * v.cos()) + b * (q * v.sin()) + s * z }

fn shade(sc: &Scene, o: V, d: V, h: (f32, u8, usize), r: &mut Rng, depth: u32) -> V {
    let p = o + d * h.0;
    let (n, alb, rough) = if h.1 == 1 {
        let b = sc.balls[h.2]; let c = V(b.0, b.1, BALL_Z);
        ((p - c).norm(), maple(p - c, b.2), 0.16)
    } else if h.1 == 0 { (sc.normal(p), walnut(p), 0.30) } else { (V(0., 0., 1.), lin(V(1.0, 0.76, 0.2)), 1.0) };
    let q = p + n * 0.004;
    let cosi = (-d.dot(n)).clamp(0.0, 1.0);
    let fres = 0.04 + 0.96 * (1.0 - cosi).powi(5);
    let mut out = V(0., 0., 0.);
    let l = sun_dir(r); let nl = n.dot(l);
    if nl > 0.0 && sc.hit(q, l, false).is_none() { out = out + alb * (nl * SUN_POW) * (1.0 - fres); }
    if depth > 0 {
        let dd = cosine(n, r);
        let li = match sc.hit(q, dd, true) { Some(x) => shade(sc, q, dd, x, r, depth - 1), None => sky(dd, false) };
        out = out + alb * li * (1.0 - fres);
        if h.1 != 2 && depth > 1 {
            let m = d - n * (2.0 * d.dot(n));
            let j = V(r.f() - 0.5, r.f() - 0.5, r.f() - 0.5) * (rough * 0.9);
            let m = (m + j).norm();
            if m.dot(n) > 0.0 {
                let li = match sc.hit(q, m, true) { Some(x) => shade(sc, q, m, x, r, 0), None => sky(m, true) };
                out = out + li * fres;
            }
        }
    } else { out = out + alb * 0.3; }
    out
}

/// How much light reaches a flat, upward point: 1 = nothing in the way.
fn open(sc: &Scene, p: V, r: &mut Rng) -> f32 {
    let q = p + V(0., 0., 0.004); let n = V(0., 0., 1.);
    let l = sun_dir(r);
    let full = l.2 * SUN_POW; let sun = if sc.hit(q, l, false).is_none() { full } else { 0.0 };
    let a = cosine(n, r); let amb = 0.62; let am = if sc.hit(q, a, false).is_none() { amb } else { amb * 0.12 };
    (sun + am) / (full + amb)
}

fn tone(x: f32) -> f32 { let x = x * 0.44; let y = (x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14); (0.35 * y + 0.65 * (1.0 - (-x * 1.25).exp())).clamp(0.0, 1.0).powf(1.0 / 2.2) }

fn main() {
    let a: Vec<String> = std::env::args().skip(1).collect();
    let num = |i: usize| a[i].parse::<usize>().unwrap();
    let (sc, w, h, spp, out, mode) = match a[0].as_str() {
        "board" => (Scene::new(&a[1], &a[2]), num(3), num(3), num(4), a[5].clone(), 0),
        "tilt" => (Scene::new(&a[1], &a[2]), num(3), num(4), num(5), a[6].clone(), 1),
        "marble" => (Scene { shape: "flat".into(), holes: vec![(0., 0.)], balls: vec![(0., 0., num(1) as f32 * 3.0 + 1.0)], slab: true, h: 9.0 }, num(2), num(2), num(3), a[4].clone(), 2),
        "shadow" => (Scene { shape: "flat".into(), holes: vec![(0., 0.)], balls: vec![(0., 0., 0.)], slab: true, h: 9.0 }, num(1), num(1), num(2), a[3].clone(), 3),
        m => panic!("unknown mode {m}"),
    };
    let ext = match mode { 2 => BALL_R, 3 => 0.8, _ => extent(&sc.shape) };
    // perspective camera for the tilted view
    let eye = V(0.0, 11.5, 13.5) * (ext / 4.62); let look = V(0.0, 0.25, 0.0);
    let f = (look - eye).norm(); let right = V(1., 0., 0.); let up = right.cross(f).norm();
    let mut buf = vec![0u8; w * h * 4];
    let threads = std::thread::available_parallelism().map_or(4, |n| n.get());
    let next = std::sync::atomic::AtomicUsize::new(0);
    let chunks: Vec<std::sync::Mutex<&mut [u8]>> = buf.chunks_mut(w * 4).map(std::sync::Mutex::new).collect();
    std::thread::scope(|s| for _ in 0..threads { s.spawn(|| loop {
        let y = next.fetch_add(1, std::sync::atomic::Ordering::Relaxed);
        if y >= h { break; }
        let mut row = chunks[y].lock().unwrap();
        for x in 0..w {
            let mut r = Rng((y as u64 * 7919 + x as u64 * 104729 + 1).wrapping_mul(0x9E3779B97F4A7C15) | 1);
            for _ in 0..3 { r.f(); }
            let (mut col, mut cov, mut sh) = (V(0., 0., 0.), 0.0f32, 0.0f32);
            for _ in 0..spp {
                let u = (x as f32 + r.f()) / w as f32 * 2.0 - 1.0; let v = (y as f32 + r.f()) / h as f32 * 2.0 - 1.0;
                let (o, d) = if mode == 1 {
                    let k = 0.31; let as_ = w as f32 / h as f32;
                    (eye, (f + right * (u * k * as_) + up * (v * k)).norm())
                } else { (V(u * ext, v * ext, 4.0), V(0., 0., -1.)) };
                match sc.hit(o, d, true) {
                    Some(hh) if (mode < 2 && hh.1 != 2) || (mode == 2 && hh.1 == 1) => {
                        let c = shade(&sc, o, d, hh, &mut r, 3);
                        col = col + V(c.0.min(6.0), c.1.min(6.0), c.2.min(6.0)); cov += 1.0;
                    }
                    Some(hh) if mode < 2 => sh += 1.0 - open(&sc, o + d * hh.0, &mut r),
                    Some(hh) if mode == 3 && hh.1 == 0 => { let p = o + d * hh.0; sh += 1.0 - open(&sc, V(p.0, p.1, 0.004), &mut r); }
                    Some(hh) if mode == 3 && hh.1 == 1 => sh += 0.75,
                    _ => {}
                }
            }
            let n = spp as f32;
            let (ca, sa) = (cov / n, sh / n);
            let c = col * (1.0 / cov.max(1.0));
            // object over a dark warm shadow
            let al = (ca + sa * 0.92).min(1.0);
            let k = if al > 0.0 { ca / al } else { 0.0 };
            let px = &mut row[x * 4..x * 4 + 4];
            for (i, (v, s)) in [(c.0, 0.17), (c.1, 0.085), (c.2, 0.03)].iter().enumerate() { px[i] = ((tone(*v) * k + s * (1.0 - k)) * 255.0 + r.f()) .min(255.0) as u8; }
            px[3] = (al * 255.0 + r.f()).min(255.0) as u8;
        }
    }); });
    drop(chunks);
    let mut e = png::Encoder::new(std::io::BufWriter::new(std::fs::File::create(&out).unwrap()), w as u32, h as u32);
    e.set_color(png::ColorType::Rgba); e.set_depth(png::BitDepth::Eight);
    e.write_header().unwrap().write_image_data(&buf).unwrap();
}
