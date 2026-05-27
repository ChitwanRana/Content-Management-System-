import { Chip } from '@mui/material';
import { alpha } from '@mui/material/styles';

interface StatusIndicatorProps {
  status: 'draft' | 'published';
}

export function StatusIndicator({ status }: StatusIndicatorProps) {
  const isPublished = status === 'published';
  const targetColor = isPublished ? 'success' : 'warning';

  return (
    <Chip
      label={status.toUpperCase()}
      size="small"
      sx={{ 
        fontWeight: 'bold', 
        borderRadius: 1,
        backgroundColor: (theme) => alpha(theme.palette[targetColor].main, 0.16),
        color: (theme) => theme.palette[targetColor].dark,
      }}
    />
  );
}
