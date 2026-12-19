// Erstellt Funktion "auswertung", welche dann in HTML aufgerufen wird
function auswertung() {
    // Wandelt die jeweiligen Eingaben in Variablen um
    let zeit = document.getElementById("quiz-zeit").value;
    let wohnen = document.getElementById("quiz-wohnen").value;
    let aktivitaet = document.getElementById("quiz-aktivitaet").value;
    let erwartung = document.getElementById("quiz-erwartung").value;

    if (zeit === "" || wohnen === "" ||
    aktivitaet === "" || erwartung === "") {
    document.getElementById("quiz-ergebnis").hidden = true;
    alert("Bitte beantworte zuerst alle Fragen!");
    return;
    }

    // Punktestand auf 0 setzen
    let hund = 0;
    let katze = 0;
    let vogel = 0;

    // Frage 1 (Zeit), Punkte je nach Wert vergeben
    if (zeit === "wenig") {
        hund -= 2;
        katze += 3;
        vogel += 6;
    }

    else if (zeit === "mittel") {
        hund += 1;
        katze += 2;
        vogel += 2;
    }

    else if (zeit === "viel") {
        hund += 3;
        katze += 1;
        vogel += 1;
    }

    // Frage 2 (Wohnsituation), Punkte je nach Wert vergeben
    if (wohnen === "klein") {
        katze += 1;
        vogel += 2;
    }

    else if (wohnen === "gross") {
        hund += 2;
        katze += 2;
        vogel += 1;
    }

    else if (wohnen === "haus") {
        hund += 3;
        katze += 2;
        vogel += 2;
    }

    // Frage 3 (Aktivität), Punkte je nach Wert vergeben
    if (aktivitaet === "ruhig") {
        katze += 2;
        vogel += 1;
    }

    else if (aktivitaet === "mittel") {
        hund += 2;
        katze += 2;
        vogel += 1;
    }

    else if (aktivitaet === "aktiv") {
        hund += 3;
        katze += 2;
        vogel += 1;
    }

    // Frage 4 (Erwartungen), Punkte je nach Wert vergeben
    if (erwartung === "aktivitaeten") {
        hund += 5;
        katze += 2;
        vogel -= 2;
    }

    else if (erwartung === "gesellschaft") {
        hund += 2;
        katze += 4;
        vogel += 1;
    }

    else if (erwartung === "beobachten") {
        katze += 2;
        vogel += 4;
    }

    // Höchste Punktzahl ermitteln
    let maximum = Math.max(hund, katze, vogel);

    // Variablen für das Ergebnis erstellen
    let titel = "";
    let text = "";
    let bild = "";
    let bildAlt = "";

    // Ergebnis bestimmen und Ergebnistext individuell erstellen
    if (hund === maximum && hund > katze && hund > vogel) {
        titel = "Ein Hund könnte zu dir passen!";
        text = "Du bist gerne aktiv und möchtest viel Zeit mit deinem tierischen Begleiter verbringen. Ein Hund könnte gut zu deinem Alltag passen.";
        bild = "images/Goldi.jpg";
        bildAlt = "Golden Retriever";
    }

    else if (katze === maximum && katze > hund && katze > vogel) {
        titel = "Eine Katze könnte zu dir passen!";
        text = "Du wünschst dir einen sozialen und zugleich selbstständigen Begleiter. Eine Katze könnte gut zu deinem Alltag passen.";
        bild = "images/Katzi.jpg";
        bildAlt = "Katze";
    }

    else if (vogel === maximum && vogel > katze && vogel > hund) {
        titel = "Ein Vogel könnte zu dir passen";
        text = "Du hast Freude daran, Tiere zu beobachten und zu beschäftigen. Vögel benötigen ausreichend Platz, täglichen Freiflug und passende Artgenossen.";
        bild = "images/Vogeli.jpg";
        bildAlt = "Zwei Wellensittiche";
    }

    else {
        titel = "Mehrere Tierarten könnten zu dir passen!";
        text = "Deine Antworten ergeben keine eindeutige Empfehlung. Informiere dich genauer über die Bedürfnisse der verschiedenen Tierarten.";
    }

    // Ergebnis in HTML einbinden mit zugehörigen ids
    document.getElementById("ergebnis-titel").textContent = titel;
    document.getElementById("ergebnis-text").textContent = text;

    // Passendes Tierbild anzeigen, hidden in html umkehren
    let ergebnisBild = document.getElementById("ergebnis-bild");

    if (bild !== "") {
        ergebnisBild.src = bild;
        ergebnisBild.alt = bildAlt;
        ergebnisBild.hidden = false;
    }

    else {
        ergebnisBild.hidden = true;
    }

    // Ergebnis sichtbar machen mit zugehöriger id, das "hidden" in html umkehren
    document.getElementById("quiz-ergebnis").hidden = false;
}