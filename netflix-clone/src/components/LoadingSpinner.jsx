import React from 'react'

export default function LoadingSpinner({ fullPage = true }) {
  if (fullPage) {
    return (
      <div className="fixed inset-0 bg-[#141414] flex items-center justify-center z-50">
        <div className="flex flex-col items-center gap-4">
          <svg viewBox="0 0 111 30" className="h-8 fill-[#E50914] animate-pulse" xmlns="http://www.w3.org/2000/svg">
            <path d="M105.062 14.28L111 30c-1.75-.25-3.499-.563-5.28-.845l-3.345-8.686-3.437 7.969c-1.687-.282-3.344-.376-5.031-.595l6.031-13.75L94.468 0h5.063l3.062 7.874L105.875 0h5.124l-5.937 14.28zM90.47 0h-4.594v27.25c1.5.094 3.062.156 4.594.343V0zm-8.563 26.937c-4.187-.281-8.375-.53-12.656-.625V0h4.595v22.062c2.75.094 5.5.281 8.061.438v4.437zM64.25 10.657v4.25h-6.406V26H53.22V0H65.5v4.406h-7.656v6.25h6.406zm-18.906-6.25h-4.844V26.562c-1.5 0-3 0-4.469.062V4.406h-4.844V0H45.344v4.407zm-26.563 16.75c-1.5 0-3.031 0-4.5.125V10.188L9.937 26.5C6.688 26.625 3.5 26.844 0 27.25V0h4.281v16.438L9.438 0H14.5v21.156h.281z"/>
          </svg>
          <div className="w-10 h-10 border-4 border-[#E50914]/30 border-t-[#E50914] rounded-full animate-spin" />
        </div>
      </div>
    )
  }

  return (
    <div className="flex justify-center items-center py-12">
      <div className="w-8 h-8 border-4 border-[#E50914]/30 border-t-[#E50914] rounded-full animate-spin" />
    </div>
  )
}
