import {describe,it,expect} from 'vitest';
import {DEFAULT_PATCH,type PatchedFixture} from '../lib/fixtures';
import {fixtureLightSample,visualizerDiagnosticFrame} from './visualizer-light';
const fixture=DEFAULT_PATCH[0];
function frame(values:number[],extra:object={}){return {output:[...values,...Array(512-values.length).fill(0)],blackout:false,...extra};}
describe('visualizer emitted light',()=>{
 it('renders a manual red ADJ Ch05 fixture with dimmer scaling',()=>{
  expect(fixtureLightSample(frame([255,0,0,0,128]),fixture)).toEqual({rgb:[255,0,0],level:128/255});
 });
 it('does not render dark RGB, zero dimmer or blackout as illuminated',()=>{
  for(const f of [frame([0,0,0,0,255]),frame([255,0,0,0,0]),frame([255,0,0,0,255],{blackout:true})]){
   expect(fixtureLightSample(f,fixture).level).toBe(0);
  }
 });
 it('renders UV as visible purple for a preview',()=>{
  const v=fixtureLightSample(frame([0,0,0,255,255]),fixture);
  expect(v.rgb).toEqual([82,0,255]);expect(v.level).toBe(1);
 });
 it('does not treat white-only RGBW as dark',()=>{
  const p={...fixture,profileId:'generic-rgbw-par',modeId:'5ch-drgbw'};
  expect(fixtureLightSample(frame([255,0,0,0,128]),p)).toEqual({rgb:[255,255,255],level:128/255});
 });
 it('isolates universes with the same addresses',()=>{
  const p={...fixture,universe:2};
  const f=frame([255,0,0,0,255],{outputByUniverse:{2:[0,0,255,0,255]}});
  expect(fixtureLightSample(f,p)).toEqual({rgb:[0,0,255],level:1});
  expect(fixtureLightSample(frame([255,0,0,0,255]),p).level).toBe(0);
 });
 it('uses the received preview without applying a second dimmer or falling back to local output',()=>{
  expect(fixtureLightSample(frame([255,0,0,0,255],{abletonPreview:{[fixture.id]:[0,64,128]}}),fixture)).toEqual({rgb:[0,128,255],level:128/255});
  expect(fixtureLightSample(frame([255,0,0,0,255],{abletonPreview:{}}),fixture).level).toBe(0);
 });
 it('creates isolated diagnostic colors without modifying the fixture patch',()=>{
  const p:PatchedFixture[]=[fixture,{...fixture,id:'other',address:6}];
  const before=JSON.stringify(p); const v=visualizerDiagnosticFrame(p);
  expect(Object.keys(v)).toHaveLength(2);
  expect(fixtureLightSample(frame([],{abletonPreview:v}),p[0]).level).toBe(1);
  expect(JSON.stringify(p)).toBe(before);
 });
});
