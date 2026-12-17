// Progressive enhancement: the server remains the only authority for rules and revisions.
let saving=false;
function updateSequence(sequence){
  if(!sequence)return;
  for(const card of document.querySelectorAll('[data-sequence-code]')){
    const state=sequence[card.dataset.sequenceCode];if(!state)continue;
    const unlocked=Boolean(state.unlocked),editable=card.dataset.canEdit==='true'&&unlocked;
    card.dataset.unlocked=String(unlocked);card.classList.toggle('step-locked',!unlocked);card.classList.toggle('step-unlocked',unlocked);
    const choice=card.querySelector('[name=value]:checked')?.value;
    card.querySelector('fieldset').disabled=!editable;
    const badge=card.querySelector('[data-step-badge]');badge.className='step-summary-status '+(!unlocked?'is-locked':choice==='C'?'is-complete':choice==='NA'?'is-not-applicable':choice==='P'?'is-partial':choice==='NC'?'is-noncompliant':'is-pending');badge.textContent=!unlocked?'Bloqueado':choice==='C'?'✓ Cumplido':choice==='NA'?'No aplica':choice==='P'?'Parcial':choice==='NC'?'No cumple':'Pendiente';
    const statement=card.querySelector('.step-summary-copy')?.textContent||'';
    card.classList.toggle('step-complete',unlocked&&(choice==='C'||choice==='NA'&&/según aplicabilidad/i.test(statement)));
    const details=card.querySelector('.step-details');if(unlocked&&choice==='C')details.open=false;else if(choice)details.open=true;
    const note=card.querySelector('[data-step-lock]');if(!unlocked){const codes=(state.prerequisiteCodes||[]).join(', ');note.hidden=false;note.textContent=`Para habilitarlo, completa primero: ${codes}.`;}else{note.hidden=true;note.textContent='';}
    for(const control of card.querySelectorAll('[data-step-evidence-form] input,[data-step-evidence-form] button,[data-step-evidence-control]'))control.disabled=!editable;
  }
  refreshWorkflow();
}

function isSatisfied(card){return card.classList.contains('step-complete');}
function refreshWorkflow(){
  const panels=[...document.querySelectorAll('[data-phase-panel]')];if(!panels.length)return;
  for(const panel of panels){
    const cards=[...panel.querySelectorAll('.step-card')],done=cards.filter(isSatisfied).length,answered=cards.filter(card=>card.querySelector('[name=value]:checked')).length,total=cards.length,percent=total?Math.round(done/total*100):0;
    const count=panel.querySelector('[data-phase-count]'),bar=panel.querySelector('[data-phase-bar]'),state=panel.querySelector('[data-phase-state]');
    if(count)count.textContent=`${done}/${total} cumplidos`;if(bar)bar.style.width=`${percent}%`;if(state)state.textContent=done===total?'Completa':answered?'En curso':'Pendiente';
    const navCount=document.querySelector(`[data-phase-target="${panel.dataset.phaseCode}"] [data-nav-count]`);if(navCount)navCount.textContent=`${done}/${total}`;
  }
  const allCards=[...document.querySelectorAll('.step-card')],answered=allCards.filter(card=>card.querySelector('[name=value]:checked')).length,total=document.querySelector('[data-workflow-total]');
  if(total)total.textContent=`${answered} / ${allCards.length}`;
  const continuousCards=[...document.querySelectorAll('.continuous-phases .step-card')],continuousDone=continuousCards.filter(isSatisfied).length,continuousCount=document.querySelector('[data-continuous-count]'),continuousBar=document.querySelector('[data-continuous-bar]'),continuousPercent=continuousCards.length?Math.round(continuousDone/continuousCards.length*100):0;
  if(continuousCount)continuousCount.textContent=`${continuousDone}/${continuousCards.length} tareas cumplidas`;if(continuousBar){continuousBar.style.width=`${continuousPercent}%`;continuousBar.parentElement.setAttribute('aria-valuenow',String(continuousPercent));}
  const next=allCards.find(card=>card.dataset.lane==='primary'&&card.dataset.unlocked==='true'&&!isSatisfied(card))||allCards.find(card=>card.dataset.unlocked==='true'&&!isSatisfied(card));
  allCards.forEach(card=>card.classList.toggle('step-current',card===next));
  const nextLabel=document.querySelector('[data-next-task]');if(nextLabel)nextLabel.textContent=next?`Siguiente tarea · ${next.dataset.sequenceCode}`:'Flujo completo';
  const routeLabel=document.querySelector('[data-current-phase-label]');if(routeLabel&&next)routeLabel.textContent=next.dataset.sequenceCode;
}
function focusPhase(panel,{scroll=true}={}){
  if(!panel)return;
  document.querySelectorAll('[data-phase-panel]').forEach(other=>{if(other!==panel)other.open=false;});panel.open=true;
  document.querySelectorAll('[data-phase-link]').forEach(link=>link.classList.toggle('is-current',link.dataset.phaseTarget===panel.dataset.phaseCode));
  document.querySelector('[data-continuous-link]')?.classList.toggle('is-current',panel.dataset.lane==='continuous');
  const label=document.querySelector('[data-current-phase-label]');if(label)label.textContent=panel.dataset.phaseCode;
  const task=panel.querySelector('.step-card[data-unlocked="true"]:not(.step-complete)')||panel.querySelector('.step-card[data-unlocked="true"]');
  if(task){task.querySelector('.step-details').open=true;}
  const nextLabel=document.querySelector('[data-next-task]');if(nextLabel)nextLabel.textContent=task?`Tarea seleccionada · ${task.dataset.sequenceCode}`:`Fase seleccionada · ${panel.dataset.phaseCode}`;
  if(scroll)panel.scrollIntoView({behavior:'smooth',block:'start'});
}
function advanceWorkflow(currentCard){
  if(!isSatisfied(currentCard))return;
  currentCard.querySelector('.step-details').open=false;
  const lane=currentCard.dataset.lane;
  const candidates=[...document.querySelectorAll('.step-card[data-unlocked="true"]')].filter(card=>!isSatisfied(card));
  const next=(lane==='continuous'?candidates.find(card=>card.dataset.lane==='continuous'):null)||candidates.find(card=>card.dataset.lane==='primary')||candidates[0];
  if(!next)return;
  const panel=next.closest('[data-phase-panel]');focusPhase(panel,{scroll:false});next.querySelector('.step-details').open=true;
  next.scrollIntoView({behavior:'smooth',block:'nearest'});
}
for(const link of document.querySelectorAll('[data-phase-link]'))link.addEventListener('click',event=>{const panel=document.querySelector(`[data-phase-code="${link.dataset.phaseTarget}"]`);if(!panel)return;event.preventDefault();focusPhase(panel);});
for(const link of document.querySelectorAll('[data-continuous-link]'))link.addEventListener('click',event=>{const group=document.querySelector('#continuous-work'),panel=group?.querySelector('[data-phase-panel]');if(!panel)return;event.preventDefault();focusPhase(panel);group.scrollIntoView({behavior:'smooth',block:'start'});});
refreshWorkflow();
for(const form of document.querySelectorAll('[data-response-form]')){
  async function save(event){event?.preventDefault();const message=form.querySelector('[role=status]');if(saving){message.textContent='Espera a que termine el guardado anterior.';return;}const selected=form.querySelector('[name=value]:checked');if(selected?.value==='NA'&&!form.elements.observation.value.trim()){form.querySelector('.response-details').open=true;form.elements.observation.focus();message.textContent='Justifica por qué no aplica y guarda.';return;}if(!form.checkValidity()){form.querySelector('.response-details').open=true;if(!form.reportValidity())return;}saving=true;message.textContent='Guardando…';try{const response=await fetch(form.action,{method:'POST',headers:{Accept:'application/json','Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams(new FormData(form))});const json=await response.json();if(!response.ok)throw Error(json.error.message);for(const input of document.querySelectorAll('[name=write_version]'))input.value=json.data.writeVersion;for(const el of document.querySelectorAll('[data-overall-percent]'))el.textContent=String(json.data.result.displayPercent).replace(/(\d)\.(\d)/g,'$1,$2');for(const el of document.querySelectorAll('[data-overall-state]'))el.textContent=json.data.result.state;for(const el of document.querySelectorAll('[data-items-reviewed]'))el.textContent=`${json.data.result.counts.total-json.data.result.counts.unanswered}/${json.data.result.counts.total}`;for(const el of document.querySelectorAll('[data-items-unanswered]'))el.textContent=json.data.result.counts.unanswered;updateSequence(json.data.sequence);const reusedNote=selected?.value==='NA'&&event?.type==='change';if(reusedNote){form.querySelector('.response-details').open=true;}message.textContent=reusedNote?'Respuesta guardada. Se usó la observación existente como justificación de No aplica: revísala y ajústala si hace falta.':'Respuesta guardada.';message.dataset.error='false';const evidence=form.closest('article').querySelector('.evidence-form');if(evidence?.hidden){evidence.hidden=false;evidence.open=true;}advanceWorkflow(form.closest('.step-card'));}catch(error){message.dataset.error='true';message.textContent=error.message;}finally{saving=false;}}
  form.addEventListener('submit',save);for(const radio of form.querySelectorAll('[name=value]'))radio.addEventListener('change',save);
}
