import { useState, useEffect } from 'react';
import { formatCurrency } from '../utils/format';

// Données de démo pour le développement
const useDemoData = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Données de démo pour les chauffeurs
  const demoDrivers = [
    {
      id: 'driver-1',
      name: 'Jean Koffi',
      phone: '+225 07 12 34 56 78',
      email: 'jean.koffi@example.com',
      status: 'active',
      licenseNumber: 'AB123456',
      hireDate: '2024-01-15',
      totalTrips: 45,
      totalEarnings: 1250000,
      notes: 'Chauffeur sérieux et ponctuel'
    },
    {
      id: 'driver-2',
      name: 'Paul Yao',
      phone: '+225 05 23 45 67 89',
      email: 'paul.yao@example.com',
      status: 'active',
      licenseNumber: 'CD789012',
      hireDate: '2024-02-01',
      totalTrips: 32,
      totalEarnings: 890000,
      notes: 'Spécialiste trajets longue distance'
    },
    {
      id: 'driver-3',
      name: 'Marc Assi',
      phone: '+225 01 98 76 54 32',
      email: 'marc.assi@example.com',
      status: 'inactive',
      licenseNumber: 'EF345678',
      hireDate: '2023-11-20',
      totalTrips: 12,
      totalEarnings: 320000,
      notes: 'En congé maladie'
    },
  ];

  // Données de démo pour les véhicules
  const demoVehicles = [
    {
      id: 'vehicle-1',
      plate: 'AB-123-CD',
      model: 'Toyota Corolla',
      year: 2022,
      type: 'Berline',
      status: 'active',
      fuelType: 'Essence',
      lastService: '2024-01-10',
      nextService: '2024-02-10',
      mileage: 45000,
      dailyRate: 25000
    },
    {
      id: 'vehicle-2',
      plate: 'EF-456-GH',
      model: 'Hyundai Tucson',
      year: 2023,
      type: 'SUV',
      status: 'maintenance',
      fuelType: 'Diesel',
      lastService: '2024-01-05',
      nextService: '2024-02-05',
      mileage: 32000,
      dailyRate: 35000
    },
  ];

  // Données de démo pour les chantiers
  const demoProjects = [
    {
      id: 'project-1',
      name: 'Résidence Les Palmiers',
      address: 'Cocody, Abidjan',
      client: 'Société Immobilière ABC',
      budget: 50000000,
      spent: 32000000,
      startDate: '2024-01-01',
      endDate: '2024-06-30',
      status: 'in_progress',
      progress: 64,
      manager: 'Pierre Dupont'
    },
    {
      id: 'project-2',
      name: 'Immeuble Commercial',
      address: 'Plateau, Abidjan',
      client: 'Groupe Commercial XYZ',
      budget: 75000000,
      spent: 45000000,
      startDate: '2023-11-01',
      endDate: '2024-03-31',
      status: 'in_progress',
      progress: 60,
      manager: 'Marie Konan'
    },
  ];

  // Données de démo pour le dashboard
  const demoDashboardData = {
    totalDrivers: 3,
    activeDrivers: 2,
    totalVehicles: 2,
    availableVehicles: 1,
    activeProjects: 2,
    monthlyRevenue: 2450000,
    monthlyExpenses: 1850000,
    monthlyProfit: 600000,
    revenueTrend: 12.5, // %
    expensesTrend: 8.2, // %
    recentActivities: [
      { id: 1, action: 'Nouveau chauffeur ajouté', user: 'Admin', time: 'Il y a 2 heures' },
      { id: 2, action: 'Versement enregistré', user: 'Assistant', time: 'Il y a 4 heures' },
      { id: 3, action: 'Dépense chantier validée', user: 'Admin', time: 'Il y a 1 jour' },
    ]
  };

  // Simuler le chargement de données
  const fetchData = async (dataType) => {
    setLoading(true);
    setError(null);

    try {
      // Simuler un délai réseau
      await new Promise(resolve => setTimeout(resolve, 500));

      switch (dataType) {
        case 'drivers':
          return demoDrivers;
        case 'vehicles':
          return demoVehicles;
        case 'projects':
          return demoProjects;
        case 'dashboard':
          return demoDashboardData;
        default:
          throw new Error(`Type de données non supporté: ${dataType}`);
      }
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Formater les données pour l'affichage
  const formatDriverForDisplay = (driver) => ({
    ...driver,
    earningsFormatted: formatCurrency(driver.totalEarnings),
    hireDateFormatted: new Date(driver.hireDate).toLocaleDateString('fr-FR'),
    statusLabel: driver.status === 'active' ? 'Actif' : 'Inactif',
    statusColor: driver.status === 'active' ? 'success' : 'error'
  });

  const formatVehicleForDisplay = (vehicle) => ({
    ...vehicle,
    dailyRateFormatted: formatCurrency(vehicle.dailyRate),
    lastServiceFormatted: new Date(vehicle.lastService).toLocaleDateString('fr-FR'),
    nextServiceFormatted: new Date(vehicle.nextService).toLocaleDateString('fr-FR'),
    statusLabel: vehicle.status === 'active' ? 'En service' : 
                 vehicle.status === 'maintenance' ? 'Maintenance' : 'Inactif',
    statusColor: vehicle.status === 'active' ? 'success' : 
                 vehicle.status === 'maintenance' ? 'warning' : 'error'
  });

  const formatProjectForDisplay = (project) => ({
    ...project,
    budgetFormatted: formatCurrency(project.budget),
    spentFormatted: formatCurrency(project.spent),
    remainingFormatted: formatCurrency(project.budget - project.spent),
    startDateFormatted: new Date(project.startDate).toLocaleDateString('fr-FR'),
    endDateFormatted: new Date(project.endDate).toLocaleDateString('fr-FR'),
    statusLabel: project.status === 'in_progress' ? 'En cours' : 
                 project.status === 'completed' ? 'Terminé' : 'En attente',
    statusColor: project.status === 'in_progress' ? 'primary' : 
                 project.status === 'completed' ? 'success' : 'warning'
  });

  return {
    loading,
    error,
    fetchData,
    formatDriverForDisplay,
    formatVehicleForDisplay,
    formatProjectForDisplay,
    // Données brutes pour référence
    demoDrivers,
    demoVehicles,
    demoProjects,
    demoDashboardData
  };
};

export default useDemoData;