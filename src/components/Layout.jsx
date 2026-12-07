import { useEffect, useState } from 'react';
import { NavLink, Outlet, useLocation } from 'react-router';
import {
  Alert,
  AppBar,
  Box,
  Drawer,
  IconButton,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Toolbar,
  Typography,
} from '@mui/material';
import {
  AccountBalanceWallet,
  BarChart,
  Dashboard,
  Menu,
  ReceiptLong,
} from '@mui/icons-material';
import useTransactions from '../hooks/useTransactions.js';

const drawerWidth = 240;

const destinations = [
  { label: 'Dashboard', path: '/', icon: <Dashboard /> },
  { label: 'Transactions', path: '/transactions', icon: <ReceiptLong /> },
  { label: 'Monthly summary', path: '/summary', icon: <BarChart /> },
];

function getPageTitle(pathname) {
  if (pathname === '/') {
    return 'Dashboard';
  }
  if (pathname === '/transactions') {
    return 'Transactions';
  }
  if (pathname.startsWith('/transactions/')) {
    return 'Transaction details';
  }
  if (pathname === '/summary') {
    return 'Monthly summary';
  }
  return 'Page not found';
}

function Layout() {
  const { pathname } = useLocation();
  const { storageError } = useTransactions();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [warningDismissed, setWarningDismissed] = useState(false);

  const pageTitle = getPageTitle(pathname);

  useEffect(() => {
    document.title = `${pageTitle} | Expense Tracker`;
  }, [pageTitle]);

  const drawer = (
    <>
      <Toolbar />
      <List sx={{ pt: 1.5 }}>
        {destinations.map(({ label, path, icon }) => (
          <ListItemButton
            key={path}
            component={NavLink}
            to={path}
            end={path === '/'}
            onClick={() => setMobileOpen(false)}
          >
            <ListItemIcon sx={{ minWidth: 40 }}>{icon}</ListItemIcon>
            <ListItemText primary={label} />
          </ListItemButton>
        ))}
      </List>
    </>
  );

  return (
    <Box sx={{ display: 'flex' }}>
      <AppBar
        position="fixed"
        sx={{ zIndex: (theme) => theme.zIndex.drawer + 1 }}
      >
        <Toolbar>
          <IconButton
            color="inherit"
            edge="start"
            aria-label="Open navigation"
            onClick={() => setMobileOpen(true)}
            sx={{ mr: 1, display: { sm: 'none' } }}
          >
            <Menu />
          </IconButton>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <Box
              sx={{
                width: 36,
                height: 36,
                borderRadius: '10px',
                bgcolor: 'primary.main',
                color: 'primary.contrastText',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <AccountBalanceWallet fontSize="small" />
            </Box>
            <Typography variant="h6" component="div" sx={{ fontWeight: 700 }}>
              Expense Tracker
            </Typography>
          </Box>
        </Toolbar>
      </AppBar>

      <Box
        component="nav"
        aria-label="Main navigation"
        sx={{ width: { sm: drawerWidth }, flexShrink: { sm: 0 } }}
      >
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={() => setMobileOpen(false)}
          ModalProps={{ keepMounted: true }}
          sx={{
            display: { xs: 'block', sm: 'none' },
            '& .MuiDrawer-paper': { width: drawerWidth },
          }}
        >
          {drawer}
        </Drawer>
        <Drawer
          variant="permanent"
          open
          sx={{
            display: { xs: 'none', sm: 'block' },
            '& .MuiDrawer-paper': { width: drawerWidth },
          }}
        >
          {drawer}
        </Drawer>
      </Box>

      <Box
        component="main"
        sx={{
          flexGrow: 1,
          minWidth: 0,
          p: { xs: 2, sm: 3 },
          width: { sm: `calc(100% - ${drawerWidth}px)` },
        }}
      >
        <Toolbar />
        {storageError && !warningDismissed && (
          <Alert severity="warning" onClose={() => setWarningDismissed(true)} sx={{ mb: 2 }}>
            Your saved data could not be read, so the demo data was loaded instead.
          </Alert>
        )}
        <Outlet />
      </Box>
    </Box>
  );
}

export default Layout;