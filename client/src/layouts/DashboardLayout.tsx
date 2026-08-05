import { Box, Toolbar } from '@mui/material';
import { useState } from 'react';
import type { ReactNode } from 'react';
import Sidebar from './Sidebar';
import Navbar from './Navbar';
import { useAuth } from '../hooks/useAuth';

const DRAWER_WIDTH = 248;

export default function DashboardLayout({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);

  // Fall back to CUSTOMER only to satisfy types; ProtectedRoute guarantees
  // a logged-in user with a role reaches this layout.
  const role = user?.roles?.[0] ?? 'CUSTOMER';

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh' }}>
      <Navbar onMenuClick={() => setMobileOpen(true)} drawerWidth={DRAWER_WIDTH} />
      <Sidebar
        role={role}
        mobileOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        drawerWidth={DRAWER_WIDTH}
      />
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          width: { md: `calc(100% - ${DRAWER_WIDTH}px)` },
          px: { xs: 2, sm: 3, md: 4 },
          pb: 6,
        }}
      >
        <Toolbar />
        <Box sx={{ pt: 2 }}>{children}</Box>
      </Box>
    </Box>
  );
}
