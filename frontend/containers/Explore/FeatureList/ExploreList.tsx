'use client'

import { Suspense, useMemo, useState } from 'react'
import Link from 'next/link'
import Icon from '@/components/Icon'
import EventCard from '@/components/EventCard'
import { LoadingState, EmptyState, EventsError } from '@/components/StateViews'
import useGetEvents from '@/containers/Explore/hooks/useGetEvents'
import { getEventVisual, CATEGORIES } from '@/constants/event-visuals.constants'
import { formatCurrency } from '@/utils/formatters'
import useStateParams from '@/containers/Explore/hooks/useStateParams'

const ALL_EVENTS = 'All events'

const ExploreList = () => {
  const [activeCategory, setActiveCategory] = useState(ALL_EVENTS)
  const [search] = useStateParams('search')

  const { data, isLoading, isError, isRefetching } = useGetEvents(search || undefined)

  const filtered = useMemo(() => {
    if (!data) return []
    if (activeCategory === ALL_EVENTS) return data
    return data.filter((event) => getEventVisual(event.id).category === activeCategory)
  }, [data, activeCategory])

  const featured = useMemo(() => filtered[0], [filtered])
  const featuredVisual = featured ? getEventVisual(featured.id) : undefined
  const minPrice = data?.length ? Math.min(...data.map((e) => e.ticketPrice)) : undefined

  return (
    <div className='max-w-7xl mx-auto w-full px-4 sm:px-6 py-8 flex-1 flex flex-col lg:flex-row gap-8'>
      <aside className='w-full lg:w-64 flex-shrink-0'>
        <div className='flex items-center justify-between mb-2 px-3'>
          <h2 className='text-label-md text-on-surface-variant'>Categories</h2>
          {activeCategory !== ALL_EVENTS && (
            <button
              onClick={() => setActiveCategory(ALL_EVENTS)}
              className='text-label-sm text-outline hover:text-on-surface transition-colors'
            >
              Reset
            </button>
          )}
        </div>
        <nav className='space-y-1'>
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.label
            return (
              <button
                key={cat.label}
                onClick={() => setActiveCategory(cat.label)}
                className={`w-full h-9 flex items-center justify-between px-3 rounded-lg transition-colors ${
                  isActive
                    ? 'bg-surface-container-high text-primary'
                    : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container'
                }`}
              >
                <span className='flex items-center gap-2'>
                  <Icon name={cat.icon} className='text-[18px]' />
                  <span className='text-body-md font-medium'>{cat.label}</span>
                </span>
                {isActive && (
                  <span className='text-label-sm font-mono tabular-nums text-on-surface-variant'>
                    {filtered.length}
                  </span>
                )}
              </button>
            )
          })}
        </nav>
        {minPrice !== undefined && (
          <p className='mt-6 px-3 pt-4 border-t border-on-surface/8 text-label-sm font-mono tabular-nums text-outline'>
            {data!.length} events on sale · from {formatCurrency(minPrice)}
          </p>
        )}
      </aside>

      <main className='flex-1 flex flex-col gap-8 min-w-0'>
        {isLoading ? (
          <LoadingState />
        ) : isError ? (
          <EventsError />
        ) : (
          <>
            {featured && featuredVisual && (
              /* The featured event as a stage: deep black hall, one warm light. */
              <section className='relative rounded-2xl overflow-hidden border border-on-surface/8 bg-surface-container-lowest'>
                <div className='relative w-full h-[300px] md:h-[340px]'>
                  <div
                    className='absolute inset-0'
                    style={{
                      background:
                        'radial-gradient(55% 70% at 70% -10%, rgba(226,168,78,0.32), transparent 72%)'
                    }}
                  ></div>
                  <div
                    className='absolute inset-0'
                    style={{
                      background:
                        'linear-gradient(to top, rgba(15,14,12,0.9) 0%, rgba(15,14,12,0.4) 45%, transparent 70%)'
                    }}
                  ></div>
                  <div className='absolute inset-0 p-6 md:p-8 flex flex-col justify-end items-start'>
                    <p className='text-label-sm font-mono tabular-nums text-on-surface-variant mb-3'>
                      {featuredVisual.date} · {featuredVisual.venue}
                      {featuredVisual.badge ? ` · ${featuredVisual.badge}` : ''}
                    </p>
                    <h1 className='text-display-hero font-display text-on-surface max-w-2xl mb-3'>
                      {featured.title}
                    </h1>
                    <p className='text-body-md text-on-surface-variant mb-6'>
                      From{' '}
                      <span className='font-mono tabular-nums font-medium text-primary'>
                        {formatCurrency(featured.ticketPrice)}
                      </span>
                      {featured.ticketsLeft < 30 && (
                        <span className='text-error'> · {featured.ticketsLeft} tickets left</span>
                      )}
                    </p>
                    <Link
                      href={`/events/${featured.id}`}
                      className='h-11 px-5 rounded-[10px] bg-on-surface text-surface-container-lowest text-label-lg inline-flex items-center hover:bg-white active:scale-[0.98] transition-[background-color,transform]'
                    >
                      Book tickets
                    </Link>
                  </div>
                </div>
              </section>
            )}

            <section className='flex items-center justify-between gap-4 pb-3 border-b border-on-surface/8'>
              <div className='flex items-center gap-3'>
                <h2 className='text-headline-md font-display text-on-surface'>
                  {activeCategory === ALL_EVENTS ? 'All events' : activeCategory}
                </h2>
                <span className='text-label-sm font-mono tabular-nums text-outline'>{filtered.length} events</span>
                {isRefetching && <Icon name='sync' className='text-[16px] text-outline animate-spin' />}
              </div>
            </section>

            {filtered.length === 0 ? (
              <EmptyState />
            ) : (
              <section className='grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6'>
                {filtered.map((event) => (
                  <EventCard key={event.id} event={event} />
                ))}
              </section>
            )}
          </>
        )}
      </main>
    </div>
  )
}

export default function ExplorePageWrapper() {
  return (
    <Suspense fallback={<LoadingState />}>
      <ExploreList />
    </Suspense>
  )
}
