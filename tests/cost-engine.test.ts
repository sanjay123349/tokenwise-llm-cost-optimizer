import {describe,it,expect} from 'vitest';
import {monthlyModelCost,optimizeLine,optimize,Workload} from '../src/lib/cost-engine';
const base:Workload={id:'1',label:'Support',modelId:'gpt-4.1',requests:100000,inputTokens:1000,outputTokens:500,task:'chat',quality:'good enough is fine',repeatedPrefix:.4,batchable:.5};
describe('cost engine',()=>{
 it('calculates token costs per million',()=>expect(monthlyModelCost(base,{id:'x',provider:'OpenAI',name:'x',tier:1,input:2,output:8,batchDiscount:0,quality:'x'})).toBe(600));
 it('keeps frontier requirement on tier one',()=>expect(optimizeLine({...base,quality:'must stay frontier'}).recommended.tier).toBe(1));
 it('allows tier two for good enough',()=>expect(optimizeLine(base).recommended.tier).toBeLessThanOrEqual(2));
 it('returns three or fewer options',()=>expect(optimizeLine(base).options.length).toBeLessThanOrEqual(3));
 it('never produces negative optimized spend',()=>expect(optimizeLine(base).optimizedCost).toBeGreaterThanOrEqual(0));
 it('does not double count sequential levers',()=>{const r=optimizeLine(base);const sum=r.levers.reduce((s,x)=>s+x.savings,0);expect(sum).toBeCloseTo(r.currentCost-r.optimizedCost,6)});
 it('scales linearly with request count',()=>expect(monthlyModelCost({...base,requests:200000}, {id:'x',provider:'OpenAI',name:'x',tier:1,input:2,output:8,batchDiscount:0,quality:'x'})).toBe(1200));
 it('handles zero requests',()=>expect(optimizeLine({...base,requests:0}).currentCost).toBe(0));
 it('aggregates multiple workloads',()=>expect(optimize([base,{...base,id:'2',requests:200000}]).current).toBeCloseTo(1800));
});
