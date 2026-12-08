import { useState } from "react";
import { cn } from "@/lib/utils";

// The ATP Investment Platform, part by part. Only confirmed facts go in `detail`.
type PartId = "web" | "mobile" | "nginx" | "api" | "engine" | "db" | "files";

const parts: Record<PartId, { name: string; role: string; detail: string }> = {
  web: { name: "Next.js", role: "web app", detail: "The customer-facing web app, built with Next.js." },
  mobile: { name: "React Native", role: "mobile app", detail: "The customer mobile app, built with React Native." },
  nginx: {
    name: "nginx",
    role: "web server",
    detail: "Runs on the VPS. Deployment uses Docker, Coolify and Dokploy.",
  },
  api: {
    name: "Spring Boot",
    role: "API with JWT auth",
    detail: "The backend API. Spring Security handles JWT authentication and Spring Data JPA handles persistence.",
  },
  engine: {
    name: "Profit engine",
    role: "scheduled job",
    detail:
      "Calculates profit over time. Every run recalculates from the start of the year, so re-running it always produces the same figures.",
  },
  db: { name: "PostgreSQL", role: "database", detail: "The primary database, accessed through Spring Data JPA." },
  files: { name: "MinIO", role: "file storage", detail: "Object storage for files." },
};

const order: PartId[] = ["web", "mobile", "nginx", "api", "engine", "db", "files"];

// Geometry in a 440 x 476 viewBox. The flow runs top to bottom: clients, edge, API (with the engine inside), data.
const box: Record<PartId, { x: number; y: number; w: number; h: number }> = {
  web: { x: 0, y: 0, w: 208, h: 64 },
  mobile: { x: 232, y: 0, w: 208, h: 64 },
  nginx: { x: 120, y: 112, w: 200, h: 64 },
  api: { x: 40, y: 216, w: 360, h: 148 },
  engine: { x: 56, y: 284, w: 328, h: 66 },
  db: { x: 0, y: 412, w: 208, h: 64 },
  files: { x: 232, y: 412, w: 208, h: 64 },
};

const edges = [
  { d: "M104 64V88H220V112", delay: "0s" },
  { d: "M336 64V88H220", delay: "0.3s" },
  { d: "M220 176V216", delay: "0.7s" },
  { d: "M220 364V388H104V412", delay: "1.1s" },
  { d: "M220 364V388H336V412", delay: "1.4s" },
];

const SystemMap = () => {
  const [active, setActive] = useState<PartId>("api");
  const current = parts[active];

  const node = (id: PartId) => {
    const b = box[id];
    const isActive = active === id;
    const isApi = id === "api";
    const isEngine = id === "engine";
    return (
      <g
        key={id}
        className="map-node group"
        role="button"
        tabIndex={0}
        aria-label={`${parts[id].name}, ${parts[id].role}`}
        aria-pressed={isActive}
        onClick={() => setActive(id)}
        onMouseEnter={() => setActive(id)}
        onFocus={() => setActive(id)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            setActive(id);
          }
        }}
      >
        <rect
          x={b.x}
          y={b.y}
          width={b.w}
          height={b.h}
          rx={isEngine ? 8 : 12}
          strokeWidth={1.25}
          className={cn(
            "transition-colors duration-200",
            isActive ? "fill-primary/10 stroke-signal" : "fill-card stroke-border group-hover:stroke-muted-foreground",
            isEngine && !isActive && "fill-muted",
          )}
        />
        <text
          x={b.x + 16}
          y={isApi ? b.y + 34 : b.y + 28}
          className="fill-foreground font-display"
          fontSize={isApi ? 19 : 17}
          fontWeight={600}
          pointerEvents="none"
        >
          {parts[id].name}
        </text>
        <text
          x={b.x + 16}
          y={isApi ? b.y + 56 : b.y + 49}
          className="fill-muted-foreground"
          fontSize={14}
          pointerEvents="none"
        >
          {parts[id].role}
        </text>
      </g>
    );
  };

  return (
    <div className="panel p-5 sm:p-7">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h2 className="font-display text-lg font-semibold">ATP Investment Platform</h2>
        <p className="text-sm text-muted-foreground">Select a part to see what it does</p>
      </div>

      <svg
        viewBox="0 0 440 476"
        role="group"
        aria-label="System map of the ATP Investment Platform"
        className="mx-auto mt-6 h-auto w-full max-w-[26rem]"
      >
        {edges.map((e) => (
          <path key={e.d} d={e.d} fill="none" className="stroke-border" strokeWidth={2} />
        ))}
        {edges.map((e) => (
          <path
            key={e.d}
            d={e.d}
            pathLength={1}
            fill="none"
            className="trace stroke-signal"
            strokeWidth={2}
            style={{ animationDelay: e.delay }}
          />
        ))}
        {order.map(node)}
      </svg>

      <div aria-live="polite" className="mt-6 min-h-[6.5rem] border-t border-border pt-5">
        <p className="font-display text-lg font-semibold">
          {current.name} <span className="font-sans text-sm font-normal text-muted-foreground">{current.role}</span>
        </p>
        <p className="mt-1.5 max-w-[60ch] text-sm text-muted-foreground text-pretty">{current.detail}</p>
      </div>
    </div>
  );
};

export default SystemMap;
