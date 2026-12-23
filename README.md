# Signum Roadmap

Interaktiver Rückblick auf 2026 und Ausblick auf 2027 im Stil der neuen Signum Web-UI.
Vite, React 19, Tailwind 4 und Framer Motion, also derselbe Unterbau wie `signum-node/web`.
Die Seite ist rein statisch und lädt nichts von fremden Servern.

## Lokal starten

```bash
npm install
npm run dev
```

## Bei Vercel veröffentlichen

Direkt aus diesem Ordner:

```bash
npx vercel --prod
```

Oder den Ordner in ein GitHub-Repository legen und dieses in Vercel importieren.
`vercel.json` enthält alle nötigen Einstellungen.

## Inhalte ändern

| Datei | Inhalt |
|---|---|
| `src/data/events.ts` | Achievements und Challenges 2026 |
| `src/data/outlook.ts` | Ausblick 2027 und die SIPs der neuen Engine |
| `src/i18n.ts` | Texte der Oberfläche, Deutsch und Englisch |

Sortierung, Übersichtskarte und Filter ergeben sich aus den Daten.
Im Ausblick steht `building` für Vorhaben mit öffentlichem Code oder Entwurf, `planned` für Geplantes und `early` für erste Überlegungen.
Die Kennzahlen oben auf der Seite stehen fest in `src/App.tsx`.

## Lizenzhinweis

Themes, Farben, Logomark, Soundeffekte und Animationswerte stammen aus [signum-sandbox](https://github.com/signum-network/signum-sandbox) (MIT, siehe `LICENSE-signum-sandbox.txt`).

## Musik

Zwei Songs liegen in `public/music/`: `signum-roadmap.mp3` läuft beim Erkunden, `signum-roadmap-2.mp3` im Story-Modus und im Finale.
Beide wiederholen sich. Zum Tauschen die Datei ersetzen oder die Zeile in `src/music/tracks.ts` ändern.

Musik startet immer erst nach einem Klick, weil Browser automatisches Abspielen blockieren.

## Spielmodus

Jeder Eintrag ist ein Block, den man forgen kann. Level, Abzeichen und Reihenfolge stehen in `src/game/game.ts`.
Der Fortschritt wird nur im Browser des Besuchers gespeichert.
