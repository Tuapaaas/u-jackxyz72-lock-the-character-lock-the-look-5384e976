import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const FORMULA = `LOCKED LOOK: reuse,swap [ ].
1) SHEET Mina Vale28: oval face,amber eyes,left-cheek mole,black bob/teal underlayer,slim168cm;mustard raincoat,cream turtleneck,black boots,red scarf. Front/side/back/expressions,grey,seed4177=refs R1-4;never reword.
2) SHOT "[Mina+anchors],[action],[place],[35mm eye-level dolly-in],soft window key,shallow depth,cinematic3D,9:16,1080x1920,24fps,5s"+R1-4. Neg:"extra fingers,morph face,outfit/colour change,text,watermark".
3) LOCK seed4177+shot#,LoRA/identity.85 if any,ref.75,motion.45;freeze wardrobe/props/set;start=prior last frame,8f fade.
4) SOUND 1 voice:warm alto,pace.95,pitch-1;max14 words/5s,.3s head/tail silence,lip-sync post-lock;ambience-28dB,music-20dB duck6dB,SFX=seen actions.
5) QC reject mole/scarf/palette shift,broken hands,lip drift>2f;deflicker+denoise,seed+1 regen morphs;upscale2x,interpolate<24fps only;H.264 CRF16,AAC192k,-14LUFS.
FIX drift:ref.9,3s;outfit swap:lock frame1,coat/scarf in Neg;lip lag:re-time,resync;flicker:motion.3.`;

// Guard: keep FORMULA within the 1-1000 character entry limit.

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), FORMULA, "utf8");
console.log(`Wrote entry.txt (${[...FORMULA].length} characters) to ${outDir}`);
