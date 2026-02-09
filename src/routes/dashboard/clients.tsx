import { createFileRoute, useLoaderData, useRouter } from '@tanstack/react-router'
import { AppSidebar } from "@/components/app-sidebar"
import {
  SidebarInset,
  SidebarProvider,
} from "@/components/ui/sidebar"
import { DashboardNavbar } from "@/components/dashboard-navbar"
import { getClients, deleteClient } from '@/data/clients'
import { ClientForm } from '@/components/client-form'
import * as React from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

export const Route = createFileRoute('/dashboard/clients')({
  loader: () => getClients(),
  component: ClientsComponent,
})

function ClientsComponent() {
  const router = useRouter()
  const clients = useLoaderData({ from: '/dashboard/clients' })
  const [editingClient, setEditingClient] = React.useState<any>(null)
  const [isAdding, setIsAdding] = React.useState(false)
  const [search, setSearch] = React.useState('')
  const filteredClients = React.useMemo(() => {
    const q = search.trim().toLowerCase()
    if (!q) return clients
    return clients.filter((c: any) => {
      const name = c.name?.toLowerCase() || ''
      const email = c.email?.toLowerCase() || ''
      const address = (c.address || '').toLowerCase()
      return name.includes(q) || email.includes(q) || address.includes(q)
    })
  }, [clients, search])

  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <DashboardNavbar title="Clients" />
        <div className="flex flex-1 flex-col gap-4 p-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <h1 className="text-2xl font-bold">Clients Management</h1>
            <div className="flex items-center gap-2">
              <Input
                placeholder="Search clients..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-56"
              />
              <Button onClick={() => {
                setIsAdding(true)
                setEditingClient(null)
              }}>Add Client</Button>
            </div>
          </div>

          {(isAdding || editingClient) && (
            <div className="mb-8 max-w-2xl">
              <h2 className="text-xl font-semibold mb-4">
                {editingClient ? `Edit ${editingClient.name}` : "Add New Client"}
              </h2>
              <ClientForm 
                client={editingClient} 
                onSuccess={() => {
                  setIsAdding(false)
                  setEditingClient(null)
                }} 
              />
              <Button variant="ghost" className="mt-2" onClick={() => {
                setIsAdding(false)
                setEditingClient(null)
              }}>Cancel</Button>
            </div>
          )}

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {filteredClients.map((client) => (
              <div key={client.id} className="p-4 border rounded-xl bg-card shadow-sm flex flex-col justify-between">
                <div>
                  <h3 className="font-bold">{client.name}</h3>
                  <p className="text-sm text-muted-foreground">{client.email}</p>
                  {client.address && <p className="text-sm mt-1">{client.address}</p>}
                </div>
                <div className="mt-4 flex gap-2">
                  <Button variant="outline" size="sm" onClick={() => {
                    setEditingClient(client)
                    setIsAdding(false)
                  }}>Edit</Button>
                  <Button variant="destructive" size="sm" onClick={async () => {
                    if (window.confirm(`Are you sure you want to delete ${client.name}?`)) {
                      await deleteClient({ data: client.id })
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
