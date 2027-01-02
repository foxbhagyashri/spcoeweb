export interface ProgramItem {
  id: string;
  level: "UG" | "PG";
  degree: string;
  name: string;
  shortName: string;
  intake: string;
  duration: string;
  semesters: string;
  description: string;
  highlights: string[];
}

export interface NoticeItem {
  id: string;
  date: string;
  category: "Admissions" | "Examinations" | "T&P" | "General";
  title: string;
  summary: string;
  isNew?: boolean;
}

export interface FacilityItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  metric: string;
}

export interface NavSubItem {
  label: string;
  href: string;
  children?: { label: string; href: string }[];
}

export interface NavMenuItem {
  label: string;
  href: string;
  items?: NavSubItem[];
}

export interface InfoPageData {
  slug: string;
  category: string;
  title: string;
  subtitle: string;
  summary: string;
  highlights: string[];
  details: string[];
}

export const COLLEGE_INFO = {
  trustName: "Shree Gajanan Maharaj Shikshan Prasarak Mandal's",
  name: "Sharadchandra Pawar College of Engineering",
  shortName: "SPCOE",
  locationTag: "Dumbarwadi (Otur), Tal. Junnar, Dist. Pune",
  tagline: "Building Engineers, Creating Opportunities, Shaping the Future.",
  dteCode: "06322",
  instituteCode: "4068",
  naacGrade: "NAAC 'A' Grade",
  affiliation: "Savitribai Phule Pune University (SPPU)",
  approval: "AICTE, New Delhi & DTE, Maharashtra",
  phone: "+91 94033 45000",
  rawPhone: "9403345000",
  email: "principalspcoe09@gmail.com",
  campusAddress:
    "At: Dumbarwadi (Otur), Post: Khamundi, Taluka: Junnar, District: Pune, Maharashtra, India – 412409",
  corporateOffice:
    "S. No. 29, Plot No. 35, Vrundavan Apartment, Chaitanya Nagar, Dhankawadi, Pune – 411043",
  principal: {
    name: "Dr. Govind U. Kharat",
    qualification: "Ph.D. (Power Electronics), M.E. (Power Systems)",
    designation: "Principal, SPCOE Otur",
    message:
      "At Sharadchandra Pawar College of Engineering, we are committed to nurturing technically competent, ethically grounded engineers ready to solve real-world industrial and societal challenges. Backed by NAAC 'A' Grade accreditation and Savitribai Phule Pune University affiliation, our faculty blend rigorous academics with hands-on laboratory research, industry partnerships, and holistic student development.",
  },
  tpCoordinator: "Prof. R. Bansode",
};

export const NAV_MENUS: NavMenuItem[] = [
  { label: "Home", href: "/" },
  {
    label: "About Us",
    href: "/#about",
    items: [
      { label: "About Trust", href: "/info/about-trust" },
      { label: "About Institute", href: "/info/about-institute" },
      { label: "Principal Message", href: "/info/principal-message" },
      { label: "Vision & Mission", href: "/info/vision-mission" },
      {
        label: "Mandatory Disclosure",
        href: "/info/mandatory-disclosure",
        children: [
          {
            label: "AICTE Approval Letter",
            href: "/info/aicte-approval-letter",
          },
          { label: "DTE Approval Letter", href: "/info/dte-approval-letter" },
          {
            label: "University Affiliation Letter",
            href: "/info/university-affiliation-letter",
          },
        ],
      },
    ],
  },
  {
    label: "Governance",
    href: "/info/governing-body",
    items: [
      { label: "Founder", href: "/info/founder" },
      { label: "President Desk", href: "/info/president-desk" },
      { label: "Secretary Desk", href: "/info/secretary-desk" },
      { label: "Governing Body", href: "/info/governing-body" },
      {
        label: "Statutory Committees",
        href: "/info/statutory-committees",
        children: [
          { label: "Anti-Ragging Committee", href: "/info/anti-ragging" },
          {
            label: "Grievance Redressal Cell",
            href: "/info/grievance-redressal",
          },
          {
            label: "Institution Industry Cell",
            href: "/info/institution-industry-cell",
          },
          {
            label: "Internal Complaint Committee",
            href: "/info/internal-complaint-committee",
          },
        ],
      },
    ],
  },
  {
    label: "Academics",
    href: "/#programs",
    items: [
      { label: "Academic Departments", href: "/info/academic-departments" },
      {
        label: "Academic Calendar",
        href: "http://collegecirculars.unipune.ac.in/sites/documents/Academic%20Calender/Forms/AllItems.aspx",
      },
      // { label: "Academic Practices", href: "/info/academic-practices" },
      { label: "Examination Section", href: "/info/examination-section" },
      { label: "Library", href: "/info/library" },
      // { label: "NIRF", href: "/info/nirf" },
    ],
  },
  {
    label: "Programs",
    href: "/#programs",
    items: [
      { label: "Undergraduate Programs", href: "/info/undergraduate-programs" },
      // { label: "B.Des Programs", href: "/info/bdes-programs" },
      { label: "Postgraduate Programs", href: "/info/post-graduate-programs" },
    ],
  },
  {
    label: "Admissions",
    href: "/#enquiry",
    items: [
      { label: "Admissions", href: "/info/admissions" },
      { label: "Scholarships", href: "/info/scholarships" },
      { label: "Fee Structure", href: "/info/fee-structure" },
      { label: "Institute Level / ACAP", href: "/info/institute-level-acap" },
      // { label: "NRI Students", href: "/info/nri-students" },
    ],
  },
  {
    label: "Campus Life",
    href: "/#campus",
    items: [
      { label: "Student Clubs", href: "/info/student-clubs" },
      { label: "Events @ SPCOE", href: "/info/events-at-spcoe" },
      { label: "Sports", href: "/info/sports" },
      // { label: "NSS", href: "/info/nss" },
      {
        label: "Online Grievance Redressal System",
        href: "/info/online-grievance-redressal",
      },
      { label: "AICTE", href: "/info/aicte-feedback" },
      // { label: "Important Links", href: "/info/important-links" },
    ],
  },
  {
    label: "Training & Placement",
    href: "/info/training-and-placement",
  },
  {
    label: "ERP Login",
    href: "https://portal.vmedulife.com/public/auth/#/login/spcoe-otur",

  },
  {
    label: "More",
    href: "/info/contact-us",
    items: [
      // { label: "Off Campus", href: "/info/off-campus" },
      { label: "IQAC", href: "/info/iqac" },
      // { label: "NBA", href: "/info/nba" },
      // { label: "Blogs", href: "/info/blogs" },
      { label: "Careers", href: "/info/careers" },
      { label: "Hostel", href: "/info/hostel" },
      // { label: "Alumni", href: "/info/alumni" },
      // { label: "AI Integration Guidelines", href: "/info/ai-integration-guidelines" },
      { label: "Contact Us", href: "/#enquiry" },
    ],
  },
];

export const TICKER_UPDATES = [
  "Admissions Open for Academic Year 2027–28 (B.E., M.E. & MCA) • DTE CAP Code: 06322",
  "Accredited with NAAC 'A' Grade • Affiliated to Savitribai Phule Pune University (SPPU)",
  "B.E. in Computer Engineering, AI & ML, E&TC, and Mechanical Engineering, MCA",
  "Training & Placement Cell: Aptitude, Soft Skills & Technical Grooming Drives Active",
  "Separate Boys & Girls Hostels (200+ Capacity) with High-Speed Wi-Fi",
];

export const KEY_METRICS = [
  { label: "NAAC Accreditation", value: "Grade 'A'", sub: "Quality Assured" },
  { label: "DTE CAP Code", value: "06322", sub: "AICTE & SPPU Approved" },
  { label: "Degree Programs", value: "7 Courses", sub: "B.E., M.E. & MCA" },
  { label: "Hostel Capacity", value: "200+", sub: "Boys & Girls Campus" },
];

export const VISION_MISSION = {
  vision:
    "To equip students with the latest engineering skills and knowledge to successfully meet the challenges posed by globalization, and to emerge as an admired academic institution delivering technically competent engineers.",
  mission: [
    "Strive continuously to achieve academic excellence in science, engineering, and technology through dedication to duty, innovation in teaching, and faith in human values.",
    "Enable students to develop into outstanding professionals with high ethical standards to face upcoming global and industrial challenges.",
    "Fulfill societal expectations by empowering students to act as resourceful citizens aware of their responsibility to make the world a better place.",
  ],
};

export const PROGRAMS: ProgramItem[] = [
  {
    id: "comp-eng",
    level: "UG",
    degree: "B.E.",
    name: "Computer Engineering",
    shortName: "Computer",
    intake: "60 Seats",
    duration: "4 Years",
    semesters: "8 Semesters",
    description:
      "Master programming, algorithms, full-stack software development, cloud computing, database systems, and cybersecurity aligned with SPPU curriculum.",
    highlights: [
      "Modern programming & project labs",
      "Coding clubs & hackathon mentorship",
      "Industry certification workshops",
    ],
  },
  {
    id: "aiml",
    level: "UG",
    degree: "B.E.",
    name: "Artificial Intelligence & Machine Learning",
    shortName: "AI & ML",
    intake: "60 Seats",
    duration: "4 Years",
    semesters: "8 Semesters",
    description:
      "Equips students with deep learning, neural networks, data science, natural language processing, and intelligent automation skills.",
    highlights: [
      "Dedicated AI & Data Analytics computing setup",
      "Applied ML capstone projects",
      "Python, TensorFlow & PyTorch training",
    ],
  },
  {
    id: "entc",
    level: "UG",
    degree: "B.E.",
    name: "Electronics & Telecommunication Engineering",
    shortName: "E&TC",
    intake: "60 Seats",
    duration: "4 Years",
    semesters: "8 Semesters",
    description:
      "Covers VLSI design, embedded systems, IoT, wireless communication, and signal processing for core electronics & IT careers.",
    highlights: [
      "VLSI & Embedded Systems laboratory",
      "IoT & Microcontroller prototyping",
      "Industry-institute interaction cell projects",
    ],
  },
  {
    id: "mech",
    level: "UG",
    degree: "B.E.",
    name: "Mechanical Engineering",
    shortName: "Mechanical",
    intake: "60 Seats",
    duration: "4 Years",
    semesters: "8 Semesters",
    description:
      "Builds strong foundations in CAD/CAM, thermal engineering, robotics, manufacturing processes, and industrial automation.",
    highlights: [
      "Dedicated mechanical workshops & CAD lab",
      "Industrial visits & core plant training",
      "Design & fabrication project support",
    ],
  },
  {
    id: "me-comp",
    level: "PG",
    degree: "M.E.",
    name: "M.E. in Computer Engineering",
    shortName: "M.E. Computer",
    intake: "24 Seats",
    duration: "2 Years",
    semesters: "4 Semesters",
    description:
      "Advanced postgraduate research and specialization in distributed computing, data mining, and next-generation software architectures.",
    highlights: [
      "Research-oriented dissertation",
      "Faculty-guided publications",
      "Digital library & IEEE/Springer access",
    ],
  },
  {
    id: "me-vlsi",
    level: "PG",
    degree: "M.E.",
    name: "M.E. in VLSI & Embedded Systems",
    shortName: "M.E. VLSI",
    intake: "24 Seats",
    duration: "2 Years",
    semesters: "4 Semesters",
    description:
      "Specialized postgraduate program in SoC design, FPGA prototyping, low-power VLSI, and real-time embedded architectures.",
    highlights: [
      "Specialized EDA & hardware simulation tools",
      "Core semiconductor & R&D readiness",
      "Sponsored technical research",
    ],
  },
  {
    id: "mca",
    level: "PG",
    degree: "MCA",
    name: "Master of Computer Applications",
    shortName: "MCA",
    intake: "60 Seats",
    duration: "2 Years",
    semesters: "4 Semesters",
    description:
      "Industry-focused postgraduate program preparing graduates for software development, enterprise IT, and cloud architecture roles.",
    highlights: [
      "Full-stack & enterprise application focus",
      "6-month industry internship track",
      "Dedicated placement grooming",
    ],
  },
];

export const ACCREDITATIONS = [
  { title: "NAAC", subtitle: "Grade 'A' Accredited" },
  { title: "AICTE", subtitle: "Approved, New Delhi" },
  { title: "SPPU", subtitle: "Savitribai Phule Pune University" },
  { title: "DTE Maharashtra", subtitle: "CAP Code: 06322" },
  { title: "IQAC", subtitle: "Quality Assurance Cell" },
];

export const TESTIMONIALS = [
  {
    initials: "AP",
    quote:
      "The faculty in Computer Engineering guided us through real-world projects and hackathons, helping me build strong problem-solving confidence.",
    name: "Aarav Patil",
    role: "B.E. Computer Engineering",
  },
  {
    initials: "SD",
    quote:
      "Structured aptitude sessions, mock interviews, and support from the Training & Placement Cell helped me transition smoothly into the IT industry.",
    name: "Sneha Deshmukh",
    role: "E&TC Alumni • Placed in Software Services",
  },
  {
    initials: "RK",
    quote:
      "Living in the Otur campus hostel gave me a safe, disciplined environment with high-speed Wi-Fi and 24/7 access to study resources.",
    name: "Rohan Kulkarni",
    role: "MCA Student • SPCOE Otur",
  },
];

export const CAMPUS_MOSAIC = [
  {
    title: "Hostel & Green Campus",
    subtitle: "200+ Capacity Boys & Girls Hostels",
    span: "col-span-2 row-span-2",
    gradient: "from-[#083D6F] to-[#178BAA]",
    image: "/images/campus/campus-01.jpg",
  },
  {
    title: "Modern Engineering Labs",
    subtitle: "AI, VLSI, CAD & Computing",
    span: "",
    gradient: "from-[#00B1D5] to-[#083D6F]",
    image: "/images/campus/campus-02.jpg",
  },
  {
    title: "Sports & Gymkhana",
    subtitle: "Indoor & Outdoor Grounds",
    span: "",
    gradient: "from-[#178BAA] to-[#05294C]",
    image: "/images/campus/campus-03.jpg",
  },
  {
    title: "Central Library",
    subtitle: "Print & Digital Journals",
    span: "",
    gradient: "from-[#083D6F] to-[#0D92FF]",
    image: "/images/campus/campus-04.jpg",
  },
  {
    title: "Campus & Community Drives",
    subtitle: "Blood Donation & Social Initiatives",
    span: "",
    gradient: "from-[#FF7A0D] to-[#083D6F]",
    image: "/images/campus/campus-05.jpg",
  },
  {
    title: "Clubs, NSS & IIIC Chapters",
    subtitle: "Student Innovation & Community Outreach",
    span: "col-span-2",
    gradient: "from-[#05294C] to-[#083D6F]",
    image: "/images/campus/campus-06.jpg",
  },
];

export const NOTICES: NoticeItem[] = [
  {
    id: "n1",
    date: "21 Dec 2026",
    category: "Admissions",
    title: "B.E. / M.E. / MCA Admission Enquiry & CAP Counseling 2027–28",
    summary:
      "Prospective candidates can use DTE Code 06322 for Maharashtra State CET Cell CAP rounds or contact the Admission Cell at +91 94033 45000.",
    isNew: true,
  },
  {
    id: "n2",
    date: "14 Dec 2026",
    category: "T&P",
    title: "Pre-Placement Aptitude & Soft-Skills Training Schedule",
    summary:
      "Mandatory technical aptitude, group discussion, and mock interview sessions coordinated by the Training & Placement Cell (Prof. R. Bansode).",
    isNew: true,
  },
  {
    id: "n3",
    date: "02 Dec 2026",
    category: "Examinations",
    title: "SPPU End-Semester Examination Timetable & Hall Ticket Instructions",
    summary:
      "Students of FE, SE, TE, BE, and PG programs are advised to verify their exam forms and collect hall tickets from the Exam Section.",
  },
  {
    id: "n4",
    date: "24 Nov 2026",
    category: "General",
    title: "NSS Winter Camp & Industry-Institute Interaction Workshop",
    summary:
      "Registrations open for the upcoming NSS community outreach camp and IIIC technical seminar series at the Seminar Hall.",
  },
];

export const UPCOMING_EVENTS = [
  {
    day: "28",
    month: "DEC",
    title: "National Level Tech Symposium & Project Expo",
    venue: "SPCOE Main Auditorium & Seminar Hall",
    tag: "Technical",
  },
  {
    day: "12",
    month: "JAN",
    title: "Campus Recruitment Readiness Bootcamp",
    venue: "Training & Placement Cell",
    tag: "Placements",
  },
  {
    day: "24",
    month: "JAN",
    title: "Industry-Institute Interaction Conclave (IIIC)",
    venue: "Conference Hall, Admin Block",
    tag: "Industry",
  },
];

export const FAQS = [
  {
    question: "Which programs does SPCOE offer?",
    answer:
      "SPCOE offers B.E. in Computer Engineering, AI & Machine Learning, Electronics & Telecommunication (E&TC), and Mechanical Engineering; M.E. in Computer Engineering and VLSI & Embedded Systems; and Postgraduate MCA.",
  },
  {
    question: "What is the DTE CAP code for SPCOE?",
    answer:
      "The official DTE CAP code for Sharadchandra Pawar College of Engineering is 06322 (Institutional Code: 4068). Use 06322 when filling out the Maharashtra State CET Cell CAP option form.",
  },
  {
    question: "Is hostel accommodation available on campus?",
    answer:
      "Yes. Separate, secure on-campus hostels for boys and girls are available with a combined capacity of 200+ students, featuring furnished rooms, maintenance, and hot water supply.",
  },
  {
    question: "Is the college approved and accredited?",
    answer:
      "Yes. SPCOE is accredited with NAAC Grade 'A', approved by AICTE New Delhi and DTE Maharashtra, and permanently affiliated to Savitribai Phule Pune University (SPPU).",
  },
  {
    question: "How can I apply for admission or request counseling?",
    answer:
      "You can submit the Admission Enquiry form at the bottom of this page or call our Admission Helpline at +91 94033 45000 for CAP counseling, Institute Level / ACAP seats, and fee structure details.",
  },
];

export const PLACEMENT_PILLARS = [
  {
    title: "Early Aptitude Grooming",
    detail:
      "Structured quantitative, logical reasoning, and verbal ability training starting from the second year.",
  },
  {
    title: "Technical & Coding Bootcamps",
    detail:
      "Department-specific hands-on workshops in DSA, Python, AI/ML, CAD, and Embedded Systems.",
  },
  {
    title: "GD & Mock Interviews",
    detail:
      "Resume building, group discussion practice, and HR + technical mock panels with industry mentors.",
  },
  {
    title: "Industry-Institute Interaction",
    detail:
      "Active IIIC partnerships facilitating internships, industrial visits, and live sponsored projects.",
  },
];

export const RECRUITERS = [
  "Capgemini",
  "Wipro",
  "HP",
  "TCS",
  "Infosys",
  "Tech Mahindra",
  "Cognizant",
  "Accenture",
  "KPIT Technologies",
  "Persistent Systems",
];

export const STATUTORY_CELLS = [
  "IQAC & NAAC Cell",
  "Anti-Ragging Committee",
  "Grievance Redressal Cell",
  "Internal Complaint Committee",
  "Women Empowerment Cell",
  "SC / ST & OBC Cell",
  "Institution Industry Cell (IIIC)",
  "National Service Scheme (NSS)",
];

export const INFO_PAGES: InfoPageData[] = [
  {
    slug: "about-trust",
    category: "About Us",
    title: "About the Trust (SGMSPM)",
    subtitle: "Shree Gajanan Maharaj Shikshan Prasarak Mandal",
    summary:
      "Established with a vision to bring quality technical and higher education to rural and semi-urban Maharashtra, SGMSPM manages Sharadchandra Pawar College of Engineering at Dumbarwadi (Otur), Pune.",
    highlights: [
      "Committed to accessible, value-based engineering education since 2009",
      "Campus at Dumbarwadi (Otur), Tal. Junnar & Corporate Office in Pune",
      "Focused on student welfare, scholarships, and rural-to-global talent empowerment",
    ],
    details: [
      "Shree Gajanan Maharaj Shikshan Prasarak Mandal (SGMSPM) was founded to bridge the educational divide by creating modern technical institutions equipped with laboratories, residential hostels, and experienced faculty.",
      "Under the Mandal's leadership, SPCOE has achieved NAAC 'A' Grade accreditation and strong academic ties with Savitribai Phule Pune University (SPPU).",
    ],
  },
  {
    slug: "about-institute",
    category: "About Us",
    title: "About Institute",
    subtitle: "Sharadchandra Pawar College of Engineering (SPCOE), Otur",
    summary:
      "Founded in 2009, SPCOE is an AICTE-approved, NAAC 'A' Grade engineering college affiliated to Savitribai Phule Pune University (SPPU).",
    highlights: [
      "DTE CAP Code: 06322 | Institute Code: 4068",
      "UG (B.E.) & PG (M.E./MCA) engineering programs",
      "Green campus in Junnar Taluka, Pune District with 200+ hostel seats",
    ],
    details: [
      "Located at Dumbarwadi (Otur), Taluka Junnar, District Pune, SPCOE provides a serene and focused academic environment backed by modern IT infrastructure, departmental laboratories, and an active Training & Placement Cell.",
    ],
  },
  {
    slug: "principal-message",
    category: "About Us",
    title: "Principal's Message",
    subtitle: `${COLLEGE_INFO.principal.name} • ${COLLEGE_INFO.principal.qualification}`,
    summary: COLLEGE_INFO.principal.message,
    highlights: [
      "Ph.D. in Power Electronics, M.E. in Power Systems",
      "Championing outcome-based education & industry readiness",
      "Focus on ethical engineering, research, and student mentorship",
    ],
    details: [
      "Our goal at SPCOE is to transform curious learners into confident engineers and leaders who uphold technical excellence and social responsibility.",
    ],
  },
  {
    slug: "vision-mission",
    category: "About Us",
    title: "Vision & Mission",
    subtitle: "Guiding Philosophy of SPCOE",
    summary: VISION_MISSION.vision,
    highlights: VISION_MISSION.mission,
    details: [
      "Every academic initiative, laboratory upgrade, and co-curricular cell at SPCOE aligns with our commitment to academic excellence, ethical standards, and societal impact.",
    ],
  },
  {
    slug: "mandatory-disclosure",
    category: "About Us • Mandatory Disclosure",
    title: "Mandatory Disclosure",
    subtitle: "Statutory Approvals & Institutional Transparency",
    summary:
      "Official approvals, university affiliation records, and institutional disclosures maintained in compliance with AICTE, DTE Maharashtra, and SPPU norms.",
    highlights: [
      "AICTE Extension of Approval (EoA) Letters",
      "DTE Maharashtra & CET Cell CAP Code 06322 Records",
      "Savitribai Phule Pune University (SPPU) Affiliation Letters",
    ],
    details: [
      "All mandatory disclosure documents are available for inspection by students, parents, and regulatory bodies through the Principal's Office and IQAC.",
    ],
  },
  {
    slug: "aicte-approval-letter",
    category: "Mandatory Disclosure",
    title: "AICTE Approval Letter",
    subtitle: "All India Council for Technical Education, New Delhi",
    summary:
      "SPCOE programs in Engineering & Technology and MCA hold valid AICTE Extension of Approval (EoA) for sanctioned intake.",
    highlights: [
      "Sanctioned UG Intake: Computer (60), AI & ML (60), E&TC (60), Mechanical (60)",
      "Sanctioned PG Programs: M.E. Computer, M.E. VLSI & Embedded Systems, MCA",
      "Compliant with AICTE faculty, lab, and infrastructure norms",
    ],
    details: [
      "Copies of year-wise AICTE Extension of Approval letters are maintained in the Administrative Office and available on request via principalspcoe09@gmail.com.",
    ],
  },
  {
    slug: "dte-approval-letter",
    category: "Mandatory Disclosure",
    title: "DTE Approval Letter",
    subtitle: "Directorate of Technical Education, Maharashtra State",
    summary:
      "Approved by DTE Maharashtra and listed under Maharashtra State CET Cell Centralized Admission Process (CAP) with Code 06322.",
    highlights: [
      "Official DTE CAP Code: 06322",
      "Institute Code: 4068",
      "Participating in MHT-CET, JEE Main, GATE, and MAH-MCA-CET CAP rounds",
    ],
    details: [
      "DTE Maharashtra recognition ensures full eligibility for state government scholarships (EBC, OBC, SC/ST/NT/VJNT, Minority) and CAP admissions.",
    ],
  },
  {
    slug: "university-affiliation-letter",
    category: "Mandatory Disclosure",
    title: "University Affiliation Letter",
    subtitle: "Savitribai Phule Pune University (SPPU)",
    summary:
      "All undergraduate and postgraduate degree programs at SPCOE are affiliated to Savitribai Phule Pune University (SPPU), Pune.",
    highlights: [
      "Follows SPPU prescribed credit-based syllabus & examination system",
      "SPPU approved faculty & academic board compliance",
      "Degrees awarded directly by Savitribai Phule Pune University",
    ],
    details: [
      "SPPU affiliation letters and academic continuation records are archived in the Examination & Administrative Section.",
    ],
  },
  {
    slug: "founder",
    category: "Governance",
    title: "Founder's Vision",
    subtitle: "Shree Gajanan Maharaj Shikshan Prasarak Mandal",
    summary:
      "Established by visionary educationalists dedicated to expanding higher technical education opportunities in Junnar Taluka and Pune District.",
    highlights: [
      "Founded SGMSPM to empower rural and urban youth alike",
      "Built a self-contained residential technical campus at Otur",
      "Strong emphasis on discipline, merit, and community service",
    ],
    details: [
      "The Founder's enduring belief that quality engineering education should be accessible regardless of geography continues to guide SPCOE since 2009.",
    ],
  },
  {
    slug: "president-desk",
    category: "Governance",
    title: "President Desk",
    subtitle: "Hon. Shri. Vishal Vilasrao Tambe • President, SGMSPM",
    summary:
      "It is indeed my privilege to welcome you to pursue your education with us. I believe that transformation of India from a developing nation to a developed nation can only be knowledge driven.",
    highlights: [
      "Leadership · Vision · Commitment",
      "Multi-faculty institutes from Pre-Primary to Post-Graduate",
      "22+ years of academic and professional excellence",
    ],
    details: [
      "Hon. Shri. Vishal Vilasrao Tambe — President, SGMSPM; Ex. Chairman, Standing Committee, PMC; Corporator, Pune Municipal Corporation.",
    ],
  },
  {
    slug: "secretary-desk",
    category: "Governance",
    title: "Secretary's Desk",
    subtitle: "Message from the Hon. Secretary, SGMSPM",
    summary:
      "Ensuring transparent administration, student-centric governance, and continuous quality improvement across all departments.",
    highlights: [
      "Streamlined academic operations & digital campus governance",
      "Dedicated hostel, transport, and scholarship facilitation",
      "Active engagement with alumni and industry partners",
    ],
    details: [
      "The Secretary's office oversees institutional growth, regulatory compliance, and campus infrastructure expansion at Otur and Pune.",
    ],
  },
  {
    slug: "governing-body",
    category: "Governance",
    title: "Governing Body",
    subtitle: "Institutional Governance & Academic Leadership",
    summary:
      "Constituted as per AICTE and SPPU norms, the Governing Body comprises trust trustees, academic experts, industry nominees, and the Principal.",
    highlights: [
      "Reviews strategic academic plans & budget allocations",
      "Monitors NAAC & IQAC quality benchmarks",
      "Approves faculty development & infrastructure upgrades",
    ],
    details: [
      "Regular Governing Body meetings ensure accountability, academic rigor, and alignment with evolving engineering industry standards.",
    ],
  },
  {
    slug: "statutory-committees",
    category: "Governance",
    title: "Statutory Committees",
    subtitle: "Compliance, Safety & Student Welfare Cells",
    summary:
      "SPCOE maintains active statutory committees to ensure a safe, inclusive, and industry-connected campus.",
    highlights: [
      "Anti-Ragging Committee & Squad",
      "Grievance Redressal Cell",
      "Institution Industry Cell (IIIC)",
      "Internal Complaint Committee (ICC)",
    ],
    details: [
      "All committees operate transparently with faculty, student, and external member representation in accordance with AICTE/UGC/SPPU regulations.",
    ],
  },
  {
    slug: "anti-ragging",
    category: "Statutory Committees",
    title: "Anti-Ragging Committee",
    subtitle: "Zero-Tolerance Campus Policy",
    summary:
      "SPCOE enforces a strict zero-tolerance policy against ragging in accordance with UGC and AICTE regulations.",
    highlights: [
      "24/7 Anti-Ragging Squad monitoring campus & hostels",
      "Mandatory student & parent anti-ragging undertakings",
      "Immediate helpline access via Principal's Office (+91 94033 45000)",
    ],
    details: [
      "Freshers are welcomed through structured orientation and mentorship programs to build a respectful, supportive campus community.",
    ],
  },
  {
    slug: "grievance-redressal",
    category: "Statutory Committees",
    title: "Grievance Redressal Cell",
    subtitle: "Fair & Timely Resolution Mechanism",
    summary:
      "Provides students and staff a confidential, structured channel to voice academic, administrative, or facility concerns.",
    highlights: [
      "Online & offline grievance submission options",
      "Time-bound review by senior faculty committee",
      "Transparent follow-up and resolution tracking",
    ],
    details: [
      "Students can submit grievances online or directly at the Grievance Cell box in the Administrative Block.",
    ],
  },
  {
    slug: "institution-industry-cell",
    category: "Statutory Committees",
    title: "Institution Industry Cell (IIIC)",
    subtitle: "Bridging Campus Learning & Industry Practice",
    summary:
      "Facilitates MoUs, industrial visits, guest lectures, internships, and sponsored student projects with regional and national enterprises.",
    highlights: [
      "Hands-on workshops & expert industry sessions",
      "Internship & live project placement support",
      "Curriculum enrichment beyond university syllabus",
    ],
    details: [
      "Working alongside the Training & Placement Cell, IIIC ensures students graduate with practical exposure to modern industrial workflows.",
    ],
  },
  {
    slug: "internal-complaint-committee",
    category: "Statutory Committees",
    title: "Internal Complaint Committee (ICC)",
    subtitle: "Safe & Respectful Workplace & Campus",
    summary:
      "Constituted under the POSH Act and AICTE guidelines to ensure a safe, dignified environment for women students and staff.",
    highlights: [
      "Confidential inquiry & counseling support",
      "Gender sensitization workshops & awareness drives",
      "Women Empowerment Cell coordination",
    ],
    details: [
      "The ICC meets periodically to review campus safety measures and promote an inclusive culture.",
    ],
  },
  {
    slug: "academic-calendar",
    category: "Academics",
    title: "Academic Calendar",
    subtitle: "Term Schedules, Examinations & Events",
    summary:
      "Follows Savitribai Phule Pune University (SPPU) term dates, internal assessment windows, and co-curricular schedules.",
    highlights: [
      "Odd & Even Semester commencement & conclusion dates",
      "In-Sem, End-Sem & Practical Examination schedules",
      "Technical symposiums, NSS camps, and sports weeks",
    ],
    details: [
      "Department-specific academic calendars are distributed at the start of every semester and displayed on notice boards.",
    ],
  },
  {
    slug: "academic-practices",
    category: "Academics",
    title: "Academic Practices",
    subtitle: "Outcome-Based Teaching & Learning",
    summary:
      "Combines SPPU curriculum delivery with mentorship, continuous assessment, lab experimentation, and project-based learning.",
    highlights: [
      "Faculty-student mentor-mentee system",
      "ICT-enabled smart classrooms & digital resources",
      "Remedial coaching & honors/certification support",
    ],
    details: [
      "Regular academic audits by IQAC ensure consistent teaching quality and student progression.",
    ],
  },
  {
    slug: "examination-section",
    category: "Academics",
    title: "Examination Section",
    subtitle: "SPPU Exam Coordination & Results",
    summary:
      "Handles university exam form verification, hall tickets, internal assessment marks, practical/oral schedules, and result records.",
    highlights: [
      "Dedicated Exam Coordinator & transparent notices",
      "Smooth conduct of SPPU Online/Offline In-Sem & End-Sem exams",
      "Support for revaluation, photocopies & transcripts",
    ],
    details: [
      "Students are advised to track exam form deadlines through the Notice Board and Examination Section.",
    ],
  },
  {
    slug: "library",
    category: "Academics",
    title: "Central Library & Digital Hub",
    subtitle: "Knowledge Resource Center",
    summary:
      "Enriched with textbooks, reference volumes, national & international journals, video lectures, and a spacious reading hall.",
    highlights: [
      "Print & e-journal access for UG and PG research",
      "Spacious quiet reading hall with extended hours during exams",
      "Book bank & digital repository support",
    ],
    details: [
      "The Central Library serves as the intellectual heart of SPCOE, supporting both coursework and M.E./B.E. research.",
    ],
  },
  {
    slug: "nirf",
    category: "Academics",
    title: "NIRF",
    subtitle: "National Institutional Ranking Framework",
    summary:
      "Institutional data, academic metrics, graduation outcomes, and outreach disclosures aligned with NIRF benchmarks.",
    highlights: [
      "Focus on Teaching, Learning & Resources (TLR)",
      "Graduate outcomes & placement tracking",
      "Outreach, inclusivity & peer perception initiatives",
    ],
    details: [
      "IQAC compiles annual institutional metrics in accordance with Ministry of Education / NIRF reporting standards.",
    ],
  },
  {
    slug: "bdes-programs",
    category: "Programs",
    title: "B.Des Programs",
    subtitle: "Design & Interdisciplinary Engineering Initiatives",
    summary:
      "Information on design-thinking, UI/UX, and CAD/product design modules offered alongside SPCOE's engineering curriculum.",
    highlights: [
      "Design thinking & rapid prototyping workshops",
      "CAD/CAM & human-centered engineering projects",
      "Interdisciplinary studio collaborations",
    ],
    details: [
      "For current sanctioned degree offerings and B.Des admission updates, please contact the SPCOE Admission Cell at +91 94033 45000.",
    ],
  },
  {
    slug: "post-graduate-programs",
    category: "Programs",
    title: "Post Graduate Programs",
    subtitle: "M.E. & MCA Specializations",
    summary:
      "SPCOE offers M.E. in Computer Engineering, M.E. in VLSI & Embedded Systems, and Master of Computer Applications (MCA).",
    highlights: [
      "2-year SPPU affiliated postgraduate degrees",
      "Research-oriented M.E. dissertations & publications",
      "Industry-ready MCA full-stack & cloud curriculum",
    ],
    details: [
      "Admissions are conducted via GATE / MAH-MCA-CET CAP rounds under DTE Code 06322.",
    ],
  },
  {
    slug: "admissions",
    category: "Admissions",
    title: "Admissions 2027–28",
    subtitle: "B.E., M.E. & MCA Admission Process",
    summary:
      "Admissions are conducted through Maharashtra State CET Cell Centralized Admission Process (CAP) under DTE Code 06322, as well as Institute Level / ACAP seats.",
    highlights: [
      "DTE CAP Code: 06322 | Institute Code: 4068",
      "Eligibility: 10+2 PCM with MHT-CET / JEE Main (for First Year B.E.)",
      "Direct Second Year (DSE) for Diploma holders & PG via GATE / CET",
    ],
    details: [
      "Visit our Admission Cell at Otur campus or call +91 94033 45000 for document verification, CAP option form guidance, and scholarship eligibility.",
    ],
  },
  {
    slug: "fee-structure",
    category: "Admissions",
    title: "Fee Structure",
    subtitle: "Regulated by Fee Regulating Authority (FRA), Maharashtra",
    summary:
      "Tuition and development fees are strictly governed by the Fee Regulating Authority (FRA), Government of Maharashtra, with full scholarship benefits for eligible categories.",
    highlights: [
      "Transparent FRA-approved fee structure",
      "EBC / Rajarshi Shahu Maharaj, OBC, SC/ST, VJNT & Minority scholarships",
      "Installment & education loan documentation support",
    ],
    details: [
      "Contact the Accounts & Admission Cell at +91 94033 45000 for the current academic year's category-wise fee breakdown.",
    ],
  },
  {
    slug: "institute-level-acap",
    category: "Admissions",
    title: "Institute Level / ACAP Admissions",
    subtitle: "Against CAP Vacancy & Management Quota",
    summary:
      "Applications are invited for Institute Level and Against CAP (ACAP) vacant seats as per State CET Cell schedule and merit guidelines.",
    highlights: [
      "Merit-based transparent allotment",
      "Open to eligible MHT-CET / JEE Main / GATE / MCA-CET candidates",
      "On-campus counseling & document verification",
    ],
    details: [
      "Candidates must register on the State CET Cell portal and submit the ACAP application form at SPCOE within notified dates.",
    ],
  },
  {
    slug: "nri-students",
    category: "Admissions",
    title: "NRI / PIO / OCI Students",
    subtitle: "International & NRI Admission Desk",
    summary:
      "Dedicated guidance for NRI, OCI, PIO, and foreign national applicants seeking admission under AICTE/DTE Maharashtra guidelines.",
    highlights: [
      "Eligibility & equivalence support with SPPU",
      "On-campus residential hostel priority",
      "Dedicated international student coordination",
    ],
    details: [
      "Please write to principalspcoe09@gmail.com with academic transcripts for eligibility assessment.",
    ],
  },
  {
    slug: "student-clubs",
    category: "Campus Life",
    title: "Student Clubs & Chapters",
    subtitle: "Technical, Coding & Cultural Forums",
    summary:
      "Student-driven clubs across Computer, AI & ML, E&TC, and Mechanical departments organize coding contests, robotics builds, and soft-skill forums.",
    highlights: [
      "Coding & AI/ML Innovation Club",
      "Robotics, IoT & Embedded Makers Forum",
      "Cultural, Literary & Photography Clubs",
    ],
    details: [
      "Clubs foster peer learning, leadership, and participation in national hackathons and Smart India Hackathon.",
    ],
  },
  {
    slug: "sports",
    category: "Campus Life",
    title: "Sports & Gymkhana",
    subtitle: "Athletics, Indoor & Outdoor Games",
    summary:
      "SPCOE encourages physical fitness and sportsmanship with grounds and facilities for cricket, volleyball, kabaddi, badminton, and indoor games.",
    highlights: [
      "Annual Inter-Departmental Sports Meet",
      "SPPU Zonal & Inter-Collegiate tournament participation",
      "Dedicated Gymkhana & fitness resources",
    ],
    details: [
      "Students regularly represent SPCOE at university-level athletic and team championships.",
    ],
  },
  {
    slug: "nss",
    category: "Campus Life",
    title: "National Service Scheme (NSS)",
    subtitle: "Not Me But You • Community Outreach",
    summary:
      "Our active NSS unit engages students in blood donation camps, tree plantation, rural digital literacy, and annual special winter camps.",
    highlights: [
      "Annual 7-day NSS Special Residential Camp",
      "Swachh Bharat, health & environmental drives",
      "Disaster awareness & social leadership training",
    ],
    details: [
      "NSS instills civic responsibility and teamwork alongside engineering education.",
    ],
  },
  {
    slug: "online-grievance-redressal",
    category: "Campus Life",
    title: "Online Grievance Redressal System",
    subtitle: "24/7 Digital Student & Staff Support",
    summary:
      "Submit academic, hostel, transport, or administrative grievances online for prompt review by the Grievance Redressal Committee.",
    highlights: [
      "Quick digital submission & tracking",
      "Strict confidentiality maintained",
      "Direct escalation to Principal's Office when needed",
    ],
    details: [
      "You can also email grievance concerns directly to principalspcoe09@gmail.com with the subject 'Grievance Redressal'.",
    ],
  },
  {
    slug: "aicte-feedback",
    category: "Campus Life",
    title: "AICTE",
    subtitle: "Stakeholder Feedback Portal",
    summary:
      "Students and faculty are encouraged to submit constructive academic and infrastructure feedback through the official AICTE feedback mechanism.",
    highlights: [
      "Supports continuous improvement in labs & teaching",
      "Aligned with AICTE & IQAC quality assurance",
      "Open to students, faculty, alumni, and parents",
    ],
    details: [
      "Feedback collected is reviewed by IQAC and department heads each semester.",
    ],
  },
  {
    slug: "important-links",
    category: "Campus Life",
    title: "Important Links",
    subtitle: "University, Regulatory & Scholarship Portals",
    summary:
      "Quick reference directory for Savitribai Phule Pune University (SPPU), MahaDBT Scholarships, State CET Cell, AICTE, and DTE Maharashtra.",
    highlights: [
      "Savitribai Phule Pune University (unipune.ac.in)",
      "Maharashtra State CET Cell (mahacet.org)",
      "MahaDBT Scholarship Portal (mahadbt.maharashtra.gov.in)",
      "AICTE India & DTE Maharashtra",
    ],
    details: [
      "Use these official portals for exam forms, CAP admissions, and state scholarship renewals.",
    ],
  },
  {
    slug: "off-campus",
    category: "Institutional",
    title: "Off Campus & Pune Office",
    subtitle: "City Coordination & Industry Outreach",
    summary:
      "In addition to the main residential campus at Dumbarwadi (Otur), SGMSPM maintains a Pune Corporate Office in Dhankawadi for admission counseling and industry coordination.",
    highlights: [
      `Corporate Office: ${COLLEGE_INFO.corporateOffice}`,
      "Admission counseling & document guidance for Pune city students",
      "Industry liaison for off-campus placement drives",
    ],
    details: [
      "Contact +91 94033 45000 before visiting the Dhankawadi office for scheduled counseling.",
    ],
  },
  {
    slug: "iqac",
    category: "Quality Assurance",
    title: "IQAC (Internal Quality Assurance Cell)",
    subtitle: "Driving NAAC 'A' Grade Excellence",
    summary:
      "IQAC institutionalizes quality benchmarks across teaching-learning, research, student support, and governance.",
    highlights: [
      "Spearheaded SPCOE's NAAC 'A' Grade accreditation",
      "Conducts periodic academic & administrative audits",
      "Promotes faculty FDPs, outcome-based education & feedback analysis",
    ],
    details: [
      "AQAR reports and quality initiatives are reviewed quarterly by the IQAC committee.",
    ],
  },
  {
    slug: "nba",
    category: "Quality Assurance",
    title: "NBA Accreditation Readiness",
    subtitle: "Outcome-Based Education (OBE) Standards",
    summary:
      "Departments at SPCOE follow Outcome-Based Education (OBE) frameworks aligned with National Board of Accreditation (NBA) criteria.",
    highlights: [
      "Program Outcomes (POs) & Course Outcomes (COs) mapping",
      "Continuous attainment analysis & lab modernization",
      "Industry advisory boards for each department",
    ],
    details: [
      "OBE practices ensure every graduate achieves measurable technical and professional competencies.",
    ],
  },
  {
    slug: "blogs",
    category: "Community",
    title: "SPCOE Blogs & Insights",
    subtitle: "Articles by Faculty, Students & Alumni",
    summary:
      "Read technical articles, AI & VLSI tutorials, campus stories, and career advice authored by the SPCOE community.",
    highlights: [
      "Emerging Tech: AI & ML, Cloud, and Embedded Systems",
      "MHT-CET & CAP Admission Preparation Guides",
      "Alumni Career Journeys & Interview Tips",
    ],
    details: [
      "Students and faculty interested in contributing articles can reach out to the Editorial & Media Cell.",
    ],
  },
  {
    slug: "careers",
    category: "Institutional",
    title: "Careers @ SPCOE",
    subtitle: "Faculty & Staff Recruitment",
    summary:
      "Join our team of dedicated professors, lab instructors, and administrative professionals shaping the next generation of engineers.",
    highlights: [
      "Openings across Computer, AI & ML, E&TC, Mechanical & MCA",
      "Qualifications & pay scales as per AICTE / SPPU norms",
      "Supportive research & FDP culture",
    ],
    details: [
      "Send your updated CV and academic credentials to principalspcoe09@gmail.com.",
    ],
  },
  {
    slug: "hostel",
    category: "Campus Life",
    title: "Hostel Facilities",
    subtitle: "200+ Capacity Separate Boys & Girls Hostels",
    summary:
      "Safe, comfortable on-campus residential hostels for both boys and girls with furnished rooms, dining mess, Wi-Fi, and 24/7 security.",
    highlights: [
      "200+ total accommodation capacity",
      "Furnished rooms, attached amenities & hot water supply",
      "Dedicated wardens & high-speed campus Wi-Fi",
    ],
    details: [
      "Hostel allotment is prioritized during admission confirmation at the Otur campus.",
    ],
  },
  {
    slug: "alumni",
    category: "Community",
    title: "Alumni Network",
    subtitle: "SPCOE Graduates Across Global Industries",
    summary:
      "Our alumni work in leading IT, core engineering, semiconductor, and public-sector organizations, mentoring current students through talks and mock interviews.",
    highlights: [
      "Annual Alumni Meet & Mentorship Sessions",
      "Referral & placement support for graduating batches",
      "Industry advisory inputs for curriculum & labs",
    ],
    details: [
      "Alumni can register and stay connected via the Training & Placement / Alumni Cell.",
    ],
  },
  {
    slug: "ai-integration-guidelines",
    category: "Academics & Policy",
    title: "AI Integration Guidelines",
    subtitle: "Responsible & Ethical Use of AI in Engineering Education",
    summary:
      "SPCOE's framework for integrating Generative AI, machine learning tools, and ethical academic integrity into coursework, labs, and research.",
    highlights: [
      "Encourages hands-on AI literacy across all engineering branches",
      "Strict academic integrity & citation standards for projects/theses",
      "Focus on human-in-the-loop verification & critical problem solving",
    ],
    details: [
      "Students are trained to use AI tools responsibly as productivity and research accelerators while mastering core engineering fundamentals.",
    ],
  },
  {
    slug: "erp-login",
    category: "Student & Faculty Portal",
    title: "SPCOE ERP Login",
    subtitle: "Campus Enterprise Resource Planning (Student, Faculty & Parent Portal)",
    summary:
      "Access academic attendance, internal assessment marks, timetable, library records, fee receipts, and examination updates through the SPCOE Campus ERP system.",
    highlights: [
      "Student Portal: Attendance, timetables, assignments, fee receipts & exam forms",
      "Faculty Portal: Course outcomes, internal marks, mentor-mentee logs & leave management",
      "Parent Portal: Real-time academic progress and attendance alerts",
    ],
    details: [
      "For ERP login credentials, password resets, or portal assistance, please contact your Department Coordinator or the Administrative Office at +91 94033 45000 / principalspcoe09@gmail.com.",
    ],
  },
];

export interface RecognitionItem {
  id: string;
  category: "college" | "department" | "student" | "placement";
  badge: string;
  title: string;
  subtitle: string;
  detail: string;
}

export const RECOGNITIONS: RecognitionItem[] = [
  // College Awards
  {
    id: "ca1",
    category: "college",
    badge: "National Award 2024",
    title: "Engineering Institute of the Year Award 2024",
    subtitle: "Institutional Excellence",
    detail:
      "Recognized for unwavering commitment to academic excellence, innovation, industry-oriented learning, and holistic student development.",
  },
  {
    id: "ca2",
    category: "college",
    badge: "NAAC Grade 'A'",
    title: "NAAC 'A' Grade Accredited Institution",
    subtitle: "Quality Assurance",
    detail:
      "Accredited by the National Assessment and Accreditation Council (NAAC) for high standards in curriculum, research, and infrastructure.",
  },
  {
    id: "ca3",
    category: "college",
    badge: "ISO 9001:2015",
    title: "ISO 9001:2015 Certified Quality Management",
    subtitle: "Process & Governance",
    detail:
      "Certified for standardized academic administration, laboratory management, and continuous institutional improvement.",
  },
  // Department Awards
  {
    id: "da1",
    category: "department",
    badge: "Computer & AI/ML",
    title: "Excellence in Computing & AI Project Mentorship",
    subtitle: "Department of Computer Engineering & AI/ML",
    detail:
      "Recognized for student hackathon finalists, IEEE/Springer publications, and industry-aligned full-stack & machine learning workshops.",
  },
  {
    id: "da2",
    category: "department",
    badge: "E&TC & VLSI",
    title: "Best Embedded Systems & IoT Innovation Lab",
    subtitle: "Department of Electronics & Telecommunication",
    detail:
      "Honored for hands-on VLSI simulation, microcontroller prototyping, and Industry-Institute Interaction Cell (IIIC) sponsored projects.",
  },
  {
    id: "da3",
    category: "department",
    badge: "Mechanical",
    title: "CAD/CAM & Core Manufacturing Workshop Excellence",
    subtitle: "Department of Mechanical Engineering",
    detail:
      "Appreciated for student design & fabrication projects, industrial plant training, and technical symposium accolades.",
  },
  // Student Achievements
  {
    id: "sa1",
    category: "student",
    badge: "Hackathon & Tech",
    title: "Smart India Hackathon & National Tech Expo Finalists",
    subtitle: "B.E. Computer & AI/ML Teams",
    detail:
      "SPCOE student teams developed real-world software, IoT, and AI prototypes winning accolades at state and national technical symposiums.",
  },
  {
    id: "sa2",
    category: "student",
    badge: "SPPU Merit",
    title: "University Rank Holders & Academic Toppers",
    subtitle: "B.E., M.E. & MCA Programs",
    detail:
      "Consistent distinction holders and Savitribai Phule Pune University (SPPU) merit scholars across undergraduate and postgraduate cohorts.",
  },
  {
    id: "sa3",
    category: "student",
    badge: "Sports & NSS",
    title: "SPPU Zonal Sports & State NSS Camp Honours",
    subtitle: "Holistic Student Development",
    detail:
      "Students representing SPCOE in SPPU zonal cricket, kabaddi, and athletics, alongside state-recognized NSS community outreach.",
  },
  // Student Placements
  {
    id: "sp1",
    category: "placement",
    badge: "Capgemini • Wipro",
    title: "Software Engineer & Analyst Selections",
    subtitle: "B.E. Computer, AI & ML & MCA",
    detail:
      "Graduates placed in leading IT services firms through structured aptitude, coding, and mock interview grooming by the T&P Cell.",
  },
  {
    id: "sp2",
    category: "placement",
    badge: "TCS • Infosys • HP",
    title: "National & MNC Campus Recruitment Drives",
    subtitle: "E&TC, Computer & MCA",
    detail:
      "Consistent student selections across multinational technology corporations in software development, QA, and cloud support roles.",
  },
  {
    id: "sp3",
    category: "placement",
    badge: "KPIT • Core Engg",
    title: "Core Engineering & Embedded Systems Placements",
    subtitle: "E&TC & Mechanical Engineering",
    detail:
      "Opportunities in automotive software, embedded VLSI, CAD design, and industrial automation via IIIC & T&P partnerships.",
  },
];
