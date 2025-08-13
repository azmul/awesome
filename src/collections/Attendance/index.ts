import type { CollectionConfig } from 'payload'

export const Attendance: CollectionConfig = {
  slug: 'attendance',
  labels: {
    singular: 'Attendance',
    plural: 'Attendance',
  },
  admin: {
    group: 'Class',
  },
  fields: [
    {
      label: 'Subjects/Courses',
      name: 'subjects',
      type: 'relationship',
      relationTo: 'subjects',
      required: true,
    },
  ],
}
