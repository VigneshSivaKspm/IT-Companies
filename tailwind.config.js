/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        midnight: '#080D1C',
        navy: '#10182B',
        slateSurface: '#19243B',
        indigoElectric: '#6366F1',
        indigoAccessible: '#4338CA',
        violetQuantum: '#A78BFA',
        cyanSignal: '#22D3EE',
        digitalWhite: '#F7F8FC',
        lavenderSoft: '#EEF0FF',
        interfaceBorder: '#DCE2EF',
        graphite: '#111827',
        mutedSlate: '#526079',
        silverBlue: '#B7C3D9',
        successGreen: '#34D399',
        deepBlack: '#050812',
      },
      fontFamily: {
        display: ['"Sora"', 'system-ui', 'sans-serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      maxWidth: {
        site: '1536px',
        content: '1344px',
      },
      borderRadius: {
        btn: '10px',
        surface: '18px',
        mockup: '20px',
        feature: '24px',
      },
    },
  },
  plugins: [],
};
