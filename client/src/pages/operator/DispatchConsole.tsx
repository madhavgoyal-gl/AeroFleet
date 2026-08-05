import { Box, Button, Grid, MenuItem, Select, Stack, Typography } from '@mui/material';
import { useEffect, useState } from 'react';
import PageHeader from '../../components/PageHeader';
import GlassCard from '../../components/GlassCard';
import SkeletonLoader from '../../components/SkeletonLoader';
import EmptyState from '../../components/EmptyState';
import StatusChip from '../../components/StatusChip';
import { deliveryService } from '../../services/deliveryService';
import { droneService } from '../../services/droneService';
import { deliveryStatusColor } from '../../utils/statusColors';
import { toastStore } from '../../store/toastStore';
import type { DeliveryResponse, DeliveryStatus } from '../../types/delivery';
import type { DroneResponse } from '../../types/drone';

const ACTIVE_DELIVERY_STATUSES: DeliveryStatus[] = ['PICKED_UP', 'IN_TRANSIT', 'DELIVERED', 'FAILED'];

export default function DispatchConsole() {
  const [deliveries, setDeliveries] = useState<DeliveryResponse[]>([]);
  const [drones, setDrones] = useState<DroneResponse[]>([]);
  const [loading, setLoading] = useState(true);
  const [selection, setSelection] = useState<Record<number, number>>({});
  const [assigningId, setAssigningId] = useState<number | null>(null);

  const load = () => {
    setLoading(true);
    Promise.all([deliveryService.getAll(), droneService.getAll()])
      .then(([d, dr]) => {
        setDeliveries(d);
        setDrones(dr);
      })
      .catch(() => {
        setDeliveries([]);
        setDrones([]);
      })
      .finally(() => setLoading(false));
  };

  useEffect(load, []);

  const pending = deliveries.filter((d) => d.deliveryStatus === 'PENDING' && !d.droneId);
  const availableDrones = drones.filter((d) => d.status === 'AVAILABLE');

  const handleAssign = async (delivery: DeliveryResponse) => {
    const droneId = selection[delivery.id];
    if (!droneId) {
      toastStore.show('Select a drone to assign first.', 'warning');
      return;
    }
    setAssigningId(delivery.id);
    try {
      await deliveryService.assignDrone(delivery.id, { droneId });
      toastStore.show(`Drone #${droneId} assigned to ${delivery.deliveryCode}.`, 'success');
      load();
    } catch {
      toastStore.show('Could not assign drone to this delivery.', 'error');
    } finally {
      setAssigningId(null);
    }
  };

  const handleUpdateStatus = async (deliveryId: number, status: DeliveryStatus) => {
    setAssigningId(deliveryId);
    try {
      await deliveryService.updateStatus(deliveryId, { deliveryStatus: status });
      toastStore.show(`Delivery status updated to ${status}.`, 'success');
      load();
    } catch {
      toastStore.show('Could not update delivery status.', 'error');
    } finally {
      setAssigningId(null);
    }
  };

  const activeDeliveries = deliveries.filter((d) =>
    ['DRONE_ASSIGNED', 'PICKED_UP', 'IN_TRANSIT'].includes(d.deliveryStatus)
  );

  return (
    <Box>
      <PageHeader
        eyebrow="Drone Operator"
        title="Dispatch console"
        description="Match pending deliveries with available drones."
      />

      <GlassCard>
        {loading ? (
          <SkeletonLoader rows={4} />
        ) : pending.length === 0 ? (
          <EmptyState title="No pending deliveries" description="All caught up -- new bookings will appear here for dispatch." />
        ) : (
          <Stack spacing={2} divider={<Box sx={{ borderBottom: '1px solid', borderColor: 'divider' }} />}>
            {pending.map((delivery) => (
              <Grid container spacing={2} alignItems="center" key={delivery.id}>
                <Grid item xs={12} sm={4}>
                  <Typography sx={{ fontFamily: 'JetBrains Mono, monospace', fontWeight: 600 }}>
                    {delivery.deliveryCode}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" noWrap>
                    {delivery.deliveryAddress}
                  </Typography>
                </Grid>
                <Grid item xs={6} sm={2}>
                  <StatusChip label={delivery.deliveryStatus} color={deliveryStatusColor[delivery.deliveryStatus]} />
                </Grid>
                <Grid item xs={12} sm={4}>
                  <Select
                    size="small"
                    fullWidth
                    displayEmpty
                    value={selection[delivery.id] ?? ''}
                    onChange={(e) =>
                      setSelection((prev) => ({ ...prev, [delivery.id]: Number(e.target.value) }))
                    }
                  >
                    <MenuItem value="" disabled>
                      Select available drone
                    </MenuItem>
                    {availableDrones.map((d) => (
                      <MenuItem key={d.id} value={d.id}>
                        {d.droneCode} · {d.model} · {d.batteryPercentage}%
                      </MenuItem>
                    ))}
                  </Select>
                </Grid>
                <Grid item xs={12} sm={2}>
                  <Button
                    fullWidth
                    variant="contained"
                    disabled={assigningId === delivery.id}
                    onClick={() => handleAssign(delivery)}
                  >
                    {assigningId === delivery.id ? 'Assigning…' : 'Assign'}
                  </Button>
                </Grid>
              </Grid>
            ))}
          </Stack>
        )}
      </GlassCard>

      <Box sx={{ mt: 4 }}>
        <Typography variant="h6" sx={{ mb: 2 }}>
          Active flights (Manual Override)
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          Use this section to manually advance delivery statuses to test backend logic.
        </Typography>
        <GlassCard>
          {loading ? (
            <SkeletonLoader rows={4} />
          ) : activeDeliveries.length === 0 ? (
            <EmptyState title="No active flights" description="Once a drone is assigned, it will appear here." />
          ) : (
            <Stack spacing={2} divider={<Box sx={{ borderBottom: '1px solid', borderColor: 'divider' }} />}>
              {activeDeliveries.map((delivery) => (
                <Grid container spacing={2} alignItems="center" key={delivery.id}>
                  <Grid item xs={12} sm={4}>
                    <Typography sx={{ fontFamily: 'JetBrains Mono, monospace', fontWeight: 600 }}>
                      {delivery.deliveryCode}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" noWrap>
                      {delivery.deliveryAddress}
                    </Typography>
                  </Grid>
                  <Grid item xs={6} sm={2}>
                    <StatusChip label={delivery.deliveryStatus} color={deliveryStatusColor[delivery.deliveryStatus]} />
                  </Grid>
                  <Grid item xs={12} sm={4}>
                    <Select
                      size="small"
                      fullWidth
                      displayEmpty
                      value=""
                      disabled={assigningId === delivery.id}
                      onChange={(e) => handleUpdateStatus(delivery.id, e.target.value as DeliveryStatus)}
                    >
                      <MenuItem value="" disabled>
                        Update status...
                      </MenuItem>
                      {ACTIVE_DELIVERY_STATUSES.map((s) => (
                        <MenuItem key={s} value={s}>
                          {s.replace('_', ' ')}
                        </MenuItem>
                      ))}
                    </Select>
                  </Grid>
                </Grid>
              ))}
            </Stack>
          )}
        </GlassCard>
      </Box>
    </Box>
  );
}
