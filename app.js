/* ===== 규정 데이터: 학년도가 바뀌면 이 부분을 갈아 끼웁니다 ===== */
let RULE={school:"A중학교 2025 학업성적관리규정(안)",office:"2026학년도 부산 중학교 학업성적관리 시행지침"};
const NOREV="규정에 정해진 비율 적용 (따로 비율을 정하는 심의는 아님). 위원회에 올리면 사실·서류·계산을 확인";
const A="출석인정결석", S="질병결석", U="미인정결석", P="100%", E="80%", L="학년 최하점의 차하점(-1점)";
const R=[
["출석인정",[
{n:"법정 감염병(학교장 인정 비법정 포함)",att:A,rate:P,docs:"병명·격리 기간을 확인할 서류 (규정에 종류 명시 없음)",ref:"규정 제8조①1가, 제19조②1"},
{n:"천재지변",att:A,rate:P,docs:"규정에 명시 없음",ref:"제8조①1가, 제19조②1"},
{n:"학교보건법에 따른 등교중지",att:A,rate:P,docs:"등교중지 결정 근거",ref:"제8조①1가, 제19조②3"},
{n:"병역·증인 출두 등 공적 의무",att:A,rate:P,docs:"출석 통지서 등 (규정에 종류 명시 없음)",ref:"제8조①1가, 제19조②2"},
{n:"경조사",att:A,rate:P,docs:"규정에 서류 종류 명시 없음",ref:"제8조①1가, 제19조②6",warn:"인정 일수: 형제·자매·부·모 결혼 1일 / 본인 입양 20일 / 부모·조부모·외조부모 사망 5일 / 증조부모·형제자매(배우자)·부모의 형제자매(배우자) 사망 3일. 토·공휴일·재량휴업일 제외."},
{n:"학교·교육청·국가 대표 대회·훈련",att:A,rate:P,docs:"학교장 허가(사전)",ref:"제8조①1가, 제19조②3",warn:"학생선수는 중학교 35일 범위. 국가대표·전국(소년)체전은 위원회 심의를 거쳐 초과 허용 가능."},
{n:"교외체험학습",att:A+" (허가된 경우)",rate:P,docs:"3일 전 신청서·학습계획서, 종료 후 10일 내 보고서",ref:"제8조①1가, 제19조②3나",warn:"지필평가 기간과 평가 후 3일은 학칙상 불허 기간입니다. 시험 기간 신청은 허가 대상이 아닌지 먼저 확인하세요."},
{n:"학교폭력 피해학생 보호조치(법 제16조)",att:A,rate:P,docs:"보호조치 결정 근거",ref:"제8조①1가, 제19조②8"},
{n:"학교폭력 피해(보호조치 요청 전)",att:A+" (학교장 인정)",rate:P,docs:"전담기구 조사·확인",ref:"제8조①1가, 제19조②8",warn:"지침 별표3은 '학교장 결정' 사항입니다. 학교 규정은 100%로 정해 두었습니다."},
{n:"가정폭력 임시보호 기간",att:A,rate:P,docs:"임시보호 확인 자료",ref:"제8조①1가",warn:"지침 별표3은 '학교장 결정' 사항입니다. 학교 규정은 100%로 정해 두었습니다."},
{n:"전·편입학, 재취학으로 인한 결시",att:"학적 처리에 따름",rate:P,docs:"전입 관련 자료",ref:"제8조①1가, 제13조②"},
{n:"기타 부득이한 사유(학교장 허가)",att:A,rate:P,docs:"학교장 허가",ref:"제8조①1가, 제19조②7",warn:"제8조①1라에도 '기타 부득이한 사유(위원회 심의 후 허가)'가 있습니다. 어느 쪽인지 애매하면 위원회에 올리세요.",rev:"사유가 라목에 해당하면 심의 필요"}
]],
["생리통",[
{n:"생리통(극심해 출석이 어려움)",att:A+" (월 1일). 지각·조퇴·결과는 3회를 1일로 산정",rate:E+" (질병결석과 동일)",docs:"규정에 서류 종류 명시 없음. 학교 확인 방식 점검",ref:"제8조①1나, 제19조②7가",warn:"출결은 '출석인정결석', 인정점은 병결과 같은 80%입니다. 부산 지침은 '학교장 결정'으로 두었고, 학교 규정(제8조①1나)이 질병결석과 동일하게 처리하도록 정했습니다."}
]],
["질병·기타",[
{n:"질병(일반)",att:S,rate:E,docs:"결석일부터 5일 이내: 결석신고서 + 진단서(의견서·진료확인서)",ref:"제8조①1나, 제19조③",warn:"제19조③2는 비상습 2일 이내 결석에 학부모 의견서·처방전도 인정하지만, 인정점 조항(제8조①1나)은 진단서(소견서)를 적고 있습니다. 시험 결시라면 진단서(소견서)를 받아 두세요."},
{n:"기저질환(미세먼지 민감군)·만성질환",att:S,rate:E,docs:"학기 초 제출한 진단서(소견서)로 갈음 가능 + 결석신고서(5일 이내)",ref:"제8조①1나, 제19조③4~5",warn:"민감군은 미세먼지 관련 소견이 있어야 합니다."},
{n:"건강장애 학생(병원학교·원격수업)",att:S,rate:E,docs:"결석신고서",ref:"제8조①1나, 제19조③3"},
{n:"기타(가족 간병·가사 조력 등)",att:"기타결석",rate:E,docs:"학교장 인정, 결석신고서",ref:"제8조①1나, 제19조⑤",warn:"학교 규정상 기타결석은 1일이라도 특기사항에 사유 입력(제22조③). 2026 기재요령과 대조 필요 → '확인 필요' 탭."}
]],
["미인정",[
{n:"태만·가출·출석거부, 학원·어학연수 등",att:U,rate:L,docs:"담임 확인 기록",ref:"제8조①1다, 제19조④6~7"},
{n:"출석정지",att:U,rate:L,docs:"조치 결정 문서",ref:"제8조①1다, 제19조④1~3"},
{n:"범법행위 책임 사유",att:U,rate:L,docs:"관련 확인 자료",ref:"제8조①1다, 제19조④5",warn:"최종 무죄판결 시 출결은 출석인정으로 바꾸되, 지필평가 성적은 바꾸지 않습니다."},
{n:"경찰 선도프로그램 참여",att:A,rate:L,docs:"참여 확인서",ref:"제8조①1다, 제19조②9",warn:"출결은 '출석인정'인데 인정점은 차하점입니다. 지침 별표3은 '학교장 결정' 사항이니 의도한 규정인지 확인하세요."}
]],
["학교장 결정",[
{n:"상급학교 진학시험·입사시험",att:A+" (학교장 허가 시)",rate:"학교장 결정",docs:"응시 확인 자료",ref:"제8조①1라, 제19조②7",rev:"필요 (심의 후 학교장 허가)",agenda:true},
{n:"학업중단 숙려제 기간",att:A,rate:"학교장 결정(사유에 따라 별도)",docs:"숙려제 참여 확인",ref:"제8조①1라, 제19조②5",warn:"지필평가와 겹치면 응시하게 하는 것이 먼저입니다.",rev:"규정에 명시 없음. 예외 사안이면 심의",agenda:true},
{n:"규정에 없는 예외 사안",att:"사안별 판단",rate:"위원회 심의 후 학교장 결정",docs:"사실 확인 자료",ref:"제3조⑥, 제8조①1라",rev:"필요",agenda:true}
]],
["부정행위",[
{n:"부정행위(협조자 포함)",cheat:true,att:"결시 아님(출결 처리 없음)",rate:"해당 과목 최하점의 차하점. 조직적·고의성이 크면 0점 가능",docs:"학생 진술서, 감독교사 확인 등 증빙",ref:"제7조④ (유형 10가지), 지침 부록 Q30",rev:"필수 (위원회가 유형에 따라 부여)",agenda:true,warn:"절차 예시(지침 Q30): 진술서·증빙 확보 → 학부모 통보 → 위원회 심의 → 결과 통보 → 성적 처리 → 징계는 선도규정. 예시의 '0점'과 학교 규정(차하점 원칙)이 다르니 학교 규정을 따릅니다."}
]]
];
const CHECKS=[
["2026 지침에서 확인한 것",
[
"용어: 지침은 '지필평가' 대신 '정기시험'(중간·기말 등 일제식 정기고사)을 씁니다. 근거는 교육부훈령 제555호(2026.2.12.)입니다.",
"인정점 소수 처리: [별표3] 2.는 '수기 산출 시 소수 셋째 자리에서 반올림하여 소수 둘째 자리'로 정합니다. 이 앱도 그렇게 계산하므로 버림으로 만든 자료와 끝자리가 다를 수 있습니다.",
"인정점 상한: 인정점이 교과 최고점을 넘으면 최고점까지만 부여합니다 ([별표3] 2.가).",
"'순수응시생' 정의: 해당 시험을 응시한 후 면제·유예·장기결석 정원외·전출한 학생은 포함하고, 해당 고사 결시생과 고사 이후 전입·재취학생은 제외합니다 ([별표3] 2.가).",
"100% 항목이 늘었습니다: 공직선거법에 따른 투표 참여, 의정활동(수업일수 10% 이내)이 추가되었습니다 ([별표3] 1. 7·8호).",
"교외체험학습: 정기시험 기간 중에는 허가하지 않는 것이 원칙입니다 ([별표3] 1. 4호 단서).",
"수행평가 AI 도구: 시행 전 학생 유의사항 안내가 필요하고 운영 기준 5개(활용 범위 설정, 활용 과정 표기 지도, 사전교육, 실시간 활동 중심의 개별화된 평가, 개인정보 입력 주의)가 제시됩니다 (Ⅳ.2.다.7).",
"수행평가 반영: 한 학기 환산점 100점 중 40점 이상. 과학은 실험 관련 수행평가 50% 이상, 영어는 영어듣기능력평가 25% 이내, 국어는 독서활동 25% 이상 (Ⅳ.2.다.8).",
"수행평가만으로 성적을 내는 경우 최소 2개 영역 이상 실시합니다 (Ⅳ.2.다.12)."
]],
["학교 규정에서 정해야 하는 것 (지침이 위임)",
[
"출결 특기사항: '장기(기타)결석 사유 등 특기사항 입력 기준'은 학업성적관리위원회 심의 사항입니다 ([별표1] 2. 16호).",
"지각·조퇴·결과의 구체 기준과 절차는 학교 규정에 따라 학교장이 정합니다 (Ⅳ.3.가.6)가).",
"생리인정결석의 출결 산정 기준(월 1일, 지각·조퇴·결과 3회를 1일로 산정 등)도 위원회 심의 사항입니다 ([별표1] 2. 14·15호).",
"재시험 결시자 처리, 소인수 과목 등급 산출, 학적변동자 유사교과 인정 방법은 위원회 심의 사항입니다 ([별표1] 2. 6·7호).",
"미이수 기준 비율과 보충학습 방법은 학교 규정 사항입니다. '규정' 탭에서 값을 바꿔 두세요."
]],
["처리 결과가 갈릴 수 있는 지점",
[
"수행평가 결시: 학교 규정이 '지필 기준에 준함'과 '미제출 30점·장기결석 20점'을 함께 두면 어느 쪽을 쓸지 위원회에서 정해야 합니다.",
"질병 2일 이내 결석: 출결 증빙(학부모 의견서 등)과 인정점 서류(진단서·소견서) 요건이 다를 수 있습니다.",
"'기타 부득이한 사유'가 100%([별표3] 9호)와 학교장 결정(18호)에 모두 해당할 수 있습니다.",
"경찰 선도프로그램·생리통: 출결은 출석인정이어도 인정점 비율은 학교 규정에 따라 달라질 수 있습니다.",
"1학년 1학기 모두결시: 이전 학기가 없어 이 앱의 '이전 학기 점수' 계산을 쓸 수 없습니다. [별표3] 2.의 기준점수 없는 방법을 위원회에서 정하세요."
]],
["문서·자료 확인",
[
"받은 학교 규정 파일 이름이 '규정안'입니다. 확정본과 다른지 확인하고, 확정되면 '규정' 탭에 반영하세요.",
"외국 학교 이수 시수의 환산·인정 방법은 지침에 명시가 없습니다. 위원회 결정이 필요합니다.",
"규정 조항 표기가 어긋난 곳이 보이면 원문과 대조하세요 (예: 제20조④가 제21조②를 가리킴, '공적선거법'→'공직선거법')."
]]
];

const $=id=>document.getElementById(id);
const el=(t,txt,cls)=>{const e=document.createElement(t);if(txt!=null)e.textContent=txt;if(cls)e.className=cls;return e};
const KEY="absence-helper-v1";
let agenda=[];
try{const v=JSON.parse(localStorage.getItem(KEY));if(Array.isArray(v))agenda=v}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(agenda))}catch(e){}};

const TABS=["case","calc","doc","cases","rules","chk"];
function showTab(name){
  document.querySelectorAll("nav button").forEach(x=>x.setAttribute("aria-selected",String(x.dataset.tab===name)));
  TABS.forEach(id=>{const s=$(id);if(s)s.hidden=id!==name});
  try{localStorage.setItem(KEY+"-tab",name)}catch(e){}
  if(name==="cases"&&window.CASES_READY)window.CASES_READY();
  if(name==="rules"&&window.RULES_READY)window.RULES_READY();
  window.scrollTo(0,0);
}
document.querySelectorAll("nav button").forEach(b=>b.onclick=()=>showTab(b.dataset.tab));

const flat=[];
R.forEach(([,list])=>list.forEach(r=>flat.push(r)));
const SHORT=["법정 감염병","천재지변","등교중지","공적 의무","경조사","대회·훈련","교외체험학습","학폭 보호조치","학폭 피해","임시보호","전·편입","학교장 허가",
"생리통","질병","만성질환","건강장애","가족 간병 등","태만·가출 등","출석정지","범법행위","경찰 선도프로그램","진학·입사시험","숙려제","예외 사안",""];
const CATS=[["공결 (출석인정결석) · 100%","공결",[0,1,2,3,4,5,6,7,8,9,10,11]],
["병결 (질병결석) · 80%","병결",[13,12,14,15]],
["기타결 (기타결석) · 80%","기타결",[16]],
["미인정결 · 차하점","미인정결",[17,18,19,20]],
["학교장 결정","학교장 결정",[21,22,23]],
["부정행위","부정행위",[24]]];
CATS.forEach(([lab],i)=>{const o=el("option",lab);o.value=i;$("cat").appendChild(o)});
function fillReasons(){
  const box=$("reason");box.textContent="";
  CATS[$("cat").value][2].forEach(i=>{const o=el("option",flat[i].n);o.value=i;box.appendChild(o)});
}
$("kind").addEventListener("change",()=>{
  $("srcWrap").hidden=$("kind").value!=="exam";
  const on=$("kind").value==="listen",f=$("subj");
  if(on){f.value="영어듣기";f.readOnly=true}else if(f.readOnly){f.value="";f.readOnly=false}
});
$("cat").onchange=fillReasons;$("cat").value=1;fillReasons();
let ratioOf=t=>/차하점/.test(t)?"min":/^80%/.test(t)?0.8:/^100%/.test(t)?1:null;

/* 점수표 */
const DK=KEY+"-data";
const SAMPLE={base:"1학기 기말고사(가상)",
stu:"학번\t이름\t국어\t역사\t수학\t과학\t영어\n1104\t가상학생A\t83\t77\t64\t92\t79\n1218\t가상학생B\t56\t61\t49\t53\t62\n2109\t가상학생C\t91\t87\t95\t84\t93\n2217\t가상학생D\t42\t36\t29\t33\t41\n2305\t가상학생E\t72\t66\t58\t69\t54\n3112\t가상학생F\t47\t52\t44\t39\t46\n3203\t가상학생G\t89\t78\t82\t96\t86",
sub:"학년\t과목\t결시평균\t결시최하점\t기준평균\t만점"};
["1","2","3"].forEach(g=>[["국어",67,15,70],["역사",72,11,75],["수학",58,7,60],["과학",63,13,60],["영어",69,10,73]].forEach(([n,m1,min,m2])=>{SAMPLE.sub+=`\n${g}\t${n}\t${m1}\t${min}\t${m2}\t100`}));
{
  const shift=d=>SAMPLE.stu.split("\n").map((l,i)=>i?l.split("\t").map((c,j)=>j<2?c:Math.min(100,Math.max(0,Number(c)+d))).join("\t"):l).join("\n");
  SAMPLE.pmid=shift(-4);SAMPLE.pfin=shift(2);SAMPLE.pm="avg";
  SAMPLE.pavg="학년\t과목\t중간평균\t기말평균";
  ["1","2","3"].forEach(g=>[["국어",68,72],["역사",71,75],["수학",57,61],["과학",62,64],["영어",70,72]].forEach(r=>{SAMPLE.pavg+=`\n${g}\t${r[0]}\t${r[1]}\t${r[2]}`}));
}
let data={base:"",stu:"",sub:""};
try{data=Object.assign(data,JSON.parse(localStorage.getItem(DK)))}catch(e){}
const rowsOf=t=>t.split(/\r?\n/).map(l=>l.trim()).filter(Boolean).map(l=>(l.includes("\t")?l.split("\t"):l.split(/[,\s]+/)).map(c=>c.trim()));
const numOr=t=>t!=null&&t!==""&&!isNaN(Number(t))?Number(t):"";
let DB={students:new Map(),info:new Map(),subjects:[]};
function parseData(){
  const st=rowsOf(data.stu),su=rowsOf(data.sub),db={students:new Map(),info:new Map(),subjects:st[0]?st[0].slice(2):[]};
  st.slice(1).forEach(r=>db.students.set(r[0],{name:r[1]&&r[1]!=="-"?r[1]:"",scores:Object.fromEntries(db.subjects.map((n,i)=>[n,numOr(r[i+2])]))}));
  su.slice(1).forEach(r=>db.info.set(r[0]+"|"+r[1],{m1:numOr(r[2]),min:numOr(r[3]),m2:numOr(r[4]),max:numOr(r[5])}));
  db.prev=new Map();db.prevAvg=new Map();
  [["mid",data.pmid],["fin",data.pfin]].forEach(([k,t])=>{
    const rows=rowsOf(t||""),names=rows[0]?rows[0].slice(2):[];
    rows.slice(1).forEach(r=>{const e=db.prev.get(r[0])||{mid:{},fin:{}};names.forEach((n,i)=>e[k][n]=numOr(r[i+2]));db.prev.set(r[0],e)});
  });
  rowsOf(data.pavg||"").slice(1).forEach(r=>db.prevAvg.set(r[0]+"|"+r[1],{mid:numOr(r[2]),fin:numOr(r[3])}));
  DB=db;
}
parseData();
const isSample=()=>data.stu===SAMPLE.stu||data.sub===SAMPLE.sub;
const fillData=d=>{$("baseName").value=d.base||"";$("tStu").value=d.stu||"";$("tSub").value=d.sub||"";$("tPm").value=d.pmid||"";$("tPf").value=d.pfin||"";$("tPa").value=d.pavg||"";$("pm").value=d.pm||"avg"};
fillData(data);
$("btnSample").onclick=()=>{fillData(SAMPLE);$("dataMsg").textContent="가상 점수를 채웠어요. 아래 '점수표 적용'을 누르세요."};
$("btnData").onclick=()=>{
  data={base:$("baseName").value.trim(),stu:$("tStu").value.trim(),sub:$("tSub").value.trim(),pmid:$("tPm").value.trim(),pfin:$("tPf").value.trim(),pavg:$("tPa").value.trim(),pm:$("pm").value};
  parseData();try{localStorage.setItem(DK,JSON.stringify(data))}catch(e){}
  $("dataMsg").textContent=`학생 ${DB.students.size}명, 과목 정보 ${DB.info.size}건을 적용했어요.`+(isSample()?" (가상 점수)":"");
  drawAgenda();autoName();
};
const sid=x=>x.cls&&x.num?`${x.grade}${x.cls}${String(x.num).padStart(2,"0")}`:"";
let autoFilled="";
function autoName(){
  const st=DB.students.get(sid({grade:$("grade").value,cls:$("cls").value,num:$("num").value}));
  if(!$("sname").value||$("sname").value===autoFilled){autoFilled=st?st.name:"";$("sname").value=autoFilled}
}
["grade","cls","num"].forEach(i=>$(i).addEventListener("input",autoName));

/* 학생·과목별 인정점 */
const subjectsOf=x=>{const a=(x.subj||"").split(/\s*[,、\/·]\s*/).filter(Boolean);return a.length?a:["과목 미입력"]};
const LSAMPLE={lavg:76,mid:70,fin:73,min:20,max:100};
const shared=g=>Object.assign({},isSample()?LSAMPLE:{},(notes.listen&&notes.listen[g])||{});
const LMETHODS=[["both","중간·기말 평균에 준함 (한 번만 봤으면 그 시험)"],["mid","중간고사에 준함"],["fin","기말고사에 준함"],["none","지필 모두 결시: 다른 수행평가 기준"]];
const mean=a=>a.reduce((p,q)=>p+q,0)/a.length;
const clean=n=>Math.round(n*1000)/1000;
function listenCalc(x,o,ratio){
  const L=shared(x.grade),st=DB.students.get(sid(x)),eng=st&&st.scores["영어"]!==""&&st.scores["영어"]!=null?st.scores["영어"]:"";
  const get=(k,auto)=>o[k]!=null?o[k]:(auto==null?"":auto);
  const v={method:o.method||notes.listenMethod||"both",
    mid:get("mid",/중간/.test(data.base)?eng:isSample()&&eng!==""?eng-3:""),
    fin:get("fin",/기말/.test(data.base)?eng:""),
    sOther:get("sOther",""),allOther:get("allOther","")};
  const r={ratio,v,L,score:null,formula:"",note:""},has=t=>t!==""&&t!=null;
  if(ratio==="min"){
    if(!has(L.min))r.note="듣기평가 최하점이 필요해요";
    else{r.score=Math.max(round2(Number(L.min)-1),0);r.formula=`듣기 최하점(${L.min}점)의 차하점(-1)`}
    return r;
  }
  if(!ratio){r.note="위원회에서 비율 결정";return r}
  let sc="",base="",name="";
  if(v.method==="none"){sc=v.sOther;base=v.allOther;name="듣기 제외 수행평균"}
  else{
    const pairs=[["중간",v.mid,L.mid],["기말",v.fin,L.fin]].filter(q=>(v.method==="both"||q[0]===(v.method==="mid"?"중간":"기말"))&&has(q[1])&&has(q[2]));
    if(pairs.length){
      sc=clean(mean(pairs.map(q=>Number(q[1]))));base=clean(mean(pairs.map(q=>Number(q[2]))));
      name=pairs.length===2?"영어 지필평균":`영어 ${pairs[0][0]}고사`;
    }
  }
  if(!has(sc)||!has(base)||!Number(base)||!has(L.lavg)){r.note="학생 점수와 평균(듣기 평균 포함)이 필요해요";return r}
  const c=compute("a",{s:Number(sc),m1:Number(L.lavg),m2:Number(base),r:ratio,max:has(L.max)?Number(L.max):null});
  r.score=c.score;r.formula=`${name}(${sc}점) × ${L.lavg}/${base} × ${ratio}`+(c.capped?" → 최고점까지":"");
  return r;
}
const PMNAME={avg:"이전 학기 중간·기말 평균",mid:"이전 학기 중간",fin:"이전 학기 기말",same:"이전 학기 같은 회차"};
function prevCalc(x,subj,o,ratio){
  const st=DB.prev.get(sid(x)),av=DB.prevAvg.get(x.grade+"|"+subj)||{},info=DB.info.get(x.grade+"|"+subj)||{};
  const get=(k,auto)=>o[k]!=null?o[k]:(auto==null?"":auto),has=t=>t!==""&&t!=null;
  const v={pMid:get("pMid",st&&st.mid[subj]),pFin:get("pFin",st&&st.fin[subj]),aMid:get("aMid",av.mid),aFin:get("aFin",av.fin),m1:get("m1",info.m1),max:get("max",info.max)};
  let pm=data.pm||"avg";
  const round=/중간/.test(x.ev||"")?"mid":/기말/.test(x.ev||"")?"fin":"";
  const use=pm==="same"?round:pm;
  const r={ratio,v,pm,score:null,formula:"",note:""};
  if(!use){r.note="평가 이름에 '중간' 또는 '기말'이 있어야 해요";return r}
  const pairs=[["중간",v.pMid,v.aMid,"mid"],["기말",v.pFin,v.aFin,"fin"]].filter(q=>(use==="avg"||use===q[3])&&has(q[1])&&has(q[2]));
  if(!pairs.length||!has(v.m1)){r.note="이전 학기 점수와 평균이 필요해요 (1학년 1학기는 위원회에서 별도 기준)";return r}
  const sc=clean(mean(pairs.map(q=>Number(q[1])))),base=clean(mean(pairs.map(q=>Number(q[2]))));
  if(!base){r.note="평균은 0이 될 수 없어요";return r}
  const c=compute("a",{s:sc,m1:Number(v.m1),m2:base,r:ratio,max:has(v.max)?Number(v.max):null});
  r.score=c.score;
  const two=pairs.length===2;
  r.formula=(two?`이전학기 ${subj} (${pairs[0][1]}+${pairs[1][1]})÷2=${sc}점`:`이전학기 ${pairs[0][0]} ${subj}(${sc}점)`)+
    ` × ${v.m1}/${two?`{(${pairs[0][2]}+${pairs[1][2]})÷2=${base}}`:base} × ${ratio}`+(use==="avg"&&!two?" (한 번의 점수만 있음)":"")+(c.capped?" → 최고점까지":"");
  return r;
}
/* 회의록에 적는 산출 방법과 이유 */
function reasonsFor(pairs){
  const out=new Set();let calc=false;
  pairs.forEach(({x,n})=>{
    const r=calcFor(x,n),o=(x.calc&&x.calc[n])||{};
    if(o.direct!=null&&o.direct!==""){out.add(`· ${n}: ${o.why||"학교 평가계획에 따른 산출"} (직접 입력한 점수)`);return}
    if(r.ratio==="min"){out.add("· 차하점: 미인정결 등은 결시한 평가의 학년 최하점에서 1점을 뺀 점수를 부여함 (규정 제8조①1다, 0점 아래로는 내리지 않음)");return}
    if(!r.ratio)return;
    calc=true;
    if(isPrev(x,n)){
      out.add("· 두 시험 모두 결시: 인정점 = 이전 학기 동일 교과 점수 × (결시고사 과목 평균 ÷ 이전 학기 과목 평균) × 인정비율 (규정 제8조①2)");
      out.add(`· 이전 학기 점수는 '${PMNAME[data.pm||"avg"]}'을 사용함. 규정에 회차가 정해져 있지 않아 본 위원회 의결로 정하고자 함`);
      if((data.pm||"avg")==="avg")out.add("  이유: 한 번의 시험 결과에 좌우되지 않도록 두 시험을 평균하고, 분모도 같은 두 시험의 과목 평균을 써서 비교 기준을 맞춤");
    }else if(x.listen){
      out.add("· 영어듣기평가: 인정점 = 영어 지필 점수 × (듣기평가 평균 ÷ 영어 지필 평균) × 인정비율 (영어과 평가계획 확인)");
    }else{
      out.add("· 일반 결시: 인정점 = 응시고사 점수 × (결시고사 과목 평균 ÷ 응시고사 과목 평균) × 인정비율 (규정 제8조①1, 지침 별표3 평균점수 비율)");
      out.add("  이유: 두 고사의 난이도 차이를 과목 평균의 비로 반영함");
    }
  });
  if(calc){
    out.add("· 인정비율: 공결 100%, 병결·기타결 80%");
    out.add("· 소수 셋째 자리에서 반올림하며, 교과 최고점을 넘으면 최고점까지만 부여함");
  }
  return [...out].join("\n");
}
function calcFor(x,subj){
  const o=(x.calc&&x.calc[subj])||{},st=DB.students.get(sid(x)),info=DB.info.get(x.grade+"|"+subj)||{},perf=x.kind==="수행평가";
  const get=(k,auto)=>o[k]!=null?o[k]:(auto==null?"":auto);
  const ratio=o.ratio!=null?(o.ratio===""?null:o.ratio==="min"?"min":Number(o.ratio)):(x.ratio!==undefined?x.ratio:ratioOf(x.rate||""));
  if(o.direct!=null&&o.direct!=="")return {ratio:ratio===0?null:ratio,v:{},score:round2(Number(o.direct)),formula:o.why||"학교 평가계획에 따른 산출(직접 입력)",note:""};
  if(x.listen)return listenCalc(x,o,ratio);
  if(isPrev(x,subj)&&typeof ratio==="number"&&ratio>0)return prevCalc(x,subj,o,ratio);
  const v={s:get("s",st&&st.scores[subj]),m1:get("m1",perf?"":info.m1),m2:get("m2",info.m2),min:get("min",perf?"":info.min),max:get("max",perf?"":info.max)};
  const r={ratio,v,score:null,formula:"",note:""};
  if(ratio==="min"){
    if(v.min==="")r.note="결시 평가 최하점이 필요해요";
    else{r.score=Math.max(round2(Number(v.min)-1),0);r.formula=`최하점(${v.min}점)의 차하점(-1)`}
  }else if(ratio){
    if(v.s===""||v.m1===""||v.m2===""||!Number(v.m2))r.note="기준점수와 두 평균이 필요해요";
    else{
      const c=compute("a",{s:Number(v.s),m1:Number(v.m1),m2:Number(v.m2),r:ratio,max:v.max===""?null:Number(v.max)});
      r.score=c.score;r.formula=`${data.base?data.base+" ":""}${subj}(${v.s}점) × ${v.m1}/${v.m2} × ${ratio}`+(c.capped?" → 최고점까지":"");
    }
  }else r.note="위원회에서 비율 결정";
  return r;
}
const pctText=r=>r==="min"?"차하점":r?`${r*100}%`:"비율 심의";
const label=(x,ratio)=>{
  if(!x.cat)return x.name;
  if(x.cat==="부정행위")return "부정행위";
  const d=x.detail||x.short,p=pctText(ratio!==undefined?ratio:x.ratio);
  return x.short==="경찰 선도프로그램"?`${d}(${p})`:`${x.cat}(${d}) ${p}`;
};
const scoreText=(x,subj)=>{const r=calcFor(x,subj);return r.score!=null?`${r.score.toFixed(2)}점`:r.note};

function judge(r,kind){
  const x={name:r.n,att:r.att,rate:r.rate,docs:r.docs,ref:r.ref,rev:r.rev||NOREV,warns:r.warn?[r.warn]:[]};
  if(kind==="perf"&&!r.cheat){
    x.rate="지필 기준에 준함 → "+r.rate;
    x.ref+=", 제8조②, 제6조③3";
    x.warns.push("수행평가는 규정이 충돌할 수 있습니다. 제6조③3은 미제출·미참여 30점, 장기결석 20점입니다. 교과 평가계획(교과협의록)의 결시 기준을 먼저 확인하고, 불명확하면 위원회에 올리세요.");
  }
  return x;
}
const AREAS=[["국어",442],["사회(역사 포함)/도덕",510],["수학",374],["과학/기술·가정/정보",680],["체육",272],["예술(음악/미술)",272],["영어",340]];
AREAS.forEach(([n])=>$("area").appendChild(el("option",n)));
const setStd=()=>{$("std").value=AREAS[$("area").selectedIndex][1]};
$("area").onchange=setStd;setStd();
$("type").onchange=()=>{
  const mi=$("type").value==="mi";
  document.querySelectorAll(".absOnly").forEach(e=>e.hidden=mi);
  document.querySelectorAll(".miOnly").forEach(e=>e.hidden=!mi);
  $("dayLab").textContent=mi?"전입·편입·결석 시작 날짜":"결시(발생) 날짜";
};
const FORM=["type","kind","src","cat","reason","detail","grade","cls","num","sname","day","evname","subj","sit","area","std","h1","h2","cut","way","dTot","dVal"];
const snap=()=>Object.fromEntries(FORM.map(i=>[i,$(i).value]));
let editing=null;
function formOf(x){
  if(x.form)return x.form;
  const f={...snap(),type:x.mi?"mi":"abs",grade:x.grade,cls:x.cls||"",num:x.num||"",sname:x.sname||"",day:x.day||""};
  if(x.mi)return {...f,sit:x.sit||"tr",h1:"",h2:"",dVal:""};
  const ri=SHORT.indexOf(x.short),ci=CATS.findIndex(c=>c[1]===x.cat);
  return {...f,kind:x.listen?"listen":x.kind==="정기시험"?"exam":"perf",src:x.prev?"prev":"",cat:String(Math.max(ci,0)),reason:String(Math.max(ri,0)),detail:x.detail||"",evname:x.ev||"",subj:x.subj||""};
}
function endEdit(){editing=null;$("editNote").hidden=true;$("btnCancel").hidden=true;$("btnCase").textContent=caseLabel}
function startEdit(x,card){
  const f=formOf(x),set=i=>{if(f[i]!=null)$(i).value=f[i]};
  set("type");$("type").onchange();set("sit");showSit();set("kind");if($("kind").onchange)$("kind").onchange();set("cat");fillReasons();
  FORM.filter(i=>!["type","sit","kind","cat"].includes(i)).forEach(set);
  if($("src").onchange)$("src").onchange();
  editing={x,card};
  $("editNote").textContent=`${who(x)} 수정 중: 고칠 칸만 바꾸고 아래 버튼을 누르세요.`;
  $("editNote").hidden=false;$("btnCancel").hidden=false;$("btnCase").textContent="수정해서 다시 확인";
  document.querySelector('[data-tab="case"]').click();
  $("editNote").scrollIntoView({behavior:"smooth",block:"start"});
}
// 담은 안건을 고치면 같은 자리에 바꿔 넣습니다
function applyEdit(x){
  if(!editing)return null;
  const old=editing.x,i=agenda.indexOf(old);
  if(editing.card)editing.card.remove();
  endEdit();
  if(i<0)return null;
  x.story=old.story;
  if(!x.mi&&old.short===x.short&&old.kind===x.kind)x.calc=old.calc;
  agenda[i]=x;save();drawAgenda();return x;
}
function cardButtons(c,x,canAdd,done){
  const row=el("div",null,"row"),add=el("button","안건에 담기"),fix=el("button","수정"),del=el("button","지우기");
  let cur=done||x;
  const added=()=>{add.textContent=done?"안건에 반영했어요 ✓":"담았어요 ✓";add.disabled=true};
  add.onclick=()=>{cur={...x};agenda.push(cur);save();drawAgenda();added()};
  if(done)added();
  fix.onclick=()=>startEdit(cur,c);
  del.onclick=()=>c.remove();
  if(canAdd)row.append(add);
  row.append(fix,del);c.appendChild(row);
}
function showCard(x,title,sub,rows,canAdd){
  const c=el("article",null,"card");
  c.appendChild(el("h2",title));c.appendChild(el("div",sub));
  const dl=el("dl");rows.forEach(([k,v,cl])=>dl.append(el("dt",k),el("dd",v,cl)));c.appendChild(dl);
  x.warns.forEach(w=>c.appendChild(el("div",w,"warn")));
  x.form=snap();
  cardButtons(c,x,canAdd,applyEdit(x));
  $("results").appendChild(c);
  c.scrollIntoView({behavior:"smooth",block:"nearest"});
}
function judgeHours(std,h1,h2,cut=80){
  const sum=h1+h2,need=Math.ceil(std*cut/100-1e-9);
  return {sum,need,pct:Math.floor(sum/std*1000)/10,target:sum*100<std*cut,gap:Math.max(need-sum,0)};
}
const judgeDays=(total,attend)=>{const need=Math.ceil(total*2/3-1e-9);return {need,maxAbs:total-need,ok:attend>=need}};
const MERGE="이전 학교 성적과 이후 성적을 합산, 같은 평가가 겹치면 이후 성적 인정\n수행평가 항목이 다르면 유사 항목 인정 가능 (배점 비율은 교과협의회 → 위원회 심의)\n이전 학교에서 수행평가를 안 했으면 이후 영역별 점수 평균의 100% 부여 가능\n평가 성적이 전혀 없으면 학교 규정 또는 위원회 결정";
const NOTRANS="학적 변동이 아니라서, 받은 미이수 조항(전출교+전입교 시수)의 대상으로 보기 어렵습니다. 문구가 '학적 변동 등'이므로 교육과정 담당자와 확인하세요.";
const LATE="수업일수의 2/3에 못 미치게 되는 시점이면 원칙적으로 당해 학년도 전입·재취학이 불가합니다 (제18조⑤).";
const SITS={
 tr:{n:"국내 전입(전·편입)",hours:true,h1:"전출교에서 이수한 시수",days:["우리 학교 학년 수업일수","전출교 + 우리 학교 출석(가능) 일수 (선택)","attend"],
  grade:MERGE,rev:"교과목별 이수 인정 여부, 유사 과목·수행 항목 인정",docs:"전출교 교육과정(이수 시수)·성적·출결 자료, 학생·보호자 희망",ref:"제13조②, 제18조④⑤, 제4조 심의사항(전입생 교과목별 이수인정)",warns:[LATE]},
 ret:{n:"귀국·외국 학교에서 편입",hours:true,h1:"외국에서 이수한 것 중 위원회가 인정하는 시수 (확인 못 하면 0)",days:["편입일부터 학년 말까지 남은 수업일수","그 기간의 출석(가능) 일수 (선택)","attend"],
  grade:"편입·재취학 이후 취득한 성적만으로 산출\n이전 국내 학교 성적이 있으면 인정해 합산, 겹치면 이후 성적 인정\n특이한 경우는 학교장 인정 + 위원회 심의",
  rev:"교과목별 이수 인정 여부 (외국 이수 내용 인정 범위)",docs:"외국 학교 재학·성적 증명(번역본), 편입 서류, 학생·보호자 희망",ref:"제13조②8, 초·중등교육법 시행령 제19조, 제4조 심의사항(귀국학생 교과목별 이수인정)",
  warns:["외국 학교 시수를 어떻게 환산·인정하는지 정한 조항은 받은 규정·지침에서 찾지 못했습니다. 증명서를 보고 위원회에서 정하세요.","수료 출석일수는 '편입일부터 학년 말까지 남은 수업일수'의 2/3 이상입니다 (학교생활기록부 기재요령)."]},
 re:{n:"재취학(면제·유예·정원 외 관리 후)",hours:true,h1:"이전 재학 때 이수한 시수",days:["우리 학교 학년 수업일수","재취학 전 + 후 출석(가능) 일수 (선택)","attend"],
  grade:MERGE,rev:"교과목별 이수 인정 여부",docs:"이전 학적·성적·출결 자료",ref:"제13조②, 제18조④⑤",warns:[LATE]},
 longU:{n:"재학 중 미인정 장기결석",days:["학년 수업일수","지금까지 결석일수 (출석인정 제외, 질병·미인정·기타 합)","absent"],
  grade:"정기시험 결시: 학년 최하점의 차하점 ('결시·부정행위'에서 과목별로 담기)\n수행평가: 장기결석 등으로 실시할 수 없으면 20점 (제6조③3)\n세부능력 및 특기사항: '장기결석으로 특기사항 없음'",
  rev:"수행평가 처리(제6조③3과 제8조② 중 적용 기준)",docs:"담임 확인 기록, 연락·가정방문 기록",ref:"시행령 제50조②, 제8조①1다, 제6조③3, 제19조④",warns:[NOTRANS,"결석이 계속되면 정원 외 학적관리 대상이 될 수 있습니다. 절차는 기재요령과 교육청 안내를 확인하세요."]},
 longS:{n:"장기 입원 등 질병 장기결석",days:["학년 수업일수","지금까지 결석일수 (출석인정 제외, 질병·미인정·기타 합)","absent"],
  grade:"정기시험 결시: 80% 인정점\n두 시험 모두 결시: 이전 학기 점수 방식\n수행평가: '지필 기준에 준함'(제8조②)과 '장기결석 20점'(제6조③3) 중 확인",
  rev:"수행평가 처리, 특기사항에 병명을 적지 않을지(개인정보)",docs:"진단서(소견서) + 결석신고서",ref:"제8조①1나·②, 제19조③, 제22조③, 시행령 제50조②",warns:["질병결석은 수료 출석일수에서 결석으로 셉니다.",NOTRANS]},
 hosp:{n:"건강장애(병원학교·원격수업)",days:["학년 수업일수 (소속교+병원학교 합산)","지금까지 결석일수 (출석인정 제외)","absent"],
  grade:"위탁학생으로 관리, 소속교와 병원학교의 출결을 합산\n평가는 당일 소속 학교 출석이 원칙, 부득이하면 위원회 결정\n성적은 소속 학교 규정으로 처리 (결시하면 80%)\n개근은 입력하지 않고 공란",
  rev:"평가 응시 방법",docs:"건강장애 선정 자료, 병원학교·원격수업 출석 자료",ref:"제17조④, 제21조⑤, 제8조①1나",warns:[]},
 consign:{n:"위탁교육·교육감 지정 온라인수업",
  grade:"위탁교(기관) 성적이 있으면 인정하고, 우리 학교 성적 산출에 넣지 않음\n산출되지 않은 과목은 세부능력 및 특기사항에 이수 내용만 입력\n학기말 성적처리 전에 복교하면 우리 학교 산출에 포함\n평가를 못 하는 기관이면 우리 학교 평가에 응시, 미응시는 학교 규정으로 처리",
  rev:"규정대로 처리, 특이 사항이면 심의",docs:"위탁 확인서, 위탁교(기관)의 성적·출결 자료",ref:"제16조, 제17조①~③",warns:[]}
};
Object.entries(SITS).forEach(([k,v])=>{const o=el("option",v.n);o.value=k;$("sit").appendChild(o)});
function showSit(){
  const t=SITS[$("sit").value];
  $("hoursBox").hidden=!t.hours;$("daysBox").hidden=!t.days;
  if(t.hours)$("h1Lab").textContent=t.h1;
  if(t.days){$("dTotLab").textContent=t.days[0];$("dValLab").textContent=t.days[1]}
}
$("sit").onchange=()=>{["h1","h2","dVal"].forEach(i=>$(i).value="");$("dTot").value=$("sit").value==="ret"?"":"190";showSit()};
showSit();
function warnCard(msg){const c=el("article",null,"card");c.appendChild(el("div",msg,"warn"));$("results").appendChild(c);c.scrollIntoView({behavior:"smooth",block:"nearest"})}
function checkMi(){
  const key=$("sit").value,t=SITS[key],rows=[],judge=[];
  let target=false,way="",area="";
  if(t.hours){
    const v=[$("h1").value,$("h2").value];
    if(v.some(q=>q!=="")){
      const std=Number($("std").value),h1=Number(v[0]),h2=Number(v[1]),cut=Number($("cut").value);
      if(v.includes("")||!(std>0)||!(cut>0)||h1<0||h2<0){warnCard("미이수 판단은 기준 시수와 두 시수를 모두 넣어 주세요.");return}
      const j=judgeHours(std,h1,h2,cut);target=j.target;area=$("area").value;way=target?$("way").value:"";
      const text=`${area}: ${h1}+${h2}=${j.sum}시간, 기준 ${std}시간의 ${j.pct}% → ${target?`${cut}% 미만, 보충학습 대상`:`${cut}% 이상, 대상 아님`}`;
      judge.push(text);rows.push(["미이수",text+(target?`\n(${cut}%인 ${j.need}시간까지 ${j.gap}시간 부족)`:""),"big"]);
    }else rows.push(["미이수","시수를 넣으면 대상인지 판단해요"]);
  }
  if(t.days){
    const tot=$("dTot").value,val=$("dVal").value;
    if(tot!==""&&Number(tot)>0){
      const attendMode=t.days[2]==="attend",total=Number(tot);
      const j=judgeDays(total,val===""?total:attendMode?Number(val):total-Number(val));
      let text;
      if(val==="")text=`수료하려면 ${j.need}일 이상 출석 (결석은 ${j.maxAbs}일까지)`;
      else if(attendMode)text=`출석 ${val}일 / 필요 ${j.need}일 → ${j.ok?"수료 기준 충족":"수료 기준에 못 미침"}`;
      else{const left=j.maxAbs-Number(val);text=`결석 ${val}일 / 최대 ${j.maxAbs}일 → ${left>=0?`앞으로 ${left}일까지 결석 가능`:`${-left}일 초과, 수료 불가`}`}
      if(val!=="")judge.push(text);
      rows.push(["수료 출석",text,"big"]);
    }else rows.push(["수료 출석","수업일수를 넣으면 계산해요"]);
  }
  const x={mi:true,sit:key,kind:"학적·장기결석",name:t.n,area,target,way,judge:judge.join("\n")||"해당 시수·일수 입력 없음",
    plan:t.grade.replace(" ('결시·부정행위'에서 과목별로 담기)","")+(way?`\n보충학습(안): ${way}`:""),docs:t.docs,ref:t.ref,att:"해당 없음",rate:"",warns:[...t.warns],
    grade:$("grade").value,cls:$("cls").value.trim(),num:$("num").value.trim(),sname:$("sname").value.trim(),day:$("day").value};
  if(target)x.warns.push("보충학습을 하면 세부능력 및 특기사항에 과목명, 수강기간, 수강시간을 입력합니다. 중복 이수 과목이 있으면 수준별·심화학습 등을 지원합니다.");
  showCard(x,who(x),t.n,[...rows,["성적 처리",t.grade],...(way?[["보충학습",way]]:[]),["위원회",t.rev],["서류",t.docs],["근거",t.ref]],true);
}
const caseLabel=$("btnCase").textContent;
$("btnCancel").onclick=endEdit;
$("btnCase").onclick=()=>{
  if($("type").value==="mi"){checkMi();return}
  const r=flat[$("reason").value],kind=$("kind").value,x=judge(r,kind==="listen"?"perf":kind);
  x.kind=kind==="exam"?"정기시험":"수행평가";if(kind==="listen")x.listen=true;if(kind==="exam"&&$("src").value==="prev")x.prev=true;if(kind==="exam"&&$("src").value==="none_all"){x.noneAll=true;x.rate+=" · 기준점수 없음(모두결시)";x.rev="필요 (모두결시 산출 방식·기준 확인)";x.warns.push("이전 학기·다른 시험 모두 성적이 없는 경우입니다. 미인정결 차하점은 기준점수로 쓰지 않으며, 지침 [별표3] 2.의 ① 수행평가 석차, ② 해당 과목 수행평가 점수, ③ 응시한 나머지 과목 정기시험 평균 중 학교 규정 순서대로 산출(없으면 위원회 심의)합니다.")}x.grade=$("grade").value;x.subj=$("subj").value.trim();
  x.cls=$("cls").value.trim();x.num=$("num").value.trim();x.sname=$("sname").value.trim();x.day=$("day").value;x.ev=$("evname").value.trim();
  const ri=Number($("reason").value);
  x.cat=CATS[$("cat").value][1];x.short=SHORT[ri];x.detail=$("detail").value.trim();x.ratio=ratioOf(r.rate);if(r.cheat)x.ratio="min";
  const c=el("article",null,"card");
  c.appendChild(el("h2",who(x)));
  c.appendChild(el("div",`${x.day?x.day+" · ":""}${what(x)} · ${label(x)}`));
  const dl=el("dl");
  [["출결",x.att],["기준",x.rate],["인정점",x.subj?subjectsOf(x).map(n=>`${n}: ${scoreText(x,n)}`).join(" / "):"과목을 넣으면 계산해요","big"],["서류·기한",x.docs],["위원회",x.rev],["근거",x.ref]].forEach(([k,v,cl])=>{dl.append(el("dt",k),el("dd",v,cl))});
  c.appendChild(dl);
  x.warns.forEach(w=>c.appendChild(el("div",w,"warn")));
  x.form=snap();
  cardButtons(c,x,true,applyEdit(x));
  $("results").appendChild(c);
  c.scrollIntoView({behavior:"smooth",block:"nearest"});
};

/* 인정점 검산 */
const F={
 a:[["s","결시생의 응시고사 점수"],["m1","결시고사 과목 평균(순수응시생)"],["m2","응시고사 과목 평균(순수응시생)"]],
 b:[["s","이전 학기 동일 교과 점수"],["m1","결시고사 과목 평균(순수응시생)"],["m2","규정의 '응시고사 과목 평균'"]],
 c:[["s","해당 학생의 수행평가 점수"],["m1","이 과목 정기시험 학년 평균"],["m2","이 과목 수행평가 학년 평균"]],
 d:[["s","응시한 모든 과목의 학생 평균"],["m1","결시 과목 평균(순수응시생)"],["m2","응시한 모든 과목 평균(순수응시생)"]],
 e:[["min","결시고사 학년 최하점"]]
};
function drawFields(){
  const m=$("method").value,box=$("fields");box.textContent="";
  const add=(id,lab)=>{const l=el("label",lab);l.htmlFor="f_"+id;const i=el("input");i.id="f_"+id;i.type="number";i.inputMode="decimal";i.step="any";box.append(l,i)};
  F[m].forEach(f=>add(...f));
  if(m!=="e"){
    const l=el("label","인정 비율");l.htmlFor="f_r";const s=el("select");s.id="f_r";
    [["1","100%"],["0.8","80%"]].forEach(([v,t])=>{const o=el("option",t);o.value=v;s.appendChild(o)});box.append(l,s);
    add("max","교과 최고점 (넘으면 최고점까지만)");
  }
}
$("method").onchange=drawFields;drawFields();
const round2=v=>Math.round((v+1e-9)*100)/100;
function compute(m,v){
  if(m==="e")return {score:Math.max(round2(v.min-1),0),formula:`${v.min} − 1 (0점 아래로는 내려가지 않음)`,capped:false};
  const raw=v.s*(v.m1/v.m2)*v.r;let score=round2(raw),capped=false;
  if(v.max!=null&&score>v.max){score=v.max;capped=true}
  return {score,formula:`${v.s} × (${v.m1} ÷ ${v.m2}) × ${v.r*100}%`,capped,raw};
}
$("btnCalc").onclick=()=>{
  const m=$("method").value,v={};let bad=false;
  F[m].forEach(([id])=>{const t=$("f_"+id).value;v[id]=Number(t);if(t===""||v[id]<0)bad=true});
  if(m!=="e"){v.r=Number($("f_r").value);const t=$("f_max").value;v.max=t===""?null:Number(t);if(v.m2===0)bad=true}
  const c=el("article",null,"card");
  if(bad){c.appendChild(el("div","빈칸 없이 0 이상의 숫자를 넣어 주세요. 평균은 0이 될 수 없어요.","warn"))}
  else{
    const o=compute(m,v);
    c.appendChild(el("h2",$("method").selectedOptions[0].textContent));
    c.appendChild(el("div",o.formula));
    c.appendChild(el("div",`인정점 ${o.score.toFixed(2)}점`,"big"));
    if(o.capped)c.appendChild(el("div","계산값이 최고점을 넘어 최고점으로 제한했어요.","hint"));
    if(m!=="e"&&v.max==null)c.appendChild(el("div","최고점을 비워 두어 상한은 확인하지 않았어요.","hint"));
    if(m==="b")c.appendChild(el("div","규정의 식에서 분모가 어느 학기의 평균인지 분명하지 않습니다. 적용 전에 평가 담당자와 확인하세요.","warn"));
    if(m==="c"||m==="d")c.appendChild(el("div","지침의 예시 방법입니다. 학교 규정의 식과 다르므로 쓰려면 위원회 심의가 필요한지 확인하세요.","warn"));
    c.appendChild(el("div",m==="e"?"근거: 제8조①1다":"소수 셋째 자리에서 반올림 (지침 별표3)","hint"));
  }
  $("calcOut").appendChild(c);
  c.scrollIntoView({behavior:"smooth",block:"nearest"});
};

/* 안건·회의록 */
const who=x=>[`${x.grade}학년`,x.cls&&`${x.cls}반`,x.num&&`${x.num}번`,x.sname||"(이름 없음)"].filter(Boolean).join(" ");
const sorted=()=>[...agenda].sort((a,b)=>a.grade-b.grade||(a.cls||0)-(b.cls||0)||(a.num||0)-(b.num||0));
const MK=KEY+"-meet",MIDS=["mTitle","mDate","mPlace","mTotal","mHere"];
try{const m=JSON.parse(localStorage.getItem(MK))||{};MIDS.forEach(i=>{if(m[i]!=null)$(i).value=m[i]})}catch(e){}
const stale=()=>{$("docBox").hidden=true};
MIDS.forEach(i=>$(i).oninput=()=>{stale();try{localStorage.setItem(MK,JSON.stringify(Object.fromEntries(MIDS.map(k=>[k,$(k).value]))))}catch(e){}});

/* 묶기 */
const NK=KEY+"-notes",MODE=KEY+"-mode";
let notes={};
try{notes=JSON.parse(localStorage.getItem(NK))||{}}catch(e){}
try{const m=localStorage.getItem(MODE);if(["subject","exam","student"].includes(m))$("mode").value=m}catch(e){}
const saveNotes=()=>{try{localStorage.setItem(NK,JSON.stringify(notes))}catch(e){}};
$("mode").onchange=()=>{try{localStorage.setItem(MODE,$("mode").value)}catch(e){}drawAgenda()};
const uniq=a=>[...new Set(a.filter(Boolean))];
const what=x=>[x.ev,x.ev&&x.kind==="정기시험"?"":x.kind,x.subj].filter(Boolean).join(" ");
const person=x=>(x.sname||x.num)?[x.grade,x.cls,x.num,x.sname].join("|"):"#"+agenda.indexOf(x);
const cheat=x=>x.name.startsWith("부정행위");
function groups(){
  const byStudent=$("mode").value==="student",bySubject=$("mode").value==="subject",map=new Map();
  sorted().forEach(x=>{
    const key=byStudent?"s:"+person(x):x.mi?"mi":bySubject&&!cheat(x)?"sub:"+(x.ev||""):["e",x.ev||"",x.kind,cheat(x)?"c":""].join(":");
    if(!map.has(key))map.set(key,{key,items:[]});
    map.get(key).items.push(x);
  });
  const list=[...map.values()];
  list.forEach(g=>{
    const x=g.items[0],n=uniq(g.items.map(person)).length;
    if(g.items.every(y=>y.mi)){const t=g.items.every(y=>y.target||(!y.sit&&y.area))?"미이수 교과목 보충학습 대상자 선정 및 운영":"학적 변동·장기결석 학생 처리";g.title=byStudent?`${who(x)} ${t}의 건`:`${t}의 건 (${n}명)`}
    else if(byStudent&&g.items.some(y=>y.mi))g.title=`${who(x)} 학적 처리의 건`;
    else if(byStudent)g.title=`${who(x)} ${g.items.every(cheat)?"부정행위 처리":g.items.some(cheat)?"결시·부정행위 처리":"결시 처리"}의 건`;
    else if(bySubject&&!cheat(x))g.title=`${x.ev?x.ev+" ":""}교과별 결시생 인정점 부여의 건 (${n}명)`;
    else{
      const base=!x.ev?x.kind:x.kind==="수행평가"?`${x.ev} 수행평가`:x.ev;
      g.title=`${base} ${cheat(x)?"부정행위 처리":"결시생 인정점 부여"}의 건 (${n}명)`;
    }
  });
  return list;
}
function autoStory(x){
  const d=x.day?x.day.replace(/-/g,".")+". ":"";
  if(x.mi)return `${who(x)}: ${x.name}${x.day?` (${d.trim()}부터)`:""}. ${(x.judge||"").replace(/\n/g," / ")}`;
  const ev=[x.ev||(x.listen?"영어듣기평가":x.kind),x.subj&&!x.listen?`(${x.subj})`:""].join("");
  return `${who(x)}: ${d}${ev}, ${cheat(x)?x.name+" 사안 발생":`${x.cat}${x.detail||x.short?`(${x.detail||x.short})`:""}(으)로 결시`}.`;
}
// 실제 발언이 아니라 고쳐 쓰는 뼈대입니다. 따로 정할 일이 있으면 빈칸으로 남깁니다
function draftTalk(g){
  const lines=["담당자: 사안 개요, 관련 규정, 처리(안)을 설명함."];
  const ask=uniq(g.items.map(x=>{
    if(x.mi){const t=SITS[x.sit];return t&&!t.rev.startsWith("규정대로")?t.rev:""}
    return x.ratio===null||cheat(x)?`${x.name} 인정 비율·처리`:"";
  }));
  if(ask.length){ask.forEach(a=>lines.push(`협의할 사항: ${a}`,"→ 결정: "))}
  else lines.push("위원: 서류와 인정점 계산을 확인함. 관련 규정에 따른 처리(안)에 이견 없음.");
  return lines.join("\n");
}
const noteOf=(g,k)=>(notes[g.key]&&notes[g.key][k]!=null)?notes[g.key][k]:uniq(g.items.map(x=>x[k])).join("\n");

let painters=[];
function subjectBox(x,n,field){
  const w=el("div",null,"subj"),out=el("div"),det=el("details");
  const paint=()=>{const r=calcFor(x,n);out.textContent=`${n}: `+(r.score!=null?`${r.score.toFixed(2)}점`:r.note);out.className=r.score!=null?"big":"warn"};
  det.appendChild(el("summary","점수 확인·수정"));
  const r=calcFor(x,n),keep=k=>v=>{x.calc=x.calc||{};x.calc[n]=x.calc[n]||{};x.calc[n][k]=v;save();paint()};
  const num=(k,lab)=>{field(det,lab,"input",r.v[k],keep(k));const f=det.lastChild;f.type="number";f.inputMode="decimal";f.step="any";f.value=r.v[k]};
  if(x.ratio===null||x.ratio==="min"&&x.cat==="부정행위"){
    const l=el("label","인정 비율"),sel=el("select");sel.id=`rt${agenda.indexOf(x)}_${n}`;l.htmlFor=sel.id;
    [["","위원회 결정 전"],["1","100%"],["0.8","80%"],["min","차하점"],["0","0점"]].forEach(([v,t])=>{const o=el("option",t);o.value=v;sel.appendChild(o)});
    sel.value=r.ratio===null?"":String(r.ratio);
    sel.onchange=()=>{keep("ratio")(sel.value);drawAgenda()};det.append(l,sel);
  }
  const st=((x.calc&&x.calc[n])||{});
  const sharedNum=(k,lab)=>{
    const val=shared(x.grade)[k];
    field(det,lab+" (학년 공통)","input",val==null?"":val,v=>{
      notes.listen=notes.listen||{};(notes.listen[x.grade]=notes.listen[x.grade]||{})[k]=v;saveNotes();
      document.querySelectorAll(`[data-shared="${x.grade}|${k}"]`).forEach(f=>{if(f.value!==v)f.value=v});
      painters.forEach(f=>f());
    });
    const f=det.lastChild;f.type="number";f.inputMode="decimal";f.step="any";f.value=val==null?"":val;f.dataset.shared=x.grade+"|"+k;
  };
  if(x.listen){
    const lr=listenCalc(x,st,x.ratio);
    if(x.ratio==="min")sharedNum("min","듣기평가 최하점");
    else{
      const l=el("label","우리 학교 산출 방식"),sel=el("select");sel.id=`lm${agenda.indexOf(x)}`;l.htmlFor=sel.id;
      LMETHODS.forEach(([v,t])=>{const o=el("option",t);o.value=v;sel.appendChild(o)});sel.value=lr.v.method;
      sel.onchange=()=>{if(sel.value!=="none"){notes.listenMethod=sel.value;saveNotes()}keep("method")(sel.value);drawAgenda()};det.append(l,sel);
      const own=(k,lab)=>{field(det,lab,"input",lr.v[k],keep(k));const f=det.lastChild;f.type="number";f.inputMode="decimal";f.step="any";f.value=lr.v[k]};
      const m=lr.v.method;
      if(m==="none"){own("sOther","학생의 다른 수행평가 영역 평균");own("allOther","전체의 다른 수행평가 영역 평균")}
      if(m==="both"||m==="mid"){own("mid","학생 영어 중간 점수");sharedNum("mid","영어 중간 평균")}
      if(m==="both"||m==="fin"){own("fin","학생 영어 기말 점수");sharedNum("fin","영어 기말 평균")}
      sharedNum("lavg","듣기평가 평균");sharedNum("max","듣기평가 만점");
    }
  }
  else if(r.ratio===0){out.textContent=`${n}: 0점`}
  else if(r.ratio==="min")num("min","결시 평가 학년 최하점");
  else if(isPrev(x,n)){
    num("pMid","이전 학기 중간 점수");num("aMid","이전 학기 중간 평균");
    num("pFin","이전 학기 기말 점수");num("aFin","이전 학기 기말 평균");
    num("m1","결시 평가 평균");num("max","결시 평가 만점");
  }
  else{
    num("s",x.kind==="수행평가"?"학생 기준점수 (교과 평가계획의 식)":"학생의 기준고사 점수");
    num("m1","결시 평가 평균");num("m2","기준 평가 평균");num("max","결시 평가 만점");
  }
  field(det,"인정점 직접 입력 (학교 식이 다를 때만)","input",st.direct||"",keep("direct"));
  {const f=det.lastChild;f.type="number";f.inputMode="decimal";f.step="any";f.value=st.direct||""}
  field(det,"직접 입력한 점수의 산출 근거","input",st.why||"",keep("why"));
  const key=x.grade+"|"+n;
  field(det,"교과담임","input",(notes.teach&&notes.teach[key])||"",v=>{(notes.teach=notes.teach||{})[key]=v;saveNotes()});
  if(r.score===null&&r.ratio!==0)det.open=true;
  painters.push(paint);
  if(r.ratio!==0||x.listen)paint();
  det.dataset.id=agenda.indexOf(x)+"|"+n;
  w.append(out,det);return w;
}
function drawAgenda(){
  rebuild();drawSlots();
  const opened=new Set([...document.querySelectorAll(".subj details[open]")].map(d=>d.dataset.id));
  $("cnt").textContent=agenda.length?`(${agenda.length})`:"";
  const box=$("agenda");box.textContent="";stale();painters=[];
  if(!agenda.length){box.appendChild(el("p","① 사안 탭에서 '안건에 담기'를 누르면 여기에 모입니다.","hint"));return}
  let id=0;
  const field=(parent,label,tag,value,onSet)=>{
    const l=el("label",label),f=el(tag);f.id="af"+(id++);l.htmlFor=f.id;
    if(tag==="select")uniq(["원안 가결","수정 가결","부결",value]).reduce((o,v)=>[...o,v],[""]).forEach(v=>{const o=el("option",v||"(회의 후 선택)");o.value=v;f.appendChild(o)});
    f.value=value;f.oninput=f.onchange=()=>{onSet(f.value);stale()};
    parent.append(l,f);
  };
  groups().forEach((g,gi)=>{
    const w=el("div",null,"group");w.appendChild(el("h3",`안건 ${gi+1}. ${g.title}`));
    g.items.forEach(x=>{
      const d=el("div",null,"item"),h=el("div",null,"itemhead");
      h.appendChild(el("b",who(x)));
      const del=el("button","빼기");del.onclick=()=>{if(editing&&editing.x===x)endEdit();agenda.splice(agenda.indexOf(x),1);save();drawAgenda()};
      const fix=el("button","수정");fix.onclick=()=>startEdit(x,null);
      const bs=el("span",null,"headbtns");bs.append(fix,del);h.appendChild(bs);d.append(h,el("div",x.mi?`${x.name} · ${x.judge||x.area+" "+x.pct+"%"}`:`${what(x)} · ${label(x)}${!x.mi&&subjectsOf(x).some(n=>isPrev(x,n))?" · 이전 학기 점수 사용":""}`,"hint"));
      if(!x.mi&&!x.listen){
        field(d,"과목 (쉼표로 여러 개)","input",x.subj||"",()=>{});
        const f=d.lastChild;f.placeholder="예: 국어, 과학";
        f.oninput=null;f.onchange=()=>{x.subj=f.value.trim();if(x.form)x.form.subj=x.subj;save();drawAgenda()};
      }
      if(!x.mi)subjectsOf(x).forEach(n=>d.appendChild(subjectBox(x,n,field)));
      field(d,"사안 개요 (비워 두면 아래 흐린 문장이 문서에 들어가요)","textarea",x.story||"",v=>{x.story=v;save()});
      d.lastChild.placeholder=autoStory(x);d.lastChild.style.minHeight="130px";
      w.appendChild(d);
    });
    const set=k=>v=>{(notes[g.key]=notes[g.key]||{})[k]=v;saveNotes()};
    field(w,"이 안건의 협의 내용 (회의 때 나온 이야기)","textarea",noteOf(g,"talk"),set("talk"));
    const talkBox=w.lastChild,draft=el("button","예시 문구 넣기 (회의 후 고쳐 쓰기)");draft.className="draft";
    draft.onclick=()=>{if(talkBox.value.trim())return;talkBox.value=draftTalk(g);set("talk")(talkBox.value);stale()};
    w.appendChild(draft);
    field(w,"이 안건의 심의 결과","select",noteOf(g,"result"),set("result"));
    box.appendChild(w);
  });
  box.querySelectorAll(".subj details").forEach(d=>{if(opened.has(d.dataset.id))d.open=true});
}

/* 문서 모델: 미리보기·Word·복사가 같은 내용을 씁니다 */
function model(){
  const v=i=>$(i).value.trim(),blocks=[],list=groups(),pre=$("docKind").value==="pre";
  const kv=rows=>({rows,widths:[22,78]});
  blocks.push({title:`${v("mTitle")||"학업성적관리위원회"} ${pre?"안건":"회의록"}${isSample()?" (가상 점수 연습용)":""}`});
  blocks.push(kv([
    ["일시",v("mDate").replace("T"," ")],["장소",v("mPlace")],
    ["위원",`재적 ${v("mTotal")||"__"}명 중 ${v("mHere")||"__"}명 참석`],["위원장","학교장"]]));
  blocks.push({head:"안건 목록"});
  blocks.push(kv(list.map((g,i)=>[`안건 ${i+1}`,g.title])));
  list.forEach((g,i)=>{
    blocks.push({head:`안건 ${i+1}. ${g.title}`});
    const abs=g.items.filter(x=>!x.mi),mi=g.items.filter(x=>x.mi);
    if(mi.length)blocks.push({top:true,widths:[18,17,27,38],rows:[["학생","상황","판단","처리(안)"],
      ...mi.map(x=>[who(x)+(x.day?`\n(${x.day})`:""),x.name,x.judge||`${x.area}: 전출 ${x.h1} + 전입 ${x.h2} = ${x.sum} (기준 ${x.std}의 ${x.pct}%)`,x.plan||x.way])]});
    if(abs.length&&g.key.startsWith("sub:")){
      const pairs=[];abs.forEach(x=>subjectsOf(x).forEach(n=>pairs.push({x,n})));
      uniq([...DB.subjects,...pairs.map(q=>q.n)]).forEach(n=>{
        const mine=pairs.filter(q=>q.n===n);
        if(!mine.length){blocks.push({head:`[${n}] - 해당 없음`,small:true});return}
        ["정기시험","수행평가"].forEach(kind=>{
          const list=mine.filter(q=>q.x.kind===kind);if(!list.length)return;
          blocks.push({head:`[${n}]${kind==="수행평가"?" 수행평가":""}`,small:true});
          blocks.push({top:true,wide:true,widths:[5,8,10,12,26,15,9,9,6],rows:[["연번","학번","이름","결시고사(과목)","기준고사(점수)","결시명칭(인정점 기준)","인정점","교과담임","서명"],
            ...list.map(({x},i)=>{const r=calcFor(x,n);return [String(i+1),sid(x),x.sname,x.listen?"영어듣기평가":`${x.ev||x.kind}(${n})`,
              r.ratio===0?"0점 부여":r.formula,label(x,r.ratio),r.ratio===0?"0":r.score!=null?r.score.toFixed(2):"",(notes.teach&&notes.teach[x.grade+"|"+n])||"",""]})]});
        });
      });
    }
    else if(abs.length){
    // 한 학생의 같은 사유는 한 줄로 합칩니다
    const rows=new Map();
    abs.forEach(x=>{
      const k=[person(x),x.name,x.att,x.rate,x.detail||""].join("~");
      if(!rows.has(k))rows.set(k,{x,list:[]});
      rows.get(k).list.push(x);
    });
    if(mi.length)blocks.push({head:"결시·부정행위"});
    blocks.push({top:true,widths:[24,28,20,28],rows:[["학생","평가·과목(날짜)","사유","처리(안)"],
      ...[...rows.values()].map(({x,list:l})=>[who(x),
        uniq(l.map(y=>what(y)+(y.day?` (${y.day.slice(5).replace("-",".")})`:""))).join("\n"),
        label(x),`출결: ${x.att}\n`+l.flatMap(y=>subjectsOf(y).map(n=>`${n}: ${calcFor(y,n).ratio===0?"0점":scoreText(y,n)}`)).join("\n")])]});
    }
    const byReason=f=>uniq(g.items.map(x=>`${x.name}: ${f(x)}`)).join("\n");
    blocks.push(kv([
      ["사안 개요",uniq(g.items.map(x=>x.story?`${x.sname||who(x)}: ${x.story}`:autoStory(x))).join("\n")],
      ...(abs.some(x=>!cheat(x))?[["산출 방법과 이유",reasonsFor(abs.filter(x=>!cheat(x)).flatMap(x=>subjectsOf(x).map(n=>({x,n}))))]]:[]),
      ["확인 서류",byReason(x=>x.docs)],
      ["관련 규정",`${abs.length?RULE.school:"학교 학업성적관리규정"}\n`+byReason(x=>x.ref.replace(/^규정 /,""))],
      ...(pre?[["메모","\n\n\n"],["심의 결과","원안 가결 / 수정 가결 / 부결"]]:[["협의 내용",noteOf(g,"talk")||"\n\n"],["심의 결과",noteOf(g,"result")||"원안 가결 / 수정 가결 / 부결"]])]));
  });
  if(pre)return blocks;
  blocks.push({head:"후속 조치"});
  blocks.push(kv([["1","학교장 결재 후 시행"],["2","학생·학부모 결과 통보"],["3","나이스 반영 및 증빙서류 보관"]]));
  blocks.push({head:"위원 확인"});
  const n=Math.min(Math.max(Number(v("mHere"))||6,1),30);
  blocks.push({top:true,sign:true,widths:[33,33,34],rows:[["직책","성명","서명"],...Array.from({length:n},()=>["","",""])]});
  return blocks;
}
function preview(){
  const p=$("paper");p.textContent="";
  model().forEach(b=>{
    if(b.title)p.appendChild(el("h3",b.title));
    else if(b.head)p.appendChild(el("p",b.head));
    else{
      const t=el("table"),cg=el("colgroup");
      if(b.wide)t.className="wide";
      b.widths.forEach(w=>{const c=el("col");c.style.width=w+"%";cg.appendChild(c)});t.appendChild(cg);
      b.rows.forEach((r,ri)=>{const tr=el("tr");r.forEach((c,ci)=>tr.appendChild(el("td",c,(b.top?ri===0:ci===0)?"h":null)));t.appendChild(tr)});
      p.appendChild(t);
    }
  });
}
const plain=()=>model().map(b=>b.title?b.title+"\n":b.head?`\n[${b.head}]`:b.rows.map(r=>b.top?r.map(c=>c.replace(/\n/g,", ")).join(" | "):`${r[0]}: ${r[1]}`).join("\n")).join("\n");

/* Word(docx) 만들기: 압축 없는 zip */
const xml=t=>String(t).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g,"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
const wp=(t,o={})=>`<w:p><w:pPr>${o.next?"<w:keepNext/>":""}<w:spacing w:before="${o.before||0}" w:after="${o.after||0}"/>${o.center?'<w:jc w:val="center"/>':""}</w:pPr><w:r><w:rPr>${o.bold?"<w:b/>":""}${o.size?`<w:sz w:val="${o.size}"/>`:""}</w:rPr>${String(t).split("\n").map(l=>`<w:t xml:space="preserve">${xml(l)}</w:t>`).join("<w:br/>")}</w:r></w:p>`;
function wtable(b){
  const W=b.widths.map(w=>Math.round(9638*w/100));
  const bd=["top","left","bottom","right","insideH","insideV"].map(k=>`<w:${k} w:val="single" w:sz="6" w:space="0" w:color="000000"/>`).join("");
  return `<w:tbl><w:tblPr><w:tblW w:w="9638" w:type="dxa"/><w:tblBorders>${bd}</w:tblBorders><w:tblLayout w:type="fixed"/><w:tblCellMar><w:left w:w="${b.wide?50:100}" w:type="dxa"/><w:right w:w="${b.wide?50:100}" w:type="dxa"/></w:tblCellMar></w:tblPr><w:tblGrid>${W.map(w=>`<w:gridCol w:w="${w}"/>`).join("")}</w:tblGrid>`+
  b.rows.map((r,ri)=>`<w:tr><w:trPr><w:cantSplit/>${b.sign?'<w:trHeight w:val="500"/>':""}</w:trPr>${r.map((c,ci)=>{const h=b.top?ri===0:ci===0;return `<w:tc><w:tcPr><w:tcW w:w="${W[ci]}" w:type="dxa"/>${h?'<w:shd w:val="clear" w:color="auto" w:fill="EDEDED"/>':""}<w:vAlign w:val="center"/></w:tcPr>${wp(c,{size:b.wide?16:0,bold:h,before:40,after:40,next:ri<b.rows.length-1||(b.top&&!b.sign&&!b.wide)})}</w:tc>`}).join("")}</w:tr>`).join("")+`</w:tbl>`;
}
const CRC=Array.from({length:256},(_,n)=>{for(let k=0;k<8;k++)n=n&1?0xEDB88320^(n>>>1):n>>>1;return n>>>0});
const crc32=a=>{let c=0xFFFFFFFF;for(const x of a)c=CRC[(c^x)&255]^(c>>>8);return (c^0xFFFFFFFF)>>>0};
function zip(files){
  const enc=new TextEncoder(),out=[],dir=[];let off=0;
  const u16=n=>[n&255,(n>>>8)&255],u32=n=>[...u16(n&65535),...u16(n>>>16)];
  files.forEach(([name,text])=>{
    const nm=enc.encode(name),data=enc.encode(text);
    const common=[...u16(20),...u16(0x800),...u16(0),...u16(0),...u16(0x21),...u32(crc32(data)),...u32(data.length),...u32(data.length),...u16(nm.length),...u16(0)];
    const local=new Uint8Array([...u32(0x04034b50),...common]);
    out.push(local,nm,data);
    dir.push(new Uint8Array([...u32(0x02014b50),...u16(20),...common,...u16(0),...u16(0),...u16(0),...u32(0),...u32(off)]),nm);
    off+=local.length+nm.length+data.length;
  });
  const size=dir.reduce((n,a)=>n+a.length,0);
  const end=new Uint8Array([...u32(0x06054b50),...u32(0),...u16(files.length),...u16(files.length),...u32(size),...u32(off),...u16(0)]);
  return new Blob([...out,...dir,end]);
}
function docx(){
  const M=model(),body=M.map((b,i)=>b.title?wp(b.title,{center:true,bold:true,size:32,after:240}):b.head?wp(b.head,{bold:true,size:b.small?20:24,before:b.small?120:240,after:80,next:true}):(M[i-1].rows?wp("",{size:8,next:true}):"")+wtable(b)).join("");
  const H='<?xml version="1.0" encoding="UTF-8" standalone="yes"?>',NS='xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"';
  const REL="http://schemas.openxmlformats.org/officeDocument/2006/relationships",CT="application/vnd.openxmlformats-officedocument.wordprocessingml";
  return zip([
    ["[Content_Types].xml",`${H}<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="${CT}.document.main+xml"/><Override PartName="/word/styles.xml" ContentType="${CT}.styles+xml"/></Types>`],
    ["_rels/.rels",`${H}<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="${REL}/officeDocument" Target="word/document.xml"/></Relationships>`],
    ["word/_rels/document.xml.rels",`${H}<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="${REL}/styles" Target="styles.xml"/></Relationships>`],
    ["word/styles.xml",`${H}<w:styles ${NS}><w:docDefaults><w:rPrDefault><w:rPr><w:rFonts w:ascii="맑은 고딕" w:hAnsi="맑은 고딕" w:eastAsia="맑은 고딕"/><w:sz w:val="20"/><w:lang w:eastAsia="ko-KR"/></w:rPr></w:rPrDefault></w:docDefaults></w:styles>`],
    ["word/document.xml",`${H}<w:document ${NS}><w:body>${body}<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1134" w:right="1134" w:bottom="1134" w:left="1134" w:header="567" w:footer="567" w:gutter="0"/></w:sectPr></w:body></w:document>`]
  ]);
}

$("docKind").onchange=stale;
$("btnCopy").onclick=()=>{
  const text=plain();
  const fail=()=>{
    const t=el("textarea");t.value=text;t.style.minHeight="240px";$("docBox").appendChild(t);t.select();
    $("copyMsg").textContent="자동 복사가 안 돼요. 아래 선택된 글을 길게 눌러 복사하세요.";
  };
  try{navigator.clipboard.writeText(text).then(()=>$("copyMsg").textContent="복사했어요.",fail)}catch(e){fail()}
};
/* ── 나이스 파일 읽기: 파일은 이 브라우저 안에서만 읽고 어디로도 보내지 않습니다 ── */
const u16at=(b,o)=>b[o]|b[o+1]<<8,u32at=(b,o)=>(u16at(b,o)|u16at(b,o+2)<<16)>>>0;
async function unzip(b){
  let e=b.length-22;while(e>=0&&u32at(b,e)!==0x06054b50)e--;
  if(e<0)throw new Error("zip");
  const out=new Map();let p=u32at(b,e+16);
  for(let i=0,n=u16at(b,e+10);i<n;i++){
    const m=u16at(b,p+10),size=u32at(b,p+20),nl=u16at(b,p+28),lo=u32at(b,p+42);
    const name=new TextDecoder().decode(b.subarray(p+46,p+46+nl));
    const start=lo+30+u16at(b,lo+26)+u16at(b,lo+28),raw=b.subarray(start,start+size);
    out.set(name,async()=>new TextDecoder().decode(m===0?raw:new Uint8Array(await new Response(new Blob([raw]).stream().pipeThrough(new DecompressionStream("deflate-raw"))).arrayBuffer())));
    p+=46+nl+u16at(b,p+30)+u16at(b,p+32);
  }
  return out;
}
async function readXlsx(b){
  const z=await unzip(b),doc=async n=>z.has(n)?new DOMParser().parseFromString(await z.get(n)(),"application/xml"):null;
  const tags=(d,n)=>d?[...d.getElementsByTagName("*")].filter(e=>e.localName===n):[];
  const textOf=e=>tags(e,"t").filter(t=>t.parentNode.localName!=="rPh").map(t=>t.textContent).join("");
  const shared=tags(await doc("xl/sharedStrings.xml"),"si").map(textOf);
  const rel=new Map(tags(await doc("xl/_rels/workbook.xml.rels"),"Relationship").map(r=>[r.getAttribute("Id"),r.getAttribute("Target")]));
  const sheets=[];
  for(const s of tags(await doc("xl/workbook.xml"),"sheet")){
    const id=s.getAttribute("r:id")||s.getAttributeNS("http://schemas.openxmlformats.org/officeDocument/2006/relationships","id");
    const t=(rel.get(id)||"").replace(/^\//,""),d=await doc(t.startsWith("xl/")?t:"xl/"+t);
    const rows=[];
    tags(d,"row").forEach((r,ri)=>{
      const y=Number(r.getAttribute("r")||ri+1)-1;let x=0;rows[y]=rows[y]||[];
      tags(r,"c").forEach(c=>{
        const ref=c.getAttribute("r");
        if(ref)x=[...ref.replace(/\d+/g,"")].reduce((n,ch)=>n*26+ch.charCodeAt(0)-64,0)-1;
        const type=c.getAttribute("t"),v=tags(c,"v")[0];
        rows[y][x]=type==="s"?shared[Number(v&&v.textContent)]||"":type==="inlineStr"?textOf(c):v?v.textContent:"";x++;
      });
    });
    sheets.push({name:s.getAttribute("name"),rows});
  }
  return sheets;
}
/* 옛 엑셀(.xls, BIFF8) */
function oleStream(b){
  const ss=1<<u16at(b,30),at=n=>(n+1)*ss,fat=[],difat=[];
  for(let i=0;i<109;i++)difat.push(u32at(b,76+i*4));
  for(let s=u32at(b,68),g=0;s<0xFFFFFFFA&&g<1000;g++){for(let i=0;i<ss/4-1;i++)difat.push(u32at(b,at(s)+i*4));s=u32at(b,at(s)+ss-4)}
  difat.filter(s=>s<0xFFFFFFFA).forEach(s=>{for(let i=0;i<ss/4;i++)fat.push(u32at(b,at(s)+i*4))});
  const join=a=>{const o=new Uint8Array(a.reduce((n,p)=>n+p.length,0));let k=0;a.forEach(p=>{o.set(p,k);k+=p.length});return o};
  const chain=s=>{const a=[];for(let g=0;s<0xFFFFFFFA&&g<fat.length;g++){a.push(b.subarray(at(s),at(s)+ss));s=fat[s]}return join(a)};
  const dir=chain(u32at(b,48)),ent=[];
  for(let o=0;o+128<=dir.length;o+=128){
    const nl=u16at(dir,o+64);
    ent.push({name:new TextDecoder("utf-16le").decode(dir.subarray(o,o+Math.max(nl-2,0))),type:dir[o+66],start:u32at(dir,o+116),size:u32at(dir,o+120)});
  }
  const w=ent.find(e=>e.name==="Workbook");
  if(!w)throw new Error("xls");
  if(w.size>=4096)return chain(w.start).subarray(0,w.size);
  const mini=chain(ent[0].start),mf=chain(u32at(b,60)),a=[];
  for(let s=w.start,g=0;s<0xFFFFFFFA&&g<10000;g++){a.push(mini.subarray(s*64,s*64+64));s=u32at(mf,s*4)}
  return join(a).subarray(0,w.size);
}
function readXls(file){
  const b=oleStream(file),recs=[];
  for(let o=0;o+4<=b.length;){const id=u16at(b,o),n=u16at(b,o+2);recs.push({id,o,d:b.subarray(o+4,o+4+n)});o+=4+n}
  const u16s=new TextDecoder("utf-16le");
  const str=(d,o,n)=>{const f=d[o];let p=o+1;if(f&8)p+=2;if(f&4)p+=4;return f&1?u16s.decode(d.subarray(p,p+n*2)):String.fromCharCode(...d.subarray(p,p+n))};
  const sst=[];
  const si=recs.findIndex(r=>r.id===0xFC);
  if(si>=0){
    const parts=[recs[si].d];for(let i=si+1;i<recs.length&&recs[i].id===0x3C;i++)parts.push(recs[i].d);
    let k=0,p=8;const total=u32at(parts[0],4);
    const next=()=>{k++;p=0};
    const skip=n=>{while(n>0){if(p>=parts[k].length)next();const t=Math.min(n,parts[k].length-p);p+=t;n-=t}};
    const byte=()=>{if(p>=parts[k].length)next();return parts[k][p++]};
    const word=()=>byte()|byte()<<8;
    for(let i=0;i<total&&k<parts.length;i++){
      let n=word(),f=byte(),s="";
      const rich=f&8?word():0,ext=f&4?word()|word()<<16:0;
      let wide=f&1;
      while(n>0){
        if(p>=parts[k].length){next();wide=parts[k][p++]&1}
        const t=Math.min(n,Math.floor((parts[k].length-p)/(wide?2:1)));
        const piece=parts[k].subarray(p,p+t*(wide?2:1));
        s+=wide?u16s.decode(piece):String.fromCharCode(...piece);p+=piece.length;n-=t;
      }
      skip(rich*4+ext);sst.push(s);
    }
  }
  const rk=v=>{let x;if(v&2)x=v>>2;else{const d=new DataView(new ArrayBuffer(8));d.setUint32(4,(v&0xFFFFFFFC)>>>0,true);x=d.getFloat64(0,true)}return v&1?x/100:x};
  const f64=(d,o)=>new DataView(d.buffer,d.byteOffset+o,8).getFloat64(0,true);
  const num=v=>String(Math.round(v*1e6)/1e6);
  return recs.filter(r=>r.id===0x85).map(bs=>{
    const name=str(new Uint8Array([bs.d[7],...bs.d.subarray(8)]),0,bs.d[6]);
    const rows=[];let i=recs.findIndex(r=>r.o===u32at(bs.d,0)),wait=null;
    const put=(r,c,v)=>{(rows[r]=rows[r]||[])[c]=v};
    for(i++;i>0&&i<recs.length&&recs[i].id!==0x0A;i++){
      const {id,d}=recs[i],r=d.length>1?u16at(d,0):0,c=d.length>3?u16at(d,2):0;
      if(id===0xFD)put(r,c,sst[u32at(d,6)]||"");
      else if(id===0x203)put(r,c,num(f64(d,6)));
      else if(id===0x27E)put(r,c,num(rk(u32at(d,6))));
      else if(id===0xBD)for(let k=0;4+k*6+6<=d.length-2;k++)put(r,c+k,num(rk(u32at(d,4+k*6+2))));
      else if(id===0x204)put(r,c,str(d,8,u16at(d,6)));
      else if(id===0x06){if(u16at(d,12)===0xFFFF){if(d[6]===0)wait=[r,c]}else put(r,c,num(f64(d,6)))}
      else if(id===0x207&&wait){put(wait[0],wait[1],str(d,2,u16at(d,0)));wait=null}
    }
    return {name,rows};
  });
}
function readText(b){
  let t;
  try{t=new TextDecoder("utf-8",{fatal:true}).decode(b)}catch(e){t=new TextDecoder("euc-kr").decode(b)}
  if(/<table/i.test(t)){
    const d=new DOMParser().parseFromString(t,"text/html");
    return [...d.querySelectorAll("table")].map((tb,i)=>{
      const rows=[];
      [...tb.rows].forEach((tr,y)=>{rows[y]=rows[y]||[];let x=0;[...tr.cells].forEach(c=>{
        while(rows[y][x]!==undefined)x++;
        for(let dy=0;dy<c.rowSpan;dy++)for(let dx=0;dx<c.colSpan;dx++){(rows[y+dy]=rows[y+dy]||[])[x+dx]=dx||dy?"":c.textContent.trim()}
        x+=c.colSpan;
      })});
      return {name:`표 ${i+1}`,rows};
    });
  }
  const lines=t.replace(/^﻿/,"").split(/\r?\n/),sep=lines.slice(0,10).join("").includes("\t")?"\t":",";
  return [{name:"표",rows:lines.map(l=>{const a=[];let c="",q=false;for(let i=0;i<l.length;i++){const ch=l[i];if(ch==='"'){if(q&&l[i+1]==='"'){c+='"';i++}else q=!q}else if(ch===sep&&!q){a.push(c);c=""}else c+=ch}a.push(c);return a})}];
}
async function readBook(b){
  const sheets=b[0]===0x50&&b[1]===0x4B?await readXlsx(b):b[0]===0xD0&&b[1]===0xCF?readXls(b):readText(b);
  return sheets.map(s=>({name:s.name,rows:Array.from(s.rows,r=>Array.from(r||[],c=>c==null?"":String(c).replace(/\s+/g," ").trim()))}))
    .filter(s=>s.rows.some(r=>r.some(Boolean)));
}

// 점수 칸(학번·이름·과목들) 합치기
function mergeStu(text,found,names){
  const rows=rowsOf(text),subs=rows[0]?rows[0].slice(2):[],map=new Map(rows.slice(1).map(r=>[r[0],{name:r[1]||"",s:Object.fromEntries(subs.map((n,i)=>[n,r[i+2]||""]))}]));
  names.forEach(n=>{if(!subs.includes(n))subs.push(n)});
  found.forEach(f=>{const e=map.get(f.id)||{name:"",s:{}};if(f.name)e.name=f.name;names.forEach(n=>e.s[n]=f.scores[n]!=null?String(f.scores[n]):"");map.set(f.id,e)});
  return [["학번","이름",...subs],...[...map].sort((a,b)=>a[0].localeCompare(b[0],"ko",{numeric:true})).map(([id,e])=>[id,e.name||"-",...subs.map(n=>e.s[n]||"")])].map(r=>r.join("\t")).join("\n");
}
/* 시험 파일 올리면 자동 계산 */
const SLOTS=[["nm","이번 학기 중간고사"],["nf","이번 학기 기말고사"],["pm","이전 학기 중간고사"],["pf","이전 학기 기말고사"]];
const findHead=rows=>Math.max(rows.findIndex(r=>r.some(c=>/^(성명|이름|학생명|학번)$/.test(c.replace(/\s/g,"")))),0);
const SUBJECTS=/국어|도덕|사회|역사|수학|과학|기술[·ㆍ\s]?가정|정보|영어|한문|일본어|중국어|음악|미술|체육|진로/;
function readSheet(sheet,fileName,pickGrade){
  const rows=sheet.rows,h=findHead(rows),a=rows[h]||[],b=rows[h+1]||[];
  const two=!b.some(c=>/^\d+(\.\d+)?$/.test(c));
  const W=rows.reduce((n,r)=>Math.max(n,r.length),0);
  const head=Array.from({length:W},(_,i)=>uniq([a[i],two?b[i]:""]).join(" ").replace(/\s/g,""));
  const find=re=>head.findIndex(n=>re.test(n));
  const cId=find(/^학번/),cCls=find(/^(반|학급)$|반\/번호/),cNum=find(/^(번호|번)$|반\/번호/),cName=find(/성명|이름|학생명/),cGrade=find(/^학년/);
  const title=[...rows.slice(0,h).map(r=>r.join(" ")),sheet.name,fileName].join(" ");
  const tg=title.match(/(?:^|[^0-9])([1-3])\s*학년(?!도)/),tc=sheet.name.match(/(\d{1,2})\s*반/)||title.match(/(?:^|[^0-9])(\d{1,2})\s*반/);
  const found=[];let cls="",noGrade=false;
  rows.slice(h+1).forEach(r=>{
    let grade=pickGrade||(tg?tg[1]:"");
    if(!grade&&cGrade>=0){
      const gv=String(r[cGrade]==null?"":r[cGrade]).replace(/\.0+$/,"").replace(/\s*학년$/,"").trim();
      if(/^[1-3]$/.test(gv))grade=gv;
    }
    let c="",num="";
    const t=cId>=0?(r[cId]||"").replace(/\.0+$/,""):"";
    if(/^\d{4,5}$/.test(t)){
      if(pickGrade&&t[0]!==pickGrade)return;
      grade=t[0];c=t.length===5?t.slice(1,3):t[1];num=t.slice(-2);
    }else if(cNum>=0){
      const pair=(r[cNum]||"").match(/^(\d{1,2})\s*[\/-]\s*(\d{1,2})$/);
      if(pair){cls=pair[1];num=pair[2]}
      else{
        const v=cCls>=0?(r[cCls]||"").replace(/\.0+$|반$/g,""):"";
        if(/^\d{1,2}$/.test(v))cls=v;
        num=(r[cNum]||"").replace(/\.0+$/,"");
      }
      c=cls||(tc?tc[1]:"");
    }
    if(!/^\d{1,2}$/.test(c)||!/^\d{1,2}$/.test(num))return;
    if(!grade){noGrade=true;return}
    found.push({id:`${grade}${Number(c)}${String(Number(num)).padStart(2,"0")}`,grade,name:cName>=0?(r[cName]||""):"",row:r});
  });
  // 점수 열: 학생 줄에 숫자가 들어 있는 열
  const skip=/학번|^반$|학급|번호|^번$|성명|이름|학년|석차|등급|비고|순번|연번|성취도|총점|총합|평균|백분|인원|표준편차/;
  const numeric=i=>{const v=found.map(f=>(f.row[i]||"").replace(/,/g,"")).filter(Boolean);return v.length>0&&v.filter(q=>!isNaN(Number(q))).length>=v.length*0.8};
  let cols=head.map((n,i)=>({i,n})).filter(q=>q.n&&!skip.test(q.n)&&![cId,cCls,cNum,cName].includes(q.i)&&numeric(q.i))
    .map(q=>({i:q.i,name:q.n.replace(/\(.*?\)|\[.*?\]|원점수|점수|합계|득점|지필/g,"")}));
  const plain=cols.filter(q=>q.name===""),named=cols.filter(q=>q.name!=="");
  const subj=title.match(SUBJECTS);
  cols=named.length&&!(subj&&plain.length)?named:plain.length&&subj?[{i:plain[plain.length-1].i,name:subj[0]}]:named;
  found.forEach(f=>{
    f.s={};f.raw={};
    cols.forEach(q=>{
      const v=String(f.row[q.i]==null?"":f.row[q.i]).replace(/,/g,"").trim();
      f.raw[q.name]=v;
      f.s[q.name]=v!==""&&!isNaN(Number(v))?Number(v):"";
    });
    delete f.row;
  });
  return {found,subjects:cols.map(q=>q.name),noGrade};
}
async function loadSlot(key,files){
  const msg=$("msg_"+key);msg.className="warn";
  const slot={names:[],stu:{}},bad=[];
  for(const f of files){
    let book;
    try{book=await readBook(new Uint8Array(await f.arrayBuffer()))}
    catch(e){bad.push(`${f.name}: 파일을 열지 못했어요. 엑셀에서 .xlsx로 다시 저장해 주세요.`);continue}
    let n=0,noGrade=false;
    book.forEach(sheet=>{
      const r=readSheet(sheet,f.name,$("impGrade").value);
      noGrade=noGrade||r.noGrade;
      if(!r.subjects.length)return;
      r.found.forEach(s=>{
        const e=slot.stu[s.id]||(slot.stu[s.id]={name:"",s:{}});
        if(s.name)e.name=s.name;
        Object.entries(s.s).forEach(([k,v])=>{if(v!==""||e.s[k]==null)e.s[k]=v});
        e.raw=Object.assign(e.raw||{},s.raw||{});
        n++;
      });
    });
    if(n)slot.names.push(f.name);
    else bad.push(`${f.name}: ${noGrade?"학년을 알 수 없어요. 위에서 학년을 고르고 다시 올려 주세요.":"학생 줄이나 점수 열을 못 찾았어요. 이름·점수를 지운 제목 줄만 캡처해 보여 주세요."}`);
  }
  if(slot.names.length){
    if(!data.files||isSample())data={base:"",stu:"",sub:"",pm:data.pm,missed:$("impMissed").value,files:{}};
    data.files[key]=slot;
  }
  drawAgenda();autoName();
  if(bad.length)msg.textContent=bad.join("\n");
}
const subjectsIn=slot=>uniq(Object.values(slot?slot.stu:{}).flatMap(e=>Object.keys(e.s)));
let nameClash=0,counts=[];
// 올린 파일에서 평균·최하점·학생 점수를 다시 만듭니다 (안건의 결시생은 평균에서 뺌)
function rebuild(){
  counts=[];nameClash=0;
  if(!data.files)return;
  const F=data.files,missKey=(data.missed||"fin")==="mid"?"nm":"nf",otherKey=missKey==="nm"?"nf":"nm";
  const absent=new Set(agenda.filter(x=>!x.mi&&!x.listen&&x.kind==="정기시험").map(sid));
  const list=(slot,names)=>Object.entries(slot.stu).map(([id,e])=>({id,name:e.name,scores:Object.fromEntries(names.map(n=>[n,e.s[n]===""||e.s[n]==null?null:e.s[n]]))}));
  const dropZero=()=>!!($("dropZero")&&$("dropZero").checked);
  const stat=(slot,grade,n,drop)=>{
    const v=Object.entries(slot?slot.stu:{}).filter(([id,e])=>id[0]===grade&&!(drop&&absent.has(id))&&e.s[n]!==""&&e.s[n]!=null&&!(dropZero()&&Number(e.s[n])===0)).map(([,e])=>e.s[n]);
    return v.length?{n:v.length,avg:Math.round((mean(v)+1e-9)*100)/100,min:Math.min(...v)}:null;
  };
  const table=slot=>slot?mergeStu("",list(slot,subjectsIn(slot)),subjectsIn(slot)):"";
  data.stu=table(F[otherKey]);
  // 이전 학기와 이름이 다른 학번은 쓰지 않습니다 (학년이 바뀌어 번호가 달라진 경우)
  const nameNow=id=>(F.nm&&F.nm.stu[id]&&F.nm.stu[id].name)||(F.nf&&F.nf.stu[id]&&F.nf.stu[id].name)||"";
  const clash=new Set();
  const safe=slot=>slot&&{stu:Object.fromEntries(Object.entries(slot.stu).filter(([id,e])=>{const bad=nameNow(id)&&e.name&&nameNow(id)!==e.name;if(bad)clash.add(id);return !bad}))};
  const P={pm:safe(F.pm),pf:safe(F.pf)};nameClash=clash.size;
  data.pmid=table(P.pm);data.pfin=table(P.pf);
  const subs=uniq(SLOTS.flatMap(([k])=>subjectsIn(F[k])));
  const grades=uniq(SLOTS.flatMap(([k])=>Object.keys(F[k]?F[k].stu:{}).map(id=>id[0]))).sort();
  let sub="학년\t과목\t결시평균\t결시최하점\t기준평균\t만점",pavg="학년\t과목\t중간평균\t기말평균";
  grades.forEach(g=>subs.forEach(n=>{
    const m=stat(F[missKey],g,n,true),o=stat(F[otherKey],g,n),a=stat(F.pm,g,n),b=stat(F.pf,g,n);
    if(m||o){sub+=`\n${[g,n,m?m.avg:"",m?m.min:"",o?o.avg:"",100].join("\t")}`;counts.push({g,n,m,o})}
    if(a||b)pavg+=`\n${[g,n,a?a.avg:"",b?b.avg:""].join("\t")}`;
  }));
  data.sub=sub;data.pavg=pavg;
  data.base=`이번 학기 ${missKey==="nm"?"기말":"중간"}고사`;
  fillData(data);parseData();
  // 이름 없이 담은 학생은 파일의 이름으로 채웁니다
  let filled=false;
  agenda.forEach(x=>{const nm=!x.sname&&nameNow(sid(x));if(nm){x.sname=nm;if(x.form)x.form.sname=nm;filled=true}});
  if(filled)save();
  try{localStorage.setItem(DK,JSON.stringify(data))}catch(e){}
}
// 이번 학기 두 시험에 점수가 모두 없으면 이전 학기 점수로 넘어갑니다
function isPrev(x,n){
  if(x.prev)return true;
  if(!data.files||x.mi||x.listen||x.kind!=="정기시험")return false;
  const id=sid(x),other=data.files[(data.missed||"fin")==="mid"?"nf":"nm"],e=other&&other.stu[id],p=DB.prev.get(id);
  if(!id||!other||(e&&e.s[n]!==""&&e.s[n]!=null))return false;
  if(!subjectsIn(other).includes(n)||!p)return false;
  return [p.mid[n],p.fin[n]].some(v=>v!==""&&v!=null);
}
function drawSlots(){
  SLOTS.forEach(([k])=>{
    const s=data.files&&data.files[k],m=$("msg_"+k);
    m.className=s?"ok":"warn";
    if(s){
      const ids=Object.keys(s.stu),g=uniq(ids.map(i=>i[0])).sort().join("·");
      m.textContent=`✓ ${s.names.join(", ")} · ${g}학년 ${ids.length}명 · ${subjectsIn(s).join(", ")}`;
    }else m.textContent="";
  });
  $("impMissed").value=data.missed||"fin";
  const out=$("impOut");out.textContent="";
  if(data.files){
    drawAbsentCandidates(out);
    if(nameClash)out.appendChild(el("div",`이전 학기 파일에 학번은 같은데 이름이 다른 학생이 ${nameClash}명 있어서 그 점수는 쓰지 않았어요. 학년이 바뀐 경우라면 따로 확인하세요.`,"warn"));
  }
  const rows=[];
  agenda.filter(x=>!x.mi).forEach(x=>subjectsOf(x).forEach(n=>{
    const r=calcFor(x,n);
    rows.push([`${who(x)} · ${n}`,r.score!=null?`${r.score.toFixed(2)}점`:r.ratio===0?"0점":r.note,r.score!=null?r.formula:""]);
  }));
  out.appendChild(el("h3","인정점"));
  if(!rows.length)out.appendChild(el("p","① 사안에서 결시생을 안건에 담으면 여기에 점수가 나와요.","hint"));
  rows.forEach(([t,v,f])=>{const d=el("div",null,"impres");d.append(el("div",t),el("div",v,"big"));if(f)d.appendChild(el("div",f,"hint"));out.appendChild(d)});
  if(!data.files){
    out.appendChild(el("p","시험 파일을 올리면 평균·최하점과 결시 표기 학생까지 자동으로 채워요. 파일이 없으면 아래 '직접 넣기·검산'에서 값을 넣어 확인하세요.","hint"));
    return;
  }
  const det=el("details",null,"subj");det.appendChild(el("summary","평균·최하점 확인 (나이스 값과 대조)"));
  counts.forEach(({g,n,m,o})=>det.appendChild(el("div",`${g}학년 ${n}: ${m?`결시 시험 평균 ${m.avg} (${m.n}명), 최하점 ${m.min}`:"결시 시험 파일 없음"} / ${o?`다른 시험 평균 ${o.avg} (${o.n}명)`:"다른 시험 파일 없음"}`,"impres")));
  out.appendChild(det);
}
SLOTS.forEach(([k,n])=>{
  const w=el("div",null,"slot"),l=el("label",n),f=el("input"),m=el("p",null,"warn");
  f.type="file";f.id="f_slot_"+k;f.multiple=true;f.accept=".xlsx,.xlsm,.xls,.csv,.tsv,.txt";l.htmlFor=f.id;m.id="msg_"+k;m.setAttribute("role","status");
  f.onchange=async()=>{if(f.files.length)await loadSlot(k,[...f.files]);f.value=""};
  w.append(l,f,m);$("slots").appendChild(w);
});
$("impMissed").onchange=()=>{data.missed=$("impMissed").value;drawAgenda()};

let armed=false;
$("btnClear").onclick=()=>{
  const b=$("btnClear");
  if(!armed){armed=true;b.textContent="한 번 더 누르면 지워집니다";setTimeout(()=>{armed=false;b.textContent="저장된 학생 정보 모두 지우기"},3000);return}
  armed=false;agenda=[];save();$("src").value="";notes={};saveNotes();data={base:"",stu:"",sub:""};parseData();fillData(data);try{localStorage.removeItem(DK)}catch(e){}$("detail").value="";$("results").textContent="";["cls","num","sname","day","subj","evname"].forEach(i=>$(i).value="");drawAgenda();b.textContent="지웠어요";
};
drawAgenda();

CHECKS.forEach(([h,list])=>{
  const c=el("div",null,"card");c.appendChild(el("h2",h));
  const ul=el("ul");ul.style.paddingLeft="18px";list.forEach(t=>ul.appendChild(el("li",t)));
  c.appendChild(ul);$("chkList").appendChild(c);
});

/* ================================================================================
   업그레이드 모듈 — 2026 반영 · 사례 검색함 · AI 규정 판독 · 규정 설정 · 한글(hwpx) 저장
   (기존 시험판 코드 뒤에 붙여 실행합니다)
   ================================================================================ */

/* ---------- 저장 도우미: Pickle 앱 안이면 앱 저장, 브라우저면 바로 내려받기 ---------- */
function saveBlob(name,blob){
  const anchor=()=>{
    const a=document.createElement("a"),url=URL.createObjectURL(blob);
    a.href=url;a.download=name;a.rel="noopener";document.body.appendChild(a);a.click();a.remove();
    setTimeout(()=>URL.revokeObjectURL(url),6000);
    return "download";
  };
  if(window.claude&&typeof window.claude.use==="function"){
    return window.claude.use("downloads")
      .then(d=>d?d.save({filename:name,data:blob}).then(()=>"app",e=>{if(e&&e.code==="declined")throw e;return anchor()}):anchor())
      .catch(e=>{if(e&&e.code==="declined")throw e;return anchor()});
  }
  return Promise.resolve(anchor());
}

/* ---------- 한글(HWPX/OWPML) 만들기 ---------- */
const HW_BASE=window.HWPX_BASE||null;
const HW_SECPR=(window.HWPX_BASE&&window.HWPX_BASE.SECPR)||"";
function hxEsc(t){return String(t==null?"":t).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g,"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");}
function hxRun(text,charPr){
  return `<hp:run charPrIDRef="${charPr}"><hp:t>${hxEsc(String(text==null?"":text))}</hp:t></hp:run>`;
}
function hxPara(text,charPr,paraPr){
  return String(text==null?"":text).split("\n").map(line=>
    `<hp:p paraPrIDRef="${paraPr}" styleIDRef="0" pageBreak="0" columnBreak="0" merged="0">${hxRun(line,charPr)}</hp:p>`
  ).join("");
}
function hxFirstPara(text){
  return `<hp:p paraPrIDRef="20" styleIDRef="0" pageBreak="0" columnBreak="0" merged="0">`+
    `<hp:run charPrIDRef="11">${HW_SECPR}</hp:run>${hxRun(text,11)}</hp:p>`;
}
const HX_BODY_W=53860;   // A4(59528) - 좌우 여백(2834×2)
function hxTable(b){
  const widths=b.widths||[50,50];
  const cols=widths.length;
  const W=widths.map(w=>Math.round(HX_BODY_W*w/100));
  const small=!!b.wide;
  const charPr=small?20:1, headPr=small?21:8, paraPr=small?13:21, headPara=21;
  const linesOf=t=>Math.max(1,String(t==null?"":t).split("\n").length);
  const rowH=b.rows.map(r=>{
    let need=1;
    r.forEach((c,ci)=>{
      const per=Math.max(3,Math.floor(W[ci]/(small?700:1000)));
      const lines=String(c==null?"":c).split("\n").reduce((n,l)=>n+Math.max(1,Math.ceil((l.length||1)/per)),0);
      need=Math.max(need,lines);
    });
    return need*(small?1120:1500)+340;
  });
  const total=rowH.reduce((a,b)=>a+b,0);
  const trs=b.rows.map((r,ri)=>{
    const head=b.top?ri===0:false;
    return `<hp:tr>${r.map((c,ci)=>{
      const cp=head?(small?21:8):charPr, pp=head?headPara:paraPr;
      return `<hp:tc name="" header="0" hasMargin="0" protect="0" editable="0" dirty="0" borderFillIDRef="4">`+
        `<hp:subList id="" textDirection="HORIZONTAL" lineWrap="BREAK" vertAlign="CENTER" linkListIDRef="0" linkListNextIDRef="0" textWidth="${W[ci]}" textHeight="${rowH[ri]}" hasTextRef="0" hasNumRef="0">`+
        hxPara(c,cp,pp)+`</hp:subList>`+
        `<hp:cellAddr colAddr="${ci}" rowAddr="${ri}"/><hp:cellSpan colSpan="1" rowSpan="1"/>`+
        `<hp:cellSz width="${W[ci]}" height="${rowH[ri]}"/><hp:cellMargin left="120" right="120" top="120" bottom="120"/></hp:tc>`;
    }).join("")}</hp:tr>`;
  }).join("");
  return `<hp:p paraPrIDRef="0" styleIDRef="0" pageBreak="0" columnBreak="0" merged="0"><hp:run charPrIDRef="1">`+
    `<hp:tbl id="0" zOrder="1" numberingType="TABLE" textWrap="TOP_AND_BOTTOM" textFlow="BOTH_SIDES" lock="0" dropcapstyle="None" pageBreak="CELL" repeatHeader="1" rowCnt="${b.rows.length}" colCnt="${cols}" cellSpacing="0" borderFillIDRef="4" noAdjust="1">`+
    `<hp:sz width="${HX_BODY_W}" widthRelTo="ABSOLUTE" height="${total}" heightRelTo="ABSOLUTE" protect="0"/>`+
    `<hp:pos treatAsChar="1" affectLSpacing="0" flowWithText="1" allowOverlap="0" holdAnchorAndSO="0" vertRelTo="PARA" horzRelTo="PARA" vertAlign="TOP" horzAlign="LEFT" vertOffset="0" horzOffset="0"/>`+
    `<hp:outMargin left="0" right="0" top="0" bottom="0"/><hp:inMargin left="0" right="0" top="0" bottom="0"/>`+
    trs+`</hp:tbl></hp:run></hp:p>`;
}
function hxHeaderXml(){
  const base=HW_BASE.HEADER;
  const cp=(id,bold)=>`<hh:charPr id="${id}" height="700" textColor="#000000" shadeColor="none" useFontSpace="0" useKerning="0" symMark="NONE" borderFillIDRef="2">`+
    `<hh:fontRef hangul="2" latin="2" hanja="2" japanese="2" other="2" symbol="2" user="2"/>`+
    `<hh:ratio hangul="100" latin="100" hanja="100" japanese="100" other="100" symbol="100" user="100"/>`+
    `<hh:spacing hangul="-10" latin="0" hanja="0" japanese="0" other="0" symbol="0" user="0"/>`+
    `<hh:relSz hangul="100" latin="100" hanja="100" japanese="100" other="100" symbol="100" user="100"/>`+
    `<hh:offset hangul="0" latin="0" hanja="0" japanese="0" other="0" symbol="0" user="0"/>`+
    (bold?"<hh:bold/>":"")+
    `<hh:underline type="NONE" shape="SOLID" color="#000000"/><hh:strikeout shape="NONE" color="#000000"/><hh:outline type="NONE"/><hh:shadow type="NONE" color="#C0C0C0" offsetX="10" offsetY="10"/></hh:charPr>`;
  let h=base;
  if(h.indexOf('id="20"')<0){
    h=h.replace("</hh:charProperties>",cp(20,false)+cp(21,true)+"</hh:charProperties>");
    h=h.replace('<hh:charProperties itemCnt="20">','<hh:charProperties itemCnt="22">');
  }
  return h;
}
function hwpx(){
  if(!HW_BASE||!HW_SECPR)throw new Error("hwpx-base.js를 찾지 못했어요");
  const M=model();
  const body=M.map(b=>{
    if(b.title)return hxFirstPara(b.title);
    if(b.head)return hxPara(b.head,10,13);
    return hxTable(b);
  }).join("");
  const sec=`<?xml version="1.0" encoding="UTF-8" standalone="yes" ?>`+
    `<hs:sec xmlns:ha="http://www.hancom.co.kr/hwpml/2011/app" xmlns:hp="http://www.hancom.co.kr/hwpml/2011/paragraph" xmlns:hp10="http://www.hancom.co.kr/hwpml/2016/paragraph" xmlns:hs="http://www.hancom.co.kr/hwpml/2011/section" xmlns:hc="http://www.hancom.co.kr/hwpml/2011/core" xmlns:hh="http://www.hancom.co.kr/hwpml/2011/head" xmlns:hhs="http://www.hancom.co.kr/hwpml/2011/history" xmlns:hm="http://www.hancom.co.kr/hwpml/2011/master-page" xmlns:hpf="http://www.hancom.co.kr/schema/2011/hpf" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:opf="http://www.idpf.org/2007/opf/" xmlns:ooxmlchart="http://www.hancom.co.kr/hwpml/2016/ooxmlchart" xmlns:hwpunitchar="http://www.hancom.co.kr/hwpml/2016/HwpUnitChar" xmlns:epub="http://www.idpf.org/2007/ops" xmlns:config="urn:oasis:names:tc:opendocument:xmlns:config:1.0">`+body+`</hs:sec>`;
  const title=(model()[0]&&model()[0].title)||"학업성적관리위원회";
  const hpf=HW_BASE.HPF.replace(/\{\{TITLE\}\}/g,hxEsc(title)).replace(/\{\{SCHOOL\}\}/g,hxEsc((RULE.data&&RULE.data.ruleName)||RULE.school));
  const prv=plain().slice(0,3000);
  return zip([
    ["mimetype","application/hwp+zip"],
    ["version.xml",HW_BASE.VERSION],
    ["settings.xml",HW_BASE.SETTINGS],
    ["META-INF/container.xml",HW_BASE.CONTAINER],
    ["META-INF/container.rdf",HW_BASE.RDF],
    ["META-INF/manifest.xml",'<?xml version="1.0" encoding="UTF-8" standalone="yes" ?><odf:manifest xmlns:odf="urn:oasis:names:tc:opendocument:xmlns:manifest:1.0"/>'],
    ["Contents/content.hpf",hpf],
    ["Contents/header.xml",hxHeaderXml()],
    ["Contents/section0.xml",sec],
    ["Preview/PrvText.txt",prv]
  ]);
}

/* ---------- 문서 저장 버튼 ---------- */
function docFileName(ext){
  const d=($("mDate").value||"").slice(0,10);
  const kind=$("docKind").value==="pre"?"안건지":"회의록";
  const sch=(RULE.data&&RULE.data.school)||"";
  return `${sch?sch+" ":""}${$("mTitle").value.trim()||"학업성적관리위원회"} ${kind}${d?" "+d:""}.${ext}`;
}
$("btnDoc").onclick=()=>{
  if(!agenda.length){drawAgenda();$("copyMsg").textContent="안건이 비어 있어요. ① 사안 탭에서 '안건에 담기'를 먼저 눌러 주세요.";$("docBox").hidden=true;return}
  preview();$("docBox").hidden=false;
  $("copyMsg").textContent=HW_BASE?"":"한글 파일 부품(hwpx-base.js)을 못 불러와 한글 저장이 안 될 수 있어요. 워드 저장을 쓰세요.";
};
$("btnSave").onclick=async()=>{
  try{
    const blob=hwpx();
    await saveBlob(docFileName("hwpx"),blob);
    $("copyMsg").textContent="한글 파일로 저장했어요. 학생 이름이 든 파일이니 보관에 주의하세요.";
  }catch(e){
    $("copyMsg").textContent="한글 파일을 만들지 못했어요 ("+(e&&e.message?e.message:"알 수 없는 오류")+"). 워드 파일 저장을 써 보세요.";
  }
};
$("btnDocx").onclick=async()=>{
  try{
    await saveBlob(docFileName("docx"),docx());
    $("copyMsg").textContent="워드 파일로 저장했어요. 학생 이름이 든 파일이니 보관에 주의하세요.";
  }catch(e){
    $("copyMsg").textContent="워드 파일을 저장하지 못했어요. '글만 복사'를 써 보세요.";
  }
};

/* ---------- 학교 규정 (기본값 = A중학교 2025 규정안) ---------- */
const RULE_KEY="absence-helper-v1-rule";
const DEFAULT_RULE={
  schema:1,
  school:"A중학교",
  ruleName:"A중학교 2025 학업성적관리규정(안)",
  ruleYear:"2025",
  office:"2026학년도 부산 중학교 학업성적관리 시행지침 (교육부훈령 제555호, 2026.2.12.)",
  p100:100,
  p80:80,
  minNote:"미인정결석은 학년 최하점의 차하점(-1점)",
  passRate:80,
  classDays:190,
  members:{total:"",present:""},
  note:"주례중 확정 규정이 나오면 이 값으로 갈아 끼우세요. 계산식은 지침 [별표3]을 그대로 따릅니다."
};
function readRuleStore(){
  try{const v=JSON.parse(localStorage.getItem(RULE_KEY));if(v&&v.schema===1)return Object.assign({},DEFAULT_RULE,v)}catch(e){}
  return Object.assign({},DEFAULT_RULE);
}
function applyRuleToApp(r){
  RULE.data=r;
  RULE.school=r.ruleName||r.school;
  RULE.office=r.office;
  const line=$("schoolLine");
  if(line)line.textContent=`${r.office.split("(")[0].trim()} · 학교 규정: ${r.ruleName}`;
  const n=$("topNotice");
  if(n)n.innerHTML=`<b>2026 기준 적용.</b> ${r.ruleName}${r.ruleYear&&r.ruleYear<"2026"?"(확정본 아님 — 규정 탭에서 교체)":""} + 2026 부산 지침. 인정비율 ${r.p100}% / ${r.p80}% · 미이수 기준 ${r.passRate}% · 수업일수 ${r.classDays}일. 입력한 학생 이름과 점수는 이 기기 브라우저에만 저장됩니다.`;
  if($("cut")&&!$("cut").dataset.touched)$("cut").value=r.passRate;
  if($("dTot")&&!$("dTot").dataset.touched)$("dTot").value=r.classDays;
  if($("mTotal")&&!$("mTotal").value&&r.members)  {$("mTotal").value=r.members.total||"";$("mHere").value=r.members.present||""}
}
RULE.data=readRuleStore();
applyRuleToApp(RULE.data);
/* 비율(100%/80%)은 규정 설정값을 따릅니다 */
const ratioOfBase=ratioOf;
ratioOf=t=>{
  const r=RULE.data||DEFAULT_RULE;
  if(/차하점/.test(t))return "min";
  if(/^80%/.test(t))return Number(r.p80)/100;
  if(/^100%/.test(t))return Number(r.p100)/100;
  return ratioOfBase(t);
};

/* ---------- 사례 검색함 ---------- */
const CASES_KEY="absence-helper-v1-cases";
const CASES_FALLBACK={
  "updated":"2026-12-15",
  "basis":"오프라인 기본 사례(전체 사례는 cases.json을 불러옵니다)",
  "cases":[
    {"id":"f1","title":"시험 중 복통으로 조퇴","tags":["병결","정기시험"],"keywords":["배아파서","복통","조퇴"],
     "variants":["시작 직후 조퇴한 경우"],"situation":"시험 중 복통으로 조퇴함.","action":"질병결석·조퇴 처리, 인정점 80%.",
     "rate":"80%","docs":"결석신고서 + 진단서(소견서)","basis":"지침 [별표3] 1. 10호","caution":"보건실에서 쉬고 복귀해 응시했으면 결시가 아님."},
    {"id":"f2","title":"1학년 1학기 모두결시","tags":["모두결시","1학년"],"keywords":["이전 학기 없음","기준점수 없음"],
     "variants":["입학 후 장기 입원으로 중간·기말 모두 결시"],"situation":"기준이 되는 이전 학기 성적이 없음.",
     "action":"[별표3] 2. 기준점수 없는 경우(수행평가 석차·수행평가 점수·응시 과목 평균)를 위원회에서 정해 적용.",
     "rate":"사유별 비율 + 기준점수 별도 산출","docs":"결석신고서·진단서, 수행평가 성적","basis":"지침 [별표3] 2.","caution":"앱의 '이전 학기 점수' 방식은 쓸 수 없음."},
    {"id":"f3","title":"학교폭력 보호조치 중 시험","tags":["학교폭력","출석인정"],"keywords":["학폭","보호조치","분리조치"],
     "variants":["피해학생이 보호조치로 결시"],"situation":"학교폭력 보호조치로 결시함.",
     "action":"법 제16조 보호조치에 따른 결시는 출석인정·100%. 요청 전 단계는 학교장 결정.",
     "rate":"100%","docs":"보호조치 결정서","basis":"지침 [별표3] 1. 6호·12호","caution":"가해학생이 분리조치 후 응시했으면 결시 아님."}
  ]
};
let CASE_DB={cases:[]},CASE_SRC="불러오는 중",caseTagFilter="";
function normCase(c){
  return {
    id:c.id||("u"+Math.random().toString(36).slice(2,8)),
    title:c.title||"(제목 없음)",
    tags:Array.isArray(c.tags)?c.tags:(c.tags?String(c.tags).split(/[,\s]+/).filter(Boolean):[]),
    keywords:Array.isArray(c.keywords)?c.keywords:(c.keywords?String(c.keywords).split(/[,\s]+/).filter(Boolean):[]),
    variants:Array.isArray(c.variants)?c.variants:(c.variants?[String(c.variants)]:[]),
    situation:c.situation||"",action:c.action||"",rate:c.rate||"",docs:c.docs||"",basis:c.basis||"",caution:c.caution||"",
    mine:!!c.mine
  };
}
function loadUserCases(){try{const v=JSON.parse(localStorage.getItem(CASES_KEY));return Array.isArray(v)?v.map(normCase):[]}catch(e){return []}}
function saveUserCases(list){try{localStorage.setItem(CASES_KEY,JSON.stringify(list))}catch(e){}}
const userCases=()=>loadUserCases();
function setCases(base,src){
  CASE_DB={cases:[...base.map(normCase),...userCases()]};
  CASE_SRC=src;
  const t=$("caseTotal");if(t)t.textContent=String(CASE_DB.cases.length);
  renderTags();renderCases();
}
function renderTags(){
  const box=$("caseTags");if(!box)return;
  const tags=[...new Set(CASE_DB.cases.flatMap(c=>c.tags))].slice(0,18);
  box.textContent="";
  const mk=(label,val)=>{
    const b=el("button",label);b.type="button";
    b.setAttribute("aria-pressed",String(caseTagFilter===val));
    b.onclick=()=>{caseTagFilter=caseTagFilter===val?"":val;renderTags();renderCases()};
    box.appendChild(b);
  };
  mk("전체","");
  tags.forEach(t=>mk(t,t));
}
const flatCase=c=>[c.title,c.situation,c.action,c.rate,c.docs,c.basis,c.caution,...c.tags,...c.keywords,...c.variants].join(" ").toLowerCase();
function caseScore(c,tokens){
  if(!tokens.length)return 1;
  const hay=flatCase(c);
  let hit=0;
  tokens.forEach(t=>{
    if(!t)return;
    if(c.keywords.some(k=>k.toLowerCase().includes(t)||t.includes(k.toLowerCase())))hit+=3;
    else if(c.title.toLowerCase().includes(t))hit+=3;
    else if(c.tags.some(k=>k.toLowerCase().includes(t)))hit+=2;
    else if(c.variants.some(v=>v.toLowerCase().includes(t)))hit+=2;
    else if(hay.includes(t))hit+=1;
  });
  return hit;
}
function renderCases(){
  const box=$("caseList");if(!box)return;
  const q=($("caseQ").value||"").trim().toLowerCase();
  const tokens=q.split(/[\s,·\/]+/).filter(Boolean);
  let list=CASE_DB.cases.filter(c=>!caseTagFilter||c.tags.includes(caseTagFilter));
  if(tokens.length)list=list.map(c=>({c,s:caseScore(c,tokens)})).filter(o=>o.s>0).sort((a,b)=>b.s-a.s).map(o=>o.c);
  $("caseCount").textContent=tokens.length||caseTagFilter?`${list.length}건 찾았어요 (${CASE_SRC})`:`${list.length}건 (${CASE_SRC})`;
  box.textContent="";
  if(!list.length){
    box.appendChild(el("p","맞는 사례를 못 찾았어요. ② 오른쪽 'AI 규정 판독기'에 상황을 그대로 붙여 넣어 보세요.","hint"));
    return;
  }
  list.forEach(c=>{
    const d=el("details",null,"caseitem");
    const s=el("summary");
    s.appendChild(el("h3",c.title));
    const tl=el("div",null,"tagline");
    [...c.tags.map(t=>"#"+t),c.mine?"내가 추가":""].filter(Boolean).forEach(t=>tl.appendChild(el("span",t,"tag")));
    s.appendChild(tl);
    d.appendChild(s);
    const body=el("div",null,"casebody");
    const kv=el("dl",null,"kv");
    const put=(k,v)=>{if(v)kv.append(el("dt",k),el("dd",v))};
    put("상황",c.situation);put("처리",c.action);put("인정점",c.rate);put("서류",c.docs);put("근거",c.basis);put("주의",c.caution);
    if(c.variants.length)put("비슷한 변형",c.variants.map((v,i)=>`· ${v}`).join("\n"));
    if(c.keywords.length)put("찾는 말",c.keywords.join(", "));
    body.appendChild(kv);
    const row=el("div",null,"row");
    const cp=el("button","이 사례 복사");cp.style.fontSize=".85rem";
    cp.onclick=()=>{
      const txt=[c.title,"",`상황: ${c.situation}`,`처리: ${c.action}`,`인정점: ${c.rate}`,`서류: ${c.docs}`,`근거: ${c.basis}`,`주의: ${c.caution}`,c.variants.length?"비슷한 변형: "+c.variants.join(" / "):""].filter(Boolean).join("\n");
      copyText(txt,"사례를 복사했어요.");
    };
    row.appendChild(cp);
    const ask=el("button","AI에 그대로 묻기");ask.style.fontSize=".85rem";
    ask.onclick=()=>{$("aiQ").value=[c.situation,c.variants[0]?"(변형) "+c.variants[0]:""].filter(Boolean).join("\n");$("aiQ").scrollIntoView({behavior:"smooth",block:"center"});$("aiQ").focus()};
    row.appendChild(ask);
    if(c.mine){
      const del=el("button","지우기");del.style.fontSize=".85rem";
      del.onclick=()=>{saveUserCases(userCases().filter(u=>u.id!==c.id));setCases(CASE_DB.cases.filter(x=>!x.mine),CASE_SRC)};
      row.appendChild(del);
    }
    body.appendChild(row);
    d.appendChild(body);
    box.appendChild(d);
  });
}
function copyText(text,okMsg){
  const done=()=>{const m=$("aiMsg")||$("ncMsg");if(m)m.textContent=okMsg||"복사했어요.";};
  try{navigator.clipboard.writeText(text).then(done,()=>fallbackCopy(text,done))}catch(e){fallbackCopy(text,done)}
}
function fallbackCopy(text,done){
  const t=document.createElement("textarea");t.value=text;t.style.position="fixed";t.style.top="-1000px";
  document.body.appendChild(t);t.select();
  try{document.execCommand("copy");done()}catch(e){}
  t.remove();
}
async function loadCases(){
  let base=null,src="기본 내장 3건";
  try{
    const r=await fetch("./cases.json",{cache:"no-store"});
    if(r.ok){
      const j=await r.json();
      if(j&&Array.isArray(j.cases)&&j.cases.length){base=j.cases;src=`cases.json ${j.cases.length}건${j.updated?" · "+j.updated:""}`}
    }
  }catch(e){}
  if(!base)base=CASES_FALLBACK.cases;
  setCases(base,src);
}

/* ---------- AI 규정 판독기 ---------- */
const AI_KEY="absence-helper-v1-gemini";
function ruleSummaryForAI(){
  const r=RULE.data||DEFAULT_RULE;
  return [
    `학교 규정: ${r.ruleName} (${r.ruleYear}학년도 기준)`,
    `출석인정·100% 항목 비율: ${r.p100}% / 질병·기타결석 비율: ${r.p80}% / 미인정: 학년 최하점의 차하점(-1) / 그 밖의 사유: 학교장 결정(위원회 심의)`,
    `미이수(이수 인정) 기준: 교과 3개년 기준 시수의 ${r.passRate}%`,
    `학년 수업일수 기본값: ${r.classDays}일 (수료는 수업일수의 2/3 이상 출석)`
  ].join("\n");
}
function buildPrompt(q){
  return [
    "너는 대한민국 중학교 평가 담당 교사를 돕는 규정 해설자다. 아래 근거만 사용하고, 근거에 없으면 '규정에 없음'이라고 쓴다.",
    "",
    "[근거 1] 2026학년도 부산광역시교육청 중학교 학업성적관리 시행지침 (교육부훈령 제555호, 2026.2.12.)",
    "- 평가는 정기시험(중간·기말 등 일제식 정기고사)과 수행평가로 구분한다.",
    "- 결시생 성적은 결시 이전·이후 성적 또는 기타 성적의 일정 비율을 환산한 인정점으로 부여하고, 인정 사유와 비율은 [별표3]을 참고해 단위학교 학업성적관리규정으로 정한다.",
    "- [별표3] 1. 결시 사유별 비율",
    "  100%: ① 천재지변 ② 법정 감염병(학교장이 인정하는 비법정 감염병 포함) ③ 병역 등 공적의무·공권력 행사 ④ 학교장 허가 대회·훈련·산업체 실습·교환학습·교외체험학습·학교보건법 제8조 등교중지 ⑤ 경조사(결혼 1일, 입양 20일, 부모·조부모·외조부모 사망 5일, 증조부모·형제자매 및 배우자·부모의 형제자매 및 배우자 3일) ⑥ 학폭 피해자 보호조치(법 제16조) ⑦ 공직선거법 투표 참여 ⑧ 의정활동(수업일수 10% 이내) ⑨ 기타 부득이한 사유로 학교장 허가",
    "  80%: ⑩ 질병결석·기타결석 / 학년 최하점 차하점(-1): ⑪ 미인정결석 / 학교장 결정: ⑫ 학폭 피해(전담기구 확인 전) ⑬ 가정폭력 임시보호 ⑭ 상급학교 진학시험·입사시험 ⑮ 생리통 ⑯ 경찰 선도프로그램 ⑰ 학업중단 숙려제 ⑱ 지침에 없는 사유",
    "- [별표3] 2. 인정점 산출: (가) 기준점수가 있으면 인정점 = 결시생의 응시고사 점수 × 결시고사 해당과목 평균(순수응시생) ÷ 응시고사 해당과목 평균(순수응시생) × 인정점 부여비율. '순수응시생'은 해당 시험 응시 후 면제·유예·장기결석 정원외·전출생은 포함, 해당 고사 결시생과 이후 전입·재취학생은 제외. (나) 기준점수가 없으면 ① 수행평가 석차로 정기시험 원점수를 근거점수로 사용 ② 결시 과목의 수행평가 점수 활용 ③ 응시한 나머지 과목 정기시험 평균 활용. 인정점이 교과 최고점을 넘으면 최고점까지만 부여. 수기 산출 시 소수 셋째 자리에서 반올림해 소수 둘째 자리로 표시.",
    "- 지적·조퇴·결과의 구체 기준과 절차는 학교 규정에 따라 학교장이 정한다. 정기시험 기간 중 교외체험학습은 허가하지 않는 것이 원칙이다.",
    "- 학적 변동자: 전·편입·재취학 이전 성적과 이후 성적을 합산하고 같은 평가가 겹치면 이후 성적을 인정한다. 귀국학생은 국내 취학 이후 성적만으로 산출하되 이전 국내 학교 성적이 있으면 합산한다.",
    "",
    "[근거 2] 이 학교 규정(앱에 설정된 값)",
    ruleSummaryForAI(),
    "",
    "[질문]",
    q,
    "",
    "[출력 형식] 아래 5줄만, 각 줄은 한 문장으로. 모르면 '규정에 없음 — 위원회 확인'이라고 쓴다.",
    "출결:",
    "인정점:",
    "증빙서류:",
    "심의여부:",
    "주의:"
  ].join("\n");
}
async function askGemini(q,key){
  const models=["gemini-2.5-flash","gemini-2.0-flash","gemini-1.5-flash"];
  let last="";
  const prompt=buildPrompt(q);
  for(const m of models){
    let r;
    try{
      r=await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${m}:generateContent?key=${encodeURIComponent(key)}`,{
        method:"POST",headers:{"Content-Type":"application/json"},
        body:JSON.stringify({contents:[{role:"user",parts:[{text:prompt}]}],generationConfig:{temperature:0.2,maxOutputTokens:900}})
      });
    }catch(e){last="네트워크 오류: "+(e&&e.message?e.message:"연결 실패");continue}
    if(!r.ok){
      let msg="";
      try{const j=await r.json();msg=j&&j.error&&j.error.message?j.error.message:""}catch(e){}
      last=`${m}: HTTP ${r.status}${msg?" — "+msg:""}`;
      if(r.status===400||r.status===404)continue;
      break;
    }
    const j=await r.json();
    const t=(j.candidates&&j.candidates[0]&&j.candidates[0].content&&j.candidates[0].content.parts||[]).map(p=>p.text||"").join("").trim();
    if(t)return {text:t,model:m};
    last=`${m}: 빈 응답`;
  }
  throw new Error(last||"응답을 받지 못했어요");
}
$("aiKey").value=(()=>{try{return localStorage.getItem(AI_KEY)||""}catch(e){return ""}})();
$("btnKeySave").onclick=()=>{
  const v=$("aiKey").value.trim();
  try{v?localStorage.setItem(AI_KEY,v):localStorage.removeItem(AI_KEY)}catch(e){}
  $("aiMsg").textContent=v?"키를 이 기기에 저장했어요.":"키를 비웠어요. 프롬프트 복사로 진행할 수 있어요.";
};
$("btnKeyClear").onclick=()=>{$("aiKey").value="";try{localStorage.removeItem(AI_KEY)}catch(e){}$("aiMsg").textContent="키를 지웠어요."};
$("btnPrompt").onclick=()=>{
  const q=($("aiQ").value||"").trim();
  if(!q){$("aiMsg").textContent="사안을 먼저 적어 주세요.";$("aiQ").focus();return}
  copyText(buildPrompt(q),"질문 프롬프트를 복사했어요. 클로드·제미나이에 붙여 넣으세요.");
};
$("btnAi").onclick=async()=>{
  const q=($("aiQ").value||"").trim();
  if(!q){$("aiMsg").textContent="사안을 먼저 적어 주세요.";$("aiQ").focus();return}
  const key=($("aiKey").value||"").trim()||(()=>{try{return localStorage.getItem(AI_KEY)||""}catch(e){return ""}})();
  if(!key){$("aiMsg").textContent="Gemini 키가 없어요. 아래 '원클릭 질문 프롬프트 복사'로 클로드·제미나이에 붙여 넣으세요.";return}
  $("aiMsg").textContent="판독 중…";
  $("btnAi").disabled=true;
  try{
    const r=await askGemini(q,key);
    $("aiOut").textContent="";
    const pre=el("pre",r.text,"out");
    $("aiOut").appendChild(pre);
    const bar=el("div",null,"row");
    const cp=el("button","판독 결과 복사");cp.style.fontSize=".85rem";cp.onclick=()=>copyText(r.text,"판독 결과를 복사했어요.");
    bar.appendChild(cp);
    $("aiOut").appendChild(bar);
    $("aiMsg").textContent=`${r.model}로 판독했어요. 규정 판단은 학교 규정 원문과 위원회 결정으로 확인하세요.`;
  }catch(e){
    $("aiMsg").textContent="판독하지 못했어요: "+(e&&e.message?e.message:"알 수 없는 오류")+" — 프롬프트 복사로 진행해 보세요.";
  }finally{$("btnAi").disabled=false}
};

/* ---------- 내 사례 추가 ---------- */
$("btnAddCase").onclick=()=>{
  const t=$("ncTitle").value.trim();
  if(!t){$("ncMsg").textContent="제목을 넣어 주세요.";$("ncTitle").focus();return}
  const c={id:"u"+Date.now().toString(36),title:t,
    tags:$("ncTags").value.split(",").map(s=>s.trim()).filter(Boolean),
    keywords:$("ncKeywords").value.split(",").map(s=>s.trim()).filter(Boolean),
    variants:[],situation:$("ncSituation").value.trim(),action:$("ncAction").value.trim(),
    rate:$("ncRate").value.trim(),docs:$("ncDocs").value.trim(),basis:$("ncBasis").value.trim(),
    caution:$("ncCaution").value.trim(),mine:true};
  const list=userCases();list.push(c);saveUserCases(list);
  setCases(CASE_DB.cases.filter(x=>!x.mine),CASE_SRC);
  ["ncTitle","ncTags","ncKeywords","ncSituation","ncAction","ncRate","ncDocs","ncBasis","ncCaution"].forEach(i=>$(i).value="");
  $("ncMsg").textContent="내 사례에 추가했어요. (이 기기에만 저장)";
};
$("btnExportCases").onclick=()=>{
  const list=userCases();
  if(!list.length){$("ncMsg").textContent="내보낼 사례가 없어요.";return}
  const data=JSON.stringify({updated:new Date().toISOString().slice(0,10),basis:"내가 추가한 사례",cases:list.map(c=>{const o={...c};delete o.mine;return o})},null,2);
  saveBlob(`결시-사례-내보내기-${new Date().toISOString().slice(0,10)}.json`,new Blob([data],{type:"application/json"}))
    .then(()=>$("ncMsg").textContent="내보냈어요. cases.json에 붙여 넣으면 모두의 사례가 됩니다.")
    .catch(()=>{$("ncMsg").textContent="파일을 저장하지 못했어요."});
};

/* ---------- 규정 설정 화면 ---------- */
function renderRules(){
  const r=RULE.data||DEFAULT_RULE;
  $("ruleJson").value=JSON.stringify(r,null,2);
  $("ruleMsg").textContent=`지금 적용 중: ${r.ruleName}`;
}
$("btnRuleApply").onclick=()=>{
  let v;
  try{v=JSON.parse($("ruleJson").value)}catch(e){$("ruleMsg").textContent="JSON 형식이 맞지 않아요: "+e.message;return}
  if(!v||typeof v!=="object"){$("ruleMsg").textContent="JSON 객체가 아니에요.";return}
  v.schema=1;
  const merged=Object.assign({},DEFAULT_RULE,v);
  try{localStorage.setItem(RULE_KEY,JSON.stringify(merged))}catch(e){}
  applyRuleToApp(merged);
  renderRules();
  $("ruleMsg").textContent="적용했어요. 이 기기에서만 쓰입니다.";
  drawAgenda();
};
$("btnRuleExport").onclick=()=>{
  const r=RULE.data||DEFAULT_RULE;
  saveBlob(`학업성적관리규정-${(r.school||"학교")}.json`,new Blob([JSON.stringify(r,null,2)],{type:"application/json"}))
    .then(()=>$("ruleMsg").textContent="규정 JSON을 내보냈어요.").catch(()=>$("ruleMsg").textContent="저장하지 못했어요.");
};
$("btnRuleImport").onclick=()=>$("ruleFile").click();
$("ruleFile").onchange=async()=>{
  const f=$("ruleFile").files[0];if(!f)return;
  try{
    const v=JSON.parse(await f.text());
    $("ruleJson").value=JSON.stringify(Object.assign({},DEFAULT_RULE,v,{schema:1}),null,2);
    $("ruleMsg").textContent="불러왔어요. '적용'을 눌러 반영하세요.";
  }catch(e){$("ruleMsg").textContent="파일을 읽지 못했어요: "+e.message}
  $("ruleFile").value="";
};
$("btnRuleReset").onclick=()=>{
  $("ruleJson").value=JSON.stringify(DEFAULT_RULE,null,2);
  $("ruleMsg").textContent="기본값을 채웠어요. '적용'을 눌러 반영하세요.";
};
$("btnWipe").onclick=()=>{
  if(!confirm("이 기기에 저장된 학생 정보·안건·사례·키를 모두 지울까요?"))return;
  ["absence-helper-v1","absence-helper-v1-data","absence-helper-v1-meet","absence-helper-v1-notes",CASES_KEY,AI_KEY,RULE_KEY].forEach(k=>{try{localStorage.removeItem(k)}catch(e){}});
  location.reload();
};

/* ---------- 결시 표기(결·미응시·병결 …) 처리 ---------- */
const ABSENT_MARKS=["결","결시","미응시","미참","미참여","병결","공결","인정결","미인정","미인정결","질병","질병결석","기타","기타결","장기","장기결석","장기결석자","-","—","–","x","X","ㅡ","／","/","미실시","미제출"];
const isAbsentMark=v=>{
  const s=String(v==null?"":v).replace(/\s/g,"");
  if(!s)return false;
  return ABSENT_MARKS.includes(s)||/^(결|미응시|병결|공결|인정결|미인정)/.test(s)&&s.length<=6;
};

/* ---------- 진입 ---------- */
window.CASES_READY=()=>{if(!loadCases.started){loadCases.started=true;loadCases()}};
setTimeout(()=>window.CASES_READY(),50);
if($("caseQ")){$("caseQ").addEventListener("input",renderCases);$("caseQ").addEventListener("search",renderCases)}
window.RULES_READY=()=>renderRules();
loadCases.started=false;
try{const t=localStorage.getItem("absence-helper-v1-tab");if(t&&["case","calc","doc","cases","rules","chk"].includes(t))showTab(t)}catch(e){}
$("dropZero").onchange=()=>{try{localStorage.setItem("absence-helper-v1-dropzero",$("dropZero").checked?"1":"0")}catch(e){}drawAgenda()};
try{$("dropZero").checked=localStorage.getItem("absence-helper-v1-dropzero")!=="0"}catch(e){$("dropZero").checked=true}

/* ---------- 점수 파일에서 결시 표기·0점 학생 바로 담기 ---------- */
function drawAbsentCandidates(out){
  if(!out||!data.files)return;
  const missKey=(data.missed||"fin")==="mid"?"nm":"nf";
  const slot=data.files[missKey];if(!slot)return;
  const dropZero=$("dropZero")&&$("dropZero").checked;
  const found=[];
  Object.entries(slot.stu).forEach(([id,e])=>{
    const marks=[],zeros=[];
    Object.entries(e.raw||{}).forEach(([n,v])=>{
      const s=String(v==null?"":v).trim();
      if(isAbsentMark(s))marks.push(`${n}(${s})`);
      else if(s!==""&&Number(s)===0)zeros.push(n);
    });
    if(marks.length||(dropZero&&zeros.length))found.push({id,e,marks,zeros});
  });
  if(!found.length)return;
  const box=el("details",null,"subj");
  box.appendChild(el("summary",`결시 표기·0점 학생 ${found.length}명 — 사안으로 바로 담기`));
  found.forEach(({id,e,marks,zeros})=>{
    const row=el("div",null,"impres");
    const numS=id.slice(-2),gradeS=id[0],clsS=id.slice(1,-2);
    row.appendChild(el("div",`${gradeS}학년 ${Number(clsS)}반 ${Number(numS)}번 ${e.name||"(이름 없음)"}`));
    const note=[marks.length?"결시 표기: "+marks.join(", "):"",zeros.length?"0점: "+zeros.join(", "):""].filter(Boolean).join(" · ");
    row.appendChild(el("div",note,"hint"));
    const b=el("button","사안으로 담기");b.style.fontSize=".82rem";b.style.minHeight="36px";
    b.onclick=()=>{
      showTab("case");
      $("type").value="abs";if($("type").onchange)$("type").onchange();
      $("kind").value="exam";$("kind").dispatchEvent(new Event("change"));
      $("grade").value=gradeS;
      $("cls").value=String(Number(clsS));
      $("num").value=String(Number(numS));
      $("sname").value=e.name||"";
      $("subj").value=(marks.length?marks.map(s=>s.replace(/\(.*$/,"")):zeros).join(", ");
      $("evname").value=data.base||"";
      $("day").focus();
    };
    row.appendChild(b);
    box.appendChild(row);
  });
  out.appendChild(box);
}
