<script lang="ts">
    import type { Snippet } from "svelte";
    import { fade } from "svelte/transition";

    let {
        ready = false,
        onOutroEnd,
        children,
    }: {
        ready?: boolean;
        onOutroEnd: () => void;
        children?: Snippet;
    } = $props();
    const ANIM_DURATION = 120;
</script>

{#if ready}
    <div onoutroend={onOutroEnd} transition:fade={{ duration: ANIM_DURATION }}>
        {@render children?.()}
    </div>
{/if}
