import { describe, it, expect } from "vitest";
import { route, estimateCost } from "../src/router.js";
import type { ModelSpec } from "../src/types.js";

const cheap:ModelSpec={id:"c",provider:"t",inputCost:0.01,outputCost:0.02,contextWindow:1e5,capabilities:["text"]};
const vision:ModelSpec={id:"v",provider:"t",inputCost:10,outputCost:50,contextWindow:1e5,capabilities:["text","vision"]};
const large:ModelSpec={id:"l",provider:"t",inputCost:5,outputCost:20,contextWindow:1e6,capabilities:["text"]};
const ms=[cheap,vision,large];

describe("router",()=>{
  it("cheapest",()=>expect(route({estimatedInputTokens:100,estimatedOutputTokens:50,requiredCapabilities:["text"]},ms)?.model.id).toBe("c"));
  it("vision required",()=>expect(route({estimatedInputTokens:100,estimatedOutputTokens:50,requiredCapabilities:["text","vision"]},ms)?.model.id).toBe("v"));
  it("missing cap",()=>expect(route({estimatedInputTokens:100,estimatedOutputTokens:50,requiredCapabilities:["code"]},ms)).toBeNull());
  it("context too small",()=>{expect(route({estimatedInputTokens:2e6,estimatedOutputTokens:50,requiredCapabilities:["text"]},ms)).toBeNull()});
  it("max cost",()=>expect(route({estimatedInputTokens:100,estimatedOutputTokens:50,maxCost:1e-7},ms)).toBeNull());
  it("preferred provider",()=>{const a:ModelSpec={id:"a",provider:"x",inputCost:1,outputCost:5,contextWindow:1e5,capabilities:["text"]};const b:ModelSpec={id:"b",provider:"y",inputCost:0.1,outputCost:0.5,contextWindow:1e5,capabilities:["text"]};expect(route({estimatedInputTokens:100,estimatedOutputTokens:50,preferredProviders:["x"]},[a,b])?.model.id).toBe("a")});
  it("estimateCost",()=>expect(estimateCost({inputCost:1,outputCost:10}as ModelSpec,1000,500)).toBeCloseTo(0.006));
  it("default models",()=>{const r=route({estimatedInputTokens:1000,estimatedOutputTokens:500,requiredCapabilities:["text"]});expect(r).not.toBeNull()});
  it("code routing",()=>{const r=route({estimatedInputTokens:5000,estimatedOutputTokens:2000,requiredCapabilities:["text","code"]});expect(r?.model.capabilities).toContain("code")});
});
