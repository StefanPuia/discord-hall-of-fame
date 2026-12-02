import { Lucia } from 'lucia';
import { MongodbAdapter } from '@lucia-auth/adapter-mongodb';
import { Discord } from 'arctic';
import { DISCORD_CLIENT_ID, DISCORD_CLIENT_SECRET, BASE_URL } from '$app/env/private';
import { Session, User } from '#lib/server/database.ts';

const adapter = new MongodbAdapter(Session, User);

export const auth = new Lucia(adapter, {
	getUserAttributes: (data) => {
		return {
			discordId: data.discordId
		};
	},
	getSessionAttributes: (data) => {
		return {
			guilds: data.guilds
		};
	}
});

export const discordAuth = new Discord(
	DISCORD_CLIENT_ID!,
	DISCORD_CLIENT_SECRET!,
	`${BASE_URL}/login/discord/callback`
);
export const DISCORD_SCOPES = ['identify', 'guilds'];
