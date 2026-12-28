// Original held-out exam. Only timed mode draws these questions.
window.A1_PAPER = {
  hoeren1: [
    ["Was nimmt Ben mit?", ["Ben, nimmst du den Schirm mit? Es regnet.", "Nein, ich habe meine Jacke. Aber wo ist meine Tasche?", "Im Flur. Und dein Buch?", "Das bleibt hier. Ich brauche nur die Tasche."], ["📕 Buch","👜 Tasche","☂️ Schirm"],1],
    ["Wann öffnet das Bad?",["Kann ich morgen schon um sieben schwimmen?", "Nur im Sommer. Jetzt öffnen wir eine Stunde später.", "Und ab neun ist der Kurs?", "Ja, genau."],["7 Uhr","9 Uhr","8 Uhr"],2],
    ["Wie fährt Ali zum See?",["Ali, fährt der Bus heute zum See?","Nein, nur bis zum Bahnhof. Ich nehme das Rad.","Willst du mit uns im Auto fahren?","Danke, aber ich möchte ein bisschen Sport machen."],["🚲 Fahrrad","🚗 Auto","🚌 Bus"],0],
    ["Wie viel bezahlt der Gast?",["Der Salat kostet sechs Euro und das Wasser zwei Euro. Zusammen acht.","Hier sind zehn Euro. Geben Sie mir bitte einen Euro zurück.","Vielen Dank!"],["8 Euro","9 Euro","10 Euro"],1],
    ["Wo treffen sie sich?",["Warten wir vor der Schule?","Da ist es so laut. Lieber im Park, neben dem Café.","Im Café?","Nein, draußen bei den Bäumen."],["🏫 Schule","☕ Café","🌳 Park"],2],
    ["Was fehlt noch?",["Für den Kuchen brauchen wir Eier, Milch und Butter.","Milch habe ich noch. Butter ist auch im Kühlschrank.","Gut, dann hole ich den Rest vom Markt."],["🥚 Eier","🥛 Milch","🧈 Butter"],0]
  ].map(([intro,lines,options,answer],i)=>({id:"r-h1-"+i,intro,options,answer,script:lines.map((text,j)=>({s:j%2?"m":"f",text}))})),
  hoeren2: [
    ["Im Kaufhaus","Heute bekommen Sie beim Kauf von zwei Hemden noch ein drittes Hemd gratis. Nur bis achtzehn Uhr in der Herrenabteilung.","Für drei Hemden bezahlen Sie heute nur zwei.",true],
    ["Im Zug","Liebe Fahrgäste, der nächste Halt ist Potsdam. Der Ausgang ist heute links. Bitte lassen Sie die Türen auf der rechten Seite frei.","In Potsdam steigen Sie rechts aus.",false],
    ["Im Museum","Die nächste Führung auf Englisch beginnt in zehn Minuten im Hof. Die deutsche Führung fällt heute leider aus.","Heute gibt es keine Führung auf Deutsch.",true],
    ["Am Flughafen","Die Reisenden nach Basel gehen bitte zu Ausgang neun. Das Flugzeug nach Bern steht jetzt an Ausgang vier, nicht mehr an Ausgang sieben.","Die Reisenden nach Basel sollen zu Ausgang vier gehen.",false]
  ].map(([place,script,statement,answer],i)=>({id:"r-h2-"+i,place,script,statement,answer})),
  hoeren3: [
    ["Was soll Eva machen?","Hallo Eva, hier ist Lars. Ich hole heute die Kinder ab. Kannst du bitte nach der Arbeit noch Brot kaufen? Für das Abendessen koche ich eine Suppe. Bis später!",["Kochen","Die Kinder abholen","Einkaufen"],2],
    ["Wann ist das Fahrrad fertig?","Guten Tag, hier ist die Werkstatt. Ihr Fahrrad wird heute leider nicht fertig. Sie können es morgen ab vierzehn Uhr abholen. Wir schließen um siebzehn Uhr.",["Morgen ab 14 Uhr","Heute um 14 Uhr","Morgen ab 17 Uhr"],0],
    ["Welche Nummer soll Frau König wählen?","Hallo Frau König, hier ist Paul Klein. Mein Handy ist kaputt. Bitte rufen Sie mich im Büro an. Die Nummer ist drei acht null, fünf zwei eins. Ich wiederhole, drei acht null, fünf zwei eins.",["380 512","380 521","308 521"],1],
    ["Was hat Mira verloren?","Hi Lin, hier ist Mira. Liegt mein Schal noch bei dir? Meine Mütze und die Handschuhe habe ich in der Tasche gefunden. Sieh bitte mal unter dem Tisch nach. Danke!",["Ihre Mütze","Ihre Handschuhe","Ihren Schal"],2],
    ["Warum ruft der Lehrer an?","Guten Morgen, Herr Weiß hier. Der Raum für die Prüfung ist zu klein. Wir treffen uns deshalb in Raum drei statt in Raum zwei. Tag und Uhrzeit bleiben gleich. Bis Montag!",["Der Raum ist neu.","Die Uhrzeit ist neu.","Der Tag ist neu."],0]
  ].map(([intro,script,options,answer],i)=>({id:"r-h3-"+i,s:i%2?"m":"f",intro,script,options,answer})),
  lesen1:[
    {id:"r-l1-a",kind:"E-Mail",text:"Liebe Nora,\nmein Zug kommt am Freitag erst um 20 Uhr in Berlin an. Hol mich bitte nicht ab. Ich nehme ein Taxi zu dir. Wir können am Samstag früh zusammen auf den Markt gehen. Abends bin ich bei meinem Bruder.\nBis bald\nIda",
      statements:[{s:"Nora soll am Bahnhof warten.",answer:false},{s:"Ida möchte am Samstagmorgen einkaufen.",answer:true},{s:"Ida ist am Samstagabend bei ihrem Bruder.",answer:true}]},
    {id:"r-l1-b",kind:"Notiz",text:"Herr Lang, die neuen Stühle für Ihr Büro sind da. Sie stehen noch im Keller. Herr Koch bringt sie nach der Mittagspause nach oben. Bitte lassen Sie die Tür offen. Danke! Frau Roth",
      statements:[{s:"Die Stühle stehen schon im Büro.",answer:false},{s:"Herr Lang soll die Tür abschließen.",answer:false}]}
  ],
  lesen2:[
    ["Sie brauchen für einen Tag ein Auto.","Autohaus","Neue und gebrauchte Autos zu verkaufen. Wir kaufen auch Ihr altes Auto.","Mobil","Kleine Autos für die Stadt. Miete ab 30 Euro pro Tag.","b"],
    ["Sie möchten Ihre Katze im Urlaub nicht allein lassen.","Tierpension","Wir betreuen Hunde und Katzen, auch in den Ferien.","Reisen mit Hund","Hier finden Sie Hotels, in denen Ihr Hund willkommen ist.","a"],
    ["Sie suchen eine Arbeit am Vormittag.","Café Sonne","Hilfe beim Frühstück gesucht. Täglich von 7 bis 11 Uhr.","Kino West","Kartenverkauf ab 16 Uhr. Vorstellungsgespräche morgens möglich.","a"],
    ["Sie möchten mit Ihrem Kind draußen schwimmen.","Schwimmschule","Kurse für Kinder und Eltern im Hallenbad.","Strandbad","Baden im See, Spielplatz und große Wiese. Kinder unter sechs frei.","b"],
    ["Sie möchten einen Schrank transportieren lassen.","Möbelmarkt","Günstige Schränke zum Abholen. Keine Lieferung.","Umzugshilfe","Wir bringen auch einzelne Möbel in Ihre neue Wohnung.","b"]
  ].map(([situation,title,text,other,body,answer],i)=>({id:"r-l2-"+i,situation,a:{title,text},b:{title:other,text:body},answer})),
  lesen3:[
    ["Im Hotel","Frühstück bis 10 Uhr, sonntags bis 11 Uhr.","Am Sonntag kann man um halb elf frühstücken.",true],
    ["An der Kasse","Heute nur Barzahlung möglich.","Sie können mit Karte zahlen.",false],
    ["Im Haus","Aufzug kaputt. Bitte benutzen Sie die Treppe.","Sie müssen zu Fuß nach oben gehen.",true],
    ["Am Bahnhof","Fahrräder bitte hinter dem Gebäude abstellen. Eingang frei halten!","Vor der Tür darf man Fahrräder parken.",false],
    ["Beim Bäcker","Ab 17 Uhr alle Brote zum halben Preis. Brötchen kosten wie immer.","Ab 17 Uhr sind auch die Brötchen billiger.",false]
  ].map(([where,sign,statement,answer],i)=>({id:"r-l3-"+i,where,sign,statement,answer})),
  schreiben1:[{id:"r-s1",title:"Ausflug mit dem Schiff",situation:"Ihre Freundin Mia Sommer wohnt in Bonn, Postleitzahl 53111. Am 12. Juni möchte sie mit ihren zwei Kindern eine Fahrt auf dem Rhein machen. Sie hat nur vormittags Zeit und bezahlt bar.",fields:[
    {label:"Name",given:"Mia Sommer"},{label:"Wohnort",answer:["Bonn"]},{label:"Postleitzahl",answer:["53111"]},{label:"Anzahl der Personen",answer:["3","drei"]},{label:"Abfahrt",choices:["10 Uhr","16 Uhr"],answer:["10 Uhr"]},{label:"Zahlung",choices:["bar","Karte"],answer:["bar"]}]}],
  schreiben2:[{id:"r-s2",formal:false,task:"Sie haben Ihre Tasche bei Ihrem Freund Robin vergessen. Schreiben Sie ihm.",points:["Wie sieht die Tasche aus?","Was ist in der Tasche?","Wann möchten Sie die Tasche abholen?"],sample:"Lieber Robin,\nmeine Tasche ist noch bei dir. Sie ist klein und grün. Mein Buch und mein Schlüssel sind darin. Kann ich sie heute um sechs abholen?\nViele Grüße\nKim"}],
  sprechen2:[
    {thema:"Sprachkurs",cards:[{word:"Beginn",q:"Wann beginnt Ihr Kurs?",a:"Um neun Uhr."},{word:"Lehrer",q:"Wie heißt Ihr Lehrer?",a:"Er heißt Herr Braun."},{word:"Pause",q:"Was machen Sie in der Pause?",a:"Ich trinke Tee."}]},
    {thema:"Unterwegs",cards:[{word:"Bus",q:"Wie oft fahren Sie mit dem Bus?",a:"Jeden Tag."},{word:"Fahrkarte",q:"Wo kaufen Sie Ihre Fahrkarte?",a:"Am Automaten."},{word:"Bahnhof",q:"Wo ist der Bahnhof?",a:"Neben der Post."}]}
  ],
  sprechen3:[
    ["✉️","Brief","Können Sie den Brief zur Post bringen?","Ja, ich gehe gleich zur Post."],
    ["🎵","Musik","Machen Sie bitte die Musik leiser.","Ja, sofort."],
    ["🧥","Jacke","Geben Sie mir bitte meine Jacke.","Welche ist Ihre?"],
    ["🍽️","Teller","Kann ich bitte einen Teller haben?","Ja, hier, bitte."]
  ].map(([icon,label,request,response],i)=>({id:"r-p-"+i,icon,label,request,response}))
};
