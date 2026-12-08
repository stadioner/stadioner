'use client'

import Image from 'next/image'
import { useCallback, useLayoutEffect, useRef, useState } from 'react'
import { Border } from '@/components/border'
import { Container } from '@/components/container'
import { RippedPaperSVG } from '@/components/ripped-paper-svg'
import {
  isSupportedLanguage,
  type SupportedLanguage
} from '@/lib/i18n/site-languages'
import { cn } from '@/lib/utils'
import { useLanguage } from '@/store/use-language'

type OpeningHourRow = {
  key: string
  label: string
  value: string
  closed: boolean
}

type HolidayHourRow = {
  key: string
  label: string
  value: string
  closed: boolean
  dateFrom: string
  dateTo: string
}

type HolidayHoursSection = {
  key: string
  title: string
  rows: HolidayHourRow[]
}

type PickupPointContent = {
  sectionTitle: string
  address: string
  imageAlt: string
  intro: string
  depositInfo: string
  paymentInfo: string
  openingHoursTitle: string
  openingHours: OpeningHourRow[]
  closedLabel: string
  holidayHoursTitle: string
  holidayHours: HolidayHoursSection[]
}

/** Inclusive last day holiday hours stay on the page (Europe/Prague). */
const HOLIDAY_HOURS_UNTIL = '2027-01-09'

function pragueDateKey(date: Date): string {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Europe/Prague',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  }).format(date)
}

const holidayOpenHours = '9:00 - 11:30 | 12:30 - 17:00'

const contentByLanguage: Record<SupportedLanguage, PickupPointContent> = {
  cs: {
    sectionTitle: 'Podniková prodejna',
    address: 'Kout na Šumavě 2, 345 02 Kout na Šumavě',
    imageAlt:
      'Skladový sklep s klenutým stropem a bednami nápojů STADIONER na paletách',
    intro:
      'Podniková prodejna pivovaru STADIONER se nachází přímo v areálu pivovaru v Koutě na Šumavě. Zde si můžete zakoupit všechny naše produkty přímo od výrobce, včetně čerstvých piv, limonád a vod ze šumavských pramenů. Nabízíme také možnost vrácení prázdných lahví. Možnost zakoupit lahvové i sudové pivo.',
    depositInfo:
      'Zálohy: lahev 5 Kč, bedna 100 Kč, sud (30L, 50L) 1500 Kč, sud (10L, 20.5L) 2000 Kč',
    paymentInfo: 'Platba možná na místě v hotovosti i kartou.',
    openingHoursTitle: 'Otevírací doba',
    openingHours: [
      { key: 'mon', label: 'Pondělí', value: 'ZAVŘENO', closed: true },
      {
        key: 'tue-thu',
        label: 'Úterý - Čtvrtek',
        value: '14:00 - 17:00',
        closed: false
      },
      {
        key: 'fri',
        label: 'Pátek',
        value: '9:00 - 11:30 | 12:30 - 17:00',
        closed: false
      },
      { key: 'sat', label: 'Sobota', value: '9:00 - 12:00', closed: false },
      { key: 'sun', label: 'Neděle', value: 'ZAVŘENO', closed: true }
    ],
    closedLabel: 'ZAVŘENO',
    holidayHoursTitle: 'Přes svátky',
    holidayHours: [
      {
        key: 'dec-2026',
        title: 'Prosinec 2026',
        rows: [
          {
            key: 'dec-21-23',
            label: '21.–23. 12.',
            value: holidayOpenHours,
            closed: false,
            dateFrom: '2026-12-21',
            dateTo: '2026-12-23'
          },
          {
            key: 'dec-24',
            label: '24. 12.',
            value: 'ZAVŘENO',
            closed: true,
            dateFrom: '2026-12-24',
            dateTo: '2026-12-24'
          },
          {
            key: 'dec-25-29',
            label: '25.–29. 12.',
            value: 'ZAVŘENO',
            closed: true,
            dateFrom: '2026-12-25',
            dateTo: '2026-12-29'
          },
          {
            key: 'dec-30',
            label: '30. 12.',
            value: holidayOpenHours,
            closed: false,
            dateFrom: '2026-12-30',
            dateTo: '2026-12-30'
          },
          {
            key: 'dec-31',
            label: '31. 12.',
            value: 'ZAVŘENO',
            closed: true,
            dateFrom: '2026-12-31',
            dateTo: '2026-12-31'
          }
        ]
      },
      {
        key: 'jan-2027',
        title: 'Leden 2027',
        rows: [
          {
            key: 'jan-1-3',
            label: '1.–3. 1.',
            value: 'ZAVŘENO',
            closed: true,
            dateFrom: '2027-01-01',
            dateTo: '2027-01-03'
          },
          {
            key: 'jan-4-7',
            label: '4.–7. 1.',
            value: 'INVENTURA',
            closed: true,
            dateFrom: '2027-01-04',
            dateTo: '2027-01-07'
          },
          {
            key: 'jan-8',
            label: '8. 1.',
            value: holidayOpenHours,
            closed: false,
            dateFrom: '2027-01-08',
            dateTo: '2027-01-08'
          },
          {
            key: 'jan-9',
            label: '9. 1.',
            value: holidayOpenHours,
            closed: false,
            dateFrom: '2027-01-09',
            dateTo: '2027-01-09'
          }
        ]
      }
    ]
  },
  en: {
    sectionTitle: 'Company Store',
    address: 'Kout na Šumavě 2, 345 02 Kout na Šumavě',
    imageAlt:
      'Storage cellar with vaulted ceiling and stacks of STADIONER beverage crates on pallets',
    intro:
      'The STADIONER company store is located directly in the brewery premises in Kout na Šumavě. Here you can purchase all our products directly from the producer, including fresh beers, lemonades, and water from Šumava springs. We also offer bottle returns. You can purchase both bottled and keg beer.',
    depositInfo:
      'Deposits: bottle 5 CZK, crate 100 CZK, keg (30L, 50L) 1500 CZK, keg (10L, 20.5L) 2000 CZK',
    paymentInfo: 'Payment on site is possible both in cash and by card.',
    openingHoursTitle: 'Opening hours',
    openingHours: [
      { key: 'mon', label: 'Monday', value: 'CLOSED', closed: true },
      {
        key: 'tue-thu',
        label: 'Tuesday - Thursday',
        value: '14:00 - 17:00',
        closed: false
      },
      {
        key: 'fri',
        label: 'Friday',
        value: '9:00 - 11:30 | 12:30 - 17:00',
        closed: false
      },
      { key: 'sat', label: 'Saturday', value: '9:00 - 12:00', closed: false },
      { key: 'sun', label: 'Sunday', value: 'CLOSED', closed: true }
    ],
    closedLabel: 'CLOSED',
    holidayHoursTitle: 'Holiday hours',
    holidayHours: [
      {
        key: 'dec-2026',
        title: 'December 2026',
        rows: [
          {
            key: 'dec-21-23',
            label: '21–23 Dec',
            value: holidayOpenHours,
            closed: false,
            dateFrom: '2026-12-21',
            dateTo: '2026-12-23'
          },
          {
            key: 'dec-24',
            label: '24 Dec',
            value: 'CLOSED',
            closed: true,
            dateFrom: '2026-12-24',
            dateTo: '2026-12-24'
          },
          {
            key: 'dec-25-29',
            label: '25–29 Dec',
            value: 'CLOSED',
            closed: true,
            dateFrom: '2026-12-25',
            dateTo: '2026-12-29'
          },
          {
            key: 'dec-30',
            label: '30 Dec',
            value: holidayOpenHours,
            closed: false,
            dateFrom: '2026-12-30',
            dateTo: '2026-12-30'
          },
          {
            key: 'dec-31',
            label: '31 Dec',
            value: 'CLOSED',
            closed: true,
            dateFrom: '2026-12-31',
            dateTo: '2026-12-31'
          }
        ]
      },
      {
        key: 'jan-2027',
        title: 'January 2027',
        rows: [
          {
            key: 'jan-1-3',
            label: '1–3 Jan',
            value: 'CLOSED',
            closed: true,
            dateFrom: '2027-01-01',
            dateTo: '2027-01-03'
          },
          {
            key: 'jan-4-7',
            label: '4–7 Jan',
            value: 'INVENTORY',
            closed: true,
            dateFrom: '2027-01-04',
            dateTo: '2027-01-07'
          },
          {
            key: 'jan-8',
            label: '8 Jan',
            value: holidayOpenHours,
            closed: false,
            dateFrom: '2027-01-08',
            dateTo: '2027-01-08'
          },
          {
            key: 'jan-9',
            label: '9 Jan',
            value: holidayOpenHours,
            closed: false,
            dateFrom: '2027-01-09',
            dateTo: '2027-01-09'
          }
        ]
      }
    ]
  },
  de: {
    sectionTitle: 'Betriebsverkauf',
    address: 'Kout na Šumavě 2, 345 02 Kout na Šumavě',
    imageAlt:
      'Lagerkeller mit Gewölbedecke und Stapeln von STADIONER-Getränkekisten auf Paletten',
    intro:
      'Der Betriebsverkauf der Brauerei STADIONER befindet sich direkt auf dem Brauereigelände in Kout na Šumavě. Hier können Sie alle unsere Produkte direkt vom Hersteller kaufen, einschließlich frischer Biere, Limonaden und Wasser aus den Böhmerwaldquellen. Wir bieten auch die Rückgabe leerer Flaschen an. Sie können sowohl Flaschenbier als auch Bier im Fass kaufen.',
    depositInfo:
      'Pfand: Flasche 5 CZK, Kiste 100 CZK, Fass (30L, 50L) 1500 CZK, Fass (10L, 20.5L) 2000 CZK',
    paymentInfo: 'Zahlung vor Ort ist bar oder mit Karte möglich.',
    openingHoursTitle: 'Öffnungszeiten',
    openingHours: [
      { key: 'mon', label: 'Montag', value: 'GESCHLOSSEN', closed: true },
      {
        key: 'tue-thu',
        label: 'Dienstag - Donnerstag',
        value: '14:00 - 17:00',
        closed: false
      },
      {
        key: 'fri',
        label: 'Freitag',
        value: '9:00 - 11:30 | 12:30 - 17:00',
        closed: false
      },
      { key: 'sat', label: 'Samstag', value: '9:00 - 12:00', closed: false },
      { key: 'sun', label: 'Sonntag', value: 'GESCHLOSSEN', closed: true }
    ],
    closedLabel: 'GESCHLOSSEN',
    holidayHoursTitle: 'Feiertagszeiten',
    holidayHours: [
      {
        key: 'dec-2026',
        title: 'Dezember 2026',
        rows: [
          {
            key: 'dec-21-23',
            label: '21.–23. 12.',
            value: holidayOpenHours,
            closed: false,
            dateFrom: '2026-12-21',
            dateTo: '2026-12-23'
          },
          {
            key: 'dec-24',
            label: '24. 12.',
            value: 'GESCHLOSSEN',
            closed: true,
            dateFrom: '2026-12-24',
            dateTo: '2026-12-24'
          },
          {
            key: 'dec-25-29',
            label: '25.–29. 12.',
            value: 'GESCHLOSSEN',
            closed: true,
            dateFrom: '2026-12-25',
            dateTo: '2026-12-29'
          },
          {
            key: 'dec-30',
            label: '30. 12.',
            value: holidayOpenHours,
            closed: false,
            dateFrom: '2026-12-30',
            dateTo: '2026-12-30'
          },
          {
            key: 'dec-31',
            label: '31. 12.',
            value: 'GESCHLOSSEN',
            closed: true,
            dateFrom: '2026-12-31',
            dateTo: '2026-12-31'
          }
        ]
      },
      {
        key: 'jan-2027',
        title: 'Januar 2027',
        rows: [
          {
            key: 'jan-1-3',
            label: '1.–3. 1.',
            value: 'GESCHLOSSEN',
            closed: true,
            dateFrom: '2027-01-01',
            dateTo: '2027-01-03'
          },
          {
            key: 'jan-4-7',
            label: '4.–7. 1.',
            value: 'INVENTUR',
            closed: true,
            dateFrom: '2027-01-04',
            dateTo: '2027-01-07'
          },
          {
            key: 'jan-8',
            label: '8. 1.',
            value: holidayOpenHours,
            closed: false,
            dateFrom: '2027-01-08',
            dateTo: '2027-01-08'
          },
          {
            key: 'jan-9',
            label: '9. 1.',
            value: holidayOpenHours,
            closed: false,
            dateFrom: '2027-01-09',
            dateTo: '2027-01-09'
          }
        ]
      }
    ]
  }
}

const dayToRowKey: Partial<Record<number, OpeningHourRow['key']>> = {
  0: 'sun',
  1: 'mon',
  2: 'tue-thu',
  3: 'tue-thu',
  4: 'tue-thu',
  5: 'fri',
  6: 'sat'
}

export const PickupPointSection = ({
  headingAs = 'h2',
  showTopRippedPaper = true,
  showBottomRippedPaper = true,
  pageLayout = false
}: {
  headingAs?: 'h1' | 'h2'
  showTopRippedPaper?: boolean
  showBottomRippedPaper?: boolean
  pageLayout?: boolean
}) => {
  const language = useLanguage((state) => state.language)
  const currentLanguage = isSupportedLanguage(language) ? language : 'cs'
  const content = contentByLanguage[currentLanguage]
  const todayKey = pragueDateKey(new Date())
  const showHolidayHours = todayKey <= HOLIDAY_HOURS_UNTIL
  const holidayRowToday =
    showHolidayHours ?
      content.holidayHours
        .flatMap((section) => section.rows)
        .find(
          (row) => todayKey >= row.dateFrom && todayKey <= row.dateTo
        )
    : undefined
  const currentDayKey =
    holidayRowToday ? undefined : dayToRowKey[new Date().getDay()]

  const textColumnRef = useRef<HTMLDivElement>(null)
  const [textColumnHeightPx, setTextColumnHeightPx] = useState<number | null>(
    null
  )

  const syncTextColumnHeight = useCallback(() => {
    const el = textColumnRef.current
    if (!el) return
    setTextColumnHeightPx(Math.ceil(el.getBoundingClientRect().height))
  }, [])

  useLayoutEffect(() => {
    syncTextColumnHeight()
    const el = textColumnRef.current
    if (!el || typeof ResizeObserver === 'undefined') return
    const ro = new ResizeObserver(() => syncTextColumnHeight())
    ro.observe(el)
    return () => ro.disconnect()
  }, [syncTextColumnHeight, currentLanguage])

  const HeadingTag = headingAs
  const showRippedPaper = !pageLayout

  const openingHoursList = (
    <div className='space-y-1'>
      {showHolidayHours ?
        <div className='mb-3 space-y-3 border-b border-zinc-600 pb-3'>
          <p className='text-brand-primary px-3 text-sm font-semibold'>
            {content.holidayHoursTitle}
          </p>
          {content.holidayHours.map((section) => (
            <div
              key={section.key}
              className='space-y-1'
            >
              <p className='px-3 pt-1 text-xs font-medium tracking-wide text-zinc-400 uppercase'>
                {section.title}
              </p>
              {section.rows.map((row) => {
                const isToday = holidayRowToday?.key === row.key

                return (
                  <div
                    key={row.key}
                    className={cn(
                      'flex items-center justify-between px-3 py-2 text-zinc-100 transition-colors',
                      isToday && 'bg-brand-primary text-brand-action'
                    )}
                  >
                    <span className={cn(isToday && 'font-bold')}>
                      {row.label}
                    </span>
                    <span
                      className={cn(
                        'font-medium',
                        row.closed && !isToday && 'text-red-400',
                        isToday && 'font-bold'
                      )}
                    >
                      {row.value}
                    </span>
                  </div>
                )
              })}
            </div>
          ))}
        </div>
      : null}
      {content.openingHours.map((row) => {
        const isToday = row.key === currentDayKey

        return (
          <div
            key={row.key}
            className={cn(
              'flex items-center justify-between px-3 py-2 text-zinc-100 transition-colors',
              isToday && 'bg-brand-primary text-brand-action'
            )}
          >
            <span className={cn(isToday && 'font-bold')}>{row.label}</span>
            <span
              className={cn(
                'font-medium',
                row.value === content.closedLabel && !isToday && 'text-red-400',
                isToday && 'font-bold'
              )}
            >
              {row.value}
            </span>
          </div>
        )
      })}
    </div>
  )

  return (
    <section
      className={
        pageLayout || showTopRippedPaper || showBottomRippedPaper ?
          'bg-brand-primary'
        : 'bg-brand-action'
      }
    >
      {showRippedPaper && showTopRippedPaper ?
        <RippedPaperSVG flip />
      : null}
      <div className={pageLayout ? 'pb-16' : 'bg-brand-action py-12'}>
        <Container className='grid gap-10 md:grid-cols-2 md:items-start'>
          <div className='flex flex-col justify-between'>
            <div ref={textColumnRef}>
              <div>
                <HeadingTag
                  className={cn(
                    'flex-nowrap text-3xl font-bold text-nowrap md:text-4xl lg:text-6xl',
                    pageLayout ? 'text-brand-action' : 'text-brand-primary'
                  )}
                >
                  {content.sectionTitle}
                </HeadingTag>
                <p
                  className={cn(
                    'mt-1',
                    pageLayout ? 'text-brand-action/90' : 'text-zinc-100'
                  )}
                >
                  {content.address}
                </p>
              </div>

              <Image
                src='/vydejni-misto-sklad.png'
                alt={content.imageAlt}
                width={768}
                height={1024}
                sizes='100vw'
                className='py-4 md:hidden'
              />

              <div
                className={cn(
                  'space-y-4 md:mt-6',
                  pageLayout ? 'text-brand-action' : 'text-zinc-100'
                )}
              >
                <p>{content.intro}</p>

                <div
                  className={pageLayout ? 'text-sm' : 'text-sm text-zinc-200'}
                >
                  <p>{content.depositInfo}</p>
                </div>

                <div
                  className={pageLayout ? 'text-sm' : 'text-sm text-zinc-200'}
                >
                  <p>{content.paymentInfo}</p>
                </div>

                {pageLayout ?
                  <Border backgroundLight>
                    <div className='bg-brand-action p-5 md:p-6'>
                      <h2 className='text-brand-primary mb-2 text-xl font-semibold md:text-2xl'>
                        {content.openingHoursTitle}
                      </h2>
                      {openingHoursList}
                    </div>
                  </Border>
                : <>
                    <div className='border-t border-zinc-600 pt-4'>
                      <h4 className='text-brand-primary mb-2 text-xl font-semibold'>
                        {content.openingHoursTitle}
                      </h4>
                      {openingHoursList}
                    </div>
                  </>
                }
              </div>
            </div>
          </div>

          <div
            className={cn(
              'relative hidden w-full overflow-hidden md:block',
              textColumnHeightPx == null && 'md:min-h-[20rem]'
            )}
            style={
              textColumnHeightPx != null ?
                { height: textColumnHeightPx }
              : undefined
            }
          >
            <Image
              src='/vydejni-misto-sklad.png'
              alt={content.imageAlt}
              fill
              sizes='(min-width: 768px) 50vw, 100vw'
              className='object-cover object-[center_62%]'
            />
          </div>
        </Container>
      </div>
      {showRippedPaper && showBottomRippedPaper ?
        <RippedPaperSVG />
      : null}
    </section>
  )
}
