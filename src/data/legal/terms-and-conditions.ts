import type { LegalDocument } from "./types";
import { LEGAL_LAST_UPDATED, legalHero } from "./shared";

export const termsAndConditions: LegalDocument = {
  slug: "terms-and-conditions",
  path: "/terms-and-conditions",
  title: "Terms & Conditions",
  shortTitle: "Terms & Conditions",
  eyebrow: "Legal",
  description:
    "Terms governing your use of www.vvqatar.com and the visa consultancy, travel assistance, document support, and related services provided by Venture Visionary Visa Consultancy.",
  lastUpdated: LEGAL_LAST_UPDATED,
  heroImage: legalHero.image,
  heroAlt: legalHero.alt,
  intro: [
    "Welcome to Venture Visionary Visa Consultancy. These Terms & Conditions govern your use of our website at https://www.vvqatar.com and the visa consultancy, travel assistance, document support, and related services we provide.",
    "Venture Visionary Visa Consultancy is operated under Venture Visionary Trading, Contracting & Services W.L.L., based in Doha, State of Qatar.",
    "By accessing our website, contacting us, submitting an enquiry or documents, making a payment, or using any of our services, you agree to be bound by these Terms & Conditions. If you do not agree with these Terms, please do not use our services.",
  ],
  sections: [
    {
      id: "about-our-services",
      title: "About Our Services",
      blocks: [
        {
          type: "paragraph",
          text: "Venture Visionary Visa Consultancy is a private visa consultancy and service provider. Depending on the service requested, we may assist with:",
        },
        {
          type: "list",
          items: [
            "Visa and travel consultancy",
            "Visa application guidance",
            "Document review and preparation",
            "Application form assistance",
            "Appointment guidance or booking assistance, where available",
            "Travel-related support",
            "Communication and administrative assistance related to requested services",
            "Other consultancy or support services offered by our company",
          ],
        },
        {
          type: "paragraph",
          text: "The exact scope of our services may vary depending on the country, visa category, client profile, documentation requirements, and the applicable rules of the relevant authorities.",
        },
      ],
    },
    {
      id: "not-government-authority",
      title: "We Are Not a Government or Visa-Issuing Authority",
      blocks: [
        {
          type: "paragraph",
          text: "Venture Visionary Visa Consultancy is not an embassy, consulate, immigration authority, government agency, or visa-issuing authority.",
        },
        {
          type: "paragraph",
          text: "Unless expressly stated otherwise in writing, we are an independent private consultancy and service provider.",
        },
        {
          type: "paragraph",
          text: "We do not have the authority to:",
        },
        {
          type: "list",
          items: [
            "Approve or refuse a visa",
            "Guarantee visa issuance",
            "Influence embassy or immigration decisions",
            "Override the decision of any government or authorized authority",
          ],
        },
        {
          type: "paragraph",
          text: "All visa, immigration, permit, or travel-related decisions are made solely by the relevant embassy, consulate, immigration authority, government authority, or authorized visa decision-making body.",
        },
      ],
    },
    {
      id: "no-guarantee",
      title: "No Guarantee of Visa Approval",
      blocks: [
        {
          type: "paragraph",
          text: "Using our services does not guarantee the approval of any visa, residence permit, immigration application, work permit, travel authorization, or other application.",
        },
        {
          type: "paragraph",
          text: "Visa approval may depend on various factors, including but not limited to:",
        },
        {
          type: "list",
          items: [
            "The applicant's personal circumstances",
            "Nationality and country of residence",
            "Travel history",
            "Financial circumstances",
            "Purpose of travel",
            "Supporting documents",
            "Immigration history",
            "Security or background checks",
            "The policies and requirements of the relevant authority",
          ],
        },
        {
          type: "paragraph",
          text: "A visa may be approved, delayed, refused, cancelled, or subject to additional requirements by the relevant authority.",
        },
        {
          type: "paragraph",
          text: "Venture Visionary Visa Consultancy cannot guarantee any specific outcome.",
        },
      ],
    },
    {
      id: "client-responsibilities",
      title: "Client Responsibilities",
      blocks: [
        {
          type: "paragraph",
          text: "When using our services, you agree to provide information and documents that are:",
        },
        {
          type: "list",
          items: ["True", "Accurate", "Complete", "Current", "Genuine", "Lawfully obtained"],
        },
        {
          type: "paragraph",
          text: "You are responsible for checking the accuracy of all information provided to us and, where applicable, all application forms and documents prepared using information supplied by you.",
        },
        {
          type: "paragraph",
          text: "You must promptly inform us if any of your information changes, including your passport, contact details, travel plans, employment status, immigration status, or other information relevant to your application.",
        },
      ],
    },
    {
      id: "false-fraudulent-documents",
      title: "False, Fraudulent, or Misleading Documents",
      blocks: [
        {
          type: "paragraph",
          text: "You must not provide forged, altered, fraudulent, misleading, stolen, or unlawfully obtained documents or information.",
        },
        {
          type: "paragraph",
          text: "If we reasonably believe that any information or document is false, fraudulent, suspicious, or unlawful, we may:",
        },
        {
          type: "list",
          items: [
            "Suspend or stop providing our services",
            "Refuse to submit or continue work on the relevant file",
            "Request additional verification",
            "Retain records where required by applicable law",
            "Report matters to relevant authorities where legally required or appropriate",
          ],
        },
        {
          type: "paragraph",
          text: "The client remains responsible for the authenticity and accuracy of documents and information provided.",
        },
        {
          type: "paragraph",
          text: "We are not responsible for any visa refusal, legal consequence, financial loss, delay, or other outcome resulting from false, inaccurate, incomplete, misleading, or fraudulent information provided by the client or a third party.",
        },
      ],
    },
    {
      id: "client-documents",
      title: "Client Documents and Information",
      blocks: [
        {
          type: "paragraph",
          text: "You are responsible for providing all required documents within the requested timeframe.",
        },
        {
          type: "paragraph",
          text: "Depending on the service, required documents may include:",
        },
        {
          type: "list",
          items: [
            "Passport and identification documents",
            "Residence permit or Qatar ID, where relevant",
            "Photographs",
            "Bank or financial documents",
            "Employment or business documents",
            "Travel information",
            "Invitation letters",
            "Accommodation or booking documents",
            "Other supporting documents required for the relevant application",
          ],
        },
        {
          type: "paragraph",
          text: "Providing documents to us does not mean that the documents automatically meet the requirements of the relevant embassy or authority.",
        },
        {
          type: "paragraph",
          text: "We may review documents and provide general guidance based on the information available to us; however, the final decision regarding document sufficiency rests with the relevant authority.",
        },
      ],
    },
    {
      id: "service-fees",
      title: "Service Fees",
      blocks: [
        {
          type: "paragraph",
          text: "Our fees may include charges for consultancy, document review, administrative assistance, application preparation, processing support, or other agreed services.",
        },
        {
          type: "paragraph",
          text: "The applicable fees will be communicated to you before or during the service process, depending on the nature of the service.",
        },
        {
          type: "paragraph",
          text: "Unless clearly stated otherwise, our service fees are separate from third-party charges, including:",
        },
        {
          type: "list",
          items: [
            "Embassy or consular fees",
            "Visa application center fees",
            "Government fees",
            "Biometric fees",
            "Courier fees",
            "Translation or notarization fees",
            "Medical examination fees",
            "Insurance fees",
            "Airline, hotel, or other travel provider charges",
          ],
        },
        {
          type: "paragraph",
          text: "You may be required to pay such charges separately.",
        },
      ],
    },
    {
      id: "payments",
      title: "Payments",
      blocks: [
        {
          type: "paragraph",
          text: "Payment terms may vary depending on the service.",
        },
        {
          type: "paragraph",
          text: "Where applicable, we may require:",
        },
        {
          type: "list",
          items: [
            "Full payment before service begins",
            "A deposit or advance payment",
            "Payment before submission or delivery of a service",
            "Payment of third-party fees before processing can continue",
          ],
        },
        {
          type: "paragraph",
          text: "By making a payment, you confirm that you understand the purpose of the payment and the services or charges to which it relates.",
        },
        {
          type: "paragraph",
          text: "You are responsible for ensuring that payment information provided by you is accurate and that you are authorized to use the chosen payment method.",
        },
      ],
    },
    {
      id: "refunds-and-cancellations",
      title: "Refunds and Cancellations",
      blocks: [
        {
          type: "paragraph",
          text: "Refund eligibility depends on the nature of the service, work already completed, payments made to third parties, and the applicable terms communicated for the relevant service.",
        },
        {
          type: "paragraph",
          text: "Our Refund & Cancellation Policy, where applicable, forms part of these Terms & Conditions.",
        },
        {
          type: "paragraph",
          text: "Unless expressly agreed otherwise in writing, a visa refusal or unsuccessful application does not automatically mean that our consultancy or service fee is refundable.",
        },
        {
          type: "paragraph",
          text: "Any third-party fees paid to embassies, visa centers, government authorities, payment providers, airlines, hotels, or other service providers may be subject to those providers' refund policies.",
        },
      ],
    },
    {
      id: "processing-times",
      title: "Processing Times and Delays",
      blocks: [
        {
          type: "paragraph",
          text: "Any processing time communicated by us is an estimate only, unless expressly stated otherwise.",
        },
        {
          type: "paragraph",
          text: "Processing times may be affected by factors outside our control, including:",
        },
        {
          type: "list",
          items: [
            "Embassy or immigration authority workload",
            "Public holidays",
            "Additional document requests",
            "Administrative delays",
            "Security or background checks",
            "Technical issues",
            "Appointment availability",
            "Changes in immigration procedures",
            "Third-party service delays",
          ],
        },
        {
          type: "paragraph",
          text: "We do not guarantee that any application will be completed within a particular period.",
        },
        {
          type: "paragraph",
          text: "Clients should avoid making non-refundable travel or financial commitments based solely on an estimated visa processing time unless they understand and accept the associated risk.",
        },
      ],
    },
    {
      id: "changes-to-visa-rules",
      title: "Changes to Visa Rules and Requirements",
      blocks: [
        {
          type: "paragraph",
          text: "Visa and immigration rules, fees, procedures, processing times, eligibility requirements, and document requirements may change at any time.",
        },
        {
          type: "paragraph",
          text: "The relevant embassy, government authority, immigration department, or visa center may:",
        },
        {
          type: "list",
          items: [
            "Change requirements",
            "Request additional documents",
            "Change fees",
            "Cancel appointments",
            "Change processing procedures",
            "Suspend or restrict applications",
          ],
        },
        {
          type: "paragraph",
          text: "We are not responsible for changes made by third parties or authorities outside our control.",
        },
        {
          type: "paragraph",
          text: "Where possible, we will provide updated information to clients; however, the client remains responsible for complying with all applicable official requirements.",
        },
      ],
    },
    {
      id: "third-party-services",
      title: "Third-Party Services",
      blocks: [
        {
          type: "paragraph",
          text: "Our services may involve or require interaction with third parties, including:",
        },
        {
          type: "list",
          items: [
            "Embassies and consulates",
            "Visa application centers",
            "Immigration authorities",
            "Government departments",
            "Airlines",
            "Hotels",
            "Insurance providers",
            "Translation or document service providers",
            "Courier companies",
            "Payment service providers",
          ],
        },
        {
          type: "paragraph",
          text: "These third parties operate independently and may have their own terms, fees, procedures, privacy policies, and service standards.",
        },
        {
          type: "paragraph",
          text: "We are not responsible for the acts, omissions, decisions, delays, failures, cancellations, or policies of independent third parties.",
        },
      ],
    },
    {
      id: "appointments",
      title: "Appointments and Application Submission",
      blocks: [
        {
          type: "paragraph",
          text: "Where we assist with appointments, forms, or application submission, availability and acceptance are subject to the rules and systems of the relevant embassy, visa center, or authority.",
        },
        {
          type: "paragraph",
          text: "We do not guarantee:",
        },
        {
          type: "list",
          items: [
            "Appointment availability",
            "A particular appointment date",
            "Successful submission",
            "Acceptance of documents",
            "Approval of an application",
          ],
        },
        {
          type: "paragraph",
          text: "The relevant authority may change, cancel, reschedule, or reject an appointment or application at its discretion.",
        },
      ],
    },
    {
      id: "communication",
      title: "Communication",
      blocks: [
        {
          type: "paragraph",
          text: "We may communicate with you regarding your requested services through:",
        },
        {
          type: "list",
          items: ["Telephone", "Email", "SMS", "WhatsApp", "Other appropriate communication channels"],
        },
        {
          type: "paragraph",
          text: "You are responsible for providing accurate contact information and checking communications sent to you.",
        },
        {
          type: "paragraph",
          text: "We are not responsible for delays or losses resulting from incorrect contact details, failure to check messages, inactive telephone numbers, inaccessible email accounts, or failure by the client to respond within a reasonable time.",
        },
      ],
    },
    {
      id: "privacy-and-personal-data",
      title: "Privacy and Personal Data",
      blocks: [
        {
          type: "paragraph",
          text: "We collect, use, store, and process personal information in connection with our services in accordance with our applicable Privacy Policy and relevant legal requirements.",
        },
        {
          type: "paragraph",
          text: "By providing information and documents necessary for a requested service, you understand that relevant information may need to be shared with authorized embassies, consulates, visa centers, immigration authorities, government bodies, payment providers, or other relevant service providers where necessary to provide the requested service.",
        },
        {
          type: "paragraph",
          text: "Please review our Privacy Policy for further information about how we handle personal data.",
        },
      ],
    },
    {
      id: "international-data-transfers",
      title: "International Data Transfers",
      blocks: [
        {
          type: "paragraph",
          text: "Visa and travel-related services may require personal information and documents to be transferred outside the State of Qatar.",
        },
        {
          type: "paragraph",
          text: "For example, information may need to be provided to an embassy, consulate, visa center, immigration authority, or other authorized organization in the country relevant to your application.",
        },
        {
          type: "paragraph",
          text: "Where international processing is necessary to provide a requested service, you understand that relevant personal information may be transferred or processed outside Qatar in accordance with applicable requirements.",
        },
      ],
    },
    {
      id: "limitation-of-liability",
      title: "Limitation of Liability",
      blocks: [
        {
          type: "paragraph",
          text: "To the extent permitted by applicable law, Venture Visionary Visa Consultancy shall not be responsible for losses, damages, delays, costs, or expenses arising from matters outside our reasonable control, including:",
        },
        {
          type: "list",
          items: [
            "Visa refusal or cancellation",
            "Delays by embassies, consulates, immigration authorities, or visa centers",
            "Changes in government rules or policies",
            "Client-provided incorrect or incomplete information",
            "False or fraudulent documents",
            "Missed appointments caused by the client",
            "Third-party service failures",
            "Travel disruptions",
            "Airline cancellations or schedule changes",
            "Technical failures outside our reasonable control",
            "Force majeure events",
          ],
        },
        {
          type: "paragraph",
          text: "Nothing in these Terms is intended to exclude liability that cannot legally be excluded under applicable law.",
        },
      ],
    },
    {
      id: "force-majeure",
      title: "Force Majeure",
      blocks: [
        {
          type: "paragraph",
          text: "We shall not be responsible for delays or failure to perform services caused by events beyond our reasonable control.",
        },
        {
          type: "paragraph",
          text: "Such events may include natural disasters, war, civil disturbance, government action, public health emergencies, strikes, system failures, power or internet outages, transportation disruptions, or other unforeseen circumstances.",
        },
        {
          type: "paragraph",
          text: "Where reasonably possible, we will take appropriate steps to continue or resume services.",
        },
      ],
    },
    {
      id: "intellectual-property",
      title: "Intellectual Property",
      blocks: [
        {
          type: "paragraph",
          text: "Unless otherwise stated, the content available on https://www.vvqatar.com, including text, branding, logos, graphics, designs, and website materials, is owned by or used with permission by Venture Visionary Trading, Contracting & Services W.L.L.",
        },
        {
          type: "paragraph",
          text: "You may not copy, reproduce, republish, distribute, or commercially use our website content without prior written permission, except where permitted by applicable law.",
        },
      ],
    },
    {
      id: "website-information",
      title: "Website Information",
      blocks: [
        {
          type: "paragraph",
          text: "We make reasonable efforts to keep information on our website accurate and up to date.",
        },
        {
          type: "paragraph",
          text: "However, visa rules, fees, requirements, availability, processing times, and government procedures can change without notice.",
        },
        {
          type: "paragraph",
          text: "Information on our website is provided for general informational purposes and should not be treated as a guarantee that a particular visa or service will be available or approved.",
        },
        {
          type: "paragraph",
          text: "Where official information conflicts with information published on our website, the requirements and decisions of the relevant official authority will generally prevail.",
        },
      ],
    },
    {
      id: "suspension-or-refusal",
      title: "Suspension or Refusal of Service",
      blocks: [
        {
          type: "paragraph",
          text: "We reserve the right to refuse, suspend, or discontinue a service where reasonably necessary, including where:",
        },
        {
          type: "list",
          items: [
            "Required information or documents are not provided",
            "Documents appear fraudulent or suspicious",
            "A client provides false or misleading information",
            "A client engages in abusive, threatening, or unlawful conduct",
            "Continuing the service may violate applicable law or professional obligations",
            "Payment obligations are not fulfilled",
          ],
        },
        {
          type: "paragraph",
          text: "Where a service is suspended or terminated, any refund or outstanding payment matter will be handled in accordance with the applicable agreement, refund policy, work completed, and relevant legal requirements.",
        },
      ],
    },
    {
      id: "changes-to-terms",
      title: "Changes to These Terms & Conditions",
      blocks: [
        {
          type: "paragraph",
          text: "We may update these Terms & Conditions from time to time to reflect changes in our services, business practices, website operations, or applicable legal requirements.",
        },
        {
          type: "paragraph",
          text: "The updated version will be published on this page with a revised Last Updated date.",
        },
        {
          type: "paragraph",
          text: "Your continued use of our website or services after an updated version becomes effective may be subject to the updated Terms & Conditions.",
        },
      ],
    },
    {
      id: "governing-law",
      title: "Governing Law",
      blocks: [
        {
          type: "paragraph",
          text: "These Terms & Conditions shall be governed and interpreted in accordance with the applicable laws and regulations of the State of Qatar, subject to any mandatory legal requirements that may apply to a particular service or transaction.",
        },
        {
          type: "paragraph",
          text: "Any dispute shall be handled in accordance with applicable legal procedures and the jurisdiction of the competent authorities and courts, where applicable.",
        },
      ],
    },
    {
      id: "contact",
      title: "Contact Us",
      blocks: [
        {
          type: "paragraph",
          text: "If you have any questions about these Terms & Conditions or our services, please contact us:",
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
    "By using our website or services, you confirm that you have read, understood, and agreed to these Terms & Conditions.",
};
