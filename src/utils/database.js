import mongoose from 'mongoose'

// Modèle Élève
const studentSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  period: {
    type: String,
    required: true,
    enum: ['matin', 'soir']
  },
  monthly_amount: {
    type: Number,
    required: true,
    default: 50000 // 50 000 MRU
  },
  created_at: {
    type: Date,
    default: Date.now
  }
})

// Modèle Paiement
const paymentSchema = new mongoose.Schema({
  student_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Student',
    required: true
  },
  month: {
    type: String,
    required: true,
    enum: ['fevrier', 'mars', 'avril', 'mai', 'juin', 'juillet']
  },
  amount: {
    type: Number,
    required: true
  },
  date: {
    type: Date,
    default: Date.now
  },
  paid: {
    type: Boolean,
    default: false
  }
})

// Modèles MongoDB
export const Student = mongoose.model('Student', studentSchema)
export const Payment = mongoose.model('Payment', paymentSchema)

// Connexion à MongoDB
export const connectDB = async () => {
  try {
    // Utiliser MongoDB Atlas (à configurer avec vos identifiants)
    const MONGODB_URI = import.meta.env.VITE_MONGODB_URI || 'mongodb://localhost:27017/students_payments'
    
    await mongoose.connect(MONGODB_URI)
    console.log('✅ Connecté à MongoDB')
  } catch (error) {
    console.error('❌ Erreur de connexion MongoDB:', error)
    // Fallback vers localStorage si MongoDB n'est pas disponible
    console.log('🔄 Utilisation du stockage local')
  }
}

// Fonctions de base de données
export const dbOperations = {
  // Récupérer tous les élèves
  async getStudents() {
    try {
      const students = await Student.find().lean()
      const payments = await Payment.find().lean()
      
      // Combiner les données
      return students.map(student => ({
        ...student,
        id: student._id.toString(),
        payments: payments
          .filter(p => p.student_id.toString() === student._id.toString())
          .map(p => ({
            month: p.month,
            paid: p.paid,
            date: p.date,
            amount: p.amount
          }))
      }))
    } catch (error) {
      console.error('Erreur lors de la récupération des élèves:', error)
      return []
    }
  },

  // Ajouter un élève
  async addStudent(studentData) {
    try {
      const student = new Student({
        name: studentData.name,
        period: studentData.period,
        monthly_amount: studentData.monthly_amount
      })
      
      const savedStudent = await student.save()
      
      // Créer les paiements mensuels (tous impayés)
      const months = ['fevrier', 'mars', 'avril', 'mai', 'juin', 'juillet']
      const paymentPromises = months.map(month => 
        new Payment({
          student_id: savedStudent._id,
          month,
          amount: studentData.monthly_amount,
          paid: false
        }).save()
      )
      
      await Promise.all(paymentPromises)
      
      return {
        ...savedStudent.toObject(),
        id: savedStudent._id.toString(),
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
      const payment = await Payment.findOneAndUpdate(
        { 
          student_id: studentId,
          month: month
        },
        {
          paid: true,
          date: new Date(date),
          amount: amount
        },
        { new: true }
      )
      
      return payment
    } catch (error) {
      console.error('Erreur lors du marquage du paiement:', error)
      throw error
    }
  }
}