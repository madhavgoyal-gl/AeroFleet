import { Skeleton, Stack } from '@mui/material';

export default function SkeletonLoader({ rows = 4 }: { rows?: number }) {
  return (
    <Stack spacing={1.5}>
      {Array.from({ length: rows }).map((_, i) => (
        <Skeleton key={i} variant="rounded" height={56} sx={{ borderRadius: 2 }} />
      ))}
    </Stack>
  );
}
