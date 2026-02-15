# Progressive Overload Tracker - Quick Start

## 🚀 Get Running in 3 Steps

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm run dev
```

### 3. Open Browser
Navigate to **http://localhost:3000**

That's it! The app is running. 🎉

## 📱 First Steps in the App

1. **Log Your First Workout**
   - Tap on an exercise (e.g., "Dumbbell Curl")
   - Enter reps and sets
   - Add weight if needed
   - Tap "Save Workout"

2. **See Your Suggestion**
   - After logging, the app suggests your next goal
   - Example: "Try 11 reps × 3 sets at 15 kg"

3. **Track Progress**
   - Navigate to "Progress" tab
   - View charts of your strength gains
   - See your personal best

4. **View History**
   - Navigate to "History" tab
   - See all past workouts
   - Delete logs if needed

## 🧪 Run Tests

```bash
npm test
```

## 📦 Build for Production

```bash
npm run build
npm run start
```

## 📚 More Information

- **Full README**: See [README.md](README.md)
- **Development Guide**: See [DEVELOPMENT.md](DEVELOPMENT.md)
- **Testing Guide**: See [TESTING.md](TESTING.md)
- **Deployment Guide**: See [DEPLOYMENT.md](DEPLOYMENT.md)

## 🆘 Troubleshooting

### Port 3000 already in use?
```bash
npx kill-port 3000
```

### Dependencies not installing?
```bash
rm -rf node_modules package-lock.json
npm install
```

### Type errors?
```bash
npx tsc --noEmit
```

## 💡 Pro Tips

- Use **Ctrl+C** to stop the dev server
- Changes auto-reload in the browser
- Tests run faster in watch mode: `npm run test:watch`
- Install PWA on mobile for best experience

## 🎯 Next Steps

1. Read the [DEVELOPMENT.md](DEVELOPMENT.md) guide
2. Check out the tests in `lib/__tests__/`
3. Explore the components in `components/`
4. Try building a new feature!

---

**Need help?** Check the full documentation or open an issue.

Happy lifting! 💪
