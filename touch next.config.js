/** @type {import('next').NextConfig} */
const nextConfig = {
  devIndicators: {
    buildActivity: false,
  },
  // 다른 컴퓨터에서 접속 가능하게 설정
  serverRuntimeConfig: {},
  publicRuntimeConfig: {},
}

module.exports = nextConfig;
