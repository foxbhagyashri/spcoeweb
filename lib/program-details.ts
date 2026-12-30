export interface ProgramDetailExtra {
  overviewFocus: string;
  objectives: string[];
  eligibility: string;
  subjects: string[];
  pedagogy: string;
  labs: { name: string; description: string }[];
  facultyHighlight: string;
  careerRoles: string[];
}

export const PROGRAM_DETAIL_MAP: Record<string, ProgramDetailExtra> = {
  "comp-eng": {
    overviewFocus:
      "Designed to build strong foundations in software engineering, algorithms, cloud architectures, cybersecurity, and full-stack application development aligned with SPPU and modern IT industry standards.",
    objectives: [
      "Master core computer science theory, data structures, and scalable system design.",
      "Develop production-grade web, cloud, and enterprise software applications.",
      "Foster problem-solving aptitude for hackathons, research, and global tech careers.",
    ],
    eligibility:
      "10+2 (PCM) with valid MHT-CET or JEE Main score via CAP (DTE Code: 06322), or Diploma in Engineering for Direct Second Year.",
    subjects: [
      "Data Structures & Algorithms",
      "Database Management Systems",
      "Operating Systems & Networks",
      "Cloud Computing & DevOps",
      "Cybersecurity & Blockchain",
      "Software Engineering & Testing",
    ],
    pedagogy:
      "Outcome-based SPPU curriculum enriched with coding bootcamps, mini-projects every semester, industry certifications, and Smart India Hackathon mentorship.",
    labs: [
      {
        name: "Software Engineering & Full-Stack Lab",
        description:
          "Modern workstations equipped with licensed IDEs, Git workflows, and web/cloud deployment toolchains.",
      },
      {
        name: "Networking, Cloud & Security Lab",
        description:
          "High-speed leased line internet, Linux servers, and network simulation tools for hands-on systems training.",
      },
    ],
    facultyHighlight:
      "Experienced SPPU-approved professors and industry-trained mentors guiding student research papers, coding clubs, and final-year capstone projects.",
    careerRoles: [
      "Software Engineer",
      "Full-Stack Developer",
      "Cloud & DevOps Engineer",
      "Database Administrator",
      "Cybersecurity Analyst",
      "Systems Architect",
    ],
  },
  aiml: {
    overviewFocus:
      "Designed to build a deep understanding of intelligent, adaptive, and autonomous systems, covering machine learning, deep learning, natural language processing, computer vision, and ethical AI.",
    objectives: [
      "Build strong mathematical and algorithmic foundations in AI and statistical learning.",
      "Design, train, and deploy ML, Deep Learning, and Generative AI models responsibly.",
      "Apply AI-driven solutions to healthcare, finance, robotics, and smart automation.",
    ],
    eligibility:
      "10+2 (PCM) with valid MHT-CET or JEE Main score via CAP (DTE Code: 06322), or Diploma in Engineering for Direct Second Year.",
    subjects: [
      "Artificial Intelligence & Knowledge Representation",
      "Machine Learning & Pattern Recognition",
      "Deep Learning & Neural Networks",
      "Natural Language Processing (NLP)",
      "Computer Vision & Image Processing",
      "Big Data Analytics & Cloud AI",
    ],
    pedagogy:
      "Project-based learning using Python, TensorFlow, and PyTorch ecosystems alongside applied data science capstones and AI innovation clubs.",
    labs: [
      {
        name: "AI & Deep Learning Computing Lab",
        description:
          "High-performance computing workstations configured for neural network training, data analytics, and Python ML stacks.",
      },
      {
        name: "Data Science & Intelligent Systems Lab",
        description:
          "Dedicated environment for NLP, computer vision, and real-time predictive modeling projects.",
      },
    ],
    facultyHighlight:
      "Dedicated AI & Computing faculty mentoring students in ethical AI deployment, research publications, and national-level AI hackathons.",
    careerRoles: [
      "AI / ML Engineer",
      "Data Scientist",
      "Deep Learning Engineer",
      "NLP / Computer Vision Specialist",
      "Big Data Engineer",
      "Business Intelligence Developer",
    ],
  },
  entc: {
    overviewFocus:
      "Bridges core electronics hardware with modern telecommunication, VLSI design, embedded systems, IoT, and wireless signal processing for both core electronics and IT industries.",
    objectives: [
      "Gain mastery in analog/digital electronics, microprocessors, and communication networks.",
      "Design embedded IoT prototypes and VLSI circuits using industry-standard EDA tools.",
      "Prepare for core semiconductor, telecom, automation, and software engineering roles.",
    ],
    eligibility:
      "10+2 (PCM) with valid MHT-CET or JEE Main score via CAP (DTE Code: 06322), or Diploma in Engineering for Direct Second Year.",
    subjects: [
      "VLSI Design & FPGA Prototyping",
      "Embedded Systems & Microcontrollers",
      "Internet of Things (IoT) & Sensors",
      "Digital Signal & Image Processing",
      "Wireless & Optical Communication",
      "Control Systems & Industrial Automation",
    ],
    pedagogy:
      "Hands-on circuit prototyping, PCB design workshops, and Industry-Institute Interaction Cell (IIIC) sponsored hardware-software projects.",
    labs: [
      {
        name: "VLSI & Embedded Systems Lab",
        description:
          "Equipped with EDA simulation suites, FPGA boards, ARM/AVR microcontrollers, and digital oscilloscopes.",
      },
      {
        name: "Communication & IoT Prototyping Lab",
        description:
          "RF, fiber-optic, and IoT sensor kits enabling real-world smart automation experimentation.",
      },
    ],
    facultyHighlight:
      "Led by senior electronics & power electronics researchers fostering practical hardware innovation and technical paper presentations.",
    careerRoles: [
      "Embedded Systems Engineer",
      "VLSI Design Engineer",
      "IoT Solutions Architect",
      "Telecom Network Engineer",
      "Automation Engineer",
      "Software / Firmware Developer",
    ],
  },
  mech: {
    overviewFocus:
      "Builds comprehensive engineering capability in machine design, CAD/CAM, thermal systems, robotics, manufacturing processes, and modern industrial automation.",
    objectives: [
      "Develop strong analytical skills in thermodynamics, fluid mechanics, and machine design.",
      "Master computer-aided design, 3D modeling, and CNC/manufacturing workflows.",
      "Connect classroom theory with core plant visits and fabrication projects.",
    ],
    eligibility:
      "10+2 (PCM) with valid MHT-CET or JEE Main score via CAP (DTE Code: 06322), or Diploma in Engineering for Direct Second Year.",
    subjects: [
      "CAD / CAM & Finite Element Analysis",
      "Thermodynamics & Heat Transfer",
      "Theory of Machines & Machine Design",
      "Manufacturing Processes & Metrology",
      "Mechatronics & Industrial Robotics",
      "Automobile & Renewable Energy Systems",
    ],
    pedagogy:
      "Workshop-intensive experiential learning, industrial plant training, and design-build-test student fabrication projects.",
    labs: [
      {
        name: "CAD / CAM & Simulation Center",
        description:
          "Workstations running industry-standard 3D modeling, SolidWorks/AutoCAD, and FEA simulation software.",
      },
      {
        name: "Thermal, Fluid & Central Workshop",
        description:
          "Full-scale machining, welding, metrology, IC engine, and heat-transfer testing rigs.",
      },
    ],
    facultyHighlight:
      "Experienced mechanical engineering faculty mentoring students in design competitions, industrial consultancy, and core placements.",
    careerRoles: [
      "Design & CAD Engineer",
      "Production & Quality Engineer",
      "Thermal & HVAC Engineer",
      "Robotics & Automation Engineer",
      "Automotive R&D Engineer",
      "Plant Operations Lead",
    ],
  },
  "me-comp": {
    overviewFocus:
      "Advanced postgraduate research program focusing on distributed computing, machine learning, high-performance systems, and software architecture innovation.",
    objectives: [
      "Conduct original research and publish in peer-reviewed IEEE/Springer journals.",
      "Master advanced algorithmic analysis, distributed cloud, and data mining architectures.",
      "Develop leadership readiness for R&D labs, academia, and senior engineering roles.",
    ],
    eligibility:
      "B.E. / B.Tech. in Computer / IT with valid GATE score (or Maharashtra State CAP criteria under DTE Code: 06322).",
    subjects: [
      "Advanced Algorithms & Complexity",
      "Distributed & Cloud Systems",
      "Machine Learning & Data Mining",
      "Information Security & Cryptography",
      "Research Methodology & IPR",
      "Dissertation & Seminar Track",
    ],
    pedagogy:
      "Seminar-driven inquiry, faculty-guided research dissertations, and digital library access to international IEEE/Springer journals.",
    labs: [
      {
        name: "PG Research & Computing Lab",
        description:
          "Dedicated research workstations with dataset repositories, simulation frameworks, and cloud computing access.",
      },
      {
        name: "Central Digital Library Hub",
        description:
          "Access to IEEE/Springer e-journals, reference volumes, and quiet postgraduate research spaces.",
      },
    ],
    facultyHighlight:
      "Ph.D. and senior postgraduate guides mentoring dissertation research, conference papers, and funded technical projects.",
    careerRoles: [
      "Senior Software Architect",
      "Research & Development Engineer",
      "Data & AI Specialist",
      "Assistant Professor / Academician",
      "Principal Systems Engineer",
      "Technical Consultant",
    ],
  },
  "me-vlsi": {
    overviewFocus:
      "Specialized postgraduate engineering program in System-on-Chip (SoC) design, low-power VLSI, FPGA prototyping, and real-time embedded architectures.",
    objectives: [
      "Master CMOS VLSI design, RTL verification, and ASIC/FPGA synthesis workflows.",
      "Architect real-time embedded firmware and hardware-software co-design systems.",
      "Contribute to semiconductor, automotive electronics, and R&D innovation.",
    ],
    eligibility:
      "B.E. / B.Tech. in E&TC / Electronics / Electrical with valid GATE score (or State CAP criteria under DTE Code: 06322).",
    subjects: [
      "CMOS VLSI & Low-Power Design",
      "ASIC & FPGA System Architecture",
      "Real-Time Operating Systems (RTOS)",
      "System-on-Chip (SoC) & Verification",
      "Embedded Signal Processing",
      "Research Dissertation & Seminar",
    ],
    pedagogy:
      "Simulation-driven hardware design, EDA lab experimentation, and sponsored postgraduate research dissertations.",
    labs: [
      {
        name: "PG VLSI & EDA Simulation Lab",
        description:
          "Equipped with industry-grade HDL synthesis, physical design verification, and FPGA hardware kits.",
      },
      {
        name: "Real-Time Embedded Systems Lab",
        description:
          "High-speed oscilloscopes, logic analyzers, and RTOS development boards for firmware testing.",
      },
    ],
    facultyHighlight:
      "Guided by experienced Ph.D. faculty in Power Electronics and Embedded Systems with strong industry & research credentials.",
    careerRoles: [
      "VLSI Design & Verification Engineer",
      "ASIC / RTL Engineer",
      "Embedded Firmware Architect",
      "FPGA Systems Engineer",
      "Semiconductor R&D Specialist",
      "Academic Researcher",
    ],
  },
  mca: {
    overviewFocus:
      "Industry-focused postgraduate degree preparing graduates for enterprise software development, full-stack engineering, cloud computing, and IT consulting.",
    objectives: [
      "Build end-to-end proficiency in modern programming, databases, and cloud platforms.",
      "Gain real-world corporate exposure through a mandatory 6-month industry internship.",
      "Develop strong communication, aptitude, and agile software delivery skills.",
    ],
    eligibility:
      "Recognized Bachelor's degree with Mathematics at 10+2 or graduation level and valid MAH-MCA-CET score via CAP (DTE Code: 06322).",
    subjects: [
      "Enterprise Java & Full-Stack Web",
      "Python, Data Science & AI Foundations",
      "Cloud Architecture & Microservices",
      "Advanced DBMS & NoSQL Systems",
      "Software Project Management & Agile",
      "6-Month Industry Internship Project",
    ],
    pedagogy:
      "Intensive coding labs, live enterprise case studies, T&P aptitude/mock interview grooming, and a 6-month industry internship.",
    labs: [
      {
        name: "MCA Enterprise Computing Lab",
        description:
          "Modern software development workstations with full-stack, database, and cloud container environments.",
      },
      {
        name: "Placement & Soft-Skills Studio",
        description:
          "Dedicated T&P Cell resources for aptitude testing, group discussions, and technical mock panels.",
      },
    ],
    facultyHighlight:
      "Dedicated MCA faculty and T&P mentors guiding students from foundational coding to final corporate placement.",
    careerRoles: [
      "Software Developer",
      "Full-Stack Application Engineer",
      "Cloud & Backend Engineer",
      "QA & Automation Lead",
      "Database & BI Analyst",
      "IT Systems Consultant",
    ],
  },
};
