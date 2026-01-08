import {defineConfig} from 'sanity'
import {deskTool} from 'sanity/desk'
import {visionTool} from '@sanity/vision'
import { schemaTypes } from './sanity/schemaTypes'


export default defineConfig({
  name: 'default',
  title: 'Indian Toners CMS',

  projectId: 'xzfiuwsn',
  dataset: 'production',
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',

  plugins: [deskTool(), visionTool()],

  schema: {
    types: schemaTypes,
  },
})
