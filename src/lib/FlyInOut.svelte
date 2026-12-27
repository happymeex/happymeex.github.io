<script lang="ts">
    import type { Snippet } from "svelte";
    import { fly } from "svelte/transition";

    let {
        ready = false,
        onOutroEnd,
        children,
    }: {
        ready?: boolean;
        onOutroEnd: () => void;
        children?: Snippet;
    } = $props();
    const ANIM_DURATION = 200;
</script>

{#if ready}
    <div
        onoutroend={onOutroEnd}
        in:fly={{ x: -50, duration: ANIM_DURATION }}
        out:fly={{ x: 50, duration: ANIM_DURATION }}
    >
        {@render children?.()}
    </div>
{/if}
