import { findMode, type PatchedFixture } from '../lib/fixtures';
export type PreviewRgb = [number, number, number];
export type AbletonPreviewFrame = { version: 1; fixtures: {universe:number;address:number;footprint:number;rgb:PreviewRgb}[] };
export function matchAbletonPreview(frame: AbletonPreviewFrame | null, patch: readonly PatchedFixture[]): Record<string, PreviewRgb> {
 const output: Record<string, PreviewRgb> = Object.create(null);
 if (!frame || frame.version !== 1 || !Array.isArray(frame.fixtures)) return output;
 const byAddress = new Map(frame.fixtures.map(f => [`${f.universe}:${f.address}`, f]));
 for (const fixture of patch) {
  const remote = byAddress.get(`${fixture.universe ?? 1}:${fixture.address}`);
  if (!remote || remote.footprint !== findMode(fixture)?.channelCount || !Array.isArray(remote.rgb) || remote.rgb.length !== 3 || remote.rgb.some(v => !Number.isInteger(v) || v < 0 || v > 255)) continue;
  output[fixture.id] = remote.rgb;
 }
 return output;
}
