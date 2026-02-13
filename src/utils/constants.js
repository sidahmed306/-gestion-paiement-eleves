// Configuration de la base de données
export const DATABASE_CONFIG = {
  name: 'students.db',
  version: 1
}

// Mois de l'année pour le suivi des paiements
export const MONTHS = [
  { id: 'fevrier', name: 'Février', label: 'Fév' },
  { id: 'mars', name: 'Mars', label: 'Mar' },
  { id: 'avril', name: 'Avril', label: 'Avr' },
  { id: 'mai', name: 'Mai', label: 'Mai' },
  { id: 'juin', name: 'Juin', label: 'Jui' },
  { id: 'juillet', name: 'Juillet', label: 'Jul' }
]

// Périodes scolaires
export const PERIODS = [
  { id: 'matin', name: 'Matin' },
  { id: 'soir', name: 'Soir' }
]

// Fonction utilitaire pour formater les montants en MRU
export const formatCurrency = (amount) => {
  // Formatage personnalisé pour le rouble mauritanien
  return `${Number(amount).toLocaleString('fr-MR')} MRU`
}

// Fonction utilitaire pour calculer le total dû
export const calculateTotalDue = (payments) => {
  return payments.filter(p => !p.paid).length * 50000 // 50 000 MRU par mois
}