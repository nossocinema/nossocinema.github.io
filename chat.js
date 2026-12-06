(function(){
'use strict';
const api=window.CinemaChat;if(!api)return;
const log=document.getElementById('mensagensCinema'),input=document.getElementById('textoChatCinema'),form=document.getElementById('formChatCinema');
const data=new Map();let reply=null,menu=null,typingTimer,remoteTimer,lastTyping=0,gesture=null;
const emojis=['\u2764\ufe0f','\ud83d\ude02','\ud83d\ude2e','\ud83d\ude22','\ud83d\ude0d','\ud83d\udc4d'];
const style=document.createElement('style');style.textContent=`
#chatCinema .chatExtra{font:12px system-ui;color:#bca9a9;text-align:left;flex-shrink:0;overflow-wrap:anywhere}
#chatCinema .chatExtra:empty{display:none} #chatCinema .chatExtra button,.chatActions button,.chatQuote,.chatReact{font:13px system-ui;margin:2px;padding:6px 9px;border:1px solid #555;border-radius:9px;background:#191919;color:#eee;white-space:normal}
#chatCinema .chatQuote{display:block;text-align:left;border-left:3px solid #bca17c;max-width:100%;overflow-wrap:anywhere}
#chatCinema .chatReact{display:inline-block;padding:3px 7px} #chatCinema .chatReact.mine{border-color:#bca17c}
#chatCinema .balaoMensagemCinema{touch-action:pan-y} .chatActions{position:fixed;z-index:99999;left:50%;top:50%;transform:translate(-50%,-50%);width:min(310px,90vw);padding:12px;background:#171717;border:1px solid #555;border-radius:16px;box-shadow:0 0 0 100vmax #0008;text-align:center} .chatActions button{min-height:36px} .chatActions .chatEmoji{font-size:22px;padding:5px} .chatFlash{outline:2px solid #bca17c;border-radius:8px}
`;document.head.append(style);
function node(tag,cls,text){const n=document.createElement(tag);n.className=cls;if(text!==undefined)n.textContent=text;return n;}
function button(cls,text,fn){const b=node('button',cls,text);b.type='button';b.addEventListener('click',fn);return b;}
const preview=node('div','chatExtra'),status=node('div','chatExtra'),typing=node('div','chatExtra');form.before(preview,status,typing);status.setAttribute('role','status');typing.setAttribute('aria-live','polite');
function row(id){return Array.from(log.children).find(n=>n.dataset.mensagemId===id);}
function name(id){return row(id)?.querySelector('.cabecalhoMensagemCinema strong')?.textContent||data.get(id)?.nome||'Mensagem';}
function quote(id){const m=data.get(id);return m&&!m.excluida&&m.mensagem!==undefined?name(id)+': '+m.mensagem:'Mensagem original indispon\u00edvel';}
function clearReply(){reply=null;preview.replaceChildren();}
window.CinemaChatUI=Object.freeze({resposta:()=>reply,limpar:()=>{clearReply();stopTyping();}});
function choose(id){if(!api.usuario()||!data.get(id)||data.get(id).excluida)return;reply=id;preview.replaceChildren(node('span','',quote(id).slice(0,140)),button('','\u00d7',clearReply));input.focus();}
function jump(id){const r=row(id);if(!r){notice('Mensagem original indispon\u00edvel.');return;}r.scrollIntoView({block:'nearest',behavior:'smooth'});r.classList.add('chatFlash');setTimeout(()=>r.classList.remove('chatFlash'),1200);}
let noticeTimer;function notice(t){status.textContent=t;clearTimeout(noticeTimer);noticeTimer=setTimeout(()=>status.textContent='',3500);}
function closeMenu(){menu?.remove();menu=null;}
function send(d){if(!api.enviar(d))notice('Reconecte a sala.');}
function openMenu(id){const m=data.get(id);if(!m||m.excluida)return;closeMenu();menu=node('div','chatActions');menu.setAttribute('role','dialog');menu.setAttribute('aria-label','A\u00e7\u00f5es da mensagem');for(const e of emojis)menu.append(button('chatEmoji',e,()=>{send({tipo:'reagirChat',id,emoji:e});closeMenu();}));menu.append(document.createElement('div'),button('','Responder',()=>{closeMenu();choose(id);}),button('','Copiar',async()=>{closeMenu();try{await navigator.clipboard.writeText(m.mensagem);notice('Mensagem copiada.');}catch{notice('N\u00e3o foi poss\u00edvel copiar.');}}));if(m.usuario===api.usuario())menu.append(button('','Excluir',()=>{closeMenu();if(confirm('Excluir esta mensagem para ambos?'))send({tipo:'excluirChat',id});}));menu.append(button('','Fechar',closeMenu));document.body.append(menu);}
function paint(id){const r=row(id),m=data.get(id);if(!r||!m)return;const content=r.querySelector('.conteudoMensagemCinema'),bubble=r.querySelector('.balaoMensagemCinema');if(!content||!bubble)return;
if(m.excluida){if(bubble.textContent!=='Mensagem exclu\u00edda')bubble.textContent='Mensagem exclu\u00edda';r.querySelector('.chatQuote')?.remove();r.querySelector('.chatReactions')?.remove();return;}
let q=r.querySelector('.chatQuote');if(m.respostaA){if(!q){q=button('chatQuote','',()=>jump(m.respostaA));bubble.before(q);}const t=quote(m.respostaA).slice(0,180);if(q.textContent!==t)q.textContent=t;}
let reactions=r.querySelector('.chatReactions');const values=Object.values(m.reacoes||{});const sig=JSON.stringify([m.reacoes,api.usuario()]);if(!values.length){reactions?.remove();return;}if(!reactions){reactions=node('div','chatReactions');content.append(reactions);}if(reactions.dataset.sig===sig)return;reactions.dataset.sig=sig;reactions.replaceChildren();for(const e of new Set(values)){reactions.append(button('chatReact'+(m.reacoes[api.usuario()]===e?' mine':''),e+' '+values.filter(x=>x===e).length,()=>send({tipo:'reagirChat',id,emoji:e})));}}
function repaint(){for(const id of data.keys())paint(id);}
new MutationObserver(()=>{for(const id of data.keys())if(!row(id))data.delete(id);repaint();}).observe(log,{childList:true,subtree:true});
function stopTyping(){clearTimeout(typingTimer);if(lastTyping)api.enviar({tipo:'digitando',ativo:false});lastTyping=0;}
input.addEventListener('input',()=>{if(!input.value.trim()){stopTyping();return;}if(Date.now()-lastTyping>1000){api.enviar({tipo:'digitando',ativo:true});lastTyping=Date.now();}clearTimeout(typingTimer);typingTimer=setTimeout(stopTyping,1800);});input.addEventListener('blur',stopTyping);
function cancelGesture(){if(gesture)clearTimeout(gesture.timer);gesture=null;}
log.addEventListener('pointerdown',e=>{const b=e.target.closest('.balaoMensagemCinema');if(!b)return;const id=b.closest('.mensagemCinema')?.dataset.mensagemId;if(!id)return;cancelGesture();gesture={id,x:e.clientX,y:e.clientY,timer:setTimeout(()=>{openMenu(id);cancelGesture();},500)};});
log.addEventListener('pointermove',e=>{if(!gesture)return;const dx=e.clientX-gesture.x,dy=e.clientY-gesture.y;if(Math.abs(dy)>15){cancelGesture();return;}if(Math.abs(dx)>12)clearTimeout(gesture.timer);if(Math.abs(dx)>55){const id=gesture.id;cancelGesture();choose(id);}});for(const e of ['pointerup','pointercancel','pointerleave'])log.addEventListener(e,cancelGesture);log.addEventListener('contextmenu',e=>{const b=e.target.closest('.balaoMensagemCinema');if(b){e.preventDefault();openMenu(b.closest('.mensagemCinema').dataset.mensagemId);}});
window.addEventListener('cinema:chat',e=>{const d=e.detail;switch(d.tipo){case 'chat':data.set(d.id,d);requestAnimationFrame(repaint);break;case 'chatEstado':{const ids=new Set(d.mensagens.map(m=>m.id));for(const [id,m] of data){if(!ids.has(id)){row(id)?.remove();data.delete(id);}}for(const m of d.mensagens){if(data.has(m.id)){Object.assign(data.get(m.id),m);if(m.excluida)delete data.get(m.id).mensagem;}}repaint();break;}case 'chatExcluido':if(data.has(d.id)){const m=data.get(d.id);m.excluida=true;delete m.mensagem;if(reply===d.id)clearReply();repaint();}break;case 'chatReacoes':if(data.has(d.id)){data.get(d.id).reacoes=d.reacoes;paint(d.id);}break;case 'digitando':if(d.usuario!==api.usuario()){clearTimeout(remoteTimer);typing.textContent=d.ativo?'Digitando...':'';if(d.ativo)remoteTimer=setTimeout(()=>typing.textContent='',3500);}break;case 'erroChat':notice(d.mensagem);break;case 'sair':data.clear();clearReply();closeMenu();stopTyping();typing.textContent='';status.textContent='';break;case 'desconectado':closeMenu();stopTyping();typing.textContent='';break;case 'conectado':api.enviar({tipo:'obterEstadoChat'});repaint();break;}});
})();
