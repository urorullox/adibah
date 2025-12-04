import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, SkipBack, SkipForward, Music, List, X, Share2, Shuffle, Repeat, Sparkles, Quote, Wand2, RefreshCw, Repeat1, GripVertical } from 'lucide-react';
import { GoogleGenerativeAI } from "@google/generative-ai";

// --- KONFIGURASI GEMINI API ---
const apiKey = "AIzaSyAv2dnVRPffCQGTwCVvxsJyTf4dSkPE0m4"; 
const genAI = new GoogleGenerativeAI(apiKey);

// ==========================================
// 👇 GANTI FOTO PROFIL DI SINI 👇
// ==========================================
const PROFILE_PICTURE = "/adibah.jpg"; 
// ==========================================

// --- ASET VISUAL (SVG COMPONENTS) ---
const RoseIcon = ({ size = 24, className = "" }) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    <path d="M12 21C12 21 16 18 18 14C20 10 18 6 12 3C6 6 4 10 6 14C8 18 12 21 12 21Z" fill="#E11D48" fillOpacity="0.2" />
    <path d="M12 21V14" stroke="#10B981" strokeWidth="2" strokeLinecap="round"/>
    <path d="M12 14C14.5 13 16 11 16 9C16 7.5 15 6.5 14 6.5C13 6.5 12.5 7 12 8C11.5 7 11 6.5 10 6.5C9 6.5 8 7.5 8 9C8 11 9.5 13 12 14Z" fill="#E11D48" stroke="#9F1239" strokeWidth="1.5" strokeLinejoin="round"/>
    <path d="M12 8C12 8 13 7 13.5 7C14 7 14.5 7.5 14.5 8C14.5 8.5 13 10 12 10C11 10 9.5 8.5 9.5 8C9.5 7.5 10 7 10.5 7C11 7 12 8 12 8Z" fill="#FECDD3"/>
    <path d="M12 16C12 16 10 15 9 13" stroke="#10B981" strokeWidth="2" strokeLinecap="round"/>
    <path d="M12 18C12 18 13.5 17 14 15.5" stroke="#10B981" strokeWidth="2" strokeLinecap="round"/>
  </svg>
);

// --- DATA LAGU MENTAH (DIPERBARUI) ---
const rawSongData = [
  // ALBUM 1: My Feelings For You (10 Lagu Paling Romantis)
  { title: "Terukir Di Bintang", artist: "Budi Doremi", album: "feelings" },
  { title: "Janji Suci", artist: "Yovie & Nuno", album: "feelings" },
  { title: "Perfect", artist: "Ed Sheeran", album: "feelings" },
  { title: "Bukti", artist: "Virgoun", album: "feelings" },
  { title: "A Thousand Years", artist: "Christina Perri", album: "feelings" },
  { title: "Menemukanmu", artist: "Seventeen", album: "feelings" },
  { title: "All of Me", artist: "John Legend", album: "feelings" },
  { title: "Sempurna", artist: "Andra and The Backbone", album: "feelings" },
  { title: "Beautiful in White", artist: "Westlife", album: "feelings" },
  { title: "Komang", artist: "Raim Laode", album: "feelings" },

  // ALBUM 2: Your Favorites (10 Lagu Terpilih)
  { title: "BIRDS OF A FEATHER", artist: "Billie Eilish", album: "favorites" },
  { title: "One Call Away", artist: "Charlie Puth", album: "favorites" },
  { title: "The Man Who Can’t Be Moved", artist: "The Script", album: "favorites" },
  { title: "Cantik", artist: "Kahitna", album: "favorites" },
  { title: "I Wanna Be Yours", artist: "Arctic Monkeys", album: "favorites" },
  { title: "Versace on the Floor", artist: "Bruno Mars", album: "favorites" },
  { title: "Monolog", artist: "Pamungkas", album: "favorites" },
  { title: "Kasih Putih", artist: "Glenn Fredly", album: "favorites" },
  { title: "Ujung Jalan", artist: "Samsons", album: "favorites" },
  { title: "Heaven", artist: "Bryan Adams", album: "favorites" },
];

// --- GENERATOR URL OTOMATIS ---
const songData = rawSongData.map(song => ({
  ...song,
  url: `/songs/${song.title.toLowerCase().replace(/[^a-z0-9\s]/g, '').replace(/\s+/g, '-')}.mp3`
}));

// --- FALLBACK AI LOGIC ---
const getFallbackQuote = (title) => {
  const t = title.toLowerCase();
  if (t.includes("janji")) return "Janji bukan sekadar kata, tapi detak jantung yang ingin terus bersamamu selamanya.";
  if (t.includes("cinta") || t.includes("love")) return "Cinta itu sederhana, sesederhana aku melihat senyummu dan merasa duniaku lengkap.";
  if (t.includes("rindu")) return "Rindu ini curang, dia selalu bertambah tanpa pernah tahu caranya berkurang.";
  if (t.includes("bintang")) return "Seperti bintang yang terukir di langit malam, namamu terukir indah di hatiku.";
  return "Lagu ini mengingatkanku pada setiap detik berharga bersamamu.";
};

// --- COMPONENTS ---

const FloatingHearts = () => {
  const [elements, setElements] = useState([]);

  useEffect(() => {
    const style = document.createElement('style');
    style.innerHTML = `
      @import url('https://fonts.googleapis.com/css2?family=Dancing+Script:wght@700&display=swap');
    `;
    document.head.appendChild(style);

    const interval = setInterval(() => {
      const typeRand = Math.random();
      let type = "sparkle";
      // Update probabilitas: Lebih sering teks, kurangi ornamen lain
      if (typeRand < 0.15) type = "text-khairunnisa";
      else if (typeRand < 0.30) type = "text-dimsy";
      else if (typeRand < 0.50) type = "rose";

      const newEl = {
        id: Math.random(),
        left: Math.random() * 90 + 5,
        animationDuration: 8 + Math.random() * 15,
        opacity: 0.3 + Math.random() * 0.5,
        size: 10 + Math.random() * 20,
        type: type
      };
      setElements((prev) => [...prev, newEl]);

      setTimeout(() => {
        setElements((prev) => prev.filter((h) => h.id !== newEl.id));
      }, 23000);
    }, 800);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {elements.map((el) => {
        let content;
        if (el.type === "text-khairunnisa") {
           content = <span className="font-['Dancing_Script'] text-rose-300/60 whitespace-nowrap text-lg md:text-xl">My Khairunnisa</span>;
        } else if (el.type === "text-dimsy") {
           content = <span className="font-['Dancing_Script'] text-rose-300/60 whitespace-nowrap text-lg md:text-xl">My Dimsy</span>;
        } else if (el.type === "rose") {
           content = <RoseIcon size={el.size} />;
        } else {
           content = <Sparkles size={el.size} />;
        }

        return (
          <div
            key={el.id}
            className="absolute text-rose-300 flex items-center justify-center"
            style={{
              left: `${el.left}%`,
              bottom: '-10%',
              opacity: el.opacity,
              animation: `floatUp ${el.animationDuration}s linear`,
            }}
          >
            {content}
          </div>
        );
      })}
      <style>{`
        @keyframes floatUp {
          0% { transform: translateY(0) rotate(0deg); opacity: 0; }
          10% { opacity: 1; }
          100% { transform: translateY(-110vh) rotate(10deg); opacity: 0; }
        }
      `}</style>
    </div>
  );
};

const WelcomeScreen = ({ onEnter }) => {
  const [isVisible, setIsVisible] = useState(true);
  const [animateOut, setAnimateOut] = useState(false);

  const handleEnter = () => {
    setAnimateOut(true);
    setTimeout(() => {
      setIsVisible(false);
      onEnter();
    }, 800);
  };

  if (!isVisible) return null;

  return (
    <div className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-gradient-to-br from-rose-950 via-red-900 to-rose-950 text-white transition-opacity duration-700 ${animateOut ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
      
      <div className="relative z-10 text-center p-6 space-y-8 animate-[fadeIn_1s_ease-in]">
        <div className="flex justify-center transform hover:scale-105 transition duration-500">
           <div className="relative">
             <div className="absolute inset-0 bg-rose-500 blur-3xl opacity-30 animate-pulse rounded-full"></div>
             <RoseIcon size={120} className="drop-shadow-[0_0_15px_rgba(244,63,94,0.8)]" />
           </div>
        </div>
        
        <h1 className="text-3xl md:text-5xl font-bold font-serif tracking-wide text-rose-100 drop-shadow-md">
          Hai, Adibah Khairunnisa
        </h1>
        
        <p className="text-rose-200 text-lg md:text-xl font-light italic opacity-90 max-w-md mx-auto leading-relaxed">
          "Setiap kelopak mawar ini menyimpan nada rindu untukmu."
        </p>

        <button 
          onClick={handleEnter}
          className="mt-8 px-10 py-3 bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700 text-white rounded-full font-semibold shadow-xl shadow-rose-500/30 transform transition hover:scale-105 active:scale-95 flex items-center gap-2 mx-auto ring-2 ring-rose-300/50"
        >
          <Play size={20} fill="currentColor" />
          Masuk ke Duniamu
        </button>
      </div>
    </div>
  );
};

const HonestyModal = ({ isOpen, onClose }) => {
  const [message, setMessage] = useState(""); 
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isOpen) {
      generateNewLetter();
    }
  }, [isOpen]);

  const generateNewLetter = async () => {
    setLoading(true);
    setMessage(""); 
    try {
      const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash-preview-09-2025" });
      const prompt = "Buatkan surat cinta singkat (maksimal 4 kalimat), puitis, dan sangat romantis untuk pacarku bernama Adibah. Ungkapkan rasa syukur memilikinya atau betapa dia mewarnai hidupku dengan kata-kata yang berbeda dan fresh setiap kali. Gunakan Bahasa Indonesia yang menyentuh hati. Tanpa pembuka formal seperti 'Halo Adibah', langsung ke isi hati.";
      
      const result = await model.generateContent(prompt);
      const response = await result.response;
      const text = response.text();
      setMessage(text);
    } catch (error) {
      console.error("Gemini Error:", error);
      setMessage("Maaf sayang, sinyal cintaku sedang gangguan. Tapi ketahuilah, aku sangat mencintaimu lebih dari kata-kata. (AI Error)");
    }
    setLoading(false);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center px-4 bg-black/60 backdrop-blur-sm animate-[fadeIn_0.3s]">
      <div className="bg-gradient-to-br from-rose-100 to-white text-rose-900 p-8 rounded-2xl max-w-md w-full shadow-2xl relative border-4 border-rose-200 transform animate-[scaleIn_0.3s]">
        <button onClick={onClose} className="absolute top-4 right-4 text-rose-400 hover:text-rose-600">
          <X size={24} />
        </button>
        
        <div className="flex flex-col items-center text-center space-y-4">
          <RoseIcon size={64} />
          <h3 className="text-2xl font-bold font-serif text-rose-800">Words of Honesty</h3>
          <div className="w-16 h-1 bg-rose-400 rounded-full"></div>
          
          <div className="min-h-[120px] flex items-center justify-center">
            {loading ? (
               <div className="flex flex-col items-center gap-2 animate-pulse text-rose-500">
                 <Sparkles className="animate-spin" />
                 <span className="text-sm font-medium">Merangkai kata-kata dari hati...</span>
               </div>
            ) : (
               <p className="text-lg leading-relaxed italic text-gray-700 font-serif animate-[fadeIn_0.5s]">
                 "{message}"
               </p>
            )}
          </div>

          <div className="flex flex-col items-center gap-2 mt-4 w-full">
             <button 
               onClick={generateNewLetter}
               disabled={loading}
               className="flex items-center gap-2 px-6 py-2 bg-rose-500 hover:bg-rose-600 text-white rounded-full text-sm font-semibold transition shadow-lg w-full justify-center disabled:opacity-50"
             >
               <Wand2 size={16} /> {loading ? "Sedang Menulis..." : "Buat Pesan Lain (AI Magic)"}
             </button>
             <p className="text-xs font-bold text-rose-400">- From the one who cherishes you</p>
          </div>
        </div>
      </div>
    </div>
  );
};

// 4. Main Application
export default function App() {
  const [currentTab, setCurrentTab] = useState('feelings');
  const [currentSong, setCurrentSong] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isFullPlayerOpen, setIsFullPlayerOpen] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(180);
  const [isHonestyOpen, setIsHonestyOpen] = useState(false);
  
  // New States
  const [isShuffle, setIsShuffle] = useState(false);
  const [repeatMode, setRepeatMode] = useState('off'); // 'off', 'all', 'one'
  const [isPlaylistOpen, setIsPlaylistOpen] = useState(false);
  
  // QUEUE SYSTEM
  const [queue, setQueue] = useState([]);
  
  // Drag & Drop Refs
  const dragItem = useRef();
  const dragOverItem = useRef();

  // Progress Bar Seek
  const progressBarRef = useRef(null);
  const [isDraggingProgress, setIsDraggingProgress] = useState(false);

  // Audio Ref
  const audioRef = useRef(new Audio());

  // AI State
  const [aiQuote, setAiQuote] = useState("");
  const [isAiLoading, setIsAiLoading] = useState(false);

  const shuffleArray = (array) => {
    let currentIndex = array.length, randomIndex;
    const newArray = [...array];
    while (currentIndex !== 0) {
      randomIndex = Math.floor(Math.random() * currentIndex);
      currentIndex--;
      [newArray[currentIndex], newArray[randomIndex]] = [newArray[randomIndex], newArray[currentIndex]];
    }
    return newArray;
  };

  useEffect(() => {
    const originalSongs = songData.filter(song => song.album === currentTab);
    
    if (isShuffle) {
       setQueue(shuffleArray(originalSongs));
    } else {
       setQueue(originalSongs);
    }
  }, [currentTab, isShuffle]);

  useEffect(() => {
    const audio = audioRef.current;
    
    const updateTime = () => {
      if (!isDraggingProgress) {
         setCurrentTime(audio.currentTime);
         const prog = (audio.currentTime / audio.duration) * 100;
         setProgress(isNaN(prog) ? 0 : prog);
         setDuration(audio.duration || 180);
      }
    };
    
    const handleEnded = () => {
      handleNext(true);
    };

    audio.addEventListener('timeupdate', updateTime);
    audio.addEventListener('ended', handleEnded);
    
    return () => {
       audio.removeEventListener('timeupdate', updateTime);
       audio.removeEventListener('ended', handleEnded);
    };
  }, [isDraggingProgress]); 

  
  useEffect(() => {
    const audio = audioRef.current;
    if (currentSong && currentSong.url) {
       const isSameSong = audio.src.includes(currentSong.url);
       if (!isSameSong) {
          audio.src = currentSong.url;
          audio.load();
       }
       
       if (isPlaying) {
          audio.play().catch(e => {
            console.log("Playback error or waiting for interaction", e);
          });
       } else {
          audio.pause();
       }
    }
  }, [currentSong, isPlaying]);


  useEffect(() => {
    if (currentSong) {
      setAiQuote(""); 
    }
  }, [currentSong]);

  const generateSongQuote = async () => {
    if (!currentSong) return;
    setIsAiLoading(true);
    try {
      const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash-preview-09-2025" });
      const prompt = `Aku sedang mendengarkan lagu "${currentSong.title}" oleh "${currentSong.artist}" bersama pacarku Adibah. Buatkan satu kalimat pendek (max 20 kata) yang sangat romantis dan puitis dalam Bahasa Indonesia yang menghubungkan makna lagu ini dengan perasaanku padanya.`;
      
      const result = await model.generateContent(prompt);
      const response = await result.response;
      setAiQuote(response.text());
    } catch (error) {
      console.error("Gemini Song Quote Error:", error);
      setAiQuote(getFallbackQuote(currentSong.title));
    }
    setIsAiLoading(false);
  };

  const handlePlaySong = (song) => {
    setCurrentSong(song);
    setIsPlaying(true);
    setIsFullPlayerOpen(true);
  };

  const togglePlay = (e) => {
    e?.stopPropagation();
    if (!currentSong && queue.length > 0) {
      handlePlaySong(queue[0]);
    } else {
      setIsPlaying(!isPlaying);
    }
  };

  const handleNext = (auto = false) => {
    if (!currentSong) return;
    
    if (auto && repeatMode === 'one') {
       audioRef.current.currentTime = 0;
       audioRef.current.play();
       return;
    }

    const currentIndex = queue.findIndex(s => s.title === currentSong.title);
    const nextIndex = (currentIndex + 1) % queue.length;

    if (auto && repeatMode === 'off' && nextIndex === 0) {
      setIsPlaying(false);
      audioRef.current.currentTime = 0;
      return;
    }

    handlePlaySong(queue[nextIndex]);
  };

  const handleNextRef = useRef(handleNext);
  useEffect(() => { handleNextRef.current = handleNext; }, [handleNext]);

  useEffect(() => {
     const audio = audioRef.current;
     const onEnded = () => handleNextRef.current(true);
     audio.addEventListener('ended', onEnded);
     return () => audio.removeEventListener('ended', onEnded);
  }, []);


  const handlePrev = (e) => {
    e?.stopPropagation();
    if (!currentSong) return;

    const currentIndex = queue.findIndex(s => s.title === currentSong.title);
    const prevIndex = (currentIndex - 1 + queue.length) % queue.length;
    handlePlaySong(queue[prevIndex]);
  };

  const toggleShuffle = () => {
    setIsShuffle(!isShuffle);
  };
  
  const toggleRepeat = () => {
    if (repeatMode === 'off') setRepeatMode('all');
    else if (repeatMode === 'all') setRepeatMode('one');
    else setRepeatMode('off');
  };

  const handleSort = () => {
    let _queue = [...queue];
    const draggedItemContent = _queue.splice(dragItem.current, 1)[0];
    _queue.splice(dragOverItem.current, 0, draggedItemContent);
    dragItem.current = null;
    dragOverItem.current = null;
    setQueue(_queue);
  };

  const handleSeek = (e) => {
    if (progressBarRef.current) {
      const rect = progressBarRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const width = rect.width;
      const percentage = Math.min(Math.max((x / width), 0), 1);
      
      const newTime = percentage * (audioRef.current.duration || 180);
      setCurrentTime(newTime);
      setProgress(percentage * 100);
      
      if (!isDraggingProgress) {
         audioRef.current.currentTime = newTime;
      }
    }
  };

  const handleMouseDown = (e) => {
    setIsDraggingProgress(true);
    handleSeek(e);
  };

  const handleMouseMove = (e) => {
    if (isDraggingProgress) {
      handleSeek(e);
    }
  };

  const handleMouseUp = (e) => {
    if (isDraggingProgress) {
       if (progressBarRef.current) {
          const rect = progressBarRef.current.getBoundingClientRect();
          const x = e.clientX - rect.left;
          const width = rect.width;
          const percentage = Math.min(Math.max((x / width), 0), 1);
          const newTime = percentage * (audioRef.current.duration || 180);
          audioRef.current.currentTime = newTime;
       }
       setIsDraggingProgress(false);
    }
  };

  useEffect(() => {
    if (isDraggingProgress) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
    } else {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    }
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDraggingProgress]);


  const formatTime = (seconds) => {
    if (isNaN(seconds)) return "0:00";
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  return (
    <div className="min-h-screen bg-rose-950 text-white font-sans selection:bg-rose-500 selection:text-white overflow-hidden relative">
      <FloatingHearts />
      <WelcomeScreen onEnter={() => {}} />
      <HonestyModal isOpen={isHonestyOpen} onClose={() => setIsHonestyOpen(false)} />

      {/* Header */}
      <div className="relative z-10 px-6 pt-6 pb-4 bg-gradient-to-b from-rose-900/90 to-rose-950/0 backdrop-blur-sm sticky top-0 shadow-lg">
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full border-2 border-rose-400 p-0.5 shadow-lg shadow-rose-500/20 overflow-hidden bg-rose-800">
               {/* MENGGUNAKAN VARIABEL PROFILE_PICTURE */}
               <img 
                 src={PROFILE_PICTURE} 
                 alt="Adibah" 
                 className="w-full h-full object-cover rounded-full"
               />
            </div>
            <div>
               <h2 className="text-[10px] font-bold tracking-widest text-rose-300 uppercase">My Favorite Person</h2>
               <h1 className="text-lg font-bold text-white leading-none">Adibah K.</h1>
            </div>
          </div>

          <div className="flex flex-col items-end group">
            <button 
              onClick={() => setIsHonestyOpen(true)}
              className="w-12 h-12 rounded-full bg-gradient-to-tr from-rose-600 to-pink-500 flex items-center justify-center border-2 border-rose-300 shadow-[0_0_15px_rgba(244,63,94,0.5)] transform hover:scale-110 hover:rotate-12 transition-all duration-300 animate-[pulse_3s_infinite]"
            >
              <RoseIcon size={28} className="drop-shadow-sm" />
            </button>
            <span 
              onClick={() => setIsHonestyOpen(true)}
              className="text-[10px] mt-1 text-rose-300 font-medium cursor-pointer hover:text-white transition-colors bg-black/20 px-2 py-0.5 rounded-full backdrop-blur-sm"
            >
              Click me for honesty
            </span>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex p-1 bg-rose-950/60 rounded-xl backdrop-blur-md border border-white/10 shadow-inner">
          <button 
            onClick={() => setCurrentTab('feelings')}
            className={`flex-1 py-2.5 text-sm font-medium rounded-lg transition-all duration-300 ${
              currentTab === 'feelings' 
                ? 'bg-gradient-to-r from-rose-600 to-rose-500 text-white shadow-lg' 
                : 'text-rose-300 hover:text-white hover:bg-white/5'
            }`}
          >
            My Feelings
          </button>
          <button 
            onClick={() => setCurrentTab('favorites')}
            className={`flex-1 py-2.5 text-sm font-medium rounded-lg transition-all duration-300 ${
              currentTab === 'favorites' 
                ? 'bg-gradient-to-r from-rose-600 to-rose-500 text-white shadow-lg' 
                : 'text-rose-300 hover:text-white hover:bg-white/5'
            }`}
          >
            Your Favorites
          </button>
        </div>
      </div>

      {/* Song List */}
      <div className="relative z-10 px-4 pb-32 overflow-y-auto h-[calc(100vh-200px)] scrollbar-hide">
        <div className="space-y-3 mt-4">
          {queue.map((song, idx) => {
            const isActive = currentSong?.title === song.title;
            return (
              <div 
                key={idx}
                onClick={() => handlePlaySong(song)}
                className={`group flex items-center gap-4 p-3 rounded-xl transition-all duration-300 cursor-pointer border ${
                  isActive 
                    ? 'bg-rose-500/20 border-rose-500/50 backdrop-blur-md shadow-[0_0_15px_rgba(244,63,94,0.1)]' 
                    : 'bg-white/5 border-white/5 hover:bg-white/10'
                }`}
              >
                <div className="w-8 flex-shrink-0 text-center text-sm text-rose-300/70 font-medium">
                  {isActive && isPlaying ? (
                    <div className="flex gap-0.5 justify-center items-end h-4">
                      <span className="w-1 bg-rose-400 animate-[bounce_1s_infinite] h-2"></span>
                      <span className="w-1 bg-rose-400 animate-[bounce_1.2s_infinite] h-4"></span>
                      <span className="w-1 bg-rose-400 animate-[bounce_0.8s_infinite] h-3"></span>
                    </div>
                  ) : (
                    idx + 1
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <h3 className={`font-medium truncate ${isActive ? 'text-rose-200' : 'text-white'}`}>
                    {song.title}
                  </h3>
                  <p className="text-xs text-rose-300/60 truncate">{song.artist}</p>
                </div>

                <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${isActive ? 'bg-rose-500 text-white' : 'bg-white/10 text-rose-200 group-hover:bg-rose-600 group-hover:text-white'}`}>
                   {isActive && isPlaying ? <Pause size={14} fill="currentColor"/> : <Play size={14} fill="currentColor" className="ml-0.5"/>}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Full Screen Player Modal */}
      <div className={`fixed inset-0 z-50 bg-gradient-to-b from-rose-900 via-rose-950 to-black backdrop-blur-3xl flex flex-col transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${isFullPlayerOpen ? 'translate-y-0 opacity-100' : 'translate-y-[110%] opacity-0'}`}>
         {currentSong && (
          <>
            {/* Fullscreen Header */}
            <div className="flex justify-between items-center p-6 mt-4 relative z-20">
              <button onClick={() => setIsFullPlayerOpen(false)} className="p-2 bg-white/10 rounded-full text-white/80 hover:bg-white/20 transition hover:scale-110">
                <X size={24} />
              </button>
              <p className="text-xs tracking-widest uppercase text-rose-300 font-semibold">Now Playing</p>
              <button 
                onClick={() => setIsPlaylistOpen(!isPlaylistOpen)}
                className={`p-2 rounded-full transition hover:scale-110 ${isPlaylistOpen ? 'bg-rose-500 text-white' : 'bg-white/10 text-white/80 hover:bg-white/20'}`}
              >
                <List size={24}/>
              </button>
            </div>

            {/* Playlist Overlay */}
            <div className={`absolute top-24 left-0 right-0 bottom-32 bg-rose-950/95 backdrop-blur-xl z-30 overflow-y-auto px-6 transition-all duration-300 ${isPlaylistOpen ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 translate-y-10 pointer-events-none'}`}>
               <div className="sticky top-0 bg-rose-950 py-4 border-b border-white/10 z-10 flex justify-between items-center">
                   <h3 className="text-lg font-bold text-white">Up Next {isShuffle ? '(Shuffled)' : ''}</h3>
                   <span className="text-xs text-rose-300">Drag to reorder</span>
               </div>
               
               <div className="space-y-2 pb-10 mt-2">
                  {queue.map((song, idx) => (
                    <div 
                      key={idx}
                      draggable
                      onDragStart={(e) => (dragItem.current = idx)}
                      onDragEnter={(e) => (dragOverItem.current = idx)}
                      onDragEnd={handleSort}
                      onDragOver={(e) => e.preventDefault()}
                      className={`flex items-center gap-3 p-3 rounded-lg cursor-grab active:cursor-grabbing border border-transparent hover:border-white/10 ${currentSong.title === song.title ? 'bg-rose-500/30 border-rose-500/50' : 'bg-white/5'}`}
                    >
                      <div className="cursor-grab text-rose-300/50 hover:text-rose-300">
                        <GripVertical size={16} />
                      </div>
                      <div 
                         onClick={() => { handlePlaySong(song); setIsPlaylistOpen(false); }}
                         className="flex-1 flex items-center gap-3 min-w-0"
                      >
                         <div className="w-8 h-8 rounded bg-gray-800 flex items-center justify-center text-xs text-rose-300 shrink-0">
                            <Music size={14} />
                         </div>
                         <div className="flex-1 min-w-0">
                            <p className={`text-sm font-medium truncate ${currentSong.title === song.title ? 'text-rose-200' : 'text-white'}`}>{song.title}</p>
                            <p className="text-xs text-white/50 truncate">{song.artist}</p>
                         </div>
                      </div>
                    </div>
                  ))}
               </div>
            </div>

            <div className="flex-1 flex flex-col items-center justify-center px-6 text-center space-y-6 overflow-y-auto relative z-10">
              {/* Big Album Art */}
              <div className="relative w-64 h-64 md:w-72 md:h-72 mx-auto shrink-0 transition-transform duration-500 hover:scale-105">
                <div className={`w-full h-full rounded-full border-[6px] border-gray-800 bg-gray-900 shadow-[0_0_50px_rgba(244,63,94,0.3)] flex items-center justify-center overflow-hidden ${isPlaying ? 'animate-[spin_12s_linear_infinite]' : ''}`}>
                    <div className="absolute inset-0 rounded-full bg-[repeating-radial-gradient(#111_0,#111_2px,#222_3px,#222_4px)] opacity-50"></div>
                    <div className="relative z-10 w-24 h-24 bg-gradient-to-br from-rose-500 to-pink-600 rounded-full flex items-center justify-center border-4 border-gray-800 shadow-inner">
                      <RoseIcon size={36} />
                    </div>
                </div>
              </div>

              {/* Song Details */}
              <div className="space-y-1 animate-[fadeIn_0.5s_ease-out]">
                <h2 className="text-2xl font-bold text-white leading-tight">{currentSong.title}</h2>
                <p className="text-lg text-rose-300 font-medium">{currentSong.artist}</p>
              </div>

              {/* AI Romantic Quote Section */}
              <div className="w-full max-w-sm mx-auto min-h-[100px]">
                {!aiQuote && !isAiLoading ? (
                  <button 
                    onClick={generateSongQuote}
                    className="w-full py-3 bg-white/5 hover:bg-white/10 border border-rose-500/30 rounded-xl flex items-center justify-center gap-2 text-rose-200 text-sm transition group backdrop-blur-sm hover:scale-[1.02]"
                  >
                    <Sparkles size={16} className="text-rose-400 group-hover:animate-spin" />
                    Apa kata hati tentang lagu ini? (Ask AI ✨)
                  </button>
                ) : (
                  <div className="bg-white/5 border border-rose-500/20 p-4 rounded-xl backdrop-blur-sm relative flex items-center justify-center transition-all duration-300">
                      <Quote size={20} className="absolute -top-3 -left-2 text-rose-400 fill-rose-900 bg-rose-950 rounded-full p-0.5" />
                      
                      {isAiLoading ? (
                        <div className="flex items-center gap-2 text-rose-300 text-sm animate-pulse">
                          <Sparkles size={14} className="animate-spin" />
                          <span>Menerjemahkan perasaan...</span>
                        </div>
                      ) : (
                        <div className="animate-[fadeIn_0.5s]">
                          <p className="text-sm font-light italic text-rose-100 leading-relaxed">
                            "{aiQuote}"
                          </p>
                          <div className="mt-2 flex items-center justify-end gap-2">
                            <button onClick={generateSongQuote} className="p-1 hover:bg-white/10 rounded-full text-rose-400" title="Buat ulang">
                              <RefreshCw size={12} />
                            </button>
                            <span className="text-[10px] text-rose-400 uppercase tracking-wider flex items-center gap-1">
                              <Sparkles size={8} /> Gemini AI
                            </span>
                          </div>
                        </div>
                      )}
                  </div>
                )}
              </div>

              {/* Seek Bar */}
              <div className="w-full max-w-md space-y-2 pt-2">
                <div 
                  ref={progressBarRef}
                  onMouseDown={handleMouseDown}
                  className="w-full h-4 flex items-center cursor-pointer group"
                >
                  <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden pointer-events-none">
                    <div 
                       className={`h-full bg-rose-500 rounded-full relative transition-all duration-100 ${isDraggingProgress ? 'bg-rose-400' : ''}`} 
                       style={{width: `${progress}%`}}
                    >
                      <div className={`absolute right-0 top-1/2 -translate-y-1/2 w-4 h-4 bg-white rounded-full shadow-lg transform transition-transform ${isDraggingProgress ? 'scale-125' : 'scale-0 group-hover:scale-100'}`}></div>
                    </div>
                  </div>
                </div>
                <div className="flex justify-between text-xs text-rose-300/60 font-medium select-none">
                  <span>{formatTime(currentTime)}</span>
                  <span>{formatTime(duration)}</span>
                </div>
              </div>

              {/* Main Controls */}
              <div className="flex items-center justify-center gap-6 w-full max-w-md pb-6">
                <button 
                  onClick={toggleShuffle} 
                  className={`relative p-2 transition-colors ${isShuffle ? 'text-rose-500' : 'text-rose-300/50 hover:text-white'}`}
                >
                  <Shuffle size={20}/>
                  {isShuffle && <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 bg-rose-500 rounded-full"></span>}
                </button>
                
                <button onClick={handlePrev} className="text-white hover:text-rose-400 transition transform hover:scale-110 active:scale-95">
                  <SkipBack size={32} fill="currentColor" />
                </button>

                <button 
                  onClick={togglePlay}
                  className="w-16 h-16 bg-gradient-to-tr from-rose-500 to-pink-600 rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(244,63,94,0.6)] hover:scale-105 transition active:scale-95 border-2 border-rose-400/50"
                >
                  {isPlaying ? <Pause size={28} fill="white" className="text-white" /> : <Play size={28} fill="white" className="text-white ml-1" />}
                </button>

                <button onClick={handleNext} className="text-white hover:text-rose-400 transition transform hover:scale-110 active:scale-95">
                  <SkipForward size={32} fill="currentColor" />
                </button>

                <button 
                  onClick={toggleRepeat} 
                  className={`relative p-2 transition-colors ${repeatMode !== 'off' ? 'text-rose-500' : 'text-rose-300/50 hover:text-white'}`}
                >
                  {repeatMode === 'one' ? <Repeat1 size={20}/> : <Repeat size={20}/>}
                  {repeatMode !== 'off' && <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 bg-rose-500 rounded-full"></span>}
                </button>
              </div>
            </div>
           </>
         )}
      </div>
    </div>
  );
}