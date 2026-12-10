import Link from 'next/link'
import { ESHOP_HOME_URL } from '@/lib/products/utils'

interface CatalogOverviewNoticeProps {
  text: string
  eshopLabel: string
}

export const CatalogOverviewNotice = ({
  text,
  eshopLabel
}: CatalogOverviewNoticeProps) => {
  return (
    <p className='bg-brand-primary text-brand-action mx-auto mt-3 max-w-fit px-3 py-1.5 text-center text-xs leading-snug font-semibold sm:mt-4 sm:px-4 sm:text-sm lg:whitespace-nowrap'>
      {text}{' '}
      <Link
        href={ESHOP_HOME_URL}
        target='_blank'
        rel='noopener noreferrer'
        className='underline decoration-brand-action/50 underline-offset-2 transition hover:decoration-brand-action'
      >
        {eshopLabel}
      </Link>
      .
    </p>
  )
}
