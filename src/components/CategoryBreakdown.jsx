import { Box, LinearProgress, Stack, Typography } from '@mui/material';
import { formatCurrency } from '../utils/finance.js';

function CategoryBreakdown({ categoryTotals, total }) {
  if (categoryTotals.length === 0) {
    return <Typography color="text.secondary">No expenses in this month.</Typography>;
  }

  return (
    <Stack component="ul" spacing={2} sx={{ listStyle: 'none', p: 0, m: 0 }}>
      {categoryTotals.map((item) => {
        const percent = total > 0 ? Math.round((item.total / total) * 100) : 0;
        const labelId = `category-label-${item.categoryId}`;

        return (
          <Box component="li" key={item.categoryId}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: 2, mb: 0.5 }}>
              <Typography id={labelId}>{item.name}</Typography>
              <Typography sx={{ fontWeight: 500, whiteSpace: 'nowrap' }}>
                {formatCurrency(item.total)} ({percent}%)
              </Typography>
            </Box>
            <LinearProgress
              variant="determinate"
              value={percent}
              aria-labelledby={labelId}
              sx={{ height: 8, borderRadius: 4 }}
            />
          </Box>
        );
      })}
    </Stack>
  );
}

export default CategoryBreakdown;