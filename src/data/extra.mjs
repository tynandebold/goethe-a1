// Build-time only. Each listening row names a fact, a bank of alternatives and a
// script. @ is the answer, # and % are competing details. Variants change facts.
const rows = text => text.trim().split("\n").map(line => line.replaceAll("¶","\n").split("|"));
const dialogues = rows(`
Ab welchem Monat kann man frühestens einziehen?|Juni Juli August September Oktober|Ich suche eine Wohnung. Im Internet steht, sie ist ab # frei. Stimmt das?;Nein, der Monat stimmt nicht. Sie können ab @ einziehen.;Auch am ersten Tag?;Ja, ab dem ersten @.|Listen for the corrected move-in month.
Wie kommt Paul zur Arbeit?|mit der Bahn/mit dem Bus/mit dem Rad/zu Fuß/mit dem Auto|Paul, kommst du heute # zur Arbeit?;Nein, ich nehme heute den Bus. Und du?;Ich komme wie immer %.;Ich muss nach der Arbeit noch zum Arzt. Vielleicht können wir morgen zusammen fahren.|Paul answers the first question.
Wo liegt der Schlüssel?|im Flur/in der Küche/im Bad/auf dem Balkon/im Keller|Ich finde den Schlüssel nicht. Er ist nicht #.;Hast du schon % nachgesehen?;Ja, da ist er auch nicht.;Ach, ich weiß es wieder! Er liegt @ neben der Tür.;Danke, jetzt kann ich endlich los. Der Bus kommt gleich.|The last speaker remembers the location.
Was nimmt der Gast als Getränk?|Kaffee/Tee/Mineralwasser/Apfelsaft/Orangensaft|Möchten Sie zum Frühstück # oder %?;Geht auch @?;Natürlich. Mit dem Brötchen zusammen vier Euro.;Gut, dann nehme ich das.;Ich bringe Ihnen noch ein Glas Wasser dazu. Das kostet nichts.|The guest asks for a different drink.
Welcher Tag passt beiden?|Montag Dienstag Mittwoch Donnerstag Freitag|Gehen wir am # ins Museum?;Da ist es zu. Am % muss ich arbeiten.;Dann bleibt nur noch der Tag nach Donnerstag.;Gut, da habe ich auch Zeit.;Soll ich die Karten online kaufen? Dann müssen wir nicht so lange warten.|Both agree on the last day.
Was kostet der Mantel heute?|dreißig/vierzig/fünfzig/sechzig/siebzig|Der Mantel am Fenster kostet # Euro, richtig?;Das ist der Preis für die Hose. Der Mantel kostet heute zwanzig Euro weniger als die Hose.;Und die Jacke daneben?;Die kostet % Euro.;Gut, ich probiere erst mal den Mantel an. Haben Sie den auch in Blau?|Subtract twenty euros from the price of the trousers.
Wer bringt den Salat mit?|Hanna Tom Luis Eva Nils|Bringt # wieder den Salat mit?;Diesmal macht # die Suppe. Den Salat bringt @.;Und %?;Kauft Getränke.;Prima, dann fehlen uns nur noch die Teller und die Gläser.|Distinguish the three jobs.
Welche Farbe hat die neue Tasche?|rot blau grün schwarz gelb|Ist deine neue Tasche auch #?;Nein, die alte war #. Die neue ist @.;Ich dachte, die ist %.;Nein, so sieht sie nur auf dem Foto aus.;Die Farbe gefällt mir. Wo hast du die Tasche gekauft?|Listen for the new bag, not the old one.
Wann fährt der letzte Bus?|20 21 22 23 19|Um # Uhr beginnt unser nächster Film. Wann fährt denn der letzte Bus?;Mal sehen. Der letzte Bus fährt um @ Uhr.;Dann schaue ich lieber noch mal auf den Plan.;Gute Idee. Wir können auch ein Taxi teilen, wenn es zu spät wird.|The film time and the bus time differ.
Welches Zimmer hat Frau Klein?|12 14 16 18 20|Ich suche Frau Klein. Ist das Zimmer #?;Da sitzt Herr Wolf. Frau Klein finden Sie in Zimmer @.;Und wo ist die Küche?;Gegenüber von Zimmer %.;Vielen Dank. Dann gehe ich zuerst zu Frau Klein und hole später Kaffee.|Listen for the room assigned to Frau Klein.
Welches Geschenk bekommt die Tochter?|ein Buch/einen Ball/eine Uhr/eine Kamera/ein Spiel|Wie wäre es mit einem Geschenk für Ihre Tochter? Vielleicht #?;Das hat sie schon. Ich nehme lieber @.;Und % für Ihren Sohn?;Heute nicht, danke.;Soll ich das Geschenk einpacken? Das machen wir gern.|The father accepts only one gift.
Wo wartet der Vater?|vor der Schule/am Markt/am Bahnhof/im Park/vor der Kirche|Papa, bist du schon #?;Nein, ich warte @. Hier ist ein Platz für das Auto.;Gut, dann komme ich von der Schule gleich zu dir.;Lass dir Zeit. Ich habe ein Buch dabei und kann noch etwas lesen.|The father says where he is waiting.
Wie viele Leute essen mit?|vier fünf sechs sieben acht|Ich habe für # Personen reserviert. Stimmt das?;Nein, eine Person kommt nicht mit. Wir brauchen also einen Platz weniger. Kannst du bitte im Restaurant anrufen?;Mache ich sofort.;Danke. Und frag bitte auch, ob wir draußen sitzen können.|Use the updated party size.
Was muss man zum Kurs mitbringen?|ein Heft/ein Wörterbuch/einen Bleistift/eine Schere/einen Kalender|Muss ich für morgen # kaufen?;Nein, das haben wir hier. Sie brauchen nur @.;Gut, das habe ich zu Hause.;Dann bringen Sie es einfach mit. Wir treffen uns um neun im Kursraum.|Only one item is required.
Wann hat der Arzt Zeit?|9 10 11 14 15|Kann ich morgen um # Uhr kommen?;Da ist der Arzt nicht im Haus. Um drei Uhr nachmittags ist noch ein Termin frei.;Gut, den nehme ich. Vielen Dank.;Bitte vergessen Sie Ihre Karte nicht und kommen Sie zehn Minuten früher.|The patient accepts the available appointment.
Für welche Stadt ist die Fahrkarte?|Kiel Bonn Bremen Leipzig Dresden|Eine Fahrkarte nach #?;Nein, nach @. In # wohnt mein Bruder.;Hin und zurück?;Nur hin, bitte.;Möchten Sie einen Platz am Fenster? Im ersten Wagen ist noch etwas frei.|The brother lives in a different city.
Wo gibt es heute Kuchen?|im Garten/im Büro/in der Küche/im Hof/im Café|Essen wir den Kuchen wieder #?;Da ist heute kein Platz. Wir essen @.;Und wo sind die Kinder?;Die spielen %.;Ruf sie bitte. Der Kuchen ist schon auf dem Tisch.|The children are somewhere else.
Welche Größe braucht der Kunde?|38 40 42 44 46|Probieren Sie doch mal Größe #.;Die habe ich gerade an. Ich brauche zweiundvierzig.;Einen Moment, ich schaue im Lager nach.;Danke. Ich warte hier bei den Schuhen. Die möchte ich auch noch probieren.|Listen for the size requested.
Wann beginnt die Musik?|16 17 18 19 20|Auf meiner Karte steht # Uhr. Ist das richtig?;Die Uhrzeit hat sich geändert. Die Musik beginnt jetzt eine Stunde früher.;Gut, dass ich frage!;Sie können aber schon vorher kommen und im Garten etwas trinken.|Use the revised concert time.
Wie viele Nächte bleibt der Gast?|zwei drei vier fünf sechs|Bleiben Sie # Nächte?;Nein, diesmal bleibe ich doppelt so lange.;Und Sie reisen allein?;Ja, genau.;Wir haben noch ein Zimmer mit Bad. Das Frühstück kostet zehn Euro extra.|The guest corrects the number of nights.
Was ist kaputt?|der Herd/der Fernseher/der Computer/der Kühlschrank/der Drucker|Warum ist der Techniker hier? Ist # schon wieder kaputt?;Nein, # funktioniert gut. Aber @ geht seit gestern nicht mehr.;Hoffentlich kann er helfen.;Ja, er hat das passende Teil dabei. Morgen geht bestimmt wieder alles.|Listen for what stopped working yesterday.
Wer holt die Kinder ab?|Oma/Opa/Tante Vera/Onkel Jan/Tante Lisa|Kann # die Kinder heute abholen?;Nein, # ist krank. Aber @ hat Zeit und holt sie ab.;Gut, ich sage es den Kindern.;Danke. Die Schultaschen können sie morgen früh bei uns abholen.|One relative is ill.
Was bestellt der Gast zum Essen?|eine Suppe/einen Salat/eine Pizza/ein Schnitzel/ein Käsebrot|Heute gibt es # und % im Angebot.;Für mich bitte @.;Möchten Sie auch etwas trinken?;Nur ein Glas Wasser.;Das Wasser bringe ich sofort. Das Essen dauert noch ungefähr zehn Minuten.|The customer orders his own choice.
Wo findet der Deutschunterricht statt?|im Rathaus/in der Schule/in der Bibliothek/im Hotel/im Jugendzentrum|Ist der Deutschkurs noch #?;Seit März lernen wir @. Nur der Englischkurs ist noch #.;Danke, dann gehe ich gleich dorthin.;Warte kurz, wir können zusammen gehen. Ich muss nur noch mein Buch holen.|The English course stayed at the old location.
Was spielt Leo jetzt?|Tennis Fußball Volleyball Basketball Handball|Leo, spielst du noch #?;Nein, ich spiele jetzt @. Meine Schwester spielt noch #.;Und wie oft trainierst du?;Zweimal pro Woche.;Und im Sommer?;Dann spielen wir auch am Wochenende draußen im Park.|Distinguish his sport from his sister’s.
Wie hoch ist die Miete jetzt?|450 500 550 600 650|Zahlst du immer noch # Euro Miete?;Nein, seit Januar zahle ich @ Euro. Strom kommt noch dazu.;Das ist ja viel Geld.;Ja, aber dafür habe ich jetzt ein eigenes Bad und einen Balkon.|The current rent excludes electricity.
Welches Obst fehlt noch?|Äpfel Birnen Bananen Orangen Trauben|Wir haben noch # und %. Kauf bitte @.;Wie viel denn?;Ein Kilo reicht, danke.;Gut, ich hole auch noch Milch. Sollen wir heute Abend einen Obstsalat machen?|Two kinds of fruit are already at home.
Welche Linie fährt zum Krankenhaus?|3 5 7 8 9|Fährt die Linie # zum Krankenhaus?;Nein, die fährt zur Universität. Nehmen Sie die Linie @.;Muss ich umsteigen?;Nein, Sie können sitzen bleiben.;Vielen Dank. Ich kenne mich hier noch nicht so gut aus.|Take the direct line to the hospital.
An welche Hausnummer gehen die Blumen?|13 30 33 31 23|Die Blumen kommen morgen. Wohin genau?;In die Rosenstraße, Nummer @.;Habe ich das richtig verstanden, Nummer #?;Nein, @. Ich schreibe es Ihnen auf.;Danke, dann finde ich das Haus bestimmt. In welchem Stock wohnen Sie?|The woman repeats her house number.
Welches Fach unterrichtet Herr Klein?|Mathematik Musik Deutsch Englisch Sport|Herr Klein, unterrichten Sie hier #?;Nein, das macht Frau Meier. Ich unterrichte @.;Und wer unterrichtet %?;Herr Braun.;Den kenne ich schon. Ich bin neu hier und suche noch das Lehrerzimmer.|Listen for the man's own subject.
Wo ist die Katze jetzt?|unter dem Tisch/auf dem Bett/am Fenster/auf dem Sofa/hinter der Tür|Schau mal, die Katze schläft #.;Da war sie vorhin. Jetzt sitzt sie @.;Ach ja, jetzt sehe ich sie auch.;Mach doch ein Foto für die Kinder. Die freuen sich bestimmt.|The cat has moved.
Was macht Tim zuerst?|einkaufen/kochen/aufräumen/telefonieren/arbeiten|Tim, kannst du gleich #?;Ich muss erst das Mittagessen machen. Danach kann ich #.;Gut, dann warte ich noch.;Danke. Danach haben wir noch eine Stunde Zeit bis zum Abendessen.|Making lunch comes first.
Wie spät ist es jetzt?|8 9 10 11 12|Meine Uhr zeigt # Uhr. Stimmt das?;Nein, auf meinem Handy ist es eine Stunde früher.;Ach, meine Uhr ist wohl kaputt.;Vielleicht braucht sie nur eine neue Batterie. Der Laden unten ist schon offen.|Trust the phone rather than the watch.
Was möchte der Kunde mieten?|ein Auto/ein Fahrrad/ein Boot/einen Roller/ein Motorrad|Sie wollen also # mieten?;Nein, ich hätte gern @. Geht das für einen Tag?;Ja, ich brauche nur Ihren Ausweis.;Hier, bitte. Kann ich morgen früh bezahlen, wenn ich wiederkomme?|The second speaker corrects the rental request.
`);
// Alternate conversations use the same vocabulary sets with different speakers' intentions.
const alternatives = rows(`
Ab wann ist die Wohnung frei?|Im Internet steht, die Wohnung ist ab # frei. Ist das richtig?;Nein, sie ist ab @ frei. Dann bekommen Sie auch den Schlüssel.;Gut, ich nehme die Wohnung.|In welchem Monat ist der Umzug?|Ist der Umzug im #?;Nein, der Termin ist im @. Im # haben wir keine Zeit.;Dann komme ich gern und helfe euch mit den Kisten. Ruf mich vorher an.
Wie kommt Paul heute ins Büro?|Paul, kommst du heute wieder # ins Büro? Ich möchte diesmal % kommen.;Nein, ich laufe heute ins Büro. Ich muss vorher noch meine Tochter zur Schule bringen.|Wie ist Paul heute unterwegs?|Paul, wieso bist du so spät?;Ich habe die Bahn genommen. Die hatte Verspätung. Morgen komme ich wieder #.;Ach so. Morgen fangen wir eine Stunde später an. Dann hast du mehr Zeit.
Wo ist der Schlüssel wieder aufgetaucht?|Du, ich habe den Schlüssel gefunden!;Wo denn? Wieder #?;Nein, diesmal @, gleich neben der Tasche.;Super, dann brauchen wir keinen neuen Schlüssel. Gib ihn bitte gleich Papa.|Wo war der Schlüssel zuletzt?|War der Schlüssel # oder %?;Weder noch. Ich habe ihn @ gesehen.;Dann schaue ich da gleich nach. Bleib bitte hier und pass auf die Kinder auf.
Welches Getränk wird bestellt?|Noch einen Wunsch?;Einen Moment. Was kostet @?;Zwei Euro.;Gut, einmal @, bitte.;Kommt sofort. Nehmen Sie das Getränk mit oder bleiben Sie hier?|Was möchte der Gast jetzt trinken?|Vielleicht etwas Kaltes?;Ich hätte gern @. Von # bekomme ich Bauchschmerzen.;Gut, dann bringe ich das gleich. Möchten Sie dazu ein Stück Kuchen?
Wann gehen die beiden essen?|Am # gibt es Fisch. Hast du Zeit?;Nein, aber einen Tag vorher. Dann gibt es Pizza.;Prima, ich reserviere für den Tag vor Mittwoch.;Bitte am Fenster, wenn es geht. Da ist es nicht so laut.|An welchem Tag sehen sie sich?|Ich bin nur am @ in der Stadt.;Gut, dann treffen wir uns an dem Tag. Am # kann ich auch nicht.;Prima. Wir könnten uns gleich nach der Arbeit im Café am Markt treffen.
Wie viel kostet der erste Mantel?|Der Mantel hier hat hundert Euro gekostet. Heute zahlen Sie nur die Hälfte.;Und der dort?;# Euro.;Dann nehme ich den ersten.;Eine gute Wahl. Möchten Sie eine Tüte oder haben Sie eine dabei?|Wie teuer ist der blaue Mantel?|Der rote Mantel kostet # Euro, der blaue @ Euro.;Und der schwarze?;Den haben wir nicht mehr.;Schade. Ich überlege noch ein bisschen und komme später mit meiner Schwester wieder.
Wer hat den Salat gemacht?|Ist der Salat von #?;Nein, @ hat ihn heute Morgen gemacht. # hat das Brot gebacken.;Lecker! Kann ich das Rezept haben? Am Sonntag bekommen wir auch Besuch.|Wer kauft den Salat?|@ ist gerade im Supermarkt. Soll ich wegen des Salats anrufen?;Nein, @ kauft ihn schon. # bringt das Brot mit.;Prima. Dann bringe ich noch etwas zu trinken mit. Wie viele Leute kommen denn?
Welche Farbe hat die verlorene Tasche?|Meine Tasche ist weg!;Ist es die hier? Die ist #.;Nein, meine ist @.;Hat sie einen langen Gurt? Dann schauen wir noch einmal hinten im Büro nach.|Welche Farbe hat die Tasche mit den kleinen Taschen vorne?|Ihre Tasche ist #, oder?;Nein, meine ist @ und hat zwei kleine Taschen vorne.;Einen Moment, ich schaue im Schrank nach. Wann haben Sie die Tasche verloren?
Um wie viel Uhr ist die letzte Abfahrt?|Für den Bus um % Uhr gibt es keine Karten mehr.;Und wann fährt der letzte Bus heute?;Um @ Uhr. Der Bus um # Uhr fährt nur am Sonntag. Heute ist Samstag.|Wann fährt der letzte Bus zum See?|Zum See fährt jetzt nur noch ein Bus. Um @ Uhr.;Und um # Uhr?;Der fährt zum Sportplatz.;Gut, dann muss ich mich beeilen. Ich habe noch keine Fahrkarte für die Rückfahrt.
In welchem Raum ist Frau Klein heute?|Frau Klein ist heute nicht in Zimmer #.;Ist sie in der Pause?;Nein, sie arbeitet heute in Raum @.;Prima, ich muss ihr noch ein paar Briefe geben. Ist der Raum hier oben?|Wo finde ich Frau Klein?|Ich suche Frau Klein.;Hier ist Zimmer %. Gehen Sie zu Nummer @, da sitzt sie.;Vielen Dank. Ich habe einen Termin bei ihr und bin schon etwas spät dran.
Was bekommt die Tochter zum Geburtstag?|Hast du schon ein Geburtstagsgeschenk für deine Tochter?;Ja, @. Sie hat sich das schon lange gewünscht.;Und #?;Vielleicht zu Weihnachten.;Gut, ich sage es den anderen. Dann bekommt sie das Geschenk nicht zweimal.|Was schenkt der Vater seiner Tochter?|Was darf es sein?;Für meinen Sohn habe ich #. Für meine Tochter nehme ich @.;Gern, ich packe beides ein.;Danke. Bitte in zwei verschiedene Farben, damit ich die Geschenke später nicht verwechsle.
Wo ist der Vater jetzt?|Papa, ich stehe #. Wo bist du?;Noch @. Ich bin in zehn Minuten bei dir.;Gut, ich warte hier. Wir können dann zusammen etwas essen gehen.|Wo soll das Kind seinen Vater treffen?|Papa, soll ich # auf dich warten?;Komm bitte zu mir. Ich stehe @ und kann hier nicht lange bleiben.;In Ordnung. Ich hole noch schnell meinen Rucksack aus der Klasse und komme gleich.
Für wie viele Personen ist der Tisch?|Ist das der Tisch für # Personen?;Nein, hier ist Platz für doppelt so viele Leute.;Danke für die Auskunft.;Gern. Soll ich Ihnen auch gleich die Karte mit den Getränken bringen?|Wie viele Gäste sind da?|Sind heute wirklich # Gäste da?;Nein, nur @. Ich habe eben alle gezählt.;Gut, dann haben wir genug zu essen. Kannst du bitte noch den Tisch decken?
Was fehlt noch für den Kurs?|Ich habe schon #. Was fehlt mir noch für den Kurs?;Nur @. Das bekommen Sie unten im Laden.;Danke. Ist der Laden jetzt noch offen oder macht er schon Mittagspause?|Was soll es für die Schule sein?|Ich suche @ für die Schule.;Hier bitte. Sonst noch etwas?;Nein, # habe ich schon.;Gut, dann sind das drei Euro. Möchten Sie auch eine kleine Tüte dazu?
Wann ist die Untersuchung?|Ich brauche einen Termin vor der Arbeit.;Das geht um zehn Uhr. Sonst ist nichts mehr frei.;Gut, dann bin ich eine Stunde vor elf da.;Bitte bringen Sie die Bilder vom letzten Besuch mit. Die braucht der Arzt noch.|Welcher Termin ist noch frei?|Sie können heute um @ Uhr kommen.;Und um # Uhr?;Da ist der Arzt nicht da.;Dann nehme ich den ersten Termin.;Gut. Melden Sie sich bitte vorne an der Tür. Dort wartet meine Kollegin.
Was ist das Ziel der Reise?|Sie fahren über #?;Ja, aber ich bleibe im Zug bis @. Dort holt mein Freund mich ab.;Dann sitzen wir ja noch eine Weile zusammen. Möchten Sie einen Kaffee trinken?|Wo endet die Reise?|Steigen Sie auch in # aus?;Nein, ich bleibe bis @ sitzen.;Dann haben Sie ja noch Zeit. Der Zug hat heute zehn Minuten Verspätung.
Wohin soll der Kuchen gebracht werden?|Wir sitzen alle @. Kommst du mit dem Kuchen?;Ja, sofort. Ich dachte, ihr seid #.;Gut, wir warten auf dich. Den Kaffee habe ich gerade fertig gemacht.|Wo steht der Kuchen?|Ist der Kuchen noch #?;Nein, ich habe ihn @ auf den Tisch gestellt.;Dann hole ich ihn gleich. Die Gäste sind schon da und freuen sich aufs Essen.
Welche Größe passt besser?|Und wie sitzt die Hose in Größe #?;Nicht gut. Die andere passt besser.;Das ist Größe @.;Prima, die nehme ich. Kann ich gleich hier bezahlen oder muss ich nach vorne?|Welche Größe soll das Geschäft bestellen?|Wir haben nur noch Größe %.;Können Sie mir Größe @ bestellen?;Ja, die ist morgen da.;Dann komme ich nach der Arbeit vorbei. Legen Sie sie bitte für mich zurück.
Um wie viel Uhr spielt die Band?|Wann spielt ihr heute?;Um @ Uhr. Um # Uhr spielt eine andere Gruppe.;Dann höre ich mir beide Gruppen an. Gibt es an der Kasse noch Karten?|Wann beginnt das Konzert heute?|Die Probe ist um % Uhr, stimmt das?;Ja, und um @ Uhr beginnt das Konzert. Die Zeit auf der alten Karte stimmt nicht mehr.;Danke, dann komme ich direkt nach der Arbeit. Wo bekommt man noch Karten?
Für wie viele Nächte bucht der Gast?|Ein Zimmer für # Nächte?;Das war im letzten Monat. Heute möchte ich @ Nächte bleiben.;Gut, dann gebe ich Ihnen wieder das Zimmer mit dem schönen Blick aufs Meer.|Für wie viele Nächte bleibt der Gast im Hotel?|Wie lange bleiben Sie in der Stadt?;Im Hotel bleibe ich @ Nächte. Dann noch # Nächte bei Freunden.;Schön. Wenn Sie möchten, können Sie den Koffer am letzten Tag hier lassen.
Welches Gerät funktioniert nicht?|Können Sie heute noch kommen? Bei uns ist @ kaputt.;Schon wieder?;Nein, beim letzten Mal war es #.;Stimmt, jetzt weiß ich es wieder. Ich kann nach dem Mittagessen bei Ihnen sein.|Was muss man reparieren?|@ geht nicht mehr. Was kostet die Reparatur?;Das muss ich erst sehen. Ist # auch kaputt?;Nein.;Gut, dann schaue ich mir nur das eine Gerät an. Das dauert etwa eine Stunde.
Wer kommt heute zur Schule?|Die Kinder warten noch. Wo ist #?;Heute kommt @ zur Schule. # kommt morgen.;Dann sage ich den Kindern Bescheid. Sie sollen noch kurz vor der Tür warten.|Wer fährt die Kinder nach Hause?|Holt # uns ab?;Nein, @ fährt euch heim. Ich habe gerade angerufen.;Gut, wir warten auf dem Schulhof. Hier vor dem Eingang steht schon ein großer Bus.
Was bestellt der Gast am Ende?|Ich habe nur eine kurze Mittagspause. Haben Sie heute #?;Nein, aber @ und %. Beides ist gleich fertig.;Dann bitte @. Und ein Glas Wasser dazu.|Was nimmt Ben zum Mittagessen?|Ich nehme #. Und du, Ben?;Für mich @, bitte. Ich habe großen Hunger.;Gut, dann bestellen wir zusammen. Ich frage noch kurz nach dem Preis für das Menü.
Wo lernt die Gruppe Deutsch?|Treffen wir uns zum Deutschlernen #?;Dort ist heute kein Platz. Wir lernen @.;Soll ich den anderen schreiben? Sie kennen den neuen Ort vielleicht noch nicht.|Wo ist heute der Sprachkurs?|Ist der Kurs wieder %?;Nur am Mittwoch. Heute sind wir @.;Alles klar. Dann brauche ich heute etwas länger. Könnt ihr fünf Minuten auf mich warten?
Was spielt Max am Samstag?|Max, am Samstag spiele ich #. Kommst du mit?;Nein, da spiele ich @ mit meinem Bruder.;Schade, ich wollte danach noch mit dir ins Kino gehen. Hast du abends Zeit?|Welche Sportart lernt Jan?|Jan, spielst du immer noch #?;Ja, und jetzt lerne ich auch @. Das macht Spaß.;Wo trainierst du denn? Ich suche auch noch einen Verein hier in der Nähe.
Was kostet das Zimmer mit Balkon im Monat?|Das Zimmer mit Balkon kostet @ Euro pro Monat.;Und das nebenan?;Das kostet # Euro. Es hat keinen Balkon, aber ein großes Fenster zum Garten.|Wie hoch ist die Miete ohne Strom?|Wie viel zahlst du ohne Strom?;Genau @ Euro. In der alten Wohnung waren es # Euro.;Und wie viel kommt noch für Strom dazu? Ich suche auch gerade eine neue Wohnung.
Was hat Leo auf dem Markt gekauft?|Leo, hast du auf dem Markt # gekauft?;Nein, ich habe nur @ gekauft. # waren zu teuer.;Dann machen wir heute eben einen kleinen Obstsalat. Für uns beide reicht das bestimmt.|Von welchem Obst möchte der Kunde ein Kilo?|Wir haben heute # im Angebot.;Ich esse lieber @. Davon bitte ein Kilo.;Sehr gern. Möchten Sie noch etwas für die Kinder? Die Erdbeeren sind heute besonders gut.
Mit welcher Linie kommt man zur Klinik?|Ich muss zur Klinik. Bin ich hier richtig?;Nein, das ist die Linie #. Die Linie @ fährt direkt zur Klinik. Sie hält da vorne.;Super, dann schaffe ich meinen Termin noch. Vielen Dank für Ihre Hilfe!|Welche Linie hält direkt vor dem Krankenhaus?|Hält diese Bahn am Krankenhaus?;Nur die Linie @. Mit der Linie # müssen Sie noch zehn Minuten laufen.;Dann warte ich lieber noch ein bisschen. Mein Fuß tut mir heute so weh.
Welche Hausnummer stimmt?|Ich wohne in der Lindenstraße @.;Lindenstraße #?;Die Straße stimmt, aber die Nummer ist @.;Entschuldigung, das ändere ich gleich. Kommt Ihr Name auch an die Tür?|Welche Hausnummer steht im Brief?|Auf dem Brief steht Hausnummer @. Ist das richtig?;Nein, ich wohne in Nummer #.;Gut, dann schreibe ich die Adresse noch einmal auf den Brief. Danke für die Hilfe.
Was unterrichtet der neue Lehrer?|Unterrichten Sie als neuer Lehrer #?;Nein. Ich unterrichte @ und gebe am Samstag einen Fotokurs.;Das klingt interessant. Können auch Eltern mitmachen? Ich habe eine neue Kamera.|Welches Fach hat die Klasse am Montag?|Unterrichten Sie unsere Klasse am Montag in #?;Das unterrichte ich am Dienstag. Montags gebe ich nur @.;Gut, dann bringe ich am Montag die richtigen Bücher mit. Vielen Dank für die Information.
Wo schläft die Katze?|Ist die Katze schon wach?;Nein, sie schläft noch @. Der Hund sitzt #.;Dann lassen wir die beiden noch ein bisschen allein. Ich hole später das Futter.|Wo war die Katze, als man sie gefunden hat?|War die Katze wieder #?;Nein, ich habe sie @ gefunden. Da war es warm.;Wie gut, dass du sie gefunden hast! Die Kinder haben sie schon überall gesucht.
Was will Tom vor dem Essen noch machen?|Tom, willst du vor dem Essen noch #?;Nein, ich will nur kurz meine Mutter anrufen. Einkaufen kann ich später.;Dann mache ich schon mal den Tisch fertig. Das Essen ist gleich da.|Was hat Paul als Nächstes vor?|Paul, was machst du jetzt?;Ich möchte gleich im Supermarkt Brot und Milch kaufen. Morgen muss ich dann #.;Gut, dann rufe ich dich später noch einmal an. Wann passt es dir am besten?
Welche Uhrzeit zeigt das Handy?|Meine Uhr geht falsch. Ist es schon # Uhr?;Nein, laut meinem Handy ist es schon Mittag, genau zwölf Uhr.;Danke, dann habe ich noch Zeit für ein Frühstück. Mein Zug fährt erst in einer Stunde.|Wann treffen sie sich?|Auf meinem Zettel steht # Uhr.;Das war gestern. Heute treffen wir uns um @ Uhr.;Richtig, jetzt sehe ich es auch im Kalender. Wollen wir uns wieder am Bahnhof treffen?
Was möchte der Kunde am Wochenende mieten?|Brauchen Sie für das Wochenende wieder #?;Nein, diesmal leihe ich mir @ aus.;Gern. Bringen Sie es bitte am Montag vor neun zurück. Danach ist es wieder reserviert.|Was möchte der Kunde für zwei Tage haben?|Für einen Tag kostet # zehn Euro.;Und @? Das brauche ich für zwei Tage.;Das kostet dann zusammen dreißig Euro. Sie können es am Abend zurückbringen.
`);

const announcements = rows(`
Im Zug|Hamburg Kiel Lübeck Schwerin Bremen|Achtung, liebe Fahrgäste! Dieser Zug endet heute in @. Wer weiter nach # möchte, nimmt dort bitte den Bus. Die Fahrkarten gelten auch im Bus. Die Busse stehen direkt vor dem Bahnhof auf der linken Seite.|Der Zug fährt heute bis nach ~.|Check where the train service ends.
Im Kaufhaus|Schuhe/Hosen/Hemden/Kleider/Taschen|Nur heute bekommen Sie alle @ zum halben Preis. Für # gilt das Angebot erst ab morgen. Wir schließen um acht Uhr. Unsere Mitarbeiter helfen Ihnen gern im ersten Stock neben der Rolltreppe.|Heute kosten ~ nur die Hälfte.|The second offer starts tomorrow.
Am Flughafen|Rom Paris Wien Madrid Oslo|Der Flug nach # startet pünktlich. Die Gäste nach @ warten bitte noch am Ausgang. Ihr Flug hat eine Stunde Verspätung. Bitte bleiben Sie in der Nähe. Wir melden uns in einer halben Stunde wieder.|Der Flug nach ~ startet später.|One flight is on time.
In der Bibliothek|Montag Dienstag Mittwoch Donnerstag Freitag|Wegen neuer Möbel bleibt die Bibliothek am @ geschlossen. Am # sind wir wie immer bis achtzehn Uhr für Sie da. Bücher können Sie jederzeit am Eingang in den blauen Kasten legen.|Am ~ ist die Bibliothek zu.|Geschlossen means closed.
Im Schwimmbad|Gruppe A/Gruppe B/Gruppe C/Gruppe D/Gruppe E|Der große Raum neben der Kasse ist heute für @ reserviert. Für # gibt es noch freie Plätze im kleinen Raum. Bitte holen Sie Ihre Schlüssel vor dem Training bei uns ab.|~ kann heute den großen Raum benutzen.|The two groups have different rooms.
Am Bahnhof|2 4 6 8 10|Bitte zurückbleiben! Auf Gleis @ fährt der Zug nach Kassel ein. Der Zug auf Gleis # fährt nach Erfurt. Der Eingang zur ersten Klasse ist heute ganz hinten. Wir wünschen eine gute Fahrt.|Der Zug nach Kassel kommt auf Gleis ~ an.|Match the platform to Kassel.
Im Sprachzentrum|Italienisch/Englisch/Französisch/Spanisch/Deutsch|Heute ist Frau Lang krank. Der Kurs für @ fällt deshalb aus. Der Kurs für # beginnt wie immer um neun. Ihre Hausaufgaben können Sie trotzdem bis morgen im Büro abgeben.|Heute gibt es keinen Unterricht in ~.|Fällt aus means cancelled.
Im Supermarkt|Kaffee/Reis/Zucker/Käse/Tee|Liebe Kunden, leider ist heute kein # mehr da. Frischen Nachschub bekommen wir morgen. @ finden Sie jetzt neben der Kasse. Für Ihre Fragen sind wir heute bis zwanzig Uhr da.|Heute kann man hier ~ kaufen.|One product is sold out.
Im Museum|11 12 13 14 15|Die Führung um # Uhr ist schon voll. Für die Führung um @ Uhr gibt es noch Karten an der Kasse. Kinder zahlen die Hälfte. Die Ausstellung im ersten Stock können Sie auch ohne Führung besuchen.|Für die Führung um ~ Uhr sind noch Plätze frei.|Voll means fully booked.
Im Bus|am Rathaus/am Stadtpark/am Markt/am Hafen/am Theater|Liebe Fahrgäste, wegen einer Baustelle halten wir heute nicht #. Die nächste Haltestelle ist @. Dort können Sie auch umsteigen. Bitte achten Sie beim Aussteigen auf die Fahrräder neben dem Bus.|Der Bus hält heute ~.|A stop is being skipped.
Im Hotel|im Garten/im Hof/im Restaurant/auf der Terrasse/im Frühstücksraum|Guten Morgen! Heute gibt es das Frühstück @. Bitte beachten Sie, dass wir # heute nur das Abendessen anbieten. Kinder unter sechs Jahren essen bei uns am Morgen kostenlos mit.|Heute kann man ~ frühstücken.|Listen for breakfast rather than dinner.
Im Sportverein|Tennis/Yoga/Fußball/Tanzen/Volleyball|Die Gruppe für @ kommt bitte in Halle zwei. Für # treffen wir uns heute in Halle eins. Bitte die Sportschuhe nicht vergessen. Die Schlüssel für beide Hallen gibt es wie immer am Eingang.|Die Gruppe für ~ trifft sich in Halle zwei.|Match the sport to the hall.
In der Stadt|Nordstraße/Parkstraße/Gartenstraße/Bergstraße/Seestraße|Eine Nachricht für Autofahrer. Die @ ist nach dem Unfall wieder frei. Die # bleibt noch bis heute Abend gesperrt. Fahren Sie dort bitte langsam. In der Nähe ist eine Schule.|Autos dürfen jetzt durch die ~ fahren.|Wieder frei means open again.
Auf dem Markt|Tomaten/Kartoffeln/Zwiebeln/Gurken/Möhren|An unserem Stand bekommen Sie heute zwei Kilo @ für drei Euro. Bei den # kostet schon ein Kilo drei Euro. Wenn Sie möchten, bringen wir Ihnen die schweren Taschen zum Auto.|Zwei Kilo ~ kosten drei Euro.|Compare kilos for the same price.
Im Kino|eins zwei drei vier fünf|Eine Änderung für unsere Gäste. Der Kinderfilm läuft heute in Kino @. In Kino # zeigen wir den neuen Film über Berlin. Karten für beide Filme bekommen Sie noch an der Kasse im ersten Stock.|Der Kinderfilm läuft heute in Kino ~.|Choose the children's film.
In der Firma|im Büro/im Hof/im Café/im Park/im Keller|Alle neuen Mitarbeiter treffen sich bitte @ bei Frau Koch. Die Kollegen vom Verkauf bleiben noch zehn Minuten # und kommen dann dazu. Bitte bringen Sie zum Treffen auch einen Stift und etwas Papier mit.|Die neuen Kollegen sollen sich jetzt ~ treffen.|Listen for instructions to new staff.
Im Ferienlager|Baden/Wandern/Reiten/Klettern/Angeln|Wegen des Wetters ändern wir heute unser Programm. Leider ist # heute nicht möglich. Zum @ ist das Wetter aber gut genug. Wir treffen uns um zehn. Nach dem Mittagessen gibt es für alle Kinder Spiele im großen Haus.|Heute ist ~ möglich.|Only one activity can go ahead.
`);

const otherAnnouncements = `
Bitte aussteigen, wir sind jetzt in @. Dieser Zug fährt nicht weiter. Ihre Verbindung nach # wartet am Bahnhofsvorplatz. Nehmen Sie bitte den Bus mit der Nummer zwölf.
Morgen gibt es alle # zum halben Preis. Heute haben wir schon ein anderes Angebot für Sie. Für alle @ bezahlen Sie jetzt nur die Hälfte.
Für alle Fluggäste nach @ haben wir eine Nachricht. Ihr Flug startet erst in einer Stunde, also später als geplant. Der Flug nach # startet heute genau nach Plan.
Am # können Sie Bücher wie immer ab zehn Uhr abholen. Aber denken Sie bitte daran, dass wir am @ nicht öffnen. Neue Regale für die Bücher kommen ins Haus.
Heute hat # den kleinen Raum für sich. In den großen Raum darf nur @. Die Eltern können ihre Kinder um fünf Uhr wieder vor der Kasse abholen.
Hier eine Änderung für Reisende nach Kassel. Ihr Zug kommt heute nicht auf Gleis # an. Bitte gehen Sie gleich zu Gleis @. Der Zug fährt in fünf Minuten ab.
Die Teilnehmer im Kurs für # gehen jetzt bitte in Raum drei. Wer @ lernt, kann nach Hause gehen. Die Lehrerin ist krank und die nächste Stunde ist erst morgen.
Sie suchen @? Das finden Sie ab sofort hinten bei den Getränken. Leider müssen Sie für # morgen noch einmal kommen. Heute haben wir davon nichts mehr im Haus.
Sie möchten das Schloss mit einer Gruppe besuchen? Um @ Uhr können Sie noch mitkommen. Leider sind alle Karten für den Besuch um # Uhr schon verkauft. Bitte melden Sie sich am Eingang.
Wir sind gleich @. Hier können Sie in die Linie zehn umsteigen. Wenn Sie # aussteigen wollten, nehmen Sie bitte diese Linie. Unser Bus fährt heute dort vorbei, ohne zu halten.
Liebe Gäste, # gibt es heute nur Abendessen. Zum Frühstück kommen Sie bitte nach unten. Wir haben die Tische heute @ für Sie vorbereitet.
Für den Sport heute Nachmittag brauchen Sie Ihre Karte und ein Handtuch. Wir beginnen mit # in der ersten Halle. Die Gruppe für @ geht in die zweite Halle.
Bitte fahren Sie nicht in die #. Die Polizei hat die Straße geschlossen. Nehmen Sie besser die @. Dort können Sie seit heute Morgen wieder mit dem Auto fahren.
Drei Euro für ein Kilo #! Oder möchten Sie lieber @? Davon bekommen Sie für das gleiche Geld gleich zwei Kilo. Das Angebot gilt nur noch heute Vormittag.
Eltern mit Kindern gehen bitte in Kino @. Dort beginnt gleich unser Kinderfilm. In Kino # läuft heute nur ein Film für Erwachsene. Die Karten zeigen Sie bitte an der Tür.
Die Leute aus dem Verkauf kommen erst später und bleiben noch #. Frau Koch wartet jetzt @ auf alle, die heute mit der Arbeit bei uns anfangen. Bitte kommen Sie gleich zu ihr.
Liebe Kinder, # fällt heute leider aus. Aber zum @ können wir wie geplant um neun Uhr losgehen. Bitte bringt etwas zu trinken mit und vergesst eure Jacken nicht.
`.trim().split("\n");

const messages = rows(`
Womit fährt * morgen?|mit dem Zug/mit dem Bus/mit dem Auto/mit dem Rad/mit der Straßenbahn|Hallo, hier ist *. Ich fahre morgen doch nicht #, sondern @. Das geht schneller. Wir sehen uns dann gegen zehn vor dem Büro.|Sondern introduces the replacement.
An welchem Tag kommt das Paket für *?|Montag Dienstag Mittwoch Freitag Samstag|Hallo *, hier ist der Paketdienst. Wir können das Paket leider nicht wie geplant am # bringen. Es kommt am @ zwischen acht und zwölf. Bitte seien Sie zu Hause.|Listen for the new delivery day.
Was soll * mitbringen?|einen Ausweis/ein Foto/einen Stift/ein Wörterbuch/eine Fahrkarte|Guten Tag, *, hier ist die Sprachschule. Für den Ausflug brauchen Sie nur @. Sie brauchen kein Geld. Auch # können Sie zu Hause lassen. Bis morgen!|Only one item is required.
Wo soll * warten?|vor der Post/am Eingang/im Café/an der Haltestelle/vor dem Kino|Hallo *, ich komme leider etwas später. Warte bitte @ auf mich. Ich bin noch # und muss erst meine Schwester abholen. Bis gleich!|The caller and the listener are in different places.
Wann soll * zurückrufen?|9 10 11 15 16|Hallo *, ich bin es, Jonas. Um # Uhr sitze ich im Zug. Da höre ich das Handy nicht. Ruf mich bitte um @ Uhr an. Ich muss mit dir über den Urlaub sprechen.|Listen for the requested call time.
Wie viel muss * noch bezahlen?|15 20 25 30 35|Guten Tag, *, hier ist das Reisebüro. Sie haben schon # Euro für die Fahrt bezahlt. Für das Essen fehlen noch @ Euro. Bitte bringen Sie das Geld morgen mit.|Fehlen noch indicates the outstanding amount.
Was hat * in der Schule liegen lassen?|die Jacke/die Mütze/die Tasche/die Brille/die Uhr|Hallo *, Frau Weber aus der Schule hier. Ich habe gerade etwas von dir gefunden. Es ist @ mit deinem Namen. Alles andere gehört einer anderen Klasse. Bitte melde dich.|Only one item has the listener's name.
Wann beginnt die Feier bei *?|14 15 16 17 18|Hi, hier ist *. Ich habe mich auf der Einladung verschrieben. Meine Feier beginnt um @ Uhr und nicht um # Uhr. Kannst du das bitte auch Ben sagen? Danke!|The time on the invitation was wrong.
Wohin fährt * am Wochenende?|Rostock Hamburg Köln Bonn Hannover|Hallo, hier spricht *. Morgen ist schon Freitag. Am Wochenende fahre ich zu meinen Eltern nach @. Nach # fahre ich erst nächsten Monat. Kommst du mit?|Listen for this weekend.
Welche Durchwahl soll * wählen?|246 264 426 462 624|Hallo *, hier ist Frau Kunze. Mein Telefon im Büro ist kaputt. Bitte versuchen Sie es bei meiner Kollegin unter der Durchwahl @. Meine alte Durchwahl # geht im Moment nicht.|Use the colleague's number.
Was soll * heute machen?|die Blumen gießen/die Katze füttern/die Post holen/die Küche putzen/das Fenster schließen|Hallo *, danke für deine Hilfe. Kannst du bitte heute noch @? Du musst nicht #. Das mache ich selbst, wenn ich zurück bin. Bis später!|The caller keeps one job.
Für wie viele Kinder soll * Karten kaufen?|zwei drei vier fünf sechs|Hallo *, hier ist Kai. Bitte kauf für @ Kinder Karten für den Zoo. Dazu kommen noch # Erwachsene. Für die Erwachsenen habe ich schon Karten. Vielen Dank!|Separate child and adult tickets.
In welchem Monat beginnt der Kurs von *?|März April Mai Juni Juli|Hallo, hier ist *. Ich habe endlich einen Platz im Computerkurs. Mein Kurs fängt im @ an. Der Kurs im # war schon voll. Machst du auch mit?|One course was already full.
Wo kann * das Fahrrad abholen?|am Bahnhof/am Sportplatz/an der Schule/am Markt/an der Brücke|Hallo *, dein Rad ist fertig. Du kannst es heute @ abholen. Unsere kleine Werkstatt # ist diese Woche geschlossen. Ruf bitte kurz vorher an.|Listen for the open pickup location.
Was gibt es bei * zum Abendessen?|Nudeln/Reis/Fisch/Pizza/Suppe|Hi, hier ist *. Wir hatten gestern schon #. Heute Abend gibt es deshalb @. Bring bitte etwas zu trinken mit, wenn du zum Essen kommst.|Yesterday's meal differs from tonight's.
Wer besucht * heute?|Tina/Lukas/Maria/Stefan/Elif|Hallo *, ich habe gerade mit @ gesprochen. Nur @ kommt dich heute besuchen. # ist leider krank und bleibt zu Hause. Viel Spaß euch beiden!|One visitor is ill.
Welche Straße soll * nehmen?|Waldstraße/Bachstraße/Goethestraße/Ringstraße/Mühlenstraße|Guten Morgen, *, Sie wollten heute mit dem Auto kommen. Fahren Sie am besten durch die @. In der # stehen so viele Autos, da geht gar nichts. Bis nachher!|One street has a traffic jam.
`);

const shortCalls = [
  "Hallo, * hier. Für den Weg ins Büro nehme ich morgen doch nicht das Taxi. Ich fahre @. Eigentlich wollte ich # fahren. Bis bald!",
  "Guten Morgen, *, wir bringen Ihnen die Bestellung jetzt am @. Die Lieferung am # ist damit nicht mehr nötig. Bitte öffnen Sie uns die Haustür.",
  "Hallo *, hier ist das Kursbüro. Denken Sie für morgen bitte an Folgendes: @. Das müssen Sie selbst mitbringen. Wir haben alles andere hier.",
  "Grüß dich, *. Wir treffen uns @. Warte bitte dort, auch wenn ich zu spät bin. Ich komme direkt von der Arbeit.",
  "Hier ist die Praxis Roth. Guten Tag, *. Rufen Sie bitte um @ Uhr zurück. Um # Uhr geht leider niemand ans Telefon.",
  "Hallo *, ich habe die Karten für uns beide gekauft. Deine kostet @ Euro. Gib mir das Geld bitte morgen. Meine eigene Karte hat # Euro gekostet.",
  "Hallo *, du hast beim Sport etwas liegen lassen. Schau mal, ob dir etwas fehlt. Es ist @. Dein Name steht innen. Du findest sie morgen im Lehrerzimmer.",
  "Hallo, * hier. Komm bitte um @ Uhr zu meiner Feier. Dann geht es los. Wenn du helfen willst, kannst du auch vorher kommen.",
  "Hallo, * am Telefon. Ich habe gerade meine Fahrkarte nach @ gekauft. Dort bleibe ich das ganze Wochenende bei meiner Schwester. Am Montag bin ich zurück.",
  "Hi *, hier ist die Zentrale. Für deine Frage musst du direkt die Werkstatt anrufen. Die Durchwahl ist @. Unter # erreichst du nur mich.",
  "Hallo *, ich schaffe es nicht mehr. Bitte heute noch @! Morgen kann ich dann selbst #. Ich bin erst am späten Abend wieder zu Hause. Den Schlüssel hast du ja.",
  "Guten Morgen, *, denk bitte an die Karten für die Kinder. Erst waren es # Kinder, jetzt sind es @. Die Eltern zahlen vor Ort.",
  "Guten Abend, hier ist *. Mein Kurs sollte im # anfangen. Jetzt gibt es einen neuen Termin. Ich fange im @ an. Kannst du mir dein Buch leihen?",
  "Hallo *, ich habe dein Fahrrad repariert. Hol es bitte @ bei mir ab. Ich bin heute den ganzen Nachmittag da. Bis später!",
  "Hier ist *. Ich war gerade einkaufen. Zum Abendessen mache ich @. Für morgen habe ich auch schon # gekauft. Kommst du um sieben?",
  "Hi *, ich wollte dich kurz an den Besuch erinnern. @ kommt heute nach dem Mittagessen zu dir. # schafft es leider erst morgen.",
  "Hallo *, im Stadtzentrum ist heute ein Fest. Sie kommen am besten durch die @ zu uns. Die # ist für Autos gesperrt.",
];
// Final set uses independent clues. Keep the keys in sync with tests/content.mjs.
const finalCalls = `
Hi, hier ist *. Mein Auto ist noch in der Werkstatt. Aber morgen soll die Sonne scheinen. Ich nehme das Fahrrad. Gibt es bei euch einen Platz dafür?
Guten Tag, hier ist die Post. Wir haben ein Paket für *. Am Freitag sind Sie nicht zu Hause? Dann kommen wir einen Tag später. Bitte halten Sie Ihren Ausweis bereit.
Hallo *, für die Anmeldung im Rathaus brauchen wir ein Dokument mit Ihrem Namen und Ihrem Bild. Bringen Sie bitte Ihren Personalausweis mit. Das Foto allein reicht leider nicht.
Hallo *, die Schlange vor der Kasse ist sehr lang. Ich kaufe unsere Karten. Bleib du bitte direkt an der Tür, wo alle ins Kino gehen. Dort hole ich dich ab.
Hallo *, Jonas hier. Heute bin ich bis zehn beim Arzt. Kannst du mich bitte eine Stunde später zurückrufen? Vor dem Mittagessen um zwölf muss ich wieder im Büro sein.
Hallo *, die Reise kostet insgesamt fünfzig Euro. Zwanzig Euro hast du mir gestern schon gegeben. Bring mir bitte morgen den Rest in bar mit. Danke!
Hallo *, hier ist Frau Weber. Nach dem Sport lag noch deine Armbanduhr in der Halle. Sie geht wieder richtig. Ich habe sie ins Büro gebracht. Hol sie bitte morgen ab.
Hier ist *. Meine Geburtstagsfeier fängt um zwei Uhr nachmittags an. Um drei gibt es Kaffee und Kuchen. Abends wollen wir noch zusammen tanzen. Kommst du auch?
Hallo, hier ist *. Am Wochenende besuche ich meine Schwester in @. Ich nehme den Zug am Freitagabend und komme am Sonntag zurück. Die Fahrt nach # fällt aus.
Guten Tag, *, Frau Kunze hier. Für die Anmeldung nehmen Sie bitte die Durchwahl @. Ich wiederhole, @. Unter # bekommen Sie nur Informationen zu unseren Preisen.
Hallo *, die Gäste kommen schon heute Abend. Kannst du bitte in der Küche den Boden und den Herd sauber machen? Um die Blumen kümmere ich mich selbst. Danke!
Hallo *, hier ist Kai. Bitte kauf Karten für die Kinder. Meine beiden Söhne kommen mit und auch die vier Kinder von Anna. Für uns Eltern habe ich schon Karten.
Hallo, hier ist *. Ich habe mich für den Kurs angemeldet. Er beginnt einen Monat vor April. Im April haben wir schon die erste Prüfung. Hast du noch dein Buch?
Hallo *, das Fahrrad ist fertig. Ich nehme es nachher zum Fußballtraining mit. Du kannst es dort direkt am Platz abholen. Die Werkstatt am Bahnhof ist schon geschlossen.
Hallo, hier ist *. Kommst du heute Abend zum Essen? Ich mache eine Forelle mit Kartoffeln. Du isst doch gern Fisch. Die Nudeln gibt es erst morgen.
Hallo *, Maria ist leider krank. Lukas muss bis morgen arbeiten. Nur @ hat Zeit und kommt heute nach dem Mittagessen zu dir. Ich wünsche euch viel Spaß!
Guten Tag, *, die Straße am Park ist heute gesperrt. Bitte kommen Sie über die @. Auf der # ist heute Markt. Dort kommen Sie mit dem Auto nicht durch.
`.trim().split("\n");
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
      if (part===1 && i===8 && j===1) v.splice(0,3,"20","21","19");
      if (part===1 && i===18 && j===2) v.splice(0,3,"18","19","17");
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
      let pattern = variant[1];
      if (part===2 && j>=2) pattern=otherAnnouncements[i];
      if (part===3 && j%2) pattern=shortCalls[i];
      if (part===3 && j===4) pattern=finalCalls[i];
      let text = render(pattern);
      if(part===3 && i===9) text=text.replace(/\d{3}/g,num=>[...num].map(d=>({2:"zwei",4:"vier",6:"sechs"})[d]).join(", "));
      const family = "x-h"+part+"-"+i;
      let explanation=en||hint;
      if (part===2 && j>=2) explanation="Compare the announcement with the statement.";
      if ((part===1 && j) || (part===3 && (j%2 || j===4))) {
        explanation="Listen for the detail in the question. The answer is “" + v[0] + "”.";
      }
      if (part===1 && i===15 && j===1) explanation =
        "„Über " + v[1] + "“ means via " + v[1] + ". The passenger stays on the train „bis " + v[0] +
        "“ (until " + v[0] + "), where a friend will pick them up.";
      const item = {id:family+"-"+j, family, en:explanation};
      if (part===2) Object.assign(item,{place:prompt,script:text,statement:render(hint),answer:truth});
      else {
        const answer=(i+j)%3;
        const options = v.slice(1);
        options.splice(answer,0,v[0]);
        const reverse = part===1 && i===28 && j===0;
        const script = part===1 ? text.split(";").map((text,k)=>({s:Boolean(k%2)!==reverse?"m":"f",text:text[0].toUpperCase()+text.slice(1)})) : text;
        let speaker=j%2?"m":"f";
        if ([0,7,8,12,14].includes(i)) speaker=names.indexOf(name)%2?"m":"f";
        if ([4,11].includes(i) && j%2===0) speaker="m";
        if ([6,9].includes(i) && j%2===0) speaker="f";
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
Bonn Köln Berlin Kiel Bremen|Hallo *, am Freitag fahre ich nach @, nicht nach #. Ich nehme den Zug, weil mein Auto noch in der Werkstatt ist. Kannst du mich zum Bahnhof bringen? ^¶Viele Grüße¶Dani|Dani fährt nach ~.|* soll Dani zum Bahnhof bringen.|Dani fährt mit dem Auto.|The car is being repaired.|10
Montag Dienstag Mittwoch Donnerstag Freitag|Liebe Familie Winter, wir müssen den Termin für Ihre Küche ändern. Unser Mitarbeiter kommt am @ zwischen 8 und 10 Uhr. Der alte Termin am # gilt nicht mehr. Bitte räumen Sie vorher die Küche auf. ^¶Ihre Firma Koch|Der neue Termin ist am ~.|Der Mitarbeiter kommt vor Mittag.|Die Familie muss nichts vorbereiten.|The family must tidy up first.|10
9 10 11 12 13|Hallo *, ich komme morgen um @ Uhr am See an. Wir können dort ein Boot mieten. Ich bringe genug Essen für alle mit. Bring bitte genug Wasser mit. ^¶Bis morgen¶Kim|Kim kommt um ~ Uhr zum See.|* soll etwas zu trinken mitnehmen.|* muss Essen kaufen.|Kim is bringing food for two.|10
Brot Milch Käse Reis Obst|Hallo *, ich bin noch bei der Arbeit. Wir haben noch #. Was uns fehlt, ist @. Kauf das bitte für morgen. Das Geld liegt auf dem Tisch. Ich koche heute Abend. ^¶Alex|* soll ~ kaufen.|Das Geld liegt unter dem Tisch.|Alex macht das Abendessen.|Check what has run out.|01
April Mai Juni Juli August|Liebe Eltern, unsere Klassenfahrt findet dieses Jahr im @ statt. Im # schreiben die Kinder viele Tests. Wir schlafen zwei Nächte in einem kleinen Hotel. Sie bekommen nächste Woche einen Brief mit den Preisen. ^¶Frau Beck|Die Kinder fahren im ~ weg.|Die Kinder bleiben über Nacht.|Im Brief von nächster Woche steht der Preis.|The test month differs from the trip month.|11
2 3 4 5 6|Hallo *, bitte komm heute in den Raum @. In Raum # ist eine andere Gruppe. Wir lernen zuerst zusammen und gehen später in die Mensa. Hast du noch mein Wörterbuch? Bring es bitte mit. ^¶Chris|Die Gruppe trifft sich in Raum ~.|Die Gruppe geht zuerst essen.|* soll ein Buch mitbringen.|Study comes before lunch.|01
Montag Dienstag Mittwoch Donnerstag Freitag|Guten Tag, der Termin für Ihren Hund ist am @. Am # ist die Praxis geschlossen. Geben Sie ihm bitte am Morgen nichts zu essen. Wasser darf er trinken. ^¶Ihr Praxisteam|Der Termin ist am ~.|Der Hund darf morgens trinken.|Der Hund soll vorher frühstücken.|Water is allowed before the visit.|10
12 14 15 16 17|Hallo *, mein Flug kommt um @ Uhr an. Du musst mich nicht abholen. Ich fahre mit dem Bus ins Zentrum. Wir sehen uns dann im Hotel. Bitte warte dort auf mich. ^¶Viele Grüße¶Mika|Mika landet um ~ Uhr.|* soll zum Flughafen kommen.|Mika nimmt den Bus.|They meet at the hotel.|01
20 25 30 35 40|Liebe Gäste, für unser Abendessen zahlen Erwachsene @ Euro. Getränke kosten extra. Kinder unter sechs Jahren essen kostenlos. Reservieren Sie bitte bis Mittwoch telefonisch einen Tisch. ^¶Ihr Team vom Restaurant Rose|Eine erwachsene Person zahlt fürs Essen ~ Euro.|Ein Kind mit fünf Jahren bezahlt nichts fürs Essen.|Getränke sind im Preis dabei.|Drinks cost extra.|10
Spanisch Deutsch Englisch Italienisch Französisch|Hallo *, ich lerne jetzt @ an der Volkshochschule. Der Kurs für # war schon voll. Ich habe zweimal die Woche Unterricht, immer abends. Am Samstag möchte ich mit dir lernen. Hast du Zeit? ^¶Sam|Sam besucht einen Kurs für ~.|Der Unterricht ist vormittags.|Sam möchte am Wochenende zusammen lernen.|Classes are in the evening.|01
Januar Februar März April Mai|Liebe Nachbarn, wir ziehen im @ aus. Die neue Wohnung haben wir schon gesehen. Wir verkaufen unseren großen Tisch und vier Stühle. Das Bett verschenken wir. Bei Interesse kommen Sie einfach am Sonntag vorbei. ^¶Familie Roth|Die Familie zieht im ~ um.|Das Bett kostet nichts.|Alle Möbel sind kostenlos.|Verschenken means to give away.|10
8 9 10 11 12|Guten Tag, Ihr neuer Ausweis ist fertig. Sie können ihn morgen ab @ Uhr im Rathaus abholen. Bringen Sie den alten Ausweis mit. Einen Termin brauchen Sie dafür nicht. ^¶Ihr Bürgerbüro|Die Abholung beginnt um ~ Uhr.|Man muss vorher einen Termin machen.|Man braucht den alten Ausweis.|No appointment is needed.|01
Montag Dienstag Mittwoch Donnerstag Freitag|Hallo *, der Chor singt nächste Woche am @ in der Kirche. Am # in der Woche davor ist die Probe in der Schule. Der Eintritt ist frei. Komm doch mit deiner Schwester! ^¶Viele Grüße¶Toni|Das Konzert ist am ~.|Das Konzert kostet nichts.|Die Probe ist in der Kirche.|The rehearsal is at school.|10
3 4 5 6 7|Hallo *, für die Wanderung haben sich @ Personen angemeldet. Ich bringe für alle Brötchen mit. Wir gehen auch bei Regen, also vergiss die Jacke nicht. Bitte lass deinen Hund zu Hause. ^¶Robin|~ Personen möchten mitwandern.|Bei Regen bleiben alle zu Hause.|Der Hund darf nicht mitkommen.|The hike goes ahead in the rain.|01
`);
const letterDetails = rows(`
Die Bahn fährt um halb zehn. Eine Viertelstunde vorher möchte ich schon am Bahnhof sein.|+Dani möchte um Viertel nach neun am Bahnhof sein.|Mein Zug fährt von Gleis drei. Wir können vorher noch im Café am Bahnhof frühstücken.|+Dani möchte vor der Fahrt etwas essen.|Den Koffer habe ich schon gepackt. Ich muss nur noch die Fahrkarte am Bahnhof kaufen.|-Dani hat die Fahrkarte schon.
Am Nachmittag arbeitet unser Kollege schon bei einer anderen Familie. Bitte bleiben Sie deshalb am Vormittag zu Hause.|-Der Mitarbeiter kommt nach dem Mittagessen.|Wenn niemand da ist, geben Sie den Schlüssel bitte Ihrer Nachbarin. Wir holen ihn dann bei ihr ab.|+Eine Nachbarin kann den Schlüssel bekommen.|Der Besuch kostet Sie nichts. Sie müssen nur später die Rechnung für den neuen Herd bezahlen.|+Der Besuch selbst ist kostenlos.
Mein Bruder kommt auch mit. Er bringt eine große Decke für uns mit.|+Kims Bruder kommt auch zum See.|Für das Boot brauchen wir zusammen zwanzig Euro. Ich bezahle die Hälfte. Den Rest bezahlst du.|+Beide bezahlen je zehn Euro fürs Boot.|Um vier muss ich nach Hause. Vorher können wir noch zusammen ein Eis essen.|-Kim hat den ganzen Abend Zeit.
Im Laden am Markt ist heute alles billiger. Er macht aber schon um sechs zu.|-Nach sechs kann man dort noch einkaufen.|Nimm bitte die große Tasche aus der Küche mit. Im Supermarkt kosten die Tüten jetzt Geld.|+Im Laden sind die Tüten nicht kostenlos.|Falls du keine Zeit hast, ruf mich bitte an. Ich darf bei der Arbeit keine Nachrichten lesen.|+Bei Problemen soll man Alex anrufen.
Am Montagmorgen geht es mit dem Bus los. Wir treffen uns um acht vor dem Schulhaus.|-Die Klasse fährt am Nachmittag ab.|Für den ersten Tag brauchen alle etwas zu essen. Das erste Essen im Hotel gibt es am Abend.|-Die Kinder brauchen kein Essen für die Fahrt.|Eltern dürfen dieses Mal leider nicht mitfahren. Zwei Lehrerinnen kommen mit.|-Auch die Eltern fahren mit.
Bitte komm zehn Minuten früher. Ich möchte vor dem Kurs noch kurz mit dir sprechen.|+Chris möchte noch vor dem Unterricht sprechen.|Die Mensa ist heute nur bis zwei geöffnet. Danach können wir in der Bibliothek weiterlernen.|+Nach zwei ist die Mensa zu.|Das Café hat heute zu. Den Kaffee bringe ich deshalb für uns beide von zu Hause mit.|-Chris möchte Kaffee im Café kaufen.
Bitte kommen Sie zehn Minuten früher. Melden Sie sich mit dem Namen Ihres Tieres am Eingang.|-Man soll erst nach dem Termin kommen.|Nach der Untersuchung können Sie den Hund gleich wieder mitnehmen. Er muss nicht bei uns bleiben.|+Der Hund kann danach nach Hause.|Wenn Sie nicht kommen können, rufen Sie bitte an. Ab acht Uhr erreichen Sie uns telefonisch.|+Man kann die Praxis ab acht Uhr anrufen.
Mein Koffer bleibt zu Hause. Für die zwei Tage brauche ich nur einen kleinen Rucksack.|-Mika reist mit einem großen Koffer.|Im Hotel gibt es ab sieben Abendessen. Ich habe für uns beide einen Tisch bestellt.|+Mika hat für zwei Personen reserviert.|Die Rückfahrt mache ich mit dem Zug. Das ist am Sonntag viel billiger als ein Flug.|+Mika nimmt für die Rückfahrt die Bahn.
Für Gruppen ab zehn Personen öffnen wir auch am Montag. Kleinere Gruppen können an diesem Tag nicht kommen.|+Am Montag können nur größere Gruppen kommen.|Wer kein Fleisch isst, bekommt auf Wunsch ein Gericht mit Gemüse. Bitte sagen Sie uns vorher Bescheid.|+Man kann auch ohne Fleisch essen.|Kartenzahlung ist leider nicht möglich. Sie finden einen Geldautomaten gleich gegenüber von unserem Haus.|-Gäste können mit Karte zahlen.
Mein Lehrer kommt aus der Schweiz. Er wohnt seit zwei Jahren hier und fährt jeden Tag mit dem Rad zur Schule.|-Der Lehrer nimmt jeden Tag das Auto.|Im Kurs sind wir nur acht Leute. Wir sprechen viel und hören manchmal auch Musik.|-Im Kurs sind mehr als zehn Personen.|Die Bücher bekommen wir in der Schule. Ich muss also kein Buch mehr kaufen.|-Sam muss noch ein Buch kaufen.
Bitte kommen Sie erst ab elf Uhr. Vorher sind wir mit den Kindern beim Sport.|+Die Familie hat erst ab elf Zeit für Besucher.|Wir haben leider kein Auto mehr. Sie müssen die Möbel also selbst abholen.|+Die Käufer müssen den Transport organisieren.|Für alle vier Stühle zusammen möchten wir zwanzig Euro. Den Tisch verkaufen wir für dreißig Euro.|-Ein Stuhl kostet zwanzig Euro.
Sie finden uns im ersten Stock in Zimmer zwölf. Das Büro im Erdgeschoss ist bis Freitag geschlossen.|-Man bekommt den Ausweis im Erdgeschoss.|Wenn Sie am Vormittag arbeiten, können Sie auch am Donnerstagabend kommen. Wir sind dann bis achtzehn Uhr da.|+Am Donnerstag ist das Büro um 17 Uhr noch offen.|Bitte kommen Sie selbst vorbei. Wir dürfen das Dokument keiner anderen Person geben.|+Den Ausweis muss man persönlich abholen.
Das Konzert fängt um sieben Uhr abends an. Eine halbe Stunde vorher öffnen wir die Türen.|-Die Türen öffnen erst um sieben.|Nach dem Konzert gibt es im Garten Saft und Kuchen. Wir können uns dort treffen.|-Saft und Kuchen gibt es vor dem Konzert.|Leider gibt es dort keine Parkplätze. Bitte kommt am besten mit dem Bus oder mit dem Rad.|-Man kann direkt vor der Kirche parken.
Wir treffen uns vor dem Bahnhof. Von dort gehen wir zu Fuß bis zum Wald.|+Die Gruppe geht vom Bahnhof zum Wald.|Wir wollen gegen vier wieder zurück sein. Danach gibt es noch Kaffee bei mir zu Hause.|+Robin lädt nach der Wanderung zum Kaffee ein.|Auf dem Weg gibt es keinen Laden. Bring deshalb bitte genug Wasser für den ganzen Tag mit.|-Unterwegs kann man im Laden Getränke kaufen.
`);
letters.forEach(([options,body,a,b,c,en,key],i)=>{
  for (let j=0;j<3;j++) {
    const v=values(options,i,j);
    const name=names[(i*3+j)%names.length];
    const truth=(i+j)%2===0;
    const render=s=>fill(s,v,name,truth);
    const family="x-l1-"+i;
    const statements=[{s:render(a),answer:truth}];
    const short=(i+j)%3===1 || (i+j)%3===2 && i%2;
    const detail=letterDetails[i];
    const claim=detail[2*j+1];
    statements.push({s:claim.slice(1),answer:claim.startsWith("+")});
    if (!short) statements.push(j%2 ? {s:render(b),answer:key[0]==="1"} : {s:render(c),answer:key[1]==="1"});
    if ((i+2*j)%3===0) statements.reverse();
    banks.lesen1.push({id:family+"-"+j,family,kind:"Nachricht",text:render(body.replace("^",detail[2*j])),statements,en:"Check the message for each detail, including times and exceptions."});
  }
});

const ads = rows(`
Montag Dienstag Mittwoch Donnerstag Freitag|Sie möchten am @ zum Friseur.|Salon|Waschen und Schneiden. Nur am ~ geöffnet. Sie brauchen keinen Termin.|Check the only opening day.
7 8 9 10 11|Sie brauchen einen gemeinsamen Tisch für @ Personen.|Gasthaus|Unser größter Tisch hat Platz für ~ Personen. Kleine Tische kann man nicht zusammenstellen.|Look for enough seats at one table.
Berlin Bonn Leipzig Dresden Köln|Sie möchten direkt von Hamburg nach @ fahren.|Reisebus|Täglich ab Hamburg ohne Halt nach ~ und zurück. Keine anderen Ziele.|The bus is direct.
Deutsch Englisch Italienisch Spanisch Französisch|Sie möchten im Juli für den Urlaub @ lernen.|Sprachschule|Unser einziger Kurs im Juli. ~ für Anfänger, zweimal pro Woche. Weitere Kurse erst im Herbst.|Match the language for the summer course.
40 50 60 70 80|Sie möchten höchstens @ Euro für eine Nacht ausgeben.|Hotel|Einzelzimmer ab ~ Euro pro Nacht. Alle Zimmer mit Dusche, Frühstück extra.|Höchstens means at most.
9 10 11 12 13|Sie sind um @ Uhr am Bahnhof und möchten sofort ein Fahrrad mieten.|Radstation|Fahrräder und Helme direkt am Bahnhof. Täglich von ~ bis 20 Uhr geöffnet.|Compare the opening time with your arrival.
Montag Dienstag Mittwoch Donnerstag Freitag|Sie suchen für @ eine Betreuung für Ihre Tochter.|Kinderclub|Spiele und Basteln für Kinder. Nur am ~ von 14 bis 17 Uhr. Bitte anmelden.|Only one weekday is offered.
Klavier/Gitarre/Geige/Flöte/Trompete|Sie möchten privat @ lernen.|Musikstudio|Einzelunterricht für ~ bei Ihnen zu Hause. Ich unterrichte nur dieses Instrument.|Look for private lessons on the right instrument.
Mai Juni Juli August September|Sie brauchen für den ganzen Monat @ ein möbliertes Zimmer.|Wohnen auf Zeit|Ein Zimmer mit Bett und Schreibtisch frei. Nur im ~. Küche und Bad für alle.|Check the one available month.
8 9 10 11 12|Sie suchen einen Schwimmkurs für Ihren Sohn. Er ist @ Jahre alt.|Wassersport|Schwimmen für Kinder ab ~ Jahren. Samstags im Hallenbad. Anmeldung per E-Mail.|Ab gives the minimum age.
Katzen/Hunde/Kaninchen/Vögel/Fische|Sie fahren weg. Jemand soll sich um Ihre @ kümmern.|Tierhilfe|Wir kommen in Ihre Wohnung und füttern Ihre Tiere. Unser Angebot gilt nur für ~.|Match the pet species.
Montag Dienstag Mittwoch Donnerstag Freitag|Sie möchten am @ ein Paket nach Spanien schicken.|Paketshop|Pakete ins Ausland nehmen wir nur am ~ an. Pakete für Deutschland täglich.|Spain counts as international delivery.
16 17 18 19 20|Sie möchten um @ Uhr noch eine Stunde Tennis spielen.|Tennisplatz|Unsere Plätze sind täglich von 8 bis ~ Uhr geöffnet. Buchung online.|The court must stay open for a full hour.
Mathe/Deutsch/Englisch/Musik/Sport|Ihr Kind geht in die sechste Klasse und braucht nachmittags Hilfe in @.|Lernclub|Nachmittags helfen wir Schülern der Klassen fünf bis sieben. Momentan nur ~. Noch drei Plätze frei.|Match the school subject.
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
  "Kleine Gruppen für die sechste Klasse am Nachmittag. Nur im Fach ~ sind noch Plätze frei.",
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
    // Both writing styles appear as matches and as distractors within each family.
    const first=(i+2*j)%10, second=(first+3)%10;
    const flip=[1,2].includes((i+j)%5);
    const correct=ad(good,flip?second:first),wrong=ad(bad,flip?first:second);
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
In der Schule|Januar Februar März April Mai|Nur im @ ist die Küche zu. Bitte dann selbst Essen mitbringen. In allen anderen Monaten gibt es hier Mittagessen.|Im ~ müssen Schüler ihr Essen mitbringen.|same|One month has no lunch service.
Am Parkplatz|2 3 4 5 6|Kostenlos parken für höchstens @ Stunden. Danach zwei Euro pro Stunde.|Wer ~ Stunden bleibt, bezahlt nichts.|max|Höchstens includes the maximum.
Am Theater|17 18 19 20 21|Einlass ab @ Uhr. Das Stück beginnt eine Stunde später.|Die Vorstellung beginnt um ~ Uhr.|after|Doors open an hour before the show.
In der Bücherei|2 3 4 5 6|Pro Person höchstens @ Bücher. Filme können Sie zusätzlich mitnehmen.|Man darf ~ Bücher auf einmal mitnehmen.|max|The limit applies to books.
Am Bahnhof|1 2 3 4 5|Der Zug nach Mainz fährt heute von Gleis @ statt von Gleis #.|Für die Fahrt nach Mainz muss man zu Gleis ~ gehen.|same|Statt signals the old platform.
In der Mensa|Montag Dienstag Mittwoch Donnerstag Freitag|Fisch gibt es nur am @. Jeden Tag gibt es ein Gericht ohne Fleisch.|Am ~ steht Fisch auf dem Plan.|same|Fish is served once a week.
Im Kaufhaus|10 15 20 25 30|Bei einem Einkauf ab @ Euro liefern wir kostenlos. Sonst kostet die Lieferung fünf Euro.|Bei einem Einkauf für ~ Euro ist die Lieferung gratis.|fromAge|The total must reach the minimum.
Am Infozentrum|9 10 11 12 13|Heute öffnen wir erst um @ Uhr. Die Tür bleibt bis dahin zu.|Um ~:30 Uhr können Besucher schon hinein.|from|Earlier visitors have to wait.
Im Wohnhaus|Montag Dienstag Mittwoch Donnerstag Freitag|Bitte am @ keine Wäsche waschen. Wir reparieren dann die Maschinen. An allen anderen Tagen können Sie wie gewohnt waschen.|Am ~ sind die Waschmaschinen außer Betrieb.|same|The machines are being repaired.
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
