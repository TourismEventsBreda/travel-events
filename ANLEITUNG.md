# 🏝️ TEB – Tourismus Events Breda

> **Anfänger-Guide** – So bedienst du den Server und bearbeitest den Inhalt

---

## 📋 Inhaltsverzeichnis

1. [Was ist das für ein Projekt?](#1-was-ist-das-für-ein-projekt)
2. [Server starten & stoppen](#2-server-starten--stoppen)
3. [Projektstruktur – wo liegt was?](#3-projektstruktur--wo-liegt-was)
4. [Inhalte ändern (Texte, Bilder, Daten)](#4-inhalte-ändern-texte-bilder-daten)
5. [Design anpassen (Farben, Schrift, Größen)](#5-design-anpassen-farben-schrift-größen)
6. [Neue Seite hinzufügen](#6-neue-seite-hinzufügen)
7. [Alle Seiten im Überblick](#7-alle-seiten-im-überblick)
8. [Troubleshooting](#8-troubleshooting)

---

## 1. Was ist das für ein Projekt?

Eine **Reise-Website** für Tourismus Events Breda. Gebaut mit:

| Technologie | Wofür? |
|---|---|
| **Vue 3** | Baut die Seiten zusammen (Komponenten) |
| **Vite** | Entwicklungs-Server, der die Seite im Browser anzeigt |
| **Vue Router** | Navigation zwischen den Seiten |
| **CSS** | Design, Farben, Schriftgrößen |
| **JSON** | Speichert alle Texte und Daten |

Die Seite besteht aus **wiederverwendbaren Bausteinen** (Komponenten). Die Startseite (`HomePage`) setzt z.B. den Hero, die Destinationen und die Erlebniskarten wie Legosteine zusammen.

---

## 2. Server starten & stoppen

### Methode 1: Python-Script (empfohlen)

```powershell
python dev.py
```

Das Script …
- prüft, ob alle Pakete installiert sind
- installiert sie bei Bedarf automatisch (`npm install`)
- startet den Server
- öffnet den Browser von selbst

### Methode 2: Direkt mit npm

```powershell
npm run dev
```

### 🌐 Die Seite ist dann erreichbar unter:

```
http://localhost:3000
```

### ⏹️ Server stoppen

Im Terminal **`Strg + C`** drücken.

---

## 3. Projektstruktur – wo liegt was?

```
TEB/
├── dev.py                  ← Server per Python starten
├── package.json            ← Projekt-Infos & Befehle
├── vite.config.js          ← Server-Einstellungen (Port 3000)
├── index.html              ← Einstiegsdatei
│
├── public/                 ← 🖼️ ALLE BILDER liegen hier
│   ├── hero.jpg
│   ├── breda.jpg
│   ├── europa-bg.jpg
│   └── Photos/
│
└── src/                    ← ⭐ HIER ARBEITEST DU
    ├── main.js             ← Startpunkt der App
    ├── App.vue             ← Hauptgerüst
    │
    ├── data/               ← 📝 ALLE TEXTE & DATEN (JSON)
    │   ├── site.json       ←   Startseiten-Texte, Footer
    │   ├── destinations.json←  Reiseziele (Europa, Asien, …)
    │   ├── experiences.json←   Erlebniskarten
    │   └── fit.json        ←   FIT-Seite (Individuelle Reisen)
    │
    ├── views/              ← 📄 SEITEN
    │   ├── HomePage.vue    ←   Startseite
    │   ├── FITPage.vue     ←   Individuelle Reisen
    │   ├── FiftyPlusPage.vue←  50+ Version
    │   └── ScrollDemoPage.vue← Demo-Seite
    │
    ├── components/         ← 🧩 BAUSTEINE
    │   ├── HeroSection.vue ←   Hero mit Hintergrundbild
    │   ├── SiteNav.vue     ←   Navigation (Logo + Sprache)
    │   ├── DestinationsSection.vue ← Reiseziele-Liste
    │   ├── DestinationRow.vue      ← Einzelnes Reiseziel
    │   ├── ExperienceCards.vue     ← Erlebniskarten-Liste
    │   ├── ExperienceCard.vue      ← Einzelne Erlebniskarte
    │   └── AppFooter.vue   ←   Footer
    │
    ├── router/
    │   └── index.js        ← 🗺️ Seiten-Routen (URLs)
    │
    └── styles/             ← 🎨 DESIGN
        ├── _variables.css  ←   Farben, Schriftart
        ├── _reset.css      ←   Grund-Reset
        ├── _hero.css       ←   Hero-Design
        ├── _cards.css      ←   Karten-Design
        ├── _destinations.css←  Reiseziele-Design
        ├── _fit.css        ←   FIT-Seiten-Design
        ├── _footer.css     ←   Footer-Design
        ├── _fiftyplus.css  ←   50+ Overrides
        ├── _demo.css       ←   Demo-Seiten-Design
        └── main.css        ←   Sammel-Import aller CSS-Dateien
```

---

## 4. Inhalte ändern (Texte, Bilder, Daten)

### 📝 Texte ändern → `src/data/*.json`

Das sind einfache Textdateien. Du kannst sie mit jedem Editor öffnen.

**Beispiel: Startseiten-Überschrift ändern**

Öffne `src/data/site.json`:

```json
{
  "hero": {
    "title": "Reisen, die begeistern.",     ← Das ist die große Überschrift
    "text": "Jede Reise beginnt …"           ← Das ist der Text darunter
  }
}
```

Einfach den Text zwischen den `"…"` ändern → **speichern** → Browser aktualisiert sich automatisch!

**Beispiel: Neues Reiseziel hinzufügen**

Öffne `src/data/destinations.json`:

```json
[
  {
    "id": "europa",
    "name": "Europa",
    "bgImage": "europa-bg.jpg",
    "description": "Entdecken Sie …",
    "items": [
      { "title": "Breda, Niederlande", "image": "breda.jpg" }
    ]
  }
]
```

So fügst du eine neue Stadt in Europa hinzu:

```json
"items": [
  { "title": "Breda, Niederlande", "image": "breda.jpg" },
  { "title": "Paris, Frankreich", "image": "paris.jpg" }   ← NEU
]
```

⚠️ Das Bild `paris.jpg` musst du vorher in den `public/` Ordner legen!

### 🖼️ Bilder austauschen → `public/` Ordner

1. Neues Bild in `public/` ablegen (z.B. `paris.jpg`)
2. In der JSON-Datei den Dateinamen eintragen: `"image": "paris.jpg"`
3. Fertig!

**Wichtig:** Bilddateinamen sind case-sensitiv! `Paris.jpg` ≠ `paris.jpg`

---

## 5. Design anpassen (Farben, Schrift, Größen)

### 🎨 Farben ändern → `src/styles/_variables.css`

```css
:root {
  --color-bg: #003b2f;        /* Hintergrundfarbe (Dunkelgrün) */
  --color-text: #fff8e8;       /* Textfarbe (Creme) */
  --color-card-bg: #fff4dd;    /* Karten-Hintergrund */
  --color-card-text: #00634f;  /* Karten-Text */
  --color-accent: #d4a853;     /* Akzentfarbe (Gold) */
}
```

Andere Beispiel-Farben zum Ausprobieren:

| Stimmung | `--color-bg` | `--color-accent` |
|---|---|---|
| Original | `#003b2f` | `#d4a853` |
| Marine | `#0a1c2e` | `#5b9bd5` |
| Bordeaux | `#2d0a1a` | `#c4976b` |
| Wald | `#1a3020` | `#a8c060` |

### 🔤 Schriftgrößen anpassen

Jede CSS-Datei enthält die Größen für ihren Bereich. Beispiele:

```css
/* _hero.css */
.hero-text h1 { font-size: 52px; }    /* Hero-Überschrift */
.hero-text p  { font-size: 20px; }    /* Hero-Text */

/* _destinations.css */
.destination-text h2 { font-size: 58px; }  /* "Europa", "Asien" */
.destination-text p  { font-size: 16px; }  /* Beschreibung */
```

---

## 6. Neue Seite hinzufügen

### Schritt für Schritt:

**1. Neue Datei in `src/views/` erstellen,** z.B. `KontaktPage.vue`:

```vue
<template>
  <div>
    <h1>Kontakt</h1>
    <p>Hier steht der Kontakt-Text.</p>
  </div>
</template>
```

**2. Route in `src/router/index.js` eintragen:**

```js
// Import hinzufügen:
import KontaktPage from '../views/KontaktPage.vue'

// Route hinzufügen:
{ path: '/kontakt', name: 'kontakt', component: KontaktPage }
```

**3. Seite im Browser aufrufen:**

```
http://localhost:3000/#/kontakt
```

---

## 7. Alle Seiten im Überblick

| URL | Seite | Datei |
|---|---|---|
| `/#/` | Startseite | `src/views/HomePage.vue` |
| `/#/fit` | Individuelle Reisen | `src/views/FITPage.vue` |
| `/#/50plus` | 50+ Version | `src/views/FiftyPlusPage.vue` |
| `/#/demo` | Demo (Scroll & Slideshow) | `src/views/ScrollDemoPage.vue` |

---

## 8. Troubleshooting

| Problem | Lösung |
|---|---|
| Seite lädt nicht | `npm run dev` im Terminal ausführen |
| „module not found“ | `npm install` ausführen |
| Änderungen nicht sichtbar | Browser hart neuladen: `Strg + F5` |
| Bilder werden nicht angezeigt | Prüfen, ob der Dateiname in `public/` exakt gleich ist (Groß-/Kleinschreibung!) |
| Server-Port belegt | In `vite.config.js` den Port ändern (z.B. `port: 3001`) |
| Weiße Seite | Browser-Konsole öffnen (`F12`) → rote Fehlermeldung lesen |

---

> 💡 **Tipp:** Solange der Server läuft (`npm run dev`), siehst du jede gespeicherte Änderung **sofort** im Browser – ohne Neuladen!
