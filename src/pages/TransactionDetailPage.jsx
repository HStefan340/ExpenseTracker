import { useState } from 'react';
import { Link as RouterLink, useNavigate, useParams } from 'react-router';
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Snackbar,
  Stack,
  Typography,
} from '@mui/material';
import { ArrowBack, DeleteOutlined, Edit } from '@mui/icons-material';
import ConfirmDialog from '../components/ConfirmDialog.jsx';
import EmptyState from '../components/EmptyState.jsx';
import TransactionForm from '../components/TransactionForm.jsx';
import useTransactions from '../hooks/useTransactions.js';
import {
  formatMonth,
  formatSignedAmount,
  getCategoryName,
  getMonthKey,
} from '../utils/finance.js';

function toFormValues(transaction) {
  return {
    type: transaction.type,
    amount: String(transaction.amount),
    category: transaction.category,
    date: transaction.date,
    description: transaction.description,
    note: transaction.note,
  };
}

function TransactionDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { transactions, categories, updateTransaction, deleteTransaction } = useTransactions();
  const [editing, setEditing] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [snackbarOpen, setSnackbarOpen] = useState(false);

  const transaction = transactions.find((item) => item.id === id);

  const handleSave = (transactionData) => {
    updateTransaction({ ...transactionData, id: transaction.id });
    setEditing(false);
    setSnackbarOpen(true);
  };

  const handleDelete = () => {
    deleteTransaction(transaction.id);
    navigate('/transactions', { state: { message: 'Transaction deleted.' } });
  };

  const handleSnackbarClose = (event, reason) => {
    if (reason === 'clickaway') {
      return;
    }
    setSnackbarOpen(false);
  };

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

      {editing ? (
        <Card>
          <CardContent>
            <Typography variant="h4" component="h1" gutterBottom>
              Edit transaction
            </Typography>
            <TransactionForm
              initialValues={toFormValues(transaction)}
              onSubmit={handleSave}
              onCancel={() => setEditing(false)}
              submitLabel="Save changes"
            />
          </CardContent>
        </Card>
      ) : (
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

            <Stack direction="row" spacing={1} sx={{ mt: 3 }}>
              <Button
                variant="contained"
                startIcon={<Edit />}
                onClick={() => setEditing(true)}
              >
                Edit
              </Button>
              <Button
                variant="outlined"
                color="error"
                startIcon={<DeleteOutlined />}
                onClick={() => setConfirmOpen(true)}
              >
                Delete
              </Button>
            </Stack>
          </CardContent>
        </Card>
      )}

      <ConfirmDialog
        open={confirmOpen}
        title="Delete this transaction?"
        message={`"${transaction.description}" will be permanently deleted. This cannot be undone.`}
        confirmLabel="Delete"
        onConfirm={handleDelete}
        onClose={() => setConfirmOpen(false)}
      />

      <Snackbar
        open={snackbarOpen}
        autoHideDuration={3000}
        onClose={handleSnackbarClose}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert
          severity="success"
          variant="filled"
          onClose={handleSnackbarClose}
          sx={{ width: '100%' }}
        >
          Transaction updated.
        </Alert>
      </Snackbar>
    </>
  );
}

export default TransactionDetailPage;