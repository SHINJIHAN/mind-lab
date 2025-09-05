module.exports = {
  content: [
    "./src/app/**/*.{js,jsx,ts,tsx,mdx}", // src/app 하위 모든 js, jsx, ts, tsx, mdx 파일 포함
  ],
  theme: {
    extend: {
      colors: {
        brown: {
          100: '#efebe9',
          200: '#d7ccc8',
          500: '#8d6e63',
          800: '#4e342e',
        },
      },
    },
  },
  plugins: [],
};
