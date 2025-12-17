import React, { useState } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
  TableSortLabel,
  Paper,
  Box,
  Typography,
  IconButton,
  TextField,
  InputAdornment,
  Chip,
  Skeleton,
  alpha
} from '@mui/material';
import {
  Search as SearchIcon,
  FilterList as FilterIcon,
  Download as DownloadIcon,
  MoreVert as MoreVertIcon,
  ArrowUpward,
  ArrowDownward
} from '@mui/icons-material';
import { kairosColors } from '../../styles/theme';

const DataTable = ({
  columns,
  data,
  loading = false,
  variant = 'default', // 'default' | 'compact' | 'financial'
  title,
  actions,
  searchable = true,
  pagination = true,
  pageSizeOptions = [5, 10, 25],
  defaultPageSize = 10,
  sx = {},
  ...props
}) => {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(defaultPageSize);
  const [searchTerm, setSearchTerm] = useState('');
  const [orderBy, setOrderBy] = useState('');
  const [order, setOrder] = useState('asc');

  // Styles par variant
  const variantStyles = {
    default: {
      table: {
        '& .MuiTableCell-root': {
          padding: '16px',
        },
        '& .MuiTableHead-root .MuiTableCell-root': {
          fontSize: '0.875rem',
          fontWeight: 600,
        },
      },
    },
    compact: {
      table: {
        '& .MuiTableCell-root': {
          padding: '8px 12px',
          fontSize: '0.8125rem',
        },
        '& .MuiTableHead-root .MuiTableCell-root': {
          fontSize: '0.8125rem',
          fontWeight: 600,
        },
      },
    },
    financial: {
      table: {
        fontFamily: 'monospace',
        '& .MuiTableCell-root': {
          padding: '12px 16px',
          fontFamily: 'inherit',
        },
        '& .MuiTableHead-root .MuiTableCell-root': {
          fontSize: '0.875rem',
          fontWeight: 600,
          fontFamily: 'inherit',
        },
      },
    },
  };

  const handleRequestSort = (property) => {
    const isAsc = orderBy === property && order === 'asc';
    setOrder(isAsc ? 'desc' : 'asc');
    setOrderBy(property);
  };

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  // Filtrage et tri des données
  const filteredData = data.filter((row) => {
    if (!searchTerm) return true;
    return columns.some((column) => {
      const value = column.accessor ? column.accessor(row) : row[column.id];
      return String(value).toLowerCase().includes(searchTerm.toLowerCase());
    });
  });

  const sortedData = [...filteredData].sort((a, b) => {
    if (!orderBy) return 0;
    
    const column = columns.find(col => col.id === orderBy);
    if (!column) return 0;
    
    const aValue = column.accessor ? column.accessor(a) : a[orderBy];
    const bValue = column.accessor ? column.accessor(b) : b[orderBy];
    
    if (aValue < bValue) return order === 'asc' ? -1 : 1;
    if (aValue > bValue) return order === 'asc' ? 1 : -1;
    return 0;
  });

  const paginatedData = pagination
    ? sortedData.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
    : sortedData;

  // Squelette de chargement
  if (loading) {
    return (
      <Paper 
        sx={{ 
          borderRadius: 3,
          boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)',
          overflow: 'hidden',
          ...sx 
        }}
        {...props}
      >
        {title && (
          <Box sx={{ p: 3, borderBottom: 1, borderColor: 'divider' }}>
            <Skeleton variant="text" width="30%" height={32} />
          </Box>
        )}
        
        <Box sx={{ p: 2 }}>
          {Array.from({ length: 5 }).map((_, index) => (
            <Box 
              key={index} 
              sx={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: 2, 
                mb: 2,
                p: 2,
                borderRadius: 2,
                bgcolor: 'action.hover'
              }}
            >
              <Skeleton variant="circular" width={40} height={40} />
              <Box sx={{ flex: 1 }}>
                <Skeleton variant="text" width="60%" height={20} />
                <Skeleton variant="text" width="40%" height={16} />
              </Box>
              <Skeleton variant="rectangular" width={80} height={32} sx={{ borderRadius: 1 }} />
            </Box>
          ))}
        </Box>
      </Paper>
    );
  }

  return (
    <Paper 
      sx={{ 
        borderRadius: 3,
        boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)',
        overflow: 'hidden',
        ...sx 
      }}
      {...props}
    >
      {/* En-tête avec titre et actions */}
      {(title || searchable || actions) && (
        <Box 
          sx={{
            p: 3,
            borderBottom: 1,
            borderColor: 'divider',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 2,
            background: `linear-gradient(90deg, ${alpha(kairosColors.grey[50], 0.5)}, ${alpha(kairosColors.background, 0.5)})`,
          }}
        >
          {title && (
            <Typography variant="h6" fontWeight={600}>
              {title}
            </Typography>
          )}
          
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flexWrap: 'wrap' }}>
            {searchable && (
              <TextField
                size="small"
                placeholder="Rechercher…"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                sx={{ width: { xs: '100%', sm: 250 } }}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchIcon fontSize="small" />
                    </InputAdornment>
                  ),
                }}
              />
            )}
            
            <Box sx={{ display: 'flex', gap: 1 }}>
              <IconButton size="small">
                <FilterIcon />
              </IconButton>
              <IconButton size="small">
                <DownloadIcon />
              </IconButton>
              {actions}
            </Box>
          </Box>
        </Box>
      )}

      {/* Tableau */}
      <TableContainer>
        <Table sx={variantStyles[variant]?.table}>
          <TableHead>
            <TableRow>
              {columns.map((column) => (
                <TableCell
                  key={column.id}
                  sortDirection={orderBy === column.id ? order : false}
                  sx={{
                    backgroundColor: alpha(kairosColors.grey[50], 0.8),
                    fontWeight: 600,
                    color: 'text.secondary',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {column.sortable ? (
                    <TableSortLabel
                      active={orderBy === column.id}
                      direction={orderBy === column.id ? order : 'asc'}
                      onClick={() => handleRequestSort(column.id)}
                      IconComponent={order === 'asc' ? ArrowUpward : ArrowDownward}
                    >
                      {column.header}
                    </TableSortLabel>
                  ) : (
                    column.header
                  )}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          
          <TableBody>
            {paginatedData.length > 0 ? (
              paginatedData.map((row, rowIndex) => (
                <TableRow
                  key={row.id || rowIndex}
                  hover
                  sx={{
                    '&:hover': {
                      backgroundColor: `${kairosColors.primary.main}08`,
                    },
                    '&:nth-of-type(even)': {
                      backgroundColor: alpha(kairosColors.grey[50], 0.3),
                    },
                  }}
                >
                  {columns.map((column) => {
                    const value = column.accessor ? column.accessor(row) : row[column.id];
                    
                    return (
                      <TableCell key={column.id}>
                        {column.cell ? (
                          column.cell({ row, value })
                        ) : column.format ? (
                          column.format(value)
                        ) : (
                          <Typography variant="body2">
                            {value}
                          </Typography>
                        )}
                      </TableCell>
                    );
                  })}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={columns.length} align="center" sx={{ py: 6 }}>
                  <Box sx={{ textAlign: 'center', py: 4 }}>
                    <SearchIcon sx={{ fontSize: 48, color: 'text.disabled', mb: 2 }} />
                    <Typography variant="body1" color="text.secondary" gutterBottom>
                      Aucune donnée trouvée
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {searchTerm ? 'Essayez avec d\'autres termes de recherche' : 'Commencez par ajouter des données'}
                    </Typography>
                  </Box>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Pagination */}
      {pagination && (
        <TablePagination
          rowsPerPageOptions={pageSizeOptions}
          component="div"
          count={filteredData.length}
          rowsPerPage={rowsPerPage}
          page={page}
          onPageChange={handleChangePage}
          onRowsPerPageChange={handleChangeRowsPerPage}
          labelRowsPerPage="Lignes par page:"
          labelDisplayedRows={({ from, to, count }) =>
            `${from}-${to} sur ${count}`
          }
          sx={{
            borderTop: 1,
            borderColor: 'divider',
            '& .MuiTablePagination-toolbar': {
              minHeight: 56,
            },
          }}
        />
      )}
    </Paper>
  );
};

export default DataTable;