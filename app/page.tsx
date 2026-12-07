import Link from "next/link";
import Header from "@/components/Header";
import { supabase } from "@/lib/supabase";

const categories=[["🤖","AI Agents","وكلاء الذكاء الاصطناعي"],["🎨","AI Image","توليد الصور"],["🎬","AI Video","صناعة الفيديو"],["🎙️","AI Voice","توليد الأصوات"],["💻","AI Coding","البرمجة"],["⚡","AI Automation","الأتمتة"]];
export default async function Home(){
 let tools:any[]=[];
 if(supabase){const {data}=await supabase.from("tools").select("name,slug,description,category").eq("published",true).order("created_at",{ascending:false}).limit(12);tools=data||[];}
 return <><Header/><main className="wrap">
 <section className="hero"><div className="eyebrow">YOUR AI TOOL DIRECTORY</div><h1>اكتشف أدوات الذكاء الاصطناعي <span style={{color:"var(--accent)"}}>في مكان واحد</span></h1><p className="muted">روابط الأدوات التي نشرحها، مع شروحات تساعدك على البدء.</p><form className="search" action="/search"><input name="q" placeholder="ابحث باسم الأداة أو التصنيف..."/><button className="btn">بحث</button></form></section>
 <section className="section" id="categories"><h2>استكشف التصنيفات</h2><p className="muted">اختر المجال الذي تبحث عنه</p><div className="grid">{categories.map(([ico,name,ar])=><Link className="card" href={"/search?category="+encodeURIComponent(name)} key={name}><div className="icon">{ico}</div><h3 dir="ltr" style={{textAlign:"right"}}>{name}</h3><p>{ar}</p></Link>)}</div></section>
 <section className="section"><h2>أحدث الأدوات</h2><p className="muted">الأدوات التي تمت إضافتها إلى المكتبة</p>{tools.length?<div className="grid">{tools.map(t=><article className="card" key={t.slug}><span className="pill">{t.category}</span><h3>{t.name}</h3><p>{t.description}</p><Link className="btn alt" href={"/tools/"+t.slug}>عرض التفاصيل ←</Link></article>)}</div>:<div className="card"><h3>قريبًا: أول مجموعة أدوات</h3><p>ستظهر الأدوات هنا بعد ربط قاعدة البيانات وإضافتها من لوحة الإدارة.</p></div>}</section>
 </main><footer className="footer"><div className="wrap">AI HUB. — دليل مستقل لأدوات الذكاء الاصطناعي.</div></footer></>;
}