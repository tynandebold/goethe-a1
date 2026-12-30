// Five fixed papers. Listening choices are keyed by placing the solution first
// in the authoring file, then distributing positions at build time.
const parse = text => text.trim().split("\n").map(line=>line.split("|"));
const conversations = parse(`
Wann landet das Flugzeug?|Ist Papa um halb vier schon da?;Nein, erst um vier. Dann muss er noch auf die Koffer warten.;Wann ist er zu Hause?;Gegen fünf.|16:00|15:30|17:00
Was kauft Mira?|Mira, brauchst du noch Butter?;Nein, aber Mehl für den Kuchen. Eier bringt Jan.;Gut, ich hole die Butter.|Mehl|Butter|Eier
Wo schläft der Hund?|Liegt der Hund im Garten?;Da ist es zu nass. Er schläft in der Garage.;Nicht mehr in der Küche?;Seit gestern nicht mehr.|In der Garage|Im Garten|In der Küche
Welcher Bus fährt zum Stadion?|Die acht fährt zum Zoo, oder?;Ja. Zum Stadion brauchen Sie die achtzehn.;Die achtzig?;Nein, achtzehn.|18|8|80
Warum bleibt die Frau zu Hause?|Ich kann nicht mit ins Kino.;Bist du krank?;Nein, aber meine Tochter hat Fieber. Ich muss bei ihr bleiben.|Ihr Kind ist krank|Sie ist krank|Sie muss arbeiten
Wie bezahlt der Mann?|Zusammen zwölf Euro. Möchten Sie mit Karte zahlen?;Ich habe nur einen Zwanziger. Können Sie wechseln?;Ja, natürlich.|Bar|Mit Karte|Per Überweisung
Wo arbeiten die beiden heute?|Gehen wir ins Büro?;Heute ist dort kein Internet. Wir arbeiten bei mir zu Hause.;Und das Café?;Zu laut.|In einer Wohnung|Im Büro|Im Café
Was sucht der Mann?|Haben Sie hier eine schwarze Tasche gesehen?;Nur einen blauen Rucksack und eine rote Tasche.;Schade, meine ist schwarz.|Eine schwarze Tasche|Einen blauen Rucksack|Eine rote Tasche
Wie lange dauert der Film?|Fängt der Film um acht an?;Ja, und um halb zehn ist er zu Ende.;Dann schaffen wir den Bus um zehn.|90 Minuten|60 Minuten|120 Minuten
Wer macht die Tür auf?|Petra, kannst du bitte die Tür öffnen?;Ich habe nasse Hände. Frag mal Ralf.;Der telefoniert noch. Dann mache ich es selbst.;Danke, Leo.|Leo|Petra|Ralf
Was trinkt Pia jetzt?|Pia, hier ist dein Kaffee.;Danke, aber ich möchte jetzt nur Wasser. Tee hatte ich schon.;Mit Eis?;Ja, bitte.|Wasser|Kaffee|Tee
Wie oft fährt der Zug am Sonntag?|Unter der Woche fährt jede Stunde ein Zug.;Und sonntags?;Nur morgens um sieben und abends um sieben.;Dann nehme ich den am Abend.|Zweimal|Einmal|Jede Stunde
Wo ist die Apotheke?|Ist die Apotheke neben dem Kino?;Nein, gegenüber von der Post. Am Kino ist eine Bank.;Danke, jetzt weiß ich es.|Gegenüber von der Post|Neben dem Kino|In der Bank
Was fehlt beim Frühstück?|Ist alles da?;Brötchen, Marmelade und Milch haben wir. Aber die Eier sind alle.;Dann kaufe ich noch welche.|Eier|Milch|Brötchen
Welche Wohnung nimmt der Mann?|Die Wohnung im dritten Stock ist sehr hell.;Aber zu teuer. Ich nehme die im ersten.;Im zweiten ist auch noch eine frei.;Nein, ich bleibe beim ersten.|Im ersten Stock|Im zweiten Stock|Im dritten Stock
Wann hat der Mann Pause?|Essen wir um zwölf?;Ich muss bis halb eins arbeiten. Dann habe ich Pause.;Um eins bin ich schon wieder im Kurs.|12:30|12:00|13:00
Wie kommt die Frau zum Markt?|Soll ich dich mit dem Wagen mitnehmen?;Nein, der Weg ist kurz. Ich laufe.;Und dein Fahrrad?;Das ist noch bei Max.|Zu Fuß|Mit dem Auto|Mit dem Fahrrad
Was kostet die kleine Lampe?|Kostet diese kleine Lampe auch fünfzig Euro?;Nein, nur die große. Die kleine kostet normalerweise vierzig, heute aber nur fünfundzwanzig.;Die nehme ich.|25 Euro|40 Euro|50 Euro
Welche Sprache spricht das Kind mit seinem Vater?|Zu Hause sprechen wir Deutsch und Türkisch.;Und was spricht Ihr Sohn mit Ihnen?;Mit mir Deutsch, mit seiner Mutter Türkisch. Englisch lernt er in der Schule.|Deutsch|Türkisch|Englisch
Wohin geht die Frau zuerst?|Ich muss zur Post und zur Bank.;Die Post macht erst um neun auf.;Dann hole ich zuerst Geld von der Bank. Danach gehe ich zur Post und dann zum Bäcker.|Zur Bank|Zur Post|Zum Bäcker
Wie viele Stühle brauchen sie noch?|Wir sind zehn Leute und hier stehen nur sechs Stühle.;Zwei stehen noch im Bad.;Gut, dann fehlen nur noch zwei.|Zwei|Vier|Sechs
Welches Tier möchten die Kinder?|Die Kinder wollen einen Hund.;Keine Katze mehr?;Nein, und für ein Pferd haben wir keinen Platz.|Einen Hund|Eine Katze|Ein Pferd
Wann endet der Kurs?|Der Kurs läuft doch bis Mai?;Nein, Ende April ist die letzte Stunde. Im Juni beginnt der nächste.;Gut, dann kann ich im Mai verreisen.|Im April|Im Mai|Im Juni
Wem gehört der Schirm?|Ist das dein Schirm, Carla?;Nein, Jonas, meiner ist kleiner. Das ist der von Ute.;Dann bringe ich ihn ihr morgen.|Ute|Carla|Jonas
Was möchte die Frau ändern?|Die Hose passt gut. Aber die Ärmel der Jacke sind zu lang.;Soll ich sie kürzer machen?;Ja, bitte. Am Rock ist alles in Ordnung.|Die Jacke|Die Hose|Den Rock
Wie ist das Wetter in den Bergen?|In der Stadt regnet es. Bei euch auch?;Nein, hier oben in den Bergen schneit es. Morgen soll die Sonne scheinen.|Schnee|Regen|Sonne
Wann soll der Mann die Blumen holen?|Geht es schon um zehn?;Nein, der Laden öffnet erst um elf. Ihre Blumen sind um Viertel nach elf fertig.;Gut, dann komme ich genau dann.|11:15|11:00|10:00
Wo ist der Eingang zur Praxis?|Hier vorne ist alles geschlossen.;Sie müssen hinter das Haus gehen. Die Tür rechts neben der Garage ist offen.;Also nicht durch den Garten?;Nein.|Hinter dem Haus|Vorne an der Straße|Im Garten
Wie viele Tage hat Mia frei?|Mia, hast du die ganze Woche frei?;Nein, nur von Montag bis Mittwoch. Donnerstag und Freitag arbeite ich wieder.|Drei|Zwei|Fünf
Welche Karte braucht der Gast?|Ich bleibe heute in der Stadt. Brauche ich eine Wochenkarte?;Eine Tageskarte ist besser. Damit können Sie den ganzen Tag fahren.;Dann bitte die. Eine Einzelfahrt reicht mir nicht.|Eine Tageskarte|Eine Wochenkarte|Eine Einzelfahrkarte
`);
const notices=parse(`
Im Theater|Liebe Gäste, die Pause dauert zwanzig Minuten. Getränke bekommen Sie unten im Café. Bitte nehmen Sie die Gläser nicht mit in den Saal.|Getränke sind im Saal erlaubt.|0
In der Schule|Alle Kinder der Klasse vier gehen bitte zum Bus. Die Eltern warten auf dem Schulhof. Wir kommen um vier zurück.|Die Eltern sollen draußen warten.|1
Am Bahnsteig|Der Zug nach Hamburg fährt heute ohne Restaurant. Getränke können Sie im ersten Wagen kaufen.|Man kann im Zug etwas zu trinken kaufen.|1
In der Arztpraxis|Unsere Praxis bleibt am Mittwoch wegen Urlaub geschlossen. In dringenden Fällen rufen Sie bitte Dr. Kurz an.|Am Mittwoch hat die Praxis normal geöffnet.|0
Im Möbelhaus|Kleine Möbel können Sie sofort mitnehmen. Große Schränke liefern wir am Donnerstag kostenlos zu Ihnen nach Hause.|Für den Transport großer Schränke muss man bezahlen.|0
Am Strand|Wegen des starken Windes ist Baden heute verboten. Bleiben Sie bitte auch mit Ihren Kindern am Strand.|Heute darf niemand ins Wasser gehen.|1
Am Flughafen|Der letzte Bus zum Stadtzentrum ist schon weg. Vor der Tür stehen noch Taxis für Sie bereit.|Ein Bus ins Zentrum fährt gleich ab.|0
Im Konzert|Bitte schalten Sie jetzt Ihre Handys aus. Nach dem Konzert dürfen Sie die Musiker fotografieren, während der Musik aber nicht.|Nach dem Konzert darf man Fotos machen.|1
Im Einkaufszentrum|Der kleine Emil sucht seine Mutter. Sie finden ihn an der Information im Erdgeschoss neben dem Blumenladen.|Emil wartet an der Information.|1
Im Bus|Die Haltestelle Kirche fällt heute aus. Für die Kirche steigen Sie bitte am Rathaus aus und gehen fünf Minuten zu Fuß.|Der Bus hält heute an der Kirche.|0
Im Sportzentrum|Die Sauna ist ab heute wieder offen. Das kleine Schwimmbecken können Sie erst morgen benutzen.|Das kleine Becken ist heute schon geöffnet.|0
Im Restaurant|Heute bekommen Sie zu jeder Pizza einen kleinen Salat gratis. Getränke bezahlen Sie bitte wie immer extra.|Zum Essen einer Pizza gibt es einen kostenlosen Salat.|1
Im Hotel|Liebe Gäste, bitte verlassen Sie die Zimmer bis elf Uhr. Ihr Gepäck kann bis zum Abend bei uns bleiben.|Man kann die Koffer nach elf noch im Hotel lassen.|1
In der Universität|Die Prüfung in Raum zwölf beginnt zehn Minuten später. Bitte bleiben Sie vor der Tür, bis wir Sie aufrufen.|Die Teilnehmer sollen sofort in den Raum gehen.|0
Im Kaufhaus|Nur noch heute bekommen Sie zwei Paar Socken zum Preis von einem. Sie finden uns in der Kinderabteilung oben.|Das Angebot gilt auch morgen.|0
Am Hafen|Die Fahrt zur Insel dauert wegen des Wetters heute zwei Stunden. Normalerweise brauchen wir nur eine Stunde.|Die Fahrt dauert heute länger.|1
An der Kasse|Kasse drei schließt jetzt. Kunden mit einem vollen Wagen gehen bitte zu Kasse fünf. Kasse zwei ist nur für kleine Einkäufe.|Mit vielen Sachen soll man an Kasse zwei gehen.|0
In der Straßenbahn|Bitte zeigen Sie jetzt Ihre Fahrkarten. Wer eine Monatskarte hat, zeigt uns bitte auch den Ausweis.|Bei einer Monatskarte braucht man zusätzlich einen Ausweis.|1
Auf dem Fest|Das Kinderprogramm beginnt in fünf Minuten im großen Zelt. Die Eltern können dort gern mitmachen.|Nur Kinder dürfen ins Zelt.|0
Am Zoo|Der Zoo schließt heute schon um fünf. Letzter Einlass ist um vier. Wir wünschen Ihnen einen schönen Nachmittag.|Nach vier Uhr kommt man nicht mehr hinein.|1
`);
const calls=parse(`
Was braucht Tim?|Hallo Tim, die Fotos sind fertig. Bring zum Abholen bitte den gelben Zettel mit. Den Ausweis brauchen wir diesmal nicht. Bezahlt hast du ja schon.|Einen Zettel|Einen Ausweis|Geld
Wann fährt der Bus ab?|Lina, wir treffen uns um sieben am Platz. Der Bus kommt um Viertel nach sieben und fährt zehn Minuten später los. Bitte sei pünktlich.|7:25|7:15|7:00
Warum ruft Jana an?|Hier ist Jana. Du hast mir gestern deine Nummer gegeben. Hast du Lust, morgen mit mir tanzen zu gehen? Die Karten habe ich schon.|Sie möchte jemanden einladen|Sie sucht eine Nummer|Sie verkauft Karten
Was soll Jan ausleihen?|Hallo Jan, ich brauche für den Umzug eine Leiter. Kannst du eine beim Nachbarn ausleihen? Kartons und Werkzeug haben wir schon.|Eine Leiter|Kartons|Werkzeug
Wo ist Nora?|Hallo Mama, der Zug hatte keine Verspätung. Ich bin schon im Hotel. Später gehe ich noch in die Stadt und kaufe etwas für dich.|Im Hotel|Im Zug|Im Geschäft
Was hat sich geändert?|Hier ist die Tanzschule. Ihr Kurs findet weiter dienstags um sieben statt. Ab sofort treffen wir uns aber in der Sporthalle am Markt.|Der Ort|Der Tag|Die Uhrzeit
Wie viel kostet die Reparatur?|Guten Tag, Ihr Radio ist fertig. Wir brauchen nur achtzehn Euro für die Arbeit. Das neue Teil für zwölf Euro war doch nicht nötig.|18 Euro|12 Euro|30 Euro
Wen soll Lara anrufen?|Hallo Lara, bitte ruf deine Oma an. Sie braucht Hilfe am Computer. Dein Bruder ist noch in der Schule und Papa arbeitet.|Ihre Oma|Ihren Bruder|Ihren Vater
Was soll der Gast tun?|Hier ist das Hotel Grün. Bitte schicken Sie uns Ihre neue Adresse per E-Mail. Sie müssen nicht anrufen oder persönlich vorbeikommen.|Eine E-Mail schreiben|Anrufen|Ins Hotel kommen
Wann ist Ben wieder da?|Hi, hier ist Ben. Ich bin bis Freitag auf Reisen. Samstag früh komme ich zurück. Am Sonntag möchte ich euch besuchen.|Samstag|Freitag|Sonntag
Welchen Termin hat Herr Braun?|Praxis Sommer hier. Sie wollten lieber morgens kommen. Wir haben Ihren Termin von fünfzehn Uhr auf halb zehn gelegt. Um acht ist leider nichts mehr frei.|9:30|15:00|8:00
Was möchte Ines verkaufen?|Hallo, hier ist Ines. Mein Tisch ist schon weg und die Stühle behalte ich. Möchtest du vielleicht mein Sofa kaufen? Es ist fast neu.|Ein Sofa|Einen Tisch|Stühle
Wo bleibt die Gruppe über Nacht?|Hallo Jens, es ist zu kalt für ein Zelt. Die Jugendherberge ist voll, deshalb habe ich zwei Zimmer im Hotel reserviert.|Im Hotel|Im Zelt|In der Jugendherberge
Was macht die Lehrerin morgen?|Guten Abend, hier ist Frau Kunze. Morgen gehe ich mit der Klasse in den Zoo. Wir schreiben keinen Test und haben auch keinen Sport.|Einen Ausflug|Einen Test|Sport
Welche Farbe soll das Hemd haben?|Hallo Tina, kannst du mir das weiße Hemd mitbringen? Das blaue ist zu klein und das rote ist noch in der Wäsche.|Weiß|Blau|Rot
Was soll man für den Ausflug mitnehmen?|Hier ist Max. Essen und Getränke sind im Preis. Denkt bitte an warme Kleidung. Auf dem Schiff ist es oft kalt.|Warme Kleidung|Brot|Wasser
Wo gibt es die Eintrittskarten?|Hallo Papa, online gibt es keine Karten mehr. Ich habe noch zwei am Eingang für uns bestellt. Bitte hol sie dort ab, bevor du ins Café gehst.|Am Eingang|Im Internet|Im Café
Wie viele Zimmer hat die Wohnung?|Hallo, hier spricht Frau Berger. Die Wohnung hat drei Zimmer, dazu Küche und Bad. Sie liegt im zweiten Stock. Wir haben noch vier andere Angebote.|Drei|Zwei|Vier
Was möchte Tom feiern?|Hi, hier ist Tom. Seit gestern habe ich eine neue Arbeit und möchte das feiern. Mein Geburtstag ist erst nächsten Monat. Die Prüfung war ja schon im Mai.|Eine neue Stelle|Seinen Geburtstag|Eine Prüfung
Wann übt der Chor?|Guten Tag, morgen ist kein Unterricht. Der Chor trifft sich aber um zehn vor sechs. Um sieben ist Schluss. Das Konzert beginnt am Sonntag um vier.|17:50|19:00|16:00
Wie fährt Nina weiter?|Hallo, hier ist Nina. Der Bus ist weg und ein Taxi ist zu teuer. Zum Glück nimmt mich ein Kollege im Auto mit. Bis gleich!|Mit einem Kollegen|Mit dem Bus|Mit dem Taxi
Wo ist das Handy?|Hallo Vera, dein Handy liegt bei mir auf dem Küchentisch. Ich bringe es dir morgen ins Büro. Oder soll ich es heute zur Schule bringen?|In der Küche|Im Büro|In der Schule
Was soll Felix besorgen?|Hallo Felix, wir haben Kaffee und Kuchen für morgen. Aber wir haben keine Milch mehr. Kaufst du bitte noch zwei Flaschen? Danke!|Milch|Kaffee|Kuchen
Wann beginnt der Verkauf?|Hier ist der Kartenservice. Unsere Mitarbeiter sind ab neun im Büro. Karten für das Spiel können Sie ab elf bestellen. Um vierzehn Uhr schließen wir.|11 Uhr|9 Uhr|14 Uhr
Warum kommt Kira später?|Hi, hier ist Kira. Ich bin schon im Bus, aber wir stehen im Stau. Der Regen ist vorbei. Bitte bestellt schon mal das Essen.|Viel Verkehr|Schlechtes Wetter|Kein Bus
`);
const mail=parse(`
Liebe Ruth, am Freitag feiere ich im Garten. Wenn es regnet, gehen wir ins Haus. Bitte bring deinen Bruder mit. Ich mache Pizza, Getränke kauft Otto. Bis dann, Lilli|Die Feier fällt bei Regen aus.|Ruths Bruder ist eingeladen.|Otto kümmert sich um die Getränke.|011
Herr Weiss, Ihre Hose ist fertig. Sie können sie bis Freitag für acht Euro abholen. Samstags ist unsere Schneiderei zu. Bitte zahlen Sie bar.|Herr Weiss kann am Samstag kommen.|Die Schneiderei möchte Bargeld.|01
Hallo Jule, ich arbeite diese Woche nur nachmittags. Können wir am Donnerstag um zehn zusammen frühstücken? Das Café am See ist geschlossen. Komm doch zu mir! Ich hole Brötchen. Leo|Leo hat morgens Zeit.|Jule soll ins Café kommen.|Leo besorgt Brötchen.|101
Liebe Nachbarn, morgen kommt der Maler ins Treppenhaus. Bitte stellen Sie alle Fahrräder für zwei Tage in den Garten. Die Haustür bleibt offen.|Der Maler arbeitet im Garten.|Die Fahrräder sollen draußen stehen.|01
Liebe Oma, unsere Schule ist jetzt gleich neben dem Bahnhof. Früher musste ich zweimal umsteigen, jetzt nehme ich nur den Zug. Donnerstags habe ich schon um zwölf frei. Dann komme ich zu dir! Lars|Lars wechselt jetzt zweimal den Zug.|Die Schule ist am Bahnhof.|Lars besucht Oma am Mittwoch.|010
Guten Morgen, die Lieferung mit den Büchern ist da. Bitte stellen Sie die Kisten ins Büro. Ich öffne sie nach dem Essen selbst. Frau Hess|Die Bücher sind angekommen.|Die Kisten sollen sofort geöffnet werden.|10
Liebe Bea, am Sonntag möchte ich mit dir auf den Flohmarkt. Ich suche eine Lampe für mein neues Zimmer. Lass das Auto zu Hause. Mit der Straßenbahn kommen wir besser hin. Deine Uli|Uli will eine Lampe kaufen.|Bea soll mit dem Auto kommen.|Uli möchte die Straßenbahn nehmen.|101
Liebe Eltern, die Kinder essen morgen im Park. Sie brauchen kein Geld. Bitte geben Sie jedem Kind ein Brot und eine Flasche Wasser mit.|Die Kinder sollen Essen mitbringen.|Die Kinder kaufen Wasser im Park.|10
Hallo Ella, ich bin leider noch krank. Meine Schwester bringt dir heute deine Kamera zurück. Die Fotos schicke ich dir nächste Woche per Mail. Bitte ruf mich erst am Abend an. Max|Max kommt selbst zu Ella.|Ella bekommt die Fotos heute.|Max möchte abends telefonieren.|001
Sehr geehrter Herr König, Ihr Zimmer ist am Montag ab 15 Uhr frei. Den Schlüssel bekommen Sie im Restaurant nebenan. Wir wünschen eine gute Reise.|Herr König kann am Montagmorgen ins Zimmer.|Der Schlüssel liegt im Restaurant.|01
`);
const ads=parse(`
Sie möchten am Sonntag frisches Brot kaufen.|Backstube|Sonntags ab 7 Uhr ofenfrische Brote.|Brotzeit|Brot und Brötchen von Montag bis Samstag.
Sie möchten Ihren Computer reparieren lassen.|PC-Hilfe|Wir prüfen und reparieren Ihren Laptop oder PC.|Technikmarkt|Neue Computer im Angebot. Kein Service für alte Geräte.
Sie möchten mit einem Hund verreisen.|Pension See|Hunde willkommen, fünf Euro pro Nacht.|Haus Blau|Ruhige Zimmer. Haustiere leider verboten.
Sie suchen einen Tanzkurs für Ihr Kind.|Tanzstudio|Tanzen für Schüler ab sechs Jahren.|Abendtanz|Paare ab 18 lernen Tango.
Sie brauchen heute noch ein Geschenk mit Lieferung.|Blumenfee|Blumen bestellen, wir liefern noch am selben Tag.|Rose|Geschenke online kaufen. Versand in drei Tagen.
Sie möchten ein Klavier für ein Jahr mieten.|Musikhaus|Instrumente zur Miete, auch Klaviere. Ab sechs Monaten.|Klang|Klaviere und Gitarren nur zum Verkauf.
Sie möchten im Winter draußen Sport machen.|Schneeclub|Skikurse im Freien für die ganze Familie.|Halle Süd|Drinnen Tennis spielen, auch im Winter.
Sie brauchen Hilfe beim Deutschlernen am Abend.|Lernpunkt|Nach der Arbeit Deutsch ab 19 Uhr.|Frühkurs|Deutsch für Anfänger, 8 bis 10 Uhr.
Sie suchen eine Wohnung mit Garten.|Haus am See|Zwei Zimmer mit eigenem kleinen Garten.|Gartenblick|Balkon mit Blick auf den Park, kein Garten.
Sie möchten im Urlaub Italienisch sprechen lernen.|Lingua|Sprachreise nach Rom mit täglichem Italienischkurs.|Italia|Reise nach Rom mit deutschem Reiseleiter, ohne Unterricht.
Sie suchen ein gebrauchtes Fahrrad.|Radmarkt|Jeden Freitag Verkauf von Rädern aus zweiter Hand.|Radsport|Nur neue Fahrräder, Reparatur auf Anfrage.
Sie möchten ohne Fleisch zu Mittag essen.|Grüner Tisch|Vegetarische Mittagsgerichte jeden Tag.|Grill|Mittags nur Hähnchen mit Reis.
Sie suchen einen Babysitter für Samstagabend.|Zeit für Kinder|Studentin betreut Kinder am Wochenende auch abends.|Kleine Welt|Kinderbetreuung werktags bis 16 Uhr, Wochenende geschlossen.
Sie wollen einen Brief schnell nach Japan schicken.|Express|Briefe weltweit in wenigen Tagen.|Stadtpost|Schneller Briefdienst nur innerhalb von Berlin.
Sie möchten einen Film im Freien sehen.|Kino am Fluss|Filme unter freiem Himmel ab 21 Uhr.|Filmhaus|Drei große Säle, alle mit Klimaanlage.
Sie möchten am Flughafen ein Auto abholen.|Airport Mobil|Mietwagen direkt am Terminal.|City Car|Unsere einzige Station liegt am Hauptbahnhof.
Sie möchten im Urlaub selbst kochen.|Ferienhaus|Wohnung mit kompletter Küche und Terrasse.|Hotel Stern|Vollpension, keine Küche für Gäste.
Sie suchen einen Arzt, der am Samstag arbeitet.|Praxis Nord|Sprechstunde auch samstags vormittags.|Praxis West|Termine nur Montag bis Freitag.
Sie möchten Ihren alten Tisch verkaufen.|Möbelbörse|Wir kaufen gebrauchte Tische und Schränke.|Holzwelt|Wir bauen neue Tische nach Wunsch.
Sie möchten ein Foto für Ihren Ausweis machen lassen.|Studio Licht|Passbilder sofort zum Mitnehmen.|Familienfoto|Wir machen nur Hochzeitsfotos.
Sie suchen kostenloses WLAN für Ihr Handy.|Café Netz|Internet für alle Gäste gratis.|Computerbar|WLAN für zwei Euro pro Stunde.
Sie möchten in einer Gruppe wandern.|Wanderfreunde|Gemeinsam jeden Sonntag in die Berge.|Bergladen|Karten und Schuhe für Ihre Tour. Keine Gruppenangebote.
Sie brauchen eine neue Brille.|Optik Schulz|Sehtest und Brillen in vielen Farben.|Augenpraxis|Untersuchung und Beratung. Kein Verkauf.
Sie möchten abends schwimmen gehen.|Stadtbad|Täglich bis 22 Uhr geöffnet.|Kinderbad|Schwimmen für alle bis 15 Uhr.
Sie möchten den Geburtstag Ihres Kindes feiern lassen.|Spielhaus|Wir organisieren Kinderfeste mit Kuchen und Spielen.|Club Nacht|Partys und Konzerte nur für Erwachsene.
`);
const signs=parse(`
Am Bahnhof|Fahrkarten bitte vor der Fahrt kaufen. Kein Verkauf im Zug.|Im Zug bekommt man noch eine Fahrkarte.|0
In der Schule|Das Sekretariat ist ab Dienstag wieder geöffnet.|Am Dienstag kann man ins Sekretariat gehen.|1
Am See|Angeln verboten. Schwimmen auf eigene Gefahr.|Man darf hier Fische fangen.|0
Im Geschäft|Heute zwei Bücher kaufen und nur eins bezahlen.|Das zweite Buch kostet heute nichts.|1
Im Treppenhaus|Kinderwagen bitte im Keller abstellen.|Kinderwagen sollen unten im Keller stehen.|1
Am Geldautomaten|Nur Geld abheben. Einzahlungen am Schalter.|Hier kann man Geld auf das Konto einzahlen.|0
In der Bahn|Bitte halten Sie die Türen frei.|Man soll nicht direkt vor der Tür stehen.|1
An der Post|Pakete bitte an Schalter 4 abholen.|Schalter vier ist für die Abholung von Paketen.|1
Im Restaurant|Küche bis 21 Uhr. Getränke bis Mitternacht.|Um 22 Uhr kann man noch warm essen.|0
In der Bibliothek|Ruhe bitte! Telefonieren nur vor dem Haus.|Im Lesesaal darf man telefonieren.|0
Im Bus|Hunde nur mit Fahrkarte.|Ein Hund fährt kostenlos mit.|0
Am Automaten|Keine Scheine. Bitte passend bezahlen.|Man braucht Münzen.|1
Im Café|Bitte bestellen Sie an der Theke. Wir bringen alles an den Tisch.|Man muss das Essen selbst zum Tisch tragen.|0
Am Park|Radfahrer bitte absteigen und schieben.|Man darf hier mit dem Fahrrad fahren.|0
Am Theater|Restkarten ab 19 Uhr an der Abendkasse.|Ab sieben Uhr abends gibt es noch Karten.|1
Am Eingang|Zutritt nur für Mitarbeiter.|Besucher dürfen nicht hinein.|1
Am Museum|Jeden ersten Sonntag im Monat freier Eintritt.|Jeden Sonntag kostet der Besuch nichts.|0
Am Bahnhof|Ausgang West geschlossen. Bitte den Weg durch die Halle nehmen.|Man soll durch die Halle gehen.|1
An der Kirche|Während des Konzerts bitte keine Fotos.|Beim Konzert ist Fotografieren erlaubt.|0
An der Tankstelle|Luft für Ihre Reifen kostenlos.|Für Luft muss man nichts bezahlen.|1
An der Straße|Parken nur für Gäste des Hotels.|Jeder darf hier sein Auto abstellen.|0
Im Fitnessstudio|Handtücher an der Kasse für 2 Euro ausleihen.|Man kann hier ein Handtuch mieten.|1
Im Büro|Mittwochs sind wir nur telefonisch erreichbar.|Am Mittwoch sind persönliche Besuche möglich.|0
Im Geschäft|Reduzierte Ware können Sie nicht zurückgeben.|Ein billigeres Sonderangebot kann man zurückbringen.|0
Im Park|Bitte nehmen Sie Ihren Müll wieder mit.|Abfall soll man nicht im Park lassen.|1
`);

const writing=parse(`
Kochkurs|Ina Berg|Leipzig|04109|vegetarisch|mit Fleisch|Dienstag|Freitag|3|drei|Sie haben Ihren Schlüssel im Café verloren. Schreiben Sie an das Café.|Wann waren Sie dort?|Wie sieht der Schlüssel aus?|Wie kann man Sie erreichen?|Sehr geehrte Damen und Herren, gestern Nachmittag war ich in Ihrem Café. Ich habe meinen Schlüssel verloren. Er ist klein und hat ein rotes Band. Bitte schreiben Sie mir eine E-Mail. Mit freundlichen Grüßen, Ina
Fahrradtour|Leon Frei|Dresden|01067|mit Helm|ohne Helm|Samstag|Sonntag|2|zwei|Sie haben ein neues Fahrrad. Laden Sie Ihren Freund Peter zu einer Fahrt ein.|Warum schreiben Sie?|Wann und wo treffen Sie sich?|Was soll Peter mitbringen?|Lieber Peter, ich habe ein neues Rad und möchte mit dir eine Tour machen. Treffen wir uns am Samstag um zehn am See? Bring bitte etwas zu trinken mit. Viele Grüße, Leon
Hotelzimmer|Sara Wolf|Kiel|24103|mit Frühstück|ohne Frühstück|Mittwoch|Donnerstag|4|vier|Sie möchten ein Zimmer buchen. Schreiben Sie an das Hotel Mitte.|Wann reisen Sie an?|Wie lange bleiben Sie?|Fragen Sie nach einem Parkplatz.|Sehr geehrte Damen und Herren, ich möchte bei Ihnen ein Zimmer buchen. Ich komme am Freitag und bleibe zwei Nächte. Haben Sie einen Parkplatz für mein Auto? Mit freundlichen Grüßen, Sara
Stadtführung|Ali Beck|Köln|50667|auf Englisch|auf Deutsch|Freitag|Montag|5|fünf|Ihre Freundin Luisa zieht um. Schreiben Sie ihr.|Bieten Sie Hilfe an.|Wann haben Sie Zeit?|Fragen Sie nach der neuen Adresse.|Liebe Luisa, ich möchte dir beim Umzug helfen. Am Freitag habe ich ab zehn Uhr Zeit. Ich kann auch mein Auto mitbringen. Wie ist deine neue Adresse? Viele Grüße, Ali
Konzertbesuch|Kim Hahn|Bonn|53111|im Saal|im Garten|Sonntag|Samstag|6|sechs|Sie möchten Karten für ein Konzert kaufen. Schreiben Sie an die Theaterkasse.|Für welches Konzert?|Wie viele Karten brauchen Sie?|Fragen Sie nach dem Preis.|Sehr geehrte Damen und Herren, ich möchte gern das Konzert am Samstagabend besuchen. Ich brauche drei Karten für meine Familie. Wie viel kosten die Karten zusammen? Mit freundlichen Grüßen, Kim
`);
const themes=parse(`
Einkaufen|Obst|Wo kaufen Sie Obst?|Auf dem Markt.|Preis|Was kostet ein Kilo Äpfel?|Drei Euro.
Familie|Kinder|Haben Sie Kinder?|Ja, zwei.|Besuch|Wann besuchen Sie Ihre Familie?|Am Sonntag.
Sport|Schwimmen|Wo schwimmen Sie gern?|Im See.|Training|Wann haben Sie Training?|Am Freitag.
Arbeit|Pause|Wann machen Sie Pause?|Um zwölf Uhr.|Kollegen|Wie viele Kollegen haben Sie?|Vier.
Urlaub|Meer|Fahren Sie gern ans Meer?|Ja, sehr gern.|Hotel|Wie heißt Ihr Hotel?|Seeblick.
Essen|Frühstück|Was essen Sie zum Frühstück?|Brot mit Käse.|Abendessen|Wann gibt es Abendessen?|Um sechs.
Wohnen|Balkon|Haben Sie einen Balkon?|Ja, einen kleinen.|Miete|Wie hoch ist Ihre Miete?|600 Euro.
Freizeit|Kino|Wie oft gehen Sie ins Kino?|Einmal im Monat.|Lesen|Was lesen Sie gern?|Krimis.
Reisen|Flugzeug|Reisen Sie gern mit dem Flugzeug?|Nein, lieber mit dem Zug.|Koffer|Wie viele Koffer nehmen Sie mit?|Einen.
Wochenende|Freunde|Wo treffen Sie Ihre Freunde?|Im Park.|Sonntag|Was machen Sie am Sonntag?|Ich schlafe lange.
`);
const cards=parse(`
🥛|Milch|Geben Sie mir bitte die Milch.
🚪|Tür|Machen Sie bitte die Tür zu.
✏️|Bleistift|Kann ich Ihren Bleistift haben?
📷|Foto|Machen Sie bitte ein Foto von mir.
🪟|Fenster|Öffnen Sie bitte das Fenster.
🧂|Salz|Kann ich bitte das Salz haben?
📞|Telefon|Rufen Sie mich bitte morgen an.
🪑|Stuhl|Bringen Sie mir bitte einen Stuhl.
🗺️|Stadtplan|Zeigen Sie mir bitte den Stadtplan.
☕|Kaffee|Kann ich einen Kaffee bekommen?
💡|Licht|Machen Sie bitte das Licht an.
🧳|Koffer|Helfen Sie mir bitte mit dem Koffer.
🍎|Apfel|Geben Sie mir bitte einen Apfel.
🚲|Fahrrad|Kann ich Ihr Fahrrad leihen?
⌚|Uhr|Sagen Sie mir bitte die Uhrzeit.
📖|Buch|Lesen Sie mir bitte etwas vor.
🍞|Brot|Kaufen Sie bitte ein Brot.
🚕|Taxi|Bestellen Sie mir bitte ein Taxi.
💧|Wasser|Bringen Sie mir bitte Wasser.
🔑|Schlüssel|Geben Sie mir bitte den Schlüssel.
`);

export const papers = writing.map(([title,name,city,zip,option,other,day,alt,n,word,task,p,q,r,sample],i)=>{
  const prefix="paper-"+(i+2)+"-";
  const group=(list,size,key,convert)=>list.slice(i*size,(i+1)*size).map((parts,j)=>({
    id:prefix+key+"-"+j,...convert(parts,j)
  }));
  function choice([intro,text,correct,...options],j){
    const answer=(i+j)%3;
    options.splice(answer,0,correct);
    const reverse = [1,9,10,16,24,28].includes(i*6+j);
    const script=text.includes(";") ? text.split(";").map((text,k)=>({s:Boolean(k%2)!==reverse?"m":"f",text})) : text;
    return {intro,script,options,answer,s:j%2?"m":"f"};
  }
  return {
    hoeren1:group(conversations,6,"h1",choice),
    hoeren2:group(notices,4,"h2",([place,script,statement,key])=>({place,script,statement,answer:key==="1"})),
    hoeren3:group(calls,5,"h3",choice),
    lesen1:group(mail,2,"l1",([text,...lines])=>{
      const key=lines.pop();
      return {text,statements:lines.map((s,k)=>({s,answer:key[k]==="1"}))};
    }),
    lesen2:group(ads,5,"l2",([situation,title,text,other,body],j)=>{
      const yes={title,text},no={title:other,text:body};
      return (i+j)%2?{situation,a:yes,b:no,answer:"a"}:{situation,a:no,b:yes,answer:"b"};
    }),
    lesen3:group(signs,5,"l3",([where,sign,statement,key])=>({where,sign,statement,answer:key==="1"})),
    schreiben1:[{id:prefix+"form",title,
      situation:name+" wohnt in "+city+" (PLZ "+zip+"). Bitte buchen Sie für insgesamt "+word+" Personen. Gewünschter Tag ist "+day+". Bitte wählen Sie das Angebot "+option+".",
      fields:[{label:"Name",given:name},{label:"Wohnort",answer:[city]},{label:"PLZ",answer:[zip]},
        {label:"Anzahl der Personen",answer:[n,word]},{label:"Tag",choices:i%2?[day,alt]:[alt,day],answer:[day]},
        {label:"Angebot",choices:i%2?[other,option]:[option,other],answer:[option]}]}],
    schreiben2:[{id:prefix+"message",formal:i%2===0,task,points:[p,q,r],sample:sample.replace(", ",",\n").replace(/ (Viele Grüße|Mit freundlichen Grüßen), /,"\n$1\n")}],
    sprechen2:group(themes,2,"theme",([thema,word,q,a,w2,q2,a2])=>({thema,cards:[{word,q,a},{word:w2,q:q2,a:a2}]})),
    sprechen3:group(cards,4,"card",([icon,label,request])=>({icon,label,request,response:"Ja, gern."})),
  };
});
