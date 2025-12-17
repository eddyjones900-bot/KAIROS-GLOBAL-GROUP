import React from 'react';
import {
  Box,
  Grid,
  Typography,
  Button,
  Card,
  CardContent,
  CardHeader,
  IconButton,
  Divider,
  Chip,
  Avatar,
  AvatarGroup,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Tooltip,
  LinearProgress
} from '@mui/material';
import {
  Add as AddIcon,
  Edit,
  Delete,
  DirectionsCar,
  CheckCircle,
  Build,
  Block,
  MoreVert,
  ArrowForward,
  LocalGasStation,
  CalendarToday,
  Speed,
  CarRepair,
  TrendingUp,
  TrendingDown,
  TrendingFlat
} from '@mui/icons-material';

const VehiclesPage = () => {
  // Données temporaires
  const vehicles = [
    { 
      id: 1, 
      plate: 'AB-123-CD', 
      model: 'Toyota Corolla', 
      type: 'Berline', 
      status: 'active', 
      lastService: '2024-01-10',
      driver: 'Mohamed Koné',
      fuelType: 'Essence',
      mileage: '125,450 km',
      performance: 95
    },
    { 
      id: 2, 
      plate: 'EF-456-GH', 
      model: 'Hyundai Tucson', 
      type: 'SUV', 
      status: 'maintenance', 
      lastService: '2024-01-05',
      driver: 'Awa Diop',
      fuelType: 'Diesel',
      mileage: '98,200 km',
      performance: 65
    },
    { 
      id: 3, 
      plate: 'IJ-789-KL', 
      model: 'Mercedes Classe C', 
      type: 'Berline', 
      status: 'active', 
      lastService: '2024-01-12',
      driver: 'Jean Traoré',
      fuelType: 'Essence',
      mileage: '78,900 km',
      performance: 88
    },
    { 
      id: 4, 
      plate: 'MN-012-OP', 
      model: 'Toyota Hilux', 
      type: 'Pick-up', 
      status: 'inactive', 
      lastService: '2023-12-20',
      driver: 'Non affecté',
      fuelType: 'Diesel',
      mileage: '210,300 km',
      performance: 42
    },
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'success';
      case 'maintenance': return 'warning';
      case 'inactive': return 'error';
      default: return 'default';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'active': return <CheckCircle sx={{ fontSize: 14 }} />;
      case 'maintenance': return <Build sx={{ fontSize: 14 }} />;
      case 'inactive': return <Block sx={{ fontSize: 14 }} />;
      default: return null;
    }
  };

  const getPerformanceIcon = (performance) => {
    if (performance >= 90) return <TrendingUp sx={{ fontSize: 14 }} />;
    if (performance >= 70) return <TrendingFlat sx={{ fontSize: 14 }} />;
    return <TrendingDown sx={{ fontSize: 14 }} />;
  };

  const getPerformanceColor = (performance) => {
    if (performance >= 90) return 'success';
    if (performance >= 70) return 'warning';
    return 'error';
  };

  const getStatusLabel = (status) => {
    switch (status) {
      case 'active': return 'En service';
      case 'maintenance': return 'Maintenance';
      case 'inactive': return 'Inactif';
      default: return status;
    }
  };

  const fleetSummary = [
    { label: 'Total véhicules', value: 4, color: 'primary.main', icon: <DirectionsCar />, trend: 'up' },
    { label: 'En service', value: 2, color: 'success.main', icon: <CheckCircle />, trend: 'up' },
    { label: 'En maintenance', value: 1, color: 'warning.main', icon: <Build />, trend: 'down' },
    { label: 'Inactifs', value: 1, color: 'error.main', icon: <Block />, trend: 'neutral' },
  ];

  const getTrendIcon = (trend) => {
    switch (trend) {
      case 'up': return <TrendingUp sx={{ fontSize: 14 }} />;
      case 'down': return <TrendingDown sx={{ fontSize: 14 }} />;
      default: return <TrendingFlat sx={{ fontSize: 14 }} />;
    }
  };

  const getTrendColor = (trend) => {
    switch (trend) {
      case 'up': return 'success';
      case 'down': return 'error';
      default: return 'default';
    }
  };

  return (
    <Box sx={{ p: { xs: 2, md: 3 } }}>
      {/* En-tête avec actions */}
      <Box sx={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: { xs: 'flex-start', md: 'center' },
        flexDirection: { xs: 'column', md: 'row' },
        gap: 2,
        mb: 4 
      }}>
        <Box>
          <Typography variant="h4" fontWeight={700} gutterBottom>
            Gestion des Véhicules
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Gérez votre flotte de véhicules pour les services VTC et location
          </Typography>
        </Box>
        
        <Box sx={{ 
          display: 'flex', 
          alignItems: 'center', 
          gap: 2,
          flexDirection: { xs: 'column', sm: 'row' },
          width: { xs: '100%', sm: 'auto' }
        }}>
          <Button 
            variant="outlined" 
            startIcon={<DirectionsCar />}
            sx={{ 
              borderRadius: 2,
              width: { xs: '100%', sm: 'auto' }
            }}
          >
            <Box component="span" sx={{ display: { xs: 'none', sm: 'inline' } }}>
              Exporter la liste
            </Box>
            <Box component="span" sx={{ display: { xs: 'inline', sm: 'none' } }}>
              Exporter
            </Box>
          </Button>
          <Button 
            variant="contained" 
            startIcon={<AddIcon />}
            sx={{ 
              borderRadius: 2,
              width: { xs: '100%', sm: 'auto' }
            }}
          >
            <Box component="span" sx={{ display: { xs: 'none', sm: 'inline' } }}>
              Ajouter un véhicule
            </Box>
            <Box component="span" sx={{ display: { xs: 'inline', sm: 'none' } }}>
              Ajouter
            </Box>
          </Button>
        </Box>
      </Box>

      {/* Résumé de la flotte */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        {fleetSummary.map((item, index) => (
          <Grid key={index} size={{ xs: 12, sm: 6, lg: 3 }}>
            <Card 
              sx={{ 
                borderRadius: 3,
                boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)',
                transition: 'all 0.2s ease-in-out',
                '&:hover': {
                  transform: 'translateY(-2px)',
                  boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
                },
              }}
            >
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                  <Avatar 
                    sx={{ 
                      bgcolor: `${item.color}15`,
                      color: item.color,
                      width: 48,
                      height: 48,
                    }}
                  >
                    {React.cloneElement(item.icon, { fontSize: 'medium' })}
                  </Avatar>
                  <Box sx={{ flex: 1 }}>
                    <Typography variant="body2" color="text.secondary">
                      {item.label}
                    </Typography>
                    <Typography variant="h4" fontWeight={700} sx={{ color: item.color }}>
                      {item.value}
                    </Typography>
                  </Box>
                </Box>
                
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <Chip 
                    icon={getTrendIcon(item.trend)}
                    label={item.trend === 'up' ? '+2' : item.trend === 'down' ? '-1' : '0'}
                    color={getTrendColor(item.trend)}
                    size="small"
                    sx={{ 
                      borderRadius: 1,
                      fontWeight: 500,
                      '& .MuiChip-icon': { color: 'inherit' }
                    }}
                  />
                  <Typography variant="caption" color="text.secondary">
                    vs mois dernier
                  </Typography>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Grid container spacing={3}>
        {/* Liste des véhicules */}
        <Grid size={{ xs: 12, lg: 8 }}>
          <Card 
            sx={{ 
              borderRadius: 3,
              boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)',
            }}
          >
            <CardHeader
              title="Véhicules"
              titleTypographyProps={{ variant: 'h6', fontWeight: 600 }}
              action={
                <Button 
                  variant="outlined" 
                  size="small"
                  endIcon={<ArrowForward />}
                  sx={{ borderRadius: 2 }}
                >
                  <Box component="span" sx={{ display: { xs: 'none', sm: 'inline' } }}>
                    Voir tous
                  </Box>
                  <Box component="span" sx={{ display: { xs: 'inline', sm: 'none' } }}>
                    Tous
                  </Box>
                </Button>
              }
            />
            <Divider />
            <CardContent sx={{ p: 0 }}>
              <TableContainer>
                <Table>
                  <TableHead>
                    <TableRow>
                      <TableCell sx={{ fontWeight: 600 }}>Immatriculation</TableCell>
                      <TableCell sx={{ fontWeight: 600, display: { xs: 'none', md: 'table-cell' } }}>Modèle & Type</TableCell>
                      <TableCell sx={{ fontWeight: 600, display: { xs: 'none', lg: 'table-cell' } }}>Chauffeur</TableCell>
                      <TableCell sx={{ fontWeight: 600 }}>Statut</TableCell>
                      <TableCell sx={{ fontWeight: 600, display: { xs: 'none', lg: 'table-cell' } }}>Informations</TableCell>
                      <TableCell sx={{ fontWeight: 600 }} align="right">Actions</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {vehicles.map((vehicle) => (
                      <TableRow 
                        key={vehicle.id}
                        sx={{ 
                          '&:hover': { 
                            backgroundColor: 'action.hover',
                            transition: 'background-color 0.2s ease-in-out'
                          },
                        }}
                      >
                        <TableCell>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                            <Avatar 
                              sx={{ 
                                bgcolor: 'secondary.light',
                                width: 40,
                                height: 40,
                              }}
                            >
                              <DirectionsCar />
                            </Avatar>
                            <Box>
                              <Typography fontWeight={600}>
                                {vehicle.plate}
                              </Typography>
                              <Typography variant="caption" color="text.secondary">
                                {vehicle.model}
                              </Typography>
                            </Box>
                          </Box>
                        </TableCell>
                        <TableCell sx={{ display: { xs: 'none', md: 'table-cell' } }}>
                          <Typography fontWeight={500}>
                            {vehicle.model}
                          </Typography>
                          <Typography variant="body2" color="text.secondary">
                            {vehicle.type}
                          </Typography>
                        </TableCell>
                        <TableCell sx={{ display: { xs: 'none', lg: 'table-cell' } }}>
                          <Typography>{vehicle.driver}</Typography>
                        </TableCell>
                        <TableCell>
                          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                            <Chip 
                              icon={getStatusIcon(vehicle.status)}
                              label={getStatusLabel(vehicle.status)}
                              color={getStatusColor(vehicle.status)}
                              size="small"
                              sx={{ 
                                borderRadius: 1,
                                fontWeight: 500,
                                '& .MuiChip-icon': { color: 'inherit' }
                              }}
                            />
                            <Chip 
                              icon={getPerformanceIcon(vehicle.performance)}
                              label={`${vehicle.performance}%`}
                              color={getPerformanceColor(vehicle.performance)}
                              size="small"
                              sx={{ 
                                borderRadius: 1,
                                fontSize: '0.7rem',
                                fontWeight: 500,
                              }}
                            />
                          </Box>
                        </TableCell>
                        <TableCell sx={{ display: { xs: 'none', lg: 'table-cell' } }}>
                          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                              <LocalGasStation sx={{ fontSize: 14, color: 'text.secondary' }} />
                              <Typography variant="caption">{vehicle.fuelType}</Typography>
                            </Box>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                              <Speed sx={{ fontSize: 14, color: 'text.secondary' }} />
                              <Typography variant="caption">{vehicle.mileage}</Typography>
                            </Box>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                              <CalendarToday sx={{ fontSize: 14, color: 'text.secondary' }} />
                              <Typography variant="caption">
                                {new Date(vehicle.lastService).toLocaleDateString('fr-FR')}
                              </Typography>
                            </Box>
                          </Box>
                        </TableCell>
                        <TableCell align="right">
                          <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 1 }}>
                            <Tooltip title="Modifier">
                              <IconButton size="small" color="primary">
                                <Edit fontSize="small" />
                              </IconButton>
                            </Tooltip>
                            <Tooltip title="Supprimer">
                              <IconButton size="small" color="error">
                                <Delete fontSize="small" />
                              </IconButton>
                            </Tooltip>
                          </Box>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </CardContent>
          </Card>
        </Grid>

        {/* Informations rapides et statistiques */}
        <Grid size={{ xs: 12, lg: 4 }}>
          <Card 
            sx={{ 
              borderRadius: 3,
              boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)',
              height: '100%',
            }}
          >
            <CardHeader
              title="Statistiques de la flotte"
              titleTypographyProps={{ variant: 'h6', fontWeight: 600 }}
            />
            <Divider />
            <CardContent>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                <Box>
                  <Typography variant="body2" color="text.secondary" gutterBottom>
                    Performance moyenne
                  </Typography>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <LinearProgress 
                      variant="determinate" 
                      value={72}
                      sx={{
                        flex: 1,
                        height: 8,
                        borderRadius: 4,
                        backgroundColor: 'action.disabledBackground',
                        '& .MuiLinearProgress-bar': {
                          backgroundColor: 'warning.main',
                          borderRadius: 4,
                        },
                      }}
                    />
                    <Typography variant="body1" fontWeight={600} sx={{ color: 'warning.main' }}>
                      72%
                    </Typography>
                  </Box>
                </Box>
                
                <Box>
                  <Typography variant="body2" color="text.secondary" gutterBottom>
                    Répartition par type
                  </Typography>
                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                    {['Berline', 'SUV', 'Pick-up'].map((type) => (
                      <Box 
                        key={type} 
                        sx={{ 
                          display: 'flex', 
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          py: 1,
                          borderBottom: '1px solid',
                          borderColor: 'divider',
                          '&:last-child': { borderBottom: 'none' }
                        }}
                      >
                        <Typography variant="body2">{type}</Typography>
                        <Chip 
                          label={type === 'Berline' ? '2' : type === 'SUV' ? '1' : '1'}
                          size="small"
                          sx={{ borderRadius: 1 }}
                        />
                      </Box>
                    ))}
                  </Box>
                </Box>
                
                <Box>
                  <Typography variant="body2" color="text.secondary" gutterBottom>
                    Prochain entretien
                  </Typography>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <Avatar 
                      sx={{ 
                        width: 40, 
                        height: 40, 
                        bgcolor: 'warning.light',
                        color: 'warning.dark'
                      }}
                    >
                      <CarRepair />
                    </Avatar>
                    <Box>
                      <Typography variant="body1" fontWeight={500}>
                        15 Janvier 2024
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        Toyota Corolla
                      </Typography>
                    </Box>
                  </Box>
                </Box>
                
                <Box>
                  <Typography variant="body2" color="text.secondary" gutterBottom>
                    Équipe de maintenance
                  </Typography>
                  <AvatarGroup max={4} sx={{ justifyContent: 'flex-start' }}>
                    <Avatar sx={{ width: 32, height: 32, bgcolor: 'primary.main' }}>MT</Avatar>
                    <Avatar sx={{ width: 32, height: 32, bgcolor: 'secondary.main' }}>AK</Avatar>
                    <Avatar sx={{ width: 32, height: 32, bgcolor: 'warning.main' }}>JD</Avatar>
                  </AvatarGroup>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Actions rapides en bas */}
      <Grid container spacing={3} sx={{ mt: 3 }}>
        <Grid size={{ xs: 12 }}>
          <Card 
            sx={{ 
              borderRadius: 3,
              boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)',
            }}
          >
            <CardContent>
              <Box sx={{ 
                display: 'flex', 
                justifyContent: 'space-between', 
                alignItems: 'center',
                flexDirection: { xs: 'column', sm: 'row' },
                gap: 3
              }}>
                <Box sx={{ width: { xs: '100%', sm: 'auto' } }}>
                  <Typography variant="h6" fontWeight={600} gutterBottom>
                    Actions rapides
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Gérez votre flotte efficacement avec ces actions
                  </Typography>
                </Box>
                <Box sx={{ 
                  display: 'flex', 
                  gap: 2, 
                  flexWrap: 'wrap',
                  flexDirection: { xs: 'column', sm: 'row' },
                  width: { xs: '100%', sm: 'auto' }
                }}>
                  <Button 
                    variant="outlined" 
                    startIcon={<CarRepair />}
                    sx={{ 
                      borderRadius: 2,
                      width: { xs: '100%', sm: 'auto' }
                    }}
                  >
                    <Box component="span" sx={{ display: { xs: 'none', sm: 'inline' } }}>
                      Planifier entretien
                    </Box>
                    <Box component="span" sx={{ display: { xs: 'inline', sm: 'none' } }}>
                      Entretien
                    </Box>
                  </Button>
                  <Button 
                    variant="outlined" 
                    startIcon={<LocalGasStation />}
                    sx={{ 
                      borderRadius: 2,
                      width: { xs: '100%', sm: 'auto' }
                    }}
                  >
                    <Box component="span" sx={{ display: { xs: 'none', sm: 'inline' } }}>
                      Suivi carburant
                    </Box>
                    <Box component="span" sx={{ display: { xs: 'inline', sm: 'none' } }}>
                      Carburant
                    </Box>
                  </Button>
                  <Button 
                    variant="contained" 
                    endIcon={<ArrowForward />}
                    sx={{ 
                      borderRadius: 2,
                      width: { xs: '100%', sm: 'auto' }
                    }}
                  >
                    <Box component="span" sx={{ display: { xs: 'none', sm: 'inline' } }}>
                      Voir les rapports
                    </Box>
                    <Box component="span" sx={{ display: { xs: 'inline', sm: 'none' } }}>
                      Rapports
                    </Box>
                  </Button>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default VehiclesPage;