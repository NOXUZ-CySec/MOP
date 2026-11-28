# MOP

## Agent skills

### Issue tracker

Use GitHub Issues. Consulte [docs/agents/issue-tracker.md](docs/agents/issue-tracker.md).

### Triage labels

Use o mapeamento em [docs/agents/triage-labels.md](docs/agents/triage-labels.md).

### Domain docs

Contexto único. Consulte [docs/agents/domain.md](docs/agents/domain.md).

### Fluxo de desenvolvimento

- Use `grill-with-docs` para esclarecer requisitos e regras de negócio. Use `to-spec` e `to-tickets` quando o trabalho exigir especificação e entregas incrementais.
- Use `diagnosing-bugs` para reproduzir regressões. Para mudanças de comportamento, use `tdd` com testes pelas interfaces existentes e faça `code-review` antes de entregar.
- Use `improve-codebase-architecture` para avaliar fronteiras entre módulos. Registre decisões relevantes no glossário ou em ADRs.

### MOP e validação

- Para alterações operacionais, revise o impacto no escopo por condomínio, na autoria auditável, no recebimento de turno e na fila offline do Supabase. Use dados fictícios e ambiente de homologação ao validar permissões e sincronização.
- Em `ui-next/`, reuse os componentes shadcn e confira contraste, estados de foco e navegação por teclado quando a interface mudar.
- Execute `npm test`. Para mudanças da interface, execute `npm run check:types` e `npm run build:ui` após instalar as dependências de `ui-next/`. Para alterações de empacotamento, gere a configuração com `npm run config:preview` e valide com `npm run check:release-config`.
- Parta da preview de homologação escolhida e registre a evidência de validação no PR. Submeta o instalador Windows à homologação quando a mudança afetar a versão distribuída. Publique após aprovação e verificações aplicáveis aprovadas.
