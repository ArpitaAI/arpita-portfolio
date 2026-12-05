
// Keep project information here. It is easier to update than editing the page layout.

export const projects = [
  {
    id: 1,
    title: 'Driver Behavior Monitoring & Emergency Alert System',
    category: 'AI & Machine Learning',
    type: 'ai',
    icon: '🚗',
    description: 'A real-time AI driver-monitoring system that detects six driver behaviours using YOLO11s, OpenCV and Raspberry Pi.',
    details: 'Developed a real-time driver-monitoring system using YOLO11s, OpenCV and Raspberry Pi 4. It detects six driver behaviours, including eye closure, phone usage and yawning. The approximately 98% detection accuracy is the figure reported in the project CV.',
    tech: ['Python', 'JavaScript', 'YOLO11s', 'OpenCV', 'Raspberry Pi 4'],
    outcome: 'Approximately 98% detection accuracy',
    github: 'https://github.com/ArpitaAI/-Driver-Behaviour-Detection',
    demo: 'https://arpitaai.github.io/-Driver-Behaviour-Detection/'
  },

  {
    id: 2,
    title: 'EuroSAT Land-Cover Classification Using Custom CNN',
    category: 'AI & Machine Learning',
    type: 'ai',
    icon: '🛰️',
    description: 'A custom CNN that classifies satellite images into 10 land-cover categories.',
    details: 'Designed and trained a custom Convolutional Neural Network from scratch using PyTorch and the EuroSAT dataset. The model achieved 94.33% test accuracy and was evaluated using precision, recall, F1-score and a confusion matrix.',
    tech: ['Python', 'PyTorch', 'CNN', 'EuroSAT', 'Matplotlib'],
    outcome: '94.33% test accuracy',
    github: 'https://github.com/ArpitaAI/CVPR-CNN-EuroSAT'
  },

  {
    id: 3,
    title: 'SafeRoute BD – Online Fraud and Cybercrime Reporting System',
    category: 'Software & QA',
    type: 'software',
    icon: '🛡️',
    description: 'A software engineering project for online fraud and cybercrime reporting, system design and quality assurance.',
    details: 'Prepared the project proposal, Software Requirements Specification (SRS) and SDLC model evaluation using Agile Scrum project-planning principles. Developed five system design diagrams: ER, Use Case, Activity, Class and Sequence diagrams. Documented 44 test cases covering major system modules.',
    tech: ['Requirements Engineering', 'Agile (Scrum)', 'SRS', 'UML', 'Test Cases'],
    outcome: '44 documented test cases',
    github: 'https://github.com/ArpitaAI/SafeRoute-BD'
  },

  {
    id: 4,
    title: 'Facebook Management System – Object-Oriented Analysis & Design',
    category: 'Software & QA',
    type: 'software',
    icon: '👥',
    description: 'An OOAD project modeling a Facebook-style social networking system and its main workflows.',
    details: 'Analyzed and documented a social networking system covering user profiles, posts, friend connections, groups, events, messaging, notifications and administrative functions. Designed Class, Activity, Sequence and Statechart diagrams to represent system structure, workflows, object interactions and states.',
    tech: ['OOAD', 'UML Diagrams', 'Requirements Analysis', 'System Design', 'Workflow Modeling'],
    outcome: '4 UML diagrams designed',
    github: 'https://github.com/ArpitaAI/Facebook-Management-System'
  },

  {
    id: 5,
    title: 'Road Accident Data Cleaning & Analysis',
    category: 'Data & Database',
    type: 'data',
    icon: '📊',
    description: 'A data analysis project involving road-accident dataset cleaning, preprocessing and visualization.',
    details: 'Preprocessed and analyzed road accident datasets using R. Performed exploratory data analysis and visualized patterns in accident data using data-manipulation and visualization packages.',
    tech: ['R', 'dplyr', 'tidyr', 'ggplot2'],
    outcome: 'Data cleaning and exploratory analysis',
    github: 'https://github.com/ArpitaAI/road-accident-cleaned-dataset-r'
  },

  {
    id: 6,
    title: 'Police Traffic Offense Management System',
    category: 'Software & Development',
    type: 'software',
    icon: '🚔',
    description: 'A Java Swing application for managing traffic violations, fines and accused-person records.',
    details: 'Developed a Java Swing-based Police Traffic Offense Management System with an interactive graphical user interface, traffic-violation record management, automated fine calculation, event handling and accused-person history tracking using Object-Oriented Programming.',
    tech: ['Java', 'Java Swing', 'OOP', 'GUI Development'],
    outcome: 'Interactive traffic-management application',
    github: 'https://github.com/ArpitaAI/Java-Project/tree/main/JavaProject'
  },

  {
    id: 7,
    title: 'Job Portal – Employer Module',
    category: 'Software & Development',
    type: 'software',
    icon: '💼',
    description: 'An employer-side job portal module with login, dashboard, profile and company-management features.',
    details: 'Developed an employer-side job portal module using PHP and MVC architecture. Implemented employer login, dashboard, profile management, company profiles and AJAX-based functionalities.',
    tech: ['PHP', 'Web Development', 'MVC Architecture', 'AJAX'],
    outcome: 'Employer-side portal functionality',
    github: 'https://github.com/mahmudurmitul/webTec-project-jobPortal'
  },

  {
    id: 8,
    title: 'Course Registration Management System',
    category: 'Data & Database',
    type: 'data',
    icon: '🎓',
    description: 'A database-driven application for managing student information and course enrollment.',
    details: 'Designed and developed a database-driven course registration system to manage student information and course enrollment. Implemented structured record management functionalities for handling course registration and student data.',
    tech: ['MySQL', 'Database Management', 'Database Design', 'Student Records'],
    outcome: 'Structured student and course record management',
    github: "https://github.com/ArpitaAI/Course-Registration-Management-System"
  }
];

export const skillGroups = [
  {
    title: 'Machine Learning & Computer Vision',
    skills: [
      'CNN',
      'Image Classification',
      'YOLO11s',
      'OpenCV',
      'Real-Time Object Detection',
      'Model Training & Evaluation',
      'Image Processing'
    ]
  },
  {
    title: 'Software Testing & QA',
    skills: [
      'Manual Testing',
      'Automation Testing (Basics)',
      'Test Case Design',
      'Bug Reporting',
      'Debugging',
      'SDLC',
      'STLC',
      'Agile Testing'
    ]
  },
  {
    title: 'Data Analysis & Visualization',
    skills: [
      'Data Cleaning',
      'Exploratory Data Analysis',
      'Data Preprocessing',
      'Statistical Analysis',
      'Matplotlib',
      'ggplot2',
      'dplyr',
      'tidyr'
    ]
  },
  {
    title: 'Programming Languages',
    skills: [
      'Python',
      'Java',
      'JavaScript',
      'R',
      'C++',
      'SQL'
    ]
  },
  {
    title: 'Frameworks & Libraries',
    skills: [
      'PyTorch',
      'NumPy',
      'Pandas'
    ]
  },
  {
    title: 'Database & Tools',
    skills: [
      'MySQL',
      'Git',
      'GitHub',
      'Jira',
      'VS Code',
      'Jupyter Notebook',
      'Google Colab',
      'Raspberry Pi',
      'Ubuntu Linux'
    ]
  },
  {
    title: 'Software Development Methodologies',
    skills: [
      'Agile (Scrum)',
      'Waterfall',
      'V-Model'
    ]
  }
];
