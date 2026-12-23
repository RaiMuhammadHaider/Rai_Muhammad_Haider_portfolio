/* Change this file to get your personal Porfolio */

// Website related settings
const settings = {
  isSplash: false, // Change this to true to show the 5-second splash screen first.
};

//SEO Related settings
const seo = {
  title: "Rai Muhammad Haider | Full Stack Developer",
  description:
    "Full stack developer building web apps with React, Next.js, TypeScript and NestJS, plus cloud and machine learning work. Rai Muhammad Haider's portfolio.",
  og: {
    title: "Rai Muhammad Haider | Full Stack Developer",
    type: "website",
    url: "https://raimhaider.vercel.app",
  },
};

//Home Page
const greeting = {
  title: "Rai Muhammad Haider",
  logo_name: "RaiMuhammadHaider",
  nickname: "",
  role: "Full Stack Developer",
  highlights: [
    { label: "Latest role", value: "Full Stack Developer at IntelliCode Tech" },
    { label: "Education", value: "BSCS, University of Agriculture Faisalabad" },
    { label: "Open source", value: "GitHub contributor since 2019" },
    {
      label: "Core stack",
      value: "React, Next.js, TypeScript, Node.js, PostgreSQL",
    },
  ],
  subTitle:
    "Full stack developer who builds production web apps with React, Next.js, TypeScript and NestJS. I take a feature from database and API to frontend and deployment, with tests and CI so it keeps working after release.",
  resumeLink:
    "https://drive.google.com/file/d/1VgivyWEGMvZjBIkajwdvVGus0AsiBXqa/view?usp=sharing",
  githubProfile: "https://github.com/RaiMuhammadHaider",
  portfolio_repository:
    "https://github.com/RaiMuhammadHaider/Rai_Muhammad_Haider_portfolio",
};

const socialMediaLinks = [
  {
    name: "Github",
    link: "https://github.com/RaiMuhammadHaider",
    fontAwesomeIcon: "fa-github", // Reference https://fontawesome.com/icons/github?style=brands
    backgroundColor: "#181717", // Reference https://simpleicons.org/?q=github
  },
  {
    name: "LinkedIn",
    link: "https://www.linkedin.com/in/raimuahmmadhaider/",
    fontAwesomeIcon: "fa-linkedin-in",
    backgroundColor: "#0077B5",
  },

  {
    name: "Gmail",
    link: "mailto:raideploy@gmail.com",
    fontAwesomeIcon: "fa-google", // Reference https://fontawesome.com/icons/google?style=brands
    backgroundColor: "#D14836", // Reference https://simpleicons.org/?q=gmail
  },
  {
    name: "X-Twitter",
    link: "https://x.com/RaiMHaider",
    fontAwesomeIcon: "fa-x-twitter",
    backgroundColor: "#000000", // Reference https://simpleicons.org/?q=x
  },
  {
    name: "Facebook",
    link: "https://www.facebook.com/alihaiderrsharif/",
    fontAwesomeIcon: "fa-facebook-f", // Reference https://fontawesome.com/icons/facebook-f?style=brands
    backgroundColor: "#1877F2", // Reference https://simpleicons.org/?q=facebook
  },
  {
    name: "Instagram",
    link: "https://www.instagram.com/alihaiderrsharif/",
    fontAwesomeIcon: "fa-instagram", // Reference https://fontawesome.com/icons/instagram?style=brands
    backgroundColor: "#E4405F", // Reference https://simpleicons.org/?q=instagram
  },
];

const skills = {
  data: [
    {
      title: "Data Science & AI",
      fileName: "DataScienceImg",
      skills: [
        "⚡ Developing highly scalable production ready models for various deeplearning and statistical use cases",
        "⚡ Experience of working with Computer Vision and NLP projects",
        "⚡ Complex quantitative modelling for dynamic forecasting and time series analysis",
      ],
      softwareSkills: [
        {
          skillName: "Tensorflow",
          fontAwesomeClassname: "logos-tensorflow",
          style: {
            backgroundColor: "transparent",
          },
        },
        {
          skillName: "Keras",
          fontAwesomeClassname: "simple-icons:keras",
          style: {
            backgroundColor: "white",
            color: "#D00000",
          },
        },
        {
          skillName: "PyTorch",
          fontAwesomeClassname: "logos-pytorch",
          style: {
            backgroundColor: "transparent",
          },
        },
        {
          skillName: "Python",
          fontAwesomeClassname: "ion-logo-python",
          style: {
            backgroundColor: "transparent",
            color: "#3776AB",
          },
        },
        {
          skillName: "Deeplearning",
          imageSrc: "deeplearning_ai_logo.png",
        },
      ],
    },
    {
      title: "Full Stack Development",
      fileName: "FullStackImg",
      skills: [
        "⚡ Building responsive website front end using React-Redux",
        "⚡ Developing mobile applications using Flutter, React Native and solo android apps using Kotlin",
        "⚡ Creating application backend in Node, Express & Flask",
      ],
      softwareSkills: [
        {
          skillName: "HTML5",
          fontAwesomeClassname: "simple-icons:html5",
          style: {
            color: "#E34F26",
          },
        },
        {
          skillName: "CSS3",
          fontAwesomeClassname: "fa-css3",
          style: {
            color: "#1572B6",
          },
        },
        {
          skillName: "Sass",
          fontAwesomeClassname: "simple-icons:sass",
          style: {
            color: "#CC6699",
          },
        },
        {
          skillName: "JavaScript",
          fontAwesomeClassname: "simple-icons:javascript",
          style: {
            backgroundColor: "#000000",
            color: "#F7DF1E",
          },
        },
        {
          skillName: "ReactJS",
          fontAwesomeClassname: "simple-icons:react",
          style: {
            color: "#61DAFB",
          },
        },
        {
          skillName: "NodeJS",
          fontAwesomeClassname: "devicon-plain:nodejs-wordmark",
          style: {
            color: "#339933",
          },
        },
        {
          skillName: "NPM",
          fontAwesomeClassname: "simple-icons:npm",
          style: {
            color: "#CB3837",
          },
        },
        {
          skillName: "Yarn",
          fontAwesomeClassname: "simple-icons:yarn",
          style: {
            color: "#2C8EBB",
          },
        },
        {
          skillName: "Gatsby",
          fontAwesomeClassname: "simple-icons:gatsby",
          style: {
            color: "#663399",
          },
        },
        {
          skillName: "Flutter",
          fontAwesomeClassname: "simple-icons:flutter",
          style: {
            color: "#02569B",
          },
        },
      ],
    },
    {
      title: "Cloud Infra-Architecture",
      fileName: "CloudInfraImg",
      skills: [
        "⚡ Experience working on multiple cloud platforms",
        "⚡ Hosting and maintaining websites on virtual machine instances along with integration of databases",
        "⚡ Deploying deep learning models on cloud to use on mobile devices",
        "⚡ Setting up streaming jobs from DB to Server or vice-versa on GCP and AWS",
      ],
      softwareSkills: [
        {
          skillName: "GCP",
          fontAwesomeClassname: "simple-icons:googlecloud",
          style: {
            color: "#4285F4",
          },
        },
        {
          skillName: "AWS",
          fontAwesomeClassname: "simple-icons:amazonaws",
          style: {
            color: "#FF9900",
          },
        },
        {
          skillName: "Azure",
          fontAwesomeClassname: "simple-icons:microsoftazure",
          style: {
            color: "#0089D6",
          },
        },
        {
          skillName: "Firebase",
          fontAwesomeClassname: "simple-icons:firebase",
          style: {
            color: "#FFCA28",
          },
        },
        {
          skillName: "PostgreSQL",
          fontAwesomeClassname: "simple-icons:postgresql",
          style: {
            color: "#336791",
          },
        },
        {
          skillName: "MongoDB",
          fontAwesomeClassname: "simple-icons:mongodb",
          style: {
            color: "#47A248",
          },
        },
        {
          skillName: "Docker",
          fontAwesomeClassname: "simple-icons:docker",
          style: {
            color: "#1488C6",
          },
        },
        {
          skillName: "Kubernetes",
          fontAwesomeClassname: "simple-icons:kubernetes",
          style: {
            color: "#326CE5",
          },
        },
      ],
    },
    {
      title: "UI/UX Design",
      fileName: "DesignImg",
      skills: [
        "⚡ Designing highly attractive user interface for mobile and web applications",
        "⚡ Customizing logo designs and building logos from scratch",
        "⚡ Creating the flow of application functionalities to optimize user experience",
      ],
      softwareSkills: [
        {
          skillName: "Adobe XD",
          fontAwesomeClassname: "simple-icons:adobexd",
          style: {
            color: "#FF2BC2",
          },
        },
        {
          skillName: "Figma",
          fontAwesomeClassname: "simple-icons:figma",
          style: {
            color: "#F24E1E",
          },
        },
        {
          skillName: "Adobe Illustrator",
          fontAwesomeClassname: "simple-icons:adobeillustrator",
          style: {
            color: "#FF7C00",
          },
        },
        {
          skillName: "Inkscape",
          fontAwesomeClassname: "simple-icons:inkscape",
          style: {
            color: "#000000",
          },
        },
      ],
    },
  ],
};

// Projects page: curated highlights. Facts come from each repository's description.
const featuredProjects = [
  {
    name: "url-shortener-backend",
    url: "https://github.com/RaiMuhammadHaider/url-shortener-backend",
    summary: "A secure, scalable URL shortener API.",
    stack: ["Node.js", "Express", "PostgreSQL", "Drizzle ORM"],
    highlights: [
      "Custom short codes and full CRUD for URLs",
      "JWT authentication and input validation",
    ],
  },
  {
    name: "Textify_AI",
    url: "https://github.com/RaiMuhammadHaider/Textify_AI",
    summary: "An AI-powered writing SaaS built with modern full-stack tools.",
    stack: ["JavaScript", "HTML", "CSS"],
    highlights: [
      "Generate, refine and improve written content",
      "Intuitive, scalable platform design",
    ],
  },
  {
    name: "Netflix-Clone-in-React-JS",
    url: "https://github.com/RaiMuhammadHaider/Netflix-Clone-in-React-JS",
    summary: "A responsive streaming UI that browses movies and TV shows.",
    stack: ["React.js", "TMDB API", "CSS"],
    highlights: [
      "Login and signup authentication",
      "Dark mode and video trailer support",
    ],
  },
  {
    name: "fullstack-react-appwrite-blog",
    url: "https://github.com/RaiMuhammadHaider/fullstack-react-appwrite-blog",
    summary: "A blog application with post fetching and user accounts.",
    stack: ["React.js", "Appwrite", "Tailwind CSS"],
    highlights: [
      "User authentication and post management",
      "Responsive UI built with Tailwind CSS",
    ],
  },
];

// Education Page
const competitiveSites = {
  competitiveSites: [
    {
      siteName: "LeetCode",
      iconifyClassname: "simple-icons:leetcode",
      style: {
        color: "#F79F1B",
      },
      profileLink: "https://leetcode.com/u/RaiMuhammadHaider/",
    },
    {
      siteName: "HackerRank",
      iconifyClassname: "simple-icons:hackerrank",
      style: {
        color: "#2EC866",
      },
      profileLink: "https://www.hackerrank.com/profile/RaiMHaider",
    },
    {
      siteName: "Codechef",
      iconifyClassname: "simple-icons:codechef",
      style: {
        color: "#5B4638",
      },
      // profileLink: "",
    },
    {
      siteName: "Codeforces",
      iconifyClassname: "simple-icons:codeforces",
      style: {
        color: "#1F8ACB",
      },
    },
    {
      siteName: "Hackerearth",
      iconifyClassname: "simple-icons:hackerearth",
      style: {
        color: "#323754",
      },
    },
    {
      siteName: "Kaggle",
      iconifyClassname: "simple-icons:kaggle",
      style: {
        color: "#20BEFF",
      },
    },
  ],
};

const degrees = {
  degrees: [
    {
      title: "University of Agriculture, Faisalabad",
      subtitle: "Bachelor of Science in Computer Science (BSCS)",
      logo_path: "uaf-logo.png",
      alt_name: "University of Agriculture, Faisalabad",
      duration: "2022 - 2026",
      descriptions: [
        "⚡ I have studied basic software engineering subjects like DS, Algorithms, DBMS, OS, CA, AI etc.",
        "⚡ Apart from this, I have done courses on Deep Learning, Data Science, Cloud Computing and Full Stack Development.",
        "⚡ I have received award from respected director for consistently best performance in academics.",
      ],
      website_link: "https://web.uaf.edu.pk/",
    },
  ],
};

const certifications = {
  certifications: [
    {
      title: "Front-End Developer Capstone",
      subtitle: "- Andrew Ng",
      logo_path: "meta_white.png.png",
      certificate_link:
        "https://www.coursera.org/account/accomplishments/verify/GAAP373Q9FTN",
      alt_name: "Meta",
      color_code: "#2A73CC",
    },
    {
      title: "Fullstack Development",
      subtitle: "- IDEO College",
      logo_path: "college.png",
      certificate_link:
        "https://drive.google.com/file/d/1XpDeO-JuvEHnvOb7aXe_CL_GNRzP1-2O/view?usp=sharing",
      alt_name: "deeplearning.ai",
      color_code: "#FFFFFF",
    },
    // {
    //   title: "ML on GCP",
    //   subtitle: "- GCP Training",
    //   logo_path: "google_logo.png",
    //   certificate_link:
    //     "",
    //   alt_name: "Google",
    //   color_code: "#0C9D5899",
    // },
    // {
    //   title: "Data Science",
    //   subtitle: "- Alex Aklson",
    //   logo_path: "ibm_logo.png",
    //   certificate_link:
    //     "",
    //   alt_name: "IBM",
    //   color_code: "#1F70C199",
    // },
    // {
    //   title: "Big Data",
    //   subtitle: "- Kim Akers",
    //   logo_path: "microsoft_logo.png",
    //   certificate_link:
    //     ",
    //   alt_name: "Microsoft",
    //   color_code: "#D83B0199",
    // },
    // {
    //   title: "Advanced Data Science",
    //   subtitle: "- Romeo Kienzler",
    //   logo_path: "ibm_logo.png",
    //   certificate_link:
    //     """,
    //   alt_name: "IBM",
    //   color_code: "#1F70C199",
    // },
    // {
    //   title: "Advanced ML on GCP",
    //   subtitle: "- GCP Training",
    //   logo_path: "google_logo.png",
    //   certificate_link:
    //     "",
    //   alt_name: "Google",
    //   color_code: "#0C9D5899",
    // },
    // {
    //   title: "DL on Tensorflow",
    //   subtitle: "- Laurence Moroney",
    //   logo_path: "deeplearning_ai_logo.png",
    //   certificate_link:
    //     "",
    //   alt_name: "deeplearning.ai",
    //   color_code: "#00000099",
    // },
    // {
    //   title: "Fullstack Development",
    //   subtitle: "- Jogesh Muppala",
    //   logo_path: "coursera_logo.png",
    //   certificate_link:
    //     "",
    //   alt_name: "Coursera",
    //   color_code: "#2A73CC",
    // },
    // {
    //   title: "Kuberenetes on GCP",
    //   subtitle: "- Qwiklabs",
    //   logo_path: "gcp_logo.png",
    //   certificate_link:
    //     """,
    //   alt_name: "GCP",
    //   color_code: "#4285F499",
    // },
    // {
    //   title: "Cryptography",
    //   subtitle: "- Saurabh Mukhopadhyay",
    //   logo_path: "nptel_logo.png",
    //   certificate_link:
    //     "",
    //   alt_name: "NPTEL",
    //   color_code: "#FFBB0099",
    // },
    // {
    //   title: "Cloud Architecture",
    //   subtitle: "- Qwiklabs",
    //   logo_path: "gcp_logo.png",
    //   certificate_link:
    //     "",
    //   alt_name: "GCP",
    //   color_code: "#4285F499",
    // },
  ],
};

// Experience Page
const experienceGlance = [
  { label: "Current role", value: "Full Stack Developer at IntelliCode Tech" },
  { label: "Experience", value: "Frontend work since January 2026" },
  { label: "Open source", value: "Contributor since 2019" },
  { label: "Community", value: "Google Developer Student Clubs" },
];

const experience = {
  title: "Experience",
  subtitle: "Work, Internship and Volunteership",
  description:
    "I am a frontend engineer who builds production web interfaces with React and Next.js, and I have built a complete backend service with NestJS, PostgreSQL and automated tests. Earlier I worked on machine learning projects, contributed to open source, and organised developer community events.",
  header_image_path: "experience.svg",
  glance: experienceGlance,
  sections: [
    {
      title: "Work",
      work: true,
      experiences: [
        {
          title: "Full Stack Developer (React JS, Next JS)",
          company: "IntlliCode Tech",
          company_url: "https://intellicode.tech/",
          logo_path: "intellicode.jpg",
          duration: "April 2026 - July 2026",
          location: "Lahore, Pakistan",
          highlights: [
            "Build scalable React and Next.js applications for modern web products",
            "Work on performance optimisation, state management and reusable component systems",
            "Ship responsive interfaces with TypeScript and modern UI architecture",
          ],
          description:
            "Building and optimizing scalable frontend applications for modern web products. Experience working with React, Next.js, TypeScript, and modern UI architectures. Working on responsive interfaces, performance optimization, state management, reusable component systems, and frontend development strategies.",
          color: "#000000",
        },
        //    {
        //   title: "Frontend Engineer (React JS , Next JS)",
        //   company: "Intllicode Tech",
        //   company_url: "",
        //   logo_path: "tiktok_logo.png",
        //   duration: "June 2023 - Present",
        //   location: "San Jose, CA, USA",
        //   description:
        //     "Improving ads ranking models on the core TikTok product. Experience working on modeling two-tower architectures like DeepFM, Wide & deep learning, etc. Working on Large Language Models (LLM) pretraining and Large Multi-modal Model (LMM) finetuning strategies.",
        //   color: "#000000",
        // },
        // {
        //   title: "Associate AI Engineer",
        //   company: "Legato Health Technology",
        //   company_url: "",
        //   logo_path: "legato_logo.png",
        //   duration: "June 2020 - Aug 2021",
        //   location: "Hyderabad, Telangana",
        //   description:
        //     "I am working on automating healthcare products. The projects involve automation for process improvements and for significantly enhancing the profits. I am currently working on Cancer Survival and Reoccurence Prediction. Our goal is to make AI system which scales and removes doctor dependency as much as possible.",
        //   color: "#0879bf",
        // },
        // {
        //   title: "Android and ML Developer",
        //   company: "Muffito Incorporation",
        //   company_url: "",
        //   logo_path: "muffito_logo.png",
        //   duration: "May 2018 - Oct 2018",
        //   location: "Pune, Maharashtra",
        //   description:
        //     "I have created complete Android Application for locating Pub, Bar and beverage shops around you. I have also worked on implementation of algorithms for Face Detection, Text extraction from Image. I was involved in a team for creating complete software architecure of mobile and web application as well as admin panel for company.",
        //   color: "#9b1578",
        // },
        // {
        //   title: "Android Developer",
        //   company: "FreeCopy Pvt. Ltd.",
        //   company_url: "https://www.linkedin.com/company/freecopy/about/",
        //   logo_path: "freecopy_logo.png",
        //   duration: "Nov 2017 - Dec 2017",
        //   location: "Ahmedabad, Gujarat",
        //   description:
        //     "FreeCopy is the Start up from Indian Institute of Management, Ahmedabad. I have changed the integration of the whole app from Google to Firebase. I learnt the efﬁcient ways of Data communications like Retroﬁt, Eventbus etc. I experienced the real time start up. I learnt the Design thinking of UI on perspective of People.",
        //   color: "#fc1f20",
        // },
      ],
    },
    {
      title: "Internships",
      experiences: [
        {
          title: "Frontend Developer Intern",
          company: "IntelliCode Teach.",
          company_url: "https://intellicode.tech/",
          logo_path: "intellicode.jpg",
          duration: "January 2026 - April 2026",
          location: "Lahore, Pakistan",
          highlights: [
            "Built responsive, user-friendly web apps with React and modern JavaScript",
            "Worked on API integration and reusable UI components",
            "Worked on frontend performance optimisation and responsive design",
          ],
          description:
            "Developing responsive and user-friendly web applications using modern frontend technologies. Experience working with React, JavaScript, HTML, CSS, and component-based UI development. Working on reusable components, API integration, responsive design, and frontend performance optimization.",
          color: "#000000",
        },
      ],
    },
    {
      title: "Volunteerships",
      experiences: [
        {
          title: "Google Developer Student Club",
          company: "Google",
          company_url: "https://about.google/",
          logo_path: "google_logo.png",
          duration: "Jul 2023 - Apr 2024",
          location: "Faisalabad, Pakistan",
          highlights: [
            "Took part in technical workshops, coding sessions and collaborative projects",
            "Shared knowledge and built projects with the developer community",
          ],
          description:
            "Collaborating with developers and students through Google Developer Student Clubs to explore modern technologies and software development. Experience participating in technical workshops, coding sessions, and collaborative projects. Working on web development, problem-solving, and sharing knowledge within the developer community.",
          color: "#4285F4",
        },
        {
          title: "Student Volunteer",
          company: "UAF",
          company_url: "https://web.uaf.edu.pk/",
          logo_path: "uaf-logo.png",
          duration: "Mar 2023 - Apr 2023",
          location: "Faisalabad, Pakistan",
          highlights: [
            "Helped organise student activities and university initiatives",
            "Worked on teamwork, communication and leadership",
          ],
          description:
            "Supporting student activities and university initiatives as a volunteer at the University of Agriculture Faisalabad. Experience collaborating with students, assisting in organizing events, and contributing to campus activities. Working on teamwork, communication, leadership, and community engagement.",
          color: "#D83B01",
        },

        {
          title: "Developer Program Member",
          company: "Github",
          company_url: "https://github.com/",
          logo_path: "github_logo.png",
          duration: "July 2019 - PRESENT",
          location: "Work From Home",
          highlights: [
            "Open-source contributor since 2019",
            "Bug fixes, feature requests and documentation for projects including TensorFlow, Uber, Facebook, Google, SymPy and Keras",
          ],
          description:
            "I am actively contributing to many opensource projects. I have contributed to projects of organisations like Tensorflow, Uber, Facebook, Google, Sympy, Python, NVLabs, Fossasia, Netrack, Keras etc. These contributions include bug fixes, feature requests and formulating proper documentation for project.",
          color: "#181717",
        },
      ],
    },
  ],
};

// Projects Page
const projectsHeader = {
  title: "Projects",
  description:
    "Full stack and backend projects built to production standards: typed APIs, database migrations, automated tests, CI and cloud storage. I also work on data science and machine learning.",
  avatar_image_path: "projects_image.svg",
};

const publicationsHeader = {
  title: "Publications",
  description: "Some of my published Articles, Blogs and Research.",
  avatar_image_path: "projects_image.svg",
};

const publications = {
  data: [
    // {
    //   id: "neuro-symbolic-sudoku-solver",
    //   name: "Neuro-Symbolic Sudoku Solver",
    //   createdAt: "2023-07-02T00:00:00Z",
    //   description: "Paper published in KDD KiML 2023",
    //   url: "https://arxiv.org/abs/2307.00653",
    // },
    // {
    //   id: "mdp-diffusion",
    //   name: "MDP-Diffusion",
    //   createdAt: "2023-09-19T00:00:00Z",
    //   description: "Blog published in Paperspace",
    //   url: "https://blog.paperspace.com/mdp-diffusion/",
    // },
    // {
    //   id: "consistency-models",
    //   name: "Consistency Models",
    //   createdAt: "2023-10-12T00:00:00Z",
    //   description: "Blog published in Paperspace",
    //   url: "https://blog.paperspace.com/consistency-models/",
    // },
  ],
};

// Contact Page
const contactPageData = {
  contactSection: {
    title: "Contact Me",
    profile_image_path: "animated_ashutosh.png",
    description:
      "I am available on almost every social media. You can message me, I will reply within 24 hours. I can help you with ML, AI, React, Android, Cloud and Opensource Development.",
  },
  blogSection: {
    title: "Blogs",
    subtitle:
      "I like to document some of my experiences in professional career journey as well as some technical knowledge sharing.",
    // link: "https://blogs.ashutoshhathidara.com/",
    avatar_image_path: "blogs_image.svg",
  },
  // addressSection: {
  //   title: "Address",
  //   subtitle: "Saratoga Ave, San Jose, CA, USA 95129",
  //   locality: "San Jose",
  //   country: "USA",
  //   region: "California",
  //   postalCode: "95129",
  //   streetAddress: "Saratoga Avenue",
  //   avatar_image_path: "address_image.svg",
  //   location_map_link: "https://maps.app.goo.gl/NvYZqa34Wye4tpS17",
  // },
  addressSection: {
    title: "Address",
    subtitle: "Habib Abad, Near Pattoki, District Kasur, Punjab, Pakistan",
    locality: "Habib Abad",
    country: "Pakistan",
    region: "Punjab",
    postalCode: "55300",
    streetAddress: "Habib Abad",
    avatar_image_path: "address_image.svg",
    location_map_link: "https://maps.app.goo.gl/mNdstLyvGVaG4Bkd8",
  },
  phoneSection: {
    title: "",
    subtitle: "",
  },
};

// Home page: how this person can help a visitor
const howIHelp = {
  intro:
    "Tell me the problem. I'll help you pick the simplest reliable way to solve it, then build it and keep it running.",
  items: [
    {
      number: "01",
      title: "Full stack web apps",
      text:
        "From database and API to a fast, responsive React or Next.js frontend, delivered with tests and CI.",
    },
    {
      number: "02",
      title: "Backend and APIs",
      text:
        "Typed NestJS and Node.js services with PostgreSQL, input validation, migrations and security limits.",
    },
    {
      number: "03",
      title: "ML models in production",
      text:
        "Data science and deep learning work, taken from a trained model to a deployed service on cloud.",
    },
    {
      number: "04",
      title: "Cloud deployment",
      text:
        "Hosting, databases and data pipelines on AWS and GCP, set up so they are easy to run and change.",
    },
  ],
};

const callToAction = {
  title: "Have a project or a role in mind?",
  text:
    "Send a short message with the problem and your timeline. I reply within 24 hours.",
};

export {
  settings,
  seo,
  greeting,
  socialMediaLinks,
  skills,
  competitiveSites,
  degrees,
  certifications,
  experience,
  featuredProjects,
  projectsHeader,
  publicationsHeader,
  publications,
  contactPageData,
  howIHelp,
  callToAction,
};
