import { motion, AnimatePresence } from "framer-motion";
import type { Dungeon } from "@/data/dungeons";
import AboutDungeon from "./dungeons/AboutDungeon";
import SkillsDungeon from "./dungeons/SkillsDungeon";
import ProjectsDungeon from "./dungeons/ProjectsDungeon";
import ExperienceDungeon from "./dungeons/ExperienceDungeon";
import AchievementsDungeon from "./dungeons/AchievementsDungeon";
import ContactDungeon from "./dungeons/ContactDungeon";

interface DungeonModalProps {
  dungeon: Dungeon | null;
  onClose: () => void;
}

const modalVariants = {
  hidden: { scale: 0.8, opacity: 0, y: 20 },
  visible: {
    scale: 1, opacity: 1, y: 0,
    transition: { type: "spring" as const, damping: 25, stiffness: 300 },
  },
  exit: { scale: 0.9, opacity: 0, transition: { duration: 0.2 } },
};

const backdropVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
  exit: { opacity: 0 },
};

const dungeonContent: Record<number, React.FC> = {
  1: AboutDungeon,
  2: SkillsDungeon,
  3: ProjectsDungeon,
  4: ExperienceDungeon,
  5: AchievementsDungeon,
  6: ContactDungeon,
};

export default function DungeonModal({ dungeon, onClose }: DungeonModalProps) {
  const Content = dungeon ? dungeonContent[dungeon.id] : null;

  return (
    <AnimatePresence>
      {dungeon && Content && (
        <>
          <motion.div
            className="fixed inset-0 z-40"
            style={{ backdropFilter: "blur(4px)", background: "rgba(0,0,0,0.6)" }}
            variants={backdropVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={onClose}
          />
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none"
            variants={backdropVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            <motion.div
              className="obsidian-panel w-full max-w-2xl max-h-[85vh] overflow-y-auto p-6 pointer-events-auto"
              variants={modalVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              <div className="gold-border-bottom pb-4 mb-6 flex items-center justify-between">
                <div>
                  <p className="text-mana text-[10px] font-data tracking-wider mb-1">
                    [LVL {dungeon.level}] DUNGEON {dungeon.id}
                  </p>
                  <h2 className="font-display text-gold text-lg tracking-wider">{dungeon.name}</h2>
                  <p className="text-muted-foreground text-xs mt-1">{dungeon.subtitle}</p>
                </div>
                <button
                  onClick={onClose}
                  className="text-muted-foreground hover:text-foreground transition-colors font-display text-xs border border-muted-foreground/30 px-3 py-1 hover:border-mana/50"
                >
                  [ESC]
                </button>
              </div>

              <Content />
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
