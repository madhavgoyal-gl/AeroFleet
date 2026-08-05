import { Box, Stack, Typography } from '@mui/material';
import type { ReactNode } from 'react';
import GlassCard from './GlassCard';

interface StatCardProps {
  label: string;
  value: string | number;
  icon: ReactNode;
  accent?: string;
  suffix?: string;
}

// Telemetry-style stat card: big monospace number, icon chip, small label --
// used across every dashboard overview.
export default function StatCard({ label, value, icon, accent = '#2F80FF', suffix }: StatCardProps) {
  return (
    <GlassCard sx={{ p: 2.5 }}>
      <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
        <Box>
          <Typography
            variant="overline"
            color="text.secondary"
            sx={{ fontSize: '0.68rem', letterSpacing: '0.1em' }}
          >
            {label}
          </Typography>
          <Typography
            sx={{
              fontFamily: 'JetBrains Mono, monospace',
              fontWeight: 600,
              fontSize: '1.85rem',
              lineHeight: 1.2,
              mt: 0.5,
            }}
          >
            {value}
            {suffix && (
              <Typography component="span" sx={{ fontSize: '1rem', color: 'text.secondary', ml: 0.5 }}>
                {suffix}
              </Typography>
            )}
          </Typography>
        </Box>
        <Box
          sx={{
            width: 42,
            height: 42,
            borderRadius: '12px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            bgcolor: `${accent}22`,
            color: accent,
            flexShrink: 0,
          }}
        >
          {icon}
        </Box>
      </Stack>
    </GlassCard>
  );
}
