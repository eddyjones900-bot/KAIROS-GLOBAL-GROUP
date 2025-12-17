import React from 'react';
import {
  Card,
  CardContent,
  Box,
  Typography,
  LinearProgress,
  Skeleton
} from '@mui/material';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import TrendingDownIcon from '@mui/icons-material/TrendingDown';
import HorizontalRuleIcon from '@mui/icons-material/HorizontalRule';
import { kairosColors } from '../../styles/theme';

const KpiCard = ({
  title,
  value,
  change,
  trend = 'neutral', // 'up' | 'down' | 'neutral'
  format = 'number', // 'number' | 'currency' | 'percentage'
  variant = 'financial', // 'financial' | 'construction' | 'vtc' | 'default'
  isLoading = false,
  icon,
  sx = {},
  ...props
}) => {
  // Configuration des tendances
  const trendConfig = {
    up: {
      icon: TrendingUpIcon,
      color: kairosColors.success.main,
      bgColor: `${kairosColors.success.main}1a`, // 10% opacity
    },
    down: {
      icon: TrendingDownIcon,
      color: kairosColors.error.main,
      bgColor: `${kairosColors.error.main}1a`,
    },
    neutral: {
      icon: HorizontalRuleIcon,
      color: kairosColors.grey[500],
      bgColor: `${kairosColors.grey[500]}1a`,
    },
  };

  // Variants de cartes
  const variantStyles = {
    financial: {
      background: `linear-gradient(135deg, ${kairosColors.grey[50]}, #e0f2fe)`,
      borderLeft: `4px solid ${kairosColors.primary.main}`,
    },
    construction: {
      background: `linear-gradient(135deg, #fffbeb, #fed7aa)`,
      borderLeft: `4px solid ${kairosColors.tertiary.main}`,
    },
    vtc: {
      background: `linear-gradient(135deg, ${kairosColors.grey[50]}, #e0e7ff)`,
      borderLeft: `4px solid ${kairosColors.secondary.main}`,
    },
    default: {
      background: kairosColors.background,
      borderLeft: `4px solid ${kairosColors.grey[300]}`,
    },
  };

  // Formatage des valeurs
  const formatValue = (val) => {
    if (val === undefined || val === null) return 'N/A';
    
    switch (format) {
      case 'currency':
        return new Intl.NumberFormat('fr-FR', {
          style: 'currency',
          currency: 'XOF',
          minimumFractionDigits: 0,
          maximumFractionDigits: 0,
        }).format(val);
      case 'percentage':
        return `${val}%`;
      default:
        return new Intl.NumberFormat('fr-FR').format(val);
    }
  };

  const { icon: TrendIcon, color: trendColor, bgColor: trendBgColor } = trendConfig[trend];
  const variantStyle = variantStyles[variant] || variantStyles.default;

  if (isLoading) {
    return (
      <Card 
        sx={{
          borderRadius: 3,
          boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)',
          ...sx
        }}
        {...props}
      >
        <CardContent>
          <Skeleton variant="text" width="60%" height={24} sx={{ mb: 1 }} />
          <Skeleton variant="text" width="40%" height={32} sx={{ mb: 2 }} />
          <Skeleton variant="text" width="30%" height={20} />
        </CardContent>
      </Card>
    );
  }

  return (
    <Card 
      sx={{
        borderRadius: 3,
        boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)',
        transition: 'all 0.2s ease-in-out',
        '&:hover': {
          transform: 'translateY(-2px)',
          boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
        },
        ...variantStyle,
        ...sx,
      }}
      {...props}
    >
      <CardContent>
        {/* Accent visuel */}
        <Box 
          sx={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: 4,
            height: '100%',
            backgroundColor: trendBgColor,
            borderTopLeftRadius: 12,
            borderBottomLeftRadius: 12,
          }}
        />
        
        <Box sx={{ pl: 1 }}>
          {/* Titre */}
          <Typography 
            variant="body2" 
            sx={{ 
              color: 'text.secondary',
              fontWeight: 500,
              mb: 1,
              display: 'flex',
              alignItems: 'center',
              gap: 1,
            }}
          >
            {icon && (
              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                {icon}
              </Box>
            )}
            {title}
          </Typography>

          {/* Valeur et tendance */}
          <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 2, mb: 2 }}>
            <Typography 
              variant="h4" 
              sx={{ 
                fontWeight: 700,
                fontFamily: 'Inter, sans-serif',
                color: 'text.primary',
              }}
            >
              {formatValue(value)}
            </Typography>
            
            {change !== undefined && (
              <Box 
                sx={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  px: 1.5,
                  py: 0.5,
                  borderRadius: 20,
                  backgroundColor: trendBgColor,
                  color: trendColor,
                  fontSize: '0.75rem',
                  fontWeight: 600,
                }}
              >
                <TrendIcon sx={{ fontSize: 14, mr: 0.5 }} />
                {Math.abs(change)}%
              </Box>
            )}
          </Box>

          {/* Barre de progression subtile */}
          {change !== undefined && (
            <Box sx={{ mt: 2 }}>
              <LinearProgress 
                variant="determinate" 
                value={Math.min(Math.abs(change) * 10, 100)}
                sx={{
                  height: 4,
                  borderRadius: 2,
                  backgroundColor: kairosColors.grey[200],
                  '& .MuiLinearProgress-bar': {
                    backgroundColor: trendColor,
                    borderRadius: 2,
                  },
                }}
              />
            </Box>
          )}
        </Box>
      </CardContent>
    </Card>
  );
};

export default KpiCard;