import React from 'react';
import { Box, Typography, Paper, Alert } from '@mui/material';

const ExpensesConstructionPage = () => {
  return (
    <Box>
      <Typography variant="h4" fontWeight={600} gutterBottom>
        Dépenses Construction
      </Typography>
      
      <Typography variant="body1" color="text.secondary" paragraph>
        Gérez les dépenses liées aux chantiers de construction.
      </Typography>

      <Paper sx={{ p: 3, mt: 3 }}>
        <Alert severity="info">
          Cette page est en cours de développement. La fonctionnalité complète sera disponible dans l'itération 2.
        </Alert>
      </Paper>
    </Box>
  );
};

export default ExpensesConstructionPage;