import{J as P,L,M as B,N as p}from"./chunk-N4A75MK7.js";import{a as g,b as N}from"./chunk-UVKVK6NR.js";import{Ga as d,j as T,k as c}from"./chunk-7PSUFRQL.js";import{$a as R,R as a,Rb as A,S as v,Sb as j,U as y,W as s,Wa as w,Xa as I,Ya as M,_a as D,cc as O,hb as E,qa as k,sa as u,tc as C,ua as S,ya as l}from"./chunk-WVZEN7ZP.js";import{a as h,b as f}from"./chunk-LSIHGRHO.js";var V="QR-Menu-images-v1",F="x-qr-stored-at",q=1440*60*1e3,m=class n{isBrowser=c(s(l));inflight=new Map;get supported(){return this.isBrowser&&typeof caches<"u"&&typeof fetch<"u"}get(e){if(!this.supported)return Promise.resolve({kind:"unavailable"});let t=this.inflight.get(e);if(t)return t;let i=this.load(e).finally(()=>this.inflight.delete(e));return this.inflight.set(e,i),i}async load(e){let t=null;try{t=await caches.open(V);let o=await t.match(e);if(o){let X=Number(o.headers.get(F)??0);if(Date.now()-X<q)return{kind:"blob",blob:await o.blob()};await t.delete(e)}}catch{t=null}let i;try{i=await fetch(e,{mode:"cors",credentials:"omit"})}catch{return{kind:"unavailable"}}if(i.status===404)return N(e),{kind:"missing"};if(!i.ok)return{kind:"unavailable"};let r=await i.blob();if(t)try{await t.put(e,new Response(r,{headers:{"content-type":r.type||"image/jpeg",[F]:String(Date.now())}}))}catch{}return{kind:"blob",blob:r}}static \u0275fac=function(t){return new(t||n)};static \u0275prov=a({token:n,factory:n.\u0275fac,providedIn:"root"})};var b="/images/product-placeholder.png",x="animate-pulse",K=1500,W="300px",_=class n{cachedSrc=C.required();img=s(S).nativeElement;store=s(m);isBrowser=c(s(l));observer=null;objectUrl=null;current=null;constructor(){k(()=>{let e=this.cachedSrc()??"";this.apply(e)})}ngOnDestroy(){this.observer?.disconnect(),this.releaseObjectUrl()}apply(e){if(this.observer?.disconnect(),this.observer=null,this.current=e,!!e){if(!this.isBrowser||!e.includes("/sysimages/")||g(e)){this.set(e&&!g(e)?e:b);return}if(typeof IntersectionObserver>"u"){this.resolve(e);return}this.observer=new IntersectionObserver(t=>{t.some(i=>i.isIntersecting)&&(this.observer?.disconnect(),this.observer=null,this.resolve(e))},{rootMargin:W}),this.observer.observe(this.img)}}async resolve(e){this.img.classList.add(x);try{let t=this.store.get(e),i=new Promise(o=>setTimeout(()=>o(null),K)),r=await Promise.race([t,i]);if(this.current!==e)return;if(r===null){this.set(b);let o=await t;if(this.current!==e)return;this.show(o);return}this.show(r)}finally{this.current===e&&this.img.classList.remove(x)}}show(e){let t=this.current??"";e.kind==="blob"?(this.releaseObjectUrl(),this.objectUrl=URL.createObjectURL(e.blob),this.set(this.objectUrl)):e.kind==="missing"?this.set(b):this.set(t)}set(e){this.img.getAttribute("src")!==e&&this.img.setAttribute("src",e)}releaseObjectUrl(){this.objectUrl&&(URL.revokeObjectURL(this.objectUrl),this.objectUrl=null)}static \u0275fac=function(t){return new(t||n)};static \u0275dir=M({type:n,selectors:[["img","cachedSrc",""]],inputs:{cachedSrc:[1,"cachedSrc"]}})};var z=`
    .p-skeleton {
        display: block;
        overflow: hidden;
        background: dt('skeleton.background');
        border-radius: dt('skeleton.border.radius');
    }

    .p-skeleton::after {
        content: '';
        animation: p-skeleton-animation 1.2s infinite;
        height: 100%;
        left: 0;
        position: absolute;
        right: 0;
        top: 0;
        transform: translateX(-100%);
        z-index: 1;
        background: linear-gradient(90deg, rgba(255, 255, 255, 0), dt('skeleton.animation.background'), rgba(255, 255, 255, 0));
    }

    [dir='rtl'] .p-skeleton::after {
        animation-name: p-skeleton-animation-rtl;
    }

    .p-skeleton-circle {
        border-radius: 50%;
    }

    .p-skeleton-animation-none::after {
        animation: none;
    }

    @keyframes p-skeleton-animation {
        from {
            transform: translateX(-100%);
        }
        to {
            transform: translateX(100%);
        }
    }

    @keyframes p-skeleton-animation-rtl {
        from {
            transform: translateX(100%);
        }
        to {
            transform: translateX(-100%);
        }
    }
`;var $={root:{position:"relative"}},Q={root:({instance:n})=>["p-skeleton p-component",{"p-skeleton-circle":n.shape==="circle","p-skeleton-animation-none":n.animation==="none"}]},G=(()=>{class n extends P{name="skeleton";style=z;classes=Q;inlineStyles=$;static \u0275fac=(()=>{let t;return function(r){return(t||(t=u(n)))(r||n)}})();static \u0275prov=a({token:n,factory:n.\u0275fac})}return n})();var H=new y("SKELETON_INSTANCE"),J=(()=>{class n extends B{componentName="Skeleton";$pcSkeleton=s(H,{optional:!0,skipSelf:!0})??void 0;bindDirectiveInstance=s(p,{self:!0});onAfterViewChecked(){this.bindDirectiveInstance.setAttrs(this.ptms(["host","root"]))}styleClass;shape="rectangle";animation="wave";borderRadius;size;width="100%";height="1rem";_componentStyle=s(G);get containerStyle(){let t=this._componentStyle?.inlineStyles.root,i;return this.$unstyled()||(this.size?i=f(h({},t),{width:this.size,height:this.size,borderRadius:this.borderRadius}):i=f(h({},t),{width:this.width,height:this.height,borderRadius:this.borderRadius})),i}get dataP(){return this.cn({[this.shape]:this.shape})}static \u0275fac=(()=>{let t;return function(r){return(t||(t=u(n)))(r||n)}})();static \u0275cmp=w({type:n,selectors:[["p-skeleton"]],hostVars:6,hostBindings:function(i,r){i&2&&(E("aria-hidden",!0)("data-p",r.dataP),A(r.containerStyle),j(r.cn(r.cx("root"),r.styleClass)))},inputs:{styleClass:"styleClass",shape:"shape",animation:"animation",borderRadius:"borderRadius",size:"size",width:"width",height:"height"},features:[O([G,{provide:H,useExisting:n},{provide:L,useExisting:n}]),D([p]),R],decls:0,vars:0,template:function(i,r){},dependencies:[T,d],encapsulation:2,changeDetection:0})}return n})(),De=(()=>{class n{static \u0275fac=function(i){return new(i||n)};static \u0275mod=I({type:n});static \u0275inj=v({imports:[J,d,d]})}return n})();export{_ as a,J as b,De as c};
