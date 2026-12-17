import {fail} from './auth.mjs';
import {fromItems} from './compliance.mjs';

const completed=item=>item?.response?.value==='C'||item?.response?.value==='NA'&&/según aplicabilidad/i.test(item.statement);

export function workflowSectionOrder(sections,normCode){
  if(normCode!=='5-1-2')return sections;
  const order=['GP.1','IS.1','GP.2','GP.3','IS.2','IS.3','IS.4','IS.5','IS.6','GP.4'];
  const rank=new Map(order.map((code,index)=>[code,index]));
  return [...sections].sort((a,b)=>(rank.get(a.code)??100)-(rank.get(b.code)??100)||a.sort_order-b.sort_order||a.id-b.id);
}

// Perfil Básico: Planning is a prerequisite for SI initiation; PM execution/control
// run alongside implementation; project closure follows software product assembly.
export function sequenceState(items,normCode,workflowMode="ordered"){
  const states={};
  if(workflowMode==='historical'||normCode!=='5-1-2'){
    for(const item of items)states[item.code]={unlocked:true,prerequisiteCodes:[]};
    return states;
  }
  const byCode=new Map(items.map(item=>[item.code,item])),prerequisites=new Map();
  const groups=new Map();
  for(const item of items){const match=/^(GP|IS)\.(\d+)\.(\d+)$/.exec(item.code);if(!match)continue;const activity=`${match[1]}.${match[2]}`;if(!groups.has(activity))groups.set(activity,[]);groups.get(activity).push(item);}
  for(const group of groups.values())group.sort((a,b)=>a.sort_order-b.sort_order||a.id-b.id);
  const groupLast=code=>groups.get(code)?.at(-1)?.code;
  for(const [activity,group] of groups){
    for(let i=0;i<group.length;i++){
      const item=group[i],before=[];
      if(activity==='GP.1'){if(i)before.push(group[i-1].code);}
      else if(activity==='IS.1'){before.push(i?group[i-1].code:groupLast('GP.1'));}
      else if(/^IS\.[2-6]$/.test(activity)){const number=Number(activity.split('.')[1]);before.push(i?group[i-1].code:groupLast(`IS.${number-1}`));}
      else if(activity==='GP.2'){before.push(groupLast('IS.1'));}
      else if(activity==='GP.3'){before.push(i?group[i-1].code:byCode.has('GP.2.1')?'GP.2.1':groupLast('IS.1'));}
      else if(activity==='GP.4'){before.push(i?group[i-1].code:groupLast('IS.6'));}
      prerequisites.set(item.code,before.filter(Boolean));
    }
  }
  const resolving=new Set();
  const resolve=code=>{
    if(states[code])return states[code];
    if(resolving.has(code))return {unlocked:false,prerequisiteCodes:prerequisites.get(code)||[]};
    resolving.add(code);const required=prerequisites.get(code)||[];
    const unlocked=required.every(prerequisite=>resolve(prerequisite).unlocked&&completed(byCode.get(prerequisite)));
    resolving.delete(code);states[code]={unlocked,prerequisiteCodes:required};return states[code];
  };
  for(const item of items)resolve(item.code);
  return states;
}

export function effectiveEvaluationItems(items,normCode,workflowMode="ordered"){const states=sequenceState(items,normCode,workflowMode);return items.map(item=>states[item.code]?.unlocked?item:{...item,response:null});}
export function evaluationResult(items,normCode,workflowMode="ordered"){return fromItems(effectiveEvaluationItems(items,normCode,workflowMode));}

export function assertStepUnlocked(e,itemId){
  if(e.norm_snapshot?.workflowMode==='historical')return;
  const item=e.items.find(candidate=>candidate.id===itemId);if(!item)throw fail(404,'NOT_FOUND','Ítem ajeno a la evaluación.');
  const state=sequenceState(e.items,e.norm_snapshot?.code,e.norm_snapshot?.workflowMode)[item.code];
  if(state&&!state.unlocked)throw fail(409,'STEP_LOCKED','Completa primero el paso anterior para habilitar esta tarea.',{prerequisites:state.prerequisiteCodes});
}
