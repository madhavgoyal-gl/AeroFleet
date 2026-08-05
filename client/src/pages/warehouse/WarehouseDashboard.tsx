import { Box, Grid, LinearProgress, Stack, Typography } from '@mui/material';
import { useEffect, useState } from 'react';
import { FiMapPin, FiPackage, FiTrendingUp } from 'react-icons/fi';
import PageHeader from '../../components/PageHeader';
import StatCard from '../../components/StatCard';
import GlassCard from '../../components/GlassCard';
import SkeletonLoader from '../../components/SkeletonLoader';
import EmptyState from '../../components/EmptyState';
import { warehouseService } from '../../services/warehouseService';
import { useAuth } from '../../hooks/useAuth';
import type { WarehouseResponse } from '../../types/warehouse';

export default function WarehouseDashboard() {
  const { user } = useAuth();
  const [warehouses, setWarehouses] = useState<WarehouseResponse[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    warehouseService
      .getAll()
      .then(setWarehouses)
      .catch(() => setWarehouses([]))
      .finally(() => setLoading(false));
  }, []);

  const myHubs = warehouses.filter((w) => w.managerId === user?.authUserId);
  const hubs = myHubs.length > 0 ? myHubs : warehouses;

  return (
    <Box>
      <PageHeader
        eyebrow="Warehouse Manager"
        title="Hub overview"
        description="Capacity and status across your assigned warehouse hubs."
      />

      <Grid container spacing={2.5} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={4}>
          <StatCard label="Hubs" value={hubs.length} icon={<FiMapPin size={18} />} accent="#2F80FF" />
        </Grid>
        <Grid item xs={12} sm={4}>
          <StatCard
            label="Total capacity units"
            value={hubs.length * 100}
            icon={<FiPackage size={18} />}
            accent="#FFB454"
          />
        </Grid>
        <Grid item xs={12} sm={4}>
          <StatCard
            label="Active hubs"
            value={hubs.filter((w) => w.status === 'ACTIVE').length}
            icon={<FiTrendingUp size={18} />}
            accent="#34D399"
          />
        </Grid>
      </Grid>

      <GlassCard>
        <Typography variant="h6" sx={{ mb: 2 }}>
          Warehouse hubs
        </Typography>
        {loading ? (
          <SkeletonLoader rows={3} />
        ) : hubs.length === 0 ? (
          <EmptyState title="No warehouses found" description="Ask an admin to assign you to a warehouse hub." />
        ) : (
          <Grid container spacing={2}>
            {hubs.map((w) => (
              <Grid item xs={12} sm={6} key={w.id}>
                <Box sx={{ p: 2, borderRadius: 2, border: '1px solid', borderColor: 'divider' }}>
                  <Stack direction="row" justifyContent="space-between" alignItems="center">
                    <Typography sx={{ fontWeight: 600 }}>{w.warehouseName}</Typography>
                    <Typography
                      variant="caption"
                      sx={{ fontFamily: 'JetBrains Mono, monospace', color: w.status === 'ACTIVE' ? '#34D399' : '#F87171' }}
                    >
                      {w.status}
                    </Typography>
                  </Stack>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 1.5 }}>
                    {w.address}, {w.city}
                  </Typography>
                  <LinearProgress variant="determinate" value={65} sx={{ height: 6, borderRadius: 3, mb: 0.5 }} />
                  <Typography variant="caption" sx={{ fontFamily: 'JetBrains Mono, monospace', color: 'text.secondary' }}>
                    CAPACITY {100} UNITS
                  </Typography>
                </Box>
              </Grid>
            ))}
          </Grid>
        )}
      </GlassCard>
    </Box>
  );
}
