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
import { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import AuthLayout from '../../layouts/AuthLayout';
import { authService } from '../../services/authService';
import { useAuth } from '../../hooks/useAuth';
import { authStore } from '../../store/authStore';
import { roleHome } from '../../routes/ProtectedRoute';
import { toastStore } from '../../store/toastStore';
import type { RegisterRequest } from '../../types/auth';
import type { Role } from '../../types/common';

const steps = ['Personal info', 'Address', 'Account'];

const roleOptions: { value: string; label: string; helper: string }[] = [
  { value: 'CUSTOMER', label: 'Customer', helper: 'Book and track drone deliveries' },
  { value: 'WAREHOUSE_MANAGER', label: 'Warehouse Manager', helper: 'Manage a hub and intake packages' },
  { value: 'DRONE_OPERATOR', label: 'Drone Operator', helper: 'Dispatch drones and run maintenance' },
];

type FormValues = RegisterRequest;

export default function RegisterPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [activeStep, setActiveStep] = useState(0);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const {
    control,
    handleSubmit,
    trigger,
    formState: { errors },
  } = useForm<FormValues>({
    defaultValues: {
      firstName: '',
      lastName: '',
      email: '',
      password: '',
      phone: '',
      address: '',
      city: '',
      state: '',
      country: '',
      postalCode: '',
      role: 'CUSTOMER',
    },
  });

  const stepFields: Record<number, (keyof FormValues)[]> = {
    0: ['firstName', 'lastName', 'phone'],
    1: ['address', 'city', 'state', 'country', 'postalCode'],
    2: ['email', 'password', 'role'],
  };

  const handleNext = async () => {
    const valid = await trigger(stepFields[activeStep]);
    if (valid) setActiveStep((s) => s + 1);
  };

  const handleBack = () => setActiveStep((s) => s - 1);

  const onSubmit = async (values: FormValues) => {
    setSubmitError(null);
    setLoading(true);
    try {
      const res = await authService.register(values);
      authStore.setToken(res.token);
      
      const profile = await authService.getProfile();
      login(res.token, profile.id, res.email, res.role);
      toastStore.show('Account created. Welcome to AeroFleet!', 'success');
      
      const primaryRole = res.role?.replace('ROLE_', '') as Role;
      navigate(roleHome(primaryRole));
    } catch (err) {
      const message =
        (err as { response?: { data?: { message?: string } } })?.response?.data?.message ||
        'Registration failed. Please check your details and try again.';
      
      if (message.toLowerCase().includes('phone number already exists')) {
        toastStore.show(message, 'error');
      } else {
        setSubmitError(message);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout>
      <Box component={motion.div} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
        <Typography variant="overline" color="primary.main">
          Create account
        </Typography>
        <Typography variant="h4" sx={{ mb: 3 }}>
          Join AeroFleet
        </Typography>

        <Stepper activeStep={activeStep} sx={{ mb: 3.5 }}>
          {steps.map((label) => (
            <Step key={label}>
              <StepLabel>{label}</StepLabel>
            </Step>
          ))}
        </Stepper>

        {submitError && (
          <Alert severity="error" sx={{ mb: 2.5, borderRadius: 2 }}>
            {submitError}
          </Alert>
        )}

        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          {activeStep === 0 && (
            <Grid container spacing={2}>
              <Grid item xs={6}>
                <Controller
                  name="firstName"
                  control={control}
                  rules={{ required: 'Required' }}
                  render={({ field }) => (
                    <TextField {...field} label="First name" fullWidth error={Boolean(errors.firstName)} helperText={errors.firstName?.message} />
                  )}
                />
              </Grid>
              <Grid item xs={6}>
                <Controller
                  name="lastName"
                  control={control}
                  rules={{ required: 'Required' }}
                  render={({ field }) => (
                    <TextField {...field} label="Last name" fullWidth error={Boolean(errors.lastName)} helperText={errors.lastName?.message} />
                  )}
                />
              </Grid>
              <Grid item xs={12}>
                <Controller
                  name="phone"
                  control={control}
                  rules={{ required: 'Required' }}
                  render={({ field }) => (
                    <TextField {...field} label="Phone number" fullWidth error={Boolean(errors.phone)} helperText={errors.phone?.message} />
                  )}
                />
              </Grid>
            </Grid>
          )}

          {activeStep === 1 && (
            <Grid container spacing={2}>
              <Grid item xs={12}>
                <Controller
                  name="address"
                  control={control}
                  rules={{ required: 'Required' }}
                  render={({ field }) => (
                    <TextField {...field} label="Street address" fullWidth error={Boolean(errors.address)} helperText={errors.address?.message} />
                  )}
                />
              </Grid>
              <Grid item xs={6}>
                <Controller
                  name="city"
                  control={control}
                  rules={{ required: 'Required' }}
                  render={({ field }) => (
                    <TextField {...field} label="City" fullWidth error={Boolean(errors.city)} helperText={errors.city?.message} />
                  )}
                />
              </Grid>
              <Grid item xs={6}>
                <Controller
                  name="state"
                  control={control}
                  rules={{ required: 'Required' }}
                  render={({ field }) => (
                    <TextField {...field} label="State / Province" fullWidth error={Boolean(errors.state)} helperText={errors.state?.message} />
                  )}
                />
              </Grid>
              <Grid item xs={6}>
                <Controller
                  name="country"
                  control={control}
                  rules={{ required: 'Required' }}
                  render={({ field }) => (
                    <TextField {...field} label="Country" fullWidth error={Boolean(errors.country)} helperText={errors.country?.message} />
                  )}
                />
              </Grid>
              <Grid item xs={6}>
                <Controller
                  name="postalCode"
                  control={control}
                  rules={{ required: 'Required' }}
                  render={({ field }) => (
                    <TextField {...field} label="Postal code" fullWidth error={Boolean(errors.postalCode)} helperText={errors.postalCode?.message} />
                  )}
                />
              </Grid>
            </Grid>
          )}

          {activeStep === 2 && (
            <Grid container spacing={2}>
              <Grid item xs={12}>
                <Controller
                  name="email"
                  control={control}
                  rules={{ required: 'Required', pattern: { value: /^\S+@\S+\.\S+$/, message: 'Enter a valid email' } }}
                  render={({ field }) => (
                    <TextField {...field} label="Email" type="email" fullWidth error={Boolean(errors.email)} helperText={errors.email?.message} />
                  )}
                />
              </Grid>
              <Grid item xs={12}>
                <Controller
                  name="password"
                  control={control}
                  rules={{ required: 'Required', minLength: { value: 8, message: 'At least 8 characters' } }}
                  render={({ field }) => (
                    <TextField {...field} label="Password" type="password" fullWidth error={Boolean(errors.password)} helperText={errors.password?.message} />
                  )}
                />
              </Grid>
              <Grid item xs={12}>
                <Controller
                  name="role"
                  control={control}
                  rules={{ required: 'Select a role' }}
                  render={({ field }) => (
                    <TextField
                      {...field}
                      select
                      label="I am registering as"
                      fullWidth
                    >
                      {roleOptions.map((opt) => (
                        <MenuItem key={opt.value} value={opt.value}>
                          {opt.label} — {opt.helper}
                        </MenuItem>
                      ))}
                    </TextField>
                  )}
                />
              </Grid>
            </Grid>
          )}

          <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 3.5 }}>
            <Button onClick={handleBack} disabled={activeStep === 0} color="inherit">
              Back
            </Button>
            {activeStep < steps.length - 1 ? (
              <Button variant="contained" onClick={handleNext}>
                Continue
              </Button>
            ) : (
              <Button type="submit" variant="contained" disabled={loading}>
                {loading ? 'Creating account…' : 'Create account'}
              </Button>
            )}
          </Box>
        </form>

        <Typography variant="body2" color="text.secondary" sx={{ mt: 3, textAlign: 'center' }}>
          Already have an account?{' '}
          <Link to="/login" style={{ color: 'inherit', fontWeight: 600 }}>
            Sign in
          </Link>
        </Typography>
      </Box>
    </AuthLayout>
  );
}
