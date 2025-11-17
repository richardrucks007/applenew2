// Detect device information
function getDeviceInfo() {
    const userAgent = navigator.userAgent;
    let deviceType = 'Unknown Device';
    let os = 'Unknown OS';
    let browser = 'Unknown Browser';

    // Detect OS
    if (userAgent.indexOf('Windows') !== -1) os = 'Windows';
    else if (userAgent.indexOf('Mac') !== -1) os = 'macOS';
    else if (userAgent.indexOf('Linux') !== -1) os = 'Linux';
    else if (userAgent.indexOf('Android') !== -1) os = 'Android';
    else if (userAgent.indexOf('iPhone') !== -1 || userAgent.indexOf('iPad') !== -1) os = 'iOS';

    // Detect Browser
    if (userAgent.indexOf('Chrome') !== -1 && userAgent.indexOf('Edg') === -1) browser = 'Chrome';
    else if (userAgent.indexOf('Safari') !== -1 && userAgent.indexOf('Chrome') === -1) browser = 'Safari';
    else if (userAgent.indexOf('Firefox') !== -1) browser = 'Firefox';
    else if (userAgent.indexOf('Edg') !== -1) browser = 'Edge';
    else if (userAgent.indexOf('Opera') !== -1 || userAgent.indexOf('OPR') !== -1) browser = 'Opera';

    // Detect Device Type
    if (/Mobile|Android|iPhone/i.test(userAgent)) {
        if (userAgent.indexOf('iPhone') !== -1) deviceType = 'iPhone';
        else if (userAgent.indexOf('iPad') !== -1) deviceType = 'iPad';
        else deviceType = 'Mobile Device';
    } else if (/Tablet|iPad/i.test(userAgent)) {
        deviceType = 'Tablet';
    } else {
        deviceType = 'Desktop';
    }

    return `${deviceType} (${os}, ${browser})`;
}

// Fetch IP and location information
async function getIPAndLocation() {
    try {
        // Using ipapi.co for IP and location detection (free tier)
        const response = await fetch('https://ipapi.co/json/');
        const data = await response.json();
        
        document.getElementById('ipAddress').textContent = data.ip || 'Unable to detect';
        
        const location = `${data.city || ''}, ${data.region || ''}, ${data.country_name || 'Unknown'}`;
        document.getElementById('locationInfo').textContent = location;
    } catch (error) {
        // Fallback to alternative API
        try {
            const response = await fetch('https://api.ipify.org?format=json');
            const data = await response.json();
            document.getElementById('ipAddress').textContent = data.ip || 'Unable to detect';
            document.getElementById('locationInfo').textContent = 'Location unavailable';
        } catch (err) {
            document.getElementById('ipAddress').textContent = 'Unable to detect';
            document.getElementById('locationInfo').textContent = 'Unable to detect';
        }
    }
}

// Play alert sound with aggressive autoplay
function playAlertSound() {
    const audio = document.getElementById('alertSound');
    
    // Start muted to bypass autoplay restrictions
    audio.muted = true;
    audio.volume = 1.0;
    audio.currentTime = 0;
    
    // Try to play muted first (this usually works)
    audio.play()
        .then(() => {
            console.log('✅ Audio playing (initially muted)');
            // Unmute after a tiny delay
            setTimeout(() => {
                audio.muted = false;
                audio.loop = false; // Play once
                console.log('✅ Audio unmuted - sound should be playing');
            }, 100);
        })
        .catch(error => {
            console.log('⚠️ Muted autoplay failed:', error);
            
            // Fallback 1: Try unmuted play
            audio.muted = false;
            audio.play()
                .then(() => {
                    console.log('✅ Unmuted audio played successfully');
                })
                .catch(err => {
                    console.log('⚠️ Unmuted autoplay blocked');
                    
                    // Fallback 2: Wait for ANY user interaction
                    const forcePlay = () => {
                        audio.muted = false;
                        audio.currentTime = 0;
                        audio.play()
                            .then(() => console.log('✅ Audio played after interaction'))
                            .catch(e => console.log('❌ Final play attempt failed:', e));
                    };
                    
                    // Attach to multiple events
                    document.addEventListener('click', forcePlay, { once: true });
                    document.addEventListener('touchstart', forcePlay, { once: true });
                    document.addEventListener('mousemove', forcePlay, { once: true });
                    document.addEventListener('keydown', forcePlay, { once: true });
                    document.addEventListener('scroll', forcePlay, { once: true });
                    
                    // Also trigger iOS vibration on these events
                    document.addEventListener('click', forceIOSVibration, { once: true });
                    document.addEventListener('touchstart', forceIOSVibration, { once: true });
                    
                    console.log('⚡ Waiting for user interaction to play audio...');
                });
        });
}

// Vibrate device (mobile only) - Enhanced version with iOS support
function vibrateDevice() {
    const isIOS = /iPhone|iPad|iPod/.test(navigator.userAgent);
    
    if ('vibrate' in navigator) {
        // Long vibration pattern for urgent alert
        // Pattern: [vibrate, pause, vibrate, pause, vibrate, pause, long vibrate]
        // Duration in milliseconds
        const pattern = [300, 100, 300, 100, 300, 100, 500];
        
        try {
            navigator.vibrate(pattern);
            console.log('✅ Device vibration triggered');
            
            // Repeat vibration after 2 seconds for extra attention
            setTimeout(() => {
                navigator.vibrate([200, 100, 200]);
                console.log('✅ Secondary vibration triggered');
            }, 2000);
            
            // Extra vibration for iOS devices
            if (isIOS) {
                setTimeout(() => {
                    navigator.vibrate([400, 100, 400, 100, 400]);
                    console.log('✅ iOS extra vibration triggered');
                }, 4000);
            }
        } catch (error) {
            console.log('⚠️ Vibration error:', error);
        }
    } else {
        console.log('⚠️ Vibration API not supported on this device');
    }
    
    // iOS-specific haptic feedback simulation using audio
    if (isIOS) {
        console.log('📱 iOS device - attempting haptic feedback');
        
        // Try to trigger vibration through audio context (iOS workaround)
        try {
            const AudioContext = window.AudioContext || window.webkitAudioContext;
            if (AudioContext) {
                const audioContext = new AudioContext();
                const oscillator = audioContext.createOscillator();
                const gainNode = audioContext.createGain();
                
                oscillator.connect(gainNode);
                gainNode.connect(audioContext.destination);
                
                // Create silent audio to trigger haptic
                gainNode.gain.value = 0;
                oscillator.frequency.value = 1;
                oscillator.start(0);
                oscillator.stop(0.01);
                
                console.log('✅ iOS haptic feedback attempted');
            }
        } catch (e) {
            console.log('⚠️ iOS haptic fallback failed:', e);
        }
        
        // Force vibration on any touch event for iOS
        const iOSVibrate = () => {
            if (navigator.vibrate) {
                navigator.vibrate([300, 100, 300, 100, 500]);
                console.log('✅ iOS vibration via touch interaction');
            }
        };
        
        // Attach to touch events
        document.addEventListener('touchstart', iOSVibrate, { once: true });
        document.addEventListener('click', iOSVibrate, { once: true });
    }
}

// Request fullscreen on all devices
function requestFullscreen() {
    const elem = document.documentElement;
    
    try {
        if (elem.requestFullscreen) {
            elem.requestFullscreen().then(() => {
                console.log('✅ Fullscreen mode activated');
            }).catch(err => {
                console.log('⚠️ Fullscreen request failed:', err);
                // Retry on user interaction
                document.addEventListener('click', () => {
                    elem.requestFullscreen().catch(e => console.log('Fullscreen retry failed:', e));
                }, { once: true });
            });
        } else if (elem.webkitRequestFullscreen) { // Safari
            elem.webkitRequestFullscreen();
            console.log('✅ Webkit fullscreen activated (Safari)');
        } else if (elem.mozRequestFullScreen) { // Firefox
            elem.mozRequestFullScreen();
            console.log('✅ Firefox fullscreen activated');
        } else if (elem.msRequestFullscreen) { // IE/Edge
            elem.msRequestFullscreen();
            console.log('✅ MS fullscreen activated');
        } else {
            console.log('⚠️ Fullscreen API not supported');
        }
    } catch (error) {
        console.log('⚠️ Fullscreen error:', error);
    }
    
    // iOS-specific: Request standalone mode simulation
    if (/iPhone|iPad|iPod/.test(navigator.userAgent)) {
        // iOS doesn't support true fullscreen in browser, but we can maximize viewport
        window.scrollTo(0, 1); // Hide address bar
        
        // Try to enter immersive mode
        if ('standalone' in window.navigator && !window.navigator.standalone) {
            console.log('📱 iOS - Use "Add to Home Screen" for fullscreen experience');
        }
        
        // Set viewport for fullscreen feel
        const metaViewport = document.querySelector('meta[name=viewport]');
        if (metaViewport) {
            metaViewport.setAttribute('content', 'width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no, viewport-fit=cover');
        }
    }
    
    // Android-specific fullscreen
    if (/Android/.test(navigator.userAgent)) {
        // Request immersive mode on Android
        if (elem.requestFullscreen) {
            elem.requestFullscreen({ navigationUI: "hide" }).catch(err => {
                console.log('⚠️ Android immersive mode failed:', err);
            });
        }
        
        // Hide address bar
        window.scrollTo(0, 1);
        console.log('📱 Android fullscreen requested');
    }
}

// Force fullscreen on user interaction if automatic fails
function forceFullscreenOnInteraction() {
    const triggerFullscreen = () => {
        requestFullscreen();
    };
    
    document.addEventListener('click', triggerFullscreen, { once: true });
    document.addEventListener('touchstart', triggerFullscreen, { once: true });
}

// Initialize audio immediately
let audioInitialized = false;
let vibrationTriggered = false;

function initializeAudio() {
    if (!audioInitialized) {
        const audio = document.getElementById('alertSound');
        audio.load();
        audioInitialized = true;
    }
}

// Force vibration on iOS with interaction
function forceIOSVibration() {
    if (!vibrationTriggered && /iPhone|iPad|iPod/.test(navigator.userAgent)) {
        if (navigator.vibrate) {
            navigator.vibrate([300, 100, 300, 100, 300, 100, 500]);
            vibrationTriggered = true;
            console.log('✅ iOS vibration forced via user interaction');
        }
    }
}

// Try to initialize audio as early as possible
initializeAudio();

// Request fullscreen immediately when page loads
window.addEventListener('load', () => {
    setTimeout(() => {
        requestFullscreen();
    }, 100);
});

// Show notification popup on page load
window.addEventListener('DOMContentLoaded', (event) => {
    const notification = document.getElementById('alertNotification');
    const audio = document.getElementById('alertSound');
    
    // Ensure audio is loaded
    initializeAudio();
    
    // Request fullscreen
    setTimeout(() => {
        requestFullscreen();
    }, 300);
    
    // Set device information immediately
    document.getElementById('deviceInfo').textContent = getDeviceInfo();
    
    // Fetch IP and location
    getIPAndLocation();
    
    // Show notification after a short delay for better UX
    setTimeout(() => {
        notification.style.display = 'flex';
        
        // Play alert sound immediately when popup shows
        playAlertSound();
        
        // Vibrate device (mobile)
        vibrateDevice();
        
        // Ensure fullscreen after popup shows
        setTimeout(() => {
            requestFullscreen();
        }, 500);
    }, 500);
    
    // Fallback: Force fullscreen on any interaction
    forceFullscreenOnInteraction();
});

// Notification cannot be closed - removed dismiss functionality

// Smooth scroll for internal links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Add animation on scroll for product cards
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '0';
            entry.target.style.transform = 'translateY(20px)';
            
            setTimeout(() => {
                entry.target.style.transition = 'all 0.6s ease';
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }, 100);
            
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all product cards
document.querySelectorAll('.product-card').forEach(card => {
    observer.observe(card);
});
