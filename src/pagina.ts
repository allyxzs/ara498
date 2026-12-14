// Interface-objeto: parede de lambe-lambe. Papel rasgado, cola, fita,
// letras garrafais coladas tortas. Sem fontes nem CDN externos.
export const PAGINA = `<!DOCTYPE html>
<html lang="pt-BR"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>498 Tipografia — cartaz lambe-lambe</title>
<style>
*{box-sizing:border-box}
body{margin:0;color:#1a1512;font-family:'Helvetica Neue',Helvetica,Arial,sans-serif;
 background:
  repeating-linear-gradient(0deg,transparent 0 46px,rgba(0,0,0,.14) 46px 48px),
  repeating-linear-gradient(90deg,transparent 0 118px,rgba(0,0,0,.10) 118px 120px),
  linear-gradient(160deg,#8a7a63,#6f604c 55%,#594b38);}
.parede{max-width:1180px;margin:0 auto;padding:28px 18px 70px;position:relative}
.cartaz{position:relative;background:#fdf3d8;padding:30px 34px 26px;margin:0 0 26px;
 box-shadow:0 14px 28px rgba(0,0,0,.45),inset 0 0 60px rgba(160,120,40,.18);
 clip-path:polygon(0 2%,3% 0,97% 1%,100% 4%,99% 96%,96% 100%,4% 99%,0 95%);}
.cartaz.vermelho{background:#c0392b;color:#fdf3d8;transform:rotate(-1.1deg)}
.cartaz.azul{background:#21618c;color:#eaf2f8;transform:rotate(.7deg)}
.cartaz.amarelo{background:#f4d03f;transform:rotate(-.5deg)}
.cartaz.verde{background:#145a32;color:#eafaf1;transform:rotate(.9deg)}
.fita{position:absolute;width:130px;height:30px;background:rgba(240,230,190,.72);
 box-shadow:0 2px 4px rgba(0,0,0,.25);backdrop-filter:none}
.fita.e{top:-12px;left:34px;transform:rotate(-7deg)}
.fita.d{top:-12px;right:34px;transform:rotate(6deg)}
.cola{position:absolute;bottom:-16px;width:14px;height:34px;background:linear-gradient(rgba(250,244,214,.95),rgba(250,244,214,.15));
 border-radius:0 0 9px 9px}
h1{font-family:Impact,'Arial Narrow Bold','Franklin Gothic Medium',sans-serif;font-weight:400;
 font-size:clamp(64px,13vw,148px);line-height:.88;margin:6px 0 2px;letter-spacing:.01em;text-transform:uppercase}
h1 .aa{font-family:Georgia,'Times New Roman',serif;text-transform:none;font-style:italic}
.slogan{font-family:Georgia,serif;font-style:italic;font-size:clamp(17px,2.6vw,24px);margin:8px 0 4px}
.carimbo{display:inline-block;border:3px solid currentColor;padding:3px 12px;transform:rotate(-3deg);
 font-family:'Courier New',monospace;font-weight:bold;letter-spacing:.14em;text-transform:uppercase;font-size:13px}
h2{font-family:Impact,'Arial Narrow Bold',sans-serif;font-weight:400;text-transform:uppercase;
 font-size:clamp(34px,6vw,58px);line-height:.95;margin:4px 0 14px}
label{font-family:'Courier New',monospace;font-size:13px;font-weight:bold;text-transform:uppercase;letter-spacing:.06em;display:block;margin-bottom:5px}
input,select,textarea{width:100%;padding:10px;border:2px solid #1a1512;background:#fffdf4;font-size:16px;color:#1a1512;border-radius:0}
textarea{font-family:'Courier New',monospace;font-size:13px;min-height:130px}
.grade{display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:16px}
button{font-family:Impact,'Arial Narrow Bold',sans-serif;font-size:22px;letter-spacing:.05em;text-transform:uppercase;
 background:#1a1512;color:#fdf3d8;border:0;padding:12px 26px;cursor:pointer;transform:rotate(-1deg);
 box-shadow:4px 5px 0 rgba(0,0,0,.35)}
button:hover{transform:rotate(0) translateY(-2px)}
button.claro{background:#fdf3d8;color:#1a1512}
.degrau{border-top:3px solid rgba(26,21,18,.85);padding:8px 0 4px;overflow:hidden;white-space:nowrap}
.degrau .rot{font-family:'Courier New',monospace;font-size:12px;letter-spacing:.08em;text-transform:uppercase}
.degrau p{margin:2px 0}
.par{border:3px dashed rgba(255,255,255,.65);padding:14px 16px;margin:0 0 14px}
.par b{font-size:28px;display:block;line-height:1.15}
.par span{font-size:15px}
.par code{display:block;font-family:'Courier New',monospace;font-size:12px;margin-top:7px;word-break:break-all;opacity:.9}
pre{background:#1a1512;color:#f9eec9;padding:18px;overflow:auto;font-family:'Courier New',monospace;font-size:13px;line-height:1.55;
 clip-path:polygon(0 1%,99% 0,100% 98%,1% 100%)}
.erro{background:#1a1512;color:#ffb3a7;padding:12px 16px;font-family:'Courier New',monospace;display:none;margin-top:14px}
.pautas{background-image:repeating-linear-gradient(0deg,transparent 0 23px,rgba(33,97,140,.35) 23px 24px);padding:6px 4px}
.pautas p{margin:0;font-size:16px;line-height:24px;font-family:Georgia,serif}
footer{color:#f3e9cf;font-family:'Courier New',monospace;font-size:13px;text-align:center;margin-top:34px}
@media print{body{background:#fff}.parede{padding:0}button,.fita{display:none}.cartaz{box-shadow:none;clip-path:none;transform:none}}
</style></head><body>
<main class="parede">

<section class="cartaz vermelho"><div class="fita e"></div><div class="fita d"></div>
<span class="carimbo">ARA 498 · 100% local · 127.0.0.1:4980</span>
<h1><span class="aa">Aa</span> Tipo-<br>grafia</h1>
<p class="slogan">Letra grande, cola fresca: escala e ritmo sem baixar fonte nenhuma.</p>
<p>Escala tipográfica, pares de fontes <b>do sistema</b>, ritmo vertical e espécime imprimível.
Nenhum dado sai desta máquina; nenhum CDN é chamado; a parede é só sua.</p>
<div class="cola" style="left:12%"></div><div class="cola" style="left:78%;height:22px"></div>
</section>

<section class="cartaz"><div class="fita e"></div>
<h2>1 · Cole a escala</h2>
<div class="grade">
<div><label for="base">Base (px)</label><input id="base" type="number" value="16" min="8" max="32" step="1"></div>
<div><label for="razao">Razão</label><select id="razao">
<option value="1.125">1,125 · segunda maior</option>
<option value="1.2">1,2 · terça menor</option>
<option value="1.25" selected>1,25 · terça maior</option>
<option value="1.333">1,333 · quarta justa</option>
<option value="1.414">1,414 · quarta aumentada</option>
<option value="1.5">1,5 · quinta justa</option>
<option value="1.618">1,618 · razão áurea</option>
</select></div>
<div><label for="baseline">Grade (baseline px)</label><input id="baseline" type="number" value="8" min="2" max="32"></div>
<div><label for="frase">Frase do cartaz</label><input id="frase" type="text" value="Cola, papel e letra grande"></div>
</div>
<p><button id="btn-escala">Colar na parede</button>
<button id="btn-especime" class="claro" style="background:#c0392b;color:#fdf3d8">Espécime p/ imprimir</button></p>
<div class="erro" id="erro1"></div>
<div id="escala"></div>
</section>

<section class="cartaz azul"><div class="fita d"></div>
<h2>2 · Pares do sistema</h2>
<p>Oito casamentos de pilhas que já moram no seu computador. Título grita, texto conversa.</p>
<div id="pares">Carregando os cartazes…</div>
</section>

<section class="cartaz amarelo"><div class="fita e"></div>
<h2>3 · Ritmo e medida</h2>
<div class="pautas"><p>Texto corrido de 16px com linha de 24px cai certinho na pauta de 8px:
cada linha pousa no mesmo trilho, e o olho desce a página sem tropeçar na grade.</p>
<p>Espaços também são múltiplos da grade: 8, 16, 32, 64… quem respeita a pauta, cola reto.</p></div>
<div class="grade" style="margin-top:18px">
<div><label for="largura">Largura da coluna (px)</label><input id="largura" type="number" value="640" min="50" max="5000"></div>
<div><label for="fonte">Fonte do texto (px)</label><input id="fonte" type="number" value="16" min="6" max="200"></div>
</div>
<p><button id="btn-ritmo">Medir a linha</button></p>
<div class="erro" id="erro2"></div>
<pre id="ritmo">—</pre>
</section>

<section class="cartaz verde"><div class="fita d"></div>
<h2>4 · Fiscal de cartaz (analise seu CSS)</h2>
<label for="css" style="color:#eafaf1">Cole o CSS — ele não sai daqui</label>
<textarea id="css">body { font-family: Georgia, serif; font-size: 16px; line-height: 24px; }
h1 { font-family: Impact, sans-serif; font-size: 61.04px; line-height: 64px; }
.aviso { font-size: 17px; line-height: 23px; }</textarea>
<p><button id="btn-analise" class="claro">Fiscalizar</button></p>
<div class="erro" id="erro3"></div>
<pre id="analise">—</pre>
<div class="cola" style="left:30%"></div>
</section>

<footer>ARA 498 Tipografia · MIT · allyxzs · servidor só em 127.0.0.1:4980 · Ctrl+P imprime a parede</footer>
</main>
<script>
const $=id=>document.getElementById(id);
async function chamar(url,corpo){
  const r=await fetch(url,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(corpo)});
  const dados=await r.json();
  if(!r.ok) throw new Error(dados.erro||('HTTP '+r.status));
  return dados;
}
function mostrarErro(id,e){const el=$(id);el.style.display='block';el.textContent='Descolou: '+e.message;}
async function escala(){
  $('erro1').style.display='none';
  try{
    const d=await chamar('/api/escala',{base:+$('base').value,razao:+$('razao').value,baseline:+$('baseline').value});
    $('escala').innerHTML=d.degraus.slice().reverse().map(g=>
      '<div class="degrau"><span class="rot">'+g.nome+' · '+g.px+'px · '+g.rem+'rem · '+g.pt+'pt · linha '+g.linhaPx+'px</span>'+
      '<p style="font-size:'+g.px+'px;line-height:'+g.linhaPx+'px;font-family:Impact,\\'Arial Narrow Bold\\',sans-serif;text-transform:uppercase">'+
      $('frase').value.replace(/</g,'&lt;')+'</p></div>').join('');
  }catch(e){mostrarErro('erro1',e);}
}
async function pares(){
  const r=await fetch('/api/pares');const d=await r.json();
  $('pares').innerHTML=d.pares.map(p=>
    '<div class="par"><b style="font-family:'+p.titulo+'">'+p.nome+' — Aa</b>'+
    '<span style="font-family:'+p.texto+'">'+p.clima+'. Uso: '+p.uso+'. Contraste '+p.contraste+'/5.</span>'+
    '<code>título: '+p.titulo+'<br>texto: '+p.texto+'</code></div>').join('');
}
async function ritmo(){
  $('erro2').style.display='none';
  try{
    const d=await chamar('/api/ritmo',{base:+$('fonte').value,baseline:+$('baseline').value,larguraPx:+$('largura').value});
    $('ritmo').textContent=JSON.stringify(d,null,2);
  }catch(e){mostrarErro('erro2',e);}
}
async function analise(){
  $('erro3').style.display='none';
  try{
    const d=await chamar('/api/analise',{css:$('css').value,base:+$('base').value,razao:+$('razao').value,baseline:+$('baseline').value});
    $('analise').textContent='Nota '+d.nota+'/100\\n\\n'+d.achados.map(a=>'• '+a).join('\\n')+
      '\\n\\ntamanhos: '+d.tamanhosPx.join(', ')+'px\\nfamílias: '+d.familias.length;
  }catch(e){mostrarErro('erro3',e);}
}
$('btn-escala').onclick=escala;
$('btn-ritmo').onclick=ritmo;
$('btn-analise').onclick=analise;
$('btn-especime').onclick=async()=>{
  try{
    const d=await chamar('/api/especime',{par:'cartaz-de-rua',base:+$('base').value,razao:+$('razao').value,frase:$('frase').value});
    const w=window.open('','_blank');w.document.write(d.html);w.document.close();
  }catch(e){mostrarErro('erro1',e);}
};
escala();pares();ritmo();
</script></body></html>
`;
