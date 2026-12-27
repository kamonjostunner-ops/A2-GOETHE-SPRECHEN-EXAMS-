import { ExamSet } from '../types/exam';
import { buildGoetheA2ExamSet } from './goetheA2Builder';

export const OSD_A2_EXAM_SETS_PART2: ExamSet[] = [
  // =========================================================================
  // SATZ 11: Medien, Handy & Internet (Aufgabenblatt)
  // =========================================================================
  buildGoetheA2ExamSet({
    serialNumber: 'GOETHE-A2-SP-11',
    setTitleSuffix: 'Satz 11: Medien & Internet',
    theme: 'Smartphone, Internet, Fernsehen & Gemeinsame Terminplanung (Filmabend)',
    teil1: {
      cardsA: ['Handy?', 'Internet?', 'Nachrichten?', 'Computer?'],
      cardsB: ['Fernsehen?', 'E-Mail?', 'Musik-App?', 'soziale Medien?'],
      phrasesDe: [
        'Wie viele Stunden am Tag benutzen Sie Ihr Handy?',
        'Wofür brauchen Sie das Internet am häufigsten?',
        'Wie informieren Sie sich über aktuelle Nachrichten?',
        'Schauen Sie abends oft fern oder lieber Filme im Internet?',
        'Schreiben Sie lieber eine kurze E-Mail oder eine Sprachnachricht?',
      ],
      phrasesEn: [
        'How many hours a day do you use your phone?',
        'What do you use the internet for most often?',
        'How do you follow current news?',
        'Do you watch TV in the evening or stream films online?',
        'Do you prefer writing an email or sending a voice message?',
      ],
      dialogueDe: `• Handy? (Kandidat/in A):
Frage (A): Wofür nutzen Sie Ihr Handy am meisten?
Antwort (B): Ich nutze mein Handy für Nachrichten mit Freunden, den Fahrplan und eine Lern-App für Deutsch.

• Internet? (Kandidat/in A):
Frage (A): Wie lange sind Sie täglich im Internet?
Antwort (B): Für die Arbeit und Freizeit zusammen bin ich ungefähr drei Stunden am Tag online.

• Nachrichten? (Kandidat/in A):
Frage (A): Wo lesen oder hören Sie Nachrichten?
Antwort (B): Morgens beim Frühstück lese ich kurz die Nachrichten auf meinem Tablet.

• Computer? (Kandidat/in A):
Frage (A): Haben Sie zu Hause einen eigenen Laptop oder Computer?
Antwort (B): Ja, für Bewerbungen, E-Mails und Filme benutze ich meinen Laptop.

• Fernsehen? (Kandidat/in B):
Frage (B): Sehen Sie am Abend oft fern?
Antwort (A): Normalerweise nur am Wochenende, wenn ein guter Film oder ein Fußballspiel läuft.

• E-Mail? (Kandidat/in B):
Frage (B): Wie oft schreiben Sie E-Mails?
Antwort (A): Bei der Arbeit schreibe ich jeden Tag viele E-Mails, aber privat schreibe ich lieber Textnachrichten.

• Musik-App? (Kandidat/in B):
Frage (B): Hören Sie unterwegs Musik über eine App?
Antwort (A): Ja, im Bus höre ich immer Popmusik oder einen deutschen Podcast über Kopfhörer.

• soziale Medien? (Kandidat/in B):
Frage (B): Nutzen Sie soziale Medien?
Antwort (A): Ja, ich schaue mir ab und zu Fotos von Freunden an, poste aber selbst nur selten etwas.`,
      dialogueEn: `• phone? (Candidate A):
Question (A): What do you use your phone for most?
Answer (B): Messaging friends, transit timetables, and a German learning app.

• internet? (Candidate A):
Question (A): How long are you online daily?
Answer (B): Roughly three hours a day combined for work and leisure.

• news? (Candidate A):
Question (A): Where do you read or hear news?
Answer (B): Over breakfast on my tablet.

• computer? (Candidate A):
Question (A): Do you have a laptop or PC at home?
Answer (B): Yes, a laptop for applications, emails, and movies.

• television? (Candidate B):
Question (B): Do you watch TV often at night?
Answer (A): Usually only on weekends for a good movie or soccer match.

• email? (Candidate B):
Question (B): How often do you write emails?
Answer (A): Every day at work, whereas privately I prefer text messages.

• music app? (Candidate B):
Question (B): Do you listen to music on an app while commuting?
Answer (A): Yes, on the bus I listen to pop music or a German podcast.

• social media? (Candidate B):
Question (B): Do you use social media?
Answer (A): I check friends' photos occasionally, though I rarely post myself.`,
    },
    teil2: {
      questionA: 'Welche Rolle spielen Medien in Ihrem Alltag?',
      branchesA: ['Smartphone?', 'Fernsehen & Filme?', 'Zeitungen & Bücher?', 'Pause vom Bildschirm?'],
      questionB: 'Was machen Sie gern am Computer oder im Internet?',
      branchesB: ['lernen?', 'einkaufen?', 'mit Familie sprechen?', 'Unterhaltung?'],
      phrasesDe: [
        'Ohne Smartphone wäre mein Alltag heute schwer vorstellbar.',
        'Am Abend versuche ich, eine Stunde vor dem Schlafen kein Handy zu benutzen.',
        'Im Internet kaufe ich Zugtickets und schaue Lernvideos.',
        'Mit meiner Familie spreche ich jeden Sonntag per Videochat.',
        'Manchmal tut ein Tag ohne Computer richtig gut.',
      ],
      phrasesEn: [
        'Without a smartphone my daily routine would be hard to imagine.',
        'At night I try not to use my phone an hour before sleeping.',
        'Online I buy train tickets and watch learning videos.',
        'With my family I video chat every Sunday.',
        'Sometimes a day without a computer feels really good.',
      ],
      speechDe: `• Prüfungsteilnehmer/in A — Welche Rolle spielen Medien in Ihrem Alltag?:
Medien begleiten mich fast den ganzen Tag. Morgens schaue ich zuerst aufs Smartphone, um das Wetter und Nachrichten zu sehen.
Abends sehe ich gern einen deutschen Film oder eine Dokumentation mit Untertiteln, was mir auch beim Deutschlernen hilft.
Gedruckte Zeitungen lese ich selten, aber echte Bücher aus Papier mag ich noch sehr. Weil ich viel am Bildschirm sitze, mache ich am Sonntag bewusst eine lange Pause ohne Handy und gehe spazieren.

• Prüfungsteilnehmer/in B — Was machen Sie gern am Computer oder im Internet?:
Am Laptop mache ich viele nützliche Dinge: Ich übe Deutsch mit Online-Übungen, buche Fahrkarten und kaufe manchmal Bücher oder Geschenke ein.
Besonders wichtig ist mir das Internet für den Kontakt zu meiner Familie, die weit weg wohnt — wir machen oft Videoanrufe.
Zur Entspannung höre ich Musik oder schaue lustige Kochvideos an.`,
      speechEn: `• Candidate A — What role do media play in your daily life?:
Media accompany me all day: checking weather and news in the morning, watching German films with subtitles at night, and reading paper books. On Sundays I take a conscious screen break and go walking.

• Candidate B — What do you like doing on the computer or internet?:
I practice German online, book tickets, buy books, video-call my family abroad, and relax with music or cooking videos.`,
    },
    teil3: {
      situation:
        'Sie wollen am Freitag zusammen einen deutschen Film ansehen und vorher Snacks einkaufen. Wann haben Sie beide Zeit? Finden Sie einen Termin.',
      situationEn:
        'On Friday you want to watch a German movie together and buy snacks beforehand. When are both of you free? Find an appointment.',
      promptSummary:
        'Terminkalender Freitag, 3. November (09.00–20.00): Gemeinsame Zeit für den Filmabend finden.',
      labelA: 'Prüfungsteilnehmer/in A – Freitag, 3. November',
      slotsA: [
        { zeit: '09.00', termin: 'im Büro arbeiten' },
        { zeit: '10.00', termin: 'im Büro arbeiten' },
        { zeit: '11.00', termin: 'im Büro arbeiten' },
        { zeit: '12.00', termin: 'Mittagspause mit Kollegen' },
        { zeit: '13.00', termin: 'im Büro arbeiten' },
        { zeit: '14.00', termin: 'im Büro arbeiten' },
        { zeit: '15.00', termin: 'Arzttermin' },
        { zeit: '16.00', termin: 'Wohnung aufräumen' },
        { zeit: '17.00', termin: 'Deutsch-Hausaufgaben' },
        { zeit: '18.00', termin: '' },
        { zeit: '19.00', termin: '' },
        { zeit: '20.00', termin: '' },
      ],
      labelB: 'Prüfungsteilnehmer/in B – Freitag, 3. November',
      slotsB: [
        { zeit: '09.00', termin: 'Deutschkurs' },
        { zeit: '10.00', termin: 'Deutschkurs' },
        { zeit: '11.00', termin: 'Deutschkurs' },
        { zeit: '12.00', termin: '' },
        { zeit: '13.00', termin: 'Einkauf in der Stadt' },
        { zeit: '14.00', termin: 'Bibliothek' },
        { zeit: '15.00', termin: 'Bibliothek' },
        { zeit: '16.00', termin: 'Fitnessstudio' },
        { zeit: '17.00', termin: 'Fitnessstudio' },
        { zeit: '18.00', termin: '' },
        { zeit: '19.00', termin: '' },
        { zeit: '20.00', termin: '' },
      ],
      bulletPointsSummary: [
        'Gemeinsam frei: ab 18.00 Uhr (18.00–20.00 Uhr frei)',
        'A besetzt: 09–14 Büro, 15 Arzt, 16–17 Haushalt & Hausaufgaben',
        'B besetzt: 09–11 Kurs, 13 Einkaufen, 14–15 Bibliothek, 16–17 Fitnessstudio',
      ],
      phrasesDe: [
        'Wann passt es dir am Freitag für unseren Filmabend?',
        'Bis 15.00 Uhr arbeite ich im Büro und danach habe ich einen Arzttermin.',
        'Nachmittags gehe ich von 16.00 bis 18.00 Uhr noch ins Fitnessstudio.',
        'Ab 18.00 Uhr habe ich den ganzen Abend frei!',
        'Super! Treffen wir uns um 18.15 Uhr beim Supermarkt und starten um 19.00 Uhr den Film!',
      ],
      phrasesEn: [
        'When works for you on Friday for our movie night?',
        'Until 3:00 PM I work at the office and after that I have a doctor appointment.',
        'In the afternoon I still go to the gym from 4:00 to 6:00 PM.',
        'From 6:00 PM onward I have the whole evening free!',
        'Great! Let us meet at 6:15 PM at the supermarket and start the movie at 7:00 PM!',
      ],
      dialogueDe: `A: Hallo! Wir wollen am Freitag zusammen einen deutschen Film ansehen. Wann bist du fertig?
B: Vormittags habe ich Deutschkurs und von 14.00 bis 16.00 Uhr lerne ich in der Bibliothek. Danach gehe ich bis 18.00 Uhr ins Fitnessstudio. Wie sieht es bei dir aus?
A: Ich arbeite bis 15.00 Uhr im Büro, dann gehe ich zum Arzt und mache bis 18.00 Uhr meine Wohnung sauber und Deutsch-Hausaufgaben.
B: Perfekt! Ab 18.00 Uhr haben wir also beide frei!
A: Genau! Dann treffen wir uns um 18.15 Uhr vor dem Supermarkt, kaufen Popcorn und Getränke und starten um 19.00 Uhr den Film bei mir!`,
      dialogueEn: `A: Hello! We want to watch a German movie together on Friday. When are you finished?
B: In the morning I have German class and from 14:00 to 16:00 I study at the library, then hit the gym until 18:00. How does your day look?
A: I work at the office until 15:00, then go to the doctor and clean up and do German homework until 18:00.
B: Perfect! So from 18:00 onward we are both free!
A: Exactly! Let us meet at 18:15 outside the supermarket, buy popcorn and drinks, and start the movie at 19:00 at my place!`,
    },
  }),

  // =========================================================================
  // SATZ 12: Wohnen, Umzug & Nachbarschaft (Aufgabenblatt)
  // =========================================================================
  buildGoetheA2ExamSet({
    serialNumber: 'GOETHE-A2-SP-12',
    setTitleSuffix: 'Satz 12: Umzug & Nachbarschaft',
    theme: 'Wohnsituation, Nachbarn & Gemeinsame Terminplanung (Beim Umzug helfen)',
    teil1: {
      cardsA: ['Wohnort?', 'Zimmer?', 'Nachbarn?', 'Balkon?'],
      cardsB: ['Miete?', 'Umzug?', 'Küche?', 'Hausordnung?'],
      phrasesDe: [
        'In welchem Stadtteil wohnen Sie?',
        'Wie viele Zimmer hat Ihre Wohnung?',
        'Haben Sie guten Kontakt zu Ihren Nachbarn?',
        'Wie oft sind Sie schon umgezogen?',
        'Was gefällt Ihnen an Ihrer Küche besonders?',
      ],
      phrasesEn: [
        'Which neighborhood do you live in?',
        'How many rooms does your apartment have?',
        'Do you have good contact with your neighbors?',
        'How many times have you moved house?',
        'What do you especially like about your kitchen?',
      ],
      dialogueDe: `• Wohnort? (Kandidat/in A):
Frage (A): Wo wohnen Sie genau und gefällt Ihnen die Gegend?
Antwort (B): Ich wohne im Westen der Stadt. Es ist ruhig, grün und es gibt viele kleine Läden.

• Zimmer? (Kandidat/in A):
Frage (A): Wie viele Zimmer hat Ihre Wohnung?
Antwort (B): Sie hat drei Zimmer, eine Küche und ein Bad — genau richtig für uns zwei.

• Nachbarn? (Kandidat/in A):
Frage (A): Kennen Sie Ihre Nachbarn im Haus?
Antwort (B): Ja, besonders die Familie nebenan ist sehr nett; wir nehmen manchmal Pakete füreinander an.

• Balkon? (Kandidat/in A):
Frage (A): Hat Ihre Wohnung einen Balkon oder einen Garten?
Antwort (B): Ja, ich habe einen kleinen Balkon mit vielen Blumen und zwei Stühlen.

• Miete? (Kandidat/in B):
Frage (B): Finden Sie die Mieten in Ihrer Stadt teuer?
Antwort (A): Leider sind die Mieten in den letzten Jahren ziemlich hoch geworden, besonders im Zentrum.

• Umzug? (Kandidat/in B):
Frage (B): Wann war Ihr letzter Umzug?
Antwort (A): Ich bin vor anderthalb Jahren umgezogen, und meine Freunde haben mir geholfen.

• Küche? (Kandidat/in B):
Frage (B): Ist Ihre Küche groß genug zum Kochen und Essen?
Antwort (A): Sie ist zwar schmal, aber hell und modern, mit einem großen Kühlschrank.

• Hausordnung? (Kandidat/in B):
Frage (B): Gibt es bei Ihnen im Haus eine Hausordnung?
Antwort (A): Ja, ab zweiundzwanzig Uhr muss es leise sein, und jeder putzt abwechselnd die Treppe.`,
      dialogueEn: `• location? (Candidate A):
Question (A): Where do you live and do you like the area?
Answer (B): In the west of town—quiet, green, with many small shops.

• rooms? (Candidate A):
Question (A): How many rooms does your apartment have?
Answer (B): Three rooms, kitchen, and bath—just right for the two of us.

• neighbors? (Candidate A):
Question (A): Do you know your neighbors?
Answer (B): Yes, especially next door; we sign for each other's parcels.

• balcony? (Candidate A):
Question (A): Does your place have a balcony or garden?
Answer (B): A small balcony with flowers and two chairs.

• rent? (Candidate B):
Question (B): Do you find rents expensive in your city?
Answer (A): Yes, rents have gone up quite a bit, especially downtown.

• moving? (Candidate B):
Question (B): When did you last move?
Answer (A): Eighteen months ago, with help from friends.

• kitchen? (Candidate B):
Question (B): Is your kitchen big enough for cooking and eating?
Answer (A): Narrow, yet bright and modern with a large fridge.

• house rules? (Candidate B):
Question (B): Are there house rules in your building?
Answer (A): Yes, quiet hours start at 10 p.m. and neighbors take turns cleaning the stairs.`,
    },
    teil2: {
      questionA: 'Wie stellen Sie sich Ihre Traumwohnung vor?',
      branchesA: ['Lage (Stadt/Land)?', 'Größe & Räume?', 'Balkon/Garten?', 'Möbel & Licht?'],
      questionB: 'Wie ist das Zusammenleben mit Ihren Nachbarn?',
      branchesB: ['Begrüßung & Gespräche?', 'gegenseitige Hilfe?', 'Lärm/Ruhe?', 'gemeinsame Feste?'],
      phrasesDe: [
        'Meine Traumwohnung liegt in einer ruhigen Straße, aber nah an der U-Bahn.',
        'Helle Fenster und ein großer Balkon sind mir besonders wichtig.',
        'Mit meinen Nachbarn verstehe ich mich sehr freundlich.',
        'Wenn jemand im Urlaub ist, gießt der Nachbar die Blumen.',
        'Im Sommer machen wir manchmal ein kleines Hoffest.',
      ],
      phrasesEn: [
        'My dream apartment is on a quiet street yet close to the subway.',
        'Bright windows and a large balcony matter a lot to me.',
        'I get along very kindly with my neighbors.',
        'When someone is on vacation, a neighbor waters the plants.',
        'In summer we sometimes hold a small courtyard party.',
      ],
      speechDe: `• Prüfungsteilnehmer/in A — Wie stellen Sie sich Ihre Traumwohnung vor?:
Meine Traumwohnung soll ruhig liegen, aber trotzdem gute Busverbindungen ins Zentrum haben. Am besten hätte sie drei helle Zimmer, eine große Wohnküche und einen sonnigen Balkon für meine Pflanzen.
Ich mag moderne Holzmöbel, viele Bücherregale und große Fenster mit viel Tageslicht. So fühlt man sich jeden Tag richtig wohl.

• Prüfungsteilnehmer/in B — Wie ist das Zusammenleben mit Ihren Nachbarn?:
In unserem Haus wohnen junge Studenten, Familien und ältere Menschen zusammen. Wenn wir uns im Treppenhaus treffen, grüßen wir freundlich und sprechen kurz miteinander.
Wir helfen uns oft: Meine Nachbarin nimmt meine Pakete an, und ich trage manchmal ihre schweren Einkäufe hoch.
Abends ab zehn Uhr achten alle auf Ruhe, und einmal im Sommer grillen wir zusammen im Hof.`,
      speechEn: `• Candidate A — What is your dream apartment like?:
Quiet street yet close to transit, three bright rooms, a large eat-in kitchen, sunny balcony for plants, wooden furniture, and lots of natural light.

• Candidate B — What is living with your neighbors like?:
Students, families, and seniors share our building. We greet warmly, take in parcels, carry heavy groceries, respect quiet hours after 10 p.m., and grill together in summer.`,
    },
    teil3: {
      situation:
        'Ein Freund zieht am Wochenende in eine neue Wohnung um und hat Sie beide um Hilfe beim Karton-Packen und Möbel-Tragen gebeten. Wann haben Sie beide Zeit? Finden Sie einen Termin.',
      situationEn:
        'A friend is moving into a new apartment this weekend and asked both of you for help packing boxes and carrying furniture. When are both of you free? Find an appointment.',
      promptSummary:
        'Wochenend-Terminkalender (Samstag & Sonntag): Gemeinsame Zeit zum Umzugshelfen finden.',
      labelA: 'Prüfungsteilnehmer/in A',
      firstDayLabelA: 'Samstag',
      slotsA: [
        { zeit: '09:00-12:00', termin: 'Einkaufen auf dem Markt' },
        { zeit: '12:00-14:00', termin: 'Mittagessen mit Familie' },
        { zeit: '14:00-16:00', termin: '' },
        { zeit: '16:00-18:00', termin: 'Zahnarzt-Kontrolle' },
        { zeit: '18:00-20:00', termin: 'Geburtstag von Onkel' },
      ],
      secondDayLabelA: 'Sonntag',
      secondSlotsA: [
        { zeit: '09:00-12:00', termin: 'ausschlafen' },
        { zeit: '12:00-14:00', termin: '' },
        { zeit: '14:00-16:00', termin: 'Oma besuchen' },
        { zeit: '16:00-18:00', termin: 'Fahrrad reparieren' },
        { zeit: '18:00-20:00', termin: '' },
      ],
      labelB: 'Prüfungsteilnehmer/in B',
      firstDayLabelB: 'Samstag',
      slotsB: [
        { zeit: '09:00-12:00', termin: '' },
        { zeit: '12:00-14:00', termin: 'Sport machen' },
        { zeit: '14:00-16:00', termin: '' },
        { zeit: '16:00-18:00', termin: 'Wohnung putzen' },
        { zeit: '18:00-20:00', termin: '' },
      ],
      secondDayLabelB: 'Sonntag',
      secondSlotsB: [
        { zeit: '09:00-12:00', termin: '' },
        { zeit: '12:00-14:00', termin: 'Mittagessen bei Eltern' },
        { zeit: '14:00-16:00', termin: '' },
        { zeit: '16:00-18:00', termin: '' },
        { zeit: '18:00-20:00', termin: 'Deutsch-Hausaufgaben' },
      ],
      bulletPointsSummary: [
        'Samstag frei gemeinsam: 14:00–16:00 Uhr',
        'Sonntag: Keine gemeinsame freie Zeit',
        'Ideal: Samstag 14:00–16:00 Uhr beim Umzug helfen',
      ],
      phrasesDe: [
        'Wann können wir unserem Freund am Wochenende beim Umzug helfen?',
        'Samstagvormittag kaufe ich auf dem Markt ein und esse mit meiner Familie.',
        'Am Sonntag sind unsere freien Stunden leider völlig unterschiedlich.',
        'Wie wäre es am Samstag von 14:00 bis 16:00 Uhr?',
        'Perfekt! Wir kommen am Samstag um 14:00 Uhr mit Arbeitshandschuhen vorbei.',
      ],
      phrasesEn: [
        'When can we help our friend move this weekend?',
        'Saturday morning I shop at the market and eat with my family.',
        'On Sunday our free hours are unfortunately completely different.',
        'How about Saturday from 2:00 to 4:00 PM?',
        'Perfect! We will come over Saturday at 2:00 PM with work gloves.',
      ],
      dialogueDe: `A: Hallo! Unser Freund zieht am Wochenende um und braucht unsere Hilfe. Hast du am Samstag um 9:00 Uhr Zeit?
B: Am Samstagvormittag bis 12:00 Uhr wäre ich frei, aber um 12:00 Uhr mache ich Sport. Kannst du vormittags?
A: Nein, ich kaufe auf dem Markt ein und esse bis 14:00 Uhr mit meiner Familie. Und am Sonntag um 12:00 Uhr isst du bei deinen Eltern, oder?
B: Richtig! Wie sieht es am Samstag von 14:00 bis 16:00 Uhr bei dir aus?
A: Von 14:00 bis 16:00 Uhr bin ich komplett frei! Erst um 16:00 Uhr muss ich zur Kontrolle und danach zum Geburtstag.
B: Super! Ich putze ab 16:00 Uhr meine Wohnung, also passt 14:00 bis 16:00 Uhr perfekt! Ich sage unserem Freund Bescheid!`,
      dialogueEn: `A: Hello! Our friend is moving this weekend and needs our help. Are you free Saturday at 9:00?
B: Saturday morning until 12:00 I am free, yet at 12:00 I do sports. Can you do morning?
A: No, I shop at the market and eat with my family until 14:00. And on Sunday at 12:00 you eat at your parents’, right?
B: Right! How does Saturday from 14:00 to 16:00 look for you?
A: From 14:00 to 16:00 I am completely free! Only at 16:00 do I have a checkup and then a birthday.
B: Great! I clean my apartment from 16:00, so 14:00 to 16:00 fits perfectly! I will let our friend know!`,
    },
  }),

  // =========================================================================
  // SATZ 13: Sport, Bewegung & Verein (Terminkalender)
  // =========================================================================
  buildGoetheA2ExamSet({
    serialNumber: 'GOETHE-A2-SP-13',
    setTitleSuffix: 'Satz 13: Sport & Verein',
    theme: 'Sportarten, Fitnessstudio, Schwimmbad & Gemeinsam Sport machen',
    teil1: {
      cardsA: ['Lieblingssport?', 'Schwimmbad?', 'Fitnessstudio?', 'Mannschaft?'],
      cardsB: ['Fahrrad fahren?', 'Fußball?', 'Wandern?', 'Sportkleidung?'],
      phrasesDe: [
        'Welcher Sport macht Ihnen am meisten Spaß?',
        'Gehen Sie gern ins Schwimmbad oder ins Fitnessstudio?',
        'Mögen Sie lieber Einzelsport oder Mannschaftssport?',
        'Wann waren Sie zuletzt in den Bergen wandern?',
        'Sehen Sie im Fernsehen gern Sportwettkämpfe?',
      ],
      phrasesEn: [
        'Which sport do you enjoy most?',
        'Do you like going to the swimming pool or the gym?',
        'Do you prefer individual or team sports?',
        'When did you last go hiking in the mountains?',
        'Do you enjoy watching sports competitions on TV?',
      ],
      dialogueDe: `• Lieblingssport? (Kandidat/in A):
Frage (A): Welchen Sport machen Sie am liebsten?
Antwort (B): Ich spiele sehr gern Tischtennis und gehe im Sommer oft schwimmen.

• Schwimmbad? (Kandidat/in A):
Frage (A): Wie oft gehen Sie ins Schwimmbad?
Antwort (B): Im Winter gehe ich fast jeden Donnerstagabend ins Hallenbad.

• Fitnessstudio? (Kandidat/in A):
Frage (A): Waren Sie schon einmal im Fitnessstudio?
Antwort (B): Ja, ich trainiere dort zweimal die Woche an den Geräten für meinen Rücken.

• Mannschaft? (Kandidat/in A):
Frage (A): Spielen Sie lieber allein oder in einer Mannschaft?
Antwort (B): In einer Mannschaft macht es mehr Spaß, weil man zusammen gewinnt und Freunde trifft.

• Fahrrad fahren? (Kandidat/in B):
Frage (B): Fahren Sie oft längere Strecken mit dem Fahrrad?
Antwort (A): Am Wochenende fahre ich manchmal zwanzig Kilometer am Fluss entlang.

• Fußball? (Kandidat/in B):
Frage (B): Spielen Sie gern Fußball oder schauen Sie lieber zu?
Antwort (A): Ich schaue im Fernsehen große Spiele mit Freunden an, spiele aber selbst lieber Volleyball.

• Wandern? (Kandidat/in B):
Frage (B): Gehen Sie im Urlaub gern wandern?
Antwort (A): Ja, sehr gern! Mit guten Wanderschuhen und einem Rucksack ist es in den Bergen herrlich.

• Sportkleidung? (Kandidat/in B):
Frage (B): Was brauchen Sie für Ihren Sport?
Antwort (A): Bequeme Laufschuhe, eine Sporthose und immer eine große Flasche Wasser.`,
      dialogueEn: `• favorite sport? (Candidate A):
Question (A): What sport do you enjoy most?
Answer (B): Table tennis and swimming in summer.

• swimming pool? (Candidate A):
Question (A): How often do you go to the pool?
Answer (B): Almost every Thursday evening in winter.

• gym? (Candidate A):
Question (A): Have you ever been to a gym?
Answer (B): Yes, twice a week for back training.

• team? (Candidate A):
Question (A): Do you prefer solo or team sports?
Answer (B): Team sports are more fun with friends.

• cycling? (Candidate B):
Question (B): Do you ride longer distances by bike?
Answer (A): On weekends sometimes 20 kilometers along the river.

• soccer? (Candidate B):
Question (B): Do you play soccer or prefer watching?
Answer (A): I watch big matches with friends, yet play volleyball myself.

• hiking? (Candidate B):
Question (B): Do you enjoy hiking on vacation?
Answer (A): Yes, with sturdy boots in the mountains!

• sportswear? (Candidate B):
Question (B): What gear do you need?
Answer (A): Running shoes, shorts, and a big bottle of water.`,
    },
    teil2: {
      questionA: 'Welche Rolle spielt Sport in Ihrem Leben?',
      branchesA: ['welche Sportarten?', 'wann und wie oft?', 'allein oder im Verein?', 'warum Sport?'],
      questionB: 'Was machen Sie gern im Sommer draußen?',
      branchesB: ['Schwimmen?', 'Radtouren?', 'Ballspiele?', 'Picknick danach?'],
      phrasesDe: [
        'Sport hilft mir, nach einem langen Tag den Kopf frei zu bekommen.',
        'Ich bin Mitglied in einem kleinen Sportverein in meiner Nähe.',
        'Im Sommer trainiere ich lieber draußen im Park als im Studio.',
        'Nach dem Schwimmen liegen wir gern auf der Wiese und lesen.',
        'Regelmäßige Bewegung hält mich gesund und macht gute Laune.',
      ],
      phrasesEn: [
        'Sports help me clear my head after a long day.',
        'I am a member of a small sports club nearby.',
        'In summer I prefer training outside in the park over the gym.',
        'After swimming we like lying on the lawn and reading.',
        'Regular exercise keeps me healthy and in a good mood.',
      ],
      speechDe: `• Prüfungsteilnehmer/in A — Welche Rolle spielt Sport in Ihrem Leben?:
Sport ist für mich ein wichtiger Ausgleich zur Arbeit im Büro. Zweimal pro Woche gehe ich abends ins Fitnessstudio oder jogge im Park, und am Samstag spiele ich oft Badminton im Verein.
Durch den Sport schlafe ich besser, habe weniger Rückenschmerzen und fühle mich viel fitter. Im Verein habe ich außerdem viele nette Menschen kennengelernt.

• Prüfungsteilnehmer/in B — Was machen Sie gern im Sommer draußen?:
Im Sommer bin ich fast jeden Tag draußen aktiv. Wenn es sehr warm ist, fahre ich mit dem Fahrrad zum Freibad oder an den Badesee und schwimme dort eine Stunde.
Am Wochenende treffen wir uns manchmal auf dem Sportplatz für Volleyball oder Tischtennis. Danach setzen wir uns mit kühlen Getränken und Obst auf eine Decke und genießen die Sonne bis zum Abend.`,
      speechEn: `• Candidate A — What role does sports play in your life?:
Sports balance my office job: twice a week gym or jogging, plus club badminton on Saturdays. I sleep better, have less back pain, and made nice friends.

• Candidate B — What do you like doing outdoors in summer?:
Cycling to the outdoor pool or lake for a swim, playing weekend volleyball or table tennis, and relaxing afterward on a blanket with fruit and cold drinks.`,
    },
    teil3: {
      situation:
        'Sie wollen am Donnerstag zusammen schwimmen oder Badminton spielen gehen. Wann haben Sie beide Zeit?',
      situationEn:
        'On Thursday you want to go swimming or play badminton together. When are both of you free?',
      promptSummary: 'Donnerstag, 9. November (09:00-21:00) · Sporttermin vereinbaren.',
      labelA: 'Prüfungsteilnehmer/in A – Donnerstag, 9. November',
      labelB: 'Prüfungsteilnehmer/in B – Donnerstag, 9. November',
      slotsA: [
        { zeit: '09:00-12:00', termin: 'Deutschkurs' },
        { zeit: '12:00-14:00', termin: 'Mittagessen mit Freundin' },
        { zeit: '14:00-17:00', termin: 'im Büro arbeiten' },
        { zeit: '17:00-19:00', termin: '' },
        { zeit: '19:00-21:00', termin: 'Kino mit Bruder' },
      ],
      slotsB: [
        { zeit: '09:00-12:00', termin: '' },
        { zeit: '12:00-14:00', termin: 'Arzttermin' },
        { zeit: '14:00-17:00', termin: 'einkaufen und putzen' },
        { zeit: '17:00-19:00', termin: '' },
        { zeit: '19:00-21:00', termin: 'online Seminar' },
      ],
      bulletPointsSummary: [
        '09:00-12:00 (A: Deutschkurs | B: frei)',
        '12:00-14:00 (A: Mittagessen | B: Arzttermin)',
        '14:00-17:00 (A: Büro | B: einkaufen & putzen)',
        '17:00-19:00 (A: frei | B: frei)',
        '19:00-21:00 (A: Kino | B: Seminar)',
      ],
      phrasesDe: [
        'Wann hast du am Donnerstag Lust auf Sport?',
        'Vormittags habe ich leider Deutschkurs bis 12:00 Uhr.',
        'Bis 17:00 Uhr arbeite ich noch.',
        'Von 17:00 bis 19:00 Uhr habe ich frei. Wollen wir ins Hallenbad gehen?',
        'Ja gern! Treffen wir uns um 17:15 Uhr an der Kasse.',
      ],
      phrasesEn: [
        'When do you feel like doing sports on Thursday?',
        'In the morning I have German class until 12:00.',
        'Until 5:00 p.m. I am still working.',
        'From 5:00 to 7:00 p.m. I am free. Shall we go to the indoor pool?',
        'Yes! Let us meet at 5:15 p.m. at the ticket counter.',
      ],
      dialogueDe: `A: Hallo! Wollen wir am Donnerstag zusammen Sport machen? Wie sieht es bei dir mittags aus?
B: Um 12:00 Uhr bin ich beim Arzt und nachmittags bis 17:00 Uhr muss ich einkaufen und die Wohnung putzen. Wann kannst du?
A: Ich habe vormittags Deutschkurs und arbeite bis 17:00 Uhr. Aber von 17:00 bis 19:00 Uhr habe ich Zeit!
B: Ich auch! Um 19:00 Uhr beginnt mein Online-Seminar, und du gehst ins Kino, nicht wahr?
A: Genau. Dann gehen wir um 17:15 Uhr ins Hallenbad! Ich packe Badesachen und Handtuch ein.`,
      dialogueEn: `A: Hello! Shall we do sports together on Thursday? How is midday for you?
B: At 12:00 I am at the doctor and until 17:00 I have shopping and cleaning. When are you free?
A: German class in the morning and work until 17:00, yet from 17:00 to 19:00 I am free!
B: Me too! At 19:00 my online seminar starts, and you go to the cinema, right?
A: Exactly. So let us hit the indoor pool at 17:15!`,
    },
  }),

  // =========================================================================
  // SATZ 14: Wetter, Jahreszeiten & Natur (Aufgabenblatt)
  // =========================================================================
  buildGoetheA2ExamSet({
    serialNumber: 'GOETHE-A2-SP-14',
    setTitleSuffix: 'Satz 14: Wetter & Jahreszeiten',
    theme: 'Jahreszeiten, Lieblingswetter & Gemeinsame Terminplanung (Spaziergang & Tee)',
    teil1: {
      cardsA: ['Lieblingsjahreszeit?', 'Regen?', 'Schnee?', 'Sonne?'],
      cardsB: ['Winterkleidung?', 'Sommerhitze?', 'Herbst?', 'Natur?'],
      phrasesDe: [
        'Welche Jahreszeit mögen Sie am liebsten und warum?',
        'Was machen Sie an einem regnerischen Sonntag?',
        'Gibt es in Ihrem Heimatland im Winter Schnee?',
        'Wie schützen Sie sich im Sommer vor zu viel Hitze?',
        'Gehen Sie im Herbst gern im Wald spazieren?',
      ],
      phrasesEn: [
        'Which season do you like most and why?',
        'What do you do on a rainy Sunday?',
        'Is there snow in winter in your home country?',
        'How do you protect yourself from too much heat in summer?',
        'Do you like walking in the forest in autumn?',
      ],
      dialogueDe: `• Lieblingsjahreszeit? (Kandidat/in A):
Frage (A): Welche Jahreszeit gefällt Ihnen am besten?
Antwort (B): Ich liebe den Frühling, weil die Tage länger werden, alles grün ist und die Temperaturen angenehm warm sind.

• Regen? (Kandidat/in A):
Frage (A): Was tun Sie, wenn es das ganze Wochenende regnet?
Antwort (B): Bei Regen bleibe ich gemütlich zu Hause, trinke Tee, lese ein Buch oder gehe ins Museum.

• Schnee? (Kandidat/in A):
Frage (A): Mögen Sie Schnee im Winter?
Antwort (B): Ja, wenn am Wochenende frischer Schnee liegt, sieht alles hell aus und ich gehe gern spazieren.

• Sonne? (Kandidat/in A):
Frage (A): Wie verbringen Sie sonnige Tage am liebsten?
Antwort (B): Bei Sonne sitze ich sofort auf dem Balkon oder gehe in den Park und esse ein Eis.

• Winterkleidung? (Kandidat/in B):
Frage (B): Was ziehen Sie an kalten Wintertagen an?
Antwort (A): Ich trage einen dicken Wintermantel, Schal, Mütze und warme Handschuhe.

• Sommerhitze? (Kandidat/in B):
Frage (B): Was machen Sie, wenn es im Juli über dreißig Grad ist?
Antwort (A): Dann trinke ich viel kaltes Wasser, trage eine Sonnenbrille und gehe erst abends nach draußen.

• Herbst? (Kandidat/in B):
Frage (B): Was mögen Sie am Herbst besonders?
Antwort (A): Die bunten gelben und roten Blätter an den Bäumen und heiße Suppen am Abend.

• Natur? (Kandidat/in B):
Frage (B): Verbringen Sie viel Zeit in der Natur?
Antwort (A): Ja, am Wochenende fahre ich oft raus aus der Stadt in den Wald oder an den Fluss.`,
      dialogueEn: `• favorite season? (Candidate A):
Question (A): Which season do you like best?
Answer (B): Spring, because days grow longer and temperatures are mild.

• rain? (Candidate A):
Question (A): What do you do when it rains all weekend?
Answer (B): Stay cozy at home with tea and a book, or visit a museum.

• snow? (Candidate A):
Question (A): Do you like snow in winter?
Answer (B): Yes, fresh weekend snow looks bright for a nice walk.

• sun? (Candidate A):
Question (A): How do you spend sunny days?
Answer (B): Sitting on the balcony or eating ice cream in the park.

• winter clothes? (Candidate B):
Question (B): What do you wear on cold winter days?
Answer (A): A thick winter coat, scarf, beanie, and warm gloves.

• summer heat? (Candidate B):
Question (B): What do you do when it is over thirty degrees?
Answer (A): Drink cold water, wear sunglasses, and go out in the evening.

• autumn? (Candidate B):
Question (B): What do you like about autumn?
Answer (A): Colorful leaves on the trees and warm soups in the evening.

• nature? (Candidate B):
Question (B): Do you spend much time in nature?
Answer (A): Yes, on weekends I often head to the woods or river.`,
    },
    teil2: {
      questionA: 'Wie ist das Wetter in Ihrem Heimatland?',
      branchesA: ['Sommer?', 'Winter?', 'Regenzeit/Wind?', 'Lieblingsmonate?'],
      questionB: 'Was machen Sie in den verschiedenen Jahreszeiten?',
      branchesB: ['im Frühling?', 'im Sommer?', 'im Herbst?', 'im Winter?'],
      phrasesDe: [
        'In meiner Heimat sind die Sommer sehr warm und sonnig.',
        'Im Winter wird es selten kälter als fünf Grad.',
        'Jede Jahreszeit hat schöne Seiten und passende Hobbys.',
        'Im Frühling fange ich wieder mit dem Fahrradfahren an.',
        'Im Winter gehe ich gern auf den Weihnachtsmarkt und trinke Punsch.',
      ],
      phrasesEn: [
        'In my homeland summers are very warm and sunny.',
        'In winter it rarely gets colder than five degrees.',
        'Every season has nice sides and matching hobbies.',
        'In spring I start riding my bicycle again.',
        'In winter I like visiting the Christmas market for hot punch.',
      ],
      speechDe: `• Prüfungsteilnehmer/in A — Wie ist das Wetter in Ihrem Heimatland?:
In meinem Heimatland ist das Klima ziemlich mild, aber die Jahreszeiten sind deutlich zu merken. Von Juni bis August ist der Sommer oft heiß bis zu dreiunddreißig Grad, und es regnet nur selten.
Im Winter von Dezember bis Februar bleibt es meistens um null bis fünf Grad, manchmal schneit es in den Bergen. Im Frühling und Herbst regnet und weht es häufiger. Meine Lieblingsmonate sind Mai und September, weil man dann wunderbar draußen sitzen kann.

• Prüfungsteilnehmer/in B — Was machen Sie in den verschiedenen Jahreszeiten?:
Meine Freizeit ändert sich mit jeder Jahreszeit. Im Frühling pflanze ich Blumen auf dem Balkon und fahre viel Fahrrad.
Im Sommer gehe ich oft an den See schwimmen und grille abends mit Freunden im Park.
Im Herbst sammele ich gern Kastanien bei Spaziergängen im Wald und koche leckere Kürbissuppe.
Im Winter treffe ich meine Freunde im warmen Café, lese viel und besuche im Dezember den Weihnachtsmarkt.`,
      speechEn: `• Candidate A — What is the weather like in your home country?:
Mild overall with clear seasons: hot summers up to 33°C, chilly winters with mountain snow, rainy spring and autumn, and my favorite months May and September.

• Candidate B — What do you do in the different seasons?:
Planting flowers and cycling in spring, swimming and grilling in summer, forest walks and pumpkin soup in autumn, and cozy cafés and winter markets in winter.`,
    },
    teil3: {
      situation:
        'Am Sonntag soll die Sonne scheinen. Sie möchten zusammen einen Herbstspaziergang im Stadtpark machen und danach warmen Tee im Café trinken. Wann haben Sie beide Zeit? Finden Sie einen Termin.',
      situationEn:
        'Sunday is forecast to be sunny. You want to take an autumn walk together in the city park and drink warm tea at a café afterwards. When are both of you free? Find an appointment.',
      promptSummary:
        'Terminkalender Sonntag, 12. November (09.00–20.00): Gemeinsame Zeit für Spaziergang & Café finden.',
      labelA: 'Prüfungsteilnehmer/in A – Sonntag, 12. November',
      slotsA: [
        { zeit: '09.00', termin: '' },
        { zeit: '10.00', termin: 'Frühstück zu Hause' },
        { zeit: '11.00', termin: 'Frühstück zu Hause' },
        { zeit: '12.00', termin: 'Kuchen backen' },
        { zeit: '13.00', termin: 'Mittagessen mit Familie' },
        { zeit: '14.00', termin: '' },
        { zeit: '15.00', termin: '' },
        { zeit: '16.00', termin: 'Gitarre üben' },
        { zeit: '17.00', termin: 'Woche planen' },
        { zeit: '18.00', termin: 'Abendessen zu Hause' },
        { zeit: '19.00', termin: 'Abendessen zu Hause' },
        { zeit: '20.00', termin: '' },
      ],
      labelB: 'Prüfungsteilnehmer/in B – Sonntag, 12. November',
      slotsB: [
        { zeit: '09.00', termin: 'ausschlafen' },
        { zeit: '10.00', termin: 'ausschlafen' },
        { zeit: '11.00', termin: 'Großeltern anrufen' },
        { zeit: '12.00', termin: 'Mittagessen kochen' },
        { zeit: '13.00', termin: 'Mittagessen kochen' },
        { zeit: '14.00', termin: '' },
        { zeit: '15.00', termin: '' },
        { zeit: '16.00', termin: '' },
        { zeit: '17.00', termin: 'Deutsch-Vokabeln lernen' },
        { zeit: '18.00', termin: 'Sport im Park' },
        { zeit: '19.00', termin: 'fernsehen' },
        { zeit: '20.00', termin: 'fernsehen' },
      ],
      bulletPointsSummary: [
        'Gemeinsam frei: 14.00–16.00 Uhr (2 Stunden für Park & Café)',
        'A besetzt: 10–13 Frühstück, Backen & Familie, 16–19 Gitarre, Planung & Abendessen',
        'B besetzt: 09–13 ausschlafen, Anruf & Kochen, 17–20 Lernen, Sport & TV',
      ],
      phrasesDe: [
        'Wann passt es dir am Sonntag für einen Spaziergang im Park?',
        'Bis 14.00 Uhr frühstücke ich, backe Kuchen und esse mit meiner Familie.',
        'Am Vormittag schlafe ich aus und koche mittags für mich.',
        'Von 14.00 bis 16.00 Uhr sind wir beide komplett frei!',
        'Super! Treffen wir uns um 14.00 Uhr am Parkeingang und trinken danach Tee im Café!',
      ],
      phrasesEn: [
        'When works for you on Sunday for a walk in the park?',
        'Until 2:00 PM I have breakfast, bake cake, and eat with my family.',
        'In the morning I sleep in and cook lunch for myself.',
        'From 2:00 to 4:00 PM we are both completely free!',
        'Great! Let us meet at 2:00 PM at the park gate and have tea at the café afterward!',
      ],
      dialogueDe: `A: Hallo! Am Sonntag scheint die Sonne. Wann wollen wir im Stadtpark spazieren gehen und danach warmen Tee trinken?
B: Gern! Vormittags schlafe ich aus, rufe meine Großeltern an und koche bis 14.00 Uhr. Wie sieht es bei dir ab 14.00 Uhr aus?
A: Das trifft sich gut! Bis 14.00 Uhr esse ich mit meiner Familie, aber von 14.00 bis 16.00 Uhr habe ich frei!
B: Von 14.00 bis 16.00 Uhr habe ich auch komplett Zeit! Um 17.00 Uhr muss ich Vokabeln lernen und Sport machen.
A: Und ich übe um 16.00 Uhr Gitarre. Also treffen wir uns pünktlich um 14.00 Uhr am Parkeingang!`,
      dialogueEn: `A: Hello! On Sunday the sun will shine. When shall we walk in the city park and have warm tea afterward?
B: Gladly! In the morning I sleep in, call my grandparents, and cook until 14:00. How does from 14:00 look for you?
A: That works nicely! Until 14:00 I eat with my family, yet from 14:00 to 16:00 I am free!
B: From 14:00 to 16:00 I have completely free time too! At 17:00 I study vocabulary and work out.
A: And I practice guitar at 16:00. So let us meet right at 14:00 at the park gate!`,
    },
  }),

  // =========================================================================
  // SATZ 15: Restaurant, Café & Ausgehen (Terminkalender)
  // =========================================================================
  buildGoetheA2ExamSet({
    serialNumber: 'GOETHE-A2-SP-15',
    setTitleSuffix: 'Satz 15: Restaurant & Café',
    theme: 'Im Café, Im Restaurant bestellen, Trinkgeld & Ein Treffen im Café planen',
    teil1: {
      cardsA: ['Lieblingscafé?', 'Trinkgeld?', 'Kuchen?', 'Abends ausgehen?'],
      cardsB: ['Speisekarte?', 'Rechnung?', 'Eisdiele?', 'Reservierung?'],
      phrasesDe: [
        'Gehen Sie am Wochenende gern ins Café?',
        'Wie viel Trinkgeld geben Sie normalerweise im Restaurant?',
        'Welchen Kuchen oder welches Eis bestellen Sie am liebsten?',
        'Muss man am Samstagabend einen Tisch reservieren?',
        'Was bestellen Sie auf der Speisekarte besonders oft?',
      ],
      phrasesEn: [
        'Do you like going to a café on weekends?',
        'How much tip do you normally give at a restaurant?',
        'Which cake or ice cream do you order most?',
        'Do you need to book a table on Saturday evening?',
        'What do you order most often from the menu?',
      ],
      dialogueDe: `• Lieblingscafé? (Kandidat/in A):
Frage (A): Haben Sie ein Lieblingscafé in Ihrer Stadt?
Antwort (B): Ja, das kleine Eckcafé in meiner Straße hat den besten Cappuccino und sehr freundliche Kellner.

• Trinkgeld? (Kandidat/in A):
Frage (A): Geben Sie im Restaurant Trinkgeld?
Antwort (B): Ja, wenn das Essen und der Service gut waren, gebe ich meistens etwa zehn Prozent Trinkgeld.

• Kuchen? (Kandidat/in A):
Frage (A): Welchen Kuchen essen Sie im Café am liebsten?
Antwort (B): Ich bestelle fast immer Käsekuchen oder Apfelstrudel mit Vanillesoße.

• Abends ausgehen? (Kandidat/in A):
Frage (A): Wie oft gehen Sie abends aus?
Antwort (B): Etwa zweimal im Monat gehe ich am Freitag oder Samstagabend mit Freunden aus.

• Speisekarte? (Kandidat/in B):
Frage (B): Probieren Sie auf der Speisekarte gern neue Gerichte?
Antwort (A): Manchmal ja, aber oft wähle ich ein Gericht, das ich schon kenne und mag.

• Rechnung? (Kandidat/in B):
Frage (B): Bezahlen Sie mit Freunden zusammen oder getrennt?
Antwort (A): Meistens sagen wir dem Kellner „Getrennt bitte“, dann zahlt jeder genau das, was er hatte.

• Eisdiele? (Kandidat/in B):
Frage (B): Welche Eissorte mögen Sie am liebsten?
Antwort (A): Ich liebe Schokolade und Mango — im Sommer esse ich oft zwei Kugeln im Becher.

• Reservierung? (Kandidat/in B):
Frage (B): Reservieren Sie vorher einen Tisch im Restaurant?
Antwort (A): Am Freitag- und Samstagabend rufe ich immer kurz an und reserviere einen Tisch.`,
      dialogueEn: `• favorite café? (Candidate A):
Question (A): Do you have a favorite café?
Answer (B): Yes, the corner café on my street has the best cappuccino.

• tip? (Candidate A):
Question (A): Do you tip at restaurants?
Answer (B): Around ten percent when the food and service are good.

• cake? (Candidate A):
Question (A): Which cake do you like ordering?
Answer (B): Almost always cheesecake or apple strudel.

• going out? (Candidate A):
Question (A): How often do you go out in the evening?
Answer (B): Roughly twice a month on Friday or Saturday.

• menu? (Candidate B):
Question (B): Do you try new dishes from the menu?
Answer (A): Sometimes, though I often pick a dish I already love.

• bill? (Candidate B):
Question (B): Do you pay together or separately with friends?
Answer (A): Usually separately so everyone pays for their own order.

• ice cream parlor? (Candidate B):
Question (B): What ice cream flavor do you like best?
Answer (A): Chocolate and mango in a cup!

• reservation? (Candidate B):
Question (B): Do you book a table ahead?
Answer (A): On Friday and Saturday nights I always call ahead.`,
    },
    teil2: {
      questionA: 'Gehen Sie gern ins Restaurant oder ins Café?',
      branchesA: ['wie oft?', 'mit wem?', 'was bestellen?', 'bezahlen & Service?'],
      questionB: 'Was machen Sie an einem freien Nachmittag mit Freunden?',
      branchesB: ['Kaffee trinken?', 'durch die Stadt bummeln?', 'worüber sprechen?', 'wie lange?'],
      phrasesDe: [
        'Einmal pro Woche gönne ich mir nachmittags ein Stück Kuchen im Café.',
        'Im Restaurant bestelle ich gern regionale Küche oder Pizza.',
        'Guter Service bedeutet für mich freundliche Begrüßung und schnelles Essen.',
        'Mit Freunden bummeln wir gern durch die Fußgängerzone.',
        'Wir haben uns immer so viel zu erzählen, dass zwei Stunden schnell vergehen.',
      ],
      phrasesEn: [
        'Once a week I treat myself to a slice of cake at a café.',
        'At a restaurant I like ordering regional cuisine or pizza.',
        'Good service means a warm greeting and prompt food.',
        'With friends we enjoy strolling through the pedestrian zone.',
        'We always have so much to talk about that two hours fly by.',
      ],
      speechDe: `• Prüfungsteilnehmer/in A — Gehen Sie gern ins Restaurant oder ins Café?:
Ja, ich gehe sehr gern ins Café und ab und zu ins Restaurant. Ungefähr einmal pro Woche treffe ich nach der Arbeit eine Freundin im Café, und wir bestellen Cappuccino und Apfelkuchen.
Ins Restaurant gehe ich besonders an Geburtstagen oder am Wochenende mit meiner Familie. Dort esse ich gern frischen Fisch mit Kartoffeln oder Gemüsenudeln. Mir ist wichtig, dass das Restaurant gemütlich ist und die Bedienung freundlich bleibt.

• Prüfungsteilnehmer/in B — Was machen Sie an einem freien Nachmittag mit Freunden?:
Wenn wir nachmittags alle frei haben, treffen wir uns im Zentrum und bummeln gemütlich durch die Geschäfte oder über den Markt.
Danach setzen wir uns in ein Straßencafé, trinken Eiskaffee oder Limo und erzählen von der Arbeit, vom Urlaub und von unseren Familien. Meistens bleiben wir von drei bis fünf Uhr zusammen und verabschieden uns dann gut gelaunt.`,
      speechEn: `• Candidate A — Do you like going to restaurants or cafés?:
Yes, I meet a friend at a café once a week for cappuccino and apple cake, and visit restaurants with family on birthdays or weekends, valuing cozy atmosphere and friendly staff.

• Candidate B — What do you do on a free afternoon with friends?:
We stroll downtown shops or the market, then sit at a street café for iced coffee and lively conversation for a couple of hours.`,
    },
    teil3: {
      situation:
        'Sie haben sich lange nicht gesehen und wollen sich diese Woche am Montag in einem Café treffen. Wann haben Sie beide Zeit?',
      situationEn:
        'You haven’t seen each other for a long time and want to meet at a café this Monday. When are both of you free?',
      promptSummary: 'Montag, 13. November (10:00-20:00) · Café-Treffen vereinbaren.',
      labelA: 'Prüfungsteilnehmer/in A – Montag, 13. November',
      labelB: 'Prüfungsteilnehmer/in B – Montag, 13. November',
      slotsA: [
        { zeit: '10:00-12:00', termin: 'Bank & Post' },
        { zeit: '12:00-14:00', termin: 'Mittagspause im Kurs' },
        { zeit: '14:00-16:00', termin: '' },
        { zeit: '16:00-18:00', termin: 'Nachhilfe geben' },
        { zeit: '18:00-20:00', termin: 'Abendessen mit Familie' },
      ],
      slotsB: [
        { zeit: '10:00-12:00', termin: '' },
        { zeit: '12:00-14:00', termin: 'Bewerbungsgespräch' },
        { zeit: '14:00-16:00', termin: '' },
        { zeit: '16:00-18:00', termin: 'Zahnarzt' },
        { zeit: '18:00-20:00', termin: 'Fußballtraining' },
      ],
      bulletPointsSummary: [
        '10:00-12:00 (A: Bank & Post | B: frei)',
        '12:00-14:00 (A: Kurs | B: Bewerbungsgespräch)',
        '14:00-16:00 (A: frei | B: frei)',
        '16:00-18:00 (A: Nachhilfe | B: Zahnarzt)',
        '18:00-20:00 (A: Familie | B: Training)',
      ],
      phrasesDe: [
        'Hast du am Montag Zeit für eine Tasse Kaffee?',
        'Am Vormittag muss ich leider zur Bank und zur Post.',
        'Um 12:00 Uhr habe ich ein wichtiges Bewerbungsgespräch.',
        'Von 14:00 bis 16:00 Uhr bin ich frei! Und du?',
        'Super, dann sehen wir uns um 14:15 Uhr im Café Central!',
      ],
      phrasesEn: [
        'Do you have time for a cup of coffee on Monday?',
        'In the morning I unfortunately have to go to the bank and post office.',
        'At 12:00 I have an important job interview.',
        'From 2:00 to 4:00 p.m. I am free! And you?',
        'Great, then let us meet at 2:15 p.m. at Café Central!',
      ],
      dialogueDe: `A: Hallo! Wir haben uns lange nicht gesehen! Hast du am Montag Zeit für einen Kaffee?
B: Sehr gern! Ich hätte schon vormittags von 10:00 bis 12:00 Uhr Zeit.
A: Da muss ich leider auf die Bank und zur Post, und um 12:00 Uhr bin ich im Kurs. Wie sieht es ab 14:00 Uhr aus?
B: Um 12:00 Uhr habe ich sowieso ein Bewerbungsgespräch, aber von 14:00 bis 16:00 Uhr habe ich komplett frei!
A: Ich auch! Um 16:00 Uhr gebe ich Nachhilfe, und du musst zum Zahnarzt, richtig?
B: Genau. Dann treffen wir uns um 14:15 Uhr im Café Central! Ich freue mich schon auf unseren Kuchen!`,
      dialogueEn: `A: Hello! Long time no see! Do you have time for coffee on Monday?
B: Gladly! I am free from 10:00 to 12:00.
A: I have bank and post errands then and class at 12:00. What about from 14:00?
B: I have a job interview at 12:00 anyway, yet from 14:00 to 16:00 I am completely free!
A: Me too! At 16:00 I tutor and you have the dentist, right?
B: Yes. Let us meet at 14:15 at Café Central!`,
    },
  }),

  // =========================================================================
  // SATZ 16: Kultur, Kino & Theater (Aufgabenblatt)
  // =========================================================================
  buildGoetheA2ExamSet({
    serialNumber: 'GOETHE-A2-SP-16',
    setTitleSuffix: 'Satz 16: Kultur, Kino & Museum',
    theme: 'Filme, Theater, Museen & Gemeinsame Terminplanung (Fotoausstellung im Museum)',
    teil1: {
      cardsA: ['Lieblingsfilm?', 'Museum?', 'Theater?', 'Schauspieler?'],
      cardsB: ['Karten kaufen?', 'Kunst?', 'Wochenendprogramm?', 'Popcorn?'],
      phrasesDe: [
        'Welche Art von Filmen sehen Sie am liebsten?',
        'Waren Sie in dieser Stadt schon einmal im Museum?',
        'Gehen Sie manchmal ins Theater oder in ein Konzert?',
        'Kaufen Sie Eintrittskarten vorher im Internet oder an der Kasse?',
        'Welches Museum hat Ihnen am besten gefallen?',
      ],
      phrasesEn: [
        'What kind of movies do you enjoy watching most?',
        'Have you visited a museum in this city yet?',
        'Do you ever go to the theater or a concert?',
        'Do you buy tickets online beforehand or at the box office?',
        'Which museum did you like best?',
      ],
      dialogueDe: `• Lieblingsfilm? (Kandidat/in A):
Frage (A): Welche Filme schauen Sie besonders gern an?
Antwort (B): Ich mag lustige Komödien und spannende Abenteuerfilme, weil ich mich dabei gut entspannen kann.

• Museum? (Kandidat/in A):
Frage (A): Interessieren Sie sich für Museen?
Antwort (B): Ja, besonders Museen über Geschichte und Technik finde ich sehr spannend.

• Theater? (Kandidat/in A):
Frage (A): Wann waren Sie das letzte Mal im Theater?
Antwort (B): Vor ungefähr drei Monaten habe ich ein modernes Stück im Stadttheater gesehen.

• Schauspieler? (Kandidat/in A):
Frage (A): Haben Sie einen Lieblingsschauspieler?
Antwort (B): Ich mag Schauspieler, die sowohl lustige als auch ernste Rollen gut spielen können.

• Karten kaufen? (Kandidat/in B):
Frage (B): Wo kaufen Sie meistens Ihre Eintrittskarten?
Antwort (A): Ich buche die Karten fast immer online, damit wir gute Plätze bekommen und nicht warten müssen.

• Kunst? (Kandidat/in B):
Frage (B): Mögen Sie moderne Kunst oder klassische Gemälde lieber?
Antwort (A): Mir gefallen klassische Landschaftsbilder und Fotografien meistens besser.

• Wochenendprogramm? (Kandidat/in B):
Frage (B): Wie informieren Sie sich über Kulturveranstaltungen am Wochenende?
Antwort (A): Ich schaue oft auf die Internetseite der Stadt oder auf Plakate an der Haltestelle.

• Popcorn? (Kandidat/in B):
Frage (B): Essen Sie im Kino gern Popcorn oder Nachos?
Antwort (A): Ja, im Kino gehört eine mittlere Tüte süßes Popcorn für mich einfach dazu!`,
      dialogueEn: `• favorite movie? (Candidate A):
Question (A): What movies do you enjoy watching?
Answer (B): Funny comedies and exciting adventure films for relaxing.

• museum? (Candidate A):
Question (A): Are you interested in museums?
Answer (B): Yes, especially history and technology museums.

• theater? (Candidate A):
Question (A): When did you last go to the theater?
Answer (B): About three months ago to see a modern play.

• actor? (Candidate A):
Question (A): Do you have a favorite actor?
Answer (B): Actors who handle both comedic and serious roles well.

• tickets? (Candidate B):
Question (B): Where do you usually buy tickets?
Answer (A): Almost always online for good seats without queuing.

• art? (Candidate B):
Question (B): Do you prefer modern art or classic paintings?
Answer (A): Classic landscapes and photography mostly.

• weekend listings? (Candidate B):
Question (B): How do you find cultural events?
Answer (A): City website or posters at bus stops.

• popcorn? (Candidate B):
Question (B): Do you eat popcorn at the cinema?
Answer (A): Yes, sweet popcorn belongs to every cinema visit!`,
    },
    teil2: {
      questionA: 'Wie verbringen Sie am liebsten einen kulturellen Abend?',
      branchesA: ['Kino oder Theater?', 'Konzert oder Ausstellung?', 'mit wem?', 'danach essen?'],
      questionB: 'Welche Filme sehen Sie besonders gern?',
      branchesB: ['Filmgenre?', 'im Kino oder zu Hause?', 'auf Deutsch sehen?', 'letzter guter Film?'],
      phrasesDe: [
        'Am liebsten gehe ich am Samstagabend ins Kino oder in eine Ausstellung.',
        'Nach einer Vorstellung gehen wir oft noch in ein kleines Bistro.',
        'Im Kino ist das Bild viel größer und der Ton viel besser als zu Hause.',
        'Ich schaue Filme gern im Original oder auf Deutsch zum Üben.',
        'Letzte Woche habe ich einen wunderbaren Dokumentarfilm gesehen.',
      ],
      phrasesEn: [
        'I like going to the cinema or an exhibition most on Saturday night.',
        'After a show we often drop by a small bistro.',
        'At the cinema the screen is bigger and sound is better than at home.',
        'I enjoy watching films in the original or in German for practice.',
        'Last week I saw a wonderful documentary.',
      ],
      speechDe: `• Prüfungsteilnehmer/in A — Wie verbringen Sie am liebsten einen kulturellen Abend?:
Ein schöner Kulturabend beginnt für mich um neunzehn Uhr. Entweder gehe ich mit zwei Freunden in das Programmkino in der Altstadt oder wir besuchen eine Fotoausstellung am Abend.
Ich mag es, wenn man nach dem Film oder Theaterstück noch nicht sofort nach Hause fährt, sondern in der Nähe eine Suppe isst oder ein Glas Saft trinkt und über die Geschichte diskutiert.

• Prüfungsteilnehmer/in B — Welche Filme sehen Sie besonders gern?:
Ich sehe am liebsten Komödien und spannende Dokumentarfilme über Natur oder fremde Länder.
Unter der Woche schaue ich abends manchmal einen Film auf dem Laptop zu Hause. Aber bei großen, neuen Filmen gehe ich unbedingt ins Kino.
Wenn ich einen Film auf Deutsch schaue, verstehe ich immer mehr Wörter und höre, wie die Menschen im Alltag sprechen.`,
      speechEn: `• Candidate A — How do you like spending a cultural evening?:
Starting at 7:00 p.m. with friends at an arthouse cinema or photo exhibition, followed by a light meal or drink nearby to talk over the story.

• Candidate B — What movies do you enjoy watching most?:
Comedies and nature/travel documentaries—at home on weekdays, and at the movie theater for big releases, often in German to train listening.`,
    },
    teil3: {
      situation:
        'Sie wollen am Wochenende zusammen eine Fotoausstellung im Stadtmuseum besuchen. Wann haben Sie beide Zeit? Finden Sie einen Termin.',
      situationEn:
        'This weekend you want to visit a photo exhibition at the city museum together. When are both of you free? Find an appointment.',
      promptSummary:
        'Wochenend-Terminkalender (Samstag & Sonntag): Gemeinsame Zeit für den Museumsbesuch finden.',
      labelA: 'Prüfungsteilnehmer/in A',
      firstDayLabelA: 'Samstag',
      slotsA: [
        { zeit: '09:00-12:00', termin: 'Wohnung putzen' },
        { zeit: '12:00-14:00', termin: '' },
        { zeit: '14:00-16:00', termin: 'Einkaufen in der Stadt' },
        { zeit: '16:00-18:00', termin: 'Oma besuchen' },
        { zeit: '18:00-20:00', termin: '' },
      ],
      secondDayLabelA: 'Sonntag',
      secondSlotsA: [
        { zeit: '09:00-12:00', termin: 'ausschlafen' },
        { zeit: '12:00-14:00', termin: 'Mittagessen bei Schwester' },
        { zeit: '14:00-16:00', termin: '' },
        { zeit: '16:00-18:00', termin: 'Deutschkurs-Hausaufgaben' },
        { zeit: '18:00-20:00', termin: '' },
      ],
      labelB: 'Prüfungsteilnehmer/in B',
      firstDayLabelB: 'Samstag',
      slotsB: [
        { zeit: '09:00-12:00', termin: '' },
        { zeit: '12:00-14:00', termin: 'Sport machen' },
        { zeit: '14:00-16:00', termin: '' },
        { zeit: '16:00-18:00', termin: '' },
        { zeit: '18:00-20:00', termin: 'Konzert mit Freunden' },
      ],
      secondDayLabelB: 'Sonntag',
      secondSlotsB: [
        { zeit: '09:00-12:00', termin: 'Frühstück mit Familie' },
        { zeit: '12:00-14:00', termin: 'Fahrradtour' },
        { zeit: '14:00-16:00', termin: '' },
        { zeit: '16:00-18:00', termin: '' },
        { zeit: '18:00-20:00', termin: 'Abendessen mit Freunden' },
      ],
      bulletPointsSummary: [
        'Samstag: Keine gemeinsame freie Zeit',
        'Sonntag frei gemeinsam: 14:00–16:00 Uhr',
        'Ideal: Sonntag 14:00–16:00 Uhr ins Stadtmuseum gehen',
      ],
      phrasesDe: [
        'Wann gehen wir am Wochenende zusammen ins Stadtmuseum?',
        'Am Samstag klappt es leider nicht, weil ich putze, einkaufe und Oma besuche.',
        'Wie sieht es am Sonntag nach dem Mittagessen aus?',
        'Von 14:00 bis 16:00 Uhr sind wir beide am Sonntag frei!',
        'Klasse! Treffen wir uns am Sonntag um 14:00 Uhr vor der Museumskasse!',
      ],
      phrasesEn: [
        'When shall we go to the city museum together this weekend?',
        'Saturday does not work because I am cleaning, shopping, and visiting grandma.',
        'How does Sunday after lunch look?',
        'From 2:00 to 4:00 PM on Sunday we are both free!',
        'Awesome! Let us meet Sunday at 2:00 PM outside the museum ticket desk!',
      ],
      dialogueDe: `A: Hallo! Wollen wir am Wochenende die neue Fotoausstellung im Stadtmuseum anschauen? Wann hast du Zeit?
B: Gerne! Samstagvormittag bis 12:00 Uhr oder nachmittags von 14:00 bis 18:00 Uhr hätte ich Zeit. Passt es am Samstag bei dir?
A: Leider nicht: Samstagmorgen putze ich, nachmittags kaufe ich ein und besuche meine Oma, und mittags machst du ja Sport. Schauen wir nach dem Sonntag!
B: Am Sonntag frühstücke ich mit meiner Familie und mache eine Fahrradtour bis 14:00 Uhr. Aber von 14:00 bis 16:00 Uhr bin ich frei!
A: Von 14:00 bis 16:00 Uhr habe ich am Sonntag auch komplett Zeit! Um 16:00 Uhr mache ich dann Hausaufgaben.
B: Perfekt! Dann treffen wir uns am Sonntag um 14:00 Uhr direkt vor dem Eingang des Stadtmuseums!`,
      dialogueEn: `A: Hello! Shall we see the new photo exhibition at the city museum this weekend? When are you free?
B: Gladly! Saturday morning until 12:00 or afternoon from 14:00 to 18:00 works for me. Does Saturday suit you?
A: Unfortunately not: Saturday morning I clean, afternoon I shop and visit grandma, and at noon you do sports. Let us check Sunday!
B: On Sunday I eat breakfast with family and take a bike ride until 14:00, yet from 14:00 to 16:00 I am free!
A: From 14:00 to 16:00 on Sunday I am completely free too! At 16:00 I do homework.
B: Perfect! Let us meet Sunday at 14:00 right outside the city museum entrance!`,
    },
  }),

  // =========================================================================
  // SATZ 17: Tiere, Haustiere & Umwelt (Terminkalender)
  // =========================================================================
  buildGoetheA2ExamSet({
    serialNumber: 'GOETHE-A2-SP-17',
    setTitleSuffix: 'Satz 17: Tiere & Umwelt',
    theme: 'Haustiere, Umweltschutz, Mülltrennung & Hundespaziergang planen',
    teil1: {
      cardsA: ['Haustier?', 'Hund oder Katze?', 'Zoo?', 'Umweltschutz?'],
      cardsB: ['Müll trennen?', 'Plastik sparen?', 'Pflanzen?', 'Tierpark?'],
      phrasesDe: [
        'Haben Sie ein Haustier oder möchten Sie gern eines haben?',
        'Mögen Sie lieber Hunde oder Katzen?',
        'Was tun Sie im Alltag für die Umwelt?',
        'Trennen Sie zu Hause Papier, Glas und Plastik?',
        'Haben Sie viele Pflanzen in Ihrer Wohnung?',
      ],
      phrasesEn: [
        'Do you have a pet or would you like one?',
        'Do you prefer dogs or cats?',
        'What do you do for the environment in daily life?',
        'Do you sort paper, glass, and plastic at home?',
        'Do you have many plants in your apartment?',
      ],
      dialogueDe: `• Haustier? (Kandidat/in A):
Frage (A): Haben Sie zu Hause ein Haustier?
Antwort (B): Leider nicht, weil in meiner Wohnung keine großen Tiere erlaubt sind, aber früher hatte ich einen Hamster.

• Hund oder Katze? (Kandidat/in A):
Frage (A): Mögen Sie Hunde oder Katzen lieber?
Antwort (B): Ich mag Hunde sehr gern, weil man mit ihnen jeden Tag draußen spazieren gehen kann.

• Zoo? (Kandidat/in A):
Frage (A): Gehen Sie manchmal in den Zoo oder Tierpark?
Antwort (B): Mit den Kindern meiner Schwester war ich letzten Sommer im Tierpark — das war sehr schön.

• Umweltschutz? (Kandidat/in A):
Frage (A): Was finden Sie beim Umweltschutz besonders wichtig?
Antwort (B): Weniger Auto fahren, Energie sparen und weniger Essen wegwerfen.

• Müll trennen? (Kandidat/in B):
Frage (B): Trennen Sie in Ihrer Küche den Müll?
Antwort (A): Ja, wir haben verschiedene Eimer für Papier, Biomüll, Plastik und Restmüll.

• Plastik sparen? (Kandidat/in B):
Frage (B): Wie sparen Sie beim Einkaufen Plastik?
Antwort (A): Ich nehme immer meine eigene Stofftasche mit und kaufe Obst ohne Plastikverpackung.

• Pflanzen? (Kandidat/in B):
Frage (B): Kümmern Sie sich gern um Pflanzen?
Antwort (A): Ja, auf meiner Fensterbank stehen fünf grüne Pflanzen und Basilikum für die Küche.

• Tierpark? (Kandidat/in B):
Frage (B): Welches Tier finden Sie besonders interessant?
Antwort (A): Ich finde Elefanten und Delphine sehr klug und faszinierend.`,
      dialogueEn: `• pet? (Candidate A):
Question (A): Do you have a pet at home?
Answer (B): Not right now since large pets aren't allowed, though I had a hamster as a kid.

• dog or cat? (Candidate A):
Question (A): Do you prefer dogs or cats?
Answer (B): Dogs, because you can go for walks outside every day.

• zoo? (Candidate A):
Question (A): Do you ever visit a zoo or wildlife park?
Answer (B): Yes, last summer with my sister's kids.

• environment? (Candidate A):
Question (A): What matters most to you for protecting the environment?
Answer (B): Driving less, saving energy, and wasting less food.

• sorting trash? (Candidate B):
Question (B): Do you sort trash in your kitchen?
Answer (A): Yes, separate bins for paper, organic waste, plastic, and residual waste.

• saving plastic? (Candidate B):
Question (B): How do you avoid plastic while shopping?
Answer (A): I always bring my cloth tote bag and buy loose fruit.

• plants? (Candidate B):
Question (B): Do you enjoy taking care of plants?
Answer (A): Yes, five green plants plus fresh basil on my windowsill.

• animals? (Candidate B):
Question (B): Which animal do you find most interesting?
Answer (A): Elephants and dolphins because they are very smart.`,
    },
    teil2: {
      questionA: 'Haben Sie Erfahrungen mit Haustieren?',
      branchesA: ['welches Tier?', 'Pflege & Futter?', 'Vor- und Nachteile?', 'Zeitaufwand?'],
      questionB: 'Was machen Sie für den Umweltschutz im Alltag?',
      branchesB: ['Mülltrennung?', 'Einkauf mit Stofftasche?', 'Strom & Wasser?', 'Verkehrsmittel?'],
      phrasesDe: [
        'Ein Haustier macht viel Freude, braucht aber jeden Tag Pflege und Zeit.',
        'Wenn man verreist, muss sich jemand um das Tier kümmern.',
        'Im Haushalt achte ich streng auf Mülltrennung und Stromsparen.',
        'Ich mache das Licht immer aus, wenn ich ein Zimmer verlasse.',
        'Für kurze Wege benutze ich das Fahrrad statt des Autos.',
      ],
      phrasesEn: [
        'A pet brings much joy, yet needs daily care and time.',
        'When traveling, someone has to look after the pet.',
        'At home I pay close attention to sorting waste and saving electricity.',
        'I always turn off the light when leaving a room.',
        'For short trips I ride a bike instead of taking a car.',
      ],
      speechDe: `• Prüfungsteilnehmer/in A — Haben Sie Erfahrungen mit Haustieren?:
Als Kind hatten wir zu Hause eine weiße Katze namens Mietzi. Ich habe ihr jeden Tag frisches Wasser und Futter gegeben und ihr Fell gebürstet.
Ein Haustier ist ein toller Freund und macht nie langweilig, aber ein Nachteil ist der hohe Zeitaufwand: Man kann nicht spontan für eine Woche wegfahren, ohne jemanden zu finden, der aufpasst. Deshalb warte ich jetzt noch, bis ich mehr Zeit habe.

• Prüfungsteilnehmer/in B — Was machen Sie für den Umweltschutz im Alltag?:
Ich versuche jeden Tag kleine Dinge für die Umwelt zu tun. Erstens trenne ich zu Hause Papier, Glas, Metall und Biomüll genau.
Zweitens kaufe ich Lebensmittel mit meiner eigenen Stofftasche auf dem Markt und meide unnötiges Plastik.
Außerdem drehe ich die Heizung abends etwas herunter, schalte Geräte ganz aus und fahre in der Stadt ausschließlich mit dem Bus oder dem Fahrrad.`,
      speechEn: `• Candidate A — What experience do you have with pets?:
Growing up we had a white cat; I fed and brushed her daily. Pets bring great companionship, though finding care when traveling takes planning.

• Candidate B — What do you do for environmental protection?:
Sorting paper, glass, metal, and compost; bringing a cloth bag to the market; lowering heating at night; and relying on bike and bus instead of a car.`,
    },
    teil3: {
      situation:
        'Ihre Nachbarin ist krank. Sie wollen am Dienstag zusammen mit ihrem Hund im Park spazieren gehen und Futter einkaufen. Wann haben Sie beide Zeit? Finden Sie einen Termin.',
      situationEn:
        'Your neighbor is sick. On Tuesday you want to walk her dog in the park together and buy dog food. When are both of you free? Find an appointment.',
      promptSummary:
        'Terminkalender Dienstag, 14. November (09.00–20.00): Gemeinsame freie Uhrzeit finden.',
      labelA: 'Prüfungsteilnehmer/in A – Dienstag, 14. November',
      slotsA: [
        { zeit: '09.00', termin: 'Auto in die Werkstatt bringen' },
        { zeit: '10.00', termin: '' },
        { zeit: '11.00', termin: '' },
        { zeit: '12.00', termin: 'im Büro arbeiten' },
        { zeit: '13.00', termin: 'im Büro arbeiten' },
        { zeit: '14.00', termin: 'im Büro arbeiten' },
        { zeit: '15.00', termin: 'Physiotherapie' },
        { zeit: '16.00', termin: 'Physiotherapie' },
        { zeit: '17.00', termin: 'Deutschkurs' },
        { zeit: '18.00', termin: 'Deutschkurs' },
        { zeit: '19.00', termin: 'Abendessen zu Hause' },
        { zeit: '20.00', termin: '' },
      ],
      labelB: 'Prüfungsteilnehmer/in B – Dienstag, 14. November',
      slotsB: [
        { zeit: '09.00', termin: 'Friseurtermin' },
        { zeit: '10.00', termin: '' },
        { zeit: '11.00', termin: '' },
        { zeit: '12.00', termin: 'Vorlesung an der Uni' },
        { zeit: '13.00', termin: 'Vorlesung an der Uni' },
        { zeit: '14.00', termin: 'Vorlesung an der Uni' },
        { zeit: '15.00', termin: 'Hausarbeiten schreiben' },
        { zeit: '16.00', termin: 'Hausarbeiten schreiben' },
        { zeit: '17.00', termin: 'Klavierunterricht' },
        { zeit: '18.00', termin: 'Klavierunterricht' },
        { zeit: '19.00', termin: 'Sport machen' },
        { zeit: '20.00', termin: 'Sport machen' },
      ],
      bulletPointsSummary: [
        'Gemeinsam frei: 10.00–12.00 Uhr (2 Stunden Vormittag)',
        'A besetzt: 09 Werkstatt, 12–14 Büro, 15–16 Physiotherapie, 17–18 Kurs, 19 Abendessen',
        'B besetzt: 09 Friseur, 12–14 Uni, 15–16 Hausarbeiten, 17–18 Klavier, 19–20 Sport',
      ],
      phrasesDe: [
        'Wann können wir am Dienstag mit dem Hund spazieren gehen?',
        'Um 9.00 Uhr muss ich mein Auto in die Werkstatt bringen.',
        'Ab 12.00 Uhr bin ich den ganzen Nachmittag an der Uni und beim Klavierunterricht.',
        'Wie wäre es vormittags von 10.00 bis 12.00 Uhr?',
        'Perfekt! Wir holen den Hund um 10.00 Uhr ab und kaufen danach Futter.',
      ],
      phrasesEn: [
        'When can we walk the dog on Tuesday?',
        'At 9:00 AM I have to take my car to the garage.',
        'From noon onward I am busy all afternoon with university and piano lessons.',
        'How about 10:00 AM to 12:00 PM?',
        'Perfect! We pick up the dog at 10:00 and buy dog food afterward.',
      ],
      dialogueDe: `A: Hallo! Unsere Nachbarin braucht am Dienstag Hilfe mit ihrem Hund. Kannst du schon um 9.00 Uhr?
B: Um 9.00 Uhr habe ich einen Friseurtermin. Aber wie sieht es von 10.00 bis 12.00 Uhr aus?
A: Von 10.00 bis 12.00 Uhr bin ich komplett frei! Um 9.00 Uhr bringe ich mein Auto in die Werkstatt, und ab 12.00 Uhr muss ich arbeiten, zur Physiotherapie und zum Deutschkurs.
B: Bei mir passt der Nachmittag auch nicht wegen der Uni, meinen Hausarbeiten und meinem Klavierunterricht.
A: Klasse! Dann treffen wir uns um 10.00 Uhr vor der Wohnung unserer Nachbarin, gehen spazieren und holen noch Hundefutter!`,
      dialogueEn: `A: Hello! Our neighbor needs help with her dog on Tuesday. Can you make 9:00 AM?
B: I have a haircut at 9:00. How about 10:00 to 12:00?
A: 10:00 to 12:00 works great! At 9:00 I drop off my car, and from 12:00 onward I work, have physical therapy, and German class.
B: Afternoon does not work for me either with university, coursework, and piano lessons.
A: Great! Let us meet outside her door at 10:00, walk the dog, and pick up dog food!`,
    },
  }),

  // =========================================================================
  // SATZ 18: Bank, Post & Dienstleistungen (Aufgabenblatt)
  // =========================================================================
  buildGoetheA2ExamSet({
    serialNumber: 'GOETHE-A2-SP-18',
    setTitleSuffix: 'Satz 18: Bank, Post & Alltag',
    theme: 'Bankkonto, Post & Pakete, Geld sparen & Einen Flohmarkt-Stand planen',
    teil1: {
      cardsA: ['Bankkonto?', 'Geld sparen?', 'Post?', 'Paket?'],
      cardsB: ['Briefe?', 'Online-Banking?', 'gebraucht kaufen?', 'Taschengeld?'],
      phrasesDe: [
        'Wie oft gehen Sie noch persönlich in eine Bankfiliale?',
        'Nutzen Sie Online-Banking auf Ihrem Handy?',
        'Wann haben Sie zuletzt ein Paket zur Post gebracht?',
        'Kaufen Sie manchmal gebrauchte Bücher oder Möbel?',
        'Wofür sparen Sie im Moment Geld?',
      ],
      phrasesEn: [
        'How often do you still visit a bank branch in person?',
        'Do you use online banking on your phone?',
        'When did you last take a package to the post office?',
        'Do you ever buy secondhand books or furniture?',
        'What are you saving money for right now?',
      ],
      dialogueDe: `• Bankkonto? (Kandidat/in A):
Frage (A): Gehen Sie oft zur Bank oder machen Sie alles am Handy?
Antwort (B): Ich mache fast alles mit der Bank-App; in die Filiale gehe ich nur, wenn ich eine Frage habe.

• Geld sparen? (Kandidat/in A):
Frage (A): Sparen Sie jeden Monat etwas Geld?
Antwort (B): Ja, ich lege jeden Monat einen festen Betrag für meinen nächsten Sommerurlaub zurück.

• Post? (Kandidat/in A):
Frage (A): Wo ist die nächste Post bei Ihnen?
Antwort (B): Gleich um die Ecke gibt es einen kleinen Laden mit einer Postfiliale — sehr praktisch!

• Paket? (Kandidat/in A):
Frage (A): Bekommen Sie viele Pakete nach Hause?
Antwort (B): Ungefähr zweimal im Monat bestelle ich etwas online, meistens Bücher oder Schuhe.

• Briefe? (Kandidat/in B):
Frage (B): Schreiben Sie heute noch richtige Briefe mit Briefmarken?
Antwort (A): Nur selten für Behörden oder zum Geburtstag schicke ich meinen Großeltern eine Postkarte.

• Online-Banking? (Kandidat/in B):
Frage (B): Finden Sie Online-Banking sicher und einfach?
Antwort (A): Ja, mit TAN-Bestätigung auf dem Smartphone funktioniert es schnell und sicher.

• gebraucht kaufen? (Kandidat/in B):
Frage (B): Kaufen Sie manchmal Dinge auf dem Flohmarkt oder gebraucht?
Antwort (A): Ja, auf dem Flohmarkt habe ich schon tolle Lampen, Bücher und Geschirr sehr günstig gefunden!

• Taschengeld? (Kandidat/in B):
Frage (B): Haben Sie als Kind Taschengeld bekommen?
Antwort (A): Ja, jeden Samstag gab es ein bisschen Taschengeld, und ich habe es für Comics oder Eis gespart.`,
      dialogueEn: `• bank account? (Candidate A):
Question (A): Do you often visit a bank or do everything on your phone?
Answer (B): Almost everything in the banking app unless I have a question.

• saving money? (Candidate A):
Question (A): Do you save some money every month?
Answer (B): Yes, a fixed amount every month for summer vacation.

• post office? (Candidate A):
Question (A): Where is the nearest post office?
Answer (B): Right around the corner inside a small shop.

• parcel? (Candidate A):
Question (A): Do you receive many parcels at home?
Answer (B): About twice a month for books or shoes.

• letters? (Candidate B):
Question (B): Do you still mail paper letters with stamps?
Answer (A): Rarely—mostly official letters or birthday postcards to grandparents.

• online banking? (Candidate B):
Question (B): Do you find online banking safe and easy?
Answer (A): Yes, with phone confirmation it is fast and secure.

• secondhand? (Candidate B):
Question (B): Do you ever buy secondhand items or at flea markets?
Answer (A): Yes, I have found great lamps, books, and dishes cheaply!

• allowance? (Candidate B):
Question (B): Did you get pocket money as a child?
Answer (A): Every Saturday, and I saved it for comics or ice cream.`,
    },
    teil2: {
      questionA: 'Wie bezahlen Sie im Alltag und wie gehen Sie mit Geld um?',
      branchesA: ['Bargeld oder Karte?', 'wichtige Ausgaben?', 'Geld sparen?', 'Preise vergleichen?'],
      questionB: 'Kaufen oder verkaufen Sie gern gebrauchte Dinge?',
      branchesB: ['Flohmarkt?', 'Kleidung & Bücher?', 'Vorteile für Geld & Umwelt?', 'Erfahrungen?'],
      phrasesDe: [
        'Beim Bäcker zahle ich gern bar, aber größere Einkäufe mit Karte.',
        'Vor größeren Anschaffungen vergleiche ich immer die Preise.',
        'Auf dem Flohmarkt kann man alte Sachen weitergeben und etwas verdienen.',
        'Gebrauchte Dinge zu kaufen ist gut für die Umwelt und den Geldbeutel.',
        'Ich räume zweimal im Jahr meinen Schrank auf.',
      ],
      phrasesEn: [
        'At the bakery I pay cash, yet bigger purchases by card.',
        'Before bigger purchases I always compare prices.',
        'At a flea market you can pass on old items and earn a little.',
        'Buying secondhand is good for both the environment and your wallet.',
        'I clear out my closet twice a year.',
      ],
      speechDe: `• Prüfungsteilnehmer/in A — Wie bezahlen Sie im Alltag und wie gehen Sie mit Geld um?:
Im Alltag benutze ich meistens meine EC-Karte, habe aber für kleine Beträge wie Brötchen oder einen Kaffee immer zwanzig Euro Bargeld dabei.
Die größten Ausgaben jeden Monat sind Miete, Strom und Lebensmittel. Ich schreibe mir auf, wie viel Geld ich ausgebe, und vergleiche bei Elektronik oder Reisen immer die Preise. So bleibt am Monatsende noch Geld zum Sparen übrig.

• Prüfungsteilnehmer/in B — Kaufen oder verkaufen Sie gern gebrauchte Dinge?:
Ja, ich gehe total gern auf Flohmärkte! Letztes Jahr habe ich dort einen fast neuen Wintermantel und fünf deutsche Romane für nur fünfzehn Euro gekauft.
Gebrauchte Dinge zu nutzen finde ich super, weil man viel Geld spart und weniger neue Produkte weggeworfen werden. Dieses Jahr möchte ich selbst alte Bücher und Kleidung verkaufen, weil mein Schrank zu voll ist.`,
      speechEn: `• Candidate A — How do you pay and manage money?:
Mostly debit card plus 20 euros cash for small bakery stops. Rent, utilities, and groceries are my main expenses; tracking spending and comparing prices helps me save each month.

• Candidate B — Do you like buying or selling secondhand things?:
Yes, I love flea markets! Last year I bought a near-new coat and five novels for 15 euros—it saves money and reduces waste.`,
    },
    teil3: {
      situation:
        'Sie haben beide zu viele alte Bücher, Kleidung und Spiele zu Hause. Sie wollen am Sonntag zusammen einen Stand auf dem Flohmarkt machen. Planen Sie den Tag.',
      situationEn:
        'You both have too many old books, clothes, and games at home. On Sunday you want to run a flea market stall together. Plan the day.',
      promptSummary: 'Aufgabenblatt Teil 3: Einen Flohmarkt-Stand vorbereiten.',
      labelA: 'Prüfungsteilnehmer/in A',
      labelB: 'Prüfungsteilnehmer/in B',
      taskTitleA: 'Einen Flohmarkt-Stand planen',
      bulletsA: [
        'Welcher Flohmarkt & wann aufstehen?',
        'Was genau verkaufen? (Bücher, Kleidung)',
        'Wie transportieren? (Auto oder Koffer)',
        'Was mitbringen? (Tisch, Decke, Wechselgeld)',
        '...................?',
      ],
      taskTitleB: 'Einen Flohmarkt-Stand planen',
      bulletsB: [
        'Wie hoch sind die Preise?',
        'Wer steht wann am Stand?',
        'Was essen und trinken?',
        'Was mit dem verdienten Geld machen?',
        '...................?',
      ],
      bulletPointsSummary: [
        'A: Ort/Uhrzeit?, Waren?, Transport?, Tisch & Wechselgeld?',
        'B: Preise?, Pausen?, Verpflegung?, Verdientes Geld?',
      ],
      phrasesDe: [
        'Treffen wir uns schon um 7:30 Uhr auf dem Marktplatz, um einen guten Platz zu bekommen?',
        'Ich bringe einen Klapptisch, Preisschilder und Münzen als Wechselgeld mit.',
        'Für Bücher verlangen wir 2 Euro und für Jacken 10 Euro.',
        'Mit dem verdienten Geld gehen wir am Abend zusammen schön essen!',
        'Vergessen wir nicht eine Thermoskanne Kaffee und belegte Brote!',
      ],
      phrasesEn: [
        'Shall we meet at 7:30 a.m. at the market square to get a good spot?',
        'I will bring a folding table, price tags, and coins for change.',
        'Let us charge 2 euros for books and 10 euros for jackets.',
        'With the money we earn let us go out for a nice dinner in the evening!',
        'Let us not forget a thermos of coffee and sandwiches!',
      ],
      dialogueDe: `A: Hallo! Am Sonntag ist der große Flohmarkt am Rathausplatz! Treffen wir uns um 7:30 Uhr zum Aufbauen?
B: Ja, früh da sein ist wichtig! Ich nehme meine Sachen im großen Rollkoffer und im Rucksack mit. Was bringst du für den Stand?
A: Einen kleinen Klapptisch, eine Decke und Kleingeld zum Wechseln. Ich verkaufe zehn Bücher und drei Pullover — und du?
B: Jacken, Spiele und eine Lampe! Machen wir günstige Preise — Bücher 2 Euro, Spiele 4 Euro und Kleidung 5 bis 10 Euro?
A: Super! Ich bringe heißen Kaffee und Brötchen mit, und wir wechseln uns bei Pausen ab. Und was machen wir abends mit dem Geld?
B: Wir gehen zur Belohnung zusammen lecker essen!`,
      dialogueEn: `A: Hello! Sunday is the big town hall flea market! Meet at 7:30 a.m. to set up?
B: Yes, early is important! I will pack my items in a rolling suitcase and backpack. What will you bring for the stall?
A: A folding table, tablecloth, and coins for change. I am selling ten books and three sweaters—and you?
B: Jackets, board games, and a lamp! Fair prices—2 euros per book, 4 for games, 5–10 for clothes?
A: Great! I will bring hot coffee and rolls, we take turns on breaks, and spend part of our earnings on a celebratory dinner!`,
    },
  }),

  // =========================================================================
  // SATZ 19: Tagesablauf, Schlaf & Erholung (Terminkalender)
  // =========================================================================
  buildGoetheA2ExamSet({
    serialNumber: 'GOETHE-A2-SP-19',
    setTitleSuffix: 'Satz 19: Tagesablauf & Erholung',
    theme: 'Tagesroutine, Aufstehen, Entspannung & Einen gemeinsamen Wellnesstag planen',
    teil1: {
      cardsA: ['aufstehen?', 'Morgenroutine?', 'Mittagszeit?', 'müde?'],
      cardsB: ['Schlafenszeit?', 'entspannen?', 'Wecker?', 'Feierabend?'],
      phrasesDe: [
        'Um wie viel Uhr stehen Sie unter der Woche auf?',
        'Was machen Sie morgens als Erstes nach dem Aufstehen?',
        'Sind Sie eher ein Morgenmensch oder ein Abendmensch?',
        'Wie entspannen Sie sich nach einem anstrengenden Tag?',
        'Wann gehen Sie abends meistens ins Bett?',
      ],
      phrasesEn: [
        'What time do you get up on weekdays?',
        'What is the first thing you do after waking up?',
        'Are you more of a morning person or a night owl?',
        'How do you relax after a tiring day?',
        'What time do you usually go to bed at night?',
      ],
      dialogueDe: `• aufstehen? (Kandidat/in A):
Frage (A): Wann stehen Sie morgens normalerweise auf?
Antwort (B): Von Montag bis Freitag stehe ich um halb sieben auf, am Wochenende erst gegen neun Uhr.

• Morgenroutine? (Kandidat/in A):
Frage (A): Wie sieht Ihre Morgenroutine aus?
Antwort (B): Ich dusche kurz, trinke ein großes Glas Wasser, frühstücke und putze mir die Zähne.

• Mittagszeit? (Kandidat/in A):
Frage (A): Werden Sie nach dem Mittagessen manchmal müde?
Antwort (B): Manchmal um zwei Uhr, dann hilft mir ein kurzer Spaziergang an der frischen Luft oder ein Espresso.

• müde? (Kandidat/in A):
Frage (A): Was machen Sie, wenn Sie abends sehr müde sind?
Antwort (B): Dann schalte ich den Fernseher aus und gehe einfach früher schlafen.

• Schlafenszeit? (Kandidat/in B):
Frage (B): Um wie viel Uhr gehen Sie unter der Woche schlafen?
Antwort (A): Meistens lege ich mich um halb elf hin, damit ich am nächsten Morgen fit bin.

• entspannen? (Kandidat/in B):
Frage (B): Wie können Sie am besten entspannen?
Antwort (A): Am besten entspanne ich bei einem heißen Bad, ruhiger Musik oder beim Lesen auf dem Sofa.

• Wecker? (Kandidat/in B):
Frage (B): Brauchen Sie morgens einen Wecker?
Antwort (A): Ja, mein Handywecker klingelt um sechs Uhr dreißig, sonst würde ich verschlafen!

• Feierabend? (Kandidat/in B):
Frage (B): Wann beginnt Ihr Feierabend?
Antwort (A): Meistens um siebzehn Uhr; ab dann mache ich nichts mehr für die Arbeit.`,
      dialogueEn: `• getting up? (Candidate A):
Question (A): What time do you normally get up?
Answer (B): 6:30 a.m. weekdays, around 9:00 a.m. on weekends.

• morning routine? (Candidate A):
Question (A): What is your morning routine?
Answer (B): Quick shower, a tall glass of water, breakfast, and brushing teeth.

• midday? (Candidate A):
Question (A): Do you ever feel sleepy after lunch?
Answer (B): Sometimes around 2 p.m.—a short walk outdoors or an espresso helps.

• tired? (Candidate A):
Question (A): What do you do when you are very tired?
Answer (B): Switch off the TV and go to bed early.

• bedtime? (Candidate B):
Question (B): What time do you go to sleep on weekdays?
Answer (A): Usually 10:30 p.m. to feel rested.

• relaxing? (Candidate B):
Question (B): How do you relax best?
Answer (A): A hot bath, calm music, or reading on the sofa.

• alarm? (Candidate B):
Question (B): Do you need an alarm clock?
Answer (A): Yes, my phone alarm rings at 6:30!

• evening off? (Candidate B):
Question (B): When does your workday end?
Answer (A): Around 5:00 p.m., after which I stop all work tasks.`,
    },
    teil2: {
      questionA: 'Wie sieht Ihr normaler Tagesablauf von morgens bis abends aus?',
      branchesA: ['Morgen?', 'Vormittag & Arbeit/Kurs?', 'Nachmittag?', 'Abend?'],
      questionB: 'Was tun Sie für Ihre Erholung am Wochenende?',
      branchesB: ['Ausschlafen?', 'Natur & Spaziergänge?', 'Wellness/Ruhe?', 'ohne Handy sein?'],
      phrasesDe: [
        'Mein Wecker klingelt jeden Werktag pünktlich um 6:30 Uhr.',
        'Vormittags arbeite ich konzentriert, bis um 12:30 Uhr Mittagspause ist.',
        'Am späten Nachmittag erledige ich Einkäufe oder mache Sport.',
        'Am Wochenende brauche ich unbedingt viel Zeit ohne Termine.',
        'Ein Spaziergang im Wald gibt mir wieder neue Kraft.',
      ],
      phrasesEn: [
        'My alarm rings every weekday at 6:30 a.m.',
        'In the morning I focus on work until lunch at 12:30 p.m.',
        'In the late afternoon I run errands or exercise.',
        'On weekends I really need plenty of unscheduled time.',
        'A walk in the forest gives me fresh energy.',
      ],
      speechDe: `• Prüfungsteilnehmer/in A — Wie sieht Ihr normaler Tagesablauf aus?:
Mein Tag beginnt um halb sieben. Nach dem Duschen frühstücke ich ruhig und fahre um acht Uhr mit dem Bus zur Arbeit.
Dort arbeite ich bis siebzehn Uhr, mit einer Pause um halb eins. Nach Feierabend gehe ich dreimal pro Woche zum Deutschkurs oder ins Fitnessstudio.
Gegen neunzehn Uhr koche ich etwas Warmes, räume ein bisschen auf und lese vor dem Schlafen um halb elf noch zehn Seiten in einem Buch.

• Prüfungsteilnehmer/in B — Was tun Sie für Ihre Erholung am Wochenende?:
Nach einer arbeitsreichen Woche ist Erholung am wichtigsten für mich. Am Samstagmorgen schalte ich keinen Wecker ein und schlafe lange aus.
Danach mache ich einen langen Spaziergang durch den Park ohne Eile. Manchmal gehe ich auch gern in die Sauna oder ins Thermalbad, um mich richtig zu entspannen. Am Sonntag schalte ich mein Diensthandy komplett aus, damit ich den Kopf ganz frei habe.`,
      speechEn: `• Candidate A — What does your normal daily routine look like?:
Up at 6:30, breakfast, bus at 8:00, work until 5:00 p.m., then German class or gym three times a week, warm dinner around 7:00, and reading before bed at 10:30.

• Candidate B — How do you rest on the weekend?:
No alarm on Saturday morning, a leisurely park walk, sometimes a sauna or thermal spa visit, and keeping my work phone switched off all Sunday.`,
    },
    teil3: {
      situation:
        'Sie hatten beide eine anstrengende Woche und möchten am Samstag zusammen ins Thermalbad / zur Erholung gehen. Wann haben Sie beide Zeit?',
      situationEn:
        'You both had an exhausting week and want to visit the thermal spa together on Saturday to relax. When are both of you free?',
      promptSummary: 'Samstag, 18. November (09:00-21:00) · Gemeinsame Erholungszeit finden.',
      labelA: 'Prüfungsteilnehmer/in A – Samstag, 18. November',
      labelB: 'Prüfungsteilnehmer/in B – Samstag, 18. November',
      slotsA: [
        { zeit: '09:00-12:00', termin: 'Wohnung putzen' },
        { zeit: '12:00-15:00', termin: 'Einkauf mit Mutter' },
        { zeit: '15:00-18:00', termin: '' },
        { zeit: '18:00-21:00', termin: 'Geburtstagsparty' },
      ],
      slotsB: [
        { zeit: '09:00-12:00', termin: '' },
        { zeit: '12:00-15:00', termin: 'Fahrrad reparieren' },
        { zeit: '15:00-18:00', termin: '' },
        { zeit: '18:00-21:00', termin: 'Babysitten' },
      ],
      bulletPointsSummary: [
        '09:00-12:00 (A: Wohnung putzen | B: frei)',
        '12:00-15:00 (A: Einkauf mit Mutter | B: Fahrrad reparieren)',
        '15:00-18:00 (A: frei | B: frei)',
        '18:00-21:00 (A: Geburtstagsparty | B: Babysitten)',
      ],
      phrasesDe: [
        'Wann passt es dir am Samstag für das Thermalbad?',
        'Bis 15:00 Uhr habe ich leider noch Pflichten zu Hause.',
        'Von 15:00 bis 18:00 Uhr habe ich drei Stunden frei!',
        'Das trifft sich gut, ab 18:00 Uhr muss ich nämlich babysitten.',
        'Super! Wir treffen uns um 15:00 Uhr am Eingang vom Bad.',
      ],
      phrasesEn: [
        'When works for you on Saturday for the thermal spa?',
        'Until 3:00 p.m. I unfortunately have chores at home.',
        'From 3:00 to 6:00 p.m. I have three free hours!',
        'That works out nicely, because at 6:00 p.m. I have to babysit.',
        'Great! Let us meet at 3:00 p.m. at the spa entrance.',
      ],
      dialogueDe: `A: Hallo! Wollen wir am Samstag zur Entspannung ins Thermalbad gehen? Hast du vormittags Zeit?
B: Ja, von 9:00 bis 12:00 Uhr wäre ich frei — kannst du da?
A: Ach, vormittags muss ich meine Wohnung putzen und bis 15:00 Uhr mit meiner Mutter einkaufen. Wie sieht es ab 15:00 Uhr aus?
B: Von 12:00 bis 15:00 Uhr repariere ich mein Fahrrad, aber von 15:00 bis 18:00 Uhr bin ich frei! Um 18:00 Uhr muss ich leider babysitten.
A: Und ich gehe um 18:00 Uhr auf eine Party! Dann passt 15:00 bis 18:00 Uhr ideal — drei Stunden reichen perfekt zum Ausruhen!`,
      dialogueEn: `A: Hello! Shall we visit the thermal spa on Saturday to unwind? Are you free in the morning?
B: Yes, 9:00 to 12:00—can you make it?
A: I have to clean and shop with my mom until 15:00. What about 15:00?
B: Until 15:00 I fix my bike, yet from 15:00 to 18:00 I am free! At 18:00 I babysit.
A: And I have a party at 18:00! So 15:00 to 18:00 is ideal—three hours to relax!`,
    },
  }),

  // =========================================================================
  // SATZ 20: Musik & Instrumente (Matching Set20_Musik_Instrumente_Goethe_Sprechen_Exam)
  // =========================================================================
  buildGoetheA2ExamSet({
    serialNumber: 'GOETHE-A2-SP-20',
    setTitleSuffix: 'Satz 20: Musik & Instrumente',
    theme: 'Musik hören, Konzerte, Musikinstrumente & Einen Musik- oder Tanzkurs planen',
    teil1: {
      cardsA: ['Instrument?', 'Konzert?', 'Musik hören?', 'Musiker?'],
      cardsB: ['Lied?', 'Radio?', 'Tanzen?', 'Singen?'],
      phrasesDe: [
        'Spielen Sie ein Musikinstrument oder möchten Sie eines lernen?',
        'Waren Sie schon einmal auf einem großen Konzert?',
        'Wann und wo hören Sie am liebsten Musik?',
        'Haben Sie ein Lieblingslied oder einen Lieblingsmusiker?',
        'Gehen Sie gern tanzen oder singen Sie gern unter der Dusche?',
      ],
      phrasesEn: [
        'Do you play a musical instrument or want to learn one?',
        'Have you ever been to a big concert?',
        'When and where do you like listening to music most?',
        'Do you have a favorite song or musician?',
        'Do you enjoy dancing or singing?',
      ],
      dialogueDe: `• Instrument? (Kandidat/in A):
Frage (A): Spielen Sie ein Musikinstrument?
Antwort (B): Als Kind habe ich ein bisschen Blockflöte gespielt, aber heute möchte ich gern Gitarre lernen.

• Konzert? (Kandidat/in A):
Frage (A): Wann waren Sie das letzte Mal auf einem Konzert?
Antwort (B): Letzten Sommer war ich auf einem Open-Air-Konzert im Park. Die Stimmung war fantastisch!

• Musik hören? (Kandidat/in A):
Frage (A): Wann hören Sie am liebsten Musik?
Antwort (B): Ich höre jeden Morgen im Bus Musik und auch oft beim Kochen in der Küche.

• Musiker? (Kandidat/in A):
Frage (A): Welchen Musiker oder welche Band hören Sie besonders gern?
Antwort (B): Ich höre gern Pop- und Rockbands, manchmal auch ruhige Klaviermusik am Abend.

• Lied? (Kandidat/in B):
Frage (B): Haben Sie ein Lieblingslied?
Antwort (A): Ja, es gibt ein fröhliches Sommerlied auf Deutsch, das mir immer sofort gute Laune macht.

• Radio? (Kandidat/in B):
Frage (B): Hören Sie zu Hause oder im Auto Radio?
Antwort (A): Ja, beim Autofahren und beim Frühstück läuft bei mir fast immer das Radio.

• Tanzen? (Kandidat/in B):
Frage (B): Tanzen Sie gern auf Partys oder in einem Kurs?
Antwort (A): Auf Geburtstagen und Hochzeiten tanze ich sehr gern mit Freunden!

• Singen? (Kandidat/in B):
Frage (B): Singen Sie manchmal zu Hause oder in einem Chor?
Antwort (A): Ich singe nur zu Hause beim Putzen oder im Auto laut mit, wenn niemand zuhört!`,
      dialogueEn: `• instrument? (Candidate A):
Question (A): Do you play a musical instrument?
Answer (B): As a child I played recorder a bit, and now I would like to learn guitar.

• concert? (Candidate A):
Question (A): When were you last at a concert?
Answer (B): Last summer at an open-air park concert—the atmosphere was fantastic!

• listening to music? (Candidate A):
Question (A): When do you enjoy listening to music most?
Answer (B): Every morning on the bus and often while cooking in the kitchen.

• musician? (Candidate A):
Question (A): Which musician or band do you like best?
Answer (B): Pop and rock bands, and sometimes calm piano music in the evening.

• song? (Candidate B):
Question (B): Do you have a favorite song?
Answer (A): Yes, an upbeat German summer song that always puts me in a good mood.

• radio? (Candidate B):
Question (B): Do you listen to the radio at home or in the car?
Answer (A): Almost always while driving and at breakfast.

• dancing? (Candidate B):
Question (B): Do you enjoy dancing at parties or in a class?
Answer (A): At birthdays and weddings I love dancing with friends!

• singing? (Candidate B):
Question (B): Do you ever sing at home or in a choir?
Answer (A): I only sing loudly along at home while cleaning or in the car!`,
    },
    teil2: {
      questionA: 'Was machen Sie mit Musik?',
      branchesA: ['im Auto hören?', 'im Konzert?', 'selbst spielen?', 'dazu tanzen?'],
      questionB: 'Welches Instrument möchten Sie lernen?',
      branchesB: ['Gitarre?', 'Klavier?', 'Geige?', 'Schlagzeug?'],
      phrasesDe: [
        'Im Auto und in der Bahn höre ich fast immer meine Lieblingslieder.',
        'Auf einem Live-Konzert ist die Musik viel intensiver als zu Hause.',
        'Ich spiele noch kein Instrument perfekt, aber ich möchte es üben.',
        'Zu schneller Musik tanze ich auf Festen sehr gern.',
        'Am liebsten möchte ich Gitarre oder Klavier lernen, weil man dazu singen kann.',
      ],
      phrasesEn: [
        'In the car and on the train I almost always listen to my favorite songs.',
        'At a live concert the music feels much more intense than at home.',
        'I do not play an instrument well yet, yet I want to practice.',
        'I enjoy dancing to upbeat music at celebrations.',
        'I would most like to learn guitar or piano because you can sing along.',
      ],
      speechDe: `• Prüfungsteilnehmer/in A — Was machen Sie mit Musik?:
Musik ist für mich jeden Tag wichtig. Wenn ich mit dem Auto zur Arbeit fahre, höre ich immer Musik im Radio oder über mein Handy, dann macht die Fahrt mehr Spaß.
Ein- bis zweimal im Jahr gehe ich gern auf ein Konzert, weil ich die Energie und die Live-Stimmung liebe.
Selbst spiele ich bis jetzt leider noch kein Instrument, möchte aber bald ein paar einfache Akkorde lernen. Und wenn am Wochenende eine Party ist, tanze ich sehr gern zu fröhlicher Musik!

• Prüfungsteilnehmer/in B — Welches Instrument möchten Sie lernen?:
Ich interessiere mich sehr für Musikinstrumente und überlege, bald Unterricht zu nehmen.
Am liebsten möchte ich Gitarre lernen, weil eine Gitarre nicht so teuer ist und man sie überallhin mitnehmen kann — zum Beispiel zum Picknick im Park.
Klavier finde ich vom Klang her auch wunderschön, aber ein Klavier braucht viel Platz in der Wohnung. Geige ist sehr schwer zu lernen, und ein Schlagzeug wäre leider viel zu laut für meine Nachbarn! Deshalb ist Gitarre mein Favorit.`,
      speechEn: `• Candidate A — What do you do with music?:
Music matters every day: I listen in the car while commuting, attend live concerts once or twice a year for the energy, want to start learning an instrument, and love dancing at weekend parties.

• Candidate B — Which instrument would you like to learn?:
I would most like to learn guitar because it is affordable and portable for park picnics. Piano sounds wonderful yet takes too much space, violin is very hard, and drums would be far too loud for my neighbors!`,
    },
    teil3: {
      situation:
        'Sie möchten zusammen einen Musik- oder Tanzkurs besuchen. Planen Sie den Kurs.',
      situationEn:
        'You would like to attend a music or dance course together. Plan the course.',
      promptSummary: 'Aufgabenblatt Teil 3: Einen Musik- oder Tanzkurs besuchen.',
      labelA: 'Prüfungsteilnehmer/in A',
      labelB: 'Prüfungsteilnehmer/in B',
      taskTitleA: 'Einen Musik- oder Tanzkurs besuchen',
      bulletsA: [
        'Welcher Kurs? (Gitarre, Klavier, Tanzen, Singen)',
        'Wann? (Abend oder Wochenende)',
        'Wo? (Musikschule oder zu Hause)',
        'Was mitbringen? (Instrument, bequeme Schuhe)',
        '...................?',
      ],
      taskTitleB: 'Einen Musik- oder Tanzkurs besuchen',
      bulletsB: [
        'Wie oft? (einmal oder zweimal pro Woche)',
        'Wie viel kostet es?',
        'Wer bezahlt?',
        'Was danach machen? (zusammen Kaffee trinken)',
        '...................?',
      ],
      bulletPointsSummary: [
        'A: Welcher Kurs?, Wann?, Wo?, Was mitbringen?',
        'B: Wie oft?, Kosten?, Wer bezahlt?, Was danach machen?',
      ],
      phrasesDe: [
        'Wollen wir zusammen einen Gitarrenkurs oder lieber einen Tanzkurs machen?',
        'Am besten passt es uns abends um 18:30 Uhr in der Musikschule.',
        'Einmal pro Woche am Mittwochabend reicht für den Anfang gut aus.',
        'Der Kurs kostet 40 Euro im Monat, und jeder bezahlt seinen Teil.',
        'Nach dem Unterricht können wir gegenüber noch zusammen einen Kaffee trinken!',
      ],
      phrasesEn: [
        'Shall we take a guitar course or a dance course together?',
        'Evening at 6:30 p.m. at the music school suits us best.',
        'Once a week on Wednesday evening is plenty to start with.',
        'The course costs 40 euros a month, and each person pays their share.',
        'After class we can grab a coffee together across the street!',
      ],
      dialogueDe: `A: Hallo! Wir wollten doch zusammen einen Musik- oder Tanzkurs machen! Welchen Kurs möchtest du besuchen — Gitarre oder Tanzen?
B: Ich fände einen Anfängerkurs für Gitarre super — oder hast du mehr Lust auf Tanzen?
A: Gitarre wollte ich auch schon immer lernen! Wann haben wir beide Zeit — abends unter der Woche oder am Wochenende?
B: Am Mittwochabend um 18:30 Uhr passt es mir prima, einmal pro Woche in der Musikschule im Zentrum!
A: Einverstanden! Was müssen wir mitbringen? Vielleicht eine geliehene Gitarre, ein Heft und einen Stift?
B: Ja! Weißt du, wie viel der Kurs kostet? Ungefähr 45 Euro pro Person im Monat, und natürlich bezahlt jeder selbst für sich.
A: Das ist fair! Und was machen wir nach dem Kurs um 19:30 Uhr? Wollen wir gegenüber noch schnell einen Kaffee oder Tee zusammen trinken?
B: Tolle Idee! Dann melde ich uns beide heute Nachmittag direkt an. Bis Mittwoch!`,
      dialogueEn: `A: Hello! We wanted to take a music or dance course together! Guitar or dancing?
B: A beginner guitar class sounds great—or do you prefer dancing?
A: I have always wanted to learn guitar too! Evening on a weekday or on the weekend?
B: Wednesday evening at 6:30 p.m. works great for me, once a week at the downtown music school!
A: Agreed! We can bring a borrowed guitar, a notebook, and a pen. How much does it cost?
B: About 45 euros per person per month, and each of us pays our own fee.
A: Fair! And after class at 7:30 p.m., shall we grab a quick coffee or tea across the street?
B: Great idea! I will sign us both up this afternoon. See you Wednesday!`,
    },
  }),
];
