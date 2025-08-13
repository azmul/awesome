import type { CollectionConfig } from 'payload'

export const Lessons: CollectionConfig = {
  slug: 'lessons',
  labels: {
    singular: 'Lessons',
    plural: 'Lessons',
  },
  admin: {
    group: 'Subjects/Courses',
    useAsTitle: 'name',
  },
  fields: [
    {
      type: 'group',
      label: 'Linked Subject/Courses',
      fields: [
        {
          label: 'Subject/Courses',
          name: 'relatedSubjects',
          type: 'join',
          collection: 'subjects',
          on: 'lessons',
          admin: {
            defaultColumns: ['name', 'createdAt', 'updatedAt'],
          },
        },
      ],
    },
    {
      type: 'group',
      label: 'Lesson Information',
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
              label: 'Coach',
              name: 'coaches',
              type: 'relationship',
              relationTo: 'coaches',
              required: true,
            },
            {
              label: 'Locations',
              name: 'locations',
              type: 'relationship',
              relationTo: 'locations',
              required: true,
            },
          ],
        },
        {
          type: 'row',
          fields: [
            {
              type: 'date',
              label: 'Start Time',
              name: 'startTime',
              timezone: true,
              admin: {
                date: {
                  pickerAppearance: 'dayAndTime',
                  minDate: new Date(), // dynamically disables previous dates
                },
              },
            },
            {
              type: 'date',
              label: 'End Time',
              name: 'endTime',
              timezone: true,
              admin: {
                date: {
                  pickerAppearance: 'dayAndTime',
                  minDate: new Date(), // dynamically disables previous dates
                },
              },
            },
          ],
        },
      ],
    },
    {
      type: 'group',
      label: 'Lessons Description',

      fields: [
        {
          type: 'richText',
          name: 'description',
        },
      ],
    },
  ],
}
