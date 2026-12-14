import { cloudflareTest } from '@cloudflare/vitest-plugin';
import { defineConfig } from 'vitest/config';

export default defineConfig({
	test: {
		pool: 'workers',
	},
	plugins: [cloudflareTest({ config: true })],
});
