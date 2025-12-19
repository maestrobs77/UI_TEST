# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Next.js 16 application with shadcn/ui component library (Tailwind CSS v4).

## Build and Development Commands

```bash
npm run dev      # Start development server
npm run build    # Production build
npm run start    # Start production server
npm run lint     # Run ESLint
```

## Adding shadcn/ui Components

```bash
npx shadcn@latest add [component-name]
```

## Architecture

- `src/app/` - Next.js App Router pages and layouts
- `src/components/ui/` - shadcn/ui components (auto-generated, customizable)
- `src/lib/utils.ts` - Utility functions including `cn()` for className merging
- `src/app/globals.css` - Global styles and Tailwind CSS theme variables
