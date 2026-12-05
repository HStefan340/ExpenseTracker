import { Container, Typography } from "@mui/material";

function App()
{
  return(
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Typography variant="h4" component="h1">
        Expense Tracker
      </Typography>
    </Container>
  );
}

export default App;