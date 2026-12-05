# LumaRig Live | Max preset bank prototype

This is a dry-run authoring and MIDI recall prototype, not a finished DMX plugin.

## Try inside Ableton Live 12 Suite

1. Download both `LumaRig Live.maxpat` and `lumarig-presets.js` from this directory. Put the JS in a folder in Max's search path (Max File Preferences) and keep both files together.
2. Create a dedicated MIDI track in Live. Add a blank Max MIDI Effect and open its Max editor.
3. Open the supplied .maxpat in Max. Switch to Patching mode, unlock, select and copy its objects. In the blank MIDI Effect replace the default objects with the copied objects. Confirm Max resolves the JS filename. Use Presentation mode for the device UI.
4. Save as a new .amxd in your User Library. Confirm the pattr object is parameter-enabled, Blob, Stored Only. Save the Live Set and test that edits restore after reopening. Keep the JS available; freeze the device after testing if appropriate.
5. Open the Max Console. Draw MIDI note 36 (C1 in Live) at the start of a clip and launch the clip. Expect a trigger event for House Warm. No DMX is sent.
6. Select MIDI note 44, type `Amber Chase | Back row amber chase left to right`, click Save. Trigger note 44 from another clip. Select an occupied slot and edit its text to replace it; Delete slot empties the selected slot. Preview prints a separate preview event and does not send output.

The patch passes the original MIDI stream downstream. Use a dedicated lighting track with no musical instrument or external MIDI destination. All input channels address the same bank. A note-on with nonzero velocity recalls the slot; note-off and unmapped notes do nothing. Keep clip notes short and place them at the desired cue launch points. Repeating a clip repeats its trigger. Velocity does not alter lighting intensity.

## State and scope

128 MIDI-numbered slots, eight editable starter commands (36–43). Slots have stable note identity. Replacing a preset leaves MIDI clips unchanged. JSON state is wired to a pattr Blob parameter; actual Live Set persistence must be verified in Max/Ableton. No hardware connections, automatic arming or internet calls exist in this prototype. Presets store authored text only, not validated fixture instructions. Starter commands may require editing to match the eventual active rig. Preview is a dry-run event, not a rendered stage preview.

The next step is the semantic compiler and authenticated loopback bridge. Only validated compiled cue IDs should reach the physical engine during playback. See ../docs/LUMARIG_LIVE.md.

## Tests

Run `node --test max-for-live/presets.test.cjs` from the repository root. This tests the JavaScript in a mocked Max environment, not the actual host. Also complete the Live smoke test above before relying on device persistence or MIDI timing.
