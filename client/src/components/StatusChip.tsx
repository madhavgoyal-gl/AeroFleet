import { Chip } from '@mui/material';
import { alpha } from '@mui/material/styles';

interface StatusChipProps {
  label: string;
  color: string;
}

// A small monospace "telemetry" chip used for drone/delivery/package status
// across the app -- consistent visual language for machine state.
export default function StatusChip({ label, color }: StatusChipProps) {
  return (
    <Chip
      size="small"
      label={label.replace('_', ' ')}
      sx={{
        color,
        backgroundColor: alpha(color, 0.14),
        border: `1px solid ${alpha(color, 0.4)}`,
      }}
    />
  );
}
