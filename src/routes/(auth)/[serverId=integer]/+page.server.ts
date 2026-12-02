import { getGuildChannel } from '#lib/server/repository.ts';
import type { PageServerLoad } from './$types';
import { correlateLists } from '#lib/server/messages.ts';

export const load: PageServerLoad = async ({ params: { serverId } }) => {
	const guildChannel = await getGuildChannel(serverId);
	return {
		messages: correlateLists(guildChannel)
	};
};
