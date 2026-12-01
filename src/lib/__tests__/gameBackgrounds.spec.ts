import { existsSync, readdirSync } from "node:fs";
import { join } from "node:path";

import { describe, expect, it } from "bun:test";

import { createDefaultGameBases } from "../../data/default-games";
import { GAME_BACKGROUND_IDS, getGameBackgroundUrl } from "../gameBackgrounds";

const publicDir = join(import.meta.dir, "../../../public");

describe("game backgrounds", () => {
  it("only lists built-in countdown ids", () => {
    const builtInIds = new Set(
      createDefaultGameBases("UTC").map((game) => game.id),
    );
    const unknown = [...GAME_BACKGROUND_IDS].filter((id) => !builtInIds.has(id));

    expect(unknown).toEqual([]);
  });

  it("has an image for every listed id", () => {
    const missing = [...GAME_BACKGROUND_IDS].filter(
      (id) => !existsSync(join(publicDir, getGameBackgroundUrl(id) ?? "missing")),
    );

    expect(missing).toEqual([]);
  });

  it("has no unused images", () => {
    const files = readdirSync(join(publicDir, "backgrounds")).sort();

    expect(files).toEqual(
      [...GAME_BACKGROUND_IDS].map((id) => `${id}.webp`).sort(),
    );
  });

  it("matches ids exactly", () => {
    expect(getGameBackgroundUrl("fable")).toBe("/backgrounds/fable.webp");
    expect(getGameBackgroundUrl("my-fable-stream")).toBeNull();
    expect(getGameBackgroundUrl("")).toBeNull();
  });
});
