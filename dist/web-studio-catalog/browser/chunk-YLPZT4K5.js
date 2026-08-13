import{a as K,b as u,c as Q,d as X,e as Z,f as ee,g as te,h as ne,i as ie,j as ae,l as oe,m as re,n as le,o as se,p as pe}from"./chunk-M6MWEHL4.js";import"./chunk-XCJD3BVY.js";import"./chunk-YDWNUUHS.js";import"./chunk-2FKRRAFK.js";import{a as U}from"./chunk-LXG73QNK.js";import{a as de}from"./chunk-YNYCLGE5.js";import{Aa as j,B as v,C as s,D as c,Da as _,J as N,L as I,Ma as H,Mb as W,N as T,O as F,Ob as G,Pa as L,Q as d,S as R,T as g,Ta as q,Vb as Y,Wb as J,X as i,Y as n,Z as l,ba as A,da as h,ea as x,j as C,k as M,la as D,ma as r,n as S,o as w,p as O,q as E,s as k,sa as V,t as P,ta as B,ua as b,v as z,w as $}from"./chunk-3FJU7W4Q.js";var he=({dt:e})=>`
.p-textarea {
    font-family: inherit;
    font-feature-settings: inherit;
    font-size: 1rem;
    color: ${e("textarea.color")};
    background: ${e("textarea.background")};
    padding: ${e("textarea.padding.y")} ${e("textarea.padding.x")};
    border: 1px solid ${e("textarea.border.color")};
    transition: background ${e("textarea.transition.duration")}, color ${e("textarea.transition.duration")}, border-color ${e("textarea.transition.duration")}, outline-color ${e("textarea.transition.duration")}, box-shadow ${e("textarea.transition.duration")};
    appearance: none;
    border-radius: ${e("textarea.border.radius")};
    outline-color: transparent;
    box-shadow: ${e("textarea.shadow")};
}

.p-textarea.ng-invalid.ng-dirty {
    border-color: ${e("textarea.invalid.border.color")}
};

.p-textarea:enabled:hover {
    border-color: ${e("textarea.hover.border.color")};
}

.p-textarea:enabled:focus {
    border-color: ${e("textarea.focus.border.color")};
    box-shadow: ${e("textarea.focus.ring.shadow")};
    outline: ${e("textarea.focus.ring.width")} ${e("textarea.focus.ring.style")} ${e("textarea.focus.ring.color")};
    outline-offset: ${e("textarea.focus.ring.offset")};
}

.p-textarea.p-invalid {
    border-color: ${e("textarea.invalid.border.color")};
}

.p-textarea.p-variant-filled {
    background: ${e("textarea.filled.background")};
}

.p-textarea.p-variant-filled:enabled:focus {
    background: ${e("textarea.filled.focus.background")};
}

.p-textarea:disabled {
    opacity: 1;
    background: ${e("textarea.disabled.background")};
    color: ${e("textarea.disabled.color")};
}

.p-textarea::placeholder {
    color: ${e("textarea.placeholder.color")};
}

.p-textarea.ng-invalid.ng-dirty::placeholder {
    color: ${e("textarea.invalid.placeholder.color")};
}

.p-textarea-fluid {
    width: 100%;
}

.p-textarea-resizable {
    overflow: hidden;
    resize: none;
}

.p-textarea-sm {
    font-size: ${e("textarea.sm.font.size")};
    padding-block: ${e("textarea.sm.padding.y")};
    padding-inline: ${e("textarea.sm.padding.x")};
}

.p-textarea-lg {
    font-size: ${e("textarea.lg.font.size")};
    padding-block: ${e("textarea.lg.padding.y")};
    padding-inline: ${e("textarea.lg.padding.x")};
}
`,xe={root:({instance:e,props:p})=>["p-textarea p-component",{"p-filled":e.filled,"p-textarea-resizable ":p.autoResize,"p-invalid":p.invalid,"p-variant-filled":p.variant?p.variant==="filled":e.config.inputStyle==="filled"||e.config.inputVariant==="filled","p-textarea-fluid":p.fluid}]},ce=(()=>{class e extends W{name="textarea";theme=he;classes=xe;static \u0275fac=(()=>{let t;return function(o){return(t||(t=z(e)))(o||e)}})();static \u0275prov=C({token:e,factory:e.\u0275fac})}return e})();var me=(()=>{class e extends G{ngModel;control;autoResize;variant="outlined";fluid=!1;pSize;onResize=new $;filled;cachedScrollHeight;ngModelSubscription;ngControlSubscription;_componentStyle=S(ce);constructor(t,a){super(),this.ngModel=t,this.control=a}ngOnInit(){super.ngOnInit(),this.ngModel&&(this.ngModelSubscription=this.ngModel.valueChanges.subscribe(()=>{this.updateState()})),this.control&&(this.ngControlSubscription=this.control.valueChanges.subscribe(()=>{this.updateState()}))}get hasFluid(){let a=this.el.nativeElement.closest("p-fluid");return this.fluid||!!a}ngAfterViewInit(){super.ngAfterViewInit(),this.autoResize&&this.resize(),this.updateFilledState(),this.cd.detectChanges()}onInput(t){this.updateState()}updateFilledState(){this.filled=this.el.nativeElement.value&&this.el.nativeElement.value.length}resize(t){this.el.nativeElement.style.height="auto",this.el.nativeElement.style.height=this.el.nativeElement.scrollHeight+"px",parseFloat(this.el.nativeElement.style.height)>=parseFloat(this.el.nativeElement.style.maxHeight)?(this.el.nativeElement.style.overflowY="scroll",this.el.nativeElement.style.height=this.el.nativeElement.style.maxHeight):this.el.nativeElement.style.overflow="hidden",this.onResize.emit(t||{})}updateState(){this.updateFilledState(),this.autoResize&&this.resize()}ngOnDestroy(){this.ngModelSubscription&&this.ngModelSubscription.unsubscribe(),this.ngControlSubscription&&this.ngControlSubscription.unsubscribe(),super.ngOnDestroy()}static \u0275fac=function(a){return new(a||e)(c(ee,8),c(Q,8))};static \u0275dir=E({type:e,selectors:[["","pTextarea",""]],hostAttrs:[1,"p-textarea","p-component"],hostVars:16,hostBindings:function(a,o){a&1&&h("input",function(f){return o.onInput(f)}),a&2&&R("p-filled",o.filled)("p-textarea-resizable",o.autoResize)("p-variant-filled",o.variant==="filled"||o.config.inputStyle()==="filled"||o.config.inputVariant()==="filled")("p-textarea-fluid",o.hasFluid)("p-textarea-sm",o.pSize==="small")("p-inputfield-sm",o.pSize==="small")("p-textarea-lg",o.pSize==="large")("p-inputfield-lg",o.pSize==="large")},inputs:{autoResize:[2,"autoResize","autoResize",_],variant:"variant",fluid:[2,"fluid","fluid",_],pSize:"pSize"},outputs:{onResize:"onResize"},standalone:!0,features:[V([ce]),T,I]})}return e})(),ue=(()=>{class e{static \u0275fac=function(a){return new(a||e)};static \u0275mod=O({type:e});static \u0275inj=M({})}return e})();var y=()=>({width:"100%"});function ve(e,p){if(e&1){let t=A();i(0,"div",11)(1,"form",12),h("ngSubmit",function(){k(t);let o=x();return P(o.onSubmit())}),i(2,"div",13)(3,"label",14),r(4,"Full Name *"),n(),l(5,"input",15),n(),i(6,"div",13)(7,"label",16),r(8,"Email *"),n(),l(9,"input",17),n(),i(10,"div",13)(11,"label",18),r(12,"WhatsApp Number *"),n(),l(13,"input",19),n(),i(14,"div",13)(15,"label",20),r(16,"Business Name"),n(),l(17,"input",21),n(),i(18,"div",13)(19,"label",22),r(20,"Selected Template"),n(),l(21,"p-select",23),n(),i(22,"div",13)(23,"label",24),r(24,"Package"),n(),l(25,"p-select",25),n(),i(26,"div",26)(27,"label",27),r(28,"Message"),n(),l(29,"textarea",28),n(),i(30,"div",26),l(31,"p-button",29),n()(),i(32,"a",30),l(33,"i",10),r(34," Or chat with us directly on WhatsApp "),n()()}if(e&2){let t=x();s(),d("formGroup",t.form),s(20),g(b(10,y)),d("options",t.templateOptions),s(4),g(b(11,y)),d("options",t.packageOptions),s(6),g(b(12,y)),s(),d("href",t.whatsappLink,v)}}function _e(e,p){if(e&1&&(i(0,"div",31),l(1,"i",32),i(2,"h2"),r(3,"Thanks \u2014 we got your request!"),n(),i(4,"p"),r(5,"Our team will reach out within 24 hours to get your website started."),n(),i(6,"a",33),l(7,"i",10),r(8," Message us on WhatsApp now "),n()()),e&2){let t=x();s(6),d("href",t.whatsappLink,v)}}var Ye=(()=>{class e{fb;route;submitted=N(!1);templateOptions=[{label:"None / Not sure yet",value:""},...U.map(t=>({label:`${t.name} \u2014 ${t.tagline}`,value:t.name}))];packageOptions=[{label:"None / Not sure yet",value:""},...de.map(t=>({label:t.name,value:t.name}))];form;whatsappNumber="10000000000";constructor(t,a){this.fb=t,this.route=a,this.form=this.fb.group({name:["",u.required],email:["",[u.required,u.email]],whatsapp:["",u.required],businessName:[""],template:[""],package:[""],message:[""]}),this.route.queryParamMap.subscribe(o=>{let m=o.get("template"),f=o.get("package");m&&this.form.patchValue({template:m}),f&&this.form.patchValue({package:f})})}get whatsappLink(){let t=this.form.value,a=encodeURIComponent(`Hi! I'm interested in a website.
Template: ${t.template||"N/A"}
Package: ${t.package||"N/A"}
Name: ${t.name||""}`);return`https://wa.me/${this.whatsappNumber}?text=${a}`}onSubmit(){if(this.form.invalid){this.form.markAllAsTouched();return}console.log("Order request submitted:",this.form.value),this.submitted.set(!0)}static \u0275fac=function(a){return new(a||e)(c(ae),c(q))};static \u0275cmp=w({type:e,selectors:[["app-contact"]],standalone:!0,features:[B],decls:25,vars:2,consts:[["thankYou",""],[1,"contact-header"],[1,"container"],[1,"eyebrow"],[1,"section","contact"],[1,"container","contact__grid"],["class","contact__form-wrap",4,"ngIf","ngIfElse"],[1,"contact__side"],[1,"contact__info"],[1,"pi","pi-envelope"],[1,"pi","pi-whatsapp"],[1,"contact__form-wrap"],[1,"contact-form",3,"ngSubmit","formGroup"],[1,"field"],["for","name"],["id","name","type","text","pInputText","","formControlName","name","placeholder","Jane Doe"],["for","email"],["id","email","type","email","pInputText","","formControlName","email","placeholder","jane@business.com"],["for","whatsapp"],["id","whatsapp","type","text","pInputText","","formControlName","whatsapp","placeholder","+1 555 000 0000"],["for","businessName"],["id","businessName","type","text","pInputText","","formControlName","businessName","placeholder","Your Business Name"],["for","template"],["inputId","template","optionLabel","label","optionValue","value","formControlName","template","placeholder","Select a template",3,"options"],["for","package"],["inputId","package","optionLabel","label","optionValue","value","formControlName","package","placeholder","Select a package",3,"options"],[1,"field","field--full"],["for","message"],["id","message","pTextarea","","rows","4","formControlName","message","placeholder","Tell us a bit about your business and goals..."],["label","Send Request","type","submit","styleClass","btn-primary"],["target","_blank","rel","noopener",1,"whatsapp-cta",3,"href"],[1,"thank-you"],[1,"pi","pi-check-circle"],["target","_blank","rel","noopener",1,"whatsapp-cta","whatsapp-cta--solid",3,"href"]],template:function(a,o){if(a&1&&(i(0,"section",1)(1,"div",2)(2,"span",3),r(3,"Contact"),n(),i(4,"h1"),r(5,"Let's Build Your Website"),n(),i(6,"p"),r(7,"Tell us about your business and the template you like. We'll get back to you within 24 hours."),n()()(),i(8,"section",4)(9,"div",5),F(10,ve,35,13,"div",6)(11,_e,9,1,"ng-template",null,0,j),i(13,"aside",7)(14,"h3"),r(15,"Prefer to talk directly?"),n(),i(16,"p"),r(17,"Reach out on WhatsApp or email and we'll help you choose the right template and package."),n(),i(18,"div",8)(19,"div"),l(20,"i",9),r(21," hello@studioform.co"),n(),i(22,"div"),l(23,"i",10),r(24," +1 000 000 0000"),n()()()()()),a&2){let m=D(12);s(10),d("ngIf",!o.submitted())("ngIfElse",m)}},dependencies:[L,H,oe,te,K,X,Z,ne,ie,J,Y,le,re,pe,se,ue,me],styles:[".contact-header[_ngcontent-%COMP%]{padding:56px 0 24px;text-align:center}.contact-header[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%]{font-size:clamp(28px,4vw,40px);margin:10px 0 12px}.contact-header[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]{max-width:480px;margin:0 auto}.contact__grid[_ngcontent-%COMP%]{display:grid;grid-template-columns:2fr 1fr;gap:48px}.contact-form[_ngcontent-%COMP%]{display:grid;grid-template-columns:1fr 1fr;gap:20px}.field[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:6px}.field--full[_ngcontent-%COMP%]{grid-column:1/-1}.field[_ngcontent-%COMP%]   label[_ngcontent-%COMP%]{font-size:13.5px;font-weight:600}.field[_ngcontent-%COMP%]   input[_ngcontent-%COMP%], .field[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%]{border:1px solid var(--color-border);border-radius:var(--radius-sm);padding:.65rem .85rem;font-family:var(--font-body);font-size:14.5px}.field[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%]{resize:vertical}.whatsapp-cta[_ngcontent-%COMP%]{display:flex;align-items:center;justify-content:center;gap:8px;margin-top:20px;padding:14px;border-radius:var(--radius-sm);border:1px solid var(--color-border);font-weight:600;font-size:14px;color:#1f9e58}.whatsapp-cta--solid[_ngcontent-%COMP%]{background:#1f9e58;color:#fff;border:none}.thank-you[_ngcontent-%COMP%]{text-align:center;padding:48px 24px;border:1px solid var(--color-border);border-radius:var(--radius-md)}.thank-you[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{font-size:42px;color:#1f9e58;margin-bottom:16px;display:block}.thank-you[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%]{font-size:22px;margin-bottom:8px}.thank-you[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]{margin-bottom:20px}.contact__side[_ngcontent-%COMP%]{align-self:start;background:var(--color-surface);border-radius:var(--radius-md);padding:28px}.contact__side[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%]{font-size:16px;margin-bottom:10px}.contact__side[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]{font-size:14px;margin-bottom:20px}.contact__info[_ngcontent-%COMP%]{display:grid;gap:12px;font-size:14px;font-weight:500}.contact__info[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{margin-right:8px;color:var(--color-primary)}@media (max-width: 900px){.contact__grid[_ngcontent-%COMP%], .contact-form[_ngcontent-%COMP%]{grid-template-columns:1fr}}"]})}return e})();export{Ye as ContactComponent};
