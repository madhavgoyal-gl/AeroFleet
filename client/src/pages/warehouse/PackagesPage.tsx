import {
  Alert,
  Box,
  Button,
  Grid,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { FiCheck, FiInfo, FiX } from 'react-icons/fi';
import PageHeader from '../../components/PageHeader';
import GlassCard from '../../components/GlassCard';
import StatusChip from '../../components/StatusChip';
import { warehouseService } from '../../services/warehouseService';
import { packageStatusColor } from '../../utils/statusColors';
import { toastStore } from '../../store/toastStore';
import { useAuth } from '../../hooks/useAuth';
import type { PackageResponse } from '../../types/warehouse';

interface VerifyFormValues {
  packageId: number;
  notes: string;
}

interface RejectFormValues {
  packageId: number;
  reason: string;
}

export default function PackagesPage() {
  const { user } = useAuth();
  const [recent, setRecent] = useState<PackageResponse[]>([]);
  const [verifying, setVerifying] = useState(false);
  const [rejecting, setRejecting] = useState(false);
  const [mode, setMode] = useState<'verify' | 'reject'>('verify');

  const verifyForm = useForm<VerifyFormValues>({ defaultValues: { packageId: 0, notes: '' } });
  const rejectForm = useForm<RejectFormValues>({ defaultValues: { packageId: 0, reason: '' } });

  const onVerify = async (values: VerifyFormValues) => {
    if (!user) return;
    setVerifying(true);
    try {
      const pkg = await warehouseService.verifyPackage(values.packageId, { verificationRemark: values.notes, verifiedBy: user.authUserId });
      setRecent((prev) => [pkg, ...prev].slice(0, 8));
      toastStore.show(`Package #${values.packageId} verified.`, 'success');
      verifyForm.reset();
    } catch {
      toastStore.show('Could not verify that package. Check the ID and try again.', 'error');
    } finally {
      setVerifying(false);
    }
  };

  const onReject = async (values: RejectFormValues) => {
    if (!user) return;
    setRejecting(true);
    try {
      const pkg = await warehouseService.rejectPackage(values.packageId, { rejectionReason: values.reason, rejectedBy: user.authUserId });
      setRecent((prev) => [pkg, ...prev].slice(0, 8));
      toastStore.show(`Package #${values.packageId} rejected.`, 'info');
      rejectForm.reset();
    } catch {
      toastStore.show('Could not reject that package. Check the ID and try again.', 'error');
    } finally {
      setRejecting(false);
    }
  };

  return (
    <Box>
      <PageHeader
        eyebrow="Warehouse Manager"
        title="Package intake & verification"
        description="Verify or reject incoming packages by their intake ID."
      />

      <Alert severity="info" icon={<FiInfo size={18} />} sx={{ mb: 3, borderRadius: 2 }}>
        The current API doesn't expose a pending-packages list, so enter the Package ID from the
        intake slip below to verify or reject it.
      </Alert>

      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <GlassCard>
            <Stack direction="row" spacing={1} sx={{ mb: 2 }}>
              <Button
                size="small"
                variant={mode === 'verify' ? 'contained' : 'outlined'}
                color="success"
                onClick={() => setMode('verify')}
                startIcon={<FiCheck size={14} />}
              >
                Verify
              </Button>
              <Button
                size="small"
                variant={mode === 'reject' ? 'contained' : 'outlined'}
                color="error"
                onClick={() => setMode('reject')}
                startIcon={<FiX size={14} />}
              >
                Reject
              </Button>
            </Stack>

            {mode === 'verify' ? (
              <form onSubmit={verifyForm.handleSubmit(onVerify)}>
                <Stack spacing={2.5}>
                  <Controller
                    name="packageId"
                    control={verifyForm.control}
                    rules={{ required: true, min: 1 }}
                    render={({ field }) => (
                      <TextField
                        {...field}
                        type="number"
                        label="Package ID"
                        fullWidth
                        onChange={(e) => field.onChange(Number(e.target.value))}
                      />
                    )}
                  />
                  <Controller
                    name="notes"
                    control={verifyForm.control}
                    rules={{ required: 'Add a verification note' }}
                    render={({ field, fieldState }) => (
                      <TextField
                        {...field}
                        label="Verification notes"
                        multiline
                        minRows={2}
                        fullWidth
                        error={Boolean(fieldState.error)}
                        helperText={fieldState.error?.message}
                      />
                    )}
                  />
                  <Button type="submit" variant="contained" color="success" disabled={verifying}>
                    {verifying ? 'Verifying…' : 'Verify package'}
                  </Button>
                </Stack>
              </form>
            ) : (
              <form onSubmit={rejectForm.handleSubmit(onReject)}>
                <Stack spacing={2.5}>
                  <Controller
                    name="packageId"
                    control={rejectForm.control}
                    rules={{ required: true, min: 1 }}
                    render={({ field }) => (
                      <TextField
                        {...field}
                        type="number"
                        label="Package ID"
                        fullWidth
                        onChange={(e) => field.onChange(Number(e.target.value))}
                      />
                    )}
                  />
                  <Controller
                    name="reason"
                    control={rejectForm.control}
                    rules={{ required: 'Provide a rejection reason' }}
                    render={({ field, fieldState }) => (
                      <TextField
                        {...field}
                        label="Rejection reason"
                        multiline
                        minRows={2}
                        fullWidth
                        error={Boolean(fieldState.error)}
                        helperText={fieldState.error?.message}
                      />
                    )}
                  />
                  <Button type="submit" variant="contained" color="error" disabled={rejecting}>
                    {rejecting ? 'Rejecting…' : 'Reject package'}
                  </Button>
                </Stack>
              </form>
            )}
          </GlassCard>
        </Grid>

        <Grid item xs={12} md={6}>
          <GlassCard>
            <Typography variant="h6" sx={{ mb: 2 }}>
              Recent actions
            </Typography>
            {recent.length === 0 ? (
              <Typography variant="body2" color="text.secondary">
                Packages you verify or reject this session will appear here.
              </Typography>
            ) : (
              <Stack spacing={1.5}>
                {recent.map((pkg, i) => (
                  <Stack key={`${pkg.id}-${i}`} direction="row" justifyContent="space-between" alignItems="center">
                    <Typography sx={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.85rem' }}>
                      {pkg.packageCode}
                    </Typography>
                    <StatusChip label={pkg.status} color={packageStatusColor[pkg.status]} />
                  </Stack>
                ))}
              </Stack>
            )}
          </GlassCard>
        </Grid>
      </Grid>
    </Box>
  );
}
