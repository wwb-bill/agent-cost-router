import type { ModelSpec, RouteRequest, RouteResult, RouterStats } from "./types.js";
import { loadModels } from "./registry.js";

let _r=0,_s=0;

export function route(req: RouteRequest, models?: ModelSpec[]): RouteResult | null {
  const available = loadModels(models);
  const required = req.requiredCapabilities??[];
  let cands = available.filter(m=>required.every(c=>m.capabilities.includes(c)) && m.contextWindow>=req.estimatedInputTokens);
  if (req.maxCost!==undefined) cands=cands.filter(m=>(m.inputCost*req.estimatedInputTokens+m.outputCost*req.estimatedOutputTokens)/1e6<=req.maxCost!);
  if (cands.length===0) return null;
  const pref=req.preferredProviders??[];
  cands.sort((a,b)=>{const ai=pref.indexOf(a.provider),bi=pref.indexOf(b.provider);if(ai>=0&&bi>=0)return ai-bi;if(ai>=0)return -1;if(bi>=0)return 1;return estimateCost(a,req.estimatedInputTokens,req.estimatedOutputTokens)-estimateCost(b,req.estimatedInputTokens,req.estimatedOutputTokens)});
  const best=cands[0];
  const cost=estimateCost(best,req.estimatedInputTokens,req.estimatedOutputTokens);
  const mostExp=available.filter(m=>required.every(c=>m.capabilities.includes(c))).reduce((max,m)=>{const mc=estimateCost(m,req.estimatedInputTokens,req.estimatedOutputTokens);return mc>(max?.cost??0)?{model:m,cost:mc}:max},null as {model:ModelSpec;cost:number}|null);
  const sv=mostExp?(mostExp.cost-cost)/Math.max(mostExp.cost,0.001):0;
  _r++;_s+=sv;
  return {model:best,estimatedCost:Math.round(cost*1e6)/1e6,currency:"USD",fallback:cands.length===1,reason:cands.length===1?"Only capable model":`Cheapest of ${cands.length} capable`};
}

export function estimateCost(m:ModelSpec,inT:number,outT:number):number{return(m.inputCost*inT+m.outputCost*outT)/1e6;}
export function getStats():RouterStats{return{totalRoutes:_r,avgSavingsPercent:_r>0?Math.round((_s/_r)*100)/100:0,byModel:{}};}
