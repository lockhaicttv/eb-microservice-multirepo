const Footer = () => {
  return (
    <footer className='border-t border-on-surface/8 bg-surface'>
      <div className='max-w-7xl mx-auto px-6 py-8 flex flex-col md:flex-row items-center justify-between gap-4'>
        <div className='flex items-center gap-2'>
          <span className='material-symbols-outlined text-[18px] text-primary'>graphic_eq</span>
          <span className='font-display text-label-lg font-semibold tracking-tight text-on-surface'>Pulse Events</span>
        </div>
        <p className='text-body-sm text-on-surface-variant'>Demo ticketing platform built on Kafka and gRPC.</p>
        <div className='text-body-sm text-outline font-mono tabular-nums'>© {new Date().getFullYear()} Pulse Events</div>
      </div>
    </footer>
  )
}

export default Footer
