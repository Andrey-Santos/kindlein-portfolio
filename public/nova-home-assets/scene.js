'use strict';
const root = document.querySelector('.sequence');
const stage = root.querySelector('.stage');
const buttons = Array.from(root.querySelectorAll('[data-phase]'));
const accept = document.getElementById('accept');
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
const short = matchMedia('(max-height: 570px)');
const write = (id,text) => { document.getElementById(id).textContent = text; };
const scenes = [
  ['Abriu uma vaga.','Um cliente desmarca o corte das 14h. O horário fica livre na agenda.','Horário livre','Corte · 30 min','○','Cancelamento registrado','O horário voltou para a agenda.'],
  ['A lista entra em ação.','O Booking avisa pelo WhatsApp quem está na lista de espera e oferece o horário.','Vaga oferecida','Aguardando resposta','·','WhatsApp · Lista de espera','Abriu uma vaga hoje às 14h. Você tem 30 minutos para aceitar.'],
  ['Vaga recuperada.','Outro cliente aceita pelo link. O horário das 14h volta a ficar ocupado.','Corte confirmado','Nova reserva · 30 min','✓','Reserva confirmada','O horário já aparece na agenda.']
];
const ids = ['phase-title','phase-line','slot-title','slot-sub','slot-icon','signal-title','signal-line'];
let current = 0, manualAt = null, queued = false, controlScroll = false, controlTimer;
function show(i, announce = false) {
  if (current !== i) {
    scenes[i].forEach((v,k) => write(ids[k],v));
    buttons.forEach((b,k) => b.setAttribute('aria-pressed',String(k===i)));
    root.dataset.step = String(i);
    if (i !== 1 && document.activeElement === accept) buttons[i].focus({preventScroll:true});
    accept.hidden = i !== 1;
    if (!reduce.matches) {
      root.classList.remove('beat');
      requestAnimationFrame(() => root.classList.add('beat'));
    }
    current = i;
  }
  if (announce) write('phase-status',scenes[i][0]+' '+scenes[i][1]);
}
function update() {
  queued = false;
  if(reduce.matches || short.matches || controlScroll) return;
  if (manualAt !== null) return;
  const d = root.getBoundingClientRect();
  const travel = d.height - stage.offsetHeight;
  if(travel <= 0) return;
  const progress = Math.max(0,Math.min(1,-d.top/travel));
  root.style.setProperty('--scene-progress', progress.toFixed(3));
  show(progress < .31 ? 0 : progress < .67 ? 1 : 2);
}
function tick() { if (!queued) {queued=true; requestAnimationFrame(update);} }
window.addEventListener('scroll',tick,{passive:true});
const resumeScroll = () => {manualAt = null;};
window.addEventListener('wheel',resumeScroll,{passive:true});
window.addEventListener('touchmove',resumeScroll,{passive:true});
window.addEventListener('keydown',e=>{if (['ArrowUp','ArrowDown','PageUp','PageDown','Home','End'].includes(e.key)) resumeScroll();});
window.addEventListener('resize',tick,{passive:true});
reduce.addEventListener('change',tick);
buttons.forEach((b,i)=>b.addEventListener('click',()=>{clearTimeout(controlTimer);controlScroll=false;manualAt=window.scrollY;show(i,true);}));
accept.addEventListener('click',()=>{clearTimeout(controlTimer);controlScroll=false;manualAt=window.scrollY;show(2,true);});
document.getElementById('replay').addEventListener('click',e=>{
  e.preventDefault();
  clearTimeout(controlTimer);controlScroll=true;show(0,true);
  root.scrollIntoView({behavior:reduce.matches?'instant':'smooth'});
  controlTimer=setTimeout(()=>{controlScroll=false;manualAt=window.scrollY;buttons[0].focus({preventScroll:true});},reduce.matches?0:600);
});
update();

const ticketButton = document.getElementById('ticket-demo');
const ticketScene = document.getElementById('ticket-scene');
let validated = false;
ticketButton.addEventListener('click', () => {
  validated = !validated;
  ticketScene.dataset.validated = String(validated);
  write('ticket-state',validated ? 'Entrada liberada' : 'Pronto para validar');
  ticketButton.textContent = validated ? 'Reiniciar demonstração' : 'Validar ingresso de teste';
});

const stockButton = document.getElementById('stock-demo');
let registered = false;
stockButton.addEventListener('click', () => {
  registered = !registered;
  write('stock-qty', registered ? '10' : '12');
  write('stock-note', registered ? 'Saída registrada. Restam 10 unidades.' : 'Saldo inicial: 12 unidades.');
  stockButton.textContent = registered ? 'Reiniciar demonstração' : 'Simular saída de 2 itens';
  stockButton.closest('.stock-scene').dataset.registered = String(registered);
});
