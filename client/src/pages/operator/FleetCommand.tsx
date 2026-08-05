import { Box, Grid, LinearProgress, MenuItem, Select, Stack, Typography } from '@mui/material';
import { useEffect, useState } from 'react';
import { FiBattery, FiBox, FiCompass, FiMapPin } from 'react-icons/fi';
import PageHeader from '../../components/PageHeader';
import StatCard from '../../components/StatCard';
import GlassCard from '../../components/GlassCard';
import SkeletonLoader from '../../components/SkeletonLoader';
import EmptyState from '../../components/EmptyState';
import StatusChip from '../../components/StatusChip';
import { droneService } from '../../services/droneService';
import { droneStatusColor } from '../../utils/statusColors';
import { toastStore } from '../../store/toastStore';
import type { DroneResponse, DroneStatus } from '../../types/drone';

const statusOptions: DroneStatus[] = [
  'AVAILABLE',
  'BUSY',
  'CHARGING',
  'MAINTENANCE',
  'OFFLINE',
];

function batteryColor(pct: number) {
  if (pct > 60) return '#34D399';
  if (pct > 25) return '#FFB454';
  return '#F87171';
}

export default function FleetCommand() {
  const [drones, setDrones] = useState<DroneResponse[]>([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState<number | null>(null);

  const load = () => {
    setLoading(true);
    droneService
      .getAll()
      .then(setDrones)
      .catch(() => setDrones([]))
      .finally(() => setLoading(false));
  };

  useEffect(load, []);

  const handleStatusChange = async (drone: DroneResponse, status: DroneStatus) => {
    setUpdatingId(drone.id);
    try {
      const updated = await droneService.updateStatus(drone.id, { status });
      setDrones((prev) => prev.map((d) => (d.id === drone.id ? updated : d)));
      toastStore.show(`Drone #${drone.id} set to ${status}.`, 'success');
    } catch {
      toastStore.show('Could not update drone status.', 'error');
    } finally {
      setUpdatingId(null);
    }
  };

  const available = drones.filter((d) => d.status === 'AVAILABLE').length;
  const inFlight = drones.filter((d) => d.status === 'BUSY').length;
  const avgBattery = drones.length
    ? Math.round(drones.reduce((s, d) => s + d.batteryPercentage, 0) / drones.length)
    : 0;

  return (
    <Box>
      <PageHeader
        eyebrow="Drone Operator"
        title="Fleet command"
        description="Live battery, status, and payload across your drone fleet."
      />

      <Grid container spacing={2.5} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={4}>
          <StatCard label="Total drones" value={drones.length} icon={<FiCompass size={18} />} accent="#2F80FF" />
        </Grid>
        <Grid item xs={12} sm={4}>
          <StatCard label="Available" value={available} icon={<FiBox size={18} />} accent="#34D399" />
        </Grid>
        <Grid item xs={12} sm={4}>
          <StatCard label="Avg battery" value={avgBattery} suffix="%" icon={<FiBattery size={18} />} accent="#FFB454" />
        </Grid>
      </Grid>

      {loading ? (
        <SkeletonLoader rows={4} />
      ) : drones.length === 0 ? (
        <EmptyState title="No drones registered" description="Ask an admin to onboard drones into the fleet." />
      ) : (
        <Grid container spacing={2.5}>
          {drones.map((d) => (
            <Grid item xs={12} sm={6} md={4} key={d.id}>
              <GlassCard sx={{ p: 2.5 }}>
                <Stack direction="row" justifyContent="space-between" alignItems="flex-start" sx={{ mb: 1.5 }}>
                  <Box>
                    <Typography sx={{ fontWeight: 600 }}>{d.model}</Typography>
                    <Typography variant="caption" sx={{ fontFamily: 'JetBrains Mono, monospace', color: 'text.secondary' }}>
                      {d.droneCode}
                    </Typography>
                  </Box>
                  <StatusChip label={d.status} color={droneStatusColor[d.status]} />
                </Stack>

                <Stack direction="row" justifyContent="space-between" sx={{ mb: 0.5 }}>
                  <Typography variant="caption" color="text.secondary">
                    Battery
                  </Typography>
                  <Typography variant="caption" sx={{ fontFamily: 'JetBrains Mono, monospace' }}>
                    {d.batteryPercentage}%
                  </Typography>
                </Stack>
                <LinearProgress
                  variant="determinate"
                  value={d.batteryPercentage}
                  sx={{
                    height: 6,
                    borderRadius: 3,
                    mb: 2,
                    bgcolor: 'action.hover',
                    '& .MuiLinearProgress-bar': { bgcolor: batteryColor(d.batteryPercentage) },
                  }}
                />

                <Stack direction="row" spacing={2} sx={{ mb: 2 }}>
                  <Stack direction="row" spacing={0.5} alignItems="center">
                    <FiBox size={13} />
                    <Typography variant="caption">{d.maxPayload} kg max</Typography>
                  </Stack>
                  <Stack direction="row" spacing={0.5} alignItems="center">
                    <FiMapPin size={13} />
                    <Typography variant="caption">Hub #{d.warehouseId}</Typography>
                  </Stack>
                </Stack>

                <Select
                  size="small"
                  fullWidth
                  value={d.status}
                  disabled={updatingId === d.id}
                  onChange={(e) => handleStatusChange(d, e.target.value as DroneStatus)}
                >
                  {statusOptions.map((s) => (
                    <MenuItem key={s} value={s}>
                      {s.replace('_', ' ')}
                    </MenuItem>
                  ))}
                </Select>
              </GlassCard>
            </Grid>
          ))}
        </Grid>
      )}
    </Box>
  );
}
