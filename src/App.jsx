import { useState, useEffect } from "react";
import { SpeedInsights } from '@vercel/speed-insights/react';

/* ─── DATA ──────────────────────────────────────────────────── */
const TV_N2 = {
  "NAYT": 13.9442, "FEDEZ & MASINI": 11.4865, "ERMAL META": 10.7449,
  "LDA & AKA 7EVEN": 10.2212, "TOMMASO PARADISO": 8.3642, "FULMINACCI": 7.3454,
  "DITONELLAPIAGA": 7.087, "BAMBOLE DI PEZZA": 5.0376, "ENRICO NIGIOTTI": 4.8562,
  "LEVANTE": 4.8493, "J-AX": 4.3088, "CHIELLO": 4.1125,
  "PATTY PRAVO": 3.7338, "ELETTRA LAMBORGHINI": 2.6529, "DARGEN D'AMICO": 1.2555,
};
const TV_N3 = {
  "SAL DA VINCI": 20.8764, "ARISA": 16.7683, "SAYF": 13.4991, "LUCHE'": 11.0316,
  "SERENA BRANCALE": 7.4042, "SAMURAI JAY": 4.8644, "TREDICI PIETRO": 4.7976,
  "RAF": 4.0236, "FRANCESCO RENGA": 3.0975, "MICHELE BRAVI": 3.0057,
  "LEO GASSMANN": 2.8553, "EDDIE BROCK": 2.6642, "MALIKA AYANE": 2.0508,
  "MARIA ANTONIETTA & COLOMBRE": 1.5553, "MARA SATTEI": 1.5061,
};
const TV_N5 = {
  "SAL DA VINCI": 13.1597, "ARISA": 11.0421, "SAYF": 10.9407, "DITONELLAPIAGA": 6.6209,
  "FEDEZ & MASINI": 5.7968, "NAYT": 5.7237, "ERMAL META": 5.522,
  "LDA & AKA 7EVEN": 4.9057, "FULMINACCI": 4.0962, "TOMMASO PARADISO": 4.0674,
  "SERENA BRANCALE": 4.0129, "LUCHE'": 3.7144, "BAMBOLE DI PEZZA": 2.611,
  "SAMURAI JAY": 2.082, "J-AX": 1.9602, "ELETTRA LAMBORGHINI": 1.6305,
  "RAF": 1.5236, "TREDICI PIETRO": 1.4969, "LEVANTE": 1.3128, "CHIELLO": 1.2596,
  "FRANCESCO RENGA": 1.1036, "MICHELE BRAVI": 0.9498, "LEO GASSMANN": 0.8256,
  "MALIKA AYANE": 0.7223, "ENRICO NIGIOTTI": 0.663, "PATTY PRAVO": 0.6156,
  "EDDIE BROCK": 0.4878, "DARGEN D'AMICO": 0.4381, "MARA SATTEI": 0.3997,
  "MARIA ANTONIETTA & COLOMBRE": 0.3154,
};
const TV_SUPER = {
  "SAYF": 26.4082, "SAL DA VINCI": 23.5614, "ARISA": 19.2341,
  "DITONELLAPIAGA": 18.9398, "FEDEZ & MASINI": 11.8565,
};

const ALL_ARTISTS = [
  { name: "SAL DA VINCI",               song: "Per sempre sì",             finalRank: 1  },
  { name: "SAYF",                        song: "Tu mi piaci tanto",          finalRank: 2  },
  { name: "DITONELLAPIAGA",              song: "Che fastidio!",              finalRank: 3  },
  { name: "ARISA",                       song: "Magica favola",              finalRank: 4  },
  { name: "FEDEZ & MASINI",              song: "Male necessario",            finalRank: 5  },
  { name: "NAYT",                        song: "Prima che",                  finalRank: 6  },
  { name: "FULMINACCI",                  song: "Stupida fortuna",            finalRank: 7  },
  { name: "ERMAL META",                  song: "Stella stellina",            finalRank: 8  },
  { name: "SERENA BRANCALE",             song: "Qui con me",                 finalRank: 9  },
  { name: "TOMMASO PARADISO",            song: "I romantici",                finalRank: 10 },
  { name: "LDA & AKA 7EVEN",             song: "Poesie clandestine",         finalRank: 11 },
  { name: "LUCHE'",                      song: "Labirinto",                  finalRank: 12 },
  { name: "BAMBOLE DI PEZZA",            song: "Resta con me",               finalRank: 13 },
  { name: "LEVANTE",                     song: "Sei tu",                     finalRank: 14 },
  { name: "J-AX",                        song: "Italia starter pack",        finalRank: 15 },
  { name: "TREDICI PIETRO",              song: "Uomo che cade",              finalRank: 16 },
  { name: "SAMURAI JAY",                 song: "Ossessione",                 finalRank: 17 },
  { name: "RAF",                         song: "Ora e per sempre",           finalRank: 18 },
  { name: "MALIKA AYANE",                song: "Senza chiedere permesso",    finalRank: 19 },
  { name: "ENRICO NIGIOTTI",             song: "Cambia",                     finalRank: 20 },
  { name: "MARIA ANTONIETTA & COLOMBRE", song: "Ci vuole poco",              finalRank: 21 },
  { name: "MICHELE BRAVI",               song: "Fuori moda",                 finalRank: 22 },
  { name: "FRANCESCO RENGA",             song: "Sogni di domani",            finalRank: 23 },
  { name: "PATTY PRAVO",                 song: "La mia voce",                finalRank: 24 },
  { name: "CHIELLO",                     song: "Come le onde",               finalRank: 25 },
  { name: "ELETTRA LAMBORGHINI",         song: "Vulcano",                    finalRank: 26 },
  { name: "DARGEN D'AMICO",              song: "Onda alta",                  finalRank: 27 },
  { name: "LEO GASSMANN",                song: "Vita vera",                  finalRank: 28 },
  { name: "MARA SATTEI",                 song: "Le cose che non sai di me",  finalRank: 29 },
  { name: "EDDIE BROCK",                 song: "Avvoltoi",                   finalRank: 30 },
];

const INSTA_FOLLOWERS = {
  "SAL DA VINCI": 0.686, "SAYF": 0.542, "DITONELLAPIAGA": 0.374, "ARISA": 1.4,
  "FEDEZ & MASINI": 13.412, "NAYT": 0.639, "FULMINACCI": 0.328, "ERMAL META": 0.652,
  "SERENA BRANCALE": 0.823, "TOMMASO PARADISO": 0.897, "LDA & AKA 7EVEN": 1.25,
  "LUCHE'": 1.6, "BAMBOLE DI PEZZA": 0.247, "LEVANTE": 0.963, "J-AX": 2.7,
  "TREDICI PIETRO": 0.342, "SAMURAI JAY": 0.461, "RAF": 0.161, "MALIKA AYANE": 0.271,
  "ENRICO NIGIOTTI": 0.612, "MARIA ANTONIETTA & COLOMBRE": 0.0659, "MICHELE BRAVI": 1.1,
  "FRANCESCO RENGA": 0.625, "PATTY PRAVO": 0.139, "CHIELLO": 0.327,
  "ELETTRA LAMBORGHINI": 7.1, "DARGEN D'AMICO": 0.346, "LEO GASSMANN": 0.346,
  "MARA SATTEI": 0.426, "EDDIE BROCK": 0.0702,
};

/* ─── COMPUTATION ───────────────────────────────────────────── */
function computeRawTv(name) {
  if (TV_SUPER[name] !== undefined) return TV_SUPER[name];
  const n5 = TV_N5[name] || 0;
  const n2 = TV_N2[name], n3 = TV_N3[name];
  const night = n2 !== undefined ? n2 : (n3 !== undefined ? n3 : null);
  return night !== null ? n5 * 0.6 + night * 0.5 * 0.4 : n5;
}

function buildData(followers) {
  const totalF = Object.values(followers).reduce((a, b) => a + b, 0);
  const raw = {};
  ALL_ARTISTS.forEach(a => { raw[a.name] = computeRawTv(a.name); });
  const totalRaw = Object.values(raw).reduce((a, b) => a + b, 0);
  return ALL_ARTISTS.map(a => {
    const tvPct = (raw[a.name] / totalRaw) * 100;
    const followerCount = followers[a.name] || 0.1;
    const instaPct = (followerCount / totalF) * 100;
    return { ...a, tvPct, followerCount, instaPct, delta: instaPct - tvPct, isOfficial: !!TV_SUPER[a.name] };
  });
}

const pct  = n => n.toFixed(2) + "%";
const fmtM = v => v >= 1 ? v.toFixed(2) + "M" : (v * 1000).toFixed(0) + "K";

/* ─── TOKENS ────────────────────────────────────────────────── */
const T = {
  bg: "#F7F5F0", surface: "#FFFFFF", border: "#E2DDD6", borderDark: "#C8C2B8",
  text: "#111111", textMid: "#555550", textDim: "#999990",
  tv: "#1A1A1A", ig: "#777770", pos: "#2D6A3F", neg: "#B33A3A",
  tag: "#F0EDE6",
  mono: "'Courier New', 'Courier', monospace",
  sans: "'Helvetica Neue', 'Helvetica', 'Arial', sans-serif",
  serif: "'Georgia', 'Times New Roman', serif",
};

/* ─── TRANSLATIONS ───────────────────────────────────────────── */
const COPY = {
  en: {
    festivalMeta: "Festival di Sanremo · 76th Edition · 24–28 Feb 2026",
    totalMeta: (t) => `30 artists · ${t.toFixed(1)}M total followers`,
    headline: "Televote vs. Instagram",
    subhead: "How much correlation is there between an artist's Instagram following and the votes they received from the television audience? An analysis of official RAI data.",
    tabs: ["Rankings", "Compare", "Analysis"],
    editBtn: "Edit Followers",
    editClose: "✕ Close",
    editLabel: "Edit Instagram Followers (millions) — real-time",
    editDesc: (t) => <>The Instagram Graph API requires OAuth authentication, so values are manually sourced. Edit any field — the charts update instantly. Total across all 30 artists: <strong>{t.toFixed(3)}M</strong></>,
    sortBy: "Sort by",
    sorts: [["rank","Final rank"],["tv","Televote %"],["ig","Instagram %"],["delta","Delta IG−TV"]],
    legendTV: "Televote (official RAI / ~estimated)",
    legendIG: "% Instagram followers",
    colRank: "#", colArtist: "Artist", colSong: "Song", colFollowers: "Followers",
    colBars: "TV vs IG", colDelta: "Delta",
    footnote: "★ Final = official RAI televote % (superfinal night 5). ~ = weighted estimate: 60% night-5 + 40% night-2/3, normalised to 100%. Cover night (night 4) excluded per rules. Delta = Instagram% − Televote%.",
    superLabel: "Superfinal — top 5 · official RAI televote data",
    superTitle: "When the public voted vs. when they followed",
    igFollowers: "Instagram followers",
    delta: "Delta",
    allLabel: "All 30 artists — Instagram % vs. estimated televote %",
    allTitle: "The full picture",
    official: "official",
    analysisLabel: "Data analysis · Sanremo 2026",
    analysisTitle: "Social reach doesn't predict television votes",
    callouts: [
      { stat: "1st",    label: "Sal Da Vinci",      sub: "686K followers · won with TV audience" },
      { stat: "+21.1%", label: "Biggest IG surplus", sub: "Fedez & Masini · 13.4M followers" },
      { stat: "−13.6%", label: "Biggest TV surplus", sub: "Sal Da Vinci · voted far above IG weight" },
      { stat: "26.41%", label: "Top televote",       sub: "Sayf · superfinal · 542K followers" },
    ],
    overLabel: "Over-represented on Instagram",
    overTitle: "More followed online than voted on TV",
    underLabel: "Under-represented on Instagram",
    underTitle: "More voted on TV than followed online",
    overNote: "Delta = Instagram% − Televote%",
    underNote: "These artists drew television audiences well beyond their social media footprint",
    narratives: (data) => [
      {
        title: "Sal Da Vinci — the quintessential TV winner",
        body: `With just ${fmtM(INSTA_FOLLOWERS["SAL DA VINCI"])} Instagram followers — among the lowest in the competition — Sal Da Vinci won the festival. His fanbase is generational and televisual, with virtually no social media overlap. He received far more television votes than his Instagram weight would predict (delta: −13.6%).`,
      },
      {
        title: "Sayf — organic growth during the week",
        body: `Winner of the superfinal televote with 26.41%, Sayf had just ${fmtM(INSTA_FOLLOWERS["SAYF"])} followers before Sanremo. His popularity exploded during the broadcast week, proving that the festival still operates as an independent launchpad disconnected from pre-existing social capital.`,
      },
      {
        title: "Fedez & Masini — the starkest disconnect in the field",
        body: `With ${fmtM(INSTA_FOLLOWERS["FEDEZ & MASINI"])} followers — over 40% of the combined total across all 30 artists — Fedez would dominate any Instagram-weighted vote. In practice, he received roughly 7% of the aggregate televote, finishing last in the superfinal. Sanremo's television audience is a fundamentally different demographic from Instagram users.`,
      },
      {
        title: "Elettra Lamborghini — 7.1M followers, 26th place",
        body: `The second most striking case: ${fmtM(INSTA_FOLLOWERS["ELETTRA LAMBORGHINI"])} followers and a 26th-place finish. Italian broadcast television and Instagram operate as largely non-communicating audiences.`,
      },
    ],
    perspectiveLabel: "The author's perspective",
    perspectiveTitle: "Why follower-weighted voting would not change the outcome — and why the current debate misses the point",
    perspective: [
      {
        heading: "The concern",
        text: "A recurring critique whenever discussions of expanding televote power arise is that doing so would hand the competition to whichever artist brings the largest social media following. The logic appears intuitive on the surface: give more weight to the public, and the most-followed artists inevitably win.",
      },
      {
        heading: "The counterargument",
        text: "This data does not support that conclusion. The evidence from Sanremo 2026 is unambiguous: having a large Instagram following bears almost no relationship to receiving televotes. Fedez entered the competition with over 13 million followers — more than 40% of the combined total across all 30 artists — yet finished last in the superfinal with under 12% of the televote. Elettra Lamborghini, the second most-followed artist at 7.1 million, placed 26th. Conversely, the two artists who dominated the televote, Sal Da Vinci and Sayf, had among the smallest social followings in the field.",
      },
      {
        heading: "Why the correlation is so weak",
        text: "Television audiences and Instagram audiences are genuinely different populations. Sanremo's televote is driven largely by viewers watching on RAI 1 in the evening — a demographic that skews older and is meaningfully distinct from the younger, more urban audience that constitutes the Instagram following of artists like Fedez. The people with their phones in hand ready to dial or click are not, in any significant proportion, the same people passively scrolling past a post. The idea that followers vote as a bloc for their favourite artist assumes a level of motivated, coordinated behaviour that the data simply does not reflect.",
      },
      {
        heading: "A note on duos and follower counting",
        text: "For artists competing as duos, the follower counts used here represent the sum of each individual's following. This is an imperfect proxy — unique shared followers cannot be determined without direct API access — but the margin of error introduced is small relative to the overall scale of the analysis, particularly given that the strongest conclusions concern artists with followers an order of magnitude apart.",
      },
      {
        heading: "Conclusion",
        text: "Sanremo's televote, even at full weight, would not become a popularity contest determined by social media reach. The 2026 results demonstrate that the Italian television audience is a sovereign and largely independent electorate. They vote for the song they heard that week on their screens — not for the artist they happen to follow on their phone.",
      },
    ],
    methLabel: "Methodology",
    methBody: <>
      <strong style={{color:T.text}}>Top 5 (★ superfinal):</strong> Official RAI televote percentages from the night-5 superfinal, normalised to a base of 100 across all 30 artists for uniform comparison.<br />
      <strong style={{color:T.text}}>Positions 6–30:</strong> Weighted composite — 60% from night-5 phase 1 (all 30 artists, 34% televote weight) + 40% from each artist's specific appearance night (night 2 or 3, 50% televote weight), scaled ×0.5 for 30-artist comparability. All normalised to sum to 100%.<br />
      <strong style={{color:T.text}}>Coverage:</strong> Night 1 = press jury only (no televote). Night 4 = cover night, excluded from final score per rules. Televote data available: nights 2, 3, 5.<br />
      <strong style={{color:T.text}}>Source:</strong> "Classifiche BIG Definitive Sanremo 2026", official RAI document. Instagram followers: manually collected, February 2026.
    </>,
    footer1: "FESTIVAL DI SANREMO 2026 · OFFICIAL RAI DATA · 76TH EDITION",
    footer2: "Teatro Ariston · Sanremo, Italia",
  },

  it: {
    festivalMeta: "Festival di Sanremo · 76ª Edizione · 24–28 Feb 2026",
    totalMeta: (t) => `30 artisti · ${t.toFixed(1)}M follower totali`,
    headline: "Televoto vs. Instagram",
    subhead: "Quanta correlazione esiste tra i follower Instagram di un artista e i voti ricevuti dal pubblico televisivo? Un'analisi dei dati ufficiali RAI.",
    tabs: ["Classifica", "Confronto", "Analisi"],
    editBtn: "Modifica Follower",
    editClose: "✕ Chiudi",
    editLabel: "Modifica Follower Instagram (milioni) — in tempo reale",
    editDesc: (t) => <>L'API Instagram richiede autenticazione OAuth, quindi i valori sono raccolti manualmente. Modifica qualsiasi campo — i grafici si aggiornano istantaneamente. Totale tra tutti i 30 artisti: <strong>{t.toFixed(3)}M</strong></>,
    sortBy: "Ordina per",
    sorts: [["rank","Posizione finale"],["tv","% Televoto"],["ig","% Instagram"],["delta","Delta IG−TV"]],
    legendTV: "Televoto (ufficiale RAI / ~stimato)",
    legendIG: "% follower Instagram",
    colRank: "#", colArtist: "Artista", colSong: "Canzone", colFollowers: "Follower",
    colBars: "TV vs IG", colDelta: "Delta",
    footnote: "★ Finale = % televoto ufficiale RAI (superfinal 5ª serata). ~ = stima ponderata: 60% notte 5 + 40% notte 2/3, normalizzata a 100%. Serata cover (notte 4) esclusa per regolamento. Delta = Instagram% − Televoto%.",
    superLabel: "Superfinal — top 5 · dati televoto ufficiali RAI",
    superTitle: "Quando il pubblico ha votato vs. quando ha seguito",
    igFollowers: "Follower Instagram",
    delta: "Delta",
    allLabel: "Tutti i 30 artisti — % Instagram vs. % televoto stimato",
    allTitle: "Il quadro completo",
    official: "ufficiale",
    analysisLabel: "Analisi dati · Sanremo 2026",
    analysisTitle: "Il seguito social non predice i voti televisivi",
    callouts: [
      { stat: "1°",     label: "Sal Da Vinci",          sub: "686K follower · vince con il pubblico TV" },
      { stat: "+21,1%", label: "Maggior surplus IG",     sub: "Fedez & Masini · 13,4M follower" },
      { stat: "−13,6%", label: "Maggior surplus TV",     sub: "Sal Da Vinci · voti TV ben oltre il peso IG" },
      { stat: "26,41%", label: "Top televoto",           sub: "Sayf · superfinal · 542K follower" },
    ],
    overLabel: "Sovrarappresentati su Instagram",
    overTitle: "Più seguiti online che votati in TV",
    underLabel: "Sottorappresentati su Instagram",
    underTitle: "Più votati in TV che seguiti online",
    overNote: "Delta = Instagram% − Televoto%",
    underNote: "Questi artisti hanno raggiunto un pubblico televisivo ben oltre la loro presenza sui social",
    narratives: (data) => [
      {
        title: "Sal Da Vinci — il vincitore televisivo per eccellenza",
        body: `Con appena ${fmtM(INSTA_FOLLOWERS["SAL DA VINCI"])} follower Instagram — tra i meno seguiti della competizione — Sal Da Vinci ha vinto il Festival. La sua fanbase è generazionale e televisiva, con una sovrapposizione social quasi nulla. Ha ricevuto molti più voti televisivi di quanto il suo peso Instagram lasciasse prevedere (delta: −13,6%).`,
      },
      {
        title: "Sayf — crescita organica durante la settimana",
        body: `Vincitore del televoto della superfinal con il 26,41%, Sayf aveva solo ${fmtM(INSTA_FOLLOWERS["SAYF"])} follower prima di Sanremo. La sua popolarità è esplosa durante la settimana di trasmissione, dimostrando che il Festival rimane una piattaforma di lancio indipendente dal capitale social preesistente.`,
      },
      {
        title: "Fedez & Masini — il caso più clamoroso di scollamento",
        body: `Con ${fmtM(INSTA_FOLLOWERS["FEDEZ & MASINI"])} follower — oltre il 40% del totale combinato dei 30 artisti — Fedez dominerebbe qualsiasi voto ponderato su Instagram. In realtà ha ottenuto circa il 7% del televoto aggregato, terminando ultimo in Superfinal. Il pubblico televisivo di Sanremo è demograficamente distinto dagli utenti Instagram.`,
      },
      {
        title: "Elettra Lamborghini — 7,1M di follower, 26° posto",
        body: `Il secondo caso più eclatante: ${fmtM(INSTA_FOLLOWERS["ELETTRA LAMBORGHINI"])} follower e un 26° posto in classifica. La televisione italiana e Instagram operano come pubblici largamente non comunicanti.`,
      },
    ],
    perspectiveLabel: "Il punto di vista dell'autore",
    perspectiveTitle: "Perché un voto ponderato sui follower non cambierebbe il risultato — e perché il dibattito attuale manca il punto",
    perspective: [
      {
        heading: "La preoccupazione",
        text: "Una critica ricorrente ogni volta che emerge la proposta di ampliare il peso del televoto è che farlo consegnerebbe la vittoria all'artista con il seguito social più grande. La logica appare intuitiva: più peso al pubblico, e gli artisti più seguiti vincono inevitabilmente.",
      },
      {
        heading: "La controargomentazione",
        text: "I dati non supportano questa conclusione. Le prove di Sanremo 2026 sono inequivocabili: avere un ampio seguito Instagram non ha quasi alcuna relazione con il ricevere voti al televoto. Fedez è entrato in gara con oltre 13 milioni di follower — più del 40% del totale combinato dei 30 artisti — eppure è arrivato ultimo in Superfinal con meno del 12% del televoto. Elettra Lamborghini, la seconda artista più seguita con 7,1 milioni, si è classificata 26ª. Al contrario, i due artisti che hanno dominato il televoto, Sal Da Vinci e Sayf, avevano tra i seguiti social più bassi in gara.",
      },
      {
        heading: "Perché la correlazione è così debole",
        text: "Il pubblico televisivo e quello di Instagram sono popolazioni genuinamente diverse. Il televoto di Sanremo è trainato principalmente dagli spettatori che guardano su RAI 1 in prima serata — una demografica tendenzialmente più anziana e distinta dal pubblico più giovane e urbano che costituisce il seguito Instagram di artisti come Fedez. Le persone che tengono il telefono in mano pronte a votare non coincidono, in proporzione significativa, con chi scorre passivamente il feed. L'idea che i follower votino in blocco per il proprio artista preferito presuppone un comportamento motivato e coordinato che i dati semplicemente non riflettono.",
      },
      {
        heading: "Nota su duetti e conteggio dei follower",
        text: "Per gli artisti in gara come duetti, i conteggi dei follower utilizzati qui rappresentano la somma dei rispettivi profili individuali. Si tratta di un indicatore imperfetto — i follower unici condivisi non possono essere determinati senza accesso diretto all'API — ma il margine di errore introdotto è trascurabile rispetto alla scala complessiva dell'analisi, in particolare considerando che le conclusioni più forti riguardano artisti con seguiti di un ordine di grandezza diverso.",
      },
      {
        heading: "Conclusione",
        text: "Il televoto di Sanremo, anche a peso pieno, non diventerebbe un concorso di popolarità determinato dai social. I risultati del 2026 dimostrano che il pubblico televisivo italiano è un elettorato sovrano e largamente indipendente. Vota per la canzone che ha ascoltato durante la settimana sullo schermo — non per l'artista che segue per caso sul telefono.",
      },
    ],
    methLabel: "Metodologia",
    methBody: <>
      <strong style={{color:T.text}}>Top 5 (★ superfinalisti):</strong> Percentuali televoto ufficiali RAI dalla superfinal della 5ª serata, normalizzate su base 100 tra tutti i 30 artisti per uniformità di confronto.<br />
      <strong style={{color:T.text}}>Posizioni 6–30:</strong> Composito pesato — 60% dalla 5ª serata prima fase (tutti 30 artisti, televoto al 34%) + 40% dalla notte specifica di ciascun artista (notte 2 o 3, televoto al 50%), scalato ×0,5 per comparabilità su 30 artisti. Tutto normalizzato a somma 100%.<br />
      <strong style={{color:T.text}}>Copertura:</strong> Notte 1 = solo giuria sala stampa (no televoto). Notte 4 = serata cover, esclusa dal computo finale per regolamento. Dati televoto disponibili: notti 2, 3, 5.<br />
      <strong style={{color:T.text}}>Fonte:</strong> "Classifiche BIG Definitive Sanremo 2026", documento ufficiale RAI. Follower Instagram: raccolti manualmente, febbraio 2026.
    </>,
    footer1: "FESTIVAL DI SANREMO 2026 · DATI UFFICIALI RAI · 76ª EDIZIONE",
    footer2: "Teatro Ariston · Sanremo, Italia",
  },
};

/* ─── SMALL COMPONENTS ───────────────────────────────────────── */
function SectionLabel({ children }) {
  return (
    <div style={{ fontFamily: T.mono, fontSize: 10, letterSpacing: "0.15em",
      textTransform: "uppercase", color: T.textDim, marginBottom: 6 }}>
      {children}
    </div>
  );
}

function DualBar({ tvPct, instaPct, maxTV, maxIG, animated, isOfficial }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 3 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <div style={{ width: 18, fontFamily: T.mono, fontSize: 8, color: T.textDim, textAlign: "right", flexShrink: 0 }}>TV</div>
        <div style={{ flex: 1, height: 7, background: T.border }}>
          <div style={{ height: "100%", width: animated ? `${(tvPct / maxTV) * 100}%` : "0%",
            background: isOfficial ? T.tv : "#888", transition: "width 1s cubic-bezier(.4,0,.2,1)" }} />
        </div>
        <div style={{ width: 46, fontFamily: T.mono, fontSize: 9, color: T.tv, textAlign: "right", flexShrink: 0 }}>
          {pct(tvPct)}{!isOfficial && <span style={{ color: T.textDim }}>~</span>}
        </div>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <div style={{ width: 18, fontFamily: T.mono, fontSize: 8, color: T.textDim, textAlign: "right", flexShrink: 0 }}>IG</div>
        <div style={{ flex: 1, height: 7, background: T.border }}>
          <div style={{ height: "100%", width: animated ? `${(instaPct / maxIG) * 100}%` : "0%",
            background: T.ig, transition: "width 1s cubic-bezier(.4,0,.2,1) 0.08s" }} />
        </div>
        <div style={{ width: 46, fontFamily: T.mono, fontSize: 9, color: T.ig, textAlign: "right", flexShrink: 0 }}>
          {pct(instaPct)}
        </div>
      </div>
    </div>
  );
}

function Delta({ val, size = 11 }) {
  const color = val > 1.5 ? T.pos : val < -1.5 ? T.neg : T.textDim;
  return (
    <span style={{ fontFamily: T.mono, fontSize: size, color, fontWeight: 600 }}>
      {val > 0 ? "+" : ""}{val.toFixed(2)}%
    </span>
  );
}

function Tag({ children, style }) {
  return (
    <span style={{ fontFamily: T.mono, fontSize: 8, letterSpacing: "0.12em", textTransform: "uppercase",
      background: T.tag, border: `1px solid ${T.border}`, padding: "2px 6px", color: T.textMid, ...style }}>
      {children}
    </span>
  );
}

/* ─── MAIN ───────────────────────────────────────────────────── */
export default function App() {
  const [followers, setFollowers] = useState({ ...INSTA_FOLLOWERS });
  const [tab, setTab]             = useState(0); // index into tabs array
  const [sort, setSort]           = useState("rank");
  const [showEdit, setShowEdit]   = useState(false);
  const [animated, setAnimated]   = useState(false);
  const [lang, setLang]           = useState("en");

  useEffect(() => { const t = setTimeout(() => setAnimated(true), 120); return () => clearTimeout(t); }, []);

  const c      = COPY[lang];
  const data   = buildData(followers);
  const totalF = Object.values(followers).reduce((a, b) => a + b, 0);
  const maxTV  = Math.max(...data.map(d => d.tvPct));
  const maxIG  = Math.max(...data.map(d => d.instaPct));

  const tabIds = ["rankings", "compare", "analysis"];

  const sorted = [...data].sort((a, b) => {
    if (sort === "rank")  return a.finalRank - b.finalRank;
    if (sort === "tv")    return b.tvPct - a.tvPct;
    if (sort === "ig")    return b.instaPct - a.instaPct;
    if (sort === "delta") return b.delta - a.delta;
    return 0;
  });

  return (
    <div style={{
      background: T.bg,
      minHeight: "100vh",
      color: T.text,
      fontFamily: T.serif,
      WebkitFontSmoothing: "antialiased",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "center",
      width: "100vw",
      boxSizing: "border-box"
    }}>
      <style>{`
        *, *::before, *::after { box-sizing: border-box; }
        body { margin: 0; }
        input[type=number]::-webkit-inner-spin-button,
        input[type=number]::-webkit-outer-spin-button { -webkit-appearance: none; }
        input[type=number] { -moz-appearance: textfield; }
        @media (max-width: 640px) {
          .hide-mobile { display: none !important; }
        }
      `}</style>

      {/* ── HEADER ── */}
      <header style={{ borderBottom: `1px solid ${T.border}`, padding: "0 clamp(16px,4vw,48px)" }}>
        {/* Top strip */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between",
          borderBottom: `1px solid ${T.border}`, padding: "8px 0", gap: 12, flexWrap: "wrap" }}>
          <div style={{ fontFamily: T.mono, fontSize: 9, letterSpacing: "0.18em", color: T.textDim, textTransform: "uppercase" }}>
            {c.festivalMeta}
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ fontFamily: T.mono, fontSize: 9, color: T.textDim }}>
              {c.totalMeta(totalF)}
            </div>
            {/* Language toggle */}
            <div style={{ display: "flex", border: `1px solid ${T.borderDark}`, overflow: "hidden" }}>
              {["en", "it"].map(l => (
                <button key={l} onClick={() => setLang(l)} style={{
                  padding: "3px 10px", background: lang === l ? T.text : "transparent",
                  color: lang === l ? T.bg : T.textMid, border: "none",
                  fontFamily: T.mono, fontSize: 9, letterSpacing: "0.1em", textTransform: "uppercase",
                  cursor: "pointer", transition: "all .15s",
                  borderLeft: l === "it" ? `1px solid ${T.borderDark}` : "none",
                }}>{l}</button>
              ))}
            </div>
          </div>
        </div>

        {/* Title row */}
        <div style={{ padding: "20px 0 16px" }}>
          <h1 style={{ margin: "0 0 4px", fontSize: "clamp(22px,4vw,38px)", fontWeight: 700,
            lineHeight: 1.1, letterSpacing: "-0.02em" }}>
            {c.headline}
          </h1>
          <p style={{ margin: 0, fontSize: "clamp(12px,1.8vw,15px)", color: T.textMid,
            fontWeight: 400, lineHeight: 1.5, maxWidth: 560 }}>
            {c.subhead}
          </p>
        </div>

        {/* Nav */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap" }}>
          <nav style={{ display: "flex", borderTop: `1px solid ${T.border}` }}>
            {c.tabs.map((label, i) => (
              <button key={i} onClick={() => setTab(i)} style={{
                padding: "10px 20px", background: "none", border: "none", cursor: "pointer",
                fontFamily: T.sans, fontSize: 12, fontWeight: tab === i ? 700 : 400,
                color: tab === i ? T.text : T.textMid,
                borderTop: tab === i ? `2px solid ${T.text}` : "2px solid transparent",
                marginTop: "-1px", letterSpacing: "0.04em", transition: "color .15s",
              }}>{label}</button>
            ))}
          </nav>
          <button onClick={() => setShowEdit(s => !s)} style={{
            padding: "6px 14px", background: showEdit ? T.text : "transparent",
            border: `1px solid ${showEdit ? T.text : T.borderDark}`,
            color: showEdit ? T.bg : T.textMid,
            fontFamily: T.mono, fontSize: 9, letterSpacing: "0.12em", textTransform: "uppercase",
            cursor: "pointer", transition: "all .15s",
          }}>
            {showEdit ? c.editClose : c.editBtn}
          </button>
        </div>
      </header>

      {/* ── EDIT PANEL ── */}
      {showEdit && (
        <div style={{ background: T.surface, borderBottom: `1px solid ${T.border}`,
          padding: "20px clamp(16px,4vw,48px)" }}>
          <div style={{ maxWidth: 900, margin: "0 auto" }}>
            <SectionLabel>{c.editLabel}</SectionLabel>
            <p style={{ margin: "0 0 16px", fontFamily: T.sans, fontSize: 11, color: T.textMid, lineHeight: 1.6 }}>
              {c.editDesc(totalF)}
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px,1fr))",
              gap: 1, border: `1px solid ${T.border}` }}>
              {ALL_ARTISTS.map(a => (
                <div key={a.name} style={{ display: "flex", alignItems: "center", gap: 8,
                  background: T.surface, padding: "8px 12px",
                  borderRight: `1px solid ${T.border}`, borderBottom: `1px solid ${T.border}` }}>
                  <div style={{ width: 20, fontFamily: T.mono, fontSize: 9, color: T.textDim,
                    flexShrink: 0, textAlign: "right" }}>{a.finalRank}</div>
                  <div style={{ flex: 1, fontFamily: T.sans, fontSize: 11, fontWeight: 600,
                    overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap",
                    textTransform: "uppercase", letterSpacing: "0.02em" }}>{a.name}</div>
                  <input type="number" min="0" step="0.001" value={followers[a.name]}
                    onChange={e => { const n = parseFloat(e.target.value); if (!isNaN(n) && n >= 0) setFollowers(p => ({ ...p, [a.name]: n })); }}
                    style={{ width: 62, border: `1px solid ${T.borderDark}`, padding: "3px 6px",
                      fontFamily: T.mono, fontSize: 11, textAlign: "right",
                      background: T.bg, color: T.text, outline: "none" }} />
                  <span style={{ fontFamily: T.mono, fontSize: 9, color: T.textDim }}>M</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ── MAIN ── */}
      <main style={{ padding: "28px clamp(16px,4vw,48px) 60px", maxWidth: 1200, margin: "0 auto" }}>

        {/* ════ RANKINGS ════ */}
        {tab === 0 && (
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 20, flexWrap: "wrap" }}>
              <span style={{ fontFamily: T.mono, fontSize: 9, color: T.textDim, letterSpacing: "0.12em",
                textTransform: "uppercase", marginRight: 4 }}>{c.sortBy}</span>
              {c.sorts.map(([v, l]) => (
                <button key={v} onClick={() => setSort(v)} style={{
                  padding: "4px 12px", background: sort === v ? T.text : "transparent",
                  border: `1px solid ${sort === v ? T.text : T.borderDark}`,
                  color: sort === v ? T.bg : T.textMid,
                  fontFamily: T.mono, fontSize: 9, letterSpacing: "0.08em",
                  cursor: "pointer", transition: "all .15s",
                }}>{l}</button>
              ))}
            </div>
            <div style={{ display: "flex", gap: 20, marginBottom: 16, flexWrap: "wrap" }}>
              {[[T.tv, c.legendTV],[T.ig, c.legendIG]].map(([color, label]) => (
                <div key={label} style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  <div style={{ width: 24, height: 6, background: color }} />
                  <span style={{ fontFamily: T.mono, fontSize: 9, color: T.textDim }}>{label}</span>
                </div>
              ))}
            </div>
            <div style={{ border: `1px solid ${T.border}` }}>
              <div style={{ display: "grid",
                gridTemplateColumns: "40px minmax(0,2fr) minmax(0,1.2fr) 80px minmax(180px,1fr) 70px",
                gap: "0 16px", padding: "8px 16px",
                borderBottom: `2px solid ${T.text}`, background: T.surface }}>
                {[c.colRank, c.colArtist, c.colSong, c.colFollowers, c.colBars, c.colDelta].map((h, i) => (
                  <div key={h} className={i >= 2 && i <= 3 ? "hide-mobile" : ""}
                    style={{ fontFamily: T.mono, fontSize: 9, letterSpacing: "0.15em",
                      textTransform: "uppercase", color: T.textDim,
                      textAlign: i >= 3 ? "right" : "left" }}>{h}</div>
                ))}
              </div>
              {sorted.map((a, i) => (
                <div key={a.name} style={{
                  display: "grid",
                  gridTemplateColumns: "40px minmax(0,2fr) minmax(0,1.2fr) 80px minmax(180px,1fr) 70px",
                  gap: "0 16px", padding: "11px 16px",
                  borderBottom: i < sorted.length - 1 ? `1px solid ${T.border}` : "none",
                  background: a.isOfficial ? T.surface : T.bg, alignItems: "center",
                }}>
                  <div style={{ fontFamily: T.mono, fontSize: 11, color: T.textDim, textAlign: "right" }}>{a.finalRank}</div>
                  <div>
                    <div style={{ fontFamily: T.sans, fontSize: 12, fontWeight: 700,
                      textTransform: "uppercase", letterSpacing: "0.04em", lineHeight: 1.2 }}>
                      {a.name}
                      {a.isOfficial && <Tag style={{ marginLeft: 6, verticalAlign: "middle" }}>★ final</Tag>}
                    </div>
                  </div>
                  <div className="hide-mobile" style={{ fontFamily: T.serif, fontSize: 11,
                    fontStyle: "italic", color: T.textMid, overflow: "hidden",
                    textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{a.song}</div>
                  <div className="hide-mobile" style={{ fontFamily: T.mono, fontSize: 11,
                    color: T.textMid, textAlign: "right" }}>{fmtM(a.followerCount)}</div>
                  <DualBar tvPct={a.tvPct} instaPct={a.instaPct}
                    maxTV={maxTV} maxIG={maxIG} animated={animated} isOfficial={a.isOfficial} />
                  <div style={{ textAlign: "right" }}><Delta val={a.delta} /></div>
                </div>
              ))}
            </div>
            <div style={{ marginTop: 10, fontFamily: T.mono, fontSize: 9, color: T.textDim, lineHeight: 1.8 }}>
              {c.footnote}
            </div>
          </div>
        )}

        {/* ════ COMPARE ════ */}
        {tab === 1 && (
          <div>
            <div style={{ marginBottom: 40 }}>
              <SectionLabel>{c.superLabel}</SectionLabel>
              <h2 style={{ margin: "0 0 24px", fontSize: "clamp(18px,3vw,26px)", fontWeight: 700,
                letterSpacing: "-0.02em" }}>{c.superTitle}</h2>
              {data.filter(a => a.isOfficial).sort((a, b) => a.finalRank - b.finalRank).map((a) => (
                <div key={a.name} style={{ display: "grid",
                  gridTemplateColumns: "28px minmax(0,1fr) 220px 80px",
                  gap: "0 20px", alignItems: "center",
                  padding: "16px 0", borderBottom: `1px solid ${T.border}` }}>
                  <div style={{ fontFamily: T.mono, fontSize: 13, color: T.textDim, textAlign: "right" }}>{a.finalRank}</div>
                  <div>
                    <div style={{ fontFamily: T.sans, fontSize: "clamp(13px,2vw,16px)", fontWeight: 700,
                      textTransform: "uppercase", letterSpacing: "0.04em" }}>{a.name}</div>
                    <div style={{ fontFamily: T.serif, fontSize: 12, color: T.textMid,
                      fontStyle: "italic", marginTop: 2 }}>{a.song}</div>
                    <div style={{ marginTop: 8 }}>
                      <DualBar tvPct={a.tvPct} instaPct={a.instaPct}
                        maxTV={maxTV} maxIG={maxIG} animated={animated} isOfficial={a.isOfficial} />
                    </div>
                  </div>
                  <div className="hide-mobile" style={{ textAlign: "right" }}>
                    <div style={{ fontFamily: T.mono, fontSize: 10, color: T.textDim,
                      textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 3 }}>{c.igFollowers}</div>
                    <div style={{ fontFamily: T.mono, fontSize: 20, fontWeight: 700 }}>{fmtM(a.followerCount)}</div>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div style={{ fontFamily: T.mono, fontSize: 10, color: T.textDim,
                      textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 3 }}>{c.delta}</div>
                    <Delta val={a.delta} size={18} />
                  </div>
                </div>
              ))}
            </div>
            <div>
              <SectionLabel>{c.allLabel}</SectionLabel>
              <h2 style={{ margin: "0 0 20px", fontSize: "clamp(16px,2.5vw,22px)", fontWeight: 700,
                letterSpacing: "-0.02em" }}>{c.allTitle}</h2>
              <div style={{ border: `1px solid ${T.border}` }}>
                {[...data].sort((a, b) => a.finalRank - b.finalRank).map((a, i) => (
                  <div key={a.name} style={{ display: "grid",
                    gridTemplateColumns: "36px minmax(140px,1.5fr) minmax(200px,1fr) 56px",
                    gap: "0 14px", alignItems: "center", padding: "9px 14px",
                    borderBottom: i < 29 ? `1px solid ${T.border}` : "none",
                    background: a.isOfficial ? T.surface : T.bg }}>
                    <div style={{ fontFamily: T.mono, fontSize: 9, color: T.textDim, textAlign: "right" }}>{a.finalRank}</div>
                    <div>
                      <span style={{ fontFamily: T.sans, fontSize: 11, fontWeight: 700,
                        textTransform: "uppercase", letterSpacing: "0.03em" }}>{a.name}</span>
                      {a.isOfficial && <Tag style={{ marginLeft: 6 }}>{c.official}</Tag>}
                    </div>
                    <DualBar tvPct={a.tvPct} instaPct={a.instaPct}
                      maxTV={maxTV} maxIG={maxIG} animated={animated} isOfficial={a.isOfficial} />
                    <div style={{ textAlign: "right" }}><Delta val={a.delta} size={10} /></div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ════ ANALYSIS ════ */}
        {tab === 2 && (
          <div style={{ maxWidth: 760 }}>
            <SectionLabel>{c.analysisLabel}</SectionLabel>
            <h2 style={{ margin: "0 0 32px", fontSize: "clamp(20px,3.5vw,30px)", fontWeight: 700,
              letterSpacing: "-0.02em", lineHeight: 1.15 }}>{c.analysisTitle}</h2>

            {/* Stat callouts */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(170px,1fr))",
              gap: 0, border: `1px solid ${T.border}`, marginBottom: 40 }}>
              {c.callouts.map(({ stat, label, sub }, i) => (
                <div key={i} style={{ padding: "20px", borderRight: `1px solid ${T.border}`,
                  borderBottom: `1px solid ${T.border}` }}>
                  <div style={{ fontFamily: T.mono, fontSize: "clamp(20px,3vw,26px)", fontWeight: 700,
                    letterSpacing: "-0.02em", marginBottom: 4 }}>{stat}</div>
                  <div style={{ fontFamily: T.sans, fontSize: 11, fontWeight: 700,
                    textTransform: "uppercase", letterSpacing: "0.04em", marginBottom: 3 }}>{label}</div>
                  <div style={{ fontFamily: T.sans, fontSize: 10, color: T.textMid }}>{sub}</div>
                </div>
              ))}
            </div>

            {/* Over / under */}
            {[
              { label: c.overLabel, title: c.overTitle, items: [...data].sort((a,b)=>b.delta-a.delta).slice(0,5), note: c.overNote },
              { label: c.underLabel, title: c.underTitle, items: [...data].sort((a,b)=>a.delta-b.delta).slice(0,5), note: c.underNote },
            ].map(section => (
              <div key={section.label} style={{ marginBottom: 36 }}>
                <div style={{ borderBottom: `2px solid ${T.text}`, paddingBottom: 6, marginBottom: 14 }}>
                  <SectionLabel>{section.label}</SectionLabel>
                </div>
                <div style={{ fontFamily: T.serif, fontSize: "clamp(14px,2vw,17px)", fontWeight: 700, marginBottom: 12 }}>{section.title}</div>
                {section.items.map((a, i) => (
                  <div key={a.name} style={{ display: "flex", justifyContent: "space-between",
                    alignItems: "center", padding: "10px 0",
                    borderBottom: i < 4 ? `1px solid ${T.border}` : "none" }}>
                    <div>
                      <div style={{ fontFamily: T.sans, fontSize: 12, fontWeight: 700,
                        textTransform: "uppercase", letterSpacing: "0.04em" }}>{a.name}</div>
                      <div style={{ fontFamily: T.mono, fontSize: 10, color: T.textDim, marginTop: 2 }}>
                        IG: {pct(a.instaPct)} · TV: {pct(a.tvPct)} · {fmtM(a.followerCount)} followers
                      </div>
                    </div>
                    <Delta val={a.delta} size={14} />
                  </div>
                ))}
                <div style={{ fontFamily: T.mono, fontSize: 9, color: T.textDim, marginTop: 6 }}>{section.note}</div>
              </div>
            ))}

            {/* Artist narratives */}
            <div style={{ marginBottom: 40 }}>
              {c.narratives(data).map((item, i) => (
                <div key={i} style={{ marginBottom: 24, paddingBottom: 24,
                  borderBottom: i < 3 ? `1px solid ${T.border}` : "none" }}>
                  <div style={{ fontFamily: T.sans, fontSize: 13, fontWeight: 700,
                    letterSpacing: "0.01em", marginBottom: 7 }}>{item.title}</div>
                  <div style={{ fontFamily: T.serif, fontSize: 14, color: T.textMid,
                    lineHeight: 1.75 }}>{item.body}</div>
                </div>
              ))}
            </div>

            {/* ── AUTHOR'S PERSPECTIVE ── */}
            <div style={{ borderTop: `2px solid ${T.text}`, paddingTop: 32, marginBottom: 40 }}>
              <SectionLabel>{c.perspectiveLabel}</SectionLabel>
              <h3 style={{ margin: "0 0 28px", fontSize: "clamp(16px,2.5vw,22px)", fontWeight: 700,
                letterSpacing: "-0.015em", lineHeight: 1.2 }}>{c.perspectiveTitle}</h3>
              {c.perspective.map((item, i) => (
                <div key={i} style={{ marginBottom: 22 }}>
                  <div style={{ fontFamily: T.sans, fontSize: 11, fontWeight: 700,
                    textTransform: "uppercase", letterSpacing: "0.1em", color: T.textDim,
                    marginBottom: 6 }}>{item.heading}</div>
                  <div style={{ fontFamily: T.serif, fontSize: 14, color: i === 4 ? T.text : T.textMid,
                    lineHeight: 1.8, fontWeight: i === 4 ? 600 : 400,
                    borderLeft: i === 4 ? `3px solid ${T.text}` : "none",
                    paddingLeft: i === 4 ? 16 : 0 }}>{item.text}</div>
                </div>
              ))}
            </div>

            {/* Methodology */}
            <div style={{ background: T.surface, border: `1px solid ${T.border}`, padding: "20px" }}>
              <div style={{ fontFamily: T.mono, fontSize: 9, letterSpacing: "0.15em",
                textTransform: "uppercase", color: T.textDim, marginBottom: 10 }}>
                {c.methLabel}
              </div>
              <div style={{ fontFamily: T.sans, fontSize: 11, color: T.textMid, lineHeight: 1.8 }}>
                {c.methBody}
              </div>
            </div>
          </div>
        )}
      </main>

      {/* ── FOOTER ── */}
      <footer style={{ borderTop: `1px solid ${T.border}`, padding: "16px clamp(16px,4vw,48px)",
        display: "flex", justifyContent: "space-between", alignItems: "center",
        flexWrap: "wrap", gap: 8 }}>
        <div style={{ fontFamily: T.mono, fontSize: 9, color: T.textDim, letterSpacing: "0.12em" }}>
          {c.footer1}
        </div>
        <div style={{ fontFamily: T.mono, fontSize: 9, color: T.textDim }}>{c.footer2}</div>
      </footer>
      <SpeedInsights />
    </div>
  );
}
