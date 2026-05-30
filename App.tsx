import { motion, useScroll, useTransform, AnimatePresence, useSpring } from "motion/react";
import { Clock, MapPin, Heart, ArrowDown, Mail, Calendar, CheckCircle2, XCircle, Sparkles } from "lucide-react";
import { useRef, useState, useEffect } from "react";
import { Toaster, toast } from "sonner";
import emailjs from "@emailjs/browser";

const fadeIn = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-100px" },
  transition: { duration: 1.2, ease: [0.22, 1, 0.36, 1] }
};

const textReveal = {
  initial: { opacity: 0, filter: "blur(10px)", y: 20 },
  whileInView: { opacity: 1, filter: "blur(0px)", y: 0 },
  viewport: { once: true },
  transition: { duration: 1, ease: "easeOut" }
};

export default function App() {
  const [isOpen, setIsOpen] = useState(false);
  const [isClicked, setIsClicked] = useState(false);
  const [response, setResponse] = useState<"yes" | "no" | null>(null);
  const [noButtonPos, setNoButtonPos] = useState({ x: 0, y: 0 });
  const [rainingHearts, setRainingHearts] = useState<{ id: number; left: string; delay: string; duration: string; size: string }[]>([]);
  const [stars, setStars] = useState<{ id: number; top: string; left: string; size: string; duration: string }[]>([]);
  const [shootingStars, setShootingStars] = useState<{ id: number; top: string; left: string; delay: string; duration: string }[]>([]);

  const cursorX = useSpring(0, { stiffness: 100, damping: 20 });
  const cursorY = useSpring(0, { stiffness: 100, damping: 20 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      cursorX.set(e.clientX - 16);
      cursorY.set(e.clientY - 16);
    };
    window.addEventListener("mousemove", handleMouseMove);
    
    // Initial raining hearts
    const hearts = Array.from({ length: 30 }).map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      delay: `${Math.random() * 15}s`,
      duration: `${5 + Math.random() * 10}s`,
      size: `${Math.random() * 12 + 6}px`
    }));
    setRainingHearts(hearts);

    // Initial stars
    const initialStars = Array.from({ length: 60 }).map((_, i) => ({
      id: i,
      top: `${Math.random() * 100}%`,
      left: `${Math.random() * 100}%`,
      size: `${Math.random() * 2 + 1}px`,
      duration: `${3 + Math.random() * 4}s`
    }));
    setStars(initialStars);

    // Star Crash (Shooting Stars)
    const crashers = Array.from({ length: 8 }).map((_, i) => ({
      id: i,
      top: `${Math.random() * 40}%`,
      left: `${Math.random() * 100}%`,
      delay: `${Math.random() * 20}s`,
      duration: `${2 + Math.random() * 3}s`
    }));
    setShootingStars(crashers);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  const handleNoHover = () => {
    if (response) return;
    // Keep the button strictly within the inner card boundaries
    const x = (Math.random() - 0.5) * 160; 
    const y = (Math.random() - 0.5) * 160; 
    setNoButtonPos({ x, y });
  };

  const handleOpen = () => {
    console.log("handleOpen called, isClicked:", isClicked);
    setIsClicked(true);
    
    setTimeout(() => {
      setIsOpen(true);
    }, 800);
  };

  return (
    <>
      <Toaster position="top-center" richColors />
      <AnimatePresence mode="wait">
        {!isOpen ? (
        <motion.div
          key="envelope-v1"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 2, filter: "blur(20px)" }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
          className="fixed inset-0 bg-white flex items-center justify-center z-[2000] p-4"
        >
          {/* Decorative boundaries to emphasize the centered "letter cover" space */}
          <div className="absolute top-0 left-0 w-full h-[15vh] md:h-[20vh] bg-white border-b border-stone-100 z-10" />
          <div className="absolute bottom-0 left-0 w-full h-[15vh] md:h-[20vh] bg-white border-t border-stone-100 z-10" />
          
          <div className="flex flex-col items-center gap-10 md:gap-16 z-20">
            <motion.div 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-center"
            >
              <p className="inline-block bg-stone-50/80 backdrop-blur-sm border border-stone-100 text-stone-500 text-[10px] md:text-[11px] font-medium tracking-[0.2em] uppercase px-6 py-2 rounded-full shadow-sm max-w-[320px] mx-auto">
                Tap the <span className="text-brand-love/70">Emoji</span> to open a message I carried for such a long time
              </p>
            </motion.div>
            
            <div 
              className="envelope-wrapper relative cursor-pointer"
              onClick={handleOpen}
            >
              <div className="envelope">
                <div className="flap" />
                <div className="front" />
                <div className="letter-preview">
                  <Heart className="text-brand-love/20 mb-2" size={24} />
                  <div className="h-0.5 w-8 bg-brand-ink/5 rounded-full mb-2" />
                  <div className="h-0.5 w-12 bg-brand-ink/5 rounded-full" />
                </div>
                <div className="wax-seal flex items-center justify-center text-2xl">
                  <motion.span
                    key={isClicked ? "happy" : "sad"}
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: "spring", stiffness: 250, damping: 15 }}
                  >
                    {isClicked ? "😊" : "🥺"}
                  </motion.span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      ) : (
        <MainContent 
          key="main-app"
          stars={stars}
          shootingStars={shootingStars}
          rainingHearts={rainingHearts}
          cursorX={cursorX}
          cursorY={cursorY}
          response={response}
          setResponse={setResponse}
          noButtonPos={noButtonPos}
          handleNoHover={handleNoHover}
        />
      )}
    </AnimatePresence>
    </>
  );
}

function MainContent({ stars, shootingStars, rainingHearts, cursorX, cursorY, response, setResponse, noButtonPos, handleNoHover }: any) {
  const containerRef = useRef(null);
  const imageSectionRef = useRef<HTMLElement | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  
  const [hasClickedImage, setHasClickedImage] = useState(false);
  const [bursts, setBursts] = useState<{ id: number; x: number; y: number; color: string; size: number; duration: number; angle: number; velocity: number }[]>([]);

  const hasClickedImageRef = useRef(hasClickedImage);
  useEffect(() => {
    hasClickedImageRef.current = hasClickedImage;
  }, [hasClickedImage]);

  const handleImageClick = (e: any) => {
    setHasClickedImage(true);
    
    // Play the audio
    const audio = audioRef.current;
    if (audio) {
      audio.volume = 1.0;
      audio.play().then(() => {
        console.log("Waiting audio started playing safely on image click");
      }).catch(err => {
        console.warn("Audio play failed on image click:", err.message);
      });
    }
    
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const colors = ["#ff4b72", "#ff758c", "#ff9a9e", "#fecfef", "#ffced6", "#ff1e56"];
    const newParticles = Array.from({ length: 20 }).map((_, idx) => {
      const angle = Math.random() * Math.PI * 2;
      const velocity = 2 + Math.random() * 5;
      return {
        id: Date.now() + idx,
        x,
        y,
        color: colors[Math.floor(Math.random() * colors.length)],
        size: Math.random() * 16 + 8,
        duration: 0.8 + Math.random() * 0.8,
        angle,
        velocity
      };
    });

    setBursts((prev) => [...prev, ...newParticles]);
  };

  useEffect(() => {
    if (bursts.length > 0) {
      const timer = setTimeout(() => {
        setBursts((prev) => prev.slice(20));
      }, 1600);
      return () => clearTimeout(timer);
    }
  }, [bursts]);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const audio = audioRef.current;
          if (!audio) return;

          if (entry.isIntersecting) {
            // Only resume/play on scroll if they've already revealed the image
            if (hasClickedImageRef.current) {
              audio.volume = 1.0;
              const playPromise = audio.play();
              if (playPromise !== undefined) {
                playPromise.then(() => {
                  console.log("Waiting audio playing as revealed section is back in view");
                }).catch(err => {
                  console.warn("Audio resumed on scroll blocked:", err.message);
                });
              }
            }
          } else {
            // User scrolled away from the section - pause the audio
            audio.pause();
          }
        });
      },
      { threshold: 0.15 }
    );

    if (imageSectionRef.current) {
      observer.observe(imageSectionRef.current);
    }

    return () => {
      observer.disconnect();
    };
  }, []);

  const timelineScale = useTransform(scrollYProgress, [0, 1], [0.5, 1]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.2], [1, 0.95]);

  const fadeIn = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-100px" },
    transition: { duration: 1.2, ease: [0.22, 1, 0.36, 1] }
  };

  const textReveal = {
    initial: { opacity: 0, filter: "blur(10px)", y: 20 },
    whileInView: { opacity: 1, filter: "blur(0px)", y: 0 },
    viewport: { once: true },
    transition: { duration: 1, ease: "easeOut" }
  };

  const sendEmailNotification = (userResponse: string) => {
    const env = (import.meta as any).env || {};
    const serviceId = env.VITE_EMAILJS_SERVICE_ID;
    const templateId = env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = env.VITE_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      console.warn("EmailJS not configured. Please add VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID, and VITE_EMAILJS_PUBLIC_KEY to your environment variables.");
      return;
    }

    emailjs.send(
      serviceId,
      templateId,
      {
        response: userResponse,
        timestamp: new Date().toLocaleString(),
        message: `User clicked: ${userResponse}`,
      },
      publicKey
    ).then(
      (result) => {
        console.log("Email notification sent successfully:", result.text);
      },
      (error) => {
        console.error("Failed to send email notification:", error.text);
      }
    );
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.5, delay: 0.5 }}
      ref={containerRef} 
      className="min-h-screen atmospheric-bg relative overflow-x-hidden text-brand-ink"
    >
      <div className="paper-grain" />

      <audio
        ref={audioRef}
        src="/ha.mp3"
        loop
        preload="auto"
        className="hidden"
        onCanPlay={() => console.log("Waiting audio ready to play")}
        onPlay={() => console.log("Track: ha.mp3 started")}
        onError={(e) => console.error("Error loading ha.mp3:", e)}
      />

      {/* Stars Background */}
      <div className="fixed inset-0 pointer-events-none">
        {stars.map((star: any) => (
          <div
            key={star.id}
            className="star"
            style={{
              top: star.top,
              left: star.left,
              width: star.size,
              height: star.size,
              '--duration': star.duration
            } as any}
          />
        ))}
      </div>

      {/* Shooting Stars (Star Crash) */}
      <div className="fixed inset-0 pointer-events-none z-0">
        {shootingStars.map((star: any) => (
          <div
            key={star.id}
            className="shooting-star"
            style={{
              top: star.top,
              left: star.left,
              animationDelay: star.delay,
              animationDuration: star.duration
            }}
          />
        ))}
      </div>

      {/* Raining Hearts */}
      {rainingHearts.map((heart: any) => (
        <div 
          key={heart.id}
          className="raining-heart select-none"
          style={{ 
            left: heart.left, 
            animationDelay: heart.delay, 
            animationDuration: heart.duration,
            fontSize: heart.size,
            color: '#ff758c'
          }}
        >
          <Heart fill="currentColor" size={16} className="opacity-40" />
        </div>
      ))}
      
      {/* Custom Cursor */}
      <motion.div 
        className="fixed top-0 left-0 w-8 h-8 rounded-full border border-brand-accent/30 pointer-events-none z-[1000] hidden md:block"
        style={{ x: cursorX, y: cursorY }}
      />

      {/* Decorative Sidebar Timeline */}
      <div className="fixed left-8 top-1/2 -translate-y-1/2 hidden xl:flex flex-col items-center gap-8 h-[60vh] z-10 opacity-30 hover:opacity-100 transition-opacity duration-1000">
        <Sparkles size={12} className="text-brand-accent animate-pulse" />
        <motion.div style={{ scaleY: timelineScale }} className="w-px bg-brand-ink/10 origin-top flex-1" />
        <p className="vertical-text text-[9px] tracking-[0.5em] uppercase text-brand-ink/50 font-semibold">
          After such a long time
        </p>
        <div className="w-1 h-1 rounded-full bg-brand-accent" />
      </div>

      {/* Hero Section */}
      <section className="h-[100vh] flex flex-col items-center justify-center px-6 text-center relative">
        <motion.div
          style={{ opacity: heroOpacity, scale: heroScale }}
          className="max-w-5xl z-10"
        >
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.5, delay: 0.2 }}
            className="font-serif text-[15vw] md:text-[14rem] mb-8 md:mb-12 tracking-tighter text-white leading-[0.8] md:leading-[0.7] italic font-extralight select-none drop-shadow-[0_0_30px_rgba(255,117,140,0.3)]"
          >
            Sorry.......
          </motion.h1>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 1 }}
            className="flex flex-col items-center gap-6"
          >
            <div className="h-12 md:h-20 w-px bg-gradient-to-b from-brand-accent/30 to-transparent" />
            <motion.div 
              animate={{ y: [0, 12, 0], opacity: [0.4, 1, 0.4] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              className="text-white/70 drop-shadow-[0_0_15px_rgba(255,255,255,0.4)]"
            >
              <ArrowDown size={32} strokeWidth={2.5} />
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Parallax Blobs */}
        <motion.div 
          animate={{ x: [0, 50, 0], y: [0, 30, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute top-1/4 -right-1/4 w-[50vw] h-[50vw] bg-brand-accent/5 rounded-full blur-[100px] pointer-events-none"
        />
        <motion.div 
          animate={{ x: [0, -40, 0], y: [0, 60, 0] }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          className="absolute -bottom-1/4 -left-1/4 w-[40vw] h-[40vw] bg-blue-50/10 rounded-full blur-[80px] pointer-events-none"
        />
      </section>

      {/* Main Content Sections */}
      <main className="max-w-6xl mx-auto px-6 pb-32 md:pb-64 space-y-32 md:space-y-[40vh] relative">
        
        {/* The Realization */}
        <motion.section {...fadeIn} className="max-w-2xl">
          <motion.div initial={{ width: 0 }} whileInView={{ width: "4rem" }} transition={{ duration: 1 }} className="h-px bg-brand-accent/30 mb-10" />
          <p className="font-serif text-4xl md:text-6xl text-brand-ink leading-[1.2] italic mb-12 font-light">
            "I was stuck in my own feelings..."
          </p>
          <motion.p {...textReveal} className="text-brand-ink/60 text-xl md:text-2xl leading-relaxed font-light">
            It took me <span className="text-brand-ink border-b border-brand-accent/20 italic">two entire years</span> to truly understand. 
            You didn't deserve that silence from me. I want to correct that mistake.
          </motion.p>
        </motion.section>

        {/* The Invitation - Modern Bento/Glass layout */}
        <motion.section {...fadeIn} id="rsvp" className="w-full">
          <div className="glass-card p-10 md:p-24 rounded-[3rem] md:rounded-[4rem] relative overflow-hidden group">
            <div className="grid lg:grid-cols-2 gap-12 md:gap-20 items-center relative z-10">
              <div className="space-y-8 md:space-y-10">
                <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-brand-ink/[0.03] border border-brand-ink/[0.05]">
                  <Calendar size={14} className="text-brand-accent" />
                  <span className="text-[9px] md:text-[10px] uppercase tracking-widest font-bold text-brand-accent">Apology</span>
                </div>
                <h3 className="font-serif text-3xl md:text-5xl text-white leading-tight italic font-light italic">
                  I owe you a sincere apology for the way I treated you. <br />
                  You were good to me, and I regret not being the same to you.
                </h3>
              </div>

              <div className="relative pt-8 lg:pt-0">
                <AnimatePresence mode="wait">
                  {!response ? (
                    <motion.div 
                      key="ask"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, y: -20, filter: "blur(10px)" }}
                      className="bg-white/5 backdrop-blur-3xl p-12 rounded-[3rem] border border-white/10 shadow-2xl flex flex-col items-center text-center gap-10"
                    >
                      <p className="font-serif text-2xl italic text-white">Will you forgive me?</p>
                      <div className="flex flex-col gap-4 w-full max-w-xs relative">
                        <motion.button
                          whileHover={{ scale: 1.02, y: -2 }}
                          whileTap={{ scale: 0.98 }}
                          onClick={() => {
                            setResponse("yes");
                            sendEmailNotification("Yes, I will.");
                            toast.success("Thank you for your kindness.", {
                              description: "It means the world to me.",
                              duration: 5000,
                            });
                          }}
                          className="w-full py-5 bg-brand-love text-white rounded-2xl font-medium shadow-xl hover:shadow-love/20 transition-all duration-500"
                        >
                          Yes, I will.
                        </motion.button>
                        
                        <motion.button
                          animate={{ x: noButtonPos.x, y: noButtonPos.y }}
                          onMouseEnter={handleNoHover}
                          onTouchStart={handleNoHover}
                          onClick={(e) => {
                            e.preventDefault();
                            handleNoHover();
                          }}
                          className="w-full py-5 border border-white/10 text-white/30 rounded-2xl font-medium"
                        >
                          I can't.
                        </motion.button>
                      </div>
                    </motion.div>
                  ) : response === "yes" ? (
                    <motion.div 
                      key="yes"
                      initial={{ opacity: 0, scale: 1.1 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="bg-brand-accent/5 p-12 rounded-[3rem] border border-brand-accent/10 text-center space-y-6"
                    >
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: "spring", damping: 12, delay: 0.2 }}
                      >
                        <CheckCircle2 size={64} className="text-brand-accent mx-auto mb-4" strokeWidth={1} />
                      </motion.div>
                      <h4 className="font-serif text-4xl italic text-brand-ink">Thank You.</h4>
                      <p className="text-brand-ink/60 leading-relaxed font-light">
                      If you are comfortable talking to me and want to tell me anything, you can call me, or we can meet tomorrow at 7:00 AM at the college canteen (where our first small talk happened). <br /> There’s no pressure at all — it completely depends on you. <br /> If you don’t want to, then just forget that meeting line. <br /> I don’t want to make you feel uncomfortable in any way.
                      </p>
                      <button onClick={() => setResponse(null)} className="text-[10px] uppercase tracking-widest text-brand-accent font-bold mt-10 hover:opacity-50 transition-opacity">Reset Response</button>
                    </motion.div>
                  ) : (
                    <motion.div 
                      key="no"
                      initial={{ opacity: 0, scale: 1.1 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="p-12 text-center space-y-6"
                    >
                      <XCircle size={64} className="text-stone-200 mx-auto mb-4" strokeWidth={1} />
                      <h4 className="font-serif text-4xl italic text-stone-400">I Understand.</h4>
                      <p className="text-stone-400 leading-relaxed font-light italic">
                        I respect that. I just wanted you to know you much matter to me.
                      </p>
                      <button onClick={() => setResponse(null)} className="text-[10px] uppercase tracking-widest text-stone-300 font-bold mt-10 hover:underline">Reset Response</button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
            
            {/* Background Decorative Mail Icon */}
            <div className="absolute -bottom-20 -left-20 text-brand-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-1000 -rotate-12 pointer-events-none">
              <Mail size={400} strokeWidth={0.5} />
            </div>
          </div>
        </motion.section>

        {/* The Guilt - Centered Minimal */}
        <motion.section {...fadeIn} className="flex flex-col items-center text-center py-20">
          <div className="max-w-2xl space-y-16">
            <motion.div
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 6, repeat: Infinity }}
              className="text-brand-accent/20"
            >
              <Heart size={40} fill="currentColor" />
            </motion.div>
            <p className="font-serif text-2xl md:text-4xl text-brand-ink leading-snug italic font-light">
              "I know this is unexpected and stupid, but as we are in our second last semester of college, Maybe after college, we may never see each other’s faces again. I don’t want to carry the regret of showing you a personality of mine which is not who I really am. I just couldn’t handle that feeling and made the stupid decision to ignore it at that time, but now I completely understand and don’t want to lose someone precious. All the things I wanted to tell you for such a long time that I said some directly, and some indirectly."
            </p>
            <div className="h-px w-20 bg-brand-accent/20 mx-auto" />
          </div>
        </motion.section>

        {/* Waiting Response Section */}
        <motion.section 
          {...fadeIn} 
          ref={imageSectionRef}
          className="py-24 flex flex-col items-center overflow-hidden"
        >
          <div className="max-w-2xl w-full px-6 space-y-12 text-center relative">
            {/* Elegant Instruction Banner */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 1.2 }}
              className="inline-flex flex-col items-center gap-2 px-8 py-4 rounded-2xl bg-white/[0.03] backdrop-blur-md border border-white/10 shadow-[0_8px_32px_0_rgba(0,0,0,0.2)] max-w-sm mx-auto select-none"
            >
              
              <h4 className="font-serif text-2xl md:text-3xl italic text-brand-ink/90">
                Use Earphone <br/> Stay on this for 30 seconds
              </h4>
              
            </motion.div>

            {/* Visual Container */}
            <motion.button 
               whileInView={{ opacity: [0, 1], y: [40, 0] }}
               whileHover={{ scale: 1.01 }}
               whileTap={{ scale: 0.98 }}
               transition={{ duration: 1.5, ease: "easeOut" }}
               onClick={handleImageClick}
               className="relative group w-full max-w-xl mx-auto text-left overflow-visible select-none focus:outline-none block cursor-pointer"
            >
              <div className="absolute -inset-4 bg-brand-accent/5 rounded-[2rem] blur-2xl group-hover:bg-brand-accent/10 transition-colors duration-1000" />
              
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-white/20 bg-stone-950 p-2 min-h-[220px] sm:min-h-[320px] md:min-h-[380px] aspect-[4/3] sm:aspect-[16/10] flex items-center justify-center">
                <img 
                  src="/waiting.jpeg" 
                  alt="A profound gaze" 
                  className={`w-full h-full object-cover rounded-xl transition-all duration-1000 ${
                    hasClickedImage 
                      ? "grayscale-0 contrast-110 opacity-100 scale-100 pointer-events-auto" 
                      : "opacity-0 scale-[1.02] pointer-events-none absolute"
                  }`}
                />
                {/* Overlay Texture */}
                {hasClickedImage && (
                  <div className="absolute inset-0 bg-stone-900/10 mix-blend-multiply pointer-events-none z-10" />
                )}

                {/* Animated Gorgeous Cover ("Tell user to click that button") */}
                <AnimatePresence>
                  {!hasClickedImage && (
                    <motion.div 
                      initial={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#120f18] via-[#1d1728] to-[#09070c] flex flex-col items-center justify-center z-20 pointer-events-none p-8"
                    >
                      {/* Inner gold/brand glow frame */}
                      <div className="absolute inset-4 rounded-xl border border-brand-accent/10 opacity-40 pointer-events-none" />
                      
                      {/* Starry subtle pattern background */}
                      <div className="absolute inset-0 bg-[radial-gradient(#ff758c_1px,transparent_1px)] [background-size:24px_24px] opacity-10 pointer-events-none animate-pulse duration-[4000ms]" />

                      <motion.div
                        animate={{ y: [0, -6, 0] }}
                        transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
                        className="flex flex-col items-center gap-5 text-center z-10"
                      >
                        {/* Elegant Pulsing Glow Ring with Sparkles (No download button look) */}
                        <div className="relative">
                          {/* Multiple layers of glowing rings */}
                          <div className="absolute -inset-4 bg-brand-accent/25 rounded-full blur-md animate-ping opacity-60" />
                          <div className="absolute -inset-3 bg-brand-love/20 rounded-full animate-pulse" />
                          
                          <div className="relative w-16 h-16 rounded-full bg-gradient-to-tr from-brand-love via-brand-accent to-[#ff8e9b] flex items-center justify-center shadow-[0_0_30px_rgba(255,117,140,0.6)] border border-white/35">
                            <Sparkles size={26} className="text-white drop-shadow-[0_2px_6px_rgba(0,0,0,0.2)]" />
                          </div>
                        </div>

                        <div className="space-y-2 max-w-xs">
                          <span className="block text-sm md:text-base tracking-[0.35em] uppercase font-bold text-white/95">
                            Reveal
                          </span>
                          <span className="block text-[10px] md:text-xs text-brand-love/70 tracking-[0.12em] uppercase font-semibold">
                            Click to unlock 
                          </span>
                        </div>
                      </motion.div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Heart burst container (positioned absolute covering the element) */}
              <div className="absolute inset-0 pointer-events-none z-30 overflow-visible">
                {bursts.map((particle) => (
                  <motion.div
                    key={particle.id}
                    initial={{ 
                      x: particle.x, 
                      y: particle.y, 
                      scale: 0.1, 
                      opacity: 1 
                    }}
                    animate={{ 
                      x: particle.x + Math.cos(particle.angle) * (particle.velocity * 40),
                      y: particle.y + Math.sin(particle.angle) * (particle.velocity * 40) - 40,
                      scale: [0.1, 1.4, 0],
                      opacity: [1, 0.9, 0]
                    }}
                    transition={{ 
                      duration: particle.duration, 
                      ease: [0.1, 0.8, 0.3, 1] 
                    }}
                    style={{ position: "absolute" }}
                  >
                    <Heart 
                      size={particle.size} 
                      fill={particle.color} 
                      color={particle.color}
                      className="drop-shadow-[0_2px_8px_rgba(255,75,114,0.45)]" 
                    />
                  </motion.div>
                ))}
              </div>
            </motion.button>
            
            {/* Context Text */}
            <motion.div
              whileInView={{ opacity: [0, 1] }}
              transition={{ delay: 0.8, duration: 1.2 }}
              className="space-y-4"
            >
              <h4 className="font-serif text-3xl md:text-5xl italic text-brand-ink tracking-tight">
                Waiting for your response
              </h4>
              <div className="flex items-center justify-center gap-4">
                <div className="h-px w-8 bg-brand-accent/20" />
                <span className="text-[10px] uppercase tracking-[0.4em] text-brand-accent/60 font-bold">Patiently</span>
                <div className="h-px w-8 bg-brand-accent/20" />
              </div>
            </motion.div>
          </div>
        </motion.section>

        {/* Final Outro */}
        <motion.section {...fadeIn} className="pt-32 text-center pb-20">
          <div className="space-y-10">
            <motion.div 
               whileInView={{ opacity: [0, 1], y: [20, 0] }}
               transition={{ duration: 2 }}
               className="space-y-4"
            >
              <p className="text-[10px] uppercase tracking-[1em] text-brand-accent font-bold mb-10">Finally</p>
              <h5 className="font-signature text-7xl md:text-[10rem] text-brand-ink animate-float leading-none">
                Once again,<br/> Sorry.
              </h5>
            </motion.div>
            
            <div className="pt-24 space-y-6">
              <div className="h-px w-10 bg-brand-love/40 mx-auto" />
              <p className="text-brand-ink/40 text-[10px] uppercase tracking-[0.6em] font-bold">
                It took me a long time to understand, and days of courage to write this message.
                <br/>
                <br/>
                if you didn’t like this or if you feel uncomfortable due to this, then please forget everything like nothing happened. I’ll quietly disappear.
              </p>
            </div>
          </div>
        </motion.section>

      </main>

     

      <style>{`
        .vertical-text {
          writing-mode: vertical-rl;
          transform: rotate(180deg);
        }
        ::selection {
          background: rgba(140, 126, 109, 0.2);
        }
      `}</style>
    </motion.div>
  );
}
