import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { Dungeon } from "@/data/dungeons";

interface DungeonMarkerProps {
  dungeon: Dungeon;
  visited: boolean;
  onClick: () => void;
}

export default function DungeonMarker({ dungeon, visited, onClick }: DungeonMarkerProps) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      className="absolute z-10 cursor-pointer"
      style={{ left: `${dungeon.x}%`, top: `${dungeon.y}%`, transform: "translate(-50%, -50%)" }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      onClick={onClick}
      whileHover={{ scale: 1.15 }}
      whileTap={{ scale: 0.95 }}
    >
      {/* Glow ring */}
      <motion.div
        className="absolute inset-0 rounded-full"
        style={{
          background: visited
            ? "radial-gradient(circle, hsl(45 93% 56% / 0.3), transparent 70%)"
            : "radial-gradient(circle, hsl(187 85% 53% / 0.3), transparent 70%)",
          width: "80px",
          height: "80px",
          left: "-16px",
          top: "-16px",
        }}
        animate={{ opacity: hovered ? 1 : 0.5, scale: hovered ? 1.3 : 1 }}
        transition={{ duration: 0.3 }}
      />

      {/* Dungeon icon */}
      <motion.div
        className={`relative flex items-center justify-center w-12 h-12 text-2xl ${
          visited ? "border-gold" : "border-mana"
        }`}
        style={{
          background: "hsl(220 30% 8% / 0.9)",
          border: `2px solid`,
          clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)",
        }}
        animate={{ y: [0, -4, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: dungeon.id * 0.4 }}
      >
        <span>{dungeon.icon}</span>
      </motion.div>

      {/* Tooltip */}
      <AnimatePresence>
        {hovered && (
          <motion.div
            className="rpg-tooltip absolute left-1/2 -translate-x-1/2 bottom-full mb-3 px-3 py-2 whitespace-nowrap pointer-events-none"
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 5 }}
            transition={{ duration: 0.15 }}
          >
            <p className="text-gold font-display text-[10px] tracking-wider">
              [LVL {dungeon.level}] {dungeon.name}
            </p>
            <p className="text-muted-foreground text-[9px] mt-0.5">{dungeon.subtitle}</p>
            {visited && <p className="text-gold text-[9px] mt-1">✦ CLEARED</p>}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
