import { createFileRoute, useLoaderData, useRouter } from '@tanstack/react-router'
import { AppSidebar } from "@/components/app-sidebar"
import {
  SidebarInset,
  SidebarProvider,
} from "@/components/ui/sidebar"
import { DashboardNavbar } from "@/components/dashboard-navbar"
import * as React from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { getInvoices, deleteInvoice } from '@/data/invoices'
import { getClients } from '@/data/clients'
import { InvoiceForm } from '@/components/invoice-form'

export const Route = createFileRoute('/dashboard/invoices')({
  loader: async () => {
    const [invoices, clients] = await Promise.all([getInvoices(), getClients()])
    return { invoices, clients }
  },
  component: InvoicesPage,
})

function formatCurrency(amount: number) {
  try {
    return new Intl.NumberFormat(undefined, { style: 'currency', currency: 'EUR' }).format(amount)
  } catch {
    return amount.toFixed(2)
  }
}

function formatDate(value: string | Date) {
  const d = typeof value === 'string' ? new Date(value) : value
  if (Number.isNaN(d.getTime())) return ''
  return d.toLocaleDateString()
}

function InvoicesPage() {
  const router = useRouter()
  const { invoices, clients } = useLoaderData({ from: '/dashboard/invoices' }) as {
    invoices: Array<any>
    clients: Array<{ id: string; name: string }>
  }

  const [search, setSearch] = React.useState('')
  const [isAdding, setIsAdding] = React.useState(false)
  const [editing, setEditing] = React.useState<any | null>(null)

  const filtered = React.useMemo(() => {
    const q = search.trim().toLowerCase()
    if (!q) return invoices
    return invoices.filter((inv: any) => {
      const clientName = inv.client?.name?.toLowerCase?.() || ''
      const status = inv.status?.toLowerCase?.() || ''
      const amount = String(inv.amount)
      return clientName.includes(q) || status.includes(q) || amount.includes(q)
    })
  }, [search, invoices])

  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <DashboardNavbar title="Invoices" />
        <div className="flex flex-1 flex-col gap-4 p-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <h1 className="text-2xl font-bold">Invoices</h1>
            <div className="flex items-center gap-2">
              <Input
                placeholder="Search invoices..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-56"
              />
              <Button onClick={() => { setIsAdding(true); setEditing(null) }}>Add Invoice</Button>
            </div>
          </div>

          {(isAdding || editing) && (
            <div className="mb-8 max-w-2xl">
              <h2 className="text-xl font-semibold mb-4">
                {editing ? `Edit Invoice` : 'Create Invoice'}
              </h2>
              <InvoiceForm 
                clients={clients}
                invoice={editing ?? undefined}
                onSuccess={() => { setIsAdding(false); setEditing(null) }}
              />
              <Button variant="ghost" className="mt-2" onClick={() => { setIsAdding(false); setEditing(null) }}>Cancel</Button>
            </div>
          )}

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((inv: any) => (
              <div key={inv.id} className="p-4 border rounded-xl bg-card shadow-sm flex flex-col justify-between">
                <div className="space-y-1">
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold">{inv.client?.name ?? 'Unknown client'}</h3>
                    <span className="text-sm px-2 py-0.5 rounded-full border">
                      {inv.status}
                    </span>
                  </div>
                  <div className="text-sm text-muted-foreground">
                    Amount: {formatCurrency(inv.amount)}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    Due: {formatDate(inv.dueDate)}
                  </div>
                </div>
                <div className="mt-4 flex gap-2">
                  <Button variant="outline" size="sm" onClick={() => { setEditing(inv); setIsAdding(false) }}>Edit</Button>
                  <Button variant="destructive" size="sm" onClick={async () => {
                    if (window.confirm('Delete this invoice?')) {
                      await deleteInvoice({ data: inv.id })
                      router.invalidate()
                    }
                  }}>Delete</Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}
