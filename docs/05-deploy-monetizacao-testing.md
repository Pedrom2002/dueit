# Pesquisa: Deploy, Monetização e Testing

## 1. PUBLICAÇÃO NAS STORES

### Apple App Store
- **Conta developer:** $99/ano (obrigatório)
- **Requisitos:** Privacy labels, política de privacidade, screenshots por tamanho de device, suporte iOS 16+
- **Comissão:** 15% para small business (<$1M/ano), 30% standard, 15% após 1 ano de subscrição
- **Review:** Tipicamente 24-48h, pode demorar mais na primeira submissão

### Google Play Store
- **Conta developer:** $25 (pagamento único, vitalício)
- **IMPORTANTE:** Novas apps precisam de **closed test com 20 testers durante 14 dias** antes de acesso à produção. Começar cedo!
- **Requisitos:** Verificação de identidade, IARC rating, Data Safety section, target API 34+
- **Comissão:** 15% no primeiro $1M/ano, 30% depois

### Expo EAS Build + Submit (RECOMENDADO)
- **O que faz:** Compila a app na cloud (sem Mac para iOS!), submete automaticamente às stores
- **Free tier:** ~30 builds/mês (fila de espera, 20-40 min)
- **Production:** $99/mês (builds prioritários, mais rápidos)
- **EAS Update:** OTA updates de JavaScript sem passar pela store review

**Recomendação:** Começar no Free tier. Upgrade para Production quando tempos de build se tornam frustrantes.

### CI/CD

| Plataforma    | Melhor Para          | Preço                    |
|---------------|----------------------|--------------------------|
| EAS Build     | Projetos Expo        | Free / $99/mês           |
| GitHub Actions| Workflows custom     | 2000 min/mês free        |
| Bitrise       | Mobile-focused       | Free (limitado) / ~$90/mês|
| Codemagic     | Flutter & RN         | Free / ~$75/mês          |
| App Center    | **DESCONTINUADO**    | Não usar                 |

### Code Signing
- **iOS:** EAS gere certificados e provisioning profiles automaticamente
- **Android:** EAS gere keystores. Google Play App Signing é obrigatório.
- **Manual:** Usar `fastlane match` para iOS. Guardar keystores Android em local seguro (password manager).

---

## 2. MONETIZAÇÃO

### Análise de Preços da Concorrência

| App            | Free Tier          | Pro                    | Modelo     |
|----------------|--------------------|-----------------------|------------|
| Todoist        | 5 projetos         | ~$5/mês (anual)       | Subscrição |
| TickTick       | Features básicas   | ~$2.79/mês (anual)    | Subscrição |
| Things 3       | N/A                | $9.99-49.99           | Compra única|
| Any.do         | Básico             | ~$6/mês (anual)       | Subscrição |
| Microsoft To Do| Tudo               | Gratuito              | Gratuito   |

**Sweet spot:** $3-5/mês ou $25-50/ano

### Modelo Freemium Sugerido

**FREE (para maximizar adoção):**
- Criação, edição e conclusão de tarefas
- Até 3 categorias (tabs)
- Tarefas ilimitadas
- Sync entre casal
- Reminders básicos (1 por tarefa)
- Dark mode

**PRO (~$3.99/mês ou $29.99/ano):**
- Categorias ilimitadas + subcategorias
- Tarefas recorrentes
- Reminders múltiplos e avançados
- Nudges ao parceiro/a
- Indicador de equilíbrio de tarefas
- Temas e personalização
- Widgets (home screen)
- Anexos e ficheiros
- Filtros avançados e vistas guardadas
- Estatísticas e progresso
- Prioridade no suporte

**Opcional: Compra vitalícia $79.99-99.99** (atrai utilizadores que preferem compra única)

### Trial Gratuito
- **7 dias de Pro grátis** para novos utilizadores
- Após trial, reverter para Free (não bloquear dados existentes!)

### RevenueCat (RECOMENDADO para gestão de subscrições)
- Abstrai diferenças entre StoreKit (iOS) e Google Play Billing
- Validação de recibos server-side
- Analytics de subscrição (MRR, churn, conversão de trial)
- Paywalls e experiências A/B
- SDK React Native: `react-native-purchases`
- **Free tier:** Até $2,500/mês em revenue tracked
- **Alternativa:** Adapty (pricing competitivo)

---

## 3. ANALYTICS E CRASH REPORTING

### Stack Recomendado: Sentry + PostHog

#### Sentry (Crash Reporting)
- Crash reporting automático (nativo + JS)
- Source maps para stack traces legíveis
- Performance tracing (ecrãs lentos, API calls)
- Release health tracking
- **Free:** 5K errors/mês, 10K transactions
- **Team:** $26/mês

#### PostHog (Product Analytics)
- Event analytics, funnels, retention, paths
- Feature flags e A/B testing
- Session replay (web; mobile em beta)
- Self-hostable (open source)
- **Free:** 1M events/mês, 5K session recordings
- **Alternativa:** Mixpanel (20M events/mês free, mas sem feature flags)

#### Firebase Analytics (Complementar)
- Event logging ilimitado e gratuito
- Screen tracking automático
- Integração com Google Ads
- **Completamente gratuito**

---

## 4. TESTING

### Pirâmide de Testes Recomendada

```
        /  E2E  \        ~10% (Maestro - fluxos críticos)
       /----------\
      / Component  \     ~20% (React Native Testing Library)
     /--------------\
    /     Unit       \   ~70% (Jest - lógica de negócio)
   /------------------\
```

### Jest (Unit Tests) - START HERE
- Vem configurado com Expo
- Testar: lógica de negócio, utilities, hooks, reducers
- Preset `jest-expo` para projetos Expo

### React Native Testing Library (Component Tests) - START HERE
- Testa comportamento do utilizador, não implementação
- Queries por texto, role, testID
- `render()`, `screen`, `fireEvent`, `waitFor`

```javascript
import { render, screen, fireEvent } from '@testing-library/react-native';

test('marca tarefa como completa ao tocar no checkbox', () => {
  const onToggle = jest.fn();
  render(<TaskItem title="Comprar pão" onToggle={onToggle} />);
  fireEvent.press(screen.getByRole('checkbox'));
  expect(onToggle).toHaveBeenCalledTimes(1);
});
```

### Maestro (E2E Tests) - ADICIONAR APÓS LANÇAMENTO
- **YAML-based** (sem código necessário!)
- Mais simples que Detox (que é famoso por setup doloroso)
- Funciona com qualquer framework mobile
- Maestro Cloud para CI

```yaml
appId: com.torg.app
---
- launchApp
- tapOn: "Adicionar Tarefa"
- inputText: "Comprar leite"
- tapOn: "Guardar"
- assertVisible: "Comprar leite"
```

### Mínimo viável para lançamento:
1. Jest unit tests para lógica core (CRUD de tarefas, filtros, ordenação)
2. RNTL component tests para ecrãs chave (lista de tarefas, detalhe, settings)
3. 3-5 Maestro E2E flows para caminhos críticos (criar tarefa, completar, subscrição)

---

## 5. CUSTOS ESTIMADOS (ANO 1)

### Mínimo para Lançar

| Item                     | Custo          |
|--------------------------|----------------|
| Apple Developer Account  | $99/ano        |
| Google Play Console      | $25 (único)    |
| EAS Build (Free tier)    | $0             |
| Firebase (Free tier)     | $0             |
| RevenueCat (Free tier)   | $0             |
| Sentry (Free tier)       | $0             |
| PostHog (Free tier)      | $0             |
| **TOTAL MÍNIMO**         | **~$124**      |

### Com upgrades (quando necessário)

| Item                     | Custo/mês      |
|--------------------------|----------------|
| EAS Production           | $99/mês        |
| Sentry Team              | $26/mês        |
| Domínio + branding       | ~$15/ano       |

**Nota:** Para uma app de 2 utilizadores (casal), os free tiers de todos os serviços são mais que suficientes. Só precisas de upgrade quando tiveres muitos utilizadores.
