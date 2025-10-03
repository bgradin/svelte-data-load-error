This repository demonstrates an issue with slugs passed into Svelte data load functions. Even though Svelte will generate files like `/build/hi/brian-gradin/index.html` when you use <code>export const trailingSlash = 'always';</code>, if you reference them directly, Svelte will pass <code>undefined</code> as the slug to the data load function (in <code>src/routes/hi/[slug]/+page.ts</code>), so any code that relies on the slug will fail unless it specifically detects and mitigates this. If you reference the file <em>indirectly</em> (e.g. /hi/brian-gradin/), the slug is passed in as expected.

<div>
    <a href="/hi/brian-gradin/">Working link</a>
</div>
<div>
    <a id="broken">Broken link</a>
    <script>
        // Set link href via JS to prevent prerender crash
        document.getElementById("broken").href = "/hi/brian-gradin/index.html";
    </script>
</div>