import type { CollectionConfig } from 'payload'

export const Skills: CollectionConfig = {
  slug: 'skills',
  labels: {
    singular: 'Skills',
    plural: 'Skills',
  },
  admin: {
    group: "Subjects/Courses",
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
          on: 'skills',
          admin: {
            defaultColumns: ['name', 'createdAt', 'updatedAt'],
          },
        },
      ],
    },

    {
      type: 'group',
      label: 'Skill Information',
      fields: [
        {
          label: 'Skill Name',
          name: 'name',
          type: 'text',
          required: true,
        },
        {
          type: 'row',
          fields: [
            {
              label: 'Skill Maximum Score',
              name: 'maximum',
              type: 'number',
              min: 0,
              max: 10,
              required: true,
            },
            {
              label: 'Skill Average Score',
              name: 'average',
              type: 'number',
              min: 0,
              max: 10,
              required: true,
            },
          ],
        },
      ],
    },

    {
      label: 'Skill Scope Defination',
      name: 'scopeDefination',
      type: 'array',
      fields: [
        {
          name: 'score',
          type: 'number',
          min: 1,
          max: 10,
          required: true,
          defaultValue: 0,
        },
        {
          name: 'explanation',
          type: 'text',
          required: true,
        },
        {
          name: 'improvement',
          type: 'text',
          required: true,
        },
      ],
    },
  ],
}
