import { Box } from '@mui/material';
import { useEffect, useMemo, useState } from 'react';
import type { GridColDef } from '@mui/x-data-grid';
import PageHeader from '../../components/PageHeader';
import GlassCard from '../../components/GlassCard';
import DataTable from '../../components/DataTable';
import StatusChip from '../../components/StatusChip';
import SearchBar from '../../components/SearchBar';
import { deliveryService } from '../../services/deliveryService';
import { deliveryStatusColor } from '../../utils/statusColors';
import { formatDate } from '../../utils/format';
import type { DeliveryResponse } from '../../types/delivery';

export default function DeliveriesOverviewPage() {
  const [rows, setRows] = useState<DeliveryResponse[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    deliveryService.getAll().then(setRows).catch(() => setRows([])).finally(() => setLoading(false));
  }, []);

  const filtered = useMemo(
    () => rows.filter((d) => `${d.deliveryCode} ${d.deliveryAddress} ${d.deliveryStatus}`.toLowerCase().includes(search.toLowerCase())),
    [rows, search]
  );

  const columns: GridColDef<DeliveryResponse>[] = [
    { field: 'deliveryCode', headerName: 'Code', width: 120 },
    { field: 'customerId', headerName: 'Customer ID', width: 110, renderCell: (p) => `#${p.value}` },
    { field: 'deliveryAddress', headerName: 'Address', flex: 1, minWidth: 200 },
    { field: 'droneId', headerName: 'Drone ID', width: 100, renderCell: (p) => (p.value ? `#${p.value}` : '--') },
    {
      field: 'deliveryStatus',
      headerName: 'Status',
      width: 150,
      renderCell: (p) => <StatusChip label={p.value} color={deliveryStatusColor[p.value as DeliveryResponse['deliveryStatus']]} />,
    },
    { field: 'updatedAt', headerName: 'Updated', width: 190, renderCell: (p) => formatDate(p.value as string) },
  ];

  return (
    <Box>
      <PageHeader eyebrow="Admin Control Center" title="Delivery overview" description="Every delivery across the AeroFleet network." />
      <GlassCard>
        <Box sx={{ display: 'flex', justifyContent: 'flex-end', mb: 2 }}>
          <SearchBar value={search} onChange={setSearch} placeholder="Search deliveries…" />
        </Box>
        <DataTable rows={filtered} columns={columns} loading={loading} emptyTitle="No deliveries yet" />
      </GlassCard>
    </Box>
  );
}
