"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowRight, ArrowUpRight, AudioLines, Check, ChevronDown, CirclePlay,
  Clapperboard, Crop, Image as ImageIcon, Layers3, MessageSquareText,
  MousePointer2, Play, Scissors, ShieldCheck, Sparkles, WandSparkles,
  Workflow, Zap
} from "lucide-react";
import SiteNav from "@/components/SiteNav";

const features = [
  { icon: ImageIcon, title: "Retouch photos", copy: "Crop, transform, mask and refine colour with practical controls that stay out of your way.", tag: "PHOTO EDITOR", className: "feature-photo" },
  { icon: Layers3, title: "Work with layers", copy: "Keep image elements organised and make focused edits without flattening your whole project.", tag: "LAYER WORKFLOW", className: "feature-layers" },
  { icon: Clapperboard, title: "Build video stories", copy: "Arrange clips, adjust timing and shape a sequence on a visual timeline.", tag: "VIDEO EDITOR", className: "feature-video" },
  { icon: AudioLines, title: "Shape the sound", copy: "Add audio tracks, set start points and balance sound against your visuals.", tag: "AUDIO", className: "feature-audio" },
  { icon: MessageSquareText, title: "Create with AI", copy: "Get help with creative direction, prompts, captions and practical editing ideas.", tag: "AI ASSIST", className: "feature-ai" },
  { icon: Workflow, title: "Keep your flow", copy: "Move between photo and video workspaces in one browser-based creative studio.", tag: "ONE WORKSPACE", className: "feature-flow" },
];

const faqs = [
  ["What is Cutline?", "Cutline is a browser-based creative studio for editing photos, shaping video and getting AI-assisted creative guidance."],
  ["Do I need to install anything?", "No desktop installation is required. Open Cutline in a supported browser and start working."],
  ["Are my files uploaded to a server?", "Cutline's editing workspace is designed around browser-based editing. Some AI features or connected services may send the content you choose to submit for processing; check the relevant feature notice before using it."],
  ["Can I edit both photos and videos?", "Yes. Cutline has separate photo and video workspaces, with tools for image layers, transforms, clip arrangement and audio timing."],
  ["Is Cutline free?", "You can start with the available editor experience. Pro pricing and plan limits are still being finalised, so the plan cards below are clearly marked as editable placeholders."],
  ["Does Cutline replace Photoshop or CapCut?", "Cutline is an evolving browser editor. It offers a growing set of photo and video tools, but it should not be presented as a full replacement for mature professional suites."],
];

function EditorPreview() {
  return (
    <div className="product-preview" aria-label="Preview of the Cutline photo and video editing workspace">
      <div className="preview-topbar">
        <div className="preview-brand"><span className="preview-mark"><Scissors size={13}/></span> cutline <span className="preview-divider">/</span> Untitled project</div>
        <div className="preview-top-actions"><span className="preview-save"><span/> Saved locally</span><span className="preview-export">Export</span></div>
      </div>
      <div className="preview-toolbar"><span className="tool-active"><MousePointer2 size={14}/></span><span><Crop size={14}/></span><span><Layers3 size={14}/></span><span><WandSparkles size={14}/></span><span><TypeIcon/> </span></div>
      <div className="preview-workspace">
        <aside className="preview-left"><span className="preview-panel-label">Project</span><div className="preview-file"><ImageIcon size={13}/> cover-image.jpg</div><div className="preview-file muted"><Clapperboard size={13}/> sequence-01</div><div className="preview-panel-label preview-layer-label">Layers <span>＋</span></div><div className="preview-layer selected"><span className="layer-thumb"/> Main image <b>◉</b></div><div className="preview-layer"><span className="layer-thumb layer-text"/> Title layer <b>◉</b></div><div className="preview-layer"><span className="layer-thumb layer-shape"/> Shape <b>◉</b></div></aside>
        <div className="preview-canvas-wrap"><div className="preview-canvas"><div className="preview-canvas-sun"/><div className="preview-canvas-mountain mountain-back"/><div className="preview-canvas-mountain mountain-front"/><div className="preview-canvas-copy"><small>THE GREAT OUTDOORS</small><strong>Find your<br/><em>own horizon.</em></strong><span>Visual story · 01</span></div><div className="preview-canvas-selection"/></div><div className="preview-canvas-status"><span>100%</span><span>1920 × 1080</span></div></div>
        <aside className="preview-right"><span className="preview-panel-label">Properties</span><div className="preview-property-title">Main image</div><div className="preview-property-row"><span>Position X</span><b>0 px</b></div><div className="preview-property-row"><span>Position Y</span><b>0 px</b></div><div className="preview-property-row"><span>Width</span><b>1920</b></div><div className="preview-property-row"><span>Height</span><b>1080</b></div><div className="preview-panel-label preview-adjust-label">Adjustments</div><div className="preview-adjust"><span>Exposure</span><i><b/></i></div><div className="preview-adjust"><span>Contrast</span><i><b/></i></div></aside>
      </div>
      <div className="preview-timeline"><div className="timeline-head"><span>Timeline</span><span>00:00 / 00:18</span></div><div className="timeline-track"><span className="timeline-track-name">Video 01</span><div className="timeline-clip"><span/> Sequence · 00:18</div></div><div className="timeline-track"><span className="timeline-track-name">Audio 01</span><div className="timeline-audio"><span/> Music bed</div></div></div>
      <div className="preview-caption"><span className="preview-live-dot"/> A closer look at the workspace</div>
    </div>
  );
}

function TypeIcon() { return <span className="preview-type-icon">T</span>; }

function Demo() {
  const [strength, setStrength] = useState(42);
  return (
    <div className="demo-card">
      <div className="demo-art" style={{ filter: `saturate(${0.55 + strength / 100}) contrast(${0.85 + strength / 250}) brightness(${0.88 + strength / 500})` }}>
        <div className="demo-sun"/><div className="demo-hill demo-hill-back"/><div className="demo-hill demo-hill-front"/><div className="demo-subject"><span>STUDIO</span><strong>Make it<br/>stand out.</strong></div>
      </div>
      <div className="demo-controls">
        <div><span className="eyebrow">TRY A QUICK EDIT</span><h3>Find your look.</h3><p>Adjust the sample preview. This is a visual demo, not an export of an uploaded file.</p></div>
        <label className="demo-slider-label" htmlFor="demo-strength"><span>Look intensity</span><strong>{strength}%</strong></label>
        <input id="demo-strength" type="range" min="0" max="100" value={strength} onChange={event => setStrength(Number(event.target.value))}/>
        <div className="demo-slider-ends"><span>Subtle</span><span>Bold</span></div>
        <Link className="button button-primary" href="/photo-editor">Open photo editor <ArrowUpRight size={16}/></Link>
      </div>
    </div>
  );
}

export default function Home() {
  const [yearly, setYearly] = useState(false);
  return (
    <main className="cutline-home">
      <SiteNav/>
      <section className="home-hero content-width">
        <div className="hero-copy">
          <span className="eyebrow"><span className="eyebrow-dot"/> YOUR CREATIVE WORKSPACE</span>
          <h1>Everything you need to make <em>great work.</em></h1>
          <p className="hero-lede">Remove backgrounds, retouch photos, edit video and get creative help with AI — all in your browser, without a desktop install.</p>
          <div className="hero-actions">
            <Link className="button button-primary" href="/photo-editor">Open the editor <ArrowUpRight size={17}/></Link>
            <a className="button button-secondary" href="#how-it-works"><CirclePlay size={17}/> See how it works</a>
          </div>
          <div className="hero-trust"><span><ShieldCheck size={16}/> Runs in your browser</span><span><Zap size={16}/> Free to start</span><span><Layers3 size={16}/> Photo + video tools</span></div>
        </div>
        <div className="hero-product"><EditorPreview/></div>
        <div className="hero-bottom-note"><span>01 — THE CUTLINE WORKSPACE</span><span>PHOTO / VIDEO / AI</span></div>
      </section>

      <section className="logo-strip"><div className="content-width logo-strip-inner"><span>ONE PLACE TO</span><b>EDIT PHOTOS</b><i/><b>SHAPE VIDEO</b><i/><b>ADD CAPTIONS</b><i/><b>EXPLORE IDEAS</b></div></section>

      <section className="section-block content-width" id="features">
        <div className="section-heading"><div><span className="eyebrow">A TOOLKIT THAT WORKS TOGETHER</span><h2>Creative control,<br/><em>without the clutter.</em></h2></div><p>Get practical tools for the work in front of you. Start with an image, build a sequence or ask AI for a useful next step.</p></div>
        <div className="feature-grid">
          {features.map(({icon: Icon,title,copy,tag,className}, index) => (
            <article className={`feature-card ${className}`} key={title}>
              <div className="feature-card-head"><span>{tag}</span><span className="feature-icon"><Icon size={19}/></span></div>
              <div className={`feature-visual visual-${index}`}>
                {index === 0 && <><div className="mini-photo"><span>BEFORE</span><b/><i/></div><div className="mini-photo mini-photo-after"><span>AFTER</span><b/><i/></div></>}
                {index === 1 && <div className="mini-layers"><span/><span/><span/><span/></div>}
                {index === 2 && <div className="mini-timeline"><span/><span/><span/></div>}
                {index === 3 && <div className="mini-wave">{Array.from({length:28},(_,i)=><i key={i} style={{height:`${14 + ((i*17)%43)}px`}}/>)}</div>}
                {index === 4 && <div className="mini-chat"><span>What mood suits this image?</span><b><Sparkles size={13}/> Try a warm editorial look.</b></div>}
                {index === 5 && <div className="mini-flow"><span>PHOTO</span><ArrowRight size={15}/><span>EDIT</span><ArrowRight size={15}/><span>SHARE</span></div>}
              </div>
              <h3>{title}</h3><p>{copy}</p>
              <Link href={index === 2 || index === 3 ? "/video-editor" : "/photo-editor"} className="feature-link">Explore tool <ArrowUpRight size={15}/></Link>
            </article>
          ))}
        </div>
      </section>

      <section className="how-section" id="how-it-works"><div className="content-width">
        <div className="section-heading"><div><span className="eyebrow">A SIMPLE WAY TO START</span><h2>From first idea<br/>to <em>finished frame.</em></h2></div><p>Keep the process clear. Bring in your material, make the changes that matter and export when you're ready.</p></div>
        <div className="steps-grid">
          <article className="step-card"><span className="step-number">01</span><div className="step-visual upload-visual"><div><ImageIcon size={24}/><span>Drop an image or video</span><small>Choose a file to begin</small></div></div><h3>Bring your project in</h3><p>Open the photo or video workspace and choose the file you want to work on.</p></article>
          <article className="step-card"><span className="step-number">02</span><div className="step-visual edit-visual"><div><WandSparkles size={22}/><span>Make it yours</span><small>Tools + creative guidance</small></div></div><h3>Edit with intention</h3><p>Use layers, transforms, timeline controls and AI guidance to shape the result.</p></article>
          <article className="step-card"><span className="step-number">03</span><div className="step-visual export-visual"><div><Check size={23}/><span>Ready to share</span><small>Your finished creative</small></div></div><h3>Export your work</h3><p>Review your project and use the available export controls for your format.</p></article>
        </div>
      </div></section>

      <section className="section-block content-width" id="demo"><div className="section-heading"><div><span className="eyebrow">A LITTLE HANDS-ON</span><h2>Try a look.<br/><em>Find a direction.</em></h2></div><p>Experiment with a sample visual before opening the full editor. No sign-in is needed for this small on-page demo.</p></div><Demo/></section>

      <section className="usecase-section"><div className="content-width">
        <div className="section-heading"><div><span className="eyebrow">MADE FOR THE THINGS YOU MAKE</span><h2>One studio.<br/><em>Many formats.</em></h2></div><p>Start from the kind of content you need to make, then choose the workspace that fits.</p></div>
        <div className="usecase-grid">
          <Link href="/photo-editor" className="usecase-card usecase-product"><span>01 / PRODUCT PHOTOS</span><div className="usecase-product-art"><div/></div><strong>Product imagery</strong><small>Clean up, crop and refine</small></Link>
          <Link href="/photo-editor" className="usecase-card usecase-social"><span>02 / SOCIAL POSTS</span><div className="social-stack"><i/><i/><i/></div><strong>Social content</strong><small>Build a visual post</small></Link>
          <Link href="/photo-editor" className="usecase-card usecase-thumb"><span>03 / VIDEO THUMBNAILS</span><div className="thumb-art"><b>MAKE<br/>THE<br/>FRAME.</b></div><strong>Video thumbnails</strong><small>Make the first frame count</small></Link>
          <Link href="/video-editor" className="usecase-card usecase-reels"><span>04 / SHORT-FORM VIDEO</span><div className="reel-art"><div><Play size={20}/></div><i/><i/><i/></div><strong>Reels and clips</strong><small>Shape a short story</small></Link>
        </div>
      </div></section>

      <section className="section-block content-width" id="why-cutline"><div className="section-heading"><div><span className="eyebrow">A CLEAR-EYED COMPARISON</span><h2>Why work in<br/><em>Cutline?</em></h2></div><p>Cutline is a focused, evolving browser editor. Here's what it offers today, without pretending every professional feature is already here.</p></div>
        <div className="comparison-wrap"><table className="comparison-table"><thead><tr><th>What matters</th><th>Cutline</th><th>Traditional desktop workflow</th></tr></thead><tbody><tr><td>Get started</td><td><Check size={16}/> Open in a browser</td><td>Usually install an app</td></tr><tr><td>Photo + video tools</td><td><Check size={16}/> Separate workspaces</td><td>Often separate applications</td></tr><tr><td>Layer-based photo editing</td><td><Check size={16}/> Core tools available</td><td>Depends on the application</td></tr><tr><td>Advanced pro workflows</td><td>Still developing</td><td>Established specialist tools</td></tr><tr><td>AI-assisted guidance</td><td><Check size={16}/> Cutline AI assistant</td><td>Varies by application</td></tr></tbody></table></div>
      </section>

      <section className="pricing-section" id="pricing"><div className="content-width">
        <div className="section-heading"><div><span className="eyebrow">SIMPLE, TRANSPARENT PLANS</span><h2>Room to start.<br/><em>Space to grow.</em></h2></div><p>Plan details are placeholders while Cutline's final packaging is being defined. No placeholder price is presented as a live offer.</p></div>
        <div className="pricing-toggle" role="group" aria-label="Billing period"><button type="button" className={!yearly?"is-active":""} onClick={()=>setYearly(false)}>Monthly</button><button type="button" className={yearly?"is-active":""} onClick={()=>setYearly(true)}>Yearly <span>Placeholder</span></button></div>
        <div className="pricing-grid">
          <article className="price-card"><span className="price-label">FREE</span><h3>Explore Cutline</h3><p>For trying the creative workspace and getting started.</p><div className="price-value">Free <small>to start</small></div><ul><li><Check size={16}/> Browser-based editor access</li><li><Check size={16}/> Photo and video workspaces</li><li><Check size={16}/> Core editing tools</li><li><Check size={16}/> AI assistant availability may vary</li></ul><Link className="button button-secondary" href="/photo-editor">Start creating <ArrowRight size={16}/></Link></article>
          <article className="price-card price-card-pro"><span className="price-label">PRO · PLACEHOLDER</span><h3>Make more room</h3><p>A future plan concept for creators who need more capacity.</p><div className="price-value">{yearly?"$—":"$—"} <small>/ {yearly?"year":"month"} · not a live price</small></div><ul><li><Check size={16}/> Everything in Free</li><li><Check size={16}/> Proposed expanded AI usage</li><li><Check size={16}/> Proposed premium export options</li><li><Check size={16}/> Proposed project conveniences</li></ul><a className="button button-primary" href="mailto:hello@cutline.app?subject=Cutline%20Pro%20updates">Ask about Pro <ArrowUpRight size={16}/></a></article>
        </div>
        <p className="pricing-note">Pro features and prices are illustrative placeholders, not an active subscription offer.</p>
      </div></section>

      <section className="section-block content-width faq-section" id="faq"><div className="section-heading"><div><span className="eyebrow">GOOD TO KNOW</span><h2>Questions,<br/><em>answered.</em></h2></div><p>Want to know whether Cutline fits your workflow? Start here, or get in touch with a specific question.</p></div>
        <div className="faq-list">{faqs.map(([question,answer])=><details className="faq-item" key={question}><summary>{question}<ChevronDown size={18}/></summary><p>{answer}</p></details>)}</div>
      </section>

      <section className="final-cta content-width"><div className="final-cta-panel"><div><span className="eyebrow">YOUR NEXT PROJECT STARTS HERE</span><h2>Make the idea<br/><em>real.</em></h2><p>Open Cutline and get straight to the creative work.</p></div><div className="final-cta-actions"><Link className="button button-primary" href="/photo-editor">Open the editor <ArrowUpRight size={17}/></Link><Link className="button button-secondary" href="/video-editor">Explore video <ArrowRight size={16}/></Link></div></div></section>

      <footer className="home-footer" id="contact"><div className="content-width footer-main"><div className="footer-brand"><Link href="/" className="footer-wordmark"><span><Scissors size={17}/></span> cutline<span className="footer-dot">.</span></Link><p>A focused creative studio for photos, video and ideas.</p></div><div className="footer-column"><b>Product</b><Link href="/photo-editor">Photo editor</Link><Link href="/video-editor">Video editor</Link><a href="#features">Features</a><a href="#pricing">Pricing</a></div><div className="footer-column"><b>Explore</b><a href="#how-it-works">How it works</a><a href="#demo">Interactive demo</a><a href="#faq">FAQ</a><Link href="/about">About Cutline</Link></div><div className="footer-column"><b>Legal & contact</b><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link><a href="mailto:hello@cutline.app">Contact</a></div></div><div className="content-width footer-bottom"><span>© {new Date().getFullYear()} Cutline. All rights reserved.</span><span>Made for the next thing you create.</span></div></footer>
    </main>
  );
}
