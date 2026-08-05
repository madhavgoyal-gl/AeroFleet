import { Alert, Box, Button, Grid, MenuItem, TextField, Typography } from '@mui/material';
import { useEffect, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import type { GridColDef } from '@mui/x-data-grid';
import { FiPlus } from 'react-icons/fi';
import PageHeader from '../../components/PageHeader';
import GlassCard from '../../components/GlassCard';
import DataTable from '../../components/DataTable';
import StatusChip from '../../components/StatusChip';
import { droneService } from '../../services/droneService';
import { warehouseService } from '../../services/warehouseService';
import { useAuth } from '../../hooks/useAuth';
import { droneStatusColor } from '../../utils/statusColors';
import { toastStore } from '../../store/toastStore';
import type { CreateDroneRequest, DroneResponse } from '../../types/drone';
import type { WarehouseResponse } from '../../types/warehouse';

export default function DronesPage() {
  const { user } = useAuth();
  const [rows, setRows] = useState<DroneResponse[]>([]);
  const [warehouses, setWarehouses] = useState<WarehouseResponse[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const { control, handleSubmit, reset } = useForm<CreateDroneRequest>({
    defaultValues: { 
      droneCode: `DRN-${Date.now().toString().slice(-6)}`,
      serialNumber: '',
      model: '', 
      manufacturer: '',
      maxPayload: 5, 
      currentLatitude: 28.6139,
      currentLongitude: 77.209,
      warehouseId: 0,
      operatorId: user?.authUserId ?? 0,
      status: 'AVAILABLE'
    },
  });

  const load = () => {
    setLoading(true);
    Promise.all([droneService.getAll(), warehouseService.getAll()])
      .then(([d, w]) => {
        setRows(d);
        setWarehouses(w);
      })
      .catch(() => {
        setRows([]);
        setWarehouses([]);
      })
      .finally(() => setLoading(false));
  };

  useEffect(load, []);

  const onSubmit = async (values: CreateDroneRequest) => {
    setError(null);
    setSubmitting(true);
    try {
      await droneService.create({ ...values, operatorId: user?.authUserId ?? 0 });
      toastStore.show('Drone onboarded into the fleet.', 'success');
      reset();
      load();
    } catch (err) {
      setError(
        (err as { response?: { data?: { message?: string } } })?.response?.data?.message ||
          'Could not register drone.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const columns: GridColDef<DroneResponse>[] = [
    { field: 'id', headerName: 'ID', width: 70 },
    { field: 'droneCode', headerName: 'Code', flex: 1, minWidth: 100 },
    { field: 'model', headerName: 'Model', flex: 1, minWidth: 140 },
    { field: 'manufacturer', headerName: 'Manufacturer', flex: 1, minWidth: 120 },
    {
      field: 'status',
      headerName: 'Status',
      width: 140,
      renderCell: (p) => <StatusChip label={p.value} color={droneStatusColor[p.value as DroneResponse['status']]} />,
    },
    { field: 'batteryPercentage', headerName: 'Battery', width: 100, renderCell: (p) => `${p.value}%` },
    { field: 'maxPayload', headerName: 'Max payload', width: 120, renderCell: (p) => `${p.value} kg` },
    { field: 'warehouseId', headerName: 'Hub', width: 90, renderCell: (p) => `#${p.value}` },
  ];

  return (
    <Box>
      <PageHeader eyebrow="Admin Control Center" title="Drone provisioning" description="Onboard new drones into the operational fleet." />

      <Grid container spacing={3}>
        <Grid item xs={12} md={4}>
          <GlassCard>
            <Typography variant="h6" sx={{ mb: 2.5, display: 'flex', alignItems: 'center', gap: 1 }}>
              <FiPlus size={18} /> New drone
            </Typography>
            {error && <Alert severity="error" sx={{ mb: 2, borderRadius: 2 }}>{error}</Alert>}
            <form onSubmit={handleSubmit(onSubmit)}>
              <Grid container spacing={2}>
                <Grid item xs={12}>
                  <Controller name="serialNumber" control={control} rules={{ required: true }} render={({ field }) => <TextField {...field} label="Serial number" fullWidth />} />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <Controller name="model" control={control} rules={{ required: true }} render={({ field }) => <TextField {...field} label="Model" fullWidth placeholder="AeroX-v2" />} />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <Controller name="manufacturer" control={control} rules={{ required: true }} render={({ field }) => <TextField {...field} label="Manufacturer" fullWidth />} />
                </Grid>
                <Grid item xs={12}>
                  <Controller name="maxPayload" control={control} rules={{ required: true, min: 0.1 }} render={({ field }) => <TextField {...field} type="number" label="Max payload (kg)" fullWidth onChange={(e) => field.onChange(Number(e.target.value))} />} />
                </Grid>
                <Grid item xs={12}>
                  <Controller
                    name="warehouseId"
                    control={control}
                    rules={{ required: true, validate: (v) => v > 0 || 'Choose a hub' }}
                    render={({ field, fieldState }) => (
                      <TextField
                        {...field}
                        select
                        label="Home warehouse"
                        fullWidth
                        error={Boolean(fieldState.error)}
                        helperText={fieldState.error?.message}
                        onChange={(e) => field.onChange(Number(e.target.value))}
                      >
                        {warehouses.map((w) => (
                          <MenuItem key={w.id} value={w.id}>
                            {w.warehouseName} — {w.city}, {w.state}
                          </MenuItem>
                        ))}
                      </TextField>
                    )}
                  />
                </Grid>
              </Grid>
              <Button type="submit" variant="contained" fullWidth disabled={submitting} sx={{ mt: 3 }}>
                {submitting ? 'Provisioning…' : 'Add to fleet'}
              </Button>
            </form>
          </GlassCard>
        </Grid>

        <Grid item xs={12} md={8}>
          <GlassCard>
            <Typography variant="h6" sx={{ mb: 2 }}>
              Fleet roster
            </Typography>
            <DataTable rows={rows} columns={columns} loading={loading} emptyTitle="No drones yet" />
          </GlassCard>
        </Grid>
      </Grid>
    </Box>
  );
}
