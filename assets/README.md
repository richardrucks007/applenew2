# Assets Folder

## Audio Files

Place your alert sound file here:

1. **Download your MP3 file** from: https://jumpshare.com/share/4Efv1weSzsj3ykPdTgrQ

2. **Rename it to:** `alert.mp3`

3. **Place it in this folder:**
   ```
   d:\Etsy collection\apple new visualstudio\assets\alert.mp3
   ```

### Supported Audio Formats
- `alert.mp3` (primary format - MP3)
- `alert.ogg` (optional fallback - OGG Vorbis)

### File Structure
```
assets/
├── alert.mp3     <- Your alert sound (REQUIRED)
├── alert.ogg     <- Optional fallback format
└── README.md     <- This file
```

## Instructions

After placing the audio file:
1. Refresh your browser
2. The alert sound will play automatically when the popup appears
3. If autoplay is blocked, it will play on first user interaction

## Deployment Note

When deploying to GitHub or DigitalOcean, make sure to include this `assets` folder and the `alert.mp3` file in your repository.
