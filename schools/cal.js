/* 성산고·성서고 2026학년도 학사 일정 달력 (출처: 각 학교 2026학년도 연간 학사일정) */
(function(){
const SN={ss:"성산고",sx:"성서고"};
// k: exam(정기고사) / mock(학평·모평·수능·영어듣기) / event(행사) / term(개학·방학)
const E=[];
const add=(sch,k,t,...ds)=>ds.forEach(d=>E.push({d,s:sch,k,t}));
const both=(k,t,...ds)=>{add("ss",k,t,...ds);add("sx",k,t,...ds)};
// 1학기
both("term","개학·입학식","2026-03-03");
both("mock","전국연합학력평가 (전 학년)","2026-03-24");
both("mock","영어듣기평가 (1학년)","2026-04-07");both("mock","영어듣기평가 (2학년)","2026-04-08");both("mock","영어듣기평가 (3학년)","2026-04-09");
add("sx","exam","1학기 중간고사","2026-04-22","2026-04-23","2026-04-24");
add("ss","exam","1학기 중간고사","2026-04-27","2026-04-28","2026-04-29","2026-04-30");
both("mock","전국연합학력평가 (3학년)","2026-05-07");
both("mock","모의평가 (3학년) · 학력평가 (1·2학년)","2026-06-04");
add("sx","exam","1학기 기말고사","2026-06-29","2026-06-30","2026-07-01","2026-07-02");
add("ss","exam","1학기 기말고사","2026-06-30","2026-07-01","2026-07-02","2026-07-03");
both("mock","전국연합학력평가 (3학년)","2026-07-08");
both("term","여름방학식","2026-07-21");
// 2학기
both("term","2학기 개학","2026-08-12");
both("mock","모의평가 (3학년) · 학력평가 (1·2학년)","2026-09-02");
both("mock","영어듣기평가 (1학년)","2026-09-08");both("mock","영어듣기평가 (2학년)","2026-09-09");both("mock","영어듣기평가 (3학년)","2026-09-10");
add("ss","exam","2학기 중간고사 (1·2학년) · 기말고사 (3학년)","2026-10-06","2026-10-07","2026-10-08","2026-10-12");
add("sx","exam","2학기 중간고사 (1·2학년) · 기말고사 (3학년)","2026-10-06","2026-10-07","2026-10-08");
both("mock","전국연합학력평가 (전 학년)","2026-10-20");
add("sx","event","나래제 (1·2학년)","2026-10-23");
both("mock","대구 학력평가 (3학년)","2026-11-05");
both("mock","대학수학능력시험","2026-11-19");
both("exam","2학기 기말고사 (1·2학년)","2026-12-07","2026-12-08","2026-12-09","2026-12-10");
both("event","수능 성적 통지","2026-12-11");
add("ss","event","성산청록제","2026-12-23");
add("sx","term","겨울방학식","2026-12-24");
add("ss","term","겨울방학식","2026-12-29");
both("term","개학","2027-02-01");
add("ss","term","종업식 · 졸업식","2027-02-03");
add("sx","term","졸업식 · 종업식","2027-02-04");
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
window.ETC_EVENTS=E;

const pad=n=>String(n).padStart(2,"0");
const key=d=>d.getFullYear()+"-"+pad(d.getMonth()+1)+"-"+pad(d.getDate());
const today=()=>{const n=new Date();return new Date(n.getFullYear(),n.getMonth(),n.getDate())};
const parse=s=>{const [y,m,d]=s.split("-").map(Number);return new Date(y,m-1,d)};
const fmt=s=>{const d=parse(s);return (d.getMonth()+1)+"."+d.getDate()+"("+"일월화수목금토"[d.getDay()]+")"};
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const MIN=new Date(2026,2,1),MAX=new Date(2027,11,1);

function mount(root){
  const fixed=root.dataset.school||"";let sch=fixed;
  const t0=today();let cur=new Date(t0.getFullYear(),t0.getMonth(),1);
  if(cur<MIN)cur=new Date(MIN);if(cur>MAX)cur=new Date(MAX);
  root.classList.add("cal");
  // D-day banner: next exam
  const dd=el("div","cal-dday");
  // filter
  const bar=el("div","cal-bar");
  const filt=el("div","cal-filt");
  if(!fixed){[["","전체"],["ss","성산고"],["sx","성서고"]].forEach(([v,l])=>{const b=el("button",null,l);b.type="button";b.setAttribute("aria-pressed",v===sch);b.onclick=()=>{sch=v;filt.querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed",x===b));draw()};filt.append(b)})}
  const nav=el("div","cal-nav");const pv=el("button",null,"←");const nx=el("button",null,"→");const ttl=el("b");
  pv.type=nx.type="button";pv.setAttribute("aria-label","이전 달");nx.setAttribute("aria-label","다음 달");
  pv.onclick=()=>{cur=new Date(cur.getFullYear(),cur.getMonth()-1,1);draw()};nx.onclick=()=>{cur=new Date(cur.getFullYear(),cur.getMonth()+1,1);draw()};
  nav.append(pv,ttl,nx);bar.append(nav,filt);
  const grid=el("div","cal-grid");const legend=el("div","cal-legend");
  [["exam","정기고사"],["mock","학평·모평·듣기"],["event","행사"],["term","개학·방학"]].forEach(([k,l])=>{const s=el("span","k-"+k,l);legend.append(s)});[["hol","일요일·공휴일"],["sat","토요일"]].forEach(([k,l])=>legend.append(el("span","lg-"+k,l)));
  const up=el("div","cal-up");const sel=el("div","cal-sel");sel.setAttribute("aria-live","polite");
  const note=el("p","cal-note");root.append(dd,bar,note,grid,sel,legend,up);
  function evs(){return E.filter(e=>!sch||e.s===sch)}
  function draw(){
    const list=evs();
    // dday
    const tk=key(today());const nexts=list.filter(e=>e.k==="exam"&&e.d>=tk);
    dd.replaceChildren();
    if(nexts.length){const n=nexts[0];const diff=Math.round((parse(n.d)-today())/864e5);
      const names=[...new Set(list.filter(e=>e.k==="exam"&&e.d===n.d).map(e=>SN[e.s]))];
      const span=nexts.filter(x=>x.t===n.t&&x.s===n.s);const last=span[span.length-1].d;
      const b=el("b",null,diff===0?"D-DAY":"D-"+diff);dd.append(b,el("span",null,(sch?SN[sch]:names.join("·"))+" "+n.t+"  "+fmt(n.d)+(last!==n.d?" ~ "+fmt(last):"")))}
    else{dd.append(el("span",null,"2026학년도 정기고사가 모두 끝났습니다. 새 학년도 일정은 학교 발표 후 바로 올려 드립니다."))}
    // month
    const y=cur.getFullYear(),m=cur.getMonth();ttl.textContent=y+"년 "+(m+1)+"월";
    sel.replaceChildren(el("span",null,"날짜를 누르면 그날 일정을 볼 수 있습니다."));
    note.textContent=cur>=new Date(2027,2,1)?"2027학년도 학사일정·학력평가·영어듣기평가 일정은 학교·교육청 발표 즉시 반영합니다. 현재는 공휴일만 표시됩니다.":"";note.hidden=!note.textContent;pv.disabled=cur<=MIN;nx.disabled=cur>=MAX;
    grid.replaceChildren();"일월화수목금토".split("").forEach((w,i)=>grid.append(el("div","cal-w"+(i===0?" sun":i===6?" sat":""),w)));
    const first=new Date(y,m,1).getDay(),days=new Date(y,m+1,0).getDate();
    for(let i=0;i<first;i++)grid.append(el("div","cal-d empty"));
    for(let d=1;d<=days;d++){const k=y+"-"+pad(m+1)+"-"+pad(d);const c=el("div","cal-d");
      const dow=(first+d-1)%7;if(dow===0)c.classList.add("sun");if(dow===6)c.classList.add("sat");if(k===tk)c.classList.add("today");
      c.append(el("span","n",d));const hn=H[k];
            if(hn){c.classList.add("hol");c.append(el("span","hn",hn))}
      const de=list.filter(e=>e.d===k);const seen=new Set();
      de.forEach(e=>{const id=e.k+e.t;if(!sch&&seen.has(id))return;seen.add(id);
        const both=!sch&&de.filter(x=>x.t===e.t&&x.k===e.k).length>1;
        const t=el("span","ev k-"+e.k,(sch?"":both?"성산고·성서고 ":SN[e.s]+" ")+e.t);t.title=(both?"성산고·성서고 ":SN[e.s]+" ")+e.t;c.append(t)});
      if(de.some(e=>e.k==="exam"))c.classList.add("has-exam");
      if(de.length||hn){c.classList.add("has");c.tabIndex=0;c.setAttribute("role","button");c.setAttribute("aria-label",(m+1)+"월 "+d+"일"+(hn?" "+hn:"")+(de.length?" 일정 "+de.length+"개":""));
        const show=()=>{grid.querySelectorAll(".on").forEach(x=>x.classList.remove("on"));c.classList.add("on");sel.replaceChildren(el("b",null,fmt(k)));const u=el("ul");if(hn)u.append(el("li","k-hol",hn+" (공휴일)"));const sn=new Set();de.forEach(e=>{const both=!sch&&de.filter(x=>x.t===e.t).length>1;const id=e.t;if(both&&sn.has(id))return;sn.add(id);u.append(el("li","k-"+e.k,(sch?"":both?"성산고·성서고 ":SN[e.s]+" ")+e.t))});sel.append(u)};
        c.onclick=show;c.onkeydown=ev=>{if(ev.key==="Enter"||ev.key===" "){ev.preventDefault();show()}}}
      grid.append(c)}
    const tail=(7-(first+days)%7)%7;for(let i=0;i<tail;i++)grid.append(el("div","cal-d empty"));
    // upcoming
    up.replaceChildren(el("h4",null,"다가오는 일정"));const ul=el("ul");
    const merged=[];list.filter(e=>e.d>=tk).forEach(e=>{const p=merged.find(x=>x.t===e.t&&x.k===e.k&&x.s===e.s&&x.end&&(parse(e.d)-parse(x.end))<=6*864e5&&e.k==="exam");if(p){p.end=e.d}else merged.push({...e,end:e.d})});
    const grouped=[];merged.forEach(e=>{const g=grouped.find(x=>x.t===e.t&&x.d===e.d&&x.end===e.end);if(g)g.s2=true;else grouped.push(e)});
    grouped.slice(0,8).forEach(e=>{const li=el("li","k-"+e.k);li.append(el("time",null,fmt(e.d)+(e.end!==e.d?" ~ "+fmt(e.end):"")),el("span",null,(sch?"":e.s2?"성산고·성서고 ":SN[e.s]+" ")+e.t));ul.append(li)});
    if(!grouped.length)ul.append(el("li",null,"남은 일정이 없습니다."));
    up.append(ul);
  }
  draw();
}
document.querySelectorAll("[data-cal]").forEach(mount);
})();
