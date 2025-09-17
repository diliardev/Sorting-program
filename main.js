let lines = [
   "Node.js ist eine plattformübergreifende Open-Source-JavaScript-Laufzeitumgebung, die JavaScript-Code außerhalb eines Webbrowsers ausführen kann.",
  "Damit kann zum Beispiel ein Webserver betrieben werden.",
  "Node.js wird in der JavaScript-Laufzeitumgebung V8 ausgeführt, die ursprünglich für Google Chrome entwickelt wurde, und bietet eine ressourcensparende Architektur, die eine besonders große Anzahl gleichzeitig bestehender Netzwerkverbindungen ermöglicht.",
  "Node.js wurde ursprünglich von Ryan Dahl 2009 entwickelt, einem Software-Entwickler aus San Diego, Kalifornien.",
  "2018 stellte Ryan Dahl mit Deno einen Nachfolger für Node.js vor, der einige als grundlegende Probleme identifizierte Eigenschaften von Node.js beheben soll.",
  "Die Skriptsprache JavaScript gibt eine ereignisgesteuerte Architektur vor.",
  "Diese hat im Server-Betrieb den Vorteil, pro bestehender Verbindung weniger Arbeitsspeicher zu benötigen als bei vergleichbaren Anwendungen, die für jede geöffnete Verbindung einen eigenen Thread starten.",
  "Node.js wird mit besonderem Fokus auf die Performance entwickelt.",
  "So kommt nonblocking I/O statt standardmäßigem blockierendem I/O zum Einsatz.",
  "Zugriffe auf das Netzwerk und Dateisystem werden über die von Libuv bereitgestellte Ereignisschleife (event loop) und den darunterliegenden Thread Pool abgearbeitet.",
  "Dadurch werden weniger eigene Threads erstellt und der Overhead minimal gehalten.",
  "Cartago nutzt JavaScript in der Projektentwicklung."
];


// Sortierung
lines.sort((a, b) => {
  let wordsA = a.split(" ");   // ich teile die Zeile in Wörter
  let wordsB = b.split(" ");

  let thirdA = wordsA[2] || "";  // ich nehme das 3. Wort (falls es keins gibt, nehme ich einen leeren String)
  let thirdB = wordsB[2] || "";

  if (thirdA < thirdB) return -1;   // wenn das dritte Wort kleiner ist → stelle ich die Zeile früher
  if (thirdA > thirdB) return 1;    // wenn es größer ist → stelle ich sie später

  // wenn die dritten Wörter gleich sind → vergleiche ich das 4. Wort
  let fourthA = wordsA[3] || "";
  let fourthB = wordsB[3] || "";

  if (fourthA < fourthB) return -1;
  if (fourthA > fourthB) return 1;
  return 0;   // wenn auch das 4. Wort gleich ist → betrachte ich die Zeilen als gleich
});

console.log(lines.join("\n"));