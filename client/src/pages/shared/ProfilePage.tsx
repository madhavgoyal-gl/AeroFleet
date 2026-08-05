import { Alert, Avatar, Box, Button, Grid, Stack, TextField, Typography } from '@mui/material';
import { useEffect, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import PageHeader from '../../components/PageHeader';
import GlassCard from '../../components/GlassCard';
import SkeletonLoader from '../../components/SkeletonLoader';
import { userService } from '../../services/userService';
import { useAuth } from '../../hooks/useAuth';
import { toastStore } from '../../store/toastStore';
import { initials } from '../../utils/format';
import type { UpdateUserProfileRequest, UserProfileResponse } from '../../types/user';

export default function ProfilePage() {
  const { user } = useAuth();
  const [profile, setProfile] = useState<UserProfileResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const { control, handleSubmit, reset } = useForm<UpdateUserProfileRequest>({
    defaultValues: { firstName: '', lastName: '', email: '', phone: '', address: '', city: '', state: '', country: '', postalCode: '' },
  });

  useEffect(() => {
    if (!user) return;
    userService
      .getProfile(user.authUserId)
      .then((data) => {
        setProfile(data);
        reset({
          firstName: data.firstName,
          lastName: data.lastName,
          email: data.email,
          phone: data.phone,
          address: data.address,
          city: data.city,
          state: data.state,
          country: data.country,
          postalCode: data.postalCode,
        });
      })
      .catch(() => setError('Could not load your profile.'))
      .finally(() => setLoading(false));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user]);

  const onSubmit = async (values: UpdateUserProfileRequest) => {
    if (!user) return;
    setSaving(true);
    try {
      const updated = await userService.updateProfile(user.authUserId, values);
      setProfile(updated);
      toastStore.show('Profile updated.', 'success');
    } catch {
      toastStore.show('Could not update your profile.', 'error');
    } finally {
      setSaving(false);
    }
  };

  return (
    <Box>
      <PageHeader eyebrow="Account" title="My profile" description="View and update your contact details." />

      {loading ? (
        <SkeletonLoader rows={5} />
      ) : error ? (
        <Alert severity="error">{error}</Alert>
      ) : (
        <Grid container spacing={3}>
          <Grid item xs={12} md={4}>
            <GlassCard>
              <Stack alignItems="center" spacing={1.5} sx={{ py: 2 }}>
                <Avatar sx={{ width: 72, height: 72, bgcolor: 'primary.main', fontSize: '1.5rem' }}>
                  {initials(profile?.firstName, profile?.lastName)}
                </Avatar>
                <Typography variant="h6">
                  {profile?.firstName} {profile?.lastName}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {user?.email}
                </Typography>
                <Typography variant="caption" sx={{ fontFamily: 'JetBrains Mono, monospace', color: 'text.secondary', mt: 2 }}>
                  USER ID: {profile?.authUserId}
                </Typography>
              </Stack>
            </GlassCard>
          </Grid>

          <Grid item xs={12} md={8}>
            <GlassCard>
              <Typography variant="h6" sx={{ mb: 2.5 }}>
                Contact details
              </Typography>
              <form onSubmit={handleSubmit(onSubmit)}>
                <Grid container spacing={2.5}>
                  <Grid item xs={12} sm={6}>
                    <Controller
                      name="firstName"
                      control={control}
                      rules={{ required: true }}
                      render={({ field }) => <TextField {...field} label="First name" fullWidth />}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <Controller
                      name="lastName"
                      control={control}
                      rules={{ required: true }}
                      render={({ field }) => <TextField {...field} label="Last name" fullWidth />}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <Controller
                      name="email"
                      control={control}
                      rules={{ required: true }}
                      render={({ field }) => <TextField {...field} label="Email address" fullWidth disabled />}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <Controller
                      name="phone"
                      control={control}
                      rules={{ required: true }}
                      render={({ field }) => <TextField {...field} label="Phone number" fullWidth />}
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <Controller
                      name="address"
                      control={control}
                      rules={{ required: true }}
                      render={({ field }) => <TextField {...field} label="Street address" fullWidth multiline minRows={2} />}
                    />
                  </Grid>
                  <Grid item xs={6} sm={3}>
                    <Controller
                      name="city"
                      control={control}
                      rules={{ required: true }}
                      render={({ field }) => <TextField {...field} label="City" fullWidth />}
                    />
                  </Grid>
                  <Grid item xs={6} sm={3}>
                    <Controller
                      name="state"
                      control={control}
                      rules={{ required: true }}
                      render={({ field }) => <TextField {...field} label="State / Province" fullWidth />}
                    />
                  </Grid>
                  <Grid item xs={6} sm={3}>
                    <Controller
                      name="country"
                      control={control}
                      rules={{ required: true }}
                      render={({ field }) => <TextField {...field} label="Country" fullWidth />}
                    />
                  </Grid>
                  <Grid item xs={6} sm={3}>
                    <Controller
                      name="postalCode"
                      control={control}
                      rules={{ required: true }}
                      render={({ field }) => <TextField {...field} label="Postal code" fullWidth />}
                    />
                  </Grid>
                </Grid>
                <Button type="submit" variant="contained" disabled={saving} sx={{ mt: 3 }}>
                  {saving ? 'Saving…' : 'Save changes'}
                </Button>
              </form>
            </GlassCard>
          </Grid>
        </Grid>
      )}
    </Box>
  );
}
