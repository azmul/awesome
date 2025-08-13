import type { CollectionConfig } from 'payload'
import { sendWhatsAppMessage } from '@/utils/sendWhatsAppMessage'

export const Messages: CollectionConfig = {
  slug: 'messages',
  fields: [
    {
      type: 'textarea',
      label: 'Message',
      name: 'message',
      required: true,
    },
  ],
  endpoints: [
    {
      path: '/send',
      method: 'post',
      handler: async (req: any) => {
        const data = await req.json()
        const { messageId } = data
        if (!messageId) return Response.json({ error: 'messageId required' })

        try {
          // Fetch message by ID
          const messageDoc = await req.payload.findByID({
            collection: 'messages',
            id: messageId,
            req,
          })

          if (!messageDoc) return Response.json({ error: 'Message not found' })

          // Fetch all customers (handle pagination if needed)
          const customers = await req.payload.find({
            collection: 'customers',
            limit: 1000,
            req,
          })

          const sendPromises = customers.docs
            .filter((customer: any) => customer.phoneNumber)
            .map((customer: any) => sendWhatsAppMessage(customer.phoneNumber, messageDoc.message))

          await Promise.all(sendPromises)

          return Response.json({ success: true })
        } catch (error) {
          console.error(error)
          return Response.json({ error: 'Internal server error' })
        }
      },
    },
  ],
}
