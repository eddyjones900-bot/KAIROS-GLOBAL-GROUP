import React from 'react';
import {
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Collapse,
  Divider,
  Box,
  Typography
} from '@mui/material';
import {
  Dashboard as DashboardIcon,
  DirectionsCar as CarIcon,
  Construction as ConstructionIcon,
  Settings as SettingsIcon,
  ExpandLess,
  ExpandMore,
  People as PeopleIcon,
  LocalAtm as PaymentIcon,
  Receipt as ExpenseIcon,
  Assessment as ReportIcon,
  AccountBalance as ProjectIcon,
  TrendingUp as IncomeIcon
} from '@mui/icons-material';
import { NavLink } from 'react-router-dom';
import { usePermission } from '../../contexts/PermissionContext';

const drawerWidth = 240;

const Sidebar = ({ open, onClose, isMobile }) => {
  const [vtcOpen, setVtcOpen] = React.useState(true);
  const [constructionOpen, setConstructionOpen] = React.useState(true);
  const { hasAnyRole } = usePermission();

  const handleVtcClick = () => {
    setVtcOpen(!vtcOpen);
  };

  const handleConstructionClick = () => {
    setConstructionOpen(!constructionOpen);
  };

  const drawerContent = (
    <Box sx={{ overflow: 'auto' }}>
      <Box sx={{ p: 2, textAlign: 'center' }}>
        <Typography variant="h6" color="primary" fontWeight={600}>
          KAIROS
        </Typography>
        <Typography variant="caption" color="text.secondary">
          GLOBAL GROUP
        </Typography>
      </Box>
      
      <Divider />
      
      <List>
        {/* Dashboard */}
        <ListItem disablePadding>
          <ListItemButton component={NavLink} to="/" onClick={isMobile ? onClose : undefined}>
            <ListItemIcon>
              <DashboardIcon />
            </ListItemIcon>
            <ListItemText primary="Tableau de bord" />
          </ListItemButton>
        </ListItem>

        {/* Module VTC */}
        <ListItem disablePadding>
          <ListItemButton onClick={handleVtcClick}>
            <ListItemIcon>
              <CarIcon />
            </ListItemIcon>
            <ListItemText primary="VTC & Location" />
            {vtcOpen ? <ExpandLess /> : <ExpandMore />}
          </ListItemButton>
        </ListItem>
        
        <Collapse in={vtcOpen} timeout="auto" unmountOnExit>
          <List component="div" disablePadding>
            <ListItemButton
              sx={{ pl: 4 }}
              component={NavLink}
              to="/vtc/chauffeurs"
              onClick={isMobile ? onClose : undefined}
            >
              <ListItemIcon>
                <PeopleIcon />
              </ListItemIcon>
              <ListItemText primary="Chauffeurs" />
            </ListItemButton>
            
            <ListItemButton
              sx={{ pl: 4 }}
              component={NavLink}
              to="/vtc/vehicules"
              onClick={isMobile ? onClose : undefined}
            >
              <ListItemIcon>
                <CarIcon />
              </ListItemIcon>
              <ListItemText primary="Véhicules" />
            </ListItemButton>
            
            <ListItemButton
              sx={{ pl: 4 }}
              component={NavLink}
              to="/vtc/versements"
              onClick={isMobile ? onClose : undefined}
            >
              <ListItemIcon>
                <PaymentIcon />
              </ListItemIcon>
              <ListItemText primary="Versements" />
            </ListItemButton>
            
            <ListItemButton
              sx={{ pl: 4 }}
              component={NavLink}
              to="/vtc/depenses"
              onClick={isMobile ? onClose : undefined}
            >
              <ListItemIcon>
                <ExpenseIcon />
              </ListItemIcon>
              <ListItemText primary="Dépenses" />
            </ListItemButton>
            
            <ListItemButton
              sx={{ pl: 4 }}
              component={NavLink}
              to="/vtc/rapports"
              onClick={isMobile ? onClose : undefined}
            >
              <ListItemIcon>
                <ReportIcon />
              </ListItemIcon>
              <ListItemText primary="Rapports" />
            </ListItemButton>
          </List>
        </Collapse>

        {/* Module Construction */}
        <ListItem disablePadding>
          <ListItemButton onClick={handleConstructionClick}>
            <ListItemIcon>
              <ConstructionIcon />
            </ListItemIcon>
            <ListItemText primary="Construction" />
            {constructionOpen ? <ExpandLess /> : <ExpandMore />}
          </ListItemButton>
        </ListItem>
        
        <Collapse in={constructionOpen} timeout="auto" unmountOnExit>
          <List component="div" disablePadding>
            <ListItemButton
              sx={{ pl: 4 }}
              component={NavLink}
              to="/construction/chantiers"
              onClick={isMobile ? onClose : undefined}
            >
              <ListItemIcon>
                <ProjectIcon />
              </ListItemIcon>
              <ListItemText primary="Chantiers" />
            </ListItemButton>
            
            <ListItemButton
              sx={{ pl: 4 }}
              component={NavLink}
              to="/construction/depenses"
              onClick={isMobile ? onClose : undefined}
            >
              <ListItemIcon>
                <ExpenseIcon />
              </ListItemIcon>
              <ListItemText primary="Dépenses" />
            </ListItemButton>
            
            <ListItemButton
              sx={{ pl: 4 }}
              component={NavLink}
              to="/construction/entrees"
              onClick={isMobile ? onClose : undefined}
            >
              <ListItemIcon>
                <IncomeIcon />
              </ListItemIcon>
              <ListItemText primary="Entrées" />
            </ListItemButton>
            
            <ListItemButton
              sx={{ pl: 4 }}
              component={NavLink}
              to="/construction/rapports"
              onClick={isMobile ? onClose : undefined}
            >
              <ListItemIcon>
                <ReportIcon />
              </ListItemIcon>
              <ListItemText primary="Rapports" />
            </ListItemButton>
          </List>
        </Collapse>

        {/* Paramètres (visible seulement pour ADMIN) */}
        {hasAnyRole('ADMIN') && (
          <>
            <Divider sx={{ my: 1 }} />
            <ListItem disablePadding>
              <ListItemButton
                component={NavLink}
                to="/parametres"
                onClick={isMobile ? onClose : undefined}
              >
                <ListItemIcon>
                  <SettingsIcon />
                </ListItemIcon>
                <ListItemText primary="Paramètres" />
              </ListItemButton>
            </ListItem>
          </>
        )}
      </List>
    </Box>
  );

  return (
    <Drawer
      variant={isMobile ? 'temporary' : 'permanent'}
      open={open}
      onClose={onClose}
      ModalProps={{
        keepMounted: true, // Better open performance on mobile.
      }}
      sx={{
        width: drawerWidth,
        flexShrink: 0,
        '& .MuiDrawer-paper': {
          width: drawerWidth,
          boxSizing: 'border-box',
        },
      }}
    >
      {drawerContent}
    </Drawer>
  );
};

export default Sidebar;