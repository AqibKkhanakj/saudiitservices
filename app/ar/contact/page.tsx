import { createArMetadata } from "@/lib/seo-ar";
import { siteConfig } from "@/lib/site";
import { assetPath } from "@/lib/asset";
import { ArActions } from "@/components/ar/ArBlocks";
import { OfficeMap } from "@/components/sections/OfficeMap";
import { PageHero } from "@/components/sections/PageHero";
import { Container } from "@/components/ui/Container";

export const metadata = createArMetadata(
  "تواصل معنا واطلب استشارة تقنية",
  "تواصل معنا في الرياض أو الخبر لطلب استشارة أو عرض سعر لموقع أو تطبيق أو نظام لشركتك.",
  "/contact/",
);

export default function Page() {
  return (
    <>
      <PageHero title="تواصل معنا" description="أرسل لنا احتياجك عبر واتساب أو الهاتف أو البريد الإلكتروني." breadcrumbs={[{ name: "الرئيسية", href: "/ar/" }, { name: "تواصل معنا" }]}>
        <ArActions />
      </PageHero>
      <Container className="space-y-4 py-14 leading-8 text-muted">
        <p>
          الهاتف:{" "}
          {siteConfig.phones.map((phone, index) => (
            <span key={phone.tel}>
              {index > 0 ? " / " : null}
              <a className="font-semibold text-navy" href={`tel:${phone.tel}`}><bdi dir="ltr">{phone.display}</bdi></a>
            </span>
          ))}
        </p>
        <p>
          البريد الإلكتروني:{" "}
          {[siteConfig.email, siteConfig.surveyEmail].map((email, index) => (
            <span key={email}>
              {index > 0 ? " / " : null}
              <a className="font-semibold text-navy" href={`mailto:${email}`}><bdi>{email}</bdi></a>
            </span>
          ))}
        </p>
        <p><a className="font-semibold text-navy underline" href={assetPath("/ar/quote/")}>نموذج طلب عرض السعر</a></p>
      </Container>
      <Container className="pb-16">
        <OfficeMap lang="ar" titles={["المكتب الرئيسي – الرياض", "مكتب المنطقة الشرقية – الخبر"]} />
      </Container>
    </>
  );
}
