// storage-adapter-import-placeholder
import { postgresAdapter } from '@payloadcms/db-postgres'
import { payloadCloudPlugin } from '@payloadcms/payload-cloud'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import path from 'path'
import { buildConfig } from 'payload'
import { fileURLToPath } from 'url'
import sharp from 'sharp'

import { Users } from './collections/Users/Users'
import { Media } from './collections/Media'
import { Customers } from './collections/Customers'
// import { Messages } from './collections/Messages'
import { Coaches } from './collections/Coaches'
import { Students } from './collections/Students'
import { Subjects } from './collections/Subjects'
import { Skills } from './collections/Skills'
import { Locations } from './collections/Locations'
import { Lessons } from './collections/Lessons'
import { Attendance } from './collections/Attendance'

import localization from './i18n/localization'
import brevoAdapter from '@/utils/brevoAdapter'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
    components: {
      graphics: {
        Icon: '@/components/graphics/Icon',
        Logo: '@/components/graphics/Logo',
      },
    },
  },
  collections: [
    Users,
    Customers,
    Coaches,
    Students,
    Subjects,
    Skills,
    Lessons,
    Attendance,
    Locations,
    Media,
  ],
  editor: lexicalEditor(),
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: postgresAdapter({
    pool: {
      connectionString: process.env.DATABASE_URI || '',
    },
  }),
  localization,
  secret: process.env.PAYLOAD_SECRET!,
  sharp,
  plugins: [
    payloadCloudPlugin(),
    // storage-adapter-placeholder
  ],
  email: brevoAdapter(),
})
