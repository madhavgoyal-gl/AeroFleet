import {
  Alert,
  Box,
  Button,
  Checkbox,
  FormControlLabel,
  IconButton,
  InputAdornment,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiEye, FiEyeOff } from 'react-icons/fi';
import AuthLayout from '../../layouts/AuthLayout';
import { authService } from '../../services/authService';
import { useAuth } from '../../hooks/useAuth';
import { authStore } from '../../store/authStore';
import { roleHome } from '../../routes/ProtectedRoute';
import { toastStore } from '../../store/toastStore';
import type { LoginRequest } from '../../types/auth';

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginRequest & { remember: boolean }>({
    defaultValues: { email: '', password: '', remember: true },
  });

  const onSubmit = async (values: LoginRequest & { remember: boolean }) => {
    setSubmitError(null);
    setLoading(true);
    try {
      const res = await authService.login({ email: values.email, password: values.password });
      authStore.setToken(res.token);
      
      const profile = await authService.getProfile();
      login(res.token, profile.id, res.email, res.role);
      toastStore.show(`Welcome back.`, 'success');
      
      const primaryRole = res.role?.replace('ROLE_', '') as 'ADMIN' | 'CUSTOMER' | 'WAREHOUSE_MANAGER' | 'DRONE_OPERATOR';
      navigate(roleHome(primaryRole));
    } catch (err) {
      const message =
        (err as { response?: { data?: { message?: string } } })?.response?.data?.message ||
        'Invalid email or password.';
      setSubmitError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout>
      <Box component={motion.div} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
        <Typography variant="overline" color="primary.main">
          Sign in
        </Typography>
        <Typography variant="h4" sx={{ mb: 0.5 }}>
          Welcome back
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 4 }}>
          Enter your credentials to reach your console.
        </Typography>

        {submitError && (
          <Alert severity="error" sx={{ mb: 2.5, borderRadius: 2 }}>
            {submitError}
          </Alert>
        )}

        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          <Stack spacing={2.5}>
            <Controller
              name="email"
              control={control}
              rules={{ required: 'Email is required', pattern: { value: /^\S+@\S+\.\S+$/, message: 'Enter a valid email' } }}
              render={({ field }) => (
                <TextField
                  {...field}
                  label="Email"
                  autoComplete="email"
                  error={Boolean(errors.email)}
                  helperText={errors.email?.message}
                  fullWidth
                />
              )}
            />

            <Controller
              name="password"
              control={control}
              rules={{ required: 'Password is required' }}
              render={({ field }) => (
                <TextField
                  {...field}
                  label="Password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  error={Boolean(errors.password)}
                  helperText={errors.password?.message}
                  fullWidth
                  InputProps={{
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton onClick={() => setShowPassword((s) => !s)} edge="end" size="small">
                          {showPassword ? <FiEyeOff size={16} /> : <FiEye size={16} />}
                        </IconButton>
                      </InputAdornment>
                    ),
                  }}
                />
              )}
            />

            <Stack direction="row" justifyContent="space-between" alignItems="center">
              <Controller
                name="remember"
                control={control}
                render={({ field }) => (
                  <FormControlLabel
                    control={<Checkbox {...field} checked={field.value} size="small" />}
                    label={<Typography variant="body2">Remember me</Typography>}
                  />
                )}
              />
            </Stack>

            <Button type="submit" variant="contained" size="large" disabled={loading} sx={{ py: 1.3 }}>
              {loading ? 'Signing in…' : 'Login'}
            </Button>

            <Button component={Link} to="/register" variant="outlined" size="large" sx={{ py: 1.3 }}>
              Create an account
            </Button>
          </Stack>
        </form>
      </Box>
    </AuthLayout>
  );
}
