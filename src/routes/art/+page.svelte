<script lang="ts">
    import DetailedView from "./DetailedView.svelte";
    import { screenMode } from "#lib/stores.ts";
    import Seo from "#lib/Seo.svelte";

    let isDesktop = $derived($screenMode === "desktop");

    const IG_URL = "https://instagram.com/happy_meex";
    const images = [
        { file: "helstri.png", alt: "Portrait of two figures in warm sunlight" },
        { file: "lalawag.png", alt: "Illustration of a blonde warrior with blades and crows" },
        { file: "horimiya.png", alt: "Man giving candy illustration" },
        { file: "blu.png", alt: "Forest ninja illustration" },
        { file: "siblings.jpg", alt: "Forest river illustration" },
        { file: "hobie.png", alt: "Hobie Brown fan art" },
        { file: "xiao.png", alt: "Asian village nighttime illustration" },
        { file: "yelan.png", alt: "Asian village daytime illustration" },
        { file: "homura.jpg", alt: "Homura fan art" },
    ];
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
            {#each col as { file, alt, idx }}
                <button
                    onclick={() => (imageIndex = idx)}
                    disabled={!isDesktop}
                >
                    <img src={`/art/${file}`} {alt} />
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
    }
    #image-container img:hover {
        cursor: pointer;
    }
</style>
