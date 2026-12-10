import { create } from 'zustand'

interface AnnouncerState {
  message: string
  announce: (message: string) => void
}

/** Feeds the global polite aria-live region rendered by the layout. */
export const useAnnouncer = create<AnnouncerState>()((set) => ({
  message: '',
  announce: (message) => {
    // Clearing first makes screen readers re-read identical consecutive messages.
    set({ message: '' })
    queueMicrotask(() => set({ message }))
  },
}))
