{
  "patcher": {
    "fileversion": 1,
    "appversion": {
      "major": 8,
      "minor": 6,
      "revision": 0,
      "architecture": "x64",
      "modernui": 1
    },
    "rect": [
      0,
      0,
      1250,
      1500
    ],
    "openinpresentation": 1,
    "default_fontsize": 12,
    "boxes": [
      {
        "box": {
          "id": "title",
          "maxclass": "comment",
          "patching_rect": [
            20,
            10,
            350,
            22
          ],
          "fontsize": 14,
          "text": "LumaRig Live | Presets + Sequencer",
          "presentation": 1,
          "presentation_rect": [
            8,
            3,
            400,
            20
          ]
        }
      },
      {
        "box": {
          "id": "slotlabel",
          "maxclass": "comment",
          "patching_rect": [
            20,
            40,
            125,
            20
          ],
          "text": "MIDI note (0–127)",
          "presentation": 1,
          "presentation_rect": [
            8,
            29,
            120,
            20
          ]
        }
      },
      {
        "box": {
          "id": "slot",
          "maxclass": "number",
          "patching_rect": [
            160,
            40,
            54,
            22
          ],
          "minimum": 0,
          "maximum": 127,
          "presentation": 1,
          "presentation_rect": [
            132,
            27,
            55,
            22
          ]
        }
      },
      {
        "box": {
          "id": "draftlabel",
          "maxclass": "comment",
          "patching_rect": [
            20,
            75,
            190,
            20
          ],
          "text": "Name | group effects separated by ; | fade in | fade out",
          "presentation": 1,
          "presentation_rect": [
            8,
            54,
            495,
            18
          ]
        }
      },
      {
        "box": {
          "id": "draft",
          "maxclass": "textedit",
          "patching_rect": [
            20,
            100,
            400,
            60
          ],
          "keymode": 0,
          "presentation": 1,
          "presentation_rect": [
            8,
            74,
            490,
            42
          ],
          "tabmode": 0,
          "valuemode": 0
        }
      },
      {
        "box": {
          "id": "save",
          "maxclass": "message",
          "patching_rect": [
            20,
            170,
            55,
            22
          ],
          "text": "Save",
          "presentation": 1,
          "presentation_rect": [
            8,
            122,
            55,
            22
          ]
        }
      },
      {
        "box": {
          "id": "prev",
          "maxclass": "message",
          "patching_rect": [
            85,
            170,
            65,
            22
          ],
          "text": "Preview",
          "presentation": 1,
          "presentation_rect": [
            75,
            122,
            65,
            22
          ]
        }
      },
      {
        "box": {
          "id": "del",
          "maxclass": "message",
          "patching_rect": [
            160,
            170,
            80,
            22
          ],
          "text": "Delete slot",
          "presentation": 1,
          "presentation_rect": [
            152,
            122,
            85,
            22
          ]
        }
      },
      {
        "box": {
          "id": "banklabel",
          "maxclass": "comment",
          "patching_rect": [
            20,
            205,
            240,
            20
          ],
          "text": "Saved presets (MIDI note numbers)",
          "presentation": 1,
          "presentation_rect": [
            510,
            3,
            250,
            20
          ]
        }
      },
      {
        "box": {
          "id": "library",
          "maxclass": "textedit",
          "patching_rect": [
            20,
            230,
            400,
            180
          ],
          "readonly": 1,
          "presentation": 1,
          "presentation_rect": [
            510,
            27,
            270,
            117
          ]
        }
      },
      {
        "box": {
          "id": "state",
          "maxclass": "message",
          "patching_rect": [
            20,
            420,
            400,
            22
          ],
          "text": "Dry run only",
          "presentation": 1,
          "presentation_rect": [
            8,
            150,
            772,
            22
          ]
        }
      },
      {
        "box": {
          "id": "in",
          "maxclass": "newobj",
          "patching_rect": [
            460,
            30,
            60,
            22
          ],
          "text": "midiin"
        }
      },
      {
        "box": {
          "id": "out",
          "maxclass": "newobj",
          "patching_rect": [
            540,
            30,
            65,
            22
          ],
          "text": "midiout"
        }
      },
      {
        "box": {
          "id": "parse",
          "maxclass": "newobj",
          "patching_rect": [
            460,
            70,
            80,
            22
          ],
          "text": "midiparse"
        }
      },
      {
        "box": {
          "id": "midi",
          "maxclass": "newobj",
          "patching_rect": [
            460,
            110,
            95,
            22
          ],
          "text": "prepend midi"
        }
      },
      {
        "box": {
          "id": "select",
          "maxclass": "newobj",
          "patching_rect": [
            460,
            150,
            125,
            22
          ],
          "text": "prepend selectslot"
        }
      },
      {
        "box": {
          "id": "route",
          "maxclass": "newobj",
          "patching_rect": [
            460,
            190,
            80,
            22
          ],
          "text": "route text"
        }
      },
      {
        "box": {
          "id": "savecmd",
          "maxclass": "newobj",
          "patching_rect": [
            460,
            230,
            100,
            22
          ],
          "text": "prepend save"
        }
      },
      {
        "box": {
          "id": "prevcmd",
          "maxclass": "message",
          "patching_rect": [
            460,
            270,
            65,
            22
          ],
          "text": "preview"
        }
      },
      {
        "box": {
          "id": "delcmd",
          "maxclass": "message",
          "patching_rect": [
            540,
            270,
            90,
            22
          ],
          "text": "deletepreset"
        }
      },
      {
        "box": {
          "id": "js",
          "maxclass": "newobj",
          "patching_rect": [
            460,
            330,
            155,
            22
          ],
          "varname": "preset_engine",
          "numinlets": 1,
          "numoutlets": 7,
          "outlettype": [
            "",
            "",
            "",
            "",
            "",
            "",
            ""
          ],
          "text": "js lumarig-presets.js"
        }
      },
      {
        "box": {
          "id": "print",
          "maxclass": "newobj",
          "patching_rect": [
            460,
            380,
            135,
            22
          ],
          "text": "print LumaRigLive"
        }
      },
      {
        "box": {
          "id": "pattr",
          "maxclass": "newobj",
          "patching_rect": [
            460,
            420,
            420,
            22
          ],
          "saved_attribute_attributes": {
            "valueof": {
              "parameter_longname": "Lighting Preset Bank",
              "parameter_shortname": "Preset Bank",
              "parameter_type": 3,
              "parameter_invisible": 1
            }
          },
          "text": "pattr preset_bank @bindto preset_engine @parameter_enable 1"
        }
      },
      {
        "box": {
          "id": "load",
          "maxclass": "newobj",
          "patching_rect": [
            660,
            40,
            90,
            22
          ],
          "text": "loadmess 36"
        }
      },
      {
        "box": {
          "id": "bang",
          "maxclass": "message",
          "patching_rect": [
            600,
            175,
            45,
            22
          ],
          "text": "bang"
        }
      },
      {
        "box": {
          "id": "master",
          "maxclass": "live.dial",
          "patching_rect": [
            20,
            485,
            65,
            55
          ],
          "varname": "master",
          "parameter_enable": 1,
          "saved_attribute_attributes": {
            "valueof": {
              "parameter_longname": "Master %",
              "parameter_shortname": "Master %",
              "parameter_type": 0,
              "parameter_mmin": 0,
              "parameter_mmax": 100,
              "parameter_initial": [
                100
              ],
              "parameter_initial_enable": 1,
              "parameter_unitstyle": 0,
              "parameter_invisible": 0
            }
          },
          "presentation": 1,
          "presentation_rect": [
            8,
            184,
            88,
            55
          ]
        }
      },
      {
        "box": {
          "id": "mastercmd",
          "maxclass": "newobj",
          "patching_rect": [
            20,
            550,
            90,
            22
          ],
          "text": "prepend master"
        }
      },
      {
        "box": {
          "id": "fadein",
          "maxclass": "live.dial",
          "patching_rect": [
            120,
            485,
            65,
            55
          ],
          "varname": "fadein",
          "parameter_enable": 1,
          "saved_attribute_attributes": {
            "valueof": {
              "parameter_longname": "Fade In (s)",
              "parameter_shortname": "Fade In (s)",
              "parameter_type": 0,
              "parameter_mmin": 0,
              "parameter_mmax": 10,
              "parameter_initial": [
                0.5
              ],
              "parameter_initial_enable": 1,
              "parameter_unitstyle": 0,
              "parameter_invisible": 0
            }
          },
          "presentation": 1,
          "presentation_rect": [
            104,
            184,
            88,
            55
          ]
        }
      },
      {
        "box": {
          "id": "fadeincmd",
          "maxclass": "newobj",
          "patching_rect": [
            120,
            550,
            90,
            22
          ],
          "text": "prepend fadein"
        }
      },
      {
        "box": {
          "id": "fadeout",
          "maxclass": "live.dial",
          "patching_rect": [
            220,
            485,
            65,
            55
          ],
          "varname": "fadeout",
          "parameter_enable": 1,
          "saved_attribute_attributes": {
            "valueof": {
              "parameter_longname": "Fade Out (s)",
              "parameter_shortname": "Fade Out (s)",
              "parameter_type": 0,
              "parameter_mmin": 0,
              "parameter_mmax": 10,
              "parameter_initial": [
                0.5
              ],
              "parameter_initial_enable": 1,
              "parameter_unitstyle": 0,
              "parameter_invisible": 0
            }
          },
          "presentation": 1,
          "presentation_rect": [
            200,
            184,
            88,
            55
          ]
        }
      },
      {
        "box": {
          "id": "fadeoutcmd",
          "maxclass": "newobj",
          "patching_rect": [
            220,
            550,
            90,
            22
          ],
          "text": "prepend fadeout"
        }
      },
      {
        "box": {
          "id": "speed",
          "maxclass": "live.dial",
          "patching_rect": [
            320,
            485,
            65,
            55
          ],
          "varname": "speed",
          "parameter_enable": 1,
          "saved_attribute_attributes": {
            "valueof": {
              "parameter_longname": "FX Speed",
              "parameter_shortname": "FX Speed",
              "parameter_type": 0,
              "parameter_mmin": 0.25,
              "parameter_mmax": 4,
              "parameter_initial": [
                1
              ],
              "parameter_initial_enable": 1,
              "parameter_unitstyle": 0,
              "parameter_invisible": 0
            }
          },
          "presentation": 1,
          "presentation_rect": [
            296,
            184,
            88,
            55
          ]
        }
      },
      {
        "box": {
          "id": "speedcmd",
          "maxclass": "newobj",
          "patching_rect": [
            320,
            550,
            90,
            22
          ],
          "text": "prepend speed"
        }
      },
      {
        "box": {
          "id": "blackout",
          "maxclass": "live.toggle",
          "patching_rect": [
            440,
            485,
            65,
            55
          ],
          "varname": "blackout",
          "parameter_enable": 1,
          "saved_attribute_attributes": {
            "valueof": {
              "parameter_longname": "Blackout",
              "parameter_shortname": "Blackout",
              "parameter_type": 2,
              "parameter_enum": [
                "Off",
                "On"
              ],
              "parameter_initial": [
                0
              ],
              "parameter_initial_enable": 1,
              "parameter_invisible": 0
            }
          },
          "presentation": 1,
          "presentation_rect": [
            400,
            184,
            80,
            55
          ]
        }
      },
      {
        "box": {
          "id": "blackoutcmd",
          "maxclass": "newobj",
          "patching_rect": [
            440,
            550,
            110,
            22
          ],
          "text": "prepend blackout"
        }
      },
      {
        "box": {
          "id": "stoppreview",
          "maxclass": "message",
          "patching_rect": [
            20,
            600,
            95,
            22
          ],
          "text": "Stop Preview",
          "presentation": 1,
          "presentation_rect": [
            8,
            244,
            96,
            22
          ]
        }
      },
      {
        "box": {
          "id": "stopprevcmd",
          "maxclass": "message",
          "patching_rect": [
            130,
            600,
            90,
            22
          ],
          "text": "stoppreview"
        }
      },
      {
        "box": {
          "id": "stopall",
          "maxclass": "message",
          "patching_rect": [
            240,
            600,
            80,
            22
          ],
          "text": "Clear All",
          "presentation": 1,
          "presentation_rect": [
            115,
            244,
            75,
            22
          ]
        }
      },
      {
        "box": {
          "id": "stopallcmd",
          "maxclass": "message",
          "patching_rect": [
            330,
            600,
            55,
            22
          ],
          "text": "stopall"
        }
      },
      {
        "box": {
          "id": "viewer",
          "maxclass": "jsui",
          "patching_rect": [
            20,
            640,
            500,
            220
          ],
          "filename": "lumarig-preview.js",
          "numinlets": 1,
          "numoutlets": 0,
          "presentation": 1,
          "presentation_rect": [
            8,
            275,
            772,
            180
          ]
        }
      },
      {
        "box": {
          "id": "metrostart",
          "maxclass": "newobj",
          "patching_rect": [
            660,
            480,
            80,
            22
          ],
          "text": "loadmess 1"
        }
      },
      {
        "box": {
          "id": "metro",
          "maxclass": "newobj",
          "patching_rect": [
            660,
            515,
            80,
            22
          ],
          "text": "qmetro 33"
        }
      },
      {
        "box": {
          "id": "tick",
          "maxclass": "message",
          "patching_rect": [
            660,
            550,
            40,
            22
          ],
          "text": "tick"
        }
      },
      {
        "box": {
          "id": "hostready",
          "maxclass": "newobj",
          "patching_rect": [
            800,
            480,
            100,
            22
          ],
          "text": "live.thisdevice"
        }
      },
      {
        "box": {
          "id": "songpathmsg",
          "maxclass": "message",
          "patching_rect": [
            800,
            515,
            95,
            22
          ],
          "text": "path live_set"
        }
      },
      {
        "box": {
          "id": "songpath",
          "maxclass": "newobj",
          "patching_rect": [
            800,
            550,
            70,
            22
          ],
          "text": "live.path"
        }
      },
      {
        "box": {
          "id": "hosttempo",
          "maxclass": "newobj",
          "patching_rect": [
            790,
            590,
            165,
            22
          ],
          "text": "live.observer @property tempo"
        }
      },
      {
        "box": {
          "id": "hosttempocmd",
          "maxclass": "newobj",
          "patching_rect": [
            790,
            625,
            125,
            22
          ],
          "text": "prepend tempo"
        }
      },
      {
        "box": {
          "id": "hostplaying",
          "maxclass": "newobj",
          "patching_rect": [
            965,
            590,
            165,
            22
          ],
          "text": "live.observer @property is_playing"
        }
      },
      {
        "box": {
          "id": "hostplayingcmd",
          "maxclass": "newobj",
          "patching_rect": [
            965,
            625,
            125,
            22
          ],
          "text": "prepend playing"
        }
      },
      {
        "box": {
          "id": "catalogbtn",
          "maxclass": "message",
          "patching_rect": [
            20,
            870,
            75,
            22
          ],
          "text": "Load OFL",
          "presentation": 1,
          "presentation_rect": [
            205,
            244,
            73,
            22
          ]
        }
      },
      {
        "box": {
          "id": "filedialog",
          "maxclass": "newobj",
          "patching_rect": [
            20,
            905,
            100,
            22
          ],
          "text": "opendialog JSON"
        }
      },
      {
        "box": {
          "id": "loadcatalogcmd",
          "maxclass": "newobj",
          "patching_rect": [
            20,
            940,
            135,
            22
          ],
          "text": "prepend loadcatalog"
        }
      },
      {
        "box": {
          "id": "rigbtn",
          "maxclass": "message",
          "patching_rect": [
            150,
            870,
            70,
            22
          ],
          "text": "Show Rig",
          "presentation": 1,
          "presentation_rect": [
            285,
            244,
            70,
            22
          ]
        }
      },
      {
        "box": {
          "id": "rigcmd",
          "maxclass": "message",
          "patching_rect": [
            150,
            905,
            65,
            22
          ],
          "text": "showrig"
        }
      },
      {
        "box": {
          "id": "rigimport",
          "maxclass": "message",
          "patching_rect": [
            240,
            870,
            75,
            22
          ],
          "text": "Import Rig",
          "presentation": 1,
          "presentation_rect": [
            365,
            244,
            80,
            22
          ]
        }
      },
      {
        "box": {
          "id": "rigdialog",
          "maxclass": "newobj",
          "patching_rect": [
            240,
            905,
            100,
            22
          ],
          "text": "opendialog JSON"
        }
      },
      {
        "box": {
          "id": "rigimportcmd",
          "maxclass": "newobj",
          "patching_rect": [
            240,
            940,
            130,
            22
          ],
          "text": "prepend importrig"
        }
      },
      {
        "box": {
          "id": "righelp",
          "maxclass": "comment",
          "patching_rect": [
            20,
            980,
            750,
            22
          ],
          "text": "Fixtures: searchfixtures ADJ | patchfixture 0 0 1 1 8 Back Row | unpatch u1a1",
          "presentation": 1,
          "presentation_rect": [
            8,
            464,
            772,
            20
          ]
        }
      },
      {
        "box": {
          "id": "rigentry",
          "maxclass": "message",
          "patching_rect": [
            420,
            870,
            365,
            22
          ],
          "text": "searchfixtures ADJ",
          "presentation": 1,
          "presentation_rect": [
            8,
            488,
            772,
            22
          ]
        }
      },
      {
        "box": {
          "id": "previewlink",
          "maxclass": "toggle",
          "patching_rect": [
            800,
            870,
            24,
            24
          ],
          "presentation": 1,
          "presentation_rect": [
            455,
            244,
            24,
            24
          ]
        }
      },
      {
        "box": {
          "id": "previewlinklabel",
          "maxclass": "comment",
          "text": "Send to LumaRig",
          "patching_rect": [
            830,
            870,
            140,
            22
          ],
          "presentation": 1,
          "presentation_rect": [
            484,
            244,
            130,
            22
          ]
        }
      },
      {
        "box": {
          "id": "previewenable",
          "maxclass": "newobj",
          "text": "prepend enable",
          "patching_rect": [
            800,
            910,
            115,
            22
          ]
        }
      },
      {
        "box": {
          "id": "previewnode",
          "maxclass": "newobj",
          "text": "node.script lumarig-preview-link.js @autostart 1",
          "patching_rect": [
            800,
            950,
            380,
            22
          ]
        }
      },
      {
        "box": {
          "id": "seqviewer",
          "maxclass": "jsui",
          "patching_rect": [
            20,
            1100,
            772,
            300
          ],
          "filename": "lumarig-sequencer.js",
          "numinlets": 1,
          "numoutlets": 1,
          "presentation": 1,
          "presentation_rect": [
            8,
            549,
            772,
            285
          ]
        }
      },
      {
        "box": {
          "id": "seqinit",
          "maxclass": "message",
          "patching_rect": [
            820,
            1100,
            90,
            22
          ],
          "text": "initialized"
        }
      },
      {
        "box": {
          "id": "seqprev",
          "maxclass": "message",
          "patching_rect": [
            8,
            1030,
            100,
            22
          ],
          "text": "Prev",
          "presentation": 1,
          "presentation_rect": [
            8,
            520,
            100,
            22
          ]
        }
      },
      {
        "box": {
          "id": "seqprevcmd",
          "maxclass": "message",
          "patching_rect": [
            8,
            1065,
            100,
            22
          ],
          "text": "page -1"
        }
      },
      {
        "box": {
          "id": "seqnext",
          "maxclass": "message",
          "patching_rect": [
            65,
            1030,
            100,
            22
          ],
          "text": "Next",
          "presentation": 1,
          "presentation_rect": [
            65,
            520,
            100,
            22
          ]
        }
      },
      {
        "box": {
          "id": "seqnextcmd",
          "maxclass": "message",
          "patching_rect": [
            65,
            1065,
            100,
            22
          ],
          "text": "page 1"
        }
      },
      {
        "box": {
          "id": "seqdelete",
          "maxclass": "message",
          "patching_rect": [
            120,
            1030,
            100,
            22
          ],
          "text": "Delete block",
          "presentation": 1,
          "presentation_rect": [
            120,
            520,
            100,
            22
          ]
        }
      },
      {
        "box": {
          "id": "seqdeletecmd",
          "maxclass": "message",
          "patching_rect": [
            120,
            1065,
            100,
            22
          ],
          "text": "deleteblock"
        }
      },
      {
        "box": {
          "id": "seqclear",
          "maxclass": "message",
          "patching_rect": [
            210,
            1030,
            100,
            22
          ],
          "text": "Clear draft",
          "presentation": 1,
          "presentation_rect": [
            210,
            520,
            100,
            22
          ]
        }
      },
      {
        "box": {
          "id": "seqclearcmd",
          "maxclass": "message",
          "patching_rect": [
            210,
            1065,
            100,
            22
          ],
          "text": "clearblocks"
        }
      },
      {
        "box": {
          "id": "seqwrite",
          "maxclass": "message",
          "patching_rect": [
            310,
            1030,
            100,
            22
          ],
          "text": "Write new clip",
          "presentation": 1,
          "presentation_rect": [
            310,
            520,
            100,
            22
          ]
        }
      },
      {
        "box": {
          "id": "seqwritecmd",
          "maxclass": "message",
          "patching_rect": [
            310,
            1065,
            100,
            22
          ],
          "text": "writeclip"
        }
      },
      {
        "box": {
          "id": "seqbeatslabel",
          "maxclass": "comment",
          "patching_rect": [
            445,
            1030,
            80,
            22
          ],
          "text": "Clip beats",
          "presentation": 1,
          "presentation_rect": [
            445,
            520,
            80,
            22
          ]
        }
      },
      {
        "box": {
          "id": "seqbeats",
          "maxclass": "number",
          "patching_rect": [
            530,
            1030,
            55,
            22
          ],
          "minimum": 4,
          "maximum": 256,
          "presentation": 1,
          "presentation_rect": [
            530,
            520,
            55,
            22
          ]
        }
      },
      {
        "box": {
          "id": "seqbeatscmd",
          "maxclass": "newobj",
          "patching_rect": [
            530,
            1065,
            120,
            22
          ],
          "text": "prepend clipbeats"
        }
      },
      {
        "box": {
          "id": "seqbeatsload",
          "maxclass": "newobj",
          "patching_rect": [
            665,
            1030,
            85,
            22
          ],
          "text": "loadmess 32"
        }
      }
    ],
    "lines": [
      {
        "patchline": {
          "source": [
            "in",
            0
          ],
          "destination": [
            "out",
            0
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "in",
            0
          ],
          "destination": [
            "parse",
            0
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "parse",
            0
          ],
          "destination": [
            "midi",
            0
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "midi",
            0
          ],
          "destination": [
            "js",
            0
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "slot",
            0
          ],
          "destination": [
            "select",
            0
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "select",
            0
          ],
          "destination": [
            "js",
            0
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "save",
            0
          ],
          "destination": [
            "bang",
            0
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "bang",
            0
          ],
          "destination": [
            "draft",
            0
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "draft",
            0
          ],
          "destination": [
            "route",
            0
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "route",
            0
          ],
          "destination": [
            "savecmd",
            0
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "savecmd",
            0
          ],
          "destination": [
            "js",
            0
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "prev",
            0
          ],
          "destination": [
            "prevcmd",
            0
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "prevcmd",
            0
          ],
          "destination": [
            "js",
            0
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "del",
            0
          ],
          "destination": [
            "delcmd",
            0
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "delcmd",
            0
          ],
          "destination": [
            "js",
            0
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "js",
            0
          ],
          "destination": [
            "print",
            0
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "js",
            1
          ],
          "destination": [
            "draft",
            0
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "js",
            2
          ],
          "destination": [
            "library",
            0
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "js",
            3
          ],
          "destination": [
            "state",
            0
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "load",
            0
          ],
          "destination": [
            "slot",
            0
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "master",
            0
          ],
          "destination": [
            "mastercmd",
            0
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "mastercmd",
            0
          ],
          "destination": [
            "js",
            0
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "fadein",
            0
          ],
          "destination": [
            "fadeincmd",
            0
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "fadeincmd",
            0
          ],
          "destination": [
            "js",
            0
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "fadeout",
            0
          ],
          "destination": [
            "fadeoutcmd",
            0
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "fadeoutcmd",
            0
          ],
          "destination": [
            "js",
            0
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "speed",
            0
          ],
          "destination": [
            "speedcmd",
            0
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "speedcmd",
            0
          ],
          "destination": [
            "js",
            0
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "blackout",
            0
          ],
          "destination": [
            "blackoutcmd",
            0
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "blackoutcmd",
            0
          ],
          "destination": [
            "js",
            0
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "stoppreview",
            0
          ],
          "destination": [
            "stopprevcmd",
            0
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "stopprevcmd",
            0
          ],
          "destination": [
            "js",
            0
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "stopall",
            0
          ],
          "destination": [
            "stopallcmd",
            0
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "stopallcmd",
            0
          ],
          "destination": [
            "js",
            0
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "js",
            4
          ],
          "destination": [
            "viewer",
            0
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "metrostart",
            0
          ],
          "destination": [
            "metro",
            0
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "metro",
            0
          ],
          "destination": [
            "tick",
            0
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "tick",
            0
          ],
          "destination": [
            "js",
            0
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "hostready",
            0
          ],
          "destination": [
            "songpathmsg",
            0
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "songpathmsg",
            0
          ],
          "destination": [
            "songpath",
            0
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "songpath",
            0
          ],
          "destination": [
            "hosttempo",
            1
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "hosttempo",
            0
          ],
          "destination": [
            "hosttempocmd",
            0
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "hosttempocmd",
            0
          ],
          "destination": [
            "js",
            0
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "songpath",
            0
          ],
          "destination": [
            "hostplaying",
            1
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "hostplaying",
            0
          ],
          "destination": [
            "hostplayingcmd",
            0
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "hostplayingcmd",
            0
          ],
          "destination": [
            "js",
            0
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "catalogbtn",
            0
          ],
          "destination": [
            "filedialog",
            0
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "filedialog",
            0
          ],
          "destination": [
            "loadcatalogcmd",
            0
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "loadcatalogcmd",
            0
          ],
          "destination": [
            "js",
            0
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "rigbtn",
            0
          ],
          "destination": [
            "rigcmd",
            0
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "rigcmd",
            0
          ],
          "destination": [
            "js",
            0
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "rigimport",
            0
          ],
          "destination": [
            "rigdialog",
            0
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "rigdialog",
            0
          ],
          "destination": [
            "rigimportcmd",
            0
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "rigimportcmd",
            0
          ],
          "destination": [
            "js",
            0
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "rigentry",
            0
          ],
          "destination": [
            "js",
            0
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "js",
            5
          ],
          "destination": [
            "previewnode",
            0
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "previewlink",
            0
          ],
          "destination": [
            "previewenable",
            0
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "previewenable",
            0
          ],
          "destination": [
            "previewnode",
            0
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "js",
            6
          ],
          "destination": [
            "seqviewer",
            0
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "hostready",
            0
          ],
          "destination": [
            "seqinit",
            0
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "seqinit",
            0
          ],
          "destination": [
            "seqviewer",
            0
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "seqprev",
            0
          ],
          "destination": [
            "seqprevcmd",
            0
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "seqprevcmd",
            0
          ],
          "destination": [
            "seqviewer",
            0
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "seqnext",
            0
          ],
          "destination": [
            "seqnextcmd",
            0
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "seqnextcmd",
            0
          ],
          "destination": [
            "seqviewer",
            0
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "seqdelete",
            0
          ],
          "destination": [
            "seqdeletecmd",
            0
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "seqdeletecmd",
            0
          ],
          "destination": [
            "seqviewer",
            0
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "seqclear",
            0
          ],
          "destination": [
            "seqclearcmd",
            0
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "seqclearcmd",
            0
          ],
          "destination": [
            "seqviewer",
            0
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "seqwrite",
            0
          ],
          "destination": [
            "seqwritecmd",
            0
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "seqwritecmd",
            0
          ],
          "destination": [
            "seqviewer",
            0
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "seqbeatsload",
            0
          ],
          "destination": [
            "seqbeats",
            0
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "seqbeats",
            0
          ],
          "destination": [
            "seqbeatscmd",
            0
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "seqbeatscmd",
            0
          ],
          "destination": [
            "seqviewer",
            0
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "seqviewer",
            0
          ],
          "destination": [
            "print",
            0
          ]
        }
      }
    ]
  }
}