var ge=class i{constructor(e,t,n,s,o="div"){this.parent=e,this.object=t,this.property=n,this._disabled=!1,this._hidden=!1,this.initialValue=this.getValue(),this.domElement=document.createElement(o),this.domElement.classList.add("lil-controller"),this.domElement.classList.add(s),this.$name=document.createElement("div"),this.$name.classList.add("lil-name"),i.nextNameID=i.nextNameID||0,this.$name.id=`lil-gui-name-${++i.nextNameID}`,this.$widget=document.createElement("div"),this.$widget.classList.add("lil-widget"),this.$disable=this.$widget,this.domElement.appendChild(this.$name),this.domElement.appendChild(this.$widget),this.domElement.addEventListener("keydown",r=>r.stopPropagation()),this.domElement.addEventListener("keyup",r=>r.stopPropagation()),this.parent.children.push(this),this.parent.controllers.push(this),this.parent.$children.appendChild(this.domElement),this._listenCallback=this._listenCallback.bind(this),this.name(n)}name(e){return this._name=e,this.$name.textContent=e,this}onChange(e){return this._onChange=e,this}_callOnChange(){this.parent._callOnChange(this),this._onChange!==void 0&&this._onChange.call(this,this.getValue()),this._changed=!0}onFinishChange(e){return this._onFinishChange=e,this}_callOnFinishChange(){this._changed&&(this.parent._callOnFinishChange(this),this._onFinishChange!==void 0&&this._onFinishChange.call(this,this.getValue())),this._changed=!1}reset(){return this.setValue(this.initialValue),this._callOnFinishChange(),this}enable(e=!0){return this.disable(!e)}disable(e=!0){return e===this._disabled?this:(this._disabled=e,this.domElement.classList.toggle("lil-disabled",e),this.$disable.toggleAttribute("disabled",e),this)}show(e=!0){return this._hidden=!e,this.domElement.style.display=this._hidden?"none":"",this}hide(){return this.show(!1)}options(e){let t=this.parent.add(this.object,this.property,e);return t.name(this._name),this.destroy(),t}min(e){return this}max(e){return this}step(e){return this}decimals(e){return this}listen(e=!0){return this._listening=e,this._listenCallbackID!==void 0&&(cancelAnimationFrame(this._listenCallbackID),this._listenCallbackID=void 0),this._listening&&this._listenCallback(),this}_listenCallback(){this._listenCallbackID=requestAnimationFrame(this._listenCallback);let e=this.save();e!==this._listenPrevValue&&this.updateDisplay(),this._listenPrevValue=e}getValue(){return this.object[this.property]}setValue(e){return this.getValue()!==e&&(this.object[this.property]=e,this._callOnChange(),this.updateDisplay()),this}updateDisplay(){return this}load(e){return this.setValue(e),this._callOnFinishChange(),this}save(){return this.getValue()}destroy(){this.listen(!1),this.parent.children.splice(this.parent.children.indexOf(this),1),this.parent.controllers.splice(this.parent.controllers.indexOf(this),1),this.parent.$children.removeChild(this.domElement)}},dt=class extends ge{constructor(e,t,n){super(e,t,n,"lil-boolean","label"),this.$input=document.createElement("input"),this.$input.setAttribute("type","checkbox"),this.$input.setAttribute("aria-labelledby",this.$name.id),this.$widget.appendChild(this.$input),this.$input.addEventListener("change",()=>{this.setValue(this.$input.checked),this._callOnFinishChange()}),this.$disable=this.$input,this.updateDisplay()}updateDisplay(){return this.$input.checked=this.getValue(),this}};function ut(i){let e,t;return(e=i.match(/(#|0x)?([a-f0-9]{6})/i))?t=e[2]:(e=i.match(/rgb\(\s*(\d*)\s*,\s*(\d*)\s*,\s*(\d*)\s*\)/))?t=parseInt(e[1]).toString(16).padStart(2,0)+parseInt(e[2]).toString(16).padStart(2,0)+parseInt(e[3]).toString(16).padStart(2,0):(e=i.match(/^#?([a-f0-9])([a-f0-9])([a-f0-9])$/i))&&(t=e[1]+e[1]+e[2]+e[2]+e[3]+e[3]),t?"#"+t:!1}var Pn={isPrimitive:!0,match:i=>typeof i=="string",fromHexString:ut,toHexString:ut},Te={isPrimitive:!0,match:i=>typeof i=="number",fromHexString:i=>parseInt(i.substring(1),16),toHexString:i=>"#"+i.toString(16).padStart(6,0)},zn={isPrimitive:!1,match:i=>Array.isArray(i)||ArrayBuffer.isView(i),fromHexString(i,e,t=1){let n=Te.fromHexString(i);e[0]=(n>>16&255)/255*t,e[1]=(n>>8&255)/255*t,e[2]=(n&255)/255*t},toHexString([i,e,t],n=1){n=255/n;let s=i*n<<16^e*n<<8^t*n<<0;return Te.toHexString(s)}},Tn={isPrimitive:!1,match:i=>Object(i)===i,fromHexString(i,e,t=1){let n=Te.fromHexString(i);e.r=(n>>16&255)/255*t,e.g=(n>>8&255)/255*t,e.b=(n&255)/255*t},toHexString({r:i,g:e,b:t},n=1){n=255/n;let s=i*n<<16^e*n<<8^t*n<<0;return Te.toHexString(s)}},Hn=[Pn,Te,zn,Tn];function Yn(i){return Hn.find(e=>e.match(i))}var mt=class extends ge{constructor(e,t,n,s){super(e,t,n,"lil-color"),this.$input=document.createElement("input"),this.$input.setAttribute("type","color"),this.$input.setAttribute("tabindex",-1),this.$input.setAttribute("aria-labelledby",this.$name.id),this.$text=document.createElement("input"),this.$text.setAttribute("type","text"),this.$text.setAttribute("spellcheck","false"),this.$text.setAttribute("aria-labelledby",this.$name.id),this.$display=document.createElement("div"),this.$display.classList.add("lil-display"),this.$display.appendChild(this.$input),this.$widget.appendChild(this.$display),this.$widget.appendChild(this.$text),this._format=Yn(this.initialValue),this._rgbScale=s,this._initialValueHexString=this.save(),this._textFocused=!1,this.$input.addEventListener("input",()=>{this._setValueFromHexString(this.$input.value)}),this.$input.addEventListener("blur",()=>{this._callOnFinishChange()}),this.$text.addEventListener("input",()=>{let o=ut(this.$text.value);o&&this._setValueFromHexString(o)}),this.$text.addEventListener("focus",()=>{this._textFocused=!0,this.$text.select()}),this.$text.addEventListener("blur",()=>{this._textFocused=!1,this.updateDisplay(),this._callOnFinishChange()}),this.$disable=this.$text,this.updateDisplay()}reset(){return this._setValueFromHexString(this._initialValueHexString),this}_setValueFromHexString(e){if(this._format.isPrimitive){let t=this._format.fromHexString(e);this.setValue(t)}else this._format.fromHexString(e,this.getValue(),this._rgbScale),this._callOnChange(),this.updateDisplay()}save(){return this._format.toHexString(this.getValue(),this._rgbScale)}load(e){return this._setValueFromHexString(e),this._callOnFinishChange(),this}updateDisplay(){return this.$input.value=this._format.toHexString(this.getValue(),this._rgbScale),this._textFocused||(this.$text.value=this.$input.value.substring(1)),this.$display.style.backgroundColor=this.$input.value,this}},ze=class extends ge{constructor(e,t,n){super(e,t,n,"lil-function"),this.$button=document.createElement("button"),this.$button.appendChild(this.$name),this.$widget.appendChild(this.$button),this.$button.addEventListener("click",s=>{s.preventDefault(),this.getValue().call(this.object),this._callOnChange()}),this.$button.addEventListener("touchstart",()=>{},{passive:!0}),this.$disable=this.$button}},pt=class extends ge{constructor(e,t,n,s,o,r){super(e,t,n,"lil-number"),this._initInput(),this.min(s),this.max(o);let l=r!==void 0;this.step(l?r:this._getImplicitStep(),l),this.updateDisplay()}decimals(e){return this._decimals=e,this.updateDisplay(),this}min(e){return this._min=e,this._onUpdateMinMax(),this}max(e){return this._max=e,this._onUpdateMinMax(),this}step(e,t=!0){return this._step=e,this._stepExplicit=t,this}updateDisplay(){let e=this.getValue();if(this._hasSlider){let t=(e-this._min)/(this._max-this._min);t=Math.max(0,Math.min(t,1)),this.$fill.style.width=t*100+"%"}return this._inputFocused||(this.$input.value=this._decimals===void 0?e:e.toFixed(this._decimals)),this}_initInput(){this.$input=document.createElement("input"),this.$input.setAttribute("type","text"),this.$input.setAttribute("aria-labelledby",this.$name.id),window.matchMedia("(pointer: coarse)").matches&&(this.$input.setAttribute("type","number"),this.$input.setAttribute("step","any")),this.$widget.appendChild(this.$input),this.$disable=this.$input;let t=()=>{let w=parseFloat(this.$input.value);isNaN(w)||(this._stepExplicit&&(w=this._snap(w)),this.setValue(this._clamp(w)))},n=w=>{let _=parseFloat(this.$input.value);isNaN(_)||(this._snapClampSetValue(_+w),this.$input.value=this.getValue())},s=w=>{w.key==="Enter"&&this.$input.blur(),w.code==="ArrowUp"&&(w.preventDefault(),n(this._step*this._arrowKeyMultiplier(w))),w.code==="ArrowDown"&&(w.preventDefault(),n(this._step*this._arrowKeyMultiplier(w)*-1))},o=w=>{this._inputFocused&&(w.preventDefault(),n(this._step*this._normalizeMouseWheel(w)))},r=!1,l,c,d,h,u,m=5,p=w=>{l=w.clientX,c=d=w.clientY,r=!0,h=this.getValue(),u=0,window.addEventListener("mousemove",g),window.addEventListener("mouseup",x)},g=w=>{if(r){let _=w.clientX-l,D=w.clientY-c;Math.abs(D)>m?(w.preventDefault(),this.$input.blur(),r=!1,this._setDraggingStyle(!0,"vertical")):Math.abs(_)>m&&x()}if(!r){let _=w.clientY-d;u-=_*this._step*this._arrowKeyMultiplier(w),h+u>this._max?u=this._max-h:h+u<this._min&&(u=this._min-h),this._snapClampSetValue(h+u)}d=w.clientY},x=()=>{this._setDraggingStyle(!1,"vertical"),this._callOnFinishChange(),window.removeEventListener("mousemove",g),window.removeEventListener("mouseup",x)},v=()=>{this._inputFocused=!0},b=()=>{this._inputFocused=!1,this.updateDisplay(),this._callOnFinishChange()};this.$input.addEventListener("input",t),this.$input.addEventListener("keydown",s),this.$input.addEventListener("wheel",o,{passive:!1}),this.$input.addEventListener("mousedown",p),this.$input.addEventListener("focus",v),this.$input.addEventListener("blur",b)}_initSlider(){this._hasSlider=!0,this.$slider=document.createElement("div"),this.$slider.classList.add("lil-slider"),this.$fill=document.createElement("div"),this.$fill.classList.add("lil-fill"),this.$slider.appendChild(this.$fill),this.$widget.insertBefore(this.$slider,this.$input),this.domElement.classList.add("lil-has-slider");let e=(b,w,_,D,O)=>(b-w)/(_-w)*(O-D)+D,t=b=>{let w=this.$slider.getBoundingClientRect(),_=e(b,w.left,w.right,this._min,this._max);this._snapClampSetValue(_)},n=b=>{this._setDraggingStyle(!0),t(b.clientX),window.addEventListener("mousemove",s),window.addEventListener("mouseup",o)},s=b=>{t(b.clientX)},o=()=>{this._callOnFinishChange(),this._setDraggingStyle(!1),window.removeEventListener("mousemove",s),window.removeEventListener("mouseup",o)},r=!1,l,c,d=b=>{b.preventDefault(),this._setDraggingStyle(!0),t(b.touches[0].clientX),r=!1},h=b=>{b.touches.length>1||(this._hasScrollBar?(l=b.touches[0].clientX,c=b.touches[0].clientY,r=!0):d(b),window.addEventListener("touchmove",u,{passive:!1}),window.addEventListener("touchend",m))},u=b=>{if(r){let w=b.touches[0].clientX-l,_=b.touches[0].clientY-c;Math.abs(w)>Math.abs(_)?d(b):(window.removeEventListener("touchmove",u),window.removeEventListener("touchend",m))}else b.preventDefault(),t(b.touches[0].clientX)},m=()=>{this._callOnFinishChange(),this._setDraggingStyle(!1),window.removeEventListener("touchmove",u),window.removeEventListener("touchend",m)},p=this._callOnFinishChange.bind(this),g=400,x,v=b=>{if(Math.abs(b.deltaX)<Math.abs(b.deltaY)&&this._hasScrollBar)return;b.preventDefault();let _=this._normalizeMouseWheel(b)*this._step;this._snapClampSetValue(this.getValue()+_),this.$input.value=this.getValue(),clearTimeout(x),x=setTimeout(p,g)};this.$slider.addEventListener("mousedown",n),this.$slider.addEventListener("touchstart",h,{passive:!1}),this.$slider.addEventListener("wheel",v,{passive:!1})}_setDraggingStyle(e,t="horizontal"){this.$slider&&this.$slider.classList.toggle("lil-active",e),document.body.classList.toggle("lil-dragging",e),document.body.classList.toggle(`lil-${t}`,e)}_getImplicitStep(){return this._hasMin&&this._hasMax?(this._max-this._min)/1e3:.1}_onUpdateMinMax(){!this._hasSlider&&this._hasMin&&this._hasMax&&(this._stepExplicit||this.step(this._getImplicitStep(),!1),this._initSlider(),this.updateDisplay())}_normalizeMouseWheel(e){let{deltaX:t,deltaY:n}=e;return Math.floor(e.deltaY)!==e.deltaY&&e.wheelDelta&&(t=0,n=-e.wheelDelta/120,n*=this._stepExplicit?1:10),t+-n}_arrowKeyMultiplier(e){let t=this._stepExplicit?1:10;return e.shiftKey?t*=10:e.altKey&&(t/=10),t}_snap(e){let t=0;return this._hasMin?t=this._min:this._hasMax&&(t=this._max),e-=t,e=Math.round(e/this._step)*this._step,e+=t,e=parseFloat(e.toPrecision(15)),e}_clamp(e){return e<this._min&&(e=this._min),e>this._max&&(e=this._max),e}_snapClampSetValue(e){this.setValue(this._clamp(this._snap(e)))}get _hasScrollBar(){let e=this.parent.root.$children;return e.scrollHeight>e.clientHeight}get _hasMin(){return this._min!==void 0}get _hasMax(){return this._max!==void 0}},gt=class extends ge{constructor(e,t,n,s){super(e,t,n,"lil-option"),this.$select=document.createElement("select"),this.$select.setAttribute("aria-labelledby",this.$name.id),this.$display=document.createElement("div"),this.$display.classList.add("lil-display"),this.$select.addEventListener("change",()=>{this.setValue(this._values[this.$select.selectedIndex]),this._callOnFinishChange()}),this.$select.addEventListener("focus",()=>{this.$display.classList.add("lil-focus")}),this.$select.addEventListener("blur",()=>{this.$display.classList.remove("lil-focus")}),this.$widget.appendChild(this.$select),this.$widget.appendChild(this.$display),this.$disable=this.$select,this.options(s)}options(e){return this._values=Array.isArray(e)?e:Object.values(e),this._names=Array.isArray(e)?e:Object.keys(e),this.$select.replaceChildren(),this._names.forEach(t=>{let n=document.createElement("option");n.textContent=t,this.$select.appendChild(n)}),this.updateDisplay(),this}updateDisplay(){let e=this.getValue(),t=this._values.indexOf(e);return this.$select.selectedIndex=t,this.$display.textContent=t===-1?e:this._names[t],this}},ft=class extends ge{constructor(e,t,n){super(e,t,n,"lil-string"),this.$input=document.createElement("input"),this.$input.setAttribute("type","text"),this.$input.setAttribute("spellcheck","false"),this.$input.setAttribute("aria-labelledby",this.$name.id),this.$input.addEventListener("input",()=>{this.setValue(this.$input.value)}),this.$input.addEventListener("keydown",s=>{s.code==="Enter"&&this.$input.blur()}),this.$input.addEventListener("blur",()=>{this._callOnFinishChange()}),this.$widget.appendChild(this.$input),this.$disable=this.$input,this.updateDisplay()}updateDisplay(){return this.$input.value=this.getValue(),this}},jn=`.lil-gui {
  font-family: var(--font-family);
  font-size: var(--font-size);
  line-height: 1;
  font-weight: normal;
  font-style: normal;
  text-align: left;
  color: var(--text-color);
  user-select: none;
  -webkit-user-select: none;
  touch-action: manipulation;
  --background-color: #1f1f1f;
  --text-color: #ebebeb;
  --title-background-color: #111111;
  --title-text-color: #ebebeb;
  --widget-color: #424242;
  --hover-color: #4f4f4f;
  --focus-color: #595959;
  --number-color: #2cc9ff;
  --string-color: #a2db3c;
  --font-size: 11px;
  --input-font-size: 11px;
  --font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif;
  --font-family-mono: Menlo, Monaco, Consolas, "Droid Sans Mono", monospace;
  --padding: 4px;
  --spacing: 4px;
  --widget-height: 20px;
  --title-height: calc(var(--widget-height) + var(--spacing) * 1.25);
  --name-width: 45%;
  --slider-knob-width: 2px;
  --slider-input-width: 27%;
  --color-input-width: 27%;
  --slider-input-min-width: 45px;
  --color-input-min-width: 45px;
  --folder-indent: 7px;
  --widget-padding: 0 0 0 3px;
  --widget-border-radius: 2px;
  --checkbox-size: calc(0.75 * var(--widget-height));
  --scrollbar-width: 5px;
}
.lil-gui, .lil-gui * {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}
.lil-gui.lil-root {
  width: var(--width, 245px);
  display: flex;
  flex-direction: column;
  background: var(--background-color);
}
.lil-gui.lil-root > .lil-title {
  background: var(--title-background-color);
  color: var(--title-text-color);
}
.lil-gui.lil-root > .lil-children {
  overflow-x: hidden;
  overflow-y: auto;
}
.lil-gui.lil-root > .lil-children::-webkit-scrollbar {
  width: var(--scrollbar-width);
  height: var(--scrollbar-width);
  background: var(--background-color);
}
.lil-gui.lil-root > .lil-children::-webkit-scrollbar-thumb {
  border-radius: var(--scrollbar-width);
  background: var(--focus-color);
}
@media (pointer: coarse) {
  .lil-gui.lil-allow-touch-styles, .lil-gui.lil-allow-touch-styles .lil-gui {
    --widget-height: 28px;
    --padding: 6px;
    --spacing: 6px;
    --font-size: 13px;
    --input-font-size: 16px;
    --folder-indent: 10px;
    --scrollbar-width: 7px;
    --slider-input-min-width: 50px;
    --color-input-min-width: 65px;
  }
}
.lil-gui.lil-force-touch-styles, .lil-gui.lil-force-touch-styles .lil-gui {
  --widget-height: 28px;
  --padding: 6px;
  --spacing: 6px;
  --font-size: 13px;
  --input-font-size: 16px;
  --folder-indent: 10px;
  --scrollbar-width: 7px;
  --slider-input-min-width: 50px;
  --color-input-min-width: 65px;
}
.lil-gui.lil-auto-place, .lil-gui.autoPlace {
  max-height: 100%;
  position: fixed;
  top: 0;
  right: 15px;
  z-index: 1001;
}

.lil-controller {
  display: flex;
  align-items: center;
  padding: 0 var(--padding);
  margin: var(--spacing) 0;
}
.lil-controller.lil-disabled {
  opacity: 0.5;
}
.lil-controller.lil-disabled, .lil-controller.lil-disabled * {
  pointer-events: none !important;
}
.lil-controller > .lil-name {
  min-width: var(--name-width);
  flex-shrink: 0;
  white-space: pre;
  padding-right: var(--spacing);
  line-height: var(--widget-height);
}
.lil-controller .lil-widget {
  position: relative;
  display: flex;
  align-items: center;
  width: 100%;
  min-height: var(--widget-height);
}
.lil-controller.lil-string input {
  color: var(--string-color);
}
.lil-controller.lil-boolean {
  cursor: pointer;
}
.lil-controller.lil-color .lil-display {
  width: 100%;
  height: var(--widget-height);
  border-radius: var(--widget-border-radius);
  position: relative;
}
@media (hover: hover) {
  .lil-controller.lil-color .lil-display:hover:before {
    content: " ";
    display: block;
    position: absolute;
    border-radius: var(--widget-border-radius);
    border: 1px solid #fff9;
    top: 0;
    right: 0;
    bottom: 0;
    left: 0;
  }
}
.lil-controller.lil-color input[type=color] {
  opacity: 0;
  width: 100%;
  height: 100%;
  cursor: pointer;
}
.lil-controller.lil-color input[type=text] {
  margin-left: var(--spacing);
  font-family: var(--font-family-mono);
  min-width: var(--color-input-min-width);
  width: var(--color-input-width);
  flex-shrink: 0;
}
.lil-controller.lil-option select {
  opacity: 0;
  position: absolute;
  width: 100%;
  max-width: 100%;
}
.lil-controller.lil-option .lil-display {
  position: relative;
  pointer-events: none;
  border-radius: var(--widget-border-radius);
  height: var(--widget-height);
  line-height: var(--widget-height);
  max-width: 100%;
  overflow: hidden;
  word-break: break-all;
  padding-left: 0.55em;
  padding-right: 1.75em;
  background: var(--widget-color);
}
@media (hover: hover) {
  .lil-controller.lil-option .lil-display.lil-focus {
    background: var(--focus-color);
  }
}
.lil-controller.lil-option .lil-display.lil-active {
  background: var(--focus-color);
}
.lil-controller.lil-option .lil-display:after {
  font-family: "lil-gui";
  content: "\u2195";
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  padding-right: 0.375em;
}
.lil-controller.lil-option .lil-widget,
.lil-controller.lil-option select {
  cursor: pointer;
}
@media (hover: hover) {
  .lil-controller.lil-option .lil-widget:hover .lil-display {
    background: var(--hover-color);
  }
}
.lil-controller.lil-number input {
  color: var(--number-color);
}
.lil-controller.lil-number.lil-has-slider input {
  margin-left: var(--spacing);
  width: var(--slider-input-width);
  min-width: var(--slider-input-min-width);
  flex-shrink: 0;
}
.lil-controller.lil-number .lil-slider {
  width: 100%;
  height: var(--widget-height);
  background: var(--widget-color);
  border-radius: var(--widget-border-radius);
  padding-right: var(--slider-knob-width);
  overflow: hidden;
  cursor: ew-resize;
  touch-action: pan-y;
}
@media (hover: hover) {
  .lil-controller.lil-number .lil-slider:hover {
    background: var(--hover-color);
  }
}
.lil-controller.lil-number .lil-slider.lil-active {
  background: var(--focus-color);
}
.lil-controller.lil-number .lil-slider.lil-active .lil-fill {
  opacity: 0.95;
}
.lil-controller.lil-number .lil-fill {
  height: 100%;
  border-right: var(--slider-knob-width) solid var(--number-color);
  box-sizing: content-box;
}

.lil-dragging .lil-gui {
  --hover-color: var(--widget-color);
}
.lil-dragging * {
  cursor: ew-resize !important;
}
.lil-dragging.lil-vertical * {
  cursor: ns-resize !important;
}

.lil-gui .lil-title {
  height: var(--title-height);
  font-weight: 600;
  padding: 0 var(--padding);
  width: 100%;
  text-align: left;
  background: none;
  text-decoration-skip: objects;
}
.lil-gui .lil-title:before {
  font-family: "lil-gui";
  content: "\u25BE";
  padding-right: 2px;
  display: inline-block;
}
.lil-gui .lil-title:active {
  background: var(--title-background-color);
  opacity: 0.75;
}
@media (hover: hover) {
  body:not(.lil-dragging) .lil-gui .lil-title:hover {
    background: var(--title-background-color);
    opacity: 0.85;
  }
  .lil-gui .lil-title:focus {
    text-decoration: underline var(--focus-color);
  }
}
.lil-gui.lil-root > .lil-title:focus {
  text-decoration: none !important;
}
.lil-gui.lil-closed > .lil-title:before {
  content: "\u25B8";
}
.lil-gui.lil-closed > .lil-children {
  transform: translateY(-7px);
  opacity: 0;
}
.lil-gui.lil-closed:not(.lil-transition) > .lil-children {
  display: none;
}
.lil-gui.lil-transition > .lil-children {
  transition-duration: 300ms;
  transition-property: height, opacity, transform;
  transition-timing-function: cubic-bezier(0.2, 0.6, 0.35, 1);
  overflow: hidden;
  pointer-events: none;
}
.lil-gui .lil-children:empty:before {
  content: "Empty";
  padding: 0 var(--padding);
  margin: var(--spacing) 0;
  display: block;
  height: var(--widget-height);
  font-style: italic;
  line-height: var(--widget-height);
  opacity: 0.5;
}
.lil-gui.lil-root > .lil-children > .lil-gui > .lil-title {
  border: 0 solid var(--widget-color);
  border-width: 1px 0;
  transition: border-color 300ms;
}
.lil-gui.lil-root > .lil-children > .lil-gui.lil-closed > .lil-title {
  border-bottom-color: transparent;
}
.lil-gui + .lil-controller {
  border-top: 1px solid var(--widget-color);
  margin-top: 0;
  padding-top: var(--spacing);
}
.lil-gui .lil-gui .lil-gui > .lil-title {
  border: none;
}
.lil-gui .lil-gui .lil-gui > .lil-children {
  border: none;
  margin-left: var(--folder-indent);
  border-left: 2px solid var(--widget-color);
}
.lil-gui .lil-gui .lil-controller {
  border: none;
}

.lil-gui label, .lil-gui input, .lil-gui button {
  -webkit-tap-highlight-color: transparent;
}
.lil-gui input {
  border: 0;
  outline: none;
  font-family: var(--font-family);
  font-size: var(--input-font-size);
  border-radius: var(--widget-border-radius);
  height: var(--widget-height);
  background: var(--widget-color);
  color: var(--text-color);
  width: 100%;
}
@media (hover: hover) {
  .lil-gui input:hover {
    background: var(--hover-color);
  }
  .lil-gui input:active {
    background: var(--focus-color);
  }
}
.lil-gui input:disabled {
  opacity: 1;
}
.lil-gui input[type=text],
.lil-gui input[type=number] {
  padding: var(--widget-padding);
  -moz-appearance: textfield;
}
.lil-gui input[type=text]:focus,
.lil-gui input[type=number]:focus {
  background: var(--focus-color);
}
.lil-gui input[type=checkbox] {
  appearance: none;
  width: var(--checkbox-size);
  height: var(--checkbox-size);
  border-radius: var(--widget-border-radius);
  text-align: center;
  cursor: pointer;
}
.lil-gui input[type=checkbox]:checked:before {
  font-family: "lil-gui";
  content: "\u2713";
  font-size: var(--checkbox-size);
  line-height: var(--checkbox-size);
}
@media (hover: hover) {
  .lil-gui input[type=checkbox]:focus {
    box-shadow: inset 0 0 0 1px var(--focus-color);
  }
}
.lil-gui button {
  outline: none;
  cursor: pointer;
  font-family: var(--font-family);
  font-size: var(--font-size);
  color: var(--text-color);
  width: 100%;
  border: none;
}
.lil-gui .lil-controller button {
  height: var(--widget-height);
  text-transform: none;
  background: var(--widget-color);
  border-radius: var(--widget-border-radius);
}
@media (hover: hover) {
  .lil-gui .lil-controller button:hover {
    background: var(--hover-color);
  }
  .lil-gui .lil-controller button:focus {
    box-shadow: inset 0 0 0 1px var(--focus-color);
  }
}
.lil-gui .lil-controller button:active {
  background: var(--focus-color);
}

@font-face {
  font-family: "lil-gui";
  src: url("data:application/font-woff2;charset=utf-8;base64,d09GMgABAAAAAALkAAsAAAAABtQAAAKVAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHFQGYACDMgqBBIEbATYCJAMUCwwABCAFhAoHgQQbHAbIDiUFEYVARAAAYQTVWNmz9MxhEgodq49wYRUFKE8GWNiUBxI2LBRaVnc51U83Gmhs0Q7JXWMiz5eteLwrKwuxHO8VFxUX9UpZBs6pa5ABRwHA+t3UxUnH20EvVknRerzQgX6xC/GH6ZUvTcAjAv122dF28OTqCXrPuyaDER30YBA1xnkVutDDo4oCi71Ca7rrV9xS8dZHbPHefsuwIyCpmT7j+MnjAH5X3984UZoFFuJ0yiZ4XEJFxjagEBeqs+e1iyK8Xf/nOuwF+vVK0ur765+vf7txotUi0m3N0m/84RGSrBCNrh8Ee5GjODjF4gnWP+dJrH/Lk9k4oT6d+gr6g/wssA2j64JJGP6cmx554vUZnpZfn6ZfX2bMwPPrlANsB86/DiHjhl0OP+c87+gaJo/gY084s3HoYL/ZkWHTRfBXvvoHnnkHvngKun4KBE/ede7tvq3/vQOxDXB1/fdNz6XbPdcr0Vhpojj9dG+owuSKFsslCi1tgEjirjXdwMiov2EioadxmqTHUCIwo8NgQaeIasAi0fTYSPTbSmwbMOFduyh9wvBrESGY0MtgRjtgQR8Q1bRPohn2UoCRZf9wyYANMXFeJTysqAe0I4mrherOekFdKMrYvJjLvOIUM9SuwYB5DVZUwwVjJJOaUnZCmcEkIZZrKqNvRGRMvmFZsmhP4VMKCSXBhSqUBxgMS7h0cZvEd71AWkEhGWaeMFcNnpqyJkyXgYL7PQ1MoSq0wDAkRtJIijkZSmqYTiSImfLiSWXIZwhRh3Rug2X0kk1Dgj+Iu43u5p98ghopcpSo0Uyc8SnjlYX59WUeaMoDqmVD2TOWD9a4pCRAzf2ECgwGcrHjPOWY9bNxq/OL3I/QjwEAAAA=") format("woff2");
}`;function Nn(i){let e=document.createElement("style");e.innerHTML=i;let t=document.querySelector("head link[rel=stylesheet], head style");t?document.head.insertBefore(e,t):document.head.appendChild(e)}var Zt=!1,qe=class i{constructor({parent:e,autoPlace:t=e===void 0,container:n,width:s,title:o="Controls",closeFolders:r=!1,injectStyles:l=!0,touchStyles:c=!0}={}){if(this.parent=e,this.root=e?e.root:this,this.children=[],this.controllers=[],this.folders=[],this._closed=!1,this._hidden=!1,this.domElement=document.createElement("div"),this.domElement.classList.add("lil-gui"),this.$title=document.createElement("button"),this.$title.classList.add("lil-title"),this.$title.setAttribute("aria-expanded",!0),this.$title.addEventListener("click",()=>this.openAnimated(this._closed)),this.$title.addEventListener("touchstart",()=>{},{passive:!0}),this.$children=document.createElement("div"),this.$children.classList.add("lil-children"),this.domElement.appendChild(this.$title),this.domElement.appendChild(this.$children),this.title(o),this.parent){this.parent.children.push(this),this.parent.folders.push(this),this.parent.$children.appendChild(this.domElement);return}this.domElement.classList.add("lil-root"),c&&this.domElement.classList.add("lil-allow-touch-styles"),!Zt&&l&&(Nn(jn),Zt=!0),n?n.appendChild(this.domElement):t&&(this.domElement.classList.add("lil-auto-place","autoPlace"),document.body.appendChild(this.domElement)),s&&this.domElement.style.setProperty("--width",s+"px"),this._closeFolders=r}add(e,t,n,s,o){if(Object(n)===n)return new gt(this,e,t,n);let r=e[t];switch(typeof r){case"number":return new pt(this,e,t,n,s,o);case"boolean":return new dt(this,e,t);case"string":return new ft(this,e,t);case"function":return new ze(this,e,t)}console.error(`gui.add failed
	property:`,t,`
	object:`,e,`
	value:`,r)}addColor(e,t,n=1){return new mt(this,e,t,n)}addFolder(e){let t=new i({parent:this,title:e});return this.root._closeFolders&&t.close(),t}load(e,t=!0){return e.controllers&&this.controllers.forEach(n=>{n instanceof ze||n._name in e.controllers&&n.load(e.controllers[n._name])}),t&&e.folders&&this.folders.forEach(n=>{n._title in e.folders&&n.load(e.folders[n._title])}),this}save(e=!0){let t={controllers:{},folders:{}};return this.controllers.forEach(n=>{if(!(n instanceof ze)){if(n._name in t.controllers)throw new Error(`Cannot save GUI with duplicate property "${n._name}"`);t.controllers[n._name]=n.save()}}),e&&this.folders.forEach(n=>{if(n._title in t.folders)throw new Error(`Cannot save GUI with duplicate folder "${n._title}"`);t.folders[n._title]=n.save()}),t}open(e=!0){return this._setClosed(!e),this.$title.setAttribute("aria-expanded",!this._closed),this.domElement.classList.toggle("lil-closed",this._closed),this}close(){return this.open(!1)}_setClosed(e){this._closed!==e&&(this._closed=e,this._callOnOpenClose(this))}show(e=!0){return this._hidden=!e,this.domElement.style.display=this._hidden?"none":"",this}hide(){return this.show(!1)}openAnimated(e=!0){return this._setClosed(!e),this.$title.setAttribute("aria-expanded",!this._closed),requestAnimationFrame(()=>{let t=this.$children.clientHeight;this.$children.style.height=t+"px",this.domElement.classList.add("lil-transition");let n=o=>{o.target===this.$children&&(this.$children.style.height="",this.domElement.classList.remove("lil-transition"),this.$children.removeEventListener("transitionend",n))};this.$children.addEventListener("transitionend",n);let s=e?this.$children.scrollHeight:0;this.domElement.classList.toggle("lil-closed",!e),requestAnimationFrame(()=>{this.$children.style.height=s+"px"})}),this}title(e){return this._title=e,this.$title.textContent=e,this}reset(e=!0){return(e?this.controllersRecursive():this.controllers).forEach(n=>n.reset()),this}onChange(e){return this._onChange=e,this}_callOnChange(e){this.parent&&this.parent._callOnChange(e),this._onChange!==void 0&&this._onChange.call(this,{object:e.object,property:e.property,value:e.getValue(),controller:e})}onFinishChange(e){return this._onFinishChange=e,this}_callOnFinishChange(e){this.parent&&this.parent._callOnFinishChange(e),this._onFinishChange!==void 0&&this._onFinishChange.call(this,{object:e.object,property:e.property,value:e.getValue(),controller:e})}onOpenClose(e){return this._onOpenClose=e,this}_callOnOpenClose(e){this.parent&&this.parent._callOnOpenClose(e),this._onOpenClose!==void 0&&this._onOpenClose.call(this,e)}destroy(){this.parent&&(this.parent.children.splice(this.parent.children.indexOf(this),1),this.parent.folders.splice(this.parent.folders.indexOf(this),1)),this.domElement.parentElement&&this.domElement.parentElement.removeChild(this.domElement),Array.from(this.children).forEach(e=>e.destroy())}controllersRecursive(){let e=Array.from(this.controllers);return this.folders.forEach(t=>{e=e.concat(t.controllersRecursive())}),e}foldersRecursive(){let e=Array.from(this.folders);return this.folders.forEach(t=>{e=e.concat(t.foldersRecursive())}),e}};var qt=Math.sqrt(3),Ut=Math.sqrt(5),vi=.5*(qt-1),Ci=(3-qt)/6,Xn=1/3,ee=1/6,Si=(Ut-1)/4,Ai=(5-Ut)/20,bt=i=>Math.floor(i)|0;var wt=new Float64Array([1,1,0,-1,1,0,1,-1,0,-1,-1,0,1,0,1,-1,0,1,1,0,-1,-1,0,-1,0,1,1,0,-1,1,0,1,-1,0,-1,-1]);function Gt(i=Math.random){let e=Wn(i),t=new Float64Array(e).map(o=>wt[o%12*3]),n=new Float64Array(e).map(o=>wt[o%12*3+1]),s=new Float64Array(e).map(o=>wt[o%12*3+2]);return function(r,l,c){let d,h,u,m,p=(r+l+c)*Xn,g=bt(r+p),x=bt(l+p),v=bt(c+p),b=(g+x+v)*ee,w=g-b,_=x-b,D=v-b,O=r-w,X=l-_,P=c-D,W,F,Z,G,L,ie;O>=X?X>=P?(W=1,F=0,Z=0,G=1,L=1,ie=0):O>=P?(W=1,F=0,Z=0,G=1,L=0,ie=1):(W=0,F=0,Z=1,G=1,L=0,ie=1):X<P?(W=0,F=0,Z=1,G=0,L=1,ie=1):O<P?(W=0,F=1,Z=0,G=0,L=1,ie=1):(W=0,F=1,Z=0,G=1,L=1,ie=0);let q=O-W+ee,z=X-F+ee,B=P-Z+ee,T=O-G+2*ee,R=X-L+2*ee,se=P-ie+2*ee,me=O-1+3*ee,re=X-1+3*ee,Xe=P-1+3*ee,ve=g&255,Fe=x&255,Ce=v&255,oe=.6-O*O-X*X-P*P;if(oe<0)d=0;else{let $=ve+e[Fe+e[Ce]];oe*=oe,d=oe*oe*(t[$]*O+n[$]*X+s[$]*P)}let Se=.6-q*q-z*z-B*B;if(Se<0)h=0;else{let $=ve+W+e[Fe+F+e[Ce+Z]];Se*=Se,h=Se*Se*(t[$]*q+n[$]*z+s[$]*B)}let pe=.6-T*T-R*R-se*se;if(pe<0)u=0;else{let $=ve+G+e[Fe+L+e[Ce+ie]];pe*=pe,u=pe*pe*(t[$]*T+n[$]*R+s[$]*se)}let ae=.6-me*me-re*re-Xe*Xe;if(ae<0)m=0;else{let $=ve+1+e[Fe+1+e[Ce+1]];ae*=ae,m=ae*ae*(t[$]*me+n[$]*re+s[$]*Xe)}return 32*(d+h+u+m)}}function Wn(i){let t=new Uint8Array(512);for(let n=0;n<512/2;n++)t[n]=n;for(let n=0;n<512/2-1;n++){let s=n+~~(i()*(256-n)),o=t[n];t[n]=t[s],t[s]=o}for(let n=256;n<512;n++)t[n]=t[n-256];return t}var a=class i{x;y;z;constructor(e,t,n){this.x=e,this.y=t,this.z=n}add(e){return new i(this.x+e.x,this.y+e.y,this.z+e.z)}sub(e){return new i(this.x-e.x,this.y-e.y,this.z-e.z)}len(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}normalize(){return this.scale(1/this.len())}scale(e){return new i(this.x*e,this.y*e,this.z*e)}},y=class i{x;y;constructor(e,t){this.x=e,this.y=t}add(e){return new i(this.x+e.x,this.y+e.y)}sub(e){return new i(this.x-e.x,this.y-e.y)}scale(e){return new i(this.x*e,this.y*e)}};var yt=.63,Zn=.633,xt=1337,qn=Gt(()=>(xt=xt*1664525+1013904223>>>0,xt/4294967296));function le(i,e,t){return qn(i*yt,e*yt,t*yt)*Zn}function Me(i){return new a(le(i.x,i.y,i.z),le(i.x+31.416,i.y+47.853,i.z+12.793),le(i.x+93.989,i.y+17.231,i.z+68.452))}var He=class{constructor(e){this.points=e;this.cameraSpace=e.map(()=>new a(0,0,0))}points;cameraSpace;translate(e){this.points=this.points.map(t=>t.add(e))}trace(e,t,n){if(this.points.length<3)return!1;this.points.forEach((l,c)=>t.toCameraSpace(l,this.cameraSpace[c]));let s=t.clipPolygonToNear(this.cameraSpace);if(s.length<3)return!1;let o=s.map(l=>t.toScreen(l)),r=n?n(o):o;e.beginPath(),e.moveTo(r[0].x,r[0].y);for(let l=1;l<r.length;l++)e.lineTo(r[l].x,r[l].y);return e.closePath(),!0}};var A=class{ls;constructor(e,t,n,s={}){switch(n){case 0:this.ls=new U([t.add(new a(-e.x/2,-e.y/2,0)),t.add(new a(-e.x/2,e.y/2,0)),t.add(new a(e.x/2,e.y/2,0)),t.add(new a(e.x/2,-e.y/2,0))],s);break;case 1:this.ls=new U([t.add(new a(-e.x/2,0,-e.y/2)),t.add(new a(-e.x/2,0,e.y/2)),t.add(new a(e.x/2,0,e.y/2)),t.add(new a(e.x/2,0,-e.y/2))],s);break;case 2:this.ls=new U([t.add(new a(0,-e.x/2,-e.y/2)),t.add(new a(0,-e.x/2,e.y/2)),t.add(new a(0,e.x/2,e.y/2)),t.add(new a(0,e.x/2,-e.y/2))],s);break;default:throw new Error("unkown cube face")}}translate(e){this.ls.translate(e)}render(e){this.ls.render(e)}mask(e){this.ls.mask(e)}},ce=class{ls;constructor(e,t,n,s={},o=32){let r=Array.from({length:o},(l,c)=>{let d=c/o*Math.PI*2,h=Math.cos(d)*e,u=Math.sin(d)*e;switch(n){case 0:return t.add(new a(h,u,0));case 1:return t.add(new a(h,0,u));case 2:return t.add(new a(0,h,u))}});this.ls=new U(r,s)}translate(e){this.ls.translate(e)}render(e){this.ls.render(e)}mask(e){this.ls.mask(e)}},C=class{sqaures;constructor(e,t,n,s,o){let r=e.scale(.5);this.sqaures=[new A(new y(e.x,e.y),t.add(new a(0,0,r.z)),0,{fill:n,maxLayers:s,fade:o,normal:new a(0,0,1)}),new A(new y(e.x,e.y),t.add(new a(0,0,-r.z)),0,{fill:n,maxLayers:s,fade:o,normal:new a(0,0,-1)}),new A(new y(e.y,e.z),t.add(new a(-r.x,0,0)),2,{fill:n,maxLayers:s,fade:o,normal:new a(-1,0,0)}),new A(new y(e.y,e.z),t.add(new a(r.x,0,0)),2,{fill:n,maxLayers:s,fade:o,normal:new a(1,0,0)}),new A(new y(e.x,e.z),t.add(new a(0,r.y,0)),1,{fill:n,maxLayers:s,fade:o,normal:new a(0,1,0)}),new A(new y(e.x,e.z),t.add(new a(0,-r.y,0)),1,{fill:n,maxLayers:s,fade:o,normal:new a(0,-1,0)})]}translate(e){this.sqaures.forEach(t=>t.translate(e))}render(e){this.sqaures.forEach(t=>t.render(e))}mask(e){this.sqaures.forEach(t=>t.mask(e))}},M=class{items;constructor(...e){this.items=e}translate(e){this.items.forEach(t=>t.translate(e))}render(e){this.items.forEach(t=>t.render(e))}mask(e){this.items.forEach(t=>t.mask(e))}};var be={basePush:.05,push:.35,spread:.4};function en(i){return .5+(i()-.5)*be.spread}function Bt(i,e,t,n,s){let o=[...i],r=!1;do{let l=new Array;r=!1;for(let c=1;c<=o.length;c++){let d=o[c%o.length],h=o[c-1],u=d.sub(h);l.push(h);let m=u.len();if(m>e){r=!0;let p=u.scale(en(s)).add(h),g=Me(p.scale(2).add(t)).scale(m*n);l.push(p.add(g))}}o=[...l]}while(r);return o}var j={baseLength:64,length:8,noiseSize:32,weld:!0,weldAngle:5,weldDistance:2};function Un(i,e){let t=(o,r)=>Math.hypot(r.x-o.x,r.y-o.y)<e,n=[];for(let o of i){let r=n[n.length-1];r&&t(r[0],o)?r.push(o):n.push([o])}if(n.length>1&&t(n[n.length-1][0],n[0][0])&&n[0].push(...n.pop()),n.length<3||n.length===i.length)return!1;let s=n.map(o=>o.reduce((r,l)=>r.add(l),new y(0,0)).scale(1/o.length));return i.splice(0,i.length,...s),!0}function Gn(i,e){let t=i.length;for(let n=0;n<t&&t>3;n++){let s=i[n].sub(i[(n+t-1)%t]),o=i[(n+1)%t].sub(i[n]),r=Math.hypot(s.x,s.y)*Math.hypot(o.x,o.y);if(r===0)continue;let l=Math.max(-1,Math.min(1,(s.x*o.x+s.y*o.y)/r));if(Math.acos(l)*180/Math.PI<e)return i.splice(n,1),!0}return!1}function Bn(i){let{weldAngle:e,weldDistance:t}=j,n=[...i];for(;Gn(n,e)||Un(n,t););return n}function Kt(i,e,t,n,s){let o=i,r=!1;do{let l=new Array;r=!1;for(let c=1;c<=o.length;c++){let d=o[c-1],h=o[c%o.length].sub(d);l.push(d);let u=Math.hypot(h.x,h.y);if(u>e){r=!0;let m=h.scale(en(s)).add(d),p=Me(new a(m.x,m.y,0).scale(1/j.noiseSize).add(t)).scale(u*n);l.push(m.add(new y(p.x,p.y)))}}o=l}while(r);return o}function Jt(i,e,t){let n=parseInt(i.slice(1,7),16),s=(d,h)=>Math.max(0,Math.min(255,Math.round(d*(1+e)+h))),o=s(n>>16&255,t),r=s(n>>8&255,0),l=s(n&255,-t);return"#"+(o<<16|r<<8|l).toString(16).padStart(6,"0")+i.slice(7)}function I(i){let e=i>>>0;return()=>(e=e*1664525+1013904223>>>0,e/4294967296)}function Kn(i){let e=i[0],t=i[1].sub(e).normalize(),n=i[i.length-1].sub(e),s=n.sub(t.scale(n.dot(t))).normalize(),o=i.map(u=>u.sub(e).dot(t)),r=i.map(u=>u.sub(e).dot(s)),[l,c]=[Math.min(...o),Math.max(...o)],[d,h]=[Math.min(...r),Math.max(...r)];return{origin:e.add(t.scale(l)).add(s.scale(d)),u:t.scale(c-l),v:s.scale(h-d)}}function Jn({origin:i,u:e,v:t},n,s,o,r){let l=new Array,c=r()-.5;for(let d=0;d<n;d++){let h=s()*1.2-.1,u=s()*1.2-.1;l.push({center:i.add(e.scale(h)).add(t.scale(u)),size:(.5+o())/1.04,angle:o()*Math.PI*2,stamp:Math.floor(o()*_t),layerJitter:c,strokeJitter:r()-.5,strokeFlip:r()<.5})}return l}var Mt=["circles","brush","stroke"],Ie={type:"circles"},te={coverage:.55,streak:.7,layerSpread:10,spread:15,align:!0};function tn(){$e=void 0}var _t=4,fe=128,At=3.6,nn=1.2,Ye,$e;function Qn(i,e,t){let n=Math.pow(Math.sin(Math.PI*i),.35),s=Me(new a(i*4,e*5.3,t*2.9+11)).x;return n*(.8+.2*Math.max(-1,Math.min(1,s)))}function ei(){if($e)return $e;$e=[];let i=fe*2,e=Math.round(i*nn/At);for(let t=0;t<_t;t++){let n=document.createElement("canvas");n.width=i,n.height=e;let s=n.getContext("2d"),o=s.createImageData(i,e),r=I(t*7121+29);for(let l=0;l<e;l++)for(let c=0;c<i;c++){let d=(c+.5)/i,h=(l+.5)/e*2-1,u=Qn(d,Math.sign(h),t),m=u>.15?Math.abs(h)/u:2,p=Math.max(0,Math.min(1,(1-m)/.2)),g=Me(new a(d*.6,h*9,t*5.1)).x,x=1-te.streak*(.5-.5*Math.max(-1,Math.min(1,g))),v=Math.max(0,d-.55)*2.2,b=r()<v*(.6-.5*g)?0:1,w=.8+.2*r();o.data[(l*i+c)*4+3]=Math.round(255*p*x*b*w)}s.putImageData(o,0,0),$e.push(n)}return $e}function ti(){if(Ye)return Ye;Ye=[];for(let i=0;i<_t;i++){let e=document.createElement("canvas");e.width=e.height=fe;let t=e.getContext("2d"),n=t.createImageData(fe,fe),s=I(i*4099+17),o=fe/2;for(let r=0;r<fe;r++)for(let l=0;l<fe;l++){let c=(l+.5-o)/o,d=(r+.5-o)/o,h=Math.atan2(d,c),u=Me(new a(Math.cos(h)*1.5,Math.sin(h)*1.5,i*3.7)).x,m=.88+.12*Math.max(-1,Math.min(1,u)),p=Math.hypot(c,d)/m,g=Math.max(0,Math.min(1,(1-p)/.25)),x=p>.6&&s()<(p-.6)*1.2?0:1,v=.8+.2*s();n.data[(r*fe+l)*4+3]=Math.round(255*g*x*v)}t.putImageData(n,0,0),Ye.push(e)}return Ye}var vt=[69,70,90];function Qt(i,e){let t=parseInt(i.slice(1,7),16),n=i.length>7?parseInt(i.slice(7,9),16):255,s=1-e,o=(u,m)=>Math.round(u+(m-u)*s),r=o(t>>16&255,vt[0]),l=o(t>>8&255,vt[1]),c=o(t&255,vt[2]),d=Math.min(255,Math.round(n*(1+.6*s)));return"#"+(r<<16|l<<8|c).toString(16).padStart(6,"0")+d.toString(16).padStart(2,"0")}function Ct(i,e){let t=i.length>7?parseInt(i.slice(7,9),16):255,n=Math.max(0,Math.min(255,Math.round(t*e)));return i.slice(0,7)+n.toString(16).padStart(2,"0")}var we=25,Et="#7e6c5f0a",ni=1.8,ii=35,si=.7;function St(i,e){let t=parseInt(i.slice(1,7),16),n=i.length>7?parseInt(i.slice(7,9),16):255;return`rgba(${t>>16&255}, ${t>>8&255}, ${t&255}, ${n/255*e})`}var U=class{layers=[];radius;fill;normal;light;fade;opacity;anchor;center;bound=0;outline;faceSeed;axis;constructor(e,t={}){this.outline=new He(e),this.fill=t.fill??Et,this.normal=t.normal,this.light=t.light??!1,this.fade=t.fade,this.opacity=t.fade?(t.fade.start+t.fade.end)/2:1,this.anchor=e[0],this.center=e.reduce((m,p)=>m.add(p),new a(0,0,0)).scale(1/e.length);let n=e[0],s=Math.floor((n.x*73.1+n.y*191.7+n.z*37.3)*1e3);this.faceSeed=s;let o=Bt(e,.5,new a(.53,.21,.77),be.basePush,I(s)),r=Kn(e);this.axis=(r.u.len()>=r.v.len()?r.u:r.v).normalize();let l=r.u.len(),c=r.v.len();this.radius=Math.min(.25,.5*Math.min(l,c)+.02);let h=Math.max(4,Math.round(.92*l*c*1.44/(Math.PI*this.radius**2))),u=Math.min(t.maxLayers??we,we);for(let m=0;m<u;m++){let p=new a(m*7.13+.37,m*3.71+.59,m*5.29+.83),g=Bt(o,.06,p,be.push,I(s^m*7919+1)),x=Me(e[0].add(p)),v=Jn(r,h,I(s^m*9973),I(s^m*6151+3),I(s^m*3301+5));for(let b of g)this.bound=Math.max(this.bound,b.sub(this.center).len());for(let b of v)this.bound=Math.max(this.bound,b.center.sub(this.center).len()+this.radius*b.size*At/2);this.layers.push({strip:new He(g),seed:p,circles:v,lightness:x.x*.3,warmth:x.y*30})}}culled(e){return this.facesAway(e)||!e.sees(this.center,this.bound)}facesAway(e){return this.normal?this.normal.dot(this.anchor.sub(e.position))>=0:!1}render(e){let t=this.layers[e.layer];if(!t||this.light!==e.light||this.culled(e.camera))return;let{canvas:n,camera:s,sun:o}=e,r=e.visibility(this.center),{world:l,screen:c}=this.wobbleFor(e),d=e.rough||!l?this.outline:t.strip,h=c&&!e.rough?g=>this.wobbleScreen(g,e.layer):void 0;if(r<=0||!d.trace(n,s,h))return;if(this.light){n.fillStyle=Ct(this.fill,r*this.opacity),n.fill();return}let u=this.normal?o.intensity(this.normal):1,m=Math.min(ii,Math.max(0,this.center.y)*ni);if(e.rough){n.fillStyle=Jt(this.stacked(Qt(this.fill,u),r*this.opacity),0,-m),n.fill();return}let p=Jt(Ct(Qt(this.fill,u),r),t.lightness,t.warmth-m);n.fillStyle=this.fade?this.gradient(n,s,p):p,n.fill()}wobbleFor(e){let{wobble:t,camera:n,layer:s}=e;if(!t.blend)return t;let o=new a(0,0,0);n.toCameraSpace(this.center,o);let r=Math.max(0,Math.min(1,(o.z-t.blendNear)/(t.blendFar-t.blendNear))),l=(s+.5)*.618034%1<r;return{world:!l,screen:l}}wobbleScreen(e,t){let{seed:n}=this.layers[t],s=Kt(j.weld?Bn(e):e,j.baseLength,new a(.53,.21,.77),be.basePush,I(this.faceSeed));return Kt(s,j.length,n,be.push,I(this.faceSeed^t*7919+1))}gradient(e,t,n){let{from:s,to:o,start:r,end:l}=this.fade,c=new a(0,0,0),d=new a(0,0,0);if(t.toCameraSpace(s,c),t.toCameraSpace(o,d),c.z<t.near||d.z<t.near)return St(n,this.opacity);let h=t.toScreen(c),u=t.toScreen(d),m=e.createLinearGradient(h.x,h.y,u.x,u.y);return m.addColorStop(0,St(n,r)),m.addColorStop(1,St(n,l)),m}stacked(e,t){let n=parseInt(e.slice(1,7),16),s=((n>>16&255)+(n>>8&255)+(n&255))/765,o=parseInt(e.slice(7,9),16)/255*t,r=this.layers.length*si,l=1-s;if(l<=0)return Ct(e,t);let c=(1-Math.pow(1-o*l,r))/l,d=Math.round(Math.min(1,c)*255);return e.slice(0,7)+d.toString(16).padStart(2,"0")}screenAngle(e,t){let n=new a(0,0,0),s=new a(0,0,0);if(e.toCameraSpace(this.center,n),e.toCameraSpace(this.center.add(t.scale(this.radius)),s),n.z<e.near||s.z<e.near)return 0;let o=e.toScreen(n),r=e.toScreen(s);return Math.atan2(r.y-o.y,r.x-o.x)}mask({canvas:e,camera:t,layer:n,visibility:s}){let o=this.layers[n];if(!o||this.light||this.culled(t)||s(this.center)<=0)return;let r=new a(0,0,0),{type:l}=Ie,c=l==="brush"?ti():l==="stroke"?ei():void 0,d=l==="stroke"?this.screenAngle(t,this.axis):0,h=l==="stroke"?Math.min(o.circles.length,Math.round(o.circles.length*te.coverage/.92)):o.circles.length,u=Math.PI/180;for(let m of o.circles.slice(0,h)){if(t.toCameraSpace(m.center,r),r.z<t.near)continue;let p=c?this.radius*m.size:this.radius,g=t.toScreen(r),v=t.toScreen(new a(r.x+p,r.y,r.z)).x-g.x;if(c){if(e.save(),e.translate(g.x,g.y),l==="stroke"){let b=v*At/2,w=v*nn/2;e.rotate(te.align?d+m.layerJitter*te.layerSpread*2*u+m.strokeJitter*te.spread*2*u+(m.strokeFlip?Math.PI:0):m.angle),e.drawImage(c[m.stamp],-b,-w,2*b,2*w)}else e.rotate(m.angle),e.drawImage(c[m.stamp],-v,-v,2*v,2*v);e.restore();continue}e.moveTo(g.x+v,g.y),e.arc(g.x,g.y,v,0,Math.PI*2)}}translate(e){this.anchor=this.anchor.add(e),this.center=this.center.add(e),this.outline.translate(e),this.fade&&(this.fade={...this.fade,from:this.fade.from.add(e),to:this.fade.to.add(e)});for(let t of this.layers)t.strip.translate(e),t.circles=t.circles.map(n=>({...n,center:n.center.add(e)}))}};var Ue=class{position;yaw;pitch;fov;near;screen;constructor(e,t){this.position=t,this.yaw=0,this.pitch=-.4,this.fov=50*Math.PI/180,this.near=.05,this.screen=e}rotation={yaw:NaN,pitch:NaN,cosYaw:0,sinYaw:0,cosPitch:0,sinPitch:0};rotate(){let e=this.rotation;return(e.yaw!==this.yaw||e.pitch!==this.pitch)&&(e.yaw=this.yaw,e.pitch=this.pitch,e.cosYaw=Math.cos(this.yaw),e.sinYaw=Math.sin(this.yaw),e.cosPitch=Math.cos(this.pitch),e.sinPitch=Math.sin(this.pitch)),e}toCameraSpace(e,t){let n=e.x-this.position.x,s=e.y-this.position.y,o=e.z-this.position.z,{cosYaw:r,sinYaw:l,cosPitch:c,sinPitch:d}=this.rotate(),h=r*n-l*o,u=l*n+r*o;t.x=h,t.y=c*s-d*u,t.z=d*s+c*u}sphereCenter=new a(0,0,0);sees(e,t){let n=this.sphereCenter;if(this.toCameraSpace(e,n),n.z<this.near-t)return!1;let s=Math.tan(this.fov/2),o=s*this.screen.x/this.screen.y,r=t*Math.hypot(1,o),l=t*Math.hypot(1,s);return Math.abs(n.x)-n.z*o<=r&&Math.abs(n.y)-n.z*s<=l}toScreen(e){let t=this.screen.y/2/Math.tan(this.fov/2);return new y(this.screen.x/2+t*e.x/e.z,this.screen.y/2-t*e.y/e.z)}clipToNear(e,t){let n=(this.near-e.z)/(t.z-e.z);return new a(e.x+n*(t.x-e.x),e.y+n*(t.y-e.y),this.near)}clipPolygonToNear(e){let t=[];for(let n=0;n<e.length;n++){let s=e[n],o=e[(n+1)%e.length],r=s.z>=this.near,l=o.z>=this.near;r&&t.push(s),r&&!l&&t.push(this.clipToNear(o,s)),!r&&l&&t.push(this.clipToNear(s,o))}return t}};function Ge(i,e,t){let n=new Array,s=i.y/e,o=new a(i.x,i.y/e,i.z);for(let r=0;r<e;r++){n.push(new C(o,new a(0,s*r,0)));let l=t.includes(r);n.push(new A(new y(i.x*.7,s*.7),new a(0,s*r,-i.z/2-.01),0,{fill:l?"#f0c860c0":"#4a4d5c12",normal:new a(0,0,-1),light:l}))}return new M(...n)}function ri(i,e,t,n,s,o,r){let l=e.sub(i),c=i.add(l.scale(.5));if(l.y==0)return new C(new a(l.x,n,t),new a(c.x,0,c.y),s,o,r);let d=l.scale(.5),h=d.x+t/2,u=d.x/2-t/4;return new M(new C(new a(h,n,t),new a(c.x-u,0,i.y),s,o,r),new C(new a(h,n,t),new a(c.x+u,0,e.y),s,o,r),new C(new a(t,n,Math.abs(l.y)-t),new a(c.x,0,c.y),s,o,r))}function kt(i,e,t){let{amplitude:n,subDivisions:s=2,turns:o=1,phase:r=0,pinch:l=!1}=t,c=1/(s+1),d=e.sub(i).scale(c),h=[i];for(let u=0;u<s;u++){let m=(u+1)*c,p=l?Math.sin(m*Math.PI):1,g=Math.sin(m*Math.PI*2*o+r)*p;h.push(i.add(d.scale(u+1)).add(new y(0,g*n)))}return h.push(e),h}function he(i,e,t,n,s){let{fadeOut:o=!1,fadeIn:r=!1}=s,l=s.fill??Et,c=kt(i,e,s),d=c.length-1,h=m=>o?1-m:r?m:1,u=new Array;for(let m=1;m<c.length;m++){let p=c[m-1],g=c[m],x=r||o?{from:new a(p.x,0,p.y),to:new a(g.x,0,g.y),start:h((m-1)/d),end:h(m/d)}:void 0;u.push(ri(p,g,t,n,l,s.maxLayers,x))}return new M(...u)}function sn(i,e){let t=new a(.45,.18,.9),n=new a(.4,.14,.5);return new M(new C(t,i.add(new a(0,t.y/2,0)),e),new C(n,i.add(new a(0,t.y+n.y/2,-.05)),e))}function rn(i,e,t=1){let n=new a(.24,.16,.22),s=new a(.24,.2,.04);return new M(new C(n,i.add(new a(0,n.y/2,0)),e),new C(s,i.add(new a(0,n.y+s.y/2,t*(n.z-s.z)/2)),e))}function on(i,e,t){let n=new Array,s=new y(.1,.1),o=i.y/e;for(let r=0;r<e;r++){n.push(new C(new a(i.x,t,i.z),new a(0,o*r,0)));let l=new a(.1,o-t,.1),c=o*r+l.y/2+t/2;{let h=o*r+.2;n.push(new C(new a(i.x,.4,l.z),new a(0,h,-i.z/2+s.y/2))),n.push(new C(new a(i.x,.4,l.z),new a(0,h,i.z/2-s.y/2))),n.push(new C(new a(l.z,.4,i.z),new a(-i.x/2+s.x/2,h,0))),n.push(new C(new a(l.z,.4,i.z),new a(i.x/2-s.x/2,h,0)))}r<e-1&&(n.push(new C(l,new a(-i.x/2+s.x/2,c,-i.z/2+s.y/2))),n.push(new C(l,new a(-i.x/2+s.x/2,c,i.z/2-s.y/2))),n.push(new C(l,new a(i.x/2-s.x/2,c,-i.z/2+s.y/2))),n.push(new C(l,new a(i.x/2-s.x/2,c,i.z/2-s.y/2))))}return new M(...n)}var oi=12,an=3;function Be(i,e,t,n,s,o,r,l=1){let c=I(r),d=s.subDivisions??2;return new M(...Array.from({length:oi},()=>{let h=he(i,e,t,n,{...s,amplitude:s.amplitude*(.5+c()*.9),subDivisions:Math.max(1,d+Math.floor(c()*5)-1),phase:(c()*2-1)*l,pinch:!0,maxLayers:1});return h.translate(new a(0,o,0)),h}))}function ln(){let r=on(new a(8,16,6),18,.1);r.translate(new a(-1.5,0,0));let l=16/18,c="#4f7a7a14",d="#8a6a7a14",h="#a08a4a14",u=2.4,m=[[0,-2.5,-1,c],[1,1,1,h],[3,-.5,-1,d],[4,2.5,1,c],[6,3,-1,d],[8,-1.5,1,h],[11,.5,-1,c],[14,-3,1,d]],p=new M(...m.map(([E,K,H,J])=>sn(new a(-1.5+K,l*E+.1/2,H*u),J))),g=10,x=new y(8/2+-1.5,-3),v=new y(8/2+-1.5+g,0),b=l*6,w="#3d7a7a18",_=.08,D=.01,O=[{floor:1,startZ:2,amplitude:2,subDivisions:4,turns:.5,phase:0},{floor:3,startZ:-1.5,amplitude:1.5,subDivisions:5,turns:1.5,phase:1.2},{floor:6,startZ:x.y,amplitude:3,subDivisions:2,turns:1,phase:0},{floor:11,startZ:1,amplitude:2.5,subDivisions:3,turns:.75,phase:-.8},{floor:14,startZ:-2,amplitude:1.2,subDivisions:6,turns:2,phase:.5}],X=new M(...O.flatMap(({floor:E,startZ:K,...H},J)=>{let Ae=new y(x.x,K),Pe=l*E+.1/2+D/2,We={...H,fill:w},Ze=he(Ae,v,_,D,We);Ze.translate(new a(0,Pe,0));let V=he(Ae,v,.5,.1,{...H,fadeIn:!0});return V.translate(new a(0,l*E,0)),[V,Ze,Be(Ae,v,_,D,We,Pe,101+J)]})),P=8,W=46,F=new y(.5,.5),Z=Ge(new a(F.x,l*W,F.y),W,[...O.map(E=>E.floor),P+1]);Z.translate(new a(8/2+-1.5+g-F.x/2,l/2,F.y));let G=l*P,L=8/2+-1.5+g-F.x/2,q=L+16,z=F.y,B=.8,T=.6,R=G+l,se=new y(L-F.x/2,0),me=new y(q,z),re={amplitude:2,subDivisions:6,turns:1.5},ve=he(se,me,.5,.1,{...re,fadeIn:!0});ve.translate(new a(0,R+.1/2,0));let Fe=z+re.amplitude+.85,Ce=kt(se,me,re).map(E=>E.y),oe=Fe+.45,Se=oe-Math.max(...Ce),pe=Math.min(...Ce)-Se,ae=L+F.x/2+T/2,$=q-T,jt=[{z:pe,seed:303,facing:-1},{z:oe,seed:403,facing:1}].map(E=>{let K=I(E.seed),H=new Array;for(let J=ae+K()*1.5;J<=$;J+=1.6+K()*2.6)H.push(J);return{...E,xs:H}}),Mn=new M(...jt.flatMap(({z:E,xs:K})=>K.map(H=>new A(new y(T,B),new a(H,R+B/2,E),0,{fill:"#98624710",maxLayers:Math.round(an+(we-an)*(H-ae)/($-ae))})))),_n=1.5,En=new M(...[-3,-2,-1,0,1,2,3].map(E=>z+E*_n).filter(E=>Math.abs(E-z)+T/2<Math.min(z-pe,oe-z)).map(E=>new A(new y(B,T),new a(q,R+B/2,E),2,{fill:"#98624710"})),new A(new y(B,T),new a(q-.01,R+B/2,z),2,{fill:"#4a30280c"}),new ce(T,new a(q,R+.1+.005,z),1,{fill:"#00000006",normal:new a(0,1,0)},8)),Nt=he(se,me,_,D,{...re,fill:w});Nt.translate(new a(0,R+.1+D/2,0));let Vn=Be(se,me,_,D,{...re,fill:w},R+.1+D/2,202,Math.PI),Xt=.32,ct="#b4aab208",kn=3*Xt+.24,Fn=.15,$n=L+F.x/2,In=q-.3,Wt=[[{missing:1,color:ct},{missing:3,color:ct}],[{missing:2,color:d},{missing:0,color:ct}]],Ln=new M(...jt.flatMap(({z:E,xs:K,facing:H},J)=>{let Ae=[$n,...K.flatMap(V=>[V-T/2,V+T/2]),In],Pe=new Array;for(let V=0;V<Ae.length;V+=2)Pe.push({from:Ae[V],to:Ae[V+1]});let We=Pe.filter(({from:V,to:Q})=>Q-V>=kn+2*Fn).sort((V,Q)=>Q.to-Q.from-(V.to-V.from)).slice(0,Wt[J].length).map(({from:V,to:Q})=>(V+Q)/2).sort((V,Q)=>V-Q),Ze=E-H*.45;return We.flatMap((V,Q)=>{let{missing:On,color:Rn}=Wt[J][Q];return[0,1,2,3].filter(ht=>ht!==On).map(ht=>rn(new a(V+(ht-1.5)*Xt,R,Ze),Rn,H))})})),Dn=[new a(x.x,b,x.y),new a(L,b,v.y),new a(L,R,se.y),new a(q,R,z)];return{objects:[r,p,X,Z,En,ve,Vn,Mn,Nt,Ln],route:Dn}}var Ft=16/18;function ai(){let i=I(7),e=.5;return Array.from({length:40},()=>{let t=30+Math.floor(i()*30),n=Array.from({length:1+Math.floor(i()*4)},()=>Math.floor(i()*t)),s=Ge(new a(e,Ft*t,e),t,n);return s.translate(new a(i()*14-7,Ft/2,i()*10)),s})}function li(){let i="#3d7a7a18",s=I(11);return Array.from({length:8},(o,r)=>{let l=r*Ft*1.5,c=new y(0,s()*2-1),d=new y(20,0),h={amplitude:3+s()*3,subDivisions:4+Math.floor(s()*6),turns:1+s()*2,phase:s()*2-1},u={...h,fill:i},m=l+.1/2+.01/2,p=he(c,d,.5,.1,{...h,fadeIn:!0});p.translate(new a(0,l,0));let g=he(c,d,.08,.01,u);g.translate(new a(0,m,0));let x=Be(c,d,.08,.01,u,m,101+r);return new M(p,g,x)})}function ci(){let i=new y(.6,.8),e=21,t=13,n=new y(1,1.2),s=["#98624710","#a07a5a10","#8a6a5a10","#a58a6a10","#7e5a4a10","#9a7a7a10"],o=I(13),r=new Array;for(let l=0;l<t;l++)for(let c=0;c<e;c++){let d=new a((c-(e-1)/2)*n.x,l*n.y+i.y/2,0),h=l===(t-1)/2&&c===(e-1)/2,u=h?s[0]:s[Math.floor(o()*s.length)],m=h||o()<.6?void 0:3+Math.floor(o()*15);r.push(new A(i,d,0,{fill:u,maxLayers:m})),h&&r.push(new A(i,d.add(new a(0,0,-.01)),0,{fill:"#4a30280c"}))}return r}function hi(){let i=new a(0,1,0);return[new C(new a(1,1,1),new a(0,.5,0)),new A(new y(1,1),new a(1.5,.5,0),0,{normal:new a(0,0,-1)}),new A(new y(1,1),new a(3,0,0),1,{normal:i}),new ce(.5,new a(4.5,0,0),1,{normal:i}),new ce(.5,new a(6,0,0),1,{normal:i},8),new U([new a(7,0,-.5),new a(8,0,-.5),new a(7.5,0,.5)],{normal:i}),new A(new y(1,1),new a(9,.5,.01),0,{fill:"#4a4d5c20",normal:new a(0,0,-1)}),new A(new y(.6,.8),new a(9,.5,0),0,{fill:"#f0c860c0",normal:new a(0,0,-1),light:!0})]}var Ke={main:{build:()=>ln().objects,view:{position:new a(3,12,-25),yaw:0,pitch:-.4}},elevators:{build:ai,view:{position:new a(0,18,-20),yaw:0,pitch:.1}},paths:{build:li,view:{position:new a(10,9,-17),yaw:0,pitch:-.25}},doors:{build:ci,view:{position:new a(0,7.5,-15),yaw:0,pitch:0}},primitives:{build:hi,view:{position:new a(4.5,3.5,-9.5),yaw:0,pitch:-.35}}},$t=Object.keys(Ke);var Je=class{direction;ambient;constructor(e,t=.25){this.direction=e.normalize(),this.ambient=t}intensity(e){let t=Math.max(0,e.dot(this.direction)),n=e.y<0?0:this.ambient;return Math.min(1,t+n)}};var N=class{ele;layerCtx;constructor(){this.ele=document.createElement("canvas"),this.layerCtx=this.ele.getContext("2d")}resize(e,t,n){this.ele.width=e,this.ele.height=t,this.layerCtx.setTransform(n,0,0,n,0,0),this.rebuild(e,t,n)}render(e,t,n){n.globalCompositeOperation=this.composite(),n.drawImage(this.ele,0,0,e,t)}};var Qe=class extends N{constructor(t){super();this.wobble=t}wobble;blur=8;operation="screen";composite(){return this.operation}rebuild(){}draw(t,n,s,o,r){let l=this.layerCtx,c={canvas:l,camera:n,sun:s,layer:0,light:!0,rough:r,wobble:this.wobble,visibility:o};l.clearRect(0,0,n.screen.x,n.screen.y),l.filter=r?"none":`blur(${this.blur}px)`,t.forEach(d=>d.render(c)),l.filter="none"}};var et=class extends N{constructor(t){super();this.wobble=t}wobble;glaze=document.createElement("canvas");glazeCtx=this.glaze.getContext("2d");rough=document.createElement("canvas");roughCtx=this.rough.getContext("2d");maskCanvas=document.createElement("canvas");maskCtx=this.maskCanvas.getContext("2d");roughAlpha=0;composite(){return"multiply"}rebuild(t,n,s){for(let[o,r]of[[this.glaze,this.glazeCtx],[this.rough,this.roughCtx],[this.maskCanvas,this.maskCtx]])o.width=t,o.height=n,r.setTransform(s,0,0,s,0,0)}render(t,n,s){super.render(t,n,s),!(this.roughAlpha<=0)&&(s.globalAlpha=this.roughAlpha,s.drawImage(this.rough,0,0,t,n),s.globalAlpha=1)}clear(t,n){this.layerCtx.clearRect(0,0,t,n)}paintRough(t,n,s,o){let r=this.roughCtx,l={canvas:r,camera:n,sun:s,layer:0,light:!1,rough:!0,wobble:this.wobble,visibility:o};r.clearRect(0,0,n.screen.x,n.screen.y),t.forEach(c=>c.render(l))}addLayer(t,n,s,o,r){let l=this.glazeCtx,{x:c,y:d}=n.screen,h={canvas:l,camera:n,sun:s,layer:o,light:!1,rough:!1,wobble:this.wobble,visibility:r};l.clearRect(0,0,c,d),l.globalCompositeOperation="source-over",t.forEach(u=>u.render(h)),l.globalCompositeOperation="destination-in",Ie.type!=="circles"?(this.maskCtx.clearRect(0,0,c,d),t.forEach(u=>u.mask({...h,canvas:this.maskCtx})),l.drawImage(this.maskCanvas,0,0,c,d)):(l.beginPath(),t.forEach(u=>u.mask(h)),l.fillStyle="#000",l.fill()),this.layerCtx.globalCompositeOperation="multiply",this.layerCtx.drawImage(this.glaze,0,0,c,d)}};function It(i,e){return le(i*.4,e*.4,1.3)}var tt=class extends N{composite(){return"multiply"}rebuild(e,t,n){let s=new ImageData(e,t);for(let o=0;o<t;o++)for(let r=0;r<e;r++){let l=r/n,c=o/n,d=le(l*.03,c*.03,7.7),u=255*(1-.06*Math.max(0,Math.min(1,.5+.6*It(l,c)+.4*d))),m=(o*e+r)*4;s.data[m]=u,s.data[m+1]=u,s.data[m+2]=u,s.data[m+3]=255}this.layerCtx.putImageData(s,0,0)}};var nt=class extends N{constructor(t){super();this.background=t}background;composite(){return"source-over"}rebuild(t,n,s){this.grain(t,n,s),this.weave(t/s,n/s)}grain(t,n,s){let o=parseInt(this.background.slice(1,7),16),r=new ImageData(t,n);for(let l=0;l<n;l++)for(let c=0;c<t;c++){let d=Math.max(0,Math.min(1,.5+It(c/s,l/s))),h=(l*t+c)*4;r.data[h]=o>>16&255,r.data[h+1]=o>>8&255,r.data[h+2]=o&255,r.data[h+3]=255*.45*d**3}this.layerCtx.putImageData(r,0,0)}weave(t,n){let s=this.layerCtx;s.lineCap="round";let o=Math.hypot(t,n)/2,r=5,l=6;for(let c of[Math.PI/4,3*Math.PI/4]){let d=new y(Math.cos(c),Math.sin(c)),h=new y(-d.y,d.x),u=(p,g)=>le(p*.05,g*.05,c*7.1)*1.4,m=(p,g)=>{let x=t/2+h.x*p+d.x*g,v=n/2+h.y*p+d.y*g,b=u(x,v);return new y(x+h.x*b,v+h.y*b)};for(let p=-o;p<o;p+=r){s.strokeStyle=`rgba(255, 255, 255, ${(20+Math.random()*30)/255})`;for(let g=-o;g<o;g+=l){let x=m(p,g),v=m(p,g+l);Math.max(x.x,v.x)<-2||Math.min(x.x,v.x)>t+2||Math.max(x.y,v.y)<-2||Math.min(x.y,v.y)>n+2||(s.lineWidth=1+le(x.x*.08,x.y*.08,3.3+c)*.7,s.beginPath(),s.moveTo(x.x,x.y),s.lineTo(v.x,v.y),s.stroke())}}}}};var it=class extends N{edge="#a49ca8";composite(){return"multiply"}rebuild(e,t,n){let s=e/n,o=t/n,r=Math.hypot(s,o)/2,l=this.layerCtx.createRadialGradient(s/2,o/2,r*.35,s/2,o/2,r);l.addColorStop(0,"#ffffff"),l.addColorStop(1,this.edge),this.layerCtx.fillStyle=l,this.layerCtx.fillRect(0,0,s,o)}};function di(i,e,t){return Math.max(0,Math.min(1,1-(i-e)/(t-e)))}function cn(i,e,t){let n=new a(0,0,0);return s=>(i.toCameraSpace(s,n),di(n.z,e,t))}var Ee=document.getElementById("canvas"),ye=Ee.getContext("2d"),f=new Ue(new y(innerWidth,innerHeight),new a(3,12,-25)),S=new URLSearchParams(location.search),ue=new Je(new a(-.4,.7,-.6),S.get("shade")==="0"?1:void 0),Dt=S.get("circle"),Ot=S.get("square"),mn=Dt!==null||Ot!==null;for(let i of["basePush","push","spread"]){let e=S.get(i);e!==null&&(be[i]=Number(e))}for(let i of["weldAngle","weldDistance"]){let e=S.get(i);e!==null&&(j[i]=Number(e))}S.has("weld")&&(j.weld=S.get("weld")!=="0");S.has("align")&&(te.align=S.get("align")!=="0");for(let i of["coverage","streak","layerSpread","spread"]){let e=S.get(i);e!==null&&(te[i]=Number(e))}var hn=Mt.find(i=>i===S.get("mask"));hn&&(Ie.type=hn);var dn={fill:"#4a302810",normal:new a(0,1,0)};function ui(i){let e=[new a(-.9,0,-.9),new a(.9,0,-.9),new a(.9,0,.9),new a(-.9,0,.9)];return e.flatMap((t,n)=>{let s=e[(n+1)%e.length];return Array.from({length:i},(o,r)=>t.add(s.sub(t).scale(r/i)))})}function pn(){return Dt!==null?[new ce(1,new a(0,0,0),1,dn,Number(Dt))]:Ot!==null?[new U(ui(Number(Ot)),dn)]:S.has("cube")?[new C(new a(1.2,1.2,1.2),new a(0,.6,0),`#${S.get("cubeFill")??"7a5a4a14"}`),new A(new y(.6,.8),new a(0,.5,-.61),0,{fill:`#${S.get("glowFill")??"f0c860c0"}`,normal:new a(0,0,-1),light:!0})]:Ke[Rt.scene].build()}function gn(){let{position:i,yaw:e,pitch:t}=Ke[Rt.scene].view;f.position=i,f.yaw=e,f.pitch=t,Oe=pn()}var Rt={scene:$t.find(i=>i===S.get("scene"))??"main"},Oe=new Array;gn();if(mn){let i=Number(S.get("distance")??3.5),e=Number(S.get("tilt")??0);f.position=new a(0,i*Math.cos(e),-i*Math.sin(e)),f.pitch=e-Math.PI/2}var Le=S.get("view")?.split(",").map(Number);Le?.length===5&&(f.position=new a(Le[0],Le[1],Le[2]),f.yaw=Le[3],f.pitch=Le[4]);var rt=cn(f,5,35),Re={world:S.get("world")!=="0",screen:S.get("screen")==="1",blend:S.get("blend")==="1",blendNear:Number(S.get("blendNear")??3),blendFar:Number(S.get("blendFar")??8)},De=new et(Re),Ve=new Qe(Re),Lt=S.get("glowBlend");(Lt==="lighten"||Lt==="multiply")&&(Ve.operation=Lt);var je=new it,fn="#efe9dc",bn=new tt,ot=new nt(fn),mi=[De,Ve,je,bn,ot],_e={paint:!0,light:S.get("light")!=="0",vignette:!0,paper:!0,texture:!0},ke=!1;function wn(i){i.resize(Ee.width,Ee.height,window.devicePixelRatio||1),ke=!0}var Pt={background:fn,color:je.edge},ne=new qe({title:"Passes"});S.has("nogui")&&ne.hide();ne.add(Rt,"scene",$t).onChange(()=>{gn(),k=""});ne.addColor(Pt,"background").onChange(()=>ke=!0).onFinishChange(i=>{ot.background=i,wn(ot)});for(let i of["paint","light","paper","texture"])ne.add(_e,i).onChange(()=>ke=!0);var yn=ne.addFolder("Vignette");yn.add(_e,"vignette").name("enabled").onChange(()=>ke=!0);yn.addColor(Pt,"color").onChange(i=>{je.edge=i,wn(je)});var xe=Math.PI/180,at={azimuth:Math.round(Math.atan2(ue.direction.x,ue.direction.z)/xe),elevation:Math.round(Math.asin(ue.direction.y)/xe)};function xn(){let i=at.azimuth*xe,e=at.elevation*xe;ue.direction=new a(Math.cos(e)*Math.sin(i),Math.sin(e),Math.cos(e)*Math.cos(i)),k=""}var zt={get x(){return f.position.x},set x(i){f.position=new a(i,f.position.y,f.position.z)},get y(){return f.position.y},set y(i){f.position=new a(f.position.x,i,f.position.z)},get z(){return f.position.z},set z(i){f.position=new a(f.position.x,f.position.y,i)},get yaw(){return f.yaw/xe},set yaw(i){f.yaw=i*xe},get pitch(){return f.pitch/xe},set pitch(i){f.pitch=i*xe}},Tt=ne.addFolder("Camera");for(let i of["x","y","z"])Tt.add(zt,i).step(.01).listen();Tt.add(zt,"yaw",-360,360,.1).name("yaw (\xB0)").listen();Tt.add(zt,"pitch",-90,90,.1).name("pitch (\xB0)").listen();var Ne=ne.addFolder("Lighting");Ne.add(at,"azimuth",-180,180,1).name("sun azimuth").onFinishChange(xn);Ne.add(at,"elevation",-90,90,1).name("sun elevation").onFinishChange(xn);Ne.add(ue,"ambient",0,1,.01).name("sky light").onFinishChange(()=>k="");Ne.add(Ve,"blur",0,40,1).name("glow blur").onFinishChange(()=>k="");Ne.add(Ve,"operation",["screen","lighten","multiply"]).name("glow blend").onChange(()=>ke=!0);ne.add(Ie,"type",Mt).name("mask").onChange(()=>k="");var vn=ne.addFolder("Stroke");for(let[i,e,t,n]of[["coverage",.1,.92,.01],["streak",0,1,.05],["layerSpread",0,90,1],["spread",0,90,1]])vn.add(te,i,e,t,n).onFinishChange(()=>{i==="streak"&&tn(),k=""});vn.add(te,"align").onChange(()=>k="");var lt=ne.addFolder("Subdivision");for(let[i,e]of[["basePush",.3],["push",1],["spread",1]])lt.add(be,i,0,e,.01).onFinishChange(()=>{Oe=pn(),k=""});var Cn=lt.addFolder("Screen (px)");for(let[i,e,t]of[["baseLength",8,256],["length",2,64],["noiseSize",4,256]])Cn.add(j,i,e,t,1).onFinishChange(()=>k="");var Ht=Cn.addFolder("Weld");Ht.add(j,"weld").name("enabled").onChange(()=>k="");Ht.add(j,"weldAngle",0,90,1).name("angle").onFinishChange(()=>k="");Ht.add(j,"weldDistance",0,256,1).name("distance").onFinishChange(()=>k="");var Yt=lt.addFolder("Distance blend");Yt.add(Re,"blend").name("enabled").onChange(()=>k="");Yt.add(Re,"blendNear",0,40,.1).name("near").onFinishChange(()=>k="");Yt.add(Re,"blendFar",0,40,.1).name("far").onFinishChange(()=>k="");for(let i of["world","screen"])lt.add(Re,i).onChange(()=>k="");var pi=1,de=0,k="";function gi(){let i=f.position;return[i.x,i.y,i.z,f.yaw,f.pitch,f.screen.x,f.screen.y].join()}function fi(i,e){for(let t=i;t<e;t++)De.addLayer(Oe,f,ue,t,rt)}function bi(){let i=f.screen.x,e=f.screen.y,t=gi();if(t!==k)k=t,De.clear(i,e),De.paintRough(Oe,f,ue,rt),Ve.draw(Oe,f,ue,rt,!0),de=0;else if(de<we){de===0&&Ve.draw(Oe,f,ue,rt,!1);let n=de===0?pi:de+1;fi(de,n),de=n}else if(!ke)return;ke=!1,document.body.dataset.painted=String(de===we),De.roughAlpha=1-de/we,ye.fillStyle=Pt.background,ye.fillRect(0,0,i,e),_e.paint&&De.render(i,e,ye),_e.light&&Ve.render(i,e,ye),_e.vignette&&je.render(i,e,ye),_e.paper&&bn.render(i,e,ye),_e.texture&&ot.render(i,e,ye)}var Y=new Set;addEventListener("keydown",i=>Y.add(i.code));addEventListener("keyup",i=>Y.delete(i.code));addEventListener("blur",()=>Y.clear());var wi=4,st=1.5;function yi(i){let e=new a(Math.sin(f.yaw),0,Math.cos(f.yaw)),t=new a(Math.cos(f.yaw),0,-Math.sin(f.yaw)),n=new a(0,0,0);Y.has("KeyW")&&(n=n.add(e)),Y.has("KeyS")&&(n=n.add(e.scale(-1))),Y.has("KeyD")&&(n=n.add(t)),Y.has("KeyA")&&(n=n.add(t.scale(-1))),Y.has("KeyE")&&(n=n.add(new a(0,1,0))),Y.has("KeyQ")&&(n=n.add(new a(0,-1,0))),f.position=f.position.add(n.scale(wi*i)),Y.has("ArrowLeft")&&(f.yaw-=st*i),Y.has("ArrowRight")&&(f.yaw+=st*i),Y.has("ArrowUp")&&(f.pitch+=st*i),Y.has("ArrowDown")&&(f.pitch-=st*i),mn||(f.pitch=Math.max(-1.5,Math.min(1.5,f.pitch)))}function Sn(){let i=window.devicePixelRatio||1;Ee.width=Math.floor(innerWidth*i),Ee.height=Math.floor(innerHeight*i),ye.setTransform(i,0,0,i,0,0),mi.forEach(e=>e.resize(Ee.width,Ee.height,i)),k="",f.screen=new y(innerWidth,innerHeight)}var un=performance.now();function An(i){let e=Math.min((i-un)/1e3,.1);un=i,yi(e),bi(),requestAnimationFrame(An)}addEventListener("resize",Sn);Sn();requestAnimationFrame(An);
/*! Bundled license information:

lil-gui/dist/lil-gui.esm.js:
  (**
   * lil-gui
   * https://lil-gui.georgealways.com
   * @version 0.21.0
   * @author George Michael Brower
   * @license MIT
   *)
*/
