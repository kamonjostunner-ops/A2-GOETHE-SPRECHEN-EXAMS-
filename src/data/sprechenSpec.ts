import { SprechenTeil } from '../types/exam';

export interface SprechenFolieSpec {
  folieNumber: number;
  title: string;
  cue: string;
}

export interface SprechenOverviewRow {
  part: string;
  taskFormat: string;
  focus: string;
  duration: string;
  maxPoints: string;
}

export interface AnswerSheetTipGroup {
  heading: string;
  items: { label: string; detail: string }[];
}

export const A2_SPRECHEN_TIMING = {
  versionCode: 'Goethe-A2-Spr',
  osdCode: 'Goethe-A2',
  board: 'Goethe-Zertifikat A2',
  examName: 'Goethe-Zertifikat A2 Sprechen',
  prepMinutes: 0,
  examMinutes: 15,
  totalPoints: 25,
  passingPoints: 15,
  prepTimeLabel: 'Gesamtdauer der Prüfung: circa 15 Minuten für zwei Teilnehmende',
  examDurationLabel: 'ca. 15 Min.',
  candidateMode: 'Paarprüfung (zwei Teilnehmende A & B)',
};

export const A2_SPRECHEN_OVERVIEW_ROWS: SprechenOverviewRow[] = [
  {
    part: 'Teil 1',
    taskFormat: 'Fragen zur Person (4 Wortkarten pro Person)',
    focus: 'Mit 4 Karten 4 Fragen stellen und dem Partner / der Partnerin antworten',
    duration: 'ca. 3–4 Min.',
    maxPoints: '4 Punkte',
  },
  {
    part: 'Teil 2',
    taskFormat: 'Von sich erzählen (Mind-Map-Themenkarte)',
    focus: 'Über das eigene Leben anhand der zentralen Frage und 4 Aspekten erzählen',
    duration: 'ca. 4–5 Min.',
    maxPoints: '8 Punkte',
  },
  {
    part: 'Teil 3',
    taskFormat: 'Etwas planen (Terminkalender / Leitpunkte)',
    focus: 'Gemeinsam einen Termin finden und eine Aktivität anhand von Leitpunkten planen',
    duration: 'ca. 5–6 Min.',
    maxPoints: '8 + 5 P. Aussprache',
  },
];

export const A2_SPRECHEN_REGLEMENT_ITEMS: string[] = [
  'Teil 1 (Fragen zur Person): Sie stellen Ihrem Partner / Ihrer Partnerin Fragen zur Person und antworten ihm / ihr.',
  'Teil 2 (Von sich erzählen): Sie erzählen etwas über sich und Ihr Leben anhand der 4 Stichpunkte.',
  'Teil 3 (Etwas planen): Sie planen etwas mit Ihrem Partner / Ihrer Partnerin und finden einen gemeinsamen Termin.',
  'Wörterbücher und Mobiltelefone sind nicht erlaubt. (Gesamtdauer: circa 15 Minuten für zwei Teilnehmende.)',
];

export const A2_SPRECHEN_RUBRIC_ROWS = [
  {
    part: 'Teil 1 – Fragen zur Person',
    criteria: 'Aufgabenerfüllung, Fragen formulieren & angemessen antworten',
    maxPts: 4,
    total: '4 Punkte',
  },
  {
    part: 'Teil 2 – Von sich erzählen',
    criteria: 'Zusammenhängendes Erzählen über alle 4 Aspekte & Nachfragen',
    maxPts: 8,
    total: '8 Punkte',
  },
  {
    part: 'Teil 3 – Etwas planen + Aussprache',
    criteria: 'Interaktion, Vorschläge/Terminfindung (8 P.) + Aussprache (5 P.)',
    maxPts: 13,
    total: '13 Punkte',
  },
];

export const A2_SPRECHEN_TEIL1_TEMPLATE_TEXT =
  'Sie bekommen vier Karten und stellen mit diesen Karten vier Fragen. Ihr Partner / Ihre Partnerin antwortet. Dann stellt Ihr Partner / Ihre Partnerin vier Fragen und Sie antworten.';

export const OSD_A2_ANSWER_KEY_TIPS_EN: {
  title: string;
  subtitle: string;
  groups: AnswerSheetTipGroup[];
} = {
  title: 'Goethe-Zertifikat A2 Sprechen Guide: How to Score High Marks',
  subtitle:
    'Strategies for Teil 1 (Fragen zur Person), Teil 2 (Von sich erzählen), and Teil 3 (Etwas planen) — ca. 15 minutes total',
  groups: [
    {
      heading: '1. Mastering All Three Parts (Goethe-Zertifikat A2)',
      items: [
        {
          label: 'Teil 1 – Ask Clear W-Questions or Yes/No Questions',
          detail:
            'Use all 4 word cards directly addressed to your partner ("Wann war in Ihrer Wohnung einmal etwas kaputt?" / "Können Sie selbst etwas reparieren?"). Answer your partner in 2–3 complete A2 sentences.',
        },
        {
          label: 'Teil 2 – Cover Every Branch of the Mind Map in Connected Speech',
          detail:
            'Begin by addressing the central question, then smoothly cover all four branches (e.g., selbst reparieren, Handwerker rufen, Vermieter anrufen, warten) with personal examples and reasons.',
        },
        {
          label: 'Teil 3 – Compare Schedules Step by Step Without Showing Your Sheet',
          detail:
            'Never simply say "14 Uhr!" immediately. Go through morning, midday, afternoon, and evening politely ("Haben Sie am Vormittag Zeit?", "Leider muss ich um 12 Uhr..."), reject busy slots with reasons, and agree on 14:00–16:00.',
        },
        {
          label: 'Active Interaction & Follow-Up',
          detail:
            'Confirm details clearly at the end ("Also treffen wir uns am Samstag um 14 Uhr!"). Respond naturally and use polite Sie or agreed Du consistently.',
        },
      ],
    },
    {
      heading: '2. High-Scoring CEFR A2 Language Patterns',
      items: [
        {
          label: 'Teil 1 Question Openers',
          detail:
            '"Was machen Sie, wenn...? / Wie oft...? / Haben Sie schon einmal...? / Wohnen Sie in einer Wohnung oder in einem Haus?"',
        },
        {
          label: 'Teil 2 Storytelling & Linking',
          detail:
            '"Wenn etwas kaputt ist, versuche ich zuerst... / Manchmal brauche ich Hilfe beim... / Deshalb rufe ich... an / Zum Glück hilft mir..."',
        },
        {
          label: 'Teil 3 Scheduling & Negotiating',
          detail:
            '"Wann haben Sie am Samstag Zeit? / Zwischen 12 und 14 Uhr geht es leider nicht, weil... / Passt es Ihnen von 14 bis 16 Uhr? / Abgemacht, das passt perfekt!"',
        },
      ],
    },
    {
      heading: '3. Notable A2 Grammar Points to Use',
      items: [
        {
          label: 'Subordinate Clauses with "wenn" and "weil"',
          detail:
            'Keep the conjugated verb at the end: "Wenn die Heizung kaputt ist, rufe ich den Vermieter an." / "Ich kann um 12 Uhr nicht, weil ich mit meiner Familie zu Mittag esse."',
        },
        {
          label: 'Modal Verbs & Separable Verbs',
          detail:
            'Use modal verbs ("kann", "muss", "möchte", "soll") and separable verbs cleanly ("Ich rufe den Handwerker an.", "Wir kaufen das Regal ein und bauen es zusammen auf.").',
        },
        {
          label: 'Time Prepositions (am / um / von ... bis)',
          detail:
            'Always pair days with "am Samstag", exact times with "um 14 Uhr", and time spans with "von 14:00 bis 16:00 Uhr".',
        },
      ],
    },
  ],
};

export function getSprechenSpec(_isA2: boolean = true) {
  return {
    level: 'A2' as const,
    timing: A2_SPRECHEN_TIMING,
    overviewRows: A2_SPRECHEN_OVERVIEW_ROWS,
    reglementItems: A2_SPRECHEN_REGLEMENT_ITEMS,
    rubricRows: A2_SPRECHEN_RUBRIC_ROWS,
    teil1TemplateText: A2_SPRECHEN_TEIL1_TEMPLATE_TEXT,
    answerKeyTipsEn: OSD_A2_ANSWER_KEY_TIPS_EN,
    perTaskMaxPoints: 8,
  };
}


