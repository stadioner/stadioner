import type { Product, Language } from '@/types/products'

// Czech products
export const beersCs: Product[] = [
  {
    name: 'Māorihead 13°',
    subtitle: 'IPL s novozélandskými chmely',
    category: 'pivo',
    categoryLabel: 'Pivo',
    slug: 'maorihead-13',
    url: 'https://eshop.stadioner.cz/maorihead-ipl-13/',
    description:
      'Māorihead 13° je India Pale Lager chmelený novozélandskými chmely. Spojuje čistotu ležáku s výraznou chmelovou aromatikou – svěží, moderní a stále dobře pitelný\u00A0speciál.',
    stats: [
      { label: 'TYP', value: 'IPL' },
      { label: 'STUPEŇ', value: '13°' }
    ],
    image: '/products/pivo/maorihead/bottle.webp',
    icon: '/products/pivo/maorihead/icon.webp',
    ingredients: '/products/pivo/maorihead/etiq.webp',
    packaging: ['bottle', 'barrel20', 'barrel30']
  },
  {
    name: 'Šafář 15°',
    subtitle: 'Mohutný patnáctistupňový speciál s hlubokou zlatou barvou',
    category: 'pivo',
    categoryLabel: 'Pivo',
    slug: 'safar-15',
    description:
      'Pivo Šafář 15 je mohutný patnáctistupňový speciál s hlubokou zlatou barvou a krémovou pěnou. Nabízí plné tělo, výraznou sladovou sladkost vyváženou pevnou hořkostí a dlouhým dozníváním. Ideální k vepřovému kolenu, kachně, tvrdým sýrům nebo k pořádnému posezení, kdy si chcete dopřát něco opravdu silného.',
    stats: [
      { label: 'TYP', value: 'Silné světlé' },
      { label: 'ABV', value: '6.5%' },
      { label: 'STUPEŇ', value: '15°' }
    ],
    image: '/products/pivo/safar/bottle.webp',
    icon: '/products/pivo/safar/icon.svg',
    ingredients: '/products/pivo/safar/etiq.webp',
    bottlePriceCzk: 33,
    cratePriceCzk: 660,
    kegPricesCzk: { barrel30: 1980, barrel50: 3300 }
  },
  {
    name: 'Profesor 12°',
    subtitle: 'Klasický nefiltrovaný ležák s plnou chutí',
    category: 'pivo',
    categoryLabel: 'Pivo',
    slug: 'profesor-12',
    url: 'https://eshop.stadioner.cz/profesor-12/',
    description:
      'Pivo Profesor 12° je ideální volbou pro ty, kdo hledají poctivé, nekompromisní pivo bez zbytečných úprav. Je nefiltrované, takže si zachovává přirozenou chuť a charakter skutečného českého ležáku. Perfektně se hodí ke grilovaným masům, sýrům i jen tak k posezení s přáteli.',
    stats: [
      { label: 'TYP', value: 'Ležák světlý' },
      { label: 'ABV', value: '5.1%' },
      { label: 'STUPEŇ', value: '12°' },
      { label: 'FILTRACE', value: 'Nefiltrované' }
    ],
    image: '/products/pivo/profesor/bottle.webp',
    icon: '/products/pivo/profesor/icon.svg',
    ingredients: '/products/pivo/profesor/etiq.webp',
    bottlePriceCzk: 29,
    cratePriceCzk: 580,
    kegPricesCzk: { barrel30: 1680, barrel50: 2800 }
  },
  {
    name: 'Hvozdář 12°',
    subtitle: 'Tmavý ležák s plnou chutí a karamelovými tóny',
    category: 'pivo',
    categoryLabel: 'Pivo',
    slug: 'hvozdar-12',
    url: 'https://eshop.stadioner.cz/hvozdar-12/',
    description:
      'Hvozdář 12° je tmavý ležák, který vás překvapí svou vyváženou chutí. Kombinace pražených sladů dodává pivu nezaměnitelný karamelový nádech a temně mahagonovou barvu. Ideální volba pro milovníky tmavých piv, kteří hledají plný zážitek bez přehnané sladkosti.',
    stats: [
      { label: 'TYP', value: 'Tmavý ležák' },
      { label: 'ABV', value: '5.1%' },
      { label: 'STUPEŇ', value: '12°' }
    ],
    image: '/products/pivo/hvozdar/bottle.webp',
    icon: '/products/pivo/hvozdar/icon.svg',
    ingredients: '/products/pivo/hvozdar/etiq.webp',
    bottlePriceCzk: 33,
    cratePriceCzk: 660,
    kegPricesCzk: { barrel30: 1980, barrel50: 3300 }
  },
  {
    name: 'Experiment 11°',
    subtitle: 'Experimentální jedenáctka s moderním chmelením',
    category: 'pivo',
    categoryLabel: 'Pivo',
    slug: 'experiment-11',
    description:
      'Pivo Experiment 11 je skvělou volbou pro milovníky autentického pivního zážitku. Nabízí plnou chuť s výrazným charakterem, který osloví každého, kdo ocení poctivé řemeslné pivo. Skvěle doplní grilované pokrmy, uzeniny nebo chvíle strávené v dobré společnosti.',
    stats: [
      { label: 'TYP', value: 'Světlý ležák' },
      { label: 'ABV', value: '4.5%' },
      { label: 'STUPEŇ', value: '11°' }
    ],
    image: '/products/pivo/experiment/bottle.webp',
    icon: '/products/pivo/experiment/icon.svg',
    ingredients: '/products/pivo/experiment/etiq.webp',
    bottlePriceCzk: 29,
    cratePriceCzk: 580,
    kegPricesCzk: { barrel30: 1620, barrel50: 2700 }
  },
  {
    name: 'Požárník 10°',
    subtitle: 'Osvěžující, poctivý desetistupňový ležák pro každou příležitost',
    category: 'pivo',
    categoryLabel: 'Pivo',
    slug: 'pozarnik-10',
    url: 'https://eshop.stadioner.cz/pozarnik-10/',
    description:
      'Pivo Požárník 10 je osvěžující, poctivý desetistupňový ležák pro každou příležitost. Lehčí tělo, příjemná hořkost a čistá chuť bez zbytečných efektů – přesně takové pivo, které hasí žízeň a zachraňuje večer. Výborně padne k pikantním křídýlkům, hranolkům nebo kdykoliv, když je potřeba rychle a spolehlivě „uhasit".',
    stats: [
      { label: 'TYP', value: 'Světlé výčepní' },
      { label: 'ABV', value: '4.2%' },
      { label: 'STUPEŇ', value: '10°' }
    ],
    image: '/products/pivo/pozarnik/bottle.webp',
    icon: '/products/pivo/pozarnik/icon.svg',
    ingredients: '/products/pivo/pozarnik/etiq.webp',
    bottlePriceCzk: 27,
    cratePriceCzk: 540,
    kegPricesCzk: { barrel30: 1560, barrel50: 2600 }
  },
  {
    name: 'Atlet 8°',
    subtitle: 'Lehká osmička pro snadné pití a rychlé osvěžení',
    category: 'pivo',
    categoryLabel: 'Pivo',
    slug: 'atlet-8',
    url: 'https://eshop.stadioner.cz/atlet-8/',
    description:
      'Atlet 8° je lehké výčepní pivo s čistou chutí a jemnou hořkostí. Nižší stupňovitost z něj dělá ideální volbu na dlouhé posezení, po sportu nebo když chcete pivo, které neunaví, ale pořád má říz a poctivý pivní charakter.',
    stats: [
      { label: 'TYP', value: 'Světlé výčepní' },
      { label: 'ABV', value: '3.2%' },
      { label: 'STUPEŇ', value: '8°' }
    ],
    image: '/products/pivo/atlet/bottle.webp',
    icon: '/products/pivo/atlet/icon.svg',
    ingredients: '/products/pivo/atlet/etiq.webp',
    bottlePriceCzk: 27,
    cratePriceCzk: 540,
    kegPricesCzk: { barrel30: 1680, barrel50: 2600 }
  },
  {
    name: 'Indianhead 12°',
    subtitle: 'New England IPA s tropickým aroma a jemnou hořkostí',
    category: 'pivo',
    categoryLabel: 'Pivo',
    slug: 'indianhead-12',
    description:
      'Indianhead 12° je svrchně kvašené pivo stylu New England IPA. Vyniká plnějším tělem, šťavnatým projevem a výraznou chmelovou aromatikou. Chmely Sabro a Strata přinášejí tóny tropického ovoce, citrusů a jemný dozvuk peckovin.',
    stats: [
      { label: 'TYP', value: 'New England IPA' },
      { label: 'ABV', value: '5.1%' },
      { label: 'STUPEŇ', value: '12°' }
    ],
    image: '/products/pivo/indianhead/bottle.webp',
    icon: '/products/pivo/indianhead/icon.svg',
    ingredients: '/products/pivo/indianhead/etiq.webp',
    bottlePriceCzk: 49,
    cratePriceCzk: 980,
    kegPricesCzk: { barrel30: 2460 }
  },
  {
    name: 'Bednář 15°',
    subtitle: 'Tmavý speciál s plným tělem a řemeslným charakterem',
    category: 'pivo',
    categoryLabel: 'Pivo',
    slug: 'bednar-15',
    description:
      'Bednář 15° je tmavý speciál s plným tělem a výrazným charakterem. Silnější stupňovitost a pečlivě sestavená sladová skladba dávají pivu hloubku, která ocení milovníky tmavých speciálů – ideální k pečeným masům, sýrům nebo k pomalému posezení.',
    stats: [
      { label: 'TYP', value: 'Tmavý speciál' },
      { label: 'STUPEŇ', value: '15°' }
    ],
    image: '/products/pivo/bednar/bottle.webp',
    icon: '/products/pivo/bednar/icon.webp',
    ingredients: '/products/pivo/bednar/etiq.webp'
  },
  {
    name: 'Inuithead 15°',
    subtitle: 'New England IPA s plným tělem a šťavnatým projevem',
    category: 'pivo',
    categoryLabel: 'Pivo',
    slug: 'inuithead-15',
    description:
      'Inuithead 15° je svrchně kvašené pivo stylu New England IPA. Nabízí plnější tělo, šťavnatý projev a výraznou chmelovou aromatikou – silnější speciál pro milovníky moderních IPA.',
    stats: [
      { label: 'TYP', value: 'New England IPA' },
      { label: 'STUPEŇ', value: '15°' }
    ],
    image: '/products/pivo/inuithead/bottle.webp',
    icon: '/products/pivo/inuithead/icon.webp',
    ingredients: '/products/pivo/inuithead/etiq.webp'
  },
  {
    name: 'Hraběnka 15°',
    subtitle: 'Sweet cherry speciál',
    category: 'pivo',
    categoryLabel: 'Pivo',
    slug: 'hrabenka-15',
    description:
      'Hraběnka 15° je tmavé silné ochucené pivo spodně kvašené s višňovým pyré ve stylu sweet cherry. Plnější tělo a 6,6 % alkoholu – speciál dostupný v lahvích i\u00A0sudech.',
    stats: [
      { label: 'TYP', value: 'Tmavé ochucené' },
      { label: 'ABV', value: '6.6%' },
      { label: 'STUPEŇ', value: '15°' }
    ],
    image: '/products/pivo/hrabenka/bottle.webp',
    icon: '/products/pivo/hrabenka/icon.webp',
    ingredients: '/products/pivo/hrabenka/etiq.webp',
    packaging: ['bottle', 'barrel20', 'barrel30']
  },
  {
    name: 'Hrabě 15°',
    subtitle: 'Sour cherry speciál',
    category: 'pivo',
    categoryLabel: 'Pivo',
    slug: 'hrabe-15',
    description:
      'Hrabě 15° je tmavé silné ochucené pivo spodně kvašené s višňovým pyré ve stylu sour cherry. Plnější tělo a 6,6 % alkoholu – speciál dostupný v lahvích i\u00A0sudech.',
    stats: [
      { label: 'TYP', value: 'Tmavé ochucené' },
      { label: 'ABV', value: '6.6%' },
      { label: 'STUPEŇ', value: '15°' }
    ],
    image: '/products/pivo/hrabe/bottle.webp',
    icon: '/products/pivo/hrabe/icon.webp',
    ingredients: '/products/pivo/hrabe/etiq.webp',
    packaging: ['bottle', 'barrel20', 'barrel30']
  }
]

export const limosCs: Product[] = [
  {
    name: 'Malinovka',
    subtitle: 'Svěží malinová limonáda z pramenité vody',
    category: 'limo',
    categoryLabel: 'Limonáda',
    slug: 'limonada-malina',
    description:
      'Malinovka STADIONER je svěží nealkoholický nápoj vyráběný z pramenité vody z šumavských lesů. Malinová šťáva dává sladší ovocnou chuť, jemné sycení ji nechává lehkou. Bez zbytečných konzervantů, ve vratné lahvi.',
    stats: [
      { label: 'OBJEM', value: '500 ml' },
      { label: 'CHUŤ', value: 'Malina' },
      { label: 'SLOŽENÍ', value: 'Pramenitá voda' },
      { label: 'BALENÍ', value: 'Vratný obal' }
    ],
    image: '/products/limo/malina/bottle.webp',
    icon: '/products/limo/malina/icon.webp',
    ingredients: '/products/limo/malina/etiq.webp',
    packaging: ['bottle', 'barrel20', 'barrel30', 'barrel50']
  },
  {
    name: 'Limonáda citrón',
    subtitle: 'Svěží citronová limonáda z pramenité vody',
    category: 'limo',
    categoryLabel: 'Limonáda',
    slug: 'limonada-citron',
    description:
      'Citronová limonáda STADIONER je svěží nealkoholický nápoj vyráběný z pramenité vody z šumavských lesů. Vyniká příjemně kyselou chutí citronu, která osvěží v každé situaci – ať už při práci, sportu nebo odpočinku. Díky pečlivě zvolenému složení bez zbytečných konzervantů je limonáda lehká, přírodní a vyvážená.',
    stats: [
      { label: 'OBJEM', value: '500 ml' },
      { label: 'CHUŤ', value: 'Citrón' },
      { label: 'SLOŽENÍ', value: 'Pramenitá voda' },
      { label: 'BALENÍ', value: 'Vratný obal' }
    ],
    image: '/products/limo/citron/bottle.webp',
    icon: '/products/limo/citron/icon.svg',
    ingredients: '/products/limo/citron/etiq.webp',
    bottlePriceCzk: 16,
    cratePriceCzk: 320
  },
  {
    name: 'Limonáda pomeranč',
    subtitle: 'Osvěžující pomerančová limonáda z pramenité vody',
    category: 'limo',
    categoryLabel: 'Limonáda',
    slug: 'limonada-pomeranc',
    description:
      'Pomerančová limonáda STADIONER je sladší nealkoholický nápoj s výraznou ovocnou chutí, vyráběný z pramenité vody z šumavských lesů. Díky jemnému sycení a přírodnímu aroma nabízí osvěžení, které potěší v horkých dnech i při odpočinku. Bez zbytečných konzervantů a umělých barviv.',
    stats: [
      { label: 'OBJEM', value: '500 ml' },
      { label: 'CHUŤ', value: 'Pomeranč' },
      { label: 'SLOŽENÍ', value: 'Pramenitá voda' },
      { label: 'BALENÍ', value: 'Vratný obal' }
    ],
    image: '/products/limo/pomeranc/bottle.webp',
    icon: '/products/limo/pomeranc/icon.svg',
    ingredients: '/products/limo/pomeranc/etiq.webp',
    bottlePriceCzk: 16,
    cratePriceCzk: 320
  },
  {
    name: 'Cola mix',
    subtitle: 'Klasická cola s jemným citronovým nádechem',
    category: 'limo',
    categoryLabel: 'Limonáda',
    slug: 'cola-mix',
    description:
      'Cola mix STADIONER spojuje tradiční colovou chuť s osvěžujícím citronovým nádechem. Vyrábí se z pramenité vody z šumavských lesů a je jemně sycená pro ideální pitelný zážitek. Perfektní volba pro milovníky coly, kteří chtějí něco neobvyklého, ale přitom známého.',
    stats: [
      { label: 'OBJEM', value: '500 ml' },
      { label: 'CHUŤ', value: 'Cola s citronem' },
      { label: 'SLOŽENÍ', value: 'Pramenitá voda' },
      { label: 'BALENÍ', value: 'Vratný obal' }
    ],
    image: '/products/limo/colamix/bottle.webp',
    icon: '/products/limo/colamix/icon.svg',
    ingredients: '/products/limo/colamix/etiq.webp',
    bottlePriceCzk: 17,
    cratePriceCzk: 340
  }
]

export const watersCs: Product[] = [
  {
    name: 'Pramenitá voda (Perlivá)',
    subtitle: 'Čistá voda z šumavských pramenů',
    category: 'voda',
    categoryLabel: 'Voda',
    slug: 'pramenita-voda-perliva',
    description:
      'Pramenitá voda STADIONER pochází z čistých šumavských pramenů. Je přirozeně čistá, bez přidaných látek a minerálů. Ideální pro každodenní pití, sportovní aktivity nebo jako základ pro přípravu nápojů. Balená ve vratných obalech pro šetrnost k životnímu prostředí.',
    stats: [
      { label: 'OBJEM', value: '500 ml' },
      { label: 'TYP', value: 'Pramenitá' },
      { label: 'SLOŽENÍ', value: 'Přírodní' },
      { label: 'BALENÍ', value: 'Vratný obal' }
    ],
    image: '/products/voda/perliva/bottle.webp',
    icon: '/products/voda/perliva/icon.svg',
    ingredients: '/products/voda/perliva/etiq.webp',
    bottlePriceCzk: 13,
    cratePriceCzk: 260
  },
  {
    name: 'Pramenitá voda (Neperlivá)',
    subtitle: 'Čistá voda z šumavských pramenů',
    category: 'voda',
    categoryLabel: 'Voda',
    slug: 'pramenita-voda-neperliva',
    description:
      'Pramenitá voda STADIONER pochází z čistých šumavských pramenů. Je přirozeně čistá, bez přidaných látek a minerálů, a díky své jemné chuti je ideální pro každodenní pití. Vhodná k hydrataci během dne, sportu i k přípravě jídel či nápojů. Balená ve vratných obalech pro šetrnost k životnímu prostředí.',
    stats: [
      { label: 'OBJEM', value: '500 ml' },
      { label: 'TYP', value: 'Pramenitá' },
      { label: 'SLOŽENÍ', value: 'Přírodní' },
      { label: 'BALENÍ', value: 'Vratný obal' }
    ],
    image: '/products/voda/neperliva/bottle.webp',
    icon: '/products/voda/neperliva/icon.svg',
    ingredients: '/products/voda/neperliva/etiq.webp',
    bottlePriceCzk: 13,
    cratePriceCzk: 260
  }
]

// English products
export const beersEn: Product[] = [
  {
    name: 'Māorihead 13°',
    subtitle: 'IPL with New Zealand hops',
    category: 'pivo',
    categoryLabel: 'Beer',
    slug: 'maorihead-13',
    url: 'https://eshop.stadioner.cz/maorihead-ipl-13/',
    description:
      'Māorihead 13° is an India Pale Lager hopped with New Zealand varieties. It combines lager clarity with expressive hop aroma – fresh, modern, and still easy to drink.',
    stats: [
      { label: 'TYPE', value: 'IPL' },
      { label: 'DEGREE', value: '13°' }
    ],
    image: '/products/pivo/maorihead/bottle.webp',
    icon: '/products/pivo/maorihead/icon.webp',
    ingredients: '/products/pivo/maorihead/etiq.webp',
    packaging: ['bottle', 'barrel20', 'barrel30']
  },
  {
    name: 'Šafář 15°',
    subtitle: 'Powerful fifteen-degree special with deep golden color',
    category: 'pivo',
    categoryLabel: 'Beer',
    slug: 'safar-15',
    description:
      'Šafář 15 beer is a powerful fifteen-degree special with a deep golden color and creamy foam. It offers a full body, pronounced malty sweetness balanced by firm bitterness and a long finish. Ideal with pork knuckle, duck, hard cheeses, or for a proper sit-down when you want to treat yourself to something really strong.',
    stats: [
      { label: 'TYPE', value: 'Strong pale' },
      { label: 'ABV', value: '6.5%' },
      { label: 'DEGREE', value: '15°' }
    ],
    image: '/products/pivo/safar/bottle.webp',
    icon: '/products/pivo/safar/icon.svg',
    ingredients: '/products/pivo/safar/etiq.webp',
    bottlePriceCzk: 33,
    cratePriceCzk: 660,
    kegPricesCzk: { barrel30: 1980, barrel50: 3300 }
  },
  {
    name: 'Professor 12°',
    subtitle: 'Classic unfiltered lager with full flavor',
    category: 'pivo',
    categoryLabel: 'Beer',
    slug: 'profesor-12',
    url: 'https://eshop.stadioner.cz/profesor-12/',
    description:
      'Professor 12° is the perfect choice for those who seek an honest, uncompromising beer without unnecessary tweaks. Unfiltered, it preserves the natural taste and character of a true Czech lager. Perfect with grilled meats, cheeses, or just for a relaxed evening with friends.',
    stats: [
      { label: 'TYPE', value: 'Pale lager' },
      { label: 'ABV', value: '5.1%' },
      { label: 'DEGREE', value: '12°' },
      { label: 'FILTRATION', value: 'Unfiltered' }
    ],
    image: '/products/pivo/profesor/bottle.webp',
    icon: '/products/pivo/profesor/icon.svg',
    ingredients: '/products/pivo/profesor/etiq.webp',
    bottlePriceCzk: 29,
    cratePriceCzk: 580,
    kegPricesCzk: { barrel30: 1680, barrel50: 2800 }
  },
  {
    name: 'Hvozdář 12°',
    subtitle: 'Dark lager with full flavor and caramel notes',
    category: 'pivo',
    categoryLabel: 'Beer',
    slug: 'hvozdar-12',
    url: 'https://eshop.stadioner.cz/hvozdar-12/',
    description:
      'Hvozdář 12° is a dark lager that surprises with its balanced taste. The combination of roasted malts gives the beer a distinctive caramel touch and a dark mahogany color. An ideal choice for dark beer lovers looking for a full experience without excessive sweetness.',
    stats: [
      { label: 'TYPE', value: 'Dark lager' },
      { label: 'ABV', value: '5.1%' },
      { label: 'DEGREE', value: '12°' }
    ],
    image: '/products/pivo/hvozdar/bottle.webp',
    icon: '/products/pivo/hvozdar/icon.svg',
    ingredients: '/products/pivo/hvozdar/etiq.webp',
    bottlePriceCzk: 33,
    cratePriceCzk: 660,
    kegPricesCzk: { barrel30: 1980, barrel50: 3300 }
  },
  {
    name: 'Experiment 11°',
    subtitle: 'Experimental eleven-degree lager with modern hopping',
    category: 'pivo',
    categoryLabel: 'Beer',
    slug: 'experiment-11',
    description:
      'An experimental 11° lager with modern hopping, available exclusively in kegs. Perfect for venues and events – best enjoyed fresh on tap. This beer offers a unique taste experience for those who appreciate authentic craft brewing.',
    stats: [
      { label: 'TYPE', value: 'Pale lager' },
      { label: 'ABV', value: '4.5%' },
      { label: 'DEGREE', value: '11°' }
    ],
    image: '/products/pivo/experiment/bottle.webp',
    icon: '/products/pivo/experiment/icon.svg',
    ingredients: '/products/pivo/experiment/etiq.webp',
    bottlePriceCzk: 29,
    cratePriceCzk: 580,
    kegPricesCzk: { barrel30: 1620, barrel50: 2700 }
  },
  {
    name: 'Požárník 10°',
    subtitle: 'Refreshing, honest ten-degree lager for any occasion',
    category: 'pivo',
    categoryLabel: 'Beer',
    slug: 'pozarnik-10',
    url: 'https://eshop.stadioner.cz/pozarnik-10/',
    description:
      'Požárník 10 beer is a refreshing, honest ten-degree lager for any occasion. Lighter body, pleasant bitterness, and clean taste without unnecessary effects – exactly the kind of beer that quenches thirst and saves the evening. Perfect with spicy wings, fries, or whenever you need to quickly and reliably "put out the fire".',
    stats: [
      { label: 'TYPE', value: 'Light tap beer' },
      { label: 'ABV', value: '4.2%' },
      { label: 'DEGREE', value: '10°' }
    ],
    image: '/products/pivo/pozarnik/bottle.webp',
    icon: '/products/pivo/pozarnik/icon.svg',
    ingredients: '/products/pivo/pozarnik/etiq.webp',
    bottlePriceCzk: 27,
    cratePriceCzk: 540,
    kegPricesCzk: { barrel30: 1560, barrel50: 2600 }
  },
  {
    name: 'Atlet 8°',
    subtitle: 'Light eight-degree beer for easy drinking and quick refreshment',
    category: 'pivo',
    categoryLabel: 'Beer',
    slug: 'atlet-8',
    url: 'https://eshop.stadioner.cz/atlet-8/',
    description:
      'Atlet 8° is a light tap beer with a clean taste and gentle bitterness. Its lower original gravity makes it ideal for long sessions, after sports, or whenever you want a beer that stays refreshing without losing honest lager character.',
    stats: [
      { label: 'TYPE', value: 'Light tap beer' },
      { label: 'ABV', value: '3.2%' },
      { label: 'DEGREE', value: '8°' }
    ],
    image: '/products/pivo/atlet/bottle.webp',
    icon: '/products/pivo/atlet/icon.svg',
    ingredients: '/products/pivo/atlet/etiq.webp',
    bottlePriceCzk: 27,
    cratePriceCzk: 540,
    kegPricesCzk: { barrel30: 1680, barrel50: 2600 }
  },
  {
    name: 'Indianhead 12°',
    subtitle: 'New England IPA with tropical aroma and smooth bitterness',
    category: 'pivo',
    categoryLabel: 'Beer',
    slug: 'indianhead-12',
    description:
      'Indianhead 12° is a top-fermented New England IPA with a juicy profile, fuller body, and expressive hop aroma. Sabro and Strata hops bring notes of tropical fruit, citrus, and a gentle stone-fruit finish.',
    stats: [
      { label: 'TYPE', value: 'New England IPA' },
      { label: 'ABV', value: '5.1%' },
      { label: 'DEGREE', value: '12°' }
    ],
    image: '/products/pivo/indianhead/bottle.webp',
    icon: '/products/pivo/indianhead/icon.svg',
    ingredients: '/products/pivo/indianhead/etiq.webp',
    bottlePriceCzk: 49,
    cratePriceCzk: 980,
    kegPricesCzk: { barrel30: 2460 }
  },
  {
    name: 'Bednář 15°',
    subtitle: 'Dark special with a full body and craft character',
    category: 'pivo',
    categoryLabel: 'Beer',
    slug: 'bednar-15',
    description:
      'Bednář 15° is a dark special with a full body and distinctive character. Higher gravity and a carefully built malt bill give the beer depth that dark-special lovers will appreciate – ideal with roasted meats, cheeses, or a slow sit-down.',
    stats: [
      { label: 'TYPE', value: 'Dark special' },
      { label: 'DEGREE', value: '15°' }
    ],
    image: '/products/pivo/bednar/bottle.webp',
    icon: '/products/pivo/bednar/icon.webp',
    ingredients: '/products/pivo/bednar/etiq.webp'
  },
  {
    name: 'Inuithead 15°',
    subtitle: 'New England IPA with a full body and juicy character',
    category: 'pivo',
    categoryLabel: 'Beer',
    slug: 'inuithead-15',
    description:
      'Inuithead 15° is a top-fermented New England IPA with a fuller body, juicy profile, and expressive hop aroma – a stronger special for modern IPA fans.',
    stats: [
      { label: 'TYPE', value: 'New England IPA' },
      { label: 'DEGREE', value: '15°' }
    ],
    image: '/products/pivo/inuithead/bottle.webp',
    icon: '/products/pivo/inuithead/icon.webp',
    ingredients: '/products/pivo/inuithead/etiq.webp'
  },
  {
    name: 'Hraběnka 15°',
    subtitle: 'Sweet cherry special',
    category: 'pivo',
    categoryLabel: 'Beer',
    slug: 'hrabenka-15',
    description:
      'Hraběnka 15° is a dark strong flavored bottom-fermented beer with cherry puree in a sweet cherry style. Fuller body and 6.6% ABV – a special available in bottles and kegs.',
    stats: [
      { label: 'TYPE', value: 'Dark flavored' },
      { label: 'ABV', value: '6.6%' },
      { label: 'DEGREE', value: '15°' }
    ],
    image: '/products/pivo/hrabenka/bottle.webp',
    icon: '/products/pivo/hrabenka/icon.webp',
    ingredients: '/products/pivo/hrabenka/etiq.webp',
    packaging: ['bottle', 'barrel20', 'barrel30']
  },
  {
    name: 'Hrabě 15°',
    subtitle: 'Sour cherry special',
    category: 'pivo',
    categoryLabel: 'Beer',
    slug: 'hrabe-15',
    description:
      'Hrabě 15° is a dark strong flavored bottom-fermented beer with cherry puree in a sour cherry style. Fuller body and 6.6% ABV – a special available in bottles and kegs.',
    stats: [
      { label: 'TYPE', value: 'Dark flavored' },
      { label: 'ABV', value: '6.6%' },
      { label: 'DEGREE', value: '15°' }
    ],
    image: '/products/pivo/hrabe/bottle.webp',
    icon: '/products/pivo/hrabe/icon.webp',
    ingredients: '/products/pivo/hrabe/etiq.webp',
    packaging: ['bottle', 'barrel20', 'barrel30']
  }
]

export const limosEn: Product[] = [
  {
    name: 'Malinovka',
    subtitle: 'Refreshing raspberry lemonade made from spring water',
    category: 'limo',
    categoryLabel: 'Lemonade',
    slug: 'limonada-malina',
    description:
      'STADIONER Malinovka is a refreshing non-alcoholic drink made from spring water from the Šumava forests. Raspberry juice gives it a sweeter fruit taste, and light carbonation keeps it easy to drink. No unnecessary preservatives, in a returnable bottle.',
    stats: [
      { label: 'VOLUME', value: '500 ml' },
      { label: 'FLAVOR', value: 'Raspberry' },
      { label: 'INGREDIENTS', value: 'Spring water' },
      { label: 'PACKAGING', value: 'Returnable bottle' }
    ],
    image: '/products/limo/malina/bottle.webp',
    icon: '/products/limo/malina/icon.webp',
    ingredients: '/products/limo/malina/etiq.webp',
    packaging: ['bottle', 'barrel20', 'barrel30', 'barrel50']
  },
  {
    name: 'Lemon Lemonade',
    subtitle: 'Refreshing lemon soda made from spring water',
    category: 'limo',
    categoryLabel: 'Lemonade',
    slug: 'limonada-citron',
    description:
      'STADIONER Lemon Lemonade is a refreshing non-alcoholic drink made from spring water from the Šumava forests. It features a pleasantly tart lemon taste that refreshes in any situation—at work, during sports, or while relaxing. Carefully balanced without unnecessary preservatives.',
    stats: [
      { label: 'VOLUME', value: '500 ml' },
      { label: 'FLAVOR', value: 'Lemon' },
      { label: 'INGREDIENTS', value: 'Spring water' },
      { label: 'PACKAGING', value: 'Returnable bottle' }
    ],
    image: '/products/limo/citron/bottle.webp',
    icon: '/products/limo/citron/icon.svg',
    ingredients: '/products/limo/citron/etiq.webp',
    bottlePriceCzk: 16,
    cratePriceCzk: 320
  },
  {
    name: 'Orange Lemonade',
    subtitle: 'Refreshing orange soda made from spring water',
    category: 'limo',
    categoryLabel: 'Lemonade',
    slug: 'limonada-pomeranc',
    description:
      'STADIONER Orange Lemonade is a sweeter non-alcoholic drink with a pronounced fruity taste, made from spring water from the Šumava forests. Gently carbonated and naturally flavored for a pleasant refreshment.',
    stats: [
      { label: 'VOLUME', value: '500 ml' },
      { label: 'FLAVOR', value: 'Orange' },
      { label: 'INGREDIENTS', value: 'Spring water' },
      { label: 'PACKAGING', value: 'Returnable bottle' }
    ],
    image: '/products/limo/pomeranc/bottle.webp',
    icon: '/products/limo/pomeranc/icon.svg',
    ingredients: '/products/limo/pomeranc/etiq.webp',
    bottlePriceCzk: 16,
    cratePriceCzk: 320
  },
  {
    name: 'Cola mix',
    subtitle: 'Classic cola with a hint of lemon',
    category: 'limo',
    categoryLabel: 'Lemonade',
    slug: 'cola-mix',
    description:
      'STADIONER Cola mix combines the traditional cola taste with a refreshing lemon note. Made from spring water from the Šumava forests and gently carbonated for ideal drinkability.',
    stats: [
      { label: 'VOLUME', value: '500 ml' },
      { label: 'FLAVOR', value: 'Cola with lemon' },
      { label: 'INGREDIENTS', value: 'Spring water' },
      { label: 'PACKAGING', value: 'Returnable bottle' }
    ],
    image: '/products/limo/colamix/bottle.webp',
    icon: '/products/limo/colamix/icon.svg',
    ingredients: '/products/limo/colamix/etiq.webp',
    bottlePriceCzk: 17,
    cratePriceCzk: 340
  }
]

export const watersEn: Product[] = [
  {
    name: 'Spring water (Sparkling)',
    subtitle: 'Pure water from Šumava springs',
    category: 'voda',
    categoryLabel: 'Water',
    slug: 'pramenita-voda-perliva',
    description:
      'STADIONER spring water comes from the pristine springs of the Šumava mountains. Naturally pure, without added substances or minerals. Ideal for everyday drinking, sports, or as a base for beverages. Packed in returnable bottles for sustainability.',
    stats: [
      { label: 'VOLUME', value: '500 ml' },
      { label: 'TYPE', value: 'Spring' },
      { label: 'COMPOSITION', value: 'Natural' },
      { label: 'PACKAGING', value: 'Returnable bottle' }
    ],
    image: '/products/voda/perliva/bottle.webp',
    icon: '/products/voda/perliva/icon.svg',
    ingredients: '/products/voda/perliva/etiq.webp',
    bottlePriceCzk: 13,
    cratePriceCzk: 260
  },
  {
    name: 'Spring water (Still)',
    subtitle: 'Pure water from Šumava springs',
    category: 'voda',
    categoryLabel: 'Water',
    slug: 'pramenita-voda-neperliva',
    description:
      'STADIONER spring water comes from clean Šumava springs. Naturally pure and with a gentle taste, ideal for everyday hydration, sports, and cooking. Packed in returnable bottles to be kind to the environment.',
    stats: [
      { label: 'VOLUME', value: '500 ml' },
      { label: 'TYPE', value: 'Spring' },
      { label: 'COMPOSITION', value: 'Natural' },
      { label: 'PACKAGING', value: 'Returnable bottle' }
    ],
    image: '/products/voda/neperliva/bottle.webp',
    icon: '/products/voda/neperliva/icon.svg',
    ingredients: '/products/voda/neperliva/etiq.webp',
    bottlePriceCzk: 13,
    cratePriceCzk: 260
  }
]

// German products
export const beersDe: Product[] = [
  {
    name: 'Māorihead 13°',
    subtitle: 'IPL mit neuseeländischen Hopfen',
    category: 'pivo',
    categoryLabel: 'Bier',
    slug: 'maorihead-13',
    url: 'https://eshop.stadioner.cz/maorihead-ipl-13/',
    description:
      'Māorihead 13° ist ein India Pale Lager mit neuseeländischen Hopfen. Es verbindet die Klarheit eines Lagers mit ausgeprägter Hopfenaromatik – frisch, modern und trotzdem gut trinkbar.',
    stats: [
      { label: 'TYP', value: 'IPL' },
      { label: 'GRAD', value: '13°' }
    ],
    image: '/products/pivo/maorihead/bottle.webp',
    icon: '/products/pivo/maorihead/icon.webp',
    ingredients: '/products/pivo/maorihead/etiq.webp',
    packaging: ['bottle', 'barrel20', 'barrel30']
  },
  {
    name: 'Šafář 15°',
    subtitle: 'Kräftiger Fünfzehn-Grad-Spezial mit tiefgoldener Farbe',
    category: 'pivo',
    categoryLabel: 'Bier',
    slug: 'safar-15',
    description:
      'Šafář 15 Bier ist ein kräftiger Fünfzehn-Grad-Spezial mit tiefgoldener Farbe und cremiger Schaumkrone. Es bietet einen vollen Körper, ausgeprägte Malzsüße, ausgewogen durch feste Bittere und langen Abgang. Ideal zu Schweinshaxe, Ente, Hartkäse oder zum gemütlichen Beisammensein, wenn Sie sich etwas wirklich Starkes gönnen möchten.',
    stats: [
      { label: 'TYP', value: 'Starkes Helles' },
      { label: 'ABV', value: '6.5%' },
      { label: 'GRAD', value: '15°' }
    ],
    image: '/products/pivo/safar/bottle.webp',
    icon: '/products/pivo/safar/icon.svg',
    ingredients: '/products/pivo/safar/etiq.webp',
    bottlePriceCzk: 33,
    cratePriceCzk: 660,
    kegPricesCzk: { barrel30: 1980, barrel50: 3300 }
  },
  {
    name: 'Professor 12°',
    subtitle: 'Klassisches ungefiltertes Lager mit vollem Geschmack',
    category: 'pivo',
    categoryLabel: 'Bier',
    slug: 'profesor-12',
    url: 'https://eshop.stadioner.cz/profesor-12/',
    description:
      'Professor 12° ist die ideale Wahl für alle, die ein ehrliches, kompromissloses Bier ohne unnötige Zusätze suchen. Ungefiltert bewahrt es den natürlichen Geschmack und Charakter eines echten tschechischen Lagers. Perfekt zu Gegrilltem, Käse oder einfach zum gemütlichen Beisammensein.',
    stats: [
      { label: 'TYP', value: 'Helles Lager' },
      { label: 'ABV', value: '5.1%' },
      { label: 'GRAD', value: '12°' },
      { label: 'FILTRATION', value: 'Ungefiltert' }
    ],
    image: '/products/pivo/profesor/bottle.webp',
    icon: '/products/pivo/profesor/icon.svg',
    ingredients: '/products/pivo/profesor/etiq.webp',
    bottlePriceCzk: 29,
    cratePriceCzk: 580,
    kegPricesCzk: { barrel30: 1680, barrel50: 2800 }
  },
  {
    name: 'Hvozdář 12°',
    subtitle: 'Dunkles Lager mit vollem Geschmack und Karamellnoten',
    category: 'pivo',
    categoryLabel: 'Bier',
    slug: 'hvozdar-12',
    url: 'https://eshop.stadioner.cz/hvozdar-12/',
    description:
      'Hvozdář 12° ist ein dunkles Lagerbier, das mit seinem ausgewogenen Geschmack überrascht. Die Kombination aus geröstetem Malz verleiht dem Bier eine unverwechselbare Karamellnote und eine dunkelmahagonifarbene Farbe. Eine ideale Wahl für Liebhaber dunkler Biere, die ein volles Erlebnis ohne übermäßige Süße suchen.',
    stats: [
      { label: 'TYP', value: 'Dunkles Lager' },
      { label: 'ABV', value: '5.1%' },
      { label: 'GRAD', value: '12°' }
    ],
    image: '/products/pivo/hvozdar/bottle.webp',
    icon: '/products/pivo/hvozdar/icon.svg',
    ingredients: '/products/pivo/hvozdar/etiq.webp',
    bottlePriceCzk: 33,
    cratePriceCzk: 660,
    kegPricesCzk: { barrel30: 1980, barrel50: 3300 }
  },
  {
    name: 'Experiment 11°',
    subtitle: 'Experimentelles Elfer-Lager mit modernem Hopfen',
    category: 'pivo',
    categoryLabel: 'Bier',
    slug: 'experiment-11',
    description:
      'Experimentelles 11° Lager mit modernem Hopfen, ausschließlich in Fässern erhältlich. Ideal für Gastronomie und Events – frisch vom Fass am besten. Dieses Bier bietet ein einzigartiges Geschmackserlebnis für alle, die authentisches Handwerksbrauen schätzen.',
    stats: [
      { label: 'TYP', value: 'Helles Lager' },
      { label: 'ABV', value: '4.5%' },
      { label: 'GRAD', value: '11°' }
    ],
    image: '/products/pivo/experiment/bottle.webp',
    icon: '/products/pivo/experiment/icon.svg',
    ingredients: '/products/pivo/experiment/etiq.webp',
    bottlePriceCzk: 29,
    cratePriceCzk: 580,
    kegPricesCzk: { barrel30: 1620, barrel50: 2700 }
  },
  {
    name: 'Požárník 10°',
    subtitle: 'Erfrischendes, ehrliches Zehn-Grad-Lager für jeden Anlass',
    category: 'pivo',
    categoryLabel: 'Bier',
    slug: 'pozarnik-10',
    url: 'https://eshop.stadioner.cz/pozarnik-10/',
    description:
      'Požárník 10 Bier ist ein erfrischendes, ehrliches Zehn-Grad-Lager für jeden Anlass. Leichterer Körper, angenehme Bittere und sauberer Geschmack ohne unnötige Effekte – genau das Bier, das den Durst löscht und den Abend rettet. Perfekt zu pikanten Flügeln, Pommes oder wann immer man schnell und zuverlässig "löschen" muss.',
    stats: [
      { label: 'TYP', value: 'Helles Schankbier' },
      { label: 'ABV', value: '4.2%' },
      { label: 'GRAD', value: '10°' }
    ],
    image: '/products/pivo/pozarnik/bottle.webp',
    icon: '/products/pivo/pozarnik/icon.svg',
    ingredients: '/products/pivo/pozarnik/etiq.webp',
    bottlePriceCzk: 27,
    cratePriceCzk: 540,
    kegPricesCzk: { barrel30: 1560, barrel50: 2600 }
  },
  {
    name: 'Atlet 8°',
    subtitle: 'Leichtes Achter für leichtes Trinken und schnelle Erfrischung',
    category: 'pivo',
    categoryLabel: 'Bier',
    slug: 'atlet-8',
    url: 'https://eshop.stadioner.cz/atlet-8/',
    description:
      'Atlet 8° ist ein leichtes Schankbier mit sauberem Geschmack und milder Bittere. Die niedrigere Stammwürze macht es ideal für lange Runden, nach dem Sport oder wenn Sie ein Bier möchten, das erfrischend bleibt und trotzdem ehrlichen Lagercharakter behält.',
    stats: [
      { label: 'TYP', value: 'Helles Schankbier' },
      { label: 'ABV', value: '3.2%' },
      { label: 'GRAD', value: '8°' }
    ],
    image: '/products/pivo/atlet/bottle.webp',
    icon: '/products/pivo/atlet/icon.svg',
    ingredients: '/products/pivo/atlet/etiq.webp',
    bottlePriceCzk: 27,
    cratePriceCzk: 540,
    kegPricesCzk: { barrel30: 1680, barrel50: 2600 }
  },
  {
    name: 'Indianhead 12°',
    subtitle: 'New England IPA mit tropischem Aroma und sanfter Bittere',
    category: 'pivo',
    categoryLabel: 'Bier',
    slug: 'indianhead-12',
    description:
      'Indianhead 12° ist ein obergäriges New England IPA mit saftigem Charakter, vollerem Körper und ausgeprägter Hopfenaromatik. Die Hopfensorten Sabro und Strata bringen tropische Frucht, Zitrusnoten und einen milden Nachklang von Steinobst.',
    stats: [
      { label: 'TYP', value: 'New England IPA' },
      { label: 'ABV', value: '5.1%' },
      { label: 'GRAD', value: '12°' }
    ],
    image: '/products/pivo/indianhead/bottle.webp',
    icon: '/products/pivo/indianhead/icon.svg',
    ingredients: '/products/pivo/indianhead/etiq.webp',
    bottlePriceCzk: 49,
    cratePriceCzk: 980,
    kegPricesCzk: { barrel30: 2460 }
  },
  {
    name: 'Bednář 15°',
    subtitle: 'Dunkles Spezialbier mit vollem Körper und handwerklichem Charakter',
    category: 'pivo',
    categoryLabel: 'Bier',
    slug: 'bednar-15',
    description:
      'Bednář 15° ist ein dunkles Spezialbier mit vollem Körper und ausgeprägtem Charakter. Die höhere Stammwürze und die sorgfältig zusammengestellte Malzmischung geben dem Bier Tiefe – ideal zu Braten, Käse oder einem ruhigen Abend.',
    stats: [
      { label: 'TYP', value: 'Dunkles Spezial' },
      { label: 'GRAD', value: '15°' }
    ],
    image: '/products/pivo/bednar/bottle.webp',
    icon: '/products/pivo/bednar/icon.webp',
    ingredients: '/products/pivo/bednar/etiq.webp'
  },
  {
    name: 'Inuithead 15°',
    subtitle: 'New England IPA mit vollem Körper und saftigem Charakter',
    category: 'pivo',
    categoryLabel: 'Bier',
    slug: 'inuithead-15',
    description:
      'Inuithead 15° ist ein obergäriges New England IPA mit vollerem Körper, saftigem Charakter und ausgeprägter Hopfenaromatik – ein stärkeres Spezial für Fans moderner IPA.',
    stats: [
      { label: 'TYP', value: 'New England IPA' },
      { label: 'GRAD', value: '15°' }
    ],
    image: '/products/pivo/inuithead/bottle.webp',
    icon: '/products/pivo/inuithead/icon.webp',
    ingredients: '/products/pivo/inuithead/etiq.webp'
  },
  {
    name: 'Hraběnka 15°',
    subtitle: 'Sweet-Cherry-Spezial',
    category: 'pivo',
    categoryLabel: 'Bier',
    slug: 'hrabenka-15',
    description:
      'Hraběnka 15° ist ein dunkles starkes aromatisiertes untergäriges Bier mit Kirschpüree im Sweet-Cherry-Stil. Vollerer Körper und 6,6 % Alkohol – ein Spezial in Flaschen und Fässern.',
    stats: [
      { label: 'TYP', value: 'Dunkles aromatisiert' },
      { label: 'ABV', value: '6.6%' },
      { label: 'GRAD', value: '15°' }
    ],
    image: '/products/pivo/hrabenka/bottle.webp',
    icon: '/products/pivo/hrabenka/icon.webp',
    ingredients: '/products/pivo/hrabenka/etiq.webp',
    packaging: ['bottle', 'barrel20', 'barrel30']
  },
  {
    name: 'Hrabě 15°',
    subtitle: 'Sour-Cherry-Spezial',
    category: 'pivo',
    categoryLabel: 'Bier',
    slug: 'hrabe-15',
    description:
      'Hrabě 15° ist ein dunkles starkes aromatisiertes untergäriges Bier mit Kirschpüree im Sour-Cherry-Stil. Vollerer Körper und 6,6 % Alkohol – ein Spezial in Flaschen und Fässern.',
    stats: [
      { label: 'TYP', value: 'Dunkles aromatisiert' },
      { label: 'ABV', value: '6.6%' },
      { label: 'GRAD', value: '15°' }
    ],
    image: '/products/pivo/hrabe/bottle.webp',
    icon: '/products/pivo/hrabe/icon.webp',
    ingredients: '/products/pivo/hrabe/etiq.webp',
    packaging: ['bottle', 'barrel20', 'barrel30']
  }
]

export const limosDe: Product[] = [
  {
    name: 'Malinovka',
    subtitle: 'Erfrischende Himbeerlimonade aus Quellwasser',
    category: 'limo',
    categoryLabel: 'Limonade',
    slug: 'limonada-malina',
    description:
      'Die Malinovka von STADIONER ist ein erfrischendes alkoholfreies Getränk aus Quellwasser des Böhmerwalds. Himbeersaft sorgt für einen süßeren Fruchtgeschmack, die feine Kohlensäure hält sie leicht. Ohne unnötige Konservierungsstoffe, in der Mehrwegflasche.',
    stats: [
      { label: 'VOLUMEN', value: '500 ml' },
      { label: 'GESCHMACK', value: 'Himbeere' },
      { label: 'ZUSAMMENSETZUNG', value: 'Quellwasser' },
      { label: 'VERPACKUNG', value: 'Mehrwegflasche' }
    ],
    image: '/products/limo/malina/bottle.webp',
    icon: '/products/limo/malina/icon.webp',
    ingredients: '/products/limo/malina/etiq.webp',
    packaging: ['bottle', 'barrel20', 'barrel30', 'barrel50']
  },
  {
    name: 'Zitronenlimonade',
    subtitle: 'Erfrischende Zitronenlimonade aus Quellwasser',
    category: 'limo',
    categoryLabel: 'Limonade',
    slug: 'limonada-citron',
    description:
      'Die Zitronenlimonade von STADIONER ist ein erfrischendes alkoholfreies Getränk aus Quellwasser des Böhmerwalds. Angenehm säuerlich und ideal zum Arbeiten, Sport oder Entspannen. Ohne unnötige Konservierungsstoffe – leicht, natürlich und ausgewogen.',
    stats: [
      { label: 'VOLUMEN', value: '500 ml' },
      { label: 'GESCHMACK', value: 'Zitrone' },
      { label: 'ZUSAMMENSETZUNG', value: 'Quellwasser' },
      { label: 'VERPACKUNG', value: 'Mehrwegflasche' }
    ],
    image: '/products/limo/citron/bottle.webp',
    icon: '/products/limo/citron/icon.svg',
    ingredients: '/products/limo/citron/etiq.webp',
    bottlePriceCzk: 16,
    cratePriceCzk: 320
  },
  {
    name: 'Orangenlimonade',
    subtitle: 'Erfrischende Orangenlimonade aus Quellwasser',
    category: 'limo',
    categoryLabel: 'Limonade',
    slug: 'limonada-pomeranc',
    description:
      'Die Orangenlimonade von STADIONER ist ein süßer, fruchtiger Durstlöscher aus Quellwasser des Böhmerwalds. Sanft kohlensäurehaltig mit natürlichem Aroma – ideal zur Erfrischung.',
    stats: [
      { label: 'VOLUMEN', value: '500 ml' },
      { label: 'GESCHMACK', value: 'Orange' },
      { label: 'ZUSAMMENSETZUNG', value: 'Quellwasser' },
      { label: 'VERPACKUNG', value: 'Mehrwegflasche' }
    ],
    image: '/products/limo/pomeranc/bottle.webp',
    icon: '/products/limo/pomeranc/icon.svg',
    ingredients: '/products/limo/pomeranc/etiq.webp',
    bottlePriceCzk: 16,
    cratePriceCzk: 320
  },
  {
    name: 'Cola Mix',
    subtitle: 'Klassische Cola mit einem Hauch Zitrone',
    category: 'limo',
    categoryLabel: 'Limonade',
    slug: 'cola-mix',
    description:
      'STADIONER Cola Mix verbindet den traditionellen Cola-Geschmack mit einer erfrischenden Zitronennote. Aus Quellwasser des Böhmerwalds und sanft kohlensäurehaltig – ideal trinkbar.',
    stats: [
      { label: 'VOLUMEN', value: '500 ml' },
      { label: 'GESCHMACK', value: 'Cola mit Zitrone' },
      { label: 'ZUSAMMENSETZUNG', value: 'Quellwasser' },
      { label: 'VERPACKUNG', value: 'Mehrwegflasche' }
    ],
    image: '/products/limo/colamix/bottle.webp',
    icon: '/products/limo/colamix/icon.svg',
    ingredients: '/products/limo/colamix/etiq.webp',
    bottlePriceCzk: 17,
    cratePriceCzk: 340
  }
]

export const watersDe: Product[] = [
  {
    name: 'Quellwasser (Kohlensäurehaltig)',
    subtitle: 'Reines Wasser aus Böhmerwaldquellen',
    category: 'voda',
    categoryLabel: 'Wasser',
    slug: 'pramenita-voda-perliva',
    description:
      'Das Quellwasser von STADIONER stammt aus sauberen Quellen des Böhmerwalds. Natürlich rein, ohne Zusatzstoffe oder Mineralien. Ideal für den täglichen Genuss, Sport oder als Basis für Getränke. In Mehrwegflaschen für mehr Nachhaltigkeit.',
    stats: [
      { label: 'VOLUMEN', value: '500 ml' },
      { label: 'TYP', value: 'Quell' },
      { label: 'ZUSAMMENSETZUNG', value: 'Natürlich' },
      { label: 'VERPACKUNG', value: 'Mehrwegflasche' }
    ],
    image: '/products/voda/perliva/bottle.webp',
    icon: '/products/voda/perliva/icon.svg',
    ingredients: '/products/voda/perliva/etiq.webp',
    bottlePriceCzk: 13,
    cratePriceCzk: 260
  },
  {
    name: 'Quellwasser (Still)',
    subtitle: 'Reines Wasser aus Böhmerwaldquellen',
    category: 'voda',
    categoryLabel: 'Wasser',
    slug: 'pramenita-voda-neperliva',
    description:
      'STADIONER Quellwasser stammt aus reinen Böhmerwaldquellen. Natürlich rein, mit sanftem Geschmack – ideal für tägliche Hydration, Sport und Kochen. In Mehrwegflaschen für die Umwelt.',
    stats: [
      { label: 'VOLUMEN', value: '500 ml' },
      { label: 'TYP', value: 'Quell' },
      { label: 'ZUSAMMENSETZUNG', value: 'Natürlich' },
      { label: 'VERPACKUNG', value: 'Mehrwegflasche' }
    ],
    image: '/products/voda/neperliva/bottle.webp',
    icon: '/products/voda/neperliva/icon.svg',
    ingredients: '/products/voda/neperliva/etiq.webp',
    bottlePriceCzk: 13,
    cratePriceCzk: 260
  }
]

// Product maps by language
const isPublished = (product: Product) => product.published !== false

export const getPublishedProducts = (products: Product[]) =>
  products.filter(isPublished)

export const getProductMap = (lang: Language) => {
  if (lang === 'en') {
    return {
      pivo: getPublishedProducts(beersEn),
      limo: getPublishedProducts(limosEn),
      voda: getPublishedProducts(watersEn)
    }
  }
  if (lang === 'de') {
    return {
      pivo: getPublishedProducts(beersDe),
      limo: getPublishedProducts(limosDe),
      voda: getPublishedProducts(watersDe)
    }
  }
  return {
    pivo: getPublishedProducts(beersCs),
    limo: getPublishedProducts(limosCs),
    voda: getPublishedProducts(watersCs)
  }
}
