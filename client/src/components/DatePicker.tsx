"use client"

import { format } from "date-fns"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import {Popover, PopoverContent, PopoverTrigger} from "@/components/ui/popover"
import { formatDate } from "@/libs/shared"



interface Props {
  dateLabel: Date
  onChange: (date: Date) => void
}

export function DatePicker({dateLabel, onChange}: Props) {
  const todayDate = new Date()

  return (
    <Popover>
      <PopoverTrigger
        render={
          <Button
            data-empty={!dateLabel}
            variant="ghost"
            className="justify-start text-left font-normal cursor-pointer bg-transparent text-slate-100 transition-colors hover:bg-transparent! hover:text-amber-300 active:text-amber-500! aria-expanded:bg-transparent aria-expanded:text-amber-500"
          />
        }
      >
        <span className="text-2xl bebas-neue-regular pt-0.5">{format(dateLabel, "dd/MM/yyyy") === formatDate(todayDate) ? "Hoy" : format(dateLabel, "dd/MM/yyyy")}</span>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0 bg-neutral-100">
        <Calendar mode="single" required selected={dateLabel} onSelect={onChange} />
      </PopoverContent>
    </Popover>
  )
}