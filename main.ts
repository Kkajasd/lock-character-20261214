// Lock the Character, Lock the Look — make.fun entry.
// One reusable AI-video character-consistency formula, 1-1000 chars,
// written to /output/entry.txt. Node stdlib only.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = [
  "1 SHEET (once): front/side/back + close-up, grey backdrop, hero outfit. Anchors verbatim: age, face, hair colour/parting/length, eyes, skin, marks, build, wardrobe+prop, hex colours.",
  "2 LOCK: sheet as character reference EVERY shot; same model+seed family; LoRA (20-30 stills, trigger word) if supported. Never re-describe face—paste anchors.",
  "3 SHOT: '[anchors], [wardrobe+hex], [action], [setting], [lens/move], [light], photoreal, 24fps' + negative 'different person, changed hair/outfit, extra fingers, warped hands, text'.",
  "4 CONTINUITY: log wardrobe/prop state; match screen direction, eyeline, light; start each clip from previous last frame.",
  "5 VOICE: one cloned/TTS voice ID, fixed settings; lip-sync after picture lock; constant room tone/music bed.",
  "6 QC: face vs sheet at 0/50/100%; hands, wardrobe, prop side; redo failed shots only, one variable at a time.",
  "7 FIXES: drift→raise ref weight, lower motion; flicker→lower CFG, add 'stable identity'; wrong outfit→repeat garment+hex.",
].join("\n");

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
console.log(entry);
console.log(`chars=${entry.length}`);
