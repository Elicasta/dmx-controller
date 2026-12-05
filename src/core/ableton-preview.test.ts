import { describe, it, expect } from 'vitest';
import { matchAbletonPreview } from './ableton-preview';
import { DEFAULT_PATCH, findMode } from '../lib/fixtures';
describe('Ableton preview mapping',()=>{
 it('matches by universe, address and footprint',()=>{
  const f=DEFAULT_PATCH[0];
  const frame={version:1 as const,fixtures:[{universe:f.universe??1,address:f.address,footprint:findMode(f)!.channelCount,rgb:[10,20,30] as [number,number,number]}]};
  expect(matchAbletonPreview(frame,[f])[f.id]).toEqual([10,20,30]);
  expect(Object.keys(matchAbletonPreview(frame,[{...f,universe:(f.universe??1)+1}]))).toHaveLength(0);
  expect(Object.keys(matchAbletonPreview({...frame,fixtures:[{...frame.fixtures[0],footprint:999}]},[f]))).toHaveLength(0);
  expect(Object.keys(matchAbletonPreview(null,[f]))).toHaveLength(0);
 });
});
