import { useState } from 'react';
import {
  Box,
  Button,
  MenuItem,
  Stack,
  TextField,
  ToggleButton,
  ToggleButtonGroup,
  Typography,
} from '@mui/material';
import useTransactions from '../hooks/useTransactions.js';
import {
  DESCRIPTION_MAX,
  NOTE_MAX,
  getToday,
  hasErrors,
  toTransactionData,
  validateTransaction,
} from '../utils/validation.js';

function createEmptyValues() {
  return {
    type: 'expense',
    amount: '',
    category: '',
    date: getToday(),
    description: '',
    note: '',
  };
}

function TransactionForm({ initialValues, onSubmit, onCancel, submitLabel = 'Save' }) {
  const { categories } = useTransactions();
  const [values, setValues] = useState(() => ({ ...createEmptyValues(), ...initialValues }));
  const [submitted, setSubmitted] = useState(false);

  const errors = submitted ? validateTransaction(values, categories) : {};
  const typeCategories = categories.filter((category) => category.type === values.type);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((previous) => ({ ...previous, [name]: value }));
  };

  const handleTypeChange = (event, newType) => {
    if (newType === null) {
      return;
    }

    setValues((previous) => {
      const currentCategory = categories.find((item) => item.id === previous.category);
      const keepCategory = currentCategory && currentCategory.type === newType;

      return {
        ...previous,
        type: newType,
        category: keepCategory ? previous.category : '',
      };
    });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);

    const validationErrors = validateTransaction(values, categories);
    if (hasErrors(validationErrors)) {
      return;
    }

    onSubmit(toTransactionData(values));
  };

  return (
    <Box component="form" onSubmit={handleSubmit} noValidate>
      <Stack spacing={2.5}>
        <Box>
          <Typography
            id="transaction-type-label"
            variant="body2"
            color="text.secondary"
            sx={{ mb: 1 }}
          >
            Type
          </Typography>
          <ToggleButtonGroup
            value={values.type}
            exclusive
            onChange={handleTypeChange}
            aria-labelledby="transaction-type-label"
            fullWidth
          >
            <ToggleButton value="expense" color="error">
              Expense
            </ToggleButton>
            <ToggleButton value="income" color="success">
              Income
            </ToggleButton>
          </ToggleButtonGroup>
        </Box>

        <TextField
          label="Amount (RON)"
          name="amount"
          value={values.amount}
          onChange={handleChange}
          required
          fullWidth
          error={Boolean(errors.amount)}
          helperText={errors.amount}
          slotProps={{ htmlInput: { inputMode: 'decimal' } }}
        />

        <TextField
          select
          label="Category"
          name="category"
          value={values.category}
          onChange={handleChange}
          required
          fullWidth
          error={Boolean(errors.category)}
          helperText={errors.category}
        >
          {typeCategories.map((category) => (
            <MenuItem key={category.id} value={category.id}>
              {category.name}
            </MenuItem>
          ))}
        </TextField>

        <TextField
          type="date"
          label="Date"
          name="date"
          value={values.date}
          onChange={handleChange}
          required
          fullWidth
          error={Boolean(errors.date)}
          helperText={errors.date}
          slotProps={{
            inputLabel: { shrink: true },
            htmlInput: { max: getToday() },
          }}
        />

        <TextField
          label="Description"
          name="description"
          value={values.description}
          onChange={handleChange}
          required
          fullWidth
          error={Boolean(errors.description)}
          helperText={errors.description}
          slotProps={{ htmlInput: { maxLength: DESCRIPTION_MAX } }}
        />

        <TextField
          label="Note (optional)"
          name="note"
          value={values.note}
          onChange={handleChange}
          fullWidth
          multiline
          minRows={2}
          error={Boolean(errors.note)}
          helperText={errors.note || `${values.note.length}/${NOTE_MAX}`}
          slotProps={{ htmlInput: { maxLength: NOTE_MAX } }}
        />

        <Stack direction="row" spacing={1} sx={{ justifyContent: 'flex-end' }}>
          <Button onClick={onCancel}>Cancel</Button>
          <Button type="submit" variant="contained">
            {submitLabel}
          </Button>
        </Stack>
      </Stack>
    </Box>
  );
}

export default TransactionForm;