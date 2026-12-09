# Recepten-Pilot – stappenplan

Je hebt 2 dingen nodig:
- **GitHub**: zet de app online (gratis).
- **Firebase**: bewaart je recepten online (gratis). Dan zie je ze op al je toestellen.

Duur: ongeveer 30 minuten.
De knoppen in Firebase en GitHub zijn vaak Engels. Soms heten ze net iets anders.

---

## Deel 1 – GitHub: app online zetten

1. Ga naar **github.com**. Maak een account of log in.
2. Klik rechtsboven op **+** → **New repository**.
3. Vul in:
   - Repository name: `recepten`
   - Kies **Public**
   - Klik **Create repository**
4. Klik op de link **uploading an existing file**.
5. Sleep `index.html` en `README.md` in het vak.
6. Klik onderaan op **Commit changes**.
7. Ga naar **Settings** (bovenaan) → **Pages** (links).
8. Bij *Source*: kies **Deploy from a branch**.
9. Bij *Branch*: kies **main** en **/ (root)**. Klik **Save**.
10. Wacht 1 à 2 minuten. Ververs de pagina.
11. Bovenaan staat nu je link, bijvoorbeeld:
    `https://jouwnaam.github.io/recepten/`

✅ De app werkt nu. Recepten worden nog alleen in je browser bewaard.

---

## Deel 2 – Firebase: project maken

1. Ga naar **console.firebase.google.com**. Log in met je Google-account.
2. Klik **Create a project** (of *Add project*).
3. Naam: `recepten`. Klik **Continue**.
4. Google Analytics: zet dit **uit**. Klik **Create project**.
5. Wacht even. Klik **Continue**.

## Deel 3 – Firebase: database maken

1. Klik links op **Build** → **Firestore Database**.
2. Klik **Create database**.
3. Locatie: kies **eur3 (europe-west)**. Dit kun je later niet meer wijzigen.
4. Kies **Start in production mode**. Klik **Create**.

## Deel 4 – Firebase: regels (wie mag wat)

1. Ga naar **Firestore Database** → tab **Rules**.
2. Wis alles. Plak dit erin:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /recepten/{id} {
      allow read: if true;
      allow delete: if true;
      allow create, update: if request.resource.data.titel is string
                            && request.resource.data.titel.size() > 0
                            && request.resource.data.titel.size() < 200
                            && request.resource.data.size() < 20;
    }
  }
}
```

3. Klik **Publish**.

Betekenis:
- **Iedereen** met de link mag recepten **lezen, maken, wijzigen en verwijderen**.
- Een recept moet een naam hebben. Zo komt er geen rommel in de database.
- Er is **geen inlog** nodig.

## Deel 5 – Firebase: sleutels ophalen

1. Klik linksboven op het **tandwiel** → **Project settings**.
2. Scroll naar **Your apps**. Klik op het icoon **</>** (Web).
3. Naam: `recepten`. Zet *Firebase Hosting* **uit**. Klik **Register app**.
4. Je ziet nu een stuk code met `const firebaseConfig = { ... }`.
5. Kopieer alleen het deel tussen `{` en `}` (inclusief de haakjes).

Let op: deze sleutels zijn **niet geheim**. Ze mogen in de app staan.
De regels uit deel 4 bepalen wat mag.

## Deel 6 – Sleutels in de app zetten

1. Ga op GitHub naar je repository `recepten`.
2. Klik op `index.html` → klik op het **potlood** (Edit).
3. Zoek (Ctrl+F) naar: `const FIREBASE_CONFIG = null;`
4. Vervang `null` door je gekopieerde deel. Bijvoorbeeld:

```js
const FIREBASE_CONFIG = {
  apiKey: "AIza...",
  authDomain: "recepten-xxxx.firebaseapp.com",
  projectId: "recepten-xxxx",
  storageBucket: "recepten-xxxx.appspot.com",
  messagingSenderId: "1234567890",
  appId: "1:1234567890:web:abc123"
};
```

5. Klik **Commit changes** (2 keer).
6. Wacht 1 à 2 minuten.

## Deel 7 – Testen

1. Open je link (`https://jouwnaam.github.io/recepten/`).
2. Rechtsboven staat nu **Firebase** (in plaats van *lokaal*).
3. De voorbeeldrecepten worden de eerste keer vanzelf in de database gezet.
4. Maak een test-recept. Open de app op je telefoon: het recept staat er ook.
5. Stuur de link door. Iedereen ziet dezelfde recepten.

✅ Klaar!

---

## Back-up maken (belangrijk!)

Iedereen met de link kan recepten verwijderen, ook per ongeluk.
- Klik af en toe op **Export**. Bewaar `recepten.json` op een veilige plek.
- Is er iets weg? Klik **Import** en kies je back-up.

## Eigen recepten van vóór Firebase meenemen

Maakte je al recepten voordat je Firebase aanzette? Die staan nog in je browser.
1. Zet eerst in `index.html` tijdelijk weer `null` terug. Of gebruik een kopie van de oude versie.
2. Klik **Export**. Je krijgt `recepten.json`.
3. Zet de Firebase-sleutels terug. Klik **Import** en kies `recepten.json`.

## Problemen?

| Probleem | Oplossing |
|---|---|
| "Opslaan lukt niet" | Zijn de regels uit deel 4 gepubliceerd? Heeft het recept een naam? |
| "Kan recepten niet laden" | Zijn de regels uit deel 4 gepubliceerd? |
| Rechtsboven staat nog "lokaal" | Wacht 2 minuten en ververs. Klopt de code in deel 6 (komma's, haakjes)? |
| App laat oude versie zien | Ververs met Ctrl+F5. Op mobiel: sluit het tabblad en open opnieuw. |

## App op je telefoon als icoon
- **iPhone (Safari):** deel-knop → **Zet op beginscherm**.
- **Android (Chrome):** menu ⋮ → **Toevoegen aan startscherm**.
