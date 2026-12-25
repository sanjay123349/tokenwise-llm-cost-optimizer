import { MODELS, Model, Quality, Task } from './models';
export type Workload={id:string;label:string;modelId:string;requests:number;inputTokens:number;outputTokens:number;task:Task;quality:Quality;repeatedPrefix:number;batchable:number;};
export type Lever={name:string;savings:number;description:string};
export type LineResult={workload:Workload;current:Model;recommended:Model;currentCost:number;optimizedCost:number;savings:number;options:Model[];levers:Lever[];reason:string};
export const money=(n:number)=>new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',maximumFractionDigits:2}).format(n);
const qualityFloor=(q:Quality)=>q==='must stay frontier'?1:q==='good enough is fine'?2:3;
export function monthlyModelCost(w:Workload,m:Model):number{return w.requests*((w.inputTokens/1e6)*m.input+(w.outputTokens/1e6)*m.output);}
export function optimizeLine(w:Workload):LineResult{
 const current=MODELS.find(m=>m.id===w.modelId); if(!current) throw new Error(`Unknown model: ${w.modelId}`);
 const floor=qualityFloor(w.quality);
 const eligible=MODELS.filter(m=>m.tier<=floor).sort((a,b)=>monthlyModelCost(w,a)-monthlyModelCost(w,b));
 const options=eligible.slice(0,3); const recommended=eligible[0]??current;
 const baseline=monthlyModelCost(w,current); let running=monthlyModelCost(w,recommended);
 const levers:Lever[]=[];
 const downgrade=Math.max(0,baseline-running); levers.push({name:'Model selection',savings:downgrade,description:`Select ${recommended.name} while respecting the ${w.quality} quality requirement.`});
 // Each lever is applied sequentially to the remaining spend; this prevents additive double counting.
 const cacheModel=recommended; const cacheRate=cacheModel.cacheRead===undefined?0:Math.min(.9,Math.max(0,w.repeatedPrefix));
 const inputSpend=w.requests*(w.inputTokens/1e6)*cacheModel.input;
 const cacheSavings=cacheModel.cacheRead===undefined?0:inputSpend*cacheRate*(1-cacheModel.cacheRead/(cacheModel.input||1));
 const safeCache=Math.max(0,Math.min(running,cacheSavings)); running-=safeCache;
 levers.push({name:'Prompt caching',savings:safeCache,description:`Cache ${(w.repeatedPrefix*100).toFixed(0)}% repeated input; savings use the model's cache-read/input price ratio.`});
 const batchShare=Math.min(.9,Math.max(0,w.batchable)); const batchSavings=running*batchShare*recommended.batchDiscount; running-=batchSavings;
 levers.push({name:'Batch pricing',savings:batchSavings,description:`Apply provider batch discount to ${(batchShare*100).toFixed(0)}% of requests that can wait up to 24 hours.`});
 const routeShare=(w.task==='classification/extraction'||w.task==='summarisation')?.35:.15;
 const small=MODELS.filter(m=>m.tier===3).sort((a,b)=>monthlyModelCost(w,a)-monthlyModelCost(w,b))[0];
 const routeSavings=running*routeShare*(small?Math.max(0,1-monthlyModelCost(w,small)/Math.max(.000001,monthlyModelCost(w,recommended))):0); running-=routeSavings;
 levers.push({name:'Smart routing',savings:routeSavings,description:`Assume ${(routeShare*100).toFixed(0)}% of easy requests can use a tier-3 model; complex requests remain on the recommendation.`});
 const committed=running*.2; running-=committed;
 levers.push({name:'Committed capacity',savings:committed,description:'Illustrative Meterline committed-capacity discount: flat 20% off remaining list price.'});
 return {workload:w,current,recommended,currentCost:baseline,optimizedCost:Math.max(0,running),savings:Math.max(0,baseline-running),options,levers,reason:recommended.id===current.id?'Your current model is already the least expensive option in the selected quality tier.':`${recommended.name} is the lowest-cost model in the selected quality tier for ${w.task}.`};
}
export function optimize(workloads:Workload[]){const lines=workloads.map(optimizeLine);const current=lines.reduce((s,l)=>s+l.currentCost,0);const optimized=lines.reduce((s,l)=>s+l.optimizedCost,0);const leverNames=['Model selection','Prompt caching','Batch pricing','Smart routing','Committed capacity'];const levers=leverNames.map(name=>({name,savings:lines.reduce((s,l)=>s+(l.levers.find(x=>x.name===name)?.savings??0),0)}));return {lines,current,optimized,monthlySavings:Math.max(0,current-optimized),annualSavings:Math.max(0,current-optimized)*12,levers};}
