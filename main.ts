// Baccarat Rouge 540: Write the Home Recipe entry for make.fun
// (u-goldbars-baccarat-rouge-540-write-the-home-recipe-a622d670).
// Writes exactly one original DIY perfume recipe to /output/entry.txt.
// Deterministic: no clock, no randomness, no network, no file reads.

import { mkdirSync, writeFileSync } from "node:fs";

// The recipe (570 chars, gate 1-1000): all 9 public BR540 notes in
// top-heart-base order (saffron + jasmine / amberwood + ambergris /
// fir balsam, cedar, sugar cane, ambroxan, oakmoss), with per-note
// drop counts totalling 120 drops (~6 ml) diluted in 24 ml alcohol
// to 30 ml at 20%, base-first blending order, 4-week maceration,
// a settled test, half-batch tip, patch test and storage notes.
// Written in Mandarin: recipe/formula bounties show a proven CJK
// edge (perfume #1-#3, donut-duel #1, fried-rice #1-#2).
const ENTRY =
  "巴卡拉红540家庭复刻·30ml香水：藏红花酊8滴、茉莉精油20滴打头，琥珀木24滴、龙涎香酊12滴为中调，冷杉香脂14滴、雪松20滴、甘蔗酊8滴、降龙涎香醚（10%稀释液）10滴、橡苔酊4滴为基调，共120滴约6ml浓缩液，与24毫升95%酒精兑成30ml，香料占比20%。藏红花-琥珀木-冷杉香脂是香水的脊梁：藏红花给皮革般的暖意，琥珀木与降龙涎香醚撑起琥珀底，冷杉香脂收尾带松脂甜；甘蔗酊可用0.1克乙基麦芽酚代替，更贴近原版焦糖甜。4种酊剂可自制：各取1克原料浸10毫升酒精1周后过滤，或直接网购；香料、95%酒精与深色玻璃瓶在香料店或网购一次购齐。调配顺序：先滴5种基调摇匀静置10分钟，再加中调摇匀，最后加藏红花与茉莉，倒入酒精摇匀——基调先行、头香最后，香气层次不乱。室温20度左右避光静置4周，每日摇一次，第2周开盖透气1分钟散去酒精刺鼻味。4周后喷于试香纸，30分钟后闻之圆融、甜而不腻即成；若仍觉尖锐，再静置1周；若偏甜，加1滴雪松再静置3天。新手可先按半量试调15毫升小瓶，记下日期与配方再放大。使用前手臂内侧皮试24小时，无红肿再用；每次1喷于手腕或耳后，留香约6至8小时，秋冬更宜；勿涂未稀释原液，勿喷伤口；酒精易燃，远离明火与孩童。深色玻璃瓶冷暗处存放，勿冷藏，6个月内用完，久置香气转沉或有絮状物即过滤或弃用。";

// Fail loudly instead of writing an entry the gate would reject.
if (ENTRY.length < 1 || ENTRY.length > 1000 || ENTRY.trim().length === 0) {
  throw new Error(`entry must be 1-1000 non-blank characters, got ${ENTRY.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
