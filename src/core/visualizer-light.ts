import { findMode, readFixtureParameter, type PatchedFixture } from '../lib/fixtures';

export type LightSample = { rgb: [number, number, number]; level: number };
type Frame = { output: readonly number[]; outputByUniverse?: Record<number, readonly number[]>; blackout: boolean; abletonPreview?: Record<string, [number, number, number]> };
const off = (): LightSample => ({rgb:[0,0,0],level:0});
const byte = (value:number) => Number.isFinite(value) ? Math.min(255,Math.max(0,value)) : 0;
export function visualizerFixtureFrame(frame: Frame, fixture: PatchedFixture): readonly number[] {
  const universe = fixture.universe ?? 1;
  return frame.outputByUniverse?.[universe] ?? (universe === 1 ? frame.output : []);
}
export function fixtureLightSample(frame: Frame, fixture: PatchedFixture): LightSample {
  if(frame.blackout) return off();
  let raw: [number,number,number], dimmer = 1;
  if(frame.abletonPreview !== undefined) {
    const remote = frame.abletonPreview[fixture.id];
    if(!remote) return off();
    raw = [byte(remote[0]),byte(remote[1]),byte(remote[2])];
  } else {
    const mode = findMode(fixture);
    if(!mode) return off();
    const values=visualizerFixtureFrame(frame,fixture);
    const has=(parameter:string)=>mode.channels.some(channel=>channel.parameter===parameter);
    const get=(parameter:Parameters<typeof readFixtureParameter>[2])=>byte(readFixtureParameter(values,fixture,parameter));
    const hasColor=['red','green','blue','white','amber','uv'].some(has);
    const white=get('white'),amber=get('amber'),uv=get('uv');
    raw=hasColor ? [
      byte(get('red')+white+amber+uv*.32),
      byte(get('green')+white+amber*.43),
      byte(get('blue')+white+uv)
    ] : [255,255,255];
    dimmer=has('dimmer')?get('dimmer')/255:1;
    // A pure non-color fixture with no dimmer has no modeled emission control.
    if(!hasColor&&!has('dimmer')) return off();
  }
  const peak=Math.max(...raw);
  if(!peak||!dimmer) return off();
  return {rgb:raw.map(v=>Math.round(v*255/peak)) as LightSample['rgb'],level:peak/255*dimmer};
}
export function visualizerDiagnosticFrame(patch:readonly PatchedFixture[]): Record<string,[number,number,number]> {
  const colors:[[number,number,number],[number,number,number],[number,number,number]]=[[255,70,35],[50,125,255],[255,255,255]];
  const result:Record<string,[number,number,number]>=Object.create(null);
  patch.forEach((fixture,index)=>{result[fixture.id]=[...colors[index%colors.length]];});
  return result;
}
