// Build-time only. Each listening row names a fact, a bank of alternatives and a
// script. @ is the answer, # and % are competing details. Variants change facts.
const rows = text => text.trim().split("\n").map(line => line.split("|"));
const dialogues = rows(`
Ab welchem Monat kann man einziehen?|Juni Juli August September Oktober|Ab # suche ich eine Wohnung. Ist diese hier dann frei?;Sie können Anfang @ einziehen. Dann ist die Wohnung frei.;Auch am ersten Tag?;Ja, gleich am Ersten.|Listen for the corrected move-in month.
Wie kommt Paul zur Arbeit?|mit der Bahn/mit dem Bus/mit dem Rad/zu Fuß/mit dem Auto|Paul, kommst du heute # zur Arbeit?;Nein, ich komme @. Und du?;Ich komme wie immer %.|Paul answers the first question.
Wo liegt der Schlüssel?|im Flur/in der Küche/im Bad/auf dem Balkon/im Keller|Ich finde den Schlüssel nicht. Er ist nicht #.;Hast du schon % nachgesehen?;Ja, da ist er auch nicht.;Ach, ich weiß es wieder! Er liegt @ neben der Tür.|The last speaker remembers the location.
Was nimmt der Gast als Getränk?|Kaffee/Tee/Mineralwasser/Apfelsaft/Orangensaft|Möchten Sie zum Frühstück # oder %?;Geht auch @?;Natürlich. Mit dem Brötchen zusammen vier Euro.;Gut, dann nehme ich das.|The guest asks for a different drink.
Welcher Tag passt beiden?|Montag Dienstag Mittwoch Donnerstag Freitag|Gehen wir am # ins Museum?;Da ist es zu. Am % muss ich arbeiten.;Dann bleibt noch der @.;Gut, da habe ich auch Zeit.|Both agree on the last day.
Was kostet der Mantel heute?|dreißig/vierzig/fünfzig/sechzig/siebzig|Der Mantel am Fenster kostet # Euro, richtig?;Das ist der Preis für die Hose. Der Mantel kostet heute @ Euro.;Und die Jacke daneben?;Die kostet % Euro.|Only one price is for the coat.
Wer bringt den Salat mit?|Hanna Tom Luis Eva Nils|Bringt # wieder den Salat mit?;Diesmal macht # die Suppe. Den Salat bringt @.;Und %?;Kauft Getränke.|Distinguish the three jobs.
Welche Farbe hat die neue Tasche?|rot blau grün schwarz gelb|Ist deine neue Tasche auch #?;Nein, die alte war #. Die neue ist @.;Ich dachte, die ist %.;Nein, so sieht sie nur auf dem Foto aus.|Listen for the new bag, not the old one.
Wann fährt der letzte Bus?|20 21 22 23 19|Um # Uhr beginnt unser nächster Film. Wann fährt denn der letzte Bus?;Mal sehen. Der letzte Bus fährt um @ Uhr.;Dann schaue ich lieber noch mal auf den Plan.|The film time and the bus time differ.
Welches Zimmer hat Frau Klein?|12 14 16 18 20|Ich suche Frau Klein. Ist das Zimmer #?;Da sitzt Herr Wolf. Frau Klein finden Sie in Zimmer @.;Und wo ist die Küche?;Gegenüber von Zimmer %.|Listen for the room assigned to Frau Klein.
Was kauft der Mann für seine Tochter?|ein Buch/einen Ball/eine Uhr/eine Kamera/ein Spiel|Wie wäre es mit einem Geschenk für Ihre Tochter? Vielleicht #?;Das hat sie schon. Ich nehme lieber @.;Und % für Ihren Sohn?;Heute nicht, danke.|The father accepts only one gift.
Wo wartet der Vater?|vor der Schule/am Markt/am Bahnhof/im Park/vor der Kirche|Papa, bist du schon #?;Nein, ich warte @. Hier ist ein Platz für das Auto.;Gut, dann komme ich von der Schule gleich zu dir.|The father says where he is waiting.
Wie viele Leute essen mit?|vier fünf sechs sieben acht|Ich habe für # Personen reserviert. Stimmt das?;Nein, wir sind jetzt @. Kannst du bitte im Restaurant anrufen?;Mache ich sofort.|Use the updated party size.
Was braucht die Frau für den Kurs?|ein Heft/ein Wörterbuch/einen Bleistift/eine Schere/einen Kalender|Muss ich für morgen # kaufen?;Nein, das haben wir hier. Sie brauchen nur @.;Gut, das habe ich zu Hause.|Only one item is required.
Wann hat der Arzt Zeit?|9 10 11 14 15|Kann ich morgen um # Uhr kommen?;Da ist der Arzt nicht im Haus. Um @ Uhr ist noch ein Termin frei.;Gut, den nehme ich. Vielen Dank.|The patient accepts the available appointment.
Wohin möchte der Mann fahren?|Kiel Bonn Bremen Leipzig Dresden|Eine Fahrkarte nach #?;Nein, nach @. In # wohnt mein Bruder.;Hin und zurück?;Nur hin, bitte.|The brother lives in a different city.
Wo gibt es heute Kuchen?|im Garten/im Büro/in der Küche/im Hof/im Café|Essen wir den Kuchen wieder #?;Da ist heute kein Platz. Wir essen @.;Und wo sind die Kinder?;Die spielen %.|The children are somewhere else.
Welche Größe braucht der Kunde?|38 40 42 44 46|Probieren Sie doch mal Größe #.;Die habe ich gerade an. Ich brauche Größe @.;Einen Moment, ich schaue im Lager nach.|Listen for the size requested.
Wann beginnt die Musik?|16 17 18 19 20|Auf meiner Karte steht # Uhr. Ist das richtig?;Die Uhrzeit hat sich geändert. Die Musik beginnt jetzt um @ Uhr.;Gut, dass ich frage!|Use the revised concert time.
Wie viele Nächte bleibt der Besucher?|zwei drei vier fünf sechs|Bleiben Sie # Nächte?;Nein, diesmal habe ich für @ Nächte gebucht.;Und Sie reisen allein?;Ja, genau.|The guest corrects the number of nights.
Was ist kaputt?|der Herd/der Fernseher/der Computer/der Kühlschrank/der Drucker|Warum ist der Techniker hier? Ist # schon wieder kaputt?;Nein, # funktioniert gut. Aber @ geht seit gestern nicht mehr.;Hoffentlich kann er helfen.|Listen for what stopped working yesterday.
Wer holt die Kinder ab?|Oma/Opa/Tante Vera/Onkel Jan/Tante Lisa|Kann # die Kinder heute abholen?;Nein, # ist krank. Aber @ hat Zeit und holt sie ab.;Gut, ich sage es den Kindern.|One relative is ill.
Was bestellt der Mann?|eine Suppe/einen Salat/eine Pizza/ein Schnitzel/ein Käsebrot|Heute gibt es # und % im Angebot.;Für mich bitte @.;Möchten Sie auch etwas trinken?;Nur ein Glas Wasser.|The customer orders his own choice.
Wo findet der Deutschunterricht statt?|im Rathaus/in der Schule/in der Bibliothek/im Hotel/im Jugendzentrum|Ist der Deutschkurs noch #?;Seit März lernen wir @. Nur der Englischkurs ist noch #.;Danke, dann gehe ich gleich dorthin.|The English course stayed at the old location.
Welchen Sport macht der Mann jetzt?|Tennis Fußball Volleyball Basketball Handball|Spielst du noch #?;Nein, ich spiele jetzt @. Meine Schwester spielt noch #.;Und wie oft trainierst du?;Zweimal pro Woche.|Distinguish his sport from his sister’s.
Wie viel Miete zahlt der Mann jeden Monat?|450 500 550 600 650|Zahlst du immer noch # Euro Miete?;Nein, seit Januar zahle ich @ Euro. Strom kommt noch dazu.;Das ist ja viel Geld.|The current rent excludes electricity.
Welches Obst soll der Mann kaufen?|Äpfel Birnen Bananen Orangen Trauben|Wir haben noch # und %. Kauf bitte @.;Wie viel denn?;Ein Kilo reicht, danke.|Two kinds of fruit are already at home.
Welche Linie fährt zum Krankenhaus?|3 5 7 8 9|Fährt die Linie # zum Krankenhaus?;Nein, die fährt zur Universität. Nehmen Sie die Linie @.;Muss ich umsteigen?;Nein, Sie können sitzen bleiben.|Take the direct line to the hospital.
Wie ist die Hausnummer der Frau?|13 30 33 31 23|Die Blumen kommen morgen. Wohin genau?;In die Rosenstraße, Nummer @.;Habe ich das richtig verstanden, Nummer #?;Nein, @. Ich schreibe es Ihnen auf.|The woman repeats her house number.
Welches Fach unterrichtet der Mann?|Mathematik Musik Deutsch Englisch Sport|Unterrichten Sie hier #?;Nein, das macht Frau Meier. Ich unterrichte @.;Und wer unterrichtet %?;Herr Braun.|Listen for the man's own subject.
Wo ist die Katze jetzt?|unter dem Tisch/auf dem Bett/am Fenster/auf dem Sofa/hinter der Tür|Schau mal, die Katze schläft #.;Da war sie vorhin. Jetzt sitzt sie @.;Ach ja, jetzt sehe ich sie auch.|The cat has moved.
Was macht der Mann zuerst?|einkaufen/kochen/aufräumen/telefonieren/arbeiten|Kannst du gleich #?;Ich muss erst @. Danach kann ich #.;Gut, dann warte ich noch.|The word erst marks the first activity.
Wie spät ist es jetzt?|8 9 10 11 12|Meine Uhr zeigt # Uhr. Stimmt das?;Nein, auf meinem Handy ist es @ Uhr.;Ach, meine Uhr ist wohl kaputt.|Trust the phone rather than the watch.
Was möchte der Mann mieten?|ein Auto/ein Fahrrad/ein Boot/einen Roller/ein Motorrad|Sie wollen also # mieten?;Nein, ich hätte gern @. Geht das für einen Tag?;Ja, ich brauche nur Ihren Ausweis.|The second speaker corrects the rental request.
`);
// Alternate conversations use the same vocabulary sets with different speakers' intentions.
const alternatives = rows(`
Ab wann kann der Mann hier wohnen?|Ich brauche die Wohnung ab #.;Der Schlüssel ist ab @ für Sie da.;Dann ziehe ich gleich Anfang @ ein.|In welchem Monat ist der Umzug?|Ist der Umzug im #?;Nein, der Termin ist im @. Im # haben wir keine Zeit.
Wie fährt Paul heute ins Büro?|Paul, nimmst du mich # mit?;Ich komme heute @. Frag mal Fred, der fährt %.|Wie ist Paul heute unterwegs?|Paul, wieso bist du so spät?;Ich bin @ gekommen. Morgen komme ich wieder #.
Wo findet die Frau den Schlüssel?|Du, ich habe den Schlüssel gefunden!;Wo denn? Wieder #?;Nein, diesmal @, gleich neben der Tasche.|Wo hat der Mann den Schlüssel gesehen?|War der Schlüssel # oder %?;Weder noch. Ich habe ihn @ gesehen.
Welches Getränk bestellt der Mann?|Noch einen Wunsch?;Einen Moment. Was kostet @?;Zwei Euro.;Gut, einmal @, bitte.|Was möchte der Mann jetzt trinken?|Vielleicht etwas Kaltes?;Ich hätte gern @. Von # bekomme ich Bauchschmerzen.
Wann gehen die beiden essen?|Am # gibt es Fisch. Hast du Zeit?;Nein, aber am @. Dann gibt es Pizza.;Prima, ich reserviere für @.|An welchem Tag sehen sie sich?|Ich bin nur am @ in der Stadt.;Gut, dann treffen wir uns an dem Tag. Am # kann ich auch nicht.
Wie viel zahlt der Mann für den Mantel?|Der Mantel hier kostet @ Euro.;Und der dort?;# Euro.;Dann nehme ich den ersten.|Wie teuer ist der blaue Mantel?|Der rote Mantel kostet # Euro, der blaue @ Euro.;Und der schwarze?;Den haben wir nicht mehr.
Wer hat den Salat gemacht?|Ist der Salat von #?;Nein, @ hat ihn heute Morgen gemacht. # hat das Brot gebacken.|Wer kauft den Salat?|@ ist gerade im Supermarkt. Soll ich wegen des Salats anrufen?;Nein, @ kauft ihn schon. # bringt das Brot mit.
Wie sieht die Tasche der Frau aus?|Meine Tasche ist weg!;Ist es die hier? Die ist #.;Nein, meine ist @.|Welche Tasche gehört dem Mann?|Ihre Tasche ist #, oder?;Nein, meine ist @ und hat zwei kleine Taschen vorne.
Um wie viel Uhr ist die letzte Abfahrt?|Der Bus um # Uhr ist voll.;Und wann fährt der letzte?;Heute um @ Uhr.|Wann fährt der letzte Bus zum See?|Zum See fährt jetzt nur noch ein Bus. Um @ Uhr.;Und um # Uhr?;Der fährt zum Sportplatz.
In welchem Raum ist Frau Klein heute?|Frau Klein ist heute nicht in Zimmer #.;Ist sie in der Pause?;Nein, sie arbeitet heute in Raum @.|Wo finde ich Frau Klein?|Ich suche Frau Klein.;Hier ist Zimmer %. Gehen Sie zu Nummer @, da sitzt sie.
Was bekommt die Tochter zum Geburtstag?|Hast du schon ein Geschenk für deine Tochter?;Ja, @. Sie hat sich das schon lange gewünscht.;Und #?;Vielleicht zu Weihnachten.|Was schenkt der Vater seiner Tochter?|Was darf es sein?;Für meinen Sohn habe ich #. Für meine Tochter nehme ich @.;Gern, ich packe beides ein.
Wo ist der Vater jetzt?|Papa, ich stehe #. Wo bist du?;Noch @. Ich bin in zehn Minuten bei dir.|Wo soll das Kind seinen Vater treffen?|Papa, soll ich # auf dich warten?;Komm bitte zu mir. Ich stehe @ und kann hier nicht lange bleiben.
Für wie viele Personen ist der Tisch?|Ist das der Tisch für # Personen?;Nein, an diesen Tisch passen genau @ Personen.;Danke für die Auskunft.|Wie viele Gäste kommen heute?|Sind heute wirklich # Gäste da?;Nein, nur @. Ich habe eben alle gezählt.
Was fehlt der Frau noch?|Ich habe schon #. Was fehlt mir noch für den Kurs?;Nur @. Das bekommen Sie unten im Laden.|Was möchte die Frau für den Unterricht kaufen?|Ich suche @ für die Schule.;Hier bitte. Sonst noch etwas?;Nein, # habe ich schon.
Wann kommt die Frau zur Untersuchung?|Ich brauche einen Termin vor der Arbeit.;Ich habe nur noch @ Uhr frei.;Gut, dann komme ich um @ Uhr.|Wann kann der Mann zum Arzt?|Sie können heute um @ Uhr kommen.;Und um # Uhr?;Da ist der Arzt nicht da.;Dann nehme ich den ersten Termin.
Was ist das Ziel der Reise?|Sie fahren über #?;Ja, aber ich bleibe im Zug bis @. Dort holt mein Freund mich ab.|Wo steigt der Mann aus?|Steigen Sie auch in # aus?;Nein, ich bleibe bis @ sitzen.
Wo essen sie den Kuchen?|Wir sitzen alle @. Kommst du mit dem Kuchen?;Ja, sofort. Ich dachte, ihr seid #.|Wo steht der Kuchen?|Ist der Kuchen noch #?;Nein, ich habe ihn @ auf den Tisch gestellt.
Welche Größe passt dem Mann?|Und wie sitzt die Hose in Größe #?;Nicht gut. Die andere passt besser.;Das ist Größe @.|Welche Größe bestellt der Mann?|Wir haben nur noch Größe %.;Können Sie mir Größe @ bestellen?;Ja, die ist morgen da.
Um wie viel Uhr spielt die Band?|Wann spielt ihr heute?;Um @ Uhr. Um # Uhr spielt eine andere Gruppe.|Wann beginnt das Konzert heute?|Die Probe ist um # Uhr, stimmt das?;Ja, aber das Konzert beginnt um @ Uhr.
Für wie viele Nächte bucht der Gast?|Ein Zimmer für # Nächte?;Das war im letzten Monat. Heute möchte ich @ Nächte bleiben.|Wie viele Nächte schläft der Mann im Hotel?|Wie lange bleiben Sie in der Stadt?;Im Hotel bleibe ich @ Nächte. Dann noch # Nächte bei Freunden.
Welches Gerät funktioniert nicht?|Können Sie heute noch kommen? Bei uns ist @ kaputt.;Schon wieder?;Nein, beim letzten Mal war es #.|Was muss man reparieren?|@ geht nicht mehr. Was kostet die Reparatur?;Das muss ich erst sehen. Ist # auch kaputt?;Nein.
Wer kommt heute zur Schule?|Die Kinder warten noch. Wo ist #?;Heute kommt @ zur Schule. # kommt morgen.|Wer fährt die Kinder nach Hause?|Holt # uns ab?;Nein, @ fährt euch heim. Ich habe gerade angerufen.
Was möchte der Mann essen?|Haben Sie heute #?;Nein, aber @ und %.;Dann bitte @.|Was nimmt der Mann zum Mittagessen?|Ich nehme #. Und du?;Für mich @, bitte. Ich habe großen Hunger.
Wo lernt die Gruppe Deutsch?|Treffen wir uns zum Deutschlernen #?;Dort ist heute kein Platz. Wir lernen @.|Wo ist heute der Sprachkurs?|Ist der Kurs wieder %?;Nur am Mittwoch. Heute sind wir @.
Was spielt der Mann am Samstag?|Am Samstag spiele ich #. Kommst du mit?;Nein, da spiele ich @ mit meinem Bruder.|Welche Sportart lernt der Mann?|Spielst du immer noch #?;Ja, und jetzt lerne ich auch @. Das macht Spaß.
Was kostet das Zimmer im Monat?|Das Zimmer kostet @ Euro pro Monat.;Und das nebenan?;Das kostet # Euro.|Wie hoch ist die Miete ohne Strom?|Wie viel zahlst du ohne Strom?;Genau @ Euro. In der alten Wohnung waren es # Euro.
Was kauft der Mann auf dem Markt?|Hast du auf dem Markt # gekauft?;Nein, ich habe nur @ gekauft. # waren zu teuer.|Welches Obst möchte der Mann?|Wir haben heute # im Angebot.;Ich esse lieber @. Davon bitte ein Kilo.
Mit welcher Linie kommt man zur Klinik?|Ich muss zur Klinik. Bin ich hier richtig?;Nein, das ist die Linie #. Die Linie @ hält da vorne.|Welche Linie hält direkt vor dem Krankenhaus?|Hält diese Bahn am Krankenhaus?;Nur die Linie @. Mit der Linie # müssen Sie noch zehn Minuten laufen.
In welchem Haus wohnt die Frau?|Meine Adresse ist die Lindenstraße @.;Lindenstraße #?;Die Straße stimmt, aber die Nummer ist @.|Welche Hausnummer steht im Brief?|Auf dem Brief steht Hausnummer @. Ist das richtig?;Nein, ich wohne in Nummer #.
Was unterrichtet der neue Lehrer?|Unterrichten Sie als neuer Lehrer #?;Nein. Ich unterrichte @ und gebe am Samstag einen Fotokurs.|Welches Fach gibt der Mann am Montag?|Unterrichten Sie am Montag #?;Das unterrichte ich am Dienstag. Montags gebe ich nur @.
Wo schläft die Katze?|Ist die Katze schon wach?;Nein, sie schläft noch @. Der Hund sitzt #.|Wo hat der Mann die Katze gefunden?|War die Katze wieder #?;Nein, ich habe sie @ gefunden. Da war es warm.
Was muss der Mann noch vor dem Essen tun?|Willst du vor dem Essen noch #?;Nein, nur @. Für # habe ich später Zeit.|Was möchte der Mann als Nächstes tun?|Was machst du jetzt?;Als Nächstes möchte ich @. Morgen muss ich dann #.
Welche Uhrzeit zeigt das Handy?|Meine Uhr geht falsch. Ist es schon # Uhr?;Mein Handy zeigt @ Uhr an.|Wann treffen sie sich?|Auf meinem Zettel steht # Uhr.;Das war gestern. Heute treffen wir uns um @ Uhr.
Was leiht der Mann für das Wochenende aus?|Brauchen Sie für das Wochenende wieder #?;Nein, diesmal leihe ich mir @ aus.|Was möchte der Mann für zwei Tage haben?|Für einen Tag kostet # zehn Euro.;Und @? Das brauche ich für zwei Tage.
`);

const announcements = rows(`
Im Zug|Hamburg Kiel Lübeck Schwerin Bremen|Achtung, liebe Fahrgäste! Dieser Zug endet heute in @. Wer weiter nach # möchte, nimmt dort bitte den Bus. Die Fahrkarten gelten auch im Bus.|Der Zug fährt heute bis nach ~.|Check where the train service ends.
Im Kaufhaus|Schuhe/Hosen/Hemden/Kleider/Taschen|Nur heute bekommen Sie alle @ zum halben Preis. Für # gilt das Angebot erst ab morgen. Wir schließen um acht Uhr.|Heute kosten ~ nur die Hälfte.|The second offer starts tomorrow.
Am Flughafen|Rom Paris Wien Madrid Oslo|Der Flug nach # startet pünktlich. Die Gäste nach @ warten bitte noch am Ausgang. Ihr Flug hat eine Stunde Verspätung.|Der Flug nach ~ startet später.|One flight is on time.
In der Bibliothek|Montag Dienstag Mittwoch Donnerstag Freitag|Wegen neuer Möbel bleibt die Bibliothek am @ geschlossen. Am # sind wir wie immer bis achtzehn Uhr für Sie da.|Am ~ ist die Bibliothek zu.|Geschlossen means closed.
Im Schwimmbad|Gruppe A/Gruppe B/Gruppe C/Gruppe D/Gruppe E|Der große Raum neben der Kasse ist heute für @ reserviert. Für # gibt es noch freie Plätze im kleinen Raum.|~ kann heute den großen Raum benutzen.|The two groups have different rooms.
Am Bahnhof|2 4 6 8 10|Bitte zurückbleiben! Auf Gleis @ fährt der Zug nach Kassel ein. Der Zug auf Gleis # fährt nach Erfurt.|Der Zug nach Kassel kommt auf Gleis ~ an.|Match the platform to Kassel.
Im Sprachzentrum|Italienisch/Englisch/Französisch/Spanisch/Deutsch|Heute ist Frau Lang krank. Der Kurs für @ fällt deshalb aus. Der Kurs für # beginnt wie immer um neun.|Heute gibt es keinen Unterricht in ~.|Fällt aus means cancelled.
Im Supermarkt|Kaffee/Reis/Zucker/Käse/Tee|Liebe Kunden, leider ist heute kein # mehr da. Frischen Nachschub bekommen wir morgen. @ finden Sie jetzt neben der Kasse.|Heute kann man hier ~ kaufen.|One product is sold out.
Im Museum|11 12 13 14 15|Die Führung um # Uhr ist schon voll. Für die Führung um @ Uhr gibt es noch Karten an der Kasse. Kinder zahlen die Hälfte.|Für die Führung um ~ Uhr sind noch Plätze frei.|Voll means fully booked.
Im Bus|am Rathaus/am Stadtpark/am Markt/am Hafen/am Theater|Liebe Fahrgäste, wegen einer Baustelle halten wir heute nicht #. Die nächste Haltestelle ist @. Dort können Sie auch umsteigen.|Der Bus hält heute ~.|A stop is being skipped.
Im Hotel|im Garten/im Hof/im Restaurant/auf der Terrasse/im Frühstücksraum|Guten Morgen! Heute gibt es das Frühstück @. Bitte beachten Sie, dass wir # heute nur das Abendessen anbieten.|Heute kann man ~ frühstücken.|Listen for breakfast rather than dinner.
Im Sportverein|Tennis/Yoga/Fußball/Tanzen/Volleyball|Die Gruppe für @ kommt bitte in Halle zwei. Für # treffen wir uns heute in Halle eins. Bitte die Sportschuhe nicht vergessen.|Die Gruppe für ~ trifft sich in Halle zwei.|Match the sport to the hall.
In der Stadt|Nordstraße/Parkstraße/Gartenstraße/Bergstraße/Seestraße|Eine Nachricht für Autofahrer. Die @ ist nach dem Unfall wieder frei. Die # bleibt noch bis heute Abend gesperrt.|Autos dürfen jetzt durch die ~ fahren.|Wieder frei means open again.
Auf dem Markt|Tomaten/Kartoffeln/Zwiebeln/Gurken/Möhren|An unserem Stand bekommen Sie heute zwei Kilo @ für drei Euro. Bei den # kostet schon ein Kilo drei Euro.|Zwei Kilo ~ kosten drei Euro.|Compare kilos for the same price.
Im Kino|eins zwei drei vier fünf|Eine Änderung für unsere Gäste. Der Kinderfilm läuft heute in Kino @. In Kino # zeigen wir den neuen Film über Berlin.|Der Kinderfilm läuft heute in Kino ~.|Choose the children's film.
In der Firma|im Büro/im Hof/im Café/im Park/im Keller|Alle neuen Mitarbeiter treffen sich bitte @ bei Frau Koch. Die Kollegen vom Verkauf bleiben noch zehn Minuten # und kommen dann dazu.|Die neuen Kollegen sollen jetzt ~ warten.|Listen for instructions to new staff.
Im Ferienlager|Baden/Wandern/Reiten/Klettern/Angeln|Das Wetter ist heute schlecht. Deshalb ist # heute nicht möglich. Für @ ist das Wetter aber gut genug. Wir treffen uns um zehn.|Heute ist ~ möglich.|Only one activity can go ahead.
`);

const messages = rows(`
Womit fährt * morgen?|mit dem Zug/mit dem Bus/mit dem Auto/mit dem Rad/mit der Straßenbahn|Hallo, hier ist *. Ich fahre morgen doch nicht #, sondern @. Das geht schneller. Wir sehen uns dann gegen zehn vor dem Büro.|Sondern introduces the replacement.
An welchem Tag kommt das Paket für *?|Montag Dienstag Mittwoch Freitag Samstag|Hallo *, hier ist der Paketdienst. Wir können das Paket leider nicht wie geplant am # bringen. Es kommt am @ zwischen acht und zwölf. Bitte seien Sie zu Hause.|Listen for the new delivery day.
Was soll * mitbringen?|einen Ausweis/ein Foto/einen Stift/ein Wörterbuch/eine Fahrkarte|Guten Tag *, hier ist die Sprachschule. Für den Ausflug brauchen Sie nur @. Sie brauchen kein Geld. Auch # können Sie zu Hause lassen. Bis morgen!|Only one item is required.
Wo soll * warten?|vor der Post/am Eingang/im Café/an der Haltestelle/vor dem Kino|Hallo *, ich komme leider etwas später. Warte bitte @ auf mich. Ich bin noch # und muss erst meine Schwester abholen. Bis gleich!|The caller and the listener are in different places.
Wann soll * zurückrufen?|9 10 11 15 16|Hallo *, ich bin es, Jonas. Um # Uhr sitze ich im Zug. Da höre ich das Handy nicht. Ruf mich bitte um @ Uhr an. Ich muss mit dir über den Urlaub sprechen.|Listen for the requested call time.
Wie viel muss * noch bezahlen?|15 20 25 30 35|Guten Tag *, hier ist das Reisebüro. Sie haben schon # Euro für die Fahrt bezahlt. Für das Essen fehlen noch @ Euro. Bitte bringen Sie das Geld morgen mit.|Fehlen noch indicates the outstanding amount.
Was hat * in der Schule vergessen?|die Jacke/die Mütze/die Tasche/die Brille/die Uhr|Hallo *, Frau Weber aus der Schule hier. Ich habe gerade etwas von dir gefunden. Es ist @ mit deinem Namen. Ist # auch von dir? Bitte melde dich.|Only one item has the listener's name.
Wann beginnt die Feier bei *?|14 15 16 17 18|Hi, hier ist *. Ich habe mich auf der Einladung verschrieben. Meine Feier beginnt um @ Uhr und nicht um # Uhr. Kannst du das bitte auch Ben sagen? Danke!|The time on the invitation was wrong.
Wohin fährt * am Wochenende?|Rostock Hamburg Köln Bonn Hannover|Hallo, hier spricht *. Morgen ist schon Freitag. Am Wochenende fahre ich zu meinen Eltern nach @. Nach # fahre ich erst nächsten Monat. Kommst du mit?|Listen for this weekend.
Welche Nummer soll * anrufen?|246 264 426 462 624|Hallo *, hier ist Frau Kunze. Mein Telefon im Büro ist kaputt. Bitte versuchen Sie es bei meiner Kollegin unter der Nummer @. Meine alte Nummer # geht im Moment nicht.|Use the colleague's number.
Was soll * heute machen?|die Blumen gießen/die Katze füttern/die Post holen/die Küche putzen/das Fenster schließen|Hallo *, danke für deine Hilfe. Kannst du bitte heute noch @? Du musst nicht #. Das mache ich selbst, wenn ich zurück bin. Bis später!|The caller keeps one job.
Für wie viele Kinder soll * Karten kaufen?|zwei drei vier fünf sechs|Hallo *, hier ist Kai. Bitte kauf für @ Kinder Karten für den Zoo. Dazu kommen noch # Erwachsene. Für die Erwachsenen habe ich schon Karten. Vielen Dank!|Separate child and adult tickets.
In welchem Monat beginnt der Kurs von *?|März April Mai Juni Juli|Hallo, hier ist *. Ich habe endlich einen Platz im Computerkurs. Mein Kurs fängt im @ an. Der Kurs im # war schon voll. Machst du auch mit?|One course was already full.
Wo kann * das Fahrrad abholen?|am Bahnhof/am Sportplatz/an der Schule/am Markt/an der Brücke|Hallo *, dein Rad ist fertig. Du kannst es heute @ abholen. Unsere kleine Werkstatt # ist diese Woche geschlossen. Ruf bitte kurz vorher an.|Listen for the open pickup location.
Was gibt es bei * zum Abendessen?|Nudeln/Reis/Fisch/Pizza/Suppe|Hi, hier ist *. Wir hatten gestern schon #. Heute Abend gibt es deshalb @. Bring bitte etwas zu trinken mit, wenn du zum Essen kommst.|Yesterday's meal differs from tonight's.
Wer besucht * heute?|Tina/Lukas/Maria/Stefan/Elif|Hallo *, ich habe gerade mit @ gesprochen. Nur @ kommt dich heute besuchen. # ist leider krank und bleibt zu Hause. Viel Spaß euch beiden!|One visitor is ill.
Welche Straße soll * nehmen?|Waldstraße/Bachstraße/Goethestraße/Ringstraße/Mühlenstraße|Guten Morgen *, Sie wollten heute mit dem Auto kommen. Fahren Sie am besten durch die @. In der # stehen so viele Autos, da geht gar nichts. Bis nachher!|One street has a traffic jam.
`);

const shortCalls = [
  "Hallo, * hier. Wegen des Wetters fahre ich morgen @. Eigentlich wollte ich # fahren. Bis bald!",
  "Guten Morgen *, wir bringen Ihnen die Bestellung schon am @. Die Lieferung am # ist damit nicht mehr nötig. Bitte öffnen Sie uns die Haustür.",
  "Hallo *, hier ist das Kursbüro. Denken Sie für morgen bitte an Folgendes: @. Das müssen Sie selbst mitbringen. Wir haben alles andere hier.",
  "Grüß dich, *. Wir treffen uns @. Warte bitte dort, auch wenn ich zu spät bin. Ich komme direkt von der Arbeit.",
  "Hier ist die Praxis Roth. Guten Tag, *. Rufen Sie bitte um @ Uhr zurück. Um # Uhr geht leider niemand ans Telefon.",
  "Hallo *, ich habe die Karten für uns beide gekauft. Deine kostet @ Euro. Gib mir das Geld bitte morgen. Meine eigene Karte hat # Euro gekostet.",
  "Hallo *, du hast beim Sport etwas liegen lassen. Schau mal, ob dir etwas fehlt. Es ist @. Du findest sie morgen im Lehrerzimmer.",
  "Hallo, * hier. Komm bitte um @ Uhr zu meiner Feier. Dann geht es los. Wenn du helfen willst, kannst du auch vorher kommen.",
  "Hallo, * am Telefon. Ich habe gerade meine Fahrkarte nach @ gekauft. Dort bleibe ich das ganze Wochenende. Am Montag bin ich zurück.",
  "Hi *, hier ist die Zentrale. Für deine Frage musst du direkt die Werkstatt anrufen. Die Nummer ist @. Unter # erreichst du nur mich.",
  "Hallo *, ich schaffe es nicht mehr. Bitte heute noch @! Morgen kann ich dann selbst #. Den Schlüssel hast du ja.",
  "Guten Morgen *, denk bitte an die Karten für die Kinder. Erst waren es # Kinder, jetzt sind es @. Die Eltern zahlen vor Ort.",
  "Guten Abend, hier ist *. Ich wollte schon im # mit dem Kurs beginnen, aber da ging es nicht. Jetzt fange ich im @ an.",
  "Hallo *, ich habe dein Fahrrad repariert. Hol es bitte @ bei mir ab. Ich bin heute den ganzen Nachmittag da. Bis später!",
  "Hier ist *. Ich war gerade einkaufen. Zum Abendessen mache ich @. Für morgen habe ich auch schon # gekauft. Kommst du um sieben?",
  "Hi *, ich wollte dich kurz an den Besuch erinnern. @ kommt heute nach dem Mittagessen zu dir. # schafft es leider erst morgen.",
  "Hallo *, im Stadtzentrum ist heute ein Fest. Sie kommen am besten durch die @ zu uns. Die # ist für Autos gesperrt.",
];
const names = "Nora Ben Julia Paul Emma Karim Lena Tim Pia Jan Mia Max Eva Erik Lea Ali Hanna Felix Sara Luis Anja Kai Ella Tom Lisa".split(" ");
const slots = s => s.split(s.includes("/") ? "/" : " ");
function fill(s, [a,b,c], name, truth) {
  return s.replaceAll("@",a).replaceAll("#",b).replaceAll("%",c).replaceAll("*",name).replaceAll("~",truth?a:b);
}
// Put each value in several different roles across the exercises.
function values(s, i, j) {
  const list = slots(s);
  const a = (i + 2*j)%5;
  return [a, (a+1+i%2)%5, (a+3+j%2)%5].map(k=>list[k]);
}
const banks = {hoeren1:[], hoeren2:[], hoeren3:[], lesen1:[], lesen2:[], lesen3:[]};
function listening(data, part, count) {
  data.forEach(([prompt, choices, source, hint, en], i) => {
    for(let j=0;j<count;j++) {
      const v = values(choices,i,j);
      const name = names.filter(n=>!choices.includes(n) && !source.includes(n))[(i*3+j)%18];
      const truth = (i+j)%2===0;
      const render = s => fill(s,v,name,truth);
      const variant = part===1 && j>0 ? alternatives[i].slice((j-1)*2) : [prompt,source];
      if(part===2 && !truth) {
        // Keep the displayed statement unique even when different clips use the same vocabulary.
        const forbidden = banks.hoeren2.map(x=>x.statement);
        const candidates = slots(choices).filter(b=>b!==v[0] &&
          !forbidden.includes(hint.replace("~",b)) &&
          ![0,1,2,3].some(k=>(i+k)%2===0 && values(choices,i,k)[0]===b));
        v[1]=candidates[j%candidates.length];
      }
      const text = render(part===3 && j%2 ? shortCalls[i] : variant[1]);
      const family = "x-h"+part+"-"+i;
      const item = {id:family+"-"+j, family, en:(part===1 && j) || (part===3 && j%2) ? "Listen for the detail in the question. The answer is “" + v[0] + "”." : en||hint};
      if (part===2) Object.assign(item,{place:prompt,script:text,statement:render(hint),answer:truth});
      else {
        const answer=(i+j)%3;
        const options = v.slice(1);
        options.splice(answer,0,v[0]);
        const reverse = part===1 && j===0 && [13,28].includes(i);
        const script = part===1 ? text.split(";").map((text,k)=>({s:Boolean(k%2)!==reverse?"m":"f",text})) : text;
        let speaker=j%2?"m":"f";
        if ([0,7,8,12,14].includes(i)) speaker=names.indexOf(name)%2?"m":"f";
        if ([4,11].includes(i) && j%2===0) speaker="m";
        Object.assign(item,{intro:render(variant[0]),script,options,answer,s:speaker});
      }
      banks["hoeren"+part].push(item);
    }
  });
}
listening(dialogues,1,3);
listening(announcements,2,4);
listening(messages,3,5);
const letters = rows(`
Bonn Köln Berlin Kiel Bremen|Hallo *, am Freitag fahre ich nach @, nicht nach #. Ich nehme den Zug, weil mein Auto noch in der Werkstatt ist. Kannst du mich zum Bahnhof bringen? Viele Grüße, Dani|Dani fährt nach ~.|* soll Dani zum Bahnhof bringen.|Dani fährt mit dem Auto.|The car is being repaired.|10
Montag Dienstag Mittwoch Donnerstag Freitag|Liebe Familie Winter, wir müssen den Termin für Ihre Küche ändern. Unser Mitarbeiter kommt am @ zwischen 8 und 10 Uhr. Der alte Termin am # gilt nicht mehr. Bitte räumen Sie vorher die Küche auf. Ihre Firma Koch|Der neue Termin ist am ~.|Der Mitarbeiter kommt vor Mittag.|Die Familie muss nichts vorbereiten.|The family must tidy up first.|10
9 10 11 12 13|Hallo *, ich bin morgen um @ Uhr am See. Wir können dort ein Boot mieten. Essen habe ich für uns beide. Bring bitte genug Wasser mit. Bis morgen, Kim|Kim kommt um ~ Uhr zum See.|* soll etwas zu trinken mitnehmen.|* muss Essen kaufen.|Kim is bringing food for two.|10
Brot Milch Käse Reis Obst|Hallo *, ich bin noch bei der Arbeit. Wir haben noch #. Was uns fehlt, ist @. Kauf das bitte für morgen. Das Geld liegt auf dem Tisch. Ich koche heute Abend. Alex|* soll ~ kaufen.|Das Geld liegt unter dem Tisch.|Alex macht das Abendessen.|Check what has run out.|01
April Mai Juni Juli August|Liebe Eltern, unsere Klassenfahrt findet dieses Jahr im @ statt. Im # schreiben die Kinder viele Tests. Wir schlafen zwei Nächte in einem kleinen Hotel. Sie bekommen nächste Woche einen Brief mit den Preisen. Frau Beck|Die Kinder fahren im ~ weg.|Die Kinder bleiben über Nacht.|Im Brief von nächster Woche steht der Preis.|The test month differs from the trip month.|11
2 3 4 5 6|Hallo *, bitte komm heute in den Raum @. In Raum # ist eine andere Gruppe. Wir lernen zuerst zusammen und gehen später in die Mensa. Hast du noch mein Wörterbuch? Bring es bitte mit. Chris|Die Gruppe trifft sich in Raum ~.|Die Gruppe geht zuerst essen.|* soll ein Buch mitbringen.|Study comes before lunch.|01
Montag Dienstag Mittwoch Donnerstag Freitag|Guten Tag, Ihr Hund kann am @ zur Untersuchung kommen. Am # ist die Praxis geschlossen. Geben Sie ihm bitte am Morgen nichts zu essen. Wasser darf er trinken. Ihr Praxisteam|Der Termin ist am ~.|Der Hund darf morgens trinken.|Der Hund soll vorher frühstücken.|Water is allowed before the visit.|10
12 14 15 16 17|Hallo *, mein Flug kommt um @ Uhr an. Du musst mich nicht abholen. Ich fahre mit dem Bus ins Zentrum. Wir sehen uns dann im Hotel. Bitte warte dort auf mich. Viele Grüße, Mika|Mika landet um ~ Uhr.|* soll zum Flughafen kommen.|Mika nimmt den Bus.|They meet at the hotel.|01
20 25 30 35 40|Liebe Gäste, für unser Abendessen zahlen Erwachsene @ Euro. Getränke kosten extra. Kinder unter sechs Jahren essen kostenlos. Reservieren Sie bitte bis Mittwoch telefonisch einen Tisch. Ihr Team vom Restaurant Rose|Eine erwachsene Person zahlt fürs Essen ~ Euro.|Ein Kind mit fünf Jahren bezahlt nichts fürs Essen.|Getränke sind im Preis dabei.|Drinks cost extra.|10
Spanisch Deutsch Englisch Italienisch Französisch|Hallo *, ich lerne jetzt @ an der Volkshochschule. Der Kurs für # war schon voll. Ich habe zweimal die Woche Unterricht, immer abends. Am Samstag möchte ich mit dir lernen. Hast du Zeit? Sam|Sam besucht einen Kurs für ~.|Der Unterricht ist vormittags.|Sam möchte am Wochenende zusammen lernen.|Classes are in the evening.|01
Januar Februar März April Mai|Liebe Nachbarn, wir ziehen im @ aus. Die neue Wohnung haben wir schon gesehen. Wir verkaufen unseren großen Tisch und vier Stühle. Das Bett verschenken wir. Bei Interesse kommen Sie einfach am Sonntag vorbei. Familie Roth|Die Familie zieht im ~ um.|Das Bett kostet nichts.|Alle Möbel sind kostenlos.|Verschenken means to give away.|10
8 9 10 11 12|Guten Tag, Ihr neuer Ausweis ist fertig. Sie können ihn morgen ab @ Uhr im Rathaus abholen. Bringen Sie den alten Ausweis mit. Einen Termin brauchen Sie dafür nicht. Ihr Bürgerbüro|Die Abholung beginnt um ~ Uhr.|Man muss vorher einen Termin machen.|Man braucht den alten Ausweis.|No appointment is needed.|01
Montag Dienstag Mittwoch Donnerstag Freitag|Hallo *, der Chor singt diese Woche am @ in der Kirche. Am # ist nur die Probe in der Schule. Der Eintritt ist frei. Komm doch mit deiner Schwester! Viele Grüße, Toni|Das Konzert ist am ~.|Das Konzert kostet nichts.|Die Probe ist in der Kirche.|The rehearsal is at school.|10
3 4 5 6 7|Hallo *, für die Wanderung haben sich @ Personen angemeldet. Ich bringe für alle Brötchen mit. Wir gehen auch bei Regen, also vergiss die Jacke nicht. Bitte lass deinen Hund zu Hause. Robin|~ Personen möchten mitwandern.|Bei Regen bleiben alle zu Hause.|Der Hund darf nicht mitkommen.|The hike goes ahead in the rain.|01
`);
letters.forEach(([options,body,a,b,c,en,key],i)=>{
  for (let j=0;j<3;j++) {
    const v=values(options,i,j);
    const name=names[(i*3+j)%names.length];
    const truth=(i+j)%2===0;
    const render=s=>fill(s,v,name,truth);
    const family="x-l1-"+i;
    const statements=[{s:render(a),answer:truth},{s:render(b),answer:key[0]==="1"},{s:render(c),answer:key[1]==="1"}];
    if((i+j)%3===1 || (i+j)%3===2 && i%2) statements.splice(j%2+1,1);
    banks.lesen1.push({id:family+"-"+j,family,kind:"Nachricht",text:render(body),statements,en});
  }
});

const ads = rows(`
Montag Dienstag Mittwoch Donnerstag Freitag|Sie möchten am @ zum Friseur.|Salon|Waschen und Schneiden. Nur am ~ ohne Termin, sonst geschlossen.|Check the only opening day.
7 8 9 10 11|Sie brauchen einen gemeinsamen Tisch für @ Personen.|Gasthaus|Unser größter Tisch hat Platz für ~ Personen. Kleine Tische kann man nicht zusammenstellen.|Look for enough seats at one table.
Berlin Bonn Leipzig Dresden Köln|Sie möchten direkt von Hamburg nach @ fahren.|Reisebus|Täglich ab Hamburg ohne Halt nach ~ und zurück. Keine anderen Ziele.|The bus is direct.
Deutsch Englisch Italienisch Spanisch Französisch|Sie möchten diesen Sommer für den Urlaub @ lernen.|Sprachschule|Neu im Sommerprogramm. ~ für Anfänger, zweimal pro Woche. Weitere Kurse erst im Herbst.|Match the language for the summer course.
40 50 60 70 80|Sie möchten höchstens @ Euro für eine Nacht ausgeben.|Hotel|Einzelzimmer ab ~ Euro pro Nacht. Alle Zimmer mit Dusche, Frühstück extra.|Höchstens means at most.
9 10 11 12 13|Sie sind um @ Uhr am Bahnhof und möchten sofort ein Fahrrad mieten.|Radstation|Fahrräder und Helme direkt am Bahnhof. Täglich von ~ bis 20 Uhr geöffnet.|Compare the opening time with your arrival.
Montag Dienstag Mittwoch Donnerstag Freitag|Sie suchen für @ eine Betreuung für Ihre Tochter.|Kinderclub|Spiele und Basteln für Kinder. Nur am ~ von 14 bis 17 Uhr. Bitte anmelden.|Only one weekday is offered.
Klavier/Gitarre/Geige/Flöte/Trompete|Sie möchten privat @ lernen.|Musikstudio|Einzelunterricht für ~ bei Ihnen zu Hause. Ich unterrichte nur dieses Instrument.|Look for private lessons on the right instrument.
Mai Juni Juli August September|Sie brauchen für den ganzen Monat @ ein möbliertes Zimmer.|Wohnen auf Zeit|Ein Zimmer mit Bett und Schreibtisch frei. Nur im ~. Küche und Bad für alle.|Check the one available month.
8 9 10 11 12|Sie suchen einen Schwimmkurs für Ihren Sohn. Er ist @ Jahre alt.|Wassersport|Schwimmen für Kinder ab ~ Jahren. Samstags im Hallenbad. Anmeldung per E-Mail.|Ab gives the minimum age.
Katzen/Hunde/Kaninchen/Vögel/Fische|Sie fahren weg. Jemand soll sich um Ihre @ kümmern.|Tierhilfe|Wir kommen in Ihre Wohnung und füttern Ihre Tiere. Unser Angebot gilt nur für ~.|Match the pet species.
Montag Dienstag Mittwoch Donnerstag Freitag|Sie möchten am @ ein Paket nach Spanien schicken.|Paketshop|Pakete ins Ausland nehmen wir nur am ~ an. Pakete für Deutschland täglich.|Spain counts as international delivery.
16 17 18 19 20|Sie möchten um @ Uhr noch eine Stunde Tennis spielen.|Tennisplatz|Unsere Plätze sind täglich von 8 bis ~ Uhr geöffnet. Buchung online.|The court must stay open for a full hour.
Mathe/Deutsch/Englisch/Musik/Sport|Ihr Kind braucht Hilfe in @ nach der Schule.|Lernclub|Nachhilfe für Schüler der Klassen fünf bis sieben. Momentan nur ~. Noch drei Plätze frei.|Match the school subject.
München/Hannover/Kiel/Bremen/Rostock|Sie suchen eine kleine Wohnung in @.|Immobilien|Wir vermieten Wohnungen mit ein oder zwei Zimmern. Unser Büro hat nur Angebote in ~.|Check the city where the flats are available.
Brot/Käse/Kaffee/Tee/Reis|Sie möchten @ nach Hause bestellen.|Lebensmittel|Heute im Angebot mit Lieferung nach Hause. Nur ~. Alle anderen Produkte zum Abholen.|Only one product can be delivered.
Samstag/Sonntag/Freitag/Montag/Dienstag|Sie möchten am @ eine Stadtführung auf Englisch machen.|Stadttour|Jeden Tag Führungen auf Deutsch. Nur am ~ auch auf Englisch. Start am Rathaus.|The English tour runs on one day.
`);
const alternativeAds = [
  "Wir schneiden nur am ~. Termine gibt es auch für Kinder.",
  "Geburtstag oder Familienessen? Tische für bis zu ~ Gäste. Größere Gruppen sitzen getrennt.",
  "Ohne Umsteigen ab Hamburg. Unser einziger Bus fährt morgens um sieben nach ~.",
  "Im Juli gibt es nur einen Kurs. Lernen Sie ~ am Strand! Auch ohne Vorkenntnisse.",
  "Sommerpreis für ein Zimmer pro Nacht inklusive Frühstück ab ~ Euro. Jetzt anrufen!",
  "Ab ~ Uhr Räder günstig leihen. Sie finden uns am Bahnhof direkt vor Gleis 1.",
  "Nur am ~ haben wir noch Plätze für Kinder jeden Alters. Auch mit Mittagessen.",
  "Unsere Lehrerin bietet Privatstunden an. Unterricht nur für ~.",
  "Kleines Zimmer mit Möbeln zu vermieten. Nur vom ersten bis zum letzten Tag im ~ frei.",
  "Ihr Kind will schwimmen lernen? Mindestalter ~ Jahre. Jeden Mittwoch im Sportbad.",
  "Im Urlaub? Wir kümmern uns täglich um Ihre Tiere. Wir betreuen ausschließlich ~.",
  "Briefe und Pakete nach Europa. Wir schicken Ihre Pakete nur am ~ ins Ausland.",
  "Täglich Tennis von 10 bis ~ Uhr. Bälle und Schläger gibt es an der Kasse.",
  "Kleine Gruppen nach dem Unterricht. Nur im Fach ~ sind noch Plätze frei.",
  "Sie suchen eine Wohnung in ~? Wir haben kleine Wohnungen in allen Stadtteilen. Keine anderen Städte.",
  "Lieferservice für ~. Alle anderen Lebensmittel verkaufen wir nur im Laden.",
  "Entdecken Sie die Stadt zu Fuß! Tour in englischer Sprache ausschließlich am ~.",
];
const brands = ["Sonne","am Park","West","Mitte","am See","Nord","am Markt","Plus","City","am Tor"];
ads.forEach(([options,question,title,offer,en],i)=>{
  for(let j=0;j<5;j++){
    const v=values(options,i,j);
    let [good,bad]=v;
    const numeric=[1,4,5,9,12].includes(i);
    if(numeric){
      const high=[1,12].includes(i);
      good=String(+v[0]+(high?1:-1));
      bad=String(+v[0]+(high?-1:1));
    }
    const ad=(value,k)=>({title:title+" "+brands[k],text:(k%2?offer:alternativeAds[i]).replace("~",value)});
    const correct=ad(good,(i+2*j)%10),wrong=ad(bad,(i+2*j+3)%10);
    const family="x-l2-"+i;
    const aFirst=(i+j)%2===0;
    banks.lesen2.push({id:family+"-"+j,family,situation:question.replace("@",v[0]),
      a:aFirst?correct:wrong,b:aFirst?wrong:correct,answer:aFirst?"a":"b",en});
  }
});

const otherSigns = [
  "Eine halbe Stunde nach ~ Uhr kann man hier einkaufen.",
  "Kinder im Alter von ~ Jahren dürfen den Spielplatz benutzen.",
  "Für ~ muss man vorher einen Termin machen.",
  "Wer um ~:30 Uhr kommt, bezahlt für Kuchen nur zwei Euro.",
  "Man findet das Büro jetzt im ~. Stock.",
  "Das Schwimmbad ist am ~ geöffnet.",
  "Ein Fahrgast im Alter von ~ Jahren muss hier bezahlen.",
  "Schüler brauchen im ~ Essen von zu Hause.",
  "Für ~ Stunden parkt man hier kostenlos.",
  "Das Theaterstück fängt um ~ Uhr an.",
  "Es ist erlaubt, ~ Bücher auszuleihen.",
  "Reisende nach Mainz müssen heute auf Gleis ~ warten.",
  "Die Mensa bietet am ~ Fisch an.",
  "Wer für ~ Euro einkauft, bezahlt nichts für den Transport.",
  "Die Tür ist um ~:30 Uhr schon offen.",
  "Am ~ kann man hier keine Wäsche waschen.",
  "Für die erste Fähre muss man um ~ Uhr da sein.",
];
const signs=rows(`
Im Laden|12 13 14 15 16|Mittagspause von @ bis # Uhr. Danach bis 19 Uhr geöffnet.|Um ~:30 Uhr ist der Laden offen.|break|The shop closes for one hour.
Am Spielplatz|6 7 8 9 10|Nur für Kinder unter @ Jahren.|Ein Kind mit ~ Jahren darf hier spielen.|under|Unter excludes the age on the sign.
In der Praxis|Montag Dienstag Mittwoch Donnerstag Freitag|Am @ nur mit Termin. An allen anderen Werktagen auch ohne Anmeldung.|Am ~ brauchen Sie einen Termin.|same|Only one weekday requires an appointment.
Im Café|14 15 16 17 18|Ab @ Uhr gibt es Kuchen für zwei Euro. Vorher kostet er vier Euro.|Um ~:30 Uhr kostet der Kuchen zwei Euro.|from|The lower price starts at the stated time.
An der Tür|2 3 4 5 6|Wir sind umgezogen! Unser Büro ist jetzt im @. Stock. Der Aufzug funktioniert wieder.|Das Büro ist jetzt in der ~. Etage.|same|Stock and Etage both mean floor.
Am Bad|Montag Dienstag Mittwoch Donnerstag Freitag|Jeden Tag geöffnet, außer am @. Dann putzen wir das Bad.|Am ~ kann man hier schwimmen.|other|Außer means except.
Im Bus|5 6 7 8 9|Kinder unter @ Jahren fahren kostenlos. Alle anderen brauchen eine Fahrkarte.|Ein Kind von ~ Jahren braucht eine Fahrkarte.|fromAge|The free ride ends at the age on the sign.
In der Schule|Januar Februar März April Mai|Im @ ist die Küche geschlossen. Bitte in diesem Monat selbst Essen mitbringen.|Im ~ müssen Schüler ihr Essen mitbringen.|same|One month has no lunch service.
Am Parkplatz|2 3 4 5 6|Kostenlos parken für höchstens @ Stunden. Danach zwei Euro pro Stunde.|Wer ~ Stunden bleibt, bezahlt nichts.|max|Höchstens includes the maximum.
Am Theater|17 18 19 20 21|Einlass ab @ Uhr. Das Stück beginnt eine Stunde später.|Die Vorstellung beginnt um ~ Uhr.|after|Doors open an hour before the show.
In der Bücherei|2 3 4 5 6|Pro Person höchstens @ Bücher. Filme können Sie zusätzlich mitnehmen.|Man darf ~ Bücher auf einmal mitnehmen.|max|The limit applies to books.
Am Bahnhof|1 2 3 4 5|Der Zug nach Mainz fährt heute von Gleis @ statt von Gleis #.|Für die Fahrt nach Mainz muss man zu Gleis ~ gehen.|same|Statt signals the old platform.
In der Mensa|Montag Dienstag Mittwoch Donnerstag Freitag|Fisch gibt es nur am @. Jeden Tag gibt es ein Gericht ohne Fleisch.|Am ~ steht Fisch auf dem Plan.|same|Fish is served once a week.
Im Kaufhaus|10 15 20 25 30|Bei einem Einkauf ab @ Euro liefern wir kostenlos. Sonst kostet die Lieferung fünf Euro.|Bei einem Einkauf für ~ Euro ist die Lieferung gratis.|fromAge|The total must reach the minimum.
Am Infozentrum|9 10 11 12 13|Heute öffnen wir erst um @ Uhr. Die Tür bleibt bis dahin zu.|Um ~:30 Uhr können Besucher schon hinein.|from|Earlier visitors have to wait.
Im Wohnhaus|Montag Dienstag Mittwoch Donnerstag Freitag|Bitte am @ keine Wäsche waschen. Wir reparieren an diesem Tag die Maschinen.|Am ~ sind die Waschmaschinen außer Betrieb.|same|The machines are being repaired.
Am Schalter|8 9 10 11 12|Die erste Fähre fährt um @ Uhr. Bitte eine Stunde vor der Fahrt hier sein.|Für die erste Fahrt soll man um ~ Uhr hier sein.|before|Arrive one hour before departure.
`);
signs.forEach(([where,options,body,question,rule,en],i)=>{
  for(let j=0;j<5;j++){
    let [a,b]=values(options,i,j);
    const answer=(i+j)%2===0;
    const n=Number(a);
    const delta={break:[0,1],under:[0,-1],from:[-1,0],fromAge:[-1,0],max:[1,0],after:[0,1],before:[0,-1]}[rule];
    if(rule==="break") b=String(n+1);
    const target=delta?n+delta[Number(answer)]:answer===(rule==="same")?a:b;
    const family="x-l3-"+i;
    banks.lesen3.push({id:family+"-"+j,family,where,sign:body.replace("@",a).replace("#",b),
      statement:(banks.lesen3.some(x=>x.statement===question.replace("~",target))?otherSigns[i]:question).replace("~",target),answer,en});
  }
});
export { banks };
