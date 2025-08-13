import type { CollectionConfig } from 'payload'
import { authenticated } from '@/access/authenticated'
import { Role } from '@/constant/auth'

export const Students: CollectionConfig = {
  slug: 'students',
  labels: {
    singular: 'Student',
    plural: 'Students',
  },
  admin: {
    group: 'Users',
    useAsTitle: 'name',
    defaultColumns: ['name', 'username', 'isActive', 'phone', 'updatedAt', 'createdAt'],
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
      name: 'isActive',
      type: 'checkbox',
      label: 'Is Active',
      required: true,
      saveToJWT: true,
      defaultValue: false,
    },

    {
      type: 'row',
      fields: [
        {
          name: 'name',
          type: 'text',
          label: 'Full Name',
          required: true,
          saveToJWT: true,
        },
        {
          name: 'phone',
          type: 'text',
          required: true,
          saveToJWT: true,
          admin: {
            width: '20%',
          },
        },
        {
          name: 'role',
          type: 'text',
          label: 'Role',
          required: true,
          saveToJWT: true,
          defaultValue: Role.Student,
          admin: {
            readOnly: true,
            width: '10%',
          },
        },
      ],
    },
    {
      label: 'Subjects/Courses',
      name: 'relatedSubjects',
      type: 'join',
      collection: 'subjects',
      on: 'students',
      admin: {
        defaultColumns: ['name', 'createdAt', 'updatedAt'],
      },
    },
    {
      name: 'address',
      type: 'textarea',
    },
  ],
}
