// Handpan Trainer – D Kurd (40 w 100% prawdziwych lekcji YT 1:1 + 58 Wymyślone Neo)
const YT_COURSES = [
  {
    "name": "01. Mark Perry – Puls na Dingu w 4/4 (4:21)",
    "fam": "Test 1:1 YT",
    "lvl": 1,
    "bpm": 68,
    "beats": 4,
    "spb": 1,
    "mode12": false,
    "src": "https://www.youtube.com/watch?v=rqXkzD3vAEU&t=261s",
    "desc": "100% dosłowne (4:21–5:09): naprzemienne uderzenia R–L–R–L na Dingu w 4/4.",
    "bars": [
      "R:D | L:D | R:D | L:D",
      "R:D | L:D | R:D | L:D",
      "R:D | L:D | R:D | L:D",
      "R:D | L:D | R:D | L:D"
    ]
  },
  {
    "name": "02. Handpan 360 – 8-Count: Ding + Ghost Notes (7:37)",
    "fam": "Test 1:1 YT",
    "lvl": 1,
    "bpm": 72,
    "beats": 4,
    "spb": 2,
    "mode12": false,
    "src": "https://www.youtube.com/watch?v=MU4C2lFw2E4&t=457s",
    "desc": "100% dosłowne (7:37–9:13): 0 (Ding) na 1, reszta ciche ghost notes naprzemiennie R-L (takty 1–2 RH lead, 3–4 LH lead).",
    "bars": [
      "R:D L:4g | R:1g L:4g | R:1g L:4g | R:1g L:4g",
      "R:D L:4g | R:1g L:4g | R:1g L:4g | R:1g L:4g",
      "L:D R:1g | L:4g R:1g | L:4g R:1g | L:4g R:1g",
      "L:D R:1g | L:4g R:1g | L:4g R:1g | L:4g R:1g"
    ]
  },
  {
    "name": "03. Handpan 360 – 8-Count: Tak na miarę 2 i 4 (14:36)",
    "fam": "Test 1:1 YT",
    "lvl": 1,
    "bpm": 76,
    "beats": 4,
    "spb": 2,
    "mode12": false,
    "src": "https://www.youtube.com/watch?v=MU4C2lFw2E4&t=876s",
    "desc": "100% dosłowne (14:36–17:14): 0 na 1, tak (s) na miarę 2 (takty 1–2) i na miarę 4 (takty 3–4), reszta ghosty R-L.",
    "bars": [
      "R:D L:4g | R:5s L:4g | R:1g L:4g | R:1g L:4g",
      "R:D L:4g | R:5s L:4g | R:1g L:4g | R:1g L:4g",
      "R:D L:4g | R:1g L:4g | R:1g L:4g | R:5s L:4g",
      "R:D L:4g | R:1g L:4g | R:1g L:4g | R:5s L:4g"
    ]
  },
  {
    "name": "04. Handpan 360 – 8-Count: Upbeat „&” po 2 i 4 (23:33)",
    "fam": "Test 1:1 YT",
    "lvl": 1,
    "bpm": 78,
    "beats": 4,
    "spb": 2,
    "mode12": false,
    "src": "https://www.youtube.com/watch?v=MU4C2lFw2E4&t=1413s",
    "desc": "100% dosłowne (23:33–27:20): 0 na 1, tak (s) na „&” po 2 (takty 1–2), na „&” po 4 (takt 3) i Ding na „&” po 4 (takt 4).",
    "bars": [
      "R:D L:4g | R:1g L:4s | R:1g L:4g | R:1g L:4g",
      "R:D L:4g | R:1g L:4s | R:1g L:4g | R:1g L:4g",
      "R:D L:4g | R:1g L:4g | R:1g L:4g | R:1g L:4s",
      "R:D L:4g | R:1g L:4g | R:1g L:4g | R:1g L:D"
    ]
  },
  {
    "name": "05. Handpan 360 – Skala w górę: 0–1–2–3–4–3–2–1 (6:03)",
    "fam": "Test 1:1 YT",
    "lvl": 1,
    "bpm": 74,
    "beats": 4,
    "spb": 2,
    "mode12": false,
    "src": "https://www.youtube.com/watch?v=WpHT5UB5qJw&t=363s",
    "desc": "100% dosłowne (6:03–6:18): naprzemienne ręce od lewej (LH lead): 0-1-2-3-4-3-2-1.",
    "bars": [
      "L:D R:1 | L:2 R:3 | L:4 R:3 | L:2 R:1",
      "L:D R:1 | L:2 R:3 | L:4 R:3 | L:2 R:1",
      "L:D R:1 | L:2 R:3 | L:4 R:3 | L:2 R:1",
      "L:D R:1 | L:2 R:3 | L:4 R:3 | L:2 R:1"
    ]
  },
  {
    "name": "06. Handpan 360 – Skala w górę: 0–2–3–4–5–4–3–2 (10:43)",
    "fam": "Test 1:1 YT",
    "lvl": 1,
    "bpm": 76,
    "beats": 4,
    "spb": 2,
    "mode12": false,
    "src": "https://www.youtube.com/watch?v=WpHT5UB5qJw&t=643s",
    "desc": "100% dosłowne (10:43–10:59): naprzemienne ręce od prawej (RH lead): 0-2-3-4-5-4-3-2.",
    "bars": [
      "R:D L:2 | R:3 L:4 | R:5 L:4 | R:3 L:2",
      "R:D L:2 | R:3 L:4 | R:5 L:4 | R:3 L:2",
      "R:D L:2 | R:3 L:4 | R:5 L:4 | R:3 L:2",
      "R:D L:2 | R:3 L:4 | R:5 L:4 | R:3 L:2"
    ]
  },
  {
    "name": "07. Handpan 360 – Skala w górę: 0–3–4–5–6–5–4–3 (12:24)",
    "fam": "Test 1:1 YT",
    "lvl": 1,
    "bpm": 76,
    "beats": 4,
    "spb": 2,
    "mode12": false,
    "src": "https://www.youtube.com/watch?v=WpHT5UB5qJw&t=744s",
    "desc": "100% dosłowne (12:24–12:49): naprzemienne ręce od lewej (LH lead): 0-3-4-5-6-5-4-3.",
    "bars": [
      "L:D R:3 | L:4 R:5 | L:6 R:5 | L:4 R:3",
      "L:D R:3 | L:4 R:5 | L:6 R:5 | L:4 R:3",
      "L:D R:3 | L:4 R:5 | L:6 R:5 | L:4 R:3",
      "L:D R:3 | L:4 R:5 | L:6 R:5 | L:4 R:3"
    ]
  },
  {
    "name": "08. Handpan 360 – Skala w górę: 0–4–5–6–7–6–5–4 (13:58)",
    "fam": "Test 1:1 YT",
    "lvl": 1,
    "bpm": 78,
    "beats": 4,
    "spb": 2,
    "mode12": false,
    "src": "https://www.youtube.com/watch?v=WpHT5UB5qJw&t=838s",
    "desc": "100% dosłowne (13:58–14:18): naprzemienne ręce od prawej (RH lead): 0-4-5-6-7-6-5-4.",
    "bars": [
      "R:D L:4 | R:5 L:6 | R:7 L:6 | R:5 L:4",
      "R:D L:4 | R:5 L:6 | R:7 L:6 | R:5 L:4",
      "R:D L:4 | R:5 L:6 | R:7 L:6 | R:5 L:4",
      "R:D L:4 | R:5 L:6 | R:7 L:6 | R:5 L:4"
    ]
  },
  {
    "name": "09. Handpan 360 – Skala w górę: 0–6–7–8–9–8–7–6 (23:23)",
    "fam": "Test 1:1 YT",
    "lvl": 1,
    "bpm": 78,
    "beats": 4,
    "spb": 2,
    "mode12": false,
    "src": "https://www.youtube.com/watch?v=WpHT5UB5qJw&t=1403s",
    "desc": "100% dosłowne dla 9+1 (23:23–23:35): RH lead po górnym rejestrze: 0-6-7-8-9-8-7-6.",
    "bars": [
      "R:D L:6 | R:7 L:8 | R:9 L:8 | R:7 L:6",
      "R:D L:6 | R:7 L:8 | R:9 L:8 | R:7 L:6",
      "R:D L:6 | R:7 L:8 | R:9 L:8 | R:7 L:6",
      "R:D L:6 | R:7 L:8 | R:9 L:8 | R:7 L:6"
    ]
  },
  {
    "name": "10. Handpan 360 – Skala w dół: 0–9–8–7–6–7–8–9 (24:31)",
    "fam": "Test 1:1 YT",
    "lvl": 1,
    "bpm": 78,
    "beats": 4,
    "spb": 2,
    "mode12": false,
    "src": "https://www.youtube.com/watch?v=WpHT5UB5qJw&t=1471s",
    "desc": "100% dosłowne dla 9+1 (24:31–24:45): LH lead w dół od najwyższego pola 9: 0-9-8-7-6-7-8-9.",
    "bars": [
      "L:D R:9 | L:8 R:7 | L:6 R:7 | L:8 R:9",
      "L:D R:9 | L:8 R:7 | L:6 R:7 | L:8 R:9",
      "L:D R:9 | L:8 R:7 | L:6 R:7 | L:8 R:9",
      "L:D R:9 | L:8 R:7 | L:6 R:7 | L:8 R:9"
    ]
  },
  {
    "name": "11. Handpan 360 – Zejście w dół skali: 7→4 do 4→1 (15:45)",
    "fam": "Test 1:1 YT",
    "lvl": 1,
    "bpm": 78,
    "beats": 4,
    "spb": 2,
    "mode12": false,
    "src": "https://www.youtube.com/watch?v=WpHT5UB5qJw&t=945s",
    "desc": "100% dosłowne 4 bloki zejścia (15:45–19:38): 0-7-6-5-4-5-6-7 → 0-6-5-4-3-4-5-6 → 0-5-4-3-2-3-4-5 → 0-4-3-2-1-2-3-4.",
    "bars": [
      "L:D R:7 | L:6 R:5 | L:4 R:5 | L:6 R:7",
      "R:D L:6 | R:5 L:4 | R:3 L:4 | R:5 L:6",
      "L:D R:5 | L:4 R:3 | L:2 R:3 | L:4 R:5",
      "R:D L:4 | R:3 L:2 | R:1 L:2 | R:3 L:4"
    ]
  },
  {
    "name": "12. Rosie Bergonzi – Siatka 6/8 PanScript 1+X (0:00)",
    "fam": "Test 1:1 YT",
    "lvl": 1,
    "bpm": 60,
    "beats": 2,
    "spb": 3,
    "mode12": false,
    "src": "https://www.youtube.com/watch?v=DWwEO0a0PPI&t=0s",
    "desc": "100% z ekranu PanScript (0:00–0:28): siatka 6/8 (kropka na 1 + X na 4) w cyklu Dm (D) → Am (1) → Bb (D) → C (3).",
    "bars": [
      "R:D - - | L:4s - -",
      "R:1 - - | R:5s - -",
      "R:D - - | L:4s - -",
      "R:3 - - | R:5s - -",
      "R:D - - | L:4s - -",
      "R:1 - - | R:5s - -",
      "R:D - - | L:4s - -",
      "R:3 - - | R:5s - -"
    ]
  },
  {
    "name": "13. Amy Naylor – Pattern 2: Breathe 3/4 (6:38)",
    "fam": "Test 1:1 YT",
    "lvl": 1,
    "bpm": 78,
    "beats": 3,
    "spb": 2,
    "mode12": false,
    "src": "https://www.youtube.com/watch?v=-lLZ6Z_-6QE&t=398s",
    "desc": "100% dosłowne (7:09–8:49): walc 3/4 po 4 akordach: F (1,3,6) → Am (L1, R3, R5) → Dm (R1, L4, L6) → Bb (R2, L4, L6).",
    "bars": [
      "R:1 - | R:3 - | L:6 -",
      "R:1 - | R:3 - | L:6 -",
      "L:1 - | R:3 - | R:5 -",
      "L:1 - | R:3 - | R:5 -",
      "R:1 - | L:4 - | L:6 -",
      "R:1 - | L:4 - | L:6 -",
      "R:2 - | L:4 - | L:6 -",
      "R:2 - | L:4 - | L:6 -"
    ]
  },
  {
    "name": "14. Amy Naylor – Pattern 3 / Day 1: Shifted 3-3-2 (12:24)",
    "fam": "Test 1:1 YT",
    "lvl": 1,
    "bpm": 82,
    "beats": 4,
    "spb": 2,
    "mode12": false,
    "src": "https://www.youtube.com/watch?v=-lLZ6Z_-6QE&t=744s",
    "desc": "100% dosłowne (13:01–13:56): 3-3-2 = D-4-6 | D-4-6 | 4-6 (grane kciukami z polem 4 na wprost).",
    "bars": [
      "R:D L:4 | R:6 R:D | L:4 R:6 | L:4 R:6",
      "R:D L:4 | R:6 R:D | L:4 R:6 | L:4 R:6",
      "R:D L:4 | R:6 R:D | L:4 R:6 | L:4 R:6",
      "R:D L:4 | R:6 R:D | L:4 R:6 | L:4 R:6"
    ]
  },
  {
    "name": "15. Amy Naylor – Here Now Cz. 1: Akordy + knock (1:41)",
    "fam": "Test 1:1 YT",
    "lvl": 1,
    "bpm": 68,
    "beats": 4,
    "spb": 2,
    "mode12": false,
    "src": "https://www.youtube.com/watch?v=x5fT8mxCSOE&t=101s",
    "desc": "100% dosłowne (1:41–2:32): Bb+G (L2+R7) + knock → A5 (L1+R5) + knock → D5 (4+6) + knock (×2).",
    "bars": [
      "L:2+R:7 - | R:7s - | - - | - -",
      "L:1+R:5 - | R:5s - | - - | - -",
      "L:4+L:6 - | R:4s - | - - | - -",
      "L:4+L:6 - | R:4s - | - - | - -"
    ]
  },
  {
    "name": "16. Malte Marten – Meditative Pattern: D–1–5–6 / D–2–5–6 (2:17)",
    "fam": "Test 1:1 YT",
    "lvl": 2,
    "bpm": 84,
    "beats": 4,
    "spb": 4,
    "mode12": false,
    "src": "https://www.youtube.com/watch?v=HcmZP-43vpQ&t=137s",
    "desc": "100% dosłowne (2:17–6:23): R = D↔5, L = 1↔6 (8 cykli), potem zmiana L na 2↔6 (8 cykli). Ściśle R-L-R-L.",
    "bars": [
      "R:D L:1 R:5 L:6 | R:D L:1 R:5 L:6 | R:D L:1 R:5 L:6 | R:D L:1 R:5 L:6",
      "R:D L:1 R:5 L:6 | R:D L:1 R:5 L:6 | R:D L:1 R:5 L:6 | R:D L:1 R:5 L:6",
      "R:D L:2 R:5 L:6 | R:D L:2 R:5 L:6 | R:D L:2 R:5 L:6 | R:D L:2 R:5 L:6",
      "R:D L:2 R:5 L:6 | R:D L:2 R:5 L:6 | R:D L:2 R:5 L:6 | R:D L:2 R:5 L:6"
    ]
  },
  {
    "name": "17. Malte Marten – Meditative Pattern: wariacja 6→7→8→9→4 (7:17)",
    "fam": "Test 1:1 YT",
    "lvl": 2,
    "bpm": 86,
    "beats": 4,
    "spb": 4,
    "mode12": false,
    "src": "https://www.youtube.com/watch?v=HcmZP-43vpQ&t=437s",
    "desc": "100% dosłowne (7:17–9:15): co drugi cykl zmiana najwyższej nuty 6 na 7, 8, 9 i 4 symetrycznie na obu akordach (1 i 2).",
    "bars": [
      "R:D L:1 R:5 L:7 | R:D L:1 R:5 L:6 | R:D L:1 R:5 L:8 | R:D L:1 R:5 L:6",
      "R:D L:1 R:5 R:9 | R:D L:1 R:5 L:6 | R:D L:1 R:5 L:4 | R:D L:1 R:5 L:6",
      "R:D L:2 R:5 L:7 | R:D L:2 R:5 L:6 | R:D L:2 R:5 L:8 | R:D L:2 R:5 L:6",
      "R:D L:2 R:5 R:9 | R:D L:2 R:5 L:6 | R:D L:2 R:5 L:4 | R:D L:2 R:5 L:6"
    ]
  },
  {
    "name": "18. Malte Marten – The Trance Groove: D–2–4–2 / D–1–3–1 (2:23)",
    "fam": "Test 1:1 YT",
    "lvl": 2,
    "bpm": 90,
    "beats": 4,
    "spb": 4,
    "mode12": false,
    "src": "https://www.youtube.com/watch?v=VIoHvJncSjU&t=143s",
    "desc": "100% dosłowne (1:23–3:11): ciągłe R-L-R-L. 8× lewa strona (D-2-4-2), potem 8× prawa strona (D-1-3-1).",
    "bars": [
      "R:D L:2 R:4 L:2 | R:D L:2 R:4 L:2 | R:D L:2 R:4 L:2 | R:D L:2 R:4 L:2",
      "R:D L:2 R:4 L:2 | R:D L:2 R:4 L:2 | R:D L:2 R:4 L:2 | R:D L:2 R:4 L:2",
      "R:D L:1 R:3 L:1 | R:D L:1 R:3 L:1 | R:D L:1 R:3 L:1 | R:D L:1 R:3 L:1",
      "R:D L:1 R:3 L:1 | R:D L:1 R:3 L:1 | R:D L:1 R:3 L:1 | R:D L:1 R:3 L:1"
    ]
  },
  {
    "name": "19. Malte Marten – Hang Massive / Trance Groove: 4 akordy (3:27)",
    "fam": "Test 1:1 YT",
    "lvl": 2,
    "bpm": 92,
    "beats": 4,
    "spb": 4,
    "mode12": false,
    "src": "https://www.youtube.com/watch?v=Ornh0JmVY2U&t=207s",
    "desc": "100% dosłowne (3:27–6:32): po 4 cykle na akord: (4&6) D-4-6-4 → (3&5) D-3-5-3 → (1&3) D-1-3-1 → (2&4) D-2-4-2.",
    "bars": [
      "R:D L:4 R:6 L:4 | R:D L:4 R:6 L:4 | R:D L:4 R:6 L:4 | R:D L:4 R:6 L:4",
      "R:D L:3 R:5 L:3 | R:D L:3 R:5 L:3 | R:D L:3 R:5 L:3 | R:D L:3 R:5 L:3",
      "R:D L:1 R:3 L:1 | R:D L:1 R:3 L:1 | R:D L:1 R:3 L:1 | R:D L:1 R:3 L:1",
      "R:D L:2 R:4 L:2 | R:D L:2 R:4 L:2 | R:D L:2 R:4 L:2 | R:D L:2 R:4 L:2"
    ]
  },
  {
    "name": "20. Malte Marten – Hang Massive Groove: wariacja 8/6 i 7/5 (9:31)",
    "fam": "Test 1:1 YT",
    "lvl": 2,
    "bpm": 92,
    "beats": 4,
    "spb": 4,
    "mode12": false,
    "src": "https://www.youtube.com/watch?v=Ornh0JmVY2U&t=571s",
    "desc": "100% dosłowne (9:31–10:05): naprzemiennie wyższa i podstawowa nuta melodii w cyklu (D-4-8-4 | D-4-6-4, D-3-7-3 | D-3-5-3 itd.).",
    "bars": [
      "R:D L:4 R:8 L:4 | R:D L:4 R:6 L:4 | R:D L:4 R:8 L:4 | R:D L:4 R:6 L:4",
      "R:D L:3 R:7 L:3 | R:D L:3 R:5 L:3 | R:D L:3 R:7 L:3 | R:D L:3 R:5 L:3",
      "R:D L:1 R:5 L:1 | R:D L:1 R:3 L:1 | R:D L:1 R:5 L:1 | R:D L:1 R:3 L:1",
      "R:D L:2 R:6 L:2 | R:D L:2 R:4 L:2 | R:D L:2 R:6 L:2 | R:D L:2 R:4 L:2"
    ]
  },
  {
    "name": "21. Malte Marten – Hang Massive Groove: wariacja ze slapem (10:17)",
    "fam": "Test 1:1 YT",
    "lvl": 2,
    "bpm": 92,
    "beats": 4,
    "spb": 4,
    "mode12": false,
    "src": "https://www.youtube.com/watch?v=Ornh0JmVY2U&t=617s",
    "desc": "100% dosłowne (10:17–10:39): lewa trzyma dolną nutę akordu (4, 3, 1, 2), a prawa gra slap (s) zamiast górnej nuty melodii.",
    "bars": [
      "R:D L:4 R:6s L:4 | R:D L:4 R:6s L:4 | R:D L:4 R:6s L:4 | R:D L:4 R:6s L:4",
      "R:D L:3 R:5s L:3 | R:D L:3 R:5s L:3 | R:D L:3 R:5s L:3 | R:D L:3 R:5s L:3",
      "R:D L:1 R:3s L:1 | R:D L:1 R:3s L:1 | R:D L:1 R:3s L:1 | R:D L:1 R:3s L:1",
      "R:D L:2 R:4s L:2 | R:D L:2 R:4s L:2 | R:D L:2 R:4s L:2 | R:D L:2 R:4s L:2"
    ]
  },
  {
    "name": "22. Malte Marten – A Groovy Beat: R rytm + L akordy 2+4 / 4+6 (3:35)",
    "fam": "Test 1:1 YT",
    "lvl": 2,
    "bpm": 84,
    "beats": 4,
    "spb": 2,
    "mode12": false,
    "src": "https://www.youtube.com/watch?v=gMNw6jXNf3E&t=215s",
    "desc": "100% dosłowne (1:10–6:15): ściśle R-L; prawa = Ding, shoulder(g), knock/slap(s), shoulder(g); lewa = dwudźwięk 2+4, potem 4+6.",
    "bars": [
      "R:D L:2+L:4 | R:Dg L:2+L:4 | R:Ds L:2+L:4 | R:Dg L:2+L:4",
      "R:D L:2+L:4 | R:Dg L:2+L:4 | R:Ds L:2+L:4 | R:Dg L:2+L:4",
      "R:D L:4+L:6 | R:Dg L:4+L:6 | R:Ds L:4+L:6 | R:Dg L:4+L:6",
      "R:D L:4+L:6 | R:Dg L:4+L:6 | R:Ds L:4+L:6 | R:Dg L:4+L:6"
    ]
  },
  {
    "name": "23. Malte Marten – A Groovy Beat: break + melodia 4–5–6 (9:12)",
    "fam": "Test 1:1 YT",
    "lvl": 2,
    "bpm": 86,
    "beats": 4,
    "spb": 2,
    "mode12": false,
    "src": "https://www.youtube.com/watch?v=gMNw6jXNf3E&t=552s",
    "desc": "100% dosłowne (8:27–9:25): po ostatnim knock/slap (R) przed zmianą akordu wchodzi melodia od lewej ręki: L:4 → R:5 → L:6.",
    "bars": [
      "R:D L:2+L:4 | R:Dg L:2+L:4 | R:Ds L:2+L:4 | R:Dg L:2+L:4",
      "R:D L:2+L:4 | R:Dg L:2+L:4 | R:Ds L:4 | R:5 L:6",
      "R:D L:4+L:6 | R:Dg L:4+L:6 | R:Ds L:4+L:6 | R:Dg L:4+L:6",
      "R:D L:4+L:6 | R:Dg L:4+L:6 | R:Ds L:4 | R:5 L:6"
    ]
  },
  {
    "name": "24. Malte Marten – Uplifting Pattern D Kurd 10 (3:15)",
    "fam": "Test 1:1 YT",
    "lvl": 2,
    "bpm": 84,
    "beats": 4,
    "spb": 4,
    "mode12": false,
    "src": "https://www.youtube.com/watch?v=lFtUAiRqGDk&t=195s",
    "desc": "100% dosłowne (1:28–3:42): R-L-R-L. 8-4-9-6 (×4) → 5-1-7-3 (×4) → 6-2-8-4 (×8).",
    "bars": [
      "R:8 L:4 R:9 L:6 | R:8 L:4 R:9 L:6 | R:8 L:4 R:9 L:6 | R:8 L:4 R:9 L:6",
      "R:5 L:1 R:7 L:3 | R:5 L:1 R:7 L:3 | R:5 L:1 R:7 L:3 | R:5 L:1 R:7 L:3",
      "R:6 L:2 R:8 L:4 | R:6 L:2 R:8 L:4 | R:6 L:2 R:8 L:4 | R:6 L:2 R:8 L:4",
      "R:6 L:2 R:8 L:4 | R:6 L:2 R:8 L:4 | R:6 L:2 R:8 L:4 | R:6 L:2 R:8 L:4"
    ]
  },
  {
    "name": "25. Malte Marten – Favorite Pattern: podstawa (4:11)",
    "fam": "Test 1:1 YT",
    "lvl": 2,
    "bpm": 80,
    "beats": 5,
    "spb": 2,
    "mode12": false,
    "src": "https://www.youtube.com/watch?v=WDfrrr912dw&t=251s",
    "desc": "100% dosłowne (1:01–4:52): razem-R-L-R | razem-R-L-R | razem-R (10 uderzeń/takt) na (4+6, 9) → (1+3, 7) → (2+4, 8) ×2.",
    "bars": [
      "L:4+L:6+R:9 R:9 | L:4+L:6 R:9 | L:4+L:6+R:9 R:9 | L:4+L:6 R:9 | L:4+L:6+R:9 R:9",
      "L:1+L:3+R:7 R:7 | L:1+L:3 R:7 | L:1+L:3+R:7 R:7 | L:1+L:3 R:7 | L:1+L:3+R:7 R:7",
      "L:2+L:4+R:8 R:8 | L:2+L:4 R:8 | L:2+L:4+R:8 R:8 | L:2+L:4 R:8 | L:2+L:4+R:8 R:8",
      "L:2+L:4+R:8 R:8 | L:2+L:4 R:8 | L:2+L:4+R:8 R:8 | L:2+L:4 R:8 | L:2+L:4+R:8 R:8"
    ]
  },
  {
    "name": "26. Malte Marten – Favorite Pattern: wariacja 9→8, 7→9, 8→6 (5:19)",
    "fam": "Test 1:1 YT",
    "lvl": 2,
    "bpm": 84,
    "beats": 5,
    "spb": 2,
    "mode12": false,
    "src": "https://www.youtube.com/watch?v=WDfrrr912dw&t=319s",
    "desc": "100% dosłowne (5:54–6:24): tylko ostatnie uderzenie prawej ręki w każdym takcie zmienia nutę: 9→8, 7→9, 8→6, 8→6.",
    "bars": [
      "L:4+L:6+R:9 R:9 | L:4+L:6 R:9 | L:4+L:6+R:9 R:9 | L:4+L:6 R:9 | L:4+L:6+R:9 R:8",
      "L:1+L:3+R:7 R:7 | L:1+L:3 R:7 | L:1+L:3+R:7 R:7 | L:1+L:3 R:7 | L:1+L:3+R:7 R:9",
      "L:2+L:4+R:8 R:8 | L:2+L:4 R:8 | L:2+L:4+R:8 R:8 | L:2+L:4 R:8 | L:2+L:4+R:8 R:6",
      "L:2+L:4+R:8 R:8 | L:2+L:4 R:8 | L:2+L:4+R:8 R:8 | L:2+L:4 R:8 | L:2+L:4+R:8 R:6"
    ]
  },
  {
    "name": "27. Mark Perry – Arpeggios Both Handed: double strokes (0:57)",
    "fam": "Test 1:1 YT",
    "lvl": 2,
    "bpm": 76,
    "beats": 4,
    "spb": 2,
    "mode12": false,
    "src": "https://www.youtube.com/watch?v=MQeEVRHApO0&t=57s",
    "desc": "100% dosłowne (0:57–2:18): akord 1 R:1 L:4 L:6 R:8 i powrót (double stroke L); akord 2 L:1 R:3 R:5 L:8 i powrót (double stroke R).",
    "bars": [
      "R:1 L:4 | L:6 R:8 | R:8 L:6 | L:4 R:1",
      "R:1 L:4 | L:6 R:8 | R:8 L:6 | L:4 R:1",
      "L:1 R:3 | R:5 L:8 | L:8 R:5 | R:3 L:1",
      "L:1 R:3 | R:5 L:8 | L:8 R:5 | R:3 L:1"
    ]
  },
  {
    "name": "28. Mark Perry – The Groovy Turtle 1:1 (1:07)",
    "fam": "Test 1:1 YT",
    "lvl": 2,
    "bpm": 78,
    "beats": 2,
    "spb": 3,
    "mode12": false,
    "src": "https://www.youtube.com/watch?v=a1LkxK17WmA&t=67s",
    "desc": "100% dosłowne (1:07–4:45): 6-sylabowa fraza „This is the turtle groove” = akord → R:D → L:muted D → R:tak → L:D → R:D na (1,4,6), (1,3,5), (4,6,8).",
    "bars": [
      "R:1+L:4+L:6 R:D L:Dg | R:Ds L:D R:D",
      "L:1+R:3+R:5 R:D L:Dg | R:Ds L:D R:D",
      "L:4+L:6+L:8 R:D L:Dg | R:Ds L:D R:D",
      "L:1+R:3+R:5 R:D L:Dg | R:Ds L:D R:D"
    ]
  },
  {
    "name": "29. Amy Naylor – Pattern 4a: Flow State Paradiddle (17:49)",
    "fam": "Test 1:1 YT",
    "lvl": 2,
    "bpm": 84,
    "beats": 4,
    "spb": 2,
    "mode12": false,
    "src": "https://www.youtube.com/watch?v=-lLZ6Z_-6QE&t=1069s",
    "desc": "100% dosłowne (17:52–19:11): paradiddle R-L-R-R-L-R-L-L = R:D L:1 R:5 R:5 | L:1 R:D L:6 L:6.",
    "bars": [
      "R:D L:1 | R:5 R:5 | L:1 R:D | L:6 L:6",
      "R:D L:1 | R:5 R:5 | L:1 R:D | L:6 L:6",
      "R:D L:1 | R:5 R:5 | L:1 R:D | L:6 L:6",
      "R:D L:1 | R:5 R:5 | L:1 R:D | L:6 L:6"
    ]
  },
  {
    "name": "30. Amy Naylor – Pattern 4b: Paradiddle v1 + v2 (20:56)",
    "fam": "Test 1:1 YT",
    "lvl": 2,
    "bpm": 88,
    "beats": 4,
    "spb": 2,
    "mode12": false,
    "src": "https://www.youtube.com/watch?v=-lLZ6Z_-6QE&t=1256s",
    "desc": "100% dosłowne (20:56–23:16): 2× D-1-5-5-1-D-6-6, potem 2× D-2-7-7-2-D-6-6.",
    "bars": [
      "R:D L:1 | R:5 R:5 | L:1 R:D | L:6 L:6",
      "R:D L:1 | R:5 R:5 | L:1 R:D | L:6 L:6",
      "R:D L:2 | R:7 R:7 | L:2 R:D | L:6 L:6",
      "R:D L:2 | R:7 R:7 | L:2 R:D | L:6 L:6"
    ]
  },
  {
    "name": "31. Amy Naylor – Pattern 5: Hope (24:10)",
    "fam": "Test 1:1 YT",
    "lvl": 2,
    "bpm": 78,
    "beats": 4,
    "spb": 2,
    "mode12": false,
    "src": "https://www.youtube.com/watch?v=-lLZ6Z_-6QE&t=1450s",
    "desc": "100% dosłowne (24:34–31:48): każdy motyw ×2: Dm (R1+L4)+5,6 → F (R3+L6)+7,8 → Am (L3+R5)+8,7 → Bb (R2+L4)+7,6.",
    "bars": [
      "R:1+L:4 - | R:5 L:6 | R:1+L:4 - | R:5 L:6",
      "R:3+L:6 - | R:7 L:8 | R:3+L:6 - | R:7 L:8",
      "L:3+R:5 - | L:8 R:7 | L:3+R:5 - | L:8 R:7",
      "R:2+L:4 - | R:7 L:6 | R:2+L:4 - | R:7 L:6"
    ]
  },
  {
    "name": "32. Amy Naylor – Here Now Cz. 2: Groove i bas 1–2–3–4 (5:22)",
    "fam": "Test 1:1 YT",
    "lvl": 2,
    "bpm": 76,
    "beats": 4,
    "spb": 2,
    "mode12": false,
    "src": "https://www.youtube.com/watch?v=x5fT8mxCSOE&t=322s",
    "desc": "100% dosłowne (5:50–10:05): prawa Ding(1), Ding(2&), Tak(4); lewa 1(1), 2(3), 3(4). Takty 3–4 dodają L:4 na „&” po każdym basie.",
    "bars": [
      "R:D+L:1 - | - R:D | L:2 - | R:Ds+L:3 -",
      "R:D+L:1 - | - R:D | L:2 - | R:Ds+L:3 -",
      "R:D+L:1 L:4 | - R:D | L:2 L:4 | R:Ds+L:3 L:4",
      "R:D+L:1 L:4 | - R:D | L:2 L:4 | R:Ds+L:3 L:4"
    ]
  },
  {
    "name": "33. Amy Naylor – Pattern 1: Keep Flowing 3-3-3-3-4 (0:00)",
    "fam": "Test 1:1 YT",
    "lvl": 3,
    "bpm": 80,
    "beats": 4,
    "spb": 4,
    "mode12": false,
    "src": "https://www.youtube.com/watch?v=-lLZ6Z_-6QE&t=0s",
    "desc": "100% dosłowne (0:18–3:46): 3+3+3+3+4 = 16 szesnastek w 4/4 na trójkącie D, 1, 3 + „tak – pauza – 2 ghosty (R-R-L)”.",
    "bars": [
      "R:1 L:3 R:D L:1 | R:3 L:D R:1 L:3 | R:D L:1 R:3 L:D | R:1s - R:3g L:Dg",
      "R:1 L:3 R:D L:1 | R:3 L:D R:1 L:3 | R:D L:1 R:3 L:D | R:1s - R:3g L:Dg",
      "R:1 L:3 R:D L:1 | R:3 L:D R:1 L:3 | R:D L:1 R:3 L:D | R:1s - R:3g L:Dg",
      "R:1 L:3 R:D L:1 | R:3 L:D R:1 L:3 | R:D L:1 R:3 L:D | R:1s - R:3g L:Dg"
    ]
  },
  {
    "name": "34. Amy Naylor – Day 6: Balance triole (0:28)",
    "fam": "Test 1:1 YT",
    "lvl": 3,
    "bpm": 76,
    "beats": 2,
    "spb": 3,
    "mode12": false,
    "src": "https://www.youtube.com/watch?v=dkkYxeD4oCI&t=28s",
    "desc": "100% dosłowne (0:28–4:02): triole A (L2-L4-R5-R5-L4-L2) ↔ B (R1-R3-L4-L4-R3-R1) + wariacja 1-3-4-5-4-3 w takcie 8.",
    "bars": [
      "L:2 L:4 R:5 | R:5 L:4 L:2",
      "L:2 L:4 R:5 | R:5 L:4 L:2",
      "R:1 R:3 L:4 | L:4 R:3 R:1",
      "R:1 R:3 L:4 | L:4 R:3 R:1",
      "L:2 L:4 R:5 | R:5 L:4 L:2",
      "R:1 R:3 L:4 | L:4 R:3 R:1",
      "R:1 R:3 L:4 | L:4 R:3 R:1",
      "R:1 R:3 L:4 | R:5 L:4 R:3"
    ]
  },
  {
    "name": "35. Amy Naylor – Day 9: Empty The Mind triole 4-3-2-5-2-3 (2:23)",
    "fam": "Test 1:1 YT",
    "lvl": 3,
    "bpm": 78,
    "beats": 2,
    "spb": 3,
    "mode12": false,
    "src": "https://www.youtube.com/watch?v=LkKed8FHMWw&t=143s",
    "desc": "100% dosłowne (2:23–3:17): naprzemienne triole L-R-L-R-L-R na polach 4-3-2-5-2-3.",
    "bars": [
      "L:4 R:3 L:2 | R:5 L:2 R:3",
      "L:4 R:3 L:2 | R:5 L:2 R:3",
      "L:4 R:3 L:2 | R:5 L:2 R:3",
      "L:4 R:3 L:2 | R:5 L:2 R:3"
    ]
  },
  {
    "name": "36. Amy Naylor – Polirytmia 2:3 (RH: D-3-5 vs LH: 1-4) (0:40)",
    "fam": "Test 1:1 YT",
    "lvl": 3,
    "bpm": 72,
    "beats": 2,
    "spb": 3,
    "mode12": false,
    "src": "https://www.youtube.com/watch?v=pNdDC7Bqx3I&t=40s",
    "desc": "100% dosłowne (0:40–3:32): dokładna polirytmia 2 na 3 („nice cup of tea” = both-R-L-R): RH gra trójki D-3-5, LH gra dwójki 1-4.",
    "bars": [
      "R:D+L:1 - R:3 | L:4 R:5 -",
      "R:D+L:1 - R:3 | L:4 R:5 -",
      "R:D+L:1 - R:3 | L:4 R:5 -",
      "R:D+L:1 - R:3 | L:4 R:5 -"
    ]
  },
  {
    "name": "37. Amy Naylor – Polirytmia 3:4 (RH: Ding/Tak vs LH: 4-6-8-6) (15:29)",
    "fam": "Test 1:1 YT",
    "lvl": 3,
    "bpm": 72,
    "beats": 3,
    "spb": 4,
    "mode12": false,
    "src": "https://www.youtube.com/watch?v=pNdDC7Bqx3I&t=929s",
    "desc": "100% dosłowne (15:29–19:01): dokładna polirytmia 3 na 4 (12 kroków): RH naprzemiennie Ding/Tak w trójkach (0,4,8), LH w czwórkach 4-6-8-6 (0,3,6,9).",
    "bars": [
      "R:D+L:4 - - L:6 | R:Ds - L:8 - | R:D L:6 - -",
      "R:Ds+L:4 - - L:6 | R:D - L:8 - | R:Ds L:6 - -",
      "R:D+L:4 - - L:6 | R:Ds - L:8 - | R:D L:6 - -",
      "R:Ds+L:4 - - L:6 | R:D - L:8 - | R:Ds L:6 - -"
    ]
  },
  {
    "name": "38. Amy Naylor – Polirytmia 3:4 zamiana (LH: Ding/Tak vs RH: 3-5-7-5) (17:22)",
    "fam": "Test 1:1 YT",
    "lvl": 3,
    "bpm": 72,
    "beats": 3,
    "spb": 4,
    "mode12": false,
    "src": "https://www.youtube.com/watch?v=pNdDC7Bqx3I&t=1042s",
    "desc": "100% dosłowne (17:22–20:12): zamiana rąk w 3 na 4: LH gra Ding/Tak w trójkach (0,4,8), RH gra 3-5-7-5 w czwórkach (0,3,6,9).",
    "bars": [
      "L:D+R:3 - - R:5 | L:Ds - R:7 - | L:D R:5 - -",
      "L:Ds+R:3 - - R:5 | L:D - R:7 - | L:Ds R:5 - -",
      "L:D+R:3 - - R:5 | L:Ds - R:7 - | L:D R:5 - -",
      "L:Ds+R:3 - - R:5 | L:D - R:7 - | L:Ds R:5 - -"
    ]
  },
  {
    "name": "39. Amy Naylor – Here Now Cz. 3: Mostek Paradiddle 1&4 (13:35)",
    "fam": "Test 1:1 YT",
    "lvl": 3,
    "bpm": 84,
    "beats": 4,
    "spb": 4,
    "mode12": false,
    "src": "https://www.youtube.com/watch?v=x5fT8mxCSOE&t=815s",
    "desc": "100% dosłowne (13:35–17:52): mostek double-time: paradiddle R-L-R-R-L-R-L-L na R:1 i L:4 (w 4. takcie 3× paradiddle + finałowe L:4).",
    "bars": [
      "R:1 L:4 R:1 R:1 | L:4 R:1 L:4 L:4 | R:1 L:4 R:1 R:1 | L:4 R:1 L:4 L:4",
      "R:1 L:4 R:1 R:1 | L:4 R:1 L:4 L:4 | R:1 L:4 R:1 R:1 | L:4 R:1 L:4 L:4",
      "R:1 L:4 R:1 R:1 | L:4 R:1 L:4 L:4 | R:1 L:4 R:1 R:1 | L:4 R:1 L:4 L:4",
      "R:1 L:4 R:1 R:1 | L:4 R:1 L:4 L:4 | R:1 L:4 R:1 R:1 | L:4 - - -"
    ]
  },
  {
    "name": "40. David Kuckhermann – Backbeat Melodia 5-6/7-8/7-6/5-4 (4:09)",
    "fam": "Test 1:1 YT",
    "lvl": 3,
    "bpm": 84,
    "beats": 4,
    "spb": 4,
    "mode12": false,
    "src": "https://www.youtube.com/watch?v=KJxG-p_iySM&t=249s",
    "desc": "100% dosłowne Step 5 (4:09–5:25): 4-taktowy backbeat z melodią na ostatnich 2 szesnastkach każdego taktu: 5-6 → 7-8 → 7-6 → 5-4.",
    "bars": [
      "R:D L:4g R:1g L:4g | R:5s L:4g R:1g L:4g | R:1g L:4s R:1g L:D | R:5s L:4g R:5 L:6",
      "R:D L:4g R:1g L:4g | R:5s L:4g R:1g L:4g | R:1g L:4s R:1g L:D | R:5s L:4g R:7 L:8",
      "R:D L:4g R:1g L:4g | R:5s L:4g R:1g L:4g | R:1g L:4s R:1g L:D | R:5s L:4g R:7 L:6",
      "R:D L:4g R:1g L:4g | R:5s L:4g R:1g L:4g | R:1g L:4s R:1g L:D | R:5s L:4g R:5 L:4"
    ]
  },
  {
    "name": "01. Uderzenie i puls na Dingu (4/4)",
    "fam": "Wymyślone Neo – YT-01: Podstawy D Kurd (Mark Perry)",
    "lvl": 1,
    "bpm": 66,
    "beats": 4,
    "spb": 2,
    "mode12": false,
    "src": "https://www.youtube.com/watch?v=rqXkzD3vAEU",
    "desc": "Spokojny puls w 4/4 na Dingu z dodawaniem dolnych pól 1 (A3) i 2 (Bb3) — adaptacja pod D Kurd 9+1.",
    "bars": [
      "R:D - | R:D - | R:D - | R:D -",
      "R:D - | R:1 - | R:D - | L:2 -",
      "R:D - | R:1 - | R:D - | R:3 -",
      "R:D - | L:2 - | R:1 - | R:D -"
    ]
  },
  {
    "name": "02. Gra w górę i w dół skali D Kurd",
    "fam": "Wymyślone Neo – YT-01: Podstawy D Kurd (Mark Perry)",
    "lvl": 1,
    "bpm": 72,
    "beats": 4,
    "spb": 2,
    "mode12": false,
    "src": "https://www.youtube.com/watch?v=Ow2u15MoIUE",
    "desc": "Równe przejście naprzemiennymi rękami od Dinga aż do pola 9 (C5) i powrót w dół — adaptacja pod D Kurd 9+1.",
    "bars": [
      "R:D - | R:1 - | L:2 - | R:3 -",
      "L:4 - | R:5 - | L:6 - | R:7 -",
      "L:8 - | R:9 - | L:8 - | R:7 -",
      "L:6 - | R:5 - | L:4 - | R:1 -"
    ]
  },
  {
    "name": "03. Arpeggia jedną ręką",
    "fam": "Wymyślone Neo – YT-01: Podstawy D Kurd (Mark Perry)",
    "lvl": 1,
    "bpm": 76,
    "beats": 4,
    "spb": 2,
    "mode12": false,
    "src": "https://www.youtube.com/watch?v=3ToFoDDxqZI",
    "desc": "Rozłożone akordy grane kolejno jedną dłonią (najpierw prawa, potem lewa) z czasem na wybrzmienie — adaptacja pod D Kurd 9+1.",
    "bars": [
      "R:D - | R:1 - | R:3 - | R:5 -",
      "R:7 - | R:5 - | R:3 - | R:1 -",
      "L:2 - | L:4 - | L:6 - | L:8 -",
      "L:6 - | L:4 - | L:2 - | R:D -"
    ]
  },
  {
    "name": "04. Arpeggia obiema rękami",
    "fam": "Wymyślone Neo – YT-01: Podstawy D Kurd (Mark Perry)",
    "lvl": 2,
    "bpm": 80,
    "beats": 4,
    "spb": 2,
    "mode12": false,
    "src": "https://www.youtube.com/watch?v=MQeEVRHApO0",
    "desc": "Płynne arpeggia dzielone między lewą i prawą rękę po akordach Dm, Bb, C i Am — adaptacja pod D Kurd 9+1.",
    "bars": [
      "R:D R:1 | L:4 L:6 | L:8 L:6 | L:4 R:1",
      "L:2 L:4 | L:6 R:7 | L:8 R:7 | L:6 L:4",
      "R:3 R:5 | R:7 R:9 | L:8 R:7 | R:5 R:3",
      "R:1 R:3 | R:5 L:8 | R:5 R:3 | R:D -"
    ]
  },
  {
    "name": "05. The Groovy Turtle",
    "fam": "Wymyślone Neo – YT-01: Podstawy D Kurd (Mark Perry)",
    "lvl": 2,
    "bpm": 84,
    "beats": 4,
    "spb": 4,
    "mode12": false,
    "src": "https://www.youtube.com/watch?v=a1LkxK17WmA",
    "desc": "Kołyszący groove Marka Perry'ego łączący stały bas D/1/2 z płynnym ruchem na polach 4–8 — adaptacja pod D Kurd 9+1.",
    "bars": [
      "R:D - L:4 - | R:1 - L:6 R:5 | - L:4 R:1 - | L:6 - R:5 -",
      "R:D - L:4 - | R:1 - L:8 R:7 | - L:6 R:5 - | L:4 - R:1 -",
      "L:2 - R:3 - | L:4 - R:7 L:6 | - R:5 L:4 - | R:3 - L:2 -",
      "R:D - L:4 R:1 | L:6 - R:7 L:8 | - L:6 R:5 L:4 | R:3 - R:1 -"
    ]
  },
  {
    "name": "06. Motyw Interstellar (3/4)",
    "fam": "Wymyślone Neo – YT-01: Podstawy D Kurd (Mark Perry)",
    "lvl": 2,
    "bpm": 96,
    "beats": 3,
    "spb": 2,
    "mode12": false,
    "src": "https://www.youtube.com/watch?v=FrfIS9VJZa4",
    "desc": "Hipnotyczny walc w 3/4 oparty na powtarzanym arpeggio ze zmianą basu 1 → 2 → 3 → D — adaptacja pod D Kurd 9+1.",
    "bars": [
      "R:1 L:8 | R:1 L:8 | R:1 L:8",
      "L:2 L:8 | L:2 L:8 | L:2 L:8",
      "R:3 L:8 | R:3 L:8 | R:3 L:8",
      "R:D L:8 | R:5 L:8 | R:1 L:4"
    ]
  },
  {
    "name": "01. Puls: miary i przedtakty (Beats & Offbeats)",
    "fam": "Wymyślone Neo – YT-02: Handpan Fundamentals (Rosie Bergonzi)",
    "lvl": 1,
    "bpm": 70,
    "beats": 4,
    "spb": 2,
    "mode12": false,
    "src": "https://www.youtube.com/watch?v=LswyCTXMoo0",
    "desc": "Odróżnienie mocnych miar (1–4) od słabych ósemek „i” (offbeats) na Dingu i dolnych polach — adaptacja pod D Kurd 9+1.",
    "bars": [
      "R:D - | R:1 - | R:D - | R:1 -",
      "R:D L:4 | R:1 L:4 | R:D L:4 | R:1 -",
      "R:D - | L:2 R:3 | R:D - | R:3 L:4",
      "R:D L:4 | R:1 L:2 | R:3 L:4 | R:1 -"
    ]
  },
  {
    "name": "02. Trening 1: Beats & Offbeats",
    "fam": "Wymyślone Neo – YT-02: Handpan Fundamentals (Rosie Bergonzi)",
    "lvl": 1,
    "bpm": 76,
    "beats": 4,
    "spb": 2,
    "mode12": false,
    "src": "https://www.youtube.com/watch?v=CFQHuV16IIQ",
    "desc": "Ćwiczenie naprzemiennego stawiania nut na miarę i na „i” w równym tempie — adaptacja pod D Kurd 9+1.",
    "bars": [
      "R:D L:4 | - R:1 | R:D L:4 | R:1 -",
      "L:2 R:5 | - L:4 | L:2 R:5 | L:4 -",
      "R:3 L:6 | - R:5 | R:3 L:6 | R:5 -",
      "R:D L:4 | - R:5 | L:4 R:3 | R:1 -"
    ]
  },
  {
    "name": "03. Szesnastki: wprowadzenie (Semiquavers)",
    "fam": "Wymyślone Neo – YT-02: Handpan Fundamentals (Rosie Bergonzi)",
    "lvl": 1,
    "bpm": 72,
    "beats": 4,
    "spb": 4,
    "mode12": false,
    "src": "https://www.youtube.com/watch?v=5co6QkprV8U",
    "desc": "Pierwsze wyczucie podziału 1-e-i-a (szesnastki) z długimi pauzami dla kontroli równego tempa — adaptacja pod D Kurd 9+1.",
    "bars": [
      "R:D - - - | R:1 L:4 R:1 - | R:D - - - | L:2 R:3 L:4 -",
      "R:D - - - | L:4 R:5 L:6 - | R:D - - - | R:5 L:4 R:3 -",
      "R:D - L:4 - | R:1 L:4 R:5 - | R:D - L:2 - | R:3 L:4 R:1 -",
      "R:D L:4 R:1 L:4 | R:5 - - - | L:4 R:3 L:2 R:1 | R:D - - -"
    ]
  },
  {
    "name": "04. Trening 2: Szesnastki (Say and Play)",
    "fam": "Wymyślone Neo – YT-02: Handpan Fundamentals (Rosie Bergonzi)",
    "lvl": 2,
    "bpm": 78,
    "beats": 4,
    "spb": 4,
    "mode12": false,
    "src": "https://www.youtube.com/watch?v=LVZKzCMNodY",
    "desc": "Utrwalenie równych grup czterech szesnastek w połączeniu z oddechem na końcówkach fraz — adaptacja pod D Kurd 9+1.",
    "bars": [
      "R:D L:4 R:1 L:4 | R:5 - L:6 - | R:D L:4 R:1 L:4 | R:3 - L:2 -",
      "R:D L:2 R:3 L:4 | R:5 - L:4 - | R:D L:6 R:5 L:4 | R:1 - - -",
      "L:2 R:3 L:4 R:5 | L:6 - R:7 - | L:6 R:5 L:4 R:3 | L:2 - - -",
      "R:D L:4 R:5 L:6 | R:7 - L:8 - | L:6 R:5 L:4 R:3 | R:1 - R:D -"
    ]
  },
  {
    "name": "05. Wprowadzenie do akcentów",
    "fam": "Wymyślone Neo – YT-02: Handpan Fundamentals (Rosie Bergonzi)",
    "lvl": 2,
    "bpm": 80,
    "beats": 4,
    "spb": 4,
    "mode12": false,
    "src": "https://www.youtube.com/watch?v=vg7z07dej1A",
    "desc": "Kontrast między głośnymi akcentami (normal) a cichym tłem (ghost notes) w równym przebiegu — adaptacja pod D Kurd 9+1.",
    "bars": [
      "R:D L:4g R:1g L:4g | R:5 L:4g R:1g L:4g | R:D L:4g R:1g L:4g | R:3 L:2g R:1g L:4g",
      "L:2 R:3g L:4g R:5g | L:6 R:5g L:4g R:3g | L:2 R:3g L:4g R:5g | R:7 L:6g R:5g L:4g",
      "R:3 L:4g R:5g L:6g | R:7 L:6g R:5g L:4g | R:3 L:4g R:5g L:6g | R:9 L:8g R:7g R:5g",
      "R:D L:4g R:1g L:4g | R:5 L:6g R:7g L:8g | R:5 L:4g R:3g L:2g | R:1 - - -"
    ]
  },
  {
    "name": "06. Ghost Notes (ciche nuty)",
    "fam": "Wymyślone Neo – YT-02: Handpan Fundamentals (Rosie Bergonzi)",
    "lvl": 2,
    "bpm": 82,
    "beats": 4,
    "spb": 4,
    "mode12": false,
    "src": "https://www.youtube.com/watch?v=mYuWNbYOBF4",
    "desc": "Wypełnianie przestrzeni miękkimi uderzeniami ghost (g) między wyraźnymi dźwiękami melodii — adaptacja pod D Kurd 9+1.",
    "bars": [
      "R:D - L:4g R:1g | L:6 - R:5g L:4g | R:D - L:4g R:1g | R:5 - L:4g R:3g",
      "L:2 - R:3g L:4g | R:7 - L:6g R:5g | L:2 - R:3g L:4g | L:6 - R:5g L:4g",
      "R:3 - L:4g R:5g | R:9 - L:8g R:7g | R:3 - L:4g R:5g | R:7 - L:6g R:5g",
      "R:D - L:4g R:1g | L:8 - R:7g L:6g | R:5 - L:4g R:3g | R:1 - - -"
    ]
  },
  {
    "name": "07. Tłumienie i slapy (Muting Strokes)",
    "fam": "Wymyślone Neo – YT-02: Handpan Fundamentals (Rosie Bergonzi)",
    "lvl": 2,
    "bpm": 82,
    "beats": 4,
    "spb": 4,
    "mode12": false,
    "src": "https://www.youtube.com/watch?v=7bWWEzjNHlk",
    "desc": "Łączenie krótkich, tłumionych uderzeń slap (s) z otwartym brzmieniem Dinga i pierścienia — adaptacja pod D Kurd 9+1.",
    "bars": [
      "R:D - L:4g - | R:5s - L:4g R:1 | R:D - L:4g - | R:5s - L:6g -",
      "R:D - L:2g - | R:5s - L:4g R:3 | R:D - L:2g - | L:4s - R:3g -",
      "R:D - L:4g R:1 | R:5s - L:6g - | R:D - R:7g - | L:8s - R:7g R:5",
      "R:D - L:4g - | R:5s - L:4g R:3 | L:2 - R:1 - | L:4s - R:1g -"
    ]
  },
  {
    "name": "08. Melodyczne tłumienie (Melodic Muting)",
    "fam": "Wymyślone Neo – YT-02: Handpan Fundamentals (Rosie Bergonzi)",
    "lvl": 2,
    "bpm": 84,
    "beats": 4,
    "spb": 4,
    "mode12": false,
    "src": "https://www.youtube.com/watch?v=UbW5qj8TUlE",
    "desc": "Krótkie perkusyjne slapy (s) wplecione w płynną linię melodyczną na polach 4–8 — adaptacja pod D Kurd 9+1.",
    "bars": [
      "R:D - L:4 - | R:5s - L:6 R:5 | - L:4 R:1 - | L:4s - R:3 -",
      "R:D - L:4 - | R:7s - L:8 R:7 | - L:6 R:5 - | L:4s - R:1 -",
      "L:2 - R:3 - | L:4s - R:5 L:6 | - R:7 L:6 - | R:5s - L:4 -",
      "R:D - L:6 R:5 | R:7s - L:8 R:9 | L:8 - R:7 L:6 | R:5s - L:4 -"
    ]
  },
  {
    "name": "09. Rytm Clave (z Amy Naylor)",
    "fam": "Wymyślone Neo – YT-02: Handpan Fundamentals (Rosie Bergonzi)",
    "lvl": 2,
    "bpm": 88,
    "beats": 4,
    "spb": 2,
    "mode12": false,
    "src": "https://www.youtube.com/watch?v=n-WHF-IvW_A",
    "desc": "Słynny szkielet Son Clave (3-2) przeniesiony na handpan z melodią wokół akordów Dm–Bb–C — adaptacja pod D Kurd 9+1.",
    "bars": [
      "R:D - | - L:4 | - - | R:5 -",
      "- - | L:6 - | - - | R:5 -",
      "L:2 - | - L:4 | - - | R:7 -",
      "- - | L:6 - | R:3 - | R:1 -"
    ]
  },
  {
    "name": "10. Technika Split Hand & 6/8 Play-Along",
    "fam": "Wymyślone Neo – YT-02: Handpan Fundamentals (Rosie Bergonzi)",
    "lvl": 3,
    "bpm": 84,
    "beats": 2,
    "spb": 3,
    "mode12": false,
    "src": "https://www.youtube.com/watch?v=DWwEO0a0PPI",
    "desc": "Taneczny play-along 6/8 z szybkimi zmianami akordów Dm, Am, Bb i C — adaptacja pod D Kurd 9+1.",
    "bars": [
      "R:D+L:4 R:1 L:6 | R:5 L:4 R:1",
      "R:D+L:4 R:1 L:8 | R:7 L:6 L:4",
      "R:1+R:5 R:3 L:8 | R:9 L:8 R:5",
      "R:1+R:5 R:3 L:6 | R:5 R:3 R:1",
      "L:2+L:6 L:4 R:7 | L:8 R:7 L:6",
      "L:2+L:4 R:3 L:6 | R:5 L:4 L:2",
      "R:3+R:7 R:5 R:9 | L:8 R:7 R:5",
      "R:D+L:4 R:1 L:6 | R:5 L:4 R:D"
    ]
  },
  {
    "name": "01. Podstawy rytmu na 8 (8 Count Intro)",
    "fam": "Wymyślone Neo – YT-03: Kurs 4/4 i rytmy (Handpan 360)",
    "lvl": 1,
    "bpm": 68,
    "beats": 4,
    "spb": 2,
    "mode12": false,
    "src": "https://www.youtube.com/watch?v=MU4C2lFw2E4",
    "desc": "Liczenie do 8 (cztery miary z ósemkami) i pewne stawianie uderzeń na wybranych pozycjach — adaptacja pod D Kurd 9+1.",
    "bars": [
      "R:D - | R:1 - | L:2 - | R:3 -",
      "R:D - | R:1 L:4 | R:D - | L:4 -",
      "R:D R:1 | L:2 - | R:3 L:4 | R:1 -",
      "R:D - | L:2 R:3 | L:4 R:5 | L:4 -"
    ]
  },
  {
    "name": "02. Skala i ćwiczenie nr 1",
    "fam": "Wymyślone Neo – YT-03: Kurs 4/4 i rytmy (Handpan 360)",
    "lvl": 1,
    "bpm": 74,
    "beats": 4,
    "spb": 2,
    "mode12": false,
    "src": "https://www.youtube.com/watch?v=WpHT5UB5qJw",
    "desc": "Płynne poruszanie się sąsiednimi stopniami skali D Kurd dla równego brzmienia każdej nuty — adaptacja pod D Kurd 9+1.",
    "bars": [
      "R:D R:1 | L:2 R:3 | L:4 - | R:3 -",
      "R:1 L:2 | R:3 L:4 | R:5 - | L:4 -",
      "R:3 L:4 | R:5 L:6 | R:7 - | L:6 -",
      "R:5 L:6 | R:7 L:8 | R:9 L:8 | R:7 -"
    ]
  },
  {
    "name": "03. Proste groove'y 4/4 – Cz. 1 (Rhythm & Fills)",
    "fam": "Wymyślone Neo – YT-03: Kurs 4/4 i rytmy (Handpan 360)",
    "lvl": 1,
    "bpm": 78,
    "beats": 4,
    "spb": 2,
    "mode12": false,
    "src": "https://www.youtube.com/watch?v=Pvcj728n9b4",
    "desc": "Podstawowy groove 4/4 z krótkim przejściem (fill) w czwartym takcie — adaptacja pod D Kurd 9+1.",
    "bars": [
      "R:D - | L:4s - | R:1 L:2 | R:3 -",
      "R:D - | L:4s - | R:1 L:4 | R:5 -",
      "R:D - | L:4s - | L:6 R:5 | L:4 -",
      "R:D L:2 | R:3 L:4 | R:5 L:6 | R:5 R:3"
    ]
  },
  {
    "name": "04. Rytmy 4/4 – Cz. 2 (Up-Beat Accents)",
    "fam": "Wymyślone Neo – YT-03: Kurs 4/4 i rytmy (Handpan 360)",
    "lvl": 2,
    "bpm": 82,
    "beats": 4,
    "spb": 2,
    "mode12": false,
    "src": "https://www.youtube.com/watch?v=L7s_v70-Mtg",
    "desc": "Akcentowanie słabych części taktu („i”) nad pulsującym basem — adaptacja pod D Kurd 9+1.",
    "bars": [
      "R:D L:4 | R:1g L:6 | R:D R:5 | R:1g L:4",
      "L:2 R:5 | R:3g L:6 | L:2 R:7 | R:3g L:4",
      "R:3 L:6 | R:5g R:7 | R:3 R:9 | L:8g R:7",
      "R:D L:4 | R:1g L:6 | R:5 L:4 | R:3 R:1"
    ]
  },
  {
    "name": "05. Ozdobnik rytmiczny 3-3-2 (Flourish)",
    "fam": "Wymyślone Neo – YT-03: Kurs 4/4 i rytmy (Handpan 360)",
    "lvl": 2,
    "bpm": 86,
    "beats": 4,
    "spb": 2,
    "mode12": false,
    "src": "https://www.youtube.com/watch?v=LhQyU452P_U",
    "desc": "Efektowny podział 3+3+2 z krótkim ozdobnikiem melodycznym na końcu taktu — adaptacja pod D Kurd 9+1.",
    "bars": [
      "R:D L:4g | R:1 L:6 | R:5g L:8 | R:7 L:6",
      "L:2 R:3g | L:4 L:6 | R:5g R:7 | L:6 L:4",
      "R:3 L:4g | R:5 R:7 | L:8g R:9 | L:8 R:7",
      "R:D L:4g | R:1 L:6 | R:5g L:4 | R:3 R:1"
    ]
  },
  {
    "name": "06. Uderzenie w krawędź (Shoulder Tone)",
    "fam": "Wymyślone Neo – YT-03: Kurs 4/4 i rytmy (Handpan 360)",
    "lvl": 2,
    "bpm": 84,
    "beats": 4,
    "spb": 4,
    "mode12": false,
    "src": "https://www.youtube.com/watch?v=SvR3c7XVflg",
    "desc": "Naprzemienne wykorzystywanie perkusyjnego uderzenia w bok/krawędź (slap, s) i śpiewnych nut melodii — adaptacja pod D Kurd 9+1.",
    "bars": [
      "R:D - L:4g - | R:5s - L:4g R:1 | L:6 - R:1g L:4 | R:5s - R:3g -",
      "R:D - L:2g - | R:5s - L:6g R:3 | R:7 - L:6g L:4 | R:5s - L:4g -",
      "R:D - L:4g R:1 | R:7s - L:8g L:6 | R:5 - L:4g R:3 | L:4s - R:1g -",
      "R:D - L:4g - | R:5s - L:6g R:7 | L:8 - R:5g L:4 | R:3s - R:1 -"
    ]
  },
  {
    "name": "07. Rytm 3 + Paradiddle",
    "fam": "Wymyślone Neo – YT-03: Kurs 4/4 i rytmy (Handpan 360)",
    "lvl": 3,
    "bpm": 88,
    "beats": 4,
    "spb": 4,
    "mode12": false,
    "src": "https://www.youtube.com/watch?v=OtPvAKOE_hg",
    "desc": "Połączenie grupy trójkowej z klasycznym paradiddlem (R-L-R-R / L-R-L-L) na D Kurd — adaptacja pod D Kurd 9+1.",
    "bars": [
      "R:D L:4 R:1 R:1 | L:6 R:5 L:4 L:4 | R:D L:4 R:5 R:5 | L:6 R:7 L:8 L:8",
      "L:2 R:3 L:4 L:4 | R:5 L:6 R:7 R:7 | L:2 R:3 L:4 L:4 | R:5 L:4 R:3 R:3",
      "R:3 L:4 R:5 R:5 | L:6 R:7 L:8 L:8 | R:9 L:8 R:7 R:7 | L:6 R:5 L:4 L:4",
      "R:D L:4 R:1 R:1 | L:6 R:5 L:4 L:4 | R:D L:2 R:3 R:3 | L:4 R:1 R:D -"
    ]
  },
  {
    "name": "01. Pierwszy rytm od zera",
    "fam": "Wymyślone Neo – YT-04: Kurs D Kurd od zera (Artemiy Starod)",
    "lvl": 1,
    "bpm": 68,
    "beats": 4,
    "spb": 2,
    "mode12": false,
    "src": "https://www.youtube.com/watch?v=O4uzdIrrYuw",
    "desc": "Pierwszy prosty groove na D Kurd z przestrzenią na wybrzmienie Dinga i dolnych pól — adaptacja pod D Kurd 9+1.",
    "bars": [
      "R:D - | L:2 - | R:1 - | L:4 -",
      "R:D - | R:3 - | L:2 - | R:1 -",
      "R:D - | L:4 - | R:3 - | L:2 -",
      "R:D - | L:2 R:3 | L:4 - | R:1 -"
    ]
  },
  {
    "name": "02. Akordy na D Kurd",
    "fam": "Wymyślone Neo – YT-04: Kurs D Kurd od zera (Artemiy Starod)",
    "lvl": 1,
    "bpm": 72,
    "beats": 4,
    "spb": 2,
    "mode12": false,
    "src": "https://www.youtube.com/watch?v=ip1NE3Szg8Y",
    "desc": "Podstawowe dwudźwięki R+L budujące akordy Dm, Bb, C i Am na D Kurd — adaptacja pod D Kurd 9+1.",
    "bars": [
      "R:D+L:4 - | R:1+L:6 - | L:4 - | R:1 -",
      "L:2+R:5 - | L:4+L:6 - | R:7 - | L:6 -",
      "R:3+R:7 - | R:5+R:9 - | L:8 - | R:7 -",
      "R:1+R:5 - | R:3+L:8 - | R:5 - | R:D -"
    ]
  },
  {
    "name": "03. Rytm afrykański – Cz. 1 (podstawa)",
    "fam": "Wymyślone Neo – YT-04: Kurs D Kurd od zera (Artemiy Starod)",
    "lvl": 2,
    "bpm": 80,
    "beats": 4,
    "spb": 3,
    "mode12": false,
    "src": "https://www.youtube.com/watch?v=6MG3RR5O7tQ",
    "desc": "Afrykańskie kołysanie trójkowe (12/8) oparte na głębokim Dingu i polach 1–4 — adaptacja pod D Kurd 9+1.",
    "bars": [
      "R:D - L:4 | R:1 - L:4 | R:D - L:6 | R:5 - L:4",
      "L:2 - R:3 | L:4 - R:3 | L:2 - R:7 | L:6 - L:4",
      "R:D - L:4 | R:1 - L:6 | R:5 - L:4 | R:3 - R:1",
      "R:D - L:4 | L:2 - R:3 | L:4 - R:5 | R:1 - -"
    ]
  },
  {
    "name": "04. Rytm afrykański – Cz. 2 (żywy groove)",
    "fam": "Wymyślone Neo – YT-04: Kurs D Kurd od zera (Artemiy Starod)",
    "lvl": 2,
    "bpm": 84,
    "beats": 4,
    "spb": 3,
    "mode12": false,
    "src": "https://www.youtube.com/watch?v=kETEwQxUXmU",
    "desc": "Dodanie cichych ghost notes (g) i slapów (s) nadających trójkowemu groove'owi puls — adaptacja pod D Kurd 9+1.",
    "bars": [
      "R:D L:4g R:1g | R:5s - L:4 | R:D L:4g R:1g | L:6 - R:5",
      "L:2 R:3g L:4g | R:7s - L:6 | L:2 R:3g L:4g | R:5 - L:4",
      "R:D L:4g R:1g | R:5s - L:6 | R:7 L:6g R:5g | L:4s - R:3",
      "R:D L:4g R:1g | R:5s - L:4 | L:2 R:3g R:1 | R:D - -"
    ]
  },
  {
    "name": "05. Rytm afrykański – Cz. 3 (finałowy rysunek)",
    "fam": "Wymyślone Neo – YT-04: Kurs D Kurd od zera (Artemiy Starod)",
    "lvl": 2,
    "bpm": 88,
    "beats": 4,
    "spb": 3,
    "mode12": false,
    "src": "https://www.youtube.com/watch?v=fxyzZQ5-z3g",
    "desc": "Pełny wzorzec afrykański z dwudźwiękami i szeroką melodią po górnych polach 6–9 — adaptacja pod D Kurd 9+1.",
    "bars": [
      "R:D+L:4 R:1g L:4g | R:5s L:6 R:1g | R:D L:6g R:5 | L:8s R:7 L:6",
      "L:2+R:5 R:3g L:4g | R:7s L:6 R:3g | L:2 L:4g R:5 | R:9s L:8 R:7",
      "R:3+R:7 R:5g L:6g | L:8s R:7 R:5g | R:3 R:5g R:7 | R:9s L:8 R:5",
      "R:D+L:4 R:1g L:4g | R:5s L:6 R:5 | L:4 R:3g L:2 | R:1s - -"
    ]
  },
  {
    "name": "06. Wschodni rytm Talla 8/8",
    "fam": "Wymyślone Neo – YT-04: Kurs D Kurd od zera (Artemiy Starod)",
    "lvl": 2,
    "bpm": 92,
    "beats": 4,
    "spb": 2,
    "mode12": false,
    "src": "https://www.youtube.com/watch?v=SVat8drBnWk",
    "desc": "Asymetryczny wschodni puls 3+3+2 / 2+2+2+2 przeniesiony na D Kurd z akcentem slapa — adaptacja pod D Kurd 9+1.",
    "bars": [
      "R:D L:4g | R:5s L:4g | R:1 L:6 | R:5s -",
      "R:D L:4g | R:5s L:6g | R:7 L:8 | R:5s -",
      "L:2 R:3g | L:4s R:5g | L:6 R:7 | L:4s -",
      "R:D L:4g | R:5s L:4g | R:3 L:2 | R:1s -"
    ]
  },
  {
    "name": "07. Improwizacja na D Kurd",
    "fam": "Wymyślone Neo – YT-04: Kurs D Kurd od zera (Artemiy Starod)",
    "lvl": 3,
    "bpm": 84,
    "beats": 4,
    "spb": 4,
    "mode12": false,
    "src": "https://www.youtube.com/watch?v=6KbkKjxnFYA",
    "desc": "Swobodna fraza improwizacyjna przechodząca przez akordy i kontrasty dynamiczne (ghost, akord, przestrzeń) — adaptacja pod D Kurd 9+1.",
    "bars": [
      "R:D+L:4 - L:4g R:1 | L:6 - R:5 - | L:8 - R:7 L:6 | R:5 - L:4g R:1",
      "L:2+R:5 - R:3g L:4 | R:7 - L:6 - | R:9 - L:8 R:7 | L:6 - L:4g L:2",
      "R:3+R:7 - R:5g R:7 | R:9 - L:8 - | R:7 - R:5 R:3 | R:5 - L:4g R:3",
      "R:D+L:4 - R:1 L:6 | R:5 - L:4 R:1 | R:D - - L:4g | R:D+L:8 - - -"
    ]
  },
  {
    "name": "01. Day 1: Relax + Flow",
    "fam": "Wymyślone Neo – YT-05: Handpanuary D Kurd (Amy Naylor)",
    "lvl": 1,
    "bpm": 68,
    "beats": 4,
    "spb": 2,
    "mode12": false,
    "src": "https://www.youtube.com/watch?v=v4UQTY9n44w",
    "desc": "Spokojny, odprężający przepływ po akordach Dm i Bb z długim wybrzmieniem — adaptacja pod D Kurd 9+1.",
    "bars": [
      "R:D - | R:1 L:4 | L:6 - | L:4 -",
      "L:2 - | L:4 L:6 | R:7 - | L:6 -",
      "R:D - | L:4 R:5 | L:6 - | R:5 -",
      "L:2 - | R:3 L:4 | R:1 - | R:D -"
    ]
  },
  {
    "name": "02. Day 2: Calm",
    "fam": "Wymyślone Neo – YT-05: Handpanuary D Kurd (Amy Naylor)",
    "lvl": 1,
    "bpm": 66,
    "beats": 4,
    "spb": 2,
    "mode12": false,
    "src": "https://www.youtube.com/watch?v=qoMQiXLuWFU",
    "desc": "Wyciszające, oszczędne frazy melodyczne skupione na miękkim dotyku — adaptacja pod D Kurd 9+1.",
    "bars": [
      "R:D - | - L:4 | R:5 - | - L:4",
      "R:3 - | - R:5 | L:6 - | - R:5",
      "L:2 - | - L:4 | R:3 - | - L:2",
      "R:D - | R:1 - | L:4 - | R:D -"
    ]
  },
  {
    "name": "03. Day 3: Stillness",
    "fam": "Wymyślone Neo – YT-05: Handpanuary D Kurd (Amy Naylor)",
    "lvl": 1,
    "bpm": 64,
    "beats": 4,
    "spb": 2,
    "mode12": false,
    "src": "https://www.youtube.com/watch?v=RCN3Wc2fQ0c",
    "desc": "Medytacyjna przestrzeń i pauzy pozwalające usłyszeć alikwoty hanga — adaptacja pod D Kurd 9+1.",
    "bars": [
      "R:D - | - - | L:4 - | R:1 -",
      "L:6 - | - - | R:5 - | L:4 -",
      "L:2 - | - - | R:3 - | L:4 -",
      "R:D - | - - | R:1 - | R:D -"
    ]
  },
  {
    "name": "04. Day 4: Creativity",
    "fam": "Wymyślone Neo – YT-05: Handpanuary D Kurd (Amy Naylor)",
    "lvl": 1,
    "bpm": 74,
    "beats": 4,
    "spb": 2,
    "mode12": false,
    "src": "https://www.youtube.com/watch?v=v4zC_oGNlEs",
    "desc": "Prosty motyw pytająco-odpowiadający z wyjściem na jaśniejsze pola 6, 7 i 8 — adaptacja pod D Kurd 9+1.",
    "bars": [
      "R:D R:1 | L:4 R:5 | L:6 - | L:4 -",
      "R:3 R:5 | R:7 L:8 | R:7 - | R:5 -",
      "L:2 L:4 | L:6 R:7 | L:6 - | L:4 -",
      "R:D R:1 | L:4 R:5 | L:4 R:3 | R:1 -"
    ]
  },
  {
    "name": "05. Day 5: Ease of Flow",
    "fam": "Wymyślone Neo – YT-05: Handpanuary D Kurd (Amy Naylor)",
    "lvl": 2,
    "bpm": 78,
    "beats": 4,
    "spb": 2,
    "mode12": false,
    "src": "https://www.youtube.com/watch?v=HQGJemIXKCo",
    "desc": "Ciągły, miękki przepływ ósemkowy łączący bas i środkowy pierścień bez zrywania tempa — adaptacja pod D Kurd 9+1.",
    "bars": [
      "R:D L:4 | R:1 L:6 | R:5 L:4 | R:1 -",
      "L:2 L:4 | R:3 L:6 | R:7 L:6 | L:4 -",
      "R:3 R:5 | L:4 R:7 | R:9 L:8 | R:7 -",
      "R:1 R:5 | R:3 L:6 | R:5 L:4 | R:D -"
    ]
  },
  {
    "name": "06. Day 6: Balance",
    "fam": "Wymyślone Neo – YT-05: Handpanuary D Kurd (Amy Naylor)",
    "lvl": 2,
    "bpm": 76,
    "beats": 2,
    "spb": 3,
    "mode12": false,
    "src": "https://www.youtube.com/watch?v=dkkYxeD4oCI",
    "desc": "Zrównoważone falowanie w metrum 6/8 z symetryczną pracą lewej i prawej dłoni — adaptacja pod D Kurd 9+1.",
    "bars": [
      "R:D L:4 R:1 | L:6 L:4 R:1",
      "R:D L:4 R:5 | L:6 L:4 R:1",
      "L:2 L:4 R:3 | L:6 L:4 R:3",
      "L:2 L:4 R:7 | L:6 L:4 R:3",
      "R:3 R:5 R:7 | R:9 R:7 R:5",
      "R:3 R:5 R:7 | L:6 R:5 R:3",
      "R:1 R:3 R:5 | L:8 R:5 R:3",
      "R:D L:4 R:1 | L:4 R:1 R:D"
    ]
  },
  {
    "name": "07. Day 7: Ease Tension",
    "fam": "Wymyślone Neo – YT-05: Handpanuary D Kurd (Amy Naylor)",
    "lvl": 2,
    "bpm": 74,
    "beats": 4,
    "spb": 2,
    "mode12": false,
    "src": "https://www.youtube.com/watch?v=Yi5uCMz3VjQ",
    "desc": "Ciepłe współbrzmienia R+L rozładowujące napięcie w progresji Dm → C → Bb → Dm — adaptacja pod D Kurd 9+1.",
    "bars": [
      "R:D+L:4 - | R:1 L:6 | R:5 L:4 | R:1 -",
      "R:3+R:7 - | R:5 R:9 | L:8 R:7 | R:5 -",
      "L:2+L:6 - | L:4 R:7 | L:6 L:4 | L:2 -",
      "R:D+L:4 - | R:1 L:6 | R:5 L:4 | R:D -"
    ]
  },
  {
    "name": "08. Day 8: Deep Focus",
    "fam": "Wymyślone Neo – YT-05: Handpanuary D Kurd (Amy Naylor)",
    "lvl": 2,
    "bpm": 80,
    "beats": 4,
    "spb": 4,
    "mode12": false,
    "src": "https://www.youtube.com/watch?v=1V1qTvRjaVI",
    "desc": "Hipnotyczny, skupiony ostinato w szesnastkach z cichymi ghost notes (g) — adaptacja pod D Kurd 9+1.",
    "bars": [
      "R:D - L:4g R:1 | L:6 - R:5g L:4 | R:D - L:4g R:1 | L:8 - R:7g L:6",
      "L:2 - R:3g L:4 | R:7 - L:6g L:4 | L:2 - R:3g L:4 | L:6 - R:5g L:4",
      "R:3 - L:4g R:5 | R:9 - L:8g R:7 | R:3 - L:4g R:5 | R:7 - L:6g R:5",
      "R:D - L:4g R:1 | L:6 - R:5g L:4 | R:3 - L:2g R:1 | R:D - - -"
    ]
  },
  {
    "name": "09. Day 9: Empty The Mind",
    "fam": "Wymyślone Neo – YT-05: Handpanuary D Kurd (Amy Naylor)",
    "lvl": 2,
    "bpm": 72,
    "beats": 4,
    "spb": 2,
    "mode12": false,
    "src": "https://www.youtube.com/watch?v=LkKed8FHMWw",
    "desc": "Powolne, powtarzalne koło melodyczne budujące spokój i równą dynamikę — adaptacja pod D Kurd 9+1.",
    "bars": [
      "R:D - | L:4 L:6 | R:5 - | L:4 R:1",
      "L:2 - | L:4 R:7 | L:6 - | L:4 R:3",
      "R:3 - | R:5 R:9 | L:8 - | R:7 R:5",
      "R:D - | L:4 L:6 | R:5 R:3 | R:1 -"
    ]
  },
  {
    "name": "10. Day 10: Breathe (utwór)",
    "fam": "Wymyślone Neo – YT-05: Handpanuary D Kurd (Amy Naylor)",
    "lvl": 2,
    "bpm": 76,
    "beats": 4,
    "spb": 2,
    "mode12": false,
    "src": "https://www.youtube.com/watch?v=UEpyJjy5Iv0",
    "desc": "Ośmiotaktowa miniatura melodyczna Breathe łącząca dwudźwięki R+L z oddechem na końcach fraz — adaptacja pod D Kurd 9+1.",
    "bars": [
      "R:D+L:4 - | R:1 L:6 | R:5 - | L:4 -",
      "R:D+L:6 - | R:5 L:8 | R:7 - | L:6 -",
      "L:2+L:4 - | R:3 L:6 | R:7 - | L:6 -",
      "L:2+R:7 - | L:6 L:4 | R:3 - | L:2 -",
      "R:3+R:5 - | R:7 R:9 | L:8 - | R:7 -",
      "R:1+R:5 - | R:3 L:8 | R:7 - | R:5 -",
      "L:2+L:6 - | L:4 R:5 | L:4 - | R:3 -",
      "R:D+L:4 - | R:1 L:6 | R:5 L:4 | R:D -"
    ]
  },
  {
    "name": "11. Day 11: Healing",
    "fam": "Wymyślone Neo – YT-05: Handpanuary D Kurd (Amy Naylor)",
    "lvl": 2,
    "bpm": 70,
    "beats": 4,
    "spb": 2,
    "mode12": false,
    "src": "https://www.youtube.com/watch?v=uRJGdMStoJM",
    "desc": "Łagodna, śpiewna progresja w wolnym tempie eksponująca ciepły rejestr środkowy — adaptacja pod D Kurd 9+1.",
    "bars": [
      "R:D - | R:1 L:4 | R:5 - | L:6 L:4",
      "R:3 - | R:5 R:7 | L:8 - | R:7 R:5",
      "L:2 - | L:4 L:6 | R:7 - | L:6 L:4",
      "R:D - | R:1 L:4 | R:3 - | R:D -"
    ]
  },
  {
    "name": "12. Day 12: Express",
    "fam": "Wymyślone Neo – YT-05: Handpanuary D Kurd (Amy Naylor)",
    "lvl": 3,
    "bpm": 86,
    "beats": 4,
    "spb": 4,
    "mode12": false,
    "src": "https://www.youtube.com/watch?v=FPntOlSePr4",
    "desc": "Ekspresyjny pattern szesnastkowy łączący mocne akordy R+L, ghost notes i szybkie zejścia po skali — adaptacja pod D Kurd 9+1.",
    "bars": [
      "R:D+L:4 - L:4g R:1 | L:6 R:5 L:4g R:1 | R:D+L:8 - R:7g L:6 | R:5 L:4 R:3g R:1",
      "L:2+R:5 - R:3g L:4 | R:7 L:6 L:4g L:2 | L:2+L:6 - R:7g L:8 | R:7 L:6 R:5g L:4",
      "R:3+R:7 - R:5g R:7 | R:9 L:8 R:7g R:5 | R:3+R:9 - L:8g R:7 | R:5 R:3 L:4g R:3",
      "R:D+L:4 - R:1g L:6 | L:8 R:7 L:6g R:5 | L:4 R:3 L:2g R:1 | R:D+L:4 - - -"
    ]
  },
  {
    "name": "13. Day 13: Melt Stress",
    "fam": "Wymyślone Neo – YT-05: Handpanuary D Kurd (Amy Naylor)",
    "lvl": 3,
    "bpm": 82,
    "beats": 4,
    "spb": 4,
    "mode12": false,
    "src": "https://www.youtube.com/watch?v=l15087FaZQU",
    "desc": "Gęsta, płynąca faktura w spokojnym tempie z delikatnym przeplataniem rąk — adaptacja pod D Kurd 9+1.",
    "bars": [
      "R:D L:4g R:1 L:6 | R:5 L:4g R:1 L:4 | R:D L:4g R:5 L:8 | R:7 L:6g R:5 L:4",
      "L:2 L:4g R:3 L:6 | R:7 L:6g L:4 L:2 | L:2 L:4g R:5 L:6 | R:9 L:8g R:7 L:6",
      "R:3 R:5g L:4 R:7 | R:9 L:8g R:7 R:5 | R:3 R:5g R:7 L:8 | R:7 R:5g L:4 R:3",
      "R:D L:4g R:1 L:6 | R:5 L:4g R:3 L:2 | R:1 L:4g R:5 L:4 | R:D - - -"
    ]
  },
  {
    "name": "01. Prosta melodia medytacyjna (D Kurd 10)",
    "fam": "Wymyślone Neo – YT-06: D Kurd 10 Tutorials (Malte Marten)",
    "lvl": 1,
    "bpm": 68,
    "beats": 4,
    "spb": 2,
    "mode12": false,
    "src": "https://www.youtube.com/watch?v=styU315bBl0",
    "desc": "Spokojna, płynąca melodia medytacyjna specjalnie pod 10-polowy D Kurd — adaptacja pod D Kurd 9+1.",
    "bars": [
      "R:D - | R:1 L:4 | R:5 - | L:6 -",
      "L:8 - | R:7 L:6 | R:5 - | L:4 -",
      "L:2 - | L:4 R:5 | L:6 - | R:7 -",
      "R:D - | R:1 L:4 | R:3 - | R:D -"
    ]
  },
  {
    "name": "02. Favorite Pattern – Pierwsze kroki (00:43)",
    "fam": "Wymyślone Neo – YT-06: D Kurd 10 Tutorials (Malte Marten)",
    "lvl": 2,
    "bpm": 76,
    "beats": 4,
    "spb": 4,
    "mode12": false,
    "src": "https://www.youtube.com/watch?v=WDfrrr912dw&t=43s",
    "desc": "Uproszczony szkielet ulubionego patternu Malte Martena na D Kurd 10 (Ding, 1, 4 i ghosty) — adaptacja pod D Kurd 9+1.",
    "bars": [
      "R:D - L:4g - | R:1 - - - | L:4 - R:1g - | R:5 - - -",
      "R:D - L:4g - | R:1 - - - | L:6 - R:1g - | L:4 - - -",
      "R:D - L:4g - | L:2 - - - | L:4 - R:3g - | R:5 - - -",
      "R:D - L:4g - | R:1 - - - | L:4 - R:1g - | R:D - - -"
    ]
  },
  {
    "name": "03. Favorite Pattern – Cały pattern (04:11)",
    "fam": "Wymyślone Neo – YT-06: D Kurd 10 Tutorials (Malte Marten)",
    "lvl": 2,
    "bpm": 84,
    "beats": 4,
    "spb": 4,
    "mode12": false,
    "src": "https://www.youtube.com/watch?v=WDfrrr912dw&t=251s",
    "desc": "Pełny płynący pattern Malte Martena na D Kurd 10 z ghost notes (g) i wznoszącą melodią — adaptacja pod D Kurd 9+1.",
    "bars": [
      "R:D - L:4g R:1 | L:4 - R:1g R:5 | L:6 - R:1g L:4 | R:5 - L:4g R:1",
      "R:D - L:4g L:2 | L:4 - R:3g L:6 | R:7 - L:4g L:6 | R:5 - L:4g R:3",
      "R:D - L:4g R:1 | L:4 - R:5g L:6 | R:7 - L:8g L:6 | R:5 - L:4g R:1",
      "L:2 - R:3g L:4 | R:5 - L:6g R:7 | L:8 - R:5g L:6 | L:4 - R:1g -"
    ]
  },
  {
    "name": "04. Uplifting Pattern (D Kurd 10)",
    "fam": "Wymyślone Neo – YT-06: D Kurd 10 Tutorials (Malte Marten)",
    "lvl": 2,
    "bpm": 86,
    "beats": 4,
    "spb": 4,
    "mode12": false,
    "src": "https://www.youtube.com/watch?v=lFtUAiRqGDk",
    "desc": "Jasny, unoszący pattern wykorzystujący górne pola 8 (A4) i 9 (C5) na D Kurd 10 — adaptacja pod D Kurd 9+1.",
    "bars": [
      "R:D - L:4 R:1 | L:6 - R:7 L:8 | R:9 - L:8 R:7 | L:6 - R:5 L:4",
      "L:2 - R:3 L:4 | L:6 - R:7 L:8 | R:7 - L:6 R:5 | L:4 - R:3 L:2",
      "R:3 - R:5 R:7 | R:9 - L:8 R:7 | R:9 - L:8 R:7 | R:5 - L:4 R:3",
      "R:D - L:4 R:1 | L:6 - R:5 L:4 | R:5 - L:6 R:7 | L:8 - - -"
    ]
  },
  {
    "name": "05. Progresja 3-3-2: Dm–Bb–C (01:58)",
    "fam": "Wymyślone Neo – YT-06: D Kurd 10 Tutorials (Malte Marten)",
    "lvl": 2,
    "bpm": 86,
    "beats": 4,
    "spb": 2,
    "mode12": false,
    "src": "https://www.youtube.com/watch?v=V7DYY05gUT0&t=118s",
    "desc": "Progresja Dm → Bb → C → Dm w klasycznym podziale 3+3+2 — adaptacja pod D Kurd 9+1.",
    "bars": [
      "R:D L:4g | R:1 L:6 | R:1g L:4 | R:1 -",
      "R:D L:4g | R:1 L:6 | R:5g L:4 | R:1 -",
      "L:2 R:3g | L:4 L:6 | R:3g L:4 | L:2 -",
      "L:2 R:3g | L:4 L:6 | R:5g L:6 | L:4 -",
      "R:3 L:4g | R:5 R:7 | L:4g R:5 | R:3 -",
      "R:3 L:4g | R:5 R:7 | L:6g R:5 | R:7 -",
      "R:D L:4g | R:1 L:6 | R:5g L:8 | L:6 -",
      "R:D L:4g | R:1 L:6 | R:5g L:4 | R:D -"
    ]
  },
  {
    "name": "06. Progresja 3-3-2: Wysokie nuty (05:08)",
    "fam": "Wymyślone Neo – YT-06: D Kurd 10 Tutorials (Malte Marten)",
    "lvl": 2,
    "bpm": 88,
    "beats": 4,
    "spb": 2,
    "mode12": false,
    "src": "https://www.youtube.com/watch?v=V7DYY05gUT0&t=308s",
    "desc": "Druga progresja 3-3-2 z akordami dwuręcznymi R+L i wysokim C5 (9) — adaptacja pod D Kurd 9+1.",
    "bars": [
      "R:D+L:4 R:1g | L:6 R:D+L:8 | R:5g L:6 | L:4 -",
      "R:D+L:4 R:1g | L:6 R:9 | L:8g L:6 | R:5 -",
      "L:2+R:5 R:3g | L:6 L:2+R:7 | R:5g L:6 | L:4 -",
      "L:2+R:5 R:3g | L:4 R:9 | L:8g L:6 | L:4 -",
      "R:3+L:6 R:5g | R:7 R:3+R:9 | L:8g R:7 | R:5 -",
      "R:3+L:6 R:5g | R:7 L:8 | R:7g R:5 | R:3 -",
      "R:1+L:4 R:3g | R:5 R:1+L:8 | R:7g L:6 | R:5 -",
      "R:D+L:4 R:1g | L:6 R:5 | L:4g R:1 | R:D -"
    ]
  },
  {
    "name": "07. The Trance Groove",
    "fam": "Wymyślone Neo – YT-06: D Kurd 10 Tutorials (Malte Marten)",
    "lvl": 3,
    "bpm": 96,
    "beats": 4,
    "spb": 4,
    "mode12": false,
    "src": "https://www.youtube.com/watch?v=VIoHvJncSjU",
    "desc": "Napędowy, hipnotyczny trance groove z powtarzalnym ruchem bas–góra i cichymi ghostami — adaptacja pod D Kurd 9+1.",
    "bars": [
      "R:D L:4g R:1 L:4g | R:D L:6g R:5 L:4g | R:D L:4g R:1 L:8g | R:7 L:6g R:5 L:4g",
      "L:2 R:3g L:4 R:3g | L:2 L:6g R:7 L:4g | L:2 R:3g L:4 R:9g | L:8 R:7g L:6 L:4g",
      "R:3 L:4g R:5 L:4g | R:3 R:7g R:9 R:5g | R:3 L:4g R:5 L:8g | R:7 R:5g L:4 R:3g",
      "R:D L:4g R:1 L:4g | R:5 L:6g R:7 L:8g | R:5 L:4g R:3 L:2g | R:1 - L:4g R:1g"
    ]
  },
  {
    "name": "08. Caribbean Rhythm na D Kurd",
    "fam": "Wymyślone Neo – YT-06: D Kurd 10 Tutorials (Malte Marten)",
    "lvl": 3,
    "bpm": 92,
    "beats": 4,
    "spb": 4,
    "mode12": false,
    "src": "https://www.youtube.com/watch?v=BAPL3mWUjR4",
    "desc": "Synkopowany karaibski rytm z akcentami na „i”, slapami (s) i słonecznym ruchem melodii — adaptacja pod D Kurd 9+1.",
    "bars": [
      "R:D - L:4 R:1g | - L:6 R:5s - | R:D - L:4 R:1g | - R:7 L:6s -",
      "L:2 - R:3 L:4g | - R:5 L:4s - | L:2 - R:3 L:4g | - L:6 R:5s -",
      "R:3 - R:5 R:7g | - R:9 L:8s - | R:3 - R:5 R:7g | - L:6 R:5s -",
      "R:D - L:4 R:1g | - L:6 R:5s L:4 | R:3 - L:2 R:1g | R:D - R:5s -"
    ]
  },
  {
    "name": "01. Hand-2-Hand Playing",
    "fam": "Wymyślone Neo – YT-07: Handpan Dojo Lessons (David Kuckhermann)",
    "lvl": 1,
    "bpm": 76,
    "beats": 4,
    "spb": 2,
    "mode12": false,
    "src": "https://www.youtube.com/watch?v=bgOYg8-ro68",
    "desc": "Fundament gry naprzemiennej ręka-po-ręce (R–L–R–L) po sąsiednich polach dla równego timingu — adaptacja pod D Kurd 9+1.",
    "bars": [
      "R:D L:4 | R:1 L:4 | R:D L:2 | R:3 L:4",
      "R:1 L:4 | R:5 L:6 | R:5 L:4 | R:3 L:2",
      "R:D L:6 | R:5 L:6 | R:7 L:8 | R:7 L:6",
      "R:5 L:4 | R:3 L:2 | R:1 L:4 | R:D -"
    ]
  },
  {
    "name": "02. Backbeat Groove",
    "fam": "Wymyślone Neo – YT-07: Handpan Dojo Lessons (David Kuckhermann)",
    "lvl": 2,
    "bpm": 84,
    "beats": 4,
    "spb": 4,
    "mode12": false,
    "src": "https://www.youtube.com/watch?v=KJxG-p_iySM",
    "desc": "Wyrazisty backbeat z mocnym slapem (s) na 2 i 4 oraz elastycznym tłem ghost notes — adaptacja pod D Kurd 9+1.",
    "bars": [
      "R:D - L:4g R:1g | R:5s - L:4g R:1 | R:D - L:6g R:1g | R:5s - L:4g R:3g",
      "R:D - L:2g R:3g | L:4s - R:5g L:6 | R:D - L:2g R:1g | R:5s - L:4g -",
      "R:D - L:4g R:5g | R:7s - L:8g L:6 | R:D - L:4g R:1g | R:5s - L:6g R:7g",
      "R:D - L:4g R:1g | R:5s - L:6g R:5 | L:4 - R:3g L:2 | R:1s - - -"
    ]
  },
  {
    "name": "03. Top 5 Grooves (minikompozycja)",
    "fam": "Wymyślone Neo – YT-07: Handpan Dojo Lessons (David Kuckhermann)",
    "lvl": 2,
    "bpm": 88,
    "beats": 4,
    "spb": 4,
    "mode12": false,
    "src": "https://www.youtube.com/watch?v=JZsY_R9ee6U",
    "desc": "Połączenie motywów światowych groove'ów w zwartą czterotaktową minikompozycję — adaptacja pod D Kurd 9+1.",
    "bars": [
      "R:D - L:4g R:1 | R:5s - L:6g - | R:D - L:4g R:1 | L:8 - R:7g L:6",
      "L:2 - R:3g L:4 | R:7s - L:6g - | L:2 - R:3g L:4 | R:5 - L:4g R:3",
      "R:3 - R:5g R:7 | L:8s - R:9g - | R:3 - R:5g R:7 | R:5 - L:4g R:3",
      "R:D - L:4g R:1 | R:5s - L:6g R:7 | L:8 - R:5g L:4 | R:D+L:4 - R:1s -"
    ]
  },
  {
    "name": "04. Onoleo 6/8 Groove",
    "fam": "Wymyślone Neo – YT-07: Handpan Dojo Lessons (David Kuckhermann)",
    "lvl": 2,
    "bpm": 86,
    "beats": 2,
    "spb": 3,
    "mode12": false,
    "src": "https://www.youtube.com/watch?v=AX0xZoiiuPU",
    "desc": "Energiczny groove 6/8 z akcentami na 1, 3 i 5 ósemce oraz dynamicznymi przejściami — adaptacja pod D Kurd 9+1.",
    "bars": [
      "R:D L:4g R:5 | L:6 R:1g L:4",
      "R:D L:4g R:7 | L:8 R:5g L:6",
      "L:2 R:3g L:4 | R:5 L:6g L:4",
      "L:2 R:3g R:7 | L:6 L:4g L:2",
      "R:3 R:5g R:7 | R:9 L:8g R:7",
      "R:3 R:5g L:6 | R:5 R:3g R:1",
      "R:D L:4g R:5s | L:6 R:7g L:8",
      "R:D L:4g R:1 | R:5s L:4g R:D"
    ]
  },
  {
    "name": "05. Irański rytm 6-beat",
    "fam": "Wymyślone Neo – YT-07: Handpan Dojo Lessons (David Kuckhermann)",
    "lvl": 3,
    "bpm": 90,
    "beats": 3,
    "spb": 4,
    "mode12": false,
    "src": "https://www.youtube.com/watch?v=OwZeX-raWD4",
    "desc": "Rytm inspirowany perskim tonbakiem w podziale na 3 grupy szesnastkowe z szybkimi ghostami — adaptacja pod D Kurd 9+1.",
    "bars": [
      "R:D L:4g R:1g L:4 | R:5s L:6g R:1g L:6 | R:D L:4g R:5g L:8",
      "L:2 R:3g L:4g R:5 | L:6s R:7g L:4g R:3 | L:2 L:4g R:7g L:6",
      "R:3 R:5g L:4g R:7 | R:9s L:8g R:7g R:5 | R:3 R:5g R:7g L:8",
      "R:D L:4g R:1g L:6 | R:5s L:4g R:3g L:2 | R:1 - R:5s -"
    ]
  },
  {
    "name": "06. Fast Rolls (5 kroków)",
    "fam": "Wymyślone Neo – YT-07: Handpan Dojo Lessons (David Kuckhermann)",
    "lvl": 3,
    "bpm": 92,
    "beats": 4,
    "spb": 4,
    "mode12": false,
    "src": "https://www.youtube.com/watch?v=COCLJXYdGNM",
    "desc": "Ćwiczenie szybkich, czystych przebiegów (rolls) wplatanych jako wybuchy energii między spokojny groove — adaptacja pod D Kurd 9+1.",
    "bars": [
      "R:D - L:4 - | R:1 L:4 R:5 L:6 | R:D - L:4 - | R:5 L:4 R:1 L:4",
      "L:2 - R:3 - | L:4 R:5 L:6 R:7 | L:2 - R:3 - | R:7 L:6 R:5 L:4",
      "R:3 - R:5 - | R:7 L:8 R:9 L:8 | R:3 - R:5 - | R:9 L:8 R:7 R:5",
      "R:D - L:4g R:1 | L:4 R:5 L:6 R:7 | L:8 R:7 L:6 R:5 | L:4 R:3 L:2 R:1"
    ]
  },
  {
    "name": "07. Niezależność rąk i improwizacja",
    "fam": "Wymyślone Neo – YT-07: Handpan Dojo Lessons (David Kuckhermann)",
    "lvl": 3,
    "bpm": 90,
    "beats": 4,
    "spb": 4,
    "mode12": false,
    "src": "https://www.youtube.com/watch?v=CAscWwddo7E",
    "desc": "Stałe ostinato prawej ręki (Ding, ghost, slap) przy niezależnej melodii lewej ręki — adaptacja pod D Kurd 9+1.",
    "bars": [
      "R:D L:4g R:1g L:4 | R:5s L:6g R:1g L:6 | R:D L:4g R:1g L:8 | R:5s L:6g R:1g L:4",
      "R:D L:2g R:1g L:4 | R:5s L:6g R:1g L:8 | R:D L:6g R:1g L:4 | R:5s L:2g R:1g L:4",
      "R:D L:4g R:3g L:6 | R:7s L:8g R:3g L:6 | R:D L:4g R:5g R:9 | L:8s R:5g L:4g L:6",
      "R:D L:4g R:1g L:6 | R:5s L:8g R:1g R:9 | R:D L:6g R:1g L:4 | R:5s L:4g R:1g -"
    ]
  }
];
