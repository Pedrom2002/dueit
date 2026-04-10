# Pesquisa: Backend e Sincronização em Tempo Real

## Requisitos da App
- Sync em tempo real entre 2 utilizadores (casal)
- Autenticação (individual + pairing do casal)
- Suporte offline com resolução de conflitos
- Push notifications
- Integração fácil com React Native

---

## Opções Avaliadas

### 1. Firebase (Firestore + Auth + FCM) - RECOMENDADO

**Real-time sync:** Excelente. `onSnapshot` listeners no Firestore dão sync instantâneo. Para 2 utilizadores, é trivial - basta um listener numa coleção partilhada filtrada por `coupleId`.

**Offline support:** O melhor de todos. Firestore tem persistência offline built-in (ativa por default no mobile). Permite leituras e escritas offline, sincroniza automaticamente ao recuperar conectividade. Resolução de conflitos "last write wins" ao nível do campo.

**Autenticação:** Firebase Auth suporta email/password, Google, Apple, telefone e anónimo out of the box. O pairing do casal seria implementado com Cloud Functions + invite code.

**Push notifications:** Firebase Cloud Messaging (FCM) é o standard da indústria. Gratuito e ilimitado. Integração perfeita com Cloud Functions para trigger automático.

**Preço (Free Tier):**
- Firestore: 1 GB storage, 50K reads/dia, 20K writes/dia
- Auth: Utilizadores ilimitados (email/password)
- FCM: Completamente gratuito, mensagens ilimitadas
- Cloud Functions: 2M invocações/mês
- **Para uma app de 2 utilizadores: NUNCA vais exceder o free tier**

**React Native:** `@react-native-firebase/app` é a biblioteca mais madura e battle-tested para RN.

**Modelo de dados:** NoSQL (documentos). Flexível para iteração rápida, mas limitado em queries complexas (sem joins server-side, queries compostas requerem índices compostos).

---

### 2. Supabase (PostgreSQL + Realtime + Auth)

**Real-time sync:** Bom. Usa CDC (Change Data Capture) do PostgreSQL via WebSockets. Também tem Broadcast e Presence channels.

**Offline support:** FRACO. Não tem offline persistence built-in. Precisarias de implementar com WatermelonDB ou SQLite + PowerSync. Adiciona complexidade significativa.

**Autenticação:** Supabase Auth (GoTrue) com email, magic links, OAuth. Row Level Security (RLS) no PostgreSQL é um modelo de segurança poderoso.

**Push notifications:** Não tem. Precisas integrar FCM/APNs separadamente ou usar OneSignal/Expo Notifications.

**Preço (Free Tier):**
- Database: 500 MB, API requests ilimitados
- Auth: 50K MAUs
- Realtime: 200 conexões simultâneas
- Storage: 1 GB
- Pro: $25/mês

**React Native:** `@supabase/supabase-js` funciona em RN com configuração extra (storage adapter para auth tokens).

**Modelo de dados:** PostgreSQL relacional. Excelente para queries complexas, joins, views, stored procedures. Mais poderoso que Firestore para dados relacionais.

---

### 3. Appwrite

**Real-time sync:** Bom. WebSocket subscriptions a nível de documento/coleção/base de dados.

**Offline support:** Não tem. Como Supabase, implementação manual necessária.

**Autenticação:** Completa. Email, OAuth2 (30+ providers), Teams feature (interessante para pairing de casal).

**Push notifications:** Serviço de Messaging que suporta FCM, APNs, SMS e email. Mais recente, menos battle-tested.

**Preço:** Self-hosted gratuito. Cloud Free: 75K API requests/mês, 2 GB storage. Pro: $15/mês por membro.

**React Native:** SDK oficial `react-native-appwrite`. Comunidade menor.

---

### 4. Custom Backend (Node.js + PostgreSQL + WebSockets)

**Real-time:** Controlo total via Socket.IO/ws. Simples para 2 utilizadores.

**Offline:** Implementação completamente manual (SQLite + sync protocol + CRDT/conflict resolution).

**Autenticação:** Manual (Passport.js) ou Auth0/Clerk.

**Push notifications:** Integração manual com FCM/APNs.

**Preço:** VPS ~$6-12/mês (DigitalOcean, Railway, Fly.io). PostgreSQL managed gratuito (Neon, Supabase).

**Veredicto:** Over-engineering massivo para uma app de 2 utilizadores. Meses de desenvolvimento para algo que Firebase dá gratuitamente.

---

### 5. AWS Amplify

**Real-time:** AppSync (GraphQL) com subscriptions WebSocket. Amplify DataStore para sync local.

**Offline:** Muito bom. DataStore foi desenhado para offline-first.

**Autenticação:** Amazon Cognito. Capaz mas complexo.

**Push notifications:** Amazon Pinpoint. Funcional mas heavyweight.

**Preço:** Free tier 12 meses, depois complexo e imprevisível (billing surprises da AWS são famosas).

**Veredicto:** Demasiado complexo e pesado. DX inferior ao Firebase.

---

### 6. Convex

**Real-time:** O melhor. Todas as queries são automaticamente real-time por default (zero código extra).

**Offline:** Limitado. Sem persistência offline built-in.

**Autenticação:** Via Clerk ou Auth0 (sem auth próprio).

**Push notifications:** Não tem (via action functions externas).

**Preço:** Free: 1M function calls/mês, 1 GB storage. Pro: $25/mês.

**Veredicto:** Excelente real-time mas falta de offline support é crítica para mobile.

---

## Tabela Comparativa

| Critério              | Firebase   | Supabase  | Appwrite | Custom  | Amplify   | Convex    |
|-----------------------|------------|-----------|----------|---------|-----------|-----------|
| Real-time sync        | Excelente  | Bom       | Bom      | DIY     | Muito Bom | Excelente |
| Offline support       | Excelente  | Fraco     | Fraco    | DIY     | Muito Bom | Fraco     |
| Autenticação          | Excelente  | Muito Bom | Muito Bom| DIY     | Bom       | Via 3rd   |
| Push notifications    | Excelente  | Não tem   | Bom      | DIY     | Bom       | Não tem   |
| Free tier (2 users)   | Sobra      | Sobra     | Adequado | Depende | Suficiente| Sobra     |
| React Native DX       | Melhor     | Bom       | OK       | Total   | OK        | OK        |
| Modeling flexibility   | Flexível   | Melhor    | OK       | Melhor  | OK        | Bom       |
| Curva aprendizagem    | Baixa      | Baixa-Méd | Média    | Alta    | Alta      | Baixa-Méd |
| Vendor lock-in        | Alto       | Baixo     | Baixo    | Nenhum  | Alto      | Alto      |

---

## Conclusão

**Firebase é a escolha clara para esta app.** Razões:

1. **Offline support é CRÍTICO para mobile** e o Firebase é o melhor. Utilizadores vão usar a app no supermercado, metro, áreas com rede fraca. Firestore resolve isto automaticamente sem código extra.
2. **Real-time sync é trivial** - um `onSnapshot` listener dá sync instantâneo entre os parceiros.
3. **Push notifications são built-in** via FCM sem serviços adicionais.
4. **Custo $0/mês** para uma app de casal, mesmo com uso intenso.
5. **Integração React Native é a mais madura** de todas as opções.
6. **Velocidade de desenvolvimento é a mais rápida** - podes ter sync, offline, auth e push a funcionar num dia.

### Alternativa: Supabase (se offline não for prioridade)
Se os utilizadores vão usar a app maioritariamente com internet, Supabase é excelente pela potência do PostgreSQL e RLS. Combinar com PowerSync para offline.

---

## Implementação do Pairing (Firebase)

1. User A regista-se → cria documento `Couple` com invite code (ex: "ABCD-1234")
2. User A partilha código com parceiro/a (SMS, WhatsApp, etc.)
3. User B regista-se → introduz código
4. Cloud Function valida código → adiciona User B ao casal
5. Ambos têm acesso à coleção `/couples/{coupleId}/tasks`
6. Códigos expiram após 7 dias por segurança

### Estrutura Firestore sugerida:
```
/couples/{coupleId}
  - user1Id, user2Id, createdAt, inviteCode

/couples/{coupleId}/categories/{categoryId}
  - name, icon, color, sortOrder

/couples/{coupleId}/categories/{categoryId}/subcategories/{subId}
  - name, icon, sortOrder

/couples/{coupleId}/tasks/{taskId}
  - title, description, assignedTo, createdBy, status, priority
  - dueDate, dueTime, categoryId, subcategoryId
  - isRecurring, recurrenceRule, completedBy, completedAt

/users/{userId}
  - displayName, email, coupleId, fcmToken, avatar
```
