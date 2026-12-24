# WasteChef v0.1

WasteChef je prva mobilna različica aplikacije za gostince. Pomaga spremljati zalogo in roke uporabe ter predlaga dnevne ponudbe iz sestavin, ki jih je treba kmalu porabiti.

## Uporabniki

Restavracije, gostilne, picerije in manjši gostinski lokali. Aplikacija je prototip za predmet Računalniški produkti in storitve (4.TR), delo v paru.

## Funkcionalnosti v v0.1

- Pregled zaloge in opozorila za živila, ki jim rok kmalu poteče.
- Dodajanje, urejanje, brisanje, iskanje in filtriranje živil.
- Predlogi dnevnih ponudb iz testnih podatkov.
- Preverjanje vnosa in jasna sporočila ob napaki/uspešnem shranjevanju.
- Lokalno shranjevanje z AsyncStorage; podatki ostanejo na napravi po ponovnem zagonu.
- Navigacija med začetnim zaslonom, zalogo, ponudbami in podrobnostmi živila.

## Zasloni

- Začetni pregled (`/`)
- Zaloga (`/inventory`)
- Dnevne ponudbe (`/offers`)
- Podrobnosti živila (`/item/[id]`)
- Dodajanje/urejanje (`/item-form`)

## Zaslonski posnetki

Posnetke dodajta v `docs/screenshots/` po zagonu na telefonu ali emulatorju in jih tukaj povežita. Lokalni posnetki trenutno še niso priloženi.

## Namestitev in zagon

Potrebujeta Node.js in npm. V mapi projekta zaženita:

```bash
npm install
npx expo start
```

Skenirajta QR-kodo z Expo Go ali odprite Android emulator. Za spletni predogled:

```bash
npx expo start --web
```

Preverjanje kakovosti kode:

```bash
npm run lint
npx tsc --noEmit
npx expo install --check
npx expo export --platform android
```

## Struktura

- `src/app` — zasloni in Expo Router navigacija
- `src/components` — ponovno uporabljene komponente
- `src/constants/theme.ts` — barve, razmiki in zaoblitve
- `src/data/items.ts` — ločeni testni podatki
- `src/providers` — stanje zaloge in lokalno shranjevanje
- `assets/images` — ikona in zagonske slike

## Znane omejitve

- Podatki so lokalni na eni napravi; ni strežnika, prijave ali sinhronizacije med uporabniki.
- Predlogi ponudb so osnovni prototip in niso prehransko ali poslovno svetovanje.
- Dejanski preizkus z uporabniki še ni izveden. Načrt in obrazec za beleženje sta v `docs/user-test.md`; rezultatov ne navajamo, dokler test ni opravljen.
- Člana para naj vpišeta imeni v `docs/work-plan.md` in sproti dopolnjujeta dnevnik.

## Načrt za v0.2

Opraviti test z vsaj dvema uporabnikoma, izboljšati obrazec in razumevanje opozoril, dodati kategorije po meri ter izvoz/varnostno kopijo podatkov. Nato ovrednotiti povezavo s strežnikom in večuporabniški dostop.

## Kratka predstavitev

Predstavitev z zaporednimi diapozitivi in navodili za demonstracijo: [docs/predstavitev.html](docs/predstavitev.html). Odprite jo v brskalniku; tiskanje shrani tudi kot PDF.

## Projektno delo

Naloge, razdelitev in dnevnik sta v `docs/work-plan.md`. Testni scenarij je v `docs/user-test.md`. Različico označita z Git oznako `v0.1` po zaključku pregleda.

## Tehnologije

Expo, React Native, TypeScript, Expo Router in AsyncStorage. Viri: [Expo tutorial](https://docs.expo.dev/tutorial/overview/), [Expo navigation](https://docs.expo.dev/develop/app-navigation/), [AsyncStorage](https://docs.expo.dev/versions/latest/sdk/async-storage/).


