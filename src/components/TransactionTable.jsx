import { Link as RouterLink } from 'react-router';
import {
  Chip,
  Link,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from '@mui/material';
import useTransactions from '../hooks/useTransactions.js';
import { formatSignedAmount, getCategoryName } from '../utils/finance.js';

function TransactionTable({ transactions }) {
  const { categories } = useTransactions();

  return (
    <TableContainer component={Paper} variant="outlined">
      <Table aria-label="Transactions">
        <TableHead>
          <TableRow>
            <TableCell>Date</TableCell>
            <TableCell>Description</TableCell>
            <TableCell>Category</TableCell>
            <TableCell>Type</TableCell>
            <TableCell align="right">Amount</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {transactions.map((transaction) => {
            const isIncome = transaction.type === 'income';

            return (
              <TableRow key={transaction.id} hover>
                <TableCell sx={{ whiteSpace: 'nowrap' }}>{transaction.date}</TableCell>
                <TableCell>
                  <Link
                    component={RouterLink}
                    to={`/transactions/${transaction.id}`}
                    underline="hover"
                  >
                    {transaction.description}
                  </Link>
                </TableCell>
                <TableCell>{getCategoryName(categories, transaction.category)}</TableCell>
                <TableCell>
                  <Chip
                    size="small"
                    variant="outlined"
                    label={isIncome ? 'Income' : 'Expense'}
                    color={isIncome ? 'success' : 'error'}
                  />
                </TableCell>
                <TableCell
                  align="right"
                  sx={{
                    color: isIncome ? 'success.main' : 'error.main',
                    fontWeight: 500,
                    whiteSpace: 'nowrap',
                  }}
                >
                  {formatSignedAmount(transaction)}
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </TableContainer>
  );
}

export default TransactionTable;