# GitHub Issues

Use as [issues de NOXUZ-CySec/MOP](https://github.com/NOXUZ-CySec/MOP/issues) para especificações, bugs e tarefas. Confirme o repositório de destino com `gh repo view --json nameWithOwner` antes da primeira escrita de uma sessão. Use o GitHub CLI autenticado ou o conector do GitHub.

**PRs as a request surface: no.**

- Leia issues com `gh issue view <número> --json number,title,body,labels,comments`. Filtre a fila por estado e pelas [labels de triagem](triage-labels.md).
- Publique especificações em issues e use `gh issue create --title <título> --body-file <arquivo>` com um arquivo temporário para preservar a formatação.
- Vincule tarefas à especificação por sub-issues e registre bloqueios com as dependências nativas do GitHub. Quando o recurso estiver indisponível, coloque `Part of #<número>` ou `Blocked by: #<número>` no início da issue, conforme o caso.
- Inclua critérios observáveis, comandos de validação e dados fictícios em exemplos ou evidências.
