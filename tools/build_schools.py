#!/usr/bin/env python3
"""성산고·성서고 전담 페이지 생성기.

데이터: tools/data/*_perf.json (2026학년도 2학기 교수학습 및 평가 운영 계획에서 추출)
실행:  python3 tools/build_schools.py  ->  schools/seongsan.html, schools/seongseo.html
"""
import json, os, re
from html import escape as E

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, "tools", "data")


def kind(t):
    if "듣기" in t: return "영어듣기"
    if re.search(r"실험|측정", t): return "실험"
    if re.search(r"발표|연설|토론|면접|구술|말하기|프레젠테이션|실연|낭독|모의법정|디베이트|노래|연주|부르기|구두", t): return "발표·실연"
    if re.search(r"프로그램|피지컬 컴퓨팅|코딩|장치 제작|구현", t): return "코딩·제작"
    if re.search(r"제작|디자인|포스터|카드 ?뉴스|인포그래픽|마인드맵|사전|노트|명함|캘리|전시|표현하기|페임랩|시제품|설계하기|모형", t): return "제작·디자인"
    if re.search(r"글|논술|보고서|에세이|칼럼|저널|평석|제안서|감상문|비평|로그|성찰록|서술|작성|시놉시스|추천사|개정안", t): return "글쓰기·보고서"
    return "기능·실기"


def is_dec(w):
    return bool(re.search(r"(?<![0-9])12(월|/)", w))


def perf_section(data, eng_note):
    by = {g: [s for s in data if s["grade"] == g and s["perf"]] for g in (1, 2, 3)}
    allp = [p for s in data for p in s["perf"]]
    kinds = {}
    for p in allp:
        kinds[kind(p["title"])] = kinds.get(kind(p["title"]), 0) + 1
    writing = kinds.get("글쓰기·보고서", 0)
    speak = kinds.get("발표·실연", 0)
    out = [f'<div class="stat"><div><b>{len(data)}개</b><span>2학기 평가 계획 과목</span></div>'
           f'<div><b>{len(allp)}개</b><span>수행평가 과제</span></div>'
           f'<div><b>{writing}개</b><span>글쓰기·보고서형 ({round(writing*100/len(allp))}%)</span></div>'
           f'<div><b>{speak}개</b><span>발표·실연형</span></div></div>']
    out.append('<div class="tabs" role="tablist">' + "".join(
        f'<button type="button" role="tab" aria-selected="{"true" if g == 1 else "false"}" data-g="{g}">{g}학년</button>' for g in (1, 2, 3)) + "</div>")
    for g in (1, 2, 3):
        out.append(f'<div class="tp" data-g="{g}"{"" if g == 1 else " hidden"}>')
        if g == 3:
            out.append('<p class="src">3학년은 2024학년도 입학생(2015 개정 교육과정) 과목입니다. 대부분 9~10월에 마무리되었습니다.</p>')
        subs = sorted(by[g], key=lambda s: (0 if ("영어" in s["subject"] or "영미" in s["subject"]) else 1))
        for s in subs:
            eng = "영어" in s["subject"] or "영미" in s["subject"]
            sp = s["split"]
            split = (f"지필 {sp[0]} · 수행 {sp[1]}" if len(sp) == 2 and sp[0] not in ("-", "-%", "0%")
                     else "이수 과목 (성적 미산출)" if sp and sp[0] in ("이수", "P/F") else "수행평가 100%")
            out.append(f'<div class="pa{" eng" if eng else ""}"><h4>{E(s["subject"])}<span class="sp">{split}</span>'
                       + ('<span class="eb">영어 전문 관리</span>' if eng else "") + "</h4><ul>")
            for p in s["perf"]:
                dec = is_dec(p["when"])
                out.append(f'<li{" class=\"dec\"" if dec else ""}><span><span class="ty">{kind(p["title"])}</span>{E(p["title"])}</span>'
                           f'<span class="r">{E(p["ratio"])}</span><span class="w">{E(p["when"])}{" · 12월 진행" if dec else ""}</span></li>')
            out.append("</ul></div>")
        out.append("</div>")
    out.append(f'<div class="box tip"><b>영어 수행평가, 이렇게 대비합니다</b>{eng_note}</div>')
    return "\n".join(out)


def chips(items, k=False):
    return "".join(f'<span class="chip{" k" if k else ""}">{E(i)}</span>' for i in items)


def career_section(careers):
    out = ['<div class="jump">' + "".join(f'<a href="#c-{c["id"]}">{E(c["name"])}</a>' for c in careers) + "</div>"]
    for c in careers:
        out.append(f'<article class="career" id="c-{c["id"]}"><h3>{E(c["name"])} 계열</h3><div class="dept">{E(c["dept"])}</div><dl>')
        out.append(f'<dt>2학년 선택</dt><dd>{chips(c["y2k"], True)}{chips(c["y2"])}</dd>')
        out.append(f'<dt>3학년 선택</dt><dd>{chips(c["y3k"], True)}{chips(c["y3"])}</dd>')
        out.append(f'<dt>추천 동아리</dt><dd>{chips(c["club"], True)}</dd>')
        out.append(f'<dt>수행평가 연결</dt><dd>{c["perf"]}</dd>')
        if c.get("note"):
            out.append(f'<dt>체크</dt><dd>{c["note"]}</dd>')
        out.append("</dl></article>")
    return "\n".join(out)


def club_section(clubs, g3_label):
    out = ['<div class="clubs">']
    for name, cat, desc, g3 in clubs:
        out.append(f'<div class="club{" g3" if g3 else ""}"><b>{E(name)}</b><span class="cat">{E(cat)}</span><p>{E(desc)}</p></div>')
    out.append("</div>")
    if g3_label:
        out.append(f'<p class="src">회색 카드는 {g3_label}</p>')
    return "\n".join(out)


def curriculum_section(groups):
    out = []
    for title, when, subs, note in groups:
        out.append(f'<div class="grp"><b class="h">{E(title)}<span class="when">{E(when)}</span></b>{chips(subs)}'
                   + (f'<p class="src">{note}</p>' if note else "") + "</div>")
    return "\n".join(out)


PAGE = """<!doctype html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>{name} 전담 관리 | 영어종결센터 이곡학원</title>
<meta name="description" content="{desc}">
<link rel="canonical" href="https://www.etceg.co.kr/schools/{slug}.html">
<meta property="og:type" content="article">
<meta property="og:site_name" content="영어종결센터 이곡학원">
<meta property="og:title" content="{name} 전담 관리 · 시험 일정 · 수행평가 · 과목 선택">
<meta property="og:description" content="{desc}">
<meta property="og:url" content="https://www.etceg.co.kr/schools/{slug}.html">
<meta property="og:image" content="https://www.etceg.co.kr/icon-192.png">
<link rel="icon" href="/favicon.ico" sizes="any">
<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32.png">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+KR:wght@500;700&family=Noto+Sans+KR:wght@400;500;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="../resources/doc.css">
<link rel="stylesheet" href="cal.css?v=20261204a">
<link rel="stylesheet" href="school.css?v=20261204a">
</head>
<body>
<div class="top"><div class="in">
  <a class="home" href="/"><img src="/apple-touch-icon.png" alt=""><span>영어종결센터 이곡학원</span></a>
  <span class="sp"></span>
  <a class="btn o pr" href="{other_slug}.html">{other} 보기</a>
  <a class="btn" href="/#visit">상담 신청</a>
</div></div>

<header class="cover sch"><div class="in">
  <small>1교 1담당 · {name} 전담</small>
  <h1>{name}, 저희가 가장 잘 압니다</h1>
  <p>{intro}</p>
  <div class="facts">{facts}</div>
</div></header>

<main class="in">
  <section class="now" id="now">
    <h2>지금, 12월에 할 일</h2>
    {now}
  </section>

  <nav class="toc" aria-label="목차"><b>목차</b><ol>
    <li><a href="#cal">{name} 학사 일정 달력</a></li>
    <li><a href="#perf">2학기 과목별 수행평가</a></li>
    <li><a href="#cur">{name} 과목 선택 구조</a></li>
    <li><a href="#career">진로별 과목 · 동아리 추천</a></li>
    <li><a href="#clubs">{name} 동아리 전체 목록</a></li>
  </ol></nav>

  <section id="cal">
    <h2><span class="n">01</span>{name} 학사 일정 달력</h2>
    <p>정기고사, 학력평가, 영어듣기평가, 방학 일정을 한눈에 볼 수 있습니다. 날짜를 누르면 그날 일정이 나옵니다.</p>
    <div data-cal data-school="{code}"></div>
    <p class="src">출처: {name} 2026학년도 연간 학사 일정. 학교 사정에 따라 바뀔 수 있습니다.</p>
  </section>

  <section id="perf">
    <h2><span class="n">02</span>2학기 과목별 수행평가</h2>
    <p>{name}가 공개한 2026학년도 2학기 평가 계획을 과목별로 정리했습니다. <span class="hl">12월에 진행되는 과제</span>는 붉게 표시했습니다.</p>
    {perf}
    <p class="src">출처: {name} 2026학년도 2학기 교수·학습 및 평가 운영 계획. 반영 비율은 학기 성적 전체(100%) 기준입니다.</p>
  </section>

  <section id="cur">
    <h2><span class="n">03</span>{name} 과목 선택 구조</h2>
    <p>{cur_intro}</p>
    {cur}
  </section>

  <section id="career">
    <h2><span class="n">04</span>진로별 과목 · 동아리 추천</h2>
    <p><b>{name}에 실제로 개설된 과목과 동아리만</b> 골라 진로별로 묶었습니다. <span class="chip k">빨간 칩</span>은 우선 추천입니다.</p>
    {careers}
  </section>

  <section id="clubs">
    <h2><span class="n">05</span>{name} 동아리 전체 목록</h2>
    <p>{club_intro}</p>
    {clubs}
  </section>

  <div class="cta">
    <div><h2>{name} 학생, 전담 선생님이 기다립니다</h2><p>학교 교과서·부교재·기출 분석, 수행평가 대비, 과목 선택과 생기부 설계까지 함께합니다.</p></div>
    <div class="acts"><a class="btn" href="/#visit">상담 신청</a><a class="btn o" href="tel:0537161238">053-716-1238</a></div>
  </div>
  <p class="noprint" style="text-align:center;margin:0 0 8px"><a class="btn o" href="{other_slug}.html">{other} 전담 페이지 보기 →</a></p>
</main>

<footer><div class="in">
  이 페이지는 {name}가 공개한 2026학년도 학사 일정, 교육과정 편성·운영 계획, 교수·학습 및 평가 운영 계획, 창의적 체험활동 동아리 운영 계획을 바탕으로 정리했습니다. 학교 운영에 따라 바뀔 수 있으니 최종 내용은 학교 안내를 확인해 주세요.<br>
  © 영어종결센터 이곡학원 · 대구 달서구 이곡동 1248-8, 4층 · 053-716-1238
</div></footer>
<script src="cal.js?v=20261204a"></script>
<script>
document.querySelectorAll('.tabs').forEach(t=>{{const bs=[...t.querySelectorAll('button')];bs.forEach(b=>b.addEventListener('click',()=>{{bs.forEach(x=>x.setAttribute('aria-selected',x===b));document.querySelectorAll('.tp').forEach(p=>p.hidden=p.dataset.g!==b.dataset.g)}}))}});
</script>
</body>
</html>
"""


def build(cfg):
    data = json.load(open(os.path.join(DATA, cfg["data"]), encoding="utf-8"))
    html = PAGE.format(
        name=cfg["name"], slug=cfg["slug"], code=cfg["code"], other=cfg["other"], other_slug=cfg["other_slug"],
        desc=E(cfg["desc"]), intro=cfg["intro"],
        facts="".join(f"<span>{E(f)}</span>" for f in cfg["facts"]),
        now=cfg["now"], perf=perf_section(data, cfg["eng_note"]),
        cur_intro=cfg["cur_intro"], cur=curriculum_section(cfg["cur"]),
        careers=career_section(cfg["careers"]),
        club_intro=cfg["club_intro"], clubs=club_section(cfg["clubs"], cfg.get("g3_label")),
    )
    open(os.path.join(ROOT, "schools", cfg["slug"] + ".html"), "w", encoding="utf-8").write(html)
    print("wrote", cfg["slug"])


if __name__ == "__main__":
    import school_config
    for c in school_config.SCHOOLS:
        build(c)
