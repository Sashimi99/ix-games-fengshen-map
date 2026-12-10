(()=>{
// Stage number, original reward slot, roster index, registration ID, model ID.
// Each group's script anchor is the first outcome branch after all original awards.
const COMPACT_REWARD_STAGES = [
  [4, 0x6059, [[0x1e, 87, 0xbc, 0x70]]],
  [8, 0x76db, [[0x1f, 82, 0xb3, 0x4d]]],
  [11, 0x847a, [[0x1b, 43, 0x53, 0x53], [0x1c, 88, 0xbd, 0x90]]],
  [14, 0x9396, [[0x22, 93, 0xc2, 0x80]]],
  [17, 0xa29e, [[0x21, 89, 0xbe, 0x72]]],
  [22, 0xbe5a, [[0x1d, 90, 0xbf, 0x30], [0x1c, 91, 0xc0, 0x2f]]],
  [24, 0xc7ff, [[0x1c, 52, 0x5d, 0x5d], [0x1d, 92, 0xc1, 0x8f]]],
  [30, 0xe80a, [[0x1b, 51, 0x5c, 0x5c], [0x1c, 75, 0x7f, 0x7f]]],
];

function rewardBytes(source) {
  return Uint8Array.from(source.trim().split(/\s+/), byte => parseInt(byte, 16));
}

// Opcode 08 entry in E000, with ES:DI at the first operand. Match bank E7,
// operand pointer and current scenario. Call the unmodified D000:7AAE join
// routine only for an inactive matching roster identity. Restore its scratch
// words and mapping, then replay the original instructions displaced by lcall.
const code = rewardBytes(`
  9c 60 06 36 80 3e 75 08 e7 75 7c be 00 00 b9 00 00
  2e 3b 3c 75 6c 2e 8a 44 02 36 38 06 48 02 75 61
  31 c0 2e 8a 44 03 9a 12 6e 00 f0 26 80 7e 00 00 75 4f
  2e 8b 44 04 26 39 46 01 75 45
  36 ff 36 00 02 36 ff 36 02 02 36 ff 36 04 02 36 ff 36 06 02
  36 c7 06 00 02 ff ff 36 c7 06 02 02 ff ff
  31 d2 2e 8a 54 06 9a ae 7a 00 d0
  36 8f 06 06 02 36 8f 06 04 02 36 8f 06 02 02 36 8f 06 00 02
  b0 e7 e6 c3 83 c6 07 e2 8a
  07 61 9d 26 8a 05 47 26 8a 25 cb
`);
const rewardTable = COMPACT_REWARD_STAGES.flatMap(([stage, anchor, units]) =>
  units.flatMap(([slot, index, id, model]) => {
    const operand = anchor + 1;
    return [operand & 255, operand >> 8, stage - 1, index, id, model, slot];
  }));
const REWARD_CODE_AT = 0x1ff260;
const tableAddress = (REWARD_CODE_AT & 65535) + code.length;
code.set([tableAddress & 255, tableAddress >> 8], 12);
code[15] = rewardTable.length / 7;
const rewardPayload = Uint8Array.of(...code, ...rewardTable);

const UNANNOUNCED_REWARD_PATCH = [
  {at: 0x1e5d8c, before: rewardBytes('26 8a 05 47 26 8a 25'), after: rewardBytes('9a 60 f2 00 f0 90 90')},
  {at: REWARD_CODE_AT, before: new Uint8Array(rewardPayload.length).fill(255), after: rewardPayload},
];

// Original dialogue IDs, ordered like the unit rows above, and the original
// low-bank branch destinations of each displaced post-award condition.
const rewardNotices = [
  [[0x3cc], 0x606f], [[0x3e0], 0x76f1],
  [[0x3ce, 0x3cd], 0x8490], [[0x3cf], 0x93ac],
  [[0x3d0], 0xa2b4], [[0x3d1, 0x3d2], 0xbe70],
  [[0x3d3, 0x3d4], 0xc815], [[0x3d5, 0x3d6], 0xe820],
];
const scriptAt = 0x7f992;
const script = [];
const jumpTo = address => [0x09, address & 255, address >> 8];
const paths = COMPACT_REWARD_STAGES.map(([stage, anchor, units], stageIndex) => {
  const [messages, outcome] = rewardNotices[stageIndex];
  const entry = (scriptAt & 65535) + script.length;
  const condition = [0x08, 0x01, 0x01, 0x42, 0x02, 0x00, 0x00, outcome & 255, outcome >> 8];
  for (const [i, [slot, index, id, model]] of units.entries()) {
    // This private 08 operand encoding delegates the join to D000:7AAE.
    // It falls through to the original open/text/wait/close sequence only
    // after the roster changed from inactive to active.
    const message = messages[i];
    const next = (scriptAt & 65535) + script.length + 20;
    script.push(0x08, 0xff, 0x7f, stage - 1, index, id, model, slot, next & 255, next >> 8,
      0x00, 0x02, 0x28, message & 255, message >> 8, 0xfe, 0x04, 0xfe, 0x00, 0x03);
  }
  script.push(...condition, ...jumpTo(anchor + condition.length));
  return {at: 0x70000 + anchor, before: Uint8Array.from(condition.slice(0, 3)), after: Uint8Array.from(jumpTo(entry))};
});

// Stock 08 reads its original operands and clears carry. Private 08 commits
// the next script pointer, sets carry and returns to the stock dispatch loop.
// Preserve registers, the four native join scratch words and the script bank.
const notificationGuard = rewardBytes(`
  36 80 3e 75 08 e7 75 0d 26 80 3d ff 75 07 26 80 7d
  01 7f 74 09 26 8a 05 47 26 8a 25 f8 cb 60 06 26 8a
  45 02 36 38 06 48 02 75 6e 31 c0 26 8a 45 03 26 8b
  5d 04 31 d2 26 8a 55 06 9a 12 6e 00 f0 26 80 7e 00
  00 75 52 26 39 5e 01 75 4c 36 ff 36 00 02 36 ff 36
  02 02 36 ff 36 04 02 36 ff 36 06 02 36 c7 06 00 02
  ff ff 36 c7 06 02 02 ff ff 9a ae 7a 00 d0 36 8f 06
  06 02 36 8f 06 04 02 36 8f 06 02 02 36 8f 06 00 02
  b0 e7 e6 c3 26 f6 46 00 01 74 06 07 83 c7 09 eb 05
  07 26 8b 7d 07 36 89 3e 77 08 8b ec 89 7e 00 61 f9 cb
`);
const COMPACT_REWARD_PATCH = [
  ...paths,
  {at: scriptAt, before: new Uint8Array(script.length).fill(255), after: Uint8Array.from(script)},
  {at: 0x1e5d8c, before: rewardBytes('26 8a 05 47 26 8a 25'), after: rewardBytes('9a 60 f3 00 f0 72 55')},
  {at: 0x1ff360, before: new Uint8Array(notificationGuard.length).fill(255), after: notificationGuard},
];

/** COMPACT (Japan, mono) TYPE ROM engine. Browser ES module; no external dependencies. */
const SIZE = 2097152;
const HOOK = 0x1fa9ae;
const CODE = 0x1ff040;
const TABLE = 0x1ff080;
const TABLE_SIZE = 256;
const ORIGINAL = hex('26 8a 56 04 9a 2a 6e 00 f0');
const REDIRECT = hex('9a 40 f0 00 f0 90 90 90 90');
// Original TYPE in DL; preserve BX; table[ROM record index] overrides only 0..4.
// FF preserves the original calculation. F000:6E2A is the original continuation.
const CODE_BYTES = hex('26 8a 56 04 53 31 db 26 8a 5e 02 2e 8a 9f 80 f0 80 fb ff 74 02 8a d3 5b 9a 2a 6e 00 f0 cb');
const TYPES = 'ABCDE';
const PARTS_PATCH = [
  // Leave ID 00 empty and seed IDs 01–13, using the original new-game loop space.
  [0x1d8b77, 'b80000bb0000b90000ba0000c6050083c701403d140072f4',
    'c6050047b91300c6050147e2fab8140031db31c931d29090'],
  // Populate the picker with new copies instead of donor machines.
  [0x1d7642, '8bd1', '31d2'],
  // Consumable copies can outlast stock. Never decrement a zero byte.
  [0x1505aa, '9aa06e00f026fe4e00', '9a80f100f090909090'],
  [0x1ff180, 'ff'.repeat(19), '9aa06e00f09c26807e0000740426fe4e009dcb'],
].map(([at, before, after]) => ({at, before: hex(before), after: hex(after)}));

// Bank E7 clear-reward scripts, indexed by scenario-local unit slot. Each copy
// keeps the original draw/rank branch and its payouts, adds missing unit awards
// through opcode 3C, then jumps back to the original continuation.
const LEGACY_HIDDEN_REWARD_PATCH = [
  [0x75fb5, '38c05f', '0992f9'], // stage 4, slots 1e
  [0x77662, '152303', '0932fa'], // stage 8, slots 1f
  [0x7840c, '381784', '0990fa'], // stage 11, slots 1b/1c
  [0x7932a, '383593', '0901fb'], // stage 14, slots 22
  [0x7a210, '152303', '0964fb'], // stage 17, slots 21
  [0x7bdf9, '3804be', '09dcfb'], // stage 22, slots 1d/1c
  [0x7c79c, '152303', '094cfc'], // stage 24, slots 1c/1d
  [0x7e7dc, '151c02', '09b2fc'], // stage 30, slots 1b/1c
  [0x7f992, null,
    '389df9b9f9d8f9f6f914fa000228cc03fe04fe00033c1efe000228c203fe04fe00033312094660000228' +
    'c503fe04fe000332204e000228b903fe04fe000333093c1efe094660000228b403fe04fe000333040002' +
    '28b703fe04fe000333073c1efe094660000228ba03fe04fe0003330a000228b503fe04fe000333053c1e' +
    'fe094660000228b203fe04fe00033302000228b603fe04fe000333063c1efe09466015230353fa152403' +
    '68fa1525037bfa000228b403fe04fe000333043c1ffe09b776152300000228bc03fe04fe0003330c3c1f' +
    'fe09b776152400000228e003fe04fe00033c1ffe09b776152500000228be03fe04fe0003330e3c1ffe09' +
    'b776389bfaaefac1fad7faecfa000228ce03fe04fe00033c1bfe3c1cfe096284000228cd03fe04fe0003' +
    '3c1cfe3c1bfe096284000228c403fe04fe00033210273c1bfe3c1cfe096284000228b403fe04fe000333' +
    '043c1bfe3c1cfe096284000228ba03fe04fe0003330a3c1bfe3c1cfe096284380cfb1cfb2efb40fb52fb' +
    '000228cf03fe04fe00033c22fe097e93000228b403fe04fe000333043c22fe097e93000228b603fe04fe' +
    '000333063c22fe097e93000228bb03fe04fe0003330b3c22fe097e93000228be03fe04fe0003330e3c22' +
    'fe097e931523038afb1524039dfb152503b2fb152603c7fb000228b103fe04fe000333013c21fe0979a2' +
    '152300000228d003fe04fe00033c21fe0979a2152400000228be03fe04fe0003330e3c21fe0979a21525' +
    '00000228b503fe04fe000333053c21fe0979a2152600000228b203fe04fe000333023c21fe0979a238e7' +
    'fbfafb0dfc22fc37fc000228d103fe04fe00033c1dfe3c1cfe094ebe000228d203fe04fe00033c1cfe3c' +
    '1dfe094ebe000228be03fe04fe0003330e3c1dfe3c1cfe094ebe000228b403fe04fe000333043c1dfe3c' +
    '1cfe094ebe000228bb03fe04fe0003330b3c1dfe3c1cfe094ebe1523036efc15240384fc1525039afc00' +
    '0228d403fe04fe00033c1dfe3c1cfe09f3c7152300000228d303fe04fe00033c1cfe3c1dfe09f3c71524' +
    '00000228d403fe04fe00033c1dfe3c1cfe09f3c7152500000228be03fe04fe0003330e3c1cfe3c1dfe09' +
    'f3c7151c02cafc000228d503fe04fe00033c1bfe3c1cfe09fee7000228d603fe04fe00033c1cfe3c1bfe' +
    '09fee7'],
].map(([at, before, after]) => ({at, before: hex(before ?? 'ff'.repeat(after.length / 2)), after: hex(after)}));

// EXP uses one shared award routine reached by the two allied battle paths
// and the allied intermission roster. Scale its argument after saving registers.
const EXPERIENCE_PATCH = [
  [0x1f9e92, '53 51 52 56 57', 'e9 2b 53 90 90'],
  [0x1ff1c0, null, '53 51 52 56 57 e8 08 00 e9 cc ac'],
  // MAP: saturating 025E += AX. Compare remaining headroom before adding.
  [0x154611, '36 01 06 5e 02', '9a e8 f1 00 f0'],
  [0x1ff1e8, null, '50 f7 d0 36 39 06 5e 02 77 09 f7 d0 36 01 06 5e 02 58 cb 36 c7 06 5e 02 ff ff f9 58 cb'],
  // The reward panel needs to report the scaled amount without changing 025C.
  [0x1f8b1c, '36 a1 5c 02 33 db', '9a 10 f2 00 f0 90'],
  [0x1ff210, null, '51 36 8b 1e 5c 02 31 c9 e8 b5 ff 89 d8 31 db 59 cb'],
  // Presence test only. Summing the three words can wrap to zero.
  [0x1f7f6e, '36 03 06 54 02 36 03 06 56 02', '36 0b 06 54 02 36 0b 06 56 02'],
].map(([at, before, after]) => {
  const bytes = hex(after);
  return {at, before: before ? hex(before) : new Uint8Array(bytes.length).fill(255), after: bytes};
});

const EXPERIENCE_SCALE_AT = 0x1ff1d0;
const EXPERIENCE_SCALE_ORIGINAL = new Uint8Array(21).fill(255);
const EXPERIENCE_SCALES = new Map([[10, hex('09 c9 75 0a 81 fb 99 19 77 04 6b db 0a c3 bb ff ff 31 c9 c3 ff')]]);
for (const multiplier of [100, 1000]) {
  // Range-check CX:BX before multiplying. The low word is then exact.
  const limit = Math.floor(0xffff / multiplier);
  EXPERIENCE_SCALES.set(multiplier, Uint8Array.of(
    0x09, 0xc9, 0x75, 0x0b, 0x81, 0xfb, limit & 0xff, limit >> 8,
    0x77, 0x05, 0x69, 0xdb, multiplier & 0xff, multiplier >> 8, 0xc3,
    0xbb, 0xff, 0xff, 0x31, 0xc9, 0xc3,
  ));
}
const EXPERIENCE_MULTIPLIERS = Object.freeze([...EXPERIENCE_SCALES.keys()]);

function hex(value) {
  const compact = value.replace(/\s+/g, '');
  if (compact.length % 2 || !/^[0-9a-f]*$/i.test(compact)) throw new Error('Invalid hex');
  return Uint8Array.from(compact.match(/../g)?.map(x => parseInt(x, 16)) ?? []);
}
function equalAt(rom, offset, bytes) {
  return bytes.every((byte, i) => rom[offset + i] === byte);
}
function fillIs(rom, start, end, value) {
  for (let i = start; i < end; i++) if (rom[i] !== value) return false;
  return true;
}
function setAt(rom, offset, bytes) { rom.set(bytes, offset); }
function checksum(rom) {
  let sum = 0;
  for (let i = 0; i < SIZE - 2; i++) sum = (sum + rom[i]) & 0xffff;
  return sum;
}
function writeChecksum(rom) {
  const sum = checksum(rom);
  rom[SIZE - 2] = sum & 255;
  rom[SIZE - 1] = sum >>> 8;
}
async function sha256(rom) {
  if (!globalThis.crypto?.subtle) throw new Error('Web Crypto SHA-256 is required');
  const digest = await globalThis.crypto.subtle.digest('SHA-256', rom);
  return Array.from(new Uint8Array(digest), x => x.toString(16).padStart(2, '0')).join('');
}
function validateManifest(manifest) {
  if (manifest?.format !== 'compact1-spirit-type-v1' || manifest.romSize !== SIZE ||
      !Array.isArray(manifest.people) || manifest.people.length !== 76 ||
      !Array.isArray(manifest.existingPatches) || manifest.existingPatches.length !== 7) {
    throw new Error('Wrong COMPACT TYPE manifest');
  }
  const ids = new Set(), indices = new Set();
  for (const p of manifest.people) {
    if (!Number.isInteger(p.id) || !Number.isInteger(p.record) ||
        p.runtimeIndex !== p.record + 1 || p.runtimeIndex < 1 || p.runtimeIndex > 255 ||
        ids.has(p.id) || indices.has(p.runtimeIndex)) throw new Error('Invalid pilot mapping');
    ids.add(p.id); indices.add(p.runtimeIndex);
  }
}
function legacyType(rom) {
  if (!equalAt(rom, HOOK, REDIRECT) || !fillIs(rom, TABLE, TABLE + TABLE_SIZE, 255)) return -1;
  for (let type = 0; type < 5; type++) {
    const old = hex('26 8a 56 04 26 80 7e 02 69 75 02 b2');
    const tail = hex('9a 2a 6e 00 f0 cb');
    if (equalAt(rom, CODE, old) && rom[CODE + old.length] === type &&
        equalAt(rom, CODE + old.length + 1, tail) &&
        fillIs(rom, CODE + 19, CODE + CODE_BYTES.length, 255)) return type;
  }
  return -1;
}

/** Inspect an original, four-patch, or known TYPE-patched ROM and verify its source. */
async function inspectTypeRom(input, manifest) {
  validateManifest(manifest);
  if (!(input instanceof Uint8Array) || input.length !== SIZE) throw new Error('Expected 2 MiB Uint8Array ROM');
  const rom = input.slice();
  if ((rom[SIZE - 2] | rom[SIZE - 1] << 8) !== checksum(rom)) throw new Error('Invalid cartridge checksum');
  const source = rom.slice();
  const settings = {};
  let kind;
  if (equalAt(rom, HOOK, ORIGINAL) && fillIs(rom, CODE, CODE + CODE_BYTES.length, 255) &&
      fillIs(rom, TABLE, TABLE + TABLE_SIZE, 255)) {
    kind = 'original';
  } else if (equalAt(rom, HOOK, REDIRECT) && equalAt(rom, CODE, CODE_BYTES)) {
    kind = 'engine';
    const validIndices = new Set(manifest.people.map(p => p.runtimeIndex));
    for (let i = 0; i < TABLE_SIZE; i++) {
      const v = rom[TABLE + i];
      if (v !== 255 && (!validIndices.has(i) || v > 4)) throw new Error('Invalid TYPE table entry');
    }
    for (const p of manifest.people) {
      const v = rom[TABLE + p.runtimeIndex];
      if (v !== 255) settings[String(p.id)] = TYPES[v];
    }
  } else {
    const type = legacyType(rom);
    if (type < 0) throw new Error('Unknown TYPE hook or program area');
    kind = 'first-phase-hook';
    settings['60'] = TYPES[type];
  }
  setAt(source, HOOK, ORIGINAL);
  source.fill(255, CODE, CODE + CODE_BYTES.length);
  source.fill(255, TABLE, TABLE + TABLE_SIZE);
  const unlimitedParts = PARTS_PATCH.every(({at, after}) => equalAt(source, at, after));
  if (unlimitedParts) {
    for (const {at, before} of PARTS_PATCH) setAt(source, at, before);
  } else if (!PARTS_PATCH.every(({at, before}) => equalAt(source, at, before))) {
    throw new Error('Unknown or incomplete parts patch');
  }
  const rewardPatch = rewardPatchOf(source);
  const legacyHiddenRewards = rewardPatch === LEGACY_HIDDEN_REWARD_PATCH;
  const hiddenRewards = Boolean(rewardPatch && !legacyHiddenRewards);
  const rewardNotifications = rewardPatch === COMPACT_REWARD_PATCH;
  if (rewardPatch) for (const {at, before} of rewardPatch) setAt(source, at, before);
  if (!rewardPatches.every(patch => patch.every(({at, before}) => equalAt(source, at, before)))) {
    throw new Error('Unknown, incomplete or conflicting clear reward patch');
  }
  const experienceMultiplier = EXPERIENCE_MULTIPLIERS.find(multiplier =>
    equalAt(source, EXPERIENCE_SCALE_AT, EXPERIENCE_SCALES.get(multiplier))) ?? null;
  const experienceBoost = experienceMultiplier !== null && EXPERIENCE_PATCH.every(({at, after}) => equalAt(source, at, after));
  if (experienceBoost) {
    for (const {at, before} of EXPERIENCE_PATCH) setAt(source, at, before);
    setAt(source, EXPERIENCE_SCALE_AT, EXPERIENCE_SCALE_ORIGINAL);
  } else if (!equalAt(source, EXPERIENCE_SCALE_AT, EXPERIENCE_SCALE_ORIGINAL) ||
             !EXPERIENCE_PATCH.every(({at, before}) => equalAt(source, at, before))) {
    throw new Error('Unknown or incomplete experience patch');
  }
  let existingPatchSegments = 0;
  for (const entry of manifest.existingPatches) {
    const before = hex(entry.before), after = hex(entry.after);
    if (before.length !== after.length || entry.offset < 0 || entry.offset + before.length >= SIZE - 2)
      throw new Error('Invalid existing patch manifest');
    if (equalAt(source, entry.offset, after)) {
      existingPatchSegments++;
      setAt(source, entry.offset, before);
    } else if (!equalAt(source, entry.offset, before)) {
      throw new Error(`Unknown existing patch at 0x${entry.offset.toString(16)}`);
    }
  }
  writeChecksum(source);
  if (await sha256(source) !== manifest.baseSha256) throw new Error('ROM source does not match COMPACT Japan mono');
  return {kind, settings, existingPatchSegments, unlimitedParts, hiddenRewards, legacyHiddenRewards, rewardNotifications, experienceBoost, experienceMultiplier};
}

const rewardPatches = [COMPACT_REWARD_PATCH, UNANNOUNCED_REWARD_PATCH, LEGACY_HIDDEN_REWARD_PATCH];
function rewardPatchOf(rom) {
  return rewardPatches.find(patch => patch.every(({at, after}) => equalAt(rom, at, after)));
}

async function applyUnlimitedParts(input, manifest) {
  await inspectTypeRom(input, manifest);
  const output = input.slice();
  for (const {at, after} of PARTS_PATCH) setAt(output, at, after);
  writeChecksum(output);
  return output;
}

async function applyHiddenRewards(input, manifest) {
  const output = await restoreOriginalRewards(input, manifest);
  for (const {at, after} of COMPACT_REWARD_PATCH) setAt(output, at, after);
  writeChecksum(output);
  return output;
}

async function restoreOriginalRewards(input, manifest) {
  await inspectTypeRom(input, manifest);
  const output = input.slice();
  const patch = rewardPatchOf(output);
  if (patch) {
    for (const {at, before} of patch) setAt(output, at, before);
    writeChecksum(output);
  }
  return output;
}

async function applyExperienceBoost(input, manifest, multiplier = 10) {
  const scale = EXPERIENCE_SCALES.get(multiplier);
  if (!scale) throw new Error('Unsupported experience multiplier');
  await inspectTypeRom(input, manifest);
  const output = input.slice();
  for (const {at, after} of EXPERIENCE_PATCH) setAt(output, at, after);
  setAt(output, EXPERIENCE_SCALE_AT, scale);
  writeChecksum(output);
  return output;
}

/** Merge changes by database ID. Use 'original' or null to clear one pilot.
 *  mode:'replace' makes omitted pilots original, including restore all with {}.
 *  Returns a new Uint8Array; input is never modified.
 */
async function applyTypeSettings(input, changes, manifest, {mode = 'merge'} = {}) {
  if (mode !== 'merge' && mode !== 'replace') throw new Error('mode must be merge or replace');
  if (!changes || typeof changes !== 'object' || Array.isArray(changes)) throw new Error('Changes must be an object');
  const prior = await inspectTypeRom(input, manifest);
  const settings = mode === 'merge' ? {...prior.settings} : {};
  const byId = new Map(manifest.people.map(p => [String(p.id), p]));
  for (const [id, value] of Object.entries(changes)) {
    if (!byId.has(id)) throw new Error(`Unknown pilot ID: ${id}`);
    if (value === null || value === 'original') delete settings[id];
    else if (typeof value === 'string' && TYPES.includes(value) && value.length === 1) settings[id] = value;
    else throw new Error(`Invalid TYPE for pilot ${id}`);
  }
  const output = input.slice();
  if (Object.keys(settings).length) {
    setAt(output, HOOK, REDIRECT);
    setAt(output, CODE, CODE_BYTES);
    output.fill(255, TABLE, TABLE + TABLE_SIZE);
    for (const [id, type] of Object.entries(settings))
      output[TABLE + byId.get(id).runtimeIndex] = TYPES.indexOf(type);
  } else {
    setAt(output, HOOK, ORIGINAL);
    output.fill(255, CODE, CODE + CODE_BYTES.length);
    output.fill(255, TABLE, TABLE + TABLE_SIZE);
  }
  writeChecksum(output);
  return {rom: output, settings, existingPatchSegments: prior.existingPatchSegments};
}


const SLOTS = [
  {start: 0x3ccd, clear: 0x3d01, roster: 0x4cc3, parts: 0x5953, signature: 0x5967}, // Continue
  {start: 0x596b, clear: 0x5971, roster: 0x5997, parts: 0x6627, signature: 0x663b},
  {start: 0x663f, clear: 0x6645, roster: 0x666b, parts: 0x72fb, signature: 0x730f},
  {start: 0x7313, clear: 0x7319, roster: 0x733f, parts: 0x7fcf, signature: 0x7fe3},
];
const LIVE_PARTS = 0x3cb5;
const SIGNATURE = 0x007b;
const word = (sram, offset) => sram[offset] | (sram[offset + 1] << 8);
function putWord(sram, offset, value) {
  sram[offset] = value & 255;
  sram[offset + 1] = value >>> 8;
}

// D000:A0CE sums groups of eight little-endian words with 16-bit wrap.
function compactSaveChecksum(sram, start, checksumAt) {
  let sum = 0;
  for (let block = start; block < checksumAt - 18; block += 16) {
    for (let offset = block; offset < block + 16; offset += 2) {
      sum = (sum + word(sram, offset)) & 65535;
    }
  }
  return sum;
}

function earnedCompactRewards(sram, slot) {
  return COMPACT_REWARD_STAGES.flatMap(([stage, , units]) => {
    const bit = stage - 1;
    if (!(sram[slot.clear + (bit >> 3)] & (1 << (bit & 7)))) return [];
    return units.flatMap(([, index, id, model]) => {
      const offset = slot.roster + 15 * index;
      return sram[offset] === 0 && sram[offset + 1] === id && sram[offset + 2] === model ? [offset] : [];
    });
  });
}

function inspectCompactSave(sram) {
  if (!(sram instanceof Uint8Array) || sram.length !== 0x8000) {
    throw Error('請選取 COMPACT 一代的 32 KiB SRAM 記錄檔。');
  }
  if (word(sram, 0x3cc9) !== SIGNATURE || word(sram, 0x7fe7) !== SIGNATURE ||
      word(sram, 0x3ccb) !== word(sram, 0x7fe9) ||
      word(sram, 0x7fe9) !== compactSaveChecksum(sram, 0x3ccd, 0x7fe9)) {
    throw Error('COMPACT 記錄檔的原版簽章或整體校驗不符。');
  }
  const slots = SLOTS.filter(({start, signature}) => {
    const marker = word(sram, signature);
    if (marker === 0xffff) return false;
    if (marker !== SIGNATURE || word(sram, signature + 2) !== compactSaveChecksum(sram, start, signature + 2)) {
      throw Error('COMPACT 記錄欄位的原版校驗不符。');
    }
    return true;
  });
  if (!slots.length) throw Error('COMPACT 記錄檔沒有可讀取的遊戲進度。');
  const tables = [LIVE_PARTS, ...slots.map(slot => slot.parts)];
  for (const parts of tables) {
    if (sram[parts] !== 0 || sram.subarray(parts + 1, parts + 20).some(count => count > 9)) {
      throw Error('COMPACT 記錄檔含有超出原版範圍的強化零件數量。');
    }
  }
  return {slots, missingParts: tables.some(parts => sram.subarray(parts + 1, parts + 20).includes(0)),
    missingRewards: slots.some(slot => earnedCompactRewards(sram, slot).length)};
}

async function checkCompactSaveRom(sram, rom, manifest) {
  return {save: inspectCompactSave(sram), rom: await inspectTypeRom(rom, manifest)};
}

async function prepareCompactSave(sram, rom, manifest, {fillParts = false, fillRewards = false} = {}) {
  const pair = await checkCompactSaveRom(sram, rom, manifest);
  if (fillParts && !pair.rom.unlimitedParts) throw Error('對應遊戲檔案未套用強化零件無限。');
  if (fillRewards && !pair.rom.hiddenRewards) throw Error('對應遊戲檔案未套用新版隱藏機體。');
  const output = sram.slice();
  function seed(start) {
    for (let id = 1; id < 20; id++) {
      if (output[start + id] === 0) output[start + id] = 1;
    }
  }
  if ((fillParts && pair.save.missingParts) || (fillRewards && pair.save.missingRewards)) {
    if (fillParts) seed(LIVE_PARTS);
    for (const slot of pair.save.slots) {
      if (fillParts) seed(slot.parts);
      if (fillRewards) for (const offset of earnedCompactRewards(sram, slot)) output[offset] = 1;
      putWord(output, slot.signature + 2, compactSaveChecksum(output, slot.start, slot.signature + 2));
    }
    const checksum = compactSaveChecksum(output, 0x3ccd, 0x7fe9);
    putWord(output, 0x3ccb, checksum);
    putWord(output, 0x7fe9, checksum);
  }
  inspectCompactSave(output);
  return output;
}

function connectCompactSaveMode(room, engine, manifest) {
  const get = id => room.querySelector('#cmod-' + id);
  const primary = get('file');
  const romRow = primary.closest('.ix-tool-file, .cmod-file');
  const compatRow = romRow.cloneNode(false);
  const compatLabel = document.createElement('label');
  compatLabel.htmlFor = 'cmod-compat';
  compatLabel.textContent = '對應遊戲檔案';
  const compatInput = document.createElement('input');
  Object.assign(compatInput, {id: 'cmod-compat', type: 'file', accept: '.ws'});
  const compatStatus = document.createElement('span');
  compatStatus.setAttribute('role', 'status');
  compatRow.append(compatLabel, compatInput, compatStatus);
  compatRow.hidden = true;
  romRow.after(compatRow);
  primary.accept = '.ws,.srm,.sav';
  const apply = get('apply');
  const download = get('download');
  const results = get('results');
  const originalDownloadLabel = download.textContent;
  const descriptions = new Map();
  const message = {
    spirit: '依對應 ROM 的精神消耗設定生效。',
    free: '依對應 ROM 的改造費用設定生效。',
    experience: '依對應 ROM 的倍率生效，保留既有經驗值。',
    parts: '補齊未持有的強化零件，保留原有數量及裝備。',
    hidden: '補發已過關且尚未登錄的指定隱藏機體，保留既有機體資料。',
    type: '依對應 ROM 的精神 TYPE 設定生效。',
  };
  let handlingSave = false;
  let currentSave = null;
  let target = null;
  let busy = false;
  let revision = 0;
  let outputUrl = '';
  const choices = [get('parts-toggle'), get('hidden-toggle')];

  function clearResult() {
    results.hidden = true;
    if (outputUrl) {
      URL.revokeObjectURL(outputUrl);
      outputUrl = '';
      download.removeAttribute('href');
    }
  }

  function refreshSave() {
    if (!handlingSave) return false;
    for (const box of room.querySelectorAll('[data-cmod-option], #cmod-type-toggle')) {
      const id = box.dataset.cmodOption || 'type';
      if (!(id in message)) continue;
      const cell = box.closest('tr').cells[2];
      if (!descriptions.has(box)) {
        descriptions.set(box, [...cell.childNodes]);
        if (!choices.includes(box)) box.checked = false;
        cell.textContent = message[id];
      }
      const available = id === 'parts' && target?.rom.unlimitedParts && target?.save.missingParts ||
        id === 'hidden' && target?.rom.hiddenRewards && target?.save.missingRewards;
      box.disabled = busy || !available;
      if (box.disabled && !busy) box.checked = false;
    }
    get('type-panel')?.setAttribute('hidden', '');
    compatInput.disabled = busy || !currentSave;
    get('all').disabled = get('none').disabled = busy || choices.every(box => box.disabled);
    apply.disabled = busy || !target;
    get('status').textContent = busy ? '正在處理，請稍候…' :
      target ? '記錄檔與對應遊戲檔案核對成功。' : currentSave ? '請選取對應遊戲檔案。' : '請選取有效的記錄檔。';
    return true;
  }
  globalThis.IxCompactSaveRefresh = refreshSave;

  primary.addEventListener('change', async event => {
    const file = primary.files[0];
    const token = ++revision;
    handlingSave = Boolean(file && (file.size === 0x8000 || /\.s(?:rm|av)$/i.test(file.name)));
    currentSave = target = null;
    busy = false;
    compatRow.hidden = !handlingSave;
    compatInput.value = '';
    compatStatus.textContent = '尚未選取';
    compatStatus.removeAttribute('title');
    clearResult();
    if (!handlingSave) {
      for (const [box, nodes] of descriptions) {
        box.disabled = false;
        box.checked = false;
        box.closest('tr').cells[2].replaceChildren(...nodes);
      }
      descriptions.clear();
      for (const radio of room.querySelectorAll('[name="cmod-experience-rate"]')) radio.disabled = !get('experience-toggle').checked;
      get('all').disabled = get('none').disabled = false;
      download.textContent = originalDownloadLabel;
      return;
    }
    event.stopImmediatePropagation();
    const status = get('file-info');
    get('error').textContent = '';
    status.textContent = '核對中…';
    refreshSave();
    try {
      const bytes = new Uint8Array(await file.arrayBuffer());
      if (token !== revision) return;
      engine.inspectCompactSave(bytes);
      currentSave = {file, bytes};
      status.textContent = 'COMPACT 記錄檔核對成功';
    } catch (error) {
      if (token !== revision) return;
      status.textContent = '核對失敗';
      get('error').textContent = error.message;
    }
    refreshSave();
  }, true);

  compatInput.addEventListener('change', async () => {
    const token = ++revision;
    const file = compatInput.files[0];
    const saved = currentSave;
    target = null;
    get('error').textContent = '';
    compatStatus.textContent = file ? '核對中…' : '尚未選取';
    compatStatus.removeAttribute('title');
    clearResult();
    refreshSave();
    if (!file || !saved) return;
    try {
      const bytes = new Uint8Array(await file.arrayBuffer());
      const info = await engine.checkCompactSaveRom(saved.bytes, bytes, manifest);
      if (token !== revision) return;
      target = {file, bytes, ...info};
      get('parts-toggle').checked = info.rom.unlimitedParts && info.save.missingParts;
      get('hidden-toggle').checked = info.rom.hiddenRewards && info.save.missingRewards;
      const mods = [];
      if (info.rom.unlimitedParts) mods.push('強化零件無限');
      if (info.rom.experienceMultiplier) mods.push('經驗 ' + info.rom.experienceMultiplier + ' 倍');
      if (info.rom.hiddenRewards) mods.push('隱藏機體');
      else if (info.rom.legacyHiddenRewards) mods.push('舊版隱藏機體');
      compatStatus.textContent = '核對成功';
      compatStatus.title = 'COMPACT 黑白日版' + (mods.length ? '（' + mods.join('、') + '）' : '');
    } catch {
      if (token !== revision) return;
      compatStatus.textContent = '核對失敗';
      get('error').textContent = '對應遊戲檔案版本、校驗或補丁內容不符。';
    }
    refreshSave();
  });

  for (const id of ['all', 'none']) {
    get(id).addEventListener('click', event => {
      if (!handlingSave) return;
      event.stopImmediatePropagation();
      for (const box of choices) if (!box.disabled) box.checked = id === 'all';
      clearResult();
    }, true);
  }
  for (const box of choices) box.addEventListener('change', () => {
    if (handlingSave) clearResult();
  });
  apply.addEventListener('click', async event => {
    if (!handlingSave) return;
    event.stopImmediatePropagation();
    if (!target || busy) return;
    const token = revision;
    const fillParts = get('parts-toggle').checked;
    const fillRewards = get('hidden-toggle').checked;
    busy = true;
    get('error').textContent = '';
    clearResult();
    refreshSave();
    try {
      const output = await engine.prepareCompactSave(currentSave.bytes, target.bytes, manifest, {fillParts, fillRewards});
      if (token !== revision) return;
      outputUrl = URL.createObjectURL(new Blob([output]));
      const suffix = currentSave.file.name.match(/\.sav$/i) ? '.sav' : '.srm';
      download.download = target.file.name.replace(/\.ws$/i, '') + suffix;
      download.href = outputUrl;
      download.textContent = '下載記錄檔';
      const changes = [fillParts && message.parts, fillRewards && message.hidden].filter(Boolean);
      globalThis.IxDownloads?.report(download, changes.join('\n') || '原有記錄資料完整保留。');
      results.hidden = false;
      globalThis.IxDownloads?.show(results);
    } catch (error) {
      if (token === revision) get('error').textContent = error.message;
    } finally {
      if (token === revision) {
        busy = false;
        refreshSave();
        if (!results.hidden) get('status').textContent = '記錄檔處理完成。';
      }
    }
  }, true);
}

globalThis.IxCompactTypeEngine={inspectTypeRom,applyTypeSettings,applyUnlimitedParts,applyHiddenRewards,restoreOriginalRewards,applyExperienceBoost,EXPERIENCE_MULTIPLIERS,inspectCompactSave,checkCompactSaveRom,prepareCompactSave};
globalThis.IxCompactTypeManifest={"format":"compact1-spirit-type-v1","baseSha256":"e060ed3db1f14f98c829c938485aee6a79999b1e948a2b4b719f6565099eb2f6","romSize":2097152,"people":[{"id":0,"name":"兜甲児","record":0,"runtimeIndex":1},{"id":1,"name":"ボス","record":4,"runtimeIndex":5},{"id":2,"name":"弓さやか","record":5,"runtimeIndex":6},{"id":3,"name":"剣鉄也","record":7,"runtimeIndex":8},{"id":4,"name":"炎ジュン","record":8,"runtimeIndex":9},{"id":5,"name":"人工知能（ミネルバX）","record":165,"runtimeIndex":166},{"id":6,"name":"藤原忍","record":10,"runtimeIndex":11},{"id":7,"name":"結城沙羅","record":11,"runtimeIndex":12},{"id":8,"name":"式部雅人","record":12,"runtimeIndex":13},{"id":9,"name":"司馬亮","record":13,"runtimeIndex":14},{"id":10,"name":"車弁慶","record":14,"runtimeIndex":15},{"id":11,"name":"早乙女ミチル","record":15,"runtimeIndex":16},{"id":12,"name":"ジャック＝キング","record":16,"runtimeIndex":17},{"id":13,"name":"神隼人","record":17,"runtimeIndex":18},{"id":14,"name":"流竜馬","record":18,"runtimeIndex":19},{"id":15,"name":"メリー＝キング","record":19,"runtimeIndex":20},{"id":16,"name":"胡蝶鬼","record":20,"runtimeIndex":21},{"id":17,"name":"鉄甲鬼","record":21,"runtimeIndex":22},{"id":18,"name":"アイザム","record":144,"runtimeIndex":145},{"id":19,"name":"和泉ナナ","record":145,"runtimeIndex":146},{"id":20,"name":"夕月京四郎","record":23,"runtimeIndex":24},{"id":21,"name":"リヒテル","record":24,"runtimeIndex":25},{"id":22,"name":"竜崎一矢","record":25,"runtimeIndex":26},{"id":23,"name":"神宮寺力","record":27,"runtimeIndex":28},{"id":24,"name":"ひびき洸","record":28,"runtimeIndex":29},{"id":25,"name":"ギャリソン時田","record":29,"runtimeIndex":30},{"id":26,"name":"三条レイカ","record":148,"runtimeIndex":149},{"id":27,"name":"破嵐万丈","record":32,"runtimeIndex":33},{"id":28,"name":"ビューティフル＝タチバナ","record":149,"runtimeIndex":150},{"id":29,"name":"ララァ＝スン","record":38,"runtimeIndex":39},{"id":30,"name":"エマ＝シーン","record":41,"runtimeIndex":42},{"id":31,"name":"カミーユ＝ビダン","record":44,"runtimeIndex":45},{"id":32,"name":"クワトロ＝バジーナ","record":45,"runtimeIndex":46},{"id":33,"name":"ファ＝ユイリィ","record":54,"runtimeIndex":55},{"id":34,"name":"フォウ＝ムラサメ","record":161,"runtimeIndex":162},{"id":35,"name":"ロザミア＝バダム","record":162,"runtimeIndex":163},{"id":36,"name":"エルピー＝プル","record":62,"runtimeIndex":63},{"id":37,"name":"ジュドー＝アーシタ","record":65,"runtimeIndex":66},{"id":38,"name":"プルツー","record":66,"runtimeIndex":67},{"id":39,"name":"リィナ＝アーシタ","record":159,"runtimeIndex":160},{"id":40,"name":"ルー＝ルカ","record":69,"runtimeIndex":70},{"id":41,"name":"クリスチーナ＝マッケンジー","record":70,"runtimeIndex":71},{"id":42,"name":"バーナード＝ワイズマン","record":71,"runtimeIndex":72},{"id":43,"name":"アナベル＝ガトー","record":72,"runtimeIndex":73},{"id":44,"name":"コウ＝ウラキ","record":74,"runtimeIndex":75},{"id":45,"name":"サウス＝バニング","record":75,"runtimeIndex":76},{"id":46,"name":"アムロ＝レイ","record":33,"runtimeIndex":34},{"id":47,"name":"クェス＝パラヤ","record":79,"runtimeIndex":80},{"id":48,"name":"チェーン＝アギ","record":82,"runtimeIndex":83},{"id":49,"name":"ブライト＝ノア","record":36,"runtimeIndex":37},{"id":50,"name":"シーブック＝アノー","record":85,"runtimeIndex":86},{"id":51,"name":"セシリー＝フェアチャイルド","record":86,"runtimeIndex":87},{"id":52,"name":"カトル＝ラバーバ＝ウイナー","record":87,"runtimeIndex":88},{"id":53,"name":"ゼクス＝マーキス","record":88,"runtimeIndex":89},{"id":54,"name":"張五飛","record":89,"runtimeIndex":90},{"id":55,"name":"デュオ＝マックスウェル","record":90,"runtimeIndex":91},{"id":56,"name":"トロワ＝バートン","record":93,"runtimeIndex":94},{"id":57,"name":"ヒイロ＝ユイ","record":94,"runtimeIndex":95},{"id":58,"name":"ルクレツィア＝ノイン","record":96,"runtimeIndex":97},{"id":59,"name":"エル＝フィノ","record":155,"runtimeIndex":156},{"id":60,"name":"ショウ＝ザマ","record":104,"runtimeIndex":105},{"id":61,"name":"チャム＝ファウ","record":108,"runtimeIndex":109},{"id":62,"name":"トッド＝ギネス","record":109,"runtimeIndex":110},{"id":63,"name":"ニー＝ギブン","record":111,"runtimeIndex":112},{"id":64,"name":"ベル＝アール","record":156,"runtimeIndex":157},{"id":65,"name":"マーベル＝フローズン","record":117,"runtimeIndex":118},{"id":66,"name":"リムル＝ルフト","record":157,"runtimeIndex":158},{"id":67,"name":"ガウ＝ハ＝レッシィ","record":122,"runtimeIndex":123},{"id":68,"name":"ギャブレット＝ギャブレー","record":123,"runtimeIndex":124},{"id":69,"name":"クワサン＝オリビー","record":158,"runtimeIndex":159},{"id":70,"name":"ダバ＝マイロード","record":125,"runtimeIndex":126},{"id":71,"name":"ハッシャ＝モッシャ","record":128,"runtimeIndex":129},{"id":72,"name":"ファンネリア＝アム","record":129,"runtimeIndex":130},{"id":73,"name":"フル＝フラット","record":130,"runtimeIndex":131},{"id":74,"name":"ミラウー＝キャオ","record":135,"runtimeIndex":136},{"id":75,"name":"リリス＝ファウ","record":137,"runtimeIndex":138}],"existingPatches":[{"offset":1572096,"before":"000101050a0f0f1414191e1e1e1e23282828282828325a323c5046465a6464","after":"00010101010101010101010101010101010101010101010101010101010101"},{"offset":1927822,"before":"c8c8c8c8c8c8c8c8c8c80a0a0a0a0a141414141405050505050a0a0a0a0f646464646496969696c80a0a0a0a0a1414141414","after":"0000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000"},{"offset":1928588,"before":"d007a00f7017401f10275046204ea8613075b888e803dc05dc05d007d00788131027983a204e30758813401f1027e02e983a204ec05d606d007d8890b80b8813401f1027983ad85978693075007de880e803dc05dc05d007d00788131027102710271027","after":"00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000"},{"offset":1929452,"before":"d007a00f7017401f1027b0369065b888409cc8afa00f401fe02e803e204ec05d7094c8afd8d6e8fd88131027983a204ea861b88850c360ea7011803832324b4b4b4b4b4b646432324b4b4b4b6464649632324b4b646464649696","after":"000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000"},{"offset":1931584,"before":"c800900158022003e803b004780540060807d0070a141e2832465a6e8296","after":"f401e803dc05d007c409b80bac0da00f9411881314283c5064788ca0b4c8"},{"offset":2044220,"before":"6400c8002c019001f4018a022003b6034c04140505000a000f001400190023002d003700410050000a0014001e002800320046005a006e0082009600","after":"f401e803dc05d007c409b80bac0da00f94118813320064009600c800fa002c015e019001c201f401320064009600c800fa002c015e019001c201f401"},{"offset":2076433,"before":"6400c8005e01f4018a022003b6034c041405dc056400c8005e01f4018a022003e803b0047805a4066400c8005e01f401bc0284034c04140540066c07c800900158022003e803b00414057805dc05","after":"f401e803dc05d007c409b80bac0da00f94118813f401e803dc05d007c409b80bac0da00f94118813f401e803dc05d007c409b80bac0da00f94118813f401e803dc05d007c409b80bac0da00f9411"}]};
(() => {
  'use strict';
  const room=document.getElementById('compact-mod-tool');
  const data=JSON.parse(document.getElementById('compact-data').textContent);
  const people=data.people;
  const manifest=globalThis.IxCompactTypeManifest;
  const engine=globalThis.IxCompactTypeEngine;
  if(people.length!==76||manifest.people.length!==76||people.some(p=>{
    const m=manifest.people.find(x=>x.id===p.id);
    return !m||m.name!==p.name||!Array.isArray(p.types)||p.types.length!==5;
  })) throw Error('精神研究室與改造引擎人物資料不一致');
  const series=[...new Set(people.map(p=>p.series))];
  const byId=new Map(people.map(p=>[String(p.id),p]));
  const $=id=>document.getElementById(id);
  let row=null, adminBody=null, panel=null, toggle=null, work=null, tabs=null, choices=null;
  const partsRow=document.createElement('tr');
  partsRow.id='cmod-parts-row';
  partsRow.innerHTML='<td><input id="cmod-parts-toggle" data-cmod-option="parts" type="checkbox" aria-label="強化零件無限"></td><td>強化零件無限</td><td>開局持有所有強化零件，裝備及卸除不影響數量。</td><td></td>';
  const publicOptions=room.querySelector('table tbody');
  const rewardsRow=document.createElement('tr');
  rewardsRow.id='cmod-hidden-row';
  rewardsRow.innerHTML='<td><input id="cmod-hidden-toggle" data-cmod-option="hidden" type="checkbox" aria-label="隱藏機體"></td><td>隱藏機體</td><td>隱藏機體改為必得（不含說得及換乘）</td><td></td>';
  const experienceRow=document.createElement('tr');
  experienceRow.id='cmod-experience-row';
  const experienceOptions=engine.EXPERIENCE_MULTIPLIERS.map(multiplier=>
    `<label><input type="radio" name="cmod-experience-rate" value="${multiplier}" disabled${multiplier===10?' checked':''}>${multiplier} 倍</label>`).join('');
  experienceRow.innerHTML='<td><input id="cmod-experience-toggle" data-cmod-option="experience" type="checkbox" aria-label="經驗加倍"></td><td>經驗加倍</td>'+
    `<td><div class="cmod-experience-options"><span>我方取得經驗值</span><span class="cmod-experience-rates" role="radiogroup" aria-label="經驗值倍率">${experienceOptions}</span></div></td><td></td>`;
  publicOptions.append(experienceRow,partsRow,rewardsRow);
  const experienceToggle=$('cmod-experience-toggle');
  const partsToggle=$('cmod-parts-toggle');
  const rewardsToggle=$('cmod-hidden-toggle');
  const experienceRates=experienceRow.querySelectorAll('input[type="radio"]');
  function syncExperienceRates(){
    for(const radio of experienceRates) radio.disabled=!experienceToggle.checked;
  }
  experienceToggle.addEventListener('change',syncExperienceRates);
  for(const id of ['cmod-all','cmod-none']) $(id).addEventListener('click',syncExperienceRates);
  for(const input of [experienceToggle,...experienceRates,partsToggle,rewardsToggle]) input.addEventListener('change',()=>globalThis.IxCompactRefresh?.());
  let current=people[0], selections={}, cloudValues=null, cloudRevision=0, generation=0;
  const full=()=>Object.fromEntries(people.map(p=>[String(p.id),selections[p.id]||'original']));
  const count=()=>Object.keys(selections).length;
  const setStatus=(message)=>{const el=$('cmod-type-save-state');if(el)el.textContent=message;};
  const isSaved=()=>cloudValues&&people.every(p=>full()[p.id]===cloudValues[p.id]);
  function status(){setStatus(isSaved()?'設定已儲存':'尚未儲存');}
  function typeText(p){return selections[p.id]||'－';}
  function renderTabs(){
    tabs.replaceChildren();
    for(const p of people.filter(p=>p.series===work.value)){
      const button=document.createElement('button');button.type='button';button.className='cmod-type-tab';
      if(p.id===current.id){button.classList.add('current');button.setAttribute('aria-current','true');}
      const name=document.createElement('span');name.className='cmod-type-tab-name';name.textContent=p.name;
      const mark=document.createElement('span');mark.className='cmod-type-mark';mark.textContent=typeText(p);
      mark.classList.toggle('assigned',Boolean(selections[p.id]));
      button.append(name,mark);button.addEventListener('click',()=>{current=p;renderTabs();renderChoices();});
      tabs.append(button);
    }
  }
  function renderChoices(){
    $('cmod-type-person').textContent=current.name;
    $('cmod-type-twice').textContent=`二回行動：LV ${current.twice}`;
    choices.replaceChildren();
    for(const type of ['original',...'ABCDE']){
      const button=document.createElement('button');button.type='button';button.className='cmod-type-choice';
      const active=(selections[current.id]||'original')===type;
      button.setAttribute('aria-pressed',String(active));
      if(active)button.classList.add('selected');
      const label=document.createElement('strong');label.textContent=type==='original'?'原版判定':type+' TYPE';
      const check=document.createElement('span');check.className='cmod-type-check';check.textContent=active?'●':'○';
      const top=document.createElement('span');top.className='cmod-type-choice-head';top.append(label,check);
      button.append(top);
      if(type!=='original'){
        const spirits=document.createElement('span');spirits.className='cmod-type-spirits';
        for(const [name,level] of current.types['ABCDE'.indexOf(type)]){
          const chip=document.createElement('span');chip.textContent=`${name} LV ${level}`;spirits.append(chip);
        }
        button.append(spirits);
      }
      button.addEventListener('click',()=>{
        if(type==='original')delete selections[current.id];else selections[current.id]=type;
        render();
      });
      choices.append(button);
    }
  }
  function render(){
    if(!panel)return;
    $('cmod-type-count').textContent=`已指定 ${count()} / 76 人`;
    renderTabs();renderChoices();status();
  }
  function load(values){
    if(!values||people.some(p=>!['original',...'ABCDE'].includes(values[p.id])))throw Error('精神設定資料不完整');
    selections={};for(const p of people)if(values[p.id]!=='original')selections[p.id]=values[p.id];
    render();
  }
  async function readCloud(showMessage=false){
    const turn=generation;
    const record=await globalThis.IxCompactTypeCloud('read');
    if(turn!==generation||!globalThis.IxCompactTypeAdmin())return;
    if(!Number.isSafeInteger(record.revision))throw Error('雲端精神設定格式異常');
    load(record.values);cloudRevision=record.revision;cloudValues={...record.values};status();
    if(showMessage)setStatus('設定已儲存 · 已讀取個人設定');
  }
  function mount(){
    if(row)return;
    // Public additions go in the first tbody. Keep the administrator row last.
    adminBody=document.createElement('tbody');
    row=document.createElement('tr');row.id='cmod-type-row';
    row.innerHTML='<td><input id="cmod-type-toggle" type="checkbox" aria-label="精神組合指定"></td><td>精神組合指定</td><td>獨立指定角色精神 TYPE。</td><td></td>';
    adminBody.append(row);publicOptions.after(adminBody);toggle=$('cmod-type-toggle');
    panel=document.createElement('details');panel.id='cmod-type-panel';panel.hidden=true;
    panel.innerHTML='<summary>精神組合設定 <span id="cmod-type-count">已指定 0 / 76 人</span></summary>'+
      '<div class="cmod-type-body"><label class="cmod-type-work">參戰作品 <select id="cmod-type-work"></select></label>'+
      '<div id="cmod-type-tabs" class="cmod-type-tabs" role="group" aria-label="角色"></div>'+
      '<p class="cmod-type-note">－：原版判定　｜　A～E：指定精神 TYPE</p>'+
      '<div class="cmod-type-current"><strong id="cmod-type-person"></strong><span id="cmod-type-twice"></span></div>'+
      '<div id="cmod-type-choices" class="cmod-type-choices"></div>'+
      '<div class="cmod-type-ops"><button id="cmod-type-read-cloud" type="button">讀取個人設定</button><button id="cmod-type-read-rom" type="button">讀取 ROM 設定</button><button id="cmod-type-reset" type="button">全部恢復原版</button></div>'+
      '<div class="cmod-type-cloud"><span id="cmod-type-save-state" role="status">尚未儲存</span><button id="cmod-type-save" type="button">儲存設定</button></div>'+
      '<p class="cmod-type-caveat">既有存檔相容性尚未驗證；特殊角色情境未逐一實測。</p></div>';
    room.querySelector('#cmod-error').before(panel);
    work=$('cmod-type-work');tabs=$('cmod-type-tabs');choices=$('cmod-type-choices');
    for(const name of series){const option=document.createElement('option');option.value=name;option.textContent=name;work.append(option);}
    work.value=current.series;
    work.addEventListener('change',()=>{current=people.find(p=>p.series===work.value);render();});
    const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d');
    ctx.font='14px system-ui, "Microsoft JhengHei", sans-serif';
    const longest=Math.ceil(Math.max(...people.map(p=>ctx.measureText(p.name).width)));
    tabs.style.setProperty('--cmod-type-tab-width',`${longest+58}px`);
    toggle.addEventListener('change',()=>{panel.hidden=!toggle.checked;globalThis.IxCompactRefresh?.();});
    $('cmod-type-read-cloud').addEventListener('click',()=>readCloud(true).catch(e=>setStatus(e.message)));
    $('cmod-type-read-rom').addEventListener('click',async()=>{
      try{const source=globalThis.IxCompactGetSource?.();if(!source)throw Error('請先選取遊戲檔案。');
        const info=await engine.inspectTypeRom(source,manifest);load(fullFromSparse(info.settings));setStatus('已讀取 ROM 設定 · 尚未儲存');
      }catch(e){setStatus(e.message);}
    });
    $('cmod-type-reset').addEventListener('click',()=>{selections={};render();});
    $('cmod-type-save').addEventListener('click',async()=>{
      try{if(!globalThis.IxCompactTypeAdmin())throw Error('AUTH_REQUIRED');
        const record=await globalThis.IxCompactTypeCloud('save',{revision:cloudRevision,values:full()});
        cloudRevision=record.revision;cloudValues={...record.values};status();
      }catch(e){setStatus(e.message);}
    });
    render();
  }
  function fullFromSparse(sparse){return Object.fromEntries(people.map(p=>[String(p.id),sparse[p.id]||'original']));}
  function unmount(){
    generation++;
    if(toggle)toggle.checked=false;
    adminBody?.remove();panel?.remove();row=adminBody=panel=toggle=work=tabs=choices=null;
    selections={};cloudValues=null;cloudRevision=0;current=people[0];
    globalThis.IxCompactRefresh?.();
  }
  globalThis.IxCompactIdentifyType=async bytes=>{
    try{await engine.inspectTypeRom(bytes,manifest);return true;}catch{return false;}
  };
  globalThis.IxCompactTypeApply=bytes=>{
    if(!globalThis.IxCompactTypeAdmin()||!toggle?.checked)throw Error('管理者登入後才能指定精神 TYPE');
    return engine.applyTypeSettings(bytes,selections,manifest,{mode:'replace'});
  };
  globalThis.IxCompactExperienceSelected=()=>experienceToggle.checked;
  globalThis.IxCompactExperienceApply=bytes=>engine.applyExperienceBoost(bytes,manifest,
    Number(experienceRow.querySelector('input[type="radio"]:checked').value));
  globalThis.IxCompactRewardsSelected=()=>rewardsToggle.checked;
  globalThis.IxCompactRewardsApply=bytes=>engine.applyHiddenRewards(bytes,manifest);
  globalThis.IxCompactPartsSelected=()=>partsToggle.checked;
  globalThis.IxCompactPartsApply=bytes=>engine.applyUnlimitedParts(bytes,manifest);
  connectCompactSaveMode(room,engine,manifest);
  document.addEventListener('ix-compact-type-auth',event=>{
    if(event.detail){mount();readCloud().catch(e=>setStatus(e.message));}
    else unmount();
  });
  if(globalThis.IxCompactTypeAdmin?.()){
    mount();readCloud().catch(e=>setStatus(e.message));
  }
})();

})();