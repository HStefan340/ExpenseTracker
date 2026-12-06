import { Box, Typography } from '@mui/material';

function EmptyState({ message, action }) {
  return (
    <Box
      sx={{
        textAlign: 'center',
        py: 6,
        px: 2,
        bgcolor: 'background.paper',
        borderRadius: 2,
      }}
    >
      <Typography color="text.secondary" sx={{ mb: action ? 2 : 0 }}>
        {message}
      </Typography>
      {action}
    </Box>
  );
}

export default EmptyState;