<script lang="ts">
    import Instagram from "./icons/Instagram.svelte";
    import Email from "./icons/Email.svelte";
    import Github from "./icons/Github.svelte";
    import Twitter from "./icons/Twitter.svelte";
    import LinkedIn from "./icons/LinkedIn.svelte";

    const icons = [
        { icon: Email, href: "mailto:maxwell.d.jiang@gmail.com" },
        { icon: Github, href: "https://github.com/happymeex" },
        { icon: Instagram, href: "https://www.instagram.com/happy_meex/" },
        { icon: Twitter, href: "https://twitter.com/EC_Matrix" },
        {
            icon: LinkedIn,
            href: "https://www.linkedin.com/in/maxwell-jiang-3964531b9/",
        },
    ];
</script>

<aside>
    {#each icons as { icon: Icon, href }}
        <a {href} target="_blank"><Icon /></a>
    {/each}
</aside>

<style>
    aside {
        display: flex;
        gap: var(--xs);
    }
</style>
