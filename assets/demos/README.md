# Demo Videos Directory

Drop your application walkthrough videos (`.mp4` or `.webm`) into this folder, or link external YouTube / Loom / Vimeo URLs.

## Quick Setup (2 options)

### Option A — Local MP4 / WebM files (recommended for fast autoplay)
1. Save your video files here using the project IDs:
   - `hitman.mp4`
   - `recoveryos.mp4`
   - `misfire.mp4`
   - `bhoomi-setu.mp4`
   - `momentum-os.mp4`
   - `goku-ai.mp4`
   - `enterprise-rag.mp4`
   - `ragops.mp4`
   - `localllm-lab.mp4`
   - `white-knight.mp4`
   - `neuroprox.mp4`
2. Update `assets/demos/manifest.json` (or `videoUrl` in `projects-data.js`) with `"assets/demos/hitman.mp4"`.

### Option B — YouTube / Loom / Vimeo Links
In `assets/demos/manifest.json` (or `projects-data.js`), paste the share URL directly, e.g.:
`"hitman": "https://www.loom.com/share/..."` or `"https://youtu.be/..."`
The portfolio automatically converts YouTube, Loom, and Vimeo links into responsive embeds inside the project showcase and Blueprint Drawer.
