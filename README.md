# Obvio

Obvio is a modern video idea management app built with **Next.js**,
**TypeScript**, **TailwindCSS**, and **Prisma**.\
It helps creators quickly capture, organize, and track video content
ideas with CRUD functionality. Future roadmap includes **AI
integration**.

------------------------------------------------------------------------

## 🚀 Features

-   Add, view, and delete video ideas
-   Track description, tags, and status of each idea
-   Minimal, modern UI with TailwindCSS
-   SQLite database with Prisma ORM
-   API routes using Next.js App Router

------------------------------------------------------------------------

## 📂 Tech Stack

-   [Next.js](https://nextjs.org/) (with App Router)
-   [TypeScript](https://www.typescriptlang.org/)
-   [Prisma](https://www.prisma.io/)
-   [SQLite](https://www.sqlite.org/)
-   [Tailwind CSS](https://tailwindcss.com/)

------------------------------------------------------------------------

## ⚙️ Installation

### 1. Clone the repo

``` bash
git clone https://github.com/codewithshashwat/obvio.git
cd obvio
```

### 2. Install dependencies

``` bash
pnpm install
```

### 3. Setup database

``` bash
npx prisma migrate dev --name init
```

### 4. Run the app

``` bash
pnpm dev
```

------------------------------------------------------------------------

## 📌 Project Structure

    app/
     ├── api/
     │    └── ideas/      → API routes (CRUD)
     ├── page.tsx         → Home page (Ideas list + Add Idea form)
     └── styles/
          └── globals.css
    prisma/
     └── schema.prisma     → Database schema

------------------------------------------------------------------------

## 🎯 Roadmap

-   [ ] Edit & Update idea functionality
-   [ ] AI suggestions for content ideas
-   [ ] Categories & Filters
-   [ ] Export ideas to Markdown / CSV
-   [ ] User authentication & multi-user support

------------------------------------------------------------------------

## 🖼️ Logo

![Obvio Logo](./logo.png)

------------------------------------------------------------------------

## 📜 License

MIT License
