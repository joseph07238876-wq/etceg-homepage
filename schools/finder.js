/* 진로 맞춤 과목·동아리 찾기 (데이터: finder-data.js, tools/build_finder.py) */
(function(){
const D=window.ETC_FINDER||{};
const TRACKS=[
 ["hum","인문·어문",["국어","국문","영어","영문","문헌","사서","사학","역사","철학","어문","언어","번역","통역","작가","문학","일본","중국","외국어","인문","고고","큐레이터","출판","편집자","독일","프랑스","스페인"]],
 ["soc","사회·경영·경제",["경영","경제","무역","회계","세무","금융","은행","증권","마케팅","법","변호사","검사","판사","경찰","행정","공무원","정치","외교","사회학","심리","복지","창업","부동산","관광","호텔","항공서비스","승무원","군인","사관","국제","기업","CEO","유통","물류","노무"]],
 ["edu","교육",["교사","선생님","교육","교대","초등","유아","사범","특수교육","임용","강사","보육","체육교육","상담교사"]],
 ["sci","자연과학",["수학","통계","물리","화학","생명과학","생물","지구","환경","천문","우주","기상","해양","과학자","연구원","농업","식품","산림","동물","수의"]],
 ["eng","공학·IT",["공학","컴퓨터","소프트웨어","프로그래머","개발자","코딩","AI","인공지능","데이터","기계","전기","전자","반도체","로봇","자동차","신소재","건축","토목","항공우주","게임","보안","화공","에너지","드론","IT"]],
 ["med","의약·보건",["의사","의대","의예","치과","치의","한의","약사","약학","간호","물리치료","작업치료","임상","방사선","보건","응급","구급","소방","영양","치위생","재활","의료","바이오","제약","수의사"]],
 ["media","미디어·콘텐츠",["미디어","방송","PD","기자","아나운서","언론","신문","광고","홍보","콘텐츠","영상","유튜브","크리에이터","웹툰","디자인","디자이너","영화","연극","엔터","예능","작곡","SNS"]]
];
// 우리 학교 데이터가 없을 때 쓰는 일반 추천 (2022 개정 교육과정, 무료 자료 02 기준)
const GEN={
 hum:{core:["문학","독서와 작문","주제 탐구 독서","영어Ⅱ","영미 문학 읽기","세계사"],more:["화법과 언어","문학과 영상","심화 영어","윤리와 사상","인문학과 윤리","제2외국어"]},
 soc:{core:["사회와 문화","경제","확률과 통계","미적분Ⅰ","정치 / 법과 사회"],more:["경제 수학","실용 통계","금융과 경제생활","사회문제 탐구","국제 관계의 이해","직무 영어"]},
 edu:{core:["희망 교과의 일반·진로선택 과목","사회와 문화","현대사회와 윤리"],more:["교육학 (교양)","심리학 (교양)","독서 토론과 글쓰기","영어 발표와 토론","윤리문제 탐구"]},
 sci:{core:["대수","미적분Ⅰ","미적분Ⅱ","희망 분야 과학 일반선택","희망 분야 과학 진로선택"],more:["기하","확률과 통계","수학과제 탐구","융합과학 탐구","데이터 과학"]},
 eng:{core:["미적분Ⅱ","기하","물리학","역학과 에너지","전자기와 양자"],more:["화학 / 물질과 에너지","정보","인공지능 기초","인공지능 수학","데이터 과학","직무 영어"]},
 med:{core:["생명과학","화학","세포와 물질대사","미적분Ⅰ","확률과 통계"],more:["생물의 유전","화학 반응의 세계","미적분Ⅱ","보건 (교양)","윤리문제 탐구"]},
 media:{core:["매체 의사소통","문학과 영상","사회와 문화","확률과 통계"],more:["독서 토론과 글쓰기","미디어 영어","세계 문화와 영어","정보","사회문제 탐구"]}
};
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const norm=s=>(s||"").replace(/\s+/g,"").toLowerCase();
function whichSchool(q){const s=norm(q);if(!s)return null;
  if(/성산/.test(s)&&/중/.test(s)&&!/고/.test(s))return "mid";
  if(/성서|성서고/.test(s))return "sx";
  if(/성산/.test(s))return "ss";
  if(/경원/.test(s))return "kw";
  if(/중(학교)?$/.test(s))return "mid";
  return "other"}
function whichTrack(q){const s=norm(q);if(!s)return null;let best=null,score=0;
  if(/교사|선생님|교대|사범|임용/.test(s))return "edu";
  TRACKS.forEach(([id,name,kw])=>{let sc=0;if(s.includes(norm(name).replace("·","")))sc+=3;
    kw.forEach(k=>{if(s.includes(k.toLowerCase()))sc+=k.length>=3?2:1});
    const dept=(D.ss&&D.ss.careers.find(c=>c.id===id)||{}).dept||"";
    dept.split(/[,\s]+/).forEach(w=>{if(w.length>=2&&s.includes(norm(w)))sc+=2});
    if(sc>score){score=sc;best=id}});
  return best}

function mount(root){
  const f=root.querySelector("form");const out=root.querySelector(".fd-out");
  const iS=f.elements.school,iG=f.elements.grade,iC=f.elements.career;let pick=null;
  const chips=root.querySelector(".fd-tracks");
  TRACKS.forEach(([id,name])=>{const b=el("button",null,name);b.type="button";b.dataset.id=id;b.onclick=()=>{pick=id;mark();run(true)};chips.append(b)});
  const mark=()=>chips.querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.id===pick));
  iC.addEventListener("input",()=>{pick=null;mark()});
  f.addEventListener("submit",e=>{e.preventDefault();run(true)});
  root.querySelectorAll("[data-school-pick]").forEach(b=>b.onclick=()=>{iS.value=b.dataset.schoolPick;run(false)});

  function list(items,start,core){const ol=el("ol","fd-pri");ol.start=start;items.forEach((t,i)=>{const li=el("li");li.append(el("span","no",start+i),el("span","nm",t));if(core)li.append(el("span","tag","핵심"));ol.append(li)});return ol}
  function block(title,sub){const b=el("div","fd-blk");b.append(el("h4",null,title));if(sub)b.append(el("p","fd-sub",sub));return b}

  function run(scroll){
    const sc=whichSchool(iS.value);const tr=pick||whichTrack(iC.value);const g=+iG.value||1;
    out.replaceChildren();out.hidden=false;
    if(!sc){out.append(el("p","fd-warn","학교 이름을 입력해 주세요. 예: 성산고, 성서고, 경원고"));iS.focus();return}
    if(sc==="mid"){out.append(el("p","fd-warn","이 검색은 고등학생용입니다. 중학생은 상담에서 진학할 고등학교의 과목 구조를 미리 안내해 드립니다."));return}
    if(!tr){const p=el("p","fd-warn",iC.value.trim()?"「"+iC.value.trim()+"」에 맞는 계열을 찾지 못했어요. 아래 7개 계열 중 가까운 것을 눌러 주세요.":"희망 진로를 입력하거나, 아래 계열 중 하나를 눌러 주세요.");out.append(p);chips.classList.add("hint");setTimeout(()=>chips.classList.remove("hint"),1600);return}
    const tname=TRACKS.find(t=>t[0]===tr)[1];
    const head=el("div","fd-head");
    const known=D[sc];
    const sname=known?known.name:sc==="kw"?"경원고":iS.value.trim();
    head.append(el("small",null,g+"학년 · "+(iC.value.trim()&&!pick?"「"+iC.value.trim()+"」 → ":"")+tname+" 계열"),el("b",null,sname+" 맞춤 우선순위"));
    out.append(head);
    if(known){
      const c=known.careers.find(x=>x.id===tr);
      head.append(el("span","fd-dept","관련 학과: "+c.dept));
      const y2=block("2학년 선택과목 우선순위",g===1?"내년 수강신청 때 이 순서대로 먼저 확보하세요.":g===2?"지금 듣는 과목입니다. 이 과목 세특을 진로와 연결하세요.":"이미 이수한 과목입니다. 면접에서 배운 점을 설명할 수 있게 정리하세요.");
      y2.append(list(c.y2k,1,true),list(c.y2,c.y2k.length+1,false));
      const y3=block("3학년 선택과목 우선순위",g<=2?(g===1?"2학년 과목과 이어지도록 미리 계획해 두세요.":"다가오는 수강신청에서 이 순서대로 고르세요."):"지금 듣는 과목입니다. 마지막 세특을 진로 탐구로 마무리하세요.");
      y3.append(list(c.y3k,1,true),list(c.y3,c.y3k.length+1,false));
      const cl=block("추천 동아리 (우선순위 순)",known.name+"에 실제로 있는 동아리입니다.");const cg=el("div","fd-clubs");
      c.club.forEach((x,i)=>{const d=el("div","fd-club");const h=el("b",null,(i+1)+". "+x.n);d.append(h);if(x.cat)d.append(el("span","cat",x.cat));if(x.d)d.append(el("p",null,x.d));if(x.g3)d.append(el("p","g3","3학년 탐구반"));cg.append(d)});
      cl.append(cg);
      const pf=block("수행평가 연결 팁");const pp=el("p");pp.innerHTML=c.perf;pf.append(pp);
      if(c.note){const n=el("p","fd-note");n.innerHTML=c.note;pf.append(n)}
      const blocks=g===1?[y2,y3,cl,pf]:[y3,y2,cl,pf];
      const grid=el("div","fd-grid");blocks.forEach(b=>grid.append(b));out.append(grid);
      const act=el("div","fd-act");
      if(known.page){const a=el("a","btn",known.name+" 전담 페이지에서 더 보기 →");a.href="schools/"+known.slug+".html#c-"+tr;act.append(a)}
      act.append(consult(sname,g,tname));out.append(act);
    }else{
      out.append(el("p","fd-warn",(sc==="kw"?"경원고":"「"+sname+"」")+"는 아직 학교별 편제표 분석이 올라가 있지 않아, 2022 개정 교육과정 기준의 계열 공통 추천을 보여 드립니다. 상담 때 학교 편제표에 맞춰 정확히 짚어 드려요."));
      const gn=GEN[tr];const b1=block("먼저 챙길 핵심 과목");b1.append(list(gn.core,1,true));
      const b2=block("함께 들으면 좋은 과목");b2.append(list(gn.more,gn.core.length+1,false));
      const grid=el("div","fd-grid");grid.append(b1,b2);out.append(grid);
      const act=el("div","fd-act");const a=el("a","btn","진로별 추천 과목 자료 보기 →");a.href="resources/career-subjects.html";act.append(a,consult(sname,g,tname));out.append(act);
    }
    if(scroll)out.scrollIntoView({block:"start"});
  }
  function consult(s,g,t){const b=el("a","btn red","이 결과로 상담 신청");b.href="#form";
    b.onclick=()=>{const fs=document.getElementById("f-school"),fm=document.getElementById("f-memo");
      if(fs&&!fs.value)fs.value=s+" "+g+"학년";if(fm&&!fm.value)fm.value="희망 진로: "+(iC.value.trim()||t)+" ("+t+" 계열) — 과목 선택·동아리 상담 희망"};return b}
}
document.querySelectorAll("[data-finder]").forEach(mount);
})();
