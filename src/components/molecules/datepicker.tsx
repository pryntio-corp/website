"use client"

import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import { Calendar as CalendarIcon } from "lucide-react";
import * as React from "react";

import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/lib/utils";


interface IDatePicker {
  formatDate?: string
  placeholder?: string
  selected: Date | string | number | undefined
  onSelectChange: (value: any) => void
}

export function DatePicker({
  placeholder = 'Selecione uma data',
  formatDate = 'dd/MM/yyyy',
  selected,
  onSelectChange
}: IDatePicker) {
  const [date, setDate] = React.useState<Date>()

  React.useEffect(() => {
    if (selected) setDate(new Date(selected))
  }, [selected])

  React.useEffect(() => {
    if (date) onSelectChange(date?.toISOString())
  }, [date])

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          variant={"outline"}
          className={cn(
            "w-[280px] justify-start text-left font-normal",
            !date && "text-muted-foreground"
          )}
        >
          <CalendarIcon className="mr-2 h-4 w-4" />
          {date ? format(date, formatDate) : <span>{placeholder}</span>}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0">
        <Calendar
          mode='single'
          selected={date}
          onSelect={setDate}
          locale={ptBR}
          initialFocus
        />
      </PopoverContent>
    </Popover>
  )
}