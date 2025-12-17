import React from 'react';
import {
  Card,
  CardContent,
  Box,
  Typography,
  Skeleton
} from '@mui/material';
import {
  TrendingUp,
  TrendingDown,
  TrendingFlat
} from '@mui/icons-material';

const KpiCard = ({
  title,
  value,
  change,
  trend = 'neutral', // 'up', 'down', 'neutral'
  icon,
  color = 'primary.main',
  loading = false,
  formatValue,
  sx = {},
  ...props
}) => {
  const getTrendIcon = () => {
    switch (trend) {
      case 'up':
        return <TrendingUp sx={{ color: 'success.main', fontSize: 16 }} />;
      case 'down':
        return <TrendingDown sx={{ color: 'error.main', fontSize: 16 }} />;
      default:
        return <TrendingFlat sx={{ color: 'text.secondary', fontSize: 16 }} />;
    }
  };

  const getTrendColor = () => {
    switch (trend) {
      case 'up':
        return 'success.main';
      case 'down':
        return 'error.main';
      default:
        return 'text.secondary';
    }
  };

  if (loading) {
    return (
      <Card sx={sx} {...props}>
        <CardContent>
          <Skeleton variant="text" width="60%" height={24} />
          <Skeleton variant="text" width="40%" height={32} sx={{ mt: 1 }} />
          <Skeleton variant="text" width="30%" height={20} sx={{ mt: 1 }} />
        </CardContent>
      </Card>
    );
  }

  return (
    <Card sx={sx} {...props}>
      <CardContent>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <Box sx={{ flex: 1 }}>
            <Typography variant="body2" color="text.secondary" gutterBottom>
              {title}
            </Typography>
            
            <Typography variant="h4" fontWeight={600} sx={{ mb: 1 }}>
              {formatValue ? formatValue(value) : value}
            </Typography>
            
            {change !== undefined && (
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                {getTrendIcon()}
                <Typography
                  variant="body2"
                  sx={{ color: getTrendColor() }}
                >
                  {change}
                </Typography>
              </Box>
            )}
          </Box>
          
          {icon && (
            <Box
              sx={{
                backgroundColor: `${color}15`, // 15 = ~10% opacity
                borderRadius: '50%',
                p: 1.5,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                ml: 2
              }}
            >
              <Box sx={{ color }}>
                {icon}
              </Box>
            </Box>
          )}
        </Box>
      </CardContent>
    </Card>
  );
};

export default KpiCard;