// Erzeugt von werkzeuge/beispiele_uebernehmen.py aus der BA (beispiele/ergebnis/vergleich.json).
// Nicht von Hand ändern. Verschiebung w in mm (positiv zur Baugrube), Momente in kNm/m,
// Ankerkräfte A_h und Vorspannung T_v in kN/m (oberer, unterer Anker).
const BEISPIELE = {
  "sand_trocken": {"phase": 10, "abbruch": null, "w_max": [0.0, 1.0, -5.2, -2.3, 1.1, 1.0, 3.9, 4.8, 5.7, 11.6], "w_kopf": 4.8, "m_feld": 96.1, "m_stuetz": -58.3, "anker": [113.1, 140.9], "vorspannung": [31, 52], "bh_eph": 0.59},
  "sand_gw": {"phase": 9, "abbruch": 10, "w_max": [0.0, 0.9, -7.1, -4.6, 8.4, 2.3, 7.0, 14.7, 38.8], "w_kopf": -9.6, "m_feld": 321.0, "m_stuetz": -134.4, "anker": [66.1, 334.2], "vorspannung": [37, 131], "bh_eph": 0.85},
  "sand_gw-lang": {"phase": 10, "abbruch": null, "w_max": [0.0, 0.9, -8.6, -6.1, 9.7, -3.2, 8.5, 16.3, 32.7, 83.5], "w_kopf": -19.5, "m_feld": 506.3, "m_stuetz": -285.3, "anker": [35.0, 461.4], "vorspannung": [38, 133], "bh_eph": 0.74},
  "sand_gw-tief": {"phase": 10, "abbruch": null, "w_max": [0.0, 1.0, -9.5, -7.1, -3.0, -3.7, -1.2, 5.0, 12.1, 30.8], "w_kopf": -5.5, "m_feld": 240.3, "m_stuetz": -166.0, "anker": [87.8, 220.7], "vorspannung": [37, 69], "bh_eph": 0.61},
  "schluff_trocken": {"phase": 10, "abbruch": null, "w_max": [0.0, 0.0, -8.5, -6.5, -4.4, -3.8, -2.3, -1.5, 0.9, 3.1], "w_kopf": -0.4, "m_feld": 42.9, "m_stuetz": -35.4, "anker": [75.1, 77.9], "vorspannung": [21, 32], "bh_eph": 0.76},
  "schluff_gw": {"phase": 10, "abbruch": null, "w_max": [0.0, 1.4, 2.4, 2.6, 8.4, 2.7, 6.4, 12.9, 22.3, 47.9], "w_kopf": -8.4, "m_feld": 353.5, "m_stuetz": -172.3, "anker": [26.8, 340.4], "vorspannung": [13, 109], "bh_eph": 0.98},
  "schluff_gw-lang": {"phase": 10, "abbruch": null, "w_max": [0.0, 12.2, 3.7, 4.0, 9.3, 4.5, 8.2, 15.4, 25.9, 46.0], "w_kopf": -7.2, "m_feld": 317.6, "m_stuetz": -176.5, "anker": [25.8, 333.3], "vorspannung": [12, 117], "bh_eph": 0.75},
  "schluff_gw-tief": {"phase": 10, "abbruch": null, "w_max": [0.0, 5.7, 5.7, 6.3, -14.9, -14.8, -12.1, -13.5, -13.7, -10.3], "w_kopf": 6.9, "m_feld": 93.5, "m_stuetz": -179.9, "anker": [29.5, 182.5], "vorspannung": [10, 150], "bh_eph": 0.6},
  "sand-schluff_trocken": {"phase": 10, "abbruch": null, "w_max": [0.0, 1.0, -5.3, -2.5, -0.4, -0.5, 6.8, 9.1, 11.0, 12.4], "w_kopf": 12.4, "m_feld": 18.9, "m_stuetz": -71.7, "anker": [151.1, 78.6], "vorspannung": [31, 24], "bh_eph": 0.76},
  "sand-schluff_gw": {"phase": 9, "abbruch": 10, "w_max": [0.0, 0.8, -5.2, 3.0, 7.3, 3.3, 6.6, 13.5, 23.5], "w_kopf": -6.7, "m_feld": 207.2, "m_stuetz": -84.2, "anker": [55.3, 255.3], "vorspannung": [33, 118], "bh_eph": 0.77},
  "sand-schluff_gw-lang": {"phase": 10, "abbruch": null, "w_max": [0.0, 0.8, -5.1, 4.0, 9.0, 4.5, 8.4, 15.8, 26.6, 48.3], "w_kopf": -11.9, "m_feld": 333.7, "m_stuetz": -174.0, "anker": [36.0, 343.5], "vorspannung": [30, 121], "bh_eph": 0.76},
  "sand-schluff_gw-tief": {"phase": 10, "abbruch": null, "w_max": [0.0, 1.0, 5.7, 6.3, -14.1, -8.8, 9.1, 14.7, 15.0, 14.5], "w_kopf": 14.5, "m_feld": 73.1, "m_stuetz": -155.4, "anker": [108.5, 160.2], "vorspannung": [23, 130], "bh_eph": 0.6},
  "schluff-sand_trocken": {"phase": 10, "abbruch": null, "w_max": [0.0, 0.4, -7.6, -5.5, -2.2, -2.2, 1.4, 2.6, 4.9, 10.5], "w_kopf": 3.1, "m_feld": 89.8, "m_stuetz": -55.9, "anker": [105.3, 129.3], "vorspannung": [21, 45], "bh_eph": 0.59},
  "schluff-sand_gw": {"phase": 9, "abbruch": 10, "w_max": [0.0, 2.5, -4.6, -2.8, 8.4, 2.3, 6.8, 14.3, 37.2], "w_kopf": -6.3, "m_feld": 307.1, "m_stuetz": -135.7, "anker": [54.9, 323.1], "vorspannung": [19, 125], "bh_eph": 0.85},
  "schluff-sand_gw-lang": {"phase": 10, "abbruch": null, "w_max": [0.0, 2.5, -5.3, -3.6, 9.9, 3.1, 8.3, 15.9, 31.6, 80.0], "w_kopf": -15.1, "m_feld": 488.3, "m_stuetz": -282.0, "anker": [25.8, 447.5], "vorspannung": [19, 127], "bh_eph": 0.73},
  "schluff-sand_gw-tief": {"phase": 10, "abbruch": null, "w_max": [0.0, 0.7, -22.2, -20.7, -16.3, -17.8, -14.4, -14.6, -15.6, 34.2], "w_kopf": -19.3, "m_feld": 254.4, "m_stuetz": -178.5, "anker": [93.2, 187.9], "vorspannung": [38, 20], "bh_eph": 0.61}
};
