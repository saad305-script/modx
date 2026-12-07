import Header from "@/components/Header";
import AdminForm from "@/components/AdminForm";
export default function Admin(){return <><Header/><main className="wrap section"><div className="eyebrow">PRIVATE ADMIN</div><h1>لوحة التحكم</h1><p className="muted">سجّل الدخول بحساب المشرف لإضافة الأدوات وشروحاتها.</p><AdminForm/></main></>}