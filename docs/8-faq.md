# 8. Veelgestelde vragen

**Wat kost het?**
Neem contact op met ZZP Garantie (`<partner-e-mailadres>`).

**Moet de zzp'er een account bij ons hebben?**
Nee. De wallet is het inloggen. Wil je zelf accounts bijhouden, gebruik dan het
KvK-nummer als sleutel ([stap 5](5-gegevens.md#een-account-aanmaken)).

**Wat als de zzp'er de wallet niet heeft?**
Dan gebruikt die je gewone formulier. De knop is een extra route, geen vervanging.

**Kan ik zelf kiezen welke gegevens ik vraag?**
Ja, in je aanvraag (stap 2). Wijzigen kan later ook; dat hoeft niet in je code.

**Is de API-key geheim? En het service id?**
De API-key wel: alleen op de server. Het service id niet: dat staat in je pagina.

**Werkt het met WordPress?**
Ja. Zie [stap 4](4-knop.md#je-site-gebruikt-geen-react) voor de knop en
[stap 3](3-backend.md#andere-talen) voor een PHP-proxy.

**Wat betekent "inconclusive" bij het keurmerk?**
Dat de ZZP Garantie-toets nog niet kon concluderen, bijvoorbeeld omdat er
gegevens ontbreken. Laat de zzp'er gewoon verder gaan.

**Wat gebeurt er met de gegevens bij NB Wallet Connect?**
Vraag ons om de details als je die nodig hebt voor je verwerkingsregister of
privacyverklaring.

**De QR-code verschijnt niet.**
Kijk in het netwerktabblad naar `/api/create-session`. 401: API-key klopt niet.
404 of een HTML-pagina: je proxy-route staat er niet. Een andere 4xx: controleer
of `VITE_SERVICE_ID` klopt en bij de API-key hoort, en stuur ons de foutmelding.
