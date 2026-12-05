# LumaRig Live | offline Max for Live prototype

A MIDI-driven lighting preset authoring and simulated playback device. No hardware output or AI service is required. Optional local-only preview link is disabled by default.

## Install and smoke-test in Ableton Live 12 Suite

1. Download `LumaRig Live.maxpat`, `lumarig-presets.js` and `lumarig-preview.js` and `lumarig-preview-link.js` from this directory. Keep all three together and add that folder to Max's search path (Max File Preferences).
2. In Live create a dedicated MIDI track, add a blank Max MIDI Effect, and open its Max editor.
3. Open the supplied .maxpat in Max. In Patching mode unlock and copy all its objects into the blank MIDI Effect, replacing the default objects. Confirm both JS files resolve. Switch to Presentation mode.
4. Save as a new .amxd in your User Library. Save the Live Set, reopen it and verify that the preset bank and automatable parameters restore. The pattr Blob parameter is wired but host persistence has not been tested yet.
5. Draw a sustained C1 (MIDI 36) note. Start playback and watch the demo house row fade in, hold and fade out at note-off. Change the note length and repeat.
6. Draw an overlapping D#1 (39) note for the back row pulse. Both groups should work independently. Draw G#1 (44) for the five-layer Praise Chorus starter.
7. In Live show automation for this device. Draw Master %, Fade In (s), Fade Out (s), FX Speed and Blackout envelopes. Verify the preview responds and transport stop clears active voices. Verify actual note-off and tempo behavior before use.
8. Select an occupied slot, edit the text and click Save. Select an empty slot to add a preset. Preview auditions a saved preset; Stop Preview releases it. Clear All stops all simulated voices immediately. An unpatched device previews the demo rig. Patched rigs use actual fixture counts and custom group names.

## Preset syntax

`Name | group color effect intensity; group color effect intensity | fade in seconds | fade out seconds`

Example:

`Praise Chorus | House warm white at 60%; Back row red pulse every beat at 80%; Stage left blue chase every 2 beats; Stage right purple chase right to left; Front white at 40% | 0.5 | 2`

Up to eight semicolon-separated layers per preset; each can have independent group, color, intensity, effect, direction and beat period. Supported groups: house, front, back row, stage left, stage right, stage (all four stage groups), all. Supported preview colors: warm white, deep blue, white, red, blue, purple, amber, gold, green, pink. Effects: static, pulse, chase, alternate (two or more colors). Rate defaults to one beat; use every N beats (0.5–64) or every half beat. Unsupported commands are not a general natural-language interpreter; use the documented vocabulary. Strobe, movement and custom fixture effects are not implemented in this demo.

Fade fields are optional: omit them or use `auto` to follow the device fade controls. Per-preset overrides take priority. Fade-in is sampled on note-on and fade-out at note-off. Master, blackout and speed change continuously. Note length controls the hold; release continues after note-off. Very short notes release from their current attack level. Within one preset the last layer for a group wins. Between active presets the newest layer for a group blends over the previous one using its envelope, revealing earlier held notes on release. Different groups are independent. Blackout automation overrides the rendered frame without destroying the underlying cues.

All MIDI channels currently share one bank. Note velocity does not change intensity. Retriggering the same note releases its previous voice and begins a new one; use distinct note slots for independent overlaps. The original MIDI stream passes downstream, so keep this track dedicated to lighting and do not connect a musical instrument or external MIDI destination. Unmapped notes do nothing. Stop clears the preview and MIDI voices. This version tracks elapsed time with observed host tempo, not absolute Live song position: exact seek/loop phase reconstruction, beat-perfect transport synchronization and note chase on mid-song start are unverified.

## Status

128 slots with nine starter presets. Saved command text, per-preset fade overrides, note gating, layering, automation wiring, 30 Hz demo stage preview. Max/Ableton host behavior still requires real testing; the JS test harness does not verify the .amxd. Local OFL catalog generation and fixture patching are implemented; the upstream catalog is not yet bundled. No physical DMX or production-ready output yet. The eventual renderer will use the existing LumaRig fixture profiles and effect engine, rather than treating demo RGB values as physical channel assignments.

## Tests

Run `node --test max-for-live/presets.test.cjs` from the repository root. See also ../docs/LUMARIG_LIVE.md.

## OFL catalog and rig

Clone the official OFL repo and run `node build-ofl.cjs /path/to/ofl` to generate `ofl-catalog.json` and its upstream license. Click Load OFL and select the generated file. Enter `searchfixtures ADJ` in the fixture command message and click it. Results show profile/mode indices. Use `patchfixture PROFILE MODE UNIVERSE ADDRESS QUANTITY GROUP`, for example `patchfixture 0 0 1 1 8 Back Row` only after confirming indices and footprint. Show Rig lists patched addresses; `unpatch u1a1` removes that fixture. Import Rig accepts a v1 normalized Max rig JSON; desktop show exports are not directly accepted yet. No output is sent.

## LumaRig desktop visualizer link

Build the desktop branch `integration/lumarig-live-visualizer`. Patch the same fixture universes, start addresses and footprints in both apps. Open the desktop Visualizer and click Follow Ableton preview. Enable Send to LumaRig in Max, then play a lighting clip. Max sends only fixture RGB preview frames to loopback UDP 47779 through Node for Max. No dependencies are needed beyond Max's bundled Node. The visualizer reports matched fixture counts; unmapped lights are dark. If frames stop, the overlay goes dark within 750ms plus polling delay. Switch Follow off to return to the local desktop visualizer. This link does not arm or modify physical outputs, and existing physical DMX remains independently controlled by the desktop. Use a disconnected rig during verification. Moving head positions, actual profile identity, transport seek and host/device installation still need validation. Do not run multiple preview senders simultaneously.

## Designer, groups and service rundown (development)

Keep `lumarig-designer.js` alongside the other Max source files. Click Open Designer on the compact device to open the separate Designer window; this source patch is not a packaged `.amxd`. Open it in Max for Live on a dedicated lighting MIDI track, not inside a Rack.

### Timeline

Select the lighting MIDI clip in Live, click Load Clip, and use the bank dropdown to filter service looks, washes, pulses/chases or custom slots. Drag a named preset onto its row; click empty lane space to insert a short block. Drag a block to move it or its right edge to resize. Delete only removes the selected block from the draft. Stop Live, click Write MIDI and inspect the native clip. The editor uses note IDs to preserve existing note properties on moves; additions, changes and deletions are separate API calls, not an atomic transaction. Discard reloads the original clip. If the clip changed externally, reload before writing. The same MIDI note cannot overlap itself. Use distinct preset slots to layer independent groups. Capture records one held pad at a time while the loaded clip is playing; release before stopping or crossing a loop boundary, then stop Live and write. Capture is a draft, not immediate MIDI recording. Fades are still set on presets/device controls, not per-block automation. All Max UI and Live API behavior must be tested in the host.

### Setup wizard

1. Catalog: use Load OFL below the Designer and select the generated catalog; run `wizardsearch ADJ` (or another manufacturer/model) in Designer command. Select a model result.
2. Groups: use `addgroup Choir` to create a new group, select a group, and use Remove selected to remove an unused group. The engine rejects deletion while fixtures or named presets refer to it. Existing starter slots can be filled without overwriting any existing preset; 37 starters use notes 36–72. Add a custom preset with `newpreset Name | House warm white at 50% | 1 | 2` or edit a specific slot in the existing preset editor.
3. Patch: choose mode/group, adjust universe/address/quantity, then Add fixtures. Verify exact channel mode before any physical use. Address collisions and footprint overflow reject the entire batch. Use `movefixture u1a1 Choir` or `unpatch u1a1` in Designer command. Advanced manual `patchfixture` commands remain available.
4. Review the fixture list and use the offline preview. A desktop follow link remains preview-only. No hardware output is armed or sent.

### Services (Session View first)

Create one scene per song, with audio/stems and one MIDI lighting clip on the dedicated lighting track. Name scenes uniquely, e.g. Coritos de Fuego, Hineh Ma Tov, Anthems. Scan Live Set reads scenes in order. `saveset Sunday Service` saves linked scenes in native order (scenes without lighting clips are omitted and reported). To curate the scanned list, use `removesong 2`, `addsong 3` (1-based Live scene index), `movesong 3 1` (1-based draft rows), then `saveserviceorder Sunday Service`. Prev/Next selects a saved service and Load service resolves it against the current set. Song identity is scene name plus lighting clip name, not a transient Live object ID. Missing matches are flagged; rename or duplicate scenes only after relinking. Launch selected and Next song explicitly fire the validated Live scene, which starts all its tracks according to Live quantization. The current playing scene on the lighting track highlights in green. Native Scene Follow Actions can advance songs automatically; Designer does not change them or automatically launch audio. Save the `.als` to persist music, lighting MIDI clips and device metadata. Service lists store links rather than media or independent copied shows. Arrangement locator support and cross-set show migration are not implemented in this version.

### Verification

Run `node --test max-for-live/*.test.cjs`. Host smoke-test: reopen Live Set; check preset bank and service persistence; drag, resize, write, undo, capture a held pad; launch and skip songs; disconnect preview; check a real patch. Physical DMX output and distributable Max device remain pending.

## Church service moments

In Session View, name scenes Pre-Service, Welcome, Announcements, Offering, Preaching, Altar Call, Prayer, Scripture, Baptism, Communion, Testimony, Dismissal or House Lights (Spanish aliases also supported). Scan Live Set suggests a preset for recognized names. With transport stopped, click Link moments or run `setupmoments` to create a looping, empty MIDI marker clip only in empty lighting-track slots for recognized scenes with an available default preset. Existing clips are preserved. To choose any existing preset explicitly, use `momentclip SCENE_NUMBER MIDI_NOTE` (one-based scene number). For example, `momentclip 4 68`. Marker names use `LR Moment [68]`; the name refers to the preset slot, not scene position. Do not edit marker clips in the note editor; edit the linked preset instead.

While the marker clip actually plays on the lighting track, Designer refreshes a held preview look every 250 ms. It does not retrigger the fade at clip loop boundaries. Switching to a song clip releases the moment normally; stopping transport clears it immediately; loss of the heartbeat clears the active held look after one second. Launch all service scenes with an appropriate lighting clip or an enabled stop button on the lighting track. Keep the marker's looping enabled and do not add notes to it. If the preset slot is deleted or targets are missing, the held look is not recalled. Recognition is based on exact normalized labels, optionally a numbered prefix or separated subtitle, not audio analysis. Scan/setup is explicit and never launches scenes or overwrites existing clips. These looks are virtual/preview-only until physical output is implemented. Real Live host testing remains necessary.

## Start programming today (offline developer preview)

On macOS, clone or download the Designer branch. Keep the Max patch and its JavaScript dependencies together. Open Ableton, make a dedicated Lighting MIDI track with no instrument or external MIDI routing, insert a blank Max MIDI Effect, and click Edit. In Max, add the max-for-live source folder to File Preferences (search path). Open LumaRig Live.maxpat, unlock it, select all patch objects in Patching mode, and copy them into the empty device (remove the default patch objects first). Enable Open in Presentation in the device's Patcher Inspector. Save As LumaRig Live.amxd in your User Library. Open Designer from the compact device. The full setup panel is in that window. This requires Max/Live on the Mac; copying and saving in the host has not yet been smoke-tested.

Before programming a real service, save a duplicate of the Live Set. Make an empty 4-bar MIDI clip on Lighting and load it in Designer. Drag House Warm onto its row, resize, write MIDI with Live stopped, then play and verify the native notes and demo preview. Test note-off and stop, save/reopen the duplicate and check the preset bank. Only then add actual song clips and Link moments. If the editor cannot write, inspect the Max Console and use ordinary MIDI notes temporarily; the playback device uses the same preset slots. Use the actual song's length in beats, not a guessed duration. Do not connect physical DMX for this preview.


## Standalone production runtime (development)
The Max device does not need the LumaRig desktop app running. It uses the existing Max lighting renderer and two separate Node for Max workers: `lumarig-dmx-output.js` and `lumarig-propresenter.js` plus their sibling `.cjs` modules. Keep the whole source folder together; preview linking to desktop remains optional. Both live outputs start disarmed. Do not rely on this build for a live service until host and hardware tests pass.

### ProPresenter connection and manual control
Enable Network/API in ProPresenter and use its actual configured port. In Designer > Integrations, enter `ppconnect http://127.0.0.1:PORT` (same computer) or `ppconnect http://192.168.1.50:PORT` (example private LAN address) in the Designer command field. This reads version and slide index; the panel reports status and round-trip time. DNS names resolving exclusively to private IPv4 or IPv6 loopback work. There is no cloud or public Internet path. Arm explicitly, then use next/previous buttons or `pptrigger slide PRESENTATION_UUID ZERO_BASED_INDEX` for an explicitly authorized test on a rehearsal display. `ppread libraries`, `ppread library UUID`, `ppread playlists`, `ppread playlist UUID`, `ppread presentation UUID`, `ppread macros`, `ppread looks`, `ppread media`, `ppread mediaplaylist UUID`, and `ppread clears` are supported. The transport also supports thumbnail reads and the direct trigger families in the official API, but graphical thumbnails, song mapping, timeline recording and scheduling are not complete. Disable to relinquish control without clearing screens. Command errors disarm; polling reconnects with bounded backoff and never rearms. Commands are never replayed. A loopback port lease prevents two local device processes from arming simultaneously. There is no cross-computer lease. HTTP requests already received by ProPresenter cannot be recalled. Exact endpoints and payloads must be checked on the connected version. The existing desktop adapter remains independent and is not required or automatically started.

### DMX without the desktop
Only explicitly verified simple dimmer/RGB/RGBW modes are supported in this initial direct-output driver. Unknown channels (including shutter, strobe, movement, gobo, color wheel, and master modes with additional control channels) reject arming; do not omit these channels from a fixture definition to bypass validation. RGBW is rendered via RGB, with the separate white channel unused on RGB fixtures. Patch exact manufacturer modes and manually verify the fixtures' physical addresses. For Art-Net, enter `dmxartnet PRIVATE_IPV4` in the Designer command field, then arm from Integrations. This emits full 512-channel unicast universes; desktop sACN output is separate and not needed. For USB, install the optional serialport dependency into the source directory using Node for Max's npm installation mechanism (`script npm install` on the DMX node.script object); a compatible Node ABI and OS driver are needed. Scan USB, confirm that the dongle supports DMX USB Pro framing and is configured for output, then use `dmxusb PORT_PATH` with the enumerated path. This build sends only universe 1 over USB. Explicitly arm with the lights disconnected first, verify address/mode and outputs on one test light, and verify stop, disconnect and blackout behavior before connecting the full rig. Device disconnect, stale render heartbeat and patch changes disarm. Disarm attempts a zero frame while transport is available; power loss, cable removal, driver failure or host crash cannot guarantee a blackout. Configure fixture/node DMX-loss behavior independently. The local arm lease cannot prevent a separate computer or other lighting app from controlling the same network node. Do not run two physical senders. Physical DMX and packaging have not been validated in Ableton yet.

### Test
`node --test max-for-live/*.test.cjs` includes the actual loopback mock ProPresenter HTTP server, malformed payloads, timeout, unavailable endpoints, expired/disabled commands, packet encoding, collisions and unsupported fixtures. GitHub checks syntax and tests; Max UI/Live API host behavior and DMXKing serial output require actual rehearsal.
