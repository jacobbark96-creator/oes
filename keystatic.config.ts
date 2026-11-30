import { config, fields, collection } from '@keystatic/core';

export default config({
  storage: { kind: 'github', repo: 'jacobbark96-creator/oes' },
  
  ui: {
    brand: { name: 'OES Admin Portal' }
  },

  collections: {
    blog: collection({
      label: 'Blog Posts',
      slugField: 'title',
      path: 'src/content/blog/*',
      format: { contentField: 'content' },
      schema: {
        title: fields.slug({
          name: { label: 'Title' },
          slug: {
            label: 'URL slug',
            description: 'The web address for this post, e.g. derby-pub-saves-25-percent',
          },
        }),
        description: fields.text({ label: 'Description', multiline: true }),
        pubDate: fields.date({
          label: 'Publication Date',
          validation: { isRequired: true }
        }),
        author: fields.text({ label: 'Author', defaultValue: 'Jake Bedwell' }),
        image: fields.image({
          label: 'Cover Image',
          directory: 'public',
          publicPath: '/',
        }),
        tags: fields.array(
          fields.text({ label: 'Tag' }),
          { label: 'Tags', itemLabel: props => props.value }
        ),
        content: fields.markdoc({
          label: 'Content',
          extension: 'md',
        }),
      },
    }),
  },
});
