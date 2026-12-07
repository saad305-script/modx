import Header from "@/components/Header";
import {supabase} from "@/lib/supabase";
import {notFound} from "next/navigation";
export default async function ToolPage({params}:{params:Promise<{slug:string}>}){
 const {slug}=await params;if(!supabase)notFound();
 const {data:t}=await supabase.from("tools").select("*").eq("slug",slug).eq("published",true).single();if(!t)notFound();
 return <><Header/><main className="wrap section"><span className="pill">{t.category}</span><h1 style={{fontSize:42}}>{t.name}</h1><p className="muted" style={{maxWidth:760}}>{t.description}</p><article className="card" style={{maxWidth:800,marginTop:24}}><h2>الموقع الرسمي</h2><a className="btn" href={t.official_url} target="_blank" rel="noreferrer">زيارة الأداة ↗</a>{t.tutorial&&<><hr style={{borderColor:"var(--line)",margin:"26px 0"}}/><h2>شرح الاستخدام</h2><p style={{whiteSpace:"pre-wrap",lineHeight:2}}>{t.tutorial}</p></>}{t.tiktok_url&&<p style={{marginTop:24}}><a className="btn alt" href={t.tiktok_url} target="_blank" rel="noreferrer">مشاهدة شرح تيك توك</a></p>}</article></main></>;
}