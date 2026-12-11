# Inselverkehr Warnsund (IVW)

Responsive Website-Vorschau für den Inselverkehr Warnsund. Öffne `index.html` direkt im Browser; es werden keine Pakete benötigt. Das Logo stammt aus dem vom Auftraggeber bereitgestellten Bild.

## Aktueller Stand

Die Website enthält eine Startseite, Linien-Vorschau, Team-Bereiche, ein Bewerbungsformular und eine Vorschau der Fahrgast- und Staff-Chats. Die Formularübermittlung, Anmeldung, Discord-Rollen und Nachrichten sind **noch nicht verbunden**. Die Vorschau speichert und überträgt keine eingegebenen Bewerbungsdaten.

Für einen produktiven Betrieb braucht es ein Backend und eine sichere Konfiguration:

- Roblox-OAuth und Discord-OAuth für verifizierte Konten
- Serverseitige Sessionverwaltung und Datenbank für Bewerbungen und Nachrichten
- Discord-Bot für Serverrollen und rollenbasierte Staff-Kanäle
- Secrets ausschließlich als Umgebungsvariablen auf dem Server, niemals im Browser oder Repository

Ein Administratorzugang sollte an die serverseitig verifizierte Roblox-Identität `Lkw448` gebunden werden, nicht an ein fest eingebautes Passwort. Neue Zugangsdaten müssen über den jeweiligen Anbieter eingerichtet werden.

## Lokaler Start

Ein einfacher statischer Server kann aus diesem Verzeichnis gestartet werden:

```sh
python3 -m http.server 8000
```

Danach `http://localhost:8000` im Browser öffnen.
