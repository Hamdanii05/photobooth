import React, { useState, useRef, useEffect } from 'react';
import { Camera, Download, RefreshCw, Heart, Sparkles, Smile, Star, Coffee } from 'lucide-react';
import html2canvas from 'html2canvas';

function App() {
  const [showPhotobooth, setShowPhotobooth] = useState(false);
  const [theme, setTheme] = useState('pink'); // pink, blue, red, dark
  
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const stripRef = useRef(null);
  
  const [stream, setStream] = useState(null);
  const [photos, setPhotos] = useState([null, null, null, null]);
  const [countdown, setCountdown] = useState(null);
  const [isCapturing, setIsCapturing] = useState(false);
  const [flash, setFlash] = useState(false);

  useEffect(() => {
    async function setupCamera() {
      if (showPhotobooth) {
        try {
          const mediaStream = await navigator.mediaDevices.getUserMedia({ 
            video: { facingMode: 'user', width: 640, height: 480 } 
          });
          setStream(mediaStream);
          if (videoRef.current) {
            videoRef.current.srcObject = mediaStream;
          }
        } catch (err) {
          console.error("Error accessing the camera:", err);
          alert("Gagal mengakses kamera. Pastikan memberikan izin akses ya! 💕");
        }
      }
    }
    setupCamera();

    return () => {
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, [showPhotobooth]);

  const triggerFlash = () => {
    setFlash(true);
    setTimeout(() => setFlash(false), 500);
  };

  const takePhoto = () => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const ctx = canvas.getContext('2d');
      ctx.translate(canvas.width, 0);
      ctx.scale(-1, 1);
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
      const dataUrl = canvas.toDataURL('image/jpeg');
      return dataUrl;
    }
    return null;
  };

  const startSession = async () => {
    setIsCapturing(true);
    setPhotos([null, null, null, null]);
    
    let newPhotos = [];
    for (let i = 0; i < 4; i++) {
      for (let c = 3; c > 0; c--) {
        setCountdown(c);
        await new Promise(resolve => setTimeout(resolve, 1000));
      }
      setCountdown("📸"); 
      await new Promise(resolve => setTimeout(resolve, 200)); 
      
      triggerFlash();
      const photo = takePhoto();
      
      newPhotos = [...newPhotos, photo];
      setPhotos([...newPhotos, ...Array(3 - i).fill(null)]);
      setCountdown(null);
      
      if (i < 3) {
        await new Promise(resolve => setTimeout(resolve, 1200)); 
      }
    }
    setIsCapturing(false);
  };

  const downloadStrip = async () => {
    if (stripRef.current) {
      const canvas = await html2canvas(stripRef.current, {
        scale: 2,
        useCORS: true,
        backgroundColor: null
      });
      const dataUrl = canvas.toDataURL('image/jpeg', 0.9);
      const link = document.createElement('a');
      link.download = `snapjoy-strip-${theme}.jpg`;
      link.href = dataUrl;
      link.click();
    }
  };

  const resetSession = () => {
    setPhotos([null, null, null, null]);
  };

  const hasPhotos = photos[0] !== null;

  const getThemeStickers = () => {
    switch (theme) {
      case 'pink':
        return ['🐱🎀', '🌸', '💖', '✨']; // Hello Kitty vibe
      case 'blue':
        return ['🐱🚁', '🧽', '⭐', '🌊']; // Doraemon / Spongebob vibe
      case 'red':
        return ['🕷️', '🕸️', '🦸‍♂️', '❤️']; // Spiderman vibe
      case 'dark':
        return ['🦇', '🌙', '🖤', '🌌']; // Batman vibe
      default:
        return ['🎀', '🌸', '✨', '🍓'];
    }
  };

  if (!showPhotobooth) {
    return (
      <div className="landing-page">
        <nav className="navbar">
          <div className="logo">🎀 SnapJoy</div>
          <div className="nav-links">
            <a href="#features">Fitur</a>
            <a href="#about">Tentang</a>
          </div>
        </nav>

        <section className="hero-section">
          <div className="hero-content">
            <h1>Abadikan Momen <br/><span>Manismu</span> Di Sini!</h1>
            <p>
              SnapJoy adalah photobooth virtual gratis langsung dari browsermu. 
              Dapatkan 4 jepretan gaya photo-strip ala Korea dengan berbagai tema karakter favoritmu!
            </p>
            <button className="btn-cute btn-pink hero-cta" onClick={() => setShowPhotobooth(true)}>
              <Heart size={24} fill="currentColor" /> Mulai Photobooth <Sparkles size={24} />
            </button>
          </div>
          <div className="hero-image-wrapper">
            <div className="hero-image-placeholder">
              <span className="floating-emoji e1">🌸</span>
              <span className="floating-emoji e2">🐱🎀</span>
              <span className="floating-emoji e3">🍓</span>
              <span className="floating-emoji e4">💖</span>
              <div className="fake-strip">
                <div className="fs-img"></div>
                <div className="fs-img"></div>
                <div className="fs-img"></div>
                <div className="fs-img"></div>
              </div>
            </div>
          </div>
        </section>

        <section id="features" className="features-section">
          <h2>Mengapa SnapJoy? 💖</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="f-icon"><Smile size={32}/></div>
              <h3>Sangat Praktis</h3>
              <p>Tidak perlu instal aplikasi, cukup buka dari browser dan langsung berfoto ria!</p>
            </div>
            <div className="feature-card">
              <div className="f-icon"><Star size={32}/></div>
              <h3>Tema Karakter</h3>
              <p>Pilih stiker dan bingkai ala Hello Kitty, Doraemon, Spongebob, hingga Spiderman!</p>
            </div>
            <div className="feature-card">
              <div className="f-icon"><Coffee size={32}/></div>
              <h3>Tanpa Watermark</h3>
              <p>Unduh hasil photo-strip kamu dengan resolusi tinggi, sepenuhnya milikmu.</p>
            </div>
          </div>
        </section>

        <footer className="footer">
          <p>Dibuat dengan 💖 oleh SnapJoy 2026. Stay Cute!</p>
        </footer>
      </div>
    );
  }

  const stickers = getThemeStickers();

  return (
    <div className="app-container">
      {flash && <div className="flash-overlay"></div>}
      
      <div className="header">
        <h1>SnapJoy Booth 🎀</h1>
      </div>

      <div className="main-content">
        {/* Camera Section */}
        <div className="camera-section glass-cute relative-container">
          
          {/* Dynamic Theme Stickers */}
          <div className="sticker sticker-1">{stickers[0]}</div>
          <div className="sticker sticker-2">{stickers[1]}</div>
          <div className="sticker sticker-3">{stickers[2]}</div>
          <div className="sticker sticker-4">{stickers[3]}</div>
          
          <div className="video-container">
            <video ref={videoRef} autoPlay playsInline muted></video>
            {countdown !== null && (
              <div className="countdown-overlay">{countdown}</div>
            )}
            <canvas ref={canvasRef} style={{ display: 'none' }}></canvas>
          </div>

          <div className="controls-container">
            {!isCapturing && !hasPhotos && (
              <div className="theme-selector">
                <span className="theme-label">Pilih Frame & Stiker:</span>
                <div className="theme-buttons">
                  <button className={`theme-btn ${theme === 'pink' ? 'active' : ''}`} onClick={() => setTheme('pink')}>🎀 Hello Kitty</button>
                  <button className={`theme-btn ${theme === 'blue' ? 'active' : ''}`} onClick={() => setTheme('blue')}>🚁 Bob</button>
                  <button className={`theme-btn ${theme === 'red' ? 'active' : ''}`} onClick={() => setTheme('red')}>🕸️ Spiderman</button>
                  <button className={`theme-btn ${theme === 'dark' ? 'active' : ''}`} onClick={() => setTheme('dark')}>🦇 Batman</button>
                </div>
              </div>
            )}

            <div className="controls">
              {!isCapturing && !hasPhotos && (
                <button className="btn-cute btn-pink" onClick={startSession} disabled={!stream}>
                  <Camera size={24} /> Jepret Sekarang!
                </button>
              )}
              {!isCapturing && hasPhotos && (
                <>
                  <button className="btn-cute btn-white" onClick={resetSession}>
                    <RefreshCw size={24} /> Ulangi
                  </button>
                  <button className="btn-cute btn-pink" onClick={downloadStrip}>
                    <Download size={24} /> Simpan Foto 💖
                  </button>
                </>
              )}
              {isCapturing && (
                <button className="btn-cute btn-white" disabled>
                  Bersiap... ✨
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Photo Strip Section */}
        <div className="strip-section">
          <div className={`photo-strip theme-${theme}`} ref={stripRef}>
            {photos.map((photo, index) => (
              <div key={index} className="strip-image-container">
                {photo ? (
                  <img src={photo} alt={`Photo ${index + 1}`} className="strip-image" />
                ) : (
                  <div className="strip-placeholder">
                    {index === 0 ? stickers[0] : index === 1 ? stickers[1] : index === 2 ? stickers[2] : stickers[3]}
                  </div>
                )}
              </div>
            ))}
            <div className="strip-footer">
              SNAPJOY
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
