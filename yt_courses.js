// Handpan Trainer – D Kurd (Test 1:1 YT PanScript + 7 kursów Wymyślone Neo)
const YT_COURSES = [
  // =========================================================================
  // Test 1:1 YT — Rosie Bergonzi Intermediate Kurd Play Along 6/8 (PanScript)
  // =========================================================================
  {
    "name": "01. Siatka 6/8: Kropka (1) + X (4) (0:00)",
    "fam": "Test 1:1 YT",
    "lvl": 1,
    "bpm": 60,
    "beats": 2,
    "spb": 3,
    "mode12": false,
    "src": "https://www.youtube.com/watch?v=DWwEO0a0PPI&t=0s",
    "desc": "Dokładna siatka PanScript z intro filmu (0:00–0:09): 6 ósemek, czerwona kropka na 1 (bas akordu) i fioletowy X na 4 (slap). Cykl: Dm → Am → Bb → C.",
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
    "name": "02. One Note – pojedyncze nuty PanScript (0:28)",
    "fam": "Test 1:1 YT",
    "lvl": 1,
    "bpm": 60,
    "beats": 2,
    "spb": 3,
    "mode12": false,
    "src": "https://www.youtube.com/watch?v=DWwEO0a0PPI&t=28s",
    "desc": "Sekcja „one note” (0:28): po jednej czystej nucie na każdą ósemkę w 6/8 wyłącznie z pól PanScript dla Dm (D,1,4,6,8), Am (1,3,5,8,9), Bb (D,2,4,6) i C (3,5,7,9).",
    "bars": [
      "R:D L:4 R:1 | L:6 L:4 R:1",
      "R:1 R:3 R:5 | L:8 R:5 R:3",
      "R:D L:2 L:4 | L:6 L:4 L:2",
      "R:3 R:5 R:7 | R:9 R:7 R:5",
      "R:D L:4 R:1 | L:6 L:4 R:1",
      "R:1 R:3 R:5 | L:8 R:5 R:3",
      "R:D L:2 L:4 | L:6 L:4 L:2",
      "R:3 R:5 R:7 | R:9 R:7 R:5"
    ]
  },
  {
    "name": "03. Two Notes – dwudźwięki R+L PanScript (0:48)",
    "fam": "Test 1:1 YT",
    "lvl": 2,
    "bpm": 60,
    "beats": 2,
    "spb": 3,
    "mode12": false,
    "src": "https://www.youtube.com/watch?v=DWwEO0a0PPI&t=48s",
    "desc": "Sekcja „two notes” (0:48): dwudźwięki R+L na 1 i 4 złożone wyłącznie z pól diagramów PanScript w cyklu Dm → Am → Bb → C.",
    "bars": [
      "R:D+L:4 - R:1 | L:6+R:1 - L:4",
      "R:1+R:5 - R:3 | L:8+R:5 - R:3",
      "R:D+L:4 - L:2 | L:6+L:4 - L:2",
      "R:3+R:7 - R:5 | R:9+R:7 - R:5",
      "R:D+L:6 - R:1 | L:8+L:4 - R:1",
      "R:1+L:8 - R:5 | R:9+R:3 - R:5",
      "R:D+L:6 - L:4 | L:4+L:2 - L:6",
      "R:3+R:9 - R:7 | R:7+R:5 - R:3"
    ]
  },
  {
    "name": "04. Arpeggios w górę i w dół PanScript (1:06)",
    "fam": "Test 1:1 YT",
    "lvl": 2,
    "bpm": 60,
    "beats": 2,
    "spb": 3,
    "mode12": false,
    "src": "https://www.youtube.com/watch?v=DWwEO0a0PPI&t=66s",
    "desc": "Sekcja „arpeggios” (1:06–1:37): 6-nutowe arpeggia w górę (takty 1–4) i w dół (takty 5–8) wyłącznie po dokładnych polach PanScript każdego akordu.",
    "bars": [
      "R:D R:1 L:4 | L:6 L:8 L:6",
      "R:1 R:3 R:5 | L:8 R:9 L:8",
      "R:D L:2 L:4 | L:6 L:4 L:2",
      "R:3 R:5 R:7 | R:9 R:7 R:5",
      "L:8 L:6 L:4 | R:1 R:D R:1",
      "R:9 L:8 R:5 | R:3 R:1 R:3",
      "L:6 L:4 L:2 | R:D L:2 L:4",
      "R:9 R:7 R:5 | R:3 R:5 R:7"
    ]
  },
  {
    "name": "05. Slow Down + Percussion 6/8 (3:22)",
    "fam": "Test 1:1 YT",
    "lvl": 2,
    "bpm": 50,
    "beats": 2,
    "spb": 3,
    "mode12": false,
    "src": "https://www.youtube.com/watch?v=DWwEO0a0PPI&t=202s",
    "desc": "Zwolniona sekcja 6/8 z perkusją (3:22–4:10): wyraźny slap (s) na 4 („X”) nad polami PanScript Dm → Am → Bb → C.",
    "bars": [
      "R:D L:4g R:1 | L:4s L:6 R:1g",
      "R:1 R:3g R:5 | R:5s L:8 R:3g",
      "R:D L:2g L:4 | L:4s L:6 L:2g",
      "R:3 R:5g R:7 | R:5s R:9 R:7g",
      "R:D+L:4 R:1g L:6 | L:4s L:8 R:1g",
      "R:1+R:5 R:3g L:8 | R:5s R:9 R:5g",
      "R:D+L:6 L:2g L:4 | L:4s L:6 L:2g",
      "R:3+R:7 R:5g R:9 | R:5s R:7 R:3g"
    ]
  },
  {
    "name": "06. Malte Marten – Favorite Pattern 1:1 (podstawa, 4:11)",
    "fam": "Test 1:1 YT",
    "lvl": 2,
    "bpm": 80,
    "beats": 5,
    "spb": 2,
    "mode12": false,
    "src": "https://www.youtube.com/watch?v=WDfrrr912dw&t=251s",
    "desc": "100% dosłowny zapis z transkrypcji Malte Martena (1:01–4:52): razem-R-L-R | razem-R-L-R | razem-R (10 uderzeń/takt). Akordy: L 4+6 / R 9 → L 1+3 / R 7 → L 2+4 / R 8 → L 2+4 / R 8.",
    "bars": [
      "L:4+L:6+R:9 R:9 | L:4+L:6 R:9 | L:4+L:6+R:9 R:9 | L:4+L:6 R:9 | L:4+L:6+R:9 R:9",
      "L:1+L:3+R:7 R:7 | L:1+L:3 R:7 | L:1+L:3+R:7 R:7 | L:1+L:3 R:7 | L:1+L:3+R:7 R:7",
      "L:2+L:4+R:8 R:8 | L:2+L:4 R:8 | L:2+L:4+R:8 R:8 | L:2+L:4 R:8 | L:2+L:4+R:8 R:8",
      "L:2+L:4+R:8 R:8 | L:2+L:4 R:8 | L:2+L:4+R:8 R:8 | L:2+L:4 R:8 | L:2+L:4+R:8 R:8"
    ]
  },
  {
    "name": "07. Malte Marten – Favorite Pattern 1:1 (wariacja, 5:19)",
    "fam": "Test 1:1 YT",
    "lvl": 2,
    "bpm": 84,
    "beats": 5,
    "spb": 2,
    "mode12": false,
    "src": "https://www.youtube.com/watch?v=WDfrrr912dw&t=319s",
    "desc": "100% dosłowna wariacja z filmu Malte Martena (5:54–6:24): tylko ostatnie uderzenie prawej ręki w każdym takcie zmienia nutę: 9→8, 7→9, 8→6, 8→6.",
    "bars": [
      "L:4+L:6+R:9 R:9 | L:4+L:6 R:9 | L:4+L:6+R:9 R:9 | L:4+L:6 R:9 | L:4+L:6+R:9 R:8",
      "L:1+L:3+R:7 R:7 | L:1+L:3 R:7 | L:1+L:3+R:7 R:7 | L:1+L:3 R:7 | L:1+L:3+R:7 R:9",
      "L:2+L:4+R:8 R:8 | L:2+L:4 R:8 | L:2+L:4+R:8 R:8 | L:2+L:4 R:8 | L:2+L:4+R:8 R:6",
      "L:2+L:4+R:8 R:8 | L:2+L:4 R:8 | L:2+L:4+R:8 R:8 | L:2+L:4 R:8 | L:2+L:4+R:8 R:6"
    ]
  },
  {
    "name": "08. Malte Marten – Uplifting Pattern 1:1 (3:15)",
    "fam": "Test 1:1 YT",
    "lvl": 2,
    "bpm": 84,
    "beats": 4,
    "spb": 4,
    "mode12": false,
    "src": "https://www.youtube.com/watch?v=lFtUAiRqGDk&t=195s",
    "desc": "Dosłowny pattern z transkrypcji (1:28–3:42): naprzemiennie R–L–R–L. 8-4-9-6 (×4) → 5-1-7-3 (×4) → 6-2-8-4 (×8).",
    "bars": [
      "R:8 L:4 R:9 L:6 | R:8 L:4 R:9 L:6 | R:8 L:4 R:9 L:6 | R:8 L:4 R:9 L:6",
      "R:5 L:1 R:7 L:3 | R:5 L:1 R:7 L:3 | R:5 L:1 R:7 L:3 | R:5 L:1 R:7 L:3",
      "R:6 L:2 R:8 L:4 | R:6 L:2 R:8 L:4 | R:6 L:2 R:8 L:4 | R:6 L:2 R:8 L:4",
      "R:6 L:2 R:8 L:4 | R:6 L:2 R:8 L:4 | R:6 L:2 R:8 L:4 | R:6 L:2 R:8 L:4"
    ]
  },
  {
    "name": "09. Malte Marten – The Trance Groove 1:1 (2:23)",
    "fam": "Test 1:1 YT",
    "lvl": 1,
    "bpm": 90,
    "beats": 4,
    "spb": 4,
    "mode12": false,
    "src": "https://www.youtube.com/watch?v=VIoHvJncSjU&t=143s",
    "desc": "Dosłowny zapis (1:23–3:11): ciągłe R–L–R–L. 8× lewa strona (D-2-4-2), potem 8× prawa strona (D-1-3-1).",
    "bars": [
      "R:D L:2 R:4 L:2 | R:D L:2 R:4 L:2 | R:D L:2 R:4 L:2 | R:D L:2 R:4 L:2",
      "R:D L:2 R:4 L:2 | R:D L:2 R:4 L:2 | R:D L:2 R:4 L:2 | R:D L:2 R:4 L:2",
      "R:D L:1 R:3 L:1 | R:D L:1 R:3 L:1 | R:D L:1 R:3 L:1 | R:D L:1 R:3 L:1",
      "R:D L:1 R:3 L:1 | R:D L:1 R:3 L:1 | R:D L:1 R:3 L:1 | R:D L:1 R:3 L:1"
    ]
  },
  {
    "name": "10. Malte Marten – Trance Groove wariacja 4→5→6 (4:48)",
    "fam": "Test 1:1 YT",
    "lvl": 2,
    "bpm": 92,
    "beats": 4,
    "spb": 4,
    "mode12": false,
    "src": "https://www.youtube.com/watch?v=VIoHvJncSjU&t=288s",
    "desc": "Wariacja melodyczna (4:48–5:05): prawa ręka przechodzi po kolejnych polach 4 → 5 → 6 → 3.",
    "bars": [
      "R:D L:2 R:4 L:2 | R:D L:2 R:4 L:2 | R:D L:2 R:4 L:2 | R:D L:2 R:4 L:2",
      "R:D L:1 R:5 L:1 | R:D L:1 R:5 L:1 | R:D L:1 R:5 L:1 | R:D L:1 R:5 L:1",
      "R:D L:2 R:6 L:2 | R:D L:2 R:6 L:2 | R:D L:2 R:6 L:2 | R:D L:2 R:6 L:2",
      "R:D L:1 R:3 L:1 | R:D L:1 R:3 L:1 | R:D L:1 R:3 L:1 | R:D L:1 R:3 L:1"
    ]
  },
  {
    "name": "11. Malte Marten – Progresja 1: Bb–Gm 3-3-2 (1:58)",
    "fam": "Test 1:1 YT",
    "lvl": 1,
    "bpm": 84,
    "beats": 4,
    "spb": 2,
    "mode12": false,
    "src": "https://www.youtube.com/watch?v=V7DYY05gUT0&t=118s",
    "desc": "Progresja 1 w 3-3-2 (1:16–2:32): Bb (F+2+4) → Gm (G+2+4). Na 10-polowym D Kurd dolne F/G zastąpiono górnymi 6 (F4) i 7 (G4).",
    "bars": [
      "L:6 L:2 | L:4 L:6 | L:2 L:4 | L:2 L:4",
      "L:6 L:2 | L:4 L:6 | L:2 L:4 | L:2 L:4",
      "R:7 L:2 | L:4 R:7 | L:2 L:4 | L:2 L:4",
      "R:7 L:2 | L:4 R:7 | L:2 L:4 | L:2 L:4"
    ]
  },
  {
    "name": "12. Malte Marten – Progresja 2: Bb–Gm–Dm–C 3-3-2 (5:08)",
    "fam": "Test 1:1 YT",
    "lvl": 2,
    "bpm": 86,
    "beats": 4,
    "spb": 2,
    "mode12": false,
    "src": "https://www.youtube.com/watch?v=V7DYY05gUT0&t=308s",
    "desc": "Progresja 2 w 3-3-2 (4:50–5:10): Bb (6,2,4) → Gm (7,2,4) → Dm (1,4,6 dosłownie) → C (7,3,5). Dolne F/G zastąpione 6/7.",
    "bars": [
      "L:6 L:2 | L:4 L:6 | L:2 L:4 | L:2 L:4",
      "R:7 L:2 | L:4 R:7 | L:2 L:4 | L:2 L:4",
      "R:1 L:4 | L:6 R:1 | L:4 L:6 | L:4 L:6",
      "R:7 R:3 | R:5 R:7 | R:3 R:5 | R:3 R:5"
    ]
  },
  {
    "name": "13. Malte Marten – Progresja 3: Bb–C–Am–Bb 3-3-2 (9:10)",
    "fam": "Test 1:1 YT",
    "lvl": 2,
    "bpm": 88,
    "beats": 4,
    "spb": 2,
    "mode12": false,
    "src": "https://www.youtube.com/watch?v=V7DYY05gUT0&t=550s",
    "desc": "Progresja 3 w 3-3-2 (8:41–9:10): Bb (6,2,4) → C (7,3,5) → Am (1,3,5 dosłownie) → Bb (6,2,4). Dolne F/G zastąpione 6/7.",
    "bars": [
      "L:6 L:2 | L:4 L:6 | L:2 L:4 | L:2 L:4",
      "R:7 R:3 | R:5 R:7 | R:3 R:5 | R:3 R:5",
      "R:1 R:3 | R:5 R:1 | R:3 R:5 | R:3 R:5",
      "L:6 L:2 | L:4 L:6 | L:2 L:4 | L:2 L:4"
    ]
  },
  {
    "name": "14. Amy Naylor – Pattern 1: Keep Flowing 3-3-3-3-4 (0:00)",
    "fam": "Test 1:1 YT",
    "lvl": 2,
    "bpm": 80,
    "beats": 4,
    "spb": 4,
    "mode12": false,
    "src": "https://www.youtube.com/watch?v=-lLZ6Z_-6QE&t=0s",
    "desc": "Dosłowny wzorzec 3+3+3+3+4 = 16 szesnastek w 4/4 na trójkącie D, 1, 3 z końcówką „tak – pauza – 2 ghosty (R-R-L)”.",
    "bars": [
      "R:1 L:3 R:D L:1 | R:3 L:D R:1 L:3 | R:D L:1 R:3 L:D | R:1s - R:3g L:Dg",
      "R:1 L:3 R:D L:1 | R:3 L:D R:1 L:3 | R:D L:1 R:3 L:D | R:1s - R:3g L:Dg",
      "R:1 L:3 R:D L:1 | R:3 L:D R:1 L:3 | R:D L:1 R:3 L:D | R:1s - R:3g L:Dg",
      "R:1 L:3 R:D L:1 | R:3 L:D R:1 L:3 | R:D L:1 R:3 L:D | R:1s - R:3g L:Dg"
    ]
  },
  {
    "name": "15. Amy Naylor – Pattern 2: Breathe 3/4 (6:38)",
    "fam": "Test 1:1 YT",
    "lvl": 1,
    "bpm": 78,
    "beats": 3,
    "spb": 2,
    "mode12": false,
    "src": "https://www.youtube.com/watch?v=-lLZ6Z_-6QE&t=398s",
    "desc": "Dosłowny walc 3/4 z filmu (7:09–8:49): F (1,3,6) → Am (L1, R3, R5) → Dm (R1, L4, L6) → Bb (R2, L4, L6).",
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
    "name": "16. Amy Naylor – Pattern 3: Shifted 3-3-2 (12:24)",
    "fam": "Test 1:1 YT",
    "lvl": 1,
    "bpm": 82,
    "beats": 4,
    "spb": 2,
    "mode12": false,
    "src": "https://www.youtube.com/watch?v=-lLZ6Z_-6QE&t=744s",
    "desc": "Dosłowny 3-3-2 (13:01–13:56): D-4-6 | D-4-6 | 4-6. Amy obraca handpan tak, by pole 4 było na wprost, i gra kciukami.",
    "bars": [
      "R:D L:4 | R:6 R:D | L:4 R:6 | L:4 R:6",
      "R:D L:4 | R:6 R:D | L:4 R:6 | L:4 R:6",
      "R:D L:4 | R:6 R:D | L:4 R:6 | L:4 R:6",
      "R:D L:4 | R:6 R:D | L:4 R:6 | L:4 R:6"
    ]
  },
  {
    "name": "17. Amy Naylor – Pattern 4a: Flow State Paradiddle (17:49)",
    "fam": "Test 1:1 YT",
    "lvl": 2,
    "bpm": 84,
    "beats": 4,
    "spb": 2,
    "mode12": false,
    "src": "https://www.youtube.com/watch?v=-lLZ6Z_-6QE&t=1069s",
    "desc": "Dosłowny paradiddle (17:52–19:11): R:D L:1 R:5 R:5 | L:1 R:D L:6 L:6 (R-L-R-R-L-R-L-L).",
    "bars": [
      "R:D L:1 | R:5 R:5 | L:1 R:D | L:6 L:6",
      "R:D L:1 | R:5 R:5 | L:1 R:D | L:6 L:6",
      "R:D L:1 | R:5 R:5 | L:1 R:D | L:6 L:6",
      "R:D L:1 | R:5 R:5 | L:1 R:D | L:6 L:6"
    ]
  },
  {
    "name": "18. Amy Naylor – Pattern 4b: Paradiddle v1 + v2 (20:56)",
    "fam": "Test 1:1 YT",
    "lvl": 2,
    "bpm": 88,
    "beats": 4,
    "spb": 2,
    "mode12": false,
    "src": "https://www.youtube.com/watch?v=-lLZ6Z_-6QE&t=1256s",
    "desc": "Dosłowne łączenie obu pozycji (20:56–23:16): 2× D-1-5-5-1-D-6-6, potem 2× D-2-7-7-2-D-6-6.",
    "bars": [
      "R:D L:1 | R:5 R:5 | L:1 R:D | L:6 L:6",
      "R:D L:1 | R:5 R:5 | L:1 R:D | L:6 L:6",
      "R:D L:2 | R:7 R:7 | L:2 R:D | L:6 L:6",
      "R:D L:2 | R:7 R:7 | L:2 R:D | L:6 L:6"
    ]
  },
  {
    "name": "19. Amy Naylor – Pattern 5: Hope (24:10)",
    "fam": "Test 1:1 YT",
    "lvl": 2,
    "bpm": 78,
    "beats": 4,
    "spb": 2,
    "mode12": false,
    "src": "https://www.youtube.com/watch?v=-lLZ6Z_-6QE&t=1450s",
    "desc": "Dosłowne akordy + 2-nutowa melodia ×2 (24:34–31:48): Dm (1+4)+5,6 → F (3+6)+7,8 → Am (3+5)+8,7 → Bb (2+4)+7,6.",
    "bars": [
      "R:1+L:4 - | R:5 L:6 | R:1+L:4 - | R:5 L:6",
      "R:3+L:6 - | R:7 L:8 | R:3+L:6 - | R:7 L:8",
      "L:3+R:5 - | L:8 R:7 | L:3+R:5 - | L:8 R:7",
      "R:2+L:4 - | R:7 L:6 | R:2+L:4 - | R:7 L:6"
    ]
  },
  {
    "name": "20. Amy Naylor – Here Now Cz. 1: Akordy + knock (1:41)",
    "fam": "Test 1:1 YT",
    "lvl": 1,
    "bpm": 68,
    "beats": 4,
    "spb": 2,
    "mode12": false,
    "src": "https://www.youtube.com/watch?v=x5fT8mxCSOE&t=101s",
    "desc": "Dosłowna część 1 (1:41–2:32): Bb+G (L2+R7) + knock → A5 (L1+R5) + knock → D5 (4+6) + knock (×2).",
    "bars": [
      "L:2+R:7 - | R:7s - | - - | - -",
      "L:1+R:5 - | R:5s - | - - | - -",
      "L:4+L:6 - | R:4s - | - - | - -",
      "L:4+L:6 - | R:4s - | - - | - -"
    ]
  },
  {
    "name": "21. Amy Naylor – Here Now Cz. 2: Groove i bas 1–2–3–4 (5:22)",
    "fam": "Test 1:1 YT",
    "lvl": 2,
    "bpm": 76,
    "beats": 4,
    "spb": 2,
    "mode12": false,
    "src": "https://www.youtube.com/watch?v=x5fT8mxCSOE&t=322s",
    "desc": "Dosłowna część 2 (5:50–10:05): prawa Ding(1), Ding(2&), Tak(4); lewa 1(1), 2(3), 3(4). Takty 3–4 dokładają L:4 na „&” po każdym basie.",
    "bars": [
      "R:D+L:1 - | - R:D | L:2 - | R:Ds+L:3 -",
      "R:D+L:1 - | - R:D | L:2 - | R:Ds+L:3 -",
      "R:D+L:1 L:4 | - R:D | L:2 L:4 | R:Ds+L:3 L:4",
      "R:D+L:1 L:4 | - R:D | L:2 L:4 | R:Ds+L:3 L:4"
    ]
  },
  {
    "name": "22. Amy Naylor – Here Now Cz. 3: Mostek Paradiddle 1&4 (13:35)",
    "fam": "Test 1:1 YT",
    "lvl": 3,
    "bpm": 84,
    "beats": 4,
    "spb": 4,
    "mode12": false,
    "src": "https://www.youtube.com/watch?v=x5fT8mxCSOE&t=815s",
    "desc": "Dosłowny mostek (13:35–17:52): paradiddle R-L-R-R-L-R-L-L na polach R:1 i L:4 (3× paradiddle + finałowe L:4 w 4. takcie).",
    "bars": [
      "R:1 L:4 R:1 R:1 | L:4 R:1 L:4 L:4 | R:1 L:4 R:1 R:1 | L:4 R:1 L:4 L:4",
      "R:1 L:4 R:1 R:1 | L:4 R:1 L:4 L:4 | R:1 L:4 R:1 R:1 | L:4 R:1 L:4 L:4",
      "R:1 L:4 R:1 R:1 | L:4 R:1 L:4 L:4 | R:1 L:4 R:1 R:1 | L:4 R:1 L:4 L:4",
      "R:1 L:4 R:1 R:1 | L:4 R:1 L:4 L:4 | R:1 L:4 R:1 R:1 | L:4 - - -"
    ]
  },
  {
    "name": "23. Amy Naylor – 5 Grooves #1: Boom Bap (0:38)",
    "fam": "Test 1:1 YT",
    "lvl": 2,
    "bpm": 82,
    "beats": 4,
    "spb": 4,
    "mode12": false,
    "src": "https://www.youtube.com/watch?v=X1meJ7hBNbc&t=38s",
    "desc": "Szkielet boom bap z filmu (1:48–4:56): 2× Ding na starcie, Tak na 2 i 4, ghost notes oraz podniesione 2 ghosty na „4&a”.",
    "bars": [
      "R:D - L:4g R:D | R:5s - L:4g R:1g | R:D - L:4g R:1g | R:5s - L:4g R:1g",
      "R:D - L:4g R:D | R:5s - L:4g R:1g | R:D - L:4g R:1g | R:5s - L:4g R:1g",
      "R:D - L:4g R:D | R:5s - L:4g R:1g | R:D - L:4g R:1g | R:5s - L:4 R:3",
      "R:D - L:4g R:D | R:5s - L:4g R:1g | R:D - L:4g R:1g | R:5s - L:4 R:1"
    ]
  },
  {
    "name": "24. Amy Naylor – 5 Grooves #2: 6/8 Muted Ding (5:45)",
    "fam": "Test 1:1 YT",
    "lvl": 2,
    "bpm": 72,
    "beats": 2,
    "spb": 3,
    "mode12": false,
    "src": "https://www.youtube.com/watch?v=X1meJ7hBNbc&t=345s",
    "desc": "Dosłowny szkielet 6/8 (6:14–9:43): otwarty Ding na 1, tłumiony Ding (Dg) na 2&, krawędź (Ds) na 4, bas: 1 → 2 → 3 → 2.",
    "bars": [
      "R:D L:1g R:Dg | R:Ds L:1g R:1g",
      "R:D L:1g R:Dg | R:Ds L:1g R:1g",
      "R:D L:2g R:Dg | R:Ds L:2g L:2g",
      "R:D L:2g R:Dg | R:Ds L:2g L:2g",
      "R:D R:3g R:Dg | R:Ds R:3g R:3g",
      "R:D R:3g R:Dg | R:Ds R:3g R:3g",
      "R:D L:2g R:Dg | R:Ds L:2g L:2g",
      "R:D L:1g R:Dg | R:Ds L:1g R:1g"
    ]
  },
  {
    "name": "25. Amy Naylor – 5 Grooves #4: Flipped 16th Groove (20:39)",
    "fam": "Test 1:1 YT",
    "lvl": 3,
    "bpm": 84,
    "beats": 4,
    "spb": 4,
    "mode12": false,
    "src": "https://www.youtube.com/watch?v=X1meJ7hBNbc&t=1239s",
    "desc": "Dosłowny szkielet 16-tkowy (20:51–24:43): na 1 akord A+D (R:1+L:4), pauza 1e, na 2 i 2e dwa Taki (w taktach 3–4 wariacja R:3 L:4), na 3 i 4 Ding + ghosty.",
    "bars": [
      "R:1+L:4 - R:1g L:4g | R:5s L:4s R:1g L:4g | R:D L:4g R:1g L:4g | R:D L:4g R:1g L:4g",
      "R:1+L:4 - R:1g L:4g | R:5s L:4s R:1g L:4g | R:D L:4g R:1g L:4g | R:D L:4g R:1g L:4g",
      "R:1+L:4 - R:1g L:4g | R:3 L:4 R:1g L:4g | R:D L:4g R:1g L:4g | R:D L:4g R:1g L:4g",
      "R:1+L:4 - R:1g L:4g | R:3 L:4 R:1g L:4g | R:D L:4g R:1g L:4g | R:D L:4g R:1g L:4g"
    ]
  },
  {
    "name": "26. Amy Naylor – Only Beginning: Am & Gm + slap na 3 (0:14)",
    "fam": "Test 1:1 YT",
    "lvl": 2,
    "bpm": 74,
    "beats": 4,
    "spb": 2,
    "mode12": false,
    "src": "https://www.youtube.com/watch?v=ttI5S0lQNyU&t=14s",
    "desc": "Dosłowne akordy z utworu (0:14–0:45 i 5:56): Am (1+3+5) → Gm (2+4+7) z uderzeniem slap/tak na 3. miarę.",
    "bars": [
      "R:1+R:3+R:5 - | - - | R:5s - | - -",
      "L:2+L:4+R:7 - | - - | R:7s - | - -",
      "R:1+R:3+R:5 - | R:1+R:3+R:5 - | R:5s - | - -",
      "L:2+L:4+R:7 - | L:2+L:4+R:7 - | R:7s - | - -"
    ]
  },
  {
    "name": "27. Mark Perry – The Groovy Turtle 1:1 (1:07)",
    "fam": "Test 1:1 YT",
    "lvl": 2,
    "bpm": 78,
    "beats": 2,
    "spb": 3,
    "mode12": false,
    "src": "https://www.youtube.com/watch?v=a1LkxK17WmA&t=67s",
    "desc": "100% dosłowny 6-uderzeniowy wzorzec (1:07–4:45): „This is the turtle groove” = akord → R:D → L:muted D → R:tak → L:D → R:D. Takty: (1,4,6) → (1,3,5) → (4,6,8) → (1,3,5).",
    "bars": [
      "R:1+L:4+L:6 R:D L:Dg | R:Ds L:D R:D",
      "L:1+R:3+R:5 R:D L:Dg | R:Ds L:D R:D",
      "L:4+L:6+L:8 R:D L:Dg | R:Ds L:D R:D",
      "L:1+R:3+R:5 R:D L:Dg | R:Ds L:D R:D"
    ]
  },
  {
    "name": "28. Mark Perry – Arpeggios Both Handed 1:1 (0:57)",
    "fam": "Test 1:1 YT",
    "lvl": 2,
    "bpm": 76,
    "beats": 4,
    "spb": 2,
    "mode12": false,
    "src": "https://www.youtube.com/watch?v=MQeEVRHApO0&t=57s",
    "desc": "100% dosłowne arpeggia z double stroke (0:57–2:18): akord 1 (R:1, L:4–6, R:8 i powrót), akord 2 (L:1, R:3–5, L:8 i powrót).",
    "bars": [
      "R:1 L:4 | L:6 R:8 | R:8 L:6 | L:4 R:1",
      "R:1 L:4 | L:6 R:8 | R:8 L:6 | L:4 R:1",
      "L:1 R:3 | R:5 L:8 | L:8 R:5 | R:3 L:1",
      "L:1 R:3 | R:5 L:8 | L:8 R:5 | R:3 L:1"
    ]
  },
  {
    "name": "29. David Kuckhermann – Backbeat Groove 1:1 (1:28)",
    "fam": "Test 1:1 YT",
    "lvl": 2,
    "bpm": 80,
    "beats": 4,
    "spb": 4,
    "mode12": false,
    "src": "https://www.youtube.com/watch?v=KJxG-p_iySM&t=88s",
    "desc": "Dosłowny Step 2–3 (1:28–3:25): R Doom(1), R Slap(2), L 2×tak + bass, R Slap(4) wypełnione ghostami R-L-R-L.",
    "bars": [
      "R:D L:4g R:1g L:4g | R:5s L:4g R:1g L:4g | R:1g L:4s R:1g L:4s | R:5s L:4g R:1g L:4g",
      "R:D L:4g R:1g L:4g | R:5s L:4g R:1g L:4g | R:1g L:4s R:1g L:D | R:5s L:4g R:1g L:4g",
      "R:D L:4g R:1g L:4g | R:5s L:4g R:1g L:4g | R:1g L:4s R:1g L:D | R:5s L:4g R:1g L:4g",
      "R:D L:4g R:1g L:4g | R:5s L:4g R:1g L:4g | R:1g L:4s R:1g L:D | R:5s L:4g R:1s L:4s"
    ]
  },
  {
    "name": "30. David Kuckhermann – Backbeat Melodia 5-6/7-8/7-6/5-4 (4:09)",
    "fam": "Test 1:1 YT",
    "lvl": 3,
    "bpm": 84,
    "beats": 4,
    "spb": 4,
    "mode12": false,
    "src": "https://www.youtube.com/watch?v=KJxG-p_iySM&t=249s",
    "desc": "Dosłowny Step 5 (4:09–5:25): ostatnie 2 szesnastki każdego taktu zastępują tuck melodią: 5-6 → 7-8 → 7-6 → 5-4.",
    "bars": [
      "R:D L:4g R:1g L:4g | R:5s L:4g R:1g L:4g | R:1g L:4s R:1g L:D | R:5s L:4g R:5 L:6",
      "R:D L:4g R:1g L:4g | R:5s L:4g R:1g L:4g | R:1g L:4s R:1g L:D | R:5s L:4g R:7 L:8",
      "R:D L:4g R:1g L:4g | R:5s L:4g R:1g L:4g | R:1g L:4s R:1g L:D | R:5s L:4g R:7 L:6",
      "R:D L:4g R:1g L:4g | R:5s L:4g R:1g L:4g | R:1g L:4s R:1g L:D | R:5s L:4g R:5 L:4"
    ]
  },

// =========================================================================
  // YT-01: Podstawy D Kurd (Mark Perry) — 6 lekcji
  // =========================================================================
  {
    name: "01. Uderzenie i puls na Dingu (4/4)",
    fam: "Wymyślone Neo – YT-01: Podstawy D Kurd (Mark Perry)",
    lvl: 1,
    bpm: 66,
    beats: 4,
    spb: 2,
    mode12: false,
    src: "https://www.youtube.com/watch?v=rqXkzD3vAEU",
    desc: "Spokojny puls w 4/4 na Dingu z dodawaniem dolnych pól 1 (A3) i 2 (Bb3) — adaptacja pod D Kurd 9+1.",
    bars: [
      "R:D - | R:D - | R:D - | R:D -",
      "R:D - | R:1 - | R:D - | L:2 -",
      "R:D - | R:1 - | R:D - | R:3 -",
      "R:D - | L:2 - | R:1 - | R:D -"
    ]
  },
  {
    name: "02. Gra w górę i w dół skali D Kurd",
    fam: "Wymyślone Neo – YT-01: Podstawy D Kurd (Mark Perry)",
    lvl: 1,
    bpm: 72,
    beats: 4,
    spb: 2,
    mode12: false,
    src: "https://www.youtube.com/watch?v=Ow2u15MoIUE",
    desc: "Równe przejście naprzemiennymi rękami od Dinga aż do pola 9 (C5) i powrót w dół — adaptacja pod D Kurd 9+1.",
    bars: [
      "R:D - | R:1 - | L:2 - | R:3 -",
      "L:4 - | R:5 - | L:6 - | R:7 -",
      "L:8 - | R:9 - | L:8 - | R:7 -",
      "L:6 - | R:5 - | L:4 - | R:1 -"
    ]
  },
  {
    name: "03. Arpeggia jedną ręką",
    fam: "Wymyślone Neo – YT-01: Podstawy D Kurd (Mark Perry)",
    lvl: 1,
    bpm: 76,
    beats: 4,
    spb: 2,
    mode12: false,
    src: "https://www.youtube.com/watch?v=3ToFoDDxqZI",
    desc: "Rozłożone akordy grane kolejno jedną dłonią (najpierw prawa, potem lewa) z czasem na wybrzmienie — adaptacja pod D Kurd 9+1.",
    bars: [
      "R:D - | R:1 - | R:3 - | R:5 -",
      "R:7 - | R:5 - | R:3 - | R:1 -",
      "L:2 - | L:4 - | L:6 - | L:8 -",
      "L:6 - | L:4 - | L:2 - | R:D -"
    ]
  },
  {
    name: "04. Arpeggia obiema rękami",
    fam: "Wymyślone Neo – YT-01: Podstawy D Kurd (Mark Perry)",
    lvl: 2,
    bpm: 80,
    beats: 4,
    spb: 2,
    mode12: false,
    src: "https://www.youtube.com/watch?v=MQeEVRHApO0",
    desc: "Płynne arpeggia dzielone między lewą i prawą rękę po akordach Dm, Bb, C i Am — adaptacja pod D Kurd 9+1.",
    bars: [
      "R:D R:1 | L:4 L:6 | L:8 L:6 | L:4 R:1",
      "L:2 L:4 | L:6 R:7 | L:8 R:7 | L:6 L:4",
      "R:3 R:5 | R:7 R:9 | L:8 R:7 | R:5 R:3",
      "R:1 R:3 | R:5 L:8 | R:5 R:3 | R:D -"
    ]
  },
  {
    name: "05. The Groovy Turtle",
    fam: "Wymyślone Neo – YT-01: Podstawy D Kurd (Mark Perry)",
    lvl: 2,
    bpm: 84,
    beats: 4,
    spb: 4,
    mode12: false,
    src: "https://www.youtube.com/watch?v=a1LkxK17WmA",
    desc: "Kołyszący groove Marka Perry'ego łączący stały bas D/1/2 z płynnym ruchem na polach 4–8 — adaptacja pod D Kurd 9+1.",
    bars: [
      "R:D - L:4 - | R:1 - L:6 R:5 | - L:4 R:1 - | L:6 - R:5 -",
      "R:D - L:4 - | R:1 - L:8 R:7 | - L:6 R:5 - | L:4 - R:1 -",
      "L:2 - R:3 - | L:4 - R:7 L:6 | - R:5 L:4 - | R:3 - L:2 -",
      "R:D - L:4 R:1 | L:6 - R:7 L:8 | - L:6 R:5 L:4 | R:3 - R:1 -"
    ]
  },
  {
    name: "06. Motyw Interstellar (3/4)",
    fam: "Wymyślone Neo – YT-01: Podstawy D Kurd (Mark Perry)",
    lvl: 2,
    bpm: 96,
    beats: 3,
    spb: 2,
    mode12: false,
    src: "https://www.youtube.com/watch?v=FrfIS9VJZa4",
    desc: "Hipnotyczny walc w 3/4 oparty na powtarzanym arpeggio ze zmianą basu 1 → 2 → 3 → D — adaptacja pod D Kurd 9+1.",
    bars: [
      "R:1 L:8 | R:1 L:8 | R:1 L:8",
      "L:2 L:8 | L:2 L:8 | L:2 L:8",
      "R:3 L:8 | R:3 L:8 | R:3 L:8",
      "R:D L:8 | R:5 L:8 | R:1 L:4"
    ]
  },

  // =========================================================================
  // YT-02: Handpan Fundamentals (Rosie Bergonzi) — 10 lekcji
  // =========================================================================
  {
    name: "01. Puls: miary i przedtakty (Beats & Offbeats)",
    fam: "Wymyślone Neo – YT-02: Handpan Fundamentals (Rosie Bergonzi)",
    lvl: 1,
    bpm: 70,
    beats: 4,
    spb: 2,
    mode12: false,
    src: "https://www.youtube.com/watch?v=LswyCTXMoo0",
    desc: "Odróżnienie mocnych miar (1–4) od słabych ósemek „i” (offbeats) na Dingu i dolnych polach — adaptacja pod D Kurd 9+1.",
    bars: [
      "R:D - | R:1 - | R:D - | R:1 -",
      "R:D L:4 | R:1 L:4 | R:D L:4 | R:1 -",
      "R:D - | L:2 R:3 | R:D - | R:3 L:4",
      "R:D L:4 | R:1 L:2 | R:3 L:4 | R:1 -"
    ]
  },
  {
    name: "02. Trening 1: Beats & Offbeats",
    fam: "Wymyślone Neo – YT-02: Handpan Fundamentals (Rosie Bergonzi)",
    lvl: 1,
    bpm: 76,
    beats: 4,
    spb: 2,
    mode12: false,
    src: "https://www.youtube.com/watch?v=CFQHuV16IIQ",
    desc: "Ćwiczenie naprzemiennego stawiania nut na miarę i na „i” w równym tempie — adaptacja pod D Kurd 9+1.",
    bars: [
      "R:D L:4 | - R:1 | R:D L:4 | R:1 -",
      "L:2 R:5 | - L:4 | L:2 R:5 | L:4 -",
      "R:3 L:6 | - R:5 | R:3 L:6 | R:5 -",
      "R:D L:4 | - R:5 | L:4 R:3 | R:1 -"
    ]
  },
  {
    name: "03. Szesnastki: wprowadzenie (Semiquavers)",
    fam: "Wymyślone Neo – YT-02: Handpan Fundamentals (Rosie Bergonzi)",
    lvl: 1,
    bpm: 72,
    beats: 4,
    spb: 4,
    mode12: false,
    src: "https://www.youtube.com/watch?v=5co6QkprV8U",
    desc: "Pierwsze wyczucie podziału 1-e-i-a (szesnastki) z długimi pauzami dla kontroli równego tempa — adaptacja pod D Kurd 9+1.",
    bars: [
      "R:D - - - | R:1 L:4 R:1 - | R:D - - - | L:2 R:3 L:4 -",
      "R:D - - - | L:4 R:5 L:6 - | R:D - - - | R:5 L:4 R:3 -",
      "R:D - L:4 - | R:1 L:4 R:5 - | R:D - L:2 - | R:3 L:4 R:1 -",
      "R:D L:4 R:1 L:4 | R:5 - - - | L:4 R:3 L:2 R:1 | R:D - - -"
    ]
  },
  {
    name: "04. Trening 2: Szesnastki (Say and Play)",
    fam: "Wymyślone Neo – YT-02: Handpan Fundamentals (Rosie Bergonzi)",
    lvl: 2,
    bpm: 78,
    beats: 4,
    spb: 4,
    mode12: false,
    src: "https://www.youtube.com/watch?v=LVZKzCMNodY",
    desc: "Utrwalenie równych grup czterech szesnastek w połączeniu z oddechem na końcówkach fraz — adaptacja pod D Kurd 9+1.",
    bars: [
      "R:D L:4 R:1 L:4 | R:5 - L:6 - | R:D L:4 R:1 L:4 | R:3 - L:2 -",
      "R:D L:2 R:3 L:4 | R:5 - L:4 - | R:D L:6 R:5 L:4 | R:1 - - -",
      "L:2 R:3 L:4 R:5 | L:6 - R:7 - | L:6 R:5 L:4 R:3 | L:2 - - -",
      "R:D L:4 R:5 L:6 | R:7 - L:8 - | L:6 R:5 L:4 R:3 | R:1 - R:D -"
    ]
  },
  {
    name: "05. Wprowadzenie do akcentów",
    fam: "Wymyślone Neo – YT-02: Handpan Fundamentals (Rosie Bergonzi)",
    lvl: 2,
    bpm: 80,
    beats: 4,
    spb: 4,
    mode12: false,
    src: "https://www.youtube.com/watch?v=vg7z07dej1A",
    desc: "Kontrast między głośnymi akcentami (normal) a cichym tłem (ghost notes) w równym przebiegu — adaptacja pod D Kurd 9+1.",
    bars: [
      "R:D L:4g R:1g L:4g | R:5 L:4g R:1g L:4g | R:D L:4g R:1g L:4g | R:3 L:2g R:1g L:4g",
      "L:2 R:3g L:4g R:5g | L:6 R:5g L:4g R:3g | L:2 R:3g L:4g R:5g | R:7 L:6g R:5g L:4g",
      "R:3 L:4g R:5g L:6g | R:7 L:6g R:5g L:4g | R:3 L:4g R:5g L:6g | R:9 L:8g R:7g R:5g",
      "R:D L:4g R:1g L:4g | R:5 L:6g R:7g L:8g | R:5 L:4g R:3g L:2g | R:1 - - -"
    ]
  },
  {
    name: "06. Ghost Notes (ciche nuty)",
    fam: "Wymyślone Neo – YT-02: Handpan Fundamentals (Rosie Bergonzi)",
    lvl: 2,
    bpm: 82,
    beats: 4,
    spb: 4,
    mode12: false,
    src: "https://www.youtube.com/watch?v=mYuWNbYOBF4",
    desc: "Wypełnianie przestrzeni miękkimi uderzeniami ghost (g) między wyraźnymi dźwiękami melodii — adaptacja pod D Kurd 9+1.",
    bars: [
      "R:D - L:4g R:1g | L:6 - R:5g L:4g | R:D - L:4g R:1g | R:5 - L:4g R:3g",
      "L:2 - R:3g L:4g | R:7 - L:6g R:5g | L:2 - R:3g L:4g | L:6 - R:5g L:4g",
      "R:3 - L:4g R:5g | R:9 - L:8g R:7g | R:3 - L:4g R:5g | R:7 - L:6g R:5g",
      "R:D - L:4g R:1g | L:8 - R:7g L:6g | R:5 - L:4g R:3g | R:1 - - -"
    ]
  },
  {
    name: "07. Tłumienie i slapy (Muting Strokes)",
    fam: "Wymyślone Neo – YT-02: Handpan Fundamentals (Rosie Bergonzi)",
    lvl: 2,
    bpm: 82,
    beats: 4,
    spb: 4,
    mode12: false,
    src: "https://www.youtube.com/watch?v=7bWWEzjNHlk",
    desc: "Łączenie krótkich, tłumionych uderzeń slap (s) z otwartym brzmieniem Dinga i pierścienia — adaptacja pod D Kurd 9+1.",
    bars: [
      "R:D - L:4g - | R:5s - L:4g R:1 | R:D - L:4g - | R:5s - L:6g -",
      "R:D - L:2g - | R:5s - L:4g R:3 | R:D - L:2g - | L:4s - R:3g -",
      "R:D - L:4g R:1 | R:5s - L:6g - | R:D - R:7g - | L:8s - R:7g R:5",
      "R:D - L:4g - | R:5s - L:4g R:3 | L:2 - R:1 - | L:4s - R:1g -"
    ]
  },
  {
    name: "08. Melodyczne tłumienie (Melodic Muting)",
    fam: "Wymyślone Neo – YT-02: Handpan Fundamentals (Rosie Bergonzi)",
    lvl: 2,
    bpm: 84,
    beats: 4,
    spb: 4,
    mode12: false,
    src: "https://www.youtube.com/watch?v=UbW5qj8TUlE",
    desc: "Krótkie perkusyjne slapy (s) wplecione w płynną linię melodyczną na polach 4–8 — adaptacja pod D Kurd 9+1.",
    bars: [
      "R:D - L:4 - | R:5s - L:6 R:5 | - L:4 R:1 - | L:4s - R:3 -",
      "R:D - L:4 - | R:7s - L:8 R:7 | - L:6 R:5 - | L:4s - R:1 -",
      "L:2 - R:3 - | L:4s - R:5 L:6 | - R:7 L:6 - | R:5s - L:4 -",
      "R:D - L:6 R:5 | R:7s - L:8 R:9 | L:8 - R:7 L:6 | R:5s - L:4 -"
    ]
  },
  {
    name: "09. Rytm Clave (z Amy Naylor)",
    fam: "Wymyślone Neo – YT-02: Handpan Fundamentals (Rosie Bergonzi)",
    lvl: 2,
    bpm: 88,
    beats: 4,
    spb: 2,
    mode12: false,
    src: "https://www.youtube.com/watch?v=n-WHF-IvW_A",
    desc: "Słynny szkielet Son Clave (3-2) przeniesiony na handpan z melodią wokół akordów Dm–Bb–C — adaptacja pod D Kurd 9+1.",
    bars: [
      "R:D - | - L:4 | - - | R:5 -",
      "- - | L:6 - | - - | R:5 -",
      "L:2 - | - L:4 | - - | R:7 -",
      "- - | L:6 - | R:3 - | R:1 -"
    ]
  },
  {
    name: "10. Technika Split Hand & 6/8 Play-Along",
    fam: "Wymyślone Neo – YT-02: Handpan Fundamentals (Rosie Bergonzi)",
    lvl: 3,
    bpm: 84,
    beats: 2,
    spb: 3,
    mode12: false,
    src: "https://www.youtube.com/watch?v=DWwEO0a0PPI",
    desc: "Taneczny play-along 6/8 z szybkimi zmianami akordów Dm, Am, Bb i C — adaptacja pod D Kurd 9+1.",
    bars: [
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

  // =========================================================================
  // YT-03: Kurs 4/4 i rytmy (Handpan 360) — 7 lekcji
  // =========================================================================
  {
    name: "01. Podstawy rytmu na 8 (8 Count Intro)",
    fam: "Wymyślone Neo – YT-03: Kurs 4/4 i rytmy (Handpan 360)",
    lvl: 1,
    bpm: 68,
    beats: 4,
    spb: 2,
    mode12: false,
    src: "https://www.youtube.com/watch?v=MU4C2lFw2E4",
    desc: "Liczenie do 8 (cztery miary z ósemkami) i pewne stawianie uderzeń na wybranych pozycjach — adaptacja pod D Kurd 9+1.",
    bars: [
      "R:D - | R:1 - | L:2 - | R:3 -",
      "R:D - | R:1 L:4 | R:D - | L:4 -",
      "R:D R:1 | L:2 - | R:3 L:4 | R:1 -",
      "R:D - | L:2 R:3 | L:4 R:5 | L:4 -"
    ]
  },
  {
    name: "02. Skala i ćwiczenie nr 1",
    fam: "Wymyślone Neo – YT-03: Kurs 4/4 i rytmy (Handpan 360)",
    lvl: 1,
    bpm: 74,
    beats: 4,
    spb: 2,
    mode12: false,
    src: "https://www.youtube.com/watch?v=WpHT5UB5qJw",
    desc: "Płynne poruszanie się sąsiednimi stopniami skali D Kurd dla równego brzmienia każdej nuty — adaptacja pod D Kurd 9+1.",
    bars: [
      "R:D R:1 | L:2 R:3 | L:4 - | R:3 -",
      "R:1 L:2 | R:3 L:4 | R:5 - | L:4 -",
      "R:3 L:4 | R:5 L:6 | R:7 - | L:6 -",
      "R:5 L:6 | R:7 L:8 | R:9 L:8 | R:7 -"
    ]
  },
  {
    name: "03. Proste groove'y 4/4 – Cz. 1 (Rhythm & Fills)",
    fam: "Wymyślone Neo – YT-03: Kurs 4/4 i rytmy (Handpan 360)",
    lvl: 1,
    bpm: 78,
    beats: 4,
    spb: 2,
    mode12: false,
    src: "https://www.youtube.com/watch?v=Pvcj728n9b4",
    desc: "Podstawowy groove 4/4 z krótkim przejściem (fill) w czwartym takcie — adaptacja pod D Kurd 9+1.",
    bars: [
      "R:D - | L:4s - | R:1 L:2 | R:3 -",
      "R:D - | L:4s - | R:1 L:4 | R:5 -",
      "R:D - | L:4s - | L:6 R:5 | L:4 -",
      "R:D L:2 | R:3 L:4 | R:5 L:6 | R:5 R:3"
    ]
  },
  {
    name: "04. Rytmy 4/4 – Cz. 2 (Up-Beat Accents)",
    fam: "Wymyślone Neo – YT-03: Kurs 4/4 i rytmy (Handpan 360)",
    lvl: 2,
    bpm: 82,
    beats: 4,
    spb: 2,
    mode12: false,
    src: "https://www.youtube.com/watch?v=L7s_v70-Mtg",
    desc: "Akcentowanie słabych części taktu („i”) nad pulsującym basem — adaptacja pod D Kurd 9+1.",
    bars: [
      "R:D L:4 | R:1g L:6 | R:D R:5 | R:1g L:4",
      "L:2 R:5 | R:3g L:6 | L:2 R:7 | R:3g L:4",
      "R:3 L:6 | R:5g R:7 | R:3 R:9 | L:8g R:7",
      "R:D L:4 | R:1g L:6 | R:5 L:4 | R:3 R:1"
    ]
  },
  {
    name: "05. Ozdobnik rytmiczny 3-3-2 (Flourish)",
    fam: "Wymyślone Neo – YT-03: Kurs 4/4 i rytmy (Handpan 360)",
    lvl: 2,
    bpm: 86,
    beats: 4,
    spb: 2,
    mode12: false,
    src: "https://www.youtube.com/watch?v=LhQyU452P_U",
    desc: "Efektowny podział 3+3+2 z krótkim ozdobnikiem melodycznym na końcu taktu — adaptacja pod D Kurd 9+1.",
    bars: [
      "R:D L:4g | R:1 L:6 | R:5g L:8 | R:7 L:6",
      "L:2 R:3g | L:4 L:6 | R:5g R:7 | L:6 L:4",
      "R:3 L:4g | R:5 R:7 | L:8g R:9 | L:8 R:7",
      "R:D L:4g | R:1 L:6 | R:5g L:4 | R:3 R:1"
    ]
  },
  {
    name: "06. Uderzenie w krawędź (Shoulder Tone)",
    fam: "Wymyślone Neo – YT-03: Kurs 4/4 i rytmy (Handpan 360)",
    lvl: 2,
    bpm: 84,
    beats: 4,
    spb: 4,
    mode12: false,
    src: "https://www.youtube.com/watch?v=SvR3c7XVflg",
    desc: "Naprzemienne wykorzystywanie perkusyjnego uderzenia w bok/krawędź (slap, s) i śpiewnych nut melodii — adaptacja pod D Kurd 9+1.",
    bars: [
      "R:D - L:4g - | R:5s - L:4g R:1 | L:6 - R:1g L:4 | R:5s - R:3g -",
      "R:D - L:2g - | R:5s - L:6g R:3 | R:7 - L:6g L:4 | R:5s - L:4g -",
      "R:D - L:4g R:1 | R:7s - L:8g L:6 | R:5 - L:4g R:3 | L:4s - R:1g -",
      "R:D - L:4g - | R:5s - L:6g R:7 | L:8 - R:5g L:4 | R:3s - R:1 -"
    ]
  },
  {
    name: "07. Rytm 3 + Paradiddle",
    fam: "Wymyślone Neo – YT-03: Kurs 4/4 i rytmy (Handpan 360)",
    lvl: 3,
    bpm: 88,
    beats: 4,
    spb: 4,
    mode12: false,
    src: "https://www.youtube.com/watch?v=OtPvAKOE_hg",
    desc: "Połączenie grupy trójkowej z klasycznym paradiddlem (R-L-R-R / L-R-L-L) na D Kurd — adaptacja pod D Kurd 9+1.",
    bars: [
      "R:D L:4 R:1 R:1 | L:6 R:5 L:4 L:4 | R:D L:4 R:5 R:5 | L:6 R:7 L:8 L:8",
      "L:2 R:3 L:4 L:4 | R:5 L:6 R:7 R:7 | L:2 R:3 L:4 L:4 | R:5 L:4 R:3 R:3",
      "R:3 L:4 R:5 R:5 | L:6 R:7 L:8 L:8 | R:9 L:8 R:7 R:7 | L:6 R:5 L:4 L:4",
      "R:D L:4 R:1 R:1 | L:6 R:5 L:4 L:4 | R:D L:2 R:3 R:3 | L:4 R:1 R:D -"
    ]
  },

  // =========================================================================
  // YT-04: Kurs D Kurd od zera (Artemiy Starod) — 7 lekcji
  // =========================================================================
  {
    name: "01. Pierwszy rytm od zera",
    fam: "Wymyślone Neo – YT-04: Kurs D Kurd od zera (Artemiy Starod)",
    lvl: 1,
    bpm: 68,
    beats: 4,
    spb: 2,
    mode12: false,
    src: "https://www.youtube.com/watch?v=O4uzdIrrYuw",
    desc: "Pierwszy prosty groove na D Kurd z przestrzenią na wybrzmienie Dinga i dolnych pól — adaptacja pod D Kurd 9+1.",
    bars: [
      "R:D - | L:2 - | R:1 - | L:4 -",
      "R:D - | R:3 - | L:2 - | R:1 -",
      "R:D - | L:4 - | R:3 - | L:2 -",
      "R:D - | L:2 R:3 | L:4 - | R:1 -"
    ]
  },
  {
    name: "02. Akordy na D Kurd",
    fam: "Wymyślone Neo – YT-04: Kurs D Kurd od zera (Artemiy Starod)",
    lvl: 1,
    bpm: 72,
    beats: 4,
    spb: 2,
    mode12: false,
    src: "https://www.youtube.com/watch?v=ip1NE3Szg8Y",
    desc: "Podstawowe dwudźwięki R+L budujące akordy Dm, Bb, C i Am na D Kurd — adaptacja pod D Kurd 9+1.",
    bars: [
      "R:D+L:4 - | R:1+L:6 - | L:4 - | R:1 -",
      "L:2+R:5 - | L:4+L:6 - | R:7 - | L:6 -",
      "R:3+R:7 - | R:5+R:9 - | L:8 - | R:7 -",
      "R:1+R:5 - | R:3+L:8 - | R:5 - | R:D -"
    ]
  },
  {
    name: "03. Rytm afrykański – Cz. 1 (podstawa)",
    fam: "Wymyślone Neo – YT-04: Kurs D Kurd od zera (Artemiy Starod)",
    lvl: 2,
    bpm: 80,
    beats: 4,
    spb: 3,
    mode12: false,
    src: "https://www.youtube.com/watch?v=6MG3RR5O7tQ",
    desc: "Afrykańskie kołysanie trójkowe (12/8) oparte na głębokim Dingu i polach 1–4 — adaptacja pod D Kurd 9+1.",
    bars: [
      "R:D - L:4 | R:1 - L:4 | R:D - L:6 | R:5 - L:4",
      "L:2 - R:3 | L:4 - R:3 | L:2 - R:7 | L:6 - L:4",
      "R:D - L:4 | R:1 - L:6 | R:5 - L:4 | R:3 - R:1",
      "R:D - L:4 | L:2 - R:3 | L:4 - R:5 | R:1 - -"
    ]
  },
  {
    name: "04. Rytm afrykański – Cz. 2 (żywy groove)",
    fam: "Wymyślone Neo – YT-04: Kurs D Kurd od zera (Artemiy Starod)",
    lvl: 2,
    bpm: 84,
    beats: 4,
    spb: 3,
    mode12: false,
    src: "https://www.youtube.com/watch?v=kETEwQxUXmU",
    desc: "Dodanie cichych ghost notes (g) i slapów (s) nadających trójkowemu groove'owi puls — adaptacja pod D Kurd 9+1.",
    bars: [
      "R:D L:4g R:1g | R:5s - L:4 | R:D L:4g R:1g | L:6 - R:5",
      "L:2 R:3g L:4g | R:7s - L:6 | L:2 R:3g L:4g | R:5 - L:4",
      "R:D L:4g R:1g | R:5s - L:6 | R:7 L:6g R:5g | L:4s - R:3",
      "R:D L:4g R:1g | R:5s - L:4 | L:2 R:3g R:1 | R:D - -"
    ]
  },
  {
    name: "05. Rytm afrykański – Cz. 3 (finałowy rysunek)",
    fam: "Wymyślone Neo – YT-04: Kurs D Kurd od zera (Artemiy Starod)",
    lvl: 2,
    bpm: 88,
    beats: 4,
    spb: 3,
    mode12: false,
    src: "https://www.youtube.com/watch?v=fxyzZQ5-z3g",
    desc: "Pełny wzorzec afrykański z dwudźwiękami i szeroką melodią po górnych polach 6–9 — adaptacja pod D Kurd 9+1.",
    bars: [
      "R:D+L:4 R:1g L:4g | R:5s L:6 R:1g | R:D L:6g R:5 | L:8s R:7 L:6",
      "L:2+R:5 R:3g L:4g | R:7s L:6 R:3g | L:2 L:4g R:5 | R:9s L:8 R:7",
      "R:3+R:7 R:5g L:6g | L:8s R:7 R:5g | R:3 R:5g R:7 | R:9s L:8 R:5",
      "R:D+L:4 R:1g L:4g | R:5s L:6 R:5 | L:4 R:3g L:2 | R:1s - -"
    ]
  },
  {
    name: "06. Wschodni rytm Talla 8/8",
    fam: "Wymyślone Neo – YT-04: Kurs D Kurd od zera (Artemiy Starod)",
    lvl: 2,
    bpm: 92,
    beats: 4,
    spb: 2,
    mode12: false,
    src: "https://www.youtube.com/watch?v=SVat8drBnWk",
    desc: "Asymetryczny wschodni puls 3+3+2 / 2+2+2+2 przeniesiony na D Kurd z akcentem slapa — adaptacja pod D Kurd 9+1.",
    bars: [
      "R:D L:4g | R:5s L:4g | R:1 L:6 | R:5s -",
      "R:D L:4g | R:5s L:6g | R:7 L:8 | R:5s -",
      "L:2 R:3g | L:4s R:5g | L:6 R:7 | L:4s -",
      "R:D L:4g | R:5s L:4g | R:3 L:2 | R:1s -"
    ]
  },
  {
    name: "07. Improwizacja na D Kurd",
    fam: "Wymyślone Neo – YT-04: Kurs D Kurd od zera (Artemiy Starod)",
    lvl: 3,
    bpm: 84,
    beats: 4,
    spb: 4,
    mode12: false,
    src: "https://www.youtube.com/watch?v=6KbkKjxnFYA",
    desc: "Swobodna fraza improwizacyjna przechodząca przez akordy i kontrasty dynamiczne (ghost, akord, przestrzeń) — adaptacja pod D Kurd 9+1.",
    bars: [
      "R:D+L:4 - L:4g R:1 | L:6 - R:5 - | L:8 - R:7 L:6 | R:5 - L:4g R:1",
      "L:2+R:5 - R:3g L:4 | R:7 - L:6 - | R:9 - L:8 R:7 | L:6 - L:4g L:2",
      "R:3+R:7 - R:5g R:7 | R:9 - L:8 - | R:7 - R:5 R:3 | R:5 - L:4g R:3",
      "R:D+L:4 - R:1 L:6 | R:5 - L:4 R:1 | R:D - - L:4g | R:D+L:8 - - -"
    ]
  },

  // =========================================================================
  // YT-05: Handpanuary D Kurd (Amy Naylor) — 13 lekcji (Day 1..13)
  // =========================================================================
  {
    name: "01. Day 1: Relax + Flow",
    fam: "Wymyślone Neo – YT-05: Handpanuary D Kurd (Amy Naylor)",
    lvl: 1,
    bpm: 68,
    beats: 4,
    spb: 2,
    mode12: false,
    src: "https://www.youtube.com/watch?v=v4UQTY9n44w",
    desc: "Spokojny, odprężający przepływ po akordach Dm i Bb z długim wybrzmieniem — adaptacja pod D Kurd 9+1.",
    bars: [
      "R:D - | R:1 L:4 | L:6 - | L:4 -",
      "L:2 - | L:4 L:6 | R:7 - | L:6 -",
      "R:D - | L:4 R:5 | L:6 - | R:5 -",
      "L:2 - | R:3 L:4 | R:1 - | R:D -"
    ]
  },
  {
    name: "02. Day 2: Calm",
    fam: "Wymyślone Neo – YT-05: Handpanuary D Kurd (Amy Naylor)",
    lvl: 1,
    bpm: 66,
    beats: 4,
    spb: 2,
    mode12: false,
    src: "https://www.youtube.com/watch?v=qoMQiXLuWFU",
    desc: "Wyciszające, oszczędne frazy melodyczne skupione na miękkim dotyku — adaptacja pod D Kurd 9+1.",
    bars: [
      "R:D - | - L:4 | R:5 - | - L:4",
      "R:3 - | - R:5 | L:6 - | - R:5",
      "L:2 - | - L:4 | R:3 - | - L:2",
      "R:D - | R:1 - | L:4 - | R:D -"
    ]
  },
  {
    name: "03. Day 3: Stillness",
    fam: "Wymyślone Neo – YT-05: Handpanuary D Kurd (Amy Naylor)",
    lvl: 1,
    bpm: 64,
    beats: 4,
    spb: 2,
    mode12: false,
    src: "https://www.youtube.com/watch?v=RCN3Wc2fQ0c",
    desc: "Medytacyjna przestrzeń i pauzy pozwalające usłyszeć alikwoty hanga — adaptacja pod D Kurd 9+1.",
    bars: [
      "R:D - | - - | L:4 - | R:1 -",
      "L:6 - | - - | R:5 - | L:4 -",
      "L:2 - | - - | R:3 - | L:4 -",
      "R:D - | - - | R:1 - | R:D -"
    ]
  },
  {
    name: "04. Day 4: Creativity",
    fam: "Wymyślone Neo – YT-05: Handpanuary D Kurd (Amy Naylor)",
    lvl: 1,
    bpm: 74,
    beats: 4,
    spb: 2,
    mode12: false,
    src: "https://www.youtube.com/watch?v=v4zC_oGNlEs",
    desc: "Prosty motyw pytająco-odpowiadający z wyjściem na jaśniejsze pola 6, 7 i 8 — adaptacja pod D Kurd 9+1.",
    bars: [
      "R:D R:1 | L:4 R:5 | L:6 - | L:4 -",
      "R:3 R:5 | R:7 L:8 | R:7 - | R:5 -",
      "L:2 L:4 | L:6 R:7 | L:6 - | L:4 -",
      "R:D R:1 | L:4 R:5 | L:4 R:3 | R:1 -"
    ]
  },
  {
    name: "05. Day 5: Ease of Flow",
    fam: "Wymyślone Neo – YT-05: Handpanuary D Kurd (Amy Naylor)",
    lvl: 2,
    bpm: 78,
    beats: 4,
    spb: 2,
    mode12: false,
    src: "https://www.youtube.com/watch?v=HQGJemIXKCo",
    desc: "Ciągły, miękki przepływ ósemkowy łączący bas i środkowy pierścień bez zrywania tempa — adaptacja pod D Kurd 9+1.",
    bars: [
      "R:D L:4 | R:1 L:6 | R:5 L:4 | R:1 -",
      "L:2 L:4 | R:3 L:6 | R:7 L:6 | L:4 -",
      "R:3 R:5 | L:4 R:7 | R:9 L:8 | R:7 -",
      "R:1 R:5 | R:3 L:6 | R:5 L:4 | R:D -"
    ]
  },
  {
    name: "06. Day 6: Balance",
    fam: "Wymyślone Neo – YT-05: Handpanuary D Kurd (Amy Naylor)",
    lvl: 2,
    bpm: 76,
    beats: 2,
    spb: 3,
    mode12: false,
    src: "https://www.youtube.com/watch?v=dkkYxeD4oCI",
    desc: "Zrównoważone falowanie w metrum 6/8 z symetryczną pracą lewej i prawej dłoni — adaptacja pod D Kurd 9+1.",
    bars: [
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
    name: "07. Day 7: Ease Tension",
    fam: "Wymyślone Neo – YT-05: Handpanuary D Kurd (Amy Naylor)",
    lvl: 2,
    bpm: 74,
    beats: 4,
    spb: 2,
    mode12: false,
    src: "https://www.youtube.com/watch?v=Yi5uCMz3VjQ",
    desc: "Ciepłe współbrzmienia R+L rozładowujące napięcie w progresji Dm → C → Bb → Dm — adaptacja pod D Kurd 9+1.",
    bars: [
      "R:D+L:4 - | R:1 L:6 | R:5 L:4 | R:1 -",
      "R:3+R:7 - | R:5 R:9 | L:8 R:7 | R:5 -",
      "L:2+L:6 - | L:4 R:7 | L:6 L:4 | L:2 -",
      "R:D+L:4 - | R:1 L:6 | R:5 L:4 | R:D -"
    ]
  },
  {
    name: "08. Day 8: Deep Focus",
    fam: "Wymyślone Neo – YT-05: Handpanuary D Kurd (Amy Naylor)",
    lvl: 2,
    bpm: 80,
    beats: 4,
    spb: 4,
    mode12: false,
    src: "https://www.youtube.com/watch?v=1V1qTvRjaVI",
    desc: "Hipnotyczny, skupiony ostinato w szesnastkach z cichymi ghost notes (g) — adaptacja pod D Kurd 9+1.",
    bars: [
      "R:D - L:4g R:1 | L:6 - R:5g L:4 | R:D - L:4g R:1 | L:8 - R:7g L:6",
      "L:2 - R:3g L:4 | R:7 - L:6g L:4 | L:2 - R:3g L:4 | L:6 - R:5g L:4",
      "R:3 - L:4g R:5 | R:9 - L:8g R:7 | R:3 - L:4g R:5 | R:7 - L:6g R:5",
      "R:D - L:4g R:1 | L:6 - R:5g L:4 | R:3 - L:2g R:1 | R:D - - -"
    ]
  },
  {
    name: "09. Day 9: Empty The Mind",
    fam: "Wymyślone Neo – YT-05: Handpanuary D Kurd (Amy Naylor)",
    lvl: 2,
    bpm: 72,
    beats: 4,
    spb: 2,
    mode12: false,
    src: "https://www.youtube.com/watch?v=LkKed8FHMWw",
    desc: "Powolne, powtarzalne koło melodyczne budujące spokój i równą dynamikę — adaptacja pod D Kurd 9+1.",
    bars: [
      "R:D - | L:4 L:6 | R:5 - | L:4 R:1",
      "L:2 - | L:4 R:7 | L:6 - | L:4 R:3",
      "R:3 - | R:5 R:9 | L:8 - | R:7 R:5",
      "R:D - | L:4 L:6 | R:5 R:3 | R:1 -"
    ]
  },
  {
    name: "10. Day 10: Breathe (utwór)",
    fam: "Wymyślone Neo – YT-05: Handpanuary D Kurd (Amy Naylor)",
    lvl: 2,
    bpm: 76,
    beats: 4,
    spb: 2,
    mode12: false,
    src: "https://www.youtube.com/watch?v=UEpyJjy5Iv0",
    desc: "Ośmiotaktowa miniatura melodyczna Breathe łącząca dwudźwięki R+L z oddechem na końcach fraz — adaptacja pod D Kurd 9+1.",
    bars: [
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
    name: "11. Day 11: Healing",
    fam: "Wymyślone Neo – YT-05: Handpanuary D Kurd (Amy Naylor)",
    lvl: 2,
    bpm: 70,
    beats: 4,
    spb: 2,
    mode12: false,
    src: "https://www.youtube.com/watch?v=uRJGdMStoJM",
    desc: "Łagodna, śpiewna progresja w wolnym tempie eksponująca ciepły rejestr środkowy — adaptacja pod D Kurd 9+1.",
    bars: [
      "R:D - | R:1 L:4 | R:5 - | L:6 L:4",
      "R:3 - | R:5 R:7 | L:8 - | R:7 R:5",
      "L:2 - | L:4 L:6 | R:7 - | L:6 L:4",
      "R:D - | R:1 L:4 | R:3 - | R:D -"
    ]
  },
  {
    name: "12. Day 12: Express",
    fam: "Wymyślone Neo – YT-05: Handpanuary D Kurd (Amy Naylor)",
    lvl: 3,
    bpm: 86,
    beats: 4,
    spb: 4,
    mode12: false,
    src: "https://www.youtube.com/watch?v=FPntOlSePr4",
    desc: "Ekspresyjny pattern szesnastkowy łączący mocne akordy R+L, ghost notes i szybkie zejścia po skali — adaptacja pod D Kurd 9+1.",
    bars: [
      "R:D+L:4 - L:4g R:1 | L:6 R:5 L:4g R:1 | R:D+L:8 - R:7g L:6 | R:5 L:4 R:3g R:1",
      "L:2+R:5 - R:3g L:4 | R:7 L:6 L:4g L:2 | L:2+L:6 - R:7g L:8 | R:7 L:6 R:5g L:4",
      "R:3+R:7 - R:5g R:7 | R:9 L:8 R:7g R:5 | R:3+R:9 - L:8g R:7 | R:5 R:3 L:4g R:3",
      "R:D+L:4 - R:1g L:6 | L:8 R:7 L:6g R:5 | L:4 R:3 L:2g R:1 | R:D+L:4 - - -"
    ]
  },
  {
    name: "13. Day 13: Melt Stress",
    fam: "Wymyślone Neo – YT-05: Handpanuary D Kurd (Amy Naylor)",
    lvl: 3,
    bpm: 82,
    beats: 4,
    spb: 4,
    mode12: false,
    src: "https://www.youtube.com/watch?v=l15087FaZQU",
    desc: "Gęsta, płynąca faktura w spokojnym tempie z delikatnym przeplataniem rąk — adaptacja pod D Kurd 9+1.",
    bars: [
      "R:D L:4g R:1 L:6 | R:5 L:4g R:1 L:4 | R:D L:4g R:5 L:8 | R:7 L:6g R:5 L:4",
      "L:2 L:4g R:3 L:6 | R:7 L:6g L:4 L:2 | L:2 L:4g R:5 L:6 | R:9 L:8g R:7 L:6",
      "R:3 R:5g L:4 R:7 | R:9 L:8g R:7 R:5 | R:3 R:5g R:7 L:8 | R:7 R:5g L:4 R:3",
      "R:D L:4g R:1 L:6 | R:5 L:4g R:3 L:2 | R:1 L:4g R:5 L:4 | R:D - - -"
    ]
  },

  // =========================================================================
  // YT-06: D Kurd 10 Tutorials (Malte Marten) — 8 lekcji
  // =========================================================================
  {
    name: "01. Prosta melodia medytacyjna (D Kurd 10)",
    fam: "Wymyślone Neo – YT-06: D Kurd 10 Tutorials (Malte Marten)",
    lvl: 1,
    bpm: 68,
    beats: 4,
    spb: 2,
    mode12: false,
    src: "https://www.youtube.com/watch?v=styU315bBl0",
    desc: "Spokojna, płynąca melodia medytacyjna specjalnie pod 10-polowy D Kurd — adaptacja pod D Kurd 9+1.",
    bars: [
      "R:D - | R:1 L:4 | R:5 - | L:6 -",
      "L:8 - | R:7 L:6 | R:5 - | L:4 -",
      "L:2 - | L:4 R:5 | L:6 - | R:7 -",
      "R:D - | R:1 L:4 | R:3 - | R:D -"
    ]
  },
  {
    name: "02. Favorite Pattern – Pierwsze kroki (00:43)",
    fam: "Wymyślone Neo – YT-06: D Kurd 10 Tutorials (Malte Marten)",
    lvl: 2,
    bpm: 76,
    beats: 4,
    spb: 4,
    mode12: false,
    src: "https://www.youtube.com/watch?v=WDfrrr912dw&t=43s",
    desc: "Uproszczony szkielet ulubionego patternu Malte Martena na D Kurd 10 (Ding, 1, 4 i ghosty) — adaptacja pod D Kurd 9+1.",
    bars: [
      "R:D - L:4g - | R:1 - - - | L:4 - R:1g - | R:5 - - -",
      "R:D - L:4g - | R:1 - - - | L:6 - R:1g - | L:4 - - -",
      "R:D - L:4g - | L:2 - - - | L:4 - R:3g - | R:5 - - -",
      "R:D - L:4g - | R:1 - - - | L:4 - R:1g - | R:D - - -"
    ]
  },
  {
    name: "03. Favorite Pattern – Cały pattern (04:11)",
    fam: "Wymyślone Neo – YT-06: D Kurd 10 Tutorials (Malte Marten)",
    lvl: 2,
    bpm: 84,
    beats: 4,
    spb: 4,
    mode12: false,
    src: "https://www.youtube.com/watch?v=WDfrrr912dw&t=251s",
    desc: "Pełny płynący pattern Malte Martena na D Kurd 10 z ghost notes (g) i wznoszącą melodią — adaptacja pod D Kurd 9+1.",
    bars: [
      "R:D - L:4g R:1 | L:4 - R:1g R:5 | L:6 - R:1g L:4 | R:5 - L:4g R:1",
      "R:D - L:4g L:2 | L:4 - R:3g L:6 | R:7 - L:4g L:6 | R:5 - L:4g R:3",
      "R:D - L:4g R:1 | L:4 - R:5g L:6 | R:7 - L:8g L:6 | R:5 - L:4g R:1",
      "L:2 - R:3g L:4 | R:5 - L:6g R:7 | L:8 - R:5g L:6 | L:4 - R:1g -"
    ]
  },
  {
    name: "04. Uplifting Pattern (D Kurd 10)",
    fam: "Wymyślone Neo – YT-06: D Kurd 10 Tutorials (Malte Marten)",
    lvl: 2,
    bpm: 86,
    beats: 4,
    spb: 4,
    mode12: false,
    src: "https://www.youtube.com/watch?v=lFtUAiRqGDk",
    desc: "Jasny, unoszący pattern wykorzystujący górne pola 8 (A4) i 9 (C5) na D Kurd 10 — adaptacja pod D Kurd 9+1.",
    bars: [
      "R:D - L:4 R:1 | L:6 - R:7 L:8 | R:9 - L:8 R:7 | L:6 - R:5 L:4",
      "L:2 - R:3 L:4 | L:6 - R:7 L:8 | R:7 - L:6 R:5 | L:4 - R:3 L:2",
      "R:3 - R:5 R:7 | R:9 - L:8 R:7 | R:9 - L:8 R:7 | R:5 - L:4 R:3",
      "R:D - L:4 R:1 | L:6 - R:5 L:4 | R:5 - L:6 R:7 | L:8 - - -"
    ]
  },
  {
    name: "05. Progresja 3-3-2: Dm–Bb–C (01:58)",
    fam: "Wymyślone Neo – YT-06: D Kurd 10 Tutorials (Malte Marten)",
    lvl: 2,
    bpm: 86,
    beats: 4,
    spb: 2,
    mode12: false,
    src: "https://www.youtube.com/watch?v=V7DYY05gUT0&t=118s",
    desc: "Progresja Dm → Bb → C → Dm w klasycznym podziale 3+3+2 — adaptacja pod D Kurd 9+1.",
    bars: [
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
    name: "06. Progresja 3-3-2: Wysokie nuty (05:08)",
    fam: "Wymyślone Neo – YT-06: D Kurd 10 Tutorials (Malte Marten)",
    lvl: 2,
    bpm: 88,
    beats: 4,
    spb: 2,
    mode12: false,
    src: "https://www.youtube.com/watch?v=V7DYY05gUT0&t=308s",
    desc: "Druga progresja 3-3-2 z akordami dwuręcznymi R+L i wysokim C5 (9) — adaptacja pod D Kurd 9+1.",
    bars: [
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
    name: "07. The Trance Groove",
    fam: "Wymyślone Neo – YT-06: D Kurd 10 Tutorials (Malte Marten)",
    lvl: 3,
    bpm: 96,
    beats: 4,
    spb: 4,
    mode12: false,
    src: "https://www.youtube.com/watch?v=VIoHvJncSjU",
    desc: "Napędowy, hipnotyczny trance groove z powtarzalnym ruchem bas–góra i cichymi ghostami — adaptacja pod D Kurd 9+1.",
    bars: [
      "R:D L:4g R:1 L:4g | R:D L:6g R:5 L:4g | R:D L:4g R:1 L:8g | R:7 L:6g R:5 L:4g",
      "L:2 R:3g L:4 R:3g | L:2 L:6g R:7 L:4g | L:2 R:3g L:4 R:9g | L:8 R:7g L:6 L:4g",
      "R:3 L:4g R:5 L:4g | R:3 R:7g R:9 R:5g | R:3 L:4g R:5 L:8g | R:7 R:5g L:4 R:3g",
      "R:D L:4g R:1 L:4g | R:5 L:6g R:7 L:8g | R:5 L:4g R:3 L:2g | R:1 - L:4g R:1g"
    ]
  },
  {
    name: "08. Caribbean Rhythm na D Kurd",
    fam: "Wymyślone Neo – YT-06: D Kurd 10 Tutorials (Malte Marten)",
    lvl: 3,
    bpm: 92,
    beats: 4,
    spb: 4,
    mode12: false,
    src: "https://www.youtube.com/watch?v=BAPL3mWUjR4",
    desc: "Synkopowany karaibski rytm z akcentami na „i”, slapami (s) i słonecznym ruchem melodii — adaptacja pod D Kurd 9+1.",
    bars: [
      "R:D - L:4 R:1g | - L:6 R:5s - | R:D - L:4 R:1g | - R:7 L:6s -",
      "L:2 - R:3 L:4g | - R:5 L:4s - | L:2 - R:3 L:4g | - L:6 R:5s -",
      "R:3 - R:5 R:7g | - R:9 L:8s - | R:3 - R:5 R:7g | - L:6 R:5s -",
      "R:D - L:4 R:1g | - L:6 R:5s L:4 | R:3 - L:2 R:1g | R:D - R:5s -"
    ]
  },

  // =========================================================================
  // YT-07: Handpan Dojo Lessons (David Kuckhermann) — 7 lekcji
  // =========================================================================
  {
    name: "01. Hand-2-Hand Playing",
    fam: "Wymyślone Neo – YT-07: Handpan Dojo Lessons (David Kuckhermann)",
    lvl: 1,
    bpm: 76,
    beats: 4,
    spb: 2,
    mode12: false,
    src: "https://www.youtube.com/watch?v=bgOYg8-ro68",
    desc: "Fundament gry naprzemiennej ręka-po-ręce (R–L–R–L) po sąsiednich polach dla równego timingu — adaptacja pod D Kurd 9+1.",
    bars: [
      "R:D L:4 | R:1 L:4 | R:D L:2 | R:3 L:4",
      "R:1 L:4 | R:5 L:6 | R:5 L:4 | R:3 L:2",
      "R:D L:6 | R:5 L:6 | R:7 L:8 | R:7 L:6",
      "R:5 L:4 | R:3 L:2 | R:1 L:4 | R:D -"
    ]
  },
  {
    name: "02. Backbeat Groove",
    fam: "Wymyślone Neo – YT-07: Handpan Dojo Lessons (David Kuckhermann)",
    lvl: 2,
    bpm: 84,
    beats: 4,
    spb: 4,
    mode12: false,
    src: "https://www.youtube.com/watch?v=KJxG-p_iySM",
    desc: "Wyrazisty backbeat z mocnym slapem (s) na 2 i 4 oraz elastycznym tłem ghost notes — adaptacja pod D Kurd 9+1.",
    bars: [
      "R:D - L:4g R:1g | R:5s - L:4g R:1 | R:D - L:6g R:1g | R:5s - L:4g R:3g",
      "R:D - L:2g R:3g | L:4s - R:5g L:6 | R:D - L:2g R:1g | R:5s - L:4g -",
      "R:D - L:4g R:5g | R:7s - L:8g L:6 | R:D - L:4g R:1g | R:5s - L:6g R:7g",
      "R:D - L:4g R:1g | R:5s - L:6g R:5 | L:4 - R:3g L:2 | R:1s - - -"
    ]
  },
  {
    name: "03. Top 5 Grooves (minikompozycja)",
    fam: "Wymyślone Neo – YT-07: Handpan Dojo Lessons (David Kuckhermann)",
    lvl: 2,
    bpm: 88,
    beats: 4,
    spb: 4,
    mode12: false,
    src: "https://www.youtube.com/watch?v=JZsY_R9ee6U",
    desc: "Połączenie motywów światowych groove'ów w zwartą czterotaktową minikompozycję — adaptacja pod D Kurd 9+1.",
    bars: [
      "R:D - L:4g R:1 | R:5s - L:6g - | R:D - L:4g R:1 | L:8 - R:7g L:6",
      "L:2 - R:3g L:4 | R:7s - L:6g - | L:2 - R:3g L:4 | R:5 - L:4g R:3",
      "R:3 - R:5g R:7 | L:8s - R:9g - | R:3 - R:5g R:7 | R:5 - L:4g R:3",
      "R:D - L:4g R:1 | R:5s - L:6g R:7 | L:8 - R:5g L:4 | R:D+L:4 - R:1s -"
    ]
  },
  {
    name: "04. Onoleo 6/8 Groove",
    fam: "Wymyślone Neo – YT-07: Handpan Dojo Lessons (David Kuckhermann)",
    lvl: 2,
    bpm: 86,
    beats: 2,
    spb: 3,
    mode12: false,
    src: "https://www.youtube.com/watch?v=AX0xZoiiuPU",
    desc: "Energiczny groove 6/8 z akcentami na 1, 3 i 5 ósemce oraz dynamicznymi przejściami — adaptacja pod D Kurd 9+1.",
    bars: [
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
    name: "05. Irański rytm 6-beat",
    fam: "Wymyślone Neo – YT-07: Handpan Dojo Lessons (David Kuckhermann)",
    lvl: 3,
    bpm: 90,
    beats: 3,
    spb: 4,
    mode12: false,
    src: "https://www.youtube.com/watch?v=OwZeX-raWD4",
    desc: "Rytm inspirowany perskim tonbakiem w podziale na 3 grupy szesnastkowe z szybkimi ghostami — adaptacja pod D Kurd 9+1.",
    bars: [
      "R:D L:4g R:1g L:4 | R:5s L:6g R:1g L:6 | R:D L:4g R:5g L:8",
      "L:2 R:3g L:4g R:5 | L:6s R:7g L:4g R:3 | L:2 L:4g R:7g L:6",
      "R:3 R:5g L:4g R:7 | R:9s L:8g R:7g R:5 | R:3 R:5g R:7g L:8",
      "R:D L:4g R:1g L:6 | R:5s L:4g R:3g L:2 | R:1 - R:5s -"
    ]
  },
  {
    name: "06. Fast Rolls (5 kroków)",
    fam: "Wymyślone Neo – YT-07: Handpan Dojo Lessons (David Kuckhermann)",
    lvl: 3,
    bpm: 92,
    beats: 4,
    spb: 4,
    mode12: false,
    src: "https://www.youtube.com/watch?v=COCLJXYdGNM",
    desc: "Ćwiczenie szybkich, czystych przebiegów (rolls) wplatanych jako wybuchy energii między spokojny groove — adaptacja pod D Kurd 9+1.",
    bars: [
      "R:D - L:4 - | R:1 L:4 R:5 L:6 | R:D - L:4 - | R:5 L:4 R:1 L:4",
      "L:2 - R:3 - | L:4 R:5 L:6 R:7 | L:2 - R:3 - | R:7 L:6 R:5 L:4",
      "R:3 - R:5 - | R:7 L:8 R:9 L:8 | R:3 - R:5 - | R:9 L:8 R:7 R:5",
      "R:D - L:4g R:1 | L:4 R:5 L:6 R:7 | L:8 R:7 L:6 R:5 | L:4 R:3 L:2 R:1"
    ]
  },
  {
    name: "07. Niezależność rąk i improwizacja",
    fam: "Wymyślone Neo – YT-07: Handpan Dojo Lessons (David Kuckhermann)",
    lvl: 3,
    bpm: 90,
    beats: 4,
    spb: 4,
    mode12: false,
    src: "https://www.youtube.com/watch?v=CAscWwddo7E",
    desc: "Stałe ostinato prawej ręki (Ding, ghost, slap) przy niezależnej melodii lewej ręki — adaptacja pod D Kurd 9+1.",
    bars: [
      "R:D L:4g R:1g L:4 | R:5s L:6g R:1g L:6 | R:D L:4g R:1g L:8 | R:5s L:6g R:1g L:4",
      "R:D L:2g R:1g L:4 | R:5s L:6g R:1g L:8 | R:D L:6g R:1g L:4 | R:5s L:2g R:1g L:4",
      "R:D L:4g R:3g L:6 | R:7s L:8g R:3g L:6 | R:D L:4g R:5g R:9 | L:8s R:5g L:4g L:6",
      "R:D L:4g R:1g L:6 | R:5s L:8g R:1g R:9 | R:D L:6g R:1g L:4 | R:5s L:4g R:1g -"
    ]
  }
];
