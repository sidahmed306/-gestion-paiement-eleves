import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Search, Users, Euro, Calendar, Plus } from 'lucide-react'
import StudentList from './components/StudentList'
import StudentDetail from './components/StudentDetail'
import StatsDashboard from './components/StatsDashboard'
import SearchBar from './components/SearchBar'
import AddStudentModal from './components/AddStudentModal'
import PaymentModal from './components/PaymentModal'
import { supabase, dbOperations } from './utils/supabase'
import { MONTHS } from './utils/constants'

const App = () => {
  const [students, setStudents] = useState([])
  const [selectedStudent, setSelectedStudent] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [loading, setLoading] = useState(true)
  const [showIntro, setShowIntro] = useState(true)
  const [showAddModal, setShowAddModal] = useState(false)
  const [showPaymentModal, setShowPaymentModal] = useState(false)

  // Animation d'introduction
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowIntro(false)
    }, 3000)
    return () => clearTimeout(timer)
  }, [])

  // Charger les données et connecter à Supabase
  useEffect(() => {
    const initApp = async () => {
      try {
        // Test de connexion à Supabase
        const { data, error } = await supabase.from('students').select('count')
        if (error) throw error
        console.log('✅ Connecté à Supabase')
      } catch (error) {
        console.log('🔄 Connexion à Supabase échouée, utilisation du stockage local')
      }
      fetchStudents()
    }
    initApp()
  }, [])

  const fetchStudents = async () => {
    try {
      setLoading(true)
      const studentsData = await dbOperations.getStudents()
      
      if (studentsData.length > 0) {
        setStudents(studentsData)
      } else {
        // Données de démonstration initiales
        const demoStudents = [
          {
            id: '1',
            name: 'Dupont Jean',
            period: 'matin',
            monthly_amount: 50000,
            payments: [
              { month: 'fevrier', paid: true, date: '2024-02-15', amount: 50000 },
              { month: 'mars', paid: true, date: '2024-03-10', amount: 50000 },
              { month: 'avril', paid: false, amount: 50000 },
              { month: 'mai', paid: false, amount: 50000 },
              { month: 'juin', paid: false, amount: 50000 },
              { month: 'juillet', paid: false, amount: 50000 }
            ]
          },
          {
            id: '2',
            name: 'Martin Sophie',
            period: 'soir',
            monthly_amount: 50000,
            payments: [
              { month: 'fevrier', paid: false, amount: 50000 },
              { month: 'mars', paid: false, amount: 50000 },
              { month: 'avril', paid: false, amount: 50000 },
              { month: 'mai', paid: false, amount: 50000 },
              { month: 'juin', paid: false, amount: 50000 },
              { month: 'juillet', paid: false, amount: 50000 }
            ]
          }
        ]
        setStudents(demoStudents)
      }
    } catch (error) {
      console.error('Erreur lors du chargement:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleAddStudent = async (studentData) => {
    try {
      const newStudent = await dbOperations.addStudent(studentData)
      setStudents(prev => [...prev, newStudent])
      // Animation de succès
      setTimeout(() => {
        setSelectedStudent(newStudent)
      }, 500)
    } catch (error) {
      console.error('Erreur lors de l ajout:', error)
    }
  }

  const handleMarkAsPaid = async (paymentData) => {
    try {
      await dbOperations.markAsPaid(
        paymentData.studentId,
        paymentData.month,
        paymentData.date,
        paymentData.amount
      )
      
      // Mettre à jour l'état local
      setStudents(prev => prev.map(student => {
        if (student.id === paymentData.studentId) {
          return {
            ...student,
            payments: student.payments.map(payment => {
              if (payment.month === paymentData.month) {
                return {
                  ...payment,
                  paid: true,
                  date: paymentData.date,
                  amount: paymentData.amount
                }
              }
              return payment
            })
          }
        }
        return student
      }))
      
      // Mettre à jour l'élève sélectionné si c'est le même
      if (selectedStudent && selectedStudent.id === paymentData.studentId) {
        setSelectedStudent(prev => ({
          ...prev,
          payments: prev.payments.map(payment => {
            if (payment.month === paymentData.month) {
              return {
                ...payment,
                paid: true,
                date: paymentData.date,
                amount: paymentData.amount
              }
            }
            return payment
          })
        }))
      }
    } catch (error) {
      console.error('Erreur lors du paiement:', error)
    }
  }

  const handleOpenPaymentModal = (student) => {
    setSelectedStudent(student)
    setShowPaymentModal(true)
  }

  const filteredStudents = students.filter(student =>
    student.name.toLowerCase().includes(searchTerm.toLowerCase())
  )

  if (showIntro) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="text-center text-white"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            className="w-24 h-24 mx-auto mb-8 border-4 border-white border-t-transparent rounded-full"
          />
          <motion.h1
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-4xl md:text-6xl font-bold mb-4"
          >
            Gestion Élèves
          </motion.h1>
          <motion.p
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 1 }}
            className="text-xl md:text-2xl opacity-90"
          >
            Suivi des paiements scolaires
          </motion.p>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-50">
      {/* Header */}
      <header className="bg-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Gestion de Paiement des Élèves</h1>
              <p className="text-gray-600 mt-1">Suivi des paiements scolaires</p>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 text-gray-600">
                <Users className="w-5 h-5" />
                <span className="font-medium">{students.length} élèves</span>
              </div>
              <div className="flex items-center gap-2 text-green-600">
                <Euro className="w-5 h-5" />
                <span className="font-medium">
                  {students.reduce((sum, student) => 
                    sum + student.payments.filter(p => p.paid).length * student.monthly_amount, 0)
                  }€ encaissé
                </span>
              </div>
              <button
                onClick={() => setShowAddModal(true)}
                className="btn-primary flex items-center gap-2"
              >
                <Plus className="w-5 h-5" />
                Ajouter Élève
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Barre de recherche */}
        <div className="mb-8">
          <SearchBar searchTerm={searchTerm} onSearchChange={setSearchTerm} />
        </div>

        {/* Statistiques */}
        <div className="mb-8">
          <StatsDashboard students={students} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Liste des élèves */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <Users className="w-5 h-5 text-indigo-600" />
              <h2 className="text-xl font-semibold text-gray-900">Liste des élèves</h2>
            </div>
            {loading ? (
              <div className="text-center py-12">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto"></div>
                <p className="mt-4 text-gray-600">Chargement...</p>
              </div>
            ) : (
              <StudentList
                students={filteredStudents}
                onSelectStudent={setSelectedStudent}
              />
            )}
          </div>

          {/* Détails de l'élève sélectionné */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Calendar className="w-5 h-5 text-purple-600" />
              <h2 className="text-xl font-semibold text-gray-900">Détails</h2>
            </div>
            {selectedStudent ? (
              <StudentDetail 
                student={selectedStudent} 
                onMarkPayment={handleOpenPaymentModal}
              />
            ) : (
              <div className="card text-center py-12">
                <Users className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500">Sélectionnez un élève pour voir les détails</p>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Modal d'ajout */}
      <AddStudentModal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        onAddStudent={handleAddStudent}
      />

      {/* Modal de paiement */}
      <PaymentModal
        isOpen={showPaymentModal}
        onClose={() => setShowPaymentModal(false)}
        student={selectedStudent}
        onMarkAsPaid={handleMarkAsPaid}
      />
    </div>
  )
}

export default App