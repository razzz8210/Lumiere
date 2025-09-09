# Luminee 🍽️

A luxurious, animated restaurant website built with React, TypeScript, and GSAP animations. Features elegant design, smooth page transitions, and captivating visual effects.

## ✨ Features

- **Smooth Animations**: GSAP-powered entrance animations and page transitions
- **Responsive Design**: Works seamlessly across all devices
- **Elegant UI**: Modern restaurant design with gold accents and dark theme
- **Interactive Elements**: Hover effects and animated menu items
- **Background Effects**: Continuous zoom animations on food imagery
- **Split Text Animations**: Character-by-character text reveals
- **7-Second Page Transitions**: Smooth fade effects between pages

## 🚀 Live Demo

[View Live Demo](https://your-vercel-deployment-url.vercel.app)

## 🛠️ Tech Stack

- **Frontend**: React 18, TypeScript
- **Styling**: Tailwind CSS, shadcn/ui components
- **Animations**: GSAP (GreenSock Animation Platform)
- **Build Tool**: Vite
- **Deployment**: Vercel
- **UI Components**: Radix UI primitives
- **Icons**: Lucide React

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/razzz8210/Lumiere.git
   cd Luminee
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   # or
   bun install
   ```

3. **Start development server**
   ```bash
   npm run dev
   # or
   yarn dev
   # or
   bun dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:8080`

## 🏗️ Project Structure

```
Luminee/
├── public/                 # Static assets
├── src/
│   ├── assets/            # Images and media files
│   │   └── hero-dish.jpg  # Main background image
│   ├── components/        # React components
│   │   ├── ui/           # shadcn/ui components
│   │   ├── HeroPage.tsx  # Landing page component
│   │   ├── MenuPage.tsx  # Menu page with animations
│   │   └── RestaurantPoster.tsx
│   ├── hooks/            # Custom React hooks
│   ├── lib/              # Utilities and helpers
│   ├── pages/            # Page components
│   └── main.tsx          # Application entry point
├── components.json        # shadcn/ui configuration
├── tailwind.config.ts    # Tailwind CSS configuration
├── vite.config.ts        # Vite configuration
└── package.json          # Project dependencies
```

## 🎨 Key Components

### HeroPage
- Welcome page with animated logo and tagline
- Continuous background zoom animation
- Floating particle effects
- Smooth text entrance animations

### MenuPage
- Animated menu categories (Starters & Main Courses)
- Split text reveal for page title
- Staggered menu item animations
- 7-second page transition effect
- Dark overlay on background for readability

## 🎭 Animation Features

### GSAP Animations
- **Split Text Reveal**: "Our Menu" title animates character by character
- **Category Slides**: Starters slide from left, Mains slide from right
- **Menu Item Entrance**: Scale and fade effects with stagger timing
- **Continuous Effects**: Border glow animations and background zoom

### CSS Animations
- **Food Zoom**: 12-second infinite zoom effect on background images
- **Page Transitions**: 7-second fade-in effects between pages
- **Hover Effects**: Interactive menu item highlighting

## 🎯 Performance Optimizations

- **Image Optimization**: Proper asset imports for production builds
- **Code Splitting**: Component-based architecture
- **Animation Timing**: Coordinated GSAP and CSS transitions
- **Responsive Images**: Optimized for all screen sizes

## 🔧 Configuration

### Tailwind CSS
Custom animations defined in `tailwind.config.ts`:
```javascript
animation: {
  'food-zoom': 'foodZoom 12s ease-in-out infinite'
}
```

### GSAP Timeline
Coordinated animations with proper timing:
- Page transition: 7 seconds
- GSAP animations start: 7.2 seconds
- Staggered element reveals: 0.1-0.2 second intervals

## 🚀 Deployment

### Vercel Deployment
1. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Deploy to Vercel"
   git push origin main
   ```

2. **Connect to Vercel**
   - Import your GitHub repository
   - Vercel will auto-detect Vite configuration
   - Deploy automatically

### Build for Production
```bash
npm run build
npm run preview
```

## 🎨 Customization

### Colors
Update the color scheme in `src/index.css`:
```css
:root {
  --gold: 45 100% 65%;
  --cream: 46 31% 89%;
  --charcoal: 225 9% 9%;
}
```

### Animations
Modify GSAP timelines in component files:
- Adjust duration, stagger, and easing
- Change animation sequences
- Add new animated elements

### Menu Content
Update menu items in `MenuPage.tsx`:
```typescript
const menuData = {
  starters: [
    { name: 'Your Dish', description: 'Description', price: '00' }
  ]
}
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **GSAP** for powerful animation capabilities
- **shadcn/ui** for beautiful UI components
- **Tailwind CSS** for utility-first styling
- **Vite** for fast development experience

## 📧 Contact

- **GitHub**: [@razzz8210](https://github.com/razzz8210)
- **Project**: [Lumiere](https://github.com/razzz8210/Lumiere)

---

Made with ❤️ and lots of animations