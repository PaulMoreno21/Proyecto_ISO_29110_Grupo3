import {defineConfig} from '@playwright/test';
import {loadConfig} from './src/config.mjs';
const config=loadConfig({purpose:'test'});
export default defineConfig({testDir:'./tests',testMatch:'ui.spec.mjs',workers:1,reporter:[['list'],['json',{outputFile:'artifacts/test-results/playwright.json'}]],use:{headless:true,viewport:{width:1440,height:1000},launchOptions:config.browserPath?{executablePath:config.browserPath}:{}},outputDir:'artifacts/test-results/browser'});
