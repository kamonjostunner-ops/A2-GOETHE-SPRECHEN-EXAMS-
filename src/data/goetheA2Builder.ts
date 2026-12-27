import { ExamSet, GoetheTeil3Slot } from '../types/exam';
import {
  renderGoetheTeil1CardsDataUrl,
  renderGoetheTeil2MindMapsDataUrl,
  renderGoetheTeil3ScheduleDataUrl,
  renderGoetheTeil3TasksDataUrl,
} from '../services/osdVisualEngine';

export interface GoetheA2SetInput {
  serialNumber: string;
  setTitleSuffix: string;
  theme: string;
  teil1: {
    cardsA: [string, string, string, string];
    cardsB: [string, string, string, string];
    phrasesDe: string[];
    phrasesEn: string[];
    dialogueDe: string;
    dialogueEn: string;
  };
  teil2: {
    questionA: string;
    branchesA: [string, string, string, string];
    questionB: string;
    branchesB: [string, string, string, string];
    phrasesDe: string[];
    phrasesEn: string[];
    speechDe: string;
    speechEn: string;
  };
  teil3: {
    situation: string;
    situationEn: string;
    promptSummary: string;
    labelA: string;
    firstDayLabelA?: string;
    slotsA?: GoetheTeil3Slot[];
    secondDayLabelA?: string;
    secondSlotsA?: GoetheTeil3Slot[];
    labelB: string;
    firstDayLabelB?: string;
    slotsB?: GoetheTeil3Slot[];
    secondDayLabelB?: string;
    secondSlotsB?: GoetheTeil3Slot[];
    taskTitleA?: string;
    bulletsA?: string[];
    taskTitleB?: string;
    bulletsB?: string[];
    bulletPointsSummary: string[];
    phrasesDe: string[];
    phrasesEn: string[];
    dialogueDe: string;
    dialogueEn: string;
  };
}

const STANDARD_HINWEISE = [
  'Sie stellen Ihrem Partner / Ihrer Partnerin Fragen zur Person und antworten ihm / ihr.',
  'Sie erzählen etwas über sich und Ihr Leben.',
  'Sie planen etwas mit Ihrem Partner / Ihrer Partnerin.',
];

export function buildGoetheA2ExamSet(input: GoetheA2SetInput): ExamSet {
  const isTasks =
    Array.isArray(input.teil3.bulletsA) &&
    input.teil3.bulletsA.length > 0 &&
    Array.isArray(input.teil3.bulletsB) &&
    input.teil3.bulletsB.length > 0;

  const teil3ImageUrl = isTasks
    ? renderGoetheTeil3TasksDataUrl(
        input.teil3.situation,
        input.teil3.labelA,
        input.teil3.taskTitleA || '',
        input.teil3.bulletsA || [],
        input.teil3.labelB,
        input.teil3.taskTitleB || '',
        input.teil3.bulletsB || []
      )
    : renderGoetheTeil3ScheduleDataUrl(
        input.teil3.situation,
        input.teil3.slotsA || [],
        input.teil3.slotsB || [],
        input.teil3.labelA,
        input.teil3.labelB,
        input.teil3.firstDayLabelA,
        input.teil3.secondDayLabelA,
        input.teil3.secondSlotsA,
        input.teil3.firstDayLabelB,
        input.teil3.secondDayLabelB,
        input.teil3.secondSlotsB
      );

  return {
    serialNumber: input.serialNumber,
    level: 'A2',
    title: `Goethe-Zertifikat A2 Sprechen · ${input.setTitleSuffix}`,
    subtitle: 'Gesamtdauer der Prüfung: circa 15 Minuten für zwei Teilnehmende',
    examBoard: 'Goethe-Zertifikat A2',
    theme: input.theme,
    goetheKandidatenBlaetter: {
      documentTitle: 'GOETHE-ZERTIFIKAT A2 SPRECHEN',
      durationSubtitle: 'Gesamtdauer der Prüfung: circa 15 Minuten für zwei Teilnehmende',
      hinweise: STANDARD_HINWEISE,
      prohibitedNotice: 'Wörterbücher und Mobiltelefone sind nicht erlaubt.',
      teil1: {
        title: 'Teil 1 – Fragen zur Person',
        instruction:
          'Sie bekommen vier Karten und stellen mit diesen Karten vier Fragen. Ihr Partner / Ihre Partnerin antwortet. Dann stellt Ihr Partner / Ihre Partnerin vier Fragen und Sie antworten.',
        kandidatALabel: 'Kandidat/in A – Ihre Karten:',
        kandidatACards: input.teil1.cardsA,
        kandidatBLabel: 'Kandidat/in B – Ihre Karten:',
        kandidatBCards: input.teil1.cardsB,
      },
      teil2: {
        title: 'Teil 2 – Von sich erzählen',
        instruction: 'Sie bekommen eine Karte und erzählen etwas über Ihr Leben.',
        teilnehmerALabel: 'Prüfungsteilnehmer/in A',
        teilnehmerAQuestion: input.teil2.questionA,
        teilnehmerABranches: input.teil2.branchesA,
        teilnehmerBLabel: 'Prüfungsteilnehmer/in B',
        teilnehmerBQuestion: input.teil2.questionB,
        teilnehmerBBranches: input.teil2.branchesB,
      },
      teil3: {
        title: 'Teil 3 – Etwas planen',
        situation: input.teil3.situation,
        teilnehmerALabel: input.teil3.labelA,
        teilnehmerAFirstDayLabel: input.teil3.firstDayLabelA,
        teilnehmerASlots: input.teil3.slotsA,
        teilnehmerASecondDayLabel: input.teil3.secondDayLabelA,
        teilnehmerASecondSlots: input.teil3.secondSlotsA,
        teilnehmerATaskTitle: input.teil3.taskTitleA,
        teilnehmerABullets: input.teil3.bulletsA,
        teilnehmerBLabel: input.teil3.labelB,
        teilnehmerBFirstDayLabel: input.teil3.firstDayLabelB,
        teilnehmerBSlots: input.teil3.slotsB,
        teilnehmerBSecondDayLabel: input.teil3.secondDayLabelB,
        teilnehmerBSecondSlots: input.teil3.secondSlotsB,
        teilnehmerBTaskTitle: input.teil3.taskTitleB,
        teilnehmerBBullets: input.teil3.bulletsB,
      },
    },
    sprechenTeile: [
      {
        teilNumber: 1,
        title: 'Teil 1 – Fragen zur Person',
        instruction:
          'Sie bekommen vier Karten und stellen mit diesen Karten vier Fragen. Ihr Partner / Ihre Partnerin antwortet. Dann stellt Ihr Partner / Ihre Partnerin vier Fragen und Sie antworten.',
        instructionEn:
          'You receive four prompt cards and ask four questions with them. Your partner answers. Then your partner asks you four questions and you answer.',
        promptContent: `Kandidat/in A: ${input.teil1.cardsA.join(', ')} | Kandidat/in B: ${input.teil1.cardsB.join(', ')}`,
        bulletPoints: [
          ...input.teil1.cardsA.map((c) => `Kandidat/in A: ${c}`),
          ...input.teil1.cardsB.map((c) => `Kandidat/in B: ${c}`),
        ],
        usefulPhrases: input.teil1.phrasesDe,
        usefulPhrasesEn: input.teil1.phrasesEn,
        images: [
          {
            id: `${input.serialNumber}_teil1_cards`,
            label: 'Teil 1 – Fragen zur Person (Kandidat/in A & B)',
            imageUrl: renderGoetheTeil1CardsDataUrl(input.teil1.cardsA, input.teil1.cardsB),
          },
        ],
        sampleDialogueOrSpeech: input.teil1.dialogueDe,
        sampleDialogueOrSpeechEn: input.teil1.dialogueEn,
        durationMinutes: 4,
      },
      {
        teilNumber: 2,
        title: 'Teil 2 – Von sich erzählen',
        instruction: 'Sie bekommen eine Karte und erzählen etwas über Ihr Leben.',
        instructionEn:
          'You receive a mind-map prompt card and talk about your personal life and experiences.',
        promptContent: `Teilnehmer/in A: ${input.teil2.questionA} | Teilnehmer/in B: ${input.teil2.questionB}`,
        bulletPoints: [
          `A: ${input.teil2.branchesA.join(' · ')}`,
          `B: ${input.teil2.branchesB.join(' · ')}`,
        ],
        usefulPhrases: input.teil2.phrasesDe,
        usefulPhrasesEn: input.teil2.phrasesEn,
        images: [
          {
            id: `${input.serialNumber}_teil2_mindmaps`,
            label: 'Teil 2 – Von sich erzählen (Prüfungsteilnehmer/in A & B)',
            imageUrl: renderGoetheTeil2MindMapsDataUrl(
              input.teil2.questionA,
              input.teil2.branchesA,
              input.teil2.questionB,
              input.teil2.branchesB
            ),
          },
        ],
        sampleDialogueOrSpeech: input.teil2.speechDe,
        sampleDialogueOrSpeechEn: input.teil2.speechEn,
        durationMinutes: 5,
      },
      {
        teilNumber: 3,
        title: 'Teil 3 – Etwas planen',
        instruction: `Situation: ${input.teil3.situation}`,
        instructionEn: `Situation: ${input.teil3.situationEn}`,
        promptContent: input.teil3.promptSummary,
        bulletPoints: input.teil3.bulletPointsSummary,
        usefulPhrases: input.teil3.phrasesDe,
        usefulPhrasesEn: input.teil3.phrasesEn,
        images: [
          {
            id: `${input.serialNumber}_teil3`,
            label: `Teil 3 – Etwas planen (${input.setTitleSuffix})`,
            imageUrl: teil3ImageUrl,
          },
        ],
        sampleDialogueOrSpeech: input.teil3.dialogueDe,
        sampleDialogueOrSpeechEn: input.teil3.dialogueEn,
        durationMinutes: 6,
      },
    ],
  };
}
