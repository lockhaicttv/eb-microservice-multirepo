'use client'

import Link from 'next/link'
import Icon from '@/components/Icon'
import { formatCurrency } from '@/utils/formatters'
import { getEventVisual } from '@/constants/event-visuals.constants'
import type { EventModel } from '@/types/api.types'

const EventCard = ({ event }: { event: EventModel }) => {
  const visual = getEventVisual(event.id)
  const lowStock = event.ticketsLeft < 50

  return (
    <Link href={`/events/${event.id}`} className='group block'>
      <article className='bg-surface-container-low border border-on-surface/8 rounded-xl overflow-hidden flex flex-col h-full hover:border-on-surface/20 transition-colors'>
        {/* Poster: deep stage black, one soft light in the category's hue. */}
        <div className='relative h-44 overflow-hidden bg-surface-container-lowest'>
          <div
            className='absolute inset-0'
            style={{
              background: `radial-gradient(90% 75% at 50% 0%, ${visual.tint}3d, transparent 70%)`
            }}
          ></div>
          <Icon
            name={visual.icon}
            className='absolute inset-0 m-auto w-fit h-fit text-[44px]'
            style={{ color: `${visual.tint}cc` }}
          />
          <span className='absolute top-3 left-4 text-label-sm text-on-surface/70'>{visual.category}</span>
          <span className='absolute bottom-3 left-4 text-label-sm font-mono tabular-nums text-on-surface/70'>
            {visual.date}
          </span>
        </div>
        <div className='p-4 flex flex-col gap-3 flex-1'>
          <div>
            <h3 className='text-headline-sm font-display text-on-surface line-clamp-2'>{event.title}</h3>
            <p className='text-body-sm text-on-surface-variant mt-1 flex items-center gap-2'>
              <Icon name='location_on' className='text-[16px] text-outline' />
              {visual.venue}
            </p>
          </div>
          {/* Ticket stub: perforated edge above the price. */}
          <div className='mt-auto relative -mx-4 px-4 pt-3'>
            <div className='absolute top-0 left-3 right-3 border-t border-dashed border-outline-variant/60'></div>
            <span className='absolute -left-1.5 -top-1.5 w-3 h-3 rounded-full bg-background'></span>
            <span className='absolute -right-1.5 -top-1.5 w-3 h-3 rounded-full bg-background'></span>
            <div className='flex items-end justify-between'>
              <div className='flex flex-col gap-0.5'>
                <span className='text-label-sm text-outline'>Tickets from</span>
                <span className='text-[20px] leading-6 font-medium font-mono tabular-nums text-on-surface'>
                  {formatCurrency(event.ticketPrice)}
                </span>
              </div>
              <span
                className={`text-label-sm font-mono tabular-nums ${lowStock ? 'text-error' : 'text-on-surface-variant'}`}
              >
                {event.ticketsLeft} left
              </span>
            </div>
          </div>
        </div>
      </article>
    </Link>
  )
}

export default EventCard
