interface Project {
  id: string;
  img: string;
  url: string;
  github: string;
  title: string;
  text: string;
}

// Utility function to generate random IDs (replacing nanoid)
const generateId = () => Math.random().toString(36).substring(2, 15);

export const projects: Project[] = [
  {
    id: generateId(),
    img: "https://images.pexels.com/photos/163064/play-stone-network-networked-interactive-163064.jpeg?auto=compress&cs=tinysrgb&w=800",
    url: "https://arkdwjaweb.com/",
    github: "https://github.com/bodaHadsvds/arkodwajaweb",
    title: "Arkodwajaweb",
    text: "Interactive Game Platform – Developed an engaging interactive game website using modern web technologies. Built with Next.js for optimal performance and SEO, integrated React Query for efficient data management, and styled with Bootstrap for responsive design. The platform offers an immersive gaming experience with smooth interactions and real-time updates. Skills: Next.js · React Query · Bootstrap · Interactive Design · Game Development · Performance Optimization · Responsive Design"
  },
  {
    id: generateId(),
    img: "https://images.pexels.com/photos/230544/pexels-photo-230544.jpeg?auto=compress&cs=tinysrgb&w=800",
    url: "https://www.samoulla.com/ar",
    github: "https://github.com/bodaHadsvds/samoulla",
    title: "Samoulla",
    text: "E-Commerce Platform – Developed a modern, scalable e-commerce application with a strong focus on performance, SEO, and analytics. Integrated MyFatoorah payment gateway with Next.js for secure checkout, implemented client-side form validation using Formik, and managed tracking pixels (Meta, Google) for marketing optimization. Configured structured metadata (OG tags, SEO schema) and added full localization support (multi-language & RTL). Skills: React Query · Next.js · React.js · CSS · Bootstrap · Context API · Performance Optimization · SEO · Analytics Tracking · Metadata Management · Localization · MyFatoorah Payment Integration · Formik (Form Validation)"
  },
  {
    id: generateId(),
    img: "https://images.pexels.com/photos/404280/pexels-photo-404280.jpeg?auto=compress&cs=tinysrgb&w=800",
    url: "https://phonex-7qy6aecpv-bodahadsvds.vercel.app/",
    github: "https://github.com/bodaHadsvds/phonex",
    title: "Phonex",
    text: "E-Commerce website with modern technologies and fully responsive layout. I used stripe for payment Method with Next.js and sanity for backend to make this awesome project. Skills: TypeScript · Redux-toolkit · canvas · sanity · stripe · Next.js · Redux.js · React.js · Cascading Style Sheets (CSS)"
  },
  {
    id: generateId(),
    img: "https://images.pexels.com/photos/338504/pexels-photo-338504.jpeg?auto=compress&cs=tinysrgb&w=800",
    url: "https://beachresortsummer.netlify.app/",
    github: "https://github.com/bodaHadsvds/beachResort",
    title: "Beach Resort",
    text: "Beach Resort website - React website with fully Responsive Design ensuring a seamless user experience across all devices. Implemented React Slick for dynamic carousel features, utilized Styled Components for CSS-in-JS styling, integrated React Router for smooth navigation, developed user authentication with login functionality, added room filtering features, and incorporated dark theme option for enhanced user preferences."
  },
  {
    id: generateId(),
    img: "https://images.pexels.com/photos/264636/pexels-photo-264636.jpeg?auto=compress&cs=tinysrgb&w=800",
    url: "https://toyor.netlify.app/#",
    github: "https://github.com/bodaHadsvds/toyor-aljanah",
    title: "Toyor Aljannah",
    text: "Toyor Aljannah is E-Commerce website with fully responsive layout. Skills: Html, CSS, Bootstrap, wow.js, JavaScript, jQuery"
  },
  {
    id: generateId(),
    img: "https://images.pexels.com/photos/1181244/pexels-photo-1181244.jpeg?auto=compress&cs=tinysrgb&w=800",
    url: "https://face-recognation.onrender.com/",
    github: "https://github.com/bodaHadsvds/face-recognation",
    title: "Face Recognition",
    text: "A Full Stack React.js website using Clarifai API for artificial intelligence to identify and detect faces in images. Features sign in and register forms managed by Node.js backend server connected to database handling user accounts. Skills: React Hook Form · Clarifai API · Node.js · Back-end · Tachyons · React Parallax Tilt · React-particles-js · React Hooks · React.js"
  },
  {
    id: generateId(),
    img: "https://images.pexels.com/photos/1059653/pexels-photo-1059653.jpeg?auto=compress&cs=tinysrgb&w=800",
    url: "https://rad-bublanina-ed57fb.netlify.app/",
    github: "https://github.com/bodaHadsvds/Tours",
    title: "Tours",
    text: "Simple React UI interface website with Tours API using React hooks (useState) to manage state. Features three components: Tour, Tours, and Loading.jsx. Skills: React.js, React Hooks, Vite, REST API"
  },
  {
    id: generateId(),
    img: "https://images.pexels.com/photos/1181298/pexels-photo-1181298.jpeg?auto=compress&cs=tinysrgb&w=800",
    url: "https://sparkling-faloodeh-61295c.netlify.app/",
    github: "https://github.com/bodaHadsvds/Review",
    title: "Reviews",
    text: "Simple React UI interface website that navigates through reviews with next and previous functionality and responsive layout. Skills: React.js, React Hooks, React Icons, CSS"
  },
  {
    id: generateId(),
    img: "https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=800",
    url: "https://bodahadsvds.github.io/robofrienz/",
    github: "https://github.com/bodaHadsvds/robofrienz",
    title: "Robofriends",
    text: "React website that renders an array of robots with search functionality by email & name, featuring fully responsive layout. Skills: React.js, REST API, Tachyons, CSS, React Hooks, State Management"
  },
  {
    id: generateId(),
    img: "https://images.pexels.com/photos/1118873/pexels-photo-1118873.jpeg?auto=compress&cs=tinysrgb&w=800",
    url: "https://weather-9vxg.onrender.com/",
    github: "https://github.com/bodaHadsvds/weather-app",
    title: "Weather App",
    text: "React.js website connected to Weather API for getting weather information of cities all over the world. Skills: Weather API · CSS · HTML Form · React.js"
  }
];