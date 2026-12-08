import React from "react";
import { user } from "~/configs";
import type { MacActions } from "~/types";
import moment from "moment";
import { motion, AnimatePresence } from "framer-motion";

export default function Login(props: MacActions) {
  const [password, setPassword] = useState("");
  const [sign, setSign] = useState("Press enter to login");
  const [isloginOpen, setIsLoginOpen] = useState(false);
  const [time, setTime] = useState(moment().format("h:mm"));
  const [period, setPeriod] = useState(moment().format("A"));
  const [date, setDate] = useState(moment().format("dddd, MMMM D"));
  const touchStartY = useRef<number | null>(null);
  const pointerStartY = useRef<number | null>(null);

  const unlockDirectly = (): void => {
    props.setLogin(true);
  };

  const handleTouchStart = (event: React.TouchEvent<HTMLDivElement>): void => {
    touchStartY.current = event.touches[0]?.clientY ?? null;
  };

  const handleTouchEnd = (event: React.TouchEvent<HTMLDivElement>): void => {
    const target = event.target as HTMLElement;
    if (target.closest("[data-lock-card]")) {
      touchStartY.current = null;
      return;
    }

    const startY = touchStartY.current;
    touchStartY.current = null;
    if (startY === null) return;

    const endY = event.changedTouches[0]?.clientY ?? startY;
    if (startY - endY > 50) unlockDirectly();
  };

  const handlePointerStart = (event: React.PointerEvent<HTMLDivElement>): void => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    pointerStartY.current = event.clientY;
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>): void => {
    const startY = pointerStartY.current;
    if (startY !== null && startY - event.clientY > 35) {
      pointerStartY.current = null;
      unlockDirectly();
    }
  };

  const handlePointerEnd = (event: React.PointerEvent<HTMLDivElement>): void => {
    const target = event.target as HTMLElement;
    if (target.closest("[data-lock-card]")) {
      pointerStartY.current = null;
      return;
    }

    const startY = pointerStartY.current;
    pointerStartY.current = null;
    if (startY !== null && startY - event.clientY > 50) unlockDirectly();
  };

  const handleWheel = (event: React.WheelEvent<HTMLDivElement>): void => {
    if (event.deltaY < -20) unlockDirectly();
  };

  useEffect(() => {
    if (isloginOpen) return;

    const handleGlobalWheel = (event: WheelEvent): void => {
      if (event.deltaY < -8) unlockDirectly();
    };

    window.addEventListener("wheel", handleGlobalWheel, { passive: true });
    return () => window.removeEventListener("wheel", handleGlobalWheel);
  }, [isloginOpen]);

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(moment().format("h:mm"));
      setPeriod(moment().format("A"));
      setDate(moment().format("dddd, MMMM D"));
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const keyPress = (e: React.KeyboardEvent) => {
    const keyCode = e.key;
    if (keyCode === "Enter" || keyCode === "Space" || keyCode === "Tab")
      props.setLogin(true);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    setPassword(e.target.value);
  };

  return (
    <div
      className="size-full login text-center relative overflow-hidden"
      style={{
        background: `linear-gradient(rgba(0,0,0,0.42), rgba(0,0,0,0.52)), url(${user.avatar}) center/cover no-repeat`,
      }}
      onClick={() => !isloginOpen && unlockDirectly()}
    >
      <AnimatePresence mode="wait">
        {isloginOpen ? (
          <motion.div
            key="login-panel"
            className="size-full absolute inset-0"
            style={{
              backgroundColor: 'rgba(0,0,0,0.22)',
              backdropFilter: 'blur(60px) saturate(200%)',
              WebkitBackdropFilter: 'blur(60px) saturate(200%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
            onKeyDown={keyPress}
          >
            <motion.div
              className="inline-block relative"
              style={{
                width: 'min(720px, calc(100vw - 32px))',
                maxHeight: 'calc(100vh - 48px)',
                overflowY: 'auto',
                padding: 'clamp(24px, 5vh, 60px) 0',
              }}
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.1, ease: [0.25, 0.1, 0.25, 1] }}
            >
              {/* Avatar with ring */}
              <div
                style={{
                  width: '88px',
                  height: '88px',
                  margin: '0 auto',
                  borderRadius: '50%',
                  padding: '3px',
                  background: 'rgba(255,255,255,0.2)',
                  boxShadow: '0 4px 20px rgba(0,0,0,0.2)',
                }}
              >
                <img
                  className="rounded-full size-full"
                  src={user.avatar}
                  alt="avatar"
                  style={{
                    objectFit: 'cover',
                    border: '2px solid rgba(255,255,255,0.15)',
                  }}
                />
              </div>

              {/* Name */}
              <div
                className="font-display"
                style={{
                  marginTop: '12px',
                  fontSize: '17px',
                  fontWeight: 500,
                  color: 'white',
                  letterSpacing: '0.3px',
                  textShadow: '0 1px 4px rgba(0,0,0,0.3)',
                }}
              >
                {user.name}
              </div>

              {/* Login button styled as password field */}
              <motion.div
                className="flex justify-center items-center mt-3"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.4 }}
              >
                <button
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '8px',
                    padding: '6px 24px',
                    borderRadius: '20px',
                    border: '0.5px solid rgba(255,255,255,0.25)',
                    background: 'rgba(255,255,255,0.12)',
                    backdropFilter: 'blur(10px)',
                    WebkitBackdropFilter: 'blur(10px)',
                    color: 'white',
                    fontSize: '13px',
                    fontWeight: 400,
                    letterSpacing: '0.3px',
                    cursor: 'pointer',
                    outline: 'none',
                    transition: 'all 0.2s ease',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
                  }}
                  onMouseEnter={(e) => {
                    (e.target as HTMLElement).style.background = 'rgba(255,255,255,0.2)';
                  }}
                  onMouseLeave={(e) => {
                    (e.target as HTMLElement).style.background = 'rgba(255,255,255,0.12)';
                  }}
                  onClick={(e) => {
                    e.stopPropagation();
                    props.setLogin(true);
                  }}
                  onKeyDown={keyPress}
                >
                  <span className="i-ph:arrow-elbow-down-left" style={{ fontSize: '14px', opacity: 0.8 }} />
                  Sign In
                </button>
              </motion.div>

              {/* Touch ID hint */}
              <motion.div
                style={{
                  marginTop: '12px',
                  fontSize: '11px',
                  color: 'rgba(255,255,255,0.5)',
                  letterSpacing: '0.2px',
                }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.5 }}
              >
                Press Enter to sign in
              </motion.div>
            </motion.div>

            {/* Power buttons */}
            <motion.div
              className="fixed bottom-12 inset-x-0 mx-auto flex flex-row space-x-6 w-max"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.5 }}
            >
              {[
                { label: 'Sleep', icon: 'i-ph:moon-stars', action: props.sleepMac },
                { label: 'Restart', icon: 'i-ph:arrow-clockwise', action: props.restartMac },
                { label: 'Shut Down', icon: 'i-ph:power', action: props.shutMac },
              ].map((item) => (
                <div
                  key={item.label}
                  className="flex flex-col items-center cursor-pointer group"
                  style={{ width: '72px' }}
                  onClick={(e) => item.action(e)}
                >
                  <div
                    style={{
                      width: '36px',
                      height: '36px',
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      background: 'rgba(255,255,255,0.1)',
                      backdropFilter: 'blur(10px)',
                      border: '0.5px solid rgba(255,255,255,0.15)',
                      transition: 'background 0.2s ease, transform 0.15s ease',
                    }}
                    onMouseEnter={(e) => {
                      (e.target as HTMLElement).style.background = 'rgba(255,255,255,0.2)';
                      (e.target as HTMLElement).style.transform = 'scale(1.08)';
                    }}
                    onMouseLeave={(e) => {
                      (e.target as HTMLElement).style.background = 'rgba(255,255,255,0.1)';
                      (e.target as HTMLElement).style.transform = 'scale(1)';
                    }}
                  >
                    <span className={`${item.icon} text-white text-lg`} />
                  </div>
                  <span
                    style={{
                      marginTop: '6px',
                      fontSize: '11px',
                      color: 'rgba(255,255,255,0.7)',
                      fontWeight: 400,
                    }}
                  >
                    {item.label}
                  </span>
                </div>
              ))}
            </motion.div>
          </motion.div>
        ) : (
          <motion.div
            key="lock-screen"
            className="size-full flex flex-col justify-between items-center relative"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            onPointerDown={handlePointerStart}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerEnd}
            onWheel={handleWheel}
            style={{ touchAction: 'none', userSelect: 'none' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 0.6 }}
          >
            {/* Lock screen clock */}
            <motion.div
              className="flex flex-col items-center"
              style={{ paddingTop: 'clamp(60px, 12vh, 120px)' }}
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
            >
              <div
                className="font-rounded font-tabular"
                style={{
                  fontSize: 'clamp(72px, 12vw, 110px)',
                  fontWeight: 800,
                  color: 'white',
                  letterSpacing: '-2px',
                  lineHeight: 1,
                  textShadow: '0 2px 20px rgba(0,0,0,0.3)',
                }}
              >
                {time}
              </div>
              <div
                className="font-rounded"
                style={{
                  marginTop: '8px',
                  fontSize: 'clamp(16px, 2.5vw, 22px)',
                  fontWeight: 600,
                  color: 'rgba(255,255,255,0.85)',
                  letterSpacing: '0.5px',
                  textShadow: '0 1px 8px rgba(0,0,0,0.2)',
                }}
              >
                {date}
              </div>
            </motion.div>

            {/* Intro notifications */}
            <motion.div
              style={{
                width: 'min(820px, calc(100vw - 32px))',
                display: 'grid',
                gap: '12px',
                margin: '18px 0',
                maxHeight: 'calc(100vh - 300px)',
                overflowY: 'auto',
                textAlign: 'left',
              }}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45, duration: 0.6 }}
            >
              {[
                {
                  icon: 'i-ph:user-circle',
                  label: 'MEET PRIYANSHU',
                  title: 'A little introduction.',
                  description: 'Full Stack & AI Engineer building practical products and intelligent systems.',
                  appId: 'bear',
                },
                {
                  icon: 'i-ph:folder-open',
                  label: 'SELECTED WORK',
                  title: 'Projects worth exploring.',
                  description: 'Browse Priyanshu projects, GitHub work, and experiments through the portfolio.',
                  appId: 'finder',
                },
                {
                  icon: 'i-ph:envelope-simple',
                  label: 'CONTACT',
                  title: 'Let’s build something meaningful.',
                  description: 'Find the resume, GitHub, LinkedIn, and Spotify links inside.',
                  appId: 'mail',
                },
              ].map((item) => (
                <div
                  key={item.label}
                  data-lock-card="true"
                  role="button"
                  tabIndex={0}
                  onClick={(event) => {
                    event.stopPropagation();
                    props.openOnUnlock?.(item.appId);
                  }}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter' || event.key === ' ') {
                      event.preventDefault();
                      event.stopPropagation();
                      props.openOnUnlock?.(item.appId);
                    }
                  }}
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '58px 1fr auto',
                    alignItems: 'center',
                    gap: '18px',
                    padding: '18px 22px',
                    borderRadius: '20px',
                    background: 'rgba(20,20,20,0.68)',
                    border: '1px solid rgba(255,255,255,0.28)',
                    boxShadow: '0 12px 30px rgba(0,0,0,0.18)',
                    backdropFilter: 'blur(18px)',
                    WebkitBackdropFilter: 'blur(18px)',
                    cursor: 'pointer',
                    transition: 'transform 0.2s ease, background 0.2s ease',
                  }}
                  onMouseEnter={(event) => {
                    event.currentTarget.style.transform = 'translateY(-2px)';
                    event.currentTarget.style.background = 'rgba(35,35,35,0.78)';
                  }}
                  onMouseLeave={(event) => {
                    event.currentTarget.style.transform = 'translateY(0)';
                    event.currentTarget.style.background = 'rgba(20,20,20,0.68)';
                  }}
                >
                  <div
                    style={{
                      width: '50px',
                      height: '50px',
                      display: 'grid',
                      placeItems: 'center',
                      borderRadius: '15px',
                      background: 'rgba(255,255,255,0.1)',
                      border: '1px solid rgba(255,255,255,0.12)',
                    }}
                  >
                    <span className={`${item.icon} text-white text-2xl`} />
                  </div>
                  <div>
                    <div style={{ color: 'rgba(255,255,255,0.62)', fontSize: '11px', fontWeight: 700, letterSpacing: '0.8px' }}>
                      {item.label}
                    </div>
                    <div style={{ marginTop: '5px', color: 'white', fontSize: 'clamp(16px, 2vw, 21px)', fontWeight: 700 }}>
                      {item.title}
                    </div>
                    <div style={{ marginTop: '3px', color: 'rgba(255,255,255,0.65)', fontSize: 'clamp(12px, 1.5vw, 15px)', lineHeight: 1.35 }}>
                      {item.description}
                    </div>
                  </div>
                  <span style={{ alignSelf: 'start', color: 'rgba(255,255,255,0.58)', fontSize: '12px', whiteSpace: 'nowrap' }}>
                    now
                  </span>
                </div>
              ))}
            </motion.div>

            {/* Swipe to unlock hint */}
            <motion.div
              style={{
                paddingBottom: '48px',
              }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1, duration: 0.8 }}
            >
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '8px',
                  fontSize: '13px',
                  fontWeight: 600,
                  color: 'rgba(255,255,255,0.78)',
                  letterSpacing: '0.5px',
                  animation: 'subtlePulse 3s ease-in-out infinite',
                  cursor: 'pointer',
                }}
                onClick={unlockDirectly}
              >
                <span className="i-ph:caret-up text-xl" aria-hidden="true" />
                <span style={{ fontSize: '16px' }}>Swipe up to unlock</span>
                <span style={{ fontWeight: 400, color: 'rgba(255,255,255,0.6)' }}>or click to enter</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
