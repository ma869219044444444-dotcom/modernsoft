module.exports = {
  content: ['./index.html','./src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        brand: { DEFAULT: '#6c5ce7', 50:'#f3f0ff' },
        accent: '#00d4ff'
      },
      fontFamily: {
        display: ['Poppins','sans-serif'],
        body: ['Sora','sans-serif']
      },
      boxShadow: { 'soft-lg': '0 18px 50px rgba(13, 18, 39, 0.12)' }
    }
  },
  plugins: [],
}
