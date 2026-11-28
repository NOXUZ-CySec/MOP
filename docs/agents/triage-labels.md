# Labels de triagem

| Papel da skill | Label no GitHub | Quando usar |
| --- | --- | --- |
| `needs-triage` | `needs-triage` | Issue aguardando avaliação |
| `needs-info` | `needs-info` | Faltam informações para seguir |
| `ready-for-agent` | `ready-for-agent` | Escopo e critérios permitem execução por agente |
| `ready-for-human` | `ready-for-human` | Execução requer intervenção humana |
| `wontfix` | `wontfix` | Decisão registrada de encerrar sem execução |

Verifique as labels do repositório antes de aplicar a triagem. Com o GitHub CLI autenticado, `gh label list` mostra as labels existentes e `gh label create <label>` cria uma label ausente.
