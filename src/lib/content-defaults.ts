// Default site copy. Every section can be overridden from the CMS (/admin);
// a saved section in the database replaces the matching key below.
export const defaultContent = {
  site: {
    name: "JaySur Cognitive Management Ltd",
    shortName: "JaySur",
    slogan: "Right Talent Shaping Organisation Future",
    description:
      "JaySur Cognitive Management is a one-stop Human Resource consulting firm in Nairobi, Kenya: recruitment, payroll, expatriate and immigration services, HR audits, compliance and training.",
    email: "info@jaysurcognitive.co.ke",
    phone: "+254 700 000 000",
    address: "Nairobi, Kenya",
    hours: "Monday – Friday, 8:00 – 17:00 EAT",
    linkedin: "",
  },
  home: {
    eyebrow: "Human Resource Consulting · East Africa",
    headline: "Right talent, shaping the future of your organisation.",
    intro:
      "We are a one-stop HR partner for employers in Kenya and across East Africa — recruiting the right people, keeping you compliant, and caring for the wellbeing of every employee.",
    heroImage: "30677714",
    heroVideo: "https://videos.pexels.com/video-files/9365158/9365158-hd_1920_1080_25fps.mp4",
    primaryCta: "Book a consultation",
    secondaryCta: "Explore services",
    stats: [
      { value: "13", suffix: "+", label: "Years of HR leadership" },
      { value: "700", suffix: "+", label: "Outsourced staff managed" },
      { value: "10", suffix: "", label: "Specialist HR services" },
      { value: "30", suffix: "+", label: "Organisations served" },
    ],
    manifestoTitle: "People are the strategy.",
    manifesto:
      "Productivity and mental wellness are not opposites. We design HR that lets organisations grow efficiently while employees feel supported, fairly paid and legally protected.",
    manifestoImage: "5466267",
    servicesTitle: "Ten disciplines. One accountable partner.",
    processTitle: "How an engagement works",
    process: [
      { title: "Listen", text: "A diagnostic conversation to understand your people, structure and obligations." },
      { title: "Diagnose", text: "We audit files, payroll, policies and compliance against Kenyan law." },
      { title: "Design", text: "A tailored, cost-friendly plan — from a single hire to a full HR function." },
      { title: "Deliver", text: "Hands-on execution with clear reporting, then ongoing support." },
    ],
    featureImage: "5466240",
    featureTitle: "We're here to unlock it.",
    featureText:
      "Every organisation already holds its greatest asset: its people. We help you hire them well, pay them fairly, keep them protected and help them grow, so your business performs and your teams thrive.",
    bandImage: "9301291",
    bandTitle: "Built in Kenya. Trusted across East Africa.",
    ctaTitle: "Ready to build a stronger workforce?",
    ctaText: "Tell us where you are today. We will show you a practical route to where you want to be.",
  },
  about: {
    headline: "A human-centred HR consultancy, registered in Kenya.",
    intro:
      "JaySur Cognitive Management Ltd is a one-stop shop Human Resource Management consulting company that enhances organisations' efficiency through tailored HR services that maximise employees' productivity while supporting their mental wellness. The company is registered in Kenya under the Companies Act, 2015.",
    image: "9301314",
    vision: "To be the leading Human Resource Consulting partner in East Africa.",
    mission:
      "We support employers by enhancing organisational efficiency and maximising employees' productivity through human resource training, recruitment, management, and tailored services to local and foreign employees.",
    values: [
      { title: "Integrity", text: "We deliver our services with honesty, transparency, equality and consistency, employing ethical processes in a compliant, law-abiding environment." },
      { title: "Professionalism", text: "Our team observes high ethical and professional standards with clients and shareholders, and is committed to excellence in every aspect of our work." },
      { title: "Equality", text: "We promote equal opportunity for everyone and help organisations put equity measures in place to attract talent from marginalised groups." },
      { title: "Responsibility", text: "We are responsible to employers and employees alike, adopting a human-centred approach that also protects employees' mental wellness." },
    ],
  },
  services: {
    headline: "Cost-friendly HR services, delivered with excellence.",
    intro: "From the first job advert to the final payslip — and every permit, policy and audit in between.",
    items: [
      { slug: "recruitment", title: "Recruitment", summary: "Hiring expatriates and locals at every level.", body: "We support organisations that recruit human capital — both expatriates and locals at all levels. From role definition and sourcing to screening, interviews and onboarding, we help you find people who fit your culture and deliver results.", image: "9487241" },
      { slug: "payroll-management", title: "Payroll Management", summary: "Accurate, compliant payroll systems and computation.", body: "We identify your business needs and recommend improvements to payroll services and best practice, install payroll systems, and compute payments, deductions and tax information so your people are paid correctly and on time.", image: "9301295" },
      { slug: "expatriate-management", title: "Expatriate & Immigration", summary: "Work permits, visas and relocation support in Kenya.", body: "We facilitate processing of work permits and visas and related support services — including airport pickup, hotel booking, and any local support needed to access medical care and housing. Our immigration team handles passes, permanent residence, Alien ID, appeals and KRA PIN registration.", image: "30688593" },
      { slug: "benefits-remuneration", title: "Benefits & Remuneration", summary: "Salary surveys and benchmarking that keep you competitive.", body: "We conduct salary and benefits surveys and benchmarking exercises to ensure your packages remain competitive in your industry — helping you attract and retain the right talent.", image: "9301257" },
      { slug: "hr-documentation", title: "HR Documentation & Filing", summary: "Complete employee files, contracts and up-to-date policies.", body: "We review HR documentation and filing systems, set up employee files, and ensure every employee has a job contract and job description, and that all necessary HR policies are in place and current.", image: "5668845" },
      { slug: "training-development", title: "Training & Skills Development", summary: "Capability building across every HR discipline.", body: "We design and deliver training and skills development on all HR aspects of an organisation — for leaders, managers and HR teams alike.", image: "9301256" },
      { slug: "regulatory-compliance", title: "Regulatory Compliance", summary: "Compliance audits against Kenyan employment law.", body: "We conduct compliance audits and support your business to be fully compliant with all relevant regulations, such as the Employment Act, employment policies and the Work Injury Benefits (Workers' Compensation) Act.", image: "9301316" },
      { slug: "performance-management", title: "Performance Management", summary: "Programmes that turn goals into measurable results.", body: "We work with businesses to design and embed effective performance management programmes — clear objectives, fair appraisals and meaningful development conversations.", image: "7446594" },
      { slug: "hr-audits", title: "HR Audits", summary: "A full audit of your HR files and processes.", body: "We perform a full audit of all your Human Resources files and processes, then support you to establish and implement corrective actions.", image: "9301288" },
      { slug: "labour-relations-mediation", title: "Labour Relations & Mediation", summary: "Mediation and conciliation for workplace disputes.", body: "We assist management and employees with any labour-related questions or concerns, and provide mediation and conciliation services to resolve disputes fairly and quickly.", image: "9301291" },
    ],
  },
  team: {
    headline: "Seasoned specialists in HR, law, immigration and tax.",
    intro: "A multidisciplinary bench that has served Kenya's leading employers, UN agencies and regional institutions.",
    members: [
      { name: "Judith Irukan", role: "Lead Consultant", credentials: "MHRM, KCA University · Member, IHRM · PhD candidate", bio: "A performance-driven HR professional with over 13 years of progressive experience in HR strategy, employee and industrial relations, talent acquisition, performance management, and compensation and benefits. As Senior HR Consultant at Q-Sourcing Servtec she managed HR operations for more than 700 outsourced staff serving Kenya Breweries, Henkel, Isuzu, Tata Africa, American Tower, BAT, Rubis and others, and has led HR at Acacia Premier Hotel, Nairobi Safari Club and Muthaiga Golf Club." },
      { name: "Nicholas Okapu Etyang", role: "Associate Consultant & Legal Advisor", credentials: "Advocate of the High Court of Kenya · LLB, MA (UoN)", bio: "An advocate with more than 15 years in policy and legal advisory, specialising in employment law, immigration law, data protection, legal audits, change management and dispute resolution. He has advised the EAC, EALA, national governments and UN agencies including UNFPA, UNESCO, UN Women and UNAIDS." },
      { name: "Susan Ariong", role: "Principal Immigration Consultant", credentials: "BA Social Sciences, CUEA · Member, Women on Board", bio: "Over 10 years managing Kenya immigration services: visas, work permits, special and dependent passes, permanent residence and citizenship, Alien ID, appeals to the Cabinet Secretary, and KRA PIN and tax compliance processing — with seamless engagement with the State Department for Immigration." },
      { name: "CPA Fredrick Tito", role: "Tax & Accounting Consultant", credentials: "CPA-K · Former Advisory Manager, KPMG", bio: "A Certified Public Accountant with more than 15 years in tax planning, financial analysis and accounting policy. Seven years at KPMG supporting tax and statutory audits for listed, private and public entities including FSD Africa and AGRA; today focused on tax advisory, SME filing and smart digital reporting." },
    ],
  },
  clients: {
    headline: "Trusted by growing businesses across Kenya.",
    intro: "From real estate and security to finance, energy and hospitality — organisations rely on JaySur to get their people right.",
  },
  careers: {
    headline: "Jobs in Kenya and East Africa.",
    intro: "Open roles we are recruiting for on behalf of our clients and for JaySur itself. Find a position that fits and apply in a few minutes.",
    image: "9301256",
    jobs: [
      { slug: "hr-officer-nairobi", title: "Human Resource Officer", company: "Client: Real estate developer", location: "Nairobi", type: "Full Time", category: "Human Resources", posted: "2026-11-28", summary: "Run day-to-day HR operations for a growing team of 120 staff.", responsibilities: ["Manage recruitment, onboarding and employee records", "Prepare monthly payroll inputs and statutory returns", "Advise managers on the Employment Act and company policy"], requirements: ["Degree in HR or a related field; CHRP-K", "3+ years in a generalist HR role", "Member of IHRM in good standing"] },
      { slug: "payroll-accountant-nairobi", title: "Payroll Accountant", company: "JaySur Cognitive Management", location: "Nairobi", type: "Full Time", category: "Finance & Accounting", posted: "2026-11-25", summary: "Compute and reconcile payroll for several client organisations.", responsibilities: ["Process payroll, PAYE, NSSF, SHIF and housing levy", "Reconcile payroll to the general ledger", "Respond to employee payslip queries"], requirements: ["CPA-K or equivalent", "2+ years of payroll experience", "Strong command of Excel and a payroll system"] },
      { slug: "immigration-assistant-nairobi", title: "Immigration Assistant", company: "JaySur Cognitive Management", location: "Nairobi", type: "Full Time", category: "Immigration", posted: "2026-11-20", summary: "Support work permit, pass and visa applications for expatriate clients.", responsibilities: ["Prepare and track work permit and pass applications", "Liaise with the Department of Immigration", "Keep accurate client files and renewal calendars"], requirements: ["Diploma or degree in a relevant field", "1+ year in immigration processing", "Excellent attention to detail"] },
      { slug: "sales-executive-mombasa", title: "Sales Executive", company: "Client: Energy company", location: "Mombasa", type: "Full Time", category: "Sales & Marketing", posted: "2026-11-18", summary: "Grow commercial accounts across the coast region.", responsibilities: ["Prospect and win new commercial customers", "Manage a pipeline and meet monthly targets", "Report on market activity and competitors"], requirements: ["Degree in business or marketing", "3+ years in B2B sales", "Valid driving licence"] },
      { slug: "security-supervisor-kisumu", title: "Security Supervisor", company: "Client: Security services firm", location: "Kisumu", type: "Contract", category: "Operations", posted: "2026-11-12", summary: "Lead guard teams across client sites in Kisumu.", responsibilities: ["Schedule and supervise guard shifts", "Conduct site inspections and incident reports", "Train new guards on standard procedures"], requirements: ["Certificate in security management", "5+ years in security, 2 as a supervisor", "Good conduct certificate"] },
      { slug: "hr-intern-nairobi", title: "HR Intern", company: "JaySur Cognitive Management", location: "Nairobi", type: "Internship", category: "Human Resources", posted: "2026-11-10", summary: "A six-month placement across recruitment, payroll and compliance.", responsibilities: ["Screen CVs and schedule interviews", "Update employee files and HR trackers", "Support HR audit fieldwork"], requirements: ["Recent graduate in HR or a related field", "Strong written and spoken English", "Eager to learn"] },
    ],
  },
  faq: {
    headline: "Answers to common HR questions.",
    items: [
      { q: "What does JaySur Cognitive Management do?", a: "JaySur Cognitive Management Ltd is a Kenyan Human Resource consulting company offering recruitment, payroll management, expatriate and immigration services, benefits benchmarking, HR documentation, training, regulatory compliance, performance management, HR audits and labour relations mediation." },
      { q: "Where is JaySur based and which regions do you serve?", a: "We are based in Nairobi, Kenya, and registered under the Companies Act, 2015. We serve employers across Kenya and East Africa, including foreign companies hiring in Kenya." },
      { q: "Can you help foreign employees get a Kenyan work permit?", a: "Yes. Our Principal Immigration Consultant handles new work permit applications, renewals and cancellations, special and dependent passes, visas, permanent residence, Alien ID, and related KRA PIN and tax compliance — plus airport pickup, hotel booking and settling-in support." },
      { q: "Do you outsource payroll for small businesses?", a: "Yes. We set up or improve payroll systems and compute payments, statutory deductions and tax information for organisations of any size, at a cost-friendly rate." },
      { q: "What is an HR audit and why does my company need one?", a: "An HR audit is a complete review of your employee files, contracts, policies and HR processes against the Employment Act and other Kenyan regulations. It reveals legal risks and gaps, and we then help you implement corrective actions." },
      { q: "Do you recruit for senior and executive roles?", a: "Yes. We recruit both local and expatriate talent at all levels, from entry roles to senior management." },
      { q: "How do I start working with JaySur?", a: "Send us a message through the contact page or email us. We begin with a free discovery conversation, then propose a tailored, cost-friendly engagement." },
    ],
  },
  contact: {
    headline: "Let's talk about your people.",
    intro: "Tell us a little about your organisation and what you need. A consultant will reply within one business day.",
    image: "9301248",
  },
};

export type SiteContent = typeof defaultContent;
export type ContentKey = keyof SiteContent;
export const contentKeys = Object.keys(defaultContent) as ContentKey[];
