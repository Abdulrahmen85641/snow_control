import { Plus } from 'lucide-react';
import { motion } from 'framer-motion';

interface AddButtonProps {
  label?: string;
  onClick: () => void;
  small?: boolean;
}

export default function AddButton({ label = 'Add', onClick, small }: AddButtonProps) {
  return (
    <motion.button
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      onClick={onClick}
      className={`
        flex items-center gap-1.5 font-medium text-white rounded-lg
        bg-gradient-to-r from-[#006D62] to-[#4A9A8F]
        hover:from-[#005A52] hover:to-[#3D8A7E] transition-all
        shadow-sm shadow-[#006D62]/20
        ${small ? 'px-3 py-1.5 text-xs' : 'px-4 py-2 text-sm'}
      `}
    >
      <Plus size={small ? 12 : 14} />
      {label}
    </motion.button>
  );
}
