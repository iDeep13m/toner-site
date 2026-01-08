export default {
  name: 'product',
  title: 'Products',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Product Title',
      type: 'string',
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {
        source: 'title',
        maxLength: 96,
      },
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'category',
      title: 'Category',
      type: 'string',
      options: {
        list: [
          { title: 'Laser Toner', value: 'laser' },
          { title: 'Copier/Digital Toner', value: 'copier' },
          { title: 'Color Toner', value: 'color' },
          { title: 'Wide Format Toner', value: 'wide-format' },
        ],
      },
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'compatibleBrands',
      title: 'Compatible Brands',
      type: 'array',
      of: [{ type: 'string' }],
      options: {
        list: [
          { title: 'Brother', value: 'brother' },
          { title: 'Canon', value: 'canon' },
          { title: 'HP', value: 'hp' },
          { title: 'Ricoh', value: 'ricoh' },
          { title: 'Konica Minolta', value: 'konica-minolta' },
          { title: 'Kyocera', value: 'kyocera' },
          { title: 'Samsung', value: 'samsung' },
          { title: 'Sharp', value: 'sharp' },
          { title: 'Toshiba', value: 'toshiba' },
          { title: 'Xerox', value: 'xerox' },
        ],
      },
    },
    {
      name: 'modelNumbers',
      title: 'Compatible Model Numbers',
      type: 'text',
      description: 'Comma-separated list of compatible model numbers',
    },
    {
      name: 'description',
      title: 'Description',
      type: 'text',
    },
    {
      name: 'specifications',
      title: 'Specifications',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            { name: 'label', type: 'string', title: 'Label' },
            { name: 'value', type: 'string', title: 'Value' },
          ],
        },
      ],
    },
    {
      name: 'image',
      title: 'Product Image',
      type: 'image',
      options: {
        hotspot: true,
      },
    },
    {
      name: 'featured',
      title: 'Featured Product',
      type: 'boolean',
      initialValue: false,
    },
  ],
  preview: {
    select: {
      title: 'title',
      category: 'category',
      media: 'image',
    },
    prepare(selection: any) {
      const { title, category } = selection
      return {
        title,
        subtitle: category,
      }
    },
  },
}
