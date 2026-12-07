import { Link as RouterLink } from 'react-router';
import { Box, Button, Grid, Typography } from '@mui/material';
import { AccountBalanceWallet, TrendingDown, TrendingUp } from '@mui/icons-material';
import EmptyState from '../components/EmptyState.jsx';
import SummaryCard from '../components/SummaryCard.jsx';
import TransactionTable from '../components/TransactionTable.jsx';
import useTransactions from '../hooks/useTransactions.js';
import { calculateTotals, sortByDateDesc } from '../utils/finance.js';

const LATEST_COUNT = 5;

function DashboardPage() {
  const { transactions } = useTransactions();

  const totals = calculateTotals(transactions);
  const latestTransactions = sortByDateDesc(transactions).slice(0, LATEST_COUNT);
  const incomeCount = transactions.filter((transaction) => transaction.type === 'income').length;
  const expenseCount = transactions.length - incomeCount;

  return (
    <>
      <Typography variant="h4" component="h1" gutterBottom>
        Dashboard
      </Typography>

      {transactions.length === 0 ? (
        <EmptyState
          message="No transactions yet. Add income and expenses to see your balance here."
          action={
            <Button variant="contained" component={RouterLink} to="/transactions">
              Go to transactions
            </Button>
          }
        />
      ) : (
        <>
          <Grid container spacing={2} sx={{ mb: 4 }}>
            <Grid size={{ xs: 12, md: 4 }}>
              <SummaryCard
                title="Balance"
                amount={totals.balance}
                tone={totals.balance >= 0 ? 'success' : 'error'}
                icon={<AccountBalanceWallet />}
                subtitle="Total income minus total spending"
              />
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
              <SummaryCard
                title="Total income"
                amount={totals.income}
                tone="success"
                icon={<TrendingUp />}
                subtitle={`${incomeCount} income transactions`}
              />
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
              <SummaryCard
                title="Total spending"
                amount={totals.expenses}
                tone="error"
                icon={<TrendingDown />}
                subtitle={`${expenseCount} expense transactions`}
              />
            </Grid>
          </Grid>

          <Box
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: 1,
              mb: 1.5,
            }}
          >
            <Typography variant="h6" component="h2">
              Latest transactions
            </Typography>
            <Button component={RouterLink} to="/transactions">
              View all transactions
            </Button>
          </Box>

          <TransactionTable transactions={latestTransactions} />
        </>
      )}
    </>
  );
}

export default DashboardPage;