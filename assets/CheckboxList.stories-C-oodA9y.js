import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{Jt as t,Mt as n,Ot as r,Yt as i,an as a,at as o,kt as s,nn as c,o as l,rt as u,s as d,t as f}from"./client-BMbv_IkY.js";import{T as p,i as m,r as h}from"./helpers-LMJOZnrp.js";import{a as g,c as _}from"./platforms-BYwMqWE-.js";import{Q as v,it as y}from"./iframe-CMZkaV_Q.js";import{i as b,n as x,r as ee,t as te}from"./create-runtime-stories-Bij41CKu.js";import{n as ne,t as re}from"./PlatformBadge-DuK3V9Jp.js";import{n as ie,t as S}from"./CheckboxList-b2igh7DY.js";import{n as C,t as w}from"./Bound-zMOaLTwd.js";function T(e,t){return e.includes(t)?e.filter(e=>e!==t):[...e,t]}function E(e,o){i(o,!1),d();var f=W(),p=s(f);M(p,{name:`Platform, with search`,template:(e,t=a)=>{var n=U(),i=r(n);w(i,{initial:[`super-nintendo-entertainment-system`,`nintendo-ds`],children:(e,n=a,r=a)=>{S(e,l(t,{get options(){return N},get selected(){return n()},get counts(){return P},searchPlaceholder:`Platform`,get optionLabel(){return _},showClear:!1,ariaLabel:`Platform`,onToggle:e=>{r()(T(n(),e)),t().onToggle(e)},option:(e,t=a)=>{re(e,{get platformId(){return t()}})},$$slots:{option:!0}}))},$$slots:{default:!0}}),c(n),u(e,n)},$$slots:{template:!0},parameters:{docs:{description:{story:`The rail's Platform list: search, the pill as each name, counts.`}},__svelteCsf:{rawCode:`<div style="width: 290px;">
  <Bound initial={['super-nintendo-entertainment-system', 'nintendo-ds']}>
    {#snippet children(selected, set)}
      <CheckboxList
        {...args}
        options={PLATFORMS}
        {selected}
        counts={PLATFORM_COUNTS}
        searchPlaceholder="Platform"
        optionLabel={platformShortName}
        showClear={false}
        ariaLabel="Platform"
        onToggle={(opt) => { set(toggled(selected, opt)); args.onToggle(opt); }}
      >
        {#snippet option(id)}<PlatformBadge platformId={id} />{/snippet}
      </CheckboxList>
    {/snippet}
  </Bound>
</div>`}}});var m=n(p,2);M(m,{name:`Region, with flags`,template:(e,t=a)=>{var n=U(),i=r(n);S(i,l(t,{get options(){return F},selected:[`US`],get counts(){return I},searchable:!1,showClear:!1,optionFlag:e=>e,ariaLabel:`Region`})),c(n),u(e,n)},$$slots:{template:!0},parameters:{__svelteCsf:{rawCode:`<div style="width: 290px;">
  <CheckboxList {...args} options={REGIONS} selected={['US']} counts={REGION_COUNTS} searchable={false} showClear={false} optionFlag={(r) => r} ariaLabel="Region" />
</div>`}}});var h=n(m,2);M(h,{name:`Genre`,template:(e,t=a)=>{var n=U(),i=r(n);S(i,l(t,{get options(){return L},selected:[],get counts(){return R},searchable:!1,maxHeight:`150px`,ariaLabel:`Genre`})),c(n),u(e,n)},$$slots:{template:!0},parameters:{__svelteCsf:{rawCode:`<div style="width: 290px;">
  <CheckboxList {...args} options={GENRES} selected={[]} counts={GENRE_COUNTS} searchable={false} maxHeight="150px" ariaLabel="Genre" />
</div>`}}});var g=n(h,2);M(g,{name:`Shelves, with dots`,template:(e,t=a)=>{var n=U(),i=r(n);S(i,l(t,{get options(){return z},selected:[`month-11`],get counts(){return H},searchable:!1,optionLabel:e=>B[e],optionDot:e=>V[e],ariaLabel:`Shelves`})),c(n),u(e,n)},$$slots:{template:!0},parameters:{docs:{description:{story:`The Wishlist rail's Shelves list, each with its shelf's dot.`}},__svelteCsf:{rawCode:`<div style="width: 290px;">
  <CheckboxList
    {...args}
    options={SHELVES}
    selected={['month-11']}
    counts={SHELF_COUNTS}
    searchable={false}
    optionLabel={(id) => SHELF_NAMES[id]}
    optionDot={(id) => SHELF_COLORS[id]}
    ariaLabel="Shelves"
  />
</div>`}}});var v=n(g,2);M(v,{name:`Keyboard`,play:async({args:e,canvasElement:t})=>{let n=A(t),r=n.getByRole(`textbox`,{name:`Search`});await k.click(r),await k.keyboard(`{ArrowDown}{ArrowDown}{Enter}`),await D(e.onToggle).toHaveBeenLastCalledWith(`Adventure`),await D(n.getByRole(`checkbox`,{name:/Adventure/})).toBeChecked(),await k.type(r,`rac`),await D(n.getAllByRole(`checkbox`).length).toBe(1)},template:(e,t=a)=>{var n=U(),i=r(n);w(i,{initial:[],children:(e,n=a,r=a)=>{S(e,l(t,{get options(){return L},get selected(){return n()},get counts(){return R},onToggle:e=>{r()(T(n(),e)),t().onToggle(e)},onClear:()=>r()([])}))},$$slots:{default:!0}}),c(n),u(e,n)},$$slots:{template:!0},parameters:{__svelteCsf:{rawCode:`<div style="width: 290px;">
  <Bound initial={[]}>
    {#snippet children(selected, set)}
      <CheckboxList
        {...args}
        options={GENRES}
        {selected}
        counts={GENRE_COUNTS}
        onToggle={(opt) => { set(toggled(selected, opt)); args.onToggle(opt); }}
        onClear={() => set([])}
      />
    {/snippet}
  </Bound>
</div>`}}});var y=n(v,2);M(y,{name:`Nothing matches`,template:(e,t=a)=>{var n=U(),i=r(n);S(i,l(t,{options:[],selected:[]})),c(n),u(e,n)},$$slots:{template:!0},parameters:{__svelteCsf:{rawCode:`<div style="width: 290px;">
  <CheckboxList {...args} options={[]} selected={[]} />
</div>`}}}),u(e,f),t()}var D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{y(),v(),b(),ie(),ne(),C(),g(),p(),f(),x(),{expect:D,fn:O,userEvent:k,within:A}=__STORYBOOK_MODULE_TEST__,j={title:`Primitives/CheckboxList`,component:S,tags:[`autodocs`],parameters:{docs:{description:{component:`Many-of-N as a list: 30px checkbox rows with the count at the right, an optional search field on top, and an optional mark beside each name. The rail stacks one per facet: Platform, Region, Genre and, on the Wishlist and the Collection, Shelves.

It behaves the way FilterChecklist does today. Chosen options float to the top with a rule under them. The arrow keys move a highlight wherever focus is in the list, and Enter toggles the highlighted option and stays put. Enter with nothing highlighted calls onEnterIdle. Clear appears once something is chosen.

Options are plain strings or ids. optionLabel names one, searchText adds text the search also matches (a platform's full name), optionDot gives a shelf's colour and optionFlag a region code. The option snippet draws anything else, such as a platform pill. The beforeOptions snippet sits between the search field and the options, for a control that narrows the list (the rail's family switch, which FilterRail's Platform family story shows), and keeps its own keys. The caller owns the selection.`}}},args:{onToggle:O(),onClear:O()}},{Story:M}=ee(j),N=[`super-nintendo-entertainment-system`,`nintendo-ds`,`nintendo-3ds`,`nintendo-64`,`game-boy-color`,`playstation`,`playstation-2`,`sega-mega-drive-genesis`,`sega-dreamcast`],P=new Map([[`super-nintendo-entertainment-system`,1702],[`nintendo-ds`,1183],[`nintendo-3ds`,1340],[`nintendo-64`,388],[`game-boy-color`,913],[`playstation`,2694],[`playstation-2`,3867],[`sega-mega-drive-genesis`,912],[`sega-dreamcast`,262]]),F=[`US`,`EU`,`JP`],I=new Map([[`US`,18340],[`EU`,11205],[`JP`,9870]]),L=[`Action`,`Adventure`,`Platformer`,`RPG`,`Racing`,`Shooter`,`Sports`],R=new Map([[`Action`,9120],[`Adventure`,4410],[`Platformer`,3890],[`RPG`,3122],[`Racing`,2210],[`Shooter`,2905],[`Sports`,3340]]),z=[`month-11`,`month-12`,`someday`,`month-10`,`month-8`],B={"month-11":`November`,"month-12":`December`,someday:`Someday`,"month-10":`October`,"month-8":`August`},V={"month-11":m[10].dot,"month-12":m[11].dot,someday:h[4].dot,"month-10":m[9].dot,"month-8":m[7].dot},H=new Map([[`month-11`,4],[`month-12`,4],[`someday`,141],[`month-10`,2],[`month-8`,3]]),U=o(`<div style="width: 290px;"><!></div>`),W=o(`<!> <!> <!> <!> <!> <!>`,1),E.__docgen={data:[],name:`CheckboxList.stories.svelte`},G=te(E,j),K=[`PlatformWithSearch`,`RegionWithFlags`,`Genre`,`ShelvesWithDots`,`Keyboard`,`NothingMatches`],q={...G.PlatformWithSearch,tags:[`svelte-csf-v5`]},J={...G.RegionWithFlags,tags:[`svelte-csf-v5`]},Y={...G.Genre,tags:[`svelte-csf-v5`]},X={...G.ShelvesWithDots,tags:[`svelte-csf-v5`]},Z={...G.Keyboard,tags:[`svelte-csf-v5`]},Q={...G.NothingMatches,tags:[`svelte-csf-v5`]}})))()}$();export{Y as Genre,Z as Keyboard,Q as NothingMatches,q as PlatformWithSearch,J as RegionWithFlags,X as ShelvesWithDots,K as __namedExportsOrder,j as default};