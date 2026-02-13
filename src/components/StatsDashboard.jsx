import { motion } from 'framer-motion'
import { User, Clock, Euro } from 'lucide-react'
import { formatCurrency } from '../utils/constants'

const StatsDashboard = ({ students }) => {
  const totalStudents = students.length
  const totalPaid = students.reduce((sum, student) => 
    sum + student.payments.filter(p => p.paid).length, 0
  )
  const totalUnpaid = students.reduce((sum, student) => 
    sum + student.payments.filter(p => !p.paid).length, 0
  )
  const totalAmount = students.reduce((sum, student) => 
    sum + student.payments.filter(p => p.paid).length * student.monthly_amount, 0
  )
  const paymentRate = totalStudents > 0 ? Math.round((totalPaid / (totalPaid + totalUnpaid)) * 100) : 0

  const stats = [
    {
      title: 'Élèves',
      value: totalStudents,
      icon: User,
      color: 'text-blue-600',
      bg: 'bg-blue-100'
    },
    {
      title: 'Paiements',
      value: totalPaid,
      icon: Euro,
      color: 'text-green-600',
      bg: 'bg-green-100'
    },
    {
      title: 'Impayés',
      value: totalUnpaid,
      icon: Clock,
      color: 'text-red-600',
      bg: 'bg-red-100'
    },
    {
      title: 'Taux',
      value: `${paymentRate}%`,
      icon: Clock,
      color: 'text-purple-600',
      bg: 'bg-purple-100'
    }
  ]

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {stats.map((stat, index) => (
        <motion.div
          key={stat.title}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
          className="card text-center hover:scale-105 transition-transform duration-200"
        >
          <div className={`w-12 h-12 ${stat.bg} ${stat.color} rounded-lg flex items-center justify-center mx-auto mb-3`}>
            <stat.icon className="w-6 h-6" />
          </div>
          <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
          <div className="text-gray-600">{stat.title}</div>
          {stat.title === 'Taux' && (
            <div className="mt-2">
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-gradient-to-r from-green-500 to-blue-500 h-2 rounded-full transition-all duration-500"
                  style={{ width: `${paymentRate}%` }}
                ></div>
              </div>
            </div>
          )}
        </motion.div>
      ))}
    </div>
  )
}

export default StatsDashboard