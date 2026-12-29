# Junior Analyst: Data Analytics Training Game

Laro para sa pag-aaral ng Excel, SQL, Python at Power BI gamit ang mga kuwentong may totoong task ng isang data analyst. Static ang site (`index.html`) at may isang maliit na proxy (`api/fetch.js`) para sa "Sarili kong Data" mode.

## Laman ng repo
- `index.html`: ang buong laro (isang file lang).
- `api/fetch.js`: proxy para sa pag-load ng CSV mula sa link.
- `vercel.json`: setting ng Vercel.

## Isang beses na setup (GitHub + Vercel)

### A. Ilagay sa GitHub
1. Gumawa ng libreng account sa github.com kung wala pa.
2. I-click ang **New repository**. Ipangalan ay `junior-analyst`, piliin ang **Public** o **Private** (parehong gumagana), at **huwag** lagyan ng README.
3. Sa pahina ng bagong repo, i-click ang **uploading an existing file**.
4. I-drag ang **lahat ng laman** ng folder na ito: `index.html`, `vercel.json`, `.gitignore`, `README.md`, at ang buong `api` folder. Siguraduhing nasa `api/fetch.js` ang proxy file.
5. Sa ibaba, i-click ang **Commit changes**.

### B. I-connect sa Vercel
1. Pumunta sa vercel.com at mag-sign up gamit ang **Continue with GitHub**.
2. I-click ang **Add New → Project**.
3. Hanapin ang `junior-analyst` at i-click ang **Import**. Kung hindi lumalabas, i-click ang **Adjust GitHub App Permissions** at payagan ang repo.
4. Iwanang default ang lahat ng setting (walang build command, walang framework). I-click ang **Deploy**.
5. Pagkatapos ng ilang segundo, may URL ka na (halimbawa `junior-analyst.vercel.app`).

## Paano mag-update (sa susunod)
Kapag may bagong bersyon ng laro (halimbawa mga bagong kuwento), palitan mo lang ang `index.html` sa GitHub:
1. Buksan ang repo sa github.com at i-click ang `index.html`.
2. I-click ang tatlong tuldok (…) sa kanan, tapos **Delete file**, at **Commit changes**. O mas madali: sa pangunahing pahina ng repo, i-click ang **Add file → Upload files**, i-drag ang bagong `index.html` (papalitan nito ang luma), at **Commit changes**.
3. Awtomatikong magde-deploy ang Vercel sa loob ng isang minuto. Ang parehong URL pa rin ang gagamitin.

Kung may kasamang bagong `api/fetch.js` ang update, i-upload din ito sa loob ng `api` folder.

## Mananatili ba ang progress ng mga naglalaro?
Oo, basta pareho ang URL. Nasa browser ng bawat tao ang XP at mga natapos na kabanata (localStorage), hindi sa Vercel. Mawawala lang ito kung magpalit ng domain o linisin ng tao ang browser data nila. Ang mga naglalaro ay kailangang mag-refresh ng page para makuha ang bagong bersyon.

## Paano gumagana ang link ng dataset
- Sinusubukan muna ng browser ang direktang fetch (gumagana kung pumapayag ang website ng CORS, hal. GitHub raw, Hugging Face, published Google Sheets).
- Kung hindi, ginagamit ang `/api/fetch?url=...` na proxy. Limitado ito sa 4 MB at hindi nito binubuksan ang pribadong network address.
- Para sa malalaking file o link na kailangan ng login, i-download ang CSV at i-upload sa laro.
- Ang GitHub `blob` link at Google Sheets link ay awtomatikong ginagawang direktang CSV link.

## Tandaan
- Ang SQL at Python console ay nagda-download ng Pyodide mula sa cdn.jsdelivr.net, kaya kailangan ng internet.
- Siguraduhing may karapatan kang gamitin ang dataset (basahin ang license nito).
