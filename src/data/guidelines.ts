export interface GuidelineContact {
  name: string;
  /** As displayed. */
  phone: string;
  /** For the tel: link. */
  tel: string;
}

export interface Guideline {
  number: number;
  text: string;
  bullets?: string[];
  contacts?: GuidelineContact[];
  /** Points that members most need to notice. */
  highlight?: { label: string };
}

export const guidelinesHeading = "Guidelines for the exchange season 2026 (Instation)";

export const guidelines: readonly Guideline[] = [
  {
    number: 1,
    text: "Each member is allowed to apply for a maximum of three AC offers, including both Round 1 and Round 2.",
  },
  {
    number: 2,
    text: "The two most important points to look at before applying for offers are:",
    bullets: [
      "Branch and Specialisation",
      "Duration (Kindly be as specific as you can while filling the factsheets)",
    ],
  },
  {
    number: 3,
    text: "The start date for your internship should be preferably a Monday and the end date a Friday. Please stick to this format.",
  },
  {
    number: 4,
    text: "Note that there are few offers which are more suitable for the third and fourth-year members. Please fill in accordingly.",
  },
  {
    number: 5,
    text: "Please ensure you fill the Google form for each Offer only once. Multiple entries shall not be entertained.",
  },
  {
    number: 6,
    text: "Please adhere to the deadlines. Sincerely. Please fill in your details well in the duration of the deadline provided.",
  },
  {
    number: 7,
    text: "The application procedure is: You have to fill in the factsheets (which serves as your application for the particular Offer), which will be taken to the assigned faculties for assessment. Be as detailed and specific while doing so. Your selection is based on the fact sheets.",
  },
  {
    number: 8,
    text: "A placement fee needs to be deposited at the finance department, or the same can be done through the Paytm panel. Your nomination will be sent to the respective country only when a receipt for the same is generated.",
    highlight: { label: "Placement fee" },
  },
  {
    number: 9,
    text: "Blacklisting guidelines: Blacklisting of candidates is done in the following cases -",
    bullets: [
      "In case a nominated candidate accepts to proceed with his nomination package generation and then later rejects the Offer, he/she will be blacklisted/debarred for this exchange season. And in that case, the placement fee will not be refunded.",
      "All information specified by each candidate will be verified, and cross-checked very sincerely. In case of any malpractices, the candidate will be blacklisted, and the candidate next in line will be nominated.",
      "Candidates are strictly prohibited from contacting the employer. In case the nominated candidate tries to contact the employer directly/indirectly, he/she will face suitable consequences.",
    ],
    highlight: { label: "Blacklisting" },
  },
  {
    number: 10,
    text: "Debarred/Blacklisted candidates shall not be allowed to apply in the upcoming round of offers.",
  },
  {
    number: 11,
    text: "Please note that the documents needed to be attached to your nomination package should be scanned. No CamScanner copies will be accepted in any case.",
  },
  {
    number: 12,
    text: "The candidate is supposed to fill in the Nomination form digitally only.",
  },
  {
    number: 13,
    text: "Not, in any case, a candidate shall mention discrete information on their fact sheets. In such cases, you shall be rejected for the same Offer, and the person's nomination shall not be processed further.",
  },
  {
    number: 14,
    text: "You are requested to keep your passport handy. It will be mandatory if you get nominated.",
  },
  {
    number: 15,
    text: "Please make sure that you provide verifiable proofing for your specializations.",
  },
  {
    number: 16,
    text: "Not more than five certificates should be there in your nomination package/factsheet. They should be scanned in good quality horizontally.",
  },
  {
    number: 17,
    text: "The language certificates should be stamped by the respective authorities/organizations.",
  },
  {
    number: 18,
    text: "The cover letter should be addressed to the employer.",
  },
  {
    number: 19,
    text: "The requirement for documents differ from country to country, and the nominated candidate will be informed about the same. It is the candidates' duty to get his/her documents ready within the given deadline.",
  },
  {
    number: 20,
    text: "In case of any queries, the members are requested to reach out to:",
    contacts: [
      { name: "Snighda Chaudhary", phone: "+91-7428028155", tel: "+917428028155" },
      { name: "Anvi Singhla", phone: "+91-8295044184", tel: "+918295044184" },
    ],
  },
];
