import { AppLanguage } from '../types/exam';

export const AppStrings = {
  appTitle: (_lang: AppLanguage) => 'Goethe-Zertifikat A2 Sprechen',
  appSubtitle: (lang: AppLanguage) =>
    lang === 'en' ? '30 CEFR A2 Sets · A4 Format' : '30 CEFR-A2-Sätze · A4-Format',
  heroTitle: (_lang: AppLanguage) => 'Goethe-Zertifikat A2 Sprechen',
  heroDescription: (lang: AppLanguage) =>
    lang === 'en'
      ? '30 complete Goethe-Zertifikat A2 Sprechen exam sets (Teil 1, Teil 2 & Teil 3) formatted onto 4 exact A4 pages with model dialogues, audio pronunciation, and printable A4 PDFs.'
      : '30 vollständige Goethe-Zertifikat A2 Sprechen Prüfungssätze (Teil 1, Teil 2 & Teil 3) im exakten 4-Seiten-A4-Format mit Musterdialogen, Audio-Wiedergabe und druckfertigen A4-PDFs.',
  searchPlaceholder: (lang: AppLanguage) =>
    lang === 'en' ? 'Search exam set, part, or serial...' : 'Prüfungssatz, Teil oder Seriennummer suchen...',
  noResultsTitle: (lang: AppLanguage) =>
    lang === 'en' ? 'No exam sets found' : 'Keine Prüfungssätze gefunden',
  startExamBtn: (lang: AppLanguage) =>
    lang === 'en' ? 'Start Exam' : 'Prüfung starten',
  viewSolutionsBtn: (lang: AppLanguage) =>
    lang === 'en' ? 'Solutions' : 'Lösungen',
  moduleSprechen: (_lang: AppLanguage) => 'GOETHE A2 SPRECHEN',
  moduleOsdSprechen: (_lang: AppLanguage) => 'GOETHE A2 SPRECHEN',
  selectModulePrompt: (lang: AppLanguage) =>
    lang === 'en'
      ? 'Exam Format (Goethe-Zertifikat A2 · ca. 15 Min.)'
      : 'Prüfungsformat (Goethe-Zertifikat A2 · ca. 15 Min.)',
  dashboardCountLabel: (count: number, lang: AppLanguage) =>
    lang === 'en' ? `${count} ${count === 1 ? 'Set' : 'Sets'}` : `${count} ${count === 1 ? 'Satz' : 'Sätze'}`,
  officialSolutionsTitle: (lang: AppLanguage) =>
    lang === 'en' ? 'Official Solutions & Keys' : 'Offizielle Lösungen & Bewertung',
  modelAnswerLabel: (lang: AppLanguage) =>
    lang === 'en' ? 'Model Answer / Sample Dialogue' : 'Musterlösung / Musterdialog',
  englishTranslationLabel: (lang: AppLanguage) =>
    lang === 'en' ? 'English Translation' : 'Englische Übersetzung',
  navHome: (lang: AppLanguage) => (lang === 'en' ? 'Exams' : 'Prüfungen'),
  navSolutions: (lang: AppLanguage) => (lang === 'en' ? 'Solutions' : 'Lösungen'),
  navOsdSprechen: (_lang: AppLanguage) => 'A2 SPRECHEN (30)',
  navDownload: (lang: AppLanguage) => (lang === 'en' ? 'Download' : 'Export'),
  navSettings: (lang: AppLanguage) => (lang === 'en' ? 'Settings' : 'Einstellung'),
  downloadTitle: (lang: AppLanguage) =>
    lang === 'en' ? 'Export & Print Center' : 'Export- & Druckzentrum',
  downloadSubtitle: (lang: AppLanguage) =>
    lang === 'en' ? 'A4 PDF & Printable Sheets' : 'A4 PDF & Druckbögen',
  settingsTitle: (lang: AppLanguage) => (lang === 'en' ? 'Settings' : 'Einstellungen'),
  settingsSubtitle: (lang: AppLanguage) =>
    lang === 'en' ? 'Language, Theme, A4 & Agents' : 'Sprache, Design, A4 & Agenten',
  appLanguageSection: (lang: AppLanguage) =>
    lang === 'en' ? 'App Interface Language' : 'App-Sprache',
  appLanguageDesc: (lang: AppLanguage) =>
    lang === 'en'
      ? 'Switch interface controls between English and German.'
      : 'Steuerelemente zwischen Englisch und Deutsch umschalten.',
  themeSection: (lang: AppLanguage) =>
    lang === 'en' ? 'Appearance & Color Palette' : 'Erscheinungsbild & Farbschema',
  themeDesc: (lang: AppLanguage) =>
    lang === 'en'
      ? 'Choose Day/Dark mode and your preferred academic color scheme.'
      : 'Wählen Sie Tag-/Nachtmodus und Ihr akademisches Farbschema.',
  displayModeLabel: (lang: AppLanguage) =>
    lang === 'en' ? 'Display Mode' : 'Anzeigemodus',
  dayMode: (lang: AppLanguage) => (lang === 'en' ? 'Day' : 'Tag'),
  darkMode: (lang: AppLanguage) => (lang === 'en' ? 'Dark' : 'Dunkel'),
  systemMode: (lang: AppLanguage) => (lang === 'en' ? 'System' : 'System'),
  colorPaletteLabel: (lang: AppLanguage) =>
    lang === 'en' ? 'Academic Color Scheme' : 'Farbschema',
  activeThemeBadge: (lang: AppLanguage) => (lang === 'en' ? 'Active' : 'Aktiv'),
  fontSizeSection: (lang: AppLanguage) =>
    lang === 'en' ? 'Typography & Font Size' : 'Schriftgröße & Typografie',
  chooseFontSize: (lang: AppLanguage) =>
    lang === 'en' ? 'UI Font Scaling' : 'Schriftgrößen-Skalierung',
  fontStyleSection: (lang: AppLanguage) =>
    lang === 'en' ? 'Preferred Font Family' : 'Schriftart',
  a4Section: (lang: AppLanguage) =>
    lang === 'en' ? 'A4 Print & PDF Settings' : 'A4-Druck- & PDF-Einstellungen',
  a4Margins: (lang: AppLanguage) =>
    lang === 'en' ? 'Page Margin Width' : 'Seitenrand (mm)',
  strictTimerSwitch: (lang: AppLanguage) =>
    lang === 'en' ? 'Strict Exam Timer' : 'Strenger Prüfungs-Timer',
  strictTimerDesc: (lang: AppLanguage) =>
    lang === 'en'
      ? 'Count down official 15-minute speaking timer during simulation.'
      : 'Zählt die offizielle 15-Minuten-Prüfungszeit während der Simulation herunter.',
  replicatorTitle: (lang: AppLanguage) =>
    lang === 'en' ? 'Exam Format Replicator' : 'Prüfungsformat-Generator',
  replicatorSubtitle: (lang: AppLanguage) =>
    lang === 'en' ? 'Create A2 Sprechen Variations' : 'A2 Sprechen-Aufgaben generieren',
  replicatorBannerTitle: (lang: AppLanguage) =>
    lang === 'en' ? 'Replicate Goethe A2 Exam Structure' : 'Goethe A2 Struktur replizieren',
  replicatorBannerDesc: (lang: AppLanguage) =>
    lang === 'en'
      ? 'Paste any A2 Sprechen prompt or planning table and generate a complete new A2 speaking practice set.'
      : 'Fügen Sie eine A2-Sprechen-Aufgabe oder Planungstabelle ein und erstellen Sie einen neuen A2-Prüfungssatz.',
  quickTemplateLabel: (lang: AppLanguage) =>
    lang === 'en' ? 'Quick Sample Templates' : 'Schnellvorlagen',
  pasteExampleLabel: (lang: AppLanguage) =>
    lang === 'en' ? 'Paste Exam Task or Planning Prompt' : 'Prüfungsaufgabe oder Themenkarte einfügen',
  replicateBtn: (lang: AppLanguage) =>
    lang === 'en' ? 'Generate New A2 Exam Set' : 'Neuen A2-Prüfungssatz erstellen',
  replicatingProgress: (lang: AppLanguage) =>
    lang === 'en' ? 'Generating A2 Exam...' : 'A2-Prüfung wird erstellt...',
  replicatedExamTitle: (lang: AppLanguage) =>
    lang === 'en' ? 'Generated A2 Practice Set' : 'Generierter A2-Prüfungssatz',
  resultTitle: (lang: AppLanguage) =>
    lang === 'en' ? 'Speaking Evaluation Report' : 'Sprechen-Auswertung',
  passingMarkNote: (pct: number, lang: AppLanguage) =>
    lang === 'en'
      ? `${pct}% achieved (Passing threshold: 60%)`
      : `${pct}% erreicht (Bestehensgrenze: 60 %)`,
  criteriaBreakdownTitle: (lang: AppLanguage) =>
    lang === 'en' ? 'Assessment Criteria Breakdown' : 'Bewertungskriterien im Detail',
  errorAnalysisTitle: (lang: AppLanguage) =>
    lang === 'en' ? 'Language Corrections' : 'Sprachliche Korrekturen',
  ruleLabel: (lang: AppLanguage) => (lang === 'en' ? 'Tip / Rule:' : 'Regel / Hinweis:'),
  tipsTitle: (lang: AppLanguage) =>
    lang === 'en' ? 'Tips for A2 Speaking Exam' : 'Tipps für die A2-Prüfung',
  speakingReferenceTitle: (lang: AppLanguage) =>
    lang === 'en' ? 'Speaking Presentation & Card Topics' : 'Mündliche Themenkarten & Präsentation',
  speakingReferenceSubtitle: (lang: AppLanguage) =>
    lang === 'en' ? 'A2 Reference Outlines & Phrases' : 'A2 Gliederungen & Redemittel',
  vocabularyTitle: (lang: AppLanguage) =>
    lang === 'en' ? 'A2 Core Vocabulary' : 'A2 Kernwortschatz',
  vocabularySubtitle: (lang: AppLanguage) =>
    lang === 'en' ? 'Essential Words & Example Sentences' : 'Wichtige Wörter & Beispielsätze',
  cancel: (lang: AppLanguage) => (lang === 'en' ? 'Cancel' : 'Abbrechen'),
  close: (lang: AppLanguage) => (lang === 'en' ? 'Close' : 'Schließen'),
  confirmSubmitBtn: (lang: AppLanguage) =>
    lang === 'en' ? 'Submit & Evaluate' : 'Abgeben & Bewerten',
  submitExamBtn: (lang: AppLanguage) =>
    lang === 'en' ? 'Finish & Evaluate' : 'Abschließen & Bewerten',
  submitDialogTitle: (lang: AppLanguage) =>
    lang === 'en' ? 'Submit A2 Speaking Exam?' : 'A2-Sprechen-Prüfung abschließen?',
  submitDialogBody: (lang: AppLanguage) =>
    lang === 'en'
      ? 'Your speaking responses will be evaluated using Goethe-Zertifikat A2 assessment criteria.'
      : 'Ihre mündlichen Antworten werden anhand der Goethe-Zertifikat A2 Kriterien bewertet.',
  evaluatingMsg: (lang: AppLanguage) =>
    lang === 'en' ? 'Evaluating your A2 speaking performance...' : 'Ihre A2-Leistung wird bewertet...',
  officialModelAnswerLabel: (lang: AppLanguage) =>
    lang === 'en' ? 'Official Model Solution' : 'Offizielle Musterlösung',
  aiTutorEvaluateBtn: (lang: AppLanguage) =>
    lang === 'en' ? 'Evaluate This Part (AI)' : 'Diesen Teil bewerten (KI)',
  speakingTranscriptLabel: (lang: AppLanguage) =>
    lang === 'en' ? 'Your Spoken Transcript / Practice Notes' : 'Ihr gesprochener Text / Übungsnotizen',
  speakingTranscriptHint: (lang: AppLanguage) =>
    lang === 'en'
      ? 'Type what you would say in German or use the microphone to practice...'
      : 'Geben Sie Ihre deutsche Antwort ein oder nutzen Sie das Mikrofon zum Üben...',
  usefulPhrasesLabel: (lang: AppLanguage) =>
    lang === 'en' ? 'Useful Redemittel (Phrases)' : 'Nützliche Redemittel',
};
