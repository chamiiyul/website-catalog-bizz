import{$ as E,B as C,C as o,Da as V,Jb as J,Ka as R,Kb as v,L as S,Ma as U,Mb as H,N as D,O as p,Oa as q,Ob as Y,Pa as y,Q as i,T as F,U as z,Vb as G,Wa as A,Wb as K,X as c,Y as r,Z as l,_ as j,ea as f,fa as B,ga as L,ha as b,j as $,ja as M,k as I,ka as x,ma as s,n as O,na as d,o as u,oa as N,p as P,sa as Q,ta as _,v as h,va as T}from"./chunk-3FJU7W4Q.js";var te=({dt:e})=>`
.p-tag {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    background: ${e("tag.primary.background")};
    color: ${e("tag.primary.color")};
    font-size: ${e("tag.font.size")};
    font-weight: ${e("tag.font.weight")};
    padding: ${e("tag.padding")};
    border-radius: ${e("tag.border.radius")};
    gap: ${e("tag.gap")};
}

.p-tag-icon {
    font-size: ${e("tag.icon.size")};
    width: ${e("tag.icon.size")};
    height:${e("tag.icon.size")};
}

.p-tag-rounded {
    border-radius: ${e("tag.rounded.border.radius")};
}

.p-tag-success {
    background: ${e("tag.success.background")};
    color: ${e("tag.success.color")};
}

.p-tag-info {
    background: ${e("tag.info.background")};
    color: ${e("tag.info.color")};
}

.p-tag-warn {
    background: ${e("tag.warn.background")};
    color: ${e("tag.warn.color")};
}

.p-tag-danger {
    background: ${e("tag.danger.background")};
    color: ${e("tag.danger.color")};
}

.p-tag-secondary {
    background: ${e("tag.secondary.background")};
    color: ${e("tag.secondary.color")};
}

.p-tag-contrast {
    background: ${e("tag.contrast.background")};
    color: ${e("tag.contrast.color")};
}
`,ne={root:({props:e})=>["p-tag p-component",{"p-tag-info":e.severity==="info","p-tag-success":e.severity==="success","p-tag-warn":e.severity==="warn","p-tag-danger":e.severity==="danger","p-tag-secondary":e.severity==="secondary","p-tag-contrast":e.severity==="contrast","p-tag-rounded":e.rounded}],icon:"p-tag-icon",label:"p-tag-label"},W=(()=>{class e extends H{name="tag";theme=te;classes=ne;static \u0275fac=(()=>{let t;return function(n){return(t||(t=h(e)))(n||e)}})();static \u0275prov=$({token:e,factory:e.\u0275fac})}return e})();var ae=["icon"],oe=["*"];function ie(e,g){if(e&1&&l(0,"span",4),e&2){let t=f(2);i("ngClass",t.icon)}}function re(e,g){if(e&1&&(j(0),p(1,ie,1,1,"span",3),E()),e&2){let t=f();o(),i("ngIf",t.icon)}}function ce(e,g){}function se(e,g){e&1&&p(0,ce,0,0,"ng-template")}function le(e,g){if(e&1&&(c(0,"span",5),p(1,se,1,0,null,6),r()),e&2){let t=f();o(),i("ngTemplateOutlet",t.iconTemplate||t._iconTemplate)}}var k=(()=>{class e extends Y{get style(){return this._style}set style(t){this._style=t,this.cd.markForCheck()}styleClass;severity;value;icon;rounded;iconTemplate;templates;_iconTemplate;_style;_componentStyle=O(W);ngAfterContentInit(){this.templates?.forEach(t=>{switch(t.getType()){case"icon":this._iconTemplate=t.template;break}})}containerClass(){let t="p-tag p-component";return this.severity&&(t+=` p-tag-${this.severity}`),this.rounded&&(t+=" p-tag-rounded"),this.styleClass&&(t+=` ${this.styleClass}`),t}static \u0275fac=(()=>{let t;return function(n){return(t||(t=h(e)))(n||e)}})();static \u0275cmp=u({type:e,selectors:[["p-tag"]],contentQueries:function(a,n,w){if(a&1&&(b(w,ae,4),b(w,J,4)),a&2){let m;M(m=x())&&(n.iconTemplate=m.first),M(m=x())&&(n.templates=m)}},hostVars:4,hostBindings:function(a,n){a&2&&(F(n.style),z(n.containerClass()))},inputs:{style:"style",styleClass:"styleClass",severity:"severity",value:"value",icon:"icon",rounded:[2,"rounded","rounded",V]},standalone:!0,features:[Q([W]),D,S,_],ngContentSelectors:oe,decls:5,vars:3,consts:[[4,"ngIf"],["class","p-tag-icon",4,"ngIf"],[1,"p-tag-label"],["class","p-tag-icon",3,"ngClass",4,"ngIf"],[1,"p-tag-icon",3,"ngClass"],[1,"p-tag-icon"],[4,"ngTemplateOutlet"]],template:function(a,n){a&1&&(B(),L(0),p(1,re,2,1,"ng-container",0)(2,le,2,1,"span",1),c(3,"span",2),s(4),r()),a&2&&(o(),i("ngIf",!n.iconTemplate&&!n._iconTemplate),o(),i("ngIf",n.iconTemplate||n._iconTemplate),o(2),d(n.value))},dependencies:[y,R,U,q,v],encapsulation:2,changeDetection:0})}return e})(),X=(()=>{class e{static \u0275fac=function(a){return new(a||e)};static \u0275mod=P({type:e});static \u0275inj=I({imports:[k,v,v]})}return e})();var Z=e=>["/templates",e],Se=(()=>{class e{template;static \u0275fac=function(a){return new(a||e)};static \u0275cmp=u({type:e,selectors:[["app-template-card"]],inputs:{template:"template"},standalone:!0,features:[_],decls:17,vars:13,consts:[[1,"card"],[1,"card__media",3,"routerLink"],["loading","lazy",3,"src","alt"],["styleClass","card__tag",3,"value"],[1,"card__body"],[1,"card__head"],[1,"card__price"],[1,"card__actions"],["target","_blank","rel","noopener",1,"card__demo",3,"href"],[1,"pi","pi-external-link"],["label","View Details","styleClass","btn-outline p-button-sm",3,"routerLink"]],template:function(a,n){a&1&&(c(0,"article",0)(1,"a",1),l(2,"img",2)(3,"p-tag",3),r(),c(4,"div",4)(5,"div",5)(6,"h3"),s(7),r(),c(8,"span",6),s(9),r()(),c(10,"p"),s(11),r(),c(12,"div",7)(13,"a",8),l(14,"i",9),s(15," View Live Demo "),r(),l(16,"p-button",10),r()()()),a&2&&(o(),i("routerLink",T(9,Z,n.template.slug)),o(),i("src",n.template.previewImage,C)("alt",n.template.name+" template preview"),o(),i("value",n.template.category),o(4),d(n.template.name),o(2),N("from $",n.template.startingPrice,""),o(2),d(n.template.shortDescription),o(2),i("href",n.template.demoUrl,C),o(3),i("routerLink",T(11,Z,n.template.slug)))},dependencies:[y,A,K,G,X,k],styles:[".card[_ngcontent-%COMP%]{background:#fff;border:1px solid var(--color-border);border-radius:var(--radius-md);overflow:hidden;transition:transform .25s ease,box-shadow .25s ease}.card[_ngcontent-%COMP%]:hover{transform:translateY(-4px);box-shadow:var(--shadow-md)}.card__media[_ngcontent-%COMP%]{position:relative;display:block;aspect-ratio:4 / 3;overflow:hidden;background:var(--color-surface)}.card__media[_ngcontent-%COMP%]   img[_ngcontent-%COMP%]{width:100%;height:100%;object-fit:cover;transition:transform .4s ease}.card[_ngcontent-%COMP%]:hover   .card__media[_ngcontent-%COMP%]   img[_ngcontent-%COMP%]{transform:scale(1.05)}[_nghost-%COMP%]     .card__tag{position:absolute;top:12px;left:12px;background:#ffffffeb;color:var(--color-text);font-weight:600;font-size:11.5px}.card__body[_ngcontent-%COMP%]{padding:20px}.card__head[_ngcontent-%COMP%]{display:flex;align-items:baseline;justify-content:space-between;gap:8px;margin-bottom:6px}.card__head[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%]{font-size:18px}.card__price[_ngcontent-%COMP%]{font-size:13px;color:var(--color-text-muted);white-space:nowrap}.card__body[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]{font-size:14px;margin-bottom:16px;min-height:42px}.card__actions[_ngcontent-%COMP%]{display:flex;align-items:center;justify-content:space-between;gap:12px}.card__demo[_ngcontent-%COMP%]{font-size:13.5px;font-weight:600;color:var(--color-primary);display:flex;align-items:center;gap:6px}"]})}return e})();export{Se as a};
