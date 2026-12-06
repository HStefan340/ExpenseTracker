import { Link as RouterLink, useParams } from 'react-router';
import { Box, Button, Card, CardContent, Chip, Stack, Typography } from '@mui/material';
import { ArrowBack } from '@mui/icons-material';
import EmptyState from '../components/EmptyState.jsx';
import useTransactions from '../hooks/useTransactions.js';
import {
  formatMonth,
  formatSignedAmount,
  getCategoryName,
  getMonthKey,
} from '../utils/finance.js';

function TransactionDetailPage() {
  const { id } = useParams();
  const { transactions, categories } = useTransactions();
  const transaction = transactions.find((item) => item.id === id);

  const backButton = (
    <Button
      component={RouterLink}
      to="/transactions"
      startIcon={<ArrowBack />}
      sx={{ mb: 2 }}
    >
      Back to transactions
    </Button>
  );

  if (!transaction) {
    return (
      <>
        {backButton}
        <Typography variant="h4" component="h1" gutterBottom>
          Transaction not found
        </Typography>
        <EmptyState
          message="This transaction does not exist or has been deleted."
          action={
            <Button variant="contained" component={RouterLink} to="/transactions">
              View all transactions
            </Button>
          }
        />
      </>
    );
  }

  const isIncome = transaction.type === 'income';

  return (
    <>
      {backButton}
      <Card>
        <CardContent>
          <Stack
            direction={{ xs: 'column', sm: 'row' }}
            spacing={1}
            sx={{ justifyContent: 'space-between', alignItems: { sm: 'center' }, mb: 2 }}
          >
            <Typography variant="h4" component="h1">
              {transaction.description}
            </Typography>
            <Typography
              variant="h5"
              component="p"
              sx={{ color: isIncome ? 'success.main' : 'error.main', fontWeight: 500 }}
            >
              {formatSignedAmount(transaction)}
            </Typography>
          </Stack>

          <Chip
            size="small"
            variant="outlined"
            label={isIncome ? 'Income' : 'Expense'}
            color={isIncome ? 'success' : 'error'}
          />

          <Box
            component="dl"
            sx={{
              display: 'grid',
              gridTemplateColumns: 'max-content 1fr',
              columnGap: 3,
              rowGap: 1.5,
              mt: 3,
              mb: 0,
            }}
          >
            <Typography component="dt" color="text.secondary">
              Category
            </Typography>
            <Typography component="dd" sx={{ m: 0 }}>
              {getCategoryName(categories, transaction.category)}
            </Typography>

            <Typography component="dt" color="text.secondary">
              Date
            </Typography>
            <Typography component="dd" sx={{ m: 0 }}>
              {transaction.date}
            </Typography>

            <Typography component="dt" color="text.secondary">
              Month
            </Typography>
            <Typography component="dd" sx={{ m: 0 }}>
              {formatMonth(getMonthKey(transaction.date))}
            </Typography>

            <Typography component="dt" color="text.secondary">
              Note
            </Typography>
            <Typography component="dd" sx={{ m: 0 }}>
              {transaction.note || 'No note'}
            </Typography>
          </Box>
        </CardContent>
      </Card>
    </>
  );
}

export default TransactionDetailPage;