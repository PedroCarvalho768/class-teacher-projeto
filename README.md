# Class Teacher

Class Teacher é um aplicativo SvelteKit focado em conectar professores substitutos verificados com instituições de ensino que precisam contratar rapidamente. A primeira versão inclui a landing page e o fluxo de cadastro para docentes.

## Estrutura do projeto

```
Class-Teacher
├── package.json
├── svelte.config.js
├── tsconfig.json
├── vite.config.ts
├── src
│   ├── app.d.ts
│   ├── app.html
│   ├── app.css
│   ├── lib
│   │   └── components
│   │       └── RegistrationForm.svelte
│   └── routes
│       ├── +layout.svelte
│       ├── +page.svelte
│       └── register
│           └── +page.svelte
└── static
    ├── favicon.svg
    └── robots.txt
```

## Como rodar localmente

```powershell
npm install
npm run dev -- --open
```

- `npm run build` gera a versão de produção em `.svelte-kit/output`.
- `npm run preview` sobe o bundle para inspeção local.

## Tela atual

- **Landing page** com hero, métricas e explicação dos 3 passos para cadastro.
- **Cadastro de professor** inclui CPF com validação oficial, upload obrigatório de currículo (PDF até 5 MB) e certificados adicionais, além de nome, e-mail, WhatsApp, área, experiência, disponibilidade, mini bio e termo de consentimento.
- UI responsiva com tipografia Inter, mensagens de erro claras e feedback de sucesso acessível.

## Próximos passos sugeridos

1. Conectar o formulário a uma API ou backend (Supabase, Firebase ou endpoint customizado).
2. Implementar autenticação/área da escola para visualizar perfis aprovados.
3. Adicionar testes end-to-end (Playwright) para o fluxo de cadastro.

## Licença

MIT