# 💝 Secret Valentine - Gesture Recognition Website

A romantic Valentine's Day website that unlocks a secret love letter through hand gesture recognition. Built with vanilla JavaScript and MediaPipe Hands for real-time gesture detection.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![HTML](https://img.shields.io/badge/HTML-5-orange.svg)
![CSS](https://img.shields.io/badge/CSS-3-blue.svg)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6-yellow.svg)

## ✨ Features

- 🤚 **Real-time Hand Gesture Recognition** - Uses MediaPipe Hands for accurate detection
- 🔒 **Secret Unlock System** - Three gestures required in sequence: ☝️ → ♡ → ✌️
- 💌 **Romantic Letter Modal** - Beautiful animated love letter reveal
- 🎵 **Background Music** - Fade-in instrumental music (optional)
- 📱 **Responsive Design** - Works on desktop and mobile devices
- 🎨 **Smooth Animations** - Floating hearts, gradient backgrounds, elegant transitions
- 🔍 **Debug Panel** - Real-time camera and gesture status monitoring

## 🎯 How It Works

### Gesture Sequence

The website requires three hand gestures to be performed in order:

1. **☝️ "I"** - Raise index finger only (other fingers closed)
2. **♡ "LOVE"** - Form a heart with thumb and index finger touching
3. **✌️ "U"** - Raise index and middle fingers (peace sign)

Each gesture must be held for 700ms to be confirmed.

### What Happens

1. **Locked State** - Shows lock icon and gesture hints
2. **Detection** - Camera detects hand and recognizes gestures
3. **Progress** - Visual feedback as each gesture completes
4. **Unlock** - After all three gestures, reveals "Unlocked!" message
5. **Envelope** - Click the envelope to open the love letter
6. **Letter** - Beautiful modal with romantic message

## 🚀 Quick Start

### Prerequisites

- Modern web browser (Chrome, Firefox, Safari, Edge)
- Camera/webcam access
- HTTPS or localhost (required for camera API)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/DwDhrm7/valentine.git
   cd valentine
   ```

2. **Add background music (optional)**
   ```bash
   # Add your instrumental.mp3 file to the root directory
   # Or comment out the audio section in index.html
   ```

3. **Run locally**
   ```bash
   # Option 1: Python
   python -m http.server 8000
   
   # Option 2: Node.js
   npx http-server
   
   # Option 3: VS Code Live Server extension
   # Right-click index.html → Open with Live Server
   ```

4. **Open in browser**
   ```
   http://localhost:8000
   ```

## 📁 Project Structure

```
secret-valentine/
│
├── index.html          # Main HTML structure
├── style.css           # All styling and animations
├── script.js           # Gesture detection and UI logic
├── .gitignore          # Git ignore rules
├── README.md           # This file
└── instrumental.mp3    # Background music (optional, not tracked)
```

## 🛠️ Technologies Used

- **HTML5** - Semantic markup
- **CSS3** - Animations, gradients, responsive design
- **Vanilla JavaScript** - No frameworks, pure ES6+
- **MediaPipe Hands** - Google's ML hand tracking library
- **getUserMedia API** - Browser camera access

### External Libraries (CDN)

```html
<!-- MediaPipe Hands -->
<script src="https://cdn.jsdelivr.net/npm/@mediapipe/hands@0.4.1646424915/hands.js"></script>
<script src="https://cdn.jsdelivr.net/npm/@mediapipe/camera_utils@0.3.1620248357/camera_utils.js"></script>
<script src="https://cdn.jsdelivr.net/npm/@mediapipe/drawing_utils@0.3.1620248257/drawing_utils.js"></script>
```

## 🎨 Customization

### Change the Love Letter Message

Edit `index.html` inside the `.letter-body` section:

```html
<div class="letter-body">
    <p>Your custom message here...</p>
</div>
```

### Change the Signature

Edit the `.letter-signature` section:

```html
<div class="letter-signature">
    With all my love,<br>
    <br> Your Name
</div>
```

### Adjust Gesture Sensitivity

In `script.js`, modify these values:

```javascript
// Hold time before gesture confirms (in milliseconds)
const GESTURE_HOLD_TIME = 700;  // Increase for harder, decrease for easier

// Finger extension threshold
function isFingerExtended(tip, mcp) {
    return tip.y < mcp.y - 0.03;  // Adjust 0.03 value
}
```

### Change Color Scheme

In `style.css`, modify the gradient:

```css
body {
    background: linear-gradient(135deg, #ffdde1 0%, #ee9ca7 100%);
    /* Change these hex colors to your preference */
}
```

### Hide/Show Camera Preview

In `style.css`, find `#cameraPreview`:

```css
#cameraPreview {
    display: none;  /* Hide camera */
    /* display: block; -- Show camera */
}
```

## 🐛 Troubleshooting

### Camera Not Working

- ✅ Ensure you're using **HTTPS** or **localhost**
- ✅ Check browser permissions (camera must be allowed)
- ✅ Try a different browser (Chrome recommended)
- ✅ Check the debug panel for error messages

### Hand Not Detected

- ✅ Ensure good lighting
- ✅ Position hand clearly in front of camera
- ✅ Check debug panel shows "Hand: Detected ✓"
- ✅ Try adjusting `minDetectionConfidence` in `script.js`

### Gesture Not Recognized

- ✅ Hold gesture steady for 700ms
- ✅ Ensure other fingers are clearly closed/extended
- ✅ Check debug panel shows correct gesture name
- ✅ Adjust thresholds in `recognizeGesture()` function

### Audio Not Playing

- ✅ Ensure `instrumental.mp3` exists in root folder
- ✅ Browser may block autoplay - gesture interaction enables it
- ✅ Check browser console for audio errors
- ✅ File format must be `.mp3`

## 📱 Browser Compatibility

| Browser | Support | Notes |
|---------|---------|-------|
| Chrome  | ✅ Full | Recommended |
| Firefox | ✅ Full | Fully supported |
| Safari  | ✅ Full | iOS 14.3+ |
| Edge    | ✅ Full | Chromium-based |
| Opera   | ✅ Full | Chromium-based |

## 🔒 Privacy & Security

- ✅ **No data collection** - Everything runs locally in browser
- ✅ **No server communication** - No data sent anywhere
- ✅ **Camera access** - Only used for gesture detection, not recorded
- ✅ **No tracking** - No analytics or cookies

## 📄 License

This project is licensed under the MIT License - see below for details:

```
MIT License

Copyright (c) 2026 Dewa Dharma

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

## 🙏 Acknowledgments

- [MediaPipe Hands](https://google.github.io/mediapipe/solutions/hands.html) - Google's hand tracking solution
- [Georgia Font](https://fonts.google.com/) - Beautiful serif font
- Inspiration from romantic gesture-based interfaces

## 🤝 Contributing

Contributions are welcome! Feel free to:

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📧 Contact

Dewa Dharma - [@DwDhrm7](https://github.com/DwDhrm7)

Project Link: [https://github.com/DwDhrm7/valentine]
---

Made with 💝 for Valentine's Day 2026
