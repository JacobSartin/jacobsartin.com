import{_ as e,g as t,h as n,t as r,v as i}from"./index-CpN_WC_y.js";import{t as a}from"./ProjectTemplate-BhhR2m6z.js";var o=`<h2 id="how-this-page-gets-to-you">How this page gets to you</h2>
<p>I write the pages in React and TypeScript. TanStack Start renders each route to HTML during the build. You can read the page before JavaScript loads. After that, the router can start loading your next page as soon as you hover over a link or focus it with the keyboard.</p>
<h2 id="the-deployment-pipeline">The deployment pipeline</h2>
<ol>
<li><strong>Push</strong> I merge a change into <code>main</code>.</li>
<li><strong>Build</strong> GitHub Actions checks and prerenders the site.</li>
<li><strong>Publish</strong> A separate job writes the static files to the <code>site</code> branch.</li>
<li><strong>Serve</strong> My homelab picks up the new version.</li>
</ol>
<p>These steps in the <a href="https://github.com/JacobSartin/jacobsartin.com/blob/main/.github/workflows/deploy.yaml">deployment workflow</a> connect the running site to the code I pushed.</p>
<pre class="tm-code" data-lang="yaml"><code class="language-yaml">- <span class="th-token th-property">name</span>: <span class="th-token th-string">Check</span>
  <span class="th-token th-property">run</span>: <span class="th-token th-string">vp run check</span>

- <span class="th-token th-property">name</span>: <span class="th-token th-string">Build</span>
  <span class="th-token th-property">env</span>:
    <span class="th-token th-property">VITE_COMMIT_SHA</span>: \${{ github.sha }}
  <span class="th-token th-property">run</span>: <span class="th-token th-string">vp run build</span></code></pre>
<p>The build checks each rendered page for content, a unique title and sharing metadata. If a check fails, the previous version stays online.</p>
<p>The short build ID in the footer links to the source commit. A second workflow builds a <a href="https://jacobsartin.github.io/jacobsartin.com/">GitHub Pages mirror</a> with the same ID and a different base path.</p>
<h2 id="what-happens-to-an-open-tab">What happens to an open tab?</h2>
<p>Imagine opening the homepage, leaving the tab alone, and visiting Projects after I publish an update. The old tab may ask for a JavaScript file that the new build has replaced.</p>
<p>When that request fails, the page can reload to pick up the new files. A timestamp in session storage prevents repeated reloads within ten seconds. The page stays put when the browser is offline, when it can’t store the timestamp, or while the color picker is loading.</p>`;function s(){let s=n(1),c;return s[0]===Symbol.for(`react.memo_cache_sentinel`)?(c=i(a,{...r,sourceUrl:`https://github.com/JacobSartin/jacobsartin.com`,children:[e(`div`,{className:`site-writeup`,dangerouslySetInnerHTML:{__html:o}}),e(t,{className:`text-link`,to:`/projects/cluster`,children:`Explore the homelab →`})]}),s[0]=c):c=s[0],c}export{s as component};