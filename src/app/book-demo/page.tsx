import { LeadForm } from "@/components/LeadForm";
import { pageMetadata } from "@/components/seo";
import { CheckList } from "@/components/ui";
import { products } from "@/content/products";
import { productInterests } from "@/lib/interests";
import { CTA, consultationCalendarUrl } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Book a Product Demo | ACADMiN & eRatna",
  description: "Book a demo of ACADMiN, the education ERP, or eRatna, the jewellery and diamond ERP. Share your requirements and pick a time.",
  path: "/book-demo/",
});

// Each product can have its own demo calendar; others fall back to the consultation calendar.
const calendars = Object.fromEntries(products.filter((p) => p.demoUrl).map((p) => [`product/${p.slug}`, p.demoUrl]));

export default function BookDemoPage() {
  return (
    <section className="bg-mist py-12 md:py-20">
      <div className="container-site grid gap-10 lg:grid-cols-[1fr_1.5fr]">
        <div>
          <p className="eyebrow mb-3">Product demo</p>
          <h1 className="text-3xl font-extrabold leading-tight tracking-tight md:text-5xl">{CTA.demo}</h1>
          <p className="mt-5 text-lg leading-relaxed text-muted">Tell us which product and what you need it to do. We will tailor the demo to your workflow.</p>
          <h2 className="mt-8 text-xl font-extrabold text-navy-900">What happens in a product demo?</h2>
          <p className="mt-3 leading-relaxed text-muted">
            A product demo is a live, one-to-one walkthrough of {products.map((p) => p.name).join(" or ")} with our team, shaped around the
            workflow you describe in the form. You pick a time after sending it. The call covers the modules you care about, how your existing data moves across,
            how your staff are trained, and what support looks like after go-live. There is no charge and no obligation, and pricing is shared once we
            understand your requirement.
          </p>
          <div className="mt-8">
            <CheckList items={["A walkthrough of the modules that matter to you", "Answers on setup, migration and training", "Pricing and next steps, once we understand your requirement"]} />
          </div>
        </div>
        <LeadForm
          kind="demo"
          interests={productInterests}
          queryKey="product"
          calendarUrl={consultationCalendarUrl}
          calendars={calendars}
          submitLabel="Continue to choose a time"
          messageLabel="Tell us about your business and what you want to see"
        />
      </div>
    </section>
  );
}
