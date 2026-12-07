# AI HUB — دليل أدوات الذكاء الاصطناعي

مشروع Next.js بواجهة عربية داكنة وبرتقالية، مع تصنيفات وبحث وصفحات أدوات وربط Supabase.

## الإعداد
1. ثبّت Node.js 20 أو أحدث.
2. نفّذ `npm install`.
3. انسخ `.env.example` إلى `.env.local` وأدخل بيانات Supabase.
4. شغّل `supabase/schema.sql` من SQL Editor في Supabase.
5. نفّذ `npm run dev`.

## الأمان
لوحة الإدارة لم تُفعّل بعد. يجب إضافة Supabase Auth وحماية عمليات الكتابة على الخادم قبل النشر. لا تضع Service Role Key في متغير يبدأ بـ NEXT_PUBLIC.
