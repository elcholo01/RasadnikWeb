# SEO TODO — stvari koje samo David treba da popuni

Ovaj fajl prati sve mesto gde SEO rad na rasadniktilija.rs zahteva podatak koji
ne postoji u kodu ili na sajtu (cena, dostava, slika, recenzija, broj vrsta,
radno vreme/koordinate). Ništa od ovoga nije izmišljeno niti prikazano na
sajtu dok se ne potvrdi.

## 1. Proizvodi sa "cena na upit" (69 ukupno) — nemaju Product JSON-LD

Ovi proizvodi nemaju `showPrice: true` u `productsData.js`, pa im se ne
generiše Product structured data (jer bi `offers.price` morao da bude
izmišljen). Ako za bilo koju od ovih biljaka znaš trenutnu cenu, pošalji mi
listu (slug → cena ili cena po visini) i dodaću `price`/`sizes` + omogućiti
`showPrice: true`, čime dobijaju i structured data i prikaz cene na sajtu.

- Japanski javor (/sadnice/japanski-javor)
- Beli bor (/sadnice/beli-bor)
- Ariš (/sadnice/aris)
- Himalajski bor (/sadnice/himalajski-bor)
- Pinus mugo (/sadnice/bor-krivulj)
- Crni bor 'Brepo' (/sadnice/crni-bor-brepo)
- Japanska trešnja 'Royal Burgundy' (/sadnice/japanska-tresnja-royal-burgundy)
- Albicija (/sadnice/albicija)
- Krupnolisna lipa (/sadnice/krupnolisna-lipa)
- Sitnolisna lipa (/sadnice/sitnolisna-lipa)
- Srebrna lipa (/sadnice/srebrna-lipa)
- Crveni hrast (/sadnice/crveni-hrast)
- Likvidambar (/sadnice/likvidambar)
- Liriodendron (/sadnice/liriodendron)
- Javor 'Crimson King' (/sadnice/javor-crimson-king)
- Magnolija Soulangeana (/sadnice/magnolija-soulangeana)
- Crvena šljiva (/sadnice/crvena-sljiva)
- Crveni javor (/sadnice/crveni-javor)
- Platan (/sadnice/platan)
- Kuglasti bagrem (/sadnice/kuglasti-bagrem)
- Breza (/sadnice/breza)
- Cvetajući jasen (/sadnice/cvetajuci-jasen)
- Stubasti grab (/sadnice/stubasti-grab)
- Javor šećerac (/sadnice/javor-secerac)
- Judino drvo (/sadnice/judino-drvo)
- Javor mleč (/sadnice/javor-mlec)
- Japanska jabuka (/sadnice/japanska-jabuka)
- Jablan (/sadnice/jablan)
- Baštenski jorgovan (/sadnice/bastenski-jorgovan)
- Šimšir (/sadnice/simsir)
- Pirakanta 'Red Column' (/sadnice/pirakanta)
- Potentila (/sadnice/potentila)
- Ruža (/sadnice/ruza)
- Ruža stablašica (/sadnice/ruza-stablasica)
- Kiseli ruj (/sadnice/kiseli-ruj)
- Kariopteris (/sadnice/kariopteris)
- Kerija (/sadnice/kerija)
- Forzicija (/sadnice/forzicija)
- Biserak (/sadnice/biserak)
- Ilex (/sadnice/ilex)
- Lavanda (/sadnice/lavanda)
- Viola (/sadnice/viola)
- Muškatla (/sadnice/muskatla)
- Santolina (/sadnice/santolina)
- Geranium (/sadnice/geranium)
- Imperata 'Red Baron' (/sadnice/imperata-red-baron)
- Visterija (/sadnice/visterija)
- Stipa (/sadnice/stipa)
- Loptasta tuja (/sadnice/loptasta-tuja)
- Galiardija (/sadnice/galiardija)
- Zebrina (/sadnice/zebrina)
- Mishantus (/sadnice/mishantus)
- Ruzmarin (/sadnice/ruzmarin)
- Plava jela (/sadnice/plava-jela)
- Arizonski čempres (/sadnice/arizonski-cempres)
- Evonimus (/sadnice/evonimus)
- Lejlandi spirala (/sadnice/lejlandi-spirala)
- Arizonski čempres spirala (/sadnice/arizonski-cempres-spirala)
- Pom pom (/sadnice/pom-pom)
- Nandina (/sadnice/nandina)
- Vrba (/sadnice/vrba)
- Dud (/sadnice/dud)
- Kedar (/sadnice/kedar)
- Stubasta zlatna tisa (/sadnice/stubasta-zlatna-tisa)
- Lejlandi tri lopte (/sadnice/lejlandi-tri-lopte)
- Arizonski čempres na štapu (/sadnice/arizonski-cempres-na-stapu)
- Cikas palma (/sadnice/cikas-palma)
- Magnolija zimzelena (/sadnice/magnolija-zimzelena)
- Magnolija listopadna (/sadnice/magnolija-listopadna)

## 2. Netačan broj vrsta na sajtu — namerno NEPROMENJENO (David dodaje još proizvoda)

Na više mesta piše različit broj ponuđenih vrsta sadnica, a stvarno ih u
`productsData.js` trenutno ima **118**:

- `/` — meta description u `src/pages/index.js`: "preko 300 vrsta drugih biljaka"
- `/products` — meta description u `src/pages/products.js`: "40+ vrsta"
- `/about` — stat kartica (CountUp) u `src/pages/about.js`: "500+" vrsta bilja

David je potvrdio (26.12.2026) da ove brojeve za sada ne treba dirati — u
planu je da se doda još proizvoda u katalog, pa će brojevi uskoro postati
tačniji sami od sebe. Jedina stvar koja je ispravljena je prava
kontradikcija (ne samo "optimistična" brojka): `/about` meta opis je
govorio "15+ godina iskustva" dok su tekst strane i susedna stat kartica
govorili "30+ godina" — usaglašeno na **30+** po Davidovoj potvrdi.

## 3. GardenStore structured data (početna strana) — nisam proveravao, ne mogu da potvrdim

U `src/pages/index.js` postoje sledeći podaci koje nisam u mogućnosti da
samostalno proverim (nemam pristup stvarnoj lokaciji/radnom vremenu):

- **Koordinate**: `latitude: 44.7500, longitude: 20.9667` — da li ovo tačno pokazuje na Rasadnik Tilija u Pločici (Miloša Crnjanskog 34)?
- **Radno vreme**: ponedeljak–subota, 07:00–18:00 — da li je ovo i dalje tačno, i da li je nedeljom zatvoreno (trenutno nedelja nije navedena u shemi, što Google tumači kao "nema podatka", ne "zatvoreno")?

Dodao sam `sameAs` sa postojećim Instagram profilom
(https://www.instagram.com/prodaja__sadnica/) pošto je to jedini nađeni
zvanični profil na sajtu (u Footer-u i na /contact). Ako postoji Facebook ili
drugi profil, pošalji link da ga dodam.

## 4. Recenzije (aggregateRating / review)

Sajt trenutno nigde ne prikazuje stvarne, vidljive recenzije kupaca ni na
jednoj strani proizvoda, pa nije dodata `aggregateRating`/`review` structured
data ni na jedan proizvod (dodavanje bez vidljivih recenzija na strani je
protiv Google-ovih smernica i rizikuje penalizaciju). Ako uvedeš recenzije na
sajt (npr. prikaz par komentara kupaca na strani proizvoda), javi mi — tada
može i odgovarajuća structured data.

## 5. Slike — Korak 6 urađen, 51 slika ipak ostaje preko 150 KB

Sve slike preko 150 KB (167 ukupno) konvertovane su u WebP, sa smanjenjem sa
111 MB na 27 MB (-76%). Originali (jpg/jpeg/png) nisu obrisani.

Za 51 sliku nisam uspeo da stignem ispod 150 KB bez vidljivog gubitka
kvaliteta (detaljne fotografije bilja koje se slabo kompresuju) — ostavljene
su na širini oko 1000px i kvalitetu 68%, i dalje znatno manje nego original,
ali iznad cilja od 150 KB:

- taxus.webp (557 KB, bilo 792 KB)
- stubasta-zlatna-tisa.webp (492 KB, bilo 702 KB)
- simsir.webp (454 KB, bilo 585 KB)
- cvetajuci-jasen.webp (449 KB, bilo 652 KB)
- indijskijorgovan.webp (420 KB, bilo 2615 KB)
- crni-bor-brepo.webp (391 KB, bilo 724 KB)
- kedar.webp (383 KB, bilo 575 KB)
- krupnolisna-lipa.webp (342 KB, bilo 536 KB)
- zebrina.webp (341 KB, bilo 558 KB)
- lovorrazgranati.webp (319 KB, bilo 564 KB)
- tulipanovo-drvo.webp (313 KB, bilo 496 KB)
- javor-secerac.webp (311 KB, bilo 429 KB)
- WhatsApp Image 2025-12-30 at 14.15.33.webp (297 KB, bilo 552 KB)
- vrba.webp (288 KB, bilo 1115 KB)
- lejlanditrilopte.webp (280 KB, bilo 466 KB)
- palmalepeza.webp (274 KB, bilo 455 KB)
- puzavice1.webp (274 KB, bilo 295 KB)
- lovormarakana.webp (269 KB, bilo 946 KB)
- brezazagaleriju.webp (268 KB, bilo 443 KB)
- visterija.webp (263 KB, bilo 476 KB)
- 588721729_18509882257068689_6717567260362003079_n.webp (259 KB, bilo 372 KB)
- biljkezagaleriju.webp (256 KB, bilo 430 KB)
- tujavelika_stara.webp (246 KB, bilo 478 KB)
- magnoliazimzelena.webp (236 KB, bilo 415 KB)
- plava-jela.webp (232 KB, bilo 477 KB)
- 486679551_18465391054068689_5399905233392503403_n.webp (231 KB, bilo 359 KB)
- WhatsApp Image 2026-01-03 at 19.52.34.webp (229 KB, bilo 472 KB)
- italijanskicempres.webp (222 KB, bilo 375 KB)
- zelena-smrca.webp (218 KB, bilo 370 KB)
- platanlikvidambar.webp (212 KB, bilo 370 KB)
- magnoliazimzelenazagaleriju.webp (206 KB, bilo 371 KB)
- beli-bor.webp (205 KB, bilo 372 KB)
- gaura.webp (201 KB, bilo 238 KB)
- carex-morrowi-ice-dance-perena.webp (197 KB, bilo 248 KB)
- himalajski-bor.webp (195 KB, bilo 350 KB)
- 68271.webp (192 KB, bilo 333 KB)
- arizonski-cempres.webp (189 KB, bilo 268 KB)
- tujezagaleriju.webp (186 KB, bilo 343 KB)
- Astilba sp. perena.webp (184 KB, bilo 239 KB)
- lovorvisnja.webp (183 KB, bilo 346 KB)
- bastenskijorgovan.webp (182 KB, bilo 233 KB)
- WhatsApp Image 2025-12-30 at 20.53.06.webp (181 KB, bilo 334 KB)
- crvena-sljiva.webp (177 KB, bilo 347 KB)
- lonicerantida1.webp (169 KB, bilo 291 KB)
- WhatsApp Image 2026-01-04 at 19.50.56.webp (167 KB, bilo 310 KB)
- magnolija-soulangeana.webp (160 KB, bilo 208 KB)
- imperata-red-baron.webp (159 KB, bilo 223 KB)
- platanjavorlikvizagaleriju.webp (157 KB, bilo 293 KB)
- sedum-hybridum-pojedinacna-slika.webp (157 KB, bilo 249 KB)
- Ophiopogon japonicus ukrasna trava.webp (156 KB, bilo 237 KB)
- Festuca glauca- plava trava.webp (156 KB, bilo 231 KB)

Ako želiš da ipak idu ispod 150 KB, mogu dodatno da ih smanjim, ali
vizuelni kvalitet (oštrina, detalji) će dodatno opasti — trenutno
stanje je kompromis koji sam procenio kao razuman. Javi mi ako želiš
drugačije.

Usput: pronađen i ispravljen pre-postojeći bug gde next/image optimizer
nije mogao da obradi fajlove sa zagradama/zarezima/apostrofima u imenu
(vraćao grešku 400 čak i za originalne slike, pre bilo kakve izmene u ovoj
sesiji) — 6 slika (Božur x2, Hemerocalis, Iris, Carex, Kniphophia, "Isto
sedum hybridum") preimenovano u ASCII-bezbedne nazive da se ovo zaobiđe.

## 6. Korak 7 i 8 — gotovo, bez otvorenih pitanja

- Sitemap `lastmod` više ne piše "danas" za svaku stranicu pri svakom
  build-u — sada koristi pravi git datum izmene izvornog fajla (za
  proizvode/kategorije/statične strane) ili pravi `date` iz `blogData.js`
  (za članke). Ako sajt neko vreme ne menjaš, datumi u sitemap-u će
  prestati da se pomeraju — to je očekivano i tačno.
- `google-merchant-feed.xml` je bio zastareo posle preimenovanja slika
  (Korak 6) — regenerisan, sada upućuje na nove `.webp` putanje.
- Nema `lint`/`test` skripte u `package.json` — provera je rađena kroz
  `npm run build` (Next.js-ov sopstveni build-time lint/type-check) posle
  svakog koraka, uvek bez grešaka, plus `scripts/seo-audit.js` za SEO
  specifičnu proveru.
