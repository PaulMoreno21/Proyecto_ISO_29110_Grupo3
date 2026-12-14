import './cli-errors.mjs';
import {parseArgs} from 'node:util';
import {loadConfig} from '../src/config.mjs';
import {restore} from '../src/services/backup.mjs';
loadConfig({purpose:'maintenance'});const {values}=parseArgs({options:{input:{type:'string'},target:{type:'string'}}});if(!values.input||!values.target)throw Error('Usar --input RUTA --target DESTINO_VACÍO');console.log(restore(values.input,values.target));
