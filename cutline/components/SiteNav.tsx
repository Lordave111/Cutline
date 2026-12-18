"use client";
import Link from "next/link";
import {useEffect,useState} from "react";
import {SignedIn,SignedOut,SignInButton,UserButton} from "@clerk/nextjs";
import {ArrowUpRight,ChevronDown,Menu,Moon,Sun,X,Scissors} from "lucide-react";
const links=[{href:"/#features",label:"Features"},{href:"/#how-it-works",label:"How it works"},{href:"/#pricing",label:"Pricing"}];
export default function SiteNav(){
 const[menuOpen,setMenuOpen]=useState(false);const[dark,setDark]=useState(false);
 useEffect(()=>{const saved=localStorage.getItem("cutline-theme");const next=saved?saved==="dark":window.matchMedia("(prefers-color-scheme: dark)").matches;setDark(next);document.documentElement.dataset.theme=next?"dark":"light"},[]);
 function toggleTheme(){const next=!dark;setDark(next);document.documentElement.dataset.theme=next?"dark":"light";localStorage.setItem("cutline-theme",next?"dark":"light")}
 return <header className="site-nav"><div className="nav-inner">
 <Link href="/" className="brand-lockup"><span className="brand-symbol"><Scissors size={18}/></span><span>cutline</span></Link>
 <nav className={`nav-links ${menuOpen?"is-open":""}`} aria-label="Main navigation">{links.map(l=><Link key={l.href} href={l.href} onClick={()=>setMenuOpen(false)}>{l.label}</Link>)}<div className="nav-dropdown"><button type="button">Editors <ChevronDown size={14}/></button><div className="nav-dropdown-menu"><Link href="/photo-editor">Photo editor</Link><Link href="/video-editor">Video editor</Link></div></div></nav>
 <div className="nav-actions"><button className="icon-button theme-toggle" onClick={toggleTheme} type="button" aria-label={dark?"Switch to light mode":"Switch to dark mode"}>{dark?<Sun size={18}/>:<Moon size={18}/>}</button><SignedOut><SignInButton mode="modal"><button className="button button-quiet nav-signin">Sign in</button></SignInButton></SignedOut><SignedIn><UserButton/></SignedIn><Link className="button button-primary nav-cta" href="/photo-editor">Open editor <ArrowUpRight size={16}/></Link><button className="icon-button mobile-menu-toggle" type="button" aria-label={menuOpen?"Close menu":"Open menu"} aria-expanded={menuOpen} onClick={()=>setMenuOpen(!menuOpen)}>{menuOpen?<X size={20}/>:<Menu size={20}/>}</button></div>
 </div></header>;
}