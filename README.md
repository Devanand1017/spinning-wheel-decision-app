# 🎡 The Wheel of Ridiculous Decisions

A fun and interactive spinning wheel application that helps you make hilariously bad (or surprisingly good) decisions when you just can't choose. Built with pure vanilla JavaScript, HTML5 Canvas, and CSS3 animations.

---

## 🚀 Features

- 🎯 **40 Hilarious Decisions** — From "Quit your job and become a professional dog walker" to "Do absolutely nothing and feel great about it"
- 🎨 **Colorful Wheel Design** — 12 vibrant colors cycling through 40 numbered slices
- ⚡ **Smooth Animation** — Physics-based spinning with realistic deceleration
- 📊 **Spin Statistics** — Track total spins and time wasted making decisions
- 📱 **Fully Responsive** — Works seamlessly on desktop, tablet, and mobile devices
- 🎭 **No Dependencies** — Pure vanilla JavaScript, no frameworks or libraries required
- 🎪 **Interactive UI** — Engaging visual feedback and result display

---

## 🛠️ Technologies Used

- **HTML5** — Structure and Canvas element for wheel rendering
- **CSS3** — Styling, gradients, animations, and responsive design
- **JavaScript (Vanilla)** — Canvas API, DOM manipulation, and spin logic

---

## 📂 Project Structure
```
/spinning-wheel-decision-app
│
├── index.html          # Main HTML structure
├── style.css           # All styling and animations
├── script.js           # Wheel logic and interactivity
└── README.md           # Project documentation
```

---

## ▶️ How to Run

### Option 1: Open Locally
1. Clone or download this repository
```bash
   git clone https://github.com/yourusername/spinning-wheel-decision-app.git
```
2. Navigate to the project folder
3. Open `index.html` in your preferred browser
4. Click **SPIN THE WHEEL!** and let fate decide 🎉

### Option 2: GitHub Pages (Live Demo)
1. Push the project to GitHub
2. Go to **Settings → Pages**
3. Select source branch: `main` → `/root`
4. Click Save
5. Your app will be live at: `https://yourusername.github.io/spinning-wheel-decision-app/`

### Option 3: Run with Live Server
1. Install the Live Server extension in VS Code
2. Right-click on `index.html`
3. Select "Open with Live Server"

---

## 🧠 How It Works

1. **Canvas Rendering** — JavaScript dynamically draws 40 colored slices on an HTML5 Canvas element
2. **Number Display** — Each slice is labeled with numbers 1-40 for easy reference
3. **Spin Mechanics** — When you click the button:
   - A random rotation value is calculated (5-8 full rotations + random angle)
   - CSS transform applies smooth rotation animation over 4 seconds
   - The wheel uses cubic-bezier easing for realistic deceleration
4. **Result Calculation** — After spinning stops:
   - The final rotation angle is normalized
   - The selected slice number is calculated based on the pointer position
   - The corresponding decision from the array is displayed
5. **Statistics Tracking** — Spin count and elapsed time are updated in real-time

---

## 😂 Sample Decisions

Here are just a few of the 40 ridiculous decisions you might encounter:

- 🐕 Quit your job and become a professional dog walker
- 🔥 Learn to juggle flaming torches
- 🐦 Start a podcast about conspiracy theories involving pigeons
- 🍰 Eat dessert for breakfast (it's fine)
- 📱 Text your ex... just kidding, DON'T
- 😴 Take a nap (you deserve it)
- 🎨 Dye your hair a completely random color
- 🖖 Learn to speak Klingon
- 🥄 Start collecting vintage spoons
- 🦸 Start wearing a cape everywhere
- 🌵 Start a garden (or at least buy a cactus)
- 🕺 Learn to moonwalk
- 📝 Start writing your autobiography (you're fascinating!)
- 🏊 Organize a synchronized swimming team
- 🏴 Start a revolution (a small one)

...and 25 more equally ridiculous options!

---

## 🎨 Customization

Want to add your own decisions? Easy!

1. Open `script.js`
2. Find the `decisions` array
3. Add, remove, or modify decisions as you like
4. The wheel automatically adjusts to any number of options
```javascript
const decisions = [
    "Your custom decision here",
    "Another hilarious option",
    // Add more...
];
```

You can also customize colors by modifying the `colors` array in `script.js`.

---

## 📸 Screenshots

![Spinning Wheel Preview](https://via.placeholder.com/800x450.png?text=Spinning+Wheel+Screenshot)
*The colorful spinning wheel with numbered slices*

![Result Display](https://via.placeholder.com/800x450.png?text=Result+Display+Screenshot)
*Your ridiculous decision revealed!*

---

## 🎯 Learning Outcomes

This project demonstrates:
- HTML5 Canvas API manipulation
- CSS animations and transitions
- JavaScript event handling
- Responsive web design principles
- DOM manipulation
- Mathematical calculations for rotation
- Clean code organization and structure

---

## 🐛 Known Issues

- None at the moment! If you find any bugs, please open an issue.

---

## 🔮 Future Enhancements

Potential features for future versions:
- [ ] Add sound effects for spinning
- [ ] Allow users to add custom decisions
- [ ] Save spin history using localStorage
- [ ] Share results on social media
- [ ] Add different wheel themes/skins
- [ ] Implement confetti animation on spin complete

---

## 📜 License

This project is open source and available for educational purposes.  
Created as part of the **Full Stack Software Development Program (CPL-5559-FSDS)**.

---

## 🙌 Acknowledgements

- Created for **Week 13 WIL Project** — Final Build
- Developed by **[Your Name]**
- Program: **Full Stack Software Development (CPL-5559-FSDS)**
- Special thanks to Max (the flannel-clad tornado of sarcasm) for the inspiration

---

## 📞 Contact

Have questions or suggestions? Feel free to reach out!

- GitHub: [@yourusername](https://github.com/yourusername)
- Email: your.email@example.com
- LinkedIn: [Your Name](https://linkedin.com/in/yourprofile)

---

**Made with ❤️ and a lot of coffee ☕**

---

*"When you can't decide, let fate (and chaos) choose for you!"* 🎡