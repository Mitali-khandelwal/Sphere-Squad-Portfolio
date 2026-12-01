# Sphere Squad — Creative Portfolio

A responsive, editable portfolio website built with React + Vite. Designed around a breezy botanical / scrapbook mood: warm paper, lilac, butter yellow, sage, playful details and gentle motion.

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Build

```bash
npm run build
npm run preview
```

## Add or edit portfolio projects

All portfolio content is managed in:

`src/data/projects.js`

Each project supports:

- `title` — project name
- `category` — Video Editing, Graphic Design, Branding, etc.
- `type` — use `video` or `image`
- `thumbnail` — path to a preview image inside `public`
- `media` — path to the full video/image opened in the preview
- `description` — short project note
- `client` and `year` — optional project details
- `featured` — set `true` to show it in the featured section

### Add a video

1. Put the thumbnail in `public/projects/` (for example `summer-campaign-cover.jpg`).
2. Put the video in `public/projects/` (for example `summer-campaign.mp4`).
3. Add an object to `src/data/projects.js`:

```js
{
  id: 7,
  title: 'Summer Campaign',
  category: 'Video Editing',
  type: 'video',
  thumbnail: '/projects/summer-campaign-cover.jpg',
  media: '/projects/summer-campaign.mp4',
  description: 'A bright, fast-paced campaign edit.',
  client: 'Brand name',
  year: '2026',
  featured: true
}
```

### Add a graphic / image

Add the image to `public/projects/`, then add:

```js
{
  id: 8,
  title: 'Sunday Moodboard',
  category: 'Graphic Design',
  type: 'image',
  thumbnail: '/projects/sunday-moodboard.jpg',
  media: '/projects/sunday-moodboard.jpg',
  description: 'A playful visual direction for a lifestyle brand.',
  client: 'Brand name',
  year: '2026',
  featured: false
}
```

Use `/projects/your-file-name.jpg` paths. Do not use `public` in the URL.

## Change brand details

Open `src/data/site.js` to edit the studio description, email, Instagram, phone and footer text.

## Deploy to GitHub + Vercel

1. Create a new GitHub repository.
2. Upload this project folder or push it with Git.
3. In Vercel, choose **Add New → Project** and import the GitHub repository.
4. Vercel detects Vite automatically. Use:
   - Build command: `npm run build`
   - Output directory: `dist`
   - Install command: `npm install`
5. Click Deploy.

Every push to the connected GitHub branch will trigger a new deployment.

## Notes

- The first few projects are intentional demo placeholders. Replace them in `src/data/projects.js` with Sphere Squad's real work.
- Keep media reasonably compressed for faster loading. For video, use MP4 (H.264) and create a separate JPG/WebP thumbnail.
- This starter does not require a CMS or database; updating the project data file is enough.
"# Sphere-Squad-Portfolio" 
