import { Box, Grid, Stack, Typography } from '@mui/material';
import { useEffect, useState } from 'react';
import { FiCompass, FiMap, FiSend, FiTruck } from 'react-icons/fi';
import PageHeader from '../../components/PageHeader';
import StatCard from '../../components/StatCard';
import GlassCard from '../../components/GlassCard';
import SkeletonLoader from '../../components/SkeletonLoader';
import StatusChip from '../../components/StatusChip';
import { warehouseService } from '../../services/warehouseService';
import { droneService } from '../../services/droneService';
import { deliveryService } from '../../services/deliveryService';
import { deliveryStatusColor, droneStatusColor } from '../../utils/statusColors';
import type { WarehouseResponse } from '../../types/warehouse';
import type { DroneResponse } from '../../types/drone';
import type { DeliveryResponse } from '../../types/delivery';

export default function AdminDashboard() {
  const [warehouses, setWarehouses] = useState<WarehouseResponse[]>([]);
  const [drones, setDrones] = useState<DroneResponse[]>([]);
  const [deliveries, setDeliveries] = useState<DeliveryResponse[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([warehouseService.getAll(), droneService.getAll(), deliveryService.getAll()])
      .then(([w, d, del]) => {
        setWarehouses(w);
        setDrones(d);
        setDeliveries(del);
      })
      .catch(() => {
        setWarehouses([]);
        setDrones([]);
        setDeliveries([]);
      })
      .finally(() => setLoading(false));
  }, []);

  const inFlight = drones.filter((d) => d.status === 'BUSY').length;

  return (
    <Box>
      <PageHeader
        eyebrow="Admin Control Center"
        title="Operations overview"
        description="System-wide status across warehouses, the drone fleet, and active deliveries."
      />

      <Grid container spacing={2.5} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard label="Warehouse hubs" value={warehouses.length} icon={<FiMap size={18} />} accent="#2F80FF" />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard label="Fleet size" value={drones.length} icon={<FiCompass size={18} />} accent="#22D3EE" />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard label="In flight now" value={inFlight} icon={<FiSend size={18} />} accent="#FFB454" />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard label="Total deliveries" value={deliveries.length} icon={<FiTruck size={18} />} accent="#34D399" />
        </Grid>
      </Grid>

      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <GlassCard>
            <Typography variant="h6" sx={{ mb: 2 }}>
              Fleet status
            </Typography>
            {loading ? (
              <SkeletonLoader rows={3} />
            ) : (
              <Stack spacing={1.5}>
                {drones.slice(0, 6).map((d) => (
                  <Stack key={d.id} direction="row" justifyContent="space-between" alignItems="center">
                    <Typography variant="body2" sx={{ fontFamily: 'JetBrains Mono, monospace' }}>
                      {d.droneCode} · {d.model}
                    </Typography>
                    <StatusChip label={d.status} color={droneStatusColor[d.status]} />
                  </Stack>
                ))}
              </Stack>
            )}
          </GlassCard>
        </Grid>

        <Grid item xs={12} md={6}>
          <GlassCard>
            <Typography variant="h6" sx={{ mb: 2 }}>
              Recent deliveries
            </Typography>
            {loading ? (
              <SkeletonLoader rows={3} />
            ) : (
              <Stack spacing={1.5}>
                {deliveries.slice(0, 6).map((d) => (
                  <Stack key={d.id} direction="row" justifyContent="space-between" alignItems="center">
                    <Typography variant="body2" sx={{ fontFamily: 'JetBrains Mono, monospace' }}>
                      {d.deliveryCode}
                    </Typography>
                    <StatusChip label={d.deliveryStatus} color={deliveryStatusColor[d.deliveryStatus]} />
                  </Stack>
                ))}
              </Stack>
            )}
          </GlassCard>
        </Grid>
      </Grid>
    </Box>
  );
}
