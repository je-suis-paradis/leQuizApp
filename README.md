╔══════════════╗
║•the Quiz App•║
╚══════════════╝
En tydlig uppgift: skapa en webb-app som låter användaren
utmana sig själv och sina vänner i klassisk allmänbildning.

STACK:

- HTML - CSS - JavaScript -
  -- dessutom använder vi JSON för att spara quiz-data i
  -- localstorage

╔══════╗
║•HTML•║
╚══════╝
Väljer en relativt rättfram struktur i projektet. Dels
för att uppgiften är kursens första, men även för att
G (eller i värsta fall IG) är de två betyg som delas ut.

Hygien:
Innanför <head>-taggarna lägger vi länkar till
Google Fonts, för att vi vill ge appen personlighet
och det lilla extra. Och enligt praxis länkar vi
även vårt stylsheet här.

        För att skapa tydlighet delar vi in varje enskild
        del av appen i sections för att tydligt avgränsa,
        men även göra de olika delarna enkelt nåbara.

Oklart om jag följer standard eller praxis i mitt rätt
så aggressiva användande av id, men min tanke är,
ju fler särskiljande attribut vi ger våra olika delar,
desto enklar blir det, om vi skulle välja att skala upp
projektet och fler devs behöver arbeta med koden.

Använder även det globala 'hidden'-attributet för att
hålla saker så minimala som möjligt, och låta JavaScript-
filen sköta de funktionerna när de behövs.

╔═════╗
║•CSS•║
╚═════╝
Okej, det här är ingen kurs i webbdesign. Eller är det det!?
Eftersom det går tretton web devs på dussinet, så föll mitt
val på en bredare utbildning där jag lär mig hela flödet.
När jag bestämde mig för att omskola mig efter 20 år som
copywriter, så var det främst webbdesign som, enligt mina
kalkyler, gav mig bäst framtidsutsikter. Jag tänker att en
skrivande fullstack-utvecklare med 20 års erfarenhet inom
kommunikation och marknadsföring ger mig lite edge
gentemot konkurrensen.

Det är alltså därför jag väljer, och kommer så också göra
genomgående i den här kursen, att lägga lika mycket tid på färg,
form, som på det andra. Det är en heads-up på vad som komma skall.

using 'var' for colors, fonts, etc.,
to make future updates easier and swifter

        using rem for font sizing to make sense
        of that concept when working with the
        app's typography

        buttons:
            states: adding some slight changes
            to the resting and hover state of
            the buttons to add a more dynamic feel
            to the quizzing experience

╔════╗
║•JS•║
╚════╝

╔══════╗
║•DATA•║
╚══════╝

1 WHAT'S INSIDE:
├── A welcoming headline (h1) — something fun!
├── A short tagline (paragraph)
├── A container for quiz cards (we'll populate these later)
│ └── For now, just an empty div with id="quiz-list"
└── A "Create Your Own Quiz" button

2 WHAT'S INSIDE:
├── Quiz title (h2) — will be filled by JavaScript
├── Question counter ("Question 3 of 10")
├── The question text (paragraph or h3)
├── Answer options container (div with id="options-container")
│ └── Will hold 4 radio button options (JS will create these)
└── Navigation area
└── "NEXT ▶︎" button (changes to "DONE ●" on last question)

3 WHAT'S INSIDE:
├── Headline (h1) — "Create Your Quiz" or similar
├── Form area (not a <form> tag, just divs for now)
│ ├── Quiz title input
│ ├── Quiz description input (optional, short)
│ └── Questions container (id="questions-container")
│ └── We'll dynamically add question blocks here
├── "Add Another Question" button
├── Warning text — "Check for typos!" (in tomato color)
└── "Save Quiz" button

4 WHAT'S INSIDE:
├── Headline — "Your Result!" or "Quiz Complete!"
├── Score display (e.g., "7 / 10")
├── Maybe a little message based on score (optional)
└── Two buttons:
├── "↻ Play Again"
└── "▶︎ Take Another Quiz"
