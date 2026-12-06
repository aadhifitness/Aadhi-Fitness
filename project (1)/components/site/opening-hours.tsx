'use client'

import { useEffect, useState } from 'react'
import { Clock3 } from 'lucide-react'
import { business } from '@/lib/business'

interface ClubTimeState {
  today: string
  isOpen: boolean
  todayTime: string
}

function parseTimeToMinutes(label: string): number {
  const match = label.trim().match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i)
  if (!match) return 0
  let hours = Number(match[1])
  const minutes = Number(match[2])
  const period = match[3].toUpperCase()
  if (period === 'PM' && hours !== 12) hours += 12
  if (period === 'AM' && hours === 12) hours = 0
  return hours * 60 + minutes
}

function getMaduraiTimeState(): ClubTimeState {
  const now = new Date()
  const weekday = new Intl.DateTimeFormat('en-US', {
    weekday: 'long',
    timeZone: 'Asia/Kolkata',
  }).format(now)

  const parts = new Intl.DateTimeFormat('en-US', {
    hour: 'numeric',
    minute: 'numeric',
    hour12: false,
    timeZone: 'Asia/Kolkata',
  }).formatToParts(now)

  const hourPart = Number(parts.find((p) => p.type === 'hour')?.value ?? '0')
  const minutePart = Number(parts.find((p) => p.type === 'minute')?.value ?? '0')
  const currentMinutes = (hourPart === 24 ? 0 : hourPart) * 60 + minutePart

  const entry = business.openingHours.find((item) => item.day === weekday)
  if (!entry) {
    return { today: weekday, isOpen: false, todayTime: '' }
  }

  const [startStr, endStr] = entry.time.split('–').map((s) => s.trim())
  const startMin = parseTimeToMinutes(startStr)
  const endMin = parseTimeToMinutes(endStr)
  const isOpen = currentMinutes >= startMin && currentMinutes < endMin

  return {
    today: weekday,
    isOpen,
    todayTime: entry.time,
  }
}

export function ClubStatusBadge({ dark = false }: { dark?: boolean }) {
  const [state, setState] = useState<ClubTimeState | null>(null)

  useEffect(() => {
    setState(getMaduraiTimeState())
  }, [])

  if (!state) {
    return (
      <span
        className={`inline-flex items-center gap-2 text-[11px] font-medium ${
          dark ? 'text-white/70' : 'text-[#5A606D]'
        }`}
      >
        <span className="size-1.5 rounded-full bg-[#C5A467]" aria-hidden="true" />
        Mon–Sat 5:30 AM – 9:00 PM
      </span>
    )
  }

  return (
    <span
      className={`inline-flex items-center gap-2 text-[11px] font-medium ${
        dark ? 'text-white/85' : 'text-[#111318]'
      }`}
    >
      <span className="relative flex size-2" aria-hidden="true">
        {state.isOpen && (
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
        )}
        <span
          className={`relative inline-flex size-2 rounded-full ${
            state.isOpen ? 'bg-emerald-500' : 'bg-[#C8232C]'
          }`}
        />
      </span>
      <span>
        {state.isOpen ? 'Open Now' : 'Closed'} · {state.today} ({state.todayTime})
      </span>
    </span>
  )
}

export default function OpeningHours({
  compact = false,
  variant = 'light',
}: {
  compact?: boolean
  variant?: 'light' | 'dark'
}) {
  const [today, setToday] = useState<string | null>(null)

  useEffect(() => {
    setToday(
      new Intl.DateTimeFormat('en-US', {
        weekday: 'long',
        timeZone: 'Asia/Kolkata',
      }).format(new Date())
    )
  }, [])

  if (compact) {
    return (
      <div className="flex flex-col gap-1.5" aria-label="Weekly opening hours">
        {business.openingHours.map(({ day, time }) => {
          const isToday = today === day
          return (
            <div
              key={day}
              aria-current={isToday ? 'date' : undefined}
              className={`flex items-center justify-between gap-4 text-[11px] leading-relaxed ${
                variant === 'dark'
                  ? isToday
                    ? 'font-semibold text-white'
                    : 'text-white/65'
                  : isToday
                    ? 'font-semibold text-[#111318]'
                    : 'text-[#5A606D]'
              }`}
            >
              <span className="flex items-center gap-1.5">
                {isToday && (
                  <span
                    className="size-1.5 rounded-full bg-[#C8232C]"
                    aria-hidden="true"
                  />
                )}
                {day}
              </span>
              <span className="font-mono text-[10.5px]">{time}</span>
            </div>
          )
        })}
      </div>
    )
  }

  return (
    <div
      className="overflow-hidden rounded-xl border border-[#E5E2DB] bg-white"
      aria-label="Weekly opening hours"
    >
      {business.openingHours.map(({ day, time }) => {
        const isToday = today === day
        return (
          <div
            key={day}
            aria-current={isToday ? 'date' : undefined}
            className={`flex items-center justify-between gap-4 border-b border-[#E5E2DB] px-4 py-3 text-[13px] last:border-b-0 ${
              isToday ? 'bg-[#FAF9F6] font-semibold text-[#111318]' : 'text-[#5A606D]'
            }`}
          >
            <span className="flex items-center gap-2.5 text-[#111318]">
              <Clock3
                className={`size-4 ${isToday ? 'text-[#C8232C]' : 'text-[#8B919E]'}`}
                aria-hidden="true"
              />
              <span>{day}</span>
              {isToday && (
                <span className="rounded-full bg-[#C8232C]/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#C8232C]">
                  Today
                </span>
              )}
            </span>
            <span className="font-mono text-xs">{time}</span>
          </div>
        )
      })}
    </div>
  )
}
