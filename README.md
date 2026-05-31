# 🎬 Movie Hub - Your Personal Movie Website

A modern, minimalist static website to watch and download movies. Perfect for sharing your movie collection with your girlfriend!

## ✨ Features

- **Watch Movies**: Play videos directly in the browser with a clean video player
- **Download Movies**: Download any movie with a single click
- **Search**: Quickly find movies by title or description
- **Responsive Design**: Works beautifully on desktop, tablet, and mobile
- **Modern UI**: Beautiful gradient background and smooth animations
- **No Database Needed**: Simple static HTML/CSS/JS - just add your movies!

## 📁 Project Structure

```
movie website/
├── index.html          # Main website page
├── styles.css          # Styling (modern minimalist design)
├── script.js           # JavaScript functionality
├── movies/             # Folder for your movie files
│   ├── movie1.mp4
│   ├── movie2.mp4
│   └── movie3.mp4
└── README.md          # This file
```

## 🚀 Quick Start

### Option 1: Open Locally (Easiest)

1. **Download/Extract**: Make sure all files are in `movie website` folder
2. **Add Your Movies**: 
   - Create a `movies` folder in the project directory
   - Add your `.mp4` video files to this folder
3. **Update Movie List**: Edit `script.js` and update the `movies` array:

```javascript
const movies = [
    {
        id: 1,
        title: "Your Movie Title",
        description: "Movie description or notes",
        emoji: "🎭",  // Choose an emoji
        videoFile: "movies/your-video.mp4",
        downloadFile: "movies/your-video.mp4"
    },
    // Add more movies here
];
```

4. **Open in Browser**: Double-click `index.html` to open in your default browser

### Option 2: Deploy to Vercel (Free Hosting)

1. **Create a GitHub Repository**:
   - Go to github.com and create a new repository
   - Name it `movie-website` or similar
   - Upload all your files

2. **Deploy on Vercel**:
   - Go to vercel.com
   - Click "New Project"
   - Import your GitHub repository
   - Click "Deploy"
   - Your site will be live with a free URL!

3. **Share the URL**: Share your Vercel URL with your girlfriend

## 📝 How to Add Movies

### Step 1: Get Your Movie Files
- You need video files in `.mp4` format (recommended for best compatibility)
- Other formats like `.webm`, `.avi`, `.mkv` may also work but .mp4 is most compatible

### Step 2: Add Video to Folder
1. Create a `movies` folder in your project directory (if it doesn't exist)
2. Copy your video files into the `movies` folder
3. Remember the filename (e.g., `movie1.mp4`)

### Step 3: Update script.js
Open `script.js` and add an entry to the `movies` array:

```javascript
const movies = [
    {
        id: 1,
        title: "The Amazing Movie",
        description: "This is an awesome movie about adventure and friendship",
        emoji: "🎬",  // Pick any emoji you like
        videoFile: "movies/amazing-movie.mp4",
        downloadFile: "movies/amazing-movie.mp4"
    },
    {
        id: 2,
        title: "Comedy Gold",
        description: "Hilarious comedy that will make you laugh",
        emoji: "😂",
        videoFile: "movies/comedy-movie.mp4",
        downloadFile: "movies/comedy-movie.mp4"
    }
];
```

### Step 4: Refresh Browser
- Save the file and refresh your browser
- Your movies should now appear!

## 🎨 Customization

### Change Colors
Edit the gradient colors in `styles.css`:

```css
body {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}
```

Choose different hex colors from: https://colorpicker.com

### Change Website Title
In `index.html`, change this line:
```html
<title>Movie Hub - Watch & Download</title>
```

### Change Header Text
In `index.html`, find and edit:
```html
<h1 class="logo">🎬 Movie Hub</h1>
<p class="tagline">Watch & Download Your Favorite Movies</p>
```

## 💡 Emoji Ideas for Movie Categories

- 🎭 Drama
- 😂 Comedy
- 🎬 Action
- 🌹 Romance
- 👻 Horror
- 🚀 Sci-Fi
- 🦸 Superhero
- 🎪 Animation
- 🕵️ Mystery
- 🎥 Thriller

## 📱 Mobile Friendly

The website is fully responsive and works great on:
- Desktop computers
- Tablets
- Smartphones (iPhone, Android)

## 🔒 Privacy Note

Since this is a static site, all videos are stored locally on your server. Videos won't play or download if:
- Files are missing from the `movies` folder
- File paths in `script.js` are incorrect
- Video format is not supported by the browser

## ⚙️ Troubleshooting

### Videos won't play
- Check that the video file exists in the `movies` folder
- Verify the filename matches exactly in `script.js`
- Try converting to `.mp4` format with ffmpeg or online tools
- Make sure the file path is correct: `movies/filename.mp4`

### Website won't load
- Make sure you opened `index.html` (not the folder)
- All files should be in the same directory
- Check browser console (F12) for error messages

### Download not working
- Make sure your browser allows downloads
- Check that the `downloadFile` path is correct in `script.js`
- The `movies` folder must exist with the video files

## 🚢 Deployment Tips

### For Vercel
- Upload your entire project to GitHub
- Connect to Vercel
- Vercel automatically deploys on every push
- Free SSL certificate included

### For GitHub Pages
- Push code to GitHub
- Enable GitHub Pages in repository settings
- Site will be hosted at `username.github.io/repository-name`

### Increase Storage
If you have many large videos:
- Use Vercel's serverless storage options
- Or consider AWS S3 (paid, but reliable)
- Or use a CDN service

## 📞 Support Tips

If something doesn't work:
1. Check the browser console (Press F12)
2. Verify all file paths are correct
3. Make sure videos are in the right format (.mp4 recommended)
4. Clear browser cache (Ctrl+Shift+Delete)
5. Try in a different browser

## 🎉 Have Fun!

Enjoy creating your movie website! Share it with your girlfriend and have fun watching together! 🍿

---

**Created with ❤️ for your movie collection**
