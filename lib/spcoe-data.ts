export interface ProgramItem {
  id: string;
  level: "UG" | "PG";
  degree: string;
  name: string;
  shortName: string;
  intake: string;
  duration: string;
  departmentHead?: string;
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

export const COLLEGE_INFO = {
  trustName: "Shree Gajanan Maharaj Shikshan Prasarak Mandal's",
  name: "Sharadchandra Pawar College of Engineering",
  shortName: "SPCOE",
  locationTag: "Dumbarwadi (Otur), Tal. Junnar, Dist. Pune",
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

export const TICKER_UPDATES = [
  "Admissions Open for Academic Year 2026–27 (B.E., M.E. & MCA) • DTE CAP Code: 06322",
  "Accredited with NAAC 'A' Grade • Affiliated to Savitribai Phule Pune University (SPPU)",
  "B.E. in Computer Engineering, AI & ML, E&TC, and Mechanical Engineering",
  "Training & Placement Cell: Aptitude, Soft Skills & Technical Grooming Drives Active",
  "Separate On-Campus Boys & Girls Hostels (200+ Capacity) with High-Speed Wi-Fi",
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
    description:
      "Focuses on algorithms, full-stack software engineering, cloud computing, database systems, and cybersecurity aligned with SPPU curriculum.",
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
    intake: "30 Seats",
    duration: "4 Years",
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
    intake: "PG Intake",
    duration: "2 Years",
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
    intake: "PG Intake",
    duration: "2 Years",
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
    intake: "PG Intake",
    duration: "2 Years",
    description:
      "Industry-focused postgraduate program preparing graduates for software development, enterprise IT, and cloud architecture roles.",
    highlights: [
      "Full-stack & enterprise application focus",
      "6-month industry internship track",
      "Dedicated placement grooming",
    ],
  },
];

export const NOTICES: NoticeItem[] = [
  {
    id: "n1",
    date: "10 Dec 2026",
    category: "Admissions",
    title: "B.E. / M.E. / MCA Admission Enquiry & CAP Counseling 2026–27",
    summary:
      "Prospective candidates can use DTE Code 06322 for Maharashtra State CET Cell CAP rounds or contact the Admission Cell at +91 94033 45000.",
    isNew: true,
  },
  {
    id: "n2",
    date: "04 Dec 2026",
    category: "T&P",
    title: "Pre-Placement Aptitude & Soft-Skills Training Schedule",
    summary:
      "Mandatory technical aptitude, group discussion, and mock interview sessions coordinated by the Training & Placement Cell (Prof. R. Bansode).",
    isNew: true,
  },
  {
    id: "n3",
    date: "26 Nov 2026",
    category: "Examinations",
    title: "SPPU End-Semester Examination Timetable & Hall Ticket Instructions",
    summary:
      "Students of FE, SE, TE, BE, and PG programs are advised to verify their exam forms and collect hall tickets from the Exam Section.",
  },
  {
    id: "n4",
    date: "18 Nov 2026",
    category: "General",
    title: "NSS Winter Camp & Industry-Institute Interaction Workshop",
    summary:
      "Registrations open for the upcoming NSS community outreach camp and IIIC technical seminar series at the Seminar Hall.",
  },
];

export const UPCOMING_EVENTS = [
  {
    day: "18",
    month: "DEC",
    title: "National Level Tech Symposium & Project Expo",
    venue: "SPCOE Main Auditorium & Seminar Hall",
    tag: "Technical",
  },
  {
    day: "24",
    month: "DEC",
    title: "Campus Recruitment Readiness Bootcamp",
    venue: "Training & Placement Cell",
    tag: "Placements",
  },
  {
    day: "09",
    month: "JAN",
    title: "Industry-Institute Interaction Conclave (IIIC)",
    venue: "Conference Hall, Admin Block",
    tag: "Industry",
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

export const FACILITIES: FacilityItem[] = [
  {
    id: "library",
    title: "Central Library & Digital Hub",
    subtitle: "Academic Resource Center",
    description:
      "Enriched with textbooks, reference volumes, national & international journals, video lectures, and a spacious quiet reading hall.",
    metric: "Print & E-Journals",
  },
  {
    id: "hostel",
    title: "Boys & Girls Hostels",
    subtitle: "On-Campus Accommodation",
    description:
      "Separate secure campus hostels for boys and girls with furnished rooms, attached amenities, regular maintenance, and hot water supply.",
    metric: "200+ Capacity",
  },
  {
    id: "labs",
    title: "IT Infrastructure & Labs",
    subtitle: "Modern Computing & Wi-Fi",
    description:
      "Departmental laboratories equipped with contemporary hardware, licensed engineering software, high-speed leased line internet, and campus Wi-Fi.",
    metric: "High-Speed Wi-Fi",
  },
  {
    id: "campus-life",
    title: "Workshops, Sports & NSS",
    subtitle: "Holistic Student Life",
    description:
      "Dedicated mechanical workshops, seminar halls, gymkhana & sports grounds, cultural forums, and active NSS & IIIC student chapters.",
    metric: "All-Round Growth",
  },
];

export const STATUTORY_CELLS = [
  "IQAC & NAAC Cell",
  "Anti-Ragging Committee",
  "Grievance Redressal Cell",
  "Internal Complaint Committee",
  "Women Empowerment Cell",
  "SC / ST & OBC Cell",
  "Industry-Institute Interaction Cell (IIIC)",
  "National Service Scheme (NSS)",
];
