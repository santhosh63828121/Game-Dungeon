import { dungeons, mapPaths } from "@/data/dungeons";

interface MapPathsProps {
  visited: Set<number>;
}

export default function MapPaths({ visited }: MapPathsProps) {
  return (
    <svg className="absolute inset-0 w-full h-full pointer-events-none z-0" preserveAspectRatio="none">
      <defs>
        <filter id="pathGlow">
          <feGaussianBlur stdDeviation="2" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      {mapPaths.map(([fromId, toId], i) => {
        const from = dungeons.find((d) => d.id === fromId)!;
        const to = dungeons.find((d) => d.id === toId)!;
        const bothVisited = visited.has(fromId) && visited.has(toId);

        return (
          <line
            key={i}
            x1={`${from.x}%`}
            y1={`${from.y}%`}
            x2={`${to.x}%`}
            y2={`${to.y}%`}
            stroke={bothVisited ? "hsl(45, 93%, 56%)" : "hsl(187, 85%, 53%)"}
            strokeWidth="2"
            strokeDasharray="8 6"
            strokeOpacity={bothVisited ? 0.7 : 0.3}
            filter="url(#pathGlow)"
          />
        );
      })}
    </svg>
  );
}
