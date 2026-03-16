import { useState, useCallback } from "react";
import { motion } from "framer-motion";
import worldMapBg from "@/assets/world-map-bg.jpg";
import { dungeons } from "@/data/dungeons";
import DungeonMarker from "@/components/DungeonMarker";
import MapPaths from "@/components/MapPaths";
import DungeonModal from "@/components/DungeonModal";
import Minimap from "@/components/Minimap";
import MusicToggle from "@/components/MusicToggle";
import QuestToast from "@/components/QuestToast";
import { useAchievements } from "@/hooks/useAchievements";
import type { Dungeon } from "@/data/dungeons";

export default function Index() {
  const [activeDungeon, setActiveDungeon] = useState<Dungeon | null>(null);
  const { visited, markVisited, questComplete, setQuestComplete } = useAchievements();
  const [mapReady, setMapReady] = useState(false);

  const handleDungeonClick = useCallback(
    (dungeon: Dungeon) => {
      markVisited(dungeon.id);
      setActiveDungeon(dungeon);
    },
    [markVisited]
  );

  const handleMinimapClick = useCallback(
    (id: number) => {
      const d = dungeons.find((d) => d.id === id);
      if (d) handleDungeonClick(d);
    },
    [handleDungeonClick]
  );

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-map">
      {/* Fade-in from black */}
      <motion.div
        className="absolute inset-0 z-20 bg-background pointer-events-none"
        initial={{ opacity: 1 }}
        animate={{ opacity: 0 }}
        transition={{ duration: 1.5, delay: 0.3 }}
      />

      {/* Hero header */}
      <motion.div
        className="absolute top-6 left-6 z-20 pointer-events-none"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 0.6 }}
      >
        <h1 className="font-display text-foreground text-lg md:text-2xl tracking-wider">
          A NEW CHALLENGER APPROACHES
        </h1>
        <p className="text-mana text-[10px] md:text-xs font-data mt-1">
          LEVEL 24 GAME DEVELOPER | SHADER MAGIC & C# ALCHEMY
        </p>
        <p className="text-muted-foreground text-[9px] font-data mt-2">
          ◈ CLICK A DUNGEON TO EXPLORE THE REALM
        </p>
      </motion.div>

      {/* World map */}
      <motion.div
        className="absolute inset-0"
        initial={{ scale: 1.1, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
        onAnimationComplete={() => setMapReady(true)}
      >
        <img
          src={worldMapBg}
          alt="Fantasy world map"
          className="w-full h-full object-cover"
          loading="eager"
        />
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-background/40" />
      </motion.div>

      {/* Paths */}
      {mapReady && <MapPaths visited={visited} />}

      {/* Dungeons */}
      {mapReady &&
        dungeons.map((d) => (
          <DungeonMarker
            key={d.id}
            dungeon={d}
            visited={visited.has(d.id)}
            onClick={() => handleDungeonClick(d)}
          />
        ))}

      {/* Progress */}
      <motion.div
        className="fixed bottom-4 left-4 z-20 flex items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
      >
        <span className="text-[9px] font-data text-muted-foreground">PROGRESS:</span>
        <div className="flex gap-1">
          {dungeons.map((d) => (
            <div
              key={d.id}
              className={`w-3 h-3 ${
                visited.has(d.id)
                  ? "bg-gold shadow-[0_0_6px_hsl(var(--gold)/0.5)]"
                  : "bg-muted"
              }`}
              style={{ clipPath: "polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)" }}
              title={d.name}
            />
          ))}
        </div>
        <span className="text-[9px] font-data text-muted-foreground">{visited.size}/6</span>
      </motion.div>

      {/* Modal */}
      <DungeonModal dungeon={activeDungeon} onClose={() => setActiveDungeon(null)} />

      {/* Minimap */}
      <Minimap visited={visited} onDungeonClick={handleMinimapClick} />

      {/* Music toggle */}
      <MusicToggle />

      {/* Quest complete toast */}
      <QuestToast show={questComplete} onClose={() => setQuestComplete(false)} />
    </div>
  );
}
