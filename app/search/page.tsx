import Header from "@/components/Header";
import {supabase} from "@/lib/supabase";
import Link from "next/link";
export default async function Search({searchParams}:{searchParams:Promise<{q?:string;category?:string}>}){
 const p=await searchParams;const q=(p.q||"").trim();const cat=p.category||"";let rows:any[]=[];
 if(supabase){let query=supabase.from("tools").select("name,slug,description,category").eq("published",true);if(cat)query=query.eq("category",cat);if(q)query=query.or("name.ilike.%"+q+"%,name_en.ilike.%"+q+"%,description.ilike.%"+q+"%");const {data}=await query;rows=data||[];}
 return <><Header/><main className="wrap section"><h1>البحث عن الأدوات</h1><form className="search" action="/search"><input name="q" defaultValue={q} placeholder="اكتب اسم الأداة..."/><button className="btn">بحث</button></form><p className="muted">{cat||q||"جميع الأدوات"}</p>{rows.length?<div className="grid">{rows.map(t=><article className="card" key={t.slug}><span className="pill">{t.category}</span><h3>{t.name}</h3><p>{t.description}</p><Link className="btn alt" href={"/tools/"+t.slug}>التفاصيل</Link></article>)}</div>:<div className="card"><h3>لا توجد نتائج</h3><p>لم تتم إضافة أدوات منشورة بعد، أو لا توجد نتائج مطابقة.</p></div>}</main></>;
}