import "./globals.css";
import { Inter, JetBrains_Mono } from "next/font/google";
import type { Metadata, Viewport } from "next";
import { ClerkProvider } from "@clerk/nextjs";
import Assistant from "@/components/Assistant";
const inter=Inter({subsets:["latin"],variable:"--font-sans",display:"swap"});
const mono=JetBrains_Mono({subsets:["latin"],variable:"--font-mono",display:"swap"});
const siteUrl="https://cutline-gamma.vercel.app";
export const metadata:Metadata={
 metadataBase:new URL(siteUrl),title:{default:"Cutline — AI photo & video editor",template:"%s | Cutline"},
 description:"Edit photos and videos with AI, right in your browser. Remove backgrounds, retouch images, create videos and get creative help in one studio.",
 applicationName:"Cutline",alternates:{canonical:"/"},
 openGraph:{type:"website",url:siteUrl,siteName:"Cutline",title:"Cutline — AI photo & video editor",description:"A focused creative studio for photo editing, video creation and AI-assisted workflows."},
 twitter:{card:"summary_large_image",title:"Cutline — AI photo & video editor",description:"Edit photos and videos with AI, right in your browser."},
 robots:{index:true,follow:true},manifest:"/manifest.json",icons:{icon:"/icon.svg",apple:"/icon.svg"},
 appleWebApp:{capable:true,statusBarStyle:"black-translucent",title:"Cutline"}
};
export const viewport:Viewport={themeColor:"#f7f8fc",colorScheme:"light dark",width:"device-width",initialScale:1,viewportFit:"cover"};
export default function RootLayout({children}:{children:React.ReactNode}){
 return <ClerkProvider><html lang="en" className={inter.variable+" "+mono.variable}><body>{children}<Assistant/></body></html></ClerkProvider>;
}