import type { CollectionConfig } from 'payload'
import { authenticated } from '@/access/authenticated'

export const Customers: CollectionConfig = {
  slug: 'customers',
  labels: {
    singular: 'Customers',
    plural: 'Customers',
  },
  admin: {
    group: 'Users',
    useAsTitle: 'name',
  },
  auth: {
    loginWithUsername: true,
    maxLoginAttempts: 5, // Automatically lock a user out after X amount of failed logins
    lockTime: 3600 * 1000, // Time period to allow the max login attempts
  },
  access: {
    admin: authenticated,
    create: () => true,
    delete: authenticated,
    read: () => true,
    update: () => true,
  },
  fields: [
    {
      type: 'text',
      name: 'name',
      label: 'Name',
      required: true,
    },
    {
      type: 'text',
      label: 'Phone Number',
      name: 'phoneNumber',
      required: true,
      validate: (phone: string | undefined | null) => {
        if (!phone) {
          return 'Phone number is required'
        }
        const phoneRegex = /^\+?[0-9]{7,15}$/ // simple regex for international phone numbers
        if (!phoneRegex.test(phone)) {
          return 'Invalid phone number format'
        }
        return true
      },
    },
  ],
}
