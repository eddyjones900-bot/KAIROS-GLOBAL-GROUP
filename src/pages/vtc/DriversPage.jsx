import React, { useState } from 'react';
import {
  Box,
  Typography,
  Button,
  Grid,
  Card,
  CardContent,
  CardHeader,
  Avatar,
  Chip,
  IconButton,
  Menu,
  MenuItem,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  FormControl,
  InputLabel,
  Select,
  Divider,
  Tooltip,
  LinearProgress,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper
} from '@mui/material';
import {
  Add as AddIcon,
  Phone,
  Person,
  Edit,
  Delete,
  MoreVert,
  CheckCircle,
  Cancel,
  Email,
  DirectionsCar,
  AttachMoney,
  ArrowForward,
  CalendarToday,
  Star,
  TrendingUp,
  TrendingDown,
  TrendingFlat
} from '@mui/icons-material';
import { kairosColors } from '../../styles/theme';

const DriversPage = () => {
  const [openDialog, setOpenDialog] = useState(false);
  const [selectedDriver, setSelectedDriver] = useState(null);
  const [anchorEl, setAnchorEl] = useState(null);
  const [drivers, setDrivers] = useState([
    { 
      id: 1, 
      name: 'Jean Koffi', 
      phone: '+225 07 12 34 56 78', 
      email: 'jean.koffi@example.com',
      status: 'active', 
      trips: 45,
      earnings: 1250000,
      license: 'AB123456',
      hireDate: '2024-01-15',
      vehicle: 'Toyota Corolla',
      rating: 4.8,
      performance: 95
    },
    { 
      id: 2, 
      name: 'Paul Yao', 
      phone: '+225 05 23 45 67 89', 
      email: 'paul.yao@example.com',
      status: 'active', 
      trips: 32,
      earnings: 890000,
      license: 'CD789012',
      hireDate: '2024-02-01',
      vehicle: 'Hyundai Tucson',
      rating: 4.5,
      performance: 88
    },
    { 
      id: 3, 
      name: 'Marc Assi', 
      phone: '+225 01 98 76 54 32', 
      email: 'marc.assi@example.com',
      status: 'inactive', 
      trips: 12,
      earnings: 320000,
      license: 'EF345678',
      hireDate: '2023-11-20',
      vehicle: 'Mercedes Classe C',
      rating: 4.2,
      performance: 65
    },
    { 
      id: 4, 
      name: 'Luc Bamba', 
      phone: '+225 07 65 43 21 09', 
      email: 'luc.bamba@example.com',
      status: 'active', 
      trips: 67,
      earnings: 1850000,
      license: 'GH901234',
      hireDate: '2023-12-10',
      vehicle: 'Toyota Hilux',
      rating: 4.9,
      performance: 98
    },
  ]);

  const handleMenuOpen = (event, driver) => {
    setAnchorEl(event.currentTarget);
    setSelectedDriver(driver);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
    setSelectedDriver(null);
  };

  const handleEdit = () => {
    setOpenDialog(true);
    handleMenuClose();
  };

  const handleDelete = () => {
    if (selectedDriver) {
      setDrivers(drivers.filter(d => d.id !== selectedDriver.id));
    }
    handleMenuClose();
  };

  const handleDialogClose = () => {
    setOpenDialog(false);
    setSelectedDriver(null);
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('fr-FR', {
      style: 'currency',
      currency: 'XOF',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('fr-FR');
  };

  const getPerformanceColor = (performance) => {
    if (performance >= 90) return 'success';
    if (performance >= 70) return 'warning';
    return 'error';
  };

  const getPerformanceIcon = (performance) => {
    if (performance >= 90) return <TrendingUp sx={{ fontSize: 14 }} />;
    if (performance >= 70) return <TrendingFlat sx={{ fontSize: 14 }} />;
    return <TrendingDown sx={{ fontSize: 14 }} />;
  };

  const stats = {
    total: drivers.length,
    active: drivers.filter(d => d.status === 'active').length,
    totalTrips: drivers.reduce((sum, d) => sum + d.trips, 0),
    totalEarnings: drivers.reduce((sum, d) => sum + d.earnings, 0),
    avgTrips: Math.round(drivers.reduce((sum, d) => sum + d.trips, 0) / drivers.length),
    avgRating: (drivers.reduce((sum, d) => sum + d.rating, 0) / drivers.length).toFixed(1),
    avgPerformance: Math.round(drivers.reduce((sum, d) => sum + d.performance, 0) / drivers.length),
  };

  const summaryCards = [
    {
      label: 'Chauffeurs actifs',
      value: stats.active,
      total: stats.total,
      color: 'success.main',
      icon: <CheckCircle />,
      trend: 'up'
    },
    {
      label: 'Courses totales',
      value: stats.totalTrips,
      color: 'secondary.main',
      icon: <DirectionsCar />,
      trend: 'up'
    },
    {
      label: 'Revenus générés',
      value: formatCurrency(stats.totalEarnings),
      color: 'primary.main',
      icon: <AttachMoney />,
      trend: 'up'
    },
    {
      label: 'Note moyenne',
      value: stats.avgRating,
      suffix: '/5',
      color: 'warning.main',
      icon: <Star />,
      trend: 'up'
    },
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
            Gestion des Chauffeurs
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Gérez vos chauffeurs VTC et location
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
            startIcon={<CalendarToday />}
            sx={{ 
              borderRadius: 2,
              width: { xs: '100%', sm: 'auto' }
            }}
          >
            <Box component="span" sx={{ display: { xs: 'none', sm: 'inline' } }}>
              Planning
            </Box>
            <Box component="span" sx={{ display: { xs: 'inline', sm: 'none' } }}>
              Planning
            </Box>
          </Button>
          <Button 
            variant="contained" 
            startIcon={<AddIcon />}
            onClick={() => setOpenDialog(true)}
            sx={{ 
              borderRadius: 2,
              width: { xs: '100%', sm: 'auto' }
            }}
          >
            <Box component="span" sx={{ display: { xs: 'none', sm: 'inline' } }}>
              Nouveau chauffeur
            </Box>
            <Box component="span" sx={{ display: { xs: 'inline', sm: 'none' } }}>
              Nouveau
            </Box>
          </Button>
        </Box>
      </Box>

      {/* Grid des cartes de résumé - MÊME QUE DASHBOARD */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        {summaryCards.map((card, index) => (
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
                      bgcolor: `${card.color}15`,
                      color: card.color,
                      width: 48,
                      height: 48,
                    }}
                  >
                    {React.cloneElement(card.icon, { fontSize: 'medium' })}
                  </Avatar>
                  <Box sx={{ flex: 1 }}>
                    <Typography variant="body2" color="text.secondary">
                      {card.label}
                    </Typography>
                    <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 1 }}>
                      <Typography variant="h4" fontWeight={700}>
                        {card.value}
                      </Typography>
                      {card.suffix && (
                        <Typography variant="body2" color="text.secondary">
                          {card.suffix}
                        </Typography>
                      )}
                    </Box>
                  </Box>
                </Box>
                
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <Chip 
                    icon={getTrendIcon(card.trend)}
                    label={card.trend === 'up' ? '+2' : card.trend === 'down' ? '-1' : '0'}
                    color={getTrendColor(card.trend)}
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

                {card.total && (
                  <Box sx={{ mt: 2 }}>
                    <LinearProgress 
                      variant="determinate" 
                      value={(card.value / card.total) * 100}
                      sx={{
                        height: 4,
                        borderRadius: 2,
                        backgroundColor: 'action.disabledBackground',
                        '& .MuiLinearProgress-bar': {
                          backgroundColor: card.color,
                          borderRadius: 2,
                        },
                      }}
                    />
                  </Box>
                )}
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Grid container spacing={3}>
        {/* Tableau des chauffeurs - TABLEAU RESPONSIF PERSONNALISÉ */}
        <Grid size={{ xs: 12, lg: 8 }}>
          <Card 
            sx={{ 
              borderRadius: 3,
              boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)',
            }}
          >
            <CardHeader
              title="Chauffeurs"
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
                      <TableCell sx={{ fontWeight: 600 }}>Chauffeur</TableCell>
                      <TableCell sx={{ fontWeight: 600, display: { xs: 'none', md: 'table-cell' } }}>Statut</TableCell>
                      <TableCell sx={{ fontWeight: 600, display: { xs: 'none', lg: 'table-cell' } }}>Performance</TableCell>
                      <TableCell sx={{ fontWeight: 600 }}>Courses</TableCell>
                      <TableCell sx={{ fontWeight: 600, display: { xs: 'none', lg: 'table-cell' } }}>Revenus</TableCell>
                      <TableCell sx={{ fontWeight: 600 }} align="right">Actions</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {drivers.map((driver) => (
                      <TableRow 
                        key={driver.id}
                        sx={{ 
                          '&:hover': { 
                            backgroundColor: 'action.hover',
                            transition: 'background-color 0.2s ease-in-out'
                          },
                        }}
                      >
                        <TableCell>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                            <Avatar sx={{ 
                              bgcolor: driver.status === 'active' ? kairosColors.secondary.main : kairosColors.grey[400],
                              width: 40,
                              height: 40
                            }}>
                              <Person />
                            </Avatar>
                            <Box>
                              <Typography variant="body2" fontWeight={600}>
                                {driver.name}
                              </Typography>
                              <Box sx={{ display: { xs: 'none', sm: 'flex' }, alignItems: 'center', gap: 1 }}>
                                <Email sx={{ fontSize: 12, color: 'text.secondary' }} />
                                <Typography variant="caption" color="text.secondary">
                                  {driver.email}
                                </Typography>
                              </Box>
                              <Typography variant="caption" color="text.secondary" sx={{ display: { xs: 'block', sm: 'none' } }}>
                                {driver.phone}
                              </Typography>
                            </Box>
                          </Box>
                        </TableCell>
                        <TableCell sx={{ display: { xs: 'none', md: 'table-cell' } }}>
                          <Chip 
                            label={driver.status === 'active' ? 'Actif' : 'Inactif'}
                            size="small"
                            color={driver.status === 'active' ? 'success' : 'default'}
                            icon={driver.status === 'active' ? <CheckCircle sx={{ fontSize: 14 }} /> : <Cancel sx={{ fontSize: 14 }} />}
                            sx={{ 
                              borderRadius: 1,
                              fontWeight: 500,
                              '& .MuiChip-icon': { color: 'inherit' }
                            }}
                          />
                        </TableCell>
                        <TableCell sx={{ display: { xs: 'none', lg: 'table-cell' } }}>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <Chip 
                              label={`${driver.performance}%`}
                              size="small"
                              color={getPerformanceColor(driver.performance)}
                              icon={getPerformanceIcon(driver.performance)}
                              sx={{ 
                                borderRadius: 1,
                                fontWeight: 500,
                                '& .MuiChip-icon': { color: 'inherit' }
                              }}
                            />
                            <Typography variant="caption" color="text.secondary">
                              {driver.rating}/5
                            </Typography>
                          </Box>
                        </TableCell>
                        <TableCell>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <DirectionsCar sx={{ fontSize: 16, color: 'text.secondary', display: { xs: 'none', sm: 'block' } }} />
                            <Box>
                              <Typography variant="body2" fontWeight={600}>
                                {driver.trips}
                              </Typography>
                              <Typography variant="caption" color="text.secondary">
                                courses
                              </Typography>
                            </Box>
                          </Box>
                        </TableCell>
                        <TableCell sx={{ display: { xs: 'none', lg: 'table-cell' } }}>
                          <Box>
                            <Typography variant="body2" fontWeight={600} color="primary">
                              {formatCurrency(driver.earnings)}
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                              {driver.trips > 0 ? formatCurrency(Math.round(driver.earnings / driver.trips)) : '0'} / course
                            </Typography>
                          </Box>
                        </TableCell>
                        <TableCell align="right">
                          <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 1 }}>
                            <Tooltip title="Modifier">
                              <IconButton 
                                size="small" 
                                color="primary"
                                onClick={(e) => handleMenuOpen(e, driver)}
                              >
                                <Edit fontSize="small" />
                              </IconButton>
                            </Tooltip>
                            <Tooltip title="Supprimer">
                              <IconButton 
                                size="small" 
                                color="error"
                                onClick={(e) => handleMenuOpen(e, driver)}
                              >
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

        {/* Statistiques et informations */}
        <Grid size={{ xs: 12, lg: 4 }}>
          <Card 
            sx={{ 
              borderRadius: 3,
              boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)',
              height: '100%',
            }}
          >
            <CardHeader
              title="Statistiques"
              titleTypographyProps={{ variant: 'h6', fontWeight: 600 }}
              action={
                <IconButton size="small">
                  <MoreVert fontSize="small" />
                </IconButton>
              }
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
                      value={stats.avgPerformance}
                      sx={{
                        flex: 1,
                        height: 8,
                        borderRadius: 4,
                        backgroundColor: 'action.disabledBackground',
                        '& .MuiLinearProgress-bar': {
                          backgroundColor: getPerformanceColor(stats.avgPerformance),
                          borderRadius: 4,
                        },
                      }}
                    />
                    <Typography variant="body1" fontWeight={600} sx={{ color: getPerformanceColor(stats.avgPerformance) }}>
                      {stats.avgPerformance}%
                    </Typography>
                  </Box>
                </Box>
                
                <Box>
                  <Typography variant="body2" color="text.secondary" gutterBottom>
                    Répartition par statut
                  </Typography>
                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                    {[
                      { label: 'Actifs', value: stats.active, color: 'success' },
                      { label: 'Inactifs', value: stats.total - stats.active, color: 'default' },
                    ].map((item) => (
                      <Box 
                        key={item.label} 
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
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <Box 
                            sx={{ 
                              width: 12, 
                              height: 12, 
                              borderRadius: '50%',
                              bgcolor: `${item.color}.main`
                            }} 
                          />
                          <Typography variant="body2">{item.label}</Typography>
                        </Box>
                        <Chip 
                          label={item.value}
                          size="small"
                          sx={{ borderRadius: 1 }}
                        />
                      </Box>
                    ))}
                  </Box>
                </Box>
                
                <Box>
                  <Typography variant="body2" color="text.secondary" gutterBottom>
                    Top performeur
                  </Typography>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <Avatar 
                      sx={{ 
                        bgcolor: 'success.light',
                        color: 'success.dark',
                        width: 40,
                        height: 40
                      }}
                    >
                      <Star />
                    </Avatar>
                    <Box>
                      <Typography variant="body1" fontWeight={500}>
                        Luc Bamba
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {formatCurrency(1850000)} • 4.9/5
                      </Typography>
                    </Box>
                  </Box>
                </Box>
                
                <Box>
                  <Typography variant="body2" color="text.secondary" gutterBottom>
                    Taux d'occupation moyen
                  </Typography>
                  <Typography variant="h4" fontWeight={700}>
                    {Math.round((stats.active / stats.total) * 100)}%
                  </Typography>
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
                    Gérez vos chauffeurs efficacement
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
                    startIcon={<CalendarToday />}
                    sx={{ 
                      borderRadius: 2,
                      width: { xs: '100%', sm: 'auto' }
                    }}
                  >
                    <Box component="span" sx={{ display: { xs: 'none', sm: 'inline' } }}>
                      Planifier rotation
                    </Box>
                    <Box component="span" sx={{ display: { xs: 'inline', sm: 'none' } }}>
                      Rotation
                    </Box>
                  </Button>
                  <Button 
                    variant="outlined" 
                    startIcon={<AttachMoney />}
                    sx={{ 
                      borderRadius: 2,
                      width: { xs: '100%', sm: 'auto' }
                    }}
                  >
                    <Box component="span" sx={{ display: { xs: 'none', sm: 'inline' } }}>
                      Gérer versements
                    </Box>
                    <Box component="span" sx={{ display: { xs: 'inline', sm: 'none' } }}>
                      Versements
                    </Box>
                  </Button>
                  <Button 
                    variant="contained" 
                    startIcon={<ArrowForward />}
                    sx={{ 
                      borderRadius: 2,
                      width: { xs: '100%', sm: 'auto' }
                    }}
                  >
                    <Box component="span" sx={{ display: { xs: 'none', sm: 'inline' } }}>
                      Rapports de performance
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

      {/* Menu contextuel */}
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleMenuClose}
        PaperProps={{
          elevation: 3,
          sx: {
            borderRadius: 2,
            minWidth: 180,
          },
        }}
      >
        <MenuItem onClick={handleEdit}>
          <Edit fontSize="small" sx={{ mr: 2, color: 'text.secondary' }} />
          Modifier
        </MenuItem>
        <MenuItem onClick={handleDelete} sx={{ color: 'error.main' }}>
          <Delete fontSize="small" sx={{ mr: 2 }} />
          Supprimer
        </MenuItem>
      </Menu>

      {/* Dialog d'édition/ajout */}
      <Dialog 
        open={openDialog} 
        onClose={handleDialogClose}
        maxWidth="sm"
        fullWidth
        PaperProps={{
          sx: {
            borderRadius: 3,
          },
        }}
      >
        <DialogTitle sx={{ borderBottom: 1, borderColor: 'divider', pb: 2 }}>
          <Typography variant="h6" fontWeight={600}>
            {selectedDriver ? 'Modifier le chauffeur' : 'Nouveau chauffeur'}
          </Typography>
        </DialogTitle>
        
        <DialogContent sx={{ pt: 3 }}>
          <Grid container spacing={3}>
            <Grid size={{ xs: 12, md: 6 }}>
              <TextField
                fullWidth
                label="Nom complet"
                defaultValue={selectedDriver?.name || ''}
                margin="normal"
              />
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <TextField
                fullWidth
                label="Téléphone"
                defaultValue={selectedDriver?.phone || ''}
                margin="normal"
              />
            </Grid>
            <Grid size={{ xs: 12 }}>
              <TextField
                fullWidth
                label="Email"
                type="email"
                defaultValue={selectedDriver?.email || ''}
                margin="normal"
              />
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <TextField
                fullWidth
                label="Numéro de permis"
                defaultValue={selectedDriver?.license || ''}
                margin="normal"
              />
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <FormControl fullWidth margin="normal">
                <InputLabel>Statut</InputLabel>
                <Select
                  label="Statut"
                  defaultValue={selectedDriver?.status || 'active'}
                >
                  <MenuItem value="active">Actif</MenuItem>
                  <MenuItem value="inactive">Inactif</MenuItem>
                </Select>
              </FormControl>
            </Grid>
          </Grid>
        </DialogContent>
        
        <DialogActions sx={{ p: 3, borderTop: 1, borderColor: 'divider' }}>
          <Button onClick={handleDialogClose} variant="outlined">
            Annuler
          </Button>
          <Button onClick={handleDialogClose} variant="contained">
            {selectedDriver ? 'Mettre à jour' : 'Ajouter'}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default DriversPage;