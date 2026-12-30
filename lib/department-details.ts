export interface DepartmentDetailData {
  slug: string;
  shortName: string;
  name: string;
  programsOffered: string;
  intake: string;
  duration: string;
  vision: string;
  mission: string[];
  hod: {
    name: string;
    initials: string;
    designation: string;
    qualification: string;
    message: string;
    messageParagraphs?: string[];
    contactPhone?: string;
  };
  peos: { title: string; detail: string }[];
  psos: { title: string; detail: string }[];
  labs: { name: string; description: string }[];
  facultySummary: string;
  facultySpecializations: string[];
  jobProfiles: string[];
  programLink: string;
}

export const DEPARTMENT_DETAILS: DepartmentDetailData[] = [
  {
    slug: "comp-eng",
    shortName: "Computer",
    name: "Department of Computer Engineering",
    programsOffered: "B.E. & M.E. in Computer Engineering",
    intake: "B.E.: 60 Seats • M.E.: 24 Seats",
    duration: "B.E.: 4 Years (8 Sem.) • M.E.: 2 Years (4 Sem.)",
    vision:
      "To be a center of excellence in Computer Engineering education to meet global challenges.",
    mission: [
      "To achieve academic excellence by imparting comprehensive knowledge in computer engineering.",
      "To meet global challenges in computer technologies by providing an academia and industry interaction environment.",
      "To inculcate professional ethics to serve the society.",
    ],
    hod: {
      name: "Dr. Sunil S. Khatal",
      initials: "SK",
      designation: "Associate Professor & Head of Department",
      qualification:
        "Computer Engineering • PG Co-Ordinator: Dr. M. D. Rokade",
      message:
        "We nurture analytical problem solvers and industry-ready software engineers through hands-on coding, research, and project mentorship.",
      messageParagraphs: [
        "The Department of Computer Engineering has well-qualified and experienced staff with an excellent record of results and placements.",
        "Our department is enriched with laboratories of de-facto standards equipped with 195 computers, 20 peripherals, 20 Mbps leased-line campus Wi-Fi, and licensed software including Rational Rose, Visual Studio, Oracle 10g, and Linux.",
        "Students are trained in Computer Programming and emerging engineering applications to meet IT industry challenges, guided by HOD Dr. Sunil S. Khatal and PG Co-Ordinator Dr. M. D. Rokade.",
      ],
    },
    peos: [
      {
        title: "PEO 1 • Higher Education",
        detail: "To create competencies and opportunities for Higher Education.",
      },
      {
        title: "PEO 2 • IT Industry Readiness",
        detail:
          "To create professional manpower skilled for the IT Industry.",
      },
      {
        title: "PEO 3 • FOSS Tools Proficiency",
        detail:
          "To write laboratory practicals with advanced FOSS Tools.",
      },
      {
        title: "PEO 4 • Inter-Disciplinary Growth",
        detail: "To create inter-disciplinary opportunities.",
      },
      {
        title: "PEO 5 • Technical Communication",
        detail:
          "To create opportunities of developing technical documents and presentation skills.",
      },
      {
        title: "PEO 6 • Industry-Institute Interaction",
        detail:
          "To create opportunities of industry-institute interactions.",
      },
    ],
    psos: [
      {
        title: "PSO 1 • Professional Skills",
        detail:
          "The ability to understand, analyze and develop computer programs in the areas related to algorithms, system software, multimedia, web design, big data analytics, and networking for efficient design of computer-based systems of varying complexity.",
      },
      {
        title: "PSO 2 • Problem-Solving Skills",
        detail:
          "The ability to apply standard practices and strategies in software project development using open-ended programming environments to deliver a quality product for business success.",
      },
      {
        title: "PSO 3 • Successful Career and Entrepreneurship",
        detail:
          "The ability to employ modern computer languages, environments, and platforms in creating innovative career paths to be an entrepreneur, and a zest for higher studies.",
      },
    ],
    labs: [
      {
        name: "Computer PG Lab",
        description:
          "Dedicated postgraduate laboratory with 195 networked computers across the department, 20 peripherals, and 20 Mbps leased line Wi-Fi.",
      },
      {
        name: "Computer Research Lab",
        description:
          "Equipped with licensed Rational Rose, Visual Studio, Oracle 10g, Linux, Windows Server, and research tools for M.E. dissertations.",
      },
      {
        name: "Software Engineering & Full-Stack Lab",
        description:
          "Modern workstations supporting C/C++, Java, Python, web technologies, and FOSS practicals for B.E. and M.E. cohorts.",
      },
    ],
    facultySummary:
      "Experienced SPPU-approved professors and industry-trained mentors guiding student research papers, coding clubs, and final-year capstone projects.",
    facultySpecializations: [
      "Data Structures & Algorithms",
      "Cloud Computing & Distributed Systems",
      "Database Management & Big Data",
      "Cybersecurity & Computer Networks",
    ],
    jobProfiles: [
      "Software Engineer",
      "Full-Stack Developer",
      "Cloud & DevOps Engineer",
      "Database Administrator",
      "Cybersecurity Analyst",
      "Systems Architect",
    ],
    programLink: "/programs/comp-eng",
  },
  {
    slug: "aiml",
    shortName: "AI & ML",
    name: "Department of Artificial Intelligence & Machine Learning",
    programsOffered: "B.E. in Artificial Intelligence & Machine Learning",
    intake: "60 Seats",
    duration: "4 Years (8 Semesters)",
    vision:
      "To become a leading department in Artificial Intelligence and Machine Learning by providing quality education, encouraging innovation, and developing skilled professionals for the future.",
    mission: [
      "To develop students' technical knowledge and problem-solving skills.",
      "To encourage practical learning through projects, workshops, and activities.",
      "To motivate students to explore new technologies and develop innovative ideas.",
      "To create responsible professionals who use technology for the benefit of society.",
    ],
    hod: {
      name: "Dr. Puja Gholap",
      initials: "PG",
      designation: "Head of Department (AI & ML) • Chairman, AINS",
      qualification:
        "Department of Artificial Intelligence and Machine Learning",
      contactPhone: "+91 97667 89817",
      message:
        "It gives me immense pleasure to welcome you to the Department of Artificial Intelligence and Machine Learning (AI & ML).",
      messageParagraphs: [
        "It gives me immense pleasure to welcome you to the Department of Artificial Intelligence and Machine Learning (AI & ML).",
        "Artificial Intelligence and Machine Learning are transforming the world by creating new opportunities and innovative solutions across various domains. Our department is committed to providing quality education, fostering technical excellence, and encouraging creativity, innovation, and research among students.",
        "We focus on building a strong foundation in emerging technologies through experiential learning, industry-oriented training, research activities, and real-world projects. Our dedicated and experienced faculty members continuously guide and motivate students to enhance their technical knowledge, problem-solving abilities, critical thinking, and professional skills.",
        "We strive to create an environment that promotes lifelong learning, innovation, and professional growth, empowering our students to become competent engineers and responsible professionals who can contribute meaningfully to society.",
        "Best Wishes! — Head of Department, Department of Artificial Intelligence and Machine Learning",
      ],
    },
    peos: [
      {
        title: "PEO 1 • AI & Data Science Careers",
        detail:
          "Graduates will excel as AI/ML engineers, data scientists, and software developers in leading technology enterprises.",
      },
      {
        title: "PEO 2 • Lifelong Adaptation",
        detail:
          "Graduates will continuously upgrade skills across Generative AI, NLP, Computer Vision, and emerging AI tools.",
      },
      {
        title: "PEO 3 • Intelligent Solution Design",
        detail:
          "Graduates will architect data-driven, autonomous systems for healthcare, finance, robotics, and smart industry.",
      },
      {
        title: "PEO 4 • Ethical & Collaborative Practice",
        detail:
          "Graduates will uphold responsible AI principles, teamwork, and societal accountability.",
      },
    ],
    psos: [
      {
        title: "PSO 1 • Interdisciplinary AI & ML Systems",
        detail:
          "An ability to apply theoretical concepts and practical knowledge of Artificial Intelligence & Machine Learning in analysis, design, development, and management of information processing systems in interdisciplinary domains.",
      },
      {
        title: "PSO 2 • Large-Scale Computing Infrastructure",
        detail:
          "An ability to analyze a problem and identify and define the computing infrastructure and operations requirements appropriate to its solution on large-scale computing systems.",
      },
      {
        title: "PSO 3 • Ethics, Security & Social Responsibility",
        detail:
          "An understanding of professional, business processes, ethical, legal, security, and social issues and responsibilities.",
      },
      {
        title: "PSO 4 • Communication & Decision-Making",
        detail:
          "Practice communication and decision-making skills through the use of appropriate technology and be ready for professional responsibilities.",
      },
    ],
    labs: [
      {
        name: "AI, Computing & Language Lab",
        description:
          "Equipped with Dell Computers (Intel Core i5 8th Gen, 16 GB RAM, 512 GB SSD, Windows 11, Microsoft Office) for programming and AI model workflows.",
      },
      {
        name: "Data Science & Intelligent Systems Lab",
        description:
          "Dedicated environment for Python, machine learning, NLP, computer vision, and real-time predictive analytics capstones.",
      },
    ],
    facultySummary:
      "Dedicated AI & Computing faculty mentoring students in ethical AI deployment, research publications, and national-level AI hackathons.",
    facultySpecializations: [
      "Machine Learning & Deep Learning",
      "Natural Language Processing (NLP)",
      "Computer Vision & Pattern Recognition",
      "Big Data Analytics & Cloud AI",
    ],
    jobProfiles: [
      "AI / ML Engineer",
      "Data Scientist",
      "Deep Learning Engineer",
      "NLP / Computer Vision Specialist",
      "Big Data Engineer",
      "Business Intelligence Developer",
    ],
    programLink: "/programs/aiml",
  },
  {
    slug: "entc",
    shortName: "E&TC",
    name: "Department of Electronics & Telecommunication Engineering",
    programsOffered: "B.E. (E&TC) & M.E. (VLSI & Embedded Systems)",
    intake: "B.E.: 60 Seats • M.E. VLSI: 24 Seats",
    duration: "B.E.: 4 Years (8 Sem.) • M.E.: 2 Years (4 Sem.)",
    vision:
      "To generate competent professionals to become part of the industry and research organizations at the national and international levels.",
    mission: [
      "Empower students with the knowledge, skills and ethical values necessary to excel in the dynamic field of electronics and telecommunication engineering, preparing them for successful careers and lifelong learning in a rapidly evolving technological landscape.",
    ],
    hod: {
      name: "Prof. Bankhele Neeta Baban",
      initials: "BN",
      designation: "HOD / Assistant Professor • Experience: 13.5 Years",
      qualification:
        "Ph.D. Pursuing (Electronics & Telecommunication Engineering), M.E. (Signal Processing)",
      message:
        "Welcome to the Department of Electronics and Telecommunication Engineering!",
      messageParagraphs: [
        "It is my pleasure to welcome you to the Department of Electronics and Telecommunication Engineering, where we strive to create a vibrant learning environment that nurtures knowledge, innovation, creativity and professional excellence.",
        "Electronics and Telecommunication Engineering is a dynamic and ever-evolving discipline that forms the foundation of modern technological advancements. With emerging developments in communication systems, embedded technologies, Artificial Intelligence, the Internet of Things (IoT), automation and digital technologies, our department is committed to preparing students to meet the challenges and opportunities of the future.",
        "Our department focuses on imparting quality technical education by integrating strong theoretical foundations with practical exposure, hands-on learning, industry interaction, research and innovative project development. We emphasize the development of technical competencies, problem-solving abilities, communication skills and ethical values among students.",
        "Guided by our vision of generating competent professionals capable of contributing to industries and research organizations at national and international levels, we continuously strive to empower students with the knowledge, skills and ethical values necessary to excel in their careers.",
        "We believe that education is a continuous journey of exploration, innovation and lifelong learning. Through the dedicated efforts of our faculty members and the active participation of students, we aim to develop responsible engineers who can contribute meaningfully to technological advancement and societal development. I encourage our students to dream big, embrace challenges, explore new technologies and transform their ideas into innovative solutions.",
        "With best wishes, Prof. Bankhele Neeta B. — Head of the Department, Department of Electronics and Telecommunication Engineering, Sharadchandra Pawar College of Engineering",
      ],
    },
    peos: [
      {
        title: "PEO 1 • Technical & Analytical Excellence",
        detail:
          "To develop technocrats with a sound technical, logical, and analytical mind-set so as to tackle the ever-changing needs of technology.",
      },
      {
        title: "PEO 2 • Higher Studies & Research",
        detail: "To prepare graduates for higher studies and research.",
      },
      {
        title: "PEO 3 • Societal Solutions & Entrepreneurship",
        detail:
          "To prepare graduates to identify the needs of the society and provide innovative and cost effective solutions and hence emerge as an Entrepreneur.",
      },
      {
        title: "PEO 4 • Integrity & Leadership",
        detail:
          "To equip graduates with integrity, leadership qualities and ethical values so that they become responsible Engineers.",
      },
    ],
    psos: [
      {
        title: "PSO 1 • E&TC Concepts & Applications",
        detail:
          "Graduates will be able to clearly understand the concepts and various applications in the field of Electronics and Telecommunication Engineering.",
      },
      {
        title: "PSO 2 • Analog & Digital Systems",
        detail:
          "Graduates will be able to apply the fundamentals of electronics in various domains of analog and digital systems.",
      },
      {
        title: "PSO 3 • System Analysis & Project Prototyping",
        detail:
          "Graduates will have the ability to use Electronics and Telecommunication Engineering concepts, to analyze system specifications, and prototype Electronic projects either independently or in a team.",
      },
    ],
    labs: [
      {
        name: "Audio Video Lab",
        description:
          "Equipped for multimedia signal processing, audio/video engineering, and consumer electronics experimentation.",
      },
      {
        name: "Electronics Circuit Lab",
        description:
          "Dedicated analog & digital circuit design, PCB testing, and oscilloscope measurement facility.",
      },
      {
        name: "Power Lab",
        description:
          "Supports power electronics, industrial drives, and energy conversion hardware testing.",
      },
      {
        name: "Communication Lab",
        description:
          "Equipped for analog/digital communication, RF, fiber-optic, and wireless networking experiments.",
      },
    ],
    facultySummary:
      "Led by experienced electronics & power electronics researchers fostering practical hardware innovation and technical paper presentations.",
    facultySpecializations: [
      "VLSI Design & FPGA Prototyping",
      "Embedded Systems & RTOS",
      "Internet of Things (IoT)",
      "Signal Processing & Wireless Telecom",
    ],
    jobProfiles: [
      "Embedded Systems Engineer",
      "VLSI Design Engineer",
      "IoT Solutions Architect",
      "Telecom Network Engineer",
      "Automation Engineer",
      "Software / Firmware Developer",
    ],
    programLink: "/programs/entc",
  },
  {
    slug: "mech",
    shortName: "Mechanical",
    name: "Department of Mechanical Engineering",
    programsOffered: "B.E. in Mechanical Engineering",
    intake: "60 Seats",
    duration: "4 Years (8 Semesters)",
    vision:
      "To be a centre of excellence in Mechanical Engineering education by developing technically competent, innovative, and socially responsible engineers capable of meeting global industrial challenges.",
    mission: [
      "M1: To provide quality technical education through effective teaching-learning practices and hands-on practical training.",
      "M2: To develop students' technical skills, problem-solving abilities, creativity, and innovative thinking.",
      "M3: To promote research, innovation, entrepreneurship, and lifelong learning among students.",
      "M4: To strengthen industry-institute interaction and provide exposure to emerging technologies and industrial practices.",
      "M5: To inculcate professional ethics, teamwork, leadership qualities, and social responsibility among students.",
    ],
    hod: {
      name: "Prof. Jadhav Sachin Zambhar",
      initials: "SJ",
      designation: "Head of Department",
      qualification: "Department of Mechanical Engineering • SPCOE Otur",
      message:
        "It gives me immense pleasure to welcome you to the Department of Mechanical Engineering.",
      messageParagraphs: [
        "It gives me immense pleasure to welcome you to the Department of Mechanical Engineering. Mechanical Engineering is one of the fundamental branches of engineering that plays a vital role in technological advancement, industrial development, and innovation.",
        "Our department is committed to providing quality technical education, practical knowledge, and professional skills to prepare students for the challenges of the modern engineering world. We focus on effective teaching-learning processes, hands-on training, industry interaction, research, innovation, and overall personality development.",
        "Our dedicated and experienced faculty members strive to create a supportive learning environment that encourages creativity, critical thinking, teamwork, and lifelong learning. We also motivate our students to participate in technical activities, workshops, seminars, industrial visits, and various co-curricular and extracurricular activities.",
        "I strongly believe that with dedication, discipline, hard work, and continuous learning, our students will become competent engineers and responsible citizens who contribute positively to society and the nation.",
        "Best wishes for a bright and successful future! — Prof. Jadhav Sachin Zambhar, Head of Department, Department of Mechanical Engineering",
      ],
    },
    peos: [
      {
        title: "PEO 1 • Graduate Study & Practice",
        detail:
          "Vigorously engage in engineering graduate study in engineering practice or in the pursuit of other fields, such as science, law, medicine, business or public policy.",
      },
      {
        title: "PEO 2 • Technical & Societal Solutions",
        detail:
          "Apply their mechanical engineering education to address the full range of technical and societal problems with creativity, imagination, confidence and responsibility.",
      },
      {
        title: "PEO 3 • Leadership",
        detail:
          "Actively seek out positions of leadership within their profession and their community.",
      },
      {
        title: "PEO 4 • Professional Ethics",
        detail:
          "Serve as ambassadors for engineering by exhibiting the highest ethical, professional standards and by communicating the importance and excitement of this dynamic field.",
      },
      {
        title: "PEO 5 • Lifelong Curiosity",
        detail:
          "Retain the intellectual curiosity that motivates lifelong learning and allows for a flexible response to the rapidly evolving challenges of the 21st century.",
      },
      {
        title: "PEO 6 • Real-Time Problem Diagnosis",
        detail:
          "To build capabilities to identify, formulate and diagnose real time issues to accomplish career goals and to cater professional requirements.",
      },
    ],
    psos: [
      {
        title: "PSO 1 • Product Design, Thermal & Manufacturing",
        detail:
          "Graduates of the program will achieve excellence in product design, thermal engineering and manufacturing system by acquiring knowledge in mathematics, science and designing principles.",
      },
      {
        title: "PSO 2 • Real-Life Problem Solving",
        detail:
          "The graduate will be able to analyze, interpret, and provide solutions to real-life mechanical engineering problems.",
      },
      {
        title: "PSO 3 • Multidisciplinary Industry Approach",
        detail:
          "The graduate will develop an approach to solving multidisciplinary problems in manufacturing and allied industries.",
      },
      {
        title: "PSO 4 • Managerial & Ethical Practice",
        detail:
          "Graduates will learn managerial skills to work effectively in a team and in a society by following ethical and environmental practices.",
      },
      {
        title: "PSO 5 • Lifelong Learning",
        detail:
          "Graduate will respond to the demand of the society by engaging in lifelong learning.",
      },
      {
        title: "PSO 6 • Modern Engineering Tools",
        detail:
          "To prepare students to use modern tools effectively to solve real life problems.",
      },
    ],
    labs: [
      {
        name: "Thermo-Fluid Engineering / Industrial Fluid Power Lab",
        description:
          "Equipped for hydraulic, pneumatic, fluid power, and thermodynamic experimentation.",
      },
      {
        name: "Turbomachinery Lab",
        description:
          "Dedicated testing rigs for turbines, pumps, compressors, and fluid energy conversion systems.",
      },
      {
        name: "Thermal and Fluid Engineering Lab-II",
        description:
          "Advanced heat transfer, refrigeration, air conditioning, and IC engine performance setups.",
      },
      {
        name: "Workshop",
        description:
          "Full-scale machining, lathe, welding, fitting, carpentry, and fabrication facilities.",
      },
      {
        name: "Basic Mechanical Engineering Lab",
        description:
          "Foundational laboratory for first-year and second-year mechanical systems and mechanisms.",
      },
      {
        name: "Theory of Machines Lab",
        description:
          "Equipped with kinematics, dynamics, cam-follower, gear train, and vibration testing apparatus.",
      },
    ],
    facultySummary:
      "Experienced mechanical engineering faculty mentoring students in design competitions, industrial consultancy, and core placements.",
    facultySpecializations: [
      "CAD / CAM & Finite Element Analysis",
      "Thermal & Renewable Energy",
      "Manufacturing & Metrology",
      "Mechatronics & Industrial Robotics",
    ],
    jobProfiles: [
      "Design & CAD Engineer",
      "Production & Quality Engineer",
      "Thermal & HVAC Engineer",
      "Robotics & Automation Engineer",
      "Automotive R&D Engineer",
      "Plant Operations Lead",
    ],
    programLink: "/programs/mech",
  },
  {
    slug: "mca",
    shortName: "MCA",
    name: "Department of Master of Computer Applications (MCA)",
    programsOffered: "Master of Computer Applications (MCA)",
    intake: "60 Seats",
    duration: "2 Years (4 Semesters)",
    vision:
      "To be a globally recognized center of excellence in computer applications education, fostering innovation, leadership, and research that contributes to the advancement of technology and society.",
    mission: [
      "To impart high-quality education in computer applications, combining theoretical knowledge with practical expertise to address the evolving demands of the industry.",
      "To cultivate critical thinking, problem-solving skills, and creativity in students through hands-on learning, research projects, and industry collaborations.",
      "To develop well-rounded professionals equipped with the technical, ethical, and leadership skills necessary to thrive in the dynamic field of computer science and engineering.",
      "To contribute to the growth of the IT industry and societal well-being through innovation, entrepreneurship, and continuous learning.",
    ],
    hod: {
      name: "Dr. Monika Dhananjay Rokade",
      initials: "MR",
      designation: "Associate Professor & Head of Department",
      qualification: "Department of MCA • SPCOE Otur",
      message:
        "Through quality education, practical exposure and value-based learning, the Department of Master of Computer Applications strives to produce future-ready professionals equipped to excel in the global IT industry.",
      messageParagraphs: [
        "The Master of Computer Applications (MCA) programme was introduced from the Academic Year 2026–27, reflecting the institution's commitment to expanding quality postgraduate education in Computer Science and Information Technology. Approved by AICTE, New Delhi, and affiliated with Savitribai Phule Pune University (SPPU), Pune, the programme encompasses Software Engineering, Artificial Intelligence, Machine Learning, Data Science, Cloud Computing, Cyber Security, Full-Stack Development, and Mobile Application Development.",
        "The department provides a dynamic learning environment supported by state-of-the-art computing laboratories, advanced software platforms and experienced faculty members. Emphasizing experiential learning, students engage in industry-oriented projects, internships, research activities, coding competitions, workshops, technical seminars, expert lectures and certification programmes.",
        "Committed to academic excellence, innovation and lifelong learning, the Department of Master of Computer Applications fosters research, industry collaboration, leadership and entrepreneurial thinking to produce future-ready professionals for the global IT industry.",
      ],
    },
    peos: [
      {
        title: "PEO 1 • Global Competence & Excellence",
        detail:
          "To prepare globally competent post graduates with enhanced domain knowledge and skills attaining professional excellence and updated with modern technology to provide effective solutions for engineering and research problems.",
      },
      {
        title: "PEO 2 • Ethics & Societal Responsibility",
        detail:
          "To prepare the post graduates to work as committed professionals with strong professional ethics and values, sense of responsibilities, understanding of legal, safety, health, societal, cultural and environmental issues.",
      },
      {
        title: "PEO 3 • Research & Lifelong Learning",
        detail:
          "To prepare motivated post graduates with research attitude, lifelong learning, investigative approach, and multidisciplinary thinking to succeed in careers in industry, academia, and research.",
      },
      {
        title: "PEO 4 • Managerial & Communication Skills",
        detail:
          "To prepare post graduates with strong managerial and communication skills to work effectively as an individual as well as in teams.",
      },
    ],
    psos: [
      {
        title: "PSO 1 • Professional Skills",
        detail:
          "The ability to understand, analyze and develop computer programs in the areas related to algorithms, system software, multimedia, web design, big data analytics, and networking for efficient design of computer-based systems.",
      },
      {
        title: "PSO 2 • Problem-Solving Skills",
        detail:
          "The ability to apply standard practices and strategies in software project development using open-ended programming environments to deliver a quality product for business success.",
      },
      {
        title: "PSO 3 • Successful Career and Entrepreneurship",
        detail:
          "The ability to employ modern computer languages, environments, and platforms in creating innovative career paths to be an entrepreneur, and a zest for higher studies.",
      },
    ],
    labs: [
      {
        name: "Computer Lab",
        description:
          "State-of-the-art computing workstations providing hands-on experience in programming, full-stack development, data science, and cloud platforms.",
      },
      {
        name: "Central Lab",
        description:
          "High-capacity networked computing facility supporting database management, cybersecurity, networking, and enterprise project work.",
      },
      {
        name: "Language Lab",
        description:
          "Dedicated communication, soft-skills, and placement interview preparation studio bridging theory and corporate practice.",
      },
    ],
    facultySummary:
      "Dedicated MCA faculty and T&P mentors guiding students from foundational coding to final corporate placement.",
    facultySpecializations: [
      "Enterprise Java & Full-Stack Web",
      "Python & Data Science",
      "Cloud Architecture & Microservices",
      "Agile Project Management",
    ],
    jobProfiles: [
      "Software Developer",
      "Full-Stack Application Engineer",
      "Cloud & Backend Engineer",
      "QA & Automation Lead",
      "Database & BI Analyst",
      "IT Systems Consultant",
    ],
    programLink: "/programs/mca",
  },
  {
    slug: "fe-sci",
    shortName: "First Year (FE)",
    name: "Department of Applied Sciences & Humanities (First Year)",
    programsOffered: "First Year Engineering Foundation (Semesters I & II)",
    intake: "All B.E. Branches",
    duration: "1 Year (Semesters I & II)",
    vision:
      "To build a strong scientific, mathematical, and ethical foundation for incoming engineering students, ensuring a smooth transition to specialized disciplines.",
    mission: [
      "Teach Engineering Mathematics, Physics, Chemistry, and Mechanics with clarity and real-world engineering context.",
      "Develop foundational programming, communication, and analytical problem-solving skills.",
      "Provide caring 1:15 mentor-mentee support for every first-year student.",
    ],
    hod: {
      name: "Head of Department — Applied Sciences",
      initials: "FE",
      designation: "First Year Engineering Coordinator",
      qualification: "Applied Sciences & Humanities • SPCOE Otur",
      message:
        "We ensure every incoming engineering student transitions smoothly from school to university academics with personal mentorship.",
    },
    peos: [
      {
        title: "PEO 1 • Scientific Foundation",
        detail:
          "Students will master core engineering mathematics, physics, chemistry, and mechanics required for branch studies.",
      },
      {
        title: "PEO 2 • Communication & Computing",
        detail:
          "Students will build technical communication confidence and introductory programming fluency.",
      },
      {
        title: "PEO 3 • Campus Integration",
        detail:
          "Students will adapt smoothly to university life through induction, clubs, and mentor guidance.",
      },
    ],
    psos: [
      {
        title: "PSO 1 • Analytical Problem Solving",
        detail:
          "Ability to apply differential calculus, linear algebra, and physical principles to engineering systems.",
      },
      {
        title: "PSO 2 • Lab & Workshop Readiness",
        detail:
          "Ability to conduct precise laboratory measurements, workshop practices, and technical reporting.",
      },
    ],
    labs: [
      {
        name: "Engineering Physics & Chemistry Labs",
        description:
          "Well-equipped optics, laser, conductivity, and chemical analysis setups for first-year experiments.",
      },
      {
        name: "Language & Basic Computing Lab",
        description:
          "Dedicated communication skills and foundational C/Python programming workstations.",
      },
    ],
    facultySummary:
      "Experienced science, mathematics, and humanities faculty providing personalized academic mentoring and induction support.",
    facultySpecializations: [
      "Engineering Mathematics",
      "Applied Physics & Optics",
      "Engineering Chemistry",
      "Communication Skills & Mechanics",
    ],
    jobProfiles: [
      "Foundation for Computer Engineering",
      "Foundation for AI & Machine Learning",
      "Foundation for E&TC Engineering",
      "Foundation for Mechanical Engineering",
    ],
    programLink: "/info/undergraduate-programs",
  },
  {
    slug: "me-vlsi",
    shortName: "M.E. VLSI",
    name: "Department of M.E. VLSI & Embedded Systems",
    programsOffered: "M.E. in VLSI & Embedded Systems (2025 Pattern)",
    intake: "24 Seats",
    duration: "2 Years (4 Semesters)",
    vision:
      "To develop competent professionals in Electronics & Telecommunication Engineering to face the current and future challenges of technical development.",
    mission: [
      "Impart knowledge and skills of high standards in the field of Electronics and Telecommunication and allied courses.",
      "To promote research activities in association with industry and research organization.",
      "To nurture leadership qualities to serve the society through value based education.",
    ],
    hod: {
      name: "Prof. R. S. Bansode",
      initials: "RB",
      designation: "PG Co-Ordinator • M.E. VLSI & Embedded Systems",
      qualification: "DTE Code: 0632237210 • Est. 2012–13",
      message:
        "In 2012–13, the department began the postgraduate course in 'VLSI and Embedded Systems' specialization, committed to quality training on a solid foundation and encouraging inventiveness.",
      messageParagraphs: [
        "The Department of Electronics and Telecommunication Engineering was established in 2009 with the four-year UG program, and in 2012–13 the department began the postgraduate course in 'VLSI and Embedded Systems' specialization.",
        "The department has phenomenal framework laboratories and assets including advanced software, experienced staff, library and references which consistently prove helpful to our UG and PG students, as well as R&D associations and industries.",
        "We are resolved to give quality training highlighting a solid foundation and encouraging inventiveness under PG Co-Ordinator Prof. R. S. Bansode.",
      ],
    },
    peos: [
      {
        title: "PEO 1 • Scientific & E&TC Foundation",
        detail:
          "Establish a strong base in mathematics, basic sciences, and the fundamental principles of Electronics and Telecommunication Engineering for the students.",
      },
      {
        title: "PEO 2 • Analysis, Design & Innovation",
        detail:
          "Equip students with a comprehensive understanding of Electronics and Telecommunication Engineering, enabling them to comprehend, analyze, design, and innovate practical solutions for real-world challenges.",
      },
      {
        title: "PEO 3 • Communication, Ethics & Careers",
        detail:
          "Foster the development of effective communication skills, teamwork, and professional ethics among students in order to meet employer demands and prepare them for higher studies and successful careers.",
      },
      {
        title: "PEO 4 • Social Responsibility",
        detail:
          "Promote social consciousness and a sense of responsibility among students, creating awareness about their commitment and obligations to society.",
      },
    ],
    psos: [
      {
        title: "PSO 1 • VLSI, Embedded & Signal Processing Competency",
        detail:
          "Ability to exhibit the competency to solve problems related to Electronics & Telecommunications Engineering by applying advanced knowledge in VLSI, Embedded Systems, Signal Processing, Communication and Computing.",
      },
      {
        title: "PSO 2 • State-of-the-Art Hardware & Software Tools",
        detail:
          "Ability to design and analyze Electronics & Telecommunications systems using state-of-the-art hardware and software tools to address the needs of industry and society.",
      },
      {
        title: "PSO 3 • Research & Project-Based Learning",
        detail:
          "Ability to build research and problem-solving attitude through project-based learning to address societal, environmental, health, and safety issues.",
      },
    ],
    labs: [
      {
        name: "PG VLSI & EDA Simulation Lab",
        description:
          "Equipped with industry-grade HDL synthesis, physical design verification, and FPGA hardware kits.",
      },
      {
        name: "Embedded Systems & RTOS Lab",
        description:
          "Dedicated ARM/microcontroller prototyping boards, digital oscilloscopes, and real-time embedded testing rigs.",
      },
      {
        name: "PG Research & Digital Library Hub",
        description:
          "Access to IEEE/Springer technical references, simulation tools, and dissertation mentorship.",
      },
    ],
    facultySummary:
      "Experienced postgraduate faculty and R&D mentors guiding M.E. (2025 Pattern) dissertations, journal publications, and industry projects.",
    facultySpecializations: [
      "CMOS VLSI & Low-Power Design",
      "FPGA & ASIC Verification",
      "Embedded Systems & RTOS",
      "Signal Processing & Cognitive Radio",
    ],
    jobProfiles: [
      "VLSI Design & Verification Engineer",
      "ASIC / RTL Engineer",
      "Embedded Firmware Architect",
      "FPGA Systems Engineer",
      "Semiconductor R&D Specialist",
      "Academic Researcher",
    ],
    programLink: "/programs/me-vlsi",
  },
];
