"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { SignInButton, useAuth } from "@clerk/nextjs";
import { SlidersHorizontal, WandSparkles, Crop, Image as ImageIcon, Type, Palette, Layers, Download } from "lucide-react";
import { COST } from "../lib/pricing";
import Editor, { type Bg } from "./Editor";

const MAX_SIDE = 1800;
type Mode = "cutout" | "color" | "gradient" | "image" | "ai";
const MODES: [Mode, string][] = [["cutout", "Transparent"], ["color", "Color"], ["gradient", "Gradient"], ["image", "My image"], ["ai", "AI prompt"]];

const BACKGROUND_PRESETS = [
  { name: "Passport white", color: "#ffffff", note: "Clean white" },
  { name: "Soft white", color: "#f5f5f2", note: "Warm off-white" },
  { name: "Passport blue", color: "#dcecf7", note: "Pale blue" },
  { name: "Studio grey", color: "#d9dde2", note: "Neutral grey" },
  { name: "Sky blue", color: "#9dc9e8", note: "Soft blue" },
  { name: "Classic red", color: "#c92e3b", note: "Bold red" },
  { name: "Deep navy", color: "#172d4d", note: "Dark blue" },
  { name: "Mint", color: "#cceee0", note: "Soft mint" },
];


async function shrink(file: File): Promise<File> {
  if (!file.type.startsWith("image/")) throw new Error("Choose an image file.");
  if (file.size > 20 * 1024 * 1024) throw new Error("That image is too large. Choose a file under 20 MB.");

  const bmp = await createImageBitmap(file);
  try {
    const scale = Math.min(1, MAX_SIDE / Math.max(bmp.width, bmp.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(bmp.width * scale));
    canvas.height = Math.max(1, Math.round(bmp.height * scale));
    const context = canvas.getContext("2d");
    if (!context) throw new Error("Your browser could not prepare this image.");
    context.fillStyle = "#fff";
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.drawImage(bmp, 0, 0, canvas.width, canvas.height);
    const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/jpeg", 0.88));
    if (!blob) throw new Error("Could not process this image. Try another file.");
    return new File([blob], "photo.jpg", { type: "image/jpeg" });
  } finally {
    bmp.close();
  }
}

async function call(url: string, body: FormData): Promise<Blob> {
  const r = await fetch(url, { method: "POST", body });
  if (!r.ok) { const j = await r.json().catch(() => ({})); throw new Error(j.error || "Request failed. Try a smaller image."); }
  const contentType = r.headers.get("content-type") || "";
  if (!contentType.startsWith("image/")) throw new Error("The image service returned an unexpected response. Please try again.");
  const left = r.headers.get("X-Credits-Left");
  if (left) window.dispatchEvent(new CustomEvent("cutline:credits-updated", { detail: Number(left) }));
  return r.blob();
}

export default function Studio() {
  const { isSignedIn } = useAuth();
  const [guestCredits, setGuestCredits] = useState<number | null>(null);

  useEffect(() => {
    let active = true;
    const load = async () => {
      try {
        const response = await fetch("/api/credits", { cache: "no-store" });
        if (response.ok) {
          const data = await response.json();
          if (active && data.guest) setGuestCredits(Number(data.credits));
        }
      } catch { /* Guest balance will be refreshed on the next visit. */ }
    };
    void load();
    const update = (event: Event) => {
      const value = (event as CustomEvent<number>).detail;
      if (typeof value === "number" && Number.isFinite(value)) setGuestCredits(value);
    };
    window.addEventListener("cutline:credits-updated", update);
    return () => { active = false; window.removeEventListener("cutline:credits-updated", update); };
  }, [isSignedIn]);
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState("");
  const [mode, setMode] = useState<Mode>("cutout");
  const [color, setColor] = useState("#0d1117");
  const [color2, setColor2] = useState("#3dffb0");
  const [bgFile, setBgFile] = useState<File | null>(null);
  const [cutBlob, setCutBlob] = useState<Blob | null>(null);
  const [flatBlob, setFlatBlob] = useState<Blob | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const cutSrc = useRef<File | null>(null);
  const previewUrl = useRef("");

  useEffect(() => () => {
    if (previewUrl.current) URL.revokeObjectURL(previewUrl.current);
  }, []);

  async function pick(f?: File) {
    if (!f) return;
    setError(""); setCutBlob(null); setFlatBlob(null); cutSrc.current = null;
    try {
      const s = await shrink(f);
      const nextUrl = URL.createObjectURL(s);
      if (previewUrl.current) URL.revokeObjectURL(previewUrl.current);
      previewUrl.current = nextUrl;
      setFile(s);
      setPreview(nextUrl);
      setBgFile(null);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not read that image.");
    }
  }

  async function useSample(url: string, name: string) {
    setError("");
    try {
      const response = await fetch(url);
      if (!response.ok) throw new Error("Could not load this sample. Try uploading your own photo.");
      const blob = await response.blob();
      await pick(new File([blob], name + ".jpg", { type: blob.type || "image/jpeg" }));
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not load sample image.");
    }
  }

  async function run() {
    if (!file) return;
    setBusy(true); setError("");
    try {
      if (mode === "ai") {
        // Open the original image in the editor. The user paints the exact
        // background area and submits it to the working Cloudflare inpainting route.
        setFlatBlob(file);
      } else {
        const f = new FormData(); f.append("image", file);
        setCutBlob(await call("/api/cutout", f)); cutSrc.current = file;
      }
    } catch (e) { setError(e instanceof Error ? e.message : "Something went wrong."); }
    finally { setBusy(false); }
  }

  const bg: Bg = useMemo(() => {
    if (mode === "color") return { kind: "color", color };
    if (mode === "gradient") return { kind: "gradient", color, color2 };
    if (mode === "image" && bgFile) return { kind: "image", image: bgFile };
    return { kind: "none" };
  }, [mode, color, color2, bgFile]);

  // Open the full editor as soon as a photo is selected; processed cut-out/AI results take priority when available.
  const base = mode === "ai" ? (flatBlob ?? file) : (cutBlob ?? file);
  const editorFlat = mode === "ai" || !cutBlob;
  const ready = mode !== "ai" && !!cutBlob && cutSrc.current === file; // cut-out done: switching backgrounds is free and instant

  return (
    <section className="studio">
      <div className="studio-intake-grid">
      <label
        className="drop"
        onDragOver={(event) => event.preventDefault()}
        onDrop={(event) => { event.preventDefault(); void pick(event.dataTransfer.files?.[0]); }}
      >
        <input type="file" accept="image/jpeg,image/png,image/webp" hidden onChange={(e) => { void pick(e.target.files?.[0]); e.currentTarget.value = ""; }} />
        <span className="drop-icon">＋</span>
        <b>{file ? "Change photo" : "Upload a photo to start creating"}</b>
        <small>{file ? file.name : "Choose a photo · JPG, PNG or WebP"}</small>
      </label>
      <div className="sample-entry">
        <div><b>Want to try Cutline first?</b><small>Explore the editor with a sample photo.</small></div>
        <div className="sample-entry-grid">
          <button type="button" onClick={() => void useSample("https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=1200&auto=format&fit=crop&q=85", "portrait-sample")}><img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=320&auto=format&fit=crop&q=75" loading="lazy" decoding="async" alt="Sample photo" /><span>Portrait</span></button>
          <button type="button" onClick={() => void useSample("https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1200&auto=format&fit=crop&q=85", "landscape-sample")}><img src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=160&auto=format&fit=crop&q=70" alt="" /><span>Landscape</span></button>
          <button type="button" onClick={() => void useSample("https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=1200&auto=format&fit=crop&q=85", "product-sample")}><img src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=160&auto=format&fit=crop&q=70" alt="" /><span>Product</span></button>
        </div>
      </div>
      </div>

      {file && (
        <>
        <div className="tabs" role="tablist">
          {MODES.map(([m, label]) => (
            <button type="button" key={m} role="tab" aria-selected={mode === m} aria-disabled={!file} disabled={!file} className={mode === m ? "on" : ""} onClick={() => setMode(m)}>{label}</button>
          ))}
        </div>
  
        {(mode === "color" || mode === "gradient") && (
          <div className="background-picker">
            <div className="background-picker-heading">
              <b>Ready-made backgrounds</b>
              <small>Choose a clean backdrop, or fine-tune the colour below.</small>
            </div>
            <div className="background-preset-grid">
              {BACKGROUND_PRESETS.map((preset) => (
                <button
                  type="button"
                  key={preset.name}
                  className={mode === "color" && color.toLowerCase() === preset.color ? "selected" : ""}
                  onClick={() => { setMode("color"); setColor(preset.color); }}
                  aria-pressed={mode === "color" && color.toLowerCase() === preset.color}
                >
                  <i style={{ background: preset.color }} />
                  <span><b>{preset.name}</b><small>{preset.note}</small></span>
                </button>
              ))}
            </div>
            <div className="chips">
              <label className="background-custom-label">Custom colour <input aria-label="Custom background colour" type="color" value={color} onChange={(e) => { setMode("color"); setColor(e.target.value); }} /></label>
              {mode === "gradient" && <label className="background-custom-label">Second colour <input aria-label="Second gradient colour" type="color" value={color2} onChange={(e) => setColor2(e.target.value)} /></label>}
            </div>
          </div>
        )}
        {mode === "image" && <label className="background-custom-label">Choose background image <input aria-label="Background image" type="file" accept="image/jpeg,image/png,image/webp" disabled={!file} onChange={async (e) => {
          const selected = e.target.files?.[0];
          e.currentTarget.value = "";
          if (!selected) return;
          try { setBgFile(await shrink(selected)); setError(""); }
          catch (reason) { setError(reason instanceof Error ? reason.message : "Could not read that background image."); }
        }} /></label>}
        {mode === "ai" && <p className="editor-hint">Open the editor, activate the AI mask brush, paint over the background area you want to replace, then describe the new background in the AI image editor.</p>}
  
        {!isSignedIn && <p className="editor-hint">{guestCredits === null ? "3 free guest credits included" : `${guestCredits} free guest credit${guestCredits === 1 ? "" : "s"} remaining`} · No account needed</p>}
        <button className="go" onClick={run} disabled={!file || busy || ready || (!isSignedIn && guestCredits === 0)}>
          {busy ? "Opening editor…" : mode === "ai" ? "Open AI background editor" : ready ? "Cut-out ready: edit below" : `Remove background (${COST.cutout} credit)`}
        </button>
        {!isSignedIn && guestCredits === 0 && <div className="editor-hint"><strong>Your free trial is complete.</strong> Sign in to keep using Cutline.
          <SignInButton mode="modal"><button className="go" type="button">Sign in to continue</button></SignInButton>
        </div>}
  
        </>
      )}
      {error && <p className="err" role="alert">{error}</p>}

      {preview && !base && <figure><figcaption>INPUT</figcaption><img src={preview} alt="Original" /></figure>}
      {file && base ? <div className="studio-editor-ready"><div className="studio-editor-heading"><div><span className="tool-kicker">PHOTO STUDIO / WORKSPACE</span><h3>Your editing workspace</h3><p>All tools are ready. Changes update the canvas as you work.</p></div><span className="studio-active-status"><i /> ACTIVE</span></div><Editor base={base} flat={editorFlat} bg={bg} /></div> : <div className="photo-editor-shell"><div className="photo-editor-toolbar"><div><b>Untitled design</b><span>Upload a photo to activate your editing tools.</span></div><span className="editor-status-pill">Waiting for photo</span></div><div className="photo-editor-layout"><aside className="photo-tool-rail" aria-label="Photo tools"><b>TOOLS</b>{[{name:"Adjust",icon:SlidersHorizontal},{name:"Retouch",icon:WandSparkles},{name:"Crop",icon:Crop},{name:"Background",icon:ImageIcon},{name:"Text",icon:Type},{name:"Filters",icon:Palette},{name:"Layers",icon:Layers},{name:"Export",icon:Download}].map(({name,icon:Icon})=><button key={name} type="button" disabled><Icon size={16} aria-hidden="true"/>{name}</button>)}</aside><div className="photo-canvas-stage"><div className="photo-empty-card"><span className="photo-upload-icon">↑</span><h3>Your canvas is ready</h3><p>Drop a photo here, or use the upload button above to begin editing.</p><label className="button button-primary">Choose a photo<input type="file" accept="image/jpeg,image/png,image/webp" hidden onChange={e=>{void pick(e.target.files?.[0]);e.currentTarget.value="";}}/></label><small>JPG, PNG or WebP · Up to 20 MB</small></div></div><aside className="photo-properties"><b>PROPERTIES</b><h4>Nothing selected</h4><p>Upload a photo to see adjustment controls, layer settings and export options here.</p><div className="property-skeleton"><i/><i/><i/><i/></div></aside></div></div>}
    </section>
  );
}
