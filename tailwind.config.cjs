module.exports = {
  content: [
    "./app/**/*.{ts,tsx,js,jsx}",
    "./components/**/*.{ts,tsx,js,jsx}"
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        obsidian: "#0B0B0F",
        neon: {
          cyan: "#00FFE0",
          gold: "#FFD166"
        }
      },
      backgroundImage: {
        'radial-spot': 'radial-gradient(ellipse at center, rgba(255,255,255,0.04), transparent 30%)'
      }
    }
  },
  plugins: []
};
