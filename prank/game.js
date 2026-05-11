// =============================================
//  FLOPPY DOST — Game Engine v3.0 (Production)
// =============================================
// ---------- NOTIFICATIONS ----------
function showNotification(title, message, icon = '🔔') {
    const container = document.getElementById('notifContainer');
    if (!container) return;
    
    const toast = document.createElement('div');
    toast.className = 'notif-toast';
    toast.innerHTML = `
        <div class="notif-icon">${icon}</div>
        <div class="notif-body">
            <div class="notif-title">${title}</div>
            <div class="notif-msg">${message}</div>
        </div>
    `;
    
    container.prepend(toast);
    
    // Auto remove after 3 seconds
    setTimeout(() => {
        toast.classList.add('removing');
        toast.addEventListener('animationend', () => toast.remove());
    }, 3000);
}

// ---------- CONFIGURATION ----------
const CONFIG = {
    BASE_W: 360,
    BASE_H: 640,
    GRAVITY: 0.28,
    JUMP: -5.1,
    PIPE_WIDTH: 56,
    PIPE_GAP: 185,
    PIPE_SPEED: 1.8,
    PIPE_INTERVAL: 155,
    SPEED_INCREMENT: 0.10,
    GAP_SHRINK: 2,
    MIN_GAP: 125,
    GROUND_H: 80,
    WEATHER_INTERVAL: 50,
    YOUTUBE: "https://youtube.com/@proofygamerz"
};

// ---------- ROASTS (25+ personalized) ----------
const ROASTS = {
    low: [  // 0-3
        "Moye Moye! 🎶 {name} is done!",
        "{name} bhai, khelna band kar 💀",
        "Tumse Na Ho Payega {name}!",
        "Abey {name}! Itna jaldi out?",
        "{name} ka System Hang Ho Gaya!",
        "Kya Gunda Banega Re {name}?",
        "Arey Deva! {name} ko utha le baba!",
        "Emotional Damage! {name} is finished 💀",
        "Chya Maila {name}! Phir se?",
        "{name} vs Pipe: Pipe wins. Fatality.",
        "{name} ne phone tod diya hoga ab 📱💥",
        "Even auto-aim can't save {name}",
        "{name} said 'ek aur try'... 47 tries ago",
        "Score 0? {name} bhai menu hi best hai tera"
    ],
    mid: [  // 4-15
        "{name} is trying... keyword: trying 😂",
        "Not bad {name}... just kidding, it's bad",
        "{name} showing effort at least!",
        "Gaddari se bach gaya {name}... barely",
        "{name} thinking 'main pro hun' 🤡",
        "Respectable score... for a noob. Right {name}?",
        "{name} ka haath kaanp raha tha kya?",
        "{name} scored {score}... party kab de raha?",
        "Almost decent {name}! Almost."
    ],
    high: [ // 16+
        "{name} is actually good? 🤯",
        "Respect to {name}! Still funny tho 😂",
        "{name} ne mehnat ki hai bhai!",
        "Ok {name}, we see you! 👀🔥",
        "{name} coaching dega kya? 🙏",
        "Legend {name} with {score} score! Screenshot lo!",
        "{name} unlocked God Mode? Kaise?"
    ]
};

const RANKS = [
    { min: 0,   label: "Noob",          emoji: "🥚" },
    { min: 5,   label: "Beginner",       emoji: "🐣" },
    { min: 15,  label: "Rookie",         emoji: "🐥" },
    { min: 30,  label: "Player",         emoji: "🎮" },
    { min: 60,  label: "Skilled",        emoji: "⭐" },
    { min: 100, label: "Pro",            emoji: "🔥" },
    { min: 150, label: "Expert",         emoji: "💎" },
    { min: 250, label: "Meme Lord",      emoji: "👑" },
    { min: 400, label: "Roast King",     emoji: "💀" },
    { min: 600, label: "Legend",         emoji: "🌟" },
    { min: 850, label: "God Mode",       emoji: "🏆" },
    { min: 1200,label: "Mythic",         emoji: "🔱" },
    { min: 2000,label: "Immortal",       emoji: "👽" }
];

// ---------- SKINS ----------
const SKINS = [
    { id: 'none',     name: 'Default',     emoji: '🐵', price: 0,    desc: 'Classic look',   rarity: 'common' },
    { id: 'clown',    name: 'Clown',       emoji: '🤡', price: 50,   desc: 'Honk honk',      rarity: 'common' },
    { id: 'party',    name: 'Party Hat',   emoji: '🥳', price: 80,   desc: 'Party time!',    rarity: 'common' },
    { id: 'pirate',   name: 'Pirate',      emoji: '🏴‍☠️', price: 150,  desc: 'Arrr!',          rarity: 'rare' },
    { id: 'glasses',  name: 'Cool Shades', emoji: '😎', price: 200,  desc: 'Too cool',       rarity: 'rare' },
    { id: 'devil',    name: 'Devil',       emoji: '😈', price: 300,  desc: 'Evil mode',      rarity: 'rare' },
    { id: 'crown',    name: 'Crown',       emoji: '👑', price: 750,  desc: 'Royal vibes',    rarity: 'epic' },
    { id: 'angel',    name: 'Angel',       emoji: '😇', price: 800,  desc: 'Holy flyer',     rarity: 'epic' },
    { id: 'ninja',    name: 'Ninja',       emoji: '🥷', price: 1500, desc: 'Silent flap',    rarity: 'legendary' },
];

// ---------- TRAILS ----------
const TRAILS = [
    { id: 'none',     name: 'No Trail',    emoji: '💨', price: 0,    desc: 'Clean & simple', rarity: 'common' },
    { id: 'fire',     name: 'Fire Dash',   emoji: '🔥', price: 250,  desc: 'Leaves a burning trail', rarity: 'rare' },
    { id: 'matrix',   name: 'Digital',     emoji: '🟩', price: 350,  desc: 'Glitch in the matrix', rarity: 'rare' },
    { id: 'rainbow',  name: 'Rainbow',     emoji: '🌈', price: 900,  desc: 'Nyan style', rarity: 'epic' },
    { id: 'neon',     name: 'Neon Glow',   emoji: '✨', price: 2000, desc: 'Pulsing neon aura', rarity: 'legendary' }
];

// ---------- BACKGROUNDS ----------
const BACKGROUNDS = [
    { id: 'default',  name: 'Deep Space',  emoji: '🌌', price: 0,    desc: 'Classic void', rarity: 'common' },
    { id: 'sunset',   name: 'Vaporwave',   emoji: '🌅', price: 400,  desc: 'Retro synthwave sunset', rarity: 'rare' },
    { id: 'neoncity', name: 'Neon City',   emoji: '🌃', price: 850,  desc: 'Cyberpunk nights', rarity: 'epic' },
    { id: 'hell',     name: 'Underworld',  emoji: '🌋', price: 1800, desc: 'Fiery depths', rarity: 'legendary' }
];

// ---------- PILLARS ----------
const PILLARS = [
    { id: 'default',  name: 'Classic',     emoji: '🟩', price: 0,    desc: 'Green pipes', rarity: 'common' },
    { id: 'cactus',   name: 'Cactus',      emoji: '🌵', price: 300,  desc: 'Prickly desert', rarity: 'rare' },
    { id: 'neon',     name: 'Neon Blue',   emoji: '🟦', price: 350,  desc: 'Glowing sci-fi pipes', rarity: 'rare' },
    { id: 'gold',     name: 'Solid Gold',  emoji: '🟨', price: 750,  desc: 'Bling bling', rarity: 'epic' },
    { id: 'icepipe',  name: 'Frozen',      emoji: '❄️', price: 800,  desc: 'Cold as ice', rarity: 'epic' },
    { id: 'firepipe', name: 'Hellfire',    emoji: '🔥', price: 1200, desc: 'Burning hot', rarity: 'legendary' },
    { id: 'lava',     name: 'Lava Rock',   emoji: '🟥', price: 1500, desc: 'Dangerous hot pipes', rarity: 'legendary' }
];

let equippedSkin = 'none';
let equippedTrail = 'none';
let equippedBg = 'default';
let equippedPillar = 'default';

let playerCoins = 0;

let unlockedSkins = ['none'];
let unlockedTrails = ['none'];
let unlockedBgs = ['default'];
let unlockedPillars = ['default'];

const DAILY_REWARDS = [10, 15, 25, 35, 50, 75, 100]; // 7-day cycle

function loadStoreData() {
    if (currentUser) {
        const data = getUserData(currentUser) || {};
        playerCoins = data.coins || 0;
        unlockedSkins = data.unlockedSkins || ['none'];
        unlockedTrails = data.unlockedTrails || ['none'];
        unlockedBgs = data.unlockedBgs || ['default'];
        unlockedPillars = data.unlockedPillars || ['default'];
        
        equippedSkin = data.equippedSkin || 'none';
        equippedTrail = data.equippedTrail || 'none';
        equippedBg = data.equippedBg || 'default';
        equippedPillar = data.equippedPillar || 'default';
    } else {
        playerCoins = parseInt(localStorage.getItem('floppyDostCoins') || '0');
        unlockedSkins = JSON.parse(localStorage.getItem('floppyDostSkins') || '["none"]');
        unlockedTrails = JSON.parse(localStorage.getItem('floppyDostTrails') || '["none"]');
        unlockedBgs = JSON.parse(localStorage.getItem('floppyDostBgs') || '["default"]');
        unlockedPillars = JSON.parse(localStorage.getItem('floppyDostPillars') || '["default"]');
        
        equippedSkin = localStorage.getItem('floppyDostEqSkin') || 'none';
        equippedTrail = localStorage.getItem('floppyDostEqTrail') || 'none';
        equippedBg = localStorage.getItem('floppyDostEqBg') || 'default';
        equippedPillar = localStorage.getItem('floppyDostEqPillar') || 'default';
    }
    

    
    updateCoinDisplay();
}

function saveStoreData() {
    if (currentUser) {
        const data = getUserData(currentUser) || {};
        data.coins = playerCoins;
        data.unlockedSkins = unlockedSkins;
        data.unlockedTrails = unlockedTrails;
        data.unlockedBgs = unlockedBgs;
        data.unlockedPillars = unlockedPillars;
        
        data.equippedSkin = equippedSkin;
        data.equippedTrail = equippedTrail;
        data.equippedBg = equippedBg;
        data.equippedPillar = equippedPillar;
        
        saveUserData(currentUser, data);
    } else {
        localStorage.setItem('floppyDostCoins', String(playerCoins));
        localStorage.setItem('floppyDostSkins', JSON.stringify(unlockedSkins));
        localStorage.setItem('floppyDostTrails', JSON.stringify(unlockedTrails));
        localStorage.setItem('floppyDostBgs', JSON.stringify(unlockedBgs));
        localStorage.setItem('floppyDostPillars', JSON.stringify(unlockedPillars));
        
        localStorage.setItem('floppyDostEqSkin', equippedSkin);
        localStorage.setItem('floppyDostEqTrail', equippedTrail);
        localStorage.setItem('floppyDostEqBg', equippedBg);
        localStorage.setItem('floppyDostEqPillar', equippedPillar);
    }

}

function updateCoinDisplay() {
    const el = document.getElementById('coinCount');
    if (el) el.textContent = playerCoins;
    const walletEl = document.getElementById('walletCoinCount');
    if (walletEl) walletEl.textContent = playerCoins;
}

// Draw skin accessory on the bird
function drawSkinAccessory(ctx, x, y, w, h) {
    if (equippedSkin === 'none') return;
    ctx.save();
    switch (equippedSkin) {
        case 'crown':
            ctx.fillStyle = '#f5a623';
            ctx.beginPath();
            ctx.moveTo(x + 4, y - 2);
            ctx.lineTo(x + 10, y - 14);
            ctx.lineTo(x + w/2 - 4, y - 6);
            ctx.lineTo(x + w/2, y - 16);
            ctx.lineTo(x + w/2 + 4, y - 6);
            ctx.lineTo(x + w - 10, y - 14);
            ctx.lineTo(x + w - 4, y - 2);
            ctx.closePath();
            ctx.fill();
            ctx.strokeStyle = '#c68b17';
            ctx.lineWidth = 1;
            ctx.stroke();
            break;
        case 'glasses':
            ctx.strokeStyle = '#222';
            ctx.lineWidth = 2.5;
            ctx.beginPath();
            ctx.ellipse(x + w/2 - 10, y + h/2 - 4, 9, 7, 0, 0, Math.PI * 2);
            ctx.stroke();
            ctx.beginPath();
            ctx.ellipse(x + w/2 + 10, y + h/2 - 4, 9, 7, 0, 0, Math.PI * 2);
            ctx.stroke();
            ctx.beginPath();
            ctx.moveTo(x + w/2 - 1, y + h/2 - 4);
            ctx.lineTo(x + w/2 + 1, y + h/2 - 4);
            ctx.stroke();
            // Tinted lenses
            ctx.fillStyle = 'rgba(50,50,50,0.3)';
            ctx.beginPath();
            ctx.ellipse(x + w/2 - 10, y + h/2 - 4, 8, 6, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.beginPath();
            ctx.ellipse(x + w/2 + 10, y + h/2 - 4, 8, 6, 0, 0, Math.PI * 2);
            ctx.fill();
            break;
        case 'party':
            ctx.fillStyle = '#ff6b8a';
            ctx.beginPath();
            ctx.moveTo(x + w/2, y - 18);
            ctx.lineTo(x + w/2 - 12, y + 2);
            ctx.lineTo(x + w/2 + 12, y + 2);
            ctx.closePath();
            ctx.fill();
            ctx.fillStyle = '#f5a623';
            ctx.beginPath();
            ctx.arc(x + w/2, y - 18, 3, 0, Math.PI * 2);
            ctx.fill();
            break;
        case 'devil':
            ctx.fillStyle = '#dc3545';
            // Left horn
            ctx.beginPath();
            ctx.moveTo(x + 6, y + 2);
            ctx.lineTo(x - 2, y - 16);
            ctx.lineTo(x + 16, y + 2);
            ctx.closePath();
            ctx.fill();
            // Right horn
            ctx.beginPath();
            ctx.moveTo(x + w - 6, y + 2);
            ctx.lineTo(x + w + 2, y - 16);
            ctx.lineTo(x + w - 16, y + 2);
            ctx.closePath();
            ctx.fill();
            break;
        case 'angel':
            ctx.strokeStyle = '#f5e642';
            ctx.lineWidth = 2;
            ctx.shadowColor = '#f5e642';
            ctx.shadowBlur = 6;
            ctx.beginPath();
            ctx.ellipse(x + w/2, y - 10, 16, 5, 0, 0, Math.PI * 2);
            ctx.stroke();
            break;
        case 'ninja':
            ctx.fillStyle = '#333';
            ctx.fillRect(x + 2, y + h/2 - 8, w - 4, 12);
            ctx.fillStyle = '#fff';
            ctx.beginPath();
            ctx.ellipse(x + w/2 - 8, y + h/2 - 2, 5, 3, -0.2, 0, Math.PI * 2);
            ctx.fill();
            ctx.beginPath();
            ctx.ellipse(x + w/2 + 8, y + h/2 - 2, 5, 3, 0.2, 0, Math.PI * 2);
            ctx.fill();
            break;
        case 'pirate':
            ctx.fillStyle = '#222';
            ctx.beginPath();
            ctx.arc(x + w/2 + 8, y + h/2 - 2, 7, 0, Math.PI * 2);
            ctx.fill();
            ctx.strokeStyle = '#555';
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.moveTo(x + 2, y + h/2 - 2);
            ctx.lineTo(x + w - 2, y + h/2 - 2);
            ctx.stroke();
            break;
        case 'clown':
            ctx.fillStyle = '#ff0000';
            ctx.beginPath();
            ctx.arc(x + w/2, y + h/2 + 6, 6, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#ff3333';
            ctx.beginPath();
            ctx.arc(x + w/2, y + h/2 + 6, 4, 0, Math.PI * 2);
            ctx.fill();
            break;
    }
    ctx.restore();
}

// Daily reward check
function getDailyData() {
    if (currentUser) {
        const data = getUserData(currentUser) || {};
        return data.daily || { streak: 0, lastClaim: null };
    }
    return JSON.parse(localStorage.getItem('floppyDostDaily') || '{"streak":0,"lastClaim":null}');
}

function saveDailyData(daily) {
    if (currentUser) {
        const data = getUserData(currentUser) || {};
        data.daily = daily;
        saveUserData(currentUser, data);
    } else {
        localStorage.setItem('floppyDostDaily', JSON.stringify(daily));
    }
}

function getTodayStr() {
    const d = new Date();
    d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
    return d.toISOString().split('T')[0];
}

function checkStreak(daily) {
    if (!daily.lastClaim) return;
    const today = new Date(getTodayStr());
    const lastClaim = new Date(daily.lastClaim);
    const diffTime = Math.abs(today - lastClaim);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    if (diffDays > 1) {
        daily.streak = 0; // missed a day, reset streak
    }
}

function canClaimToday() {
    const daily = getDailyData();
    checkStreak(daily);
    return daily.lastClaim !== getTodayStr();
}

function getTodayReward() {
    const daily = getDailyData();
    const day = daily.streak % DAILY_REWARDS.length;
    return DAILY_REWARDS[day];
}

// ---------- AUDIO ----------
// Legacy bgMusic reference kept as proxy for backward compat
const bgMusic = { pause(){GameMusic.pause()}, play(){GameMusic.resume()}, get volume(){return GameMusic.volume}, set volume(v){GameMusic.volume=v; GameMusic.setVolume(v)}, currentTime: 0 };

const failSound = new Audio('assets/out.mp4');
failSound.volume = 1.0;

// ---------- GAME MUSIC SYSTEM ----------
const GAME_TRACKS = [
    { id:'default', name:'Default Music', file:'assets/bgmusic.mpeg', startTime:0, endTime:0, emoji:'🎧' },
    { id:'ilahi', name:'Ilahi', file:'music/illahi.mpeg', startTime:36, endTime:70, emoji:'✨' },
    { id:'kalachashma', name:'Kala Chashma', file:'music/kala chasma.mpeg', startTime:0, endTime:0, emoji:'🕶️' },
    { id:'badtameezdil', name:'Badtameez Dil', file:'music/badtmeez dil.mpeg', startTime:10, endTime:40, emoji:'💃' },
    { id:'tunuktunuk', name:'Tunak Tunak Tun', file:'music/tunuk tunuk.mpeg', startTime:28, endTime:48, emoji:'🎺' },
    { id:'lungidance', name:'Lungi Dance', file:'music/lungi dance.mpeg', startTime:10, endTime:40, emoji:'🕺' },
];
const MIXED_FLOW_ORDER = ['ilahi','kalachashma','badtameezdil','tunuktunuk','lungidance'];
const CUSTOM_MUSIC_COST = 50;

const GameMusic = {
    selectedMode: 'default', // track id, 'mixed', 'custom', 'sfxonly'
    mixedIndex: 0,
    audioElements: {},
    customAudio: null,
    customStartTime: 0,
    customEndTime: 30,
    customLoaded: false,
    volume: 0.5,
    isPlaying: false,
    loopInterval: null,
    currentAudioEl: null,

    init() {
        for (const t of GAME_TRACKS) {
            const a = new Audio();
            a.preload = 'metadata';
            a.src = t.file;
            a.volume = this.volume;
            this.audioElements[t.id] = a;
        }
    },

    getTrack(id) { return GAME_TRACKS.find(t => t.id === id); },

    setVolume(v) {
        this.volume = v;
        for (const k in this.audioElements) this.audioElements[k].volume = v;
        if (this.customAudio) this.customAudio.volume = v;
    },

    stopAll() {
        this.isPlaying = false;
        if (this.loopInterval) { clearInterval(this.loopInterval); this.loopInterval = null; }
        for (const k in this.audioElements) { try { this.audioElements[k].pause(); } catch(e){} }
        if (this.customAudio) { try { this.customAudio.pause(); } catch(e){} }
        this.currentAudioEl = null;
        this._updateNowPlaying(false);
    },

    play() {
        if (isMuted || this.selectedMode === 'sfxonly') {
            this._updateNowPlaying(false);
            return;
        }
        this.stopAll();
        this.isPlaying = true;

        if (this.selectedMode === 'mixed') {
            this.mixedIndex = 0;
            this._playMixedTrack();
        } else if (this.selectedMode === 'custom') {
            this._playCustom();
        } else {
            this._playSingleTrack(this.selectedMode);
        }
    },

    _playSingleTrack(trackId) {
        const track = this.getTrack(trackId);
        if (!track) return;
        const audio = this.audioElements[trackId];
        if (!audio) return;
        audio.currentTime = track.startTime || 0;
        audio.volume = this.volume;
        this.currentAudioEl = audio;
        try { audio.play().catch(()=>{}); } catch(e){}

        this._updateNowPlaying(true, track.name);
        this._startLoopCheck(audio, track.startTime || 0, track.endTime || 0);
    },

    _playMixedTrack() {
        const trackId = MIXED_FLOW_ORDER[this.mixedIndex % MIXED_FLOW_ORDER.length];
        const track = this.getTrack(trackId);
        if (!track) return;
        const audio = this.audioElements[trackId];
        if (!audio) return;
        audio.currentTime = track.startTime || 0;
        audio.volume = this.volume;
        this.currentAudioEl = audio;
        try { audio.play().catch(()=>{}); } catch(e){}

        this._updateNowPlaying(true, track.name + ' 🔀');
        // When this segment ends, move to next
        const endTime = track.endTime > 0 ? track.endTime : 9999;
        if (this.loopInterval) clearInterval(this.loopInterval);
        this.loopInterval = setInterval(() => {
            if (!this.isPlaying) return;
            if (audio.currentTime >= endTime || audio.ended) {
                audio.pause();
                this.mixedIndex++;
                this._playMixedTrack();
            }
        }, 200);
    },

    _playCustom() {
        if (!this.customAudio || !this.customLoaded) return;
        this.customAudio.currentTime = this.customStartTime || 0;
        this.customAudio.volume = this.volume;
        this.currentAudioEl = this.customAudio;
        try { this.customAudio.play().catch(()=>{}); } catch(e){}
        this._updateNowPlaying(true, 'Custom 🎧');
        this._startLoopCheck(this.customAudio, this.customStartTime, this.customEndTime);
    },

    _startLoopCheck(audio, startTime, endTime) {
        if (this.loopInterval) clearInterval(this.loopInterval);
        if (!endTime || endTime <= startTime) {
            // No crop, just loop naturally
            audio.loop = true;
            return;
        }
        audio.loop = false;
        this.loopInterval = setInterval(() => {
            if (!this.isPlaying) return;
            if (audio.currentTime >= endTime || audio.ended) {
                audio.currentTime = startTime;
                try { audio.play().catch(()=>{}); } catch(e){}
            }
        }, 150);
    },

    pause() {
        this.isPlaying = false;
        if (this.currentAudioEl) { try { this.currentAudioEl.pause(); } catch(e){} }
        this._updateNowPlaying(false);
    },

    resume() {
        if (isMuted || this.selectedMode === 'sfxonly') return;
        if (this.currentAudioEl) {
            this.isPlaying = true;
            try { this.currentAudioEl.play().catch(()=>{}); } catch(e){}
            const trackName = this._getCurrentTrackName();
            this._updateNowPlaying(true, trackName);
        } else {
            this.play();
        }
    },

    togglePlayPause() {
        if (this.isPlaying) { this.pause(); }
        else { this.resume(); }
    },

    skipNext() {
        if (this.selectedMode === 'mixed') {
            if (this.currentAudioEl) this.currentAudioEl.pause();
            this.mixedIndex++;
            this._playMixedTrack();
        } else {
            // Cycle through tracks
            const idx = GAME_TRACKS.findIndex(t => t.id === this.selectedMode);
            if (idx >= 0) {
                const nextIdx = (idx + 1) % GAME_TRACKS.length;
                this.selectedMode = GAME_TRACKS[nextIdx].id;
                this.stopAll();
                this.isPlaying = true;
                this._playSingleTrack(this.selectedMode);
            }
        }
    },

    skipPrev() {
        if (this.selectedMode === 'mixed') {
            if (this.currentAudioEl) this.currentAudioEl.pause();
            this.mixedIndex = Math.max(0, this.mixedIndex - 1);
            this._playMixedTrack();
        } else {
            const idx = GAME_TRACKS.findIndex(t => t.id === this.selectedMode);
            if (idx >= 0) {
                const prevIdx = (idx - 1 + GAME_TRACKS.length) % GAME_TRACKS.length;
                this.selectedMode = GAME_TRACKS[prevIdx].id;
                this.stopAll();
                this.isPlaying = true;
                this._playSingleTrack(this.selectedMode);
            }
        }
    },

    _getCurrentTrackName() {
        if (this.selectedMode === 'mixed') {
            const id = MIXED_FLOW_ORDER[this.mixedIndex % MIXED_FLOW_ORDER.length];
            const t = this.getTrack(id);
            return (t ? t.name : 'Mixed') + ' 🔀';
        }
        if (this.selectedMode === 'custom') return 'Custom 🎧';
        const t = this.getTrack(this.selectedMode);
        return t ? t.name : '';
    },

    _updateNowPlaying(playing, trackName) {
        const bar = document.getElementById('nowPlayingBar');
        const nameEl = document.getElementById('npTrackName');
        const eq = document.getElementById('npEq');
        const ppBtn = document.getElementById('npPlayPauseBtn');
        if (!bar) return;
        if (playing && trackName) {
            bar.classList.add('active');
            if (nameEl) nameEl.textContent = trackName;
            if (eq) eq.classList.remove('paused');
            if (ppBtn) ppBtn.textContent = '⏸';
        } else if (this.selectedMode !== 'sfxonly' && this.currentAudioEl) {
            // Paused state
            bar.classList.add('active');
            if (eq) eq.classList.add('paused');
            if (ppBtn) ppBtn.textContent = '▶';
        } else {
            bar.classList.remove('active');
        }
    },

    loadCustomAudio(file) {
        return new Promise((resolve) => {
            const url = URL.createObjectURL(file);
            this.customAudio = new Audio(url);
            this.customAudio.preload = 'metadata';
            this.customAudio.volume = this.volume;
            this.customAudio.addEventListener('loadedmetadata', () => {
                this.customLoaded = true;
                this.customEndTime = Math.min(this.customAudio.duration, 60);
                resolve(this.customAudio.duration);
            });
            this.customAudio.addEventListener('error', () => { resolve(0); });
        });
    }
};
GameMusic.init();

// Simple synth beep for flap
let audioCtx = null;
let isMuted = false;
function playFlap() {
    if (isMuted) return;
    try {
        if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        if (audioCtx.state === 'suspended') audioCtx.resume();
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'sine';
        osc.frequency.value = 480;
        gain.gain.value = 0.04 * (gameSettings.sfxVolume / 100);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start();
        osc.stop(audioCtx.currentTime + 0.06);
    } catch (e) {}
}

function playScore() {
    if (isMuted) return;
    try {
        if (!audioCtx) return;
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'sine';
        osc.frequency.value = 660;
        gain.gain.value = 0.04 * (gameSettings.sfxVolume / 100);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start();
        osc.stop(audioCtx.currentTime + 0.08);
    } catch (e) {}
}

// ---------- AMBIENT MUSIC SYSTEM ----------
let ambientPlaying = false;
let ambientNodes = [];
let currentMood = 'chill';


const MUSIC_MOODS = {
    chill: {
        notes: [130.81, 164.81, 196.00, 246.94, 329.63], // Cmaj7
        type: 'sine', volume: 0.06, lfoSpeed: 0.15, detune: 1.003
    },
    lofi: {
        notes: [146.83, 174.61, 220.00, 261.63, 349.23], // Dm7
        type: 'triangle', volume: 0.045, lfoSpeed: 0.1, detune: 1.005
    },
    dreamy: {
        notes: [123.47, 155.56, 185.00, 233.08, 311.13], // B maj7
        type: 'sine', volume: 0.05, lfoSpeed: 0.08, detune: 1.004
    },
    rain: {
        notes: [110.00, 138.59, 164.81, 207.65, 277.18], // Am7
        type: 'sine', volume: 0.04, lfoSpeed: 0.2, detune: 1.006
    },
    retro: {
        notes: [261.63, 329.63, 392.00, 523.25, 659.26], // C major high
        type: 'square', volume: 0.025, lfoSpeed: 0.3, detune: 1.002
    },
    epic: {
        notes: [82.41, 110.00, 146.83, 164.81, 220.00], // Em power
        type: 'sawtooth', volume: 0.03, lfoSpeed: 0.05, detune: 1.008
    },
    jazz: {
        notes: [146.83, 185.00, 220.00, 277.18, 349.23], // Dm9
        type: 'sine', volume: 0.05, lfoSpeed: 0.12, detune: 1.003
    }
};

function startAmbient(mood) {
    if (ambientPlaying) stopAmbientImmediate();
    if (isMuted) return;
    if (mood) currentMood = mood;
    try {
        if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        if (audioCtx.state === 'suspended') audioCtx.resume();
        ambientPlaying = true;

        const m = MUSIC_MOODS[currentMood];
        const masterGain = audioCtx.createGain();
        masterGain.gain.setValueAtTime(0, audioCtx.currentTime);
        masterGain.gain.linearRampToValueAtTime(m.volume, audioCtx.currentTime + 2);
        masterGain.connect(audioCtx.destination);

        for (const freq of m.notes) {
            const osc = audioCtx.createOscillator();
            osc.type = m.type;
            osc.frequency.value = freq;

            const osc2 = audioCtx.createOscillator();
            osc2.type = m.type;
            osc2.frequency.value = freq * m.detune;

            const lfo = audioCtx.createOscillator();
            lfo.type = 'sine';
            lfo.frequency.value = m.lfoSpeed + Math.random() * 0.1;
            const lfoGain = audioCtx.createGain();
            lfoGain.gain.value = freq * 0.004;
            lfo.connect(lfoGain);
            lfoGain.connect(osc.frequency);

            const noteGain = audioCtx.createGain();
            noteGain.gain.value = 0.5;
            osc.connect(noteGain);
            osc2.connect(noteGain);
            noteGain.connect(masterGain);

            osc.start(); osc2.start(); lfo.start();
            ambientNodes.push(osc, osc2, lfo, noteGain);
        }

        // Rain mood: add noise generator
        if (currentMood === 'rain') {
            const bufferSize = audioCtx.sampleRate * 2;
            const noiseBuffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
            const data = noiseBuffer.getChannelData(0);
            for (let i = 0; i < bufferSize; i++) data[i] = (Math.random() * 2 - 1) * 0.3;
            const noise = audioCtx.createBufferSource();
            noise.buffer = noiseBuffer;
            noise.loop = true;
            const noiseFilter = audioCtx.createBiquadFilter();
            noiseFilter.type = 'lowpass';
            noiseFilter.frequency.value = 800;
            const noiseGain = audioCtx.createGain();
            noiseGain.gain.value = 0.015;
            noise.connect(noiseFilter);
            noiseFilter.connect(noiseGain);
            noiseGain.connect(masterGain);
            noise.start();
            ambientNodes.push(noise, noiseFilter, noiseGain);
        }

        ambientNodes.push(masterGain);

        const toggleBtn = document.getElementById('musicToggle');
        if (toggleBtn) { toggleBtn.textContent = '\ud83c\udfb5 Music: On'; toggleBtn.style.borderColor = 'rgba(245,166,35,0.3)'; toggleBtn.style.color = 'var(--gold)'; }
    } catch (e) { ambientPlaying = false; }
}

function stopAmbientImmediate() {
    ambientPlaying = false;
    for (const n of ambientNodes) {
        try { n.stop(); } catch(e) {}
        try { n.disconnect(); } catch(e) {}
    }
    ambientNodes = [];
}

function stopAmbient() {
    if (!ambientPlaying) return;
    const nodesToClean = ambientNodes;
    ambientNodes = [];
    ambientPlaying = false;
    try {
        const master = nodesToClean[nodesToClean.length - 1];
        if (master && master.gain) {
            master.gain.setValueAtTime(master.gain.value, audioCtx.currentTime);
            master.gain.linearRampToValueAtTime(0, audioCtx.currentTime + 0.5);
        }
        setTimeout(() => {
            for (const n of nodesToClean) {
                try { n.stop(); } catch(e) {}
                try { n.disconnect(); } catch(e) {}
            }
        }, 600);
    } catch (e) {}
    const toggleBtn = document.getElementById('musicToggle');
    if (toggleBtn) { toggleBtn.textContent = '\ud83c\udfb5 Music'; toggleBtn.style.borderColor = ''; toggleBtn.style.color = ''; }
}

// ---------- CANVAS ----------
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const wrapper = document.getElementById('game-wrapper');

let scale = 1, dpr = 1;
let canvasH = CONFIG.BASE_H;
let canvasReady = false;

function resizeCanvas() {
    const rect = wrapper.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return; // not laid out yet
    
    let maxDpr = 2;
    let isLow = false;
    try {
        if (typeof gameSettings !== 'undefined' && gameSettings.graphicsQuality) {
            if (gameSettings.graphicsQuality === 'low') { maxDpr = 1; isLow = true; }
            else if (gameSettings.graphicsQuality === 'med') maxDpr = 1.5;
            else if (gameSettings.graphicsQuality === 'high') maxDpr = 3;
        }
    } catch(e) {}
    dpr = Math.min(window.devicePixelRatio || 1, maxDpr);
    
    scale = rect.width / CONFIG.BASE_W;
    canvasH = rect.height / scale;
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.setTransform(dpr * scale, 0, 0, dpr * scale, 0, 0);
    // Disable anti-aliasing for low setting to boost performance
    ctx.imageSmoothingEnabled = !isLow;
    canvasReady = true;
}
window.addEventListener('resize', resizeCanvas);
// Defer initial resize to ensure layout is done
resizeCanvas();
requestAnimationFrame(() => resizeCanvas());

// ---------- PLAYER IMAGE ----------
const playerImg = new Image();
playerImg.src = 'assets/default_face.png';

const logoImg = new Image();
logoImg.src = 'assets/logo.png';

// ---------- STATE ----------
let state = 'LOADING'; // START, MENU, PLAYING, DYING, PAUSED
let score = 0;
let bestScore = 0;
let victimName = 'Dost';
let frames = 0;
let deathTimer = 0;
let shakeTimer = 0;
let shakePower = 0;
let nextWeatherAt = CONFIG.WEATHER_INTERVAL; // next score to change weather
let weather = 'DAY';
let prevWeather = 'DAY';
let weatherTransition = 1.0;
let isNewBest = false;
let countdownActive = false;
let sessionBoxes = 0;
let respawnCost = 100;
let respawnsUsed = 0;
let continueTimerId = null;

// Game mode system
let currentGameMode = 'endless'; // 'endless', 'timeattack', 'reverse', 'drunk'
let modeTimer = 30.0;            // Time Attack countdown
let drunkInverted = false;       // Drunk Mode: are controls currently inverted?
let drunkFlipTimer = 0;          // Drunk Mode: seconds until next flip
const DRUNK_FLIP_INTERVAL = 5;   // Drunk Mode: flip every N seconds
const TIME_ATTACK_DURATION = 30; // Time Attack: seconds

// Combo system
let combo = 0;               // consecutive pipes passed
let comboMultiplier = 1;     // score multiplier
let maxCombo = 0;            // best combo this game
let comboFlash = 0;          // visual flash timer
let sessionPerfects = 0;     // perfects this game

// Score popups
const floatingTexts = [];

// ---------- AUTH SYSTEM ----------
let currentUser = null; // null = guest, string = username

function simpleHash(str) {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
        const c = str.charCodeAt(i);
        hash = ((hash << 5) - hash) + c;
        hash |= 0;
    }
    return hash.toString(36);
}

function getUsers() {
    try { return JSON.parse(localStorage.getItem('floppyDostUsers') || '{}'); } catch(e) { return {}; }
}

function saveUsers(users) {
    localStorage.setItem('floppyDostUsers', JSON.stringify(users));
}

function getUserData(username) {
    const users = getUsers();
    return users[username] || null;
}

function saveUserData(username, data) {
    const users = getUsers();
    users[username] = data;
    saveUsers(users);
    
    // Background sync to Firebase
    if (window.db && username) {
        window.db.ref('users/' + username).set(data).catch(e => console.error("Sync error:", e));
    }
}

function loadUserProgress(username) {
    if (!username) {
        bestScore = parseInt(localStorage.getItem('floppyDostBest') || '0');
        return;
    }
    const data = getUserData(username);
    if (data) {
        bestScore = data.bestScore || 0;
    }
}

function saveUserProgress() {
    if (currentUser) {
        const data = getUserData(currentUser) || {};
        data.bestScore = bestScore;
        data.totalGames = (data.totalGames || 0) + 1;
        data.totalScore = (data.totalScore || 0) + score;
        data.bestCombo = Math.max(data.bestCombo || 0, maxCombo);
        data.perfects = (data.perfects || 0) + sessionPerfects;
        data.lastPlayed = Date.now();
        saveUserData(currentUser, data);
    } else {
        localStorage.setItem('floppyDostBest', String(bestScore));
        // Guest stats
        const gs = JSON.parse(localStorage.getItem('floppyDostGuestStats') || '{}');
        gs.totalGames = (gs.totalGames || 0) + 1;
        gs.totalScore = (gs.totalScore || 0) + score;
        gs.bestCombo = Math.max(gs.bestCombo || 0, maxCombo);
        gs.perfects = (gs.perfects || 0) + sessionPerfects;
        localStorage.setItem('floppyDostGuestStats', JSON.stringify(gs));
    }
}

function loginUser(username) {
    currentUser = username;
    localStorage.setItem('floppyDostCurrentUser', username);
    loadUserProgress(username);
    loadStoreData();
    updateMenuGreeting();
}

function logoutUser() {
    currentUser = null;
    localStorage.removeItem('floppyDostCurrentUser');
    bestScore = 0;
    updateMenuGreeting();
}

function updateMenuGreeting() {
    const greeting = document.getElementById('userGreeting');
    const signOutBtn = document.getElementById('signOutBtn');
    if (currentUser) {
        const tier = getRank(bestScore || 0);
        greeting.innerHTML = `👋 Hey, <strong>${currentUser}</strong><br><span style="font-size:12px;color:rgba(255,255,255,0.6)">${tier.emoji} Rank: ${tier.label}</span>`;
        greeting.style.display = 'block';
        signOutBtn.style.display = 'block';
    } else {
        greeting.style.display = 'none';
        signOutBtn.style.display = 'none';
    }
}

function autoLogin() {
    const saved = localStorage.getItem('floppyDostCurrentUser');
    if (saved) {
        const userData = getUserData(saved);
        if (userData) {
            loginUser(saved);
            return true;
        }
    }
    // Guest: load guest best score
    bestScore = parseInt(localStorage.getItem('floppyDostBest') || '0');
    loadStoreData();
    return false;
}

// ---------- DOM REFS ----------
const dom = {
    load:      document.getElementById('loadScreen'),
    start:     document.getElementById('startScreen'),
    select:    document.getElementById('selectScreen'),
    pause:     document.getElementById('pauseScreen'),
    over:      document.getElementById('overScreen'),
    hud:       document.getElementById('hud'),
    hudScore:  document.getElementById('hudScore'),
    hudCombo:  document.getElementById('hudCombo'),
    countdown: document.getElementById('countdownEl'),
    countNum:  document.getElementById('countNum'),
    roast:     document.getElementById('roastText'),
    finalScore:document.getElementById('finalScore'),
    bestScore: document.getElementById('bestScore'),
    newBest:   document.getElementById('newBestLabel'),
    rank:      document.getElementById('rankBadge'),
    maxComboEl:document.getElementById('maxComboText'),
    nameInput: document.getElementById('victimName'),
    nameError: document.getElementById('nameError'),
    faceZone:  document.getElementById('faceZone'),
    facePreview: document.getElementById('facePreview'),
    credits:   document.getElementById('creditsScreen'),
    auth:      document.getElementById('authScreen'),
    guide:     document.getElementById('guideScreen'),
    stats:     document.getElementById('statsScreen'),
    achieve:   document.getElementById('achievePopup'),
    skins:     document.getElementById('skinsScreen'),
    mode:      document.getElementById('modeScreen'),
    music:     document.getElementById('musicScreen'),
    hudTimer:  document.getElementById('hudTimer'),
    modeBadge: document.getElementById('hudModeBadge'),
    drunkInd:  document.getElementById('drunkIndicator'),
    settings:  document.getElementById('settingsScreen'),
    wallet:    document.getElementById('walletScreen'),
    leaderboard: document.getElementById('leaderboardScreen')
};

function setScreen(name) {
    // Hide all
    [dom.load, dom.start, dom.select, dom.pause, dom.over, dom.countdown, dom.credits, dom.auth, dom.guide, dom.stats, dom.skins, dom.mode, dom.music, dom.settings, dom.wallet, dom.leaderboard].forEach(el => { if(el) el.classList.add('hidden'); });
    dom.hud.classList.add('hidden');
    // Show/hide coin display and corner spin button based on screen
    const hudTop = document.getElementById('topRightHud');
    const hudTopLeft = document.getElementById('topLeftHud');
    if (hudTop) hudTop.style.display = (name === 'playing' || name === 'countdown') ? 'none' : 'flex';
    if (hudTopLeft) hudTopLeft.style.display = (name === 'playing' || name === 'countdown') ? 'none' : 'flex';

    const settingsBtn = document.getElementById('settingsBtn');
    if (settingsBtn) {
        if (name === 'settings') {
            settingsBtn.innerHTML = '⬅️';
            settingsBtn.title = 'Back';
        } else {
            settingsBtn.innerHTML = '⚙️';
            settingsBtn.title = 'Settings';
        }
    }

    // Hide mode-specific HUD elements
    if (dom.modeBadge) dom.modeBadge.classList.remove('active');
    if (dom.hudTimer) dom.hudTimer.classList.remove('active', 'danger');
    if (dom.drunkInd) dom.drunkInd.classList.remove('show');
    // Hide now-playing bar when not in game
    const npBar = document.getElementById('nowPlayingBar');
    if (npBar && name !== 'playing' && name !== 'paused' && name !== 'countdown') npBar.classList.remove('active');

    switch (name) {
        case 'auth':     dom.auth.classList.remove('hidden'); break;
        case 'menu':     dom.start.classList.remove('hidden'); break;
        case 'mode':     dom.mode.classList.remove('hidden'); break;
        case 'select':   dom.select.classList.remove('hidden'); break;
        case 'playing':
            dom.hud.classList.remove('hidden');
            // Show mode badge for non-endless modes
            if (currentGameMode !== 'endless' && dom.modeBadge) {
                const modeLabels = { timeattack: '\u23f3 TIME ATTACK', reverse: '\ud83d\ude43 REVERSE', drunk: '\ud83c\udf7a DRUNK MODE' };
                dom.modeBadge.textContent = modeLabels[currentGameMode] || '';
                dom.modeBadge.classList.add('active');
            }
            // Show timer for time attack
            if (currentGameMode === 'timeattack' && dom.hudTimer) {
                dom.hudTimer.classList.add('active');
            }
            // Add drunk sway effect
            if (currentGameMode === 'drunk') {
                canvas.classList.add('drunk-canvas');
            } else {
                canvas.classList.remove('drunk-canvas');
            }
            break;
        case 'paused':   dom.hud.classList.remove('hidden'); dom.pause.classList.remove('hidden'); break;
        case 'over':     dom.over.classList.remove('hidden'); break;
        case 'countdown':
            dom.hud.classList.remove('hidden'); dom.countdown.classList.remove('hidden');
            if (currentGameMode !== 'endless' && dom.modeBadge) {
                const modeLabels2 = { timeattack: '\u23f3 TIME ATTACK', reverse: '\ud83d\ude43 REVERSE', drunk: '\ud83c\udf7a DRUNK MODE' };
                dom.modeBadge.textContent = modeLabels2[currentGameMode] || '';
                dom.modeBadge.classList.add('active');
            }
            break;
        case 'credits':  dom.credits.classList.remove('hidden'); break;
        case 'guide':    dom.guide.classList.remove('hidden'); break;
        case 'stats':    dom.stats.classList.remove('hidden'); break;
        case 'skins':    dom.skins.classList.remove('hidden'); break;
        case 'music':    dom.music.classList.remove('hidden'); break;
        case 'settings': if(dom.settings) dom.settings.classList.remove('hidden'); break;
        case 'wallet':   if(dom.wallet) dom.wallet.classList.remove('hidden'); break;
        case 'leaderboard': if(dom.leaderboard) dom.leaderboard.classList.remove('hidden'); break;
    }
    
    // Remove drunk effect if not in active gameplay
    if (name !== 'playing' && name !== 'countdown' && name !== 'paused' && name !== 'over' && name !== 'continue') {
        canvas.classList.remove('drunk-canvas');
    }
}

// ---------- BIRD ----------
const bird = {
    x: 55, y: 200, w: 52, h: 52,
    vy: 0, rotation: 0,
    bobAngle: 0,

    reset() {
        this.y = 200;
        this.vy = 0;
        this.rotation = 0;
        this.bobAngle = 0;
    },

    flap() {
        if (state !== 'PLAYING') return;
        // Haptic feedback
        if (gameSettings.hapticFeedback && navigator.vibrate) navigator.vibrate(8);
        // Reverse gravity: tap sends bird DOWN; Drunk mode: may invert
        let jumpDir = CONFIG.JUMP;
        if (currentGameMode === 'reverse') jumpDir = -CONFIG.JUMP; // positive = down
        if (currentGameMode === 'drunk' && drunkInverted) jumpDir = -jumpDir;
        this.vy = jumpDir;
        playFlap();
    },

    update() {
        if (state !== 'PLAYING') return;
        // Reverse gravity: gravity pulls UP. Drunk mode: gravity flips when inverted.
        let grav = CONFIG.GRAVITY;
        if (currentGameMode === 'reverse') grav = -CONFIG.GRAVITY;
        if (currentGameMode === 'drunk' && drunkInverted) grav = -CONFIG.GRAVITY;
        
        this.vy += grav;
        this.y += this.vy;

        // Ceiling
        if (this.y < 0) { this.y = 0; this.vy = 0;
            if (currentGameMode === 'reverse') gameOver(); // in reverse, ceiling = death
        }

        // Ground
        if (this.y + this.h >= CONFIG.BASE_H - CONFIG.GROUND_H) {
            this.y = CONFIG.BASE_H - CONFIG.GROUND_H - this.h;
            this.vy = 0;
            if (currentGameMode !== 'reverse') gameOver(); // normal: ground = death
        }
    },

    draw() {
        ctx.save();
        const cx = this.x + this.w / 2;
        const cy = this.y + this.h / 2;
        ctx.translate(cx, cy);

        // Rotation based on velocity
        if (this.vy < -2) this.rotation += (-0.45 - this.rotation) * 0.3;
        else this.rotation += (Math.min(this.vy * 0.1, 1.3) - this.rotation) * 0.1;
        ctx.rotate(this.rotation);

        // Blinking effect when invincible
        if (this.invincible && Math.floor(this.invTimer / 5) % 2 === 0) {
            ctx.globalAlpha = 0.4;
        }

        // Draw circular clipped image
        ctx.beginPath();
        ctx.arc(0, 0, this.w / 2, 0, Math.PI * 2);
        ctx.closePath();
        ctx.save();
        ctx.clip();
        try {
            ctx.drawImage(playerImg, -this.w / 2, -this.h / 2, this.w, this.h);
        } catch (e) {
            ctx.fillStyle = '#f5a623';
            ctx.fill();
        }
        ctx.restore();

        // Border ring
        ctx.beginPath();
        ctx.arc(0, 0, this.w / 2, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(255,255,255,0.25)';
        ctx.lineWidth = 2;
        ctx.stroke();

        // Draw skin accessory (in rotated space, centered at 0,0)
        drawSkinAccessory(ctx, -this.w / 2, -this.h / 2, this.w, this.h);

        ctx.restore();
    },

    // Idle bobbing for menu
    drawIdle() {
        this.bobAngle += 0.03;
        const bobY = Math.sin(this.bobAngle) * 8;
        const origY = this.y;
        this.y = 280 + bobY;
        this.vy = 0;
        this.rotation = 0;
        this.draw();
        this.y = origY;
    }
};

// ---------- GROUND ----------
const ground = {
    offset: 0,

    update() {
        this.offset = (this.offset + currentSpeed()) % 24;
    },

    draw() {
        const y = CONFIG.BASE_H - CONFIG.GROUND_H;
        const bottomFill = Math.max(CONFIG.GROUND_H, canvasH - y + 20);
        // Earth — fill all the way to the bottom of the visible canvas
        const g = ctx.createLinearGradient(0, y, 0, y + bottomFill);
        g.addColorStop(0, '#3d2b1f');
        g.addColorStop(1, '#2a1c12');
        ctx.fillStyle = g;
        ctx.fillRect(0, y, CONFIG.BASE_W, bottomFill);

        // Grass stripe
        ctx.fillStyle = '#4a8c3f';
        ctx.fillRect(0, y, CONFIG.BASE_W, 6);
        ctx.fillStyle = '#5ca84e';
        ctx.fillRect(0, y, CONFIG.BASE_W, 3);

        // Ground texture lines
        ctx.strokeStyle = 'rgba(255,255,255,0.04)';
        ctx.lineWidth = 1;
        for (let x = -this.offset; x < CONFIG.BASE_W + 24; x += 24) {
            ctx.beginPath();
            ctx.moveTo(x, y + 15);
            ctx.lineTo(x + 12, y + CONFIG.GROUND_H);
            ctx.stroke();
        }
    }
};

// ---------- PIPES ----------
const pipeManager = {
    list: [],
    timer: 0,

    reset() {
        this.list = [];
        this.timer = 0;
    },

    update() {
        this.timer++;
        const speed = currentSpeed();
        const gap = currentGap();

        // Spawn
        if (this.timer % CONFIG.PIPE_INTERVAL === 0) {
            const minTop = 60;
            const maxTop = CONFIG.BASE_H - CONFIG.GROUND_H - gap - 60;
            const topH = minTop + Math.random() * (maxTop - minTop);
            
            const gamesPlayed = parseInt(localStorage.getItem('prank_games_played') || '0');
            let boxChance = 0.006; // ~1-2 boxes per 300 pipes on average
            
            // First 4 games: High chance to spawn a box early (around 5th pipe)
            if (gamesPlayed < 4 && this.timer === CONFIG.PIPE_INTERVAL * 5) {
                boxChance = 1.0;
            }
            
            const hasBox = Math.random() < boxChance && sessionBoxes < 2; // max 2 per game
            this.list.push({ x: CONFIG.BASE_W + 10, topH, scored: false, hasBox, boxCollected: false });
        }

        // Move & collide
        const pw = CONFIG.PIPE_WIDTH;
        const pad = 6;

        for (let i = this.list.length - 1; i >= 0; i--) {
            const p = this.list[i];
            p.x -= speed;
            
            // Time Attack: Pipes move vertically to increase difficulty
            if (currentGameMode === 'timeattack') {
                if (typeof p.moveDir === 'undefined') p.moveDir = Math.random() > 0.5 ? 1 : -1;
                p.topH += p.moveDir * 1.5; // move speed
                const minTop = 60;
                const maxTop = CONFIG.BASE_H - CONFIG.GROUND_H - gap - 60;
                if (p.topH < minTop) { p.topH = minTop; p.moveDir = 1; }
                if (p.topH > maxTop) { p.topH = maxTop; p.moveDir = -1; }
            }

            const botY = p.topH + gap;

            // Circular hitbox for the bird (fairer than rectangle)
            const birdCX = bird.x + bird.w / 2;
            const birdCY = bird.y + bird.h / 2;
            const birdR = bird.w / 2 - 4; // slightly smaller than visual

            // Check if bird circle overlaps with pipe rectangles
            const inPipeX = birdCX + birdR > p.x && birdCX - birdR < p.x + pw;
            if (inPipeX) {
                // Distance from bird center to nearest edge of gap
                const nearestTopY = Math.max(0, p.topH - birdCY);
                const nearestBotY = Math.max(0, birdCY - botY);

                // Top pipe collision: bird center is above gap top or within radius
                if (birdCY - birdR < p.topH) {
                    gameOver();
                    return;
                }
                // Bottom pipe collision: bird center is below gap bottom or within radius
                if (birdCY + birdR > botY) {
                    gameOver();
                    return;
                }
            }

            // Box Collision
            if (p.hasBox && !p.boxCollected) {
                const boxX = p.x + pw / 2;
                const boxY = p.topH + gap / 2;
                const dist = Math.hypot(birdCX - boxX, birdCY - boxY);
                if (dist < birdR + 15) {
                    p.boxCollected = true;
                    sessionBoxes++;
                    playScore();
                    addFloat('📦 BOX!', boxX, boxY, '#9b59b6');
                }
            }

            // Score
            if (!p.scored && p.x + pw < bird.x) {
                p.scored = true;
                combo++;
                if (combo > maxCombo) maxCombo = combo;

                // Combo multiplier: x1 for 0-4, x2 for 5-9, x3 for 10+
                comboMultiplier = combo >= 10 ? 3 : combo >= 5 ? 2 : 1;

                // Perfect pass check
                const gapCenter = p.topH + gap / 2;
                const birdCenter = bird.y + bird.h / 2;
                const isPerfect = Math.abs(birdCenter - gapCenter) < 18;

                let points = isPerfect ? 2 : 1;
                if (isPerfect) sessionPerfects++;
                points *= comboMultiplier;
                score += points;
                playScore();

                // Floating text
                if (isPerfect && comboMultiplier > 1) {
                    addFloat(`PERFECT x${comboMultiplier}! +${points}`, bird.x + bird.w + 4, bird.y - 10, '#f5a623');
                    comboFlash = 0.3;
                } else if (isPerfect) {
                    addFloat(`PERFECT +${points}`, bird.x + bird.w + 4, bird.y, '#f5a623');
                } else if (comboMultiplier > 1) {
                    addFloat(`x${comboMultiplier} +${points}`, bird.x + bird.w + 4, bird.y, '#4a9eff');
                } else {
                    addFloat('+1', bird.x + bird.w + 4, bird.y, '#5cb85c');
                }

                // Combo milestone toasts
                if (combo === 5) addFloat('🔥 5 COMBO!', CONFIG.BASE_W / 2, 150, '#ff6b8a');
                if (combo === 10) addFloat('💀 10 COMBO!!', CONFIG.BASE_W / 2, 150, '#f5a623');
                if (combo === 15) addFloat('👑 15 GODLIKE!', CONFIG.BASE_W / 2, 150, '#a78bfa');
                if (combo === 20) addFloat('👽 20 UNSTOPPABLE!', CONFIG.BASE_W / 2, 150, '#4a9eff');

                // Weather change — logical, gradual
                if (score >= nextWeatherAt) {
                    nextWeatherAt += 40; // Change less frequently
                    prevWeather = weather;
                    if (weather === 'DAY') weather = 'RAIN';
                    else if (weather === 'RAIN') weather = 'NIGHT';
                    else weather = 'DAY';
                    weatherTransition = 0; // Trigger fade
                }
            }

            // Remove off-screen
            if (p.x + pw < -10) {
                this.list.splice(i, 1);
            }
        }
    },

    draw() {
        const pw = CONFIG.PIPE_WIDTH;
        const gap = currentGap();
        const capH = 20;
        const capExtra = 5;
        const t = performance.now() * 0.001;

        for (const p of this.list) {
            const botY = p.topH + gap;
            const botH = CONFIG.BASE_H - botY - CONFIG.GROUND_H;

            ctx.save();

            if (equippedPillar === 'cactus') {
                // --- CACTUS PILLAR ---
                const drawCactusSegment = (x, y, w, h) => {
                    const r = w / 2;
                    // Main body with rounded ends
                    const cg = ctx.createLinearGradient(x, 0, x + w, 0);
                    cg.addColorStop(0, '#1a6b1a');
                    cg.addColorStop(0.3, '#2d8f2d');
                    cg.addColorStop(0.5, '#3aad3a');
                    cg.addColorStop(0.7, '#2d8f2d');
                    cg.addColorStop(1, '#1a6b1a');
                    ctx.fillStyle = cg;
                    ctx.beginPath();
                    ctx.moveTo(x, y); ctx.lineTo(x, y + h);
                    ctx.lineTo(x + w, y + h); ctx.lineTo(x + w, y);
                    ctx.fill();
                    // Vertical ribs
                    ctx.strokeStyle = 'rgba(0,80,0,0.3)';
                    ctx.lineWidth = 1;
                    for (let i = 1; i < 4; i++) {
                        ctx.beginPath();
                        ctx.moveTo(x + (w / 4) * i, y);
                        ctx.lineTo(x + (w / 4) * i, y + h);
                        ctx.stroke();
                    }
                    // Highlight
                    ctx.fillStyle = 'rgba(100,255,100,0.08)';
                    ctx.fillRect(x + 8, y, 8, h);
                    // Spines (small dots along edges)
                    ctx.fillStyle = 'rgba(220,220,180,0.7)';
                    for (let sy = y + 12; sy < y + h - 5; sy += 18) {
                        ctx.beginPath(); ctx.arc(x + 2, sy, 1.5, 0, Math.PI * 2); ctx.fill();
                        ctx.beginPath(); ctx.arc(x + w - 2, sy + 9, 1.5, 0, Math.PI * 2); ctx.fill();
                    }
                };
                // Top cap (rounded)
                ctx.fillStyle = '#267326';
                ctx.beginPath();
                ctx.arc(p.x + pw / 2, p.topH, pw / 2 + capExtra, Math.PI, 0);
                ctx.fill();
                drawCactusSegment(p.x, 0, pw, p.topH);
                // Bottom cap (rounded top)
                ctx.fillStyle = '#267326';
                ctx.beginPath();
                ctx.arc(p.x + pw / 2, botY, pw / 2 + capExtra, 0, Math.PI);
                ctx.fill();
                drawCactusSegment(p.x, botY, pw, botH);

            } else if (equippedPillar === 'neon') {
                // --- NEON BLUE PILLAR ---
                // Dark body
                ctx.fillStyle = '#050a1a';
                ctx.fillRect(p.x, 0, pw, p.topH);
                ctx.fillRect(p.x, botY, pw, botH);
                // Neon edge glow
                ctx.shadowColor = '#00ccff';
                ctx.shadowBlur = 12;
                ctx.strokeStyle = '#00ccff';
                ctx.lineWidth = 2;
                ctx.strokeRect(p.x, 0, pw, p.topH);
                ctx.strokeRect(p.x, botY, pw, botH);
                ctx.shadowBlur = 0;
                // Inner lines
                ctx.strokeStyle = 'rgba(0,204,255,0.2)';
                ctx.lineWidth = 1;
                for (let i = 1; i < 4; i++) {
                    const lx = p.x + (pw / 4) * i;
                    ctx.beginPath(); ctx.moveTo(lx, 0); ctx.lineTo(lx, p.topH); ctx.stroke();
                    ctx.beginPath(); ctx.moveTo(lx, botY); ctx.lineTo(lx, botY + botH); ctx.stroke();
                }
                // Caps with glow
                ctx.shadowColor = '#00ccff';
                ctx.shadowBlur = 16;
                ctx.fillStyle = '#00ccff';
                ctx.fillRect(p.x - capExtra, p.topH - 4, pw + capExtra * 2, 4);
                ctx.fillRect(p.x - capExtra, botY, pw + capExtra * 2, 4);
                ctx.shadowBlur = 0;
                // Pulse scanline
                const scanY1 = ((t * 60) % (p.topH + 20)) - 10;
                const scanY2 = botY + ((t * 60) % (botH + 20)) - 10;
                ctx.fillStyle = 'rgba(0,204,255,0.15)';
                ctx.fillRect(p.x, scanY1, pw, 6);
                ctx.fillRect(p.x, scanY2, pw, 6);

            } else if (equippedPillar === 'gold') {
                // --- SOLID GOLD PILLAR ---
                const gg = ctx.createLinearGradient(p.x, 0, p.x + pw, 0);
                gg.addColorStop(0, '#8b6508');
                gg.addColorStop(0.25, '#ffd700');
                gg.addColorStop(0.45, '#fff8c4');
                gg.addColorStop(0.55, '#ffd700');
                gg.addColorStop(0.75, '#daa520');
                gg.addColorStop(1, '#8b6508');
                ctx.fillStyle = gg;
                ctx.fillRect(p.x, 0, pw, p.topH);
                ctx.fillRect(p.x, botY, pw, botH);
                // Caps
                ctx.fillStyle = '#b8860b';
                ctx.fillRect(p.x - capExtra, p.topH - capH, pw + capExtra * 2, capH);
                ctx.fillRect(p.x - capExtra, botY, pw + capExtra * 2, capH);
                // Cap highlight
                ctx.fillStyle = 'rgba(255,255,255,0.35)';
                ctx.fillRect(p.x - capExtra, p.topH - capH, pw + capExtra * 2, 3);
                ctx.fillRect(p.x - capExtra, botY, pw + capExtra * 2, 3);
                // Shine streak
                ctx.fillStyle = 'rgba(255,255,255,0.12)';
                ctx.fillRect(p.x + 10, 0, 4, p.topH - capH);
                ctx.fillRect(p.x + 10, botY + capH, 4, botH - capH);
                // Gem accents on caps
                ctx.fillStyle = '#ff4444';
                ctx.beginPath(); ctx.arc(p.x + pw / 2, p.topH - capH / 2, 4, 0, Math.PI * 2); ctx.fill();
                ctx.beginPath(); ctx.arc(p.x + pw / 2, botY + capH / 2, 4, 0, Math.PI * 2); ctx.fill();
                ctx.fillStyle = 'rgba(255,255,255,0.5)';
                ctx.beginPath(); ctx.arc(p.x + pw / 2 - 1, p.topH - capH / 2 - 1, 1.5, 0, Math.PI * 2); ctx.fill();
                ctx.beginPath(); ctx.arc(p.x + pw / 2 - 1, botY + capH / 2 - 1, 1.5, 0, Math.PI * 2); ctx.fill();

            } else if (equippedPillar === 'icepipe') {
                // --- FROZEN ICE PILLAR ---
                const ig = ctx.createLinearGradient(p.x, 0, p.x + pw, 0);
                ig.addColorStop(0, '#88c8e8');
                ig.addColorStop(0.3, '#d0f0ff');
                ig.addColorStop(0.5, '#f0faff');
                ig.addColorStop(0.7, '#d0f0ff');
                ig.addColorStop(1, '#88c8e8');
                ctx.fillStyle = ig;
                ctx.fillRect(p.x, 0, pw, p.topH);
                ctx.fillRect(p.x, botY, pw, botH);
                // Frost caps
                ctx.fillStyle = '#aaddee';
                ctx.fillRect(p.x - capExtra, p.topH - capH, pw + capExtra * 2, capH);
                ctx.fillRect(p.x - capExtra, botY, pw + capExtra * 2, capH);
                ctx.fillStyle = 'rgba(255,255,255,0.6)';
                ctx.fillRect(p.x - capExtra, p.topH - capH, pw + capExtra * 2, 3);
                ctx.fillRect(p.x - capExtra, botY, pw + capExtra * 2, 3);
                // Icicle drips from top pipe cap
                ctx.fillStyle = 'rgba(200,235,255,0.8)';
                for (let i = 0; i < 5; i++) {
                    const ix = p.x + 4 + i * 12;
                    const ih = 8 + (Math.sin(ix * 0.7) * 6);
                    ctx.beginPath();
                    ctx.moveTo(ix, p.topH); ctx.lineTo(ix + 3, p.topH);
                    ctx.lineTo(ix + 1.5, p.topH + ih);
                    ctx.fill();
                }
                // Icicle drips from bottom pipe cap
                for (let i = 0; i < 5; i++) {
                    const ix = p.x + 4 + i * 12;
                    const ih = 8 + (Math.cos(ix * 0.5) * 6);
                    ctx.beginPath();
                    ctx.moveTo(ix, botY + botH); ctx.lineTo(ix + 3, botY + botH);
                    ctx.lineTo(ix + 1.5, botY + botH + ih);
                    ctx.fill();
                }
                // Frost sparkle
                ctx.fillStyle = 'rgba(255,255,255,0.5)';
                for (let i = 0; i < 4; i++) {
                    const sx = p.x + 8 + Math.sin(i * 2.3 + t) * 15;
                    const sy1 = 20 + i * (p.topH / 5);
                    const sy2 = botY + 20 + i * (botH / 5);
                    ctx.beginPath(); ctx.arc(sx, sy1, 1.5, 0, Math.PI * 2); ctx.fill();
                    ctx.beginPath(); ctx.arc(sx, sy2, 1.5, 0, Math.PI * 2); ctx.fill();
                }

            } else if (equippedPillar === 'firepipe') {
                // --- HELLFIRE PILLAR ---
                const fg = ctx.createLinearGradient(p.x, 0, p.x + pw, 0);
                fg.addColorStop(0, '#4a0000');
                fg.addColorStop(0.3, '#cc2200');
                fg.addColorStop(0.5, '#ff4500');
                fg.addColorStop(0.7, '#cc2200');
                fg.addColorStop(1, '#4a0000');
                ctx.fillStyle = fg;
                ctx.fillRect(p.x, 0, pw, p.topH);
                ctx.fillRect(p.x, botY, pw, botH);
                // Glowing caps
                ctx.shadowColor = '#ff4500';
                ctx.shadowBlur = 10;
                ctx.fillStyle = '#ff6600';
                ctx.fillRect(p.x - capExtra, p.topH - capH, pw + capExtra * 2, capH);
                ctx.fillRect(p.x - capExtra, botY, pw + capExtra * 2, capH);
                ctx.shadowBlur = 0;
                ctx.fillStyle = 'rgba(255,200,0,0.4)';
                ctx.fillRect(p.x - capExtra, p.topH - capH, pw + capExtra * 2, 3);
                ctx.fillRect(p.x - capExtra, botY, pw + capExtra * 2, 3);
                // Ember glow veins
                ctx.strokeStyle = `rgba(255,120,0,${0.2 + Math.sin(t * 3) * 0.15})`;
                ctx.lineWidth = 2;
                for (let i = 0; i < 3; i++) {
                    const vx = p.x + 8 + i * 16;
                    ctx.beginPath();
                    ctx.moveTo(vx, 0);
                    for (let y = 0; y < p.topH; y += 20) ctx.lineTo(vx + Math.sin(y * 0.1 + t + i) * 5, y);
                    ctx.stroke();
                    ctx.beginPath();
                    ctx.moveTo(vx, botY + capH);
                    for (let y = 0; y < botH - capH; y += 20) ctx.lineTo(vx + Math.sin(y * 0.1 + t + i) * 5, botY + capH + y);
                    ctx.stroke();
                }

            } else if (equippedPillar === 'lava') {
                // --- LAVA ROCK PILLAR ---
                ctx.fillStyle = '#2a1010';
                ctx.fillRect(p.x, 0, pw, p.topH);
                ctx.fillRect(p.x, botY, pw, botH);
                // Rock texture (dark patches)
                ctx.fillStyle = 'rgba(0,0,0,0.25)';
                for (let i = 0; i < 6; i++) {
                    const rx = p.x + 5 + ((i * 17 + Math.floor(p.x)) % (pw - 10));
                    const ry1 = 10 + (i * 37) % Math.max(p.topH - 30, 1);
                    const ry2 = botY + 10 + (i * 37) % Math.max(botH - 30, 1);
                    ctx.fillRect(rx, ry1, 10 + (i % 3) * 4, 6 + (i % 2) * 4);
                    ctx.fillRect(rx, ry2, 10 + (i % 3) * 4, 6 + (i % 2) * 4);
                }
                // Lava crack glow
                ctx.strokeStyle = `rgba(255,80,0,${0.5 + Math.sin(t * 2) * 0.3})`;
                ctx.lineWidth = 2;
                ctx.shadowColor = '#ff3300';
                ctx.shadowBlur = 6;
                for (let i = 0; i < 2; i++) {
                    const cx = p.x + 10 + i * 25;
                    ctx.beginPath();
                    ctx.moveTo(cx, 0);
                    for (let y = 0; y < p.topH; y += 15) ctx.lineTo(cx + Math.sin(y * 0.15 + i * 3) * 8, y);
                    ctx.stroke();
                    ctx.beginPath();
                    ctx.moveTo(cx, botY);
                    for (let y = 0; y < botH; y += 15) ctx.lineTo(cx + Math.sin(y * 0.15 + i * 3) * 8, botY + y);
                    ctx.stroke();
                }
                ctx.shadowBlur = 0;
                // Caps
                ctx.fillStyle = '#1a0808';
                ctx.fillRect(p.x - capExtra, p.topH - capH, pw + capExtra * 2, capH);
                ctx.fillRect(p.x - capExtra, botY, pw + capExtra * 2, capH);
                ctx.fillStyle = `rgba(255,60,0,${0.3 + Math.sin(t * 2.5) * 0.2})`;
                ctx.fillRect(p.x - capExtra, p.topH - capH, pw + capExtra * 2, 3);
                ctx.fillRect(p.x - capExtra, botY, pw + capExtra * 2, 3);

            } else {
                // --- DEFAULT GREEN PIPES ---
                const gt = ctx.createLinearGradient(p.x, 0, p.x + pw, 0);
                gt.addColorStop(0, '#2e7d32'); gt.addColorStop(0.5, '#4caf50'); gt.addColorStop(1, '#388e3c');
                ctx.fillStyle = gt;
                ctx.fillRect(p.x, 0, pw, p.topH);
                ctx.fillRect(p.x, botY, pw, botH);
                // Caps
                ctx.fillStyle = '#2e7d32';
                ctx.fillRect(p.x - capExtra, p.topH - capH, pw + capExtra * 2, capH);
                ctx.fillRect(p.x - capExtra, botY, pw + capExtra * 2, capH);
                ctx.fillStyle = 'rgba(255,255,255,0.1)';
                ctx.fillRect(p.x - capExtra, p.topH - capH, pw + capExtra * 2, 3);
                ctx.fillRect(p.x - capExtra, botY, pw + capExtra * 2, 3);
                // Highlight
                ctx.fillStyle = 'rgba(255,255,255,0.08)';
                ctx.fillRect(p.x + 6, 0, 6, p.topH - capH);
                ctx.fillRect(p.x + 6, botY + capH, 6, botH - capH);
            }

            ctx.restore();

            // --- MYSTERY BOX ---
            if (p.hasBox && !p.boxCollected) {
                const boxX = p.x + pw / 2;
                const boxY = p.topH + gap / 2;
                ctx.save();
                ctx.translate(boxX, boxY);
                const bobY = Math.sin(t * 3 + p.x) * 5;
                ctx.translate(0, bobY);
                ctx.rotate(Math.sin(t * 2 + p.x) * 0.12);
                // Glow
                ctx.shadowColor = '#ffd700';
                ctx.shadowBlur = 12;
                ctx.fillStyle = '#ffb300';
                ctx.fillRect(-13, -13, 26, 26);
                ctx.shadowBlur = 0;
                ctx.fillStyle = '#ff8f00';
                ctx.fillRect(-13, -13, 26, 13);
                ctx.strokeStyle = '#fff';
                ctx.lineWidth = 2;
                ctx.strokeRect(-13, -13, 26, 26);
                // Ribbon
                ctx.strokeStyle = '#fff';
                ctx.lineWidth = 2;
                ctx.beginPath(); ctx.moveTo(0, -13); ctx.lineTo(0, 13); ctx.stroke();
                ctx.beginPath(); ctx.moveTo(-13, 0); ctx.lineTo(13, 0); ctx.stroke();
                // ?
                ctx.fillStyle = '#fff';
                ctx.font = 'bold 14px Nunito, sans-serif';
                ctx.textAlign = 'center';
                ctx.textBaseline = 'middle';
                ctx.fillText('?', 0, 0);
                ctx.restore();
            }
        }
    }
};

// ---------- DIFFICULTY ----------
function currentSpeed() {
    let spd = CONFIG.PIPE_SPEED + Math.floor(score / 5) * CONFIG.SPEED_INCREMENT;
    if (currentGameMode === 'timeattack') spd *= 2; // Time Attack: double speed
    return spd;
}

function currentGap() {
    let gap = Math.max(CONFIG.MIN_GAP, CONFIG.PIPE_GAP - Math.floor(score / 10) * CONFIG.GAP_SHRINK);
    if (currentGameMode === 'timeattack') gap = Math.max(CONFIG.MIN_GAP + 10, gap + 15); // slightly easier gaps for speed
    return gap;
}

// ---------- BACKGROUND ----------
const stars = [];
for (let i = 0; i < 40; i++) {
    stars.push({ x: Math.random() * CONFIG.BASE_W, y: Math.random() * (CONFIG.BASE_H - 100), r: Math.random() * 1.2 + 0.3, twinkle: Math.random() * Math.PI * 2 });
}

// Scrolling clouds
const clouds = [
    { x: 30,  y: 55,  s: 0.9,  speed: 0.3 },
    { x: 180, y: 90,  s: 0.65, speed: 0.2 },
    { x: 310, y: 35,  s: 0.5,  speed: 0.15 },
    { x: 120, y: 130, s: 0.4,  speed: 0.25 }
];

function drawSky() {
    const h = Math.max(CONFIG.BASE_H, canvasH);
    let g;

    // Default Weather
    if (equippedBg === 'default') {
        const getWGrad = (w) => {
            let gr = ctx.createLinearGradient(0, 0, 0, h);
            if (w === 'DAY') {
                gr.addColorStop(0, '#4ec0ca');
                gr.addColorStop(0.5, '#87ceeb');
                gr.addColorStop(1, '#b0e0e6');
            } else if (w === 'RAIN') {
                gr.addColorStop(0, '#4a5568');
                gr.addColorStop(0.7, '#6b7f96');
                gr.addColorStop(1, '#718096');
            } else {
                gr.addColorStop(0, '#0a0f1e');
                gr.addColorStop(0.4, '#121e36');
                gr.addColorStop(1, '#1a2d4a');
            }
            return gr;
        };

        if (weatherTransition < 1) {
            ctx.fillStyle = getWGrad(prevWeather);
            ctx.fillRect(0, 0, CONFIG.BASE_W, h);
            ctx.globalAlpha = weatherTransition;
            ctx.fillStyle = getWGrad(weather);
            ctx.fillRect(0, 0, CONFIG.BASE_W, h);
            ctx.globalAlpha = 1.0;
        } else {
            ctx.fillStyle = getWGrad(weather);
            ctx.fillRect(0, 0, CONFIG.BASE_W, h);
        }
    } else if (equippedBg === 'sunset') {
        g = ctx.createLinearGradient(0, 0, 0, h);
        g.addColorStop(0, '#2b0f4c');
        g.addColorStop(0.5, '#b4295e');
        g.addColorStop(1, '#f8b16c');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, CONFIG.BASE_W, h);
    } else if (equippedBg === 'neoncity') {
        g = ctx.createLinearGradient(0, 0, 0, h);
        g.addColorStop(0, '#020024');
        g.addColorStop(0.6, '#090979');
        g.addColorStop(1, '#00d4ff');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, CONFIG.BASE_W, h);
    } else if (equippedBg === 'hell') {
        g = ctx.createLinearGradient(0, 0, 0, h);
        g.addColorStop(0, '#110000');
        g.addColorStop(0.6, '#880000');
        g.addColorStop(1, '#ff3300');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, CONFIG.BASE_W, h);
    }

    const t = performance.now() * 0.001; // Time for animations

    // Dynamic Elements for specific backgrounds
    if (equippedBg === 'sunset') {
        const W = CONFIG.BASE_W;
        const sunY = h * 0.48;
        // Soft ambient glow bands
        const ambGlow = ctx.createRadialGradient(W/2, sunY, 10, W/2, sunY, 180);
        ambGlow.addColorStop(0, 'rgba(255,180,50,0.25)');
        ambGlow.addColorStop(0.5, 'rgba(255,80,120,0.08)');
        ambGlow.addColorStop(1, 'rgba(100,0,80,0)');
        ctx.fillStyle = ambGlow;
        ctx.fillRect(0, 0, W, h);
        // Sun disc with gradient
        ctx.save();
        ctx.beginPath(); ctx.rect(0, 0, W, sunY + 55); ctx.clip(); // clip below horizon
        const sunGrad = ctx.createLinearGradient(0, sunY - 50, 0, sunY + 50);
        sunGrad.addColorStop(0, '#ffe066');
        sunGrad.addColorStop(0.4, '#ff8833');
        sunGrad.addColorStop(1, '#e8305b');
        ctx.fillStyle = sunGrad;
        ctx.beginPath(); ctx.arc(W/2, sunY, 50, 0, Math.PI*2); ctx.fill();
        // Retro scan lines through sun
        ctx.fillStyle = 'rgba(43,15,76,0.7)';
        for(let i = 0; i < 10; i++) {
            const sy = sunY + i * 7 - 15 + (t * 10) % 7;
            if(sy > sunY - 50 && sy < sunY + 50) {
                const w = Math.sqrt(Math.max(0, 2500 - Math.pow(sy - sunY, 2))) * 2;
                ctx.fillRect(W/2 - w/2, sy, w, 1.5 + i * 0.5);
            }
        }
        ctx.restore();
        // Horizon reflection
        const refGrad = ctx.createLinearGradient(0, sunY + 50, 0, sunY + 120);
        refGrad.addColorStop(0, 'rgba(255,120,60,0.2)');
        refGrad.addColorStop(1, 'rgba(255,60,100,0)');
        ctx.fillStyle = refGrad;
        ctx.fillRect(0, sunY + 50, W, 70);
        // Perspective Grid
        ctx.strokeStyle = 'rgba(255,0,200,0.18)';
        ctx.lineWidth = 1;
        const groundY = h * 0.65;
        ctx.beginPath();
        for(let i = 0; i < 18; i++) {
            let y = groundY + Math.pow(i + (t * 1.2) % 1, 1.6) * 7;
            if(y < h) { ctx.moveTo(0, y); ctx.lineTo(W, y); }
        }
        const cx = W / 2;
        for(let i = -14; i <= 14; i++) { ctx.moveTo(cx, groundY); ctx.lineTo(cx + i * 30, h); }
        ctx.stroke();
        // Horizon glow line
        ctx.strokeStyle = 'rgba(255,80,200,0.35)';
        ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.moveTo(0, groundY); ctx.lineTo(W, groundY); ctx.stroke();
        // Faint stars in upper sky
        ctx.fillStyle = 'rgba(255,255,255,0.3)';
        for(let i = 0; i < 12; i++) {
            const sx = (i * 31.7) % W;
            const sy = (i * 19.3) % (sunY - 80);
            ctx.beginPath(); ctx.arc(sx, sy + 10, 0.6 + (i % 3) * 0.3, 0, Math.PI * 2); ctx.fill();
        }

    } else if (equippedBg === 'neoncity') {
        const W = CONFIG.BASE_W;
        // Distant buildings (slow parallax)
        ctx.globalAlpha = 0.4;
        const off2 = (t * 8) % 400;
        for(let i=0; i<8; i++) {
            const bx = ((i * 55 - off2) % (W + 60)) - 30;
            const bh = 80 + (i * 37 % 60);
            ctx.fillStyle = '#0a0a30';
            ctx.fillRect(bx, h * 0.55 - bh, 40, bh + h * 0.45);
            ctx.fillStyle = 'rgba(0,200,255,0.15)';
            ctx.fillRect(bx, h * 0.55 - bh, 2, bh);
        }
        // Foreground buildings (faster)
        ctx.globalAlpha = 1.0;
        const off1 = (t * 18) % 500;
        const bColors = ['#0c0c25','#080820','#0e0e2a','#0a0a22'];
        for(let i=0; i<8; i++) {
            const bx = ((i * 65 - off1) % (W + 80)) - 40;
            const bh = 120 + (i * 53 % 100);
            const by = h * 0.65 - bh;
            ctx.fillStyle = bColors[i % bColors.length];
            ctx.fillRect(bx, by, 48, bh + h * 0.35);
            ctx.fillStyle = 'rgba(0,200,255,0.12)';
            ctx.fillRect(bx, by, 2, bh);
            const wColors = ['rgba(255,0,255,0.4)','rgba(0,255,255,0.3)','rgba(255,255,0,0.3)','rgba(255,100,0,0.3)'];
            for(let wy=0; wy<Math.min(bh/22, 6); wy++) {
                for(let wx=0; wx<2; wx++) {
                    const flicker = Math.sin(t*3 + i*7 + wy*3 + wx*5) > 0.2 ? 1 : 0.2;
                    ctx.globalAlpha = flicker;
                    ctx.fillStyle = wColors[(i+wy+wx) % wColors.length];
                    ctx.fillRect(bx + 8 + wx * 20, by + 12 + wy * 22, 8, 12);
                }
            }
            ctx.globalAlpha = 1.0;
        }
        if(Math.sin(t * 5) > 0) {
            ctx.fillStyle = 'rgba(255,0,150,0.08)';
            ctx.fillRect(0, h*0.3, W, h*0.1);
        }
        const streetGlow = ctx.createLinearGradient(0, h*0.65, 0, h*0.75);
        streetGlow.addColorStop(0, 'rgba(0,200,255,0)');
        streetGlow.addColorStop(1, 'rgba(0,200,255,0.1)');
        ctx.fillStyle = streetGlow;
        ctx.fillRect(0, h*0.65, W, h*0.1);

    } else if (equippedBg === 'hell') {
        const W = CONFIG.BASE_W;
        // Distant horizon glow
        const horizGlow = ctx.createRadialGradient(W/2, h*0.55, 30, W/2, h*0.55, W*0.6);
        horizGlow.addColorStop(0, 'rgba(255,60,0,0.3)');
        horizGlow.addColorStop(0.5, 'rgba(180,20,0,0.1)');
        horizGlow.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = horizGlow;
        ctx.fillRect(0, 0, W, h);
        // Smoke/haze layers
        ctx.globalAlpha = 0.08;
        for(let i = 0; i < 4; i++) {
            const smokeY = h * (0.2 + i * 0.12);
            const smokeOff = Math.sin(t * 0.3 + i * 1.5) * 30;
            ctx.fillStyle = `rgba(${80+i*20},0,0,1)`;
            ctx.beginPath();
            for(let x = 0; x < W; x += 4) {
                const sy = smokeY + Math.sin(x * 0.015 + t * 0.5 + i * 2) * 15 + smokeOff;
                if(x === 0) ctx.moveTo(x, sy); else ctx.lineTo(x, sy);
            }
            ctx.lineTo(W, smokeY + 40); ctx.lineTo(0, smokeY + 40); ctx.fill();
        }
        ctx.globalAlpha = 1;
        // Molten ground
        ctx.fillStyle = `rgba(255,60,0,${0.35 + Math.sin(t * 1.5) * 0.15})`;
        ctx.beginPath();
        for(let x = 0; x < W; x += 3) {
            const ly = h * 0.80 + Math.sin(x * 0.025 + t * 1.8) * 6 + Math.sin(x * 0.06 + t * 2.5) * 3;
            if(x === 0) ctx.moveTo(x, ly); else ctx.lineTo(x, ly);
        }
        ctx.lineTo(W, h); ctx.lineTo(0, h); ctx.fill();
        // Bright lava surface highlight
        ctx.fillStyle = `rgba(255,180,30,${0.12 + Math.sin(t * 2) * 0.08})`;
        ctx.beginPath();
        for(let x = 0; x < W; x += 3) {
            const ly = h * 0.83 + Math.sin(x * 0.035 + t * 2.2) * 4;
            if(x === 0) ctx.moveTo(x, ly); else ctx.lineTo(x, ly);
        }
        ctx.lineTo(W, h); ctx.lineTo(0, h); ctx.fill();
        // Embers rising
        for(let i = 0; i < 25; i++) {
            let ex = (Math.sin(i * 123) * 1000 + t * 12) % W;
            if(ex < 0) ex += W;
            let ey = h - ((Math.cos(i * 321) * 1000 + t * (25 + i * 1.5)) % h);
            const sz = 1 + Math.sin(t * 2.5 + i) * 1;
            const alpha = Math.max(0, 0.8 - ey / h);
            ctx.fillStyle = `rgba(255,${80 + i * 6},0,${alpha})`;
            ctx.beginPath(); ctx.arc(ex, ey, sz, 0, Math.PI * 2); ctx.fill();
        }
        // Subtle red haze
        ctx.fillStyle = `rgba(200,10,0,${0.02 + Math.sin(t * 0.8) * 0.01})`;
        ctx.fillRect(0, 0, W, h);
    }

    ctx.globalAlpha = 1;

    // Stars (night only)
    if (weather === 'NIGHT') {
        for (const s of stars) {
            s.twinkle += 0.02;
            const a = 0.3 + Math.sin(s.twinkle) * 0.3;
            ctx.globalAlpha = a;
            ctx.fillStyle = '#fff';
            ctx.beginPath();
            ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.globalAlpha = 1;

        // Moon
        ctx.globalAlpha = 0.85;
        ctx.fillStyle = '#e8e0d0';
        ctx.beginPath();
        ctx.arc(290, 50, 22, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#0a0f1e';
        ctx.beginPath();
        ctx.arc(298, 44, 18, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
    }

    // Rain drops
    if (weather === 'RAIN') {
        ctx.strokeStyle = 'rgba(180,200,230,0.3)';
        ctx.lineWidth = 1;
        for (let i = 0; i < 35; i++) {
            const rx = Math.random() * CONFIG.BASE_W;
            const ry = Math.random() * CONFIG.BASE_H;
            ctx.beginPath();
            ctx.moveTo(rx, ry);
            ctx.lineTo(rx - 2, ry + 14);
            ctx.stroke();
        }
    }

    // Scrolling clouds (day and rain)
    if (weather !== 'NIGHT') {
        const alpha = weather === 'DAY' ? 0.55 : 0.12;
        ctx.fillStyle = `rgba(255,255,255,${alpha})`;
        for (const c of clouds) {
            c.x += c.speed;
            if (c.x > CONFIG.BASE_W + 60) c.x = -80;
            drawCloud(c.x, c.y, c.s);
        }
    }
}

function drawCloud(x, y, s) {
    ctx.beginPath();
    ctx.arc(x, y, 20 * s, 0, Math.PI * 2);
    ctx.arc(x + 18 * s, y - 8 * s, 16 * s, 0, Math.PI * 2);
    ctx.arc(x + 36 * s, y, 20 * s, 0, Math.PI * 2);
    ctx.arc(x + 18 * s, y + 5 * s, 14 * s, 0, Math.PI * 2);
    ctx.fill();
}

// ---------- FLOATING TEXT ----------
function addFloat(text, x, y, color) {
    if (!gameSettings.floatingTexts) return;
    floatingTexts.push({ text, x, y, alpha: 1, color });
}

function updateFloats() {
    for (let i = floatingTexts.length - 1; i >= 0; i--) {
        const f = floatingTexts[i];
        f.y -= 1.2;
        f.alpha -= 0.015;
        f.scale = (f.scale || 1) + 0.003;
        if (f.alpha <= 0) { floatingTexts.splice(i, 1); continue; }
        ctx.save();
        ctx.globalAlpha = f.alpha;
        ctx.fillStyle = f.color;
        ctx.font = 'bold 16px Nunito';
        ctx.textAlign = 'center';
        // Shadow for readability
        ctx.shadowColor = 'rgba(0,0,0,0.4)';
        ctx.shadowBlur = 4;
        ctx.fillText(f.text, f.x, f.y);
        ctx.restore();
    }
}

// ---------- CORE FUNCTIONS ----------
function getRank(s) {
    let r = RANKS[0];
    for (const entry of RANKS) { if (s >= entry.min) r = entry; }
    return r;
}

function getRoast(s) {
    let pool;
    if (s <= 3) pool = ROASTS.low;
    else if (s <= 15) pool = ROASTS.mid;
    else pool = ROASTS.high;
    return pool[Math.floor(Math.random() * pool.length)]
        .replace(/\{name\}/g, victimName)
        .replace(/\{score\}/g, s);
}

function gameOver() {
    if (state !== 'PLAYING') return;
    state = 'DYING';
    GameMusic.pause();
    if (!isMuted) { try { failSound.currentTime = 0; failSound.play(); } catch (e) {} }

    shakeTimer = 0.4;
    shakePower = 8;
    if (navigator.vibrate) navigator.vibrate([50, 30, 50]);

    // Combo break feedback
    if (combo >= 5) {
        addFloat(`💔 ${combo} combo broken!`, CONFIG.BASE_W / 2, 200, '#ff6b8a');
    }

    // Best score
    const prevRank = getRank(bestScore);
    isNewBest = score > bestScore;
    if (isNewBest) {
        bestScore = score;
    }
    saveUserProgress();

    deathTimer = 0.6;
    const roastMsg = getRoast(score);

    try { if (navigator.vibrate) navigator.vibrate([100, 50, 200]); } catch(e) {}

    setTimeout(() => {
        // Show continue screen if score > 0
        if (score > 0) {
            showContinueScreen(roastMsg, prevRank);
        } else {
            proceedToGameOver(roastMsg, prevRank);
        }
    }, 600);
}

function showContinueScreen(roastMsg, prevRank) {
    state = 'CONTINUE';
    respawnCost = 100 + respawnsUsed * 150;
    document.getElementById('continueScore').textContent = score;
    document.getElementById('continueCost').textContent = respawnCost;
    const canAfford = playerCoins >= respawnCost;
    document.getElementById('continueBtn').style.opacity = canAfford ? '1' : '0.4';
    document.getElementById('continueNoCoins').classList.toggle('hidden', canAfford);
    document.getElementById('continueScreen').classList.remove('hidden');

    // 3-second countdown
    let timeLeft = 3.0;
    const ring = document.getElementById('continueRing');
    const timerEl = document.getElementById('continueTimer');
    const circumference = 251.2;
    ring.style.strokeDashoffset = '0';
    timerEl.textContent = '3';

    continueTimerId = setInterval(() => {
        timeLeft -= 0.05;
        if (timeLeft <= 0) {
            clearInterval(continueTimerId);
            continueTimerId = null;
            document.getElementById('continueScreen').classList.add('hidden');
            proceedToGameOver(roastMsg, prevRank);
            return;
        }
        ring.style.strokeDashoffset = String(circumference * (1 - timeLeft / 3));
        timerEl.textContent = Math.ceil(timeLeft);
    }, 50);

    // Store roast data for later
    document.getElementById('continueScreen').dataset.roast = roastMsg;
    document.getElementById('continueScreen').dataset.prevRankMin = prevRank.min;
}

function respawnBird() {
    // Deduct coins
    playerCoins -= respawnCost;
    respawnsUsed++;
    saveStoreData();
    updateCoinDisplay();

    // Reset bird to safe position
    bird.y = CONFIG.BASE_H * 0.4;
    bird.vy = 0;
    bird.rotation = 0;

    // Remove pipes near the bird to give breathing room
    const safeZone = CONFIG.BASE_W * 0.4;
    pipeManager.list = pipeManager.list.filter(p => p.x + CONFIG.PIPE_WIDTH < bird.x - 20 || p.x > bird.x + safeZone);

    // Reset combo
    combo = 0;
    comboMultiplier = 1;

    // Resume game
    state = 'PLAYING';
    setScreen('playing');
    GameMusic.resume();
    addFloat('❤️ Revived!', CONFIG.BASE_W / 2, CONFIG.BASE_H * 0.3, '#5cb85c');
}

function proceedToGameOver(roastMsg, prevRank) {
    state = 'OVER';

    // Coins Calculation (balanced economy)
    let earnedCoins = Math.floor(score / 2);
    earnedCoins += Math.floor(maxCombo / 5);
    earnedCoins += sessionPerfects;
    if (score >= 15) earnedCoins += 2;
    if (score >= 30) earnedCoins += 3;
    if (score >= 50) earnedCoins += 5;
    if (score >= 100) earnedCoins += 10;
    if (isNewBest && score > 0) earnedCoins += 3;
    playerCoins += earnedCoins;
    saveStoreData();
    updateCoinDisplay();

    // Update UI
    dom.roast.textContent = roastMsg;
    dom.finalScore.textContent = score;
    dom.bestScore.textContent = bestScore;
    document.getElementById('earnedCoinsText').textContent = `+${earnedCoins}`;
    const rank = getRank(score);
    dom.rank.textContent = `${rank.emoji} ${rank.label}`;
    if (dom.maxComboEl) dom.maxComboEl.textContent = maxCombo;
    if (isNewBest) dom.newBest.classList.remove('hidden');
    else dom.newBest.classList.add('hidden');

    const prompt = document.getElementById('sharePrompt');
    if (prompt) prompt.textContent = `Screenshot this & send to ${victimName}! 📱`;

    lastRoast = roastMsg;
    lastRank = rank;

    setScreen('over');

    // Mystery Box Logic
    const gamesPlayed = parseInt(localStorage.getItem('prank_games_played') || '0');
    localStorage.setItem('prank_games_played', gamesPlayed + 1);

    if (sessionBoxes > 0) {
        // If they collected multiple, we still just show the modal once, 
        // but let's give them extra rolls or just keep it simple with 1 modal
        // The modal itself can represent the rewards. For simplicity, 1 modal.
        setTimeout(() => showMysteryBoxModal(), 800);
    }

    // Achievement check
    const newRank = getRank(bestScore);
    if (newRank.min > prevRank.min && isNewBest) {
        setTimeout(() => {
            document.getElementById('achieveEmoji').textContent = newRank.emoji;
            document.getElementById('achieveRank').textContent = newRank.label;
            document.getElementById('achieveSub').textContent = `Score ${newRank.min}+ achieved!`;
            dom.achieve.classList.remove('hidden');
        }, 400);
    }
}

function resetAll() {
    bird.reset();
    pipeManager.reset();
    score = 0;
    frames = 0;
    weather = 'DAY';
    nextWeatherAt = CONFIG.WEATHER_INTERVAL;
    floatingTexts.length = 0;
    isNewBest = false;
    combo = 0;
    comboMultiplier = 1;
    maxCombo = 0;
    sessionPerfects = 0;
    comboFlash = 0;
    sessionBoxes = 0;
    respawnsUsed = 0;
    respawnCost = 100;
    // Mode resets
    modeTimer = TIME_ATTACK_DURATION;
    drunkInverted = false;
    drunkFlipTimer = 0;
    // Reset bird position for reverse gravity
    if (currentGameMode === 'reverse') {
        bird.y = CONFIG.BASE_H - CONFIG.GROUND_H - bird.h - 50;
    }
}

function countdown(cb) {
    if (countdownActive) return; // prevent double countdown
    countdownActive = true;
    resetAll(); // reset before countdown so bird is in position
    setScreen('countdown');
    dom.hudScore.textContent = '0';
    let count = 3;
    dom.countNum.textContent = count;

    const iv = setInterval(() => {
        count--;
        if (count > 0) {
            dom.countNum.textContent = count;
            dom.countNum.style.animation = 'none';
            dom.countNum.offsetHeight;
            dom.countNum.style.animation = '';
        } else if (count === 0) {
            dom.countNum.textContent = 'GO!';
            dom.countNum.style.animation = 'none';
            dom.countNum.offsetHeight;
            dom.countNum.style.animation = '';
        } else {
            clearInterval(iv);
            countdownActive = false;
            cb();
        }
    }, 550);
}

function beginGame() {
    state = 'PLAYING';
    setScreen('playing');
    GameMusic.play();
}

// ---------- TRAILS SYSTEM ----------
const trailParticles = [];

function updateTrails(dt) {
    if (equippedTrail === 'none') {
        trailParticles.length = 0; // Clear particles if none equipped
        return;
    }

    // Spawn new particle if playing
    if (state === 'PLAYING') {
        const spawnCount = equippedTrail === 'rainbow' ? 2 : 1; // More particles for rainbow
        for (let i = 0; i < spawnCount; i++) {
            const p = {
                x: bird.x + 10 + Math.random() * 5,
                y: bird.y + bird.h / 2 + (Math.random() - 0.5) * 15,
                vx: -1.5 - Math.random() * 2,
                vy: (Math.random() - 0.5) * 0.5,
                life: 1.0,
                size: Math.random() * 5 + 2,
                type: equippedTrail
            };
            if (equippedTrail === 'fire') { 
                // 30% chance for black smoke
                if (Math.random() < 0.3) {
                    p.color = `rgba(50, 50, 50, `; 
                    p.size = Math.random() * 8 + 4;
                    p.isSmoke = true;
                } else {
                    p.color = `rgba(255, ${Math.floor(Math.random()*120+30)}, 0, `; 
                }
            }
            else if (equippedTrail === 'matrix') { p.char = String.fromCharCode(0x30A0 + Math.random() * 96); p.size = 14; }
            else if (equippedTrail === 'rainbow') { 
                const colors = ['#ff0000', '#ff7f00', '#ffff00', '#00ff00', '#0000ff', '#4b0082', '#9400d3'];
                p.color = colors[Math.floor(Math.random() * colors.length)]; 
                p.size = 6; 
                p.vy = 0; 
                p.baseY = p.y;
                p.time = performance.now() * 0.01;
            }
            else if (equippedTrail === 'neon') { p.color = `rgba(${Math.random()>0.5?0:255}, 255, 255, `; p.size = Math.random() * 6 + 4; }
            trailParticles.push(p);
        }
    }

    // Update & Draw
    for (let i = trailParticles.length - 1; i >= 0; i--) {
        const p = trailParticles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.life -= dt * (p.type === 'rainbow' ? 2.5 : p.type === 'fire' ? 1.8 : 1.5);
        
        if (p.life <= 0) {
            trailParticles.splice(i, 1);
            continue;
        }

        ctx.globalAlpha = p.life;
        if (p.type === 'matrix') {
            if (Math.random() < 0.1) p.char = String.fromCharCode(0x30A0 + Math.random() * 96); // Glitch effect
            ctx.fillStyle = '#0f0';
            ctx.font = `bold ${p.size}px monospace`;
            ctx.fillText(p.char, p.x, p.y);
        } else if (p.type === 'rainbow') {
            p.y = p.baseY + Math.sin(p.time + p.x * 0.1) * 8; // Sine wave motion
            ctx.fillStyle = p.color;
            ctx.fillRect(p.x, p.y, p.size, p.size);
        } else {
            ctx.fillStyle = p.color + p.life + ')';
            ctx.beginPath();
            let drawSize = p.size;
            if (p.isSmoke) drawSize += (1 - p.life) * 10; // Smoke expands
            ctx.arc(p.x, p.y, drawSize, 0, Math.PI * 2);
            ctx.fill();
            
            // Extra glow for neon
            if (p.type === 'neon') {
                ctx.fillStyle = p.color + (p.life*0.5) + ')';
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.size * 2 + Math.sin(performance.now()*0.01)*2, 0, Math.PI * 2); // Pulsing glow
                ctx.fill();
            }
        }
    }
    ctx.globalAlpha = 1;
}

// ---------- GAME LOOP ----------
let lastTs = 0;

function loop(ts) {
    // FPS counter
    if (typeof fpsFrames !== 'undefined') fpsFrames++;
    
    if (gameSettings.weatherEffects && weatherTransition < 1) {
        weatherTransition += 0.002;
        if (weatherTransition > 1) weatherTransition = 1;
    }

    // Ensure canvas is sized correctly every frame (fixes first-load issue)
    if (!canvasReady) resizeCanvas();

    const dt = Math.min((ts - lastTs) / 1000, 0.04) || 0.016;
    lastTs = ts;

    ctx.save();

    // Screen shake (respects settings)
    if (shakeTimer > 0 && gameSettings.screenShake) {
        shakeTimer -= dt;
        const intensity = shakeTimer / 0.4;
        const sx = (Math.random() - 0.5) * shakePower * intensity;
        const sy = (Math.random() - 0.5) * shakePower * intensity;
        ctx.translate(sx, sy);
    } else if (shakeTimer > 0) {
        shakeTimer = 0; // consume the timer silently if shake is off
    }

    // Always draw sky first (fills entire canvas)
    drawSky();

    if (state === 'PLAYING') {
        pipeManager.update();
        pipeManager.draw();
        ground.update();
        ground.draw();
        bird.update();
        updateTrails(dt);
        bird.draw();
        updateFloats();
        dom.hudScore.textContent = score;

        // Update combo HUD
        if (combo >= 2 && gameSettings.comboHud) {
            dom.hudCombo.textContent = `🔥 ${combo} combo` + (comboMultiplier > 1 ? ` (x${comboMultiplier})` : '');
            dom.hudCombo.style.color = combo >= 10 ? '#f5a623' : combo >= 5 ? '#ff6b8a' : 'rgba(255,255,255,0.6)';
        } else {
            dom.hudCombo.textContent = '';
        }

        // Combo flash effect on canvas
        if (comboFlash > 0) {
            comboFlash -= dt;
            ctx.fillStyle = `rgba(245,166,35,${comboFlash * 0.15})`;
            ctx.fillRect(0, 0, CONFIG.BASE_W, Math.max(CONFIG.BASE_H, canvasH));
        }

        // --- TIME ATTACK: countdown timer ---
        if (currentGameMode === 'timeattack') {
            modeTimer -= dt;
            if (modeTimer <= 0) {
                modeTimer = 0;
                gameOver();
            }
            if (dom.hudTimer) {
                dom.hudTimer.textContent = `\u23f1 ${modeTimer.toFixed(1)}`;
                if (modeTimer <= 5) dom.hudTimer.classList.add('danger');
                else dom.hudTimer.classList.remove('danger');
            }
        }

        // --- DRUNK MODE: flip controls periodically ---
        if (currentGameMode === 'drunk') {
            drunkFlipTimer -= dt;
            if (drunkFlipTimer <= 0) {
                drunkInverted = !drunkInverted;
                drunkFlipTimer = DRUNK_FLIP_INTERVAL;
                if (dom.drunkInd) {
                    dom.drunkInd.textContent = drunkInverted ? '\ud83d\udd04 INVERTED!' : '\ud83d\udc4d NORMAL!';
                    dom.drunkInd.classList.add('show');
                    setTimeout(() => { if (dom.drunkInd) dom.drunkInd.classList.remove('show'); }, 1200);
                }
                if (drunkInverted) {
                    addFloat('\ud83e\udd2a Controls Flipped!', CONFIG.BASE_W / 2, 180, '#a78bfa');
                } else {
                    addFloat('\ud83d\udc4d Back to Normal!', CONFIG.BASE_W / 2, 180, '#5cb85c');
                }
            }
        }
    } else if (state === 'DYING') {
        // Death freeze — show the scene frozen
        pipeManager.draw();
        ground.draw();
        updateTrails(dt);
        bird.draw();
        // Red flash that fades
        deathTimer -= dt;
        const flashAlpha = Math.max(0, 0.2 * (deathTimer / 0.6));
        ctx.fillStyle = `rgba(255, 30, 30, ${flashAlpha})`;
        ctx.fillRect(0, 0, CONFIG.BASE_W, Math.max(CONFIG.BASE_H, canvasH));
    } else if (state === 'CONTINUE') {
        // Continue screen — show frozen scene behind the overlay
        pipeManager.draw();
        ground.draw();
        bird.draw();
    } else if (state === 'OVER' || state === 'PAUSED' || state === 'COUNTDOWN') {
        pipeManager.draw();
        ground.draw();
        bird.draw();
    } else {
        // Menu / Select / Loading — show idle scene
        ground.draw();
        bird.drawIdle();
    }

    ctx.restore();
    requestAnimationFrame(loop);
}

// ---------- INPUT ----------
let lastTapTime = 0;
canvas.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    // Debounce rapid taps (< 50ms apart)
    const now = performance.now();
    if (now - lastTapTime < 50) return;
    lastTapTime = now;
    if (state === 'PLAYING') bird.flap();
});

document.addEventListener('keydown', (e) => {
    if (e.code === 'Space' || e.code === 'ArrowUp') {
        e.preventDefault();
        if (state === 'PLAYING') bird.flap();
    }
    if (e.code === 'KeyP' || e.code === 'Escape') togglePause();
});

function togglePause() {
    if (state === 'PLAYING') {
        state = 'PAUSED';
        GameMusic.pause();
        setScreen('paused');
    } else if (state === 'PAUSED') {
        state = 'PLAYING';
        setScreen('playing');
        GameMusic.resume();
    }
}

// ---------- NAVIGATION ----------
document.getElementById('playBtn').addEventListener('click', () => {
    stopAmbient(); // stop chill music when entering game
    setScreen('mode');
    state = 'MODE_SELECT';
});

// --- MODE SELECT HANDLERS ---
document.querySelectorAll('.mode-card').forEach(card => {
    card.addEventListener('click', () => {
        document.querySelectorAll('.mode-card').forEach(c => c.classList.remove('selected'));
        card.classList.add('selected');
        currentGameMode = card.dataset.mode;
    });
});

document.getElementById('modeNextBtn').addEventListener('click', () => {
    setScreen('select');
    state = 'SELECT';
});

document.getElementById('modeBackBtn').addEventListener('click', () => {
    setScreen('menu');
    state = 'MENU';
    startAmbient();
});

// ---------- MYSTERY BOX LOGIC (Subway Surfers Style) ----------
const RARITY_COLORS = { common: '#999', rare: '#4a9eff', epic: '#a78bfa', legendary: '#f5a623' };

function showMysteryBoxModal() {
    const wrap = document.getElementById('boxIconWrap');
    wrap.className = 'box-icon-wrap box-phase-idle';
    document.getElementById('boxEmoji').textContent = '📦';
    document.getElementById('boxTitle').textContent = 'Mystery Box!';
    document.getElementById('boxDesc').textContent = 'You earned a Mystery Box! 🎉';
    document.getElementById('boxTextArea').style.display = '';
    document.getElementById('openBoxBtn').classList.remove('hidden');
    document.getElementById('boxRewardArea').style.opacity = '0';
    document.getElementById('boxRewardArea').style.transform = 'scale(0) translateY(30px)';
    document.getElementById('closeBoxBtn').classList.add('hidden');
    document.getElementById('boxSparkleArea').innerHTML = '';
    document.getElementById('mysteryBoxModal').classList.remove('hidden');
}

function rollMysteryReward() {
    const r = Math.random();
    let targetRarity = 'common';
    if (r > 0.97) targetRarity = 'legendary';
    else if (r > 0.85) targetRarity = 'epic';
    else if (r > 0.60) targetRarity = 'rare';

    const allItems = [
        ...SKINS.map(s => ({...s, type: 'Skin', array: unlockedSkins})),
        ...TRAILS.map(s => ({...s, type: 'Trail', array: unlockedTrails})),
        ...BACKGROUNDS.map(s => ({...s, type: 'Background', array: unlockedBgs})),
        ...PILLARS.map(s => ({...s, type: 'Pillar', array: unlockedPillars}))
    ];

    let pool = allItems.filter(i => i.rarity === targetRarity && !i.array.includes(i.id) && i.price > 0);
    if (pool.length === 0) pool = allItems.filter(i => !i.array.includes(i.id) && i.price > 0);

    if (pool.length > 0) {
        const item = pool[Math.floor(Math.random() * pool.length)];
        item.array.push(item.id);
        saveStoreData();
        return item;
    }
    // All items owned — give coins
    playerCoins += 150;
    saveStoreData();
    updateCoinDisplay();
    return null;
}

function spawnBoxSparkles(color) {
    const area = document.getElementById('boxSparkleArea');
    area.innerHTML = '';
    for (let i = 0; i < 20; i++) {
        const s = document.createElement('div');
        s.className = 'sparkle';
        const angle = (Math.PI * 2 / 20) * i + Math.random() * 0.5;
        const dist = 60 + Math.random() * 80;
        const tx = Math.cos(angle) * dist;
        const ty = Math.sin(angle) * dist;
        s.style.cssText = `left:50%;top:50%;width:${4+Math.random()*6}px;height:${4+Math.random()*6}px;background:${color};--tx:${tx}px;--ty:${ty}px;animation:sparkleFly ${0.6+Math.random()*0.6}s ease-out ${Math.random()*0.3}s forwards;margin-left:-3px;margin-top:-3px;`;
        area.appendChild(s);
    }
}

document.getElementById('openBoxBtn').addEventListener('click', () => {
    const wrap = document.getElementById('boxIconWrap');
    const btn = document.getElementById('openBoxBtn');
    btn.classList.add('hidden');
    document.getElementById('boxTitle').textContent = 'Opening...';
    document.getElementById('boxDesc').textContent = '';

    // Phase 1: Shake (1.5s)
    wrap.className = 'box-icon-wrap box-phase-shake';
    if (navigator.vibrate) try { navigator.vibrate([50,30,50,30,50,30,80,40,100]); } catch(e) {}

    setTimeout(() => {
        // Phase 2: Burst (0.5s)
        wrap.className = 'box-icon-wrap box-phase-burst';
        const reward = rollMysteryReward();
        const clr = reward ? (RARITY_COLORS[reward.rarity] || '#f5a623') : '#f5a623';
        spawnBoxSparkles(clr);
        document.getElementById('boxTextArea').style.display = 'none';

        setTimeout(() => {
            // Phase 3: Reveal
            wrap.className = 'box-icon-wrap box-phase-reveal';
            wrap.style.setProperty('--rarity-clr', clr);
            document.getElementById('boxEmoji').textContent = '';

            const revealArea = document.getElementById('boxRewardArea');
            revealArea.style.setProperty('--rarity-clr', clr);
            if (reward) {
                document.getElementById('boxRewardEmoji').textContent = reward.emoji;
                document.getElementById('boxRewardName').textContent = `${reward.type}: ${reward.name}`;
                const rarityEl = document.getElementById('boxRewardRarity');
                rarityEl.textContent = reward.rarity;
                rarityEl.className = `reveal-rarity r-${reward.rarity}`;
            } else {
                document.getElementById('boxRewardEmoji').textContent = '🪙';
                document.getElementById('boxRewardName').textContent = '+150 Coins!';
                const rarityEl = document.getElementById('boxRewardRarity');
                rarityEl.textContent = 'All Items Owned';
                rarityEl.className = 'reveal-rarity r-epic';
            }
            // Animate reveal in
            revealArea.style.opacity = '1';
            revealArea.style.transform = 'scale(1) translateY(0)';
            document.getElementById('closeBoxBtn').classList.remove('hidden');

            showNotification(
                reward ? '🎁 New Item!' : '🪙 Coins!',
                reward ? `Unlocked ${reward.name}!` : 'Got 150 coins!',
                reward ? reward.emoji : '🪙'
            );
        }, 600);
    }, 1500);
});

document.getElementById('closeBoxBtn').addEventListener('click', () => {
    document.getElementById('mysteryBoxModal').classList.add('hidden');
});

// Settings button
document.getElementById('settingsBtn').addEventListener('click', () => {
    const settingsScreen = document.getElementById('settingsScreen');
    if (settingsScreen && !settingsScreen.classList.contains('hidden')) {
        setScreen('menu');
    } else {
        setScreen('settings');
        loadSettingsUI();
    }
});
document.getElementById('settingsBackBtn').addEventListener('click', () => {
    setScreen('menu');
});

// Photo upload — camera + gallery system
let selectedSrc = ''; // empty = using default funny face
let hasCustomPhoto = false;

// ---------- FACE CROP TOOL ----------
const cropOverlay = document.getElementById('cropOverlay');
const cropCanvas = document.getElementById('cropCanvas');
const cropCtx = cropCanvas.getContext('2d');
const cropZoomSlider = document.getElementById('cropZoom');
let cropImg = null;
let cropScale = 1;
let cropOffX = 0, cropOffY = 0;
let cropDragging = false;
let cropLastX = 0, cropLastY = 0;
let cropTouchDist = 0; // for pinch zoom

function openCropTool(imageSrc) {
    cropImg = new Image();
    cropImg.onload = () => {
        cropScale = 1;
        cropOffX = 0;
        cropOffY = 0;
        cropZoomSlider.value = '1';

        // Auto-fit: scale image so shorter side fills the crop circle
        const size = 520;
        const fitScale = size / Math.min(cropImg.width, cropImg.height);
        cropScale = fitScale;
        cropZoomSlider.min = (fitScale * 0.5).toFixed(2);
        cropZoomSlider.max = (fitScale * 3).toFixed(2);
        cropZoomSlider.value = fitScale.toFixed(2);
        cropOffX = (size - cropImg.width * cropScale) / 2;
        cropOffY = (size - cropImg.height * cropScale) / 2;

        drawCrop();
        cropOverlay.classList.remove('hidden');
    };
    cropImg.src = imageSrc;
}

function drawCrop() {
    const size = 520;
    cropCtx.clearRect(0, 0, size, size);
    if (!cropImg) return;
    cropCtx.drawImage(cropImg, cropOffX, cropOffY, cropImg.width * cropScale, cropImg.height * cropScale);
}

// Mouse/touch drag
const cropWrap = cropCanvas.parentElement;
cropWrap.addEventListener('pointerdown', (e) => {
    cropDragging = true;
    cropLastX = e.clientX;
    cropLastY = e.clientY;
    cropWrap.setPointerCapture(e.pointerId);
});
cropWrap.addEventListener('pointermove', (e) => {
    if (!cropDragging) return;
    const dx = e.clientX - cropLastX;
    const dy = e.clientY - cropLastY;
    // Scale pointer movement to canvas coords (canvas is 520 but displayed at 260)
    cropOffX += dx * 2;
    cropOffY += dy * 2;
    cropLastX = e.clientX;
    cropLastY = e.clientY;
    drawCrop();
});
cropWrap.addEventListener('pointerup', () => { cropDragging = false; });
cropWrap.addEventListener('pointercancel', () => { cropDragging = false; });

// Pinch zoom via touch events
cropWrap.addEventListener('touchstart', (e) => {
    if (e.touches.length === 2) {
        const dx = e.touches[0].clientX - e.touches[1].clientX;
        const dy = e.touches[0].clientY - e.touches[1].clientY;
        cropTouchDist = Math.sqrt(dx * dx + dy * dy);
    }
}, { passive: true });
cropWrap.addEventListener('touchmove', (e) => {
    if (e.touches.length === 2) {
        const dx = e.touches[0].clientX - e.touches[1].clientX;
        const dy = e.touches[0].clientY - e.touches[1].clientY;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const delta = dist / cropTouchDist;
        cropScale *= delta;
        cropScale = Math.max(parseFloat(cropZoomSlider.min), Math.min(parseFloat(cropZoomSlider.max), cropScale));
        cropZoomSlider.value = cropScale.toFixed(2);
        cropTouchDist = dist;
        drawCrop();
    }
}, { passive: true });

// Slider zoom
cropZoomSlider.addEventListener('input', () => {
    const center = 260; // center of 520 canvas
    const oldScale = cropScale;
    cropScale = parseFloat(cropZoomSlider.value);
    // Zoom toward center
    const ratio = cropScale / oldScale;
    cropOffX = center - (center - cropOffX) * ratio;
    cropOffY = center - (center - cropOffY) * ratio;
    drawCrop();
});

// Confirm crop
document.getElementById('cropConfirm').addEventListener('click', () => {
    // Extract circular crop as square image
    const outSize = 256;
    const outCanvas = document.createElement('canvas');
    outCanvas.width = outSize;
    outCanvas.height = outSize;
    const octx = outCanvas.getContext('2d');

    // Draw the crop canvas content scaled down
    octx.drawImage(cropCanvas, 0, 0, 520, 520, 0, 0, outSize, outSize);

    selectedSrc = outCanvas.toDataURL('image/png');
    dom.facePreview.src = selectedSrc;
    dom.faceZone.classList.add('has-photo');
    hasCustomPhoto = true;
    cropOverlay.classList.add('hidden');
});

// Cancel crop
document.getElementById('cropCancel').addEventListener('click', () => {
    cropOverlay.classList.add('hidden');
});

// Shared handler for both camera and gallery inputs
function handlePhotoUpload(e) {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
        openCropTool(ev.target.result);
    };
    reader.readAsDataURL(file);
    // Reset input so same file can be re-selected
    e.target.value = '';
}

document.getElementById('cameraInput').addEventListener('change', handlePhotoUpload);
document.getElementById('galleryInput').addEventListener('change', handlePhotoUpload);

// Camera button opens front camera
document.getElementById('cameraBtn').addEventListener('click', () => {
    document.getElementById('cameraInput').click();
});

// Gallery button opens file picker
document.getElementById('galleryBtn').addEventListener('click', () => {
    document.getElementById('galleryInput').click();
});

// Skip face — use funny default
document.getElementById('skipFaceBtn').addEventListener('click', () => {
    selectedSrc = '';
    hasCustomPhoto = false;
    dom.facePreview.src = 'assets/default_face.png';
    dom.faceZone.classList.remove('has-photo');
});

// Go button — with validation
document.getElementById('goBtn').addEventListener('click', () => {
    if (countdownActive) return;

    // Validate name
    const name = dom.nameInput.value.trim();
    if (!name) {
        dom.nameInput.classList.add('error');
        dom.nameError.textContent = 'Please enter victim\'s name!';
        setTimeout(() => dom.nameInput.classList.remove('error'), 500);
        dom.nameInput.focus();
        return;
    }
    dom.nameError.textContent = '';
    victimName = name;

    // Init audio context on user gesture
    if (!audioCtx) {
        try { audioCtx = new (window.AudioContext || window.webkitAudioContext)(); } catch(e) {}
    }

    let startFired = false;
    const startAfterLoad = () => {
        if (startFired) return;
        startFired = true;
        playerImg.onload = null;
        playerImg.onerror = null;
        countdown(beginGame);
    };

    // Use uploaded photo or default funny face
    const faceSrc = selectedSrc || 'assets/default_face.png';
    playerImg.onload = startAfterLoad;
    playerImg.onerror = startAfterLoad;
    playerImg.src = faceSrc;
    // data URIs may load sync, give a tick
    if (faceSrc.startsWith('data:')) setTimeout(startAfterLoad, 50);
});

// Pre-challenge button
document.getElementById('challengePreBtn').addEventListener('click', () => {
    // Validate name first
    const name = dom.nameInput.value.trim();
    if (!name) {
        dom.nameInput.classList.add('error');
        dom.nameError.textContent = 'Please enter victim\'s name!';
        setTimeout(() => dom.nameInput.classList.remove('error'), 500);
        dom.nameInput.focus();
        return;
    }
    dom.nameError.textContent = '';
    victimName = name;

    const url = new URL(window.location.href);
    url.searchParams.set('victim', victimName);
    url.searchParams.set('challenge', '1');
    const linkStr = url.toString();

    // Generate temp card to share the picture
    const tempFace = new Image();
    tempFace.src = selectedSrc || 'assets/default_face.png';
    tempFace.onload = () => {
        const sc = generateShareCard(true, tempFace);
        sc.toBlob(blob => {
            if (!blob) return;
            const file = new File([blob], 'floppy_challenge.png', { type: 'image/png' });
            if (navigator.share && navigator.canShare && navigator.canShare({ files: [file] })) {
                navigator.share({
                    title: `I challenge ${victimName}!`,
                    text: `Beat me in Floppy Dost! \ud83c\udfae`,
                    url: linkStr,
                    files: [file]
                }).catch(() => fallbackPreLink(linkStr));
            } else {
                fallbackPreLink(linkStr);
            }
        });
    };
    if (tempFace.complete && tempFace.src) tempFace.onload();
});

function fallbackPreLink(str) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(str).then(() => {
            document.getElementById('preLinkToast').textContent = '\u2705 Link copied!';
        }).catch(() => fallbackCopyLinkRaw(str, 'preLinkToast'));
    } else {
        fallbackCopyLinkRaw(str, 'preLinkToast');
    }
}

function fallbackCopyLinkRaw(str, toastId) {
    const ta = document.createElement('textarea');
    ta.value = str;
    ta.style.cssText = 'position:fixed;left:-9999px';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); } catch(e) {}
    document.body.removeChild(ta);
    document.getElementById(toastId).textContent = '\u2705 Link copied!';
}

// Credits button (from Settings)
const credBtnEl = document.getElementById('settingsCreditsBtn');
if (credBtnEl) credBtnEl.addEventListener('click', () => {
    setScreen('credits');
});
document.getElementById('creditsBackBtn').addEventListener('click', () => {
    setScreen('settings');
    loadSettingsUI();
});

// Guide button (from Settings)
const guideBtnEl = document.getElementById('settingsGuideBtn');
if (guideBtnEl) guideBtnEl.addEventListener('click', () => {
    setScreen('guide');
});
document.getElementById('guideBackBtn').addEventListener('click', () => {
    setScreen('settings');
    loadSettingsUI();
});

// Stats button
document.getElementById('statsBtn').addEventListener('click', () => {
    // Populate stats
    let data;
    if (currentUser) {
        data = getUserData(currentUser) || {};
        document.getElementById('statsNote').textContent = `Signed in as ${currentUser}`;
    } else {
        data = JSON.parse(localStorage.getItem('floppyDostGuestStats') || '{}');
        data.bestScore = parseInt(localStorage.getItem('floppyDostBest') || '0');
        document.getElementById('statsNote').textContent = 'Playing as Guest — Sign in to save!';
    }
    document.getElementById('statBest').textContent = data.bestScore || bestScore || 0;
    document.getElementById('statGames').textContent = data.totalGames || 0;
    document.getElementById('statTotal').textContent = data.totalScore || 0;
    document.getElementById('statCombo').textContent = data.bestCombo || 0;
    document.getElementById('statPerfects').textContent = data.perfects || 0;
    const r = getRank(data.bestScore || bestScore || 0);
    document.getElementById('statRank').textContent = `${r.emoji} ${r.label}`;
    setScreen('stats');
});
document.getElementById('statsBackBtn').addEventListener('click', () => {
    setScreen('menu');
});

// Leaderboards button
document.getElementById('leaderboardBtn').addEventListener('click', () => {
    setScreen('leaderboard');
    loadLeaderboard();
});
document.getElementById('leaderboardBackBtn').addEventListener('click', () => {
    setScreen('menu');
});

async function loadLeaderboard() {
    const listEl = document.getElementById('leaderboardList');
    listEl.innerHTML = '<div class="title-sub" style="margin-top:20px;">Loading players...</div>';
    
    if (!window.db) {
        listEl.innerHTML = '<div class="title-sub" style="margin-top:20px;">Cloud sync not connected.</div>';
        return;
    }
    
    try {
        const snapshot = await window.db.ref('users').orderByChild('bestScore').limitToLast(50).once('value');
        const users = [];
        snapshot.forEach(child => {
            if (child.val().bestScore > 0) {
                users.push({ username: child.key, ...child.val() });
            }
        });
        
        // Firebase sorts ascending by default, so reverse it
        users.reverse();
        
        let html = '';
        users.forEach((u, i) => {
            const rank = i + 1;
            const rankEmoji = rank === 1 ? '🥇' : rank === 2 ? '🥈' : rank === 3 ? '🥉' : '🏅';
            const tier = getRank(u.bestScore || 0);
            html += `
                <div class="lb-item ${u.username === currentUser ? 'highlight' : ''}">
                    <div class="lb-rank">${rankEmoji}<br><span style="font-size:10px">${rank}</span></div>
                    <div class="lb-user">
                        <span class="lb-name">${u.username}</span>
                        <span class="lb-tier">${tier.emoji} ${tier.label}</span>
                    </div>
                    <div class="lb-score">${u.bestScore || 0}</div>
                </div>
            `;
        });
        
        if (!html) html = '<div class="title-sub" style="margin-top:20px;">No players yet.</div>';
        listEl.innerHTML = html;
        
    } catch (e) {
        console.error(e);
        listEl.innerHTML = '<div class="title-sub" style="margin-top:20px;">Error loading leaderboard.</div>';
    }
}

// Achievement dismiss
document.getElementById('achieveDismiss').addEventListener('click', () => {
    dom.achieve.classList.add('hidden');
});

// ---------- MULTIPLAYER ----------
document.getElementById('multiplayerBtn').addEventListener('click', () => {
    document.getElementById('multiplayerModal').classList.remove('hidden');
});
document.getElementById('multiplayerClose').addEventListener('click', () => {
    document.getElementById('multiplayerModal').classList.add('hidden');
});

// ---------- STORE RENDERER ----------
let currentStoreTab = 'skins';

function renderStore() {
    const grid = document.getElementById('skinsGrid');
    if (!grid) return;
    grid.innerHTML = '';

    // Determine current dataset and state arrays based on tab
    let items, equipped, unlocked, typeName;
    if (currentStoreTab === 'skins') {
        items = SKINS; equipped = equippedSkin; unlocked = unlockedSkins; typeName = 'Skin';
    } else if (currentStoreTab === 'trails') {
        items = TRAILS; equipped = equippedTrail; unlocked = unlockedTrails; typeName = 'Trail';
    } else if (currentStoreTab === 'bgs') {
        items = BACKGROUNDS; equipped = equippedBg; unlocked = unlockedBgs; typeName = 'Background';
    } else if (currentStoreTab === 'pillars') {
        items = PILLARS; equipped = equippedPillar; unlocked = unlockedPillars; typeName = 'Pillar';
    }

    // Update preview
    const equippedData = items.find(s => s.id === equipped) || items[0];
    document.getElementById('skinPreviewEmoji').textContent = equippedData.emoji;
    document.getElementById('skinPreviewName').textContent = equippedData.name + ' — ' + equippedData.desc;

    for (const item of items) {
        const owned = unlocked.includes(item.id);
        const isEquipped = equipped === item.id;
        const canAfford = playerCoins >= item.price;

        let extraClass = '';
        if (item.rarity === 'epic') extraClass = ' item-epic';
        if (item.rarity === 'legendary') extraClass = ' item-legendary';
        
        const div = document.createElement('div');
        div.className = 'skin-item' + (isEquipped ? ' equipped' : '') + (!owned && !canAfford ? ' locked' : '') + extraClass;
        div.innerHTML = `
            <div class="skin-emoji">${item.emoji}</div>
            <div class="skin-name">${item.name}</div>
            <div class="skin-rarity rarity-${item.rarity}">${item.rarity}</div>
            ${isEquipped ? '<div class="skin-price free">Equipped</div>' :
              owned ? '<div class="skin-price free">Owned</div>' :
              item.price === 0 ? '<div class="skin-price free">Free</div>' :
              `<div class="skin-price">${canAfford ? '🪙' : '🔒'} ${item.price}</div>`}
        `;
        div.addEventListener('click', () => {
            if (isEquipped) return;
            if (owned || item.price === 0) {
                // Equip logic
                if (currentStoreTab === 'skins') equippedSkin = item.id;
                else if (currentStoreTab === 'trails') equippedTrail = item.id;
                else if (currentStoreTab === 'bgs') equippedBg = item.id;
                else if (currentStoreTab === 'pillars') equippedPillar = item.id;
                
                if (!unlocked.includes(item.id)) {
                    if (currentStoreTab === 'skins') unlockedSkins.push(item.id);
                    else if (currentStoreTab === 'trails') unlockedTrails.push(item.id);
                    else if (currentStoreTab === 'bgs') unlockedBgs.push(item.id);
                    else if (currentStoreTab === 'pillars') unlockedPillars.push(item.id);
                }
                
                saveStoreData();
                showNotification('Equipped', `You equipped the ${item.name} ${typeName}!`, item.emoji);
                renderStore();
            } else if (canAfford) {
                // Buy logic
                playerCoins -= item.price;
                
                if (currentStoreTab === 'skins') { unlockedSkins.push(item.id); equippedSkin = item.id; }
                else if (currentStoreTab === 'trails') { unlockedTrails.push(item.id); equippedTrail = item.id; }
                else if (currentStoreTab === 'bgs') { unlockedBgs.push(item.id); equippedBg = item.id; }
                else if (currentStoreTab === 'pillars') { unlockedPillars.push(item.id); equippedPillar = item.id; }
                
                saveStoreData();
                updateCoinDisplay();
                showNotification('Purchased!', `You unlocked the ${item.name} ${typeName}!`, '🎉');
                renderStore();
            } else {
                showNotification('Not Enough Coins', `You need ${item.price} coins for this!`, '❌');
            }
        });
        grid.appendChild(div);
    }
}

// Store Tab Listeners (Sub-tabs)
document.querySelectorAll('.store-tab').forEach(tabBtn => {
    tabBtn.addEventListener('click', (e) => {
        const tab = e.target.dataset.tab;
        document.querySelectorAll('.store-tab').forEach(b => b.classList.remove('active'));
        e.target.classList.add('active');
        currentStoreTab = tab;
        renderStore();
    });
});

// Parent Store Tabs
const tabShopBtn = document.getElementById('tabShopBtn');
const tabRewardsBtn = document.getElementById('tabRewardsBtn');
const shopContainer = document.getElementById('shopContainer');
const rewardsContainer = document.getElementById('rewardsContainer');

if (tabShopBtn) tabShopBtn.addEventListener('click', () => {
    tabShopBtn.classList.replace('btn-ghost', 'btn-blue');
    tabRewardsBtn.classList.replace('btn-blue', 'btn-ghost');
    shopContainer.style.display = 'flex';
    rewardsContainer.style.display = 'none';
});

if (tabRewardsBtn) tabRewardsBtn.addEventListener('click', () => {
    tabRewardsBtn.classList.replace('btn-ghost', 'btn-blue');
    tabShopBtn.classList.replace('btn-blue', 'btn-ghost');
    rewardsContainer.style.display = 'flex';
    shopContainer.style.display = 'none';
});

// Rewards Buttons
const btnRewardsDaily = document.getElementById('btnRewardsDaily');
if (btnRewardsDaily) btnRewardsDaily.addEventListener('click', openDailyFromStore);

const btnRewardsSpin = document.getElementById('btnRewardsSpin');
if (btnRewardsSpin) btnRewardsSpin.addEventListener('click', openSpinFromStore);

// Sign-in gate helper
function showSignInGate(featureName) {
    document.getElementById('gateFeatureName').textContent = featureName;
    document.getElementById('signInGate').classList.remove('hidden');
}

document.getElementById('gateSignIn').addEventListener('click', () => {
    document.getElementById('signInGate').classList.add('hidden');
    setScreen('auth');
});
document.getElementById('gateClose').addEventListener('click', () => {
    document.getElementById('signInGate').classList.add('hidden');
});

// Store button — requires sign-in
document.getElementById('skinsBtn').addEventListener('click', () => {
    if (!currentUser) {
        showSignInGate('Store 🛒');
        return;
    }
    renderStore();
    setScreen('skins');
});
document.getElementById('skinsBackBtn').addEventListener('click', () => {
    setScreen('menu');
});

// ---------- DAILY REWARDS ----------
function openDailyReward() {
    const daily = getDailyData();
    checkStreak(daily);
    const today = getTodayStr();
    const alreadyClaimed = daily.lastClaim === today;
    const streakDay = daily.streak % DAILY_REWARDS.length;
    const loopCount = Math.floor(daily.streak / DAILY_REWARDS.length);
    const reward = DAILY_REWARDS[streakDay];

    // Build streak display
    const streakEl = document.getElementById('rewardStreak');
    streakEl.innerHTML = '';
    for (let i = 0; i < DAILY_REWARDS.length; i++) {
        const d = document.createElement('div');
        const isClaimed = i < streakDay || (i === streakDay && alreadyClaimed);
        const isToday = i === streakDay && !alreadyClaimed;
        d.className = 'reward-day' + (isClaimed ? ' claimed' : '') + (isToday ? ' today' : '');
        d.innerHTML = `<div class="rd-emoji">${isClaimed ? '✅' : isToday ? '🎁' : '🔒'}</div><div>D${i + 1}</div>`;
        streakEl.appendChild(d);
    }

    document.getElementById('rewardAmount').textContent = alreadyClaimed ? 'Claimed ✅' : `+${reward} 🪙`;
    document.getElementById('dailyDesc').textContent = alreadyClaimed ?
        `Come back tomorrow for Day ${((streakDay + 1) % DAILY_REWARDS.length) + 1} reward!` :
        `Day ${streakDay + 1} of 7 — Claim your coins!`;

    const claimBtn = document.getElementById('dailyClaim');
    if (alreadyClaimed) {
        claimBtn.textContent = '✅ Already Claimed';
        claimBtn.style.opacity = '0.5';
        claimBtn.style.pointerEvents = 'none';
    } else {
        claimBtn.textContent = `🎁 Claim +${reward} Coins`;
        claimBtn.style.opacity = '1';
        claimBtn.style.pointerEvents = 'auto';
    }

    document.getElementById('dailyModal').classList.remove('hidden');
}

function openDailyFromStore() {
    if (!currentUser) {
        showSignInGate('Daily Rewards 🎁');
        return;
    }
    openDailyReward();
}

const dailyBtnEl = document.getElementById('dailyBtn');
if (dailyBtnEl) dailyBtnEl.addEventListener('click', () => {
    if (!currentUser) {
        showSignInGate('Daily Rewards 🎁');
        return;
    }
    openDailyReward();
});

document.getElementById('dailyClaim').addEventListener('click', () => {
    const daily = getDailyData();
    const today = getTodayStr();
    if (daily.lastClaim === today) return;

    const reward = DAILY_REWARDS[daily.streak % DAILY_REWARDS.length];
    playerCoins += reward;
    daily.streak++;
    daily.lastClaim = today;
    saveDailyData(daily);
    saveStoreData();
    updateCoinDisplay();

    // Refresh the UI
    document.getElementById('rewardAmount').textContent = 'Claimed ✅';
    document.getElementById('dailyClaim').textContent = '✅ Claimed!';
    document.getElementById('dailyClaim').style.opacity = '0.5';
    document.getElementById('dailyClaim').style.pointerEvents = 'none';

    showNotification('Daily Reward', `Claimed +${reward} coins! Come back tomorrow.`, '🎁');

    // Refresh streak
    openDailyReward();
    
    // Ask for notification permission after they claim a reward (better UX than asking mid-game)
    if (typeof askNotificationPermissionOnce === 'function') {
        askNotificationPermissionOnce();
    }
});

document.getElementById('dailyClose').addEventListener('click', () => {
    document.getElementById('dailyModal').classList.add('hidden');
});

// ---------- LUCKY SPIN WHEEL ----------
const SPIN_REWARDS = [
    { label: "10 🪙", value: 10, bg: "#e74c3c" },
    { label: "25 🪙", value: 25, bg: "#e67e22" },
    { label: "50 🪙", value: 50, bg: "#f1c40f" },
    { label: "Mystery", value: "box", bg: "#9b59b6" },
    { label: "100 🪙", value: 100, bg: "#3498db" },
    { label: "200 🪙", value: 200, bg: "#2ecc71" }
];

let spinRotation = 0;
let isSpinning = false;
let wheelDrawn = false;

function drawSpinWheel() {
    const canvas = document.getElementById('spinCanvas');
    const cctx = canvas.getContext('2d');
    const cx = canvas.width / 2;
    const cy = canvas.height / 2;
    const r = cx - 2;
    const sliceAngle = (2 * Math.PI) / SPIN_REWARDS.length;

    cctx.clearRect(0, 0, canvas.width, canvas.height);

    for (let i = 0; i < SPIN_REWARDS.length; i++) {
        const startAngle = i * sliceAngle - Math.PI / 2 - sliceAngle / 2;
        const endAngle = startAngle + sliceAngle;
        
        cctx.beginPath();
        cctx.moveTo(cx, cy);
        cctx.arc(cx, cy, r, startAngle, endAngle);
        cctx.closePath();
        cctx.fillStyle = SPIN_REWARDS[i].bg;
        cctx.fill();
        cctx.lineWidth = 2;
        cctx.strokeStyle = "rgba(255,255,255,0.2)";
        cctx.stroke();

        cctx.save();
        cctx.translate(cx, cy);
        cctx.rotate(startAngle + sliceAngle / 2);
        cctx.textAlign = "right";
        cctx.fillStyle = "#fff";
        cctx.font = "bold 16px Nunito";
        cctx.fillText(SPIN_REWARDS[i].label, r - 15, 6);
        cctx.restore();
    }
    wheelDrawn = true;
}

function openSpinFromStore() {
    if (!currentUser) {
        showSignInGate('Lucky Spin Wheel 🎰');
        return;
    }
    document.getElementById('spinModal').classList.remove('hidden');
    if (!wheelDrawn) drawSpinWheel();
    
    const daily = getDailyData();
    const today = getTodayStr();
    if (daily.lastSpin === today) {
        lockSpinButton();
    } else {
        document.getElementById('spinPlayBtn').textContent = "🎰 Spin (Free)";
        document.getElementById('spinPlayBtn').style.pointerEvents = "auto";
        document.getElementById('spinPlayBtn').style.opacity = "1";
        document.getElementById('spinResultAmount').classList.add('hidden');
    }
}

const spinBtnEl = document.getElementById('spinBtn');
if (spinBtnEl) spinBtnEl.addEventListener('click', openSpinFromStore);

const cornerSpinBtnEl = document.getElementById('cornerSpinBtn');
if (cornerSpinBtnEl) cornerSpinBtnEl.addEventListener('click', openSpinFromStore);

document.getElementById('spinClose').addEventListener('click', () => {
    if (isSpinning) return;
    document.getElementById('spinModal').classList.add('hidden');
});

function lockSpinButton() {
    const btn = document.getElementById('spinPlayBtn');
    btn.textContent = "⏱ Come back tomorrow";
    btn.style.opacity = "0.5";
    btn.style.pointerEvents = "none";
}

document.getElementById('spinPlayBtn').addEventListener('click', () => {
    if (isSpinning) return;
    
    const daily = getDailyData();
    const today = getTodayStr();
    if (daily.lastSpin === today) return;

    isSpinning = true;
    document.getElementById('spinPlayBtn').style.opacity = "0.5";
    document.getElementById('spinPlayBtn').style.pointerEvents = "none";
    document.getElementById('spinClose').style.pointerEvents = "none";
    document.getElementById('spinResultAmount').classList.add('hidden');

    const sliceAngle = 360 / SPIN_REWARDS.length;
    const stopIdx = Math.floor(Math.random() * SPIN_REWARDS.length);
    const extraSpins = 3600; // 10 full spins
    const currentBaseRot = Math.floor(spinRotation / 360) * 360;
    const targetRot = currentBaseRot + extraSpins + (360 - stopIdx * sliceAngle);
    spinRotation = targetRot;

    const canvas = document.getElementById('spinCanvas');
    canvas.style.transform = `rotate(${spinRotation}deg)`;

    setTimeout(() => {
        isSpinning = false;
        document.getElementById('spinClose').style.pointerEvents = "auto";
        
        const reward = SPIN_REWARDS[stopIdx];
        const resEl = document.getElementById('spinResultAmount');
        resEl.classList.remove('hidden');

        if (reward.value === 'box') {
            resEl.textContent = "🎁 Mystery Box!";
            document.getElementById('spinModal').classList.add('hidden');
            showMysteryBoxModal(); // using the correct function name
        } else {
            resEl.textContent = `+${reward.value} 🪙`;
            playerCoins += reward.value;
            updateCoinDisplay();
            showNotification('Lucky Spin', `Won ${reward.value} coins!`, '🎰');
        }

        daily.lastSpin = today;
        saveDailyData(daily);
        saveStoreData();
        lockSpinButton();

    }, 4000);
});

// ---------- AUTH LISTENERS ----------
let authMode = 'signin'; // 'signin' or 'signup'

// Helper to merge guest data to cloud account
const getGuestDataToMerge = () => {
    return {
        bestScore: parseInt(localStorage.getItem('floppyDostBest') || '0'),
        coins: parseInt(localStorage.getItem('floppyDostCoins') || '0'),
        unlockedSkins: JSON.parse(localStorage.getItem('floppyDostSkins') || '["none"]'),
        unlockedTrails: JSON.parse(localStorage.getItem('floppyDostTrails') || '["none"]'),
        unlockedBgs: JSON.parse(localStorage.getItem('floppyDostBgs') || '["default"]'),
        unlockedPillars: JSON.parse(localStorage.getItem('floppyDostPillars') || '["default"]'),
        equippedSkin: localStorage.getItem('floppyDostEqSkin') || 'none',
        equippedTrail: localStorage.getItem('floppyDostEqTrail') || 'none',
        equippedBg: localStorage.getItem('floppyDostEqBg') || 'default',
        equippedPillar: localStorage.getItem('floppyDostEqPillar') || 'default',
        totalGames: JSON.parse(localStorage.getItem('floppyDostGuestStats') || '{}').totalGames || 0,
        createdAt: Date.now()
    };
};

document.getElementById('authToggle').addEventListener('click', () => {
    authMode = authMode === 'signin' ? 'signup' : 'signin';
    const title = document.getElementById('authTitle');
    const sub = document.getElementById('authSub');
    const btn = document.getElementById('authSubmit');
    const toggle = document.getElementById('authToggle');
    document.getElementById('authError').textContent = '';

    if (authMode === 'signup') {
        title.textContent = '\ud83d\udcdd Sign Up';
        sub.textContent = 'Create your account';
        btn.textContent = '\u2705 Create Account';
        toggle.textContent = 'Already have an account? Sign In';
    } else {
        title.textContent = '\ud83d\udd12 Sign In';
        sub.textContent = 'Your progress is saved locally';
        btn.textContent = '\ud83d\udd13 Sign In';
        toggle.textContent = "Don't have an account? Sign Up";
    }
});

document.getElementById('authSubmit').addEventListener('click', async () => {
    const user = document.getElementById('authUser').value.trim().toLowerCase();
    const pass = document.getElementById('authPass').value;
    const errEl = document.getElementById('authError');
    const btn = document.getElementById('authSubmit');

    if (!user || user.length < 3) {
        errEl.textContent = 'Username must be at least 3 characters';
        document.getElementById('authUser').classList.add('error');
        setTimeout(() => document.getElementById('authUser').classList.remove('error'), 500);
        return;
    }
    if (!pass || pass.length < 6) {
        errEl.textContent = 'Password must be at least 6 characters';
        document.getElementById('authPass').classList.add('error');
        setTimeout(() => document.getElementById('authPass').classList.remove('error'), 500);
        return;
    }

    if (!window.auth || !window.db) {
        errEl.textContent = 'Cloud sync not connected. Check your internet.';
        return;
    }

    // Convert username to a dummy email for Firebase Auth
    // Convert username to a dummy email for Firebase Auth
    const email = user + "@floppydost.com";
    errEl.textContent = 'Connecting...';
    btn.style.pointerEvents = 'none';
    btn.style.opacity = '0.7';

    try {
        if (authMode === 'signup') {
            await window.auth.createUserWithEmailAndPassword(email, pass);
            // Create initial cloud data and inherit guest progress!
            const initData = getGuestDataToMerge();
            await window.db.ref('users/' + user).set(initData);
            
            // Sync to local cache
            const users = getUsers();
            users[user] = initData;
            saveUsers(users);
        } else {
            await window.auth.signInWithEmailAndPassword(email, pass);
            // Fetch latest cloud data and sync to local cache
            const snapshot = await window.db.ref('users/' + user).once('value');
            if (snapshot.exists()) {
                const users = getUsers();
                users[user] = snapshot.val();
                saveUsers(users);
            }
        }
        
        loginUser(user);
        state = 'MENU';
        setScreen('menu');
        startAmbient();
        
    } catch (e) {
        if (e.code === 'auth/email-already-in-use') errEl.textContent = 'Username already taken!';
        else if (e.code === 'auth/wrong-password' || e.code === 'auth/invalid-credential' || e.code === 'auth/invalid-login-credentials') {
            errEl.textContent = 'Wrong password or username!';
            document.getElementById('authPass').classList.add('error');
            setTimeout(() => document.getElementById('authPass').classList.remove('error'), 500);
        }
        else if (e.code === 'auth/user-not-found') errEl.textContent = 'Account not found. Sign up first!';
        else errEl.textContent = 'Error: ' + e.message;
    }
    
    errEl.textContent = errEl.textContent === 'Connecting...' ? '' : errEl.textContent;
    btn.style.pointerEvents = 'auto';
    btn.style.opacity = '1';
});

document.getElementById('authGoogle').addEventListener('click', async () => {
    if (!window.auth || !window.db) {
        alert("Cloud sync not connected. Check your internet.");
        return;
    }

    const provider = new firebase.auth.GoogleAuthProvider();
    const btn = document.getElementById('authGoogle');
    const originalText = btn.innerHTML;
    
    btn.style.pointerEvents = 'none';
    btn.style.opacity = '0.7';
    btn.innerHTML = 'Connecting...';

    try {
        const result = await window.auth.signInWithPopup(provider);
        const user = result.user;
        
        // Create a safe username for database key from email
        const safeUsername = user.email.split('@')[0].replace(/[^a-zA-Z0-9]/g, '').toLowerCase();
        
        // Fetch or create user data
        const snapshot = await window.db.ref('users/' + safeUsername).once('value');
        if (!snapshot.exists()) {
            const initData = getGuestDataToMerge();
            initData.google = true;
            await window.db.ref('users/' + safeUsername).set(initData);
            
            const users = getUsers();
            users[safeUsername] = initData;
            saveUsers(users);
        } else {
            const users = getUsers();
            users[safeUsername] = snapshot.val();
            saveUsers(users);
        }

        loginUser(safeUsername);
        
        state = 'MENU';
        setScreen('menu');
        startAmbient();
    } catch (error) {
        console.error(error);
        if (error.code !== 'auth/popup-closed-by-user' && error.code !== 'auth/cancelled-popup-request') {
            alert('Google Sign-In Error: ' + error.message);
        }
    }

    btn.style.pointerEvents = 'auto';
    btn.style.opacity = '1';
    btn.innerHTML = originalText;
});
// Skip / Guest mode
document.getElementById('authSkip').addEventListener('click', () => {
    currentUser = null;
    bestScore = parseInt(localStorage.getItem('floppyDostBest') || '0');
    updateMenuGreeting();
    state = 'MENU';
    setScreen('menu');
    startAmbient();
});

// Sign Out
document.getElementById('signOutBtn').addEventListener('click', () => {
    logoutUser();
    state = 'AUTH';
    setScreen('auth');
    // Clear auth fields
    document.getElementById('authUser').value = '';
    document.getElementById('authPass').value = '';
    document.getElementById('authError').textContent = '';
    stopAmbient();
});

document.getElementById('backBtn').addEventListener('click', () => {
    setScreen('menu');
    state = 'MENU';
    startAmbient();
});

document.getElementById('retryBtn').addEventListener('click', () => {
    if (countdownActive) return;
    countdown(beginGame);
});

document.getElementById('homeBtn').addEventListener('click', () => {
    resetAll();
    state = 'MENU';
    GameMusic.stopAll();
    setScreen('menu');
    startAmbient();
});

// ---------- WALLET EVENTS ----------
document.getElementById('coinDisplay').addEventListener('click', () => {
    if (state === 'PLAYING' || state === 'COUNTDOWN') return; // Don't open while actively playing
    setScreen('wallet');
});
document.getElementById('walletBackBtn').addEventListener('click', () => {
    setScreen(state === 'MUSIC_SELECT' ? 'music' : (state === 'SELECT' ? 'select' : 'menu'));
});

// Continue button — respawn with coins
document.getElementById('continueBtn').addEventListener('click', () => {
    const canAfford = playerCoins >= respawnCost;
    if (!canAfford) return;
    // Stop the countdown timer
    if (continueTimerId) {
        clearInterval(continueTimerId);
        continueTimerId = null;
    }
    document.getElementById('continueScreen').classList.add('hidden');
    respawnBird();
});

// Skip continue — go to game over
document.getElementById('continueSkipBtn').addEventListener('click', () => {
    if (continueTimerId) {
        clearInterval(continueTimerId);
        continueTimerId = null;
    }
    document.getElementById('continueScreen').classList.add('hidden');
    const roastMsg = document.getElementById('continueScreen').dataset.roast;
    const prevRankMin = parseInt(document.getElementById('continueScreen').dataset.prevRankMin || '0');
    const prevRank = RANKS.reduce((best, r) => r.min <= prevRankMin ? r : best, RANKS[0]);
    proceedToGameOver(roastMsg, prevRank);
});

document.getElementById('pauseBtn').addEventListener('click', togglePause);
document.getElementById('resumeBtn').addEventListener('click', togglePause);
document.getElementById('pauseHomeBtn').addEventListener('click', () => {
    resetAll();
    state = 'MENU';
    GameMusic.stopAll();
    setScreen('menu');
    startAmbient();
});

// ---------- ASSET LOADING ----------
let loaded = 0;
function onAssetReady() {
    loaded++;
    if (loaded >= 2) {
        // Check for auto-login or show auth
        const wasLoggedIn = autoLogin();
        if (wasLoggedIn) {
            state = 'MENU';
            setScreen('menu');
        } else {
            state = 'AUTH';
            setScreen('auth');
        }
    }
}
if (playerImg.complete) { onAssetReady(); } else {
    playerImg.addEventListener('load', onAssetReady);
    playerImg.addEventListener('error', onAssetReady);
}
if (logoImg.complete) { onAssetReady(); } else {
    logoImg.addEventListener('load', onAssetReady);
    logoImg.addEventListener('error', onAssetReady);
}

// Fallback timeout
setTimeout(() => {
    if (state === 'LOADING') {
        const wasLoggedIn = autoLogin();
        if (wasLoggedIn) {
            state = 'MENU';
            setScreen('menu');
        } else {
            state = 'AUTH';
            setScreen('auth');
        }
    }
}, 3000);

// ---------- SHARE CARD GENERATOR ----------
let lastRoast = '';
let lastRank = RANKS[0];

function generateShareCard(isPreChallenge = false, forceImage = null) {
    const sc = document.getElementById('shareCanvas');
    const sctx = sc.getContext('2d');
    const W = 600, H = 800;

    // Background gradient (Dark premium vibe)
    const bg = sctx.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, '#0c0e1a');
    bg.addColorStop(0.5, '#12182b');
    bg.addColorStop(1, '#0c0e1a');
    sctx.fillStyle = bg;
    sctx.fillRect(0, 0, W, H);

    // Decorative glass frame
    sctx.strokeStyle = 'rgba(255,255,255,0.05)';
    sctx.lineWidth = 2;
    sctx.strokeRect(16, 16, W - 32, H - 32);

    // Draw app logo at top center
    try {
        const logoSize = 100;
        sctx.drawImage(logoImg, W / 2 - logoSize / 2, 40, logoSize, logoSize);
    } catch (e) {}

    // Title / Subtitle
    if (isPreChallenge) {
        sctx.fillStyle = '#f5a623';
        sctx.font = 'bold 36px Nunito, sans-serif';
        sctx.textAlign = 'center';
        sctx.fillText('\u26A0\uFE0F CHALLENGE INITIATED', W / 2, 180);
    } else {
        sctx.fillStyle = '#ff6b8a';
        sctx.font = 'bold 36px Nunito, sans-serif';
        sctx.textAlign = 'center';
        sctx.fillText('OUT HO GAYA! \ud83d\ude02', W / 2, 180);
    }

    // Victim face — big and circular
    const faceSize = 200;
    const faceX = W / 2;
    const faceY = 320;
    
    // Draw glow behind face
    const glow = sctx.createRadialGradient(faceX, faceY, faceSize/3, faceX, faceY, faceSize);
    glow.addColorStop(0, 'rgba(245,166,35,0.2)');
    glow.addColorStop(1, 'rgba(245,166,35,0)');
    sctx.fillStyle = glow;
    sctx.fillRect(faceX - faceSize, faceY - faceSize, faceSize*2, faceSize*2);

    sctx.save();
    sctx.beginPath();
    sctx.arc(faceX, faceY, faceSize / 2, 0, Math.PI * 2);
    sctx.closePath();
    sctx.clip();
    try {
        const imgToDraw = forceImage || playerImg;
        sctx.drawImage(imgToDraw, faceX - faceSize / 2, faceY - faceSize / 2, faceSize, faceSize);
    } catch (e) {
        sctx.fillStyle = '#f5a623';
        sctx.fill();
    }
    sctx.restore();

    // Premium gold ring
    sctx.beginPath();
    sctx.arc(faceX, faceY, faceSize / 2 + 6, 0, Math.PI * 2);
    const ringGrad = sctx.createLinearGradient(faceX - faceSize/2, faceY - faceSize/2, faceX + faceSize/2, faceY + faceSize/2);
    ringGrad.addColorStop(0, '#f5a623');
    ringGrad.addColorStop(1, '#ffeb73');
    sctx.strokeStyle = ringGrad;
    sctx.lineWidth = 6;
    sctx.stroke();

    // Victim name
    sctx.fillStyle = '#fff';
    sctx.font = 'bold 32px Nunito, sans-serif';
    sctx.textAlign = 'center';
    sctx.fillText(victimName, W / 2, 470);

    if (isPreChallenge) {
        // Pre-challenge layout
        sctx.fillStyle = 'rgba(255,255,255,0.7)';
        sctx.font = 'bold 24px Nunito, sans-serif';
        sctx.fillText(`Think you can beat me using`, W / 2, 540);
        sctx.fillText(`${victimName}'s face? \ud83d\ude0f`, W / 2, 580);

        sctx.fillStyle = '#4a9eff';
        sctx.font = 'bold 28px Nunito, sans-serif';
        sctx.fillText(`\ud83d\udc49 Tap the link to play!`, W / 2, 660);
    } else {
        // Roast text
        sctx.fillStyle = '#ff6b8a';
        sctx.font = 'bold 22px Nunito, sans-serif';
        const roastLines = wrapText(sctx, lastRoast, W - 100);
        let roastY = 520;
        for (const line of roastLines) {
            sctx.fillText(line, W / 2, roastY);
            roastY += 30;
        }

        // Score card background
        const cardY = roastY + 20;
        sctx.fillStyle = 'rgba(255,255,255,0.06)';
        roundRect(sctx, 80, cardY, W - 160, 110, 16);
        sctx.fill();
        sctx.strokeStyle = 'rgba(255,255,255,0.1)';
        sctx.lineWidth = 1;
        roundRect(sctx, 80, cardY, W - 160, 110, 16);
        sctx.stroke();

        // Score
        sctx.fillStyle = 'rgba(255,255,255,0.5)';
        sctx.font = 'bold 16px Nunito, sans-serif';
        sctx.fillText('SCORE', W / 2 - 80, cardY + 35);
        sctx.fillStyle = '#f5a623';
        sctx.font = 'bold 44px Nunito, sans-serif';
        sctx.fillText(String(score), W / 2 - 80, cardY + 85);

        // Best
        sctx.fillStyle = 'rgba(255,255,255,0.5)';
        sctx.font = 'bold 16px Nunito, sans-serif';
        sctx.fillText('BEST', W / 2 + 80, cardY + 35);
        sctx.fillStyle = '#4a9eff';
        sctx.font = 'bold 44px Nunito, sans-serif';
        sctx.fillText(String(bestScore), W / 2 + 80, cardY + 85);

        // Rank Badge
        sctx.fillStyle = '#f5a623';
        sctx.font = 'bold 20px Nunito, sans-serif';
        sctx.fillText(`${lastRank.emoji} ${lastRank.label}`, W / 2, cardY + 150);
    }

    // Branding
    sctx.fillStyle = 'rgba(255,255,255,0.3)';
    sctx.font = 'bold 14px Nunito, sans-serif';
    sctx.fillText('FLOPPY DOST \u2022 PROOFY GAMERZ', W / 2, H - 40);

    return sc;
}

// Text wrapping helper
function wrapText(ctx, text, maxWidth) {
    const words = text.split(' ');
    const lines = [];
    let currentLine = '';
    for (const word of words) {
        const test = currentLine ? currentLine + ' ' + word : word;
        if (ctx.measureText(test).width > maxWidth && currentLine) {
            lines.push(currentLine);
            currentLine = word;
        } else {
            currentLine = test;
        }
    }
    if (currentLine) lines.push(currentLine);
    return lines;
}

// Rounded rectangle helper
function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
}

// Share function — shares the roast card image
async function shareRoast() {
    const shareCanvas = generateShareCard();

    const shareTitle = `${victimName} scored ${score} in Floppy Dost!`;
    const shareText = `${lastRoast}\n\n${victimName} scored ${score} in Floppy Dost! 😂`;

    // 1) Try Web Share API with image (mobile)
    try {
        const blob = await new Promise(resolve => shareCanvas.toBlob(resolve, 'image/png'));
        const file = new File([blob], `floppy-dost-${victimName}-${score}.png`, { type: 'image/png' });

        if (navigator.share && navigator.canShare && navigator.canShare({ files: [file] })) {
            await navigator.share({
                title: shareTitle,
                text: shareText,
                files: [file]
            });
            return;
        }
    } catch (e) {
        // Share cancelled or not supported — fall through
    }

    // 2) Fallback: download the roast card image
    try {
        const dataUrl = shareCanvas.toDataURL('image/png');
        const a = document.createElement('a');
        a.href = dataUrl;
        a.download = `floppy-dost-${victimName}-${score}.png`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);

        const prompt = document.getElementById('sharePrompt');
        if (prompt) prompt.textContent = '✅ Image saved! Send it to ' + victimName + '!';
    } catch (e) {
        const prompt = document.getElementById('sharePrompt');
        if (prompt) prompt.textContent = '📸 Take a screenshot and send to ' + victimName + '!';
    }
}

// Wire up share button
document.getElementById('shareBtn').addEventListener('click', shareRoast);

// Music toggle button
document.getElementById('musicToggle').addEventListener('click', () => {
    if (!audioCtx) {
        try { audioCtx = new (window.AudioContext || window.webkitAudioContext)(); } catch(e) {}
    }
    const moodRow = document.getElementById('moodRow');

    if (ambientPlaying) {
        // Music is on → stop it and collapse
        stopAmbient();
        moodRow.classList.remove('expanded');
    } else {
        // Music is off → start it and expand mood picker
        moodRow.classList.add('expanded');
        startAmbient();
    }
});

// Mood selector
document.getElementById('moodRow').addEventListener('click', (e) => {
    const pill = e.target.closest('.mood-pill');
    if (!pill) return;
    const mood = pill.dataset.mood;
    if (!mood) return;
    // Update active class
    document.querySelectorAll('.mood-pill').forEach(p => p.classList.remove('active'));
    pill.classList.add('active');
    currentMood = mood;
    // Restart if playing
    if (ambientPlaying) {
        stopAmbientImmediate();
        ambientPlaying = false;
        startAmbient(mood);
    }
});

// Mute toggle
document.getElementById('muteBtn').addEventListener('click', () => {
    isMuted = !isMuted;
    const btn = document.getElementById('muteBtn');
    if (isMuted) {
        btn.textContent = '\ud83d\udd07';
        GameMusic.pause();
        stopAmbient();
    } else {
        btn.textContent = '\ud83d\udd0a';
        if (state === 'PLAYING') GameMusic.resume();
    }
});

// ---------- MUSIC SELECT HANDLERS ----------
// Open Music Screen from Player Select
document.getElementById('musicMenuBtn').addEventListener('click', () => {
    setScreen('music');
    state = 'MUSIC_SELECT';
});

// Back from Music Screen
document.getElementById('musicBackBtn').addEventListener('click', () => {
    setScreen('select');
    state = 'SELECT';
});

// Track card selection
document.querySelectorAll('#musicGrid .track-card').forEach(card => {
    card.addEventListener('click', () => {
        const trackId = card.dataset.track;
        if (trackId === 'custom') {
            // Check coins
            if (playerCoins < CUSTOM_MUSIC_COST) {
                showNotification('Not Enough Coins', `You need ${CUSTOM_MUSIC_COST} coins for custom music!`, '❌');
                return;
            }
            // Open file picker
            document.getElementById('customMusicInput').click();
            return;
        }
        document.querySelectorAll('#musicGrid .track-card').forEach(c => c.classList.remove('selected'));
        card.classList.add('selected');
        GameMusic.selectedMode = trackId;
        
        // Update Player Select Menu UI
        const nameEl = card.querySelector('.track-name').textContent;
        const emojiEl = card.querySelector('.track-emoji-wrap').textContent;
        document.getElementById('selectedMusicName').textContent = nameEl;
        document.getElementById('selectedMusicEmoji').textContent = emojiEl;
    });
});

// Custom music file upload
document.getElementById('customMusicInput').addEventListener('change', async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    e.target.value = '';
    const duration = await GameMusic.loadCustomAudio(file);
    if (duration <= 0) {
        showNotification('Error', 'Could not load this audio file!', '❌');
        return;
    }
    // Deduct coins
    playerCoins -= CUSTOM_MUSIC_COST;
    saveStoreData();
    updateCoinDisplay();
    showNotification('Custom Music', `Loaded! (${Math.floor(duration)}s) — Crop it now!`, '🎧');
    
    // Select custom track
    document.querySelectorAll('#musicGrid .track-card').forEach(c => c.classList.remove('selected'));
    document.querySelector('[data-track="custom"]').classList.add('selected');
    GameMusic.selectedMode = 'custom';
    
    // Update Player Select Menu UI
    document.getElementById('selectedMusicName').textContent = 'Custom Music';
    document.getElementById('selectedMusicEmoji').textContent = '🎧';
    
    // Open crop modal
    openAudioCropModal(duration);
});

// Audio Crop Modal
let cropPreviewAudio = null;
function openAudioCropModal(duration) {
    const modal = document.getElementById('audioCropModal');
    const startSlider = document.getElementById('audioCropStart');
    const endSlider = document.getElementById('audioCropEnd');
    const startVal = document.getElementById('audioCropStartVal');
    const endVal = document.getElementById('audioCropEndVal');
    const maxSec = Math.floor(duration);
    startSlider.max = maxSec;
    endSlider.max = maxSec;
    startSlider.value = GameMusic.customStartTime || 0;
    endSlider.value = GameMusic.customEndTime || Math.min(maxSec, 30);
    const fmt = (s) => Math.floor(s/60) + ':' + String(Math.floor(s%60)).padStart(2,'0');
    startVal.textContent = fmt(startSlider.value);
    endVal.textContent = fmt(endSlider.value);
    startSlider.oninput = () => { startVal.textContent = fmt(startSlider.value); if (+startSlider.value >= +endSlider.value) endSlider.value = +startSlider.value + 1; endVal.textContent = fmt(endSlider.value); };
    endSlider.oninput = () => { endVal.textContent = fmt(endSlider.value); if (+endSlider.value <= +startSlider.value) startSlider.value = +endSlider.value - 1; startVal.textContent = fmt(startSlider.value); };
    modal.classList.remove('hidden');
}

document.getElementById('audioCropPreview').addEventListener('click', () => {
    if (GameMusic.customAudio) {
        const st = +document.getElementById('audioCropStart').value;
        cropPreviewAudio = GameMusic.customAudio;
        cropPreviewAudio.currentTime = st;
        cropPreviewAudio.volume = GameMusic.volume;
        try { cropPreviewAudio.play().catch(()=>{}); } catch(e){}
    }
});
document.getElementById('audioCropStop').addEventListener('click', () => {
    if (cropPreviewAudio) { try { cropPreviewAudio.pause(); } catch(e){} }
});
document.getElementById('audioCropConfirm').addEventListener('click', () => {
    GameMusic.customStartTime = +document.getElementById('audioCropStart').value;
    GameMusic.customEndTime = +document.getElementById('audioCropEnd').value;
    if (cropPreviewAudio) { try { cropPreviewAudio.pause(); } catch(e){} }
    document.getElementById('audioCropModal').classList.add('hidden');
    showNotification('Crop Applied', `Loop: ${document.getElementById('audioCropStartVal').textContent} → ${document.getElementById('audioCropEndVal').textContent}`, '✂️');
});
document.getElementById('audioCropCancel').addEventListener('click', () => {
    if (cropPreviewAudio) { try { cropPreviewAudio.pause(); } catch(e){} }
    document.getElementById('audioCropModal').classList.add('hidden');
});

// In-game HUD music button — toggle now-playing bar visibility / toggle music
document.getElementById('musicHudBtn').addEventListener('click', () => {
    if (GameMusic.selectedMode === 'sfxonly') {
        showNotification('SFX Only', 'No music in SFX Only mode', '🔇');
        return;
    }
    GameMusic.togglePlayPause();
});

// Now Playing bar controls
document.getElementById('npPlayPauseBtn').addEventListener('click', () => {
    GameMusic.togglePlayPause();
});
document.getElementById('npNextBtn').addEventListener('click', () => {
    GameMusic.skipNext();
});
document.getElementById('npPrevBtn').addEventListener('click', () => {
    GameMusic.skipPrev();
});



// Add random stars to menu background
(function addMenuStars() {
    const bg = document.querySelector('.menu-bg');
    if (!bg) return;
    for (let i = 0; i < 25; i++) {
        const star = document.createElement('div');
        star.className = 'star';
        star.style.left = Math.random() * 100 + '%';
        star.style.top = Math.random() * 100 + '%';
        star.style.animationDelay = (Math.random() * 3) + 's';
        star.style.animationDuration = (1.5 + Math.random() * 2) + 's';
        star.style.width = star.style.height = (1 + Math.random() * 2) + 'px';
        bg.appendChild(star);
    }
})();

// ---------- URL PARAM AUTO-START (Challenge Link) ----------
(function checkChallengeLink() {
    const params = new URLSearchParams(window.location.search);
    const challengeVictim = params.get('victim');
    const isChallenge = params.get('challenge');
    if (challengeVictim && isChallenge) {
        // Auto-fill victim name, skip menu, go straight to game
        victimName = decodeURIComponent(challengeVictim);
        // Wait for assets to load, then auto-start
        const tryStart = () => {
            if (state === 'LOADING') {
                setTimeout(tryStart, 200);
                return;
            }
            // Skip auth for challenge links — play as guest
            if (state === 'AUTH') {
                currentUser = null;
                bestScore = parseInt(localStorage.getItem('floppyDostBest') || '0');
            }
            // Set victim name in input if select screen exists
            if (dom.nameInput) dom.nameInput.value = victimName;
            // Use default face
            playerImg.src = 'assets/default_face.png';
            // Go directly to countdown and game
            if (!audioCtx) {
                try { audioCtx = new (window.AudioContext || window.webkitAudioContext)(); } catch(e) {}
            }
            const startAfterLoad = () => {
                playerImg.onload = null;
                playerImg.onerror = null;
                countdown(beginGame);
            };
            playerImg.onload = startAfterLoad;
            playerImg.onerror = startAfterLoad;
            // If already loaded
            if (playerImg.complete) setTimeout(startAfterLoad, 100);
        };
        setTimeout(tryStart, 500);
    }
})();

// Start
requestAnimationFrame(loop);

// ---------- SERVICE WORKER & PUSH NOTIFICATIONS ----------
let swRegistration = null;
const NOTIF_ASKED_KEY = 'floppyDostNotifAsked';
const NOTIF_HOUR = 18; // 6 PM local time

async function registerSW() {
    if (!('serviceWorker' in navigator)) return;
    try {
        swRegistration = await navigator.serviceWorker.register('./sw.js');
    } catch(e) {}
}

function getMsUntilNextNotifTime() {
    const now = new Date();
    const target = new Date(now);
    target.setHours(NOTIF_HOUR, 0, 0, 0);
    if (now >= target) target.setDate(target.getDate() + 1); // next day if already past 6 PM
    return target.getTime() - now.getTime();
}

async function setupDailyNotifications() {
    if (!('Notification' in window)) return;
    if (Notification.permission !== 'granted') return;
    
    // Calculate ms until next 6 PM and tell SW
    const msUntil = getMsUntilNextNotifTime();
    const sendToSW = (reg) => {
        if (reg && reg.active) {
            reg.active.postMessage({ 
                type: 'SCHEDULE_DAILY_NOTIFICATION', 
                delayMs: msUntil 
            });
        }
    };

    if (swRegistration && swRegistration.active) {
        sendToSW(swRegistration);
    } else {
        navigator.serviceWorker.ready.then(sendToSW);
    }
}

async function askNotificationPermissionOnce() {
    if (!('Notification' in window)) return;
    // Already asked before — never ask again
    if (localStorage.getItem(NOTIF_ASKED_KEY)) return;
    // Mark as asked (regardless of result)
    localStorage.setItem(NOTIF_ASKED_KEY, '1');
    
    const result = await Notification.requestPermission();
    if (result === 'granted') {
        // Show welcome notification
        try {
            const reg = swRegistration || await navigator.serviceWorker.ready;
            reg.showNotification('🔔 Notifications On!', {
                body: "You'll get a daily reminder at 6 PM to play! 🎮",
                icon: './assets/logo.png',
                badge: './assets/logo.png',
                tag: 'floppy-dost-welcome'
            });
        } catch(e) {}
        // Schedule the daily cycle
        setupDailyNotifications();
    }
}

// Register SW immediately
registerSW();

// If already granted from before, schedule daily notifications on load
if ('Notification' in window && Notification.permission === 'granted') {
    registerSW().then ? registerSW().then(() => setupDailyNotifications()) : setTimeout(setupDailyNotifications, 1000);
}

// Ask permission ONLY ONCE — triggered during daily reward claim instead of mid-game.

// ---------- PWA INSTALL BANNER ----------
(function initPWABanner() {
    const PWA_VISIT_KEY = 'floppyDostVisits';
    const PWA_DISMISSED_KEY = 'floppyDostPWADismissed';
    const PWA_INSTALLED_KEY = 'floppyDostPWAInstalled';

    let deferredPrompt = null;
    const banner = document.getElementById('pwaBanner');
    const installBtn = document.getElementById('pwaInstallBtn');
    const dismissBtn = document.getElementById('pwaDismissBtn');

    if (!banner || !installBtn || !dismissBtn) return;

    // Don't show if already running as installed PWA
    const isStandalone = window.matchMedia('(display-mode: standalone)').matches
        || window.navigator.standalone === true;
    if (isStandalone) {
        localStorage.setItem(PWA_INSTALLED_KEY, '1');
        return;
    }

    // Don't show if already installed or dismissed
    if (localStorage.getItem(PWA_INSTALLED_KEY)) return;
    if (localStorage.getItem(PWA_DISMISSED_KEY)) {
        // Re-show after 7 days
        const dismissedAt = parseInt(localStorage.getItem(PWA_DISMISSED_KEY) || '0');
        if (Date.now() - dismissedAt < 7 * 24 * 60 * 60 * 1000) return;
        localStorage.removeItem(PWA_DISMISSED_KEY);
    }

    // Track visits
    let visits = parseInt(localStorage.getItem(PWA_VISIT_KEY) || '0');
    visits++;
    localStorage.setItem(PWA_VISIT_KEY, String(visits));

    // Only show on 2nd+ visit
    if (visits < 2) return;

    // Capture the beforeinstallprompt event
    window.addEventListener('beforeinstallprompt', (e) => {
        e.preventDefault();
        deferredPrompt = e;

        // Show banner after a short delay (non-intrusive)
        setTimeout(() => {
            banner.style.display = '';
        }, 3000);
    });

    // Install button
    installBtn.addEventListener('click', async () => {
        if (!deferredPrompt) return;

        // Trigger the native install prompt
        deferredPrompt.prompt();
        const result = await deferredPrompt.userChoice;

        if (result.outcome === 'accepted') {
            localStorage.setItem(PWA_INSTALLED_KEY, '1');
            showNotification('🎉 Installed!', 'Floppy Dost added to home screen!', '📱');
        }

        deferredPrompt = null;
        hideBanner();
    });

    // Dismiss button
    dismissBtn.addEventListener('click', () => {
        localStorage.setItem(PWA_DISMISSED_KEY, String(Date.now()));
        hideBanner();
    });

    // Hide when app is installed
    window.addEventListener('appinstalled', () => {
        localStorage.setItem(PWA_INSTALLED_KEY, '1');
        hideBanner();
    });

    function hideBanner() {
        banner.classList.add('hiding');
        banner.addEventListener('animationend', () => {
            banner.style.display = 'none';
            banner.classList.remove('hiding');
        }, { once: true });
    }
})();

// ---------- SETTINGS SYSTEM ----------
const SETTINGS_KEY = 'floppyDostSettings';
const gameSettings = {
    showFps: false,
    screenShake: true,
    hapticFeedback: true,
    particles: true,
    weatherEffects: true,
    floatingTexts: true,
    musicVolume: 100,
    sfxVolume: 100,
    menuMusic: true,
    comboHud: true,
    autoContinue: true,
    graphicsQuality: 'med'
};

// Load settings from localStorage
function loadSettings() {
    try {
        const saved = JSON.parse(localStorage.getItem(SETTINGS_KEY));
        if (saved) Object.assign(gameSettings, saved);
    } catch(e) {}
    applySettings();
}

// Save settings to localStorage
function saveSettings() {
    try { localStorage.setItem(SETTINGS_KEY, JSON.stringify(gameSettings)); } catch(e) {}
    applySettings();
}

// Apply current settings to the engine
function applySettings() {
    // FPS counter
    const fpsEl = document.getElementById('fpsCounter');
    if (fpsEl) fpsEl.classList.toggle('active', gameSettings.showFps);

    // Music volume
    GameMusic.volume = gameSettings.musicVolume / 100;
    if (GameMusic.currentAudioEl) {
        GameMusic.currentAudioEl.volume = GameMusic.volume;
    }
}

// Populate settings UI from state
function loadSettingsUI() {
    const map = {
        setFps: 'showFps',
        setShake: 'screenShake',
        setHaptic: 'hapticFeedback',
        setParticles: 'particles',
        setWeather: 'weatherEffects',
        setFloats: 'floatingTexts',
        setMenuMusic: 'menuMusic',
        setComboHud: 'comboHud',
        setContinue: 'autoContinue'
    };
    for (const [id, key] of Object.entries(map)) {
        const el = document.getElementById(id);
        if (el) el.checked = gameSettings[key];
    }
    const mvEl = document.getElementById('setMusicVol');
    const svEl = document.getElementById('setSfxVol');
    if (mvEl) mvEl.value = gameSettings.musicVolume;
    if (svEl) svEl.value = gameSettings.sfxVolume;
    const mvVal = document.getElementById('setMusicVolVal');
    const svVal = document.getElementById('setSfxVolVal');
    if (mvVal) mvVal.textContent = gameSettings.musicVolume;
    if (svVal) svVal.textContent = gameSettings.sfxVolume;
    
    // Graphics Quality UI
    const qBtns = document.querySelectorAll('.quality-btn');
    qBtns.forEach(btn => {
        btn.classList.toggle('active', btn.dataset.quality === (gameSettings.graphicsQuality || 'med'));
    });
}

// Wire up settings toggle listeners
(function initSettingsListeners() {
    const toggles = {
        setFps: 'showFps',
        setShake: 'screenShake',
        setHaptic: 'hapticFeedback',
        setParticles: 'particles',
        setWeather: 'weatherEffects',
        setFloats: 'floatingTexts',
        setMenuMusic: 'menuMusic',
        setComboHud: 'comboHud',
        setContinue: 'autoContinue'
    };
    for (const [id, key] of Object.entries(toggles)) {
        const el = document.getElementById(id);
        if (el) {
            el.addEventListener('change', () => {
                gameSettings[key] = el.checked;
                saveSettings();
                // Haptic feedback on toggle
                if (gameSettings.hapticFeedback && navigator.vibrate) {
                    navigator.vibrate(10);
                }
            });
        }
    }

    // Graphics Quality listeners
    const qBtns = document.querySelectorAll('.quality-btn');
    qBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            qBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            gameSettings.graphicsQuality = btn.dataset.quality;
            
            saveSettings();
            loadSettingsUI(); // Update toggles visually
            resizeCanvas(); // re-evaluate resolution
            if (gameSettings.hapticFeedback && navigator.vibrate) navigator.vibrate(10);
        });
    });

    // Volume sliders
    const mvEl = document.getElementById('setMusicVol');
    const svEl = document.getElementById('setSfxVol');
    if (mvEl) {
        mvEl.addEventListener('input', () => {
            gameSettings.musicVolume = parseInt(mvEl.value);
            document.getElementById('setMusicVolVal').textContent = mvEl.value;
            saveSettings();
        });
    }
    if (svEl) {
        svEl.addEventListener('input', () => {
            gameSettings.sfxVolume = parseInt(svEl.value);
            document.getElementById('setSfxVolVal').textContent = svEl.value;
            saveSettings();
        });
    }
})();

// Load settings on startup
loadSettings();

// ---------- FPS COUNTER ----------
let fpsFrames = 0;
let fpsLastTime = performance.now();
setInterval(() => {
    if (!gameSettings.showFps) return;
    const now = performance.now();
    const fps = Math.round(fpsFrames * 1000 / (now - fpsLastTime));
    fpsFrames = 0;
    fpsLastTime = now;
    const el = document.getElementById('fpsCounter');
    if (el) {
        el.textContent = fps + ' FPS';
        el.style.color = fps >= 50 ? '#5cb85c' : fps >= 30 ? '#f5a623' : '#ff6b8a';
    }
}, 1000);
