import type { Category, Language } from '@/types/products'

export const categories: Record<Language, Category[]> = {
  cs: [
    { id: 'pivo', label: 'Piva' },
    { id: 'limo', label: 'Limonády' },
    { id: 'voda', label: 'Vody' }
  ],
  en: [
    { id: 'pivo', label: 'Beers' },
    { id: 'limo', label: 'Lemonades' },
    { id: 'voda', label: 'Water' }
  ],
  de: [
    { id: 'pivo', label: 'Biere' },
    { id: 'limo', label: 'Limonaden' },
    { id: 'voda', label: 'Wasser' }
  ]
}

export const uiLabels = {
  cs: {
    composition: 'Složení',
    compositionTitle: 'Složení a Alergeny',
    packaging: 'Balení',
    selectPackaging: 'Vyberte balení...',
    bottle: 'Lahev',
    crate: 'Bedna',
    barrel: 'Sud',
    barrel20: 'Sud 20 l',
    barrel30: 'Sud 30 l',
    barrel50: 'Sud 50 l',
    catalogOverview:
      'Zobrazené produkty nemusí být skladem. Aktuální nabídku najdete na',
    catalogOverviewEshop: 'e-shopu'
  },
  en: {
    composition: 'Ingredients',
    compositionTitle: 'Ingredients & Allergens',
    packaging: 'Packaging',
    selectPackaging: 'Select packaging...',
    bottle: 'Bottle',
    crate: 'Crate',
    barrel: 'Keg',
    barrel20: 'Keg 20 l',
    barrel30: 'Keg 30 l',
    barrel50: 'Keg 50 l',
    catalogOverview:
      'Displayed products may not be in stock. Check the current offer in our',
    catalogOverviewEshop: 'e-shop'
  },
  de: {
    composition: 'Zutaten',
    compositionTitle: 'Zutaten & Allergene',
    packaging: 'Verpackung',
    selectPackaging: 'Verpackung auswählen...',
    bottle: 'Flasche',
    crate: 'Kiste',
    barrel: 'Fass',
    barrel20: 'Fass 20 l',
    barrel30: 'Fass 30 l',
    barrel50: 'Fass 50 l',
    catalogOverview:
      'Angezeigte Produkte müssen nicht vorrätig sein. Das aktuelle Angebot finden Sie im',
    catalogOverviewEshop: 'E-Shop'
  }
} as const
