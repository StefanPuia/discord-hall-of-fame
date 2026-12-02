import { defineParams } from '@sveltejs/kit/params';

const matchInteger = (param: string) => {
	return /^(\d+)|([0-9a-fA-F]{8}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{12})$/.test(
		param
	);
};

export const params = defineParams({
	integer: (param) => (matchInteger(param) ? param : undefined)
});
