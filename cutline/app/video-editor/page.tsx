import type {Metadata} from "next";
import Link from "next/link";
import SiteNav from "@/components/SiteNav";
import VideoStudioLauncher from "@/components/VideoStudioLauncher";
import {ArrowLeft,Clapperboard} from "lucide-react";
export const metadata:Metadata={title:"Video editor",description:"Create and refine videos in Cutline's browser-based video studio."};
export default function VideoEditorPage(){return <main className="editor-route"><SiteNav/><div className="editor-route-wrap video-route-wrap"><Link href="/" className="back-link"><ArrowLeft size={15}/> Back to Cutline</Link><div className="editor-route-heading"><div><div className="eyebrow"><Clapperboard size={14}/> Video workspace</div><h1>Bring your story <span>into motion.</span></h1><p>Shape clips, add titles and sound, then refine the final cut in one focused workspace.</p></div></div><VideoStudioLauncher/></div></main>}