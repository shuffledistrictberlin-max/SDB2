# Anmeldung für Nutzer einrichten (Google & Apple)

Das Konto auf der Seite (`/konto`) funktioniert jederzeit mit **E-Mail und Passwort**.
„Weiter mit Google“ und „Weiter mit Apple“ erscheinen erst, wenn du unten die Zugangsdaten
einträgst – vorher werden die Buttons automatisch ausgeblendet, es gibt also keinen Fehler für
deine Besucher.

## 1. Google

1. Öffne https://console.cloud.google.com/ und lege ein Projekt an (z. B. „Shuffle District Berlin“).
2. „APIs & Dienste“ → „OAuth-Zustimmungsbildschirm“: Typ „Extern“, App-Name „Shuffle District Berlin“,
   deine E-Mail eintragen.
3. „APIs & Dienste“ → „Anmeldedaten“ → „OAuth-Client-ID erstellen“ → **Webanwendung**.
4. Unter „Autorisierte Weiterleitungs-URIs“ eintragen:
   - `https://shuffledistrictberlin.com/api/auth/callback/google`
   - für Tests auf deinem Rechner zusätzlich: `http://localhost:3000/api/auth/callback/google`
5. Client-ID und Client-Schlüssel notieren und beim Hoster als Umgebungsvariablen eintragen:
   - `GOOGLE_CLIENT_ID`
   - `GOOGLE_CLIENT_SECRET`

## 2. Apple (optional)

1. Im Apple Developer Programm: „Certificates, Identifiers & Profiles“ → neue **Services ID**,
   „Sign in with Apple“ aktivieren.
2. Return-URL: `https://shuffledistrictberlin.com/api/auth/callback/apple`
3. Ein Key (`.p8`) für „Sign in with Apple“ erstellen.
4. Beim Hoster als Umgebungsvariablen eintragen:
   - `APPLE_CLIENT_ID` (die Services ID)
   - `APPLE_TEAM_ID`
   - `APPLE_KEY_ID`
   - `APPLE_PRIVATE_KEY` (Inhalt der `.p8`-Datei)

## 3. Weitere Variablen

- `APP_URL` = `https://shuffledistrictberlin.com` (ohne Schrägstrich am Ende)
- `SESSION_SECRET` und `AUTH_SECRET` = je ein langer Zufallswert
- `ADMIN_PASSWORD` = dein Passwort für `/admin`

## 4. Nach dem Eintragen

Seite neu starten. Auf `/konto` erscheinen dann „Weiter mit Google“ und, wenn Apple eingerichtet
ist, „Weiter mit Apple“. Feedback und Kontaktformular-Nachrichten findest du im Admin-Bereich
unter `/admin`.
