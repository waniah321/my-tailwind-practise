/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}", // Adjust if your files are in a different folder
  ],
  theme: {
    extend: {
      colors:{
        'custom-primary': '#2E4057', 
        'custom-accent': '#F4A261',  
        'custom-card': '#F7E7CE',   
        'custom-secondary': '#84A9AC',
      }
    },
  },
  plugins: [],
}