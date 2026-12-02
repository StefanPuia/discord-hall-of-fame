import type { HofMessage } from '#lib/types.ts';
import { uploadHofImage } from '#lib/server/blob-service.ts';
import { createPost } from '#lib/server/database.ts';

export const backupMessage = async (
	channelId: string,
	message: HofMessage,
	imageBuffer: ArrayBufferLike
) => {
	const blobName = await uploadHofImage(channelId, message.discordId, imageBuffer);
	await createPost({
		discordId: message.discordId,
		title: message.title,
		date: message.date.toISOString(),
		channel: channelId,
		file: blobName
	});
};
