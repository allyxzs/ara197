export const pagina = `<!doctype html>
<html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>ARA 197 — Inteligência Artificial Explicada</title>
<style>
*{box-sizing:border-box}body{margin:0;font-family:system-ui,sans-serif;background:radial-gradient(1000px 600px at 15% -10%,#0c2a4d,#070d18 60%);color:#eaf6ff;min-height:100vh}
.wrap{max-width:1120px;margin:0 auto;padding:28px 20px 48px}
nav{display:flex;gap:8px;flex-wrap:wrap}.pilula{border:1px solid #1e4a73;background:rgba(255,255,255,.05);color:#bcd9f5;border-radius:999px;padding:7px 14px;font-size:13px}
.pilula.ativa{background:#0284c7;color:#fff;border-color:#0284c7}
h1{font-size:clamp(30px,5vw,50px);margin:18px 0 4px}h1 span{color:#38bdf8}
.sub{color:#9db8d6;max-width:660px;line-height:1.55}
.grade{display:grid;grid-template-columns:1.1fr .9fr;gap:18px;margin-top:24px}@media(max-width:840px){.grade{grid-template-columns:1fr}}
.cartao{background:rgba(255,255,255,.045);border:1px solid rgba(56,189,248,.28);border-radius:22px;padding:22px;backdrop-filter:blur(8px)}
.rede{position:relative;height:330px;border-radius:16px;background:linear-gradient(180deg,#0a1a30,#071222);border:1px solid #164e7a;overflow:hidden}
.rede svg{width:100%;height:100%}
.no{cursor:pointer}.no circle{fill:rgba(56,189,248,.16);stroke:#38bdf8;stroke-width:2;transition:.25s}
.no.aceso circle{fill:#0284c7;filter:drop-shadow(0 0 10px #38bdf8)}
.no text{fill:#e0f2fe;font-size:12px;text-anchor:middle}
.linha-rede{stroke:rgba(56,189,248,.35);stroke-width:1.5}
.numeros{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-top:16px}
.num{background:rgba(255,255,255,.05);border-radius:16px;padding:14px;text-align:center}
.num b{font-size:30px;display:block;color:#bae6fd}.num span{color:#93a7c9;font-size:12px;text-transform:uppercase;letter-spacing:.06em}
.opcao{display:block;width:100%;text-align:left;background:rgba(255,255,255,.05);color:#eaf6ff;border:1px solid #1e4a73;border-radius:14px;padding:12px 14px;margin:8px 0;cursor:pointer;font-size:15px}
.opcao:hover{border-color:#38bdf8}.opcao.certa{border-color:#22c55e;background:rgba(34,197,94,.14)}.opcao.errada{border-color:#f87171;background:rgba(248,113,113,.14)}
.porque{color:#9db8d6;line-height:1.55;font-size:14px}
button.principal{margin-top:14px;background:linear-gradient(90deg,#0369a1,#0ea5e9);color:#fff;border:0;border-radius:999px;padding:13px 26px;font-size:16px;cursor:pointer}
.conceitos{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:14px;margin-top:18px}
.conceitos h3{margin:0 0 6px;color:#7dd3fc}.conceitos p{color:#9db8d6;font-size:14px;line-height:1.55;margin:4px 0}
label.check{display:flex;gap:10px;align-items:flex-start;margin:10px 0;color:#cfe7fa;line-height:1.45;cursor:pointer}
label.check input{margin-top:3px;accent-color:#0ea5e9;width:18px;height:18px}
.ressalva{background:rgba(56,189,248,.1);border:1px solid rgba(56,189,248,.45);border-radius:16px;padding:16px 18px;line-height:1.6;margin-top:22px}
footer{color:#6f87a8;font-size:13px;margin-top:26px;line-height:1.6}
</style></head><body><div class="wrap">
<nav><span class="pilula ativa">Conceitos</span><span class="pilula">Quiz</span><span class="pilula">Isso é IA?</span><span class="pilula">Uso responsável</span><span class="pilula">127.0.0.1:1970 · local</span></nav>
<h1>Inteligência Artificial <span>Explicada</span></h1>
<p class="sub">O que é IA, onde ela tropeça e como usar sem cair em cilada. Clique nos nós da rede: cada um acende um conceito — e nenhum deles "pensa".</p>
<div class="grade">
<section class="cartao">
<div class="rede"><svg id="rede" viewBox="0 0 560 330" aria-label="Rede neural desenhada com nós clicáveis"></svg></div>
<div class="numeros">
<div class="num"><b>8</b><span>conceitos</span></div>
<div class="num"><b id="nQuiz">–</b><span>nota do quiz</span></div>
<div class="num"><b id="nResp">–</b><span>uso responsável</span></div>
</div>
<p class="porque" id="conceitoTxt">Clique num nó para ver o conceito.</p>
</section>
<section class="cartao">
<h2 style="margin-top:0">Quiz rápido</h2>
<p class="porque" id="quizProg"></p>
<h3 id="quizPerg"></h3>
<div id="quizOps"></div>
<p class="porque" id="quizPorque"></p>
<button class="principal" id="quizBtn" style="display:none">Próxima</button>
</section>
</div>
<h2 style="margin-top:30px">Isso é IA?</h2>
<div class="conceitos" id="cenarios"></div>
<div class="grade">
<section class="cartao"><h2 style="margin-top:0">Checklist de uso responsável</h2><div id="checks"></div>
<button class="principal" id="btnResp">Calcular minha nota</button>
<p class="porque" id="respTxt"></p></section>
<section class="cartao"><h2 style="margin-top:0">Conceitos em cartões</h2><div id="listaConceitos"></div></section>
</div>
<div class="ressalva"><b>Limites da IA, sem rodeio:</b> modelos de linguagem preveem palavras, não consultam fatos — podem inventar datas, citações e fontes com total confiança (alucinação). Eles carregam vieses dos dados de treino, não entendem o que escrevem e não substituem profissional de saúde, direito ou finanças. Confira fatos importantes em fontes primárias e não cole dados pessoais ou segredos em chatbots.</div>
<footer>ARA 197 · família 1xx Fundamentos &amp; Aprendizado · local e privado, zero dependências. Ironia saudável: este agente não usa IA nenhuma — é código comum e determinístico rodando na sua máquina.</footer>
</div>
<script>
const $=id=>document.getElementById(id);
let D=null,qi=0,respostas=[];
fetch('/api/demo').then(r=>r.json()).then(d=>{D=d;montaRede();montaQuiz();montaCenarios();montaChecks();montaConceitos();});
function montaRede(){
  const camadas=[[0],[1,2,3],[4,5],[6,7]];let s='';
  const pos={};
  camadas.forEach((col,ci)=>col.forEach((idx,ni)=>{
    pos[idx]=[80+ci*135, 70+ni*(190/Math.max(1,col.length-1||1)) + (col.length===1?95:0)];
  }));
  camadas.forEach((col,ci)=>{if(ci===3)return;col.forEach(a=>camadas[ci+1].forEach(b=>{
    s+='<line class="linha-rede" x1="'+pos[a][0]+'" y1="'+pos[a][1]+'" x2="'+pos[b][0]+'" y2="'+pos[b][1]+'"/>';
  }));});
  D.conceitos.forEach((c,i)=>{
    const rot=c.termo.split(' ')[0];
    s+='<g class="no" data-i="'+i+'"><circle cx="'+pos[i][0]+'" cy="'+pos[i][1]+'" r="30"/><text x="'+pos[i][0]+'" y="'+(pos[i][1]+4)+'">'+rot+'</text></g>';
  });
  $('rede').innerHTML=s;
  document.querySelectorAll('.no').forEach(g=>g.onclick=()=>{
    document.querySelectorAll('.no').forEach(x=>x.classList.remove('aceso'));
    g.classList.add('aceso');const c=D.conceitos[+g.dataset.i];
    $('conceitoTxt').innerHTML='<b>'+c.termo+'.</b> '+c.explicacao+' <i>Ex.: '+c.exemplo+'</i>';
  });
}
function montaQuiz(){
  if(qi>=D.quiz.length){
    fetch('/api/quiz',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({respostas})})
      .then(r=>r.json()).then(r=>{
        $('nQuiz').textContent=r.nota;
        $('quizProg').textContent='Fim do quiz';
        $('quizPerg').textContent=r.acertos+' de '+r.total+' — '+r.faixa;
        $('quizOps').innerHTML='';$('quizPorque').textContent='Releia os conceitos dos nós que escaparam e tente de novo.';
        $('quizBtn').style.display='none';
      });
    return;
  }
  const q=D.quiz[qi];
  $('quizProg').textContent='Pergunta '+(qi+1)+' de '+D.quiz.length;
  $('quizPerg').textContent=q.pergunta;$('quizPorque').textContent='';$('quizBtn').style.display='none';
  $('quizOps').innerHTML=q.opcoes.map((o,i)=>'<button class="opcao" data-i="'+i+'">'+o+'</button>').join('');
  document.querySelectorAll('.opcao').forEach(b=>b.onclick=()=>{
    respostas[qi]=+b.dataset.i;
    fetch('/api/quiz',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({respostas:respostas.concat(Array(8).fill(-1)).slice(0,8)})})
      .then(r=>r.json()).then(r=>{
        const det=r.detalhe[qi];
        document.querySelectorAll('.opcao').forEach(x=>{
          if(+x.dataset.i===det.certa)x.classList.add('certa');
          else if(+x.dataset.i===respostas[qi])x.classList.add('errada');
          x.disabled=true;
        });
        $('quizPorque').textContent=det.porque;
        $('quizBtn').style.display='inline-block';
      });
  });
}
$('quizBtn').onclick=()=>{qi++;montaQuiz();};
function montaCenarios(){
  $('cenarios').innerHTML=D.cenarios.map(c=>'<article class="cartao"><h3>'+(c.ehIA?'É IA':'Não é IA')+'</h3><p><b>'+c.caso+'</b></p><p>'+c.explicacao+'</p></article>').join('');
}
function montaChecks(){
  $('checks').innerHTML=D.checklist.map((c,i)=>'<label class="check"><input type="checkbox" id="ck'+i+'"><span>'+c.item+'</span></label>').join('');
}
$('btnResp').onclick=()=>{
  const marcados=D.checklist.map((_,i)=>$('ck'+i).checked);
  fetch('/api/responsavel',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({marcados})})
    .then(r=>r.json()).then(r=>{
      $('nResp').textContent=r.nota;
      $('respTxt').innerHTML='<b>'+r.faixa+'</b> ('+r.pontos+'/'+r.max+' pontos).'+(r.faltando.length?'<br>Falta: '+r.faltando.join('; ')+'.':'');
    });
};
function montaConceitos(){
  $('listaConceitos').innerHTML=D.conceitos.map(c=>'<p class="porque"><b style="color:#7dd3fc">'+c.termo+'.</b> '+c.explicacao+'</p>').join('');
}
</script></body></html>`;
