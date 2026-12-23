const S=[["comecar","Começar"],["historia","História"],["baralhos","Baralhos"],["manual","Manual"],["cartas","Cartas"],["leituras","Tiragens"],["combina","Combinações"],["cheat","Cheat sheet"],["astro","Astrologia"],["cabala","Cabala"],["arcano","Arcano pessoal"],["sortear","Sortear"],["diario","Diário"],["quiz","Quiz"],["glossario","Glossário"]];
const nav=document.getElementById("nav");
S.forEach(([id,l])=>{const b=document.createElement("button");b.textContent=l;b.dataset.id=id;b.onclick=()=>go(id);nav.appendChild(b)});
const burger=document.getElementById("burger"),scrim=document.getElementById("scrim");
const mq=matchMedia("(max-width:820px)");mq.addEventListener("change",()=>setM(false));
function setM(o){nav.classList.toggle("open",o);scrim.classList.toggle("open",o);nav.inert=mq.matches&&!o;["header","main","footer"].forEach(t=>document.querySelector(t).inert=mq.matches&&o);burger.setAttribute("aria-expanded",o);burger.setAttribute("aria-label",o?"Fechar menu":"Abrir menu");if(o){const c=nav.querySelector('[aria-current="true"]')||nav.querySelector("button");c&&c.focus()}}
function closeM(){setM(false)}
burger.onclick=()=>setM(!nav.classList.contains("open"));scrim.onclick=closeM;
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&nav.classList.contains("open")){closeM();burger.focus()}});
setM(false);
function go(id,skip){if(!S.some(s=>s[0]===id))id="comecar";document.getElementById("cur").textContent=S.find(s=>s[0]===id)[1];closeM();
document.querySelectorAll("section").forEach(s=>s.classList.toggle("on",s.id===id));
nav.querySelectorAll("button").forEach(b=>b.setAttribute("aria-current",b.dataset.id===id));
if(!skip){try{if(location.hash.slice(1)!==id){try{history.pushState(null,"","#"+id)}catch(e){}}}catch(e){}}
document.title=(id==="comecar"?"":S.find(s=>s[0]===id)[1]+" · ")+"Manual de Tarot · DEVA ARCHIVE";
const ab=nav.querySelector('[aria-current="true"]');if(ab&&!mq.matches)ab.scrollIntoView({inline:"center",block:"nearest"});
window.scrollTo(0,0);
if(!skip){const h=document.querySelector("section.on>h2");if(h){h.tabIndex=-1;h.focus({preventScroll:true})}}}
window.addEventListener("hashchange",()=>go(location.hash.slice(1),true));

const dp=n=>{const x=DP[n];if(!x)return"";const l=["Simbolismo","No amor","No trabalho","Espiritualidade","Conselho"],gi=M.findIndex(m=>m[1]===n);return x.split("|").map((t,i)=>`<p><b>${l[i]}:</b> ${t}</p>`+(i===0&&GM[gi]?`<p><b>Significado geral:</b> ${GM[gi]}</p>`:"")+(i===4&&AV[gi]?`<p><b>Aviso:</b> ${AV[gi]}</p><p class="gz"><b>Tradução Gen Z:</b> ${GZ[gi]}</p>`:"")).join("")};
let TEMA="all",TOMF="all";

function tomOf(t,i){if(t==="M")return TOMM.s.includes(i)?"s":TOMM.n.includes(i)?"n":"t";const o=TOMN[(i/14)|0],k=i%14;return o.n&&o.n.includes(k)?"n":o.s&&o.s.includes(k)?"s":o.t&&o.t.includes(k)?"t":o.d}
const badge=(t,i)=>{const x=tomOf(t,i);return `<span class="tom tom-${x}">${TL[x]}</span>`};
function temaBox(t,i){if(TEMA==="all")return"";let x="";
if(t==="M"){const f=(DP[M[i][1]]||"").split("|");x={Amor:f[1],Trabalho:f[2],Dinheiro:DM[i][0],"Saúde":DM[i][1]}[TEMA]}
else{const su=(i/14)|0,f=((MX[su]||[])[i%14]||"").split("|"),g=GM[22+i];x={Amor:f[1],Trabalho:f[2],Dinheiro:su===3?f[2]:"Em "+NAI[su]+" ("+DOMD[su]+"), leia assim: "+g,"Saúde":NAI[su]+" ("+DOMS[su]+"): "+g}[TEMA]}
return x?`<div class="tema"><b>${TEMA}:</b> ${x}<br>${badge(t,i)} <span class="muted">Invertida: tende a mais cautela.</span></div>`:""}
const sem=s=>s.normalize("NFD").replace(/\p{M}/gu,""),casa=(txt,f)=>{const t=f.trim().toLowerCase();txt=txt.toLowerCase();return !t||(sem(t)===t?sem(txt):txt).includes(t)},NADA=g=>`<p class="muted">Nenhum Arcano ${g} encontrado com essa busca ou filtro.</p>`;
function redraw(){const v=document.getElementById("q").value;drawMajors(v);drawMinors(v)}

const corrM=i=>{const c=CM[i];return `<p class="muted"><b>Correspondências populares:</b> cor ${c[0]}; cristal ${c[1]}; erva ${c[2]}; ${c[3]}; arquétipo junguiano: ${c[4]}.</p>`};
const corrN=k=>{const c=CSU[(k/14)|0];return `<p class="muted"><b>Correspondências populares:</b> cor ${c[0]}; cristais ${c[1]}; ervas ${c[2]}; ${LUA10[k%14]}; função psicológica (Jung): ${c[3]}.</p>`};
const mj=document.getElementById("majors");
function drawMajors(f){mj.innerHTML="";let c=0;
M.forEach(m=>{if(!casa(m[1]+" "+m[2]+" "+m[3],f))return;if(TOMF!=="all"&&tomOf("M",M.indexOf(m))!==TOMF)return;c++;
const d=document.createElement("details");
d.innerHTML=`<summary><span class="n">${m[0]}</span>${m[1]} ${badge("M",M.indexOf(m))}</summary><div>${temaBox("M",M.indexOf(m))}<div class="cimg" data-t="M" data-i="${M.indexOf(m)}"></div><p><span class="up">Em pé:</span> ${m[2]}.</p><p><span class="rv">Invertida:</span> ${m[3]}.</p><p class="muted">Correspondência astrológica: ${m[4]}</p>${corrM(M.indexOf(m))}${dp(m[1])}</div>`;mj.appendChild(d)});
if(!c)mj.innerHTML=NADA("Maior")}
drawMajors("");
let qt;document.getElementById("q").oninput=e=>{clearTimeout(qt);const v=e.target.value;qt=setTimeout(()=>{drawMajors(v);drawMinors(v)},120)};

document.getElementById("minors").innerHTML=NA.map(n=>`<details><summary>${n[0]}</summary><div><p>${n[1]}</p><p class="muted">${n[2]}</p></div></details>`).join("")+
`<details><summary>Significado dos números e da corte</summary><div>${N.map(n=>`<p><b>${n[0]}:</b> ${n[1]}</p>`).join("")}</div></details>`;

const sp=document.getElementById("sp"),box=document.getElementById("spbox");
SP.forEach((s,i)=>sp.add(new Option(`${s[0]} (${s[1]} carta${s[1]>1?"s":""})`,i)));

function spInfo(i){const d=SPD[i];return d?`<p><b>Quando usar:</b> ${d[0]}</p><p><b>Como ler:</b> ${d[1]}</p>`:""}
function spPos(i){const L=[[[0,0]],[[0,0],[1,0],[2,0]],[[0,0],[1,0],[2,0]],[[1,0],[0,1],[2,1],[0,2],[2,2]],[[0,1],[2,1],[1,1],[1,0],[1,2]],[[1,1],[1,1,90],[1,2],[0,1],[1,0],[2,1],[3.2,3],[3.2,2],[3.2,1],[3.2,0]],[[0,0],[.5,1],[1,2],[2,3],[3,2],[3.5,1],[4,0]],null,[[0,0],[1,0],[2,0]],[[1,0],[0,1.2],[2,1.2]],[[0,0],[1,0],[0,1],[1,1]],[[0,0],[1,0],[2,0],[3,0],[4,0]],[[1.1,0],[2.2,.9],[1.8,2.2],[.4,2.2],[0,.9]],[[0,2],[1,2],[2,2],[.5,1],[1.5,1],[1,0]],[[1,0],[2,.75],[2,1.9],[1,2.6],[0,1.9],[0,.75],[1,1.3]],[[1,0],[2,.8],[0,.8],[2,1.9],[0,1.9],[1,1.4],[2,3],[0,3],[1,2.8],[1,4.2]],"c12",[[0,0],[0,1],[0,2],[2,0],[2,1],[2,2],[1,3.1]],[[1,1],[0,1],[2,1],[1,0],[1,2]],[[0,0],[1,0],[2,0]],[[0,2],[1,1],[2,.3],[3,0],[4,.3],[5,1],[6,2]],[[0,0],[1,0],[2,0],[0,1],[1,1],[2,1]],[[1,0],[2,1],[1,2],[0,1],[1,1]],[[1,0],[0,1],[2,1],[0,2],[2,2],[1,3]]];
let P=L[i];const ct=P===null;if(ct||P==="c12"){P=[];for(let k=0;k<12;k++){const a=(k*30-90)*Math.PI/180;P.push([1.9+1.9*Math.cos(a),1.35+1.35*Math.sin(a)])}if(ct)P.push([1.9,1.35])}
return P}
function spSVG(i){const P=spPos(i);
const W=Math.max(...P.map(p=>p[0]))*74+68,H=Math.max(...P.map(p=>p[1]))*104+98;
return `<svg class="viz" viewBox="0 0 ${W} ${H}" data-mw="${Math.min(W*1.4,440)|0}" role="img" aria-label="Formação da tiragem">`+P.map((p,k)=>{const x=p[0]*74+4,y=p[1]*104+4,r=p[2]?` transform="rotate(${p[2]} ${x+30} ${y+45})"`:"",c=i==5&&k==0;return `<g><rect class="sc" x="${x}" y="${y}" width="60" height="90" rx="3"${r}/><text class="sn${c?" mini":""}" x="${x+30}" y="${c?y+12:y+51}" text-anchor="middle">${k+1}</text></g>`}).join("")+"</svg>"}
function drawSp(){const s=SP[sp.value];
box.innerHTML=`<h3>${s[0]}</h3><p>${s[3]}</p>${spInfo(+sp.value)}${spSVG(+sp.value)}<div class="spread">${s[2].map(p=>`<div class="pos"><b>${p[0]}</b>${p[1]}</div>`).join("")}</div>`;larg(box)}
sp.onchange=drawSp;drawSp();

document.getElementById("gl").innerHTML=G.map(g=>`<div class="card"><b>${g[0]}</b><br>${g[1]}</div>`).join("");

const AS=(i,j)=>j==0?"Elemento "+EL[i]:j<10?"Decanato: "+DEC[i][j-1]:"Corte: "+["Terra","Ar","Água","Fogo"][j-10]+" de "+EL[i];
const MN=[];SU.forEach((s,i)=>MD[i].split(";").forEach((e,j)=>{const[u,r]=e.split("|");MN.push({n:R[j]+" de "+s,u,r,a:AS(i,j),s:i,k:j})}));
document.getElementById("dec").innerHTML=DEC[0].map((_,k)=>`<tr><td>${k+2}</td>${DEC.map(d=>`<td>${d[k]}</td>`).join("")}</tr>`).join("");
document.getElementById("astm").innerHTML=M.map(m=>`<tr><td>${m[0]} ${m[1]}</td><td>${m[4]}</td></tr>`).join("");
document.getElementById("cmaj").innerHTML=M.map(m=>`<span class="chip"><b>${m[0]}</b> ${m[1]}: ${m[2].split(",")[0].toLowerCase()}</span>`).join("");

document.getElementById("cab22").innerHTML=M.map((m,i)=>`<tr><td>${m[0]} ${m[1]}</td><td>${HL[i][0]} ${HL[i][1]}</td><td>${HL[i][2]}</td></tr>`).join("");
(function(){
const P=[[160,40],[250,115],[70,115],[250,235],[70,235],[160,290],[250,400],[70,400],[160,450],[160,520]];
const SF=[["Kether","Coroa","Ás"],["Chokmah","Sabedoria","2"],["Binah","Entendimento","3"],["Chesed","Misericórdia","4"],["Geburah","Rigor","5"],["Tiphareth","Beleza","6"],["Netzach","Vitória","7"],["Hod","Esplendor","8"],["Yesod","Alicerce","9"],["Malkuth","Reino","10"]];
const E=[[0,1],[0,2],[0,5],[1,2],[1,5],[1,3],[2,5],[2,4],[3,4],[3,5],[3,6],[4,5],[4,7],[5,6],[5,8],[5,7],[6,7],[6,8],[6,9],[7,8],[7,9],[8,9]];
let h="";
E.forEach(e=>h+=`<line class="te" x1="${P[e[0]][0]}" y1="${P[e[0]][1]}" x2="${P[e[1]][0]}" y2="${P[e[1]][1]}"/>`);
E.forEach((e,i)=>{const x=(P[e[0]][0]+P[e[1]][0])/2,y=(P[e[0]][1]+P[e[1]][1])/2;h+=`<g data-p="${i}" tabindex="0" role="button" aria-label="Caminho ${11+i}"><circle class="tp" cx="${x}" cy="${y}" r="11"/><text x="${x}" y="${y+4.5}" text-anchor="middle" font-size="13">${HL[i][0]}</text></g>`});
P.forEach((p,i)=>h+=`<g data-s="${i}" tabindex="0" role="button" aria-label="${SF[i][0]}"><circle class="tn" cx="${p[0]}" cy="${p[1]}" r="24"/><text x="${p[0]}" y="${p[1]+3.5}" text-anchor="middle" font-size="9.5" font-weight="700">${SF[i][0]}</text></g>`);
const t=document.getElementById("tree");t.innerHTML=h;
t.onkeydown=ev=>{if(ev.key=="Enter"||ev.key==" "){ev.preventDefault();t.onclick(ev)}};
t.onclick=ev=>{const g=ev.target.closest("[data-s],[data-p]");if(!g)return;t.querySelectorAll(".on").forEach(x=>x.classList.remove("on"));g.classList.add("on");const f=document.getElementById("tinfo");
if(g.dataset.s!==undefined){const s=SF[g.dataset.s];f.textContent=s[0]+" ("+s[1]+"): corresponde ao "+s[2]+" dos Menores."}else{const i=+g.dataset.p;f.textContent="Caminho "+(11+i)+": "+HL[i][1]+" ("+HL[i][2]+") · "+M[i][0]+" "+M[i][1]+" · "+M[i][4]}};
})();
(function(){
const SG=["Áries","Touro","Gêmeos","Câncer","Leão","Virgem","Libra","Escorpião","Sagitário","Capricórnio","Aquário","Peixes"],GL=["♈","♉","♊","♋","♌","♍","♎","♏","♐","♑","♒","♓"],MI=[4,5,6,7,8,9,11,13,14,15,17,18],CL=["wf","wt","wa","ww"],EN=["Fogo","Terra","Ar","Água"];
const DS={};DEC.forEach((d,i)=>d.forEach((s,k)=>{const q=s.split(" em ");(DS[q[1]]=DS[q[1]]||[]).push((k+2)+" de "+SU[i]+" ("+q[0]+")")}));
const pt=(r,a)=>[160+r*Math.cos(a*Math.PI/180),160+r*Math.sin(a*Math.PI/180)];
let h="";
SG.forEach((n,i)=>{const a0=-90+i*30,a1=a0+30,o0=pt(150,a0),o1=pt(150,a1),i0=pt(62,a0),i1=pt(62,a1),g=pt(128,a0+15),m=pt(96,a0+15);
h+=`<g data-g="${i}" tabindex="0" role="button" aria-label="${SG[i]}"><path class="${CL[i%4]}" d="M${i0}L${o0}A150 150 0 0 1 ${o1}L${i1}A62 62 0 0 0 ${i0}Z"/><text x="${g[0]}" y="${g[1]+7}" text-anchor="middle" font-size="20">${GL[i]}\uFE0E</text><text x="${m[0]}" y="${m[1]+4}" text-anchor="middle" font-size="11" font-weight="700">${M[MI[i]][0].split(" / ")[0]}</text></g>`});
h+=`<text x="160" y="158" text-anchor="middle" font-size="13" font-weight="700">Zodíaco</text><text x="160" y="174" text-anchor="middle" font-size="9">Maiores e decanatos</text>`;
const w=document.getElementById("wheel");w.innerHTML=h;
w.onkeydown=ev=>{if(ev.key=="Enter"||ev.key==" "){ev.preventDefault();w.onclick(ev)}};
w.onclick=ev=>{const g=ev.target.closest("[data-g]");if(!g)return;w.querySelectorAll(".on").forEach(x=>x.classList.remove("on"));g.querySelector("path").classList.add("on");const i=+g.dataset.g,m=M[MI[i]];
document.getElementById("winfo").textContent=SG[i]+" ("+EN[i%4]+"): "+m[0]+" "+m[1]+". Decanatos: "+DS[SG[i]].join("; ")+"."};
})();
const DECK=M.map(m=>({n:m[1],u:m[2],r:m[3]})).concat(MN);

const mxp=c=>{const x=(MX[c.s]||[])[c.k];if(!x)return"";const l=["Simbolismo","No amor","No trabalho","Conselho"];return x.split("|").map((t,i)=>`<p><b>${l[i]}:</b> ${t}</p>`+(i===0&&GM[22+MN.indexOf(c)]?`<p><b>Significado geral:</b> ${GM[22+MN.indexOf(c)]}</p>`:"")+(i===3&&AV[22+MN.indexOf(c)]?`<p><b>Aviso:</b> ${AV[22+MN.indexOf(c)]}</p><p class="gz"><b>Tradução Gen Z:</b> ${GZ[22+MN.indexOf(c)]}</p>`:"")).join("")};
const mc=document.getElementById("minorcards");
function drawMinors(f){mc.innerHTML=MN.filter(c=>casa(c.n+" "+c.u+" "+c.r,f)&&(TOMF==="all"||tomOf("m",MN.indexOf(c))===TOMF)).map(c=>`<details><summary>${c.n} ${badge("m",MN.indexOf(c))}</summary><div>${temaBox("m",MN.indexOf(c))}<div class="cimg" data-t="m" data-i="${MN.indexOf(c)}"></div><p><span class="up">Em pé:</span> ${c.u}.</p><p><span class="rv">Invertida:</span> ${c.r}.</p>${mxp(c)}<p class="muted">Astrologia: ${c.a}</p>${corrN(MN.indexOf(c))}</div></details>`).join("")||NADA("Menor")}
drawMinors("");
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a},esc=s=>s.replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
let last=[],lastSp=0,rev=new Set();
const ssel=document.getElementById("ss");SP.forEach((t,i)=>ssel.add(new Option(t[0]+" ("+t[1]+")",i)));
function sortear(){const i=+ssel.value,P=spPos(i),inv=document.getElementById("inv").checked;
last=shuf(DECK).slice(0,P.length).map(c=>({...c,inv:inv&&Math.random()<.35}));lastSp=i;rev=new Set();drawS()}
function flip(k){rev.add(k);drawS()}
function revelar(){last.forEach((_,k)=>rev.add(k));drawS()}
document.getElementById("sd").onchange=()=>{if(last.length)drawS()};
function drawS(){const i=lastSp,t=SP[i],P=spPos(i),dk=document.getElementById("sd").value,lab=k=>t[2].length===P.length?t[2][k][1]:(k<12?"Mês "+(k+1):"Tema do ano");
const W=Math.max(...P.map(p=>p[0]))*74+68,H=Math.max(...P.map(p=>p[1]))*104+98;
let h=`<svg class="viz" viewBox="0 0 ${W} ${H}" data-mw="${Math.min(W*1.5,460)|0}" role="group" aria-label="Cartas sorteadas">`;
P.forEach((p,k)=>{const c=last[k],x=p[0]*74+4,y=p[1]*104+4,r=rev.has(k),di=DECK.findIndex(d=>d.n===c.n),src=r?imgSrc(di<22?"M":"m",di<22?di:di-22,dk):backSrc(dk),rot=(p[2]||0)+(r&&c.inv?180:0);
h+=`<g class="pt" data-act="flip" data-arg="${k}" tabindex="0" role="button" aria-label="Carta ${k+1}${r?": "+c.n:""}"><g transform="rotate(${rot} ${x+30} ${y+45})"><rect class="sc" x="${x}" y="${y}" width="60" height="90" rx="3"/><text class="sn" x="${x+30}" y="${y+51}" text-anchor="middle">${k+1}</text><image href="${src}" x="${x}" y="${y}" width="60" height="90" preserveAspectRatio="xMidYMid slice"/></g></g>`});
h+="</svg>";
h+=last.map((c,k)=>rev.has(k)?`<div class="card"><h3>${lab(k)}: ${c.n}${c.inv?" (invertida)":""}</h3><p>${c.inv?c.r:c.u}.</p></div>`:`<div class="card"><h3>${lab(k)}</h3><p class="muted">Toque na carta ${k+1} para virar.</p></div>`).join("");
h+='<p><button class="btn ghost" data-act="toDiary">Enviar ao diário</button></p>';
const dr=document.getElementById("drout");dr.innerHTML=h;larg(dr)}
function larg(el){el.querySelectorAll("svg[data-mw]").forEach(v=>{v.style.maxWidth=v.dataset.mw+"px"})}
function toDiary(){document.getElementById("dc").value=last.map(c=>c.n+(c.inv?" (inv.)":"")).join(", ");document.getElementById("dq").value=SP[lastSp][0];go("diario")}
const K="tarot-diario";
function ld(){let s=null;try{s=localStorage.getItem(K);const a=JSON.parse(s||"[]");if(Array.isArray(a))return a.filter(e=>e&&typeof e==="object").map(e=>Object.fromEntries(["d","q","c","g","t"].map(x=>[x,String(e[x]||"")])))}catch(e){}
if(s)try{localStorage.setItem(K+"-corrompido",s)}catch(e){}return[]}
function sv(a){try{localStorage.setItem(K,JSON.stringify(a));dmsg("");return true}catch(e){dmsg("Não foi possível gravar neste navegador: o armazenamento está cheio ou bloqueado. Nada foi alterado. Copie seu texto antes de fechar a página.");return false}}
function dmsg(t){document.querySelectorAll(".dmsg").forEach(x=>x.textContent=t)}
function drawD(){const a=ld(),q=document.getElementById("dsq").value;
const f=a.map((e,i)=>({e,i})).filter(({e})=>casa([e.q,e.c,e.t,e.g].join(" "),q));
document.getElementById("dlist").innerHTML=f.length?f.map(({e,i})=>`<div class="card"><b>${esc(e.d||"")}</b> <span class="muted">${esc(e.q||"")}</span><p><b>${esc(e.c||"")}</b></p><p class="pw">${esc(e.t||"")}</p>${e.g?e.g.split(",").filter(t=>t.trim()).map(t=>`<span class="chip">${esc(t.trim())}</span>`).join(""):""}<p><button class="btn ghost" data-act="delD" data-arg="${i}">Excluir</button></p></div>`).join(""):'<p class="muted">Nenhuma leitura encontrada.</p>';
const c=Object.create(null);a.forEach(e=>(e.c||"").split(",").forEach(n=>{n=n.replace(/\((inv\.|invertida)\)/,"").trim();if(n)c[n]=(c[n]||0)+1}));
const top=Object.entries(c).sort((x,y)=>y[1]-x[1]).slice(0,5);
document.getElementById("dst").innerHTML=a.length?"<b>"+a.length+(a.length===1?" leitura":" leituras")+"</b>"+(top.length?" · Mais frequentes: "+top.map(([n,v])=>esc(n)+" ("+v+")").join(", "):""):"";}
function saveD(){const g=i=>document.getElementById(i);if(!g("dc").value.trim()&&!g("dt").value.trim()){dmsg("Preencha as cartas ou as notas para salvar.");return}const a=ld();a.unshift({d:new Date().toLocaleDateString("pt-BR"),q:g("dq").value,c:g("dc").value,g:g("dg").value,t:g("dt").value});if(!sv(a))return;["dq","dc","dg","dt"].forEach(i=>g(i).value="");drawD()}
function delD(i){const a=ld(),e=a[i];if(!e||!confirm("Excluir a leitura de "+(e.d||"data desconhecida")+(e.q?" ("+e.q+")":"")+"? Essa ação não pode ser desfeita."))return;a.splice(i,1);if(sv(a))drawD()}
function expD(){const b=document.getElementById("dbk");b.value=JSON.stringify(ld(),null,1);b.select()}
function impD(){const b=document.getElementById("dbk");try{const n=JSON.parse(b.value);if(!Array.isArray(n))throw 0;const a=ld(),k=e=>JSON.stringify(["d","q","c","g","t"].map(x=>String(e[x]||""))),ex=new Set(a.map(k));const add=n.filter(e=>{if(!e||typeof e!=="object"||ex.has(k(e)))return false;ex.add(k(e));return true}).map(e=>({d:String(e.d||""),q:String(e.q||""),c:String(e.c||""),g:String(e.g||""),t:String(e.t||"")}));if(!sv(add.concat(a)))return;b.value="";drawD();dmsg("Leituras importadas: "+add.length+".")}catch(e){dmsg("Backup inválido: cole o texto exportado, completo.")}}
let qi=0,qs=0,qq=[];
function opts(pool,key,n,a){const o=[a];let g=0;while(o.length<n&&g++<500){const v=key(pool[Math.random()*pool.length|0]);if(!o.includes(v))o.push(v)}return shuf(o)}
function startQ(){const t=document.getElementById("qt").value,d=+document.getElementById("qd").value,n=[3,4,6][d-1],mj=DECK.slice(0,22);
const pool=t==="maiores"||t==="astro"||t==="cabala"?mj:t==="menores"?MN:NS.includes(t)?MN.filter(c=>NS[c.s]===t):DECK;
qq=shuf(pool).slice(0,10).map(c=>{const di=DECK.indexOf(c);
if(t==="astro"){const a=M[di][4];return{t:"Qual correspondência astrológica de <b>"+c.n+"</b>?",o:opts(mj,x=>M[DECK.indexOf(x)][4],n,a),a}}
if(t==="cabala"){const a=HL[di][1];return{t:"Qual letra hebraica corresponde a <b>"+c.n+"</b>?",o:opts(mj,x=>HL[DECK.indexOf(x)][1],n,a),a}}
if(t==="imagem"){const dk=d>1&&Math.random()<.5?"m":"w",src=imgSrc(di<22?"M":"m",di<22?di:di-22,dk);return{t:'<img class="qimg" src="'+src+'" alt="Carta a identificar" ><br>Qual é esta carta?',o:opts(pool,x=>x.n,n,c.n),a:c.n}}
const k=Math.random()<[0,.4,.5][d-1]?"r":"u";return{t:c.n+(k==="r"?" invertida":" em pé")+" indica:",o:opts(d===3?pool:DECK,x=>x[k],n,c[k]),a:c[k]}});
qi=qs=0;showQ()}
function showQ(){const b=document.getElementById("qz");if(!qq.length)return;
if(qi>=qq.length){b.innerHTML=`<h3>Resultado: ${qs} de ${qq.length}</h3><p>${qs>=8?"Excelente! Você já domina boa parte das cartas.":qs>=5?"Bom caminho. Revise as cartas que errou no dicionário.":"Continue estudando o dicionário e tente de novo."}</p><button class="btn" data-act="startQ">Jogar de novo</button>`;const hr=b.querySelector("h3");hr.tabIndex=-1;hr.focus({preventScroll:true});return}
const q=qq[qi];b.innerHTML=`<p class="muted">Pergunta ${qi+1} de ${qq.length}</p><h3>${q.t}</h3>`+q.o.map((o,i)=>`<button class="opt" data-i="${i}">${o}</button>`).join("")+'<div id="fb"></div>';
b.querySelectorAll("img.qimg").forEach(im=>{const falha=()=>{const p=document.createElement("p");p.className="muted";p.textContent="Imagem indisponível.";im.replaceWith(p)};im.addEventListener("error",falha);if(im.complete&&im.naturalWidth===0)falha()});
const hq=b.querySelector("h3");hq.tabIndex=-1;hq.focus({preventScroll:true});
b.querySelectorAll(".opt").forEach(x=>x.onclick=()=>{const ok=q.o[x.dataset.i]===q.a;if(ok)qs++;b.querySelectorAll(".opt").forEach(y=>{y.disabled=true;if(q.o[y.dataset.i]===q.a)y.classList.add("ok")});if(!ok)x.classList.add("no");document.getElementById("fb").innerHTML='<p class="fbk" role="status"><b>'+(ok?"Correto.":"Incorreto.")+"</b>"+(ok?"":" Resposta: "+esc(q.a)+".")+'</p><button class="btn" id="nx">'+(qi===qq.length-1?"Ver resultado":"Próxima")+"</button>";const nx=document.getElementById("nx");nx.onclick=()=>{qi++;showQ()};nx.focus()})}
const GA={"Ar":"△","Mercúrio":"☿","Lua":"☽","Vênus":"♀","Áries":"♈","Touro":"♉","Gêmeos":"♊","Câncer":"♋","Leão":"♌","Virgem":"♍","Júpiter":"♃","Libra":"♎","Netuno":"♆","Escorpião":"♏","Sagitário":"♐","Capricórnio":"♑","Marte":"♂","Aquário":"♒","Peixes":"♓","Sol":"☉","Plutão":"♇","Saturno":"♄"};
const FR='<rect class="cf" x="2" y="2" width="116" height="186" rx="4"/><rect class="cl" x="7" y="7" width="106" height="176" rx="2"/>';
const SYM=["M0,-12V14M0,-6L-5,-10M0,0L5,-4M0,6L-5,2","M-7,-6H7C7,5 3,9 0,9S-7,5 -7,-6ZM0,9V14M-5,14H5","M0,-13L3.5,5L0,9L-3.5,5ZM-7,5H7M0,9V15","M0,-6L3.5,4.9L-5.7,-1.9H5.7L-3.5,4.9ZM-8.5,0A8.5 8.5 0 1 0 8.5,0A8.5 8.5 0 1 0 -8.5,0"];
const PIPS=[[[60,95]],[[60,60],[60,130]],[[60,50],[60,95],[60,140]],[[40,60],[80,60],[40,130],[80,130]],[[40,60],[80,60],[60,95],[40,130],[80,130]],[[40,55],[80,55],[40,95],[80,95],[40,135],[80,135]],[[40,55],[80,55],[60,75],[40,95],[80,95],[40,135],[80,135]],[[40,55],[80,55],[60,75],[40,95],[80,95],[60,115],[40,135],[80,135]],[[40,48],[80,48],[40,78],[80,78],[60,95],[40,112],[80,112],[40,142],[80,142]],[[40,48],[80,48],[60,63],[40,78],[80,78],[40,112],[80,112],[60,127],[40,142],[80,142]]];
const cs=i=>{const m=M[i];return `<svg viewBox="0 0 120 190" role="img" aria-label="${m[1]}">${FR}<text class="cg" x="60" y="27" text-anchor="middle" font-size="14">${m[0].split(" / ")[0]}</text><circle class="rg" cx="60" cy="88" r="38"/><circle class="rd" cx="60" cy="88" r="32"/><text class="cw hb" x="60" y="103" text-anchor="middle" font-size="40">${HL[i][0]}</text><text class="cb sy" x="60" y="146" text-anchor="middle" font-size="18">${GA[m[4]]||""}\uFE0E</text><text class="cw" x="60" y="174" text-anchor="middle" font-size="8">${m[1].toUpperCase()}</text></svg>`};
const cm=k=>{const c=MN[k],s=c.s,j=c.k;let b="";
if(j<10)PIPS[j].forEach(p=>b+=`<g class="s${s}" transform="translate(${p[0]} ${p[1]}) scale(${j?(j>6?.8:1):2.6})"><path d="${SYM[s]}"/></g>`);
else b=`<text class="cg sy" x="60" y="108" text-anchor="middle" font-size="58">${"♙♘♕♔"[j-10]}\uFE0E</text><g class="s${s}" transform="translate(60 142) scale(1.5)"><path d="${SYM[s]}"/></g>`;
return `<svg viewBox="0 0 120 190" role="img" aria-label="${c.n}">${FR}<text class="cg" x="60" y="27" text-anchor="middle" font-size="13">${j<10?(j?j+1:"ÁS"):""}</text>${b}<text class="cw" x="60" y="178" text-anchor="middle" font-size="7.5">${c.n.toUpperCase()}</text></svg>`};
const IMG="img/waite/",NS=["paus","copas","espadas","ouros"];
const WI={};/*WI*/
const WM={};/*WM*/
const WB={};/*WB*/
const imgKey=(t,i)=>t==="M"?String(i).padStart(2,"0"):NS[MN[i].s]+"-"+String(MN[i].k+1).padStart(2,"0");
const imgSrc=(t,i,dk)=>{const k=imgKey(t,i);return dk==="m"?(WM[k]||"img/marselha/"+k+".jpg"):(WI[k]||IMG+k+".jpg")};
const backSrc=dk=>dk==="m"?(WB.m||"img/marselha/verso.jpg"):(WB.w||"img/waite/verso.jpg");
function fillImg(x,t,i){const mj=t==="M",nome=mj?M[i][1]:MN[i].n;
x.innerHTML="<figure>"+(mj?cs(i):cm(i))+"<figcaption>Símbolos</figcaption></figure>";
[["w","Waite",3],["m","Marselha",2]].forEach(([dk,cap,o])=>{const im=new Image();im.decoding="async";im.alt=nome+" ("+cap+")";
im.onload=()=>{const f=document.createElement("figure"),c=document.createElement("figcaption");c.textContent=cap;f.style.order=o;if(dk==="w")f.className="dest";f.appendChild(im);f.appendChild(c);x.appendChild(f)};im.src=imgSrc(t,i,dk)})}
document.addEventListener("toggle",e=>{const d=e.target;if(d.tagName!=="DETAILS"||!d.open)return;const x=d.querySelector(".cimg");if(!x||x.firstChild)return;const mj=x.dataset.t==="M",i=+x.dataset.i;fillImg(x,x.dataset.t,i)},true);
function redArc(n){const c=[n];while(n>22){n=[...String(n)].reduce((a,d)=>a+ +d,0);c.push(n)}return c}
function arcBlock(titulo,digs,ctx){const soma=digs.reduce((a,d)=>a+ +d,0),c=redArc(soma),n=c[c.length-1],i=n===22?0:n,m=M[i];
const passos=digs.join("+")+" = "+soma+(c.length>1?" → "+c.slice(1).map((v,k)=>[...String(c[k])].join("+")+" = "+v).join(" → "):"");
return `<div class="card"><h3>${titulo}: ${m[0].split(" / ")[0]} ${m[1]}</h3><div class="cimg" data-i="${i}"></div><p class="muted">${ctx}<br>${passos}${n===22?" (22 = O Louco)":""}</p><p><span class="up">Em pé:</span> ${m[2]}.</p><p><span class="rv">Sombra:</span> ${m[3]}.</p>${dp(m[1])}</div>`}
function arcN(digs){const soma=digs.reduce((a,d)=>a+ +d,0),c=redArc(soma),n=c[c.length-1];return{n,i:n===22?0:n,soma,c,digs}}
function arcPassos(r){return r.digs.join("+")+" = "+r.soma+(r.c.length>1?" → "+r.c.slice(1).map((v,k)=>[...String(r.c[k])].join("+")+" = "+v).join(" → "):"")}
function arcSum(a,b){const c=redArc(a+b),n=c[c.length-1];return{n,i:n===22?0:n,txt:a+" + "+b+" = "+(a+b)+(c.length>1?" → "+c.slice(1).map((v,k)=>[...String(c[k])].join("+")+" = "+v).join(" → "):"")}}
function arcMini(titulo,r,txt,extra){const m=M[r.i];return `<div class="card"><h3>${titulo}: ${m[0].split(" / ")[0]} ${m[1]}</h3><p class="muted">${txt}</p><p><span class="up">Em pé:</span> ${m[2]}.</p>${extra||""}</div>`}
function calcArc(){const g=i=>document.getElementById(i).value,v=g("an"),y=g("ay"),mo=+g("am"),b=g("ab"),o=document.getElementById("arout"),ok=/^\d{4}-\d{2}-\d{2}$/;
if(!ok.test(v)||!/^\d{4}$/.test(y)){o.innerHTML='<p class="muted">Informe a data de nascimento e um ano com 4 dígitos.</p>';return}
const [a,m,d]=v.split("-"),dt=d+"/"+m+"/"+a,pes=arcN([...(d+m+a)]),ano=arcN([...(d+m+y)]),alma=arcN([...(d+m)]),per=arcN([...String(+d)]);
let h=arcBlock("Arcano pessoal",[...(d+m+a)],"Nascimento "+dt)+arcBlock("Arcano do ano "+y,[...(d+m+y)],"Dia e mês "+d+"/"+m+" + ano "+y);
const mes=arcSum(ano.n,mo);
h+=arcMini("Arcano da alma",alma,"Dia + mês: "+arcPassos(alma))+arcMini("Arcano da personalidade",per,"Só o dia: "+arcPassos(per))+arcMini("Arcano do mês ("+mo+"/"+y+")",mes,"Arcano do ano + mês: "+mes.txt);
h+='<div class="card"><h3>Ciclo de 9 anos</h3><div class="tw"><table><thead><tr><th>Ano</th><th>Arcano</th><th>Tema</th></tr></thead><tbody>';
for(let k=0;k<9;k++){const r=arcN([...(d+m+(+y+k))]),mm=M[r.i];h+="<tr><td>"+(+y+k)+"</td><td>"+mm[0].split(" / ")[0]+" "+mm[1]+"</td><td>"+mm[2].split(",")[0]+"</td></tr>"}
h+="</tbody></table></div></div>";
if(ok.test(b)){const [a2,m2,d2]=b.split("-"),p2=arcN([...(d2+m2+a2)]),c=arcSum(pes.n,p2.n),mc=M[c.i],love=s=>((DP[M[s.i][1]]||"").split("|")[1]||"");
h+=arcMini("Pessoa 2: arcano pessoal",p2,"Nascimento "+d2+"/"+m2+"/"+a2+": "+arcPassos(p2))+arcMini("Arcano do casal",c,"Arcano pessoal 1 + 2: "+c.txt,"<p><b>No amor:</b> "+love(c)+"</p><p class=\"muted\">Você é "+M[pes.i][1]+" e a outra pessoa é "+M[p2.i][1]+". A combinação forma "+mc[1]+": o tema que a relação convida a viver.</p>")}
o.innerHTML=h;
o.querySelectorAll(".cimg").forEach(x=>fillImg(x,"M",+x.dataset.i))}
const EL4=["Fogo","Água","Ar","Terra"];

function elOf(c){const di=DECK.indexOf(c);if(di>=22)return EL4[(MN.indexOf(c)/14)|0];const a=M[di][4],f=["Áries","Leão","Sagitário"],w=["Câncer","Escorpião","Peixes"],r=["Gêmeos","Libra","Aquário"],t=["Touro","Virgem","Capricórnio"];return f.includes(a)?"Fogo":w.includes(a)?"Água":r.includes(a)?"Ar":t.includes(a)?"Terra":a==="Ar"?"Ar":di===12?"Água":di===20?"Fogo":""}
function relEl(a,b){if(!a||!b)return"";if(a===b)return"Os dois são de "+a+": o tema se intensifica e fala a mesma língua.";const q=new Set([a,b]);return(q.has("Ar")&&q.has("Fogo"))||(q.has("Água")&&q.has("Terra"))?a+" e "+b+" se reforçam: a energia flui e uma carta alimenta a outra.":a+" e "+b+" se desafiam: há tensão, e é nela que está o trabalho a fazer."}
const kwd=c=>(c.inv?c.r:c.u).split(",")[0].trim().toLowerCase(),cons=c=>{const di=DECK.indexOf(c);return di<22?((DP[c.n]||"").split("|")[4]||""):(((MX[(MN.indexOf(c)/14)|0]||[])[MN.indexOf(c)%14]||"").split("|")[3]||"")};
function cbFig(c,di){const mj=di<22,k=mj?di:di-22;return `<figure><div class="${c.inv?"rot":""}">${mj?cs(di):cm(k)}</div><figcaption>${c.n}${c.inv?" (inv.)":""}</figcaption></figure>`}
function combinar(){const g=id=>document.getElementById(id),i=+g("cb1").value,j=+g("cb2").value,o=g("cbout");if(i===j){o.innerHTML='<p class="muted">Escolha duas cartas diferentes.</p>';return}
const A={...DECK[i],inv:g("ci1").checked},B={...DECK[j],inv:g("ci2").checked},ma=i<22,mb=j<22,t=[],ea=elOf(DECK[i]),eb=elOf(DECK[j]);
const cl=CL.find(x=>(x[0]===i&&x[1]===j)||(x[0]===j&&x[1]===i));if(cl&&!A.inv&&!B.inv)t.push("<p><b>Combinação clássica:</b> "+cl[2]+"</p>");
t.push("<p><b>Cenário:</b> "+kwd(A)+" ("+A.n+(A.inv?", invertida":"")+") encontra "+kwd(B)+" ("+B.n+(B.inv?", invertida":"")+").</p>");
let papel="";
if(ma&&mb)papel="Dois Arcanos Maiores: o assunto é maior que o dia a dia, um tema de vida.";
else if(ma!==mb){const mm=ma?A:B,nn=ma?B:A,si=(MN.indexOf(DECK[ma?j:i])/14)|0;papel="O Maior ("+mm.n+") dá o tema; o Menor ("+nn.n+") mostra como ele aparece na prática, na área de "+SMN[si]+"."}
else{const a=MN.indexOf(DECK[i]),b=MN.indexOf(DECK[j]),sa=(a/14)|0,sb=(b/14)|0,ka=a%14,kb=b%14;
if(sa===sb)papel="Mesmo naipe: a área de "+SMN[sa]+" ganha força.";else papel=SPR[[Math.min(sa,sb),Math.max(sa,sb)].join("-")];
if(ka===kb&&ka<10)papel+=" Números iguais reforçam o tema "+NT[ka]+".";else if(ka<10&&kb<10)papel+=" Fases diferentes: "+NT[ka]+" e "+NT[kb]+".";else if(ka>=10||kb>=10)papel+=" Há figura da corte: uma pessoa ou atitude está envolvida."}
t.push("<p><b>Papel das cartas:</b> "+papel+"</p>");
const re=relEl(ea,eb);if(re)t.push("<p><b>Elementos:</b> "+re+"</p>");
[A,B].forEach(c=>{if(c.inv)t.push("<p><b>"+c.n+" invertida:</b> "+c.r+".</p>")});
t.push("<p><b>Conselhos lado a lado:</b><br>"+A.n+": "+cons(DECK[i])+"<br>"+B.n+": "+cons(DECK[j])+"</p>");
o.innerHTML='<div class="card"><div class="pair">'+cbFig(A,i)+cbFig(B,j)+"</div>"+t.join("")+'<p class="muted">Leitura montada automaticamente a partir dos significados do app. Use como ponto de partida.</p></div>'}
function parAleatorio(){const a=shuf(DECK).slice(0,2);document.getElementById("cb1").value=DECK.indexOf(a[0]);document.getElementById("cb2").value=DECK.indexOf(a[1]);combinar()}
[["cb1"],["cb2"]].forEach(([id])=>{let h='<optgroup label="Arcanos Maiores">';DECK.forEach((c,k)=>{if(k===22)h+='</optgroup><optgroup label="Paus">';else if(k>22&&(k-22)%14===0)h+='</optgroup><optgroup label="'+["Paus","Copas","Espadas","Ouros"][(k-22)/14]+'">';h+='<option value="'+k+'">'+c.n+"</option>"});document.getElementById(id).innerHTML=h+"</optgroup>"});
document.getElementById("cb2").value=1;
document.getElementById("ay").value=new Date().getFullYear();document.getElementById("am").value=new Date().getMonth()+1;
drawD();
window.addEventListener("storage",e=>{if(e.key===K||e.key===null)drawD()});
document.querySelectorAll("section>h2").forEach(h=>h.insertAdjacentHTML("afterend",'<div class="astronomical-divider" aria-hidden="true">✦ . * . ⟡ . * . ✦</div>'));
// Ações dos botões e campos: a política de segurança não aceita onclick="..." no HTML, então um ouvinte central cuida de tudo.
const ACT={pular:(a,t,e)=>{e.preventDefault();document.getElementById("conteudo").focus()},sortear:()=>sortear(),revelar:()=>revelar(),saveD:()=>saveD(),expD:()=>expD(),impD:()=>impD(),calcArc:()=>calcArc(),combinar:()=>combinar(),parAleatorio:()=>parAleatorio(),startQ:()=>startQ(),toDiary:()=>toDiary(),flip:a=>flip(+a),delD:a=>delD(+a)};
document.addEventListener("click",e=>{const t=e.target.closest("[data-act]");if(t&&ACT[t.dataset.act])ACT[t.dataset.act](t.dataset.arg,t,e)});
document.addEventListener("keydown",e=>{const t=e.target.closest('g[role="button"][data-act]');if(!t||(e.key!=="Enter"&&e.key!==" "))return;e.preventDefault();if(e.repeat)return;const k=+t.dataset.arg;ACT[t.dataset.act](t.dataset.arg,t,e);const g=document.querySelectorAll('#drout g[role="button"]')[k];if(g)g.focus()});
document.addEventListener("change",e=>{const t=e.target.closest("[data-chg]");if(!t)return;if(t.dataset.chg==="tema")TEMA=t.value;else TOMF=t.value;redraw()});
document.addEventListener("input",e=>{const t=e.target.closest("[data-inp]");if(t&&t.dataset.inp==="drawD")drawD()});
go(location.hash.slice(1),true);
