import{a as Y}from"./chunk-SVQDWXJ3.js";import{e as X}from"./chunk-SGNEIQJH.js";import{J as U,L as J,N as h,O as K}from"./chunk-N4A75MK7.js";import{Fa as W,Ga as m,ba as x,g as P,j as R}from"./chunk-7PSUFRQL.js";import{$a as w,Cb as y,Dc as l,Eb as H,Ec as G,Ga as p,Hb as O,Ib as $,Jb as b,Kb as f,Q as C,R as T,Rb as q,S as _,Sb as g,U as M,W as u,Wa as B,Xa as V,Ya as E,_a as F,ab as I,cc as z,ec as Q,hb as s,ia as S,ib as N,jb as A,na as D,ob as c,pb as k,pc as j,qb as v,sa as r,tc as d,xb as L}from"./chunk-WVZEN7ZP.js";var Z=(()=>{class i extends Y{required=d(void 0,{transform:l});invalid=d(void 0,{transform:l});disabled=d(void 0,{transform:l});name=d();_disabled=D(!1);$disabled=j(()=>this.disabled()||this._disabled());onModelChange=()=>{};onModelTouched=()=>{};writeDisabledState(t){this._disabled.set(t)}writeControlValue(t,n){}writeValue(t){this.writeControlValue(t,this.writeModelValue.bind(this))}registerOnChange(t){this.onModelChange=t}registerOnTouched(t){this.onModelTouched=t}setDisabledState(t){this.writeDisabledState(t),this.cd.markForCheck()}static \u0275fac=(()=>{let t;return function(e){return(t||(t=r(i)))(e||i)}})();static \u0275dir=E({type:i,inputs:{required:[1,"required"],invalid:[1,"invalid"],disabled:[1,"disabled"],name:[1,"name"]},features:[w]})}return i})();var ee=`
    .p-toggleswitch {
        display: inline-block;
        width: dt('toggleswitch.width');
        height: dt('toggleswitch.height');
    }

    .p-toggleswitch-input {
        cursor: pointer;
        appearance: none;
        position: absolute;
        top: 0;
        inset-inline-start: 0;
        width: 100%;
        height: 100%;
        padding: 0;
        margin: 0;
        opacity: 0;
        z-index: 1;
        outline: 0 none;
        border-radius: dt('toggleswitch.border.radius');
    }

    .p-toggleswitch-slider {
        cursor: pointer;
        width: 100%;
        height: 100%;
        border-width: dt('toggleswitch.border.width');
        border-style: solid;
        border-color: dt('toggleswitch.border.color');
        background: dt('toggleswitch.background');
        transition:
            background dt('toggleswitch.transition.duration'),
            color dt('toggleswitch.transition.duration'),
            border-color dt('toggleswitch.transition.duration'),
            outline-color dt('toggleswitch.transition.duration'),
            box-shadow dt('toggleswitch.transition.duration');
        border-radius: dt('toggleswitch.border.radius');
        outline-color: transparent;
        box-shadow: dt('toggleswitch.shadow');
    }

    .p-toggleswitch-handle {
        position: absolute;
        top: 50%;
        display: flex;
        justify-content: center;
        align-items: center;
        background: dt('toggleswitch.handle.background');
        color: dt('toggleswitch.handle.color');
        width: dt('toggleswitch.handle.size');
        height: dt('toggleswitch.handle.size');
        inset-inline-start: dt('toggleswitch.gap');
        margin-block-start: calc(-1 * calc(dt('toggleswitch.handle.size') / 2));
        border-radius: dt('toggleswitch.handle.border.radius');
        transition:
            background dt('toggleswitch.transition.duration'),
            color dt('toggleswitch.transition.duration'),
            inset-inline-start dt('toggleswitch.slide.duration'),
            box-shadow dt('toggleswitch.slide.duration');
    }

    .p-toggleswitch.p-toggleswitch-checked .p-toggleswitch-slider {
        background: dt('toggleswitch.checked.background');
        border-color: dt('toggleswitch.checked.border.color');
    }

    .p-toggleswitch.p-toggleswitch-checked .p-toggleswitch-handle {
        background: dt('toggleswitch.handle.checked.background');
        color: dt('toggleswitch.handle.checked.color');
        inset-inline-start: calc(dt('toggleswitch.width') - calc(dt('toggleswitch.handle.size') + dt('toggleswitch.gap')));
    }

    .p-toggleswitch:not(.p-disabled):has(.p-toggleswitch-input:hover) .p-toggleswitch-slider {
        background: dt('toggleswitch.hover.background');
        border-color: dt('toggleswitch.hover.border.color');
    }

    .p-toggleswitch:not(.p-disabled):has(.p-toggleswitch-input:hover) .p-toggleswitch-handle {
        background: dt('toggleswitch.handle.hover.background');
        color: dt('toggleswitch.handle.hover.color');
    }

    .p-toggleswitch:not(.p-disabled):has(.p-toggleswitch-input:hover).p-toggleswitch-checked .p-toggleswitch-slider {
        background: dt('toggleswitch.checked.hover.background');
        border-color: dt('toggleswitch.checked.hover.border.color');
    }

    .p-toggleswitch:not(.p-disabled):has(.p-toggleswitch-input:hover).p-toggleswitch-checked .p-toggleswitch-handle {
        background: dt('toggleswitch.handle.checked.hover.background');
        color: dt('toggleswitch.handle.checked.hover.color');
    }

    .p-toggleswitch:not(.p-disabled):has(.p-toggleswitch-input:focus-visible) .p-toggleswitch-slider {
        box-shadow: dt('toggleswitch.focus.ring.shadow');
        outline: dt('toggleswitch.focus.ring.width') dt('toggleswitch.focus.ring.style') dt('toggleswitch.focus.ring.color');
        outline-offset: dt('toggleswitch.focus.ring.offset');
    }

    .p-toggleswitch.p-invalid > .p-toggleswitch-slider {
        border-color: dt('toggleswitch.invalid.border.color');
    }

    .p-toggleswitch.p-disabled {
        opacity: 1;
    }

    .p-toggleswitch.p-disabled .p-toggleswitch-slider {
        background: dt('toggleswitch.disabled.background');
    }

    .p-toggleswitch.p-disabled .p-toggleswitch-handle {
        background: dt('toggleswitch.handle.disabled.background');
    }
`;var le=["handle"],ae=["input"],re=i=>({checked:i});function se(i,oe){i&1&&L(0)}function ce(i,oe){if(i&1&&I(0,se,1,0,"ng-container",3),i&2){let t=H();c("ngTemplateOutlet",t.handleTemplate||t._handleTemplate)("ngTemplateOutletContext",Q(2,re,t.checked()))}}var ge=`
    ${ee}

    p-toggleswitch.ng-invalid.ng-dirty > .p-toggleswitch-slider {
        border-color: dt('toggleswitch.invalid.border.color');
    }
`,he={root:{position:"relative"}},ue={root:({instance:i})=>["p-toggleswitch p-component",{"p-toggleswitch p-component":!0,"p-toggleswitch-checked":i.checked(),"p-disabled":i.$disabled(),"p-invalid":i.invalid()}],input:"p-toggleswitch-input",slider:"p-toggleswitch-slider",handle:"p-toggleswitch-handle"},te=(()=>{class i extends U{name="toggleswitch";style=ge;classes=ue;inlineStyles=he;static \u0275fac=(()=>{let t;return function(e){return(t||(t=r(i)))(e||i)}})();static \u0275prov=T({token:i,factory:i.\u0275fac})}return i})();var ie=new M("TOGGLESWITCH_INSTANCE"),pe={provide:x,useExisting:C(()=>ne),multi:!0},ne=(()=>{class i extends Z{componentName="ToggleSwitch";$pcToggleSwitch=u(ie,{optional:!0,skipSelf:!0})??void 0;bindDirectiveInstance=u(h,{self:!0});onAfterViewChecked(){this.bindDirectiveInstance.setAttrs(this.ptms(["host","root"]))}styleClass;tabindex;inputId;readonly;trueValue=!0;falseValue=!1;ariaLabel;size=d();ariaLabelledBy;autofocus;onChange=new S;input;handleTemplate;_handleTemplate;focused=!1;_componentStyle=u(te);templates;onHostClick(t){this.onClick(t)}onAfterContentInit(){this.templates.forEach(t=>{t.getType()==="handle"?this._handleTemplate=t.template:this._handleTemplate=t.template})}onClick(t){!this.$disabled()&&!this.readonly&&(this.writeModelValue(this.checked()?this.falseValue:this.trueValue),this.onModelChange(this.modelValue()),this.onChange.emit({originalEvent:t,checked:this.modelValue()}),this.input.nativeElement.focus())}onFocus(){this.focused=!0}onBlur(){this.focused=!1,this.onModelTouched()}checked(){return this.modelValue()===this.trueValue}writeControlValue(t,n){n(t),this.cd.markForCheck()}get dataP(){return this.cn({checked:this.checked(),disabled:this.$disabled(),invalid:this.invalid()})}static \u0275fac=(()=>{let t;return function(e){return(t||(t=r(i)))(e||i)}})();static \u0275cmp=B({type:i,selectors:[["p-toggleswitch"],["p-toggleSwitch"],["p-toggle-switch"]],contentQueries:function(n,e,o){if(n&1&&O(o,le,4)(o,W,4),n&2){let a;b(a=f())&&(e.handleTemplate=a.first),b(a=f())&&(e.templates=a)}},viewQuery:function(n,e){if(n&1&&$(ae,5),n&2){let o;b(o=f())&&(e.input=o.first)}},hostVars:7,hostBindings:function(n,e){n&1&&y("click",function(a){return e.onHostClick(a)}),n&2&&(s("data-p-checked",e.checked())("data-p-disabled",e.$disabled())("data-p",e.dataP),q(e.sx("root")),g(e.cn(e.cx("root"),e.styleClass)))},inputs:{styleClass:"styleClass",tabindex:[2,"tabindex","tabindex",G],inputId:"inputId",readonly:[2,"readonly","readonly",l],trueValue:"trueValue",falseValue:"falseValue",ariaLabel:"ariaLabel",size:[1,"size"],ariaLabelledBy:"ariaLabelledBy",autofocus:[2,"autofocus","autofocus",l]},outputs:{onChange:"onChange"},features:[z([pe,te,{provide:ie,useExisting:i},{provide:J,useExisting:i}]),F([h]),w],decls:5,vars:22,consts:[["input",""],["type","checkbox","role","switch",3,"focus","blur","checked","pAutoFocus","pBind"],[3,"pBind"],[4,"ngTemplateOutlet","ngTemplateOutletContext"]],template:function(n,e){n&1&&(k(0,"input",1,0),y("focus",function(){return e.onFocus()})("blur",function(){return e.onBlur()}),v(),k(2,"div",2)(3,"div",2),N(4,ce,1,4,"ng-container"),v()()),n&2&&(g(e.cx("input")),c("checked",e.checked())("pAutoFocus",e.autofocus)("pBind",e.ptm("input")),s("id",e.inputId)("required",e.required()?"":void 0)("disabled",e.$disabled()?"":void 0)("aria-checked",e.checked())("aria-labelledby",e.ariaLabelledBy)("aria-label",e.ariaLabel)("name",e.name())("tabindex",e.tabindex),p(2),g(e.cx("slider")),c("pBind",e.ptm("slider")),s("data-p",e.dataP),p(),g(e.cx("handle")),c("pBind",e.ptm("handle")),s("data-p",e.dataP),p(),A(e.handleTemplate||e._handleTemplate?4:-1))},dependencies:[R,P,X,m,K,h],encapsulation:2,changeDetection:0})}return i})(),Ge=(()=>{class i{static \u0275fac=function(n){return new(n||i)};static \u0275mod=V({type:i});static \u0275inj=_({imports:[ne,m,m]})}return i})();export{Z as a,ne as b,Ge as c};
