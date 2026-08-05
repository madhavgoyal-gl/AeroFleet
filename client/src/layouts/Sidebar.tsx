import { Box, Drawer, Stack, Typography } from '@mui/material';
import { NavLink } from 'react-router-dom';
import type { Role } from '../types/common';
import { navByRole, roleLabel } from './navConfig';
import { FiCompass } from 'react-icons/fi';

interface SidebarProps {
  role: Role;
  mobileOpen: boolean;
  onClose: () => void;
  drawerWidth: number;
}

function SidebarContent({ role }: { role: Role }) {
  const items = navByRole[role];
  return (
    <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <Stack direction="row" alignItems="center" spacing={1.2} sx={{ px: 2.5, py: 3 }}>
        <Box
          sx={{
            width: 34,
            height: 34,
            borderRadius: '10px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            bgcolor: 'primary.main',
            color: '#fff',
          }}
        >
          <FiCompass size={18} />
        </Box>
        <Box>
          <Typography sx={{ fontFamily: 'Space Grotesk, sans-serif', fontWeight: 700, lineHeight: 1 }}>
            AeroFleet
          </Typography>
          <Typography variant="caption" color="text.secondary">
            {roleLabel[role]}
          </Typography>
        </Box>
      </Stack>

      <Stack spacing={0.5} sx={{ px: 1.5, flex: 1 }}>
        {items.map((item) => (
          <Box
            key={item.path}
            component={NavLink}
            to={item.path}
            end={item.path.split('/').length === 2}
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 1.4,
              px: 2,
              py: 1.1,
              borderRadius: '10px',
              textDecoration: 'none',
              color: 'text.secondary',
              fontSize: '0.9rem',
              fontWeight: 500,
              transition: 'all 0.15s ease',
              '&.active': {
                color: 'primary.main',
                backgroundColor: 'rgba(47, 128, 255, 0.12)',
              },
              '&:hover': {
                backgroundColor: 'rgba(148, 173, 201, 0.08)',
              },
            }}
          >
            <item.icon size={17} />
            {item.label}
          </Box>
        ))}
      </Stack>

      <Box sx={{ px: 2.5, py: 2.5 }}>
        <Typography variant="caption" sx={{ color: 'text.secondary', fontFamily: 'JetBrains Mono, monospace' }}>
          GATEWAY :8080 · ONLINE
        </Typography>
      </Box>
    </Box>
  );
}

export default function Sidebar({ role, mobileOpen, onClose, drawerWidth }: SidebarProps) {
  return (
    <>
      <Drawer
        variant="permanent"
        sx={{
          display: { xs: 'none', md: 'block' },
          width: drawerWidth,
          flexShrink: 0,
          '& .MuiDrawer-paper': { width: drawerWidth, boxSizing: 'border-box' },
        }}
        open
      >
        <SidebarContent role={role} />
      </Drawer>

      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={onClose}
        ModalProps={{ keepMounted: true }}
        sx={{
          display: { xs: 'block', md: 'none' },
          '& .MuiDrawer-paper': { width: drawerWidth, boxSizing: 'border-box' },
        }}
      >
        <SidebarContent role={role} />
      </Drawer>
    </>
  );
}
