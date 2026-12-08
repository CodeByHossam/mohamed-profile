// Edit this file to update the page. No component changes needed.
import photo from '../assets/photo.jpeg';

export const profile = {
  name: 'Mohamed Fathy Nasr Mohamed',
  headline: 'Automotive Sales Executive | Customer Relations | Document Control & Admin Support',
  location: 'Abu Dhabi, UAE',
  phone: '+971 56 797 8274',
  email: 'm.fathyeim@gmail.com',
  // Add the real LinkedIn profile URL from the CV (leave empty to hide the button).
  linkedin: '',
  photo,
  summary:
    'Automotive sales professional with 17+ years of experience across the UAE and Egypt, including sales of Mercedes-Benz passenger vehicles at German Auto Service S.A.E. (Mercedes-Benz Egypt). Experienced in customer consultation, quotations, sales documentation, CRM follow-up, and coordination across sales and after-sales teams. Also brings hands-on experience in document control, administrative coordination, and procurement support, with strong accuracy, confidentiality, and organized records management. Proficient in Microsoft Office, SAP, Oracle, Keyloop, and Anzio. Seeking to contribute as a Sales Executive in the UAE automotive market.',
};

export const competencies = [
  { title: 'Automotive Sales & Customer Relations', items: ['Automotive Sales Consultation', 'Customer Needs Assessment', 'Product Presentation & Walkaround', 'Quotation Preparation', 'Negotiation & Deal Closing Support', 'Customer Follow-up & Retention', 'CRM / Customer Records'] },
  { title: 'Sales Operations & Coordination', items: ['Sales Documentation & Reporting', 'Interdepartmental Coordination (Sales / Service / Parts)', 'Delivery & Transaction Follow-up', 'Data Entry and Verification', 'Administrative Coordination'] },
  { title: 'Document Control & Procurement Support', items: ['Document Registration, Tracking & Distribution', 'Electronic & Physical Filing / Archiving', 'Confidential Records Handling', 'Quotation Comparison', 'Local Purchase Orders (LPOs)', 'Supplier Coordination'] },
];

export const experience = [
  {
    role: 'Sales Executive | Administrative Support', company: 'Al Majid Motors Co. LLC', place: 'UAE', dates: '2024 – 2026',
    points: [
      'Support automotive sales through customer consultation, vehicle information, and follow-up on customer requests and transactions.',
      'Prepare quotations, sales-related paperwork, and reports with accurate commercial documentation.',
      'Update customer and business information in company systems to maintain data integrity and reporting quality.',
      'Coordinate with internal departments to support smooth sales and delivery processes.',
    ],
  },
  {
    role: 'Sales Executive', company: 'German Auto Service S.A.E. (Mercedes-Benz Egypt)', place: 'Egypt', dates: '2022 – 2023',
    points: [
      'Handled sales of Mercedes-Benz passenger vehicles, guiding customers through product selection and purchase steps.',
      'Prepared quotations and commercial reports and maintained accurate customer records.',
      'Managed customer and sales documentation with attention to accuracy and confidentiality.',
      'Coordinated with internal departments to support daily sales operations and customer service.',
    ],
  },
  {
    role: 'Sales Representative', company: 'Egyptian International Motors (EIM)', place: 'Egypt', dates: '2008 – 2022',
    points: [
      'Built long-term customer relationships over a 14-year tenure, supporting repeat business through consistent follow-up.',
      'Maintained customer records and sales documentation in computerized business systems.',
      'Prepared reports and business documents to support sales and operational activities.',
      'Coordinated across departments to support daily operational and administrative needs.',
    ],
  },
  {
    role: 'Document Controller', company: 'West Beach Company', place: 'UAE', dates: '2023 – 2024',
    points: [
      'Managed company documents and records, ensuring accurate registration, organization, and distribution.',
      'Maintained document tracking records and updated documentation logs to support effective follow-up.',
      'Organized electronic and physical filing systems to keep documents easily accessible.',
      'Coordinated with relevant departments on document requirements and safeguarded record confidentiality.',
    ],
  },
];

export const technicalSkills = [
  { title: 'Microsoft Office', items: ['Excel', 'Word', 'PowerPoint', 'Outlook', 'Access'] },
  { title: 'Automotive & Business Systems', items: ['SAP', 'Oracle', 'Keyloop', 'Anzio'] },
];

export const education = {
  degree: "Bachelor's Degree in Commerce",
  school: 'Mansoura University, Egypt',
  details: 'Graduated 2014 · Grade: Good',
};

export const certifications = ['Certified Parts Recognition Program', 'Expert Parts Recognition Program', 'Master Parts Recognition Program'];

export const languages = [
  { name: 'Arabic', level: 'Native' },
  { name: 'English', level: 'Fluent' },
];

export const personalSkills = ['Customer relationship building', 'Communication and negotiation support', 'Attention to detail and accuracy', 'Organization and time management', 'Problem-solving', 'Ability to work under pressure'];
