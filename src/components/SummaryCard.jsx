import { Box, Card, CardContent, Typography } from '@mui/material';
import { alpha } from '@mui/material/styles';
import { formatCurrency } from '../utils/finance.js';

function SummaryCard({ title, amount, tone = 'primary', icon, subtitle }) {
  return (
    <Card sx={{ height: '100%' }}>
      <CardContent sx={{ display: 'flex', alignItems: 'flex-start', gap: 2 }}>
        <Box sx={{ flexGrow: 1, minWidth: 0 }}>
          <Typography variant="body2" color="text.secondary" component="h2" gutterBottom>
            {title}
          </Typography>
          <Typography variant="h5" component="p" sx={{ color: `${tone}.main` }}>
            {formatCurrency(amount)}
          </Typography>
          {subtitle && (
            <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
              {subtitle}
            </Typography>
          )}
        </Box>

        {icon && (
          <Box
            sx={{
              width: 44,
              height: 44,
              flexShrink: 0,
              borderRadius: '12px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: `${tone}.main`,
              bgcolor: (theme) => alpha(theme.palette[tone].main, 0.12),
            }}
          >
            {icon}
          </Box>
        )}
      </CardContent>
    </Card>
  );
}

export default SummaryCard;