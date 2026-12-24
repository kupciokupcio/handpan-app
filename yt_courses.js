// Handpan Trainer – D Kurd (10 osobnych kursów YouTube, 27 lekcji)
const YT_COURSES = [
  // ---- YT-01: Pierwszy rytm (A. Starod) ----
  {
    name: "01. Puls na Dingu i dolnych polach",
    fam: "YT-01: Pierwszy rytm (A. Starod)",
    lvl: 1,
    bpm: 64,
    beats: 4,
    spb: 2,
    mode12: false,
    src: "https://www.youtube.com/watch?v=O4uzdIrrYuw",
    desc: "Krok 1 z lekcji Artemiya Staroda: spokojne wyczucie pulsu na Dingu i najniższych polach 1 (A3), 2 (Bb3), 3 (C4) z czasem na wybrzmienie. Adaptacja dydaktyczna pod D Kurd 9+1.",
    bars: [
      "R:D - | R:1 - | R:D - | L:2 -",
      "R:D - | R:3 - | L:2 - | R:1 -",
      "R:D - | L:2 - | R:D - | R:3 -",
      "R:D - | R:1 - | L:2 - | R:1 -"
    ]
  },
  {
    name: "02. Naprzemienne ręce D–1–2–3–4",
    fam: "YT-01: Pierwszy rytm (A. Starod)",
    lvl: 1,
    bpm: 70,
    beats: 4,
    spb: 2,
    mode12: false,
    src: "https://www.youtube.com/watch?v=O4uzdIrrYuw",
    desc: "Krok 2: płynne naprzemienne uderzenia lewą i prawą ręką po polach D, 1, 2, 3, 4. Zapis dydaktyczny pod 10-polowy D Kurd dopasowany do kursu.",
    bars: [
      "R:D - | L:2 - | R:1 - | L:4 -",
      "R:D - | R:3 - | L:2 - | R:1 -",
      "R:D - | L:4 - | R:3 - | L:2 -",
      "R:D - | L:2 R:3 | L:4 - | R:1 -"
    ]
  },
  {
    name: "03. Pełny pierwszy rytm z wariacją",
    fam: "YT-01: Pierwszy rytm (A. Starod)",
    lvl: 1,
    bpm: 74,
    beats: 4,
    spb: 2,
    mode12: false,
    src: "https://www.youtube.com/watch?v=O4uzdIrrYuw",
    desc: "Krok 3: cały pierwszy rytm od zera z lekkim zagęszczeniem w ósemkach i wejściem na pole 5 (E4). Adaptacja dydaktyczna pod D Kurd 9+1.",
    bars: [
      "R:D R:1 | L:2 - | R:D R:3 | L:4 -",
      "R:D L:2 | R:3 - | L:4 R:5 | L:4 -",
      "R:D R:1 | L:2 R:3 | L:4 - | R:3 -",
      "R:D L:2 | R:1 R:3 | L:4 R:3 | R:1 -"
    ]
  },

  // ---- YT-02: Prosty groove (S. Kuhnert) ----
  {
    name: "01. Baza groove D–1–2–3",
    fam: "YT-02: Prosty groove (S. Kuhnert)",
    lvl: 1,
    bpm: 72,
    beats: 4,
    spb: 2,
    mode12: false,
    src: "https://www.youtube.com/watch?v=JU7FO7e6I-k",
    desc: "Stabilny fundament rytmiczny Sabine Kuhnert na bazie D, 1, 2, 3, dający pewne oparcie do późniejszej improwizacji. Adaptacja dydaktyczna pod D Kurd 9+1.",
    bars: [
      "R:D - | R:1 - | L:2 - | R:3 -",
      "R:D - | R:1 - | L:2 - | R:1 -",
      "R:D - | R:3 - | L:2 - | R:1 -",
      "R:D - | R:1 - | L:2 R:3 | R:1 -"
    ]
  },
  {
    name: "02. Groove z improwizacją na 4–6",
    fam: "YT-02: Prosty groove (S. Kuhnert)",
    lvl: 1,
    bpm: 76,
    beats: 4,
    spb: 2,
    mode12: false,
    src: "https://www.youtube.com/watch?v=JU7FO7e6I-k",
    desc: "Rozwinięcie bazy o prostą melodię na polach 4 (D4), 5 (E4) i 6 (F4) ponad stałym impulsem Dinga. Adaptacja dydaktyczna pod D Kurd 9+1.",
    bars: [
      "R:D - | R:1 - | L:2 R:3 | L:4 -",
      "R:D - | L:4 - | R:5 - | L:6 -",
      "R:D - | L:6 - | R:5 - | L:4 -",
      "R:D - | L:4 R:5 | L:4 R:3 | R:1 -"
    ]
  },

  // ---- YT-03: Build a Beat (A. Naylor) ----
  {
    name: "01. Krok 1: Puls na Dingu i basie",
    fam: "YT-03: Build a Beat (A. Naylor)",
    lvl: 1,
    bpm: 74,
    beats: 4,
    spb: 2,
    mode12: false,
    src: "https://www.youtube.com/watch?v=-FjjA7iCMlU",
    desc: "Pierwsza warstwa bitu Amy Naylor: osadzenie pulsu na Dingu i niskich dźwiękach 1 (A3) oraz 2 (Bb3). Zapis dydaktyczny pod 10-polowy D Kurd.",
    bars: [
      "R:D - | R:1 - | R:D - | R:1 -",
      "R:D - | L:2 - | R:D - | L:2 -",
      "R:D - | R:1 - | L:2 - | R:3 -",
      "R:D - | R:1 - | R:D L:2 | R:1 -"
    ]
  },
  {
    name: "02. Krok 2: Dodanie slapa (s) na 3",
    fam: "YT-03: Build a Beat (A. Naylor)",
    lvl: 1,
    bpm: 76,
    beats: 4,
    spb: 2,
    mode12: false,
    src: "https://www.youtube.com/watch?v=-FjjA7iCMlU",
    desc: "Druga warstwa: wprowadzenie wyraźnego uderzenia w bok handpana (slap, symbol ⊙) na 3. miarę taktu dla perkusyjnego charakteru. Adaptacja pod D Kurd 9+1.",
    bars: [
      "R:D - | R:1 - | L:4s - | R:1 -",
      "R:D - | L:2 - | R:5s - | R:3 -",
      "R:D - | R:1 - | L:4s - | L:2 -",
      "R:D - | L:2 - | R:5s - | R:1 -"
    ]
  },
  {
    name: "03. Krok 3: Pełny bit z melodią",
    fam: "YT-03: Build a Beat (A. Naylor)",
    lvl: 1,
    bpm: 80,
    beats: 4,
    spb: 2,
    mode12: false,
    src: "https://www.youtube.com/watch?v=-FjjA7iCMlU",
    desc: "Trzecia warstwa: połączenie Dinga, slapa na 3. miarę i płynnej melodii po polach 4, 5, 6. Zapis dydaktyczny na bazie lekcji Build a Beat.",
    bars: [
      "R:D - | L:4 - | R:5s - | L:6 -",
      "R:D - | L:4 R:5 | L:4s - | R:3 -",
      "R:D L:2 | L:4 - | R:5s - | L:6 -",
      "R:D - | L:4 R:5 | L:4s R:3 | R:1 -"
    ]
  },

  // ---- YT-04: Groovy Pattern (Master The Handpan) ----
  {
    name: "01. Ex#2: Groovy Pattern dla początkujących",
    fam: "YT-04: Groovy Pattern (Master The Handpan)",
    lvl: 1,
    bpm: 80,
    beats: 4,
    spb: 2,
    mode12: false,
    src: "https://www.youtube.com/watch?v=S9VWfNjxLy0",
    desc: "Klasyczny płynący pattern początkujący z lekcji Ex#2: akcent na Dingu i naprzemienne kołysanie dłoni po polach 1–4 i 6. Adaptacja pod D Kurd 9+1.",
    bars: [
      "R:D R:1 | L:2 R:3 | L:4 - | R:1 -",
      "R:D L:2 | R:3 L:4 | R:1 - | L:2 -",
      "R:D L:4 | R:3 L:6 | L:4 - | R:3 -",
      "R:D R:1 | L:2 R:3 | L:4 R:3 | R:1 -"
    ]
  },
  {
    name: "02. Handpan Snack #1: Cool Groove (slap + ghost)",
    fam: "YT-04: Groovy Pattern (Master The Handpan)",
    lvl: 2,
    bpm: 88,
    beats: 4,
    spb: 4,
    mode12: false,
    src: "https://www.youtube.com/watch?v=LzVETw-AWQM",
    desc: "Synkopowany groove szesnastkowy z wyraźnym slapem (s) na 2 i 4 oraz subtelnymi ghost notes (g) budującymi puls. Adaptacja pod D Kurd 9+1.",
    bars: [
      "R:D - L:4g - | R:5s - L:4g R:1 | - - R:D - | L:4s - R:3g R:1",
      "R:D - L:2g - | R:5s - L:6g R:3 | - - L:2 - | R:5s - L:4g R:3",
      "R:D - L:4g R:1 | R:5s - L:6g - | - R:D - L:4g | R:7s - L:6g R:5",
      "R:D - L:4g - | R:5s - L:4g R:3 | - L:2 - R:1 | L:4s - R:3g -"
    ]
  },

  // ---- YT-05: Favorite Pattern D Kurd (M. Marten) ----
  {
    name: "01. Pierwsze kroki (00:43)",
    fam: "YT-05: Favorite Pattern D Kurd (M. Marten)",
    lvl: 2,
    bpm: 76,
    beats: 4,
    spb: 4,
    mode12: false,
    src: "https://www.youtube.com/watch?v=WDfrrr912dw&t=43s",
    desc: "Rozbity na proste elementy szkielet ulubionego patternu Malte Martena na D Kurd 10 — skupienie na rytmice Dinga, 1, 4 i cichych ghost notes (g).",
    bars: [
      "R:D - L:4g - | R:1 - - - | L:4 - R:1g - | R:5 - - -",
      "R:D - L:4g - | R:1 - - - | L:6 - R:1g - | L:4 - - -",
      "R:D - L:4g - | L:2 - - - | L:4 - R:3g - | R:5 - - -",
      "R:D - L:4g - | R:1 - - - | L:4 - R:1g - | R:D - - -"
    ]
  },
  {
    name: "02. Cały pattern (04:11)",
    fam: "YT-05: Favorite Pattern D Kurd (M. Marten)",
    lvl: 2,
    bpm: 84,
    beats: 4,
    spb: 4,
    mode12: false,
    src: "https://www.youtube.com/watch?v=WDfrrr912dw&t=251s",
    desc: "Pełna, płynąca wersja patternu Malte Martena łącząca mocny Ding, delikatne ghosty i ruch melodii po polach 4–8. Zapis dydaktyczny pod 10 pól D Kurd.",
    bars: [
      "R:D - L:4g R:1 | L:4 - R:1g R:5 | L:6 - R:1g L:4 | R:5 - L:4g R:1",
      "R:D - L:4g L:2 | L:4 - R:3g L:6 | R:7 - L:4g L:6 | R:5 - L:4g R:3",
      "R:D - L:4g R:1 | L:4 - R:5g L:6 | R:7 - L:8g L:6 | R:5 - L:4g R:1",
      "L:2 - R:3g L:4 | R:5 - L:6g R:7 | L:8 - R:5g L:6 | L:4 - R:1g -"
    ]
  },
  {
    name: "03. Wariacje na górnym pierścieniu (05:19)",
    fam: "YT-05: Favorite Pattern D Kurd (M. Marten)",
    lvl: 2,
    bpm: 88,
    beats: 4,
    spb: 4,
    mode12: false,
    src: "https://www.youtube.com/watch?v=WDfrrr912dw&t=319s",
    desc: "Swobodniejsze wariacje nad tym samym pulsem z wejściem na najwyższe pola 8 (A4) i 9 (C5) oraz akcentowanymi dwudźwiękami R+L.",
    bars: [
      "R:D+L:4 - L:4g R:1 | L:6 - R:5g R:7 | L:8 - R:5g L:6 | R:5 - L:4g R:1",
      "R:D+L:4 - L:4g R:3 | R:5 - L:6g R:9 | L:8 - R:7g L:6 | R:5 - L:4g R:3",
      "L:2+R:5 - L:4g L:2 | L:4 - R:5g R:7 | L:8 - R:7g L:6 | R:7 - L:6g L:4",
      "R:D+L:6 - R:5g L:4 | R:7 - L:8g R:9 | L:8 - R:5g L:6 | L:4 - R:1g -"
    ]
  },

  // ---- YT-06: Progresje 3-3-2 (M. Marten) ----
  {
    name: "01. Progresja 1: Dm–Bb–C w rytmie 3-3-2 (01:58)",
    fam: "YT-06: Progresje 3-3-2 (M. Marten)",
    lvl: 2,
    bpm: 86,
    beats: 4,
    spb: 2,
    mode12: false,
    src: "https://www.youtube.com/watch?v=V7DYY05gUT0&t=118s",
    desc: "Klasyczny handpanowy podział 3+3+2 (akcenty na 1., 4. i 7. ósemce) z progresją akordów Dm → Bb → C → Dm. Adaptacja dydaktyczna pod D Kurd 9+1.",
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
    name: "02. Progresja 2: Wysokie nuty i dwudźwięki (05:08)",
    fam: "YT-06: Progresje 3-3-2 (M. Marten)",
    lvl: 2,
    bpm: 88,
    beats: 4,
    spb: 2,
    mode12: false,
    src: "https://www.youtube.com/watch?v=V7DYY05gUT0&t=308s",
    desc: "Druga progresja 3+3+2 z akordami dwuręcznymi (R+L) oraz wyjściem melodii na jasne pola 8 (A4) i 9 (C5). Adaptacja dydaktyczna pod 10 pól D Kurd.",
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
    name: "03. Progresja 3: Wariacja finałowa 3-3-2 (09:09)",
    fam: "YT-06: Progresje 3-3-2 (M. Marten)",
    lvl: 2,
    bpm: 90,
    beats: 4,
    spb: 2,
    mode12: false,
    src: "https://www.youtube.com/watch?v=V7DYY05gUT0&t=549s",
    desc: "Trzecia progresja Malte Martena zmieniająca końcówkę „2” w podziale 3-3-2, dzięki czemu fraza zyskuje lekki puls i napięcie harmoniczne.",
    bars: [
      "R:D+L:6 R:1g | L:4 R:5 | L:6g R:7 | L:8 -",
      "L:2+R:7 R:3g | L:4 L:6 | R:5g L:4 | L:2 -",
      "R:3+L:8 R:5g | R:7 R:9 | L:8g R:7 | R:5 -",
      "R:1+L:4 R:3g | L:6 R:5 | L:4g R:3 | R:1 -",
      "R:D+L:4 R:1g | L:6 L:8 | R:7g L:6 | R:5 -",
      "L:2+L:4 R:3g | R:7 L:8 | R:9g L:8 | L:6 -",
      "R:3+R:5 L:4g | R:7 R:9 | L:8g R:7 | R:5 -",
      "R:D+L:4 R:1g | L:6 R:5 | L:4g R:1 | R:D+L:8 -"
    ]
  },

  // ---- YT-07: The Groovy Turtle (M. Perry) ----
  {
    name: "01. Baza rytmiczna Turtle",
    fam: "YT-07: The Groovy Turtle (M. Perry)",
    lvl: 2,
    bpm: 78,
    beats: 4,
    spb: 4,
    mode12: false,
    src: "https://www.youtube.com/watch?v=a1LkxK17WmA",
    desc: "Uproszczona pętla bazowa The Groovy Turtle skupiona na koordynacji obu dłoni między Dingiem, polem 1 i środkowym pierścieniem 4–6.",
    bars: [
      "R:D - L:4 - | R:1 - L:6 R:5 | - L:4 R:1 - | L:6 - R:5 -",
      "R:D - L:4 - | R:1 - L:4 R:3 | - L:2 R:1 - | L:4 - R:1 -",
      "R:D - L:4 - | R:1 - L:6 R:5 | - L:4 R:3 - | L:2 - R:1 -",
      "R:D - L:4 R:1 | L:6 - R:5 L:4 | - R:3 L:2 - | R:1 - - -"
    ]
  },
  {
    name: "02. Pełny Groovy Turtle po skali",
    fam: "YT-07: The Groovy Turtle (M. Perry)",
    lvl: 2,
    bpm: 84,
    beats: 4,
    spb: 4,
    mode12: false,
    src: "https://www.youtube.com/watch?v=a1LkxK17WmA",
    desc: "Pełny kołyszący groove z ruchem melodycznym po górnych polach 6–8 i powrotem przez bas D, 1, 2. Adaptacja dydaktyczna na D Kurd 9+1.",
    bars: [
      "R:D - L:4 - | R:1 - L:6 R:5 | - L:4 R:1 - | L:6 - R:5 -",
      "R:D - L:4 - | R:1 - L:8 R:7 | - L:6 R:5 - | L:4 - R:1 -",
      "L:2 - R:3 - | L:4 - R:7 L:6 | - R:5 L:4 - | R:3 - L:2 -",
      "R:D - L:4 R:1 | L:6 - R:7 L:8 | - L:6 R:5 L:4 | R:3 - R:1 -"
    ]
  },

  // ---- YT-08: 5 Beautiful Patterns (A. Naylor) ----
  {
    name: "01. Pattern 1: Medytacyjny flow (00:00)",
    fam: "YT-08: 5 Beautiful Patterns (A. Naylor)",
    lvl: 1,
    bpm: 70,
    beats: 4,
    spb: 2,
    mode12: false,
    src: "https://www.youtube.com/watch?v=-lLZ6Z_-6QE&t=0s",
    desc: "Ciepłe, spokojne arpeggio przechodzące przez akordy Dm, Bb, C i powrót na Dm z przestrzenią na wybrzmienie. Adaptacja pod D Kurd 9+1.",
    bars: [
      "R:D - | R:1 L:4 | L:6 - | L:4 -",
      "L:2 - | L:4 L:6 | R:7 - | L:6 -",
      "R:3 - | R:5 R:7 | R:9 - | R:7 -",
      "R:D - | R:1 L:4 | L:6 R:5 | L:4 -"
    ]
  },
  {
    name: "02. Pattern 2: Falowanie 6/8 (06:38)",
    fam: "YT-08: 5 Beautiful Patterns (A. Naylor)",
    lvl: 2,
    bpm: 78,
    beats: 2,
    spb: 3,
    mode12: false,
    src: "https://www.youtube.com/watch?v=-lLZ6Z_-6QE&t=398s",
    desc: "Hipnotyczne falowanie w metrum 6/8 (2 grupy po 3 ósemki) przechodzące przez akordy Dm, C, Bb i Am. Zapis dydaktyczny pod 10 pól D Kurd.",
    bars: [
      "R:D L:4 R:1 | L:6 L:4 R:1",
      "R:D L:4 R:5 | L:6 L:4 R:1",
      "R:3 R:5 R:7 | R:9 R:7 R:5",
      "R:3 R:5 R:7 | L:6 R:5 R:3",
      "L:2 L:4 L:6 | L:8 L:6 L:4",
      "L:2 L:4 L:6 | R:7 L:6 L:4",
      "R:1 R:3 R:5 | L:8 R:5 R:3",
      "R:1 R:3 R:5 | L:4 R:3 R:1"
    ]
  },
  {
    name: "03. Pattern 3: Kołyszący groove z akordami (12:24)",
    fam: "YT-08: 5 Beautiful Patterns (A. Naylor)",
    lvl: 2,
    bpm: 84,
    beats: 4,
    spb: 2,
    mode12: false,
    src: "https://www.youtube.com/watch?v=-lLZ6Z_-6QE&t=744s",
    desc: "Śpiewna sekwencja akordowa łącząca dwudźwięki R+L z miękkim ruchem ósemkowym po całej skali D Kurd. Zapis dydaktyczny inspirowany Pattern 3.",
    bars: [
      "R:D+L:4 R:1 | L:6 R:5 | L:4 R:1 | L:6 -",
      "L:2+L:6 R:3 | L:4 R:7 | L:6 L:4 | L:2 -",
      "R:3+R:7 R:5 | R:9 L:8 | R:7 R:5 | R:3 -",
      "R:1+R:5 R:3 | L:8 R:7 | L:6 R:5 | R:1 -",
      "R:D+L:6 R:1 | L:4 R:5 | L:6 R:7 | L:8 -",
      "L:2+R:7 R:3 | L:4 R:5 | L:6 R:7 | L:6 -",
      "R:3+R:9 R:5 | L:8 R:7 | R:5 R:3 | R:5 -",
      "R:D+L:4 R:1 | L:6 R:5 | L:4 R:1 | R:D -"
    ]
  },
  {
    name: "04. Pattern 4: Synkopowany arpeggio flow (17:49)",
    fam: "YT-08: 5 Beautiful Patterns (A. Naylor)",
    lvl: 3,
    bpm: 92,
    beats: 4,
    spb: 4,
    mode12: false,
    src: "https://www.youtube.com/watch?v=-lLZ6Z_-6QE&t=1069s",
    desc: "Szybki, falujący arpeggio szesnastkowy z akordami R+L na zmianach harmonii i synkopowanym pulsem. Adaptacja dydaktyczna pod D Kurd 9+1.",
    bars: [
      "R:D+L:4 R:1 L:6 R:5 | L:4 R:1 L:6 R:D | L:4 R:5 L:6 R:7 | L:8 R:5 L:6 R:1",
      "L:2+R:5 R:3 L:6 R:7 | L:4 R:3 L:6 L:2 | L:4 R:5 L:6 R:7 | R:9 R:7 L:6 R:3",
      "R:3+L:6 R:5 R:7 R:9 | L:8 R:7 R:5 R:3 | R:5 R:7 R:9 L:8 | R:7 R:5 L:4 R:3",
      "R:D+L:4 R:1 L:6 R:5 | L:8 R:7 L:6 R:5 | L:4 R:3 L:2 R:1 | R:D+L:4 - - -"
    ]
  },
  {
    name: "05. Pattern 5: Polirytmiczny finał 3-na-4 (24:10)",
    fam: "YT-08: 5 Beautiful Patterns (A. Naylor)",
    lvl: 3,
    bpm: 94,
    beats: 4,
    spb: 4,
    mode12: false,
    src: "https://www.youtube.com/watch?v=-lLZ6Z_-6QE&t=1450s",
    desc: "Zaawansowany wzorzec z akcentami co 3 szesnastki (3+3+3+3+4) w metrum 4/4, łączący slapy, ghosty i pełną skalę od D do 9. Adaptacja pod D Kurd 9+1.",
    bars: [
      "R:D L:4g R:1g R:5 | L:6g R:1g L:8 R:5g | L:4g R:3 L:6g R:1g | R:D+L:4 - R:5s L:4g",
      "R:D L:4g R:1g R:7 | L:6g R:1g R:9 L:8g | R:5g L:6 R:3g L:4g | L:2+R:5 - R:7s L:6g",
      "L:2 R:3g L:4g R:7 | L:6g R:3g L:8 R:7g | L:4g R:5 L:6g R:3g | R:3+R:9 - L:8s R:7g",
      "R:D L:4g R:5g L:6 | R:7g L:4g R:9 L:6g | R:5g L:8 R:7g L:4g | R:D+L:4 - R:1s -"
    ]
  },

  // ---- YT-09: Niezależność rąk (D. Kuckhermann) ----
  {
    name: "01. Stałe ostinato prawej ręki",
    fam: "YT-09: Niezależność rąk (D. Kuckhermann)",
    lvl: 2,
    bpm: 84,
    beats: 4,
    spb: 4,
    mode12: false,
    src: "https://www.youtube.com/watch?v=CAscWwddo7E",
    desc: "Krok 1 metody Kuckhermanna: prawa ręka automatycznie trzyma powtarzalny schemat Dinga, ghostów i slapa (s), podczas gdy lewa jedynie zaznacza spokojne punkty na 4 i 6.",
    bars: [
      "R:D - R:1g L:4 | R:5s - R:1g - | R:D - R:1g L:6 | R:5s - R:1g -",
      "R:D - R:1g L:4 | R:5s - R:1g L:4 | R:D - R:1g L:6 | R:5s - R:1g -",
      "R:D - R:1g L:2 | R:5s - R:1g - | R:D - R:1g L:4 | R:5s - R:1g -",
      "R:D - R:1g L:6 | R:5s - R:1g L:4 | R:D - R:1g - | R:5s - R:1g -"
    ]
  },
  {
    name: "02. Niezależna melodia ponad groove'em",
    fam: "YT-09: Niezależność rąk (D. Kuckhermann)",
    lvl: 3,
    bpm: 90,
    beats: 4,
    spb: 4,
    mode12: false,
    src: "https://www.youtube.com/watch?v=CAscWwddo7E",
    desc: "Krok 2: prawa ręka utrzymuje nieprzerwany puls ostinato, a lewa swobodnie prowadzi niezależną linię melodyczną po polach 2, 4, 6, 8 (z przejściem na 5, 7, 9).",
    bars: [
      "R:D L:4g R:1g L:4 | R:5s L:6g R:1g L:6 | R:D L:4g R:1g L:8 | R:5s L:6g R:1g L:4",
      "R:D L:2g R:1g L:4 | R:5s L:6g R:1g L:8 | R:D L:6g R:1g L:4 | R:5s L:2g R:1g L:4",
      "R:D L:4g R:3g L:6 | R:7s L:8g R:3g L:6 | R:D L:4g R:5g R:9 | L:8s R:5g L:4g L:6",
      "R:D L:4g R:1g L:6 | R:5s L:8g R:1g R:9 | R:D L:6g R:1g L:4 | R:5s L:4g R:1g -"
    ]
  },

  // ---- YT-10: Boom Bap & Only Beginning (A. Naylor) ----
  {
    name: "01. Boom Bap Groove (5 Styles)",
    fam: "YT-10: Boom Bap & Only Beginning (A. Naylor)",
    lvl: 3,
    bpm: 84,
    beats: 4,
    spb: 4,
    mode12: false,
    src: "https://www.youtube.com/watch?v=X1meJ7hBNbc",
    desc: "Hip-hopowy groove boom bap na handpanie: mocny Ding na 1 i 3&, ostry slap (s) na 2 i 4 oraz gęste ghost notes (g) budujące swing. Adaptacja pod D Kurd 9+1.",
    bars: [
      "R:D - L:4g R:1g | L:4s - R:3g - | - R:D - L:4g | R:5s - L:6g R:1g",
      "R:D - L:2g R:3g | L:4s - R:5g - | R:D - L:2g R:1 | R:5s - L:4g R:3g",
      "R:D - L:4g R:5 | L:6s - R:7g - | - R:D - L:6g | R:5s - L:4g R:1",
      "R:D - L:4g R:1g | L:4s - R:5g L:6g | R:D - R:7g L:6g | R:5s - L:4g -"
    ]
  },
  {
    name: "02. Only Beginning – Triady D Kurd",
    fam: "YT-10: Boom Bap & Only Beginning (A. Naylor)",
    lvl: 3,
    bpm: 82,
    beats: 4,
    spb: 4,
    mode12: false,
    src: "https://www.youtube.com/watch?v=ttI5S0lQNyU",
    desc: "Płynne przejścia między triadami Dm, Am (1+3+5), Gm (2+4+7) i C (3+5+7) z dwudźwiękami i szeroką frazą melodyczną. Adaptacja dydaktyczna inspirowana Only Beginning.",
    bars: [
      "R:D+L:4 - R:1 L:6 | R:5 - L:4 R:1 | R:D+L:6 - R:5 L:8 | R:7 - L:6 L:4",
      "R:1+L:4 - R:3 R:5 | L:8 - R:5 R:3 | R:1+R:5 - R:3 L:6 | R:5 - R:3 R:1",
      "L:2+R:7 - L:4 L:6 | R:7 - L:4 L:2 | L:2+L:4 - R:7 L:8 | R:7 - L:6 L:4",
      "R:3+R:7 - R:5 R:9 | L:8 - R:7 R:5 | R:3+R:5 - R:7 L:8 | R:9 - R:7 R:5",
      "R:D+L:4 - R:1 L:6 | L:8 - R:7 L:6 | R:5 - L:4 R:1 | L:6 - R:5 L:4",
      "R:1+R:5 - R:3 L:8 | R:9 - L:8 R:5 | R:3 - L:4 R:5 | R:7 - R:5 R:3",
      "L:2+L:6 - L:4 R:7 | L:8 - R:7 L:6 | L:4 - R:3 L:2 | R:5 - L:4 R:3",
      "R:D+L:4 - R:1 L:6 | R:5 - L:4 R:1 | R:D - - L:4g | R:D+L:8 - - -"
    ]
  }
];
