import {
  mobile,
  backend,
  creator,
  web,
  javascript,
  typescript,
  html,
  css,
  reactjs,
  redux,
  tailwind,
  nodejs,
  mongodb,
  git,
  figma,
  docker,
  meta,
  starbucks,
  tesla,
  shopify,
  carrent,
  jobit,
  tripguide,
  threejs,
} from "../assets";

export const navLinks = [
  {
    id: "about",
    title: "About",
  },
  {
    id: "work",
    title: "Work",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

const services = [
  {
    title: "Data Analytics Professional",
    icon: web,
  },
  {
    title: "Machine Learning Engineer",
    icon: mobile,
  },
  {
    title: "Operations Researcher",
    icon: backend,
  },
  {
    title: "Optimisation Specialist",
    icon: creator,
  },
];

const technologies = [
  {
    name: "Python",
    icon: javascript, // Reusing existing icons for now
  },
  {
    name: "SQL",
    icon: typescript,
  },
  {
    name: "NumPy",
    icon: html,
  },
  {
    name: "Pandas",
    icon: css,
  },
  {
    name: "Scikit-learn",
    icon: reactjs,
  },
  {
    name: "Random Forest",
    icon: redux,
  },
  {
    name: "NSGA-2",
    icon: tailwind,
  },
  {
    name: "NLP",
    icon: nodejs,
  },
  {
    name: "Folium",
    icon: mongodb,
  },
  {
    name: "Three JS",
    icon: threejs,
  },
  {
    name: "git",
    icon: git,
  },
  {
    name: "OpenStreetMap",
    icon: figma,
  },
  {
    name: "Machine Learning",
    icon: docker,
  },
];

const experiences = [
  {
    title: "M.Tech in Operations Research & Data Analytics",
    company_name: "IIT Kharagpur",
    icon: starbucks, // Using existing icons as placeholders
    iconBg: "#383E56",
    date: "July 2025 – May 2027",
    points: [
      "Focusing on decision modelling, stochastic systems, and machine learning for industrial applications.",
      "Maintaining a CGPA of 7.67 / 10.",
      "Engaging in advanced coursework including Applied Multivariate Statistical Modelling and Financial Engineering.",
    ],
  },
  {
    title: "Graduate Engineer Trainee — NPI",
    company_name: "Vivo Mobile India Pvt. Ltd.",
    icon: tesla,
    iconBg: "#E6DEDD",
    date: "February 2025 -- May 2025",
    points: [
      "Orchestrated semi-trial and mid-trial phases for new smartphone models (Vivo X Fold5, Vivo 19e, Vivo V50) ensuring seamless transition to mass production.",
      "Validated jigs, fixtures, and specialised tooling, reducing trial-phase defects by maintaining quality assurance protocols.",
      "Developed and maintained comprehensive Standard Operating Procedures (SOPs) and Work Instructions, ensuring 100% compliance.",
    ],
  },
  {
    title: "B.Tech in Mechanical Engineering",
    company_name: "AKTU, Lucknow",
    icon: shopify,
    iconBg: "#383E56",
    date: "August 2021 – May 2025",
    points: [
      "Completed undergraduate studies with a CGPA of 7.25 / 10.",
      "Gained a strong foundation in engineering principles and mechanical systems.",
    ],
  },
];

const testimonials = [
  {
    testimonial:
      "Manoj is a very good web developer. He has helped me a lot in my projects and learning journey.",
    name: "Hemant Kushwaha",
    designation: "Software Engineer",
    company: "Personal Recommendation",
    image: "https://randomuser.me/api/portraits/men/5.jpg",
  },
  {
    testimonial:
      "Manoj's expertise in optimisation and data analytics helped us solve complex routing problems efficiently.",
    name: "Project Lead",
    designation: "Professor",
    company: "IIT Kharagpur",
    image: "https://randomuser.me/api/portraits/men/1.jpg",
  },
  {
    testimonial:
      "His work on the NPI team at Vivo was exemplary, ensuring zero critical defects during model launches.",
    name: "NPI Manager",
    designation: "Senior Engineer",
    company: "Vivo Mobile India",
    image: "https://randomuser.me/api/portraits/men/2.jpg",
  },
];

const projects = [
  {
    name: "Carbon-Aware Route Optimisation",
    description:
      "Implemented an NSGA-2 Genetic Algorithm to optimise vehicle routing, minimising both cost and carbon emissions using real-world geospatial data from OpenStreetMap and Folium.",
    tags: [
      {
        name: "Python",
        color: "blue-text-gradient",
      },
      {
        name: "NSGA-2",
        color: "green-text-gradient",
      },
      {
        name: "LightGBM",
        color: "pink-text-gradient",
      },
    ],
    image: carrent,
    source_code_link: "https://github.com/classth296-pixel",
  },
  {
    name: "Movie Recommendation System",
    description:
      "Developed a collaborative genre-based recommendation system that suggests personalised movies based on casting, actors, genre, and ratings using NLP techniques.",
    tags: [
      {
        name: "Scikit-learn",
        color: "blue-text-gradient",
      },
      {
        name: "Pandas",
        color: "green-text-gradient",
      },
      {
        name: "NLP",
        color: "pink-text-gradient",
      },
    ],
    image: jobit,
    source_code_link: "https://github.com/classth296-pixel",
  },
  {
    name: "Supply Chain Optimization",
    description:
      "Developed an end-to-end supply chain optimization model using Linear Programming and Mixed-Integer Programming (MIP) to minimize transportation costs and lead times for a multi-echelon distribution network.",
    tags: [
      {
        name: "Python",
        color: "blue-text-gradient",
      },
      {
        name: "PuLP",
        color: "green-text-gradient",
      },
      {
        name: "Optimization",
        color: "pink-text-gradient",
      },
    ],
    image: tripguide,
    source_code_link: "https://github.com/classth296-pixel",
  },
];

export { services, technologies, experiences, testimonials, projects };
