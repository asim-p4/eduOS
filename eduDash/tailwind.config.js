/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        app: "var(--bg-app)",
        card: "var(--bg-card)",
        brand: {
          DEFAULT: "var(--color-primary)",
          hover: "var(--color-primary-hover)",
          bg: "var(--color-primary-bg)",
          icon: "var(--color-primary-icon)",
        },
        content: {
          main: "var(--color-text-main)",
          body: "var(--color-text-body)",
          muted: "var(--color-text-muted)",
          subtle: "var(--color-text-subtle)",
          icon: "var(--color-icon-muted)",
        },
        divider: "var(--color-border-divider)",
        hoverbg: "var(--color-hover-bg)",
        promobg: "var(--promo-bg)",
        promoborder: "var(--promo-border)",
        noticebg: "var(--notice-banner-bg)",

        // KPI tokens
        kpi: {
          blue: "var(--kpi-blue)",
          "blue-bg": "var(--kpi-blue-bg)",
          green: "var(--kpi-green)",
          "green-bg": "var(--kpi-green-bg)",
          purple: "var(--kpi-purple)",
          "purple-bg": "var(--kpi-purple-bg)",
          amber: "var(--kpi-amber)",
          "amber-bg": "var(--kpi-amber-bg)",
        },

        // Status tokens
        status: {
          active: "var(--status-active)",
          "active-bg": "var(--status-active-bg)",
          inactive: "var(--status-inactive)",
          "inactive-bg": "var(--status-inactive-bg)",
        },

        // Badge tokens
        badge: {
          "system-text": "var(--badge-system-text)",
          "system-bg": "var(--badge-system-bg)",
          "custom-text": "var(--badge-custom-text)",
          "custom-bg": "var(--badge-custom-bg)",
        },

        // Locked action button
        btn: {
          locked: "var(--btn-locked-bg)",
          "locked-text": "var(--btn-locked-text)",
        },

        // Table
        table: {
          header: "var(--table-header-bg)",
          "header-text": "var(--table-header-text)",
          alt: "var(--table-row-alt)",
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
