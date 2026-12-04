/* 이곡동 주변 고교·중학교 2026학년도 학사 일정 달력 (출처: 각 학교 2026학년도 연간 학사일정) */
(function(){
const SC={ss:["성산고","h"],sx:["성서고","h"],kw:["경원고","h"],sg:["성곡중","m"],sm:["성산중","m"],sj:["성지중","m"],wr:["와룡중","m"]};
const HS=["ss","sx","kw"],MS=["sg","sm","sj","wr"];
const SN={};Object.keys(SC).forEach(k=>SN[k]=SC[k][0]);
// k: exam(정기고사) / mock(학평·모평·듣기·진단) / event(행사) / term(개학·방학·휴업)
const E=[];
const add=(s,k,t,...ds)=>[].concat(s).forEach(x=>ds.forEach(d=>E.push({d,s:x,k,t})));
const hs=(k,t,...ds)=>add(HS,k,t,...ds),ms=(k,t,...ds)=>add(MS,k,t,...ds);

/* ── 고등학교 공통 (학력평가·모의평가·영어듣기·수능) ── */
hs("term","개학·입학식","2026-03-03");
hs("mock","전국연합학력평가 (전 학년)","2026-03-24");
hs("mock","영어듣기평가 (1학년)","2026-04-07");hs("mock","영어듣기평가 (2학년)","2026-04-08");hs("mock","영어듣기평가 (3학년)","2026-04-09");
hs("mock","전국연합학력평가 (3학년)","2026-05-07");
hs("mock","모의평가 (3학년) · 학력평가 (1·2학년)","2026-06-04");
hs("mock","전국연합학력평가 (3학년)","2026-07-08");
hs("term","여름방학식","2026-07-21");
hs("mock","모의평가 (3학년) · 학력평가 (1·2학년)","2026-09-02");
hs("mock","영어듣기평가 (1학년)","2026-09-08");hs("mock","영어듣기평가 (2학년)","2026-09-09");hs("mock","영어듣기평가 (3학년)","2026-09-10");
hs("mock","전국연합학력평가 (전 학년)","2026-10-20");
hs("mock","대구 학력평가 (3학년)","2026-11-05");
hs("mock","대학수학능력시험","2026-11-19");
hs("event","수능 성적 통지","2026-12-11");
hs("term","개학","2027-02-01");

/* ── 성산고 ── */
add("ss","exam","1학기 중간고사","2026-04-27","2026-04-28","2026-04-29","2026-04-30");
add("ss","exam","1학기 기말고사","2026-06-30","2026-07-01","2026-07-02","2026-07-03");
add("ss","term","2학기 개학","2026-08-12");
add("ss","exam","2학기 중간고사 (1·2학년) · 기말고사 (3학년)","2026-10-06","2026-10-07","2026-10-08","2026-10-12");
add("ss","exam","2학기 기말고사 (1·2학년)","2026-12-07","2026-12-08","2026-12-09","2026-12-10");
add("ss","event","성산청록제","2026-12-23");
add("ss","term","겨울방학식","2026-12-29");
add("ss","term","종업식 · 졸업식","2027-02-03");

/* ── 성서고 ── */
add("sx","exam","1학기 중간고사","2026-04-22","2026-04-23","2026-04-24");
add("sx","exam","1학기 기말고사","2026-06-29","2026-06-30","2026-07-01","2026-07-02");
add("sx","term","2학기 개학","2026-08-12");
add("sx","exam","2학기 중간고사 (1·2학년) · 기말고사 (3학년)","2026-10-06","2026-10-07","2026-10-08");
add("sx","event","나래제 (1·2학년)","2026-10-23");
add("sx","exam","2학기 기말고사 (1·2학년)","2026-12-07","2026-12-08","2026-12-09","2026-12-10");
add("sx","term","겨울방학식","2026-12-24");
add("sx","term","졸업식 · 종업식","2027-02-04");

/* ── 경원고 ── */
add("kw","event","학부모 학교의 날 (3학년)","2026-03-17");add("kw","event","학부모 학교의 날 (2학년)","2026-03-18");add("kw","event","학부모 학교의 날 (1학년)","2026-03-19");
add("kw","event","수련활동 (1학년)","2026-04-09","2026-04-10");
add("kw","exam","1학기 중간고사","2026-04-27","2026-04-28","2026-04-29","2026-04-30");
add("kw","term","재량휴업일","2026-05-04");
add("kw","event","비교과 체험활동 (1·2학년)","2026-05-08");
add("kw","event","체육대회 (1·2학년) · 대학탐방 (3학년)","2026-05-15");
add("kw","event","행복愛 공연체험 (1·2학년)","2026-06-05");
add("kw","exam","1학기 기말고사","2026-07-02","2026-07-03","2026-07-06","2026-07-07");
add("kw","term","2학기 개학","2026-08-10");
add("kw","event","학부모 학교의 날 (3학년)","2026-08-19");add("kw","event","학부모 학교의 날 (1·2학년)","2026-08-20");
add("kw","event","수시 원서 접수 (~9.11)","2026-09-07");
add("kw","event","경원 오픈랩","2026-09-12");
add("kw","exam","2학기 중간고사 (1·2학년) · 기말고사 (3학년)","2026-09-29","2026-09-30","2026-10-01","2026-10-02");
add("kw","event","도개리","2026-10-15");
add("kw","event","1차 입학설명회","2026-10-22");
add("kw","term","개교기념일 (재량휴업)","2026-10-26");
add("kw","event","2학년 수학여행 (~10.30)","2026-10-27");
add("kw","event","비교과 현장체험 (1학년)","2026-10-29");
add("kw","event","수험생 예비소집","2026-11-18");
add("kw","term","재량휴업일 (1·2학년)","2026-11-19");
add("kw","event","3학년 공연체험","2026-11-27");
add("kw","event","2차 입학설명회","2026-11-28");
add("kw","exam","2학기 기말고사 (1·2학년)","2026-12-01","2026-12-02","2026-12-03","2026-12-04");
add("kw","event","경원 예술제","2026-12-11");
add("kw","event","학생회장 선거","2026-12-18");
add("kw","term","겨울방학식","2026-12-24");
add("kw","event","정시 원서 접수 (~1.7)","2027-01-04");
add("kw","term","졸업식","2027-02-03");
add("kw","term","종업식","2027-02-04");
add("kw","mock","신입생 진단평가","2027-02-12");

/* ── 중학교 공통 ── */
ms("term","입학식 · 개학식","2026-03-03");
ms("mock","영어듣기평가 (1학년)","2026-03-31");ms("mock","영어듣기평가 (2학년)","2026-04-01");ms("mock","영어듣기평가 (3학년)","2026-04-02");
ms("mock","영어듣기평가 (1학년)","2026-09-01");ms("mock","영어듣기평가 (2학년)","2026-09-02");ms("mock","영어듣기평가 (3학년)","2026-09-03");

/* ── 성곡중 ── */
add("sg","mock","진단평가","2026-03-06");
add("sg","exam","1학기 중간고사","2026-04-27","2026-04-28");
add("sg","term","재량휴업일","2026-05-04");
add("sg","event","낙동수련활동 (1학년)","2026-05-12","2026-05-13");
add("sg","event","사제동행 체육한마당","2026-05-14");
add("sg","event","개교기념일","2026-06-07");
add("sg","exam","1학기 기말고사","2026-07-01","2026-07-02","2026-07-03");
add("sg","mock","서·논술형 평가 · 채움공연","2026-07-10");
add("sg","term","여름방학식","2026-07-21");
add("sg","term","2학기 개학","2026-08-19");
add("sg","event","지역연계 인성체험 (1학년)","2026-09-21");
add("sg","exam","2학기 중간고사 (2·3학년)","2026-09-29","2026-09-30");
add("sg","event","온종일 예술 (1학년) · 글로벌 (2학년)","2026-11-04");
add("sg","exam","2학기 기말고사 (3학년)","2026-11-09","2026-11-10","2026-11-11");
add("sg","event","현장체험 (3학년)","2026-11-12");
add("sg","exam","2학기 기말고사 (2학년)","2026-12-01","2026-12-02","2026-12-03");
add("sg","event","다드림축제","2026-12-24");
add("sg","term","졸업식 · 종업식","2027-01-06");

/* ── 성산중 ── */
add("sm","mock","기초학력 진단검사","2026-03-05");
add("sm","mock","맞춤형 학업성취도 자율평가 (1학년)","2026-03-26");
add("sm","exam","1학기 중간고사","2026-04-29","2026-04-30");
add("sm","event","새봄성산 체육한마당","2026-05-15");
add("sm","event","전일제 동아리","2026-05-27");
add("sm","exam","1학기 기말고사","2026-06-29","2026-06-30","2026-07-01");
add("sm","event","1학년 야영","2026-07-08","2026-07-09","2026-07-10");
add("sm","mock","대구형 서·논술형 평가","2026-07-10");
add("sm","term","여름방학식","2026-07-20");
add("sm","term","2학기 개학","2026-08-18");
add("sm","event","학생공연채움","2026-09-11");
add("sm","exam","2학기 중간고사 (2·3학년)","2026-09-21","2026-09-22");
add("sm","event","인성체험 (1학년)","2026-09-22");
add("sm","event","1일 체육체험학습 (1·2학년)","2026-10-13");
add("sm","exam","2학기 기말고사 (3학년)","2026-10-26","2026-10-27","2026-10-28");
add("sm","event","진로체험 (2학년)","2026-10-30");
add("sm","event","전일제 동아리 · 현장체험학습","2026-11-04");
add("sm","exam","2학기 기말고사 (2학년)","2026-12-07","2026-12-08","2026-12-09");
add("sm","event","한울림 예술제","2026-12-23");
add("sm","term","종업식 · 졸업식","2027-01-05");

/* ── 성지중 ── */
add("sj","mock","진단평가","2026-03-05");
add("sj","exam","1학기 중간고사","2026-04-29","2026-04-30");
add("sj","event","동아리 전일제","2026-05-06");
add("sj","event","인성체험학습 (1학년)","2026-05-08");
add("sj","event","사제동행 체육한마당","2026-05-15");
add("sj","event","교외 현장체험학습","2026-05-28");
add("sj","exam","1학기 기말고사","2026-06-30","2026-07-01","2026-07-02");
add("sj","term","여름방학식","2026-07-20");
add("sj","term","2학기 개학","2026-08-18");
add("sj","event","동아리 전일제","2026-09-09");
add("sj","event","온종일 예술체험 (1학년)","2026-09-21");
add("sj","exam","2학기 중간고사 (2·3학년)","2026-09-22","2026-09-23");
add("sj","term","재량휴업일","2026-09-28");
add("sj","exam","2학기 기말고사 (3학년)","2026-10-27","2026-10-28","2026-10-29");
add("sj","event","낙동강 수련활동 (1학년)","2026-11-04","2026-11-05","2026-11-06");
add("sj","event","동아리 전일제","2026-11-24");
add("sj","exam","2학기 기말고사 (2학년)","2026-12-15","2026-12-16","2026-12-17");
add("sj","event","동아리한마당 · 예술제","2026-12-28");
add("sj","term","종업식 · 졸업식","2027-01-07");

/* ── 와룡중 ── */
add("wr","mock","기초학력 진단검사","2026-03-11");
add("wr","mock","맞춤형 학업성취도 자율평가 (1학년)","2026-03-17");
add("wr","event","과학의 달 행사","2026-04-06");
add("wr","exam","1학기 중간고사","2026-04-29","2026-04-30");
add("wr","term","재량휴업일","2026-05-04");
add("wr","event","인성체험 (1학년) · 현장체험학습 (2·3학년)","2026-05-06");
add("wr","event","사제동행 체육한마당","2026-05-14");
add("wr","event","온종일 예술체험 (1학년)","2026-06-24");
add("wr","exam","1학기 기말고사","2026-06-29","2026-06-30","2026-07-01");
add("wr","event","세계문화 탐구체험학습 (3학년)","2026-07-09");
add("wr","term","여름방학식","2026-07-20");
add("wr","term","2학기 개학","2026-08-20");
add("wr","exam","2학기 중간고사 (2학년)","2026-09-29","2026-09-30");
add("wr","event","동아리 전일제","2026-10-07");
add("wr","event","수련활동 (1학년)","2026-10-13","2026-10-14");
add("wr","exam","2학기 기말고사 (3학년)","2026-10-27","2026-10-28","2026-10-29");
add("wr","exam","2학기 기말고사 (2학년)","2026-12-01","2026-12-02","2026-12-03");
add("wr","event","축제","2026-12-23");
add("wr","term","겨울방학식","2026-12-31");
add("wr","term","개학","2027-02-01");
add("wr","term","졸업식 · 종업식","2027-02-05");

// 국가 공휴일 (관공서의 공휴일에 관한 규정·2026/2027 월력요항 기준, 대체공휴일 포함)
const H={
"2026-03-01":"삼일절","2026-03-02":"대체공휴일","2026-05-01":"노동절","2026-05-05":"어린이날",
"2026-05-24":"부처님오신날","2026-05-25":"대체공휴일","2026-06-03":"지방선거일","2026-06-06":"현충일",
"2026-07-17":"제헌절","2026-08-15":"광복절","2026-08-17":"대체공휴일",
"2026-09-24":"추석 연휴","2026-09-25":"추석","2026-09-26":"추석 연휴",
"2026-10-03":"개천절","2026-10-05":"대체공휴일","2026-10-09":"한글날","2026-12-25":"성탄절",
"2027-01-01":"신정","2027-02-06":"설날 연휴","2027-02-07":"설날","2027-02-08":"설날 연휴","2027-02-09":"대체공휴일",
"2027-03-01":"삼일절","2027-05-01":"노동절","2027-05-03":"대체공휴일","2027-05-05":"어린이날","2027-05-13":"부처님오신날",
"2027-06-06":"현충일","2027-07-17":"제헌절","2027-07-19":"대체공휴일","2027-08-15":"광복절","2027-08-16":"대체공휴일",
"2027-09-14":"추석 연휴","2027-09-15":"추석","2027-09-16":"추석 연휴",
"2027-10-03":"개천절","2027-10-04":"대체공휴일","2027-10-09":"한글날","2027-10-11":"대체공휴일",
"2027-12-25":"성탄절","2027-12-27":"대체공휴일"};
window.ETC_HOLIDAYS=H;
E.sort((a,b)=>a.d<b.d?-1:a.d>b.d?1:0);
window.ETC_EVENTS=E;window.ETC_SCHOOLS=SC;

const pad=n=>String(n).padStart(2,"0");
const key=d=>d.getFullYear()+"-"+pad(d.getMonth()+1)+"-"+pad(d.getDate());
const today=()=>{const n=new Date();return new Date(n.getFullYear(),n.getMonth(),n.getDate())};
const parse=s=>{const [y,m,d]=s.split("-").map(Number);return new Date(y,m-1,d)};
const fmt=s=>{const d=parse(s);return (d.getMonth()+1)+"."+d.getDate()+"("+"일월화수목금토"[d.getDay()]+")"};
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const MIN=new Date(2026,2,1),MAX=new Date(2027,11,1);
const LS="etc_cal_school";
const lsGet=()=>{try{return localStorage.getItem(LS)||""}catch(e){return ""}};
const lsSet=v=>{try{localStorage.setItem(LS,v)}catch(e){}};
const FILTERS=[["","전체"],["h","고등학교"],["m","중학교"]];

function mount(root){
  const fixed=root.dataset.school||"";
  let sch=fixed||lsGet();if(!fixed&&sch&&!SC[sch]&&sch!=="h"&&sch!=="m")sch="";
  const t0=today();let cur=new Date(t0.getFullYear(),t0.getMonth(),1);
  if(cur<MIN)cur=new Date(MIN);if(cur>MAX)cur=new Date(MAX);
  root.classList.add("cal");
  const dd=el("div","cal-dday");
  const filt=el("div","cal-filt");
  if(!fixed){
    const row=(items,cls)=>{const r=el("div","cal-fr "+cls);items.forEach(([v,l])=>{const b=el("button",null,l);b.type="button";b.dataset.v=v;b.onclick=()=>{sch=v;lsSet(v);mark();draw()};r.append(b)});filt.append(r)};
    row(FILTERS,"grp");row(HS.map(c=>[c,SN[c]]),"hs");row(MS.map(c=>[c,SN[c]]),"ms");
  }
  const mark=()=>filt.querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed",x.dataset.v===sch));mark();
  const bar=el("div","cal-bar");
  const nav=el("div","cal-nav");const pv=el("button",null,"←");const nx=el("button",null,"→");const ttl=el("b");
  pv.type=nx.type="button";pv.setAttribute("aria-label","이전 달");nx.setAttribute("aria-label","다음 달");
  pv.onclick=()=>{cur=new Date(cur.getFullYear(),cur.getMonth()-1,1);draw()};nx.onclick=()=>{cur=new Date(cur.getFullYear(),cur.getMonth()+1,1);draw()};
  const tdy=el("button","cal-today","오늘");tdy.type="button";tdy.onclick=()=>{const t=today();cur=new Date(t.getFullYear(),t.getMonth(),1);if(cur<MIN)cur=new Date(MIN);if(cur>MAX)cur=new Date(MAX);draw()};
  nav.append(pv,ttl,nx);bar.append(nav,tdy);
  const grid=el("div","cal-grid");const legend=el("div","cal-legend");
  [["exam","정기고사"],["mock","학평·모평·듣기·진단"],["event","행사"],["term","개학·방학·휴업"]].forEach(([k,l])=>legend.append(el("span","k-"+k,l)));
  [["hol","일요일·공휴일"],["sat","토요일"]].forEach(([k,l])=>legend.append(el("span","lg-"+k,l)));
  const up=el("div","cal-up");const sel=el("div","cal-sel");sel.setAttribute("aria-live","polite");
  const note=el("p","cal-note");root.append(filt,dd,bar,note,grid,sel,legend,up);

  const inView=s=>!sch||s===sch||(sch==="h"&&HS.includes(s))||(sch==="m"&&MS.includes(s));
  const single=()=>!!SC[sch];
  const label=ss=>{if(single())return "";
    if(HS.every(c=>ss.includes(c))&&ss.length===HS.length)return "고교 공통 ";
    if(MS.every(c=>ss.includes(c))&&ss.length===MS.length)return "중학교 공통 ";
    return ss.map(c=>SN[c]).join("·")+" "};
  const full=ss=>ss.map(c=>SN[c]).join("·");
  // 같은 날, 같은 종류·제목의 일정을 학교별로 묶음
  const group=list=>{const m=new Map();list.forEach(e=>{const k=e.k+"|"+e.t+"|"+(e.end||"");let g=m.get(k);if(!g){g={k:e.k,t:e.t,d:e.d,end:e.end,ss:[]};m.set(k,g)}if(!g.ss.includes(e.s))g.ss.push(e.s)});
    return [...m.values()].sort((a,b)=>(a.k==="exam"?0:1)-(b.k==="exam"?0:1))};
  // 같은 학교의 같은 일정이 며칠 이어지면 하나로 (4일 이내 간격)
  const runs=list=>{const out=[];list.forEach(e=>{const p=out.find(x=>x.s===e.s&&x.t===e.t&&x.k===e.k&&(parse(e.d)-parse(x.end))<=4*864e5&&e.d>x.end);if(p)p.end=e.d;else out.push({...e,end:e.d})});return out};

  function draw(){
    const list=E.filter(e=>inView(e.s));
    const tk=key(today());
    // D-day: 가장 가까운 정기고사
    dd.replaceChildren();
    const ex=runs(list.filter(e=>e.k==="exam")).filter(r=>r.d>=tk);
    if(ex.length){const d0=ex.reduce((a,r)=>r.d<a?r.d:a,ex[0].d);const diff=Math.round((parse(d0)-today())/864e5);
      dd.append(el("b",null,diff===0?"D-DAY":"D-"+diff));const box=el("div","cal-dl");
      group(ex.filter(r=>r.d===d0)).forEach(g=>box.append(el("span",null,(single()?SN[sch]+" ":label(g.ss))+g.t+"  "+fmt(g.d)+(g.end!==g.d?" ~ "+fmt(g.end):""))));
      dd.append(box)}
    else dd.append(el("span",null,"2026학년도 정기고사가 모두 끝났습니다. 새 학년도 일정은 학교 발표 후 바로 올려 드립니다."));
    // 달력
    const y=cur.getFullYear(),m=cur.getMonth();ttl.textContent=y+"년 "+(m+1)+"월";
    sel.replaceChildren(el("span",null,"날짜를 누르면 그날 일정을 볼 수 있습니다."));
    note.textContent=cur>=new Date(2027,2,1)?"2027학년도 학사일정·학력평가·영어듣기평가 일정은 학교·교육청 발표 즉시 반영합니다. 현재는 공휴일만 표시됩니다.":"";note.hidden=!note.textContent;
    pv.disabled=cur<=MIN;nx.disabled=cur>=MAX;
    grid.replaceChildren();"일월화수목금토".split("").forEach((w,i)=>grid.append(el("div","cal-w"+(i===0?" sun":i===6?" sat":""),w)));
    const first=new Date(y,m,1).getDay(),days=new Date(y,m+1,0).getDate();
    for(let i=0;i<first;i++)grid.append(el("div","cal-d empty"));
    for(let d=1;d<=days;d++){const k=y+"-"+pad(m+1)+"-"+pad(d);const c=el("div","cal-d");
      const dow=(first+d-1)%7;if(dow===0)c.classList.add("sun");if(dow===6)c.classList.add("sat");if(k===tk)c.classList.add("today");
      c.append(el("span","n",d));const hn=H[k];
      if(hn){c.classList.add("hol");c.append(el("span","hn",hn))}
      const gs=group(list.filter(e=>e.d===k));
      gs.forEach(g=>{const t=el("span","ev k-"+g.k,label(g.ss)+g.t);t.title=full(g.ss)+" "+g.t;c.append(t)});
      if(gs.some(g=>g.k==="exam"))c.classList.add("has-exam");
      if(gs.length||hn){c.classList.add("has");c.tabIndex=0;c.setAttribute("role","button");c.setAttribute("aria-label",(m+1)+"월 "+d+"일"+(hn?" "+hn:"")+(gs.length?" 일정 "+gs.length+"개":""));
        const show=()=>{grid.querySelectorAll(".on").forEach(x=>x.classList.remove("on"));c.classList.add("on");sel.replaceChildren(el("b",null,fmt(k)));const u=el("ul");
          if(hn)u.append(el("li","k-hol",hn+" (공휴일)"));
          gs.forEach(g=>{const li=el("li","k-"+g.k);if(!single())li.append(el("em",null,full(g.ss)));li.append(document.createTextNode(g.t));u.append(li)});sel.append(u)};
        c.onclick=show;c.onkeydown=ev=>{if(ev.key==="Enter"||ev.key===" "){ev.preventDefault();show()}}}
      grid.append(c)}
    const tail=(7-(first+days)%7)%7;for(let i=0;i<tail;i++)grid.append(el("div","cal-d empty"));
    // 다가오는 일정
    up.replaceChildren(el("h4",null,"다가오는 일정"+(sch?" · "+(SC[sch]?SN[sch]:sch==="h"?"고등학교":"중학교"):"")));const ul=el("ul");
    const rs=runs(list).filter(r=>r.end>=tk);
    const gl=[];rs.forEach(r=>{const g=gl.find(x=>x.k===r.k&&x.t===r.t&&x.d===r.d&&x.end===r.end);if(g){if(!g.ss.includes(r.s))g.ss.push(r.s)}else gl.push({k:r.k,t:r.t,d:r.d,end:r.end,ss:[r.s]})});
    gl.sort((a,b)=>a.d<b.d?-1:a.d>b.d?1:0);
    gl.slice(0,sch?8:12).forEach(g=>{const li=el("li","k-"+g.k);li.append(el("time",null,fmt(g.d)+(g.end!==g.d?" ~ "+fmt(g.end):"")),el("span",null,label(g.ss)+g.t));ul.append(li)});
    if(!gl.length)ul.append(el("li",null,"남은 일정이 없습니다."));
    up.append(ul);
  }
  draw();
}
document.querySelectorAll("[data-cal]").forEach(mount);
})();
