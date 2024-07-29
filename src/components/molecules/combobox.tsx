"use client"

import { CaretSortIcon, CheckIcon } from "@radix-ui/react-icons"
import * as React from "react"

import { Button } from "@/components/ui/button"
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
} from "@/components/ui/command"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { cn } from "@/lib/utils"

export function Combobox({data, onChange, value}:any) {
  const [open, setOpen] = React.useState(false)
  const [v, setV] = React.useState("")

  React.useEffect(() => {
    onChange(v)
  }, [v])

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          className="w-[200px] justify-between"
        >
          {value
            ? data.find((d: any) => d.id === value)?.nome
            : "Selecione o questionario..."}
          <CaretSortIcon className="ml-2 h-4 w-4 shrink-0 opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-[200px] p-0">
        <Command>
          <CommandInput placeholder="Buscar Questionario..." className="h-9" />
          <CommandEmpty>Sem questionario.</CommandEmpty>
          <CommandGroup>
            {data.length > 0 && data.map((d:any) => (
              <CommandItem
                key={d.id}
                value={d.id}
                onSelect={(currentValue) => {
                  setV(currentValue === value ? "" : currentValue)
                  setOpen(false)
                }}
              >
                {d.nome}
                <CheckIcon
                  className={cn(
                    "ml-auto h-4 w-4",
                    value === d.id ? "opacity-100" : "opacity-0"
                  )}
                />
              </CommandItem>
            ))}
          </CommandGroup>
        </Command>
      </PopoverContent>
    </Popover>
  )
}
