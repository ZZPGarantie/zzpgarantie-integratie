# 3. Backend

De knop praat met `/api/*` op je eigen domein. Je backend stuurt die verzoeken
door naar NB Wallet Connect en zet je API-key erbij. Meer is het niet.

## Node.js (Express)

Uit [`voorbeeld/server/index.js`](../voorbeeld/server/index.js):

```js
app.use(express.json());

app.all("/api/*", async (req, res) => {
  try {
    const r = await axios({
      method: req.method,
      url: `https://connect.nbwallet.org${req.originalUrl}`,
      headers: { Authorization: `Bearer ${process.env.WALLET_CONNECT_API_KEY}`, "Content-Type": "application/json" },
      data: req.body,
    });
    res.status(r.status).json(r.data);
  } catch (e) {
    if (e.response) res.status(e.response.status).json(e.response.data);
    else res.status(502).json({ error: "Proxy error" });
  }
});
```

## Andere talen

> Getest in dit voorbeeld is alleen de Node-versie hierboven. De varianten hieronder
> laten het principe zien; test ze in je eigen omgeving.

Het principe is overal hetzelfde: elk verzoek op `/api/...` doorsturen naar
`https://connect.nbwallet.org/api/...`, met dezelfde methode, dezelfde body en de
header `Authorization: Bearer <API-key>`. Het antwoord geef je ongewijzigd terug,
met dezelfde statuscode.

**PHP (bijvoorbeeld in WordPress, als `api.php` met een rewrite van `/api/*`)**

```php
<?php
$path = $_SERVER['REQUEST_URI'];                 // /api/...
$ch = curl_init('https://connect.nbwallet.org' . $path);
curl_setopt_array($ch, [
  CURLOPT_CUSTOMREQUEST  => $_SERVER['REQUEST_METHOD'],
  CURLOPT_POSTFIELDS     => file_get_contents('php://input'),
  CURLOPT_HTTPHEADER     => ['Authorization: Bearer ' . getenv('WALLET_CONNECT_API_KEY'), 'Content-Type: application/json'],
  CURLOPT_RETURNTRANSFER => true,
]);
$body = curl_exec($ch);
http_response_code(curl_getinfo($ch, CURLINFO_HTTP_CODE) ?: 502);
header('Content-Type: application/json');
echo $body;
```

**Nginx (zonder eigen code)**

```nginx
location /api/ {
  proxy_pass https://connect.nbwallet.org;
  proxy_set_header Host connect.nbwallet.org;
  proxy_set_header Authorization "Bearer <API-key>";
  proxy_ssl_server_name on;
}
```

Zet de key dan in een apart bestand dat je met `include` laadt en niet in git zet.

## Eén aanroep gaat niet via je backend

Tijdens het wachten op de zzp'er vraagt de knop de status op bij een adres dat
NB Wallet Connect zelf teruggeeft (`connect.nbwallet.org`). Dat mag vanaf elk
domein, dus daar hoef je niets voor in te stellen. Een strenge
Content-Security-Policy moet `connect.nbwallet.org` wel toestaan in `connect-src`.

## Waarom één catch-all route

De knop roept meerdere endpoints aan (`/api/create-session`, het pollen van de
sessie, `/api/disclosed-attributes`). Met één route die alles onder `/api/`
doorstuurt, blijft je koppeling werken als de knop er een aanroep bij krijgt.

Gebruik je `/api` al voor iets anders? Zet de proxy dan op een ander pad en laat
dat pad naar `/api` herschrijven, of draai de proxy op een eigen subdomein en
geef de knop dat adres (vraag ons hoe).

## Wat je niet moet doen

- **De API-key niet in de pagina zetten**, ook niet via de `apiKey`-prop van de knop.
  Iedereen kan hem dan uit de broncode halen en namens jou sessies starten.
- **Geen `VITE_`-prefix** (of het equivalent van je bundler) voor de key: dan komt
  hij alsnog in de bundle.

Verder: [4. De knop](4-knop.md)
