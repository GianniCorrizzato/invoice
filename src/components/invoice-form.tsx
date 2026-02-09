import * as React from "react"
import { useForm } from "react-hook-form"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { createInvoice, updateInvoice } from "@/data/invoices"
import { useRouter } from "@tanstack/react-router"

interface InvoiceFormProps {
  clients: Array<{ id: string; name: string }>
  invoice?: {
    id: string
    amount: number
    status: string
    dueDate: string | Date
    clientId: string
  }
  onSuccess?: () => void
}

export function InvoiceForm({ clients, invoice, onSuccess }: InvoiceFormProps) {
  const router = useRouter()
  const [isPending, setIsPending] = React.useState(false)

  const { register, handleSubmit, reset } = useForm({
    defaultValues: {
      amount: invoice?.amount || 0,
      clientId: invoice?.clientId || (clients.length > 0 ? clients[0].id : ""),
      dueDate: invoice?.dueDate 
        ? new Date(invoice.dueDate).toISOString().split('T')[0] 
        : new Date().toISOString().split('T')[0],
      status: invoice?.status || "PENDING",
    },
  })

  const onSubmit = async (data: any) => {
    setIsPending(true)
    try {
      const formattedData = {
        ...data,
        amount: Number(data.amount),
      }
      if (invoice) {
        await updateInvoice({ data: { id: invoice.id, ...formattedData } })
      } else {
        await createInvoice({ data: formattedData })
      }
      reset()
      router.invalidate()
      onSuccess?.()
    } catch (error) {
      console.error("Failed to save invoice", error)
    } finally {
      setIsPending(false)
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 p-4 border rounded-lg bg-card text-card-foreground shadow-sm">
      <div className="space-y-2">
        <label htmlFor="clientId" className="text-sm font-medium">Client</label>
        <select 
          id="clientId" 
          {...register("clientId", { required: true })}
          className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {clients.map(client => (
            <option key={client.id} value={client.id}>{client.name}</option>
          ))}
        </select>
      </div>
      <div className="space-y-2">
        <label htmlFor="amount" className="text-sm font-medium">Amount</label>
        <Input id="amount" type="number" step="0.01" {...register("amount", { required: true })} placeholder="0.00" />
      </div>
      <div className="space-y-2">
        <label htmlFor="dueDate" className="text-sm font-medium">Due Date</label>
        <Input id="dueDate" type="date" {...register("dueDate", { required: true })} />
      </div>
      <div className="space-y-2">
        <label htmlFor="status" className="text-sm font-medium">Status</label>
        <select 
          id="status" 
          {...register("status")}
          className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <option value="PENDING">Pending</option>
          <option value="PAID">Paid</option>
          <option value="CANCELLED">Cancelled</option>
        </select>
      </div>
      <div className="flex gap-2">
        <Button type="submit" disabled={isPending || clients.length === 0}>
          {isPending ? "Saving..." : invoice ? "Update Invoice" : "Create Invoice"}
        </Button>
      </div>
      {clients.length === 0 && (
        <p className="text-sm text-destructive">You need to add a client before creating an invoice.</p>
      )}
    </form>
  )
}
