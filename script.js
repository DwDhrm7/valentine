const videoElement = document.getElementById('videoElement');
const canvasElement = document.getElementById('canvasElement');
const canvasCtx = canvasElement.getContext('2d');

let hands = null;
let isUnlocked = false;
let audioStarted = false;

// Gesture sequence
const gestureSequence = ['I', 'LOVE', 'U'];
let currentStep = 0;
let lastDetectedGesture = null;
let gestureHoldStart = null;
const GESTURE_HOLD_TIME = 700;

// Debug elements
const cameraStatus = document.getElementById('cameraStatus');
const handStatus = document.getElementById('handStatus');
const gestureStatus = document.getElementById('gestureStatus');
const sequenceStatus = document.getElementById('sequenceStatus');

// ============================================
// FLOATING HEARTS
// ============================================
function createFloatingHearts() {
    const container = document.getElementById('floatingHearts');
    const hearts = ['💕', '💗', '💖', '❤️', '💝'];
    
    setInterval(() => {
        const heart = document.createElement('div');
        heart.className = 'heart';
        heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
        heart.style.left = Math.random() * 100 + '%';
        heart.style.animationDuration = (Math.random() * 5 + 10) + 's';
        container.appendChild(heart);
        
        setTimeout(() => heart.remove(), 15000);
    }, 1000);
}

// ============================================
// CAMERA INITIALIZATION
// ============================================
async function initializeCamera() {
    try {
        cameraStatus.textContent = 'Requesting...';
        cameraStatus.className = 'status-waiting';

        const stream = await navigator.mediaDevices.getUserMedia({
            video: {
                width: { ideal: 640 },
                height: { ideal: 480 },
                facingMode: 'user'
            },
            audio: false
        });

        videoElement.srcObject = stream;

        await new Promise((resolve) => {
            videoElement.onloadedmetadata = () => {
                videoElement.play();
                resolve();
            };
        });

        canvasElement.width = videoElement.videoWidth;
        canvasElement.height = videoElement.videoHeight;

        cameraStatus.textContent = 'Active ✓';
        cameraStatus.className = 'status-ok';

        console.log('Camera initialized:', videoElement.videoWidth, 'x', videoElement.videoHeight);

        initializeMediaPipe();

    } catch (error) {
        console.error('Camera error:', error);
        cameraStatus.textContent = 'Error: ' + error.message;
        cameraStatus.className = 'status-error';
        alert('Camera access denied. Please allow camera permission and reload.');
    }
}

// ============================================
// MEDIAPIPE INITIALIZATION
// ============================================
function initializeMediaPipe() {
    hands = new Hands({
        locateFile: (file) => {
            return `https://cdn.jsdelivr.net/npm/@mediapipe/hands@0.4.1646424915/${file}`;
        }
    });

    hands.setOptions({
        maxNumHands: 1,
        modelComplexity: 1,
        minDetectionConfidence: 0.6,
        minTrackingConfidence: 0.5
    });

    hands.onResults(onHandsResults);

    console.log('MediaPipe initialized');

    startProcessing();
}

// ============================================
// PROCESSING LOOP
// ============================================
async function startProcessing() {
    async function processFrame() {
        if (videoElement.readyState === videoElement.HAVE_ENOUGH_DATA) {
            try {
                await hands.send({ image: videoElement });
            } catch (error) {
                console.error('Processing error:', error);
            }
        }
        requestAnimationFrame(processFrame);
    }
    processFrame();
}

// ============================================
// HANDS RESULTS CALLBACK
// ============================================
function onHandsResults(results) {
    canvasCtx.save();
    canvasCtx.clearRect(0, 0, canvasElement.width, canvasElement.height);

    canvasCtx.translate(canvasElement.width, 0);
    canvasCtx.scale(-1, 1);

    if (results.multiHandLandmarks && results.multiHandLandmarks.length > 0) {
        handStatus.textContent = 'Detected ✓';
        handStatus.className = 'status-ok';

        for (const landmarks of results.multiHandLandmarks) {
            drawConnectors(canvasCtx, landmarks, HAND_CONNECTIONS, {
                color: '#ffffff',
                lineWidth: 3
            });
            
            drawLandmarks(canvasCtx, landmarks, {
                color: '#ff8fab',
                fillColor: '#e85d75',
                lineWidth: 2,
                radius: 4
            });
        }

        const gesture = recognizeGesture(results.multiHandLandmarks[0]);
        
        if (gesture) {
            gestureStatus.textContent = gesture + ' ✓';
            gestureStatus.className = 'status-ok';
        } else {
            gestureStatus.textContent = 'Unknown';
            gestureStatus.className = '';
        }

        if (gesture && !isUnlocked) {
            handleGesture(gesture);
        }

    } else {
        handStatus.textContent = 'Not detected';
        handStatus.className = 'status-waiting';
        gestureStatus.textContent = 'None';
        gestureStatus.className = '';
        
        lastDetectedGesture = null;
        gestureHoldStart = null;
    }

    canvasCtx.restore();
}

// ============================================
// GESTURE RECOGNITION
// ============================================
function recognizeGesture(landmarks) {
    const thumbTip = landmarks[4];
    const indexTip = landmarks[8];
    const middleTip = landmarks[12];
    const ringTip = landmarks[16];
    const pinkyTip = landmarks[20];
    
    const thumbMCP = landmarks[2];
    const indexMCP = landmarks[5];
    const middleMCP = landmarks[9];
    const ringMCP = landmarks[13];
    const pinkyMCP = landmarks[17];

    function isFingerExtended(tip, mcp) {
        return tip.y < mcp.y - 0.03;
    }

    function isFingerClosed(tip, mcp) {
        return tip.y > mcp.y + 0.02;
    }

    // GESTURE 1: "I" - Index finger only
    const indexExtended = isFingerExtended(indexTip, indexMCP);
    const thumbClosed = isFingerClosed(thumbTip, thumbMCP);
    const middleClosed = isFingerClosed(middleTip, middleMCP);
    const ringClosed = isFingerClosed(ringTip, ringMCP);
    const pinkyClosed = isFingerClosed(pinkyTip, pinkyMCP);
    
    if (indexExtended && middleClosed && ringClosed && pinkyClosed) {
        return 'I';
    }

    // GESTURE 2: "LOVE" - Thumb and index forming heart
    const thumbIndexDist = Math.hypot(
        thumbTip.x - indexTip.x,
        thumbTip.y - indexTip.y
    );
    const heartShape = thumbIndexDist < 0.06;
    const middleClosedForHeart = isFingerClosed(middleTip, middleMCP);
    const ringClosedForHeart = isFingerClosed(ringTip, ringMCP);
    const pinkyClosedForHeart = isFingerClosed(pinkyTip, pinkyMCP);
    
    if (heartShape && middleClosedForHeart && ringClosedForHeart && pinkyClosedForHeart) {
        return 'LOVE';
    }

    // GESTURE 3: "U" - Index and middle extended
    const indexUp = isFingerExtended(indexTip, indexMCP);
    const middleUp = isFingerExtended(middleTip, middleMCP);
    const ringClosedForU = isFingerClosed(ringTip, ringMCP);
    const pinkyClosedForU = isFingerClosed(pinkyTip, pinkyMCP);
    
    if (indexUp && middleUp && ringClosedForU && pinkyClosedForU) {
        return 'U';
    }

    return null;
}

// ============================================
// GESTURE SEQUENCE HANDLER
// ============================================
function handleGesture(gesture) {
    const now = Date.now();
    const expectedGesture = gestureSequence[currentStep];

    if (gesture === expectedGesture) {
        if (lastDetectedGesture !== gesture) {
            lastDetectedGesture = gesture;
            gestureHoldStart = now;
            console.log(`Gesture "${gesture}" detected, holding...`);
        }

        const holdDuration = now - gestureHoldStart;
        if (holdDuration >= GESTURE_HOLD_TIME) {
            console.log(`Gesture "${gesture}" confirmed after ${holdDuration}ms`);
            completeGesture();
        }
    } else {
        if (lastDetectedGesture !== null) {
            console.log(`Wrong gesture: expected "${expectedGesture}", got "${gesture}"`);
        }
        lastDetectedGesture = null;
        gestureHoldStart = null;
    }
}

function completeGesture() {
    const stepElement = document.getElementById(`step${currentStep + 1}`);
    stepElement.classList.remove('active');
    stepElement.classList.add('completed');

    if (!audioStarted) {
        const audio = document.getElementById('bgMusic');
        audio.volume = 0;
        audio.play().catch(e => console.log('Audio play failed:', e));
        fadeInAudio(audio);
        audioStarted = true;
    }

    currentStep++;
    sequenceStatus.textContent = `${currentStep}/3`;
    console.log(`Progress: ${currentStep}/3`);

    if (currentStep < gestureSequence.length) {
        const nextStep = document.getElementById(`step${currentStep + 1}`);
        nextStep.classList.add('active');
        
        lastDetectedGesture = null;
        gestureHoldStart = null;
    } else {
        unlockSecret();
    }
}

// ============================================
// UNLOCK SECRET
// ============================================
function unlockSecret() {
    console.log('Unlocking secret...');
    isUnlocked = true;
    
    setTimeout(() => {
        document.getElementById('lockedState').classList.add('hidden');
        
        setTimeout(() => {
            document.getElementById('unlockedState').classList.add('visible');
        }, 3000);
    }, 1000);
}

// ============================================
// ENVELOPE & LETTER INTERACTION
// ============================================
document.getElementById('envelopeContainer').addEventListener('click', function() {
    this.classList.add('opened');
    
    setTimeout(() => {
        openLetter();
    }, 500);
});

function openLetter() {
    document.getElementById('mainContainer').classList.add('dimmed');
    document.getElementById('letterModal').classList.add('visible');
}

function closeLetter() {
    document.getElementById('letterModal').classList.remove('visible');
    document.getElementById('mainContainer').classList.remove('dimmed');
}

// Close on background click
document.getElementById('letterModal').addEventListener('click', function(e) {
    if (e.target === this) {
        closeLetter();
    }
});

// ============================================
// AUDIO FADE IN
// ============================================
function fadeInAudio(audio) {
    let volume = 0;
    const interval = setInterval(() => {
        if (volume < 0.7) {
            volume += 0.05;
            audio.volume = Math.min(volume, 0.7);
        } else {
            clearInterval(interval);
        }
    }, 100);
}

// ============================================
// INITIALIZATION
// ============================================
window.addEventListener('load', () => {
    console.log('Page loaded, starting initialization...');
    createFloatingHearts();
    initializeCamera();
});