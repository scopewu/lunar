import { defineConfig, triggers } from 'cf/config';
import * as entrypoint from './src/index.ts' with { type: 'cf-worker' };

export default defineConfig({
	worker: {
		name: 'lunar-calendar',
		compatibilityDate: '2026-02-10',
		compatibilityFlags: ['nodejs_compat'],
		entrypoint,
		observability: {
			enabled: true,
		},
		triggers: [
			triggers.fetch({
				pattern: 'lunar.tie.pub/*',
				zone: 'tie.pub',
			}),
		],
	},
});
