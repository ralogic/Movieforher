# Video Conversion Tips 🎥

If your videos are in a different format, you can easily convert them to .mp4 using free online tools.

## Recommended Free Conversion Tools

### Online (No Installation)
- **CloudConvert**: https://cloudconvert.com
  - Supports all formats
  - Free tier allows conversions
  - Just upload → select MP4 → download

- **Kapwing**: https://www.kapwing.com/convert/video
  - Very user-friendly
  - Fast conversions
  - Free for smaller files

### Desktop (Faster for Large Files)
- **FFmpeg** (Command line)
  - Convert any file to MP4:
  ```bash
  ffmpeg -i input.avi output.mp4
  ffmpeg -i input.mov output.mp4
  ffmpeg -i input.mkv output.mp4
  ```

- **HandBrake** (GUI)
  - Download from: https://handbrake.fr
  - Open your video
  - Select "Fast 1080p30" preset
  - Click "Start Encode"
  - Done!

## Video Format Support

### Best Formats (Most Compatible)
✅ **MP4** - Recommended! Works everywhere
✅ **WebM** - Good for web

### Works But Less Common
⚠️ **OGG** - Older format
⚠️ **MKV** - Container format
⚠️ **AVI** - Older format

### May Not Work
❌ **MOV** - Apple format (convert first)
❌ **FLV** - Old Flash format
❌ **WMV** - Windows Media format

## Tips for Best Results

1. **File Size**: 
   - Keep videos under 500MB for smooth playback
   - Use "Medium" quality in converters for balance

2. **Resolution**:
   - 720p works great on all devices
   - 1080p for HD monitors
   - Lower resolution for faster loading

3. **Naming**:
   - Use simple names: `movie1.mp4`, `adventure.mp4`
   - Avoid special characters: `my-movie.mp4` ✅ | `my@movie!.mp4` ❌
   - Avoid spaces: `my-movie.mp4` ✅ | `my movie.mp4` ⚠️

## Example Conversion

### Convert MKV to MP4 with CloudConvert
1. Visit https://cloudconvert.com
2. Click "Select File" → Choose your `.mkv` file
3. In "Format" dropdown → Select "MP4"
4. Click "Convert" button
5. Wait for completion → Click "Download"
6. Done! Move file to `movies` folder

### Convert MOV to MP4 with HandBrake
1. Download HandBrake from https://handbrake.fr
2. Click "Open Source"
3. Select your `.mov` file
4. In right panel, select preset → "Fast 1080p30"
5. Click "Browse" to choose output folder
6. Click "Start Encode"
7. Move the created file to `movies` folder

## Video Quality Guide

| Quality | File Size (1hr) | Recommended For |
|---------|-----------------|-----------------|
| 360p | 200MB | Mobile only |
| 480p | 400MB | Mobile + Tablet |
| 720p | 600MB | All devices (Recommended) |
| 1080p | 1.2GB | Large screens |
| 4K | 3-5GB | Very large files |

---

## Quick Decision

**Not sure what to do?**

1. Use CloudConvert (easiest)
2. Upload file
3. Select MP4 format
4. Download
5. Add to `movies` folder
6. Update `script.js`
7. Done! 🎉

---

**Questions?** Check README.md for more help!
