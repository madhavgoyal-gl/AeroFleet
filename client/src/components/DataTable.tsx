import { Box } from '@mui/material';
import { DataGrid, type GridColDef, type GridValidRowModel } from '@mui/x-data-grid';
import EmptyState from './EmptyState';

interface DataTableProps<T extends GridValidRowModel> {
  rows: T[];
  columns: GridColDef<T>[];
  loading?: boolean;
  emptyTitle?: string;
  emptyDescription?: string;
  pageSize?: number;
}

// Thin wrapper around MUI DataGrid with pagination + sorting on by default,
// styled to match the glass-panel look, and a friendly empty state.
export default function DataTable<T extends GridValidRowModel>({
  rows,
  columns,
  loading,
  emptyTitle = 'Nothing here yet',
  emptyDescription,
  pageSize = 8,
}: DataTableProps<T>) {
  if (!loading && rows.length === 0) {
    return <EmptyState title={emptyTitle} description={emptyDescription} />;
  }

  return (
    <Box sx={{ width: '100%' }}>
      <DataGrid
        rows={rows}
        columns={columns}
        loading={loading}
        autoHeight
        disableRowSelectionOnClick
        initialState={{ pagination: { paginationModel: { pageSize } } }}
        pageSizeOptions={[5, 8, 15, 25]}
        sx={{
          border: 'none',
          fontFamily: 'Inter, sans-serif',
          '& .MuiDataGrid-columnHeaders': {
            borderBottom: '1px solid',
            borderColor: 'divider',
          },
          '& .MuiDataGrid-cell': {
            borderColor: 'divider',
          },
          '& .MuiDataGrid-footerContainer': {
            borderColor: 'divider',
          },
        }}
      />
    </Box>
  );
}
