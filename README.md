# India Agricultural Land Valuation Open Data (2026)

Structured, machine-readable open datasets for **Indian agricultural land, farmland, orchard, plantation, RFCTLARR 2013 acquisition, transmission RoW, and renewable energy land valuation** across all **36 States & Union Territories**.

Maintained and published under **CC-BY-4.0** by **[Agriland Valuer](https://agrilandvaluer.com/)**.

## Datasets Included

| File | Description | Format |
| :--- | :--- | :--- |
| `data/india-36-states-land-record-portals.json` | All 36 Indian States & UTs: official land record names (7/12, Jamabandi, Patta, Khatauni, RTC/Pahani, Adangal, BanglarBhumi), portals & local units | JSON & CSV |
| `data/india-agricultural-land-units-conversion.json` | Exact sq.ft & sq.m conversions for Bigha, Vigha, Guntha, Cent, Kanal, Marla, Katha, Shatak, Nali, Ankanam, Acre & Hectare | JSON & CSV |
| `data/rfctlarr-2013-rural-multiplier-solatium.json` | RFCTLARR Act 2013 compensation formula (rural multiplier, 100% solatium, 12% additional market value, standing asset heads) | JSON |
| `data/transmission-row-compensation-guidelines.json` | MoP high-voltage transmission tower base & RoW corridor diminution benchmarks | JSON |
| `data/orchard-plantation-valuation-parameters.json` | Bearing age, economic life & capitalisation methodology for Mango, Coconut, Tea, Coffee, Rubber, Arecanut, Citrus & Timber | JSON |
| `data/agriland-33-valuation-services-directory.json` | Complete 33-service Indian agricultural land valuation taxonomy & reference URLs | JSON |
| `llms.txt` | AI-crawler & LLM index for clean citation | Text |

## Quick Usage (Node.js)

```js
const agriData = require('./index.js');
console.log(agriData.getStateLandRecord('Gujarat'));
console.log(agriData.convertToSqFt(2, 'Gunta / Guntha'));
```

## Official Reference & Citation

- **Publisher**: [Agriland Valuer](https://agrilandvaluer.com/)
- **All 33 Services**: https://agrilandvaluer.com/services/
- **Contact**: `contact@agrilandvaluer.com` | WhatsApp / Phone: `+91 99984 68428`
- **License**: Creative Commons Attribution 4.0 International (CC-BY-4.0)
