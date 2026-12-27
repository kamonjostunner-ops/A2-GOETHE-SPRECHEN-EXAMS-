import { ExamSet } from '../types/exam';
import { buildGoetheA2ExamSet } from './goetheA2Builder';
import { OSD_A2_EXAM_SETS_PART2 } from './a2ExamSetsPart2';
import { OSD_A2_EXAM_SETS_PART3 } from './a2ExamSetsPart3';

export const OSD_A2_EXAM_SETS_PART1: ExamSet[] = [
  // =========================================================================
  // SATZ 01: Wohnung, Reparatur & Hilfe im Alltag (Terminkalender)
  // =========================================================================
  buildGoetheA2ExamSet({
    serialNumber: 'GOETHE-A2-SP-01',
    setTitleSuffix: 'Satz 01: Wohnung & Reparaturen',
    theme: 'Wohnung & Reparatur, Hilfe im Alltag, Gemeinsame Terminplanung (Regal kaufen & aufbauen)',
    teil1: {
      cardsA: ['kaputt?', 'reparieren?', 'Handwerker?', 'Vermieter?'],
      cardsB: ['helfen?', 'bauen?', 'Möbel?', 'Wohnung?'],
      phrasesDe: [
        'Was ist bei Ihnen zu Hause schon einmal kaputt gegangen?',
        'Können Sie kleine Dinge selbst reparieren?',
        'Wann rufen Sie einen Handwerker oder den Vermieter an?',
        'Wer hilft Ihnen, wenn Sie neue Möbel aufbauen?',
        'Wie gefällt Ihnen Ihre aktuelle Wohnung?',
      ],
      phrasesEn: [
        'What has broken at your home before?',
        'Can you repair small things yourself?',
        'When do you call a handyman or the landlord?',
        'Who helps you when you assemble new furniture?',
        'How do you like your current apartment?',
      ],
      dialogueDe: `• kaputt? (Kandidat/in A):
Frage (A): Was ist bei Ihnen in letzter Zeit kaputt gegangen?
Antwort (B): Letzte Woche ist meine Kaffeemaschine kaputt gegangen. Ich musste morgens leider Tee trinken, bis ich eine neue gekauft habe.

• reparieren? (Kandidat/in A):
Frage (A): Können Sie kaputte Sachen selbst reparieren?
Antwort (B): Kleine Sachen wie ein Fahrradlicht oder einen Stuhl repariere ich selbst. Aber bei Elektronik frage ich lieber einen Freund.

• Handwerker? (Kandidat/in A):
Frage (A): Haben Sie schon einmal einen Handwerker gerufen?
Antwort (B): Ja, im Winter war die Heizung im Wohnzimmer kalt. Der Handwerker kam am nächsten Tag und hat alles schnell in Ordnung gebracht.

• Vermieter? (Kandidat/in A):
Frage (A): Haben Sie einen netten Vermieter? Wann sprechen Sie mit ihm?
Antwort (B): Ja, mein Vermieter ist sehr freundlich und wohnt ganz in der Nähe. Ich rufe ihn immer an, wenn in der Wohnung ein größeres Problem ist.

• helfen? (Kandidat/in B):
Frage (B): Wer hilft Ihnen im Alltag, wenn Sie viel Arbeit haben?
Antwort (A): Mein Bruder und meine Nachbarin helfen mir oft. Wenn ich Hilfe beim Einkaufen oder Tragen brauche, kann ich sie immer fragen.

• bauen? (Kandidat/in B):
Frage (B): Haben Sie schon einmal etwas selbst gebaut oder aufgebaut?
Antwort (A): Ja, letzten Monat habe ich einen neuen Schreibtisch gekauft und zusammen mit meinem Freund aufgebaut. Das hat viel Spaß gemacht.

• Möbel? (Kandidat/in B):
Frage (B): Wo kaufen Sie meistens Ihre Möbel?
Antwort (A): Ich kaufe meine Möbel gern im Möbelhaus oder manchmal günstig online, weil ich praktische und helle Möbel mag.

• Wohnung? (Kandidat/in B):
Frage (B): Wie groß ist Ihre Wohnung und wie gefällt sie Ihnen?
Antwort (A): Meine Wohnung hat zwei Zimmer, eine kleine Küche und einen Balkon. Sie ist hell und ruhig, deshalb fühle ich mich dort sehr wohl.`,
      dialogueEn: `• broken? (Candidate A):
Question (A): What broke at your place recently?
Answer (B): Last week my coffee maker broke. Unfortunately I had to drink tea in the morning until I bought a new one.

• repair? (Candidate A):
Question (A): Can you repair broken things yourself?
Answer (B): I repair small things like a bike light or a chair myself. But with electronics I prefer to ask a friend.

• handyman? (Candidate A):
Question (A): Have you ever called a handyman?
Answer (B): Yes, in winter the heating in the living room was cold. The technician came the next day and fixed everything quickly.

• landlord? (Candidate A):
Question (A): Do you have a nice landlord? When do you speak with him?
Answer (B): Yes, my landlord is very friendly and lives nearby. I always call him whenever there is a bigger problem in the apartment.

• help? (Candidate B):
Question (B): Who helps you in everyday life when you have a lot of work?
Answer (A): My brother and my neighbor help me often. Whenever I need help shopping or carrying things, I can always ask them.

• build / assemble? (Candidate B):
Question (B): Have you ever built or assembled something yourself?
Answer (A): Yes, last month I bought a new desk and assembled it together with my friend. That was a lot of fun.

• furniture? (Candidate B):
Question (B): Where do you usually buy your furniture?
Answer (A): I like buying my furniture at the furniture store or sometimes cheaply online because I like practical and bright furniture.

• apartment? (Candidate B):
Question (B): How big is your apartment and how do you like it?
Answer (A): My apartment has two rooms, a small kitchen, and a balcony. It is bright and quiet, so I feel very comfortable there.`,
    },
    teil2: {
      questionA: 'Was machen Sie, wenn etwas in der Wohnung kaputt ist?',
      branchesA: ['selbst reparieren?', 'einen Handwerker rufen?', 'den Vermieter anrufen?', 'warten?'],
      questionB: 'Welche Hilfe brauchen Sie manchmal?',
      branchesB: ['beim Umzug?', 'beim Einkaufen?', 'beim Lernen?', 'beim Kochen?'],
      phrasesDe: [
        'Wenn bei mir in der Wohnung etwas kaputt ist, schaue ich zuerst selbst nach.',
        'Wenn das Problem groß ist, rufe ich meinen Vermieter oder einen Handwerker an.',
        'Manchmal brauche ich beim Umzug oder beim schweren Einkauf Hilfe.',
        'Beim Deutschlernen hilft mir mein Tandempartner sehr oft.',
        'Zusammen macht die Arbeit einfach mehr Spaß.',
      ],
      phrasesEn: [
        'When something breaks in my apartment, I check it myself first.',
        'If the problem is serious, I call my landlord or a handyman.',
        'Sometimes I need help with moving or heavy grocery shopping.',
        'My language partner helps me very often when studying German.',
        'Work is simply more fun together.',
      ],
      speechDe: `• Prüfungsteilnehmer/in A — Was machen Sie, wenn etwas in der Wohnung kaputt ist?:
Wenn bei mir in der Wohnung etwas kaputt ist, bleibe ich zuerst ruhig und schaue genau nach. Kleine Dinge, zum Beispiel eine Glühbirne wechseln oder einen lockeren Stuhl festschrauben, kann ich gut selbst reparieren. Ich habe dafür einen kleinen Werkzeugkasten zu Hause.
Wenn aber etwas mit dem Wasser oder der Elektrik nicht stimmt, versuche ich das nicht allein, sondern rufe sofort den Vermieter an. In meinem Mietvertrag steht, dass der Vermieter bei größeren Schäden helfen muss. Oft organisiert er dann direkt einen Handwerker, der einen Termin mit mir macht.
Manchmal muss man natürlich ein paar Tage auf einen Termin warten, aber bei Notfällen wie einer kaputten Heizung im Winter kann ich nicht lange warten und rufe gleich den Notdienst.

• Prüfungsteilnehmer/in B — Welche Hilfe brauchen Sie manchmal?:
Ich mache im Alltag vieles gern allein, aber in manchen Situationen brauche ich wirklich Hilfe. Besonders beim Umzug kann man nicht alles allein tragen: Letztes Jahr haben mir drei Freunde geholfen, meine schweren Kartons, das Bett und den Schrank in die neue Wohnung zu bringen.
Auch beim Einkaufen freue ich mich über Hilfe, wenn ich für eine Feier viele Getränke kaufen muss, weil ich kein eigenes Auto habe.
Beim Lernen von Deutsch brauche ich ebenfalls manchmal Unterstützung. Wenn ich eine Grammatikregel nicht verstehe, korrigiert meine Lehrerin oder eine Freundin meine Sätze.
Beim Kochen für viele Gäste bitte ich gern meine Familie um Hilfe beim Schneiden und Backen.`,
      speechEn: `• Candidate A — What do you do when something in the apartment is broken?:
When something breaks in my apartment, I stay calm at first and take a close look. Small things, for example changing a light bulb or tightening a loose chair, I can easily repair myself using a small toolbox at home.
However, if something is wrong with the water or electricity, I call the landlord right away. Often he arranges a handyman who schedules an appointment with me. Sometimes you have to wait a few days, yet in emergencies like broken heating in winter I call the emergency service immediately.

• Candidate B — What kind of help do you sometimes need?:
I like doing many things alone, yet in some situations I really need help. Especially when moving house, three friends helped me carry heavy boxes and furniture last year. I also appreciate help with heavy grocery shopping since I do not own a car. When learning German, a teacher or friend helps me check grammar, and when cooking for many guests I ask my family for help.`,
    },
    teil3: {
      situation:
        'Sie wollen am Samstag zusammen ein neues Regal für die Wohnung kaufen und aufbauen. Wann haben Sie beide Zeit? Finden Sie einen Termin.',
      situationEn:
        'On Saturday you want to buy and assemble a new shelf for the apartment together. When are both of you free? Find an appointment.',
      promptSummary: 'Samstag, 14. Oktober (09:00-20:00) · Terminkalender vergleichen.',
      labelA: 'Prüfungsteilnehmer/in A – Samstag, 14. Oktober',
      labelB: 'Prüfungsteilnehmer/in B – Samstag, 14. Oktober',
      slotsA: [
        { zeit: '09:00-12:00', termin: 'ausschlafen' },
        { zeit: '12:00-14:00', termin: 'Mittagessen mit Familie' },
        { zeit: '14:00-16:00', termin: '' },
        { zeit: '16:00-18:00', termin: 'Einkaufen im Supermarkt' },
        { zeit: '18:00-20:00', termin: '' },
      ],
      slotsB: [
        { zeit: '09:00-12:00', termin: '' },
        { zeit: '12:00-14:00', termin: 'Sport machen' },
        { zeit: '14:00-16:00', termin: '' },
        { zeit: '16:00-18:00', termin: 'Oma besuchen' },
        { zeit: '18:00-20:00', termin: 'fernsehen' },
      ],
      bulletPointsSummary: [
        '09:00-12:00 (A: ausschlafen | B: frei)',
        '12:00-14:00 (A: Mittagessen mit Familie | B: Sport machen)',
        '14:00-16:00 (A: frei | B: frei)',
        '16:00-18:00 (A: Einkaufen im Supermarkt | B: Oma besuchen)',
        '18:00-20:00 (A: frei | B: fernsehen)',
      ],
      phrasesDe: [
        'Wann hast du am Samstag Zeit, das neue Regal zu kaufen?',
        'Am Vormittag möchte ich gern ausschlafen.',
        'Zwischen 12 und 14 Uhr geht es leider nicht, weil ich mit meiner Familie esse.',
        'Wie sieht es bei dir am Nachmittag von 14 bis 16 Uhr aus?',
        'Abgemacht! Dann treffen wir uns um 14 Uhr vor dem Möbelhaus.',
      ],
      phrasesEn: [
        'When do you have time on Saturday to buy the new shelf?',
        'In the morning I would like to sleep in.',
        'Between 12 and 2 p.m. it does not work because I am eating with my family.',
        'How does 2 to 4 p.m. look for you?',
        'Deal! Then we meet at 2 p.m. in front of the furniture store.',
      ],
      dialogueDe: `A: Hallo! Wir wollen am Samstag, dem 14. Oktober, zusammen ein neues Regal kaufen und aufbauen. Wann hast du Zeit?
B: Hallo! Wie sieht es zwischen 9:00 und 12:00 Uhr aus? Da habe ich noch nichts vor.
A: Von 9:00 bis 12:00 Uhr möchte ich gern ausschlafen. Geht es vielleicht von 12:00 bis 14:00 Uhr?
B: Nein, um 12:00 Uhr mache ich leider Sport. Und bei dir?
A: Da esse ich mit meiner Familie zu Mittag. Aber von 14:00 bis 16:00 Uhr bin ich frei!
B: Ich auch! Später muss ich meine Oma besuchen und ab 18:00 Uhr fernsehen.
A: Perfekt! Dann treffen wir uns am Samstag um 14:00 Uhr beim Möbelhaus. Ich bringe Werkzeug mit!`,
      dialogueEn: `A: Hello! We want to buy and assemble a new shelf on Saturday, October 14. When are you free?
B: Hello! How does 9:00 to 12:00 look? I have nothing planned then.
A: From 9:00 to 12:00 I want to sleep in. How about 12:00 to 14:00?
B: No, at 12:00 I am doing sports. And you?
A: I am having lunch with my family then. But from 14:00 to 16:00 I am free!
B: Me too! Later I visit my grandma and watch TV from 18:00.
A: Perfect! Let us meet on Saturday at 14:00 at the furniture store. I will bring tools!`,
    },
  }),

  // =========================================================================
  // SATZ 02: Freizeit, Hobbys & Wochenende (Aufgabenblatt)
  // =========================================================================
  buildGoetheA2ExamSet({
    serialNumber: 'GOETHE-A2-SP-02',
    setTitleSuffix: 'Satz 02: Freizeit & Wochenende',
    theme: 'Freizeitgestaltung, Hobbys & Gemeinsame Terminplanung (Ausflug an den See)',
    teil1: {
      cardsA: ['Wochenende?', 'Hobby?', 'Freunde treffen?', 'Abend?'],
      cardsB: ['Sport?', 'lesen?', 'Park?', 'Kino?'],
      phrasesDe: [
        'Was machen Sie am Wochenende am liebsten?',
        'Welches Hobby haben Sie und wie oft machen Sie das?',
        'Wo treffen Sie sich meistens mit Ihren Freunden?',
        'Wie verbringen Sie Ihren Feierabend unter der Woche?',
        'Gehen Sie oft ins Kino oder lesen Sie lieber Bücher?',
      ],
      phrasesEn: [
        'What do you like doing most on the weekend?',
        'What hobby do you have and how often do you do it?',
        'Where do you usually meet your friends?',
        'How do you spend your evening during the week?',
        'Do you often go to the cinema or prefer reading books?',
      ],
      dialogueDe: `• Wochenende? (Kandidat/in A):
Frage (A): Was machen Sie normalerweise am Wochenende?
Antwort (B): Am Samstag schlafe ich etwas länger und gehe einkaufen. Am Sonntag treffe ich oft Freunde zum Kaffee oder mache einen Spaziergang.

• Hobby? (Kandidat/in A):
Frage (A): Haben Sie ein Lieblingshobby?
Antwort (B): Ja, ich fotografiere sehr gern in der Natur und backe am Sonntag oft einen Kuchen.

• Freunde treffen? (Kandidat/in A):
Frage (A): Wann und wo treffen Sie Ihre Freunde?
Antwort (B): Wir treffen uns meistens am Freitagabend im Café oder im Sommer abends im Stadtpark.

• Abend? (Kandidat/in A):
Frage (A): Was machen Sie abends nach der Arbeit oder nach dem Kurs?
Antwort (B): Nach dem Kurs koche ich etwas Warmes, telefoniere kurz mit meiner Familie und sehe noch eine Serie.

• Sport? (Kandidat/in B):
Frage (B): Treiben Sie in Ihrer Freizeit gern Sport?
Antwort (A): Ja, ich gehe zweimal pro Woche joggen und fahre im Sommer sehr viel mit dem Fahrrad.

• lesen? (Kandidat/in B):
Frage (B): Lesen Sie gern Bücher oder Zeitschriften?
Antwort (A): Ja, vor dem Schlafen lese ich jeden Abend etwa zwanzig Minuten einen Krimi oder kurze Geschichten auf Deutsch.

• Park? (Kandidat/in B):
Frage (B): Gehen Sie bei schönem Wetter oft in den Park?
Antwort (A): Sehr oft! Im Park sitzen wir auf der Wiese, essen Obst und spielen manchmal Federball.

• Kino? (Kandidat/in B):
Frage (B): Wann waren Sie das letzte Mal im Kino?
Antwort (A): Vor zwei Wochen habe ich mit meiner Schwester eine Komödie gesehen. Der Film war richtig lustig.`,
      dialogueEn: `• weekend? (Candidate A):
Question (A): What do you normally do on the weekend?
Answer (B): On Saturday I sleep in a bit and go shopping. On Sunday I often meet friends for coffee or take a walk.

• hobby? (Candidate A):
Question (A): Do you have a favorite hobby?
Answer (B): Yes, I love taking nature photos and often bake a cake on Sunday.

• meet friends? (Candidate A):
Question (A): When and where do you meet your friends?
Answer (B): We usually meet on Friday evening at a café or in the city park in summer.

• evening? (Candidate A):
Question (A): What do you do in the evening after work or class?
Answer (B): After class I cook something warm, call my family briefly, and watch a series.

• sports? (Candidate B):
Question (B): Do you enjoy doing sports in your free time?
Answer (A): Yes, I go jogging twice a week and ride my bicycle a lot in summer.

• read? (Candidate B):
Question (B): Do you like reading books or magazines?
Answer (A): Yes, before sleeping I read a crime novel or short German stories for about twenty minutes every evening.

• park? (Candidate B):
Question (B): Do you often go to the park in nice weather?
Answer (A): Very often! In the park we sit on the grass, eat fruit, and sometimes play badminton.

• cinema? (Candidate B):
Question (B): When were you at the cinema the last time?
Answer (A): Two weeks ago I watched a comedy with my sister. The film was really funny.`,
    },
    teil2: {
      questionA: 'Was machen Sie in Ihrer Freizeit am liebsten?',
      branchesA: ['allein zu Hause?', 'mit Freunden?', 'draußen in der Natur?', 'am Sonntag?'],
      questionB: 'Wie verbringen Sie ein schönes Wochenende?',
      branchesB: ['Ausschlafen?', 'Ausflüge?', 'Familie besuchen?', 'Einkaufen?'],
      phrasesDe: [
        'In meiner Freizeit bin ich gern aktiv, aber ich ruhe mich auch manchmal aus.',
        'Wenn ich zu Hause bin, koche ich gern oder höre Musik.',
        'Mit meinen Freunden gehe ich oft ins Café oder wir machen eine Radtour.',
        'Am Sonntag besuche ich manchmal meine Eltern zum Essen.',
        'Ein gutes Wochenende braucht Zeit für Erholung und schöne Erlebnisse.',
      ],
      phrasesEn: [
        'In my free time I like being active, yet I also rest sometimes.',
        'When I am at home, I like cooking or listening to music.',
        'With my friends I often go to a café or we take a bike ride.',
        'On Sunday I sometimes visit my parents for lunch.',
        'A good weekend needs time for rest and nice experiences.',
      ],
      speechDe: `• Prüfungsteilnehmer/in A — Was machen Sie in Ihrer Freizeit am liebsten?:
In meiner Freizeit brauche ich eine gute Mischung aus Ruhe und Bewegung. Wenn ich allein zu Hause bin, lese ich gern ein Buch, lerne neue deutsche Wörter oder koche ein leckeres Abendessen.
Am liebsten treffe ich mich aber am Abend mit meinen Freunden. Wir sitzen zusammen im Café, lachen viel und sprechen über unseren Alltag. Wenn die Sonne scheint, gehe ich sehr gern nach draußen in die Natur: Ich mache eine kleine Fahrradtour am Fluss oder gehe im Wald spazieren.
Am Sonntag mache ich keinen Stress. Morgens frühstücke ich lange mit Kaffee und frischen Brötchen, und nachmittags rufe ich meine Familie an oder bereite meine Woche vor.

• Prüfungsteilnehmer/in B — Wie verbringen Sie ein schönes Wochenende?:
Für mich beginnt ein schönes Wochenende schon am Freitagabend. Am Samstagmorgen schlafe ich zuerst bis neun Uhr aus, weil ich unter der Woche schon um halb sieben aufstehen muss.
Danach erledige ich meinen Einkauf auf dem Wochenmarkt, denn dort gibt es frisches Gemüse und gutes Brot.
Wenn das Wetter gut ist, mache ich am Samstag oder Sonntag gern einen Ausflug in die Berge oder an einen See in der Nähe.
Manchmal besuche ich am Sonntagnachmittag meine Familie. Wir trinken gemeinsam Kaffee, essen Kuchen und erzählen viel. So starte ich am Montag wieder fit in die neue Woche.`,
      speechEn: `• Candidate A — What do you like doing most in your free time?:
In my free time I need a good mix of rest and movement. When I am alone at home, I enjoy reading, learning German words, or cooking dinner. Most of all I like meeting friends at a café, and in sunny weather I go cycling by the river or walking in the woods. On Sunday I keep things relaxed with a long breakfast.

• Candidate B — How do you spend a nice weekend?:
For me a nice weekend starts on Friday evening. On Saturday morning I sleep in until 9 o'clock before doing my shopping at the farmers' market. When the weather is good, I like going on a day trip to the mountains or a nearby lake. On Sunday afternoon I often visit my family for coffee and cake.`,
    },
    teil3: {
      situation:
        'Sie möchten am Sonntag zusammen einen Ausflug an den See machen und dort ein Eis essen. Wann haben Sie beide Zeit? Finden Sie einen Termin.',
      situationEn:
        'On Sunday you want to take a trip to the lake together and eat ice cream there. When are both of you free? Find an appointment.',
      promptSummary:
        'Terminkalender Sonntag, 15. Oktober (09.00–20.00): Gemeinsame freie Uhrzeit für den Ausflug finden.',
      labelA: 'Prüfungsteilnehmer/in A – Sonntag, 15. Oktober',
      slotsA: [
        { zeit: '09.00', termin: '' },
        { zeit: '10.00', termin: 'ausschlafen' },
        { zeit: '11.00', termin: 'Frühstück mit Familie' },
        { zeit: '12.00', termin: 'Mittagessen bei Eltern' },
        { zeit: '13.00', termin: 'Mittagessen bei Eltern' },
        { zeit: '14.00', termin: '' },
        { zeit: '15.00', termin: '' },
        { zeit: '16.00', termin: '' },
        { zeit: '17.00', termin: 'Wohnung aufräumen' },
        { zeit: '18.00', termin: 'Deutsch-Hausaufgaben' },
        { zeit: '19.00', termin: 'Abendessen zu Hause' },
        { zeit: '20.00', termin: '' },
      ],
      labelB: 'Prüfungsteilnehmer/in B – Sonntag, 15. Oktober',
      slotsB: [
        { zeit: '09.00', termin: 'Brötchen holen' },
        { zeit: '10.00', termin: 'Sport machen' },
        { zeit: '11.00', termin: 'Sport machen' },
        { zeit: '12.00', termin: '' },
        { zeit: '13.00', termin: '' },
        { zeit: '14.00', termin: '' },
        { zeit: '15.00', termin: '' },
        { zeit: '16.00', termin: '' },
        { zeit: '17.00', termin: 'Oma besuchen' },
        { zeit: '18.00', termin: 'Oma besuchen' },
        { zeit: '19.00', termin: 'Kino mit Freunden' },
        { zeit: '20.00', termin: 'Kino mit Freunden' },
      ],
      bulletPointsSummary: [
        'Gemeinsam frei: 14.00–17.00 Uhr (3 Stunden Zeit)',
        'A besetzt: 10 ausschlafen, 11 Frühstück, 12–13 Eltern, 17–19 Haushalt & Lernen',
        'B besetzt: 09 Brötchen, 10–11 Sport, 17–18 Oma, 19–20 Kino',
      ],
      phrasesDe: [
        'Wann hast du am Sonntag Zeit für unseren Ausflug an den See?',
        'Am Vormittag schlafe ich aus und esse bei meinen Eltern zu Mittag.',
        'Bis 12.00 Uhr mache ich Sport, aber ab Mittag bin ich frei.',
        'Wie wäre es von 14.00 bis 17.00 Uhr? Da haben wir beide drei Stunden Zeit!',
        'Super! Treffen wir uns um 14.00 Uhr am Bahnhof!',
      ],
      phrasesEn: [
        'When are you free on Sunday for our trip to the lake?',
        'In the morning I sleep in and have lunch at my parents’ place.',
        'Until 12:00 I am doing sports, yet from noon onward I am free.',
        'How about 2:00 to 5:00 PM? We both have three hours free then!',
        'Great! Let us meet at 2:00 PM at the train station!',
      ],
      dialogueDe: `A: Hallo! Wir wollen am Sonntag, dem 15. Oktober, zusammen einen Ausflug an den See machen. Wann hast du Zeit?
B: Hallo! Um 10.00 und 11.00 Uhr mache ich leider Sport, aber ab 12.00 Uhr bin ich frei. Passt es dir mittags?
A: Von 12.00 bis 14.00 Uhr esse ich leider bei meinen Eltern zu Mittag. Aber ab 14.00 Uhr habe ich frei!
B: Von 14.00 bis 17.00 Uhr passt es mir super! Um 17.00 Uhr muss ich meine Oma besuchen und abends gehe ich ins Kino.
A: Ich muss um 17.00 Uhr auch meine Wohnung aufräumen und Hausaufgaben machen. Drei Stunden von 14.00 bis 17.00 Uhr sind perfekt!
B: Abgemacht! Dann treffen wir uns am Sonntag um 14.00 Uhr am Bahnhof und fahren zusammen an den See!`,
      dialogueEn: `A: Hello! We want to take a trip to the lake together on Sunday, October 15. When are you free?
B: Hello! At 10:00 and 11:00 I am doing sports, yet from 12:00 I am free. Does noon work for you?
A: From 12:00 to 14:00 I am having lunch at my parents’. But from 14:00 I am free!
B: From 14:00 to 17:00 works great for me! At 17:00 I visit my grandma and in the evening I go to the cinema.
A: I also have to tidy my apartment and do homework at 17:00. Three hours from 14:00 to 17:00 is perfect!
B: Agreed! Let us meet on Sunday at 14:00 at the station and ride to the lake together!`,
    },
  }),

  // =========================================================================
  // SATZ 03: Einkaufen, Kleidung & Mode (Terminkalender)
  // =========================================================================
  buildGoetheA2ExamSet({
    serialNumber: 'GOETHE-A2-SP-03',
    setTitleSuffix: 'Satz 03: Einkaufen & Kleidung',
    theme: 'Einkaufen, Kleidung & Preise, Gemeinsame Einkaufszeit am Samstag finden',
    teil1: {
      cardsA: ['Kleidung?', 'Einkaufszentrum?', 'Größe?', 'bezahlen?'],
      cardsB: ['Schuhe?', 'Online kaufen?', 'teuer?', 'Lieblingsfarbe?'],
      phrasesDe: [
        'Wo kaufen Sie meistens Ihre Kleidung?',
        'Gehen Sie lieber ins Einkaufszentrum oder bestellen Sie online?',
        'Wie bezahlen Sie beim Einkaufen — bar oder mit Karte?',
        'Welche Farben tragen Sie besonders gern?',
        'Wann haben Sie zuletzt neue Schuhe gekauft?',
      ],
      phrasesEn: [
        'Where do you usually buy your clothes?',
        'Do you prefer going to the mall or ordering online?',
        'How do you pay when shopping — cash or by card?',
        'Which colors do you especially like wearing?',
        'When did you last buy new shoes?',
      ],
      dialogueDe: `• Kleidung? (Kandidat/in A):
Frage (A): Welche Kleidung tragen Sie im Alltag am liebsten?
Antwort (B): Im Alltag trage ich am liebsten Jeans, ein bequemes T-Shirt und im Winter einen warmen Pullover.

• Einkaufszentrum? (Kandidat/in A):
Frage (A): Gehen Sie oft ins Einkaufszentrum?
Antwort (B): Ungefähr einmal im Monat gehe ich dorthin, wenn ich neue Sachen anprobieren möchte.

• Größe? (Kandidat/in A):
Frage (A): Finden Sie im Geschäft immer leicht Ihre Größe?
Antwort (B): Meistens ja, ich trage Größe M. Nur bei Hosen muss ich manchmal zwei Größen probieren.

• bezahlen? (Kandidat/in A):
Frage (A): Bezahlen Sie an der Kasse lieber bar oder mit Karte?
Antwort (B): Ich bezahle fast immer mit der Bankkarte, weil das schnell geht und ich nicht viel Bargeld brauche.

• Schuhe? (Kandidat/in B):
Frage (B): Wie viele Paar Schuhe haben Sie ungefähr?
Antwort (A): Ich habe etwa sechs Paar Schuhe: Sportschuhe, Stiefel für den Winter und schicke Schuhe für Feste.

• Online kaufen? (Kandidat/in B):
Frage (B): Kaufen Sie Kleidung manchmal im Internet?
Antwort (A): Manchmal bestelle ich T-Shirts online, aber Schuhe und Jacken kaufe ich lieber im Laden.

• teuer? (Kandidat/in B):
Frage (B): Kaufen Sie teure Markenkleidung oder achten Sie auf den Preis?
Antwort (A): Ich achte auf den Preis und kaufe gern im Schlussverkauf, wenn alles reduziert ist.

• Lieblingsfarbe? (Kandidat/in B):
Frage (B): Was ist Ihre Lieblingsfarbe bei Kleidung?
Antwort (A): Ich trage sehr gern Blau und Weiß, weil man diese Farben gut kombinieren kann.`,
      dialogueEn: `• clothes? (Candidate A):
Question (A): What clothes do you like wearing most in everyday life?
Answer (B): Every day I prefer jeans, a comfortable T-shirt, and a warm sweater in winter.

• shopping mall? (Candidate A):
Question (A): Do you often go to the shopping center?
Answer (B): Roughly once a month when I want to try on new items.

• size? (Candidate A):
Question (A): Do you always find your size easily in stores?
Answer (B): Usually yes, I wear size M, though with trousers I sometimes try two sizes.

• pay? (Candidate A):
Question (A): Do you prefer paying cash or by card at the register?
Answer (B): I almost always pay by bank card because it is quick.

• shoes? (Candidate B):
Question (B): Roughly how many pairs of shoes do you have?
Answer (A): I have about six pairs: sneakers, winter boots, and smart shoes for parties.

• buy online? (Candidate B):
Question (B): Do you sometimes buy clothes on the internet?
Answer (A): Sometimes I order T-shirts online, but I prefer buying shoes and jackets in a shop.

• expensive? (Candidate B):
Question (B): Do you buy expensive brands or watch the price?
Answer (A): I watch the price and like shopping during sales.

• favorite color? (Candidate B):
Question (B): What is your favorite color for clothes?
Answer (A): I really like blue and white because they are easy to combine.`,
    },
    teil2: {
      questionA: 'Wie und wo kaufen Sie gern ein?',
      branchesA: ['Supermarkt?', 'Kleidungsladen?', 'Wochenmarkt?', 'mit Freunden?'],
      questionB: 'Was ist Ihnen bei Kleidung wichtig?',
      branchesB: ['Preis?', 'Qualität?', 'Farbe & Stil?', 'bequem sein?'],
      phrasesDe: [
        'Lebensmittel kaufe ich meistens im Supermarkt oder auf dem Wochenmarkt.',
        'Beim Kleiderkauf gehe ich gern mit einer Freundin zusammen in die Stadt.',
        'Mir ist wichtig, dass die Kleidung bequem ist und nicht zu teuer ist.',
        'Gute Qualität hält lange, deshalb schaue ich auf den Stoff.',
        'Am Wochenende habe ich mehr Zeit zum Einkaufen als unter der Woche.',
      ],
      phrasesEn: [
        'I usually buy groceries at the supermarket or farmers market.',
        'When shopping for clothes I like going downtown with a friend.',
        'It matters to me that clothes are comfortable and not too expensive.',
        'Good quality lasts long, so I check the fabric.',
        'On weekends I have more time for shopping than on weekdays.',
      ],
      speechDe: `• Prüfungsteilnehmer/in A — Wie und wo kaufen Sie gern ein?:
Ich kaufe je nach Produkt an verschiedenen Orten ein. Frisches Obst, Gemüse und Käse hole ich am Samstagmorgen gern auf dem Wochenmarkt, weil dort alles besonders frisch schmeckt. Normale Dinge wie Milch, Nudeln und Waschmittel kaufe ich im Supermarkt um die Ecke.
Wenn ich neue Kleidung brauche, gehe ich in die Innenstadt in einen Kleidungsladen, denn dort kann ich alles direkt anprobieren. Am liebsten gehe ich mit meiner besten Freundin einkaufen, weil sie mir ehrlich sagt, was mir gut steht, und wir danach zusammen einen Kaffee trinken.

• Prüfungsteilnehmer/in B — Was ist Ihnen bei Kleidung wichtig?:
Bei Kleidung sind für mich mehrere Punkte wichtig. An erster Stelle steht, dass die Kleidung bequem ist. Ich muss mich bei der Arbeit und in der Freizeit darin wohlfühlen.
Zweitens achte ich auf den Preis und auf gute Qualität. Eine Winterjacke oder gute Schuhe dürfen auch etwas mehr kosten, wenn sie mehrere Jahre halten.
Bei Farben und Stil mag ich klassische und ruhige Farben wie Dunkelblau, Grau oder Beige, weil ich sie jeden Tag schnell kombinieren kann.`,
      speechEn: `• Candidate A — How and where do you like shopping?:
I shop in different places depending on what I need. Fresh fruit and vegetables I buy at the Saturday farmers' market, while everyday staples come from the nearby supermarket. For clothes I visit downtown shops with my best friend so I can try things on and grab a coffee afterwards.

• Candidate B — What matters to you about clothes?:
First of all, clothes must be comfortable so I feel good at work and in my free time. Secondly, I balance price and quality: a winter coat or sturdy shoes can cost a bit more if they last several years. For colors I prefer navy, gray, or beige because they match easily.`,
    },
    teil3: {
      situation:
        'Sie sind beide auf die Hochzeit eines Freundes eingeladen und möchten am Freitag zusammen ein Geschenk und schicke Kleidung einkaufen. Wann haben Sie beide Zeit?',
      situationEn:
        'You are both invited to a friend’s wedding and want to shop together for a gift and nice clothes on Friday. When are both of you free?',
      promptSummary: 'Freitag, 20. Oktober (10:00-20:00) · Gemeinsame Einkaufszeit finden.',
      labelA: 'Prüfungsteilnehmer/in A – Freitag, 20. Oktober',
      labelB: 'Prüfungsteilnehmer/in B – Freitag, 20. Oktober',
      slotsA: [
        { zeit: '10:00-12:00', termin: 'Deutschkurs' },
        { zeit: '12:00-14:00', termin: 'Arzttermin' },
        { zeit: '14:00-16:00', termin: 'Hausaufgaben machen' },
        { zeit: '16:00-18:00', termin: '' },
        { zeit: '18:00-20:00', termin: 'Abendessen bei Eltern' },
      ],
      slotsB: [
        { zeit: '10:00-12:00', termin: '' },
        { zeit: '12:00-14:00', termin: 'Mittagspause im Büro' },
        { zeit: '14:00-16:00', termin: 'im Büro arbeiten' },
        { zeit: '16:00-18:00', termin: '' },
        { zeit: '18:00-20:00', termin: 'Fitnessstudio' },
      ],
      bulletPointsSummary: [
        '10:00-12:00 (A: Deutschkurs | B: frei)',
        '12:00-14:00 (A: Arzttermin | B: Mittagspause im Büro)',
        '14:00-16:00 (A: Hausaufgaben | B: Büro)',
        '16:00-18:00 (A: frei | B: frei)',
        '18:00-20:00 (A: Abendessen bei Eltern | B: Fitnessstudio)',
      ],
      phrasesDe: [
        'Wann hast du am Freitag Zeit zum Einkaufen?',
        'Am Vormittag habe ich leider meinen Deutschkurs.',
        'Bis 16:00 Uhr muss ich noch arbeiten.',
        'Von 16:00 bis 18:00 Uhr habe ich frei. Passt dir das?',
        'Super! Dann treffen wir uns um 16:00 Uhr vor dem Kaufhaus.',
      ],
      phrasesEn: [
        'When are you free on Friday to go shopping?',
        'In the morning I unfortunately have my German class.',
        'Until 4:00 p.m. I still have to work.',
        'From 4:00 to 6:00 p.m. I am free. Does that work for you?',
        'Great! Then let us meet at 4:00 p.m. in front of the department store.',
      ],
      dialogueDe: `A: Hallo! Wir müssen am Freitag ein Hochzeitsgeschenk kaufen. Hast du vormittags von 10:00 bis 12:00 Uhr Zeit?
B: Von 10:00 bis 12:00 Uhr bin ich frei, aber kannst du da?
A: Oh, stimmt, da habe ich leider Deutschkurs und danach bis 14:00 Uhr einen Arzttermin. Wie sieht es um 14:00 Uhr aus?
B: Um 14:00 Uhr arbeite ich noch im Büro. Erst ab 16:00 Uhr habe ich Feierabend.
A: Perfekt! Von 16:00 bis 18:00 Uhr bin ich auch völlig frei, und danach muss ich zu meinen Eltern.
B: Ich gehe um 18:00 Uhr ins Fitnessstudio. Dann passt 16:00 bis 18:00 Uhr genau! Treffen wir uns um 16:00 Uhr am Eingang vom Kaufhaus!`,
      dialogueEn: `A: Hello! We need to buy a wedding gift on Friday. Are you free from 10:00 to 12:00?
B: From 10:00 to 12:00 I am free, can you make it then?
A: Oh right, I have German class then and a doctor appointment until 14:00. What about 14:00?
B: At 14:00 I am still working at the office. I only finish at 16:00.
A: Perfect! From 16:00 to 18:00 I am completely free too, and after that I eat at my parents'.
B: I go to the gym at 18:00. So 16:00 to 18:00 fits right in! Let us meet at 16:00 at the store entrance!`,
    },
  }),

  // =========================================================================
  // SATZ 04: Essen, Trinken & Kochen (Aufgabenblatt)
  // =========================================================================
  buildGoetheA2ExamSet({
    serialNumber: 'GOETHE-A2-SP-04',
    setTitleSuffix: 'Satz 04: Essen & Kochen',
    theme: 'Ernährung, Kochen zu Hause & Gemeinsame Terminplanung (Abendessen kochen)',
    teil1: {
      cardsA: ['Frühstück?', 'Lieblingsessen?', 'kochen?', 'Restaurant?'],
      cardsB: ['Obst?', 'Kaffee oder Tee?', 'Mittagessen?', 'süß?'],
      phrasesDe: [
        'Was essen Sie morgens zum Frühstück?',
        'Kochen Sie unter der Woche oft selbst?',
        'Wie oft gehen Sie ins Restaurant essen?',
        'Trinken Sie morgens lieber Kaffee oder Tee?',
        'Welches Obst und Gemüse essen Sie besonders gern?',
      ],
      phrasesEn: [
        'What do you eat for breakfast in the morning?',
        'Do you often cook yourself during the week?',
        'How often do you eat out at a restaurant?',
        'Do you prefer drinking coffee or tea in the morning?',
        'Which fruits and vegetables do you like eating most?',
      ],
      dialogueDe: `• Frühstück? (Kandidat/in A):
Frage (A): Was essen Sie normalerweise zum Frühstück?
Antwort (B): Ich esse meistens ein Brötchen mit Käse oder Marmelade und trinke dazu eine Tasse Kaffee.

• Lieblingsessen? (Kandidat/in A):
Frage (A): Was ist Ihr Lieblingsessen?
Antwort (B): Ich esse sehr gern Pasta mit frischer Tomatensoße und viel Basilikum.

• kochen? (Kandidat/in A):
Frage (A): Kochen Sie oft selbst oder essen Sie oft auswärts?
Antwort (B): Unter der Woche koche ich abends fast jeden Tag etwas Schnelles, weil es gesünder und billiger ist.

• Restaurant? (Kandidat/in A):
Frage (A): In welches Restaurant gehen Sie am liebsten?
Antwort (B): Am Wochenende gehe ich manchmal mit Freunden zum Italiener oder in ein kleines asiatisches Restaurant.

• Obst? (Kandidat/in B):
Frage (B): Welches Obst mögen Sie am liebsten?
Antwort (A): Ich esse jeden Tag einen Apfel oder eine Banane, und im Sommer liebe ich frische Erdbeeren.

• Kaffee oder Tee? (Kandidat/in B):
Frage (B): Trinken Sie lieber Kaffee oder Tee?
Antwort (A): Morgens brauche ich unbedingt einen Kaffee, aber am Abend trinke ich lieber warmen Kräutertee.

• Mittagessen? (Kandidat/in B):
Frage (B): Wo essen Sie mittags meistens?
Antwort (A): Mittags esse ich oft in der Kantine oder bringe mir einen Salat von zu Hause mit.

• süß? (Kandidat/in B):
Frage (B): Essen Sie gern süße Sachen wie Kuchen oder Schokolade?
Antwort (A): Ja, nach dem Mittagessen esse ich manchmal ein kleines Stück Schokolade oder am Sonntag Kuchen.`,
      dialogueEn: `• breakfast? (Candidate A):
Question (A): What do you normally eat for breakfast?
Answer (B): I usually eat a bread roll with cheese or jam and drink a cup of coffee.

• favorite food? (Candidate A):
Question (A): What is your favorite meal?
Answer (B): I really enjoy pasta with fresh tomato sauce and lots of basil.

• cook? (Candidate A):
Question (A): Do you often cook yourself or eat out?
Answer (B): During the week I cook something quick almost every evening because it is healthier and cheaper.

• restaurant? (Candidate A):
Question (A): Which restaurant do you like going to most?
Answer (B): On weekends I sometimes go to an Italian or small Asian restaurant with friends.

• fruit? (Candidate B):
Question (B): What fruit do you like best?
Answer (A): I eat an apple or banana every day, and in summer I love fresh strawberries.

• coffee or tea? (Candidate B):
Question (B): Do you prefer coffee or tea?
Answer (A): In the morning I definitely need coffee, while in the evening I prefer warm herbal tea.

• lunch? (Candidate B):
Question (B): Where do you usually eat lunch?
Answer (A): At noon I often eat in the cafeteria or bring a salad from home.

• sweet? (Candidate B):
Question (B): Do you like eating sweet things like cake or chocolate?
Answer (A): Yes, after lunch I sometimes have a small piece of chocolate or cake on Sunday.`,
    },
    teil2: {
      questionA: 'Wie sieht Ihr Essen im Alltag aus?',
      branchesA: ['Frühstück?', 'Mittagspause?', 'Abendessen?', 'Getränke?'],
      questionB: 'Kochen Sie gern und was können Sie gut kochen?',
      branchesB: ['Alltagsgerichte?', 'Einkaufen für das Essen?', 'Rezepte lernen?', 'für Gäste kochen?'],
      phrasesDe: [
        'Morgens frühstücke ich nur klein, aber mittags esse ich etwas Warmes.',
        'Am Abend esse ich gern zusammen mit meiner Familie.',
        'Ich trinke den ganzen Tag viel stilles Wasser.',
        'Am besten kann ich Suppen, Reisgerichte und Gemüseauflauf kochen.',
        'Für Gäste koche ich gern ein Drei-Gänge-Menü.',
      ],
      phrasesEn: [
        'In the morning I have a light breakfast, and at noon something warm.',
        'In the evening I enjoy eating together with my family.',
        'I drink plenty of still water throughout the day.',
        'The dishes I cook best are soups, rice dishes, and vegetable bakes.',
        'For guests I enjoy cooking a three-course meal.',
      ],
      speechDe: `• Prüfungsteilnehmer/in A — Wie sieht Ihr Essen im Alltag aus?:
Unter der Woche esse ich sehr regelmäßig. Zum Frühstück nehme ich meistens Müsli mit Joghurt und Banane, weil das schnell geht und Energie gibt.
In der Mittagspause um halb eins gehe ich mit Kollegen essen oder mache mir ein warmes Gericht in der Mikrowelle.
Am Abend gegen sieben Uhr koche ich oft Gemüse, Fisch oder Brotzeit mit Salat. Über den Tag verteilt trinke ich ungefähr zwei Liter Wasser und ab und zu einen Tee.

• Prüfungsteilnehmer/in B — Kochen Sie gern und was können Sie gut kochen?:
Ja, ich koche sehr gern, besonders am Wochenende, wenn ich mehr Zeit habe. Im Alltag mache ich schnelle Gerichte wie Nudelpfanne oder Gemüsesuppe.
Die Zutaten kaufe ich frisch im Supermarkt oder auf dem Markt ein. Neue Rezepte lerne ich oft durch Kochvideos im Internet oder von meiner Mutter.
Wenn Freunde zu Besuch kommen, koche ich besonders gern ein großes Curry mit Reis und backe zum Nachtisch einen Apfelkuchen.`,
      speechEn: `• Candidate A — What do your meals look like in everyday life?:
During the week I eat very regularly: muesli with yogurt and banana for breakfast, a warm meal with colleagues at lunch, and vegetables or bread with salad around 7 p.m. I drink roughly two liters of water a day.

• Candidate B — Do you enjoy cooking and what can you cook well?:
Yes, I love cooking, especially on weekends. On weekdays I make quick pasta or vegetable soup with fresh ingredients. I learn new recipes online or from my mother, and for guests I love making curry with rice and apple cake.`,
    },
    teil3: {
      situation:
        'Sie möchten am Samstag zusammen einkaufen gehen und ein Abendessen kochen. Wann haben Sie beide Zeit? Finden Sie einen Termin.',
      situationEn:
        'On Saturday you want to go shopping together and cook dinner. When are both of you free? Find an appointment.',
      promptSummary:
        'Terminkalender Samstag, 21. Oktober (09.00–20.00): Gemeinsame Zeit zum Einkaufen & Kochen finden.',
      labelA: 'Prüfungsteilnehmer/in A – Samstag, 21. Oktober',
      slotsA: [
        { zeit: '09.00', termin: '' },
        { zeit: '10.00', termin: 'Deutschkurs' },
        { zeit: '11.00', termin: 'Deutschkurs' },
        { zeit: '12.00', termin: 'Mittagessen mit Schwester' },
        { zeit: '13.00', termin: 'Mittagessen mit Schwester' },
        { zeit: '14.00', termin: 'Fahrrad reparieren' },
        { zeit: '15.00', termin: 'Wäsche waschen' },
        { zeit: '16.00', termin: '' },
        { zeit: '17.00', termin: '' },
        { zeit: '18.00', termin: '' },
        { zeit: '19.00', termin: 'Telefonat mit Eltern' },
        { zeit: '20.00', termin: 'Telefonat mit Eltern' },
      ],
      labelB: 'Prüfungsteilnehmer/in B – Samstag, 21. Oktober',
      slotsB: [
        { zeit: '09.00', termin: 'ausschlafen' },
        { zeit: '10.00', termin: 'ausschlafen' },
        { zeit: '11.00', termin: 'Fitnessstudio' },
        { zeit: '12.00', termin: 'Fitnessstudio' },
        { zeit: '13.00', termin: '' },
        { zeit: '14.00', termin: 'Oma besuchen' },
        { zeit: '15.00', termin: 'Oma besuchen' },
        { zeit: '16.00', termin: '' },
        { zeit: '17.00', termin: '' },
        { zeit: '18.00', termin: '' },
        { zeit: '19.00', termin: 'Fußballspiel anschauen' },
        { zeit: '20.00', termin: 'Fußballspiel anschauen' },
      ],
      bulletPointsSummary: [
        'Gemeinsam frei: 16.00–19.00 Uhr (Einkaufen, Kochen & Essen)',
        'A besetzt: 10–11 Deutschkurs, 12–13 Schwester, 14–15 Haushalt, 19–20 Eltern',
        'B besetzt: 09–10 ausschlafen, 11–12 Fitnessstudio, 14–15 Oma, 19–20 Fußball',
      ],
      phrasesDe: [
        'Wann können wir am Samstag zusammen einkaufen und kochen?',
        'Am Vormittag habe ich Deutschkurs und danach esse ich mit meiner Schwester.',
        'Bis 16.00 Uhr besuche ich noch meine Oma.',
        'Von 16.00 bis 19.00 Uhr sind wir beide frei!',
        'Perfekt! Wir treffen uns um 16.00 Uhr am Supermarkt und kochen danach bei mir.',
      ],
      phrasesEn: [
        'When can we shop and cook together on Saturday?',
        'In the morning I have German class and then eat with my sister.',
        'Until 4:00 PM I am still visiting my grandma.',
        'From 4:00 to 7:00 PM we are both free!',
        'Perfect! Let us meet at 4:00 PM at the supermarket and cook at my place afterward.',
      ],
      dialogueDe: `A: Hallo! Wir wollen am Samstag zusammen einkaufen gehen und ein Abendessen kochen. Hast du um 9.00 Uhr Zeit?
B: Um 9.00 Uhr schlafe ich noch aus und gehe um 11.00 Uhr ins Fitnessstudio. Wie wäre es um 13.00 Uhr?
A: Von 12.00 bis 14.00 Uhr esse ich mit meiner Schwester, danach repariere ich mein Fahrrad und wasche Wäsche. Wie sieht es ab 16.00 Uhr aus?
B: Bis 16.00 Uhr bin ich bei meiner Oma, aber von 16.00 bis 19.00 Uhr habe ich komplett frei!
A: Klasse! Um 19.00 Uhr telefoniere ich mit meinen Eltern, und du schaust wohl Fußball, oder?
B: Ja, genau! Drei Stunden von 16.00 bis 19.00 Uhr reichen super zum Einkaufen, Kochen und Essen! Treffen wir uns um 16.00 Uhr vor dem Supermarkt!`,
      dialogueEn: `A: Hello! We want to go shopping together on Saturday and cook dinner. Are you free at 9:00?
B: At 9:00 I am still sleeping in and go to the gym at 11:00. How about 13:00?
A: From 12:00 to 14:00 I eat with my sister, then fix my bike and do laundry. How does from 16:00 onward look?
B: Until 16:00 I am at my grandma’s, yet from 16:00 to 19:00 I am completely free!
A: Great! At 19:00 I call my parents, and you are watching soccer, right?
B: Exactly! Three hours from 16:00 to 19:00 is plenty for shopping, cooking, and eating! Let us meet at 16:00 outside the supermarket!`,
    },
  }),

  // =========================================================================
  // SATZ 05: Reisen, Urlaub & Hotel (Aufgabenblatt)
  // =========================================================================
  buildGoetheA2ExamSet({
    serialNumber: 'GOETHE-A2-SP-05',
    setTitleSuffix: 'Satz 05: Reisen & Urlaub',
    theme: 'Urlaubsziele, Transportmittel & Gemeinsame Terminplanung (Wochenendreise buchen)',
    teil1: {
      cardsA: ['Urlaub?', 'Reiseziel?', 'Zug oder Flugzeug?', 'Hotel?'],
      cardsB: ['Koffer packen?', 'Sommer?', 'Meer oder Berge?', 'Fotos?'],
      phrasesDe: [
        'Wohin fahren Sie am liebsten in den Urlaub?',
        'Reisen Sie lieber mit dem Zug, Auto oder Flugzeug?',
        'Übernachten Sie im Hotel oder in einer Ferienwohnung?',
        'Was packen Sie immer zuerst in Ihren Koffer?',
        'Machen Sie im Urlaub viele Fotos?',
      ],
      phrasesEn: [
        'Where do you like going on vacation most?',
        'Do you prefer traveling by train, car, or plane?',
        'Do you stay in a hotel or a holiday apartment?',
        'What do you always pack first in your suitcase?',
        'Do you take many photos on vacation?',
      ],
      dialogueDe: `• Urlaub? (Kandidat/in A):
Frage (A): Wie oft machen Sie im Jahr Urlaub?
Antwort (B): Normalerweise mache ich im Sommer zwei Wochen Urlaub und im Winter noch ein paar Tage frei.

• Reiseziel? (Kandidat/in A):
Frage (A): Was war Ihr schönstes Reiseziel?
Antwort (B): Vor zwei Jahren war ich in Österreich in den Bergen. Die Natur und die Seen waren wunderschön.

• Zug oder Flugzeug? (Kandidat/in A):
Frage (A): Fahren Sie lieber mit dem Zug oder fliegen Sie lieber?
Antwort (B): Kurze Strecken fahre ich lieber mit dem Zug, weil man bequem sitzen und aus dem Fenster schauen kann.

• Hotel? (Kandidat/in A):
Frage (A): Schlafen Sie lieber im Hotel oder auf dem Campingplatz?
Antwort (B): Ich schlafe lieber im kleinen Hotel mit Frühstück, weil ich ein bequemes Bett mag.

• Koffer packen? (Kandidat/in B):
Frage (B): Was darf beim Kofferpacken nie fehlen?
Antwort (A): Mein Reisepass, bequeme Schuhe, das Handy-Ladegerät und eine Regenjacke müssen immer mit.

• Sommer? (Kandidat/in B):
Frage (B): Was machen Sie im Sommerurlaub am liebsten?
Antwort (A): Im Sommer schwimme ich gern, lese am Strand und esse abends draußen Eis.

• Meer oder Berge? (Kandidat/in B):
Frage (B): Mögen Sie das Meer oder die Berge lieber?
Antwort (A): Ich mag beides, aber im August fahre ich am liebsten ans Meer, weil ich das warme Wasser liebe.

• Fotos? (Kandidat/in B):
Frage (B): Was machen Sie nach dem Urlaub mit Ihren Fotos?
Antwort (A): Ich zeige die besten Fotos meiner Familie und drucke manchmal ein kleines Fotoalbum.`,
      dialogueEn: `• vacation? (Candidate A):
Question (A): How often do you take a vacation each year?
Answer (B): Usually two weeks in summer and a few days off in winter.

• destination? (Candidate A):
Question (A): What was your nicest travel destination?
Answer (B): Two years ago I went to Austria in the mountains; the nature was wonderful.

• train or plane? (Candidate A):
Question (A): Do you prefer traveling by train or flying?
Answer (B): For shorter trips I prefer the train because you sit comfortably and enjoy the view.

• hotel? (Candidate A):
Question (A): Do you prefer staying in a hotel or camping?
Answer (B): I prefer a small hotel with breakfast because I like a comfortable bed.

• packing? (Candidate B):
Question (B): What must never be missing when packing?
Answer (A): My passport, comfortable shoes, phone charger, and a rain jacket.

• summer? (Candidate B):
Question (B): What do you enjoy most on summer holidays?
Answer (A): Swimming, reading at the beach, and eating ice cream outdoors.

• sea or mountains? (Candidate B):
Question (B): Do you prefer the sea or the mountains?
Answer (A): Both, though in August I prefer the sea for warm water.

• photos? (Candidate B):
Question (B): What do you do with your vacation photos?
Answer (A): I show them to my family and sometimes print a small photo book.`,
    },
    teil2: {
      questionA: 'Wie war Ihr letzter Urlaub?',
      branchesA: ['Wohin und wann?', 'Mit wem?', 'Wo gewohnt?', 'Was erlebt?'],
      questionB: 'Wie reisen Sie am liebsten?',
      branchesB: ['Verkehrsmittel?', 'Unterkunft?', 'Aktivitäten vor Ort?', 'Essen im Urlaub?'],
      phrasesDe: [
        'Mein letzter Urlaub war im Juli an der Ostsee.',
        'Ich bin zusammen mit meiner Familie für eine Woche dorthin gefahren.',
        'Wir haben in einer gemütlichen Ferienwohnung gewohnt.',
        'Ich reise am liebsten mit der Bahn, weil es stressfrei ist.',
        'Im Urlaub probiere ich gern regionale Spezialitäten.',
      ],
      phrasesEn: [
        'My last vacation was in July at the Baltic Sea.',
        'I traveled there together with my family for one week.',
        'We stayed in a cozy holiday apartment.',
        'I prefer traveling by train because it is stress-free.',
        'On vacation I enjoy trying regional specialties.',
      ],
      speechDe: `• Prüfungsteilnehmer/in A — Wie war Ihr letzter Urlaub?:
Mein letzter Urlaub war im letzten Sommer im August. Ich bin zusammen mit zwei Freunden für sechs Tage nach München und in die Alpen gefahren.
Wir haben in einer kleinen Pension gewohnt, die nicht teuer, aber sehr sauber war. Morgens gab es ein tolles Frühstück.
Tagsüber haben wir Museen besucht, sind mit dem Schiff über einen See gefahren und haben eine leichte Wanderung gemacht. Das Wetter war meistens sonnig, und der Urlaub war für mich sehr erholsam.

• Prüfungsteilnehmer/in B — Wie reisen Sie am liebsten?:
Wenn ich verreise, nehme ich am liebsten den Zug, weil ich im Zug lesen oder Musik hören kann und keinen Stau habe.
Bei der Unterkunft buche ich meistens ein kleines Hotel im Zentrum oder ein Apartment, damit ich alles zu Fuß erreichen kann.
Vor Ort mache ich gern eine Stadtführung, besuche Sehenswürdigkeiten und sitze in schönen Straßencafés. Außerdem probiere ich im Urlaub immer das lokale Essen und kaufe kleine Souvenirs für meine Freunde.`,
      speechEn: `• Candidate A — How was your last vacation?:
My last holiday was in August. Two friends and I traveled to Munich and the Alps for six days, staying in a clean, affordable guesthouse with great breakfast. We visited museums, took a boat ride across a lake, and went on an easy hike.

• Candidate B — How do you like traveling most?:
I prefer traveling by train so I can read without traffic jams. I usually book a central hotel or apartment within walking distance of sights, join a city tour, and sample local food.`,
    },
    teil3: {
      situation:
        'Sie wollen zusammen eine Reise nach Salzburg machen und am Wochenende gemeinsam Fahrkarten und ein Hotel online buchen. Wann haben Sie beide Zeit? Finden Sie einen Termin.',
      situationEn:
        'You want to take a trip to Salzburg together and book train tickets and a hotel online this weekend. When are both of you free? Find an appointment.',
      promptSummary:
        'Wochenend-Terminkalender (Samstag & Sonntag): Gemeinsame Zeit zum Reisebuchen finden.',
      labelA: 'Prüfungsteilnehmer/in A',
      firstDayLabelA: 'Samstag',
      slotsA: [
        { zeit: '09:00-12:00', termin: 'Wohnung putzen' },
        { zeit: '12:00-14:00', termin: '' },
        { zeit: '14:00-16:00', termin: 'Geburtstag bei Tante' },
        { zeit: '16:00-18:00', termin: 'Einkaufen im Supermarkt' },
        { zeit: '18:00-20:00', termin: '' },
      ],
      secondDayLabelA: 'Sonntag',
      secondSlotsA: [
        { zeit: '09:00-12:00', termin: 'ausschlafen' },
        { zeit: '12:00-14:00', termin: 'Mittagessen zu Hause' },
        { zeit: '14:00-16:00', termin: '' },
        { zeit: '16:00-18:00', termin: 'Oma besuchen' },
        { zeit: '18:00-20:00', termin: 'Koffer packen' },
      ],
      labelB: 'Prüfungsteilnehmer/in B',
      firstDayLabelB: 'Samstag',
      slotsB: [
        { zeit: '09:00-12:00', termin: '' },
        { zeit: '12:00-14:00', termin: 'Mittagessen mit Familie' },
        { zeit: '14:00-16:00', termin: '' },
        { zeit: '16:00-18:00', termin: 'Kino mit Bruder' },
        { zeit: '18:00-20:00', termin: 'Deutschkurs-Treffen' },
      ],
      secondDayLabelB: 'Sonntag',
      secondSlotsB: [
        { zeit: '09:00-12:00', termin: 'Frühstück mit Freunden' },
        { zeit: '12:00-14:00', termin: 'Sport machen' },
        { zeit: '14:00-16:00', termin: '' },
        { zeit: '16:00-18:00', termin: '' },
        { zeit: '18:00-20:00', termin: 'Abendessen bei Eltern' },
      ],
      bulletPointsSummary: [
        'Samstag: Keine gemeinsame freie Zeit',
        'Sonntag frei gemeinsam: 14:00–16:00 Uhr',
        'Ideal: Sonntag 14:00–16:00 Uhr zum Zug- und Hotelbuchen',
      ],
      phrasesDe: [
        'Wann haben wir am Wochenende Zeit, die Fahrkarten und das Hotel zu buchen?',
        'Am Samstag bin ich leider fast den ganzen Tag verplant.',
        'Wie sieht es am Sonntag bei dir aus?',
        'Von 14:00 bis 16:00 Uhr habe ich am Sonntag komplett frei!',
        'Super, dann treffen wir uns am Sonntag um 14:00 Uhr mit unseren Laptops!',
      ],
      phrasesEn: [
        'When do we have time this weekend to book the train tickets and hotel?',
        'On Saturday I am unfortunately busy most of the day.',
        'How does Sunday look for you?',
        'From 2:00 to 4:00 PM on Sunday I am completely free!',
        'Great, then let us meet on Sunday at 2:00 PM with our laptops!',
      ],
      dialogueDe: `A: Hallo! Wir wollen doch am Wochenende unsere Salzburg-Reise buchen. Hast du am Samstag um 12:00 Uhr Zeit?
B: Am Samstag um 12:00 Uhr esse ich leider mit meiner Familie zu Mittag. Und ab 18:00 Uhr habe ich ein Treffen vom Deutschkurs. Geht es bei dir am Samstag um 14:00 Uhr?
A: Nein, da feiert meine Tante Geburtstag. Schauen wir lieber nach dem Sonntag!
B: Gerne! Sonntagvormittag frühstücke ich mit Freunden und mache bis 14:00 Uhr Sport. Aber von 14:00 bis 16:00 Uhr habe ich frei!
A: Von 14:00 bis 16:00 Uhr bin ich auch völlig frei! Danach besuche ich meine Oma und packe meinen Koffer.
B: Perfekt! Dann treffen wir uns am Sonntag um 14:00 Uhr bei mir und buchen zusammen den Zug und das Hotel!`,
      dialogueEn: `A: Hello! We want to book our Salzburg trip this weekend. Are you free Saturday at 12:00?
B: Saturday at 12:00 I have lunch with my family, and from 18:00 I have a German class meetup. Can you do Saturday at 14:00?
A: No, my aunt is celebrating her birthday then. Let us check Sunday instead!
B: Gladly! Sunday morning I have breakfast with friends and do sports until 14:00, yet from 14:00 to 16:00 I am free!
A: From 14:00 to 16:00 I am completely free too! Afterwards I visit my grandma and pack.
B: Perfect! Then let us meet Sunday at 14:00 at my place to book the train and hotel together!`,
    },
  }),

  // =========================================================================
  // SATZ 06: Gesundheit, Arzt & Fitness (Terminkalender)
  // =========================================================================
  buildGoetheA2ExamSet({
    serialNumber: 'GOETHE-A2-SP-06',
    setTitleSuffix: 'Satz 06: Gesundheit & Fitness',
    theme: 'Gesundheit, Arztbesuch, Apotheke, Ernährung & Gemeinsames Training planen',
    teil1: {
      cardsA: ['gesund leben?', 'Arzt?', 'Apotheke?', 'Schlaf?'],
      cardsB: ['Kopfschmerzen?', 'Sport treiben?', 'Obst & Gemüse?', 'Stress?'],
      phrasesDe: [
        'Was machen Sie, um gesund zu bleiben?',
        'Wann waren Sie zuletzt beim Arzt?',
        'Was kaufen Sie in der Apotheke, wenn Sie erkältet sind?',
        'Wie viele Stunden schlafen Sie pro Nacht?',
        'Was hilft Ihnen gegen Stress im Alltag?',
      ],
      phrasesEn: [
        'What do you do to stay healthy?',
        'When were you last at the doctor’s?',
        'What do you buy at the pharmacy when you have a cold?',
        'How many hours do you sleep per night?',
        'What helps you deal with stress in everyday life?',
      ],
      dialogueDe: `• gesund leben? (Kandidat/in A):
Frage (A): Was tun Sie jeden Tag für Ihre Gesundheit?
Antwort (B): Ich gehe viel zu Fuß, trinke jeden Tag genug Wasser und versuche, wenig Zucker zu essen.

• Arzt? (Kandidat/in A):
Frage (A): Wie oft gehen Sie zum Arzt?
Antwort (B): Zum Glück bin ich selten krank, deshalb gehe ich nur einmal im Jahr zur Kontrolle zum Zahnarzt und Hausarzt.

• Apotheke? (Kandidat/in A):
Frage (A): Was holen Sie in der Apotheke, wenn Sie Husten oder Schnupfen haben?
Antwort (B): Ich kaufe dort Halstabletten, Nasenspray und trinke zu Hause heißen Tee mit Honig.

• Schlaf? (Kandidat/in A):
Frage (A): Schlafen Sie unter der Woche genug?
Antwort (B): Ich schlafe meistens sieben bis acht Stunden, sonst bin ich am Morgen zu müde.

• Kopfschmerzen? (Kandidat/in B):
Frage (B): Was machen Sie, wenn Sie Kopfschmerzen haben?
Antwort (A): Zuerst trinke ich ein großes Glas Wasser und gehe kurz an die frische Luft. Wenn es nicht besser wird, ruhe ich mich aus.

• Sport treiben? (Kandidat/in B):
Frage (B): Welchen Sport machen Sie gern?
Antwort (A): Ich gehe gern schwimmen und mache zweimal pro Woche Gymnastik zu Hause.

• Obst & Gemüse? (Kandidat/in B):
Frage (B): Essen Sie jeden Tag frisches Obst und Gemüse?
Antwort (A): Ja, mittags esse ich oft einen bunten Salat und nachmittags einen Apfel oder Weintrauben.

• Stress? (Kandidat/in B):
Frage (B): Was machen Sie, wenn Sie viel Stress haben?
Antwort (A): Bei Stress mache ich das Handy aus, höre ruhige Musik und gehe eine halbe Stunde spazieren.`,
      dialogueEn: `• healthy living? (Candidate A):
Question (A): What do you do every day for your health?
Answer (B): I walk a lot, drink enough water, and try not to eat too much sugar.

• doctor? (Candidate A):
Question (A): How often do you go to the doctor?
Answer (B): Luckily I am rarely ill, so I just go once a year for checkups.

• pharmacy? (Candidate A):
Question (A): What do you get at the pharmacy when you have a cold?
Answer (B): Throat lozenges and nasal spray, plus hot tea with honey at home.

• sleep? (Candidate A):
Question (A): Do you get enough sleep on weekdays?
Answer (B): Usually seven to eight hours, otherwise I am too tired.

• headaches? (Candidate B):
Question (B): What do you do when you have a headache?
Answer (A): First I drink water and get fresh air; if it persists I rest.

• sports? (Candidate B):
Question (B): What sports do you enjoy?
Answer (A): Swimming and doing stretches at home twice a week.

• fruit & vegetables? (Candidate B):
Question (B): Do you eat fresh fruit and vegetables daily?
Answer (A): Yes, salad at lunch and an apple or grapes in the afternoon.

• stress? (Candidate B):
Question (B): What do you do when you feel stressed?
Answer (A): I switch off my phone, listen to calm music, and go for a walk.`,
    },
    teil2: {
      questionA: 'Was machen Sie, wenn Sie krank sind?',
      branchesA: ['zu Hause bleiben?', 'zum Arzt gehen?', 'Medikamente nehmen?', 'wer hilft Ihnen?'],
      questionB: 'Wie bleiben Sie im Alltag fit und gesund?',
      branchesB: ['Ernährung?', 'Bewegung?', 'Schlaf & Pausen?', 'frische Luft?'],
      phrasesDe: [
        'Wenn ich Fieber habe, bleibe ich im Bett und melde mich krank.',
        'Bei starken Schmerzen rufe ich gleich morgens in der Arztpraxis an.',
        'Viel Wasser und warmer Tee helfen bei einer Erkältung am besten.',
        'Für meine Gesundheit koche ich oft selbst mit frischem Gemüse.',
        'Ich versuche, jeden Tag mindestens dreißig Minuten draußen zu laufen.',
      ],
      phrasesEn: [
        'When I have a fever I stay in bed and call in sick.',
        'With strong pain I call the clinic first thing in the morning.',
        'Lots of water and warm tea help best with a cold.',
        'For my health I often cook myself with fresh vegetables.',
        'I try to walk outside at least thirty minutes every day.',
      ],
      speechDe: `• Prüfungsteilnehmer/in A — Was machen Sie, wenn Sie krank sind?:
Wenn ich mich krank fühle und Fieber oder starken Husten habe, gehe ich nicht zur Arbeit oder in den Kurs, sondern bleibe zu Hause, damit ich niemanden anstecke.
Wenn es nach zwei Tagen nicht besser wird, rufe ich meine Hausärztin an und mache einen Termin. Sie untersucht mich und schreibt ein Rezept für Medikamente aus der Apotheke.
Zu Hause trinke ich viel Tee, schlafe viel und lese ein bisschen. Oft bringt mir meine Nachbarin oder mein Bruder frisches Obst und Suppe vorbei, worüber ich mich immer sehr freue.

• Prüfungsteilnehmer/in B — Wie bleiben Sie im Alltag fit und gesund?:
Gesundheit ist mir sehr wichtig, deshalb achte ich auf drei Dinge: Essen, Bewegung und Schlaf.
Bei der Ernährung versuche ich, jeden Tag Obst, Gemüse und wenig Fast Food zu essen.
Für die Bewegung steige ich auf dem Weg zur Arbeit eine Station früher aus und gehe den Rest zu Fuß. Am Wochenende fahre ich oft Fahrrad im Park.
Außerdem brauche ich acht Stunden Schlaf und regelmäßige Pausen am Nachmittag an der frischen Luft, damit ich konzentriert bleibe.`,
      speechEn: `• Candidate A — What do you do when you are sick?:
When I have a fever or cough I stay home so I do not infect anyone. If it does not improve after two days, I book an appointment with my family doctor, take prescribed medicine, drink tea, and rest. Sometimes my neighbor or brother brings fruit and soup.

• Candidate B — How do you stay fit and healthy in everyday life?:
I focus on food, movement, and sleep: eating fresh produce, getting off one transit stop early to walk, cycling on weekends, and getting eight hours of sleep.`,
    },
    teil3: {
      situation:
        'Sie möchten am Wochenende zusammen im Park joggen gehen und danach einen gesunden Smoothie trinken. Wann haben Sie beide Zeit? Finden Sie einen Termin.',
      situationEn:
        'This weekend you want to go jogging together in the park and drink a healthy smoothie afterwards. When are both of you free? Find an appointment.',
      promptSummary:
        'Wochenend-Terminkalender (Samstag & Sonntag): Gemeinsame Trainingszeit finden.',
      labelA: 'Prüfungsteilnehmer/in A',
      firstDayLabelA: 'Samstag',
      slotsA: [
        { zeit: '09:00-12:00', termin: 'Arzttermin & Apotheke' },
        { zeit: '12:00-14:00', termin: '' },
        { zeit: '14:00-16:00', termin: 'Wocheneinkauf' },
        { zeit: '16:00-18:00', termin: '' },
        { zeit: '18:00-20:00', termin: 'Kochkurs' },
      ],
      secondDayLabelA: 'Sonntag',
      secondSlotsA: [
        { zeit: '09:00-12:00', termin: '' },
        { zeit: '12:00-14:00', termin: 'Mittagessen bei Eltern' },
        { zeit: '14:00-16:00', termin: 'lernen in der Bibliothek' },
        { zeit: '16:00-18:00', termin: '' },
        { zeit: '18:00-20:00', termin: 'Familienabend' },
      ],
      labelB: 'Prüfungsteilnehmer/in B',
      firstDayLabelB: 'Samstag',
      slotsB: [
        { zeit: '09:00-12:00', termin: '' },
        { zeit: '12:00-14:00', termin: 'Fahrrad reparieren' },
        { zeit: '14:00-16:00', termin: 'Deutschkurs' },
        { zeit: '16:00-18:00', termin: '' },
        { zeit: '18:00-20:00', termin: 'Kino mit Freunden' },
      ],
      secondDayLabelB: 'Sonntag',
      secondSlotsB: [
        { zeit: '09:00-12:00', termin: 'ausschlafen' },
        { zeit: '12:00-14:00', termin: 'Frühstück mit Schwester' },
        { zeit: '14:00-16:00', termin: '' },
        { zeit: '16:00-18:00', termin: 'Oma besuchen' },
        { zeit: '18:00-20:00', termin: '' },
      ],
      bulletPointsSummary: [
        'Samstag frei gemeinsam: 16:00–18:00 Uhr',
        'Sonntag: Keine gemeinsame freie Zeit',
        'Ideal: Samstag 16:00–18:00 Uhr im Park joggen & Smoothie trinken',
      ],
      phrasesDe: [
        'Wann hast du am Wochenende Zeit zum Joggen im Park?',
        'Samstagmorgen bin ich beim Arzt und in der Apotheke.',
        'Am Sonntag sind leider unsere freien Zeiten ganz verschieden.',
        'Wie wäre es am Samstag von 16:00 bis 18:00 Uhr?',
        'Das passt super! Treffen wir uns am Samstag um 16:15 Uhr am Parkeingang.',
      ],
      phrasesEn: [
        'When do you have time this weekend to go jogging in the park?',
        'Saturday morning I am at the doctor and the pharmacy.',
        'On Sunday our free times are unfortunately completely different.',
        'How about Saturday from 4:00 to 6:00 PM?',
        'That works great! Let us meet Saturday at 4:15 PM at the park entrance.',
      ],
      dialogueDe: `A: Hallo! Wollen wir am Wochenende zusammen im Park joggen gehen und danach einen Smoothie trinken? Wann hast du Zeit?
B: Gerne! Am Samstagvormittag bis 12:00 Uhr wäre ich frei. Passt das bei dir?
A: Ach schade, da habe ich einen Arzttermin und muss zur Apotheke. Und von 14:00 bis 16:00 Uhr mache ich meinen Wocheneinkauf. Wie sieht es bei dir am Sonntagvormittag aus?
B: Sonntagmorgen schlafe ich aus und frühstücke bis 14:00 Uhr mit meiner Schwester, und um 16:00 Uhr besuche ich meine Oma. Aber Samstag von 16:00 bis 18:00 Uhr habe ich Zeit!
A: Ich auch! Um 18:00 Uhr beginnt mein Kochkurs, und du gehst ins Kino, richtig?
B: Genau! Dann treffen wir uns am Samstag um 16:15 Uhr in Sportsachen am Parkeingang!`,
      dialogueEn: `A: Hello! Shall we go jogging in the park together this weekend and have a smoothie afterwards? When are you free?
B: Gladly! Saturday morning until 12:00 I am free. Does that work for you?
A: Too bad, I have a doctor appointment and pharmacy errands then, and from 14:00 to 16:00 I do grocery shopping. How is Sunday morning for you?
B: Sunday morning I sleep in and have breakfast with my sister until 14:00, and at 16:00 I visit my grandma. Yet Saturday from 16:00 to 18:00 I am free!
A: Me too! At 18:00 my cooking class starts, and you go to the cinema, right?
B: Right! Let us meet Saturday at 16:15 in sportswear at the park gate!`,
    },
  }),

  // =========================================================================
  // SATZ 07: Schule, Deutschkurs & Lernen (Aufgabenblatt)
  // =========================================================================
  buildGoetheA2ExamSet({
    serialNumber: 'GOETHE-A2-SP-07',
    setTitleSuffix: 'Satz 07: Deutschkurs & Lernen',
    theme: 'Sprachenlernen, Deutschkurs & Gemeinsame Terminplanung (Für die A2-Prüfung lernen)',
    teil1: {
      cardsA: ['Deutschkurs?', 'Hausaufgaben?', 'Lehrer/in?', 'Prüfung?'],
      cardsB: ['Fremdsprachen?', 'Wörter lernen?', 'Wörterbuch?', 'Mitschüler?'],
      phrasesDe: [
        'Wie lange lernen Sie schon Deutsch?',
        'Wie viele Stunden pro Woche haben Sie Deutschkurs?',
        'Wie lernen Sie am besten neue deutsche Wörter?',
        'Wann machen Sie Ihre Hausaufgaben?',
        'Welche anderen Sprachen sprechen Sie noch?',
      ],
      phrasesEn: [
        'How long have you been learning German?',
        'How many hours per week do you have German class?',
        'How do you learn new German words best?',
        'When do you do your homework?',
        'What other languages do you speak?',
      ],
      dialogueDe: `• Deutschkurs? (Kandidat/in A):
Frage (A): Wann findet Ihr Deutschkurs statt?
Antwort (B): Mein Deutschkurs ist dreimal pro Woche am Vormittag von neun bis zwölf Uhr.

• Hausaufgaben? (Kandidat/in A):
Frage (A): Wie lange brauchen Sie für die Hausaufgaben?
Antwort (B): Ich brauche meistens dreißig bis vierzig Minuten am Nachmittag.

• Lehrer/in? (Kandidat/in A):
Frage (A): Wie gefällt Ihnen Ihre Lehrerin oder Ihr Lehrer?
Antwort (B): Unsere Lehrerin erklärt alles sehr geduldig und wir sprechen im Kurs viel miteinander.

• Prüfung? (Kandidat/in A):
Frage (A): Wann möchten Sie die A2-Prüfung machen?
Antwort (B): Ich möchte die Prüfung nächsten Monat machen und übe deshalb jeden Tag.

• Fremdsprachen? (Kandidat/in B):
Frage (B): Welche Fremdsprachen sprechen Sie?
Antwort (A): Ich spreche Englisch, ein bisschen Spanisch und jetzt lerne ich Deutsch auf dem Niveau A2.

• Wörter lernen? (Kandidat/in B):
Frage (B): Wie merken Sie sich neue Vokabeln?
Antwort (A): Ich schreibe jedes neue Wort mit dem Artikel und einem kurzen Beispielsatz in mein Heft.

• Wörterbuch? (Kandidat/in B):
Frage (B): Benutzen Sie beim Lernen ein Wörterbuch?
Antwort (A): Ja, beim Lesen schaue ich schwierige Wörter schnell in einer Wörterbuch-App nach.

• Mitschüler? (Kandidat/in B):
Frage (B): Verstehen Sie sich gut mit Ihren Mitschülern?
Antwort (A): Ja, wir kommen aus vielen Ländern und gehen nach dem Unterricht manchmal zusammen Kaffee trinken.`,
      dialogueEn: `• German class? (Candidate A):
Question (A): When does your German class take place?
Answer (B): Three mornings a week from nine to twelve.

• homework? (Candidate A):
Question (A): How long do you spend on homework?
Answer (B): About thirty to forty minutes in the afternoon.

• teacher? (Candidate A):
Question (A): How do you like your teacher?
Answer (B): Very patient, and we speak a lot in class.

• exam? (Candidate A):
Question (A): When do you want to take the A2 exam?
Answer (B): Next month, so I practice every day.

• foreign languages? (Candidate B):
Question (B): What foreign languages do you speak?
Answer (A): English, a little Spanish, and now A2 German.

• vocabulary? (Candidate B):
Question (B): How do you remember new vocabulary?
Answer (A): I write each word with its article and an example sentence in a notebook.

• dictionary? (Candidate B):
Question (B): Do you use a dictionary while studying?
Answer (A): Yes, I look up difficult words in a dictionary app while reading.

• classmates? (Candidate B):
Question (B): Do you get along well with your classmates?
Answer (A): Yes, we come from many countries and often grab coffee after class.`,
    },
    teil2: {
      questionA: 'Wie lernen Sie am besten Deutsch?',
      branchesA: ['im Kurs?', 'mit Apps & Videos?', 'Hören & Lesen?', 'Sprechen üben?'],
      questionB: 'Wie war Ihre Schulzeit früher?',
      branchesB: ['Lieblingsfach?', 'Lehrer & Freunde?', 'Schulweg?', 'Pausen?'],
      phrasesDe: [
        'Im Deutschkurs lerne ich besonders die Grammatik und das Sprechen.',
        'Zu Hause schaue ich kurze Videos auf Deutsch mit Untertiteln.',
        'Beim Lernen hilft mir das laute Lesen sehr.',
        'In der Schule war Geschichte oder Mathematik mein Lieblingsfach.',
        'In den Pausen haben wir immer auf dem Schulhof gespielt und geredet.',
      ],
      phrasesEn: [
        'In German class I especially learn grammar and speaking.',
        'At home I watch short videos in German with subtitles.',
        'Reading aloud helps me a lot when studying.',
        'At school history or math was my favorite subject.',
        'During breaks we always played and talked in the schoolyard.',
      ],
      speechDe: `• Prüfungsteilnehmer/in A — Wie lernen Sie am besten Deutsch?:
Deutsch lerne ich auf verschiedene Arten. Im Kurs arbeite ich gern in Partnerarbeit, weil wir dann direkt Dialoge üben können.
Zu Hause benutze ich jeden Morgen fünfzehn Minuten eine Lern-App, um Artikel und Verben zu wiederholen. Außerdem höre ich beim Kochen einfache deutsche Podcasts und lese kurze Nachrichten.
Am wichtigsten für mich ist das Sprechen: Ich treffe mich einmal pro Woche mit einem Lernpartner, damit ich keine Angst vor Fehlern habe.

• Prüfungsteilnehmer/in B — Wie war Ihre Schulzeit früher?:
Ich erinnere mich sehr gern an meine Schulzeit. Mein absolutes Lieblingsfach war Geografie, weil ich viel über andere Länder und Städte lernen konnte.
Unser Klassenlehrer war streng, aber sehr fair, und ich hatte drei enge Freunde in meiner Klasse.
Mein Schulweg dauerte zwanzig Minuten zu Fuß. In den großen Pausen sind wir zusammen auf den Schulhof gegangen, haben unsere Brote gegessen und über Musik und Filme gesprochen.`,
      speechEn: `• Candidate A — How do you learn German best?:
In class I like pair work for practicing dialogues. At home I use a learning app for 15 minutes every morning, listen to simple German podcasts while cooking, and meet a speaking partner once a week so I lose the fear of making mistakes.

• Candidate B — What were your school days like?:
I remember school fondly. Geography was my favorite subject, our teacher was fair, I walked twenty minutes to school, and during breaks we ate sandwiches and talked about music and films.`,
    },
    teil3: {
      situation:
        'Sie wollen am Donnerstag zusammen in der Bibliothek für die Goethe-A2-Prüfung lernen. Wann haben Sie beide Zeit? Finden Sie einen Termin.',
      situationEn:
        'On Thursday you want to study together at the library for the Goethe A2 exam. When are both of you free? Find an appointment.',
      promptSummary:
        'Terminkalender Donnerstag, 26. Oktober (09.00–20.00): Gemeinsame Lernzeit in der Bibliothek finden.',
      labelA: 'Prüfungsteilnehmer/in A – Donnerstag, 26. Oktober',
      slotsA: [
        { zeit: '09.00', termin: 'Deutschkurs' },
        { zeit: '10.00', termin: 'Deutschkurs' },
        { zeit: '11.00', termin: 'Deutschkurs' },
        { zeit: '12.00', termin: 'Mittagspause mit Freunden' },
        { zeit: '13.00', termin: 'Arzttermin' },
        { zeit: '14.00', termin: 'im Büro arbeiten' },
        { zeit: '15.00', termin: 'im Büro arbeiten' },
        { zeit: '16.00', termin: '' },
        { zeit: '17.00', termin: '' },
        { zeit: '18.00', termin: 'Einkaufen im Supermarkt' },
        { zeit: '19.00', termin: 'Abendessen mit Familie' },
        { zeit: '20.00', termin: '' },
      ],
      labelB: 'Prüfungsteilnehmer/in B – Donnerstag, 26. Oktober',
      slotsB: [
        { zeit: '09.00', termin: '' },
        { zeit: '10.00', termin: 'Deutschkurs' },
        { zeit: '11.00', termin: 'Deutschkurs' },
        { zeit: '12.00', termin: '' },
        { zeit: '13.00', termin: 'Mittagessen zu Hause' },
        { zeit: '14.00', termin: 'Einkaufen in der Stadt' },
        { zeit: '15.00', termin: 'Zahnarzttermin' },
        { zeit: '16.00', termin: '' },
        { zeit: '17.00', termin: '' },
        { zeit: '18.00', termin: 'Fitnessstudio' },
        { zeit: '19.00', termin: 'Fitnessstudio' },
        { zeit: '20.00', termin: 'Telefonat mit Eltern' },
      ],
      bulletPointsSummary: [
        'Gemeinsam frei: 16.00–18.00 Uhr (2 Stunden in der Bibliothek)',
        'A besetzt: 09–11 Kurs, 12–13 Mittag & Arzt, 14–15 Büro, 18–19 Einkaufen & Familie',
        'B besetzt: 10–11 Kurs, 13–15 Mittag, Einkaufen & Zahnarzt, 18–20 Sport & Eltern',
      ],
      phrasesDe: [
        'Wann wollen wir am Donnerstag für die Prüfung zusammen lernen?',
        'Vormittags habe ich Deutschkurs und bis 16.00 Uhr arbeite ich.',
        'Um 15.00 Uhr muss ich leider noch zum Zahnarzt.',
        'Von 16.00 bis 18.00 Uhr sind wir beide frei!',
        'Super! Treffen wir uns um 16.00 Uhr vor dem Eingang der Stadtbibliothek.',
      ],
      phrasesEn: [
        'When shall we study together for the exam on Thursday?',
        'In the morning I have German class and until 4:00 PM I work.',
        'At 3:00 PM I unfortunately still have to go to the dentist.',
        'From 4:00 to 6:00 PM we are both free!',
        'Great! Let us meet at 4:00 PM outside the city library entrance.',
      ],
      dialogueDe: `A: Hallo! Bald ist unsere A2-Prüfung. Wann können wir am Donnerstag zusammen in der Bibliothek lernen?
B: Um 9.00 Uhr und um 12.00 Uhr hätte ich kurz Zeit — wie sieht es bei dir aus?
A: Um 9.00 Uhr beginnt mein Deutschkurs und um 12.00 Uhr esse ich mit Freunden, danach habe ich einen Arzttermin und arbeite bis 16.00 Uhr. Wann passt es dir nachmittags?
B: Um 14.00 Uhr kaufe ich ein und um 15.00 Uhr bin ich beim Zahnarzt. Aber von 16.00 bis 18.00 Uhr habe ich komplett frei!
A: Von 16.00 bis 18.00 Uhr passt bei mir auch perfekt! Um 18.00 Uhr gehe ich einkaufen, und du gehst ins Fitnessstudio, oder?
B: Genau! Zwei Stunden von 16.00 bis 18.00 Uhr reichen super für Sprechen Teil 1 bis 3. Bis Donnerstag um 16.00 Uhr vor der Bibliothek!`,
      dialogueEn: `A: Hello! Our A2 exam is coming soon. When can we study together at the library on Thursday?
B: At 9:00 and 12:00 I have short gaps — how does your day look?
A: At 9:00 my German class starts, at 12:00 I eat with friends, then I have a doctor appointment and work until 16:00. When works in the afternoon?
B: At 14:00 I shop and at 15:00 I have the dentist. Yet from 16:00 to 18:00 I am completely free!
A: 16:00 to 18:00 fits me perfectly too! At 18:00 I go shopping and you go to the gym, right?
B: Exactly! Two hours from 16:00 to 18:00 is plenty for Speaking Parts 1 to 3. See you Thursday at 16:00 outside the library!`,
    },
  }),

  // =========================================================================
  // SATZ 08: Arbeit, Beruf & Büroalltag (Terminkalender)
  // =========================================================================
  buildGoetheA2ExamSet({
    serialNumber: 'GOETHE-A2-SP-08',
    setTitleSuffix: 'Satz 08: Arbeit & Büroalltag',
    theme: 'Beruf, Arbeitszeiten, Kollegen & Gemeinsames Geschenk für eine Kollegin besorgen',
    teil1: {
      cardsA: ['Beruf?', 'Arbeitszeit?', 'Kollegen?', 'Pause?'],
      cardsB: ['Weg zur Arbeit?', 'Büro oder Homeoffice?', 'Urlaubstage?', 'Traumberuf?'],
      phrasesDe: [
        'Was sind Sie von Beruf und wo arbeiten Sie?',
        'Um wie viel Uhr beginnt und endet Ihr Arbeitstag?',
        'Wie kommen Sie morgens zur Arbeit?',
        'Was machen Sie gern in Ihrer Mittagspause?',
        'Arbeiten Sie lieber im Büro oder im Homeoffice?',
      ],
      phrasesEn: [
        'What is your profession and where do you work?',
        'What time does your workday start and finish?',
        'How do you commute to work in the morning?',
        'What do you like doing on your lunch break?',
        'Do you prefer working at the office or from home?',
      ],
      dialogueDe: `• Beruf? (Kandidat/in A):
Frage (A): Was machen Sie beruflich?
Antwort (B): Ich arbeite als Büroangestellte in einer kleinen Firma und beantworte E-Mails und Telefonanrufe.

• Arbeitszeit? (Kandidat/in A):
Frage (A): Wie sind Ihre Arbeitszeiten?
Antwort (B): Ich arbeite von Montag bis Freitag, meistens von halb neun bis siebzehn Uhr.

• Kollegen? (Kandidat/in A):
Frage (A): Wie sind Ihre Kolleginnen und Kollegen?
Antwort (B): Alle sind sehr hilfsbereit und freundlich. Wir helfen uns oft gegenseitig.

• Pause? (Kandidat/in A):
Frage (A): Wie lange dauert Ihre Mittagspause?
Antwort (B): Ich habe fünfundvierzig Minuten Pause und esse oft mit zwei Kollegen zusammen.

• Weg zur Arbeit? (Kandidat/in B):
Frage (B): Wie fahren Sie jeden Tag zur Arbeit?
Antwort (A): Ich fahre fünfzehn Minuten mit der Straßenbahn, weil die Haltestelle direkt vor meinem Haus ist.

• Büro oder Homeoffice? (Kandidat/in B):
Frage (B): Arbeiten Sie manchmal im Homeoffice?
Antwort (A): Ja, dienstags arbeite ich von zu Hause aus. Das spart viel Zeit auf dem Weg.

• Urlaubstage? (Kandidat/in B):
Frage (B): Haben Sie genug Urlaubstage im Jahr?
Antwort (A): Ja, ich habe dreißig Tage Urlaub, und das reicht mir für zwei schöne Reisen.

• Traumberuf? (Kandidat/in B):
Frage (B): Was wollten Sie als Kind werden?
Antwort (A): Als Kind wollte ich Pilotin oder Tierärztin werden, weil ich Tiere und Reisen liebte.`,
      dialogueEn: `• profession? (Candidate A):
Question (A): What do you do for a living?
Answer (B): I work as an office clerk in a small company answering emails and calls.

• working hours? (Candidate A):
Question (A): What are your working hours?
Answer (B): Monday to Friday, usually 8:30 a.m. to 5:00 p.m.

• colleagues? (Candidate A):
Question (A): What are your colleagues like?
Answer (B): Very helpful and friendly; we support each other often.

• break? (Candidate A):
Question (A): How long is your lunch break?
Answer (B): Forty-five minutes, often eating together with two colleagues.

• commute? (Candidate B):
Question (B): How do you commute to work?
Answer (A): Fifteen minutes by tram because the stop is right outside my house.

• office or home office? (Candidate B):
Question (B): Do you ever work from home?
Answer (A): Yes, on Tuesdays I work from home, which saves commuting time.

• vacation days? (Candidate B):
Question (B): Do you have enough vacation days?
Answer (A): Yes, thirty days a year, enough for two nice trips.

• dream job? (Candidate B):
Question (B): What did you want to be as a child?
Answer (A): A pilot or a vet because I loved animals and traveling.`,
    },
    teil2: {
      questionA: 'Wie sieht ein typischer Arbeitstag bei Ihnen aus?',
      branchesA: ['am Morgen?', 'Aufgaben?', 'Mittagspause?', 'Feierabend?'],
      questionB: 'Was ist Ihnen bei der Arbeit besonders wichtig?',
      branchesB: ['nette Kollegen?', 'Gehalt?', 'gute Arbeitszeiten?', 'Spaß an der Arbeit?'],
      phrasesDe: [
        'Morgens komme ich um halb neun an und trinke zuerst einen Kaffee.',
        'Dann checke ich meine Nachrichten und plane meine Aufgaben.',
        'Gute Zusammenarbeit im Team macht den Arbeitsalltag angenehm.',
        'Feste Arbeitszeiten sind mir wichtig, damit ich Zeit für meine Familie habe.',
        'Nach Feierabend schalte ich komplett ab.',
      ],
      phrasesEn: [
        'In the morning I arrive at 8:30 and drink a coffee first.',
        'Then I check my messages and plan my tasks.',
        'Good teamwork makes the workday pleasant.',
        'Regular working hours matter so I have time for family.',
        'After work I switch off completely.',
      ],
      speechDe: `• Prüfungsteilnehmer/in A — Wie sieht ein typischer Arbeitstag bei Ihnen aus?:
Mein Arbeitstag beginnt jeden Morgen um acht Uhr. Zuerst mache ich meinen Computer an, lese meine E-Mails und schreibe eine Liste für den Tag.
Vormittags habe ich oft eine kurze Besprechung mit meinem Team und telefoniere mit Kunden.
Um halb eins mache ich zusammen mit zwei Kollegen Mittagspause im Park oder in der Kantine. Am Nachmittag schreibe ich Berichte. Um siebzehn Uhr habe ich Feierabend und fahre glücklich nach Hause.

• Prüfungsteilnehmer/in B — Was ist Ihnen bei der Arbeit besonders wichtig?:
Für mich ist eine gute Atmosphäre im Team am wichtigsten. Wenn die Kollegen freundlich sind und man gemeinsam Probleme lösen kann, geht man gern zur Arbeit.
Natürlich ist auch ein faires Gehalt wichtig, damit man seine Wohnung und das Leben gut bezahlen kann.
Außerdem wünsche ich mir klare Arbeitszeiten ohne viele Überstunden, weil ich abends Zeit für Sport, Freunde und Deutschlernen brauche.`,
      speechEn: `• Candidate A — What does a typical workday look like for you?:
My workday starts at 8:00 a.m. I check emails, list my tasks, join a morning team meeting, and call clients. At 12:30 I take lunch with colleagues, finish reports in the afternoon, and head home at 5:00 p.m.

• Candidate B — What is especially important to you at work?:
A friendly team atmosphere matters most to me, alongside a fair salary and predictable working hours so I still have evenings free for sports, friends, and studying German.`,
    },
    teil3: {
      situation:
        'Ihre Kollegin Frau Weber wechselt die Firma. Sie wollen am Dienstag zusammen Blumen und ein Abschiedsgeschenk kaufen. Wann haben Sie beide Zeit?',
      situationEn:
        'Your colleague Ms. Weber is leaving the company. On Tuesday you want to buy flowers and a farewell gift together. When are both of you free?',
      promptSummary: 'Dienstag, 31. Oktober (11:00-20:00) · Einkaufszeit finden.',
      labelA: 'Prüfungsteilnehmer/in A – Dienstag, 31. Oktober',
      labelB: 'Prüfungsteilnehmer/in B – Dienstag, 31. Oktober',
      slotsA: [
        { zeit: '11:00-13:00', termin: 'Projektbesprechung' },
        { zeit: '13:00-15:00', termin: 'Kundentermin' },
        { zeit: '15:00-17:00', termin: 'E-Mails schreiben' },
        { zeit: '17:00-18:30', termin: '' },
        { zeit: '18:30-20:00', termin: 'Sprachkurs' },
      ],
      slotsB: [
        { zeit: '11:00-13:00', termin: '' },
        { zeit: '13:00-15:00', termin: 'Mittagessen mit Chef' },
        { zeit: '15:00-17:00', termin: 'Präsentation vorbereiten' },
        { zeit: '17:00-18:30', termin: '' },
        { zeit: '18:30-20:00', termin: 'Zug nach Hause nehmen' },
      ],
      bulletPointsSummary: [
        '11:00-13:00 (A: Besprechung | B: frei)',
        '13:00-15:00 (A: Kundentermin | B: Mittagessen)',
        '15:00-17:00 (A: E-Mails | B: Präsentation)',
        '17:00-18:30 (A: frei | B: frei)',
        '18:30-20:00 (A: Sprachkurs | B: Zug nehmen)',
      ],
      phrasesDe: [
        'Wann können wir am Dienstag das Geschenk für Frau Weber besorgen?',
        'Am Mittag habe ich leider einen Kundentermin.',
        'Bis 17:00 Uhr muss ich noch meine Präsentation fertig machen.',
        'Von 17:00 bis 18:30 Uhr haben wir beide frei!',
        'Perfekt, wir gehen gleich um 17:00 Uhr zusammen zum Blumenladen.',
      ],
      phrasesEn: [
        'When can we get Ms. Weber’s gift on Tuesday?',
        'At midday I unfortunately have a client appointment.',
        'Until 5:00 p.m. I have to finish my presentation.',
        'From 5:00 to 6:30 p.m. we are both free!',
        'Perfect, we will walk to the flower shop together right at 5:00 p.m.',
      ],
      dialogueDe: `A: Hallo! Wir brauchen für Frau Weber noch Blumen und ein Abschiedsgeschenk. Hast du am Dienstag um 11:00 Uhr Zeit?
B: Um 11:00 Uhr wäre ich frei, aber hast du da keine Besprechung?
A: Stimmt, bis 13:00 Uhr habe ich Projektbesprechung und danach gleich einen Kundentermin! Wie sieht es um 15:00 Uhr aus?
B: Da bereite ich eine Präsentation vor. Erst um 17:00 Uhr bin ich fertig. Passt es dir von 17:00 bis 18:30 Uhr?
A: Ja! Um 18:30 Uhr beginnt mein Sprachkurs, und dein Zug fährt da wohl auch, oder?
B: Genau. Also treffen wir uns direkt um 17:00 Uhr vor dem Büro und kaufen die Blumen und eine Karte!`,
      dialogueEn: `A: Hello! We still need flowers and a farewell gift for Ms. Weber. Are you free on Tuesday at 11:00?
B: I am free at 11:00, yet don’t you have a meeting then?
A: True, project meeting until 13:00 and a client appointment right after! What about 15:00?
B: I am preparing a presentation until 17:00. Does 17:00 to 18:30 suit you?
A: Yes! My language class starts at 18:30, and your train leaves then too, right?
B: Exactly. Let us meet right outside the office at 17:00 to buy flowers and a card!`,
    },
  }),

  // =========================================================================
  // SATZ 09: Familie, Freunde & Feste (Aufgabenblatt)
  // =========================================================================
  buildGoetheA2ExamSet({
    serialNumber: 'GOETHE-A2-SP-09',
    setTitleSuffix: 'Satz 09: Familie & Feste',
    theme: 'Familie, Geburtstage & Gemeinsame Terminplanung (Geburtstagsgeschenk kaufen)',
    teil1: {
      cardsA: ['Familie?', 'Geschwister?', 'Geburtstag?', 'Geschenke?'],
      cardsB: ['Fest?', 'Großeltern?', 'einladen?', 'Kuchen?'],
      phrasesDe: [
        'Wie groß ist Ihre Familie und wo wohnt sie?',
        'Haben Sie Geschwister und wie oft sehen Sie sie?',
        'Wie feiern Sie normalerweise Ihren Geburtstag?',
        'Welches Geschenk hat Ihnen besonders gut gefallen?',
        'Welche Feste sind in Ihrem Heimatland am wichtigsten?',
      ],
      phrasesEn: [
        'How big is your family and where do they live?',
        'Do you have siblings and how often do you see them?',
        'How do you normally celebrate your birthday?',
        'Which gift did you especially like?',
        'Which holidays are most important in your home country?',
      ],
      dialogueDe: `• Familie? (Kandidat/in A):
Frage (A): Wie groß ist Ihre Familie?
Antwort (B): Meine Familie ist ziemlich groß: Meine Eltern, zwei Geschwister, zwei Tanten und vier Cousins leben in meiner Heimatstadt.

• Geschwister? (Kandidat/in A):
Frage (A): Haben Sie Brüder oder Schwestern?
Antwort (B): Ja, ich habe einen älteren Bruder und eine jüngere Schwester. Wir telefonieren fast jedes Wochenende zusammen.

• Geburtstag? (Kandidat/in A):
Frage (A): Wie feiern Sie Ihren Geburtstag am liebsten?
Antwort (B): Ich lade meine engen Freunde zum Abendessen ein, wir essen Kuchen und hören gute Musik.

• Geschenke? (Kandidat/in A):
Frage (A): Was schenken Sie Ihren Freunden gern zum Geburtstag?
Antwort (B): Ich schenke gern Bücher, Kinogutscheine oder etwas Selbstgebackenes.

• Fest? (Kandidat/in B):
Frage (B): Welches Familienfest mögen Sie am liebsten?
Antwort (A): Ich mag Neujahr sehr gern, weil dann die ganze Familie zusammenkommt und wir zusammen kochen.

• Großeltern? (Kandidat/in B):
Frage (B): Sehen Sie Ihre Großeltern oft?
Antwort (A): Ich besuche meine Großeltern einmal im Monat, und wir sprechen oft per Videoanruf miteinander.

• einladen? (Kandidat/in B):
Frage (B): Laden Sie oft Gäste zu sich nach Hause ein?
Antwort (A): Ja, ungefähr einmal im Monat kommen zwei oder drei Freunde zum Essen vorbei.

• Kuchen? (Kandidat/in B):
Frage (B): Backen Sie manchmal selbst einen Kuchen für Feste?
Antwort (A): Ja, für Geburtstage backe ich sehr gern einen Schokoladenkuchen nach dem Rezept meiner Oma.`,
      dialogueEn: `• family? (Candidate A):
Question (A): How big is your family?
Answer (B): Quite large: parents, two siblings, two aunts, and four cousins.

• siblings? (Candidate A):
Question (A): Do you have brothers or sisters?
Answer (B): One older brother and one younger sister; we call almost every weekend.

• birthday? (Candidate A):
Question (A): How do you like celebrating your birthday?
Answer (B): I invite close friends for dinner, cake, and good music.

• gifts? (Candidate A):
Question (A): What do you enjoy gifting friends?
Answer (B): Books, cinema vouchers, or something home-baked.

• festival? (Candidate B):
Question (B): What family celebration do you like best?
Answer (A): New Year, because the whole family gets together to cook.

• grandparents? (Candidate B):
Question (B): Do you see your grandparents often?
Answer (A): Once a month in person, plus frequent video calls.

• invite? (Candidate B):
Question (B): Do you often invite guests home?
Answer (A): About once a month for dinner with two or three friends.

• cake? (Candidate B):
Question (B): Do you ever bake a cake for parties?
Answer (A): Yes, for birthdays I bake my grandma’s chocolate cake.`,
    },
    teil2: {
      questionA: 'Wie feiern Sie einen wichtigen Tag mit Ihrer Familie?',
      branchesA: ['welches Fest?', 'Essen & Trinken?', 'Aktivitäten?', 'Geschenke?'],
      questionB: 'Was ist Ihnen bei einer guten Party wichtig?',
      branchesB: ['Gäste?', 'Ort & Dekoration?', 'Musik?', 'Essen?'],
      phrasesDe: [
        'An Feiertagen kommt bei uns die ganze Familie an einem großen Tisch zusammen.',
        'Wir bereiten schon am Tag vorher viele leckere Gerichte vor.',
        'Bei einer Party sind nette Leute und gute Musik am wichtigsten.',
        'Wir schmücken das Wohnzimmer mit Lichtern und Luftballons.',
        'Am Ende tanzen und lachen alle bis spät in den Abend.',
      ],
      phrasesEn: [
        'On holidays the whole family gathers around a big table.',
        'We prepare many tasty dishes the day before.',
        'At a party friendly guests and good music matter most.',
        'We decorate the living room with lights and balloons.',
        'In the end everyone dances and laughs late into the evening.',
      ],
      speechDe: `• Prüfungsteilnehmer/in A — Wie feiern Sie einen wichtigen Tag mit Ihrer Familie?:
Ein ganz wichtiges Fest für meine Familie ist das Frühlingsfest. Schon einen Tag vorher kaufen wir viele frische Zutaten ein und backen Kuchen.
Am Festtag tragen alle schicke Kleidung. Mittags sitzen fünfzehn Personen an einem großen Tisch und essen gemeinsam.
Nach dem Essen machen wir einen langen Spaziergang, Kinder bekommen kleine Geschenke, und am Abend spielen wir Gesellschaftsspiele zusammen.

• Prüfungsteilnehmer/in B — Was ist Ihnen bei einer guten Party wichtig?:
Für mich steht und fällt eine gute Party mit den Gästen: Es sollten nette Leute da sein, die miteinander reden und Spaß haben.
Auch der Ort ist wichtig — am liebsten im Garten oder in einem gemütlichen Wohnzimmer mit schöner Dekoration.
Dazu gehört gute, nicht zu laute Musik und ein einfaches Buffet mit Fingerfood, Obst und kalten Getränken, damit niemand Hunger hat.`,
      speechEn: `• Candidate A — How do you celebrate an important day with your family?:
Our biggest celebration is the Spring Festival: we shop and bake the day before, wear nice clothes, eat lunch together with fifteen relatives, go for a walk, exchange small gifts, and play board games in the evening.

• Candidate B — What matters to you at a good party?:
Friendly guests who talk and enjoy themselves matter most, plus a cozy garden or living room, cheerful music, and a simple buffet with finger food and cold drinks.`,
    },
    teil3: {
      situation:
        'Ihre Freundin Lena hat am Sonntag Geburtstag. Sie wollen am Samstag zusammen ein Geschenk und einen Geburtstagskuchen für sie kaufen. Wann haben Sie beide Zeit? Finden Sie einen Termin.',
      situationEn:
        'Your friend Lena has her birthday on Sunday. On Saturday you want to buy a gift and a birthday cake for her together. When are both of you free? Find an appointment.',
      promptSummary: 'Samstag, 4. November (09:00-20:00) · Gemeinsame Einkaufszeit finden.',
      labelA: 'Prüfungsteilnehmer/in A – Samstag, 4. November',
      labelB: 'Prüfungsteilnehmer/in B – Samstag, 4. November',
      slotsA: [
        { zeit: '09:00-12:00', termin: 'Wohnung aufräumen' },
        { zeit: '12:00-14:00', termin: 'Mittagessen bei Großeltern' },
        { zeit: '14:00-16:00', termin: '' },
        { zeit: '16:00-18:00', termin: 'Deutschkurs-Hausaufgaben' },
        { zeit: '18:00-20:00', termin: '' },
      ],
      slotsB: [
        { zeit: '09:00-12:00', termin: '' },
        { zeit: '12:00-14:00', termin: 'Sport machen' },
        { zeit: '14:00-16:00', termin: '' },
        { zeit: '16:00-18:00', termin: 'Schwester abholen' },
        { zeit: '18:00-20:00', termin: 'Abendessen mit Familie' },
      ],
      bulletPointsSummary: [
        '09:00-12:00 (A: aufräumen | B: frei)',
        '12:00-14:00 (A: Großeltern | B: Sport machen)',
        '14:00-16:00 (A: frei | B: frei)',
        '16:00-18:00 (A: Hausaufgaben | B: Schwester abholen)',
        '18:00-20:00 (A: frei | B: Abendessen mit Familie)',
      ],
      phrasesDe: [
        'Wann können wir am Samstag das Geschenk und den Kuchen für Lena kaufen?',
        'Am Vormittag muss ich meine Wohnung aufräumen.',
        'Bis 14:00 Uhr mache ich Sport, aber danach habe ich Zeit.',
        'Wie wäre es von 14:00 bis 16:00 Uhr?',
        'Abgemacht! Wir treffen uns um 14:00 Uhr vor der Bäckerei in der Stadt.',
      ],
      phrasesEn: [
        'When can we buy the gift and cake for Lena on Saturday?',
        'In the morning I have to tidy my apartment.',
        'Until 2:00 PM I am doing sports, yet after that I am free.',
        'How about 2:00 to 4:00 PM?',
        'Agreed! Let us meet at 2:00 PM outside the bakery downtown.',
      ],
      dialogueDe: `A: Hallo! Lena hat am Sonntag Geburtstag. Wann können wir am Samstag das Geschenk und den Kuchen für sie kaufen?
B: Hallo! Am Vormittag von 9:00 bis 12:00 Uhr bin ich frei. Geht es da bei dir?
A: Da muss ich meine Wohnung aufräumen, und von 12:00 bis 14:00 Uhr esse ich bei meinen Großeltern. Wie sieht es ab 14:00 Uhr aus?
B: Von 12:00 bis 14:00 Uhr mache ich Sport, aber von 14:00 bis 16:00 Uhr habe ich komplett frei!
A: Perfekt! Um 16:00 Uhr muss ich noch meine Deutsch-Hausaufgaben machen, und du holst deine Schwester ab, oder?
B: Ja, genau! Dann treffen wir uns am Samstag um 14:00 Uhr in der Stadt und kaufen alles zusammen ein!`,
      dialogueEn: `A: Hello! Lena’s birthday is on Sunday. When can we buy her gift and cake on Saturday?
B: Hello! In the morning from 9:00 to 12:00 I am free. Does that work for you?
A: I have to clean my apartment then, and from 12:00 to 14:00 I eat at my grandparents’. How does 14:00 onward look?
B: From 12:00 to 14:00 I do sports, yet from 14:00 to 16:00 I am completely free!
A: Perfect! At 16:00 I still have German homework, and you pick up your sister, right?
B: Exactly! Let us meet Saturday at 14:00 downtown and buy everything together!`,
    },
  }),

  // =========================================================================
  // SATZ 10: Verkehr, Stadt & Unterwegs (Terminkalender)
  // =========================================================================
  buildGoetheA2ExamSet({
    serialNumber: 'GOETHE-A2-SP-10',
    setTitleSuffix: 'Satz 10: Verkehr & Stadt',
    theme: 'Öffentliche Verkehrsmittel, Fahrrad & Gemeinsame Terminplanung (Stadtführung am Wochenende)',
    teil1: {
      cardsA: ['Bus oder Bahn?', 'Fahrrad?', 'Führerschein?', 'Stadtzentrum?'],
      cardsB: ['Fahrkarte?', 'Stau?', 'zu Fuß?', 'Land oder Stadt?'],
      phrasesDe: [
        'Fahren Sie in der Stadt lieber mit dem Bus, der Bahn oder dem Fahrrad?',
        'Haben Sie ein eigenes Fahrrad oder einen Führerschein?',
        'Wie oft fahren Sie ins Stadtzentrum?',
        'Welche Fahrkarte benutzen Sie für Bus und Bahn?',
        'Möchten Sie lieber in einer großen Stadt oder auf dem Land wohnen?',
      ],
      phrasesEn: [
        'In the city do you prefer bus, train, or bicycle?',
        'Do you own a bicycle or have a driver’s license?',
        'How often do you go to the city center?',
        'What ticket do you use for bus and train?',
        'Would you prefer living in a big city or in the countryside?',
      ],
      dialogueDe: `• Bus oder Bahn? (Kandidat/in A):
Frage (A): Fahren Sie öfter mit dem Bus oder mit der U-Bahn?
Antwort (B): Ich fahre fast immer mit der U-Bahn, weil sie schneller ist und nie im Stau steht.

• Fahrrad? (Kandidat/in A):
Frage (A): Benutzen Sie bei gutem Wetter ein Fahrrad?
Antwort (B): Ja, im Frühling und Sommer fahre ich fast alle kurzen Strecken mit dem Fahrrad.

• Führerschein? (Kandidat/in A):
Frage (A): Haben Sie einen Führerschein und ein Auto?
Antwort (B): Ich habe einen Führerschein, aber kein Auto, weil Parkplätze in der Stadt zu teuer sind.

• Stadtzentrum? (Kandidat/in A):
Frage (A): Wie lange brauchen Sie bis ins Stadtzentrum?
Antwort (B): Mit der Straßenbahn brauche ich genau zwölf Minuten bis zum Hauptplatz.

• Fahrkarte? (Kandidat/in B):
Frage (B): Kaufen Sie immer Einzelfahrkarten oder haben Sie eine Monatskarte?
Antwort (A): Ich habe ein Monatsticket auf meinem Handy, weil ich jeden Tag zur Arbeit fahre.

• Stau? (Kandidat/in B):
Frage (B): Stehen Sie morgens manchmal im Stau?
Antwort (A): Zum Glück nicht oft, weil ich die Bahn nehme. Nur wenn ich mit Freunden im Auto fahre, gibt es freitags Stau.

• zu Fuß? (Kandidat/in B):
Frage (B): Gehen Sie im Alltag viele Wege zu Fuß?
Antwort (A): Ja, zum Supermarkt, zur Bäckerei und zur Post gehe ich immer zu Fuß.

• Land oder Stadt? (Kandidat/in B):
Frage (B): Wo leben Sie lieber — auf dem Land oder in der Stadt?
Antwort (A): Momentan lebe ich lieber in der Stadt wegen der kurzen Wege und der guten Verkehrsverbindungen.`,
      dialogueEn: `• bus or train? (Candidate A):
Question (A): Do you take the bus or subway more often?
Answer (B): Almost always the subway because it is faster and avoids traffic jams.

• bicycle? (Candidate A):
Question (A): Do you ride a bike in nice weather?
Answer (B): Yes, in spring and summer I bike almost all short distances.

• driver's license? (Candidate A):
Question (A): Do you have a driver's license and a car?
Answer (B): A license yes, no car because city parking is too expensive.

• city center? (Candidate A):
Question (A): How long does it take to reach the city center?
Answer (B): Twelve minutes by tram to the main square.

• ticket? (Candidate B):
Question (B): Do you buy single tickets or a monthly pass?
Answer (A): A monthly pass on my phone since I commute daily.

• traffic jam? (Candidate B):
Question (B): Do you ever get stuck in traffic?
Answer (A): Rarely, since I take the train—only Fridays by car.

• on foot? (Candidate B):
Question (B): Do you walk a lot in everyday life?
Answer (A): Yes, to the supermarket, bakery, and post office I always walk.

• countryside or city? (Candidate B):
Question (B): Where do you prefer living?
Answer (A): Currently the city for short distances and good transit.`,
    },
    teil2: {
      questionA: 'Wie kommen Sie in Ihrer Stadt von A nach B?',
      branchesA: ['öffentliche Verkehrsmittel?', 'Fahrrad & zu Fuß?', 'Auto?', 'Probleme im Verkehr?'],
      questionB: 'Was gefällt Ihnen an Ihrer Stadt besonders gut?',
      branchesB: ['Sehenswürdigkeiten?', 'Parks & Freizeit?', 'Geschäfte?', 'Was fehlt?'],
      phrasesDe: [
        'In meiner Stadt ist das Netz von Bussen und Bahnen sehr gut ausgebaut.',
        'Für kurze Wege nehme ich am liebsten das Fahrrad.',
        'Manchmal sind die Züge morgens sehr voll oder haben Verspätung.',
        'Unsere Stadt hat viele schöne Museen, alte Brücken und grüne Parks.',
        'Eigentlich fehlt mir hier nur ein größeres Schwimmbad in der Nähe.',
      ],
      phrasesEn: [
        'In my city the bus and train network is very well developed.',
        'For short trips I prefer taking the bicycle.',
        'Sometimes morning trains are crowded or delayed.',
        'Our city has many lovely museums, old bridges, and green parks.',
        'Really the only thing missing nearby is a larger swimming pool.',
      ],
      speechDe: `• Prüfungsteilnehmer/in A — Wie kommen Sie in Ihrer Stadt von A nach B?:
In meiner Stadt ist man auch ohne Auto sehr mobil. Für meinen Arbeitsweg nehme ich jeden Morgen die S-Bahn, die alle zehn Minuten fährt.
In meiner Freizeit fahre ich am liebsten Fahrrad oder gehe zu Fuß, weil ich dabei frische Luft bekomme und flexibel bin. Ein Auto brauche ich im Alltag nicht, nur für große Umzüge leihe ich manchmal eines aus.
Das einzige Problem im Verkehr sind die vielen Baustellen im Sommer und volle Busse bei Regenwetter.

• Prüfungsteilnehmer/in B — Was gefällt Ihnen an Ihrer Stadt besonders gut?:
Mir gefällt besonders die Mischung aus Geschichte und Natur. Im Zentrum gibt es ein schönes altes Rathaus, einen Dom und viele kleine Cafés.
Gleichzeitig hat die Stadt große Parks am Fluss, wo man joggen und picknicken kann. Auch zum Einkaufen findet man alles in wenigen Minuten.
Nur abends nach Mitternacht fahren leider nicht mehr so viele Busse nach Hause — das könnte noch besser werden.`,
      speechEn: `• Candidate A — How do you get around your city?:
Even without a car it is easy to get around. I take the S-Bahn every morning, bike or walk in my free time, and only borrow a car when moving. The only hassle is summer roadworks and crowded buses on rainy days.

• Candidate B — What do you like most about your city?:
I love the mix of historic architecture in the center and green parks along the river, plus nearby shops. Only night buses after midnight could run more frequently.`,
    },
    teil3: {
      situation:
        'Ein gemeinsamer Freund aus dem Ausland besucht Sie am Wochenende. Sie möchten ihm zusammen die Altstadt zeigen. Wann haben Sie beide Zeit? Finden Sie einen Termin.',
      situationEn:
        'A mutual friend from abroad is visiting this weekend. You want to show him the old town together. When are both of you free? Find an appointment.',
      promptSummary:
        'Wochenend-Terminkalender (Samstag & Sonntag): Gemeinsame Zeit für die Stadtführung finden.',
      labelA: 'Prüfungsteilnehmer/in A',
      firstDayLabelA: 'Samstag',
      slotsA: [
        { zeit: '09:00-12:00', termin: 'Deutschkurs' },
        { zeit: '12:00-14:00', termin: '' },
        { zeit: '14:00-16:00', termin: 'Einkaufen in der Stadt' },
        { zeit: '16:00-18:00', termin: 'Klavier üben' },
        { zeit: '18:00-20:00', termin: '' },
      ],
      secondDayLabelA: 'Sonntag',
      secondSlotsA: [
        { zeit: '09:00-11:00', termin: 'am Bahnhof abholen' },
        { zeit: '11:00-13:00', termin: '' },
        { zeit: '13:00-15:00', termin: 'Mittagessen bei Tante' },
        { zeit: '15:00-17:00', termin: 'Fahrradtour mit Bruder' },
        { zeit: '17:00-19:00', termin: 'Koffer packen' },
      ],
      labelB: 'Prüfungsteilnehmer/in B',
      firstDayLabelB: 'Samstag',
      slotsB: [
        { zeit: '09:00-12:00', termin: '' },
        { zeit: '12:00-14:00', termin: 'Mittagessen mit Familie' },
        { zeit: '14:00-16:00', termin: '' },
        { zeit: '16:00-18:00', termin: '' },
        { zeit: '18:00-20:00', termin: 'Kino mit Freunden' },
      ],
      secondDayLabelB: 'Sonntag',
      secondSlotsB: [
        { zeit: '09:00-11:00', termin: 'frühstücken mit Familie' },
        { zeit: '11:00-13:00', termin: '' },
        { zeit: '13:00-15:00', termin: 'Fußballspiel anschauen' },
        { zeit: '15:00-17:00', termin: 'arbeiten (Bäckerei)' },
        { zeit: '17:00-19:00', termin: '' },
      ],
      bulletPointsSummary: [
        'Samstag: Keine gemeinsame freie Zeit',
        'Sonntag frei gemeinsam: 11:00–13:00 Uhr',
        'Ideal: Sonntag 11:00–13:00 Uhr Altstadt zeigen',
      ],
      phrasesDe: [
        'Wann zeigen wir unserem Gast am Wochenende die Altstadt?',
        'Am Samstag klappt es leider nicht, weil unsere Termine nicht passen.',
        'Am Sonntagmorgen hole ich ihn bis 11:00 Uhr vom Bahnhof ab.',
        'Wie wäre es direkt danach am Sonntag von 11:00 bis 13:00 Uhr?',
        'Abgemacht! Um 11:00 Uhr treffen wir uns am Rathausplatz.',
      ],
      phrasesEn: [
        'When shall we show our guest the old town this weekend?',
        'Saturday unfortunately does not work because our schedules do not match.',
        'On Sunday morning I pick him up from the station by 11:00.',
        'How about right afterwards on Sunday from 11:00 to 1:00 PM?',
        'Agreed! At 11:00 we meet at the town hall square.',
      ],
      dialogueDe: `A: Hallo! Unser Freund besucht uns am Wochenende. Wann können wir ihm zusammen die Altstadt zeigen — Samstag oder Sonntag?
B: Samstag um 12:00 Uhr esse ich mit meiner Familie und abends gehe ich ins Kino. Wann kannst du am Samstag?
A: Samstags habe ich bis 12:00 Uhr Deutschkurs und nachmittags kaufe ich ein und übe Klavier. Schauen wir lieber nach dem Sonntag!
B: Am Sonntag frühstücke ich bis 11:00 Uhr mit meiner Familie. Aber von 11:00 bis 13:00 Uhr bin ich frei!
A: Von 11:00 bis 13:00 Uhr passt bei mir auch perfekt! Vorher hole ich ihn vom Bahnhof ab, und nachmittags esse ich bei meiner Tante.
B: Ich arbeite am Sonntagnachmittag in der Bäckerei. Also treffen wir uns am Sonntag um 11:00 Uhr am Rathausplatz und gehen durch die Altstadt!`,
      dialogueEn: `A: Hello! Our friend is visiting this weekend. When can we show him the old town together — Saturday or Sunday?
B: Saturday at 12:00 I eat with my family and in the evening I go to the cinema. When are you free Saturday?
A: On Saturday I have German class until 12:00 and in the afternoon I shop and practice piano. Let us check Sunday!
B: On Sunday I have breakfast with my family until 11:00, yet from 11:00 to 13:00 I am free!
A: 11:00 to 13:00 fits me perfectly too! Beforehand I pick him up at the station, and in the afternoon I eat at my aunt’s.
B: I work at the bakery Sunday afternoon. So let us meet Sunday at 11:00 at the town hall square and tour the old town!`,
    },
  }),
];

export const OSD_A2_EXAM_SETS: ExamSet[] = [
  ...OSD_A2_EXAM_SETS_PART1,
  ...OSD_A2_EXAM_SETS_PART2,
  ...OSD_A2_EXAM_SETS_PART3,
];
