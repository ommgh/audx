"use client";

import type { SoundPatch } from "@litlab/audx";
import { usePatch } from "@litlab/audx/react";
import { useCallback } from "react";
import minimalTheme from "@/.themes/minimal.json";

const DEFAULT_UI_THEME = "minimal";

// UI feedback sounds are bundled (≈2 KB gzipped) so they work immediately,
// instead of every component fetching the same theme JSON after hydration.
const BUNDLED_THEMES: Record<string, SoundPatch> = {
  [DEFAULT_UI_THEME]: minimalTheme as SoundPatch,
};

type PlayOptions = Parameters<ReturnType<typeof usePatch>["play"]>[1];

export function useInteractionSound(theme = DEFAULT_UI_THEME) {
  const patch = usePatch(BUNDLED_THEMES[theme] ?? `/api/audio/theme/${theme}`);

  return useCallback(
    (soundName: string, options?: PlayOptions) => {
      patch.play(soundName, options);
    },
    [patch],
  );
}
