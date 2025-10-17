// DOM yüklendikten sonra tüm kodu çalıştır
document.addEventListener('DOMContentLoaded', () => {

// === MOBİL ALGILAMA (EN BAŞTA!) ===
const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
const isSmallScreen = window.innerWidth < 768;

console.log('🔧 Script başlatılıyor...', { isMobile, isSmallScreen });

// === SCROLL PROGRESS BAR ===
window.addEventListener('scroll', () => {
    const progressBar = document.getElementById('progressBar');
    if (progressBar) {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrollPercent = (scrollTop / scrollHeight) * 100;
        progressBar.style.width = scrollPercent + '%';
    }
});

// === PARALLAX EFEKTI ===
window.addEventListener('scroll', () => {
    const parallaxElements = document.querySelectorAll('.parallax');
    const scrolled = window.pageYOffset;
    
    parallaxElements.forEach(element => {
        const speed = element.dataset.speed || 0.5;
        const yPos = -(scrolled * speed);
        element.style.transform = `translateY(${yPos}px)`;
    });
});

// === TEMA GEÇİŞİ ===
const themeToggle = document.getElementById('themeToggle');
const body = document.body;

if (themeToggle) {
    // LocalStorage'dan tema tercihini yükle
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light') {
        body.classList.add('light-theme');
    }

    themeToggle.addEventListener('click', () => {
        body.classList.toggle('light-theme');
        
        // Tema tercihini kaydet
        if (body.classList.contains('light-theme')) {
            localStorage.setItem('theme', 'light');
        } else {
            localStorage.setItem('theme', 'dark');
        }
    });
}

// === GİZLİ MESAJ (3 TIKLA AÇ) ===
const secretTrigger = document.querySelector('.secretTrigger');
const secretMessage = document.getElementById('secretMessage');
const closeSecret = document.getElementById('closeSecret');
let clickCount = 0;
let clickTimer;

if (secretTrigger) {
    secretTrigger.addEventListener('click', (e) => {
        clickCount++;
        
        // Tıklama sayacını sıfırla (2 saniye içinde 3 tıklama olmazsa)
        clearTimeout(clickTimer);
        clickTimer = setTimeout(() => {
            clickCount = 0;
        }, 2000);
        
        // 3 tıklama olunca gizli mesajı göster
        if (clickCount === 3) {
            secretMessage.classList.add('show');
            clickCount = 0;
            
            // Hafif bir titreşim efekti (mobil destekliyorsa)
            if (navigator.vibrate) {
                navigator.vibrate([100, 50, 100]);
            }
        }
        
        // Konsola geri sayım göster (debug için)
        console.log(`Tıklama sayısı: ${clickCount}/3`);
    });
}

// Gizli mesajı kapat
closeSecret.addEventListener('click', () => {
    secretMessage.classList.remove('show');
});

// Arka plana tıklayınca da kapat
secretMessage.addEventListener('click', (e) => {
    if (e.target === secretMessage) {
        secretMessage.classList.remove('show');
    }
});

// === MOBİL DOKUNMATIK EFEKT (KAYBOLMA) ===
const kayboldunElement = document.querySelector('.kayboldun');
if (kayboldunElement) {
    kayboldunElement.addEventListener('touchstart', (e) => {
        e.preventDefault();
        e.target.style.opacity = '0';
        e.target.style.filter = 'blur(5px)';
        
        // 2 saniye sonra tekrar görünür yap
        setTimeout(() => {
            e.target.style.opacity = '1';
            e.target.style.filter = 'blur(0)';
        }, 2000);
    }, { passive: false });
}

// uzaklardasın için de touch ekle
const uzaklardasinElement = document.querySelector('.uzaklardasin');
if (uzaklardasinElement && isMobile) {
    uzaklardasinElement.addEventListener('touchstart', (e) => {
        e.target.style.filter = 'blur(5px)';
        setTimeout(() => {
            e.target.style.filter = 'blur(0)';
        }, 500);
    }, { passive: true });
}

// === YAĞMUR EFEKTİ ===
function createRaindrop() {
    const raindrop = document.createElement('div');
    raindrop.className = 'raindrop';
    raindrop.style.left = Math.random() * 100 + '%';
    raindrop.style.animationDuration = Math.random() * 1 + 1.5 + 's';
    raindrop.style.opacity = Math.random() * 0.5 + 0.3;
    
    document.body.appendChild(raindrop);
    
    // Animasyon bitince elementi kaldır
    setTimeout(() => {
        raindrop.remove();
    }, 3000);
}

// Her 200ms'de bir yağmur damlası oluştur
setInterval(createRaindrop, 200);

// === KONSOL EASTER EGG ===
console.log('%c🌙 Gizli bir mesaj mı arıyorsun? 🌙', 'font-size: 20px; color: red; font-weight: bold;');
console.log('%c"uzaklardasın" kelimesine 3 kere tıkla...', 'font-size: 14px; color: gray; font-style: italic;');

// === KIRMIZI İP ÇİZİMİ ===
function drawRedThread() {
    const nLetter = document.getElementById('nLetter');
    const threadPath = document.getElementById('threadPath');
    
    if (!nLetter || !threadPath) return;
    
    // "n" harfinin pozisyonunu al (scroll ile birlikte hareket eder)
    const rect = nLetter.getBoundingClientRect();
    const startX = rect.left + rect.width / 2;
    const startY = rect.top + rect.height / 2;
    
    // Sağ alt köşeye git
    const endX = window.innerWidth - 50;
    const endY = window.innerHeight - 50;
    
    // Eğri bir yol oluştur (Bezier curve)
    const controlX1 = startX + (endX - startX) * 0.3;
    const controlY1 = startY + (endY - startY) * 0.1;
    const controlX2 = startX + (endX - startX) * 0.7;
    const controlY2 = startY + (endY - startY) * 0.9;
    
    const pathData = `M ${startX} ${startY} C ${controlX1} ${controlY1}, ${controlX2} ${controlY2}, ${endX} ${endY}`;
    threadPath.setAttribute('d', pathData);
}

let threadDrawn = false;

// Sayfa yüklenince ip çiz
window.addEventListener('load', () => {
    setTimeout(() => {
        drawRedThread();
        threadDrawn = true;
    }, 13000); // İp 13 saniye sonra çizilsin
});

// Scroll olunca ip pozisyonunu güncelle
window.addEventListener('scroll', () => {
    if (threadDrawn) {
        drawRedThread();
    }
});

window.addEventListener('resize', () => {
    if (document.getElementById('threadPath').style.strokeDashoffset === '0') {
        drawRedThread();
    }
});

// === CURSOR İŞILTI EFEKTİ ===
const cursorTrail = document.getElementById('cursorTrail');
let cursorX = 0, cursorY = 0;
let trailX = 0, trailY = 0;

document.addEventListener('mousemove', (e) => {
    cursorX = e.clientX;
    cursorY = e.clientY;
    cursorTrail.style.opacity = '1';
});

function animateCursor() {
    trailX += (cursorX - trailX) * 0.1;
    trailY += (cursorY - trailY) * 0.1;
    
    cursorTrail.style.left = trailX + 'px';
    cursorTrail.style.top = trailY + 'px';
    
    requestAnimationFrame(animateCursor);
}
animateCursor();

// === GÖZ KIRPMA EFEKTİ ===
const eyeImage = document.getElementById('eyeImage');

if (eyeImage) {
    // Göze çift tıklayınca göz kırpsın
    eyeImage.addEventListener('dblclick', () => {
        eyeImage.classList.add('blink');
        setTimeout(() => eyeImage.classList.remove('blink'), 300);
    });
}

// === ZAMAN SAYACI ===
const timeCounter = document.getElementById('timeCounter');
console.log('⏰ Zaman sayacı elementi:', timeCounter);

if (timeCounter) {
    const startDate = localStorage.getItem('startDate') || new Date().toISOString();
    if (!localStorage.getItem('startDate')) {
        localStorage.setItem('startDate', startDate);
    }

    function updateTimeCounter() {
        const start = new Date(startDate);
        const now = new Date();
        const diff = now - start;
        
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        
        timeCounter.textContent = `Seni son düşünmem üzerinden ${days} gün, ${hours} saat, ${minutes} dakika geçti`;
        console.log('✅ Zaman sayacı güncellendi:', timeCounter.textContent);
    }
    updateTimeCounter();
    setInterval(updateTimeCounter, 60000);
} else {
    console.error('❌ timeCounter elementi bulunamadı!');
}

// === KELİME DEĞİŞTİRME ANİMASYONU ===
const changingWord = document.getElementById('changingWord');
const words = ['uzaklardasın', 'gittin', 'unuttun', 'kayboldum', 'yoktun'];
let wordIndex = 0;

function changeWord() {
    if (changingWord) {
        changingWord.style.opacity = '0';
        changingWord.style.filter = 'blur(5px)';
        
        setTimeout(() => {
            wordIndex = (wordIndex + 1) % words.length;
            const word = words[wordIndex];
            const lastLetter = word.slice(-1);
            const wordWithoutLast = word.slice(0, -1);
            
            // Son harfe ip efekti ekle
            const lastLetterSpan = `<span class="n-with-thread" id="nLetter">${lastLetter}</span>`;
            changingWord.innerHTML = wordWithoutLast + lastLetterSpan;
            
            changingWord.style.opacity = '1';
            changingWord.style.filter = 'blur(0)';
            
            // İpi yeniden çiz
            setTimeout(drawRedThread, 100);
        }, 500);
    }
}
setInterval(changeWord, 5000);

// === MÜZİK KONTROLÜ ===
const musicBtn = document.getElementById('musicBtn');
const bgMusic = document.getElementById('bgMusic');
let isMusicPlaying = false;

if (musicBtn && bgMusic) {
    musicBtn.addEventListener('click', () => {
        if (isMusicPlaying) {
            bgMusic.pause();
            musicBtn.classList.remove('active');
            musicBtn.textContent = '🎵';
        } else {
            bgMusic.play().catch(() => {
                alert('Müzik dosyası bulunamadı. "music.mp3" dosyasını aynı klasöre ekleyin.');
            });
            musicBtn.classList.add('active');
            musicBtn.textContent = '⏸️';
        }
        isMusicPlaying = !isMusicPlaying;
    });
}

// === MEKTUP MODAL ===
const letterBtn = document.getElementById('letterBtn');
const letterModal = document.getElementById('letterModal');
const closeLetter = document.getElementById('closeLetter');

if (letterBtn && letterModal && closeLetter) {
    letterBtn.addEventListener('click', () => {
        letterModal.classList.add('show');
    });

    closeLetter.addEventListener('click', () => {
        letterModal.classList.remove('show');
    });

    letterModal.addEventListener('click', (e) => {
        if (e.target === letterModal) {
            letterModal.classList.remove('show');
        }
    });
}

// === TAM EKRAN ===
const fullscreenBtn = document.getElementById('fullscreenBtn');

if (fullscreenBtn) {
    fullscreenBtn.addEventListener('click', () => {
        if (!document.fullscreenElement) {
            document.documentElement.requestFullscreen();
            fullscreenBtn.textContent = '✕';
        } else {
            document.exitFullscreen();
            fullscreenBtn.textContent = '⛶';
        }
    });
}

// === KONAMI KODU ===
const konamiCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
let konamiIndex = 0;

document.addEventListener('keydown', (e) => {
    if (e.key === konamiCode[konamiIndex]) {
        konamiIndex++;
        if (konamiIndex === konamiCode.length) {
            activateKonamiEasterEgg();
            konamiIndex = 0;
        }
    } else {
        konamiIndex = 0;
    }
});

function activateKonamiEasterEgg() {
    alert('🎮 Konami Kodu Aktif! 🎮\n\n"Bazı şeyler asla unutulmaz..."');
    document.body.style.animation = 'rainbow 5s infinite';
    
    const style = document.createElement('style');
    style.textContent = `
        @keyframes rainbow {
            0% { filter: hue-rotate(0deg); }
            100% { filter: hue-rotate(360deg); }
        }
    `;
    document.head.appendChild(style);
    
    setTimeout(() => {
        document.body.style.animation = '';
    }, 5000);
}

// === RASTGELE GLİTCH EFEKTİ ===
const glitchOverlay = document.getElementById('glitchOverlay');

function randomGlitch() {
    if (Math.random() < 0.3) {
        glitchOverlay.classList.add('active');
        setTimeout(() => glitchOverlay.classList.remove('active'), 100);
    }
}
setInterval(randomGlitch, 30000);

// === OTOMATIK TEMA (GECE/GÜNDÜZ) ===
function autoTheme() {
    const hour = new Date().getHours();
    if ((hour >= 22 || hour < 6) && !body.classList.contains('light-theme')) {
        // Gece vakti, koyu tema zaten aktif
    } else if (hour >= 6 && hour < 22 && body.classList.contains('light-theme')) {
        // Gündüz vakti, açık tema zaten aktif
    }
}
autoTheme();

// === PARÇACIK SİSTEMİ ===
const particleContainer = document.getElementById('particleContainer');
const particleBtn = document.getElementById('particleBtn');
console.log('✨ Parçacık elementleri:', { particleContainer, particleBtn });

let particleType = 'rain'; // 'rain', 'stars', 'snow'
let particleInterval;

function createParticle(type) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    
    if (type === 'stars') {
        particle.classList.add('star');
        particle.style.left = Math.random() * 100 + 'vw';
        particle.style.animationDuration = (Math.random() * 3 + 2) + 's';
        particle.style.animationDelay = Math.random() * 2 + 's';
    } else if (type === 'snow') {
        particle.classList.add('snowflake');
        particle.textContent = ['❄', '❅', '❆'][Math.floor(Math.random() * 3)];
        particle.style.left = Math.random() * 100 + 'vw';
        particle.style.animationDuration = (Math.random() * 5 + 5) + 's';
        particle.style.animationDelay = Math.random() * 3 + 's';
        particle.style.fontSize = (Math.random() * 15 + 10) + 'px';
    }
    
    particleContainer.appendChild(particle);
    
    setTimeout(() => {
        particle.remove();
    }, 15000);
}

function startParticles(type) {
    stopParticles();
    particleType = type;
    
    if (type === 'stars' || type === 'snow') {
        // Mobilde daha az parçacık (performans için)
        const particleCount = isMobile || isSmallScreen ? 15 : 30;
        const particleDelay = isMobile || isSmallScreen ? 500 : 300;
        
        // İlk batch
        for (let i = 0; i < particleCount; i++) {
            setTimeout(() => createParticle(type), i * 100);
        }
        // Sürekli oluştur
        particleInterval = setInterval(() => createParticle(type), particleDelay);
    }
}

function stopParticles() {
    clearInterval(particleInterval);
    if (particleContainer) {
        particleContainer.innerHTML = '';
    }
}

if (particleBtn) {
    console.log('🎯 Parçacık butonu bulundu, event listener ekleniyor...');
    particleBtn.addEventListener('click', () => {
        console.log('🖱️ Parçacık butonuna tıklandı! Mevcut tip:', particleType);
        if (particleType === 'rain') {
            startParticles('stars');
            particleBtn.textContent = '⭐';
            particleBtn.classList.add('active');
            console.log('⭐ Yıldızlar başlatıldı');
        } else if (particleType === 'stars') {
            startParticles('snow');
            particleBtn.textContent = '❄️';
            console.log('❄️ Kar başlatıldı');
        } else if (particleType === 'snow') {
            stopParticles();
            particleType = 'rain';
            particleBtn.textContent = '✨';
            particleBtn.classList.remove('active');
            console.log('🛑 Parçacıklar durduruldu');
        }
    });
} else {
    console.error('❌ particleBtn elementi bulunamadı!');
}

// === 3D UZAY SAHNESİ (THREE.JS) ===
const spaceCanvas = document.getElementById('spaceCanvas');
const spaceBtn = document.getElementById('spaceBtn');
let scene, camera, renderer, stars, planet;
let spaceActive = false;

function initSpace() {
    // Sahne oluştur
    scene = new THREE.Scene();
    camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    
    // Mobilde performans optimizasyonu
    const rendererOptions = {
        canvas: spaceCanvas,
        alpha: true,
        antialias: !(isMobile || isSmallScreen), // Mobilde antialiasing kapat
        powerPreference: isMobile ? 'low-power' : 'high-performance'
    };
    
    renderer = new THREE.WebGLRenderer(rendererOptions);
    renderer.setSize(window.innerWidth, window.innerHeight);
    
    // Mobilde pixel ratio'yu sınırla (performans)
    const pixelRatio = isMobile ? Math.min(window.devicePixelRatio, 2) : window.devicePixelRatio;
    renderer.setPixelRatio(pixelRatio);
    
    camera.position.z = 5;
    
    // Yıldızlar oluştur - mobilde daha az
    const starCount = isMobile || isSmallScreen ? 3000 : 10000;
    const starGeometry = new THREE.BufferGeometry();
    const starMaterial = new THREE.PointsMaterial({ 
        color: 0xffffff, 
        size: isMobile ? 0.08 : 0.05 
    });
    
    const starVertices = [];
    for (let i = 0; i < starCount; i++) {
        const x = (Math.random() - 0.5) * 2000;
        const y = (Math.random() - 0.5) * 2000;
        const z = (Math.random() - 0.5) * 2000;
        starVertices.push(x, y, z);
    }
    
    starGeometry.setAttribute('position', new THREE.Float32BufferAttribute(starVertices, 3));
    stars = new THREE.Points(starGeometry, starMaterial);
    scene.add(stars);
    
    // Gezegen oluştur
    const planetGeometry = new THREE.SphereGeometry(1, 32, 32);
    const planetMaterial = new THREE.MeshBasicMaterial({
        color: 0xff0000,
        wireframe: true
    });
    planet = new THREE.Mesh(planetGeometry, planetMaterial);
    scene.add(planet);
    
    // Mouse/Touch hareketi
    let mouseX = 0, mouseY = 0;
    
    // Desktop - mouse
    document.addEventListener('mousemove', (e) => {
        if (spaceActive) {
            mouseX = (e.clientX / window.innerWidth) * 2 - 1;
            mouseY = -(e.clientY / window.innerHeight) * 2 + 1;
        }
    });
    
    // Mobil - touch
    document.addEventListener('touchmove', (e) => {
        if (spaceActive && e.touches[0]) {
            mouseX = (e.touches[0].clientX / window.innerWidth) * 2 - 1;
            mouseY = -(e.touches[0].clientY / window.innerHeight) * 2 + 1;
        }
    }, { passive: true });
    
    // Animasyon döngüsü
    function animate() {
        requestAnimationFrame(animate);
        
        if (spaceActive) {
            stars.rotation.y += 0.0002;
            stars.rotation.x += 0.0001;
            
            planet.rotation.y += 0.005;
            planet.rotation.x += 0.002;
            
            camera.position.x += (mouseX * 2 - camera.position.x) * 0.05;
            camera.position.y += (mouseY * 2 - camera.position.y) * 0.05;
            camera.lookAt(scene.position);
            
            renderer.render(scene, camera);
        }
    }
    animate();
    
    // Responsive
    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    });
}

// Three.js yüklendikten sonra başlat
if (spaceCanvas && spaceBtn) {
    if (typeof THREE !== 'undefined') {
        initSpace();
    } else {
        // Three.js yüklenene kadar bekle
        const waitForThree = setInterval(() => {
            if (typeof THREE !== 'undefined') {
                initSpace();
                clearInterval(waitForThree);
            }
        }, 100);
    }

    spaceBtn.addEventListener('click', () => {
        spaceActive = !spaceActive;
        
        if (spaceActive) {
            spaceCanvas.classList.add('active');
            spaceBtn.classList.add('active');
            spaceBtn.textContent = '🌍';
            document.body.style.background = 'transparent';
        } else {
            spaceCanvas.classList.remove('active');
            spaceBtn.classList.remove('active');
            spaceBtn.textContent = '🌌';
            document.body.style.background = '';
        }
    });
}

// === MOBİL OPTİMİZASYONLARI ===
if (isMobile) {
    // Bounce scroll'u engelle (iOS)
    document.body.addEventListener('touchmove', (e) => {
        if (e.target === document.body) {
            e.preventDefault();
        }
    }, { passive: false });
    
    // Viewport height fix (iOS Safari için)
    const setVH = () => {
        const vh = window.innerHeight * 0.01;
        document.documentElement.style.setProperty('--vh', `${vh}px`);
    };
    setVH();
    window.addEventListener('resize', setVH);
    
    // Yağmur efektini mobilde azalt
    if (typeof createRain === 'function') {
        // Mevcut yağmur efektini durdur, daha hafif versiyonu başlat
    }
    
    console.log('📱 Mobil mod aktif - Performans optimizasyonları uygulandı');
}

// === PERFORMANS MONİTÖRÜ ===
let fps = 0;
let lastTime = performance.now();

function checkPerformance() {
    const currentTime = performance.now();
    fps = Math.round(1000 / (currentTime - lastTime));
    lastTime = currentTime;
    
    // FPS düşükse parçacıkları azalt
    if (fps < 30 && particleType !== 'rain') {
        console.warn('⚠️ Düşük FPS tespit edildi, parçacıklar optimize ediliyor...');
        const particles = document.querySelectorAll('.particle');
        particles.forEach((p, i) => {
            if (i % 2 === 0) p.remove(); // Her 2'den birini sil
        });
    }
    
    requestAnimationFrame(checkPerformance);
}

if (isMobile) {
    checkPerformance();
}

// === SAYFA YÜKLENME ANİMASYONU ===
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 1s ease';
        document.body.style.opacity = '1';
    }, 100);
    
    // Mobil için uyarı göster
    if (isMobile && isSmallScreen) {
        console.log('📱 Mobil cihaz tespit edildi');
        console.log('💡 İpucu: Daha iyi deneyim için tam ekran modunu deneyin!');
    }
});

console.log('✅ Script başarıyla yüklendi!');

}); // DOMContentLoaded sonu