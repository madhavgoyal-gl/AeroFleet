import { Box, Button, Typography } from '@mui/material';
import { Link } from 'react-router-dom';
import RadarSweep from '../../components/RadarSweep';

export default function NotFoundPage() {
  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 3,
        textAlign: 'center',
        px: 3,
      }}
    >
      <RadarSweep size={200} />
      <Box>
        <Typography variant="h3" sx={{ mb: 1 }}>
          Lost signal
        </Typography>
        <Typography color="text.secondary" sx={{ mb: 3 }}>
          This page drifted outside AeroFleet's flight path.
        </Typography>
        <Button component={Link} to="/" variant="contained">
          Return to base
        </Button>
      </Box>
    </Box>
  );
}
