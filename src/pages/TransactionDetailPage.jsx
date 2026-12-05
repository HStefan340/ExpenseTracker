import { useParams } from 'react-router';
import { Typography } from '@mui/material';

function TransactionDetailPage()
{
    const { id } = useParams();

    return (
    <>
      <Typography variant="h4" component="h1" gutterBottom>
        Transaction details
      </Typography>
      <Typography>Transaction ID: {id}</Typography>
    </>
  );
}

export default TransactionDetailPage;