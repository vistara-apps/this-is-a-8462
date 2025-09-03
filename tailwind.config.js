/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(210, 50%, 98%)',
        accent: 'hsl(140, 75%, 40%)',
        primary: 'hsl(210, 95%, 45%)',
        surface: 'hsl(210, 30%, 95%)',
        destructive: 'hsl(0, 80%, 50%)',
        text: {
          primary: 'hsl(210, 20%, 20%)',
          secondary: 'hsl(210, 20%, 40%)',
        },
        dark: {
          bg: 'hsl(222, 84%, 5%)',
          surface: 'hsl(217, 32%, 8%)',
          accent: 'hsl(142, 76%, 36%)',
          primary: 'hsl(210, 95%, 55%)',
          text: {
            primary: 'hsl(210, 40%, 98%)',
            secondary: 'hsl(215, 20%, 65%)',
          }
        }
      },
      borderRadius: {
        'sm': '4px',
        'md': '8px',
        'lg': '12px',
        'xl': '16px',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '16px',
        'lg': '24px',
        'xl': '32px',
      },
      boxShadow: {
        'sm': '0 1px 2px 0 hsla(0,0%,0%,0.05)',
        'md': '0 4px 6px -1px hsla(0,0%,0%,0.1)',
        'lg': '0 10px 15px -3px hsla(0,0%,0%,0.1), 0 4px 6px -2px hsla(0,0%,0%,0.05)',
      }
    },
  },
  plugins: [],
}