import { Typography } from '@mui/material';
import EmptyState from '../components/EmptyState.jsx';
import TransactionTable from '../components/TransactionTable.jsx';
import useTransactions from '../hooks/useTransactions.js';
import { sortByDateDesc } from '../utils/finance.js';

function TransactionsPage() {
  const { transactions } = useTransactions();
  const sortedTransactions = sortByDateDesc(transactions);

  return (
    <>
      <Typography variant="h4" component="h1" gutterBottom>
        Transactions
      </Typography>

      {sortedTransactions.length === 0 ? (
        <EmptyState message="No transactions yet. Add your first transaction to get started." />
      ) : (
        <TransactionTable transactions={sortedTransactions} />
      )}
    </>
  );
}

export default TransactionsPage;