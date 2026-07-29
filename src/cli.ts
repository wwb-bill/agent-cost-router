#!/usr/bin/env node
import { route, getStats } from "./router.js";
import { DEFAULT_MODELS } from "./registry.js";
import type { RouteRequest } from "./types.js";

function help(){console.log(`agent-cost-router\nUsage:\n  agent-cost-router route <task> [--tokens N] [--output N] [--require cap1,cap2]\n  agent-cost-router models\n  agent-cost-router stats`)}
function main(a:string[]){const c=a.slice(2)[0];if(!c||c==="--help"){help();return}
try{if(c==="models"){for(const m of DEFAULT_MODELS)console.log(`${m.id} (${m.provider}): $${m.inputCost}/M in`)}
else if(c==="route"){const t=a[3]??"general";const tk=parseInt(fv(a,"--tokens")??"1000");const ot=parseInt(fv(a,"--output")??"500");const rq=fv(a,"--require")?.split(",")??["text"];const r=route({estimatedInputTokens:tk,estimatedOutputTokens:ot,requiredCapabilities:rq});if(r)console.log(`Best: ${r.model.id} — $${r.estimatedCost.toFixed(6)}`);else console.log("No capable model")}
else if(c==="stats"){const s=getStats();console.log(`${s.totalRoutes} routes, ${(s.avgSavingsPercent*100).toFixed(1)}% savings`)}else help()}catch(e){console.error("Error:",(e as Error).message);process.exit(1)}}
function fv(a:string[],f:string):string|undefined{const i=a.indexOf(f);return i>=0&&i+1<a.length?a[i+1]:undefined}
main(process.argv);
