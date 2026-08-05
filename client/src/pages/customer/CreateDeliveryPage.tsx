import {
  Alert,
  Box,
  Button,
  Grid,
  MenuItem,
  Step,
  StepLabel,
  Stepper,
  TextField,
  Typography,
} from '@mui/material';
import { useEffect, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { FiCheckCircle } from 'react-icons/fi';
import PageHeader from '../../components/PageHeader';
import GlassCard from '../../components/GlassCard';
import { warehouseService } from '../../services/warehouseService';
import { deliveryService } from '../../services/deliveryService';
import { useAuth } from '../../hooks/useAuth';
import { toastStore } from '../../store/toastStore';
import type { CreatePackageRequest, PackageType } from '../../types/warehouse';
import type { WarehouseResponse } from '../../types/warehouse';
import type { CreateDeliveryRequest } from '../../types/delivery';

const packageTypes: PackageType[] = ['OTHER', 'ELECTRONICS', 'CLOTHING', 'MEDICINE', 'DOCUMENT', 'GROCERY', 'FOOD'];
const steps = ['Package details', 'Delivery details', 'Confirm'];

interface DeliveryFormValues {
  deliveryAddress: string;
  deliveryLatitude: number;
  deliveryLongitude: number;
  estimatedDistance: number;
  estimatedTime: number;
}

export default function CreateDeliveryPage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [activeStep, setActiveStep] = useState(0);
  const [warehouses, setWarehouses] = useState<WarehouseResponse[]>([]);
  const [createdPackageId, setCreatedPackageId] = useState<number | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    warehouseService.getAll().then(setWarehouses).catch(() => setWarehouses([]));
  }, []);

  const packageForm = useForm<CreatePackageRequest>({
    defaultValues: {
      packageCode: `PKG-${Date.now().toString().slice(-6)}`,
      warehouseId: 0,
      customerId: user?.authUserId ?? 0,
      receiverName: '',
      receiverPhone: '',
      pickupAddress: '',
      deliveryAddress: '',
      weight: 1,
      length: 10,
      width: 10,
      height: 10,
      packageType: 'OTHER',
    },
  });

  const deliveryForm = useForm<DeliveryFormValues>({
    defaultValues: { deliveryAddress: '', deliveryLatitude: 28.6139, deliveryLongitude: 77.209, estimatedDistance: 15, estimatedTime: 30 },
  });

  const onSubmitPackage = async (values: CreatePackageRequest) => {
    setError(null);
    setSubmitting(true);
    if (!user || !user.authUserId) {
      setError('Your session is missing the user ID. Please log out and log back in.');
      setSubmitting(false);
      return;
    }

    try {
      const pkg = await warehouseService.createPackage({
        ...values,
        customerId: user.authUserId,
      });
      setCreatedPackageId(pkg.id);
      deliveryForm.setValue('deliveryAddress', values.deliveryAddress);
      setActiveStep(1);
    } catch (err) {
      setError(
        (err as { response?: { data?: { message?: string } } })?.response?.data?.message ||
          'Could not register the package. Please check the details and try again.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const onSubmitDelivery = async (values: DeliveryFormValues) => {
    if (!createdPackageId || !user) return;
    setError(null);
    setSubmitting(true);
    try {
      const warehouseId = packageForm.getValues('warehouseId');
      const payload: CreateDeliveryRequest = {
        packageId: createdPackageId,
        customerId: user.authUserId,
        warehouseId: warehouseId,
        deliveryAddress: values.deliveryAddress,
        deliveryLatitude: Number(values.deliveryLatitude),
        deliveryLongitude: Number(values.deliveryLongitude),
        estimatedDistance: Number(values.estimatedDistance),
        estimatedTime: Number(values.estimatedTime),
      };
      await deliveryService.create(payload);
      setActiveStep(2);
      toastStore.show('Delivery booked. We will dispatch a drone shortly.', 'success');
    } catch (err) {
      setError(
        (err as { response?: { data?: { message?: string } } })?.response?.data?.message ||
          'Could not book the delivery. Please try again.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Box>
      <PageHeader
        eyebrow="Book delivery"
        title="Send a package by drone"
        description="Register the package for warehouse intake, then confirm the drop-off details."
      />

      <GlassCard sx={{ maxWidth: 720 }}>
        <Stepper activeStep={activeStep} sx={{ mb: 3.5 }}>
          {steps.map((label) => (
            <Step key={label}>
              <StepLabel>{label}</StepLabel>
            </Step>
          ))}
        </Stepper>

        {error && (
          <Alert severity="error" sx={{ mb: 2.5, borderRadius: 2 }}>
            {error}
          </Alert>
        )}

        {activeStep === 0 && (
          <form onSubmit={packageForm.handleSubmit(onSubmitPackage)}>
            <Grid container spacing={2.5}>
              <Grid item xs={12}>
                <Controller
                  name="warehouseId"
                  control={packageForm.control}
                  rules={{ required: true, validate: (v) => v > 0 || 'Choose a pickup warehouse' }}
                  render={({ field, fieldState }) => (
                    <TextField
                      {...field}
                      select
                      label="Pickup warehouse"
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
              <Grid item xs={12} sm={6}>
                <Controller
                  name="receiverName"
                  control={packageForm.control}
                  rules={{ required: 'Required' }}
                  render={({ field, fieldState }) => (
                    <TextField {...field} label="Receiver name" fullWidth error={Boolean(fieldState.error)} helperText={fieldState.error?.message} />
                  )}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <Controller
                  name="receiverPhone"
                  control={packageForm.control}
                  rules={{ required: 'Required' }}
                  render={({ field, fieldState }) => (
                    <TextField {...field} label="Receiver phone" fullWidth error={Boolean(fieldState.error)} helperText={fieldState.error?.message} />
                  )}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <Controller
                  name="pickupAddress"
                  control={packageForm.control}
                  rules={{ required: 'Required' }}
                  render={({ field, fieldState }) => (
                    <TextField {...field} label="Pickup Address" fullWidth error={Boolean(fieldState.error)} helperText={fieldState.error?.message} />
                  )}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <Controller
                  name="deliveryAddress"
                  control={packageForm.control}
                  rules={{ required: 'Required' }}
                  render={({ field, fieldState }) => (
                    <TextField {...field} label="Delivery address" fullWidth error={Boolean(fieldState.error)} helperText={fieldState.error?.message} />
                  )}
                />
              </Grid>
              
              <Grid item xs={6} sm={3}>
                <Controller
                  name="weight"
                  control={packageForm.control}
                  rules={{ required: true, min: { value: 0.1, message: '> 0' } }}
                  render={({ field, fieldState }) => (
                    <TextField {...field} type="number" label="Weight (kg)" fullWidth error={Boolean(fieldState.error)} onChange={(e) => field.onChange(Number(e.target.value))} />
                  )}
                />
              </Grid>
              <Grid item xs={6} sm={3}>
                <Controller
                  name="length"
                  control={packageForm.control}
                  rules={{ required: true, min: { value: 0.1, message: '> 0' } }}
                  render={({ field, fieldState }) => (
                    <TextField {...field} type="number" label="Length (cm)" fullWidth error={Boolean(fieldState.error)} onChange={(e) => field.onChange(Number(e.target.value))} />
                  )}
                />
              </Grid>
              <Grid item xs={6} sm={3}>
                <Controller
                  name="width"
                  control={packageForm.control}
                  rules={{ required: true, min: { value: 0.1, message: '> 0' } }}
                  render={({ field, fieldState }) => (
                    <TextField {...field} type="number" label="Width (cm)" fullWidth error={Boolean(fieldState.error)} onChange={(e) => field.onChange(Number(e.target.value))} />
                  )}
                />
              </Grid>
              <Grid item xs={6} sm={3}>
                <Controller
                  name="height"
                  control={packageForm.control}
                  rules={{ required: true, min: { value: 0.1, message: '> 0' } }}
                  render={({ field, fieldState }) => (
                    <TextField {...field} type="number" label="Height (cm)" fullWidth error={Boolean(fieldState.error)} onChange={(e) => field.onChange(Number(e.target.value))} />
                  )}
                />
              </Grid>

              <Grid item xs={12} sm={6}>
                <Controller
                  name="packageType"
                  control={packageForm.control}
                  render={({ field }) => (
                    <TextField {...field} select label="Package type" fullWidth>
                      {packageTypes.map((t) => (
                        <MenuItem key={t} value={t}>
                          {t}
                        </MenuItem>
                      ))}
                    </TextField>
                  )}
                />
              </Grid>
            </Grid>
            <Button type="submit" variant="contained" disabled={submitting} sx={{ mt: 3.5 }}>
              {submitting ? 'Registering package…' : 'Continue'}
            </Button>
          </form>
        )}

        {activeStep === 1 && (
          <form onSubmit={deliveryForm.handleSubmit(onSubmitDelivery)}>
            <Grid container spacing={2.5}>
              <Grid item xs={12}>
                <Controller
                  name="deliveryAddress"
                  control={deliveryForm.control}
                  rules={{ required: 'Required' }}
                  render={({ field, fieldState }) => (
                    <TextField {...field} label="Delivery address" fullWidth error={Boolean(fieldState.error)} helperText={fieldState.error?.message} />
                  )}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <Controller
                  name="deliveryLatitude"
                  control={deliveryForm.control}
                  rules={{ required: true }}
                  render={({ field }) => (
                    <TextField
                      {...field}
                      type="number"
                      label="Latitude"
                      fullWidth
                      onChange={(e) => field.onChange(Number(e.target.value))}
                    />
                  )}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <Controller
                  name="deliveryLongitude"
                  control={deliveryForm.control}
                  rules={{ required: true }}
                  render={({ field }) => (
                    <TextField
                      {...field}
                      type="number"
                      label="Longitude"
                      fullWidth
                      onChange={(e) => field.onChange(Number(e.target.value))}
                    />
                  )}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <Controller
                  name="estimatedDistance"
                  control={deliveryForm.control}
                  rules={{ required: true }}
                  render={({ field }) => (
                    <TextField
                      {...field}
                      type="number"
                      label="Est. Distance (km)"
                      fullWidth
                      onChange={(e) => field.onChange(Number(e.target.value))}
                    />
                  )}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <Controller
                  name="estimatedTime"
                  control={deliveryForm.control}
                  rules={{ required: true }}
                  render={({ field }) => (
                    <TextField
                      {...field}
                      type="number"
                      label="Est. Time (min)"
                      fullWidth
                      onChange={(e) => field.onChange(Number(e.target.value))}
                    />
                  )}
                />
              </Grid>
            </Grid>
            <Box sx={{ display: 'flex', gap: 2, mt: 3.5 }}>
              <Button onClick={() => setActiveStep(0)} color="inherit">
                Back
              </Button>
              <Button type="submit" variant="contained" disabled={submitting}>
                {submitting ? 'Booking…' : 'Book delivery'}
              </Button>
            </Box>
          </form>
        )}

        {activeStep === 2 && (
          <Box sx={{ textAlign: 'center', py: 4 }}>
            <FiCheckCircle size={40} color="#34D399" style={{ marginBottom: 12 }} />
            <Typography variant="h6">Delivery booked</Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
              A drone operator will assign a drone shortly. Track progress from your dashboard.
            </Typography>
            <Button variant="contained" onClick={() => navigate('/customer/deliveries')}>
              View my deliveries
            </Button>
          </Box>
        )}
      </GlassCard>
    </Box>
  );
}
