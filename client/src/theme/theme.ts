import { createTheme, alpha, type ThemeOptions } from '@mui/material/styles';
import type { ThemeMode } from '../store/themeStore';

// -----------------------------------------------------------------------
// AeroFleet design tokens
// A "flight ops console" identity: near-black glass panels, an aviation
// blue primary, amber for telemetry warnings (battery/status), and a
// radar-cyan accent reserved for the signature motion elements (radar
// sweep, flight path). Data values (IDs, battery %, coordinates) render
// in JetBrains Mono to feel like live telemetry rather than generic UI copy.
// -----------------------------------------------------------------------

export const tokens = {
  primary: '#2F80FF', // Skyline Blue
  primaryDark: '#1B5FD9',
  secondary: '#FFB454', // Signal Amber
  accent: '#22D3EE', // Radar Cyan (signature motion color)
  success: '#34D399',
  danger: '#F87171',
  dark: {
    bg: '#0A0E14',
    surface: '#12181F',
    surfaceElevated: '#161D26',
    border: 'rgba(148, 173, 201, 0.14)',
    textPrimary: '#E6EDF3',
    textSecondary: '#8B98A8',
  },
  light: {
    bg: '#F3F6FA',
    surface: '#FFFFFF',
    surfaceElevated: '#FFFFFF',
    border: 'rgba(20, 30, 45, 0.09)',
    textPrimary: '#0F1621',
    textSecondary: '#5C6B7C',
  },
  fontDisplay: "'Space Grotesk', sans-serif",
  fontBody: "'Inter', sans-serif",
  fontMono: "'JetBrains Mono', monospace",
};

export function buildTheme(mode: ThemeMode) {
  const palette = mode === 'dark' ? tokens.dark : tokens.light;

  const options: ThemeOptions = {
    palette: {
      mode,
      primary: { main: tokens.primary, dark: tokens.primaryDark },
      secondary: { main: tokens.secondary },
      error: { main: tokens.danger },
      success: { main: tokens.success },
      background: {
        default: palette.bg,
        paper: palette.surface,
      },
      text: {
        primary: palette.textPrimary,
        secondary: palette.textSecondary,
      },
      divider: palette.border,
    },
    shape: { borderRadius: 14 },
    typography: {
      fontFamily: tokens.fontBody,
      h1: { fontFamily: tokens.fontDisplay, fontWeight: 700, letterSpacing: '-0.02em' },
      h2: { fontFamily: tokens.fontDisplay, fontWeight: 700, letterSpacing: '-0.02em' },
      h3: { fontFamily: tokens.fontDisplay, fontWeight: 600, letterSpacing: '-0.01em' },
      h4: { fontFamily: tokens.fontDisplay, fontWeight: 600, letterSpacing: '-0.01em' },
      h5: { fontFamily: tokens.fontDisplay, fontWeight: 600 },
      h6: { fontFamily: tokens.fontDisplay, fontWeight: 600 },
      button: { fontFamily: tokens.fontDisplay, fontWeight: 600, textTransform: 'none' },
      overline: { fontFamily: tokens.fontMono, letterSpacing: '0.12em' },
    },
    components: {
      MuiCssBaseline: {
        styleOverrides: {
          body: {
            backgroundColor: palette.bg,
            backgroundImage:
              mode === 'dark'
                ? `radial-gradient(circle at 15% 0%, ${alpha(tokens.primary, 0.12)} 0%, transparent 45%),
                   radial-gradient(circle at 85% 100%, ${alpha(tokens.accent, 0.08)} 0%, transparent 40%)`
                : `radial-gradient(circle at 15% 0%, ${alpha(tokens.primary, 0.06)} 0%, transparent 45%)`,
            backgroundAttachment: 'fixed',
          },
        },
      },
      MuiPaper: {
        styleOverrides: {
          root: {
            backgroundImage: 'none',
          },
        },
      },
      MuiCard: {
        styleOverrides: {
          root: {
            backgroundColor:
              mode === 'dark' ? alpha(tokens.dark.surfaceElevated, 0.7) : palette.surfaceElevated,
            backdropFilter: 'blur(20px)',
            border: `1px solid ${palette.border}`,
            borderRadius: 16,
          },
        },
      },
      MuiButton: {
        styleOverrides: {
          root: {
            borderRadius: 10,
            paddingLeft: 18,
            paddingRight: 18,
          },
          containedPrimary: {
            boxShadow: `0 8px 24px ${alpha(tokens.primary, 0.35)}`,
          },
        },
      },
      MuiChip: {
        styleOverrides: {
          root: {
            fontFamily: tokens.fontMono,
            fontWeight: 500,
            fontSize: '0.72rem',
          },
        },
      },
      MuiDrawer: {
        styleOverrides: {
          paper: {
            backgroundColor: mode === 'dark' ? tokens.dark.surface : palette.surface,
            borderRight: `1px solid ${palette.border}`,
          },
        },
      },
      MuiAppBar: {
        styleOverrides: {
          root: {
            backgroundColor: alpha(palette.bg, 0.72),
            backdropFilter: 'blur(16px)',
            boxShadow: 'none',
            borderBottom: `1px solid ${palette.border}`,
          },
        },
      },
    },
  };

  return createTheme(options);
}
