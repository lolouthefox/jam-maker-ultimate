import themes from './themes';
import type { Wildcard } from './wildcards';
import wildcards from './wildcards';

export interface Jam {
	theme: string;
	wildcards: Wildcard[];
}

export function getRandomWildcard(): Wildcard {
	const index = Math.floor(Math.random() * wildcards.length);
	return wildcards[index]!;
}

export function getRandomTheme(): string {
	const index = Math.floor(Math.random() * themes.length);
	return themes[index]!;
}

export function getRandomJam(): Jam {
	const theme = getRandomTheme();
	const wildcards = [getRandomWildcard(), getRandomWildcard(), getRandomWildcard()];
	return { theme, wildcards };
}
