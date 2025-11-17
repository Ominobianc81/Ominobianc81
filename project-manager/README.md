# 🏗️ Gestionale Commesse - Studio Tecnico

Applicazione web completa per la gestione professionale dei progetti (commesse) di uno studio tecnico di ingegneria strutturale.

## ✨ Caratteristiche Principali

### 📊 Dashboard Generale
- **Statistiche in tempo reale**: Visualizza totale commesse, attive, sospese e concluse
- **Lista completa progetti**: Con barre di avanzamento principale ed episodi
- **Ricerca e filtri**: Trova rapidamente le commesse per nome o stato
- **Pannello attività laterale**: To-do list generale e per tutte le commesse

### 📋 Dettaglio Commessa
- **Informazioni complete**: Nome, descrizione, tipo di lavoro e stato
- **Timeline visuale verticale**: 11 modelli predefiniti per tipo di lavoro
  - Progettazione Strutturale Completa
  - Progettazione Strutturale (solo calcoli)
  - Progettazione Strutturale (solo fondazioni)
  - Progettazione Geotecnica
  - Valutazione della Sicurezza
  - Valutazione Sicurezza per Sanatoria
  - Variante Sostanziale
  - Variante non Sostanziale
  - D.L. Strutturale
  - Collaudo
  - Richiesta Integrazioni da Enti

### 🎯 Gestione Episodi
- **Sotto-progetti**: Crea episodi come varianti, collaudi, ecc.
- **Timeline dedicate**: Ogni episodio ha la propria timeline con fasi specifiche
- **Tracciamento separato**: Monitoraggio avanzamento indipendente

### 📝 Storico e Allegati
- **Note cronologiche**: Aggiungi note con timestamp automatico
- **Upload file**: Drag & drop o click per caricare documenti
- **Paste immagini**: Incolla direttamente screenshot (Ctrl+V)
- **Storage cloud**: File salvati su Firebase Storage

### ✅ To-Do Lists
- **Per commessa**: Attività specifiche del progetto
- **Generali**: Attività non legate a progetti specifici
- **Assegnazioni**: Assegna attività ai membri del team
- **Scadenze**: Imposta date di scadenza
- **Progress tracking**: Visualizzazione avanzamento attività

### 🤖 Funzionalità AI (Claude)
- **✨ Suggerisci Attività**: Genera automaticamente 3-5 attività pertinenti basate su titolo e descrizione della commessa
- **✨ Riassumi Note**: Crea un riassunto intelligente di tutte le note cronologiche del progetto

## 🚀 Installazione

### Prerequisiti
- Node.js 18+ e npm
- Account Firebase
- API Key Claude (opzionale, per funzionalità AI)

### Passo 1: Installa Dipendenze

```bash
npm install
```

### Passo 2: Configura Firebase

1. Vai su [Firebase Console](https://console.firebase.google.com/)
2. Crea un nuovo progetto o usa uno esistente
3. Attiva **Authentication** > **Email/Password**
4. Attiva **Firestore Database** in modalità test (o imposta regole di sicurezza)
5. Attiva **Storage** in modalità test (o imposta regole di sicurezza)
6. Vai su **Impostazioni Progetto** > **Le tue app** > Copia le credenziali

### Passo 3: Configura Variabili d'Ambiente

Crea un file `.env.local` nella root del progetto:

```bash
cp .env.example .env.local
```

Modifica `.env.local` con le tue credenziali:

```env
VITE_FIREBASE_API_KEY=tua_api_key
VITE_FIREBASE_AUTH_DOMAIN=tuo_auth_domain
VITE_FIREBASE_PROJECT_ID=tuo_project_id
VITE_FIREBASE_STORAGE_BUCKET=tuo_storage_bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=tuo_messaging_sender_id
VITE_FIREBASE_APP_ID=tuo_app_id

# Opzionale - Per funzionalità AI
VITE_CLAUDE_API_KEY=sk-ant-...
```

Poi aggiorna il file `src/services/firebase.js` con le tue credenziali.

### Passo 4: Avvia l'Applicazione

```bash
npm run dev
```

L'app sarà disponibile su [http://localhost:5173](http://localhost:5173)

## 🔒 Regole di Sicurezza Firebase

### Firestore Rules

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Projects
    match /projects/{projectId} {
      allow read, write: if request.auth != null &&
        request.auth.uid == resource.data.userId;
    }

    // Todos
    match /todos/{todoId} {
      allow read, write: if request.auth != null &&
        request.auth.uid == resource.data.userId;
    }
  }
}
```

### Storage Rules

```javascript
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /projects/{projectId}/{allPaths=**} {
      allow read, write: if request.auth != null;
    }
  }
}
```

## 🛠️ Tecnologie Utilizzate

- **React 18** - UI library
- **Vite** - Build tool velocissimo
- **React Router** - Navigazione
- **Firebase**:
  - Authentication - Gestione utenti
  - Firestore - Database real-time
  - Storage - File storage
- **Tailwind CSS** - Styling utility-first
- **Lucide React** - Icone moderne
- **Anthropic Claude API** - Intelligenza artificiale

## 📱 Design Responsive

L'applicazione è completamente responsive e ottimizzata per:
- 💻 Desktop
- 📱 Tablet
- 📱 Mobile

## 🎨 Tema Colori

- **Primary**: Blu (#2563eb - blue-600)
- **Background**: Grigio chiaro (#f9fafb - gray-50)
- **Text**: Grigio scuro (#111827 - gray-900)
- **Accents**: Bianco puro (#ffffff)

## 📖 Struttura del Progetto

```
project-manager/
├── src/
│   ├── components/        # Componenti riusabili
│   │   ├── CreateProjectModal.jsx
│   │   ├── EpisodesList.jsx
│   │   ├── NotesSection.jsx
│   │   ├── PrivateRoute.jsx
│   │   ├── ProjectCard.jsx
│   │   ├── ProjectTodos.jsx
│   │   ├── TimelineView.jsx
│   │   └── TodoSidebar.jsx
│   ├── contexts/          # Context React
│   │   └── AuthContext.jsx
│   ├── pages/             # Pagine principali
│   │   ├── Dashboard.jsx
│   │   ├── Login.jsx
│   │   ├── ProjectDetail.jsx
│   │   └── Register.jsx
│   ├── services/          # Servizi esterni
│   │   ├── ai.js
│   │   └── firebase.js
│   ├── utils/             # Utilità
│   │   └── timelines.js   # 11 timeline predefinite
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .env.example
├── .gitignore
├── package.json
├── postcss.config.js
├── tailwind.config.js
└── vite.config.js
```

## 🚦 Come Usare l'Applicazione

### 1. Registrazione/Login
- Crea un account con email e password
- Ogni utente vede solo le proprie commesse

### 2. Creare una Commessa
- Click su "Nuova Commessa"
- Inserisci nome, descrizione e tipo di lavoro
- La timeline viene creata automaticamente

### 3. Gestire la Timeline
- Click su una fase per segnarla come completata
- La percentuale si aggiorna automaticamente

### 4. Aggiungere Episodi
- Nella pagina di dettaglio, click "Aggiungi Episodio"
- Scegli il tipo (es. Variante, Collaudo)
- Gestisci la timeline dell'episodio separatamente

### 5. Usare l'AI
- **Suggerisci Attività**: Genera automaticamente to-do basate sul progetto
- **Riassumi Note**: Ottieni un riassunto intelligente delle note

## ⚠️ Note Importanti

### API Claude
- Le funzionalità AI richiedono una API key di Anthropic Claude
- Ottieni la tua chiave su: [https://console.anthropic.com/](https://console.anthropic.com/)
- **Attenzione**: L'uso dell'API da browser (`dangerouslyAllowBrowser: true`) è solo per sviluppo
- In produzione, usa un backend server per le chiamate API

### Sicurezza
- Mai committare il file `.env.local` nel repository
- Usa le regole di sicurezza Firebase appropriate
- In produzione, implementa rate limiting e validazione server-side

## 📈 Sviluppi Futuri

- [ ] Export PDF dei progetti
- [ ] Notifiche email per scadenze
- [ ] Grafici di avanzamento
- [ ] Dashboard collaborativa per team
- [ ] App mobile nativa
- [ ] Integrazione calendario
- [ ] Template personalizzabili
- [ ] Backup automatici

## 📄 Licenza

Progetto sviluppato per uso professionale. Tutti i diritti riservati.

---

**Versione**: 1.0.0
**Ultima Modifica**: Novembre 2024
**Sviluppato con** ❤️ **per studi tecnici di ingegneria**
