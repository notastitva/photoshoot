import fs from 'node:fs';
import vm from 'node:vm';

const html = fs.readFileSync('index.html', 'utf8');

// 1. Validate inline script syntax
const scriptMatches = [...html.matchAll(/<script(?![^>]*src=)[^>]*>([\s\S]*?)<\/script>/gi)];
if (scriptMatches.length === 0) {
  console.error('No inline script block found in index.html');
  process.exit(1);
}
for (let i = 0; i < scriptMatches.length; i++) {
  try {
    new vm.Script(scriptMatches[i][1], { filename: `index.html#script-${i + 1}` });
  } catch (err) {
    console.error(`Syntax error in inline script #${i + 1}:`, err.message);
    process.exit(1);
  }
}

// 2. Verify all local image assets referenced in index.html exist
const imgMatches = [...html.matchAll(/\.\/src\/assets\/images\/[a-zA-Z0-9_.-]+\.(?:jpg|jpeg|png|webp)/g)];
const uniqueImgs = [...new Set(imgMatches.map((m) => m[0]))];
if (uniqueImgs.length !== 4) {
  console.error(`Expected 4 Sundar Nursery zone images (no personal outfit photos), found ${uniqueImgs.length}`);
  process.exit(1);
}
for (const rel of uniqueImgs) {
  const clean = rel.replace(/^\.\//, '');
  if (!fs.existsSync(clean)) {
    console.error(`Missing image asset: ${clean}`);
    process.exit(1);
  }
}

// 3. Verify neutral storage key and zero stale/personal identifiers
const STORAGE_KEY = 'sundar_nursery_shoot_planner_v3';
if (!html.includes(STORAGE_KEY)) {
  console.error(`Missing required localStorage key ${STORAGE_KEY}`);
  process.exit(1);
}

const forbidden = [
  'astitva', 'irya', 'gupta',
  'drone', 'drones',
  'Agrasen ki Baoli', 'Lodhi Art District', 'Mehrauli Archaeological',
  'KALESHI AURAT', 'CALM AADMI', 'Fabcafe',
  'outfit_1_', 'outfit_2_', 'outfit_3_', 'outfit_4_'
];
const lower = html.toLowerCase();
for (const term of forbidden) {
  if (lower.includes(term.toLowerCase())) {
    console.error(`Found disallowed/personal reference: "${term}"`);
    process.exit(1);
  }
}

console.log(`Lint passed: ${scriptMatches.length} script block(s) valid, ${uniqueImgs.length} local zone images verified, 0 personal/drone/stale references.`);
