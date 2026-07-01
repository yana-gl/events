import { defineConfig, passthroughImageService } from 'astro/config';

export default defineConfig({
  site: 'https://example.com',
  image: {
    service: passthroughImageService(),
  },
});
