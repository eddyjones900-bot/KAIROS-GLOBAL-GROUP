import React from 'react';
import { Box, Typography, Paper, Alert } from '@mui/material';

const ReportsConstructionPage = () => {
  return (
    <Box>
      <Typography variant="h4" fontWeight={600} gutterBottom>
        Rapports Construction
      </Typography>
      
      <Typography variant="body1" color="text.secondary" paragraph>
        Consultez et exportez les rapports des chantiers de construction.
      </Typography>

      <Paper sx={{ p: 3, mt: 3 }}>
        <Alert severity="info">
          Cette page est en cours de développement. La fonctionnalité complète sera disponible dans l'itération 3.
        </Alert>
      </Paper>
    </Box>
  );
};

export default ReportsConstructionPage;