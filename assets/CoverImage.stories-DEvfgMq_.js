import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{Bt as t,Jt as n,Mt as r,Ot as i,Yt as a,_t as o,an as s,at as c,kt as l,nn as u,o as d,rt as f,s as p,t as m}from"./client-BMbv_IkY.js";import{a as h,n as g}from"./env-ByhprVe-.js";import{Q as _,_ as v,it as y,v as b}from"./iframe-CMZkaV_Q.js";import{i as x,n as S,r as C,t as w}from"./create-runtime-stories-Bij41CKu.js";import{n as T,t as E}from"./CoverImage-BAPS79ir.js";function D(e,i){a(i,!1),p();var s=I(),c=l(s);P(c,{name:`Cover`,get template(){return O},parameters:{docs:{description:{story:`The card, the hero and the thumb, left to right.`}},__svelteCsf:{rawCode:`<div style="display: flex; flex-wrap: wrap; gap: 16px; align-items: flex-end;">
  <div style="width: 160px;">
    <CoverImage {...args} size="card" />
  </div>
  <div style="width: 320px; height: 400px;">
    <CoverImage {...args} size="hero" />
  </div>
  <CoverImage {...args} size="thumb" />
</div>`}}});var u=r(c,2);{let e=t(()=>({src:M,fallback:!0}));P(u,{name:`IGDB fallback`,get args(){return o(e)},get template(){return O},parameters:{__svelteCsf:{rawCode:`<div style="display: flex; flex-wrap: wrap; gap: 16px; align-items: flex-end;">
  <div style="width: 160px;">
    <CoverImage {...args} size="card" />
  </div>
  <div style="width: 320px; height: 400px;">
    <CoverImage {...args} size="hero" />
  </div>
  <CoverImage {...args} size="thumb" />
</div>`}}})}var d=r(u,2);P(d,{name:`No cover`,args:{src:null},get template(){return O},parameters:{__svelteCsf:{rawCode:`<div style="display: flex; flex-wrap: wrap; gap: 16px; align-items: flex-end;">
  <div style="width: 160px;">
    <CoverImage {...args} size="card" />
  </div>
  <div style="width: 320px; height: 400px;">
    <CoverImage {...args} size="hero" />
  </div>
  <CoverImage {...args} size="thumb" />
</div>`}}}),f(e,s),n()}var O,k,A,j,M,N,P,F,I,L,R,z,B,V;function H(){return(H=e((()=>{y(),_(),x(),T(),h(),b(),m(),S(),O=(e,t=s)=>{var n=F(),a=i(n),o=i(a);E(o,d(t,{size:`card`})),u(a);var c=r(a,2),l=i(c);E(l,d(t,{size:`hero`})),u(c);var p=r(c,2);E(p,d(t,{size:`thumb`})),u(n),f(e,n)},k=v.find(e=>e.slug===`tidewater-run`),A=v.find(e=>e.slug===`moss-cartographer`),j=`${g}/${k.editions[0].coverImagePath}`,M=`${g}/${A.igdbCoverPath}`,N={title:`Composites/CoverImage`,component:E,tags:[`autodocs`],parameters:{docs:{description:{component:`The cover of one edition in one of three looks: the real cover, an IGDB fallback cover veiled under the diagonal stripe, or the plain stripe when there is no art. 'fallback' marks 'src' as an IGDB cover. A cover that fails to download falls back to the plain stripe.

'size' picks the card (a grid card), the hero (the game page) or the thumb (a table row). GameCard and RowLead draw it. The hero fills its parent, and a cover inside a button needs a wrapper with an explicit width. The stories show each look at each size.`}}},argTypes:{src:{control:`text`},fallback:{control:`boolean`},size:{control:`inline-radio`,options:[`card`,`hero`,`thumb`]},lazy:{control:`boolean`}},args:{src:j,fallback:!1,size:`card`,lazy:!1}},{Story:P}=C(N),F=c(`<div style="display: flex; flex-wrap: wrap; gap: 16px; align-items: flex-end;"><div style="width: 160px;"><!></div> <div style="width: 320px; height: 400px;"><!></div> <!></div>`),I=c(`<!> <!> <!>`,1),D.__docgen={data:[],name:`CoverImage.stories.svelte`},L=w(D,N),R=[`Cover`,`IGDBFallback`,`NoCover`],z={...L.Cover,tags:[`svelte-csf-v5`]},B={...L.IGDBFallback,tags:[`svelte-csf-v5`]},V={...L.NoCover,tags:[`svelte-csf-v5`]}})))()}H();export{z as Cover,B as IGDBFallback,V as NoCover,R as __namedExportsOrder,N as default};