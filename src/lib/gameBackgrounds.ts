// Countdown ids with a page background at public/backgrounds/<id>.webp.
// Matched exactly, so custom timers with similar names are not affected.
export const GAME_BACKGROUND_IDS: ReadonlySet<string> = new Set([
  "atelier-karia",
  "dragon-quest-monsters-withered-world",
  "eternal-anima",
  "exodus",
  "fable",
  "gamescom-2027",
  "guns-n-goblins",
  "hyrule-warriors-age-of-calamity-de",
  "marathon-symbiosis",
  "metroid-ravenous",
  "path-of-exile-2-1-0",
  "persona-4-revival",
  "rayman-legends-retold",
  "starcitizen-42",
  "state-of-decay-3",
  "stranger-than-heaven",
  "tarkov-season-2",
  "the-expanse-osiris-reborn",
  "the-game-awards-2026",
  "tomb-raider-legacy-of-atlantis",
  "trine-6",
  "wo-long-2",
]);

export function getGameBackgroundUrl(gameId: string): string | null {
  return GAME_BACKGROUND_IDS.has(gameId) ? `/backgrounds/${gameId}.webp` : null;
}
