import {fail} from './auth.mjs';
export const RULE_VERSION='iso-guia-29110-v2-sequential';
// Compare integer ratios before rounding: academic states never depend on presentation.
export function calculate({total,C=0,P=0,NC=0,NA=0,fulfilledWithoutEvidence=0}){
  const values=[total,C,P,NC,NA,fulfilledWithoutEvidence];if(values.some(v=>!Number.isSafeInteger(v)||v<0)||C+P+NC+NA>total||fulfilledWithoutEvidence>C)throw fail(400,'INVALID_COUNTS','Conteos incompatibles.');
  const answered=C+P+NC+NA,applicable=total-NA,scoreTwice=2*C+P;
  let percent=applicable?50*scoreTwice/applicable:null,state;
  if(total===0)state='Sin ítems';else if(!answered)state='No iniciado';else if(!applicable)state='No aplica';else if(5*scoreTwice<4*applicable)state='En inicio';else if(5*scoreTwice<8*applicable)state='En progreso';else if(scoreTwice<2*applicable)state='Casi conforme';else state=fulfilledWithoutEvidence?'Pendiente de evidencias':'Conforme';
  let displayPercent=percent===null?'No calculable':percent.toFixed(2)+' %';
  if(percent!==null)for(const boundary of [40,80,100])if(percent<boundary&&+percent.toFixed(2)>=boundary)displayPercent=`< ${boundary} % (valor sin redondear)`;
  return {schemaVersion:1,ruleVersion:RULE_VERSION,counts:{total,C,P,NC,NA,unanswered:total-answered,applicable},scoreTwice,percent,state,answeredCoverage:total?100*answered/total:null,evidenceCoverage:C?100*(C-fulfilledWithoutEvidence)/C:null,fulfilledWithoutEvidence,displayPercent};
}
export function fromItems(items){const counts={total:items.length,C:0,P:0,NC:0,NA:0,fulfilledWithoutEvidence:0};for(const i of items){const response=i.response;if(!response)continue;counts[response.value]++;if(response.value==='C'&&!response.evidence?.length)counts.fulfilledWithoutEvidence++;}return calculate(counts);}
export function aggregate(results){if(!results.length)return {percent:null,state:'Sin evaluación',displayPercent:'No calculable',counts:{total:0,C:0,P:0,NC:0,NA:0,unanswered:0,applicable:0}};const counts={total:0,C:0,P:0,NC:0,NA:0,fulfilledWithoutEvidence:0};for(const r of results){for(const k of ['total','C','P','NC','NA'])counts[k]+=r.counts[k];counts.fulfilledWithoutEvidence+=r.fulfilledWithoutEvidence;}return calculate(counts);}
