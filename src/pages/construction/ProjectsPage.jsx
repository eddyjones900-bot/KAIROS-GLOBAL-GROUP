import React from 'react';
import {
  Box,
  Typography,
  Button,
  Grid,
  Card,
  CardContent,
  CardActions,
  Chip,
  LinearProgress,
  IconButton
} from '@mui/material';
import { Add as AddIcon, Edit, Visibility } from '@mui/icons-material';

const ProjectsPage = () => {
  // Données temporaires
  const projects = [
    { 
      id: 1, 
      name: 'Résidence Les Palmiers', 
      address: 'Cocody, Abidjan', 
      budget: 50000000, 
      spent: 32000000,
      startDate: '2024-01-01',
      endDate: '2024-06-30',
      status: 'in_progress'
    },
    { 
      id: 2, 
      name: 'Immeuble Commercial', 
      address: 'Plateau, Abidjan', 
      budget: 75000000, 
      spent: 45000000,
      startDate: '2023-11-01',
      endDate: '2024-03-31',
      status: 'in_progress'
    },
    { 
      id: 3, 
      name: 'Villa Moderne', 
      address: 'Yopougon, Abidjan', 
      budget: 25000000, 
      spent: 25000000,
      startDate: '2023-09-01',
      endDate: '2024-01-15',
      status: 'completed'
    },
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'in_progress': return 'primary';
      case 'completed': return 'success';
      case 'on_hold': return 'warning';
      default: return 'default';
    }
  };

  const getStatusLabel = (status) => {
    switch (status) {
      case 'in_progress': return 'En cours';
      case 'completed': return 'Terminé';
      case 'on_hold': return 'En attente';
      default: return status;
    }
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('fr-FR', {
      style: 'currency',
      currency: 'XOF',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const calculateProgress = (spent, budget) => {
    return Math.min(100, (spent / budget) * 100);
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4" fontWeight={600}>
          Gestion des Chantiers
        </Typography>
        <Button variant="contained" startIcon={<AddIcon />}>
          Nouveau chantier
        </Button>
      </Box>

      <Typography variant="body1" color="text.secondary" paragraph>
        Gérez vos chantiers de construction, suivez les budgets et les dépenses.
      </Typography>

      <Grid container spacing={3}>
        {projects.map((project) => {
          const progress = calculateProgress(project.spent, project.budget);
          
          return (
            <Grid item xs={12} md={6} lg={4} key={project.id}>
              <Card>
                <CardContent>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                    <Typography variant="h6" fontWeight={600}>
                      {project.name}
                    </Typography>
                    <Chip 
                      label={getStatusLabel(project.status)}
                      color={getStatusColor(project.status)}
                      size="small"
                    />
                  </Box>
                  
                  <Typography variant="body2" color="text.secondary" paragraph>
                    {project.address}
                  </Typography>
                  
                  <Box sx={{ mb: 2 }}>
                    <Typography variant="body2" color="text.secondary" gutterBottom>
                      Budget: {formatCurrency(project.budget)}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" gutterBottom>
                      Dépensé: {formatCurrency(project.spent)}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Restant: {formatCurrency(project.budget - project.spent)}
                    </Typography>
                  </Box>
                  
                  <Box sx={{ mb: 1 }}>
                    <Typography variant="body2" color="text.secondary" gutterBottom>
                      Progression du budget
                    </Typography>
                    <LinearProgress 
                      variant="determinate" 
                      value={progress} 
                      sx={{ height: 8, borderRadius: 4 }}
                      color={progress > 90 ? 'warning' : 'primary'}
                    />
                    <Typography variant="caption" color="text.secondary" sx={{ display: 'block', textAlign: 'right', mt: 0.5 }}>
                      {progress.toFixed(1)}%
                    </Typography>
                  </Box>
                  
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 2 }}>
                    <Typography variant="caption" color="text.secondary">
                      Début: {new Date(project.startDate).toLocaleDateString('fr-FR')}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      Fin: {new Date(project.endDate).toLocaleDateString('fr-FR')}
                    </Typography>
                  </Box>
                </CardContent>
                
                <CardActions>
                  <IconButton size="small" color="primary">
                    <Visibility fontSize="small" />
                  </IconButton>
                  <IconButton size="small">
                    <Edit fontSize="small" />
                  </IconButton>
                  <Button size="small" sx={{ ml: 'auto' }}>
                    Dépenses
                  </Button>
                </CardActions>
              </Card>
            </Grid>
          );
        })}
      </Grid>

      <Box sx={{ mt: 4, p: 3, bgcolor: 'background.paper', borderRadius: 2 }}>
        <Typography variant="h6" gutterBottom>
          Résumé des chantiers
        </Typography>
        <Grid container spacing={2}>
          <Grid item xs={6} md={3}>
            <Box>
              <Typography variant="body2" color="text.secondary">Total chantiers</Typography>
              <Typography variant="h4" fontWeight={600}>3</Typography>
            </Box>
          </Grid>
          <Grid item xs={6} md={3}>
            <Box>
              <Typography variant="body2" color="text.secondary">Budget total</Typography>
              <Typography variant="h4" fontWeight={600}>150M XOF</Typography>
            </Box>
          </Grid>
          <Grid item xs={6} md={3}>
            <Box>
              <Typography variant="body2" color="text.secondary">Dépensé total</Typography>
              <Typography variant="h4" fontWeight={600}>102M XOF</Typography>
            </Box>
          </Grid>
          <Grid item xs={6} md={3}>
            <Box>
              <Typography variant="body2" color="text.secondary">Moyenne progression</Typography>
              <Typography variant="h4" fontWeight={600}>68%</Typography>
            </Box>
          </Grid>
        </Grid>
      </Box>
    </Box>
  );
};

export default ProjectsPage;