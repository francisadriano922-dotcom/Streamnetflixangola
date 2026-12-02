var WHATSAPP="244938634792";
var Q=[
 ["Mariana C.","Luanda","Pedi de manhã, falaram comigo logo e em menos de 10 minutos já estava a ver. Super confiável!"],
 ["Eduardo M.","Benguela","Gostei de falar com uma pessoa de verdade. Preço justo e acesso entregue rápido."],
 ["Josina F.","Huambo","Já é a terceira vez que renovo com eles. Atendimento sempre excelente."],
 ["Paulo S.","Cabinda","Estava com receio, mas correu tudo bem. Recomendo a toda a gente."],
 ["Neusa A.","Malanje","Plano Standard por um preço que cabe no bolso. Voltarei a comprar."],
 ["Carlos T.","Luanda","Entrega mesmo em 5 a 10 minutos, como prometem. Nota máxima."]
];
function card(q){return '<div class="card quote"><div class="stars">★★★★★</div><p>“'+q[2]+'”</p><cite>'+q[0]+'</cite> · <small>'+q[1]+'</small></div>'}
document.getElementById("homeQuotes").innerHTML=Q.slice(0,3).map(card).join("");
document.getElementById("allQuotes").innerHTML=Q.map(card).join("");
document.getElementById("yr").textContent=new Date().getFullYear();

var pages=["inicio","servicos","teste","sobre","depoimentos","pagamento","pedido"];
function route(){
 var h=(location.hash||"").replace("#","");if(pages.indexOf(h)<0)h="inicio";
 pages.forEach(function(p){document.getElementById(p).classList.toggle("show",p===h)});
 document.querySelectorAll("nav a").forEach(function(a){a.classList.toggle("on",a.dataset.p===h&&!a.classList.contains("cta"))});
 document.getElementById("menu").classList.remove("open");
 window.scrollTo(0,0);
}
window.addEventListener("hashchange",route);route();
document.getElementById("burger").onclick=function(){document.getElementById("menu").classList.toggle("open")};

document.querySelectorAll("[data-plan]").forEach(function(b){b.onclick=function(){document.getElementById("plano").value=b.dataset.plan;location.hash="#pedido"}});

document.getElementById("f").addEventListener("submit",function(e){
 e.preventDefault();
 var v={nome:nome.value.trim(),tel:tel.value.replace(/\s/g,""),prov:prov.value,plano:plano.value,equip:equip.value},bad=false;
 function er(k,m){document.getElementById("e-"+k).textContent=m;if(m)bad=true}
 er("nome",v.nome.length<3?"Indica o teu nome completo.":"");
 er("tel",/^(\+?244)?9\d{8}$/.test(v.tel)?"":"Número inválido. Ex.: 923 456 789");
 er("prov",v.prov?"":"Seleciona a província.");
 er("plano",v.plano?"":"Seleciona um plano.");
 er("equip",v.equip?"":"Seleciona o equipamento.");
 if(bad)return;
 var t="Olá! Quero comprar uma subscrição Netflix.%0A*Nome:* "+encodeURIComponent(v.nome)+"%0A*Telefone:* "+encodeURIComponent(v.tel)+"%0A*Província:* "+encodeURIComponent(v.prov)+"%0A*Plano:* "+encodeURIComponent(v.plano)+(msg.value?"%0A*Mensagem:* "+encodeURIComponent(msg.value):"");
 order=v;renderPay();
 location.hash="#pagamento";
});
var order=null;
function esc(s){var d=document.createElement("div");d.textContent=s;return d.innerHTML}
function renderPay(){
 var s=document.getElementById("sum"),w=document.getElementById("wa"),m;
 if(order){
  s.innerHTML="<h3>Resumo do teu pedido</h3><p><b>Nome:</b> "+esc(order.nome)+"<br><b>Plano:</b> "+esc(order.plano)+"<br><b>Equipamento:</b> "+esc(order.equip)+"<br><b>Província:</b> "+esc(order.prov)+"</p><p>Escolhe um dos métodos abaixo para pagar.</p>";
  m="Olá! Segue o comprovativo de pagamento.\nNome: "+order.nome+"\nPlano: "+order.plano+"\nEquipamento: "+order.equip+"\nTelefone: "+order.tel;
 }else{
  s.innerHTML="<h3>Como pagar</h3><p>Escolhe um plano e preenche o <a href=\"#pedido\" style=\"color:var(--red);font-weight:700\">formulário de pedido</a>. Depois transferes para um dos IBANs abaixo.</p>";
  m="Olá! Segue o comprovativo de pagamento.";
 }
 w.href="https://wa.me/"+WHATSAPP+"?text="+encodeURIComponent(m);
}
renderPay();
document.querySelectorAll(".cp").forEach(function(b){b.onclick=function(){try{navigator.clipboard.writeText(b.dataset.t);b.textContent="Copiado ✓";setTimeout(function(){b.textContent=b.dataset.l||"Copiar IBAN"},1500)}catch(e){}}});
document.getElementById("ft").addEventListener("submit",function(e){
 e.preventDefault();
 var g=function(i){return document.getElementById(i)},bad=false,
 v={n:g("tn").value.trim(),t:g("tt").value.replace(/\s/g,""),p:g("tp").value,q:g("te").value};
 function er(k,m){g("e-"+k).textContent=m;if(m)bad=true}
 er("tn",v.n.length<3?"Indica o teu nome completo.":"");
 er("tt",/^(\+?244)?9\d{8}$/.test(v.t)?"":"Número inválido. Ex.: 923 456 789");
 er("tp",v.p?"":"Seleciona a província.");
 er("te",v.q?"":"Seleciona o equipamento.");
 if(bad)return;
 var m="Olá! Quero o meu teste gratuito de 30 minutos.\nNome: "+v.n+"\nTelefone: "+v.t+"\nProvíncia: "+v.p+"\nEquipamento: "+v.q;
 var u="https://wa.me/"+WHATSAPP+"?text="+encodeURIComponent(m);
 g("twa").href=u;g("tok").style.display="block";
 setTimeout(function(){window.open(u,"_blank")},900);
});
var C=[["Séries","Drama, suspense e comédia","🍿","#e50914,#4a0309"],["Animes","Aventura e ação","⚔️","#ff4b2b,#6b0610"],["Doramas","Romance e drama asiático","🌸","#c2185b,#3b0318"],["Filmes","Do clássico ao lançamento","🎬","#9b0610,#140203"],["Documentários","Histórias reais","🌍","#d84315,#3e0a05"],["Infantil","Para toda a família","🧸","#ff6f61,#7a0c18"]];
document.getElementById("cat").innerHTML=C.map(function(c){var g=c[3].split(",");return '<div class="poster" style="background:linear-gradient(160deg,'+g[0]+','+g[1]+')"><i>'+c[2]+'</i><b>'+c[0]+'</b><span>'+c[1]+'</span></div>'}).join("");
