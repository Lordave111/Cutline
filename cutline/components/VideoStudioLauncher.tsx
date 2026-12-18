"use client";
import dynamic from "next/dynamic";
const VideoStudio=dynamic(()=>import("./VideoStudio"),{ssr:false,loading:()=> <div className="video-loading" role="status" aria-label="Loading video editor"><span className="loading-skeleton"><i/><i/><i/></span><span>Preparing your editing workspace</span></div>});
export default function VideoStudioLauncher(){
 return <section className="motion-section reference-motion" id="motion"><VideoStudio/></section>;
}
