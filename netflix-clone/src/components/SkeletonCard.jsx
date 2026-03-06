import React from 'react'

export default function SkeletonCard() {
  return (
    <div className="flex-shrink-0 w-[140px] sm:w-[160px] md:w-[180px] lg:w-[200px]">
      <div
        className="w-full aspect-[2/3] rounded-md skeleton"
        style={{
          background: 'linear-gradient(90deg, #1a1a1a 25%, #2a2a2a 50%, #1a1a1a 75%)',
          backgroundSize: '200% 100%',
          animation: 'shimmer 1.5s infinite',
        }}
      />
    </div>
  )
}

export function SkeletonRow() {
  return (
    <div className="px-4 md:px-8 lg:px-12 mb-10">
      <div className="h-5 w-40 mb-4 rounded skeleton" style={{
        background: 'linear-gradient(90deg, #1a1a1a 25%, #2a2a2a 50%, #1a1a1a 75%)',
        backgroundSize: '200% 100%',
        animation: 'shimmer 1.5s infinite',
      }} />
      <div className="flex gap-2 md:gap-3 overflow-hidden">
        {Array.from({ length: 7 }).map((_, i) => (
          <SkeletonCard key={i} />
        ))}
      </div>
    </div>
  )
}
