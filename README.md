# 🎓 Système de Gestion de Paiement des Élèves

Application web moderne de gestion des paiements scolaires avec suivi mensuel détaillé.

## 🌟 Fonctionnalités

- **Suivi mensuel** : Enregistrement des paiements par mois (février à juillet)
- **Gestion des périodes** : Support des périodes matin/soir
- **Recherche avancée** : Recherche d'élèves par nom ou période
- **Impression de reçus** : Génération de reçus professionnels au format HTML
- **Statistiques en temps réel** : Taux de paiement, montants dus, progression
- **Base de données cloud** : Intégration Supabase (PostgreSQL)
- **Design responsive** : Interface moderne avec Tailwind CSS

## 🛠️ Technologies utilisées

- **Frontend** : React 18 + Vite
- **Styling** : Tailwind CSS + Framer Motion
- **Backend** : Supabase (PostgreSQL, Auth, Storage)
- **Base de données** : PostgreSQL (via Supabase)
- **DevOps** : GitHub + Vercel/Netlify

## 🚀 Déploiement

### 1. Configuration Supabase

1. Créer un compte sur [supabase.com](https://supabase.com)
2. Créer un nouveau projet
3. Exécuter le script SQL dans `src/utils/supabase.js` (lignes 137-197)
4. Récupérer les clés d'API

### 2. Variables d'environnement

Créer un fichier `.env` à la racine :

```env
VITE_SUPABASE_URL=https://votre-projet.supabase.co
VITE_SUPABASE_KEY=votre-clé-publique
```

### 3. Installation et démarrage

```bash
# Installation des dépendances
npm install

# Développement local
npm run dev

# Build pour production
npm run build
```

## 📁 Structure du projet

```
projet_abdlkdr/
├── src/
│   ├── components/          # Composants React
│   │   ├── AddStudentModal.jsx
│   │   ├── PaymentModal.jsx
│   │   ├── SearchBar.jsx
│   │   ├── StatsDashboard.jsx
│   │   ├── StudentDetail.jsx
│   │   └── StudentList.jsx
│   ├── utils/
│   │   ├── constants.js     # Constantes et formatage
│   │   └── supabase.js      # Configuration Supabase
│   ├── App.jsx             # Composant principal
│   ├── main.jsx            # Point d'entrée
│   └── receipt.html        # Template de reçu
├── .gitignore
├── index.html
├── package.json
├── README.md
├── tailwind.config.js
└── vite.config.js
```

## 🎯 Utilisation

1. **Ajouter un élève** : Cliquez sur "Ajouter Élève" dans le header
2. **Rechercher** : Utilisez la barre de recherche par nom
3. **Marquer un paiement** : Sélectionnez un élève → "Marquer Payé"
4. **Imprimer un reçu** : Dans la vue détaillée → "Imprimer Reçu"
5. **Consulter les stats** : Dashboard avec statistiques en temps réel

## 🔐 Sécurité

- Protection des variables d'environnement
- Validation des données côté client
- Gestion des erreurs
- Fallback vers stockage local si Supabase indisponible

## 📱 Responsive

L'application est entièrement responsive et fonctionne sur :
- Ordinateurs de bureau
- Tablettes
- Smartphones

## 🤝 Contribution

1. Fork le projet
2. Créer une branche (`git checkout -b feature/AmazingFeature`)
3. Commit les changements (`git commit -m 'Add some AmazingFeature'`)
4. Push vers la branche (`git push origin feature/AmazingFeature`)
5. Ouvrir une Pull Request

## 📄 License

Ce projet est sous licence MIT - voir le fichier LICENSE pour plus de détails.

## 👨‍💻 Auteur

Développé avec ❤️ pour la gestion scolaire.

---

*Pour toute question, n'hésitez pas à ouvrir une issue !*