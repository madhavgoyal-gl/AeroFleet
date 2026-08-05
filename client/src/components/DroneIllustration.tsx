import { Box } from '@mui/material';
import { motion } from 'framer-motion';

// A minimal drone silhouette that gently hovers -- used on the login hero
// alongside the radar sweep and flight path.
export default function DroneIllustration({ size = 140 }: { size?: number }) {
  return (
    <Box
      component={motion.div}
      animate={{ y: [0, -10, 0] }}
      transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
      sx={{ width: size, height: size }}
    >
      <svg viewBox="0 0 200 200" width="100%" height="100%">
        <g stroke="#2F80FF" strokeWidth="4" strokeLinecap="round">
          <line x1="55" y1="65" x2="90" y2="90" />
          <line x1="145" y1="65" x2="110" y2="90" />
          <line x1="55" y1="135" x2="90" y2="110" />
          <line x1="145" y1="135" x2="110" y2="110" />
        </g>
        <g>
          <circle cx="55" cy="65" r="16" fill="none" stroke="#22D3EE" strokeWidth="3" opacity="0.8" />
          <circle cx="145" cy="65" r="16" fill="none" stroke="#22D3EE" strokeWidth="3" opacity="0.8" />
          <circle cx="55" cy="135" r="16" fill="none" stroke="#22D3EE" strokeWidth="3" opacity="0.8" />
          <circle cx="145" cy="135" r="16" fill="none" stroke="#22D3EE" strokeWidth="3" opacity="0.8" />
        </g>
        <rect x="82" y="88" width="36" height="24" rx="7" fill="#12181F" stroke="#2F80FF" strokeWidth="3" />
        <circle cx="100" cy="100" r="4" fill="#FFB454" />
      </svg>
    </Box>
  );
}
