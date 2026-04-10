# Auditoria de Segurança - Torg App

**Data:** 2026-03-04
**Fase:** Sprint 1 (scaffold com mock data)

## Resumo: 17 vulnerabilidades encontradas

| # | Vulnerabilidade | Severidade | Estado |
|---|----------------|-----------|--------|
| 1 | Firebase config hardcoded | ALTA | A CORRIGIR |
| 2 | Sem Firestore security rules | CRITICA | A CORRIGIR |
| 3 | Sem auth guard nos ecrãs | CRITICA | A CORRIGIR |
| 4 | Sem validação de input (tarefas) | ALTA | A CORRIGIR |
| 5 | Sem Firebase auth state listener | ALTA | A CORRIGIR |
| 6 | Mock PII data hardcoded | MEDIA | A CORRIGIR |
| 7 | Deep links desprotegidos | MEDIA | A CORRIGIR |
| 8 | Sem rate limiting (nudge/tasks) | MEDIA | Sprint futuro |
| 9 | Invite code brute-force risk | ALTA | A CORRIGIR |
| 10 | FCM token privacy risk | MEDIA | Sprint futuro |
| 11 | i18n escaping desactivado | BAIXA | Aceitável para native |
| 12 | MMKV sem encriptação | BAIXA | A CORRIGIR |
| 13 | Sem Android network security | BAIXA | A CORRIGIR |
| 14 | Sem GDPR/privacy compliance | MEDIA | Pré-lançamento |
| 15 | Zustand store persistence security | BAIXA | Sprint futuro |
| 16 | Sem validação de URLs WebView | BAIXA | Sprint futuro |
| 17 | Sem dependency audit process | BAIXA | CI/CD |

Ver ficheiro detalhado com todas as correções implementadas no código.
