import { ExamSet } from '../types/exam';
import { buildGoetheA2ExamSet } from './goetheA2Builder';

export const OSD_A2_EXAM_SETS_PART3: ExamSet[] = [
  // =========================================================================
  // SATZ 21: Kochen, Ernährung & Einen Kochkurs besuchen (Aufgabenblatt)
  // =========================================================================
  buildGoetheA2ExamSet({
    serialNumber: 'GOETHE-A2-SP-21',
    setTitleSuffix: 'Satz 21: Kochen & Kochkurs besuchen',
    theme: 'Essen & Kochen, Ernährung im Alltag, Gemeinsame Planung (Einen Kochkurs besuchen)',
    teil1: {
      cardsA: ['kochen?', 'Lieblingsessen?', 'Frühstück?', 'Rezept?'],
      cardsB: ['Restaurant?', 'Gemüse?', 'backen?', 'Getränk?'],
      phrasesDe: [
        'Kochen Sie zu Hause oft selbst oder essen Sie lieber im Restaurant?',
        'Was ist Ihr Lieblingsessen und wie oft essen Sie es?',
        'Was essen und trinken Sie normalerweise zum Frühstück?',
        'Wo finden Sie neue Rezepte zum Kochen oder Backen?',
        'Welches Gemüse oder Obst mögen Sie besonders gern?',
      ],
      phrasesEn: [
        'Do you cook yourself often at home or do you prefer eating at a restaurant?',
        'What is your favorite meal and how often do you eat it?',
        'What do you normally eat and drink for breakfast?',
        'Where do you find new recipes for cooking or baking?',
        'Which vegetables or fruits do you like especially?',
      ],
      dialogueDe: `• kochen? (Kandidat/in A):
Frage (A): Kochen Sie gern selbst und wie oft kochen Sie in der Woche?
Antwort (B): Ja, ich koche sehr gern! Ich koche fast jeden Abend nach der Arbeit etwas Schnelles mit Reis oder Nudeln.

• Lieblingsessen? (Kandidat/in A):
Frage (A): Was ist Ihr Lieblingsessen?
Antwort (B): Mein Lieblingsessen ist Spaghetti Bolognese mit einem frischen grünen Salat, weil das einfach lecker ist.

• Frühstück? (Kandidat/in A):
Frage (A): Was essen Sie morgens zum Frühstück?
Antwort (B): Unter der Woche esse ich meistens Müsli mit Joghurt und trinke eine große Tasse Kaffee.

• Rezept? (Kandidat/in A):
Frage (A): Wo finden Sie neue Rezepte, wenn Sie etwas Besonderes kochen wollen?
Antwort (B): Ich schaue oft Kochvideos im Internet an oder frage meine Mutter nach unseren alten Familienrezepten.

• Restaurant? (Kandidat/in B):
Frage (B): Gehen Sie am Wochenende manchmal ins Restaurant?
Antwort (A): Ja, ungefähr zweimal im Monat gehe ich mit Freunden zu einem Italiener oder in ein asiatisches Restaurant.

• Gemüse? (Kandidat/in B):
Frage (B): Welches Gemüse kaufen und essen Sie am liebsten?
Antwort (A): Ich esse am liebsten Tomaten, Paprika und Zucchini, weil ich sie für Pfannengerichte und Salate nutzen kann.

• backen? (Kandidat/in B):
Frage (B): Können Sie Kuchen oder Brot backen?
Antwort (A): Brot backe ich selten, aber am Sonntag backe ich manchmal einen Apfelkuchen für meine Familie.

• Getränk? (Kandidat/in B):
Frage (B): Was trinken Sie gern zu den Mahlzeiten?
Antwort (A): Beim Essen trinke ich meistens stilles Wasser oder manchmal eine Apfelschorle.`,
      dialogueEn: `• cooking? (Candidate A):
Question (A): Do you like cooking yourself and how often do you cook per week?
Answer (B): Yes, I love cooking! I cook something quick with rice or pasta almost every evening after work.

• favorite food? (Candidate A):
Question (A): What is your favorite food?
Answer (B): My favorite meal is spaghetti Bolognese with a fresh green salad because it is simply delicious.

• breakfast? (Candidate A):
Question (A): What do you eat for breakfast in the morning?
Answer (B): During the week I usually eat cereal with yogurt and drink a big cup of coffee.

• recipe? (Candidate A):
Question (A): Where do you find new recipes when you want to cook something special?
Answer (B): I often watch cooking videos online or ask my mother for our old family recipes.

• restaurant? (Candidate B):
Question (B): Do you sometimes go to a restaurant on the weekend?
Answer (A): Yes, about twice a month I go with friends to an Italian or Asian restaurant.

• vegetables? (Candidate B):
Question (B): Which vegetables do you like buying and eating best?
Answer (A): I like tomatoes, bell peppers, and zucchini best because I can use them for pan dishes and salads.

• baking? (Candidate B):
Question (B): Can you bake cake or bread?
Answer (A): I rarely bake bread, but on Sundays I sometimes bake an apple cake for my family.

• drink? (Candidate B):
Question (B): What do you like drinking with your meals?
Answer (A): With meals I mostly drink still water or sometimes apple juice spritzer.`,
    },
    teil2: {
      questionA: 'Wie ernähren Sie sich im Alltag?',
      branchesA: ['zu Hause kochen?', 'Fast Food?', 'viel Obst/Gemüse?', 'mit Freunden essen?'],
      questionB: 'Was kochen oder backen Sie am liebsten?',
      branchesB: ['einfache Gerichte?', 'etwas Süßes?', 'für Gäste kochen?', 'neue Rezepte lernen?'],
      phrasesDe: [
        'Unter der Woche versuche ich, gesund und frisch zu kochen.',
        'Fast Food esse ich nur selten, wenn ich wenig Zeit habe.',
        'Am Wochenende koche ich gern für Freunde ein schönes Abendessen.',
        'Ich möchte lernen, wie man asiatische oder italienische Gerichte richtig zubereitet.',
      ],
      phrasesEn: [
        'During the week I try to cook healthy and fresh meals.',
        'I only eat fast food rarely when I have little time.',
        'On weekends I enjoy cooking a nice dinner for friends.',
        'I would like to learn how to properly prepare Asian or Italian dishes.',
      ],
      speechDe: `Prüfungsteilnehmer/in A:
Ich versuche im Alltag, möglichst gesund zu essen. Unter der Woche koche ich abends oft selbst zu Hause, weil frisches Essen besser schmeckt als Fast Food. Fast Food hole ich mir nur, wenn ich lange arbeiten muss. Jeden Tag esse ich einen Apfel oder eine Banane und abends oft einen Salat mit viel Gemüse. Am Wochenende treffe ich gern Freunde zum gemeinsamen Kochen, weil das viel mehr Spaß macht als allein zu essen.

Prüfungsteilnehmer/in B:
Am liebsten koche ich schnelle und einfache Gerichte wie Gemüsesuppe oder Pasta mit frischen Tomaten. Wenn ich mehr Zeit habe, backe ich auch sehr gern etwas Süßes, zum Beispiel Schokoladenmuffins. Wenn Gäste kommen, bereite ich gern ein großes Essen mit Vorspeise und Nachtisch vor. Im Moment möchte ich gern neue Rezepte lernen, besonders asiatische oder vegetarische Gerichte.`,
      speechEn: `Candidate A:
In everyday life I try to eat as healthily as possible. During the week I often cook at home in the evening because fresh food tastes better than fast food. I only get fast food when I have to work late. Every day I eat an apple or a banana, and in the evening often a salad with lots of vegetables. On the weekend I like meeting friends to cook together because that is much more fun than eating alone.

Candidate B:
I like cooking quick and simple dishes best, such as vegetable soup or pasta with fresh tomatoes. When I have more time, I also enjoy baking something sweet, for example chocolate muffins. When guests come, I like preparing a big meal with a starter and dessert. At the moment I would like to learn new recipes, especially Asian or vegetarian dishes.`,
    },
    teil3: {
      situation:
        'Sie wollen zusammen einen Kochkurs besuchen. Planen Sie gemeinsam den Kurs.',
      situationEn:
        'You want to attend a cooking class together. Plan the course together.',
      promptSummary:
        'Aufgabenblatt: Einen Kochkurs besuchen (Welcher Kurs? Wann? Wo? Wie viel kostet er? Wer meldet uns an?)',
      labelA: 'Prüfungsteilnehmer/in A',
      taskTitleA: 'Einen Kochkurs besuchen',
      bulletsA: [
        'Welcher Kochkurs? (Italienisch, Asiatisch, Vegetarisch oder Backen)',
        'Wann? (Abend oder Wochenende)',
        'Wo? (Volkshochschule oder Kochschule)',
        'Was mitbringen? (Schürze, Dosen)',
        '...................?',
      ],
      labelB: 'Prüfungsteilnehmer/in B',
      taskTitleB: 'Einen Kochkurs besuchen',
      bulletsB: [
        'Wie oft oder wie lange? (ein Abend oder 4 Wochen)',
        'Wie viel darf der Kurs kosten?',
        'Wer meldet uns an?',
        'Wen danach zum Essen einladen?',
        '...................?',
      ],
      bulletPointsSummary: [
        'A: Welcher Kochkurs? · Wann? · Wo? · Was mitbringen? · ...?',
        'B: Wie oft/lange? · Kosten? · Anmeldung? · Gäste einladen? · ...?',
      ],
      phrasesDe: [
        'Welchen Kochkurs wollen wir machen — Italienisch oder Asiatisch?',
        'Ich finde einen italienischen oder vegetarischen Kurs am Samstag toll.',
        'Wie viel darf der Kurs pro Person kosten? Bis 45 Euro wäre gut.',
        'Sollen wir uns bei der Volkshochschule anmelden?',
        'Ich melde uns online an und bringe Dosen für das Essen mit!',
      ],
      phrasesEn: [
        'Which cooking course should we take — Italian or Asian?',
        'I think an Italian or vegetarian course on Saturday is great.',
        'How much may the course cost per person? Up to 45 euros would be good.',
        'Should we sign up at the community college?',
        'I will register us online and bring food containers for leftovers!',
      ],
      dialogueDe: `A: Hallo! Wir wollten doch zusammen einen Kochkurs besuchen. Welchen Kurs findest du am besten: Italienisch, Asiatisch, Vegetarisch oder Backen?
B: Ich würde sehr gern Italienisch oder Asiatisch kochen lernen! Ein Kurs am Samstagvormittag an der Volkshochschule wäre super.
A: Italienisch am Samstag passt mir auch perfekt! Wie lange dauert der Kurs — ein ganzer Nachmittag oder vier Abende?
B: Ein Tageskurs am Samstag für etwa 40 Euro pro Person ist ideal, weil wir unter der Woche oft arbeiten müssen.
A: Einverstanden! Sollen wir eine eigene Schürze und kleine Dosen mitbringen, falls etwas übrig bleibt?
B: Ja, gute Idee! Ich melde uns beide heute Abend online an. Wollen wir nächste Woche unsere Freunde einladen und für sie kochen?
A: Au ja, das machen wir! Ich schicke ihnen eine Nachricht. Bis Samstag!`,
      dialogueEn: `A: Hello! We wanted to take a cooking course together. Which course do you like best: Italian, Asian, vegetarian, or baking?
B: I would love to learn Italian or Asian cooking! A course on Saturday morning at the adult education center would be great.
A: Italian on Saturday suits me too! How long does it last — one full afternoon or four evenings?
B: A one-day Saturday course for around 40 euros per person is ideal since we have to work during the week.
A: Agreed! Should we bring our own apron and small containers in case there are leftovers?
B: Yes, good idea! I will register both of us online tonight. Should we invite our friends next week and cook for them?
A: Oh yes, let’s do that! I will message them. See you Saturday!`,
    },
  }),

  // =========================================================================
  // SATZ 22: Gesundheit & Alltag, Apotheke und Kaffee (12h-Terminkalender)
  // =========================================================================
  buildGoetheA2ExamSet({
    serialNumber: 'GOETHE-A2-SP-22',
    setTitleSuffix: 'Satz 22: Apotheke & Kaffee trinken',
    theme: 'Gesundheit & Erledigungen, Apotheke besuchen, Stündlicher Terminkalender (Samstag)',
    teil1: {
      cardsA: ['Apotheke?', 'Medikament?', 'Kopfschmerzen?', 'Krankenkasse?'],
      cardsB: ['Kaffee?', 'Samstag?', 'Sportstudio?', 'Kino?'],
      phrasesDe: [
        'Wie oft gehen Sie in die Apotheke?',
        'Welche Medikamente kaufen Sie manchmal ohne Rezept?',
        'Was machen Sie, wenn Sie Kopfschmerzen haben?',
        'Wie verbringen Sie normalerweise Ihren Samstag?',
        'Trinken Sie gern Kaffee in einem Café mit Freunden?',
      ],
      phrasesEn: [
        'How often do you go to the pharmacy?',
        'Which medicines do you sometimes buy without a prescription?',
        'What do you do when you have a headache?',
        'How do you normally spend your Saturday?',
        'Do you enjoy drinking coffee at a café with friends?',
      ],
      dialogueDe: `• Apotheke? (Kandidat/in A):
Frage (A): Gibt es in Ihrer Nähe eine gute Apotheke? Wann gehen Sie dorthin?
Antwort (B): Ja, direkt an der Ecke ist eine Apotheke. Ich gehe dorthin, wenn ich Halstabletten, Pflaster oder Vitamine brauche.

• Medikament? (Kandidat/in A):
Frage (A): Nehmen Sie oft Medikamente?
Antwort (B): Nein, zum Glück nur selten. Bei einer Erkältung trinke ich erst einmal viel Tee und schlafe viel.

• Kopfschmerzen? (Kandidat/in A):
Frage (A): Was hilft Ihnen, wenn Sie Kopfschmerzen haben?
Antwort (B): Wenn ich Kopfschmerzen habe, gehe ich kurz an die frische Luft und trinke ein großes Glas Wasser.

• Krankenkasse? (Kandidat/in A):
Frage (A): Haben Sie immer Ihre Krankenkassenkarte dabei?
Antwort (B): Ja, die Karte ist immer in meinem Portemonnaie, damit ich beim Arzt oder in der Apotheke keine Probleme habe.

• Kaffee? (Kandidat/in B):
Frage (B): Wann und wo trinken Sie am liebsten Ihren Kaffee?
Antwort (A): Morgens trinke ich Kaffee zu Hause, aber am Wochenende sitze ich gern mit Freunden in einem gemütlichen Café.

• Samstag? (Kandidat/in B):
Frage (B): Was machen Sie am Samstag am liebsten?
Antwort (A): Am Samstag schlafe ich gern lange aus, kaufe frische Brötchen ein und treffe nachmittags meine Familie oder Freunde.

• Sportstudio? (Kandidat/in B):
Frage (B): Gehen Sie ins Sportstudio oder machen Sie draußen Sport?
Antwort (A): Ich gehe zweimal pro Woche ins Fitnessstudio, weil ich dort auch bei schlechtem Wetter trainieren kann.

• Kino? (Kandidat/in B):
Frage (B): Wann waren Sie das letzte Mal im Kino?
Antwort (A): Vor zwei Wochen war ich mit Freunden im Kino und wir haben eine lustige Komödie gesehen.`,
      dialogueEn: `• pharmacy? (Candidate A):
Question (A): Is there a good pharmacy near you? When do you go there?
Answer (B): Yes, right on the corner there is a pharmacy. I go there when I need throat lozenges, plasters, or vitamins.

• medicine? (Candidate A):
Question (A): Do you take medicine often?
Answer (B): No, luckily only rarely. With a cold I first drink plenty of tea and sleep a lot.

• headache? (Candidate A):
Question (A): What helps you when you have a headache?
Answer (B): When I have a headache, I step out briefly for fresh air and drink a large glass of water.

• health insurance? (Candidate A):
Question (A): Do you always carry your health insurance card with you?
Answer (B): Yes, the card is always in my wallet so I have no trouble at the doctor or pharmacy.

• coffee? (Candidate B):
Question (B): When and where do you like drinking coffee best?
Answer (A): In the morning I drink coffee at home, but on weekends I enjoy sitting in a cozy café with friends.

• Saturday? (Candidate B):
Question (B): What do you enjoy doing most on Saturday?
Answer (A): On Saturday I like sleeping in, buying fresh bread rolls, and meeting family or friends in the afternoon.

• gym? (Candidate B):
Question (B): Do you go to a gym or do sports outdoors?
Answer (A): I go to the gym twice a week because I can train there even when the weather is bad.

• cinema? (Candidate B):
Question (B): When was the last time you went to the cinema?
Answer (A): Two weeks ago I went to the cinema with friends and we saw a funny comedy.`,
    },
    teil2: {
      questionA: 'Was machen Sie für Ihre Gesundheit?',
      branchesA: ['viel schlafen?', 'gesund essen?', 'Arztbesuche?', 'Bewegung / Spazieren?'],
      questionB: 'Wie sieht ein typischer Samstag bei Ihnen aus?',
      branchesB: ['ausschlafen?', 'Besorgungen machen?', 'Familie besuchen?', 'abends entspannen?'],
      phrasesDe: [
        'Um gesund zu bleiben, achte ich auf genug Schlaf und frisches Essen.',
        'Wenn ich mich krank fühle, gehe ich rechtzeitig zum Arzt.',
        'Am Samstag erledige ich zuerst meine Einkäufe in der Stadt.',
        'Danach genieße ich gern eine Pause bei Kaffee und Kuchen.',
      ],
      phrasesEn: [
        'To stay healthy, I pay attention to enough sleep and fresh food.',
        'When I feel ill, I go to the doctor in good time.',
        'On Saturday I first take care of my errands in town.',
        'Afterwards I like enjoying a break with coffee and cake.',
      ],
      speechDe: `Prüfungsteilnehmer/in A:
Für meine Gesundheit versuche ich, jede Nacht mindestens sieben bis acht Stunden zu schlafen. Außerdem koche ich oft mit frischem Gemüse und trinke jeden Tag zwei Liter Wasser. Zweimal im Jahr gehe ich zur Kontrolle zum Zahnarzt und bei einer starken Erkältung lasse ich mich von meiner Hausärztin untersuchen. Nach der Arbeit gehe ich abends oft eine halbe Stunde im Park spazieren, damit ich mich gut bewege.

Prüfungsteilnehmer/in B:
Mein typischer Samstag beginnt ganz ruhig: Ich schlafe meistens bis zehn Uhr aus und frühstücke gemütlich. Gegen Mittag erledige ich wichtige Besorgungen, zum Beispiel in der Apotheke oder im Supermarkt. Am Nachmittag besuche ich oft meine Oma oder meine Eltern zum Kaffee. Abends entspanne ich mich auf dem Sofa, schaue einen Film oder treffe meine Freunde im Kino.`,
      speechEn: `Candidate A:
For my health I try to sleep at least seven to eight hours every night. Also I often cook with fresh vegetables and drink two liters of water every day. Twice a year I go to the dentist for a check-up, and when I have a bad cold my family doctor examines me. After work in the evening I often take a half-hour walk in the park so I get good exercise.

Candidate B:
My typical Saturday starts very calmly: I usually sleep until ten o’clock and have a relaxed breakfast. Around noon I run important errands, for example at the pharmacy or supermarket. In the afternoon I often visit my grandma or parents for coffee. In the evening I relax on the sofa, watch a movie, or meet my friends at the cinema.`,
    },
    teil3: {
      situation:
        'Sie möchten am Samstag zusammen in die Apotheke gehen und danach einen Kaffee trinken. Wann haben Sie beide Zeit? Finden Sie einen Termin.',
      situationEn:
        'On Saturday you want to go to the pharmacy together and have coffee afterwards. When are both of you free? Find an appointment.',
      promptSummary:
        'Terminkalender Samstag, 5. Oktober (09.00–20.00): Gemeinsame freie Uhrzeit für Apotheke & Kaffee finden',
      labelA: 'Prüfungsteilnehmer/in A – Samstag, 5. Oktober',
      slotsA: [
        { zeit: '09.00', termin: '' },
        { zeit: '10.00', termin: 'ausschlafen' },
        { zeit: '11.00', termin: 'ausschlafen' },
        { zeit: '12.00', termin: 'Mittagessen mit Familie' },
        { zeit: '13.00', termin: 'Mittagessen mit Familie' },
        { zeit: '14.00', termin: '' },
        { zeit: '15.00', termin: '' },
        { zeit: '16.00', termin: 'Oma besuchen' },
        { zeit: '17.00', termin: 'Oma besuchen' },
        { zeit: '18.00', termin: '' },
        { zeit: '19.00', termin: '' },
        { zeit: '20.00', termin: '' },
      ],
      labelB: 'Prüfungsteilnehmer/in B – Samstag, 5. Oktober',
      slotsB: [
        { zeit: '09.00', termin: '' },
        { zeit: '10.00', termin: '' },
        { zeit: '11.00', termin: 'Sportstudio' },
        { zeit: '12.00', termin: 'Sportstudio' },
        { zeit: '13.00', termin: '' },
        { zeit: '14.00', termin: '' },
        { zeit: '15.00', termin: 'Einkaufen in der Stadt' },
        { zeit: '16.00', termin: 'Einkaufen in der Stadt' },
        { zeit: '17.00', termin: '' },
        { zeit: '18.00', termin: '' },
        { zeit: '19.00', termin: 'Kino mit Freunden' },
        { zeit: '20.00', termin: 'Kino mit Freunden' },
      ],
      bulletPointsSummary: [
        'Gemeinsam frei: 09.00 Uhr · 14.00 Uhr · 18.00 Uhr',
        'A besetzt: 10–11 ausschlafen, 12–13 Mittagessen, 16–17 Oma',
        'B besetzt: 11–12 Sportstudio, 15–16 Einkaufen, 19–20 Kino',
      ],
      phrasesDe: [
        'Wann haben Sie am Samstag Zeit für die Apotheke und einen Kaffee?',
        'Um 10 oder 11 Uhr kann ich leider nicht, da schlafe ich aus.',
        'Wie wäre es um 14 Uhr? Nein, um 15 Uhr muss ich einkaufen — aber eine Stunde geht!',
        'Oder passt Ihnen 18 Uhr? Um 18 Uhr hat die Apotheke noch offen.',
        'Perfekt! Treffen wir uns um 14.00 Uhr vor der Apotheke!',
      ],
      phrasesEn: [
        'When do you have time on Saturday for the pharmacy and a coffee?',
        'At 10 or 11 I unfortunately cannot, because I am sleeping in.',
        'How about at 2 PM? At 3 PM I have to go shopping — so one hour works!',
        'Or does 6 PM suit you? At 6 PM the pharmacy is still open.',
        'Perfect! Let us meet at 2:00 PM in front of the pharmacy!',
      ],
      dialogueDe: `A: Hallo! Wir möchten am Samstag zusammen in die Apotheke gehen und danach einen Kaffee trinken. Hast du um 9 Uhr schon Zeit?
B: Um 9 Uhr bin ich noch etwas müde. Wie sieht es bei dir um 13 Uhr aus?
A: Von 12 bis 14 Uhr esse ich leider mit meiner Familie zu Mittag. Aber ab 14 Uhr bin ich frei! Passt 14 Uhr bei dir?
B: Um 14 Uhr habe ich eine Stunde Zeit, um 15 Uhr gehe ich aber in der Stadt einkaufen. Oder hätten wir um 18 Uhr mehr Ruhe?
A: Um 18 Uhr habe ich auch frei! Aber da hat die Apotheke bald geschlossen, und um 19 Uhr gehst du doch bestimmt weg, oder?
B: Stimmt, um 19 Uhr gehe ich mit Freunden ins Kino! Dann ist 14.00 Uhr doch am besten — wir gehen schnell in die Apotheke und trinken danach gleich einen Kaffee!
A: Super, abgemacht! Samstag um 14.00 Uhr vor der Bahnhofsapotheke!`,
      dialogueEn: `A: Hello! We want to go to the pharmacy together on Saturday and drink coffee afterwards. Do you already have time at 9 AM?
B: At 9 AM I am still a bit tired. How does 1 PM look for you?
A: From 12 to 2 PM I am unfortunately having lunch with my family. But from 2 PM I am free! Does 2 PM suit you?
B: At 2 PM I have one hour free, though at 3 PM I am shopping in town. Or would we have more calm at 6 PM?
A: At 6 PM I am free too! But the pharmacy closes soon then, and at 7 PM you might have plans, right?
B: True, at 7 PM I am going to the cinema with friends! Then 2:00 PM is best — we go quickly to the pharmacy and right after drink coffee!
A: Great, agreed! Saturday at 2:00 PM outside the station pharmacy!`,
    },
  }),

  // =========================================================================
  // SATZ 23: Zugreise & Öffentliche Verkehrsmittel (Aufgabenblatt)
  // =========================================================================
  buildGoetheA2ExamSet({
    serialNumber: 'GOETHE-A2-SP-23',
    setTitleSuffix: 'Satz 23: Zugreise planen',
    theme: 'Verkehrsmittel & Bahnreisen, Unterwegs sein, Gemeinsame Planung (Eine Zugreise)',
    teil1: {
      cardsA: ['Zug?', 'Fahrkarte?', 'Bahnhof?', 'Verspätung?'],
      cardsB: ['Koffer?', 'Fensterplatz?', 'App?', 'Sitzplatz?'],
      phrasesDe: [
        'Fahren Sie oft mit dem Zug oder lieber mit dem Auto?',
        'Wo kaufen Sie normalerweise Ihre Fahrkarten — am Automat oder per App?',
        'Wie kommen Sie von Ihrer Wohnung zum Hauptbahnhof?',
        'Was nehmen Sie auf eine längere Zugfahrt mit?',
        'Sitzen Sie im Zug lieber am Fenster oder am Gang?',
      ],
      phrasesEn: [
        'Do you travel by train often or prefer traveling by car?',
        'Where do you normally buy your tickets — at the machine or via an app?',
        'How do you get from your apartment to the main train station?',
        'What do you take along on a longer train ride?',
        'Do you prefer sitting by the window or on the aisle in the train?',
      ],
      dialogueDe: `• Zug? (Kandidat/in A):
Frage (A): Fahren Sie gern mit dem Zug?
Antwort (B): Ja, ich fahre sehr gern Zug, weil ich während der Fahrt lesen, Musik hören oder aus dem Fenster schauen kann.

• Fahrkarte? (Kandidat/in A):
Frage (A): Wie kaufen Sie meistens Ihre Zugfahrkarte?
Antwort (B): Ich buche meine Fahrkarte fast immer online über die Bahn-App, weil das schnell geht und oft günstiger ist.

• Bahnhof? (Kandidat/in A):
Frage (A): Wie weit ist der Bahnhof von Ihrer Wohnung entfernt?
Antwort (B): Mit der Straßenbahn brauche ich nur zehn Minuten bis zum Hauptbahnhof.

• Verspätung? (Kandidat/in A):
Frage (A): Hatten Sie schon einmal eine große Verspätung mit der Bahn?
Antwort (B): Ja, im Winter hatte mein Zug wegen Schnee eine Stunde Verspätung. Zum Glück hatte ich ein gutes Buch dabei.

• Koffer? (Kandidat/in B):
Frage (B): Nehmen Sie für ein Wochenende lieber einen Koffer oder einen Rucksack mit?
Antwort (A): Für zwei oder drei Tage reicht mir ein großer Rucksack, weil man damit im Bahnhof viel schneller laufen kann.

• Fensterplatz? (Kandidat/in B):
Frage (B): Mögen Sie im Zug lieber einen Fensterplatz?
Antwort (A): Ja, unbedingt! Am Fenster kann ich die Landschaft sehen und mich gut anlehnen.

• App? (Kandidat/in B):
Frage (B): Welche App benutzen Sie für Ihre Reisen?
Antwort (A): Ich benutze die DB-Navigator-App für Zugzeiten und eine Karten-App für Wege in fremden Städten.

• Sitzplatz? (Kandidat/in B):
Frage (B): Reservieren Sie immer einen Sitzplatz im ICE?
Antwort (A): Wenn ich am Freitag oder Sonntag fahre, reserviere ich immer einen Platz, weil die Züge dann oft sehr voll sind.`,
      dialogueEn: `• train? (Candidate A):
Question (A): Do you enjoy traveling by train?
Answer (B): Yes, I love traveling by train because during the ride I can read, listen to music, or look out the window.

• ticket? (Candidate A):
Question (A): How do you usually buy your train ticket?
Answer (B): I almost always book my ticket online via the railway app because it is fast and often cheaper.

• train station? (Candidate A):
Question (A): How far is the train station from your apartment?
Answer (B): By tram it only takes me ten minutes to get to the main station.

• delay? (Candidate A):
Question (A): Have you ever had a big delay on the train?
Answer (B): Yes, in winter my train had a one-hour delay because of snow. Luckily I had a good book with me.

• suitcase? (Candidate B):
Question (B): For a weekend do you prefer taking a suitcase or a backpack?
Answer (A): For two or three days a large backpack is enough for me because you can walk much faster with it at the station.

• window seat? (Candidate B):
Question (B): Do you prefer a window seat on the train?
Answer (A): Yes, definitely! By the window I can see the landscape and lean comfortably.

• app? (Candidate B):
Question (B): Which app do you use for your trips?
Answer (A): I use the DB Navigator app for train times and a map app for routes in unfamiliar cities.

• seat? (Candidate B):
Question (B): Do you always reserve a seat on the ICE train?
Answer (A): When I travel on Friday or Sunday, I always reserve a seat because the trains are often very full then.`,
    },
    teil2: {
      questionA: 'Wie fahren Sie am liebsten in eine andere Stadt?',
      branchesA: ['mit dem Zug?', 'mit dem Auto?', 'mit dem Fernbus?', 'Kosten und Zeit?'],
      questionB: 'Was machen Sie während einer langen Fahrt?',
      branchesB: ['lesen oder lernen?', 'Musik / Podcasts?', 'Proviant essen?', 'mit Nachbarn sprechen?'],
      phrasesDe: [
        'Für mittlere Strecken nehme ich am liebsten den Schnellzug.',
        'Ein Fernbus ist zwar billiger, dauert aber meistens viel länger.',
        'Während der Fahrt höre ich gern Podcasts oder lese ein Buch.',
        'Ich nehme immer Wasser, Obst und belegte Brötchen mit.',
      ],
      phrasesEn: [
        'For medium distances I prefer taking the fast train.',
        'A long-distance bus is cheaper, though it usually takes much longer.',
        'During the ride I enjoy listening to podcasts or reading a book.',
        'I always bring water, fruit, and sandwiches with me.',
      ],
      speechDe: `Prüfungsteilnehmer/in A:
Wenn ich in eine andere Stadt reise, fahre ich meistens mit dem Zug, weil das entspannt ist und man keinen Stau hat. Früher bin ich manchmal mit dem Fernbus gefahren, weil das Ticket günstiger war, aber im Zug hat man mehr Platz für die Beine. Ein Auto brauche ich in großen Städten nicht, da der Zug direkt im Zentrum ankommt und man keinen Parkplatz suchen muss. Wenn ich früh buche, sind die Kosten auch sehr fair.

Prüfungsteilnehmer/in B:
Während einer längeren Zugfahrt wird mir nie langweilig. Am Anfang lese ich oft ein spannendes Buch oder lerne ein paar deutsche Vokabeln. Später höre ich gern ruhige Musik oder einen interessanten Podcast über Reisen. Für unterwegs nehme ich immer selbst gemachten Proviant mit, zum Beispiel Käsebrötchen und Weintrauben, weil das Essen im Zugrestaurant ziemlich teuer ist. Manchmal komme ich auch nett mit anderen Reisenden ins Gespräch.`,
      speechEn: `Candidate A:
When I travel to another city, I mostly go by train because it is relaxing and there are no traffic jams. In the past I sometimes took a long-distance bus because the ticket was cheaper, but on the train you have more legroom. I do not need a car in big cities since the train arrives right in the city center and you do not have to look for parking. If I book early, the costs are very fair too.

Candidate B:
During a longer train ride I never get bored. At the beginning I often read an exciting book or study a few German vocabulary words. Later I like listening to calm music or an interesting travel podcast. For the trip I always bring homemade snacks such as cheese rolls and grapes because food in the dining car is quite expensive. Sometimes I also have nice chats with other passengers.`,
    },
    teil3: {
      situation:
        'Sie möchten am Wochenende zusammen eine Reise mit dem Zug machen. Planen Sie gemeinsam die Reise.',
      situationEn:
        'On the weekend you want to take a trip by train together. Plan the trip together.',
      promptSummary:
        'Aufgabenblatt: Eine Zugreise (Wohin? Wann? Fahrkarten? Klasse? Rückfahrt? Übernachtung?)',
      labelA: 'Prüfungsteilnehmer/in A',
      taskTitleA: 'Eine Zugreise',
      bulletsA: [
        'Wohin fahren? (z. B. Berlin, München)',
        'Wann losfahren? (morgens / nachmittags)',
        'Wer kauft die Fahrkarten?',
        'Was zum Essen mitnehmen?',
        '...................?',
      ],
      labelB: 'Prüfungsteilnehmer/in B',
      taskTitleB: 'Eine Zugreise',
      bulletsB: [
        'Erste oder zweite Klasse?',
        'Ein Ticket mit Rückfahrt?',
        'Ein Buch oder Musik mitnehmen?',
        'Am Zielort: Hotel oder Freunde?',
        '...................?',
      ],
      bulletPointsSummary: [
        'A: Wohin? · Wann losfahren? · Fahrkarten? · Essen mitnehmen? · ...?',
        'B: 1. oder 2. Klasse? · Rückfahrt? · Buch/Musik? · Hotel/Freunde? · ...?',
      ],
      phrasesDe: [
        'Wohin sollen wir am Wochenende fahren — nach München oder nach Berlin?',
        'Wollen wir am Samstagmorgen um 8 Uhr losfahren?',
        'Zweite Klasse reicht uns völlig, dann sparen wir Geld.',
        'Buchen wir gleich Hin- und Rückfahrt zusammen?',
        'Ich kaufe die Tickets in der App und bringe Brötchen und Äpfel mit!',
      ],
      phrasesEn: [
        'Where should we travel this weekend — to Munich or to Berlin?',
        'Shall we leave on Saturday morning at 8 AM?',
        'Second class is completely fine for us, then we save money.',
        'Should we book the outbound and return trip together right away?',
        'I will buy the tickets in the app and bring sandwiches and apples!',
      ],
      dialogueDe: `A: Hallo! Schön, dass wir am Wochenende zusammen eine Zugreise machen. Wohin möchtest du fahren — nach München oder nach Berlin?
B: Ich war noch nie in München! Fahren wir nach München? Am besten fahren wir am Samstag schon früh morgens um 8 Uhr los.
A: Einverstanden! Soll ich gleich die Fahrkarten kaufen? Wir nehmen die zweite Klasse und ein Ticket mit Rückfahrt am Sonntagabend, oder?
B: Ja, zweite Klasse mit Hin- und Rückfahrt ist am günstigsten! Wo wollen wir in München übernachten — im Hotel oder bei Freunden?
A: Meine Cousine wohnt leider nicht mehr dort, also nehmen wir am besten ein günstiges Hotel in der Nähe vom Bahnhof.
B: Gute Idee! Für die Zugfahrt nehme ich mein Buch und Kopfhörer für Musik mit. Was essen wir unterwegs?
A: Ich mache Käsebrötchen und nehme Obst und Wasser für uns mit. Dann treffen wir uns am Samstag um 7:45 Uhr am Gleis!`,
      dialogueEn: `A: Hello! Nice that we are taking a train trip together this weekend. Where would you like to go — Munich or Berlin?
B: I have never been to Munich! Shall we go to Munich? Best if we leave early Saturday morning at 8 AM.
A: Agreed! Should I buy the tickets right away? Let’s take second class and a round-trip ticket returning Sunday evening, right?
B: Yes, second class with round-trip is cheapest! Where should we stay in Munich — at a hotel or with friends?
A: My cousin doesn’t live there anymore unfortunately, so let’s book an affordable hotel near the station.
B: Good idea! For the train ride I will bring my book and headphones for music. What shall we eat on the way?
A: I will make cheese rolls and bring fruit and water for us. Then we meet Saturday at 7:45 AM at the platform!`,
    },
  }),

  // =========================================================================
  // SATZ 24: Wochenende im Grünen & Picknick am See (12h-Terminkalender)
  // =========================================================================
  buildGoetheA2ExamSet({
    serialNumber: 'GOETHE-A2-SP-24',
    setTitleSuffix: 'Satz 24: Picknick & Bootsfahrt am Sonntag',
    theme: 'Sommer, Natur & Freizeit im Park, Stündlicher Terminkalender (Sonntag, 18. August)',
    teil1: {
      cardsA: ['Wetter?', 'Sonntag?', 'See?', 'Sonnencreme?'],
      cardsB: ['Frühstück?', 'Salat?', 'Decke?', 'Supermarkt?'],
      phrasesDe: [
        'Was machen Sie im Sommer am liebsten, wenn das Wetter schön ist?',
        'Gehen Sie am Sonntag gern an einen See oder in den Park?',
        'Was essen Sie gern bei einem Picknick im Grünen?',
        'Wann frühstücken Sie am Sonntag normalerweise?',
        'Kaufen Sie am Samstag für das ganze Wochenende ein?',
      ],
      phrasesEn: [
        'What do you like doing most in summer when the weather is nice?',
        'Do you enjoy going to a lake or park on Sunday?',
        'What do you like eating on a picnic outdoors?',
        'When do you normally have breakfast on Sunday?',
        'Do you shop on Saturday for the whole weekend?',
      ],
      dialogueDe: `• Wetter? (Kandidat/in A):
Frage (A): Was machen Sie gern, wenn im August warmes und sonniges Wetter ist?
Antwort (B): Bei schönem Wetter bin ich fast den ganzen Tag draußen — ich gehe schwimmen oder treffe Freunde im Park.

• Sonntag? (Kandidat/in A):
Frage (A): Wie verbringen Sie normalerweise Ihren Sonntag?
Antwort (B): Sonntags frühstücke ich in Ruhe, mache einen langen Spaziergang und esse abends mit meiner Familie.

• See? (Kandidat/in A):
Frage (A): Gibt es in Ihrer Stadt einen schönen See zum Baden?
Antwort (B): Ja, zwanzig Minuten mit dem Fahrrad gibt es einen großen See mit einer Wiese und kleinen Booten.

• Sonnencreme? (Kandidat/in A):
Frage (A): Woran müssen Sie im Sommer draußen immer denken?
Antwort (B): Ich nehme immer eine Sonnenbrille, Sonnencreme und genug kaltes Wasser mit.

• Frühstück? (Kandidat/in B):
Frage (B): Frühstücken Sie am Wochenende spät oder früh?
Antwort (A): Am Sonntag frühstücke ich meistens erst um 10 Uhr mit frischen Brötchen, Ei und Orangensaft.

• Salat? (Kandidat/in B):
Frage (B): Welchen Salat machen Sie gern für ein Picknick?
Antwort (A): Ich mache sehr gern einen Nudelsalat mit Tomaten, Gurke und Mozzarella, weil er nicht warm sein muss.

• Decke? (Kandidat/in B):
Frage (B): Haben Sie eine große Picknickdecke zu Hause?
Antwort (A): Ja, meine Decke ist groß genug für vier Personen und von unten wasserdicht.

• Supermarkt? (Kandidat/in B):
Frage (B): Kaufen Sie Getränke und Snacks im Supermarkt oder auf dem Markt?
Antwort (A): Getränke kaufe ich im Supermarkt, aber frische Erdbeeren und Melonen hole ich lieber auf dem Wochenmarkt.`,
      dialogueEn: `• weather? (Candidate A):
Question (A): What do you like doing when the weather is warm and sunny in August?
Answer (B): In nice weather I stay outside almost all day — I go swimming or meet friends in the park.

• Sunday? (Candidate A):
Question (A): How do you normally spend your Sunday?
Answer (B): On Sundays I have a calm breakfast, go for a long walk, and have dinner with my family.

• lake? (Candidate A):
Question (A): Is there a nice lake for swimming in your city?
Answer (B): Yes, twenty minutes by bicycle there is a big lake with a lawn and small boats.

• sunscreen? (Candidate A):
Question (A): What do you always have to remember outdoors in summer?
Answer (B): I always take sunglasses, sunscreen, and enough cold water.

• breakfast? (Candidate B):
Question (B): Do you eat breakfast late or early on the weekend?
Answer (A): On Sunday I usually have breakfast only around 10 AM with fresh rolls, an egg, and orange juice.

• salad? (Candidate B):
Question (B): Which salad do you like making for a picnic?
Answer (A): I really like making a pasta salad with tomatoes, cucumber, and mozzarella because it does not have to stay warm.

• blanket? (Candidate B):
Question (B): Do you have a big picnic blanket at home?
Answer (A): Yes, my blanket is big enough for four people and waterproof underneath.

• supermarket? (Candidate B):
Question (B): Do you buy drinks and snacks at the supermarket or at the market?
Answer (A): I buy drinks at the supermarket, but I prefer getting fresh strawberries and melons at the weekly market.`,
    },
    teil2: {
      questionA: 'Was machen Sie gern im Sommer draußen?',
      branchesA: ['im Park liegen?', 'schwimmen gehen?', 'Picknick mit Freunden?', 'Eis essen?'],
      questionB: 'Wie bereiten Sie ein schönes Picknick vor?',
      branchesB: ['Essen kochen?', 'Getränke kühlen?', 'Spiele mitnehmen?', 'einen guten Platz suchen?'],
      phrasesDe: [
        'Im Sommer sitze ich nachmittags am liebsten auf einer Wiese im Park.',
        'Für ein gutes Picknick brauchen wir leichtes Essen wie Obst, Käse und Salat.',
        'Vergessen wir nicht Becher, Servietten und eine große Decke.',
        'Am Nachmittag ist es im Schatten unter den Bäumen besonders angenehm.',
      ],
      phrasesEn: [
        'In summer I prefer sitting on a meadow in the park in the afternoon.',
        'For a good picnic we need light food like fruit, cheese, and salad.',
        'Let us not forget cups, napkins, and a big blanket.',
        'In the afternoon it is especially pleasant in the shade under the trees.',
      ],
      speechDe: `Prüfungsteilnehmer/in A:
Im Sommer verbringe ich fast meine ganze Freizeit im Freien. Wenn die Sonne scheint, gehe ich oft mit meinem Buch in den Park und lege mich auf die Wiese. An heißen Tagen fahre ich gern mit Freunden an den See zum Schwimmen. Am Wochenende machen wir auch oft ein Picknick mit Musik und kühlen Getränken. Auf dem Heimweg kaufen wir uns meistens noch ein großes Schokoladen- oder Erdbeereis.

Prüfungsteilnehmer/in B:
Wenn ich ein Picknick vorbereite, koche ich am Abend vorher einen Kartoffel- oder Nudelsalat und schneide viel Obst klein. Die Getränke stelle ich über Nacht in den Kühlschrank, damit sie am nächsten Tag schön kalt sind. Außerdem packe ich ein Kartenspiel oder einen Ball ein, damit es uns nicht langweilig wird. Im Park suchen wir dann einen ruhigen Platz halb in der Sonne und halb im Schatten.`,
      speechEn: `Candidate A:
In summer I spend almost all my free time outdoors. When the sun shines, I often go to the park with my book and lie on the grass. On hot days I enjoy cycling to the lake with friends for swimming. On weekends we also often have a picnic with music and cool drinks. On the way home we usually buy a large chocolate or strawberry ice cream.

Candidate B:
When I prepare a picnic, the evening before I make a potato or pasta salad and slice lots of fruit. I put the drinks in the fridge overnight so they stay nicely cold the next day. I also pack a deck of cards or a ball so we do not get bored. In the park we then look for a quiet spot half in the sun and half in the shade.`,
    },
    teil3: {
      situation:
        'Das Wetter am Sonntag ist sehr schön. Sie möchten zusammen ein Picknick und eine kurze Bootsfahrt im Schlosspark machen. Wann haben Sie beide Zeit? Finden Sie einen Termin.',
      situationEn:
        'The weather on Sunday is very nice. You want to have a picnic and a short boat ride in the palace park together. When are both of you free? Find an appointment.',
      promptSummary:
        'Terminkalender Sonntag, 18. August (09.00–20.00): Gemeinsamen Termin im Schlosspark finden',
      labelA: 'Prüfungsteilnehmer/in A – Sonntag, 18. August',
      slotsA: [
        { zeit: '09.00', termin: '' },
        { zeit: '10.00', termin: 'Frühstück zu Hause' },
        { zeit: '11.00', termin: 'Frühstück zu Hause' },
        { zeit: '12.00', termin: 'Fahrradtour mit Bruder' },
        { zeit: '13.00', termin: 'Fahrradtour mit Bruder' },
        { zeit: '14.00', termin: 'Videotelefonat mit Eltern' },
        { zeit: '15.00', termin: '' },
        { zeit: '16.00', termin: '' },
        { zeit: '17.00', termin: '' },
        { zeit: '18.00', termin: 'Abendessen mit Familie' },
        { zeit: '19.00', termin: 'Abendessen mit Familie' },
        { zeit: '20.00', termin: '' },
      ],
      labelB: 'Prüfungsteilnehmer/in B – Sonntag, 18. August',
      slotsB: [
        { zeit: '09.00', termin: '' },
        { zeit: '10.00', termin: 'Laufen im Park' },
        { zeit: '11.00', termin: 'Wäsche waschen & aufräumen' },
        { zeit: '12.00', termin: 'Wäsche waschen & aufräumen' },
        { zeit: '13.00', termin: 'Mittagessen bei Tante' },
        { zeit: '14.00', termin: 'Mittagessen bei Tante' },
        { zeit: '15.00', termin: '' },
        { zeit: '16.00', termin: '' },
        { zeit: '17.00', termin: 'Deutsch-Hausaufgaben' },
        { zeit: '18.00', termin: 'Deutsch-Hausaufgaben' },
        { zeit: '19.00', termin: 'fernsehen' },
        { zeit: '20.00', termin: 'fernsehen' },
      ],
      bulletPointsSummary: [
        'Gemeinsam frei: 09.00 Uhr (kurz) · 15.00–17.00 Uhr (2 volle Stunden)',
        'A besetzt: 10–11 Frühstück, 12–13 Fahrradtour, 14 Telefonat, 18–19 Abendessen',
        'B besetzt: 10 Laufen, 11–12 Wäsche, 13–14 Tante, 17–18 Hausaufgaben, 19–20 TV',
      ],
      phrasesDe: [
        'Wann passt es dir am Sonntag für unser Picknick im Schlosspark?',
        'Von 10 bis 14 Uhr bin ich leider verplant — zuerst Frühstück, dann Fahrradtour.',
        'Wie wäre es am Nachmittag ab 15.00 Uhr?',
        'Ja! Von 15.00 bis 17.00 Uhr habe ich zwei Stunden Zeit.',
        'Super, um 15.00 Uhr treffen wir uns am Parkeingang!',
      ],
      phrasesEn: [
        'When does Sunday work for you for our picnic in the palace park?',
        'From 10 AM to 2 PM I am unfortunately booked — first breakfast, then bike tour.',
        'How about in the afternoon starting at 3:00 PM?',
        'Yes! From 3:00 to 5:00 PM I have two hours free.',
        'Great, at 3:00 PM we meet at the park entrance!',
      ],
      dialogueDe: `A: Hallo! Am Sonntag wird das Wetter super schön. Wann wollen wir unser Picknick und die Bootsfahrt im Schlosspark machen?
B: Um 9 Uhr bin ich noch nicht ganz wach, und von 10 bis 15 Uhr habe ich Sport, Hausarbeit und Mittagessen bei meiner Tante. Wie sieht es bei dir ab 15 Uhr aus?
A: Von 12 bis 15 Uhr mache ich auch erst eine Fahrradtour und telefoniere mit meinen Eltern. Aber ab 15.00 Uhr habe ich komplett frei!
B: Klasse! Ich muss erst um 17.00 Uhr wieder zu Hause sein und meine Deutsch-Hausaufgaben machen. Dann passt 15.00 bis 17.00 Uhr doch perfekt!
A: Genau, zwei Stunden reichen super für ein Picknick auf der Wiese und eine kleine Bootsfahrt. Ich bringe die Decke und Limonade mit!
B: Und ich mache Sandwiches und bringe frische Erdbeeren mit. Bis Sonntag um 15.00 Uhr am Schlosspark!`,
      dialogueEn: `A: Hello! On Sunday the weather will be super nice. When do we want to have our picnic and boat ride in the palace park?
B: At 9 AM I am not fully awake yet, and from 10 AM to 3 PM I have sports, chores, and lunch at my aunt’s. How does from 3 PM onward look for you?
A: From 12 to 3 PM I also first go on a bike ride and call my parents. But from 3:00 PM on I am completely free!
B: Awesome! I only have to be back home at 5:00 PM to do my German homework. Then 3:00 to 5:00 PM fits perfectly!
A: Exactly, two hours are plenty for a picnic on the meadow and a short boat ride. I’ll bring the blanket and lemonade!
B: And I’ll make sandwiches and bring fresh strawberries. See you Sunday at 3:00 PM at the palace park!`,
    },
  }),

  // =========================================================================
  // SATZ 25: Ein neues Möbelstück für das Wohnzimmer kaufen (Aufgabenblatt)
  // =========================================================================
  buildGoetheA2ExamSet({
    serialNumber: 'GOETHE-A2-SP-25',
    setTitleSuffix: 'Satz 25: Neues Möbelstück kaufen',
    theme: 'Wohnen & Einrichtung, Möbelkauf, Gemeinsame Planung (Ein neues Möbelstück kaufen)',
    teil1: {
      cardsA: ['Wohnzimmer?', 'Sofa?', 'Farbe?', 'Teppich?'],
      cardsB: ['Möbelhaus?', 'Lampe?', 'Transport?', 'Secondhand?'],
      phrasesDe: [
        'Wie ist Ihr Wohnzimmer eingerichtet und welches Möbelstück gefällt Ihnen am besten?',
        'Welche Farben mögen Sie bei Möbeln in Ihrer Wohnung?',
        'Kaufen Sie Möbel lieber neu im Möbelhaus oder gebraucht (Secondhand)?',
        'Wie transportieren Sie große Möbel nach dem Einkauf nach Hause?',
        'Wie wichtig sind schöne Lampen für ein gemütliches Zimmer?',
      ],
      phrasesEn: [
        'How is your living room furnished and which piece of furniture do you like best?',
        'Which colors do you like for furniture in your apartment?',
        'Do you prefer buying furniture new at a furniture store or secondhand?',
        'How do you transport large furniture home after shopping?',
        'How important are nice lamps for a cozy room?',
      ],
      dialogueDe: `• Wohnzimmer? (Kandidat/in A):
Frage (A): Wie sieht Ihr Wohnzimmer aus und was steht darin?
Antwort (B): Mein Wohnzimmer ist hell und hat ein graues Sofa, einen kleinen Holztisch und ein großes Bücherregal.

• Sofa? (Kandidat/in A):
Frage (A): Wie alt ist Ihr Sofa und sitzen Sie bequem darauf?
Antwort (B): Ich habe das Sofa vor zwei Jahren gekauft. Es ist sehr weich und gemütlich, perfekt zum Lesen oder Fernsehen.

• Farbe? (Kandidat/in A):
Frage (A): Welche Farben passen in Ihrer Wohnung am besten?
Antwort (B): Ich mag helle Farben wie Weiß, Beige und Naturholz, weil das Zimmer dadurch größer aussieht.

• Teppich? (Kandidat/in A):
Frage (A): Haben Sie einen Teppich im Wohnzimmer?
Antwort (B): Ja, unter dem Couchtisch liegt ein weicher blauer Teppich, der im Winter die Füße warm hält.

• Möbelhaus? (Kandidat/in B):
Frage (B): Gehen Sie gern durch ein großes Möbelhaus bummeln?
Antwort (A): Ja, sehr gern! Ich hole mir dort viele Ideen für meine Wohnung und esse danach manchmal eine Kleinigkeit im Restaurant.

• Lampe? (Kandidat/in B):
Frage (B): Welche Lampen mögen Sie für Ihr Zimmer?
Antwort (A): Ich mag warmes Licht und habe neben dem Sessel eine große Stehlampe zum Lesen.

• Transport? (Kandidat/in B):
Frage (B): Wie bringen Sie schwere Möbel nach Hause?
Antwort (A): Wenn es nicht in das Auto von einem Freund passt, bestelle ich die Lieferung direkt nach Hause.

• Secondhand? (Kandidat/in B):
Frage (B): Haben Sie schon einmal ein gebrauchtes Möbelstück gekauft?
Antwort (A): Ja, meinen Esstisch aus Holz habe ich günstig über eine Kleinanzeige gekauft. Er sieht fast wie neu aus.`,
      dialogueEn: `• living room? (Candidate A):
Question (A): What does your living room look like and what is in it?
Answer (B): My living room is bright and has a gray sofa, a small wooden table, and a large bookshelf.

• sofa? (Candidate A):
Question (A): How old is your sofa and is it comfortable to sit on?
Answer (B): I bought the sofa two years ago. It is very soft and cozy, perfect for reading or watching TV.

• color? (Candidate A):
Question (A): Which colors fit best in your apartment?
Answer (B): I like bright colors such as white, beige, and natural wood because they make the room look larger.

• rug? (Candidate A):
Question (A): Do you have a rug in your living room?
Answer (B): Yes, under the coffee table there is a soft blue rug that keeps feet warm in winter.

• furniture store? (Candidate B):
Question (B): Do you enjoy browsing through a large furniture store?
Answer (A): Yes, very much! I get lots of ideas for my apartment there and sometimes grab a bite in the restaurant afterwards.

• lamp? (Candidate B):
Question (B): Which lamps do you like for your room?
Answer (A): I like warm light and have a tall floor lamp next to my armchair for reading.

• transport? (Candidate B):
Question (B): How do you bring heavy furniture home?
Answer (A): If it does not fit in a friend’s car, I order direct home delivery.

• secondhand? (Candidate B):
Question (B): Have you ever bought a secondhand piece of furniture?
Answer (A): Yes, I bought my wooden dining table cheaply via classified ads. It looks almost like new.`,
    },
    teil2: {
      questionA: 'Wie möchten Sie Ihre Wohnung am liebsten einrichten?',
      branchesA: ['gemütlich / modern?', 'helle Farben?', 'Pflanzen und Bilder?', 'praktische Möbel?'],
      questionB: 'Wie kaufen Sie neue Möbel ein?',
      branchesB: ['Preise vergleichen?', 'im Geschäft testen?', 'online bestellen?', 'selbst abholen?'],
      phrasesDe: [
        'Mir ist wichtig, dass meine Wohnung gemütlich und nicht zu voll ist.',
        'Grüne Pflanzen und ein paar Familienfotos machen jedes Zimmer schön.',
        'Vor dem Kauf vergleiche ich Preise im Internet und probiere das Sofa im Laden aus.',
        'Bei kleineren Möbeln hole ich alles selbst ab und baue es mit Freunden auf.',
      ],
      phrasesEn: [
        'It is important to me that my apartment is cozy and not too crowded.',
        'Green plants and a few family photos make every room look nice.',
        'Before buying I compare prices online and test the sofa in the shop.',
        'With smaller furniture I pick everything up myself and assemble it with friends.',
      ],
      speechDe: `Prüfungsteilnehmer/in A:
Ich mag eine moderne, aber sehr gemütliche Wohnung. Deshalb wähle ich helle Farben für die Wände und Möbel aus hellem Holz. Damit das Wohnzimmer lebendig wirkt, stehen auf dem Fensterbrett viele grüne Pflanzen und an der Wand hängen zwei große Bilder aus dem Urlaub. Außerdem kaufe ich am liebsten praktische Möbel, wie ein Sofa mit Platz für Bettwäsche oder einen großen Tisch zum Arbeiten und Essen.

Prüfungsteilnehmer/in B:
Wenn ich ein neues Möbelstück brauche, schaue ich zuerst online und vergleiche die Preise und Maße genau. Danach fahre ich ins Möbelhaus, weil ich zum Beispiel einen Stuhl oder ein Bett vor dem Kauf testen möchte. Kleine Sachen wie Lampen oder Teppiche bestelle ich manchmal direkt im Internet. Große Möbel holen mein Bruder und ich mit einem kleinen Lieferwagen ab, damit wir die Lieferkosten sparen.`,
      speechEn: `Candidate A:
I like a modern yet very cozy apartment. Therefore I choose bright colors for the walls and light wood furniture. To make the living room look lively, many green plants stand on the windowsill and two big vacation pictures hang on the wall. I also prefer buying practical furniture such as a sofa with storage for bedding or a large table for working and dining.

Candidate B:
When I need a new piece of furniture, I first look online and carefully compare prices and measurements. Afterwards I drive to the furniture store because I want to test a chair or bed before buying it. Small items like lamps or rugs I sometimes order directly online. Larger furniture my brother and I pick up with a small van so we save on delivery costs.`,
    },
    teil3: {
      situation:
        'Sie wohnen in einer Wohngemeinschaft und wollen zusammen ein neues Möbelstück für das Wohnzimmer kaufen. Planen Sie gemeinsam den Einkauf.',
      situationEn:
        'You live in a shared apartment and want to buy a new piece of furniture for the living room together. Plan the purchase together.',
      promptSummary:
        'Aufgabenblatt: Ein neues Möbelstück kaufen (Welches? Farbe/Größe? Wo? Kosten? Transport & Aufbau?)',
      labelA: 'Prüfungsteilnehmer/in A',
      taskTitleA: 'Ein neues Möbelstück kaufen',
      bulletsA: [
        'Welches Möbelstück? (Sofa, Tisch, Schrank oder Lampe)',
        'Welche Farbe und Größe?',
        'Wo kaufen? (Möbelhaus oder Secondhand)',
        'Wie viel Geld ausgeben?',
        '...................?',
      ],
      labelB: 'Prüfungsteilnehmer/in B',
      taskTitleB: 'Ein neues Möbelstück kaufen',
      bulletsB: [
        'Wann gehen wir einkaufen?',
        'Wie transportieren wir es nach Hause?',
        'Wer hilft beim Aufbauen?',
        'Was machen wir mit dem alten Möbelstück?',
        '...................?',
      ],
      bulletPointsSummary: [
        'A: Welches Möbelstück? · Farbe/Größe? · Wo kaufen? · Budget? · ...?',
        'B: Wann einkaufen? · Transport? · Aufbauhilfe? · Altes Möbelstück? · ...?',
      ],
      phrasesDe: [
        'Was brauchen wir im Wohnzimmer am dringendsten — ein neues Sofa oder einen großen Tisch?',
        'Unser Budget liegt bei ungefähr 250 Euro zusammen.',
        'Schauen wir zuerst im Möbelhaus oder suchen wir online ein gutes Secondhand-Stück?',
        'Wie bekommen wir das Sofa in den dritten Stock? Fragen wir unseren Nachbarn!',
        'Das alte Sofa können wir kostenlos verschenken oder abholen lassen.',
      ],
      phrasesEn: [
        'What do we need most urgently in the living room — a new sofa or a big table?',
        'Our budget is around 250 euros together.',
        'Should we look at the furniture store first or search online for a good secondhand piece?',
        'How do we get the sofa up to the third floor? Let’s ask our neighbor!',
        'We can give away the old sofa for free or have it picked up.',
      ],
      dialogueDe: `A: Hallo! Unser Wohnzimmer braucht dringend etwas Neues. Sollen wir ein gemütliches Sofa, einen großen Esstisch oder eine neue Lampe kaufen?
B: Ich finde ein neues Sofa am besten, weil unser altes schon sehr unbequem ist! Es sollte nicht zu groß sein — ungefähr zwei Meter breit und dunkelgrau.
A: Dunkelgrau passt super zu unserem Teppich! Wollen wir im Möbelhaus kaufen oder lieber Secondhand schauen? Zusammen können wir bis 300 Euro ausgeben.
B: Bei 300 Euro bekommen wir im Möbelhaus am Stadtrand ein tolles neues Modell. Wollen wir diesen Samstagvormittag zusammen hinfahren?
A: Samstag um 10 Uhr ist perfekt! Aber wie transportieren wir das Sofa nach Hause?
B: Mein Onkel hat einen kleinen Kombi und hilft uns bestimmt beim Tragen und Aufbauen. Und was machen wir mit dem alten Sofa?
A: Ich stelle ein Foto ins Internet „zu verschenken“ — dann holt es bestimmt bis Freitag jemand ab!`,
      dialogueEn: `A: Hello! Our living room urgently needs something new. Should we buy a cozy sofa, a large dining table, or a new lamp?
B: I think a new sofa is best because our old one is already very uncomfortable! It shouldn’t be too big — around two meters wide and dark gray.
A: Dark gray goes great with our rug! Should we buy at the furniture store or look secondhand? Together we can spend up to 300 euros.
B: For 300 euros we can get a great new model at the furniture store on the edge of town. Shall we drive there together this Saturday morning?
A: Saturday at 10 AM is perfect! But how do we transport the sofa home?
B: My uncle has a small station wagon and will definitely help us carry and assemble it. And what do we do with the old sofa?
A: I’ll post a photo online “to give away” — then someone will surely pick it up by Friday!`,
    },
  }),

  // =========================================================================
  // SATZ 26: Technik & Einkauf, Neuen Laptop kaufen (2-Tage-Terminkalender Sa+So)
  // =========================================================================
  buildGoetheA2ExamSet({
    serialNumber: 'GOETHE-A2-SP-26',
    setTitleSuffix: 'Satz 26: Neuen Laptop kaufen (Sa & So)',
    theme: 'Technik, Computer & Elektronik-Einkauf, 2-Tage-Wochenendkalender (Samstag & Sonntag)',
    teil1: {
      cardsA: ['Laptop?', 'Internet?', 'Handy?', 'Elektrogeschäft?'],
      cardsB: ['E-Mail?', 'Musik?', 'Fotos?', 'Reparatur?'],
      phrasesDe: [
        'Haben Sie einen eigenen Laptop und wofür benutzen Sie ihn am meisten?',
        'Wie viele Stunden am Tag verbringen Sie im Internet?',
        'Kaufen Sie Computer oder Handys lieber im Geschäft oder online?',
        'Machen Sie gern Fotos mit Ihrem Handy oder mit einer Kamera?',
        'Was tun Sie, wenn Ihr Laptop plötzlich nicht mehr funktioniert?',
      ],
      phrasesEn: [
        'Do you have your own laptop and what do you use it for the most?',
        'How many hours a day do you spend on the internet?',
        'Do you prefer buying computers or phones in a shop or online?',
        'Do you like taking photos with your phone or with a camera?',
        'What do you do if your laptop suddenly stops working?',
      ],
      dialogueDe: `• Laptop? (Kandidat/in A):
Frage (A): Benutzen Sie jeden Tag einen Laptop?
Antwort (B): Ja, für meinen Deutschkurs, zum E-Mails schreiben und abends zum Filme schauen benutze ich meinen Laptop fast täglich.

• Internet? (Kandidat/in A):
Frage (A): Wofür nutzen Sie das Internet am häufigsten?
Antwort (B): Ich lese Nachrichten, lerne Deutsch mit Online-Übungen und telefoniere per Video mit meiner Familie.

• Handy? (Kandidat/in A):
Frage (A): Welche Funktionen sind Ihnen bei einem Handy wichtig?
Antwort (B): Mir sind eine gute Kamera, ein starker Akku und genug Speicherplatz für Fotos am wichtigsten.

• Elektrogeschäft? (Kandidat/in A):
Frage (A): Lassen Sie sich im Elektrogeschäft beraten?
Antwort (B): Ja, besonders bei teuren Geräten wie einem Laptop frage ich gern eine Verkäuferin nach den Unterschieden.

• E-Mail? (Kandidat/in B):
Frage (B): Schreiben Sie lieber E-Mails oder kurze Textnachrichten?
Antwort (A): An Freunde schicke ich kurze Nachrichten, aber für die Arbeit oder Ämter schreibe ich immer höfliche E-Mails.

• Musik? (Kandidat/in B):
Frage (B): Hören Sie Musik auf dem Computer oder über das Smartphone?
Antwort (A): Unterwegs höre ich Musik auf dem Smartphone, aber zu Hause mache ich oft Musik auf dem Laptop an.

• Fotos? (Kandidat/in B):
Frage (B): Drucken Sie Ihre Fotos manchmal aus?
Antwort (A): Ja, von jedem schönen Urlaub lasse ich die zehn besten Fotos drucken und klebe sie in ein Album.

• Reparatur? (Kandidat/in B):
Frage (B): Haben Sie schon einmal ein Gerät reparieren lassen?
Antwort (A): Ja, vor einem Jahr war das Display von meinem Handy kaputt und ein kleiner Laden hat es in zwei Stunden repariert.`,
      dialogueEn: `• laptop? (Candidate A):
Question (A): Do you use a laptop every day?
Answer (B): Yes, for my German course, writing emails, and watching movies in the evening I use my laptop almost daily.

• internet? (Candidate A):
Question (A): What do you use the internet for most often?
Answer (B): I read news, practice German with online exercises, and do video calls with my family.

• mobile phone? (Candidate A):
Question (A): Which features are important to you in a mobile phone?
Answer (B): A good camera, a strong battery, and enough storage space for photos are most important to me.

• electronics store? (Candidate A):
Question (A): Do you ask for advice in an electronics store?
Answer (B): Yes, especially for expensive devices like a laptop I like asking a salesperson about the differences.

• email? (Candidate B):
Question (B): Do you prefer writing emails or short text messages?
Answer (A): To friends I send short messages, but for work or official offices I always write polite emails.

• music? (Candidate B):
Question (B): Do you listen to music on your computer or on your smartphone?
Answer (A): On the go I listen to music on my smartphone, but at home I often put music on my laptop.

• photos? (Candidate B):
Question (B): Do you ever print out your photos?
Answer (A): Yes, from every nice vacation I print the ten best photos and put them in an album.

• repair? (Candidate B):
Question (B): Have you ever had a device repaired?
Answer (A): Yes, a year ago my phone display broke and a small shop repaired it in two hours.`,
    },
    teil2: {
      questionA: 'Welche Rolle spielt Technik in Ihrem Alltag?',
      branchesA: ['für die Arbeit / Schule?', 'mit Familie sprechen?', 'Einkaufen online?', 'Freizeit und Spiele?'],
      questionB: 'Worauf achten Sie beim Kauf eines neuen Geräts?',
      branchesB: ['Preis und Qualität?', 'Testberichte lesen?', 'Akku und Gewicht?', 'Beratung im Laden?'],
      phrasesDe: [
        'Ohne mein Smartphone und meinen Laptop könnte ich heute kaum arbeiten.',
        'Für mich ist das Wichtigste der Kontakt zu meiner Familie im Ausland.',
        'Vor dem Kauf lese ich im Internet Testberichte und vergleiche den Preis.',
        'Ein Laptop sollte leicht sein und einen guten Akku haben.',
      ],
      phrasesEn: [
        'Without my smartphone and my laptop I could hardly work today.',
        'For me the most important thing is staying in touch with my family abroad.',
        'Before buying I read reviews online and compare prices.',
        'A laptop should be light and have a good battery.',
      ],
      speechDe: `Prüfungsteilnehmer/in A:
Technik ist in meinem Alltag sehr wichtig geworden. Für meinen Deutschkurs und meine Arbeit brauche ich jeden Tag den Computer, um Texte zu schreiben und Dokumente zu schicken. Besonders dankbar bin ich für Videotelefonate, weil ich so jeden Sonntag mit meinen Eltern sprechen kann. Manchmal kaufe ich auch Bücher oder Kleidung online, weil das praktisch ist. In meiner Freizeit schaue ich abends gern Serien auf dem Tablet oder höre Podcasts.

Prüfungsteilnehmer/in B:
Wenn ich ein neues Gerät wie einen Laptop kaufe, vergleiche ich zuerst Preis und Qualität sehr genau. Es muss nicht das teuerste Modell sein, aber es sollte mindestens fünf Jahre gut funktionieren. Dazu lese ich am Wochenende Testberichte und achte darauf, dass der Laptop leicht ist und der Akku lange hält. Trotzdem gehe ich gern noch ins Geschäft, um die Tastatur und den Bildschirm persönlich zu testen und Fragen zu stellen.`,
      speechEn: `Candidate A:
Technology has become very important in my daily life. For my German course and my work I need the computer every day to write texts and send documents. I am especially grateful for video calls because this way I can talk to my parents every Sunday. Sometimes I also buy books or clothes online because that is practical. In my free time I like watching series on my tablet or listening to podcasts in the evening.

Candidate B:
When I buy a new device like a laptop, I first compare price and quality very carefully. It doesn’t have to be the most expensive model, but it should work well for at least five years. For this I read test reviews on the weekend and make sure the laptop is light and the battery lasts long. Still, I like going to the store to test the keyboard and screen in person and ask questions.`,
    },
    teil3: {
      situation:
        'Sie wollen am Wochenende zusammen einen neuen Laptop kaufen und danach einen Kaffee trinken. Wann haben Sie beide Zeit? Finden Sie einen Termin.',
      situationEn:
        'On the weekend you want to buy a new laptop together and drink coffee afterwards. When are both of you free? Find an appointment.',
      promptSummary:
        'Wochenend-Terminkalender (Samstag & Sonntag): Gemeinsame freie Zeit für Laptop-Kauf & Kaffee finden',
      labelA: 'Prüfungsteilnehmer/in A',
      firstDayLabelA: 'Samstag',
      slotsA: [
        { zeit: '09:00-12:00', termin: 'ausschlafen' },
        { zeit: '12:00-14:00', termin: '' },
        { zeit: '14:00-16:00', termin: 'Mittagessen mit Familie' },
        { zeit: '16:00-18:00', termin: '' },
        { zeit: '18:00-20:00', termin: 'Freunde treffen' },
      ],
      secondDayLabelA: 'Sonntag',
      secondSlotsA: [
        { zeit: '09:00-12:00', termin: '' },
        { zeit: '12:00-14:00', termin: 'Sport machen' },
        { zeit: '14:00-16:00', termin: '' },
        { zeit: '16:00-18:00', termin: 'Oma besuchen' },
        { zeit: '18:00-20:00', termin: '' },
      ],
      labelB: 'Prüfungsteilnehmer/in B',
      firstDayLabelB: 'Samstag',
      slotsB: [
        { zeit: '09:00-12:00', termin: 'Sport machen' },
        { zeit: '12:00-14:00', termin: '' },
        { zeit: '14:00-16:00', termin: 'Mittagessen bei Eltern' },
        { zeit: '16:00-18:00', termin: '' },
        { zeit: '18:00-20:00', termin: 'ins Kino gehen' },
      ],
      secondDayLabelB: 'Sonntag',
      secondSlotsB: [
        { zeit: '09:00-12:00', termin: 'Frühstück zu Hause' },
        { zeit: '12:00-14:00', termin: '' },
        { zeit: '14:00-16:00', termin: 'Deutschkurs' },
        { zeit: '16:00-18:00', termin: '' },
        { zeit: '18:00-20:00', termin: 'Abendessen mit Freunden' },
      ],
      bulletPointsSummary: [
        'Samstag frei gemeinsam: 12:00–14:00 und 16:00–18:00',
        'Sonntag: Keine gemeinsame freie Zeit (plus Geschäfte geschlossen)',
        'Ideal: Samstag 12:00–14:00 oder 16:00–18:00',
      ],
      phrasesDe: [
        'Am Sonntag haben die Elektronikgeschäfte ohnehin geschlossen — schauen wir zuerst den Samstag an!',
        'Samstagvormittag kann ich nicht, weil ich bis 12 Uhr ausschlafe / Sport mache.',
        'Wie wäre es am Samstag von 12:00 bis 14:00 Uhr?',
        'Von 16:00 bis 18:00 Uhr sind wir auch beide frei!',
        'Machen wir 16:00 bis 18:00 Uhr, dann haben wir davor schon zu Mittag gegessen!',
      ],
      phrasesEn: [
        'On Sunday electronics shops are closed anyway — let us look at Saturday first!',
        'Saturday morning I cannot because I sleep in / do sports until 12:00.',
        'How about Saturday from 12:00 to 2:00 PM?',
        'From 4:00 to 6:00 PM we are both free too!',
        'Let us pick 4:00 to 6:00 PM, then we have already eaten lunch beforehand!',
      ],
      dialogueDe: `A: Hallo! Wir wollen am Wochenende zusammen einen neuen Laptop für mich kaufen und danach einen Kaffee trinken. Wann passt es dir besser — Samstag oder Sonntag?
B: Am Sonntag haben die Geschäfte geschlossen und ich bin leider sowieso den ganzen Tag beschäftigt — morgens Frühstück, nachmittags Deutschkurs und abends treffe ich Freunde. Schauen wir lieber nach dem Samstag!
A: Gute Idee! Samstag von 9 bis 12 Uhr schlafe ich aus, aber ab 12:00 bis 14:00 Uhr hätte ich Zeit.
B: Um 12:00 bis 14:00 Uhr bin ich auch frei! Von 14 bis 16 Uhr esse ich bei meinen Eltern, und du hast ja bestimmt auch Mittagessen?
A: Ja, genau! Und von 16:00 bis 18:00 Uhr habe ich auch noch Zeit, bevor ich abends meine Freunde treffe.
B: Von 16:00 bis 18:00 Uhr passt mir sogar noch besser als mittags, weil ich um 18 Uhr gleich weiter ins Kino gehen kann!
A: Perfekt! Dann treffen wir uns am Samstag um 16:00 Uhr vor dem Elektrogeschäft in der Fußgängerzone!`,
      dialogueEn: `A: Hello! On the weekend we want to buy a new laptop for me together and drink coffee afterwards. When suits you better — Saturday or Sunday?
B: On Sunday the shops are closed and I am busy all day anyway — breakfast in the morning, German course in the afternoon, and meeting friends in the evening. Let’s look at Saturday instead!
A: Good idea! Saturday from 9 to 12 I sleep in, but from 12:00 to 2:00 PM I would have time.
B: From 12:00 to 2:00 PM I am free too! From 2 to 4 PM I eat at my parents’, and you probably have lunch then too?
A: Yes, exactly! And from 4:00 to 6:00 PM I also have time before meeting my friends in the evening.
B: 4:00 to 6:00 PM suits me even better than noon because at 6 PM I can head straight to the cinema!
A: Perfect! Then we meet Saturday at 4:00 PM outside the electronics store in the pedestrian zone!`,
    },
  }),

  // =========================================================================
  // SATZ 27: Arbeit & Büro, Geburtstag im Büro organisieren (Aufgabenblatt)
  // =========================================================================
  buildGoetheA2ExamSet({
    serialNumber: 'GOETHE-A2-SP-27',
    setTitleSuffix: 'Satz 27: Geburtstag im Büro',
    theme: 'Arbeit, Kollegen & Feiern im Büro, Gemeinsame Planung (Geburtstag im Büro organisieren)',
    teil1: {
      cardsA: ['Kollegen?', 'Büro?', 'Geschenk?', 'Kaffee?'],
      cardsB: ['Arbeitszeit?', 'Geburtstag?', 'Kuchen?', 'Pause?'],
      phrasesDe: [
        'Wie verstehen Sie sich mit Ihren Kolleginnen und Kollegen?',
        'Wie feiern Sie Geburtstage an Ihrem Arbeitsplatz oder in der Schule?',
        'Was schenken Sie Kollegen gern zu einem Geburtstag?',
        'Wie lange arbeiten Sie jeden Tag und wann machen Sie Pause?',
        'Essen Sie in der Kaffeepause manchmal ein Stück Kuchen zusammen?',
      ],
      phrasesEn: [
        'How do you get along with your colleagues?',
        'How do you celebrate birthdays at your workplace or school?',
        'What do you like giving colleagues as a birthday gift?',
        'How long do you work every day and when do you take a break?',
        'Do you sometimes eat a piece of cake together during your coffee break?',
      ],
      dialogueDe: `• Kollegen? (Kandidat/in A):
Frage (A): Haben Sie nette Kolleginnen und Kollegen bei der Arbeit?
Antwort (B): Ja, unser Team ist wirklich freundlich. Wir helfen uns immer gegenseitig, wenn jemand viel Arbeit hat.

• Büro? (Kandidat/in A):
Frage (A): Arbeiten Sie in einem großen oder einem kleinen Büro?
Antwort (B): Ich teile mir ein helles Büro mit drei anderen Kollegen. Auf meinem Schreibtisch steht auch eine kleine Pflanze.

• Geschenk? (Kandidat/in A):
Frage (A): Welches Geschenk kaufen Sie am liebsten für Kollegen?
Antwort (B): Meistens sammeln alle Geld und kaufen einen Gutschein für ein Buchgeschäft, Blumen oder gute Schokolade.

• Kaffee? (Kandidat/in A):
Frage (A): Trinken Sie bei der Arbeit viel Kaffee?
Antwort (B): Ja, morgens trinke ich eine Tasse und nach dem Mittagessen noch einen Espresso mit meinen Kollegen.

• Arbeitszeit? (Kandidat/in B):
Frage (B): Wann beginnt und endet Ihre Arbeitszeit jeden Tag?
Antwort (A): Ich fange meistens um halb neun an und arbeite bis siebzehn Uhr.

• Geburtstag? (Kandidat/in B):
Frage (B): Wie feiern Sie Ihren eigenen Geburtstag am liebsten?
Antwort (A): Am liebsten mache ich abends ein schönes Essen mit meiner Familie und ein paar guten Freunden.

• Kuchen? (Kandidat/in B):
Frage (B): Wer bringt im Büro den Kuchen mit, wenn jemand Geburtstag hat?
Antwort (A): Bei uns bringt meistens das Geburtstagskind selbst Kuchen mit, aber bei runden Geburtstagen backen wir eine Überraschung.

• Pause? (Kandidat/in B):
Frage (B): Wo verbringen Sie Ihre Mittagspause?
Antwort (A): Wenn die Sonne scheint, essen wir gern draußen auf einer Bank oder in der kleinen Kantine.`,
      dialogueEn: `• colleagues? (Candidate A):
Question (A): Do you have nice colleagues at work?
Answer (B): Yes, our team is really friendly. We always help each other when someone has a lot of work.

• office? (Candidate A):
Question (A): Do you work in a large or small office?
Answer (B): I share a bright office with three other colleagues. There is also a small plant on my desk.

• gift? (Candidate A):
Question (A): Which gift do you prefer buying for colleagues?
Answer (B): Usually everyone chips in and buys a bookstore voucher, flowers, or nice chocolate.

• coffee? (Candidate A):
Question (A): Do you drink a lot of coffee at work?
Answer (B): Yes, in the morning I drink one cup and after lunch another espresso with my colleagues.

• working hours? (Candidate B):
Question (B): When do your working hours start and end each day?
Answer (A): I usually start at 8:30 AM and work until 5:00 PM.

• birthday? (Candidate B):
Question (B): How do you like celebrating your own birthday best?
Answer (A): Best of all I have a nice dinner in the evening with my family and a few close friends.

• cake? (Candidate B):
Question (B): Who brings cake to the office when someone has a birthday?
Answer (A): With us usually the birthday person brings cake, though for milestone birthdays we bake a surprise.

• break? (Candidate B):
Question (B): Where do you spend your lunch break?
Answer (A): When the sun shines, we like eating outside on a bench or in the small cafeteria.`,
    },
    teil2: {
      questionA: 'Wie feiern Sie gern Feste bei der Arbeit oder mit Freunden?',
      branchesA: ['kleine Überraschungen?', 'gemeinsam essen?', 'Karten unterschreiben?', 'Musik und Fotos?'],
      questionB: 'Wie sieht Ihr normaler Arbeitstag aus?',
      branchesB: ['Weg zur Arbeit?', 'Aufgaben im Beruf?', 'Mittagspause?', 'Feierabend?'],
      phrasesDe: [
        'Bei uns im Team gehört zu jedem Geburtstag eine lustige Karte mit Unterschriften.',
        'Eine kleine Feier in der Mittagspause bringt gute Laune in den Büroalltag.',
        'Zur Arbeit fahre ich morgens zwanzig Minuten mit der U-Bahn.',
        'Nach Feierabend schalte ich mein Diensthandy aus und mache Sport.',
      ],
      phrasesEn: [
        'In our team a funny card with everyone’s signatures belongs to every birthday.',
        'A small celebration during lunch break brings good cheer to the office routine.',
        'In the morning I ride the subway twenty minutes to work.',
        'After work I turn off my work phone and do sports.',
      ],
      speechDe: `Prüfungsteilnehmer/in A:
Ich mag kleine, herzliche Feiern mit Freunden oder im Büro sehr gern. Wenn jemand bei uns Geburtstag hat, sammeln wir vorher Geld und schreiben alle liebe Wünsche auf eine schöne Karte. Manchmal dekorieren wir morgens vor acht Uhr heimlich den Schreibtisch mit ein paar Luftballons als Überraschung. In der Pause essen wir dann zusammen Pizza oder Kuchen und machen ein Gruppenfoto zur Erinnerung.

Prüfungsteilnehmer/in B:
Mein Arbeitstag beginnt um sieben Uhr, wenn ich frühstücke und mit dem Fahrrad oder der U-Bahn ins Büro fahre. Am Vormittag beantworte ich E-Mails, telefoniere mit Kunden und habe kurze Besprechungen mit meinem Team. Um zwölf Uhr dreißig mache ich eine halbe Stunde Mittagspause und esse etwas Warmes. Nachmittags schreibe ich Berichte und um siebzehn Uhr gehe ich in den Feierabend, um Freunde zu treffen oder zu lesen.`,
      speechEn: `Candidate A:
I really enjoy small, warm celebrations with friends or in the office. When someone has a birthday with us, we collect money beforehand and all write kind wishes on a nice card. Sometimes we secretly decorate the desk with a few balloons before eight in the morning as a surprise. During break we eat pizza or cake together and take a group photo as a memory.

Candidate B:
My workday starts at seven o’clock when I have breakfast and ride my bike or the subway to the office. In the morning I answer emails, call customers, and have short meetings with my team. At twelve-thirty I take a half-hour lunch break and eat something warm. In the afternoon I write reports, and at five o’clock I finish work to meet friends or read.`,
    },
    teil3: {
      situation:
        'Eine Kollegin hat bald Geburtstag. Sie wollen zusammen ein Geschenk kaufen und eine kleine Feier im Büro organisieren.',
      situationEn:
        'A colleague has a birthday soon. You want to buy a gift together and organize a small office party.',
      promptSummary:
        'Aufgabenblatt: Geburtstag im Büro organisieren (Geschenk? Kosten? Essen & Mitbringen? Deko & Musik?)',
      labelA: 'Prüfungsteilnehmer/in A',
      taskTitleA: 'Geburtstag im Büro organisieren',
      bulletsA: [
        'Welches Geschenk? (Buch, Gutschein, Schokolade, Blumen)',
        'Wer kauft das Geschenk?',
        'Wie viel Geld geben wir aus?',
        'Wann überreichen wir das Geschenk?',
        '...................?',
      ],
      labelB: 'Prüfungsteilnehmer/in B',
      taskTitleB: 'Geburtstag im Büro organisieren',
      bulletsB: [
        'Was essen wir? (Kaffee und Kuchen, Pizza)',
        'Wer bringt das Essen mit?',
        'Brauchen wir Dekoration?',
        'Spielen wir Musik?',
        '...................?',
      ],
      bulletPointsSummary: [
        'A: Geschenk? · Wer kauft? · Budget? · Wann überreichen? · ...?',
        'B: Essen? · Wer bringt was mit? · Dekoration? · Musik? · ...?',
      ],
      phrasesDe: [
        'Unsere Kollegin liest sehr gern — schenken wir ihr einen Buchgutschein und Blumen!',
        'Wenn alle 5 Euro geben, haben wir 40 Euro zusammen.',
        'Wollen wir das Geschenk in der Mittagspause um 12:30 Uhr überreichen?',
        'Kaffee und Kuchen sind im Büro praktischer als Pizza, oder?',
        'Ich kaufe den Gutschein und eine Karte, und du bestellst den Kuchen?',
      ],
      phrasesEn: [
        'Our colleague loves reading — let us give her a book voucher and flowers!',
        'If everyone gives 5 euros, we will have 40 euros together.',
        'Shall we present the gift during lunch break at 12:30 PM?',
        'Coffee and cake are more practical in the office than pizza, aren’t they?',
        'I’ll buy the voucher and a card, and you order the cake?',
      ],
      dialogueDe: `A: Hallo! Frau Klein hat nächsten Mittwoch Geburtstag. Wollen wir zusammen ein Geschenk für sie kaufen und eine kleine Feier im Büro machen?
B: Ja, sehr gern! Was schenken wir ihr? Sie trinkt doch gern Tee und liest viel — vielleicht einen Buchgutschein und einen schönen Blumenstrauß?
A: Super Idee! Wenn acht Kollegen jeweils 5 Euro geben, haben wir 40 Euro. Ich gehe morgen nach der Arbeit in die Buchhandlung und kaufe auch eine Geburtstagskarte.
B: Perfekt! Und wann überreichen wir das Geschenk? Am besten direkt in der Kaffeepause um 15 Uhr im Besprechungsraum!
A: Einverstanden! Was wollen wir essen — Kaffee und Kuchen oder Pizza?
B: Nachmittags um 15 Uhr sind Kaffee und zwei leckere Kuchen ideal! Ich backe einen Käsekuchen und besorge bunte Servietten und ein paar Luftballons als Dekoration.
A: Klasse! Ich mache noch leise Hintergrundmusik auf dem Laptop an, wenn sie hereinkommt. Das wird eine tolle Überraschung!`,
      dialogueEn: `A: Hello! Ms. Klein has her birthday next Wednesday. Shall we buy a gift for her together and have a small party in the office?
B: Yes, gladly! What shall we get her? She likes tea and reads a lot — maybe a book voucher and a nice bouquet of flowers?
A: Great idea! If eight colleagues each give 5 euros, we have 40 euros. Tomorrow after work I’ll go to the bookstore and also buy a birthday card.
B: Perfect! And when do we give her the gift? Best right during the coffee break at 3 PM in the meeting room!
A: Agreed! What should we eat — coffee and cake or pizza?
B: In the afternoon at 3 PM coffee and two delicious cakes are ideal! I’ll bake a cheesecake and get colorful napkins and a few balloons for decoration.
A: Awesome! I’ll also put on quiet background music on the laptop when she walks in. That will be a great surprise!`,
    },
  }),

  // =========================================================================
  // SATZ 28: Nachbarschaft & Renovieren, Wohnzimmer streichen (5-Slot Terminkalender)
  // =========================================================================
  buildGoetheA2ExamSet({
    serialNumber: 'GOETHE-A2-SP-28',
    setTitleSuffix: 'Satz 28: Wohnzimmer streichen & Lampe',
    theme: 'Renovieren, Nachbarschaftshilfe & Heimwerken, Terminkalender (Samstag, 25. Mai)',
    teil1: {
      cardsA: ['Nachbarn?', 'Farbe?', 'Werkzeug?', 'Umzug?'],
      cardsB: ['Wände?', 'Leiter?', 'Pinsel?', 'Musik?'],
      phrasesDe: [
        'Haben Sie guten Kontakt zu Ihren Nachbarn im Haus?',
        'Welche Farbe haben die Wände in Ihrem Wohnzimmer?',
        'Welches Werkzeug haben Sie zu Hause in Ihrer Werkzeugkiste?',
        'Haben Sie schon einmal ein Zimmer selbst gestrichen?',
        'Leihen Sie sich manchmal eine Leiter oder Werkzeug von Nachbarn aus?',
      ],
      phrasesEn: [
        'Do you have good contact with your neighbors in the building?',
        'What color are the walls in your living room?',
        'Which tools do you have at home in your toolbox?',
        'Have you ever painted a room yourself?',
        'Do you sometimes borrow a ladder or tools from neighbors?',
      ],
      dialogueDe: `• Nachbarn? (Kandidat/in A):
Frage (A): Kennen Sie Ihre Nachbarn gut?
Antwort (B): Ja, besonders mit der Familie nebenan sprechen wir oft im Treppenhaus und nehmen Pakete füreinander an.

• Farbe? (Kandidat/in A):
Frage (A): Welche Wandfarbe finden Sie in einem Zimmer am schönsten?
Antwort (B): Ich mag klassisches Weiß oder ein ganz helles Grau, weil man dann jede Dekoration aufhängen kann.

• Werkzeug? (Kandidat/in A):
Frage (A): Welches Werkzeug benutzen Sie manchmal zu Hause?
Antwort (B): Ich habe einen Hammer, Schraubenzieher und eine kleine Bohrmaschine für Bilderrahmen.

• Umzug? (Kandidat/in A):
Frage (A): Wann sind Sie das letzte Mal umgezogen?
Antwort (B): Vor zwei Jahren bin ich in diese Wohnung gezogen. Viele Freunde haben mir beim Tragen der Kisten geholfen.

• Wände? (Kandidat/in B):
Frage (B): Haben Sie viele Bilder oder Poster an Ihren Wänden?
Antwort (A): Ja, über dem Sofa hängen drei große Kunstposter und im Flur ein paar kleine Fotos.

• Leiter? (Kandidat/in B):
Frage (B): Brauchen Sie zu Hause oft eine Leiter?
Antwort (A): Nur selten, zum Beispiel wenn ich die Vorhänge wasche oder eine Glühbirne an der Decke wechseln muss.

• Pinsel? (Kandidat/in B):
Frage (B): Haben Sie schon einmal mit Pinsel und Farbrolle gestrichen?
Antwort (A): Ja, beim Einzug habe ich das ganze Schlafzimmer an einem Samstag neu weiß gestrichen.

• Musik? (Kandidat/in B):
Frage (B): Hören Sie beim Aufräumen oder Renovieren Musik?
Antwort (A): Auf jeden Fall! Mit guter Musik im Radio macht Hausarbeit doppelt so viel Spaß.`,
      dialogueEn: `• neighbors? (Candidate A):
Question (A): Do you know your neighbors well?
Answer (B): Yes, especially with the family next door we often chat in the stairwell and accept parcels for each other.

• paint color? (Candidate A):
Question (A): Which wall color do you find nicest in a room?
Answer (B): I like classic white or a very light gray because then you can hang up any decoration.

• tools? (Candidate A):
Question (A): Which tools do you sometimes use at home?
Answer (B): I have a hammer, screwdrivers, and a small drill for picture frames.

• move? (Candidate A):
Question (A): When was the last time you moved house?
Answer (B): Two years ago I moved into this apartment. Many friends helped me carry the boxes.

• walls? (Candidate B):
Question (B): Do you have many pictures or posters on your walls?
Answer (A): Yes, above the sofa hang three large art posters and in the hallway a few small photos.

• ladder? (Candidate B):
Question (B): Do you often need a ladder at home?
Answer (A): Only rarely, for example when I wash the curtains or need to change a light bulb on the ceiling.

• paintbrush? (Candidate B):
Question (B): Have you ever painted with a brush and roller?
Answer (A): Yes, when moving in I repainted the whole bedroom white in one Saturday.

• music? (Candidate B):
Question (B): Do you listen to music while tidying up or renovating?
Answer (A): Definitely! With good music on the radio, housework is twice as much fun.`,
    },
    teil2: {
      questionA: 'Wie helfen Sie Freunden oder Nachbarn im Alltag?',
      branchesA: ['beim Renovieren helfen?', 'Pakete annehmen?', 'Blumen gießen?', 'zusammen etwas feiern?'],
      questionB: 'Was würden Sie in Ihrer Wohnung gern verändern?',
      branchesB: ['eine Wand streichen?', 'neue Lampen?', 'mehr Pflanzen?', 'auf dem Balkon sitzen?'],
      phrasesDe: [
        'Gute Nachbarschaft bedeutet für mich, dass man sich im Alltag gern hilft.',
        'Wenn meine Nachbarn im Urlaub sind, gieße ich ihre Blumen und leere den Briefkasten.',
        'In meiner Wohnung würde ich gern eine Wand hellgrün streichen.',
        'Mit neuen Lampen und gemütlichen Kissen sieht ein Zimmer sofort ganz anders aus.',
      ],
      phrasesEn: [
        'Good neighborhood means to me that people happily help one another in daily life.',
        'When my neighbors are on vacation, I water their plants and empty the mailbox.',
        'In my apartment I would like to paint one wall light green.',
        'With new lamps and cozy cushions a room immediately looks completely different.',
      ],
      speechDe: `Prüfungsteilnehmer/in A:
Ich finde es sehr schön, wenn man seinen Nachbarn und Freunden unkompliziert hilft. Wenn meine Nachbarin im Urlaub ist, gieße ich jeden zweiten Tag ihre Balkonpflanzen und nehme ihre Pakete an. Letztes Jahr habe ich einem Freund beim Streichen seines Flurs geholfen. Danach haben wir zusammen Pizza auf dem Boden gegessen und gelacht — so macht sogar Arbeit viel Spaß.

Prüfungsteilnehmer/in B:
Meine Wohnung gefällt mir schon gut, aber im Wohnzimmer möchte ich bald zwei Dinge verändern. Zuerst will ich eine Wand hinter dem Sofa in einem warmen Sandton streichen, weil Weiß ein bisschen kalt wirkt. Außerdem brauche ich über dem Esstisch eine schönere Hängelampe mit warmem Licht. Im Frühling stelle ich auch wieder frische Kräuter und Blumen auf den Balkon, damit ich dort gemütlich Kaffee trinken kann.`,
      speechEn: `Candidate A:
I think it is really nice when you help neighbors and friends in an uncomplicated way. When my neighbor is on vacation, I water her balcony plants every second day and accept her parcels. Last year I helped a friend paint his hallway. Afterwards we ate pizza together sitting on the floor and laughed — that way even work is fun.

Candidate B:
I already like my apartment, though in the living room I would like to change two things soon. First I want to paint one wall behind the sofa in a warm sand tone because white feels a little cold. Also I need a nicer pendant lamp with warm light above the dining table. In spring I will also put fresh herbs and flowers on the balcony again so I can comfortably drink coffee there.`,
    },
    teil3: {
      situation:
        'Sie wollen am Samstag zusammen eine Wand im Wohnzimmer streichen und eine neue Deckenlampe aufhängen. Wann haben Sie beide Zeit? Finden Sie einen Termin.',
      situationEn:
        'On Saturday you want to paint a living room wall and hang a new ceiling lamp together. When are both of you free? Find an appointment.',
      promptSummary:
        'Terminkalender Samstag, 25. Mai (09:00–20:00): Gemeinsame freie Zeit zum Streichen & Lampe aufhängen',
      labelA: 'Prüfungsteilnehmer/in A – Samstag, 25. Mai',
      slotsA: [
        { zeit: '09:00-12:00', termin: 'Farbe & Pinsel im Baumarkt kaufen' },
        { zeit: '12:00-14:00', termin: '' },
        { zeit: '14:00-16:00', termin: 'Deutschkurs / Lernpartner treffen' },
        { zeit: '16:00-18:00', termin: '' },
        { zeit: '18:00-20:00', termin: 'Konzert mit Freunden' },
      ],
      labelB: 'Prüfungsteilnehmer/in B – Samstag, 25. Mai',
      slotsB: [
        { zeit: '09:00-12:00', termin: '' },
        { zeit: '12:00-14:00', termin: 'Mittagessen bei Schwester' },
        { zeit: '14:00-16:00', termin: 'Auto waschen' },
        { zeit: '16:00-18:00', termin: '' },
        { zeit: '18:00-20:00', termin: '' },
      ],
      bulletPointsSummary: [
        'Einziges gemeinsames freies Zeitfenster: 16:00–18:00 Uhr',
        'A besetzt: 09–12 Baumarkt, 14–16 Lernpartner, 18–20 Konzert',
        'B besetzt: 12–14 Schwester, 14–16 Auto waschen',
      ],
      phrasesDe: [
        'Wann passt es dir am Samstag, um die Wand zu streichen und die Lampe aufzuhängen?',
        'Von 9 bis 12 Uhr hole ich erst die Farbe im Baumarkt — passt 12 bis 14 Uhr bei dir?',
        'Nein, zwischen 12 und 16 Uhr bin ich leider bei meiner Schwester und wasche mein Auto.',
        'Wie sieht es von 16:00 bis 18:00 Uhr aus? Da ist es noch schön hell!',
        'Perfekt! Ab 16:00 Uhr bei mir — ich koche vorher noch eine Kanne Kaffee!',
      ],
      phrasesEn: [
        'When works for you on Saturday to paint the wall and hang up the lamp?',
        'From 9 to 12 I am first getting the paint at the hardware store — does 12 to 2 work for you?',
        'No, between 12 and 4 PM I am unfortunately at my sister’s and washing my car.',
        'How does 4:00 to 6:00 PM look? It is still nice and bright then!',
        'Perfect! Starting at 4:00 PM at my place — I’ll make a pot of coffee beforehand!',
      ],
      dialogueDe: `A: Hallo! Wir wollen am Samstag die Wohnzimmerwand streichen und die neue Lampe aufhängen. Ich kaufe von 9 bis 12 Uhr die Farbe im Baumarkt. Hast du von 12 bis 14 Uhr Zeit?
B: Leider nicht, von 12 bis 14 Uhr bin ich bei meiner Schwester zum Mittagessen. Aber wie wäre es bei dir von 14 bis 16 Uhr?
A: Von 14 bis 16 Uhr treffe ich mich mit meinem Lernpartner für Deutsch. Wann kannst du am späten Nachmittag?
B: Ab 16:00 Uhr habe ich den ganzen restlichen Tag frei! Geht 16:00 bis 18:00 Uhr bei dir?
A: Ja, 16:00 bis 18:00 Uhr ist ideal! Um 18 Uhr gehe ich dann zwar auf ein Konzert, aber zwei Stunden reichen genau für eine Wand und die Lampe.
B: Super! Ich bringe meine Leiter und meinen Schraubenzieher um 16:00 Uhr mit!`,
      dialogueEn: `A: Hello! We want to paint the living room wall and hang up the new lamp on Saturday. I am buying the paint at the hardware store from 9 to 12. Are you free from 12 to 2 PM?
B: Unfortunately not, from 12 to 2 PM I am at my sister’s for lunch. What about 2 to 4 PM for you?
A: From 2 to 4 PM I am meeting my German study partner. When are you free in the late afternoon?
B: From 4:00 PM onward I have the rest of the day free! Does 4:00 to 6:00 PM work for you?
A: Yes, 4:00 to 6:00 PM is ideal! At 6 PM I am going to a concert, though two hours are just right for one wall and the lamp.
B: Great! I’ll bring my ladder and screwdriver at 4:00 PM!`,
    },
  }),

  // =========================================================================
  // SATZ 29: Post, Pakete & Erledigungen (5-Slot Terminkalender)
  // =========================================================================
  buildGoetheA2ExamSet({
    serialNumber: 'GOETHE-A2-SP-29',
    setTitleSuffix: 'Satz 29: Paket zum Paketshop bringen',
    theme: 'Post, Pakete & Online-Bestellungen, Gemeinsame Terminplanung (Samstag)',
    teil1: {
      cardsA: ['Post?', 'Paket?', 'Brief?', 'Briefmarke?'],
      cardsB: ['online bestellen?', 'Adresse?', 'Paketshop?', 'Geschenk?'],
      phrasesDe: [
        'Wie oft bekommen oder verschicken Sie ein Paket mit der Post?',
        'Schreiben Sie manchmal noch richtige Briefe oder Postkarten?',
        'Was bestellen Sie meistens im Internet?',
        'Wo holen Sie Pakete ab, wenn Sie nicht zu Hause waren?',
        'Was müssen Sie schreiben, damit ein Paket richtig ankommt?',
      ],
      phrasesEn: [
        'How often do you receive or send a parcel via the post office?',
        'Do you sometimes still write real letters or postcards?',
        'What do you mostly order on the internet?',
        'Where do you pick up parcels if you were not at home?',
        'What do you have to write so a parcel arrives properly?',
      ],
      dialogueDe: `• Post? (Kandidat/in A):
Frage (A): Gibt es eine Postfiliale oder einen Paketshop ganz in Ihrer Nähe?
Antwort (B): Ja, im Kiosk an unserer Straße gibt es einen Paketshop, der bis 18 Uhr geöffnet hat.

• Paket? (Kandidat/in A):
Frage (A): Wann haben Sie das letzte Mal ein Paket verschickt?
Antwort (B): Vor drei Wochen habe ich meiner Schwester zum Geburtstag ein schweres Paket mit Büchern und Kaffee geschickt.

• Brief? (Kandidat/in A):
Frage (A): Bekommen Sie heute noch viele Papierbriefe?
Antwort (B): Private Briefe bekomme ich fast nur als Geburtstagskarten, aber Rechnungen oder Briefe von Behörden kommen noch per Post.

• Briefmarke? (Kandidat/in A):
Frage (A): Wo kaufen Sie Briefmarken für Ihre Postkarten?
Antwort (B): Ich kaufe Briefmarken direkt bei der Post oder manchmal schnell über das Handy mit einem Code.

• online bestellen? (Kandidat/in B):
Frage (B): Was bestellen Sie gern online und was kaufen Sie lieber im Laden?
Antwort (A): Bücher und Elektronik bestelle ich manchmal online, aber Schuhe und Hosen probiere ich lieber im Geschäft an.

• Adresse? (Kandidat/in B):
Frage (B): Was gehört auf ein Paket, damit nichts verloren geht?
Antwort (A): Name, Straße, Hausnummer, Postleitzahl und Stadt müssen sehr deutlich stehen — plus meine eigene Adresse als Absender.

• Paketshop? (Kandidat/in B):
Frage (B): Haben Sie Ihre Pakete schon einmal bei Nachbarn abgeholt?
Antwort (A): Ja, oft! Wenn ich bei der Arbeit bin, nimmt mein Nachbar im Erdgeschoss die Pakete freundlich für mich an.

• Geschenk? (Kandidat/in B):
Frage (B): Wie verpacken Sie ein Geschenk, bevor Sie es per Post schicken?
Antwort (A): Ich packe es erst in schönes Geschenkpapier und lege dann Zeitungspapier in den stabilen Karton, damit nichts kaputtgeht.`,
      dialogueEn: `• post office? (Candidate A):
Question (A): Is there a post office branch or parcel shop very close to you?
Answer (B): Yes, inside the kiosk on our street there is a parcel shop that is open until 6 PM.

• parcel? (Candidate A):
Question (A): When was the last time you sent a parcel?
Answer (B): Three weeks ago I sent my sister a heavy parcel with books and coffee for her birthday.

• letter? (Candidate A):
Question (A): Do you still receive many paper letters nowadays?
Answer (B): Personal letters I almost only get as birthday cards, though bills or letters from offices still arrive by mail.

• stamp? (Candidate A):
Question (A): Where do you buy stamps for your postcards?
Answer (B): I buy stamps directly at the post office or sometimes quickly via mobile phone with a code.

• order online? (Candidate B):
Question (B): What do you enjoy ordering online and what do you prefer buying in a shop?
Answer (A): Books and electronics I sometimes order online, while shoes and trousers I prefer trying on in the store.

• address? (Candidate B):
Question (B): What goes on a parcel so nothing gets lost?
Answer (A): Name, street, house number, postal code, and city must be written very clearly — plus my own address as sender.

• parcel shop? (Candidate B):
Question (B): Have you ever picked up your parcels at a neighbor’s?
Answer (A): Yes, often! When I am at work, my neighbor on the ground floor kindly accepts parcels for me.

• gift? (Candidate B):
Question (B): How do you wrap a gift before mailing it?
Answer (A): I first wrap it in pretty wrapping paper and then put newspaper inside a sturdy box so nothing breaks.`,
    },
    teil2: {
      questionA: 'Wie kaufen Sie ein — lieber im Geschäft oder online?',
      branchesA: ['Kleidung und Schuhe?', 'Lebensmittel?', 'Preise und Lieferung?', 'Umtausch / Rücksendung?'],
      questionB: 'Welche Erledigungen machen Sie meistens am Samstag?',
      branchesB: ['einkaufen gehen?', 'zur Post oder Bank?', 'Wohnung putzen?', 'Familie besuchen?'],
      phrasesDe: [
        'Online einkaufen spart zwar Zeit, aber im Laden kann man alles direkt sehen und anfassen.',
        'Wenn etwas nicht passt, muss man leider wieder ein Paket zur Post bringen.',
        'Am Samstagmorgen erledige ich erst alles Wichtige, damit ich danach Freizeit habe.',
        'Schwere Pakete trage ich lieber zu zweit zum Paketshop.',
      ],
      phrasesEn: [
        'Shopping online saves time, though in the shop you can see and touch everything directly.',
        'If something does not fit, unfortunately you have to take a parcel back to the post office.',
        'On Saturday morning I first take care of everything important so I have free time afterwards.',
        'Heavy parcels I prefer carrying with someone else to the parcel shop.',
      ],
      speechDe: `Prüfungsteilnehmer/in A:
Ich kaufe am liebsten in richtigen Geschäften in der Stadt ein, besonders bei Kleidung und Schuhen. So sehe ich sofort die richtige Größe und Farbe und muss nichts per Post zurückschicken. Lebensmittel kaufe ich immer frisch im Supermarkt oder auf dem Markt. Nur schwere Dinge oder seltene Bücher bestelle ich online und lasse sie liefern, weil das bequemer ist.

Prüfungsteilnehmer/in B:
Am Samstag habe ich normalerweise ein festes Programm für meine Erledigungen. Vormittags putze ich zuerst eine Stunde lang meine Wohnung und gehe danach in den Supermarkt. Manchmal muss ich noch ein Paket zur Post oder zum Paketshop bringen oder kurz bei der Bank Geld abholen. Ab dem späten Nachmittag habe ich dann Zeit für meine Oma oder für einen ruhigen Abend auf dem Sofa.`,
      speechEn: `Candidate A:
I prefer shopping in real stores in town, especially for clothes and shoes. That way I see the right size and color immediately and do not have to mail anything back. Groceries I always buy fresh at the supermarket or market. Only heavy items or rare books I order online and have delivered because it is more convenient.

Candidate B:
On Saturday I normally have a fixed schedule for my errands. In the morning I first clean my apartment for an hour and then go to the supermarket. Sometimes I also have to take a parcel to the post office or parcel shop or quickly withdraw money at the bank. From late afternoon onward I then have time for my grandma or a quiet evening on the sofa.`,
    },
    teil3: {
      situation:
        'Sie wollen am Samstag zusammen ein großes Paket zum Paketshop (Post) bringen. Wann haben Sie beide Zeit? Finden Sie einen Termin.',
      situationEn:
        'On Saturday you want to bring a large parcel to the parcel shop (post office) together. When are both of you free? Find an appointment.',
      promptSummary:
        'Terminkalender Samstag (09:00–20:00): Gemeinsame freie Zeit für das große Paket finden',
      labelA: 'Prüfungsteilnehmer/in A – Samstag',
      slotsA: [
        { zeit: '09:00-12:00', termin: 'ausschlafen' },
        { zeit: '12:00-14:00', termin: 'Mittagessen mit Familie' },
        { zeit: '14:00-16:00', termin: '' },
        { zeit: '16:00-18:00', termin: 'Oma besuchen' },
        { zeit: '18:00-20:00', termin: '' },
      ],
      labelB: 'Prüfungsteilnehmer/in B – Samstag',
      slotsB: [
        { zeit: '09:00-12:00', termin: '' },
        { zeit: '12:00-14:00', termin: 'Sport machen' },
        { zeit: '14:00-16:00', termin: '' },
        { zeit: '16:00-18:00', termin: 'Einkaufen im Supermarkt' },
        { zeit: '18:00-20:00', termin: 'fernsehen' },
      ],
      bulletPointsSummary: [
        'Einziges gemeinsames freies Zeitfenster: 14:00–16:00 Uhr',
        'A besetzt: 09–12 ausschlafen, 12–14 Mittagessen, 16–18 Oma',
        'B besetzt: 12–14 Sport, 16–18 Einkaufen, 18–20 fernsehen',
      ],
      phrasesDe: [
        'Das Paket ist ziemlich schwer — wann können wir es am Samstag zusammen zum Paketshop tragen?',
        'Bis 14 Uhr habe ich leider keine Zeit, weil ich ausschlafe und mit meiner Familie esse.',
        'Wie wäre es zwischen 14:00 und 16:00 Uhr?',
        'Ja, von 14 bis 16 Uhr hat der Paketshop im Kiosk auf jeden Fall noch geöffnet!',
        'Super, dann treffen wir uns um 14:00 Uhr vor meiner Haustür!',
      ],
      phrasesEn: [
        'The parcel is quite heavy — when can we carry it together to the parcel shop on Saturday?',
        'Until 2 PM I unfortunately have no time because I am sleeping in and eating with my family.',
        'How about between 2:00 and 4:00 PM?',
        'Yes, from 2 to 4 PM the parcel shop at the kiosk is definitely still open!',
        'Great, then let us meet at 2:00 PM outside my front door!',
      ],
      dialogueDe: `A: Hallo! Unser Paket ist sehr groß und schwer, allein kann man es kaum tragen. Wann haben wir am Samstag zusammen Zeit, um es zum Paketshop zu bringen?
B: Von 9 bis 12 Uhr habe ich noch nichts vor — kannst du schon am Vormittag?
A: Am Samstag schlafe ich leider bis 12 Uhr aus und esse danach mit meiner Familie bis 14 Uhr zu Mittag. Wie sieht es ab 14:00 Uhr bei dir aus?
B: Von 12 bis 14 Uhr mache ich Sport, aber von 14:00 bis 16:00 Uhr bin ich komplett frei!
A: Perfekt! Um 16 Uhr muss ich nämlich meine Oma besuchen, und der Paketshop im Kiosk hat bis 18 Uhr offen.
B: Und ich gehe um 16 Uhr einkaufen und schaue abends fern. Also ist 14:00 bis 16:00 Uhr die perfekte Zeit!
A: Klasse! Ich klebe die Adresse schon auf den Karton, und um 14:00 Uhr tragen wir ihn zusammen weg.`,
      dialogueEn: `A: Hello! Our parcel is very big and heavy, one person can hardly carry it alone. When are we both free on Saturday to take it to the parcel shop?
B: From 9 to 12 I don’t have anything planned yet — can you make it in the morning?
A: On Saturday I unfortunately sleep in until 12 and then have lunch with my family until 2 PM. How does from 2:00 PM onward look for you?
B: From 12 to 2 PM I do sports, but from 2:00 to 4:00 PM I am completely free!
A: Perfect! At 4 PM I have to visit my grandma, and the parcel shop at the kiosk is open until 6 PM.
B: And I go shopping at 4 PM and watch TV in the evening. So 2:00 to 4:00 PM is the perfect time!
A: Awesome! I’ll stick the address onto the box beforehand, and at 2:00 PM we carry it over together.`,
    },
  }),

  // =========================================================================
  // SATZ 30: Reisen & Ferien, Sommerurlaub planen (Aufgabenblatt)
  // =========================================================================
  buildGoetheA2ExamSet({
    serialNumber: 'GOETHE-A2-SP-30',
    setTitleSuffix: 'Satz 30: Sommerurlaub planen',
    theme: 'Urlaub & Ferien, Reiseplanung, Gemeinsame Planung (Sommerurlaub)',
    teil1: {
      cardsA: ['Urlaub?', 'Strand?', 'Berge?', 'Koffer?'],
      cardsB: ['Sommer?', 'Hotel?', 'wandern?', 'Kamera?'],
      phrasesDe: [
        'Wohin fahren Sie im Sommer am liebsten in den Urlaub?',
        'Mögen Sie lieber Urlaub am Meer oder Urlaub in den Bergen?',
        'Übernachten Sie im Urlaub lieber im Hotel oder auf dem Campingplatz?',
        'Was packen Sie im Sommer immer zuerst in Ihren Koffer?',
        'Machen Sie im Urlaub viele Fotos mit der Kamera oder dem Handy?',
      ],
      phrasesEn: [
        'Where do you like going on vacation most in summer?',
        'Do you prefer a seaside vacation or a mountain vacation?',
        'On vacation do you prefer staying in a hotel or at a campsite?',
        'What do you always pack into your suitcase first in summer?',
        'Do you take many photos on vacation with your camera or phone?',
      ],
      dialogueDe: `• Urlaub? (Kandidat/in A):
Frage (A): Wie oft fahren Sie im Jahr in den Urlaub?
Antwort (B): Meistens mache ich im Sommer zwei Wochen lang Urlaub und im Winter noch ein kurzes Wochenende.

• Strand? (Kandidat/in A):
Frage (A): Liegen Sie im Urlaub gern den ganzen Tag am Strand?
Antwort (B): Ein oder zwei Tage am Strand finde ich super, aber danach möchte ich auch eine Stadt oder ein Museum besichtigen.

• Berge? (Kandidat/in A):
Frage (A): Waren Sie schon einmal in den Bergen im Urlaub?
Antwort (B): Ja, letzten August war ich in Österreich in den Bergen. Die Luft dort oben ist so frisch und klar!

• Koffer? (Kandidat/in A):
Frage (A): Packen Sie Ihren Koffer schon viele Tage vor der Reise?
Antwort (B): Nein, meistens packe ich erst am Abend vor der Abreise mit einer kleinen Checkliste.

• Sommer? (Kandidat/in B):
Frage (B): Warum reisen die meisten Menschen gern im Sommer?
Antwort (A): Weil man dann lange draußen sein kann, nicht so dicke Kleidung braucht und Kinder Schulferien haben.

• Hotel? (Kandidat/in B):
Frage (B): Was ist Ihnen bei einem Hotel besonders wichtig?
Antwort (A): Mir ist wichtig, dass das Zimmer sauber und ruhig ist und dass es morgens ein gutes Frühstück gibt.

• wandern? (Kandidat/in B):
Frage (B): Gehen Sie im Urlaub gern wandern?
Antwort (A): Ja, sehr gern! Eine drei- bis vierstündige Wanderung mit einem Picknick auf dem Berg ist für mich die beste Erholung.

• Kamera? (Kandidat/in B):
Frage (B): Benutzen Sie eine echte Kamera oder nur Ihr Handy?
Antwort (A): Für normale Urlaubsfotos reicht mein Smartphone völlig aus, weil die Qualität heute sehr gut ist.`,
      dialogueEn: `• vacation? (Candidate A):
Question (A): How often do you go on vacation per year?
Answer (B): Usually I take a two-week vacation in summer and another short weekend in winter.

• beach? (Candidate A):
Question (A): Do you enjoy lying on the beach all day on vacation?
Answer (B): One or two days at the beach I find great, though afterwards I also like visiting a city or museum.

• mountains? (Candidate A):
Question (A): Have you ever been to the mountains on vacation?
Answer (B): Yes, last August I was in the mountains in Austria. The air up there is so fresh and clear!

• suitcase? (Candidate A):
Question (A): Do you pack your suitcase many days before the trip?
Answer (B): No, usually I only pack the evening before departure using a short checklist.

• summer? (Candidate B):
Question (B): Why do most people like traveling in summer?
Answer (A): Because you can stay outside for a long time, do not need thick clothes, and children have school holidays.

• hotel? (Candidate B):
Question (B): What is especially important to you at a hotel?
Answer (A): It is important to me that the room is clean and quiet and that there is a good breakfast in the morning.

• hiking? (Candidate B):
Question (B): Do you enjoy going hiking on vacation?
Answer (A): Yes, very much! A three- to four-hour hike with a picnic on the mountain is the best relaxation for me.

• camera? (Candidate B):
Question (B): Do you use a real camera or just your mobile phone?
Answer (A): For normal vacation photos my smartphone is completely enough because the quality today is very good.`,
    },
    teil2: {
      questionA: 'Wie sieht Ihr perfekter Sommerurlaub aus?',
      branchesA: ['Meer oder Berge?', 'entspannen oder aktiv?', 'mit Familie/Freunden?', 'neues Essen probieren?'],
      questionB: 'Was machen Sie in den Ferien, wenn Sie zu Hause bleiben?',
      branchesB: ['Ausschlafen & Lesen?', 'Tagesausflüge?', 'Freunde im Café treffen?', 'etwas Neues lernen?'],
      phrasesDe: [
        'Mein perfekter Urlaub ist eine Mischung aus Erholung am Strand und kleinen Ausflügen.',
        'Im Urlaub probiere ich besonders gern landestypisches Essen in kleinen Restaurants.',
        'Auch zu Hause in den Ferien kann man tolle Tagesausflüge in die Umgebung machen.',
        'In meiner freien Zeit lese ich endlich dicke Bücher und treffe meine Freunde öfter.',
      ],
      phrasesEn: [
        'My perfect vacation is a mix of relaxing on the beach and taking short excursions.',
        'On vacation I especially love trying local food in small restaurants.',
        'Even at home during holidays you can make great day trips in the surrounding area.',
        'In my free time I finally read thick books and meet my friends more often.',
      ],
      speechDe: `Prüfungsteilnehmer/in A:
Für mich ist der perfekte Sommerurlaub eine gute Mischung aus Entspannung und Aktivität. Am liebsten fahre ich mit zwei guten Freunden an einen Ort am Meer, wo es aber auch schöne Natur für Spaziergänge gibt. Morgens schwimmen wir im warmen Wasser, nachmittags schauen wir uns alte Dörfer an und abends probieren wir typisches Essen in kleinen Lokalen. So vergesse ich den Arbeitsalltag komplett.

Prüfungsteilnehmer/in B:
Manchmal bleibe ich im Sommer auch einfach zu Hause und mache Urlaub in der eigenen Stadt. Morgens schlafe ich ohne Wecker aus und trinke in Ruhe Kaffee auf dem Balkon. Am Nachmittag mache ich kurze Tagesausflüge mit dem Fahrrad an den See oder besuche ein Freibad. Abends treffe ich mich gern mit Freunden im Biergarten oder im Café. Außerdem nutze ich die ruhige Zeit, um einen Fotokurs zu besuchen oder ein gutes Buch zu Ende zu lesen.`,
      speechEn: `Candidate A:
For me, the perfect summer vacation is a good mix of relaxation and activity. I prefer going with two close friends to a seaside town where there is also nice nature for walks. In the morning we swim in warm water, in the afternoon we look at old villages, and in the evening we try local food in small restaurants. That way I completely forget everyday work stress.

Candidate B:
Sometimes in summer I simply stay at home and vacation in my own city. In the morning I sleep in without an alarm clock and drink coffee peacefully on the balcony. In the afternoon I make short day trips by bicycle to the lake or visit an outdoor pool. In the evening I enjoy meeting friends at a beer garden or café. I also use the quiet time to attend a photography workshop or finish reading a good book.`,
    },
    teil3: {
      situation:
        'Sie möchten im Sommer zusammen in den Urlaub fahren. Planen Sie gemeinsam Ihren Sommerurlaub.',
      situationEn:
        'In summer you want to go on vacation together. Plan your summer vacation together.',
      promptSummary:
        'Aufgabenblatt: Sommerurlaub (Wohin? Wann? Verkehrsmittel? Übernachtung? Dauer? Aktivitäten?)',
      labelA: 'Prüfungsteilnehmer/in A',
      taskTitleA: 'Sommerurlaub',
      bulletsA: [
        'Wohin fahren? (Meer oder Berge)',
        'Wann fahren? (Juli oder August)',
        'Wie fahren? (Auto oder Zug)',
        'Wo übernachten? (Hotel oder Camping)',
        '...................?',
      ],
      labelB: 'Prüfungsteilnehmer/in B',
      taskTitleB: 'Sommerurlaub',
      bulletsB: [
        'Wie lange bleiben? (eine Woche oder zwei)',
        'Was mitnehmen? (Kleidung, Kamera)',
        'Was machen? (schwimmen, wandern)',
        'Wie viel Geld kostet die Reise?',
        '...................?',
      ],
      bulletPointsSummary: [
        'A: Wohin? · Wann? · Wie fahren? · Übernachtung? · ...?',
        'B: Wie lange? · Was mitnehmen? · Aktivitäten? · Budget/Kosten? · ...?',
      ],
      phrasesDe: [
        'Wollen wir im August eine Woche ans Meer oder in die Berge fahren?',
        'Mit dem Zug fahren wir ganz entspannt und müssen keinen Mietwagen bezahlen.',
        'Ein kleines Hotel mit Frühstück gefällt mir besser als Camping.',
        'Wenn wir ungefähr 500 Euro pro Person planen, reicht das für Zug, Hotel und Essen.',
        'Nehmen wir Badesachen, Wanderschuhe und eine gute Kamera mit!',
      ],
      phrasesEn: [
        'In August shall we go for one week to the sea or to the mountains?',
        'By train we travel very relaxed and do not have to pay for a rental car.',
        'I like a small hotel with breakfast better than camping.',
        'If we budget around 500 euros per person, that is enough for train, hotel, and food.',
        'Let us pack swimwear, hiking shoes, and a good camera!',
      ],
      dialogueDe: `A: Hallo! Ich freue mich schon sehr auf unseren gemeinsamen Sommerurlaub! Wohin sollen wir fahren — ans Meer oder in die Berge?
B: Am liebsten ans Meer, vielleicht nach Norditalien! Dort kann man am Strand schwimmen und trotzdem kleine Wanderungen in den Hügeln machen. Wann hast du frei — im Juli oder im August?
A: Die erste Woche im August passt mir am besten, also bleiben wir eine volle Woche, oder? Fahren wir mit dem Zug oder mit meinem Auto?
B: Mit dem Zug ist es viel entspannter, und im Zentrum von einem Küstenort braucht man gar kein Auto! Wollen wir in einem kleinen Hotel übernachten oder campen?
A: Im Hotel mit Frühstück! Nach dem Wandern und Schwimmen möchte ich ein richtiges Bett und eine Dusche haben. Wie viel darf die Woche kosten?
B: Mit Zug und einem einfachen Hotel mit Frühstück planen wir am besten etwa 550 Euro pro Person.
A: Das ist ein fairer Preis! Vergiss nicht Badesachen, leichte Sommerkleidung, Wanderschuhe und deine Kamera einzupacken. Ich buche heute Abend die Hotelzimmer!`,
      dialogueEn: `A: Hello! I am already looking forward so much to our summer vacation together! Where should we go — to the sea or to the mountains?
B: Best to the sea, maybe to northern Italy! There you can swim at the beach and still do small hikes in the hills. When are you free — in July or August?
A: The first week of August suits me best, so let’s stay one full week, okay? Should we go by train or in my car?
B: By train is much more relaxing, and in the center of a coastal town you don’t need a car at all! Should we stay in a small hotel or camp?
A: In a hotel with breakfast! After hiking and swimming I want a proper bed and a shower. How much may the week cost?
B: With train and a simple hotel with breakfast, let’s budget around 550 euros per person.
A: That is a fair price! Don’t forget to pack swimwear, light summer clothes, hiking shoes, and your camera. I’ll book the hotel rooms tonight!`,
    },
  }),
];
