/* Tower base and tower tops, metres.
   Owner, 25 October 2026, after the parish priest's meeting (point 5): the tower fronts have no
   opening, only a closed wall with a decorative arch; the tower base, the top and the ornament
   follow the church's CAD file of 23 October 2026. Sources: DWG sheet 1, drawing E01B (front
   elevation; native ARC/CIRCLE/LINE witnesses rechecked 26 Oct 2026 in
   docs/exterior-23102026/tower-witnesses.json) and plan sheet 5. The ground-storey front stays
   closed. Upper-front paired openings, great arches and roses use their own source centres
   and radii instead of fractions of storey height. Offset circular shoulders carry the dome
   to +32.790457; adjoining lantern levels and the trefoil cross outline are traced directly.
   The model keeps the existing rose colour/material choice; CAD outlines do not approve glazing.
   Departure kept on purpose: the stage-1 wall plane stays at X 0 (the plan draws it 0.5 m
   further forward) so the stages above and the fittings on the +8.39 cornice keep their places;
   the piers and the entablature project in front of it as drawn. Moulding profiles, carving and
   depths are illustrative; nothing here implies a structure, a fixing or a construction detail. */
(() => {
  const SOURCE = 'CAD file 23 Oct 2026 · E01B/E02, P05/PT15A/PT23/PT29; rear/inner repeated profiles DERIVED; owner 25/26 Oct 2026';
  const DRAWN = 'TRACED CAD ELEVATION / SCHEMATIC DEPTH';
  const CARVED = 'TRACED CAD ELEVATION / ILLUSTRATIVE CARVING';
  const spec = {
    revision: '2026-11-22-tower-capital-returns',
    centre: 10.153, core: 2.45, wall: 0.14, // tower centre |Z|; core half-width; half wall thickness
    top: 8.39,
    leafStroke: .018, // T12 contour tube radius: owner 2 Nov 2026 asked for bolder leaves (was 8 mm); CONCEPT relief
    leafSagitta: .001, // arc chord tolerance for the 18 mm strokes (was 0.2 mm); end points stay exact
    // ENG-043 (31 Oct 2026): every corner pier is square, as E01B and E02 draw it. Ground shaft
    // 1.21 m wide, centred 2.56 m from the tower centre both across (t, E01B 12.108–13.318) and
    // in depth (X, E02 −0.715–0.495 and 4.405–5.615). The rear pier stands behind axis 2 as P05
    // draws it. The inner rear pier stops at the tower rear wall (X 5.04): P05 squeezes it against
    // the axis-2′ colonnade column, and a full square would bury that column and its wall fan
    // (F-NAVE-[BH]-2P). DERIVED, confirmation pending (ENG-043).
    // E01B flute ends (centres ±0.025) and raised-field half-widths of the corner piers, ground and
    // three upper stages; the side faces repeat them (DERIVED). Field runs 0.1 m beyond the flutes.
    // 3 Nov 2026: the drawn flutes are not on the pier centre. t = middle flute from the tower centre
    // on E01B (Z 7.703/12.603, 7.763/12.543, 7.823/12.483, 7.954/12.351); x = middle flute X of the
    // front and rear piers on E02 (r 25 mm flute-end arcs). Stages 1–3 sit 0.09–0.11 m in from the
    // pier centre, toward the face centre; stage 4 is centred.
    flutes: { ground: { half: 0.275, f: [1.948, 7.263], t: 2.450, x: [0.0, 4.90] },
      stages: [{ half: 0.235, f: [9.15, 14.793], t: 2.390, x: [0.06, 4.84] }, { half: 0.225, f: [16.6, 22.123], t: 2.330, x: [0.12, 4.78] },
        { half: 0.2245, f: [23.9, 28.313], t: 2.199, x: [0.252, 4.649] }] },
    // Traced pier-capital foliage (detail-towers-profile.js pierCapital1..4): tube radius and relief CONCEPT.
    capitalStroke: .008,
    pier: { t: [1.955, 3.165], front: [-0.715, 0.495], back: [4.405, 5.615], backInner: [4.405, 5.04], pedestal: 1.848, shaft: 7.4, capital: 7.85,
      // E01B C45432..C45487 pedestal bands up to the +1.848 top (facade.csv F33–F35), same on E02:
      // [y0, y1, projection beyond the shaft face, material, name]; the two cyma mouldings
      // (0.275–0.383, 1.188–1.284) are drawn as one mean step.
      bands: [[0, .215, .269, 'S', 'Tower corner pier plinth'], [.215, .275, .206, 'S', 'Tower corner pier base moulding'],
        [.275, .383, .166, 'S', 'Tower corner pier base moulding'], [.383, .443, .096, 'S', 'Tower corner pier base moulding'],
        [.443, 1.032, .066, 'W', 'Tower corner pier pedestal'], [1.032, 1.092, .096, 'S', 'Tower corner pier pedestal cap'],
        [1.092, 1.188, .144, 'S', 'Tower corner pier pedestal cap'], [1.188, 1.284, .096, 'S', 'Tower corner pier pedestal cap'],
        [1.284, 1.368, .048, 'S', 'Tower corner pier pedestal cap'], [1.368, 1.668, 0, 'W', 'Tower corner pier upper die'],
        [1.668, 1.716, .03, 'S', 'Tower corner pier top band'], [1.716, 1.788, .066, 'S', 'Tower corner pier top band'],
        [1.788, 1.848, .03, 'S', 'Tower corner pier top band']] },
    arch: { spring: 3.984770309, r: [1.385, 1.955], rings: [1.385, 1.555, 1.585, 1.725, 1.755, 1.855, 1.885, 1.955], impost: [1.555, 1.955], capital: 1.293 },
    blind: { spring: 2.899970309, r: [0.824478702, 1.139478702], rings: [0.824478702, 0.974478702, 1.139478702], colonnette: 1.02, recess: 0.2 },
    // E01B C449B8, C45767..C4577C: the cartouche frame between the ground arches, traced (t, y) in metres.
    cartouche: [[-0.0,5.0,0.055,4.998,0.109,4.994,0.163,4.987,0.216,4.976,0.269,4.964,0.32,4.948,0.371,4.93,0.42,4.909,0.469,4.885,0.516,4.859,0.561,4.83,0.606,4.799,0.648,4.766,0.689,4.73,0.728,4.692,0.765,4.652],[-0.0,4.339,0.06,4.338,0.12,4.335,0.179,4.328,0.238,4.32,0.296,4.309,0.354,4.295,0.411,4.279,0.468,4.261,0.523,4.241,0.578,4.218,0.632,4.193,0.685,4.166,0.737,4.137,0.787,4.105,0.837,4.071,0.885,4.035],[-0.0,4.409,0.045,4.409,0.089,4.407,0.134,4.404,0.178,4.399,0.223,4.393,0.266,4.386,0.31,4.377,0.353,4.367,0.397,4.356,0.439,4.344,0.482,4.33,0.524,4.316,0.565,4.3,0.607,4.282,0.647,4.264,0.687,4.244],[0.885,4.035,0.888,4.052,0.893,4.069,0.9,4.084,0.909,4.099],[0.909,4.099,0.886,4.122,0.865,4.145,0.846,4.17,0.829,4.197,0.814,4.224,0.801,4.252,0.79,4.281,0.781,4.311,0.774,4.341,0.769,4.372,0.767,4.403,0.767,4.434,0.769,4.466,0.773,4.497,0.78,4.528,0.789,4.559],[0.715,4.285,0.707,4.321,0.701,4.358,0.697,4.396,0.697,4.433,0.699,4.471,0.704,4.508,0.712,4.545,0.722,4.581],[0.848,4.581,0.854,4.592,0.862,4.602,0.871,4.61,0.882,4.617],[0.789,4.559,0.794,4.565,0.801,4.57,0.808,4.574,0.815,4.578,0.823,4.58,0.831,4.581,0.839,4.582,0.848,4.581],[-0.885,4.035,-0.837,4.071,-0.787,4.105,-0.737,4.137,-0.685,4.166,-0.632,4.193,-0.578,4.218,-0.523,4.241,-0.468,4.261,-0.411,4.279,-0.354,4.295,-0.296,4.309,-0.238,4.32,-0.179,4.328,-0.12,4.335,-0.06,4.338,-0.0,4.339],[-0.909,4.099,-0.9,4.084,-0.893,4.069,-0.888,4.052,-0.885,4.035],[-0.789,4.559,-0.78,4.528,-0.773,4.497,-0.769,4.466,-0.767,4.434,-0.767,4.403,-0.769,4.372,-0.774,4.341,-0.781,4.311,-0.79,4.281,-0.801,4.252,-0.814,4.224,-0.829,4.197,-0.846,4.17,-0.865,4.145,-0.886,4.122,-0.909,4.099],[-0.882,4.617,-0.871,4.61,-0.862,4.602,-0.854,4.592,-0.848,4.581],[-0.848,4.581,-0.839,4.582,-0.831,4.581,-0.823,4.58,-0.815,4.578,-0.808,4.574,-0.801,4.57,-0.794,4.565,-0.789,4.559],[0.722,4.581,0.728,4.589,0.735,4.597,0.742,4.604,0.75,4.61],[0.687,4.244,0.687,4.251,0.688,4.258,0.69,4.264,0.693,4.27,0.697,4.275,0.703,4.279,0.709,4.283,0.715,4.285],[0.75,4.61,0.749,4.622,0.752,4.633,0.757,4.643,0.765,4.652],[-0.765,4.652,-0.728,4.692,-0.689,4.73,-0.648,4.766,-0.606,4.799,-0.561,4.83,-0.516,4.859,-0.469,4.885,-0.42,4.909,-0.371,4.93,-0.32,4.948,-0.269,4.964,-0.216,4.976,-0.163,4.987,-0.109,4.994,-0.055,4.998,-0.0,5.0],[-0.687,4.244,-0.647,4.264,-0.607,4.282,-0.565,4.3,-0.524,4.316,-0.482,4.33,-0.439,4.344,-0.397,4.356,-0.353,4.367,-0.31,4.377,-0.266,4.386,-0.223,4.393,-0.178,4.399,-0.134,4.404,-0.089,4.407,-0.045,4.409,-0.0,4.409],[-0.722,4.581,-0.712,4.545,-0.704,4.508,-0.699,4.471,-0.697,4.433,-0.697,4.396,-0.701,4.358,-0.707,4.321,-0.715,4.285],[-0.75,4.61,-0.742,4.604,-0.735,4.597,-0.728,4.589,-0.722,4.581],[-0.715,4.285,-0.709,4.283,-0.703,4.279,-0.697,4.275,-0.693,4.27,-0.69,4.264,-0.688,4.258,-0.687,4.251,-0.687,4.244],[-0.765,4.652,-0.757,4.643,-0.752,4.633,-0.749,4.622,-0.75,4.61]],
    // E02 D8DBF9..D8DC00 / D8DF45..D8DF47: the side blind arch is 200.5 mm
    // higher than the street-facing one. It is not a rotated copy of the front base.
    sideBase: { centreX: 2.450044195, greatSpring: 3.984770309,
      greatRings: [1.385, 1.555, 1.585, 1.725, 1.755, 1.855, 1.885, 1.955],
      blindSpring: 3.100470309, blindRings: [0.824478702, 0.974478702, 1.139478702],
      window: { half: .5, sill: .849970309, leafTop: 2.950470309, spring: 3.100470309 },
      pilaster: { radii: [1.385000208, 1.725000208], shaftY: [.443270309, 3.484270309] } },
    entablature: { architrave: [6.95, 7.1], dentils: [7.15, 7.35], frieze: [7.42, 7.78], cornice: [7.85, 8.39] },
    door: { x: [3.4, 4.4], h: 2.3 }, // into each tower from the rear corner of the nave (inner side)
    // E01B C4568C/C45696: circular offset-centre shoulders, not an ellipse.
    // Continuation under the balcony and revolution about X=2.45 are visualization proxies.
    dome: { y0: 29.089970309, bearingLevel: null, wall: 30.512922701, top: 32.790456676, r: 1.979175671,
      arc: { radius: 2.628673654, offset: 0.649346024, y: 30.541187117, start: -0.010752556, end: 1.026838484 },
      rosette: 31.699583764, frontRoseOffset: -0.011541068, roseRings: [0.414212786, 0.444212786], roseInner: 0.345399464 },
    lantern: { plinth: [32.790456676, 32.983342187, 0.756816784], step: [32.983342187, 33.111064968, 0.584190638], base: [33.111064968, 33.231658402, 0.557768729], body: [33.231658402, 33.731658402, 0.557768729], beads: [33.731658402, 33.861658402, 0.582768729], crown: [33.861658402, 35.0, 1.2],
      bulb: [[.001, 33.861658402], [.5, 33.861658402], [.56, 34.0], [.62, 34.15], [.63, 34.3], [.6, 34.45], [.54, 34.58], [.46, 34.68], [.32, 34.76], [.2, 34.8], [.12, 34.84]], ball: 35.212763, ballRadius: 0.210895, cross: [35.409300742, 36.919970309], arm: 36.346670309, crossLobe: 0.0819 },
    // E01B front faces. Centres/radii/levels come from native ARC/CIRCLE/LINE;
    // existing wall depths stay fixed. E02 governs outer sides; repeated inner/rear profiles are DERIVED.
    upperFront: [
      { stage: 2, centre: 10.152934409, sill: 9.049969, great: { y: 12.846612750, rings: [1.615338638, 1.725338638, 1.755338638, 1.855338638, 1.885338638, 1.955338638] }, windows: { centres: [9.257577091, 11.048290635], spring: 11.867964351, rings: [0.499643024, 0.609643024, 0.719643024] }, rose: { y: 13.277964351, rings: [0.45, 0.54], inner: 0.394742245 }, slats: { first: 9.132928638, pitch: 0.277781746, height: 0.2 } },
      { stage: 3, centre: 10.152934409, sill: 16.499969, great: { y: 19.973454138, rings: [1.615, 1.725, 1.75, 1.84, 1.865, 1.925] }, windows: { centres: [9.257934, 11.047934], spring: 19.317964331, rings: [0.5, 0.609643024, 0.719643024] }, rose: { y: 20.612391717, rings: [0.45, 0.54], inner: 0.394742245 }, slats: { first: 16.582928617, pitch: 0.277781746, height: 0.2 } },
      { stage: 4, centre: 10.141458932, sill: 23.799970191, great: { y: 26.610771934, rings: [1.303693158, 1.328693158, 1.418693366, 1.443693366, 1.493693366] }, windows: { centres: [9.457112297, 10.825805559], spring: 26.149595658, rings: [0.399346631, 0.509346631, 0.619346631] }, rose: { y: 27.191525170, rings: [0.414212786, 0.444212786], inner: 0.345399464 }, slats: { first: 23.88293, pitch: 0.27778, height: 0.2, status: 'ILLUSTRATIVE LOUVRE BLADES; HEIGHT/ANGLE NOT SPECIFIED' } },
    ],
    // E02 independent side coordinates (X/Y), see tower-other-faces-witnesses.json.
    upperSide: [{"stage":2,"centreX":2.4500446699580642,"windowCentresX":[1.5546877321228385,3.345401094648987],"roseX":2.4500446881728712},{"stage":3,"centreX":2.450044413367985,"windowCentresX":[1.555044629918877,3.3450446299018806],"roseX":2.4500446881519164},{"stage":4,"centreX":2.438569023472024,"windowCentresX":[1.754222392366035,3.1229156545789447],"roseX":2.4385692107288635}],
    // Native E01B/E02 parapet profiles. Band separation is a display proxy, not structural wall thickness.
    balcony: {
      "front": {
        "drawing": "E01B",
        "centre": 10.141458745,
        "field": [
          [
            8.173758453,
            29.089970309
          ],
          [
            12.109159036,
            29.089970309
          ],
          [
            12.109159036,
            29.980046364
          ],
          [
            8.173758453,
            29.980046364
          ]
        ],
        "posts": [
          [
            [
              7.619158453,
              29.089970309
            ],
            [
              8.173758453,
              29.089970309
            ],
            [
              8.173758453,
              29.980046364
            ],
            [
              7.619158453,
              29.980046364
            ]
          ],
          [
            [
              12.109159036,
              29.089970309
            ],
            [
              12.663759036,
              29.089970309
            ],
            [
              12.663759036,
              29.980046364
            ],
            [
              12.109159036,
              29.980046364
            ]
          ]
        ],
        "insets": [
          [
            [
              7.816458453,
              29.169970309
            ],
            [
              8.106458453,
              29.169970309
            ],
            [
              8.106458453,
              29.900046364
            ],
            [
              7.816458453,
              29.900046364
            ]
          ],
          [
            [
              12.176459036,
              29.169970309
            ],
            [
              12.466459036,
              29.169970309
            ],
            [
              12.466459036,
              29.900046364
            ],
            [
              12.176459036,
              29.900046364
            ]
          ]
        ],
        "holeCentres": [
          8.381458745,
          8.601458745,
          8.821458745000001,
          9.041458745,
          9.261458745,
          9.481458745,
          9.701458745,
          9.921458744999999,
          10.141458745,
          10.361458745,
          10.581458744999999,
          10.801458745,
          11.021458745,
          11.241458745,
          11.461458745,
          11.681458745,
          11.901458745
        ],
        "cornice": [
          {
            "y": 29.089970309,
            "u": [
              7.324290683,
              12.958626807
            ]
          },
          {
            "y": 28.993970309,
            "u": [
              7.324290683,
              12.958626807
            ]
          },
          {
            "y": 28.945970309,
            "u": [
              7.375487769,
              12.907429721
            ]
          },
          {
            "y": 28.825970309,
            "u": [
              7.475598101,
              12.807319388
            ]
          },
          {
            "y": 28.778266564,
            "u": [
              7.475598101,
              12.807319388
            ]
          }
        ],
        "rail": [
          {
            "y": 30.080961566,
            "u": [
              7.538958453,
              12.743959036
            ]
          },
          {
            "y": 30.017889564,
            "u": [
              7.538958453,
              12.743959036
            ]
          },
          {
            "y": 29.980046364,
            "u": [
              7.575051835,
              12.707865654
            ]
          }
        ]
      },
      "side": {
        "drawing": "E02",
        "centre": 2.4385690234685313,
        "field": [
          [
            0.47086873146853137,
            29.089970309
          ],
          [
            4.406269314468531,
            29.089970309
          ],
          [
            4.406269314468531,
            29.980046364
          ],
          [
            0.47086873146853137,
            29.980046364
          ]
        ],
        "posts": [
          [
            [
              -0.0837312685314684,
              29.089970309
            ],
            [
              0.47086873146853137,
              29.089970309
            ],
            [
              0.47086873146853137,
              29.980046364
            ],
            [
              -0.0837312685314684,
              29.980046364
            ]
          ],
          [
            [
              4.406269314468531,
              29.089970309
            ],
            [
              4.960869314468532,
              29.089970309
            ],
            [
              4.960869314468532,
              29.980046364
            ],
            [
              4.406269314468531,
              29.980046364
            ]
          ]
        ],
        "insets": [
          [
            [
              0.11356873146853186,
              29.169970309
            ],
            [
              0.4035687314685319,
              29.169970309
            ],
            [
              0.4035687314685319,
              29.900046364
            ],
            [
              0.11356873146853186,
              29.900046364
            ]
          ],
          [
            [
              4.4735693144685325,
              29.169970309
            ],
            [
              4.763569314468532,
              29.169970309
            ],
            [
              4.763569314468532,
              29.900046364
            ],
            [
              4.4735693144685325,
              29.900046364
            ]
          ]
        ],
        "holeCentres": [
          0.6785690234689974,
          0.8985690234685317,
          1.118569023468066,
          1.338569023468066,
          1.558569023468066,
          1.778569023468066,
          1.998569023468066,
          2.218569023468066,
          2.438569023468066,
          2.6585690234680657,
          2.8785690234680663,
          3.098569023468066,
          3.318569023468066,
          3.538569023468066,
          3.758569023468066,
          3.978569023468066,
          4.198569023468066
        ],
        "cornice": [
          {
            "y": 29.089970309354698,
            "u": [
              -0.3785990383590106,
              5.255737085295841
            ]
          },
          {
            "y": 28.993970309354395,
            "u": [
              -0.3785990383590106,
              5.255737085295841
            ]
          },
          {
            "y": 28.94597030935438,
            "u": [
              -0.3274019524629693,
              5.204539999400964
            ]
          },
          {
            "y": 28.82597030935349,
            "u": [
              -0.2272916199050378,
              5.104429666843033
            ]
          },
          {
            "y": 28.77826656370994,
            "u": [
              -0.2272916199050378,
              5.104429666843033
            ]
          }
        ],
        "rail": [
          {
            "y": 30.080961565534658,
            "u": [
              -0.16393126797606236,
              5.041069314911962
            ]
          },
          {
            "y": 30.017889564282015,
            "u": [
              -0.16393126797606236,
              5.0410693149128925
            ]
          },
          {
            "y": 29.980046363530175,
            "u": [
              -0.12783788575208746,
              5.0049759326870555
            ]
          }
        ]
      },
      "hole": [
        [
          0.054999999999999716,
          29.234970307
        ],
        [
          0.02999999999999936,
          29.234970307
        ],
        [
          0.02999999999999936,
          29.209970307
        ],
        [
          -0.02999999999999936,
          29.209970307
        ],
        [
          -0.02999999999999936,
          29.234970307
        ],
        [
          -0.054999999999999716,
          29.234970307
        ],
        [
          -0.054999999999999716,
          29.905046364
        ],
        [
          -0.02999999999999936,
          29.905046364
        ],
        [
          -0.02999999999999936,
          29.930046364
        ],
        [
          0.02999999999999936,
          29.930046364
        ],
        [
          0.02999999999999936,
          29.905046364
        ],
        [
          0.054999999999999716,
          29.905046364
        ]
      ],
      "frontX": 0.19500543898530304,
      "rearX": 4.704994144713739,
      "bandSeparation": 0.06,
      "structuralThickness": null,
      "finialTop": 31.551770883003535,
      "finialOffset": 2.19
    },
    pinnacle: { at: 2.19, y: 30.080961566, top: 31.551770883, h: 1.470809317,
      status: 'NATIVE APEX OFFSET AND HEIGHT / CARVING AND HIDDEN PLAN PROXY' },
    // Parish priest, 25 Oct 2026: a stair inside the right tower (right on site and in the
    // drawings: the B-side tower, ENG-027), up to a floor at +8.39 m. Concept: a square stair round
    // the room walls, 0.9 m flights, corner landings, 44 risers. Headroom, riser/going limits,
    // guarding, fire separation and the floor structure are on engineering hold.
    stair: { side: -1, width: 0.9, risers: 44, going: 0.28 },
    // Corner piers of the upper stages (E01B): pedestal block, fluted pilaster, foliate capital
    // band, dentils and cornice, the cornice top at the stage level. `u` is the model's stage
    // depth (X); the piers stand 0.45 m in front of and behind it.
    stages: [
      // Pier shafts traced on E01B (t) and E02 (front/back X) at mid-stage (ENG-043, 31 Oct 2026).
      { y: [8.39, 15.84], t: [1.955, 3.025], front: [-0.575, 0.495], back: [4.405, 5.475], seam: .025, u: 4.72, cap: [15.0, 15.3] },
      { y: [15.84, 23.14], t: [1.925, 2.915], front: [-0.465, 0.525], back: [4.375, 5.365], u: 4.52, cap: [22.35, 22.65] },
      { y: [23.14, 29.09], t: [1.793, 2.603], front: [-0.153, 0.657], back: [4.244, 5.054], u: 3.95, cap: [28.4, 28.75] },
    ],
  };
  // Front face of the corner piers of each stage (stage 1 first) and the pier centre, for fittings.
  spec.pierFront = [spec.pier.front[0], ...spec.stages.map(g => g.front[0])];
  spec.pierCentre = [(spec.pier.t[0] + spec.pier.t[1]) / 2, ...spec.stages.map(g => (g.t[0] + g.t[1]) / 2)];
  window.CHURCH_TOWERS = { spec, prepare };

  function prepare({ THREE: T, exterior, building, mat, data }) {
    if (!exterior) return;
    exterior.updateMatrixWorld(true);
    const K = window.CHURCH_CARVING.create(T);
    const { TR, RY, RX, RZ, SC, place, merge } = K;
    const towers = [];
    exterior.traverse(o => { if (/^Tower (A–C|G–I) \/ 1–2$/.test(o.name)) towers.push(o); });
    if (towers.length !== 2) return;

    // ---- Superseded bundle parts ----
    let crossMaterial = mat.metal;
    const remove = [], upperFronts = [], upperOtherFaces = [], box3 = new T.Box3();
    const oldBalcony = new Set(['Balcony corbel','Balcony cornice moulding','Balcony plinth','Balustrade rail','Baluster base','Baluster belly','Baluster neck','Balustrade corner pedestal','Pedestal cap']);
    const oldCornice = new Set(['Cornice lower band', 'Cornice frieze', 'Cornice cap', 'Schematic corbel']);
    const capNames = /^(Tower cap profile|Schematic cap rib|Cap pedestal|Continuous cap cross support|Cross — apex is source height|Cross transverse arm|Urn (foot|body|shoulder|finial)|Dome drum|Schematic rose-window infill|Schematic rosette (ring|ray))/;
    for (const tower of towers) {
      // The four stage-1 wall groups (front, sides, back); realism.js has already rebuilt the rear one.
      for (const g of tower.children) if (g.children.some(m => m.name === 'Tower stage 1 wall')) remove.push(g);
      // The old upper fronts used fractions of the storey height for arches and roses.
      // Keep actual wall planes/footprints; replace each face assembly and preserve its cornice.
      for (const g of tower.children) {
        const wall = g.children.find(m => /^Tower stage [2-4] wall$/.test(m.name));
        if (!wall) continue;
        const b = new T.Box3().setFromObject(wall);
        let roseMaterial;
        g.traverse(o => { if (o.isMesh && o.name === 'Schematic rose-window infill') roseMaterial = o.material; });
        if (g.position.x < 0) {
          upperFronts.push({ side: Math.sign(tower.position.z), stage: Number(wall.name.match(/stage (\d)/)[1]),
            x: [b.min.x, b.max.x], y: [b.min.y, b.max.y], half: (b.max.z - b.min.z) / 2, roseMaterial });
        } else {
          wall.geometry.computeBoundingBox();
          upperOtherFaces.push({ side: Math.sign(tower.position.z), stage: Number(wall.name.match(/stage (\d)/)[1]),
            kind: g.position.x > 0 ? 'rear' : Math.sign(g.position.z) === Math.sign(tower.position.z) ? 'outer' : 'inner',
            half: wall.geometry.boundingBox.max.x, y: [b.min.y, b.max.y], matrix: g.matrixWorld.clone(), roseMaterial });
        }
        // The face group also owns the continuous top cornice and its corbels.
        // They are not part of the generic window/arch replacement: retain their
        // world transforms and existing light-bearing lip, especially the +29.09 ledge.
        // Old pilaster caps also sit near the top and would cover the new relief.
        const cornice = [];
        g.traverse(o => {
          if (o.isMesh && oldCornice.has(o.name) && box3.setFromObject(o).min.y >= b.max.y - .75) cornice.push(o);
        });
        cornice.forEach(o => tower.attach(o));
        remove.push(g);
      }
      tower.traverse(o => {
        if (!o.isMesh) return;
        if (oldBalcony.has(o.name)) remove.push(o);
        // The bundle's lower accent band is flush with the replacement walls.
        // The traced sill course above it is the visible base trim on every face.
        if (o.name === 'Tower lower band') remove.push(o);
        if (o.name === 'Cross — apex is source height') crossMaterial = o.material;
        box3.setFromObject(o);
        if (o.name === 'Tower continuous cornice' && box3.max.y < 8.6) remove.push(o);
        else if (capNames.test(o.name) && box3.min.y > 29.0) remove.push(o);
        else if (!o.name && box3.min.y > 32.5) remove.push(o); // unnamed parts of the old cross
        else if (o.name === 'Schematic round profile' && box3.min.y > 35.5) remove.push(o); // old cross-end caps (brown, 3 Nov 2026)
      });
    }
    remove.forEach(o => o.removeFromParent());
    const empty = [];
    towers.forEach(t => t.traverse(o => { if (o !== t && o.type === 'Group' && !o.children.length) empty.push(o); }));
    empty.forEach(o => o.removeFromParent());

    // The grey stone plinth under each tower is widened so that the corner piers stand on it
    // all the way down to the courtyard (owner, 25 Oct 2026: there was a gap under the piers
    // where they overhang the old 5.8 × 6.65 m plinth). New extent: X −1.2 to 5.4, |Z| 6.75 to
    // 13.62 (the outer face of the side projection plinth), −2.08 to 0. ENG-043: behind it, under
    // the outer rear pier only (|Z| from 11.6, clear of the veranda floor at −0.32), it runs on to
    // X 5.9.
    // Owner, 1 Nov 2026: its front face is flush with the front piers' plinth (X −0.984), as elevation
    // E01B draws the pier bases running straight down to the −0.48 forecourt, with no ledge in front.
    // Owner, 2 Nov 2026: below ±0 the tower stands on columns, not a solid block. E02 D8DE56–D8DE74
    // and E01B C454F0–C454F9 draw, under each corner pier, a column from the −0.203 band down to
    // −2.08: 0.309 m beyond the pier's corner edge and 0.224 m beyond its other edge, with strip
    // lines 0.305 / 0.22 / 0.22 m wide; a band (0 to −0.13, −0.13 to −0.203) runs over them
    // 0.113 / 0.05 m proud. Nothing is drawn between the columns, so the stone core is set back to
    // the tower wall plane above (depth DERIVED). The core keeps X 5.4 at the rear (veranda) and
    // |Z| 6.75 on the inner side.
    const footing = { x: [-spec.wall, 5.4], z: [6.75, spec.centre + spec.core + spec.wall], y: [-2.08, 0],
      column: { corner: .309, other: .224, strips: [.305, .22, .22], top: -.203 }, band: [[-.203, -.13, .05], [-.13, 0, .113]] };
    spec.footing = footing;
    let footingMaterial = null;
    (building || exterior).traverse(o => {
      if (!o.isMesh || o.name !== 'Tower plinth') return;
      const s = Math.sign(o.getWorldPosition(new T.Vector3()).z) || 1;
      o.geometry.dispose();
      o.geometry = new T.BoxGeometry(footing.x[1] - footing.x[0], footing.y[1] - footing.y[0], footing.z[1] - footing.z[0]);
      const local = o.parent.worldToLocal(new T.Vector3((footing.x[0] + footing.x[1]) / 2, (footing.y[0] + footing.y[1]) / 2, s * (footing.z[0] + footing.z[1]) / 2));
      o.position.copy(local); o.scale.set(1, 1, 1);
      o.userData.status = 'SOURCE GRID / CORE SET BACK BETWEEN THE CAD LOWER COLUMNS (DEPTH DERIVED)';
      footingMaterial = o.material;
    });
    const root = new T.Group();
    root.name = 'Tower bases and tops — CAD file 23 Oct 2026';
    root.userData = { status: DRAWN, source: SOURCE, revision: spec.revision };
    exterior.add(root);
    const bins = new Map();
    const add = (name, material, geometry, matrix = null, status = DRAWN) => {
      const key = name + '\u0000' + material.uuid;
      if (!bins.has(key)) bins.set(key, { name, material, status, parts: [] });
      bins.get(key).parts.push([geometry, matrix]);
    };
    const W = mat.wall, S = mat.trim, D = mat.darkTrim, CAP = mat.cap || mat.wall;
    // Owner, 3 Nov 2026: the towers' carving was lost against the cream and ivory finishes (contrast about
    // 1.03-1.16:1), so it takes the warm sandstone trim, as the old bundle cap's rosettes did: on the top,
    // dome rosettes, lantern roses and beads, crown carving and acanthus; on every
    // stage, pier and arch capital foliage, spandrel sprays, roses, cartouche frame and Greek key. Mouldings,
    // bands, colonnettes, the corner pinnacle crowns (owner, 4 Nov 2026) and the cross keep the trim finish
    // (the cross like the gable crosses). Colour CONCEPT.
    const ACCENT = D || S;
    // False-door timber (owner, 3 Nov 2026): the blind arches carry fixed timber facings in the main
    // doors' wood, with a darker inset for the sunk panels.
    const WOOD = mat.wood || S, WOOD_INSET = (() => { const m = WOOD.clone(); m.color?.multiplyScalar(.78); m.name = 'False-door inset timber'; return m; })();
    // Unlit belfry interior seen between the louvre blades (appearance only, CONCEPT).
    const SHADOW = (() => { const m = WOOD.clone(); m.color?.multiplyScalar(.2); m.name = 'Belfry interior shadow'; return m; })();
    // Belfry openings (owner, 21 Nov 2026): wall depth, blade rake and status labels. See belfry() below.
    const BELFRY = { wall: .28, bladeTilt: 50 * Math.PI / 180,
      course: 'E01B TRACED BASE COURSE LEVELS / TORUS PROFILE AND PROJECTION CONCEPT',
      column: 'OWNER DIRECTION 21 NOV 2026: ROUND ENGAGED COLONNETTE ON THE TRACED SUPPORT (PLAN +10.128 DRAWS A RECTANGULAR STEP) / CONCEPT',
      louvre: 'TRACED CAD APERTURE / TRANSOM, TYMPANUM AND FRAME CONCEPT',
      blade: 'TRACED CAD BLADE FACE HEIGHT AND PITCH / 50° RAKE AND DEPTH CONCEPT' };
    const stats = { piers: 0, blindArches: 0, upperFronts: 0, removedBundleMeshes: remove.length };
    // World boxes of the lower columns under the corner piers, for the plinth stone (site-stone.js).
    const lowerColumns = window.CHURCH_TOWERS.lowerColumns = [];

    // ---- Shared carving (also used by roofline.js) ----
    const { fleur, meanderGeo, towerSpandrel, pinnacleCrown, flutedField, solidOutline, spandrelRelief } = window.CHURCH_EXTERIOR_ORNAMENT.create(T, K);
    let crownGeo = null; // traced crown, built once and shared by both towers
    // Round-ended flutes through a raised field (shared E01B form), clamped to the shaft.
    const fluted = ({ half, f }, [lo, hi], matrix) => {
      const g = flutedField({ half, y: [Math.max(lo, f[0] - .1), Math.min(hi, f[1] + .1)], flutes: f });
      add('Tower pier fluted field', W, g.field, matrix); add('Tower pier fluted field bed', S, g.bed, matrix);
    };
    const leafProfiles = window.CHURCH_TOWER_SPANDREL_PROFILE;
    const towerLeaves = { outer: towerSpandrel(leafProfiles.outer, spec.leafStroke, spec.leafSagitta), inner: towerSpandrel(leafProfiles.inner, spec.leafStroke, spec.leafSagitta) };
    const leafBacks = { outer: spandrelRelief(leafProfiles.outer), inner: spandrelRelief(leafProfiles.inner) };
    // Pier capitals traced from E01B (pierCapital1..4, the inner pier, u from the tower centre). The
    // outer pier is the mirror image (E01B draws it so, within 0.1 mm; stage 4 within 24 mm), and E02
    // draws the same outline on the side faces (front pier as traced, rear pier mirrored, within 0.1 mm).
    const capitalRows = window.CHURCH_DETAIL_PROFILE_TOWERS;
    const capitalGeo = [1, 2, 3, 4].map(n => {
      const g = towerSpandrel(capitalRows['pierCapital' + n], spec.capitalStroke, .003, 3);
      g.computeBoundingBox();
      return g;
    });
    const CAPITAL = 'E01B/E02 CAPITAL OUTLINE FITTED TO MODEL FACE / RELIEF CONCEPT';
    const RETURN = 'DERIVED REPEAT OF E01B/E02 CAPITAL FOR EXPOSED RETURN / RELIEF CONCEPT';
    // Other traced pieces (detail-towers-profile.js), each centred on its drawn origin: roses, window-head
    // tracery, lantern panel rose, ground great-arch and blind-arch capitals (v from their springing).
    const traced = (key, stroke) => towerSpandrel(capitalRows[key], stroke, .003, 3);
    const TG = { rose: traced('rose', .008), roseSmall: traced('roseSmall', .007), head: traced('windowHead', .007), head4: traced('windowHead4', .007),
      lantern: traced('lanternRose', .005), great: traced('greatCapital', .008), blind: traced('blindCapital', .007) };
    const TRACED = 'E01B/E02 TRACED OUTLINE / RELIEF CONCEPT', TRACED_REPEAT = 'DERIVED REPEAT OF E01B/E02 TRACED OUTLINE / RELIEF CONCEPT';
    // Upper great-arch impost as E01B/E02 draw it (C43850..C44C48, C438A0..C438B0, C44263..C44290): a plain
    // pilaster with a necking band, a lower and an upper abacus, no foliage. Levels from the springing;
    // stage 4's necking is lower and its shaft spans all the arch rings. Projections 0.03 / 0.03 / 0.08 m
    // beyond the shaft (drawn); depths DERIVED.
    const impostBands = stage => [[stage === 4 ? [-.295, -.225] : [-.46, -.39], .03, .03], [[-.14, -.07], .03, .03], [[-.07, 0], .08, .05]];
    // Each tower face has its own frame: u along the face, v up, w out of the face.
    // face(s, kind) → function mapping (u, v, w) to a world matrix and box helpers.
    const both = fn => { for (const s of [-1, 1]) fn(s); };

    both(s => {
      const zc = s * spec.centre, C = spec.core, P = spec.pier, E = spec.entablature;
      const Z = t => zc + s * t; // t outward from the tower centre
      const block = (name, material, [x0, x1], [y0, y1], [t0, t1], status) => {
        const z0 = Z(t0), z1 = Z(t1);
        add(name, material, new T.BoxGeometry(x1 - x0, y1 - y0, Math.abs(z1 - z0)), TR((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2), status);
      };
      // Ground cheeks stop at the face of the frieze. Upper cheeks stop at the
      // wall envelopes retained from the original stage assemblies.
      const wallsAtCapital = [{ x: [-spec.wall - .1, 2 * C + spec.wall], half: C + spec.wall + .15 },
        ...spec.stages.map((stage, i) => ({
          x: [C - stage.u / 2 - spec.wall, C + stage.u / 2 + spec.wall],
          half: upperFronts.find(f => f.side === s && f.stage === i + 2).half + spec.wall,
        }))];
      const middle = ([lo, hi]) => (lo + hi) / 2;
      const capitalBand = (n, xs, ts, [lo, hi], front, side) => {
        block('Tower pier capital band', S, xs, [lo, hi], ts);
        const g = capitalGeo[n], { min, max } = g.boundingBox;
        const height = Math.min(max.y - min.y, hi - lo - .036);
        const y = T.MathUtils.clamp((min.y + max.y) / 2, lo + .018 + height / 2, hi - .018 - height / 2);
        const seat = spec.capitalStroke / 2;
        const face = (kind, span, x, z, yaw, hand, basis) => {
          const width = span[1] - span[0];
          if (width < .24) return; // A narrow strip behind a wall junction has no carved panel.
          const margin = Math.min(.05, width * .10);
          add('Tower pier capital foliage · ' + kind, ACCENT, g, place(
            TR(-(min.x + max.x) / 2, -(min.y + max.y) / 2, 0),
            SC(hand * (width - 2 * margin) / (max.x - min.x), height / (max.y - min.y), 1),
            RY(yaw), TR(x, y, z)
          ), basis);
        };
        const [x0, x1] = xs, [t0, t1] = ts, end = front ? -1 : 1;
        const faceX = (kind, span, dir, x, basis) =>
          face(kind, span, x + dir * seat, Z(middle(span)), dir * Math.PI / 2, dir * side * s, basis);
        const faceT = (kind, span, dir, t, basis) =>
          face(kind, span, middle(span), Z(t + dir * seat), dir * s > 0 ? 0 : Math.PI, -end * dir * s, basis);
        faceX(front ? 'front' : 'rear', ts, end, front ? x0 : x1, front ? CAPITAL : RETURN);
        faceT(side > 0 ? 'outer side' : 'inner side', xs, side, side > 0 ? t1 : t0, side > 0 ? CAPITAL : RETURN);
        const wall = wallsAtCapital[n];
        const cheekX = front ? [x0, Math.min(x1, wall.x[0])] : [Math.max(x0, wall.x[1]), x1];
        const cheekT = side > 0 ? [Math.max(t0, wall.half), t1] : [t0, Math.min(t1, -wall.half)];
        faceX('cheek', cheekT, -end, front ? x1 : x0, RETURN);
        faceT('cheek', cheekX, -side, side > 0 ? t0 : t1, RETURN);
      };
      // Faces: front (normal −X, u = t), outer side (normal +s·Z, u = X − 2.45), inner side
      // (normal −s·Z), back (normal +X). Local frame: x = u, y = v, z = out of the face.
      const frames = {
        front: (u, v, w) => place(RY(-Math.PI / 2), TR(-spec.wall - w, v, Z(u))),
        outer: (u, v, w) => place(RY(s > 0 ? 0 : Math.PI), TR(C + u, v, Z(C + spec.wall + w))),
        inner: (u, v, w) => place(RY(s > 0 ? Math.PI : 0), TR(C - u, v, Z(-C - spec.wall - w))),
      };
      // The front frame's local x runs along +Z; for the B tower that is inward, so mirror u.
      const at = (face, u, v, w, ...pre) => place(...pre, SC(face === 'front' ? s : 1, 1, 1)).premultiply(frames[face](u, v, w));
      // Slab shape in a face frame, extruded from w0 to w1 out of the face.
      const slab = (name, material, face, shape, w0, w1, status, segments = 24) => {
        const g = new T.ExtrudeGeometry(shape, { depth: w1 - w0, bevelEnabled: false, curveSegments: segments });
        add(name, material, g, at(face, 0, 0, w0), status);
      };
      const ring = (cx, cy, r0, r1, legs = 0) => {
        const sh = new T.Shape();
        sh.moveTo(cx + r1, cy - legs); sh.lineTo(cx + r1, cy); sh.absarc(cx, cy, r1, 0, Math.PI, false); sh.lineTo(cx - r1, cy - legs);
        sh.lineTo(cx - r0, cy - legs); sh.lineTo(cx - r0, cy); sh.absarc(cx, cy, r0, Math.PI, 0, true); sh.lineTo(cx + r0, cy - legs);
        return sh;
      };
      // Front only. Keep the fine separator bands square so they cast a crisp
      // shadow between the broad rolled orders. No new material or mesh bins.
      const frontOrder = (name, material, centre, spring, radii, i, depth, back) => {
        const radius = radii[i], width = radii[i + 1] - radius;
        const g = width >= .08
          ? window.CHURCH_EXTERIOR_ORNAMENT.archOrder(T, { radius, width, depth })
          : new T.ExtrudeGeometry(ring(0, 0, radius, radii[i + 1]), { depth, bevelEnabled: false, curveSegments: 48 });
        add(name, material, g, place(RY(-Math.PI / 2), TR(back, spring, Z(centre))), DRAWN + ' / ORDER SECTIONS CONCEPT');
      };
      const archHole = (cx, half, y0, spring) => { const p = new T.Path(); p.moveTo(cx - half, y0); p.absarc(cx, spring, half, Math.PI, 0, true); p.lineTo(cx + half, y0); p.lineTo(cx - half, y0); return p; };
      // Owner, 3 Nov 2026: a false door in a blind arch, made to read like the main timber doors (frame,
      // two leaves with three raised and carved panels each, a timber fan in the arched head) while
      // the wall stays closed behind it: fixed facing, no opening, no movement. Sizes DERIVED from the
      // drawn arch; joinery CONCEPT.
      const falseDoor = (face, cu, half, y0, spring, w, status = 'FALSE DOOR · FIXED TIMBER FACING / CONCEPT') => {
        const box = (name, m, [u0, u1], [v0, v1], [w0, w1]) => add(name, m, new T.BoxGeometry(u1 - u0, v1 - v0, w1 - w0), at(face, (u0 + u1) / 2, (v0 + v1) / 2, (w0 + w1) / 2), status);
        const top = spring - .07, fr = .07;
        box('Tower false door board', WOOD_INSET, [cu - half, cu + half], [y0, spring], [w, w + .03]);
        for (const e of [-1, 1]) box('Tower false door frame', WOOD, [cu + e * half - (e > 0 ? fr : 0), cu + e * half + (e < 0 ? fr : 0)], [y0, spring], [w, w + .07]);
        box('Tower false door transom', WOOD, [cu - half, cu + half], [top, spring], [w, w + .07]);
        box('Tower false door meeting stiles', WOOD, [cu - .035, cu + .035], [y0, top], [w, w + .065]);
        const lw = half - fr - .035, H = top - y0;
        for (const e of [-1, 1]) {
          const lc = cu + e * (.035 + lw / 2);
          box('Tower false door leaf', WOOD, [lc - lw / 2, lc + lw / 2], [y0, top], [w + .03, w + .05]);
          for (let row = 0; row < 3; row++) {
            const y = y0 + H * (.18 + row * .31), pw = lw * .74, ph = H * .255;
            box('Tower false door sunk panel', WOOD_INSET, [lc - pw / 2, lc + pw / 2], [y - ph / 2, y + ph / 2], [w + .05, w + .055]);
            for (const sg of [-1, 1]) {
              box('Tower false door panel frame', WOOD, [lc - pw / 2 - .02, lc + pw / 2 + .02], [y + sg * ph / 2 - .02, y + sg * ph / 2 + .02], [w + .05, w + .072]);
              box('Tower false door panel frame', WOOD, [lc + sg * pw / 2 - .02, lc + sg * pw / 2 + .02], [y - ph / 2, y + ph / 2], [w + .05, w + .072]);
            }
            add('Tower false door rosette', WOOD, new T.TorusGeometry(Math.min(lw * .2, ph * .27), .02, 6, 20), at(face, lc, y, w + .075), status);
          }
        }
        // Arched head: a timber fan with seven ribs and a hub, like the main doors' fanlight in wood.
        const head = new T.Shape(); head.moveTo(cu - half, spring); head.lineTo(cu + half, spring); head.absarc(cu, spring, half, 0, Math.PI, false);
        add('Tower false door fan', WOOD_INSET, new T.ExtrudeGeometry(head, { depth: .03, bevelEnabled: false, curveSegments: 24 }), at(face, 0, 0, w), status);
        for (let i = 0; i < 7; i++) {
          const a = Math.PI * (i + 1) / 8, len = half - .12;
          add('Tower false door fan rib', WOOD, new T.BoxGeometry(len, .035, .03), at(face, cu + Math.cos(a) * (.09 + len / 2), spring + Math.sin(a) * (.09 + len / 2), w + .045, K.RZ(a)), status);
        }
        add('Tower false door fan hub', WOOD, new T.CylinderGeometry(.09, .09, .04, 20), at(face, cu, spring, w + .05, K.RX(Math.PI / 2)), status);
        add('Tower false door fan ring', WOOD, new T.TorusGeometry(half - .03, .025, 6, 32, Math.PI), at(face, cu, spring, w + .05), status);
        stats.falseDoors = (stats.falseDoors || 0) + 1;
      };
      const rect = (u0, u1, v0, v1) => { const sh = new T.Shape(); sh.moveTo(u0, v0); sh.lineTo(u1, v0); sh.lineTo(u1, v1); sh.lineTo(u0, v1); sh.lineTo(u0, v0); return sh; };

      // ---- Stage-1 walls: closed front and outer side, a door in the inner side ----
      block('Tower base wall · closed front (owner 25 Oct 2026)', W, [-spec.wall, spec.wall], [0, spec.top], [-C - spec.wall, C + spec.wall]);
      {
        const SB = spec.sideBase, side = rect(-C - spec.wall, C + spec.wall, 0, spec.top);
        side.holes.push(archHole(SB.centreX - C, SB.window.half, SB.window.sill, SB.window.spring));
        slab('Tower base wall · outer side', W, 'outer', side, -2 * spec.wall, 0);
      }
      {
        const [d0, d1] = spec.door.x, wall = rect(-spec.wall, 2 * C + spec.wall, 0, spec.top);
        const hole = new T.Path(); hole.moveTo(d0, 0); hole.lineTo(d0, spec.door.h); hole.lineTo(d1, spec.door.h); hole.lineTo(d1, 0); hole.lineTo(d0, 0);
        wall.holes.push(hole);
        // Shape x along world X; extruded across the wall thickness on the inner side.
        const g = new T.ExtrudeGeometry(wall, { depth: 2 * spec.wall, bevelEnabled: false });
        add('Tower base wall · inner side with door to the nave', W, g, place(TR(0, 0, -spec.wall), SC(1, 1, s), TR(0, 0, Z(-C))));
        block('Tower room door leaf · timber, closed', mat.wood || D, [d0 + .02, d1 - .02], [0, spec.door.h - .02], [-C - .02, -C + .03]);
      }
      // Owner, 2 Nov 2026: close the open slot between the central facade's side bay (it ends at
      // |Z| 7.128, E01B) and this tower's inner wall (7.563), in front of the stage-2 rear pier
      // (X 4.405), from the +9.741 plinth top to +15.84. Infill DERIVED; its face stays 63 mm behind the
      // bay face (X 4.017) so it clears the tower's inner window surround (X <= 4.07).
      block('Tower inner infill beside the central facade', W, [4.08, 4.42], [9.741, 15.84], [-(spec.centre - 7.128), -(spec.centre - 7.57)]);
      // ---- Corner piers: pedestal, fluted shaft, foliate capital band, cornice ----
      const piers = [[P.front, 1], [P.front, -1], [P.back, 1], [P.backInner, -1]];
      // ---- Lower columns under the corner piers, −2.08 to −0.203, and the band over them ----
      {
        const FC = footing.column, y = [footing.y[0], FC.top], inset = .04, LOW = 'TRACED CAD ELEVATION E02/E01B / DEPTH AND RELIEF DERIVED';
        const columns = piers.map(([[x0, x1], side]) => {
          const [t0, t1] = side > 0 ? P.t : [-P.t[1], -P.t[0]], front = x0 < 0;
          return { side, front, x: front ? [x0 - FC.corner, x1 + FC.other] : [x0 - FC.other, x1 + FC.corner],
            t: side > 0 ? [t0 - FC.other, t1 + FC.corner] : [t0 - FC.corner, t1 + FC.other] };
        });
        for (const c of columns) {
          // Exposed faces carry the drawn strips: corner 0.305 flush, then 0.22, field, far 0.22.
          const faces = [];
          if (c.front) faces.push({ axis: 'x', end: 0, out: -1 });
          if (!c.front && c.side > 0) faces.push({ axis: 'x', end: 1, out: 1 });
          if (c.side > 0) faces.push({ axis: 't', end: 1, out: 1 });
          const body = { x: [...c.x], t: [...c.t] };
          for (const f of faces) body[f.axis][f.end] -= f.out * inset;
          block('Tower lower column · under the corner pier', W, body.x, y, body.t, LOW);
          lowerColumns.push({ x: [...c.x], y: [...y], z: [Z(c.t[0]), Z(c.t[1])].sort((p, q) => p - q) });
          for (const f of faces) {
            const u = f.axis === 'x' ? 't' : 'x', [u0, u1] = c[u], plane = c[f.axis][f.end];
            const cornerAtStart = u === 't' ? c.side < 0 : c.front, L = u1 - u0;
            const [a, b, d] = FC.strips;
            for (const [s0, s1, relief] of [[0, a, 0], [a, a + b, .015], [L - d, L, .015]]) {
              const span = cornerAtStart ? [u0 + s0, u0 + s1] : [u1 - s1, u1 - s0];
              const depth = [plane - f.out * inset, plane - f.out * relief].sort((p, q) => p - q);
              const r = { [f.axis]: depth, [u]: span };
              block('Tower lower column strip', W, r.x, y, r.t, LOW);
            }
          }
        }
        // Band course: round the front, outer side and inner side, and breaking out over the
        // outer rear column; the rear face elsewhere stays at X 5.4.
        const outerRear = columns.find(c => !c.front && c.side > 0);
        for (const [y0, y1, p] of footing.band) {
          block('Tower lower band course', S, [columns[0].x[0] - p, footing.x[1]], [y0, y1], [columns[1].t[0], columns[0].t[1] + p], LOW);
          block('Tower lower band course', S, [footing.x[1], outerRear.x[1] + p], [y0, y1], [outerRear.t[0] - p, outerRear.t[1] + p], LOW);
        }
      }
      for (const [[x0, x1], side] of piers) {
        const [t0, t1] = side > 0 ? P.t : [-P.t[1], -P.t[0]];
        const grow = (a, d) => [a[0] - d, a[1] + d];
        for (const [y0, y1, d, m, name] of P.bands) block(name, m === 'W' ? W : S, grow([x0, x1], d), [y0, y1], grow([t0, t1], d));
        block('Tower corner pier shaft', W, [x0, x1], [P.pedestal, P.shaft], [t0, t1]);
        // Pilaster strips with three flutes on each exposed face.
        const front = x0 < 0, outer = side > 0, FL = spec.flutes.ground;
        if (front) for (const tm of [side * FL.t]) {
          block('Tower pier pilaster', W, [x0 - .06, x0], [P.pedestal + .02, P.shaft], [tm - .3, tm + .3]);
          fluted(FL, [P.pedestal + .02, P.shaft], place(RY(-Math.PI / 2), TR(x0 - .06, 0, Z(tm))));
        }
        if (outer || !front) {
          // The truncated inner rear pier (nave side) keeps its centred field.
          const truncated = !outer && !front, xm = truncated ? (x0 + x1) / 2 : FL.x[front ? 0 : 1], tf = outer ? t1 : t0, dir = outer ? 1 : -1;
          block('Tower pier pilaster', W, [xm - .3, xm + .3], [P.pedestal + .02, P.shaft], [tf, tf + dir * .06].sort((a, b) => a - b));
          fluted(FL, [P.pedestal + .02, P.shaft], place(RY(dir * s > 0 ? 0 : Math.PI), TR(xm, 0, Z(tf + dir * .06))));
        }
        capitalBand(0, grow([x0, x1], .04), grow([t0, t1], .04), [P.shaft, P.capital], front, side);
        stats.piers++;
      }
      // ---- Entablature round the base: architrave, dentils, Greek-key frieze, cornice ----
      // As drawn, it breaks forward over the piers; between them it stands on the wall.
      const wallFace = -spec.wall;
      const entab = (name, mat_, xs, ys, ts) => block(name, mat_, xs, ys, ts);
      // Front, between the piers.
      entab('Tower base architrave', S, [wallFace - .18, wallFace], E.architrave, [-P.t[0], P.t[0]]);
      for (let t = -P.t[0] + .06; t <= P.t[0] - .05; t += .12) entab('Tower base dentil', S, [wallFace - .16, wallFace], E.dentils, [t, t + .06]);
      entab('Tower base frieze', W, [wallFace - .1, wallFace], [E.dentils[1], E.cornice[0]], [-P.t[0], P.t[0]]);
      add('Tower base Greek-key frieze', ACCENT, meanderGeo(2 * P.t[0], E.frieze[1] - E.frieze[0]), place(SC(s, 1, 1), RY(-Math.PI / 2), TR(wallFace - .1, E.frieze[0], Z(-P.t[0]))), CARVED);
      // Cornice over everything, stepping out; its top is the +8.39 ledge the tower floods stand on.
      // Between the piers the cornice keeps the old 0.30 m lip, where the tower floods stand;
      // over the piers it breaks forward with them, as drawn.
      const core = { x: [-spec.wall, 2 * C + spec.wall], t: [-C - spec.wall, C + spec.wall] };
      for (const [dy, out, m] of [[[E.cornice[0], 7.98], .1, S], [[7.98, 8.2], .2, W], [[8.2, spec.top], .24, S]]) { // top lip at the old cornice cap, 0.38 m from the wall centre
        block('Tower base cornice', m, [core.x[0] - out, core.x[1] + out], dy, [core.t[0] - out, core.t[1] + out]);
        for (const [[x0, x1], side] of piers) {
          const [t0, t1] = side > 0 ? P.t : [-P.t[1], -P.t[0]];
          block('Tower base cornice', m, [x0 - out, x1 + out], dy, [t0 - out, t1 + out]);
        }
      }
      // Side faces between piers: architrave, frieze and dentils on the outer side.
      entab('Tower base architrave', S, [P.front[1], P.back[0]], E.architrave, [C + spec.wall, C + spec.wall + .18]);
      for (let x = P.front[1] + .06; x <= P.back[0] - .05; x += .12) entab('Tower base dentil', S, [x, x + .06], E.dentils, [C + spec.wall, C + spec.wall + .16]);
      add('Tower base Greek-key frieze', ACCENT, meanderGeo(P.back[0] - P.front[1], E.frieze[1] - E.frieze[0]), place(RY(s > 0 ? 0 : Math.PI), TR(s > 0 ? P.front[1] : P.back[0], E.frieze[0], Z(C + spec.wall + .1))), CARVED);

      // ---- Floor at +8.39 in each tower room; the stair in the B-side tower ----
      {
        const r0 = [spec.wall, 2 * C - spec.wall], q0 = [-C + spec.wall, C - spec.wall], ST = spec.stair, wd = ST.width;
        const floorAt = (xs, ts) => block('Tower room floor +8.39 · concept', W, xs, [spec.top - .2, spec.top - .02], ts, 'CONCEPT · ENGINEERING HOLD');
        if (s !== ST.side) floorAt(r0, q0);
        else {
          floorAt(r0, [q0[0], q0[0] + wd]); floorAt(r0, [q0[1] - wd, q0[1]]);
          floorAt([r0[0], r0[0] + wd], [q0[0] + wd, q0[1] - wd]); floorAt([r0[1] - wd, r0[1]], [q0[0] + wd, q0[1] - wd]);
          // Round the walls: front wall (inner → outer), outer wall (front → back), back wall
          // (outer → inner), inner wall (back → front), arriving over the start.
          const rise = (spec.top - .02) / ST.risers, len = r0[1] - r0[0] - 2 * wd;
          let k = 0;
          const tread = (xs, ts, y) => block('Tower stair tread · concept', S, xs, [y - .05, y], ts, 'CONCEPT · ENGINEERING HOLD');
          // Flight f, tread i of m: its extent along the wall it climbs.
          const flights = [
            (i, g) => [[r0[0], r0[0] + wd], [q0[0] + wd + i * g, q0[0] + wd + (i + 1) * g]],
            (i, g) => [[r0[0] + wd + i * g, r0[0] + wd + (i + 1) * g], [q0[1] - wd, q0[1]]],
            (i, g) => [[r0[1] - wd, r0[1]], [q0[1] - wd - (i + 1) * g, q0[1] - wd - i * g]],
            (i, g) => [[r0[1] - wd - (i + 1) * g, r0[1] - wd - i * g], [q0[0], q0[0] + wd]],
          ];
          const landings = [[[r0[0], r0[0] + wd], [q0[1] - wd, q0[1]]], [[r0[1] - wd, r0[1]], [q0[1] - wd, q0[1]]], [[r0[1] - wd, r0[1]], [q0[0], q0[0] + wd]]];
          const per = (ST.risers - 4) / 4;
          for (let f = 0; f < 4; f++) {
            const m = Math.round(per * (f + 1)) - Math.round(per * f);
            for (let i = 0; i < m; i++) { k++; const [xs, ts] = flights[f](i, len / m); tread(xs, ts, k * rise); }
            if (f < 3) { k++; const [xs, ts] = landings[f]; block('Tower stair landing · concept', S, xs, [k * rise - .12, k * rise], ts, 'CONCEPT · ENGINEERING HOLD'); }
          }
          // Handrail along the open well.
          const well = [[r0[0] + wd, q0[0] + wd], [r0[0] + wd, q0[1] - wd], [r0[1] - wd, q0[1] - wd], [r0[1] - wd, q0[0] + wd]];
          for (let f = 0; f < 4; f++) {
            const [a, b] = [well[f], well[(f + 1) % 4]], y0 = (f * (per + 1) + 1) * rise + .95, y1 = ((f + 1) * (per + 1)) * rise + .9;
            add('Tower stair handrail · concept', S, K.stem([[a[0], y0, Z(a[1])], [b[0], Math.min(y1, spec.top + .95), Z(b[1])]], .03, .03, 2, 6));
          }
          stats.stairRisers = k + 1;
        }
      }

      // ---- Belfry openings and great-arch supports, shared by every upper face ----
      // Owner, 21 Nov 2026: the great arch should stand on round columns that come down to a base,
      // and the louvres should not look flat, with no arched head floating in front of them.
      // E01B draws a 0.20 m base course under each upper sill (+8.85–9.05, +16.30–16.50,
      // +23.60–23.80) with torus returns at the stepped supports (C4 sill band, stage 2 torus at
      // the great-arch support). The plan at +10.128 draws those supports as rectangular steps; the
      // round engaged colonnettes are an owner-directed departure. Profiles, louvre angle and
      // depths are CONCEPT. Lengths along a face (u) and levels (v) are the traced ones.
      // api.box(name, m, [u0, u1], [v0, v1], [d0, d1], status) and api.slab(name, m, shape, [d0, d1], status)
      // take d out of the wall face (0) toward the street, −BELFRY.wall at its back;
      // api.put(name, m, geometry, u, v, d, status, mirror) places a part built facing +Z.
      const belfry = (api, U, cg, centres, half, headStatus) => {
        const WI = U.windows, r = WI.rings[0], B = BELFRY;
        api.box('stage base course', S, [-half, half], [U.sill - .2, U.sill - .008], [-.02, .05], B.course);
        api.put('stage base course torus', S, new T.CylinderGeometry(.065, .065, 2 * half, 20).rotateZ(Math.PI / 2), 0, U.sill - .1, .05, B.course);
        for (const e of [-1, 1]) {
          const outer = U.stage === 4 ? U.great.rings[U.great.rings.length - 1] : U.great.rings[1];
          const [a, b] = [cg + e * U.great.rings[0], cg + e * outer].sort((m, n) => m - n), uc = (a + b) / 2;
          const rad = Math.min(.095, (b - a) / 2 + .03), dc = .05, front = dc + rad, foot = U.sill + .07;
          api.box('great arch pilaster', S, [a, b], [U.sill, U.great.y], [-.01, .05]);
          api.box('great arch colonnette plinth', S, [uc - rad * 1.35, uc + rad * 1.35], [U.sill - .008, foot], [dc - rad * 1.35, dc + rad * 1.35], B.column);
          api.put('great arch colonnette base', S, new T.TorusGeometry(rad * 1.1, rad * .3, 8, 24).rotateX(Math.PI / 2), uc, foot + rad * .3, dc, B.column);
          api.put('great arch colonnette', S, new T.CylinderGeometry(rad * .96, rad, U.great.y - foot, 24), uc, (foot + U.great.y) / 2, dc, B.column);
          for (const [[b0, b1], out, depth] of impostBands(U.stage))
            api.box('great arch impost band', S, [a - out, b + out], [U.great.y + b0, U.great.y + b1], [-.01, front + depth]);
        }
        for (const u of centres) {
          for (const e of [-1, 1]) {
            const [a, b] = [u + e * r, u + e * WI.rings[2]].sort((m, n) => m - n);
            api.box('paired louvre jamb', S, [a, b], [U.sill, WI.spring], [-.01, .11]);
            // E01B: a band and a capital under each window archivolt (stage 2: +11.42–11.50, +11.75–11.87).
            api.box('paired louvre jamb capital', S, [a - .025, b + .025], [WI.spring - .12, WI.spring], [-.01, .14], DRAWN);
            api.box('paired louvre jamb band', S, [a - .012, b + .012], [WI.spring - .45, WI.spring - .38], [-.01, .125], DRAWN);
          }
          const leaf = new T.Shape(); leaf.moveTo(u - r, U.sill); leaf.lineTo(u + r, U.sill);
          leaf.lineTo(u + r, WI.spring); leaf.absarc(u, WI.spring, r, 0, Math.PI, false); leaf.lineTo(u - r, U.sill); leaf.closePath();
          // Dark belfry interior at the back of the reveal, seen between the blades.
          api.slab('paired louvre backing', SHADOW, leaf, [-B.wall, -B.wall + .02], 'TRACED CAD APERTURE / BELFRY INTERIOR BEHIND OPEN LOUVRES · CONCEPT');
          // Arched head: a timber tympanum on a transom at the springing; the traced tracery is set on it.
          const head = new T.Shape(); head.moveTo(u + r, WI.spring); head.absarc(u, WI.spring, r, 0, Math.PI, false); head.lineTo(u + r, WI.spring);
          api.slab('paired louvre tympanum', WOOD_INSET, head, [-.20, -.175], B.louvre);
          api.put('paired louvre head tracery · traced', S, U.stage === 4 ? TG.head4 : TG.head, u, WI.spring, -.168, headStatus, true);
          const transom = WI.spring - .08;
          api.box('paired louvre transom', WOOD, [u - r, u + r], [transom, WI.spring], [-.23, -.10], B.louvre);
          for (const e of [-1, 1])
            api.box('paired louvre timber frame', WOOD, [u + e * r, u + e * (r - .05)].sort((m, n) => m - n), [U.sill, transom], [-.25, -.09], B.louvre);
          // Raked blades, front edge down: each shows the traced blade-face height and sheds rain.
          const clear = 2 * (r - .05), tilt = B.bladeTilt, width = U.slats.height / Math.sin(tilt);
          for (let y = U.slats.first; y + U.slats.height <= transom + .001; y += U.slats.pitch)
            api.put('paired louvre blade', WOOD, new T.BoxGeometry(clear, .018, width).rotateX(tilt), u, y + U.slats.height / 2, -.17, U.slats.status ? U.slats.status + ' / RAKE CONCEPT' : B.blade);
          api.box('paired louvre sill', S, [u - WI.rings[2], u + WI.rings[2]], [U.sill - .05, U.sill], [-B.wall, .12]);
        }
      };

      // ---- Upper front elevations: native E01B arcs, window sills and rose circles ----
      for (const U of spec.upperFront) {
        const F = upperFronts.find(f => f.side === s && f.stage === U.stage);
        if (!F) continue;
        const label = `Tower ${s > 0 ? 'H' : 'B'} stage ${U.stage} · `, xf = F.x[0], xb = F.x[1];
        const cg = U.centre - spec.centre, WI = U.windows;
        const uslab = (name, material, shape, front, back, status = DRAWN) => {
          const geometry = new T.ExtrudeGeometry(shape, { depth: back - front, bevelEnabled: false, curveSegments: 48 });
          add(label + name, material, geometry, place(SC(s, 1, 1), RY(-Math.PI / 2), TR(back, 0, zc)), status);
        };
        const face = rect(-F.half, F.half, F.y[0], F.y[1]);
        for (const centre of WI.centres) face.holes.push(archHole(centre - spec.centre, WI.rings[0], U.sill, WI.spring));
        uslab('wall with paired louvre apertures', W, face, xf, xb);
        // All radial boundaries are source arcs; only relief depths are illustrative.
        for (let i = 0; i < U.great.rings.length - 1; i++)
          frontOrder(label + 'great arch ring', i % 2 ? W : S, cg, U.great.y, U.great.rings, i, .11 + .045 * i, xf + .01);
        const centres = WI.centres.map(c => c - spec.centre);
        for (const u of centres)
          for (let i = 0; i < WI.rings.length - 1; i++)
            frontOrder(label + 'paired louvre archivolt', S, u, WI.spring, WI.rings, i, .14 + .045 * i, xf + .01);
        // The louvres sit at the back of the wall so the opening reads as a deep reveal (20 Nov 2026).
        belfry({
          box: (name, m, us, vs, [d0, d1], status) => block(label + name, m, [xf - d1, xf - d0], vs, us, status),
          slab: (name, m, shape, [d0, d1], status) => uslab(name, m, shape, xf - d1, xf - d0, status),
          put: (name, m, g, u, v, d, status, mirror) => add(label + name, m, g, place(...(mirror ? [SC(s, 1, 1)] : []), RY(-Math.PI / 2), TR(xf - d, v, Z(u))), status),
        }, U, cg, centres, F.half, U.stage === 2 ? TRACED_REPEAT : TRACED);
        const RO = U.rose, major = (RO.rings[0] + RO.rings[1]) / 2, minor = (RO.rings[1] - RO.rings[0]) / 2;
        const roseMatrix = place(RY(-Math.PI / 2), TR(xf - .055, RO.y, Z(cg)));
        add(label + 'rose ring', ACCENT, new T.TorusGeometry(major, minor, 10, 64), roseMatrix);
        add(label + 'rose-window infill', F.roseMaterial || mat.glass, new T.CircleGeometry(RO.inner, 64), place(RY(-Math.PI / 2), TR(xf - .012, RO.y, Z(cg))), 'TRACED CAD CIRCLE / EXISTING CHOSEN COLOURED FINISH; GLAZING AND OPENING UNCONFIRMED');
        add(label + 'rose tracery · traced', ACCENT, U.stage === 4 ? TG.roseSmall : TG.rose, place(RY(-Math.PI / 2), TR(xf - .025, RO.y, Z(cg))), U.stage === 3 || U.stage === 4 ? TRACED : TRACED_REPEAT);
        stats.upperFronts++;
      }

      // ---- Remaining upper faces: native E02 sides, coordinated repeated rear/inner profiles ----
      for (const F of upperOtherFaces.filter(f => f.side === s)) {
        const U = spec.upperFront.find(u => u.stage === F.stage), WI = U.windows;
        const SP = spec.upperSide.find(u => u.stage === F.stage);
        const cg = F.kind === 'rear' ? U.centre - spec.centre : SP.centreX - C;
        const centres = F.kind === 'rear' ? WI.centres.map(c => cg + c - U.centre) : SP.windowCentresX.map(c => c - C);
        const roseU = F.kind === 'rear' ? cg : SP.roseX - C;
        const status = F.kind === 'outer' ? DRAWN : 'DERIVED REPEATED E01B/E02 PROFILE / REAR-AND-INNER ELEVATION CONFIRMATION PENDING';
        const label = `Tower ${s > 0 ? 'H' : 'B'} stage ${U.stage} ${F.kind} · `;
        const horizontalSign = F.kind === 'rear' ? 1 : F.kind === 'outer' ? s : -s;
        const fm = (u, v, w) => F.matrix.clone().multiply(SC(horizontalSign,1,1)).multiply(TR(u, v, w));
        const fb = (name, material, xs, ys, ws, state = status) => add(label + name, material,
          new T.BoxGeometry(xs[1]-xs[0], ys[1]-ys[0], ws[1]-ws[0]),
          fm((xs[0]+xs[1])/2, (ys[0]+ys[1])/2, (ws[0]+ws[1])/2), state);
        const fs = (name, material, shape, w0, w1, state = status) => add(label + name, material,
          new T.ExtrudeGeometry(shape, { depth: w1-w0, bevelEnabled: false, curveSegments: 48 }), fm(0,0,w0), state);
        const face = rect(-F.half, F.half, F.y[0], F.y[1]);
        centres.forEach(c => face.holes.push(archHole(c, WI.rings[0], U.sill, WI.spring)));
        fs('wall with paired louvre apertures', W, face, -.14, .14);
        for (let i=0; i<U.great.rings.length-1; i++)
          fs('great arch ring', i%2 ? W:S, ring(cg,U.great.y,U.great.rings[i],U.great.rings[i+1]), .13,.24+.012*i);
        for (const u of centres)
          for(let i=0;i<WI.rings.length-1;i++) fs('paired louvre archivolt',S,ring(u,WI.spring,WI.rings[i],WI.rings[i+1]),.13,.27+.025*i);
        // Wall face at w 0.14; d is measured from it.
        belfry({
          box: (name, m, us, vs, [d0, d1], state) => fb(name, m, us, vs, [.14 + d0, .14 + d1], state),
          slab: (name, m, shape, [d0, d1], state) => fs(name, m, shape, .14 + d0, .14 + d1, state),
          put: (name, m, g, u, v, d, state = status) => add(label + name, m, g, fm(u, v, .14 + d), state),
        }, U, cg, centres, F.half, F.kind === 'outer' ? TRACED_REPEAT : status + ' / TRACED E01B HEAD REPEATED');
        const RO=U.rose,rm=fm(roseU,RO.y,.195);
        add(label+'rose ring',ACCENT,new T.TorusGeometry((RO.rings[0]+RO.rings[1])/2,(RO.rings[1]-RO.rings[0])/2,10,64),rm,status);
        add(label+'rose-window infill',F.roseMaterial||mat.glass,new T.CircleGeometry(RO.inner,64),fm(roseU,RO.y,.152),status+' / EXISTING COLOURED FINISH; GLAZING AND OPENING UNCONFIRMED');
        add(label+'rose tracery · traced',ACCENT,U.stage===4?TG.roseSmall:TG.rose,fm(roseU,RO.y,.165),F.kind==='outer'?TRACED_REPEAT:status+' / TRACED E01B ROSE REPEATED');
        stats.upperOtherFaces=(stats.upperOtherFaces||0)+1;
      }

      // ---- Corner piers of the upper stages ----
      for (const g of spec.stages) {
        const [y0, y1] = g.y, front = g.front, back = g.back;
        for (const [xs, side] of [[front, 1], [front, -1], [back, 1], [back, -1]]) {
          // The inner rear pier of stage 2 laps 25 mm into the side bay of the central facade,
          // which ends at |Z| 7.128 where the CAD pier begins (facade.csv D01); hidden in the bay.
          const lap = side < 0 && xs === back ? g.seam || 0 : 0;
          const ts = side > 0 ? g.t : [-g.t[1] - lap, -g.t[0]], grow = (a, d) => [a[0] - d, a[1] + d];
          block('Tower stage pier pedestal', S, grow(xs, .1), [y0, y0 + .6], grow(ts, .08));
          block('Tower stage pier shaft', W, xs, [y0 + .6, g.cap[0]], ts);
          const n = spec.stages.indexOf(g) + 1, FL = spec.flutes.stages[n - 1], isFront = xs === front, outer = side > 0;
          if (isFront) {
            fluted(FL, [y0 + .6, g.cap[0]], place(RY(-Math.PI / 2), TR(xs[0], 0, Z(side * FL.t))));
          }
          if (outer) {
            const xm = FL.x[isFront ? 0 : 1], tf = ts[1];
            fluted(FL, [y0 + .6, g.cap[0]], place(RY(s > 0 ? 0 : Math.PI), TR(xm, 0, Z(tf))));
          }
          capitalBand(n, grow(xs, .03), grow(ts, .03), g.cap, isFront, side);
          for (const [dy, out, m] of [[[g.cap[1], g.cap[1] + .12], .06, S], [[g.cap[1] + .12, y1 - .16], .12, W], [[y1 - .16, y1], .2, S]]) block('Tower stage pier cornice', m, grow(xs, out), dy, grow(ts, out));
          stats.piers++;
        }
      }

      // ---- Front composition: archivolt on impost pilasters, blind arch on colonnettes ----
      const A = spec.arch, B = spec.blind;
      for (const e of [-1, 1]) {
        const [i0, i1] = e > 0 ? A.impost : [-A.impost[1], -A.impost[0]];
        block('Tower front impost pilaster', W, [wallFace - .16, wallFace], [.3, A.spring - .5], [i0, i1]);
        // E01B draws the inner order of the great arch (r 1.385–1.555) down to the base as well.
        const [o0, o1] = e > 0 ? [A.r[0], A.impost[0]] : [-A.impost[0], -A.r[0]];
        block('Tower front impost inner order', W, [wallFace - .10, wallFace], [.3, A.spring - .5], [o0, o1]);
        block('Tower front impost base', S, [wallFace - .22, wallFace], [0, .3], [Math.min(i0, o0) - .04, Math.max(i1, o1) + .04]);
        // Capital block over all three orders, t 1.293–1.955 as drawn (abacus to E01B Z 8.860).
        const [c0, c1] = e > 0 ? [A.capital, A.impost[1] + .03] : [-A.impost[1] - .03, -A.capital];
        block('Tower front impost capital', S, [wallFace - .2, wallFace], [A.spring - .5, A.spring], [c0, c1]);
        add('Tower front impost capital foliage · traced E01B', ACCENT, TG.great, place(SC(-e * s, 1, 1), RY(-Math.PI / 2), TR(wallFace - .2 - .008, A.spring, zc)), e < 0 ? TRACED : TRACED_REPEAT);
        // Colonnettes of the blind arch.
        const tcol = e * B.colonnette;
        add('Tower blind-arch colonnette', S, new T.CylinderGeometry(.085, .095, B.spring - .65, 14), TR(wallFace - .14, .3 + (B.spring - .65) / 2, Z(tcol)));
        block('Tower blind-arch colonnette base', S, [wallFace - .26, wallFace], [0, .3], [tcol - .14, tcol + .14]);
        block('Tower blind-arch colonnette capital', S, [wallFace - .27, wallFace], [B.spring - .35, B.spring], [tcol - .16, tcol + .16]);
        add('Tower blind-arch capital foliage · traced E01B', ACCENT, TG.blind, place(SC(-e * s, 1, 1), RY(-Math.PI / 2), TR(wallFace - .27 - .007, B.spring, zc)), e < 0 ? TRACED : TRACED_REPEAT);
        // E01B H-front outlines: independently drawn inner/outer corners. B repeats
        // the H profiles (DERIVED); stroke thickness and relief remain conceptual.
        add('Tower front spandrel spray', ACCENT, towerLeaves[e > 0 ? 'outer' : 'inner'],
          place(SC(e * s, 1, 1), RY(-Math.PI / 2), TR(wallFace - .025, 0, zc)),
          'E01B H FRONT TRACED / B REPEATED DERIVED / RELIEF CONCEPT');
        const relief=leafBacks[e>0?'outer':'inner'];
        if(relief)add('Tower carved leaf backs · E01B',ACCENT,relief,
          place(SC(e*s,1,1),RY(-Math.PI/2),TR(wallFace-.025,0,zc)),CARVED);
      }
      // Archivolt: three rings, the outer one proud.
      for (let i = 0; i < A.rings.length - 1; i++) frontOrder(i ? 'Tower front archivolt' : 'Tower front archivolt inner ring', i % 2 ? W : S, 0, A.spring, A.rings, i, .1 + i * .01, -spec.wall);
      // Blind arch: its archivolt, then a recessed panel (the wall stays closed behind it).
      for (let i = 0; i < B.rings.length - 1; i++) frontOrder('Tower blind-arch archivolt', S, 0, B.spring, B.rings, i, .1 + i * .04, -spec.wall);
      {
        const sh = new T.Shape(); sh.moveTo(-B.r[0], .3); sh.lineTo(B.r[0], .3); sh.lineTo(B.r[0], B.spring); sh.absarc(0, B.spring, B.r[0], 0, Math.PI, false); sh.lineTo(-B.r[0], .3);
        slab('Tower blind-arch recessed panel', D, 'front', sh, 0, .015, DRAWN, 24);
        falseDoor('front', 0, B.r[0], .3, B.spring, .015);
        stats.blindArches++;
      }
      // Cartouche in the tympanum between the two arches, and the moulded sill of the big arch.
      for (const flat of spec.cartouche) {
        const pts = []; for (let i = 0; i < flat.length; i += 2) pts.push([wallFace - .03, flat[i + 1], Z(flat[i])]);
        add('Tower front cartouche frame', ACCENT, K.stem(pts, .022, .022, Math.max(4, pts.length * 2), 6), null, CARVED);
      }
      block('Tower front arch sill band', S, [wallFace - .12, wallFace], [A.spring - .08, A.spring], [-A.r[0], A.r[0]]);
      // ---- Outer ground face: E02 has its own great arch and higher blind arch ----
      {
        const SB = spec.sideBase, u = SB.centreX - C;
        for (let i = 0; i < SB.greatRings.length - 1; i++)
          slab('Tower side great archivolt · E02', i % 2 ? W : S, 'outer', ring(u, SB.greatSpring, SB.greatRings[i], SB.greatRings[i + 1]), 0, .10 + i * .01, DRAWN, 48);
        for (let i = 0; i < SB.blindRings.length - 1; i++)
          slab('Tower side blind archivolt · E02', S, 'outer', ring(u, SB.blindSpring, SB.blindRings[i], SB.blindRings[i + 1]), 0, .10 + i * .04, DRAWN, 48);
        const r = SB.blindRings[0], panel = new T.Shape();
        panel.moveTo(u - r, .3); panel.lineTo(u + r, .3); panel.lineTo(u + r, SB.blindSpring);
        panel.absarc(u, SB.blindSpring, r, 0, Math.PI, false); panel.lineTo(u - r, .3); panel.closePath();
        panel.holes.push(archHole(u, SB.window.half, SB.window.sill, SB.window.spring));
        slab('Tower side blind recessed panel · E02', W, 'outer', panel, 0, .015, DRAWN, 48); // wall finish round the false door (owner, 3 Nov 2026)
        const SW = SB.window, infill = new T.Shape();
        infill.moveTo(u-SW.half,SW.sill);infill.lineTo(u+SW.half,SW.sill);infill.lineTo(u+SW.half,SW.spring);
        infill.absarc(u,SW.spring,SW.half,0,Math.PI,false);infill.lineTo(u-SW.half,SW.sill);infill.closePath();
        slab('Tower side window closed infill · E02', D, 'outer', infill, -.13, -.11,
          'TRACED CAD APERTURE / CLOSED INFILL VISUALIZATION; MATERIAL AND OPERABILITY UNCONFIRMED', 48);
        // The side opening (E02) takes the same fixed timber facing, a false door at window height.
        falseDoor('outer', u, SW.half, SW.sill, SW.spring, -.11);
        // Vertical returns/relief are coordinated visualization proxies; source circles fix the crowns.
        for (const e of [-1, 1]) {
          const x0 = SB.centreX + e * SB.pilaster.radii[0], x1 = SB.centreX + e * SB.pilaster.radii[1];
          const xs = [x0, x1].sort((a,b)=>a-b);
          block('Tower side great impost · E02', W, xs, SB.pilaster.shaftY, [C + spec.wall, C + spec.wall + .1]);
          block('Tower side great capital · E02', S, e > 0 ? [SB.centreX + A.capital, SB.centreX + A.impost[1]] : [SB.centreX - A.impost[1], SB.centreX - A.capital], [SB.pilaster.shaftY[1], SB.greatSpring], [C + spec.wall, C + spec.wall + .14]);
          // E02 draws the same acanthus capitals as the front imposts and colonnettes; carving illustrative.
          const faceRot = RY(s > 0 ? 0 : Math.PI);
          // E02 draws the E01B capitals unchanged (within 0.1 mm), the blind one 200.5 mm higher.
          add('Tower side great capital foliage · traced E02', ACCENT, TG.great, place(SC(-e * s, 1, 1), faceRot, TR(SB.centreX, SB.greatSpring, Z(C + spec.wall + .14 + .008))), TRACED_REPEAT);
          add('Tower side blind capital foliage · traced E02', ACCENT, TG.blind, place(SC(-e * s, 1, 1), faceRot, TR(SB.centreX, SB.blindSpring, Z(C + spec.wall + .27 + .007))), TRACED_REPEAT);
          const x = SB.centreX + e * B.colonnette;
          add('Tower side blind colonnette · E02', S, new T.CylinderGeometry(.085, .095, SB.blindSpring - .65, 14), TR(x, .3 + (SB.blindSpring - .65) / 2, Z(C + spec.wall + .14)));
          block('Tower side blind capital · E02', S, [x - .16, x + .16], [SB.blindSpring - .35, SB.blindSpring], [C + spec.wall, C + spec.wall + .27]);
          // E02 draws the same T12 leaf pair round the side great arch (all 150 arc centres,
          // radii and end points of both profiles within 0.1 mm about X 2.450). Relief CONCEPT.
          add('Tower side spandrel spray · E02', ACCENT, towerLeaves[e > 0 ? 'outer' : 'inner'], at('outer', u, 0, .025, SC(e, 1, 1)),
            'E02 SIDE MATCHES TRACED T12 PROFILE / RELIEF CONCEPT');
          const relief=leafBacks[e>0?'outer':'inner'];
          if(relief)add('Tower carved leaf backs · E02',ACCENT,relief,at('outer',u,0,.025,SC(e,1,1)),CARVED);
        }
      }

      // ---- Pierced parapet: 17 native twelve-edge openings per face, not vase balusters ----
      {
        const B = spec.balcony, label = `Tower ${s > 0 ? 'H' : 'B'} parapet · `;
        const status = 'E01B/E02 PROFILE TRANSCRIPTION / DERIVED 3D CLOSURE; GUARD STRUCTURE NOT DESIGNED';
        const depth = B.bandSeparation, halfPlane = 2.45-B.frontX;
        const profileShape = (points,origin) => {
          const sh=new T.Shape();points.forEach(([u,y],i)=>i?sh.lineTo(u-origin,y):sh.moveTo(u-origin,y));sh.closePath();return sh;
        };
        const bounds2 = points => [Math.min(...points.map(p=>p[0])),Math.max(...points.map(p=>p[0]))];
        const xPosts=B.side.posts.map(bounds2), zPosts=B.front.posts.map(p=>bounds2(p).map(v=>s*v).sort((a,b)=>a-b));
        for(const xs of xPosts)for(const zs of zPosts){
          const ys=[B.front.field[0][1],B.front.field[2][1]];
          add(label+'corner posts',W,new T.BoxGeometry(xs[1]-xs[0],ys[1]-ys[0],zs[1]-zs[0]),TR((xs[0]+xs[1])/2,(ys[0]+ys[1])/2,(zs[0]+zs[1])/2),status);
        }
        const frames = [
          {name:'front',profile:B.front,origin:spec.centre,matrix:place(SC(s,1,1),RY(-Math.PI/2),TR(B.frontX,0,zc)),postMatrix:place(SC(s,1,1),RY(-Math.PI/2),TR(xPosts[0][0],0,zc))},
          {name:'rear',profile:B.front,origin:spec.centre,matrix:place(SC(-s,1,1),RY(Math.PI/2),TR(B.rearX,0,zc)),postMatrix:place(SC(-s,1,1),RY(Math.PI/2),TR(xPosts[1][1],0,zc))},
          {name:'outer',profile:B.side,origin:2.45,matrix:place(SC(s,1,1),RY(s>0?0:Math.PI),TR(2.45,0,zc+s*halfPlane)),postMatrix:place(SC(s,1,1),RY(s>0?0:Math.PI),TR(2.45,0,s>0?zPosts[1][1]:zPosts[1][0]))},
          {name:'inner',profile:B.side,origin:2.45,matrix:place(SC(-s,1,1),RY(s>0?Math.PI:0),TR(2.45,0,zc-s*halfPlane)),postMatrix:place(SC(-s,1,1),RY(s>0?Math.PI:0),TR(2.45,0,s>0?zPosts[0][0]:zPosts[0][1]))},
        ];
        for(const F of frames){
          const P=F.profile,sh=profileShape(P.field,F.origin);
          for(const centre of P.holeCentres){
            const hole=new T.Path();B.hole.forEach(([u,y],i)=>i?hole.lineTo(centre+u-F.origin,y):hole.moveTo(centre+u-F.origin,y));hole.closePath();sh.holes.push(hole);
          }
          const g=new T.ExtrudeGeometry(sh,{depth,bevelEnabled:false});
          add(label+F.name+' pierced panel',W,g,F.matrix.clone().multiply(TR(0,0,-depth)),F.name==='front'||F.name==='outer'?status:status+' / REPEATED FACE DERIVED');
          // The two rectangles are decoration on solid corner posts, never extra through holes.
          for(const points of P.insets){
            const outer=profileShape(points,F.origin),a=bounds2(points),y0=points[0][1],y1=points[2][1];
            const hole=new T.Path();hole.moveTo(a[0]-F.origin+.01,y0+.01);hole.lineTo(a[1]-F.origin-.01,y0+.01);hole.lineTo(a[1]-F.origin-.01,y1-.01);hole.lineTo(a[0]-F.origin+.01,y1-.01);hole.closePath();outer.holes.push(hole);
            add(label+F.name+' post inset outline',D,new T.ExtrudeGeometry(outer,{depth:.003,bevelEnabled:false}),F.postMatrix,'DRAWING SHOWN RECTANGLE / CONCEPT 10 MM RELIEF BORDER; SOLID POST');
          }
        }
        // Loft a square profile from both native elevations. Internal closure is derived,
        // not a member section: it joins the retained ledges, posts and display band planes.
        const loft=(frontRows,sideRows,inner=null)=>{
          const fr=[...frontRows].sort((a,b)=>a.y-b.y),sr=[...sideRows].sort((a,b)=>a.y-b.y),v=[];
          const quad=(a,b,c,d)=>v.push(...a,...b,...c,...a,...c,...d);
          const corners=(xs,zs,y)=>[[xs[0],y,zs[0]],[xs[1],y,zs[0]],[xs[1],y,zs[1]],[xs[0],y,zs[1]]];
          const outer=fr.map((r,i)=>corners(sr[i].u,[s*r.u[0],s*r.u[1]].sort((a,b)=>a-b),r.y));
          const inside=inner?fr.map(r=>corners(inner.x,inner.z,r.y)):null;
          for(let j=0;j<outer.length-1;j++)for(let i=0;i<4;i++){
            const n=(i+1)%4;quad(outer[j][n],outer[j][i],outer[j+1][i],outer[j+1][n]);
            if(inside)quad(inside[j][i],inside[j][n],inside[j+1][n],inside[j+1][i]);
          }
          for(const j of [0,outer.length-1]){
            if(inside)for(let i=0;i<4;i++){
              const n=(i+1)%4,points=[outer[j][i],inside[j][i],inside[j][n],outer[j][n]];
              quad(...(j===0?points.reverse():points));
            }
            else quad(...(j===0?outer[j]:[...outer[j]].reverse()));
          }
          const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.computeVertexNormals();return g;
        };
        add(label+'lower cornice profile',S,loft(B.front.cornice,B.side.cornice),null,status+' / LINEAR INTERPOLATION; CURVED CORBELS UNVERIFIED');
        add(label+'top rail profile',S,loft(B.front.rail,B.side.rail,{x:[B.frontX+depth,B.rearX-depth],z:[zc-halfPlane+depth,zc+halfPlane-depth]}),null,status+' / INTERNAL CLOSURE DERIVED');
        stats.balconyFaces=(stats.balconyFaces||0)+4;
        stats.balconyPiercedHoles=(stats.balconyPiercedHoles||0)+4*B.front.holeCentres.length;
      }

      // ---- Top: dome, lantern, crown, cross; pinnacles on the balustrade corners ----
      const DM = spec.dome, LN = spec.lantern, xc = 2.45;
      // Owner, 3 Nov 2026: the dome is four-faced, as the +29.09 plan (PT29) draws it: a square with
      // diagonal arrises and corner ribs, not a round ribbed dome. E01B's double inner line is the margin
      // of each face. Each face follows the traced outline (C4568C/C45696, offset-centre arc r 2.628674):
      // a 0.18 m margin at full height, a 0.06 m fillet (inner arcs r 2.448674 / 2.388674, C4568D/E,
      // C45697/8) and the field within, flat-topped at +32.6405 / +32.5805 (C4568F–C45692). Fillet and
      // field are set back 0.05 / 0.12 m (DERIVED; PT29's 0.24 m face step at the drum is not modelled).
      const DA = DM.arc, half = R => y => Math.sqrt(Math.max(0, R * R - (Math.max(y, DA.y) - DA.y) ** 2)) - DA.offset;
      const H0 = half(DA.radius), HM = half(2.448674), HF = half(2.388674), rDome = H0;
      const YF = 32.5805, YM = 32.6405, YT = DM.top, Y0 = DM.y0;
      const patch = (fn, nv, flip = false) => {
        const P = [], I = [];
        for (let j = 0; j <= nv; j++) for (let i = 0; i <= 1; i++) P.push(...fn(i, j / nv));
        for (let j = 0; j < nv; j++) { const q = j * 2; if (flip) I.push(q, q + 3, q + 1, q, q + 2, q + 3); else I.push(q, q + 1, q + 3, q, q + 3, q + 2); }
        const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); return g;
      };
      // Patch over y0..y1 between t = tA(y) and tB(y) at set-back d; walls at t = tw(y) or at a level.
      const band = (y0, y1, tA, tB, d) => patch((i, b) => { const y = y0 + (y1 - y0) * b; return [i ? tB(y) : tA(y), y, H0(y) - d]; }, 40);
      // Step walls face the field (towards the face centre line); the ledges under the flat tops face down.
      const wall = (y0, y1, tw, d0, d1) => patch((i, b) => { const y = y0 + (y1 - y0) * b; return [tw(y), y, H0(y) - (i ? d1 : d0)]; }, 40, tw(y0) > 0);
      const ledge = (y, t, d0, d1) => patch((i, b) => [-t + 2 * t * b, y, H0(y) - (i ? d1 : d0)], 1);
      const neg = f => y => -f(y), domeFace = [];
      for (const sg of [1, -1]) {
        const o = f => sg > 0 ? f : neg(f);
        domeFace.push(sg > 0 ? band(Y0, YM, HM, H0, 0) : band(Y0, YM, neg(H0), neg(HM), 0));
        domeFace.push(sg > 0 ? band(Y0, YF, HF, HM, .05) : band(Y0, YF, neg(HM), neg(HF), .05));
        domeFace.push(wall(Y0, YM, o(HM), 0, .05), wall(Y0, YF, o(HF), .05, .12));
      }
      domeFace.push(band(YM, YT, neg(H0), H0, 0), band(YF, YM, neg(HM), HM, .05), band(Y0, YF, neg(HF), HF, .12));
      domeFace.push(ledge(YM, HM(YM), 0, .05), ledge(YF, HF(YF), .05, .12));
      const domeGeo = merge(domeFace.map(g => [g, null]));
      for (let k = 0; k < 4; k++) {
        const n = new T.Vector3(Math.cos(k * Math.PI / 2), 0, Math.sin(k * Math.PI / 2));
        const rot = new T.Matrix4().makeRotationFromQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 0, 1), n));
        add('Tower dome · CAD profile', CAP, domeGeo, place(rot, TR(xc, 0, zc)), 'PT29 SQUARE PLAN AND E01B TRACED PROFILE / DERIVED SET-BACKS; STRUCTURAL BEARING UNCONFIRMED');
      }
      // Rosettes on the four fields, as the drawn rosette at +31.70.
      for (let k = 0; k < 4; k++) {
        const a = k * Math.PI / 2, r = rDome(DM.rosette) - .12 + .02, n = new T.Vector3(Math.cos(a), 0, Math.sin(a));
        const dz = k === 2 ? s * DM.frontRoseOffset : 0;
        // Lean the rosette back to the face's slope at its level (DERIVED), so its lower half is not
        // buried in the dome; the drawn elevation fixes only its centre and rings.
        const h = DM.roseRings[1], lean = RX(-Math.atan2(rDome(DM.rosette - h) - rDome(DM.rosette + h), 2 * h));
        const rot = new T.Matrix4().makeRotationFromQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 0, 1), n));
        add('Tower dome rosette tracery · traced', ACCENT, TG.roseSmall, place(lean, rot, TR(xc + n.x * r, DM.rosette, zc + n.z * r + dz)), k === 2 ? TRACED : TRACED_REPEAT);
        add('Tower dome rosette ring', ACCENT, new T.TorusGeometry((DM.roseRings[0] + DM.roseRings[1]) / 2, (DM.roseRings[1] - DM.roseRings[0]) / 2, 8, 64), place(lean, rot, TR(xc + n.x * (r - .02), DM.rosette, zc + n.z * (r - .02) + dz)));
      }
      const sq = (name, m_, [y0, y1, h]) => add(name, m_, new T.BoxGeometry(2 * h, y1 - y0, 2 * h), TR(xc, (y0 + y1) / 2, zc));
      const faces = Array.from({ length: 4 }, (_, k) => { const n = new T.Vector3(Math.cos(k * Math.PI / 2), 0, Math.sin(k * Math.PI / 2)); return { k, n, rot: new T.Matrix4().makeRotationFromQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 0, 1), n)) }; });
      // A box on a lantern face: t across, y up, w out from the axis (face frame), all four faces.
      const onFaces = (name, m_, [t0, t1], [y0, y1], [w0, w1]) => { for (const { rot } of faces) add(name, m_, new T.BoxGeometry(t1 - t0, y1 - y0, w1 - w0), place(TR((t0 + t1) / 2, (y0 + y1) / 2, (w0 + w1) / 2), rot, TR(xc, 0, zc))); };
      sq('Tower lantern plinth', S, LN.plinth);
      // Owner, 3 Nov 2026, lantern after E01B (LINEs about u 10.1529): a quarter-round step r 0.1278 on
      // the plinth, the base +33.1111–33.2317 (±0.5577) breaking forward over ±0.3163, a body ±0.4878 with
      // a projecting middle bay ±0.2464 framing the rose panel (±0.1963) between two sunk side panels
      // (±0.2463–0.4377, +33.2817–33.6817), the bead band and its cap (±0.5827). Projections DERIVED.
      sq('Tower lantern plinth step', S, LN.step);
      const ov = .1278, oy = LN.step[0];
      for (const { rot } of faces) add('Tower lantern quarter-round step', S, new T.CylinderGeometry(ov, ov, 2 * LN.step[2], 20, 1), place(RZ(Math.PI / 2), TR(0, oy, LN.step[2]), rot, TR(xc, 0, zc)));
      for (const ex of [-1, 1]) for (const ez of [-1, 1]) add('Tower lantern quarter-round step', S, new T.SphereGeometry(ov, 16, 8), TR(xc + ex * LN.step[2], oy, zc + ez * LN.step[2]));
      sq('Tower lantern base', S, LN.base);
      onFaces('Tower lantern base break', S, [-.3163, .3163], [LN.base[0], LN.base[1]], [LN.base[2] - .02, LN.base[2] + .06]);
      sq('Tower lantern body', W, [LN.body[0], LN.body[1], .4878]);
      onFaces('Tower lantern middle bay', W, [-.2464, .2464], [LN.body[0], LN.body[1]], [.4, .5478]);
      for (const [t0, t1, w] of [[-.4377, -.2463, .4878], [.2463, .4377, .4878], [-.1963, .1963, .5478]]) {
        const f = .025, v0 = 33.2817, v1 = 33.6817;
        onFaces('Tower lantern panel frame', S, [t0, t1], [v0, v0 + f], [w, w + .02]); onFaces('Tower lantern panel frame', S, [t0, t1], [v1 - f, v1], [w, w + .02]);
        onFaces('Tower lantern panel frame', S, [t0, t0 + f], [v0, v1], [w, w + .02]); onFaces('Tower lantern panel frame', S, [t1 - f, t1], [v0, v1], [w, w + .02]);
      }
      for (const { k, n, rot } of faces)
        add('Tower lantern panel rose · traced', ACCENT, TG.lantern, place(rot, TR(xc + n.x * .5578, (LN.body[0] + LN.body[1]) / 2, zc + n.z * .5578)), k === 2 ? TRACED : TRACED_REPEAT);
      sq('Tower lantern bead band', S, [LN.body[1], 33.8317, .5577]);
      onFaces('Tower lantern bead band break', S, [-.3163, .3163], [LN.body[1], 33.8317], [.5377, .6177]);
      sq('Tower lantern bead band cap', S, [33.8317, LN.beads[1], .5827]);
      onFaces('Tower lantern bead band cap break', S, [-.3413, .3413], [33.8317, LN.beads[1]], [.5627, .6427]);
      for (const { rot } of faces) for (let i = 0; i < 11; i++) {
        const t = -.5 + i * .1, w = Math.abs(t) < .3163 ? .6177 : .5577;
        add('Tower lantern beads', ACCENT, new T.SphereGeometry(.032, 10, 6), place(TR(t, 33.7817, w), rot, TR(xc, 0, zc)));
      }
      // Owner, 3 Nov 2026: the crown follows the E01B drawing (detail-towers-profile.js `crown`, 153 ARCs,
      // origin the ball centre; E02 draws the same crown within 0.04 mm). Each face carries the traced front
      // wrapped onto a bowl of revolution (silhouette DERIVED from the trace), so each elevation reads as
      // drawn; the strokes outside the bowl (flared tips, outer leaves, top bosses) stand as solid flat-cut
      // leaves on that face's centre plane. Relief and thickness CONCEPT.
      const BOWL = [[.5, 33.8617], [.58, 33.95], [.64, 34.05], [.68, 34.2], [.7, 34.35], [.69, 34.5], [.64, 34.62], [.55, 34.72], [.42, 34.8], [.28, 34.86], [.2, 34.92], [.15, 35.0]];
      const bowlR = y => { if (y <= BOWL[0][1]) return BOWL[0][0]; for (let i = 1; i < BOWL.length; i++) if (y <= BOWL[i][1]) { const [r0, y0] = BOWL[i - 1], [r1, y1] = BOWL[i]; return r0 + (r1 - r0) * (y - y0) / (y1 - y0); } return BOWL.at(-1)[0]; };
      const keepTriangles = (g, keep) => {
        const p = g.attributes.position, idx = g.index ? g.index.array : Array.from({ length: p.count }, (_, i) => i), out = [];
        for (let t = 0; t < idx.length; t += 3) if (keep(idx[t], idx[t + 1], idx[t + 2])) out.push(idx[t], idx[t + 1], idx[t + 2]);
        g.setIndex(out); g.computeVertexNormals(); return g;
      };
      crownGeo ||= (() => {
        const tubes = towerSpandrel(capitalRows.crown, .012, .002, 4), p = tubes.attributes.position, flank = new Uint8Array(p.count);
        for (let i = 0; i < p.count; i++) {
          const x = p.getX(i), y = p.getY(i), z = p.getZ(i), r = bowlR(y);
          if (Math.abs(x) >= r) continue; // outside the bowl: stays on the centre plane
          const a = Math.asin(x / r), rr = r + .012 + z;
          if (Math.abs(a) > .96) flank[i] = 1; // the next face's wrap covers beyond 55°
          p.setXYZ(i, rr * Math.sin(a), y, rr * Math.cos(a));
        }
        keepTriangles(tubes, (a, b, c) => !flank[a] && !flank[b] && !flank[c]);
        const fins = solidOutline(capitalRows.crown, .06, .005, .01);
        if (fins) {
          fins.translate(0, 0, -.03);
          const q = fins.attributes.position;
          keepTriangles(fins, (a, b, c) => { const x = Math.abs(q.getX(a) + q.getX(b) + q.getX(c)) / 3, y = (q.getY(a) + q.getY(b) + q.getY(c)) / 3; return x > bowlR(y) - .01; });
        }
        return { tubes, fins };
      })();
      add('Tower lantern crown bowl', S, new T.LatheGeometry([new T.Vector2(.001, BOWL[0][1]), ...BOWL.map(([r, y]) => new T.Vector2(r, y)), new T.Vector2(.001, 35.0)], 40), TR(xc, 0, zc), CARVED);
      for (const { k, rot } of faces) {
        add('Tower lantern crown carving · traced E01B', ACCENT, crownGeo.tubes, place(rot, TR(xc, 0, zc)), k === 2 ? TRACED : TRACED_REPEAT);
        if (crownGeo.fins) add('Tower lantern acanthus crown', ACCENT, crownGeo.fins, place(rot, TR(xc, 0, zc)), k === 2 ? TRACED : TRACED_REPEAT);
      }
      add('Tower lantern crown neck', S, new T.CylinderGeometry(.12, .12, LN.ball - 34.98, 16), TR(xc, (34.98 + LN.ball) / 2, zc));
      add('Tower lantern ball', S, new T.SphereGeometry(LN.ballRadius, 24, 18), TR(xc, LN.ball, zc));
      // E01B C44709..C4471C: actual 2D trefoil outline, with a proxy 100 mm depth.
      const [c0, c1] = LN.cross, h = LN.crossLobe, ac = LN.arm, lo = ac - h, hi = ac + h;
      const cross = new T.Shape(); cross.moveTo(-h, c0); cross.lineTo(-h, lo); cross.lineTo(-4 * h, lo);
      cross.absarc(-5 * h, lo, h, 0, Math.PI, true);
      cross.absarc(-6 * h, ac, h, -Math.PI / 2, Math.PI / 2, true);
      cross.absarc(-5 * h, hi, h, Math.PI, 0, true);
      cross.lineTo(-h, hi); cross.lineTo(-h, c1 - 3 * h);
      cross.absarc(-h, c1 - 2 * h, h, -Math.PI / 2, Math.PI / 2, true);
      cross.absarc(0, c1 - h, h, Math.PI, 0, true);
      cross.absarc(h, c1 - 2 * h, h, Math.PI / 2, -Math.PI / 2, true);
      cross.lineTo(h, hi); cross.lineTo(4 * h, hi);
      cross.absarc(5 * h, hi, h, Math.PI, 0, true);
      cross.absarc(6 * h, ac, h, Math.PI / 2, -Math.PI / 2, true);
      cross.absarc(5 * h, lo, h, 0, Math.PI, true);
      cross.lineTo(h, lo); cross.lineTo(h, c0); cross.lineTo(-h, c0); cross.closePath();
      add('Tower cross', S, new T.ExtrudeGeometry(cross, { depth: .1, bevelEnabled: false, curveSegments: 24 }), place(RY(-Math.PI / 2), TR(xc + .05, 0, zc)), 'TRACED CAD CROSS OUTLINE / SCHEMATIC DEPTH');
      // Owner, 2 Nov 2026: the corner pinnacles take the shared E01B pinnacle crown, scaled uniformly
      // between the native base and apex; corner plan positions stay DERIVED.
      const BP=spec.balcony,crown=pinnacleCrown(),base=BP.front.rail[0].y,sc=(BP.finialTop-base)/crown.boundingBox.max.y;
      for(const ex of [-1,1])for(const ez of [-1,1]){
        const px=BP.side.centre+ex*BP.finialOffset,pz=s*(BP.front.centre+ez*BP.finialOffset);
        add('Tower corner pinnacle crown',S,crown,place(SC(sc),RY(Math.atan2(ex,s*ez)),TR(px,base,pz)),CARVED+' / NATIVE BASE/APEX; CORNER PLAN POSITION DERIVED');
      }
    });

    // ---- Meshes, with welded indices so the display batches keep their saving ----
    const indexed = g => {
      const pos = g.attributes.position.array, nor = g.attributes.normal.array, uv = g.attributes.uv?.array, n = pos.length / 3;
      const seen = new Map(), index = new Uint32Array(n), P = [], Nn = [], U = [];
      for (let i = 0; i < n; i++) {
        const key = [pos[i * 3], pos[i * 3 + 1], pos[i * 3 + 2], nor[i * 3], nor[i * 3 + 1], nor[i * 3 + 2], uv ? uv[i * 2] : 0, uv ? uv[i * 2 + 1] : 0].map(v => Math.round(v * 1e5)).join();
        let k = seen.get(key);
        if (k === undefined) { k = P.length / 3; seen.set(key, k); P.push(pos[i * 3], pos[i * 3 + 1], pos[i * 3 + 2]); Nn.push(nor[i * 3], nor[i * 3 + 1], nor[i * 3 + 2]); U.push(uv ? uv[i * 2] : 0, uv ? uv[i * 2 + 1] : 0); }
        index[i] = k;
      }
      const out = new T.BufferGeometry();
      out.setAttribute('position', new T.Float32BufferAttribute(P, 3)); out.setAttribute('normal', new T.Float32BufferAttribute(Nn, 3)); out.setAttribute('uv', new T.Float32BufferAttribute(U, 2));
      out.setIndex(new T.BufferAttribute(index, 1)); g.dispose();
      return out;
    };
    let meshes = 0, triangles = 0;
    for (const { name, material, status, parts } of bins.values()) {
      const geometry = indexed(merge(parts));
      const mesh = new T.Mesh(geometry, material);
      mesh.name = name; mesh.castShadow = true; mesh.receiveShadow = true;
      mesh.userData = { status, source: SOURCE };
      root.add(mesh);
      meshes++; triangles += geometry.index.count / 3;
    }
    Object.assign(stats, { meshes, triangles: Math.round(triangles) });
    root.userData.stats = stats;
    window.CHURCH_TOWERS.stats = stats;
    data?.assumptions?.push('Tower bases and tops follow the church’s CAD file of 23 October 2026 (E01B, plan sheet 5) at the owner’s direction of 25 October 2026. The 26 October native-entity audit corrects the six upper-front assemblies and the six outer-side assemblies to native arch/window/rose coordinates; twelve inner/rear assemblies repeat that coordinated profile as DERIVED pending elevation confirmation, the ground front arch radii, offset-circle dome shoulders to +32.790457, adjoining lantern levels and the trefoil cross outline to +36.919970. The parapet now has 17 native stepped openings per face, source rail/cornice profile rows and finials to +31.551771; 60 mm plan-band separation is only a display-depth proxy with structural thickness null. Existing coloured rose finish, wall X planes and all equipment positions are retained. The E02 outer ground face has its distinct +3.100470 blind arch and 1 m opening; rear/inner elevation identity, the ET stage-2 rose discrepancy, parapet structural section and corner/depth interpretation, relief depth, hidden dome continuation, revolution, blade angles, glazing and construction sections remain unverified. The stage-1 wall plane stays at X 0; ISSUE-R06 unit confirmation stays open.');
  }
})();
