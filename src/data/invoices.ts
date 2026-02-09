import { createServerFn } from '@tanstack/react-start'
import { prisma } from '../lib/prisma'
import { z } from 'zod'

// List all invoices with client information
export const getInvoices = createServerFn({ method: 'GET' }).handler(async () => {
  return prisma.invoice.findMany({
    include: { client: true },
    orderBy: { createdAt: 'desc' },
  })
})

// Get a single invoice by id
export const getInvoiceById = createServerFn({ method: 'GET' })
  .inputValidator(z.string())
  .handler(async ({ data: id }) => {
    return prisma.invoice.findUnique({
      where: { id },
      include: { client: true },
    })
  })

// Create a new invoice
export const createInvoice = createServerFn({ method: 'POST' })
  .inputValidator(
    z.object({
      amount: z.number().positive(),
      clientId: z.string(),
      dueDate: z.string(),
      status: z.enum(['PENDING', 'PAID', 'CANCELLED']).optional(),
    }),
  )
  .handler(async ({ data }) => {
    return prisma.invoice.create({
      data: {
        amount: data.amount,
        clientId: data.clientId,
        dueDate: new Date(data.dueDate),
        status: data.status || 'PENDING',
      },
    })
  })

// Update an existing invoice
export const updateInvoice = createServerFn({ method: 'POST' })
  .inputValidator(
    z.object({
      id: z.string(),
      amount: z.number().positive().optional(),
      status: z.enum(['PENDING', 'PAID', 'CANCELLED']).optional(),
      dueDate: z.string().optional(),
    }),
  )
  .handler(async ({ data }) => {
    const { id, ...rest } = data
    const updateData: any = {}
    if (rest.amount !== undefined) updateData.amount = rest.amount
    if (rest.status !== undefined) updateData.status = rest.status
    if (rest.dueDate !== undefined) updateData.dueDate = new Date(rest.dueDate)

    return prisma.invoice.update({
      where: { id },
      data: updateData,
    })
  })

// Delete an invoice
export const deleteInvoice = createServerFn({ method: 'POST' })
  .inputValidator(z.string())
  .handler(async ({ data: id }) => {
    return prisma.invoice.delete({ where: { id } })
  })
