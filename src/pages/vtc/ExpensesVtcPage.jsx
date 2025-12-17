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
  AvatarGroup,
  Tooltip,
  LinearProgress,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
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
  Alert,
  Stack,
  Switch,
  FormControlLabel
} from '@mui/material';
import {
  Add as AddIcon,
  Edit,
  Delete,
  Receipt,
  AttachMoney,
  LocalGasStation,
  CarRepair,
  Description,
  CalendarToday,
  MoreVert,
  ArrowForward,
  Download,
  FilterList,
  Search,
  TrendingUp,
  TrendingDown,
  TrendingFlat,
  CheckCircle,
  Warning,
  Error,
  Category as CategoryIcon,
  Payment
} from '@mui/icons-material';

const ExpensesVtcPage = () => {
  const [openDialog, setOpenDialog] = useState(false);
  const [selectedExpense, setSelectedExpense] = useState(null);
  const [filter, setFilter] = useState('all');

  // Données temporaires
  const expenses = [
    {
      id: 1,
      date: '2024-01-15',
      category: 'carburant',
      description: 'Plein diesel Hyundai Tucson',
      amount: 65000,
      vehicle: 'EF-456-GH',
      driver: 'Paul Yao',
      status: 'paid',
      receipt: true
    },
    {
      id: 2,
      date: '2024-01-12',
      category: 'maintenance',
      description: 'Révision Toyota Corolla',
      amount: 125000,
      vehicle: 'AB-123-CD',
      driver: 'Jean Koffi',
      status: 'pending',
      receipt: false
    },
    {
      id: 3,
      date: '2024-01-10',
      category: 'assurance',
      description: 'Assurance annuelle Mercedes',
      amount: 450000,
      vehicle: 'IJ-789-KL',
      driver: 'Marc Assi',
      status: 'paid',
      receipt: true
    },
    {
      id: 4,
      date: '2024-01-08',
      category: 'entretien',
      description: 'Nettoyage intérieur véhicules',
      amount: 35000,
      vehicle: 'MN-012-OP',
      driver: 'Luc Bamba',
      status: 'paid',
      receipt: true
    },
    {
      id: 5,
      date: '2024-01-05',
      category: 'carburant',
      description: 'Plein essence Toyota Hilux',
      amount: 72000,
      vehicle: 'MN-012-OP',
      driver: 'Luc Bamba',
      status: 'pending',
      receipt: false
    },
  ];

  const categories = [
    { id: 'carburant', label: 'Carburant', color: 'primary', icon: <LocalGasStation /> },
    { id: 'maintenance', label: 'Maintenance', color: 'warning', icon: <CarRepair /> },
    { id: 'assurance', label: 'Assurance', color: 'info', icon: <Description /> },
    { id: 'entretien', label: 'Entretien', color: 'success', icon: <CheckCircle /> },
    { id: 'pneus', label: 'Pneus', color: 'secondary', icon: <CarRepair /> },
    { id: 'divers', label: 'Divers', color: 'default', icon: <CategoryIcon /> },
  ];

  const summaryCards = [
    {
      label: 'Dépenses ce mois',
      value: 747000,
      change: 12.5,
      trend: 'up',
      color: 'primary.main',
      icon: <AttachMoney />,
      format: 'currency'
    },
    {
      label: 'Dépenses carburant',
      value: 137000,
      change: -5.3,
      trend: 'down',
      color: 'warning.main',
      icon: <LocalGasStation />,
      format: 'currency'
    },
    {
      label: 'Dépenses maintenance',
      value: 125000,
      change: 8.2,
      trend: 'up',
      color: 'error.main',
      icon: <CarRepair />,
      format: 'currency'
    },
    {
      label: 'Factures en attente',
      value: 197000,
      change: 15.8,
      trend: 'up',
      color: 'secondary.main',
      icon: <Receipt />,
      format: 'currency'
    },
  ];

  const monthlyExpenses = [
    { month: 'Jan', amount: 747000, target: 800000 },
    { month: 'Déc', amount: 684000, target: 800000 },
    { month: 'Nov', amount: 712000, target: 800000 },
    { month: 'Oct', amount: 658000, target: 800000 },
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

  const getCategoryColor = (categoryId) => {
    const category = categories.find(c => c.id === categoryId);
    return category ? category.color : 'default'; // TOUJOURS retourner une string
  };

  const getCategoryIcon = (categoryId) => {
    const category = categories.find(c => c.id === categoryId);
    return category ? category.icon : <CategoryIcon />;
  };

  const getCategoryLabel = (categoryId) => {
    const category = categories.find(c => c.id === categoryId);
    return category ? category.label : 'Autre';
  };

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

  const totalExpenses = expenses.reduce((sum, expense) => sum + expense.amount, 0);
  const pendingExpenses = expenses.filter(e => e.status === 'pending')
    .reduce((sum, expense) => sum + expense.amount, 0);
  const paidExpenses = expenses.filter(e => e.status === 'paid')
    .reduce((sum, expense) => sum + expense.amount, 0);

  const handleEdit = (expense) => {
    setSelectedExpense(expense);
    setOpenDialog(true);
  };

  const handleDelete = (expenseId) => {
    // À implémenter avec le hook
    console.log('Supprimer dépense:', expenseId);
  };

  const handleDialogClose = () => {
    setOpenDialog(false);
    setSelectedExpense(null);
  };

  const filteredExpenses = filter === 'all' 
    ? expenses 
    : expenses.filter(expense => expense.category === filter || expense.status === filter);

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
            Dépenses VTC & Location
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Gérez les dépenses liées aux activités VTC et location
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
              Nouvelle dépense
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
        {/* Tableau des dépenses */}
        <Grid size={{ xs: 12, lg: 8 }}>
          <Card 
            sx={{ 
              borderRadius: 3,
              boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)',
            }}
          >
            <CardHeader
              title="Dépenses récentes"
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
                      <MenuItem value="all">Toutes</MenuItem>
                      <MenuItem value="carburant">Carburant</MenuItem>
                      <MenuItem value="maintenance">Maintenance</MenuItem>
                      <MenuItem value="paid">Payées</MenuItem>
                      <MenuItem value="pending">En attente</MenuItem>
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
                      <TableCell sx={{ fontWeight: 600 }}>Date</TableCell>
                      <TableCell sx={{ fontWeight: 600 }}>Catégorie</TableCell>
                      <TableCell sx={{ fontWeight: 600, display: { xs: 'none', md: 'table-cell' } }}>Description</TableCell>
                      <TableCell sx={{ fontWeight: 600, display: { xs: 'none', lg: 'table-cell' } }}>Véhicule</TableCell>
                      <TableCell sx={{ fontWeight: 600 }}>Montant</TableCell>
                      <TableCell sx={{ fontWeight: 600 }}>Statut</TableCell>
                      <TableCell sx={{ fontWeight: 600 }} align="right">Actions</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {filteredExpenses.map((expense) => (
                      <TableRow 
                        key={expense.id}
                        sx={{ 
                          '&:hover': { 
                            backgroundColor: 'action.hover',
                            transition: 'background-color 0.2s ease-in-out'
                          },
                        }}
                      >
                        <TableCell>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <CalendarToday sx={{ fontSize: 14, color: 'text.secondary' }} />
                            <Typography variant="body2">
                              {formatDate(expense.date)}
                            </Typography>
                          </Box>
                        </TableCell>
                        <TableCell>
                          <Chip 
                            label={getCategoryLabel(expense.category)}
                            size="small"
                            color={getCategoryColor(expense.category)}
                            icon={getCategoryIcon(expense.category)}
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
                        <TableCell sx={{ display: { xs: 'none', md: 'table-cell' } }}>
                          <Typography variant="body2">
                            {expense.description}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            {expense.driver}
                          </Typography>
                        </TableCell>
                        <TableCell sx={{ display: { xs: 'none', lg: 'table-cell' } }}>
                          <Typography variant="body2" fontWeight={500}>
                            {expense.vehicle}
                          </Typography>
                        </TableCell>
                        <TableCell>
                          <Typography variant="body2" fontWeight={600} color="error.main">
                            {formatCurrency(expense.amount)}
                          </Typography>
                        </TableCell>
                        <TableCell>
                          <Chip 
                            label={getStatusLabel(expense.status)}
                            size="small"
                            color={getStatusColor(expense.status)}
                            sx={{ 
                              borderRadius: 1,
                              fontWeight: 500,
                            }}
                          />
                        </TableCell>
                        <TableCell align="right">
                          <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 1 }}>
                            {expense.receipt && (
                              <Tooltip title="Voir reçu">
                                <IconButton size="small" color="info">
                                  <Receipt fontSize="small" />
                                </IconButton>
                              </Tooltip>
                            )}
                            <Tooltip title="Modifier">
                              <IconButton size="small" color="primary" onClick={() => handleEdit(expense)}>
                                <Edit fontSize="small" />
                              </IconButton>
                            </Tooltip>
                            <Tooltip title="Supprimer">
                              <IconButton size="small" color="error" onClick={() => handleDelete(expense.id)}>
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
              title="Répartition des dépenses"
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
                {/* Répartition par catégorie */}
                <Box>
                  <Typography variant="body2" color="text.secondary" gutterBottom>
                    Par catégorie
                  </Typography>
                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                    {categories.map((category) => {
                      const categoryExpenses = expenses.filter(e => e.category === category.id);
                      const total = categoryExpenses.reduce((sum, e) => sum + e.amount, 0);
                      const percentage = totalExpenses > 0 ? Math.round((total / totalExpenses) * 100) : 0;
                      
                      return (
                        <Box 
                          key={category.id} 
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
                                width: 24, 
                                height: 24,
                                bgcolor: `${category.color}.light`,
                                color: `${category.color}.dark`
                              }}
                            >
                              {React.cloneElement(category.icon, { fontSize: 'small' })}
                            </Avatar>
                            <Typography variant="body2">{category.label}</Typography>
                          </Box>
                          <Box sx={{ textAlign: 'right' }}>
                            <Typography variant="body2" fontWeight={600}>
                              {formatCurrency(total)}
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                              {percentage}%
                            </Typography>
                          </Box>
                        </Box>
                      );
                    })}
                  </Box>
                </Box>
                
                <Divider />
                
                {/* Dépenses mensuelles */}
                <Box>
                  <Typography variant="body2" color="text.secondary" gutterBottom>
                    Évolution mensuelle
                  </Typography>
                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                    {monthlyExpenses.map((month) => (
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
                              backgroundColor: month.amount > month.target ? 'error.main' : 'success.main',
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
                    Statut des paiements
                  </Typography>
                  <Grid container spacing={2}>
                    <Grid size={{ xs: 6 }}>
                      <Box sx={{ textAlign: 'center' }}>
                        <Typography variant="h4" fontWeight={700} color="success.main">
                          {formatCurrency(paidExpenses)}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          Payées
                        </Typography>
                      </Box>
                    </Grid>
                    <Grid size={{ xs: 6 }}>
                      <Box sx={{ textAlign: 'center' }}>
                        <Typography variant="h4" fontWeight={700} color="warning.main">
                          {formatCurrency(pendingExpenses)}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          En attente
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
                    Gérez vos dépenses efficacement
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
                    startIcon={<LocalGasStation />}
                    sx={{ 
                      borderRadius: 2,
                      width: { xs: '100%', sm: 'auto' }
                    }}
                  >
                    <Box component="span" sx={{ display: { xs: 'none', sm: 'inline' } }}>
                      Saisie carburant rapide
                    </Box>
                    <Box component="span" sx={{ display: { xs: 'inline', sm: 'none' } }}>
                      Carburant
                    </Box>
                  </Button>
                  <Button 
                    variant="outlined" 
                    startIcon={<Payment />}
                    sx={{ 
                      borderRadius: 2,
                      width: { xs: '100%', sm: 'auto' }
                    }}
                  >
                    <Box component="span" sx={{ display: { xs: 'none', sm: 'inline' } }}>
                      Paiement multiple
                    </Box>
                    <Box component="span" sx={{ display: { xs: 'inline', sm: 'none' } }}>
                      Paiements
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
                      Voir les rapports détaillés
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
            {selectedExpense ? 'Modifier la dépense' : 'Nouvelle dépense'}
          </Typography>
        </DialogTitle>
        
        <DialogContent sx={{ pt: 3 }}>
          <Stack spacing={3}>
            <Grid container spacing={2}>
              <Grid size={{ xs: 12, md: 6 }}>
                <TextField
                  fullWidth
                  label="Date"
                  type="date"
                  defaultValue={selectedExpense?.date || new Date().toISOString().split('T')[0]}
                  InputLabelProps={{ shrink: true }}
                />
              </Grid>
              <Grid size={{ xs: 12, md: 6 }}>
                <FormControl fullWidth>
                  <InputLabel>Catégorie</InputLabel>
                  <Select
                    label="Catégorie"
                    defaultValue={selectedExpense?.category || 'carburant'}
                  >
                    {categories.map((category) => (
                      <MenuItem key={category.id} value={category.id}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          {React.cloneElement(category.icon, { fontSize: 'small' })}
                          {category.label}
                        </Box>
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>
            </Grid>

            <TextField
              fullWidth
              label="Description"
              defaultValue={selectedExpense?.description || ''}
              multiline
              rows={2}
            />

            <Grid container spacing={2}>
              <Grid size={{ xs: 12, md: 6 }}>
                <TextField
                  fullWidth
                  label="Montant (XOF)"
                  type="number"
                  defaultValue={selectedExpense?.amount || ''}
                  InputProps={{
                    startAdornment: <InputAdornment position="start">XOF</InputAdornment>,
                  }}
                />
              </Grid>
              <Grid size={{ xs: 12, md: 6 }}>
                <FormControl fullWidth>
                  <InputLabel>Statut</InputLabel>
                  <Select
                    label="Statut"
                    defaultValue={selectedExpense?.status || 'pending'}
                  >
                    <MenuItem value="paid">Payé</MenuItem>
                    <MenuItem value="pending">En attente</MenuItem>
                    <MenuItem value="overdue">En retard</MenuItem>
                  </Select>
                </FormControl>
              </Grid>
            </Grid>

            <Grid container spacing={2}>
              <Grid size={{ xs: 12, md: 6 }}>
                <TextField
                  fullWidth
                  label="Véhicule"
                  defaultValue={selectedExpense?.vehicle || ''}
                  placeholder="Ex: AB-123-CD"
                />
              </Grid>
              <Grid size={{ xs: 12, md: 6 }}>
                <TextField
                  fullWidth
                  label="Chauffeur"
                  defaultValue={selectedExpense?.driver || ''}
                />
              </Grid>
            </Grid>

            <FormControlLabel
              control={<Switch defaultChecked={selectedExpense?.receipt || false} />}
              label="Reçu disponible"
            />
          </Stack>
        </DialogContent>
        
        <DialogActions sx={{ p: 3, borderTop: 1, borderColor: 'divider' }}>
          <Button onClick={handleDialogClose} variant="outlined">
            Annuler
          </Button>
          <Button onClick={handleDialogClose} variant="contained">
            {selectedExpense ? 'Mettre à jour' : 'Enregistrer'}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default ExpensesVtcPage;