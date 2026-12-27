<script lang="ts">
    import DetailedView from "./DetailedView.svelte";
    import { screenMode } from "#lib/stores.ts";
    import Seo from "#lib/Seo.svelte";
    import type { PageData } from "./$types";

    let { data }: { data: PageData } = $props();
    let images = $derived(data.images);

    let isDesktop = $derived($screenMode === "desktop");

    const IG_URL = "https://instagram.com/happy_meex";
    let NUM_COLUMNS = $derived(isDesktop ? 2 : 1);
    let columns = $derived.by(() => {
        const indexed = images.map((img, idx) => ({ ...img, idx }));
        if (NUM_COLUMNS === 1) return [indexed];
        const splitAt = 3;
        return [indexed.slice(0, splitAt), indexed.slice(splitAt)];
    });

    let imageIndex = $state<number | null>(null);
</script>

<Seo title={"Maxwell Jiang \u2013 Art"} />
<section>
    <p>
        I am a digital artist interested in illustration and concept art, mainly
        the kind found in games and animation. In the past, I studied
        traditional oil painting and sketching.
    </p>
    <p>
        Some of my favorite work is below. You can also find me on <a
            class="text-link"
            href={IG_URL}
            target="_blank">Instagram</a
        >.
    </p>
</section>
<div id="image-container" style={`--num-columns: ${NUM_COLUMNS}`}>
    {#each columns as col}
        <div class="column">
            {#each col as { file, alt, width, height, idx }}
                <button
                    onclick={() => (imageIndex = idx)}
                    disabled={!isDesktop}
                >
                    <img src={`/art/${file}`} {alt} {width} {height} />
                </button>
            {/each}
        </div>
    {/each}
</div>
{#if isDesktop}
    <DetailedView {images} {imageIndex} onclose={() => (imageIndex = null)} />
{/if}

<style>
    button {
        padding: 0;
        margin: 0;
        border: none;
        background: none;
        width: 100%;
        display: block;
    }
    #image-container {
        --image-gap: var(--s);

        margin-top: var(--xl);
        display: flex;
        gap: var(--image-gap);
    }
    .column {
        display: flex;
        flex-direction: column;
        gap: var(--image-gap);
        width: calc(100% / var(--num-columns));
    }
    #image-container img {
        width: 100%;
        height: auto;
        display: block;
        background-color: #eeede6;
    }
    #image-container img:hover {
        cursor: pointer;
    }
</style>
