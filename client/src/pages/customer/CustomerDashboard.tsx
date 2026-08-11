import { Box, Grid, Stack, Typography } from '@mui/material';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FiCheckCircle, FiClock, FiSend, FiXCircle } from 'react-icons/fi';
import PageHeader from '../../components/PageHeader';
import StatCard from '../../components/StatCard';
import GlassCard from '../../components/GlassCard';
import SkeletonLoader from '../../components/SkeletonLoader';
import EmptyState from '../../components/EmptyState';
import StatusChip from '../../components/StatusChip';
import { Button } from '@mui/material';
import { deliveryService } from '../../services/deliveryService';
import { deliveryStatusColor } from '../../utils/statusColors';
import type { DeliveryResponse, DeliveryStatus } from '../../types/delivery';

const TIMELINE_STEPS: DeliveryStatus[] = ['PENDING', 'DRONE_ASSIGNED', 'PICKED_UP', 'IN_TRANSIT', 'DELIVERED'];

function DeliveryTimeline({ status }: { status: DeliveryStatus }) {
  if (status === 'CANCELLED' || status === 'FAILED') {
    return <StatusChip label={status} color={deliveryStatusColor[status]} />;
  }
  const currentIndex = TIMELINE_STEPS.indexOf(status);
  return (
    <Stack direction="row" spacing={0.5} alignItems="center">
      {TIMELINE_STEPS.map((step, i) => (
        <Box key={step} sx={{ display: 'flex', alignItems: 'center' }}>
          <Box
            sx={{
              width: 9,
              height: 9,
              borderRadius: '50%',
              bgcolor: i <= currentIndex ? 'primary.main' : 'divider',
            }}
          />
          {i < TIMELINE_STEPS.length - 1 && (
            <Box sx={{ width: 18, height: 2, bgcolor: i < currentIndex ? 'primary.main' : 'divider' }} />
          )}
        </Box>
      ))}
    </Stack>
  );
}

import { authStore } from '../../store/authStore';

export default function CustomerDashboard() {
  const [deliveries, setDeliveries] = useState<DeliveryResponse[]>([]);
  const [loading, setLoading] = useState(true);

  const load = () => {
    const user = authStore.getSnapshot().user;
    if (!user) return;
    
    setLoading(true);
    deliveryService
      .getByCustomer(user.authUserId)
      .then(setDeliveries)
      .catch(() => setDeliveries([]))
      .finally(() => setLoading(false));
  };

  useEffect(load, []);

  const active = deliveries.filter((d) => !['DELIVERED', 'CANCELLED', 'FAILED'].includes(d.deliveryStatus));
  const delivered = deliveries.filter((d) => d.deliveryStatus === 'DELIVERED');
  const cancelled = deliveries.filter((d) => ['CANCELLED', 'FAILED'].includes(d.deliveryStatus));

  return (
    <Box>
      <PageHeader
        eyebrow="Customer Portal"
        title="Your deliveries"
        description="Track active shipments and book a new drone delivery."
        action={
          <Button component={Link} to="/customer/create-delivery" variant="contained" startIcon={<FiSend />}>
            Book delivery
          </Button>
        }
      />

      <Grid container spacing={2.5} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={4}>
          <StatCard label="Active" value={active.length} icon={<FiClock size={18} />} accent="#2F80FF" />
        </Grid>
        <Grid item xs={12} sm={4}>
          <StatCard label="Delivered" value={delivered.length} icon={<FiCheckCircle size={18} />} accent="#34D399" />
        </Grid>
        <Grid item xs={12} sm={4}>
          <StatCard label="Cancelled / Failed" value={cancelled.length} icon={<FiXCircle size={18} />} accent="#F87171" />
        </Grid>
      </Grid>

      <GlassCard>
        <Typography variant="h6" sx={{ mb: 2 }}>
          Active delivery progress
        </Typography>
        {loading ? (
          <SkeletonLoader rows={3} />
        ) : active.length === 0 ? (
          <EmptyState
            title="No active deliveries"
            description="Once you book a delivery, its live status will track here from pickup to drop-off."
          />
        ) : (
          <Stack spacing={2.5} divider={<Box sx={{ borderBottom: '1px solid', borderColor: 'divider' }} />}>
            {active.map((d) => (
              <Stack
                key={d.id}
                direction={{ xs: 'column', sm: 'row' }}
                justifyContent="space-between"
                alignItems={{ xs: 'flex-start', sm: 'center' }}
                spacing={1.5}
              >
                <Box>
                  <Typography sx={{ fontFamily: 'JetBrains Mono, monospace', fontWeight: 600 }}>
                    {d.deliveryCode}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {d.deliveryAddress}
                  </Typography>
                </Box>
                <DeliveryTimeline status={d.deliveryStatus} />
                <StatusChip label={d.deliveryStatus} color={deliveryStatusColor[d.deliveryStatus]} />
              </Stack>
            ))}
          </Stack>
        )}
      </GlassCard>

      {!loading && deliveries.length === 0 && (
        <Box sx={{ mt: 3 }}>
          <EmptyState
            title="Welcome to AeroFleet"
            description="You haven't booked a delivery yet. Get started by registering a package and booking your first flight."
          />
        </Box>
      )}
    </Box>
  );
}
