import townhouseHero from "@/assets/townhouse-hero.jpg.asset.json";
import apartmentSquare from "@/assets/apartment-square.jpg.asset.json";
import apartmentFamily from "@/assets/apartment-family.jpg.asset.json";
import apartmentKitchen from "@/assets/apartment-kitchen.jpg.asset.json";
import lusatianLandscape from "@/assets/lusatian-landscape.jpg.asset.json";

export const images = {
  townhouse: townhouseHero.url,
  square: apartmentSquare.url,
  family: apartmentFamily.url,
  kitchen: apartmentKitchen.url,
  landscape: lusatianLandscape.url,
};

export type Apartment = {
  slug: string;
  name: string;
  eyebrow: string;
  image: string;
  alt: string;
  guests: string;
  size: string;
  bed: string;
  description: string;
  features: string[];
};

export const apartments: Apartment[] = [
  {
    slug: "namesti",
    name: "Apartmán 1",
    eyebrow: "Historické prvky · výhled do ulic",
    image: images.square,
    alt: "Ložnice apartmánu s dřevěnými trámy a výhledem na město",
    guests: "2 hosté",
    size: "38 m²",
    bed: "Manželská postel",
    description:
      "Světlý apartmán spojuje původní trámy s čistým moderním vybavením. Ideální pro dva, kteří chtějí mít historické centrum na dosah a po výletu si dopřát vlastní tempo.",
    features: [
      "Plně vybavený kuchyňský kout",
      "Vlastní koupelna",
      "Pohodlné sezení",
      "Wi-Fi připojení",
    ],
  },
  {
    slug: "rodinny",
    name: "Apartmán 2",
    eyebrow: "Prostor · pohodlí · společné chvíle",
    image: images.family,
    alt: "Prostorný rodinný apartmán s manželskou postelí a dvěma lůžky",
    guests: "4 hosté",
    size: "56 m²",
    bed: "Manželská postel + 2 lůžka",
    description:
      "Vzdušný prostor pro rodinu i skupinu přátel. Oddělená spaní a společenská část dávají každému dostatek místa pro společnou snídani i večerní odpočinek.",
    features: [
      "Samostatná ložnice",
      "Kuchyň s jídelním koutem",
      "Prostor pro děti",
      "Wi-Fi připojení",
    ],
  },
];

export const gallery = [
  {
    src: images.townhouse,
    alt: "Historický dům na dlážděném náměstí",
    category: "Dům a okolí",
    caption: "Domov na Jakubském náměstí",
  },
  {
    src: images.square,
    alt: "Apartmán 1 s manželskou postelí",
    category: "Apartmány",
    caption: "Apartmán 1",
  },
  {
    src: images.family,
    alt: "Světlý Apartmán 2",
    category: "Apartmány",
    caption: "Apartmán 2",
  },
  {
    src: images.kitchen,
    alt: "Kuchyňský kout s jídelním stolem",
    category: "Detaily",
    caption: "Snídaně podle vlastní chuti",
  },
  {
    src: images.landscape,
    alt: "Podzimní krajina Lužických hor",
    category: "Dům a okolí",
    caption: "Výhledy Lužických hor",
  },
];

export const trips = [
  {
    number: "01",
    name: "Historická Česká Kamenice",
    description:
      "Měšťanské domy, tiché uličky a stopy dávných řemesel. Začněte přímo na náměstí a nechte se vést vlastní zvědavostí.",
    tag: "Pěšky z apartmánu",
  },
  {
    number: "02",
    name: "Panská skála",
    description:
      "Nejznámější čedičové varhany v zemi. Přírodní památka u Kamenického Šenova překvapí geometrií i klidem okolní krajiny.",
    tag: "Přírodní památka",
  },
  {
    number: "03",
    name: "Děčínský Sněžník",
    description:
      "Stolová hora s kamennou rozhlednou a širokými výhledy. Cesta lesem je příjemným výletem pro aktivní odpoledne.",
    tag: "Výhledy a turistika",
  },
  {
    number: "04",
    name: "České Švýcarsko",
    description:
      "Skalní města, soutěsky a značené trasy národního parku. Z České Kamenice máte severní krajinu skvěle na dosah.",
    tag: "Národní park",
  },
];
