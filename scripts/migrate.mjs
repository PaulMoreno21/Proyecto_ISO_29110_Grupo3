import './cli-errors.mjs';
import {loadConfig} from '../src/config.mjs';
import {acquireInstallationLock} from '../src/data/installation-lock.mjs';
import {openDatabase} from '../src/data/database.mjs';
import {migrate} from '../src/data/migrate.mjs';
const config=loadConfig({purpose:'maintenance'}),lock=acquireInstallationLock(config.dataDir,'migrate');let db;try{db=openDatabase(config);migrate(db);console.log('Migraciones aplicadas.');}finally{db?.close();lock.release();}
