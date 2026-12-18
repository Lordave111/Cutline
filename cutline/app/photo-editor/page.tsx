import type {Metadata} from "next";
import Link from "next/link";
import SiteNav from "@/components/SiteNav";
import Studio from "@/components/Studio";
import {ArrowLeft,Image as ImageIcon} from "lucide-react";
export const metadata:Metadata={title:"Photo editor",description:"Retouch photos, remove backgrounds and create polished images with Cutline."};
export default function PhotoEditorPage(){return <main className="editor-route"><SiteNav/><div className="editor-route-wrap"><Link href="/" className="back-link"><ArrowLeft size={15}/> Back to Cutline</Link><div className="editor-route-heading"><div><div className="eyebrow"><ImageIcon size={14}/> Photo workspace</div><h1>Make every image <span>feel finished.</span></h1><p>Upload a photo or choose a sample to start editing. Your creative tools are ready when you are.</p></div></div><Studio/></div></main>}