/* All the text on the site lives here. Edit this file to update the portfolio. */

export const profile = {
  name: ["Vishal", "Barde"],
  role: "Full stack developer in Pune",
  intro:
    "I build complete web applications with React, Node.js, Express.js and MongoDB, from database design to a polished user interface.",
  email: "bardevishal92@gmail.com",
  phone: "+91 7796374853",
  location: "Hadapsar, Pune",
  github: "https://github.com/vishalbarde360",
  linkedin: "https://linkedin.com/in/vishal-barde-22a2a3311/",
};

export const navLinks = [
  { label: "Work", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "Process", href: "#process" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export const projects = [
  {
    name: "Person and object detection",
    desc: "Recognises people, objects and activity live from the camera. The frames are analysed in the browser and stay on the device.",
    stack: ["React", "Node.js", "Socket.io", "TensorFlow.js", "face-api"],
    image: "/images/person-detection.webp",
    live: "https://person-detection-beta.vercel.app/",
    github: "https://github.com/vishalbarde360/person-detection",
  },
  {
    name: "Real-time chat",
    desc: "One-to-one messaging that arrives instantly, with online status, saved chat history and secure JWT sign-in.",
    stack: ["React", "Node.js", "Express.js", "Socket.io", "MongoDB"],
    image: "/images/chatapp.webp",
    live: "https://chatapp-ecru-nine.vercel.app/",
    github: "https://github.com/vishalbarde360/whatsapp-clone",
  },
  {
    name: "Markwebix CRM",
    desc: "A company website with customer management behind it: leads, contacts and the sales pipeline, with a role-based dashboard.",
    stack: ["React", "Node.js", "Express.js", "MongoDB"],
    image: "/images/markwebix.webp",
    live: "https://markwebix.vercel.app/",
    github: "https://github.com/vishalbarde360/Markwebix-",
  },
  {
    name: "Pankaj Jewellers",
    desc: "A client project: an online showcase for a jewellery shop, with collections, a wishlist, a bag and a way to book a visit.",
    stack: ["React", "Node.js", "Express.js", "MongoDB"],
    image: "/images/pankaj-jewellers.webp",
    live: "https://pankaj-jewellers.vercel.app",
    github: "",
  },
  {
    name: "Friends Photography",
    desc: "A site for a wedding and event studio. Each client opens their own private gallery with a link or a QR code.",
    stack: ["React", "Node.js", "Express.js", "MongoDB"],
    image: "/images/friends-photo.webp",
    live: "https://friends-photography.vercel.app/",
    github: "https://github.com/vishalbarde360/Friends-photography",
  },
  {
    name: "Property rental system",
    desc: "Search homes by location, type and rent, then handle listings, applications and payments from one dashboard.",
    stack: ["React", "Node.js", "Express.js", "MongoDB"],
    image: "/images/property-rental-system.webp",
    live: "https://property-rental-sys.vercel.app/",
    github: "https://github.com/vishalbarde360/property-rental-system",
  },
];

/* `layers` says which slabs of the stack drawing light up (0 top, 2 bottom). */
export const services = [
  {
    title: "Frontend development",
    desc: "Responsive, accessible interfaces built with React and modern CSS.",
    tools: ["React", "JavaScript", "Tailwind CSS", "HTML5", "CSS3"],
    layers: [0],
  },
  {
    title: "Backend development",
    desc: "Robust REST APIs and server logic using Node.js and Express.js.",
    tools: ["Node.js", "Express.js", "REST APIs", "Socket.io"],
    layers: [1],
  },
  {
    title: "Database design",
    desc: "Efficient schemas and queries with MongoDB and SQL databases.",
    tools: ["MongoDB", "SQL"],
    layers: [2],
  },
  {
    title: "Full stack solutions",
    desc: "End-to-end web apps, from database to deployment, built to scale.",
    tools: ["All of the above", "Git and GitHub"],
    layers: [0, 1, 2],
  },
];

export const steps = [
  {
    title: "Discover",
    desc: "I learn about your goals, users, and technical requirements.",
  },
  {
    title: "Plan and design",
    desc: "I architect the system and design clean, usable interfaces.",
  },
  {
    title: "Build",
    desc: "I develop the frontend and backend with clean, tested code.",
  },
  {
    title: "Deploy",
    desc: "I ship, monitor, and refine the product after launch.",
  },
];

export const about =
  "I hold an MCA from MIT ACSC, Pune, with hands-on experience in the MERN stack and in data analytics with Python. I like owning the whole application: the schema, the API, the sign-in and the screen people actually use.";

export const education = [
  {
    degree: "MCA",
    place: "MIT ACSC, Pune",
    years: "2024 to 2026",
    score: "CGPA 7.9",
  },
  {
    degree: "BCA",
    place: "Annasaheb Magar College, Hadapsar",
    years: "2021 to 2024",
    score: "CGPA 7.4",
  },
  {
    degree: "HSC, Science",
    place: "Dr. Dada Gujar Junior College, Hadapsar",
    years: "2019 to 2021",
    score: "74.33%",
  },
];
