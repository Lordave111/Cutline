import Link from "next/link";
import { ArrowRight, ArrowUpRight, AudioLines, Captions, Check, Clapperboard, Command, Image as ImageIcon, Layers3, Play, ShieldCheck, Sparkles, WandSparkles, Zap } from "lucide-react";
import SiteNav from "@/components/SiteNav";

const capabilities = [
  { icon: ImageIcon, number: "01", title: "Photo, with precision", copy: "Shape the image with layers, masks, crop, transform and considered colour controls.", href: "/photo-editor", tag: "PHOTO STUDIO" },
  { icon: Clapperboard, number: "02", title: "Video that flows", copy: "Arrange clips, tune timing, add titles and bring sound into one focused timeline.", href: "/video-editor", tag: "VIDEO STUDIO" },
  { icon: WandSparkles, number: "03", title: "AI in your workflow", copy: "Use creative assistance and connected AI tools where they make the work faster.", href: "/photo-editor", tag: "AI ASSIST" },
  { icon: AudioLines, number: "04", title: "Sound with intention", copy: "Layer audio, set start points and balance the sound beneath your story.", href: "/video-editor", tag: "AUDIO" },
  { icon: Layers3, number: "05", title: "A workspace that stays clear", copy: "Keep your project, controls and creative decisions organised as you work.", href: "/photo-editor", tag: "WORKSPACE" },
  { icon: Captions, number: "06", title: "Words in motion", copy: "Bring captions and titles into the frame, then shape their timing and placement.", href: "/video-editor", tag: "TITLES & CAPTIONS" },
];

export default function Home() {
  return <main className="marketing-page futuristic-home">
    <SiteNav />
    <div className="home-grid-glow" aria-hidden="true" />
    <section className="future-hero section-wrap">
      <div className="future-hero-copy">
        <div className="future-kicker"><span className="future-live-dot" /> THE CREATIVE OPERATING SPACE</div>
        <h1>Make your next<br /><em>big thing.</em></h1>
        <p className="future-lede">A new kind of creative studio. Edit photos, shape video and bring ideas to life — all from one beautifully focused workspace.</p>
        <div className="future-hero-actions">
          <Link className="future-button future-button-primary" href="/photo-editor">Enter the studio <ArrowUpRight size={18} /></Link>
          <Link className="future-button future-button-quiet" href="/video-editor"><Play size={15} /> Explore video</Link>
        </div>
        <div className="future-proof"><span><ShieldCheck size={15}/> Browser based</span><i/><span><Zap size={15}/> Made for momentum</span><i/><span><Command size={15}/> One creative space</span></div>
      </div>
      <div className="future-hero-art" aria-label="Abstract Cutline creative workspace preview">
        <div className="orbit orbit-one"/><div className="orbit orbit-two"/>
        <div className="hero-glass-card">
          <div className="glass-card-head"><span><b className="signal-dot"/> CUTLINE / STUDIO</span><span>PROJECT 001</span></div>
          <div className="glass-artwork"><div className="art-sun"/><div className="art-arch arch-back"/><div className="art-arch arch-front"/><div className="art-horizon"/><div className="art-caption">CREATE<br/><i>WITHOUT LIMITS</i></div><div className="art-grain"/></div>
          <div className="glass-card-foot"><span><span className="foot-indicator"/> VISUAL WORKSPACE</span><span>PHOTO · VIDEO · AI</span></div>
        </div>
        <div className="floating-chip chip-top"><Sparkles size={14}/> Ideas, meet execution</div>
        <div className="floating-chip chip-bottom"><span className="chip-bars"><i/><i/><i/><i/></span> Your creative flow, in focus</div>
      </div>
      <div className="hero-index"><span>01 / 03</span><span>DESIGN · CREATE · RELEASE</span></div>
    </section>
    <section className="future-marquee"><div className="section-wrap marquee-inner"><span>ONE STUDIO</span><b>✳</b><span>PHOTO EDITING</span><b>✳</b><span>VIDEO STORYTELLING</span><b>✳</b><span>CREATIVE AI</span><b>✳</b><span>YOUR NEXT IDEA</span></div></section>
    <section className="future-capabilities section-wrap" id="features">
      <div className="future-section-top"><div><div className="future-kicker">TOOLS THAT MOVE WITH YOU</div><h2>Everything in its<br/><em>right place.</em></h2></div><p>Powerful creative tools should feel natural. Cutline brings your visual workflow together without getting between you and the work.</p></div>
      <div className="future-feature-grid">{capabilities.map(({icon:Icon,number,title,copy,href,tag})=><Link href={href} className="future-feature-card" key={number}><div className="future-card-top"><span>{number} / 06</span><span className="future-card-icon"><Icon size={19}/></span></div><div className="future-card-body"><span className="future-card-tag">{tag}</span><h3>{title}</h3><p>{copy}</p></div><div className="future-card-link">Explore workspace <ArrowUpRight size={15}/></div></Link>)}</div>
    </section>
    <section className="future-manifesto"><div className="section-wrap manifesto-inner"><div className="manifesto-visual"><div className="manifesto-ring ring-a"/><div className="manifesto-ring ring-b"/><div className="manifesto-core"><span>C</span><small>CL / 001</small></div><div className="manifesto-coordinate">09° 04' N<br/>07° 29' E</div></div><div className="manifesto-copy"><div className="future-kicker">A BETTER WAY TO MAKE</div><h2>Less friction.<br/><em>More flow.</em></h2><p>Start with a blank canvas or pick up where your idea takes you. Cutline is built to keep the tools close, the interface calm and the creative momentum moving.</p><div className="manifesto-points"><span><Check size={15}/> No desktop install</span><span><Check size={15}/> Photo and video workspaces</span><span><Check size={15}/> A growing creative toolkit</span></div><Link className="future-text-link" href="/photo-editor">Find your flow <ArrowRight size={16}/></Link></div></div></section>
    <section className="future-cta section-wrap"><div className="future-cta-panel"><div className="cta-orb"/><div className="future-kicker">YOUR NEXT PROJECT STARTS HERE</div><h2>Make something<br/><em>remarkable.</em></h2><p>Open the studio and turn the idea in your head into something you can share.</p><div className="future-hero-actions"><Link className="future-button future-button-primary" href="/photo-editor">Start creating <ArrowUpRight size={18}/></Link><Link className="future-text-link" href="/video-editor">Go to video studio <ArrowRight size={15}/></Link></div><div className="cta-corner">CUTLINE®<br/>CREATIVE STUDIO</div></div></section>
    <footer className="future-footer"><div className="section-wrap future-footer-main"><Link href="/" className="future-wordmark"><span className="wordmark-symbol">C</span> cutline<span className="wordmark-period">.</span></Link><p>Make room for what’s next.</p><div className="future-footer-links"><Link href="/photo-editor">Photo</Link><Link href="/video-editor">Video</Link><Link href="/about">About</Link><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link></div></div><div className="section-wrap future-footer-bottom"><span>© {new Date().getFullYear()} CUTLINE STUDIO</span><span>DESIGNED FOR THE NEXT FRAME.</span></div></footer>
  </main>;
}
