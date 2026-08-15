# BuildLink - Italiano Tecnico

MVP web per imparare italiano operativo da cantiere: oggetti, azioni, rischi, traduzioni, pronuncia via Web Speech API, esempi reali, preferiti e stato apprendimento.

## Stack

- Next.js App Router
- TypeScript strict
- React
- Tailwind CSS
- SQLite
- Prisma
- Auth email/password con cookie httpOnly
- Validazione Zod

## Prerequisiti

- Node.js 18+
- npm

## Installazione

```bash
cp .env.example .env
npm install
npx prisma migrate dev --name init
npm run seed
npm run dev
```

Apri `http://localhost:3000`.

## Credenziali demo

Admin:

```text
email: admin@buildlink.local
password: Admin123!
```

Utente:

```text
email: ahmed@example.com
password: Password123!
```

## Struttura

```text
app/          pagine e API route Next.js
components/   componenti UI riutilizzabili
lib/          auth, prisma, import, validazione e query contenuti
prisma/       schema e seed database
public/demo/  asset demo locali
scripts/      comandi CLI
types/        tipi condivisi futuri
```

## Comandi

```bash
npm run dev
npm run build
npm run seed
npm run import:json -- ./content.json
```

## API principali

```text
GET    /api/content
GET    /api/content/:id
POST   /api/content
PUT    /api/content/:id
DELETE /api/content/:id
GET    /api/categories
GET    /api/search?q=trapano
POST   /api/progress
POST   /api/import
```

Le API di scrittura contenuti e import richiedono ruolo `ADMIN`.

## Esempio import JSON

```json
{
  "type": "OBJECT",
  "level": "A1",
  "status": "DRAFT",
  "category": "Attrezzi",
  "pronunciation": "tra-pa-no",
  "safetyNote": "Prima di forare una parete verifica la presenza di cavi elettrici o tubazioni.",
  "translations": {
    "it": {
      "title": "Trapano",
      "description": "Il trapano è un utensile utilizzato per forare.",
      "exampleSentence": "Passami il trapano."
    },
    "en": {
      "title": "Drill",
      "description": "A drill is a tool used to make holes.",
      "exampleSentence": "Pass me the drill."
    },
    "ar": {
      "title": "مِثْقاب",
      "description": "المثقاب أداة تستخدم للحفر.",
      "exampleSentence": "ناولني المثقاب."
    }
  },
  "professions": ["Muratore", "Elettricista", "Idraulico"],
  "tags": ["attrezzi", "forare", "muro"],
  "media": [
    {
      "type": "IMAGE",
      "source": "GENERATED",
      "url": "/demo/construction-card.svg"
    }
  ]
}
```

## Note MVP

- L'audio usa `speechSynthesis` del browser con `it-IT`.
- Le immagini sono asset demo locali, ma il modello `Media` è già predisposto per source, licenza, attribuzione, URL esterni e prompt di generazione.
- L'admin usa editor JSON validato, coerente con la futura pipeline Topic -> LLM -> JSON -> REVIEW -> PUBLISHED.
