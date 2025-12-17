import React, { useState } from 'react';
import {
  Box,
  Grid,
  Typography,
  Button,
  Card,
  CardContent,
  CardHeader,
  Divider,
  Tabs,
  Tab,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
  Tooltip,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  TextField,
  InputAdornment,
  Chip,
  Alert,
  Stack,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Avatar,
  LinearProgress,
} from '@mui/material';
import {
  Download,
  Print,
  Email,
  PictureAsPdf,
  TrendingUp,
  TrendingDown,
  FilterList,
  CalendarToday,
  AttachMoney,
  People,
  DirectionsCar,
  LocalGasStation,
  Receipt,
  ArrowDropDown,
  ArrowDropUp,
  Refresh,
  Share,
  BarChart,
  PieChart,
  TableChart,
  MoreVert,
} from '@mui/icons-material';
import {
  BarChart as ReBarChart,
  Bar,
  LineChart as ReLineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as ReTooltip,
  Legend,
  ResponsiveContainer,
  PieChart as RePieChart,
  Pie,
  Cell,
} from 'recharts';

const ReportsVtcPage = () => {
  const [tabValue, setTabValue] = useState(0);
  const [dateRange, setDateRange] = useState({
    start: new Date(new Date().getFullYear(), new Date().getMonth(), 1),
    end: new Date(),
  });
  const [chartType, setChartType] = useState('bar');
  const [openExportDialog, setOpenExportDialog] = useState(false);

  // Données temporaires pour les rapports
  const monthlyData = [
    { month: 'Jan 2024', payments: 519000, expenses: 185000, profit: 334000 },
    { month: 'Fév 2024', payments: 456000, expenses: 192000, profit: 264000 },
    { month: 'Mar 2024', payments: 587000, expenses: 210000, profit: 377000 },
    { month: 'Avr 2024', payments: 632000, expenses: 225000, profit: 407000 },
    { month: 'Mai 2024', payments: 498000, expenses: 198000, profit: 300000 },
    { month: 'Juin 2024', payments: 712000, expenses: 245000, profit: 467000 },
  ];

  const driverStats = [
    { id: 1, name: 'Jean Koffi', totalPayments: 1250000, trips: 145, avgRating: 4.8, status: 'excellent' },
    { id: 2, name: 'Paul Yao', totalPayments: 980000, trips: 112, avgRating: 4.5, status: 'bon' },
    { id: 3, name: 'Marc Assi', totalPayments: 765000, trips: 89, avgRating: 4.2, status: 'moyen' },
    { id: 4, name: 'Luc Bamba', totalPayments: 1120000, trips: 132, avgRating: 4.7, status: 'excellent' },
    { id: 5, name: 'Awa Diop', totalPayments: 890000, trips: 105, avgRating: 4.4, status: 'bon' },
  ];

  const vehicleStats = [
    { id: 1, vehicle: 'AB-123-CD', model: 'Toyota Corolla', totalRevenue: 850000, expenses: 185000, utilization: 85 },
    { id: 2, vehicle: 'EF-456-GH', model: 'Hyundai Tucson', totalRevenue: 920000, expenses: 210000, utilization: 92 },
    { id: 3, vehicle: 'IJ-789-KL', model: 'Mercedes Classe C', totalRevenue: 1150000, expenses: 285000, utilization: 78 },
    { id: 4, vehicle: 'MN-012-OP', model: 'Toyota Hilux', totalRevenue: 680000, expenses: 165000, utilization: 72 },
    { id: 5, vehicle: 'QR-345-ST', model: 'Nissan Qashqai', totalRevenue: 760000, expenses: 195000, utilization: 81 },
  ];

  const expenseCategories = [
    { id: 1, category: 'Carburant', amount: 450000, percentage: 45 },
    { id: 2, category: 'Maintenance', amount: 250000, percentage: 25 },
    { id: 3, category: 'Assurance', amount: 150000, percentage: 15 },
    { id: 4, category: 'Entretien', amount: 80000, percentage: 8 },
    { id: 5, category: 'Divers', amount: 70000, percentage: 7 },
  ];

  const paymentMethods = [
    { id: 1, method: 'Espèces', amount: 1850000, percentage: 62 },
    { id: 2, method: 'Mobile Money', amount: 850000, percentage: 28 },
    { id: 3, method: 'Virement', amount: 300000, percentage: 10 },
  ];

  const summaryCards = [
    {
      id: 1,
      title: 'Revenus totaux',
      value: '3 000 000 XOF',
      change: 12.5,
      trend: 'up',
      icon: <AttachMoney />,
      color: 'primary.main',
    },
    {
      id: 2,
      title: 'Dépenses totales',
      value: '1 000 000 XOF',
      change: -8.3,
      trend: 'down',
      icon: <Receipt />,
      color: 'error.main',
    },
    {
      id: 3,
      title: 'Bénéfice net',
      value: '2 000 000 XOF',
      change: 15.2,
      trend: 'up',
      icon: <TrendingUp />,
      color: 'success.main',
    },
    {
      id: 4,
      title: 'Chauffeurs actifs',
      value: '5',
      change: 0,
      trend: 'flat',
      icon: <People />,
      color: 'info.main',
    },
  ];

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('fr-FR', {
      style: 'currency',
      currency: 'XOF',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const formatDate = (date) => {
    if (!(date instanceof Date)) {
      console.error('Invalid date object passed to formatDate:', date);
      return new Date().toISOString().split('T')[0];
    }
    return date.toISOString().split('T')[0];
  };

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };

  const handleExportDialogOpen = () => {
    setOpenExportDialog(true);
  };

  const handleExportDialogClose = () => {
    setOpenExportDialog(false);
  };

  const handleExport = (format) => {
    // Implémentation de la fonction d'export selon le format choisi
    switch(format) {
      case 'pdf':
        console.log('Export PDF en cours...');
        break;
      case 'excel':
        console.log('Export Excel en cours...');
        break;
      case 'csv':
        console.log('Export CSV en cours...');
        break;
      case 'print':
        console.log('Impression en cours...');
        break;
      case 'email':
        console.log('Envoi par email en cours...');
        break;
      case 'charts':
        console.log('Export des graphiques en cours...');
        break;
      default:
        console.log(`Export en format ${format} en cours...`);
    }
    handleExportDialogClose();
  };

  const COLORS = ['#1976d2', '#dc004e', '#4caf50', '#ff9800', '#9c27b0'];

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <Box sx={{ 
          bgcolor: 'background.paper',
          p: 2,
          borderRadius: 1,
          boxShadow: 3,
          border: '1px solid #e0e0e0',
        }}>
          <Typography variant="body2" fontWeight={600} gutterBottom>
            {label}
          </Typography>
          {payload.map((entry, index) => (
            <Typography key={index} variant="body2" sx={{ color: entry.color }}>
              {entry.name}: {formatCurrency(entry.value)}
            </Typography>
          ))}
        </Box>
      );
    }
    return null;
  };

  return (
    <Box sx={{ p: { xs: 2, md: 3 } }}>
      {/* En-tête */}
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
            Rapports VTC & Location
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Analyse détaillée des performances du module VTC
          </Typography>
        </Box>
        
        <Box sx={{ 
          display: 'flex', 
          alignItems: 'center', 
          gap: 2,
          flexDirection: { xs: 'column', sm: 'row' },
          width: { xs: '100%', sm: 'auto' }
        }}>
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
            <TextField
              label="Date de début"
              type="date"
              value={formatDate(dateRange.start)}
              onChange={(e) => setDateRange({...dateRange, start: new Date(e.target.value)})}
              InputLabelProps={{ shrink: true }}
              size="small"
              sx={{ width: { xs: '100%', sm: 150 } }}
            />
            <TextField
              label="Date de fin"
              type="date"
              value={formatDate(dateRange.end)}
              onChange={(e) => setDateRange({...dateRange, end: new Date(e.target.value)})}
              InputLabelProps={{ shrink: true }}
              size="small"
              sx={{ width: { xs: '100%', sm: 150 } }}
            />
          </Stack>
          
          <Button 
            variant="outlined" 
            startIcon={<FilterList />}
            sx={{ 
              borderRadius: 2,
              width: { xs: '100%', sm: 'auto' }
            }}
          >
            Plus de filtres
          </Button>
          
          <Button 
            variant="contained" 
            startIcon={<Download />}
            onClick={handleExportDialogOpen}
            sx={{ 
              borderRadius: 2,
              width: { xs: '100%', sm: 'auto' }
            }}
          >
            Exporter
          </Button>
        </Box>
      </Box>

      {/* Cartes de résumé */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        {summaryCards.map((card) => (
          <Grid item xs={12} sm={6} lg={3} key={card.id}>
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
                  <Box 
                    sx={{ 
                      width: 48,
                      height: 48,
                      borderRadius: 2,
                      bgcolor: `${card.color}15`,
                      color: card.color,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    {card.icon}
                  </Box>
                  <Box sx={{ flex: 1 }}>
                    <Typography variant="body2" color="text.secondary">
                      {card.title}
                    </Typography>
                    <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 1 }}>
                      <Typography variant="h4" fontWeight={700}>
                        {card.value}
                      </Typography>
                      <Chip 
                        label={`${Math.abs(card.change)}%`}
                        size="small"
                        color={card.trend === 'up' ? 'success' : card.trend === 'down' ? 'error' : 'default'}
                        icon={card.trend === 'up' ? <ArrowDropUp /> : card.trend === 'down' ? <ArrowDropDown /> : null}
                        sx={{ 
                          borderRadius: 1,
                          fontWeight: 500,
                          '& .MuiChip-icon': { color: 'inherit' }
                        }}
                      />
                    </Box>
                  </Box>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Tabs pour différents rapports */}
      <Card sx={{ borderRadius: 3, mb: 4 }}>
        <CardHeader
          title={
            <Tabs 
              value={tabValue} 
              onChange={handleTabChange}
              sx={{
                '& .MuiTab-root': {
                  textTransform: 'none',
                  fontWeight: 600,
                },
              }}
            >
              <Tab label="Performances financières" />
              <Tab label="Statistiques chauffeurs" />
              <Tab label="Performances véhicules" />
              <Tab label="Analyse des dépenses" />
            </Tabs>
          }
          action={
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <FormControl size="small" sx={{ minWidth: 120 }}>
                <InputLabel>Type de graphique</InputLabel>
                <Select
                  value={chartType}
                  label="Type de graphique"
                  onChange={(e) => setChartType(e.target.value)}
                >
                  <MenuItem value="bar">Barres</MenuItem>
                  <MenuItem value="line">Lignes</MenuItem>
                  <MenuItem value="pie">Camembert</MenuItem>
                </Select>
              </FormControl>
              <Button startIcon={<Refresh />} size="small">
                Actualiser
              </Button>
            </Box>
          }
        />
        <Divider />
        
        <CardContent>
          {/* Tab 1: Performances financières */}
          {tabValue === 0 && (
            <Box>
              <Grid container spacing={3}>
                <Grid item xs={12} lg={8}>
                  <Card sx={{ borderRadius: 3, mb: 3 }}>
                    <CardHeader
                      title="Évolution mensuelle"
                      titleTypographyProps={{ variant: 'h6', fontWeight: 600 }}
                    />
                    <CardContent>
                      <Box sx={{ height: 300 }}>
                        <ResponsiveContainer width="100%" height="100%">
                          {chartType === 'bar' ? (
                            <ReBarChart data={monthlyData}>
                              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                              <XAxis dataKey="month" />
                              <YAxis 
                                tickFormatter={(value) => 
                                  new Intl.NumberFormat('fr-FR', {
                                    notation: 'compact',
                                    compactDisplay: 'short',
                                  }).format(value)
                                }
                              />
                              <ReTooltip content={<CustomTooltip />} />
                              <Legend />
                              <Bar dataKey="payments" name="Revenus" fill="#1976d2" radius={[4, 4, 0, 0]} />
                              <Bar dataKey="expenses" name="Dépenses" fill="#dc004e" radius={[4, 4, 0, 0]} />
                              <Bar dataKey="profit" name="Bénéfice" fill="#4caf50" radius={[4, 4, 0, 0]} />
                            </ReBarChart>
                          ) : chartType === 'line' ? (
                            <ReLineChart data={monthlyData}>
                              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                              <XAxis dataKey="month" />
                              <YAxis 
                                tickFormatter={(value) => 
                                  new Intl.NumberFormat('fr-FR', {
                                    notation: 'compact',
                                    compactDisplay: 'short',
                                  }).format(value)
                                }
                              />
                              <ReTooltip content={<CustomTooltip />} />
                              <Legend />
                              <Line type="monotone" dataKey="payments" name="Revenus" stroke="#1976d2" strokeWidth={2} />
                              <Line type="monotone" dataKey="expenses" name="Dépenses" stroke="#dc004e" strokeWidth={2} />
                              <Line type="monotone" dataKey="profit" name="Bénéfice" stroke="#4caf50" strokeWidth={2} />
                            </ReLineChart>
                          ) : (
                            <RePieChart>
                              <Pie
                                data={monthlyData}
                                cx="50%"
                                cy="50%"
                                labelLine={false}
                                label={(entry) => `${entry.month}: ${formatCurrency(entry.profit)}`}
                                outerRadius={80}
                                fill="#8884d8"
                                dataKey="profit"
                              >
                                {monthlyData.map((entry, index) => (
                                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                ))}
                              </Pie>
                              <ReTooltip formatter={(value) => formatCurrency(value)} />
                              <Legend />
                            </RePieChart>
                          )}
                        </ResponsiveContainer>
                      </Box>
                    </CardContent>
                  </Card>
                </Grid>
                
                <Grid item xs={12} lg={4}>
                  <Card sx={{ borderRadius: 3 }}>
                    <CardHeader
                      title="Méthodes de paiement"
                      titleTypographyProps={{ variant: 'h6', fontWeight: 600 }}
                    />
                    <CardContent>
                      <Box sx={{ height: 250 }}>
                        <ResponsiveContainer width="100%" height="100%">
                          <RePieChart>
                            <Pie
                              data={paymentMethods}
                              cx="50%"
                              cy="50%"
                              labelLine={false}
                              label={(entry) => `${entry.method}: ${entry.percentage}%`}
                              outerRadius={80}
                              fill="#8884d8"
                              dataKey="amount"
                            >
                              {paymentMethods.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                              ))}
                            </Pie>
                            <ReTooltip formatter={(value) => formatCurrency(value)} />
                          </RePieChart>
                        </ResponsiveContainer>
                      </Box>
                    </CardContent>
                  </Card>
                </Grid>
              </Grid>
            </Box>
          )}

          {/* Tab 2: Statistiques chauffeurs */}
          {tabValue === 1 && (
            <Box>
              <TableContainer component={Paper} sx={{ borderRadius: 3 }}>
                <Table>
                  <TableHead>
                    <TableRow>
                      <TableCell sx={{ fontWeight: 600 }}>Chauffeur</TableCell>
                      <TableCell sx={{ fontWeight: 600 }} align="right">Revenus totaux</TableCell>
                      <TableCell sx={{ fontWeight: 600 }} align="right">Nombre de courses</TableCell>
                      <TableCell sx={{ fontWeight: 600 }} align="right">Note moyenne</TableCell>
                      <TableCell sx={{ fontWeight: 600 }} align="right">Statut</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {driverStats.map((driver) => (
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
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <Avatar sx={{ width: 32, height: 32, bgcolor: 'secondary.light' }}>
                              <People sx={{ fontSize: 16 }} />
                            </Avatar>
                            <Typography variant="body2" fontWeight={600}>
                              {driver.name}
                            </Typography>
                          </Box>
                        </TableCell>
                        <TableCell align="right">
                          <Typography variant="body2" fontWeight={600} color="primary.main">
                            {formatCurrency(driver.totalPayments)}
                          </Typography>
                        </TableCell>
                        <TableCell align="right">
                          <Typography variant="body2">{driver.trips}</Typography>
                        </TableCell>
                        <TableCell align="right">
                          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: 0.5 }}>
                            <Typography variant="body2">{driver.avgRating}</Typography>
                            <Box sx={{ color: 'warning.main' }}>★</Box>
                          </Box>
                        </TableCell>
                        <TableCell align="right">
                          <Chip 
                            label={driver.status}
                            size="small"
                            color={
                              driver.status === 'excellent' ? 'success' :
                              driver.status === 'bon' ? 'primary' : 'default'
                            }
                            sx={{ borderRadius: 1, fontWeight: 500 }}
                          />
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </Box>
          )}

          {/* Tab 3: Performances véhicules */}
          {tabValue === 2 && (
            <Box>
              <Grid container spacing={3}>
                <Grid item xs={12} lg={8}>
                  <TableContainer component={Paper} sx={{ borderRadius: 3 }}>
                    <Table>
                      <TableHead>
                        <TableRow>
                          <TableCell sx={{ fontWeight: 600 }}>Véhicule</TableCell>
                          <TableCell sx={{ fontWeight: 600 }}>Modèle</TableCell>
                          <TableCell sx={{ fontWeight: 600 }} align="right">Revenus</TableCell>
                          <TableCell sx={{ fontWeight: 600 }} align="right">Dépenses</TableCell>
                          <TableCell sx={{ fontWeight: 600 }} align="right">Taux d'utilisation</TableCell>
                          <TableCell sx={{ fontWeight: 600 }} align="right">Bénéfice</TableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {vehicleStats.map((vehicle) => (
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
                              <Typography variant="body2" fontWeight={600}>
                                {vehicle.vehicle}
                              </Typography>
                            </TableCell>
                            <TableCell>
                              <Typography variant="body2" color="text.secondary">
                                {vehicle.model}
                              </Typography>
                            </TableCell>
                            <TableCell align="right">
                              <Typography variant="body2" color="primary.main">
                                {formatCurrency(vehicle.totalRevenue)}
                              </Typography>
                            </TableCell>
                            <TableCell align="right">
                              <Typography variant="body2" color="error.main">
                                {formatCurrency(vehicle.expenses)}
                              </Typography>
                            </TableCell>
                            <TableCell align="right">
                              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end' }}>
                                <Typography variant="body2" mr={1}>{vehicle.utilization}%</Typography>
                                <LinearProgress 
                                  variant="determinate" 
                                  value={vehicle.utilization}
                                  sx={{
                                    width: 80,
                                    height: 8,
                                    borderRadius: 4,
                                    backgroundColor: 'action.disabledBackground',
                                    '& .MuiLinearProgress-bar': {
                                      backgroundColor: vehicle.utilization > 80 ? 'success.main' : 
                                                       vehicle.utilization > 60 ? 'warning.main' : 'error.main',
                                      borderRadius: 4,
                                    },
                                  }}
                                />
                              </Box>
                            </TableCell>
                            <TableCell align="right">
                              <Typography variant="body2" fontWeight={600} color="success.main">
                                {formatCurrency(vehicle.totalRevenue - vehicle.expenses)}
                              </Typography>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </TableContainer>
                </Grid>
                
                <Grid item xs={12} lg={4}>
                  <Card sx={{ borderRadius: 3, height: '100%' }}>
                    <CardHeader
                      title="Taux d'utilisation"
                      titleTypographyProps={{ variant: 'h6', fontWeight: 600 }}
                      action={
                        <IconButton size="small">
                          <MoreVert />
                        </IconButton>
                      }
                    />
                    <CardContent>
                      <Box sx={{ height: 250 }}>
                        <ResponsiveContainer width="100%" height="100%">
                          <ReBarChart
                            data={vehicleStats}
                            layout="vertical"
                          >
                            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                            <XAxis type="number" domain={[0, 100]} />
                            <YAxis type="category" dataKey="vehicle" />
                            <ReTooltip 
                              formatter={(value) => [`${value}%`, 'Utilisation']}
                            />
                            <Bar dataKey="utilization" name="Utilisation" fill="#1976d2" radius={[0, 4, 4, 0]} />
                          </ReBarChart>
                        </ResponsiveContainer>
                      </Box>
                    </CardContent>
                  </Card>
                </Grid>
              </Grid>
            </Box>
          )}

          {/* Tab 4: Analyse des dépenses */}
          {tabValue === 3 && (
            <Box>
              <Grid container spacing={3}>
                <Grid item xs={12} lg={6}>
                  <Card sx={{ borderRadius: 3 }}>
                    <CardHeader
                      title="Répartition des dépenses"
                      titleTypographyProps={{ variant: 'h6', fontWeight: 600 }}
                    />
                    <CardContent>
                      <Box sx={{ height: 300 }}>
                        <ResponsiveContainer width="100%" height="100%">
                          <RePieChart>
                            <Pie
                              data={expenseCategories}
                              cx="50%"
                              cy="50%"
                              labelLine={false}
                              label={(entry) => `${entry.category}: ${entry.percentage}%`}
                              outerRadius={80}
                              fill="#8884d8"
                              dataKey="amount"
                            >
                              {expenseCategories.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                              ))}
                            </Pie>
                            <ReTooltip formatter={(value) => formatCurrency(value)} />
                            <Legend />
                          </RePieChart>
                        </ResponsiveContainer>
                      </Box>
                    </CardContent>
                  </Card>
                </Grid>
                
                <Grid item xs={12} lg={6}>
                  <Card sx={{ borderRadius: 3 }}>
                    <CardHeader
                      title="Détails des dépenses"
                      titleTypographyProps={{ variant: 'h6', fontWeight: 600 }}
                    />
                    <CardContent>
                      <TableContainer>
                        <Table size="small">
                          <TableHead>
                            <TableRow>
                              <TableCell sx={{ fontWeight: 600 }}>Catégorie</TableCell>
                              <TableCell sx={{ fontWeight: 600 }} align="right">Montant</TableCell>
                              <TableCell sx={{ fontWeight: 600 }} align="right">Pourcentage</TableCell>
                            </TableRow>
                          </TableHead>
                          <TableBody>
                            {expenseCategories.map((category) => (
                              <TableRow key={category.id}>
                                <TableCell>
                                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                    <Box 
                                      sx={{ 
                                        width: 12,
                                        height: 12,
                                        borderRadius: '50%',
                                        bgcolor: COLORS[category.id % COLORS.length],
                                      }}
                                    />
                                    <Typography variant="body2">{category.category}</Typography>
                                  </Box>
                                </TableCell>
                                <TableCell align="right">
                                  <Typography variant="body2" fontWeight={600}>
                                    {formatCurrency(category.amount)}
                                  </Typography>
                                </TableCell>
                                <TableCell align="right">
                                  <Chip 
                                    label={`${category.percentage}%`}
                                    size="small"
                                    sx={{ borderRadius: 1, fontWeight: 500 }}
                                  />
                                </TableCell>
                              </TableRow>
                            ))}
                          </TableBody>
                        </Table>
                      </TableContainer>
                    </CardContent>
                  </Card>
                </Grid>
              </Grid>
            </Box>
          )}
        </CardContent>
      </Card>

      {/* Section d'export */}
      <Card sx={{ borderRadius: 3 }}>
        <CardHeader
          title="Options d'export"
          titleTypographyProps={{ variant: 'h6', fontWeight: 600 }}
        />
        <Divider />
        <CardContent>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6} md={3}>
              <Button
                fullWidth
                variant="outlined"
                startIcon={<PictureAsPdf />}
                onClick={() => handleExport('pdf')}
                sx={{ 
                  height: 100,
                  flexDirection: 'column',
                  borderRadius: 3,
                }}
              >
                <Typography variant="body1" fontWeight={600}>PDF</Typography>
                <Typography variant="caption" color="text.secondary">
                  Rapport détaillé
                </Typography>
              </Button>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Button
                fullWidth
                variant="outlined"
                startIcon={<TableChart />}
                onClick={() => handleExport('excel')}
                sx={{ 
                  height: 100,
                  flexDirection: 'column',
                  borderRadius: 3,
                }}
              >
                <Typography variant="body1" fontWeight={600}>Excel</Typography>
                <Typography variant="caption" color="text.secondary">
                  Données brutes
                </Typography>
              </Button>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Button
                fullWidth
                variant="outlined"
                startIcon={<BarChart />}
                onClick={() => handleExport('charts')}
                sx={{ 
                  height: 100,
                  flexDirection: 'column',
                  borderRadius: 3,
                }}
              >
                <Typography variant="body1" fontWeight={600}>Graphiques</Typography>
                <Typography variant="caption" color="text.secondary">
                  Visualisations
                </Typography>
              </Button>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Button
                fullWidth
                variant="outlined"
                startIcon={<Email />}
                onClick={() => handleExport('email')}
                sx={{ 
                  height: 100,
                  flexDirection: 'column',
                  borderRadius: 3,
                }}
              >
                <Typography variant="body1" fontWeight={600}>Email</Typography>
                <Typography variant="caption" color="text.secondary">
                  Envoyer par email
                </Typography>
              </Button>
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      {/* Dialog d'export */}
      <Dialog 
        open={openExportDialog} 
        onClose={handleExportDialogClose}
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
            Exporter le rapport
          </Typography>
        </DialogTitle>
        
        <DialogContent sx={{ pt: 3 }}>
          <Stack spacing={3}>
            <FormControl fullWidth>
              <InputLabel>Format d'export</InputLabel>
              <Select
                label="Format d'export"
                defaultValue="pdf"
              >
                <MenuItem value="pdf">PDF (Rapport détaillé)</MenuItem>
                <MenuItem value="excel">Excel (Données brutes)</MenuItem>
                <MenuItem value="csv">CSV (Pour import)</MenuItem>
                <MenuItem value="print">Impression directe</MenuItem>
              </Select>
            </FormControl>

            <FormControl fullWidth>
              <InputLabel>Période</InputLabel>
              <Select
                label="Période"
                defaultValue="current"
              >
                <MenuItem value="current">Période sélectionnée</MenuItem>
                <MenuItem value="month">Ce mois</MenuItem>
                <MenuItem value="quarter">Ce trimestre</MenuItem>
                <MenuItem value="year">Cette année</MenuItem>
                <MenuItem value="all">Toutes les données</MenuItem>
              </Select>
            </FormControl>

            <FormControl fullWidth>
              <InputLabel>Type de rapport</InputLabel>
              <Select
                label="Type de rapport"
                defaultValue="financial"
              >
                <MenuItem value="financial">Performances financières</MenuItem>
                <MenuItem value="drivers">Statistiques chauffeurs</MenuItem>
                <MenuItem value="vehicles">Performances véhicules</MenuItem>
                <MenuItem value="expenses">Analyse des dépenses</MenuItem>
                <MenuItem value="full">Rapport complet</MenuItem>
              </Select>
            </FormControl>

            <TextField
              fullWidth
              label="Email de destination"
              type="email"
              placeholder="exemple@kairos.com"
            />
          </Stack>
        </DialogContent>
        
        <DialogActions sx={{ p: 3, borderTop: 1, borderColor: 'divider' }}>
          <Button onClick={handleExportDialogClose} variant="outlined">
            Annuler
          </Button>
          <Button onClick={() => handleExport('pdf')} variant="contained">
            Générer l'export
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default ReportsVtcPage;