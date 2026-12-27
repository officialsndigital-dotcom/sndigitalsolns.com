import type { Faq, Service, ServiceSection, Step } from "./types";

// Added 2026-12-27 from the competitor-gap research
// (seo-programme/competitor-gaps-2026-12-27/COMPETITOR-GAPS.md) and the keyword
// briefs (seo-programme/keyword-strategy-2026-12-27/service-page-briefs.md).
//
// 1. `serviceAdditions`: sections, reporting, "right for you" lists, FAQs and
//    title changes layered onto existing service pages, keyed by service key.
// 2. `addedServices`: new service pages for commercial searches the site only
//    covered in blog posts.
//
// Same rules as the rest of src/content: no prices, no invented clients,
// results, reviews or figures. Company figures come from src/lib/site.ts.

export type ServiceAddition = Partial<Pick<Service, "metaTitle" | "h1" | "metaDescription" | "sections" | "reporting" | "rightFor" | "portfolio">> & {
  extraFaqs?: Faq[];
  extraRelated?: string[];
};

const monthlyReport = (what: string): { intro: string; points: string[] } => ({
  intro: `One report a month, then a short call to review it and agree the next month's priorities. ${what}`,
  points: [
    "Rankings for the agreed keyword list, by page",
    "Organic traffic and the pages it lands on (Google Analytics 4)",
    "Calls, form enquiries and WhatsApp clicks from organic search",
    "Search Console impressions, clicks and indexing issues",
    "What we did this month, and what we will do next",
  ],
});

const firstMonthFaq: Faq = {
  q: "What happens in the first month?",
  a: "An audit of where you stand, a written plan with targets, tracking checked or set up, and the first fixes. You get a baseline report at the end of month one to measure everything after against.",
};
const startFaq: Faq = {
  q: "What do you need from us to start?",
  a: "Access to your website, analytics, Search Console and ad accounts where relevant, a short call about your buyers and offers, and one person on your side who can approve content. Everything stays in accounts you own.",
};

export const serviceAdditions: Record<string, ServiceAddition> = {
  "development/website-development": {
    sections: [
      {
        eyebrow: "What a build includes",
        title: "What does a website build include?",
        intro: "Every website project covers the same ground. The size of each part changes with the scope.",
        table: [
          ["Part", "What it covers"],
          ["Pages and structure", "Sitemap, page templates and one clear job for each page"],
          ["Platform (CMS)", "WordPress, Shopify, WooCommerce, Next.js or custom, chosen for how you will update the site"],
          ["SEO set-up", "Titles, descriptions, headings, schema, XML sitemap, redirects and Search Console"],
          ["Speed and mobile", "Image optimisation, caching and a layout designed for phones first"],
          ["Enquiries and tracking", "Forms, click-to-call and WhatsApp connected to email or CRM, tracked in GA4"],
          ["Handover", "You own the domain, hosting and code; your team is trained to edit content"],
        ],
      },
      {
        eyebrow: "Types of website",
        title: "What kinds of websites do we build?",
        points: [
          "Corporate and business websites",
          "Ecommerce stores on Shopify, WooCommerce or custom code",
          "School, college and institute websites",
          "Real estate and property listing websites",
          "Landing pages for Google and Meta ad campaigns",
          "Website redesigns that keep existing rankings",
          "WordPress websites your team can update",
          "Ongoing website maintenance and support",
        ],
      },
      {
        eyebrow: "Timeline",
        title: "How long does a website take?",
        intro: "Timelines depend mostly on scope and how quickly content and approvals come back. We do not publish prices; these are the things that drive time and cost.",
        table: [
          ["Site size", "What usually decides the timeline"],
          ["Landing page or small site (1-5 pages)", "Copy and design approval"],
          ["Business website (10-20 pages)", "Content readiness, number of templates, integrations"],
          ["Large or multi-language site", "Content migration, translations, redirects, approvals by several teams"],
          ["Ecommerce store", "Number of products and variants, payments, shipping and tax set-up, ERP or marketplace links"],
        ],
      },
      {
        eyebrow: "Web design and SEO",
        title: "Web design and SEO from one team",
        intro: "Most sites are designed first and handed to an SEO agency later, which means rework. We plan pages around the searches they should win before design starts, and our SEO team checks the build before launch.",
        points: [
          "Keyword and page plan agreed before design",
          "SEO-ready templates, schema and internal links built in",
          "Redirect map for every old URL on redesigns",
          "Search Console and GA4 set up at launch, checked again after",
        ],
      },
    ],
    rightFor: [
      "Your current site looks dated or loads slowly on a phone",
      "Visitors arrive but do not enquire",
      "You need a site your own team can update",
      "You are redesigning and cannot afford to lose search traffic",
      "You want design, development and SEO handled by one team",
    ],
    portfolio: { limit: 6 },
    extraFaqs: [
      { q: "Which platform should we use?", a: "WordPress suits content-led business sites, Shopify suits most online stores, and custom code suits sites with unusual features or heavy integrations. We recommend one after hearing how you will run the site." },
      { q: "Can you migrate our content and set up redirects?", a: "Yes. We move pages, posts, images and products, map every old address to its new page with permanent redirects, and check Search Console after launch." },
      { q: "Do you help with hosting and domains?", a: "Yes. We set up or move hosting and domains in your name, and connect SSL, email records and backups." },
      { q: "What happens after the site goes live?", a: "We check speed, forms, tracking and indexing in the first weeks, and offer maintenance for updates, backups, security and changes." },
    ],
    extraRelated: ["development/website-redesign", "development/website-maintenance", "development/wordpress-development"],
  },
  "development/ecommerce-development": {
    metaTitle: "Shopify & Ecommerce Website Development Company",
    h1: "Shopify & Ecommerce Website Development",
    sections: [
      {
        eyebrow: "Shopify",
        title: "Shopify, Shopify Plus and custom themes",
        intro: "Shopify suits most brands that want to sell online without running servers. We set up and customise stores, build custom themes, and connect the apps and systems you need.",
        points: [
          "Store set-up, products, collections and navigation",
          "Custom Shopify themes and theme customisation",
          "Shopify Plus stores and checkout extensions",
          "Payments, shipping, tax and GST set-up for Indian and export orders",
          "App and integration set-up: reviews, subscriptions, ERP, marketplaces",
          "Speed and SEO set-up for collection and product pages",
        ],
      },
      {
        eyebrow: "WooCommerce and custom",
        title: "When WooCommerce or a custom store is the better choice",
        points: [
          "WooCommerce: you already run WordPress, want full control of hosting, or need unusual product rules",
          "Custom commerce: B2B ordering, dealer pricing, complex configurators or heavy ERP integration",
          "Migration between platforms, with products, customers, orders and redirects moved across",
        ],
      },
    ],
    rightFor: [
      "You are starting to sell online and want the right platform first time",
      "Your store is slow, hard to manage or losing sales at checkout",
      "You want to move from WooCommerce to Shopify, or the other way",
      "You need your store connected to inventory, ERP or marketplaces",
    ],
    extraFaqs: [
      { q: "Can you migrate our store from WooCommerce to Shopify (or back)?", a: "Yes. We move products, variants, customers and order history, recreate key pages, and redirect every old URL so search traffic is kept." },
      { q: "Do you build custom Shopify themes?", a: "Yes, as well as customising existing themes when that is faster and good enough." },
    ],
    extraRelated: ["marketing/ecommerce-growth"],
  },
  "development/mobile-app-development": {
    sections: [
      {
        eyebrow: "App formats",
        title: "Which kind of app should you build?",
        table: [
          ["Format", "Best for", "Trade-off"],
          ["Native (Android and iOS separately)", "Heavy device features, highest performance", "Two codebases, more time"],
          ["Cross-platform", "Most business and customer apps", "One codebase for both platforms"],
          ["Web app / PWA", "Internal tools, quick launches", "Limited device features, no store listing needed"],
        ],
      },
    ],
    rightFor: [
      "Customers or staff need something your website cannot do well on a phone",
      "You have a clear first set of features and want to launch, then improve",
      "You need the app, backend and admin panel from one team",
    ],
    extraFaqs: [
      { q: "Do you build Android and iOS apps?", a: "Yes, natively or cross-platform depending on your users, budget and features." },
      { q: "Do you maintain the app after launch?", a: "Yes. Bug fixes, OS updates, store compliance changes and new features." },
      { q: "Who owns the source code?", a: "You do, along with the Google Play and App Store accounts." },
    ],
  },
  "development/ai-automation": {
    rightFor: [
      "Your team re-types the same data between systems every day",
      "Enquiries wait hours for a first reply",
      "Documents such as invoices or forms are processed by hand",
      "You want a small pilot that proves the value before a bigger rollout",
    ],
    extraFaqs: [
      { q: "How long does an AI automation project take?", a: "A focused pilot on one workflow usually takes a few weeks. Wider rollouts are planned in phases after the pilot shows results." },
      { q: "Is our data safe?", a: "We design automations around your data rules: which data leaves your systems, which AI provider is used, and who can see results. Sensitive data can be kept out of AI tools entirely." },
    ],
  },
  "marketing/seo-aeo": {
    sections: [
      {
        eyebrow: "Types of SEO work",
        title: "What kinds of SEO and AEO work do we do?",
        intro: "Every plan weights these differently, depending on where the biggest gap is.",
        table: [
          ["Work", "What it covers"],
          ["Technical SEO", "Crawling, indexing, speed, mobile, duplicate pages, structured data"],
          ["On-page SEO", "Titles, headings, content and internal links matched to search intent"],
          ["Content and topical authority", "Guides and articles that support your commercial pages"],
          ["Local SEO", "Google Business Profile, reviews, citations and area pages"],
          ["Ecommerce SEO", "Category, product and filter pages that index and rank"],
          ["Authority", "Directory profiles, digital PR and links from relevant sites"],
          ["AEO (AI answers)", "Answer-first content, FAQ and schema, consistent business details so AI assistants quote you"],
        ],
      },
      {
        id: "aeo",
        eyebrow: "Answer engine optimisation",
        title: "What changes on a page so AI answers cite it?",
        intro: "AI assistants such as ChatGPT, Gemini and Google's AI answers pull from pages that answer clearly and from sources they trust. AEO work covers:",
        points: [
          "A direct one-paragraph answer at the top of each key page",
          "Question-style headings that match how buyers ask",
          "Lists and tables for facts, steps and comparisons",
          "FAQ, organisation and service schema markup",
          "The same company details everywhere: site, Google, directories, review sites",
          "Checking how AI assistants describe you, and fixing the sources they read",
        ],
      },
      {
        eyebrow: "Technical SEO audit",
        title: "What a technical SEO audit checks",
        points: [
          "Which pages Google can crawl and index, and which it ignores",
          "Broken links, redirect chains and soft 404s",
          "Duplicate and competing pages",
          "Page speed and Core Web Vitals on mobile",
          "Structured data errors",
          "XML sitemaps, robots.txt and canonical tags",
        ],
      },
    ],
    reporting: monthlyReport("We use Google Search Console, Google Analytics 4 and a rank tracker, and share the same data you can see yourself."),
    rightFor: [
      "You get traffic but few enquiries from it, or almost no traffic at all",
      "Competitors appear in Google Maps and AI answers and you do not",
      "Your site has technical problems nobody has fixed",
      "You want SEO and development handled by the same team",
    ],
    extraFaqs: [
      firstMonthFaq,
      { q: "Does AI search change what you do?", a: "Yes. We structure pages so AI assistants can quote them, keep business details consistent across the web, and check how assistants describe you. AEO builds on SEO rather than replacing it." },
      { q: "Should we run SEO and paid search together?", a: "Often, yes. Ads bring enquiries while SEO builds, and ad data shows which searches convert, which tells SEO what to prioritise." },
      { q: "Can you do international SEO if our buyers are abroad?", a: "Yes. We target the countries and languages your buyers search in, with the right page structure and hreflang where needed." },
      startFaq,
    ],
    extraRelated: ["marketing/local-seo"],
  },
  "marketing/performance-marketing": {
    sections: [
      {
        id: "google-ads",
        eyebrow: "Google Ads management",
        title: "Google Ads management, and what we check in an account audit",
        intro: "Most accounts we audit waste budget in the same places. Before we change anything, we check:",
        points: [
          "Conversion tracking: are calls, forms and WhatsApp clicks counted correctly",
          "Search terms that spend money without ever converting",
          "Match types, negative keywords and campaign structure",
          "Location and schedule targeting against where and when you can serve",
          "Ad copy, extensions and landing page match",
          "Bidding strategy against the data the account actually has",
        ],
      },
      {
        eyebrow: "Platforms",
        title: "Which ad platforms do we run?",
        table: [
          ["Platform", "Best for"],
          ["Google Search", "People already searching for what you sell"],
          ["Performance Max and YouTube", "Reach across Google with automated placements"],
          ["Meta (Facebook and Instagram)", "Consumer offers, lead forms, retargeting"],
          ["LinkedIn Ads", "B2B audiences by job title, company and industry"],
        ],
      },
    ],
    reporting: {
      intro: "Weekly reporting while campaigns are learning, then a monthly review of results and budget.",
      points: [
        "Spend, leads and cost per lead by campaign",
        "Sales and revenue where your CRM or store sends them back",
        "Search terms, audiences and creatives that worked, and those we stopped",
        "Budget recommendation for the next period",
      ],
    },
    rightFor: [
      "You need enquiries now, not in six months",
      "Your Google Ads account spends but you cannot see what it returns",
      "You want ads, landing pages and tracking handled by one team",
    ],
    extraFaqs: [
      { q: "Do you manage Google Ads accounts?", a: "Yes. We audit existing accounts, fix tracking, restructure campaigns and manage them weekly in your own account." },
      startFaq,
    ],
  },
  "marketing/ecommerce-growth": {
    metaTitle: "Ecommerce Marketing & SEO Agency | Meta, Google Ads & SEO",
    h1: "Ecommerce Marketing & SEO Agency",
    sections: [
      {
        id: "ecommerce-seo",
        eyebrow: "Ecommerce SEO",
        title: "Ecommerce SEO services",
        intro: "Paid ads stop when the budget stops. Category and product pages that rank keep selling. Ecommerce SEO covers:",
        points: [
          "Category page structure and copy for the searches buyers make",
          "Product page titles, descriptions, images and product schema",
          "Filters and variants that do not create thousands of duplicate pages",
          "Internal links from guides to categories and products",
          "Speed on product and collection pages",
          "Shopify and WooCommerce technical fixes",
        ],
      },
      {
        eyebrow: "Checklist",
        title: "Category and product page checklist",
        points: [
          "One category page per real buyer search, not per internal stock code",
          "Unique product descriptions, not copied from the manufacturer",
          "Clear price, availability and delivery information",
          "Reviews and product schema on every product",
          "Fast images with descriptive alt text",
        ],
      },
    ],
    reporting: monthlyReport("For stores we also report revenue and orders from organic search and ads, from GA4 and your store platform."),
    extraFaqs: [
      { q: "Do you do SEO for Shopify stores?", a: "Yes, including collection structure, product templates, apps that slow the store down, and duplicate URLs Shopify creates by default." },
    ],
  },
  "pr/digital-pr": {
    metaTitle: "Digital PR & Online Reputation Management Agency",
    h1: "Digital PR & Online Reputation Management",
    sections: [
      {
        id: "online-reputation-management",
        eyebrow: "Online reputation management",
        title: "Online reputation management services",
        intro: "What people see when they search your company or founder decides whether they call. Online reputation management (ORM) covers:",
        points: [
          "Audit of what Google, review sites and AI assistants show about you",
          "A routine for collecting genuine reviews from real customers",
          "Professional replies to reviews, positive and negative",
          "Correct, consistent profiles on directories and review sites",
          "Positive, accurate content that ranks for your name",
          "Monitoring and alerts for new mentions",
        ],
      },
      {
        eyebrow: "Who it is for",
        title: "ORM for businesses, professionals and founders",
        points: [
          "Businesses with few or outdated reviews",
          "Doctors, lawyers and other professionals whose name is searched before booking",
          "Founders and executives ahead of funding, hiring or a launch",
          "Companies whose search results show old or incorrect information",
        ],
      },
    ],
    rightFor: [
      "Searching your name shows little, old or wrong information",
      "Competitors have many more reviews than you",
      "AI assistants describe your company inaccurately",
    ],
    extraFaqs: [
      { q: "Can you remove negative reviews?", a: "We cannot remove genuine reviews, and we never post fake ones. We reply professionally, report reviews that break the platform's rules, and help you collect more genuine reviews so one bad review is not the whole picture." },
      { q: "How long does online reputation management take?", a: "Profile fixes and review replies start immediately. Changing what ranks for your name usually takes a few months." },
    ],
  },
};

const buildProcess: Step[] = [
  { title: "Understand", text: "What the site must do, who uses it and what is not working today." },
  { title: "Plan", text: "Scope, pages, content and integrations you approve before work starts." },
  { title: "Design", text: "Layouts for mobile and desktop, reviewed with you." },
  { title: "Develop", text: "Built in stages you can review." },
  { title: "Test", text: "Forms, speed, browsers and phones checked before launch." },
  { title: "Deploy", text: "Launch with redirects, tracking and Search Console in place." },
  { title: "Support", text: "Checks after launch and maintenance if you want it." },
];

const careProcess: Step[] = [
  { title: "Audit", text: "Versions, plugins, security, backups, speed and broken pages checked." },
  { title: "Stabilise", text: "Urgent fixes and updates made with a backup first." },
  { title: "Monitor", text: "Uptime, security and backups watched continuously." },
  { title: "Update", text: "Core, plugin and theme updates tested and applied." },
  { title: "Improve", text: "Content changes and small improvements from your request list." },
  { title: "Report", text: "A monthly note of what was updated, fixed and changed." },
];

const growthProcess: Step[] = [
  { title: "Understand", text: "Your areas, services, customers and competitors nearby." },
  { title: "Analyse", text: "Your Google Business Profile, map rankings, reviews and citations." },
  { title: "Plan", text: "Which areas and services to win first, and the fixes needed." },
  { title: "Execute", text: "Profile, citation, page and review work goes live." },
  { title: "Optimise", text: "Posts, photos, reviews and pages improved month by month." },
  { title: "Report", text: "Map rankings, calls, direction requests and enquiries." },
];

const devProof = [
  "417+ websites and 74+ applications developed since 2020.",
  "A team of 72 developers and technology professionals.",
];

const sec = (s: ServiceSection) => s;

export const addedServices: Service[] = [
  {
    vertical: "marketing",
    slug: "local-seo",
    name: "Local SEO",
    short: "Local SEO",
    metaTitle: "Local SEO Services | Google Business Profile & Maps Rankings",
    h1: "Local SEO Services",
    metaDescription:
      "Local SEO services: Google Business Profile optimisation, reviews, citations and area pages so nearby customers find you on Google Maps and local search.",
    outcome: "Nearby customers find your business in Google Maps and local search, and call or visit.",
    summary: "Google Business Profile, reviews, citations and area pages.",
    problem: {
      intro: "For \"near me\" and city searches, Google shows three businesses on a map before anything else.",
      points: [
        "Your Google Business Profile is incomplete or uses the wrong categories.",
        "Competitors have far more reviews than you.",
        "Your name, address and phone differ between your site and directories.",
        "Your website has no pages for the areas you serve.",
      ],
    },
    whatWeDo: [
      "Google Business Profile: we complete and correct your profile, choose the right categories and services, add photos and weekly posts, and answer questions.",
      "Reviews: we set up a simple, compliant routine for asking real customers for reviews, and reply to every review professionally.",
      "Citations and pages: we make your details consistent across directories and build area pages on your site that support the profile.",
    ],
    deliverables: [
      "Google Business Profile audit and optimisation",
      "Category, service and attribute set-up",
      "Weekly Google posts and photo updates",
      "Review request routine and review replies",
      "Citation clean-up across directories",
      "Area and service pages on your website",
      "Local business schema markup",
      "Map rank tracking across your service area",
    ],
    process: growthProcess,
    sections: [
      sec({
        eyebrow: "Map pack",
        title: "What decides who appears in the Google Maps top three?",
        table: [
          ["Factor", "What we do about it"],
          ["Relevance", "Right primary and secondary categories, services and description"],
          ["Distance", "Area pages and service-area settings for the places you serve"],
          ["Prominence", "Genuine reviews, consistent citations, links and an active profile"],
        ],
      }),
    ],
    reporting: {
      intro: "One report a month, with map rankings checked across a grid of locations in your service area.",
      points: [
        "Map pack position for your main searches, by area",
        "Profile views, calls, direction requests and website clicks",
        "New reviews and average rating",
        "Citations fixed and pages published",
      ],
    },
    rightFor: [
      "Customers come to you, or you serve a defined area",
      "Competitors appear in Google Maps and you do not",
      "You have few or no Google reviews",
      "You have more than one branch",
    ],
    whyUs: [
      "Local SEO, website development and content in one team, so profile and site work together.",
      "We are a local business ourselves, with a head office in CBD Belapur, Navi Mumbai.",
      "No fake reviews, ever. We only help you collect genuine ones.",
    ],
    industries: ["education", "real-estate", "ecommerce-retail", "jewellery-diamonds"],
    related: ["marketing/seo-aeo", "development/website-development", "marketing/performance-marketing", "pr/digital-pr"],
    faqs: [
      { q: "How much do local SEO services cost?", a: "It depends on how many locations and services you want to rank for, and how much review, citation and page work is needed. We agree a monthly fee after a short consultation." },
      { q: "How long does local SEO take?", a: "Profile and citation fixes often show within weeks. Steady map rankings usually take a few months of reviews, posts and page work." },
      { q: "Can you get us more Google reviews?", a: "We set up a routine for asking real customers at the right moment. We never write or buy reviews, which breaks Google's rules and can get a profile suspended." },
      { q: "Do you handle businesses with several branches?", a: "Yes. Each branch gets its own profile and page, with consistent details." },
      firstMonthFaq,
    ],
  },
  {
    vertical: "development",
    slug: "website-redesign",
    name: "Website Redesign",
    short: "Website Redesign",
    metaTitle: "Website Redesign Services | Redesign Without Losing Rankings",
    h1: "Website Redesign Services",
    metaDescription:
      "Website redesign services that modernise your site, speed it up and improve enquiries while keeping the Google rankings and traffic you already have.",
    outcome: "A modern, faster website that converts better, without losing the search traffic you already have.",
    summary: "Redesigns that keep rankings and improve enquiries.",
    problem: {
      intro: "Redesigns often look better and perform worse, because rankings and content were not protected.",
      points: [
        "Old pages disappear without redirects, so search traffic drops after launch.",
        "Content that ranked is rewritten or removed.",
        "The new design is heavier and slower on mobile.",
        "Forms and tracking break, so enquiries go missing.",
      ],
    },
    whatWeDo: [
      "We start with what already works: which pages rank, get traffic and bring enquiries. Those are protected before any design starts.",
      "Then we redesign around what visitors need to do, rebuild on a platform your team can manage, and map every old address to its new page.",
      "After launch we watch Search Console and analytics closely and fix anything that slips.",
    ],
    deliverables: [
      "Audit of current traffic, rankings and enquiries by page",
      "Content inventory and keep, merge or remove plan",
      "New sitemap and page structure",
      "Custom design for mobile and desktop",
      "Build on WordPress, Shopify or custom code",
      "Full redirect map from old to new URLs",
      "Forms, tracking and Search Console checked at launch",
      "Post-launch monitoring and fixes",
    ],
    process: buildProcess,
    sections: [
      sec({
        eyebrow: "Redesign checklist",
        title: "How do we protect rankings in a redesign?",
        points: [
          "Crawl and export every current URL before anything changes",
          "Record which pages bring traffic, links and enquiries",
          "Keep or improve the content on pages that rank",
          "301-redirect every old URL to its closest new page",
          "Keep titles and headings for ranking pages unless the change is tested",
          "Submit the new sitemap and watch Search Console for errors",
        ],
      }),
    ],
    rightFor: [
      "Your site looks dated next to competitors",
      "It is slow or awkward on a phone",
      "You get traffic but few enquiries",
      "Your team cannot update it without a developer",
    ],
    whyUs: [
      "SEO and development in one team, so rankings are protected by the people doing the build.",
      ...devProof,
    ],
    industries: ["education", "real-estate", "jewellery-diamonds", "ecommerce-retail"],
    related: ["development/website-development", "development/ui-ux-design", "marketing/seo-aeo", "development/website-maintenance"],
    portfolio: { limit: 6 },
    faqs: [
      { q: "How much does a website redesign cost?", a: "It depends on the number of pages, how much content changes, design work, and integrations. We give a fixed quote after a short consultation and a look at your current site." },
      { q: "Will we lose our Google rankings?", a: "Not if the redesign is done properly. We keep ranking content and redirect every old URL. Small movements in the first weeks are normal; we monitor and fix anything that drops." },
      { q: "Can you keep our current platform?", a: "Yes, if it suits you. We only recommend a platform change when the current one is holding you back." },
      { q: "How long does a redesign take?", a: "It depends on size and content. You get a timeline with the quote." },
    ],
  },
  {
    vertical: "development",
    slug: "website-maintenance",
    name: "Website Maintenance",
    short: "Website Maintenance",
    metaTitle: "Website Maintenance Services | Updates, Security & Backups",
    h1: "Website Maintenance Services",
    metaDescription:
      "Website maintenance services: updates, security monitoring, backups, speed checks and content changes for WordPress, Shopify and custom websites.",
    outcome: "A website that stays secure, fast and up to date without your team worrying about it.",
    summary: "Updates, security, backups and content changes.",
    problem: {
      intro: "Websites that are not maintained break quietly.",
      points: [
        "Outdated plugins and themes leave the site open to hacking.",
        "Backups are missing or have never been tested.",
        "Forms stop sending enquiries and nobody notices.",
        "Small content changes wait weeks for a developer.",
      ],
    },
    whatWeDo: [
      "We look after the technical side: updates, security monitoring, backups and uptime checks, tested before they go live.",
      "We also handle the small changes your team needs: new pages, text and image updates, banners and forms.",
      "We maintain sites we built and sites built by others, on WordPress, WooCommerce, Shopify and custom code.",
    ],
    deliverables: [
      "Core, plugin and theme updates with a backup first",
      "Security monitoring and malware checks",
      "Scheduled backups, stored off the server",
      "Uptime monitoring",
      "Form and tracking checks",
      "Speed checks and fixes",
      "Content changes from your request list",
      "Monthly maintenance report",
    ],
    process: careProcess,
    rightFor: [
      "Nobody in your team owns the website's technical health",
      "Your site runs on WordPress with many plugins",
      "You have been hacked before, or worry about it",
      "You need small changes made quickly",
    ],
    whyUs: [
      "Developers, not just a monitoring tool: when something breaks, our team fixes it.",
      ...devProof,
    ],
    industries: ["education", "real-estate", "ecommerce-retail", "jewellery-diamonds"],
    related: ["development/website-development", "development/website-redesign", "development/wordpress-development", "marketing/seo-aeo"],
    faqs: [
      { q: "How much does website maintenance cost?", a: "It depends on the platform, number of plugins or integrations, and how many content changes you need each month. We agree a monthly fee after reviewing your site." },
      { q: "Do you maintain websites built by other agencies?", a: "Yes. We start with an audit and fix anything urgent, then take over regular maintenance." },
      { q: "What happens if the site is hacked?", a: "We restore from a clean backup, remove the cause, update and harden the site, and check Google for security warnings." },
      { q: "Can you make content changes?", a: "Yes. Text, images, new pages and banners are part of maintenance." },
    ],
  },
  {
    vertical: "development",
    slug: "wordpress-development",
    name: "WordPress Development",
    short: "WordPress Development",
    metaTitle: "WordPress Development Company | Custom WordPress Websites",
    h1: "WordPress Development Company",
    metaDescription:
      "WordPress development company: custom WordPress and WooCommerce websites, themes, speed and security fixes, and headless WordPress, built for SEO.",
    outcome: "A fast, secure WordPress site your team can update, without a pile of plugins slowing it down.",
    summary: "Custom WordPress and WooCommerce websites, themes and fixes.",
    problem: {
      intro: "WordPress is easy to start and easy to get wrong.",
      points: [
        "Heavy page builders and dozens of plugins make the site slow.",
        "Outdated plugins create security holes.",
        "The theme fights every design change.",
        "The editing screens confuse the people who have to use them.",
      ],
    },
    whatWeDo: [
      "We build WordPress sites with a lean, custom theme and only the plugins that are needed, so they stay fast and secure.",
      "We set up editing that suits your team, WooCommerce where you sell online, and SEO foundations from day one.",
      "For sites that need speed and flexibility, we also build headless WordPress: WordPress for editing, a fast modern front end for visitors. This website works that way.",
    ],
    deliverables: [
      "Custom WordPress theme or block-based design",
      "WooCommerce stores where needed",
      "Plugin selection and clean-up",
      "Speed optimisation and caching",
      "Security hardening and backups",
      "SEO set-up (titles, schema, sitemap)",
      "Headless WordPress builds",
      "Training for your editors",
    ],
    process: buildProcess,
    rightFor: [
      "You publish content often and want to do it yourselves",
      "Your current WordPress site is slow or hard to manage",
      "You want WooCommerce on a site you control",
    ],
    whyUs: [
      "Our own site runs on headless WordPress: we use the approach we recommend.",
      ...devProof,
    ],
    industries: ["education", "real-estate", "jewellery-diamonds", "ecommerce-retail"],
    related: ["development/website-development", "development/ecommerce-development", "development/website-maintenance", "development/website-redesign"],
    portfolio: { limit: 6 },
    faqs: [
      { q: "How much does a WordPress website cost?", a: "It depends on pages, custom design, WooCommerce and integrations. We give a fixed quote after a short consultation." },
      { q: "Can you speed up our existing WordPress site?", a: "Usually, yes: by removing unused plugins, replacing heavy builders, optimising images and setting up caching." },
      { q: "What is headless WordPress?", a: "WordPress is used only to write and manage content, and a separate fast front end shows it to visitors. It gives better speed and security, at the cost of a more involved build." },
      { q: "Do you maintain WordPress sites?", a: "Yes, see our website maintenance service." },
    ],
  },
];
