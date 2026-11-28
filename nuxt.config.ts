// https://nuxt.com/docs/api/configuration/nuxt-config
const workerName = process.env.CLOUDFLARE_WORKER_NAME || 'libroo-website'
const deployEnv = process.env.CF_DEPLOY_ENV || 'local'
const siteUrl = process.env.NUXT_SITE_URL || 'https://libroo.app'
const legalRuntimeVars = {
  NUXT_LEGAL_IMPRINT_REDIRECT_URL: process.env.NUXT_LEGAL_IMPRINT_REDIRECT_URL || '',
  NUXT_LEGAL_IMPRINT_MARKDOWN_URL: process.env.NUXT_LEGAL_IMPRINT_MARKDOWN_URL || '',
  NUXT_LEGAL_PRIVACY_REDIRECT_URL: process.env.NUXT_LEGAL_PRIVACY_REDIRECT_URL || '',
  NUXT_LEGAL_PRIVACY_MARKDOWN_URL: process.env.NUXT_LEGAL_PRIVACY_MARKDOWN_URL || '',
  NUXT_LEGAL_TERMS_REDIRECT_URL: process.env.NUXT_LEGAL_TERMS_REDIRECT_URL || '',
  NUXT_LEGAL_TERMS_MARKDOWN_URL: process.env.NUXT_LEGAL_TERMS_MARKDOWN_URL || '',
  NUXT_LEGAL_CLIENT_PLACEHOLDERS_URL: process.env.NUXT_LEGAL_CLIENT_PLACEHOLDERS_URL || ''
}

export default defineNuxtConfig({

  modules: ['@nuxt/eslint', '@nuxtjs/seo', '@nuxt/image', '@nuxt/ui', '@nuxtjs/mdc', '@nuxt/scripts', '@nuxt/fonts'],

  devtools: {
    enabled: true
  },

  css: ['~/assets/css/main.css'],

  site: {
    url: siteUrl,
    name: 'Libroo',
    description: 'Libroo is a private, open source library manager for home collections and small libraries.',
    logo: '/favicon-96x96.png'
  },

  mdc: {
    headings: {
      anchorLinks: false
    },
    highlight: false
  },

  runtimeConfig: {
    legal: {
      clientPlaceholdersUrl: legalRuntimeVars.NUXT_LEGAL_CLIENT_PLACEHOLDERS_URL,
      imprint: {
        redirectUrl: legalRuntimeVars.NUXT_LEGAL_IMPRINT_REDIRECT_URL,
        markdownUrl: legalRuntimeVars.NUXT_LEGAL_IMPRINT_MARKDOWN_URL
      },
      privacy: {
        redirectUrl: legalRuntimeVars.NUXT_LEGAL_PRIVACY_REDIRECT_URL,
        markdownUrl: legalRuntimeVars.NUXT_LEGAL_PRIVACY_MARKDOWN_URL
      },
      terms: {
        redirectUrl: legalRuntimeVars.NUXT_LEGAL_TERMS_REDIRECT_URL,
        markdownUrl: legalRuntimeVars.NUXT_LEGAL_TERMS_MARKDOWN_URL
      }
    },
    public: {
      librooAppUrl: process.env.NUXT_PUBLIC_LIBROO_APP_URL || 'https://app.libroo.app',
      scripts: {
        umamiAnalytics: {
          scriptInput: {
            src: ''
          },
          websiteId: ''
        }
      }
    }
  },

  routeRules: {
    '/imprint': { prerender: false },
    '/privacy': { prerender: false },
    '/terms': { prerender: false },
    '/api/legal/**': { prerender: false }
  },

  compatibilityDate: '2026-08-17',

  nitro: {
    preset: 'cloudflare-module',
    cloudflare: {
      // Generate a deployable wrangler config in `.output/server/wrangler.json`.
      deployConfig: true,
      wrangler: {
        name: workerName,
        preview_urls: true,
        compatibility_flags: ['nodejs_compat'],
        workers_dev: deployEnv !== 'production',
        routes: deployEnv === 'production'
          ? [{ pattern: new URL(siteUrl).hostname, custom_domain: true }]
          : [],
        vars: {
          NUXT_PUBLIC_LIBROO_APP_URL: process.env.NUXT_PUBLIC_LIBROO_APP_URL || 'https://app.libroo.app',
          NUXT_SITE_URL: siteUrl,
          NUXT_PUBLIC_SCRIPTS_UMAMI_ANALYTICS_SCRIPT_INPUT_SRC: process.env.NUXT_PUBLIC_SCRIPTS_UMAMI_ANALYTICS_SCRIPT_INPUT_SRC,
          // Use an empty string for optional vars.
          NUXT_PUBLIC_SCRIPTS_UMAMI_ANALYTICS_WEBSITE_ID: process.env.NUXT_PUBLIC_SCRIPTS_UMAMI_ANALYTICS_WEBSITE_ID || '',
          ...legalRuntimeVars
        },
        observability: {
          logs: {
            enabled: true,
            invocation_logs: true
          }
        }
      }
    },
    prerender: {
      crawlLinks: true,
      routes: [
        '/'
      ]
    }
  },

  eslint: {
    config: {
      stylistic: {
        commaDangle: 'never',
        braceStyle: '1tbs'
      }
    }
  },

  ogImage: {
    zeroRuntime: true,
    compatibility: {
      runtime: { takumi: false }
    }
  },

  scripts: {
    registry: {
      umamiAnalytics: {
        websiteId: process.env.NUXT_PUBLIC_SCRIPTS_UMAMI_ANALYTICS_WEBSITE_ID || '',
        trigger: 'onNuxtReady',
        hostUrl: process.env.NUXT_PUBLIC_SCRIPTS_UMAMI_ANALYTICS_SCRIPT_INPUT_SRC || ''
      }
    }
  },

  seo: {
    meta: {
      themeColor: [
        { content: '#3f51b5', media: '(prefers-color-scheme: light)' },
        { content: '#536dfe', media: '(prefers-color-scheme: dark)' }
      ],
      twitterCreator: '@niklhut',
      author: 'Niklas Huthmann',
      colorScheme: 'dark light',
      applicationName: 'Libroo'
    }
  },

  sitemap: {
    exclude: ['/imprint', '/privacy', '/terms']
  }
})
