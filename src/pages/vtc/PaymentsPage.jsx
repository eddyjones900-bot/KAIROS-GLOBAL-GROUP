import React, { useState } from 'react';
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
  Tooltip,
  LinearProgress,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  InputAdornment,
  Stack,
  FormControlLabel,
  Switch,
  Alert
} from '@mui/material';
import {
  Add as AddIcon,
  Edit,
  Delete,
  AttachMoney,
  People,
  CalendarToday,
  MoreVert,
  ArrowForward,
  Download,
  FilterList,
  Receipt,
  TrendingUp,
  TrendingDown,
  TrendingFlat,
  CheckCircle,
  Warning,
  Error,
  Payment,
  AccountBalance,
  LocalAtm,
  MobileFriendly,
  CreditCard
} from '@mui/icons-material';

const PaymentsPage = () => {
  const [openDialog, setOpenDialog] = useState(false);
  const [selectedPayment, setSelectedPayment] = useState(null);
  const [filter, setFilter] = useState('all');

  // Données temporaires
  const payments = [
    {
      id: 1,
      date: '2024-01-15',
      driver: 'Jean Koffi',
      driverId: 1,
      amount: 125000,
      method: 'cash',
      status: 'paid',
      vehicle: 'Toyota Corolla',
      description: 'Versement hebdomadaire',
      receipt: true,
      period: '2024-01-08 to 2024-01-14'
    },
    {
      id: 2,
      date: '2024-01-12',
      driver: 'Paul Yao',
      driverId: 2,
      amount: 89000,
      method: 'mobile',
      status: 'paid',
      vehicle: 'Hyundai Tucson',
      description: 'Paiement courses spéciales',
      receipt: false,
      period: '2024-01-05 to 2024-01-11'
    },
    {
      id: 3,
      date: '2024-01-10',
      driver: 'Marc Assi',
      driverId: 3,
      amount: 45000,
      method: 'bank',
      status: 'pending',
      vehicle: 'Mercedes Classe C',
      description: 'Acompte sur salaire',
      receipt: true,
      period: '2024-01-01 to 2024-01-07'
    },
    {
      id: 4,
      date: '2024-01-08',
      driver: 'Luc Bamba',
      driverId: 4,
      amount: 185000,
      method: 'cash',
      status: 'paid',
      vehicle: 'Toyota Hilux',
      description: 'Versement mensuel',
      receipt: true,
      period: '2023-12-15 to 2024-01-07'
    },
    {
      id: 5,
      date: '2024-01-05',
      driver: 'Awa Diop',
      driverId: 5,
      amount: 75000,
      method: 'mobile',
      status: 'overdue',
      vehicle: 'Toyota Corolla',
      description: 'Paiement retardé',
      receipt: false,
      period: '2023-12-25 to 2024-01-04'
    },
  ];

  const drivers = [
    { id: 1, name: 'Jean Koffi', phone: '+225 07 12 34 56 78', status: 'active' },
    { id: 2, name: 'Paul Yao', phone: '+225 05 23 45 67 89', status: 'active' },
    { id: 3, name: 'Marc Assi', phone: '+225 01 98 76 54 32', status: 'inactive' },
    { id: 4, name: 'Luc Bamba', phone: '+225 07 65 43 21 09', status: 'active' },
    { id: 5, name: 'Awa Diop', phone: '+225 07 11 22 33 44', status: 'active' },
  ];

  const summaryCards = [
    {
      label: 'Total versements',
      value: 519000,
      change: 8.5,
      trend: 'up',
      color: 'primary.main',
      icon: <AttachMoney />,
      format: 'currency'
    },
    {
      label: 'Versements ce mois',
      value: 359000,
      change: 12.3,
      trend: 'up',
      color: 'success.main',
      icon: <CalendarToday />,
      format: 'currency'
    },
    {
      label: 'En attente',
      value: 45000,
      change: -5.2,
      trend: 'down',
      color: 'warning.main',
      icon: <Warning />,
      format: 'currency'
    },
    {
      label: 'Retard',
      value: 75000,
      change: 15.8,
      trend: 'up',
      color: 'error.main',
      icon: <Error />,
      format: 'currency'
    },
  ];

  const paymentMethods = [
    { id: 'cash', label: 'Espèces', icon: <LocalAtm />, color: 'success' },
    { id: 'mobile', label: 'Mobile Money', icon: <MobileFriendly />, color: 'info' },
    { id: 'bank', label: 'Virement bancaire', icon: <AccountBalance />, color: 'primary' },
    { id: 'card', label: 'Carte', icon: <CreditCard />, color: 'secondary' },
  ];

  const monthlyStats = [
    { month: 'Jan', amount: 519000, target: 600000 },
    { month: 'Déc', amount: 478000, target: 600000 },
    { month: 'Nov', amount: 542000, target: 600000 },
    { month: 'Oct', amount: 456000, target: 600000 },
  ];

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

  const getStatusColor = (status) => {
    switch (status) {
      case 'paid': return 'success';
      case 'pending': return 'warning';
      case 'overdue': return 'error';
      default: return 'default';
    }
  };

  const getStatusLabel = (status) => {
    switch (status) {
      case 'paid': return 'Payé';
      case 'pending': return 'En attente';
      case 'overdue': return 'En retard';
      default: return status;
    }
  };

  const getMethodColor = (methodId) => {
    const method = paymentMethods.find(m => m.id === methodId);
    return method ? method.color : 'default';
  };

  const getMethodIcon = (methodId) => {
    const method = paymentMethods.find(m => m.id === methodId);
    return method ? method.icon : <Payment />;
  };

  const getMethodLabel = (methodId) => {
    const method = paymentMethods.find(m => m.id === methodId);
    return method ? method.label : 'Autre';
  };

  const getTrendIcon = (trend) => {
    switch (trend) {
      case 'up': return <TrendingUp />;
      case 'down': return <TrendingDown />;
      default: return <TrendingFlat />;
    }
  };

  const getTrendColor = (trend) => {
    switch (trend) {
      case 'up': return 'success';
      case 'down': return 'error';
      default: return 'default';
    }
  };

  const totalPayments = payments.reduce((sum, payment) => sum + payment.amount, 0);
  const pendingPayments = payments.filter(p => p.status === 'pending')
    .reduce((sum, payment) => sum + payment.amount, 0);
  const paidPayments = payments.filter(p => p.status === 'paid')
    .reduce((sum, payment) => sum + payment.amount, 0);
  const overduePayments = payments.filter(p => p.status === 'overdue')
    .reduce((sum, payment) => sum + payment.amount, 0);

  const handleEdit = (payment) => {
    setSelectedPayment(payment);
    setOpenDialog(true);
  };

  const handleDelete = (paymentId) => {
    // À implémenter avec le hook
    console.log('Supprimer versement:', paymentId);
  };

  const handleDialogClose = () => {
    setOpenDialog(false);
    setSelectedPayment(null);
  };

  const filteredPayments = filter === 'all' 
    ? payments 
    : payments.filter(payment => payment.status === filter || payment.method === filter);

  const topDrivers = drivers.map(driver => {
    const driverPayments = payments.filter(p => p.driverId === driver.id);
    const total = driverPayments.reduce((sum, p) => sum + p.amount, 0);
    return { ...driver, total };
  }).sort((a, b) => b.total - a.total).slice(0, 3);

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
            Versements des Chauffeurs
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Gérez les versements et paiements des chauffeurs VTC et location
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
            startIcon={<Download />}
            sx={{ 
              borderRadius: 2,
              width: { xs: '100%', sm: 'auto' }
            }}
          >
            <Box component="span" sx={{ display: { xs: 'none', sm: 'inline' } }}>
              Exporter rapport
            </Box>
            <Box component="span" sx={{ display: { xs: 'inline', sm: 'none' } }}>
              Exporter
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
              Nouveau versement
            </Box>
            <Box component="span" sx={{ display: { xs: 'inline', sm: 'none' } }}>
              Ajouter
            </Box>
          </Button>
        </Box>
      </Box>

      {/* Grid des cartes de résumé */}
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
                      '& .MuiSvgIcon-root': { fontSize: 24 }
                    }}
                  >
                    {card.icon}
                  </Avatar>
                  <Box sx={{ flex: 1 }}>
                    <Typography variant="body2" color="text.secondary">
                      {card.label}
                    </Typography>
                    <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 1 }}>
                      <Typography variant="h4" fontWeight={700}>
                        {card.format === 'currency' ? formatCurrency(card.value) : card.value}
                      </Typography>
                    </Box>
                  </Box>
                </Box>
                
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <Chip 
                    icon={getTrendIcon(card.trend)}
                    label={`${Math.abs(card.change)}%`}
                    color={getTrendColor(card.trend)}
                    size="small"
                    sx={{ 
                      borderRadius: 1,
                      fontWeight: 500,
                      '& .MuiChip-icon': { 
                        color: 'inherit',
                        fontSize: 14
                      }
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
        {/* Tableau des versements */}
        <Grid size={{ xs: 12, lg: 8 }}>
          <Card 
            sx={{ 
              borderRadius: 3,
              boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)',
            }}
          >
            <CardHeader
              title="Versements récents"
              titleTypographyProps={{ variant: 'h6', fontWeight: 600 }}
              action={
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <FormControl size="small" sx={{ minWidth: 120 }}>
                    <InputLabel>Filtrer</InputLabel>
                    <Select
                      value={filter}
                      label="Filtrer"
                      onChange={(e) => setFilter(e.target.value)}
                    >
                      <MenuItem value="all">Tous</MenuItem>
                      <MenuItem value="paid">Payés</MenuItem>
                      <MenuItem value="pending">En attente</MenuItem>
                      <MenuItem value="overdue">En retard</MenuItem>
                      <MenuItem value="cash">Espèces</MenuItem>
                      <MenuItem value="mobile">Mobile Money</MenuItem>
                    </Select>
                  </FormControl>
                  <IconButton>
                    <FilterList />
                  </IconButton>
                </Box>
              }
            />
            <Divider />
            <CardContent sx={{ p: 0 }}>
              <TableContainer>
                <Table>
                  <TableHead>
                    <TableRow>
                      <TableCell sx={{ fontWeight: 600, display: { xs: 'none', md: 'table-cell' } }}>Date</TableCell>
                      <TableCell sx={{ fontWeight: 600, display: { xs: 'table-cell', md: 'none' } }}>Détails</TableCell>
                      <TableCell sx={{ fontWeight: 600, display: { xs: 'none', md: 'table-cell' } }}>Chauffeur</TableCell>
                      <TableCell sx={{ fontWeight: 600, display: { xs: 'none', md: 'table-cell' } }}>Période</TableCell>
                      <TableCell sx={{ fontWeight: 600 }}>Montant</TableCell>
                      <TableCell sx={{ fontWeight: 600, display: { xs: 'none', sm: 'table-cell' } }}>Méthode</TableCell>
                      <TableCell sx={{ fontWeight: 600, display: { xs: 'none', sm: 'table-cell' } }}>Statut</TableCell>
                      <TableCell sx={{ fontWeight: 600 }} align="right">Actions</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {filteredPayments.map((payment) => (
                      <TableRow 
                        key={payment.id}
                        sx={{ 
                          '&:hover': { 
                            backgroundColor: 'action.hover',
                            transition: 'background-color 0.2s ease-in-out'
                          },
                        }}
                      >
                        {/* Date - cachée sur mobile */}
                        <TableCell sx={{ display: { xs: 'none', md: 'table-cell' } }}>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <CalendarToday sx={{ fontSize: 14, color: 'text.secondary' }} />
                            <Typography variant="body2">
                              {formatDate(payment.date)}
                            </Typography>
                          </Box>
                        </TableCell>
                        
                        {/* Colonne compacte pour mobile */}
                        <TableCell sx={{ display: { xs: 'table-cell', md: 'none' } }}>
                          <Box>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                              <Avatar sx={{ width: 32, height: 32, bgcolor: 'secondary.light' }}>
                                <People sx={{ fontSize: 16 }} />
                              </Avatar>
                              <Box sx={{ flex: 1 }}>
                                <Typography variant="body2" fontWeight={600}>
                                  {payment.driver}
                                </Typography>
                                <Typography variant="caption" color="text.secondary" display="block">
                                  {formatDate(payment.date)}
                                </Typography>
                              </Box>
                            </Box>
                            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                              <Chip 
                                label={getStatusLabel(payment.status)}
                                size="small"
                                color={getStatusColor(payment.status)}
                                sx={{ 
                                  borderRadius: 1,
                                  fontWeight: 500,
                                }}
                              />
                              <Typography variant="body2" fontWeight={600} color="primary.main">
                                {formatCurrency(payment.amount)}
                              </Typography>
                            </Box>
                          </Box>
                        </TableCell>
                        
                        {/* Chauffeur - desktop */}
                        <TableCell sx={{ display: { xs: 'none', md: 'table-cell' } }}>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <Avatar sx={{ width: 32, height: 32, bgcolor: 'secondary.light' }}>
                              <People sx={{ fontSize: 16 }} />
                            </Avatar>
                            <Box>
                              <Typography variant="body2" fontWeight={600}>
                                {payment.driver}
                              </Typography>
                              <Typography variant="caption" color="text.secondary">
                                {payment.vehicle}
                              </Typography>
                            </Box>
                          </Box>
                        </TableCell>
                        
                        {/* Période - desktop */}
                        <TableCell sx={{ display: { xs: 'none', md: 'table-cell' } }}>
                          <Typography variant="body2">
                            {formatDate(payment.period.split(' to ')[0])} - {formatDate(payment.period.split(' to ')[1])}
                          </Typography>
                        </TableCell>
                        
                        {/* Montant - desktop */}
                        <TableCell sx={{ display: { xs: 'none', md: 'table-cell' } }}>
                          <Typography variant="body2" fontWeight={600} color="primary.main">
                            {formatCurrency(payment.amount)}
                          </Typography>
                        </TableCell>
                        
                        {/* Méthode - desktop et tablette */}
                        <TableCell sx={{ display: { xs: 'none', sm: 'table-cell' } }}>
                          <Chip 
                            label={getMethodLabel(payment.method)}
                            size="small"
                            color={getMethodColor(payment.method)}
                            icon={getMethodIcon(payment.method)}
                            sx={{ 
                              borderRadius: 1,
                              fontWeight: 500,
                              '& .MuiChip-icon': { 
                                color: 'inherit',
                                fontSize: 14
                              }
                            }}
                          />
                        </TableCell>
                        
                        {/* Statut - desktop et tablette */}
                        <TableCell sx={{ display: { xs: 'none', sm: 'table-cell' } }}>
                          <Chip 
                            label={getStatusLabel(payment.status)}
                            size="small"
                            color={getStatusColor(payment.status)}
                            sx={{ 
                              borderRadius: 1,
                              fontWeight: 500,
                            }}
                          />
                        </TableCell>
                        
                        {/* Actions */}
                        <TableCell align="right">
                          <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 1 }}>
                            {payment.receipt && (
                              <Tooltip title="Voir reçu">
                                <IconButton size="small" color="info">
                                  <Receipt fontSize="small" />
                                </IconButton>
                              </Tooltip>
                            )}
                            <Tooltip title="Modifier">
                              <IconButton size="small" color="primary" onClick={() => handleEdit(payment)}>
                                <Edit fontSize="small" />
                              </IconButton>
                            </Tooltip>
                            <Tooltip title="Supprimer">
                              <IconButton size="small" color="error" onClick={() => handleDelete(payment.id)}>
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

        {/* Statistiques et répartition */}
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
                {/* Top chauffeurs */}
                <Box>
                  <Typography variant="body2" color="text.secondary" gutterBottom>
                    Top chauffeurs (versements)
                  </Typography>
                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                    {topDrivers.map((driver, index) => (
                      <Box 
                        key={driver.id} 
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
                          <Avatar 
                            sx={{ 
                              width: 32, 
                              height: 32,
                              bgcolor: index === 0 ? 'warning.main' : 
                                      index === 1 ? 'secondary.main' : 
                                      'info.main'
                            }}
                          >
                            <Typography variant="caption" fontWeight={600}>
                              {driver.name.charAt(0)}
                            </Typography>
                          </Avatar>
                          <Box>
                            <Typography variant="body2" fontWeight={500}>
                              {driver.name}
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                              {driver.phone}
                            </Typography>
                          </Box>
                        </Box>
                        <Typography variant="body2" fontWeight={600}>
                          {formatCurrency(driver.total)}
                        </Typography>
                      </Box>
                    ))}
                  </Box>
                </Box>
                
                <Divider />
                
                {/* Évolution mensuelle */}
                <Box>
                  <Typography variant="body2" color="text.secondary" gutterBottom>
                    Évolution mensuelle
                  </Typography>
                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                    {monthlyStats.map((month) => (
                      <Box key={month.month} sx={{ mb: 2 }}>
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                          <Typography variant="caption" color="text.secondary">
                            {month.month} 2024
                          </Typography>
                          <Typography variant="caption" fontWeight={600}>
                            {formatCurrency(month.amount)}
                          </Typography>
                        </Box>
                        <LinearProgress 
                          variant="determinate" 
                          value={(month.amount / month.target) * 100}
                          sx={{
                            height: 6,
                            borderRadius: 3,
                            backgroundColor: 'action.disabledBackground',
                            '& .MuiLinearProgress-bar': {
                              backgroundColor: month.amount > month.target ? 'success.main' : 'warning.main',
                              borderRadius: 3,
                            },
                          }}
                        />
                      </Box>
                    ))}
                  </Box>
                </Box>
                
                <Box>
                  <Typography variant="body2" color="text.secondary" gutterBottom>
                    Répartition par statut
                  </Typography>
                  <Grid container spacing={2}>
                    <Grid size={{ xs: 6 }}>
                      <Box sx={{ textAlign: 'center' }}>
                        <Typography variant="h4" fontWeight={700} color="success.main">
                          {formatCurrency(paidPayments)}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          Payés
                        </Typography>
                      </Box>
                    </Grid>
                    <Grid size={{ xs: 3 }}>
                      <Box sx={{ textAlign: 'center' }}>
                        <Typography variant="h6" fontWeight={700} color="warning.main">
                          {formatCurrency(pendingPayments)}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          Attente
                        </Typography>
                      </Box>
                    </Grid>
                    <Grid size={{ xs: 3 }}>
                      <Box sx={{ textAlign: 'center' }}>
                        <Typography variant="h6" fontWeight={700} color="error.main">
                          {formatCurrency(overduePayments)}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          Retard
                        </Typography>
                      </Box>
                    </Grid>
                  </Grid>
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
                    Gérez vos versements efficacement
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
                    startIcon={<People />}
                    sx={{ 
                      borderRadius: 2,
                      width: { xs: '100%', sm: 'auto' }
                    }}
                  >
                    <Box component="span" sx={{ display: { xs: 'none', sm: 'inline' } }}>
                      Versement multiple
                    </Box>
                    <Box component="span" sx={{ display: { xs: 'inline', sm: 'none' } }}>
                      Multiple
                    </Box>
                  </Button>
                  <Button 
                    variant="outlined" 
                    startIcon={<CalendarToday />}
                    sx={{ 
                      borderRadius: 2,
                      width: { xs: '100%', sm: 'auto' }
                    }}
                  >
                    <Box component="span" sx={{ display: { xs: 'none', sm: 'inline' } }}>
                      Planifier paiements
                    </Box>
                    <Box component="span" sx={{ display: { xs: 'inline', sm: 'none' } }}>
                      Planifier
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
                      Rapports détaillés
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

      {/* Dialog d'ajout/édition */}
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
            {selectedPayment ? 'Modifier le versement' : 'Nouveau versement'}
          </Typography>
        </DialogTitle>
        
        <DialogContent sx={{ pt: 3 }}>
          <Stack spacing={3}>
            <Grid container spacing={2}>
              <Grid size={{ xs: 12, md: 6 }}>
                <FormControl fullWidth>
                  <InputLabel>Chauffeur</InputLabel>
                  <Select
                    label="Chauffeur"
                    defaultValue={selectedPayment?.driverId || ''}
                  >
                    {drivers.map((driver) => (
                      <MenuItem key={driver.id} value={driver.id}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <Avatar sx={{ width: 24, height: 24, bgcolor: 'secondary.light' }}>
                            <People sx={{ fontSize: 12 }} />
                          </Avatar>
                          {driver.name} ({driver.phone})
                        </Box>
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>
              <Grid size={{ xs: 12, md: 6 }}>
                <TextField
                  fullWidth
                  label="Date"
                  type="date"
                  defaultValue={selectedPayment?.date || new Date().toISOString().split('T')[0]}
                  InputLabelProps={{ shrink: true }}
                />
              </Grid>
            </Grid>

            <Grid container spacing={2}>
              <Grid size={{ xs: 12, md: 6 }}>
                <TextField
                  fullWidth
                  label="Montant (XOF)"
                  type="number"
                  defaultValue={selectedPayment?.amount || ''}
                  InputProps={{
                    startAdornment: <InputAdornment position="start">XOF</InputAdornment>,
                  }}
                />
              </Grid>
              <Grid size={{ xs: 12, md: 6 }}>
                <FormControl fullWidth>
                  <InputLabel>Méthode de paiement</InputLabel>
                  <Select
                    label="Méthode de paiement"
                    defaultValue={selectedPayment?.method || 'cash'}
                  >
                    {paymentMethods.map((method) => (
                      <MenuItem key={method.id} value={method.id}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          {method.icon}
                          {method.label}
                        </Box>
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>
            </Grid>

            <Grid container spacing={2}>
              <Grid size={{ xs: 12, md: 6 }}>
                <FormControl fullWidth>
                  <InputLabel>Statut</InputLabel>
                  <Select
                    label="Statut"
                    defaultValue={selectedPayment?.status || 'pending'}
                  >
                    <MenuItem value="paid">Payé</MenuItem>
                    <MenuItem value="pending">En attente</MenuItem>
                    <MenuItem value="overdue">En retard</MenuItem>
                  </Select>
                </FormControl>
              </Grid>
              <Grid size={{ xs: 12, md: 6 }}>
                <TextField
                  fullWidth
                  label="Véhicule"
                  defaultValue={selectedPayment?.vehicle || ''}
                  placeholder="Ex: AB-123-CD"
                />
              </Grid>
            </Grid>

            <TextField
              fullWidth
              label="Description"
              defaultValue={selectedPayment?.description || ''}
              multiline
              rows={2}
              placeholder="Ex: Versement hebdomadaire, prime, etc."
            />

            <Grid container spacing={2}>
              <Grid size={{ xs: 12, md: 6 }}>
                <TextField
                  fullWidth
                  label="Début période"
                  type="date"
                  defaultValue={selectedPayment?.period?.split(' to ')[0] || new Date().toISOString().split('T')[0]}
                  InputLabelProps={{ shrink: true }}
                />
              </Grid>
              <Grid size={{ xs: 12, md: 6 }}>
                <TextField
                  fullWidth
                  label="Fin période"
                  type="date"
                  defaultValue={selectedPayment?.period?.split(' to ')[1] || new Date().toISOString().split('T')[0]}
                  InputLabelProps={{ shrink: true }}
                />
              </Grid>
            </Grid>

            <FormControlLabel
              control={<Switch defaultChecked={selectedPayment?.receipt || false} />}
              label="Reçu disponible"
            />
          </Stack>
        </DialogContent>
        
        <DialogActions sx={{ p: 3, borderTop: 1, borderColor: 'divider' }}>
          <Button onClick={handleDialogClose} variant="outlined">
            Annuler
          </Button>
          <Button onClick={handleDialogClose} variant="contained">
            {selectedPayment ? 'Mettre à jour' : 'Enregistrer'}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default PaymentsPage;