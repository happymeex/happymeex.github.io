<script lang="ts">
    import type { Snippet } from "svelte";

    let {
        header,
        main,
        footer,
    }: {
        header?: Snippet;
        main?: Snippet;
        footer?: Snippet;
    } = $props();
</script>

<div
    style="min-height: 100vh; display: flex; justify-content: space-between; flex-direction: column"
>
    <div>
        {@render header?.()}
        {@render main?.()}
    </div>
    {@render footer?.()}
</div>
