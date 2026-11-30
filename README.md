# Lillys appar

Lillys webbappar. Varje app ligger i en egen mapp med en `index.html`.

- `index.html`: startsidan med länkar till apparna
- `hello/`: en första exempelapp

Ny app: skapa en mapp, lägg en `index.html` i den och lägg till en länk på startsidan.

## Alla appar ska vara PWA

Varje app ska gå att installera på mobilen och fungera utan nät. Det betyder att varje appmapp har:

- `manifest.json` med namn, ikoner, `start_url` och `display: standalone`, länkad från `index.html`
- ikoner i 192 och 512 pixlar
- en service worker (`sw.js`) som sparar appens filer och registreras från `index.html`

Testa lokalt: `python3 -m http.server` och öppna http://localhost:8000
