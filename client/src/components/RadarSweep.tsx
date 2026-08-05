import { Box } from '@mui/material';
import { motion } from 'framer-motion';

// Signature motion element: a radar sweep used on the login hero and as an
// ambient background flourish, standing in for "AeroFleet is watching the sky".
export default function RadarSweep({ size = 360 }: { size?: number }) {
  return (
    <Box
      sx={{
        position: 'relative',
        width: size,
        height: size,
        borderRadius: '50%',
        border: '1px solid rgba(34, 211, 238, 0.25)',
      }}
    >
      {[0.7, 0.45, 0.22].map((scale, i) => (
        <Box
          key={i}
          sx={{
            position: 'absolute',
            inset: 0,
            margin: 'auto',
            width: size * scale,
            height: size * scale,
            borderRadius: '50%',
            border: '1px solid rgba(34, 211, 238, 0.18)',
          }}
        />
      ))}
      <Box
        component={motion.div}
        animate={{ rotate: 360 }}
        transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
        sx={{
          position: 'absolute',
          inset: 0,
          borderRadius: '50%',
          background:
            'conic-gradient(from 0deg, rgba(34,211,238,0.35) 0deg, transparent 60deg, transparent 360deg)',
        }}
      />
      <Box
        component={motion.div}
        animate={{ scale: [0.4, 1], opacity: [0.6, 0] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: 'easeOut' }}
        sx={{
          position: 'absolute',
          inset: 0,
          margin: 'auto',
          width: size * 0.5,
          height: size * 0.5,
          borderRadius: '50%',
          border: '1px solid #22D3EE',
        }}
      />
      <Box
        sx={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: '#2F80FF', boxShadow: '0 0 16px #2F80FF' }} />
      </Box>
    </Box>
  );
}
