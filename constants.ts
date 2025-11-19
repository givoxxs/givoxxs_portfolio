import { 
  Cpu, 
  Bot, 
  FileText, 
  Map, 
  ShieldAlert, 
  Baby, 
  Linkedin, 
  Mail, 
  Github 
} from 'lucide-react';
import { Project, Book, SocialLink } from './types';

export const BIO = {
  name: "Phan Van Toan",
  alias: "Giáo",
  title: "Robotics Engineer & Embedded AI Researcher",
  university: "University of Science and Technology (DUT)",
  faculty: "Faculty of Information Technology",
  tagline: "Bridging AI and Low-level Systems",
  description: "I build intelligent robotic and embedded applications for real-world systems. From optimizing LLMs to flying drones with Edge AI, I love making hardware smart.",
  avatarUrl: "https://media.licdn.com/dms/image/v2/D5603AQH4uGFDWxk1-w/profile-displayphoto-scale_400_400/B56ZiOVoxwG0Ag-/0/1754734696536?e=1765411200&v=beta&t=N1IhB5AUpS1jiUOsG_20cwC2VJO9SLCErM55__QNS6k"
};

export const PROFILE_CARD = {
  age: "22 (approx. 4th Year)",
  school: "DUT - IT Faculty",
  hobbies: ["Coding", "Reading", "Robotics"],
  currentRead: "The Metamorphosis (Hóa thân)",
  favoriteAuthor: "Franz Kafka"
};

export const TECH_STACK = [
  { category: "Robotics", skills: ["ROS2", "Gazebo", "Isaac Sim", "PX4"] },
  { category: "Embedded AI", skills: ["C/C++", "PULP SDK", "GAP SDK", "Edge AI"] },
  { category: "AI / ML", skills: ["Computer Vision", "NLP", "LLMs", "Model Optimization"] },
  { category: "Software", skills: ["Backend Pipelines", "DevOps", "Python", "FastAPI"] },
];

export const PROJECTS: Project[] = [
  {
    title: "BabyCare AI",
    description: "AI system for infant cry & posture detection combining audio analysis and computer vision to ensure baby safety.",
    tags: ["Audio Processing", "Computer Vision", "AI"],
    icon: Baby,
    highlight: true,
    repoUrl: "https://github.com/givoxxs/BabyCare-AI" 
  },
  {
    title: "Drone AI Control (GAP8)",
    description: "Edge AI model deployment on the GAP8 processor for the Crazyflie drone, enabling autonomous navigation.",
    tags: ["Embedded AI", "GAP8", "Robotics", "C/C++"],
    icon: Cpu,
    highlight: true,
    repoUrl: "https://github.com/givoxxs/Drone-AI-Gap8"
  },
  {
    title: "LLM Resume Parser",
    description: "FastAPI application leveraging SpaCy and Transformer models to intelligently parse and structure resume data.",
    tags: ["NLP", "LLM", "FastAPI", "Python"],
    icon: FileText,
    repoUrl: "https://github.com/givoxxs/LLM-Resume-Parser"
  },
  {
    title: "Da Nang Culinary Atlas",
    description: "Data pipeline merging ShopeeFood & Google Maps APIs with PostgreSQL to map the best food spots.",
    tags: ["Data Pipeline", "PostgreSQL", "APIs"],
    icon: Map,
    repoUrl: "https://github.com/givoxxs/DaNang-Culinary-Atlas"
  },
  {
    title: "PBL4 – IDS System",
    description: "Intrusion detection & prevention system built with Snort and a custom Python GUI for network security monitoring.",
    tags: ["Cybersecurity", "Snort", "Python"],
    icon: ShieldAlert,
    repoUrl: "https://github.com/givoxxs/PBL4-IDS-System"
  },
];

export const BOOKS: Book[] = [
  { 
    title: "The Metamorphosis (Hóa thân)", 
    author: "Franz Kafka", 
    coverUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/%EC%B9%B4%ED%94%84%EC%B9%B4%EC%9D%98_%EC%86%8C%EC%84%A4_-%EB%B3%80%EC%8B%A0-%EC%9D%98_%EC%B4%88%ED%8C%90%EB%B3%B8_%EC%B1%85_%ED%91%9C%EC%A7%80.jpg/330px-%EC%B9%B4%ED%94%84%EC%B9%B4%EC%9D%98_%EC%86%8C%EC%84%A4_-%EB%B3%80%EC%8B%A0-%EC%9D%98_%EC%B4%88%ED%8C%90%EB%B3%B8_%EC%B1%85_%ED%91%9C%EC%A7%80.jpg"
  },
  { 
    title: "A Thousand Splendid Suns (Ngàn mặt trời rực rỡ)", 
    author: "Khaled Hosseini", 
    coverUrl: "https://bizweb.dktcdn.net/thumb/1024x1024/100/363/455/products/nganmattroirucro.jpg?v=1705552577503" 
  },
  { 
    title: "The Kite Runner (Người Đua Diều)", 
    author: "Khaled Hosseini", 
    coverUrl: "https://upload.wikimedia.org/wikipedia/vi/thumb/6/6e/Nguoiduadieu.jpg/250px-Nguoiduadieu.jpg" 
  },
  { 
    title: "Kane and Abel (Hai số phận)", 
    author: "Jeffrey Archer", 
    coverUrl: "https://dtv-ebook.com.vn/images/Cover/37773884222_1f0ed3255e_o.jpg" 
  },
  { 
    title: "Les Misérables (Những người khốn khổ)", 
    author: "Victor Hugo", 
    coverUrl: "https://product.hstatic.net/200000017360/product/hh_bia_1_nhung_nguoi_khon_kho_1_8aec34095c624ee4b0bfdf628df1e20d_master.jpg" 
  }
];

export const SOCIALS: SocialLink[] = [
  { name: "LinkedIn", url: "https://www.linkedin.com/in/givoxxs/", icon: Linkedin },
  { name: "GitHub", url: "https://github.com/givoxxs/", icon: Github },
  { name: "Email", url: "mailto:phanvantoan.contact@gmail.com", icon: Mail },
];

export const GAME_FACTS = [
  "I bridge the gap between high-level AI and low-level hardware!",
  "I specialize in Edge AI on drones (GAP8/PULP SDK).",
  "I love reading classic literature to balance my logical coding mind.",
  "I'm a 4th-year student at DUT passionate about autonomous systems.",
  "My favorite challenge is optimizing heavy models for tiny chips.",
];