import { createTheme } from "@mui/material";

const theme = createTheme({
    palette: {
        primary: { main: '#1565c0'},
        success: { main: '#2e7d32' },
        error: { main: '#c62828' },
        background: { default: '#eef1f5' },
    },

    typography: {
        fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
        button: { textTransform: 'none' },
    },

    shape: { borderRadius: 10 },
});

export default theme;