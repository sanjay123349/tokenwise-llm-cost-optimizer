export type Provider = 'OpenAI'|'Anthropic'|'Google'|'Mistral'|'DeepSeek'|'Groq';
export type Task = 'chat'|'classification/extraction'|'summarisation'|'code generation'|'RAG/Q&A'|'agentic/multi-step';
export type Quality = 'must stay frontier'|'good enough is fine'|'cheapest that works';
export type Model = {id:string;provider:Provider;name:string;tier:1|2|3;input:number;output:number;cacheRead?:number;cacheWrite?:number;batchDiscount:number;quality:string;};
// USD per 1M tokens. Seed values are a demo snapshot, not a live price feed. Verify PRICING_SOURCES.md before production use.
export const MODELS: Model[] = [
 {id:'gpt-4.1',provider:'OpenAI',name:'GPT-4.1',tier:1,input:2,output:8,cacheRead:.5,batchDiscount:.5,quality:'Frontier general-purpose'},
 {id:'gpt-4.1-mini',provider:'OpenAI',name:'GPT-4.1 mini',tier:2,input:.4,output:1.6,cacheRead:.1,batchDiscount:.5,quality:'Strong everyday tasks'},
 {id:'gpt-4.1-nano',provider:'OpenAI',name:'GPT-4.1 nano',tier:3,input:.1,output:.4,cacheRead:.025,batchDiscount:.5,quality:'Fast extraction and classification'},
 {id:'claude-sonnet-4',provider:'Anthropic',name:'Claude Sonnet 4',tier:1,input:3,output:15,cacheRead:.3,cacheWrite:3.75,batchDiscount:.5,quality:'Frontier reasoning and coding'},
 {id:'claude-3-5-haiku',provider:'Anthropic',name:'Claude 3.5 Haiku',tier:2,input:.8,output:4,cacheRead:.08,cacheWrite:1,batchDiscount:.5,quality:'Fast balanced tasks'},
 {id:'claude-3-haiku',provider:'Anthropic',name:'Claude 3 Haiku',tier:3,input:.25,output:1.25,cacheRead:.03,cacheWrite:.3,batchDiscount:.5,quality:'Low-cost simple tasks'},
 {id:'gemini-2.5-pro',provider:'Google',name:'Gemini 2.5 Pro',tier:1,input:1.25,output:10,cacheRead:.31,batchDiscount:.5,quality:'Advanced reasoning'},
 {id:'gemini-2.5-flash',provider:'Google',name:'Gemini 2.5 Flash',tier:2,input:.3,output:2.5,cacheRead:.075,batchDiscount:.5,quality:'Fast multimodal tasks'},
 {id:'gemini-2.0-flash-lite',provider:'Google',name:'Gemini 2.0 Flash-Lite',tier:3,input:.075,output:.3,cacheRead:.01875,batchDiscount:.5,quality:'High-volume lightweight tasks'},
 {id:'mistral-large',provider:'Mistral',name:'Mistral Large',tier:1,input:2,output:6,cacheRead:1,batchDiscount:0,quality:'Complex multilingual tasks'},
 {id:'mistral-small',provider:'Mistral',name:'Mistral Small',tier:2,input:.1,output:.3,cacheRead:.05,batchDiscount:0,quality:'Efficient general tasks'},
 {id:'ministral-8b',provider:'Mistral',name:'Ministral 8B',tier:3,input:.1,output:.1,cacheRead:.05,batchDiscount:0,quality:'Compact low-latency tasks'},
 {id:'deepseek-chat',provider:'DeepSeek',name:'DeepSeek V3 Chat',tier:1,input:.27,output:1.1,cacheRead:.07,batchDiscount:0,quality:'Strong reasoning value'},
 {id:'deepseek-reasoner',provider:'DeepSeek',name:'DeepSeek R1',tier:2,input:.55,output:2.19,cacheRead:.14,batchDiscount:0,quality:'Reasoning-focused tasks'},
 {id:'deepseek-lite',provider:'DeepSeek',name:'DeepSeek Lite (illustrative)',tier:3,input:.14,output:.28,cacheRead:.014,batchDiscount:0,quality:'Low-cost routine tasks'},
 {id:'llama-3.3-70b',provider:'Groq',name:'Llama 3.3 70B',tier:2,input:.59,output:.79,batchDiscount:0,quality:'Hosted open-weight model'},
 {id:'llama-3.1-8b',provider:'Groq',name:'Llama 3.1 8B',tier:3,input:.05,output:.08,batchDiscount:0,quality:'Fast hosted open-weight model'},
 {id:'llama-4-maverick',provider:'Groq',name:'Llama 4 Maverick',tier:1,input:.2,output:.6,batchDiscount:0,quality:'Open-weight multimodal option'}
];
export const TASKS:Task[]=['chat','classification/extraction','summarisation','code generation','RAG/Q&A','agentic/multi-step'];
export const PROVIDERS:Provider[]=['OpenAI','Anthropic','Google','Mistral','DeepSeek','Groq'];
