/* Single source of truth for SORYTH's copy: every page template and the sitemap read from here,
   so adding a division, industry or service is one entry — never a new page file. */

export const SITE = {
  name: "SORYTH",
  url: "https://soryth-plum-and-gold.lovable.app",
  email: "hello@soryth.com",
  base: "Ahmedabad, Gujarat",
  serves: "businesses in India and internationally",
  philosophy: "The Infinite Origin",
  line: "One origin. Infinite directions.",
  summary:
    "SORYTH is a multidisciplinary business ecosystem. We bring strategy, creativity, technology and business intelligence together to help organisations build, evolve and grow.",
};
export const CONTACT = `mailto:${SITE.email}`;
export const enquiry = (topic: string) => `mailto:${SITE.email}?subject=${encodeURIComponent(`Enquiry: ${topic}`)}`;

export const letters: [string, string, string][] = [
  ["S", "Synergy", "Diverse capabilities, people and ideas brought into one room — so nothing is lost between vendors."],
  ["O", "Origin", "The starting point of every vision. We begin with yours, not with a service menu."],
  ["R", "Revolution", "Questioning the default way things are done, and changing what no longer works."],
  ["Y", "Yield", "Strategy, creativity and effort turned into outcomes you can measure."],
  ["T", "Transformation", "Brands, businesses and teams evolved into something greater than they were."],
  ["H", "Horizon", "Always looking at what comes next — the next market, the next capability, the next beginning."],
];

export type Division = {
  slug: string; no: string; name: string; full: string; short: string; summary: string; value: string; intro: string;
  services: string[]; problems: string[]; deliverables: string[]; industries: string[];
  seoTitle: string; seoDescription: string;
};
export const divisions: Division[] = [
  {
    slug: "brand", no: "01", name: "Brand", full: "Brand Strategy & Creative", summary: "Define what makes your business distinctive. Build a brand with a clear position, consistent identity and meaningful connection with its audience.", value: "Clearer differentiation, consistent communication across every channel and a brand that supports pricing and growth — instead of being rebuilt with every new campaign.", short: "Strategy, positioning, identity",
    intro: "A brand is the promise a business keeps every day. Our Brand division defines what that promise is, who it is for, and how it looks, sounds and behaves — so every team and every channel tells the same story.",
    services: ["Brand research", "Brand positioning", "Brand architecture", "Naming and messaging", "Visual identity", "Brand guidelines", "Creative direction", "Packaging and collateral"],
    problems: ["Customers can't explain what makes you different", "The brand looks different on every channel", "A new product, location or audience doesn't fit the existing brand", "Price pressure because the brand is seen as interchangeable"],
    deliverables: ["Positioning and brand platform", "Messaging framework and tone of voice", "Visual identity system and guidelines", "Brand architecture for products or sub-brands", "Launch and roll-out plan"],
    industries: ["fashion-lifestyle", "food-hospitality", "healthcare", "enterprise"],
    seoTitle: "Brand Strategy & Identity — SORYTH Brand Division",
    seoDescription: "Brand strategy, positioning, identity and creative direction from SORYTH — one brand platform that every team and channel can use.",
  },
  {
    slug: "growth", no: "02", name: "Growth", full: "360° Marketing & Growth", summary: "Connect every customer touchpoint through a coordinated growth strategy, from awareness and acquisition to conversion and retention.", value: "Marketing spend tied to enquiries, customers and retention, with one plan and one report instead of disconnected channels and vendors.", short: "360° marketing, acquisition, CRM",
    intro: "Growth connects the brand to revenue. The division plans and runs marketing across digital and offline channels, then ties every activity back to leads, customers and retention.",
    services: ["Marketing strategy", "Digital marketing", "Performance marketing", "SEO, AEO and GEO", "Social media", "Content strategy", "CRM and lifecycle marketing", "Campaign management", "Marketing analytics"],
    problems: ["Marketing spend rises but enquiries don't", "Channels are run by different vendors with different goals", "Leads arrive but nobody follows them up consistently", "Search visibility is declining"],
    deliverables: ["Channel strategy and media plan", "Campaigns across paid, owned and earned media", "Search and content roadmap", "CRM pipeline and follow-up workflows", "Weekly performance reporting"],
    industries: ["food-hospitality", "fashion-lifestyle", "healthcare", "enterprise"],
    seoTitle: "Growth & 360° Marketing Services — SORYTH Growth Division",
    seoDescription: "Integrated 360° marketing, performance, SEO/AEO, PR and CRM from SORYTH's Growth division — every channel tied to a business objective.",
  },
  {
    slug: "intelligence", no: "03", name: "Intelligence", full: "Intelligence & Strategy", summary: "Replace assumptions with evidence. Understand your market, competitors, customers and opportunities before deciding what comes next.", value: "Decisions made on evidence: you know where demand comes from, where it leaks and which opportunity deserves the next investment.", short: "Research, analytics, AI",
    intro: "Decisions are only as good as the evidence behind them. Intelligence researches markets and competitors, sets up measurement, and uses analytics and AI to show where the next rupee should go.",
    services: ["Market research", "Competitor intelligence", "Business diagnostics", "Customer research", "Business intelligence", "Data analytics", "Growth opportunity mapping", "Strategic advisory"],
    problems: ["You don't know which channel actually drives sales", "Decisions rely on opinion rather than data", "Data sits in tools that don't talk to each other", "You are entering a market you don't fully understand"],
    deliverables: ["Market and competitor reports", "Measurement plan and attribution set-up", "Dashboards for leadership", "Benchmark audits from public data", "AI use-case assessment"],
    industries: ["enterprise", "healthcare", "food-hospitality", "fashion-lifestyle"],
    seoTitle: "Market Research, Analytics & AI — SORYTH Intelligence",
    seoDescription: "Market research, competitive intelligence, attribution, dashboards and applied AI from SORYTH — decisions backed by evidence.",
  },
  {
    slug: "ventures", no: "04", name: "Ventures", full: "Ventures & Business Development", summary: "Identify opportunities, build partnerships and develop the commercial foundations for new markets, products and business ventures.", value: "New markets, products and partnerships tested on a small scale before major investment, with a clear plan for what to scale.", short: "Partnerships, market entry, expansion",
    intro: "Ventures helps businesses grow beyond what they do today — new markets, new lines, new partners. We shape the opportunity, test it, and build the plan to scale it.",
    services: ["Business development", "Market entry strategy", "Expansion planning", "Partnership development", "Venture strategy", "Business model development", "Commercial strategy", "Go-to-market planning"],
    problems: ["Growth in the core market is slowing", "An expansion idea needs testing before major investment", "You need the right partners to reach a new audience", "A new venture needs a plan, a brand and a launch"],
    deliverables: ["Opportunity and feasibility assessment", "Market-entry plan", "Partnership shortlist and outreach", "Pilot design and success criteria", "Launch roadmap"],
    industries: ["food-hospitality", "fashion-lifestyle", "enterprise"],
    seoTitle: "Market Entry, Partnerships & New Ventures — SORYTH Ventures",
    seoDescription: "SORYTH Ventures helps businesses assess opportunities, enter new markets, find partners and launch new ventures with a tested plan.",
  },
  {
    slug: "technology", no: "05", name: "Technology", full: "Technology & Digital Solutions", summary: "Build the digital systems and technology infrastructure that make businesses more capable, connected and efficient.", value: "Websites, products and systems your team actually uses — fewer manual tasks, better data and customer journeys that convert.", short: "Web, e-commerce, automation",
    intro: "Technology builds the systems growth runs on — websites, stores, products, CRMs and automations — chosen for what the business needs, not for what is fashionable.",
    services: ["Website development", "E-commerce development", "Custom software", "Digital products", "AI integration", "Business automation", "System integrations", "Digital transformation", "Technology consulting"],
    problems: ["The website looks fine but doesn't convert", "Teams repeat manual work every day", "Online ordering or booking is clumsy", "Tools are bought but never fully adopted"],
    deliverables: ["Website or e-commerce build", "Booking, ordering and lead-capture flows", "CRM set-up and integrations", "Automated workflows", "Technical roadmap"],
    industries: ["enterprise", "food-hospitality", "fashion-lifestyle", "healthcare"],
    seoTitle: "Website, E-commerce & Automation — SORYTH Technology",
    seoDescription: "Websites, e-commerce, digital products, CRM and AI-led automation from SORYTH Technology — systems built around how your business grows.",
  },
  {
    slug: "people", no: "06", name: "People", full: "People & Organisation", summary: "Build the teams, structures and organisational capabilities needed to support sustainable business growth.", value: "The right people in clearly defined roles, so the strategy you agree can actually be delivered as the business grows.", short: "Talent, HR, organisation",
    intro: "Strategy is delivered by people. The People division helps businesses hire, organise and develop the teams their next stage of growth needs.",
    services: ["Recruitment strategy", "Talent acquisition", "Executive hiring", "HR consulting", "Organisational design", "Workforce planning", "Employer branding", "HR technology and automation"],
    problems: ["Growth is limited by the team you can hire", "Roles and responsibilities are unclear", "A new capability needs building in-house", "Culture is changing as the business scales"],
    deliverables: ["Organisation design and role definitions", "Hiring plan and recruitment support", "Workforce plan", "People processes and policies", "Capability-building programme"],
    industries: ["enterprise", "healthcare", "food-hospitality"],
    seoTitle: "Talent, HR Consulting & Organisation Design — SORYTH People",
    seoDescription: "Talent acquisition, recruitment strategy, HR consulting and organisational development from SORYTH People.",
  },
];

export type Industry = {
  slug: string; name: string; tagline: string; intro: string; focus: string[]; challenges: string[];
  divisions: string[]; services: string[]; seoTitle: string; seoDescription: string; proof?: string; promise: string; solutions: string[];
};
export const industries: Industry[] = [
  {
    slug: "food-hospitality", name: "Food & Hospitality", tagline: "From first visit to regular.",
    intro: "Restaurants, cafés, hotels and food brands win on experience, repeat visits and local discovery. We connect the brand, the menu story, online ordering and marketing into one growth system.",
    focus: ["Restaurant branding", "Hospitality marketing", "Food brand strategy", "Restaurant launches", "Digital presence", "Social media and content", "Performance marketing", "Customer acquisition", "Loyalty and retention", "Website and online ordering", "Market expansion"],
    promise: "Build a stronger hospitality business through customer experience, local discovery, brand differentiation and connected operations.", solutions: ["Branding", "Google Business Profile optimisation", "Local SEO", "Performance marketing", "CRM", "Websites", "Ordering systems", "Automation"],
    challenges: ["Heavy dependence on delivery aggregators", "Weak local search visibility", "Inconsistent customer experiences", "Limited repeat business", "Fragmented marketing", "Operational inefficiencies"],
    divisions: ["brand", "growth", "technology", "ventures"], services: ["360-marketing", "brand-strategy", "performance-marketing"],
    seoTitle: "Restaurant & Hospitality Marketing and Branding — SORYTH",
    seoDescription: "Restaurant branding, food brand strategy, launches, online ordering and hospitality marketing from SORYTH, Ahmedabad.",
  },
  {
    slug: "fashion-lifestyle", name: "Fashion & Lifestyle", tagline: "Desire, built with discipline.",
    intro: "Fashion and lifestyle brands are bought on identity and story. We build distinctive brands, campaigns and content, then connect them to e-commerce and acquisition so desire becomes sales.",
    focus: ["Fashion brand development", "Luxury brand positioning", "Brand identity", "Creative direction", "Fashion campaigns", "Influencer marketing", "Content production", "E-commerce", "Digital marketing", "Customer acquisition", "Brand storytelling"],
    promise: "Build distinctive brands and connected commerce experiences that turn attention into customer relationships.", solutions: ["Brand strategy", "Identity", "E-commerce", "Content", "Performance marketing", "CRM", "Customer retention", "Analytics"],
    challenges: ["Weak brand differentiation", "High acquisition costs", "Marketplace dependency", "Low customer retention", "Disconnected e-commerce and marketing", "Inconsistent visual identity"],
    divisions: ["brand", "growth", "technology"], services: ["brand-strategy", "360-marketing", "public-relations"],
    seoTitle: "Fashion Brand Strategy & Marketing — SORYTH",
    seoDescription: "Fashion and luxury brand positioning, creative direction, campaigns, influencer marketing and e-commerce growth from SORYTH.",
  },
  {
    slug: "healthcare", name: "Healthcare & Clinics", tagline: "Trust, found locally.",
    intro: "Patients choose clinics on trust, reputation and how easy it is to book. We help healthcare brands position clearly, appear in local search, manage reputation and turn enquiries into appointments — responsibly.",
    focus: ["Healthcare branding", "Clinic positioning", "Patient acquisition", "Reputation management", "Local SEO", "Healthcare content strategy", "Digital campaigns", "Website optimisation", "Patient communication", "Multi-location growth"],
    promise: "Build trust, improve patient discovery and create smoother journeys from the first enquiry to ongoing engagement.", solutions: ["Healthcare branding", "Local SEO", "Compliant marketing", "Website development", "Enquiry management", "Booking systems", "Workflow automation"],
    challenges: ["Low local visibility", "Lost enquiries", "Difficult appointment journeys", "Weak patient communication", "Fragmented systems", "Inconsistent brand trust"],
    divisions: ["brand", "growth", "intelligence", "technology"], services: ["seo-aeo", "performance-marketing", "brand-strategy"],
    proof: "clinic-chain-diagnostic",
    seoTitle: "Healthcare & Clinic Marketing, Branding and Local SEO — SORYTH",
    seoDescription: "Clinic branding, patient acquisition, local SEO, reputation management and multi-location growth for healthcare brands, from SORYTH.",
  },
  {
    slug: "enterprise", name: "Enterprise & Corporates", tagline: "Complexity, made to move.",
    intro: "Larger organisations need positioning that holds across divisions, marketing that wins B2B buyers, and technology that teams actually use. We bring strategy, intelligence and transformation under one engagement.",
    focus: ["Corporate positioning", "B2B marketing", "Enterprise growth strategy", "Digital transformation", "Business intelligence", "Technology integration", "Automation", "CRM", "Organisational development", "Strategic consulting", "Business expansion"],
    promise: "Connect strategy, technology and organisational capabilities to solve complex business challenges.", solutions: ["Business intelligence", "Digital transformation", "Technology consulting", "Enterprise automation", "Recruitment", "Strategic advisory"],
    challenges: ["Disconnected systems", "Fragmented reporting", "Operational inefficiencies", "Complex technology environments", "Organisational silos", "Difficult market expansion"],
    divisions: ["intelligence", "technology", "people", "brand"], services: ["technology", "brand-strategy", "360-marketing"],
    seoTitle: "Enterprise Digital Transformation & B2B Strategy — SORYTH",
    seoDescription: "Corporate positioning, B2B marketing, business intelligence, CRM, automation and digital transformation for enterprises, from SORYTH.",
  },
];

export type Service = {
  slug: string; name: string; division: string; headline: string; answer: string; body: string[];
  capabilities: [string, string][]; seoTitle: string; seoDescription: string;
};
export const services: Service[] = [
  {
    slug: "360-marketing", name: "360° Marketing", division: "growth", headline: "Every touchpoint. One connected strategy.",
    answer: "360° marketing is an integrated approach where brand, content, digital acquisition, PR, search and offline activity are planned as one system with shared objectives — instead of separate channels run by separate vendors.",
    body: [
      "From the first brand impression to the final conversion, every interaction matters. SORYTH connects strategy, creativity, technology and performance across the complete marketing ecosystem.",
      "We bring brand positioning, creative campaigns, digital acquisition, public relations, content production, search visibility and offline activations together under one integrated strategy. Every channel serves a purpose, every activity connects to a business objective, and every engagement is measured against meaningful outcomes.",
      "Not every client needs every channel. We scope each engagement around your objectives, budget and stage — and add channels only when the evidence says they will pay back.",
    ],
    capabilities: [
      ["Brand strategy and positioning", "Strategy"], ["Marketing strategy and planning", "Strategy"], ["Market research and competitor analysis", "Strategy"],
      ["Creative direction and graphic design", "Create"], ["Content strategy and production", "Create"], ["Photography and videography", "Create"],
      ["Social media strategy and management", "Reach"], ["Performance marketing", "Reach"], ["Meta and Google advertising", "Reach"], ["SEO", "Reach"], ["AEO and GEO", "Reach"],
      ["Public relations and media", "Reach"], ["Influencer and creator marketing", "Reach"], ["Events and brand activations", "Reach"], ["Offline campaigns and advertising", "Reach"],
      ["Website and e-commerce marketing", "Convert"], ["Conversion rate optimisation", "Convert"], ["Email and marketing automation", "Convert"], ["CRM and lead management", "Convert"],
      ["Analytics, attribution and reporting", "Measure"],
    ],
    seoTitle: "360° Marketing Services — Integrated Digital & Offline Marketing | SORYTH",
    seoDescription: "Integrated 360 degree marketing from SORYTH: strategy, creative, performance, SEO/AEO, PR, influencer, events and CRM planned as one system.",
  },
  {
    slug: "brand-strategy", name: "Brand Strategy", division: "brand", headline: "Know what you stand for. Show it everywhere.",
    answer: "Brand strategy defines who a business serves, why it is different and how it should be expressed — giving every product, campaign and team one clear direction.",
    body: [
      "We start with research: customers, competitors and the business's own ambitions. From that we build a positioning, a brand platform and a messaging framework your teams can actually use.",
      "Where the brand needs a new look, we develop the identity system and guidelines, then plan the roll-out across every touchpoint.",
    ],
    capabilities: [["Audience and competitor research", "Research"], ["Positioning", "Strategy"], ["Brand platform and messaging", "Strategy"], ["Brand architecture", "Strategy"], ["Visual identity", "Identity"], ["Guidelines", "Identity"], ["Roll-out planning", "Launch"]],
    seoTitle: "Brand Strategy & Positioning Services — SORYTH",
    seoDescription: "Brand strategy, positioning, brand architecture and identity development from SORYTH — research-led and built for roll-out.",
  },
  {
    slug: "performance-marketing", name: "Performance Marketing", division: "growth", headline: "Spend that answers for itself.",
    answer: "Performance marketing is paid advertising measured against business outcomes — leads, bookings, orders — with budgets moved toward what is proven to work.",
    body: [
      "We plan and run campaigns on Meta, Google and other relevant platforms, with tracking set up before the first rupee is spent.",
      "Every week we report results against your own baseline, cut what isn't working and scale what is. We fix landing pages and follow-up too, because clicks that don't convert are a leak, not a result.",
    ],
    capabilities: [["Measurement and tracking set-up", "Measure"], ["Meta advertising", "Reach"], ["Google Ads", "Reach"], ["Creative testing", "Create"], ["Landing pages and CRO", "Convert"], ["Weekly reporting", "Measure"]],
    seoTitle: "Performance Marketing — Meta & Google Ads Management | SORYTH",
    seoDescription: "Performance marketing on Meta and Google from SORYTH: tracking first, weekly reporting, creative testing and conversion fixes.",
  },
  {
    slug: "seo-aeo", name: "SEO, AEO & GEO", division: "growth", headline: "Be found — by people and by AI.",
    answer: "SEO helps pages rank in search engines; AEO (answer engine optimisation) and GEO (generative engine optimisation) help your business be understood and cited by AI assistants. All three rely on clear, structured, trustworthy content.",
    body: [
      "We audit technical health, content and local listings, then build a roadmap ranked by commercial impact — often the biggest wins come from fixing pages you already have.",
      "We write and structure content so it answers real questions directly, add valid structured data, and keep business information consistent everywhere it appears. We don't promise rankings; we report movement against your baseline.",
    ],
    capabilities: [["Technical SEO audit", "Audit"], ["Local SEO and listings", "Reach"], ["Content strategy", "Create"], ["Structured data", "Build"], ["AEO / GEO content structure", "Create"], ["Search reporting", "Measure"]],
    seoTitle: "SEO, AEO & GEO Services — Search and AI Visibility | SORYTH",
    seoDescription: "SEO audits, local SEO, content strategy and AEO/GEO from SORYTH — visibility in search engines and AI assistants, with honest reporting.",
  },
  {
    slug: "public-relations", name: "Public Relations", division: "growth", headline: "Earned attention, with intent.",
    answer: "Public relations builds reputation through earned media — press, features, partnerships and creators — so others tell your story credibly.",
    body: [
      "We shape the story worth telling, identify the media and creators your audience trusts, and plan announcements around launches, milestones and expertise.",
      "PR is planned alongside your marketing calendar so coverage drives search, social and sales rather than sitting on its own.",
    ],
    capabilities: [["Story and message development", "Strategy"], ["Media relations", "Reach"], ["Influencer and creator partnerships", "Reach"], ["Launch and event PR", "Reach"], ["Founder visibility", "Reach"], ["Coverage reporting", "Measure"]],
    seoTitle: "Public Relations & Media Services — SORYTH",
    seoDescription: "PR, media relations, creator partnerships and launch publicity from SORYTH — earned attention connected to your marketing plan.",
  },
  {
    slug: "technology", name: "Websites & Technology", division: "technology", headline: "Systems your growth can run on.",
    answer: "Our technology service designs and builds websites, e-commerce stores, CRMs and automations that serve a specific business goal — usually more enquiries, smoother operations or better data.",
    body: [
      "We start from the journey a customer takes and the work your team repeats, then choose the simplest technology that fixes both.",
      "Builds ship with analytics, clear ownership and documentation, so your team can run them after launch.",
    ],
    capabilities: [["Websites", "Build"], ["E-commerce", "Build"], ["Booking and ordering flows", "Build"], ["CRM set-up", "Build"], ["AI and workflow automation", "Automate"], ["Analytics", "Measure"]],
    seoTitle: "Website Development, E-commerce & Automation Services — SORYTH",
    seoDescription: "Website development, e-commerce, CRM set-up and AI automation from SORYTH Technology — built around a measurable business goal.",
  },
];

export type ServiceDetail = { who: string[]; problems: string[]; process: string[]; faqs: [string, string][] };
/** Extra service-page sections, keyed by service slug. */
export const serviceDetail: Record<string, ServiceDetail> = {
  "360-marketing": {
    who: ["Businesses running several channels through separate vendors", "Brands preparing a launch or entering a new market", "Teams whose marketing spend rises faster than enquiries"],
    problems: ["Channels that don't share objectives or data", "Content that looks good but doesn't convert", "No single view of what drives customers", "Leads that arrive but are not followed up"],
    process: ["Research", "Strategy", "Content", "Distribution", "Acquisition", "Retention", "Measurement"],
    faqs: [["Do I need every channel?", "No. We scope only the channels your objectives and budget need, and add more when the evidence supports it."], ["Is ad spend included?", "No. Media spend is billed separately at cost."]],
  },
  "brand-strategy": {
    who: ["Businesses customers can't easily tell apart from competitors", "Companies launching a new product, venture or sub-brand", "Brands that look different on every channel"],
    problems: ["Unclear positioning", "Inconsistent identity and messaging", "Price pressure from being seen as interchangeable", "A brand that no longer fits the business"],
    process: ["Discovery", "Audience research", "Positioning", "Brand architecture", "Naming and messaging", "Visual identity", "Guidelines and applications"],
    faqs: [["Do you only redesign logos?", "No. Identity follows strategy: we define the position and message first, then the visual system."], ["Can you work with our existing identity?", "Yes. Often the right answer is to sharpen the strategy and guidelines rather than start again."]],
  },
  "performance-marketing": {
    who: ["Businesses spending on Meta or Google without clear attribution", "Teams that need predictable lead or order flow", "Brands scaling paid acquisition into new markets"],
    problems: ["Rising cost per lead", "Tracking that can't connect spend to sales", "Landing pages that leak clicks", "Creative that is never properly tested"],
    process: ["Campaign strategy", "Audience segmentation", "Conversion tracking", "Campaign creative", "Google and Meta Ads", "Landing page optimisation", "Attribution and reporting"],
    faqs: [["Do you guarantee ROAS?", "No. We don't promise returns or conversion numbers; we report results against your own baseline and move budget toward what works."], ["Which platforms do you run?", "Mainly Google and Meta, plus others when your audience is genuinely there."]],
  },
  "seo-aeo": {
    who: ["Businesses losing search visibility", "Multi-location brands that need to be found locally", "Companies that want their content understood by AI assistants"],
    problems: ["Traffic going to pages that never convert", "Weak local listings and Google Business Profiles", "Technical issues blocking indexing", "Content that doesn't answer real questions"],
    process: ["Technical and on-page audit", "Keyword research", "Content strategy", "Local SEO and Google Business Profile", "Structured data", "Content optimisation and internal linking", "Search performance measurement"],
    faqs: [["What is the difference between SEO, AEO and GEO?", "SEO improves discoverability in traditional search engines. AEO structures useful, direct answers for answer-oriented search experiences. GEO improves the visibility, authority and usefulness of content in generative AI discovery environments."], ["Can you guarantee rankings or AI citations?", "No one honestly can. We fix what is in your control and report movement against your baseline."]],
  },
  "public-relations": {
    who: ["Founders building a public profile", "Businesses preparing a launch or milestone announcement", "Brands that need to strengthen or protect their reputation"],
    problems: ["Good work nobody outside the business hears about", "No clear story for media or partners", "Coverage that isn't connected to marketing", "Reputation risks without a plan"],
    process: ["PR strategy", "Story and message development", "Media relations and outreach", "Press releases", "Founder positioning and thought leadership", "Reputation management", "Coverage reporting"],
    faqs: [["Do you guarantee coverage?", "No. Earned media is earned; we build the story and relationships that give it the best chance."], ["Can PR work alongside our marketing?", "Yes — we plan announcements around your marketing calendar so coverage supports search, social and sales."]],
  },
  "technology": {
    who: ["Businesses whose website looks fine but doesn't convert", "Teams repeating manual work every day", "Brands moving to their own e-commerce or booking system"],
    problems: ["Clumsy booking, ordering or enquiry journeys", "Disconnected tools and data", "Software bought but never adopted", "No analytics on what visitors actually do"],
    process: ["Website strategy", "UX/UI design", "Development and e-commerce", "Custom software and AI solutions", "Automation and API integrations", "Launch with analytics", "Maintenance and optimisation"],
    faqs: [["Do you build custom software?", "Yes, where it is the simplest way to solve the problem; otherwise we configure proven tools."], ["Who owns the build?", "You do. Builds ship with documentation and clear ownership so your team can run them."]],
  },
};

export const stages: { name: string; text: string; get: string; you: string; outputs: string[] }[] = [
  { name: "Discover", text: "Understand the business, market, customers, competition and opportunities.", get: "An audit from public data and your own numbers, with a ranked list of leaks.", you: "A kick-off conversation and access to whatever data you can share.", outputs: ["Business discovery", "Stakeholder interviews", "Market research", "Competitor analysis", "Current-state assessment"] },
  { name: "Define", text: "Establish objectives, positioning, priorities and measurable success criteria.", get: "Agreed priorities, KPIs and budget at the Day-30 decision gate.", you: "One decision meeting with the people who own the outcome.", outputs: ["Strategic priorities", "Objectives", "Success metrics", "Opportunity mapping", "Engagement roadmap"] },
  { name: "Design", text: "Develop the strategy, creative direction, systems and execution roadmap.", get: "The plan, the creative and the systems design for a pilot.", you: "Feedback and approvals at agreed checkpoints.", outputs: ["Strategy", "Creative direction", "Systems architecture", "Prototypes", "Execution plans"] },
  { name: "Deliver", text: "Execute the approved initiatives and implement the required capabilities.", get: "Campaigns, builds and fixes live in a pilot market, reported weekly.", you: "A weekly review — about 30 minutes.", outputs: ["Implemented campaigns", "Brand assets", "Digital products", "Technology integrations", "Operational improvements"] },
  { name: "Develop", text: "Measure, optimise, evolve and scale.", get: "A scale plan for what worked, and a clear stop on what didn't.", you: "A decision on where to grow next.", outputs: ["Performance reviews", "KPI reporting", "Optimisation", "Recommendations", "Growth roadmap"] },
];

export type CaseStudy = {
  slug: string; title: string; context: string; industry: string; challenge: string; approach: string;
  divisions: string[]; execution: string; outcome: string; evidence: [string, string][]; status: string;
};
export const caseStudies: CaseStudy[] = [
  {
    slug: "clinic-chain-diagnostic", title: "Finding where demand leaked across a national clinic chain",
    context: "A national clinic chain (anonymised), assessed before any engagement began.", industry: "healthcare",
    challenge: "The brand was well known, yet search traffic was falling and enquiries weren't growing in line with its footprint.",
    approach: "A public-data diagnostic: search visibility, competitor benchmarks, Google ratings across 48 clinics, and the homepage enquiry journey.",
    divisions: ["intelligence", "growth", "technology"],
    execution: "We audited search performance page by page, benchmarked a smaller rival, sampled ratings by city and mapped every enquiry path.",
    outcome: "A ranked roadmap of 10 priorities, each with a KPI and an owner. This was a pre-engagement diagnostic; implementation results are not reported here.",
    evidence: [["~90%", "of the search decline sat in blog pages that sold nothing"], ["4×", "the search traffic a smaller rival had, with half the clinics"], ["48", "clinics benchmarked on weighted Google rating"], ["1 form", "behind every homepage banner, capturing no context"]],
    status: "Diagnostic · anonymised",
  },
];

export const plans: { name: string; price: string; who: string; includes: string[]; receive: string; next: string; duration: string; involvement: string; purpose: string; stage: string }[] = [
  { name: "Brand audit", price: "₹25,000", who: "Teams who want an honest outside read before committing to anything bigger.", includes: ["Business and search audit", "Competitor benchmark", "Ranked fix list"], receive: "A written audit and a walkthrough call.", next: "Fix it yourselves, or move into a sprint.", duration: "Fixed scope, agreed before we start", involvement: "Access to your numbers and one walkthrough call", purpose: "An honest assessment of brand, positioning and market presence before larger investments.", stage: "Any stage — before a rebrand, launch or bigger marketing spend" },
  { name: "Diagnostic sprint", price: "₹2,20,000", who: "Businesses that know demand is leaking but not where — 30 days to find it and measure it.", includes: ["Funnel diagnostics", "Attribution and reporting set-up", "Day-30 decision gate"], receive: "Working measurement, a diagnosis and an agreed plan.", next: "Go / no-go on a 90-day programme.", duration: "30 days", involvement: "Kick-off, data access and a Day-30 decision meeting", purpose: "Clarity on where to focus: a structured 30-day engagement to diagnose opportunities and set priorities.", stage: "Established businesses that know something needs to change" },
  { name: "90-day programme", price: "₹3,00,000", who: "Leaders ready to diagnose, pilot and run — multiple divisions under one engagement lead.", includes: ["Everything in the sprint", "Pilot build and conversion fixes", "Monthly growth and content partnership"], receive: "A live pilot, weekly reports and a scale plan.", next: "Scale what worked, market by market.", duration: "90 days", involvement: "A weekly 30-minute review and approvals at checkpoints", purpose: "Diagnose, prioritise and execute across the relevant divisions through one coordinated engagement.", stage: "Leadership teams ready to act on a plan" },
];

/** Applies to every plan: what is never included in the fee. */
export const planExclusions = "Ad spend, media buying, shoots and third-party tools are not included and are billed separately at cost. Final fees depend on scope and are confirmed in a written proposal.";

export const faqs: [string, string][] = [
  ["What is SORYTH?", "SORYTH is a multidisciplinary business ecosystem based in Ahmedabad, Gujarat, working with businesses in India and internationally. Six specialist divisions work together under one strategic direction to help organisations build, evolve and grow."],
  ["What does SORYTH stand for?", "It is our brand philosophy, not a translation: Synergy, Origin, Revolution, Yield, Transformation and Horizon. Together they describe The Infinite Origin — every transformation creates another beginning."],
  ["Is SORYTH a marketing agency or a multidisciplinary business partner?", "A multidisciplinary business partner. Marketing is one capability; we also work on brand, research and analytics, new ventures, technology and people, so strategy and execution stay connected."],
  ["Which industries does SORYTH serve?", "We focus on food and hospitality, fashion and lifestyle, healthcare and clinics, and enterprise and corporates. We also take on other sectors where our capabilities fit the problem."],
  ["What are the six divisions?", "Brand Strategy & Creative, 360° Marketing & Growth, Intelligence & Strategy, Ventures & Business Development, Technology & Digital Solutions, and People & Organisation."],
  ["Can I engage only one service?", "Yes. You can engage a single service — such as a brand audit, SEO or a website — and add other capabilities later if the evidence supports it."],
  ["How do the six divisions work together?", "One engagement lead owns your objective and brings in only the divisions the problem needs. They share one plan, one set of KPIs and one report, so nothing is lost between teams."],
  ["What is the 5D framework?", "Our five-stage process: Discover, Define, Design, Deliver and Develop. It moves from understanding the business to agreed priorities, a practical solution, execution and measured improvement. Deliverables depend on the engagement you choose."],
  ["What is included in a brand audit?", "A business and search audit, a competitor benchmark and a ranked list of fixes, delivered as a written audit with a walkthrough call. Scope is fixed and agreed before we start."],
  ["What happens during a diagnostic sprint?", "Over 30 days we diagnose the funnel, set up attribution and reporting, and bring you a diagnosis with an agreed plan at a Day-30 decision meeting — where you decide whether to continue."],
  ["What is included in the 90-day programme?", "Everything in the diagnostic sprint, plus a pilot build and conversion fixes and a monthly growth and content partnership, with a weekly review. The divisions involved depend on the agreed scope."],
  ["How does SORYTH determine pricing?", "Every engagement is scoped and quoted at a fixed fee in INR, excluding GST. Published amounts are starting prices: brand audit from ₹25,000, diagnostic sprint from ₹2,20,000 and 90-day programme from ₹3,00,000. Ad spend, media buying, shoots and third-party tools are billed separately at cost."],
  ["Does SORYTH work with startups?", "Yes, where the problem fits our capabilities — for example positioning, a first website or product, and a go-to-market plan. A brand audit or a single service is often the right starting point."],
  ["Does SORYTH work with established enterprises?", "Yes. For larger organisations we typically work on positioning across business lines, business intelligence, technology integration, automation and organisational capability."],
  ["Does SORYTH work with businesses outside Ahmedabad?", "Yes. We are based in Ahmedabad and work with businesses across India and internationally, mostly remotely with in-person sessions where useful."],
  ["How are results measured?", "Against your own baseline. We set up tracking first, agree KPIs at the start and report regularly. We don't promise rankings or numbers we haven't measured."],
  ["How do I start working with SORYTH?", "Email hello@soryth.com with where your business stands and what you want to change. We reply within two working days and suggest whether an audit, a sprint, a programme or a single service fits."],
];

export const bySlug = <T extends { slug: string }>(list: T[], slug: string) => list.find((x) => x.slug === slug);

/** Selected work shown on the homepage — anonymised by sector, no client names. Image keys map to art in WorkShowcase. */

/* Real projects. Only work the SORYTH team actually did; no invented results. */
export type Project = {
  slug: string; name: string; url: string; category: string; type: string; relation: string; year?: string;
  intro: string; divisions: string[]; context: string; challenge: string; scope: string[];
  strategy: string; execution: string; deliverables: string[]; note: string;
};
export const projects: Project[] = [
  {
    slug: "onlyfounders", name: "OnlyFounders", url: "https://onlyfounders.io/", category: "Technology · Digital product",
    type: "Website, product platform & go-to-market", relation: "Live project · private beta",
    intro: "An AI-native startup incubator for first-time founders — AI agents doing the work, with a human expert checking every outcome.",
    divisions: ["technology", "brand", "growth"],
    context: "OnlyFounders helps first-time founders go from idea to company: incorporation, grants, pitch decks, investor fit and launch — delivered by a team of AI agents (\"AG-Hi\") with a human always in the loop.",
    challenge: "AI startup tools are everywhere, and most look the same. The product had to explain an unfamiliar model — outcomes, not software; AI plus human — and make it feel trustworthy to someone starting their first company.",
    scope: ["Positioning and messaging", "Website design and build", "Product and platform design", "Go-to-market for the private beta"],
    strategy: "We positioned OnlyFounders as a pit crew rather than a tool: \"Not a tool. An AI-native startup incubator. Outcomes, not software.\" Every agent is introduced as a named crew member with one job, and every result carries a \"human checked\" signal, so the human-in-the-loop promise is visible, not just stated.",
    execution: "A dark, playful website with a scroll-driven founder journey (idea → MVP → raise → IPO), a crew of illustrated agent characters, real app screens shown with a test founder, and a waitlist-led private beta. The app itself tracks each service step by step, shows what is waiting on the founder and what is with their expert, and asks the founder to approve a plan once before work begins.",
    deliverables: ["Positioning & brand voice", "Marketing website", "Founder journey storytelling", "AI agent (AG-Hi) presentation", "App: services dashboard & progress tracking", "Plan-approval flow", "Private-beta waitlist launch"],
    note: "Screens are from the live website and app, shown with a test founder account. No usage or business results are claimed here.",
  },
  {
    slug: "artee-and-i", name: "A&I — Artee & I", url: "https://www.arteeandi.com/", category: "Brand · Fashion & lifestyle",
    type: "Brand, ecommerce & product storytelling", relation: "Founder-led venture · built in-house",
    intro: "A contemporary womenswear label built on considered design, Indian craft and small-run production — created in-house by SORYTH's co-founder.",
    divisions: ["brand", "technology"],
    context: "A&I is a founder-led brand from SORYTH co-founder Artee Makhija. It is not an external client engagement — it is where we test our own brand and commerce thinking on a business we run.",
    challenge: "Craft-led fashion is easy to describe and hard to make feel premium online. The brand needed a clear point of view, a storefront that sells, and a way to show the idea, material and craft behind every piece — while being honest that many pieces are made in small runs or on pre-order.",
    scope: ["Brand identity and storytelling", "Ecommerce storefront design and build", "Collection architecture and product storytelling", "Lookbook, craft and journal experience"],
    strategy: "The brand line \"Where an idea becomes a piece\" sets up a four-step story told on every page — idea, form, material, craft — so customers see why a piece costs what it does. Collections are organised as capsules (such as Architecture in Linen) with a clear design reference behind each.",
    execution: "An editorial homepage, collection and product pages with sketches, fabric close-ups and making shots, size and fit guidance, a lookbook, a craft page, a journal and a bespoke enquiry route. Product pages state plainly when a piece is on pre-order and not yet in production.",
    deliverables: ["Brand identity & voice", "Editorial homepage", "Ecommerce storefront", "Collection architecture", "Product detail pages", "Lookbook & journal", "Craft storytelling", "Pre-order journey"],
    note: "Founder-led, in-house project. Pieces marked pre-order on the live site are not yet in production; no sales figures are claimed here.",
  },
];
