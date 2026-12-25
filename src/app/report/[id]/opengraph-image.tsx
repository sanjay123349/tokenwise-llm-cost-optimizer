import {ImageResponse} from 'next/og';
export const runtime='edge';
export const alt='Tokenwise LLM cost optimization report';
export const size={width:1200,height:630};
export const contentType='image/png';
export default async function Image({params}:{params:Promise<{id:string}>}){const {id}=await params;return new ImageResponse(<div style={{width:'100%',height:'100%',display:'flex',flexDirection:'column',justifyContent:'space-between',padding:72,background:'#123e34',color:'#fff',fontFamily:'Arial'}}><div style={{fontSize:32,fontWeight:700,color:'#9de5c9'}}>TOKENWISE / METERLINE</div><div style={{display:'flex',flexDirection:'column',gap:18}}><div style={{fontSize:64,fontWeight:700,letterSpacing:-2}}>LLM cost report</div><div style={{fontSize:28,color:'#d1e8dd'}}>A shareable workload optimization estimate</div></div><div style={{fontSize:18,color:'#b9d7ca'}}>Public report · {id.slice(0,8)}</div></div>,size)}
