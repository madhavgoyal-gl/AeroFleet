import { Box, Stack, Typography } from '@mui/material';
import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import RadarSweep from '../components/RadarSweep';
import DroneIllustration from '../components/DroneIllustration';

interface AuthLayoutProps {
  children: ReactNode;
}

// Split-screen auth shell: animated flight-ops hero on the left,
// the actual form on the right (per the brief's login/register spec).
export default function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <Box sx={{ minHeight: '100vh', display: 'flex' }}>
      <Box
        sx={{
          flex: 1,
          display: { xs: 'none', md: 'flex' },
          flexDirection: 'column',
          justifyContent: 'space-between',
          position: 'relative',
          overflow: 'hidden',
          p: 6,
          background:
            'linear-gradient(160deg, #0A0E14 0%, #0D1420 55%, #0A0E14 100%)',
        }}
      >
        <Stack direction="row" alignItems="center" spacing={1.4}>
          <Box
            sx={{
              width: 38,
              height: 38,
              borderRadius: '11px',
              bgcolor: '#2F80FF',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Typography sx={{ color: '#fff', fontWeight: 700, fontFamily: 'Space Grotesk' }}>A</Typography>
          </Box>
          <Typography sx={{ color: '#E6EDF3', fontFamily: 'Space Grotesk', fontWeight: 700, fontSize: '1.15rem' }}>
            AeroFleet
          </Typography>
        </Stack>

        <Box
          sx={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
          component={motion.div}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          <RadarSweep size={380} />
          <Box sx={{ position: 'absolute' }}>
            <DroneIllustration size={150} />
          </Box>
        </Box>

        <Box>
          <Typography variant="h3" sx={{ color: '#E6EDF3', maxWidth: 440, mb: 1.5 }}>
            Command your fleet from a single console.
          </Typography>
          <Typography sx={{ color: '#8B98A8', maxWidth: 420 }}>
            AeroFleet coordinates warehouses, drones, and deliveries in real time --
            from package intake to last-mile drop-off.
          </Typography>
        </Box>
      </Box>

      <Box
        sx={{
          flex: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          p: { xs: 3, sm: 6 },
        }}
      >
        <Box sx={{ width: '100%', maxWidth: 440 }}>{children}</Box>
      </Box>
    </Box>
  );
}
