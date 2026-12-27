<script lang="ts">
    import Seo from "$lib/Seo.svelte";
</script>

<Seo title="Maxwell Jiang" />
<section>
    <div id="text-wrapper">
        <p class="headline">Hi, I'm Maxwell! I make software and art.</p>
        <p class="headline">
            Currently, I'm at Google DeepMind working on <a
                class="text-link"
                href="https://antigravity.google"
                target="_blank">Antigravity</a
            >. Before that, I worked at Windsurf, where I helped kickstart the
            wave of agentic coding products. Earlier on, I studied math and
            computer science at MIT, did math research, and painted.
        </p>
        <p class="headline">
            Feel free to <a
                class="text-link"
                href="mailto:maxwell.d.jiang@gmail.com"
                target="_blank">reach out</a
            > if anything here catches your eye.
        </p>
    </div>
    <div id="headshot-container">
        <img src="/headshot.jpg" alt="Headshot of Maxwell" />
    </div>
</section>

<style>
    section {
        margin-top: var(--l);
        width: 100%;
        display: grid;
        grid-template: "text-wrapper headshot";
    }
    p {
        margin: 0;
    }
    #text-wrapper {
        grid-area: text-wrapper;
    }
    #text-wrapper p:not(:first-of-type) {
        margin-top: var(--xl);
    }
    .headline {
        font-size: 20px;
    }
    #headshot-container {
        grid-area: headshot;
        margin-left: var(--xl);
        display: flex;
        justify-content: center;
    }
    #headshot-container img {
        width: 16em;
        border-radius: 50%;
    }
    @media (max-width: 768px) {
        section {
            grid-template: "headshot" "text-wrapper";
        }
        #headshot-container {
            margin-left: 0;
            margin-bottom: var(--xl);
        }
    }
</style>
