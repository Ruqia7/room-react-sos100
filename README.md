# Grupprumsbokning — React SPA

En React-applikation som visar tillgängliga grupprum och aktiva bokningar från bibliotekets bokningssystem.

## Vad applikationen gör

- Visar tillgängliga grupprum hämtade från RoomService API
- Visar aktiva bokningar i realtid
- Anropar ett REST API med API-nyckelautentisering
- Responsiv design med bibliotekstema

## Hur man kör applikationen

### Krav
- Node.js installerat
- RoomService API måste vara igång (lokalt eller på Azure)

### Installation
```bash
npm install
```

### Starta applikationen
```bash
npm run dev
```

Öppna sedan `http://localhost:5173/` i webbläsaren.

### Koppling mot API

Applikationen anropar RoomService API på Azure:
```
https://app-sos100-roomservice.azurewebsites.net
```

API-nyckeln skickas med i varje anrop via headern `X-API-KEY`.

## AI-användning

### Vad har AI hjälpt med?
- Grundstruktur för React-komponenter
- CSS-styling och animationer
- Felsökning av CORS-problem
- Strukturering av komponenter i separata filer

### Hur har jag modifierat AI-genererat material?
- Anpassat designen till bibliotekets färgtema
- Lagt till logotypen från Booksearch-projektet
- Justerat komponenternas props och dataflöde
- Anpassat API-anropen till RoomService

## Projektstruktur
```
src/
├── components/
│   ├── Header.jsx       — Sidhuvud med statistik
│   ├── RoomCard.jsx     — Kort för varje rum
│   ├── RoomList.jsx     — Lista med alla rum
│   └── BookingList.jsx  — Lista med aktiva bokningar
├── App.jsx              — Huvudkomponent
├── App.css              — Styling
└── main.jsx             — Startpunkt
```

## Tekniker

- React 19 med Vite
- CSS med anpassade variabler
- Fetch API för HTTP-anrop
- Google Fonts (Playfair Display, DM Sans)