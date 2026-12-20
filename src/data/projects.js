import voyaraImage from '../assets/voyara.png'
import bulbImage from '../assets/bulb.png'
import jokeImage from '../assets/jokegenerator.png'
import zestoraImage from '../assets/zestora.png'
import furnitureImage from '../assets/furniture.png'
export const PROJECT_CATEGORIES = [
  { id: 'all', label: 'All Projects' },
  { id: 'react-apps', label: 'React Apps' },
  { id: 'creative-ui', label: 'JavaScript Projects' },
  { id: 'html-css', label: 'HTML & CSS' },
]

export const PROJECTS = [
  // PROJECT 01 – VOYARA
  {
    id: 'voyara',
    number: '01',
    shortName: 'VOYARA',
    title: 'Voyara – A Travel Planner Web Application',
    category: 'react-apps',
    categoryLabel: 'Full Stack React Application',

    shortDescription:
      'A travel planner application to explore destinations, organise trips, manage travel details and save favourite places.',

    description:
      'Voyara is a travel planner web application built using React. It helps users explore destinations, plan trips, manage their travel details and save favourite places through a clean and user-friendly interface. This project gave me practical experience with component-based architecture, state management, CRUD operations, REST API integration, routing and frontend-backend communication.',

    technologies: [
      'React.js',
      'JavaScript',
      'HTML',
      'CSS',
      'Tailwind CSS',
      'Material UI',
      'Axios',
      'React Router',
      'React Icons',
      'JSON Server',
    ],

    features: [
      'Add new trips with destination and travel details.',
      'Explore different travel destinations.',
      'View complete trip details.',
      'Edit existing trip information.',
      'Delete trips.',
      'Add destinations to Favourites.',
      'Search and filter destinations.',
      'REST API integration using Axios and JSON Server.',
      'Toast notifications for user feedback.',
      'Responsive user interface.',
    ],

    learningOutcomes: [
      'React component-based architecture.',
      'State management.',
      'CRUD operations.',
      'REST API integration.',
      'React Router.',
      'Frontend-backend communication.',
    ],

    image: voyaraImage,
    imageAlt: 'Voyara travel planner web application preview',

    // Frontend GitHub repository
    githubUrl: 'https://lnkd.in/dAsY58zj',

    // Backend GitHub repository
    backendGithubUrl: 'https://lnkd.in/dYg3veGR',

    // Deployed frontend
    liveUrl: 'https://lnkd.in/dZGYHFF2',

    deployment: {
      frontend: 'Vercel',
      backend: 'JSON Server hosted on Render',
    },

    previewTheme: {
      accent: '#C8A2FF',
      secondary: '#9B5DE5',
      glow: 'rgba(155, 93, 229, 0.34)',
      iconKey: 'plane',
      tagText: 'Travel · Trips · Favourites',
    },
  },

  // PROJECT 02 – LIGHT BULB COLOR TOGGLE
  {
    id: 'light-bulb',
    number: '02',
    shortName: 'LIGHT BULB',
    title: 'Light Bulb Color Toggle',

    category: 'react-apps',
    categoryLabel: 'React Application',

    shortDescription:
      'An interactive React application that allows users to change a light bulb’s glowing effect using five different colour buttons.',

    description:
      'Light Bulb Color Toggle is a small interactive project built using React.js and Tailwind CSS. Users can select different colour buttons to change the glowing effect of a light bulb. The project helped me practise React state management, event handling and conditional styling while creating an interactive user interface.',

    technologies: [
      'React.js',
      'JavaScript ES6',
      'Tailwind CSS',
    ],

    features: [
      'Interactive colour toggle buttons.',
      'Five glowing effects: Yellow, Red, Green, Blue and Purple.',
      'Dynamic UI updates using React useState.',
      'onClick event handling.',
      'Conditional styling.',
      'Smooth transitions.',
      'Glowing shadow effects.',
      'Clean Tailwind CSS interface.',
    ],

    learningOutcomes: [
      'React state management using useState.',
      'Event handling using onClick.',
      'Conditional styling.',
      'Building interactive user interfaces.',
    ],

    image: bulbImage,
    imageAlt: 'Interactive light bulb colour toggle application',

    githubUrl: ' https://lnkd.in/ddk62iRa',
    liveUrl: 'https://bulb-mauve.vercel.app/',

    previewTheme: {
      accent: '#FFD6A5',
      secondary: '#F15BB5',
      glow: 'rgba(255, 214, 165, 0.3)',
      iconKey: 'lightbulb',
      tagText: 'React · useState · 5 Colours',
    },
  },

  // PROJECT 03 – RANDOM JOKE GENERATOR
  {
    id: 'random-joke-generator',
    number: '03',
    shortName: 'JOKE GENERATOR',
    title: 'Random Joke Generator',

    category: 'creative-ui',
    categoryLabel: 'JavaScript Application',

    shortDescription:
      'An interactive mini project that generates random jokes and allows users to save and manage their favourite jokes.',

    description:
      'Random Joke Generator is a mini web application built using HTML, Tailwind CSS and JavaScript. Users can generate fresh jokes, save their favourites and remove saved jokes whenever needed. The application retrieves joke data through an API and stores favourite jokes using Local Storage.',

    technologies: [
      'HTML',
      'Tailwind CSS',
      'JavaScript',
      'Fetch API',
      'Local Storage',
    ],

    features: [
      'Generate a fresh joke with a button click.',
      'Save favourite jokes.',
      'Remove saved jokes.',
      'Store favourites using Local Storage.',
      'Retrieve joke data through an API.',
      'Interactive user interface.',
      'Clean Tailwind CSS design.',
    ],

    learningOutcomes: [
      'API integration.',
      'Fetch API.',
      'Asynchronous JavaScript.',
      'DOM manipulation.',
      'Local Storage.',
      'Troubleshooting and debugging.',
    ],

    image: jokeImage,
    imageAlt: 'Random Joke Generator web application preview',

    githubUrl: null,
    liveUrl: null,

    previewTheme: {
      accent: '#F15BB5',
      secondary: '#C8A2FF',
      glow: 'rgba(241, 91, 181, 0.3)',
      iconKey: 'laugh',
      tagText: 'JavaScript · API · Favourites',
    },
  },

  // PROJECT 04 – ZESTORA
  {
    id: 'zestora',
    number: '04',
    shortName: 'ZESTORA',
    title: 'Zestora – Restaurant Landing Page',

    category: 'html-css',
    categoryLabel: 'HTML & CSS Website',

    shortDescription:
      'A modern, responsive restaurant landing page built using pure HTML5 and CSS3.',

    description:
      'Zestora is a modern restaurant landing page developed using pure HTML5 and CSS3. It features a clean visual design, interactive button states and smooth CSS hover animations to create an engaging user experience.',

    technologies: [
      'HTML5',
      'CSS3',
    ],

    features: [
      'Modern restaurant landing page.',
      'Clean visual design.',
      'Interactive button states.',
      'Smooth CSS hover animations.',
      'Responsive layout.',
    ],

    learningOutcomes: [
      'HTML page structure.',
      'CSS styling and layouts.',
      'Visual hierarchy.',
      'CSS hover effects and transitions.',
      'Responsive design practice.',
    ],

    image: zestoraImage,
    imageAlt: 'Zestora modern restaurant landing page preview',

    githubUrl: null,
    liveUrl: null,

    previewTheme: {
      accent: '#C8A2FF',
      secondary: '#F15BB5',
      glow: 'rgba(200, 162, 255, 0.28)',
      iconKey: 'utensils',
      tagText: 'Restaurant · HTML5 · CSS3',
    },
  },

  // PROJECT 05 – FURNITURE WEBSITE
  {
    id: 'furniture-website',
    number: '05',
    shortName: 'FURNITURE WEBSITE',
    title: 'Furniture Website',

    category: 'html-css',
    categoryLabel: 'HTML & CSS Website',

    shortDescription:
      'A simple and clean furniture website created using HTML and CSS as a practical frontend development project.',

    description:
      'This project is a furniture website built using HTML and CSS. It was a hands-on exercise to practise core frontend development concepts, including webpage layout, styling product showcases and creating a neat user interface.',

    technologies: [
      'HTML',
      'CSS',
    ],

    features: [
      'Clean furniture website layout.',
      'Product showcase presentation.',
      'HTML page structure.',
      'CSS styling and visual design.',
      'Neat user interface.',
    ],

    learningOutcomes: [
      'HTML structure.',
      'CSS styling.',
      'Page layout.',
      'Product showcase design.',
      'Frontend UI development.',
    ],

    image: furnitureImage,
    imageAlt: 'Furniture website product showcase preview',

    githubUrl: null,
    liveUrl: null,

    previewTheme: {
      accent: '#FFD6A5',
      secondary: '#9B5DE5',
      glow: 'rgba(255, 214, 165, 0.25)',
      iconKey: 'armchair',
      tagText: 'Furniture · HTML · CSS',
    },
  },
]
