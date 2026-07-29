import type { ModelSpec } from "./types.js";

export const DEFAULT_MODELS: ModelSpec[] = [
  { id:"gpt-5.1",provider:"openai",inputCost:2.5,outputCost:10,contextWindow:270000,capabilities:["text","tools","reasoning","json"] },
  { id:"gpt-5.2",provider:"openai",inputCost:1.25,outputCost:5,contextWindow:270000,capabilities:["text","tools","code","json"] },
  { id:"gpt-4o",provider:"openai",inputCost:2.5,outputCost:10,contextWindow:128000,capabilities:["text","vision","tools","json"] },
  { id:"gpt-4o-mini",provider:"openai",inputCost:0.15,outputCost:0.6,contextWindow:128000,capabilities:["text","vision","json"] },
  { id:"claude-opus-4-8",provider:"anthropic",inputCost:15,outputCost:75,contextWindow:200000,capabilities:["text","vision","tools","code","reasoning"] },
  { id:"claude-sonnet-5",provider:"anthropic",inputCost:3,outputCost:15,contextWindow:200000,capabilities:["text","vision","tools","code","reasoning","json"] },
  { id:"claude-haiku-4-5",provider:"anthropic",inputCost:0.8,outputCost:4,contextWindow:200000,capabilities:["text","vision","json"] },
  { id:"gemini-2.5-pro",provider:"google",inputCost:1.25,outputCost:10,contextWindow:1048576,capabilities:["text","vision","code","reasoning","json"] },
  { id:"gemini-2.5-flash",provider:"google",inputCost:0.075,outputCost:0.3,contextWindow:1048576,capabilities:["text","vision","json"] },
  { id:"deepseek-v4",provider:"deepseek",inputCost:0.27,outputCost:1.1,contextWindow:128000,capabilities:["text","code","reasoning","json"] },
  { id:"mistral-large-2",provider:"mistral",inputCost:2,outputCost:6,contextWindow:128000,capabilities:["text","code","json"] },
  { id:"mistral-small-3",provider:"mistral",inputCost:0.1,outputCost:0.3,contextWindow:32000,capabilities:["text","json"] },
];

export function loadModels(models?: ModelSpec[]): ModelSpec[] { return (models??DEFAULT_MODELS).filter(m=>!m.disabled); }
