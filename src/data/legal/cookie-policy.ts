import type { LegalDocument } from "./types";
import { LEGAL_LAST_UPDATED, legalHero } from "./shared";

export const cookiePolicy: LegalDocument = {
  slug: "cookie-policy",
  path: "/cookie-policy",
  title: "Cookie Policy",
  shortTitle: "Cookie Policy",
  eyebrow: "Legal",
  description:
    "How Venture Visionary Visa Consultancy uses cookies and similar technologies on www.vvqatar.com.",
  lastUpdated: LEGAL_LAST_UPDATED,
  heroImage: legalHero.image,
  heroAlt: legalHero.alt,
  intro: [
    "This Cookie Policy explains how Venture Visionary Visa Consultancy, operated under Venture Visionary Trading, Contracting & Services W.L.L., uses cookies and similar technologies when you visit or use our website, https://www.vvqatar.com.",
    "This Cookie Policy should be read together with our Privacy Policy and Terms & Conditions.",
    "By continuing to use our website, you acknowledge the use of cookies as described in this Cookie Policy, subject to your cookie preferences and applicable legal requirements.",
  ],
  sections: [
    {
      id: "what-are-cookies",
      title: "What Are Cookies?",
      blocks: [
        {
          type: "paragraph",
          text: "Cookies are small text files that are placed on your device, such as your computer, mobile phone, or tablet, when you visit a website.",
        },
        {
          type: "paragraph",
          text: "Cookies help websites function properly, remember certain preferences, improve performance, understand how visitors use a website, and support security.",
        },
        {
          type: "paragraph",
          text: "Cookies may be set directly by our website or by third-party services used on our website.",
        },
      ],
    },
    {
      id: "why-we-use-cookies",
      title: "Why We Use Cookies",
      blocks: [
        {
          type: "paragraph",
          text: "We may use cookies and similar technologies for the following purposes:",
        },
        {
          type: "list",
          items: [
            "To ensure our website functions properly",
            "To remember certain user preferences",
            "To improve website performance and usability",
            "To understand how visitors interact with our website",
            "To monitor website traffic and performance",
            "To improve our services and website content",
            "To help maintain website security",
            "To support analytics and other services used on our website",
          ],
        },
        {
          type: "paragraph",
          text: "We aim to use cookies only where reasonably necessary for these purposes.",
        },
      ],
    },
    {
      id: "types-of-cookies",
      title: "Types of Cookies We May Use",
      blocks: [
        {
          type: "subheading",
          text: "A. Strictly Necessary Cookies",
        },
        {
          type: "paragraph",
          text: "These cookies are necessary for the basic operation and security of our website. They may help with functions such as website navigation, security, session management, load balancing, and form functionality.",
        },
        {
          type: "paragraph",
          text: "Some necessary cookies may not be disabled through our website because they are required for the website to operate correctly.",
        },
        {
          type: "subheading",
          text: "B. Preference or Functional Cookies",
        },
        {
          type: "paragraph",
          text: "These cookies may remember choices you make while using our website, such as language preferences, region or location preferences, form preferences, and other website settings.",
        },
        {
          type: "subheading",
          text: "C. Analytics and Performance Cookies",
        },
        {
          type: "paragraph",
          text: "These cookies may help us understand how visitors use our website. They may collect information such as pages visited, time spent on pages, navigation patterns, device or browser information, general location information, website performance data, and error reports.",
        },
        {
          type: "paragraph",
          text: "This information may be used to improve the performance, content, usability, and overall experience of our website. Where applicable, analytics information may be collected through third-party services.",
        },
        {
          type: "subheading",
          text: "D. Marketing and Advertising Cookies",
        },
        {
          type: "paragraph",
          text: "If marketing, advertising, remarketing, or tracking technologies are used on our website, cookies or similar technologies may be used to measure advertising performance, understand campaign effectiveness, deliver relevant advertising, limit repeated advertisements, build audiences for advertising campaigns, and measure conversions.",
        },
        {
          type: "paragraph",
          text: "These technologies may be provided by third-party advertising or social media platforms. Where required by applicable law, we will seek appropriate consent before using non-essential marketing or advertising cookies.",
        },
      ],
    },
    {
      id: "third-party-cookies",
      title: "Third-Party Cookies",
      blocks: [
        {
          type: "paragraph",
          text: "Some cookies or similar technologies may be placed by third-party services integrated with our website.",
        },
        {
          type: "paragraph",
          text: "Depending on the services we use, these third parties may include providers of website analytics, advertising and marketing tools, social media integrations, maps or location services, embedded videos, live chat services, payment services, and website security and performance tools.",
        },
        {
          type: "paragraph",
          text: "These third parties may process information according to their own privacy and cookie policies. We do not control all third-party cookies. We recommend reviewing the relevant third party's privacy or cookie policy for further information about how they process information.",
        },
      ],
    },
    {
      id: "information-collected",
      title: "Information Collected Through Cookies",
      blocks: [
        {
          type: "paragraph",
          text: "Depending on the type of cookie or technology used, information may include IP address, browser type, device type, operating system, pages visited, date and time of visits, website interaction data, referral source, approximate location based on technical information, and cookie identifiers or other online identifiers.",
        },
        {
          type: "paragraph",
          text: "Some of this information may be personal data or may become associated with an identifiable individual depending on how it is collected and processed. For more information about how we handle personal information, please review our Privacy Policy.",
        },
      ],
    },
    {
      id: "managing-preferences",
      title: "Managing Your Cookie Preferences",
      blocks: [
        {
          type: "paragraph",
          text: "You may have the ability to manage or withdraw your preferences for certain non-essential cookies through our website's cookie settings or consent banner, where available. You can also manage cookies through your web browser settings.",
        },
        {
          type: "paragraph",
          text: "Most browsers allow you to view cookies stored on your device, delete cookies, block certain cookies, block all cookies, and configure preferences for specific websites.",
        },
        {
          type: "paragraph",
          text: "Please note that blocking or deleting certain cookies may affect the functionality or performance of our website.",
        },
      ],
    },
    {
      id: "consent",
      title: "Consent to Non-Essential Cookies",
      blocks: [
        {
          type: "paragraph",
          text: "Where required by applicable law, we will request your consent before placing or accessing non-essential cookies, such as certain analytics, marketing, or advertising cookies.",
        },
        {
          type: "paragraph",
          text: "You may withdraw or change your cookie preferences at any time through available cookie settings, where provided. Withdrawing consent will not affect the lawfulness of processing carried out before your consent was withdrawn.",
        },
      ],
    },
    {
      id: "similar-technologies",
      title: "Similar Technologies",
      blocks: [
        {
          type: "paragraph",
          text: "In addition to cookies, we may use similar technologies such as web beacons, pixels, tags, scripts, and local storage technologies.",
        },
        {
          type: "paragraph",
          text: "These technologies may be used for similar purposes, including website functionality, analytics, security, and marketing, depending on the services and technologies implemented on our website. This Cookie Policy applies to such technologies where relevant.",
        },
      ],
    },
    {
      id: "changes",
      title: "Changes to This Cookie Policy",
      blocks: [
        {
          type: "paragraph",
          text: "We may update this Cookie Policy from time to time due to changes in our website, technologies we use, third-party services, business practices, or applicable legal or regulatory requirements.",
        },
        {
          type: "paragraph",
          text: "Any updated version will be published on this page with a revised Last Updated date. We encourage visitors to review this Cookie Policy periodically.",
        },
      ],
    },
    {
      id: "contact",
      title: "Contact Us",
      blocks: [
        {
          type: "paragraph",
          text: "If you have questions about our use of cookies or similar technologies, please contact us:",
        },
        {
          type: "paragraph",
          text: "Venture Visionary Visa Consultancy — Operated by Venture Visionary Trading, Contracting & Services W.L.L.",
        },
        {
          type: "list",
          items: [
            "Email: info@vvqatar.com",
            "Phone: +974 3310 1998",
            "Website: https://www.vvqatar.com",
            "Location: Doha, State of Qatar",
          ],
        },
      ],
    },
  ],
  closingNote:
    "By using our website, you acknowledge this Cookie Policy and understand that cookies and similar technologies may be used in accordance with your preferences and applicable legal requirements.",
};
