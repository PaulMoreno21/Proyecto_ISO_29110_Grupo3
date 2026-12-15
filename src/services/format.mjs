// Formato de presentación en español. Solo cambia cómo se muestran los datos:
// los valores guardados (fechas ISO, ciclo y resultados cerrados) no se modifican.
const TIME_ZONE=process.env.APP_TIMEZONE||'America/Guayaquil';
const dateFormat=new Intl.DateTimeFormat('es-EC',{timeZone:TIME_ZONE,day:'2-digit',month:'2-digit',year:'numeric',hour:'2-digit',minute:'2-digit',hour12:false});

export function dateES(value){
  if(!value)return '';
  const date=new Date(value);
  if(Number.isNaN(date.getTime()))return String(value);
  return dateFormat.format(date).replace(',','');
}

export function percentES(value){
  return value==null?'':String(value).replace(/(\d)\.(\d)/g,'$1,$2');
}

const LIFECYCLE={draft:'Borrador',closed:'Cerrada'};
export function lifecycleES(value){return LIFECYCLE[value]||value||'';}

export const fmt={date:dateES,percent:percentES,lifecycle:lifecycleES};
