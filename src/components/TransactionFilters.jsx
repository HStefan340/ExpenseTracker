import { Button, MenuItem, Paper, Stack, TextField } from '@mui/material';
import { formatMonth } from '../utils/finance.js';

function TransactionFilters({ filters, months, categories, hasActiveFilters, onChange, onClear }) {
  const visibleCategories = filters.type
    ? categories.filter((category) => category.type === filters.type)
    : categories;

  const getCategoryLabel = (category) => {
    if (filters.type) {
      return category.name;
    }
    return `${category.name} · ${category.type === 'income' ? 'Income' : 'Expense'}`;
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    let nextFilters = { ...filters, [name]: value };

    if (name === 'type' && value && filters.category) {
      const selectedCategory = categories.find((item) => item.id === filters.category);
      if (selectedCategory && selectedCategory.type !== value) {
        nextFilters = { ...nextFilters, category: '' };
      }
    }

    onChange(nextFilters);
  };

  return (
    <Paper variant="outlined" sx={{ p: 2, mb: 2 }}>
      <Stack direction={{ xs: 'column', md: 'row' }} spacing={2} sx={{ alignItems: { md: 'center' } }}>
        <TextField
          type="search"
          label="Search"
          name="search"
          value={filters.search}
          onChange={handleChange}
          placeholder="Description or note"
          size="small"
          fullWidth
        />

        <TextField
          select
          label="Month"
          name="month"
          value={filters.month}
          onChange={handleChange}
          size="small"
          fullWidth
        >
          <MenuItem value="">All months</MenuItem>
          {months.map((month) => (
            <MenuItem key={month} value={month}>
              {formatMonth(month)}
            </MenuItem>
          ))}
        </TextField>

        <TextField
          select
          label="Type"
          name="type"
          value={filters.type}
          onChange={handleChange}
          size="small"
          fullWidth
        >
          <MenuItem value="">All types</MenuItem>
          <MenuItem value="expense">Expense</MenuItem>
          <MenuItem value="income">Income</MenuItem>
        </TextField>

        <TextField
          select
          label="Category"
          name="category"
          value={filters.category}
          onChange={handleChange}
          size="small"
          fullWidth
        >
          <MenuItem value="">All categories</MenuItem>
          {visibleCategories.map((category) => (
            <MenuItem key={category.id} value={category.id}>
              {getCategoryLabel(category)}
            </MenuItem>
          ))}
        </TextField>

        <Button
          onClick={onClear}
          disabled={!hasActiveFilters}
          sx={{ flexShrink: 0, alignSelf: { xs: 'flex-start', md: 'center' } }}
        >
          Clear filters
        </Button>
      </Stack>
    </Paper>
  );
}

export default TransactionFilters;