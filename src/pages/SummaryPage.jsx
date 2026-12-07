import { useState } from 'react';
import { Link as RouterLink } from 'react-router';
import { Button, Card, CardContent, Grid, MenuItem, TextField, Typography } from '@mui/material';
import { AccountBalanceWallet, TrendingDown, TrendingUp } from '@mui/icons-material';
import CategoryBreakdown from '../components/CategoryBreakdown.jsx';
import EmptyState from '../components/EmptyState.jsx';
import SummaryCard from '../components/SummaryCard.jsx';
import useTransactions from '../hooks/useTransactions.js';
import {
  calculateTotals,
  formatMonth,
  getAvailableMonths,
  getCategoryTotals,
  getMonthKey,
} from '../utils/finance.js';

function SummaryPage() {
  const { transactions, categories } = useTransactions();
  const [chosenMonth, setChosenMonth] = useState('');

  const months = getAvailableMonths(transactions);
  const selectedMonth = months.includes(chosenMonth) ? chosenMonth : (months[0] ?? '');

  const monthTransactions = transactions.filter(
    (transaction) => getMonthKey(transaction.date) === selectedMonth,
  );
  const totals = calculateTotals(monthTransactions);
  const categoryTotals = getCategoryTotals(monthTransactions, categories);

  if (transactions.length === 0) {
    return (
      <>
        <Typography variant="h4" component="h1" gutterBottom>
          Monthly summary
        </Typography>
        <EmptyState
          message="No transactions yet. Add some to see a monthly summary."
          action={
            <Button variant="contained" component={RouterLink} to="/transactions">
              Go to transactions
            </Button>
          }
        />
      </>
    );
  }

  return (
    <>
      <Typography variant="h4" component="h1" gutterBottom>
        Monthly summary
      </Typography>

      <TextField
        select
        label="Month"
        value={selectedMonth}
        onChange={(event) => setChosenMonth(event.target.value)}
        size="small"
        sx={{ minWidth: 220, mb: 3 }}
      >
        {months.map((month) => (
          <MenuItem key={month} value={month}>
            {formatMonth(month)}
          </MenuItem>
        ))}
      </TextField>

      <Grid container spacing={2} sx={{ mb: 3 }}>
        <Grid size={{ xs: 12, md: 4 }}>
          <SummaryCard
            title="Income"
            amount={totals.income}
            tone="success"
            icon={<TrendingUp />}
          />
        </Grid>
        <Grid size={{ xs: 12, md: 4 }}>
          <SummaryCard
            title="Spending"
            amount={totals.expenses}
            tone="error"
            icon={<TrendingDown />}
          />
        </Grid>
        <Grid size={{ xs: 12, md: 4 }}>
          <SummaryCard
            title="Balance"
            amount={totals.balance}
            tone={totals.balance >= 0 ? 'success' : 'error'}
            icon={<AccountBalanceWallet />}
            subtitle={`${monthTransactions.length} transactions in ${formatMonth(selectedMonth)}`}
          />
        </Grid>
      </Grid>

      <Card>
        <CardContent>
          <Typography variant="h6" component="h2" gutterBottom>
            Spending by category
          </Typography>
          <CategoryBreakdown categoryTotals={categoryTotals} total={totals.expenses} />
        </CardContent>
      </Card>
    </>
  );
}

export default SummaryPage;