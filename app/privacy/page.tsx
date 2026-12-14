import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "@/lib/site";

export const metadata: Metadata = { title: "سياسة الخصوصية وإخلاء المسؤولية" };

export default function Privacy() {
  return (
    <main className="bg-cream py-16">
      <div className="mx-auto max-w-3xl px-4 leading-8 text-ink/80 sm:px-6">
        <Link href="/" className="text-sm text-cta">← الرئيسية</Link>
        <h1 className="mt-4 text-3xl font-bold text-deep">سياسة الخصوصية وإخلاء المسؤولية</h1>
        <h2 className="mt-8 text-xl font-bold text-deep">من نحن</h2>
        <p>هذا الموقع يديره فريق تسويق ومبيعات عقاري مستقل يسوّق مشروعات معمار المرشدي (Morshedy Group)، وليس الموقع الرسمي للمطور. جميع العلامات التجارية والأسماء والصور ملك لأصحابها.</p>
        <h2 className="mt-8 text-xl font-bold text-deep">البيانات التي نجمعها</h2>
        <p>عند تسجيلك نجمع الاسم ورقم الموبايل والمشروع ونوع الوحدة التي تهتم بها، بالإضافة لبيانات المصدر الإعلاني (مثل UTM و gclid) لقياس أداء الحملات.</p>
        <h2 className="mt-8 text-xl font-bold text-deep">كيف نستخدمها</h2>
        <p>نستخدم بياناتك فقط للتواصل معك بخصوص طلبك وإرسال الأسعار والعروض، ولا نبيعها لأي طرف ثالث.</p>
        <h2 className="mt-8 text-xl font-bold text-deep">الكوكيز والإعلانات</h2>
        <p>نستخدم ملفات تعريف الارتباط وأدوات قياس مثل Google Ads لتحسين تجربتك وقياس الإعلانات. يمكنك تعطيل الكوكيز من إعدادات المتصفح.</p>
        <h2 className="mt-8 text-xl font-bold text-deep">إخلاء المسؤولية</h2>
        <p>الأسعار والمساحات وأنظمة السداد المعروضة استرشادية وقابلة للتغيير في أي وقت حسب سياسة المطور والوحدات المتاحة، والصور والتصميمات للتوضيح فقط. العقد الرسمي مع المطور هو المرجع النهائي.</p>
        <h2 className="mt-8 text-xl font-bold text-deep">تواصل</h2>
        <p>لأي استفسار أو لطلب حذف بياناتك: <a href={`tel:${SITE.phoneIntl}`} dir="ltr" className="font-bold text-cta">{SITE.phone}</a></p>
      </div>
    </main>
  );
}
