import React from 'react';
import { TextField } from '@mui/material';
import { useField } from 'formik';

const FormInput = ({
  name,
  label,
  type = 'text',
  required = false,
  disabled = false,
  fullWidth = true,
  margin = 'normal',
  variant = 'outlined',
  helperText,
  ...props
}) => {
  const [field, meta] = useField(name);

  const config = {
    ...field,
    ...props,
    fullWidth,
    margin,
    variant,
    label,
    type,
    required,
    disabled,
    error: Boolean(meta.touched && meta.error),
    helperText: meta.touched && meta.error ? meta.error : helperText,
  };

  return <TextField {...config} />;
};

export default FormInput;