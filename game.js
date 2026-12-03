(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const a of i)if(a.type==="childList")for(const o of a.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(i){const a={};return i.integrity&&(a.integrity=i.integrity),i.referrerPolicy&&(a.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?a.credentials="include":i.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function n(i){if(i.ep)return;i.ep=!0;const a=e(i);fetch(i.href,a)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const rr="174",vl=0,Rr=1,yl=2,Do=1,Ml=2,fn=3,Cn=0,Ue=1,nn=2,An=0,pi=1,Cr=2,Pr=3,Lr=4,bl=5,Gn=100,Sl=101,El=102,Tl=103,wl=104,Al=200,Rl=201,Cl=202,Pl=203,_a=204,xa=205,Ll=206,Il=207,Dl=208,Ul=209,Nl=210,Bl=211,Ol=212,Fl=213,kl=214,va=0,ya=1,Ma=2,_i=3,ba=4,Sa=5,Ea=6,Ta=7,or=0,zl=1,Hl=2,Rn=0,Gl=1,Vl=2,Wl=3,ql=4,$l=5,Xl=6,Yl=7,Uo=300,xi=301,vi=302,wa=303,Aa=304,Ls=306,Ra=1e3,Wn=1001,Ca=1002,ze=1003,jl=1004,Yi=1005,sn=1006,Fs=1007,qn=1008,xn=1009,No=1010,Bo=1011,zi=1012,lr=1013,Xn=1014,pn=1015,Hi=1016,cr=1017,dr=1018,yi=1020,Oo=35902,Fo=1021,ko=1022,tn=1023,zo=1024,Ho=1025,mi=1026,Mi=1027,Go=1028,hr=1029,Vo=1030,ur=1031,fr=1033,xs=33776,vs=33777,ys=33778,Ms=33779,Pa=35840,La=35841,Ia=35842,Da=35843,Ua=36196,Na=37492,Ba=37496,Oa=37808,Fa=37809,ka=37810,za=37811,Ha=37812,Ga=37813,Va=37814,Wa=37815,qa=37816,$a=37817,Xa=37818,Ya=37819,ja=37820,Ka=37821,bs=36492,Za=36494,Ja=36495,Wo=36283,Qa=36284,tr=36285,er=36286,Kl=3200,Zl=3201,qo=0,Jl=1,wn="",Fe="srgb",bi="srgb-linear",Ts="linear",se="srgb",Kn=7680,Ir=519,Ql=512,tc=513,ec=514,$o=515,nc=516,ic=517,sc=518,ac=519,Dr=35044,Ur="300 es",mn=2e3,ws=2001;class Ei{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const i=n[t];if(i!==void 0){const a=i.indexOf(e);a!==-1&&i.splice(a,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let a=0,o=i.length;a<o;a++)i[a].call(this,t);t.target=null}}}const Te=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ks=Math.PI/180,nr=180/Math.PI;function Gi(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Te[s&255]+Te[s>>8&255]+Te[s>>16&255]+Te[s>>24&255]+"-"+Te[t&255]+Te[t>>8&255]+"-"+Te[t>>16&15|64]+Te[t>>24&255]+"-"+Te[e&63|128]+Te[e>>8&255]+"-"+Te[e>>16&255]+Te[e>>24&255]+Te[n&255]+Te[n>>8&255]+Te[n>>16&255]+Te[n>>24&255]).toLowerCase()}function Vt(s,t,e){return Math.max(t,Math.min(e,s))}function rc(s,t){return(s%t+t)%t}function zs(s,t,e){return(1-e)*s+e*t}function Ai(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function De(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}class Zt{constructor(t=0,e=0){Zt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Vt(this.x,t.x,e.x),this.y=Vt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Vt(this.x,t,e),this.y=Vt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Vt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Vt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),a=this.x-t.x,o=this.y-t.y;return this.x=a*n-o*i+t.x,this.y=a*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class kt{constructor(t,e,n,i,a,o,r,l,c){kt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,a,o,r,l,c)}set(t,e,n,i,a,o,r,l,c){const d=this.elements;return d[0]=t,d[1]=i,d[2]=r,d[3]=e,d[4]=a,d[5]=l,d[6]=n,d[7]=o,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,a=this.elements,o=n[0],r=n[3],l=n[6],c=n[1],d=n[4],h=n[7],u=n[2],f=n[5],g=n[8],_=i[0],m=i[3],p=i[6],E=i[1],S=i[4],b=i[7],D=i[2],A=i[5],C=i[8];return a[0]=o*_+r*E+l*D,a[3]=o*m+r*S+l*A,a[6]=o*p+r*b+l*C,a[1]=c*_+d*E+h*D,a[4]=c*m+d*S+h*A,a[7]=c*p+d*b+h*C,a[2]=u*_+f*E+g*D,a[5]=u*m+f*S+g*A,a[8]=u*p+f*b+g*C,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],a=t[3],o=t[4],r=t[5],l=t[6],c=t[7],d=t[8];return e*o*d-e*r*c-n*a*d+n*r*l+i*a*c-i*o*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],a=t[3],o=t[4],r=t[5],l=t[6],c=t[7],d=t[8],h=d*o-r*c,u=r*l-d*a,f=c*a-o*l,g=e*h+n*u+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=h*_,t[1]=(i*c-d*n)*_,t[2]=(r*n-i*o)*_,t[3]=u*_,t[4]=(d*e-i*l)*_,t[5]=(i*a-r*e)*_,t[6]=f*_,t[7]=(n*l-c*e)*_,t[8]=(o*e-n*a)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,a,o,r){const l=Math.cos(a),c=Math.sin(a);return this.set(n*l,n*c,-n*(l*o+c*r)+o+t,-i*c,i*l,-i*(-c*o+l*r)+r+e,0,0,1),this}scale(t,e){return this.premultiply(Hs.makeScale(t,e)),this}rotate(t){return this.premultiply(Hs.makeRotation(-t)),this}translate(t,e){return this.premultiply(Hs.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Hs=new kt;function Xo(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function As(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function oc(){const s=As("canvas");return s.style.display="block",s}const Nr={};function kn(s){s in Nr||(Nr[s]=!0,console.warn(s))}function lc(s,t,e){return new Promise(function(n,i){function a(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(a,e);break;default:n()}}setTimeout(a,e)})}function cc(s){const t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function dc(s){const t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Br=new kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Or=new kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function hc(){const s={enabled:!0,workingColorSpace:bi,spaces:{},convert:function(i,a,o){return this.enabled===!1||a===o||!a||!o||(this.spaces[a].transfer===se&&(i.r=gn(i.r),i.g=gn(i.g),i.b=gn(i.b)),this.spaces[a].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[a].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===se&&(i.r=gi(i.r),i.g=gi(i.g),i.b=gi(i.b))),i},fromWorkingColorSpace:function(i,a){return this.convert(i,this.workingColorSpace,a)},toWorkingColorSpace:function(i,a){return this.convert(i,a,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===wn?Ts:this.spaces[i].transfer},getLuminanceCoefficients:function(i,a=this.workingColorSpace){return i.fromArray(this.spaces[a].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,a,o){return i.copy(this.spaces[a].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[bi]:{primaries:t,whitePoint:n,transfer:Ts,toXYZ:Br,fromXYZ:Or,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Fe},outputColorSpaceConfig:{drawingBufferColorSpace:Fe}},[Fe]:{primaries:t,whitePoint:n,transfer:se,toXYZ:Br,fromXYZ:Or,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Fe}}}),s}const Kt=hc();function gn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function gi(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let Zn;class uc{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Zn===void 0&&(Zn=As("canvas")),Zn.width=t.width,Zn.height=t.height;const n=Zn.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Zn}return e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=As("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),a=i.data;for(let o=0;o<a.length;o++)a[o]=gn(a[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(gn(e[n]/255)*255):e[n]=gn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let fc=0;class pr{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:fc++}),this.uuid=Gi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let a;if(Array.isArray(i)){a=[];for(let o=0,r=i.length;o<r;o++)i[o].isDataTexture?a.push(Gs(i[o].image)):a.push(Gs(i[o]))}else a=Gs(i);n.url=a}return e||(t.images[this.uuid]=n),n}}function Gs(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?uc.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let pc=0;class Le extends Ei{constructor(t=Le.DEFAULT_IMAGE,e=Le.DEFAULT_MAPPING,n=Wn,i=Wn,a=sn,o=qn,r=tn,l=xn,c=Le.DEFAULT_ANISOTROPY,d=wn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:pc++}),this.uuid=Gi(),this.name="",this.source=new pr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=c,this.format=r,this.internalFormat=null,this.type=l,this.offset=new Zt(0,0),this.repeat=new Zt(1,1),this.center=new Zt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new kt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Uo)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ra:t.x=t.x-Math.floor(t.x);break;case Wn:t.x=t.x<0?0:1;break;case Ca:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ra:t.y=t.y-Math.floor(t.y);break;case Wn:t.y=t.y<0?0:1;break;case Ca:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Le.DEFAULT_IMAGE=null;Le.DEFAULT_MAPPING=Uo;Le.DEFAULT_ANISOTROPY=1;class ae{constructor(t=0,e=0,n=0,i=1){ae.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,a=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*a,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*a,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*a,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,a;const l=t.elements,c=l[0],d=l[4],h=l[8],u=l[1],f=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(d-u)<.01&&Math.abs(h-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(d+u)<.1&&Math.abs(h+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const S=(c+1)/2,b=(f+1)/2,D=(p+1)/2,A=(d+u)/4,C=(h+_)/4,L=(g+m)/4;return S>b&&S>D?S<.01?(n=0,i=.707106781,a=.707106781):(n=Math.sqrt(S),i=A/n,a=C/n):b>D?b<.01?(n=.707106781,i=0,a=.707106781):(i=Math.sqrt(b),n=A/i,a=L/i):D<.01?(n=.707106781,i=.707106781,a=0):(a=Math.sqrt(D),n=C/a,i=L/a),this.set(n,i,a,e),this}let E=Math.sqrt((m-g)*(m-g)+(h-_)*(h-_)+(u-d)*(u-d));return Math.abs(E)<.001&&(E=1),this.x=(m-g)/E,this.y=(h-_)/E,this.z=(u-d)/E,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Vt(this.x,t.x,e.x),this.y=Vt(this.y,t.y,e.y),this.z=Vt(this.z,t.z,e.z),this.w=Vt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Vt(this.x,t,e),this.y=Vt(this.y,t,e),this.z=Vt(this.z,t,e),this.w=Vt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Vt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class mc extends Ei{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ae(0,0,t,e),this.scissorTest=!1,this.viewport=new ae(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:sn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const a=new Le(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);a.flipY=!1,a.generateMipmaps=n.generateMipmaps,a.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let r=0;r<o;r++)this.textures[r]=a.clone(),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,a=this.textures.length;i<a;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const i=Object.assign({},t.textures[e].image);this.textures[e].source=new pr(i)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Yn extends mc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Yo extends Le{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=ze,this.minFilter=ze,this.wrapR=Wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class gc extends Le{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=ze,this.minFilter=ze,this.wrapR=Wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Vi{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,a,o,r){let l=n[i+0],c=n[i+1],d=n[i+2],h=n[i+3];const u=a[o+0],f=a[o+1],g=a[o+2],_=a[o+3];if(r===0){t[e+0]=l,t[e+1]=c,t[e+2]=d,t[e+3]=h;return}if(r===1){t[e+0]=u,t[e+1]=f,t[e+2]=g,t[e+3]=_;return}if(h!==_||l!==u||c!==f||d!==g){let m=1-r;const p=l*u+c*f+d*g+h*_,E=p>=0?1:-1,S=1-p*p;if(S>Number.EPSILON){const D=Math.sqrt(S),A=Math.atan2(D,p*E);m=Math.sin(m*A)/D,r=Math.sin(r*A)/D}const b=r*E;if(l=l*m+u*b,c=c*m+f*b,d=d*m+g*b,h=h*m+_*b,m===1-r){const D=1/Math.sqrt(l*l+c*c+d*d+h*h);l*=D,c*=D,d*=D,h*=D}}t[e]=l,t[e+1]=c,t[e+2]=d,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,i,a,o){const r=n[i],l=n[i+1],c=n[i+2],d=n[i+3],h=a[o],u=a[o+1],f=a[o+2],g=a[o+3];return t[e]=r*g+d*h+l*f-c*u,t[e+1]=l*g+d*u+c*h-r*f,t[e+2]=c*g+d*f+r*u-l*h,t[e+3]=d*g-r*h-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,a=t._z,o=t._order,r=Math.cos,l=Math.sin,c=r(n/2),d=r(i/2),h=r(a/2),u=l(n/2),f=l(i/2),g=l(a/2);switch(o){case"XYZ":this._x=u*d*h+c*f*g,this._y=c*f*h-u*d*g,this._z=c*d*g+u*f*h,this._w=c*d*h-u*f*g;break;case"YXZ":this._x=u*d*h+c*f*g,this._y=c*f*h-u*d*g,this._z=c*d*g-u*f*h,this._w=c*d*h+u*f*g;break;case"ZXY":this._x=u*d*h-c*f*g,this._y=c*f*h+u*d*g,this._z=c*d*g+u*f*h,this._w=c*d*h-u*f*g;break;case"ZYX":this._x=u*d*h-c*f*g,this._y=c*f*h+u*d*g,this._z=c*d*g-u*f*h,this._w=c*d*h+u*f*g;break;case"YZX":this._x=u*d*h+c*f*g,this._y=c*f*h+u*d*g,this._z=c*d*g-u*f*h,this._w=c*d*h-u*f*g;break;case"XZY":this._x=u*d*h-c*f*g,this._y=c*f*h-u*d*g,this._z=c*d*g+u*f*h,this._w=c*d*h+u*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],a=e[8],o=e[1],r=e[5],l=e[9],c=e[2],d=e[6],h=e[10],u=n+r+h;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(d-l)*f,this._y=(a-c)*f,this._z=(o-i)*f}else if(n>r&&n>h){const f=2*Math.sqrt(1+n-r-h);this._w=(d-l)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(a+c)/f}else if(r>h){const f=2*Math.sqrt(1+r-n-h);this._w=(a-c)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(l+d)/f}else{const f=2*Math.sqrt(1+h-n-r);this._w=(o-i)/f,this._x=(a+c)/f,this._y=(l+d)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Vt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,a=t._z,o=t._w,r=e._x,l=e._y,c=e._z,d=e._w;return this._x=n*d+o*r+i*c-a*l,this._y=i*d+o*l+a*r-n*c,this._z=a*d+o*c+n*l-i*r,this._w=o*d-n*r-i*l-a*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,a=this._z,o=this._w;let r=o*t._w+n*t._x+i*t._y+a*t._z;if(r<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,r=-r):this.copy(t),r>=1)return this._w=o,this._x=n,this._y=i,this._z=a,this;const l=1-r*r;if(l<=Number.EPSILON){const f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*a+e*this._z,this.normalize(),this}const c=Math.sqrt(l),d=Math.atan2(c,r),h=Math.sin((1-e)*d)/c,u=Math.sin(e*d)/c;return this._w=o*h+this._w*u,this._x=n*h+this._x*u,this._y=i*h+this._y*u,this._z=a*h+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),a*Math.sin(e),a*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class O{constructor(t=0,e=0,n=0){O.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Fr.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Fr.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,a=t.elements;return this.x=a[0]*e+a[3]*n+a[6]*i,this.y=a[1]*e+a[4]*n+a[7]*i,this.z=a[2]*e+a[5]*n+a[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,a=t.elements,o=1/(a[3]*e+a[7]*n+a[11]*i+a[15]);return this.x=(a[0]*e+a[4]*n+a[8]*i+a[12])*o,this.y=(a[1]*e+a[5]*n+a[9]*i+a[13])*o,this.z=(a[2]*e+a[6]*n+a[10]*i+a[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,a=t.x,o=t.y,r=t.z,l=t.w,c=2*(o*i-r*n),d=2*(r*e-a*i),h=2*(a*n-o*e);return this.x=e+l*c+o*h-r*d,this.y=n+l*d+r*c-a*h,this.z=i+l*h+a*d-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i,this.y=a[1]*e+a[5]*n+a[9]*i,this.z=a[2]*e+a[6]*n+a[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Vt(this.x,t.x,e.x),this.y=Vt(this.y,t.y,e.y),this.z=Vt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Vt(this.x,t,e),this.y=Vt(this.y,t,e),this.z=Vt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Vt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,a=t.z,o=e.x,r=e.y,l=e.z;return this.x=i*l-a*r,this.y=a*o-n*l,this.z=n*r-i*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Vs.copy(this).projectOnVector(t),this.sub(Vs)}reflect(t){return this.sub(Vs.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Vt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Vs=new O,Fr=new Vi;class Wi{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Xe.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Xe.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Xe.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const a=n.getAttribute("position");if(e===!0&&a!==void 0&&t.isInstancedMesh!==!0)for(let o=0,r=a.count;o<r;o++)t.isMesh===!0?t.getVertexPosition(o,Xe):Xe.fromBufferAttribute(a,o),Xe.applyMatrix4(t.matrixWorld),this.expandByPoint(Xe);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ji.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ji.copy(n.boundingBox)),ji.applyMatrix4(t.matrixWorld),this.union(ji)}const i=t.children;for(let a=0,o=i.length;a<o;a++)this.expandByObject(i[a],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Xe),Xe.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ri),Ki.subVectors(this.max,Ri),Jn.subVectors(t.a,Ri),Qn.subVectors(t.b,Ri),ti.subVectors(t.c,Ri),yn.subVectors(Qn,Jn),Mn.subVectors(ti,Qn),Dn.subVectors(Jn,ti);let e=[0,-yn.z,yn.y,0,-Mn.z,Mn.y,0,-Dn.z,Dn.y,yn.z,0,-yn.x,Mn.z,0,-Mn.x,Dn.z,0,-Dn.x,-yn.y,yn.x,0,-Mn.y,Mn.x,0,-Dn.y,Dn.x,0];return!Ws(e,Jn,Qn,ti,Ki)||(e=[1,0,0,0,1,0,0,0,1],!Ws(e,Jn,Qn,ti,Ki))?!1:(Zi.crossVectors(yn,Mn),e=[Zi.x,Zi.y,Zi.z],Ws(e,Jn,Qn,ti,Ki))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Xe).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Xe).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ln[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ln[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ln[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ln[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ln[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ln[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ln[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ln[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ln),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const ln=[new O,new O,new O,new O,new O,new O,new O,new O],Xe=new O,ji=new Wi,Jn=new O,Qn=new O,ti=new O,yn=new O,Mn=new O,Dn=new O,Ri=new O,Ki=new O,Zi=new O,Un=new O;function Ws(s,t,e,n,i){for(let a=0,o=s.length-3;a<=o;a+=3){Un.fromArray(s,a);const r=i.x*Math.abs(Un.x)+i.y*Math.abs(Un.y)+i.z*Math.abs(Un.z),l=t.dot(Un),c=e.dot(Un),d=n.dot(Un);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>r)return!1}return!0}const _c=new Wi,Ci=new O,qs=new O;class mr{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):_c.setFromPoints(t).getCenter(n);let i=0;for(let a=0,o=t.length;a<o;a++)i=Math.max(i,n.distanceToSquared(t[a]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ci.subVectors(t,this.center);const e=Ci.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Ci,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(qs.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ci.copy(t.center).add(qs)),this.expandByPoint(Ci.copy(t.center).sub(qs))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const cn=new O,$s=new O,Ji=new O,bn=new O,Xs=new O,Qi=new O,Ys=new O;class xc{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,cn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=cn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(cn.copy(this.origin).addScaledVector(this.direction,e),cn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){$s.copy(t).add(e).multiplyScalar(.5),Ji.copy(e).sub(t).normalize(),bn.copy(this.origin).sub($s);const a=t.distanceTo(e)*.5,o=-this.direction.dot(Ji),r=bn.dot(this.direction),l=-bn.dot(Ji),c=bn.lengthSq(),d=Math.abs(1-o*o);let h,u,f,g;if(d>0)if(h=o*l-r,u=o*r-l,g=a*d,h>=0)if(u>=-g)if(u<=g){const _=1/d;h*=_,u*=_,f=h*(h+o*u+2*r)+u*(o*h+u+2*l)+c}else u=a,h=Math.max(0,-(o*u+r)),f=-h*h+u*(u+2*l)+c;else u=-a,h=Math.max(0,-(o*u+r)),f=-h*h+u*(u+2*l)+c;else u<=-g?(h=Math.max(0,-(-o*a+r)),u=h>0?-a:Math.min(Math.max(-a,-l),a),f=-h*h+u*(u+2*l)+c):u<=g?(h=0,u=Math.min(Math.max(-a,-l),a),f=u*(u+2*l)+c):(h=Math.max(0,-(o*a+r)),u=h>0?a:Math.min(Math.max(-a,-l),a),f=-h*h+u*(u+2*l)+c);else u=o>0?-a:a,h=Math.max(0,-(o*u+r)),f=-h*h+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy($s).addScaledVector(Ji,u),f}intersectSphere(t,e){cn.subVectors(t.center,this.origin);const n=cn.dot(this.direction),i=cn.dot(cn)-n*n,a=t.radius*t.radius;if(i>a)return null;const o=Math.sqrt(a-i),r=n-o,l=n+o;return l<0?null:r<0?this.at(l,e):this.at(r,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,a,o,r,l;const c=1/this.direction.x,d=1/this.direction.y,h=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,i=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,i=(t.min.x-u.x)*c),d>=0?(a=(t.min.y-u.y)*d,o=(t.max.y-u.y)*d):(a=(t.max.y-u.y)*d,o=(t.min.y-u.y)*d),n>o||a>i||((a>n||isNaN(n))&&(n=a),(o<i||isNaN(i))&&(i=o),h>=0?(r=(t.min.z-u.z)*h,l=(t.max.z-u.z)*h):(r=(t.max.z-u.z)*h,l=(t.min.z-u.z)*h),n>l||r>i)||((r>n||n!==n)&&(n=r),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,cn)!==null}intersectTriangle(t,e,n,i,a){Xs.subVectors(e,t),Qi.subVectors(n,t),Ys.crossVectors(Xs,Qi);let o=this.direction.dot(Ys),r;if(o>0){if(i)return null;r=1}else if(o<0)r=-1,o=-o;else return null;bn.subVectors(this.origin,t);const l=r*this.direction.dot(Qi.crossVectors(bn,Qi));if(l<0)return null;const c=r*this.direction.dot(Xs.cross(bn));if(c<0||l+c>o)return null;const d=-r*bn.dot(Ys);return d<0?null:this.at(d/o,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class de{constructor(t,e,n,i,a,o,r,l,c,d,h,u,f,g,_,m){de.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,a,o,r,l,c,d,h,u,f,g,_,m)}set(t,e,n,i,a,o,r,l,c,d,h,u,f,g,_,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=a,p[5]=o,p[9]=r,p[13]=l,p[2]=c,p[6]=d,p[10]=h,p[14]=u,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new de().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/ei.setFromMatrixColumn(t,0).length(),a=1/ei.setFromMatrixColumn(t,1).length(),o=1/ei.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*a,e[5]=n[5]*a,e[6]=n[6]*a,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,a=t.z,o=Math.cos(n),r=Math.sin(n),l=Math.cos(i),c=Math.sin(i),d=Math.cos(a),h=Math.sin(a);if(t.order==="XYZ"){const u=o*d,f=o*h,g=r*d,_=r*h;e[0]=l*d,e[4]=-l*h,e[8]=c,e[1]=f+g*c,e[5]=u-_*c,e[9]=-r*l,e[2]=_-u*c,e[6]=g+f*c,e[10]=o*l}else if(t.order==="YXZ"){const u=l*d,f=l*h,g=c*d,_=c*h;e[0]=u+_*r,e[4]=g*r-f,e[8]=o*c,e[1]=o*h,e[5]=o*d,e[9]=-r,e[2]=f*r-g,e[6]=_+u*r,e[10]=o*l}else if(t.order==="ZXY"){const u=l*d,f=l*h,g=c*d,_=c*h;e[0]=u-_*r,e[4]=-o*h,e[8]=g+f*r,e[1]=f+g*r,e[5]=o*d,e[9]=_-u*r,e[2]=-o*c,e[6]=r,e[10]=o*l}else if(t.order==="ZYX"){const u=o*d,f=o*h,g=r*d,_=r*h;e[0]=l*d,e[4]=g*c-f,e[8]=u*c+_,e[1]=l*h,e[5]=_*c+u,e[9]=f*c-g,e[2]=-c,e[6]=r*l,e[10]=o*l}else if(t.order==="YZX"){const u=o*l,f=o*c,g=r*l,_=r*c;e[0]=l*d,e[4]=_-u*h,e[8]=g*h+f,e[1]=h,e[5]=o*d,e[9]=-r*d,e[2]=-c*d,e[6]=f*h+g,e[10]=u-_*h}else if(t.order==="XZY"){const u=o*l,f=o*c,g=r*l,_=r*c;e[0]=l*d,e[4]=-h,e[8]=c*d,e[1]=u*h+_,e[5]=o*d,e[9]=f*h-g,e[2]=g*h-f,e[6]=r*d,e[10]=_*h+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(vc,t,yc)}lookAt(t,e,n){const i=this.elements;return Be.subVectors(t,e),Be.lengthSq()===0&&(Be.z=1),Be.normalize(),Sn.crossVectors(n,Be),Sn.lengthSq()===0&&(Math.abs(n.z)===1?Be.x+=1e-4:Be.z+=1e-4,Be.normalize(),Sn.crossVectors(n,Be)),Sn.normalize(),ts.crossVectors(Be,Sn),i[0]=Sn.x,i[4]=ts.x,i[8]=Be.x,i[1]=Sn.y,i[5]=ts.y,i[9]=Be.y,i[2]=Sn.z,i[6]=ts.z,i[10]=Be.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,a=this.elements,o=n[0],r=n[4],l=n[8],c=n[12],d=n[1],h=n[5],u=n[9],f=n[13],g=n[2],_=n[6],m=n[10],p=n[14],E=n[3],S=n[7],b=n[11],D=n[15],A=i[0],C=i[4],L=i[8],M=i[12],x=i[1],w=i[5],z=i[9],F=i[13],K=i[2],j=i[6],Y=i[10],$=i[14],k=i[3],at=i[7],rt=i[11],lt=i[15];return a[0]=o*A+r*x+l*K+c*k,a[4]=o*C+r*w+l*j+c*at,a[8]=o*L+r*z+l*Y+c*rt,a[12]=o*M+r*F+l*$+c*lt,a[1]=d*A+h*x+u*K+f*k,a[5]=d*C+h*w+u*j+f*at,a[9]=d*L+h*z+u*Y+f*rt,a[13]=d*M+h*F+u*$+f*lt,a[2]=g*A+_*x+m*K+p*k,a[6]=g*C+_*w+m*j+p*at,a[10]=g*L+_*z+m*Y+p*rt,a[14]=g*M+_*F+m*$+p*lt,a[3]=E*A+S*x+b*K+D*k,a[7]=E*C+S*w+b*j+D*at,a[11]=E*L+S*z+b*Y+D*rt,a[15]=E*M+S*F+b*$+D*lt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],a=t[12],o=t[1],r=t[5],l=t[9],c=t[13],d=t[2],h=t[6],u=t[10],f=t[14],g=t[3],_=t[7],m=t[11],p=t[15];return g*(+a*l*h-i*c*h-a*r*u+n*c*u+i*r*f-n*l*f)+_*(+e*l*f-e*c*u+a*o*u-i*o*f+i*c*d-a*l*d)+m*(+e*c*h-e*r*f-a*o*h+n*o*f+a*r*d-n*c*d)+p*(-i*r*d-e*l*h+e*r*u+i*o*h-n*o*u+n*l*d)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],a=t[3],o=t[4],r=t[5],l=t[6],c=t[7],d=t[8],h=t[9],u=t[10],f=t[11],g=t[12],_=t[13],m=t[14],p=t[15],E=h*m*c-_*u*c+_*l*f-r*m*f-h*l*p+r*u*p,S=g*u*c-d*m*c-g*l*f+o*m*f+d*l*p-o*u*p,b=d*_*c-g*h*c+g*r*f-o*_*f-d*r*p+o*h*p,D=g*h*l-d*_*l-g*r*u+o*_*u+d*r*m-o*h*m,A=e*E+n*S+i*b+a*D;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/A;return t[0]=E*C,t[1]=(_*u*a-h*m*a-_*i*f+n*m*f+h*i*p-n*u*p)*C,t[2]=(r*m*a-_*l*a+_*i*c-n*m*c-r*i*p+n*l*p)*C,t[3]=(h*l*a-r*u*a-h*i*c+n*u*c+r*i*f-n*l*f)*C,t[4]=S*C,t[5]=(d*m*a-g*u*a+g*i*f-e*m*f-d*i*p+e*u*p)*C,t[6]=(g*l*a-o*m*a-g*i*c+e*m*c+o*i*p-e*l*p)*C,t[7]=(o*u*a-d*l*a+d*i*c-e*u*c-o*i*f+e*l*f)*C,t[8]=b*C,t[9]=(g*h*a-d*_*a-g*n*f+e*_*f+d*n*p-e*h*p)*C,t[10]=(o*_*a-g*r*a+g*n*c-e*_*c-o*n*p+e*r*p)*C,t[11]=(d*r*a-o*h*a-d*n*c+e*h*c+o*n*f-e*r*f)*C,t[12]=D*C,t[13]=(d*_*i-g*h*i+g*n*u-e*_*u-d*n*m+e*h*m)*C,t[14]=(g*r*i-o*_*i-g*n*l+e*_*l+o*n*m-e*r*m)*C,t[15]=(o*h*i-d*r*i+d*n*l-e*h*l-o*n*u+e*r*u)*C,this}scale(t){const e=this.elements,n=t.x,i=t.y,a=t.z;return e[0]*=n,e[4]*=i,e[8]*=a,e[1]*=n,e[5]*=i,e[9]*=a,e[2]*=n,e[6]*=i,e[10]*=a,e[3]*=n,e[7]*=i,e[11]*=a,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),a=1-n,o=t.x,r=t.y,l=t.z,c=a*o,d=a*r;return this.set(c*o+n,c*r-i*l,c*l+i*r,0,c*r+i*l,d*r+n,d*l-i*o,0,c*l-i*r,d*l+i*o,a*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,a,o){return this.set(1,n,a,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,a=e._x,o=e._y,r=e._z,l=e._w,c=a+a,d=o+o,h=r+r,u=a*c,f=a*d,g=a*h,_=o*d,m=o*h,p=r*h,E=l*c,S=l*d,b=l*h,D=n.x,A=n.y,C=n.z;return i[0]=(1-(_+p))*D,i[1]=(f+b)*D,i[2]=(g-S)*D,i[3]=0,i[4]=(f-b)*A,i[5]=(1-(u+p))*A,i[6]=(m+E)*A,i[7]=0,i[8]=(g+S)*C,i[9]=(m-E)*C,i[10]=(1-(u+_))*C,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let a=ei.set(i[0],i[1],i[2]).length();const o=ei.set(i[4],i[5],i[6]).length(),r=ei.set(i[8],i[9],i[10]).length();this.determinant()<0&&(a=-a),t.x=i[12],t.y=i[13],t.z=i[14],Ye.copy(this);const c=1/a,d=1/o,h=1/r;return Ye.elements[0]*=c,Ye.elements[1]*=c,Ye.elements[2]*=c,Ye.elements[4]*=d,Ye.elements[5]*=d,Ye.elements[6]*=d,Ye.elements[8]*=h,Ye.elements[9]*=h,Ye.elements[10]*=h,e.setFromRotationMatrix(Ye),n.x=a,n.y=o,n.z=r,this}makePerspective(t,e,n,i,a,o,r=mn){const l=this.elements,c=2*a/(e-t),d=2*a/(n-i),h=(e+t)/(e-t),u=(n+i)/(n-i);let f,g;if(r===mn)f=-(o+a)/(o-a),g=-2*o*a/(o-a);else if(r===ws)f=-o/(o-a),g=-o*a/(o-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+r);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=d,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,a,o,r=mn){const l=this.elements,c=1/(e-t),d=1/(n-i),h=1/(o-a),u=(e+t)*c,f=(n+i)*d;let g,_;if(r===mn)g=(o+a)*h,_=-2*h;else if(r===ws)g=a*h,_=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+r);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*d,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const ei=new O,Ye=new de,vc=new O(0,0,0),yc=new O(1,1,1),Sn=new O,ts=new O,Be=new O,kr=new de,zr=new Vi;class rn{constructor(t=0,e=0,n=0,i=rn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,a=i[0],o=i[4],r=i[8],l=i[1],c=i[5],d=i[9],h=i[2],u=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(Vt(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(-d,f),this._z=Math.atan2(-o,a)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Vt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(r,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,a),this._z=0);break;case"ZXY":this._x=Math.asin(Vt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-Vt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Vt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-h,a)):(this._x=0,this._y=Math.atan2(r,f));break;case"XZY":this._z=Math.asin(-Vt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(r,a)):(this._x=Math.atan2(-d,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return kr.makeRotationFromQuaternion(t),this.setFromRotationMatrix(kr,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return zr.setFromEuler(this),this.setFromQuaternion(zr,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}rn.DEFAULT_ORDER="XYZ";class jo{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Mc=0;const Hr=new O,ni=new Vi,dn=new de,es=new O,Pi=new O,bc=new O,Sc=new Vi,Gr=new O(1,0,0),Vr=new O(0,1,0),Wr=new O(0,0,1),qr={type:"added"},Ec={type:"removed"},ii={type:"childadded",child:null},js={type:"childremoved",child:null};class Se extends Ei{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Mc++}),this.uuid=Gi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Se.DEFAULT_UP.clone();const t=new O,e=new rn,n=new Vi,i=new O(1,1,1);function a(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(a),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new de},normalMatrix:{value:new kt}}),this.matrix=new de,this.matrixWorld=new de,this.matrixAutoUpdate=Se.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Se.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new jo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ni.setFromAxisAngle(t,e),this.quaternion.multiply(ni),this}rotateOnWorldAxis(t,e){return ni.setFromAxisAngle(t,e),this.quaternion.premultiply(ni),this}rotateX(t){return this.rotateOnAxis(Gr,t)}rotateY(t){return this.rotateOnAxis(Vr,t)}rotateZ(t){return this.rotateOnAxis(Wr,t)}translateOnAxis(t,e){return Hr.copy(t).applyQuaternion(this.quaternion),this.position.add(Hr.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Gr,t)}translateY(t){return this.translateOnAxis(Vr,t)}translateZ(t){return this.translateOnAxis(Wr,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(dn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?es.copy(t):es.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Pi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?dn.lookAt(Pi,es,this.up):dn.lookAt(es,Pi,this.up),this.quaternion.setFromRotationMatrix(dn),i&&(dn.extractRotation(i.matrixWorld),ni.setFromRotationMatrix(dn),this.quaternion.premultiply(ni.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(qr),ii.child=t,this.dispatchEvent(ii),ii.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ec),js.child=t,this.dispatchEvent(js),js.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),dn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),dn.multiply(t.parent.matrixWorld)),t.applyMatrix4(dn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(qr),ii.child=t,this.dispatchEvent(ii),ii.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let a=0,o=i.length;a<o;a++)i[a].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pi,t,bc),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pi,Sc,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let a=0,o=i.length;a<o;a++)i[a].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(r=>({boxInitialized:r.boxInitialized,boxMin:r.box.min.toArray(),boxMax:r.box.max.toArray(),sphereInitialized:r.sphereInitialized,sphereRadius:r.sphere.radius,sphereCenter:r.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function a(r,l){return r[l.uuid]===void 0&&(r[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=a(t.geometries,this.geometry);const r=this.geometry.parameters;if(r!==void 0&&r.shapes!==void 0){const l=r.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){const h=l[c];a(t.shapes,h)}else a(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const r=[];for(let l=0,c=this.material.length;l<c;l++)r.push(a(t.materials,this.material[l]));i.material=r}else i.material=a(t.materials,this.material);if(this.children.length>0){i.children=[];for(let r=0;r<this.children.length;r++)i.children.push(this.children[r].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let r=0;r<this.animations.length;r++){const l=this.animations[r];i.animations.push(a(t.animations,l))}}if(e){const r=o(t.geometries),l=o(t.materials),c=o(t.textures),d=o(t.images),h=o(t.shapes),u=o(t.skeletons),f=o(t.animations),g=o(t.nodes);r.length>0&&(n.geometries=r),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),d.length>0&&(n.images=d),h.length>0&&(n.shapes=h),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(r){const l=[];for(const c in r){const d=r[c];delete d.metadata,l.push(d)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}Se.DEFAULT_UP=new O(0,1,0);Se.DEFAULT_MATRIX_AUTO_UPDATE=!0;Se.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const je=new O,hn=new O,Ks=new O,un=new O,si=new O,ai=new O,$r=new O,Zs=new O,Js=new O,Qs=new O,ta=new ae,ea=new ae,na=new ae;class Qe{constructor(t=new O,e=new O,n=new O){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),je.subVectors(t,e),i.cross(je);const a=i.lengthSq();return a>0?i.multiplyScalar(1/Math.sqrt(a)):i.set(0,0,0)}static getBarycoord(t,e,n,i,a){je.subVectors(i,e),hn.subVectors(n,e),Ks.subVectors(t,e);const o=je.dot(je),r=je.dot(hn),l=je.dot(Ks),c=hn.dot(hn),d=hn.dot(Ks),h=o*c-r*r;if(h===0)return a.set(0,0,0),null;const u=1/h,f=(c*l-r*d)*u,g=(o*d-r*l)*u;return a.set(1-f-g,g,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,un)===null?!1:un.x>=0&&un.y>=0&&un.x+un.y<=1}static getInterpolation(t,e,n,i,a,o,r,l){return this.getBarycoord(t,e,n,i,un)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,un.x),l.addScaledVector(o,un.y),l.addScaledVector(r,un.z),l)}static getInterpolatedAttribute(t,e,n,i,a,o){return ta.setScalar(0),ea.setScalar(0),na.setScalar(0),ta.fromBufferAttribute(t,e),ea.fromBufferAttribute(t,n),na.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(ta,a.x),o.addScaledVector(ea,a.y),o.addScaledVector(na,a.z),o}static isFrontFacing(t,e,n,i){return je.subVectors(n,e),hn.subVectors(t,e),je.cross(hn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return je.subVectors(this.c,this.b),hn.subVectors(this.a,this.b),je.cross(hn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Qe.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Qe.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,a){return Qe.getInterpolation(t,this.a,this.b,this.c,e,n,i,a)}containsPoint(t){return Qe.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Qe.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,a=this.c;let o,r;si.subVectors(i,n),ai.subVectors(a,n),Zs.subVectors(t,n);const l=si.dot(Zs),c=ai.dot(Zs);if(l<=0&&c<=0)return e.copy(n);Js.subVectors(t,i);const d=si.dot(Js),h=ai.dot(Js);if(d>=0&&h<=d)return e.copy(i);const u=l*h-d*c;if(u<=0&&l>=0&&d<=0)return o=l/(l-d),e.copy(n).addScaledVector(si,o);Qs.subVectors(t,a);const f=si.dot(Qs),g=ai.dot(Qs);if(g>=0&&f<=g)return e.copy(a);const _=f*c-l*g;if(_<=0&&c>=0&&g<=0)return r=c/(c-g),e.copy(n).addScaledVector(ai,r);const m=d*g-f*h;if(m<=0&&h-d>=0&&f-g>=0)return $r.subVectors(a,i),r=(h-d)/(h-d+(f-g)),e.copy(i).addScaledVector($r,r);const p=1/(m+_+u);return o=_*p,r=u*p,e.copy(n).addScaledVector(si,o).addScaledVector(ai,r)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Ko={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},En={h:0,s:0,l:0},ns={h:0,s:0,l:0};function ia(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class Gt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Fe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Kt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=Kt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Kt.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=Kt.workingColorSpace){if(t=rc(t,1),e=Vt(e,0,1),n=Vt(n,0,1),e===0)this.r=this.g=this.b=n;else{const a=n<=.5?n*(1+e):n+e-n*e,o=2*n-a;this.r=ia(o,a,t+1/3),this.g=ia(o,a,t),this.b=ia(o,a,t-1/3)}return Kt.toWorkingColorSpace(this,i),this}setStyle(t,e=Fe){function n(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let a;const o=i[1],r=i[2];switch(o){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,e);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return n(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,e);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const a=i[1],o=a.length;if(o===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(a,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Fe){const n=Ko[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=gn(t.r),this.g=gn(t.g),this.b=gn(t.b),this}copyLinearToSRGB(t){return this.r=gi(t.r),this.g=gi(t.g),this.b=gi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Fe){return Kt.fromWorkingColorSpace(we.copy(this),t),Math.round(Vt(we.r*255,0,255))*65536+Math.round(Vt(we.g*255,0,255))*256+Math.round(Vt(we.b*255,0,255))}getHexString(t=Fe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Kt.workingColorSpace){Kt.fromWorkingColorSpace(we.copy(this),e);const n=we.r,i=we.g,a=we.b,o=Math.max(n,i,a),r=Math.min(n,i,a);let l,c;const d=(r+o)/2;if(r===o)l=0,c=0;else{const h=o-r;switch(c=d<=.5?h/(o+r):h/(2-o-r),o){case n:l=(i-a)/h+(i<a?6:0);break;case i:l=(a-n)/h+2;break;case a:l=(n-i)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=d,t}getRGB(t,e=Kt.workingColorSpace){return Kt.fromWorkingColorSpace(we.copy(this),e),t.r=we.r,t.g=we.g,t.b=we.b,t}getStyle(t=Fe){Kt.fromWorkingColorSpace(we.copy(this),t);const e=we.r,n=we.g,i=we.b;return t!==Fe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(En),this.setHSL(En.h+t,En.s+e,En.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(En),t.getHSL(ns);const n=zs(En.h,ns.h,e),i=zs(En.s,ns.s,e),a=zs(En.l,ns.l,e);return this.setHSL(n,i,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,a=t.elements;return this.r=a[0]*e+a[3]*n+a[6]*i,this.g=a[1]*e+a[4]*n+a[7]*i,this.b=a[2]*e+a[5]*n+a[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const we=new Gt;Gt.NAMES=Ko;let Tc=0;class qi extends Ei{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Tc++}),this.uuid=Gi(),this.name="",this.type="Material",this.blending=pi,this.side=Cn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=_a,this.blendDst=xa,this.blendEquation=Gn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Gt(0,0,0),this.blendAlpha=0,this.depthFunc=_i,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ir,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Kn,this.stencilZFail=Kn,this.stencilZPass=Kn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==pi&&(n.blending=this.blending),this.side!==Cn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==_a&&(n.blendSrc=this.blendSrc),this.blendDst!==xa&&(n.blendDst=this.blendDst),this.blendEquation!==Gn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==_i&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ir&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Kn&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Kn&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Kn&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(a){const o=[];for(const r in a){const l=a[r];delete l.metadata,o.push(l)}return o}if(e){const a=i(t.textures),o=i(t.images);a.length>0&&(n.textures=a),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let a=0;a!==i;++a)n[a]=e[a].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Is extends qi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rn,this.combine=or,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const ge=new O,is=new Zt;let wc=0;class an{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:wc++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Dr,this.updateRanges=[],this.gpuType=pn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,a=this.itemSize;i<a;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)is.fromBufferAttribute(this,e),is.applyMatrix3(t),this.setXY(e,is.x,is.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ge.fromBufferAttribute(this,e),ge.applyMatrix3(t),this.setXYZ(e,ge.x,ge.y,ge.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ge.fromBufferAttribute(this,e),ge.applyMatrix4(t),this.setXYZ(e,ge.x,ge.y,ge.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ge.fromBufferAttribute(this,e),ge.applyNormalMatrix(t),this.setXYZ(e,ge.x,ge.y,ge.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ge.fromBufferAttribute(this,e),ge.transformDirection(t),this.setXYZ(e,ge.x,ge.y,ge.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ai(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=De(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ai(e,this.array)),e}setX(t,e){return this.normalized&&(e=De(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ai(e,this.array)),e}setY(t,e){return this.normalized&&(e=De(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ai(e,this.array)),e}setZ(t,e){return this.normalized&&(e=De(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ai(e,this.array)),e}setW(t,e){return this.normalized&&(e=De(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=De(e,this.array),n=De(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=De(e,this.array),n=De(n,this.array),i=De(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,a){return t*=this.itemSize,this.normalized&&(e=De(e,this.array),n=De(n,this.array),i=De(i,this.array),a=De(a,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Dr&&(t.usage=this.usage),t}}class Zo extends an{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Jo extends an{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Pe extends an{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Ac=0;const Ve=new de,sa=new Se,ri=new O,Oe=new Wi,Li=new Wi,ye=new O;class vn extends Ei{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ac++}),this.uuid=Gi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Xo(t)?Jo:Zo)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const a=new kt().getNormalMatrix(t);n.applyNormalMatrix(a),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ve.makeRotationFromQuaternion(t),this.applyMatrix4(Ve),this}rotateX(t){return Ve.makeRotationX(t),this.applyMatrix4(Ve),this}rotateY(t){return Ve.makeRotationY(t),this.applyMatrix4(Ve),this}rotateZ(t){return Ve.makeRotationZ(t),this.applyMatrix4(Ve),this}translate(t,e,n){return Ve.makeTranslation(t,e,n),this.applyMatrix4(Ve),this}scale(t,e,n){return Ve.makeScale(t,e,n),this.applyMatrix4(Ve),this}lookAt(t){return sa.lookAt(t),sa.updateMatrix(),this.applyMatrix4(sa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ri).negate(),this.translate(ri.x,ri.y,ri.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,a=t.length;i<a;i++){const o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Pe(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const a=t[i];e.setXYZ(i,a.x,a.y,a.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Wi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const a=e[n];Oe.setFromBufferAttribute(a),this.morphTargetsRelative?(ye.addVectors(this.boundingBox.min,Oe.min),this.boundingBox.expandByPoint(ye),ye.addVectors(this.boundingBox.max,Oe.max),this.boundingBox.expandByPoint(ye)):(this.boundingBox.expandByPoint(Oe.min),this.boundingBox.expandByPoint(Oe.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new mr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){const n=this.boundingSphere.center;if(Oe.setFromBufferAttribute(t),e)for(let a=0,o=e.length;a<o;a++){const r=e[a];Li.setFromBufferAttribute(r),this.morphTargetsRelative?(ye.addVectors(Oe.min,Li.min),Oe.expandByPoint(ye),ye.addVectors(Oe.max,Li.max),Oe.expandByPoint(ye)):(Oe.expandByPoint(Li.min),Oe.expandByPoint(Li.max))}Oe.getCenter(n);let i=0;for(let a=0,o=t.count;a<o;a++)ye.fromBufferAttribute(t,a),i=Math.max(i,n.distanceToSquared(ye));if(e)for(let a=0,o=e.length;a<o;a++){const r=e[a],l=this.morphTargetsRelative;for(let c=0,d=r.count;c<d;c++)ye.fromBufferAttribute(r,c),l&&(ri.fromBufferAttribute(t,c),ye.add(ri)),i=Math.max(i,n.distanceToSquared(ye))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,a=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new an(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),r=[],l=[];for(let L=0;L<n.count;L++)r[L]=new O,l[L]=new O;const c=new O,d=new O,h=new O,u=new Zt,f=new Zt,g=new Zt,_=new O,m=new O;function p(L,M,x){c.fromBufferAttribute(n,L),d.fromBufferAttribute(n,M),h.fromBufferAttribute(n,x),u.fromBufferAttribute(a,L),f.fromBufferAttribute(a,M),g.fromBufferAttribute(a,x),d.sub(c),h.sub(c),f.sub(u),g.sub(u);const w=1/(f.x*g.y-g.x*f.y);isFinite(w)&&(_.copy(d).multiplyScalar(g.y).addScaledVector(h,-f.y).multiplyScalar(w),m.copy(h).multiplyScalar(f.x).addScaledVector(d,-g.x).multiplyScalar(w),r[L].add(_),r[M].add(_),r[x].add(_),l[L].add(m),l[M].add(m),l[x].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let L=0,M=E.length;L<M;++L){const x=E[L],w=x.start,z=x.count;for(let F=w,K=w+z;F<K;F+=3)p(t.getX(F+0),t.getX(F+1),t.getX(F+2))}const S=new O,b=new O,D=new O,A=new O;function C(L){D.fromBufferAttribute(i,L),A.copy(D);const M=r[L];S.copy(M),S.sub(D.multiplyScalar(D.dot(M))).normalize(),b.crossVectors(A,M);const w=b.dot(l[L])<0?-1:1;o.setXYZW(L,S.x,S.y,S.z,w)}for(let L=0,M=E.length;L<M;++L){const x=E[L],w=x.start,z=x.count;for(let F=w,K=w+z;F<K;F+=3)C(t.getX(F+0)),C(t.getX(F+1)),C(t.getX(F+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new an(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);const i=new O,a=new O,o=new O,r=new O,l=new O,c=new O,d=new O,h=new O;if(t)for(let u=0,f=t.count;u<f;u+=3){const g=t.getX(u+0),_=t.getX(u+1),m=t.getX(u+2);i.fromBufferAttribute(e,g),a.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),d.subVectors(o,a),h.subVectors(i,a),d.cross(h),r.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),r.add(d),l.add(d),c.add(d),n.setXYZ(g,r.x,r.y,r.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)i.fromBufferAttribute(e,u+0),a.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),d.subVectors(o,a),h.subVectors(i,a),d.cross(h),n.setXYZ(u+0,d.x,d.y,d.z),n.setXYZ(u+1,d.x,d.y,d.z),n.setXYZ(u+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ye.fromBufferAttribute(t,e),ye.normalize(),t.setXYZ(e,ye.x,ye.y,ye.z)}toNonIndexed(){function t(r,l){const c=r.array,d=r.itemSize,h=r.normalized,u=new c.constructor(l.length*d);let f=0,g=0;for(let _=0,m=l.length;_<m;_++){r.isInterleavedBufferAttribute?f=l[_]*r.data.stride+r.offset:f=l[_]*d;for(let p=0;p<d;p++)u[g++]=c[f++]}return new an(u,d,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new vn,n=this.index.array,i=this.attributes;for(const r in i){const l=i[r],c=t(l,n);e.setAttribute(r,c)}const a=this.morphAttributes;for(const r in a){const l=[],c=a[r];for(let d=0,h=c.length;d<h;d++){const u=c[d],f=t(u,n);l.push(f)}e.morphAttributes[r]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let r=0,l=o.length;r<l;r++){const c=o[r];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let a=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],d=[];for(let h=0,u=c.length;h<u;h++){const f=c[h];d.push(f.toJSON(t.data))}d.length>0&&(i[l]=d,a=!0)}a&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const r=this.boundingSphere;return r!==null&&(t.data.boundingSphere={center:r.center.toArray(),radius:r.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const c in i){const d=i[c];this.setAttribute(c,d.clone(e))}const a=t.morphAttributes;for(const c in a){const d=[],h=a[c];for(let u=0,f=h.length;u<f;u++)d.push(h[u].clone(e));this.morphAttributes[c]=d}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,d=o.length;c<d;c++){const h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}const r=t.boundingBox;r!==null&&(this.boundingBox=r.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Xr=new de,Nn=new xc,ss=new mr,Yr=new O,as=new O,rs=new O,os=new O,aa=new O,ls=new O,jr=new O,cs=new O;class ee extends Se{constructor(t=new vn,e=new Is){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,o=i.length;a<o;a++){const r=i[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=a}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,a=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const r=this.morphTargetInfluences;if(a&&r){ls.set(0,0,0);for(let l=0,c=a.length;l<c;l++){const d=r[l],h=a[l];d!==0&&(aa.fromBufferAttribute(h,t),o?ls.addScaledVector(aa,d):ls.addScaledVector(aa.sub(e),d))}e.add(ls)}return e}raycast(t,e){const n=this.geometry,i=this.material,a=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ss.copy(n.boundingSphere),ss.applyMatrix4(a),Nn.copy(t.ray).recast(t.near),!(ss.containsPoint(Nn.origin)===!1&&(Nn.intersectSphere(ss,Yr)===null||Nn.origin.distanceToSquared(Yr)>(t.far-t.near)**2))&&(Xr.copy(a).invert(),Nn.copy(t.ray).applyMatrix4(Xr),!(n.boundingBox!==null&&Nn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Nn)))}_computeIntersections(t,e,n){let i;const a=this.geometry,o=this.material,r=a.index,l=a.attributes.position,c=a.attributes.uv,d=a.attributes.uv1,h=a.attributes.normal,u=a.groups,f=a.drawRange;if(r!==null)if(Array.isArray(o))for(let g=0,_=u.length;g<_;g++){const m=u[g],p=o[m.materialIndex],E=Math.max(m.start,f.start),S=Math.min(r.count,Math.min(m.start+m.count,f.start+f.count));for(let b=E,D=S;b<D;b+=3){const A=r.getX(b),C=r.getX(b+1),L=r.getX(b+2);i=ds(this,p,t,n,c,d,h,A,C,L),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,f.start),_=Math.min(r.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const E=r.getX(m),S=r.getX(m+1),b=r.getX(m+2);i=ds(this,o,t,n,c,d,h,E,S,b),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=u.length;g<_;g++){const m=u[g],p=o[m.materialIndex],E=Math.max(m.start,f.start),S=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let b=E,D=S;b<D;b+=3){const A=b,C=b+1,L=b+2;i=ds(this,p,t,n,c,d,h,A,C,L),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const E=m,S=m+1,b=m+2;i=ds(this,o,t,n,c,d,h,E,S,b),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}}function Rc(s,t,e,n,i,a,o,r){let l;if(t.side===Ue?l=n.intersectTriangle(o,a,i,!0,r):l=n.intersectTriangle(i,a,o,t.side===Cn,r),l===null)return null;cs.copy(r),cs.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(cs);return c<e.near||c>e.far?null:{distance:c,point:cs.clone(),object:s}}function ds(s,t,e,n,i,a,o,r,l,c){s.getVertexPosition(r,as),s.getVertexPosition(l,rs),s.getVertexPosition(c,os);const d=Rc(s,t,e,n,as,rs,os,jr);if(d){const h=new O;Qe.getBarycoord(jr,as,rs,os,h),i&&(d.uv=Qe.getInterpolatedAttribute(i,r,l,c,h,new Zt)),a&&(d.uv1=Qe.getInterpolatedAttribute(a,r,l,c,h,new Zt)),o&&(d.normal=Qe.getInterpolatedAttribute(o,r,l,c,h,new O),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));const u={a:r,b:l,c,normal:new O,materialIndex:0};Qe.getNormal(as,rs,os,u.normal),d.face=u,d.barycoord=h}return d}class ce extends vn{constructor(t=1,e=1,n=1,i=1,a=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:a,depthSegments:o};const r=this;i=Math.floor(i),a=Math.floor(a),o=Math.floor(o);const l=[],c=[],d=[],h=[];let u=0,f=0;g("z","y","x",-1,-1,n,e,t,o,a,0),g("z","y","x",1,-1,n,e,-t,o,a,1),g("x","z","y",1,1,t,n,e,i,o,2),g("x","z","y",1,-1,t,n,-e,i,o,3),g("x","y","z",1,-1,t,e,n,i,a,4),g("x","y","z",-1,-1,t,e,-n,i,a,5),this.setIndex(l),this.setAttribute("position",new Pe(c,3)),this.setAttribute("normal",new Pe(d,3)),this.setAttribute("uv",new Pe(h,2));function g(_,m,p,E,S,b,D,A,C,L,M){const x=b/C,w=D/L,z=b/2,F=D/2,K=A/2,j=C+1,Y=L+1;let $=0,k=0;const at=new O;for(let rt=0;rt<Y;rt++){const lt=rt*w-F;for(let At=0;At<j;At++){const Bt=At*x-z;at[_]=Bt*E,at[m]=lt*S,at[p]=K,c.push(at.x,at.y,at.z),at[_]=0,at[m]=0,at[p]=A>0?1:-1,d.push(at.x,at.y,at.z),h.push(At/C),h.push(1-rt/L),$+=1}}for(let rt=0;rt<L;rt++)for(let lt=0;lt<C;lt++){const At=u+lt+j*rt,Bt=u+lt+j*(rt+1),N=u+(lt+1)+j*(rt+1),W=u+(lt+1)+j*rt;l.push(At,Bt,W),l.push(Bt,N,W),k+=6}r.addGroup(f,k,M),f+=k,u+=$}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ce(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Si(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Ce(s){const t={};for(let e=0;e<s.length;e++){const n=Si(s[e]);for(const i in n)t[i]=n[i]}return t}function Cc(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Qo(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Kt.workingColorSpace}const Pc={clone:Si,merge:Ce};var Lc=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ic=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Pn extends qi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Lc,this.fragmentShader=Ic,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Si(t.uniforms),this.uniformsGroups=Cc(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class tl extends Se{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new de,this.projectionMatrix=new de,this.projectionMatrixInverse=new de,this.coordinateSystem=mn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Tn=new O,Kr=new Zt,Zr=new Zt;class ke extends tl{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=nr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(ks*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return nr*2*Math.atan(Math.tan(ks*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Tn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Tn.x,Tn.y).multiplyScalar(-t/Tn.z),Tn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Tn.x,Tn.y).multiplyScalar(-t/Tn.z)}getViewSize(t,e){return this.getViewBounds(t,Kr,Zr),e.subVectors(Zr,Kr)}setViewOffset(t,e,n,i,a,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=a,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(ks*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,a=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;a+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}const r=this.filmOffset;r!==0&&(a+=t*r/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const oi=-90,li=1;class Dc extends Se{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new ke(oi,li,t,e);i.layers=this.layers,this.add(i);const a=new ke(oi,li,t,e);a.layers=this.layers,this.add(a);const o=new ke(oi,li,t,e);o.layers=this.layers,this.add(o);const r=new ke(oi,li,t,e);r.layers=this.layers,this.add(r);const l=new ke(oi,li,t,e);l.layers=this.layers,this.add(l);const c=new ke(oi,li,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,a,o,r,l]=e;for(const c of e)this.remove(c);if(t===mn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),r.up.set(0,1,0),r.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ws)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),r.up.set(0,-1,0),r.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[a,o,r,l,c,d]=this.children,h=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,a),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,r),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,i),t.render(e,d),t.setRenderTarget(h,u,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class el extends Le{constructor(t,e,n,i,a,o,r,l,c,d){t=t!==void 0?t:[],e=e!==void 0?e:xi,super(t,e,n,i,a,o,r,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Uc extends Yn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new el(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:sn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new ce(5,5,5),a=new Pn({name:"CubemapFromEquirect",uniforms:Si(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ue,blending:An});a.uniforms.tEquirect.value=e;const o=new ee(i,a),r=e.minFilter;return e.minFilter===qn&&(e.minFilter=sn),new Dc(1,10,this).update(t,o),e.minFilter=r,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,i){const a=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(a)}}class _e extends Se{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Nc={type:"move"};class ra{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _e,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _e,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _e,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,a=null,o=null;const r=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const _ of t.hand.values()){const m=e.getJointPose(_,n),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const d=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],u=d.position.distanceTo(h.position),f=.02,g=.005;c.inputState.pinching&&u>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(a=e.getPose(t.gripSpace,n),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1));r!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&a!==null&&(i=a),i!==null&&(r.matrix.fromArray(i.transform.matrix),r.matrix.decompose(r.position,r.rotation,r.scale),r.matrixWorldNeedsUpdate=!0,i.linearVelocity?(r.hasLinearVelocity=!0,r.linearVelocity.copy(i.linearVelocity)):r.hasLinearVelocity=!1,i.angularVelocity?(r.hasAngularVelocity=!0,r.angularVelocity.copy(i.angularVelocity)):r.hasAngularVelocity=!1,this.dispatchEvent(Nc)))}return r!==null&&(r.visible=i!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new _e;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class gr{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Gt(t),this.density=e}clone(){return new gr(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Bc extends Se{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new rn,this.environmentIntensity=1,this.environmentRotation=new rn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}const oa=new O,Oc=new O,Fc=new kt;class zn{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=oa.subVectors(n,e).cross(Oc.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(oa),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const a=-(t.start.dot(this.normal)+this.constant)/i;return a<0||a>1?null:e.copy(t.start).addScaledVector(n,a)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Fc.getNormalMatrix(t),i=this.coplanarPoint(oa).applyMatrix4(t),a=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Bn=new mr,hs=new O;class _r{constructor(t=new zn,e=new zn,n=new zn,i=new zn,a=new zn,o=new zn){this.planes=[t,e,n,i,a,o]}set(t,e,n,i,a,o){const r=this.planes;return r[0].copy(t),r[1].copy(e),r[2].copy(n),r[3].copy(i),r[4].copy(a),r[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=mn){const n=this.planes,i=t.elements,a=i[0],o=i[1],r=i[2],l=i[3],c=i[4],d=i[5],h=i[6],u=i[7],f=i[8],g=i[9],_=i[10],m=i[11],p=i[12],E=i[13],S=i[14],b=i[15];if(n[0].setComponents(l-a,u-c,m-f,b-p).normalize(),n[1].setComponents(l+a,u+c,m+f,b+p).normalize(),n[2].setComponents(l+o,u+d,m+g,b+E).normalize(),n[3].setComponents(l-o,u-d,m-g,b-E).normalize(),n[4].setComponents(l-r,u-h,m-_,b-S).normalize(),e===mn)n[5].setComponents(l+r,u+h,m+_,b+S).normalize();else if(e===ws)n[5].setComponents(r,h,_,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Bn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Bn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Bn)}intersectsSprite(t){return Bn.center.set(0,0,0),Bn.radius=.7071067811865476,Bn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Bn)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let a=0;a<6;a++)if(e[a].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(hs.x=i.normal.x>0?t.max.x:t.min.x,hs.y=i.normal.y>0?t.max.y:t.min.y,hs.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(hs)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class kc extends Le{constructor(t,e,n,i,a,o,r,l,c){super(t,e,n,i,a,o,r,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class nl extends Le{constructor(t,e,n,i,a,o,r,l,c,d=mi){if(d!==mi&&d!==Mi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&d===mi&&(n=Xn),n===void 0&&d===Mi&&(n=yi),super(null,i,a,o,r,l,d,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=r!==void 0?r:ze,this.minFilter=l!==void 0?l:ze,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new pr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Ds extends vn{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const a=t/2,o=e/2,r=Math.floor(n),l=Math.floor(i),c=r+1,d=l+1,h=t/r,u=e/l,f=[],g=[],_=[],m=[];for(let p=0;p<d;p++){const E=p*u-o;for(let S=0;S<c;S++){const b=S*h-a;g.push(b,-E,0),_.push(0,0,1),m.push(S/r),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let E=0;E<r;E++){const S=E+c*p,b=E+c*(p+1),D=E+1+c*(p+1),A=E+1+c*p;f.push(S,b,A),f.push(b,D,A)}this.setIndex(f),this.setAttribute("position",new Pe(g,3)),this.setAttribute("normal",new Pe(_,3)),this.setAttribute("uv",new Pe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ds(t.width,t.height,t.widthSegments,t.heightSegments)}}class Ke extends qi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qo,this.normalScale=new Zt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rn,this.combine=or,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class zc extends qi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Kl,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Hc extends qi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class xr extends Se{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Gt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Gc extends xr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Se.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Gt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const la=new de,Jr=new O,Qr=new O;class il{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Zt(512,512),this.map=null,this.mapPass=null,this.matrix=new de,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new _r,this._frameExtents=new Zt(1,1),this._viewportCount=1,this._viewports=[new ae(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Jr.setFromMatrixPosition(t.matrixWorld),e.position.copy(Jr),Qr.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Qr),e.updateMatrixWorld(),la.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(la),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(la)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const to=new de,Ii=new O,ca=new O;class Vc extends il{constructor(){super(new ke(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Zt(4,2),this._viewportCount=6,this._viewports=[new ae(2,1,1,1),new ae(0,1,1,1),new ae(3,1,1,1),new ae(1,1,1,1),new ae(3,0,1,1),new ae(1,0,1,1)],this._cubeDirections=[new O(1,0,0),new O(-1,0,0),new O(0,0,1),new O(0,0,-1),new O(0,1,0),new O(0,-1,0)],this._cubeUps=[new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,0,1),new O(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,a=t.distance||n.far;a!==n.far&&(n.far=a,n.updateProjectionMatrix()),Ii.setFromMatrixPosition(t.matrixWorld),n.position.copy(Ii),ca.copy(n.position),ca.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(ca),n.updateMatrixWorld(),i.makeTranslation(-Ii.x,-Ii.y,-Ii.z),to.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(to)}}class Wc extends xr{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Vc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class sl extends tl{constructor(t=-1,e=1,n=1,i=-1,a=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=a,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,a,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=a,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let a=n-t,o=n+t,r=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,o=a+c*this.view.width,r-=d*this.view.offsetY,l=r-d*this.view.height}this.projectionMatrix.makeOrthographic(a,o,r,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class qc extends il{constructor(){super(new sl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class $c extends xr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Se.DEFAULT_UP),this.updateMatrix(),this.target=new Se,this.shadow=new qc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Xc extends ke{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t,this.index=0}}function eo(s,t,e,n){const i=Yc(n);switch(e){case Fo:return s*t;case zo:return s*t;case Ho:return s*t*2;case Go:return s*t/i.components*i.byteLength;case hr:return s*t/i.components*i.byteLength;case Vo:return s*t*2/i.components*i.byteLength;case ur:return s*t*2/i.components*i.byteLength;case ko:return s*t*3/i.components*i.byteLength;case tn:return s*t*4/i.components*i.byteLength;case fr:return s*t*4/i.components*i.byteLength;case xs:case vs:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case ys:case Ms:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case La:case Da:return Math.max(s,16)*Math.max(t,8)/4;case Pa:case Ia:return Math.max(s,8)*Math.max(t,8)/2;case Ua:case Na:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Ba:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Oa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Fa:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case ka:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case za:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Ha:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Ga:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Va:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Wa:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case qa:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case $a:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Xa:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Ya:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case ja:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Ka:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case bs:case Za:case Ja:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Wo:case Qa:return Math.ceil(s/4)*Math.ceil(t/4)*8;case tr:case er:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Yc(s){switch(s){case xn:case No:return{byteLength:1,components:1};case zi:case Bo:case Hi:return{byteLength:2,components:1};case cr:case dr:return{byteLength:2,components:4};case Xn:case lr:case pn:return{byteLength:4,components:1};case Oo:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:rr}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=rr);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function al(){let s=null,t=!1,e=null,n=null;function i(a,o){e(a,o),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(a){e=a},setContext:function(a){s=a}}}function jc(s){const t=new WeakMap;function e(r,l){const c=r.array,d=r.usage,h=c.byteLength,u=s.createBuffer();s.bindBuffer(l,u),s.bufferData(l,c,d),r.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(c instanceof Uint16Array)r.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:r.version,size:h}}function n(r,l,c){const d=l.array,h=l.updateRanges;if(s.bindBuffer(c,r),h.length===0)s.bufferSubData(c,0,d);else{h.sort((f,g)=>f.start-g.start);let u=0;for(let f=1;f<h.length;f++){const g=h[u],_=h[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++u,h[u]=_)}h.length=u+1;for(let f=0,g=h.length;f<g;f++){const _=h[f];s.bufferSubData(c,_.start*d.BYTES_PER_ELEMENT,d,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(r){return r.isInterleavedBufferAttribute&&(r=r.data),t.get(r)}function a(r){r.isInterleavedBufferAttribute&&(r=r.data);const l=t.get(r);l&&(s.deleteBuffer(l.buffer),t.delete(r))}function o(r,l){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){const d=t.get(r);(!d||d.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}const c=t.get(r);if(c===void 0)t.set(r,e(r,l));else if(c.version<r.version){if(c.size!==r.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,r,l),c.version=r.version}}return{get:i,remove:a,update:o}}var Kc=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Zc=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Jc=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Qc=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,td=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ed=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,nd=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,id=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,sd=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,ad=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,rd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,od=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ld=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,cd=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,dd=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,hd=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,ud=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,fd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,pd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,md=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,gd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,_d=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,xd=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,vd=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,yd=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Md=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,bd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Sd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ed=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Td=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,wd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ad=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Rd=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Cd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Pd=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Ld=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Id=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Dd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ud=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Nd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Bd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Od=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Fd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,kd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,zd=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Hd=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Gd=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Vd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Wd=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,qd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,$d=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Xd=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Yd=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,jd=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Kd=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Zd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Jd=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Qd=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,th=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,eh=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,nh=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ih=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,sh=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,ah=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,rh=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,oh=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,lh=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ch=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,dh=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hh=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,uh=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fh=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,ph=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,mh=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gh=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_h=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,xh=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,vh=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,yh=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Mh=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,bh=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Sh=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Eh=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Th=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,wh=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ah=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Rh=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ch=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ph=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Lh=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Ih=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Dh=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Uh=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Nh=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Bh=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Oh=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Fh=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,kh=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,zh=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Hh=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Gh=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Vh=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Wh=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,qh=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,$h=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Xh=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Yh=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const jh=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Kh=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zh=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jh=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qh=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tu=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,eu=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,nu=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,iu=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,su=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,au=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ru=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ou=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,lu=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,cu=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,du=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,hu=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,uu=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,fu=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,pu=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,mu=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,gu=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,_u=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,xu=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,vu=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,yu=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Mu=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,bu=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Su=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Eu=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Tu=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,wu=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Au=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Ru=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ht={alphahash_fragment:Kc,alphahash_pars_fragment:Zc,alphamap_fragment:Jc,alphamap_pars_fragment:Qc,alphatest_fragment:td,alphatest_pars_fragment:ed,aomap_fragment:nd,aomap_pars_fragment:id,batching_pars_vertex:sd,batching_vertex:ad,begin_vertex:rd,beginnormal_vertex:od,bsdfs:ld,iridescence_fragment:cd,bumpmap_pars_fragment:dd,clipping_planes_fragment:hd,clipping_planes_pars_fragment:ud,clipping_planes_pars_vertex:fd,clipping_planes_vertex:pd,color_fragment:md,color_pars_fragment:gd,color_pars_vertex:_d,color_vertex:xd,common:vd,cube_uv_reflection_fragment:yd,defaultnormal_vertex:Md,displacementmap_pars_vertex:bd,displacementmap_vertex:Sd,emissivemap_fragment:Ed,emissivemap_pars_fragment:Td,colorspace_fragment:wd,colorspace_pars_fragment:Ad,envmap_fragment:Rd,envmap_common_pars_fragment:Cd,envmap_pars_fragment:Pd,envmap_pars_vertex:Ld,envmap_physical_pars_fragment:Gd,envmap_vertex:Id,fog_vertex:Dd,fog_pars_vertex:Ud,fog_fragment:Nd,fog_pars_fragment:Bd,gradientmap_pars_fragment:Od,lightmap_pars_fragment:Fd,lights_lambert_fragment:kd,lights_lambert_pars_fragment:zd,lights_pars_begin:Hd,lights_toon_fragment:Vd,lights_toon_pars_fragment:Wd,lights_phong_fragment:qd,lights_phong_pars_fragment:$d,lights_physical_fragment:Xd,lights_physical_pars_fragment:Yd,lights_fragment_begin:jd,lights_fragment_maps:Kd,lights_fragment_end:Zd,logdepthbuf_fragment:Jd,logdepthbuf_pars_fragment:Qd,logdepthbuf_pars_vertex:th,logdepthbuf_vertex:eh,map_fragment:nh,map_pars_fragment:ih,map_particle_fragment:sh,map_particle_pars_fragment:ah,metalnessmap_fragment:rh,metalnessmap_pars_fragment:oh,morphinstance_vertex:lh,morphcolor_vertex:ch,morphnormal_vertex:dh,morphtarget_pars_vertex:hh,morphtarget_vertex:uh,normal_fragment_begin:fh,normal_fragment_maps:ph,normal_pars_fragment:mh,normal_pars_vertex:gh,normal_vertex:_h,normalmap_pars_fragment:xh,clearcoat_normal_fragment_begin:vh,clearcoat_normal_fragment_maps:yh,clearcoat_pars_fragment:Mh,iridescence_pars_fragment:bh,opaque_fragment:Sh,packing:Eh,premultiplied_alpha_fragment:Th,project_vertex:wh,dithering_fragment:Ah,dithering_pars_fragment:Rh,roughnessmap_fragment:Ch,roughnessmap_pars_fragment:Ph,shadowmap_pars_fragment:Lh,shadowmap_pars_vertex:Ih,shadowmap_vertex:Dh,shadowmask_pars_fragment:Uh,skinbase_vertex:Nh,skinning_pars_vertex:Bh,skinning_vertex:Oh,skinnormal_vertex:Fh,specularmap_fragment:kh,specularmap_pars_fragment:zh,tonemapping_fragment:Hh,tonemapping_pars_fragment:Gh,transmission_fragment:Vh,transmission_pars_fragment:Wh,uv_pars_fragment:qh,uv_pars_vertex:$h,uv_vertex:Xh,worldpos_vertex:Yh,background_vert:jh,background_frag:Kh,backgroundCube_vert:Zh,backgroundCube_frag:Jh,cube_vert:Qh,cube_frag:tu,depth_vert:eu,depth_frag:nu,distanceRGBA_vert:iu,distanceRGBA_frag:su,equirect_vert:au,equirect_frag:ru,linedashed_vert:ou,linedashed_frag:lu,meshbasic_vert:cu,meshbasic_frag:du,meshlambert_vert:hu,meshlambert_frag:uu,meshmatcap_vert:fu,meshmatcap_frag:pu,meshnormal_vert:mu,meshnormal_frag:gu,meshphong_vert:_u,meshphong_frag:xu,meshphysical_vert:vu,meshphysical_frag:yu,meshtoon_vert:Mu,meshtoon_frag:bu,points_vert:Su,points_frag:Eu,shadow_vert:Tu,shadow_frag:wu,sprite_vert:Au,sprite_frag:Ru},ot={common:{diffuse:{value:new Gt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new kt},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new kt}},envmap:{envMap:{value:null},envMapRotation:{value:new kt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new kt},normalScale:{value:new Zt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Gt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Gt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0},uvTransform:{value:new kt}},sprite:{diffuse:{value:new Gt(16777215)},opacity:{value:1},center:{value:new Zt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new kt},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0}}},en={basic:{uniforms:Ce([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.fog]),vertexShader:Ht.meshbasic_vert,fragmentShader:Ht.meshbasic_frag},lambert:{uniforms:Ce([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,ot.lights,{emissive:{value:new Gt(0)}}]),vertexShader:Ht.meshlambert_vert,fragmentShader:Ht.meshlambert_frag},phong:{uniforms:Ce([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,ot.lights,{emissive:{value:new Gt(0)},specular:{value:new Gt(1118481)},shininess:{value:30}}]),vertexShader:Ht.meshphong_vert,fragmentShader:Ht.meshphong_frag},standard:{uniforms:Ce([ot.common,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.roughnessmap,ot.metalnessmap,ot.fog,ot.lights,{emissive:{value:new Gt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ht.meshphysical_vert,fragmentShader:Ht.meshphysical_frag},toon:{uniforms:Ce([ot.common,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.gradientmap,ot.fog,ot.lights,{emissive:{value:new Gt(0)}}]),vertexShader:Ht.meshtoon_vert,fragmentShader:Ht.meshtoon_frag},matcap:{uniforms:Ce([ot.common,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,{matcap:{value:null}}]),vertexShader:Ht.meshmatcap_vert,fragmentShader:Ht.meshmatcap_frag},points:{uniforms:Ce([ot.points,ot.fog]),vertexShader:Ht.points_vert,fragmentShader:Ht.points_frag},dashed:{uniforms:Ce([ot.common,ot.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ht.linedashed_vert,fragmentShader:Ht.linedashed_frag},depth:{uniforms:Ce([ot.common,ot.displacementmap]),vertexShader:Ht.depth_vert,fragmentShader:Ht.depth_frag},normal:{uniforms:Ce([ot.common,ot.bumpmap,ot.normalmap,ot.displacementmap,{opacity:{value:1}}]),vertexShader:Ht.meshnormal_vert,fragmentShader:Ht.meshnormal_frag},sprite:{uniforms:Ce([ot.sprite,ot.fog]),vertexShader:Ht.sprite_vert,fragmentShader:Ht.sprite_frag},background:{uniforms:{uvTransform:{value:new kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ht.background_vert,fragmentShader:Ht.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new kt}},vertexShader:Ht.backgroundCube_vert,fragmentShader:Ht.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ht.cube_vert,fragmentShader:Ht.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ht.equirect_vert,fragmentShader:Ht.equirect_frag},distanceRGBA:{uniforms:Ce([ot.common,ot.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ht.distanceRGBA_vert,fragmentShader:Ht.distanceRGBA_frag},shadow:{uniforms:Ce([ot.lights,ot.fog,{color:{value:new Gt(0)},opacity:{value:1}}]),vertexShader:Ht.shadow_vert,fragmentShader:Ht.shadow_frag}};en.physical={uniforms:Ce([en.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new kt},clearcoatNormalScale:{value:new Zt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new kt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new kt},sheen:{value:0},sheenColor:{value:new Gt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new kt},transmissionSamplerSize:{value:new Zt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new kt},attenuationDistance:{value:0},attenuationColor:{value:new Gt(0)},specularColor:{value:new Gt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new kt},anisotropyVector:{value:new Zt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new kt}}]),vertexShader:Ht.meshphysical_vert,fragmentShader:Ht.meshphysical_frag};const us={r:0,b:0,g:0},On=new rn,Cu=new de;function Pu(s,t,e,n,i,a,o){const r=new Gt(0);let l=a===!0?0:1,c,d,h=null,u=0,f=null;function g(S){let b=S.isScene===!0?S.background:null;return b&&b.isTexture&&(b=(S.backgroundBlurriness>0?e:t).get(b)),b}function _(S){let b=!1;const D=g(S);D===null?p(r,l):D&&D.isColor&&(p(D,1),b=!0);const A=s.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||b)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(S,b){const D=g(b);D&&(D.isCubeTexture||D.mapping===Ls)?(d===void 0&&(d=new ee(new ce(1,1,1),new Pn({name:"BackgroundCubeMaterial",uniforms:Si(en.backgroundCube.uniforms),vertexShader:en.backgroundCube.vertexShader,fragmentShader:en.backgroundCube.fragmentShader,side:Ue,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(A,C,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(d)),On.copy(b.backgroundRotation),On.x*=-1,On.y*=-1,On.z*=-1,D.isCubeTexture&&D.isRenderTargetTexture===!1&&(On.y*=-1,On.z*=-1),d.material.uniforms.envMap.value=D,d.material.uniforms.flipEnvMap.value=D.isCubeTexture&&D.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(Cu.makeRotationFromEuler(On)),d.material.toneMapped=Kt.getTransfer(D.colorSpace)!==se,(h!==D||u!==D.version||f!==s.toneMapping)&&(d.material.needsUpdate=!0,h=D,u=D.version,f=s.toneMapping),d.layers.enableAll(),S.unshift(d,d.geometry,d.material,0,0,null)):D&&D.isTexture&&(c===void 0&&(c=new ee(new Ds(2,2),new Pn({name:"BackgroundMaterial",uniforms:Si(en.background.uniforms),vertexShader:en.background.vertexShader,fragmentShader:en.background.fragmentShader,side:Cn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=D,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=Kt.getTransfer(D.colorSpace)!==se,D.matrixAutoUpdate===!0&&D.updateMatrix(),c.material.uniforms.uvTransform.value.copy(D.matrix),(h!==D||u!==D.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,h=D,u=D.version,f=s.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function p(S,b){S.getRGB(us,Qo(s)),n.buffers.color.setClear(us.r,us.g,us.b,b,o)}function E(){d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return r},setClearColor:function(S,b=1){r.set(S),l=b,p(r,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,p(r,l)},render:_,addToRenderList:m,dispose:E}}function Lu(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=u(null);let a=i,o=!1;function r(x,w,z,F,K){let j=!1;const Y=h(F,z,w);a!==Y&&(a=Y,c(a.object)),j=f(x,F,z,K),j&&g(x,F,z,K),K!==null&&t.update(K,s.ELEMENT_ARRAY_BUFFER),(j||o)&&(o=!1,b(x,w,z,F),K!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(K).buffer))}function l(){return s.createVertexArray()}function c(x){return s.bindVertexArray(x)}function d(x){return s.deleteVertexArray(x)}function h(x,w,z){const F=z.wireframe===!0;let K=n[x.id];K===void 0&&(K={},n[x.id]=K);let j=K[w.id];j===void 0&&(j={},K[w.id]=j);let Y=j[F];return Y===void 0&&(Y=u(l()),j[F]=Y),Y}function u(x){const w=[],z=[],F=[];for(let K=0;K<e;K++)w[K]=0,z[K]=0,F[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:z,attributeDivisors:F,object:x,attributes:{},index:null}}function f(x,w,z,F){const K=a.attributes,j=w.attributes;let Y=0;const $=z.getAttributes();for(const k in $)if($[k].location>=0){const rt=K[k];let lt=j[k];if(lt===void 0&&(k==="instanceMatrix"&&x.instanceMatrix&&(lt=x.instanceMatrix),k==="instanceColor"&&x.instanceColor&&(lt=x.instanceColor)),rt===void 0||rt.attribute!==lt||lt&&rt.data!==lt.data)return!0;Y++}return a.attributesNum!==Y||a.index!==F}function g(x,w,z,F){const K={},j=w.attributes;let Y=0;const $=z.getAttributes();for(const k in $)if($[k].location>=0){let rt=j[k];rt===void 0&&(k==="instanceMatrix"&&x.instanceMatrix&&(rt=x.instanceMatrix),k==="instanceColor"&&x.instanceColor&&(rt=x.instanceColor));const lt={};lt.attribute=rt,rt&&rt.data&&(lt.data=rt.data),K[k]=lt,Y++}a.attributes=K,a.attributesNum=Y,a.index=F}function _(){const x=a.newAttributes;for(let w=0,z=x.length;w<z;w++)x[w]=0}function m(x){p(x,0)}function p(x,w){const z=a.newAttributes,F=a.enabledAttributes,K=a.attributeDivisors;z[x]=1,F[x]===0&&(s.enableVertexAttribArray(x),F[x]=1),K[x]!==w&&(s.vertexAttribDivisor(x,w),K[x]=w)}function E(){const x=a.newAttributes,w=a.enabledAttributes;for(let z=0,F=w.length;z<F;z++)w[z]!==x[z]&&(s.disableVertexAttribArray(z),w[z]=0)}function S(x,w,z,F,K,j,Y){Y===!0?s.vertexAttribIPointer(x,w,z,K,j):s.vertexAttribPointer(x,w,z,F,K,j)}function b(x,w,z,F){_();const K=F.attributes,j=z.getAttributes(),Y=w.defaultAttributeValues;for(const $ in j){const k=j[$];if(k.location>=0){let at=K[$];if(at===void 0&&($==="instanceMatrix"&&x.instanceMatrix&&(at=x.instanceMatrix),$==="instanceColor"&&x.instanceColor&&(at=x.instanceColor)),at!==void 0){const rt=at.normalized,lt=at.itemSize,At=t.get(at);if(At===void 0)continue;const Bt=At.buffer,N=At.type,W=At.bytesPerElement,et=N===s.INT||N===s.UNSIGNED_INT||at.gpuType===lr;if(at.isInterleavedBufferAttribute){const tt=at.data,mt=tt.stride,Rt=at.offset;if(tt.isInstancedInterleavedBuffer){for(let ht=0;ht<k.locationSize;ht++)p(k.location+ht,tt.meshPerAttribute);x.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let ht=0;ht<k.locationSize;ht++)m(k.location+ht);s.bindBuffer(s.ARRAY_BUFFER,Bt);for(let ht=0;ht<k.locationSize;ht++)S(k.location+ht,lt/k.locationSize,N,rt,mt*W,(Rt+lt/k.locationSize*ht)*W,et)}else{if(at.isInstancedBufferAttribute){for(let tt=0;tt<k.locationSize;tt++)p(k.location+tt,at.meshPerAttribute);x.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let tt=0;tt<k.locationSize;tt++)m(k.location+tt);s.bindBuffer(s.ARRAY_BUFFER,Bt);for(let tt=0;tt<k.locationSize;tt++)S(k.location+tt,lt/k.locationSize,N,rt,lt*W,lt/k.locationSize*tt*W,et)}}else if(Y!==void 0){const rt=Y[$];if(rt!==void 0)switch(rt.length){case 2:s.vertexAttrib2fv(k.location,rt);break;case 3:s.vertexAttrib3fv(k.location,rt);break;case 4:s.vertexAttrib4fv(k.location,rt);break;default:s.vertexAttrib1fv(k.location,rt)}}}}E()}function D(){L();for(const x in n){const w=n[x];for(const z in w){const F=w[z];for(const K in F)d(F[K].object),delete F[K];delete w[z]}delete n[x]}}function A(x){if(n[x.id]===void 0)return;const w=n[x.id];for(const z in w){const F=w[z];for(const K in F)d(F[K].object),delete F[K];delete w[z]}delete n[x.id]}function C(x){for(const w in n){const z=n[w];if(z[x.id]===void 0)continue;const F=z[x.id];for(const K in F)d(F[K].object),delete F[K];delete z[x.id]}}function L(){M(),o=!0,a!==i&&(a=i,c(a.object))}function M(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:r,reset:L,resetDefaultState:M,dispose:D,releaseStatesOfGeometry:A,releaseStatesOfProgram:C,initAttributes:_,enableAttribute:m,disableUnusedAttributes:E}}function Iu(s,t,e){let n;function i(c){n=c}function a(c,d){s.drawArrays(n,c,d),e.update(d,n,1)}function o(c,d,h){h!==0&&(s.drawArraysInstanced(n,c,d,h),e.update(d,n,h))}function r(c,d,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,d,0,h);let f=0;for(let g=0;g<h;g++)f+=d[g];e.update(f,n,1)}function l(c,d,h,u){if(h===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],d[g],u[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,d,0,u,0,h);let g=0;for(let _=0;_<h;_++)g+=d[_]*u[_];e.update(g,n,1)}}this.setMode=i,this.render=a,this.renderInstances=o,this.renderMultiDraw=r,this.renderMultiDrawInstances=l}function Du(s,t,e,n){let i;function a(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const C=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(C){return!(C!==tn&&n.convert(C)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function r(C){const L=C===Hi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==xn&&n.convert(C)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==pn&&!L)}function l(C){if(C==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const d=l(c);d!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);const h=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),E=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),S=s.getParameter(s.MAX_VARYING_VECTORS),b=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),D=g>0,A=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:r,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:E,maxVaryings:S,maxFragmentUniforms:b,vertexTextures:D,maxSamples:A}}function Uu(s){const t=this;let e=null,n=0,i=!1,a=!1;const o=new zn,r=new kt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){const f=h.length!==0||u||n!==0||i;return i=u,n=h.length,f},this.beginShadows=function(){a=!0,d(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(h,u){e=d(h,u,0)},this.setState=function(h,u,f){const g=h.clippingPlanes,_=h.clipIntersection,m=h.clipShadows,p=s.get(h);if(!i||g===null||g.length===0||a&&!m)a?d(null):c();else{const E=a?0:n,S=E*4;let b=p.clippingState||null;l.value=b,b=d(g,u,S,f);for(let D=0;D!==S;++D)b[D]=e[D];p.clippingState=b,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=E}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function d(h,u,f,g){const _=h!==null?h.length:0;let m=null;if(_!==0){if(m=l.value,g!==!0||m===null){const p=f+_*4,E=u.matrixWorldInverse;r.getNormalMatrix(E),(m===null||m.length<p)&&(m=new Float32Array(p));for(let S=0,b=f;S!==_;++S,b+=4)o.copy(h[S]).applyMatrix4(E,r),o.normal.toArray(m,b),m[b+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function Nu(s){let t=new WeakMap;function e(o,r){return r===wa?o.mapping=xi:r===Aa&&(o.mapping=vi),o}function n(o){if(o&&o.isTexture){const r=o.mapping;if(r===wa||r===Aa)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new Uc(l.height);return c.fromEquirectangularTexture(s,o),t.set(o,c),o.addEventListener("dispose",i),e(c.texture,o.mapping)}else return null}}return o}function i(o){const r=o.target;r.removeEventListener("dispose",i);const l=t.get(r);l!==void 0&&(t.delete(r),l.dispose())}function a(){t=new WeakMap}return{get:n,dispose:a}}const hi=4,no=[.125,.215,.35,.446,.526,.582],Vn=20,da=new sl,io=new Gt;let ha=null,ua=0,fa=0,pa=!1;const Hn=(1+Math.sqrt(5))/2,ci=1/Hn,so=[new O(-Hn,ci,0),new O(Hn,ci,0),new O(-ci,0,Hn),new O(ci,0,Hn),new O(0,Hn,-ci),new O(0,Hn,ci),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)],Bu=new O;class ao{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100,a={}){const{size:o=256,position:r=Bu}=a;ha=this._renderer.getRenderTarget(),ua=this._renderer.getActiveCubeFace(),fa=this._renderer.getActiveMipmapLevel(),pa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,i,l,r),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=lo(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=oo(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ha,ua,fa),this._renderer.xr.enabled=pa,t.scissorTest=!1,fs(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===xi||t.mapping===vi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ha=this._renderer.getRenderTarget(),ua=this._renderer.getActiveCubeFace(),fa=this._renderer.getActiveMipmapLevel(),pa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:sn,minFilter:sn,generateMipmaps:!1,type:Hi,format:tn,colorSpace:bi,depthBuffer:!1},i=ro(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ro(t,e,n);const{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ou(a)),this._blurMaterial=Fu(a,t,e)}return i}_compileMaterial(t){const e=new ee(this._lodPlanes[0],t);this._renderer.compile(e,da)}_sceneToCubeUV(t,e,n,i,a){const l=new ke(90,1,e,n),c=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(io),h.toneMapping=Rn,h.autoClear=!1;const g=new Is({name:"PMREM.Background",side:Ue,depthWrite:!1,depthTest:!1}),_=new ee(new ce,g);let m=!1;const p=t.background;p?p.isColor&&(g.color.copy(p),t.background=null,m=!0):(g.color.copy(io),m=!0);for(let E=0;E<6;E++){const S=E%3;S===0?(l.up.set(0,c[E],0),l.position.set(a.x,a.y,a.z),l.lookAt(a.x+d[E],a.y,a.z)):S===1?(l.up.set(0,0,c[E]),l.position.set(a.x,a.y,a.z),l.lookAt(a.x,a.y+d[E],a.z)):(l.up.set(0,c[E],0),l.position.set(a.x,a.y,a.z),l.lookAt(a.x,a.y,a.z+d[E]));const b=this._cubeSize;fs(i,S*b,E>2?b:0,b,b),h.setRenderTarget(i),m&&h.render(_,l),h.render(t,l)}_.geometry.dispose(),_.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=p}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===xi||t.mapping===vi;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=lo()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=oo());const a=i?this._cubemapMaterial:this._equirectMaterial,o=new ee(this._lodPlanes[0],a),r=a.uniforms;r.envMap.value=t;const l=this._cubeSize;fs(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,da)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let a=1;a<i;a++){const o=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),r=so[(i-a-1)%so.length];this._blur(t,a-1,a,o,r)}e.autoClear=n}_blur(t,e,n,i,a){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",a),this._halfBlur(o,t,n,n,i,"longitudinal",a)}_halfBlur(t,e,n,i,a,o,r){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const d=3,h=new ee(this._lodPlanes[i],c),u=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(a)?Math.PI/(2*f):2*Math.PI/(2*Vn-1),_=a/g,m=isFinite(a)?1+Math.floor(d*_):Vn;m>Vn&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Vn}`);const p=[];let E=0;for(let C=0;C<Vn;++C){const L=C/_,M=Math.exp(-L*L/2);p.push(M),C===0?E+=M:C<m&&(E+=2*M)}for(let C=0;C<p.length;C++)p[C]=p[C]/E;u.envMap.value=t.texture,u.samples.value=m,u.weights.value=p,u.latitudinal.value=o==="latitudinal",r&&(u.poleAxis.value=r);const{_lodMax:S}=this;u.dTheta.value=g,u.mipInt.value=S-n;const b=this._sizeLods[i],D=3*b*(i>S-hi?i-S+hi:0),A=4*(this._cubeSize-b);fs(e,D,A,3*b,2*b),l.setRenderTarget(e),l.render(h,da)}}function Ou(s){const t=[],e=[],n=[];let i=s;const a=s-hi+1+no.length;for(let o=0;o<a;o++){const r=Math.pow(2,i);e.push(r);let l=1/r;o>s-hi?l=no[o-s+hi-1]:o===0&&(l=0),n.push(l);const c=1/(r-2),d=-c,h=1+c,u=[d,d,h,d,h,h,d,d,h,h,d,h],f=6,g=6,_=3,m=2,p=1,E=new Float32Array(_*g*f),S=new Float32Array(m*g*f),b=new Float32Array(p*g*f);for(let A=0;A<f;A++){const C=A%3*2/3-1,L=A>2?0:-1,M=[C,L,0,C+2/3,L,0,C+2/3,L+1,0,C,L,0,C+2/3,L+1,0,C,L+1,0];E.set(M,_*g*A),S.set(u,m*g*A);const x=[A,A,A,A,A,A];b.set(x,p*g*A)}const D=new vn;D.setAttribute("position",new an(E,_)),D.setAttribute("uv",new an(S,m)),D.setAttribute("faceIndex",new an(b,p)),t.push(D),i>hi&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function ro(s,t,e){const n=new Yn(s,t,e);return n.texture.mapping=Ls,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function fs(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function Fu(s,t,e){const n=new Float32Array(Vn),i=new O(0,1,0);return new Pn({name:"SphericalGaussianBlur",defines:{n:Vn,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:vr(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:An,depthTest:!1,depthWrite:!1})}function oo(){return new Pn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:vr(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:An,depthTest:!1,depthWrite:!1})}function lo(){return new Pn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:vr(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:An,depthTest:!1,depthWrite:!1})}function vr(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function ku(s){let t=new WeakMap,e=null;function n(r){if(r&&r.isTexture){const l=r.mapping,c=l===wa||l===Aa,d=l===xi||l===vi;if(c||d){let h=t.get(r);const u=h!==void 0?h.texture.pmremVersion:0;if(r.isRenderTargetTexture&&r.pmremVersion!==u)return e===null&&(e=new ao(s)),h=c?e.fromEquirectangular(r,h):e.fromCubemap(r,h),h.texture.pmremVersion=r.pmremVersion,t.set(r,h),h.texture;if(h!==void 0)return h.texture;{const f=r.image;return c&&f&&f.height>0||d&&f&&i(f)?(e===null&&(e=new ao(s)),h=c?e.fromEquirectangular(r):e.fromCubemap(r),h.texture.pmremVersion=r.pmremVersion,t.set(r,h),r.addEventListener("dispose",a),h.texture):null}}}return r}function i(r){let l=0;const c=6;for(let d=0;d<c;d++)r[d]!==void 0&&l++;return l===c}function a(r){const l=r.target;l.removeEventListener("dispose",a);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function zu(s){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&kn("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Hu(s,t,e,n){const i={},a=new WeakMap;function o(h){const u=h.target;u.index!==null&&t.remove(u.index);for(const g in u.attributes)t.remove(u.attributes[g]);u.removeEventListener("dispose",o),delete i[u.id];const f=a.get(u);f&&(t.remove(f),a.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function r(h,u){return i[u.id]===!0||(u.addEventListener("dispose",o),i[u.id]=!0,e.memory.geometries++),u}function l(h){const u=h.attributes;for(const f in u)t.update(u[f],s.ARRAY_BUFFER)}function c(h){const u=[],f=h.index,g=h.attributes.position;let _=0;if(f!==null){const E=f.array;_=f.version;for(let S=0,b=E.length;S<b;S+=3){const D=E[S+0],A=E[S+1],C=E[S+2];u.push(D,A,A,C,C,D)}}else if(g!==void 0){const E=g.array;_=g.version;for(let S=0,b=E.length/3-1;S<b;S+=3){const D=S+0,A=S+1,C=S+2;u.push(D,A,A,C,C,D)}}else return;const m=new(Xo(u)?Jo:Zo)(u,1);m.version=_;const p=a.get(h);p&&t.remove(p),a.set(h,m)}function d(h){const u=a.get(h);if(u){const f=h.index;f!==null&&u.version<f.version&&c(h)}else c(h);return a.get(h)}return{get:r,update:l,getWireframeAttribute:d}}function Gu(s,t,e){let n;function i(u){n=u}let a,o;function r(u){a=u.type,o=u.bytesPerElement}function l(u,f){s.drawElements(n,f,a,u*o),e.update(f,n,1)}function c(u,f,g){g!==0&&(s.drawElementsInstanced(n,f,a,u*o,g),e.update(f,n,g))}function d(u,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,a,u,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,n,1)}function h(u,f,g,_){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<u.length;p++)c(u[p]/o,f[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,a,u,0,_,0,g);let p=0;for(let E=0;E<g;E++)p+=f[E]*_[E];e.update(p,n,1)}}this.setMode=i,this.setIndex=r,this.render=l,this.renderInstances=c,this.renderMultiDraw=d,this.renderMultiDrawInstances=h}function Vu(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(a,o,r){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=r*(a/3);break;case s.LINES:e.lines+=r*(a/2);break;case s.LINE_STRIP:e.lines+=r*(a-1);break;case s.LINE_LOOP:e.lines+=r*a;break;case s.POINTS:e.points+=r*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Wu(s,t,e){const n=new WeakMap,i=new ae;function a(o,r,l){const c=o.morphTargetInfluences,d=r.morphAttributes.position||r.morphAttributes.normal||r.morphAttributes.color,h=d!==void 0?d.length:0;let u=n.get(r);if(u===void 0||u.count!==h){let x=function(){L.dispose(),n.delete(r),r.removeEventListener("dispose",x)};var f=x;u!==void 0&&u.texture.dispose();const g=r.morphAttributes.position!==void 0,_=r.morphAttributes.normal!==void 0,m=r.morphAttributes.color!==void 0,p=r.morphAttributes.position||[],E=r.morphAttributes.normal||[],S=r.morphAttributes.color||[];let b=0;g===!0&&(b=1),_===!0&&(b=2),m===!0&&(b=3);let D=r.attributes.position.count*b,A=1;D>t.maxTextureSize&&(A=Math.ceil(D/t.maxTextureSize),D=t.maxTextureSize);const C=new Float32Array(D*A*4*h),L=new Yo(C,D,A,h);L.type=pn,L.needsUpdate=!0;const M=b*4;for(let w=0;w<h;w++){const z=p[w],F=E[w],K=S[w],j=D*A*4*w;for(let Y=0;Y<z.count;Y++){const $=Y*M;g===!0&&(i.fromBufferAttribute(z,Y),C[j+$+0]=i.x,C[j+$+1]=i.y,C[j+$+2]=i.z,C[j+$+3]=0),_===!0&&(i.fromBufferAttribute(F,Y),C[j+$+4]=i.x,C[j+$+5]=i.y,C[j+$+6]=i.z,C[j+$+7]=0),m===!0&&(i.fromBufferAttribute(K,Y),C[j+$+8]=i.x,C[j+$+9]=i.y,C[j+$+10]=i.z,C[j+$+11]=K.itemSize===4?i.w:1)}}u={count:h,texture:L,size:new Zt(D,A)},n.set(r,u),r.addEventListener("dispose",x)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const _=r.morphTargetsRelative?1:1-g;l.getUniforms().setValue(s,"morphTargetBaseInfluence",_),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:a}}function qu(s,t,e,n){let i=new WeakMap;function a(l){const c=n.render.frame,d=l.geometry,h=t.get(l,d);if(i.get(h)!==c&&(t.update(h),i.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",r)===!1&&l.addEventListener("dispose",r),i.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const u=l.skeleton;i.get(u)!==c&&(u.update(),i.set(u,c))}return h}function o(){i=new WeakMap}function r(l){const c=l.target;c.removeEventListener("dispose",r),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:a,dispose:o}}const rl=new Le,co=new nl(1,1),ol=new Yo,ll=new gc,cl=new el,ho=[],uo=[],fo=new Float32Array(16),po=new Float32Array(9),mo=new Float32Array(4);function Ti(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let a=ho[i];if(a===void 0&&(a=new Float32Array(i),ho[i]=a),t!==0){n.toArray(a,0);for(let o=1,r=0;o!==t;++o)r+=e,s[o].toArray(a,r)}return a}function xe(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function ve(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Us(s,t){let e=uo[t];e===void 0&&(e=new Int32Array(t),uo[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function $u(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Xu(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xe(e,t))return;s.uniform2fv(this.addr,t),ve(e,t)}}function Yu(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(xe(e,t))return;s.uniform3fv(this.addr,t),ve(e,t)}}function ju(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xe(e,t))return;s.uniform4fv(this.addr,t),ve(e,t)}}function Ku(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(xe(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),ve(e,t)}else{if(xe(e,n))return;mo.set(n),s.uniformMatrix2fv(this.addr,!1,mo),ve(e,n)}}function Zu(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(xe(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),ve(e,t)}else{if(xe(e,n))return;po.set(n),s.uniformMatrix3fv(this.addr,!1,po),ve(e,n)}}function Ju(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(xe(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),ve(e,t)}else{if(xe(e,n))return;fo.set(n),s.uniformMatrix4fv(this.addr,!1,fo),ve(e,n)}}function Qu(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function tf(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xe(e,t))return;s.uniform2iv(this.addr,t),ve(e,t)}}function ef(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(xe(e,t))return;s.uniform3iv(this.addr,t),ve(e,t)}}function nf(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xe(e,t))return;s.uniform4iv(this.addr,t),ve(e,t)}}function sf(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function af(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xe(e,t))return;s.uniform2uiv(this.addr,t),ve(e,t)}}function rf(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(xe(e,t))return;s.uniform3uiv(this.addr,t),ve(e,t)}}function of(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xe(e,t))return;s.uniform4uiv(this.addr,t),ve(e,t)}}function lf(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let a;this.type===s.SAMPLER_2D_SHADOW?(co.compareFunction=$o,a=co):a=rl,e.setTexture2D(t||a,i)}function cf(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||ll,i)}function df(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||cl,i)}function hf(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||ol,i)}function uf(s){switch(s){case 5126:return $u;case 35664:return Xu;case 35665:return Yu;case 35666:return ju;case 35674:return Ku;case 35675:return Zu;case 35676:return Ju;case 5124:case 35670:return Qu;case 35667:case 35671:return tf;case 35668:case 35672:return ef;case 35669:case 35673:return nf;case 5125:return sf;case 36294:return af;case 36295:return rf;case 36296:return of;case 35678:case 36198:case 36298:case 36306:case 35682:return lf;case 35679:case 36299:case 36307:return cf;case 35680:case 36300:case 36308:case 36293:return df;case 36289:case 36303:case 36311:case 36292:return hf}}function ff(s,t){s.uniform1fv(this.addr,t)}function pf(s,t){const e=Ti(t,this.size,2);s.uniform2fv(this.addr,e)}function mf(s,t){const e=Ti(t,this.size,3);s.uniform3fv(this.addr,e)}function gf(s,t){const e=Ti(t,this.size,4);s.uniform4fv(this.addr,e)}function _f(s,t){const e=Ti(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function xf(s,t){const e=Ti(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function vf(s,t){const e=Ti(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function yf(s,t){s.uniform1iv(this.addr,t)}function Mf(s,t){s.uniform2iv(this.addr,t)}function bf(s,t){s.uniform3iv(this.addr,t)}function Sf(s,t){s.uniform4iv(this.addr,t)}function Ef(s,t){s.uniform1uiv(this.addr,t)}function Tf(s,t){s.uniform2uiv(this.addr,t)}function wf(s,t){s.uniform3uiv(this.addr,t)}function Af(s,t){s.uniform4uiv(this.addr,t)}function Rf(s,t,e){const n=this.cache,i=t.length,a=Us(e,i);xe(n,a)||(s.uniform1iv(this.addr,a),ve(n,a));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||rl,a[o])}function Cf(s,t,e){const n=this.cache,i=t.length,a=Us(e,i);xe(n,a)||(s.uniform1iv(this.addr,a),ve(n,a));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||ll,a[o])}function Pf(s,t,e){const n=this.cache,i=t.length,a=Us(e,i);xe(n,a)||(s.uniform1iv(this.addr,a),ve(n,a));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||cl,a[o])}function Lf(s,t,e){const n=this.cache,i=t.length,a=Us(e,i);xe(n,a)||(s.uniform1iv(this.addr,a),ve(n,a));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||ol,a[o])}function If(s){switch(s){case 5126:return ff;case 35664:return pf;case 35665:return mf;case 35666:return gf;case 35674:return _f;case 35675:return xf;case 35676:return vf;case 5124:case 35670:return yf;case 35667:case 35671:return Mf;case 35668:case 35672:return bf;case 35669:case 35673:return Sf;case 5125:return Ef;case 36294:return Tf;case 36295:return wf;case 36296:return Af;case 35678:case 36198:case 36298:case 36306:case 35682:return Rf;case 35679:case 36299:case 36307:return Cf;case 35680:case 36300:case 36308:case 36293:return Pf;case 36289:case 36303:case 36311:case 36292:return Lf}}class Df{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=uf(e.type)}}class Uf{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=If(e.type)}}class Nf{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let a=0,o=i.length;a!==o;++a){const r=i[a];r.setValue(t,e[r.id],n)}}}const ma=/(\w+)(\])?(\[|\.)?/g;function go(s,t){s.seq.push(t),s.map[t.id]=t}function Bf(s,t,e){const n=s.name,i=n.length;for(ma.lastIndex=0;;){const a=ma.exec(n),o=ma.lastIndex;let r=a[1];const l=a[2]==="]",c=a[3];if(l&&(r=r|0),c===void 0||c==="["&&o+2===i){go(e,c===void 0?new Df(r,s,t):new Uf(r,s,t));break}else{let h=e.map[r];h===void 0&&(h=new Nf(r),go(e,h)),e=h}}}class Ss{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const a=t.getActiveUniform(e,i),o=t.getUniformLocation(e,a.name);Bf(a,o,this)}}setValue(t,e,n,i){const a=this.map[e];a!==void 0&&a.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let a=0,o=e.length;a!==o;++a){const r=e[a],l=n[r.id];l.needsUpdate!==!1&&r.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,a=t.length;i!==a;++i){const o=t[i];o.id in e&&n.push(o)}return n}}function _o(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const Of=37297;let Ff=0;function kf(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),a=Math.min(t+6,e.length);for(let o=i;o<a;o++){const r=o+1;n.push(`${r===t?">":" "} ${r}: ${e[o]}`)}return n.join(`
`)}const xo=new kt;function zf(s){Kt._getMatrix(xo,Kt.workingColorSpace,s);const t=`mat3( ${xo.elements.map(e=>e.toFixed(4))} )`;switch(Kt.getTransfer(s)){case Ts:return[t,"LinearTransferOETF"];case se:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function vo(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";const a=/ERROR: 0:(\d+)/.exec(i);if(a){const o=parseInt(a[1]);return e.toUpperCase()+`

`+i+`

`+kf(s.getShaderSource(t),o)}else return i}function Hf(s,t){const e=zf(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Gf(s,t){let e;switch(t){case Gl:e="Linear";break;case Vl:e="Reinhard";break;case Wl:e="Cineon";break;case ql:e="ACESFilmic";break;case Xl:e="AgX";break;case Yl:e="Neutral";break;case $l:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const ps=new O;function Vf(){Kt.getLuminanceCoefficients(ps);const s=ps.x.toFixed(4),t=ps.y.toFixed(4),e=ps.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Wf(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Bi).join(`
`)}function qf(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function $f(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const a=s.getActiveAttrib(t,i),o=a.name;let r=1;a.type===s.FLOAT_MAT2&&(r=2),a.type===s.FLOAT_MAT3&&(r=3),a.type===s.FLOAT_MAT4&&(r=4),e[o]={type:a.type,location:s.getAttribLocation(t,o),locationSize:r}}return e}function Bi(s){return s!==""}function yo(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Mo(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Xf=/^[ \t]*#include +<([\w\d./]+)>/gm;function ir(s){return s.replace(Xf,jf)}const Yf=new Map;function jf(s,t){let e=Ht[t];if(e===void 0){const n=Yf.get(t);if(n!==void 0)e=Ht[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return ir(e)}const Kf=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function bo(s){return s.replace(Kf,Zf)}function Zf(s,t,e,n){let i="";for(let a=parseInt(t);a<parseInt(e);a++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return i}function So(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Jf(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Do?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===Ml?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===fn&&(t="SHADOWMAP_TYPE_VSM"),t}function Qf(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case xi:case vi:t="ENVMAP_TYPE_CUBE";break;case Ls:t="ENVMAP_TYPE_CUBE_UV";break}return t}function tp(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case vi:t="ENVMAP_MODE_REFRACTION";break}return t}function ep(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case or:t="ENVMAP_BLENDING_MULTIPLY";break;case zl:t="ENVMAP_BLENDING_MIX";break;case Hl:t="ENVMAP_BLENDING_ADD";break}return t}function np(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function ip(s,t,e,n){const i=s.getContext(),a=e.defines;let o=e.vertexShader,r=e.fragmentShader;const l=Jf(e),c=Qf(e),d=tp(e),h=ep(e),u=np(e),f=Wf(e),g=qf(a),_=i.createProgram();let m,p,E=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Bi).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Bi).join(`
`),p.length>0&&(p+=`
`)):(m=[So(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Bi).join(`
`),p=[So(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+d:"",e.envMap?"#define "+h:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Rn?"#define TONE_MAPPING":"",e.toneMapping!==Rn?Ht.tonemapping_pars_fragment:"",e.toneMapping!==Rn?Gf("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ht.colorspace_pars_fragment,Hf("linearToOutputTexel",e.outputColorSpace),Vf(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Bi).join(`
`)),o=ir(o),o=yo(o,e),o=Mo(o,e),r=ir(r),r=yo(r,e),r=Mo(r,e),o=bo(o),r=bo(r),e.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Ur?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ur?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const S=E+m+o,b=E+p+r,D=_o(i,i.VERTEX_SHADER,S),A=_o(i,i.FRAGMENT_SHADER,b);i.attachShader(_,D),i.attachShader(_,A),e.index0AttributeName!==void 0?i.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function C(w){if(s.debug.checkShaderErrors){const z=i.getProgramInfoLog(_).trim(),F=i.getShaderInfoLog(D).trim(),K=i.getShaderInfoLog(A).trim();let j=!0,Y=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(j=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,_,D,A);else{const $=vo(i,D,"vertex"),k=vo(i,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+z+`
`+$+`
`+k)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(F===""||K==="")&&(Y=!1);Y&&(w.diagnostics={runnable:j,programLog:z,vertexShader:{log:F,prefix:m},fragmentShader:{log:K,prefix:p}})}i.deleteShader(D),i.deleteShader(A),L=new Ss(i,_),M=$f(i,_)}let L;this.getUniforms=function(){return L===void 0&&C(this),L};let M;this.getAttributes=function(){return M===void 0&&C(this),M};let x=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=i.getProgramParameter(_,Of)),x},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Ff++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=D,this.fragmentShader=A,this}let sp=0;class ap{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),a=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(a)===!1&&(o.add(a),a.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new rp(t),e.set(t,n)),n}}class rp{constructor(t){this.id=sp++,this.code=t,this.usedTimes=0}}function op(s,t,e,n,i,a,o){const r=new jo,l=new ap,c=new Set,d=[],h=i.logarithmicDepthBuffer,u=i.vertexTextures;let f=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(M){return c.add(M),M===0?"uv":`uv${M}`}function m(M,x,w,z,F){const K=z.fog,j=F.geometry,Y=M.isMeshStandardMaterial?z.environment:null,$=(M.isMeshStandardMaterial?e:t).get(M.envMap||Y),k=$&&$.mapping===Ls?$.image.height:null,at=g[M.type];M.precision!==null&&(f=i.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));const rt=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,lt=rt!==void 0?rt.length:0;let At=0;j.morphAttributes.position!==void 0&&(At=1),j.morphAttributes.normal!==void 0&&(At=2),j.morphAttributes.color!==void 0&&(At=3);let Bt,N,W,et;if(at){const ne=en[at];Bt=ne.vertexShader,N=ne.fragmentShader}else Bt=M.vertexShader,N=M.fragmentShader,l.update(M),W=l.getVertexShaderID(M),et=l.getFragmentShaderID(M);const tt=s.getRenderTarget(),mt=s.state.buffers.depth.getReversed(),Rt=F.isInstancedMesh===!0,ht=F.isBatchedMesh===!0,Ct=!!M.map,Ot=!!M.matcap,It=!!$,P=!!M.aoMap,Ae=!!M.lightMap,Wt=!!M.bumpMap,qt=!!M.normalMap,Et=!!M.displacementMap,oe=!!M.emissiveMap,St=!!M.metalnessMap,T=!!M.roughnessMap,v=M.anisotropy>0,H=M.clearcoat>0,J=M.dispersion>0,nt=M.iridescence>0,Z=M.sheen>0,bt=M.transmission>0,ut=v&&!!M.anisotropyMap,_t=H&&!!M.clearcoatMap,Xt=H&&!!M.clearcoatNormalMap,st=H&&!!M.clearcoatRoughnessMap,xt=nt&&!!M.iridescenceMap,Lt=nt&&!!M.iridescenceThicknessMap,Dt=Z&&!!M.sheenColorMap,vt=Z&&!!M.sheenRoughnessMap,$t=!!M.specularMap,zt=!!M.specularColorMap,re=!!M.specularIntensityMap,I=bt&&!!M.transmissionMap,ct=bt&&!!M.thicknessMap,X=!!M.gradientMap,Q=!!M.alphaMap,pt=M.alphaTest>0,ft=!!M.alphaHash,Ft=!!M.extensions;let he=Rn;M.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(he=s.toneMapping);const Ee={shaderID:at,shaderType:M.type,shaderName:M.name,vertexShader:Bt,fragmentShader:N,defines:M.defines,customVertexShaderID:W,customFragmentShaderID:et,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:ht,batchingColor:ht&&F._colorsTexture!==null,instancing:Rt,instancingColor:Rt&&F.instanceColor!==null,instancingMorph:Rt&&F.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:tt===null?s.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:bi,alphaToCoverage:!!M.alphaToCoverage,map:Ct,matcap:Ot,envMap:It,envMapMode:It&&$.mapping,envMapCubeUVHeight:k,aoMap:P,lightMap:Ae,bumpMap:Wt,normalMap:qt,displacementMap:u&&Et,emissiveMap:oe,normalMapObjectSpace:qt&&M.normalMapType===Jl,normalMapTangentSpace:qt&&M.normalMapType===qo,metalnessMap:St,roughnessMap:T,anisotropy:v,anisotropyMap:ut,clearcoat:H,clearcoatMap:_t,clearcoatNormalMap:Xt,clearcoatRoughnessMap:st,dispersion:J,iridescence:nt,iridescenceMap:xt,iridescenceThicknessMap:Lt,sheen:Z,sheenColorMap:Dt,sheenRoughnessMap:vt,specularMap:$t,specularColorMap:zt,specularIntensityMap:re,transmission:bt,transmissionMap:I,thicknessMap:ct,gradientMap:X,opaque:M.transparent===!1&&M.blending===pi&&M.alphaToCoverage===!1,alphaMap:Q,alphaTest:pt,alphaHash:ft,combine:M.combine,mapUv:Ct&&_(M.map.channel),aoMapUv:P&&_(M.aoMap.channel),lightMapUv:Ae&&_(M.lightMap.channel),bumpMapUv:Wt&&_(M.bumpMap.channel),normalMapUv:qt&&_(M.normalMap.channel),displacementMapUv:Et&&_(M.displacementMap.channel),emissiveMapUv:oe&&_(M.emissiveMap.channel),metalnessMapUv:St&&_(M.metalnessMap.channel),roughnessMapUv:T&&_(M.roughnessMap.channel),anisotropyMapUv:ut&&_(M.anisotropyMap.channel),clearcoatMapUv:_t&&_(M.clearcoatMap.channel),clearcoatNormalMapUv:Xt&&_(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:st&&_(M.clearcoatRoughnessMap.channel),iridescenceMapUv:xt&&_(M.iridescenceMap.channel),iridescenceThicknessMapUv:Lt&&_(M.iridescenceThicknessMap.channel),sheenColorMapUv:Dt&&_(M.sheenColorMap.channel),sheenRoughnessMapUv:vt&&_(M.sheenRoughnessMap.channel),specularMapUv:$t&&_(M.specularMap.channel),specularColorMapUv:zt&&_(M.specularColorMap.channel),specularIntensityMapUv:re&&_(M.specularIntensityMap.channel),transmissionMapUv:I&&_(M.transmissionMap.channel),thicknessMapUv:ct&&_(M.thicknessMap.channel),alphaMapUv:Q&&_(M.alphaMap.channel),vertexTangents:!!j.attributes.tangent&&(qt||v),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!j.attributes.uv&&(Ct||Q),fog:!!K,useFog:M.fog===!0,fogExp2:!!K&&K.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:mt,skinning:F.isSkinnedMesh===!0,morphTargets:j.morphAttributes.position!==void 0,morphNormals:j.morphAttributes.normal!==void 0,morphColors:j.morphAttributes.color!==void 0,morphTargetsCount:lt,morphTextureStride:At,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:s.shadowMap.enabled&&w.length>0,shadowMapType:s.shadowMap.type,toneMapping:he,decodeVideoTexture:Ct&&M.map.isVideoTexture===!0&&Kt.getTransfer(M.map.colorSpace)===se,decodeVideoTextureEmissive:oe&&M.emissiveMap.isVideoTexture===!0&&Kt.getTransfer(M.emissiveMap.colorSpace)===se,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===nn,flipSided:M.side===Ue,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Ft&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ft&&M.extensions.multiDraw===!0||ht)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Ee.vertexUv1s=c.has(1),Ee.vertexUv2s=c.has(2),Ee.vertexUv3s=c.has(3),c.clear(),Ee}function p(M){const x=[];if(M.shaderID?x.push(M.shaderID):(x.push(M.customVertexShaderID),x.push(M.customFragmentShaderID)),M.defines!==void 0)for(const w in M.defines)x.push(w),x.push(M.defines[w]);return M.isRawShaderMaterial===!1&&(E(x,M),S(x,M),x.push(s.outputColorSpace)),x.push(M.customProgramCacheKey),x.join()}function E(M,x){M.push(x.precision),M.push(x.outputColorSpace),M.push(x.envMapMode),M.push(x.envMapCubeUVHeight),M.push(x.mapUv),M.push(x.alphaMapUv),M.push(x.lightMapUv),M.push(x.aoMapUv),M.push(x.bumpMapUv),M.push(x.normalMapUv),M.push(x.displacementMapUv),M.push(x.emissiveMapUv),M.push(x.metalnessMapUv),M.push(x.roughnessMapUv),M.push(x.anisotropyMapUv),M.push(x.clearcoatMapUv),M.push(x.clearcoatNormalMapUv),M.push(x.clearcoatRoughnessMapUv),M.push(x.iridescenceMapUv),M.push(x.iridescenceThicknessMapUv),M.push(x.sheenColorMapUv),M.push(x.sheenRoughnessMapUv),M.push(x.specularMapUv),M.push(x.specularColorMapUv),M.push(x.specularIntensityMapUv),M.push(x.transmissionMapUv),M.push(x.thicknessMapUv),M.push(x.combine),M.push(x.fogExp2),M.push(x.sizeAttenuation),M.push(x.morphTargetsCount),M.push(x.morphAttributeCount),M.push(x.numDirLights),M.push(x.numPointLights),M.push(x.numSpotLights),M.push(x.numSpotLightMaps),M.push(x.numHemiLights),M.push(x.numRectAreaLights),M.push(x.numDirLightShadows),M.push(x.numPointLightShadows),M.push(x.numSpotLightShadows),M.push(x.numSpotLightShadowsWithMaps),M.push(x.numLightProbes),M.push(x.shadowMapType),M.push(x.toneMapping),M.push(x.numClippingPlanes),M.push(x.numClipIntersection),M.push(x.depthPacking)}function S(M,x){r.disableAll(),x.supportsVertexTextures&&r.enable(0),x.instancing&&r.enable(1),x.instancingColor&&r.enable(2),x.instancingMorph&&r.enable(3),x.matcap&&r.enable(4),x.envMap&&r.enable(5),x.normalMapObjectSpace&&r.enable(6),x.normalMapTangentSpace&&r.enable(7),x.clearcoat&&r.enable(8),x.iridescence&&r.enable(9),x.alphaTest&&r.enable(10),x.vertexColors&&r.enable(11),x.vertexAlphas&&r.enable(12),x.vertexUv1s&&r.enable(13),x.vertexUv2s&&r.enable(14),x.vertexUv3s&&r.enable(15),x.vertexTangents&&r.enable(16),x.anisotropy&&r.enable(17),x.alphaHash&&r.enable(18),x.batching&&r.enable(19),x.dispersion&&r.enable(20),x.batchingColor&&r.enable(21),M.push(r.mask),r.disableAll(),x.fog&&r.enable(0),x.useFog&&r.enable(1),x.flatShading&&r.enable(2),x.logarithmicDepthBuffer&&r.enable(3),x.reverseDepthBuffer&&r.enable(4),x.skinning&&r.enable(5),x.morphTargets&&r.enable(6),x.morphNormals&&r.enable(7),x.morphColors&&r.enable(8),x.premultipliedAlpha&&r.enable(9),x.shadowMapEnabled&&r.enable(10),x.doubleSided&&r.enable(11),x.flipSided&&r.enable(12),x.useDepthPacking&&r.enable(13),x.dithering&&r.enable(14),x.transmission&&r.enable(15),x.sheen&&r.enable(16),x.opaque&&r.enable(17),x.pointsUvs&&r.enable(18),x.decodeVideoTexture&&r.enable(19),x.decodeVideoTextureEmissive&&r.enable(20),x.alphaToCoverage&&r.enable(21),M.push(r.mask)}function b(M){const x=g[M.type];let w;if(x){const z=en[x];w=Pc.clone(z.uniforms)}else w=M.uniforms;return w}function D(M,x){let w;for(let z=0,F=d.length;z<F;z++){const K=d[z];if(K.cacheKey===x){w=K,++w.usedTimes;break}}return w===void 0&&(w=new ip(s,x,M,a),d.push(w)),w}function A(M){if(--M.usedTimes===0){const x=d.indexOf(M);d[x]=d[d.length-1],d.pop(),M.destroy()}}function C(M){l.remove(M)}function L(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:b,acquireProgram:D,releaseProgram:A,releaseShaderCache:C,programs:d,dispose:L}}function lp(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let r=s.get(o);return r===void 0&&(r={},s.set(o,r)),r}function n(o){s.delete(o)}function i(o,r,l){s.get(o)[r]=l}function a(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:a}}function cp(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function Eo(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function To(){const s=[];let t=0;const e=[],n=[],i=[];function a(){t=0,e.length=0,n.length=0,i.length=0}function o(h,u,f,g,_,m){let p=s[t];return p===void 0?(p={id:h.id,object:h,geometry:u,material:f,groupOrder:g,renderOrder:h.renderOrder,z:_,group:m},s[t]=p):(p.id=h.id,p.object=h,p.geometry=u,p.material=f,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=_,p.group=m),t++,p}function r(h,u,f,g,_,m){const p=o(h,u,f,g,_,m);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):e.push(p)}function l(h,u,f,g,_,m){const p=o(h,u,f,g,_,m);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):e.unshift(p)}function c(h,u){e.length>1&&e.sort(h||cp),n.length>1&&n.sort(u||Eo),i.length>1&&i.sort(u||Eo)}function d(){for(let h=t,u=s.length;h<u;h++){const f=s[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:a,push:r,unshift:l,finish:d,sort:c}}function dp(){let s=new WeakMap;function t(n,i){const a=s.get(n);let o;return a===void 0?(o=new To,s.set(n,[o])):i>=a.length?(o=new To,a.push(o)):o=a[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function hp(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new O,color:new Gt};break;case"SpotLight":e={position:new O,direction:new O,color:new Gt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new Gt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new Gt,groundColor:new Gt};break;case"RectAreaLight":e={color:new Gt,position:new O,halfWidth:new O,halfHeight:new O};break}return s[t.id]=e,e}}}function up(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Zt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Zt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Zt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let fp=0;function pp(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function mp(s){const t=new hp,e=up(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new O);const i=new O,a=new de,o=new de;function r(c){let d=0,h=0,u=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let f=0,g=0,_=0,m=0,p=0,E=0,S=0,b=0,D=0,A=0,C=0;c.sort(pp);for(let M=0,x=c.length;M<x;M++){const w=c[M],z=w.color,F=w.intensity,K=w.distance,j=w.shadow&&w.shadow.map?w.shadow.map.texture:null;if(w.isAmbientLight)d+=z.r*F,h+=z.g*F,u+=z.b*F;else if(w.isLightProbe){for(let Y=0;Y<9;Y++)n.probe[Y].addScaledVector(w.sh.coefficients[Y],F);C++}else if(w.isDirectionalLight){const Y=t.get(w);if(Y.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){const $=w.shadow,k=e.get(w);k.shadowIntensity=$.intensity,k.shadowBias=$.bias,k.shadowNormalBias=$.normalBias,k.shadowRadius=$.radius,k.shadowMapSize=$.mapSize,n.directionalShadow[f]=k,n.directionalShadowMap[f]=j,n.directionalShadowMatrix[f]=w.shadow.matrix,E++}n.directional[f]=Y,f++}else if(w.isSpotLight){const Y=t.get(w);Y.position.setFromMatrixPosition(w.matrixWorld),Y.color.copy(z).multiplyScalar(F),Y.distance=K,Y.coneCos=Math.cos(w.angle),Y.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),Y.decay=w.decay,n.spot[_]=Y;const $=w.shadow;if(w.map&&(n.spotLightMap[D]=w.map,D++,$.updateMatrices(w),w.castShadow&&A++),n.spotLightMatrix[_]=$.matrix,w.castShadow){const k=e.get(w);k.shadowIntensity=$.intensity,k.shadowBias=$.bias,k.shadowNormalBias=$.normalBias,k.shadowRadius=$.radius,k.shadowMapSize=$.mapSize,n.spotShadow[_]=k,n.spotShadowMap[_]=j,b++}_++}else if(w.isRectAreaLight){const Y=t.get(w);Y.color.copy(z).multiplyScalar(F),Y.halfWidth.set(w.width*.5,0,0),Y.halfHeight.set(0,w.height*.5,0),n.rectArea[m]=Y,m++}else if(w.isPointLight){const Y=t.get(w);if(Y.color.copy(w.color).multiplyScalar(w.intensity),Y.distance=w.distance,Y.decay=w.decay,w.castShadow){const $=w.shadow,k=e.get(w);k.shadowIntensity=$.intensity,k.shadowBias=$.bias,k.shadowNormalBias=$.normalBias,k.shadowRadius=$.radius,k.shadowMapSize=$.mapSize,k.shadowCameraNear=$.camera.near,k.shadowCameraFar=$.camera.far,n.pointShadow[g]=k,n.pointShadowMap[g]=j,n.pointShadowMatrix[g]=w.shadow.matrix,S++}n.point[g]=Y,g++}else if(w.isHemisphereLight){const Y=t.get(w);Y.skyColor.copy(w.color).multiplyScalar(F),Y.groundColor.copy(w.groundColor).multiplyScalar(F),n.hemi[p]=Y,p++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ot.LTC_FLOAT_1,n.rectAreaLTC2=ot.LTC_FLOAT_2):(n.rectAreaLTC1=ot.LTC_HALF_1,n.rectAreaLTC2=ot.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=h,n.ambient[2]=u;const L=n.hash;(L.directionalLength!==f||L.pointLength!==g||L.spotLength!==_||L.rectAreaLength!==m||L.hemiLength!==p||L.numDirectionalShadows!==E||L.numPointShadows!==S||L.numSpotShadows!==b||L.numSpotMaps!==D||L.numLightProbes!==C)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=b,n.spotShadowMap.length=b,n.directionalShadowMatrix.length=E,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=b+D-A,n.spotLightMap.length=D,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=C,L.directionalLength=f,L.pointLength=g,L.spotLength=_,L.rectAreaLength=m,L.hemiLength=p,L.numDirectionalShadows=E,L.numPointShadows=S,L.numSpotShadows=b,L.numSpotMaps=D,L.numLightProbes=C,n.version=fp++)}function l(c,d){let h=0,u=0,f=0,g=0,_=0;const m=d.matrixWorldInverse;for(let p=0,E=c.length;p<E;p++){const S=c[p];if(S.isDirectionalLight){const b=n.directional[h];b.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),b.direction.sub(i),b.direction.transformDirection(m),h++}else if(S.isSpotLight){const b=n.spot[f];b.position.setFromMatrixPosition(S.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),b.direction.sub(i),b.direction.transformDirection(m),f++}else if(S.isRectAreaLight){const b=n.rectArea[g];b.position.setFromMatrixPosition(S.matrixWorld),b.position.applyMatrix4(m),o.identity(),a.copy(S.matrixWorld),a.premultiply(m),o.extractRotation(a),b.halfWidth.set(S.width*.5,0,0),b.halfHeight.set(0,S.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),g++}else if(S.isPointLight){const b=n.point[u];b.position.setFromMatrixPosition(S.matrixWorld),b.position.applyMatrix4(m),u++}else if(S.isHemisphereLight){const b=n.hemi[_];b.direction.setFromMatrixPosition(S.matrixWorld),b.direction.transformDirection(m),_++}}}return{setup:r,setupView:l,state:n}}function wo(s){const t=new mp(s),e=[],n=[];function i(d){c.camera=d,e.length=0,n.length=0}function a(d){e.push(d)}function o(d){n.push(d)}function r(){t.setup(e)}function l(d){t.setupView(e,d)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:r,setupLightsView:l,pushLight:a,pushShadow:o}}function gp(s){let t=new WeakMap;function e(i,a=0){const o=t.get(i);let r;return o===void 0?(r=new wo(s),t.set(i,[r])):a>=o.length?(r=new wo(s),o.push(r)):r=o[a],r}function n(){t=new WeakMap}return{get:e,dispose:n}}const _p=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,xp=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function vp(s,t,e){let n=new _r;const i=new Zt,a=new Zt,o=new ae,r=new zc({depthPacking:Zl}),l=new Hc,c={},d=e.maxTextureSize,h={[Cn]:Ue,[Ue]:Cn,[nn]:nn},u=new Pn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Zt},radius:{value:4}},vertexShader:_p,fragmentShader:xp}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const g=new vn;g.setAttribute("position",new an(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new ee(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Do;let p=this.type;this.render=function(A,C,L){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;const M=s.getRenderTarget(),x=s.getActiveCubeFace(),w=s.getActiveMipmapLevel(),z=s.state;z.setBlending(An),z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);const F=p!==fn&&this.type===fn,K=p===fn&&this.type!==fn;for(let j=0,Y=A.length;j<Y;j++){const $=A[j],k=$.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;i.copy(k.mapSize);const at=k.getFrameExtents();if(i.multiply(at),a.copy(k.mapSize),(i.x>d||i.y>d)&&(i.x>d&&(a.x=Math.floor(d/at.x),i.x=a.x*at.x,k.mapSize.x=a.x),i.y>d&&(a.y=Math.floor(d/at.y),i.y=a.y*at.y,k.mapSize.y=a.y)),k.map===null||F===!0||K===!0){const lt=this.type!==fn?{minFilter:ze,magFilter:ze}:{};k.map!==null&&k.map.dispose(),k.map=new Yn(i.x,i.y,lt),k.map.texture.name=$.name+".shadowMap",k.camera.updateProjectionMatrix()}s.setRenderTarget(k.map),s.clear();const rt=k.getViewportCount();for(let lt=0;lt<rt;lt++){const At=k.getViewport(lt);o.set(a.x*At.x,a.y*At.y,a.x*At.z,a.y*At.w),z.viewport(o),k.updateMatrices($,lt),n=k.getFrustum(),b(C,L,k.camera,$,this.type)}k.isPointLightShadow!==!0&&this.type===fn&&E(k,L),k.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(M,x,w)};function E(A,C){const L=t.update(_);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Yn(i.x,i.y)),u.uniforms.shadow_pass.value=A.map.texture,u.uniforms.resolution.value=A.mapSize,u.uniforms.radius.value=A.radius,s.setRenderTarget(A.mapPass),s.clear(),s.renderBufferDirect(C,null,L,u,_,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,s.setRenderTarget(A.map),s.clear(),s.renderBufferDirect(C,null,L,f,_,null)}function S(A,C,L,M){let x=null;const w=L.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(w!==void 0)x=w;else if(x=L.isPointLight===!0?l:r,s.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){const z=x.uuid,F=C.uuid;let K=c[z];K===void 0&&(K={},c[z]=K);let j=K[F];j===void 0&&(j=x.clone(),K[F]=j,C.addEventListener("dispose",D)),x=j}if(x.visible=C.visible,x.wireframe=C.wireframe,M===fn?x.side=C.shadowSide!==null?C.shadowSide:C.side:x.side=C.shadowSide!==null?C.shadowSide:h[C.side],x.alphaMap=C.alphaMap,x.alphaTest=C.alphaTest,x.map=C.map,x.clipShadows=C.clipShadows,x.clippingPlanes=C.clippingPlanes,x.clipIntersection=C.clipIntersection,x.displacementMap=C.displacementMap,x.displacementScale=C.displacementScale,x.displacementBias=C.displacementBias,x.wireframeLinewidth=C.wireframeLinewidth,x.linewidth=C.linewidth,L.isPointLight===!0&&x.isMeshDistanceMaterial===!0){const z=s.properties.get(x);z.light=L}return x}function b(A,C,L,M,x){if(A.visible===!1)return;if(A.layers.test(C.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&x===fn)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,A.matrixWorld);const F=t.update(A),K=A.material;if(Array.isArray(K)){const j=F.groups;for(let Y=0,$=j.length;Y<$;Y++){const k=j[Y],at=K[k.materialIndex];if(at&&at.visible){const rt=S(A,at,M,x);A.onBeforeShadow(s,A,C,L,F,rt,k),s.renderBufferDirect(L,null,F,rt,A,k),A.onAfterShadow(s,A,C,L,F,rt,k)}}}else if(K.visible){const j=S(A,K,M,x);A.onBeforeShadow(s,A,C,L,F,j,null),s.renderBufferDirect(L,null,F,j,A,null),A.onAfterShadow(s,A,C,L,F,j,null)}}const z=A.children;for(let F=0,K=z.length;F<K;F++)b(z[F],C,L,M,x)}function D(A){A.target.removeEventListener("dispose",D);for(const L in c){const M=c[L],x=A.target.uuid;x in M&&(M[x].dispose(),delete M[x])}}}const yp={[va]:ya,[Ma]:Ea,[ba]:Ta,[_i]:Sa,[ya]:va,[Ea]:Ma,[Ta]:ba,[Sa]:_i};function Mp(s,t){function e(){let I=!1;const ct=new ae;let X=null;const Q=new ae(0,0,0,0);return{setMask:function(pt){X!==pt&&!I&&(s.colorMask(pt,pt,pt,pt),X=pt)},setLocked:function(pt){I=pt},setClear:function(pt,ft,Ft,he,Ee){Ee===!0&&(pt*=he,ft*=he,Ft*=he),ct.set(pt,ft,Ft,he),Q.equals(ct)===!1&&(s.clearColor(pt,ft,Ft,he),Q.copy(ct))},reset:function(){I=!1,X=null,Q.set(-1,0,0,0)}}}function n(){let I=!1,ct=!1,X=null,Q=null,pt=null;return{setReversed:function(ft){if(ct!==ft){const Ft=t.get("EXT_clip_control");ct?Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.ZERO_TO_ONE_EXT):Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.NEGATIVE_ONE_TO_ONE_EXT);const he=pt;pt=null,this.setClear(he)}ct=ft},getReversed:function(){return ct},setTest:function(ft){ft?tt(s.DEPTH_TEST):mt(s.DEPTH_TEST)},setMask:function(ft){X!==ft&&!I&&(s.depthMask(ft),X=ft)},setFunc:function(ft){if(ct&&(ft=yp[ft]),Q!==ft){switch(ft){case va:s.depthFunc(s.NEVER);break;case ya:s.depthFunc(s.ALWAYS);break;case Ma:s.depthFunc(s.LESS);break;case _i:s.depthFunc(s.LEQUAL);break;case ba:s.depthFunc(s.EQUAL);break;case Sa:s.depthFunc(s.GEQUAL);break;case Ea:s.depthFunc(s.GREATER);break;case Ta:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Q=ft}},setLocked:function(ft){I=ft},setClear:function(ft){pt!==ft&&(ct&&(ft=1-ft),s.clearDepth(ft),pt=ft)},reset:function(){I=!1,X=null,Q=null,pt=null,ct=!1}}}function i(){let I=!1,ct=null,X=null,Q=null,pt=null,ft=null,Ft=null,he=null,Ee=null;return{setTest:function(ne){I||(ne?tt(s.STENCIL_TEST):mt(s.STENCIL_TEST))},setMask:function(ne){ct!==ne&&!I&&(s.stencilMask(ne),ct=ne)},setFunc:function(ne,qe,on){(X!==ne||Q!==qe||pt!==on)&&(s.stencilFunc(ne,qe,on),X=ne,Q=qe,pt=on)},setOp:function(ne,qe,on){(ft!==ne||Ft!==qe||he!==on)&&(s.stencilOp(ne,qe,on),ft=ne,Ft=qe,he=on)},setLocked:function(ne){I=ne},setClear:function(ne){Ee!==ne&&(s.clearStencil(ne),Ee=ne)},reset:function(){I=!1,ct=null,X=null,Q=null,pt=null,ft=null,Ft=null,he=null,Ee=null}}}const a=new e,o=new n,r=new i,l=new WeakMap,c=new WeakMap;let d={},h={},u=new WeakMap,f=[],g=null,_=!1,m=null,p=null,E=null,S=null,b=null,D=null,A=null,C=new Gt(0,0,0),L=0,M=!1,x=null,w=null,z=null,F=null,K=null;const j=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Y=!1,$=0;const k=s.getParameter(s.VERSION);k.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(k)[1]),Y=$>=1):k.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),Y=$>=2);let at=null,rt={};const lt=s.getParameter(s.SCISSOR_BOX),At=s.getParameter(s.VIEWPORT),Bt=new ae().fromArray(lt),N=new ae().fromArray(At);function W(I,ct,X,Q){const pt=new Uint8Array(4),ft=s.createTexture();s.bindTexture(I,ft),s.texParameteri(I,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(I,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ft=0;Ft<X;Ft++)I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY?s.texImage3D(ct,0,s.RGBA,1,1,Q,0,s.RGBA,s.UNSIGNED_BYTE,pt):s.texImage2D(ct+Ft,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,pt);return ft}const et={};et[s.TEXTURE_2D]=W(s.TEXTURE_2D,s.TEXTURE_2D,1),et[s.TEXTURE_CUBE_MAP]=W(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),et[s.TEXTURE_2D_ARRAY]=W(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),et[s.TEXTURE_3D]=W(s.TEXTURE_3D,s.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),r.setClear(0),tt(s.DEPTH_TEST),o.setFunc(_i),Wt(!1),qt(Rr),tt(s.CULL_FACE),P(An);function tt(I){d[I]!==!0&&(s.enable(I),d[I]=!0)}function mt(I){d[I]!==!1&&(s.disable(I),d[I]=!1)}function Rt(I,ct){return h[I]!==ct?(s.bindFramebuffer(I,ct),h[I]=ct,I===s.DRAW_FRAMEBUFFER&&(h[s.FRAMEBUFFER]=ct),I===s.FRAMEBUFFER&&(h[s.DRAW_FRAMEBUFFER]=ct),!0):!1}function ht(I,ct){let X=f,Q=!1;if(I){X=u.get(ct),X===void 0&&(X=[],u.set(ct,X));const pt=I.textures;if(X.length!==pt.length||X[0]!==s.COLOR_ATTACHMENT0){for(let ft=0,Ft=pt.length;ft<Ft;ft++)X[ft]=s.COLOR_ATTACHMENT0+ft;X.length=pt.length,Q=!0}}else X[0]!==s.BACK&&(X[0]=s.BACK,Q=!0);Q&&s.drawBuffers(X)}function Ct(I){return g!==I?(s.useProgram(I),g=I,!0):!1}const Ot={[Gn]:s.FUNC_ADD,[Sl]:s.FUNC_SUBTRACT,[El]:s.FUNC_REVERSE_SUBTRACT};Ot[Tl]=s.MIN,Ot[wl]=s.MAX;const It={[Al]:s.ZERO,[Rl]:s.ONE,[Cl]:s.SRC_COLOR,[_a]:s.SRC_ALPHA,[Nl]:s.SRC_ALPHA_SATURATE,[Dl]:s.DST_COLOR,[Ll]:s.DST_ALPHA,[Pl]:s.ONE_MINUS_SRC_COLOR,[xa]:s.ONE_MINUS_SRC_ALPHA,[Ul]:s.ONE_MINUS_DST_COLOR,[Il]:s.ONE_MINUS_DST_ALPHA,[Bl]:s.CONSTANT_COLOR,[Ol]:s.ONE_MINUS_CONSTANT_COLOR,[Fl]:s.CONSTANT_ALPHA,[kl]:s.ONE_MINUS_CONSTANT_ALPHA};function P(I,ct,X,Q,pt,ft,Ft,he,Ee,ne){if(I===An){_===!0&&(mt(s.BLEND),_=!1);return}if(_===!1&&(tt(s.BLEND),_=!0),I!==bl){if(I!==m||ne!==M){if((p!==Gn||b!==Gn)&&(s.blendEquation(s.FUNC_ADD),p=Gn,b=Gn),ne)switch(I){case pi:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Cr:s.blendFunc(s.ONE,s.ONE);break;case Pr:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Lr:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}else switch(I){case pi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Cr:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Pr:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Lr:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}E=null,S=null,D=null,A=null,C.set(0,0,0),L=0,m=I,M=ne}return}pt=pt||ct,ft=ft||X,Ft=Ft||Q,(ct!==p||pt!==b)&&(s.blendEquationSeparate(Ot[ct],Ot[pt]),p=ct,b=pt),(X!==E||Q!==S||ft!==D||Ft!==A)&&(s.blendFuncSeparate(It[X],It[Q],It[ft],It[Ft]),E=X,S=Q,D=ft,A=Ft),(he.equals(C)===!1||Ee!==L)&&(s.blendColor(he.r,he.g,he.b,Ee),C.copy(he),L=Ee),m=I,M=!1}function Ae(I,ct){I.side===nn?mt(s.CULL_FACE):tt(s.CULL_FACE);let X=I.side===Ue;ct&&(X=!X),Wt(X),I.blending===pi&&I.transparent===!1?P(An):P(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),o.setFunc(I.depthFunc),o.setTest(I.depthTest),o.setMask(I.depthWrite),a.setMask(I.colorWrite);const Q=I.stencilWrite;r.setTest(Q),Q&&(r.setMask(I.stencilWriteMask),r.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),r.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),oe(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?tt(s.SAMPLE_ALPHA_TO_COVERAGE):mt(s.SAMPLE_ALPHA_TO_COVERAGE)}function Wt(I){x!==I&&(I?s.frontFace(s.CW):s.frontFace(s.CCW),x=I)}function qt(I){I!==vl?(tt(s.CULL_FACE),I!==w&&(I===Rr?s.cullFace(s.BACK):I===yl?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):mt(s.CULL_FACE),w=I}function Et(I){I!==z&&(Y&&s.lineWidth(I),z=I)}function oe(I,ct,X){I?(tt(s.POLYGON_OFFSET_FILL),(F!==ct||K!==X)&&(s.polygonOffset(ct,X),F=ct,K=X)):mt(s.POLYGON_OFFSET_FILL)}function St(I){I?tt(s.SCISSOR_TEST):mt(s.SCISSOR_TEST)}function T(I){I===void 0&&(I=s.TEXTURE0+j-1),at!==I&&(s.activeTexture(I),at=I)}function v(I,ct,X){X===void 0&&(at===null?X=s.TEXTURE0+j-1:X=at);let Q=rt[X];Q===void 0&&(Q={type:void 0,texture:void 0},rt[X]=Q),(Q.type!==I||Q.texture!==ct)&&(at!==X&&(s.activeTexture(X),at=X),s.bindTexture(I,ct||et[I]),Q.type=I,Q.texture=ct)}function H(){const I=rt[at];I!==void 0&&I.type!==void 0&&(s.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function J(){try{s.compressedTexImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function nt(){try{s.compressedTexImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Z(){try{s.texSubImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function bt(){try{s.texSubImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ut(){try{s.compressedTexSubImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function _t(){try{s.compressedTexSubImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Xt(){try{s.texStorage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function st(){try{s.texStorage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function xt(){try{s.texImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Lt(){try{s.texImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Dt(I){Bt.equals(I)===!1&&(s.scissor(I.x,I.y,I.z,I.w),Bt.copy(I))}function vt(I){N.equals(I)===!1&&(s.viewport(I.x,I.y,I.z,I.w),N.copy(I))}function $t(I,ct){let X=c.get(ct);X===void 0&&(X=new WeakMap,c.set(ct,X));let Q=X.get(I);Q===void 0&&(Q=s.getUniformBlockIndex(ct,I.name),X.set(I,Q))}function zt(I,ct){const Q=c.get(ct).get(I);l.get(ct)!==Q&&(s.uniformBlockBinding(ct,Q,I.__bindingPointIndex),l.set(ct,Q))}function re(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),d={},at=null,rt={},h={},u=new WeakMap,f=[],g=null,_=!1,m=null,p=null,E=null,S=null,b=null,D=null,A=null,C=new Gt(0,0,0),L=0,M=!1,x=null,w=null,z=null,F=null,K=null,Bt.set(0,0,s.canvas.width,s.canvas.height),N.set(0,0,s.canvas.width,s.canvas.height),a.reset(),o.reset(),r.reset()}return{buffers:{color:a,depth:o,stencil:r},enable:tt,disable:mt,bindFramebuffer:Rt,drawBuffers:ht,useProgram:Ct,setBlending:P,setMaterial:Ae,setFlipSided:Wt,setCullFace:qt,setLineWidth:Et,setPolygonOffset:oe,setScissorTest:St,activeTexture:T,bindTexture:v,unbindTexture:H,compressedTexImage2D:J,compressedTexImage3D:nt,texImage2D:xt,texImage3D:Lt,updateUBOMapping:$t,uniformBlockBinding:zt,texStorage2D:Xt,texStorage3D:st,texSubImage2D:Z,texSubImage3D:bt,compressedTexSubImage2D:ut,compressedTexSubImage3D:_t,scissor:Dt,viewport:vt,reset:re}}function bp(s,t,e,n,i,a,o){const r=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Zt,d=new WeakMap;let h;const u=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,v){return f?new OffscreenCanvas(T,v):As("canvas")}function _(T,v,H){let J=1;const nt=St(T);if((nt.width>H||nt.height>H)&&(J=H/Math.max(nt.width,nt.height)),J<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){const Z=Math.floor(J*nt.width),bt=Math.floor(J*nt.height);h===void 0&&(h=g(Z,bt));const ut=v?g(Z,bt):h;return ut.width=Z,ut.height=bt,ut.getContext("2d").drawImage(T,0,0,Z,bt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+Z+"x"+bt+")."),ut}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),T;return T}function m(T){return T.generateMipmaps}function p(T){s.generateMipmap(T)}function E(T){return T.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?s.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function S(T,v,H,J,nt=!1){if(T!==null){if(s[T]!==void 0)return s[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let Z=v;if(v===s.RED&&(H===s.FLOAT&&(Z=s.R32F),H===s.HALF_FLOAT&&(Z=s.R16F),H===s.UNSIGNED_BYTE&&(Z=s.R8)),v===s.RED_INTEGER&&(H===s.UNSIGNED_BYTE&&(Z=s.R8UI),H===s.UNSIGNED_SHORT&&(Z=s.R16UI),H===s.UNSIGNED_INT&&(Z=s.R32UI),H===s.BYTE&&(Z=s.R8I),H===s.SHORT&&(Z=s.R16I),H===s.INT&&(Z=s.R32I)),v===s.RG&&(H===s.FLOAT&&(Z=s.RG32F),H===s.HALF_FLOAT&&(Z=s.RG16F),H===s.UNSIGNED_BYTE&&(Z=s.RG8)),v===s.RG_INTEGER&&(H===s.UNSIGNED_BYTE&&(Z=s.RG8UI),H===s.UNSIGNED_SHORT&&(Z=s.RG16UI),H===s.UNSIGNED_INT&&(Z=s.RG32UI),H===s.BYTE&&(Z=s.RG8I),H===s.SHORT&&(Z=s.RG16I),H===s.INT&&(Z=s.RG32I)),v===s.RGB_INTEGER&&(H===s.UNSIGNED_BYTE&&(Z=s.RGB8UI),H===s.UNSIGNED_SHORT&&(Z=s.RGB16UI),H===s.UNSIGNED_INT&&(Z=s.RGB32UI),H===s.BYTE&&(Z=s.RGB8I),H===s.SHORT&&(Z=s.RGB16I),H===s.INT&&(Z=s.RGB32I)),v===s.RGBA_INTEGER&&(H===s.UNSIGNED_BYTE&&(Z=s.RGBA8UI),H===s.UNSIGNED_SHORT&&(Z=s.RGBA16UI),H===s.UNSIGNED_INT&&(Z=s.RGBA32UI),H===s.BYTE&&(Z=s.RGBA8I),H===s.SHORT&&(Z=s.RGBA16I),H===s.INT&&(Z=s.RGBA32I)),v===s.RGB&&H===s.UNSIGNED_INT_5_9_9_9_REV&&(Z=s.RGB9_E5),v===s.RGBA){const bt=nt?Ts:Kt.getTransfer(J);H===s.FLOAT&&(Z=s.RGBA32F),H===s.HALF_FLOAT&&(Z=s.RGBA16F),H===s.UNSIGNED_BYTE&&(Z=bt===se?s.SRGB8_ALPHA8:s.RGBA8),H===s.UNSIGNED_SHORT_4_4_4_4&&(Z=s.RGBA4),H===s.UNSIGNED_SHORT_5_5_5_1&&(Z=s.RGB5_A1)}return(Z===s.R16F||Z===s.R32F||Z===s.RG16F||Z===s.RG32F||Z===s.RGBA16F||Z===s.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function b(T,v){let H;return T?v===null||v===Xn||v===yi?H=s.DEPTH24_STENCIL8:v===pn?H=s.DEPTH32F_STENCIL8:v===zi&&(H=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Xn||v===yi?H=s.DEPTH_COMPONENT24:v===pn?H=s.DEPTH_COMPONENT32F:v===zi&&(H=s.DEPTH_COMPONENT16),H}function D(T,v){return m(T)===!0||T.isFramebufferTexture&&T.minFilter!==ze&&T.minFilter!==sn?Math.log2(Math.max(v.width,v.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?v.mipmaps.length:1}function A(T){const v=T.target;v.removeEventListener("dispose",A),L(v),v.isVideoTexture&&d.delete(v)}function C(T){const v=T.target;v.removeEventListener("dispose",C),x(v)}function L(T){const v=n.get(T);if(v.__webglInit===void 0)return;const H=T.source,J=u.get(H);if(J){const nt=J[v.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&M(T),Object.keys(J).length===0&&u.delete(H)}n.remove(T)}function M(T){const v=n.get(T);s.deleteTexture(v.__webglTexture);const H=T.source,J=u.get(H);delete J[v.__cacheKey],o.memory.textures--}function x(T){const v=n.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),n.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(v.__webglFramebuffer[J]))for(let nt=0;nt<v.__webglFramebuffer[J].length;nt++)s.deleteFramebuffer(v.__webglFramebuffer[J][nt]);else s.deleteFramebuffer(v.__webglFramebuffer[J]);v.__webglDepthbuffer&&s.deleteRenderbuffer(v.__webglDepthbuffer[J])}else{if(Array.isArray(v.__webglFramebuffer))for(let J=0;J<v.__webglFramebuffer.length;J++)s.deleteFramebuffer(v.__webglFramebuffer[J]);else s.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&s.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&s.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let J=0;J<v.__webglColorRenderbuffer.length;J++)v.__webglColorRenderbuffer[J]&&s.deleteRenderbuffer(v.__webglColorRenderbuffer[J]);v.__webglDepthRenderbuffer&&s.deleteRenderbuffer(v.__webglDepthRenderbuffer)}const H=T.textures;for(let J=0,nt=H.length;J<nt;J++){const Z=n.get(H[J]);Z.__webglTexture&&(s.deleteTexture(Z.__webglTexture),o.memory.textures--),n.remove(H[J])}n.remove(T)}let w=0;function z(){w=0}function F(){const T=w;return T>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+i.maxTextures),w+=1,T}function K(T){const v=[];return v.push(T.wrapS),v.push(T.wrapT),v.push(T.wrapR||0),v.push(T.magFilter),v.push(T.minFilter),v.push(T.anisotropy),v.push(T.internalFormat),v.push(T.format),v.push(T.type),v.push(T.generateMipmaps),v.push(T.premultiplyAlpha),v.push(T.flipY),v.push(T.unpackAlignment),v.push(T.colorSpace),v.join()}function j(T,v){const H=n.get(T);if(T.isVideoTexture&&Et(T),T.isRenderTargetTexture===!1&&T.version>0&&H.__version!==T.version){const J=T.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{N(H,T,v);return}}e.bindTexture(s.TEXTURE_2D,H.__webglTexture,s.TEXTURE0+v)}function Y(T,v){const H=n.get(T);if(T.version>0&&H.__version!==T.version){N(H,T,v);return}e.bindTexture(s.TEXTURE_2D_ARRAY,H.__webglTexture,s.TEXTURE0+v)}function $(T,v){const H=n.get(T);if(T.version>0&&H.__version!==T.version){N(H,T,v);return}e.bindTexture(s.TEXTURE_3D,H.__webglTexture,s.TEXTURE0+v)}function k(T,v){const H=n.get(T);if(T.version>0&&H.__version!==T.version){W(H,T,v);return}e.bindTexture(s.TEXTURE_CUBE_MAP,H.__webglTexture,s.TEXTURE0+v)}const at={[Ra]:s.REPEAT,[Wn]:s.CLAMP_TO_EDGE,[Ca]:s.MIRRORED_REPEAT},rt={[ze]:s.NEAREST,[jl]:s.NEAREST_MIPMAP_NEAREST,[Yi]:s.NEAREST_MIPMAP_LINEAR,[sn]:s.LINEAR,[Fs]:s.LINEAR_MIPMAP_NEAREST,[qn]:s.LINEAR_MIPMAP_LINEAR},lt={[Ql]:s.NEVER,[ac]:s.ALWAYS,[tc]:s.LESS,[$o]:s.LEQUAL,[ec]:s.EQUAL,[sc]:s.GEQUAL,[nc]:s.GREATER,[ic]:s.NOTEQUAL};function At(T,v){if(v.type===pn&&t.has("OES_texture_float_linear")===!1&&(v.magFilter===sn||v.magFilter===Fs||v.magFilter===Yi||v.magFilter===qn||v.minFilter===sn||v.minFilter===Fs||v.minFilter===Yi||v.minFilter===qn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(T,s.TEXTURE_WRAP_S,at[v.wrapS]),s.texParameteri(T,s.TEXTURE_WRAP_T,at[v.wrapT]),(T===s.TEXTURE_3D||T===s.TEXTURE_2D_ARRAY)&&s.texParameteri(T,s.TEXTURE_WRAP_R,at[v.wrapR]),s.texParameteri(T,s.TEXTURE_MAG_FILTER,rt[v.magFilter]),s.texParameteri(T,s.TEXTURE_MIN_FILTER,rt[v.minFilter]),v.compareFunction&&(s.texParameteri(T,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(T,s.TEXTURE_COMPARE_FUNC,lt[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===ze||v.minFilter!==Yi&&v.minFilter!==qn||v.type===pn&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){const H=t.get("EXT_texture_filter_anisotropic");s.texParameterf(T,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,i.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function Bt(T,v){let H=!1;T.__webglInit===void 0&&(T.__webglInit=!0,v.addEventListener("dispose",A));const J=v.source;let nt=u.get(J);nt===void 0&&(nt={},u.set(J,nt));const Z=K(v);if(Z!==T.__cacheKey){nt[Z]===void 0&&(nt[Z]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,H=!0),nt[Z].usedTimes++;const bt=nt[T.__cacheKey];bt!==void 0&&(nt[T.__cacheKey].usedTimes--,bt.usedTimes===0&&M(v)),T.__cacheKey=Z,T.__webglTexture=nt[Z].texture}return H}function N(T,v,H){let J=s.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(J=s.TEXTURE_2D_ARRAY),v.isData3DTexture&&(J=s.TEXTURE_3D);const nt=Bt(T,v),Z=v.source;e.bindTexture(J,T.__webglTexture,s.TEXTURE0+H);const bt=n.get(Z);if(Z.version!==bt.__version||nt===!0){e.activeTexture(s.TEXTURE0+H);const ut=Kt.getPrimaries(Kt.workingColorSpace),_t=v.colorSpace===wn?null:Kt.getPrimaries(v.colorSpace),Xt=v.colorSpace===wn||ut===_t?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,v.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,v.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xt);let st=_(v.image,!1,i.maxTextureSize);st=oe(v,st);const xt=a.convert(v.format,v.colorSpace),Lt=a.convert(v.type);let Dt=S(v.internalFormat,xt,Lt,v.colorSpace,v.isVideoTexture);At(J,v);let vt;const $t=v.mipmaps,zt=v.isVideoTexture!==!0,re=bt.__version===void 0||nt===!0,I=Z.dataReady,ct=D(v,st);if(v.isDepthTexture)Dt=b(v.format===Mi,v.type),re&&(zt?e.texStorage2D(s.TEXTURE_2D,1,Dt,st.width,st.height):e.texImage2D(s.TEXTURE_2D,0,Dt,st.width,st.height,0,xt,Lt,null));else if(v.isDataTexture)if($t.length>0){zt&&re&&e.texStorage2D(s.TEXTURE_2D,ct,Dt,$t[0].width,$t[0].height);for(let X=0,Q=$t.length;X<Q;X++)vt=$t[X],zt?I&&e.texSubImage2D(s.TEXTURE_2D,X,0,0,vt.width,vt.height,xt,Lt,vt.data):e.texImage2D(s.TEXTURE_2D,X,Dt,vt.width,vt.height,0,xt,Lt,vt.data);v.generateMipmaps=!1}else zt?(re&&e.texStorage2D(s.TEXTURE_2D,ct,Dt,st.width,st.height),I&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,st.width,st.height,xt,Lt,st.data)):e.texImage2D(s.TEXTURE_2D,0,Dt,st.width,st.height,0,xt,Lt,st.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){zt&&re&&e.texStorage3D(s.TEXTURE_2D_ARRAY,ct,Dt,$t[0].width,$t[0].height,st.depth);for(let X=0,Q=$t.length;X<Q;X++)if(vt=$t[X],v.format!==tn)if(xt!==null)if(zt){if(I)if(v.layerUpdates.size>0){const pt=eo(vt.width,vt.height,v.format,v.type);for(const ft of v.layerUpdates){const Ft=vt.data.subarray(ft*pt/vt.data.BYTES_PER_ELEMENT,(ft+1)*pt/vt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,X,0,0,ft,vt.width,vt.height,1,xt,Ft)}v.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,X,0,0,0,vt.width,vt.height,st.depth,xt,vt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,X,Dt,vt.width,vt.height,st.depth,0,vt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else zt?I&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,X,0,0,0,vt.width,vt.height,st.depth,xt,Lt,vt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,X,Dt,vt.width,vt.height,st.depth,0,xt,Lt,vt.data)}else{zt&&re&&e.texStorage2D(s.TEXTURE_2D,ct,Dt,$t[0].width,$t[0].height);for(let X=0,Q=$t.length;X<Q;X++)vt=$t[X],v.format!==tn?xt!==null?zt?I&&e.compressedTexSubImage2D(s.TEXTURE_2D,X,0,0,vt.width,vt.height,xt,vt.data):e.compressedTexImage2D(s.TEXTURE_2D,X,Dt,vt.width,vt.height,0,vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):zt?I&&e.texSubImage2D(s.TEXTURE_2D,X,0,0,vt.width,vt.height,xt,Lt,vt.data):e.texImage2D(s.TEXTURE_2D,X,Dt,vt.width,vt.height,0,xt,Lt,vt.data)}else if(v.isDataArrayTexture)if(zt){if(re&&e.texStorage3D(s.TEXTURE_2D_ARRAY,ct,Dt,st.width,st.height,st.depth),I)if(v.layerUpdates.size>0){const X=eo(st.width,st.height,v.format,v.type);for(const Q of v.layerUpdates){const pt=st.data.subarray(Q*X/st.data.BYTES_PER_ELEMENT,(Q+1)*X/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Q,st.width,st.height,1,xt,Lt,pt)}v.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,xt,Lt,st.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Dt,st.width,st.height,st.depth,0,xt,Lt,st.data);else if(v.isData3DTexture)zt?(re&&e.texStorage3D(s.TEXTURE_3D,ct,Dt,st.width,st.height,st.depth),I&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,xt,Lt,st.data)):e.texImage3D(s.TEXTURE_3D,0,Dt,st.width,st.height,st.depth,0,xt,Lt,st.data);else if(v.isFramebufferTexture){if(re)if(zt)e.texStorage2D(s.TEXTURE_2D,ct,Dt,st.width,st.height);else{let X=st.width,Q=st.height;for(let pt=0;pt<ct;pt++)e.texImage2D(s.TEXTURE_2D,pt,Dt,X,Q,0,xt,Lt,null),X>>=1,Q>>=1}}else if($t.length>0){if(zt&&re){const X=St($t[0]);e.texStorage2D(s.TEXTURE_2D,ct,Dt,X.width,X.height)}for(let X=0,Q=$t.length;X<Q;X++)vt=$t[X],zt?I&&e.texSubImage2D(s.TEXTURE_2D,X,0,0,xt,Lt,vt):e.texImage2D(s.TEXTURE_2D,X,Dt,xt,Lt,vt);v.generateMipmaps=!1}else if(zt){if(re){const X=St(st);e.texStorage2D(s.TEXTURE_2D,ct,Dt,X.width,X.height)}I&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,xt,Lt,st)}else e.texImage2D(s.TEXTURE_2D,0,Dt,xt,Lt,st);m(v)&&p(J),bt.__version=Z.version,v.onUpdate&&v.onUpdate(v)}T.__version=v.version}function W(T,v,H){if(v.image.length!==6)return;const J=Bt(T,v),nt=v.source;e.bindTexture(s.TEXTURE_CUBE_MAP,T.__webglTexture,s.TEXTURE0+H);const Z=n.get(nt);if(nt.version!==Z.__version||J===!0){e.activeTexture(s.TEXTURE0+H);const bt=Kt.getPrimaries(Kt.workingColorSpace),ut=v.colorSpace===wn?null:Kt.getPrimaries(v.colorSpace),_t=v.colorSpace===wn||bt===ut?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,v.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,v.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,_t);const Xt=v.isCompressedTexture||v.image[0].isCompressedTexture,st=v.image[0]&&v.image[0].isDataTexture,xt=[];for(let Q=0;Q<6;Q++)!Xt&&!st?xt[Q]=_(v.image[Q],!0,i.maxCubemapSize):xt[Q]=st?v.image[Q].image:v.image[Q],xt[Q]=oe(v,xt[Q]);const Lt=xt[0],Dt=a.convert(v.format,v.colorSpace),vt=a.convert(v.type),$t=S(v.internalFormat,Dt,vt,v.colorSpace),zt=v.isVideoTexture!==!0,re=Z.__version===void 0||J===!0,I=nt.dataReady;let ct=D(v,Lt);At(s.TEXTURE_CUBE_MAP,v);let X;if(Xt){zt&&re&&e.texStorage2D(s.TEXTURE_CUBE_MAP,ct,$t,Lt.width,Lt.height);for(let Q=0;Q<6;Q++){X=xt[Q].mipmaps;for(let pt=0;pt<X.length;pt++){const ft=X[pt];v.format!==tn?Dt!==null?zt?I&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,pt,0,0,ft.width,ft.height,Dt,ft.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,pt,$t,ft.width,ft.height,0,ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):zt?I&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,pt,0,0,ft.width,ft.height,Dt,vt,ft.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,pt,$t,ft.width,ft.height,0,Dt,vt,ft.data)}}}else{if(X=v.mipmaps,zt&&re){X.length>0&&ct++;const Q=St(xt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,ct,$t,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(st){zt?I&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,xt[Q].width,xt[Q].height,Dt,vt,xt[Q].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,$t,xt[Q].width,xt[Q].height,0,Dt,vt,xt[Q].data);for(let pt=0;pt<X.length;pt++){const Ft=X[pt].image[Q].image;zt?I&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,pt+1,0,0,Ft.width,Ft.height,Dt,vt,Ft.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,pt+1,$t,Ft.width,Ft.height,0,Dt,vt,Ft.data)}}else{zt?I&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Dt,vt,xt[Q]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,$t,Dt,vt,xt[Q]);for(let pt=0;pt<X.length;pt++){const ft=X[pt];zt?I&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,pt+1,0,0,Dt,vt,ft.image[Q]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,pt+1,$t,Dt,vt,ft.image[Q])}}}m(v)&&p(s.TEXTURE_CUBE_MAP),Z.__version=nt.version,v.onUpdate&&v.onUpdate(v)}T.__version=v.version}function et(T,v,H,J,nt,Z){const bt=a.convert(H.format,H.colorSpace),ut=a.convert(H.type),_t=S(H.internalFormat,bt,ut,H.colorSpace),Xt=n.get(v),st=n.get(H);if(st.__renderTarget=v,!Xt.__hasExternalTextures){const xt=Math.max(1,v.width>>Z),Lt=Math.max(1,v.height>>Z);nt===s.TEXTURE_3D||nt===s.TEXTURE_2D_ARRAY?e.texImage3D(nt,Z,_t,xt,Lt,v.depth,0,bt,ut,null):e.texImage2D(nt,Z,_t,xt,Lt,0,bt,ut,null)}e.bindFramebuffer(s.FRAMEBUFFER,T),qt(v)?r.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,J,nt,st.__webglTexture,0,Wt(v)):(nt===s.TEXTURE_2D||nt>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,J,nt,st.__webglTexture,Z),e.bindFramebuffer(s.FRAMEBUFFER,null)}function tt(T,v,H){if(s.bindRenderbuffer(s.RENDERBUFFER,T),v.depthBuffer){const J=v.depthTexture,nt=J&&J.isDepthTexture?J.type:null,Z=b(v.stencilBuffer,nt),bt=v.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ut=Wt(v);qt(v)?r.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ut,Z,v.width,v.height):H?s.renderbufferStorageMultisample(s.RENDERBUFFER,ut,Z,v.width,v.height):s.renderbufferStorage(s.RENDERBUFFER,Z,v.width,v.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,bt,s.RENDERBUFFER,T)}else{const J=v.textures;for(let nt=0;nt<J.length;nt++){const Z=J[nt],bt=a.convert(Z.format,Z.colorSpace),ut=a.convert(Z.type),_t=S(Z.internalFormat,bt,ut,Z.colorSpace),Xt=Wt(v);H&&qt(v)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Xt,_t,v.width,v.height):qt(v)?r.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Xt,_t,v.width,v.height):s.renderbufferStorage(s.RENDERBUFFER,_t,v.width,v.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function mt(T,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,T),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const J=n.get(v.depthTexture);J.__renderTarget=v,(!J.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),j(v.depthTexture,0);const nt=J.__webglTexture,Z=Wt(v);if(v.depthTexture.format===mi)qt(v)?r.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,nt,0,Z):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,nt,0);else if(v.depthTexture.format===Mi)qt(v)?r.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,nt,0,Z):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,nt,0);else throw new Error("Unknown depthTexture format")}function Rt(T){const v=n.get(T),H=T.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==T.depthTexture){const J=T.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),J){const nt=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,J.removeEventListener("dispose",nt)};J.addEventListener("dispose",nt),v.__depthDisposeCallback=nt}v.__boundDepthTexture=J}if(T.depthTexture&&!v.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");mt(v.__webglFramebuffer,T)}else if(H){v.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(e.bindFramebuffer(s.FRAMEBUFFER,v.__webglFramebuffer[J]),v.__webglDepthbuffer[J]===void 0)v.__webglDepthbuffer[J]=s.createRenderbuffer(),tt(v.__webglDepthbuffer[J],T,!1);else{const nt=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Z=v.__webglDepthbuffer[J];s.bindRenderbuffer(s.RENDERBUFFER,Z),s.framebufferRenderbuffer(s.FRAMEBUFFER,nt,s.RENDERBUFFER,Z)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=s.createRenderbuffer(),tt(v.__webglDepthbuffer,T,!1);else{const J=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,nt=v.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,nt),s.framebufferRenderbuffer(s.FRAMEBUFFER,J,s.RENDERBUFFER,nt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function ht(T,v,H){const J=n.get(T);v!==void 0&&et(J.__webglFramebuffer,T,T.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),H!==void 0&&Rt(T)}function Ct(T){const v=T.texture,H=n.get(T),J=n.get(v);T.addEventListener("dispose",C);const nt=T.textures,Z=T.isWebGLCubeRenderTarget===!0,bt=nt.length>1;if(bt||(J.__webglTexture===void 0&&(J.__webglTexture=s.createTexture()),J.__version=v.version,o.memory.textures++),Z){H.__webglFramebuffer=[];for(let ut=0;ut<6;ut++)if(v.mipmaps&&v.mipmaps.length>0){H.__webglFramebuffer[ut]=[];for(let _t=0;_t<v.mipmaps.length;_t++)H.__webglFramebuffer[ut][_t]=s.createFramebuffer()}else H.__webglFramebuffer[ut]=s.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){H.__webglFramebuffer=[];for(let ut=0;ut<v.mipmaps.length;ut++)H.__webglFramebuffer[ut]=s.createFramebuffer()}else H.__webglFramebuffer=s.createFramebuffer();if(bt)for(let ut=0,_t=nt.length;ut<_t;ut++){const Xt=n.get(nt[ut]);Xt.__webglTexture===void 0&&(Xt.__webglTexture=s.createTexture(),o.memory.textures++)}if(T.samples>0&&qt(T)===!1){H.__webglMultisampledFramebuffer=s.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let ut=0;ut<nt.length;ut++){const _t=nt[ut];H.__webglColorRenderbuffer[ut]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,H.__webglColorRenderbuffer[ut]);const Xt=a.convert(_t.format,_t.colorSpace),st=a.convert(_t.type),xt=S(_t.internalFormat,Xt,st,_t.colorSpace,T.isXRRenderTarget===!0),Lt=Wt(T);s.renderbufferStorageMultisample(s.RENDERBUFFER,Lt,xt,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ut,s.RENDERBUFFER,H.__webglColorRenderbuffer[ut])}s.bindRenderbuffer(s.RENDERBUFFER,null),T.depthBuffer&&(H.__webglDepthRenderbuffer=s.createRenderbuffer(),tt(H.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Z){e.bindTexture(s.TEXTURE_CUBE_MAP,J.__webglTexture),At(s.TEXTURE_CUBE_MAP,v);for(let ut=0;ut<6;ut++)if(v.mipmaps&&v.mipmaps.length>0)for(let _t=0;_t<v.mipmaps.length;_t++)et(H.__webglFramebuffer[ut][_t],T,v,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ut,_t);else et(H.__webglFramebuffer[ut],T,v,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0);m(v)&&p(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(bt){for(let ut=0,_t=nt.length;ut<_t;ut++){const Xt=nt[ut],st=n.get(Xt);e.bindTexture(s.TEXTURE_2D,st.__webglTexture),At(s.TEXTURE_2D,Xt),et(H.__webglFramebuffer,T,Xt,s.COLOR_ATTACHMENT0+ut,s.TEXTURE_2D,0),m(Xt)&&p(s.TEXTURE_2D)}e.unbindTexture()}else{let ut=s.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(ut=T.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(ut,J.__webglTexture),At(ut,v),v.mipmaps&&v.mipmaps.length>0)for(let _t=0;_t<v.mipmaps.length;_t++)et(H.__webglFramebuffer[_t],T,v,s.COLOR_ATTACHMENT0,ut,_t);else et(H.__webglFramebuffer,T,v,s.COLOR_ATTACHMENT0,ut,0);m(v)&&p(ut),e.unbindTexture()}T.depthBuffer&&Rt(T)}function Ot(T){const v=T.textures;for(let H=0,J=v.length;H<J;H++){const nt=v[H];if(m(nt)){const Z=E(T),bt=n.get(nt).__webglTexture;e.bindTexture(Z,bt),p(Z),e.unbindTexture()}}}const It=[],P=[];function Ae(T){if(T.samples>0){if(qt(T)===!1){const v=T.textures,H=T.width,J=T.height;let nt=s.COLOR_BUFFER_BIT;const Z=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,bt=n.get(T),ut=v.length>1;if(ut)for(let _t=0;_t<v.length;_t++)e.bindFramebuffer(s.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+_t,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,bt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+_t,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,bt.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let _t=0;_t<v.length;_t++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(nt|=s.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(nt|=s.STENCIL_BUFFER_BIT)),ut){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,bt.__webglColorRenderbuffer[_t]);const Xt=n.get(v[_t]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Xt,0)}s.blitFramebuffer(0,0,H,J,0,0,H,J,nt,s.NEAREST),l===!0&&(It.length=0,P.length=0,It.push(s.COLOR_ATTACHMENT0+_t),T.depthBuffer&&T.resolveDepthBuffer===!1&&(It.push(Z),P.push(Z),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,P)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,It))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ut)for(let _t=0;_t<v.length;_t++){e.bindFramebuffer(s.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+_t,s.RENDERBUFFER,bt.__webglColorRenderbuffer[_t]);const Xt=n.get(v[_t]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,bt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+_t,s.TEXTURE_2D,Xt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,bt.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&l){const v=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[v])}}}function Wt(T){return Math.min(i.maxSamples,T.samples)}function qt(T){const v=n.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Et(T){const v=o.render.frame;d.get(T)!==v&&(d.set(T,v),T.update())}function oe(T,v){const H=T.colorSpace,J=T.format,nt=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||H!==bi&&H!==wn&&(Kt.getTransfer(H)===se?(J!==tn||nt!==xn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),v}function St(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=F,this.resetTextureUnits=z,this.setTexture2D=j,this.setTexture2DArray=Y,this.setTexture3D=$,this.setTextureCube=k,this.rebindTextures=ht,this.setupRenderTarget=Ct,this.updateRenderTargetMipmap=Ot,this.updateMultisampleRenderTarget=Ae,this.setupDepthRenderbuffer=Rt,this.setupFrameBufferTexture=et,this.useMultisampledRTT=qt}function Sp(s,t){function e(n,i=wn){let a;const o=Kt.getTransfer(i);if(n===xn)return s.UNSIGNED_BYTE;if(n===cr)return s.UNSIGNED_SHORT_4_4_4_4;if(n===dr)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Oo)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===No)return s.BYTE;if(n===Bo)return s.SHORT;if(n===zi)return s.UNSIGNED_SHORT;if(n===lr)return s.INT;if(n===Xn)return s.UNSIGNED_INT;if(n===pn)return s.FLOAT;if(n===Hi)return s.HALF_FLOAT;if(n===Fo)return s.ALPHA;if(n===ko)return s.RGB;if(n===tn)return s.RGBA;if(n===zo)return s.LUMINANCE;if(n===Ho)return s.LUMINANCE_ALPHA;if(n===mi)return s.DEPTH_COMPONENT;if(n===Mi)return s.DEPTH_STENCIL;if(n===Go)return s.RED;if(n===hr)return s.RED_INTEGER;if(n===Vo)return s.RG;if(n===ur)return s.RG_INTEGER;if(n===fr)return s.RGBA_INTEGER;if(n===xs||n===vs||n===ys||n===Ms)if(o===se)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(n===xs)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===vs)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ys)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ms)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(n===xs)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===vs)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ys)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ms)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Pa||n===La||n===Ia||n===Da)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(n===Pa)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===La)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ia)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Da)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ua||n===Na||n===Ba)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(n===Ua||n===Na)return o===se?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===Ba)return o===se?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Oa||n===Fa||n===ka||n===za||n===Ha||n===Ga||n===Va||n===Wa||n===qa||n===$a||n===Xa||n===Ya||n===ja||n===Ka)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(n===Oa)return o===se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Fa)return o===se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ka)return o===se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===za)return o===se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ha)return o===se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ga)return o===se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Va)return o===se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Wa)return o===se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===qa)return o===se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===$a)return o===se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Xa)return o===se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ya)return o===se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ja)return o===se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ka)return o===se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===bs||n===Za||n===Ja)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(n===bs)return o===se?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Za)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ja)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Wo||n===Qa||n===tr||n===er)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(n===bs)return a.COMPRESSED_RED_RGTC1_EXT;if(n===Qa)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===tr)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===er)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===yi?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}const Ep=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Tp=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class wp{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new Le,a=t.properties.get(i);a.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Pn({vertexShader:Ep,fragmentShader:Tp,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ee(new Ds(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Ap extends Ei{constructor(t,e){super();const n=this;let i=null,a=1,o=null,r="local-floor",l=1,c=null,d=null,h=null,u=null,f=null,g=null;const _=new wp,m=e.getContextAttributes();let p=null,E=null;const S=[],b=[],D=new Zt;let A=null;const C=new ke;C.viewport=new ae;const L=new ke;L.viewport=new ae;const M=[C,L],x=new Xc;let w=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(N){let W=S[N];return W===void 0&&(W=new ra,S[N]=W),W.getTargetRaySpace()},this.getControllerGrip=function(N){let W=S[N];return W===void 0&&(W=new ra,S[N]=W),W.getGripSpace()},this.getHand=function(N){let W=S[N];return W===void 0&&(W=new ra,S[N]=W),W.getHandSpace()};function F(N){const W=b.indexOf(N.inputSource);if(W===-1)return;const et=S[W];et!==void 0&&(et.update(N.inputSource,N.frame,c||o),et.dispatchEvent({type:N.type,data:N.inputSource}))}function K(){i.removeEventListener("select",F),i.removeEventListener("selectstart",F),i.removeEventListener("selectend",F),i.removeEventListener("squeeze",F),i.removeEventListener("squeezestart",F),i.removeEventListener("squeezeend",F),i.removeEventListener("end",K),i.removeEventListener("inputsourceschange",j);for(let N=0;N<S.length;N++){const W=b[N];W!==null&&(b[N]=null,S[N].disconnect(W))}w=null,z=null,_.reset(),t.setRenderTarget(p),f=null,u=null,h=null,i=null,E=null,Bt.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(D.width,D.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(N){a=N,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(N){r=N,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(N){c=N},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(N){if(i=N,i!==null){if(p=t.getRenderTarget(),i.addEventListener("select",F),i.addEventListener("selectstart",F),i.addEventListener("selectend",F),i.addEventListener("squeeze",F),i.addEventListener("squeezestart",F),i.addEventListener("squeezeend",F),i.addEventListener("end",K),i.addEventListener("inputsourceschange",j),m.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(D),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let et=null,tt=null,mt=null;m.depth&&(mt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,et=m.stencil?Mi:mi,tt=m.stencil?yi:Xn);const Rt={colorFormat:e.RGBA8,depthFormat:mt,scaleFactor:a};h=new XRWebGLBinding(i,e),u=h.createProjectionLayer(Rt),i.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),E=new Yn(u.textureWidth,u.textureHeight,{format:tn,type:xn,depthTexture:new nl(u.textureWidth,u.textureHeight,tt,void 0,void 0,void 0,void 0,void 0,void 0,et),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{const et={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:a};f=new XRWebGLLayer(i,e,et),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),E=new Yn(f.framebufferWidth,f.framebufferHeight,{format:tn,type:xn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(r),Bt.setContext(i),Bt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function j(N){for(let W=0;W<N.removed.length;W++){const et=N.removed[W],tt=b.indexOf(et);tt>=0&&(b[tt]=null,S[tt].disconnect(et))}for(let W=0;W<N.added.length;W++){const et=N.added[W];let tt=b.indexOf(et);if(tt===-1){for(let Rt=0;Rt<S.length;Rt++)if(Rt>=b.length){b.push(et),tt=Rt;break}else if(b[Rt]===null){b[Rt]=et,tt=Rt;break}if(tt===-1)break}const mt=S[tt];mt&&mt.connect(et)}}const Y=new O,$=new O;function k(N,W,et){Y.setFromMatrixPosition(W.matrixWorld),$.setFromMatrixPosition(et.matrixWorld);const tt=Y.distanceTo($),mt=W.projectionMatrix.elements,Rt=et.projectionMatrix.elements,ht=mt[14]/(mt[10]-1),Ct=mt[14]/(mt[10]+1),Ot=(mt[9]+1)/mt[5],It=(mt[9]-1)/mt[5],P=(mt[8]-1)/mt[0],Ae=(Rt[8]+1)/Rt[0],Wt=ht*P,qt=ht*Ae,Et=tt/(-P+Ae),oe=Et*-P;if(W.matrixWorld.decompose(N.position,N.quaternion,N.scale),N.translateX(oe),N.translateZ(Et),N.matrixWorld.compose(N.position,N.quaternion,N.scale),N.matrixWorldInverse.copy(N.matrixWorld).invert(),mt[10]===-1)N.projectionMatrix.copy(W.projectionMatrix),N.projectionMatrixInverse.copy(W.projectionMatrixInverse);else{const St=ht+Et,T=Ct+Et,v=Wt-oe,H=qt+(tt-oe),J=Ot*Ct/T*St,nt=It*Ct/T*St;N.projectionMatrix.makePerspective(v,H,J,nt,St,T),N.projectionMatrixInverse.copy(N.projectionMatrix).invert()}}function at(N,W){W===null?N.matrixWorld.copy(N.matrix):N.matrixWorld.multiplyMatrices(W.matrixWorld,N.matrix),N.matrixWorldInverse.copy(N.matrixWorld).invert()}this.updateCamera=function(N){if(i===null)return;let W=N.near,et=N.far;_.texture!==null&&(_.depthNear>0&&(W=_.depthNear),_.depthFar>0&&(et=_.depthFar)),x.near=L.near=C.near=W,x.far=L.far=C.far=et,(w!==x.near||z!==x.far)&&(i.updateRenderState({depthNear:x.near,depthFar:x.far}),w=x.near,z=x.far),C.layers.mask=N.layers.mask|2,L.layers.mask=N.layers.mask|4,x.layers.mask=C.layers.mask|L.layers.mask;const tt=N.parent,mt=x.cameras;at(x,tt);for(let Rt=0;Rt<mt.length;Rt++)at(mt[Rt],tt);mt.length===2?k(x,C,L):x.projectionMatrix.copy(C.projectionMatrix),rt(N,x,tt)};function rt(N,W,et){et===null?N.matrix.copy(W.matrixWorld):(N.matrix.copy(et.matrixWorld),N.matrix.invert(),N.matrix.multiply(W.matrixWorld)),N.matrix.decompose(N.position,N.quaternion,N.scale),N.updateMatrixWorld(!0),N.projectionMatrix.copy(W.projectionMatrix),N.projectionMatrixInverse.copy(W.projectionMatrixInverse),N.isPerspectiveCamera&&(N.fov=nr*2*Math.atan(1/N.projectionMatrix.elements[5]),N.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(N){l=N,u!==null&&(u.fixedFoveation=N),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=N)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(x)};let lt=null;function At(N,W){if(d=W.getViewerPose(c||o),g=W,d!==null){const et=d.views;f!==null&&(t.setRenderTargetFramebuffer(E,f.framebuffer),t.setRenderTarget(E));let tt=!1;et.length!==x.cameras.length&&(x.cameras.length=0,tt=!0);for(let ht=0;ht<et.length;ht++){const Ct=et[ht];let Ot=null;if(f!==null)Ot=f.getViewport(Ct);else{const P=h.getViewSubImage(u,Ct);Ot=P.viewport,ht===0&&(t.setRenderTargetTextures(E,P.colorTexture,u.ignoreDepthValues?void 0:P.depthStencilTexture),t.setRenderTarget(E))}let It=M[ht];It===void 0&&(It=new ke,It.layers.enable(ht),It.viewport=new ae,M[ht]=It),It.matrix.fromArray(Ct.transform.matrix),It.matrix.decompose(It.position,It.quaternion,It.scale),It.projectionMatrix.fromArray(Ct.projectionMatrix),It.projectionMatrixInverse.copy(It.projectionMatrix).invert(),It.viewport.set(Ot.x,Ot.y,Ot.width,Ot.height),ht===0&&(x.matrix.copy(It.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),tt===!0&&x.cameras.push(It)}const mt=i.enabledFeatures;if(mt&&mt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&h){const ht=h.getDepthInformation(et[0]);ht&&ht.isValid&&ht.texture&&_.init(t,ht,i.renderState)}}for(let et=0;et<S.length;et++){const tt=b[et],mt=S[et];tt!==null&&mt!==void 0&&mt.update(tt,W,c||o)}lt&&lt(N,W),W.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:W}),g=null}const Bt=new al;Bt.setAnimationLoop(At),this.setAnimationLoop=function(N){lt=N},this.dispose=function(){}}}const Fn=new rn,Rp=new de;function Cp(s,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Qo(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,E,S,b){p.isMeshBasicMaterial||p.isMeshLambertMaterial?a(m,p):p.isMeshToonMaterial?(a(m,p),h(m,p)):p.isMeshPhongMaterial?(a(m,p),d(m,p)):p.isMeshStandardMaterial?(a(m,p),u(m,p),p.isMeshPhysicalMaterial&&f(m,p,b)):p.isMeshMatcapMaterial?(a(m,p),g(m,p)):p.isMeshDepthMaterial?a(m,p):p.isMeshDistanceMaterial?(a(m,p),_(m,p)):p.isMeshNormalMaterial?a(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&r(m,p)):p.isPointsMaterial?l(m,p,E,S):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function a(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Ue&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Ue&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const E=t.get(p),S=E.envMap,b=E.envMapRotation;S&&(m.envMap.value=S,Fn.copy(b),Fn.x*=-1,Fn.y*=-1,Fn.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Fn.y*=-1,Fn.z*=-1),m.envMapRotation.value.setFromMatrix4(Rp.makeRotationFromEuler(Fn)),m.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function r(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,E,S){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*E,m.scale.value=S*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function d(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,E){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ue&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=E.texture,m.transmissionSamplerSize.value.set(E.width,E.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){const E=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(E.matrixWorld),m.nearDistance.value=E.shadow.camera.near,m.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Pp(s,t,e,n){let i={},a={},o=[];const r=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(E,S){const b=S.program;n.uniformBlockBinding(E,b)}function c(E,S){let b=i[E.id];b===void 0&&(g(E),b=d(E),i[E.id]=b,E.addEventListener("dispose",m));const D=S.program;n.updateUBOMapping(E,D);const A=t.render.frame;a[E.id]!==A&&(u(E),a[E.id]=A)}function d(E){const S=h();E.__bindingPointIndex=S;const b=s.createBuffer(),D=E.__size,A=E.usage;return s.bindBuffer(s.UNIFORM_BUFFER,b),s.bufferData(s.UNIFORM_BUFFER,D,A),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,S,b),b}function h(){for(let E=0;E<r;E++)if(o.indexOf(E)===-1)return o.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(E){const S=i[E.id],b=E.uniforms,D=E.__cache;s.bindBuffer(s.UNIFORM_BUFFER,S);for(let A=0,C=b.length;A<C;A++){const L=Array.isArray(b[A])?b[A]:[b[A]];for(let M=0,x=L.length;M<x;M++){const w=L[M];if(f(w,A,M,D)===!0){const z=w.__offset,F=Array.isArray(w.value)?w.value:[w.value];let K=0;for(let j=0;j<F.length;j++){const Y=F[j],$=_(Y);typeof Y=="number"||typeof Y=="boolean"?(w.__data[0]=Y,s.bufferSubData(s.UNIFORM_BUFFER,z+K,w.__data)):Y.isMatrix3?(w.__data[0]=Y.elements[0],w.__data[1]=Y.elements[1],w.__data[2]=Y.elements[2],w.__data[3]=0,w.__data[4]=Y.elements[3],w.__data[5]=Y.elements[4],w.__data[6]=Y.elements[5],w.__data[7]=0,w.__data[8]=Y.elements[6],w.__data[9]=Y.elements[7],w.__data[10]=Y.elements[8],w.__data[11]=0):(Y.toArray(w.__data,K),K+=$.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,z,w.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(E,S,b,D){const A=E.value,C=S+"_"+b;if(D[C]===void 0)return typeof A=="number"||typeof A=="boolean"?D[C]=A:D[C]=A.clone(),!0;{const L=D[C];if(typeof A=="number"||typeof A=="boolean"){if(L!==A)return D[C]=A,!0}else if(L.equals(A)===!1)return L.copy(A),!0}return!1}function g(E){const S=E.uniforms;let b=0;const D=16;for(let C=0,L=S.length;C<L;C++){const M=Array.isArray(S[C])?S[C]:[S[C]];for(let x=0,w=M.length;x<w;x++){const z=M[x],F=Array.isArray(z.value)?z.value:[z.value];for(let K=0,j=F.length;K<j;K++){const Y=F[K],$=_(Y),k=b%D,at=k%$.boundary,rt=k+at;b+=at,rt!==0&&D-rt<$.storage&&(b+=D-rt),z.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=b,b+=$.storage}}}const A=b%D;return A>0&&(b+=D-A),E.__size=b,E.__cache={},this}function _(E){const S={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(S.boundary=4,S.storage=4):E.isVector2?(S.boundary=8,S.storage=8):E.isVector3||E.isColor?(S.boundary=16,S.storage=12):E.isVector4?(S.boundary=16,S.storage=16):E.isMatrix3?(S.boundary=48,S.storage=48):E.isMatrix4?(S.boundary=64,S.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),S}function m(E){const S=E.target;S.removeEventListener("dispose",m);const b=o.indexOf(S.__bindingPointIndex);o.splice(b,1),s.deleteBuffer(i[S.id]),delete i[S.id],delete a[S.id]}function p(){for(const E in i)s.deleteBuffer(i[E]);o=[],i={},a={}}return{bind:l,update:c,dispose:p}}class Lp{constructor(t={}){const{canvas:e=oc(),context:n=null,depth:i=!0,stencil:a=!1,alpha:o=!1,antialias:r=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,p=null;const E=[],S=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Fe,this.toneMapping=Rn,this.toneMappingExposure=1;const b=this;let D=!1,A=0,C=0,L=null,M=-1,x=null;const w=new ae,z=new ae;let F=null;const K=new Gt(0);let j=0,Y=e.width,$=e.height,k=1,at=null,rt=null;const lt=new ae(0,0,Y,$),At=new ae(0,0,Y,$);let Bt=!1;const N=new _r;let W=!1,et=!1;this.transmissionResolutionScale=1;const tt=new de,mt=new de,Rt=new O,ht=new ae,Ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ot=!1;function It(){return L===null?k:1}let P=n;function Ae(y,U){return e.getContext(y,U)}try{const y={alpha:!0,depth:i,stencil:a,antialias:r,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${rr}`),e.addEventListener("webglcontextlost",Q,!1),e.addEventListener("webglcontextrestored",pt,!1),e.addEventListener("webglcontextcreationerror",ft,!1),P===null){const U="webgl2";if(P=Ae(U,y),P===null)throw Ae(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(y){throw console.error("THREE.WebGLRenderer: "+y.message),y}let Wt,qt,Et,oe,St,T,v,H,J,nt,Z,bt,ut,_t,Xt,st,xt,Lt,Dt,vt,$t,zt,re,I;function ct(){Wt=new zu(P),Wt.init(),zt=new Sp(P,Wt),qt=new Du(P,Wt,t,zt),Et=new Mp(P,Wt),qt.reverseDepthBuffer&&u&&Et.buffers.depth.setReversed(!0),oe=new Vu(P),St=new lp,T=new bp(P,Wt,Et,St,qt,zt,oe),v=new Nu(b),H=new ku(b),J=new jc(P),re=new Lu(P,J),nt=new Hu(P,J,oe,re),Z=new qu(P,nt,J,oe),Dt=new Wu(P,qt,T),st=new Uu(St),bt=new op(b,v,H,Wt,qt,re,st),ut=new Cp(b,St),_t=new dp,Xt=new gp(Wt),Lt=new Pu(b,v,H,Et,Z,f,l),xt=new vp(b,Z,qt),I=new Pp(P,oe,qt,Et),vt=new Iu(P,Wt,oe),$t=new Gu(P,Wt,oe),oe.programs=bt.programs,b.capabilities=qt,b.extensions=Wt,b.properties=St,b.renderLists=_t,b.shadowMap=xt,b.state=Et,b.info=oe}ct();const X=new Ap(b,P);this.xr=X,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){const y=Wt.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){const y=Wt.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(y){y!==void 0&&(k=y,this.setSize(Y,$,!1))},this.getSize=function(y){return y.set(Y,$)},this.setSize=function(y,U,V=!0){if(X.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Y=y,$=U,e.width=Math.floor(y*k),e.height=Math.floor(U*k),V===!0&&(e.style.width=y+"px",e.style.height=U+"px"),this.setViewport(0,0,y,U)},this.getDrawingBufferSize=function(y){return y.set(Y*k,$*k).floor()},this.setDrawingBufferSize=function(y,U,V){Y=y,$=U,k=V,e.width=Math.floor(y*V),e.height=Math.floor(U*V),this.setViewport(0,0,y,U)},this.getCurrentViewport=function(y){return y.copy(w)},this.getViewport=function(y){return y.copy(lt)},this.setViewport=function(y,U,V,q){y.isVector4?lt.set(y.x,y.y,y.z,y.w):lt.set(y,U,V,q),Et.viewport(w.copy(lt).multiplyScalar(k).round())},this.getScissor=function(y){return y.copy(At)},this.setScissor=function(y,U,V,q){y.isVector4?At.set(y.x,y.y,y.z,y.w):At.set(y,U,V,q),Et.scissor(z.copy(At).multiplyScalar(k).round())},this.getScissorTest=function(){return Bt},this.setScissorTest=function(y){Et.setScissorTest(Bt=y)},this.setOpaqueSort=function(y){at=y},this.setTransparentSort=function(y){rt=y},this.getClearColor=function(y){return y.copy(Lt.getClearColor())},this.setClearColor=function(){Lt.setClearColor(...arguments)},this.getClearAlpha=function(){return Lt.getClearAlpha()},this.setClearAlpha=function(){Lt.setClearAlpha(...arguments)},this.clear=function(y=!0,U=!0,V=!0){let q=0;if(y){let B=!1;if(L!==null){const it=L.texture.format;B=it===fr||it===ur||it===hr}if(B){const it=L.texture.type,dt=it===xn||it===Xn||it===zi||it===yi||it===cr||it===dr,gt=Lt.getClearColor(),yt=Lt.getClearAlpha(),Ut=gt.r,Nt=gt.g,Tt=gt.b;dt?(g[0]=Ut,g[1]=Nt,g[2]=Tt,g[3]=yt,P.clearBufferuiv(P.COLOR,0,g)):(_[0]=Ut,_[1]=Nt,_[2]=Tt,_[3]=yt,P.clearBufferiv(P.COLOR,0,_))}else q|=P.COLOR_BUFFER_BIT}U&&(q|=P.DEPTH_BUFFER_BIT),V&&(q|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Q,!1),e.removeEventListener("webglcontextrestored",pt,!1),e.removeEventListener("webglcontextcreationerror",ft,!1),Lt.dispose(),_t.dispose(),Xt.dispose(),St.dispose(),v.dispose(),H.dispose(),Z.dispose(),re.dispose(),I.dispose(),bt.dispose(),X.dispose(),X.removeEventListener("sessionstart",Mr),X.removeEventListener("sessionend",br),Ln.stop()};function Q(y){y.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),D=!0}function pt(){console.log("THREE.WebGLRenderer: Context Restored."),D=!1;const y=oe.autoReset,U=xt.enabled,V=xt.autoUpdate,q=xt.needsUpdate,B=xt.type;ct(),oe.autoReset=y,xt.enabled=U,xt.autoUpdate=V,xt.needsUpdate=q,xt.type=B}function ft(y){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function Ft(y){const U=y.target;U.removeEventListener("dispose",Ft),he(U)}function he(y){Ee(y),St.remove(y)}function Ee(y){const U=St.get(y).programs;U!==void 0&&(U.forEach(function(V){bt.releaseProgram(V)}),y.isShaderMaterial&&bt.releaseShaderCache(y))}this.renderBufferDirect=function(y,U,V,q,B,it){U===null&&(U=Ct);const dt=B.isMesh&&B.matrixWorld.determinant()<0,gt=fl(y,U,V,q,B);Et.setMaterial(q,dt);let yt=V.index,Ut=1;if(q.wireframe===!0){if(yt=nt.getWireframeAttribute(V),yt===void 0)return;Ut=2}const Nt=V.drawRange,Tt=V.attributes.position;let Yt=Nt.start*Ut,Jt=(Nt.start+Nt.count)*Ut;it!==null&&(Yt=Math.max(Yt,it.start*Ut),Jt=Math.min(Jt,(it.start+it.count)*Ut)),yt!==null?(Yt=Math.max(Yt,0),Jt=Math.min(Jt,yt.count)):Tt!=null&&(Yt=Math.max(Yt,0),Jt=Math.min(Jt,Tt.count));const me=Jt-Yt;if(me<0||me===1/0)return;re.setup(B,q,gt,V,yt);let ue,jt=vt;if(yt!==null&&(ue=J.get(yt),jt=$t,jt.setIndex(ue)),B.isMesh)q.wireframe===!0?(Et.setLineWidth(q.wireframeLinewidth*It()),jt.setMode(P.LINES)):jt.setMode(P.TRIANGLES);else if(B.isLine){let wt=q.linewidth;wt===void 0&&(wt=1),Et.setLineWidth(wt*It()),B.isLineSegments?jt.setMode(P.LINES):B.isLineLoop?jt.setMode(P.LINE_LOOP):jt.setMode(P.LINE_STRIP)}else B.isPoints?jt.setMode(P.POINTS):B.isSprite&&jt.setMode(P.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)kn("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),jt.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(Wt.get("WEBGL_multi_draw"))jt.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{const wt=B._multiDrawStarts,be=B._multiDrawCounts,Qt=B._multiDrawCount,$e=yt?J.get(yt).bytesPerElement:1,jn=St.get(q).currentProgram.getUniforms();for(let Ne=0;Ne<Qt;Ne++)jn.setValue(P,"_gl_DrawID",Ne),jt.render(wt[Ne]/$e,be[Ne])}else if(B.isInstancedMesh)jt.renderInstances(Yt,me,B.count);else if(V.isInstancedBufferGeometry){const wt=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,be=Math.min(V.instanceCount,wt);jt.renderInstances(Yt,me,be)}else jt.render(Yt,me)};function ne(y,U,V){y.transparent===!0&&y.side===nn&&y.forceSinglePass===!1?(y.side=Ue,y.needsUpdate=!0,Xi(y,U,V),y.side=Cn,y.needsUpdate=!0,Xi(y,U,V),y.side=nn):Xi(y,U,V)}this.compile=function(y,U,V=null){V===null&&(V=y),p=Xt.get(V),p.init(U),S.push(p),V.traverseVisible(function(B){B.isLight&&B.layers.test(U.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),y!==V&&y.traverseVisible(function(B){B.isLight&&B.layers.test(U.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),p.setupLights();const q=new Set;return y.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;const it=B.material;if(it)if(Array.isArray(it))for(let dt=0;dt<it.length;dt++){const gt=it[dt];ne(gt,V,B),q.add(gt)}else ne(it,V,B),q.add(it)}),p=S.pop(),q},this.compileAsync=function(y,U,V=null){const q=this.compile(y,U,V);return new Promise(B=>{function it(){if(q.forEach(function(dt){St.get(dt).currentProgram.isReady()&&q.delete(dt)}),q.size===0){B(y);return}setTimeout(it,10)}Wt.get("KHR_parallel_shader_compile")!==null?it():setTimeout(it,10)})};let qe=null;function on(y){qe&&qe(y)}function Mr(){Ln.stop()}function br(){Ln.start()}const Ln=new al;Ln.setAnimationLoop(on),typeof self<"u"&&Ln.setContext(self),this.setAnimationLoop=function(y){qe=y,X.setAnimationLoop(y),y===null?Ln.stop():Ln.start()},X.addEventListener("sessionstart",Mr),X.addEventListener("sessionend",br),this.render=function(y,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),X.enabled===!0&&X.isPresenting===!0&&(X.cameraAutoUpdate===!0&&X.updateCamera(U),U=X.getCamera()),y.isScene===!0&&y.onBeforeRender(b,y,U,L),p=Xt.get(y,S.length),p.init(U),S.push(p),mt.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),N.setFromProjectionMatrix(mt),et=this.localClippingEnabled,W=st.init(this.clippingPlanes,et),m=_t.get(y,E.length),m.init(),E.push(m),X.enabled===!0&&X.isPresenting===!0){const it=b.xr.getDepthSensingMesh();it!==null&&Bs(it,U,-1/0,b.sortObjects)}Bs(y,U,0,b.sortObjects),m.finish(),b.sortObjects===!0&&m.sort(at,rt),Ot=X.enabled===!1||X.isPresenting===!1||X.hasDepthSensing()===!1,Ot&&Lt.addToRenderList(m,y),this.info.render.frame++,W===!0&&st.beginShadows();const V=p.state.shadowsArray;xt.render(V,y,U),W===!0&&st.endShadows(),this.info.autoReset===!0&&this.info.reset();const q=m.opaque,B=m.transmissive;if(p.setupLights(),U.isArrayCamera){const it=U.cameras;if(B.length>0)for(let dt=0,gt=it.length;dt<gt;dt++){const yt=it[dt];Er(q,B,y,yt)}Ot&&Lt.render(y);for(let dt=0,gt=it.length;dt<gt;dt++){const yt=it[dt];Sr(m,y,yt,yt.viewport)}}else B.length>0&&Er(q,B,y,U),Ot&&Lt.render(y),Sr(m,y,U);L!==null&&C===0&&(T.updateMultisampleRenderTarget(L),T.updateRenderTargetMipmap(L)),y.isScene===!0&&y.onAfterRender(b,y,U),re.resetDefaultState(),M=-1,x=null,S.pop(),S.length>0?(p=S[S.length-1],W===!0&&st.setGlobalState(b.clippingPlanes,p.state.camera)):p=null,E.pop(),E.length>0?m=E[E.length-1]:m=null};function Bs(y,U,V,q){if(y.visible===!1)return;if(y.layers.test(U.layers)){if(y.isGroup)V=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(U);else if(y.isLight)p.pushLight(y),y.castShadow&&p.pushShadow(y);else if(y.isSprite){if(!y.frustumCulled||N.intersectsSprite(y)){q&&ht.setFromMatrixPosition(y.matrixWorld).applyMatrix4(mt);const dt=Z.update(y),gt=y.material;gt.visible&&m.push(y,dt,gt,V,ht.z,null)}}else if((y.isMesh||y.isLine||y.isPoints)&&(!y.frustumCulled||N.intersectsObject(y))){const dt=Z.update(y),gt=y.material;if(q&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),ht.copy(y.boundingSphere.center)):(dt.boundingSphere===null&&dt.computeBoundingSphere(),ht.copy(dt.boundingSphere.center)),ht.applyMatrix4(y.matrixWorld).applyMatrix4(mt)),Array.isArray(gt)){const yt=dt.groups;for(let Ut=0,Nt=yt.length;Ut<Nt;Ut++){const Tt=yt[Ut],Yt=gt[Tt.materialIndex];Yt&&Yt.visible&&m.push(y,dt,Yt,V,ht.z,Tt)}}else gt.visible&&m.push(y,dt,gt,V,ht.z,null)}}const it=y.children;for(let dt=0,gt=it.length;dt<gt;dt++)Bs(it[dt],U,V,q)}function Sr(y,U,V,q){const B=y.opaque,it=y.transmissive,dt=y.transparent;p.setupLightsView(V),W===!0&&st.setGlobalState(b.clippingPlanes,V),q&&Et.viewport(w.copy(q)),B.length>0&&$i(B,U,V),it.length>0&&$i(it,U,V),dt.length>0&&$i(dt,U,V),Et.buffers.depth.setTest(!0),Et.buffers.depth.setMask(!0),Et.buffers.color.setMask(!0),Et.setPolygonOffset(!1)}function Er(y,U,V,q){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[q.id]===void 0&&(p.state.transmissionRenderTarget[q.id]=new Yn(1,1,{generateMipmaps:!0,type:Wt.has("EXT_color_buffer_half_float")||Wt.has("EXT_color_buffer_float")?Hi:xn,minFilter:qn,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Kt.workingColorSpace}));const it=p.state.transmissionRenderTarget[q.id],dt=q.viewport||w;it.setSize(dt.z*b.transmissionResolutionScale,dt.w*b.transmissionResolutionScale);const gt=b.getRenderTarget();b.setRenderTarget(it),b.getClearColor(K),j=b.getClearAlpha(),j<1&&b.setClearColor(16777215,.5),b.clear(),Ot&&Lt.render(V);const yt=b.toneMapping;b.toneMapping=Rn;const Ut=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),p.setupLightsView(q),W===!0&&st.setGlobalState(b.clippingPlanes,q),$i(y,V,q),T.updateMultisampleRenderTarget(it),T.updateRenderTargetMipmap(it),Wt.has("WEBGL_multisampled_render_to_texture")===!1){let Nt=!1;for(let Tt=0,Yt=U.length;Tt<Yt;Tt++){const Jt=U[Tt],me=Jt.object,ue=Jt.geometry,jt=Jt.material,wt=Jt.group;if(jt.side===nn&&me.layers.test(q.layers)){const be=jt.side;jt.side=Ue,jt.needsUpdate=!0,Tr(me,V,q,ue,jt,wt),jt.side=be,jt.needsUpdate=!0,Nt=!0}}Nt===!0&&(T.updateMultisampleRenderTarget(it),T.updateRenderTargetMipmap(it))}b.setRenderTarget(gt),b.setClearColor(K,j),Ut!==void 0&&(q.viewport=Ut),b.toneMapping=yt}function $i(y,U,V){const q=U.isScene===!0?U.overrideMaterial:null;for(let B=0,it=y.length;B<it;B++){const dt=y[B],gt=dt.object,yt=dt.geometry,Ut=q===null?dt.material:q,Nt=dt.group;gt.layers.test(V.layers)&&Tr(gt,U,V,yt,Ut,Nt)}}function Tr(y,U,V,q,B,it){y.onBeforeRender(b,U,V,q,B,it),y.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),B.onBeforeRender(b,U,V,q,y,it),B.transparent===!0&&B.side===nn&&B.forceSinglePass===!1?(B.side=Ue,B.needsUpdate=!0,b.renderBufferDirect(V,U,q,B,y,it),B.side=Cn,B.needsUpdate=!0,b.renderBufferDirect(V,U,q,B,y,it),B.side=nn):b.renderBufferDirect(V,U,q,B,y,it),y.onAfterRender(b,U,V,q,B,it)}function Xi(y,U,V){U.isScene!==!0&&(U=Ct);const q=St.get(y),B=p.state.lights,it=p.state.shadowsArray,dt=B.state.version,gt=bt.getParameters(y,B.state,it,U,V),yt=bt.getProgramCacheKey(gt);let Ut=q.programs;q.environment=y.isMeshStandardMaterial?U.environment:null,q.fog=U.fog,q.envMap=(y.isMeshStandardMaterial?H:v).get(y.envMap||q.environment),q.envMapRotation=q.environment!==null&&y.envMap===null?U.environmentRotation:y.envMapRotation,Ut===void 0&&(y.addEventListener("dispose",Ft),Ut=new Map,q.programs=Ut);let Nt=Ut.get(yt);if(Nt!==void 0){if(q.currentProgram===Nt&&q.lightsStateVersion===dt)return Ar(y,gt),Nt}else gt.uniforms=bt.getUniforms(y),y.onBeforeCompile(gt,b),Nt=bt.acquireProgram(gt,yt),Ut.set(yt,Nt),q.uniforms=gt.uniforms;const Tt=q.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(Tt.clippingPlanes=st.uniform),Ar(y,gt),q.needsLights=ml(y),q.lightsStateVersion=dt,q.needsLights&&(Tt.ambientLightColor.value=B.state.ambient,Tt.lightProbe.value=B.state.probe,Tt.directionalLights.value=B.state.directional,Tt.directionalLightShadows.value=B.state.directionalShadow,Tt.spotLights.value=B.state.spot,Tt.spotLightShadows.value=B.state.spotShadow,Tt.rectAreaLights.value=B.state.rectArea,Tt.ltc_1.value=B.state.rectAreaLTC1,Tt.ltc_2.value=B.state.rectAreaLTC2,Tt.pointLights.value=B.state.point,Tt.pointLightShadows.value=B.state.pointShadow,Tt.hemisphereLights.value=B.state.hemi,Tt.directionalShadowMap.value=B.state.directionalShadowMap,Tt.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Tt.spotShadowMap.value=B.state.spotShadowMap,Tt.spotLightMatrix.value=B.state.spotLightMatrix,Tt.spotLightMap.value=B.state.spotLightMap,Tt.pointShadowMap.value=B.state.pointShadowMap,Tt.pointShadowMatrix.value=B.state.pointShadowMatrix),q.currentProgram=Nt,q.uniformsList=null,Nt}function wr(y){if(y.uniformsList===null){const U=y.currentProgram.getUniforms();y.uniformsList=Ss.seqWithValue(U.seq,y.uniforms)}return y.uniformsList}function Ar(y,U){const V=St.get(y);V.outputColorSpace=U.outputColorSpace,V.batching=U.batching,V.batchingColor=U.batchingColor,V.instancing=U.instancing,V.instancingColor=U.instancingColor,V.instancingMorph=U.instancingMorph,V.skinning=U.skinning,V.morphTargets=U.morphTargets,V.morphNormals=U.morphNormals,V.morphColors=U.morphColors,V.morphTargetsCount=U.morphTargetsCount,V.numClippingPlanes=U.numClippingPlanes,V.numIntersection=U.numClipIntersection,V.vertexAlphas=U.vertexAlphas,V.vertexTangents=U.vertexTangents,V.toneMapping=U.toneMapping}function fl(y,U,V,q,B){U.isScene!==!0&&(U=Ct),T.resetTextureUnits();const it=U.fog,dt=q.isMeshStandardMaterial?U.environment:null,gt=L===null?b.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:bi,yt=(q.isMeshStandardMaterial?H:v).get(q.envMap||dt),Ut=q.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Nt=!!V.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Tt=!!V.morphAttributes.position,Yt=!!V.morphAttributes.normal,Jt=!!V.morphAttributes.color;let me=Rn;q.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(me=b.toneMapping);const ue=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,jt=ue!==void 0?ue.length:0,wt=St.get(q),be=p.state.lights;if(W===!0&&(et===!0||y!==x)){const Re=y===x&&q.id===M;st.setState(q,y,Re)}let Qt=!1;q.version===wt.__version?(wt.needsLights&&wt.lightsStateVersion!==be.state.version||wt.outputColorSpace!==gt||B.isBatchedMesh&&wt.batching===!1||!B.isBatchedMesh&&wt.batching===!0||B.isBatchedMesh&&wt.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&wt.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&wt.instancing===!1||!B.isInstancedMesh&&wt.instancing===!0||B.isSkinnedMesh&&wt.skinning===!1||!B.isSkinnedMesh&&wt.skinning===!0||B.isInstancedMesh&&wt.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&wt.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&wt.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&wt.instancingMorph===!1&&B.morphTexture!==null||wt.envMap!==yt||q.fog===!0&&wt.fog!==it||wt.numClippingPlanes!==void 0&&(wt.numClippingPlanes!==st.numPlanes||wt.numIntersection!==st.numIntersection)||wt.vertexAlphas!==Ut||wt.vertexTangents!==Nt||wt.morphTargets!==Tt||wt.morphNormals!==Yt||wt.morphColors!==Jt||wt.toneMapping!==me||wt.morphTargetsCount!==jt)&&(Qt=!0):(Qt=!0,wt.__version=q.version);let $e=wt.currentProgram;Qt===!0&&($e=Xi(q,U,B));let jn=!1,Ne=!1,wi=!1;const le=$e.getUniforms(),He=wt.uniforms;if(Et.useProgram($e.program)&&(jn=!0,Ne=!0,wi=!0),q.id!==M&&(M=q.id,Ne=!0),jn||x!==y){Et.buffers.depth.getReversed()?(tt.copy(y.projectionMatrix),cc(tt),dc(tt),le.setValue(P,"projectionMatrix",tt)):le.setValue(P,"projectionMatrix",y.projectionMatrix),le.setValue(P,"viewMatrix",y.matrixWorldInverse);const Ie=le.map.cameraPosition;Ie!==void 0&&Ie.setValue(P,Rt.setFromMatrixPosition(y.matrixWorld)),qt.logarithmicDepthBuffer&&le.setValue(P,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&le.setValue(P,"isOrthographic",y.isOrthographicCamera===!0),x!==y&&(x=y,Ne=!0,wi=!0)}if(B.isSkinnedMesh){le.setOptional(P,B,"bindMatrix"),le.setOptional(P,B,"bindMatrixInverse");const Re=B.skeleton;Re&&(Re.boneTexture===null&&Re.computeBoneTexture(),le.setValue(P,"boneTexture",Re.boneTexture,T))}B.isBatchedMesh&&(le.setOptional(P,B,"batchingTexture"),le.setValue(P,"batchingTexture",B._matricesTexture,T),le.setOptional(P,B,"batchingIdTexture"),le.setValue(P,"batchingIdTexture",B._indirectTexture,T),le.setOptional(P,B,"batchingColorTexture"),B._colorsTexture!==null&&le.setValue(P,"batchingColorTexture",B._colorsTexture,T));const Ge=V.morphAttributes;if((Ge.position!==void 0||Ge.normal!==void 0||Ge.color!==void 0)&&Dt.update(B,V,$e),(Ne||wt.receiveShadow!==B.receiveShadow)&&(wt.receiveShadow=B.receiveShadow,le.setValue(P,"receiveShadow",B.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(He.envMap.value=yt,He.flipEnvMap.value=yt.isCubeTexture&&yt.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&U.environment!==null&&(He.envMapIntensity.value=U.environmentIntensity),Ne&&(le.setValue(P,"toneMappingExposure",b.toneMappingExposure),wt.needsLights&&pl(He,wi),it&&q.fog===!0&&ut.refreshFogUniforms(He,it),ut.refreshMaterialUniforms(He,q,k,$,p.state.transmissionRenderTarget[y.id]),Ss.upload(P,wr(wt),He,T)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Ss.upload(P,wr(wt),He,T),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&le.setValue(P,"center",B.center),le.setValue(P,"modelViewMatrix",B.modelViewMatrix),le.setValue(P,"normalMatrix",B.normalMatrix),le.setValue(P,"modelMatrix",B.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){const Re=q.uniformsGroups;for(let Ie=0,Os=Re.length;Ie<Os;Ie++){const In=Re[Ie];I.update(In,$e),I.bind(In,$e)}}return $e}function pl(y,U){y.ambientLightColor.needsUpdate=U,y.lightProbe.needsUpdate=U,y.directionalLights.needsUpdate=U,y.directionalLightShadows.needsUpdate=U,y.pointLights.needsUpdate=U,y.pointLightShadows.needsUpdate=U,y.spotLights.needsUpdate=U,y.spotLightShadows.needsUpdate=U,y.rectAreaLights.needsUpdate=U,y.hemisphereLights.needsUpdate=U}function ml(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(y,U,V){St.get(y.texture).__webglTexture=U,St.get(y.depthTexture).__webglTexture=V;const q=St.get(y);q.__hasExternalTextures=!0,q.__autoAllocateDepthBuffer=V===void 0,q.__autoAllocateDepthBuffer||Wt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(y,U){const V=St.get(y);V.__webglFramebuffer=U,V.__useDefaultFramebuffer=U===void 0};const gl=P.createFramebuffer();this.setRenderTarget=function(y,U=0,V=0){L=y,A=U,C=V;let q=!0,B=null,it=!1,dt=!1;if(y){const yt=St.get(y);if(yt.__useDefaultFramebuffer!==void 0)Et.bindFramebuffer(P.FRAMEBUFFER,null),q=!1;else if(yt.__webglFramebuffer===void 0)T.setupRenderTarget(y);else if(yt.__hasExternalTextures)T.rebindTextures(y,St.get(y.texture).__webglTexture,St.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){const Tt=y.depthTexture;if(yt.__boundDepthTexture!==Tt){if(Tt!==null&&St.has(Tt)&&(y.width!==Tt.image.width||y.height!==Tt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");T.setupDepthRenderbuffer(y)}}const Ut=y.texture;(Ut.isData3DTexture||Ut.isDataArrayTexture||Ut.isCompressedArrayTexture)&&(dt=!0);const Nt=St.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Nt[U])?B=Nt[U][V]:B=Nt[U],it=!0):y.samples>0&&T.useMultisampledRTT(y)===!1?B=St.get(y).__webglMultisampledFramebuffer:Array.isArray(Nt)?B=Nt[V]:B=Nt,w.copy(y.viewport),z.copy(y.scissor),F=y.scissorTest}else w.copy(lt).multiplyScalar(k).floor(),z.copy(At).multiplyScalar(k).floor(),F=Bt;if(V!==0&&(B=gl),Et.bindFramebuffer(P.FRAMEBUFFER,B)&&q&&Et.drawBuffers(y,B),Et.viewport(w),Et.scissor(z),Et.setScissorTest(F),it){const yt=St.get(y.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+U,yt.__webglTexture,V)}else if(dt){const yt=St.get(y.texture),Ut=U;P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,yt.__webglTexture,V,Ut)}else if(y!==null&&V!==0){const yt=St.get(y.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,yt.__webglTexture,V)}M=-1},this.readRenderTargetPixels=function(y,U,V,q,B,it,dt){if(!(y&&y.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let gt=St.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&dt!==void 0&&(gt=gt[dt]),gt){Et.bindFramebuffer(P.FRAMEBUFFER,gt);try{const yt=y.texture,Ut=yt.format,Nt=yt.type;if(!qt.textureFormatReadable(Ut)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!qt.textureTypeReadable(Nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=y.width-q&&V>=0&&V<=y.height-B&&P.readPixels(U,V,q,B,zt.convert(Ut),zt.convert(Nt),it)}finally{const yt=L!==null?St.get(L).__webglFramebuffer:null;Et.bindFramebuffer(P.FRAMEBUFFER,yt)}}},this.readRenderTargetPixelsAsync=async function(y,U,V,q,B,it,dt){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let gt=St.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&dt!==void 0&&(gt=gt[dt]),gt){const yt=y.texture,Ut=yt.format,Nt=yt.type;if(!qt.textureFormatReadable(Ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!qt.textureTypeReadable(Nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(U>=0&&U<=y.width-q&&V>=0&&V<=y.height-B){Et.bindFramebuffer(P.FRAMEBUFFER,gt);const Tt=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Tt),P.bufferData(P.PIXEL_PACK_BUFFER,it.byteLength,P.STREAM_READ),P.readPixels(U,V,q,B,zt.convert(Ut),zt.convert(Nt),0);const Yt=L!==null?St.get(L).__webglFramebuffer:null;Et.bindFramebuffer(P.FRAMEBUFFER,Yt);const Jt=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await lc(P,Jt,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Tt),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,it),P.deleteBuffer(Tt),P.deleteSync(Jt),it}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(y,U=null,V=0){y.isTexture!==!0&&(kn("WebGLRenderer: copyFramebufferToTexture function signature has changed."),U=arguments[0]||null,y=arguments[1]);const q=Math.pow(2,-V),B=Math.floor(y.image.width*q),it=Math.floor(y.image.height*q),dt=U!==null?U.x:0,gt=U!==null?U.y:0;T.setTexture2D(y,0),P.copyTexSubImage2D(P.TEXTURE_2D,V,0,0,dt,gt,B,it),Et.unbindTexture()};const _l=P.createFramebuffer(),xl=P.createFramebuffer();this.copyTextureToTexture=function(y,U,V=null,q=null,B=0,it=null){y.isTexture!==!0&&(kn("WebGLRenderer: copyTextureToTexture function signature has changed."),q=arguments[0]||null,y=arguments[1],U=arguments[2],it=arguments[3]||0,V=null),it===null&&(B!==0?(kn("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),it=B,B=0):it=0);let dt,gt,yt,Ut,Nt,Tt,Yt,Jt,me;const ue=y.isCompressedTexture?y.mipmaps[it]:y.image;if(V!==null)dt=V.max.x-V.min.x,gt=V.max.y-V.min.y,yt=V.isBox3?V.max.z-V.min.z:1,Ut=V.min.x,Nt=V.min.y,Tt=V.isBox3?V.min.z:0;else{const Ge=Math.pow(2,-B);dt=Math.floor(ue.width*Ge),gt=Math.floor(ue.height*Ge),y.isDataArrayTexture?yt=ue.depth:y.isData3DTexture?yt=Math.floor(ue.depth*Ge):yt=1,Ut=0,Nt=0,Tt=0}q!==null?(Yt=q.x,Jt=q.y,me=q.z):(Yt=0,Jt=0,me=0);const jt=zt.convert(U.format),wt=zt.convert(U.type);let be;U.isData3DTexture?(T.setTexture3D(U,0),be=P.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(T.setTexture2DArray(U,0),be=P.TEXTURE_2D_ARRAY):(T.setTexture2D(U,0),be=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,U.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,U.unpackAlignment);const Qt=P.getParameter(P.UNPACK_ROW_LENGTH),$e=P.getParameter(P.UNPACK_IMAGE_HEIGHT),jn=P.getParameter(P.UNPACK_SKIP_PIXELS),Ne=P.getParameter(P.UNPACK_SKIP_ROWS),wi=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,ue.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,ue.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Ut),P.pixelStorei(P.UNPACK_SKIP_ROWS,Nt),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Tt);const le=y.isDataArrayTexture||y.isData3DTexture,He=U.isDataArrayTexture||U.isData3DTexture;if(y.isDepthTexture){const Ge=St.get(y),Re=St.get(U),Ie=St.get(Ge.__renderTarget),Os=St.get(Re.__renderTarget);Et.bindFramebuffer(P.READ_FRAMEBUFFER,Ie.__webglFramebuffer),Et.bindFramebuffer(P.DRAW_FRAMEBUFFER,Os.__webglFramebuffer);for(let In=0;In<yt;In++)le&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,St.get(y).__webglTexture,B,Tt+In),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,St.get(U).__webglTexture,it,me+In)),P.blitFramebuffer(Ut,Nt,dt,gt,Yt,Jt,dt,gt,P.DEPTH_BUFFER_BIT,P.NEAREST);Et.bindFramebuffer(P.READ_FRAMEBUFFER,null),Et.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(B!==0||y.isRenderTargetTexture||St.has(y)){const Ge=St.get(y),Re=St.get(U);Et.bindFramebuffer(P.READ_FRAMEBUFFER,_l),Et.bindFramebuffer(P.DRAW_FRAMEBUFFER,xl);for(let Ie=0;Ie<yt;Ie++)le?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ge.__webglTexture,B,Tt+Ie):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Ge.__webglTexture,B),He?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Re.__webglTexture,it,me+Ie):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Re.__webglTexture,it),B!==0?P.blitFramebuffer(Ut,Nt,dt,gt,Yt,Jt,dt,gt,P.COLOR_BUFFER_BIT,P.NEAREST):He?P.copyTexSubImage3D(be,it,Yt,Jt,me+Ie,Ut,Nt,dt,gt):P.copyTexSubImage2D(be,it,Yt,Jt,Ut,Nt,dt,gt);Et.bindFramebuffer(P.READ_FRAMEBUFFER,null),Et.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else He?y.isDataTexture||y.isData3DTexture?P.texSubImage3D(be,it,Yt,Jt,me,dt,gt,yt,jt,wt,ue.data):U.isCompressedArrayTexture?P.compressedTexSubImage3D(be,it,Yt,Jt,me,dt,gt,yt,jt,ue.data):P.texSubImage3D(be,it,Yt,Jt,me,dt,gt,yt,jt,wt,ue):y.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,it,Yt,Jt,dt,gt,jt,wt,ue.data):y.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,it,Yt,Jt,ue.width,ue.height,jt,ue.data):P.texSubImage2D(P.TEXTURE_2D,it,Yt,Jt,dt,gt,jt,wt,ue);P.pixelStorei(P.UNPACK_ROW_LENGTH,Qt),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,$e),P.pixelStorei(P.UNPACK_SKIP_PIXELS,jn),P.pixelStorei(P.UNPACK_SKIP_ROWS,Ne),P.pixelStorei(P.UNPACK_SKIP_IMAGES,wi),it===0&&U.generateMipmaps&&P.generateMipmap(be),Et.unbindTexture()},this.copyTextureToTexture3D=function(y,U,V=null,q=null,B=0){return y.isTexture!==!0&&(kn("WebGLRenderer: copyTextureToTexture3D function signature has changed."),V=arguments[0]||null,q=arguments[1]||null,y=arguments[2],U=arguments[3],B=arguments[4]||0),kn('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(y,U,V,q,B)},this.initRenderTarget=function(y){St.get(y).__webglFramebuffer===void 0&&T.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?T.setTextureCube(y,0):y.isData3DTexture?T.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?T.setTexture2DArray(y,0):T.setTexture2D(y,0),Et.unbindTexture()},this.resetState=function(){A=0,C=0,L=null,Et.reset(),re.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return mn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=Kt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Kt._getUnpackColorSpace()}}const Ze={town:{id:"town",name:"望嘉部落Vungalid",sub:"安全區域 · 部落家屋建設、工藝與 Pulingaw 祭壇",levelRange:"部落中心",quizDifficulty:"easy",mapColor:"#7a808a",skyColor:8112127,fogColor:10803199,fogDensity:.007,monsters:[]},grassland:{id:"grassland",name:"迷霧古林（望嘉／來義古林）",sub:"推薦等級 Lv.1 - 4 · 山豬・山羌・水鹿・頁岩礦脈",levelRange:"Lv.1-4",quizDifficulty:"easy",mapColor:"#489e3c",skyColor:8042713,fogColor:10997467,fogDensity:.011,monsters:["wild_boar","muntjac","sambar_deer","viper"]},desert:{id:"desert",name:"大武山南麓旱坡",sub:"推薦等級 Lv.4 - 7 · 旱坡獵場與野生小米叢",levelRange:"Lv.4-7",quizDifficulty:"normal",mapColor:"#cfa963",skyColor:15124618,fogColor:15257760,fogDensity:.01,monsters:["wild_boar","viper","muntjac","rock_boar"]},labyrinth:{id:"labyrinth",name:"古代祖靈石窟迷陣",sub:"推薦等級 Lv.6 - 10 · 祖靈石碑與遠古寶藏",levelRange:"Lv.6-10",quizDifficulty:"normal",mapColor:"#565f6e",skyColor:2502210,fogColor:1975608,fogDensity:.02,monsters:["stone_guardian","viper","shadow_boar"]},underwater:{id:"underwater",name:"白鷺與望嘉溪谷（瓦魯斯溪）",sub:"推薦等級 Lv.3 - 8 · 巨蝦與巨蟹爭地流域・深潭秘寶",levelRange:"Lv.3-8",quizDifficulty:"normal",mapColor:"#2c82c9",skyColor:6273256,fogColor:2190238,fogDensity:.018,monsters:["giant_shrimp","giant_crab","river_spirit"]},frost:{id:"frost",name:"聖山之巔（Kavulungan）",sub:"推薦等級 Lv.8 - 13 · 太陽神卵生遺址・長鬃山羊・水鹿",levelRange:"Lv.8-13",quizDifficulty:"hard",mapColor:"#d7ecff",skyColor:10339046,fogColor:12770549,fogDensity:.015,monsters:["formosan_serow","sambar_deer","cloud_leopard"]},volcano:{id:"volcano",name:"紅眼禁地（巴里隱居山腳）",sub:"推薦等級 Lv.10 - 15 · 焦黑岩地・檳榔結界與巴里試煉",levelRange:"Lv.10-15",quizDifficulty:"hard",mapColor:"#662b26",skyColor:4528923,fogColor:5382425,fogDensity:.017,monsters:["bali_sentinel","shadow_boar","crimson_viper"]}},Ip=[{id:"act1",title:"第一幕：荒野求生與獵犬引路",summary:"大洪水退去！跟隨神聖獵犬（Giring），探索迷霧古林與望嘉溪谷，並平息「巨蝦與巨蟹」的領土衝突。"},{id:"act2",title:"第二幕：石板屋聚落與階級秩序",summary:"開採黑灰頁岩與木竹，搭建「石板屋、穀倉、集會所」，並鍛造排灣三寶（青銅刀、古陶壺、琉璃珠）提升部落威望！"},{id:"act3",title:"第三幕：人神盟約與五年祭（Maljeveq）",summary:"籌備祭品並舉辦五年祭「刺福球」盛典，通過聖山之巔（Kavulungan）百步蛇靈與紅眼禁地的試煉！"}],Ao={slate_house:{id:"slate_house",name:"傳統石板屋家屋 (Giring)",cost:{slate:6,wood:4},reputation:20,morale:15,desc:"以黑灰頁岩堆疊、刻有百步蛇紋立柱的家屋，大幅提升部落安居度與全隊體力上限(+10 HP)。"},granary:{id:"granary",name:"高架小米穀倉",cost:{wood:5,millet:3},reputation:15,morale:15,desc:"防鼠防潮的高架竹木穀倉，儲存糧食並讓全隊出戰回復與補給更充裕。"},meeting_hall:{id:"meeting_hall",name:"部落集會所 (Tjakuvukuvulj)",cost:{slate:8,wood:6,meat:2},reputation:30,morale:20,desc:"勇士與長老商議政事、訓練年輕獵人的神聖集會所，全隊攻擊與防禦 +3。"},chieftain_platform:{id:"chieftain_platform",name:"頭目祖靈柱與司令台",cost:{slate:10,wood:6,millet:4},reputation:45,morale:25,desc:"象徵人神盟約與貴族責任的石板司令台，完成後即可開啟「五年祭 Maljeveq」最高盛典！"}},We={wooden_club:{id:"wooden_club",name:"竹木短矛",slot:"weapon",atk:5,agi:1,price:40,color:9132587,desc:"大洪水後倖存族人削製的基礎狩獵竹矛。"},copper_sword:{id:"copper_sword",name:"傳統獵弓",slot:"weapon",atk:11,agi:3,price:150,color:14254147,desc:"以彈性竹材製作的排灣族山林獵弓。"},steel_sword:{id:"steel_sword",name:"精鋼山刀 (Lalaw)",slot:"weapon",atk:21,agi:3,price:420,color:13161180,desc:"開山闢路與狩獵山豬必備的雙刃山刀。"},bronze_dagger:{id:"bronze_dagger",name:"排灣三寶・青銅刀",slot:"weapon",atk:35,agi:5,price:920,craftCost:{slate:4,wood:3,gold:250},color:13933368,desc:"排灣三寶之一！刻有祖靈紋飾的禮儀與戰鬥青銅刀。"},flame_sword:{id:"flame_sword",name:"巴里赤焰長矛",slot:"weapon",atk:38,agi:5,price:1050,color:16734762,desc:"融合紅眼禁地火石力量的熾熱長矛。"},sun_spirit_blade:{id:"sun_spirit_blade",name:"太陽神・聖山祖靈刃",slot:"weapon",atk:56,agi:9,price:2500,color:5105407,desc:"傳說中太陽神與百步蛇守護的聖山神刃！"},holy_staff:{id:"holy_staff",name:"Pulingaw 靈占木杖",slot:"weapon",atk:9,mp:14,price:180,color:15128208,desc:"女巫師用以祈福、驅邪與溝通祖靈的法杖。"},sage_staff:{id:"sage_staff",name:"神珠聖木法杖",slot:"weapon",atk:25,mp:32,agi:4,price:880,color:10644479,desc:"鑲嵌無患子神珠的高階巫師法杖。"},cloth_tunic:{id:"cloth_tunic",name:"傳統麻布獵衣",slot:"armor",def:4,price:30,color:1711657,desc:"輕便耐穿的排灣族黑底麻織服。"},rain_cloak:{id:"rain_cloak",name:"芋頭葉防雨蓑衣",slot:"armor",def:8,weatherProof:!0,price:140,craftCost:{wood:3,millet:1,gold:40},color:5082170,desc:"大武山暴雨必備！可抵禦午後雷陣雨與山嵐寒氣。"},leather_armor:{id:"leather_armor",name:"山豬皮護甲",slot:"armor",def:11,price:180,color:8211497,desc:"以山豬厚皮鞣製而成的山林獵甲。"},chain_mail:{id:"chain_mail",name:"水鹿皮百步蛇紋甲",slot:"armor",def:20,hp:15,price:460,color:12069167,desc:"繡有百步蛇菱形紋的勇士戰甲。"},slate_scale_mail:{id:"slate_scale_mail",name:"黑灰頁岩鱗甲",slot:"armor",def:32,hp:30,weatherProof:!0,price:1100,color:6055027,desc:"耐風雨且極為堅固的聖山礦石戰甲。"},light_armor:{id:"light_armor",name:"太陽神・貴族禮裝鎧",slot:"armor",def:48,hp:50,agi:5,weatherProof:!0,price:2600,color:16242004,desc:"閃耀太陽與神鷹榮耀的傳說排灣族大禮服甲。"},pot_lid:{id:"pot_lid",name:"硬木獵盾",slot:"shield",def:3,price:25,color:10251842,desc:"以相思木削製的輕便盾牌。"},iron_shield:{id:"iron_shield",name:"山羊角飾盾",slot:"shield",def:11,price:240,color:10924735,desc:"鑲有長鬃山羊角紋飾的堅固木鐵盾。"},ancient_pottery:{id:"ancient_pottery",name:"排灣三寶・古陶壺",slot:"shield",def:22,mp:18,hp:15,price:780,craftCost:{slate:3,millet:2,gold:200},color:12085308,desc:"排灣三寶之一！祖靈棲息的神聖古陶壺，大幅提升靈力與防護。"},magic_shield:{id:"magic_shield",name:"溪谷水神護盾",slot:"shield",def:22,mp:15,price:780,color:6458111,desc:"蘊含大洪水犧牲水神庇佑的靈力盾牌。"},hero_shield:{id:"hero_shield",name:"百步蛇守護大盾",slot:"shield",def:36,hp:25,price:1900,color:15777340,desc:"刻有百步蛇守護圖騰的部落至寶之盾。"},wind_ring:{id:"wind_ring",name:"山羌靈足飾環",slot:"accessory",agi:12,price:380,color:6485417,desc:"如山羌般迅捷奔馳於山林，大幅提升速度(AGI)。"},water_pearl:{id:"water_pearl",name:"瓦魯斯避水靈珠",slot:"accessory",def:6,mp:15,waterBreath:!0,price:460,color:5431551,desc:"可在望嘉溪谷深潭下自由呼吸而不消耗氧氣！"},glass_beads:{id:"glass_beads",name:"排灣三寶・孔雀琉璃珠",slot:"accessory",atk:8,def:8,mp:20,hp:25,price:850,craftCost:{slate:2,wood:2,gold:220},color:3725045,desc:"排灣三寶之一！象徵守護與盟約的神聖琉璃珠項鍊。"},life_amulet:{id:"life_amulet",name:"山豬牙勇氣項鍊",slot:"accessory",hp:40,atk:6,def:6,price:650,color:16117980,desc:"勇士狩獵山豬後佩戴的榮耀牙飾。"},sun_egg_crest:{id:"sun_egg_crest",name:"太陽神紅白神卵紋章",slot:"accessory",atk:14,def:14,agi:10,hp:35,price:1600,color:16238920,desc:"蘊含聖山起源神力的至高信物。"}},$n={herb:{id:"herb",name:"山蘇與野芋頭",type:"heal_hp",power:42,price:15,desc:"大武山採集的傳統山林野菜，回復單體隊友約 42 HP。"},high_herb:{id:"high_herb",name:"大武山聖草藥",type:"heal_hp",power:100,price:45,desc:"聖山之巔採集的珍貴草藥，回復單體隊友約 100 HP。"},magic_water:{id:"magic_water",name:"傳統小米酒",type:"heal_mp",power:32,price:55,desc:"古陶壺釀造的香醇小米酒，回復 32 MP（也是五年祭必備祭品）。"},bomb_rock:{id:"bomb_rock",name:"石壓火藥石",type:"damage_aoe",power:48,price:90,desc:"戰鬥中使用：對敵全體造成約 48 點爆發傷害。"},soapberry_bead:{id:"soapberry_bead",name:"無患子神珠（靈占）",type:"revive",power:999,price:220,desc:"女巫師祈福神珠，讓倒下的隊友以滿血復活！"}},Rs={flame_slash:{id:"flame_slash",name:"獵矛連刺",kind:"skill",mp:4,target:"enemy",mult:1.55,element:"physical",color:16736804,desc:"排灣族獵人精準的長矛突刺攻擊單體獵物。"},whirlwind_slash:{id:"whirlwind_slash",name:"石板旋風斬",kind:"skill",mp:7,target:"all_enemies",mult:1.2,element:"physical",color:16770155,desc:"揮舞山刀橫掃周圍所有野獸與敵人！"},mountain_thunder:{id:"mountain_thunder",name:"聖山雷霆一擊",kind:"skill",mp:12,target:"enemy",mult:2.4,element:"lightning",color:6221567,desc:"召喚聖山大武山祖靈雷光貫穿強敵！"},mighty_blow:{id:"mighty_blow",name:"勇士撲擊",kind:"skill",mp:5,target:"enemy",mult:1.85,element:"physical",color:16751164,desc:"賭上全身力氣的猛烈狩獵重擊！"},double_strike:{id:"double_strike",name:"獵犬雙咬／連擊",kind:"skill",mp:5,target:"enemy",mult:1.85,element:"physical",color:14281983,desc:"敏捷連續發動兩次快速突擊。"},iron_guard_cry:{id:"iron_guard_cry",name:"部落戰歌鼓舞",kind:"skill",mp:6,target:"all_allies",effect:"atk_up",color:16757575,desc:"唱起排灣古謠戰歌，大幅提升全隊攻擊力！"},bali_flame:{id:"bali_flame",name:"巴里赤焰術",kind:"spell",mp:3,target:"enemy",power:34,element:"fire",color:16732442,desc:"凝聚赤紅烈焰燒灼單體敵人。"},sun_flare:{id:"sun_flare",name:"聖山烈陽火",kind:"spell",mp:8,target:"enemy",power:80,element:"fire",color:16722688,desc:"引動太陽神灼熱光芒轟擊單體敵人。"},mist_blast:{id:"mist_blast",name:"山嵐震爆術",kind:"spell",mp:7,target:"all_enemies",power:40,element:"explosion",color:16755243,desc:"在敵陣引發震撼爆裂，傷害全體敵人。"},mountain_wrath:{id:"mountain_wrath",name:"大武山神怒",kind:"spell",mp:14,target:"all_enemies",power:85,element:"explosion",color:16742144,desc:"毀滅性的聖山能量席捲所有敵人！"},valley_gale:{id:"valley_gale",name:"溪谷疾風術",kind:"spell",mp:5,target:"all_enemies",power:30,element:"wind",color:5697694,desc:"召喚山谷強風切割全體敵人。"},spirit_heal:{id:"spirit_heal",name:"Pulingaw 靈占治癒",kind:"spell",mp:3,target:"ally",effect:"heal",power:48,color:5767069,desc:"女巫師以神珠祈福，回復單體隊友 HP。"},ancestor_rain:{id:"ancestor_rain",name:"祖靈甘霖（群體治癒）",kind:"spell",mp:10,target:"all_allies",effect:"heal",power:72,color:7077826,desc:"大武山祖靈降下聖光甘霖，同時回復全隊大量 HP！"},warrior_blessing:{id:"warrior_blessing",name:"勇士祝福（倍攻）",kind:"spell",mp:6,target:"ally",effect:"atk_up",color:16736866,desc:"將祖靈勇氣灌注給指定隊友，大幅提升攻擊力！"},armor_break:{id:"armor_break",name:"破甲咒術",kind:"spell",mp:4,target:"all_enemies",effect:"def_down",color:12742399,desc:"削弱敵全體的防禦力！"}},Es={wild_boar:{id:"wild_boar",name:"山豬",hp:34,atk:11,def:6,agi:11,exp:18,gold:22,dropResource:{meat:2},model:"boar",color:4863274,scale:1.05,moves:["attack","heavy"]},muntjac:{id:"muntjac",name:"山羌",hp:25,atk:8,def:4,agi:16,exp:15,gold:18,dropResource:{meat:1},model:"muntjac",color:11885102,scale:.95,moves:["attack"]},sambar_deer:{id:"sambar_deer",name:"水鹿",hp:44,atk:12,def:6,agi:15,exp:26,gold:32,dropResource:{meat:2},model:"sambar",color:7031347,scale:1.15,moves:["attack","heavy"]},formosan_serow:{id:"formosan_serow",name:"長鬃山羊",hp:105,atk:29,def:17,agi:25,exp:110,gold:125,dropResource:{meat:3},model:"serow",color:3881021,scale:1.1,moves:["attack","heavy"]},viper:{id:"viper",name:"山林毒蛇",hp:26,atk:10,def:4,agi:14,exp:16,gold:18,model:"snake",color:4946482,scale:1,moves:["attack"]},rock_boar:{id:"rock_boar",name:"巨岩花紋山豬",hp:74,atk:20,def:12,agi:13,exp:48,gold:58,dropResource:{meat:3,slate:1},model:"boar",color:7231821,scale:1.25,moves:["attack","heavy"]},stone_guardian:{id:"stone_guardian",name:"古代石窟守衛",hp:88,atk:24,def:15,agi:14,exp:70,gold:85,dropResource:{slate:2},model:"golem",color:7305093,scale:1.2,moves:["attack","heavy"]},shadow_boar:{id:"shadow_boar",name:"赤目狂暴山豬",hp:130,atk:34,def:18,agi:20,exp:130,gold:145,dropResource:{meat:3},model:"boar",color:3676446,scale:1.35,moves:["attack","heavy","breath"]},giant_shrimp:{id:"giant_shrimp",name:"瓦魯斯巨蝦",hp:62,atk:17,def:10,agi:19,exp:45,gold:55,model:"shrimp",color:15099205,scale:1.2,moves:["attack","heavy"]},giant_crab:{id:"giant_crab",name:"望嘉巨蟹",hp:76,atk:20,def:16,agi:13,exp:56,gold:68,model:"crab",color:13187919,scale:1.25,moves:["attack","heavy"]},river_spirit:{id:"river_spirit",name:"溪谷急流靈",hp:68,atk:18,def:12,agi:21,exp:52,gold:62,model:"spirit",color:2537955,scale:1.15,moves:["attack","spell_aoe"]},cloud_leopard:{id:"cloud_leopard",name:"大武山雲豹",hp:145,atk:35,def:18,agi:30,exp:150,gold:175,model:"leopard",color:14264407,scale:1.25,moves:["attack","heavy"]},bali_sentinel:{id:"bali_sentinel",name:"紅眼結界石像",hp:185,atk:42,def:24,agi:20,exp:190,gold:215,dropResource:{slate:3},model:"golem",color:4531755,scale:1.35,moves:["attack","heavy","spell_aoe"]},crimson_viper:{id:"crimson_viper",name:"赤炎百步蛇影",hp:165,atk:40,def:20,agi:26,exp:175,gold:195,model:"snake",color:10692134,scale:1.25,moves:["attack","breath"]},boss_shrimp_crab:{id:"boss_shrimp_crab",name:"爭地巨蟹王 (溪谷頭目)",hp:180,atk:26,def:15,agi:17,exp:210,gold:350,dropResource:{meat:3,millet:2},model:"crab_boss",color:16727386,scale:1.75,isBoss:!0,moves:["attack","heavy","spell_aoe"]},boss_boar:{id:"boss_boar",name:"花紋山豬王 (迷霧古林頭目)",hp:145,atk:22,def:11,agi:15,exp:170,gold:280,dropResource:{meat:4,slate:2},model:"boar",color:7028262,scale:1.65,isBoss:!0,moves:["attack","heavy","breath"]},bali_golem_king:{id:"bali_golem_king",name:"紅眼巴里魔像王 (最終試煉)",hp:560,atk:54,def:28,agi:29,exp:1500,gold:2500,dropResource:{slate:6,millet:4},model:"golem_king",color:3871517,scale:1.85,isBoss:!0,moves:["attack","heavy","breath","spell_aoe"]}},dl={giring_dog:{id:"giring_dog",name:"奇靈聖犬",role:"望嘉尋地獵犬",color:13210443,hatColor:16107586,modelType:"dog",baseLevel:1,hp:54,mp:14,atk:15,def:9,agi:20,growth:{hp:11,mp:3,atk:5,def:3,agi:4},weapon:null,armor:null,shield:null,accessory:null,abilities:["double_strike","mighty_blow"],learnTable:{1:["double_strike"],4:["mighty_blow"]},joinQuote:"「汪！（神聖獵犬低吼著朝望嘉山林與溪谷方向點頭，願意為你帶路並肩狩獵！）」"},sakanu:{id:"sakanu",name:"莎卡努 (女巫師)",role:"Pulingaw 靈占巫師",color:9186646,hatColor:16115912,baseLevel:2,hp:58,mp:30,atk:12,def:9,agi:14,growth:{hp:11,mp:7,atk:3,def:3,agi:3},weapon:"holy_staff",armor:"cloth_tunic",shield:null,accessory:null,abilities:["spirit_heal","valley_gale","warrior_blessing","ancestor_rain"],learnTable:{1:["spirit_heal"],2:["valley_gale"],4:["warrior_blessing"],6:["ancestor_rain"]},joinQuote:"「我是部落的女巫師 Pulingaw 莎卡努！我將帶著神珠與靈占祝禱守護大家！」"},kales:{id:"kales",name:"卡勒斯 (貴族勇士)",role:"頭目家族守護者",color:12069167,hatColor:16107586,baseLevel:5,hp:105,mp:18,atk:26,def:20,agi:12,growth:{hp:16,mp:3,atk:6,def:5,agi:2},weapon:"steel_sword",armor:"chain_mail",shield:"iron_shield",accessory:null,abilities:["mighty_blow","iron_guard_cry","whirlwind_slash"],learnTable:{1:["mighty_blow"],5:["iron_guard_cry"],7:["whirlwind_slash"]},joinQuote:"「身為大武山頭目家族的勇士，守護族人與分享獵物是我們的責任！」"},muwa:{id:"muwa",name:"姆娃 (太陽巫女)",role:"聖山神語傳承者",color:4926330,hatColor:3725045,baseLevel:7,hp:92,mp:64,atk:15,def:15,agi:24,growth:{hp:10,mp:10,atk:3,def:3,agi:5},weapon:"sage_staff",armor:"cloth_tunic",shield:null,accessory:"wind_ring",abilities:["bali_flame","mist_blast","armor_break","sun_flare","mountain_wrath"],learnTable:{1:["bali_flame","armor_break"],4:["mist_blast"],7:["sun_flare"],9:["mountain_wrath"]},joinQuote:"「謝謝你通過祖靈石窟的考驗！太陽神與百步蛇的古老祝詞將為部落帶來力量。」"}};function Dp(){return{id:"hero",name:"排灣勇士",role:"大洪水倖存者・山林獵人",color:1711657,hatColor:14038060,level:1,exp:0,nextExp:18,maxHp:68,hp:68,maxMp:24,mp:24,baseAtk:16,baseDef:10,baseAgi:14,growth:{hp:14,mp:5,atk:5,def:4,agi:3},equipment:{weapon:"wooden_club",armor:"cloth_tunic",shield:"pot_lid",accessory:null},abilities:["flame_slash","bali_flame","spirit_heal"],learnTable:{1:["flame_slash","bali_flame","spirit_heal"],3:["whirlwind_slash"],6:["sun_flare"],9:["mountain_thunder"]}}}function Up(s){const t=dl[s];return{id:t.id,name:t.name,role:t.role,color:t.color,hatColor:t.hatColor,modelType:t.modelType||"humanoid",level:t.baseLevel,exp:0,nextExp:t.baseLevel*35,maxHp:t.hp,hp:t.hp,maxMp:t.mp,mp:t.mp,baseAtk:t.atk,baseDef:t.def,baseAgi:t.agi,growth:{...t.growth},equipment:{weapon:t.weapon,armor:t.armor,shield:t.shield,accessory:t.accessory},abilities:Object.entries(t.learnTable).filter(([e])=>Number(e)<=t.baseLevel).flatMap(([,e])=>e),learnTable:t.learnTable}}function pe(s){let t=s.baseAtk,e=s.baseDef,n=s.baseAgi,i=0,a=0,o=!1,r=!1;for(const l of Object.values(s.equipment)){if(!l)continue;const c=We[l];c&&(t+=c.atk||0,e+=c.def||0,n+=c.agi||0,i+=c.hp||0,a+=c.mp||0,c.waterBreath&&(o=!0),c.weatherProof&&(r=!0))}return{atk:t,def:e,agi:Math.max(1,n),maxHp:s.maxHp+i,maxMp:s.maxMp+a,waterBreath:o,weatherProof:r}}const G={AIR:0,GRASS:1,DIRT:2,STONE:3,COBBLESTONE:4,WOOD:5,LOG:6,LEAVES:7,SAND:8,SANDSTONE:9,CACTUS:10,WATER:11,CORAL_PINK:12,CORAL_CYAN:13,SEA_LANTERN:14,SNOW:15,ICE:16,OBSIDIAN:17,LAVA:18,BRICK:19,TORCH_STONE:20,GOLD_BLOCK:21,KELP:22},Pt={GRASS_TOP:0,GRASS_SIDE:1,DIRT:2,STONE:3,COBBLESTONE:4,WOOD:5,LOG_SIDE:6,LOG_TOP:7,LEAVES:8,SAND:9,SANDSTONE:10,CACTUS:11,WATER:12,CORAL_PINK:13,CORAL_CYAN:14,SEA_LANTERN:15,SNOW:16,ICE:17,OBSIDIAN:18,LAVA:19,BRICK:20,TORCH_STONE:21,GOLD_BLOCK:22,KELP:23};function Np(s,t){switch(s){case G.GRASS:return t===0?Pt.GRASS_TOP:t===1?Pt.DIRT:Pt.GRASS_SIDE;case G.DIRT:return Pt.DIRT;case G.STONE:return Pt.STONE;case G.COBBLESTONE:return Pt.COBBLESTONE;case G.WOOD:return Pt.WOOD;case G.LOG:return t<=1?Pt.LOG_TOP:Pt.LOG_SIDE;case G.LEAVES:return Pt.LEAVES;case G.SAND:return Pt.SAND;case G.SANDSTONE:return Pt.SANDSTONE;case G.CACTUS:return Pt.CACTUS;case G.WATER:return Pt.WATER;case G.CORAL_PINK:return Pt.CORAL_PINK;case G.CORAL_CYAN:return Pt.CORAL_CYAN;case G.SEA_LANTERN:return Pt.SEA_LANTERN;case G.SNOW:return Pt.SNOW;case G.ICE:return Pt.ICE;case G.OBSIDIAN:return Pt.OBSIDIAN;case G.LAVA:return Pt.LAVA;case G.BRICK:return Pt.BRICK;case G.TORCH_STONE:return Pt.TORCH_STONE;case G.GOLD_BLOCK:return Pt.GOLD_BLOCK;case G.KELP:return Pt.KELP;default:return Pt.STONE}}function hl(s){let t=s%2147483647;return t<=0&&(t+=2147483646),()=>(t=t*16807%2147483647,(t-1)/2147483646)}function fe(s,t,e,n,i){const a=hl(i),o=t*16,r=e*16;for(let l=0;l<16;l++)for(let c=0;c<16;c++)s.fillStyle=n[Math.floor(a()*n.length)],s.fillRect(o+c,r+l,1,1)}function Bp(){const s=document.createElement("canvas");s.width=256,s.height=256;const t=s.getContext("2d"),e=(i,a)=>{const o=i%16,r=Math.floor(i/16);a(o,r)};e(Pt.GRASS_TOP,(i,a)=>fe(t,i,a,["#55a83e","#62bd46","#4a9636","#72cb52"],101)),e(Pt.DIRT,(i,a)=>fe(t,i,a,["#7c5438","#6e4930","#8b6040","#63412a"],102)),e(Pt.GRASS_SIDE,(i,a)=>{fe(t,i,a,["#7c5438","#6e4930","#8b6040"],103);const o=i*16,r=a*16,l=hl(202);for(let c=0;c<16;c++){const d=3+Math.floor(l()*3);for(let h=0;h<d;h++)t.fillStyle=h===0?"#62bd46":"#4a9636",t.fillRect(o+c,r+h,1,1)}}),e(Pt.STONE,(i,a)=>fe(t,i,a,["#7e8590","#8a919c","#707782","#959ca6"],104)),e(Pt.COBBLESTONE,(i,a)=>{fe(t,i,a,["#7d8490","#636a75","#959ca8","#525861"],105);const o=i*16,r=a*16;t.fillStyle="#484d57",t.fillRect(o,r+7,16,1),t.fillRect(o+7,r,1,16),t.fillRect(o,r+15,16,1)}),e(Pt.WOOD,(i,a)=>{fe(t,i,a,["#a97a49","#b88754","#966b3d"],106);const o=i*16,r=a*16;t.fillStyle="#6b4926";for(let l=0;l<16;l+=4)t.fillRect(o,r+l,16,1)}),e(Pt.LOG_SIDE,(i,a)=>{fe(t,i,a,["#5e4024","#4e341c","#6e4c2c"],107);const o=i*16,r=a*16;t.fillStyle="#3b2512";for(let l=2;l<16;l+=4)t.fillRect(o+l,r,1,16)}),e(Pt.LOG_TOP,(i,a)=>{const o=i*16,r=a*16;t.fillStyle="#5e4024",t.fillRect(o,r,16,16),t.fillStyle="#c49b66",t.fillRect(o+2,r+2,12,12),t.fillStyle="#a8804f",t.fillRect(o+5,r+5,6,6)}),e(Pt.LEAVES,(i,a)=>fe(t,i,a,["#2d7a2b","#389434","#226120","#48ad42"],108)),e(Pt.SAND,(i,a)=>fe(t,i,a,["#e8d18b","#dec57c","#f0db9a","#d4ba70"],109)),e(Pt.SANDSTONE,(i,a)=>{fe(t,i,a,["#d6b769","#caa958","#e2c57a"],110);const o=i*16,r=a*16;t.fillStyle="#b39042",t.fillRect(o,r+4,16,1),t.fillRect(o,r+12,16,1)}),e(Pt.CACTUS,(i,a)=>{fe(t,i,a,["#2b8234","#246e2b","#34993e"],111);const o=i*16,r=a*16;t.fillStyle="#184d1d";for(let l=2;l<16;l+=4)t.fillRect(o+l,r,1,16);t.fillStyle="#d6f5c9",t.fillRect(o+4,r+4,1,1),t.fillRect(o+12,r+10,1,1)}),e(Pt.WATER,(i,a)=>fe(t,i,a,["#2b87e3","#3696f2","#2375cc","#4da6ff"],112)),e(Pt.CORAL_PINK,(i,a)=>fe(t,i,a,["#ff5e92","#ff85ad","#e33b72","#ffb3cb"],113)),e(Pt.CORAL_CYAN,(i,a)=>fe(t,i,a,["#22d3ee","#38e8ff","#0ea5c6","#8af3ff"],114)),e(Pt.SEA_LANTERN,(i,a)=>{const o=i*16,r=a*16;t.fillStyle="#73d9d9",t.fillRect(o,r,16,16),t.fillStyle="#c8ffff",t.fillRect(o+2,r+2,12,12),t.fillStyle="#ffffff",t.fillRect(o+5,r+5,6,6)}),e(Pt.SNOW,(i,a)=>fe(t,i,a,["#f0f8ff","#e2f1fc","#ffffff","#d4e8f7"],116)),e(Pt.ICE,(i,a)=>{fe(t,i,a,["#7ec8ff","#9bd7ff","#65b5f2"],117);const o=i*16,r=a*16;t.fillStyle="#d4f0ff",t.fillRect(o+2,r+3,5,1),t.fillRect(o+9,r+11,4,1)}),e(Pt.OBSIDIAN,(i,a)=>fe(t,i,a,["#1b1429","#271c3b","#120c1c","#3c295c"],118)),e(Pt.LAVA,(i,a)=>fe(t,i,a,["#ff4500","#ff7700","#ffd000","#cc2200"],119)),e(Pt.BRICK,(i,a)=>{fe(t,i,a,["#5d6675","#515966","#697385"],120);const o=i*16,r=a*16;t.fillStyle="#363c47",t.fillRect(o,r+7,16,1),t.fillRect(o,r+15,16,1),t.fillRect(o+7,r,1,8),t.fillRect(o+15,r+8,1,8)}),e(Pt.TORCH_STONE,(i,a)=>{fe(t,i,a,["#5d6675","#515966"],121);const o=i*16,r=a*16;t.fillStyle="#ff9d2e",t.fillRect(o+4,r+4,8,8),t.fillStyle="#fff08a",t.fillRect(o+6,r+6,4,4)}),e(Pt.GOLD_BLOCK,(i,a)=>{fe(t,i,a,["#f5c842","#ffd95e","#dba622"],122);const o=i*16,r=a*16;t.fillStyle="#fff3a6",t.fillRect(o+2,r+2,12,2),t.fillRect(o+2,r+2,2,12)}),e(Pt.KELP,(i,a)=>fe(t,i,a,["#1f8f54","#27a863","#166e3f"],123));const n=new kc(s);return n.magFilter=ze,n.minFilter=ze,n.colorSpace=Fe,n.generateMipmaps=!1,n}const Me=-72,ui=71,Je=144,Di=36,Oi=12,Ui=16;function Ro(s,t,e){return(t*Je+e)*Je+s}function ms(s,t){const e=Math.sin(s*127.1+t*311.7)*43758.5453123;return e-Math.floor(e)}function Ni(s,t){const e=Math.floor(s),n=Math.floor(t),i=s-e,a=t-n,o=i*i*(3-2*i),r=a*a*(3-2*a),l=ms(e,n),c=ms(e+1,n),d=ms(e,n+1),h=ms(e+1,n+1);return l+(c-l)*o+(d-l)*r+(l-c-d+h)*o*r}function Fi(s,t){return s>=-16&&s<=16&&t>=-16&&t<=16?"town":t>=17&&s>=-46&&s<=46?"underwater":s<=-17&&t<=-25?"labyrinth":s>=-16&&s<=24&&t<=-25?"frost":s>=25&&t<=-25?"volcano":s>=17?"desert":"grassland"}class Op{constructor(){this.blocks=new Uint8Array(Je*Di*Je),this.chests=[],this.npcs=[],this.bossSpawns=[],this.resourceNodes=[],this.biomeCenters={town:{x:0,z:0,label:"望嘉部落Vungalid"},grassland:{x:-44,z:2,label:"迷霧古林（望嘉／來義）"},desert:{x:44,z:2,label:"大武山南麓旱坡"},underwater:{x:0,z:46,label:"白鷺與望嘉溪谷"},labyrinth:{x:-28,z:-28,label:"祖靈石窟入口"},frost:{x:4,z:-48,label:"聖山之巔 Kavulungan"},volcano:{x:48,z:-50,label:"紅眼禁地（巴里）"}},this.generate()}inBounds(t,e,n){return t>=Me&&t<=ui&&n>=Me&&n<=ui&&e>=0&&e<Di}getBlock(t,e,n){return this.inBounds(t,e,n)?this.blocks[Ro(t-Me,e,n-Me)]:G.AIR}setBlock(t,e,n,i){this.inBounds(t,e,n)&&(this.blocks[Ro(t-Me,e,n-Me)]=i)}isSolid(t,e,n){const i=this.getBlock(t,e,n);return i!==G.AIR&&i!==G.WATER&&i!==G.KELP}getSurfaceY(t,e){for(let n=2;n<Di-2;n++)if(this.isSolid(t,n-1,e)&&!this.isSolid(t,n,e)&&!this.isSolid(t,n+1,e))return n;for(let n=Di-1;n>=1;n--)if(this.isSolid(t,n,e))return n+1;return 13}fillBox(t,e,n,i,a,o,r){const l=Math.min(t,i),c=Math.max(t,i),d=Math.min(e,a),h=Math.max(e,a),u=Math.min(n,o),f=Math.max(n,o);for(let g=l;g<=c;g++)for(let _=d;_<=h;_++)for(let m=u;m<=f;m++)this.setBlock(g,_,m,r)}generate(){for(let t=Me;t<=ui;t++)for(let e=Me;e<=ui;e++){const n=Fi(t,e);let i=12,a=G.GRASS,o=G.DIRT;if(n==="town")i=12,a=G.COBBLESTONE,o=G.STONE;else if(n==="grassland"){const r=Ni(t*.04,e*.04);i=12+Math.round(r*2),Math.abs(e)<=4&&(i=12),a=G.GRASS,o=G.DIRT}else if(n==="desert"){const r=Ni(t*.045+10,e*.045+10);i=12+Math.round(r*2),Math.abs(e)<=4&&(i=12),a=G.SAND,o=G.SANDSTONE}else if(n==="underwater"){const r=Math.max(0,e-18),l=Math.max(0,46-Math.abs(t)),c=Math.min(1,r/12)*Math.min(1,l/8),d=Ni(t*.06+30,e*.06+30);i=Math.round(12-c*7+d*1.5),i=Math.max(4,Math.min(12,i)),a=G.SAND,o=G.STONE}else if(n==="labyrinth")i=12,a=G.BRICK,o=G.STONE;else if(n==="frost"){const r=Ni(t*.045+50,e*.045+50);i=12+Math.round(r*3),(Math.abs(t)<=4||e>=-50&&e<=-44)&&(i=12),a=r>.68?G.ICE:G.SNOW,o=G.STONE}else if(n==="volcano"){const r=Ni(t*.05+90,e*.05+90);i=12+Math.round(r*2),a=G.OBSIDIAN,o=G.STONE}for(let r=0;r<=i;r++){let l=G.STONE;r===i?l=a:r>=i-2&&(l=o),this.setBlock(t,r,e,l)}if(n==="underwater"&&i<Oi)for(let r=i+1;r<=Oi;r++)this.setBlock(t,r,e,G.WATER)}this.buildTown(),this.buildGrassland(),this.buildDesert(),this.buildUnderwater(),this.buildLabyrinth(),this.buildHarshTerrain(),this.buildRoads(),this.populatePOIs()}buildRoads(){this.fillBox(-50,12,-1,-16,12,1,G.WOOD),this.fillBox(-50,13,-1,-16,18,1,G.AIR),this.fillBox(-55,12,0,-53,12,7,G.WOOD),this.fillBox(-55,13,0,-53,18,7,G.AIR),this.fillBox(16,12,-1,57,12,1,G.SANDSTONE),this.fillBox(16,13,-1,57,18,1,G.AIR),this.fillBox(-1,12,16,1,12,20,G.WOOD),this.fillBox(-1,13,16,1,18,20,G.AIR),this.fillBox(-2,12,-49,2,12,-16,G.COBBLESTONE),this.fillBox(-2,13,-49,2,20,-16,G.AIR),this.fillBox(-27,12,-30,-2,12,-27,G.COBBLESTONE),this.fillBox(-27,13,-30,-2,18,-27,G.AIR),this.fillBox(2,12,-49,24,12,-45,G.COBBLESTONE),this.fillBox(2,13,-49,24,18,-45,G.AIR)}buildTown(){this.fillBox(-15,13,-15,15,22,15,G.AIR),this.fillBox(-15,12,-15,15,12,15,G.COBBLESTONE),this.fillBox(-2,12,-2,2,12,2,G.SANDSTONE),this.setBlock(0,12,0,G.GOLD_BLOCK);for(let t=-16;t<=16;t++)Math.abs(t)>4&&(this.fillBox(t,13,-16,t,15,-16,G.BRICK),this.fillBox(t,13,16,t,15,16,G.BRICK),this.fillBox(-16,13,t,-16,15,t,G.BRICK),this.fillBox(16,13,t,16,15,t,G.BRICK));for(const t of[-5,5])this.fillBox(t,13,-16,t,16,-16,G.TORCH_STONE),this.fillBox(t,13,16,t,16,16,G.TORCH_STONE),this.fillBox(-16,13,t,-16,16,t,G.TORCH_STONE),this.fillBox(16,13,t,16,16,t,G.TORCH_STONE);this.buildHut(-13,-13,7,6,G.WOOD,G.LOG),this.buildHut(6,-13,7,6,G.SANDSTONE,G.BRICK),this.buildHut(-13,6,7,6,G.COBBLESTONE,G.GOLD_BLOCK)}buildHut(t,e,n,i,a,o){for(const r of[t,t+n])for(const l of[e,e+i])this.fillBox(r,13,l,r,16,l,a);this.fillBox(t,17,e,t+n,17,e+i,o)}buildGrassland(){const t=[[-26,-14],[-34,12],[-42,-8],[-55,16],[-62,-12],[-28,20],[-48,22],[-64,4],[-36,-18]];for(const[e,n]of t){const i=this.getSurfaceY(e,n);this.fillBox(e,i,n,e,i+3,n,G.LOG),this.fillBox(e-2,i+3,n-2,e+2,i+4,n+2,G.LEAVES),this.fillBox(e-1,i+5,n-1,e+1,i+5,n+1,G.LEAVES)}this.fillBox(-58,12,6,-50,13,14,G.COBBLESTONE),this.fillBox(-55,14,9,-53,14,11,G.GOLD_BLOCK)}buildDesert(){const t=[[24,10],[29,-12],[38,18],[45,-18],[62,16],[66,-4],[25,-16]];for(const[e,n]of t){const i=this.getSurfaceY(e,n);this.fillBox(e,i,n,e,i+3,n,G.CACTUS)}this.fillBox(30,12,2,38,16,10,G.AIR),this.fillBox(30,11,2,38,11,10,G.GRASS),this.fillBox(32,11,4,36,11,8,G.WATER),this.fillBox(31,12,3,31,16,3,G.LOG),this.fillBox(29,16,1,33,16,5,G.LEAVES);for(let e=0;e<7;e++)this.fillBox(49+e,13+e,-16+e,63-e,13+e,-2-e,G.SANDSTONE);this.fillBox(52,13,-13,60,16,-5,G.AIR),this.fillBox(54,13,-5,58,16,-1,G.AIR),this.setBlock(56,13,-9,G.GOLD_BLOCK)}buildUnderwater(){const t=[[-20,34,G.CORAL_PINK],[-10,44,G.CORAL_CYAN],[14,38,G.CORAL_PINK],[24,52,G.CORAL_CYAN],[-26,56,G.CORAL_CYAN],[8,60,G.CORAL_PINK]];for(const[n,i,a]of t){const o=this.getSurfaceY(n,i);this.fillBox(n,o,i,n+1,o+1,i+1,a),this.setBlock(n,o+2,i,G.SEA_LANTERN)}const e=[[-16,38],[-6,52],[18,46],[28,36],[-30,46],[12,64]];for(const[n,i]of e){const a=this.getSurfaceY(n,i);for(let o=a;o<Oi-1;o++)this.setBlock(n,o,i,G.KELP)}this.fillBox(-6,5,48,6,5,60,G.COBBLESTONE),this.fillBox(-5,6,49,-5,10,49,G.SANDSTONE),this.fillBox(5,6,49,5,10,49,G.SANDSTONE),this.fillBox(-5,6,59,-5,10,59,G.SANDSTONE),this.fillBox(5,6,59,5,10,59,G.SANDSTONE),this.fillBox(-2,6,53,2,6,55,G.GOLD_BLOCK),this.setBlock(0,7,54,G.SEA_LANTERN)}buildLabyrinth(){this.fillBox(-66,12,-66,-26,12,-26,G.BRICK),this.fillBox(-66,13,-66,-26,15,-26,G.BRICK);const o=Array.from({length:10},()=>Array(10).fill(!1)),r=[[9,9]];o[9][9]=!0;const l=(h,u)=>{const f=-66+u*4+1,g=-66+h*4+1;this.fillBox(f,13,g,f+2,15,g+2,G.AIR)};l(9,9);let c=4242;const d=()=>(c=c*16807%2147483647,(c-1)/2147483646);for(;r.length>0;){const[h,u]=r[r.length-1],f=[[-1,0],[1,0],[0,-1],[0,1]].filter(([g,_])=>{const m=h+g,p=u+_;return m>=0&&m<10&&p>=0&&p<10&&!o[m][p]});if(f.length===0)r.pop();else{const[g,_]=f[Math.floor(d()*f.length)],m=h+g,p=u+_;if(o[m][p]=!0,l(m,p),_!==0){const E=-66+Math.max(u,p)*4,S=-66+h*4+1;this.fillBox(E,13,S,E,15,S+2,G.AIR)}else{const E=-66+Math.max(h,m)*4,S=-66+u*4+1;this.fillBox(S,13,E,S+2,15,E,G.AIR)}(m+p)%3===0&&this.setBlock(-66+p*4,15,-66+m*4,G.TORCH_STONE),r.push([m,p])}}for(let h=1;h<9;h+=2)for(let u=1;u<9;u+=3)if(d()<.45){const f=-66+(u+1)*4,g=-66+h*4+1;this.fillBox(f,13,g,f,15,g+2,G.AIR)}this.fillBox(-31,13,-27,-26,15,-25,G.AIR),this.fillBox(-27,13,-31,-25,15,-26,G.AIR),this.fillBox(-65,13,-65,-55,15,-55,G.AIR),this.setBlock(-61,12,-61,G.GOLD_BLOCK)}buildHarshTerrain(){this.fillBox(-2,12,-36,2,12,-17,G.COBBLESTONE),this.fillBox(-2,13,-36,2,22,-17,G.AIR),this.fillBox(4,12,-52,14,12,-42,G.ICE),this.fillBox(4,13,-52,14,20,-42,G.AIR),this.fillBox(34,12,-66,66,12,-40,G.LAVA),this.fillBox(34,13,-66,66,24,-40,G.AIR),this.fillBox(22,12,-49,58,12,-45,G.OBSIDIAN),this.fillBox(22,13,-49,58,24,-45,G.AIR),this.fillBox(53,12,-62,59,12,-46,G.OBSIDIAN),this.fillBox(50,13,-64,62,13,-54,G.OBSIDIAN),this.fillBox(54,13,-60,58,13,-57,G.GOLD_BLOCK);for(const[t,e]of[[51,-63],[61,-63],[51,-55],[61,-55]])this.fillBox(t,14,e,t,19,e,G.TORCH_STONE)}populatePOIs(){const t=[{id:"c_town_1",x:10,z:10,biome:"town",reward:{gold:80,item:"herb",qty:3,res:{slate:3,wood:3}},label:"聚落補給陶箱"},{id:"c_grass_1",x:-24,z:-8,biome:"grassland",reward:{gold:90,equip:"copper_sword",res:{wood:3}},label:"古林獵人箱"},{id:"c_grass_2",x:-45,z:18,biome:"grassland",reward:{gold:100,equip:"leather_armor",res:{slate:3}},label:"千年巨木秘寶"},{id:"c_grass_3",x:-54,z:10,biome:"grassland",reward:{gold:160,equip:"iron_shield",res:{meat:3}},label:"古樓聖壇寶箱"},{id:"c_desert_1",x:26,z:-12,biome:"desert",reward:{gold:130,item:"high_herb",qty:2,res:{millet:3}},label:"旱坡小米補給箱"},{id:"c_desert_2",x:35,z:7,biome:"desert",reward:{gold:190,equip:"wind_ring",res:{wood:3}},label:"山泉秘寶"},{id:"c_desert_3",x:56,z:-9,biome:"desert",reward:{gold:320,equip:"steel_sword",res:{slate:4}},label:"石砌密室寶箱"},{id:"c_water_1",x:-18,z:36,biome:"underwater",reward:{gold:200,equip:"water_pearl",res:{wood:3}},label:"望嘉溪潭寶箱"},{id:"c_water_2",x:22,z:48,biome:"underwater",reward:{gold:260,item:"magic_water",qty:3,res:{millet:3}},label:"瓦魯斯溪秘寶"},{id:"c_water_3",x:0,z:54,biome:"underwater",reward:{gold:450,equip:"magic_shield",res:{slate:4}},label:"退水祭壇寶箱"},{id:"c_maze_1",x:-40,z:-36,biome:"labyrinth",reward:{gold:220,item:"bomb_rock",qty:3,res:{slate:3}},label:"石窟轉角寶箱"},{id:"c_maze_2",x:-32,z:-60,biome:"labyrinth",reward:{gold:300,equip:"life_amulet",res:{meat:3}},label:"祖靈石碑秘寶"},{id:"c_maze_3",x:-61,z:-61,biome:"labyrinth",reward:{gold:500,equip:"flame_sword",res:{slate:5}},label:"石窟聖域寶箱"},{id:"c_frost_1",x:9,z:-47,biome:"frost",reward:{gold:420,equip:"slate_scale_mail",res:{slate:4}},label:"神卵聖湖寶箱"},{id:"c_frost_2",x:-10,z:-62,biome:"frost",reward:{gold:380,item:"soapberry_bead",qty:2,res:{millet:4}},label:"聖山雪峰秘寶"},{id:"c_volcano_1",x:36,z:-47,biome:"volcano",reward:{gold:600,equip:"hero_shield"},label:"檳榔結界橋寶箱"},{id:"c_volcano_2",x:60,z:-32,biome:"volcano",reward:{gold:700,equip:"sun_egg_crest"},label:"紅眼巴里秘寶"},{id:"c_volcano_3",x:56,z:-61,biome:"volcano",reward:{gold:1e3,equip:"sun_spirit_blade"},label:"太陽神・祖靈寶箱"}];this.chests=t.map(n=>({...n,y:this.getSurfaceY(n.x,n.z),opened:!1})),this.npcs=[{id:"king",name:"大洪水長老 (Vuvu)",role:"king",x:0,z:-5,y:this.getSurfaceY(0,-5),color:12069167,hatColor:16107586},{id:"innkeeper",name:"部落篝火休憩處",role:"inn",x:-9,z:-9,y:this.getSurfaceY(-9,-9),color:4892774,hatColor:16777215},{id:"shopkeeper",name:"三寶工藝・裝備作坊",role:"shop",x:9,z:-9,y:this.getSurfaceY(9,-9),color:14254147,hatColor:3896265},{id:"companion_dog",name:"奇靈聖犬 (獵犬)",role:"recruit",companionId:"giring_dog",x:-11,z:2,y:this.getSurfaceY(-11,2),color:13210443,hatColor:16107586,modelType:"dog"},{id:"companion_sakanu",name:"莎卡努 (女巫師)",role:"recruit",companionId:"sakanu",x:-9,z:9,y:this.getSurfaceY(-9,9),color:9186646,hatColor:16115912},{id:"companion_kales",name:"卡勒斯 (貴族勇士)",role:"recruit",companionId:"kales",x:34,z:3,y:this.getSurfaceY(34,3),color:12069167,hatColor:16107586},{id:"companion_muwa",name:"姆娃 (太陽巫女)",role:"recruit",companionId:"muwa",x:-60,z:-59,y:this.getSurfaceY(-60,-59),color:4926330,hatColor:3725045}],this.bossSpawns=[{id:"boss_boar_altar",monsterId:"boss_boar",x:-54,z:10,y:this.getSurfaceY(-54,10),defeated:!1},{id:"boss_shrimp_crab",monsterId:"boss_shrimp_crab",x:0,z:54,y:this.getSurfaceY(0,54),defeated:!1},{id:"boss_bali_king",monsterId:"bali_golem_king",x:56,z:-58,y:this.getSurfaceY(56,-58),defeated:!1}];const e=[{id:"r_slate_1",kind:"slate",label:"黑灰頁岩礦脈",x:-22,z:6,amount:4},{id:"r_slate_2",kind:"slate",label:"黑灰頁岩礦脈",x:-40,z:-10,amount:5},{id:"r_slate_3",kind:"slate",label:"祖靈石板脈",x:-28,z:-32,amount:5},{id:"r_slate_4",kind:"slate",label:"聖山頁岩脈",x:6,z:-38,amount:6},{id:"r_wood_1",kind:"wood",label:"古林箭竹木叢",x:-25,z:-3,amount:4},{id:"r_wood_2",kind:"wood",label:"溪谷巨竹叢",x:-8,z:22,amount:4},{id:"r_wood_3",kind:"wood",label:"古林相思木",x:-48,z:12,amount:5},{id:"r_wood_4",kind:"wood",label:"紅眼檳榔林",x:32,z:-30,amount:5},{id:"r_millet_1",kind:"millet",label:"野生小米叢",x:22,z:4,amount:3},{id:"r_millet_2",kind:"millet",label:"野生芋頭與小米",x:-20,z:12,amount:3},{id:"r_millet_3",kind:"millet",label:"望嘉溪畔小米",x:8,z:20,amount:4},{id:"r_millet_4",kind:"millet",label:"聖山藥草小米叢",x:-4,z:-42,amount:4}];this.resourceNodes=e.map(n=>({...n,y:this.getSurfaceY(n.x,n.z),cooldown:0}))}buildMeshes(){const t=Bp(),e=new Ke({map:t,vertexColors:!0}),n=new Ke({map:t,vertexColors:!0,transparent:!0,opacity:.72,side:nn}),i=new _e,a=Je/Ui,o=[{dir:[0,1,0],corners:[[0,1,1],[1,1,1],[1,1,0],[0,1,0]],shade:1,fd:0},{dir:[0,-1,0],corners:[[0,0,0],[1,0,0],[1,0,1],[0,0,1]],shade:.58,fd:1},{dir:[1,0,0],corners:[[1,0,1],[1,0,0],[1,1,0],[1,1,1]],shade:.8,fd:2},{dir:[-1,0,0],corners:[[0,0,0],[0,0,1],[0,1,1],[0,1,0]],shade:.8,fd:3},{dir:[0,0,1],corners:[[0,0,1],[1,0,1],[1,1,1],[0,1,1]],shade:.88,fd:4},{dir:[0,0,-1],corners:[[1,0,0],[0,0,0],[0,1,0],[1,1,0]],shade:.88,fd:5}],r=1/16;for(let l=0;l<a;l++)for(let c=0;c<a;c++){const d=[],h=[],u=[],f=[],g=[],_=[],m=[],p=[],E=[],S=[],b=Me+l*Ui,D=Me+c*Ui;for(let A=0;A<Ui;A++)for(let C=0;C<Ui;C++){const L=b+A,M=D+C;for(let x=0;x<Di;x++){const w=this.getBlock(L,x,M);if(w===G.AIR)continue;const z=w===G.WATER||w===G.ICE;for(const F of o){const K=L+F.dir[0],j=x+F.dir[1],Y=M+F.dir[2],$=this.getBlock(K,j,Y);if(z){if($===w||$!==G.AIR&&$!==G.WATER&&$!==G.KELP)continue}else if($!==G.AIR&&$!==G.WATER&&$!==G.ICE&&$!==G.KELP)continue;const k=z?_:d,at=z?m:h,rt=z?p:u,lt=z?E:f,At=z?S:g,Bt=k.length/3,N=Np(w,F.fd),W=N%16,et=Math.floor(N/16),tt=W*r+.001,mt=(W+1)*r-.001,Rt=1-et*r-.001,ht=1-(et+1)*r+.001,Ct=[[tt,ht],[mt,ht],[mt,Rt],[tt,Rt]];for(let Ot=0;Ot<4;Ot++){const It=F.corners[Ot];k.push(L+It[0]-.5,x+It[1],M+It[2]-.5),at.push(F.dir[0],F.dir[1],F.dir[2]),rt.push(Ct[Ot][0],Ct[Ot][1]);const P=w===G.LAVA||w===G.SEA_LANTERN||w===G.TORCH_STONE?1.15:F.shade;lt.push(P,P,P)}At.push(Bt,Bt+1,Bt+2,Bt,Bt+2,Bt+3)}}}if(d.length>0){const A=new vn;A.setAttribute("position",new Pe(d,3)),A.setAttribute("normal",new Pe(h,3)),A.setAttribute("uv",new Pe(u,2)),A.setAttribute("color",new Pe(f,3)),A.setIndex(g);const C=new ee(A,e);i.add(C)}if(_.length>0){const A=new vn;A.setAttribute("position",new Pe(_,3)),A.setAttribute("normal",new Pe(m,3)),A.setAttribute("uv",new Pe(p,2)),A.setAttribute("color",new Pe(E,3)),A.setIndex(S);const C=new ee(A,n);i.add(C)}}return i}}function R(s,t,e,n,i=0){const a=new ce(s,t,e),o=new Ke({color:n,emissive:i});return new ee(a,o)}function ki({bodyColor:s=1711657,skinColor:t=14063206,hatColor:e=16107586,weaponColor:n=null,shieldColor:i=null,isHero:a=!1,isMage:o=!1,paiwanRole:r=""}={}){const l=new _e,c=r||(a?"hero":o?"shaman":"warrior"),d=t===16764840?14063206:t,h=c==="elder"?15067115:1447968,u={hero:1711657,noble:9379108,shaman:5511993,sun_priest:2497866,elder:2757657,innkeeper:1985119,crafter:3024676,warrior:s||1711657},f={hero:13184044,noble:16107586,shaman:14038060,sun_priest:3725045,elder:13184044,innkeeper:15105605,crafter:14254147,warrior:13184044},g=u[c]||s,_=f[c]||13184044,m=c==="noble"||c==="elder"?16107586:c==="sun_priest"?3725045:c==="innkeeper"?15105605:12069167,p=R(.24,.52,.26,1448226);p.position.set(-.14,.26,0);const E=R(.24,.52,.26,1448226);E.position.set(.14,.26,0);const S=R(.26,.16,.28,m);S.position.set(0,-.08,0);const b=R(.26,.16,.28,m);if(b.position.set(0,-.08,0),p.add(S),E.add(b),l.add(p,E),c==="shaman"){const N=R(.62,.34,.38,3872816);N.position.set(0,.4,0);const W=R(.65,.08,.4,14038060);W.position.set(0,.28,0);const et=R(.66,.05,.41,16107586);et.position.set(0,.22,0);const tt=R(.14,.18,.14,12753234);tt.position.set(-.34,.54,.08),l.add(N,W,et,tt)}else if(c==="sun_priest"){const N=R(.6,.44,.36,2497866);N.position.set(0,.36,0);const W=R(.62,.07,.38,3725045);W.position.set(0,.18,0),l.add(N,W)}else if(c==="elder"){const N=R(.6,.36,.36,3675420);N.position.set(0,.38,0);const W=R(.62,.06,.38,16107586);W.position.set(0,.23,0),l.add(N,W)}else if(c==="innkeeper"){const N=R(.58,.32,.34,13065260);N.position.set(0,.4,0);const W=R(.16,.16,.14,7055439);W.position.set(.32,.55,.06),l.add(N,W)}else if(c==="noble"){const N=R(.42,.28,.33,9379108);N.position.set(0,.42,0);const W=R(.44,.05,.34,16107586);W.position.set(0,.29,0),l.add(N,W)}const D=R(.56,.62,.3,g);D.position.set(0,.83,0),l.add(D);const A=R(.58,.11,.32,_);A.position.set(0,.58,0);const C=R(.64,.11,.32,_);if(C.position.set(0,1.1,0),l.add(A,C),c==="hero"||c==="warrior"){const N=R(.46,.1,.32,15909176);N.position.set(0,.95,0);const W=R(.11,.11,.34,3725045);W.position.set(0,.95,0);const et=R(.12,.12,.33,14038060);et.position.set(-.12,.77,0);const tt=R(.12,.12,.33,3061874);tt.position.set(.12,.77,0);const mt=R(.22,.48,.14,9132587);mt.position.set(.1,.88,-.2),mt.rotation.z=.25;const Rt=R(.18,.1,.12,16119285);Rt.position.set(.16,1.14,-.2),l.add(N,W,et,tt,mt,Rt)}else if(c==="noble"){const N=R(.24,.24,.33,16107586);N.position.set(0,.86,0),N.rotation.z=Math.PI/4;const W=R(.12,.12,.35,14038060);W.position.set(0,.86,0);const et=R(.58,.72,.06,11018278);et.position.set(0,.72,-.19);const tt=R(.6,.1,.07,16107586);tt.position.set(0,.38,-.19),l.add(N,W,et,tt)}else if(c==="shaman"){const N=R(.46,.08,.33,16107586);N.position.set(0,.96,0);const W=R(.36,.08,.34,3725045);W.position.set(0,.84,0);const et=R(.6,.24,.34,14038060);et.position.set(0,1,-.02),l.add(N,W,et)}else if(c==="sun_priest"){const N=R(.22,.08,.36,16107586);N.position.set(-.34,1.12,0),N.rotation.z=.25;const W=R(.22,.08,.36,16107586);W.position.set(.34,1.12,0),W.rotation.z=-.25;const et=R(.18,.18,.34,3725045);et.position.set(0,.88,0),et.rotation.z=Math.PI/4;const tt=R(.54,.74,.06,4008046);tt.position.set(0,.72,-.19),l.add(N,W,et,tt)}else if(c==="elder"){const N=R(.2,.2,.34,16107586);N.position.set(0,.88,0);const W=R(.56,.72,.06,7018016);W.position.set(0,.72,-.19),l.add(N,W)}else if(c==="crafter"){const N=R(.46,.64,.33,9132587);N.position.set(0,.68,.01);const W=R(.28,.16,.35,6044190);W.position.set(0,.58,.02);const et=R(.08,.24,.32,14254147);et.position.set(-.15,.98,0);const tt=R(.08,.24,.32,14254147);tt.position.set(.15,.98,0),l.add(N,W,et,tt)}else{const N=R(.5,.42,.32,3107672);N.position.set(0,.88,0);const W=R(.32,.08,.34,16107586);W.position.set(0,1,0),l.add(N,W)}const L=new _e;l.add(L);const M=R(.46,.46,.46,d);M.position.set(0,1.38,0),l.add(M);const x=R(.48,.38,.1,h);x.position.set(0,1.38,-.21);const w=R(.07,.26,.3,h);w.position.set(-.23,1.4,-.05);const z=R(.07,.26,.3,h);if(z.position.set(.23,1.4,-.05),l.add(x,w,z),c==="elder"){const N=R(.24,.22,.06,15067115);N.position.set(0,1.18,.23),l.add(N)}const F=R(.07,.08,.04,1710638);F.position.set(-.1,1.4,.23);const K=R(.07,.08,.04,1710638);if(K.position.set(.1,1.4,.23),l.add(F,K),c==="shaman"){const N=R(.5,.18,.5,15920608);N.position.set(0,1.57,0);const W=R(.4,.07,.52,14038060);W.position.set(0,1.54,0);const et=R(.16,.16,.1,16777215);et.position.set(-.24,1.62,.14);const tt=R(.16,.16,.1,16777215);tt.position.set(.24,1.62,.14);const mt=R(.06,.06,.12,16107586);mt.position.set(-.24,1.62,.14);const Rt=R(.06,.06,.12,16107586);Rt.position.set(.24,1.62,.14),l.add(N,W,et,tt,mt,Rt)}else if(c==="sun_priest"){const N=R(.5,.15,.5,2497866);N.position.set(0,1.56,0);const W=R(.4,.08,.52,3725045);W.position.set(0,1.56,0);for(const et of[-.45,0,.45]){const tt=R(.08,.24,.08,16107586);tt.position.set(Math.sin(et)*.26,1.72,.18),tt.rotation.z=-et,l.add(tt)}l.add(N,W)}else if(c==="crafter"||c==="innkeeper"){const N=R(.5,.14,.5,c==="crafter"?9380900:1985119);N.position.set(0,1.56,0);const W=R(.36,.06,.52,16107586);W.position.set(0,1.56,0);const et=R(.12,.12,.1,c==="crafter"?14254147:16774102);et.position.set(.24,1.58,.12),l.add(N,W,et)}else{const N=R(.5,.15,.5,1448226);N.position.set(0,1.56,0);const W=R(.46,.1,.46,2238003);W.position.set(0,1.64,0);const et=R(.38,.07,.52,14038060);et.position.set(0,1.56,0);const tt=R(.2,.07,.53,16107586);tt.position.set(0,1.56,0);const mt=R(.06,.15,.06,16316142);mt.position.set(-.14,1.62,.25),mt.rotation.z=.28;const Rt=R(.06,.15,.06,16316142);Rt.position.set(.14,1.62,.25),Rt.rotation.z=-.28,l.add(N,W,et,tt,mt,Rt),(c==="noble"?[-.14,0,.14]:[-.1,.08]).forEach((Ct,Ot)=>{const It=R(.055,Ot===1&&c==="noble"?.46:.38,.055,2827296);It.position.set(Ct,1.86,-.06),It.rotation.z=-Ct*1.8;const P=R(.06,.11,.06,16119285);P.position.set(Ct*1.35,Ot===1&&c==="noble"?2.08:2.02,-.06),P.rotation.z=-Ct*1.8,l.add(It,P)})}const j=new _e;j.position.set(-.38,1.06,0);const Y=R(.2,.52,.22,d);Y.position.set(0,-.22,0);const $=R(.22,.22,.24,g);$.position.set(0,-.06,0),j.add(Y,$);const k=new _e;k.position.set(.38,1.06,0);const at=R(.2,.52,.22,d);at.position.set(0,-.22,0);const rt=R(.22,.22,.24,g);rt.position.set(0,-.06,0),k.add(at,rt);const lt=new _e;lt.position.set(0,-.44,.22),k.add(lt);const At=new _e;At.position.set(-.14,-.26,.14),j.add(At),l.add(j,k);const Bt=(N,W,et,tt="",mt="")=>{for(;lt.children.length;)lt.remove(lt.children[0]);for(;At.children.length;)At.remove(At.children[0]);for(;L.children.length;)L.remove(L.children[0]);const Rt=N||(c==="elder"?9132587:c==="shaman"||c==="sun_priest"?12753234:c==="crafter"?12088115:null);if(Rt)if(c==="elder"||c==="shaman"||c==="sun_priest"){const ht=R(.08,.95,.08,7029795);ht.position.set(0,.2,.06);const Ct=R(.18,.18,.18,c==="sun_priest"?3725045:16107586,3351040);Ct.position.set(0,.7,.06),lt.add(ht,Ct)}else if(c==="crafter"){const ht=R(.08,.45,.08,6044190);ht.rotation.x=Math.PI/2,ht.position.set(0,.04,.2);const Ct=R(.24,.16,.16,12088115);Ct.position.set(0,.08,.42),lt.add(ht,Ct)}else if(tt==="copper_sword"){const ht=R(.06,.75,.12,9132587);ht.position.set(0,.14,.18);const Ct=R(.06,.14,.1,16107586);Ct.position.set(0,.5,.08);const Ot=R(.06,.14,.1,16107586);Ot.position.set(0,-.22,.08),lt.add(ht,Ct,Ot)}else{const ht=R(.08,.16,.08,6044190);ht.rotation.x=Math.PI/2;const Ct=tt==="iron_spear"?.92:.65,Ot=R(.09,.09,Ct,Rt,Rt===5105407?1065045:0);Ot.position.set(0,.06,.28+(Ct-.65)*.4),lt.add(ht,Ot)}if(W){const ht=R(.08,.46,.38,W),Ct=R(.1,.16,.16,16107586);Ct.rotation.x=Math.PI/4,At.add(ht,Ct)}if(mt==="rain_cloak"){const ht=R(.64,.58,.1,3897912);ht.position.set(0,.8,-.2);const Ct=R(.68,.14,.36,5150276);Ct.position.set(0,1.12,-.04),L.add(ht,Ct)}et&&C.material.color.setHex(et)};return Bt(n,i,_),l.userData={leftLeg:p,rightLeg:E,leftArmPivot:j,rightArmPivot:k,setGearVisual:Bt,updateFromMember(N){var ht,Ct,Ot,It,P,Ae;const W=((ht=N.equipment)==null?void 0:ht.weapon)||"",et=((Ct=N.equipment)==null?void 0:Ct.armor)||"",tt=W?(Ot=We[W])==null?void 0:Ot.color:null,mt=(It=N.equipment)!=null&&It.shield?(P=We[N.equipment.shield])==null?void 0:P.color:null,Rt=et?(Ae=We[et])==null?void 0:Ae.color:_;Bt(tt,mt,Rt,W,et)}},l}function Fp(s=!1){const t=new _e,e=R(.75,.45,.65,9132587);e.position.set(0,.225,0);const n=R(.79,.1,.69,16107586);n.position.set(0,.42,0);const i=new _e;i.position.set(0,.45,-.32);const a=R(.75,.24,.65,11038260);a.position.set(0,.12,.32);const o=R(.14,.14,.08,16766720);return o.position.set(0,.02,.65),i.add(a,o),s&&(i.rotation.x=-.95),t.add(e,n,i),t.userData={lidPivot:i,opened:s},t}function sr(s=13210443){const t=new _e,e=R(.42,.34,.72,s);e.position.set(0,.42,0);const n=R(.44,.32,.26,15785664);n.position.set(0,.43,.24);const i=R(.4,.1,.14,14038060);i.position.set(0,.56,.32);const a=R(.36,.32,.36,s);a.position.set(0,.68,.44);const o=R(.2,.14,.16,2760988);o.position.set(0,.62,.64);const r=R(.09,.16,.08,7030050);r.position.set(-.14,.88,.38);const l=R(.09,.16,.08,7030050);l.position.set(.14,.88,.38);const c=R(.06,.06,.04,1118481);c.position.set(-.11,.72,.62);const d=R(.06,.06,.04,1118481);d.position.set(.11,.72,.62);const h=R(.1,.28,.1,15785664);h.position.set(0,.6,-.4),h.rotation.x=-.5;for(const[u,f]of[[-.14,-.24],[.14,-.24],[-.14,.24],[.14,.24]]){const g=R(.12,.32,.12,10251828);g.position.set(u,.16,f),t.add(g)}return t.add(e,n,i,a,o,r,l,c,d,h),t.userData={isDog:!0,updateFromMember(){}},t}function ar(s){const t=new _e,e=s.color||2856447,n=s.scale||1;if(s.model==="golem"){const i=R(.32,.55,.32,e);i.position.set(-.22,.28,0);const a=R(.32,.55,.32,e);a.position.set(.22,.28,0);const o=R(.9,.85,.55,e);o.position.set(0,.98,0);const r=R(.45,.4,.42,e);r.position.set(0,1.6,.05);const l=R(.1,.08,.06,16729344,11149824);l.position.set(-.11,1.63,.26);const c=R(.1,.08,.06,16729344,11149824);c.position.set(.11,1.63,.26);const d=R(.32,.32,.58,s.id==="bali_sentinel"?14235704:5032432,s.id==="bali_sentinel"?6684672:671058);d.position.set(0,.98,0),d.rotation.z=Math.PI/4;const h=R(.28,.78,.28,e);h.position.set(-.62,.95,.08);const u=R(.28,.78,.28,e);u.position.set(.62,.95,.08),t.add(i,a,o,r,l,c,d,h,u)}else if(s.model==="golem_king"){const i=R(.38,.62,.38,2234396);i.position.set(-.26,.31,0);const a=R(.38,.62,.38,2234396);a.position.set(.26,.31,0);const o=R(1.08,.96,.64,e);o.position.set(0,1.1,0);const r=R(.4,.4,.68,16722731,10027008);r.position.set(0,1.1,0),r.rotation.z=Math.PI/4;const l=R(.56,.48,.52,2757659);l.position.set(0,1.84,.06);const c=R(.14,.1,.06,16720418,15597568);c.position.set(-.14,1.88,.32);const d=R(.14,.1,.06,16720418,15597568);d.position.set(.14,1.88,.32);const h=R(.62,.16,.56,16107586,5583616);h.position.set(0,2.15,.06);const u=R(.12,.34,.12,16726843,6684672);u.position.set(-.24,2.34,.06);const f=R(.12,.34,.12,16726843,6684672);f.position.set(.24,2.34,.06);const g=R(.36,.94,.36,2757659);g.position.set(-.78,1.04,.12);const _=R(.36,.94,.36,2757659);_.position.set(.78,1.04,.12),t.add(i,a,o,r,l,c,d,h,u,f,g,_)}else if(s.model==="snake"){[[0,.14,.52,.34,.24,.44],[-.14,.14,.18,.36,.24,.36],[-.22,.14,-.14,.34,.22,.36],[.06,.14,-.44,.3,.2,.36],[.24,.14,-.72,.22,.16,.34],[.12,.14,-.98,.14,.12,.26]].forEach(([h,u,f,g,_,m],p)=>{const E=R(g,_,m,e);if(E.position.set(h,u,f),t.add(E),p<5){const S=R(g*.52,.06,m*.52,s.id==="crimson_viper"?16107586:1976598);S.position.set(h,u+_/2+.02,f),S.rotation.y=Math.PI/4,t.add(S)}});const a=R(.28,.36,.28,e);a.position.set(0,.36,.64),a.rotation.x=.25;const o=R(.42,.24,.46,e);o.position.set(0,.54,.78);const r=R(.22,.18,.16,e);r.position.set(0,.56,1.04);const l=R(.08,.08,.05,16767293,8930304);l.position.set(-.16,.6,.94);const c=R(.08,.08,.05,16767293,8930304);c.position.set(.16,.6,.94);const d=R(.06,.03,.26,16726876);d.position.set(0,.48,1.2),t.add(a,o,r,l,c,d)}else if(s.model==="shrimp"){for(let u=0;u<4;u++){const f=R(.46-u*.05,.32-u*.03,.32,e);f.position.set(0,.42-u*.05,.28-u*.3),t.add(f)}const i=R(.46,.08,.24,16752488);i.position.set(0,.22,-.82);const a=R(.48,.38,.44,e);a.position.set(0,.52,.52);const o=R(.08,.08,.08,1118481);o.position.set(-.18,.64,.74);const r=R(.08,.08,.08,1118481);r.position.set(.18,.64,.74);const l=R(.04,.04,.72,16757642);l.position.set(-.2,.6,1.05),l.rotation.y=.25;const c=R(.04,.04,.72,16757642);c.position.set(.2,.6,1.05),c.rotation.y=-.25;const d=R(.18,.16,.48,16731438);d.position.set(-.34,.36,.8);const h=R(.18,.16,.48,16731438);h.position.set(.34,.36,.8);for(let u=0;u<3;u++){const f=R(.24,.08,.08,13060140);f.position.set(-.3,.18,.25-u*.28);const g=R(.24,.08,.08,13060140);g.position.set(.3,.18,.25-u*.28),t.add(f,g)}t.add(i,a,o,r,l,c,d,h)}else if(s.model==="crab"||s.model==="crab_boss"){const i=R(1.06,.36,.78,e);i.position.set(0,.36,0);const a=R(.82,.16,.56,10033966);a.position.set(0,.56,-.04);const o=R(.07,.18,.07,1118481);o.position.set(-.22,.62,.34);const r=R(.07,.18,.07,1118481);r.position.set(.22,.62,.34);const l=R(.26,.22,.42,e);l.position.set(-.58,.46,.44);const c=R(.32,.28,.38,16734830);c.position.set(-.52,.54,.76);const d=R(.26,.22,.42,e);d.position.set(.58,.46,.44);const h=R(.32,.28,.38,16734830);h.position.set(.52,.54,.76);for(let u=-1;u<=1;u++){const f=R(.42,.1,.1,9379374);f.position.set(-.68,.16,u*.26),f.rotation.z=.35;const g=R(.42,.1,.1,9379374);g.position.set(.68,.16,u*.26),g.rotation.z=-.35,t.add(f,g)}if(t.add(i,a,o,r,l,c,d,h),s.model==="crab_boss"){const u=R(.48,.2,.44,16766720,5583616);u.position.set(0,.72,-.02),t.add(u)}}else if(s.model==="spirit"){const i=R(.56,.64,.56,e,740198);i.position.set(0,.85,0);const a=R(.84,.18,.84,8055039);a.position.set(0,.52,0);const o=R(.68,.14,.68,13105151);o.position.set(0,.26,0);const r=R(.11,.11,.05,16777215,6743807);r.position.set(-.14,.92,.29);const l=R(.11,.11,.05,16777215,6743807);l.position.set(.14,.92,.29),t.add(i,a,o,r,l)}else if(s.model==="leopard"){const i=R(.54,.44,1.06,e);i.position.set(0,.58,0);for(const[u,f]of[[-.25,-.22],[-.25,.22],[.25,-.22],[.25,.22]]){const g=R(.08,.22,.24,3876892);g.position.set(u,.6,f),t.add(g)}const a=R(.4,.36,.42,e);a.position.set(0,.86,.62);const o=R(.24,.16,.16,15916994);o.position.set(0,.78,.86);const r=R(.1,.12,.06,3876892);r.position.set(-.15,1.08,.56);const l=R(.1,.12,.06,3876892);l.position.set(.15,1.08,.56);const c=R(.07,.07,.04,16769610);c.position.set(-.12,.9,.83);const d=R(.07,.07,.04,16769610);d.position.set(.12,.9,.83);const h=R(.14,.14,.82,3876892);h.position.set(0,.66,-.82),h.rotation.x=-.35;for(const[u,f]of[[-.18,-.38],[.18,-.38],[-.18,.38],[.18,.38]]){const g=R(.15,.4,.15,e);g.position.set(u,.2,f),t.add(g)}t.add(i,a,o,r,l,c,d,h)}else if(s.model==="humanoid"){const i=ki({bodyColor:e,skinColor:e,hatColor:3357517,weaponColor:11582151});t.add(i)}else if(s.model==="boar"){const i=R(.68,.52,.96,e);i.position.set(0,.52,0);const a=R(.22,.12,.85,2497817);a.position.set(0,.82,-.02);const o=R(.54,.46,.48,e);o.position.set(0,.6,.58);const r=R(.32,.2,.16,13076859);r.position.set(0,.48,.86);const l=R(.06,.18,.06,16249830);l.position.set(-.18,.56,.85),l.rotation.z=.25;const c=R(.06,.18,.06,16249830);c.position.set(.18,.56,.85),c.rotation.z=-.25;const d=R(.12,.14,.08,2497817);d.position.set(-.22,.88,.5);const h=R(.12,.14,.08,2497817);h.position.set(.22,.88,.5);const u=R(.07,.07,.04,1118481);u.position.set(-.18,.68,.82);const f=R(.07,.07,.04,1118481);f.position.set(.18,.68,.82);for(const[g,_]of[[-.22,-.32],[.22,-.32],[-.22,.32],[.22,.32]]){const m=R(.16,.3,.16,2497817);m.position.set(g,.15,_),t.add(m)}if(s.id==="rock_boar"||s.isBoss)for(const g of[-.22,.02,.24]){const _=R(.71,.28,.1,15916736);_.position.set(0,.58,g),t.add(_)}if(s.isBoss){const g=R(.38,.18,.38,16766720,5583616);g.position.set(0,.96,.56),t.add(g)}t.add(i,a,o,r,l,c,d,h,u,f)}else if(s.model==="muntjac"){const i=R(.46,.38,.78,e);i.position.set(0,.58,0);const a=R(.36,.1,.64,15785664);a.position.set(0,.39,0);const o=R(.22,.32,.22,e);o.position.set(0,.84,.34);const r=R(.3,.28,.38,e);r.position.set(0,1.02,.5);const l=R(.08,.18,.06,e);l.position.set(-.14,1.2,.42);const c=R(.08,.18,.06,e);c.position.set(.14,1.2,.42);const d=R(.04,.16,.04,14207144);d.position.set(-.07,1.22,.5);const h=R(.04,.16,.04,14207144);h.position.set(.07,1.22,.5);const u=R(.06,.06,.04,1710618);u.position.set(-.13,1.05,.64);const f=R(.06,.06,.04,1710618);f.position.set(.13,1.05,.64);for(const[g,_]of[[-.15,-.28],[.15,-.28],[-.15,.28],[.15,.28]]){const m=R(.11,.42,.11,7551518);m.position.set(g,.21,_),t.add(m)}t.add(i,a,o,r,l,c,d,h,u,f)}else if(s.model==="serow"){const i=R(.58,.5,.92,e);i.position.set(0,.68,0);const a=R(.42,.36,.36,15260088);a.position.set(0,.88,.34);const o=R(.38,.36,.44,2894639);o.position.set(0,1.12,.54);const r=R(.06,.28,.07,1315864);r.position.set(-.11,1.38,.46),r.rotation.x=-.38;const l=R(.06,.28,.07,1315864);l.position.set(.11,1.38,.46),l.rotation.x=-.38;const c=R(.08,.16,.06,e);c.position.set(-.2,1.22,.44);const d=R(.08,.16,.06,e);d.position.set(.2,1.22,.44);const h=R(.07,.07,.04,16765286);h.position.set(-.16,1.15,.74);const u=R(.07,.07,.04,16765286);u.position.set(.16,1.15,.74);for(const[f,g]of[[-.19,-.34],[.19,-.34],[-.19,.34],[.19,.34]]){const _=R(.15,.46,.15,2762796);_.position.set(f,.23,g),t.add(_)}t.add(i,a,o,r,l,c,d,h,u)}else if(s.model==="sambar"){const i=R(.62,.52,1.06,e);i.position.set(0,.82,0);const a=R(.14,.18,.12,15920608);a.position.set(0,.96,-.56);const o=R(.28,.48,.28,e);o.position.set(0,1.18,.44);const r=R(.36,.34,.46,e);r.position.set(0,1.44,.62);const l=R(.1,.2,.06,e);l.position.set(-.22,1.56,.5);const c=R(.1,.2,.06,e);c.position.set(.22,1.56,.5);const d=R(.06,.46,.06,15260088);d.position.set(-.12,1.78,.52),d.rotation.z=.2;const h=R(.05,.22,.05,15260088);h.position.set(-.2,1.88,.62),h.rotation.x=.55;const u=R(.06,.46,.06,15260088);u.position.set(.12,1.78,.52),u.rotation.z=-.2;const f=R(.05,.22,.05,15260088);f.position.set(.2,1.88,.62),f.rotation.x=.55;const g=R(.07,.07,.04,1710618);g.position.set(-.16,1.47,.82);const _=R(.07,.07,.04,1710618);_.position.set(.16,1.47,.82);for(const[m,p]of[[-.2,-.4],[.2,-.4],[-.2,.4],[.2,.4]]){const E=R(.14,.58,.14,4534048);E.position.set(m,.29,p),t.add(E)}t.add(i,a,o,r,l,c,d,h,u,f,g,_)}else{const i=R(.62,.42,.9,e);i.position.set(0,.52,0);const a=R(.42,.38,.42,e);a.position.set(0,.74,.54);const o=R(.08,.08,.05,16724787);o.position.set(-.12,.78,.75);const r=R(.08,.08,.05,16724787);r.position.set(.12,.78,.75);for(const[l,c]of[[-.22,-.32],[.22,-.32],[-.22,.32],[.22,.32]]){const d=R(.16,.36,.16,e);d.position.set(l,.18,c),t.add(d)}t.add(i,a,o,r)}return t.scale.setScalar(n),t}function fi(s,t,e=8,n=!0){const i=s.userData||{};if(i.wings&&(i.wings[0].rotation.z=Math.sin(t*9)*.45,i.wings[1].rotation.z=-Math.sin(t*9)*.45),!i.leftLeg||!i.rightLeg)return;const a=n?.55:0,o=Math.sin(t*e)*a;i.leftLeg.rotation.x=o,i.rightLeg.rotation.x=-o,i.leftArmPivot.rotation.x=-o*.8,i.rightArmPivot.rotation.x=o*.8}const Co={english:[{diff:"easy",q:"英文單字「adventure」的中文意思是？",a:"冒險",wrong:["魔法","休息","交易"],exp:"adventure 意為「冒險、奇遇」。"},{diff:"easy",q:"英文單字「shield」的中文意思是？",a:"盾牌",wrong:["長劍","藥水","頭盔"],exp:"shield 是盾牌；sword 是劍。"},{diff:"easy",q:"「勇氣」的英文是哪一個？",a:"courage",wrong:["curtain","custom","cushion"],exp:"courage 表示勇氣。"},{diff:"easy",q:"下列哪一個單字代表「寶藏」？",a:"treasure",wrong:["measure","pleasure","pressure"],exp:"treasure 是財寶、寶藏。"},{diff:"easy",q:"「desert」與「dessert」的差別，哪個是指「沙漠」？",a:"desert",wrong:["dessert","deserve","design"],exp:"desert 一個 s 是沙漠；dessert 兩個 s 是甜點。"},{diff:"normal",q:"「He ___ to the castle yesterday.」空格應填入？",a:"went",wrong:["go","goes","going"],exp:"yesterday 為過去時間，動詞 go 用過去式 went。"},{diff:"normal",q:"英文單字「labyrinth」的意思是？",a:"迷宮",wrong:["城堡","海洋","山脈"],exp:"labyrinth 指複雜曲折的迷宮。"},{diff:"normal",q:"「Knowledge is power.」這句諺語的意思是？",a:"知識就是力量",wrong:["時間就是金錢","團結力量大","失敗為成功之母"],exp:"knowledge (知識) + power (力量)。"},{diff:"normal",q:"下列哪個字是「companion」的同義詞？",a:"partner",wrong:["enemy","stranger","rival"],exp:"companion 與 partner 都代表同伴、夥伴。"},{diff:"normal",q:"「If it rains tomorrow, we ___ stay at the inn.」應填？",a:"will",wrong:["did","were","had"],exp:"條件句「若明天下雨」，主句用未來式 will。"},{diff:"hard",q:"英文單字「resilient」最接近下列哪個意思？",a:"有韌性、能快速恢復的",wrong:["脆弱易碎的","傲慢無禮的","猶豫不決的"],exp:"resilient 指有彈性、遇到挫折能迅速復原的。"},{diff:"hard",q:"「Not only the hero but also his friends ___ ready.」應填？",a:"are",wrong:["is","was","has"],exp:"not only A but also B 連接主詞時，動詞隨較近的 B (his friends) 用複數 are。"},{diff:"hard",q:"「persevere」的中文意思是？",a:"堅持不懈",wrong:["中途放棄","預先警告","隨意保存"],exp:"persevere 意為面對困難仍堅持不懈。"},{diff:"hard",q:"「ephemeral」用來形容事物時，代表什麼性質？",a:"短暫的、朝生暮死的",wrong:["永恆不滅的","龐大無比的","深不可測的"],exp:"ephemeral 意為短暫的、轉瞬即逝的。"}],chinese:[{diff:"easy",q:"成語「畫蛇添足」是用來比喻什麼？",a:"多此一舉，反而壞事",wrong:["畫技非常高超","做事非常謹慎","動作十分迅速"],exp:"蛇本來沒有腳，硬畫上腳反而失去原本的好處，比喻多此一舉。"},{diff:"easy",q:"「一箭雙鵰」比喻做一件事同時達到幾個目的？",a:"兩個目的",wrong:["三個目的","四個目的","沒有目的"],exp:"射出一支箭同時打中兩隻鵰，比喻一舉兩得。"},{diff:"easy",q:"「亡羊補牢」的下一句常接什麼？",a:"為時未晚",wrong:["為時已晚","功虧一簣","雪上加霜"],exp:"亡羊補牢，猶未為晚，比喻發現錯誤及時補救還來得及。"},{diff:"easy",q:"下列哪個成語形容「讀書非常用功、廢寢忘食」？",a:"懸梁刺股",wrong:["守株待兔","井底之蛙","掩耳盜鈴"],exp:"懸梁刺股形容極為刻苦勤學。"},{diff:"normal",q:"「不入虎穴，焉得虎子」告訴我們什麼道理？",a:"不歷經艱險，就難以獲得成功",wrong:["不要接近危險的動物","老虎是很聰明的動物","凡事應該退一步海闊天空"],exp:"比喻必須親身冒險、深入實踐，才能取得重大成果。"},{diff:"normal",q:"「杯弓蛇影」常用來形容人怎麼樣？",a:"疑神疑鬼、自相驚擾",wrong:["酒量非常好","擅長射箭技巧","非常熱情好客"],exp:"把酒杯中弓的倒影誤以為是蛇，比喻疑神疑鬼。"},{diff:"normal",q:"唐詩「床前明月光，疑是地上霜」的作者是誰？",a:"李白",wrong:["杜甫","白居易","王維"],exp:"出自詩仙李白的《靜夜思》。"},{diff:"normal",q:"成語「破釜沉舟」典故與哪位歷史人物有關？",a:"項羽",wrong:["劉邦","韓信","諸葛亮"],exp:"鉅鹿之戰時項羽鑿沉渡船、砸破飯鍋，示必死決心。"},{diff:"hard",q:"下列哪一句成語「沒有」錯別字？",a:"按部就班",wrong:["按步就班","再接再勵","迫不急待"],exp:"正確寫法為：按部就班、再接再厲、迫不及待。"},{diff:"hard",q:"「問君能有幾多愁？恰似一江春水向東流。」出自哪位詞人？",a:"李煜（南唐後主）",wrong:["蘇軾","辛棄疾","李清照"],exp:"出自南唐後主李煜的《虞美人》。"},{diff:"hard",q:"《史記》的作者是誰，且該書屬於哪種體例？",a:"司馬遷，紀傳體通史",wrong:["司馬光，編年體通史","班固，斷代史","陳壽，國別史"],exp:"司馬遷著《史記》，為中國第一部紀傳體通史。"},{diff:"hard",q:"成語「韋編三絕」原本形容誰讀《易經》極為勤奮？",a:"孔子",wrong:["孟子","老子","莊子"],exp:"孔子晚年喜讀《周易》，把穿聯竹簡的皮繩翻斷了好幾次。"}],science:[{diff:"easy",q:"在標準大氣壓下，純水在攝氏幾度會結冰？",a:"0°C",wrong:["10°C","-10°C","100°C"],exp:"純水的凝固點（冰點）在 1 大氣壓下為 0°C。"},{diff:"easy",q:"植物行光合作用時，主要會吸收哪種氣體並釋放氧氣？",a:"二氧化碳",wrong:["氮氣","氫氣","一氧化碳"],exp:"植物吸收二氧化碳與水，利用光能合成葡萄糖並釋放氧氣。"},{diff:"easy",q:"太陽系中體積最大的行星是哪一顆？",a:"木星",wrong:["土星","地球","火星"],exp:"木星是太陽系八大行星中體積與質量最大的一顆。"},{diff:"easy",q:"人體血液中負責攜帶氧氣的主要細胞是？",a:"紅血球",wrong:["白血球","血小板","神經元"],exp:"紅血球含有血紅素，負責將氧氣運送至全身。"},{diff:"normal",q:"聲音無法在下列哪一種環境中傳播？",a:"真空（外太空）",wrong:["水中","鋼鐵中","空氣中"],exp:"聲音是機械波，需要介質才能傳播，無法在真空中傳遞。"},{diff:"normal",q:"地球大氣層中含量最多的氣體是什麼？",a:"氮氣（約 78%）",wrong:["氧氣（約 78%）","二氧化碳","氬氣"],exp:"大氣中約 78% 為氮氣，21% 為氧氣。"},{diff:"normal",q:"火山噴發出的熾熱岩漿冷卻凝固後，形成的岩石稱為？",a:"火成岩（如玄武岩、花崗岩）",wrong:["沉積岩","變質岩","石灰岩"],exp:"岩漿冷卻結晶形成火成岩。"},{diff:"normal",q:"鯨魚和海豚雖然生活在海洋裡，但牠們屬於哪一類動物？",a:"哺乳類",wrong:["魚類","兩生類","爬蟲類"],exp:"鯨豚用肺呼吸、胎生且以乳汁哺育幼崽，屬於哺乳類。"},{diff:"hard",q:"光在真空中的傳播速度大約是每秒多少公里？",a:"約 30 萬公里",wrong:["約 3 萬公里","約 340 公尺","約 300 萬公里"],exp:"光速約為 299,792 公里/秒（約 3×10⁸ m/s）。"},{diff:"hard",q:"化學元素週期表中，符號「Fe」與「Au」分別代表什麼金屬？",a:"鐵 與 金",wrong:["氟 與 銀","鐵 與 銀","銅 與 金"],exp:"Fe 來自拉丁文 Ferrum（鐵），Au 來自 Aurum（金）。"},{diff:"hard",q:"潛水員在深海承受極大水壓，每下潛約 10 公尺，水壓大約增加多少？",a:"約 1 大氣壓",wrong:["約 0.1 大氣壓","約 10 大氣壓","幾乎不變"],exp:"海水密度下，約每深 10 公尺增加 1 個大氣壓 (atm)。"}],geography:[{diff:"easy",q:"世界上面積最大的洲是哪一個？",a:"亞洲",wrong:["非洲","北美洲","歐洲"],exp:"亞洲面積約 4,458 萬平方公里，是世界最大洲。"},{diff:"easy",q:"世界上面積最大的沙漠（不含極地冰漠）是？",a:"撒哈拉沙漠",wrong:["戈壁沙漠","塔克拉瑪干沙漠","阿塔卡馬沙漠"],exp:"位於北非的撒哈拉沙漠是世界最大的熱帶沙漠。"},{diff:"easy",q:"台灣最高的山峰是哪一座？",a:"玉山",wrong:["雪山","阿里山","合歡山"],exp:"玉山主峰海拔 3,952 公尺，為台灣及東北亞第一高峰。"},{diff:"easy",q:"地球四大洋中，面積最大且最深的大洋是？",a:"太平洋",wrong:["大西洋","印度洋","北冰洋"],exp:"太平洋覆蓋地球約三分之一面積，且有最深的馬里亞納海溝。"},{diff:"normal",q:"古埃及文明發源於哪一條世界長河流域？",a:"尼羅河",wrong:["亞馬遜河","幼發拉底河","多瑙河"],exp:"尼羅河定期氾濫帶來肥沃淤泥，孕育了古埃及文明。"},{diff:"normal",q:"日本的首都是東京，那麼日本海拔最高的火山是？",a:"富士山",wrong:["阿蘇山","櫻島","淺間山"],exp:"富士山海拔 3,776 公尺，是日本最高峰與著名休火山。"},{diff:"normal",q:"連結地中海與紅海的重要人工運河是？",a:"蘇伊士運河",wrong:["巴拿馬運河","京杭大運河","基爾運河"],exp:"蘇伊士運河位於埃及，大幅縮短歐亞航程。"},{diff:"normal",q:"大堡礁（Great Barrier Reef）這座世界最大珊瑚礁群位於哪國？",a:"澳洲",wrong:["印尼","巴西","菲律賓"],exp:"大堡礁位於澳洲東北部昆士蘭省外海。"},{diff:"hard",q:"地理大發現時期，誰率領船隊完成人類史上首次環球航行（本人中途逝於菲律賓）？",a:"麥哲倫",wrong:["哥倫布","達伽馬","庫克船長"],exp:"麥哲倫船隊於 1519-1522 年完成首次環球航行。"},{diff:"hard",q:"「經度 0 度」本初子午線通過哪個國家的格林威治天文台？",a:"英國",wrong:["法國","美國","瑞士"],exp:"1884 年國際會議確定以英國倫敦格林威治天文台為本初子午線。"},{diff:"hard",q:"世界上平均海拔最高、有「世界屋脊」之稱的高原是？",a:"青藏高原",wrong:["巴西高原","德干高原","雲貴高原"],exp:"青藏高原平均海拔超過 4,000 公尺。"}]};function ie(s,t){return Math.floor(Math.random()*(t-s+1))+s}function kp(s){const t=ie(0,3);let e="",n=0,i="";if(s==="easy")if(t<=1){const l=ie(12,65),c=ie(8,49);if(Math.random()<.5)n=l+c,e=`計算：${l} + ${c} = ?`,i=`${l} + ${c} = ${n}。`;else{const d=Math.max(l,c),h=Math.min(l,c);n=d-h,e=`計算：${d} - ${h} = ?`,i=`${d} - ${h} = ${n}。`}}else if(t===2){const l=ie(3,12),c=ie(3,12);n=l*c,e=`計算：${l} × ${c} = ?`,i=`九九乘法／乘積：${l} × ${c} = ${n}。`}else{const l=ie(2,9),c=ie(3,12),d=l*c;n=c,e=`一袋金幣有 ${d} G，平分給 ${l} 位冒險者，每人可得幾 G？`,i=`${d} ÷ ${l} = ${n} G。`}else if(s==="normal")if(t===0){const l=ie(12,28),c=ie(4,15),d=ie(5,25);n=l*c+d,e=`先乘除後加減：${l} × ${c} + ${d} = ?`,i=`先算 ${l} × ${c} = ${l*c}，再加上 ${d} 等於 ${n}。`}else if(t===1){const l=ie(4,18),c=ie(2,5),d=ie(3,15),h=c*l+d;n=l,e=`解一元一次方程式：${c}x + ${d} = ${h}，請問 x = ?`,i=`${c}x = ${h-d}，所以 x = ${n}。`}else if(t===2){const l=ie(2,9)*50,c=[10,20,25,30,50][ie(0,4)];n=l-l*c/100,e=`武器店特賣！原價 ${l} G 的防具打折降價 ${c}%，特價是多少 G？`,i=`折扣 ${l*c/100} G，${l} - ${l*c/100} = ${n} G。`}else{const l=ie(5,14),c=ie(4,12);n=l*c,e=`一個方塊房間長 ${l} 格、寬 ${c} 格，地板面積共有多少格？`,i=`長方形面積 = 長 × 寬 = ${l} × ${c} = ${n}。`}else if(t===0){const l=ie(2,9),c=ie(3,8);n=l*l+c*c,e=`計算平方和：${l}² + ${c}² = ?`,i=`${l}² = ${l*l}，${c}² = ${c*c}，相加為 ${n}。`}else if(t===1){const l=ie(2,6),c=ie(3,7);n=l+c*4,e=`觀察等差數列規律：${l}, ${l+c}, ${l+c*2}, ${l+c*3}, ( ? )`,i=`公差為 +${c}，下一項為 ${l+c*3} + ${c} = ${n}。`}else if(t===2){const l=ie(6,15)*2,c=ie(5,14);n=l*c/2,e=`三角形祭壇底邊長 ${l} 公尺、高 ${c} 公尺，面積是多少平方公尺？`,i=`三角形面積 = 底 × 高 ÷ 2 = ${l} × ${c} ÷ 2 = ${n}。`}else{const l=ie(4,9)*10,c=ie(2,5),d=ie(15,45);n=l*c+d,e=`馬車以每小時 ${l} 公里行駛 ${c} 小時後，又走了 ${d} 公里，總共走了幾公里？`,i=`${l} × ${c} + ${d} = ${n} 公里。`}const a=new Set,o=[-10,-5,-3,-2,-1,1,2,3,4,5,8,10,12];let r=0;for(;a.size<3&&r<50;){r++;const l=o[ie(0,o.length-1)],c=n+l;c!==n&&c>=0&&a.add(String(c))}for(;a.size<3;)a.add(String(n+a.size+7));return{category:"數學",question:e,correct:String(n),wrong:Array.from(a),explanation:i}}const zp={math:"數學",english:"英文",chinese:"國語成語",science:"自然科學",geography:"地理歷史"};function Hp(s="all",t="normal"){let e=s;if(s==="all"){const o=["math","english","chinese","science","geography"];e=o[ie(0,o.length-1)]}let n;if(e==="math")n=kp(t);else{const o=Co[e]||Co.science,r=o.filter(d=>d.diff===t),l=r.length>0?r:o,c=l[ie(0,l.length-1)];n={category:zp[e],question:c.q,correct:c.a,wrong:[...c.wrong],explanation:c.exp}}const i=[n.correct,...n.wrong];for(let o=i.length-1;o>0;o--){const r=Math.floor(Math.random()*(o+1));[i[o],i[r]]=[i[r],i[o]]}const a=i.indexOf(n.correct);return{category:n.category,question:n.question,options:i,correctIndex:a,explanation:n.explanation}}const Gp="https://qvepxxnikggexobibsvw.supabase.co",Po="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InF2ZXB4eG5pa2dnZXhvYmlic3Z3Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzYwMzk1OTQsImV4cCI6MjA5MTYxNTU5NH0.XZ44sLqdgtQ9UMx2mNZfI-SyxwRVXQFNr90kpGdrFWE",Ns={beginner:"初級",intermediate:"中級",advanced:"高級",literacy:"素養題"};let _n=null,gs=null;async function ul(){if(_n)return _n;if(!gs){const t=`${"./".endsWith("/")?"./":".//"}exam-bank.json`;gs=fetch(t).then(e=>{if(!e.ok)throw new Error(`HTTP ${e.status}`);return e.json()}).then(e=>(_n=e,e)).catch(e=>(console.warn("無法載入考古題庫 /exam-bank.json:",e),gs=null,{students:{},nodeDescriptions:{},questionBank:{}}))}return gs}async function Cs(s,t={},e=3e3){const n=new AbortController,i=setTimeout(()=>n.abort(),e);try{const a=await fetch(`${Gp}/rest/v1/${s}`,{...t,signal:n.signal,headers:{apikey:Po,Authorization:`Bearer ${Po}`,"Content-Type":"application/json",...t.headers||{}}});if(!a.ok)throw new Error(`Supabase HTTP ${a.status}`);const o=await a.text();return o?JSON.parse(o):null}finally{clearTimeout(i)}}function yr(s){var t;return((t=_n==null?void 0:_n.nodeDescriptions)==null?void 0:t[s])||s}function Lo(s){const t=String(s||"").trim();if(!t)return"";const e=Array.from(t);return e.length>=2&&(e[1]="O"),e.join("")}async function Vp(s){var c;const t=String(s||"").trim().toLowerCase();if(!t)return null;const e=await ul();let n=null;try{const d=await Cs(`students?id=eq.${encodeURIComponent(t)}&select=*`);if(Array.isArray(d)&&d.length>0){const h=d[0],u=Lo(h.name);n={id:h.id,name:u,fullName:`${h.id} ${u}`,rawWeakNodes:Array.isArray(h.weak_nodes)?h.weak_nodes:[],teacherId:h.teacher_id||"admin",source:"cloud"}}}catch{}if(!n&&((c=e.students)!=null&&c[t])){const d=e.students[t],h=Lo(d.name);n={id:t,name:h,fullName:h?`${t} ${h}`:d.fullName||t,rawWeakNodes:Array.isArray(d.weakNodes)?d.weakNodes:[],teacherId:d.teacher_id||"admin",source:"local"}}if(!n)return null;const i={};for(const d of n.rawWeakNodes){const h=String(d).trim().toUpperCase();h&&(i[h]=(i[h]||0)+1)}const a=Object.keys(i).sort((d,h)=>i[h]-i[d]),o=JSON.parse(localStorage.getItem(`quiz_progress_${t}`)||"{}");let r={};try{const d=await Cs(`practice_progress?student_id=eq.${encodeURIComponent(t)}&select=*`);if(Array.isArray(d))for(const h of d)r[`${h.node_code}_${h.level}`]=h.is_completed,r[`${h.node_code}_${h.level}_score`]=h.last_score}catch{}const l=JSON.parse(localStorage.getItem(`mc_dq_node_stats_${t}`)||"{}");return{...n,weakWeights:i,uniqueWeakNodes:a,progress:{...o,...r},gameNodeStats:l,pendingSync:{}}}function Ps(s,t="normal"){if(Ns[s])return s;const e=s==="auto"?t:s;return e==="easy"?"beginner":e==="hard"?"advanced":"intermediate"}function Wp(s,t){var a,o;const e=(_n==null?void 0:_n.questionBank)||{};let n=String(s||"").trim().toUpperCase();for(;n;){const r=(a=e[n])==null?void 0:a[t];if(Array.isArray(r)&&r.length>0)return{questions:r,matchedCode:n};const l=n.split("-");if(l.length<=1)break;l.pop(),n=l.join("-")}const i=String(s||"").trim().toUpperCase();for(const r of["beginner","intermediate","advanced","literacy"]){const l=(o=e[i])==null?void 0:o[r];if(Array.isArray(l)&&l.length>0)return{questions:l,matchedCode:i}}return{questions:[],matchedCode:null}}const di=new Set;function qp(s,t="auto",e="beginner"){var f;if(!s||!s.uniqueWeakNodes||s.uniqueWeakNodes.length===0)return null;let n=[];Array.isArray(t)?n=t.filter(g=>s.uniqueWeakNodes.includes(g)):t&&t!=="auto"&&s.uniqueWeakNodes.includes(t)&&(n=[t]),n.length===0&&(n=[...s.uniqueWeakNodes]);let i=n[0];if(n.length>1){const g=n.filter(p=>{var E;return((E=s.progress)==null?void 0:E[`${p}_${e}`])!==!0}),_=g.length>0?g:n,m=[];for(const p of _){const E=((f=s.weakWeights)==null?void 0:f[p])||1;for(let S=0;S<E;S++)m.push(p)}i=m[Math.floor(Math.random()*m.length)]}const{questions:a,matchedCode:o}=Wp(i,e);if(a.length===0)return null;let r=a.filter(g=>!di.has(g.q));r.length===0&&(di.clear(),r=a);const l=r[Math.floor(Math.random()*r.length)];if(di.add(l.q),di.size>40){const g=di.values().next().value;di.delete(g)}const c=l.options.map((g,_)=>({text:g,isCorrect:_===l.correct}));for(let g=c.length-1;g>0;g--){const _=Math.floor(Math.random()*(g+1));[c[g],c[_]]=[c[_],c[g]]}const d=c.findIndex(g=>g.isCorrect),h=yr(i),u=Ns[e]||"初級";return{category:`${i} · ${u}`,nodeCode:i,matchedCode:o,nodeDesc:h,examLevel:e,question:`【${h}】
${l.q}`,options:c.map(g=>g.text),correctIndex:d,explanation:l.exp||"請參考題意與計算步驟。"}}async function $p(s,t,e,n){if(!s||!t)return null;const i=s.gameNodeStats[t]||{attempts:0,correct:0};i.attempts+=1,n&&(i.correct+=1),s.gameNodeStats[t]=i,localStorage.setItem(`mc_dq_node_stats_${s.id}`,JSON.stringify(s.gameNodeStats));const a=`${t}_${e}`,o=s.pendingSync[a]||{total:0,correct:0,startTime:Date.now()};if(o.total+=1,n&&(o.correct+=1),s.pendingSync[a]=o,o.total>=5){const r=o.correct,l=o.total,c=Math.max(5,Math.round((Date.now()-o.startTime)/1e3));delete s.pendingSync[a];const d=await Xp(s,t,e,r,l,c);return{batchCompleted:!0,nodeCode:t,level:e,score:r,total:l,synced:d}}return{batchCompleted:!1,count:o.total}}async function Xp(s,t,e,n,i,a=30){if(!s)return!1;const o=`${n}/${i}`,r=`${Math.round(n/i*100)}%`;s.progress[`${t}_${e}`]=!0,s.progress[`${t}_${e}_score`]=o,localStorage.setItem(`quiz_progress_${s.id}`,JSON.stringify(s.progress));try{return await Cs("practice_progress?on_conflict=student_id,node_code,level",{method:"POST",headers:{Prefer:"resolution=merge-duplicates"},body:JSON.stringify({student_id:s.id,node_code:t,level:e,is_completed:!0,last_score:o,teacher_id:s.teacherId||"admin",updated_at:new Date().toISOString()})}),await Cs("quiz_logs",{method:"POST",body:JSON.stringify([{student_id:s.id,name:s.name,node_code:t,level:e,score:o,accuracy:r,duration:a,teacher_id:s.teacherId||"admin",created_at:new Date().toISOString()}])}),!0}catch(l){return console.warn("雲端同步進度失敗（已保留本地紀錄）:",l.message),!1}}const ga={town:{title:"望嘉部落晨曲",tempo:330,wave:"triangle",bassWave:"sine",gain:.028,lead:[262,330,392,440,392,330,294,330,392,440,523,440,392,330,294,0],bass:[131,0,196,0,165,0,147,0,131,0,196,0,175,0,147,0]},grassland:{title:"迷霧古林鼻笛",tempo:290,wave:"sine",bassWave:"triangle",gain:.032,lead:[220,262,330,392,330,294,262,220,262,330,440,392,330,294,220,0],bass:[110,0,165,0,147,0,131,0,110,0,165,0,147,0,110,0]},desert:{title:"南麓旱坡行歌",tempo:260,wave:"triangle",bassWave:"triangle",gain:.028,lead:[294,349,440,494,440,392,349,294,330,392,440,587,523,440,392,349],bass:[147,0,220,147,175,0,220,0,147,0,220,147,196,0,175,0]},underwater:{title:"瓦魯斯溪流水",tempo:250,wave:"sine",bassWave:"sine",gain:.03,lead:[523,659,784,659,587,659,784,988,784,659,587,523,587,659,523,0],bass:[196,0,262,0,220,0,262,0,196,0,247,0,220,0,196,0]},labyrinth:{title:"祖靈石窟幽響",tempo:360,wave:"triangle",bassWave:"sine",gain:.026,lead:[196,233,294,0,262,233,196,0,175,220,262,0,233,220,196,0],bass:[98,0,0,147,98,0,0,0,87,0,0,131,98,0,0,0]},frost:{title:"大武聖山之巔",tempo:340,wave:"sine",bassWave:"triangle",gain:.03,lead:[392,494,587,784,659,587,494,440,392,587,784,880,784,659,587,0],bass:[196,0,0,294,165,0,247,0,196,0,294,0,220,0,196,0]},volcano:{title:"紅眼禁地暗潮",tempo:235,wave:"sawtooth",bassWave:"triangle",gain:.02,lead:[220,233,294,233,220,196,208,196,220,262,311,294,262,233,220,0],bass:[110,110,147,110,104,104,139,104,110,110,156,110,131,117,110,0],drum:[1,0,0,1,1,0,0,1,1,0,0,1,1,0,1,0]},festival:{title:"五年祭慶典竹鼓",tempo:165,wave:"triangle",arpWave:"sine",bassWave:"triangle",cutoff:2800,gain:.032,lead:[392,440,523,523,659,587,523,440,392,523,659,784,659,587,523,440,523,587,659,784,880,784,659,523,587,659,784,659,587,523,440,392],arp:[262,330,392,330,262,330,392,330,294,349,440,349,262,330,392,330,349,440,523,440,330,392,523,392,294,392,494,392,262,330,392,262],bass:[196,0,262,196,220,0,262,196,196,0,262,196,294,0,262,0,175,0,220,175,196,0,262,196,147,0,196,147,196,0,131,0],drum:[1,3,2,1,1,3,2,3,1,3,2,1,4,3,2,2,1,3,2,1,1,3,2,3,1,2,1,2,4,2,2,0]},battle_wild:{title:"山林狩獵戰曲",tempo:138,wave:"sawtooth",arpWave:"triangle",bassWave:"triangle",cutoff:2200,gain:.025,lead:[440,0,523,587,659,0,587,523,494,0,440,392,440,523,494,0,440,0,523,659,784,0,659,587,523,587,659,523,494,440,392,0,349,440,523,440,392,494,587,494,330,392,494,659,587,523,494,440,659,0,784,659,880,0,784,659,587,659,523,587,440,0,440,0],arp:[220,262,330,262,220,262,330,262,196,247,294,247,220,262,330,262,220,262,330,262,262,330,392,330,175,220,262,220,196,247,294,247,175,220,262,220,196,247,294,247,165,196,247,196,220,262,330,262,220,330,440,330,262,330,392,330,196,294,392,294,220,262,330,0],bass:[110,110,220,110,110,110,220,110,98,98,196,98,110,110,165,147,110,110,220,110,131,131,262,131,87,87,175,87,98,98,196,147,87,175,87,175,98,196,98,196,82,165,82,165,110,131,147,165,110,220,110,220,131,262,131,262,98,196,98,196,110,0,165,0],drum:[1,3,2,3,1,1,2,3,1,3,2,3,1,2,2,3,1,3,2,3,1,1,2,3,1,3,2,1,4,2,2,3,1,3,1,2,1,3,1,2,1,3,1,2,4,2,2,2,4,3,2,1,1,3,2,1,1,2,1,2,4,3,2,3]},battle_river:{title:"溪谷急流決戰",tempo:130,wave:"triangle",arpWave:"sine",bassWave:"sawtooth",cutoff:2600,gain:.029,lead:[330,392,494,0,659,587,494,392,440,494,587,0,494,440,392,0,330,494,659,0,784,659,587,494,523,587,659,523,494,0,392,0,523,659,784,659,494,587,740,587,440,523,659,523,392,494,587,494,659,784,988,0,784,659,587,494,587,659,494,392,330,0,494,0],arp:[330,494,659,494,330,494,659,494,294,440,587,440,262,392,523,392,330,494,659,494,392,587,784,587,262,392,523,392,247,370,494,370,262,392,523,392,247,370,494,370,220,330,440,330,196,294,392,294,330,494,659,494,294,440,587,440,247,370,494,370,330,494,659,0],bass:[165,0,165,196,165,0,247,165,147,0,147,220,131,0,196,131,165,0,165,247,196,0,196,294,131,0,131,196,123,0,185,123,131,131,262,131,123,123,247,123,110,110,220,110,98,98,196,98,165,165,247,165,147,147,220,147,123,123,185,123,165,0,165,0],drum:[1,3,2,3,1,3,2,1,1,3,2,3,1,2,3,2,1,3,2,3,1,1,2,3,1,3,2,3,4,2,2,3,1,3,2,1,1,3,2,1,1,3,2,1,4,2,3,2,4,3,2,3,1,1,2,3,1,2,1,2,4,3,2,0]},battle_sanctum:{title:"聖山試煉戰曲",tempo:138,wave:"sawtooth",arpWave:"square",bassWave:"sawtooth",cutoff:1950,gain:.023,lead:[294,0,349,440,415,0,392,349,330,349,392,440,523,0,440,0,294,0,440,523,587,0,523,440,392,440,494,523,659,0,587,0,587,523,440,349,440,523,587,659,698,659,587,523,440,392,349,330,440,0,587,0,659,587,523,440,392,440,349,330,294,0,294,0],arp:[147,220,294,220,147,208,294,208,131,196,262,196,147,220,294,220,147,220,294,220,175,262,349,262,196,247,294,247,220,277,330,277,175,220,294,220,165,220,294,220,147,220,349,220,131,196,294,196,147,220,294,220,175,262,349,262,165,220,277,220,147,0,220,0],bass:[73,147,73,147,73,147,73,147,65,131,65,131,73,147,110,131,73,147,73,147,87,175,87,175,98,196,98,196,110,220,110,165,117,117,233,117,110,110,220,110,98,98,196,98,82,82,165,82,73,147,73,147,87,175,87,175,110,110,165,110,73,0,73,0],drum:[1,0,2,3,1,1,2,3,1,0,2,3,4,2,2,3,1,0,2,3,1,1,2,3,1,2,1,2,4,2,2,2,1,3,2,1,1,3,2,1,1,3,2,1,4,2,1,2,4,3,2,1,1,1,2,1,1,2,2,2,4,0,1,0]},battle_boss:{title:"部落頭目強敵戰",tempo:122,wave:"sawtooth",arpWave:"square",bassWave:"sawtooth",cutoff:2400,gain:.025,lead:[262,0,311,392,523,0,466,392,415,0,392,349,392,466,392,0,262,311,392,523,622,0,587,523,466,523,587,466,392,0,311,0,415,523,622,523,466,587,698,587,392,494,587,784,698,622,587,494,523,0,622,523,784,0,698,622,587,622,494,587,523,0,784,0],arp:[131,196,262,196,131,196,262,196,104,156,208,156,117,175,233,175,131,196,262,196,156,233,311,233,117,175,233,175,98,147,196,147,104,156,208,156,117,175,233,175,123,196,247,196,131,196,262,196,131,262,392,262,156,262,311,262,123,196,294,196,131,196,262,0],bass:[65,65,131,65,65,65,131,65,104,104,208,104,117,117,233,117,65,65,131,65,78,78,156,78,117,117,233,117,98,98,196,98,104,208,104,208,117,233,117,233,98,196,98,196,131,117,104,98,65,131,65,131,78,156,78,156,98,196,98,196,65,65,131,0],drum:[4,3,2,1,1,3,2,1,1,3,2,1,4,2,2,3,1,1,2,3,1,1,2,1,1,3,2,1,4,2,2,2,1,3,2,1,1,3,2,1,1,1,2,1,4,2,2,2,4,1,2,1,4,1,2,1,1,2,1,2,4,2,4,0]},battle_final:{title:"紅眼巴里・終局史詩戰",tempo:112,wave:"sawtooth",arpWave:"square",bassWave:"sawtooth",cutoff:2700,gain:.025,lead:[349,415,523,698,622,523,466,415,349,466,523,622,587,523,466,392,349,523,698,831,784,698,622,523,554,622,698,831,932,831,784,698,554,0,698,831,622,0,784,932,698,784,831,932,1046,0,932,831,1046,932,831,698,784,698,622,523,698,622,523,466,523,0,698,0],arp:[175,262,349,262,175,262,349,262,156,233,311,233,196,262,392,262,175,262,349,262,208,311,415,311,139,208,277,208,156,233,311,233,139,208,277,349,156,233,311,392,175,262,349,415,196,294,392,494,175,262,349,415,156,233,311,392,139,208,277,349,175,262,349,0],bass:[87,87,175,87,87,87,175,87,78,78,156,78,98,98,196,98,87,87,175,87,104,104,208,104,69,69,139,69,78,78,156,78,69,139,69,139,78,156,78,156,87,175,87,175,98,196,98,196,87,175,87,175,78,156,78,156,69,139,98,196,87,87,175,0],drum:[4,3,2,1,1,3,2,1,4,3,2,1,1,2,2,2,4,1,2,1,1,1,2,1,4,3,2,1,4,2,2,2,1,1,2,3,1,1,2,3,4,1,2,1,4,2,2,2,4,1,2,1,4,1,2,1,4,2,4,2,4,2,4,0]}};class Yp{constructor(){this.ctx=null,this.noiseBuffer=null,this.enabled=!0,this.bgmInterval=null,this.bgmMode="none",this.stepIdx=0}getBgmTitle(){var t;return((t=ga[this.bgmMode])==null?void 0:t.title)||"靜音"}ensureCtx(){if(!this.enabled)return null;if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;t&&(this.ctx=new t)}if(this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.ctx&&!this.noiseBuffer){const t=Math.floor(this.ctx.sampleRate*.14),e=this.ctx.createBuffer(1,t,this.ctx.sampleRate),n=e.getChannelData(0);for(let i=0;i<t;i++)n[i]=Math.random()*2-1;this.noiseBuffer=e}return this.ctx}playTone(t,e=.12,n="square",i=.08,a=0){const o=this.ensureCtx();if(!o)return;const r=o.currentTime+a,l=o.createOscillator(),c=o.createGain();l.type=n,l.frequency.setValueAtTime(t,r),c.gain.setValueAtTime(i,r),c.gain.exponentialRampToValueAtTime(.001,r+e),l.connect(c),c.connect(o.destination),l.start(r),l.stop(r+e+.02)}cursor(){this.playTone(660,.05,"square",.05)}confirm(){this.playTone(523,.07,"square",.06,0),this.playTone(784,.1,"square",.06,.06)}cancel(){this.playTone(340,.08,"triangle",.07,0),this.playTone(240,.1,"triangle",.07,.06)}jump(){const t=this.ensureCtx();if(!t)return;const e=t.currentTime,n=t.createOscillator(),i=t.createGain();n.type="triangle",n.frequency.setValueAtTime(220,e),n.frequency.exponentialRampToValueAtTime(480,e+.13),i.gain.setValueAtTime(.08,e),i.gain.exponentialRampToValueAtTime(.001,e+.14),n.connect(i),i.connect(t.destination),n.start(e),n.stop(e+.15)}slash(){this.playTone(420,.05,"sawtooth",.09,0),this.playTone(220,.09,"sawtooth",.08,.04)}hit(){this.playTone(130,.12,"sawtooth",.12,0),this.playTone(85,.14,"square",.1,.04)}critical(){this.playTone(587,.07,"square",.1,0),this.playTone(880,.09,"square",.1,.06),this.playTone(1174,.18,"square",.1,.12)}spell(){[440,554,659,880].forEach((e,n)=>this.playTone(e,.09,"sine",.08,n*.05))}heal(){[523,659,784,1046].forEach((e,n)=>this.playTone(e,.14,"triangle",.09,n*.07))}chest(){[523,659,784,1046].forEach((e,n)=>this.playTone(e,.16,"square",.08,n*.09))}quizCorrect(){this.playTone(659,.08,"triangle",.09,0),this.playTone(987,.16,"triangle",.09,.08)}quizWrong(){this.playTone(230,.14,"sawtooth",.08,0),this.playTone(180,.22,"sawtooth",.08,.12)}battleStart(){[330,392,494,659,784].forEach((e,n)=>this.playTone(e,.08,"square",.08,n*.05))}victory(){const t=[523,523,523,659,587,659,784],e=[0,.12,.24,.38,.56,.7,.86];t.forEach((n,i)=>this.playTone(n,.18,"square",.08,e[i]))}levelUp(){[523,587,659,784,1046].forEach((e,n)=>this.playTone(e,.2,"triangle",.1,n*.11))}playSynthNote(t,e=.12,n="triangle",i=.03,a=2400){const o=this.ensureCtx();if(!o||o.state!=="running")return;const r=o.currentTime,l=o.createOscillator(),c=o.createBiquadFilter(),d=o.createGain();l.type=n,l.frequency.setValueAtTime(t,r),c.type="lowpass",c.frequency.setValueAtTime(a,r),d.gain.setValueAtTime(5e-4,r),d.gain.linearRampToValueAtTime(i,r+.01),d.gain.exponentialRampToValueAtTime(8e-4,r+e),l.connect(c),c.connect(d),d.connect(o.destination),l.start(r),l.stop(r+e+.02)}playDrum(t=1,e=.045){const n=this.ensureCtx();if(!n||n.state!=="running")return;const i=n.currentTime;if(t===1||t===4){const a=n.createOscillator(),o=n.createGain();a.type="sine",a.frequency.setValueAtTime(t===4?145:120,i),a.frequency.exponentialRampToValueAtTime(42,i+.09),o.gain.setValueAtTime(e*(t===4?1.25:1),i),o.gain.exponentialRampToValueAtTime(.001,i+.11),a.connect(o),o.connect(n.destination),a.start(i),a.stop(i+.12)}if((t===2||t===3||t===4)&&this.noiseBuffer){const a=n.createBufferSource();a.buffer=this.noiseBuffer;const o=n.createBiquadFilter();o.type=t===3?"highpass":"bandpass",o.frequency.setValueAtTime(t===3?6500:1900,i);const r=n.createGain(),l=t===3?.035:.09,c=t===3?e*.32:e*.72;r.gain.setValueAtTime(c,i),r.gain.exponentialRampToValueAtTime(.001,i+l),a.connect(o),o.connect(r),r.connect(n.destination),a.start(i),a.stop(i+l+.01)}}setBgm(t){const e=t==="explore"?"town":t==="battle"?"battle_wild":t;if(this.bgmMode===e&&this.bgmInterval||(this.bgmMode=e,this.bgmInterval&&(clearInterval(this.bgmInterval),this.bgmInterval=null),!this.enabled||e==="none"))return;const n=ga[e]||ga.town;this.stepIdx=0;const i=typeof document<"u"&&document.getElementById("btn-toggle-sound");i&&(i.title=`目前配樂：${n.title}`),this.bgmInterval=setInterval(()=>{if(!this.enabled||!this.ctx||this.ctx.state!=="running")return;const a=this.stepIdx%n.lead.length;this.stepIdx++;const o=n.lead[a],r=n.arp?n.arp[a%n.arp.length]:0,l=n.bass?n.bass[a%n.bass.length]:0,c=n.drum?n.drum[a%n.drum.length]:0,d=n.tempo/950,h=n.cutoff||2400;o>0&&this.playSynthNote(o,d,n.wave,n.gain,h),r>0&&this.playSynthNote(r,d*.85,n.arpWave||"triangle",n.gain*.48,h*.85),l>0&&this.playSynthNote(l,d*1.15,n.bassWave||"triangle",n.gain*.7,900),c&&this.playDrum(c,n.gain*1.55)},n.tempo)}toggle(){if(this.enabled=!this.enabled,!this.enabled&&this.bgmInterval)clearInterval(this.bgmInterval),this.bgmInterval=null;else if(this.enabled&&this.bgmMode!=="none"){const t=this.bgmMode;this.bgmMode="none",this.setBgm(t)}return this.enabled}}const Mt=new Yp;function jp({subject:s="all",difficulty:t="normal",biomeDiff:e="normal",actionLabel:n="⚔️ 攻擊詠唱",state:i,showToast:a=null}){return new Promise(o=>{let r=null,l=!1;if(s==="weakness"&&i.student){const A=Ps(t,e),C=Array.isArray(i.selectedWeakNodes)&&i.selectedWeakNodes.length>0?i.selectedWeakNodes:i.targetWeakNode||"auto";r=qp(i.student,C,A),r&&(l=!0)}r||(r=Hp(s==="weakness"?"math":s,t==="beginner"?"easy":t==="advanced"||t==="literacy"?"hard":t==="intermediate"?"normal":t==="auto"?e:t));const c=document.getElementById("quiz-modal"),d=document.getElementById("quiz-badge"),h=document.getElementById("quiz-action-label"),u=document.getElementById("quiz-timer-text"),f=document.getElementById("quiz-question"),g=document.getElementById("quiz-options"),_=document.getElementById("quiz-feedback");d.textContent=r.category,h.textContent=`${n}（連對 ${i.quizStreak}）`,u.textContent="∞ 不限時",f.textContent=r.question,_.classList.add("hidden"),_.textContent="",g.innerHTML="",c.classList.remove("hidden");const m=l?12e3:7e3,p=performance.now();let E=!1;const S=()=>{window.removeEventListener("keydown",D)},b=A=>{if(E)return;E=!0,S();const C=performance.now()-p,L=A===r.correctIndex;if(Array.from(g.querySelectorAll("button")).forEach((x,w)=>{x.disabled=!0,w===r.correctIndex?x.classList.add("correct"):w===A&&x.classList.add("wrong")}),l&&i.student&&r.nodeCode&&$p(i.student,r.nodeCode,r.examLevel,L).then(x=>{x!=null&&x.batchCompleted&&a&&a(`🎯 完成【${r.nodeCode}】5題弱點特訓（答對 ${x.score}/${x.total}）${x.synced?" ☁️ 已同步至考古題系統":" 💾 已存本機"}`)}),L){i.quizStreak+=1,i.quizCorrectTotal+=1,Mt.quizCorrect();const w=C<=m||i.quizStreak>=3;_.innerHTML=`<strong style="color:#4be384">✅ 答對了！</strong>${w?" ⚡ <strong>連擊／精準加成：威力提升！</strong>":""}<br/>${r.explanation}`,_.classList.remove("hidden"),setTimeout(()=>{c.classList.add("hidden"),o({success:!0,isCrit:w,streak:i.quizStreak})},850)}else i.quizStreak=0,Mt.quizWrong(),_.innerHTML=`<strong style="color:#ff7878">❌ 答錯了！</strong> 正確答案是「<strong>${r.options[r.correctIndex]}</strong>」。<br/>${r.explanation}`,_.classList.remove("hidden"),setTimeout(()=>{c.classList.add("hidden"),o({success:!1,isCrit:!1,streak:0})},1900)};r.options.forEach((A,C)=>{const L=document.createElement("button");L.className="dq-btn quiz-opt",L.innerHTML=`<kbd>${C+1}</kbd> ${A}`,L.addEventListener("click",()=>b(C)),g.appendChild(L)});const D=A=>{["1","2","3","4"].includes(A.key)&&(A.preventDefault(),b(Number(A.key)-1))};window.addEventListener("keydown",D)})}const _s=s=>new Promise(t=>setTimeout(t,s));class Kp{constructor({scene:t,camera:e,state:n,onFinish:i,showToast:a}){this.scene=t,this.camera=e,this.state=n,this.onFinish=i,this.showToast=a,this.active=!1,this.stageGroup=new _e,this.particles=[],this.enemies=[],this.partyVisuals=[],this.enemyVisuals=[],this.selectedEnemyIdx=0,this.biomeId="grassland",this.anchorPos=new O,this.ui={root:document.getElementById("battle-ui"),partyBar:document.getElementById("battle-party-bar"),enemyBar:document.getElementById("battle-enemy-bar"),log:document.getElementById("battle-log"),commands:document.getElementById("battle-commands"),actorTitle:document.getElementById("battle-actor-title"),mainGrid:document.getElementById("cmd-main-grid"),subList:document.getElementById("cmd-sub-list"),floating:document.getElementById("floating-numbers")}}start({monsterIds:t,biomeId:e,centerPos:n,isBoss:i=!1,onBossDefeated:a=null}){this.active=!0,this.biomeId=e,this.isBoss=i,this.onBossDefeated=a,this.anchorPos.copy(n),Mt.battleStart();const o=t.includes("bali_golem_king")?"battle_final":i?"battle_boss":e==="underwater"?"battle_river":["labyrinth","frost","volcano"].includes(e)?"battle_sanctum":"battle_wild";for(Mt.setBgm(o);this.stageGroup.children.length;)this.stageGroup.remove(this.stageGroup.children[0]);this.scene.add(this.stageGroup),this.buildBattleArena(e,n),this.enemies=t.map((r,l)=>{const c=Es[r],d=t.filter(h=>h===r).length>1?` ${String.fromCharCode(65+l)}`:"";return{uid:`e_${l}`,spec:c,name:`${c.name}${d}`,maxHp:c.hp,hp:c.hp,atk:c.atk,def:c.def,agi:c.agi,defBuff:0,defending:!1}});for(const r of this.state.party)r.atkBuff=0,r.defending=!1;this.partyVisuals=this.state.party.map((r,l)=>{const c=this.state.party.length,d=(l-(c-1)/2)*2.1,h={hero:"hero",kales:"noble",sakanu:"shaman",muwa:"sun_priest"},u=r.modelType==="dog"?sr(r.color):ki({bodyColor:r.color,hatColor:r.hatColor,isHero:r.id==="hero",isMage:r.id==="muwa"||r.id==="sakanu",paiwanRole:h[r.id]||"warrior"});return u.userData.updateFromMember(r),u.position.set(n.x+d,n.y,n.z+3.4),u.rotation.y=Math.PI,this.stageGroup.add(u),{member:r,mesh:u,basePos:u.position.clone(),lunge:0}}),this.enemyVisuals=this.enemies.map((r,l)=>{const c=this.enemies.length,d=(l-(c-1)/2)*2.6,h=ar(r.spec);return h.position.set(n.x+d,n.y,n.z-2.6),h.rotation.y=0,this.stageGroup.add(h),{enemy:r,mesh:h,basePos:h.position.clone(),lunge:0,shake:0}}),this.selectedEnemyIdx=0,this.ui.log.innerHTML="",this.ui.root.classList.remove("hidden"),this.addLog(`⚠️ ${this.enemies.map(r=>r.name).join("、")} 出現了！`,"accent"),this.renderBars(),this.runBattleLoop()}buildBattleArena(t,e){const n=e.x,i=e.y,a=e.z,o=(_,m,p,E,S=0)=>new ee(new ce(_,m,p),new Ke({color:E,emissive:S})),r={grassland:{main:4953145,trim:3696172,rim:7041664,crest:9132587},desert:{main:14268524,trim:12751691,rim:10380099,crest:15114553},labyrinth:{main:4936546,trim:3291205,rim:2501430,crest:3718648},underwater:{main:9345444,trim:13219209,rim:5661808,crest:3718648},frost:{main:14413567,trim:10209259,rim:6519700,crest:8246268},volcano:{main:3349284,trim:5382444,rim:1970454,crest:16729378},town:{main:6450042,trim:4738908,rim:3356738,crest:16107586}},l=r[t]||r.grassland,c=o(14.8,.7,14.8,l.rim);c.position.set(n,i-.38,a);const d=o(13.8,.14,13.8,l.main);d.position.set(n,i-.05,a);const h=o(9.6,.06,9.6,l.trim);h.position.set(n,i+.01,a),this.stageGroup.add(c,d,h);const u=o(2.1,.05,2.1,l.crest);u.position.set(n,i+.03,a+.4),u.rotation.y=Math.PI/4;const f=o(1.1,.06,1.1,l.main);if(f.position.set(n,i+.035,a+.4),f.rotation.y=Math.PI/4,this.stageGroup.add(u,f),t==="underwater"){const _=new Ke({color:2536675,transparent:!0,opacity:.78}),m=new ee(new ce(26,.2,26),_);m.position.set(n,i-.28,a),this.stageGroup.add(m);for(const[p,E,S,b]of[[-6.4,-5.2,1.6,.85],[6.3,-4.6,1.8,.95],[-6.6,3.8,1.4,.75],[6.5,4.1,1.5,.8]]){const D=o(S,b,S*.85,6450037);D.position.set(n+p,i+b*.45,a+E);const A=o(S*.82,.16,S*.7,4951874);A.position.set(n+p,i+b*.92,a+E);const C=o(.16,1.75,.16,6072386);C.position.set(n+p*.92,i+.88,a+E-.4);const L=o(.14,1.35,.14,7651923);L.position.set(n+p*.92+.28,i+.68,a+E-.25),this.stageGroup.add(D,A,C,L)}}else{const _=[[-6.2,-5.8],[6.2,-5.8],[-6.2,5.2],[6.2,5.2]];for(const[m,p]of _){const E=o(.85,1.85,.85,l.rim);E.position.set(n+m,i+.9,a+p);const S=o(1.05,.28,1.05,l.trim);S.position.set(n+m,i+1.9,a+p);const b=o(.42,.42,.42,l.crest,t==="volcano"||t==="labyrinth"||t==="frost"?3346688:0);b.position.set(n+m,i+2.25,a+p),this.stageGroup.add(E,S,b)}}const g=new Wc(16774368,1.25,28);g.position.set(n+2,i+7,a+4),this.stageGroup.add(g)}addLog(t,e=""){const n=document.createElement("div");n.className=`log-line ${e}`,n.textContent=t,this.ui.log.appendChild(n),this.ui.log.scrollTop=this.ui.log.scrollHeight}renderBars(t=null,e=!1){this.ui.partyBar.innerHTML="";for(const n of this.state.party){const i=pe(n),a=document.createElement("div"),o=n.hp/i.maxHp;a.className="dq-box party-card",n.id===t&&a.classList.add("active"),n.hp<=0?a.classList.add("dead"):o<.3&&a.classList.add("low-hp"),a.innerHTML=`
        <div class="party-card-top">
          <span>${n.name}</span>
          <span>Lv.${n.level}</span>
        </div>
        <div class="stat-row"><span>HP</span><span>${n.hp}/${i.maxHp}</span></div>
        <div class="mini-hp-bar"><div class="mini-hp-fill" style="width:${Math.max(0,o*100)}%"></div></div>
        <div class="stat-row"><span>MP</span><span>${n.mp}/${i.maxMp}</span></div>
        <div class="mini-mp-bar"><div class="mini-mp-fill" style="width:${Math.max(0,n.mp/i.maxMp*100)}%"></div></div>
      `,this.ui.partyBar.appendChild(a)}this.ui.enemyBar.innerHTML="",this.enemies.forEach((n,i)=>{const a=document.createElement("div");a.className="dq-box enemy-pill",n.hp<=0&&a.classList.add("dead"),e&&n.hp>0&&a.classList.add("selectable"),i===this.selectedEnemyIdx&&n.hp>0&&a.classList.add("selected");const o=Math.max(0,Math.round(n.hp/n.maxHp*100));a.innerHTML=`<strong>${n.name}</strong> <span style="color:#ff9b9b">HP ${n.hp}/${n.maxHp}</span> (${o}%)`,a.addEventListener("click",()=>{n.hp>0&&(Mt.cursor(),this.selectedEnemyIdx=i,this.renderBars(t,e))}),this.ui.enemyBar.appendChild(a)})}getLivingEnemyIdx(t){return this.enemies[t]&&this.enemies[t].hp>0?t:this.enemies.findIndex(e=>e.hp>0)}spawnParticles(t,e=16755234,n=16){const i=new ce(.18,.18,.18),a=new Is({color:e});for(let o=0;o<n;o++){const r=new ee(i,a);r.position.copy(t).add(new O(0,.8,0)),this.stageGroup.add(r),this.particles.push({mesh:r,vel:new O((Math.random()-.5)*6,2+Math.random()*4,(Math.random()-.5)*6),life:.65})}}showFloatingNumber(t,e,n="dmg"){const i=t.clone().add(new O(0,1.8,0));i.project(this.camera);const a=(i.x*.5+.5)*window.innerWidth,o=(-i.y*.5+.5)*window.innerHeight,r=document.createElement("div");r.className=`float-num ${n}`,r.style.left=`${a}px`,r.style.top=`${o}px`,r.textContent=e,this.ui.floating.appendChild(r),setTimeout(()=>r.remove(),1050)}promptMemberCommand(t){return new Promise(e=>{this.selectedEnemyIdx=this.getLivingEnemyIdx(this.selectedEnemyIdx),this.renderBars(t.id,!0),this.ui.commands.classList.remove("hidden"),this.ui.actorTitle.textContent=`${t.name} 的指令（點擊上方怪物可切換目標）`,this.ui.mainGrid.classList.remove("hidden"),this.ui.subList.classList.add("hidden"),this.ui.subList.innerHTML="";const n=o=>{this.ui.commands.classList.add("hidden"),e(o)},i=(o,r)=>{this.ui.mainGrid.classList.add("hidden"),this.ui.subList.classList.remove("hidden"),this.ui.subList.innerHTML="";const l=document.createElement("button");if(l.className="dq-btn",l.textContent="← 返回主選單",l.onclick=()=>{Mt.cancel(),this.ui.subList.classList.add("hidden"),this.ui.mainGrid.classList.remove("hidden")},this.ui.subList.appendChild(l),o.length===0){const c=document.createElement("div");c.style.padding="8px",c.style.color="#9cb2e8",c.textContent="目前沒有可用的項目。",this.ui.subList.appendChild(c);return}o.forEach(c=>{const d=document.createElement("button");d.className="dq-cmd sub-item-btn",d.disabled=!!c.disabled,d.innerHTML=`<span>${c.label}</span><span style="color:#ffd76b;font-size:12px">${c.right}</span>`,d.onclick=()=>{Mt.confirm(),r(c)},this.ui.subList.appendChild(d)})};this.ui.mainGrid.querySelectorAll("button").forEach(o=>{o.onclick=()=>{const r=o.dataset.cmd;if(Mt.confirm(),r==="attack")n({type:"attack",targetIdx:this.selectedEnemyIdx});else if(r==="defend")n({type:"defend"});else if(r==="flee")n({type:"flee"});else if(r==="skill"||r==="spell"){const l=t.abilities.map(c=>Rs[c]).filter(c=>c&&c.kind===r).map(c=>({ab:c,label:`${c.name}`,right:`MP ${c.mp}`,disabled:t.mp<c.mp}));i(l,c=>{if(c.ab.target==="ally"){const d=this.state.party.filter(h=>h.hp>0);i(d.map(h=>({ally:h,label:`對 ${h.name} 施放`,right:`HP ${h.hp}/${pe(h).maxHp}`})),h=>{n({type:"ability",ability:c.ab,targetAllyId:h.ally.id})})}else n({type:"ability",ability:c.ab,targetIdx:this.selectedEnemyIdx})})}else if(r==="item"){const l=Object.entries(this.state.inventory.items).filter(([,c])=>c>0).map(([c,d])=>({item:$n[c],qty:d,label:`${$n[c].name}`,right:`×${d}`}));i(l,c=>{if(c.item.type==="damage_aoe")n({type:"item",item:c.item});else{const d=c.item.type==="revive"?this.state.party.filter(h=>h.hp<=0):this.state.party.filter(h=>h.hp>0);i(d.map(h=>({ally:h,label:`對 ${h.name} 使用`,right:`HP ${h.hp}/${pe(h).maxHp}`})),h=>{n({type:"item",item:c.item,targetAllyId:h.ally.id})})}})}}})})}async runBattleLoop(){let t=1;for(;this.active;){const e=[];let n=!1;for(const i of this.state.party){if(i.hp<=0)continue;i.defending=!1;const a=await this.promptMemberCommand(i);if(!this.active)return;if(a.type==="flee")if(this.isBoss)this.addLog("🚫 BOSS 戰無法逃跑！","bad"),e.push({side:"ally",actor:i,cmd:{type:"defend"},speed:999});else{n=!0;const o=pe(i).agi,r=this.enemies.reduce((l,c)=>l+(c.hp>0?c.agi:0),0)/Math.max(1,this.enemies.filter(l=>l.hp>0).length);if(Math.random()<.68+(o-r)*.015){this.addLog(`💨 ${i.name} 帶著隊伍成功逃離了戰鬥！`,"accent"),await _s(750),this.endBattle({outcome:"fled"});return}else{this.addLog(`💨 ${i.name} 試圖逃跑，但被魔物包圍了！`,"bad");break}}else{const r=pe(i).agi*(.85+Math.random()*.3)+(a.type==="defend"?500:0);e.push({side:"ally",actor:i,cmd:a,speed:r})}}(!n||e.length>=0)&&this.enemies.forEach((i,a)=>{if(i.hp<=0)return;const o=i.agi*(.85+Math.random()*.3);e.push({side:"enemy",actor:i,enemyIdx:a,speed:o})}),e.sort((i,a)=>a.speed-i.speed),this.addLog(`--- 第 ${t} 回合（依速度結算） ---`);for(const i of e){if(!this.active)return;if(this.checkBattleEnd())break;if(i.side==="ally"){if(i.actor.hp<=0)continue;await this.executeAllyAction(i.actor,i.cmd)}else{if(i.actor.hp<=0)continue;await this.executeEnemyAction(i.actor,i.enemyIdx)}if(this.renderBars(),this.checkBattleEnd())break;await _s(360)}if(this.checkBattleEnd()){await this.resolveOutcome();return}for(const i of this.state.party)i.atkBuff>0&&i.atkBuff--;for(const i of this.enemies)i.defBuff<0&&i.defBuff++;t++}}getTribeAtkMult(){var e,n;let t=1;return this.state.sisiOmen==="good"?t*=1.15:this.state.sisiOmen==="bad"&&(t*=.85),(this.state.festivalBlessing==="warrior"||this.state.festivalBlessing==="chieftain")&&(t*=1.18),(n=(e=this.state.tribe)==null?void 0:e.buildings)!=null&&n.includes("meeting_hall")&&(t*=1.08),t}async executeAllyAction(t,e){var c;const n=this.partyVisuals.find(d=>d.member.id===t.id),i=pe(t);if(e.type==="defend"){t.defending=!0,t.mp=Math.min(i.maxMp,t.mp+3),this.addLog(`🛡️ ${t.name} 採取防禦姿態，並回復了 3 MP。`);return}if(e.type==="item"){const d=e.item;if((this.state.inventory.items[d.id]||0)<=0)return;if(this.state.inventory.items[d.id]--,d.type==="damage_aoe"){Mt.spell(),this.addLog(`💣 ${t.name} 投擲了 ${d.name}！`,"accent");for(let h=0;h<this.enemies.length;h++){const u=this.enemies[h];if(u.hp<=0)continue;const f=Math.round(d.power*(.9+Math.random()*.2));u.hp=Math.max(0,u.hp-f);const g=this.enemyVisuals[h];g.shake=.35,this.spawnParticles(g.mesh.position,16734754,14),this.showFloatingNumber(g.mesh.position,`-${f}`,"dmg")}}else{const h=this.state.party.find(g=>g.id===e.targetAllyId)||t,u=pe(h),f=this.partyVisuals.find(g=>g.member.id===h.id);if(Mt.heal(),d.type==="heal_hp"){const g=Math.min(u.maxHp-h.hp,d.power);h.hp+=g,this.addLog(`🧪 ${t.name} 使用 ${d.name}，${h.name} 回復了 ${g} HP！`,"good"),this.showFloatingNumber(f.mesh.position,`+${g}`,"heal")}else if(d.type==="heal_mp"){const g=Math.min(u.maxMp-h.mp,d.power);h.mp+=g,this.addLog(`💧 ${t.name} 使用 ${d.name}，${h.name} 回復了 ${g} MP！`,"good"),this.showFloatingNumber(f.mesh.position,`+${g} MP`,"heal")}else d.type==="revive"&&(h.hp=u.maxHp,this.addLog(`🌿 ${t.name} 使用 ${d.name}，${h.name} 完全復活了！`,"good"),this.showFloatingNumber(f.mesh.position,"復活!","heal"))}return}const a=((c=Ze[this.biomeId])==null?void 0:c.quizDifficulty)||"normal",o=e.type==="attack"?`⚔️ ${t.name} 的攻擊`:`${e.ability.kind==="spell"?"✨":"⚡"} ${t.name} 詠唱：${e.ability.name}`,r=await jp({subject:this.state.quizSubject,difficulty:this.state.quizDifficulty,biomeDiff:a,actionLabel:o,state:this.state,showToast:this.showToast}),l=r.success?r.isCrit?1.45:1:.35;if(e.type==="attack"){const d=this.getLivingEnemyIdx(e.targetIdx);if(d<0)return;const h=this.enemies[d],u=this.enemyVisuals[d];n&&(n.lunge=1);const f=i.atk*(t.atkBuff>0?1.4:1)*this.getTribeAtkMult(),g=Math.max(0,h.def+h.defBuff*4);let _=Math.max(2,Math.round((f*.9-g*.45)*(.9+Math.random()*.2)*l));r.success&&r.isCrit?(Mt.critical(),this.addLog(`💥 會心一擊！${t.name} 答題完美，對 ${h.name} 造成 ${_} 點暴擊傷害！`,"accent"),this.showFloatingNumber(u.mesh.position,`💥-${_}`,"crit")):r.success?(Mt.slash(),this.addLog(`⚔️ ${t.name} 斬擊 ${h.name}，造成 ${_} 點傷害！`),this.showFloatingNumber(u.mesh.position,`-${_}`,"dmg")):(Mt.hit(),this.addLog(`💫 ${t.name} 答題失誤力道減弱，對 ${h.name} 僅造成 ${_} 點傷害。`,"bad"),this.showFloatingNumber(u.mesh.position,`-${_}`,"dmg")),h.hp=Math.max(0,h.hp-_),u.shake=.35,this.spawnParticles(u.mesh.position,r.isCrit?16770125:16777215,12);return}if(e.type==="ability"){const d=e.ability;if(t.mp<d.mp){this.addLog(`⚠️ ${t.name} MP 不足，無法發動 ${d.name}！`,"bad");return}if(t.mp-=d.mp,d.effect==="heal"){Mt.heal();const u=r.success?r.isCrit?1.4:1:.6,f=d.target==="all_allies"?this.state.party.filter(g=>g.hp>0):[this.state.party.find(g=>g.id===e.targetAllyId)||t];for(const g of f){if(g.hp<=0)continue;const _=pe(g),m=Math.round(d.power*u),p=Math.min(_.maxHp-g.hp,m);g.hp+=p;const E=this.partyVisuals.find(S=>S.member.id===g.id);this.spawnParticles(E.mesh.position,d.color,10),this.showFloatingNumber(E.mesh.position,`+${p}`,"heal")}this.addLog(`✨ ${t.name} 施放 ${d.name}，回復了隊友生命！`,"good");return}if(d.effect==="atk_up"){Mt.spell();const u=d.target==="all_allies"?this.state.party.filter(g=>g.hp>0):[this.state.party.find(g=>g.id===e.targetAllyId)||t],f=r.success?4:2;for(const g of u){g.atkBuff=f;const _=this.partyVisuals.find(m=>m.member.id===g.id);this.spawnParticles(_.mesh.position,d.color,10),this.showFloatingNumber(_.mesh.position,"ATK UP!","heal")}this.addLog(`🔥 ${t.name} 發動 ${d.name}，攻擊力大幅提升！`,"good");return}if(d.effect==="def_down"){Mt.spell();const u=r.success?-3:-1;for(let f=0;f<this.enemies.length;f++){const g=this.enemies[f];g.hp<=0||(g.defBuff=u,this.spawnParticles(this.enemyVisuals[f].mesh.position,d.color,10),this.showFloatingNumber(this.enemyVisuals[f].mesh.position,"DEF DOWN","crit"))}this.addLog(`🌀 ${t.name} 施放 ${d.name}，魔物防禦下降了！`,"accent");return}d.kind==="spell"?Mt.spell():Mt.slash(),n&&(n.lunge=1);const h=d.target==="all_enemies"?this.enemies.map((u,f)=>f).filter(u=>this.enemies[u].hp>0):[this.getLivingEnemyIdx(e.targetIdx)].filter(u=>u>=0);for(const u of h){const f=this.enemies[u],g=this.enemyVisuals[u];let _=0;if(d.kind==="skill"){const m=i.atk*(t.atkBuff>0?1.4:1)*this.getTribeAtkMult(),p=Math.max(0,f.def+f.defBuff*4);_=Math.max(4,Math.round((m*d.mult-p*.4)*l))}else _=Math.max(6,Math.round((d.power+t.level*2.5)*l*this.getTribeAtkMult()));f.hp=Math.max(0,f.hp-_),g.shake=.4,this.spawnParticles(g.mesh.position,d.color,14),this.showFloatingNumber(g.mesh.position,r.isCrit?`💥-${_}`:`-${_}`,r.isCrit?"crit":"dmg")}this.addLog(r.success?`🌟 ${t.name} 成功詠唱 ${d.name}！`:`💫 ${t.name} 詠唱失誤，${d.name} 威力大幅減弱！`,r.success?"accent":"bad")}}async executeEnemyAction(t,e){const n=this.state.party.filter(o=>o.hp>0);if(n.length===0)return;const i=this.enemyVisuals[e];i&&(i.lunge=1);const a=t.spec.moves[Math.floor(Math.random()*t.spec.moves.length)];if(a==="spell_aoe"||a==="breath"){Mt.spell();const o=a==="breath"?"吐出灼熱吐息":"施放群體攻擊咒文";this.addLog(`🔥 ${t.name} ${o}！`,"bad");for(const r of n){const l=pe(r),c=this.partyVisuals.find(h=>h.member.id===r.id);let d=Math.max(1,Math.round((t.atk*.58-l.def*.42)*(.9+Math.random()*.2)));r.defending&&(d=Math.max(1,Math.round(d*.35))),r.hp=Math.max(0,r.hp-d),this.spawnParticles(c.mesh.position,16732450,8),this.showFloatingNumber(c.mesh.position,`-${d}`,"enemy-dmg")}}else{Mt.hit();const o=n[Math.floor(Math.random()*n.length)],r=pe(o),l=this.partyVisuals.find(h=>h.member.id===o.id),c=a==="heavy"?1.2:1;let d=Math.max(1,Math.round((t.atk*c-r.def*.55)*(.9+Math.random()*.2)));o.defending&&(d=Math.max(1,Math.round(d*.35))),o.hp=Math.max(0,o.hp-d),this.spawnParticles(l.mesh.position,16729156,10),this.showFloatingNumber(l.mesh.position,`-${d}`,"enemy-dmg"),this.addLog(`💢 ${t.name} ${a==="heavy"?"使出猛擊":"攻擊"} ${o.name}，造成 ${d} 點傷害！${o.defending?"（防禦減傷）":""}`,"bad")}}checkBattleEnd(){const t=this.enemies.every(n=>n.hp<=0),e=this.state.party.every(n=>n.hp<=0);return t||e}async resolveOutcome(){var e;if(this.enemies.every(n=>n.hp<=0)){Mt.victory();let n=0,i=0;const a={meat:0,slate:0,millet:0};for(const r of this.enemies)if(n+=r.spec.exp,i+=r.spec.gold,r.spec.dropResource)for(const[l,c]of Object.entries(r.spec.dropResource))a[l]=(a[l]||0)+c;this.state.gold+=i,this.state.resources&&(this.state.resources.meat+=a.meat,this.state.resources.slate+=a.slate,this.state.resources.millet+=a.millet);const o=[];a.meat&&o.push(`獸肉×${a.meat}`),a.slate&&o.push(`石板×${a.slate}`),a.millet&&o.push(`小米×${a.millet}`),this.addLog(`🎉 狩獵勝利！獲得 ${n} EXP、${i} 貝幣${o.length?`與 ${o.join("、")}`:""}！`,"good");for(const r of this.state.party){r.hp<=0&&(r.hp=1);const l=pe(r);for(r.hp=Math.min(l.maxHp,r.hp+Math.max(4,Math.round(l.maxHp*.2))),r.mp=Math.min(l.maxMp,r.mp+Math.max(2,Math.round(l.maxMp*.15))),r.exp+=n;r.exp>=r.nextExp;){r.exp-=r.nextExp,r.level+=1,r.nextExp=Math.round(r.nextExp*1.35+15),r.maxHp+=r.growth.hp,r.maxMp+=r.growth.mp,r.baseAtk+=r.growth.atk,r.baseDef+=r.growth.def,r.baseAgi+=r.growth.agi;const c=pe(r);r.hp=c.maxHp,r.mp=c.maxMp,Mt.levelUp(),this.addLog(`🆙 ${r.name} 升到了 Lv.${r.level}！HP/MP 全滿！`,"accent");const d=((e=r.learnTable)==null?void 0:e[r.level])||[];for(const h of d)r.abilities.includes(h)||(r.abilities.push(h),this.addLog(`📖 ${r.name} 領悟了新能力【${Rs[h].name}】！`,"good"))}}Math.random()<.35&&(this.state.inventory.items.herb=(this.state.inventory.items.herb||0)+1,this.addLog("🎁 獲得戰利品【山蘇與野芋頭 ×1】！","good")),this.renderBars(),await _s(1700),this.onBossDefeated&&this.onBossDefeated(),this.endBattle({outcome:"victory"})}else{this.addLog("💀 隊伍體力耗盡… 奇靈聖犬與祖靈守護著你退回望嘉石板聚落！","bad"),await _s(1800);const n=Math.floor(this.state.gold*.25);this.state.gold=Math.max(0,this.state.gold-n);for(const i of this.state.party){const a=pe(i);i.hp=a.maxHp,i.mp=a.maxMp}this.endBattle({outcome:"defeat",lostGold:n})}}endBattle(t){this.active=!1,this.ui.root.classList.add("hidden"),this.ui.commands.classList.add("hidden"),this.scene.remove(this.stageGroup),Mt.setBgm(this.biomeId||"town"),this.onFinish(t)}update(t,e){if(!this.active)return;const n=new O(this.anchorPos.x+1.85,this.anchorPos.y+3.25,this.anchorPos.z+6.9);this.camera.position.lerp(n,Math.min(1,t*5)),this.camera.lookAt(this.anchorPos.x,this.anchorPos.y+.92,this.anchorPos.z-.35);for(const i of this.partyVisuals)i.member.hp<=0?(i.mesh.rotation.x=-Math.PI/2,i.mesh.position.y=i.basePos.y+.3):(i.mesh.rotation.x=0,i.lunge>0?(i.lunge=Math.max(0,i.lunge-t*3.5),i.mesh.position.z=i.basePos.z-Math.sin(i.lunge*Math.PI)*1.6):i.mesh.position.copy(i.basePos),fi(i.mesh,e,4,!1));for(const i of this.enemyVisuals){if(i.enemy.hp<=0){i.mesh.visible=!1;continue}i.lunge>0?(i.lunge=Math.max(0,i.lunge-t*3.5),i.mesh.position.z=i.basePos.z+Math.sin(i.lunge*Math.PI)*1.6):i.mesh.position.z=i.basePos.z,i.shake>0?(i.shake=Math.max(0,i.shake-t),i.mesh.position.x=i.basePos.x+Math.sin(e*55)*.18):i.mesh.position.x=i.basePos.x,i.mesh.position.y=i.basePos.y+Math.abs(Math.sin(e*3.2))*.14,fi(i.mesh,e,6,!1)}for(let i=this.particles.length-1;i>=0;i--){const a=this.particles[i];a.life-=t,a.vel.y-=10*t,a.mesh.position.addScaledVector(a.vel,t),a.mesh.scale.setScalar(Math.max(.01,a.life*1.5)),a.life<=0&&(this.stageGroup.remove(a.mesh),this.particles.splice(i,1))}}}function te(s){const t=document.getElementById("toast-container"),e=document.createElement("div");e.className="toast",e.textContent=s,t.appendChild(e),setTimeout(()=>e.remove(),3200)}class Zp{constructor({state:t,world:e,onEquipmentChanged:n,onPartyChanged:i,onTeleport:a,onSave:o,onStudentLogin:r,onTribeBuilt:l}){this.state=t,this.world=e,this.onEquipmentChanged=n,this.onPartyChanged=i,this.onTeleport=a,this.onSave=o,this.onStudentLogin=r,this.onTribeBuilt=l,this.overlay=document.getElementById("modal-overlay"),this.content=document.getElementById("modal-content"),this.minimapCanvas=document.getElementById("minimap-canvas"),this.minimapCtx=this.minimapCanvas.getContext("2d"),this.minimapBg=null,this.lastPartySig="",this.lastMinimapKey="",this.lastStudentSig="",this.buildMinimapBase()}isOpen(){return!this.overlay.classList.contains("hidden")}close(){if(this.onCloseCleanup){const e=this.onCloseCleanup;this.onCloseCleanup=null,e()}Mt.cancel(),this.overlay.classList.add("hidden"),this.content.innerHTML="";const t=document.getElementById("world-labels");t&&t.classList.remove("hidden")}openHtml(t,e){if(this.onCloseCleanup){const a=this.onCloseCleanup;this.onCloseCleanup=null,a()}Mt.confirm();const n=document.getElementById("world-labels");n&&n.classList.add("hidden"),this.content.innerHTML=t,this.overlay.classList.remove("hidden");const i=this.content.querySelector("[data-close-modal]");i&&(i.onclick=()=>this.close()),e&&e(this.content)}buildMinimapBase(){var n;const t=document.createElement("canvas");t.width=150,t.height=150;const e=t.getContext("2d");for(let i=0;i<150;i+=2)for(let a=0;a<150;a+=2){const o=Math.floor(Me+i/150*Je),r=Math.floor(Me+a/150*Je),l=Fi(o,r);e.fillStyle=((n=Ze[l])==null?void 0:n.mapColor)||"#555",e.fillRect(i,a,2,2)}this.minimapBg=t}updateHUD({pos:t,biomeId:e,underwater:n,oxygen:i}){var C,L,M;const a=Ze[e]||Ze.grassland;document.getElementById("biome-name").textContent=`📍 ${a.name}`,document.getElementById("biome-sub").textContent=n?"🌊 水下探索中 · 按空白鍵上浮":a.sub,document.getElementById("coords-label").textContent=`X:${Math.round(t.x)} Z:${Math.round(t.z)}`;const o=document.getElementById("oxygen-bar-wrap");n?(o.classList.remove("hidden"),document.getElementById("oxygen-fill").style.width=`${Math.max(0,i)}%`):o.classList.add("hidden"),document.getElementById("hud-gold").textContent=this.state.gold,document.getElementById("hud-streak").textContent=this.state.quizStreak;const r=this.world.chests.filter(x=>x.opened).length;document.getElementById("hud-chests").textContent=`${r}/${this.world.chests.length}`;const l=this.state.resources||{},c=document.getElementById("hud-res-slate");c&&(c.textContent=l.slate||0);const d=document.getElementById("hud-res-wood");d&&(d.textContent=l.wood||0);const h=document.getElementById("hud-res-millet");h&&(h.textContent=l.millet||0);const u=document.getElementById("hud-res-meat");u&&(u.textContent=l.meat||0);const f=document.getElementById("hud-act-badge"),g=document.getElementById("hud-omen-badge"),_=document.getElementById("hud-weather-badge");if(f||g||_){const x=((L=(C=this.state.tribe)==null?void 0:C.buildings)==null?void 0:L.length)||0,w=(M=this.state.tribe)!=null&&M.festivalWon?"👑 黃金時代":x>=2?"📜 第三幕 · 五年祭":x>=1||this.state.party.length>=2?"📜 第二幕 · 建社":"📜 第一幕 · 獵犬引路",z=this.state.sisiOmen||"neutral",F=z==="good"?"🐦 sisi 吉兆(+15%)":z==="bad"?"🐦 sisi 凶兆(-15%)":"🐦 sisi 平穩",K=this.state.weatherState||"clear",j=K==="storm"?"⛈️ 午後雷陣雨":K==="mist"?"🌫️ 山嵐迷霧":"🌤️ 晴",Y=`${w}|${F}|${j}`;Y!==this.lastStorySig&&(this.lastStorySig=Y,f&&(f.textContent=w),g&&(g.textContent=F),_&&(_.textContent=j))}const m=document.getElementById("hud-student-badge");if(m){let x="👤 訪客模式 · 點此登入學生帳號";if(this.state.student){const w=this.state.student,z=this.state.selectedWeakNodes||[];let F=`科目：${this.state.quizSubject}`;this.state.quizSubject==="weakness"&&(z.length===1?F=`鎖定 ${z[0]}`:z.length>1&&z.length<w.uniqueWeakNodes.length?F=`已選 ${z.length} 個弱點`:F=`全部弱點 (${w.uniqueWeakNodes.length}單元)`),x=`🎓 ${w.name}(${w.id}) · ${F}`}x!==this.lastStudentSig&&(this.lastStudentSig=x,m.textContent=x)}const p=this.state.party.map(x=>{const w=pe(x);return`${x.id}:${x.level}:${x.hp}/${w.maxHp}:${x.mp}/${w.maxMp}`}).join("|");if(p!==this.lastPartySig){this.lastPartySig=p;const x=document.getElementById("hud-party-mini");x.innerHTML="";for(const w of this.state.party){const z=pe(w),F=document.createElement("div");F.className="mini-member",F.innerHTML=`
          <div><strong>${w.name}</strong> <span style="color:#ffd76b">Lv${w.level}</span></div>
          <div class="mini-bars">
            <div class="mini-hp-bar"><div class="mini-hp-fill" style="width:${w.hp/z.maxHp*100}%"></div></div>
            <div class="mini-mp-bar"><div class="mini-mp-fill" style="width:${w.mp/z.maxMp*100}%"></div></div>
          </div>
        `,x.appendChild(F)}}const E=`${Math.round(t.x*2)},${Math.round(t.z*2)},${r},${this.state.party.length}`;if(E===this.lastMinimapKey)return;this.lastMinimapKey=E;const S=this.minimapCtx;S.drawImage(this.minimapBg,0,0);const b=(x,w)=>[(x-Me)/Je*150,(w-Me)/Je*150];S.fillStyle="#ffe24a";for(const x of this.world.chests){if(x.opened)continue;const[w,z]=b(x.x,x.z);S.fillRect(w-1.5,z-1.5,3,3)}S.fillStyle="#ff6be6";for(const x of this.world.npcs)if(x.role==="recruit"&&!this.state.party.some(w=>w.id===x.companionId)){const[w,z]=b(x.x,x.z);S.fillRect(w-2.5,z-2.5,5,5)}S.fillStyle="#ff2b2b";for(const x of this.world.bossSpawns){if(x.defeated)continue;const[w,z]=b(x.x,x.z);S.beginPath(),S.arc(w,z,3.5,0,Math.PI*2),S.fill()}const[D,A]=b(t.x,t.z);S.fillStyle="#ffffff",S.beginPath(),S.arc(D,A,4,0,Math.PI*2),S.fill(),S.strokeStyle="#000",S.lineWidth=1.5,S.stroke()}openPartyModal(t=0){const e=this.state.party[t]||this.state.party[0],n=pe(e),i={weapon:"武器",armor:"防具",shield:"盾牌",accessory:"飾品"},a=this.state.party.map((d,h)=>`<button class="dq-btn tab-btn ${h===t?"active":""}" data-m-idx="${h}">${d.name} (Lv.${d.level})</button>`).join(""),o=Object.entries(i).map(([d,h])=>{const u=e.equipment[d],f=u?We[u]:null;return`
          <div class="list-card">
            <div class="list-card-info">
              <div><strong>${h}：</strong>${f?f.name:'<span style="color:#7e93c9">未裝備</span>'}</div>
              <div class="list-card-sub">${f?f.desc:"從右側背包選擇裝備"}</div>
            </div>
            ${f?`<button class="dq-btn" data-unequip="${d}">卸下</button>`:""}
          </div>`}).join(""),r=this.state.inventory.equips.length===0?'<div style="color:#9db2e8">背包裡目前沒有多餘裝備，去開寶箱或去部落工藝作坊交換吧！</div>':this.state.inventory.equips.map((d,h)=>{const u=We[d],f=[u.atk?`攻+${u.atk}`:"",u.def?`防+${u.def}`:"",u.agi?`速+${u.agi}`:"",u.hp?`HP+${u.hp}`:"",u.mp?`MP+${u.mp}`:""].filter(Boolean).join(" ");return`
                <div class="list-card">
                  <div class="list-card-info">
                    <div class="list-card-head"><strong>${u.name}</strong> <span class="badge">${i[u.slot]}</span></div>
                    <div class="list-card-sub">${f} · ${u.desc}</div>
                  </div>
                  <button class="dq-btn" data-equip-idx="${h}">裝備</button>
                </div>`}).join(""),l=Object.entries(this.state.inventory.items).filter(([,d])=>d>0).map(([d,h])=>{const u=$n[d],f=u.type==="heal_hp"||u.type==="heal_mp";return`
          <div class="list-card">
            <div class="list-card-info">
              <div><strong>${u.name}</strong> ×${h}</div>
              <div class="list-card-sub">${u.desc}</div>
            </div>
            ${f?`<button class="dq-btn" data-use-item="${d}">對 ${e.name} 使用</button>`:'<span style="font-size:12px;color:#99afd9">戰鬥中專用</span>'}
          </div>`}).join(""),c=e.abilities.map(d=>Rs[d]).filter(Boolean).map(d=>`<span class="badge" title="${d.desc}">${d.name} (MP${d.mp})</span>`).join(" ");this.openHtml(`
      <div class="modal-header">
        <h2>🎒 隊伍、裝備與道具</h2>
        <button class="dq-btn" data-close-modal>關閉</button>
      </div>
      <div class="tab-bar">${a}</div>
      <div class="grid-2">
        <div>
          <div class="dq-box" style="margin-bottom:10px">
            <div style="font-size:16px;font-weight:900;color:#f6c945">${e.name} · ${e.role} (Lv.${e.level})</div>
            <div style="font-size:13px;margin-top:6px;line-height:1.7">
              HP: <strong>${e.hp}/${n.maxHp}</strong>　MP: <strong>${e.mp}/${n.maxMp}</strong>　EXP: ${e.exp}/${e.nextExp}<br/>
              攻擊力: <strong>${n.atk}</strong>　防禦力: <strong>${n.def}</strong>　速度: <strong>${n.agi}</strong>
              ${n.waterBreath?'<br/><span style="color:#52e0ff">🫧 避水珍珠生效中：水下無限呼吸</span>':""}
            </div>
            <div style="margin-top:8px;display:flex;gap:6px;flex-wrap:wrap">${c}</div>
          </div>
          <h4 style="margin:8px 0">目前裝備</h4>
          <div style="display:flex;flex-direction:column;gap:8px">${o}</div>
        </div>
        <div>
          <h4 style="margin:0 0 8px">裝備背包</h4>
          <div class="modal-scroll-list" style="max-height:220px;margin-bottom:12px">
            ${r}
          </div>
          <h4 style="margin:8px 0">持有道具</h4>
          <div class="modal-scroll-list" style="max-height:170px">
            ${l||'<div style="color:#9db2e8">沒有消耗道具</div>'}
          </div>
        </div>
      </div>
    `,d=>{d.querySelectorAll("[data-m-idx]").forEach(h=>{h.onclick=()=>this.openPartyModal(Number(h.dataset.mIdx))}),d.querySelectorAll("[data-equip-idx]").forEach(h=>{h.onclick=()=>{const u=Number(h.dataset.equipIdx),f=this.state.inventory.equips[u],g=We[f];if(!g)return;this.state.inventory.equips.splice(u,1);const _=e.equipment[g.slot];_&&this.state.inventory.equips.push(_),e.equipment[g.slot]=f,this.onEquipmentChanged(),te(`✅ ${e.name} 裝備了【${g.name}】！`),this.openPartyModal(t)}}),d.querySelectorAll("[data-unequip]").forEach(h=>{h.onclick=()=>{const u=h.dataset.unequip,f=e.equipment[u];f&&(this.state.inventory.equips.push(f),e.equipment[u]=null,this.onEquipmentChanged()),this.openPartyModal(t)}}),d.querySelectorAll("[data-use-item]").forEach(h=>{h.onclick=()=>{const u=h.dataset.useItem,f=$n[u];if(!(!f||(this.state.inventory.items[u]||0)<=0)){if(f.type==="heal_hp"){if(e.hp>=n.maxHp)return te("HP 已經是滿的了！");e.hp=Math.min(n.maxHp,e.hp+f.power)}else if(f.type==="heal_mp"){if(e.mp>=n.maxMp)return te("MP 已經是滿的了！");e.mp=Math.min(n.maxMp,e.mp+f.power)}this.state.inventory.items[u]--,Mt.heal(),this.openPartyModal(t)}}})})}openShopModal(){const t=["copper_sword","steel_sword","flame_sword","holy_staff","sage_staff","rain_cloak","leather_armor","chain_mail","slate_scale_mail","iron_shield","magic_shield","wind_ring","water_pearl","life_amulet"],e=["herb","high_herb","magic_water","bomb_rock","soapberry_bead"],n=t.map(a=>{const o=We[a],r=[o.atk?`攻+${o.atk}`:"",o.def?`防+${o.def}`:"",o.agi?`速+${o.agi}`:"",o.hp?`HP+${o.hp}`:"",o.mp?`MP+${o.mp}`:""].filter(Boolean).join(" ");return`
          <div class="list-card">
            <div class="list-card-info">
              <div class="list-card-head"><strong>${o.name}</strong> <span class="nowrap-chip" style="color:#ffd76b">${o.price} 貝幣</span></div>
              <div class="list-card-sub">${r} · ${o.desc}</div>
            </div>
            <button class="dq-btn" data-buy-eq="${a}" ${this.state.gold<o.price?"disabled":""}>交換</button>
          </div>`}).join(""),i=e.map(a=>{const o=$n[a];return`
          <div class="list-card">
            <div class="list-card-info">
              <div class="list-card-head"><strong>${o.name}</strong> <span class="nowrap-chip" style="color:#ffd76b">${o.price} 貝幣</span> <span class="nowrap-chip" style="font-size:12px;color:#bdd0ff">（持有 ${this.state.inventory.items[a]||0}）</span></div>
              <div class="list-card-sub">${o.desc}</div>
            </div>
            <button class="dq-btn" data-buy-item="${a}" ${this.state.gold<o.price?"disabled":""}>交換</button>
          </div>`}).join("");this.openHtml(`
      <div class="modal-header">
        <h2>🏺 三寶工藝與部落交換所（持有：${this.state.gold} 貝幣）</h2>
        <button class="dq-btn" data-close-modal>離開</button>
      </div>
      <div class="grid-2">
        <div>
          <h4 style="margin:0 0 8px">⚔️ 獵具與護甲</h4>
          <div class="modal-scroll-list" style="max-height:380px">${n}</div>
        </div>
        <div>
          <h4 style="margin:0 0 8px">🌿 山林補給與祭品</h4>
          <div class="modal-scroll-list" style="max-height:380px">${i}</div>
        </div>
      </div>
    `,a=>{a.querySelectorAll("[data-buy-eq]").forEach(o=>{o.onclick=()=>{const r=We[o.dataset.buyEq];this.state.gold<r.price||(this.state.gold-=r.price,this.state.inventory.equips.push(r.id),Mt.chest(),te(`🛍️ 獲得了【${r.name}】，請到裝備選單(I)穿戴！`),this.openShopModal())}}),a.querySelectorAll("[data-buy-item]").forEach(o=>{o.onclick=()=>{const r=$n[o.dataset.buyItem];this.state.gold<r.price||(this.state.gold-=r.price,this.state.inventory.items[r.id]=(this.state.inventory.items[r.id]||0)+1,Mt.confirm(),te(`🛍️ 獲得了【${r.name}】！`),this.openShopModal())}})})}openInnModal(){this.openHtml(`
      <div class="modal-header">
        <h2>🔥 望嘉部落篝火與 Pulingaw 祈福</h2>
        <button class="dq-btn" data-close-modal>離開</button>
      </div>
      <p style="line-height:1.8">
        「在祖靈庇佑的石板屋篝火旁歇息吧！只需 <strong>15 貝幣</strong> 的心意，就能讓全體隊友回復體力與靈力、並由女巫師以無患子神珠驅除凶兆（Palisi），同時保存冒險進度！」
      </p>
      <div style="display:flex;gap:12px;margin-top:16px;flex-wrap:wrap">
        <button class="dq-btn primary" id="btn-inn-rest" ${this.state.gold<15?"disabled":""}>🔥 篝火休憩＆靈占除厄 (15 貝幣)</button>
        <button class="dq-btn" id="btn-inn-divine">🔮 免費靈占祈福（解除凶兆）</button>
        <button class="dq-btn" data-close-modal>下次再來</button>
      </div>
    `,t=>{t.querySelector("#btn-inn-rest").onclick=()=>{if(!(this.state.gold<15)){this.state.gold-=15,this.state.sisiOmen="good";for(const e of this.state.party){const n=pe(e);e.hp=n.maxHp,e.mp=n.maxMp}Mt.heal(),this.onSave(),te("✨ 全隊體力全滿、獲得「吉兆庇佑」，進度已保存！"),this.close()}},t.querySelector("#btn-inn-divine").onclick=()=>{this.state.sisiOmen="good",Mt.spell(),te("🔮 女巫師 Pulingaw 以無患子神珠祝禱：出獵運勢轉為大吉！"),this.close()}})}openTribeModal(){const t=this.state.resources||{slate:0,wood:0,millet:0,meat:0},e=this.state.tribe||{buildings:[],reputation:10,morale:60,festivalWon:!1},n=["rain_cloak","bronze_dagger","ancient_pottery","glass_beads"],i=e.festivalWon?2:e.buildings.length>=2||e.reputation>=35?1:0,a=Ip[i],o=h=>(!h.slate||t.slate>=h.slate)&&(!h.wood||t.wood>=h.wood)&&(!h.millet||t.millet>=h.millet)&&(!h.meat||t.meat>=h.meat)&&(!h.gold||this.state.gold>=h.gold),r=h=>{h.slate&&(t.slate-=h.slate),h.wood&&(t.wood-=h.wood),h.millet&&(t.millet-=h.millet),h.meat&&(t.meat-=h.meat),h.gold&&(this.state.gold-=h.gold)},l=h=>[h.slate?`<span class="badge">🪨 頁岩×${h.slate}</span>`:"",h.wood?`<span class="badge">🎍 竹木×${h.wood}</span>`:"",h.millet?`<span class="badge">🌾 小米×${h.millet}</span>`:"",h.meat?`<span class="badge">🍖 獸肉×${h.meat}</span>`:"",h.gold?`<span class="badge">🐚 貝幣×${h.gold}</span>`:""].filter(Boolean).join(" "),c=Object.values(Ao).map(h=>{const u=e.buildings.includes(h.id),f=!u&&o(h.cost);return`
          <div class="list-card" style="${u?"border-color:#4be384":""}">
            <div class="list-card-info">
              <div class="list-card-head"><strong>${h.name}</strong> ${u?'<span class="badge">✓ 已竣工</span>':l(h.cost)}</div>
              <div class="list-card-sub">${h.desc}</div>
            </div>
            ${u?'<span style="color:#4be384;font-weight:900;white-space:nowrap">已建成</span>':`<button class="dq-btn primary" data-build-id="${h.id}" ${f?"":"disabled"}>建造</button>`}
          </div>`}).join(""),d=n.map(h=>{const u=We[h],f=o(u.craftCost||{});return`
          <div class="list-card">
            <div class="list-card-info">
              <div class="list-card-head"><strong>${u.name}</strong> ${l(u.craftCost||{})}</div>
              <div class="list-card-sub">${u.desc}</div>
            </div>
            <button class="dq-btn" data-craft-id="${h}" ${f?"":"disabled"}>鍛造</button>
          </div>`}).join("");this.openHtml(`
      <div class="modal-header">
        <h2>🏠 大武山部落建設、排灣三寶與五年祭 (Maljeveq)</h2>
        <button class="dq-btn" data-close-modal>關閉</button>
      </div>

      <div class="dq-box" style="margin-bottom:12px;padding:10px 12px">
        <div style="color:#f6c945;font-weight:900">📜 ${a.title}</div>
        <div style="font-size:13px;color:#dbe7ff;margin:4px 0 8px">${a.summary}</div>
        <div style="display:flex;gap:12px;flex-wrap:wrap;font-size:13px">
          <span class="nowrap-chip">🪨 頁岩: <strong>${t.slate}</strong></span>
          <span class="nowrap-chip">🎍 竹木: <strong>${t.wood}</strong></span>
          <span class="nowrap-chip">🌾 小米: <strong>${t.millet}</strong></span>
          <span class="nowrap-chip">🍖 獸肉: <strong>${t.meat}</strong></span>
          <span class="nowrap-chip">🏅 威望: <strong>${e.reputation}</strong></span>
          <span class="nowrap-chip">❤️ 民心: <strong>${e.morale}%</strong></span>
        </div>
      </div>

      <div class="grid-2">
        <div>
          <h4 style="margin:0 0 8px">🏛️ 石板屋聚落建築</h4>
          <div class="modal-scroll-list">${c}</div>
        </div>
        <div>
          <h4 style="margin:0 0 8px">💎 排灣三寶工藝＆祭儀分享</h4>
          <div class="modal-scroll-list">
            ${d}
            <div class="list-card">
              <div class="list-card-info">
                <div class="list-card-head"><strong>🍖 與族人分享獵物</strong> <span class="badge">🍖 獸肉×2</span></div>
                <div class="list-card-sub">貴族的責任！分享獸肉給老人與弱小，提升民心 +15% 與威望 +10。</div>
              </div>
              <button class="dq-btn" id="btn-share-meat" ${t.meat>=2?"":"disabled"}>分享</button>
            </div>
            <div class="list-card" style="border-color:#f6c945">
              <div class="list-card-info">
                <div class="list-card-head"><strong>🎋 舉辦五年祭「刺福球」盛典</strong> <span class="badge">🌾 小米×2</span> <span class="badge">可隨時預演</span></div>
                <div class="list-card-sub">透過刺中神聖藤球，祈求豐收、勇士神力與頭目庇佑！</div>
              </div>
              <button class="dq-btn primary" id="btn-start-maljeveq">開始刺福球</button>
            </div>
          </div>
        </div>
      </div>
    `,h=>{h.querySelectorAll("[data-build-id]").forEach(u=>{u.onclick=()=>{const f=Ao[u.dataset.buildId];if(!(!f||e.buildings.includes(f.id)||!o(f.cost))){if(r(f.cost),e.buildings.push(f.id),e.reputation+=f.reputation,e.morale=Math.min(100,e.morale+f.morale),f.id==="slate_house")for(const g of this.state.party)g.maxHp+=10,g.hp+=10;this.onTribeBuilt&&this.onTribeBuilt(f.id),Mt.levelUp(),te(`🏛️ 成功建成【${f.name}】！部落威望大幅提升！`),this.openTribeModal()}}}),h.querySelectorAll("[data-craft-id]").forEach(u=>{u.onclick=()=>{const f=We[u.dataset.craftId];!f||!o(f.craftCost||{})||(r(f.craftCost||{}),this.state.inventory.equips.push(f.id),e.reputation+=15,Mt.chest(),te(`✨ 成功鍛造【${f.name}】！已放入裝備背包(I)！`),this.openTribeModal())}}),h.querySelector("#btn-share-meat").onclick=()=>{t.meat<2||(t.meat-=2,e.morale=Math.min(100,e.morale+15),e.reputation+=10,Mt.heal(),te("❤️ 族人感謝頭目的分享！部落民心 +15%、威望 +10！"),this.openTribeModal())},h.querySelector("#btn-start-maljeveq").onclick=()=>{t.millet>=2&&(t.millet-=2),this.openMaljeveqModal()}})}openMaljeveqModal(){const t=Mt.bgmMode;Mt.setBgm("festival"),this.openHtml(`
      <div class="modal-header">
        <h2>🎋 五年祭 (Maljeveq) — 神聖刺福球大典</h2>
        <button class="dq-btn" data-close-modal>離開祭場</button>
      </div>
      <p style="font-size:14px;line-height:1.6">
        祭司將神聖藤球拋向高空！當藤球<strong>從空中落下</strong>進入中央<strong>金色長竹竿刺點區</strong>時，立刻點擊「<strong>🎋 向上刺出竹竿！</strong>」或按 <kbd>空白鍵</kbd> 將藤球插在竹竿上！<br/>
        不同福球將帶來不同祝福：🟡 <strong>頭目球（全能力+18% ＆ 全隊回滿）</strong>・🔴 <strong>勇士球（攻擊+18%）</strong>・🟢 <strong>豐收球（貝幣與物資大豐收）</strong>
      </p>
      <div style="text-align:center;margin:12px 0">
        <canvas id="maljeveq-canvas" width="520" height="250" style="max-width:100%;background:linear-gradient(180deg,#0c1d45 0%,#152b5e 78%,#244235 100%);border:2px solid #f6c945;border-radius:8px;touch-action:none"></canvas>
      </div>
      <div style="display:flex;justify-content:center;gap:12px">
        <button class="dq-btn primary" id="btn-pole-strike" style="font-size:18px;padding:12px 28px">🎋 向上刺出竹竿！</button>
      </div>
      <div id="maljeveq-result" style="margin-top:12px;text-align:center;font-weight:900;font-size:16px"></div>
    `,e=>{const i=e.querySelector("#maljeveq-canvas").getContext("2d"),a=e.querySelector("#maljeveq-result"),o=e.querySelector("#btn-pole-strike"),r=[{label:"🟡 頭目球",color:"#ffd93d",key:"chieftain",r:17,speed:2.35},{label:"🔴 勇士球",color:"#ff5252",key:"warrior",r:18,speed:2.1},{label:"🟢 豐收球",color:"#4be384",key:"harvest",r:20,speed:1.85}];let l=0,c=-20,d=260,h=0,u=0,f=!1,g=!1,_=0,m=performance.now();const p=(L=!0)=>{L&&(l=(l+1)%r.length),c=-18,h=Math.random()*Math.PI*2,d=260,u=0,m=performance.now()},E=()=>{cancelAnimationFrame(_),window.removeEventListener("keydown",b),t&&t!=="none"&&t!=="festival"&&Mt.setBgm(t)};this.onCloseCleanup=E;const S=()=>{if(g)return;g=!0,u=1,o.disabled=!0;const L=r[l];if(c>=102&&c<=182){f=!0,E(),Mt.levelUp();const M=this.state.tribe;if(M.festivalWon=!0,M.reputation+=50,M.morale=100,L.key==="chieftain"){this.state.festivalBlessing="chieftain";for(const x of this.state.party){const w=pe(x);x.hp=w.maxHp,x.mp=w.maxMp}a.innerHTML=`<span style="color:#ffd93d">🎉 長竹竿精準插中【${L.label}】！全隊體力靈力全滿、攻擊威力永久提升 +18%！</span>`}else L.key==="warrior"?(this.state.festivalBlessing="warrior",a.innerHTML=`<span style="color:#ff7878">🔥 長竹竿成功插中【${L.label}】！獲得祖靈勇氣庇佑，攻擊威力 +18%！</span>`):(this.state.gold+=220,this.state.resources.millet+=4,this.state.resources.meat+=3,a.innerHTML=`<span style="color:#4be384">🌾 長竹竿插中【${L.label}】！部落豐收獲得 220 貝幣、小米×4、獸肉×3！</span>`);A(!0),te(`🎋 五年祭刺福球成功！插中【${L.label}】！`)}else{Mt.quizWrong();const M=c<102?"太早刺出了！等藤球落進金色感應區再插！":"藤球已經落過頭了！準備接下一顆落下的藤球！";a.innerHTML=`<span style="color:#ff9b9b">💫 ${M}</span>`,A(!0),setTimeout(()=>{e.isConnected&&(g=!1,f=!1,o.disabled=!1,p(!0),a.textContent="",_=requestAnimationFrame(C))},1150)}},b=L=>{L.code==="Space"&&(L.preventDefault(),S())};window.addEventListener("keydown",b),o.onclick=S;const D=e.querySelector("[data-close-modal]");D&&(D.onclick=()=>{E(),this.close()});const A=(L=!1)=>{const M=r[l];i.clearRect(0,0,520,250),i.fillStyle="#2d523d",i.fillRect(0,224,520,26),i.fillStyle=c>=102&&c<=182?"rgba(246, 201, 69, 0.28)":"rgba(246, 201, 69, 0.12)",i.fillRect(150,102,220,80),i.strokeStyle="#f6c945",i.lineWidth=1.5,i.strokeRect(150,102,220,80),i.fillStyle="rgba(255, 232, 130, 0.85)",i.font="bold 12px sans-serif",i.fillText("▲ 竹竿插球目標區 ▲",202,118);const x=f?Math.max(106,Math.min(176,c)):c,w=f?260:d,z=f?x:u>0?132:186;i.fillStyle="#c29952",i.fillRect(256,z+14,8,250-(z+14)),i.fillStyle="#8b6428";for(let F=z+38;F<245;F+=34)i.fillRect(255,F,10,3);i.fillStyle="#fff5cc",i.beginPath(),i.moveTo(260,z),i.lineTo(254,z+16),i.lineTo(266,z+16),i.closePath(),i.fill(),i.fillStyle=M.color,i.beginPath(),i.arc(w,x,M.r,0,Math.PI*2),i.fill(),i.strokeStyle="#fff",i.lineWidth=2,i.stroke(),i.strokeStyle="rgba(40, 20, 5, 0.45)",i.lineWidth=1.5,i.beginPath(),i.moveTo(w-M.r*.7,x-M.r*.4),i.lineTo(w+M.r*.7,x+M.r*.4),i.moveTo(w+M.r*.7,x-M.r*.4),i.lineTo(w-M.r*.7,x+M.r*.4),i.stroke(),f&&(i.fillStyle="#fff5cc",i.beginPath(),i.moveTo(260,x-M.r-10),i.lineTo(256,x-M.r+3),i.lineTo(264,x-M.r+3),i.closePath(),i.fill()),i.fillStyle="#fff",i.font="bold 14px sans-serif",i.fillText(`目前落球：${M.label}`,14,24),!L&&u>0&&(u=Math.max(0,u-.08))},C=(L=performance.now())=>{if(!e.isConnected||g)return;const M=Math.min(.05,Math.max(.001,(L-m)/1e3));m=L;const x=r[l];c+=(x.speed*58+Math.max(0,c)*.36)*M,h+=3*M,d=260+Math.sin(h)*16,c>234&&p(!0),A(!1),_=requestAnimationFrame(C)};_=requestAnimationFrame(C)})}openWorldMapModal(t){const e=Object.entries(this.world.biomeCenters).map(([n,i])=>{const a=Ze[n];return`
          <div class="list-card">
            <div class="list-card-info">
              <div class="list-card-head"><strong>${a.name}</strong> <span class="badge">${a.levelRange}</span></div>
              <div class="list-card-sub">座標 (${i.x}, ${i.z})</div>
            </div>
            <button class="dq-btn" data-warp="${n}">傳送</button>
          </div>`}).join("");this.openHtml(`
      <div class="modal-header">
        <h2>🗺️ 世界地圖與祖靈傳送陣</h2>
        <button class="dq-btn" data-close-modal>關閉</button>
      </div>
      <div class="grid-2">
        <div style="text-align:center">
          <canvas id="big-map-canvas" width="300" height="300" style="border:2px solid #8cb2ff;border-radius:6px"></canvas>
          <div style="font-size:12px;color:#bdd0ff;margin-top:6px;display:flex;justify-content:center;flex-wrap:wrap;gap:8px">
            <span class="nowrap-chip">⬜ 你的位置</span>
            <span class="nowrap-chip">🟨 未開寶箱</span>
            <span class="nowrap-chip">🟪 未招募夥伴</span>
            <span class="nowrap-chip">🟥 BOSS 魔王</span>
          </div>
        </div>
        <div class="modal-scroll-list" style="max-height:330px">
          ${e}
        </div>
      </div>
    `,n=>{const a=n.querySelector("#big-map-canvas").getContext("2d");a.drawImage(this.minimapBg,0,0,300,300);const o=(c,d)=>[(c-Me)/Je*300,(d-Me)/Je*300];a.fillStyle="#ffe24a";for(const c of this.world.chests){if(c.opened)continue;const[d,h]=o(c.x,c.z);a.fillRect(d-3,h-3,6,6)}a.fillStyle="#ff6be6";for(const c of this.world.npcs)if(c.role==="recruit"&&!this.state.party.some(d=>d.id===c.companionId)){const[d,h]=o(c.x,c.z);a.fillRect(d-4,h-4,8,8)}a.fillStyle="#ff2b2b";for(const c of this.world.bossSpawns){if(c.defeated)continue;const[d,h]=o(c.x,c.z);a.beginPath(),a.arc(d,h,6,0,Math.PI*2),a.fill()}const[r,l]=o(t.x,t.z);a.fillStyle="#ffffff",a.beginPath(),a.arc(r,l,6,0,Math.PI*2),a.fill(),a.strokeStyle="#000",a.lineWidth=2,a.stroke(),n.querySelectorAll("[data-warp]").forEach(c=>{c.onclick=()=>{const d=this.world.biomeCenters[c.dataset.warp];d&&(Mt.spell(),this.onTeleport(d.x,d.z),this.close(),te(`✨ 藉祖靈指引傳送到了【${d.label}】！`))}})})}openQuizSettingsModal(){var a;const t=this.state.student,e=Ps(this.state.quizDifficulty,"intermediate"),n=Ns[e]||"初級";let i="";if(t){const o=new Set(((a=this.state.selectedWeakNodes)==null?void 0:a.length)>0?this.state.selectedWeakNodes:t.uniqueWeakNodes),r=t.uniqueWeakNodes.map(l=>{var _,m,p,E;const c=yr(l),d=((_=t.progress)==null?void 0:_[`${l}_${e}`])===!0,h=(m=t.progress)==null?void 0:m[`${l}_${e}_score`],u=(p=t.gameNodeStats)==null?void 0:p[l],f=u?`遊戲作答 ${u.correct}/${u.attempts}`:"尚未在遊戲作答",g=o.has(l);return`
            <div class="list-card" style="${g?"border-color:#f6c945;background:rgba(46,78,165,0.55)":"opacity:0.72"}">
              <label style="display:flex;align-items:flex-start;gap:10px;cursor:pointer;flex:1">
                <input type="checkbox" class="modal-weak-cb" value="${l}" ${g?"checked":""} style="width:18px;height:18px;margin-top:3px;accent-color:#f6c945" />
                <div class="list-card-info">
                  <div>
                    <strong>${l}</strong>
                    <span class="badge">${d?`✓ ${n}完成${h?` (${h})`:""}`:`待加強 · 錯題權重×${((E=t.weakWeights)==null?void 0:E[l])||1}`}</span>
                  </div>
                  <div class="list-card-sub">${c} · ${f}</div>
                </div>
              </label>
              <button class="dq-btn" data-pick-node="${l}">只練這題</button>
            </div>`}).join("");i=`
        <div class="dq-box" style="margin:12px 0;padding:10px 12px">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:8px">
            <div>
              <strong style="color:#f6c945">🎓 ${t.name} 同學（學號 ${t.id}）</strong>
              <span class="badge" id="modal-selected-count">已選 ${o.size} / ${t.uniqueWeakNodes.length} 個弱點</span>
            </div>
            <div style="display:flex;gap:6px;flex-wrap:wrap">
              <button class="chip-btn" id="btn-modal-all">全選</button>
              <button class="chip-btn" id="btn-modal-todo">只選未完成</button>
              <button class="chip-btn" id="btn-modal-none">清空</button>
            </div>
          </div>
          <div style="display:flex;flex-direction:column;gap:8px;max-height:240px;overflow-y:auto">
            ${r||'<div style="color:#9db2e8">此學生目前沒有弱點節點！</div>'}
          </div>
        </div>`}else i=`
        <div class="dq-box" style="margin:12px 0;color:#b9cbff">
          目前為 <strong>👤 訪客模式</strong>。登入學生號碼後，打怪就會精準出該生在「考古題分析系統」的個人弱點題目，並每 5 題自動同步戰績！
        </div>`;this.openHtml(`
      <div class="modal-header">
        <h2>🎓 學生登入與弱點題庫設定</h2>
        <button class="dq-btn" data-close-modal>確定</button>
      </div>

      <div class="student-login-box" style="margin-bottom:12px">
        <div class="student-login-row">
          <input type="text" id="modal-sid-input" class="dq-input" placeholder="輸入學生號碼切換登入（例：502、503...）" value="${t?t.id:""}" />
          <button class="dq-btn primary" id="modal-sid-btn">登入／切換學生</button>
        </div>
      </div>

      <div class="title-settings" style="margin-bottom:8px">
        <label>
          <span>出題模式／科目：</span>
          <select id="cfg-subject" class="dq-select">
            <option value="weakness" ${this.state.quizSubject==="weakness"?"selected":""}>🎯 個人弱點特訓（考古題系統）</option>
            <option value="all" ${this.state.quizSubject==="all"?"selected":""}>🌟 綜合挑戰（全科混合）</option>
            <option value="math" ${this.state.quizSubject==="math"?"selected":""}>🔢 數學運算與邏輯</option>
            <option value="english" ${this.state.quizSubject==="english"?"selected":""}>🔤 英文單字與片語</option>
            <option value="chinese" ${this.state.quizSubject==="chinese"?"selected":""}>📜 國語成語與文學</option>
            <option value="science" ${this.state.quizSubject==="science"?"selected":""}>🔬 自然科學常識</option>
            <option value="geography" ${this.state.quizSubject==="geography"?"selected":""}>🌍 世界地理與歷史</option>
          </select>
        </label>
        <label>
          <span>題目難度：</span>
          <select id="cfg-diff" class="dq-select">
            <option value="beginner" ${this.state.quizDifficulty==="beginner"||this.state.quizDifficulty==="easy"?"selected":""}>🌱 初級（基礎觀念）</option>
            <option value="intermediate" ${this.state.quizDifficulty==="intermediate"||this.state.quizDifficulty==="normal"?"selected":""}>⚔️ 中級（標準練習）</option>
            <option value="advanced" ${this.state.quizDifficulty==="advanced"||this.state.quizDifficulty==="hard"?"selected":""}>🔥 高級（進階挑戰）</option>
            <option value="literacy" ${this.state.quizDifficulty==="literacy"?"selected":""}>📖 素養題（生活應用）</option>
            <option value="auto" ${this.state.quizDifficulty==="auto"?"selected":""}>🧭 隨區域自動調整</option>
          </select>
        </label>
      </div>

      ${i}

      <p style="font-size:13px;color:#b9cbff;margin:4px 0 0">
        累計答對題數：<strong>${this.state.quizCorrectTotal}</strong> 題｜目前連勝：<strong>${this.state.quizStreak}</strong> 題｜每完成同一弱點節點 5 題將自動同步至考古題系統。
      </p>
    `,o=>{o.querySelector("#cfg-subject").onchange=u=>{this.state.quizSubject=u.target.value},o.querySelector("#cfg-diff").onchange=u=>{this.state.quizDifficulty=u.target.value,this.openQuizSettingsModal()};const r=async u=>{await this.onStudentLogin(u)&&this.openQuizSettingsModal()};o.querySelector("#modal-sid-btn").onclick=()=>{r(o.querySelector("#modal-sid-input").value)},o.querySelector("#modal-sid-input").onkeydown=u=>{u.key==="Enter"&&r(u.target.value)};const l=()=>{const u=Array.from(o.querySelectorAll(".modal-weak-cb:checked")).map(g=>g.value);this.state.selectedWeakNodes=u,this.state.quizSubject="weakness";const f=o.querySelector("#modal-selected-count");f&&t&&(f.textContent=`已選 ${u.length} / ${t.uniqueWeakNodes.length} 個弱點`)};o.querySelectorAll(".modal-weak-cb").forEach(u=>{u.onchange=l});const c=o.querySelector("#btn-modal-all");c&&t&&(c.onclick=()=>{this.state.selectedWeakNodes=[...t.uniqueWeakNodes],this.state.quizSubject="weakness",this.openQuizSettingsModal()});const d=o.querySelector("#btn-modal-todo");d&&t&&(d.onclick=()=>{const u=t.uniqueWeakNodes.filter(f=>{var g;return((g=t.progress)==null?void 0:g[`${f}_${e}`])!==!0});this.state.selectedWeakNodes=u.length>0?u:[...t.uniqueWeakNodes],this.state.quizSubject="weakness",this.openQuizSettingsModal()});const h=o.querySelector("#btn-modal-none");h&&(h.onclick=()=>{o.querySelectorAll(".modal-weak-cb").forEach(u=>{u.checked=!1}),l()}),o.querySelectorAll("[data-pick-node]").forEach(u=>{u.onclick=()=>{this.state.selectedWeakNodes=[u.dataset.pickNode],this.state.quizSubject="weakness",te(`🎯 已鎖定練習弱點：【${u.dataset.pickNode}】`),this.openQuizSettingsModal()}})})}openNpcModal(t){if(t.role==="inn")return this.openInnModal();if(t.role==="shop")return this.openShopModal();if(t.role==="king"){const e=this.world.bossSpawns.find(a=>a.id==="boss_bali_king"&&!a.defeated),n=this.world.bossSpawns.find(a=>a.id==="boss_shrimp_crab"&&!a.defeated),i=e?`「孩子啊，你還記得嗎？太陽神在<strong>聖山大武山（Kavulungan）</strong>產下紅、白神卵，由百步蛇守護孵化了貴族始祖；大地與箭竹則孕育了平民始祖。<br/><br/>
           大洪水降臨舊社時，長兄毅然投河化為水神、以花紋活山豬獻祭平息水患……如今洪水退去，請帶著西門旁的<strong>奇靈聖犬</strong>與<strong>女巫師莎卡努</strong>：<br/>
           1️⃣ 前往南方【白鷺與望嘉溪谷】平息<strong>巨蝦與巨蟹</strong>的爭地衝突${n?"":"（✅已完成）"}。<br/>
           2️⃣ 開採黑灰頁岩與竹木，按 <kbd>B</kbd> 搭建<strong>石板屋聚落</strong>與鍛造<strong>排灣三寶</strong>。<br/>
           3️⃣ 籌辦<strong>五年祭刺福球（Maljeveq）</strong>並前往東北方【紅眼禁地】完成人神盟約試煉！」`:"「太陽神與大武山祖靈見證了你的勇氣！紅眼禁地的試煉已平息，石板屋部落迎來黃金時代！」";this.openHtml(`
        <div class="modal-header">
          <h2>👑 ${t.name} — 大武山紀元</h2>
          <button class="dq-btn" data-close-modal>退下</button>
        </div>
        <p style="line-height:1.85;font-size:15px">${i}</p>
        <div style="margin-top:12px">
          <button class="dq-btn primary" id="btn-elder-tribe">🏠 開啟部落建設與五年祭 (B)</button>
        </div>
      `,a=>{a.querySelector("#btn-elder-tribe").onclick=()=>this.openTribeModal()});return}if(t.role==="recruit"){const e=dl[t.companionId];if(this.state.party.some(i=>i.id===e.id)){this.openHtml(`
          <div class="modal-header"><h2>💬 ${e.name}</h2><button class="dq-btn" data-close-modal>關閉</button></div>
          <p>「我們已經是並肩作戰的夥伴囉！」</p>
        `);return}this.openHtml(`
        <div class="modal-header">
          <h2>🤝 招募夥伴：${e.name}（${e.role}）</h2>
          <button class="dq-btn" data-close-modal>稍後再說</button>
        </div>
        <p style="line-height:1.8;font-size:15px">${e.joinQuote}</p>
        <div class="dq-box" style="margin:12px 0;font-size:13px">
          初始等級：Lv.${e.baseLevel}｜特長能力：${e.abilities.map(i=>{var a;return(a=Rs[i])==null?void 0:a.name}).join("、")}
        </div>
        <button class="dq-btn primary" id="btn-recruit-now">✨ 邀請 ${e.name} 加入隊伍！</button>
      `,i=>{i.querySelector("#btn-recruit-now").onclick=()=>{const a=Up(e.id);this.state.party.push(a),Mt.levelUp(),this.onPartyChanged(),this.close(),te(`🎉 夥伴【${e.name}】加入了冒險隊伍！`)}})}}}const Jp="kavulungan_rpg_save_v1_",Io="kavulungan_last_student";class Qp{constructor(){this.canvas=document.getElementById("game-canvas"),this.renderer=new Lp({canvas:this.canvas,antialias:!0,alpha:!1,powerPreference:"default"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setSize(window.innerWidth,window.innerHeight),this.contextLost=!1,this.canvas.addEventListener("webglcontextlost",t=>{t.preventDefault(),this.contextLost=!0}),this.canvas.addEventListener("webglcontextrestored",()=>{this.contextLost=!1}),this.scene=new Bc,this.scene.background=new Gt(8112127),this.scene.fog=new gr(10278655,.008),this.camera=new ke(65,window.innerWidth/window.innerHeight,.25,180),this.hemiLight=new Gc(16777215,3885160,.9),this.scene.add(this.hemiLight),this.dirLight=new $c(16774624,.95),this.dirLight.position.set(45,80,35),this.scene.add(this.dirLight),this.world=new Op,this.worldMesh=this.world.buildMeshes(),this.scene.add(this.worldMesh),this.state={party:[Dp()],gold:180,inventory:{equips:[],items:{herb:6,high_herb:1,magic_water:2}},resources:{slate:2,wood:2,millet:1,meat:1},tribe:{buildings:[],reputation:10,morale:70,festivalWon:!1},sisiOmen:"neutral",festivalBlessing:null,weatherState:"clear",quizSubject:"all",quizDifficulty:"beginner",quizStreak:0,quizCorrectTotal:0,student:null,targetWeakNode:"auto",selectedWeakNodes:[]},this.worldLabelsEl=document.getElementById("world-labels"),this.labelPool=new Map,this.currentEnvMode="",this.currentCamDist=5.8,this.targetSkyColor=new Gt(8112127),this.targetFogColor=new Gt(10278655),this.lastPromptText="",this.weatherTimer=22,this.lastBiomeId="town",this.stormTick=0,this.worldSigns=[{id:"sign_w",text:"⬅️ 西門：迷霧古林（望嘉／來義）",x:-16,y:15.2,z:0},{id:"sign_e",text:"➡️ 東門：大武山南麓旱坡",x:16,y:15.2,z:0},{id:"sign_s",text:"⬇️ 南門：白鷺與望嘉溪谷",x:0,y:15.2,z:16},{id:"sign_n",text:"⬆️ 北門：祖靈石窟・聖山・紅眼禁地",x:0,y:15.2,z:-16}],this.playerPos=new O(0,this.world.getSurfaceY(0,4),4),this.playerVel=new O,this.playerYaw=0,this.camPitch=.36,this.firstPerson=!1,this.onGround=!1,this.oxygen=100,this.trailHistory=[],this.keys=new Set,this.isDragging=!1,this.lastMouse={x:0,y:0},this.running=!1,this.encounterGrace=0,this.touchEnabled=typeof window<"u"&&("ontouchstart"in window||navigator.maxTouchPoints>0),this.touchMoveX=0,this.touchMoveY=0,this.touchSprint=!1,this.touchJump=!1,this.joyTouchId=null,this.lookTouchId=null,this.lastTouchLook={x:0,y:0},this.entityGroup=new _e,this.scene.add(this.entityGroup),this.tribeBuildingGroup=new _e,this.entityGroup.add(this.tribeBuildingGroup),this.heroMesh=null,this.followerMeshes=[],this.chestMeshes=[],this.resourceMeshes=[],this.npcMeshes=[],this.roamingMonsters=[],this.bossMeshes=[],this.weatherParticles=[],this.initAmbientWeather(),this.initWorldEntities(),this.menuUI=new Zp({state:this.state,world:this.world,onEquipmentChanged:()=>this.refreshPartyVisuals(),onPartyChanged:()=>this.rebuildFollowersAndNpcs(),onTribeBuilt:t=>this.buildTribeStructureMesh(t),onTeleport:(t,e)=>{this.playerPos.set(t,this.world.getSurfaceY(t,e)+.5,e),this.playerVel.set(0,0,0),this.trailHistory=[]},onSave:()=>this.saveGame(),onStudentLogin:t=>this.handleStudentLogin(t)}),this.battle=new Kp({scene:this.scene,camera:this.camera,state:this.state,showToast:te,onFinish:t=>this.onBattleFinished(t)}),this.bindEvents(),this.initExamSystem(),this.lastTime=performance.now(),this.loop(this.lastTime)}async initExamSystem(){await ul();const t=localStorage.getItem(Io);t?(document.getElementById("student-id-input").value=t,await this.handleStudentLogin(t,!0)):this.checkSavedGame(),new URLSearchParams(window.location.search).get("autostart")==="1"&&(localStorage.getItem(this.getSaveKey())&&this.loadGame(),this.startAdventure(!0))}async handleStudentLogin(t,e=!1){const n=document.getElementById("student-login-msg"),i=await Vp(t);if(!i)return n&&(n.style.color="#ff8585",n.textContent="❌ 找不到該學生號碼，請確認座號或聯絡老師。"),e||te("❌ 找不到該學生號碼"),!1;this.state.student=i,this.state.targetWeakNode="auto",this.state.selectedWeakNodes=[...i.uniqueWeakNodes],this.state.quizSubject="weakness",localStorage.setItem(Io,i.id);const a=document.getElementById("start-subject");return a&&(a.value="weakness"),n&&(n.style.color="#4be384",n.textContent=`✅ 已登入：${i.name} 同學（共 ${i.uniqueWeakNodes.length} 個弱點單元）`),this.checkSavedGame(),localStorage.getItem(this.getSaveKey())&&this.loadGame(),(!this.state.selectedWeakNodes||this.state.selectedWeakNodes.length===0)&&(this.state.selectedWeakNodes=[...i.uniqueWeakNodes]),this.renderTitleWeaknessPicker(),e||(Mt.confirm(),te(`🎓 已載入 ${i.name} 同學的 ${i.uniqueWeakNodes.length} 個弱點，請勾選後開始冒險！`)),!0}renderTitleWeaknessPicker(){var h,u,f,g;const t=document.getElementById("student-weakness-picker"),e=document.getElementById("title-weakness-list"),n=document.getElementById("picker-summary"),i=document.getElementById("btn-start-student"),a=this.state.student;if(!t||!e||!a){t&&t.classList.add("hidden"),i&&i.classList.add("hidden");return}t.classList.remove("hidden"),i&&i.classList.remove("hidden");const o=((h=document.getElementById("start-difficulty"))==null?void 0:h.value)||this.state.quizDifficulty,r=Ps(o,"intermediate"),l=Ns[r]||"初級",c=new Set(this.state.selectedWeakNodes),d=()=>{const _=this.state.selectedWeakNodes.length;n&&(n.textContent=`請勾選要練習的弱點（已選 ${_} / ${a.uniqueWeakNodes.length} 個）：`),i&&(i.textContent=_>0?`⚔️ 開始弱點冒險（${_} 個單元）`:"⚔️ 開始全部弱點冒險")};e.innerHTML="";for(const _ of a.uniqueWeakNodes){const m=yr(_),p=((u=a.progress)==null?void 0:u[`${_}_${r}`])===!0,E=(f=a.progress)==null?void 0:f[`${_}_${r}_score`],S=c.has(_),b=document.createElement("label");b.className=`weak-check-item ${S?"checked":""}`,b.innerHTML=`
        <input type="checkbox" value="${_}" ${S?"checked":""} />
        <div class="weak-check-meta">
          <div class="weak-check-title">
            <strong style="color:#f6c945">${_}</strong>
            <span class="badge">${p?`✓ ${l}已完成${E?` (${E})`:""}`:`待加強 · 錯題權重×${((g=a.weakWeights)==null?void 0:g[_])||1}`}</span>
          </div>
          <div class="weak-check-desc">${m}</div>
        </div>
      `;const D=b.querySelector("input");D.onchange=()=>{b.classList.toggle("checked",D.checked),this.state.selectedWeakNodes=Array.from(e.querySelectorAll('input[type="checkbox"]:checked')).map(A=>A.value),d()},e.appendChild(b)}d()}getSaveKey(){return`${Jp}${this.state.student?this.state.student.id:"guest"}`}initAmbientWeather(){const t=new ce(.12,.12,.12),e=new Is({color:16777215,transparent:!0,opacity:.7});for(let n=0;n<65;n++){const i=new ee(t,e);i.visible=!1,this.scene.add(i),this.weatherParticles.push({mesh:i,ox:(Math.random()-.5)*24,oy:Math.random()*14,oz:(Math.random()-.5)*24,speed:1.5+Math.random()*2.5})}}initWorldEntities(){this.heroMesh=ki({bodyColor:this.state.party[0].color,hatColor:this.state.party[0].hatColor,isHero:!0}),this.heroMesh.userData.updateFromMember(this.state.party[0]),this.entityGroup.add(this.heroMesh),this.chestMeshes=this.world.chests.map(t=>{const e=Fp(t.opened);return e.position.set(t.x,t.y,t.z),this.entityGroup.add(e),{data:t,mesh:e}}),this.resourceMeshes=(this.world.resourceNodes||[]).map(t=>{const e=new _e,n=t.type==="slate"?4937059:t.type==="wood"?6660877:16436245,i=new Ke({color:n}),a=new ee(new ce(.75,.7,.75),i);a.position.y=.35,a.castShadow=!0,e.add(a);const o=new ee(new ce(.45,.45,.45),new Ke({color:t.type==="slate"?3621201:t.type==="wood"?5078031:15381256}));return o.position.set(.18,.8,-.1),e.add(o),e.position.set(t.x,t.y,t.z),this.entityGroup.add(e),{data:t,mesh:e}}),this.syncTribeBuildingsVisual(),this.rebuildFollowersAndNpcs(),this.bossMeshes=this.world.bossSpawns.map(t=>{const e=Es[t.monsterId],n=ar(e);return n.position.set(t.x,t.y,t.z),n.visible=!t.defeated,this.entityGroup.add(n),{data:t,mesh:n}}),this.spawnInitialRoamingMonsters()}refreshPartyVisuals(){this.heroMesh&&this.heroMesh.userData.updateFromMember(this.state.party[0])}rebuildFollowersAndNpcs(){for(const e of this.followerMeshes)this.entityGroup.remove(e.mesh);this.followerMeshes=[];const t={hero:"hero",kales:"noble",sakanu:"shaman",muwa:"sun_priest"};for(let e=1;e<this.state.party.length;e++){const n=this.state.party[e],i=n.modelType==="dog"?sr(n.color):ki({bodyColor:n.color,hatColor:n.hatColor,isMage:n.id==="muwa"||n.id==="sakanu",paiwanRole:t[n.id]||"warrior"});i.userData.updateFromMember&&i.userData.updateFromMember(n),i.position.copy(this.playerPos),this.entityGroup.add(i),this.followerMeshes.push({member:n,mesh:i})}for(const e of this.npcMeshes)this.entityGroup.remove(e.mesh);this.npcMeshes=[];for(const e of this.world.npcs){if(e.role==="recruit"&&this.state.party.some(a=>a.id===e.companionId))continue;const n=e.role==="king"?"elder":e.role==="inn"?"innkeeper":e.role==="shop"?"crafter":t[e.companionId]||"warrior",i=e.modelType==="dog"?sr(e.color):ki({bodyColor:e.color,hatColor:e.hatColor,isMage:e.companionId==="muwa"||e.companionId==="sakanu",paiwanRole:n});i.position.set(e.x,e.y,e.z),this.entityGroup.add(i),this.npcMeshes.push({data:e,mesh:i})}}syncTribeBuildingsVisual(){var e;for(;this.tribeBuildingGroup.children.length>0;)this.tribeBuildingGroup.remove(this.tribeBuildingGroup.children[0]);const t=((e=this.state.tribe)==null?void 0:e.buildings)||[];for(const n of t)this.buildTribeStructureMesh(n)}buildTribeStructureMesh(t){if(this.tribeBuildingGroup.getObjectByName(`tribe_${t}`))return;const e=new _e;e.name=`tribe_${t}`;const n=new Ke({color:4147028}),i=new Ke({color:2501427}),a=new Ke({color:8015920}),o=new Ke({color:14251782});if(t==="slate_house"){const r=new ee(new ce(3.4,2.2,3),n);r.position.y=1.1;const l=new ee(new ce(3.8,.45,3.4),i);l.position.y=2.4;const c=new ee(new ce(.9,1.3,.2),a);c.position.set(0,.65,1.52),e.add(r,l,c);const d=this.world.getSurfaceY(-9,7);e.position.set(-9,d,7)}else if(t==="granary"){const r=[[-.9,-.9],[.9,-.9],[-.9,.9],[.9,.9]];for(const[h,u]of r){const f=new ee(new ce(.3,1,.3),a);f.position.set(h,.5,u),e.add(f)}const l=new ee(new ce(2.4,1.5,2.4),a);l.position.y=1.7;const c=new ee(new ce(2.8,.5,2.8),o);c.position.y=2.65,e.add(l,c);const d=this.world.getSurfaceY(9,7);e.position.set(9,d,7)}else if(t==="meeting_hall"){const r=new ee(new ce(4.2,2.5,3.4),n);r.position.y=1.25;const l=new ee(new ce(4.8,.55,4),i);l.position.y=2.75;const c=new ee(new ce(.5,2.4,.5),o);c.position.set(-1.5,1.2,1.75);const d=c.clone();d.position.x=1.5,e.add(r,l,c,d);const h=this.world.getSurfaceY(-9,-7);e.position.set(-9,h,-7)}else if(t==="chieftain_platform"){const r=new ee(new ce(3.8,.8,3.8),n);r.position.y=.4;const l=new ee(new ce(.7,3.4,.7),a);l.position.y=2.1;const c=new ee(new ce(1.1,.8,.35),o);c.position.set(0,3.5,.25),e.add(r,l,c);const d=this.world.getSurfaceY(9,-7);e.position.set(9,d,-7)}this.tribeBuildingGroup.add(e)}spawnInitialRoamingMonsters(){const t=[{biome:"grassland",centers:[[-26,4],[-34,-8],[-44,12],[-54,-4],[-38,16],[-48,-14]],count:6,guaranteed:["wild_boar","muntjac","sambar_deer","wild_boar","muntjac"]},{biome:"desert",centers:[[28,12],[44,-10],[48,14],[32,-14]],count:5,guaranteed:["muntjac","wild_boar","crimson_viper"]},{biome:"underwater",centers:[[-18,36],[16,40],[-8,56],[20,56]],count:5,guaranteed:["giant_shrimp","giant_crab","river_spirit","giant_shrimp"]},{biome:"labyrinth",centers:[[-32,-32],[-44,-44],[-32,-56],[-56,-36]],count:5,guaranteed:["crimson_viper","stone_guardian","bali_sentinel"]},{biome:"frost",centers:[[-6,-44],[10,-56],[-10,-58],[4,-52]],count:5,guaranteed:["formosan_serow","sambar_deer","cloud_leopard"]},{biome:"volcano",centers:[[32,-47],[46,-47],[42,-34]],count:4,guaranteed:["bali_sentinel","crimson_viper","cloud_leopard"]}];for(const e of t){const n=Ze[e.biome].monsters;for(let i=0;i<e.count;i++){const[a,o]=e.centers[i%e.centers.length],r=e.guaranteed&&i<e.guaranteed.length?e.guaranteed[i]:n[Math.floor(Math.random()*n.length)];this.spawnSingleMonster(r,e.biome,a,o)}}}spawnSingleMonster(t,e,n,i){const a=Es[t],o=ar(a);let r=n,l=i;for(let d=0;d<16;d++){const h=Math.round(n+(Math.random()-.5)*6),u=Math.round(i+(Math.random()-.5)*6),f=this.world.getSurfaceY(h,u);if(this.world.getBlock(h,f-1,u)!==G.LAVA&&(e!=="labyrinth"||f<=14)){r=h,l=u;break}}const c=this.world.getSurfaceY(r,l);o.position.set(r,c,l),this.entityGroup.add(o),this.roamingMonsters.push({monsterId:t,biome:e,homeX:r,homeZ:l,mesh:o,dirAngle:Math.random()*Math.PI*2,respawnTimer:0,alive:!0})}bindEvents(){window.addEventListener("resize",()=>{this.camera.aspect=window.innerWidth/window.innerHeight,this.camera.updateProjectionMatrix(),this.renderer.setSize(window.innerWidth,window.innerHeight)}),window.addEventListener("keydown",t=>{var n,i;const e=!!Mt.ctx;if(Mt.ensureCtx(),!e&&this.running&&!this.battle.active&&Mt.setBgm(this.lastBiomeId||"town"),this.keys.add(t.code),!this.running){const a=(n=document.activeElement)==null?void 0:n.tagName;if(t.code==="Enter"&&((i=document.activeElement)==null?void 0:i.id)==="student-id-input"){t.preventDefault(),this.handleStudentLogin(document.activeElement.value);return}(t.code==="Enter"||t.code==="Space")&&a!=="INPUT"&&a!=="SELECT"&&(t.preventDefault(),localStorage.getItem(this.getSaveKey())?this.loadGame():(this.state.quizSubject=document.getElementById("start-subject").value,this.state.quizDifficulty=document.getElementById("start-difficulty").value,!this.state.student&&this.state.quizSubject==="weakness"&&(this.state.quizSubject="all")),this.startAdventure());return}if(!this.battle.active){if(t.code==="Escape"&&this.menuUI.isOpen()){this.menuUI.close();return}this.menuUI.isOpen()||(["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(t.code)&&t.preventDefault(),t.code==="KeyE"?this.tryInteract():t.code==="KeyI"?this.menuUI.openPartyModal(0):t.code==="KeyB"?this.menuUI.openTribeModal():t.code==="KeyM"?this.menuUI.openWorldMapModal(this.playerPos):t.code==="KeyQ"?this.menuUI.openQuizSettingsModal():t.code==="KeyV"&&this.toggleCameraMode())}}),window.addEventListener("keyup",t=>{this.keys.delete(t.code)}),this.canvas.addEventListener("mousedown",t=>{const e=!!Mt.ctx;Mt.ensureCtx(),!e&&this.running&&!this.battle.active&&Mt.setBgm(this.lastBiomeId||"town"),!(!this.running||this.battle.active||this.menuUI.isOpen())&&(this.isDragging=!0,this.lastMouse={x:t.clientX,y:t.clientY})}),window.addEventListener("mousemove",t=>{if(!this.isDragging||!this.running||this.battle.active||this.menuUI.isOpen())return;const e=t.clientX-this.lastMouse.x,n=t.clientY-this.lastMouse.y;this.lastMouse={x:t.clientX,y:t.clientY},this.playerYaw-=e*.006,this.camPitch=Math.max(-.55,Math.min(.95,this.camPitch+n*.005))}),window.addEventListener("mouseup",()=>{this.isDragging=!1}),document.getElementById("btn-menu-party").onclick=()=>{this.battle.active||this.menuUI.openPartyModal(0)},document.getElementById("btn-menu-tribe").onclick=()=>{this.battle.active||this.menuUI.openTribeModal()},document.getElementById("btn-menu-map").onclick=()=>{this.battle.active||this.menuUI.openWorldMapModal(this.playerPos)},document.getElementById("btn-menu-quiz").onclick=()=>{this.battle.active||this.menuUI.openQuizSettingsModal()},document.getElementById("btn-toggle-cam").onclick=t=>{t.currentTarget.blur(),this.toggleCameraMode()},document.getElementById("btn-toggle-touch").onclick=t=>{t.currentTarget.blur(),this.touchEnabled=!this.touchEnabled,this.syncTouchControlsVisibility(),te(this.touchEnabled?"🕹️ 已開啟觸控虛擬搖桿":"⌨️ 已隱藏觸控虛擬搖桿")},document.getElementById("btn-toggle-sound").onclick=t=>{t.currentTarget.blur();const e=Mt.toggle();document.getElementById("btn-toggle-sound").textContent=e?"🔊 音效":"🔇 靜音"},document.getElementById("btn-save-game").onclick=t=>{t.currentTarget.blur(),this.saveGame(),te("💾 冒險進度已儲存！")},document.getElementById("hud-student-badge").onclick=()=>{this.battle.active||this.menuUI.openQuizSettingsModal()},document.getElementById("interaction-prompt").onclick=()=>{this.running&&!this.battle.active&&!this.menuUI.isOpen()&&this.tryInteract()},this.bindTouchControls(),document.getElementById("btn-student-login").onclick=async()=>{const t=document.getElementById("student-id-input").value;await this.handleStudentLogin(t)},document.getElementById("btn-start-student").onclick=()=>{this.state.student&&(this.state.quizSubject=document.getElementById("start-subject").value,this.state.quizDifficulty=document.getElementById("start-difficulty").value,this.state.selectedWeakNodes.length===0&&(this.state.selectedWeakNodes=[...this.state.student.uniqueWeakNodes]),this.startAdventure())},document.getElementById("start-difficulty").onchange=()=>{this.state.student&&this.renderTitleWeaknessPicker()},document.getElementById("btn-title-select-all").onclick=()=>{this.state.student&&(this.state.selectedWeakNodes=[...this.state.student.uniqueWeakNodes],this.renderTitleWeaknessPicker())},document.getElementById("btn-title-select-todo").onclick=()=>{var i;if(!this.state.student)return;const t=((i=document.getElementById("start-difficulty"))==null?void 0:i.value)||this.state.quizDifficulty,e=Ps(t,"intermediate"),n=this.state.student.uniqueWeakNodes.filter(a=>{var o;return((o=this.state.student.progress)==null?void 0:o[`${a}_${e}`])!==!0});this.state.selectedWeakNodes=n.length>0?n:[...this.state.student.uniqueWeakNodes],this.renderTitleWeaknessPicker()},document.getElementById("btn-title-select-none").onclick=()=>{this.state.selectedWeakNodes=[],this.renderTitleWeaknessPicker()},document.getElementById("btn-new-game").onclick=()=>{this.state.student=null,this.state.selectedWeakNodes=[],this.state.quizSubject=document.getElementById("start-subject").value,this.state.quizSubject==="weakness"&&(this.state.quizSubject="all"),this.state.quizDifficulty=document.getElementById("start-difficulty").value,this.startAdventure()},document.getElementById("btn-continue-game").onclick=()=>{this.loadGame(),this.startAdventure()}}syncTouchControlsVisibility(){const t=this.touchEnabled&&this.running&&!this.battle.active,e=document.getElementById("touch-controls");e&&e.classList.toggle("hidden",!t);const n=document.getElementById("hud");n&&n.classList.toggle("touch-active",t)}bindTouchControls(){const t=document.getElementById("touch-joystick"),e=document.getElementById("touch-joystick-knob"),n=document.getElementById("btn-touch-jump"),i=document.getElementById("btn-touch-interact"),a=()=>{const d=!!Mt.ctx;Mt.ensureCtx(),!d&&this.running&&!this.battle.active&&Mt.setBgm(this.lastBiomeId||"town")},o=d=>{const h=t.getBoundingClientRect(),u=h.left+h.width/2,f=h.top+h.height/2,g=h.width*.42;let _=d.clientX-u,m=d.clientY-f;const p=Math.hypot(_,m);p>g&&(_=_/p*g,m=m/p*g),e.style.transform=`translate3d(${_}px, ${m}px, 0)`;const E=_/g,S=m/g;this.touchMoveX=Math.abs(E)<.14?0:E,this.touchMoveY=Math.abs(S)<.14?0:-S,this.touchSprint=p>=g*.85},r=()=>{this.joyTouchId=null,this.touchMoveX=0,this.touchMoveY=0,this.touchSprint=!1,e.style.transform="translate3d(0, 0, 0)"};t.addEventListener("touchstart",d=>{if(d.preventDefault(),a(),this.joyTouchId!==null)return;const h=d.changedTouches[0];this.joyTouchId=h.identifier,o(h)},{passive:!1}),t.addEventListener("touchmove",d=>{d.preventDefault();for(const h of d.changedTouches)if(h.identifier===this.joyTouchId){o(h);break}},{passive:!1});const l=d=>{for(const h of d.changedTouches)if(h.identifier===this.joyTouchId){r();break}};t.addEventListener("touchend",l),t.addEventListener("touchcancel",l),this.canvas.addEventListener("touchstart",d=>{if(a(),!(!this.running||this.battle.active||this.menuUI.isOpen())){d.preventDefault();for(const h of d.changedTouches)if(this.lookTouchId===null&&h.identifier!==this.joyTouchId){this.lookTouchId=h.identifier,this.lastTouchLook={x:h.clientX,y:h.clientY};break}}},{passive:!1}),this.canvas.addEventListener("touchmove",d=>{if(!(!this.running||this.battle.active||this.menuUI.isOpen())){d.preventDefault();for(const h of d.changedTouches)if(h.identifier===this.lookTouchId){const u=h.clientX-this.lastTouchLook.x,f=h.clientY-this.lastTouchLook.y;this.lastTouchLook={x:h.clientX,y:h.clientY},this.playerYaw-=u*.007,this.camPitch=Math.max(-.55,Math.min(.95,this.camPitch+f*.006));break}}},{passive:!1});const c=d=>{for(const h of d.changedTouches)if(h.identifier===this.lookTouchId){this.lookTouchId=null;break}};this.canvas.addEventListener("touchend",c),this.canvas.addEventListener("touchcancel",c),n.addEventListener("touchstart",d=>{d.preventDefault(),a(),this.touchJump=!0},{passive:!1}),n.addEventListener("touchend",()=>{this.touchJump=!1}),n.addEventListener("touchcancel",()=>{this.touchJump=!1}),n.addEventListener("mousedown",()=>{this.touchJump=!0}),window.addEventListener("mouseup",()=>{this.touchJump=!1}),i.addEventListener("click",d=>{d.currentTarget.blur(),this.running&&!this.battle.active&&!this.menuUI.isOpen()&&this.tryInteract()})}toggleCameraMode(){this.firstPerson=!this.firstPerson,this.heroMesh.visible=!this.firstPerson,document.getElementById("crosshair").classList.toggle("hidden",!this.firstPerson),te(this.firstPerson?"👁️ 已切換為第一人稱視角":"🎥 已切換為第三人稱冒險視角")}startAdventure(t=!1){document.getElementById("title-screen").classList.add("hidden"),document.getElementById("hud").classList.remove("hidden"),this.running=!0,this.syncTouchControlsVisibility(),t||(Mt.confirm(),Mt.setBgm(this.lastBiomeId||"town")),this.state.student?te(`⛰️ ${this.state.student.name} 勇士啟程！跟隨奇靈聖犬與部落長老的指引，練習弱點守護大武山吧！`):te("⛰️ 歡迎來到望嘉國小《聖山之裔：大武山紀元》！與大洪水長老或奇靈聖犬對話展開冒險！")}checkSavedGame(){const t=!!localStorage.getItem(this.getSaveKey());document.getElementById("btn-continue-game").classList.toggle("hidden",!t)}saveGame(){const{student:t,...e}=this.state,n={state:e,pos:{x:this.playerPos.x,y:this.playerPos.y,z:this.playerPos.z},openedChests:this.world.chests.filter(i=>i.opened).map(i=>i.id),gatheredResources:(this.world.resourceNodes||[]).filter(i=>i.gathered).map(i=>i.id),defeatedBosses:this.world.bossSpawns.filter(i=>i.defeated).map(i=>i.id)};localStorage.setItem(this.getSaveKey(),JSON.stringify(n))}loadGame(){try{const t=localStorage.getItem(this.getSaveKey());if(!t)return;const e=JSON.parse(t);if(e.state){const o=this.state.student,r={slate:2,wood:2,millet:1,meat:1},l={buildings:[],reputation:10,morale:70,festivalWon:!1};this.state=Object.assign(this.state,e.state),this.state.resources=Object.assign(r,e.state.resources||{}),this.state.tribe=Object.assign(l,e.state.tribe||{}),this.state.sisiOmen||(this.state.sisiOmen="neutral"),this.state.weatherState||(this.state.weatherState="clear"),o&&(this.state.student=o,this.state.quizSubject||(this.state.quizSubject="weakness"))}e.pos&&this.playerPos.set(e.pos.x,e.pos.y,e.pos.z);const n=new Set(e.openedChests||[]);this.chestMeshes.forEach(o=>{n.has(o.data.id)&&(o.data.opened=!0,o.mesh.userData.lidPivot.rotation.x=-.95)});const i=new Set(e.gatheredResources||[]);this.resourceMeshes.forEach(o=>{i.has(o.data.id)&&(o.data.gathered=!0,o.mesh.visible=!1)});const a=new Set(e.defeatedBosses||[]);this.bossMeshes.forEach(o=>{a.has(o.data.id)&&(o.data.defeated=!0,o.mesh.visible=!1)}),this.battle.state=this.state,this.menuUI.state=this.state,this.refreshPartyVisuals(),this.rebuildFollowersAndNpcs(),this.syncTribeBuildingsVisual()}catch{}}getNearestInteractable(){let t=null,e=3;for(const n of this.chestMeshes){if(n.data.opened)continue;const i=this.playerPos.distanceTo(n.mesh.position);i<e&&(e=i,t={type:"chest",target:n,label:`開啟 ${n.data.label}`})}for(const n of this.resourceMeshes){if(n.data.gathered)continue;const i=this.playerPos.distanceTo(n.mesh.position);i<e&&(e=i,t={type:"resource",target:n,label:`採集 ${n.data.label}`})}for(const n of this.npcMeshes){const i=this.playerPos.distanceTo(n.mesh.position);i<e&&(e=i,t={type:"npc",target:n,label:`與 ${n.data.name} 對話`})}for(const n of this.bossMeshes){if(n.data.defeated)continue;const i=this.playerPos.distanceTo(n.mesh.position);i<4.2&&i<e+1.2&&(e=i,t={type:"boss",target:n,label:`挑戰 ${Es[n.data.monsterId].name}`})}return t}tryInteract(){const t=this.getNearestInteractable();if(t){if(t.type==="chest"){const e=t.target.data;e.opened=!0,t.target.mesh.userData.lidPivot.rotation.x=-.95,Mt.chest();const n=[];if(e.reward.gold&&(this.state.gold+=e.reward.gold,n.push(`${e.reward.gold} G`)),e.reward.equip&&(this.state.inventory.equips.push(e.reward.equip),n.push(`裝備【${We[e.reward.equip].name}】`)),e.reward.item){const i=e.reward.qty||1;this.state.inventory.items[e.reward.item]=(this.state.inventory.items[e.reward.item]||0)+i,n.push(`${$n[e.reward.item].name} ×${i}`)}if(e.reward.res){this.state.resources=this.state.resources||{slate:0,wood:0,millet:0,meat:0};const i={slate:"黑灰頁岩",wood:"竹木",millet:"小米",meat:"獸肉"};for(const[a,o]of Object.entries(e.reward.res))this.state.resources[a]=(this.state.resources[a]||0)+o,n.push(`${i[a]||a} ×${o}`)}te(`💎 開啟 ${e.label}！獲得 ${n.join("、")}！`)}else if(t.type==="resource"){const e=t.target.data;e.gathered=!0,t.target.mesh.visible=!1,this.state.resources=this.state.resources||{slate:0,wood:0,millet:0,meat:0},this.state.resources[e.type]=(this.state.resources[e.type]||0)+(e.qty||2),Mt.chest(),te(`⛏️ 採集了 ${e.label} ×${e.qty||2}！可按 (B) 回部落建造石板屋！`)}else if(t.type==="npc")this.menuUI.openNpcModal(t.target.data);else if(t.type==="boss"){const e=t.target;this.launchBattle({monsterIds:[e.data.monsterId],biomeId:Fi(e.data.x,e.data.z),isBoss:!0,onBossDefeated:()=>{e.data.defeated=!0,e.mesh.visible=!1,e.data.monsterId==="boss_shrimp_crab"?(this.state.tribe.reputation=(this.state.tribe.reputation||0)+15,te("🦀 平息了瓦魯斯溪巨蝦巨蟹領土之爭！部落威望 +15！")):e.data.monsterId==="bali_golem_king"&&(this.state.tribe.reputation=(this.state.tribe.reputation||0)+30,te("🌋 破除紅眼巴里魔像結界！大武山人神盟約邁向和平！"),this.saveGame())}})}}}launchBattle({monsterIds:t,biomeId:e,isBoss:n=!1,onBossDefeated:i=null}){if(this.battle.active||this.menuUI.isOpen())return;this.touchMoveX=0,this.touchMoveY=0,this.touchSprint=!1,this.touchJump=!1,this.joyTouchId=null,this.lookTouchId=null;const a=document.getElementById("touch-joystick-knob");a&&(a.style.transform="translate3d(0, 0, 0)"),this.entityGroup.visible=!1,document.body.classList.add("in-battle"),document.getElementById("hud").classList.add("hidden"),this.worldLabelsEl.classList.add("hidden");const o=e==="underwater"?Oi+1.15:Math.max(this.playerPos.y,6)+.35,r=document.getElementById("toast-container");r&&(r.innerHTML="");const l=document.getElementById("env-overlay");l&&(l.className=e==="volcano"?"volcano":e==="frost"?"frost":""),this.currentEnvMode=l?l.className:"";const c=Ze[e]||Ze.grassland;this.scene.background.setHex(c.skyColor),this.scene.fog.color.setHex(c.fogColor),this.scene.fog.density=.0085;const d=new O(Math.round(this.playerPos.x),o,Math.round(this.playerPos.z));this.battle.start({monsterIds:t,biomeId:e,centerPos:d,isBoss:n,onBossDefeated:i})}onBattleFinished(t){document.body.classList.remove("in-battle"),this.entityGroup.visible=!0,document.getElementById("hud").classList.remove("hidden"),this.syncTouchControlsVisibility(),this.encounterGrace=3.2,t.outcome==="defeat"&&(this.playerPos.set(0,this.world.getSurfaceY(0,4),4),this.playerVel.set(0,0,0),te(`💫 部落族人已將你救回望嘉部落篝火休憩處，遺落了 ${t.lostGold} G。`)),this.refreshPartyVisuals()}canOccupy(t,e,n){const a=[[t-.22,n-.22],[t+.22,n-.22],[t-.22,n+.22],[t+.22,n+.22]];for(const[o,r]of a){const l=Math.round(o),c=Math.round(r);if(l<Me||l>ui||c<Me||c>ui)return!1;const d=Math.floor(e+.05),h=Math.floor(e+1.45);if(this.world.isSolid(l,d,c)||this.world.isSolid(l,h,c))return!1}return!0}updatePlayer(t,e){this.keys.has("ArrowLeft")&&(this.playerYaw+=2.2*t),this.keys.has("ArrowRight")&&(this.playerYaw-=2.2*t);let n=this.touchMoveY,i=this.touchMoveX;(this.keys.has("KeyW")||this.keys.has("ArrowUp"))&&(n+=1),(this.keys.has("KeyS")||this.keys.has("ArrowDown"))&&(n-=1),this.keys.has("KeyA")&&(i-=1),this.keys.has("KeyD")&&(i+=1);const a=Math.round(this.playerPos.x),o=Math.round(this.playerPos.z),r=Fi(a,o),l=this.world.getBlock(a,Math.floor(this.playerPos.y+.4),o)===G.WATER||this.world.getBlock(a,Math.floor(this.playerPos.y+1.2),o)===G.WATER,c=this.world.getBlock(a,Math.floor(this.playerPos.y+1.3),o)===G.WATER,d=this.keys.has("ShiftLeft")||this.keys.has("ShiftRight")||this.touchSprint,h=l?d?7.6:5.8:d?11.4:8.4,u=Math.sin(this.playerYaw),f=Math.cos(this.playerYaw);let g=-u*n+f*i,_=-f*n-u*i;const m=Math.hypot(g,_),p=m>.01;if(p){const $=Math.min(1,m);g=g/m*h*$,_=_/m*h*$}const E=this.onGround||this.playerVel.y<=.6,S=this.playerPos.x+g*t;this.canOccupy(S,this.playerPos.y,this.playerPos.z)?this.playerPos.x=S:E&&this.canOccupy(S,this.playerPos.y+1.05,this.playerPos.z)&&(this.playerPos.x=S,this.playerPos.y+=1.02);const b=this.playerPos.z+_*t;this.canOccupy(this.playerPos.x,this.playerPos.y,b)?this.playerPos.z=b:E&&this.canOccupy(this.playerPos.x,this.playerPos.y+1.05,b)&&(this.playerPos.z=b,this.playerPos.y+=1.02);const D=this.keys.has("Space")||this.touchJump;l?(this.playerVel.y-=6.5*t,D&&(this.playerVel.y=4.6),this.playerVel.y=Math.max(-3.5,Math.min(5,this.playerVel.y))):(this.playerVel.y-=24*t,D&&this.onGround&&(this.playerVel.y=8.8,this.onGround=!1,Mt.jump()));const A=this.playerPos.y+this.playerVel.y*t;if(this.playerVel.y<=0){const $=Math.floor(A-.02),k=.2,at=[[this.playerPos.x,this.playerPos.z],[this.playerPos.x-k,this.playerPos.z-k],[this.playerPos.x+k,this.playerPos.z-k],[this.playerPos.x-k,this.playerPos.z+k],[this.playerPos.x+k,this.playerPos.z+k]];let rt=!1;for(const[lt,At]of at)if(this.world.isSolid(Math.round(lt),$,Math.round(At))){rt=!0;break}rt?(this.playerPos.y=$+1,this.playerVel.y=0,this.onGround=!0):(this.playerPos.y=A,this.onGround=!1)}else this.canOccupy(this.playerPos.x,A,this.playerPos.z)?this.playerPos.y=A:this.playerVel.y=0,this.onGround=!1;if(this.world.getBlock(Math.round(this.playerPos.x),Math.floor(this.playerPos.y-.2),Math.round(this.playerPos.z))===G.LAVA){this.playerVel.y=7;for(const $ of this.state.party)$.hp=Math.max(1,$.hp-2)}const L=this.state.party.some($=>pe($).waterBreath);if(c&&!L?(this.oxygen=Math.max(0,this.oxygen-t*5.5),this.oxygen<=0&&(this.state.party[0].hp=Math.max(1,this.state.party[0].hp-t*4))):this.oxygen=Math.min(100,this.oxygen+t*25),this.heroMesh.position.copy(this.playerPos),p){const $=Math.atan2(g,_);this.heroMesh.rotation.y=$,this.trailHistory.unshift(this.playerPos.clone()),this.trailHistory.length>90&&this.trailHistory.pop()}if(fi(this.heroMesh,e,10,p),this.followerMeshes.forEach(($,k)=>{const at=Math.min(this.trailHistory.length-1,(k+1)*14),rt=this.trailHistory[at]||this.playerPos;$.mesh.position.distanceTo(rt)>.2?($.mesh.position.lerp(rt,Math.min(1,t*6)),$.mesh.lookAt(rt.x,$.mesh.position.y,rt.z),fi($.mesh,e,9,!0)):fi($.mesh,e,9,!1)}),this.firstPerson){this.camera.position.set(this.playerPos.x,this.playerPos.y+1.55,this.playerPos.z);const $=new O(-Math.sin(this.playerYaw)*Math.cos(this.camPitch),-Math.sin(this.camPitch),-Math.cos(this.playerYaw)*Math.cos(this.camPitch));this.camera.lookAt(this.camera.position.clone().add($))}else{const k=new O(this.playerPos.x,this.playerPos.y+1.4,this.playerPos.z),at=new O(Math.sin(this.playerYaw)*Math.cos(this.camPitch),Math.sin(this.camPitch)+.27,Math.cos(this.playerYaw)*Math.cos(this.camPitch)).normalize();let rt=5.8;const lt=12;for(let Bt=2;Bt<=lt;Bt++){const N=Bt/lt*5.8,W=k.clone().addScaledVector(at,N);if(W.y>this.playerPos.y+.85&&this.world.isSolid(Math.round(W.x),Math.floor(W.y),Math.round(W.z))){rt=Math.max(1.8,(Bt-1.5)/lt*5.8);break}}this.currentCamDist+=(rt-this.currentCamDist)*Math.min(1,t*8);const At=k.clone().addScaledVector(at,this.currentCamDist);this.camera.position.copy(At),this.camera.lookAt(this.playerPos.x,this.playerPos.y+1.25,this.playerPos.z)}const M=Ze[r]||Ze.grassland,x=document.getElementById("env-overlay"),w=c?"underwater":r==="volcano"?"volcano":r==="frost"?"frost":"";w!==this.currentEnvMode&&(this.currentEnvMode=w,x.className=w);const z=Math.min(1,t*5);if(c?(this.targetSkyColor.setHex(1800616),this.targetFogColor.setHex(2065075),this.scene.fog.density+=(.022-this.scene.fog.density)*z):(this.targetSkyColor.setHex(M.skyColor),this.targetFogColor.setHex(M.fogColor),this.scene.fog.density+=(M.fogDensity-this.scene.fog.density)*z),this.scene.background.lerp(this.targetSkyColor,z),this.scene.fog.color.lerp(this.targetFogColor,z),this.updateWeather(t,r,c),r!==this.lastBiomeId&&(this.lastBiomeId=r,Mt.setBgm(r),["grassland","desert","frost","volcano"].includes(r)&&Math.random()<.38)){const $=Math.random()<.55;this.state.sisiOmen=$?"good":"bad",te($?"🐦 占卜鳥 sisi 在右側林間清脆啼鳴：祖靈吉兆！（狩獵攻擊力 +15%）":"🐦 占卜鳥 sisi 在前方急促亂鳴：山林凶兆！（攻擊 -15%，可找部落巫師 Pulingaw 祈福化解）")}if(r==="town")this.state.weatherState="clear";else{if(this.weatherTimer-=t,this.weatherTimer<=0){this.weatherTimer=26+Math.random()*18;const $=Math.random(),k=$<.45?"clear":$<.75?"mist":"storm";if(k!==this.state.weatherState)if(this.state.weatherState=k,k==="storm"){const at=this.state.party.some(rt=>pe(rt).weatherProof);te(at?"⛈️ 大武山午後雷陣雨降臨！芋頭葉防雨蓑衣成功為你擋雨！":"⛈️ 大武山午後雷陣雨來襲！未穿戴芋頭葉防雨蓑衣將受雨水寒氣侵襲！")}else k==="mist"&&te("🌫️ 山嵐迷霧籠罩大武山林...")}this.state.weatherState==="storm"&&(this.state.party.some(k=>pe(k).weatherProof)||(this.stormTick+=t,this.stormTick>=4.5&&(this.stormTick=0,this.state.party[0].hp=Math.max(1,this.state.party[0].hp-1))))}const F=this.getNearestInteractable(),K=document.getElementById("interaction-prompt"),j=document.getElementById("btn-touch-interact"),Y=F?F.label:"";Y!==this.lastPromptText&&(this.lastPromptText=Y,F?(K.innerHTML=this.touchEnabled?`👆 點此 ${F.label}`:`按 <kbd>E</kbd> ${F.label}`,K.classList.remove("hidden"),j&&(j.textContent=`💬 ${F.label}`,j.classList.remove("hidden"))):(K.classList.add("hidden"),j&&j.classList.add("hidden"))),this.menuUI.updateHUD({pos:this.playerPos,biomeId:r,underwater:c,oxygen:this.oxygen}),this.updateWorldLabels()}updateWorldLabels(){if(this.battle.active||this.menuUI.isOpen()){this.worldLabelsEl.classList.add("hidden");return}this.worldLabelsEl.classList.remove("hidden");const t=new Set,e=[];for(const i of this.npcMeshes)if(i.mesh.position.distanceTo(this.playerPos)<20){const a=i.data.role==="inn"?"🛏️ ":i.data.role==="shop"?"🏪 ":i.data.role==="king"?"👑 ":"🤝 ";e.push({id:`npc_${i.data.id}`,pos:i.mesh.position.clone().add(new O(0,2.2,0)),text:`${a}${i.data.name}`,cls:"world-label"})}for(const i of this.worldSigns){const a=new O(i.x,i.y,i.z);a.distanceTo(this.playerPos)<22&&e.push({id:i.id,pos:a,text:i.text,cls:"world-label sign"})}for(const i of this.chestMeshes)!i.data.opened&&i.mesh.position.distanceTo(this.playerPos)<12&&e.push({id:`chest_${i.data.id}`,pos:i.mesh.position.clone().add(new O(0,1.3,0)),text:`💎 ${i.data.label}`,cls:"world-label sign"});for(const i of this.resourceMeshes)!i.data.gathered&&i.mesh.position.distanceTo(this.playerPos)<12&&e.push({id:`res_${i.data.id}`,pos:i.mesh.position.clone().add(new O(0,1.35,0)),text:`⛏️ ${i.data.label}`,cls:"world-label sign"});const n=["hud-top-left","hud-top-right","hud-bottom-dock","toast-container","touch-joystick","touch-actions"].map(i=>document.getElementById(i)).filter(i=>{if(!i||i.classList.contains("hidden"))return!1;const a=i.getBoundingClientRect();return a.width>0&&a.height>0}).map(i=>{const a=i.getBoundingClientRect();return{l:a.left-8,r:a.right+8,t:a.top-8,b:a.bottom+8}});for(const i of e){const a=i.pos.clone().project(this.camera);if(a.z>1)continue;const o=Math.round((a.x*.5+.5)*window.innerWidth),r=Math.round((-a.y*.5+.5)*window.innerHeight);if(o<20||o>window.innerWidth-20||r<20||r>window.innerHeight-20)continue;let l=this.labelPool.get(i.id);l||(l=document.createElement("div"),l.className=i.cls,l.textContent=i.text,this.worldLabelsEl.appendChild(l),this.labelPool.set(i.id,l));const c=Math.max(55,i.text.length*6.5),d=o-c,h=o+c,u=r-26,f=r;if(n.some(_=>h>_.l&&d<_.r&&f>_.t&&u<_.b)){l.style.display="none";continue}t.add(i.id),l.style.display="block",l.style.transform=`translate3d(${o}px, ${r}px, 0) translate(-50%, -100%)`}for(const[i,a]of this.labelPool.entries())t.has(i)||(a.style.display="none")}updateWeather(t,e,n){const i=e!=="town"&&this.state.weatherState!=="clear",a=e==="frost"||e==="volcano"||n||i,o=n?10416383:e==="volcano"?16742178:this.state.weatherState==="storm"?8308991:this.state.weatherState==="mist"?14477299:16777215;for(const r of this.weatherParticles)if(r.mesh.visible=a,!!a){if(r.mesh.material.color.setHex(o),e==="volcano"||n)r.oy+=r.speed*t,r.oy>14&&(r.oy=0);else{const l=this.state.weatherState==="storm"?2.6:1;r.oy-=r.speed*l*t,r.oy<0&&(r.oy=14)}r.mesh.position.set(this.playerPos.x+r.ox,this.playerPos.y-2+r.oy,this.playerPos.z+r.oz)}}updateRoamingMonsters(t,e){var n;this.encounterGrace>0&&(this.encounterGrace-=t);for(const i of this.roamingMonsters){if(!i.alive){i.respawnTimer-=t,i.respawnTimer<=0&&(i.alive=!0,i.mesh.visible=!0,i.mesh.position.set(i.homeX,this.world.getSurfaceY(i.homeX,i.homeZ),i.homeZ));continue}const a=i.mesh.position.distanceTo(this.playerPos);a<8&&this.encounterGrace<=0?i.dirAngle=Math.atan2(this.playerPos.x-i.mesh.position.x,this.playerPos.z-i.mesh.position.z):Math.random()<t*.7&&(i.dirAngle+=(Math.random()-.5)*2);const o=a<7.5?2.1:1.2,r=i.mesh.position.x+Math.sin(i.dirAngle)*o*t,l=i.mesh.position.z+Math.cos(i.dirAngle)*o*t;if(Math.hypot(r-i.homeX,l-i.homeZ)<10&&Fi(Math.round(r),Math.round(l))===i.biome){const c=this.world.getSurfaceY(Math.round(r),Math.round(l)),d=this.world.getBlock(Math.round(r),c-1,Math.round(l)),h=i.biome==="labyrinth"&&this.world.isSolid(Math.round(r),13,Math.round(l));d!==G.LAVA&&!h?(i.mesh.position.set(r,i.biome==="underwater"?Math.min(Oi-2,c):c,l),i.mesh.rotation.y=i.dirAngle):i.dirAngle+=Math.PI}else i.dirAngle+=Math.PI*.75;if(fi(i.mesh,e,6,!0),a<1.3&&this.encounterGrace<=0&&!this.menuUI.isOpen()){i.alive=!1,i.mesh.visible=!1,i.respawnTimer=18;const c=Ze[i.biome].monsters,d=((n=this.state.party[0])==null?void 0:n.level)||1,h=this.state.party.length>=2&&d>=2&&Math.random()<.45?2:1,u=[i.monsterId];for(let f=1;f<h;f++)u.push(c[Math.floor(Math.random()*c.length)]);this.launchBattle({monsterIds:u,biomeId:i.biome});break}}for(const i of this.npcMeshes)i.mesh.position.distanceTo(this.playerPos)<10&&i.mesh.lookAt(this.playerPos.x,i.mesh.position.y,this.playerPos.z)}loop(t){if(requestAnimationFrame(i=>this.loop(i)),this.contextLost)return;const e=Math.min(.05,Math.max(.001,(t-this.lastTime)/1e3));this.lastTime=t;const n=t/1e3;if(!this.running){const i=n*.14;this.camera.position.set(Math.sin(i)*28,24,Math.cos(i)*28),this.camera.lookAt(0,12,0),this.renderer.render(this.scene,this.camera);return}this.battle.active?this.battle.update(e,n):this.menuUI.isOpen()||(this.updatePlayer(e,n),this.updateRoamingMonsters(e,n)),this.renderer.render(this.scene,this.camera)}}window.addEventListener("DOMContentLoaded",()=>{new Qp});
