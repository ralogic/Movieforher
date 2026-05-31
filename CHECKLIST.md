# Setup Checklist ✅

Use this checklist to verify your movie website is ready!

## Files Check

- [ ] `index.html` exists
- [ ] `styles.css` exists
- [ ] `script.js` exists
- [ ] `movies/` folder exists
- [ ] At least one `.mp4` file in the `movies/` folder

## Configuration Check

### In script.js:
- [ ] Movies array has at least 1 movie object
- [ ] Each movie has: `id`, `title`, `description`, `emoji`, `videoFile`, `downloadFile`
- [ ] Each `id` is unique (1, 2, 3... not 1, 1, 2)
- [ ] Video file paths match exactly: `movies/filename.mp4`
- [ ] All video files actually exist in the `movies` folder

### Example to verify:
```javascript
{
    id: 1,                          // ← Unique number
    title: "Movie Name",            // ← Your movie title
    description: "Description",     // ← Movie description
    emoji: "🎬",                     // ← An emoji
    videoFile: "movies/file.mp4",   // ← Must exist in movies folder!
    downloadFile: "movies/file.mp4" // ← Same as videoFile usually
}
```

## Browser Test

- [ ] Open `index.html` by double-clicking it
- [ ] Website loads without errors
- [ ] Movie cards appear in the grid
- [ ] Search functionality works (type in search box)
- [ ] Clicking "Watch Now" opens the video player
- [ ] Video plays without errors
- [ ] Download button works
- [ ] Close button closes the modal
- [ ] Pressing ESC key closes the modal
- [ ] Website looks good on your screen

## Mobile Test (If you have a phone)

- [ ] Website looks good on phone screen
- [ ] Movies are visible on small screen
- [ ] Video player works on mobile
- [ ] Download works on mobile

## Common Issues Fix

### Video won't play
- [ ] Check filename is exactly correct
- [ ] Check file path in script.js matches: `movies/exactly-this-name.mp4`
- [ ] Check file exists in `movies` folder
- [ ] Try refreshing page: Ctrl+F5

### Emoji not showing
- [ ] Make sure you copied emoji directly from guide
- [ ] Don't use weird symbols, use standard emojis

### Search not working
- [ ] Hard refresh browser: Ctrl+F5
- [ ] Check script.js has no syntax errors
- [ ] Open browser console (F12) to check errors

### Movies not appearing
- [ ] Check script.js is saved
- [ ] Refresh browser: Ctrl+F5
- [ ] Check syntax (closing brackets, quotes, commas)
- [ ] Check browser console (F12) for error messages

## Before Sharing

- [ ] Website works perfectly on your computer
- [ ] All videos play smoothly
- [ ] Download feature works
- [ ] No error messages in console (F12 → Console)
- [ ] Website looks beautiful! 😊

## Before Deployment (Vercel)

- [ ] Create GitHub account (github.com)
- [ ] Create new repository for this project
- [ ] Upload all files EXCEPT the `movies` folder
- [ ] `movies` folder will make GitHub repo too large
- [ ] Go to vercel.com and import the repo
- [ ] Website deploys successfully
- [ ] Live URL works and all features work

## After Deployment

- [ ] Test website on the live URL
- [ ] Share URL with your girlfriend
- [ ] Videos play correctly
- [ ] Download works correctly
- [ ] Website looks good on her phone too

---

## Troubleshooting Reference

| Problem | Solution |
|---------|----------|
| Videos won't play | Check filename in script.js matches exactly, hard refresh |
| Movies don't appear | Check script.js syntax, hard refresh (Ctrl+F5) |
| Website won't load | Make sure you opened index.html file, not folder |
| Search doesn't work | Hard refresh, check console for errors |
| Download doesn't work | Make sure video file exists, check browser downloads folder |
| Looks ugly | That's a design preference! Edit styles.css to customize |

---

## Getting Help

1. **Check browser console** (F12 → Console) for errors
2. **Read README.md** for detailed help
3. **Read QUICKSTART.md** for quick reference
4. **Check CONVERSION_GUIDE.md** if videos are wrong format

---

## Success! 🎉

Once this checklist is complete, you're ready to:
- ✅ Use locally on your computer
- ✅ Share with your girlfriend
- ✅ Deploy to Vercel (free internet hosting)
- ✅ Keep adding more movies anytime!

**Enjoy your movie website!** 🍿
