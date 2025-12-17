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
  Tooltip,
  LinearProgress
} from '@mui/material';
import {
  TrendingUp,
  TrendingDown,
  People,
  DirectionsCar,
  Construction,
  AttachMoney,
  MoreVert,
  CalendarToday,
  ArrowForward,
  Receipt,
  AccountBalance,
  BarChart,
  CheckCircle,
  Warning,
  Error,
  TrendingFlat,
  LocalGasStation,
  Speed,
  CarRepair,
  Euro
} from '@mui/icons-material';
import { useOrg } from '../contexts/OrgContext';
import KpiCard from '../components/dashboard/KpiCard';

const DashboardPage = () => {
  const { organization } = useOrg();

  // Cartes de résumé principal - Style similaire à VehiclePage
  const summaryCards = [
    {
      label: 'Chiffre d\'affaires VTC',
      value: '1,254,000',
      change: '+12.5%',
      color: 'secondary.main',
      icon: <DirectionsCar />,
      trend: 'up',
      suffix: 'XOF'
    },
    {
      label: 'Revenus Construction',
      value: '2,450,000',
      change: '+8.2%',
      color: 'warning.main',
      icon: <Construction />,
      trend: 'up',
      suffix: 'XOF'
    },
    {
      label: 'Dépenses totales',
      value: '1,850,000',
      change: '-5.3%',
      color: 'error.main',
      icon: <Receipt />,
      trend: 'down',
      suffix: 'XOF'
    },
    {
      label: 'Bénéfice net',
      value: '600,000',
      change: '+15.8%',
      color: 'success.main',
      icon: <AttachMoney />,
      trend: 'up',
      suffix: 'XOF'
    },
  ];

  // Cartes secondaires
  const secondaryCards = [
    {
      label: 'Chauffeurs actifs',
      value: '12',
      change: '+2',
      color: 'info.main',
      icon: <People />,
      trend: 'up'
    },
    {
      label: 'Véhicules en service',
      value: '8',
      change: '+1',
      color: 'secondary.main',
      icon: <DirectionsCar />,
      trend: 'up'
    },
    {
      label: 'Chantiers en cours',
      value: '3',
      change: '0',
      color: 'warning.main',
      icon: <Construction />,
      trend: 'neutral'
    },
    {
      label: 'Taux de complétion',
      value: '68%',
      change: '+4%',
      color: 'primary.main',
      icon: <BarChart />,
      trend: 'up'
    },
  ];

  const recentActivities = [
    { 
      id: 1, 
      action: 'Nouveau chauffeur ajouté', 
      user: 'Admin', 
      time: 'Il y a 2 heures',
      type: 'vtc',
      amount: null,
      icon: <People sx={{ fontSize: 16 }} />,
      color: 'secondary'
    },
    { 
      id: 2, 
      action: 'Versement enregistré', 
      user: 'Assistant', 
      time: 'Il y a 4 heures',
      type: 'financial',
      amount: 125000,
      icon: <Euro sx={{ fontSize: 16 }} />,
      color: 'success'
    },
    { 
      id: 3, 
      action: 'Dépense chantier validée', 
      user: 'Admin', 
      time: 'Il y a 1 jour',
      type: 'construction',
      amount: 450000,
      icon: <Construction sx={{ fontSize: 16 }} />,
      color: 'warning'
    },
    { 
      id: 4, 
      action: 'Véhicule mis en maintenance', 
      user: 'Assistant', 
      time: 'Il y a 2 jours',
      type: 'vtc',
      amount: null,
      icon: <CarRepair sx={{ fontSize: 16 }} />,
      color: 'info'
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

  const formatCurrency = (amount) => {
    if (!amount) return '';
    return new Intl.NumberFormat('fr-FR', {
      style: 'currency',
      currency: 'XOF',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const statsData = [
    { label: 'Objectif mensuel', value: 75, color: 'primary.main' },
    { label: 'Taux de satisfaction', value: 92, color: 'success.main' },
    { label: 'Taux d\'occupation VTC', value: 68, color: 'secondary.main' },
    { label: 'Progression chantiers', value: 45, color: 'warning.main' },
  ];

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
            Tableau de bord
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Vue d'ensemble des activités de {organization.name}
          </Typography>
        </Box>
        
        <Box sx={{ 
          display: 'flex', 
          alignItems: 'center', 
          gap: 2,
          flexDirection: { xs: 'column', sm: 'row' },
          width: { xs: '100%', sm: 'auto' }
        }}>
          <Chip 
            icon={<CalendarToday sx={{ fontSize: 16 }} />}
            label="Ce mois"
            variant="outlined"
            sx={{ 
              borderRadius: 2,
              width: { xs: '100%', sm: 'auto' },
              justifyContent: 'center'
            }}
          />
          <Button 
            variant="outlined" 
            endIcon={<ArrowForward />}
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
            startIcon={<BarChart />}
            sx={{ 
              borderRadius: 2,
              width: { xs: '100%', sm: 'auto' }
            }}
          >
            <Box component="span" sx={{ display: { xs: 'none', sm: 'inline' } }}>
              Générer rapport
            </Box>
            <Box component="span" sx={{ display: { xs: 'inline', sm: 'none' } }}>
              Générer
            </Box>
          </Button>
        </Box>
      </Box>

      {/* Grid des cartes principales */}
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
                    label={card.change}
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

      {/* Grid des cartes secondaires */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        {secondaryCards.map((card, index) => (
          <Grid key={index} size={{ xs: 12, sm: 6, md: 3 }}>
            <Card 
              sx={{ 
                borderRadius: 3,
                boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)',
                transition: 'all 0.2s ease-in-out',
                '&:hover': {
                  transform: 'translateY(-2px)',
                  boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                },
              }}
            >
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
                  <Avatar 
                    sx={{ 
                      bgcolor: `${card.color}15`,
                      color: card.color,
                      width: 40,
                      height: 40,
                    }}
                  >
                    {React.cloneElement(card.icon, { fontSize: 'small' })}
                  </Avatar>
                  <Chip 
                    icon={getTrendIcon(card.trend)}
                    label={card.change}
                    color={getTrendColor(card.trend)}
                    size="small"
                    sx={{ 
                      borderRadius: 1,
                      fontSize: '0.7rem',
                      fontWeight: 500,
                    }}
                  />
                </Box>
                
                <Typography variant="body2" color="text.secondary" gutterBottom>
                  {card.label}
                </Typography>
                <Typography variant="h5" fontWeight={700} sx={{ color: card.color }}>
                  {card.value}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Grid container spacing={3}>
        {/* Activités récentes */}
        <Grid size={{ xs: 12, lg: 8 }}>
          <Card 
            sx={{ 
              borderRadius: 3,
              boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)',
            }}
          >
            <CardHeader
              title="Activités récentes"
              titleTypographyProps={{ variant: 'h6', fontWeight: 600 }}
              action={
                <IconButton>
                  <MoreVert />
                </IconButton>
              }
            />
            <Divider />
            <CardContent sx={{ p: 0 }}>
              {recentActivities.map((activity) => (
                <Box
                  key={activity.id}
                  sx={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    p: 3,
                    borderBottom: '1px solid',
                    borderColor: 'divider',
                    '&:last-child': { borderBottom: 'none' },
                    '&:hover': { 
                      backgroundColor: 'action.hover',
                      transition: 'background-color 0.2s ease-in-out'
                    },
                  }}
                >
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <Avatar 
                      sx={{ 
                        width: 40,
                        height: 40,
                        bgcolor: `${activity.color}.light`,
                        color: `${activity.color}.dark`,
                      }}
                    >
                      {activity.icon}
                    </Avatar>
                    <Box>
                      <Typography variant="body1" fontWeight={500}>
                        {activity.action}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        Par {activity.user}
                      </Typography>
                    </Box>
                  </Box>
                  
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
                    {activity.amount && (
                      <Typography variant="body1" fontWeight={600} color="primary">
                        {formatCurrency(activity.amount)}
                      </Typography>
                    )}
                    <Typography variant="caption" color="text.secondary">
                      {activity.time}
                    </Typography>
                  </Box>
                </Box>
              ))}
            </CardContent>
          </Card>
        </Grid>

        {/* Statistiques et progression */}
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
                {statsData.map((stat, index) => (
                  <Box key={index}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                      <Typography variant="body2" color="text.secondary">
                        {stat.label}
                      </Typography>
                      <Typography variant="body2" fontWeight={600} sx={{ color: stat.color }}>
                        {stat.value}%
                      </Typography>
                    </Box>
                    <LinearProgress 
                      variant="determinate" 
                      value={stat.value}
                      sx={{
                        height: 6,
                        borderRadius: 3,
                        backgroundColor: 'action.disabledBackground',
                        '& .MuiLinearProgress-bar': {
                          backgroundColor: stat.color,
                          borderRadius: 3,
                        },
                      }}
                    />
                  </Box>
                ))}
                
                <Divider />
                
                <Box>
                  <Typography variant="body2" color="text.secondary" gutterBottom>
                    Organisation
                  </Typography>
                  <Typography variant="body1" fontWeight={600}>
                    {organization.name}
                  </Typography>
                </Box>
                
                <Box>
                  <Typography variant="body2" color="text.secondary" gutterBottom>
                    Devise par défaut
                  </Typography>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Avatar 
                      sx={{ 
                        width: 24, 
                        height: 24, 
                        bgcolor: 'primary.main',
                        fontSize: 12,
                        fontWeight: 600
                      }}
                    >
                      XOF
                    </Avatar>
                    <Typography variant="body1" fontWeight={500}>
                      Franc CFA
                    </Typography>
                  </Box>
                </Box>
                
                <Box>
                  <Typography variant="body2" color="text.secondary" gutterBottom>
                    Équipe active
                  </Typography>
                  <AvatarGroup max={4} sx={{ justifyContent: 'flex-start' }}>
                    <Avatar sx={{ width: 32, height: 32, bgcolor: 'primary.main' }}>A</Avatar>
                    <Avatar sx={{ width: 32, height: 32, bgcolor: 'secondary.main' }}>M</Avatar>
                    <Avatar sx={{ width: 32, height: 32, bgcolor: 'warning.main' }}>P</Avatar>
                    <Avatar sx={{ width: 32, height: 32, bgcolor: 'success.main' }}>L</Avatar>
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
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Box>
                  <Typography variant="h6" fontWeight={600} gutterBottom>
                    Actions rapides
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Accédez rapidement aux fonctions principales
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
                    startIcon={<DirectionsCar />}
                    sx={{ 
                      borderRadius: 2,
                      width: { xs: '100%', sm: 'auto' }
                    }}
                  >
                    <Box component="span" sx={{ display: { xs: 'none', sm: 'inline' } }}>
                      Nouveau versement VTC
                    </Box>
                    <Box component="span" sx={{ display: { xs: 'inline', sm: 'none' } }}>
                      VTC
                    </Box>
                  </Button>
                  <Button 
                    variant="outlined" 
                    startIcon={<Construction />}
                    sx={{ 
                      borderRadius: 2,
                      width: { xs: '100%', sm: 'auto' }
                    }}
                  >
                    <Box component="span" sx={{ display: { xs: 'none', sm: 'inline' } }}>
                      Ajouter dépense chantier
                    </Box>
                    <Box component="span" sx={{ display: { xs: 'inline', sm: 'none' } }}>
                      Chantier
                    </Box>
                  </Button>
                  <Button 
                    variant="contained" 
                    startIcon={<BarChart />}
                    sx={{ 
                      borderRadius: 2,
                      width: { xs: '100%', sm: 'auto' }
                    }}
                  >
                    <Box component="span" sx={{ display: { xs: 'none', sm: 'inline' } }}>
                      Voir rapports détaillés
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

export default DashboardPage;