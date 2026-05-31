# QUICK SETUP GUIDE 🎬

## 3-Minute Setup

### 1. Create Movies Folder
```
Right-click in the project folder → New Folder → Name it "movies"
```

### 2. Add Your Videos
```
Copy your .mp4 video files into the "movies" folder
```

### 3. Update script.js
Open `script.js` and find the `movies` array. Add your movies like this:

```javascript
const movies = [
    {
        id: 1,
        title: "Your Movie Title Here",
        description: "What's this movie about?",
        emoji: "🎬",
        videoFile: "movies/your-filename.mp4",
        downloadFile: "movies/your-filename.mp4"
    }
];
```

### 4. Open in Browser
Double-click `index.html` → Done! 🎉

---

## Adding More Movies

Just add more objects to the `movies` array in `script.js`:

```javascript
const movies = [
    { id: 1, title: "Movie 1", ... },
    { id: 2, title: "Movie 2", ... },
    { id: 3, title: "Movie 3", ... },
];
```

**Important**: Each movie needs a unique `id` number!

---

## File Path Format

**Always use this format for video files:**
```
videoFile: "movies/filename.mp4"
```

Not this:
```
❌ videoFile: "C:/Users/rahul/movies/filename.mp4"
❌ videoFile: "./movies/filename.mp4"  (This might work but relative path is better)
```

---

## Emoji Guide

Pick any emoji from this list to represent each movie:

- 🎬 Action/General
- 😂 Comedy
- 🌹 Romance
- 👻 Horror
- 🎭 Drama
- 🚀 Sci-Fi
- 🎪 Animation
- 🎥 Thriller
- 👨‍👩‍👧‍👦 Family
- 🏈 Sports

---

## Problem? Reset Everything

1. Delete your `script.js` changes
2. Keep only one movie in the array
3. Make sure the video file exists in the `movies` folder
4. Refresh browser with Ctrl+F5 (hard refresh)

---

## Deploy to Internet (Vercel - Free)

1. Create GitHub account
2. Create new repository called "movie-website"
3. Upload all these files (except `movies` folder - too big)
4. Go to vercel.com → Import GitHub repo
5. Click Deploy → Get live URL! 🚀

---

**Enjoy your movie website!** 🍿
