import type { CollectionConfig } from 'payload'

export const Subjects: CollectionConfig = {
  slug: 'subjects',
  labels: {
    singular: 'List',
    plural: 'List',
  },
  admin: {
    group: 'Subjects/Courses',
    useAsTitle: 'name',
    defaultColumns: ['name', 'coaches', 'locations', 'updatedAt'],
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      required: true,
    },
    {
      type: 'row',
      fields: [
        {
          label: 'Locations',
          name: 'locations',
          type: 'relationship',
          relationTo: 'locations',
          hasMany: true,
          required: true,
        },
        {
          label: 'Coach',
          name: 'coaches',
          type: 'relationship',
          relationTo: 'coaches',
          hasMany: true,
          required: true,
        },
        {
          label: 'Total Number Of Class',
          name: 'class',
          type: 'number',
          defaultValue: 1,
          required: true,
          admin: {
            width: '100',
          },
        },
      ],
    },
    {
      name: 'students',
      type: 'relationship',
      relationTo: 'students',
      hasMany: true,
      required: true,
    },
    {
      name: 'skills',
      label: 'Skills',
      type: 'relationship',
      relationTo: 'skills',
      hasMany: true,
      required: true,
    },
    {
      name: 'lessons',
      label: 'Lessons',
      type: 'relationship',
      relationTo: 'lessons',
      hasMany: true,
      required: true,
    },
  ],
}
