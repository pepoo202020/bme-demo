"use client"

import * as React from "react"
import { DollarSign } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useCurrency } from "@/components/currency-provider"

export function CurrencyToggle() {
  const { setCurrency, currency } = useCurrency()

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="icon" className="bg-transparent border-transparent cursor-pointer w-auto px-2 gap-1">
          <DollarSign className="h-[1.2rem] w-[1.2rem]" />
          <span className="font-bold">{currency}</span>
          <span className="sr-only">Toggle currency</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem onClick={() => setCurrency("USD")}>
          USD
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => setCurrency("EGP")}>
          EGP
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
