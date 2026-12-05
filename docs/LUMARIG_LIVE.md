# LumaRig Live

Status: architecture and implementation plan. No installable Ableton device yet.

## Product

A Max for Live MIDI device for Ableton Live 12. The user patches the rig once, types a lighting instruction, previews a validated cue, saves it to a numbered slot and triggers the slot with a MIDI clip. Ableton owns the musical timeline. LumaRig owns fixture profiles, groups, effects and output.

## Existing code to preserve

- `src/lib/fixtures`: profiles, patch validation and parameter mapping
- `src/core/console-domain`: group membership and capability checks
- `src/lib/show-design`: effect recipes, spatial grid phases and deterministic timeline rendering
- `src/lib/show`: cue and show persistence
- `src-tauri/src/dmx.rs` and `output`: USB uDMX worker and Art-Net sender
- `src-tauri/src/midi.rs`: existing MIDI input
- `docs/SHOW_CREATOR.md`: current show authoring behavior

Do not fork fixture definitions or write a second FX renderer. Extract portable interfaces around existing code as necessary. Keep main and desktop releases unchanged.

## Architecture

Max for Live MIDI device -> dedicated authenticated loopback IPC -> local LumaRig runtime -> existing output drivers.

The device sends cue triggers, tempo, song beat position, transport changes and a periodic heartbeat. The runtime uses an independent frame clock; no USB, network or AI operations run on the audio processing thread. A single runtime owns each physical output. Initially, the desktop app can host the runtime; a small headless companion is the subsequent packaging target.

Do not reuse the existing StudioBridge listener unchanged: it binds to all interfaces, lacks authentication in its inspected implementation, and has a nested mutex acquisition when a client disconnects. The new bridge must bind to loopback, enforce a per-session credential, bound input and queue lengths, use request IDs, handle disconnects and reject stale sessions. Do not expose physical output to an unauthenticated network endpoint.

## Command model

Natural language produces a versioned, validated semantic cue, not arbitrary DMX values. Example:

```json
{
  "version": 1,
  "target": { "kind": "group", "id": "back-row" },
  "layers": [
    { "kind": "color", "rgb": [255, 0, 0] },
    { "kind": "intensity", "value": 0.6 },
    { "kind": "pulse", "periodBeats": 1, "dutyCycle": 0.5 }
  ],
  "transitionBeats": 0
}
```

Stable IDs are resolved from the active patch, not inferred from fixture names alone. Unknown or ambiguous targets, unsupported attributes and malformed values produce a visible error without changing live output. Group layout defines left/right and row order. No guessing addresses. Warm white uses the fixture profile's supported color channels; unsupported capabilities are reported.

A deterministic offline parser covers color, intensity, group, fade, pulse and chase commands first. Optional model-assisted parsing is an authoring feature only; it cannot execute hardware commands or alter the patch. Validate its output with the same rules. Save the resolved cue; playback never invokes an AI model.

## Device UI

- Connection and armed status, BPM and currently active cue
- Command field, visual-only Preview, explicit Apply, Save Cue
- Cue slot selector, group selector, intensity and fade controls
- Master and blackout; blackout overrides all layers until explicitly released
- Settings: patch, output selection, cue bank import/export, transport behavior

Preview does not transmit physical DMX. Apply and MIDI playback require output to be armed. Opening a Live Set does not automatically arm hardware.

## Clip triggering

Assign MIDI note numbers 0–127 to cue slots in one bank. A cue may contain up to eight group layers with independent effects and beat periods. Preset-specific attack and release override automatable device fade defaults. Use note numbers rather than DAW-specific octave labels. A note-on with nonzero velocity starts a cue and note-off releases it. Note length controls the hold duration; overlapping notes layer groups. Launch quantization belongs to Live. Clip stop and transport stop behavior are explicit settings (hold look, fade to safe look, or blackout). A transport seek resets effect phase against the supplied beat position; selecting a clip sends its own cue. Do not promise automatic cue reconstruction after arbitrary seeks until a host-position-to-cue mapping is implemented and verified.

Persist cue bank mapping, device configuration and rig identity with the Live Set or an explicitly referenced project; verify round-trip on a real set. Missing or mismatched rig means disarmed, not a fallback to all fixtures.

## Outputs and safety

First support Art-Net and existing Anyma uDMX for bench tests. An isolated production interface is preferred. sACN and RDM are later adapters, not existing verified capabilities. DMX does not identify ordinary fixtures automatically. Patch manually; add RDM discovery only on compatible hardware.

Require a configurable intensity ceiling and conservative pulse speed defaults. No rapid strobe as an implicit interpretation. Keep emergency blackout available without AI, and keep venue-required egress lighting outside this controller. A disconnect or heartbeat timeout applies the configured safe behavior when the runtime can still communicate with the output. A crashed or disconnected USB interface may retain its last frame; do not claim software guarantees blackout after hardware failure.

## Build order and acceptance gates

1. Read-only IPC status and cue bank discovery; authenticated loopback bridge with disconnect and malformed-message tests.
2. Offline command compiler and semantic schema; fixture and group validation, capability rejection, deterministic effects and preview tests.
3. Max for Live device with MIDI trigger, host tempo/beat position, transport and heartbeat; verify in Ableton Live 12 on macOS.
4. Connect real renderer and existing drivers; first test with a virtual Art-Net receiver, then one fixture on the bench.
5. Persistence and recovery; reopen a Live Set, seek, relaunch clips, change tempo, disconnect and reconnect, blackout and restore, verify no output on unarmed startup.
6. Package an installable .amxd and companion, document setup and publish only after real host/hardware verification.

No production use until audio stability, reconnect behavior, cue timing, and physical output have passed the bench and rehearsal tests.
