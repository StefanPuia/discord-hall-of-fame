import { defineEnvVars } from '@sveltejs/kit/env';

export const variables = defineEnvVars({
	BLOB_STORAGE_ACCOUNT: { schema: (input) => input },
	BLOB_STORAGE_KEY: { schema: (input) => input },
	MONGODB_CONNECTION_STRING: { schema: (input) => input },
	MONGODB_DATABASE: { schema: (input) => input },
	DISCORD_BOT_TOKEN: { schema: (input) => input },
	DISCORD_BOT_ID: { schema: (input) => input },
	DISCORD_OWNERS: { schema: (input) => input },
	DISCORD_CLIENT_ID: { schema: (input) => input },
	DISCORD_CLIENT_SECRET: { schema: (input) => input },
	BASE_URL: { schema: (input) => input }
});
