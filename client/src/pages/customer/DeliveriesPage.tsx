import { Box, Button } from '@mui/material';
import { useEffect, useMemo, useState } from 'react';
import type { GridColDef } from '@mui/x-data-grid';
import { FiXCircle } from 'react-icons/fi';
import PageHeader from '../../components/PageHeader';
import GlassCard from '../../components/GlassCard';
import DataTable from '../../components/DataTable';
import StatusChip from '../../components/StatusChip';
import SearchBar from '../../components/SearchBar';
import ConfirmDialog from '../../components/ConfirmDialog';
import { deliveryService } from '../../services/deliveryService';
import { deliveryStatusColor } from '../../utils/statusColors';
import { formatDate } from '../../utils/format';
import { toastStore } from '../../store/toastStore';
import type { DeliveryResponse } from '../../types/delivery';

import { authStore } from '../../store/authStore';

export default function DeliveriesPage() {
  const [rows, setRows] = useState<DeliveryResponse[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [cancelTarget, setCancelTarget] = useState<DeliveryResponse | null>(null);
  const [cancelling, setCancelling] = useState(false);

  const load = () => {
    const user = authStore.getSnapshot().user;
    if (!user) return;
    
    setLoading(true);
    deliveryService
      .getByCustomer(user.authUserId)
      .then(setRows)
      .catch(() => setRows([]))
      .finally(() => setLoading(false));
  };

  useEffect(load, []);

  const filtered = useMemo(
    () =>
      rows.filter((d) =>
        `${d.deliveryCode} ${d.deliveryAddress} ${d.deliveryStatus}`.toLowerCase().includes(search.toLowerCase())
      ),
    [rows, search]
  );

  const handleCancel = async () => {
    if (!cancelTarget) return;
    setCancelling(true);
    try {
      await deliveryService.updateStatus(cancelTarget.id, { deliveryStatus: 'CANCELLED' });
      toastStore.show('Delivery cancelled.', 'info');
      load();
    } catch {
      toastStore.show('Could not cancel this delivery.', 'error');
    } finally {
      setCancelling(false);
      setCancelTarget(null);
    }
  };

  const columns: GridColDef<DeliveryResponse>[] = [
    {
      field: 'deliveryCode',
      headerName: 'Delivery Code',
      width: 140,
      renderCell: (p) => (
        <span style={{ fontFamily: 'JetBrains Mono, monospace' }}>{p.value}</span>
      ),
    },
    { field: 'deliveryAddress', headerName: 'Address', flex: 1, minWidth: 200 },
    {
      field: 'deliveryStatus',
      headerName: 'Status',
      width: 150,
      renderCell: (p) => <StatusChip label={p.value} color={deliveryStatusColor[p.value as DeliveryResponse['deliveryStatus']]} />,
    },
    {
      field: 'createdAt',
      headerName: 'Booked',
      width: 190,
      renderCell: (p) => formatDate(p.value as string),
    },
    {
      field: 'actions',
      headerName: '',
      width: 130,
      sortable: false,
      renderCell: (p) =>
        ['PENDING', 'DRONE_ASSIGNED'].includes(p.row.deliveryStatus) ? (
          <Button
            size="small"
            color="error"
            startIcon={<FiXCircle size={14} />}
            onClick={() => setCancelTarget(p.row)}
          >
            Cancel
          </Button>
        ) : null,
    },
  ];

  return (
    <Box>
      <PageHeader eyebrow="Customer Portal" title="My deliveries" description="Full history of your booked deliveries." />

      <GlassCard>
        <Box sx={{ display: 'flex', justifyContent: 'flex-end', mb: 2 }}>
          <SearchBar value={search} onChange={setSearch} placeholder="Search deliveries…" />
        </Box>
        <DataTable
          rows={filtered}
          columns={columns}
          loading={loading}
          emptyTitle="No deliveries yet"
          emptyDescription="Book your first drone delivery to see it tracked here."
        />
      </GlassCard>

      <ConfirmDialog
        open={Boolean(cancelTarget)}
        title="Cancel this delivery?"
        description={`Delivery ${cancelTarget?.deliveryCode} will be marked as cancelled. This cannot be undone.`}
        confirmLabel="Cancel delivery"
        destructive
        loading={cancelling}
        onConfirm={handleCancel}
        onCancel={() => setCancelTarget(null)}
      />
    </Box>
  );
}
