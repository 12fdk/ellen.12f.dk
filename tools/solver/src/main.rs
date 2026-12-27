use std::collections::{HashSet,HashMap};
fn valid(s:&str,r:i32,c:i32)->bool{let n=size(s);if r<0||c<0||r>=n||c>=n{return false}
 match s{"english"=>!((r<2||r>4)&&(c<2||c>4)),
 "european"=>if r==0||r==6{(2..=4).contains(&c)}else if r==1||r==5{(1..=5).contains(&c)}else{true},
 "triangle"=>c<=r,"diamond"=>(r-4).abs()+(c-4).abs()<=4,
 "plus"=>(3..=5).contains(&c)||(3..=5).contains(&r),
 "circle"=>(r-4).pow(2)+(c-4).pow(2)<=16,
 _=>r==4||c<=4-(r-4).abs()}}
fn size(s:&str)->i32{match s{"english"|"european"=>7,"triangle"=>5,_=>9}}
struct B{pos:Vec<(i32,i32)>,mv:Vec<(u64,u64,usize,usize,usize)>,start:u64,syms:Vec<Vec<usize>>}
fn build(s:&str)->B{let n=size(s);let mut pos=vec![];for r in 0..n{for c in 0..n{if valid(s,r,c){pos.push((r,c))}}}
 let ix:HashMap<_,_>=pos.iter().enumerate().map(|(i,p)|(*p,i)).collect();
 let mut d=vec![(-2,0),(2,0),(0,-2),(0,2)];if s=="triangle"{d.push((-2,-2));d.push((2,2));}
 let mut mv=vec![];for (i,&(r,c)) in pos.iter().enumerate(){for &(a,b) in &d{if let(Some(&j),Some(&k))=(ix.get(&(r+a/2,c+b/2)),ix.get(&(r+a,c+b))){mv.push((1u64<<i|1u64<<j|1u64<<k,1u64<<i|1u64<<j,i,j,k))}}}
 let e=if n==5{(0,0)}else if n==7{(3,3)}else{(4,4)};
 let full=(1u64<<pos.len())-1;let start=full&!(1<<ix[&e]);
 let m=n-1;let fs:Vec<Box<dyn Fn(i32,i32)->(i32,i32)>>=if s=="triangle"{vec![Box::new(|r,c|(r,c)),Box::new(|r,c|(r,r-c))]}else{vec![Box::new(|r,c|(r,c)),Box::new(move|r,c|(m-r,c)),Box::new(move|r,c|(r,m-c)),Box::new(move|r,c|(m-r,m-c)),Box::new(|r,c|(c,r)),Box::new(move|r,c|(m-c,r)),Box::new(move|r,c|(c,m-r)),Box::new(move|r,c|(m-c,m-r))]};
 let syms=fs.iter().filter_map(|f|{pos.iter().map(|&(r,c)|{let q=f(r,c);ix.get(&q).copied()}).collect::<Option<Vec<_>>>()}).collect();
 B{pos,mv,start,syms}}
fn class(b:&B,x:u64)->u8{let mut k=[0u8;6];for(i,&(r,c))in b.pos.iter().enumerate(){if x>>i&1==1{k[((r+c)%3)as usize]^=1;k[3+((r-c+9)%3)as usize]^=1}}k.iter().fold(0,|a,v|a*2+v)}
fn canon(b:&B,x:u64)->u64{b.syms.iter().map(|s|{let mut y=0;let mut z=x;while z!=0{let i=z.trailing_zeros()as usize;y|=1<<s[i];z&=z-1}y}).min().unwrap()}
fn main(){for s in ["triangle","english","european","diamond","plus","circle","arrow"]{let b=build(s);let n=b.pos.len();
 let cl=class(&b,b.start);
 // invariant lower bound (diagonal parity only valid for orthogonal moves)
 let total=b.start.count_ones();
 // every orthogonal jump flips all six diagonal parities
 let want=|k:u32|if (total-k)%2==1{cl^63}else{cl};
 let lb=if s=="triangle"{0}else if(0..n).any(|i|class(&b,1<<i)==want(1)){1}else if(0..n).any(|i|(0..i).any(|j|class(&b,1<<i|1<<j)==want(2))){2}else{3};
 let cap:usize=std::env::args().nth(1).map(|a|a.parse().unwrap()).unwrap_or(200000);
 let mut layers:Vec<HashMap<u64,(u64,usize)>>=vec![HashMap::from([(b.start,(0,0))])];let mut exact=true;
 let score=|x:u64|->i64{ // fewer isolated, more mobility, compact
  let mut mob=0;for m in &b.mv{if x&m.0==m.1{mob+=1}}
  let(mut sr,mut sc,mut k)=(0i64,0i64,0i64);let mut z=x;while z!=0{let i=z.trailing_zeros()as usize;let p=b.pos[i];sr+=p.0 as i64;sc+=p.1 as i64;k+=1;z&=z-1}
  let mut sp=0;let mut z=x;while z!=0{let i=z.trailing_zeros()as usize;let p=b.pos[i];sp+=(p.0 as i64*k-sr).pow(2)+(p.1 as i64*k-sc).pow(2);z&=z-1}
  sp/(k*k).max(1)*4-mob*3+((x.wrapping_mul(0x9E3779B97F4A7C15)>>60)as i64)};
 loop{let cur=layers.last().unwrap();let mut nx:HashMap<u64,(u64,usize)>=HashMap::new();
  for &x in cur.keys(){for(mi,m)in b.mv.iter().enumerate(){if x&m.0==m.1{let y=x^m.0;let c=canon(&b,y);nx.entry(c).or_insert((x,mi));}}}
  if nx.is_empty(){break}
  if nx.len()>cap{exact=false;let mut v:Vec<_>=nx.into_iter().map(|(k,v)|(score(k),k,v)).collect();v.select_nth_unstable_by_key(cap,|a|(a.0,a.1));v.truncate(cap);nx=v.into_iter().map(|(_,k,v)|(k,v)).collect()}
  layers.push(nx)}
 let last=layers.last().unwrap();
 // english: prefer centre finish
 let end=*last.keys().min_by_key(|&&x|{let i=x.trailing_zeros()as usize;let p=b.pos[i];let m=size(s)/2;(p.0-m).abs()+(p.1-m).abs()}).unwrap();
 // reconstruct states, then replay with symmetric matching from real start
 let mut chain=vec![end];let mut x=end;for l in(1..layers.len()).rev(){x=layers[l][&x].0;chain.push(x)}chain.reverse();
 let mut st=b.start;let mut out=vec![];
 for t in 1..chain.len(){let mut ok=false;for m in &b.mv{if st&m.0==m.1&&canon(&b,st^m.0)==chain[t]{out.push((m.2,m.4));st^=m.0;ok=true;break}}assert!(ok)}
 println!("{{\"shape\":\"{}\",\"holes\":{},\"start\":{},\"best\":{},\"invariant_lb\":{},\"exhaustive\":{},\"moves\":{:?}}}",s,n,n-1,st.count_ones(),lb,exact,out.iter().map(|&(a,c)|{let p=b.pos[a];let q=b.pos[c];[p.0,p.1,q.0,q.1]}).collect::<Vec<_>>());
 }}
#[allow(dead_code)]fn _u(_:HashSet<u8>){}
