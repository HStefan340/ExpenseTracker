export const MAX_AMOUNT = 1000000;
export const DESCRIPTION_MIN = 2;
export const DESCRIPTION_MAX = 60;
export const NOTE_MAX = 200;

export function getToday() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function validateAmount(amountText) {
  const text = amountText.trim();

  if (text === '') {
    return 'Amount is required.';
  }
  if (text.includes(',')) {
    return 'Use a dot for decimals (for example 45.50).';
  }

  const amount = Number(text);

  if (Number.isNaN(amount)) {
    return 'Amount must be a number.';
  }
  if (amount <= 0) {
    return 'Amount must be greater than 0.';
  }
  if (amount > MAX_AMOUNT) {
    return 'Amount cannot be more than 1,000,000 RON.';
  }
  if (!/^\d+(\.\d{1,2})?$/.test(text)) {
    return 'Use at most 2 decimals (for example 45.50).';
  }
  return '';
}

function validateDate(date) {
  if (!date) {
    return 'Date is required.';
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || Number.isNaN(new Date(date).getTime())) {
    return 'Enter a valid date.';
  }
  if (date > getToday()) {
    return 'Date cannot be in the future.';
  }
  return '';
}

export function validateTransaction(values, categories) {
  const errors = {};

  if (values.type !== 'income' && values.type !== 'expense') {
    errors.type = 'Choose income or expense.';
  }

  const amountError = validateAmount(values.amount);
  if (amountError) {
    errors.amount = amountError;
  }

  const category = categories.find((item) => item.id === values.category);
  if (!values.category) {
    errors.category = 'Choose a category.';
  } else if (!category || category.type !== values.type) {
    errors.category = 'Choose a category that matches the transaction type.';
  }

  const dateError = validateDate(values.date);
  if (dateError) {
    errors.date = dateError;
  }

  const description = values.description.trim();
  if (description.length < DESCRIPTION_MIN || description.length > DESCRIPTION_MAX) {
    errors.description = `Description must be ${DESCRIPTION_MIN}–${DESCRIPTION_MAX} characters.`;
  }

  if (values.note.trim().length > NOTE_MAX) {
    errors.note = `Note can have at most ${NOTE_MAX} characters.`;
  }

  return errors;
}

export function hasErrors(errors) {
  return Object.keys(errors).length > 0;
}

export function toTransactionData(values) {
  return {
    type: values.type,
    amount: Number(values.amount.trim()),
    category: values.category,
    date: values.date,
    description: values.description.trim(),
    note: values.note.trim(),
  };
}