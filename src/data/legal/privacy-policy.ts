import type { LegalDocument } from "./types";
import { LEGAL_LAST_UPDATED, legalHero } from "./shared";

export const privacyPolicy: LegalDocument = {
  slug: "privacy-policy",
  path: "/privacy-policy",
  title: "Privacy Policy",
  shortTitle: "Privacy Policy",
  eyebrow: "Legal",
  description:
    "How Venture Visionary Visa Consultancy collects, uses, and protects personal information on www.vvqatar.com.",
  lastUpdated: LEGAL_LAST_UPDATED,
  heroImage: legalHero.image,
  heroAlt: legalHero.alt,
  intro: [
    "Venture Visionary Visa Consultancy, operated under Venture Visionary Trading, Contracting & Services W.L.L., is committed to protecting the privacy and personal data of our clients, website visitors, business partners, and service users.",
    "This Privacy Policy explains how we collect, use, store, share, and protect personal information when you visit https://www.vvqatar.com, contact us, submit an enquiry, or use our visa consultancy, travel assistance, document support, and related services.",
    "By using our website or services, you acknowledge that you have read and understood this Privacy Policy.",
  ],
  sections: [
    {
      id: "who-we-are",
      title: "Who We Are",
      blocks: [
        {
          type: "list",
          items: [
            "Business Name: Venture Visionary Visa Consultancy",
            "Operating Company: Venture Visionary Trading, Contracting & Services W.L.L.",
            "Location: Doha, State of Qatar",
            "Website: https://www.vvqatar.com",
            "Email: info@vvqatar.com",
            "Phone: +974 3310 1998",
          ],
        },
        {
          type: "paragraph",
          text: "For applicable data protection requirements, we are responsible for the personal information we collect and process in connection with our services.",
        },
      ],
    },
    {
      id: "information-we-collect",
      title: "Information We Collect",
      blocks: [
        {
          type: "paragraph",
          text: "We collect personal information that is reasonably necessary to provide our services, respond to enquiries, manage client relationships, and comply with applicable legal and regulatory obligations.",
        },
        {
          type: "paragraph",
          text: "Depending on the service requested, this may include:",
        },
        {
          type: "subheading",
          text: "Identity and Personal Information",
        },
        {
          type: "list",
          items: [
            "Full name",
            "Date of birth",
            "Gender, where required for a visa or travel application",
            "Nationality",
            "Passport number and passport details",
            "National ID or residence permit details, where relevant",
            "Photographs and supporting identification documents",
            "Marital or family information, where required for a specific application",
          ],
        },
        {
          type: "subheading",
          text: "Contact Information",
        },
        {
          type: "list",
          items: [
            "Mobile or telephone number",
            "Email address",
            "Residential or mailing address",
            "WhatsApp or other communication details provided by you",
          ],
        },
        {
          type: "subheading",
          text: "Visa and Travel Information",
        },
        {
          type: "list",
          items: [
            "Travel history",
            "Previous visa applications and outcomes",
            "Intended travel destination and itinerary",
            "Purpose of travel",
            "Employment, business, education, or sponsorship information",
            "Supporting documents required for a visa, travel, or consultancy service",
          ],
        },
        {
          type: "subheading",
          text: "Financial and Payment Information",
        },
        {
          type: "paragraph",
          text: "We may collect information relating to payments for our services, such as:",
        },
        {
          type: "list",
          items: [
            "Payment amount and transaction details",
            "Payment confirmation or receipt information",
            "Limited information provided through our payment service providers",
          ],
        },
        {
          type: "paragraph",
          text: "Where payments are processed through third-party payment providers, those providers may collect and process payment information under their own privacy policies. We do not intentionally store complete payment card details on our own servers unless expressly required and lawfully permitted.",
        },
        {
          type: "subheading",
          text: "Website and Technical Information",
        },
        {
          type: "paragraph",
          text: "When you visit our website, we may automatically collect certain technical information, including:",
        },
        {
          type: "list",
          items: [
            "IP address",
            "Browser type and version",
            "Device type",
            "Operating system",
            "Pages visited",
            "Date and time of visits",
            "Website interaction and usage information",
            "Referral source",
          ],
        },
      ],
    },
    {
      id: "how-we-collect",
      title: "How We Collect Your Information",
      blocks: [
        {
          type: "paragraph",
          text: "We may collect information directly from you when you:",
        },
        {
          type: "list",
          items: [
            "Complete a website form",
            "Contact us by phone, email, WhatsApp, or social media",
            "Request a consultation or quotation",
            "Submit passport or visa-related documents",
            "Use our visa consultancy or travel-related services",
            "Make a payment",
            "Communicate with our representatives",
          ],
        },
        {
          type: "paragraph",
          text: "We may also receive relevant information from authorized representatives, sponsors, employers, travel partners, visa centers, or other parties where you have authorized or instructed them to provide information in connection with your requested service.",
        },
      ],
    },
    {
      id: "how-we-use",
      title: "How We Use Your Information",
      blocks: [
        {
          type: "paragraph",
          text: "We use personal information for legitimate business and service-related purposes, including to:",
        },
        {
          type: "list",
          items: [
            "Assess your service requirements",
            "Provide visa consultancy and application support",
            "Prepare, organize, review, and manage application documents",
            "Submit or facilitate submissions to relevant embassies, consulates, visa centers, government authorities, or other authorized service providers where applicable",
            "Communicate with you about your enquiry or application",
            "Provide service updates and appointment information",
            "Verify information and help prevent fraud or misuse",
            "Process payments and maintain accounting records",
            "Respond to customer support requests",
            "Improve our website, services, and customer experience",
            "Maintain internal records",
            "Comply with applicable legal, regulatory, and contractual obligations",
            "Send marketing or promotional communications where permitted by law and, where required, with your consent",
          ],
        },
        {
          type: "paragraph",
          text: "We do not sell your personal information to third parties.",
        },
      ],
    },
    {
      id: "legal-basis",
      title: "Legal Basis and Data Protection",
      blocks: [
        {
          type: "paragraph",
          text: "We process personal information in accordance with applicable laws and regulations, including relevant data protection requirements in the State of Qatar, including Law No. 13 of 2016 concerning Personal Data Privacy Protection, where applicable.",
        },
        {
          type: "paragraph",
          text: "Depending on the circumstances, we may process your information because:",
        },
        {
          type: "list",
          items: [
            "It is necessary to provide the service you requested",
            "You have provided consent",
            "We need to comply with a legal or regulatory obligation",
            "Processing is necessary to protect our legitimate business interests while respecting your rights and privacy",
          ],
        },
        {
          type: "paragraph",
          text: "If the laws of another jurisdiction apply to a particular processing activity, including the General Data Protection Regulation (GDPR) where applicable, we will seek to handle relevant personal data in accordance with applicable requirements.",
        },
      ],
    },
    {
      id: "visa-third-party-disclosure",
      title: "Visa Applications and Third-Party Disclosure",
      blocks: [
        {
          type: "paragraph",
          text: "Providing visa and travel consultancy services may require us to share relevant information and documents with third parties.",
        },
        {
          type: "paragraph",
          text: "Depending on your requested service, this may include:",
        },
        {
          type: "list",
          items: [
            "Embassies and consulates",
            "Government authorities",
            "Authorized visa application centers",
            "Immigration authorities",
            "Airlines or travel service providers, where relevant to a requested service",
            "Payment service providers",
            "Professional advisers or service providers",
            "Technology and hosting providers",
            "Legal or regulatory authorities when disclosure is required by law",
          ],
        },
        {
          type: "paragraph",
          text: "We share only the information reasonably necessary for the relevant purpose.",
        },
        {
          type: "paragraph",
          text: "Please note that once information is submitted to an embassy, government authority, visa center, payment provider, or other independent third party, that organization may process your information according to its own legal requirements and privacy practices. We are not responsible for the independent privacy practices of those organizations.",
        },
      ],
    },
    {
      id: "international-transfers",
      title: "International Transfers of Personal Data",
      blocks: [
        {
          type: "paragraph",
          text: "Visa and travel services may require personal information to be transferred outside Qatar, including to the country you intend to visit or to relevant embassies, consulates, immigration authorities, visa centers, and service providers.",
        },
        {
          type: "paragraph",
          text: "By requesting services that require an international application or document submission, you understand that relevant personal information may need to be transferred internationally where necessary to provide the requested service and in accordance with applicable legal requirements.",
        },
      ],
    },
    {
      id: "data-security",
      title: "Data Security",
      blocks: [
        {
          type: "paragraph",
          text: "We take reasonable administrative, technical, and organizational measures designed to protect personal information against unauthorized access, loss, misuse, alteration, or disclosure.",
        },
        {
          type: "paragraph",
          text: "Our security measures may include:",
        },
        {
          type: "list",
          items: [
            "Secure website connections using SSL/TLS encryption where available",
            "Access controls and restricted access to relevant information",
            "Password and account security procedures",
            "Reasonable document handling procedures",
            "Secure storage practices",
            "Monitoring and maintenance of relevant systems",
          ],
        },
        {
          type: "paragraph",
          text: "However, no internet transmission, electronic storage system, or security method can guarantee absolute security. While we take reasonable steps to protect your information, we cannot guarantee that unauthorized access or security incidents will never occur.",
        },
      ],
    },
    {
      id: "cookies",
      title: "Cookies and Similar Technologies",
      blocks: [
        {
          type: "paragraph",
          text: "Our website may use cookies and similar technologies to help operate and improve our website.",
        },
        {
          type: "paragraph",
          text: "These technologies may be used to:",
        },
        {
          type: "list",
          items: [
            "Remember certain user preferences",
            "Understand website traffic and usage",
            "Improve website functionality",
            "Analyze website performance",
            "Support security and fraud prevention",
          ],
        },
        {
          type: "paragraph",
          text: "Some cookies or similar technologies may process information that can be associated with a device or, in some circumstances, an identifiable individual.",
        },
        {
          type: "paragraph",
          text: "You may manage or disable cookies through your browser settings. Please note that disabling certain cookies may affect the functionality of parts of our website.",
        },
        {
          type: "paragraph",
          text: "If we use third-party analytics, advertising, or other cookie-based services, those providers may process information according to their own privacy policies.",
        },
      ],
    },
    {
      id: "marketing",
      title: "Marketing Communications",
      blocks: [
        {
          type: "paragraph",
          text: "With your permission where required by applicable law, we may send you information about:",
        },
        {
          type: "list",
          items: [
            "Visa and travel services",
            "Service updates",
            "Special offers",
            "Business announcements",
            "Other relevant promotional information",
          ],
        },
        {
          type: "paragraph",
          text: "We may communicate with you through email, SMS, WhatsApp, telephone, or other appropriate channels based on your communication preferences and applicable legal requirements.",
        },
        {
          type: "paragraph",
          text: "You may opt out of promotional communications at any time by contacting us or using an available unsubscribe option. Service-related communications, such as important updates regarding an active application, may still be sent where necessary.",
        },
      ],
    },
    {
      id: "data-retention",
      title: "Data Retention",
      blocks: [
        {
          type: "paragraph",
          text: "We retain personal information only for as long as reasonably necessary for the purposes for which it was collected, including:",
        },
        {
          type: "list",
          items: [
            "Providing requested services",
            "Maintaining business and service records",
            "Meeting legal, regulatory, accounting, or tax obligations",
            "Resolving disputes",
            "Preventing fraud or misuse",
            "Establishing, exercising, or defending legal claims",
          ],
        },
        {
          type: "paragraph",
          text: "The retention period may vary depending on the type of information and the service provided.",
        },
        {
          type: "paragraph",
          text: "When personal information is no longer required, we will take reasonable steps to securely delete, anonymize, or otherwise dispose of it in accordance with applicable requirements and our internal procedures.",
        },
      ],
    },
    {
      id: "your-rights",
      title: "Your Rights and Choices",
      blocks: [
        {
          type: "paragraph",
          text: "Subject to applicable law, you may have rights regarding your personal information, including the right to:",
        },
        {
          type: "list",
          items: [
            "Request access to certain personal information we hold about you",
            "Request correction of inaccurate or incomplete information",
            "Request deletion of information in certain circumstances",
            "Withdraw consent where processing is based on consent",
            "Object to or request restrictions on certain processing, where applicable",
            "Ask questions about how your information is being processed",
          ],
        },
        {
          type: "paragraph",
          text: "To make a request, please contact us using the details provided below.",
        },
        {
          type: "paragraph",
          text: "We may need to verify your identity before processing certain requests and may retain information where required or permitted by law.",
        },
      ],
    },
    {
      id: "your-responsibility",
      title: "Your Responsibility for Information Provided",
      blocks: [
        {
          type: "paragraph",
          text: "You are responsible for ensuring that information and documents provided to us are accurate, complete, genuine, and lawfully obtained.",
        },
        {
          type: "paragraph",
          text: "You should not provide another person's personal information to us unless you are authorized to do so and, where required, have obtained the necessary permission or consent.",
        },
        {
          type: "paragraph",
          text: "We are not responsible for consequences arising from inaccurate, incomplete, false, fraudulent, or unauthorized information provided by a client or third party.",
        },
      ],
    },
    {
      id: "third-party-websites",
      title: "Third-Party Websites",
      blocks: [
        {
          type: "paragraph",
          text: "Our website may contain links to third-party websites or services for your convenience.",
        },
        {
          type: "paragraph",
          text: "We do not control these third-party websites and are not responsible for their content, security, availability, or privacy practices. We encourage you to review the privacy policy of any third-party website before providing personal information.",
        },
      ],
    },
    {
      id: "children-and-minors",
      title: "Children and Minors",
      blocks: [
        {
          type: "paragraph",
          text: "Our services may involve visa or travel applications for children or minors as part of a family or legal guardian's application.",
        },
        {
          type: "paragraph",
          text: "Where personal information relating to a child or minor is provided to us, it should be provided by or with the authorization of a parent or legal guardian, where required by applicable law.",
        },
        {
          type: "paragraph",
          text: "We do not knowingly collect personal information from minors for unrelated marketing purposes without appropriate authorization where required.",
        },
      ],
    },
    {
      id: "no-guarantee",
      title: "No Guarantee of Visa Approval",
      blocks: [
        {
          type: "paragraph",
          text: "Providing personal information and using our consultancy services does not guarantee the approval of any visa, permit, immigration, or travel application.",
        },
        {
          type: "paragraph",
          text: "Final decisions regarding visas and immigration matters are made solely by the relevant embassy, consulate, immigration authority, government authority, or other authorized decision-making body.",
        },
        {
          type: "paragraph",
          text: "Please refer to our applicable Terms & Conditions for additional information about our services and responsibilities.",
        },
      ],
    },
    {
      id: "changes",
      title: "Changes to This Privacy Policy",
      blocks: [
        {
          type: "paragraph",
          text: "We may update this Privacy Policy from time to time to reflect changes in our services, business practices, technologies, or applicable legal requirements.",
        },
        {
          type: "paragraph",
          text: "Any updated version will be published on this page with a revised Last Updated date. We encourage you to review this Privacy Policy periodically.",
        },
      ],
    },
    {
      id: "contact",
      title: "Contact Us",
      blocks: [
        {
          type: "paragraph",
          text: "If you have questions, concerns, feedback, or requests regarding this Privacy Policy or your personal information, please contact us:",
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
    "We will review and respond to data-related requests in accordance with applicable legal requirements.",
};
