import { Card, CardContent, Typography } from '@mui/material';
import { formatCurrency } from '../utils/finance.js';

function SummaryCard({ title, amount, color = 'text.primary', subtitle }) {
  return (
    <Card sx={{ height: '100%' }}>
      <CardContent>
        <Typography variant="body2" color="text.secondary" component="h2" gutterBottom>
          {title}
        </Typography>
        <Typography variant="h5" component="p" sx={{ color, fontWeight: 500 }}>
          {formatCurrency(amount)}
        </Typography>
        {subtitle && (
          <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
            {subtitle}
          </Typography>
        )}
      </CardContent>
    </Card>
  );
}

export default SummaryCard;