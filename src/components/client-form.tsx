import * as React from "react"
import { useForm } from "react-hook-form"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { registerClient, updateClient, deleteClient } from "@/data/clients"
import { useRouter } from "@tanstack/react-router"

interface ClientFormProps {
  client?: {
    id: string
    name: string
    email: string
    address?: string | null
  }
  onSuccess?: () => void
}

export function ClientForm({ client, onSuccess }: ClientFormProps) {
  const router = useRouter()
  const [isPending, setIsPending] = React.useState(false)

  const { register, handleSubmit, reset } = useForm({
    defaultValues: {
      name: client?.name || "",
      email: client?.email || "",
      address: client?.address || "",
    },
  })

  const onSubmit = async (data: any) => {
    setIsPending(true)
    try {
      if (client) {
        await updateClient({ data: { id: client.id, ...data } })
      } else {
        await registerClient({ data })
      }
      reset()
      router.invalidate()
      onSuccess?.()
    } catch (error) {
      console.error("Failed to save client", error)
    } finally {
      setIsPending(false)
    }
  }

  const onDelete = async () => {
    if (!client) return
    if (!confirm("Are you sure you want to delete this client?")) return

    setIsPending(true)
    try {
      await deleteClient({ data: client.id })
      router.invalidate()
      onSuccess?.()
    } catch (error) {
      console.error("Failed to delete client", error)
    } finally {
      setIsPending(false)
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 p-4 border rounded-lg bg-card text-card-foreground shadow-sm">
      <div className="space-y-2">
        <label htmlFor="name" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">Name</label>
        <Input id="name" {...register("name", { required: true })} placeholder="Client Name" />
      </div>
      <div className="space-y-2">
        <label htmlFor="email" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">Email</label>
        <Input id="email" type="email" {...register("email", { required: true })} placeholder="client@example.com" />
      </div>
      <div className="space-y-2">
        <label htmlFor="address" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">Address</label>
        <Input id="address" {...register("address")} placeholder="123 Main St" />
      </div>
      <div className="flex gap-2">
        <Button type="submit" disabled={isPending}>
          {isPending ? "Saving..." : client ? "Update Client" : "Register Client"}
        </Button>
        {client && (
          <Button type="button" variant="destructive" onClick={onDelete} disabled={isPending}>
            Delete
          </Button>
        )}
      </div>
    </form>
  )
}
