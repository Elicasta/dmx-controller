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
      1480,
      2000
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
          "text": "LumaRig Live | Offline lighting",
          "presentation": 1,
          "presentation_rect": [
            8,
            4,
            470,
            20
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
          "numoutlets": 8,
          "outlettype": [
            "",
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
            31,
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
            31,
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
            31,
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
            31,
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
            31,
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
            128,
            103,
            85,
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
          "id": "designerready",
          "maxclass": "message",
          "patching_rect": [
            910,
            1080,
            55,
            22
          ],
          "text": "ready"
        }
      },
      {
        "box": {
          "id": "designerroute",
          "maxclass": "newobj",
          "patching_rect": [
            910,
            1110,
            340,
            22
          ],
          "text": "route designerpad designerstate fillpresets saveservice"
        }
      },
      {
        "box": {
          "id": "desroute0",
          "maxclass": "newobj",
          "patching_rect": [
            910,
            1140,
            145,
            22
          ],
          "text": "prepend designerpad"
        }
      },
      {
        "box": {
          "id": "desroute3",
          "maxclass": "newobj",
          "patching_rect": [
            910,
            1230,
            145,
            22
          ],
          "text": "prepend saveservice"
        }
      },
      {
        "box": {
          "id": "desmsg1",
          "maxclass": "message",
          "patching_rect": [
            1070,
            1170,
            110,
            22
          ],
          "text": "designerstate"
        }
      },
      {
        "box": {
          "id": "desmsg2",
          "maxclass": "message",
          "patching_rect": [
            1070,
            1200,
            110,
            22
          ],
          "text": "fillpresets"
        }
      },
      {
        "box": {
          "id": "despulsemetro",
          "maxclass": "newobj",
          "patching_rect": [
            910,
            1290,
            85,
            22
          ],
          "text": "qmetro 250"
        }
      },
      {
        "box": {
          "id": "despulse",
          "maxclass": "message",
          "patching_rect": [
            910,
            1320,
            55,
            22
          ],
          "text": "pulse"
        }
      },
      {
        "box": {
          "id": "desbang",
          "maxclass": "message",
          "patching_rect": [
            910,
            1350,
            55,
            22
          ],
          "text": "bang"
        }
      },
      {
        "box": {
          "id": "destext",
          "maxclass": "newobj",
          "patching_rect": [
            910,
            1380,
            80,
            22
          ],
          "text": "route text"
        }
      },
      {
        "box": {
          "id": "desconvert",
          "maxclass": "newobj",
          "patching_rect": [
            910,
            1410,
            80,
            22
          ],
          "text": "fromsymbol"
        }
      },
      {
        "box": {
          "id": "destrim",
          "maxclass": "newobj",
          "patching_rect": [
            910,
            1440,
            80,
            22
          ],
          "text": "list.trim"
        }
      },
      {
        "box": {
          "id": "descmdroute",
          "maxclass": "newobj",
          "patching_rect": [
            1000,
            1440,
            435,
            22
          ],
          "text": "route saveset saveserviceorder addsong removesong movesong scan loadservice setupmoments momentclip"
        }
      },
      {
        "box": {
          "id": "descmd0",
          "maxclass": "newobj",
          "patching_rect": [
            1000,
            1470,
            160,
            22
          ],
          "text": "prepend saveset"
        }
      },
      {
        "box": {
          "id": "descmd1",
          "maxclass": "newobj",
          "patching_rect": [
            1000,
            1496,
            160,
            22
          ],
          "text": "prepend saveserviceorder"
        }
      },
      {
        "box": {
          "id": "descmd2",
          "maxclass": "newobj",
          "patching_rect": [
            1000,
            1522,
            160,
            22
          ],
          "text": "prepend addsong"
        }
      },
      {
        "box": {
          "id": "descmd3",
          "maxclass": "newobj",
          "patching_rect": [
            1000,
            1548,
            160,
            22
          ],
          "text": "prepend removesong"
        }
      },
      {
        "box": {
          "id": "descmd4",
          "maxclass": "newobj",
          "patching_rect": [
            1000,
            1574,
            160,
            22
          ],
          "text": "prepend movesong"
        }
      },
      {
        "box": {
          "id": "descmd5",
          "maxclass": "newobj",
          "patching_rect": [
            1000,
            1600,
            160,
            22
          ],
          "text": "prepend scan"
        }
      },
      {
        "box": {
          "id": "descmd6",
          "maxclass": "newobj",
          "patching_rect": [
            1000,
            1626,
            160,
            22
          ],
          "text": "prepend loadservice"
        }
      },
      {
        "box": {
          "id": "momentcmd7",
          "maxclass": "newobj",
          "text": "prepend setupmoments",
          "patching_rect": [
            1190,
            1470,
            150,
            22
          ]
        }
      },
      {
        "box": {
          "id": "momentcmd8",
          "maxclass": "newobj",
          "text": "prepend momentclip",
          "patching_rect": [
            1190,
            1496,
            150,
            22
          ]
        }
      },
      {
        "box": {
          "id": "designerwindow",
          "maxclass": "newobj",
          "text": "p LumaRig Designer",
          "patching_rect": [
            20,
            1080,
            180,
            22
          ],
          "numinlets": 21,
          "numoutlets": 14,
          "outlettype": [
            "",
            "",
            "",
            "",
            "",
            "",
            "",
            "",
            "",
            "",
            "",
            "",
            "",
            ""
          ],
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
              80,
              70,
              920,
              680
            ],
            "openinpresentation": 1,
            "default_fontsize": 12,
            "boxes": [
              {
                "box": {
                  "id": "state",
                  "maxclass": "message",
                  "patching_rect": [
                    8,
                    480,
                    872,
                    22
                  ],
                  "text": "Dry run only",
                  "presentation": 1,
                  "presentation_rect": [
                    8,
                    480,
                    872,
                    22
                  ]
                }
              },
              {
                "box": {
                  "id": "viewer",
                  "maxclass": "jsui",
                  "patching_rect": [
                    8,
                    508,
                    872,
                    140
                  ],
                  "filename": "lumarig-preview.js",
                  "numinlets": 1,
                  "numoutlets": 0,
                  "presentation": 1,
                  "presentation_rect": [
                    8,
                    508,
                    872,
                    140
                  ]
                }
              },
              {
                "box": {
                  "id": "designer",
                  "maxclass": "jsui",
                  "patching_rect": [
                    8,
                    8,
                    880,
                    410
                  ],
                  "filename": "lumarig-designer.js",
                  "numinlets": 1,
                  "numoutlets": 1,
                  "outlettype": [
                    ""
                  ],
                  "presentation": 1,
                  "presentation_rect": [
                    8,
                    8,
                    880,
                    410
                  ]
                }
              },
              {
                "box": {
                  "id": "descmdlabel",
                  "maxclass": "comment",
                  "patching_rect": [
                    8,
                    420,
                    730,
                    20
                  ],
                  "text": "Quick commands  |  Advanced preset and fixture tools available on the right",
                  "presentation": 1,
                  "presentation_rect": [
                    8,
                    420,
                    730,
                    20
                  ]
                }
              },
              {
                "box": {
                  "id": "descmd",
                  "maxclass": "textedit",
                  "patching_rect": [
                    8,
                    444,
                    790,
                    28
                  ],
                  "keymode": 0,
                  "tabmode": 0,
                  "valuemode": 0,
                  "presentation": 1,
                  "presentation_rect": [
                    8,
                    444,
                    790,
                    28
                  ]
                }
              },
              {
                "box": {
                  "id": "desrun",
                  "maxclass": "message",
                  "patching_rect": [
                    808,
                    447,
                    60,
                    22
                  ],
                  "text": "Run",
                  "presentation": 1,
                  "presentation_rect": [
                    808,
                    447,
                    60,
                    22
                  ]
                }
              },
              {
                "box": {
                  "id": "output1",
                  "maxclass": "outlet",
                  "index": 1,
                  "patching_rect": [
                    10,
                    930,
                    25,
                    25
                  ],
                  "numinlets": 1,
                  "numoutlets": 0
                }
              },
              {
                "box": {
                  "id": "output2",
                  "maxclass": "outlet",
                  "index": 2,
                  "patching_rect": [
                    42,
                    930,
                    25,
                    25
                  ],
                  "numinlets": 1,
                  "numoutlets": 0
                }
              },
              {
                "box": {
                  "id": "input1",
                  "maxclass": "inlet",
                  "index": 1,
                  "patching_rect": [
                    10,
                    880,
                    25,
                    25
                  ],
                  "numinlets": 0,
                  "numoutlets": 1,
                  "outlettype": [
                    ""
                  ]
                }
              },
              {
                "box": {
                  "id": "output3",
                  "maxclass": "outlet",
                  "index": 3,
                  "patching_rect": [
                    74,
                    930,
                    25,
                    25
                  ],
                  "numinlets": 1,
                  "numoutlets": 0
                }
              },
              {
                "box": {
                  "id": "output4",
                  "maxclass": "outlet",
                  "index": 4,
                  "patching_rect": [
                    106,
                    930,
                    25,
                    25
                  ],
                  "numinlets": 1,
                  "numoutlets": 0
                }
              },
              {
                "box": {
                  "id": "output5",
                  "maxclass": "outlet",
                  "index": 5,
                  "patching_rect": [
                    138,
                    930,
                    25,
                    25
                  ],
                  "numinlets": 1,
                  "numoutlets": 0
                }
              },
              {
                "box": {
                  "id": "input2",
                  "maxclass": "inlet",
                  "index": 2,
                  "patching_rect": [
                    42,
                    880,
                    25,
                    25
                  ],
                  "numinlets": 0,
                  "numoutlets": 1,
                  "outlettype": [
                    ""
                  ]
                }
              },
              {
                "box": {
                  "id": "input3",
                  "maxclass": "inlet",
                  "index": 3,
                  "patching_rect": [
                    74,
                    880,
                    25,
                    25
                  ],
                  "numinlets": 0,
                  "numoutlets": 1,
                  "outlettype": [
                    ""
                  ]
                }
              },
              {
                "box": {
                  "id": "input4",
                  "maxclass": "inlet",
                  "index": 4,
                  "patching_rect": [
                    106,
                    880,
                    25,
                    25
                  ],
                  "numinlets": 0,
                  "numoutlets": 1,
                  "outlettype": [
                    ""
                  ]
                }
              },
              {
                "box": {
                  "id": "input5",
                  "maxclass": "inlet",
                  "index": 5,
                  "patching_rect": [
                    138,
                    880,
                    25,
                    25
                  ],
                  "numinlets": 0,
                  "numoutlets": 1,
                  "outlettype": [
                    ""
                  ]
                }
              },
              {
                "box": {
                  "id": "output6",
                  "maxclass": "outlet",
                  "index": 6,
                  "patching_rect": [
                    170,
                    930,
                    25,
                    25
                  ],
                  "numinlets": 1,
                  "numoutlets": 0
                }
              },
              {
                "box": {
                  "id": "input6",
                  "maxclass": "inlet",
                  "index": 6,
                  "patching_rect": [
                    170,
                    880,
                    25,
                    25
                  ],
                  "numinlets": 0,
                  "numoutlets": 1,
                  "outlettype": [
                    ""
                  ]
                }
              },
              {
                "box": {
                  "id": "output7",
                  "maxclass": "outlet",
                  "index": 7,
                  "patching_rect": [
                    202,
                    930,
                    25,
                    25
                  ],
                  "numinlets": 1,
                  "numoutlets": 0
                }
              },
              {
                "box": {
                  "id": "output8",
                  "maxclass": "outlet",
                  "index": 8,
                  "patching_rect": [
                    234,
                    930,
                    25,
                    25
                  ],
                  "numinlets": 1,
                  "numoutlets": 0
                }
              },
              {
                "box": {
                  "id": "output9",
                  "maxclass": "outlet",
                  "index": 9,
                  "patching_rect": [
                    266,
                    930,
                    25,
                    25
                  ],
                  "numinlets": 1,
                  "numoutlets": 0
                }
              },
              {
                "box": {
                  "id": "output10",
                  "maxclass": "outlet",
                  "index": 10,
                  "patching_rect": [
                    298,
                    930,
                    25,
                    25
                  ],
                  "numinlets": 1,
                  "numoutlets": 0
                }
              },
              {
                "box": {
                  "id": "output11",
                  "maxclass": "outlet",
                  "index": 11,
                  "patching_rect": [
                    330,
                    930,
                    25,
                    25
                  ],
                  "numinlets": 1,
                  "numoutlets": 0
                }
              },
              {
                "box": {
                  "id": "input7",
                  "maxclass": "inlet",
                  "index": 7,
                  "patching_rect": [
                    202,
                    880,
                    25,
                    25
                  ],
                  "numinlets": 0,
                  "numoutlets": 1,
                  "outlettype": [
                    ""
                  ]
                }
              },
              {
                "box": {
                  "id": "input8",
                  "maxclass": "inlet",
                  "index": 8,
                  "patching_rect": [
                    234,
                    880,
                    25,
                    25
                  ],
                  "numinlets": 0,
                  "numoutlets": 1,
                  "outlettype": [
                    ""
                  ]
                }
              },
              {
                "box": {
                  "id": "output12",
                  "maxclass": "outlet",
                  "index": 12,
                  "patching_rect": [
                    362,
                    930,
                    25,
                    25
                  ],
                  "numinlets": 1,
                  "numoutlets": 0
                }
              },
              {
                "box": {
                  "id": "input9",
                  "maxclass": "inlet",
                  "index": 9,
                  "patching_rect": [
                    266,
                    880,
                    25,
                    25
                  ],
                  "numinlets": 0,
                  "numoutlets": 1,
                  "outlettype": [
                    ""
                  ]
                }
              },
              {
                "box": {
                  "id": "output13",
                  "maxclass": "outlet",
                  "index": 13,
                  "patching_rect": [
                    394,
                    930,
                    25,
                    25
                  ],
                  "numinlets": 1,
                  "numoutlets": 0
                }
              },
              {
                "box": {
                  "id": "input10",
                  "maxclass": "inlet",
                  "index": 10,
                  "patching_rect": [
                    298,
                    880,
                    25,
                    25
                  ],
                  "numinlets": 0,
                  "numoutlets": 1,
                  "outlettype": [
                    ""
                  ]
                }
              },
              {
                "box": {
                  "id": "output14",
                  "maxclass": "outlet",
                  "index": 14,
                  "patching_rect": [
                    426,
                    930,
                    25,
                    25
                  ],
                  "numinlets": 1,
                  "numoutlets": 0
                }
              },
              {
                "box": {
                  "id": "input11",
                  "maxclass": "inlet",
                  "index": 11,
                  "patching_rect": [
                    330,
                    880,
                    25,
                    25
                  ],
                  "numinlets": 0,
                  "numoutlets": 1,
                  "outlettype": [
                    ""
                  ]
                }
              },
              {
                "box": {
                  "id": "input12",
                  "maxclass": "inlet",
                  "index": 12,
                  "patching_rect": [
                    362,
                    880,
                    25,
                    25
                  ],
                  "numinlets": 0,
                  "numoutlets": 1,
                  "outlettype": [
                    ""
                  ]
                }
              },
              {
                "box": {
                  "id": "input13",
                  "maxclass": "inlet",
                  "index": 13,
                  "patching_rect": [
                    394,
                    880,
                    25,
                    25
                  ],
                  "numinlets": 0,
                  "numoutlets": 1,
                  "outlettype": [
                    ""
                  ]
                }
              },
              {
                "box": {
                  "id": "input14",
                  "maxclass": "inlet",
                  "index": 14,
                  "patching_rect": [
                    426,
                    880,
                    25,
                    25
                  ],
                  "numinlets": 0,
                  "numoutlets": 1,
                  "outlettype": [
                    ""
                  ]
                }
              },
              {
                "box": {
                  "id": "input15",
                  "maxclass": "inlet",
                  "index": 15,
                  "patching_rect": [
                    458,
                    880,
                    25,
                    25
                  ],
                  "numinlets": 0,
                  "numoutlets": 1,
                  "outlettype": [
                    ""
                  ]
                }
              },
              {
                "box": {
                  "id": "input16",
                  "maxclass": "inlet",
                  "index": 16,
                  "patching_rect": [
                    490,
                    880,
                    25,
                    25
                  ],
                  "numinlets": 0,
                  "numoutlets": 1,
                  "outlettype": [
                    ""
                  ]
                }
              },
              {
                "box": {
                  "id": "input17",
                  "maxclass": "inlet",
                  "index": 17,
                  "patching_rect": [
                    522,
                    880,
                    25,
                    25
                  ],
                  "numinlets": 0,
                  "numoutlets": 1,
                  "outlettype": [
                    ""
                  ]
                }
              },
              {
                "box": {
                  "id": "input18",
                  "maxclass": "inlet",
                  "index": 18,
                  "patching_rect": [
                    554,
                    880,
                    25,
                    25
                  ],
                  "numinlets": 0,
                  "numoutlets": 1,
                  "outlettype": [
                    ""
                  ]
                }
              },
              {
                "box": {
                  "id": "input19",
                  "maxclass": "inlet",
                  "index": 19,
                  "patching_rect": [
                    586,
                    880,
                    25,
                    25
                  ],
                  "numinlets": 0,
                  "numoutlets": 1,
                  "outlettype": [
                    ""
                  ]
                }
              },
              {
                "box": {
                  "id": "production_feedback",
                  "maxclass": "inlet",
                  "index": 20,
                  "patching_rect": [
                    620,
                    880,
                    25,
                    25
                  ],
                  "numinlets": 0,
                  "numoutlets": 1,
                  "outlettype": [
                    ""
                  ]
                }
              },
              {
                "box": {
                  "id": "lyric_commands",
                  "maxclass": "inlet",
                  "index": 21,
                  "patching_rect": [
                    652,
                    880,
                    25,
                    25
                  ],
                  "numinlets": 0,
                  "numoutlets": 1,
                  "outlettype": [
                    ""
                  ]
                }
              },
              {
                "box": {
                  "id": "toolwindow",
                  "maxclass": "newobj",
                  "text": "p Advanced Tools",
                  "patching_rect": [
                    20,
                    1030,
                    180,
                    22
                  ],
                  "numinlets": 4,
                  "numoutlets": 11,
                  "outlettype": [
                    "",
                    "",
                    "",
                    "",
                    "",
                    "",
                    "",
                    "",
                    "",
                    "",
                    ""
                  ],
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
                      100,
                      100,
                      884,
                      400
                    ],
                    "openinpresentation": 1,
                    "default_fontsize": 12,
                    "boxes": [
                      {
                        "box": {
                          "id": "slotlabel",
                          "maxclass": "comment",
                          "patching_rect": [
                            12,
                            36,
                            120,
                            20
                          ],
                          "text": "MIDI note (0–127)",
                          "presentation": 1,
                          "presentation_rect": [
                            12,
                            36,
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
                            140,
                            34,
                            55,
                            22
                          ],
                          "minimum": 0,
                          "maximum": 127,
                          "presentation": 1,
                          "presentation_rect": [
                            140,
                            34,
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
                            12,
                            64,
                            495,
                            18
                          ],
                          "text": "Name | group effects separated by ; | fade in | fade out",
                          "presentation": 1,
                          "presentation_rect": [
                            12,
                            64,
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
                            12,
                            85,
                            490,
                            65
                          ],
                          "keymode": 0,
                          "presentation": 1,
                          "presentation_rect": [
                            12,
                            85,
                            490,
                            65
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
                            12,
                            156,
                            55,
                            22
                          ],
                          "text": "Save",
                          "presentation": 1,
                          "presentation_rect": [
                            12,
                            156,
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
                            75,
                            156,
                            65,
                            22
                          ],
                          "text": "Preview",
                          "presentation": 1,
                          "presentation_rect": [
                            75,
                            156,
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
                            152,
                            156,
                            85,
                            22
                          ],
                          "text": "Delete slot",
                          "presentation": 1,
                          "presentation_rect": [
                            152,
                            156,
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
                            518,
                            36,
                            250,
                            20
                          ],
                          "text": "Saved presets (MIDI note numbers)",
                          "presentation": 1,
                          "presentation_rect": [
                            518,
                            36,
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
                            518,
                            60,
                            340,
                            118
                          ],
                          "readonly": 1,
                          "presentation": 1,
                          "presentation_rect": [
                            518,
                            60,
                            340,
                            118
                          ]
                        }
                      },
                      {
                        "box": {
                          "id": "stoppreview",
                          "maxclass": "message",
                          "patching_rect": [
                            12,
                            206,
                            96,
                            22
                          ],
                          "text": "Stop Preview",
                          "presentation": 1,
                          "presentation_rect": [
                            12,
                            206,
                            96,
                            22
                          ]
                        }
                      },
                      {
                        "box": {
                          "id": "catalogbtn",
                          "maxclass": "message",
                          "patching_rect": [
                            12,
                            268,
                            73,
                            22
                          ],
                          "text": "Load OFL",
                          "presentation": 1,
                          "presentation_rect": [
                            12,
                            268,
                            73,
                            22
                          ]
                        }
                      },
                      {
                        "box": {
                          "id": "rigbtn",
                          "maxclass": "message",
                          "patching_rect": [
                            95,
                            268,
                            70,
                            22
                          ],
                          "text": "Show Rig",
                          "presentation": 1,
                          "presentation_rect": [
                            95,
                            268,
                            70,
                            22
                          ]
                        }
                      },
                      {
                        "box": {
                          "id": "rigimport",
                          "maxclass": "message",
                          "patching_rect": [
                            175,
                            268,
                            80,
                            22
                          ],
                          "text": "Import Rig",
                          "presentation": 1,
                          "presentation_rect": [
                            175,
                            268,
                            80,
                            22
                          ]
                        }
                      },
                      {
                        "box": {
                          "id": "righelp",
                          "maxclass": "comment",
                          "patching_rect": [
                            12,
                            240,
                            846,
                            20
                          ],
                          "text": "Fixtures: searchfixtures ADJ | patchfixture 0 0 1 1 8 Back Row | unpatch u1a1",
                          "presentation": 1,
                          "presentation_rect": [
                            12,
                            240,
                            846,
                            20
                          ]
                        }
                      },
                      {
                        "box": {
                          "id": "rigentry",
                          "maxclass": "message",
                          "patching_rect": [
                            12,
                            296,
                            846,
                            24
                          ],
                          "text": "searchfixtures ADJ",
                          "presentation": 1,
                          "presentation_rect": [
                            12,
                            296,
                            846,
                            24
                          ]
                        }
                      },
                      {
                        "box": {
                          "id": "previewlink",
                          "maxclass": "toggle",
                          "patching_rect": [
                            12,
                            343,
                            24,
                            24
                          ],
                          "presentation": 1,
                          "presentation_rect": [
                            12,
                            343,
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
                            42,
                            343,
                            130,
                            22
                          ],
                          "presentation": 1,
                          "presentation_rect": [
                            42,
                            343,
                            130,
                            22
                          ]
                        }
                      },
                      {
                        "box": {
                          "id": "out1",
                          "maxclass": "outlet",
                          "index": 1,
                          "patching_rect": [
                            10,
                            430,
                            25,
                            25
                          ],
                          "numinlets": 1,
                          "numoutlets": 0
                        }
                      },
                      {
                        "box": {
                          "id": "out2",
                          "maxclass": "outlet",
                          "index": 2,
                          "patching_rect": [
                            40,
                            430,
                            25,
                            25
                          ],
                          "numinlets": 1,
                          "numoutlets": 0
                        }
                      },
                      {
                        "box": {
                          "id": "in1",
                          "maxclass": "inlet",
                          "index": 1,
                          "patching_rect": [
                            10,
                            395,
                            25,
                            25
                          ],
                          "numinlets": 0,
                          "numoutlets": 1,
                          "outlettype": [
                            ""
                          ]
                        }
                      },
                      {
                        "box": {
                          "id": "out3",
                          "maxclass": "outlet",
                          "index": 3,
                          "patching_rect": [
                            70,
                            430,
                            25,
                            25
                          ],
                          "numinlets": 1,
                          "numoutlets": 0
                        }
                      },
                      {
                        "box": {
                          "id": "out4",
                          "maxclass": "outlet",
                          "index": 4,
                          "patching_rect": [
                            100,
                            430,
                            25,
                            25
                          ],
                          "numinlets": 1,
                          "numoutlets": 0
                        }
                      },
                      {
                        "box": {
                          "id": "out5",
                          "maxclass": "outlet",
                          "index": 5,
                          "patching_rect": [
                            130,
                            430,
                            25,
                            25
                          ],
                          "numinlets": 1,
                          "numoutlets": 0
                        }
                      },
                      {
                        "box": {
                          "id": "in2",
                          "maxclass": "inlet",
                          "index": 2,
                          "patching_rect": [
                            40,
                            395,
                            25,
                            25
                          ],
                          "numinlets": 0,
                          "numoutlets": 1,
                          "outlettype": [
                            ""
                          ]
                        }
                      },
                      {
                        "box": {
                          "id": "in3",
                          "maxclass": "inlet",
                          "index": 3,
                          "patching_rect": [
                            70,
                            395,
                            25,
                            25
                          ],
                          "numinlets": 0,
                          "numoutlets": 1,
                          "outlettype": [
                            ""
                          ]
                        }
                      },
                      {
                        "box": {
                          "id": "in4",
                          "maxclass": "inlet",
                          "index": 4,
                          "patching_rect": [
                            100,
                            395,
                            25,
                            25
                          ],
                          "numinlets": 0,
                          "numoutlets": 1,
                          "outlettype": [
                            ""
                          ]
                        }
                      },
                      {
                        "box": {
                          "id": "out6",
                          "maxclass": "outlet",
                          "index": 6,
                          "patching_rect": [
                            160,
                            430,
                            25,
                            25
                          ],
                          "numinlets": 1,
                          "numoutlets": 0
                        }
                      },
                      {
                        "box": {
                          "id": "out7",
                          "maxclass": "outlet",
                          "index": 7,
                          "patching_rect": [
                            190,
                            430,
                            25,
                            25
                          ],
                          "numinlets": 1,
                          "numoutlets": 0
                        }
                      },
                      {
                        "box": {
                          "id": "out8",
                          "maxclass": "outlet",
                          "index": 8,
                          "patching_rect": [
                            220,
                            430,
                            25,
                            25
                          ],
                          "numinlets": 1,
                          "numoutlets": 0
                        }
                      },
                      {
                        "box": {
                          "id": "out9",
                          "maxclass": "outlet",
                          "index": 9,
                          "patching_rect": [
                            250,
                            430,
                            25,
                            25
                          ],
                          "numinlets": 1,
                          "numoutlets": 0
                        }
                      },
                      {
                        "box": {
                          "id": "out10",
                          "maxclass": "outlet",
                          "index": 10,
                          "patching_rect": [
                            280,
                            430,
                            25,
                            25
                          ],
                          "numinlets": 1,
                          "numoutlets": 0
                        }
                      },
                      {
                        "box": {
                          "id": "out11",
                          "maxclass": "outlet",
                          "index": 11,
                          "patching_rect": [
                            310,
                            430,
                            25,
                            25
                          ],
                          "numinlets": 1,
                          "numoutlets": 0
                        }
                      },
                      {
                        "box": {
                          "id": "tooltitle",
                          "maxclass": "comment",
                          "text": "ADVANCED TOOLS  /  Preset editing and fixture utilities",
                          "patching_rect": [
                            12,
                            8,
                            846,
                            22
                          ],
                          "presentation": 1,
                          "presentation_rect": [
                            12,
                            8,
                            846,
                            22
                          ]
                        }
                      }
                    ],
                    "lines": [
                      {
                        "patchline": {
                          "source": [
                            "slot",
                            0
                          ],
                          "destination": [
                            "out1",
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
                            "out2",
                            0
                          ]
                        }
                      },
                      {
                        "patchline": {
                          "source": [
                            "in1",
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
                            "out3",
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
                            "out4",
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
                            "out5",
                            0
                          ]
                        }
                      },
                      {
                        "patchline": {
                          "source": [
                            "in2",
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
                            "in3",
                            0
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
                            "in4",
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
                            "stoppreview",
                            0
                          ],
                          "destination": [
                            "out6",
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
                            "out7",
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
                            "out8",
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
                            "out9",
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
                            "out10",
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
                            "out11",
                            0
                          ]
                        }
                      }
                    ]
                  }
                }
              },
              {
                "box": {
                  "id": "open_tools",
                  "maxclass": "message",
                  "text": "Advanced tools",
                  "patching_rect": [
                    746,
                    420,
                    130,
                    22
                  ],
                  "presentation": 1,
                  "presentation_rect": [
                    746,
                    420,
                    130,
                    22
                  ]
                }
              },
              {
                "box": {
                  "id": "tools_open",
                  "maxclass": "message",
                  "text": "open",
                  "patching_rect": [
                    220,
                    1030,
                    45,
                    22
                  ]
                }
              },
              {
                "box": {
                  "id": "tools_pcontrol",
                  "maxclass": "newobj",
                  "text": "pcontrol",
                  "patching_rect": [
                    275,
                    1030,
                    65,
                    22
                  ]
                }
              }
            ],
            "lines": [
              {
                "patchline": {
                  "source": [
                    "toolwindow",
                    0
                  ],
                  "destination": [
                    "output1",
                    0
                  ]
                }
              },
              {
                "patchline": {
                  "source": [
                    "toolwindow",
                    1
                  ],
                  "destination": [
                    "output2",
                    0
                  ]
                }
              },
              {
                "patchline": {
                  "source": [
                    "input1",
                    0
                  ],
                  "destination": [
                    "toolwindow",
                    0
                  ]
                }
              },
              {
                "patchline": {
                  "source": [
                    "toolwindow",
                    2
                  ],
                  "destination": [
                    "output3",
                    0
                  ]
                }
              },
              {
                "patchline": {
                  "source": [
                    "toolwindow",
                    3
                  ],
                  "destination": [
                    "output4",
                    0
                  ]
                }
              },
              {
                "patchline": {
                  "source": [
                    "toolwindow",
                    4
                  ],
                  "destination": [
                    "output5",
                    0
                  ]
                }
              },
              {
                "patchline": {
                  "source": [
                    "input2",
                    0
                  ],
                  "destination": [
                    "toolwindow",
                    1
                  ]
                }
              },
              {
                "patchline": {
                  "source": [
                    "input3",
                    0
                  ],
                  "destination": [
                    "toolwindow",
                    2
                  ]
                }
              },
              {
                "patchline": {
                  "source": [
                    "input4",
                    0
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
                    "input5",
                    0
                  ],
                  "destination": [
                    "toolwindow",
                    3
                  ]
                }
              },
              {
                "patchline": {
                  "source": [
                    "toolwindow",
                    5
                  ],
                  "destination": [
                    "output6",
                    0
                  ]
                }
              },
              {
                "patchline": {
                  "source": [
                    "input6",
                    0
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
                    "toolwindow",
                    6
                  ],
                  "destination": [
                    "output7",
                    0
                  ]
                }
              },
              {
                "patchline": {
                  "source": [
                    "toolwindow",
                    7
                  ],
                  "destination": [
                    "output8",
                    0
                  ]
                }
              },
              {
                "patchline": {
                  "source": [
                    "toolwindow",
                    8
                  ],
                  "destination": [
                    "output9",
                    0
                  ]
                }
              },
              {
                "patchline": {
                  "source": [
                    "toolwindow",
                    9
                  ],
                  "destination": [
                    "output10",
                    0
                  ]
                }
              },
              {
                "patchline": {
                  "source": [
                    "toolwindow",
                    10
                  ],
                  "destination": [
                    "output11",
                    0
                  ]
                }
              },
              {
                "patchline": {
                  "source": [
                    "input7",
                    0
                  ],
                  "destination": [
                    "designer",
                    0
                  ]
                }
              },
              {
                "patchline": {
                  "source": [
                    "input8",
                    0
                  ],
                  "destination": [
                    "designer",
                    0
                  ]
                }
              },
              {
                "patchline": {
                  "source": [
                    "designer",
                    0
                  ],
                  "destination": [
                    "output12",
                    0
                  ]
                }
              },
              {
                "patchline": {
                  "source": [
                    "input9",
                    0
                  ],
                  "destination": [
                    "designer",
                    0
                  ]
                }
              },
              {
                "patchline": {
                  "source": [
                    "desrun",
                    0
                  ],
                  "destination": [
                    "output13",
                    0
                  ]
                }
              },
              {
                "patchline": {
                  "source": [
                    "input10",
                    0
                  ],
                  "destination": [
                    "descmd",
                    0
                  ]
                }
              },
              {
                "patchline": {
                  "source": [
                    "descmd",
                    0
                  ],
                  "destination": [
                    "output14",
                    0
                  ]
                }
              },
              {
                "patchline": {
                  "source": [
                    "input11",
                    0
                  ],
                  "destination": [
                    "designer",
                    0
                  ]
                }
              },
              {
                "patchline": {
                  "source": [
                    "input12",
                    0
                  ],
                  "destination": [
                    "designer",
                    0
                  ]
                }
              },
              {
                "patchline": {
                  "source": [
                    "input13",
                    0
                  ],
                  "destination": [
                    "designer",
                    0
                  ]
                }
              },
              {
                "patchline": {
                  "source": [
                    "input14",
                    0
                  ],
                  "destination": [
                    "designer",
                    0
                  ]
                }
              },
              {
                "patchline": {
                  "source": [
                    "input15",
                    0
                  ],
                  "destination": [
                    "designer",
                    0
                  ]
                }
              },
              {
                "patchline": {
                  "source": [
                    "input16",
                    0
                  ],
                  "destination": [
                    "designer",
                    0
                  ]
                }
              },
              {
                "patchline": {
                  "source": [
                    "input17",
                    0
                  ],
                  "destination": [
                    "designer",
                    0
                  ]
                }
              },
              {
                "patchline": {
                  "source": [
                    "input18",
                    0
                  ],
                  "destination": [
                    "designer",
                    0
                  ]
                }
              },
              {
                "patchline": {
                  "source": [
                    "input19",
                    0
                  ],
                  "destination": [
                    "designer",
                    0
                  ]
                }
              },
              {
                "patchline": {
                  "source": [
                    "production_feedback",
                    0
                  ],
                  "destination": [
                    "designer",
                    0
                  ]
                }
              },
              {
                "patchline": {
                  "source": [
                    "lyric_commands",
                    0
                  ],
                  "destination": [
                    "designer",
                    0
                  ]
                }
              },
              {
                "patchline": {
                  "source": [
                    "open_tools",
                    0
                  ],
                  "destination": [
                    "tools_open",
                    0
                  ]
                }
              },
              {
                "patchline": {
                  "source": [
                    "tools_open",
                    0
                  ],
                  "destination": [
                    "tools_pcontrol",
                    0
                  ]
                }
              },
              {
                "patchline": {
                  "source": [
                    "tools_pcontrol",
                    0
                  ],
                  "destination": [
                    "toolwindow",
                    0
                  ]
                }
              }
            ]
          }
        }
      },
      {
        "box": {
          "id": "open_designer",
          "maxclass": "message",
          "text": "Open Designer",
          "patching_rect": [
            20,
            1040,
            110,
            22
          ],
          "presentation": 1,
          "presentation_rect": [
            8,
            103,
            112,
            22
          ]
        }
      },
      {
        "box": {
          "id": "open_msg",
          "maxclass": "message",
          "text": "open",
          "patching_rect": [
            150,
            1040,
            45,
            22
          ]
        }
      },
      {
        "box": {
          "id": "open_control",
          "maxclass": "newobj",
          "text": "pcontrol",
          "patching_rect": [
            205,
            1040,
            65,
            22
          ]
        }
      },
      {
        "box": {
          "id": "production_route",
          "maxclass": "newobj",
          "text": "route ppconnect ppdisable pparm ppread pptrigger ppmode dmxartnet dmxports dmxusb dmxarm dmxoff ppprograms ppvalidate pppause ppresume ppframe ppbrowse pppresentation ppmatch ppref ppmap ppoffset ppsave dmxanymascan dmxanyma",
          "patching_rect": [
            20,
            1720,
            900,
            22
          ]
        }
      },
      {
        "box": {
          "id": "ppnode",
          "maxclass": "newobj",
          "text": "node.script lumarig-propresenter.js @autostart 1",
          "patching_rect": [
            20,
            1790,
            355,
            22
          ]
        }
      },
      {
        "box": {
          "id": "dmxnode",
          "maxclass": "newobj",
          "text": "node.script lumarig-dmx-output.js @autostart 1",
          "patching_rect": [
            400,
            1790,
            355,
            22
          ]
        }
      },
      {
        "box": {
          "id": "prod0",
          "maxclass": "newobj",
          "text": "prepend ppconnect",
          "patching_rect": [
            20,
            1750,
            78,
            22
          ]
        }
      },
      {
        "box": {
          "id": "prod1",
          "maxclass": "newobj",
          "text": "prepend ppdisable",
          "patching_rect": [
            100,
            1750,
            78,
            22
          ]
        }
      },
      {
        "box": {
          "id": "prod2",
          "maxclass": "newobj",
          "text": "prepend pparm",
          "patching_rect": [
            180,
            1750,
            78,
            22
          ]
        }
      },
      {
        "box": {
          "id": "prod3",
          "maxclass": "newobj",
          "text": "prepend ppread",
          "patching_rect": [
            260,
            1750,
            78,
            22
          ]
        }
      },
      {
        "box": {
          "id": "prod4",
          "maxclass": "newobj",
          "text": "prepend pptrigger",
          "patching_rect": [
            340,
            1750,
            78,
            22
          ]
        }
      },
      {
        "box": {
          "id": "prod5",
          "maxclass": "newobj",
          "text": "prepend ppmode",
          "patching_rect": [
            420,
            1750,
            78,
            22
          ]
        }
      },
      {
        "box": {
          "id": "prod6",
          "maxclass": "newobj",
          "text": "prepend dmxartnet",
          "patching_rect": [
            500,
            1750,
            78,
            22
          ]
        }
      },
      {
        "box": {
          "id": "prod7",
          "maxclass": "newobj",
          "text": "prepend dmxports",
          "patching_rect": [
            580,
            1750,
            78,
            22
          ]
        }
      },
      {
        "box": {
          "id": "prod8",
          "maxclass": "newobj",
          "text": "prepend dmxusb",
          "patching_rect": [
            660,
            1750,
            78,
            22
          ]
        }
      },
      {
        "box": {
          "id": "prod9",
          "maxclass": "newobj",
          "text": "prepend dmxarm",
          "patching_rect": [
            740,
            1750,
            78,
            22
          ]
        }
      },
      {
        "box": {
          "id": "prod10",
          "maxclass": "newobj",
          "text": "prepend dmxoff",
          "patching_rect": [
            820,
            1750,
            78,
            22
          ]
        }
      },
      {
        "box": {
          "id": "prod11",
          "maxclass": "newobj",
          "text": "prepend ppprograms",
          "patching_rect": [
            20,
            1840,
            175,
            22
          ]
        }
      },
      {
        "box": {
          "id": "prod12",
          "maxclass": "message",
          "text": "ppvalidate",
          "patching_rect": [
            210,
            1840,
            175,
            22
          ]
        }
      },
      {
        "box": {
          "id": "prod13",
          "maxclass": "message",
          "text": "pppause",
          "patching_rect": [
            400,
            1840,
            175,
            22
          ]
        }
      },
      {
        "box": {
          "id": "prod14",
          "maxclass": "message",
          "text": "ppresume",
          "patching_rect": [
            590,
            1840,
            175,
            22
          ]
        }
      },
      {
        "box": {
          "id": "prod15",
          "maxclass": "newobj",
          "text": "prepend ppframe",
          "patching_rect": [
            780,
            1840,
            175,
            22
          ]
        }
      },
      {
        "box": {
          "id": "prod16",
          "maxclass": "newobj",
          "text": "prepend ppbrowse",
          "patching_rect": [
            970,
            1840,
            175,
            22
          ]
        }
      },
      {
        "box": {
          "id": "prod17",
          "maxclass": "newobj",
          "text": "prepend pppresentation",
          "patching_rect": [
            20,
            1870,
            175,
            22
          ]
        }
      },
      {
        "box": {
          "id": "prod18",
          "maxclass": "newobj",
          "text": "prepend ppmatch",
          "patching_rect": [
            210,
            1870,
            175,
            22
          ]
        }
      },
      {
        "box": {
          "id": "prod19",
          "maxclass": "newobj",
          "text": "prepend ppref",
          "patching_rect": [
            400,
            1870,
            175,
            22
          ]
        }
      },
      {
        "box": {
          "id": "prod20",
          "maxclass": "newobj",
          "text": "prepend ppmap",
          "patching_rect": [
            590,
            1870,
            175,
            22
          ]
        }
      },
      {
        "box": {
          "id": "prod21",
          "maxclass": "newobj",
          "text": "prepend ppoffset",
          "patching_rect": [
            780,
            1870,
            175,
            22
          ]
        }
      },
      {
        "box": {
          "id": "prod22",
          "maxclass": "message",
          "text": "ppsave",
          "patching_rect": [
            970,
            1870,
            175,
            22
          ]
        }
      },
      {
        "box": {
          "id": "prod23",
          "maxclass": "message",
          "text": "dmxanymascan",
          "patching_rect": [
            20,
            1950,
            165,
            22
          ]
        }
      },
      {
        "box": {
          "id": "prod24",
          "maxclass": "newobj",
          "text": "prepend dmxanyma",
          "patching_rect": [
            200,
            1950,
            165,
            22
          ]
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
            "designerwindow",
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
            "designerwindow",
            1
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
            "designerwindow",
            0
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "designerwindow",
            2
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
            "designerwindow",
            3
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
            "designerwindow",
            4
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
            "designerwindow",
            1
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
            "designerwindow",
            2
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
            "designerwindow",
            3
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
            "designerwindow",
            4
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
            "designerwindow",
            5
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
            "designerwindow",
            5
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
            "designerwindow",
            6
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
            "designerwindow",
            7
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
            "designerwindow",
            8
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
            "designerwindow",
            9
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
            "designerwindow",
            10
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
            "hostready",
            0
          ],
          "destination": [
            "designerready",
            0
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "designerready",
            0
          ],
          "destination": [
            "designerwindow",
            6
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
            "designerwindow",
            7
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "designerwindow",
            11
          ],
          "destination": [
            "designerroute",
            0
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "designerroute",
            0
          ],
          "destination": [
            "desroute0",
            0
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "desroute0",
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
            "designerroute",
            3
          ],
          "destination": [
            "desroute3",
            0
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "desroute3",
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
            "designerroute",
            1
          ],
          "destination": [
            "desmsg1",
            0
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "desmsg1",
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
            "designerroute",
            2
          ],
          "destination": [
            "desmsg2",
            0
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "desmsg2",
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
            "metrostart",
            0
          ],
          "destination": [
            "despulsemetro",
            0
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "despulsemetro",
            0
          ],
          "destination": [
            "despulse",
            0
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "despulse",
            0
          ],
          "destination": [
            "designerwindow",
            8
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "designerwindow",
            12
          ],
          "destination": [
            "desbang",
            0
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "desbang",
            0
          ],
          "destination": [
            "designerwindow",
            9
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "designerwindow",
            13
          ],
          "destination": [
            "destext",
            0
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "destext",
            0
          ],
          "destination": [
            "desconvert",
            0
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "desconvert",
            0
          ],
          "destination": [
            "destrim",
            0
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "destrim",
            0
          ],
          "destination": [
            "descmdroute",
            0
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "descmdroute",
            0
          ],
          "destination": [
            "descmd0",
            0
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "descmd0",
            0
          ],
          "destination": [
            "designerwindow",
            10
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "descmdroute",
            1
          ],
          "destination": [
            "descmd1",
            0
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "descmd1",
            0
          ],
          "destination": [
            "designerwindow",
            11
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "descmdroute",
            2
          ],
          "destination": [
            "descmd2",
            0
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "descmd2",
            0
          ],
          "destination": [
            "designerwindow",
            12
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "descmdroute",
            3
          ],
          "destination": [
            "descmd3",
            0
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "descmd3",
            0
          ],
          "destination": [
            "designerwindow",
            13
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "descmdroute",
            4
          ],
          "destination": [
            "descmd4",
            0
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "descmd4",
            0
          ],
          "destination": [
            "designerwindow",
            14
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "descmdroute",
            5
          ],
          "destination": [
            "descmd5",
            0
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "descmd5",
            0
          ],
          "destination": [
            "designerwindow",
            15
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "descmdroute",
            6
          ],
          "destination": [
            "descmd6",
            0
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "descmd6",
            0
          ],
          "destination": [
            "designerwindow",
            16
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "descmdroute",
            9
          ],
          "destination": [
            "production_route",
            0
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "designerroute",
            4
          ],
          "destination": [
            "production_route",
            0
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "descmdroute",
            7
          ],
          "destination": [
            "momentcmd7",
            0
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "momentcmd7",
            0
          ],
          "destination": [
            "designerwindow",
            17
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "descmdroute",
            8
          ],
          "destination": [
            "momentcmd8",
            0
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "momentcmd8",
            0
          ],
          "destination": [
            "designerwindow",
            18
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "open_designer",
            0
          ],
          "destination": [
            "open_msg",
            0
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "open_msg",
            0
          ],
          "destination": [
            "open_control",
            0
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "open_control",
            0
          ],
          "destination": [
            "designerwindow",
            0
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "js",
            7
          ],
          "destination": [
            "dmxnode",
            0
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "production_route",
            0
          ],
          "destination": [
            "prod0",
            0
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "prod0",
            0
          ],
          "destination": [
            "ppnode",
            0
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "production_route",
            1
          ],
          "destination": [
            "prod1",
            0
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "prod1",
            0
          ],
          "destination": [
            "ppnode",
            0
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "production_route",
            2
          ],
          "destination": [
            "prod2",
            0
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "prod2",
            0
          ],
          "destination": [
            "ppnode",
            0
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "production_route",
            3
          ],
          "destination": [
            "prod3",
            0
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "prod3",
            0
          ],
          "destination": [
            "ppnode",
            0
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "production_route",
            4
          ],
          "destination": [
            "prod4",
            0
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "prod4",
            0
          ],
          "destination": [
            "ppnode",
            0
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "production_route",
            5
          ],
          "destination": [
            "prod5",
            0
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "prod5",
            0
          ],
          "destination": [
            "ppnode",
            0
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "production_route",
            6
          ],
          "destination": [
            "prod6",
            0
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "prod6",
            0
          ],
          "destination": [
            "dmxnode",
            0
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "production_route",
            7
          ],
          "destination": [
            "prod7",
            0
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "prod7",
            0
          ],
          "destination": [
            "dmxnode",
            0
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "production_route",
            8
          ],
          "destination": [
            "prod8",
            0
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "prod8",
            0
          ],
          "destination": [
            "dmxnode",
            0
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "production_route",
            9
          ],
          "destination": [
            "prod9",
            0
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "prod9",
            0
          ],
          "destination": [
            "dmxnode",
            0
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "production_route",
            10
          ],
          "destination": [
            "prod10",
            0
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "prod10",
            0
          ],
          "destination": [
            "dmxnode",
            0
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "production_route",
            25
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
            "ppnode",
            0
          ],
          "destination": [
            "designerwindow",
            19
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "dmxnode",
            0
          ],
          "destination": [
            "designerwindow",
            19
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "production_route",
            11
          ],
          "destination": [
            "prod11",
            0
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "prod11",
            0
          ],
          "destination": [
            "ppnode",
            0
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "production_route",
            12
          ],
          "destination": [
            "prod12",
            0
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "prod12",
            0
          ],
          "destination": [
            "ppnode",
            0
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "production_route",
            13
          ],
          "destination": [
            "prod13",
            0
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "prod13",
            0
          ],
          "destination": [
            "ppnode",
            0
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "production_route",
            14
          ],
          "destination": [
            "prod14",
            0
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "prod14",
            0
          ],
          "destination": [
            "ppnode",
            0
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "production_route",
            15
          ],
          "destination": [
            "prod15",
            0
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "prod15",
            0
          ],
          "destination": [
            "ppnode",
            0
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "production_route",
            16
          ],
          "destination": [
            "prod16",
            0
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "prod16",
            0
          ],
          "destination": [
            "ppnode",
            0
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "production_route",
            17
          ],
          "destination": [
            "prod17",
            0
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "prod17",
            0
          ],
          "destination": [
            "ppnode",
            0
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "production_route",
            18
          ],
          "destination": [
            "prod18",
            0
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "prod18",
            0
          ],
          "destination": [
            "ppnode",
            0
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "production_route",
            19
          ],
          "destination": [
            "prod19",
            0
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "prod19",
            0
          ],
          "destination": [
            "designerwindow",
            20
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "production_route",
            20
          ],
          "destination": [
            "prod20",
            0
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "prod20",
            0
          ],
          "destination": [
            "designerwindow",
            20
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "production_route",
            21
          ],
          "destination": [
            "prod21",
            0
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "prod21",
            0
          ],
          "destination": [
            "designerwindow",
            20
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "production_route",
            22
          ],
          "destination": [
            "prod22",
            0
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "prod22",
            0
          ],
          "destination": [
            "designerwindow",
            20
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "production_route",
            23
          ],
          "destination": [
            "prod23",
            0
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "prod23",
            0
          ],
          "destination": [
            "dmxnode",
            0
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "production_route",
            24
          ],
          "destination": [
            "prod24",
            0
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "prod24",
            0
          ],
          "destination": [
            "dmxnode",
            0
          ]
        }
      }
    ]
  }
}