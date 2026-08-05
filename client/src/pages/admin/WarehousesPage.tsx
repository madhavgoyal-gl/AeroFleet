import { Alert, Box, Button, Grid, TextField, Typography } from '@mui/material';
import { useEffect, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import type { GridColDef } from '@mui/x-data-grid';
import { FiPlus } from 'react-icons/fi';
import PageHeader from '../../components/PageHeader';
import GlassCard from '../../components/GlassCard';
import DataTable from '../../components/DataTable';
import StatusChip from '../../components/StatusChip';
import { warehouseService } from '../../services/warehouseService';
import { toastStore } from '../../store/toastStore';
import { tokens } from '../../theme/theme';
import type { CreateWarehouseRequest, WarehouseResponse } from '../../types/warehouse';

export default function WarehousesPage() {
  const [rows, setRows] = useState<WarehouseResponse[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const { control, handleSubmit, reset } = useForm<CreateWarehouseRequest>({
    defaultValues: { 
      warehouseCode: `WH-${Date.now().toString().slice(-6)}`,
      warehouseName: '', 
      address: '', 
      city: '',
      state: '',
      country: '',
      postalCode: '',
      latitude: 28.6139, 
      longitude: 77.209, 
      managerId: 0,
      managerName: '',
      managerPhone: '',
      status: 'ACTIVE'
    },
  });

  const load = () => {
    setLoading(true);
    warehouseService.getAll().then(setRows).catch(() => setRows([])).finally(() => setLoading(false));
  };

  useEffect(load, []);

  const onSubmit = async (values: CreateWarehouseRequest) => {
    setError(null);
    setSubmitting(true);
    try {
      await warehouseService.create(values);
      toastStore.show('Warehouse created.', 'success');
      reset();
      load();
    } catch (err) {
      setError(
        (err as { response?: { data?: { message?: string } } })?.response?.data?.message ||
          'Could not create warehouse.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const columns: GridColDef<WarehouseResponse>[] = [
    { field: 'id', headerName: 'ID', width: 70 },
    { field: 'warehouseCode', headerName: 'Code', width: 100 },
    { field: 'warehouseName', headerName: 'Name', flex: 1, minWidth: 160 },
    { field: 'city', headerName: 'City', flex: 1, minWidth: 140 },
    { field: 'managerName', headerName: 'Manager', width: 150 },
    {
      field: 'status',
      headerName: 'Status',
      width: 130,
      renderCell: (p) => (
        <StatusChip label={p.value} color={p.value === 'ACTIVE' ? tokens.success : tokens.danger} />
      ),
    },
  ];

  return (
    <Box>
      <PageHeader eyebrow="Admin Control Center" title="Warehouse configuration" description="Create and review warehouse hubs across regions." />

      <Grid container spacing={3}>
        <Grid item xs={12} md={5}>
          <GlassCard>
            <Typography variant="h6" sx={{ mb: 2.5, display: 'flex', alignItems: 'center', gap: 1 }}>
              <FiPlus size={18} /> New warehouse
            </Typography>
            {error && <Alert severity="error" sx={{ mb: 2, borderRadius: 2 }}>{error}</Alert>}
            <form onSubmit={handleSubmit(onSubmit)}>
              <Grid container spacing={2}>
                <Grid item xs={12}>
                  <Controller name="warehouseName" control={control} rules={{ required: true }} render={({ field }) => <TextField {...field} label="Name" fullWidth />} />
                </Grid>
                <Grid item xs={12}>
                  <Controller name="address" control={control} rules={{ required: true }} render={({ field }) => <TextField {...field} label="Address" fullWidth />} />
                </Grid>
                <Grid item xs={6}>
                  <Controller name="city" control={control} rules={{ required: true }} render={({ field }) => <TextField {...field} label="City" fullWidth />} />
                </Grid>
                <Grid item xs={6}>
                  <Controller name="state" control={control} rules={{ required: true }} render={({ field }) => <TextField {...field} label="State / Province" fullWidth />} />
                </Grid>
                <Grid item xs={6}>
                  <Controller name="country" control={control} rules={{ required: true }} render={({ field }) => <TextField {...field} label="Country" fullWidth />} />
                </Grid>
                <Grid item xs={6}>
                  <Controller name="postalCode" control={control} rules={{ required: true }} render={({ field }) => <TextField {...field} label="Postal code" fullWidth />} />
                </Grid>
                <Grid item xs={6}>
                  <Controller name="latitude" control={control} render={({ field }) => <TextField {...field} type="number" label="Latitude" fullWidth onChange={(e) => field.onChange(Number(e.target.value))} />} />
                </Grid>
                <Grid item xs={6}>
                  <Controller name="longitude" control={control} render={({ field }) => <TextField {...field} type="number" label="Longitude" fullWidth onChange={(e) => field.onChange(Number(e.target.value))} />} />
                </Grid>
                <Grid item xs={12}>
                  <Typography variant="subtitle2" sx={{ mt: 1 }}>Manager Details</Typography>
                </Grid>
                <Grid item xs={12} sm={4}>
                  <Controller name="managerId" control={control} rules={{ required: true, min: 1 }} render={({ field }) => <TextField {...field} type="number" label="ID" fullWidth onChange={(e) => field.onChange(Number(e.target.value))} />} />
                </Grid>
                <Grid item xs={12} sm={8}>
                  <Controller name="managerName" control={control} rules={{ required: true }} render={({ field }) => <TextField {...field} label="Name" fullWidth />} />
                </Grid>
                <Grid item xs={12}>
                  <Controller name="managerPhone" control={control} rules={{ required: true }} render={({ field }) => <TextField {...field} label="Phone" fullWidth />} />
                </Grid>
              </Grid>
              <Button type="submit" variant="contained" fullWidth disabled={submitting} sx={{ mt: 3 }}>
                {submitting ? 'Creating…' : 'Create warehouse'}
              </Button>
            </form>
          </GlassCard>
        </Grid>

        <Grid item xs={12} md={7}>
          <GlassCard>
            <Typography variant="h6" sx={{ mb: 2 }}>
              All warehouses
            </Typography>
            <DataTable rows={rows} columns={columns} loading={loading} emptyTitle="No warehouses yet" />
          </GlassCard>
        </Grid>
      </Grid>
    </Box>
  );
}
