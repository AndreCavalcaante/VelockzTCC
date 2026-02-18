# 🚛 Velockz - Sistema de Gestão de Frotas (SaaS)

![Next.js](https://img.shields.io/badge/Next.js-14-black) ![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue) ![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.0-38bdf8) ![Prisma](https://img.shields.io/badge/Prisma-ORM-teal) ![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16-336791)

> Um sistema moderno e eficiente para gestão de frotas veiculares, custos e manutenções.

## ✨ Funcionalidades

-   **📊 Dashboard Interativo**: Visualização em tempo real de custos, frota ativa e gráficos de despesas.
-   **🚗 Gestão de Veículos**: Cadastro completo de veículos, incluindo informações de locação e contratos.
-   **📱 Design Responsivo**: Interface adaptada para desktop e mobile, construída com **Shadcn/UI**.
-   **💰 Controle Financeiro**: Monitoramento de custos de locação, combustível e manutenção.
-   **🔒 Multi-tenant (Preparado)**: Arquitetura pronta para suportar múltiplas organizações.

## 🛠️ Tecnologias Utilizadas

-   **Frontend**: [Next.js 14](https://nextjs.org/) (App Router), [React](https://react.dev/), [Tailwind CSS](https://tailwindcss.com/)
-   **UI Components**: [Shadcn/UI](https://ui.shadcn.com/), [Lucide Icons](https://lucide.dev/), [Recharts](https://recharts.org/)
-   **Backend**: Server Actions (Next.js)
-   **Banco de Dados**: [PostgreSQL](https://www.postgresql.org/) com [Prisma ORM](https://www.prisma.io/)
-   **Validação**: [Zod](https://zod.dev/)

## 🚀 Começando

Siga estas instruções para rodar o projeto localmente.

### Pré-requisitos

-   Node.js 18+
-   PostgreSQL (Local ou Docker)

### Instalação

1.  **Clone o repositório:**
    ```bash
    git clone https://github.com/SEU_USUARIO/velockz.git
    cd velockz
    ```

2.  **Instale as dependências:**
    ```bash
    npm install
    ```

3.  **Configure o Banco de Dados:**
    Crie um arquivo `.env` na raiz do projeto e adicione suas credenciais:
    ```env
    DATABASE_URL="postgresql://user:password@localhost:5432/velockz?schema=public"
    DIRECT_URL="postgresql://user:password@localhost:5432/velockz?schema=public"
    ```

4.  **Execute as Migrations:**
    ```bash
    npx prisma db push
    ```

5.  **Inicie o Servidor:**
    ```bash
    npm run dev
    ```
    Acesse [http://localhost:3000](http://localhost:3000).

## 📂 Estrutura do Projeto

```
velockz/
├── src/
│   ├── app/              # Rotas e Páginas (App Router)
│   ├── components/       # Componentes React Reutilizáveis
│   ├── lib/              # Utilitários e Configurações (Prisma, Utils)
│   └── ...
├── prisma/               # Schema do Banco de Dados
├── public/               # Arquivos Estáticos
└── ...
```

## 🤝 Contribuição

Contribuições são bem-vindas! Sinta-se à vontade para abrir issues ou enviar pull requests.

## 📝 Licença

Este projeto está sob a licença [MIT](LICENSE).

---
Desenvolvido com ❤️ por [Seu Nome]
