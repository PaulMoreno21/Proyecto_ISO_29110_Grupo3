import test from 'node:test';
import assert from 'node:assert/strict';
import {dateES,percentES,lifecycleES} from '../src/services/format.mjs';
import {compareChange} from '../src/http/pagination.mjs';

test('formato en español para fechas, porcentajes y ciclo',()=>{
  assert.equal(dateES('2026-12-15T14:50:46.374Z'),'15/12/2026 09:50');
  assert.equal(dateES(null),'');
  assert.equal(dateES('sin fecha'),'sin fecha');
  assert.equal(percentES('67.16 %'),'67,16 %');
  assert.equal(percentES('< 100 % (valor sin redondear)'),'< 100 % (valor sin redondear)');
  assert.equal(percentES('No calculable'),'No calculable');
  assert.equal(lifecycleES('draft'),'Borrador');
  assert.equal(lifecycleES('closed'),'Cerrada');
});

test('la comparación clasifica mejoras, retrocesos y otros cambios',()=>{
  const item=(value,statement='Tarea')=>({statement,response:value?{value}:null});
  assert.equal(compareChange(item('NC'),item('C')).kind,'improved');
  assert.equal(compareChange(item('P'),item('C')).kind,'improved');
  assert.equal(compareChange(item('C'),item('P')).kind,'worsened');
  assert.equal(compareChange(item('P'),item('P')).kind,'same');
  assert.equal(compareChange(item('P'),item('NA')).kind,'changed');
  assert.equal(compareChange(item(null),item('C')).kind,'changed');
  assert.equal(compareChange(undefined,item('C')).kind,'changed');
  assert.deepEqual(compareChange(item('C','A'),item('C','B')),{kind:'changed',label:'Texto modificado'});
});
