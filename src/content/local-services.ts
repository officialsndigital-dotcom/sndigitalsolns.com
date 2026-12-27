import type { Faq, Step } from "./types";

// One page per service for the two cities where the company has its office
// and real demand: Mumbai and Navi Mumbai. Added 2026-12-27 from the
// competitor-gap research (seo-programme/competitor-gaps-2026-12-27/): every
// Mumbai agency that ranks for these searches does so with a page for that one
// service in that one city.
//
// Rules for these pages, so they are not doorway pages:
// - Each says something true and specific about working with this city from
//   the CBD Belapur office. No invented clients, results, reviews or figures.
// - Only the company figures in src/lib/site.ts.
// - No prices (house rule since 2026-10-07): cost drivers only.
// - No city without an office (Thane, Bangalore, Delhi are mentioned as areas
//   served, never given their own page).

export type LocalService = {
  /** Location slug in src/content/locations.ts. */
  city: "mumbai" | "navi-mumbai";
  slug: string;
  /** Service key, e.g. "marketing/seo-aeo". */
  serviceKey: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  intro: string;
  /** Direct answer for the "at a glance" box. */
  answer: string;
  /** What is specific about doing this work for businesses in this city. */
  localContext: { title: string; text: string }[];
  /** What the engagement covers, as titled steps. */
  includes: Step[];
  /** Why a team in Navi Mumbai rather than a remote vendor. */
  whyLocal: string[];
  areas: string[];
  /** Portfolio category to show, or "all" for a mix. */
  portfolio?: "all" | "Education" | "Real Estate" | "Jewellery & Diamonds";
  /** Published case studies to show (slugs from case-studies.ts). */
  caseStudies?: string[];
  faqs: Faq[];
  /** Search data the page was built on, for the team (not rendered). */
  research: string;
};

const mumbaiAreas = ["South Mumbai", "Lower Parel", "BKC", "Andheri", "Powai", "Goregaon", "Malad", "Thane", "Navi Mumbai"];
const naviAreas = ["CBD Belapur", "Vashi", "Nerul", "Kharghar", "Sanpada", "Airoli", "Ghansoli", "Panvel", "Thane"];

const officeLine = "Our office is in CBD Belapur, Navi Mumbai, so meetings in Mumbai are a train or car ride away, not a flight.";

export const localServices: LocalService[] = [
  {
    city: "mumbai",
    slug: "seo-company",
    serviceKey: "marketing/seo-aeo",
    metaTitle: "SEO Company in Mumbai | Local SEO, Technical SEO & AEO",
    metaDescription:
      "SEO company serving Mumbai from CBD Belapur: technical SEO, local SEO and Google Business Profile, content and AI-answer optimisation. Book a free call.",
    h1: "SEO Company in Mumbai",
    intro:
      "We help Mumbai businesses get found on Google, in Google Maps and in AI answers, for the searches their buyers actually make. Technical fixes are made by our own developers, so nothing waits on another vendor.",
    answer:
      "S N Digital Solns is an SEO company serving Mumbai from its head office in CBD Belapur, Navi Mumbai. We cover technical SEO, local SEO and Google Business Profile, on-page and content SEO, and answer engine optimisation (AEO) so your business is quoted in AI answers. Every month you get one report on rankings, traffic and enquiries, and a review of what we change next.",
    localContext: [
      { title: "Area searches, not just \"Mumbai\"", text: "Many Mumbai buyers search by area: Andheri, Lower Parel, BKC, Powai, Thane. We map which areas you serve, and build pages and Google Business Profile content around them instead of one generic city page." },
      { title: "The map pack comes first", text: "For most \"near me\" and \"in Mumbai\" searches Google shows a map with three businesses above the normal results. Reviews, categories and a complete Google Business Profile decide who gets in, so local SEO is part of every Mumbai engagement." },
      { title: "Directories take page one", text: "For searches like \"SEO company in Mumbai\", lists on Clutch, DesignRush and similar sites often hold the top spots. We work on your profiles there alongside your own site, because buyers and AI assistants both read them." },
      { title: "English, Hindi and Marathi searches", text: "Buyers in Mumbai search in more than one language and script. Keyword research covers the variants your customers really use, so content matches how they ask." },
    ],
    includes: [
      { title: "Technical SEO audit and fixes", text: "Indexing, speed, mobile layout, broken links, duplicate pages and structured data, fixed by our developers." },
      { title: "Local SEO and Google Business Profile", text: "Categories, services, photos, posts, review requests and consistent name, address and phone across directories." },
      { title: "Keyword and page plan", text: "The searches worth winning, which page targets each one, and which pages are missing." },
      { title: "On-page and content SEO", text: "Titles, headings, internal links and new pages written around real search intent." },
      { title: "AEO for AI answers", text: "Clear answers, FAQ and schema markup, and consistent business details so ChatGPT, Gemini and Google AI answers can describe you correctly." },
      { title: "Authority and citations", text: "Directory and review profiles, and links from industry and local sites." },
      { title: "Monthly report and review", text: "Rankings, organic traffic, calls and form enquiries, and the next month's priorities." },
    ],
    whyLocal: [
      officeLine,
      "SEO and development sit in the same team, so a technical fix is a task for our developers, not a request you forward to someone else.",
      "Same working hours as you: Monday to Friday 10 AM to 6 PM and Saturday 10 AM to 2 PM IST.",
      "We have built 417+ websites, so we know which platform problems hold rankings back.",
      "No guaranteed rankings. We agree realistic targets and report against them.",
    ],
    areas: mumbaiAreas,
    portfolio: undefined,
    faqs: [
      { q: "How much does SEO cost in Mumbai?", a: "It depends on how many pages and locations you need to rank, how much technical work the site needs, and how much new content is required. We agree a monthly fee after a short consultation and a look at your site. We do not publish fixed packages." },
      { q: "Which is the best SEO company in Mumbai?", a: "The right one shows you live work, explains its plan in plain language, reports enquiries rather than only rankings, and does not promise guaranteed positions. Ask who will make the technical fixes and how often you will see a report." },
      { q: "We are in Mumbai but sell across India. Should our SEO still be local?", a: "Partly. Your Google Business Profile and area pages win nearby buyers, while service and content pages target national searches. We decide the split from where your enquiries actually come from." },
      { q: "What happens in the first month?", a: "A technical audit, keyword and page plan, Google Business Profile review and the first fixes. By the end of month one you have a written plan and a baseline report to measure against." },
      { q: "When do results start to move?", a: "Technical and Google Business Profile fixes can show within weeks. Rankings for competitive Mumbai searches usually take several months of content and authority work." },
      { q: "Does AI search change what you do?", a: "Yes. We structure pages so AI assistants can quote them, keep your business details consistent across the web, and check how assistants describe you. It builds on SEO rather than replacing it." },
      { q: "Should we run SEO and Google Ads together?", a: "Often, yes. Ads bring enquiries while SEO builds, and ad data shows which searches convert, which tells SEO what to prioritise." },
      { q: "Can we meet in person?", a: "Yes. Our head office is in CBD Belapur, Navi Mumbai. Most work runs over calls and shared reports, with meetings in person when useful." },
    ],
    research: "seo company in mumbai 8,100/mo KD 26; seo agency in mumbai 8,100 KD 12 (IN, DataForSEO Dec 2026). Competitors ranking with a dedicated page: theadroit.in, brandstorydigital.in.",
  },
  {
    city: "mumbai",
    slug: "website-development-company",
    serviceKey: "development/website-development",
    metaTitle: "Website Development Company in Mumbai | Fast, SEO-Ready Sites",
    metaDescription:
      "Website development company serving Mumbai from CBD Belapur: business websites, ecommerce, redesigns and maintenance, built fast, mobile-first and SEO-ready.",
    h1: "Website Development Company in Mumbai",
    intro:
      "We design and build websites for Mumbai businesses that load fast on a phone, are ready for Google from day one, and turn visitors into enquiries. 417+ websites delivered since 2020.",
    answer:
      "S N Digital Solns is a website development company serving Mumbai from its head office in CBD Belapur, Navi Mumbai. We build business websites, ecommerce stores, redesigns and landing pages on WordPress, Shopify, WooCommerce or custom code, with SEO set-up, speed and mobile layout included as standard. Our team of 72 has built 417+ websites.",
    localContext: [
      { title: "Mobile first, because Mumbai browses on phones", text: "Most visitors arrive on a phone, often on a patchy connection on the move. We design for the small screen first and test load times on mobile data, not only on office Wi-Fi." },
      { title: "Indian payments and enquiry flows", text: "UPI, cards and wallets through Indian payment gateways, plus WhatsApp and call buttons that work the way Mumbai customers expect to get in touch." },
      { title: "GST-ready ecommerce", text: "For online stores we set up tax, invoices and shipping for Indian orders, and for exports where you sell abroad." },
      { title: "Built to rank locally", text: "Area pages, local business schema and a clean structure, so the site supports your Google Business Profile instead of fighting it." },
    ],
    includes: [
      { title: "Discovery and sitemap", text: "What the site has to do, who it is for, the pages it needs and the searches each page should win." },
      { title: "Design", text: "Custom design in your brand, mobile layout first, reviewed with you before build." },
      { title: "Development", text: "WordPress, Shopify, WooCommerce, Next.js or custom code, chosen for how you will run the site." },
      { title: "SEO set-up", text: "Titles, descriptions, headings, schema, sitemap, redirects from the old site and Search Console." },
      { title: "Speed and testing", text: "Images, caching and code tuned for fast loading, tested on phones and browsers." },
      { title: "Launch and handover", text: "You own the domain, hosting and code. We train your team to update content." },
      { title: "Support and maintenance", text: "Updates, backups, security checks and changes after launch, if you want them." },
    ],
    whyLocal: [
      officeLine,
      "Design, development, SEO and marketing in one team, so the site launches ready to bring enquiries.",
      "417+ websites and 74+ applications developed, across education, real estate, jewellery, ecommerce and services.",
      "You own the code, domain and hosting accounts. No lock-in.",
      "Same working hours as you, Monday to Saturday IST.",
    ],
    areas: mumbaiAreas,
    portfolio: "all",
    faqs: [
      { q: "How much does website development cost in Mumbai?", a: "It depends on the number of pages, custom design versus an adapted theme, content writing, and features such as payments, booking or CRM integration. We give a fixed quote after a short consultation. We do not publish set prices." },
      { q: "How long does it take to build a website?", a: "A business website of 10-15 pages usually takes a few weeks from approved design to launch. Ecommerce stores and custom features take longer. You get a timeline with the quote." },
      { q: "Which platform should we use: WordPress, Shopify or custom?", a: "WordPress suits content-led business sites, Shopify suits most online stores, and custom code suits sites with unusual features or heavy integrations. We recommend one after hearing how you will run the site." },
      { q: "Will the website be SEO-ready and mobile friendly?", a: "Yes. SEO set-up, mobile layout and speed are part of every build, not extras." },
      { q: "Can you redesign our existing website without losing Google rankings?", a: "Yes. We map every old URL to its new page with redirects and keep the content that already ranks, then check Search Console after launch." },
      { q: "Do you provide hosting and maintenance?", a: "We can set up hosting in your name and offer maintenance: updates, backups, security checks and content changes." },
      { q: "Can we meet in person?", a: "Yes, at our CBD Belapur office or at yours when the project needs it." },
    ],
    research: "website development company in mumbai 4,400/mo KD 2; ecommerce website development company in mumbai 260 KD 3 (IN, DataForSEO Dec 2026). Competitors with a dedicated page: metaminds.studio, theimpulsedigital.com, brandstorydigital.in, innovins.com.",
  },
  {
    city: "mumbai",
    slug: "app-development-company",
    serviceKey: "development/mobile-app-development",
    metaTitle: "App Development Company in Mumbai | Android & iOS Apps",
    metaDescription:
      "Mobile app development company serving Mumbai from CBD Belapur: Android and iOS apps, admin panels and APIs, from planning to app store launch and support.",
    h1: "Mobile App Development Company in Mumbai",
    intro:
      "We plan, design and build Android and iOS apps for Mumbai businesses and startups, with the admin panel, backend and app store publishing included. 74+ applications developed.",
    answer:
      "S N Digital Solns is a mobile app development company serving Mumbai from its head office in CBD Belapur, Navi Mumbai. We build native and cross-platform Android and iOS apps, the backend and admin panel behind them, and handle testing, app store publishing and support after launch. Our team has developed 74+ applications.",
    localContext: [
      { title: "Android first for most Indian audiences", text: "Most Indian users are on Android, often mid-range phones. We test on the devices your customers actually carry and keep the app light." },
      { title: "UPI and Indian payment flows", text: "In-app payments through Indian gateways, UPI intent flows and invoices that match GST rules." },
      { title: "Field and staff apps", text: "Many Mumbai companies need apps for sales teams, delivery or site staff, with offline use for trains and basements where signal drops." },
      { title: "A team you can sit with", text: "App projects need decisions every week. Being in Navi Mumbai means workshops and demos can happen in a room when that is faster." },
    ],
    includes: [
      { title: "Product planning", text: "Users, core features for the first release, screens and what can wait for later versions." },
      { title: "UI/UX design", text: "Clickable prototypes tested with real users before development starts." },
      { title: "App development", text: "Native or cross-platform, chosen for your budget, features and timeline." },
      { title: "Backend, APIs and admin panel", text: "The server, database and dashboard your team uses to run the app." },
      { title: "Testing", text: "Functional, device and performance testing on Android and iOS." },
      { title: "Store publishing", text: "Google Play and App Store listings, review submission and release." },
      { title: "Support and updates", text: "Bug fixes, OS updates and new features after launch." },
    ],
    whyLocal: [
      officeLine,
      "Design, development and testing in one team, plus marketing when the app needs users.",
      "74+ applications developed, including our own SaaS products ACADMiN and eRatna.",
      "You own the source code and the store accounts.",
      "Same working hours as you, Monday to Saturday IST.",
    ],
    areas: mumbaiAreas,
    faqs: [
      { q: "How much does it cost to develop an app in Mumbai?", a: "It depends on Android, iOS or both, the number of screens and user roles, the backend and admin panel, and features such as payments, maps, chat or offline use. We give a fixed quote after scoping." },
      { q: "Native or cross-platform: which should we choose?", a: "Cross-platform (one codebase for Android and iOS) suits most business apps and saves time. Native suits apps that need heavy device features or the very best performance. We explain the trade-off for your app before you decide." },
      { q: "How long does app development take?", a: "A focused first version often takes a few months from approved design. We plan a first release with the features that matter most and add the rest in later versions." },
      { q: "Do you publish the app to Google Play and the App Store?", a: "Yes. We prepare the listings, submit for review and handle the release, in your accounts." },
      { q: "Do you maintain the app after launch?", a: "Yes. We offer support for bug fixes, OS updates and new features." },
      { q: "Can we meet in person?", a: "Yes, at our CBD Belapur office or at yours." },
    ],
    research: "app development company in mumbai 720/mo KD 23; mobile app development company in mumbai (DataForSEO Dec 2026). Competitors: metaminds.studio, theadroit.in.",
  },
  {
    city: "mumbai",
    slug: "social-media-marketing-agency",
    serviceKey: "marketing/social-media-content",
    metaTitle: "Social Media Marketing Agency in Mumbai | Content & Ads",
    metaDescription:
      "Social media marketing agency serving Mumbai from CBD Belapur: Instagram, LinkedIn and Facebook content, management, reels and paid social, reported monthly.",
    h1: "Social Media Marketing Agency in Mumbai",
    intro:
      "We plan, create and manage social media for Mumbai brands and founders: Instagram, LinkedIn and Facebook content, reels, community replies and paid social, measured on enquiries and sales.",
    answer:
      "S N Digital Solns is a social media marketing agency serving Mumbai from its head office in CBD Belapur, Navi Mumbai. We handle strategy, content calendars, design, reels, posting, community management and paid social on Instagram, LinkedIn and Facebook, with a monthly report on reach, engagement and the enquiries social media brings in.",
    localContext: [
      { title: "Instagram for consumer brands, LinkedIn for B2B", text: "Mumbai's consumer brands live on Instagram reels; its B2B companies and founders are judged on LinkedIn. We pick the channels from where your buyers are, not from habit." },
      { title: "Content that feels local", text: "Festivals, monsoon, cricket and city moments matter to Mumbai audiences. The calendar plans for them early so posts are on time, not late." },
      { title: "Shoots close to home", text: "Being in Navi Mumbai, we can plan product and team shoots at your office or store when stock photos will not do." },
      { title: "Social that ties to ads", text: "The best organic posts become paid campaigns targeted by area and audience, so content and ads work together." },
    ],
    includes: [
      { title: "Strategy and channel plan", text: "Goals, audiences, channels and content themes." },
      { title: "Monthly content calendar", text: "Posts, reels and stories planned a month ahead and approved by you." },
      { title: "Design and video", text: "Brand-consistent creatives, carousels and short videos." },
      { title: "Publishing and community", text: "Posting, replies to comments and messages, and moderation." },
      { title: "Founder and LinkedIn content", text: "Posts written in the founder's voice for B2B audiences." },
      { title: "Paid social", text: "Meta and LinkedIn campaigns for reach, leads and sales." },
      { title: "Monthly report", text: "Reach, engagement, followers, leads and what changes next month." },
    ],
    whyLocal: [
      officeLine,
      "Content, ads, PR and websites in one team, so social media connects to the rest of your marketing.",
      "$6M+ in ad spend managed across our marketing work.",
      "Same working hours as you, Monday to Saturday IST.",
    ],
    areas: mumbaiAreas,
    caseStudies: ["kids-apparel-d2c-2025", "women-ethnic-wear-2025", "gifting-decor-2025", "beauty-personal-care-2025"],
    faqs: [
      { q: "How much does a social media agency in Mumbai charge?", a: "It depends on the number of channels, posts and videos a month, whether shoots are needed, and whether paid social is included. We agree a monthly fee after a short consultation; ad spend is paid directly to Meta or LinkedIn." },
      { q: "Which platforms should our business be on?", a: "Usually two at most to start: Instagram for consumer brands, LinkedIn for B2B, Facebook where your audience is older or local. We recommend from where your buyers spend time." },
      { q: "Do you create reels and videos?", a: "Yes. Short videos and reels are part of most monthly plans." },
      { q: "How do you measure results?", a: "Reach and engagement show content is working; enquiries, leads and sales show it is paying. The monthly report covers both." },
      { q: "Can we approve posts before they go live?", a: "Yes. Every month's calendar is shared for approval before anything is posted." },
    ],
    research: "social media marketing agency in mumbai 880/mo KD 12 (IN, DataForSEO Dec 2026). Competitor with a dedicated page: brandstorydigital.in.",
  },
  {
    city: "mumbai",
    slug: "pr-agency",
    serviceKey: "pr/public-relations",
    metaTitle: "PR Agency in Mumbai | Media Relations & Press Releases",
    metaDescription:
      "PR agency serving Mumbai from CBD Belapur: media relations, press releases, founder interviews, digital PR and online reputation for Mumbai companies.",
    h1: "PR Agency in Mumbai",
    intro:
      "We help Mumbai companies and founders get covered by the business, startup and trade media their buyers read, and keep what shows up about them online accurate and credible.",
    answer:
      "S N Digital Solns is a PR agency serving Mumbai from its head office in CBD Belapur, Navi Mumbai. We plan stories, write press releases, pitch journalists in business, startup and trade publications, prepare founders for interviews, and manage online reputation, with a report of every placement and enquiry it brings.",
    localContext: [
      { title: "India's media capital", text: "Many national business publications and TV channels have newsrooms in Mumbai. A story needs a real news angle and the right reporter, not a mass email." },
      { title: "Trade press matters as much as headlines", text: "For B2B companies, a feature in the trade publication your buyers read can do more than a national mention. We plan both." },
      { title: "Founder-led stories", text: "Mumbai's startup and business press often covers people as much as companies. We build founder profiles, interviews and opinion pieces." },
      { title: "Reputation shows up in search", text: "What Google and AI assistants show when someone searches your name is part of PR. We work on reviews, profiles and search results too." },
    ],
    includes: [
      { title: "PR strategy and story list", text: "The news, angles and spokespeople worth pitching over the next quarter." },
      { title: "Press releases", text: "Written, approved and distributed for launches, funding, partnerships and milestones." },
      { title: "Media relations", text: "Targeted pitching to business, startup and trade journalists." },
      { title: "Founder interviews and articles", text: "Briefing, interview preparation and bylined opinion pieces." },
      { title: "Digital PR and reputation", text: "Online placements, review and profile management, and search result clean-up." },
      { title: "Coverage report", text: "Every placement, with links, reach and what it led to." },
    ],
    whyLocal: [
      officeLine,
      "PR, content, social media and websites in one team, so coverage is used across your channels.",
      "We do not promise placements we cannot control. We commit to the stories, the outreach and honest reporting.",
      "Same working hours as you, Monday to Saturday IST.",
    ],
    areas: mumbaiAreas,
    faqs: [
      { q: "How much does a PR agency in Mumbai charge?", a: "It depends on how many announcements and spokespeople there are, which media you want to reach, and whether reputation management is included. Most PR is a monthly fee agreed after a consultation." },
      { q: "Can you guarantee coverage?", a: "No honest agency can: journalists decide what they publish. We commit to strong stories, targeted outreach and a clear report of every response and placement." },
      { q: "How quickly can we get a press release out?", a: "For a ready announcement, usually within a few working days once the release is approved." },
      { q: "Do you handle online reputation?", a: "Yes. Reviews, business profiles, and what shows up when people search your company or founder are part of our digital PR work." },
      { q: "Can we meet in person?", a: "Yes, at our CBD Belapur office or at yours." },
    ],
    research: "pr agency in mumbai 880/mo KD 22 (IN, DataForSEO Dec 2026). Competitor with a dedicated page: brandstorydigital.in.",
  },
  {
    city: "mumbai",
    slug: "performance-marketing-agency",
    serviceKey: "marketing/performance-marketing",
    metaTitle: "Performance Marketing Agency in Mumbai | Google & Meta Ads",
    metaDescription:
      "Performance marketing agency serving Mumbai from CBD Belapur: Google Ads, Meta and LinkedIn campaigns targeted by area, measured on leads and sales.",
    h1: "Performance Marketing Agency in Mumbai",
    intro:
      "We run Google, Meta and LinkedIn ad campaigns for Mumbai businesses, targeted by area and audience and judged on enquiries, sales and cost per lead, not clicks.",
    answer:
      "S N Digital Solns is a performance marketing agency serving Mumbai from its head office in CBD Belapur, Navi Mumbai. We plan, build and manage Google Ads, Meta (Facebook and Instagram) and LinkedIn campaigns, set up conversion tracking first, and report weekly on spend, leads, sales and cost per lead. Across our marketing work we have managed $6M+ in ad spend.",
    localContext: [
      { title: "Target by area, not the whole city", text: "Mumbai is big and traffic is real: a customer in Borivali may never travel to Colaba. We target campaigns by pin code, area and radius around where you can actually serve." },
      { title: "Calls and WhatsApp, not only forms", text: "Many Mumbai buyers prefer to call or message. We track calls and WhatsApp clicks as leads so the numbers reflect real enquiries." },
      { title: "Competitive auctions", text: "Popular Mumbai searches are expensive. We find the specific, higher-intent searches and negative keywords that keep cost per lead down." },
      { title: "Landing pages built in-house", text: "Our developers build and test landing pages, so a better page does not wait on another agency." },
    ],
    includes: [
      { title: "Tracking set-up", text: "Conversion tracking for forms, calls and WhatsApp in Google Ads, Meta and GA4 before spend scales." },
      { title: "Google Ads", text: "Search, Performance Max, YouTube and remarketing campaigns." },
      { title: "Meta and LinkedIn Ads", text: "Facebook, Instagram and LinkedIn campaigns for leads and sales." },
      { title: "Landing pages", text: "Fast pages built for one offer, tested against each other." },
      { title: "Weekly optimisation", text: "Bids, budgets, keywords, audiences and creatives adjusted from the data." },
      { title: "Weekly report", text: "Spend, leads, cost per lead, sales where tracked, and what we change next." },
    ],
    whyLocal: [
      officeLine,
      "$6M+ in ad spend managed and $27M+ in client revenue generated across our marketing work.",
      "Ads, landing pages, SEO and CRM in one team, so leads are tracked from click to sale.",
      "Ad accounts stay in your name; ad spend is paid directly to Google or Meta.",
    ],
    areas: mumbaiAreas,
    caseStudies: ["google-ads-2025-four-accounts", "kids-apparel-d2c-2025", "premium-womenswear-2025"],
    faqs: [
      { q: "How much does a performance marketing agency in Mumbai charge?", a: "Our fee depends on the number of platforms and campaigns and how much creative and landing page work is needed. It is agreed after a consultation. Ad spend is separate and paid directly to Google or Meta." },
      { q: "What budget should we start with?", a: "Enough to get meaningful data within a few weeks for your main offer. We suggest a starting budget after looking at your market and cost per click, and scale only when the cost per lead works." },
      { q: "Do you manage Google Ads accounts?", a: "Yes. We audit existing accounts, fix tracking, restructure campaigns and manage them weekly." },
      { q: "How soon will we see leads?", a: "Campaigns can bring enquiries within days of launch. The first few weeks are for learning which searches, audiences and ads work best." },
      { q: "Who owns the ad accounts?", a: "You do. We work inside accounts in your name." },
    ],
    research: "performance marketing agency in mumbai 480/mo KD 2; ppc company in mumbai 140 (IN, DataForSEO Dec 2026). Competitors: theadroit.in (ppc-services-in-mumbai), brandstorydigital.in (ppc-company-in-mumbai).",
  },
  {
    city: "navi-mumbai",
    slug: "seo-company",
    serviceKey: "marketing/seo-aeo",
    metaTitle: "SEO Company in Navi Mumbai | Local SEO & Google Maps",
    metaDescription:
      "SEO company based in CBD Belapur, Navi Mumbai: local SEO, Google Business Profile, technical and content SEO for businesses in Vashi, Nerul, Kharghar and Panvel.",
    h1: "SEO Company in Navi Mumbai",
    intro:
      "We are based in CBD Belapur. We help Navi Mumbai businesses show up when nearby customers search on Google and Google Maps, and when they ask AI assistants for a recommendation.",
    answer:
      "S N Digital Solns is an SEO company based in CBD Belapur, Navi Mumbai. We handle local SEO and Google Business Profile, technical SEO, area pages and content, and answer engine optimisation for businesses across Vashi, Nerul, Kharghar, Airoli, Panvel and Thane, with a monthly report on rankings, map visibility and enquiries.",
    localContext: [
      { title: "Node by node", text: "Navi Mumbai buyers search by node: Vashi, Nerul, Kharghar, Belapur, Airoli. Google Maps results change from one node to the next, so we check your visibility in each area you serve." },
      { title: "Reviews decide the map", text: "Businesses with a steady flow of genuine Google reviews hold the map pack. We set up a simple review request routine for your customers." },
      { title: "Local business, national buyers", text: "Many Navi Mumbai manufacturers, schools and service firms sell beyond the city. We balance local map visibility with pages that rank across India." },
      { title: "Accurate details everywhere", text: "Name, address, phone and hours must match on your site, Google, JustDial and other directories. Mismatches cost rankings." },
    ],
    includes: [
      { title: "Google Business Profile", text: "Categories, services, photos, weekly posts, Q&A and review replies." },
      { title: "Review routine", text: "A short, compliant way to ask happy customers for reviews." },
      { title: "Citations and directories", text: "Consistent listings on JustDial, Bing Places and industry directories." },
      { title: "Area and service pages", text: "Pages for the nodes and services you want to win." },
      { title: "Technical SEO", text: "Speed, indexing, mobile layout and schema, fixed by our developers." },
      { title: "Map rank tracking", text: "Your position in Google Maps checked across the areas you serve." },
      { title: "Monthly report", text: "Rankings, map visibility, calls, direction requests and enquiries." },
    ],
    whyLocal: [
      "Our office is in Sector 11, CBD Belapur. We can meet you the same week.",
      "SEO and development in one team, so fixes do not wait on another vendor.",
      "417+ websites built, so we know what holds a local business site back.",
      "No guaranteed rankings. We agree realistic targets and report against them.",
    ],
    areas: naviAreas,
    faqs: [
      { q: "How much does SEO cost in Navi Mumbai?", a: "It depends on how many areas and services you want to rank for, the state of your site, and how much content and review work is needed. We agree a monthly fee after a short consultation." },
      { q: "How do we get into the Google Maps top three?", a: "A complete, accurate Google Business Profile, the right categories, regular genuine reviews, photos and posts, and a website that backs up the same details. Distance to the searcher also matters, which no one can change." },
      { q: "Can you help a business with more than one branch?", a: "Yes. Each branch gets its own profile and area page, with consistent details." },
      { q: "How long does local SEO take?", a: "Profile and citation fixes often show within weeks. Steady map rankings usually build over a few months of reviews and content." },
      { q: "Where is your office?", a: "Office No. A-302, 3rd Floor, Shree Nand Dham, Sector 11, CBD Belapur, Navi Mumbai 400614." },
    ],
    research: "seo company in navi mumbai 720/mo KD 0 (IN, DataForSEO Dec 2026). Competitor with a dedicated page: theadroit.in (seo-company-navi-mumbai).",
  },
  {
    city: "navi-mumbai",
    slug: "website-development-company",
    serviceKey: "development/website-development",
    metaTitle: "Website Development Company in Navi Mumbai | Web Design",
    metaDescription:
      "Website design and development company in CBD Belapur, Navi Mumbai: business websites, ecommerce, school and college sites, redesigns and maintenance.",
    h1: "Website Development Company in Navi Mumbai",
    intro:
      "We are a website design and development team in CBD Belapur. We build fast, mobile-first websites for Navi Mumbai businesses, manufacturers, schools and colleges, ready for Google from launch.",
    answer:
      "S N Digital Solns is a website development company based in CBD Belapur, Navi Mumbai. We design and build business websites, ecommerce stores, school and college websites, redesigns and landing pages, with SEO set-up, speed and mobile layout included, and maintenance after launch. Our team of 72 has built 417+ websites.",
    localContext: [
      { title: "Schools and colleges", text: "Education is one of our largest website categories: admissions pages, notices, galleries and departments that staff can update themselves." },
      { title: "Manufacturers and industrial firms", text: "Navi Mumbai's industrial belt needs product catalogues, enquiry forms and export-ready pages that buyers abroad can trust." },
      { title: "Local service businesses", text: "Clinics, shops and service firms need click-to-call, WhatsApp, maps and a site that supports their Google Business Profile." },
      { title: "Meet the team that builds it", text: "Workshops, content reviews and training can happen at our Belapur office." },
    ],
    includes: [
      { title: "Discovery and sitemap", text: "Pages, content and the searches each page should win." },
      { title: "Custom design", text: "Mobile layout first, in your brand, approved before build." },
      { title: "Development", text: "WordPress, Shopify, WooCommerce, Next.js or custom code." },
      { title: "SEO set-up", text: "Titles, schema, sitemap, redirects and Search Console." },
      { title: "Training and handover", text: "Your team learns to update the site; you own the accounts." },
      { title: "Maintenance", text: "Updates, backups, security and changes after launch." },
    ],
    whyLocal: [
      "Our office is in Sector 11, CBD Belapur. Meet the people building your site.",
      "417+ websites and 74+ applications developed since 2020.",
      "Design, development, SEO and marketing in one team.",
      "You own the code, domain and hosting accounts.",
    ],
    areas: naviAreas,
    portfolio: "Education",
    faqs: [
      { q: "How much does website development cost in Navi Mumbai?", a: "It depends on the number of pages, custom design, content and integrations such as payments, admissions forms or CRM. We give a fixed quote after a short consultation." },
      { q: "Do you build school and college websites?", a: "Yes. Education is one of our largest portfolio categories. Live examples are shown on this page and in our portfolio." },
      { q: "Can our staff update the website?", a: "Yes. We build on a content system your team can use and train them at handover." },
      { q: "Do you redesign old websites?", a: "Yes, keeping the pages that already rank and redirecting old addresses so search traffic is not lost." },
      { q: "Where is your office?", a: "Office No. A-302, 3rd Floor, Shree Nand Dham, Sector 11, CBD Belapur, Navi Mumbai 400614." },
    ],
    research: "website development company in navi mumbai 320/mo KD 13; website development company in thane 320 (IN, DataForSEO Dec 2026). Competitors: xeedesign.com, vipulpore.com, metaminds.studio (Thane).",
  },
];

export const localPath = (l: LocalService) => `/locations/${l.city}/${l.slug}/`;

export function getLocalService(city: string, slug: string) {
  return localServices.find((l) => l.city === city && l.slug === slug);
}

export const localServicesFor = (city: string) => localServices.filter((l) => l.city === city);

export const localServicesForService = (serviceKey: string) => localServices.filter((l) => l.serviceKey === serviceKey);
