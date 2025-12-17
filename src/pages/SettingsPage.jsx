import React from 'react';
import {
  Box,
  Typography,
  Paper,
  Tabs,
  Tab,
  TextField,
  Button,
  Grid,
  Switch,
  FormControlLabel,
  Divider,
  Alert
} from '@mui/material';
import {
  People as PeopleIcon,
  Category as CategoryIcon,
  Payment as PaymentIcon,
  Business as BusinessIcon
} from '@mui/icons-material';
import { useOrg } from '../contexts/OrgContext';

const SettingsPage = () => {
  const { organization } = useOrg();
  const [tabValue, setTabValue] = React.useState(0);

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };

  const tabs = [
    { label: 'Organisation', icon: <BusinessIcon /> },
    { label: 'Utilisateurs', icon: <PeopleIcon /> },
    { label: 'Catégories', icon: <CategoryIcon /> },
    { label: 'Paiements', icon: <PaymentIcon /> },
  ];

  return (
    <Box>
      <Typography variant="h4" fontWeight={600} gutterBottom>
        Paramètres
      </Typography>
      
      <Typography variant="body1" color="text.secondary" paragraph>
        Gérez les paramètres de votre organisation et configurez les préférences du système.
      </Typography>

      <Paper sx={{ mt: 3 }}>
        <Tabs
          value={tabValue}
          onChange={handleTabChange}
          variant="scrollable"
          scrollButtons="auto"
        >
          {tabs.map((tab, index) => (
            <Tab 
              key={index} 
              icon={tab.icon} 
              iconPosition="start"
              label={tab.label} 
            />
          ))}
        </Tabs>
        
        <Divider />
        
        <Box sx={{ p: 3 }}>
          {tabValue === 0 && (
            <Box>
              <Typography variant="h6" gutterBottom>
                Informations de l'organisation
              </Typography>
              
              <Alert severity="info" sx={{ mb: 3 }}>
                Ces informations sont utilisées dans tous les documents et rapports.
              </Alert>
              
              <Grid container spacing={3}>
                <Grid item xs={12} md={6}>
                  <TextField
                    fullWidth
                    label="Nom de l'organisation"
                    defaultValue={organization.name}
                    margin="normal"
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <TextField
                    fullWidth
                    label="Devise"
                    defaultValue={organization.currency}
                    margin="normal"
                    helperText="Devise utilisée pour tous les montants"
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <TextField
                    fullWidth
                    label="Fuseau horaire"
                    defaultValue={organization.timezone}
                    margin="normal"
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <TextField
                    fullWidth
                    label="Adresse"
                    placeholder="Adresse complète"
                    margin="normal"
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <TextField
                    fullWidth
                    label="Téléphone"
                    placeholder="+225 XX XX XX XX"
                    margin="normal"
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <TextField
                    fullWidth
                    label="Email"
                    type="email"
                    placeholder="contact@entreprise.com"
                    margin="normal"
                  />
                </Grid>
                <Grid item xs={12}>
                  <FormControlLabel
                    control={<Switch defaultChecked={organization.isActive} />}
                    label="Organisation active"
                  />
                </Grid>
              </Grid>
              
              <Box sx={{ mt: 3, display: 'flex', gap: 2 }}>
                <Button variant="contained">
                  Enregistrer les modifications
                </Button>
                <Button variant="outlined">
                  Annuler
                </Button>
              </Box>
            </Box>
          )}
          
          {tabValue === 1 && (
            <Box>
              <Typography variant="h6" gutterBottom>
                Gestion des utilisateurs
              </Typography>
              <Typography variant="body2" color="text.secondary" paragraph>
                Gérez les accès et les permissions des utilisateurs de votre organisation.
              </Typography>
              <Alert severity="warning" sx={{ mb: 3 }}>
                Cette fonctionnalité sera disponible dans la prochaine itération.
              </Alert>
            </Box>
          )}
          
          {tabValue === 2 && (
            <Box>
              <Typography variant="h6" gutterBottom>
                Catégories de dépenses
              </Typography>
              <Typography variant="body2" color="text.secondary" paragraph>
                Configurez les catégories pour les dépenses VTC et Construction.
              </Typography>
              <Alert severity="warning" sx={{ mb: 3 }}>
                Cette fonctionnalité sera disponible dans la prochaine itération.
              </Alert>
            </Box>
          )}
          
          {tabValue === 3 && (
            <Box>
              <Typography variant="h6" gutterBottom>
                Modes de paiement
              </Typography>
              <Typography variant="body2" color="text.secondary" paragraph>
                Configurez les modes de paiement acceptés dans votre organisation.
              </Typography>
              <Alert severity="warning" sx={{ mb: 3 }}>
                Cette fonctionnalité sera disponible dans la prochaine itération.
              </Alert>
            </Box>
          )}
        </Box>
      </Paper>
    </Box>
  );
};

export default SettingsPage;