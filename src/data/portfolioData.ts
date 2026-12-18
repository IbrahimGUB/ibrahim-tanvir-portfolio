import type {
  HonorAward,
  PortfolioBundle,
  ProfileData,
  Publication,
  ResearchInterest,
  ServiceItem,
  TechnicalArtifact,
  TimelineItem,
} from '@/types/portfolio';

export const PROFILE: ProfileData = {
  id: 'default',
  name: 'Ibrahim Tanvir',
  initials: 'IT',
  headline: 'MS (by Research) Student in Computer Science & Engineering, University of Dhaka (CSEDU)',
  affiliation: 'Green Networking Research Group (GNR) · Dept. of CSE, University of Dhaka',
  location: 'Kazipara, Mirpur, Dhaka 1216, Bangladesh',
  hometown: 'Noakhali, Bangladesh',
  bio: 'Computer Science researcher at the University of Dhaka (CSEDU) investigating Aerial Edge Computing (AEC), Multi-UAV Networks, Edge-Cloud Computing, and privacy-preserving Federated Learning for the Internet of Medical Things (IoMT). Combining Multi-Agent Reinforcement Learning (MADDPG/MAPPO) and Differential Privacy with digital-twin wireless modeling, alongside a sustained commitment to academic mentorship and university teaching.',
  careerObjective:
    'MSc student in Computer Science at the University of Dhaka with a strong foundation in machine learning, data analysis, and Python programming. Aspiring to contribute to academia as a CS lecturer, combining hands-on research experience in edge computing and AI with a demonstrated passion for teaching, mentoring, and fostering student development.',
  primaryEmail: 'ibrahimtanvir680@gmail.com',
  institutionalEmailPlaceholder: 'ibrahim-2023318326@cs.du.ac.bd',
  phone: '+880 1648-094706',
  avatarUrl: '/images/ibrahim-tanvir.jpg',
  cvPdfUrl: '',
  links: {
    googleScholar: 'https://scholar.google.com/scholar?q=%22Ibrahim+Tanvir%22+%22University+of+Dhaka%22',
    researchGate: 'https://www.researchgate.net/profile/Ibrahim-Tanvir',
    linkedin: 'https://linkedin.com/in/ibrahim-tanvir',
    github: 'https://github.com/IbrahimTanvir',
  },
  teachingCourses: [
    {
      code: 'CSE · Core',
      title: 'Data Structures & Algorithms',
      level: 'Undergraduate',
      focus: 'Graph algorithms, dynamic programming, complexity analysis, and competitive problem-solving.',
    },
    {
      code: 'CSE · AI/ML',
      title: 'Machine Learning & Deep Learning',
      level: 'Undergraduate / Graduate',
      focus: 'Ensemble methods, CNNs, Graph Neural Networks, Transformers, and Deep Reinforcement Learning.',
    },
    {
      code: 'CSE · Systems',
      title: 'Computer Networks & Wireless Communications',
      level: 'Undergraduate',
      focus: 'Protocol stacks, mobile edge computing, multi-UAV networking, and energy-aware routing.',
    },
    {
      code: 'CSE · Foundations',
      title: 'Database Systems & Object-Oriented Programming',
      level: 'Undergraduate',
      focus: 'Relational modeling, SQL/NoSQL architectures, Python/Java engineering, and software design.',
    },
  ],
  languages: [
    { name: 'Bengali', level: 'Native' },
    { name: 'English', level: 'Proficient' },
    { name: 'Hindi', level: 'Conversational' },
    { name: 'Arabic', level: 'Basic' },
  ],
  skills: [
    { group: 'Languages', items: ['Python', 'Java', 'C', 'Shell Script', 'TypeScript / JS'] },
    {
      group: 'ML & Research',
      items: ['Deep Reinforcement Learning', 'Transformers / GNNs', 'TensorFlow', 'Scikit-learn', 'MATLAB', 'WEKA'],
    },
    {
      group: 'Data & Visualization',
      items: ['Pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'Power BI'],
    },
    {
      group: 'Systems & Tooling',
      items: ['LaTeX', 'GitHub', 'Linux', 'Cisco Packet Tracer', 'React.js', 'Node.js', 'MySQL', 'MongoDB'],
    },
  ],
  earlyEducation: [
    {
      degree: 'HSC (Science)',
      institution: 'Noakhali Government College',
      year: '2017–18',
      gpa: '4.08 / 5.00',
    },
    {
      degree: 'SSC / Dakhil (Science)',
      institution: 'Eklashpur Fazil Madrasha',
      year: '2015–16',
      gpa: '5.00 / 5.00',
    },
  ],
  references: [
    {
      name: 'Prof. Dr. Md. Abdur Razzaque',
      title: 'Professor & Chairman, Dept. of CSE',
      institution: 'University of Dhaka',
      email: 'razzaque@du.ac.bd',
      phone: '+880 1552-314586',
    },
    {
      name: 'Mr. Palash Roy',
      title: 'Lecturer, Dept. of CSE',
      institution: 'University of Dhaka',
      email: 'palash@cse.du.ac.bd',
      phone: '+880 1846-869580',
    },
  ],
};

export const RESEARCH_INTERESTS: ResearchInterest[] = [
  {
    id: 'aec',
    label: 'Aerial Edge Computing (AEC)',
    shortLabel: 'Aerial Edge Computing',
    description:
      'Digital-twin-assisted aerial-terrestrial compute architectures enabling low-latency edge intelligence over dynamic topologies.',
    keywords: ['Digital Twin', 'Edge-Cloud Computing', 'Air-Ground MEC'],
    sortOrder: 1,
  },
  {
    id: 'multi-uav',
    label: 'Multi-UAV Networks',
    shortLabel: 'Multi-UAV Networks',
    description:
      'Cooperative multi-agent coordination, 3D trajectory planning, and interference-aware swarming for UAV-mounted edge servers.',
    keywords: ['Multi-Agent RL', 'MADDPG / MAPPO', 'Trajectory Design'],
    sortOrder: 2,
  },
  {
    id: 'offloading',
    label: 'Intelligent Task Offloading',
    shortLabel: 'Intelligent Task Offloading',
    description:
      'Joint latency- and energy-optimal computation offloading and resource allocation via attention-augmented reinforcement learning.',
    keywords: ['Latency-Energy Tradeoff', 'Gated Transformer', 'Dual-Criterion Routing'],
    sortOrder: 3,
  },
  {
    id: 'federated',
    label: 'Federated & Distributed Learning',
    shortLabel: 'Federated & Distributed Learning',
    description:
      'Hierarchical Split Federated Learning (HASFL) across Edge-Cloud Computing tiers (IoMTs -> Smartphone -> Fog -> Cloud), combining MAPPO dual-criterion routing with TEE, Adaptive Differential Privacy, and FastSecAgg.',
    keywords: ['IoMT', 'Federated Learning', 'Differential Privacy', 'Edge-Cloud Computing'],
    sortOrder: 4,
  },
  {
    id: 'wireless',
    label: 'Wireless Communications',
    shortLabel: 'Wireless Communications',
    description:
      'Air-to-ground (A2G) channel modeling, spectral efficiency, and sustainable communication protocols for Industry 5.0.',
    keywords: ['A2G Links', 'Green Networking', 'Sustainable 6G'],
    sortOrder: 5,
  },
];

export const PUBLICATIONS: Publication[] = [
  {
    id: 'vehcom-2026',
    year: 2026,
    venueShort: 'Vehicular Communications',
    venueFull: 'Vehicular Communications (Elsevier), Vol. 58, 101005, ISSN 2214-2096',
    venueCategory: 'Journal',
    title:
      'A gated transformer MADDPG algorithm for latency and energy aware task offloading in digital twinning Aerial edge computing',
    authors: [
      'Md. Abdullah Al Sami',
      'Ibrahim Tanvir',
      'Palash Roy',
      'Md. Abdur Razzaque',
      'Md Rafiul Hassan',
      'Mohammad Mehedi Hassan',
    ],
    highlightedAuthors: ['Ibrahim Tanvir', 'Md. Abdullah Al Sami', 'Md. Abdur Razzaque'],
    citationDetails: 'Volume 58, 2026, 101005, ISSN 2214-2096',
    doi: '10.1016/j.vehcom.2026.101005',
    doiUrl: 'https://www.sciencedirect.com/science/article/abs/pii/S2214209626000070',
    pdfUrl: 'https://papers.ssrn.com/sol3/papers.cfm?abstract_id=5605973',
    mediaUrl: 'https://www.researchgate.net/publication/396573417_A_Gated_Transformer_MADDPG_Algorithm_for_Latency_and_Energy_Aware_Task_Offloading_in_Digital_Twinning_Aerial_Edge_Computing',
    abstract:
      'Investigates joint latency- and energy-aware computation offloading across digital-twin-assisted Aerial Edge Computing (AEC) architectures (GLEMATO). Introduces a Gated Transformer-augmented Multi-Agent Deep Deterministic Policy Gradient (MADDPG) formulation to capture temporal state dependencies and coordinate multi-UAV trajectory and offloading decisions under dynamic wireless channel conditions, achieving 21.8% lower average energy, 23.3% lower service latency, and up to 26.5% higher task completion ratio.',
    interestIds: ['aec', 'multi-uav', 'offloading', 'wireless'],
    bibtex: `@article{sami2026gated,
  title={A gated transformer MADDPG algorithm for latency and energy aware task offloading in digital twinning Aerial edge computing},
  author={Sami, Md. Abdullah Al and Tanvir, Ibrahim and Roy, Palash and Razzaque, Md. Abdur and Hassan, Md Rafiul and Hassan, Mohammad Mehedi},
  journal={Vehicular Communications},
  volume={58},
  pages={101005},
  year={2026},
  issn={2214-2096},
  publisher={Elsevier},
  doi={10.1016/j.vehcom.2026.101005}
}`,
    sortOrder: 1,
  },
  {
    id: 'compas-2026',
    year: 2026,
    venueShort: 'IEEE COMPAS',
    venueFull: 'IEEE International Conference on Computing, Applications and Systems (COMPAS)',
    venueCategory: 'Conference',
    title:
      'A Leak-Free Dual-Stream Graph and Sequence Fusion Framework for Smart Contract Vulnerability Detection',
    authors: ['Ibrahim Tanvir', 'Khan Md. Sadbin Rifat', 'Prof. Dr. Md. Mamun-Or-Rashid'],
    highlightedAuthors: ['Ibrahim Tanvir'],
    citationDetails: 'IEEE COMPAS 2026 (Accepted)',
    statusNote: 'Lead Author · Accepted',
    abstract:
      'Presents a leak-free dual-stream neural architecture that fuses structural control- and data-flow graph representations with sequential source/bytecode embeddings to detect smart contract vulnerabilities while preventing train-test data leakage.',
    interestIds: ['federated'],
    bibtex: `@inproceedings{tanvir2026leakfree,
  title={A Leak-Free Dual-Stream Graph and Sequence Fusion Framework for Smart Contract Vulnerability Detection},
  author={Tanvir, Ibrahim and Rifat, Khan Md. Sadbin and Mamun-Or-Rashid, Md.},
  booktitle={IEEE International Conference on Computing, Applications and Systems (COMPAS)},
  year={2026},
  note={Accepted}
}`,
    sortOrder: 2,
  },
  {
    id: 'arxiv-2026',
    year: 2026,
    venueShort: 'arXiv',
    venueFull: 'arXiv Preprint arXiv:2601.04352',
    venueCategory: 'Preprint',
    title:
      'Comparative Analysis of Custom CNN Architectures versus Pre-trained Models and Transfer Learning: A Study on Five Bangladesh Datasets',
    authors: ['I. Tanvir', 'A. Ruslan', 'S. Solaiman'],
    highlightedAuthors: ['I. Tanvir'],
    citationDetails: 'arXiv:2601.04352, 2026',
    doi: '10.48550/arXiv.2601.04352',
    doiUrl: 'https://doi.org/10.48550/arXiv.2601.04352',
    statusNote: 'Lead Author',
    abstract:
      'Systematically benchmarks bespoke convolutional neural network topologies against ImageNet pre-trained backbones and transfer learning pipelines across five region-specific benchmark datasets from Bangladesh, examining accuracy, convergence stability, and parameter efficiency.',
    interestIds: ['federated'],
    bibtex: `@misc{tanvir2026comparative,
  title={Comparative Analysis of Custom CNN Architectures versus Pre-trained Models and Transfer Learning: A Study on Five Bangladesh Datasets},
  author={Tanvir, Ibrahim and Ruslan, A. and Solaiman, S.},
  year={2026},
  eprint={2601.04352},
  archivePrefix={arXiv},
  primaryClass={cs.CV},
  doi={10.48550/arXiv.2601.04352}
}`,
    sortOrder: 3,
  },
  {
    id: 'ssrn-2025',
    year: 2025,
    venueShort: 'SSRN',
    venueFull: 'SSRN Electronic Journal',
    venueCategory: 'Preprint',
    title:
      'A Comparative Analysis of Price Inflation in Perishable and Non-Perishable Foods: Machine Learning-Based Forecasting Using Ensemble Models',
    authors: ['M. Rafid', 'T. M. Mahir', 'T. Afia', 'I. Tanvir'],
    highlightedAuthors: ['I. Tanvir'],
    citationDetails: 'SSRN Electronic Journal, 2025',
    doi: '10.2139/ssrn.5389344',
    doiUrl: 'https://doi.org/10.2139/ssrn.5389344',
    abstract:
      'Evaluates gradient-boosted and bagging ensemble learning models for forecasting commodity price volatility across perishable versus non-perishable agricultural food categories, highlighting structural seasonality and error sensitivity.',
    interestIds: ['federated'],
    bibtex: `@article{rafid2025comparative,
  title={A Comparative Analysis of Price Inflation in Perishable and Non-Perishable Foods: Machine Learning-Based Forecasting Using Ensemble Models},
  author={Rafid, M. and Mahir, T. M. and Afia, T. and Tanvir, Ibrahim},
  journal={SSRN Electronic Journal},
  year={2025},
  doi={10.2139/ssrn.5389344}
}`,
    sortOrder: 4,
  },
  {
    id: 'sti-2024',
    year: 2024,
    venueShort: 'IEEE STI',
    venueFull: '6th International Conference on Sustainable Technologies for Industry 5.0 (STI)',
    venueCategory: 'Conference',
    title:
      'Energy and latency-aware optimal task allocation in edge computing assisted multi-UAV system',
    authors: [
      'M. A. Al Sami',
      'I. Tanvir',
      'M. A. T. Siddique',
      'P. Roy',
      'M. A. Razzaque',
      'M. A. Rahaman',
    ],
    highlightedAuthors: ['I. Tanvir', 'M. A. Al Sami', 'M. A. Razzaque'],
    citationDetails: '2024, pp. 1–6',
    doi: '10.1109/STI64222.2024.10951062',
    doiUrl: 'https://doi.org/10.1109/STI64222.2024.10951062',
    mediaUrl: 'https://cse.green.edu.bd/news/green-university-students-awarded-best-paper-at-sti-2024-conference',
    award: 'Best Paper Award · IEEE STI 2024',
    abstract:
      'Formulates a joint energy-consumption and end-to-end latency optimization framework for computation task allocation across edge-assisted multi-UAV swarms. Balances onboard propulsion and computation energy budgets with heterogeneous service deadlines across wireless A2G links.',
    interestIds: ['aec', 'multi-uav', 'offloading', 'wireless'],
    bibtex: `@inproceedings{sami2024energy,
  title={Energy and latency-aware optimal task allocation in edge computing assisted multi-UAV system},
  author={Al Sami, M. A. and Tanvir, Ibrahim and Siddique, M. A. T. and Roy, P. and Razzaque, M. A. and Rahaman, M. A.},
  booktitle={2024 6th International Conference on Sustainable Technologies for Industry 5.0 (STI)},
  pages={1--6},
  year={2024},
  organization={IEEE},
  doi={10.1109/STI64222.2024.10951062},
  note={Best Conference Paper Award}
}`,
    sortOrder: 5,
  },
];

export const TIMELINE_ITEMS: TimelineItem[] = [
  {
    id: 'du-msc',
    category: 'Education',
    period: '2025 — 2026 (Ongoing)',
    title: 'M.S. (by Research) in Computer Science & Engineering',
    institution: 'University of Dhaka (CSEDU)',
    location: 'Dhaka, Bangladesh',
    metric: 'GPA: 3.67 / 4.00',
    supervisor: 'Prof. Dr. Md. Abdur Razzaque (Professor & Chairman, Dept. of CSE)',
    thesisPlaceholder:
      'A Privacy and Criticality-Aware Routing Engine for Hierarchical Split Federated Learning in IoMT',
    courseworkPlaceholder:
      'Neural Network, Machine Learning & Data Mining, Wireless Mesh Networking, Cloud Computing, Network Performance Analysis',
    highlights: [
      'Thesis (HASFL): Four-tier Hierarchical Split Federated Learning for IoMT using PSS/CS Dual-Criterion MAPPO routing, Edge alarms vs. Cloud LLM explanations, and TEE + Adaptive Differential Privacy + FastSecAgg (PTB-XL ECG: ~0.778 F1; reconstruction PSNR reduced from 45.70 dB to -5.15 dB at epsilon = 0.10).',
      'Co-authored journal article in Vehicular Communications (Elsevier, 2026) and accepted paper at IEEE COMPAS 2026.',
    ],
    sortOrder: 1,
  },
  {
    id: 'gnr-du',
    category: 'Research',
    period: 'Mar 2025 — Present',
    title: 'Student Researcher',
    institution: 'Green Networking Research Group (GNR), University of Dhaka',
    location: 'Dhaka, Bangladesh',
    supervisor: 'Prof. Dr. Md. Abdur Razzaque',
    highlights: [
      'Designing Transformer-augmented MADDPG policies for collaborative UAV trajectory and computation offloading.',
      'Investigating energy-sustainable wireless edge architectures and dual-stream graph/sequence learning frameworks.',
    ],
    sortOrder: 2,
  },
  {
    id: 'csegub-research',
    category: 'Research',
    period: 'Nov 2023 — Feb 2025',
    title: 'Student Researcher',
    institution: 'Green Computing and Communication Lab, CSEGUB',
    location: 'Dhaka, Bangladesh',
    supervisor: 'Prof. Dr. Md. Abdur Razzaque & Mr. Palash Roy',
    highlights: [
      'Formulated optimal task allocation strategies for edge-assisted multi-UAV systems.',
      'Awarded Best Conference Paper at the 6th IEEE STI (2024) for latency- and energy-aware multi-UAV offloading.',
    ],
    sortOrder: 3,
  },
  {
    id: 'nexttech-intern',
    category: 'Industry',
    period: 'Oct 2024 — Dec 2024',
    title: 'Web Developer Intern',
    institution: 'Nexttech Limited',
    location: 'Dhaka, Bangladesh',
    highlights: [
      'Engineered DineMaster — Food for Life, a full-stack MERN (MongoDB, Express.js, React.js, Node.js) web application.',
      'Built responsive RESTful workflows, authentication, and data-backed management interfaces.',
    ],
    sortOrder: 4,
  },
  {
    id: 'gub-bsc',
    category: 'Education',
    period: '2021 — 2024',
    title: 'B.Sc. in Computer Science & Engineering',
    institution: 'Green University of Bangladesh (GUB)',
    location: 'Dhaka, Bangladesh',
    metric: 'CGPA: 3.83 / 4.00',
    supervisor: 'Prof. Dr. Md. Abdur Razzaque & Mr. Palash Roy (Undergraduate Research)',
    courseworkPlaceholder:
      'Machine Learning, Artificial Intelligence, Data Mining, Data Structure & Algorithms, Computer Networking, Database Management System, Web Engineering',
    highlights: [
      "4× Vice-Chancellor's Award recipient (Spring 2023, Fall 2023, Spring 2024, Fall 2024) and 2× Dean's Award recipient.",
      'Organizing Secretary (3 consecutive terms) at Green University Computer Club (GUCC) & Mentor Advisor at GUSMP.',
    ],
    sortOrder: 5,
  },
];

export const HONORS_AWARDS: HonorAward[] = [
  {
    id: 'sti-best-paper',
    year: '2024',
    title: 'Best Conference Paper Award',
    organization: '6th IEEE International Conference on Sustainable Technologies for Industry 5.0 (STI)',
    tag: 'Research Honor',
    featured: true,
    referenceUrl: 'https://cse.green.edu.bd/news/green-university-students-awarded-best-paper-at-sti-2024-conference',
    sortOrder: 1,
  },
  {
    id: 'vc-award',
    year: '2023–2024',
    title: "Vice-Chancellor's Award (4× Terms)",
    organization: 'Green University of Bangladesh (Spring 2023, Fall 2023, Spring 2024, Fall 2024)',
    tag: 'Academic Merit',
    sortOrder: 2,
  },
  {
    id: 'poster-winner',
    year: '2024',
    title: 'Winner — Poster Presentation (Senior Category)',
    organization: 'GUB CSE Carnival 2024',
    tag: 'Research Poster',
    sortOrder: 3,
  },
  {
    id: 'data-hackathon',
    year: '2024',
    title: '1st Runner-Up (2nd Place) — Data Hackathon',
    organization: 'Comilla University IT Fest / CSE Carnival 2024 (Team Byte of the Freedom)',
    tag: 'Data Science',
    referenceUrl: 'https://cse.green.edu.bd/news/byte-of-the-freedom-secures-2nd-place-in-data-hackathon',
    sortOrder: 4,
  },
  {
    id: 'idea-showcasing',
    year: '2024',
    title: '1st Runner-Up — Project Idea Showcasing',
    organization: 'GUB CSE Carnival 2024',
    tag: 'Innovation',
    sortOrder: 5,
  },
  {
    id: 'deans-award',
    year: '2021–2022',
    title: "Dean's Award (2× Terms)",
    organization: 'Green University of Bangladesh (Spring 2021, Fall 2022)',
    tag: 'Academic Merit',
    sortOrder: 6,
  },
  {
    id: 'battle-of-brains',
    year: '2021',
    title: '5th Position — Battle of Brains',
    organization: 'GUB Admission Exam & EEE Contest',
    tag: 'Competition',
    sortOrder: 7,
  },
];

export const LEADERSHIP_SERVICE: ServiceItem[] = [
  {
    id: 'gucc-org-sec',
    role: 'Organizing Secretary (3 Consecutive Terms)',
    organization: 'Green University Computer Club (GUCC)',
    period: 'Jan 2023 — Mar 2025',
    description:
      'Directed technical seminars, Inter-Department Programming Contests (IDPC Spring 2023 & Spring 2024), and student developer initiatives.',
    sortOrder: 1,
  },
  {
    id: 'gusmp-advisor',
    role: 'Mentor Advisor',
    organization: 'Green University Student Mentorship Program (GUSMP), Dept. of CSE',
    period: 'Jul 2024 — Jan 2025',
    description:
      'Advised departmental mentor cohorts on student onboarding, academic advising frameworks, and peer-support operations.',
    sortOrder: 2,
  },
  {
    id: 'gusmp-mentor',
    role: 'Student Mentor (3 Consecutive Terms)',
    organization: 'Green University Student Mentorship Program (GUSMP)',
    period: 'Jan 2023 — Jun 2024',
    description:
      'Provided structured academic and personal mentorship to 150+ incoming freshmen (221-batch students) and organized orientation programs.',
    sortOrder: 3,
  },
  {
    id: 'icpc-sti-vol',
    role: 'Conference & Contest Volunteer & Presenter',
    organization: 'ICPC Asia Dhaka Regional (2022) · IEEE STI (2023, 2024) · ICMEAS (2025) · DU Clean Power Symposium (2025)',
    period: '2022 — 2025',
    description:
      'Volunteered at ICPC Asia Dhaka Regional Contest and 5th IEEE STI; presented peer-reviewed research at 6th IEEE STI, 3rd ICMEAS, and BUET CSE Fest.',
    sortOrder: 4,
  },
];

export const TECHNICAL_ARTIFACTS: TechnicalArtifact[] = [
  {
    id: 'dt-aec-maddpg',
    title: 'GLEMATO: Gated-Transformer MADDPG for Digital-Twin AEC',
    category: 'Research Artifact',
    span: 'wide',
    summary:
      'Custom OpenAI Gym multi-agent reinforcement learning environment modeling digital-twin synchronization, 3D multi-UAV trajectories, air-to-ground wireless channels, and joint latency-energy task offloading. Outperforms baselines with 21.8% lower average energy, 23.3% lower service latency, and up to 26.5% higher task completion ratio.',
    methodology:
      'Gated Transformer temporal encoder paired with centralized-training decentralized-execution (CTDE) MADDPG actors (no public repository released yet).',
    stack: ['Python', 'OpenAI Gym', 'Multi-Agent DRL', 'Digital Twin', 'A2G Channel Sim'],
    repoUrl: 'https://www.sciencedirect.com/science/article/abs/pii/S2214209626000070',
    repoStatus: 'ScienceDirect Article',
    secondaryUrl: 'https://papers.ssrn.com/sol3/papers.cfm?abstract_id=5605973',
    secondaryLabel: 'SSRN Preprint',
    relatedPaperId: 'vehcom-2026',
    sortOrder: 1,
  },
  {
    id: 'uav-task-allocator',
    title: 'Energy & Latency-Aware Multi-UAV Task Allocator',
    category: 'Research Artifact',
    summary:
      'Simulation & optimization benchmark for edge-computing-assisted multi-UAV task allocation, minimizing weighted user delay and UAV propulsion/compute energy.',
    methodology: 'Convex/iterative decomposition baseline compared against learning-assisted allocation.',
    stack: ['Python', 'NumPy', 'Wireless Optimization', 'Multi-UAV'],
    repoStatus: 'IEEE STI 2024 Best Paper Artifact',
    relatedPaperId: 'sti-2024',
    sortOrder: 2,
  },
  {
    id: 'smart-contract-fusion',
    title: 'Dual-Stream Graph & Sequence Vulnerability Auditor',
    category: 'Research Artifact',
    summary:
      'Leak-free vulnerability detection pipeline fusing contract control/data-flow graphs with token sequence representations for automated auditing.',
    methodology: 'Strict repository-level split isolation preventing clone leakage across dual encoders.',
    stack: ['Python', 'Graph Neural Nets', 'Sequence Fusion', 'Security'],
    repoStatus: 'IEEE COMPAS 2026 (Accepted)',
    relatedPaperId: 'compas-2026',
    sortOrder: 3,
  },
  {
    id: 'ai-photo-enhancer',
    title: 'AI-Powered Photo Enhancer',
    category: 'Applied ML',
    summary:
      'End-to-end neural image restoration and upscaling web utility combining TensorFlow inference with OpenCV pre/post-processing and a Flask API.',
    methodology: 'Self-initiative applied deep learning deployment.',
    stack: ['Python', 'TensorFlow', 'OpenCV', 'Flask', 'NumPy'],
    repoUrl: 'https://github.com/IbrahimTanvir',
    repoStatus: 'github.com/IbrahimTanvir',
    sortOrder: 4,
  },
  {
    id: 'coffee-sales-eda',
    title: 'Coffee Shop Sales Trend EDA & Forecasting',
    category: 'Applied ML',
    summary:
      'Exploratory data analysis and predictive forecasting dashboard built for the Comilla University IT Fest Data Hackathon (1st Runner-Up).',
    methodology: 'Feature engineering over temporal transaction logs with ensemble regressors.',
    stack: ['Python', 'Scikit-learn', 'Pandas', 'Seaborn', 'Flask'],
    repoUrl: 'https://github.com/IbrahimTanvir',
    repoStatus: 'Data Hackathon 1st Runner-Up',
    sortOrder: 5,
  },
  {
    id: 'crop-cryptolock',
    title: 'Smart Crop Classifier & CryptoLock Suite',
    category: 'Systems & Web',
    summary:
      'Dual academic implementations: supervised crop productivity classification (Scikit-learn/WEKA) and an interactive cryptography visualization platform.',
    methodology: 'Comparative classifier benchmarking & browser-based cipher visualization.',
    stack: ['Python', 'Scikit-learn', 'WEKA', 'JavaScript', 'Socket/MySQL'],
    repoUrl: 'https://github.com/IbrahimTanvir',
    repoStatus: 'github.com/IbrahimTanvir',
    sortOrder: 6,
  },
];

export const DEFAULT_PORTFOLIO_BUNDLE: PortfolioBundle = {
  source: 'fallback',
  profile: PROFILE,
  researchInterests: RESEARCH_INTERESTS,
  publications: PUBLICATIONS,
  timelineItems: TIMELINE_ITEMS,
  honorsAwards: HONORS_AWARDS,
  leadershipService: LEADERSHIP_SERVICE,
  technicalArtifacts: TECHNICAL_ARTIFACTS,
};
