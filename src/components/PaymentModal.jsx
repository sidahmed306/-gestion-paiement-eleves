import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Calendar, Euro, CheckCircle } from 'lucide-react'
import { MONTHS } from '../utils/constants'

const PaymentModal = ({ isOpen, onClose, student, onMarkAsPaid }) => {
  const [selectedMonth, setSelectedMonth] = useState('')
  const [paymentDate, setPaymentDate] = useState(new Date().toISOString().split('T')[0])
  const [amount, setAmount] = useState(student?.monthly_amount || 500)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!selectedMonth) return

    setLoading(true)
    try {
      const paymentData = {
        studentId: student.id,
        month: selectedMonth,
        date: paymentDate,
        amount: Number(amount)
      }

      onMarkAsPaid(paymentData)
      setSelectedMonth('')
      setPaymentDate(new Date().toISOString().split('T')[0])
      onClose()
    } catch (error) {
      console.error('Erreur lors du paiement:', error)
    } finally {
      setLoading(false)
    }
  }

  // Filtrer les mois non payés
  const unpaidMonths = student?.payments.filter(p => !p.paid) || []

  return (
    <AnimatePresence>
      {isOpen && student && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="bg-white rounded-xl shadow-2xl w-full max-w-md"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b">
              <div>
                <h2 className="text-xl font-bold text-gray-900">Marquer comme payé</h2>
                <p className="text-gray-600 text-sm mt-1">{student.name}</p>
              </div>
              <button
                onClick={onClose}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              {/* Mois */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <Calendar className="w-4 h-4 inline mr-1" />
                  Mois de paiement
                </label>
                <select
                  value={selectedMonth}
                  onChange={(e) => setSelectedMonth(e.target.value)}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all"
                >
                  <option value="">Sélectionnez un mois</option>
                  {unpaidMonths.map(payment => {
                    const month = MONTHS.find(m => m.id === payment.month)
                    return (
                      <option key={payment.month} value={payment.month}>
                        {month?.name}
                      </option>
                    )
                  })}
                </select>
                {unpaidMonths.length === 0 && (
                  <p className="text-sm text-green-600 mt-2 flex items-center gap-1">
                    <CheckCircle className="w-4 h-4" />
                    Tous les mois sont payés !
                  </p>
                )}
              </div>

              {/* Date de paiement */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <Calendar className="w-4 h-4 inline mr-1" />
                  Date de paiement
                </label>
                <input
                  type="date"
                  value={paymentDate}
                  onChange={(e) => setPaymentDate(e.target.value)}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all"
                />
              </div>

              {/* Montant */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <Euro className="w-4 h-4 inline mr-1" />
                  Montant (€)
                </label>
                <input
                  type="number"
                  min="1"
                  value={amount}
                  onChange={(e) => setAmount(Number(e.target.value))}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all"
                />
              </div>

              {/* Buttons */}
              <div className="flex gap-3 pt-4">
                <button
                  type="button"
                  onClick={onClose}
                  className="flex-1 px-4 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  disabled={loading || !selectedMonth || unpaidMonths.length === 0}
                  className="flex-1 px-4 py-3 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-lg hover:from-green-700 hover:to-emerald-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      Enregistrement...
                    </>
                  ) : (
                    <>
                      <CheckCircle className="w-5 h-5" />
                      Marquer Payé
                    </>
                  )}
                </button>
              </div>
            </form>

            {/* Liste des mois déjà payés */}
            {student.payments.filter(p => p.paid).length > 0 && (
              <div className="px-6 pb-6">
                <h3 className="font-medium text-gray-900 mb-3">Mois déjà payés :</h3>
                <div className="space-y-2">
                  {student.payments
                    .filter(p => p.paid)
                    .map(payment => {
                      const month = MONTHS.find(m => m.id === payment.month)
                      return (
                        <div key={payment.month} className="flex items-center justify-between p-3 bg-green-50 rounded-lg border border-green-200">
                          <span className="font-medium text-green-800">{month?.name}</span>
                          <span className="text-sm text-green-600">{payment.date}</span>
                        </div>
                      )
                    })
                  }
                </div>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}

export default PaymentModal