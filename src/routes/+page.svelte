<script lang="ts">
	import { getRandomJam } from '$lib';
	import type { Jam } from '$lib/generator';

	let jam: Jam | null = $state(null);

	function generateJam() {
		jam = getRandomJam();
	}
</script>

<svelte:head>
	<title>{jam ? jam.theme + ' ~ ' : ''} JAM Maker Ultimate</title>
</svelte:head>

<button class="generate" onclick={generateJam}>New Theme</button>
<div class="jam">
	{#if jam}
		{#key jam}
			<h2>{jam.theme}</h2>
			<div class="cards">
				{#each jam.wildcards as wildcard, i (i)}
					<div class="card" style="--index: {i};">
						<h3>{wildcard.name}</h3>
						<p>{wildcard.description}</p>
					</div>
				{/each}
			</div>
		{/key}
	{/if}
</div>

<style>
	.cards {
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 16px;
	}

	.card {
		height: 500px;
		width: 300px;

		display: flex;
		flex-direction: column;
		justify-content: flex-end;

		padding: 2rem;
		border-radius: 1rem;

		background-color: rgba(255, 255, 255, 0.1);
		box-shadow: inset 0 0 0 3px white;

		animation: Reveal 1s cubic-bezier(0.02, 0.73, 0.43, 0.99) calc(var(--index) * 0.25s) 1 forwards;
		opacity: 0;

		cursor: default;
		transition: all 0.5s cubic-bezier(0.02, 0.73, 0.43, 0.99);
	}
	.card:hover {
		translate: 0 -25px;
		background-color: rgba(255, 255, 255, 0.25);
	}

	@keyframes Reveal {
		from {
			opacity: 0;
			transform: translateY(20px) rotate3d(0, 1, 0, 90deg);
		}
		to {
			opacity: 1;
			transform: translateY(0) rotate3d(0, 1, 0, 0deg);
		}
	}
	.jam {
		display: flex;
		flex-direction: column;
		justify-content: center;
		align-items: center;
		gap: 2rem;
		height: 100%;
	}
	h2 {
		width: 100%;
		text-align: center;
		font-size: 4rem;
		animation: Expand 1s cubic-bezier(0.02, 0.73, 0.43, 0.99);
		font-weight: 700;
	}
	@keyframes Expand {
		from {
			font-weight: 100;
			transform: scale(0.5);
		}
		to {
			font-weight: 700;
			transform: scale(1);
		}
	}

	.generate {
		padding: 1rem 2rem;
		border: none;
		border-radius: calc(infinity * 1rem);
		background-color: rgba(255, 255, 100, 0.25);
		color: rgba(255, 255, 100, 1);
		font-size: 1.5rem;
		cursor: pointer;

		position: fixed;
		bottom: 3rem;
		left: 50%;
		transform: translateX(-50%);
		font-weight: bold;
		font-family: 'Panchang', sans-serif;

		transition: all 0.5s cubic-bezier(0.02, 0.73, 0.43, 0.99);
	}
	.generate:hover {
		background-color: rgba(255, 255, 100, 0.3);
		transform: translateX(-50%) translateY(-5px) scale(1.1);
		box-shadow: 0 0 15px rgba(255, 255, 100, 0.3);
	}
	.generate:active {
		transform: translateX(-50%) translateY(-5px) scale(0.95);
		box-shadow: 0 0 0 rgba(255, 255, 100, 0.2);
	}
</style>
