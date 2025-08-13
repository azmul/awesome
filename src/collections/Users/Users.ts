import type { CollectionConfig } from 'payload'
import { Role } from '@/constant/auth'

export const Users: CollectionConfig = {
  slug: 'users',
  labels: {
    singular: 'Admins',
    plural: 'Admins',
  },
  admin: {
    group: 'Users',
    useAsTitle: 'email',
  },
  auth: true,
  fields: [
    {
      name: 'role',
      type: 'text',
      label: 'Roll',
      required: true,
      saveToJWT: true,
      defaultValue: Role.Admin,
      admin: {
        readOnly: true,
      },
    },
  ],
}
