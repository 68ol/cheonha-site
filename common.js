/* 세 시안 공통: data.js 를 읽어 짧은 층(첫 문장, 사실 목록)과 긴 층(나머지 본문)으로 나눈다 */
(()=>{
const C=window.CH;
const HJ={"신라":"新羅","고구려":"高句麗","백제":"百濟","당":"唐","왜":"倭"};
const ONE={"신라":"羅","고구려":"麗","백제":"濟","당":"唐","왜":"倭"};
const CAP={"신라":"서라벌","고구려":"평양성","백제":"사비성","당":"장안","왜":"아스카"};
/* site/index.html 과 같은 좌표(그림 대비 %)와 이름표 방향 */
const XY={"서라벌":[60.8,55,'r'],"대야성":[54,58.5,'b'],"한강 유역":[47,41.5,'r'],"평양성":[43.49,31.055,'r'],"국내성":[40.755,17.578,'r'],"요동성":[30,14.5,'r'],"안시성":[26,23.5,'l'],"사비성":[44,55.5,'l'],"웅진성":[49.8,49.5,'r'],"익산":[46.8,64,'b'],"장안":[4.232,36.23,'r'],"아스카":[80.143,69.336,'r']};
const TERR=[["당",13,60],["고구려",53,20],["백제",36,70],["신라",62.5,66.5],["왜",88,56]];
const PIMG={"계백":0,"고연수":1,"고장":2,"고혜진":3,"김승만":4,"김유신":5,"김춘추":6,"다카라":7,"무조":8,"문희":9,"보희":10,"비담":11,"사택지적":12,"성충":13,"소가노 이루카":14,"안시성주":15,"알천":16,"연정토":17,"염종":18,"은고":19,"의자왕":20,"이세적":21,"흥수":22,"김덕만":23,"연개소문":24,"이세민":25};

/* 제도와 생활의 짧은 층: 원고 문장에서 뽑은 사실만 */
const FACTS={
 "골품제와 화백회의":[["국정","화백회의에서 합의"],["으뜸 자리","상대등"],["귀족","성골, 진골, 두품"],["지방","도독"]],
 "대막리지와 귀족회의":[["국정","귀족회의에서 합의"],["으뜸 자리","대대로, 정변 뒤 대막리지"],["귀족","왕실과 유력 귀족"],["지방","욕살, 처려근지"]],
 "좌평과 지방 통치":[["국정","6좌평이 여섯 부서를 나눠 맡음"],["으뜸 자리","좌평(1품)"],["귀족","사택씨 등 대성팔족"],["지방","5방의 방령, 군·성"]],
 "무기와 전쟁 방식":[["고구려","기마 궁술, 철제 찰갑, 산성 농성"],["신라·백제","산성과 하천 길목 공방"],["당","대규모 보병·기병, 공성 병기"]],
 "외교와 사절":[["오가는 이","사신, 승려, 상인"],["갖춤","통역, 국서, 예물, 호위"],["소식","닿기까지 수개월"]],
 "복식과 신분 표지":[["신라","고유한 깃과 비단 포, 금관식"],["고구려","좁은 소매와 바지, 조우관"],["백제","자주색 포, 금꽃 관식"],["백성","삼베와 거친 직물"]],
 "일상과 이동":[["집","기와집, 초가, 온돌"],["식사","곡물, 채소, 어패류, 장류"],["거래","곡물과 옷감을 맞바꿈"],["시간","음력, 12지시"],["기록","종이, 목간, 붓과 먹"],["이동","도보, 말, 수레, 배"]]
};
const GOVN={"골품제와 화백회의":"신라","대막리지와 귀족회의":"고구려","좌평과 지방 통치":"백제"};
/* 시대 본문 네 문단이 다루는 곳 */
const ERA_TAG=["당","고구려","신라와 백제","왜"];
const NOW='642년 여름';

const short=n=>n.split(' (')[0];
const PI={},LI={};
C.people.forEach((p,i)=>{const m=p.name.match(/^(.+?) \((.+)\)$/);Object.assign(p,{i,key:short(p.name),main:m?m[1]:p.name,alt:m?m[2]:'',img:`img/p-${PIMG[short(p.name)]}.jpg`});PI[p.key]=i;});
C.places.forEach((p,i)=>{Object.assign(p,{i,img:`img/g-${i}.jpg`,one:ONE[p.nation]});LI[p.name]=i;});
C.nations.forEach((n,i)=>Object.assign(n,{i,img:`img/n-${i}.jpg`,hj:HJ[n.name],one:ONE[n.name],cap:CAP[n.name],places:C.places.filter(p=>p.nation===n.name),people:C.people.filter(p=>p.nation===n.name)}));
C.systems.forEach((s,i)=>Object.assign(s,{i,facts:FACTS[s.title]||[],nation:GOVN[s.title]||''}));

const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const fmt=s=>esc(s)
  .replace(/\*\*(.+?)\*\*/g,'<b>$1</b>')
  .replace(/\*(.+?)\*/g,'<i>$1</i>')
  .replace(/\[([^\]|]+)(?:\|([^\]]+))?\]/g,(m,t,k)=>{k=k||t;return (PI[k]!=null||LI[k]!=null)?`<a class="ln" href="#" data-go="${k}">${t}</a>`:t;})
  .replace(/([^\s(])\(([^()]+)\)/g,'$1<span class="gl">($2)</span>');
const plain=s=>s.replace(/\*\*?/g,'').replace(/\[([^\]|]+)(?:\|[^\]]+)?\]/g,'$1');
/* 첫 문장(무엇인지 말하는 문장)과 나머지 */
const split=s=>{const i=s.search(/다\.(\s|$)/);return i<0?[s,'']:[s.slice(0,i+2),s.slice(i+2).trim()];};
const paras=s=>s?s.split(/\n\n+/).map(p=>`<p>${fmt(p)}</p>`).join(''):'';
/* 첫 문장을 굵게 둔 전문 */
const leadParas=s=>{const ps=s.split(/\n\n+/),[a,b]=split(ps[0]);return `<p><span class="lead">${fmt(a)}</span>${b?' '+fmt(b):''}</p>`+ps.slice(1).map(p=>`<p>${fmt(p)}</p>`).join('');};
/* 첫 문장을 뺀 나머지(긴 층) */
const rest=s=>paras(split(s)[1]);
const refs=s=>[...s.matchAll(/\[([^\]|]+)(?:\|([^\]]+))?\]/g)].map(m=>m[2]||m[1]);
const placesIn=s=>[...new Set(refs(s).filter(k=>LI[k]!=null).map(k=>LI[k]))];

/* lucide 선 아이콘 */
const ICONS={
 down:'<path d="m6 9 6 6 6-6"/>',right:'<path d="m9 18 6-6-6-6"/>',left:'<path d="m15 18-6-6 6-6"/>',
 x:'<path d="M18 6 6 18M6 6l12 12"/>',back:'<path d="m12 19-7-7 7-7M19 12H5"/>',
 pin:'<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>',
 book:'<path d="M12 7v14"/><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/>',
 users:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
 arrow:'<path d="M5 12h14M12 5l7 7-7 7"/>'
};
document.body.insertAdjacentHTML('afterbegin',`<svg width="0" height="0" style="position:absolute" aria-hidden="true">${Object.entries(ICONS).map(([k,v])=>`<symbol id="i-${k}" viewBox="0 0 24 24">${v}</symbol>`).join('')}</svg>`);
const ico=k=>`<svg class="ico" aria-hidden="true"><use href="#i-${k}"/></svg>`;
const more=(id,label='전문 읽기')=>`<button class="more" type="button" aria-expanded="false" aria-controls="${id}"><span>${label}</span>${ico('down')}</button>`;

/* 지도: 나라 도장 핀, 마우스를 올리면 첫 문장 한 줄 */
function buildMap(host,{onPick}={}){
  host.classList.add('mapart');
  host.innerHTML=`<img src="map.jpg" width="1536" height="1024" alt="642년 동아시아 지도. 서쪽의 당, 한반도의 고구려·백제·신라, 바다 건너 왜" draggable="false">`
   +TERR.map(([n,x,y])=>`<span class="terr" data-n="${n}" style="left:${x}%;top:${y}%" aria-hidden="true"><span class="h">${HJ[n]}</span><span class="k">${n}</span></span>`).join('')
   +C.places.map((p,i)=>{const [x,y,s]=XY[p.name];return `<button class="pt ${s}" data-k="${p.one}" style="left:${x}%;top:${y}%" data-pl="${i}" data-x="${x}" data-y="${y}" aria-pressed="false" aria-label="${p.name}, ${p.nation}"><span class="d" aria-hidden="true">${p.one}</span><span class="t">${p.name}</span></button>`;}).join('')
   +`<div class="tip" role="tooltip" hidden></div>`;
  const tip=host.querySelector('.tip'), pts=[...host.querySelectorAll('.pt')], terr=[...host.querySelectorAll('.terr')];
  const show=b=>{const p=C.places[+b.dataset.pl],x=+b.dataset.x,y=+b.dataset.y;
    tip.innerHTML=`<span class="tn"><span class="seal s" data-k="${p.one}" aria-hidden="true">${p.one}</span>${p.nation}</span><b>${p.name}</b>${esc(plain(split(p.text)[0]))}`;
    tip.style.left=x+'%';tip.style.top=y+'%';
    const tx=x<18?'0':x>78?'-100%':'-50%', ty=y>45?'calc(-100% - 22px)':'22px';
    tip.style.transform=`translate(${tx},${ty})`;tip.hidden=false;};
  host.addEventListener('pointerover',e=>{const b=e.target.closest('.pt');if(b)show(b);});
  host.addEventListener('pointerout',e=>{const b=e.target.closest('.pt');if(b&&!b.contains(e.relatedTarget))tip.hidden=true;});
  host.addEventListener('focusin',e=>{const b=e.target.closest('.pt');if(b)show(b);});
  host.addEventListener('focusout',()=>tip.hidden=true);
  host.addEventListener('click',e=>{const b=e.target.closest('.pt');if(b&&onPick){tip.hidden=true;onPick(+b.dataset.pl);}});
  return {
    active(i){pts.forEach(b=>b.setAttribute('aria-pressed',+b.dataset.pl===i));},
    /* list: 강조할 거점 번호들, nat: 강조할 나라 이름 */
    focus(list,nat){const on=!!((list&&list.length)||nat);host.classList.toggle('dim',on);
      pts.forEach(b=>b.classList.toggle('on',!!(list&&list.includes(+b.dataset.pl))||(!!nat&&C.places[+b.dataset.pl].nation===nat)));
      terr.forEach(t=>t.classList.toggle('on',!!nat&&t.dataset.n===nat));},
    clear(){this.focus(null,null);}
  };
}

/* 펼치기 버튼 공통 동작 */
document.addEventListener('click',e=>{
  const b=e.target.closest('.more[aria-controls]');
  if(b){const el=document.getElementById(b.getAttribute('aria-controls'));if(!el)return;const open=b.getAttribute('aria-expanded')!=='true';b.setAttribute('aria-expanded',open);el.hidden=!open;const s=b.querySelector('span');if(s&&b.dataset.close){if(!b.dataset.open)b.dataset.open=s.textContent;s.textContent=open?b.dataset.close:b.dataset.open;}return;}
  const a=e.target.closest('a.ln[data-go]');
  if(a){e.preventDefault();window.GO&&window.GO(a.dataset.go);}
});

/* 격자에서 누른 칸이 있는 줄 바로 아래에 펼침 칸을 넣는다 */
function afterRow(grid,cell,el){
  el.remove();
  const cells=[...grid.children].filter(c=>c.matches('.cell')&&!c.hidden);
  let last=cell;for(const c of cells)if(c.offsetTop===cell.offsetTop)last=c;
  last.after(el);
}
function flash(el){if(!el)return;el.classList.remove('hit');void el.offsetWidth;el.classList.add('hit');setTimeout(()=>el.classList.remove('hit'),1700);}

window.K={C,HJ,ONE,CAP,NOW,ERA_TAG,PI,LI,esc,fmt,plain,split,paras,leadParas,rest,refs,placesIn,ico,more,buildMap,afterRow,flash,
  kind:k=>PI[k]!=null?'person':LI[k]!=null?'place':null,
  before:C.era.years.filter((y,i)=>i<C.era.years.findIndex(v=>v[0]===NOW)),
  now:C.era.years.find(v=>v[0]===NOW),
  after:C.era.years.filter((y,i)=>i>C.era.years.findIndex(v=>v[0]===NOW))};

/* 자체 점검: 짧은 층 나누기와 데이터 연결 */
console.assert(split('가다. 나다.')[0]==='가다.'&&split('가다. 나다.')[1]==='나다.','split');
console.assert(C.people.every(p=>/p-\d+\.jpg$/.test(p.img)),'인물 그림 누락');
console.assert(C.places.every(p=>XY[p.name]),'거점 좌표 누락');
console.assert(K.before.length+K.after.length+1===C.era.years.length,'연표 나누기');
})();
