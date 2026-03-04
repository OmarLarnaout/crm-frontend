# 🎨 CRM Frontend - Angular Application

## Vue d'ensemble

Application frontend moderne construite avec **Angular 17** en mode standalone, offrant une interface élégante et responsive pour le système CRM.

## ✨ Caractéristiques

### Design & UX
- 🎨 **Design moderne** avec gradients et animations fluides
- 📱 **Responsive** - S'adapte à tous les écrans
- 🌈 **Palette de couleurs professionnelle** - Bleu, vert, orange, violet
- ⚡ **Animations** - Transitions douces et micro-interactions
- 🎯 **Composants réutilisables** - Architecture modulaire

### Fonctionnalités Implémentées
- ✅ Authentification JWT complète (Login/Register)
- ✅ Dashboard avec statistiques
- ✅ Navigation avec sidebar élégante
- ✅ Liste des clients avec tableau
- ✅ Protection des routes avec guards
- ✅ Intercepteur HTTP pour JWT
- ✅ Gestion d'état avec Signals
- ✅ Services API complets

## 📦 Installation

```bash
# Aller dans le répertoire frontend
cd crm-frontend

# Installer les dépendances
npm install

# Démarrer l'application
npm start

# L'application sera disponible sur http://localhost:4200
```

## 🗂 Structure du Projet

```
src/
├── app/
│   ├── core/                      # Services, guards, interceptors
│   │   ├── guards/
│   │   │   └── auth.guard.ts      # Protection des routes
│   │   ├── interceptors/
│   │   │   └── auth.interceptor.ts # Ajout du JWT token
│   │   ├── models/
│   │   │   └── models.ts          # Interfaces TypeScript
│   │   └── services/
│   │       ├── auth.service.ts    # Service authentification
│   │       └── customer.service.ts # Service clients
│   │
│   ├── features/                  # Modules fonctionnels
│   │   ├── auth/
│   │   │   ├── login/            # Page de connexion
│   │   │   └── register/         # Page d'inscription
│   │   ├── dashboard/            # Dashboard principal
│   │   ├── customers/            # Gestion clients
│   │   ├── opportunities/        # Gestion opportunités
│   │   └── tasks/                # Gestion tâches
│   │
│   ├── app.component.ts          # Composant racine
│   ├── app.config.ts             # Configuration Angular
│   └── app.routes.ts             # Routes de l'application
│
├── index.html                     # Page HTML principale
├── main.ts                        # Point d'entrée
└── styles.scss                    # Styles globaux
```

## 🎯 Composants Principaux

### 1. Login Component
- Design élégant avec gradient animé
- Validation de formulaire réactive
- Comptes de démo affichés
- Gestion d'erreurs

### 2. Dashboard Component
- Sidebar de navigation moderne
- Statistiques en cartes colorées
- Actions rapides
- Profil utilisateur

### 3. Customer List Component
- Tableau responsive
- Badges de statut colorés
- Navigation vers les détails
- Bouton d'ajout

## 🛠 Technologies Utilisées

| Technologie | Version | Usage |
|------------|---------|-------|
| Angular | 17.0 | Framework principal |
| TypeScript | 5.2 | Langage |
| RxJS | 7.8 | Programmation réactive |
| SCSS | - | Styles |
| Signals | Angular 17 | State management |

## 🎨 Design System

### Couleurs Principales
```scss
--primary-500: #2563eb;    // Bleu principal
--success: #10b981;        // Vert succès
--warning: #f59e0b;        // Orange avertissement
--danger: #ef4444;         // Rouge danger
```

### Composants UI
- Boutons (primary, secondary, success, danger)
- Cards avec ombre
- Tables responsive
- Badges de statut
- Forms avec validation
- Alertes
- Spinners de chargement

## 🔐 Sécurité

### Authentification
- JWT Token Storage (localStorage)
- Intercepteur HTTP automatique
- Auth Guard pour routes protégées
- Déconnexion automatique

### Guards Implémentés
```typescript
authGuard: CanActivateFn
// Vérifie si l'utilisateur est authentifié
// Redirige vers /login si non authentifié
```

## 📡 Services API

### AuthService
```typescript
login(credentials: LoginRequest): Observable<ApiResponse<LoginResponse>>
register(data: RegisterRequest): Observable<ApiResponse<LoginResponse>>
logout(): void
getToken(): string | null
isAuthenticated(): boolean
hasRole(role: string): boolean
```

### CustomerService
```typescript
getCustomers(page, size, sortBy, sortDir): Observable<ApiResponse<Customer[]>>
getCustomer(id): Observable<ApiResponse<Customer>>
createCustomer(customer): Observable<ApiResponse<Customer>>
updateCustomer(id, customer): Observable<ApiResponse<Customer>>
deleteCustomer(id): Observable<ApiResponse<void>>
searchCustomers(query, page, size): Observable<ApiResponse<Customer[]>>
filterCustomers(...): Observable<ApiResponse<Customer[]>>
```

## 🚀 Commandes Disponibles

```bash
# Développement
npm start                  # Démarre le serveur dev (port 4200)
npm run build              # Build de production
npm run watch              # Build avec watch mode

# Tests
npm test                   # Lance les tests unitaires
npm run lint               # Vérifie le code

# Production
npm run build              # Build optimisé pour prod
```

## 📝 Configuration

### Backend API URL
Modifier dans les services (`src/app/core/services/*.service.ts`):
```typescript
private apiUrl = 'http://localhost:8080/api';
```

### Environnements
Créer `src/environments/environment.ts`:
```typescript
export const environment = {
  production: false,
  apiUrl: 'http://localhost:8080/api'
};
```

## 🎭 Comptes de Démonstration

| Username | Password | Rôle |
|----------|----------|------|
| admin | admin123 | ADMIN |
| commercial | user123 | COMMERCIAL |

## 📱 Responsive Design

- **Desktop** (1024px+): Sidebar fixe, layout large
- **Tablet** (768px - 1023px): Sidebar réduite
- **Mobile** (<768px): Sidebar cachée, menu mobile

## ⚡ Performance

### Optimisations
- Lazy loading des routes
- Standalone components (plus de NgModules)
- Signals pour réactivité optimisée
- OnPush change detection
- AOT compilation

### Bundle Size
- Initial: ~500KB
- Lazy chunks: ~50-100KB chacun

## 🧩 Composants À Compléter

Pour une application complète, implémenter:

1. **Customer Form** - Création/édition de clients
2. **Customer Detail** - Détails complet d'un client
3. **Opportunity List** - Liste des opportunités
4. **Opportunity Form** - Création d'opportunités
5. **Task List** - Liste des tâches
6. **Task Form** - Gestion des tâches
7. **Filters** - Filtres avancés
8. **Charts** - Graphiques et statistiques
9. **Notifications** - Toast notifications
10. **Profile** - Page de profil utilisateur

## 🎓 Guide de Développement

### Créer un Nouveau Composant
```bash
ng generate component features/mon-module/mon-composant --standalone
```

### Ajouter un Service
```typescript
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class MonService {
  constructor(private http: HttpClient) {}
}
```

### Ajouter une Route
Dans `app.routes.ts`:
```typescript
{
  path: 'ma-route',
  canActivate: [authGuard],
  loadComponent: () => import('./features/...').then(m => m.MonComponent)
}
```

## 🐛 Débogage

### Console Browser
Ouvrir les DevTools (F12) pour voir:
- Erreurs HTTP
- State de l'application
- Network requests

### Angular DevTools
Installer l'extension Chrome "Angular DevTools" pour:
- Inspecter les composants
- Voir le change detection
- Profiler les performances

## 📚 Ressources

- [Documentation Angular](https://angular.io/docs)
- [RxJS Documentation](https://rxjs.dev/)
- [Angular Signals](https://angular.io/guide/signals)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

## 🤝 Contribution

1. Créer une branche feature
2. Implémenter les changements
3. Tester localement
4. Commit avec des messages clairs
5. Push et créer une Pull Request

## 📄 Licence

Ce projet fait partie du CRM Application - Voir LICENSE pour plus de détails.

## 🎉 Prochaines Étapes

1. **Compléter les CRUD** - Toutes les entités
2. **Ajouter Charts** - Visualisation de données
3. **Implémenter Filters** - Recherche avancée
4. **Ajouter Tests** - Unit & E2E tests
5. **Optimiser Performance** - Lazy loading, caching
6. **Améliorer UX** - Animations, transitions
7. **Ajouter i18n** - Multi-langues
8. **PWA** - Application offline

---

**Frontend construit avec ❤️ et Angular 17**
