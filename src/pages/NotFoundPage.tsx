import { useNavigate } from 'react-router';
import { motion } from 'framer-motion';
import { Home, ArrowLeft, Compass } from 'lucide-react';

export default function NotFoundPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center px-6 py-12">
      {/* Animated 404 text */}
      <motion.div
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, type: 'spring', stiffness: 150 }}
        className="relative mb-8"
      >
        <span
          className="text-[10rem] md:text-[14rem] font-bold leading-none text-transparent bg-clip-text bg-gradient-to-br from-[#006D62] to-[#8DB0A4] select-none"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          404
        </span>
        {/* Floating compass */}
        <motion.div
          animate={{
            y: [-8, 8, -8],
            rotate: [0, 15, -15, 0],
          }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
        >
          <Compass size={48} className="text-[#006D62]/20" />
        </motion.div>
      </motion.div>

      {/* Text */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.5 }}
        className="text-center max-w-md"
      >
        <h2
          className="text-2xl md:text-3xl font-bold text-[#121212] mb-3"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          Page Not Found
        </h2>
        <p className="text-[#6B6B6B] mb-8" style={{ fontFamily: "'DM Sans', sans-serif" }}>
          The page you're looking for doesn't exist or has been moved.
          Let's get you back on track.
        </p>
      </motion.div>

      {/* Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.5 }}
        className="flex flex-col sm:flex-row gap-3"
      >
        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => navigate('/')}
          className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[#006D62] to-[#4A9A8F] text-white rounded-xl text-sm font-semibold shadow-lg shadow-[#006D62]/20 transition-all"
        >
          <Home size={16} />
          Go to Dashboard
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 px-6 py-3 bg-white border border-[#E8E8E8] text-[#121212] rounded-xl text-sm font-medium hover:bg-[#F5F5F5] transition-all"
        >
          <ArrowLeft size={16} />
          Go Back
        </motion.button>
      </motion.div>

      {/* Decorative dots */}
      <div className="flex gap-1.5 mt-12">
        {[0, 1, 2].map(i => (
          <motion.div
            key={i}
            animate={{ scale: [1, 1.3, 1] }}
            transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.3 }}
            className="w-2 h-2 rounded-full bg-[#006D62]/20"
          />
        ))}
      </div>
    </div>
  );
}
