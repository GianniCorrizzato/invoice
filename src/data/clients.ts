import { createServerFn } from '@tanstack/react-start'
import { prisma } from '../lib/prisma'
import { z } from 'zod'

// List all clients with their invoice count
export const getClients = createServerFn({ method: 'GET' }).handler(async () => {
  return prisma.client.findMany({
    include: { invoices: true },
    orderBy: { createdAt: 'desc' },
  })
})

// Get a single client by id
export const getClientById = createServerFn({ method: 'GET' })
  .inputValidator(z.string())
  .handler(async ({ data: id }) => {
    return prisma.client.findUnique({
      where: { id },
      include: { invoices: true },
    })
  })

// Register (create) a new client
export const registerClient = createServerFn({ method: 'POST' })
  .inputValidator(
    z.object({
      name: z.string().min(1),
      email: z.string().email(),
      address: z.string().optional(),
    }),
  )
  .handler(async ({ data }) => {
    // Basic normalization
    const email = data.email.trim().toLowerCase()
    const name = data.name.trim()

    return prisma.client.create({
      data: { name, email, address: data.address?.trim() },
    })
  })

// Update an existing client
export const updateClient = createServerFn({ method: 'POST' })
  .inputValidator(
    z.object({
      id: z.string(),
      name: z.string().min(1).optional(),
      email: z.email().optional(),
      address: z.string().optional(),
    }),
  )
  .handler(async ({ data }) => {
    const { id, ...rest } = data
    const updateData: { name?: string; email?: string; address?: string } = {}
    if (rest.name) updateData.name = rest.name.trim()
    if (rest.email) updateData.email = rest.email.trim().toLowerCase()
    if (rest.address !== undefined) updateData.address = rest.address?.trim()

    return prisma.client.update({
      where: { id },
      data: updateData,
    })
  })

// Delete a client by id
export const deleteClient = createServerFn({ method: 'POST' })
  .inputValidator(z.string())
  .handler(async ({ data: id }) => {
    return prisma.client.delete({ where: { id } })
  })
