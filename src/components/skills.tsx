import React from "react";
import {
  Server,
  LayoutTemplate,
  Wrench,
  GraduationCap,
  Cpu,
  Database,
  Code2,
  Cloud,
  Terminal,
  Container,
  GitBranch,
  BrainCircuit,
  Settings,
  MonitorSmartphone,
  Network,
  LucideIcon,
} from "lucide-react";
import { FlickeringGrid } from "./ui/flickering-grid";

type Node = {
  id: string;
  label: string;
  x: number;
  y: number;
  color: string;
  parentId?: string;
  icon?: LucideIcon;
};

const centerNode: Node = {
  id: "center",
  label: "Suman\nMishra",
  x: 400,
  y: 300,
  color: "#22d3ee",
  icon: Cpu,
};

const categoryNodes: Node[] = [
  {
    id: "backend",
    label: "Backend",
    x: 550,
    y: 180,
    color: "#818cf8",
    icon: Server,
  },
  {
    id: "frontend",
    label: "Frontend",
    x: 550,
    y: 420,
    color: "#34d399",
    icon: LayoutTemplate,
  },
  {
    id: "tools",
    label: "Tools",
    x: 250,
    y: 420,
    color: "#c084fc",
    icon: Wrench,
  },
  {
    id: "learning",
    label: "Learning",
    x: 250,
    y: 180,
    color: "#fbbf24",
    icon: GraduationCap,
  },
];

const leafNodes: Node[] = [
  {
    id: "nodejs",
    parentId: "backend",
    label: "Node.js",
    x: 550,
    y: 60,
    color: "#818cf8",
    icon: Server,
  },
  {
    id: "express",
    parentId: "backend",
    label: "Express",
    x: 700,
    y: 120,
    color: "#818cf8",
    icon: Code2,
  },
  {
    id: "postgres",
    parentId: "backend",
    label: "PostgreSQL",
    x: 720,
    y: 240,
    color: "#818cf8",
    icon: Database,
  },
  {
    id: "mongodb",
    parentId: "backend",
    label: "MongoDB",
    x: 560,
    y: 300,
    color: "#818cf8",
    icon: Database,
  },
  {
    id: "rest",
    parentId: "backend",
    label: "REST APIs",
    x: 400,
    y: 100,
    color: "#818cf8",
    icon: Network,
  },
  {
    id: "react",
    parentId: "frontend",
    label: "React",
    x: 720,
    y: 360,
    color: "#34d399",
    icon: Code2,
  },
  {
    id: "typescript",
    parentId: "frontend",
    label: "TypeScript",
    x: 740,
    y: 460,
    color: "#34d399",
    icon: Code2,
  },
  {
    id: "htmlcss",
    parentId: "frontend",
    label: "HTML/CSS",
    x: 660,
    y: 550,
    color: "#34d399",
    icon: MonitorSmartphone,
  },
  {
    id: "tailwind",
    parentId: "frontend",
    label: "TailwindCSS",
    x: 500,
    y: 570,
    color: "#34d399",
    icon: LayoutTemplate,
  },
  {
    id: "nextjs",
    parentId: "frontend",
    label: "Next.js",
    x: 380,
    y: 500,
    color: "#34d399",
    icon: Code2,
  },
  {
    id: "vscode",
    parentId: "tools",
    label: "VS Code",
    x: 260,
    y: 300,
    color: "#c084fc",
    icon: Terminal,
  },
  {
    id: "postman",
    parentId: "tools",
    label: "Postman",
    x: 100,
    y: 380,
    color: "#c084fc",
    icon: Network,
  },
  {
    id: "docker",
    parentId: "tools",
    label: "Docker",
    x: 100,
    y: 500,
    color: "#c084fc",
    icon: Container,
  },
  {
    id: "git",
    parentId: "tools",
    label: "Git/GitHub",
    x: 240,
    y: 560,
    color: "#c084fc",
    icon: GitBranch,
  },

  {
    id: "devops",
    parentId: "learning",
    label: "DevOps",
    x: 140,
    y: 250,
    color: "#fbbf24",
    icon: Settings,
  },
];

const allNodes = [centerNode, ...categoryNodes, ...leafNodes];

const SkillGraph: React.FC = () => {
  const getNode = (id: string) => allNodes.find((n) => n.id === id);

  return (
    <div className="flex items-center justify-center w-full h-auto overflow-hidden">
      <div className="hidden md:block absolute top-[-5%] left-[10%] w-118 h-112 z-0 opacity-80">
        <FlickeringGrid
          className="w-full h-full mask-[radial-gradient(circle,white,transparent_70%)]"
          squareSize={5}
          gridGap={5}
          color="#6366f1"
          maxOpacity={0.28}
        />
      </div>
      <div className="hidden md:block absolute bottom-[-5%] right-[-4%] w-118 h-100 z-0 opacity-80">
        <FlickeringGrid
          className="w-full h-full mask-[radial-gradient(circle,white,transparent_70%)]"
          squareSize={5}
          gridGap={5}
          color="#635567"
          maxOpacity={0.28}
        />
      </div>
      <div className="hidden md:block absolute bottom-[-5%] left-[-24%] w-60 h-112 z-0 opacity-80">
        <FlickeringGrid
          className="w-full h-full mask-[radial-gradient(circle,white,transparent_70%)]"
          squareSize={5}
          gridGap={5}
          color="#63a3f1"
          maxOpacity={0.28}
        />
      </div>
      <svg viewBox="0 0 800 600" className="w-full max-w-5xl h-auto">
        <defs>
          <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="6" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {categoryNodes.map((cat) => (
          <line
            key={`link-center-${cat.id}`}
            x1={centerNode.x}
            y1={centerNode.y}
            x2={cat.x}
            y2={cat.y}
            stroke={cat.color}
            strokeWidth="2"
            opacity="0.3"
          />
        ))}

        {leafNodes.map((leaf) => {
          const parent = getNode(leaf.parentId!);
          if (!parent) return null;
          return (
            <line
              key={`link-${parent.id}-${leaf.id}`}
              x1={parent.x}
              y1={parent.y}
              x2={leaf.x}
              y2={leaf.y}
              stroke={parent.color}
              strokeWidth="1.5"
              strokeDasharray="4 4"
              opacity="0.2"
            />
          );
        })}

        {leafNodes.map((node) => {
          const Icon = node.icon;
          return (
            <g key={node.id} transform={`translate(${node.x}, ${node.y}) `}>
              <rect
                x="-60"
                y="-20"
                width="120"
                height="40"
                fill="#18181b"
                stroke={node.color}
                strokeWidth="1.5"
                rx="9"
                ry="9"
                opacity="0.8"
              />
              {Icon && (
                <foreignObject x="-50" y="-10" width="16" height="20">
                  <div className="flex items-center justify-center w-full h-full">
                    <Icon size={14} color={node.color} />
                  </div>
                </foreignObject>
              )}
              <text
                fill="#e4e4e7"
                fontSize="14"
                textAnchor="start"
                x={Icon ? "-25" : "-40"}
                dy="4"
                fontWeight="500"
              >
                {node.label}
              </text>
            </g>
          );
        })}

        {categoryNodes.map((node) => {
          const Icon = node.icon;
          return (
            <g key={node.id} transform={`translate(${node.x}, ${node.y})`}>
              <rect
                x="-70"
                y="-25"
                width="140"
                height="50"
                fill="#18181b"
                stroke={node.color}
                strokeWidth="2"
                filter="url(#glow)"
                rx="12"
                ry="12"
                opacity="0.9"
              />
              {Icon && (
                <foreignObject x="-55" y="-12" width="24" height="24">
                  <div className="flex items-center justify-center w-full h-full">
                    <Icon size={20} color={node.color} />
                  </div>
                </foreignObject>
              )}
              <text
                fill="#ffffff"
                fontSize="14"
                textAnchor="start"
                x="-20"
                dy="5"
                fontWeight="600"
              >
                {node.label}
              </text>
            </g>
          );
        })}

        <g transform={`translate(${centerNode.x}, ${centerNode.y})`}>
          <circle
            r="45"
            fill="#18181b"
            stroke={centerNode.color}
            strokeWidth="3"
            filter="url(#glow)"
          />
          {centerNode.icon && (
            <foreignObject x="-16" y="-30" width="32" height="32">
              <div className="flex items-center justify-center w-full h-full">
                {React.createElement(centerNode.icon, {
                  size: 28,
                  color: centerNode.color,
                })}
              </div>
            </foreignObject>
          )}
          {centerNode.label.split("\n").map((line, i) => (
            <text
              key={i}
              fill="#ffffff"
              fontSize="12"
              fontWeight="bold"
              textAnchor="middle"
              dy={i === 0 ? "10" : "24"}
            >
              {line}
            </text>
          ))}
        </g>
      </svg>
    </div>
  );
};

export default SkillGraph;
