# Pesquisa: Frameworks Cross-Platform (Android + iOS)

## Objetivo
Avaliar as melhores opções para desenvolver uma app mobile cross-platform para gestão de tarefas em casal.

---

## Frameworks Avaliados

### 1. React Native + Expo (RECOMENDADO)

**Versão atual:** React Native 0.76+ com New Architecture (Fabric renderer + TurboModules)
**Expo SDK:** 52+

**Vantagens:**
- Ecossistema maduro e enorme comunidade (maior de todos)
- Expo simplifica enormemente o desenvolvimento (sem necessidade de Xcode/Android Studio para builds)
- New Architecture melhora performance significativamente (JSI bridge nativa)
- Hermes engine como default (startup rápido, menor uso de memória)
- Reutilização de conhecimento React/JavaScript/TypeScript
- NPM ecosystem: acesso a milhares de bibliotecas
- EAS Build: builds na cloud sem necessidade de Mac para iOS
- Hot reloading excelente para desenvolvimento rápido
- OTA updates via EAS Update (atualizações sem passar pela store)

**Desvantagens:**
- Performance não é totalmente nativa (mas suficiente para 99% dos casos)
- Algumas bibliotecas nativas podem ter bugs ou falta de manutenção
- Debugging pode ser complexo quando envolve código nativo
- Bundle size ligeiramente maior que apps nativas

**Para a nossa app:** Perfeito. Uma app de tarefas não precisa de performance gráfica intensiva. O ecossistema tem todas as bibliotecas necessárias para sync em tempo real, offline support, push notifications, etc.

---

### 2. Flutter

**Versão atual:** Flutter 3.x com Dart

**Vantagens:**
- Excelente performance (compila para código nativo ARM)
- UI consistente em todas as plataformas (render engine próprio)
- Hot reload muito rápido
- Widget system poderoso e flexível
- Material Design 3 e Cupertino widgets built-in
- Suporte web e desktop (multi-plataforma além de mobile)
- Forte apoio da Google

**Desvantagens:**
- Dart é uma linguagem menos popular que JavaScript/TypeScript
- Ecossistema de packages menor que NPM
- Aplicações têm aspeto "Flutter" reconhecível (pode não parecer 100% nativo)
- Tamanho da app base é maior (~15-20MB vs ~7-10MB React Native)
- Menos developers disponíveis no mercado
- Integração com bibliotecas JS existentes não é possível

**Para a nossa app:** Viável mas desnecessário. O overhead de aprender Dart não compensa quando React Native resolve o problema igualmente bem.

---

### 3. Kotlin Multiplatform (KMP)

**Versão atual:** Kotlin 2.x, KMP estável desde 2023

**Vantagens:**
- Lógica de negócio partilhada em Kotlin (UI nativa por plataforma)
- Performance nativa verdadeira (compila para JVM no Android, nativo no iOS)
- Forte apoio da JetBrains e Google (Kotlin é a linguagem oficial Android)
- Excelente para equipas que já sabem Kotlin

**Desvantagens:**
- Não partilha UI entre plataformas (precisa de SwiftUI + Jetpack Compose separados)
- Curva de aprendizagem elevada
- Ecossistema mais pequeno e menos maduro para mobile
- Precisa de conhecimento de ambas as plataformas nativas
- Ferramentas e debugging menos maduros
- Menos tutoriais e recursos disponíveis

**Para a nossa app:** Excessivo para o que precisamos. Requer manter duas UI layers separadas.

---

### 4. Capacitor/Ionic

**Vantagens:**
- Usa tecnologias web (HTML, CSS, JS)
- Fácil para developers web
- Acesso a plugins nativos

**Desvantagens:**
- Performance inferior (WebView-based)
- UX não se sente nativa
- Limitações em funcionalidades nativas complexas

**Para a nossa app:** Não recomendado. A experiência do utilizador seria inferior.

---

## Tabela Comparativa

| Critério              | React Native + Expo | Flutter    | KMP        | Capacitor |
|-----------------------|---------------------|------------|------------|-----------|
| Performance           | Muito Boa           | Excelente  | Nativa     | Razoável  |
| Ecossistema           | Enorme              | Grande     | Pequeno    | Médio     |
| Curva aprendizagem    | Baixa (se sabe JS)  | Média      | Alta       | Baixa     |
| Comunidade            | Maior               | Grande     | Crescente  | Média     |
| Velocidade dev        | Rápida              | Rápida     | Lenta      | Rápida    |
| Real-time sync libs   | Excelentes          | Boas       | Limitadas  | Razoáveis |
| Offline support libs  | Excelentes          | Boas       | Manuais    | Limitadas |
| Push notifications    | Maduro              | Maduro     | Manual     | Via plugin|
| Custo de deploy       | Baixo (EAS)         | Médio      | Alto       | Baixo     |
| Contratação futura    | Fácil               | Média      | Difícil    | Fácil     |

---

## Conclusão

**React Native com Expo é a escolha clara para esta app.** As razões principais:

1. O ecossistema tem todas as ferramentas necessárias (Firebase, Supabase, push notifications, offline storage)
2. A performance é mais que suficiente para um gestor de tarefas
3. O Expo elimina a complexidade de builds nativas e permite builds iOS sem Mac
4. A maior comunidade garante suporte e bibliotecas bem mantidas
5. JavaScript/TypeScript são as linguagens mais populares do mundo
6. OTA updates permitem corrigir bugs sem esperar review das stores
