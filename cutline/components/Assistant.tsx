"use client";
import {useEffect,useRef,useState} from "react";
import type {FormEvent} from "react";
import {SignInButton,SignedIn,SignedOut} from "@clerk/nextjs";
import {Bot,Send,X,Sparkles,MessageCircle,LoaderCircle} from "lucide-react";
type Message={role:"user"|"model";text:string};
const suggestions=["Give me a clean product-photo edit recipe","Write a background prompt for a skincare advert","Suggest a warm, cinematic portrait look"];
export default function Assistant(){
 const[open,setOpen]=useState(false),[messages,setMessages]=useState<Message[]>([]),[input,setInput]=useState(""),[busy,setBusy]=useState(false),[error,setError]=useState("");
 const chatRef=useRef<HTMLDivElement>(null);
 useEffect(()=>{chatRef.current?.scrollTo({top:chatRef.current.scrollHeight,behavior:"smooth"})},[messages,busy]);
 async function send(text=input){const value=text.trim();if(!value||busy)return;const next=[...messages,{role:"user" as const,text:value}];setMessages(next);setInput("");setError("");setBusy(true);
 try{const response=await fetch("/api/assistant",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({messages:next.slice(-10)})});const data=await response.json().catch(()=>({}));if(!response.ok)throw new Error(data.error||"The assistant couldn't respond. Try again.");setMessages(current=>[...current,{role:"model",text:data.reply}]);if(data.videoAction)window.dispatchEvent(new CustomEvent("cutline:video-action",{detail:data.videoAction}))}
 catch(reason){setError(reason instanceof Error?reason.message:"Something went wrong.")}finally{setBusy(false)}}
 function submit(event:FormEvent<HTMLFormElement>){event.preventDefault();void send()}
 return <><button className="assistant-launcher" type="button" aria-label={open?"Close Cutline AI":"Open Cutline AI"} aria-expanded={open} aria-controls="cutline-ai-panel" onClick={()=>setOpen(v=>!v)}>{open?<X size={21}/>:<MessageCircle size={21}/>}<span>{open?"Close":"Chat with AI"}</span></button>
 {open&&<section className="assistant-panel" id="cutline-ai-panel" role="dialog" aria-modal="false" aria-labelledby="assistant-title"><header className="assistant-panel-header"><span className="assistant-panel-icon"><Bot size={20}/></span><div><h2 id="assistant-title">Cutline AI</h2><p>Your creative assistant</p></div><button className="icon-button" type="button" onClick={()=>setOpen(false)} aria-label="Close assistant"><X size={18}/></button></header>
 <SignedOut><div className="assistant-signin-state"><span className="assistant-signin-icon"><MessageCircle size={22}/></span><h3>Sign in to use Cutline AI</h3><p>Your assistant can help with editing ideas, captions, creative prompts and practical guidance.</p><SignInButton mode="modal"><button className="button button-primary" type="button">Sign in to continue</button></SignInButton></div></SignedOut>
 <SignedIn><div className="assistant-chat" ref={chatRef} aria-live="polite">{messages.length===0&&<div className="assistant-welcome"><span><Sparkles size={18}/></span><h3>What are you creating?</h3><p>Ask for an edit recipe, a creative prompt or help choosing your next step.</p><div className="assistant-suggestions">{suggestions.map(item=><button key={item} type="button" onClick={()=>void send(item)} disabled={busy}>{item}</button>)}</div></div>}
 {messages.map((m,i)=><div className={`assistant-bubble ${m.role==="user"?"user":"model"}`} key={i}><small>{m.role==="user"?"YOU":"CUTLINE AI"}</small><p>{m.text}</p></div>)}{busy&&<div className="assistant-typing"><LoaderCircle size={15}/> Cutline AI is thinking…</div>}</div>
 {error&&<p className="assistant-error" role="alert">{error}</p>}<form className="assistant-composer" onSubmit={submit}><input value={input} onChange={e=>setInput(e.target.value)} maxLength={1500} placeholder="Ask Cutline AI…" aria-label="Message Cutline AI"/><button type="submit" disabled={busy||!input.trim()} aria-label="Send message">{busy?<LoaderCircle size={18}/>:<Send size={18}/>}</button></form><p className="assistant-disclaimer">AI can make mistakes. Avoid sharing sensitive information.</p></SignedIn></section>}</>;
}