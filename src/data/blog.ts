import type { BlogLink } from "@/lib/blog-links";

export type BlogArticle = {
  title: string;
  /** On-page H1 — falls back to `title` when empty */
  h1?: string | null;
  slug: string;
  category: string;
  excerpt: string;
  /** Optional cover — null/empty means UI must not show a default image */
  image: string | null;
  region: string;
  publishedAt: string;
  /** Byline chosen in admin, e.g. "Manager" */
  publishedBy?: string;
  /** SEO title from admin — falls back to `title` in page metadata */
  metaTitle?: string | null;
  /** SEO / social description from admin — falls back to `excerpt` */
  metaDesc?: string | null;
  /** Full briefing body — HTML from CMS or bundled copy */
  content: string;
  takeaways?: string[];
  links?: BlogLink[];
};

export const blogArticles: BlogArticle[] = [
  {
    title: "UK student visa files that stand out from Qatar",
    slug: "stronger-student-visa-file-from-qatar",
    category: "Visa Consultancy",
    excerpt:
      "A clear financial plan, course fit narrative, and embassy-ready document order can transform a student application.",
    image:
      "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=1400&q=85",
    region: "United Kingdom",
    publishedAt: "2026-07-18",
    takeaways: [
      "Course fit must match your academic history and career story",
      "Funds should be sourced, dated, and easy to verify",
      "Document order is part of how officers read your file",
    ],
    content: `
      <p>From Doha, a UK student visa is rarely lost on one missing form. It is usually lost on a file that looks busy but does not tell a clean story. Officers need to see why this course, why this university, and why now — then they need to see that the money and documents line up with that story.</p>
      <h2>Start with course fit, not a pile of PDFs</h2>
      <p>Your CAS, transcripts, and SOP should point in the same direction. If you studied commerce and suddenly apply for a highly technical programme with no bridge, the file feels opportunistic. A short, honest explanation of the academic jump is stronger than extra certificates that do not relate to the course.</p>
      <p>We also check that the university, campus, and intake dates on every letter match. Small mismatches — a different campus name, an old intake, a sponsor letter that predates a job change — are common reasons Qatar-based files get extra questions.</p>
      <h2>Make the financial plan readable</h2>
      <p>Bank statements should cover the required period, show a stable pattern, and match the sponsor’s identity documents. Sudden large deposits need a paper trail. If a parent is sponsoring, the relationship, income, and source of funds should be obvious without a follow-up email.</p>
      <ul>
        <li>Keep statements complete — no missing months in the required window.</li>
        <li>Label sponsorship clearly: who pays, from which account, and why.</li>
        <li>Align tuition, living cost, and travel with the university’s published figures.</li>
      </ul>
      <h2>Submit in embassy-ready order</h2>
      <p>A strong file is easy to audit. Passport bio page, CAS, financials, academic chain, and English evidence should appear in a sequence an officer can follow in minutes. That discipline is what makes Qatar-origin student files look professional — not extra volume.</p>
      <p>If you are preparing an autumn or January intake, book a document review early. Course offers move fast; bank evidence and translations often take longer than expected.</p>
    `,
  },
  {
    title: "Visitor visa mistakes that quietly delay approvals",
    slug: "visitor-visa-mistakes-that-delay-approvals",
    category: "Visa Consultancy",
    excerpt:
      "Weak travel intent, incomplete itineraries, and inconsistent bank evidence are still the most common blockers.",
    image:
      "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1400&q=85",
    region: "Global",
    publishedAt: "2026-07-12",
    takeaways: [
      "Purpose, dates, and bookings must tell one trip story",
      "Home ties in Qatar should be specific, not generic",
      "Bank evidence should match trip length and travel style",
    ],
    content: `
      <p>Visit visas stall when the trip on paper does not look like a real trip. Officers are not looking for a perfect holiday — they are looking for a coherent purpose, a believable itinerary, and a reason you will return to Qatar.</p>
      <h2>Intent that is too vague</h2>
      <p>“Tourism” without cities, dates, or a reason to travel now is a weak file. A family wedding, a short city break, or a conference should be named, dated, and supported. Invitation letters help only when they match passport names, addresses, and the travel window.</p>
      <h2>Itineraries that do not add up</h2>
      <p>Hotel bookings that skip nights, flights that leave before the last hotel night, or a 12-day trip with no day plan all raise the same question: is this itinerary real? Keep reservations consistent. If you are still flexible, say so — but keep a logical route.</p>
      <ul>
        <li>Match flight dates to hotel check-in and check-out.</li>
        <li>Avoid copying generic city lists that ignore your actual route.</li>
        <li>If visiting family, include host details and your own accommodation plan.</li>
      </ul>
      <h2>Bank evidence that fights the story</h2>
      <p>A luxury two-week itinerary with thin account activity looks risky. A modest trip with sudden unexplained cash also looks risky. Show a pattern that can fund the trip you described, plus enough stability in Qatar — employment, business, or family responsibilities — to explain why you return.</p>
      <p>Most delays we see are avoidable: one inconsistent date, one missing page of a statement, or a cover letter that over-promises. A quiet review before submission still saves more time than a rushed file.</p>
    `,
  },
  {
    title: "What skilled migration applicants should prepare early",
    slug: "skilled-migration-documents-to-prepare-early",
    category: "Visa Consultancy",
    excerpt:
      "Skills assessment, employment evidence, and English readiness should start months before the main filing window.",
    image:
      "https://images.unsplash.com/photo-1523482580672-f109ba8cb9be?auto=format&fit=crop&w=1400&q=85",
    region: "Australia",
    publishedAt: "2026-07-04",
    takeaways: [
      "Skills assessment often takes longer than the visa form itself",
      "Employment references must match duties, dates, and hours",
      "English tests should be booked before you feel “ready to file”",
    ],
    content: `
      <p>Skilled migration from Qatar is a sequencing problem. The visa form is rarely the long part. Skills assessment, employment evidence, and English results are. Applicants who start those three early keep options open when a round or invitation window appears.</p>
      <h2>Map the occupation before you collect paper</h2>
      <p>Your nominated occupation has to match real work, not a preferred job title. We compare contracts, reference letters, and day-to-day duties against the assessing authority’s description. If the match is thin, it is better to know that in month one than after a refused assessment.</p>
      <h2>Employment evidence that can be verified</h2>
      <p>Letters should be on letterhead, signed by someone who can confirm your role, and specific about dates, hours, and duties. Payslips, tax records, and organisational charts help when the role is senior or the company is small. Gaps need a short, factual explanation — not a rewrite of history.</p>
      <ul>
        <li>Collect references while you still have access to HR and managers.</li>
        <li>Keep contracts, amendments, and promotion letters in one timeline.</li>
        <li>Scan colour copies that are complete, including stamps and signatures.</li>
      </ul>
      <h2>English and points are a calendar, not a guess</h2>
      <p>Test dates fill up. Results expire. If your strategy depends on a points threshold, book the test with a buffer. The same is true for skills assessment queues — they move slower during peak periods.</p>
      <p>A practical Qatar-based plan is a 90-day document sprint: occupation lock, evidence pack, English booking, then strategy for the visa subclass. That order prevents the most expensive mistake in migration — rushing the form while the file underneath is still incomplete.</p>
    `,
  },
  {
    title: "Schengen short-stay briefings for Qatar-based travelers",
    slug: "schengen-short-stay-briefing-from-qatar",
    category: "Visa Consultancy",
    excerpt:
      "Itinerary logic, hotel consistency, and return-home ties remain the core of a confident Schengen file.",
    image:
      "https://images.unsplash.com/photo-1467269204594-9661b134dd2b?auto=format&fit=crop&w=1400&q=85",
    region: "Europe",
    publishedAt: "2026-06-28",
    takeaways: [
      "Apply to the country that is the main destination or longest stay",
      "Keep hotels, flights, and insurance on the same dates",
      "Show a clear reason to return to Qatar after the trip",
    ],
    content: `
      <p>Schengen short-stay files from Qatar succeed when the trip is easy to understand. Officers want to know which country is the main destination, where you sleep each night, and why this is a visit rather than a relocation.</p>
      <h2>Choose the right consulate</h2>
      <p>If you spend most nights in France, do not build a file that looks Italian. The main destination — or the longest stay — should drive where you apply. Mixed city-hopping is fine when the night count is honest and the first entry still makes sense with your flights.</p>
      <h2>Keep the paper trail consistent</h2>
      <p>Flight reservations, hotels, and travel insurance should cover the same window. A one-day gap in cover, a hotel in a city you never fly to, or a return ticket that leaves before the last booking are the classic Schengen inconsistencies.</p>
      <ul>
        <li>Use a simple day-by-day plan for multi-country trips.</li>
        <li>Name the host if you stay with family, and still show your own return booking.</li>
        <li>Match insurance coverage to the full Schengen period, not only the first country.</li>
      </ul>
      <h2>Return ties should be specific</h2>
      <p>Employment letters, business licences, family responsibilities, and a travel history that shows you come back to Qatar are more useful than a long cover letter. Keep the tone factual. The file should feel like a short European trip from a stable base in Doha.</p>
      <p>If your dates are peak season, start the file early. Appointment slots and document attestations are the usual bottlenecks — not the form itself.</p>
    `,
  },
  {
    title: "Canada visitor pathways: how profiles get reviewed",
    slug: "canada-visitor-pathways-profile-review",
    category: "Visa Consultancy",
    excerpt:
      "Purpose clarity and documentation rhythm matter more than volume. Here is how strong visitor files are framed.",
    image:
      "https://images.unsplash.com/photo-1503614472-8c93d56e92ce?auto=format&fit=crop&w=1400&q=85",
    region: "Canada",
    publishedAt: "2026-06-20",
    takeaways: [
      "A short, specific purpose beats a long generic letter",
      "Funds and employment should match trip length",
      "Family visits need host details that match the application",
    ],
    content: `
      <p>Canada visitor applications from Qatar are read as a whole profile: purpose, funds, ties, and travel history. Extra documents only help if they support that profile. A thick file with a fuzzy purpose is weaker than a short file with a clear trip.</p>
      <h2>Purpose in one paragraph</h2>
      <p>Say what you will do, where, and for how long. Visiting a sibling in Toronto is different from a two-week holiday in Vancouver. If both are true, lead with the main reason and keep the rest in the itinerary. Invitation letters should match names, addresses, and status in Canada.</p>
      <h2>Funds that match the plan</h2>
      <p>Officers look for enough money for the stay you described, plus a pattern that looks like your real life in Qatar. We prefer complete statements over selective screenshots, and we flag large last-minute transfers that have no explanation.</p>
      <ul>
        <li>Show who pays — you, a spouse, or a host — and keep that story stable.</li>
        <li>Include employment or business proof that is current, not last year’s letter.</li>
        <li>Do not hide previous visas or refusals; unexplained history is worse than a past refusal with context.</li>
      </ul>
      <h2>Rhythm beats volume</h2>
      <p>A good Canada visitor file has a cover letter, identity, purpose, funds, ties, and travel plan — in that order. Duplicate affidavits and untranslated extras slow the read. If a document is not in English or French, budget time for a proper translation.</p>
      <p>Book a profile review if your purpose is mixed (tourism plus family, or a short course). Mixed files are common from Qatar and they can work — they just need one primary narrative.</p>
    `,
  },
  {
    title: "Business travel readiness for the United States",
    slug: "us-business-travel-readiness-checklist",
    category: "Visa Consultancy",
    excerpt:
      "From invitation letters to interview narrative, a clean business purpose story reduces avoidable friction.",
    image:
      "https://images.unsplash.com/photo-1485738422979-f5c462d49f74?auto=format&fit=crop&w=1400&q=85",
    region: "United States",
    publishedAt: "2026-06-11",
    takeaways: [
      "Meetings, not employment, should be the purpose of the trip",
      "Company documents in Qatar should match the invitation",
      "Practise a short interview answer that fits the paperwork",
    ],
    content: `
      <p>US business travel from Qatar is smoother when the purpose is obviously temporary. The file should show meetings, conferences, or negotiations — not work that looks like a local job. The interview then becomes a short confirmation of what the documents already say.</p>
      <h2>Invitation and company papers that match</h2>
      <p>The US host letter should name you, your employer, the dates, and the agenda. Your Qatar company letter should confirm the same trip, who pays, and that you return to your role. If job titles differ between the two letters, fix that before the appointment.</p>
      <h2>Keep the trip looking like a trip</h2>
      <p>Long open-ended stays, vague “business development”, or repeated entries without a clear calendar raise questions. A two-week meeting schedule with hotel logic and a return to Doha is easier to defend than an open ticket and a broad purpose.</p>
      <ul>
        <li>Carry a one-page agenda: cities, companies, and meeting types.</li>
        <li>Know who pays expenses and be ready to show it.</li>
        <li>Do not describe activities that sound like hands-on local employment.</li>
      </ul>
      <h2>Interview narrative</h2>
      <p>Officers hear many rehearsed speeches. A better approach is three sentences: who you work for in Qatar, why this US visit is needed now, and when you return. That narrative should match the invitation. If you have travelled to the US before, mention the pattern of short visits.</p>
      <p>Prepare DS-160 details carefully — names, employers, and travel history must match passports and letters. Most avoidable refusals we see are inconsistencies, not weak businesses. A quiet rehearsal the day before still helps more than extra brochures in the file.</p>
    `,
  },
  {
    title: "Qatar company setup: documents founders should lock early",
    slug: "qatar-company-setup-documents-founders-need",
    category: "Business Consultancy",
    excerpt:
      "Trade name, activity list, and ownership papers decide how smooth CR, municipality, and bank onboarding feel.",
    image:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1400&q=85",
    region: "Qatar",
    publishedAt: "2026-07-08",
    takeaways: [
      "Activity wording must match what the company will actually sell",
      "Owner IDs and address proofs should be ready before name reservation",
      "Bank KYC is smoother when the CR story matches the business plan",
    ],
    content: `
      <p>Business setup in Qatar is a sequence, not a single form. Founders who lock trade name options, licensed activities, and ownership documents early move faster through commercial registration, municipality approvals, and bank onboarding.</p>
      <h2>Name and activities first</h2>
      <p>Pick activities that match the real commercial plan. Broad wording that does not match contracts or invoices creates PRO friction later. We map activities to the licence path before clients pay for unnecessary add-ons.</p>
      <h2>Ownership pack ready on day one</h2>
      <p>Passport copies, Qatar IDs where applicable, and clear shareholding notes should be complete before name reservation. Missing pages and mismatched spellings are the most common delays we still see in Doha.</p>
      <ul>
        <li>Keep one spelling standard across all owner documents.</li>
        <li>Decide signatory authority before opening government portals.</li>
        <li>Align office address evidence with municipality expectations.</li>
      </ul>
      <h2>Think bank onboarding early</h2>
      <p>Banks read the same story as the ministry: who owns the company, what it sells, and where it operates. A short one-page business summary that matches the CR saves weeks of KYC back-and-forth.</p>
      <p>If you are launching a services firm from Qatar, book a setup consult before you commit to a trade name. Changing activities mid-process is slower than choosing the right path once.</p>
    `,
  },
  {
    title: "PRO and licensing rhythm for growing Qatar companies",
    slug: "pro-licensing-rhythm-for-qatar-companies",
    category: "Business Consultancy",
    excerpt:
      "Renewals, immigration cards, and municipality calendars should run on one shared checklist — not last-minute WhatsApp threads.",
    image:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1400&q=85",
    region: "Qatar",
    publishedAt: "2026-05-28",
    takeaways: [
      "One calendar for CR, immigration, and municipality renewals",
      "Keep employee documents in a shared, audit-ready folder",
      "Escalate blockers early — not the week a licence expires",
    ],
    content: `
      <p>Growing companies in Qatar lose days to fragmented PRO work. Immigration cards, CR renewals, and municipality licences each have their own clock. When those clocks are not on one list, founders only discover a problem when a portal rejects a submission.</p>
      <h2>One rhythm, one owner</h2>
      <p>Assign a single checklist owner — internal admin or external PRO support — and review monthly. The goal is boring predictability: every renewal dated, every document versioned, every employee file complete.</p>
      <h2>Licensing and immigration together</h2>
      <p>Hiring plans change licence needs. Adding activities or headcount without checking the commercial and immigration path creates avoidable freezes. Align HR, finance, and PRO before you promise a start date to a new hire.</p>
      <ul>
        <li>Track expiry dates 60–90 days out.</li>
        <li>Store colour scans that match what portals actually accept.</li>
        <li>Keep a short escalation path for rejected applications.</li>
      </ul>
      <h2>What “good PRO” looks like</h2>
      <p>Good PRO support is not only queue visits. It is a clean status note after every submission, a clear next action, and no surprise fees. Venture Visionary structures business consultancy around that operating rhythm so founders can focus on sales — not portal archaeology.</p>
    `,
  },
];

export const blogCategories = [
  "All",
  "Visa Consultancy",
  "Business Consultancy",
] as const;
