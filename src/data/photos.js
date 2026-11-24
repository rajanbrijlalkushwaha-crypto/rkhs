import { galleryCaptions } from './site'

// Every photo placed in src/assets/gallery, sorted by file name.
const files = import.meta.glob('../assets/gallery/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG,WEBP}', {
  eager: true,
  query: '?url',
  import: 'default',
})

export const photos = Object.entries(files)
  .map(([path, src]) => {
    const name = path.split('/').pop()
    return { name, src, caption: galleryCaptions[name] || '', wide: /-wide\.\w+$/.test(name) }
  })
  .sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true }))
