# موقع فريق النيردز — مشروع البرمجة

موقع تفاعلي لبحث «تصميم تجربة المستخدم والتحسين التكراري للمواقع».
مبني بـ Vite + React + TypeScript، وتنسيق CSS عادي، واجهة عربية من اليمين للشمال، ومتظبط على الموبايل الأول.

## التشغيل محليًا

```bash
npm install
npm run dev
```

بيفتح على `http://localhost:5173`.

## البناء

```bash
npm run build
npm run preview
```

الملفات الجاهزة بتطلع في مجلد `dist`.

## النشر على GitHub Pages

1. اعمل ريبو جديد على GitHub وارفع المشروع:

```bash
git init
git add .
git commit -m "موقع فريق النيردز"
git branch -M main
git remote add origin https://github.com/<اسمك>/<اسم-الريبو>.git
git push -u origin main
```

2. من صفحة الريبو: **Settings → Pages → Build and deployment → Source** واختار **GitHub Actions**.
3. أي `push` على `main` بيبني وينشر لوحده من خلال `.github/workflows/deploy.yml`.
4. اللينك بيبقى `https://<اسمك>.github.io/<اسم-الريبو>/`.

المشروع متظبط على `base: './'` في `vite.config.js`، فبيشتغل على GitHub Pages من غير أي تعديل.

## الملفات

```
src/
  App.tsx        الهيكل: الغلاف، العنوان، شريط المحاور، أزرار السابق/التالي
  content.ts     كل النصوص والأرقام والأسماء في ملف واحد
  sections.tsx   محتوى المحاور العشرة
  ui.tsx         المكوّنات والرسوم والتفاعلات (العربية، مسار الطلب، PDCA، CRAP)
  kit.tsx        مكوّنات صغيرة بديلة (الإطار، الجدول البياني، الروابط)
  style.css      كل التنسيقات
  fonts/         خطوط عربية مرفقة مع المشروع
public/
  nrdz-research.pdf   البحث كامل
pdf/
  research.html  مصدر ملف البحث (بيتحول PDF بطباعة المتصفح)
```

## إزاي تعدّل

- **نص أو رقم أو اسم عضو:** من `src/content.ts` فقط.
- **شكل أو لون:** من `src/style.css`. كل الكلاسات بتبدأ بـ `nrdz-` عشان متتعارضش.
- **ملف البحث PDF:** عدّل `pdf/research.html` واطبعه PDF من كروم، وبعدها حطّه في `public/nrdz-research.pdf`.
- **أرقام النتايج:** في `content.ts`، عند `metrics` و`pdcaLoop`.

فريق النيردز · فصل 2 - 3 · مدرسة جمصة شرق الثانوية المشتركة · إدارة كفر البطيخ التعليمية
