import { Alert, Box, Button, Grid, Stack, TextField, Typography } from '@mui/material';
import { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { FiInfo } from 'react-icons/fi';
import PageHeader from '../../components/PageHeader';
import GlassCard from '../../components/GlassCard';
import { userService } from '../../services/userService';
import type { UserProfileResponse } from '../../types/user';

interface LookupForm {
  authUserId: number;
}

export default function UsersPage() {
  const [profile, setProfile] = useState<UserProfileResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const { control, handleSubmit } = useForm<LookupForm>({ defaultValues: { authUserId: 0 } });

  const onSubmit = async ({ authUserId }: LookupForm) => {
    setError(null);
    setProfile(null);
    setLoading(true);
    try {
      const data = await userService.getProfile(authUserId);
      setProfile(data);
    } catch {
      setError(`No profile found for auth user #${authUserId}.`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box>
      <PageHeader eyebrow="Admin Control Center" title="User management" description="Look up any user's profile and system role." />

      <Alert severity="info" icon={<FiInfo size={18} />} sx={{ mb: 3, borderRadius: 2 }}>
        The current API exposes user lookup by ID rather than a full directory listing. Enter an
        auth user ID to view their profile.
      </Alert>

      <Grid container spacing={3}>
        <Grid item xs={12} md={5}>
          <GlassCard>
            <form onSubmit={handleSubmit(onSubmit)}>
              <Stack spacing={2.5}>
                <Controller
                  name="authUserId"
                  control={control}
                  rules={{ required: true, min: 1 }}
                  render={({ field }) => (
                    <TextField
                      {...field}
                      type="number"
                      label="Auth user ID"
                      fullWidth
                      onChange={(e) => field.onChange(Number(e.target.value))}
                    />
                  )}
                />
                <Button type="submit" variant="contained" disabled={loading}>
                  {loading ? 'Looking up…' : 'Look up user'}
                </Button>
              </Stack>
            </form>
          </GlassCard>
        </Grid>

        <Grid item xs={12} md={7}>
          <GlassCard>
            {error && <Alert severity="error" sx={{ borderRadius: 2 }}>{error}</Alert>}
            {profile && (
              <Stack spacing={1.2}>
                <Typography variant="h6">
                  {profile.firstName} {profile.lastName}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Auth User ID: {profile.authUserId}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Email: {profile.email}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Phone: {profile.phone}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Address: {profile.address}, {profile.city}, {profile.state} {profile.postalCode}, {profile.country}
                </Typography>
              </Stack>
            )}
            {!profile && !error && (
              <Typography variant="body2" color="text.secondary">
                Results will appear here.
              </Typography>
            )}
          </GlassCard>
        </Grid>
      </Grid>
    </Box>
  );
}
