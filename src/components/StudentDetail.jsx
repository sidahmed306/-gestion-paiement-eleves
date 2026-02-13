import { motion } from 'framer-motion'
import { Calendar, CheckCircle, XCircle, Euro, Printer, CreditCard } from 'lucide-react'
import { MONTHS, PERIODS, formatCurrency } from '../utils/constants'

const StudentDetail = ({ student, onMarkPayment }) => {
  const paidMonths = student.payments.filter(p => p.paid)
  const unpaidMonths = student.payments.filter(p => !p.paid)
  const totalDue = unpaidMonths.length * student.monthly_amount

  const handlePrintReceipt = () => {
    // Trouver le premier mois payé pour l'impression
    const paidPayment = student.payments.find(p => p.paid)
    const month = MONTHS.find(m => m.id === (paidPayment?.month || student.payments[0]?.month))
    
    // Préparer les données pour l'URL
    const params = new URLSearchParams({
      name: student.name,
      period: student.period,
      month: month?.name || 'Janvier',
      date: paidPayment?.date || new Date().toLocaleDateString('fr-FR'),
      amount: student.monthly_amount
    })
    
    // Ouvrir la page de reçu dans un nouvel onglet
    const receiptUrl = `/src/receipt.html?${params.toString()}`
    window.open(receiptUrl, '_blank')
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="card"
    >
      {/* En-tête */}
      <div className="flex items-center gap-4 mb-6">
        <div className="w-16 h-16 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full flex items-center justify-center text-white font-bold text-xl">
          {student.name.charAt(0)}
        </div>
        <div>
          <h3 className="text-xl font-bold text-gray-900">{student.name}</h3>
          <div className="flex items-center gap-2 mt-1">
            <span className="px-2 py-1 bg-indigo-100 text-indigo-800 rounded-full text-sm">
              {PERIODS.find(p => p.id === student.period)?.name}
            </span>
            <span className="text-gray-600">
              {formatCurrency(student.monthly_amount)}/mois
            </span>
          </div>
        </div>
      </div>

      {/* Statistiques */}
      <div className="grid grid-cols-3 gap-3 mb-6">
        <div className="text-center p-3 bg-green-50 rounded-lg">
          <div className="text-2xl font-bold text-green-600">{paidMonths.length}</div>
          <div className="text-xs text-green-700">Payés</div>
        </div>
        <div className="text-center p-3 bg-red-50 rounded-lg">
          <div className="text-2xl font-bold text-red-600">{unpaidMonths.length}</div>
          <div className="text-xs text-red-700">Impayés</div>
        </div>
        <div className="text-center p-3 bg-yellow-50 rounded-lg">
          <div className="text-2xl font-bold text-yellow-600">
            {Math.round((paidMonths.length / student.payments.length) * 100)}%
          </div>
          <div className="text-xs text-yellow-700">Taux</div>
        </div>
      </div>

      {/* Total dû */}
      <div className="mb-6 p-4 bg-red-50 rounded-lg border border-red-200">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Euro className="w-5 h-5 text-red-600" />
            <span className="font-medium text-red-800">Total dû</span>
          </div>
          <div className="text-2xl font-bold text-red-600">
            {formatCurrency(totalDue)}
          </div>
        </div>
      </div>

      {/* Suivi mensuel */}
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-3">
          <Calendar className="w-5 h-5 text-indigo-600" />
          <h4 className="font-semibold text-gray-900">Suivi des paiements</h4>
        </div>
        
        <div className="grid grid-cols-2 gap-2">
          {MONTHS.map((month) => {
            const payment = student.payments.find(p => p.month === month.id)
            const isPaid = payment?.paid
            
            return (
              <div 
                key={month.id}
                className={`p-3 rounded-lg border ${
                  isPaid 
                    ? 'bg-green-50 border-green-200' 
                    : 'bg-red-50 border-red-200'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium text-gray-900">{month.label}</div>
                    {isPaid && (
                      <div className="text-xs text-green-600 mt-1">
                        {payment.date}
                      </div>
                    )}
                  </div>
                  <div>
                    {isPaid ? (
                      <CheckCircle className="w-5 h-5 text-green-600" />
                    ) : (
                      <XCircle className="w-5 h-5 text-red-600" />
                    )}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Boutons d'action */}
      <div className="flex gap-3 mb-6">
        <button
          onClick={() => onMarkPayment && onMarkPayment(student)}
          disabled={unpaidMonths.length === 0}
          className="flex-1 btn-primary flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <CreditCard className="w-5 h-5" />
          Marquer Payé
        </button>
        <button
          onClick={handlePrintReceipt}
          className="flex-1 px-4 py-3 bg-gray-200 text-gray-800 rounded-lg font-medium hover:bg-gray-300 transition-all flex items-center justify-center gap-2"
        >
          <Printer className="w-5 h-5" />
          Imprimer Reçu
        </button>
      </div>
    </motion.div>
  )
}

export default StudentDetail