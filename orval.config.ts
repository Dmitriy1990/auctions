import { defineConfig } from 'orval';

export default defineConfig({
  auctions: {
    input: './openapi.auctions.v0.json',
    output: {
      target: './src/shared/api/generated',
      schemas: './src/shared/api/model',
      client: 'react-query',
      mode: 'tags-split',
      mock: true,
      clean: true,
      prettier: true,
      override: {
        mutator: {
          path: './src/shared/api/http.ts',
          name: 'http',
        },
        query: {
          useQuery: true,
          useMutation: true,
          signal: true,
        },
      },
    },
  },
});
