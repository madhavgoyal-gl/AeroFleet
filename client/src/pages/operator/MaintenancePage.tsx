import { Alert, Box, Button, Grid, MenuItem, TextField, Typography } from '@mui/material';
import { useEffect, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import PageHeader from '../../components/PageHeader';
import GlassCard from '../../components/GlassCard';
import DataTable from '../../components/DataTable';
import { droneService } from '../../services/droneService';
import { toastStore } from '../../store/toastStore';
import { formatDate } from '../../utils/format';
import type { GridColDef } from '@mui/x-data-grid';
import type { CreateMaintenanceRequest, DroneResponse, MaintenanceResponse, MaintenanceType } from '../../types/drone';

const maintenanceTypes: MaintenanceType[] = ['ROUTINE', 'REPAIR', 'INSPECTION'];

export default function MaintenancePage() {
  const [drones, setDrones] = useState<DroneResponse[]>([]);
  const [logs, setLogs] = useState<MaintenanceResponse[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const { control, handleSubmit, reset } = useForm<CreateMaintenanceRequest>({
    defaultValues: { droneId: 0, maintenanceType: 'ROUTINE', description: '', maintenanceDate: '', nextMaintenanceDate: '', remarks: '' },
  });

  const load = () => {
    setLoading(true);
    Promise.all([droneService.getAll(), droneService.getAllMaintenance()])
      .then(([d, m]) => {
        setDrones(d);
        setLogs(m);
      })
      .catch(() => {
        setDrones([]);
        setLogs([]);
      })
      .finally(() => setLoading(false));
  };

  useEffect(load, []);

  const onSubmit = async (values: CreateMaintenanceRequest) => {
    setError(null);
    setSubmitting(true);
    try {
      await droneService.createMaintenance({
        ...values,
        maintenanceDate: new Date(values.maintenanceDate).toISOString(),
        nextMaintenanceDate: new Date(values.nextMaintenanceDate).toISOString(),
      });
      toastStore.show('Maintenance scheduled.', 'success');
      reset();
      load();
    } catch (err) {
      setError(
        (err as { response?: { data?: { message?: string } } })?.response?.data?.message ||
          'Could not schedule maintenance.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const columns: GridColDef<MaintenanceResponse>[] = [
    { field: 'droneId', headerName: 'Drone', width: 110, renderCell: (p) => {
      const drone = drones.find(d => d.id === p.value);
      return drone ? drone.droneCode : `#${p.value}`;
    } },
    { field: 'maintenanceType', headerName: 'Type', width: 130 },
    { field: 'description', headerName: 'Description', flex: 1, minWidth: 200 },
    { field: 'maintenanceDate', headerName: 'Scheduled', width: 190, renderCell: (p) => formatDate(p.value as string) },
  ];

  return (
    <Box>
      <PageHeader eyebrow="Drone Operator" title="Maintenance logs" description="Schedule maintenance and review drone health history." />

      <Grid container spacing={3}>
        <Grid item xs={12} md={5}>
          <GlassCard>
            <Typography variant="h6" sx={{ mb: 2.5 }}>
              Schedule maintenance
            </Typography>
            {error && (
              <Alert severity="error" sx={{ mb: 2, borderRadius: 2 }}>
                {error}
              </Alert>
            )}
            <form onSubmit={handleSubmit(onSubmit)}>
              <Grid container spacing={2.5}>
                <Grid item xs={12}>
                  <Controller
                    name="droneId"
                    control={control}
                    rules={{ required: true, validate: (v) => v > 0 || 'Choose a drone' }}
                    render={({ field, fieldState }) => (
                      <TextField
                        {...field}
                        select
                        label="Drone"
                        fullWidth
                        error={Boolean(fieldState.error)}
                        helperText={fieldState.error?.message}
                        onChange={(e) => field.onChange(Number(e.target.value))}
                      >
                        {drones.map((d) => (
                          <MenuItem key={d.id} value={d.id}>
                            {d.droneCode} · {d.model}
                          </MenuItem>
                        ))}
                      </TextField>
                    )}
                  />
                </Grid>
                <Grid item xs={12}>
                  <Controller
                    name="maintenanceType"
                    control={control}
                    render={({ field }) => (
                      <TextField {...field} select label="Maintenance type" fullWidth>
                        {maintenanceTypes.map((t) => (
                          <MenuItem key={t} value={t}>
                            {t}
                          </MenuItem>
                        ))}
                      </TextField>
                    )}
                  />
                </Grid>
                <Grid item xs={12}>
                  <Controller
                    name="description"
                    control={control}
                    rules={{ required: 'Required' }}
                    render={({ field, fieldState }) => (
                      <TextField {...field} label="Description" fullWidth multiline minRows={2} error={Boolean(fieldState.error)} helperText={fieldState.error?.message} />
                    )}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <Controller
                    name="maintenanceDate"
                    control={control}
                    rules={{ required: 'Required' }}
                    render={({ field, fieldState }) => (
                      <TextField
                        {...field}
                        type="datetime-local"
                        label="Maintenance date"
                        fullWidth
                        InputLabelProps={{ shrink: true }}
                        error={Boolean(fieldState.error)}
                        helperText={fieldState.error?.message}
                      />
                    )}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <Controller
                    name="nextMaintenanceDate"
                    control={control}
                    rules={{ required: 'Required' }}
                    render={({ field, fieldState }) => (
                      <TextField
                        {...field}
                        type="datetime-local"
                        label="Next maint. date"
                        fullWidth
                        InputLabelProps={{ shrink: true }}
                        error={Boolean(fieldState.error)}
                        helperText={fieldState.error?.message}
                      />
                    )}
                  />
                </Grid>
              </Grid>
              <Button type="submit" variant="contained" disabled={submitting} sx={{ mt: 3 }}>
                {submitting ? 'Scheduling…' : 'Schedule maintenance'}
              </Button>
            </form>
          </GlassCard>
        </Grid>

        <Grid item xs={12} md={7}>
          <GlassCard>
            <Typography variant="h6" sx={{ mb: 2 }}>
              Maintenance history
            </Typography>
            <DataTable
              rows={logs}
              columns={columns}
              loading={loading}
              emptyTitle="No maintenance logged"
              emptyDescription="Scheduled maintenance tasks will show up here."
              pageSize={6}
            />
          </GlassCard>
        </Grid>
      </Grid>
    </Box>
  );
}
