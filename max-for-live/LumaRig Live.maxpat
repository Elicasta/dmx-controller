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
      920,
      500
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
          "text": "LumaRig Live | MIDI Preset Library",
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
          "text": "Name | lighting command",
          "presentation": 1,
          "presentation_rect": [
            8,
            54,
            270,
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
          "numoutlets": 4,
          "outlettype": [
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
      }
    ]
  }
}