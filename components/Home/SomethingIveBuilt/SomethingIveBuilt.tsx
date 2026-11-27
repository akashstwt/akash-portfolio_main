import { useRouter } from "next/router";
import React from "react";
import ArrowIcon from "../../Icons/ArrowIcon";
import Img from "../../smallComp/image/Img";
import ExternalLink from "../../Icons/ExternalLink";

type FeaturedProject = {
  category: string;
  title: string;
  description: React.ReactNode;
  highlights?: string[];
  tags: string[];
  link?: string;
  image?: string;
};

const featuredProjects: FeaturedProject[] = [
  {
    category: "AI Platform",
    title: "Tigeri: Managed AI Agent Platform",
    description: (
      <>
        Multi-tenant platform where <span className="text-AAsecondary">AI agents</span> handle invoices, expenses,
        payments and admin work over <span className="text-AAsecondary">WhatsApp</span>,{" "}
        <span className="text-AAsecondary">Telegram</span> and <span className="text-AAsecondary">email</span>, with
        human approval for sensitive actions. In production for a Singapore wine distributor, cutting processing time
        from <span className="text-AAsecondary">3 days to 4 hours</span>.
      </>
    ),
    highlights: ["5 autonomous agents", "101 automation API endpoints", "18 scheduled jobs"],
    tags: ["Next.js", "Python", "FastAPI", "Celery", "Claude", "PostgreSQL", "pgvector", "Redis"],
    link: "https://www.tigeri.ai/",
    image: "/projects/tigeri.webp",
  },
  {
    category: "AI / RAG",
    title: "Knowledge Hub: AI Client Intelligence",
    description: (
      <>
        <span className="text-AAsecondary">RAG assistant</span> that answers questions with cited sources across
        meetings, tickets, CRM deals, code reviews and chats. Includes client health reports and{" "}
        <span className="text-AAsecondary">Slack</span> and <span className="text-AAsecondary">Telegram</span> bots.
      </>
    ),
    highlights: ["7-platform ingestion pipeline", "4 switchable AI providers", "Slack & Telegram bots"],
    tags: ["Next.js", "Node.js", "LangChain", "Pinecone", "BullMQ", "PostgreSQL", "Redis"],
    image: "/projects/knowledgehub.webp",
  },
  {
    category: "B2B Marketplace",
    title: "eTradeBazaar: B2B Marketplace",
    description: (
      <>
        Marketplace with <span className="text-AAsecondary">buyer</span>, <span className="text-AAsecondary">seller</span>{" "}
        and <span className="text-AAsecondary">admin portals</span>, bulk pricing, automated price negotiation,{" "}
        <span className="text-AAsecondary">KYC verification</span> and shipping integrations.
      </>
    ),
    highlights: ["85 screens", "180+ API endpoints", "77 data models"],
    tags: ["Next.js", "Node.js", "Express", "Prisma", "PostgreSQL", "Redis", "OpenSearch", "Razorpay"],
    link: "https://www.etradebazaar.com/",
    image: "/projects/etradebazaar.png",
  },
  {
    category: "E-commerce",
    title: "RTS Imaging: Wholesale E-commerce",
    description: (
      <>
        B2B platform for an Australian <span className="text-AAsecondary">printer-supplies distributor</span> with
        per-customer pricing, a <span className="text-AAsecondary">7-stage order workflow</span>, bulk Excel tools and
        an <span className="text-AAsecondary">email campaign designer</span>.
      </>
    ),
    highlights: ["~1,900 products", "7-stage order workflow", "Redis caching with fallback"],
    tags: ["Next.js", "TypeScript", "Firebase", "Firestore", "Upstash Redis", "Resend"],
    link: "https://rtsimage.com.au/",
    image: "/projects/RTS.png",
  },
  {
    category: "AI",
    title: "Iron Saga: AI Interactive Storytelling",
    description: (
      <>
        A story platform where an <span className="text-AAsecondary">LLM narrates each turn live</span> and uses{" "}
        <span className="text-AAsecondary">vector memory</span> to recall earlier events. Includes a character builder,
        custom worlds and an in-app gem economy.
      </>
    ),
    highlights: ["Live LLM narration per turn", "Pinecone vector memory recall", "Character builder & custom worlds"],
    tags: ["Next.js", "TypeScript", "Gemini", "Pinecone", "Firebase", "Zustand"],
    link: "https://iron-saga.vercel.app/",
    image: "/projects/ironsaga.webp",
  },
  {
    category: "SaaS / CRM",
    title: "SOUR CRM: Aesthetic Clinic Management",
    description: (
      <>
        Clinic platform covering <span className="text-AAsecondary">patients</span>, session scheduling,{" "}
        <span className="text-AAsecondary">invoicing</span>, leads, attendance, consent forms and inventory.
      </>
    ),
    highlights: ["10 feature modules", "3 staff roles (RBAC)", "in-browser PDF generation"],
    tags: ["Next.js", "TypeScript", "Firebase", "Upstash Redis", "Recharts"],
    link: "https://www.soulbydrfreedom.com/",
    image: "/projects/soulcrm.png",
  },
];

type OtherProject = {
  category: string;
  title: string;
  description: string;
  role?: string;
  tags?: string[];
  link: string;
};

const otherProjects: OtherProject[] = [
  {
    category: "Web3",
    title: "Gitcode",
    description:
      "Open-source contribution platform for the Web3 ecosystem — curated issues, bounties and GitHub integration to help developers contribute to decentralized projects.",
    role: "Full-Stack Developer",
    tags: ["Next.js", "Tailwind CSS", "Node.js", "Ethers.js", "PostgreSQL"],
    link: "https://www.thegitcode.com/",
  },
  {
    category: "Web3",
    title: "Real Estate Tokenization",
    description:
      "Platform for tokenizing real estate assets on the blockchain.",
    link: "https://real-state-tokenization.vercel.app/",
  },
  {
    category: "Web3",
    title: "Chainzoku",
    description:
      "Web3 gaming platform — mint your Zoku. Blockchain-based assets with a responsive, interactive frontend built for smooth gameplay.",
    tags: ["TypeScript", "Starknet", "Arcade", "NFT"],
    link: "https://starknet-arcades.vercel.app/",
  },
  {
    category: "Client Website",
    title: "The Diet Remedies",
    description:
      "Portfolio website for a dietitian — services, client testimonials, nutrition programs, appointment booking and a blog.",
    tags: ["Next.js", "React", "Tailwind CSS"],
    link: "https://www.thedietremedies.com/",
  },
  /* EngxLab — commented out, re-enable later
  {
    category: "Client Website",
    title: "EngxLab",
    description:
      "Creative studio site — branding, web design, 3D, motion and UI/UX.",
    role: "Founder / Developer",
    tags: ["Next.js", "Convex", "PostgreSQL", "TypeScript"],
    link: "https://engx-lab.vercel.app/",
  },
  */
  {
    category: "Client Website",
    title: "World of Vibes",
    description:
      "Artist booking platform for bands and performance groups — show scheduling, event management and direct booking inquiries.",
    tags: ["WordPress", "Booking", "UI/UX"],
    link: "https://worldofvibes.com/",
  },
  {
    category: "Client Website",
    title: "Raavana Live",
    description:
      "Website for a music artist — showcases performances and lets organizers book shows and send inquiries.",
    tags: ["WordPress"],
    link: "https://raavanalive.in/",
  },
  {
    category: "Client Website",
    title: "Casa Nirvana",
    description:
      "Hotel portfolio website — accommodation options, gallery, inquiry forms, location details and amenity highlights.",
    link: "https://casanirvana.in/",
  },
  {
    category: "Event Website",
    title: "Ayur Fest",
    description:
      "Website for an Ayurveda conference held in November 2024 — event details, schedules and registration.",
    tags: ["React.js", "JavaScript", "MongoDB", "MySQL"],
    link: "https://puayurfest.in/",
  },
];

const ProjectImage = ({ project }: { project: FeaturedProject }) => {
  const content = project.image ? (
    <Img src={project.image} alt={`${project.title} screenshot`} className="w-full rounded h-full" />
  ) : (
    <div className="w-full h-full rounded bg-AAtertiary flex flex-col justify-center items-center space-y-2 px-6 text-center">
      <span className="text-AAsecondary font-mono text-sm">{project.category}</span>
      <span className="text-gray-200 font-bold text-xl">{project.title.split(":")[0]}</span>
    </div>
  );
  return (
    <div className="relative w-full h-full">
      <div className="absolute w-full h-full bg-AAsecondary opacity-10 z-10"></div>
      <div className="absolute w-full h-full bg-AAprimary opacity-80 z-10"></div>
      {content}
    </div>
  );
};

const FeaturedCard = ({ project, flip }: { project: FeaturedProject; flip: boolean }) => {
  const router = useRouter();
  return (
    <div data-aos="fade-up" className="relative md:grid md:grid-cols-12 w-full md:h-96">
      {/* Image side */}
      <div className="hidden bg-AAprimary z-10 py-4 absolute md:grid grid-cols-12 w-full h-full content-center">
        <div className={`relative rounded w-full h-full ${flip ? "col-span-7" : "col-start-6 col-span-7"}`}>
          {project.link ? (
            <a href={project.link} target="_blank" rel="noreferrer">
              <div className="absolute w-full h-full rounded bg-AAprimary transition-opacity opacity-50 hover:opacity-0 hover:cursor-pointer duration-300"></div>
            </a>
          ) : (
            <div className="absolute w-full h-full rounded bg-AAprimary opacity-50"></div>
          )}
          {project.image ? (
            <Img src={project.image} alt={`${project.title} screenshot`} className="w-full rounded h-full" />
          ) : (
            <div className="w-full h-full rounded bg-AAtertiary border border-AAsecondary/30 flex flex-col justify-center items-center space-y-3 px-8 text-center">
              <span className="text-AAsecondary font-mono text-sm">{project.category}</span>
              <span className="text-gray-200 font-bold text-2xl">{project.title.split(":")[0]}</span>
              <span className="text-gray-500 font-mono text-xs">Screenshot coming soon</span>
            </div>
          )}
        </div>
      </div>

      {/* Content side */}
      <div className="md:absolute py-4 md:grid md:grid-cols-12 w-full h-full content-center">
        {/* background for text in mobile responsive */}
        <div className={`absolute w-full h-full bg-opacity-70 z-0 ${flip ? "" : "md:order-2"}`}>
          <ProjectImage project={project} />
        </div>
        <div
          className={`px-8 pt-8 sm:pt-12 md:py-0 flex flex-col space-y-3 ${
            flip
              ? "xl:col-span-6 xl:col-start-7 col-start-5 col-span-8 items-start md:items-end"
              : "xl:col-span-6 col-span-8 items-start md:order-1"
          }`}
        >
          <div className={`flex flex-col space-y-1 z-10 ${flip ? "md:items-end" : ""}`}>
            <span className="text-AAsecondary text-base">{project.category}</span>
            {project.link ? (
              <a href={project.link} target="_blank" rel="noopener noreferrer">
                <span className="md:text-gray-200 text-AAsecondary font-bold text-xl hover:cursor-pointer">
                  {project.title}
                </span>
              </a>
            ) : (
              <span className="md:text-gray-200 text-AAsecondary font-bold text-xl">{project.title}</span>
            )}
          </div>
          <div className={`w-full md:bg-AAtertiary rounded-md py-6 md:p-6 z-10`}>
            <p className={`text-gray-300 md:text-gray-400 text-left ${flip ? "md:text-right" : ""}`}>
              {project.description}
            </p>
          </div>
          {project.highlights && (
            <div className={`z-10 font-mono text-xs text-AAsecondary ${flip ? "md:text-right" : ""}`}>
              {project.highlights.join("  ·  ")}
            </div>
          )}
          <ul
            className={`flex flex-wrap w-full text-gray-300 md:text-gray-400 text-sm font-Text2 ${
              flip ? "md:justify-end" : "md:justify-start"
            }`}
          >
            {project.tags.map(tag => (
              <span key={tag} className="pr-4 z-10">
                {tag}
              </span>
            ))}
          </ul>
          <div className="z-10 flex flex-row items-center space-x-5">
            {project.link && (
              <a href={project.link} target={"_blank"} rel="noreferrer">
                <ExternalLink url={project.link} router={router} />
              </a>
            )}
            {/* Case Study (PDF) links — commented out, re-enable later if you want them back
            {project.caseStudy && (
              <a
                href={project.caseStudy}
                target={"_blank"}
                rel="noreferrer"
                className="font-mono text-xs text-AAsecondary border border-AAsecondary rounded px-3 py-1 hover:bg-ResumeButtonHover"
              >
                Case Study (PDF)
              </a>
            )}
            */}
          </div>
        </div>
      </div>
    </div>
  );
};

export default function SomethingIveBuilt() {
  const router = useRouter();
  return (
    <div
      id="SomethingIveBuiltSection"
      className=" flex flex-col xl:space-y-28 space-y-12 bg-AAprimary w-full  
     2xl:px-72 lg:px-24 md:px-16 sm:px-16 py-32 px-4"
    >
      {/* // ? Title   */}
      <div data-aos="fade-up" className=" flex flex-row  items-center md:px-0">
        <ArrowIcon className={"flex-none h-5 md:h-6 w-5 md:w-5 translate-y-[2px] text-AAsecondary"} />
        <div className="flex-none flex-row space-x-2 items-center pr-2">
          <span className="text-AAsecondary font-sans text-sm  sm:text-xl"> 03.</span>
          <span className=" font-bold tracking-wider text-gray-200 text-lg md:text-2xl w-44 md:w-56 opacity-85">
            {" "}
            Some Things I&apos;ve Built
          </span>
        </div>
        <div className="bg-gray-400 h-[0.2px] w-full xl:w-1/3 md:w-1/2"></div>
      </div>

      {/* // ? Featured projects */}
      <div className="flex flex-col xl:space-y-36 space-y-8 md:space-y-28">
        {featuredProjects.map((project, index) => (
          <FeaturedCard key={project.title} project={project} flip={index % 2 === 1} />
        ))}
      </div>

      {/* // ? Other noteworthy projects */}
      <div data-aos="fade-up" className="flex flex-col space-y-6">
        <span className="text-center text-gray-200 opacity-85 font-bold tracking-wider text-lg md:text-xl">
          Other Noteworthy Projects
        </span>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {otherProjects.map(project => (
            <div
              key={project.title}
              className="bg-AAtertiary rounded-md p-6 flex flex-col space-y-3 hover:-translate-y-2 duration-300"
            >
              <div className="flex flex-row justify-between items-center">
                <span className="text-AAsecondary font-mono text-xs">{project.category}</span>
                <a href={project.link} target={"_blank"} rel="noreferrer">
                  <ExternalLink url={project.link} router={router} />
                </a>
              </div>
              <span className="text-gray-200 font-bold text-lg">{project.title}</span>
              <p className="text-gray-400 text-sm">{project.description}</p>
              {project.role && <span className="text-AAsecondary font-mono text-xs">Role: {project.role}</span>}
              {project.tags && (
                <div className="flex flex-wrap font-mono text-xs text-gray-400 space-x-3 pt-1">
                  {project.tags.map(tag => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
