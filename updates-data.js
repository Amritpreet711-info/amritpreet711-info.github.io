/*
  UPDATES — edit this file to add news to the website.

  To add an update: copy one block { ... }, paste it at the TOP of the list,
  and change the text. Keep the commas between blocks.

  date     : "YYYY-MM-DD"
  category : "Income Tax", "GST", "Company Law", "TDS", "NGO" or any word
  title    : headline
  summary  : 1–3 sentences
  points   : optional bullet list ["...", "..."]  (or leave as [])
  source   : link to the official notice / article (or "")
*/
window.UPDATES = [
  {
    date: "2026-12-04",
    category: "Income Tax",
    title: "Rule 75 substituted: revised Form 41 and new Form 41A for treaty residence",
    summary: "CBDT Notification No. 161/2026 [G.S.R. 1032(E)] dated 4 December 2026 substitutes Rule 75 of the Income-tax Rules, 2026, on documents for claiming tax treaty benefits.",
    points: [
      "Income from transfer of investments made before 1 April 2017: new Form 41A along with the tax residency certificate",
      "Where the Form 41A documents are furnished, the Assessing Officer shall accept residence in the other country for that tax year",
      "Investments made on or after 1 April 2017 and other income: revised Form 41 along with the tax residency certificate",
      "Further examination in Form 41 cases requires written reasons and approval of the Commissioner or Principal Commissioner"
    ],
    source: "https://taxguru.in/income-tax/cbdt-notification-161-2026-strengthens-india-mauritius-dtaa-grandfathering-protection.html"
  },
  {
    date: "2026-12-04",
    category: "Income Tax",
    title: "Rule 75 verification applied to pending assessments up to AY 2026-27",
    summary: "Notification No. 162/2026 [S.O. 6584(E)], the Income-tax (Removal of Difficulties) Second Order, 2026, applies to pending assessments under the Income-tax Act, 1961 for AY 2026-27 and earlier where section 90 benefit is claimed on a certificate of residence.",
    points: [
      "Residence is to be verified under Rule 75 of the Income-tax Rules, 2026, with necessary adaptations",
      "Form 10F of the Income-tax Rules, 1962 applies in place of Form 41A",
      "The Assessing Officer must allow a reasonable period to furnish missing documents, subject to the time left for completing the assessment"
    ],
    source: "https://taxguru.in/income-tax/cbdt-extends-dtaa-residence-verification-rules-ay-2026-27-earlier-years.html"
  },
  {
    date: "2026-11-26",
    category: "GST",
    title: "Revised refund application FORM GST RFD-01 from 1 December 2026",
    summary: "GSTN Advisory No. 691 explains the enhancements to FORM GST RFD-01, made under Notification No. 05/2026-Central Tax dated 26 October 2026, effective 1 December 2026.",
    points: [
      "HSN/SAC and tax-rate columns added to statements; declarations and undertakings revised",
      "New refund category for supplies to merchant exporters",
      "New refund category for upward revision in export prices (additional IGST)",
      "Applications already filed with an ARN are not affected; applications in Draft, Saved or Submitted status on 1 December 2026 must be filed afresh"
    ],
    source: "https://www.gst.gov.in/newsandupdates/read/691"
  },
  {
    date: "2026-11-25",
    category: "GST",
    title: "Voluntary cancellation of GST registration: automatic cancellation in REG-38 from 1 December 2026",
    summary: "Notification No. 08/2026-Central Tax substitutes sub-rules (5) and (6) of Rule 20 of the CGST Rules, effective 1 December 2026.",
    points: [
      "Where the required returns are filed and dues are paid, the common portal cancels the registration electronically in FORM GST REG-38 from the date sought",
      "Where returns or CMP-08 are pending, or dues are unpaid, the application is examined by the proper officer",
      "The condition of B2B output tax of ₹2,50,000 or less in any month, inserted from 1 November 2026, no longer applies"
    ],
    source: "https://taxinformation.cbic.gov.in/view-pdf/1010838/ENG/Notifications"
  },
  {
    date: "2026-11-20",
    category: "GST",
    title: "Metro Rail added as a mode of transport in the e-way bill system",
    summary: "GSTN Advisory No. 689 states that Metro Rail, included under Rule 138(2A) of the CGST Rules by Notification No. 05/2026-Central Tax (effective 1 November 2026), is now available as a mode of transport in the e-way bill system.",
    points: [
      "Available for e-way bill generation, Part-B update, vehicle update and consolidated e-way bill generation and re-generation",
      "Enabled for web users in production; API users have it in the sandbox, with production to be communicated separately",
      "Transport document number is mandatory when Metro Rail is selected"
    ],
    source: "https://www.gst.gov.in/newsandupdates/read/689"
  },
  {
    date: "2026-11-17",
    category: "GST",
    title: "E-invoicing for reverse charge self-invoices: production from 15 December 2026, mandatory from 1 January 2027",
    summary: "A GSTN advisory, following Notification Nos. 04/2026 and 05/2026-Central Tax dated 26 October 2026, explains the rollout of e-invoicing for self-invoices issued by recipients under reverse charge.",
    points: [
      "Covers supplies received from unregistered persons (RCMDOM) and import of services (RCMIMP)",
      "Mandatory from 1 January 2027",
      "Sandbox is live on all six IRPs; production functionality proposed from 15 December 2026",
      "From 15 to 31 December 2026, eligible taxpayers may voluntarily generate IRNs for documents dated 15 December 2026 or later"
    ],
    source: "https://www.gst.gov.in/newsandupdates/read/688"
  },
  {
    date: "2026-11-04",
    category: "GST",
    title: "E-way bill numbers to become 14 digits from 1 January 2027",
    summary: "GSTN Advisory No. 687 states that the length of e-way bill and consolidated e-way bill numbers will be increased from 1 January 2027.",
    points: [
      "E-way bill (EWB) number: from 12 digits to 14 digits",
      "Consolidated e-way bill (CEWB) number: from 10 digits to 11 digits",
      "Existing EWB and CEWB numbers remain valid and unchanged",
      "Taxpayers, GSPs and ERP providers should ensure their systems accept the new lengths; the new format is available for testing in the sandbox"
    ],
    source: "https://www.gst.gov.in/newsandupdates/read/687"
  },
  {
    date: "2026-11-01",
    category: "GST",
    title: "GST registration amendments, other than principal place of business, now auto-accepted",
    summary: "GSTN Advisory No. 686 explains the revised amendment process in FORM GST REG-14 under Rule 19 of the CGST Rules, as substituted by Notification No. 05/2026-Central Tax, effective 1 November 2026.",
    points: [
      "Changes such as legal name, addition or removal of partners, directors or Karta, and additional places of business: registration stands amended on submission and online validation",
      "Change of principal place of business continues to be examined by the proper officer",
      "OTP verification of the Primary Authorised Signatory and one selected promoter, partner, director, Karta, member or trustee must be completed within 3 days, failing which no ARN is generated",
      "PAN, DIN and CIN (where applicable) are validated online before the ARN is generated"
    ],
    source: "https://www.gst.gov.in/newsandupdates/read/686"
  },
  {
    date: "2026-11-01",
    category: "GST",
    title: "Comments invited on alternate mechanism for amending liability and ITC in GST returns",
    summary: "Suggestions are invited on MyGov on a proposed alternate mechanism for making amendments of liabilities and input tax credit in GST returns, recommended by the GST Council at its 57th meeting on 8 October 2026.",
    points: [
      "Aim: to minimise mismatches and reduce notices or intimations arising from them",
      "The proposal includes amendments to the CGST Rules, 2017 and CGST forms, set out in a detailed note",
      "Suggestions can be submitted from 1 November 2026 to 30 November 2026"
    ],
    source: "https://innovateindia.mygov.in/inviting-suggestions-for-the-proposed-alternate-mechanism-for-making-amendment-in-liability-and-itc-in-gst/"
  },
  {
    date: "2026-11-01",
    category: "GST",
    title: "GSTN advisory on registration of e-commerce sellers under new Rule 14B",
    summary: "GSTN has issued an advisory on the new Rule 14B of the CGST Rules (inserted by Notification No. 05/2026-Central Tax), under which a seller supplying goods through an e-commerce operator can obtain registration in another State or UT using the operator's warehouse.",
    points: [
      "Available to a person with an active regular registration under the same PAN in another State or UT and no physical presence or active registration in the target State",
      "Only for supplies made through e-commerce operators; output tax liability on supplies to registered persons should not exceed ₹2.5 lakh per month",
      "An approved warehouse of the e-commerce operator is declared as the place of business, with the operator's consent",
      "Application is made in Part B of Form GST REG-01; Aadhaar authentication and document verification must be completed within the specified time for ARN generation"
    ],
    source: "https://services.gst.gov.in/services/advisoryandreleases/read/682"
  },
  {
    date: "2026-10-30",
    category: "GST",
    title: "CBIC Instruction 02/2026-GST: interim limits on arrests, e-way bill interception and small notices",
    summary: "Pending amendments to the CGST Act recommended by the 57th GST Council, CBIC has issued Instruction No. 02/2026-GST dated 30 October 2026 to Central Tax field formations.",
    points: [
      "No further arrests are to be made under GST, in view of the recommendation to omit section 69",
      "Conveyances are to be intercepted only on specific intelligence, with written authorisation by an officer not below the rank of Joint Commissioner",
      "Inspection, detention or seizure is generally limited to cases where the supplier or recipient is registered or located in the officer's State or UT; this limit does not apply where there is no e-way bill and no document showing origin or destination",
      "Goods or conveyances in transit are not to be confiscated under section 130",
      "Show cause notices under sections 73, 74 and 74A are not to be issued where the amount involved (CGST, SGST/UTGST, IGST and cess together) is below ₹10,000",
      "The instruction applies until the corresponding legislative amendments take effect"
    ],
    source: "https://taxinformation.cbic.gov.in/view-pdf/1000592/ENG/Instructions"
  },
  {
    date: "2026-10-27",
    category: "GST",
    title: "GST rate and exemption changes for services from 1 November 2026",
    summary: "CBIC has issued Notification Nos. 02/2026 to 10/2026-Central Tax (Rate) dated 27 October 2026, with corresponding Integrated Tax (Rate) notifications, changing rates, ITC conditions and exemptions for certain goods and services from 1 November 2026.",
    points: [
      "Passenger transport by electric vehicles and renting of electric vehicles: 5%, subject to the prescribed ITC conditions",
      "Hotel accommodation (rooms up to ₹7,500 per day), restaurant services and outdoor catering continue at 5%, with ITC allowed on same-line input services subject to limits",
      "Specified delivery services through e-commerce operators: 5% without ITC; the e-commerce operator pays tax on delivery services (other than postal and courier) unless the supplier is liable to register under section 22(1)",
      "New exemptions include services of the Seamen's Provident Fund Organisation, storage of seeds for sowing, grant of toll collection rights by government, curing of coffee, and seat-share helicopter travel to specified North-Eastern areas",
      "Reverse charge on used cooking oil, plastic waste, tyre waste and e-waste supplied by unregistered persons to registered persons",
      "Retreaded tractor tyres: 5%; psyllium seeds: exempt"
    ],
    source: ""
  },
  {
    date: "2026-10-27",
    category: "Company Law",
    title: "No additional fees on CRA-4 for FY 2025-26 filed up to 31 December 2026",
    summary: "MCA General Circular No. 06/2026 dated 27 October 2026 provides that Form CRA-4 (cost audit report in XBRL) for FY 2025-26 filed up to 31 December 2026 will not attract additional fees.",
    points: [
      "Filings after 31 December 2026 will attract additional fees, counted from the original due date",
      "The circular relaxes additional fees; it does not change the due date under the Companies (Cost Records and Audit) Rules, 2014"
    ],
    source: "https://www.mca.gov.in/bin/ebook/dms/getdocument?doc=Njk5ODUxNzY2&docCategory=Circulars&type=open"
  },
  {
    date: "2026-10-30",
    category: "NGO",
    title: "Conditions prescribed for merger of registered non-profit organisations (Rule 189A)",
    summary: "CBDT has notified the Income-tax (Eighth Amendment) Rules, 2026 (Notification No. 139/2026 dated 30 October 2026), inserting Rule 189A and Form 112A for the merger of registered non-profit organisations having the same or similar objects.",
    points: [
      "An organisation with regular registration under section 332 cannot merge with one holding provisional registration, and vice versa",
      "No tax, interest, penalty or other demand should be outstanding, except where under appeal; the merged organisation must pay it once the appeal becomes final",
      "The merged organisation cannot amend its objects for five years from the end of the financial year of the merger",
      "Books of account of both organisations must be audited by an accountant as on the date of merger",
      "Form 112A must be filed electronically (DSC or EVC) with the jurisdictional Principal Commissioner or Commissioner within one month from the end of the month in which the merger takes effect"
    ],
    source: "https://www.incometax.gov.in/iec/foportal/sites/default/files/2026-10/Notification-No-139-2026.pdf"
  },
  {
    date: "2026-10-28",
    category: "GST",
    title: "CBIC Circulars 265 and 266 clarify GST on certain supplies",
    summary: "CBIC has issued Circular Nos. 265/11/2026-GST and 266/12/2026-GST dated 28 October 2026, clarifying input tax credit under the margin scheme and the GST treatment of certain services.",
    points: [
      "Used-vehicle dealers under the margin scheme: the ITC restriction applies only to tax paid on the second-hand vehicles procured; ITC on other inputs and input services is available, subject to the CGST Act",
      "Grant-funded R&D: a certificate from the head of the eligible institution, stating that the activity is R&D and not consultancy, may suffice to claim the exemption",
      "Motor vehicle leasing: registration charges, insurance, FASTag and similar recoveries form part of the leasing supply and are taxed at the leasing rate",
      "TRAI is not 'Government' under section 2(53) of the CGST Act",
      "Notional interest under a bank's Fund Transfer Pricing mechanism falls within 'interest' for the exemption under Notification 12/2017-CT(Rate)",
      "Lending services provided by NBFCs to banks under co-lending arrangements are taxable, with value as per the contract"
    ],
    source: "https://taxguru.in/goods-and-service-tax/cbic-clarifies-gst-grants-shipping-vehicle-leasing-trai-bank-interest-nbfc-lending.html"
  },
  {
    date: "2026-10-27",
    category: "GST",
    title: "GST TDS extended to used cooking oil, plastic and tyre scrap, metal scrap and e-waste from 1 November 2026",
    summary: "Under Notification No. 07/2026-Central Tax dated 27 October 2026, registered persons receiving specified goods from registered suppliers must deduct TDS under section 51 of the CGST Act from 1 November 2026.",
    points: [
      "Goods covered: used cooking oil (heading 1518), waste and scrap of plastics (3915), waste and scrap of tyres (4004), metal scrap (Chapters 72 to 81) and electrical and electronic waste and scrap (8549)",
      "TDS at 2% of taxable value (1% CGST + 1% SGST, or 2% IGST), where the value of supply under a contract exceeds ₹2,50,000",
      "Notification No. 06/2026-Central Tax withdraws the special registration exemption for suppliers of these goods",
      "GSTN advisory dated 1 November 2026 explains TDS registration in Form GST REG-07"
    ],
    source: "https://taxguru.in/goods-and-service-tax/gst-tds-scrap-cooking-oil-waste-1-november-2026.html"
  },
  {
    date: "2026-10-26",
    category: "GST",
    title: "CGST Act amendments on discounts, credit notes and refunds in force from 1 November 2026",
    summary: "Notification No. 03/2026-Central Tax dated 26 October 2026 brings sections 153 to 155 of the Finance Act, 2026 into force from 1 November 2026, amending sections 15, 34 and 54 of the CGST Act.",
    points: [
      "Post-supply discounts can be excluded from the value of supply where the supplier issues a credit note and the recipient reverses the related ITC",
      "Section 34 expressly permits credit notes for discounts given after the supply",
      "The 90% provisional refund now also covers refunds of unutilised ITC in inverted duty structure cases",
      "Refunds of tax paid on goods exported with payment of tax are carved out of the minimum refund amount under section 54(14)"
    ],
    source: "https://taxguru.in/goods-and-service-tax/gst-amendments-effective-1-november-2026-discounts-credit-notes-refunds.html"
  },
  {
    date: "2026-10-26",
    category: "GST",
    title: "CBIC issues eight circulars following the 57th GST Council meeting",
    summary: "CBIC has issued Circular Nos. 257/03/2026-GST to 264/10/2026-GST dated 26 October 2026, giving clarifications and guidelines on a range of procedural issues.",
    points: [
      "Registration: documents, officer queries and processing timelines (Circular 257)",
      "Show cause notices, adjudication and first appeals (Circular 258), and computation of pre-deposit for appeals (Circular 259)",
      "Input Service Distributor (Circular 260) and the section 17(4) option for banks and NBFCs (Circular 261)",
      "ITC on demo vehicles is available to dealers under the dealer-agency model (Circular 262)",
      "Realisation of export proceeds (Circular 263) and omission of Rule 96(10) (Circular 264)"
    ],
    source: "https://taxguru.in/goods-and-service-tax/council-circular-cbic-implemented-57th-gst-council-current-title.html"
  },
  {
    date: "2026-10-24",
    category: "Company Law",
    title: "MCA extends time for FY 2025-26 annual filings without additional fees",
    summary: "The Ministry of Corporate Affairs has extended the time for filing financial statements and annual returns for FY 2025-26 without payment of additional fees.",
    points: [
      "AOC-4, AOC-4 (CFS), AOC-4 (XBRL), AOC-4 NBFC (Ind AS) and AOC-4 CFS NBFC (Ind AS): by 31 December 2026",
      "MGT-7 and MGT-7A: by 31 January 2027",
      "The time for holding AGMs is not extended",
      "Given effect by MCA General Circular No. 05/2026 dated 24 October 2026"
    ],
    source: "https://www.mca.gov.in/bin/dms/getdocument?mds=5vSiNq59rdjIZwZqMbEIgQ%253D%253D&type=open"
  },
  {
    date: "2026-10-22",
    category: "GST",
    title: "CBIC: GST Council reforms to roll out in phases; draft return forms open for comments",
    summary: "CBIC officials stated that reforms recommended by the 57th GST Council which do not need amendments to the law will start tentatively from 1 November 2026, in phases. No notification has been issued yet.",
    points: [
      "Automated refund sanctioning, where applicable, for future claims",
      "Changes needing amendments (prosecution thresholds, ₹10,000 threshold for notices, e-way bill provisions) are targeted for 1 April 2027",
      "Draft revised GSTR-1, GSTR-1A and IFF to be placed on myGov.in from 1 November 2026 for public comments until 30 November 2026; revised forms to apply from 1 April 2027"
    ],
    source: "https://kashmirobserver.net/2026/10/22/gst-reforms-to-roll-out-in-phases-from-nov-1-cbic/"
  }
];
