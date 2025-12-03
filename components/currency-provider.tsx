"use client"

import * as React from "react"

type Currency = "USD" | "EGP"

interface CurrencyProviderState {
  currency: Currency
  setCurrency: (currency: Currency) => void
}

const initialState: CurrencyProviderState = {
  currency: "USD",
  setCurrency: () => null,
}

const CurrencyProviderContext = React.createContext<CurrencyProviderState>(initialState)

export function CurrencyProvider({
  children,
  defaultCurrency = "USD",
  storageKey = "currency",
  ...props
}: {
  children: React.ReactNode
  defaultCurrency?: Currency
  storageKey?: string
}) {
  const [currency, setCurrency] = React.useState<Currency>(
    () => (typeof window !== "undefined" ? (localStorage.getItem(storageKey) as Currency) : defaultCurrency) || defaultCurrency
  )

  React.useEffect(() => {
    const root = window.document.documentElement

    root.classList.remove("USD", "EGP")
    root.classList.add(currency)
  }, [currency])

  const value = {
    currency,
    setCurrency: (currency: Currency) => {
      localStorage.setItem(storageKey, currency)
      setCurrency(currency)
    },
  }

  return (
    <CurrencyProviderContext.Provider {...props} value={value}>
      {children}
    </CurrencyProviderContext.Provider>
  )
}

export const useCurrency = () => {
  const context = React.useContext(CurrencyProviderContext)

  if (context === undefined) {
    throw new Error("useCurrency must be used within a CurrencyProvider")
  }

  return context
}
