import './globals.css';
import type { Metadata } from 'next';
export const metadata:Metadata={title:'Tokenwise — LLM Cost Optimizer',description:'Find practical ways to reduce your LLM API spend without guessing about quality.',openGraph:{title:'Tokenwise — LLM Cost Optimizer',description:'Estimate your LLM savings in minutes.',type:'website'}};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
