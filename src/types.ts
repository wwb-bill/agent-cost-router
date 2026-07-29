export interface ModelSpec { id:string;provider:string;inputCost:number;outputCost:number;contextWindow:number;capabilities:string[];disabled?:boolean }
export interface RouteRequest { estimatedInputTokens:number;estimatedOutputTokens:number;requiredCapabilities?:string[];maxCost?:number;preferredProviders?:string[] }
export interface RouteResult { model:ModelSpec;estimatedCost:number;currency:string;fallback:boolean;reason:string }
export interface RouterStats { totalRoutes:number;avgSavingsPercent:number;byModel:Record<string,number> }
