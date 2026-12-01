import type { UserConfig } from "@unocss/core";
/**
 * Two things the host forces on this config, both non-negotiable:
 *
 * `important` receives a SELECTOR STRING, which is how UnoCSS scopes: every rule comes out
 * `.ui4a-root :is(.gap-4){…}`. The runtime sheet is appended to `<head>` last, so an unscoped
 * `hidden` written by a card would win over the shell's own `hidden` and make part of the app
 * vanish. The playground has that bug on record (a sidebar disappearing); we start scoped.
 *
 * `preflights: { reset: false }` drops presetWind4's global reset — 3.5KB of `*, ::before,
 * ::after { margin: 0; border: 0 solid }` that would land on the HOST's DOM, not just ours.
 * The `theme` layer survives it and is the part we need: `--spacing` and `--radius-*`, which
 * every `gap-*` and `rounded-*` resolves against. Without preflights entirely those rules
 * generate but compute to nothing.
 */
export declare const unoConfig: (scope: string) => UserConfig;
