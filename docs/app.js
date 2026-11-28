
(function(){
var mb=document.querySelector('.menu-btn');if(mb){mb.addEventListener('click',function(){var h=mb.closest('header'),a=h.classList.toggle('aberto');mb.setAttribute('aria-expanded',a);mb.setAttribute('aria-label',a?'Fechar menu':'Abrir menu')})}
var fs=document.querySelectorAll('.colorir');
if('IntersectionObserver' in window&&fs.length){var o=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting&&matchMedia('(hover:none)').matches)e.target.classList.add('ativo')})},{threshold:.6});fs.forEach(function(f){o.observe(f);f.addEventListener('click',function(){f.classList.toggle('ativo')})})}
document.querySelectorAll('.yt').forEach(function(b){b.addEventListener('click',function(){
var f=document.createElement('iframe');f.src='https://www.youtube-nocookie.com/embed/'+b.dataset.id+'?autoplay=1&rel=0';
f.title=b.getAttribute('aria-label');f.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';f.allowFullscreen=true;
var d=document.createElement('div');d.className='yt';d.appendChild(f);b.replaceWith(d)})});
document.querySelectorAll('.ver-letra').forEach(function(b){b.addEventListener('click',function(){var d=document.getElementById(b.dataset.dlg);if(d&&d.showModal){d.showModal();d.scrollTop=0}})});
document.querySelectorAll('dialog.letra').forEach(function(d){d.querySelector('.fechar').addEventListener('click',function(){d.close()});d.addEventListener('click',function(e){if(e.target===d)d.close()})});
var sh=document.getElementById('show');
if(sh&&window.SHOW){var F=SHOW.fotos,M=SHOW.musicas,som=document.getElementById('som'),sl=sh.querySelectorAll('.slide'),fi=0,mi=0,cam=0,timer=null,toca=false,trava=null;
var mostra=function(k){fi=(k+F.length)%F.length;var a=sl[cam],b=sl[1-cam],f=F[fi],im=b.querySelector('img');
im.onload=function(){a.classList.remove('on');b.classList.add('on');cam=1-cam};im.src=f.src;
b.querySelector('figcaption').innerHTML=f.s?'<a href="r-'+f.s+'.html">'+esc(f.t)+'</a>':esc(f.t);
(new Image()).src=F[(fi+1)%F.length].src};
var relogio=function(){clearInterval(timer);if(toca)timer=setInterval(function(){mostra(fi+1)},7000)};
var lt=document.getElementById('show-letra'),ltBt=sh.querySelector('[data-acao=letra]'),mexeu=0;
var poeLetra=function(){lt.querySelector('.lt-topo b').textContent=M[mi].t;lt.querySelector('.estrofes').innerHTML=M[mi].l||'<p class="sem">Letra ainda não disponível.</p>';lt.scrollTop=0};
var comLetra=function(on){sh.classList.toggle('com-letra',on);ltBt.setAttribute('aria-pressed',on);try{localStorage.setItem('zelinda-letra',on?'1':'0')}catch(e){}};
var musica=function(k){mi=(k+M.length)%M.length;som.src=M[mi].src;document.getElementById('show-musica').textContent=M[mi].t;sh.querySelector('.disco').src=M[mi].capa;poeLetra();if(toca)som.play().catch(function(){})};
poeLetra();try{if(localStorage.getItem('zelinda-letra')==='1')comLetra(true)}catch(e){}
/* sem sincronia com a musica: a letra so desce devagar conforme a musica avanca (para quando a pessoa rola com a mao) */
['wheel','touchstart','keydown'].forEach(function(ev){lt.addEventListener(ev,function(){mexeu=Date.now()},{passive:true})});
som.addEventListener('timeupdate',function(){if(!sh.classList.contains('com-letra')||!som.duration||Date.now()-mexeu<10000)return;
var max=lt.scrollHeight-lt.clientHeight,p=Math.min(1,Math.max(0,(som.currentTime-15)/(som.duration-45)));if(max>0)lt.scrollTop=Math.round(p*max)});
var tocar=function(){toca=true;sh.classList.add('tocando','iniciado');if(!som.src)musica(mi);som.play().catch(function(){});relogio();
sh.querySelector('[data-acao=play]').setAttribute('aria-label','Pausar');if(navigator.wakeLock)navigator.wakeLock.request('screen').then(function(l){trava=l}).catch(function(){})};
var pausar=function(){toca=false;sh.classList.remove('tocando');som.pause();relogio();sh.querySelector('[data-acao=play]').setAttribute('aria-label','Tocar');if(trava){trava.release();trava=null}};
som.addEventListener('ended',function(){musica(mi+1)});
sh.querySelector('.comecar').addEventListener('click',tocar);
sh.querySelectorAll('.barra button').forEach(function(b){b.addEventListener('click',function(){var a=b.dataset.acao;
if(a==='play')toca?pausar():tocar();else if(a==='ant')musica(mi-1);else if(a==='prox')musica(mi+1);
else if(a==='letra')comLetra(!sh.classList.contains('com-letra'));
else if(a==='tela'){if(document.fullscreenElement)document.exitFullscreen();else if(sh.requestFullscreen)sh.requestFullscreen()}})});
if(!sh.requestFullscreen)sh.querySelector('[data-acao=tela]').hidden=true;
document.addEventListener('keydown',function(e){if(e.target.tagName==='INPUT')return;if(e.key==='ArrowRight'){mostra(fi+1);relogio()}else if(e.key==='ArrowLeft'){mostra(fi-1);relogio()}});
document.addEventListener('visibilitychange',function(){if(toca&&!trava&&document.visibilityState==='visible'&&navigator.wakeLock)navigator.wakeLock.request('screen').then(function(l){trava=l}).catch(function(){})})}
var jg=document.getElementById('jogo');
if(jg&&window.JOGO){var J=JOGO,tab=document.getElementById('tabuleiro'),fim=document.getElementById('fim'),achou=document.getElementById('achou'),n=8,abertas=[],espera=false,pares=0,jogadas=0,achadas=[];
var VERSO='<svg viewBox="0 0 32 30" aria-hidden="true"><path d="M16 28.5C4 20.5 1.5 14 1.5 9.8 1.5 5.4 4.8 2.5 8.6 2.5c3 0 5.6 1.7 7.4 4.6 1.8-2.9 4.4-4.6 7.4-4.6 3.8 0 7.1 2.9 7.1 7.3 0 4.2-2.5 10.7-14.5 18.7z" fill="#fff"/></svg>';
var embaralha=function(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a};
var liga=function(c){return c.s?'<a href="r-'+c.s+'.html">'+esc(c.t)+'</a>':esc(c.t)};
var placar=function(){document.getElementById('j-pares').textContent=pares;document.getElementById('j-total').textContent=n;document.getElementById('j-jogadas').textContent=jogadas;document.getElementById('j-jl').textContent=jogadas===1?'jogada':'jogadas'};
var guarda=function(k,v){try{if(v===undefined)return+localStorage.getItem(k)||0;localStorage.setItem(k,v)}catch(e){return 0}};
var novo=function(){var ks=embaralha(J.map(function(c,k){return k})).slice(0,n),deck=embaralha(ks.concat(ks));
abertas=[];espera=false;pares=0;jogadas=0;achadas=[];tab.className='tabuleiro n'+n;jg.classList.toggle('largo',n>8);fim.hidden=true;achou.innerHTML='';
tab.innerHTML=deck.map(function(k){return'<button type="button" class="carta" data-k="'+k+'" aria-label="Carta virada"><span class="gira"><span class="face verso">'+VERSO+'</span><span class="face frente"><img src="'+J[k].src+'" alt=""></span></span></button>'}).join('');placar()};
var acabou=function(){var k='zelinda-memoria-'+n,rec=guarda(k),bateu=!rec||jogadas<rec;if(bateu)guarda(k,jogadas);
var visto={},hist=achadas.filter(function(c){if(!c.s||visto[c.s])return false;return visto[c.s]=true});
fim.innerHTML='<h2 class="script">Parabéns!</h2><p>Você encontrou os '+n+' pares em <b>'+jogadas+'</b> jogadas.'+(bateu?(rec?' <b>Novo recorde!</b>':''):' Seu recorde neste nível: '+rec+' jogadas.')+'</p>'
+(hist.length?'<p class="leg">As histórias destes desenhos:</p><ul class="fim-hist">'+hist.map(function(c){return'<li>'+liga(c)+'</li>'}).join('')+'</ul>':'')
+'<p><button type="button" class="botao">Jogar de novo</button></p>';
fim.hidden=false;achou.innerHTML='';fim.querySelector('button').onclick=function(){novo();jg.scrollIntoView({behavior:'smooth',block:'start'})};fim.scrollIntoView({behavior:'smooth',block:'center'})};
tab.addEventListener('click',function(e){var b=e.target.closest('.carta');if(!b||espera||b.classList.contains('virada'))return;
var c=J[b.dataset.k];b.classList.add('virada');b.setAttribute('aria-label',c.t);abertas.push(b);if(abertas.length<2)return;
var a=abertas[0];abertas=[];jogadas++;
if(a.dataset.k===b.dataset.k){pares++;a.classList.add('par');b.classList.add('par');a.disabled=b.disabled=true;achadas.push(c);
achou.innerHTML='<span class="coracao">♥</span>Par encontrado: '+liga(c);placar();if(pares===n)setTimeout(acabou,800)}
else{espera=true;placar();setTimeout(function(){[a,b].forEach(function(x){x.classList.remove('virada');x.setAttribute('aria-label','Carta virada')});espera=false},1100)}});
jg.querySelectorAll('.niveis button').forEach(function(b){b.addEventListener('click',function(){n=+b.dataset.n;jg.querySelectorAll('.niveis button').forEach(function(x){x.classList.toggle('on',x===b)});novo()})});
novo()}
var bi=document.querySelector('form.busca[action] input');
if(bi){var bf=bi.form,box=document.createElement('ul'),sel=-1,opts=[],pedido=false;
box.className='sugest';box.id='sugest';box.setAttribute('role','listbox');box.hidden=true;bi.parentNode.appendChild(box);
bi.setAttribute('role','combobox');bi.setAttribute('aria-autocomplete','list');bi.setAttribute('aria-controls','sugest');bi.setAttribute('aria-expanded','false');
var carregar=function(){if(window.INDICE||pedido)return;pedido=true;var s=document.createElement('script');s.src='indice.js';s.onload=sugerir;document.head.appendChild(s)};
var fechar=function(){box.hidden=true;sel=-1;bi.setAttribute('aria-expanded','false');bi.removeAttribute('aria-activedescendant')};
var marcar=function(){opts.forEach(function(a,k){a.parentNode.classList.toggle('on',k===sel);a.parentNode.setAttribute('aria-selected',k===sel)});
if(sel>-1){bi.setAttribute('aria-activedescendant',opts[sel].parentNode.id);opts[sel].scrollIntoView({block:'nearest'})}else bi.removeAttribute('aria-activedescendant')};
var sugerir=function(){var v=bi.value.trim(),t=norm(v);if(!t||!window.INDICE){fechar();return}
var r=window.INDICE.map(function(i){var a=norm(i.t),p=a.indexOf(t),n=p===0?0:p>-1?1:norm(i.f.join(' ')).indexOf(t)>-1?2:norm(i.x).indexOf(t)>-1?3:-1;return{i:i,n:n}}).filter(function(o){return o.n>-1});
r.sort(function(a,b){return a.n-b.n});
box.innerHTML=r.length?r.slice(0,8).map(function(o,k){var i=o.i;return'<li id="sg'+k+'" role="option"><a href="r-'+i.s+'.html"><span class="sg-tipo">'+(i.k==='receita'?'Receita':'Memória')+'</span>'+esc(i.t)+(i.f.length?' <small>♥ '+esc(i.f.join(', '))+'</small>':'')+'</a></li>'}).join('')
+'<li id="sgt" class="sg-todos" role="option"><a href="receitas.html?q='+encodeURIComponent(v)+'">Ver '+(r.length===1?'o resultado':'todos os '+r.length+' resultados')+' →</a></li>'
:'<li class="sg-vazio">Nada encontrado para “'+esc(v)+'”</li>';
opts=[].slice.call(box.querySelectorAll('a'));sel=-1;marcar();box.hidden=false;bi.setAttribute('aria-expanded','true')};
bi.addEventListener('input',function(){carregar();sugerir()});
bi.addEventListener('focus',function(){carregar();if(bi.value.trim())sugerir()});
bi.addEventListener('keydown',function(e){if(e.key==='Escape'){fechar();return}
if(box.hidden||!opts.length)return;
if(e.key==='ArrowDown'){e.preventDefault();sel=sel+1<opts.length?sel+1:0;marcar()}
else if(e.key==='ArrowUp'){e.preventDefault();sel=sel>0?sel-1:opts.length-1;marcar()}
else if(e.key==='Enter'&&sel>-1){e.preventDefault();location.href=opts[sel].href}});
document.addEventListener('click',function(e){if(!bf.contains(e.target))fechar()})}
var L=document.getElementById('lista');if(!L||!window.INDICE)return;
var q=document.getElementById('q'),cont=document.getElementById('cont'),tipo='';
var p=new URLSearchParams(location.search);q.value=p.get('q')||'';tipo=p.get('t')||'';
function norm(s){return s.normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase()}
function esc(s){return s.replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function render(){var t=norm(q.value.trim()),r=window.INDICE.filter(function(i){return(!tipo||i.k===tipo)&&(!t||norm(i.t+' '+i.f.join(' ')+' '+i.x).indexOf(t)>-1)});
L.innerHTML=r.map(function(i){return'<li><a href="r-'+i.s+'.html">'+esc(i.t)+'</a>'+(i.f.length?' <small>♥ '+esc(i.f.join(', '))+'</small>':'')+'</li>'}).join('');
cont.textContent=r.length+' resultado'+(r.length===1?'':'s');
document.querySelectorAll('.filtros button').forEach(function(b){b.classList.toggle('on',b.dataset.t===tipo)})}
q.addEventListener('input',render);document.querySelectorAll('.filtros button').forEach(function(b){b.addEventListener('click',function(){tipo=b.dataset.t;render()})});render();
})();
