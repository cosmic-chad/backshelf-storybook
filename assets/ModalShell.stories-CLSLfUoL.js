import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{Jt as t,Mt as n,Ot as r,Yt as i,an as a,at as o,kt as s,lt as c,nn as l,o as u,rt as d,s as f,t as p,tn as m}from"./client-BMbv_IkY.js";import{Q as h,it as g}from"./iframe-CMZkaV_Q.js";import{i as _,n as v,r as y,t as b}from"./create-runtime-stories-Bij41CKu.js";import{n as x,t as S}from"./Button-DFFFm0YG.js";import{n as C,t as w}from"./ModalShell-CZN2wexK.js";function T(e,r){i(r,!1),f();var a=P(),o=s(a);M(o,{name:`Default`,get template(){return A},parameters:{__svelteCsf:{rawCode:`<ModalShell {...args}>
  <div
    role="dialog"
    aria-modal="true"
    aria-label="Example"
    style="background: var(--panel); border: 1px solid var(--border); box-shadow: 0 20px 50px var(--shadow); padding: var(--space-lg); width: min(420px, 92vw);"
  >
    <h2 style="margin: 0 0 var(--space-md); font-size: var(--text-title); font-weight: var(--weight-title);">Example dialog</h2>
    <p style="margin: 0 0 var(--space-lg);">The dimmed layer behind this is a button. Click it, or press Escape in the real thing, to close.</p>
    <div style="display: flex; justify-content: flex-end; gap: var(--space-sm);">
      <Button variant="ghost" onclick={args.onClose}>Cancel</Button>
      <Button variant="primary">Save</Button>
    </div>
  </div>
</ModalShell>`}}});var c=n(o,2);M(c,{name:`Flush at phone width`,args:{flush:!0},get template(){return A},parameters:{__svelteCsf:{rawCode:`<ModalShell {...args}>
  <div
    role="dialog"
    aria-modal="true"
    aria-label="Example"
    style="background: var(--panel); border: 1px solid var(--border); box-shadow: 0 20px 50px var(--shadow); padding: var(--space-lg); width: min(420px, 92vw);"
  >
    <h2 style="margin: 0 0 var(--space-md); font-size: var(--text-title); font-weight: var(--weight-title);">Example dialog</h2>
    <p style="margin: 0 0 var(--space-lg);">The dimmed layer behind this is a button. Click it, or press Escape in the real thing, to close.</p>
    <div style="display: flex; justify-content: flex-end; gap: var(--space-sm);">
      <Button variant="ghost" onclick={args.onClose}>Cancel</Button>
      <Button variant="primary">Save</Button>
    </div>
  </div>
</ModalShell>`}}});var l=n(c,2);M(l,{name:`Backdrop click closes`,play:async({args:e,canvasElement:t})=>{let n=k(t);await O.click(n.getByRole(`button`,{name:`Close example`})),await E(e.onClose).toHaveBeenCalledTimes(1)},get template(){return A},parameters:{__svelteCsf:{rawCode:`<ModalShell {...args}>
  <div
    role="dialog"
    aria-modal="true"
    aria-label="Example"
    style="background: var(--panel); border: 1px solid var(--border); box-shadow: 0 20px 50px var(--shadow); padding: var(--space-lg); width: min(420px, 92vw);"
  >
    <h2 style="margin: 0 0 var(--space-md); font-size: var(--text-title); font-weight: var(--weight-title);">Example dialog</h2>
    <p style="margin: 0 0 var(--space-lg);">The dimmed layer behind this is a button. Click it, or press Escape in the real thing, to close.</p>
    <div style="display: flex; justify-content: flex-end; gap: var(--space-sm);">
      <Button variant="ghost" onclick={args.onClose}>Cancel</Button>
      <Button variant="primary">Save</Button>
    </div>
  </div>
</ModalShell>`}}});var u=n(l,2);M(u,{name:`Dialog click does not close`,play:async({args:e,canvasElement:t})=>{let n=k(t);await O.click(n.getByRole(`button`,{name:`Save`})),await E(e.onClose).not.toHaveBeenCalled()},get template(){return A},parameters:{__svelteCsf:{rawCode:`<ModalShell {...args}>
  <div
    role="dialog"
    aria-modal="true"
    aria-label="Example"
    style="background: var(--panel); border: 1px solid var(--border); box-shadow: 0 20px 50px var(--shadow); padding: var(--space-lg); width: min(420px, 92vw);"
  >
    <h2 style="margin: 0 0 var(--space-md); font-size: var(--text-title); font-weight: var(--weight-title);">Example dialog</h2>
    <p style="margin: 0 0 var(--space-lg);">The dimmed layer behind this is a button. Click it, or press Escape in the real thing, to close.</p>
    <div style="display: flex; justify-content: flex-end; gap: var(--space-sm);">
      <Button variant="ghost" onclick={args.onClose}>Cancel</Button>
      <Button variant="primary">Save</Button>
    </div>
  </div>
</ModalShell>`}}}),d(e,a),t()}var E,D,O,k,A,j,M,N,P,F,I,L,R,z,B;function V(){return(V=e((()=>{g(),h(),_(),C(),x(),p(),v(),{expect:E,fn:D,userEvent:O,within:k}=__STORYBOOK_MODULE_TEST__,A=(e,t=a)=>{w(e,u(t,{children:(e,i)=>{var a=N(),o=n(r(a),4),s=r(o);S(s,{variant:`ghost`,get onclick(){return t().onClose},children:(e,t)=>{m();var n=c(`Cancel`);d(e,n)},$$slots:{default:!0}});var u=n(s,2);S(u,{variant:`primary`,children:(e,t)=>{m();var n=c(`Save`);d(e,n)},$$slots:{default:!0}}),l(o),l(a),d(e,a)},$$slots:{default:!0}}))},j={title:`Composites/ModalShell`,component:w,tags:[`autodocs`],argTypes:{zIndex:{control:`number`},label:{control:`text`},flush:{control:`boolean`}},args:{zIndex:50,label:`Close example`,flush:!1,onClose:D()},parameters:{docs:{story:{inline:!1,height:`420px`},description:{component:`The overlay under every content modal: a dimmed backdrop that closes the dialog when clicked, and a stage that centres whatever the caller renders. TrailerModal sits on it.

'zIndex' is the dialog's rung on the stacking ladder. 'label' names the click-away for a screen reader. 'flush' drops the stage's padding at phone width for a dialog that wants the whole screen. The caller still owns the dialog element, with its role, label and focus trap, and everything inside it. These stories render a stand-in dialog. The real ones have stories of their own under Views.`}},layout:`fullscreen`}},{Story:M}=y(j),N=o(`<div role="dialog" aria-modal="true" aria-label="Example" style="background: var(--panel); border: 1px solid var(--border); box-shadow: 0 20px 50px var(--shadow); padding: var(--space-lg); width: min(420px, 92vw);"><h2 style="margin: 0 0 var(--space-md); font-size: var(--text-title); font-weight: var(--weight-title);">Example dialog</h2> <p style="margin: 0 0 var(--space-lg);">The dimmed layer behind this is a button. Click it, or press Escape in the real thing, to close.</p> <div style="display: flex; justify-content: flex-end; gap: var(--space-sm);"><!> <!></div></div>`),P=o(`<!> <!> <!> <!>`,1),T.__docgen={data:[],name:`ModalShell.stories.svelte`},F=b(T,j),I=[`Default`,`FlushAtPhoneWidth`,`BackdropClickCloses`,`DialogClickDoesNotClose`],L={...F.Default,tags:[`svelte-csf-v5`]},R={...F.FlushAtPhoneWidth,tags:[`svelte-csf-v5`]},z={...F.BackdropClickCloses,tags:[`svelte-csf-v5`]},B={...F.DialogClickDoesNotClose,tags:[`svelte-csf-v5`]}})))()}V();export{z as BackdropClickCloses,L as Default,B as DialogClickDoesNotClose,R as FlushAtPhoneWidth,I as __namedExportsOrder,j as default};