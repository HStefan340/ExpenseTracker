import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router';
import {
  Alert,
  Box,
  Button,
  Dialog,
  DialogContent,
  DialogTitle,
  Snackbar,
  Stack,
  Typography,
} from '@mui/material';
import { Add } from '@mui/icons-material';
import EmptyState from '../components/EmptyState.jsx';
import TransactionForm from '../components/TransactionForm.jsx';
import TransactionTable from '../components/TransactionTable.jsx';
import useTransactions from '../hooks/useTransactions.js';
import { sortByDateDesc } from '../utils/finance.js';

function TransactionsPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const { transactions, addTransaction } = useTransactions();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [snackbar, setSnackbar] = useState(() => {
    const message = location.state?.message;
    return { open: Boolean(message), message: message ?? '' };
  });

  useEffect(() => {
    if (location.state?.message) {
      navigate(location.pathname, { replace: true, state: null });
    }
  }, [location, navigate]);

  const sortedTransactions = sortByDateDesc(transactions);

  const openDialog = () => {
    setDialogOpen(true);
  };

  const closeDialog = () => {
    setDialogOpen(false);
  };

  const handleAdd = (transactionData) => {
    addTransaction(transactionData);
    setDialogOpen(false);
    setSnackbar({ open: true, message: 'Transaction added.' });
  };

  const handleSnackbarClose = (event, reason) => {
    if (reason === 'clickaway') {
      return;
    }
    setSnackbar((previous) => ({ ...previous, open: false }));
  };

  const addButton = (
    <Button variant="contained" startIcon={<Add />} onClick={openDialog}>
      Add transaction
    </Button>
  );

  return (
    <>
      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        spacing={2}
        sx={{
          justifyContent: 'space-between',
          alignItems: { xs: 'flex-start', sm: 'center' },
          mb: 3,
        }}
      >
        <Typography variant="h4" component="h1">
          Transactions
        </Typography>
        {addButton}
      </Stack>

      {sortedTransactions.length === 0 ? (
        <EmptyState
          message="No transactions yet. Add your first transaction to get started."
          action={addButton}
        />
      ) : (
        <TransactionTable transactions={sortedTransactions} />
      )}

      <Dialog
        open={dialogOpen}
        onClose={closeDialog}
        fullWidth
        maxWidth="sm"
        aria-labelledby="add-transaction-title"
      >
        <DialogTitle id="add-transaction-title">Add transaction</DialogTitle>
        <DialogContent>
          <Box sx={{ pt: 1 }}>
            <TransactionForm
              onSubmit={handleAdd}
              onCancel={closeDialog}
              submitLabel="Add transaction"
            />
          </Box>
        </DialogContent>
      </Dialog>

      <Snackbar
        open={snackbar.open}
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
          {snackbar.message}
        </Alert>
      </Snackbar>
    </>
  );
}

export default TransactionsPage;