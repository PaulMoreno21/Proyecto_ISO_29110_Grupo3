import './cli-errors.mjs';
import {parseArgs} from 'node:util';
import {loadConfig} from '../src/config.mjs';
import {backup} from '../src/services/backup.mjs';
const {values}=parseArgs({options:{output:{type:'string'}}});if(!values.output)throw Error('Usar --output RUTA');console.log(backup(loadConfig({purpose:'maintenance'}),values.output));
