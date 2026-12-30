import {
  ApertureIcon,
  ArrowsLeftRightIcon,
  CubeIcon,
  DatabaseIcon,
  EnvelopeSimpleIcon,
  EyeIcon,
  FileTextIcon,
  GlobeSimpleIcon,
  GraphIcon,
  LinkedinLogoIcon,
  PersonSimpleRunIcon,
  GradientIcon,
  YoutubeLogoIcon,
} from "@phosphor-icons/react/dist/ssr";
import {
  Cplusplus,
  Docker,
  Fastapi,
  Git,
  Github,
  Javascript,
  Linux,
  Nvidia,
  Opencv,
  Postgresql,
  Python,
  Pytorch,
  Ultralytics,
} from "@/components/tool-logos";

const github = { type: "Code", icon: <Github className="size-3.5" /> };
const website = { type: "Website", icon: <GlobeSimpleIcon className="size-3.5" /> };
const video = { type: "Video", icon: <YoutubeLogoIcon className="size-3.5" /> };

export type Media = { src: string; alt: string; contain?: boolean; large?: boolean };

export type Project = {
  title: string;
  dates: string;
  description: string;
  technologies: readonly string[];
  // One picture or video, or two side by side on a wide card
  media: readonly Media[];
  wide?: boolean;
  links?: readonly { type: string; href: string; icon: React.ReactNode }[];
};

const projects: readonly Project[] = [
  {
    title: "Tomato plant digital twin",
    dates: "Jun 2026 - Nov 2026",
    description:
      "My master's thesis at the University of Lincoln. A Python pipeline turns a plant growth model into a 3D tomato plant that bends under load, for robot simulation in NVIDIA Isaac Sim. Branch stiffness is within 3% of published bending tests, and it runs at about 50 FPS on a laptop. Its leaves come from the generator below.",
    technologies: ["Isaac Sim", "OpenUSD", "PhysX", "Python"],
    media: [
      { src: "/projects/tomato-plant.mp4", alt: "Camera moving slowly around the simulated tomato plant, its fruit and leaves", large: true },
    ],
    wide: true,
    links: [
      { ...github, href: "https://github.com/aledevv/isaacsim-tomato-plant" },
    ],
  },
  {
    title: "Tomato leaf generator",
    dates: "Jun 2026 - Nov 2026",
    description:
      "Part of the same thesis: it creates new 3D tomato leaflets for the plant. It draws the outline, grows the veins inside it, bends the leaf in 3D and adds the surface relief. The models learned from about 27,000 images of real leaflets.",
    technologies: ["PyTorch", "Flow matching", "Autoencoder", "U-Net"],
    media: [
      { src: "/projects/leaflet-process.mp4", alt: "A leaflet being generated: outline, veins, 3D bending, surface relief", large: true },
    ],
    wide: true,
    links: [
      { ...github, href: "https://github.com/aledevv/tomato-leaf-gen" },
      { type: "3D viewer", icon: <CubeIcon className="size-3.5" />, href: "https://aledevv.github.io/tomato-leaf-gen/viewer/" },
    ],
  },
  {
    title: "Robotic tap system",
    dates: "Sep 2024 - Present",
    description:
      "A robotic beer dispenser with KUKA arms, developed at RICAP @ CIIRC in Prague and built for Expo 2025. I prepared the dataset and trained the YOLO segmentation models that decide in real time when to stop pouring. I'm now working on the next version, with a glass classifier that gives the robot the go-ahead to pour.",
    technologies: ["YOLO", "Segmentation", "OpenCV", "KUKA"],
    media: [
      { src: "/projects/robobar.jpg", alt: "Robobar: a KUKA arm serving beer from a counter with an automatic tap" },
      { src: "/projects/tap-segmentation.mp4", alt: "Foam segmented live while a glass fills, with the beer level" },
    ],
    wide: true,
    links: [
      { ...github, type: "Foam segmenter", href: "https://github.com/aledevv/beer-segmenter" },
      { ...website, type: "Robobar", href: "https://robotic-bar.com/" },
      { ...video, href: "https://www.youtube.com/watch?v=AcTeJDMCcE0" },
    ],
  },
  {
    title: "3D pose of basketball players",
    dates: "Apr 2025 - Jun 2025",
    description:
      "Multi-view triangulation of 2D keypoints from eight calibrated cameras, with automated lens distortion correction. 18 mm MPJPE against motion capture.",
    technologies: ["OpenCV", "Camera calibration", "MoCap"],
    media: [{ src: "/projects/pose.mp4", alt: "Reconstructed skeleton moving next to the motion capture one", contain: true }],
    links: [{ ...github, href: "https://github.com/carlozamu/3d-pose-estimation-mocap-align" }],
  },
  {
    title: "Home repair assistant",
    dates: "Apr 2025 - Jun 2025",
    description:
      "A five-agent system on Google's A2A protocol, from diagnosing the problem to booking a technician.",
    technologies: ["Multi-agent", "A2A", "FastAPI"],
    media: [{ src: "/projects/askfix.jpg", alt: "Architecture diagram of the home repair agents" }],
    links: [{ ...github, href: "https://github.com/marcopros/dlsais-project" }],
  },
  {
    title: "SmartChess",
    dates: "Feb 2024",
    description:
      "Play chess against an engine on a real board: a Raspberry Pi photographs it and YOLOv8 recognizes the pieces.",
    technologies: ["YOLOv8", "Raspberry Pi", "OpenCV"],
    media: [{ src: "/projects/smartchess.jpg", alt: "Real chessboard with every piece detected and labelled" }],
    links: [
      { ...github, href: "https://github.com/aledevv/smartchess" },
      { ...video, href: "https://www.youtube.com/watch?v=gtDqMxrO9MM" },
    ],
  },
  {
    title: "Zero-shot flower recognition",
    dates: "Jul 2025",
    description:
      "CLIP on Flowers102, helped by prompts that a language model writes from web searches and by new views of each flower generated with Zero-1-to-3.",
    technologies: ["CLIP", "LLM", "PyTorch"],
    media: [{ src: "/projects/clip.jpg", alt: "A flower and the new views generated from it" }],
  },
];

export const DATA = {
  name: "Alessandro De Vidi",
  initials: "AD",
  url: "https://aledevv.github.io",
  description:
    "Computer vision and machine learning engineer. I work on robots that see, 3D vision and generative models.",
  summary:
    "I have a [master's in Artificial Intelligence Systems](/#education) from the University of Trento, with honors. I wrote my thesis at the University of Lincoln, building [a digital twin of a tomato plant](/#projects) for robot simulation. Since 2024 I have also worked with RICAP @ CIIRC in Prague on a [robotic bar](/#projects). I'm looking for a junior role in computer vision or applied ML.",
  avatarUrl: "/me.jpg",
  skills: [
    { name: "Python", icon: Python },
    { name: "C++", icon: Cplusplus },
    { name: "SQL", icon: DatabaseIcon },
    { name: "JavaScript", icon: Javascript },
    { name: "PyTorch", icon: Pytorch },
    { name: "OpenCV", icon: Opencv },
    { name: "YOLO", icon: Ultralytics },
    { name: "Camera calibration", icon: ApertureIcon },
    { name: "3D pose estimation", icon: PersonSimpleRunIcon },
    { name: "Diffusion models", icon: GradientIcon },
    { name: "Flow matching", icon: ArrowsLeftRightIcon },
    { name: "Vision-language models", icon: EyeIcon },
    { name: "Multi-agent systems", icon: GraphIcon },
    { name: "Isaac Sim", icon: Nvidia },
    { name: "OpenUSD", icon: CubeIcon },
    { name: "FastAPI", icon: Fastapi },
    { name: "PostgreSQL", icon: Postgresql },
    { name: "Docker", icon: Docker },
    { name: "Linux", icon: Linux },
    { name: "Git", icon: Git },
  ] as { name: string; icon: React.ComponentType<{ className?: string }> }[],
  navbar: [
    { href: "/Alessandro_De_Vidi_CV.pdf", icon: FileTextIcon, label: "CV" },
  ],
  contact: {
    email: "aledevidy@gmail.com",
    social: {
      Email: { url: "mailto:aledevidy@gmail.com", icon: EnvelopeSimpleIcon },
      LinkedIn: { url: "https://www.linkedin.com/in/alessandro-de-vidi/", icon: LinkedinLogoIcon },
      GitHub: { url: "https://github.com/aledevv", icon: Github },
    },
  },
  work: [
    {
      company: "University of Lincoln",
      title: "Research Intern, master's thesis",
      logoUrl: "/logos/lincoln.png",
      start: "Jun 2026",
      end: "Nov 2026",
      description:
        "Erasmus+ traineeship in the United Kingdom. Built a pipeline that turns a biological plant growth model (GroIMP) into a physics-enabled 3D tomato plant for NVIDIA Isaac Sim, with branch flexibility from beam theory and leaves from generative models.",
    },
    {
      company: "RICAP @ CIIRC",
      title: "Computer Vision Contributor",
      logoUrl: "/logos/ciirc.jpg",
      start: "Sep 2024",
      end: "Present",
      description:
        "Vision for a robotic beer dispenser, with the Czech Institute in Prague. Prepared the dataset and trained the YOLO segmentation models that decide when to stop pouring. Now developing the next version, with a glass classifier.",
    },
    {
      company: "University of Trento",
      title: "Bias Mitigation Research Intern",
      logoUrl: "/logos/unitn.png",
      start: "Feb 2024",
      end: "Sep 2024",
      description:
        "Extended the ITI-GEN framework to new kinds of bias in Stable Diffusion, supervised by the author of OpenBias (CVPR 2024 Highlight). Designed a pipeline that uses Llama 3 to rewrite and neutralize prompts.",
    },
  ],
  education: [
    {
      school: "University of Trento",
      href: "https://www.unitn.it",
      degree: "MSc in Artificial Intelligence Systems, 110/110 with honors",
      logoUrl: "/logos/unitn.png",
      start: "2024",
      end: "2026",
    },
    {
      school: "University of Trento",
      href: "https://www.unitn.it",
      degree: "BSc in Computer, Communication and Electronic Engineering, 108/110",
      logoUrl: "/logos/unitn.png",
      start: "2021",
      end: "2024",
    },
  ],
  projects,
  challenges: [
    {
      title: "Hackapizza 2.0, Agent Edition",
      result: "",
      dates: "Mar 2026",
      location: "Datapizza",
      description: "An autonomous multi-agent system with memory and tools, built as a team in 24 hours.",
      image: "/logos/datapizza.png",
      href: "",
    },
    {
      title: "Industrial AI Challenge",
      result: "Winner",
      dates: "Sep 2025 - Dec 2025",
      location: "Hub Innovazione Trentino",
      description:
        "With my team, an energy optimization model for CONCAST that combines MILP load management with solar forecasts from Chronos Bolt. It cut the projected carbon footprint by 15%.",
      image: "/logos/hit.png",
      href: "",
    },
    {
      title: "100 Software Projects for the City",
      result: "3rd place",
      dates: "Jun 2024",
      location: "Municipality of Trento",
      description: "Pediline, a web service that connects citizens and the Municipality of Trento.",
      image: "/logos/unitn.png",
      href: "https://github.com/aledevv/pediline",
    },
  ],
};
