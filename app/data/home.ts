export const home = {
  seo: {
    title: 'Libroo – Private Library Management for Real Bookshelves',
    description: 'Catalog books, map shelf locations, track reading progress, manage loans, and run your own private library with Libroo.'
  },
  title: 'Your physical library, [under control]{.text-primary}',
  description: 'Libroo is a private, open source library manager for home collections and small libraries. Catalog books, organize shelves, track loans, and keep each book easy to find.',
  hero: {
    badge: {
      label: 'Early release',
      icon: 'i-lucide-sparkles'
    },
    links: [
      {
        label: 'Log in',
        icon: 'i-lucide-log-in',
        trailing: true,
        variant: 'solid' as const,
        size: 'xl' as const,
        appPath: '/login',
        target: '_blank' as const
      },
      {
        label: 'Open app',
        icon: 'i-lucide-library',
        variant: 'subtle' as const,
        size: 'xl' as const,
        appPath: '/',
        target: '_blank' as const
      },
      {
        label: 'GitHub',
        icon: 'i-simple-icons-github',
        size: 'xl' as const,
        color: 'neutral' as const,
        variant: 'ghost' as const,
        to: 'https://github.com/niklhut/libroo',
        target: '_blank' as const
      }
    ]
  },
  section: {
    title: '[Built for shelves, rooms, boxes, and borrowers]{.text-primary}',
    description: 'Libroo models the way physical libraries actually work. Add books quickly, place them in real locations, record the details that matter, and see what is home, borrowed, or missing at a glance.',
    images: {
      mobile: '/images/bookshelves.svg',
      desktop: '/images/bookshelves.svg'
    },
    features: [
      {
        title: 'Fast cataloging',
        description: 'Look up books by ISBN, scan barcodes with your camera, paste bulk ISBN lists, import CSV files, or enter books manually when metadata is not available.',
        class: 'border-l border-primary pl-4'
      },
      {
        title: 'Physical locations',
        description: 'Create nested locations for rooms, shelves, boxes, or carts, then filter and sort your catalog by exactly where each book lives.',
        class: 'border-l border-default pt-4 pl-4'
      },
      {
        title: 'Private by design',
        description: 'Run Libroo as your own private instance, invite only the people who need access, and keep your library data under your control.',
        class: 'border-l border-default pt-4 pl-4'
      }
    ]
  },
  features: {
    title: 'Everything you need to [run a small library]{.text-primary}',
    description: 'Libroo is ready for everyday cataloging, lending, administration, and self-hosted operation.',
    features: [
      {
        title: 'ISBN lookup and scanning',
        description: 'Fetch book details from Open Library, scan barcodes from a phone or laptop camera, and review bulk scan results before adding them.',
        icon: 'i-lucide-scan-barcode'
      },
      {
        title: 'Rich book records',
        description: 'Store authors, cover images, tags, notes, ratings, reading status, reading progress, and custom location data for every title.',
        icon: 'i-lucide-book-open-check'
      },
      {
        title: 'Search and filters',
        description: 'Find books by title, author, tag, loan state, reading state, location, or location descendants, with useful sorting for real shelf work.',
        icon: 'i-lucide-list-filter'
      },
      {
        title: 'Loan tracking',
        description: 'Record books you loan out, mark returns, and share borrower invite links so people can see what has been lent to them.',
        icon: 'i-lucide-handshake'
      },
      {
        title: 'Import and export',
        description: 'Move library data in and out with CSV import and export workflows, useful for first setup, backups, and migrations.',
        icon: 'i-lucide-file-spreadsheet'
      },
      {
        title: 'Admin controls',
        description: 'Manage registration, invites, roles, bans, audit logs, email verification, password reset, and first-admin setup from the app.',
        icon: 'i-lucide-shield-check'
      },
      {
        title: 'Email workflows',
        description: 'Send invites, verification emails, password resets, and security notifications through SMTP or Plunk when your instance needs them.',
        icon: 'i-lucide-mail-check'
      },
      {
        title: 'Self-host or deploy',
        description: 'Run Libroo with Docker and SQLite-compatible storage, or deploy the hosted Cloudflare/NuxtHub profile with D1 and blob storage.',
        icon: 'i-lucide-server'
      },
      {
        title: 'Open source AGPL',
        description: 'Libroo is free software under the AGPL, built with Nuxt, Better Auth, Drizzle, Effect, and SQLite-compatible storage.',
        icon: 'i-simple-icons-github'
      }
    ]
  },
  cta: {
    title: 'Ready to open your library?',
    description: 'Sign in to the hosted app, or use the source code and deployment docs to run Libroo for your own collection.',
    note: 'Early release: usable today, with active work on smoother hosting, richer library workflows, and day-to-day polish.',
    links: [
      {
        label: 'Log in',
        appPath: '/login',
        target: '_blank' as const,
        icon: 'i-lucide-log-in',
        variant: 'solid' as const,
        size: 'xl' as const
      },
      {
        label: 'View source',
        to: 'https://github.com/niklhut/libroo',
        target: '_blank' as const,
        icon: 'i-simple-icons-github',
        color: 'neutral' as const,
        variant: 'subtle' as const,
        size: 'xl' as const
      }
    ]
  }
}
