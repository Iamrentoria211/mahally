import React, { useState, useEffect } from 'react';
import { Heart, Calendar, MapPin, MessageCircle, Sparkles, ChevronDown, Star } from 'lucide-react';

const FloatingHearts = () => {
  const [hearts, setHearts] = useState([]);

  useEffect(() => {
    const interval = setInterval(() => {
      setHearts((prev) => [
        ...prev.slice(-15), // Reduced for performance on mobile
        {
          id: Date.now(),
          left: Math.random() * 100,
          size: Math.random() * 15 + 10,
          duration: Math.random() * 5 + 5,
        },
      ]);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {hearts.map((heart) => (
        <div
          key={heart.id}
          className="absolute bottom-[-20px] text-pink-300 opacity-40 animate-float"
          style={{
            left: `${heart.left}%`,
            fontSize: `${heart.size}px`,
            animationDuration: `${heart.duration}s`,
          }}
        >
          ❤️
        </div>
      ))}
      <style>{`
        @keyframes float {
          0% { transform: translateY(0) rotate(0deg); opacity: 0; }
          20% { opacity: 0.6; }
          100% { transform: translateY(-100vh) rotate(360deg); opacity: 0; }
        }
        .animate-float {
          animation: float linear forwards;
        }
      `}</style>
    </div>
  );
};

const App = () => {
  const [noButtonStyle, setNoButtonStyle] = useState({});
  const [noButtonText, setNoButtonText] = useState("No");
  const [showCelebration, setShowCelebration] = useState(false);

  const memories = [
    {
      title: "Our First Date 💕",
      date: "Jan 14, 2023",
      image: "https://images.unsplash.com/photo-1518199266791-5375a83190b7?w=800&q=80",
      caption: "I remember every tiny detail—the way my heart was racing, the soft glow of the lights, and that first moment our eyes met. I was so nervous I could barely speak, but somehow everything felt exactly as it was meant to be. I knew right then, in that very second, that you were the special person I’d been waiting for my whole life. ✨🌷",
      icon: <Calendar className="w-5 h-5" />
    },
    {
      title: "Late Night Talks 🌙",
      date: "Feb 02, 2023",
      image: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=800&q=80",
      caption: "Those hours where the rest of the world just disappeared and it was only us. We'd talk until the stars started to fade, sharing our biggest dreams and silliest secrets. Minutes turned into hours, and I never wanted them to end. Every word you said made me fall a little more in love with the beautiful soul you are. You're my favorite late-night thought. 🎀🧸",
      icon: <MessageCircle className="w-5 h-5" />
    },
    {
      title: "Our Favorite Place 📍",
      date: "March 20, 2023",
      image: "https://images.unsplash.com/photo-1501901642052-9642bf0b666b?w=800&q=80",
      caption: "This place became a part of our story, not because of the scenery, but because of the magic we created there. I can still feel the butterflies in my stomach just thinking about us walking hand-in-hand, laughing at nothing and everything. It’s my happy place because you’re the one who makes it shine. It’s where my heart feels most at home. 🌸🏰",
      icon: <MapPin className="w-5 h-5" />
    },
    {
      title: "Random Laughs 😂",
      date: "June 12, 2023",
      image: "https://images.unsplash.com/photo-1516589174184-c6852657d803?w=800&q=80",
      caption: "There is truly no sound in the world more beautiful than your laugh. These are the moments I treasure most—when we’re being completely silly, making zero sense, and laughing until our stomachs hurt. It’s proof that true happiness is simple, loud, and absolutely perfect as long as I’m sharing it with you. You are my sunshine on the rainiest days. 💖🌈",
      icon: <Sparkles className="w-5 h-5" />
    }
  ];

  const galleryImages = [
    "https://images.unsplash.com/photo-1522673607200-164848242c48?w=500&q=80",
    "https://images.unsplash.com/photo-1523438885200-e635ba2c371e?w=500&q=80",
    "https://images.unsplash.com/photo-1516589174184-c6852657d803?w=500&q=80",
    "https://images.unsplash.com/photo-1494774157365-9e04c6720e47?w=500&q=80",
    "https://images.unsplash.com/photo-1518199266791-5375a83190b7?w=500&q=80",
    "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=500&q=80",
  ];

  const handleNoHover = () => {
    const phrases = ["Sure? 🥺", "Wait! 😭", "Broken! 💔", "Wrong way! 👉", "Think again! 💕"];
    const randomX = Math.random() * 160 - 80;
    const randomY = Math.random() * 160 - 80;
    
    setNoButtonStyle({
      transform: `translate(${randomX}px, ${randomY}px)`,
      transition: 'all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)'
    });
    setNoButtonText(phrases[Math.floor(Math.random() * phrases.length)]);
  };

  const handleYesClick = () => {
    setShowCelebration(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (showCelebration) {
    return (
      <div className="min-h-screen bg-pink-50 flex items-center justify-center p-4 text-center relative overflow-hidden">
        <FloatingHearts />
        <div className="z-10 bg-white/90 backdrop-blur-md p-6 md:p-12 rounded-3xl shadow-2xl border-4 border-pink-200 max-w-xl animate-bounce-in mx-auto">
          <h1 className="text-4xl md:text-6xl mb-4 md:mb-6">💖</h1>
          <h2 className="text-3xl md:text-5xl font-serif text-pink-600 mb-4 leading-tight">Yay!! I knew you’d say yes 💕</h2>
          <p className="text-lg md:text-xl text-gray-700 italic">"I can’t wait to make more memories with you. You've made me the happiest person in the world!"</p>
          <div className="mt-8 flex justify-center gap-4">
             <Heart className="text-pink-500 fill-pink-500 animate-pulse" />
             <Heart className="text-pink-400 fill-pink-400 animate-pulse delay-75" />
             <Heart className="text-pink-500 fill-pink-500 animate-pulse delay-150" />
          </div>
          <button 
            onClick={() => setShowCelebration(false)}
            className="mt-8 px-6 py-3 bg-pink-500 text-white rounded-full hover:bg-pink-600 transition-colors shadow-lg active:scale-95"
          >
            Back to our journey
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FFF5F7] text-gray-800 font-sans selection:bg-pink-200 overflow-x-hidden">
      <FloatingHearts />

      {/* Greeting Section */}
      <section className="relative min-h-[80vh] flex flex-col items-center justify-center pt-12 pb-10 px-4 overflow-hidden bg-gradient-to-b from-pink-100 to-transparent">
        <div className="z-10 text-center space-y-6 max-w-full">
          <div className="relative inline-block animate-bounce-slow">
            <div className="absolute -inset-1 bg-gradient-to-r from-pink-300 via-rose-300 to-pink-300 rounded-2xl blur opacity-75 animate-pulse"></div>
            <div className="relative bg-white p-2 rounded-2xl shadow-xl rotate-3">
              <img 
                src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=800&q=80" 
                alt="Mahally Portrait" 
                className="w-40 h-56 sm:w-48 sm:h-64 md:w-56 md:h-72 object-cover rounded-xl mx-auto"
              />
              <div className="absolute -top-3 -left-3 text-pink-400 animate-pulse">
                <Sparkles size={24} className="md:w-8 md:h-8" />
              </div>
              <div className="absolute -bottom-3 -right-3 text-pink-400">
                <Heart size={24} fill="currentColor" className="md:w-8 md:h-8" />
              </div>
            </div>
          </div>

          <div className="space-y-2 px-4">
            <h1 className="text-4xl sm:text-5xl md:text-7xl font-serif text-pink-600 drop-shadow-sm flex flex-wrap items-center justify-center gap-2">
              Hi Mahally <Heart className="fill-pink-500 text-pink-500 animate-pulse w-8 h-8 md:w-12 md:h-12" />
            </h1>
            <p className="text-pink-400 text-base sm:text-lg md:text-xl font-medium tracking-widest uppercase">
              My Prettiest Girl ✨
            </p>
          </div>

          <div className="flex justify-center gap-4 text-pink-200">
            <Star className="animate-spin-slow" fill="currentColor" size={16} />
            <Star className="animate-spin-slow delay-75" fill="currentColor" size={12} />
            <Star className="animate-spin-slow delay-150" fill="currentColor" size={16} />
          </div>
        </div>
      </section>

      {/* Hero Section */}
      <section className="relative min-h-screen flex flex-col items-center justify-center text-center p-4 md:p-6 overflow-hidden">
        <div className="z-10 animate-fade-in-up w-full max-w-4xl">
          <div className="relative inline-block mb-8">
            <div className="absolute -inset-4 bg-pink-200 rounded-full blur-xl opacity-50 animate-pulse"></div>
            <img 
              src="https://images.unsplash.com/photo-1518199266791-5375a83190b7?w=800&q=80" 
              alt="First Photo" 
              className="relative w-48 h-48 sm:w-64 sm:h-64 md:w-80 md:h-80 object-cover rounded-full border-4 md:border-8 border-white shadow-2xl mx-auto"
            />
            <div className="absolute -bottom-2 -right-2 bg-white px-3 py-1 md:px-4 md:py-2 rounded-full shadow-lg border border-pink-100 transform rotate-6 scale-90 md:scale-100">
              <p className="text-[10px] md:text-xs font-serif text-pink-500 whitespace-nowrap">Jan 14, 2023 — Our First Picture</p>
            </div>
          </div>
          
          <h1 className="text-3xl sm:text-5xl md:text-7xl font-serif text-pink-600 mb-4 px-2 leading-tight">
            It all started with this moment...
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-pink-400 italic mb-10 max-w-lg mx-auto leading-relaxed px-4">
            And I never knew my life would change forever.
          </p>
          
          <button 
            onClick={() => document.getElementById('memory-lane').scrollIntoView({ behavior: 'smooth' })}
            className="group relative px-6 py-3 md:px-8 md:py-4 bg-white text-pink-500 rounded-full font-bold shadow-xl hover:shadow-2xl transition-all hover:-translate-y-1 active:translate-y-0 overflow-hidden active:scale-95"
          >
            <span className="relative z-10 flex items-center gap-2 text-sm md:text-base">
              Take a walk down memory lane <Heart className="w-4 h-4 md:w-5 md:h-5 fill-pink-500 group-hover:scale-125 transition-transform" />
            </span>
          </button>
        </div>
        
        <div className="absolute bottom-10 animate-bounce text-pink-300">
          <ChevronDown size={32} />
        </div>
      </section>

      {/* Memory Lane Section */}
      <section id="memory-lane" className="py-16 md:py-24 px-4 sm:px-6 max-w-5xl mx-auto overflow-hidden">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl font-serif text-pink-600 inline-block relative">
            Our Little Journey
            <div className="absolute -bottom-2 left-0 w-full h-1 bg-pink-200 rounded-full"></div>
          </h2>
        </div>

        <div className="space-y-16 md:space-y-24">
          {memories.map((memory, index) => (
            <div 
              key={index} 
              className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} items-center gap-8 md:gap-12`}
            >
              <div className="w-full lg:w-1/2 group">
                <div className="relative overflow-hidden rounded-2xl shadow-xl transition-transform duration-500 group-hover:scale-[1.02]">
                  <img src={memory.image} alt={memory.title} className="w-full h-64 sm:h-80 object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-pink-900/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                     <p className="text-white font-medium">{memory.date}</p>
                  </div>
                </div>
              </div>
              <div className="w-full lg:w-1/2 text-center lg:text-left space-y-4 px-4">
                <div className="inline-flex items-center justify-center w-10 h-10 md:w-12 md:h-12 bg-pink-100 text-pink-500 rounded-full mb-2">
                  {memory.icon}
                </div>
                <h3 className="text-2xl md:text-3xl font-serif text-pink-600 leading-tight">{memory.title}</h3>
                <p className="text-gray-600 italic leading-relaxed text-sm md:text-lg">"{memory.caption}"</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-16 md:py-24 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
           <h2 className="text-center text-3xl md:text-4xl font-serif text-pink-600 mb-10 italic leading-tight">More Beautiful Moments...</h2>
           <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-6">
              {galleryImages.map((img, i) => (
                <div key={i} className="group relative aspect-square overflow-hidden rounded-xl md:rounded-2xl shadow-md border-2 md:border-4 border-white">
                  <img src={img} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-pink-500/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <Heart className="text-white fill-white w-6 h-6 md:w-8 md:h-8" />
                  </div>
                </div>
              ))}
           </div>
        </div>
      </section>

      {/* Love Letter Section */}
      <section className="py-20 md:py-32 bg-white/50 backdrop-blur-sm flex justify-center px-4 sm:px-6">
        <div className="max-w-2xl text-center space-y-8 animate-fade-in">
          <div className="w-16 md:w-24 h-1 bg-pink-200 mx-auto rounded-full"></div>
          <p className="text-lg sm:text-xl md:text-3xl font-serif leading-relaxed text-pink-600 italic px-2">
            “Every memory here is just a small part of how much you mean to me. <br/><br/>
            This Valentine’s Day, I just want to be with you—laughing, loving, and creating more moments worth remembering.”
          </p>
          <div className="pt-6">
            <p className="text-pink-400 font-serif text-lg">Forever Yours,</p>
            <p className="text-2xl md:text-3xl font-serif text-pink-500 mt-1">Your Valentine 🌸</p>
          </div>
        </div>
      </section>

      {/* Question Section - FINAL CLIMAX */}
      <section className="py-24 md:py-32 bg-pink-100/50 backdrop-blur-md relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <div className="mb-6 md:mb-8 animate-pulse">
             <Heart className="mx-auto w-12 h-12 md:w-16 md:h-16 text-pink-500 fill-pink-500" />
          </div>
          <h2 className="text-xl sm:text-2xl md:text-4xl text-pink-400 font-serif italic mb-4 px-4 leading-snug">So I just have one important question for you...</h2>
          <h3 className="text-4xl sm:text-6xl md:text-7xl font-serif text-pink-600 mb-12 md:mb-16 drop-shadow-md leading-tight">
            Will you be my <br className="sm:hidden" /> Valentine’s date? 💘
          </h3>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-8 min-h-[180px] sm:min-h-[150px]">
            <button 
              onClick={handleYesClick}
              className="group relative px-10 py-5 md:px-12 md:py-6 bg-pink-500 text-white rounded-full font-bold shadow-2xl hover:bg-pink-600 hover:scale-110 sm:hover:scale-125 transition-all duration-300 z-20 w-full sm:w-auto text-xl active:scale-90"
            >
              <div className="absolute -top-2 -right-2 hidden group-hover:block">✨</div>
              YES! 💖
            </button>

            <button 
              onMouseEnter={handleNoHover}
              onTouchStart={handleNoHover} // Added touch support
              onClick={handleNoHover}
              style={noButtonStyle}
              className="px-8 py-4 bg-white/80 text-gray-400 rounded-full font-medium border border-gray-100 shadow-lg transition-all duration-300 whitespace-nowrap z-10 w-full sm:w-auto"
            >
              {noButtonText}
            </button>
          </div>
        </div>
      </section>

      <footer className="py-10 text-center text-pink-300 text-xs md:text-sm font-light px-4">
        Made with 💖 for my Favorite Person
      </footer>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Dancing+Script:wght@400;700&family=Playfair+Display:ital,wght@0,400;0,700;1,400&family=Inter:wght@300;400;600&display=swap');
        
        html {
          scroll-behavior: smooth;
        }

        body {
          font-family: 'Inter', sans-serif;
          overflow-x: hidden;
          width: 100%;
        }
        
        .font-serif {
          font-family: 'Dancing Script', cursive;
        }
        
        @keyframes bounce-in {
          0% { transform: scale(0.3); opacity: 0; }
          50% { transform: scale(1.05); opacity: 1; }
          70% { transform: scale(0.9); }
          100% { transform: scale(1); }
        }

        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0) rotate(3deg); }
          50% { transform: translateY(-10px) rotate(1deg); }
        }

        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        .animate-bounce-slow {
          animation: bounce-slow 4s ease-in-out infinite;
        }

        .animate-spin-slow {
          animation: spin-slow 8s linear infinite;
        }
        
        .animate-bounce-in {
          animation: bounce-in 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        }

        .animate-fade-in-up {
          animation: fadeInUp 1.2s ease-out forwards;
        }

        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }

        /* Prevent button jump lag on mobile */
        button {
          touch-action: manipulation;
        }
      `}</style>
    </div>
  );
};

export default App;