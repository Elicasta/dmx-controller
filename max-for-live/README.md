# LumaRig Live | offline Max for Live prototype

A MIDI-driven lighting preset authoring and simulated playback device. No hardware output, network connection or AI service is required or enabled.

## Install and smoke-test in Ableton Live 12 Suite

1. Download `LumaRig Live.maxpat`, `lumarig-presets.js` and `lumarig-preview.js` from this directory. Keep all three together and add that folder to Max's search path (Max File Preferences).
2. In Live create a dedicated MIDI track, add a blank Max MIDI Effect, and open its Max editor.
3. Open the supplied .maxpat in Max. In Patching mode unlock and copy all its objects into the blank MIDI Effect, replacing the default objects. Confirm both JS files resolve. Switch to Presentation mode.
4. Save as a new .amxd in your User Library. Save the Live Set, reopen it and verify that the preset bank and automatable parameters restore. The pattr Blob parameter is wired but host persistence has not been tested yet.
5. Draw a sustained C1 (MIDI 36) note. Start playback and watch the demo house row fade in, hold and fade out at note-off. Change the note length and repeat.
6. Draw an overlapping D#1 (39) note for the back row pulse. Both groups should work independently. Draw G#1 (44) for the five-layer Praise Chorus starter.
7. In Live show automation for this device. Draw Master %, Fade In (s), Fade Out (s), FX Speed and Blackout envelopes. Verify the preview responds and transport stop clears active voices. Verify actual note-off and tempo behavior before use.
8. Select an occupied slot, edit the text and click Save. Select an empty slot to add a preset. Preview auditions a saved preset; Stop Preview releases it. Clear All stops all simulated voices immediately. The preview is a demo of five groups with eight fixtures each, not an imported physical fixture patch.

## Preset syntax

`Name | group color effect intensity; group color effect intensity | fade in seconds | fade out seconds`

Example:

`Praise Chorus | House warm white at 60%; Back row red pulse every beat at 80%; Stage left blue chase every 2 beats; Stage right purple chase right to left; Front white at 40% | 0.5 | 2`

Up to eight semicolon-separated layers per preset; each can have independent group, color, intensity, effect, direction and beat period. Supported groups: house, front, back row, stage left, stage right, stage (all four stage groups), all. Supported preview colors: warm white, deep blue, white, red, blue, purple, amber, gold, green, pink. Effects: static, pulse, chase, alternate (two or more colors). Rate defaults to one beat; use every N beats (0.5–64) or every half beat. Unsupported commands are not a general natural-language interpreter; use the documented vocabulary. Strobe, movement and custom fixture effects are not implemented in this demo.

Fade fields are optional: omit them or use `auto` to follow the device fade controls. Per-preset overrides take priority. Fade-in is sampled on note-on and fade-out at note-off. Master, blackout and speed change continuously. Note length controls the hold; release continues after note-off. Very short notes release from their current attack level. Within one preset the last layer for a group wins. Between active presets the newest layer for a group blends over the previous one using its envelope, revealing earlier held notes on release. Different groups are independent. Blackout automation overrides the rendered frame without destroying the underlying cues.

All MIDI channels currently share one bank. Note velocity does not change intensity. Retriggering the same note releases its previous voice and begins a new one; use distinct note slots for independent overlaps. The original MIDI stream passes downstream, so keep this track dedicated to lighting and do not connect a musical instrument or external MIDI destination. Unmapped notes do nothing. Stop clears the preview and MIDI voices. This version tracks elapsed time with observed host tempo, not absolute Live song position: exact seek/loop phase reconstruction, beat-perfect transport synchronization and note chase on mid-song start are unverified.

## Status

128 slots with nine starter presets. Saved command text, per-preset fade overrides, note gating, layering, automation wiring, 30 Hz demo stage preview. Max/Ableton host behavior still requires real testing; the JS test harness does not verify the .amxd. No actual fixture import, DMX, authenticated IPC, or production-ready output yet. The eventual renderer will use the existing LumaRig fixture profiles and effect engine, rather than treating demo RGB values as physical channel assignments.

## Tests

Run `node --test max-for-live/presets.test.cjs` from the repository root. See also ../docs/LUMARIG_LIVE.md.
