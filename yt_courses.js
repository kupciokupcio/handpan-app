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
