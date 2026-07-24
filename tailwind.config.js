/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './pages/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        'action-blue': '#0066cc',
        'action-blue-focus': '#0071e3',
        'success-green': '#34c759',
        'alert-red': '#ff3b30',
        'canvas': '#ffffff',
        'canvas-parchment': '#f5f5f7',
        'background-beige': '#f9f6f2',
        'text-primary': '#1d1d1d',
        'text-secondary': '#666666',
        'border-subtle': '#e5e5e5',
        'surface-tile-1': '#272729',
        'surface-tile-2': '#2a2a2c',
        'surface-tile-3': '#252527'
      },
      spacing: {
        'xxs': '4px',
        'xs': '8px',
        'sm': '12px',
        'md': '17px',
        'lg': '24px',
        'xl': '32px',
        '2xl': '48px',
        'section': '80px'
      },
      borderRadius: {
        none: '0px',
        xs: '5px',
        sm: '8px',
        md: '11px',
        lg: '18px',
        pill: '9999px',
        full: '9999px'
      },
      boxShadow: {
        'product': '3px 5px 30px rgba(0,0,0,0.22)',
        'hover': '0 1px 3px rgba(0,0,0,0.1)'
      },
      fontSize: {
        'hero-display': ['56px', { lineHeight: '1.07' }],
        'display-lg': ['40px', { lineHeight: '1.1' }],
        'display-md': ['34px', { lineHeight: '1.47' }],
        'lead': ['28px', { lineHeight: '1.14' }],
        'body': ['17px', { lineHeight: '1.47' }]
      }
    }
  },
  plugins: []
};
