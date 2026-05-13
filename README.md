# 🚀 My DropZone — Plateforme de Livraison Express

> Plateforme web complète pour service de livraison au Cameroun  
> Stack : Vite · React 18 · TypeScript · Redux Toolkit · Tailwind CSS · Framer Motion · Leaflet

---

## ✨ Fonctionnalités

### 🌐 Site Public
- **Accueil** — Hero animé, features, how-it-works, CTA
- **Commander** — Formulaire dynamique local/inter-ville, validation Zod, calcul tarifaire auto, redirection WhatsApp
- **Tarifs** — Plans tarifaires avec mise en avant du plan Express
- **Entreprises** — Solutions B2B, API, facturation mensuelle
- **Comment ça marche** — Guide pas à pas
- **À propos** — Histoire, valeurs, équipe
- **Contact** — Formulaire + infos contact

### 📍 Tracking
- Recherche par numéro de commande
- Carte Leaflet centrée Cameroun
- Markers : collecte 🟢 · destination 🔴 · livreur 🔵
- Simulation mouvement livreur en temps réel
- Timeline d'événements
- Infos livreur + appel direct

### 🔐 Authentification Admin
- Login JWT (demo : `admin@mydropzone.cm` / `admin123`)
- Token localStorage
- Routes protégées (PrivateRoute)
- Logout

### 📊 Admin Panel
| Page | Fonctionnalités |
|------|----------------|
| Dashboard | Stats (commandes, livrées, en cours, revenus), tableau récent |
| Commandes | Liste complète, filtres statut, recherche, pagination |
| Détail commande | Infos complètes, changement statut, assignation livreur |
| Tracking Live | Carte admin avec tous les livreurs actifs |
| Livreurs | Liste, ajout dynamique via modal |
| Analytiques | Bar chart, line chart revenus, doughnut répartition |
| Paramètres | Tarifs, numéro WhatsApp, nom plateforme |

---

## 🚀 Installation

```bash
# 1. Cloner / dézipper le projet
cd mydropzone

# 2. Installer les dépendances
npm install

# 3. Configurer les variables d'environnement
cp .env.example .env
# Éditer .env avec vos valeurs

# 4. Lancer en développement
npm run dev
```

Ouvrir : http://localhost:3000

---

## 🔑 Accès démo

| Rôle | URL | Email | Password |
|------|-----|-------|----------|
| Admin | `/admin/login` | `admin@mydropzone.cm` | `admin123` |

### Pages de test
- `/` — Accueil
- `/commander` — Formulaire de commande
- `/tracking/MDZ-2024-001` — Tracking avec simulation

---

## 📁 Structure du projet

```
src/
├── types/          # Interfaces TypeScript
├── store/          # Redux (authSlice, orderSlice, trackingSlice)
├── services/       # API (authService, orderService, trackingService)
├── hooks/          # useAuth, useOrders
├── components/
│   ├── ui/         # Button, Card, FormInput, Modal, Table
│   ├── layout/     # Navbar, Footer, AdminSidebar
│   └── shared/     # MapComponent, StatusBadge, PrivateRoute
├── pages/
│   ├── public/     # Home, Order, Pricing, Entreprises, HowItWorks, About, Contact
│   ├── tracking/   # Tracking
│   └── admin/      # Login, Dashboard, Orders, OrderDetail, Couriers, Analytics, Settings
└── utils/          # formatters, validators (Zod schemas)
```

---

## 🔌 Connexion au backend

Les services sont en mode **mock** par défaut. Pour connecter à un vrai backend :

### 1. Configurer `.env`
```env
VITE_API_URL=https://votre-api.com/v1
VITE_WHATSAPP_NUMBER=237600000000
```

### 2. Décommenter les appels API dans les services

**`src/services/authService.ts`**
```ts
// Remplacer le bloc demo par :
return await api.post('/auth/login', payload)
```

**`src/services/orderService.ts`**
```ts
// getOrders
return await api.get('/orders', { params })

// createOrder
const result = await api.post('/orders', data)
return result
```

**`src/services/trackingService.ts`**
```ts
// getTracking
return await api.get(`/tracking/${orderId}`)

// subscribeToTracking : remplacer le setInterval par WebSocket
const ws = new WebSocket(`wss://votre-api.com/tracking/${orderId}`)
ws.onmessage = (e) => { const data = JSON.parse(e.data); onUpdate(data.position) }
return () => ws.close()
```

### 3. Endpoints API attendus
```
POST   /auth/login          { email, password } → { token, user }
GET    /orders              ?status=&page=&limit=&search= → PaginatedResponse<Order>
GET    /orders/:id          → Order
POST   /orders              CreateOrderPayload → { orderId, whatsappLink, amount }
PATCH  /orders/:id/status   { status } → Order
PATCH  /orders/:id/assign   { courierId } → Order
GET    /couriers            → Courier[]
POST   /couriers            CreateCourierPayload → Courier
GET    /tracking/:orderId   → TrackingInfo
WS     /tracking/:orderId   → { position: [lat, lng] }
```

---

## 🎨 Design System

```css
--orange:    #FF7A00
--pink:      #FF2E93
--purple:    #7B2CFF
--blue:      #2D6BFF
--dark-blue: #0F1C3F
--yellow:    #FFB000
--red:       #FF3B3B

Gradient: linear-gradient(135deg, #FF7A00, #FF2E93, #7B2CFF)
Fonts: Syne (display) + DM Sans (body)
```

---

## 🛠 Scripts

```bash
npm run dev      # Serveur dev (port 3000)
npm run build    # Build production
npm run preview  # Prévisualiser le build
npm run lint     # Linter ESLint
```

---

## 📦 Build production

```bash
npm run build
# Output dans /dist
```

Pour déployer sur Vercel/Netlify, pointer le build directory sur `dist`.

---

**My DropZone** — Fait avec ❤️ au Cameroun 🇨🇲
