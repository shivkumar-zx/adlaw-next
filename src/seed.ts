import type { Payload } from "payload";

const slugify = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

const SEED_CHAPTERS = [
  {
    num: 1,
    part: "Part I: Foundations",
    title: "ASCI Regulatory Regime for Advertisements",
    statutes: ["ASCI Code (1995)", "Cable TV Rules (Rule 7)", "Co-Regulation MoUs (CCPA, FSSAI, AYUSH)"],
    overview:
      "Established in 1985, the Advertising Standards Council of India (ASCI) is the voluntary, independent self-regulatory body of the Indian advertising industry. Its Code ensures advertisements are honest, decent, safe, and fair in competition, and enjoys statutory recognition under Rule 7 of the Cable Television Network Rules 1994.",
    mandates: [
      "Four Pillars: Truthful & Honest Representation, Non-Offensive to Public, Against Harmful Products/Situations, and Fair in Competition.",
      "Adjudicatory Structure: Consumer Complaints Council (CCC), Independent Review Panel (retired High Court judges), and Technical Experts.",
      "Co-Regulation: In March 2024, CCPA requested ASCI to forward non-compliant ads potentially violating the CPA 2019 for statutory action.",
      "High Adherence: 83% overall compliance in FY 2024-25, with 98% near-perfect compliance across TV and Print.",
    ],
    penalties:
      "Reputational sanctions (public non-compliance list for brands & influencers), modification/withdrawal recommendations, and formal referral to CCPA, MIB, FSSAI, or AYUSH for statutory fines.",
    illustration:
      'Permissible Comparison: A detergent brand claiming "Removes 30% more stains than Brand X on cotton fabrics" backed by lab tests is valid; cherry-picking a competitor’s lowest-capacity smartphone model without disclosure violates the ASCI Code.',
  },
  {
    num: 2,
    part: "Part I: Foundations",
    title: "The Indian Legal Regime for Advertising",
    statutes: ["Consumer Protection Act 2019", "Misleading Advertisements Guidelines 2022", "CCPA Enforcement"],
    overview:
      "The Consumer Protection Act 2019 (CPA) is the principal horizontal statute governing misleading advertisements and unfair trade practices across all audio, visual, digital, and packaging mediums, enforced by the Central Consumer Protection Authority (CCPA).",
    mandates: [
      "Broad Definition: Covers labels, wrappers, invoices, digital media, light, smoke, and gas representations.",
      "Regulated Ad Categories: Strict guardrails on Bait Advertisements, Free Claim Advertisements, Surrogate Advertisements, and Ads Targeting Children.",
      "Annual Self-Declaration: Per Supreme Court (2024) & MIB directive, food and healthcare advertisers must file self-declarations on Broadcast Seva / PCI portals.",
      "Three-Tier Redressal: District (≤ ₹1 Cr), State (₹1–10 Cr), and National (> ₹10 Cr) Consumer Commissions.",
    ],
    penalties:
      "CCPA fines up to ₹10 lakh (first offence) and ₹50 lakh (subsequent); endorser ban up to 1 year; court conviction up to 2–5 years imprisonment. Non-compliance with CCPA directions: up to 6 months jail / ₹25 lakh fine.",
    illustration:
      'In 2022, CCPA fined a leading toothpaste brand ₹10 lakh and ordered its ads off-air for unsubstantiated claims of being the "world’s #1 sensitivity toothpaste" recommended by dentists worldwide.',
  },
  {
    num: 3,
    part: "Part II: Medium-Based Playbooks",
    title: "Advertising on Television",
    statutes: ["Cable Television Networks Act 1995", "Cable TV Rules 1994 (Rule 7)", "MIB Advisories"],
    overview:
      "Television broadcast advertising is regulated under the Cable TV Networks Act 1995 and Rule 7 (Advertising Code) of the Cable TV Rules 1994, which statutorily incorporates the ASCI Code.",
    mandates: [
      "Content Prohibitions: No offence to morality/decency, no derogatory depiction of women, no supernatural/miraculous claims, no excessively loud audio, and strict ban on tobacco/alcohol/infant milk substitutes.",
      "Duration Cap: Maximum 12 minutes per hour (up to 10 mins commercial + 2 mins channel self-promotion).",
      "Three-Tier Grievance Redressal: Tier 1 (Broadcaster Grievance Officer — 15 days), Tier 2 (Self-Regulating Body / ASCI — 60 days), Tier 3 (MIB Inter-Departmental Committee).",
    ],
    penalties:
      "MIB may issue advisories/warnings, mandate apology scrolls, direct CEO/Director to read apology on-air, take channel off-air for specified hours/days, or suspend/revoke broadcast permission.",
    illustration:
      "Under Rule 7, any television advertisement that violates the ASCI Code is automatically deemed a violation of statutory broadcast law.",
  },
  {
    num: 4,
    part: "Part II: Medium-Based Playbooks",
    title: "Advertising on Social Media",
    statutes: ["IT Act 2000", "IT Intermediary Rules 2021", "SGI Amendment Rules (Feb 2026)", "Platform Rules"],
    overview:
      "Social media ads (both paid placements and user-generated/influencer content) are governed by the IT Act 2000, Intermediary Rules 2021, MeitY advisories, and platform community guidelines.",
    mandates: [
      "Safe Harbour: Conditional immunity for intermediaries only if they do not initiate/select/modify content and observe statutory due diligence.",
      "SSMI (>50 Lakh Users): Must appoint Chief Compliance Officer, Nodal Contact, Resident Grievance Officer, publish compliance reports, and label paid ads.",
      "Takedown Timelines: 24h acknowledgement, 7 days resolution; 36h for Prohibited Content; 2 hours for non-consensual intimate/morphed imagery.",
      "Feb 10, 2026 SGI Rules: Strict labelling and verification mandates for Synthetically Generated Information (AI audio-visuals).",
    ],
    penalties:
      "Loss of statutory safe harbour, content removal, account suspension, and penal consequences under the IT Act & CPA. Appeals go to the Grievance Appellate Committee (GAC) within 30 days.",
    illustration:
      "Meta and X advertising standards explicitly require advertisers in India to adhere to local industry self-regulatory codes such as the ASCI Code.",
  },
  {
    num: 5,
    part: "Part II: Medium-Based Playbooks",
    title: "Advertising on Digital Media & OTT",
    statutes: ["IT Intermediary Rules 2021 (Code of Ethics)", "CPA 2019", "MeitY Advisories", "AdTech Policies"],
    overview:
      'Digital media, websites, and Over-The-Top (OTT) platforms ("Publishers of Online Curated Content") must navigate the IT Rules Code of Ethics, MeitY advisories, and sell-side AdTech policies (Google, Amazon, Taboola, Outbrain).',
    mandates: [
      "Advertiser Liability: Advertisers remain fully liable for compliance with all medium-agnostic laws, sectoral codes, and ASCI Code.",
      "OTT / Publisher Exemption: Under CPA, publishers acting in the ordinary course of business are exempt from penalties unless they had prior knowledge of a CCPA withdrawal order.",
      "MeitY Advisories: Strict prohibition on publishing ads or surrogate ads for illegal offshore online betting and gambling platforms.",
      'Transparency: Clear "Sponsored" or "Advertisement" labels and cookie/data privacy disclosures.',
    ],
    penalties:
      "Penalties under CPA/sectoral laws on advertisers; takedown directions and Code of Ethics enforcement by MIB/MeitY on OTT publishers.",
    illustration:
      "Google AdSense explicitly lists the ASCI Code as India’s industry self-regulatory standard and restricts pharma, alcohol, and financial ads unless licensed.",
  },
  {
    num: 6,
    part: "Part II: Medium-Based Playbooks",
    title: "Advertising on Print",
    statutes: ["PCI Norms of Journalistic Conduct 2022", "Registration of Periodicals Act 2023", "RoPA 1951", "Prize Competitions Act 1955"],
    overview:
      "Print advertisements in newspapers and periodicals are primarily governed by the Press Council of India (PCI) Norms, alongside statutes regulating election materials and prize competitions.",
    mandates: [
      'Editorial Separation: Paid content must never pass as news; advertorials must carry "Advertisement/Advertorials" in bold matching sub-heading font size.',
      "Prohibited Content: No tobacco/alcohol promotion; no ads passing as news using names/photos of the President or Prime Minister of India.",
      "Election Ads (RoPA): Must print names/addresses of printer and publisher with attested identity declarations.",
      "Matrimonials & Classifieds: Must carry prescribed caution text; editors must refuse covert solicitations.",
    ],
    penalties:
      "RoPA contravention: up to 6 months imprisonment and/or ₹2,000 fine. Prize Competitions Act violation: up to 3 months imprisonment and/or ₹500 fine. PCI censure for journalistic breaches.",
    illustration:
      'An advertorial designed to look like a front-page news report without a bold "Advertisement" header violates PCI Norms.',
  },
  {
    num: 7,
    part: "Part II: Medium-Based Playbooks",
    title: "Out-Of-Home (OOH) & DOOH Advertising",
    statutes: ["Mumbai OOH Rules 2025", "Maharashtra OOH Rules 2022", "Delhi OOH Policy 2017", "Bengaluru OOH Rules 2025", "Kolkata OOH Rules 2025"],
    overview:
      "OOH and Digital Out-of-Home (DOOH) advertising is decentralized and governed by municipal corporation rules covering permits, structural stability, luminance, and zone prohibitions.",
    mandates: [
      "Attribution of Liability: Media Owners bear primary structural/permit liability; Property Owners are jointly liable in Bengaluru; Brands face presumed liability for unauthorized hoardings in Kolkata.",
      "DOOH Controls: No flickering animations; Delhi caps luminance at 0.5 candela after 11 PM; Maharashtra & Bengaluru mandate ≥10-second static image intervals.",
      "Physical & Zone Limits: Mumbai caps hoardings at 40×40 ft; no red/amber/green illuminated signs within 10m of traffic signals (Maharashtra); heritage zones banned (e.g., Cubbon Park).",
      "Safety & Tracking: Structural stability certificates, Traffic Police NOC, third-party insurance, and mandatory QR codes on hoardings (Kolkata).",
    ],
    penalties:
      "Immediate removal at owner’s cost, 2x–5x penalty fees, license cancellation, blacklisting, property/bank attachment, and criminal prosecution under municipal acts.",
    illustration:
      "In Bengaluru, diesel generators are prohibited for powering DOOH displays, and property owners can face criminal action for permitting illegal hoardings.",
  },
  {
    num: 8,
    part: "Part III: Sector-Wise Regulation",
    title: "Advertisements in the Health & Wellness Sector",
    statutes: ["DMRA 1954", "Drugs & Cosmetics Act 1940", "UCPMP & UCMPMD 2024", "FSSAI Nutra Regulations 2016", "IMC Ethics Regulations", "THOTA 1994"],
    overview:
      "Healthcare, pharma, medical devices, and nutraceuticals face stringent statutory controls to prevent self-medication, unsubstantiated cure claims, and unethical B2B inducements.",
    mandates: [
      "DMRA 1954: Strictly bans ads claiming diagnosis, cure, mitigation, or prevention of specified diseases, magical remedies, or sexual pleasure enhancement.",
      "Drugs & Cosmetics Act: Bans misbranded and spurious drugs; mandates prescribed labelling formats.",
      "UCPMP 2024: Governs B2B pharma/device promotion; bans gifts/travel/hospitality to HCPs; caps brand reminders at ₹1,000; CEO must file annual self-declaration.",
      "Healthcare Professionals: Doctors cannot solicit patients, self-advertise, or endorse commercial products under IMC Ethics Regulations.",
      "Human Organs (THOTA): Absolute ban on advertising human organs for payment.",
    ],
    penalties:
      "DMRA: 6m–1yr jail & fine. DCA Spurious drugs: 7 yrs to life & ≥₹3–10 lakh fine. Nutra Regulations: ₹2–10 lakh fine. THOTA: 5–10 yrs jail & ₹20 lakh–₹1 Cr fine.",
    illustration:
      'Under UCPMP 2024, the word "new" cannot be used to describe a drug promoted in India for more than one year, and "safe" cannot be used without qualification.',
  },
  {
    num: 9,
    part: "Part III: Sector-Wise Regulation",
    title: "Advertisements in the Food & Nutrition Sector",
    statutes: ["FSS Act 2006", "FSS (Advertising & Claims) Regulations", "FSS (Packaging & Labelling) Regulations 2011", "ASCI F&B Guidelines"],
    overview:
      'Every food representation—on packaging, digital ads, or TV—is a regulated "claim" requiring scientific validation under FSSAI regulations and ASCI’s F&B Guidelines.',
    mandates: [
      'Prohibited Claims: No disease prevention/cure claims without prior FSSAI approval; no "recommended by medical professionals"; no undermining healthy diets or parental care.',
      'Strict Definitions: "No added sugar", "No added sodium", and "No added additives" have zero-tolerance indirect addition rules.',
      'Misleading Adjectives: Brand names using "Natural, Pure, Traditional, Authentic, Fresh, Original, Genuine, Real" must carry a ≥3mm disclaimer: "This is only a brand name or trade mark and does not represent its true nature."',
      'May 2025 FSSAI Advisory: Directed all food brands to immediately halt unverified "100%" claims.',
    ],
    penalties:
      "Up to ₹10 lakh penalty under FSS Advertising Regulations for misleading food descriptions/claims, monitored by FSSAI’s Advertisement and Claims Monitoring Committee.",
    illustration:
      'If a product naturally contains sugar and none is added, it may state "Contains naturally occurring sugars" rather than misleadingly implying zero sugar.',
  },
  {
    num: 10,
    part: "Part III: Sector-Wise Regulation",
    title: "Advertisements in the Beauty & Personal Care Sector",
    statutes: ["Drugs & Cosmetics Act 1940", "DMRA 1954", "CPA 2019", "ASCI Skin Lightening Guidelines (2014)"],
    overview:
      "Beauty and personal care ads are regulated both for product safety/efficacy (cosmetic vs. therapeutic drug distinction) and for preventing discriminatory beauty narratives.",
    mandates: [
      "Cosmetic vs. Drug: Creams/lipsticks are cosmetics; products making therapeutic claims (e.g., anti-dandruff, hair regrowth, weight loss) trigger stricter Drug/DMRA rules.",
      "Lab Results Ban: DCA prohibits using Central Drugs Laboratory or government analyst test results in ads (fine up to ₹1 lakh).",
      "ASCI Skin Lightening Guidelines: Prohibits depicting darker skin as unattractive, unhappy, unsuccessful, or inferior in jobs, marriage, or social status.",
    ],
    penalties:
      "DCA fines up to ₹1 lakh for lab test misuse; CPA penalties up to ₹10–50 lakh and mandatory product/ad withdrawal.",
    illustration:
      'In 2024, a Delhi District Consumer Commission fined a leading personal care brand ₹15 lakh and ordered withdrawal of packaging for promising "fairer skin in 3 weeks" without disclosing mandatory usage conditions.',
  },
  {
    num: 11,
    part: "Part III: Sector-Wise Regulation",
    title: "Advertisements in the Financial Services & Insurance Sector",
    statutes: ["SEBI Regulations", "RBI Directions & Draft 2026 Rules", "IRDAI PPHI Regulations 2024", "ASCI VDA Guidelines (2022)"],
    overview:
      "BFSI advertising is strictly siloed by regulator—SEBI (securities/mutual funds), RBI (banks/NBFCs), and IRDAI (insurance)—plus ASCI’s dedicated Virtual Digital Assets (Crypto/NFT) code.",
    mandates: [
      "SEBI: No assured/guaranteed returns; no celebrity endorsements for individual mutual fund schemes; stockbroker ads require exchange pre-approval; AI deployed to track finfluencers.",
      'RBI: Deposit-taking NBFCs must disclose exact return rates and "deposits are not insured"; co-branded card partners cannot market cards as their own; Feb 2026 Draft Directions target mis-selling & dark patterns.',
      'IRDAI: Mandatory Advertisement Committee; "Conditions Apply" must be ≥50% font size of "Guaranteed"; no comparisons with erstwhile tariffs.',
      'ASCI VDA Guidelines: Mandatory risk disclaimer ("Crypto products and NFTs are unregulated..."); ban on words like "currency/securities"; no <12-month return data.',
    ],
    penalties:
      "SEBI: Higher of ₹25 Cr or 3x profits. RBI: Up to 3 yrs jail / ₹1 Cr fine + ₹1 lakh/day. IRDAI: Up to ₹1 lakh/day (max ₹10 Cr).",
    illustration:
      'Mutual fund ads must carry the standard "subject to market risks" warning with prescribed audio-visual legibility, and celebrities can only endorse mutual funds at the industry-awareness level.',
  },
  {
    num: 12,
    part: "Part III: Sector-Wise Regulation",
    title: "Advertisements in the Education & Coaching Sector",
    statutes: ["CCPA Guidelines on Coaching Sector (Nov 2024)", "ASCI Guidelines on Education (2023)", "CPA 2019"],
    overview:
      "Following widespread misleading rank and placement claims, the CCPA notified binding Coaching Guidelines in November 2024, complementing ASCI’s comprehensive Education Guidelines.",
    mandates: [
      'Prohibited Claims: No guaranteed jobs/ranks ("Success Pakka"), no false urgency/limited seats, no unsubstantiated superlatives ("Best IAS Academy").',
      "Equal Font Disclosures: Candidate photos must disclose rank, course name, duration, and whether paid/free in the SAME font size as the claim.",
      "Post-Selection Consent: Written student consent must be obtained AFTER selection, never at enrolment.",
      "ASCI Mental Health Guardrails: Bans ads showing students skipping sleep/meals, portraying low scorers as unloved, or creating FOMO anxiety.",
    ],
    penalties:
      "Triggered under CPA 2019 (₹10–50 lakh). In 2024 alone, CCPA imposed over ₹54.6 million (₹5.46 Cr) in penalties across 18 coaching institutes.",
    illustration:
      'CCPA fined an institute ₹5 lakh for claiming "10 in Top 10" when 8 candidates had only taken a ₹750 mock test rather than the ₹1.40 lakh foundation course.',
  },
  {
    num: 13,
    part: "Part III: Sector-Wise Regulation",
    title: "Advertisements in the Online Gaming Sector",
    statutes: ["Promotion & Regulation of Online Gaming Act 2025 (PROGA)", "National Sports Governance Act 2025", "CPA 2019"],
    overview:
      'Under PROGA 2025, India enacted a comprehensive statutory prohibition on all advertisements of "online money games", while permitting regulated promotion of online social games and recognised e-sports.',
    mandates: [
      "Absolute Ban: Even truthful, informational, or disclaimer-based ads for online money games (games involving fees/stakes with expectation of monetary winnings) are prohibited.",
      "Permitted Categories: Online Social Games (pure entertainment/skill, no monetary stakes) and recognised E-Sports (registered with the Online Gaming Authority of India).",
      'Chain-Wide Liability: Liability extends to "any person" in the promotional chain—game operators, advertisers, agencies, celebrities, and influencers.',
    ],
    penalties:
      "Imprisonment up to 3 years and/or fine up to ₹1 Crore under PROGA 2025, plus vicarious liability for company officers in charge.",
    illustration:
      "If the Online Gaming Authority categorizes a platform as an online money game, all influencers and agencies promoting it face direct statutory prosecution.",
  },
  {
    num: 14,
    part: "Part III: Sector-Wise Regulation",
    title: "Tobacco, Alcohol & Surrogate Advertisements",
    statutes: ["COTPA 2003", "State Excise & Prohibition Acts", "Cable TV Rules", "ASCI Brand Extension Guidelines (2023)"],
    overview:
      "Direct and surrogate advertising of tobacco, alcohol, and 12+ other prohibited categories (e.g., infant formula, legal/medical services, pre-natal sex determination) is strictly banned across India.",
    mandates: [
      "ASCI Brand Extension Test: Genuine extensions require government registration, sales turnover (≥₹5 Cr/yr if >2 yrs old; ≥₹20L/month or ₹10 Cr fixed assets if <2 yrs), and ad spend caps (200% Yr 1–2, 100% Yr 3, 50% Yr 4, 30% Yr 5+).",
      'COTPA Packaging: 85% Principal Display Area health warnings (60% pictorial, 25% text) at ≥300 DPI; bans "light/mild/low tar" descriptors.',
      "Alcohol Labelling (FSSAI June 2025, effective July 2026): Mandatory statutory warning, ABV%, standard drinks count, no health claims, and state-specific language warnings.",
      "Cable TV Certification: Brand extensions require CA commercial turnover certificates + CBFC certification before telecast.",
    ],
    penalties:
      "COTPA: 2–5 yrs jail & ₹1,000–5,000 fine. Cable TV: ₹20,000–₹1 lakh + suspension. CPA: ₹10–50 lakh for unfair trade practice.",
    illustration:
      "In TV Today Network v. UOI (2023), using a liquor brand’s logo and bottle in a CD ad was held to be illegal surrogate advertising, resulting in mandatory apology scrolls.",
  },
  {
    num: 15,
    part: "Part III: Sector-Wise Regulation",
    title: "Advertisements Making Sustainability / Green Claims",
    statutes: ["CCPA Greenwashing Guidelines 2024", "ASCI Green Guidelines (Jan 2024)", "SEBI Green Debt Circular 2023"],
    overview:
      'Both CCPA and ASCI impose a heightened duty of care on environmental claims to curb "greenwashing"—deceptive practices exaggerating or falsifying eco-friendly attributes.',
    mandates: [
      'No Generic Claims: Terms like "eco-friendly", "go green", or "sustainable" are banned without specific qualifiers and scientific substantiation.',
      "Lifecycle Specificity: Must specify whether a claim applies to the product, packaging, or disposal (e.g., paper box vs. plastic wrap).",
      'Substantiation & Disclosures: Claims like "biodegradable", "100% natural", or "net-zero" require credible third-party certification accessible via URL/QR code.',
      "ASCI Net-Impression Test: Even without false text, nature imagery/green visuals creating a false overall eco-impression violate the Code. Carbon offsets >2 years away must disclose time-delay.",
    ],
    penalties:
      'CCPA penalties under CPA 2019 (₹10–50 lakh). Past actions include ₹10 lakh fine by MoEF for a "100% natural" detergent with artificial ingredients.',
    illustration:
      'Labelling a bottled drink as "biodegradable" when only the liquid contents—and not the plastic bottle—are biodegradable is prohibited greenwashing.',
  },
  {
    num: 16,
    part: "Part III: Sector-Wise Regulation",
    title: "Advertisements by E-Commerce Platforms",
    statutes: ["Consumer Protection (E-Commerce) Rules 2020", "CCPA Dark Patterns Guidelines 2023", "ASCI Deceptive Design Guidelines"],
    overview:
      "E-commerce entities (both Inventory and Marketplace models) and sellers must ensure product listings, rankings, pricing, and reviews are transparent and free from manipulative UI.",
    mandates: [
      "Explicit Consent: No pre-ticked checkboxes; consumer consent for purchases must be recorded explicitly.",
      "Ranking Transparency: Marketplaces must publicly disclose the main parameters determining product and seller rankings.",
      "Accurate Listings: Sellers must provide aggregate price break-ups, country of origin, importer details, and authenticity guarantees.",
      "Fake Reviews Ban: Neither platforms nor sellers may pose as consumers to post reviews or refuse returns for goods not matching advertised characteristics.",
    ],
    penalties:
      "Enforced under CPA 2019 via CCPA directions, fines up to ₹10–50 lakh, and consumer commission compensation orders.",
    illustration:
      "Contractually, marketplace e-commerce entities must obligate sellers to ensure images and descriptions directly match the product’s actual quality and features.",
  },
  {
    num: 17,
    part: "Part III: Sector-Wise Regulation",
    title: "Advertisements & Use of National Symbols and Army Personnel",
    statutes: ["State Emblem Act 2005", "National Honour Act 1971", "Emblems & Names Act 1950", "Flag Code of India 2002"],
    overview:
      "Commercial use of the State Emblem, Indian National Flag, or armed forces uniforms is high-risk territory strictly restricted to prevent false government endorsement or disrespect.",
    mandates: [
      "State Emblem (Sarnath Lion Capital): Strictly banned for trade, business, trademarks, or commercial ads.",
      "Indian National Flag: Pictures/drawings count as the Flag; cannot be used in ads, on costumes below the waist, cushions, napkins, or fastened to ad poles.",
      "Armed Forces Uniforms: Depicting actors in Army uniforms requires prior concurrence from the Additional Directorate General of Public Information (ADGPI), Ministry of Defence.",
    ],
    penalties:
      "State Emblem Act: 6 months to 2 years imprisonment and/or ₹5,000 fine. National Honour Act: Criminal prosecution. Emblems & Names Act: Fine + immediate takedown.",
    illustration:
      "In 2019, the Ministry of Defence flagged a pan masala ad featuring actors in Army uniforms to ASCI, leading to its immediate withdrawal.",
  },
  {
    num: 18,
    part: "Part IV: Emerging Concerns",
    title: "Advertisements Targeting Children",
    statutes: ["CPA Misleading Ads Guidelines 2022", "DPDPA 2023", "ASCI Code & Gender Stereotypes Guidelines"],
    overview:
      "Children (under 18 under CPA/DPDPA; under 12 under ASCI) receive layered protection across consumer law, self-regulation, and India’s Digital Personal Data Protection Act 2023.",
    mandates: [
      "DPDPA 2023: Absolute prohibition on tracking, behavioural monitoring, or targeted advertising directed at children (<18), plus mandatory verifiable parental consent.",
      'Content Prohibitions: No encouraging unsafe behaviour, no "pester power" (urging kids to persuade parents), no implying unpopularity/ridicule without the product, no junk food ads on kids’ channels.',
      "Celebrity Restriction: Celebrities cannot appear in child-targeted ads for products carrying health warnings or restricted for sale to minors.",
      "Gender Stereotypes (ASCI): Prohibits portraying specific toys, behaviours, or careers as exclusive to one gender.",
    ],
    penalties:
      "CPA fines (₹10–50 lakh); DPDPA data protection penalties up to ₹200–250 Crore for non-compliance with children’s data & security obligations.",
    illustration:
      "An ad showing classmates mocking a child for not drinking a health supplement, and then befriending them after they start, is strictly prohibited.",
  },
  {
    num: 19,
    part: "Part IV: Emerging Concerns",
    title: "Advertisements & Endorsements by Celebrities and Influencers",
    statutes: ["DoCA Endorsements Know-Hows", "Misleading Ads Guidelines 2022", "ASCI Influencer & Celebrity Guidelines", "SEBI Circulars (Oct 2024 / Jan 2025)"],
    overview:
      "Celebrities, social media influencers, and virtual (AI) influencers bear direct legal liability for disclosing material connections and conducting pre-endorsement due diligence.",
    mandates: [
      "Material Connection Disclosure: Must prominently disclose paid deals, free gifts, trips, barters, or equity stakes.",
      "Virtual Influencers: Must clearly disclose that they are computer-generated avatars and not real humans.",
      "Health & Finance Qualifications (ASCI): Finfluencers and health influencers giving technical advice must hold and upfront disclose SEBI/IRDAI/CA/medical credentials.",
      "SEBI Association Ban: SEBI-regulated entities cannot associate with unregistered persons making return claims or securities advice.",
    ],
    penalties:
      "CCPA fines up to ₹10–50 lakh + endorsement ban up to 1 year (first) / 3 years (subsequent). Supreme Court (IMA v. UOI, 2024) affirmed equal endorser liability.",
    illustration:
      "Under ASCI’s objective threshold, anyone earning ≥₹40 lakh/year from ads or having ≥5 lakh followers on a single handle is classified as a Celebrity.",
  },
  {
    num: 20,
    part: "Part IV: Emerging Concerns",
    title: "Regulations Governing Dark Patterns",
    statutes: ["CCPA Dark Patterns Guidelines 2023", "ASCI Online Deceptive Design Guidelines (2023)", "CCPA June 2025 Self-Audit Advisory"],
    overview:
      "Dark patterns are deceptive UI/UX design practices that subvert consumer autonomy. India explicitly prohibits 13 specific dark patterns across all platforms, advertisers, and sellers.",
    mandates: [
      "Pricing & Checkout Traps: Drip Pricing (hidden fees), Basket Sneaking (auto-added insurance/charity), Bait & Switch, and SaaS Billing (silent trial-to-paid).",
      'Psychological Nudges: False Urgency ("Only 2 rooms left!"), Confirm Shaming ("No, I will take risk"), Nagging, and Forced Action.',
      'Interface Manipulation: Disguised Advertisements, Subscription Traps (buried cancel buttons), Interface Interference (fake "X" close buttons), Trick Questions (double negatives), and Rogue Malwares.',
      "2025 Self-Audits: Following CCPA’s June 2025 advisory, 26 leading e-commerce platforms submitted dark-pattern-free self-declarations.",
    ],
    penalties:
      "Punishable as misleading advertisements / unfair trade practices under CPA 2019 (fines up to ₹10–50 lakh + modification orders).",
    illustration:
      'CCPA fined an online pharmacy ₹2 lakh for auto-adding a membership subscription (Basket Sneaking) and issued notice to an airline for "No, I will take risk" (Confirm Shaming).',
  },
  {
    num: 21,
    part: "Part IV: Emerging Concerns",
    title: "Regulation of AI-Generated Ads & AI in Targeted Advertising",
    statutes: ["IT (Intermediary) SGI Amendment Rules (Feb 2026)", "MeitY AI Advisory (Mar 2024)", "AI Governance Guidelines 2025", "DPDPA 2023"],
    overview:
      "Generative AI, deepfake endorsements, and algorithmic ad-targeting are governed by MeitY’s February 2026 Synthetically Generated Information (SGI) Rules, IP laws, and DPDPA 2023.",
    mandates: [
      "SGI Labelling & Metadata (Feb 2026): Realistic AI-generated audio-visuals (excluding routine editing/colour correction) must carry prominent synthetic labels and permanent unique metadata.",
      "Human Accountability: Advertisers signing off on AI-generated ads remain 100% legally liable as if created manually.",
      "IP Infringement Risk: Prompts mimicking copyrighted artistic styles or incorporating third-party trademarks expose brands to infringement suits.",
      "DPDPA Targeted Ads (Effective Nov 2027): Requires free, specific, unambiguous adult consent; zero targeting of minors; Data Fiduciaries bear security liability.",
    ],
    penalties:
      "Automated platform rejections/account suspension under SGI Rules; up to ₹250 Crore penalty under DPDPA for security safeguard breaches.",
    illustration:
      "Using a generative AI tool to create a realistic celebrity voiceover without consent and SGI labelling triggers immediate platform takedown, personality rights litigation, and IT Rules violations.",
  },
  {
    num: 22,
    part: "Part V: Practical Toolkit",
    title: "Claims Substantiation Checklist & Disclaimer Toolkit",
    statutes: ["ASCI Guidelines for Disclaimers (July 2023)", "CCPA Misleading Ads Guidelines 2022"],
    overview:
      "A practical pre-release compliance protocol covering the 10-point Claims Substantiation Checklist and ASCI’s mandatory Disclaimer Style Guide across AV, Audio, Print, and OOH.",
    mandates: [
      'Golden Rule of Disclaimers: A disclaimer may clarify or qualify, but must NEVER contradict, narrow, or attempt to "correct" a misleading headline claim.',
      "AV Hold Duration Formula: (Total words ÷ 5) + recognition period (2 seconds if ≤9 words; 3 seconds if ≥10 words). Single frame: max 1 disclaimer, max 2 lines, ≥4s per line.",
      "Visual & Audio Specs: Same language as claim; no italics or fade-in/out; SD 14px / HD 26px / 4K 57px; spoken audio ≤6 syllables/second at equal volume.",
      "Substantiation File: Maintain claim matrix, pre-publication lab/survey evidence, approvals, scripts, T&Cs, and rapid withdrawal protocol.",
    ],
    penalties:
      "Non-compliant disclaimers are treated as legally invisible, exposing the main claim to full CCPA/ASCI misleading advertisement sanctions.",
    illustration:
      'Claiming "up to 10 Mbps speed" with a disclaimer "between 12 AM and 6 AM only" is a contravention—use our Interactive Compliance Toolkit tab to test your disclaimers!',
  },
];

const SEED_CASE_LAWS = [
  {
    title: "Common Cause (A Regd Society) v. Union of India",
    citation: "Supreme Court, 2018",
    authority: "Supreme Court",
    chapterNumbers: [1, 3],
    status: "Binding Precedent",
    penalty: "Statutory Recognition Affirmed",
    holding:
      "Affirmed ASCI’s competence as a self-regulatory body and recognised self-regulatory bodies like ASCI as the first forum for consumer grievances concerning unlawful television advertisements.",
    notes: "Reinforces Rule 7 of the Cable TV Rules 1994.",
  },
  {
    title: "Dabur India Ltd v. Advertising Standards Council of India",
    citation: "Delhi High Court, 2023",
    authority: "High Courts",
    chapterNumbers: [1],
    status: "Binding Precedent",
    penalty: "ASCI Adjudicatory Competence Upheld",
    holding:
      "Reaffirmed ASCI’s jurisdiction and competence to adjudicate advertising complaints and issue self-regulatory recommendations in the public interest.",
    notes: "Key precedent validating ASCI CCC review process.",
  },
  {
    title: "Indian Medical Association v. Union of India",
    citation: "Supreme Court, 2024",
    authority: "Supreme Court",
    chapterNumbers: [2, 8, 9, 10, 19],
    status: "Binding Precedent",
    penalty: "Mandatory Annual Self-Declaration & Equal Endorser Liability",
    holding:
      "Directed all food and healthcare advertisers to submit self-declarations (via Broadcast Seva / PCI portals) confirming ads are non-misleading. Held that celebrities and public figures are equally responsible for misleading endorsements and must conduct due diligence.",
    notes: "Followed by MIB June 2024 compliance directive.",
  },
  {
    title: "TV Today Network Limited v. Union of India",
    citation: "Delhi High Court, 2023",
    authority: "High Courts",
    chapterNumbers: [2, 14],
    status: "Binding Precedent",
    penalty: "Apology Scroll (4x/day for 3 consecutive days)",
    holding:
      "Held that using the logo of a liquor brand and a liquor bottle in an advertisement for music CDs amounted to illegal surrogate advertising under the Cable TV Rules.",
    notes: "Strict scrutiny on brand elements linked to restricted products.",
  },
  {
    title: "United Breweries Ltd. v. Mumbai Grahak Panchayat",
    citation: "NCDRC, 2007",
    authority: "NCDRC/DCDRC",
    chapterNumbers: [14],
    status: "Binding Precedent",
    penalty: "Corrective Anti-Liquor Ads on Railway Coaches at Company Cost",
    holding:
      'Held that advertising "London Pilsner Soda" (unavailable in the market) with a whisky tagline ("India’s No. 1") constituted surrogate advertising and an Unfair Trade Practice under the CPA.',
    notes: "Foundational consumer court ruling on surrogate ads.",
  },
  {
    title: "Mahesh Bhatt & Ors v. Union of India",
    citation: "Delhi High Court, 2009",
    authority: "High Courts",
    chapterNumbers: [14],
    status: "Binding Precedent",
    penalty: "COTPA Surrogate Ban Constitutionally Upheld",
    holding:
      "Upheld the constitutional validity of the COTPA Framework’s comprehensive prohibition on direct and indirect (surrogate) tobacco advertising, grounded in Articles 21 and 47 of the Constitution.",
    notes: "Landmark constitutional validation of tobacco ad bans.",
  },
  {
    title: "Delhi DCDRC Fairness Cream Misleading Claim Order",
    citation: "Delhi District Consumer Commission, 2024",
    authority: "NCDRC/DCDRC",
    chapterNumbers: [10],
    status: "Regulatory Order",
    penalty: "INR 15 Lakh Penalty + Full Withdrawal of Packaging & Ads",
    holding:
      'Found a personal care brand’s promise of "fairer skin in 3 weeks" misleading because mandatory additional usage conditions were omitted from packaging, misleading an average consumer.',
    notes: "Ordered discontinuation of audio-visual and brand ambassador ads.",
  },
  {
    title: "CCPA Coaching Institutes Enforcement Orders",
    citation: "CCPA, 2024",
    authority: "CCPA",
    chapterNumbers: [12],
    status: "Regulatory Order",
    penalty: "INR 54.6 Million (₹5.46 Cr) Total Penalties Across 18 Institutes",
    holding:
      'Penalized coaching centres for "Success Pakka" guarantees (₹7L), "Best IAS Academy" superlatives (₹5L), and claiming toppers who only took free interview guidance or ₹750 mock tests without disclosing course details (₹3L–₹8L).',
    notes: "Catalyzed the CCPA Coaching Sector Guidelines (Nov 2024).",
  },
  {
    title: "CCPA Airline Confirm Shaming & Ticketing Basket Sneaking Notices",
    citation: "CCPA, 2024",
    authority: "CCPA",
    chapterNumbers: [20],
    status: "Regulatory Order",
    penalty: "INR 2 Lakh Fine (Online Pharmacy) + Mandatory UI Revisions",
    holding:
      'Issued notice to an airline for "No, I will take risk" opt-out text (Confirm Shaming), a ticketing app for auto-adding ₹1 charity (Basket Sneaking), and fined an online pharmacy ₹2L for auto-adding subscriptions.',
    notes: "Followed by CCPA June 2025 Dark Patterns Self-Audit Advisory.",
  },
  {
    title: "MeitY SGI Amendment Rules Notification",
    citation: "MeitY, Feb 10, 2026",
    authority: "SEBI/RBI/FSSAI/MeitY",
    chapterNumbers: [4, 21],
    status: "Advisory",
    penalty: "Platform Takedown, Account Suspension & Loss of Safe Harbour",
    holding:
      "Notified the IT (Intermediary Guidelines) Amendment Rules 2026 regulating Synthetically Generated Information (SGI), mandating prominent AI labels, permanent unique metadata, and technical verification.",
    notes: "Excludes routine good-faith editing/colour correction.",
  },
  {
    title: 'FSSAI "100%" Claims Ban Advisory',
    citation: "FSSAI, May 28, 2025",
    authority: "SEBI/RBI/FSSAI/MeitY",
    chapterNumbers: [9],
    status: "Advisory",
    penalty: "Up to INR 10 Lakh Penalty under FSS Act for Non-Compliance",
    holding:
      'Directed all food brands and FBOs to immediately stop using unverified "100%" purity or health claims on packaging, digital advertisements, and product literature.',
    notes: "Brands must audit all vague superlatives across packs & creatives.",
  },
];

const SEED_ARTICLES = [
  {
    title: "Navigating India’s Feb 2026 Synthetic Media (SGI) Rules for Ad Campaigns",
    author: "Tanu Banerjee & Sankalp Jain",
    role: "Khaitan & Co TMT Practice",
    category: "AI & Tech",
    publishedDate: "Feb 18, 2026",
    readTime: "5 min read",
    linkedChapter: 21,
    featured: true,
    likes: 42,
    excerpt:
      "MeitY’s February 2026 SGI Amendment Rules fundamentally reshape how brands deploy generative AI, synthetic voices, and virtual influencers. Here is your operational checklist.",
    body: 'On 10 February 2026, MeitY notified the Information Technology (Intermediary Guidelines and Digital Media Ethics Code) Amendment Rules 2026, introducing binding regulations for "Synthetically Generated Information" (SGI). For advertisers and creative agencies, any realistic AI-generated audio, visual, or audio-visual creative depicting natural persons or real-world events must now carry prominent, easily perceivable synthetic labels alongside permanent unique metadata.\n\nCrucially, routine good-faith post-production—such as colour grading, noise reduction, compression, or transcription—is excluded from SGI. However, failing to declare SGI when uploading ad creatives to social media intermediaries can trigger immediate automated campaign rejections and account penalties. Above all, human sign-off equals full legal liability: using AI does not shield a brand from CPA, IP, or ASCI violations.',
    comments: [
      {
        author: "Rohan Mehta (Agency Lead)",
        text: "Clarifying the exemption for routine colour grading is super helpful for our post-production teams!",
      },
    ],
  },
  {
    title: "PROGA 2025: Understanding the Complete Ban on Online Money Game Ads",
    author: "Ishan Johri",
    role: "Partner, Khaitan & Co",
    category: "Sector Deep-Dives",
    publishedDate: "Jan 12, 2026",
    readTime: "4 min read",
    linkedChapter: 13,
    featured: false,
    likes: 29,
    excerpt:
      "Why even truthful, disclaimer-backed promotions for online money games are now illegal, and how e-sports and social gaming brands can stay compliant.",
    body: 'The Promotion and Regulation of Online Gaming Act 2025 (PROGA) marks a decisive shift in India’s gaming ecosystem. Unlike previous self-regulatory regimes that permitted skill-based real-money gaming ads with disclaimers, PROGA imposes a blanket ban on all advertisements of "online money games"—even if truthful or informational.\n\nLiability under PROGA extends to "any person" in the promotional chain, meaning agencies, media houses, and celebrity influencers face up to 3 years imprisonment and/or ₹1 Crore in fines. Conversely, Online Social Games (zero monetary stakes) and recognised E-Sports registered with the Online Gaming Authority of India remain permissible, subject to standard CPA and child-protection guardrails.',
    comments: [],
  },
  {
    title: "From Dark Patterns to Self-Audits: Lessons from CCPA’s 2025 Advisory",
    author: "Akriti Sirsalewala",
    role: "Senior Associate, Khaitan & Co",
    category: "Consumer Protection",
    publishedDate: "Nov 04, 2025",
    readTime: "6 min read",
    linkedChapter: 20,
    featured: false,
    likes: 35,
    excerpt:
      "With 26 leading e-commerce platforms submitting dark-pattern-free self-declarations, UX design has officially become a boardroom legal compliance priority.",
    body: 'Following the CCPA’s June 2025 advisory recommending proactive UX self-audits, 26 major e-commerce platforms have filed formal self-declarations confirming the absence of the 13 prohibited dark patterns. Recent enforcement—such as the ₹2 lakh fine on an online pharmacy for Basket Sneaking and notices against airlines for Confirm Shaming ("No, I will take risk")—proves that regulators are scrutinizing checkout flows line by line.\n\nProduct managers and legal teams must now jointly audit countdown timers (False Urgency), pre-ticked add-ons, cancellation journeys (Subscription Traps), and double-negative consent copy (Trick Questions) before shipping any UI update.',
    comments: [],
  },
  {
    title: "Greenwashing vs. Genuine Sustainability: Passing ASCI’s Net-Impression Test",
    author: "ASCI Policy Desk",
    role: "Advertising Standards Council of India",
    category: "Policy Watch",
    publishedDate: "Oct 15, 2025",
    readTime: "5 min read",
    linkedChapter: 15,
    featured: false,
    likes: 24,
    excerpt:
      'Why lush green visuals and vague "eco-friendly" taglines can trigger regulatory action even without a single false sentence.',
    body: 'Both the CCPA’s Greenwashing Guidelines 2024 and ASCI’s Green Guidelines apply a strict lens to environmental claims. One of the most overlooked standards is ASCI’s "Net-Impression Test": even if your ad copy contains no literal falsehood, using nature imagery, green motifs, and unverified eco-seals to convey an overall impression of environmental superiority can render the ad misleading.\n\nBrands making specific claims like "biodegradable", "recyclable", or "net-zero" must clearly state which component and lifecycle stage the claim covers, back it with accredited third-party certification accessible via QR code/URL, and disclose if carbon offsets will take more than 2 years to materialize.',
    comments: [],
  },
];

const SEED_FORUM = [
  {
    persona: "Brand/Advertiser",
    author: "Vikramaditya Rao",
    chapterNum: 14,
    title: "Does ASCI’s 200% ad-spend cap for Year 1–2 brand extensions apply to digital & influencer budgets too?",
    body: "We are launching a genuine non-alcoholic beverage brand extension and want to confirm whether influencer fees and digital media spends count toward the 200% sales turnover cap.",
    upvotes: 14,
    replies: [
      {
        author: "Legal Counsel (In-House)",
        text: "Yes—ASCI’s Brand Extension Guidelines assess total advertising spend across all mediums (TV, print, digital, OOH, and influencer tie-ups) against actual sales turnover.",
      },
    ],
  },
  {
    persona: "Influencer/Creator",
    author: "Meera Krishnan",
    chapterNum: 19,
    title: "Finfluencer SEBI registration disclosures on 30-second Reels",
    body: "If a creator is only sharing generic personal budgeting tips (no specific stock/mutual fund recommendations), do they still need a SEBI registration number on screen?",
    upvotes: 19,
    replies: [
      {
        author: "ASCI Compliance Peer",
        text: "Under ASCI’s Influencer Guidelines, non-technical generic financial education does not require SEBI registration, provided no specific investment advice or return claims are made.",
      },
    ],
  },
  {
    persona: "Creative Agency",
    author: "Siddharth Sen",
    chapterNum: 7,
    title: "Kolkata OOH QR Code mandate — who generates the QR code?",
    body: "Under the Kolkata OOH Rules 2025, should our creative agency embed a brand QR code or is it a municipal tracking QR code affixed by the media owner?",
    upvotes: 9,
    replies: [
      {
        author: "OOH Media Specialist",
        text: "It is a municipal digital tracking QR code issued by the Kolkata Municipal Corporation and must be physically affixed by the Media Owner for permit verification.",
      },
    ],
  },
  {
    persona: "Media/Platform",
    author: "Devika Joshi",
    chapterNum: 21,
    title: "Virtual Influencer disclosure placement on Instagram Stories",
    body: 'We are piloting an AI brand mascot. Besides the "Paid Partnership" tag, how should we disclose that the persona is a virtual influencer?',
    upvotes: 11,
    replies: [],
  },
];

const SEED_POLL = [
  { order: 1, label: "AI / SGI Labelling & Deepfake Rules (Feb 2026)", votes: 48 },
  { order: 2, label: "Dark Patterns & E-Commerce UX Audits", votes: 36 },
  { order: 3, label: "Influencer & Finfluencer Disclosures", votes: 31 },
  { order: 4, label: "Greenwashing & Sustainability Substantiation", votes: 22 },
  { order: 5, label: "DPDPA 2023 Children’s Data & Targeted Ads", votes: 27 },
];

const SEED_TEAM = [
  { order: 1, name: "Tanu Banerjee", organization: "Khaitan & Co", role: "Partner · Technology, Media & Telecom", email: "tanu.banerjee@khaitanco.com", highlight: false },
  { order: 2, name: "Ishan Johri", organization: "Khaitan & Co", role: "Partner · Technology, Media & Telecom", email: "ishan.johri@khaitanco.com", highlight: false },
  { order: 3, name: "Akriti Sirsalewala", organization: "Khaitan & Co", role: "Senior Associate · TMT", email: "akriti.sirsalewala@khaitanco.com", highlight: false },
  { order: 4, name: "Sankalp Jain", organization: "Khaitan & Co", role: "Associate · TMT", email: "sankalp.jain@khaitanco.com", highlight: false },
  { order: 5, name: "Pulkit Khare", organization: "Khaitan & Co", role: "Associate · TMT", email: "pulkit.khare@khaitanco.com", highlight: false },
  {
    order: 6,
    name: "ASCI Secretariat & Advisory",
    organization: "ASCI",
    role: "Self-Regulation & Pre-Production Review",
    email: "www.ascionline.in",
    highlight: true,
    bioNote: "File consumer complaints or seek ASCI pre-production ad advisory services at www.ascionline.in.",
  },
];

const SEED_ARCH_LAYERS = [
  {
    layerNumber: "01",
    title: "Layer 1: Sector-Specific Regulation",
    subtitle: "Product & Industry Verticals",
    chapterRangeBadge: "Ch 08 – 17",
    badgeLabel: "Layer 1 · Sector-Specific",
    detailTitle: "Product & Industry Verticals",
    detailDescription:
      "Determines what claims are allowed or banned for your specific product category (e.g., DMRA/FSSAI for health drinks, PROGA 2025 for gaming, SEBI/RBI for BFSI, CCPA for coaching).",
    exampleTrigger:
      "Example Trigger: A health drink ad claiming 'cures diabetes' violates DMRA 1954 & FSSAI Claims Regulations immediately.",
    tags: [
      { label: "Health & Wellness (DMRA/DCA)" },
      { label: "Food & Nutrition (FSSAI)" },
      { label: "BFSI (SEBI/RBI/IRDAI)" },
      { label: "Education & Coaching" },
      { label: "Online Gaming (PROGA)" },
      { label: "Green Claims" },
    ],
    chapterNumbers: [8, 9, 10, 11, 12, 13, 14, 15, 16, 17],
  },
  {
    layerNumber: "02",
    title: "Layer 2: Medium-Specific Regulation",
    subtitle: "Distribution Channels & Platforms",
    chapterRangeBadge: "Ch 03 – 07",
    badgeLabel: "Layer 2 · Medium-Specific",
    detailTitle: "Distribution Channels & Platforms",
    detailDescription:
      "Governs formatting, disclosures, and platform liability based on where the ad runs—Cable TV Rules (12 min/hr cap), IT Rules & Feb 2026 SGI AI Rules on social media, PCI print rules, or municipal OOH/DOOH permits.",
    exampleTrigger:
      "Example Trigger: Running that same health drink ad as an AI-generated Instagram Reel triggers MeitY SGI labelling & metadata mandates.",
    tags: [
      { label: "Television (Cable TV Rules)" },
      { label: "Social Media (IT Act & SGI 2026)" },
      { label: "Digital Media & OTT" },
      { label: "Print (PCI Norms & ROPA)" },
      { label: "OOH & DOOH Municipal Rules" },
    ],
    chapterNumbers: [3, 4, 5, 6, 7],
  },
  {
    layerNumber: "03",
    title: "Layer 3: Frameworks of General Applicability",
    subtitle: "Horizontal Laws & Self-Regulation",
    chapterRangeBadge: "Ch 01 – 02, 18 – 21",
    badgeLabel: "Layer 3 · Horizontal Frameworks",
    detailTitle: "General Applicability & Self-Regulation",
    detailDescription:
      "Applies across every ad regardless of medium or sector: Consumer Protection Act 2019 (CCPA fines up to ₹50L), ASCI Code, DPDPA 2023 (children's data), Celebrity/Influencer rules, Dark Patterns, and IP.",
    exampleTrigger:
      "Example Trigger: Using a celebrity endorser without material-connection disclosure or targeting minors triggers CCPA + DPDPA penalties.",
    tags: [
      { label: "Consumer Protection Act 2019 (CCPA)" },
      { label: "ASCI Self-Regulatory Code" },
      { label: "DPDPA 2023 (Data & Children)" },
      { label: "Competition Act 2002" },
      { label: "IP Laws (Copyright & Trademarks)" },
    ],
    chapterNumbers: [1, 2, 18, 19, 20, 21],
  },
];

const SEED_FOREWORDS = [
  {
    initials: "MK",
    name: "Manisha Kapoor",
    role: "CEO & Secretary General, ASCI",
    accentColor: "navy" as const,
    quote:
      "“As boundaries between content, commerce, and communication blur, the responsibility to maintain a fair and transparent marketplace has never been more significant. Through this resource, ASCI aims to demystify regulatory requirements and highlight best practices—empowering brands to reduce legal risks and focus on innovation.”",
    fullParagraphs: [
      {
        text: "As boundaries between content, commerce, and communication blur, the responsibility to maintain a fair and transparent marketplace has never been more significant.",
      },
      {
        text: "Through this living digital compendium developed in partnership with Khaitan & Co, ASCI aims to demystify multi-layered regulatory requirements and highlight practical best practices—empowering brands, agencies, and creators to reduce legal risks and focus on responsible innovation.",
      },
    ],
  },
  {
    initials: "TB",
    name: "Tanu Banerjee",
    role: "Partner, Technology, Media & Telecom, Khaitan & Co",
    accentColor: "teal" as const,
    quote:
      "“The legal guardrails governing advertising are no longer a 'back-end' consideration; they are central to brand strategy, consumer trust, and sustainable growth. Our shared intent is to move the needle from reactive legal troubleshooting to a culture of 'compliance by design'.”",
    fullParagraphs: [
      {
        text: "The legal guardrails governing advertising are no longer a 'back-end' consideration; they are central to brand strategy, consumer trust, and sustainable growth.",
      },
      {
        text: "Our shared intent with The AdLaw Compendium is to move the needle from reactive legal troubleshooting to a culture of 'compliance by design'—equipping marketing and legal teams with actionable playbooks across all 22 chapters.",
      },
    ],
  },
];

const SEED_CHECKLIST = [
  { title: "1. Classification of Claim (Fact vs. Puffery)", desc: "Identify consumer takeaway; treat all objectively ascertainable performance, price, or efficacy claims as requiring substantiation." },
  { title: "2. Prepare Evidence Prior to Publication", desc: "Ensure supporting data exists BEFORE launch and matches exact product version, geography, and usage conditions." },
  { title: "3. Check Evidence Fit & Quality", desc: "Verify data is current, comparable, and statistically robust; avoid broad claims from weak or outdated studies." },
  { title: "4. Superlatives, Comparative & Ranking Claims", desc: 'For "Best", "No.1", or "Fastest", define comparator set, benchmark methodology, data period, and territory.' },
  { title: "5. Scientific Claims Validation", desc: "Do not exaggerate scientific validity or present claims as universally accepted where informed scientific opinion is divided." },
  { title: "6. Research / Survey Claims Attribution", desc: 'Explicitly mention source and date for "independent research" claims; retain full report and third-party permissions.' },
  { title: "7. No Misleading Omissions or Hidden Limits", desc: 'Clearly disclose material limitations (stock, geography, eligibility, exclusions) for "Free", guarantee, or bait offers.' },
  { title: "8. Disclaimer Hygiene & Legibility", desc: "Confirm disclaimer does not contradict the main claim; matches language, font, contrast, and AV hold-duration specs." },
  { title: "9. Endorsements & Testimonials Due Diligence", desc: "Verify genuine current opinion, disclose material connections, and obtain written consent/verification from endorsers." },
  { title: "10. Final Legal-Risk & Substantiation File", desc: "Archive claim matrix, evidence, approvals, scripts, T&Cs, and rapid modify/withdraw protocol for regulatory scrutiny." },
];

const SEED_TECH_MINIMUMS = [
  { label: "AV Text Height:", value: "SD 14px · HD 26px · 4K 57px" },
  { label: "Audio Speed:", value: "Max 6 syllables/sec" },
  { label: "Print Font:", value: "≥7pt (≤50cc) · ≥9pt (≤100cc) · ≥10pt (>100cc)" },
  { label: "Hoardings:", value: "2.6% height (≥100pt if ≥400 sq ft)" },
];

export async function seedDatabase(payload: Payload) {
  const existing = await payload.find({ collection: "chapters", limit: 1 });
  const existingTeam = await payload.find({ collection: "team-members", limit: 1 });
  if (existingTeam.totalDocs === 0) {
    for (const tm of SEED_TEAM) {
      await payload.create({ collection: "team-members", data: tm });
    }
  }

  const currentSettings = await payload.findGlobal({ slug: "site-settings" });
  const needsExtendedSettings =
    !currentSettings?.architectureLayers?.length ||
    !currentSettings?.forewords?.length ||
    !currentSettings?.checklistItems?.length;

  if (existing.totalDocs > 0) {
    // Backfill displayLabel on existing chapters so relationship dropdowns show Part + Ch # + Title
    const allChs = await payload.find({ collection: "chapters", limit: 100 });
    for (const ch of allChs.docs) {
      if (!ch.displayLabel && ch.title) {
        await payload.update({
          collection: "chapters",
          id: ch.id,
          data: {
            displayLabel: `${ch.part ? `${ch.part} · ` : ""}Ch ${String(ch.num).padStart(2, "0")} — ${ch.title}`,
          },
        });
      }
    }

    if (needsExtendedSettings) {
      await payload.updateGlobal({
        slug: "site-settings",
        data: {
          architectureLayers: currentSettings?.architectureLayers?.length
            ? currentSettings.architectureLayers
            : SEED_ARCH_LAYERS,
          forewords: currentSettings?.forewords?.length
            ? currentSettings.forewords
            : SEED_FOREWORDS,
          checklistItems: currentSettings?.checklistItems?.length
            ? currentSettings.checklistItems
            : SEED_CHECKLIST,
          technicalMinimums: currentSettings?.technicalMinimums?.length
            ? currentSettings.technicalMinimums
            : SEED_TECH_MINIMUMS,
          directoryContributors:
            currentSettings?.directoryContributors ||
            "Prarthna Nachappa · Aman Nayar · Ranjul Malik · Jay Shah · Vishal Gupta",
          directoryOffices:
            currentSettings?.directoryOffices ||
            "Offices: Ahmedabad · Bengaluru · Chennai · Delhi-NCR · Kolkata · Mumbai · Pune · Singapore",
        },
      });
    }
    return;
  }

  payload.logger.info("Seeding AdLaw Compendium database...");

  for (const ch of SEED_CHAPTERS) {
    await payload.create({
      collection: "chapters",
      data: {
        num: ch.num,
        slug: `chapter-${String(ch.num).padStart(2, "0")}-${slugify(ch.title)}`,
        part: ch.part as never,
        title: ch.title,
        statutes: ch.statutes.map((name) => ({ name })),
        overview: ch.overview,
        mandates: ch.mandates.map((point) => ({ point })),
        penalties: ch.penalties,
        illustration: ch.illustration,
        seoTitle: `Ch ${String(ch.num).padStart(2, "0")}: ${ch.title} | The AdLaw Compendium`,
        seoDescription: ch.overview.slice(0, 155),
      },
    });
  }

  for (const cl of SEED_CASE_LAWS) {
    await payload.create({
      collection: "case-laws",
      data: {
        title: cl.title,
        slug: slugify(cl.title),
        citation: cl.citation,
        authority: cl.authority as never,
        chapterNumbers: cl.chapterNumbers,
        status: cl.status as never,
        penalty: cl.penalty,
        holding: cl.holding,
        notes: cl.notes,
        seoTitle: `${cl.title} (${cl.citation}) | AdLaw Case Law Tracker`,
        seoDescription: cl.holding.slice(0, 155),
      },
    });
  }

  for (const art of SEED_ARTICLES) {
    await payload.create({
      collection: "articles",
      data: {
        title: art.title,
        slug: slugify(art.title),
        author: art.author,
        role: art.role,
        category: art.category as never,
        publishedDate: art.publishedDate,
        readTime: art.readTime,
        linkedChapter: art.linkedChapter,
        featured: art.featured,
        likes: art.likes,
        excerpt: art.excerpt,
        body: art.body,
        comments: art.comments,
        seoTitle: `${art.title} | AdLaw Compendium`,
        seoDescription: art.excerpt.slice(0, 155),
      },
    });
  }

  for (const fq of SEED_FORUM) {
    await payload.create({
      collection: "forum-threads",
      data: {
        persona: fq.persona as never,
        author: fq.author,
        chapterNum: fq.chapterNum,
        title: fq.title,
        body: fq.body,
        upvotes: fq.upvotes,
        replies: fq.replies,
      },
    });
  }

  for (const po of SEED_POLL) {
    await payload.create({
      collection: "poll-options",
      data: po,
    });
  }

  await payload.updateGlobal({
    slug: "site-settings",
    data: {
      heroBadge: "INDIA'S AUTHORITATIVE ADVERTISING LAW PLATFORM · 2026 EDITION",
      heroTitle: "The AdLaw Compendium",
      heroQuote: "“Bridging Creative Ambition and Compliance by Design”",
      heroDescription:
        "Developed collaboratively by the Advertising Standards Council of India (ASCI) and Khaitan & Co, this living digital compendium consolidates India's multi-layered advertising statutes, sectoral codes, judicial precedents, and practical compliance toolkits into one interactive workspace.",
      pulseItems: [
        {
          highlight: "Feb 10, 2026:",
          summary: "MeitY notifies SGI Amendment Rules mandating AI/synthetic ad labelling & metadata.",
          dotColor: "amber",
        },
        {
          highlight: "PROGA 2025:",
          summary: "Complete statutory ban on advertising of Online Money Games (up to ₹1 Cr fine).",
          dotColor: "teal",
        },
        {
          highlight: "May 2025:",
          summary: "FSSAI directs food brands to halt unverified “100%” claims across packaging & digital ads.",
          dotColor: "sky",
        },
      ],
      metrics: [
        {
          label: "2026 Indian Ad Market",
          value: "INR 2 Lakh Cr",
          subtext: "68% Digital Share · 9.7% YoY Growth",
          accent: false,
        },
        {
          label: "ASCI Code Compliance",
          value: "83% Overall",
          subtext: "98% Adherence in TV & Print (FY 24-25)",
          accent: false,
        },
        {
          label: "CCPA Penalties Realized",
          value: "INR 1.08 Cr",
          subtext: "3-Year Total (Parliament Data, Aug 2025)",
          accent: true,
        },
        {
          label: "Compendium Coverage",
          value: "22 Playbooks",
          subtext: "5 Mediums · 10 Sectors · 4 Emerging Areas",
          accent: false,
        },
      ],
      architectureLayers: SEED_ARCH_LAYERS,
      forewords: SEED_FOREWORDS,
      directoryContributors:
        "Prarthna Nachappa · Aman Nayar · Ranjul Malik · Jay Shah · Vishal Gupta",
      directoryOffices:
        "Offices: Ahmedabad · Bengaluru · Chennai · Delhi-NCR · Kolkata · Mumbai · Pune · Singapore",
      checklistItems: SEED_CHECKLIST,
      technicalMinimums: SEED_TECH_MINIMUMS,
    },
  });

  payload.logger.info("AdLaw Compendium database seeded successfully!");
}
