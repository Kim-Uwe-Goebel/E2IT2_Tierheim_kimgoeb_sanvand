# E2IT2_Tierheim_kimgoeb_sanvand
Repository für das Webentwicklung Projekt.

## Inhalt unserer Website
Unsere Idee ist eine fiktive Tierheim-Website, auf der Tiere vorgestellt werden und Interessenten über ein Formular Kontakt aufnehmen können.
Außerdem soll sie auch viele Informationen zu Tierhaltung enthalten und über Rassetiere/Qualzuchten informieren.

## Seiten und Funktionen
- "Startseite" (index.html) Vorstellung des Tierheims mit ersten Bildern
- "Unsere Tiere" mit Bildern und Vorstellung der Tierarten und einer Liste/Tabelle der wichtigen Daten
- "Welches Tier passt zu mir?" mit einem interaktiven Matching-System
- "Interesse" mit der Tiervorstellung und einem Formular zur Kontaktaufnahme
- "Tierschutz und Qualzucht" mit wichtigen Informationen
- "Spenden für Tierheime in der Nähe"  mit einem Spendenformular mit Auswhlfeldern

## Aufteilung der Seiten
- Startseite: Kim & Sanne
- UnsereTiere: Kim
- Welches Tier passt zu mir: gemeinsam
- Interesse: Sanne
- Informationen zu Tierschutz und Qualzucht: Sanne
- Spenden: Kim

## Geplante Features/Brainstorming zu Beginn
- Grundstruktur Hauptseite
- Erste Tiere anlegen
- Ideen für die Gestaltung Sammeln

## Nicht im unterricht behandelte Themen:
### 1. Button: 
Ein Button ist ein feld auf unseren Seiten, der einen Link oder ähnliches Öffnet. 
Mit Hilfe von ihm wollen wir unsere Links etwas schöner darstellen und das Kontaktformular 
zugänglicher machen. Die "welches Tier passt zu mir" seite soll auch auswählbare optionen 
bekommen die man über den Button auswählt.

Funktionieren tut er wie folgt: 
Man gibt auf einer .html seite das Wort "Button" ein und drückt Enter. Daraufhin erscheint: 

```<button></button>```

Zwischen dem ersten n von "Button" und >, muss nun ein type gewählt werden. 
Es gibt 3 möglichkeiten die nun gewählt werden können:

button - keine vordefinierte funktion, reine Klickfläche
reset - setzt alle Felder der Seite wieder auf den Startwert
submit - sendet die eingegebenen Daten an eine selbstwählbare Zieladresse
-> da wir "submit" sicherlich für unser Kontaktformular verwenden werden 
erkläre ich das nun mal noch nicht ausführlicher.

Nun haben wir z.B.:

```<button type="button"></button>```

Jetzt können wir noch eine Beschriftung auf unseren Button packen. Dafür schreiben wir den ausgewählten Text zwischen das > nach "button" und vor das < vor dem /. 

Z.B.:

```<button type="button">Kontaktformular</button>```

Fertig ist der Button der "noch" nichts macht. 

### 2. ```<details>``` und ```<summary>```: 
Das Element ```<details>``` ermöglicht es, Informationen ein und auszuklappen, 
ohne dass zusätzliches JavaScript benötigt wird. 
Dadurch bleibt unsere Webseite übersichtlicher und anschaulicher, 
da zusätzliche Informationen nur bei Bedarf angezeigt werden. 

Innerhalb des ```<details>``` wird das Element ```<summary>``` verwendet. 
Dieses stellt die sichtbare Überschrift beziehungsweise den klickbaren Bereich dar. 
Der Text innerhalb von ```<summary>``` ist zunächst für den Benutzer sichtbar. 
Erst durch einen Klick darauf wird der restliche Inhalt des ```<details>``` - Element eingeblendet. 

Bsp.:
- vor dem Klicken:

"> klickbarer Titel" 

- nach dem Klicken:

"v klickbarer Titel"

Inhalt, der ein- und ausgeblendet werden soll.

Wenn bei der ```<details>``` funktion noch ein "open" eingebaut wird: ```<details open>``` -ist der
ein- bzw ausblendbare teil beim betreten der Seite automatisch geöffnet. 

### 3. position: relative und position: absolute:
Diese CSS-Eigenschaften werden verwendet, um Elemente gezielt auf einer Webseite zu positionieren. 

Position: relative legt fest, dass sich ein Element weiterhin an seiner normalen Position im Seitenaufbau befindet. 
Zusätzlich kann es mit den Eigenschaften "top", "right", "bottom" oder "left" 
von seiner ursprünglichen Position verschoben werden.

Bsp.: (CSS)
```css
.box{
    position: relative;
    left: 20px;
}
```
- Das Element wird dabei 20 Pixel nach rechts verschoben, bleibt aber weiterhin Teil des normalen Seitenlayouts.

position: absolute positionieret ein Element unabhängig vom normalen Seitenaufbau.
Die Position wird dabei anhand des nächsten übergeordneten Elements bestimmt, 
das position: "relative", "absolute" oder "fixed" besitzt. 

Bsp: (CSS)
```css
.container{
    position: relative;
}

.box{
    position: absolute;
    top: 10px;
    right: 10px;
}
```

- In diesem Beispiel dient ".container" als Bezugspunkt. 
Das Element ".box" wird 10 Pixel vom oberen und 10 Pixel vom rehcten Rand des Containers entfernt positioniert. 

Oft werden "position: relative" und "position: absolute" gemeinsam verwendet. 
Das übergeordnete Element erhält "position: relative", 
damit sich das untergeordnete Element mit "position: absolute" innerhalb dieses Bereichs positionieren kann. 
Dadurch lassen sich beispeilsweise Buttons, Icons, Texte oder Bilder an einer ganz bestimmten Stelle platzieren. 

### 4. z-index:
Die CSS-Eigenschaft z-index legt fest, in welcher Reihenfolge Elemente übereinander dargestellt werden. 
Sie bestimmt also, welches Element im Vordergrund und welches im Hintergrund angezeigt wird.
Ein höherer z-index-Wert bedeutet, dass das betreffende Element vor 
Elementen mit einem niedrigeren Wert angezeigt wird.

Bsp.: (CSS)
```css
.box-1{
    position: absolute;
    z-index: 1;
}

.box-2{
    position: absoulte;
    z-index: 2; 
}
```

In diesem Beispiel überlagern sich die beiden Elemente. 
Da ".box-2" einen höheren z-index besitzt als ".box-1", wird ".box-2"vor ".box-1" dargestellt.

Die Eigenschaft z-index funktioniert nur bei Elementen, die eine Positionierung besitzen, beispielsweise durch 
position: relative, position: absolute, position: fixed oder position: sticky.

z-index wird häufig verwendet, um Menüs, Bilder, Texte, Buttons oder andere Elemente
gezielt im Vordergrund oder Hintergrund anzuzeigen. 
Wir haben es verwendet um eine Anfahrst-Karte zu designen. 
Dadurch kann die Darstellung einer Webseite übersichtlicher und benutzerfreundlicher gestaltet werden.

### 5. transition und transform:
Mit der Eigenschaft transition lassen sich Änderungen von css-Werten über einen bestimmten Zeitraum weich animieren.
Transition legt also fest, wie lange und mit welcher Beschleunigung die Veränderung sichtbar wird,
während transform besimmt, wie ein Element verändert wird.

BSp.: (CSS)
```css
.vermittlung-tier {
    transition: transform 0.3s;
}

.vermittlung-tier:hover {
    transform: translateY(-5px);
}
```
translateY: Bewegt das Element entlang der Y-Achse. Negative Werte verschieben nach oben, positive Werte nach unten.

### 6. JavaScript
Auf unserer Seite "Welches Tier passt zu mir?" verwenden wir JavaScript für die Auswertung des Haustier-Quizzes.
Damit werden die Antworten automatisch ausgewertet um das passende Tier anzuzeigen.
Hierfür haben wir ein Punktesystem erstellt und je nach Antwort bekommmt jedes Tier Punkte dazu oder abgezogen.
Das Tier mit den meisten Punkten wird dann mit einem Bschreibungstext und einem passenden Bild angezeigt

 --- JavaScript in HTML einbinden ---
Der javaScript Code ist in einer seperaten Datei ("quiz.js") und wird dann am Ende der Datei vor dem </body>-Tag eingebunden.

Bsp.:
```html
<script src="quiz.js"></script>
```
Die Datei wird erst am Ende eingebunden, damit die benötigten HTML-Elemente bereits geladen wurden,
bevor der JavaScript-Code ausgeführt wird.

Hier noch ein paar weitere Befehle erklärt:
1. document.getElementByID() -> JavaScript greift auf ein bestimmtes HTML-Element mit passender ID zu
2. addEentListener() -> JavaScript wartet dadurch auf ein bestimmtes Ereignis um dann erst den folgenden Code auszuführen
3. event.preventDefault() -> Damit verhindern wir, dass die Seite beim Absenden des Formulars neu geladen wird
4. let und .value -> Mit let kann eine Variable erstellt und mit .value der Wert eines Formularfeldes ausgelesen und zugwiesen werden
5. if, else if und else -> Damit werden Bedingungen überprüft und der dazugehörige Code ausgeführt
6. Operatoren += und -= -> addiert und subtrahiert einen Wert zu einem bisherigen Wert einer Variable
7. Math.max() -> Damit kann der größte Wert aus mehreren Zahlen ermittelt werden
8. vergleichsoperatoren und logische Operatoren:
    - === : Werte und Datentypen stimmen exakt überein
    - !== : Werte oder Datentypen stimmen nicht überein
    - > : größer als
    - && : und (mehrere Bedingungen verknüpfen)
9. textContent -> Dadurch kann der Text eines HTML-Elements verändert werden
10. hidden -> Hiermit kann ein Element zunächst ausgeblendet werden

--- Zusammenfassung ---
Durch die Verwendung von JavaScript konnten wir auf unserer Webseite ein interaktives Quiz erstellen.
Der Anwender beanwortet 4 Fragen mit vordefinierten Antwortmöglichkeiten. 
Die Antworten werden ausgelesen und anhand eines selbst erstellten Punktesystems ausgewertet.
Dann wird abhängig vom Punktestand ein individueller Titel, ein Beschreibungstext und ein passendes Bild angezeigt.
Die Gestaltung der Ergebnisbox ist über css. Durch Flexbox werden Bild und Text nebeneinander angeordnet.
Auf kleineren Bildschirmen werden diese durch Media Queries untereinander dargestellt.

Ablauf:
                1. Benutzer beantwortet die Fragen
                        (HTML-Formular)
                2. Benutzer klickt auf "Ergebnis anzeigen"
                        (add.Eventlistener())
                3. Antworten werden ausgelesen
                        (getElementsByID() und .value)
                4. Punkte werden vergeben
                        (if, else if, += und -=)
                5. Höchster Punktestand wird ermittelt
                        (Math.max())
                6. Passendes Ergebnis wird eingefügt
                        (textContent, .src und .alt)
                7. Ergebnisbox wird sichtbar 
                        (.hidden = false)

## erledigt am 30.09.2026:
- Startseite ausgefüllt, Bilder und Links hinzugefügt
- Auf allen Unterseiten den "zurück" Button hinzugefügt und die Seitenbeschreibungen ergänzt

## Woche 2: 05.10 - 11.10.2026

Kim: 
- Hauptseite mit CSS überarbeiten
    - Farbe
    - Allgemeine überarbeitung für bessere Anschaulichkeit

- unsere Tiere -> Bilder und Beschreibungen angefügt
    - Katzen
    - Hunde
    - Vögel
    - "Unsere Tiere" mit CSS überarbeitet
    
- Button beschreibung im README.md + einbau auf der index seite
    - Kontaktformular 
    - Spenden für Tierheime in deiner Nähe
    - Interessantes

## Woche 3: 12.10. - 18.10.2026

Kim: 
- CSS link und Button designs erstellt
- Hauptseite und unsere Tiere mit dem neu gelernten überarbeitet
- CSS seite Farben überarbeitet 
- Beschreibungs- und Namenstext überarbeitet
- Rand auf allen seiten eingefügt
- Links überarbeitet
- Liste mit Services die wir anbieten hinzugefügt
- Diese Liste mit dem neu gelernten überarbeitet
- Footer hinzugefügt
- Layout des Footers und der Liste überarbeitet
- Feinschliff und vereinheitlichung

## Woche 4 und 5: 19.10. - 01.11.2026

Kim:
- Unsere tiere überarbeitet 
- Fehler korrigiert
- Neu gelerntes eingefügt
- Struktur auf unsere Tiere angepasst
- verlinkung zu Tierschutz und Qualzucht eingebaut
- Überschrifen und neue Texte eingebaut und angepasst
- Buttons angepasst

Sanne:
- Farbdesign angepasst
- Auf allen Seiten Footer hinzugefügt
- Strukturtags hinzugefügt auf: Tierschutz&Qualzucht, index
- tierschutz.css erstellt und auf Tierschutzsseite verlinkt
- Seite "Tierschutz und Qualzuchten" ergänzt
  # Ideen für nächstes mal:
  - genauere Infos zu den Tieren, Herkunft mit Karte oder Geburtsdatum usw
  - Interessante Infos
  - Kreative Innovationen/Ideen
  - 2 leere Seiten ergänzen
  - andere Tierheim-Seiten als Inspo nehmen, was gehört noch dazu?

## Woche 6: 02.11. - 08.11.2026

gemeinsam:
- Grid auf index.html eingebaut
- Öffnungszeiten hinzugefügt auf Startseite (ausklappbar)
- Karte hinzugefügt auf Startseite
- Grid mit Öffnungszeiten und Karte gemacht
- README ```<details>``` und ```<summary>```, "position: relative und position: absolute" und "z-index" hinzugefügt.
- README Codeblöcke für codebeispiele ergänzt 

Kim:
- Grid auf Unsere Tiere hinzugefügt

Sanne:
- Grid auf der Tierschutz&Qualzucht-Seite hinzugefügt

## Woche 7: 09.11. - 15.11.2026

gemeinsam: 
- Flexbox bei "nav" hinzugefügt
- Kleine anpassungen in der Style.css
- README angepasst

Kim:
- Flexbox auf unsere Tiere eingebaut

Sanne:
- Flexbox auf der Tierschutz&Qualzucht-Seite hinzugefügt

## Woche 8: 16.11. - 22.11.2026

gemeinsam:
- Responsives design auf Index eingebaut
- Karte Responsive gemacht (Tablet + Phone)

Kim:
- Welches Tier passt zu mir erstellt + CSS + Responsives Design
- Responsives Design auf Unsere Tiere eingebaut
- Kleine änderungen am UnsereTiere.css code
- Ansichten überarbeitet

Sanne:
- Tierschutz&Qualzucht Seite responsiv gemacht
- WelchesTierPasstZuMir-Seite ergänzt
- Interesse an einem Tier - Seite ergänzt
- transition und transform in README erklärt

## Woche 9: 23.11. - 29.11.2026

gemeinsam: 
- Neuer Button auf den Navs ergänzt
- Neue Seite Spenden.html hinzugefügt 
- Gestaltung der Spenden Seite
- Formular auf Spenden.html hinzugefügt

## Woche 10: 30.11. - 06.12.2026

gemeinsam: 
- Barrierefreiheit verbessert
- Responsives Design überarbeitet
- Formular auf Spenden.html zugänglicher gemacht
- Allgemeine überarbeitungen
- Farben geändert

## Woche 11: 07.12. - 13.12.2026

Kim:
- Positionen (fixed) hinzugefügt
- Positionen (absolute) überarbeitet (Karte auf der Index seite) 
- Logo auf der startseite hinzufgefügt 
- README ergänzt

Sanne:
- Positionen (Sticky) hinzugefügt 
- Home Button hinzugefügt 
- ICON hinzugefügt
- CSS Ordner erstellt 
- Farbliche Anpassungen

## Woche 12: 14.12. - 20.12.2026

Kim:
- Bug mit Startseite-Button gefixt

Sanne:
- Style grundlegend verbessert
- Karte verbessert
- Tabelle und Formular auf Interesse-Seite hinzugefügt
- haustier-Quiz mit JavaScript erstellt
- Readme ergänzt
