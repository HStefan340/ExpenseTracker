import { useState } from 'react';
import { NavLink, Outlet } from 'react-router';
import {
  AppBar, Box, Drawer, IconButton, List, ListItemButton,
  ListItemIcon, ListItemText, Toolbar, Typography,
} from '@mui/material';
import { BarChart, Dashboard, Menu, ReceiptLong } from '@mui/icons-material';

const drawerWidth = 240;

const destionations = [
    { label: 'Dashboard', path: '/', icon: <Dashboard /> },
    { label: 'Transactions', path: '/transactions', icon: <ReceiptLong /> },
    { label: 'Monthly summary', path: '/summary', icon: <BarChart /> },
];

function Layout()
{
    const [mobileOpen, setMobileOpen] = useState(false);

    const drawer = (
        <>
            <Toolbar />
            <List>
                {destionations.map(({ label, path, icon }) => (
                    <ListItemButton
                        key={path}
                        component={NavLink}
                        to={path}
                        end={path === '/'}
                        onClick={() => setMobileOpen(false)}
                        sx={{ '&.active': { bgcolor: 'action.selected' } }}
                    >
                        <ListItemIcon>{icon}</ListItemIcon>
                        <ListItemText primary={label} />
                    </ListItemButton>
                ))}
            </List>
        </>
    );

    return (
        <Box sx={{ display: 'flex'}}>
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
                        sx={{ mr: 2, display: { sm: 'none' } }}
                    >
                        <Menu />
                    </IconButton>

                    <Typography variant="h6" component="div">
                        Expense Tracker
                    </Typography>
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
                sx={{ flexGrow: 1, p: 3, width: { sm: `calc(100% - ${drawerWidth}px)` } }}
            >
                <Toolbar />
                <Outlet />
            </Box>
        </Box>
    );
}

export default Layout;