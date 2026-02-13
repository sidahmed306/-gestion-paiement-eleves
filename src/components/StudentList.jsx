import { motion } from 'framer-motion'
import { User, Clock, CheckCircle, XCircle } from 'lucide-react'
import { MONTHS, PERIODS } from '../utils/constants'

const StudentList = ({ students, onSelectStudent }) => {
  if (students.length === 0) {
    return (
      <div className="card text-center py-12">
        <User className="w-12 h-12 text-gray-400 mx-auto mb-4" />
        <p className="text-gray-500">Aucun élève trouvé</p>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {students.map((student, index) => (
        <motion.div
          key={student.id}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: index * 0.1 }}
          className="card cursor-pointer hover:shadow-xl transition-all duration-300 border-l-4 border-indigo-500"
          onClick={() => onSelectStudent(student)}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full flex items-center justify-center text-white font-bold">
                {student.name.charAt(0)}
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900">{student.name}</h3>
                <div className="flex items-center gap-3 mt-1">
                  <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">
                    {PERIODS.find(p => p.id === student.period)?.name}
                  </span>
                  <span className="text-gray-600">
                    {student.payments.filter(p => p.paid).length}/{student.payments.length} mois payés
                  </span>
                </div>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="text-right">
                <div className="text-sm text-gray-500">Total dû</div>
                <div className="text-lg font-bold text-red-600">
                  {student.payments.filter(p => !p.paid).length * student.monthly_amount}€
                </div>
              </div>
              <div className="w-3 h-3 rounded-full bg-indigo-500"></div>
            </div>
          </div>
          
          {/* Barre de progression */}
          <div className="mt-4">
            <div className="flex justify-between text-sm text-gray-600 mb-1">
              <span>Progression</span>
              <span>{Math.round((student.payments.filter(p => p.paid).length / student.payments.length) * 100)}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-gradient-to-r from-green-500 to-blue-500 h-2 rounded-full transition-all duration-500"
                style={{ 
                  width: `${(student.payments.filter(p => p.paid).length / student.payments.length) * 100}%` 
                }}
              ></div>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  )
}

export default StudentList