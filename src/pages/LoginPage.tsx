import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Eye, EyeOff, ArrowRight, User, Lock, Mail, Sparkles } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';

// Floating orbs background component
function FloatingOrbs() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full"
          style={{
            width: [120, 200, 80, 160, 100, 140][i],
            height: [120, 200, 80, 160, 100, 140][i],
            background: [
              'radial-gradient(circle, rgba(0,109,98,0.15) 0%, transparent 70%)',
              'radial-gradient(circle, rgba(141,176,164,0.12) 0%, transparent 70%)',
              'radial-gradient(circle, rgba(255,107,91,0.08) 0%, transparent 70%)',
              'radial-gradient(circle, rgba(0,109,98,0.10) 0%, transparent 70%)',
              'radial-gradient(circle, rgba(141,176,164,0.15) 0%, transparent 70%)',
              'radial-gradient(circle, rgba(212,160,0,0.06) 0%, transparent 70%)',
            ][i],
            left: `${[10, 60, 80, 20, 70, 40][i]}%`,
            top: `${[20, 60, 30, 70, 15, 80][i]}%`,
          }}
          animate={{
            x: [0, 30, -20, 10, 0],
            y: [0, -25, 15, -10, 0],
            scale: [1, 1.1, 0.95, 1.05, 1],
          }}
          transition={{
            duration: [8, 12, 10, 9, 11, 7][i],
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  );
}

// Animated grid background
function GridBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-[0.03]">
      <svg width="100%" height="100%">
        <defs>
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#006D62" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
      </svg>
    </div>
  );
}

export default function LoginPage() {
  const { login, signup } = useAuth();
  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [email, setEmail] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const usernameRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    usernameRef.current?.focus();
  }, [mode]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    // Simulate slight delay for UI effect
    await new Promise(r => setTimeout(r, 800));

    if (mode === 'login') {
      const result = login(username, password);
      if (!result.success) {
        setError(result.error || 'Login failed');
        setIsLoading(false);
      } else {
        setSuccess(true);
      }
    } else {
      const result = signup(username, password, displayName, email);
      if (!result.success) {
        setError(result.error || 'Signup failed');
        setIsLoading(false);
      } else {
        setSuccess(true);
      }
    }
  };

  const switchMode = () => {
    setMode(mode === 'login' ? 'signup' : 'login');
    setError('');
    setUsername('');
    setPassword('');
    setDisplayName('');
    setEmail('');
  };

  const inputClass = `
    w-full bg-white/80 backdrop-blur-sm border border-[#E8E8E8] rounded-xl
    px-4 py-3 pl-11 text-sm text-[#121212] placeholder-[#A0A0A0]
    outline-none transition-all duration-300
    focus:border-[#006D62] focus:ring-2 focus:ring-[#006D62]/10
    focus:bg-white hover:border-[#C0C0C0]
  `;

  const iconClass = 'absolute left-3.5 top-1/2 -translate-y-1/2 text-[#A0A0A0] transition-colors duration-200';

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F8FAF9] via-white to-[#F0F5F3] flex items-center justify-center p-4 relative">
      <GridBackground />
      <FloatingOrbs />

      {/* Success overlay */}
      <AnimatePresence>
        {success && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-white"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 200, damping: 15 }}
              className="text-center"
            >
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: 'spring', stiffness: 200, damping: 12, delay: 0.2 }}
                className="w-20 h-20 rounded-full bg-gradient-to-br from-[#006D62] to-[#8DB0A4] flex items-center justify-center mx-auto mb-6"
              >
                <Sparkles size={32} className="text-white" />
              </motion.div>
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="text-2xl font-bold text-[#121212]"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Welcome to Verve
              </motion.h2>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="text-[#6B6B6B] mt-2"
              >
                Loading your dashboard...
              </motion.p>
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: 200 }}
                transition={{ delay: 0.8, duration: 1, ease: 'easeInOut' }}
                className="h-1 bg-gradient-to-r from-[#006D62] to-[#8DB0A4] rounded-full mx-auto mt-6"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
        className="relative z-10 w-full max-w-md"
      >
        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-center mb-8"
        >
          <motion.div
            className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#006D62] to-[#8DB0A4] flex items-center justify-center mx-auto mb-4 shadow-lg shadow-[#006D62]/20"
            whileHover={{ scale: 1.05, rotate: 5 }}
            transition={{ type: 'spring', stiffness: 400 }}
          >
            <span
              className="text-white text-xl font-bold"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              V
            </span>
          </motion.div>
          <h1
            className="text-3xl font-bold text-[#121212] tracking-tight"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Verve
          </h1>
          <p className="text-sm text-[#6B6B6B] mt-1" style={{ fontFamily: "'DM Sans', sans-serif" }}>
            Your life, visualized.
          </p>
        </motion.div>

        {/* Card */}
        <motion.div
          layout
          className="bg-white/70 backdrop-blur-xl border border-[#F0F0F0] rounded-2xl shadow-[0_8px_40px_rgba(0,0,0,0.06)] p-8"
        >
          {/* Mode tabs */}
          <div className="flex bg-[#F5F5F5] rounded-xl p-1 mb-6">
            {(['login', 'signup'] as const).map(m => (
              <button
                key={m}
                onClick={() => { if (m !== mode) switchMode(); }}
                className={`
                  relative flex-1 py-2.5 text-sm font-medium rounded-lg transition-colors duration-200
                  ${mode === m ? 'text-[#121212]' : 'text-[#6B6B6B] hover:text-[#121212]'}
                `}
              >
                {mode === m && (
                  <motion.div
                    layoutId="active-tab"
                    className="absolute inset-0 bg-white rounded-lg shadow-sm"
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{m === 'login' ? 'Sign In' : 'Create Account'}</span>
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.form
              key={mode}
              initial={{ opacity: 0, x: mode === 'login' ? -20 : 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: mode === 'login' ? 20 : -20 }}
              transition={{ duration: 0.3 }}
              onSubmit={handleSubmit}
              className="space-y-4"
            >
              {/* Signup fields */}
              {mode === 'signup' && (
                <>
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="relative"
                  >
                    <User size={16} className={iconClass} />
                    <input
                      type="text"
                      placeholder="Display Name"
                      value={displayName}
                      onChange={e => setDisplayName(e.target.value)}
                      className={inputClass}
                      required
                    />
                  </motion.div>
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="relative"
                  >
                    <Mail size={16} className={iconClass} />
                    <input
                      type="email"
                      placeholder="Email (optional)"
                      value={email}
                      onChange={e => setEmail(e.target.value)}
                      className={inputClass}
                    />
                  </motion.div>
                </>
              )}

              {/* Username */}
              <div className="relative">
                <User size={16} className={iconClass} />
                <input
                  ref={usernameRef}
                  type="text"
                  placeholder="Username"
                  value={username}
                  onChange={e => setUsername(e.target.value)}
                  className={inputClass}
                  required
                  autoComplete="username"
                />
              </div>

              {/* Password */}
              <div className="relative">
                <Lock size={16} className={iconClass} />
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Password"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  className={inputClass}
                  required
                  autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#A0A0A0] hover:text-[#6B6B6B] transition-colors"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>

              {/* Error message */}
              <AnimatePresence>
                {error && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="bg-[#FFF0EE] border border-[#FF6B5B]/20 text-[#FF6B5B] text-sm px-4 py-2.5 rounded-xl"
                  >
                    {error}
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Submit button */}
              <motion.button
                type="submit"
                disabled={isLoading}
                whileHover={{ scale: isLoading ? 1 : 1.01 }}
                whileTap={{ scale: isLoading ? 1 : 0.98 }}
                className={`
                  w-full py-3.5 rounded-xl text-white text-sm font-semibold
                  flex items-center justify-center gap-2
                  transition-all duration-300 shadow-lg shadow-[#006D62]/20
                  ${isLoading
                    ? 'bg-[#006D62]/70 cursor-not-allowed'
                    : 'bg-gradient-to-r from-[#006D62] to-[#4A9A8F] hover:from-[#005A52] hover:to-[#3D8A7E]'
                  }
                `}
              >
                {isLoading ? (
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                    className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
                  />
                ) : (
                  <>
                    {mode === 'login' ? 'Sign In' : 'Create Account'}
                    <ArrowRight size={16} />
                  </>
                )}
              </motion.button>
            </motion.form>
          </AnimatePresence>

          {/* Footer */}
          <div className="mt-6 text-center">
            <p className="text-xs text-[#A0A0A0]">
              {mode === 'login' ? "Don't have an account?" : 'Already have an account?'}
              <button
                onClick={switchMode}
                className="ml-1 text-[#006D62] font-medium hover:underline"
              >
                {mode === 'login' ? 'Sign up' : 'Sign in'}
              </button>
            </p>
          </div>
        </motion.div>

        {/* Bottom text */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="text-center text-xs text-[#A0A0A0] mt-6"
        >
          Data is stored locally in your browser
        </motion.p>
      </motion.div>
    </div>
  );
}
