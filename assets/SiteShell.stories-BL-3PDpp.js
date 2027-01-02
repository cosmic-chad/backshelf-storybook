import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{Jt as t,Mt as n,Yt as r,an as i,at as a,kt as o,o as s,rt as c,s as l,t as u}from"./client-BMbv_IkY.js";import{Q as d,it as f}from"./iframe-CMZkaV_Q.js";import{i as p,n as m,r as h,t as g}from"./create-runtime-stories-Bij41CKu.js";import{n as _,t as v}from"./SiteShell-CiAFzsRy.js";function y(e,i){r(i,!1),l();var a=E(),s=o(a);w(s,{name:`Reading column`,get template(){return S},parameters:{__svelteCsf:{rawCode:`<SiteShell {...args}>
  <div style="padding: var(--space-2xl) 0; background: var(--panel-2); border: 1px dashed var(--border);">
    <p style="margin: 0 auto; max-width: 62ch; padding: 0 var(--space-lg);">
      The page renders here. The dashed box shows how wide the main column is.
    </p>
  </div>
</SiteShell>`}}});var u=n(s,2);w(u,{name:`Full bleed`,args:{bleed:!0},get template(){return S},parameters:{__svelteCsf:{rawCode:`<SiteShell {...args}>
  <div style="padding: var(--space-2xl) 0; background: var(--panel-2); border: 1px dashed var(--border);">
    <p style="margin: 0 auto; max-width: 62ch; padding: 0 var(--space-lg);">
      The page renders here. The dashed box shows how wide the main column is.
    </p>
  </div>
</SiteShell>`}}});var d=n(u,2);w(d,{name:`Custom CTA`,args:{ctaLabel:`Start your collection`,ctaHref:`/register`},play:async({canvasElement:e})=>{let t=x(e).getByRole(`link`,{name:`Start your collection`});await b(t).toHaveAttribute(`href`,`/register`)},get template(){return S},parameters:{__svelteCsf:{rawCode:`<SiteShell {...args}>
  <div style="padding: var(--space-2xl) 0; background: var(--panel-2); border: 1px dashed var(--border);">
    <p style="margin: 0 auto; max-width: 62ch; padding: 0 var(--space-lg);">
      The page renders here. The dashed box shows how wide the main column is.
    </p>
  </div>
</SiteShell>`}}}),c(e,a),t()}var b,x,S,C,w,T,E,D,O,k,A,j;function M(){return(M=e((()=>{f(),d(),p(),_(),u(),m(),{expect:b,within:x}=__STORYBOOK_MODULE_TEST__,S=(e,t=i)=>{v(e,s(t,{children:(e,t)=>{var n=T();c(e,n)},$$slots:{default:!0}}))},C={title:`Site/SiteShell`,component:v,tags:[`autodocs`],argTypes:{bleed:{control:`boolean`},ctaLabel:{control:`text`},ctaHref:{control:`text`}},args:{bleed:!1},parameters:{layout:`fullscreen`,docs:{description:{component:`The header and footer around every marketing page. The header holds the logo, a link to Pricing and one call-to-action link. The footer holds the logo, the legal links and the cookie settings.

Site wraps the marketing pages in it, and the public wishlist and collection pages use it with their own call to action. The bleed prop drops the reading column for pages with full-width art. The site never imports the store.`}}}},{Story:w}=h(C),T=a(`<div style="padding: var(--space-2xl) 0; background: var(--panel-2); border: 1px dashed var(--border);"><p style="margin: 0 auto; max-width: 62ch; padding: 0 var(--space-lg);">The page renders here. The dashed box shows how wide the main column is.</p></div>`),E=a(`<!> <!> <!>`,1),y.__docgen={data:[],name:`SiteShell.stories.svelte`},D=g(y,C),O=[`ReadingColumn`,`FullBleed`,`CustomCTA`],k={...D.ReadingColumn,tags:[`svelte-csf-v5`]},A={...D.FullBleed,tags:[`svelte-csf-v5`]},j={...D.CustomCTA,tags:[`svelte-csf-v5`]}})))()}M();export{j as CustomCTA,A as FullBleed,k as ReadingColumn,O as __namedExportsOrder,C as default};