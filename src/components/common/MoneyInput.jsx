import React from 'react';
import { TextField, InputAdornment } from '@mui/material';
import { useField } from 'formik';
import { formatCurrency } from '../../utils/format';

const MoneyInput = ({
  name,
  label,
  currency = 'XOF',
  required = false,
  disabled = false,
  fullWidth = true,
  margin = 'normal',
  variant = 'outlined',
  helperText,
  ...props
}) => {
  const [field, meta, helpers] = useField(name);

  const handleChange = (event) => {
    const value = event.target.value;
    // Supprime tous les caractères non numériques sauf le point et la virgule
    const cleanedValue = value.replace(/[^0-9,.]/g, '');
    // Remplace la virgule par un point pour le parsing
    const normalizedValue = cleanedValue.replace(',', '.');
    
    if (normalizedValue === '' || normalizedValue === '.') {
      helpers.setValue('');
    } else {
      // Parse le nombre
      const numberValue = parseFloat(normalizedValue);
      if (!isNaN(numberValue)) {
        helpers.setValue(numberValue);
      }
    }
  };

  const handleBlur = () => {
    helpers.setTouched(true);
  };

  const formatDisplayValue = (value) => {
    if (!value && value !== 0) return '';
    
    // Format avec séparateurs de milliers
    return new Intl.NumberFormat('fr-FR', {
      minimumFractionDigits: 0,
      maximumFractionDigits: 2,
    }).format(value);
  };

  const config = {
    ...props,
    fullWidth,
    margin,
    variant,
    label,
    required,
    disabled,
    error: Boolean(meta.touched && meta.error),
    helperText: meta.touched && meta.error ? meta.error : helperText,
    InputProps: {
      startAdornment: (
        <InputAdornment position="start">
          {currency}
        </InputAdornment>
      ),
    },
    value: formatDisplayValue(field.value),
    onChange: handleChange,
    onBlur: handleBlur,
    placeholder: '0'
  };

  return <TextField {...config} />;
};

export default MoneyInput;