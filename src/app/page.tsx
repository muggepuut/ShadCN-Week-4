import Link from "next/link"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { ArrowUpCircle, PlusCircle, ChevronDown, Landmark } from "lucide-react"

/** Mask like Figma balance card: `51568` → `.. 5 1568` */
function formatAccountMask(accountId: string) {
  const digits = String(accountId).replace(/\D/g, "")
  if (digits.length < 2) return `.. ${digits}`
  return `.. ${digits[0]} ${digits.slice(1)}`
}

/**
 * DESIGNER NOTE: Wise-style dashboard — layout and structure only.
 * All core sections use ShadCN components. Designers can restyle to match Wise UI (colours, typography, spacing).
 *
 * Sections:
 * — Total balance + action buttons (Send, Add money, Request)
 * — Currency balance cards (Figma layout: flag + code row, bank + masked id, large balance)
 * — Recent transactions list
 * — Footer (Provided by Wise Assets Europe)
 */

const CURRENCY_ACCOUNTS = [
  { code: "EUR", label: "EUR", accountId: "51568", balance: "1.00", flag: "🇪🇺" },
  { code: "AUD", label: "AUD", accountId: "30779", balance: "0.00", flag: "🇦🇺" },
  { code: "CAD", label: "CAD", accountId: "15376", balance: "0.00", flag: "🇨🇦" },
  { code: "GBP", label: "GBP", accountId: "13159", balance: "0.00", flag: "🇬🇧" },
]

const RECENT_TRANSACTIONS = [
  { id: "1", icon: ArrowUpCircle, name: "Hannah Johnson", subtitle: "Sent - 18 Apr", amount: "49 EUR", isCredit: false },
  { id: "2", icon: PlusCircle, name: "To EUR", subtitle: "Added - 18 Apr", amount: "+ 50 EUR", subAmount: "50.44 EUR", isCredit: true },
  { id: "3", icon: ArrowUpCircle, name: "Brandon Bolt", subtitle: "Sent - 2 Apr", amount: "110 EUR", isCredit: false },
]

export default function Home() {
  return (
    <div className="mx-auto flex w-full max-w-[976px] flex-1 flex-col gap-8 p-6">
      {/* Total balance + actions */}
      <section className="space-y-4">
        <h2 className="text-sm font-medium text-muted-foreground">Total balance</h2>
        <p className="text-3xl font-bold tracking-tight">1.00 EUR</p>
        <div className="flex flex-wrap gap-2">
          <Button size="sm">Send</Button>
          <Button size="sm">Add money</Button>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button size="sm" variant="outline" className="gap-1">
                Request
                <ChevronDown className="size-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start">
              <DropdownMenuItem>Request from bank account</DropdownMenuItem>
              <DropdownMenuItem>Request from card</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </section>

      {/* Currency account cards — layout aligned to Figma balance card (flag + code, bank + mask, balance) */}
      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {CURRENCY_ACCOUNTS.map((account) => (
          <Card
            key={account.code}
            className="gap-0 overflow-hidden rounded-2xl border-0 bg-secondary py-5 shadow-xs"
          >
            <div className="flex flex-col gap-4 px-5">
              <div className="flex items-center gap-2.5">
                <span
                  className="flex size-9 shrink-0 items-center justify-center rounded-full bg-card text-lg shadow-sm ring-1 ring-border/60"
                  aria-hidden
                >
                  {account.flag}
                </span>
                <span className="text-sm font-medium uppercase tracking-wide text-muted-foreground">
                  {account.label}
                </span>
              </div>
              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Landmark className="size-4 shrink-0 opacity-90" aria-hidden />
                  <span className="tabular-nums tracking-tight">
                    {formatAccountMask(account.accountId)}
                  </span>
                </div>
                <p className="text-3xl font-bold tracking-tight text-foreground tabular-nums">
                  {account.balance}
                </p>
              </div>
            </div>
          </Card>
        ))}
      </section>

      {/* Recent transactions */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold">Transactions</h2>
          <Link
            href="/"
            className="text-sm font-medium text-link underline-offset-4 hover:text-link-hover hover:underline"
          >
            See all
          </Link>
        </div>
        <ul className="divide-y divide-border rounded-lg bg-card shadow-xs">
          {RECENT_TRANSACTIONS.map((tx) => (
            <li key={tx.id} className="flex items-center gap-4 px-4 py-3">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-muted">
                <tx.icon className="size-5 text-muted-foreground" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="font-medium">{tx.name}</p>
                <p className="text-sm text-muted-foreground">{tx.subtitle}</p>
                {tx.subAmount && (
                  <p className="text-xs text-muted-foreground">{tx.subAmount}</p>
                )}
              </div>
              <p className={`shrink-0 text-right font-medium ${tx.isCredit ? "text-primary" : ""}`}>
                {tx.amount}
              </p>
            </li>
          ))}
        </ul>
      </section>

      {/* Footer */}
      <footer className="mt-auto pt-4">
        <p className="text-xs text-muted-foreground">
          Provided by Wise Assets Europe
        </p>
      </footer>
    </div>
  )
}
