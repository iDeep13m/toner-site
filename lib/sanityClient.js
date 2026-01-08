import sanityClient from '@sanity/client'

export default sanityClient({
  projectId: 'xzfiuwsn',      // your real project ID
  dataset: 'production',
  apiVersion: '2026-01-07',   // use current date
  useCdn: true,               // `false` to get latest data always
})


