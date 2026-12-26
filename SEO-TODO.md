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

## 2. Netačan broj vrsta na sajtu

Na više mesta piše različit broj ponuđenih vrsta sadnica, a stvarno ih u
`productsData.js` ima **118**. Treba potvrditi koji broj da ostane svuda:

- `/` (početna, meta description u `src/pages/index.js`): "preko 300 vrsta drugih biljaka"
- Proveriti i `/products` i ostale strane gde se broj vrsta pominje (nije još revidirano — videti Korak 7).

Da li je tačan broj 118, ili redovno dodaješ nove vrste pa želiš okvirnu
formulaciju tipa "118+ vrsta"?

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

## 5. Slike preko 150 KB (Korak 6 — još nije urađeno)

Korak 6 (optimizacija slika) tek sledi — lista svih slika preko 150 KB biće
dodata ovde pre nego što se bilo šta konvertuje/zameni.
