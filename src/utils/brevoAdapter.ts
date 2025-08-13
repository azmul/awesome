import { EmailAdapter, SendEmailOptions } from 'payload'
const brevoAdapter = (): EmailAdapter => {
  const adapter = () => ({
    name: 'brevo',
    defaultFromName: process.env.BREVO_SENDER_NAME as string,
    defaultFromAddress: process.env.BREVO_SENDER_EMAIL as string,
    sendEmail: async (message: SendEmailOptions): Promise<unknown> => {
      try {
        const res = await fetch('https://api.brevo.com/v3/smtp/email', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'api-key': process.env.BREVO_API_KEY as string,
            Accept: 'application/json',
          } as const,
          body: JSON.stringify({
            sender: {
              name: process.env.BREVO_SENDER_NAME,
              email: process.env.BREVO_SENDER_EMAIL,
            },
            to: [
              {
                email: message.to,
              },
            ],
            subject: message.subject,
            htmlContent: message.html,
          })
        })
        
        if (!res.ok) {
          throw new Error(`HTTP error! status: ${res.status}`)
        }
        
        return await res.json()
      } catch (error) {
        console.error(error)
        return error
      }
    },
  })

  return adapter
}

export default brevoAdapter
