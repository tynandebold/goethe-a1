// Five fixed papers. Listening choices are keyed by placing the solution first
// in the authoring file, then distributing positions at build time.
const parse = text => text.trim().split("\n").map(line=>line.replaceAll("¶","\n").split("|"));
const conversations = parse(`
Wann landet das Flugzeug?|Landet Papas Flugzeug heute Nachmittag um halb vier?;Nein, es landet erst um vier. Dann muss er noch auf die Koffer warten.;Wann ist er zu Hause?;Gegen fünf.;Gut, dann mache ich vorher noch schnell etwas zum Abendessen.|16:00|15:30|17:00
Was kauft Mira?|Mira, brauchst du noch Butter?;Nein, Butter haben wir noch und Jan bringt Eier mit. Ich kaufe nur das Mehl für den Kuchen.;Gut, dann fange ich schon mal an.|Mehl|Butter|Eier
Wo schläft der Hund?|Liegt der Hund im Garten?;Da ist es zu nass. Er schläft in der Garage.;Nicht mehr in der Küche?;Seit gestern nicht mehr.;Gut, dann stelle ich ihm dort gleich eine Schale mit Wasser hin.|In der Garage|Im Garten|In der Küche
Welcher Bus fährt zum Stadion?|Fährt die Linie acht zum Zoo oder zum Stadion?;Zum Zoo. Für das Stadion brauchen Sie die Linie achtzehn.;Habe ich das richtig verstanden, Linie achtzig?;Nein, Linie achtzehn.|18|8|80
Warum bleibt Lisa zu Hause?|Ich kann nicht mit ins Kino.;Lisa, bist du krank?;Nein, aber meine Tochter hat Fieber. Ich muss bei ihr bleiben.;Ach, die Arme! Dann gehen wir nächste Woche zusammen. Ich sage den anderen Bescheid.|Ihr Kind ist krank|Sie ist krank|Sie muss arbeiten
Wie wird bezahlt?|Zusammen zwölf Euro. Möchten Sie mit Karte zahlen?;Ich habe nur einen Zwanziger. Können Sie wechseln?;Ja, natürlich.;Danke, ich habe meine Karte zu Hause vergessen. Beim nächsten Mal bringe ich Kleingeld mit.|Bar|Mit Karte|Per Überweisung
Wo arbeiten die beiden heute?|Gehen wir ins Büro?;Heute ist dort kein Internet. Wir arbeiten bei mir zu Hause.;Und das Café?;Zu laut.;Dann bringe ich meinen Computer mit. Kannst du uns einen Kaffee machen?|Bei einem der beiden zu Hause|Im Büro|Im Café
Welche Tasche wird gesucht?|Haben Sie hier eine schwarze Tasche gesehen?;Nur einen blauen Rucksack und eine rote Tasche.;Schade, meine ist schwarz.;Wann haben Sie sie denn verloren? Vielleicht bringt sie ja heute noch jemand vorbei.|Eine schwarze Tasche|Einen blauen Rucksack|Eine rote Tasche
Wie lange dauert der Film?|Fängt der Film um acht an?;Ja, und um halb zehn ist er zu Ende.;Dann schaffen wir den Bus um zehn.;Ja, die Haltestelle ist direkt vor dem Kino. Wir kaufen die Karten am besten jetzt.|90 Minuten|60 Minuten|120 Minuten
Wer macht die Tür auf?|Petra, kannst du bitte die Tür öffnen?;Ich habe nasse Hände. Frag mal Ralf.;Der telefoniert noch. Dann mache ich es selbst.;Danke, Leo.;Bitte. Kannst du mir gleich beim Essen helfen, wenn du fertig bist?|Leo|Petra|Ralf
Was trinkt Pia jetzt?|Pia, hier ist dein Kaffee.;Danke, aber ich möchte jetzt nur Wasser. Tee hatte ich schon.;Mit Eis?;Ja, bitte.;Dann setz dich schon mal an den Tisch. Ich hole uns noch etwas zu essen.|Wasser|Kaffee|Tee
Wie oft fährt der Zug am Sonntag?|Unter der Woche fährt jede Stunde ein Zug.;Und sonntags?;Nur morgens um sieben und abends um sieben.;Dann nehme ich den am Abend.;Gut, aber kauf die Fahrkarte vorher. Am Sonntag ist der Schalter geschlossen.|Zweimal|Einmal|Jede Stunde
Wo ist die Apotheke?|Ist die Apotheke neben dem Kino?;Nein, gegenüber von der Post. Am Kino ist eine Bank.;Danke, jetzt weiß ich es.;Am besten gehen Sie hier gleich über die Straße. Die Ampel ist dort vorne.|Gegenüber von der Post|Neben dem Kino|In der Bank
Was fehlt beim Frühstück?|Ist alles da?;Brötchen, Marmelade und Milch haben wir. Aber die Eier sind alle.;Dann kaufe ich noch welche.;Danke. Der kleine Laden an der Ecke ist schon offen. Nimm die Tasche mit.|Eier|Milch|Brötchen
Welche Wohnung wird gemietet?|Die Wohnung im dritten Stock ist sehr hell.;Aber zu teuer. Ich nehme die im ersten.;Im zweiten ist auch noch eine frei.;Nein, ich bleibe beim ersten.;Prima, ich bringe Ihnen morgen den Schlüssel. Dann können Sie schon einziehen.|Im ersten Stock|Im zweiten Stock|Im dritten Stock
Wann hat Paul Pause?|Paul, essen wir um zwölf?;Ich muss bis halb eins arbeiten. Dann habe ich Pause.;Um eins bin ich schon wieder im Kurs.;Dann treffen wir uns lieber am Nachmittag. Ich möchte in Ruhe mit dir essen.|12:30|12:00|13:00
Wie kommt Pia zum Markt?|Pia, soll ich dich mit dem Wagen mitnehmen?;Nein, der Weg ist kurz. Ich laufe.;Und dein Fahrrad?;Das ist noch bei Max.;Dann treffen wir uns am Blumenstand. Ich muss noch kurz an der Tankstelle halten.|Zu Fuß|Mit dem Auto|Mit dem Fahrrad
Was kostet die kleine Lampe?|Kostet diese kleine Lampe auch fünfzig Euro?;Nein, nur die große. Die kleine kostet normalerweise vierzig, heute aber nur fünfundzwanzig.;Die nehme ich.;Gern. Möchten Sie auch eine Birne dazu? Die ist nicht im Preis dabei.|25 Euro|40 Euro|50 Euro
Welche Sprache spricht das Kind mit seinem Vater?|Zu Hause sprechen wir Deutsch und Türkisch.;Herr Weber, was sprechen Sie mit Ihrem Sohn?;Mit mir spricht er Deutsch, mit seiner Mutter Türkisch. Englisch lernt er in der Schule.|Deutsch|Türkisch|Englisch
Wohin geht Emma zuerst?|Ich muss zur Post und zur Bank.;Emma, die Post macht erst um neun auf.;Dann hole ich zuerst Geld von der Bank. Danach gehe ich zur Post und dann zum Bäcker.|Zur Bank|Zur Post|Zum Bäcker
Wie viele Stühle brauchen sie noch?|Wir sind zehn Leute und hier stehen nur sechs Stühle.;Zwei stehen noch in der Küche.;Gut, dann fehlen nur noch zwei.;Ich frage mal nebenan. Unsere Nachbarn haben bestimmt noch welche im Keller.|Zwei|Vier|Sechs
Welches Tier möchten die Kinder?|Die Kinder wollen einen Hund.;Keine Katze mehr?;Nein, und für ein Pferd haben wir keinen Platz.;Ein Hund macht aber viel Arbeit. Wer geht denn morgens vor der Schule mit ihm raus?|Einen Hund|Eine Katze|Ein Pferd
Wann endet der Kurs?|Der Kurs läuft doch bis Mai?;Nein, Ende April ist die letzte Stunde. Im Juni beginnt der nächste.;Gut, dann kann ich im Mai verreisen.;Ja, und die Prüfung können Sie gleich nach dem Kurs machen.|Im April|Im Mai|Im Juni
Wem gehört der Schirm?|Ist das dein Schirm, Carla?;Nein, Jonas, meiner ist kleiner. Das ist der von Ute.;Dann bringe ich ihn ihr morgen.;Danke. Sie hat gestern schon gefragt. Ich habe ihn hier unter dem Tisch gefunden.|Ute|Carla|Jonas
Was soll kürzer werden?|Die Hose passt gut. Aber die Ärmel der Jacke sind zu lang.;Soll ich sie kürzer machen?;Ja, bitte. Am Rock ist alles in Ordnung.;Gut, dann können Sie alles am Mittwoch abholen. Bitte bringen Sie den Zettel mit.|Die Jacke|Die Hose|Den Rock
Wie ist das Wetter in den Bergen?|In der Stadt regnet es. Bei euch auch?;Nein, hier oben in den Bergen schneit es. Morgen soll die Sonne scheinen.;Dann kommen wir morgen mit den Kindern. Heute bleiben wir lieber zu Hause.|Schnee|Regen|Sonne
Wann sind die Blumen fertig?|Geht es schon um zehn?;Nein, der Laden öffnet erst um elf. Ihre Blumen sind um Viertel nach elf fertig.;Gut, dann komme ich genau dann.;Sehr gut. Soll ich noch eine kleine Karte mit Ihrem Namen dazulegen?|11:15|11:00|10:00
Wo ist der Eingang zur Praxis?|Hier vorne ist alles geschlossen.;Sie müssen hinter das Haus gehen. Die Tür rechts neben der Garage ist offen.;Also nicht durch den Garten?;Nein.;Danke, jetzt sehe ich die Tür. Gibt es dort auch einen Aufzug?|Hinter dem Haus|Vorne an der Straße|Im Garten
Wie viele Tage hat Mia frei?|Mia, hast du die ganze Woche frei?;Nein, nur von Montag bis Mittwoch. Donnerstag und Freitag arbeite ich wieder.;Prima, dann können wir am Dienstag zusammen ans Meer fahren. Da habe ich auch Zeit.|Drei|Zwei|Fünf
Welche Karte braucht der Gast?|Ich bleibe heute in der Stadt. Brauche ich eine Wochenkarte?;Eine Tageskarte ist besser. Damit können Sie den ganzen Tag fahren.;Dann bitte die. Eine Einzelfahrt reicht mir nicht.|Eine Tageskarte|Eine Wochenkarte|Eine Einzelfahrkarte
`);
const notices=parse(`
Im Theater|Liebe Gäste, die Pause dauert zwanzig Minuten. Getränke bekommen Sie unten im Café. Im Saal dürfen Sie nichts trinken. Bitte lassen Sie alle Getränke hier im Café.|Getränke sind im Saal erlaubt.|0
In der Schule|Alle Kinder der Klasse vier gehen bitte zum Bus. Die Eltern warten auf dem Schulhof. Wir kommen um vier zurück. Bitte bringen Sie die leeren Taschen nach der Fahrt wieder mit in die Schule.|Die Eltern sollen draußen warten.|1
Am Bahnsteig|Der Zug nach Hamburg fährt heute ohne Restaurant. Getränke können Sie im ersten Wagen kaufen. Dort gibt es auch belegte Brötchen. Für ein warmes Mittagessen kaufen Sie bitte vor der Abfahrt etwas am Bahnhof.|Man kann im Zug etwas zu trinken kaufen.|1
In der Arztpraxis|Wir machen Urlaub. Am Mittwoch bleibt unsere Praxis geschlossen. In dringenden Fällen rufen Sie bitte Dr. Kurz an. Ab Donnerstag sind wir wieder ab acht Uhr für Sie da.|Am Mittwoch hat die Praxis normal geöffnet.|0
Im Möbelhaus|Kleine Möbel können Sie sofort mitnehmen. Große Schränke liefern wir am Donnerstag kostenlos zu Ihnen nach Hause. Bitte geben Sie Ihre Adresse und Telefonnummer gleich nach dem Bezahlen am Eingang ab.|Für den Transport großer Schränke muss man bezahlen.|0
Am Strand|Wegen des starken Windes darf heute niemand ins Wasser gehen. Bleiben Sie bitte auch mit Ihren Kindern am Strand. Das kleine Café neben dem Parkplatz bleibt bis heute Abend für Sie geöffnet.|Heute darf niemand ins Wasser gehen.|1
Am Flughafen|Der letzte Bus zum Stadtzentrum ist schon weg. Vor der Tür stehen noch Taxis für Sie bereit. Wenn Sie mit dem Zug weiterfahren möchten, gehen Sie bitte nach unten zum Bahnhof.|Ein Bus ins Zentrum fährt gleich ab.|0
Im Konzert|Bitte schalten Sie jetzt Ihre Handys aus. Nach dem Konzert dürfen Sie die Musiker fotografieren, während der Musik aber nicht. Dort vorne am Eingang können Sie später auch die neue CD kaufen.|Nach dem Konzert darf man Fotos machen.|1
Im Einkaufszentrum|Der kleine Emil sucht seine Mutter. Sie finden ihn an der Information im Erdgeschoss neben dem Blumenladen. Seine Mutter kommt bitte dorthin. Die Geschäfte schließen heute in einer halben Stunde.|Emil wartet an der Information.|1
Im Bus|Die Haltestelle Kirche fällt heute aus. Für die Kirche steigen Sie bitte am Rathaus aus und gehen fünf Minuten zu Fuß. Dort finden Sie auch die Busse in Richtung Bahnhof.|Der Bus hält heute an der Kirche.|0
Im Sportzentrum|Die Sauna ist ab heute wieder offen. Das kleine Schwimmbecken können Sie erst morgen benutzen. Der große Pool ist wie immer bis neun Uhr abends für Sie geöffnet.|Das kleine Becken ist heute schon geöffnet.|0
Im Restaurant|Heute bekommen Sie zu jeder Pizza einen kleinen Salat gratis. Getränke bezahlen Sie bitte wie immer extra. Unser Angebot gilt auch für Kinder und für alle Bestellungen zum Mitnehmen.|Zu jeder Pizza gibt es einen kostenlosen Salat.|1
Im Hotel|Liebe Gäste, bitte verlassen Sie die Zimmer bis elf Uhr. Ihr Gepäck kann bis zum Abend bei uns bleiben. Fragen Sie einfach die Mitarbeiter unten an der Tür nach dem Schlüssel für den Gepäckraum.|Man kann die Koffer nach elf noch im Hotel lassen.|1
In der Universität|Die Prüfung in Raum zwölf beginnt zehn Minuten später. Bitte bleiben Sie vor der Tür, bis wir Sie aufrufen. Legen Sie bitte schon Ihren Ausweis bereit und schalten Sie das Handy aus.|Die Teilnehmer sollen sofort in den Raum gehen.|0
Im Kaufhaus|Nur noch heute bekommen Sie zwei Paar Socken zum Preis von einem. Sie finden uns in der Kinderabteilung oben. Auch Schuhe für den Winter sind jetzt dort besonders günstig.|Das Angebot gilt auch morgen.|0
Am Hafen|Die Fahrt zur Insel dauert wegen des Wetters heute zwei Stunden. Normalerweise brauchen wir nur eine Stunde. Bitte nehmen Sie genug Wasser mit. Auf dem Schiff gibt es heute nichts zu kaufen.|Die Fahrt dauert heute länger.|1
An der Kasse|Kasse drei schließt jetzt. Kunden mit einem vollen Wagen gehen bitte zu Kasse fünf. Kasse zwei ist nur für kleine Einkäufe. Vielen Dank für Ihre Hilfe und einen schönen Abend!|Mit vielen Sachen soll man an Kasse zwei gehen.|0
In der Straßenbahn|Bitte zeigen Sie jetzt Ihre Fahrkarten. Wer eine Monatskarte hat, zeigt uns bitte auch den Ausweis. Für die Weiterfahrt zum Flughafen brauchen Sie eine zusätzliche Karte. Diese bekommen Sie beim Fahrer.|Bei einer Monatskarte braucht man zusätzlich einen Ausweis.|1
Auf dem Fest|Das Kinderprogramm beginnt in fünf Minuten im großen Zelt. Die Eltern können dort gern mitmachen. Anschließend gibt es draußen am See Musik und einen kleinen Markt mit Essen aus aller Welt.|Nur Kinder dürfen ins Zelt.|0
Am Zoo|Der Zoo schließt heute schon um fünf. Letzter Einlass ist um vier. Wir wünschen Ihnen einen schönen Nachmittag. Die Tiere bekommen gleich ihr Essen. Sie können gern noch ein paar Minuten zuschauen.|Nach vier Uhr kommt man nicht mehr hinein.|1
`);
const calls=parse(`
Was braucht Tim?|Hallo Tim, die Fotos sind fertig. Bring zum Abholen bitte den gelben Zettel mit. Den Ausweis brauchen wir diesmal nicht. Bezahlt hast du ja schon. Am Mittwoch schließen wir schon um zwölf.|Einen Zettel|Einen Ausweis|Geld
Wann fährt der Bus ab?|Lina, wir treffen uns um sieben am Platz. Der Bus kommt um Viertel nach sieben und fährt zehn Minuten später los. Bitte sei pünktlich. Wir fahren direkt durch und frühstücken erst am See.|7:25|7:15|7:00
Warum ruft Jana an?|Hier ist Jana. Du hast mir gestern deine Nummer gegeben. Hast du Lust, morgen mit mir tanzen zu gehen? Die Karten habe ich schon. Ruf mich bitte heute Abend an.|Sie möchte jemanden einladen|Sie sucht eine Nummer|Sie verkauft Karten
Was soll Jan ausleihen?|Hallo Jan, ich brauche für den Umzug eine Leiter. Kannst du eine beim Nachbarn ausleihen? Kartons und Werkzeug haben wir schon. Wir wollen am Samstag die Lampen aufhängen. Danke für deine Hilfe!|Eine Leiter|Kartons|Werkzeug
Wo ist Nora?|Hallo Mama, der Zug hatte keine Verspätung. Ich bin schon im Hotel. Später gehe ich noch in die Stadt und kaufe etwas für dich. Deine Nora.|Im Hotel|Im Zug|Im Geschäft
Was hat sich geändert?|Hier ist die Tanzschule. Ihr Kurs findet weiter dienstags um sieben statt. Ab sofort treffen wir uns aber in der Sporthalle am Markt. Die alte Schule ist bis zum Sommer geschlossen.|Der Ort|Der Tag|Die Uhrzeit
Wie viel kostet die Reparatur?|Guten Tag, Ihr Radio ist fertig. Wir brauchen nur achtzehn Euro für die Arbeit. Das neue Teil für zwölf Euro war doch nicht nötig. Sie können das Gerät morgen Vormittag abholen.|18 Euro|12 Euro|30 Euro
Wen soll Lara anrufen?|Hallo Lara, bitte ruf deine Oma an. Sie braucht Hilfe am Computer. Dein Bruder ist noch in der Schule und Papa arbeitet. Sie möchte heute noch die Bilder an ihre Schwester schicken.|Ihre Oma|Ihren Bruder|Ihren Vater
Was soll der Gast tun?|Hier ist das Hotel Grün. Bitte schicken Sie uns Ihre neue Adresse per E-Mail. Sie müssen nicht anrufen oder persönlich vorbeikommen. Wir brauchen die Adresse für die Rechnung. Vielen Dank!|Eine E-Mail schreiben|Anrufen|Ins Hotel kommen
Wann ist Ben wieder da?|Hi, hier ist Ben. Ich bin bis Freitag auf Reisen. Samstag früh komme ich zurück. Am Sonntag möchte ich euch besuchen. Die genaue Uhrzeit schicke ich euch morgen noch.|Samstag|Freitag|Sonntag
Welchen Termin hat Herr Braun?|Praxis Sommer hier. Sie wollten lieber morgens kommen. Wir haben Ihren Termin von fünfzehn Uhr auf morgen früh um halb zehn gelegt. Um acht ist leider nichts mehr frei. Bitte bestätigen Sie den Termin kurz.|9:30|15:00|8:00
Was möchte Ines verkaufen?|Hallo, hier ist Ines. Mein Tisch ist schon weg und die Stühle behalte ich. Möchtest du vielleicht mein Sofa kaufen? Es ist fast neu. Am Wochenende kannst du es dir ansehen.|Ein Sofa|Einen Tisch|Stühle
Wo bleibt die Gruppe über Nacht?|Hallo Jens, es ist zu kalt für ein Zelt. Die Jugendherberge ist voll, deshalb habe ich zwei Zimmer im Hotel reserviert. Bitte bringt eure Ausweise mit. Das Frühstück ist im Preis enthalten.|Im Hotel|Im Zelt|In der Jugendherberge
Was macht die Lehrerin morgen?|Guten Abend, hier ist Frau Kunze. Morgen gehe ich mit der Klasse in den Zoo. Wir schreiben keinen Test und haben auch keinen Sport. Bitte gebt den Kindern etwas zu trinken mit.|Einen Ausflug|Einen Test|Sport
Welche Farbe soll das Hemd haben?|Hallo Tina, kannst du mir das weiße Hemd mitbringen? Das blaue ist zu klein und das rote ist noch in der Wäsche. Ich brauche es für das Gespräch morgen.|Weiß|Blau|Rot
Was soll man für den Ausflug mitnehmen?|Hier ist Max. Essen und Getränke sind im Preis enthalten. Denkt bitte an warme Kleidung. Auf dem Schiff ist es oft kalt. Auch im Sommer ist es dort oben sehr windig.|Warme Kleidung|Brot|Wasser
Wo gibt es die Eintrittskarten?|Hallo Papa, online gibt es keine Karten mehr. Ich habe noch zwei am Eingang für uns bestellt. Bitte hol sie dort ab, bevor du ins Café gehst. Wir sehen uns gleich am Tisch draußen.|Am Eingang|Im Internet|Im Café
Wie viele Zimmer hat die Wohnung?|Hallo, hier spricht Frau Berger. Die Wohnung hat drei Zimmer, dazu Küche und Bad. Sie liegt im zweiten Stock. Wir haben noch vier andere Angebote. Möchten Sie die Wohnung morgen sehen?|Drei|Zwei|Vier
Was möchte Tom feiern?|Hi, hier ist Tom. Seit gestern habe ich eine neue Arbeit und möchte das feiern. Mein Geburtstag ist erst nächsten Monat. Die Prüfung war ja schon im Mai. Ich freue mich auf euch!|Eine neue Stelle|Seinen Geburtstag|Eine Prüfung
Wann übt der Chor?|Guten Tag, morgen ist kein Unterricht. Der Chor trifft sich aber morgen Abend um zehn vor sechs. Um sieben ist Schluss. Das Konzert beginnt am Sonntag um vier. Bringt bitte eure Hefte mit.|17:50|19:00|16:00
Wie fährt Nina weiter?|Hallo, hier ist Nina. Der Bus ist weg und ein Taxi ist zu teuer. Zum Glück nimmt mich ein Kollege im Auto mit. Bis gleich! Wir sind in zehn Minuten da.|Mit einem Kollegen|Mit dem Bus|Mit dem Taxi
Wo ist das Handy?|Hallo Vera, dein Handy liegt bei mir auf dem Küchentisch. Ich bringe es dir morgen ins Büro. Oder soll ich es heute zur Schule bringen? Schreib mir bitte kurz eine E-Mail.|In der Küche|Im Büro|In der Schule
Was soll Felix besorgen?|Hallo Felix, wir haben Kaffee und Kuchen für morgen. Aber wir haben keine Milch mehr. Kaufst du bitte noch zwei Flaschen? Danke! Der Laden an der Ecke ist noch offen.|Milch|Kaffee|Kuchen
Wann beginnt der Verkauf?|Hier ist der Kartenservice. Unsere Mitarbeiter sind ab neun im Büro. Karten für das Spiel können Sie ab elf bestellen. Um vierzehn Uhr schließen wir. Die Preise finden Sie im Internet.|11 Uhr|9 Uhr|14 Uhr
Warum kommt Kira später?|Hi, hier ist Kira. Ich bin schon im Bus, aber wir stehen im Stau. Der Regen ist vorbei. Bitte bestellt schon mal das Essen. Ich nehme dann auch eine Pizza.|Viel Verkehr|Schlechtes Wetter|Kein Bus
`);
const mail=parse(`
Liebe Ruth, am Freitag feiere ich im Garten. Wir fangen um fünf an. Wenn es regnet, gehen wir ins Haus. Bitte bring deinen Bruder mit. Ich mache Pizza, Getränke kauft Otto. Ihr braucht also nichts zu kaufen. Könnt ihr nach dem Essen noch ein bisschen bleiben?¶Bis dann¶Lilli|Die Feier fällt bei Regen aus.|Ruths Bruder ist eingeladen.|Otto kümmert sich um die Getränke.|011
Sehr geehrter Herr Weiss, Ihre Hose ist fertig. Sie können sie bis Freitag für acht Euro abholen. Samstags ist unsere Schneiderei zu. Ab Montag machen wir zwei Wochen Urlaub. Falls Sie es diese Woche nicht schaffen, können Sie auch Ihre Tochter schicken. Geben Sie ihr dann bitte den kleinen gelben Zettel mit. Bitte zahlen Sie bar. Unser Gerät für Karten ist leider kaputt.¶Ihre Schneiderei|Herr Weiss kann am Samstag kommen.|Die Schneiderei möchte Bargeld.|01
Hallo Jule, ich arbeite diese Woche nur nachmittags. Können wir am Donnerstag um zehn zusammen frühstücken? Das Café am See ist geschlossen. Komm doch zu mir! Ich hole Brötchen. Für den Kaffee habe ich noch Milch, aber vielleicht kannst du etwas Obst mitbringen. Um zwölf muss ich zur Arbeit.¶Leo|Leo hat morgens Zeit.|Jule soll ins Café kommen.|Leo besorgt Brötchen.|101
Liebe Nachbarn, morgen kommt der Maler ins Treppenhaus. Bitte stellen Sie alle Fahrräder für zwei Tage in den Garten. Dort ist hinter dem Haus genug Platz. Die Haustür bleibt offen. Der Maler beginnt ganz oben im dritten Stock und arbeitet bis fünf Uhr. Bitte passen Sie auf Ihre Kinder auf. Am Donnerstag können Sie Ihre Räder wieder ins Haus bringen.¶Ihre Familie Bayer|Der Maler arbeitet im Garten.|Die Fahrräder sollen draußen stehen.|01
Liebe Oma, unsere Schule ist jetzt gleich neben dem Bahnhof. Früher musste ich zweimal umsteigen, jetzt nehme ich nur den Zug. Mittwochs habe ich nach der Schule Fußball und kann nicht kommen. Donnerstags habe ich schon um zwölf frei. Dann komme ich zu dir! Wollen wir zusammen kochen?¶Lars|Lars wechselt jetzt zweimal den Zug.|Die Schule ist am Bahnhof.|Lars besucht Oma am Mittwoch.|010
Guten Morgen, die Lieferung mit den Büchern ist da. Bitte stellen Sie die Kisten ins Büro. Bitte lassen Sie die Kisten geschlossen. Ich öffne die Kisten nach dem Essen selbst. Der Fahrer wartet noch unten an der Tür. Bitte geben Sie ihm den Brief für die Buchhandlung mit. Sie finden ihn auf meinem Tisch neben dem Telefon. Ich bin um zwei wieder im Haus.¶Frau Hess|Die Bücher sind angekommen.|Die Kisten sollen sofort geöffnet werden.|10
Liebe Bea, am Sonntag möchte ich mit dir auf den Flohmarkt. Ich suche eine Lampe für mein neues Zimmer. Lass das Auto zu Hause. Mit der Straßenbahn kommen wir besser hin. Ich habe noch eine Karte für zwei Personen. Treffen wir uns um neun an der Haltestelle?¶Deine Uli|Uli will eine Lampe kaufen.|Bea soll mit dem Auto kommen.|Uli möchte die Straßenbahn nehmen.|101
Liebe Eltern, die Kinder essen morgen im Park. Wir fahren mit der Klasse um neun Uhr mit dem Bus los. Die Schule bezahlt die Fahrt. Die Kinder brauchen kein Geld. Bitte geben Sie jedem Kind ein Brot und eine Flasche Wasser mit. Im Park kann man nichts kaufen. Bei Regen essen wir in der Schule. Der Unterricht endet wie immer um zwei Uhr.¶Frau Klein|Die Kinder sollen Essen mitbringen.|Die Kinder sollen ihr Wasser zu Hause lassen.|10
Hallo Ella, ich bin leider noch krank. Meine Schwester bringt dir heute deine Kamera zurück. Sie kommt nach der Arbeit gegen fünf bei dir vorbei. Die Fotos schicke ich dir nächste Woche per Mail. Bitte ruf mich erst am Abend an. Ich möchte jetzt noch etwas schlafen.¶Max|Max kommt selbst zu Ella.|Ella bekommt die Fotos heute.|Max möchte abends telefonieren.|001
Sehr geehrter Herr König, Ihr Zimmer ist am Montag ab 15 Uhr frei. Am Vormittag ist noch ein anderer Gast im Zimmer. Sie können Ihre Taschen schon ab neun bei uns lassen. Den Schlüssel bekommen Sie im Restaurant nebenan. Zeigen Sie bitte dort Ihren Ausweis. Wenn Sie nach acht Uhr abends ankommen, rufen Sie uns vorher an. Wir wünschen eine gute Reise.¶Ihr Hotel am See|Herr König kann am Montagmorgen ins Zimmer.|Der Schlüssel liegt im Restaurant.|01
`);
const ads=parse(`
Sie möchten am Sonntag frisches Brot kaufen.|Backstube|Sonntags ab 7 Uhr ofenfrische Brote. Am Samstag ist Ruhetag. Am Sonntag backen wir den ganzen Vormittag für Sie.|Brotzeit|Brot und Brötchen von Montag bis Samstag. Sonntags ist der Laden nur für die Abholung von bestellten Torten geöffnet.
Sie möchten Ihren Computer reparieren lassen.|PC-Hilfe|Wir prüfen und reparieren Ihren Laptop oder PC. Ein neues Gerät brauchen Sie oft gar nicht. Bringen Sie Ihren Rechner einfach vorbei.|Technikmarkt|Neue Computer im Angebot. Kein Service für alte Geräte. Sie wollen Ihren alten Laptop verkaufen? Wir nehmen ihn beim Kauf eines neuen Geräts.
Sie möchten mit einem Hund verreisen.|Pension See|Hunde willkommen, fünf Euro pro Nacht. Bitte bei der Buchung sagen, wie groß Ihr Tier ist. Garten direkt am Haus.|Haus Blau|Ruhige Zimmer. Haustiere leider verboten. Unser Hotel liegt am See neben einer großen Wiese für Hunde.
Sie suchen einen Tanzkurs für Ihr achtjähriges Kind.|Tanzstudio|Tanzen für Schüler ab sechs Jahren. Am Mittwoch lernen Kinder die ersten Schritte. Erwachsene haben am Freitag Unterricht.|Abendtanz|Paare ab 18 lernen Tango. Für Kinder gibt es während des Kurses einen Spielraum mit Betreuung.
Sie brauchen heute noch ein Geschenk mit Lieferung.|Blumenfee|Blumen bestellen, wir liefern noch am selben Tag. Wir bringen den Strauß direkt zum Geburtstagskind und legen Ihre Karte dazu.|Rose|Geschenke online kaufen. Versand in drei Tagen. Heute bestellt und gleich bezahlt? Sie können Ihr Geschenk sofort bei uns abholen.
Sie möchten ein Klavier für ein Jahr mieten.|Musikhaus|Instrumente zur Miete, auch Klaviere. Ab sechs Monaten. Nach einem Jahr können Sie das Instrument zurückgeben oder günstig kaufen.|Klang|Klaviere und Gitarren nur zum Verkauf. Sie möchten ein Jahr lang spielen? Bei uns bekommen Sie auch Unterricht.
Sie möchten im Winter draußen Sport machen.|Schneeclub|Skikurse im Freien für die ganze Familie. Im Winter treffen wir uns jeden Samstag am Berg. Schuhe können Sie bei uns leihen.|Halle Süd|Drinnen Tennis spielen, auch im Winter. Unsere Plätze im Freien öffnen erst wieder im April. Die Halle ist täglich geöffnet.
Sie brauchen Hilfe beim Deutschlernen am Abend.|Lernpunkt|Nach der Arbeit Deutsch ab 19 Uhr. Auch für Anfänger. Am Vormittag bieten wir nur Kurse für Kinder an.|Frühkurs|Deutsch für Anfänger, 8 bis 10 Uhr. Unser Büro ist bis abends geöffnet. Der Unterricht findet nur am Vormittag statt.
Sie suchen eine Wohnung mit Garten.|Haus am See|Zwei Zimmer mit eigenem kleinen Garten. Die Wohnung liegt unten im Haus. Platz für Fahrräder gibt es vor der Tür.|Gartenblick|Balkon mit Blick auf den Park, kein Garten. Helle Wohnung im dritten Stock. In fünf Minuten erreichen Sie zu Fuß einen Spielplatz.
Sie möchten im Urlaub Italienisch sprechen lernen.|Lingua|Sprachreise nach Rom mit täglichem Italienischkurs. Am Morgen üben wir Gespräche für den Alltag. Die Nachmittage sind frei.|Italia|Reise nach Rom mit deutschem Reiseleiter, ohne Unterricht. An fünf Tagen sehen Sie die Stadt. Am Abend essen wir zusammen mit Gästen aus Italien.
Sie suchen ein gebrauchtes Fahrrad.|Radmarkt|Jeden Freitag Verkauf von Rädern aus zweiter Hand. Bringen Sie Ihr altes Rad mit oder suchen Sie ein anderes für die Stadt.|Radsport|Nur neue Fahrräder, Reparatur auf Anfrage. Wir machen Ihr gebrauchtes Rad wieder fit. Der Laden ist auch samstags geöffnet.
Sie möchten ohne Fleisch zu Mittag essen.|Grüner Tisch|Vegetarische Mittagsgerichte jeden Tag. Frische Suppen und Salate von zwölf bis drei. Am Abend gibt es auch Fisch.|Grill|Mittags nur Hähnchen mit Reis. Ab 18 Uhr bieten wir außerdem Gemüse und Salate ohne Fleisch an.
Sie suchen einen Babysitter für Samstagabend.|Zeit für Kinder|Studentin betreut Kinder am Wochenende auch abends. Samstags bis Mitternacht. Ich komme gern zu Ihnen und lese den Kleinen etwas vor.|Kleine Welt|Kinderbetreuung werktags bis 16 Uhr, Wochenende geschlossen. Buchen Sie Ihren Platz online auch am Samstag. Wir betreuen Kinder ab drei Jahren.
Sie wollen einen Brief schnell nach Japan schicken.|Express|Briefe weltweit in wenigen Tagen. Auch nach Asien. Geben Sie Ihren Brief bis zwölf Uhr am Schalter ab.|Stadtpost|Schneller Briefdienst nur innerhalb von Berlin. Pakete schicken wir auch ins Ausland. Für Briefe bieten wir eine Lieferung am selben Tag in der Stadt.
Sie möchten einen Film im Freien sehen.|Kino am Fluss|Filme unter freiem Himmel ab 21 Uhr. Bitte eine Jacke mitbringen. Bei Regen fällt der Film leider aus.|Filmhaus|Drei große Säle, alle mit Klimaanlage. Vor dem Kino sitzen Sie draußen im Café. Alle Filme laufen drinnen.
Sie möchten am Flughafen ein Auto abholen.|Airport Mobil|Mietwagen direkt am Terminal. Wir warten direkt nach der Landung auf Sie. Rückgabe auch in der Stadt möglich.|City Car|Unsere einzige Station liegt am Hauptbahnhof. Vom Flughafen fahren Sie mit dem Zug in zwanzig Minuten zu uns.
Sie möchten im Urlaub selbst kochen.|Ferienhaus|Wohnung mit kompletter Küche und Terrasse. Frühstück im Hotel nebenan auf Wunsch. Der Supermarkt ist gleich um die Ecke.|Hotel Stern|Vollpension, keine Küche für Gäste. In unserem Restaurant kocht der Chef jeden Abend frisch für Sie.
Sie suchen einen Arzt, der am Samstag arbeitet.|Praxis Nord|Sprechstunde auch samstags vormittags. Bitte melden Sie sich bis Freitag an. Am Sonntag bleibt die Praxis geschlossen.|Praxis West|Termine nur Montag bis Freitag. Auch am Samstag können Sie online einen Termin für die nächste Woche buchen.
Sie möchten Ihren alten Tisch verkaufen.|Möbelbörse|Wir kaufen gebrauchte Tische und Schränke. Schicken Sie uns ein Foto. Wir nennen Ihnen den Preis und holen die Möbel ab.|Holzwelt|Wir bauen neue Tische nach Wunsch. Alte Tische können wir für Sie reparieren. Wir kaufen keine Möbel an.
Sie möchten ein Foto für Ihren Ausweis machen lassen.|Studio Licht|Passbilder sofort zum Mitnehmen. Auch ohne Termin. Die Bilder für Ihr Dokument bekommen Sie bei uns digital.|Familienfoto|Wir machen nur Hochzeitsfotos. Sie brauchen Bilder für die ganze Familie? Wir kommen zu Ihrer Feier.
Sie suchen kostenloses WLAN für Ihr Handy.|Café Netz|Internet für alle Gäste gratis. Das Passwort für unser WLAN bekommen Sie beim Personal. Keine Anmeldung nötig.|Computerbar|WLAN für zwei Euro pro Stunde. Eine Stunde am Computer ist für Gäste kostenlos. Für eigene Geräte gilt der normale Preis.
Sie möchten in einer Gruppe wandern.|Wanderfreunde|Gemeinsam jeden Sonntag in die Berge. Wir laufen etwa drei Stunden. Neue Mitglieder sind auch ohne Anmeldung willkommen.|Bergladen|Karten und Schuhe für Ihre Tour. Keine Gruppenangebote. Am Sonntag ist der Laden geöffnet. Unsere Mitarbeiter erklären Ihnen den Weg.
Sie brauchen eine neue Brille.|Optik Schulz|Sehtest und Brillen in vielen Farben. Suchen Sie sich bei uns eine Brille aus. Kleine Reparaturen machen wir sofort.|Augenpraxis|Untersuchung und Beratung. Kein Verkauf. Ihre alte Brille bringen Sie bitte zum Termin mit. Wir prüfen Ihre Augen.
Sie möchten abends schwimmen gehen.|Stadtbad|Täglich bis 22 Uhr geöffnet. Ab 18 Uhr sind zwei Bahnen für Erwachsene frei. Kinderkurse nur am Nachmittag.|Kinderbad|Schwimmen für alle bis 15 Uhr. Abends gibt es in der Halle nur Gymnastik. Das Becken bleibt dann geschlossen.
Sie suchen jemanden, der für Ihr Kind eine Geburtstagsfeier organisiert.|Spielhaus|Wir organisieren Kinderfeste mit Kuchen und Spielen. Sie wählen einen Termin am Wochenende und bringen die Gäste. Wir machen den Rest.|Club Nacht|Partys und Konzerte nur für Erwachsene. Geburtstagsfeiern mit Musik bis zwei Uhr morgens. Alle Gäste müssen mindestens 18 Jahre alt sein.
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
Am Automaten|Nur Barzahlung. Keine Scheine. Bitte passend bezahlen.|Man braucht Münzen.|1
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
Im Geschäft|Reduzierte Ware können Sie nicht zurückgeben.|Sie können die Jacke aus dem Sonderangebot zurückgeben.|0
Im Park|Bitte nehmen Sie Ihren Müll wieder mit.|Abfall soll man nicht im Park lassen.|1
`);

const field=(label,...answer)=>({label,answer});
const select=(label,choices,correct)=>({label,choices,answer:[correct]});
const forms=[
  {
    title:"Kochkurs",
    situation:"Ina Berg wohnt in der Marktstraße 8 in 04109 Leipzig. Sie möchte mit zwei Freundinnen kochen lernen. Alle drei essen kein Fleisch. Am Freitag arbeiten sie, am Dienstag haben sie Zeit.",
    fields:[{label:"Name",given:"Ina Berg"},field("Wohnort","Leipzig"),field("PLZ","04109"),
      field("Personen insgesamt","3","drei"),select("Kurstag",["Freitag","Dienstag"],"Dienstag"),
      select("Menü",["vegetarisch","mit Fleisch"],"vegetarisch")]
  },
  {
    title:"Fahrradtour",
    situation:"Leon Frei und sein Bruder kommen am Samstag mit dem Zug nach Dresden. Am Bahnhof möchten sie für einen Tag zwei Räder mieten. Jeder hat seinen eigenen Helm dabei. Leon hat keine Karte und bezahlt mit Geldscheinen.",
    fields:[{label:"Name",given:"Leon Frei"},field("Stadt","Dresden"),field("Anzahl der Fahrräder","2","zwei"),
      field("Wochentag","Samstag","Sa.","Sa"),select("Helme mieten",["ja","nein"],"nein"),
      select("Zahlung",["mit Karte","bar"],"bar")]
  },
  {
    title:"Hotelzimmer",
    situation:"Sara Wolf aus Kiel reist mit ihrer Tochter am 12. Mai nach Berlin. Am Morgen des 15. Mai fahren beide wieder nach Hause. Sie möchten zusammen in einem Zimmer schlafen und morgens im Hotel essen.",
    fields:[{label:"Name",given:"Sara Wolf"},field("Anreise (Tag.Monat)","12.05.","12. Mai","12. Mai."),
      field("Anzahl der Nächte","3","drei"),field("Wohnort","Kiel"),
      select("Zimmer",["Doppelzimmer","Einzelzimmer"],"Doppelzimmer"),
      select("Frühstück",["ja","nein"],"ja")]
  },
  {
    title:"Stadtführung",
    situation:"Ali Beck aus Köln besucht am Freitag mit vier Freunden Hamburg. Die Freunde verstehen kein Deutsch, aber alle sprechen Englisch. Bis 13 Uhr sind sie im Museum. Danach möchten sie die Stadt zu Fuß sehen.",
    fields:[{label:"Name",given:"Ali Beck"},field("Stadt der Führung","Hamburg"),field("Personen insgesamt","5","fünf"),
      field("Wochentag","Freitag","Fr.","Fr"),select("Beginn",["10 Uhr","15 Uhr"],"15 Uhr"),
      select("Sprache",["Englisch","Deutsch"],"Englisch")]
  },
  {
    title:"Konzertbesuch",
    situation:"Kim Hahn möchte mit ihrem Mann und ihren beiden Kindern am Sonntag ein Konzert besuchen. Sie möchten auch bei gutem Wetter lieber drinnen sitzen. Bitte schicken Sie die Karten an die Familie in der Ringstraße 7 in 53111 Bonn.",
    fields:[{label:"Name",given:"Kim Hahn"},field("Karten für Erwachsene","2","zwei"),
      field("Karten insgesamt","4","vier"),field("PLZ","53111"),
      select("Plätze",["im Garten","im Saal"],"im Saal"),select("Versand",["per Post","per E-Mail"],"per Post")]
  }
];
const writing=parse(`
Sie haben Ihren Schlüssel im Café verloren. Schreiben Sie an das Café.|Wann waren Sie dort?|Wie sieht der Schlüssel aus?|Wie kann man Sie erreichen?|Sehr geehrte Damen und Herren, gestern Nachmittag war ich in Ihrem Café. Ich habe meinen Schlüssel verloren. Er ist klein und hat ein rotes Band. Bitte schreiben Sie mir eine E-Mail. Mit freundlichen Grüßen, Ina
Sie haben ein neues Fahrrad. Laden Sie Ihren Freund Peter zu einer Fahrt ein.|Warum schreiben Sie?|Wann und wo treffen Sie sich?|Was soll Peter mitbringen?|Lieber Peter, ich habe ein neues Rad und möchte mit dir eine Tour machen. Treffen wir uns am Samstag um zehn am See? Bring bitte etwas zu trinken mit. Viele Grüße, Leon
Sie möchten ein Zimmer buchen. Schreiben Sie an das Hotel Mitte.|Wann reisen Sie an?|Wie lange bleiben Sie?|Fragen Sie nach einem Parkplatz.|Sehr geehrte Damen und Herren, ich möchte bei Ihnen ein Zimmer buchen. Ich komme am 12. Mai und bleibe zwei Nächte. Haben Sie einen Parkplatz für mein Auto? Mit freundlichen Grüßen, Sara
Ihre Freundin Luisa zieht um. Schreiben Sie ihr.|Bieten Sie Hilfe an.|Wann haben Sie Zeit?|Fragen Sie nach der neuen Adresse.|Liebe Luisa, ich möchte dir beim Umzug helfen. Am Freitag habe ich ab zehn Uhr Zeit. Ich kann auch mein Auto mitbringen. Wie ist deine neue Adresse? Viele Grüße, Ali
Sie möchten Karten für ein Konzert kaufen. Schreiben Sie an die Theaterkasse.|Für welches Konzert?|Wie viele Karten brauchen Sie?|Fragen Sie nach dem Preis.|Sehr geehrte Damen und Herren, ich möchte gern das Konzert am Samstagabend besuchen. Ich brauche drei Karten für meine Familie. Wie viel kosten die Karten zusammen? Mit freundlichen Grüßen, Kim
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
🥛|Milch|Geben Sie mir bitte die Milch.|Ja, hier bitte.
🚪|Tür|Machen Sie bitte die Tür zu.|Gern. Soll ich auch das Fenster schließen?
✏️|Bleistift|Kann ich Ihren Bleistift haben?|Tut mir leid, ich brauche ihn gerade selbst.
📷|Foto|Machen Sie bitte ein Foto von mir.|Gern. Wo soll ich stehen?
🪟|Fenster|Öffnen Sie bitte das Fenster.|Welches Fenster meinen Sie?
🧂|Salz|Kann ich bitte das Salz haben?|Bitte schön. Brauchen Sie auch Pfeffer?
📞|Telefon|Rufen Sie mich bitte morgen an.|Ja, wann haben Sie Zeit?
🪑|Stuhl|Bringen Sie mir bitte einen Stuhl.|Leider sind alle Stühle besetzt.
🗺️|Stadtplan|Zeigen Sie mir bitte den Stadtplan.|Hier ist er. Was suchen Sie?
☕|Kaffee|Kann ich einen Kaffee bekommen?|Mit Milch oder ohne?
💡|Licht|Machen Sie bitte das Licht an.|Ja, einen Moment bitte.
🧳|Koffer|Helfen Sie mir bitte mit dem Koffer.|Natürlich. Ich nehme den großen Koffer.
🍎|Apfel|Geben Sie mir bitte einen Apfel.|Möchten Sie einen roten oder einen grünen?
🚲|Fahrrad|Kann ich Ihr Fahrrad leihen?|Leider nicht. Es ist kaputt.
⌚|Uhr|Sagen Sie mir bitte die Uhrzeit.|Es ist halb drei.
📖|Buch|Lesen Sie mir bitte etwas vor.|Gern. Welche Geschichte möchten Sie hören?
🍞|Brot|Kaufen Sie bitte ein Brot.|Tut mir leid, die Bäckerei ist schon zu.
🚕|Taxi|Bestellen Sie mir bitte ein Taxi.|Gern. Für wie viele Personen?
💧|Wasser|Bringen Sie mir bitte Wasser.|Lieber mit oder ohne Eis?
🔑|Schlüssel|Geben Sie mir bitte den Schlüssel.|Welchen denn? Den für die Haustür?
`);

export const papers = writing.map(([task,p,q,r,sample],i)=>{
  const prefix="paper-"+(i+2)+"-";
  const group=(list,size,key,convert)=>list.slice(i*size,(i+1)*size).map((parts,j)=>({
    id:prefix+key+"-"+j,...convert(parts,j)
  }));
  function choice([intro,text,correct,...options],j){
    const answer=(i+j)%3;
    options.splice(answer,0,correct);
    const reverse = [1,9,10,16,18,23,28].includes(i*6+j);
    const script=text.includes(";") ? text.split(";").map((text,k)=>({s:Boolean(k%2)!==reverse?"m":"f",text})) : text;
    const caller=["f","m","f","m","f", "m","f","m","f","m", "m","f","m","f","m", "m","f","f","m","f", "f","m","f","m","f"];
    return {intro,script,options,answer,s:caller[i*5+j] || "f"};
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
    schreiben1:[{id:prefix+"form",...forms[i]}],
    schreiben2:[{id:prefix+"message",formal:i%2===0,task,points:[p,q,r],sample:sample.replace(", ",",\n").replace(/ (Viele Grüße|Mit freundlichen Grüßen), /,"\n$1\n")}],
    sprechen2:group(themes,2,"theme",([thema,word,q,a,w2,q2,a2])=>({thema,cards:[{word,q,a},{word:w2,q:q2,a:a2}]})),
    sprechen3:group(cards,4,"card",([icon,label,request,response])=>({icon,label,request,response})),
  };
});
