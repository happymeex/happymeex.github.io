<script lang="ts">
    import ContactBar from "./ContactBar.svelte";
</script>

<footer>
    <ContactBar />
    <p>&copy; 2026 Maxwell Jiang</p>
</footer>

<style>
    footer {
        width: 100%;
        max-width: var(--content-width);
        margin: 80px auto 0;
        box-sizing: border-box;
        padding: var(--xl) 0 40px;
        border-top: 1px solid var(--separator-color);
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: var(--s);
    }
    p {
        margin: 0;
        font-size: 14px;
        color: var(--gray);
    }
    @media (max-width: 768px) {
        footer {
            width: 90vw;
        }
    }
</style>
