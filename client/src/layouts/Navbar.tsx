import {
  AppBar,
  Avatar,
  Badge,
  Box,
  IconButton,
  Menu,
  MenuItem,
  Stack,
  Toolbar,
  Tooltip,
  Typography,
} from '@mui/material';
import { useState } from 'react';
import { FiBell, FiLogOut, FiMenu, FiMoon, FiSun, FiUser } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { useThemeMode } from '../hooks/useThemeMode';
import { initials } from '../utils/format';
import { toastStore } from '../store/toastStore';

interface NavbarProps {
  onMenuClick: () => void;
  drawerWidth: number;
}

export default function Navbar({ onMenuClick, drawerWidth }: NavbarProps) {
  const { user, logout } = useAuth();
  const { mode, toggle } = useThemeMode();
  const navigate = useNavigate();
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

  const handleLogout = () => {
    logout();
    toastStore.show('Logged out successfully.', 'info');
    navigate('/login');
  };

  return (
    <AppBar
      position="fixed"
      sx={{
        width: { md: `calc(100% - ${drawerWidth}px)` },
        ml: { md: `${drawerWidth}px` },
      }}
      elevation={0}
    >
      <Toolbar sx={{ gap: 1.5 }}>
        <IconButton sx={{ display: { md: 'none' } }} onClick={onMenuClick}>
          <FiMenu />
        </IconButton>

        <Box sx={{ flex: 1 }} />

        <Tooltip title="Notifications">
          <IconButton>
            <Badge variant="dot" color="secondary">
              <FiBell size={18} />
            </Badge>
          </IconButton>
        </Tooltip>

        <Tooltip title={mode === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}>
          <IconButton onClick={toggle}>
            {mode === 'dark' ? <FiSun size={18} /> : <FiMoon size={18} />}
          </IconButton>
        </Tooltip>

        <Stack
          direction="row"
          alignItems="center"
          spacing={1}
          onClick={(e) => setAnchorEl(e.currentTarget)}
          sx={{ cursor: 'pointer', pl: 1 }}
        >
          <Avatar sx={{ width: 34, height: 34, bgcolor: 'primary.main', fontSize: '0.85rem' }}>
            {initials(user?.email, '')}
          </Avatar>
          <Box sx={{ display: { xs: 'none', sm: 'block' } }}>
            <Typography variant="body2" sx={{ fontWeight: 600, lineHeight: 1.2 }}>
              {user?.email}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              {user?.roles?.[0]}
            </Typography>
          </Box>
        </Stack>

        <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={() => setAnchorEl(null)}>
          <MenuItem
            onClick={() => {
              setAnchorEl(null);
              navigate('/profile');
            }}
          >
            <FiUser style={{ marginRight: 10 }} /> Profile
          </MenuItem>
          <MenuItem onClick={handleLogout}>
            <FiLogOut style={{ marginRight: 10 }} /> Logout
          </MenuItem>
        </Menu>
      </Toolbar>
    </AppBar>
  );
}
