# Barry Marshall — Animated YouTube Short

A vertical 3D cutout-cartoon short about Dr. Barry Marshall and the discovery that *Helicobacter pylori* causes many stomach ulcers.

## Project status
- Repository initialized from the Remotion/Three.js animated-shorts starter.
- Target format: 1080 × 1920, 30 fps, approximately 61 seconds.
- Includes timed captions, continuous camera movement, narration, sound design and original 3D scenes.
- Character and prop artwork is being prepared separately; generated media must be added under `studio/public`.

## Structure
- `studio/`: Remotion application and video source.
- `studio/shorts/barry-marshall/`: story, script, audio and production assets.
- `references/`: visual direction and production notes.

## Setup
Requires Node.js 20+ and Python 3.10+.

```bash
cd studio
npm install
npm run dev
```

Render the composition using the Remotion CLI after installing dependencies and adding the required assets.

## Attribution
The starter architecture is adapted from [claude-animated-shorts](https://github.com/EssouliAnas/claude-animated-shorts). Preserve its license and notices when reusing or modifying source files.
