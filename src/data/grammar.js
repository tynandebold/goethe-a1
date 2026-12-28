window.A1_GRAMMAR = [
  {
    id: "sein-haben",
    title: "Personal pronouns, sein & haben",
    why: "You use these in Sprechen Teil 1 (introducing yourself: name, age, origin, family) and in almost every sentence of the exam.",
    html: "<p>German has a pronoun for each person, and the two most important verbs, <b>sein</b> (to be) and <b>haben</b> (to have), are irregular. Learn them by heart.</p><table><tr><th>Pronoun</th><th>sein</th><th>haben</th></tr><tr><td>ich (I)</td><td>bin</td><td>habe</td></tr><tr><td>du (you, informal)</td><td>bist</td><td>hast</td></tr><tr><td>er / sie / es (he / she / it)</td><td>ist</td><td>hat</td></tr><tr><td>wir (we)</td><td>sind</td><td>haben</td></tr><tr><td>ihr (you all, informal)</td><td>seid</td><td>habt</td></tr><tr><td>sie / Sie (they / you, formal)</td><td>sind</td><td>haben</td></tr></table><ul><li>Ich bin Alex. Ich bin 35 Jahre alt.</li><li>Wir sind aus den USA.</li><li>Ich habe zwei Kinder.</li><li>Hast du heute Zeit?</li><li>Sind Sie Frau Müller?</li></ul><p><b>du</b> is for friends, family and kids. <b>Sie</b> (always capitalized) is for strangers, officials and the examiner. <b>sie</b> (lowercase) means she or they; the verb tells you which: sie ist (she is), sie sind (they are).</p><p><b>Watch out:</b> age uses sein, not haben. Say <i>Ich bin 30 Jahre alt</i>, never <i>Ich habe 30 Jahre</i>. Also, <b>seid</b> (you all are) is not <b>seit</b> (since).</p>",
    exercises: [
      { type: "fill", q: "Ich ___ 32 Jahre alt.", answer: ["bin"], hint: "sein", explain: "Age uses sein: ich bin." },
      { type: "fill", q: "___ du Kinder?", answer: ["Hast"], hint: "haben", explain: "du hast." },
      { type: "fill", q: "Wir ___ aus Berlin.", answer: ["sind"], hint: "sein", explain: "wir sind." },
      { type: "fill", q: "Er ___ Hunger.", answer: ["hat"], hint: "haben", explain: "er hat. Hunger haben = to be hungry." },
      { type: "mc", q: "___ Sie Herr Schmidt?", options: ["Sind", "Ist", "Seid"], answer: 0, explain: "Formal Sie takes sind." },
      { type: "mc", q: "Ihr ___ sehr nett.", options: ["seid", "sind", "seit"], answer: 0, explain: "ihr seid. Seit is a preposition (since)." },
      { type: "fill", q: "Meine Schwester ___ Ärztin.", answer: ["ist"], hint: "sein", explain: "One person (she): ist." },
      { type: "mc", q: "Wir ___ ein Auto.", options: ["haben", "habt", "hat"], answer: 0, explain: "wir haben." },
      { type: "fill", q: "___ ihr heute Zeit?", answer: ["Habt"], hint: "haben", explain: "ihr habt." },
      { type: "mc", q: "Woher kommt Anna? ___ kommt aus Spanien.", options: ["Sie", "Er", "Es"], answer: 0, explain: "Anna is a woman, so sie (capitalized at the start of the sentence)." }
    ]
  },
  {
    id: "praesens",
    title: "Present tense: regular verbs",
    why: "Every Sprechen and Schreiben task needs present tense verbs: wohnen, arbeiten, lernen, kommen, spielen.",
    html: "<p>Take the infinitive, remove <b>-en</b> to get the stem, and add the ending for the person. German has only one present tense: <i>ich wohne</i> means both I live and I am living.</p><table><tr><th>Pronoun</th><th>Ending</th><th>wohnen</th><th>arbeiten</th></tr><tr><td>ich</td><td>-e</td><td>wohne</td><td>arbeite</td></tr><tr><td>du</td><td>-st</td><td>wohnst</td><td>arbeitest</td></tr><tr><td>er / sie / es</td><td>-t</td><td>wohnt</td><td>arbeitet</td></tr><tr><td>wir</td><td>-en</td><td>wohnen</td><td>arbeiten</td></tr><tr><td>ihr</td><td>-t</td><td>wohnt</td><td>arbeitet</td></tr><tr><td>sie / Sie</td><td>-en</td><td>wohnen</td><td>arbeiten</td></tr></table><ul><li>Ich wohne in Berlin.</li><li>Was machst du am Wochenende?</li><li>Er lernt Deutsch.</li><li>Wir spielen Fußball.</li><li>Arbeitest du heute?</li><li>Ich heiße Maria. Wie heißt du?</li></ul><p>If the stem ends in <b>-t</b> or <b>-d</b> (arbeiten, finden), add an extra <b>e</b>: du arbeitest, er findet. If the stem ends in <b>-s</b>, <b>-ß</b> or <b>-z</b> (heißen, tanzen), the du form only adds <b>-t</b>: du heißt, du tanzt.</p><p><b>Watch out:</b> do not translate \"I am living\" word for word. <i>Ich bin wohne</i> is wrong; just say <i>Ich wohne</i>.</p>",
    exercises: [
      { type: "fill", q: "Ich ___ in Berlin.", answer: ["wohne"], hint: "wohnen", explain: "ich takes -e." },
      { type: "fill", q: "Du ___ Deutsch.", answer: ["lernst"], hint: "lernen", explain: "du takes -st." },
      { type: "fill", q: "Er ___ bei Siemens.", answer: ["arbeitet"], hint: "arbeiten", explain: "Stem ends in -t, so add -et." },
      { type: "fill", q: "Wir ___ Kaffee.", answer: ["trinken"], hint: "trinken", explain: "wir takes -en." },
      { type: "fill", q: "Ihr ___ gut Tennis.", answer: ["spielt"], hint: "spielen", explain: "ihr takes -t." },
      { type: "mc", q: "Wie ___ du?", options: ["heißt", "heißst", "heiße"], answer: 0, explain: "Stem ends in ß, so du only adds -t." },
      { type: "mc", q: "Was ___ Sie von Beruf?", options: ["machen", "macht", "machst"], answer: 0, explain: "Formal Sie takes -en." },
      { type: "fill", q: "Anna ___ aus Italien.", answer: ["kommt"], hint: "kommen", explain: "One person (she) takes -t." },
      { type: "mc", q: "Du ___ heute lange.", options: ["arbeitest", "arbeitst", "arbeitet"], answer: 0, explain: "Stem ends in -t, so du adds -est." },
      { type: "fill", q: "Meine Eltern ___ in München.", answer: ["wohnen"], hint: "wohnen", explain: "My parents = they, so -en." }
    ]
  },
  {
    id: "praesens-unregelmaessig",
    title: "Present tense: vowel-change verbs, wissen & mögen",
    why: "Common exam verbs like fahren, essen, sprechen and nehmen change their vowel in the du and er/sie/es forms, which you hear constantly in Hören and use in Sprechen.",
    html: "<p>Some verbs change their stem vowel, but <b>only in the du and er/sie/es forms</b>. The endings stay regular. Three patterns: a to ä, e to i, e to ie.</p><table><tr><th>Infinitive</th><th>ich</th><th>du</th><th>er / sie / es</th></tr><tr><td>fahren</td><td>fahre</td><td>fährst</td><td>fährt</td></tr><tr><td>schlafen</td><td>schlafe</td><td>schläfst</td><td>schläft</td></tr><tr><td>essen</td><td>esse</td><td>isst</td><td>isst</td></tr><tr><td>sprechen</td><td>spreche</td><td>sprichst</td><td>spricht</td></tr><tr><td>nehmen</td><td>nehme</td><td>nimmst</td><td>nimmt</td></tr><tr><td>geben</td><td>gebe</td><td>gibst</td><td>gibt</td></tr><tr><td>helfen</td><td>helfe</td><td>hilfst</td><td>hilft</td></tr><tr><td>treffen</td><td>treffe</td><td>triffst</td><td>trifft</td></tr><tr><td>lesen</td><td>lese</td><td>liest</td><td>liest</td></tr><tr><td>sehen</td><td>sehe</td><td>siehst</td><td>sieht</td></tr></table><p><b>wissen</b> (to know a fact) and <b>mögen</b> (to like) are irregular in the singular:</p><table><tr><th></th><th>ich</th><th>du</th><th>er / sie / es</th><th>wir / sie / Sie</th><th>ihr</th></tr><tr><td>wissen</td><td>weiß</td><td>weißt</td><td>weiß</td><td>wissen</td><td>wisst</td></tr><tr><td>mögen</td><td>mag</td><td>magst</td><td>mag</td><td>mögen</td><td>mögt</td></tr></table><ul><li>Fährst du mit dem Bus?</li><li>Er spricht gut Englisch.</li><li>Was isst du gern?</li><li>Ich weiß es nicht.</li><li>Magst du Pizza?</li></ul><p><b>Watch out:</b> the ich form never changes: <i>ich fahre</i>, not <i>ich fähre</i>. And <i>du isst</i> (you eat) is not <i>er ist</i> (he is).</p>",
    exercises: [
      { type: "fill", q: "Er ___ jeden Tag mit dem Fahrrad.", answer: ["fährt"], hint: "fahren", explain: "a changes to ä for er: er fährt." },
      { type: "fill", q: "___ du Englisch?", answer: ["Sprichst"], hint: "sprechen", explain: "e changes to i for du: du sprichst." },
      { type: "fill", q: "Das Baby ___ zehn Stunden.", answer: ["schläft"], hint: "schlafen", explain: "a changes to ä: es schläft." },
      { type: "mc", q: "Was ___ du zum Frühstück?", options: ["isst", "esst", "ist"], answer: 0, explain: "du isst. Ist is a form of sein." },
      { type: "fill", q: "Ich ___ einen Kaffee.", answer: ["nehme"], hint: "nehmen", explain: "The ich form has no vowel change." },
      { type: "fill", q: "Maria ___ gern Bücher.", answer: ["liest"], hint: "lesen", explain: "e changes to ie: sie liest." },
      { type: "mc", q: "___ du, wo der Bahnhof ist?", options: ["Weißt", "Weiß", "Wisst"], answer: 0, explain: "du weißt." },
      { type: "mc", q: "Ich ___ keine Tomaten.", options: ["mag", "mage", "möge"], answer: 0, explain: "ich mag, with no ending." },
      { type: "fill", q: "Er ___ seine Freunde am Samstag.", answer: ["trifft"], hint: "treffen", explain: "e changes to i: er trifft." },
      { type: "fill", q: "___ du mir bitte?", answer: ["Hilfst"], hint: "helfen", explain: "e changes to i: du hilfst." }
    ]
  },
  {
    id: "satzbau",
    title: "Word order: verb in position 2",
    why: "Correct word order is checked in Schreiben Teil 2 and Sprechen, especially when you start a sentence with a time like Am Montag or Morgen.",
    html: "<p>In a normal German statement, the conjugated verb is <b>always the second element</b>. Position 1 can be the subject, a time phrase or something else. If anything other than the subject comes first, the subject moves to <b>after</b> the verb (inversion).</p><table><tr><th>Position 1</th><th>Position 2 (verb)</th><th>Rest</th></tr><tr><td>Ich</td><td>fahre</td><td>morgen nach Hamburg.</td></tr><tr><td>Morgen</td><td>fahre</td><td>ich nach Hamburg.</td></tr><tr><td>Am Montag</td><td>arbeite</td><td>ich nicht.</td></tr><tr><td>Heute Abend</td><td>gehen</td><td>wir ins Kino.</td></tr><tr><td>In Berlin</td><td>gibt</td><td>es viele Parks.</td></tr></table><p>A group of words like <i>am Wochenende</i> or <i>heute Abend</i> counts as <b>one</b> position.</p><p>The words <b>und</b>, <b>aber</b>, <b>oder</b> do not count as a position. After them, normal order continues:</p><ul><li>Ich bin müde, aber ich arbeite noch.</li><li>Er wohnt in Berlin und sie wohnt in Köln.</li><li>Jetzt wohne ich in Berlin.</li></ul><p><b>Watch out:</b> English says \"Tomorrow I go\". German does not: <i>Morgen ich gehe</i> is wrong. Say <i>Morgen gehe ich</i>.</p>",
    exercises: [
      { type: "mc", q: "Which sentence is correct?", options: ["Morgen ich gehe ins Kino.", "Morgen gehe ich ins Kino.", "Morgen gehe ins Kino ich."], answer: 1, explain: "Time word first, then the verb, then the subject." },
      { type: "mc", q: "Which sentence is correct?", options: ["Am Montag arbeite ich bis 18 Uhr.", "Am Montag ich arbeite bis 18 Uhr.", "Ich am Montag arbeite bis 18 Uhr."], answer: 0, explain: "Am Montag is position 1, so the verb comes next." },
      { type: "fill", q: "Heute ___ ich keine Zeit.", answer: ["habe"], hint: "haben", explain: "The verb comes right after Heute." },
      { type: "fill", q: "Am Wochenende ___ wir unsere Oma.", answer: ["besuchen"], hint: "besuchen", explain: "Am Wochenende is one position; the verb is second." },
      { type: "mc", q: "Which sentence is correct?", options: ["Jetzt wohne ich in Berlin.", "Jetzt ich wohne in Berlin.", "Jetzt wohnen ich in Berlin."], answer: 0, explain: "Inversion: verb, then subject." },
      { type: "fill", q: "Um 8 Uhr ___ der Kurs.", answer: ["beginnt"], hint: "beginnen", explain: "Um 8 Uhr is position 1; the verb is second, the subject third." },
      { type: "mc", q: "Ich bin müde, aber ___", options: ["ich arbeite noch.", "arbeite ich noch.", "noch ich arbeite."], answer: 0, explain: "aber does not count as a position, so normal order follows." },
      { type: "mc", q: "Which sentence is correct?", options: ["In Berlin gibt es viele Parks.", "In Berlin es gibt viele Parks.", "Es in Berlin gibt viele Parks."], answer: 0, explain: "In Berlin is position 1, gibt is position 2." },
      { type: "fill", q: "Morgen ___ mein Bruder nach Köln.", answer: ["fährt"], hint: "fahren", explain: "Verb in position 2, then the subject mein Bruder." },
      { type: "mc", q: "Which sentence is correct?", options: ["Abends ich lerne Deutsch.", "Abends lerne ich Deutsch.", "Lerne abends ich Deutsch."], answer: 1, explain: "Abends first, verb second, subject third." }
    ]
  },
  {
    id: "fragen",
    title: "Questions: W-questions and yes/no questions",
    why: "In Sprechen Teil 2 you must ask your partner questions from a topic card, and in Hören you must catch question words.",
    html: "<p><b>W-questions</b>: the question word is in position 1, the verb in position 2. <b>Yes/no questions</b>: the verb goes in position 1.</p><table><tr><th>Word</th><th>Meaning</th><th>Example</th></tr><tr><td>wer</td><td>who</td><td>Wer ist das?</td></tr><tr><td>was</td><td>what</td><td>Was machst du?</td></tr><tr><td>wo</td><td>where</td><td>Wo wohnen Sie?</td></tr><tr><td>woher</td><td>where from</td><td>Woher kommst du?</td></tr><tr><td>wohin</td><td>where to</td><td>Wohin fährst du?</td></tr><tr><td>wann</td><td>when</td><td>Wann beginnt der Kurs?</td></tr><tr><td>wie</td><td>how</td><td>Wie heißen Sie?</td></tr><tr><td>wie viel</td><td>how much</td><td>Wie viel kostet das?</td></tr><tr><td>wie alt</td><td>how old</td><td>Wie alt bist du?</td></tr><tr><td>warum</td><td>why</td><td>Warum lernst du Deutsch?</td></tr></table><p>Yes/no questions:</p><ul><li>Hast du Kinder? Ja, zwei.</li><li>Sprechen Sie Englisch? Nein, leider nicht.</li><li>Kommst du morgen? Ja, gern.</li></ul><p>To answer \"yes\" to a <b>negative</b> question, use <b>doch</b>: <i>Hast du keinen Hunger? Doch, ich habe Hunger!</i></p><p><b>Watch out:</b> <b>wer</b> means who and <b>wo</b> means where. English speakers often mix them up.</p>",
    exercises: [
      { type: "fill", q: "___ wohnst du? In Berlin.", answer: ["Wo"], explain: "The answer is a place, so wo (where)." },
      { type: "fill", q: "___ kommen Sie? Aus den USA.", answer: ["Woher"], explain: "Aus means from, so woher (where from)." },
      { type: "mc", q: "___ ist das? Das ist mein Bruder.", options: ["Wer", "Wo", "Was"], answer: 0, explain: "Asking about a person: wer (who)." },
      { type: "mc", q: "___ kostet das Brot? 2,50 Euro.", options: ["Wie viel", "Wie alt", "Wann"], answer: 0, explain: "Asking about a price: wie viel." },
      { type: "fill", q: "___ beginnt der Film? Um 20 Uhr.", answer: ["Wann"], explain: "Asking about a time: wann (when)." },
      { type: "mc", q: "Which question is correct?", options: ["Du hast Zeit morgen?", "Hast du morgen Zeit?", "Hast morgen du Zeit?"], answer: 1, explain: "Yes/no question: verb first, then the subject." },
      { type: "fill", q: "___ heißen Sie? Ich heiße Peter Klein.", answer: ["Wie"], explain: "Wie heißen Sie? = What is your name?" },
      { type: "mc", q: "___ fährst du? Nach Hamburg.", options: ["Wohin", "Woher", "Wo"], answer: 0, explain: "Nach Hamburg is a direction, so wohin (where to)." },
      { type: "fill", q: "___ Sie Deutsch? Ja, ein bisschen.", answer: ["Sprechen"], hint: "sprechen", explain: "Yes/no question: the verb goes first." },
      { type: "mc", q: "Kommst du nicht mit? ___, ich komme mit!", options: ["Doch", "Ja", "Nein"], answer: 0, explain: "Doch says yes to a negative question." }
    ]
  },
  {
    id: "artikel",
    title: "Articles: der, die, das, ein, eine and plurals",
    why: "Articles appear in every part of the exam; in Schreiben and Sprechen Teil 3 you need the right article to ask for things.",
    html: "<p>Every German noun has a gender: masculine (<b>der</b>), feminine (<b>die</b>) or neuter (<b>das</b>). All plurals use <b>die</b>. The indefinite article (a/an) is <b>ein</b> or <b>eine</b>; there is no plural form.</p><table><tr><th></th><th>masculine</th><th>feminine</th><th>neuter</th><th>plural</th></tr><tr><td>the</td><td>der Mann</td><td>die Frau</td><td>das Kind</td><td>die Kinder</td></tr><tr><td>a / an</td><td>ein Mann</td><td>eine Frau</td><td>ein Kind</td><td>Kinder</td></tr></table><p>Plural endings vary, so learn each noun with its plural:</p><table><tr><th>Singular</th><th>Plural</th></tr><tr><td>der Tisch</td><td>die Tische (-e)</td></tr><tr><td>die Lampe</td><td>die Lampen (-n)</td></tr><tr><td>das Buch</td><td>die Bücher (-er, umlaut)</td></tr><tr><td>das Auto</td><td>die Autos (-s)</td></tr><tr><td>der Lehrer</td><td>die Lehrer (no change)</td></tr></table><p><b>Helpful rules:</b></p><ul><li>Compound nouns take the gender of the <b>last</b> word: das Haus + die Tür = <b>die</b> Haustür; die Bahn + der Hof = <b>der</b> Bahnhof.</li><li>-ung, -heit, -keit, -ion are always die: die Wohnung, die Information.</li><li>-chen is always das: das Mädchen, das Brötchen.</li></ul><ul><li>Das ist ein Tisch. Der Tisch ist neu.</li><li>Das ist eine Wohnung. Die Wohnung ist groß.</li></ul><p><b>Watch out:</b> always learn nouns with their article. And <b>die</b> can mean feminine singular or any plural.</p>",
    exercises: [
      { type: "mc", q: "___ Frau heißt Anna.", options: ["Die", "Der", "Das"], answer: 0, explain: "die Frau is feminine." },
      { type: "mc", q: "Das ist ___ Kind.", options: ["ein", "eine", "einen"], answer: 0, explain: "das Kind is neuter, so ein." },
      { type: "fill", q: "Das ist ___ Lampe.", answer: ["eine"], hint: "indefinite article", explain: "die Lampe is feminine, so eine." },
      { type: "mc", q: "Which article? ___ Haustür", options: ["die", "das", "der"], answer: 0, explain: "The last word is die Tür, so die Haustür." },
      { type: "mc", q: "___ Bahnhof ist groß.", options: ["Der", "Die", "Das"], answer: 0, explain: "The last word is der Hof, so der Bahnhof." },
      { type: "fill", q: "Das ist ein Buch. ___ Buch ist interessant.", answer: ["Das"], explain: "das Buch is neuter." },
      { type: "mc", q: "das Buch, zwei ___", options: ["Bücher", "Buchs", "Buchen"], answer: 0, explain: "Plural: die Bücher (-er with umlaut)." },
      { type: "mc", q: "___ Zeitung ist von heute.", options: ["Die", "Der", "Das"], answer: 0, explain: "Nouns ending in -ung are always die." },
      { type: "fill", q: "Das ist ___ Stadtplan von Berlin.", answer: ["ein"], hint: "indefinite article", explain: "der Plan is masculine, so der Stadtplan and ein Stadtplan." },
      { type: "mc", q: "___ Mädchen spielt im Park.", options: ["Das", "Die", "Der"], answer: 0, explain: "Nouns ending in -chen are always das, even Mädchen (girl)." }
    ]
  },
  {
    id: "negation",
    title: "Negation: nicht vs kein",
    why: "You need negation to answer questions in Sprechen (Nein, ich habe keine Kinder) and to understand Hören and Lesen statements correctly.",
    html: "<p>German has two words for \"not / no\":</p><ul><li><b>kein</b> negates a noun that would have <b>ein</b> or <b>no article</b>.</li><li><b>nicht</b> negates everything else: verbs, adjectives, places, names and nouns with der/die/das or a possessive (mein, dein).</li></ul><table><tr><th>Positive</th><th>Negative</th></tr><tr><td>Ich habe ein Auto.</td><td>Ich habe <b>kein</b> Auto.</td></tr><tr><td>Ich habe Zeit.</td><td>Ich habe <b>keine</b> Zeit.</td></tr><tr><td>Ich komme.</td><td>Ich komme <b>nicht</b>.</td></tr><tr><td>Das ist gut.</td><td>Das ist <b>nicht</b> gut.</td></tr><tr><td>Das ist mein Handy.</td><td>Das ist <b>nicht</b> mein Handy.</td></tr></table><p><b>kein</b> takes the same endings as ein:</p><table><tr><th></th><th>masculine</th><th>feminine</th><th>neuter</th><th>plural</th></tr><tr><td>nominative</td><td>kein</td><td>keine</td><td>kein</td><td>keine</td></tr><tr><td>accusative</td><td>keinen</td><td>keine</td><td>kein</td><td>keine</td></tr></table><p><b>nicht</b> goes at the end when it negates the whole verb (<i>Er kommt heute nicht.</i>), and before adjectives and places (<i>Ich wohne nicht in Hamburg.</i>).</p><p><b>Watch out:</b> never say <i>nicht ein</i>. <i>Ich habe nicht ein Auto</i> is wrong; say <i>Ich habe kein Auto</i>.</p>",
    exercises: [
      { type: "fill", q: "Ich habe ___ Auto.", answer: ["kein"], hint: "negation", explain: "ein Auto becomes kein Auto." },
      { type: "fill", q: "Er kommt heute ___.", answer: ["nicht"], hint: "negation", explain: "Negating the verb: nicht at the end." },
      { type: "mc", q: "Das ist ___ Problem.", options: ["kein", "nicht", "keine"], answer: 0, explain: "das Problem (ein Problem) becomes kein Problem." },
      { type: "mc", q: "Ich habe heute ___ Zeit.", options: ["keine", "nicht", "kein"], answer: 0, explain: "die Zeit, used without an article, becomes keine Zeit." },
      { type: "mc", q: "Das Essen ist ___ gut.", options: ["nicht", "kein", "keine"], answer: 0, explain: "Adjectives are negated with nicht." },
      { type: "fill", q: "Wir haben ___ Kinder.", answer: ["keine"], hint: "negation", explain: "Plural without an article: keine." },
      { type: "mc", q: "Ich trinke ___ Kaffee.", options: ["keinen", "kein", "nicht ein"], answer: 0, explain: "der Kaffee is masculine and accusative here: keinen." },
      { type: "fill", q: "Ich wohne ___ in Hamburg.", answer: ["nicht"], hint: "negation", explain: "Places are negated with nicht." },
      { type: "mc", q: "Ist das dein Handy? Nein, das ist ___ mein Handy.", options: ["nicht", "kein", "keine"], answer: 0, explain: "Possessives (mein, dein) are negated with nicht." },
      { type: "fill", q: "Hast du Hunger? Nein, ich habe ___ Hunger.", answer: ["keinen"], explain: "der Hunger, accusative masculine: keinen." }
    ]
  },
  {
    id: "akkusativ",
    title: "Accusative: den, einen, keinen",
    why: "In Sprechen Teil 3 and at the shop or café you ask for things (Ich möchte einen Kaffee), which always needs the accusative.",
    html: "<p>The <b>accusative</b> is used for the direct object, the thing that receives the action. Good news: <b>only masculine nouns change</b>. Feminine, neuter and plural stay the same as the nominative.</p><table><tr><th></th><th>masculine</th><th>feminine</th><th>neuter</th><th>plural</th></tr><tr><td>nominative</td><td>der / ein / kein</td><td>die / eine / keine</td><td>das / ein / kein</td><td>die / keine</td></tr><tr><td>accusative</td><td><b>den / einen / keinen</b></td><td>die / eine / keine</td><td>das / ein / kein</td><td>die / keine</td></tr></table><p>Common verbs with an accusative object: <b>haben, brauchen, möchten, kaufen, nehmen, suchen</b>, also sehen, essen, trinken, besuchen and <b>es gibt</b>.</p><ul><li>Ich brauche einen Stift.</li><li>Ich suche den Bahnhof.</li><li>Ich möchte einen Kaffee, bitte.</li><li>Wir kaufen eine Lampe.</li><li>Hast du einen Bruder?</li><li>Hier gibt es einen Park.</li></ul><p>Pronouns change too: er becomes <b>ihn</b>, ich becomes <b>mich</b>, du becomes <b>dich</b>. <i>Kennst du den Lehrer? Ja, ich kenne ihn.</i></p><p><b>Watch out:</b> the subject stays nominative. In <i>Der Mann kauft einen Tisch</i>, der Mann does the buying (der), and the table is bought (einen).</p>",
    exercises: [
      { type: "fill", q: "Ich brauche ___ Stift.", answer: ["einen"], hint: "der Stift, indefinite", explain: "Masculine accusative: einen." },
      { type: "fill", q: "Wir suchen ___ Bahnhof.", answer: ["den"], hint: "der Bahnhof, definite", explain: "Masculine accusative: der becomes den." },
      { type: "mc", q: "Ich möchte ___ Tee, bitte.", options: ["einen", "ein", "eine"], answer: 0, explain: "der Tee is masculine: einen Tee." },
      { type: "mc", q: "Er kauft ___ Lampe.", options: ["eine", "einen", "ein"], answer: 0, explain: "Feminine does not change: eine." },
      { type: "mc", q: "Hast du ___ Bruder?", options: ["einen", "ein", "eine"], answer: 0, explain: "der Bruder, accusative after haben: einen." },
      { type: "fill", q: "Ich nehme ___ Brötchen.", answer: ["ein", "das"], hint: "das Brötchen", explain: "Neuter does not change: ein (or das) Brötchen." },
      { type: "mc", q: "Wir haben ___ Garten.", options: ["keinen", "kein", "keine"], answer: 0, explain: "der Garten, accusative: keinen." },
      { type: "fill", q: "Es gibt hier ___ Supermarkt.", answer: ["einen", "keinen"], hint: "der Supermarkt", explain: "es gibt takes the accusative: einen Supermarkt." },
      { type: "mc", q: "___ Mann kauft einen Computer.", options: ["Der", "Den", "Dem"], answer: 0, explain: "The man is the subject, so nominative: der." },
      { type: "mc", q: "Kennst du den Lehrer? Ja, ich kenne ___ gut.", options: ["ihn", "er", "ihm"], answer: 0, explain: "Accusative of er is ihn." }
    ]
  },
  {
    id: "dativ",
    title: "Dative basics: mit, bei, von, zu, aus, nach, seit",
    why: "You need the dative to say how you travel (mit dem Bus), where you are going (zum Arzt) and how long you have lived in Berlin (seit zwei Jahren) in Sprechen and Schreiben.",
    html: "<p>Seven common prepositions are <b>always followed by the dative</b>: <b>aus, bei, mit, nach, seit, von, zu</b>.</p><table><tr><th></th><th>masculine</th><th>feminine</th><th>neuter</th><th>plural</th></tr><tr><td>definite</td><td>dem</td><td>der</td><td>dem</td><td>den (+ n)</td></tr><tr><td>indefinite</td><td>einem</td><td>einer</td><td>einem</td><td>(none)</td></tr></table><p>Some combine into one word:</p><table><tr><th>Long</th><th>Short</th><th>Example</th></tr><tr><td>zu dem</td><td>zum</td><td>Ich gehe zum Arzt.</td></tr><tr><td>zu der</td><td>zur</td><td>Sie geht zur Arbeit.</td></tr><tr><td>bei dem</td><td>beim</td><td>Ich bin beim Bäcker.</td></tr><tr><td>von dem</td><td>vom</td><td>Ich komme vom Supermarkt.</td></tr></table><ul><li>Ich fahre mit dem Bus. (der Bus)</li><li>Ich fahre mit der U-Bahn. (die U-Bahn)</li><li>Er kommt aus der Türkei.</li><li>Ich wohne seit zwei Jahren in Berlin.</li><li>Nach dem Kurs gehen wir essen.</li></ul><p>In the plural, the noun usually adds <b>-n</b>: mit den Kindern, seit zwei Jahren.</p><p><b>Watch out:</b> say <i>mit dem Bus</i>, not <i>mit den Bus</i> or <i>mit Bus</i>. And with seit, German uses the present tense: <i>Ich wohne seit einem Jahr hier</i> (I have lived here for a year).</p>",
    exercises: [
      { type: "fill", q: "Ich fahre mit ___ Bus zur Arbeit.", answer: ["dem"], hint: "der Bus", explain: "mit + dative; der becomes dem." },
      { type: "mc", q: "Ich gehe heute ___ Arzt.", options: ["zum", "zur", "zu den"], answer: 0, explain: "der Arzt: zu dem = zum." },
      { type: "mc", q: "Sie fährt ___ Arbeit.", options: ["zur", "zum", "zu die"], answer: 0, explain: "die Arbeit: zu der = zur." },
      { type: "fill", q: "Ich wohne seit zwei ___ in Berlin.", answer: ["Jahren"], hint: "das Jahr, plural", explain: "Dative plural adds -n: seit zwei Jahren." },
      { type: "mc", q: "Er kommt aus ___ Schweiz.", options: ["der", "die", "dem"], answer: 0, explain: "die Schweiz, dative: der." },
      { type: "fill", q: "Ich bin ___ Bäcker. Brauchst du etwas?", answer: ["beim"], hint: "bei + dem", explain: "bei dem = beim." },
      { type: "mc", q: "Ich fahre mit ___ U-Bahn.", options: ["der", "die", "dem"], answer: 0, explain: "die U-Bahn, dative: der." },
      { type: "fill", q: "Nach ___ Kurs gehen wir essen.", answer: ["dem"], hint: "der Kurs", explain: "nach + dative; der becomes dem." },
      { type: "mc", q: "Das ist ein Brief ___ meiner Mutter.", options: ["von", "zu", "seit"], answer: 0, explain: "von = from (a person)." },
      { type: "mc", q: "Wir gehen ___ Supermarkt.", options: ["zum", "zur", "beim"], answer: 0, explain: "der Supermarkt, going there: zum." }
    ]
  },
  {
    id: "possessiv",
    title: "Possessive articles: mein, dein, sein, ihr...",
    why: "In Sprechen Teil 1 you talk about your family (meine Frau, mein Bruder), and forms often ask for Ihr Name and Ihre Adresse.",
    html: "<p>Possessive articles say who owns something. They take the same endings as <b>ein / kein</b>.</p><table><tr><th>Pronoun</th><th>Possessive</th><th>Meaning</th></tr><tr><td>ich</td><td>mein</td><td>my</td></tr><tr><td>du</td><td>dein</td><td>your (informal)</td></tr><tr><td>er / es</td><td>sein</td><td>his / its</td></tr><tr><td>sie</td><td>ihr</td><td>her</td></tr><tr><td>wir</td><td>unser</td><td>our</td></tr><tr><td>ihr</td><td>euer</td><td>your (you all)</td></tr><tr><td>sie</td><td>ihr</td><td>their</td></tr><tr><td>Sie</td><td>Ihr</td><td>your (formal)</td></tr></table><table><tr><th></th><th>masculine</th><th>feminine</th><th>neuter</th><th>plural</th></tr><tr><td>nominative</td><td>mein</td><td>meine</td><td>mein</td><td>meine</td></tr><tr><td>accusative</td><td>meinen</td><td>meine</td><td>mein</td><td>meine</td></tr></table><ul><li>Das ist mein Mann. Das ist meine Frau.</li><li>Wie ist Ihre Telefonnummer?</li><li>Ich suche meinen Schlüssel.</li><li>Wir besuchen unsere Eltern.</li><li>Ist das euer Auto?</li><li>Peter und seine Frau wohnen in Köln.</li></ul><p>When euer gets an ending, it drops an e: <b>eure</b> Lehrerin, <b>euren</b> Sohn.</p><p><b>Watch out:</b> sein vs ihr depends on the <b>owner</b>, not the thing owned. Anna's brother is <i>ihr Bruder</i>; Peter's sister is <i>seine Schwester</i>.</p>",
    exercises: [
      { type: "fill", q: "Das ist ___ Schwester.", answer: ["meine"], hint: "ich", explain: "die Schwester is feminine: meine." },
      { type: "fill", q: "Wie ist ___ Name?", answer: ["Ihr"], hint: "Sie (formal)", explain: "der Name, formal: Ihr Name." },
      { type: "mc", q: "Peter und ___ Frau wohnen in Köln.", options: ["seine", "ihre", "sein"], answer: 0, explain: "The owner is Peter (his), and Frau is feminine: seine." },
      { type: "mc", q: "Anna sucht ___ Schlüssel. (her own key)", options: ["ihren", "ihr", "seinen"], answer: 0, explain: "Owner Anna (her), der Schlüssel in the accusative: ihren." },
      { type: "fill", q: "Ich besuche ___ Eltern.", answer: ["meine"], hint: "ich", explain: "Plural: meine." },
      { type: "mc", q: "Kinder, wo ist ___ Lehrerin?", options: ["eure", "euer", "eurer"], answer: 0, explain: "euer + -e drops an e: eure." },
      { type: "fill", q: "Hast du ___ Handy?", answer: ["dein"], hint: "du", explain: "das Handy is neuter: dein." },
      { type: "mc", q: "Wir verkaufen ___ Auto.", options: ["unser", "unseren", "unsere"], answer: 0, explain: "das Auto, neuter accusative: no ending." },
      { type: "mc", q: "Ist das ___ Tasche, Frau Weber?", options: ["Ihre", "ihre", "deine"], answer: 0, explain: "Formal (Frau Weber), so capital Ihre." },
      { type: "fill", q: "Ich rufe ___ Bruder an.", answer: ["meinen"], hint: "ich", explain: "der Bruder in the accusative: meinen." }
    ]
  },
  {
    id: "modalverben",
    title: "Modal verbs: können, müssen, wollen, möchten, dürfen",
    why: "Modal verbs are everywhere in Sprechen Teil 3 (Können Sie mir helfen?) and in Lesen signs (Hier darf man nicht parken).",
    html: "<p>A modal verb goes in <b>position 2</b> and the main verb goes to the <b>end</b> as an infinitive. This is called the sentence bracket.</p><table><tr><th></th><th>können (can)</th><th>müssen (must)</th><th>wollen (want)</th><th>möchten (would like)</th><th>dürfen (may)</th></tr><tr><td>ich</td><td>kann</td><td>muss</td><td>will</td><td>möchte</td><td>darf</td></tr><tr><td>du</td><td>kannst</td><td>musst</td><td>willst</td><td>möchtest</td><td>darfst</td></tr><tr><td>er / sie / es</td><td>kann</td><td>muss</td><td>will</td><td>möchte</td><td>darf</td></tr><tr><td>wir</td><td>können</td><td>müssen</td><td>wollen</td><td>möchten</td><td>dürfen</td></tr><tr><td>ihr</td><td>könnt</td><td>müsst</td><td>wollt</td><td>möchtet</td><td>dürft</td></tr><tr><td>sie / Sie</td><td>können</td><td>müssen</td><td>wollen</td><td>möchten</td><td>dürfen</td></tr></table><table><tr><th>Position 1</th><th>Modal</th><th>Middle</th><th>End (infinitive)</th></tr><tr><td>Ich</td><td>kann</td><td>gut</td><td>kochen.</td></tr><tr><td>Wir</td><td>wollen</td><td>ein Haus</td><td>kaufen.</td></tr><tr><td>Hier</td><td>darf</td><td>man nicht</td><td>rauchen.</td></tr></table><ul><li>Du musst um 8 Uhr da sein.</li><li>Ich möchte einen Termin machen.</li><li>Kannst du mir helfen?</li></ul><p><b>Watch out:</b> ich and er/sie/es have no ending: <i>er kann</i>, not <i>er kannt</i>. Also, <i>nicht müssen</i> means \"don't have to\", while <i>nicht dürfen</i> means \"must not\".</p>",
    exercises: [
      { type: "fill", q: "Ich ___ gut schwimmen.", answer: ["kann"], hint: "können", explain: "ich kann, with no ending." },
      { type: "fill", q: "Du ___ heute lange arbeiten.", answer: ["musst"], hint: "müssen", explain: "du musst." },
      { type: "mc", q: "Er ___ einen Kaffee trinken.", options: ["möchte", "möchtet", "möchten"], answer: 0, explain: "er möchte, with no -t." },
      { type: "mc", q: "Which sentence is correct?", options: ["Ich will morgen ins Kino gehen.", "Ich will gehen morgen ins Kino.", "Ich morgen will ins Kino gehen."], answer: 0, explain: "Modal in position 2, infinitive at the end." },
      { type: "fill", q: "Hier ___ man nicht parken.", answer: ["darf"], hint: "dürfen", explain: "man takes the er form: man darf." },
      { type: "mc", q: "___ ihr am Samstag kommen?", options: ["Könnt", "Können", "Kannst"], answer: 0, explain: "ihr könnt." },
      { type: "fill", q: "Wir ___ eine neue Wohnung finden.", answer: ["müssen"], hint: "müssen", explain: "wir müssen." },
      { type: "mc", q: "Kannst du mir ___?", options: ["helfen", "hilfst", "hilft"], answer: 0, explain: "After a modal, the main verb is an infinitive at the end." },
      { type: "fill", q: "Maria ___ Ärztin werden.", answer: ["will"], hint: "wollen", explain: "sie will, with no ending." },
      { type: "mc", q: "Sie haben Fieber. Sie ___ zum Arzt gehen.", options: ["müssen", "dürfen", "möchtet"], answer: 0, explain: "Necessity: müssen." }
    ]
  },
  {
    id: "trennbar",
    title: "Separable verbs",
    why: "Daily-routine and travel verbs like aufstehen, ankommen and abfahren are separable, and they come up in Hören announcements and Sprechen about your day.",
    html: "<p>Many verbs have a prefix (an, auf, ein, ab, fern, mit...). In a normal sentence, the verb goes to position 2 and the <b>prefix jumps to the end</b>.</p><table><tr><th>Infinitive</th><th>Sentence</th></tr><tr><td>anrufen (to call)</td><td>Ich rufe dich morgen <b>an</b>.</td></tr><tr><td>aufstehen (to get up)</td><td>Er steht um 7 Uhr <b>auf</b>.</td></tr><tr><td>einkaufen (to shop)</td><td>Wir kaufen am Samstag <b>ein</b>.</td></tr><tr><td>ankommen (to arrive)</td><td>Der Zug kommt um 9 Uhr <b>an</b>.</td></tr><tr><td>abfahren (to depart)</td><td>Der Bus fährt um 10 Uhr <b>ab</b>.</td></tr><tr><td>fernsehen (to watch TV)</td><td>Sie sieht abends <b>fern</b>.</td></tr><tr><td>mitkommen (to come along)</td><td>Kommst du <b>mit</b>?</td></tr></table><p>With a modal verb, the verb stays together at the end:</p><ul><li>Ich muss morgen früh aufstehen.</li><li>Kannst du mich heute anrufen?</li><li>Wir wollen noch einkaufen.</li></ul><p>Vowel changes still happen: <i>er fährt ab</i>, <i>sie sieht fern</i>.</p><p><b>Watch out:</b> do not forget the prefix at the end. <i>Ich stehe um 7 Uhr</i> means \"I stand at 7\"; you need <i>Ich stehe um 7 Uhr auf</i>.</p>",
    exercises: [
      { type: "fill", q: "Ich ___ jeden Tag um 6 Uhr auf.", answer: ["stehe"], hint: "aufstehen", explain: "The verb part goes to position 2, auf goes to the end." },
      { type: "fill", q: "Der Zug kommt um 14:30 Uhr ___.", answer: ["an"], hint: "ankommen", explain: "The prefix an goes to the end." },
      { type: "mc", q: "Which sentence is correct?", options: ["Ich rufe dich morgen an.", "Ich anrufe dich morgen.", "Ich rufe an dich morgen."], answer: 0, explain: "rufe in position 2, an at the very end." },
      { type: "fill", q: "Wann ___ der Bus ab?", answer: ["fährt"], hint: "abfahren", explain: "fahren changes its vowel: er fährt ... ab." },
      { type: "mc", q: "Kommst du heute Abend ___?", options: ["mit", "an", "ab"], answer: 0, explain: "mitkommen = to come along." },
      { type: "mc", q: "Ich muss heute noch ___.", options: ["einkaufen", "kaufen ein", "ein kaufen"], answer: 0, explain: "With a modal, the infinitive stays together at the end." },
      { type: "fill", q: "Er ___ abends gern fern.", answer: ["sieht"], hint: "fernsehen", explain: "sehen changes its vowel: er sieht ... fern." },
      { type: "mc", q: "Wir ___ am Samstag im Supermarkt ein.", options: ["kaufen", "einkaufen", "kauft"], answer: 0, explain: "ein is already at the end, so only kaufen goes in position 2." },
      { type: "fill", q: "Kannst du mich morgen ___?", answer: ["anrufen"], hint: "anrufen", explain: "After a modal, the full infinitive goes to the end." },
      { type: "mc", q: "Wann kommt ihr in Berlin ___?", options: ["an", "ab", "auf"], answer: 0, explain: "ankommen = to arrive." }
    ]
  },
  {
    id: "perfekt",
    title: "Perfect tense: haben/sein + Partizip II",
    why: "Spoken German uses the Perfekt for the past, so you need it in Sprechen and to understand Hören dialogues about the weekend or last trip.",
    html: "<p>The Perfekt has two parts: <b>haben</b> or <b>sein</b> in position 2, and the <b>Partizip II</b> at the end.</p><table><tr><th>Type</th><th>Pattern</th><th>Examples</th></tr><tr><td>regular</td><td>ge- + stem + -t</td><td>machen: gemacht, kaufen: gekauft, wohnen: gewohnt, arbeiten: gearbeitet</td></tr><tr><td>irregular</td><td>ge- + stem + -en (stem may change)</td><td>essen: gegessen, trinken: getrunken, sehen: gesehen, schreiben: geschrieben, sprechen: gesprochen</td></tr><tr><td>separable</td><td>prefix + ge + verb</td><td>einkaufen: eingekauft, anrufen: angerufen</td></tr><tr><td>no ge-</td><td>-ieren, be-, ver-</td><td>studieren: studiert, besuchen: besucht, verstehen: verstanden</td></tr></table><p>Most verbs use <b>haben</b>. Verbs of <b>movement from A to B</b> or change of state use <b>sein</b>:</p><table><tr><th>Infinitive</th><th>Perfekt</th></tr><tr><td>gehen</td><td>ich bin gegangen</td></tr><tr><td>fahren</td><td>ich bin gefahren</td></tr><tr><td>kommen</td><td>ich bin gekommen</td></tr><tr><td>fliegen</td><td>ich bin geflogen</td></tr><tr><td>aufstehen</td><td>ich bin aufgestanden</td></tr><tr><td>bleiben, sein</td><td>ich bin geblieben, ich bin gewesen</td></tr></table><ul><li>Ich habe gestern Pizza gegessen.</li><li>Wir sind nach Hamburg gefahren.</li><li>Hast du den Film gesehen?</li><li>Sie ist um 7 Uhr aufgestanden.</li></ul><p><b>Watch out:</b> <i>Ich habe nach Berlin gefahren</i> is wrong. Movement verbs take sein: <i>Ich bin nach Berlin gefahren</i>.</p>",
    exercises: [
      { type: "fill", q: "Ich ___ gestern Pizza gegessen.", answer: ["habe"], explain: "essen takes haben: ich habe gegessen." },
      { type: "fill", q: "Wir ___ nach Hamburg gefahren.", answer: ["sind"], explain: "fahren is movement, so sein: wir sind." },
      { type: "mc", q: "Er hat am Wochenende Fußball ___.", options: ["gespielt", "gespielen", "spielt"], answer: 0, explain: "Regular verb: ge- + spiel + -t." },
      { type: "fill", q: "Hast du den Film ___?", answer: ["gesehen"], hint: "sehen", explain: "Irregular: gesehen." },
      { type: "mc", q: "Ich ___ um 7 Uhr aufgestanden.", options: ["bin", "habe", "hat"], answer: 0, explain: "aufstehen takes sein." },
      { type: "fill", q: "Sie hat zwei Jahre in Wien ___.", answer: ["gewohnt"], hint: "wohnen", explain: "Regular: gewohnt." },
      { type: "mc", q: "Ich habe gestern meine Mutter ___.", options: ["angerufen", "angeruft", "geanrufen"], answer: 0, explain: "Separable: an + ge + rufen = angerufen." },
      { type: "mc", q: "Wann ___ ihr in Berlin angekommen?", options: ["seid", "habt", "sind"], answer: 0, explain: "ankommen takes sein: ihr seid." },
      { type: "fill", q: "Ich habe in München ___.", answer: ["studiert"], hint: "studieren", explain: "Verbs in -ieren have no ge-: studiert." },
      { type: "mc", q: "Was hast du am Samstag ___?", options: ["gemacht", "gemachen", "machte"], answer: 0, explain: "Regular: ge- + mach + -t." }
    ]
  },
  {
    id: "praeteritum",
    title: "Past of sein and haben: war, hatte",
    why: "Talking about the past (Ich war krank, Wir hatten keine Zeit) is common in Schreiben Teil 2 messages and in Hören.",
    html: "<p>For <b>sein</b> and <b>haben</b>, Germans usually use the simple past (Präteritum) instead of the Perfekt. It is shorter: <i>Ich war krank</i> instead of <i>Ich bin krank gewesen</i>.</p><table><tr><th>Pronoun</th><th>sein</th><th>haben</th></tr><tr><td>ich</td><td>war</td><td>hatte</td></tr><tr><td>du</td><td>warst</td><td>hattest</td></tr><tr><td>er / sie / es</td><td>war</td><td>hatte</td></tr><tr><td>wir</td><td>waren</td><td>hatten</td></tr><tr><td>ihr</td><td>wart</td><td>hattet</td></tr><tr><td>sie / Sie</td><td>waren</td><td>hatten</td></tr></table><ul><li>Gestern war ich krank.</li><li>Wo warst du am Wochenende?</li><li>Wir hatten keine Zeit.</li><li>Das Wetter war schön.</li><li>Hattest du einen schönen Urlaub?</li><li>Meine Eltern waren im Sommer in Italien.</li></ul><p>Useful in messages: <i>Leider hatte ich gestern keine Zeit. Ich war beim Arzt.</i></p><p><b>Watch out:</b> ich and er/sie/es have the same form with no ending: <i>ich war, er war, ich hatte, sie hatte</i>. Also, <i>ihr wart</i> (you were) is not <i>ihr wartet</i> (you wait, from warten).</p>",
    exercises: [
      { type: "fill", q: "Gestern ___ ich krank.", answer: ["war"], hint: "sein", explain: "ich war." },
      { type: "fill", q: "Wir ___ keine Zeit.", answer: ["hatten"], hint: "haben", explain: "wir hatten." },
      { type: "mc", q: "Wo ___ du am Wochenende?", options: ["warst", "war", "wart"], answer: 0, explain: "du warst." },
      { type: "mc", q: "Er ___ Kopfschmerzen.", options: ["hatte", "hattet", "hatten"], answer: 0, explain: "er hatte, with no ending." },
      { type: "fill", q: "Das Wetter ___ am Montag schlecht.", answer: ["war"], hint: "sein", explain: "es war." },
      { type: "fill", q: "___ ihr gestern im Kino?", answer: ["Wart"], hint: "sein", explain: "ihr wart." },
      { type: "mc", q: "Ich ___ letzte Woche einen Termin beim Arzt.", options: ["hatte", "hattest", "hatten"], answer: 0, explain: "ich hatte." },
      { type: "fill", q: "Meine Eltern ___ im Sommer in Italien.", answer: ["waren"], hint: "sein", explain: "They: waren." },
      { type: "mc", q: "___ du gestern Geburtstag?", options: ["Hattest", "Hatte", "Hattet"], answer: 0, explain: "du hattest." },
      { type: "mc", q: "Which sentence means 'I was at home'?", options: ["Ich war zu Hause.", "Ich habe zu Hause.", "Ich wäre zu Hause."], answer: 0, explain: "Past of sein: ich war." }
    ]
  },
  {
    id: "imperativ",
    title: "Imperative: Sie, du, ihr",
    why: "Instructions in Hören announcements and Lesen signs use the imperative (Bitte warten Sie hier), and you hear it from the examiner too.",
    html: "<p>The imperative gives instructions or requests. Add <b>bitte</b> to make it polite.</p><ul><li><b>Sie</b>: verb + Sie. <i>Kommen Sie bitte!</i></li><li><b>du</b>: du form without -st and without du. <i>du kommst</i> becomes <i>Komm!</i></li><li><b>ihr</b>: ihr form without ihr. <i>ihr kommt</i> becomes <i>Kommt!</i></li></ul><table><tr><th>Infinitive</th><th>Sie</th><th>du</th><th>ihr</th></tr><tr><td>kommen</td><td>Kommen Sie!</td><td>Komm!</td><td>Kommt!</td></tr><tr><td>warten</td><td>Warten Sie!</td><td>Warte!</td><td>Wartet!</td></tr><tr><td>nehmen</td><td>Nehmen Sie!</td><td>Nimm!</td><td>Nehmt!</td></tr><tr><td>fahren</td><td>Fahren Sie!</td><td>Fahr!</td><td>Fahrt!</td></tr><tr><td>anrufen</td><td>Rufen Sie an!</td><td>Ruf an!</td><td>Ruft an!</td></tr><tr><td>sein</td><td>Seien Sie!</td><td>Sei!</td><td>Seid!</td></tr></table><p>Verbs with e to i keep the i in the du form (<i>Nimm! Gib! Hilf! Lies! Sieh!</i>), but verbs with a to ä do <b>not</b> take the umlaut (<i>Fahr! Schlaf!</i>).</p><ul><li>Sprechen Sie bitte langsam.</li><li>Ruf mich morgen an!</li><li>Kinder, seid bitte leise!</li><li>Nehmen Sie bitte Platz.</li></ul><p><b>Watch out:</b> there is no du in the du imperative. <i>Kommst du!</i> is wrong (that is a question); say <i>Komm!</i></p>",
    exercises: [
      { type: "fill", q: "___ Sie bitte langsam!", answer: ["Sprechen"], hint: "sprechen", explain: "Sie form: verb + Sie." },
      { type: "fill", q: "___ bitte das Fenster zu!", answer: ["Mach", "Mache"], hint: "zumachen, du", explain: "du machst becomes Mach! The prefix zu goes to the end." },
      { type: "mc", q: "Peter, ___ mir bitte!", options: ["hilf", "helf", "hilfst"], answer: 0, explain: "e to i verbs keep the i: Hilf!" },
      { type: "mc", q: "Kinder, ___ bitte leise!", options: ["seid", "sind", "sei"], answer: 0, explain: "ihr form of sein: Seid!" },
      { type: "fill", q: "___ Sie bitte hier!", answer: ["Unterschreiben"], hint: "unterschreiben", explain: "Sie form: verb + Sie." },
      { type: "mc", q: "Anna, ___ doch einen Apfel!", options: ["nimm", "nehm", "nimmst"], answer: 0, explain: "du nimmst becomes Nimm!" },
      { type: "fill", q: "Ruf mich morgen ___!", answer: ["an"], hint: "anrufen", explain: "Separable prefix goes to the end." },
      { type: "mc", q: "Bitte ___ Sie Platz!", options: ["nehmen", "nimm", "nehmt"], answer: 0, explain: "Formal: Nehmen Sie Platz." },
      { type: "fill", q: "___ nicht so schnell, Tom!", answer: ["Fahr", "Fahre"], hint: "fahren", explain: "No umlaut in the du imperative: Fahr!" },
      { type: "mc", q: "Lukas und Mia, ___ bitte eure Bücher!", options: ["öffnet", "öffne", "öffnen"], answer: 0, explain: "Two friends, so the ihr form: Öffnet!" }
    ]
  },
  {
    id: "zeit",
    title: "Time: am, um, im, von...bis and clock times",
    why: "Times and dates are tested constantly in Hören (appointments, train times) and you need them in Schreiben Teil 2 to arrange a meeting.",
    html: "<p>Three small words cover most time expressions:</p><table><tr><th>Word</th><th>Used with</th><th>Examples</th></tr><tr><td>am</td><td>days, parts of the day, dates</td><td>am Montag, am Abend, am Wochenende, am 3. Mai</td></tr><tr><td>um</td><td>clock times</td><td>um 8 Uhr, um halb neun</td></tr><tr><td>im</td><td>months, seasons</td><td>im Juli, im Sommer</td></tr></table><p>Exception: <i>in der Nacht</i> (at night). For a range, use <b>von ... bis</b>: <i>von 9 bis 17 Uhr, von Montag bis Freitag</i>.</p><p><b>Official time</b> (radio, stations, appointments) uses 24 hours: 14:30 is <i>vierzehn Uhr dreißig</i>. <b>Colloquial time</b> uses 12 hours:</p><table><tr><th>Time</th><th>Colloquial</th></tr><tr><td>2:00</td><td>zwei Uhr</td></tr><tr><td>2:10</td><td>zehn nach zwei</td></tr><tr><td>2:15</td><td>Viertel nach zwei</td></tr><tr><td>2:30</td><td>halb drei</td></tr><tr><td>2:45</td><td>Viertel vor drei</td></tr><tr><td>2:50</td><td>zehn vor drei</td></tr></table><ul><li>Wie spät ist es? Es ist Viertel nach acht.</li><li>Der Kurs beginnt um 9 Uhr.</li><li>Ich habe am Dienstag einen Termin.</li><li>Die Praxis ist von 8 bis 12 Uhr geöffnet.</li></ul><p><b>Watch out:</b> <i>halb drei</i> means 2:30 (half <b>to</b> three), not 3:30.</p>",
    exercises: [
      { type: "fill", q: "Der Kurs beginnt ___ 9 Uhr.", answer: ["um"], explain: "Clock times use um." },
      { type: "fill", q: "Ich habe ___ Montag einen Termin.", answer: ["am"], explain: "Days use am." },
      { type: "mc", q: "Mein Geburtstag ist ___ Juli.", options: ["im", "am", "um"], answer: 0, explain: "Months use im." },
      { type: "mc", q: "2:30 (colloquial): Es ist ___.", options: ["halb drei", "halb zwei", "drei Uhr dreißig"], answer: 0, explain: "halb drei = half way to three = 2:30." },
      { type: "mc", q: "3:15: Es ist ___.", options: ["Viertel nach drei", "Viertel vor drei", "Viertel nach vier"], answer: 0, explain: "A quarter past three." },
      { type: "fill", q: "Die Praxis ist ___ 8 bis 12 Uhr geöffnet.", answer: ["von"], explain: "A time range: von ... bis." },
      { type: "mc", q: "6:45: Es ist ___.", options: ["Viertel vor sieben", "Viertel nach sechs", "Viertel vor sechs"], answer: 0, explain: "A quarter to seven." },
      { type: "fill", q: "___ Wochenende fahren wir an die Ostsee.", answer: ["Am"], explain: "am Wochenende." },
      { type: "mc", q: "___ Winter ist es in Berlin kalt.", options: ["Im", "Am", "Um"], answer: 0, explain: "Seasons use im." },
      { type: "mc", q: "17:30 (official): Es ist ___.", options: ["siebzehn Uhr dreißig", "halb siebzehn", "sieben Uhr dreißig"], answer: 0, explain: "Official time: hours, then Uhr, then minutes." }
    ]
  },
  {
    id: "ort",
    title: "Place: in, an, auf, wo vs wohin, nach Hause",
    why: "Saying where you live, where you are going and where things are is key for Sprechen and for understanding directions in Hören.",
    html: "<p><b>Wo?</b> asks about location (where you are). <b>Wohin?</b> asks about direction (where you are going). With in, an, auf: location takes the <b>dative</b>, direction takes the <b>accusative</b>.</p><ul><li><b>in</b> = inside: im Kino, in der Küche</li><li><b>an</b> = at, next to (an edge or water): am Fenster, am Bahnhof, am Meer</li><li><b>auf</b> = on top of, open places: auf dem Tisch, auf dem Markt</li></ul><table><tr><th>Wo? (location)</th><th>Wohin? (direction)</th></tr><tr><td>Ich bin im Park.</td><td>Ich gehe in den Park.</td></tr><tr><td>Ich bin im Kino.</td><td>Ich gehe ins Kino.</td></tr><tr><td>Ich bin auf dem Markt.</td><td>Ich gehe auf den Markt.</td></tr><tr><td>Ich bin zu Hause.</td><td>Ich gehe nach Hause.</td></tr><tr><td>Ich wohne in Berlin.</td><td>Ich fahre nach Berlin.</td></tr><tr><td>Ich bin in Spanien.</td><td>Ich fliege nach Spanien.</td></tr><tr><td>Ich bin in der Schweiz.</td><td>Ich fahre in die Schweiz.</td></tr><tr><td>Ich bin in den USA.</td><td>Ich fliege in die USA.</td></tr><tr><td>Ich bin beim Arzt.</td><td>Ich gehe zum Arzt.</td></tr></table><p>Cities and most countries take <b>nach</b> for direction. Countries with an article (die Schweiz, die Türkei, die USA) take <b>in die</b>.</p><p>Short forms: in dem = <b>im</b>, in das = <b>ins</b>, an dem = <b>am</b>.</p><p><b>Watch out:</b> <i>zu Hause</i> = at home, <i>nach Hause</i> = (going) home. <i>Ich gehe zu Hause</i> is wrong.</p>",
    exercises: [
      { type: "fill", q: "Ich bin heute Abend zu ___.", answer: ["Hause"], explain: "zu Hause = at home." },
      { type: "mc", q: "Nach der Arbeit gehe ich ___.", options: ["nach Hause", "zu Hause", "in Hause"], answer: 0, explain: "Going home: nach Hause." },
      { type: "fill", q: "Im Sommer fliegen wir ___ Spanien.", answer: ["nach"], explain: "Countries without an article: nach." },
      { type: "mc", q: "Wir fahren im Urlaub ___ Schweiz.", options: ["in die", "nach", "in der"], answer: 0, explain: "die Schweiz has an article, so direction is in die." },
      { type: "mc", q: "___ wohnst du? In Kreuzberg.", options: ["Wo", "Wohin", "Woher"], answer: 0, explain: "Location: wo." },
      { type: "mc", q: "Ich gehe heute ___ Kino.", options: ["ins", "im", "in"], answer: 0, explain: "Direction, das Kino: in das = ins." },
      { type: "fill", q: "Das Buch liegt ___ dem Tisch.", answer: ["auf"], hint: "on top of", explain: "On top of a surface: auf." },
      { type: "mc", q: "Meine Freundin wohnt ___ USA.", options: ["in den", "in die", "nach"], answer: 0, explain: "Location, die USA is plural: in den USA." },
      { type: "fill", q: "Ich warte ___ Bahnhof.", answer: ["am"], hint: "an + dem", explain: "an dem = am Bahnhof." },
      { type: "mc", q: "___ fährst du am Wochenende? Nach Leipzig.", options: ["Wohin", "Wo", "Wann"], answer: 0, explain: "Direction (nach Leipzig): wohin." }
    ]
  },
  {
    id: "bitten",
    title: "Polite requests: Ich hätte gern..., Können Sie bitte...?",
    why: "Sprechen Teil 3 is all about making a request from a picture card and responding to your partner's request.",
    html: "<p>In Sprechen Teil 3 you get a card with a picture (for example, a window or a cup of coffee) and make a polite request. Your partner answers, then asks you something.</p><table><tr><th>Phrase</th><th>Use</th><th>Example</th></tr><tr><td>Ich hätte gern + accusative</td><td>shop, café</td><td>Ich hätte gern ein Kilo Äpfel.</td></tr><tr><td>Ich möchte + accusative</td><td>shop, café, office</td><td>Ich möchte bitte einen Termin.</td></tr><tr><td>Können Sie bitte ... + infinitive?</td><td>polite</td><td>Können Sie mir bitte helfen?</td></tr><tr><td>Könnten Sie bitte ... + infinitive?</td><td>very polite</td><td>Könnten Sie bitte das Fenster aufmachen?</td></tr><tr><td>Kannst du bitte ... + infinitive?</td><td>informal</td><td>Kannst du mir bitte das Salz geben?</td></tr></table><p>How to answer:</p><table><tr><th>Yes</th><th>No</th></tr><tr><td>Ja, gern. / Ja, natürlich.</td><td>Tut mir leid, das geht nicht.</td></tr><tr><td>Ja, klar. (informal) / Kein Problem.</td><td>Leider nicht.</td></tr><tr><td>Hier, bitte. / Bitte schön.</td><td>Nein, leider habe ich keine Zeit.</td></tr></table><p>Then say thank you: <i>Danke schön!</i> The answer is <i>Bitte schön!</i> or <i>Gern geschehen!</i></p><p><b>Watch out:</b> <i>Ich will einen Kaffee</i> sounds rude. Use <i>Ich möchte</i> or <i>Ich hätte gern</i>. And with können/könnten, the infinitive goes to the end.</p>",
    exercises: [
      { type: "fill", q: "Ich ___ gern ein Stück Kuchen.", answer: ["hätte", "möchte"], explain: "Ich hätte gern (or Ich möchte gern) = I would like to have." },
      { type: "fill", q: "___ Sie mir bitte helfen?", answer: ["Können", "Könnten", "Würden"], explain: "Polite request: Können, Könnten or Würden Sie ...?" },
      { type: "mc", q: "Which is the most polite way to order?", options: ["Ich hätte gern einen Kaffee.", "Ich will einen Kaffee.", "Gib mir einen Kaffee."], answer: 0, explain: "Ich hätte gern is polite; ich will sounds rude." },
      { type: "mc", q: "Könnten Sie bitte das Fenster ___?", options: ["zumachen", "zu machen", "machen zu"], answer: 0, explain: "After a modal, the separable verb stays together at the end." },
      { type: "mc", q: "Können Sie bitte langsamer sprechen? Best answer:", options: ["Ja, natürlich.", "Ja, ich hätte gern.", "Danke, gleichfalls."], answer: 0, explain: "Ja, natürlich = Yes, of course." },
      { type: "fill", q: "Ich ___ bitte einen Termin beim Zahnarzt.", answer: ["möchte"], hint: "möchten", explain: "ich möchte, with no ending." },
      { type: "mc", q: "___ du mir bitte deinen Stift geben?", options: ["Kannst", "Können", "Könnt"], answer: 0, explain: "Informal du: Kannst du ...?" },
      { type: "mc", q: "Kannst du morgen für mich einkaufen? You cannot. You say:", options: ["Tut mir leid, das geht nicht.", "Ja, klar.", "Bitte schön."], answer: 0, explain: "Polite refusal: Tut mir leid, das geht nicht." },
      { type: "fill", q: "Ich hätte gern ___ Kilo Tomaten.", answer: ["ein"], hint: "indefinite article", explain: "das Kilo, neuter accusative: ein Kilo." },
      { type: "mc", q: "The waiter says: Hier ist Ihr Kaffee. You say:", options: ["Danke schön!", "Bitte schön!", "Gern geschehen!"], answer: 0, explain: "You received something, so you say thank you." }
    ]
  }
];
