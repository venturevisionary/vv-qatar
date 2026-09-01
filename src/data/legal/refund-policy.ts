import type { LegalDocument } from "./types";
import { LEGAL_LAST_UPDATED, legalHero } from "./shared";

export const refundPolicy: LegalDocument = {
  slug: "refund-policy",
  path: "/refund-policy",
  title: "Refund & Cancellation Policy",
  shortTitle: "Refund & Cancellation",
  eyebrow: "Legal",
  description:
    "Rules relating to cancellations, refunds, service fees, and third-party charges for services provided by Venture Visionary Visa Consultancy.",
  lastUpdated: LEGAL_LAST_UPDATED,
  heroImage: legalHero.image,
  heroAlt: legalHero.alt,
  intro: [
    "This Refund & Cancellation Policy explains the rules relating to cancellations, refunds, service fees, and third-party charges for services provided by Venture Visionary Visa Consultancy, operated under Venture Visionary Trading, Contracting & Services W.L.L., Doha, State of Qatar.",
    "This Policy should be read together with our Terms & Conditions and Privacy Policy available on https://www.vvqatar.com.",
    "By requesting our services or making a payment to us, you acknowledge that you have read, understood, and agreed to this Refund & Cancellation Policy.",
  ],
  sections: [
    {
      id: "scope",
      title: "Scope of This Policy",
      blocks: [
        {
          type: "paragraph",
          text: "This Policy applies to payments made for services provided by Venture Visionary Visa Consultancy, including, where applicable:",
        },
        {
          type: "list",
          items: [
            "Visa consultancy",
            "Visa application assistance",
            "Document review and preparation",
            "Application form assistance",
            "Appointment assistance",
            "Travel-related consultancy",
            "Administrative and processing support",
            "Other services offered by our company",
          ],
        },
        {
          type: "paragraph",
          text: "The specific refund terms for a particular service may also be communicated to you separately before payment. Where separate written terms apply to a specific service, those terms may apply in addition to this Policy.",
        },
      ],
    },
    {
      id: "visa-approval-not-guaranteed",
      title: "Important: Visa Approval Is Not Guaranteed",
      blocks: [
        {
          type: "paragraph",
          text: "Venture Visionary Visa Consultancy is a private consultancy and service provider. We are not an embassy, consulate, immigration authority, government agency, or visa-issuing authority.",
        },
        {
          type: "paragraph",
          text: "We do not guarantee the approval of any:",
        },
        {
          type: "list",
          items: [
            "Visa",
            "Residence permit",
            "Work permit",
            "Immigration application",
            "Travel authorization",
            "Other government or immigration application",
          ],
        },
        {
          type: "paragraph",
          text: "A visa refusal, rejection, delay, cancellation, or unfavorable decision by an embassy, consulate, immigration authority, visa center, or government body does not automatically entitle the client to a refund.",
        },
        {
          type: "paragraph",
          text: "Our refund decision will depend on the service purchased, the work completed, applicable service terms, and any non-recoverable third-party costs.",
        },
      ],
    },
    {
      id: "understanding-fees",
      title: "Understanding Different Types of Fees",
      blocks: [
        {
          type: "paragraph",
          text: "Before requesting a refund, it is important to understand that a payment may include different types of charges.",
        },
        {
          type: "subheading",
          text: "A. Our Service or Consultancy Fee",
        },
        {
          type: "paragraph",
          text: "This is the amount charged by Venture Visionary Visa Consultancy for services such as:",
        },
        {
          type: "list",
          items: [
            "Consultation",
            "Document review",
            "File preparation",
            "Application assistance",
            "Administrative support",
            "Processing assistance",
            "Other agreed professional services",
          ],
        },
        {
          type: "paragraph",
          text: "Whether this fee is refundable depends on the stage of work completed and the terms agreed for the specific service.",
        },
        {
          type: "subheading",
          text: "B. Third-Party or Government Fees",
        },
        {
          type: "paragraph",
          text: "These may include fees charged by:",
        },
        {
          type: "list",
          items: [
            "Embassies",
            "Consulates",
            "Immigration authorities",
            "Government agencies",
            "Visa application centers",
            "Biometric service providers",
            "Courier companies",
            "Translation or notarization providers",
            "Medical service providers",
            "Insurance companies",
            "Airlines, hotels, or other travel providers",
          ],
        },
        {
          type: "paragraph",
          text: "Third-party fees are generally subject to the refund policies and rules of the relevant provider.",
        },
        {
          type: "paragraph",
          text: "If such fees have already been paid, submitted, or become non-refundable under the third party's rules, Venture Visionary Visa Consultancy may be unable to recover or refund those amounts.",
        },
      ],
    },
    {
      id: "cancellation-before-work",
      title: "Cancellation Before Work Begins",
      blocks: [
        {
          type: "paragraph",
          text: "If you request cancellation before we have started providing the agreed service, you may contact us to request cancellation and a refund review.",
        },
        {
          type: "paragraph",
          text: "If payment has been received but no meaningful work has started, and no non-refundable third-party cost has been incurred, we may consider a refund in accordance with the applicable payment terms.",
        },
        {
          type: "paragraph",
          text: "Any payment gateway charges, bank charges, or other non-recoverable transaction costs may be deducted where legally permitted and applicable.",
        },
        {
          type: "paragraph",
          text: "A cancellation request does not automatically guarantee a full refund.",
        },
      ],
    },
    {
      id: "cancellation-after-work",
      title: "Cancellation After Work Has Started",
      blocks: [
        {
          type: "paragraph",
          text: "Once work has started, some or all of our service fees may become non-refundable because professional time, administrative resources, consultation, document review, file preparation, or other services may already have been provided.",
        },
        {
          type: "paragraph",
          text: "Examples of work that may be considered as services already provided include:",
        },
        {
          type: "list",
          items: [
            "Consultation or assessment",
            "Reviewing eligibility or documents",
            "Communicating document requirements",
            "Preparing forms or applications",
            "Organizing or preparing a client file",
            "Booking or attempting to secure an appointment",
            "Communicating with relevant service providers where authorized",
            "Administrative or processing work",
            "Providing customized guidance for the requested service",
          ],
        },
        {
          type: "paragraph",
          text: "The refundable amount, if any, will be assessed based on the actual circumstances and work completed.",
        },
      ],
    },
    {
      id: "cancellation-after-submission",
      title: "Cancellation After Application Submission",
      blocks: [
        {
          type: "paragraph",
          text: "Once an application, document, or payment has been submitted to an embassy, consulate, visa center, immigration authority, government body, or other third party, our ability to cancel the process or recover payments may be limited.",
        },
        {
          type: "paragraph",
          text: "After submission:",
        },
        {
          type: "list",
          items: [
            "Third-party fees may be non-refundable",
            "Government fees may be non-refundable",
            "Our completed service charges may be non-refundable",
            "Cancellation may not be possible",
            "The relevant authority may continue processing the application according to its own rules",
          ],
        },
        {
          type: "paragraph",
          text: "We cannot guarantee that an application can be withdrawn or cancelled after submission.",
        },
      ],
    },
    {
      id: "visa-refusal",
      title: "Visa Refusal or Rejection",
      blocks: [
        {
          type: "paragraph",
          text: "A visa refusal or rejection does not automatically mean that you are entitled to a refund.",
        },
        {
          type: "paragraph",
          text: "A refusal may result from factors determined solely by the relevant authority, including the applicant's individual circumstances, eligibility, documents, travel history, financial circumstances, immigration history, or other factors outside our control.",
        },
        {
          type: "paragraph",
          text: "If we have provided the agreed consultancy, document preparation, administrative, or application support services, our service fees may remain non-refundable even if the final application is refused.",
        },
        {
          type: "paragraph",
          text: "However, where a separate written refund guarantee, approval-based service term, or other specific refund commitment was expressly agreed for a particular service, that written agreement will apply according to its stated conditions.",
        },
      ],
    },
    {
      id: "done-based-agreements",
      title: "\"Done-Based\" or Special Service Agreements",
      blocks: [
        {
          type: "paragraph",
          text: "For certain services, Venture Visionary Visa Consultancy may offer a specific service arrangement with separate written terms, such as a done-based, approval-based, or other performance-related fee arrangement.",
        },
        {
          type: "paragraph",
          text: "Such services may have different payment and refund conditions.",
        },
        {
          type: "paragraph",
          text: "Where a separate written agreement or confirmed service terms clearly state that payment is dependent on a particular result, the specific terms of that agreement will apply.",
        },
        {
          type: "paragraph",
          text: "Clients must carefully review any special conditions, exclusions, eligibility requirements, and payment terms communicated for that particular service.",
        },
      ],
    },
    {
      id: "client-cancellation",
      title: "Client Cancellation or Failure to Continue",
      blocks: [
        {
          type: "paragraph",
          text: "If you decide not to continue after work has started, you may request cancellation.",
        },
        {
          type: "paragraph",
          text: "However, you may not be entitled to a refund for:",
        },
        {
          type: "list",
          items: [
            "Services already completed",
            "Professional consultation already provided",
            "Documents already reviewed or prepared",
            "Administrative work already completed",
            "Appointment-related work already performed",
            "Third-party costs already incurred",
            "Non-refundable fees already paid",
          ],
        },
        {
          type: "paragraph",
          text: "Failure to provide requested documents, failure to respond, or a decision by the client to discontinue an application may also result in all or part of the service fee becoming non-refundable depending on the work already completed.",
        },
      ],
    },
    {
      id: "incorrect-information",
      title: "Incorrect, Incomplete, or Fraudulent Information",
      blocks: [
        {
          type: "paragraph",
          text: "No refund may be available where a service cannot proceed, is delayed, or is negatively affected because the client has provided:",
        },
        {
          type: "list",
          items: [
            "Incorrect information",
            "Incomplete information",
            "False information",
            "Forged documents",
            "Fraudulent documents",
            "Misleading information",
            "Documents obtained unlawfully",
          ],
        },
        {
          type: "paragraph",
          text: "The client is responsible for the authenticity and accuracy of all information and documents provided.",
        },
      ],
    },
    {
      id: "change-of-mind",
      title: "Change of Mind",
      blocks: [
        {
          type: "paragraph",
          text: "A change of mind does not automatically entitle a client to a refund.",
        },
        {
          type: "paragraph",
          text: "If you wish to cancel a service because you have changed your mind, please contact us as soon as possible.",
        },
        {
          type: "paragraph",
          text: "We will review the request based on:",
        },
        {
          type: "list",
          items: [
            "The nature of the service",
            "The terms agreed for the service",
            "The stage of the work",
            "Services already provided",
            "Costs already incurred",
            "Third-party payments already made",
          ],
        },
      ],
    },
    {
      id: "delays-outside-control",
      title: "Delays Outside Our Control",
      blocks: [
        {
          type: "paragraph",
          text: "We are not responsible for delays caused by events or organizations outside our reasonable control, including:",
        },
        {
          type: "list",
          items: [
            "Embassy or immigration processing delays",
            "Appointment unavailability",
            "Government policy changes",
            "Public holidays",
            "Additional security or background checks",
            "Requests for additional documents",
            "Technical problems at third-party systems",
            "Courier or delivery delays",
            "Airline or travel disruptions",
          ],
        },
        {
          type: "paragraph",
          text: "Such delays do not automatically create a right to a refund.",
        },
      ],
    },
    {
      id: "duplicate-payments",
      title: "Duplicate Payments or Payment Errors",
      blocks: [
        {
          type: "paragraph",
          text: "If you believe that you have been charged incorrectly or have made a duplicate payment, please contact us as soon as possible and provide relevant payment evidence.",
        },
        {
          type: "paragraph",
          text: "Verified duplicate payments or payment errors will be reviewed and handled appropriately.",
        },
        {
          type: "paragraph",
          text: "Please do not initiate an unnecessary payment dispute or chargeback before contacting us, as we may be able to investigate and resolve genuine payment issues directly.",
        },
      ],
    },
    {
      id: "refund-method",
      title: "Refund Method",
      blocks: [
        {
          type: "paragraph",
          text: "Where a refund is approved, it will generally be made using the original payment method where possible.",
        },
        {
          type: "paragraph",
          text: "The refund process may require:",
        },
        {
          type: "list",
          items: [
            "Proof of payment",
            "Identity verification",
            "Confirmation of the original transaction",
            "Additional information reasonably required to investigate the request",
          ],
        },
        {
          type: "paragraph",
          text: "Refund processing time may vary depending on the payment method, bank, payment provider, and other relevant circumstances.",
        },
        {
          type: "paragraph",
          text: "Any applicable non-recoverable bank, payment gateway, currency conversion, or transaction charges may be deducted where legally permitted.",
        },
      ],
    },
    {
      id: "how-to-request",
      title: "How to Request a Cancellation or Refund",
      blocks: [
        {
          type: "paragraph",
          text: "To request cancellation or a refund, please contact us as soon as possible.",
        },
        {
          type: "paragraph",
          text: "Your request should include:",
        },
        {
          type: "list",
          items: [
            "Your full name",
            "Registered contact number or email",
            "Service requested",
            "Date of payment",
            "Payment amount",
            "Payment reference or receipt, if available",
            "Reason for the cancellation or refund request",
          ],
        },
        {
          type: "paragraph",
          text: "Please contact:",
        },
        {
          type: "list",
          items: [
            "Email: info@vvqatar.com",
            "Phone: +974 3310 1998",
            "Website: https://www.vvqatar.com",
          ],
        },
        {
          type: "paragraph",
          text: "Submitting a refund request does not guarantee that a refund will be approved.",
        },
      ],
    },
    {
      id: "refund-review",
      title: "Refund Review",
      blocks: [
        {
          type: "paragraph",
          text: "Each refund request may be reviewed based on the individual circumstances.",
        },
        {
          type: "paragraph",
          text: "When reviewing a request, we may consider:",
        },
        {
          type: "list",
          items: [
            "The service purchased",
            "The terms agreed before or at the time of payment",
            "Work already completed",
            "Services already delivered",
            "Third-party payments or costs",
            "Whether the application or service has already been submitted",
            "The reason for cancellation",
            "Any client-provided incorrect or fraudulent information",
            "Applicable legal requirements",
          ],
        },
        {
          type: "paragraph",
          text: "We may request reasonable supporting information before making a decision.",
        },
      ],
    },
    {
      id: "chargebacks",
      title: "Chargebacks and Payment Disputes",
      blocks: [
        {
          type: "paragraph",
          text: "If you believe there has been an unauthorized or incorrect payment, we encourage you to contact us first so that we can investigate the matter.",
        },
        {
          type: "paragraph",
          text: "We reserve the right to provide relevant records, communications, invoices, payment confirmations, service agreements, and evidence of services provided to payment processors, banks, or relevant authorities when responding to a payment dispute or chargeback.",
        },
        {
          type: "paragraph",
          text: "Nothing in this section limits your legal rights to raise a legitimate dispute with your payment provider where applicable.",
        },
      ],
    },
    {
      id: "changes-to-policy",
      title: "Changes to This Policy",
      blocks: [
        {
          type: "paragraph",
          text: "We may update this Refund & Cancellation Policy from time to time to reflect changes in our services, business practices, or applicable legal requirements.",
        },
        {
          type: "paragraph",
          text: "The updated version will be published on our website with a revised Last Updated date.",
        },
        {
          type: "paragraph",
          text: "For services already purchased, the terms communicated and agreed at the time of purchase may continue to apply, subject to applicable law and any subsequent agreement between the parties.",
        },
      ],
    },
    {
      id: "contact",
      title: "Contact Us",
      blocks: [
        {
          type: "paragraph",
          text: "For questions about this Refund & Cancellation Policy, cancellations, or refund requests, please contact:",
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
    "By making a payment for our services, you acknowledge that you have read, understood, and agreed to this Refund & Cancellation Policy.",
};
