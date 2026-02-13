import { createClient } from '@supabase/supabase-js'

// Configuration Supabase
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://your-project.supabase.co'
const supabaseKey = import.meta.env.VITE_SUPABASE_KEY || 'your-anon-key'

// Créer le client Supabase
export const supabase = createClient(supabaseUrl, supabaseKey)

// Fonctions de base de données Supabase
export const dbOperations = {
  // Récupérer tous les élèves avec leurs paiements
  async getStudents() {
    try {
      // Récupérer les élèves
      const { data: students, error: studentsError } = await supabase
        .from('students')
        .select('*')
        .order('created_at', { ascending: true })

      if (studentsError) throw studentsError

      // Récupérer tous les paiements
      const { data: payments, error: paymentsError } = await supabase
        .from('payments')
        .select('*')

      if (paymentsError) throw paymentsError

      // Combiner les données
      const studentsWithPayments = students.map(student => ({
        ...student,
        id: student.id,
        payments: payments
          .filter(p => p.student_id === student.id)
          .map(p => ({
            month: p.month,
            paid: p.paid,
            date: p.payment_date,
            amount: p.amount
          }))
      }))

      return studentsWithPayments
    } catch (error) {
      console.error('Erreur lors de la récupération des élèves:', error)
      return []
    }
  },

  // Ajouter un élève
  async addStudent(studentData) {
    try {
      // Ajouter l'élève
      const { data: student, error: studentError } = await supabase
        .from('students')
        .insert({
          name: studentData.name,
          period: studentData.period,
          monthly_amount: studentData.monthly_amount
        })
        .select()
        .single()

      if (studentError) throw studentError

      // Créer les paiements mensuels (tous impayés)
      const months = ['fevrier', 'mars', 'avril', 'mai', 'juin', 'juillet']
      const paymentsData = months.map(month => ({
        student_id: student.id,
        month: month,
        amount: studentData.monthly_amount,
        paid: false
      }))

      const { error: paymentsError } = await supabase
        .from('payments')
        .insert(paymentsData)

      if (paymentsError) throw paymentsError

      // Retourner l'élève avec ses paiements
      return {
        ...student,
        payments: months.map(month => ({
          month,
          paid: false,
          amount: studentData.monthly_amount
        }))
      }
    } catch (error) {
      console.error('Erreur lors de l ajout de l élève:', error)
      throw error
    }
  },

  // Marquer un paiement comme payé
  async markAsPaid(studentId, month, date, amount) {
    try {
      const { data: payment, error } = await supabase
        .from('payments')
        .update({
          paid: true,
          payment_date: date,
          amount: amount
        })
        .eq('student_id', studentId)
        .eq('month', month)
        .select()
        .single()

      if (error) throw error
      return payment
    } catch (error) {
      console.error('Erreur lors du marquage du paiement:', error)
      throw error
    }
  },

  // Initialiser la base de données (créer les tables)
  async initDatabase() {
    try {
      console.log('🔧 Initialisation de la base de données Supabase...')
      
      // Cette fonction serait appelée une seule fois pour créer les tables
      // Les requêtes SQL doivent être exécutées dans le dashboard Supabase
      console.log('✅ Base de données prête')
    } catch (error) {
      console.error('❌ Erreur d initialisation:', error)
    }
  }
}

// Requêtes SQL pour créer les tables (à exécuter dans le dashboard Supabase)
export const SUPABASE_SCHEMA = `
-- Table des élèves
CREATE TABLE IF NOT EXISTS students (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  period VARCHAR(10) NOT NULL CHECK (period IN ('matin', 'soir')),
  monthly_amount DECIMAL(10,2) NOT NULL DEFAULT 50000,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Table des paiements
CREATE TABLE IF NOT EXISTS payments (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  student_id UUID REFERENCES students(id) ON DELETE CASCADE,
  month VARCHAR(10) NOT NULL CHECK (month IN ('fevrier', 'mars', 'avril', 'mai', 'juin', 'juillet')),
  amount DECIMAL(10,2) NOT NULL,
  paid BOOLEAN DEFAULT false,
  payment_date DATE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Index pour les performances
CREATE INDEX IF NOT EXISTS idx_payments_student_id ON payments(student_id);
CREATE INDEX IF NOT EXISTS idx_payments_month ON payments(month);
CREATE INDEX IF NOT EXISTS idx_students_period ON students(period);

-- Insertion de données de démonstration
INSERT INTO students (name, period, monthly_amount) VALUES 
  ('Dupont Jean', 'matin', 50000),
  ('Martin Sophie', 'soir', 50000)
ON CONFLICT DO NOTHING;

-- Récupérer les IDs des élèves insérés
DO $$
DECLARE
    dupont_id UUID;
    martin_id UUID;
BEGIN
    SELECT id INTO dupont_id FROM students WHERE name = 'Dupont Jean' LIMIT 1;
    SELECT id INTO martin_id FROM students WHERE name = 'Martin Sophie' LIMIT 1;

    -- Insertion des paiements pour Dupont Jean
    INSERT INTO payments (student_id, month, amount, paid, payment_date) VALUES
      (dupont_id, 'fevrier', 50000, true, '2024-02-15'),
      (dupont_id, 'mars', 50000, true, '2024-03-10'),
      (dupont_id, 'avril', 50000, false, NULL),
      (dupont_id, 'mai', 50000, false, NULL),
      (dupont_id, 'juin', 50000, false, NULL),
      (dupont_id, 'juillet', 50000, false, NULL)
    ON CONFLICT DO NOTHING;

    -- Insertion des paiements pour Martin Sophie
    INSERT INTO payments (student_id, month, amount, paid, payment_date) VALUES
      (martin_id, 'fevrier', 50000, false, NULL),
      (martin_id, 'mars', 50000, false, NULL),
      (martin_id, 'avril', 50000, false, NULL),
      (martin_id, 'mai', 50000, false, NULL),
      (martin_id, 'juin', 50000, false, NULL),
      (martin_id, 'juillet', 50000, false, NULL)
    ON CONFLICT DO NOTHING;
END $$;
`