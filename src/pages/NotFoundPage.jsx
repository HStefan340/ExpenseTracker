import { Link } from 'react-router';
import { Button, Typography } from '@mui/material';

function NotFoundPage() {
  return (
    <>
      <Typography variant="h4" component="h1" gutterBottom>
        Page not found
      </Typography>
      <Typography sx={{ mb: 2 }}>
        The page you are looking for does not exist.
      </Typography>
      <Button variant="contained" component={Link} to="/">
        Back to dashboard
      </Button>
    </>
  );
}

export default NotFoundPage;