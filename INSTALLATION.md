# 🚀 Installation Rapide - Frontend Angular

## Prérequis

Vérifiez que vous avez :
- ✅ Node.js 18+ installé (`node --version`)
- ✅ npm 9+ installé (`npm --version`)
- ✅ Backend Spring Boot qui tourne sur http://localhost:8080

## Installation en 3 Étapes

### Étape 1: Installation des dépendances

```bash
cd crm-frontend
npm install
```

⏱️ Temps estimé: 2-3 minutes

### Étape 2: Démarrer l'application

```bash
npm start
```

Vous devriez voir:
```
** Angular Live Development Server is listening on localhost:4200 **
✔ Compiled successfully.
```

### Étape 3: Ouvrir dans le navigateur

Ouvrir: **http://localhost:4200**

Vous devriez voir la page de login !

## 🎉 Connexion

Utilisez un des comptes de démonstration:

**Admin:**
- Username: `admin`
- Password: `admin123`

**Commercial:**
- Username: `commercial`
- Password: `user123`

## ⚙️ Configuration

### Changer le port

Dans `angular.json`, modifier:
```json
"serve": {
  "options": {
    "port": 4201
  }
}
```

### Changer l'URL du backend

Dans chaque service (`src/app/core/services/*.service.ts`):
```typescript
private apiUrl = 'http://votre-backend:8080/api';
```

## 🛠️ Commandes Utiles

```bash
# Développement avec auto-reload
npm start

# Build de production
npm run build
# Résultat dans dist/crm-frontend

# Tests
npm test

# Linting
npm run lint
```

## 🔍 Vérification de l'Installation

### 1. Page de Login Visible
- ✅ Gradient violet/bleu
- ✅ Logo CRM
- ✅ Formulaire de connexion
- ✅ Comptes de démo affichés

### 2. Connexion Fonctionne
- ✅ Se connecter avec admin/admin123
- ✅ Redirection vers /dashboard
- ✅ Voir le dashboard avec statistiques

### 3. Navigation Fonctionne
- ✅ Sidebar visible
- ✅ Cliquer sur "Customers"
- ✅ Voir la liste (peut être vide)

## ❌ Problèmes Courants

### Erreur: "Cannot find module '@angular/cli'"

**Solution:**
```bash
npm install -g @angular/cli
```

### Erreur: "Port 4200 already in use"

**Solution:**
```bash
# Option 1: Tuer le processus
lsof -ti:4200 | xargs kill -9

# Option 2: Changer le port
ng serve --port 4201
```

### Erreur HTTP: "Failed to load resource: the server responded with a status of 401"

**Cause:** Backend n'est pas démarré ou JWT invalide

**Solution:**
1. Vérifier que Spring Boot tourne sur http://localhost:8080
2. Se déconnecter et se reconnecter

### Page blanche / Rien ne s'affiche

**Solution:**
```bash
# Vérifier la console browser (F12)
# Nettoyer et réinstaller
rm -rf node_modules package-lock.json
npm install
npm start
```

### Erreur CORS

**Solution:**
Ajouter dans le backend Spring Boot (`SecurityConfig.java`):
```java
http.cors(cors -> cors.configurationSource(request -> {
    CorsConfiguration config = new CorsConfiguration();
    config.addAllowedOrigin("http://localhost:4200");
    config.addAllowedMethod("*");
    config.addAllowedHeader("*");
    config.setAllowCredentials(true);
    return config;
}))
```

## 📊 Vérification Backend

Avant de démarrer le frontend, vérifier que le backend répond:

```bash
# Test endpoint auth
curl http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"admin123"}'

# Devrait retourner un JSON avec le token
```

## 🎨 Personnalisation

### Changer les Couleurs

Modifier `src/styles.scss`:
```scss
:root {
  --primary-500: #votre-couleur;
  --success: #votre-couleur;
}
```

### Changer le Logo

Remplacer le SVG dans:
- `src/app/features/auth/login/login.component.html`
- `src/app/features/dashboard/dashboard.component.html`

## 📱 Test Mobile

```bash
# Démarrer avec host
ng serve --host 0.0.0.0

# Accéder depuis mobile
# http://VOTRE_IP_LOCAL:4200
```

## 🏗️ Build pour Production

```bash
# Build optimisé
npm run build -- --configuration production

# Fichiers générés dans dist/crm-frontend
# Déployer ces fichiers sur votre serveur web
```

## 🌐 Déploiement

### Option 1: Nginx

```nginx
server {
    listen 80;
    server_name crm.example.com;
    root /var/www/crm-frontend/dist/crm-frontend;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

### Option 2: Apache

```apache
<VirtualHost *:80>
    ServerName crm.example.com
    DocumentRoot /var/www/crm-frontend/dist/crm-frontend

    <Directory /var/www/crm-frontend/dist/crm-frontend>
        RewriteEngine On
        RewriteBase /
        RewriteRule ^index\.html$ - [L]
        RewriteCond %{REQUEST_FILENAME} !-f
        RewriteCond %{REQUEST_FILENAME} !-d
        RewriteRule . /index.html [L]
    </Directory>
</VirtualHost>
```

### Option 3: Docker

Créer `Dockerfile`:
```dockerfile
FROM node:18-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build -- --configuration production

FROM nginx:alpine
COPY --from=build /app/dist/crm-frontend /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

```bash
docker build -t crm-frontend .
docker run -p 80:80 crm-frontend
```

## ✅ Checklist de Démarrage

- [ ] Node.js 18+ installé
- [ ] npm install exécuté sans erreur
- [ ] Backend Spring Boot actif
- [ ] npm start lancé
- [ ] http://localhost:4200 accessible
- [ ] Login fonctionne
- [ ] Dashboard s'affiche
- [ ] Navigation fonctionne

## 📞 Support

Si vous rencontrez des problèmes:

1. **Vérifier les logs** dans la console browser (F12)
2. **Vérifier le terminal** où tourne `npm start`
3. **Vérifier le backend** - voir les logs Spring Boot
4. **Nettoyer le cache**:
   ```bash
   rm -rf node_modules package-lock.json
   npm install
   ```

## 🎓 Prochaines Étapes

Après l'installation réussie:

1. ✅ Explorer le Dashboard
2. ✅ Créer un client
3. ✅ Tester la navigation
4. ✅ Lire le README.md pour plus de détails
5. ✅ Commencer à développer vos fonctionnalités

---

**Installation réussie ? Profitez de votre CRM !** 🎉
