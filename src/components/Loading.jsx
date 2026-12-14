import React from "react"

function Loading() {
  return (
    <div

      className="fixed inset-0 z-50 flex min-h-screen flex-col items-center justify-center gap-6 bg-[#191918] px-6 text-[#B49A70]"
    >
      <div
       
        className="h-10 w-10 animate-spin rounded-full border-2 border-[#B49A70]/20 border-t-[#B49A70] motion-reduce:animate-none sm:h-12 sm:w-12"
      />
      <p className="font-serif text-xs tracking-[0.3em] sm:text-sm">
        MILANDRO
      </p>
    </div>
  )
}

export default Loading
