(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=t(i);fetch(i.href,r)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const na="174",dl=0,Ea=1,ul=2,To=1,fl=2,hn=3,Rn=0,It=1,Jt=2,wn=0,fi=1,ba=2,Ta=3,wa=4,pl=5,Hn=100,ml=101,gl=102,_l=103,xl=104,vl=200,yl=201,Ml=202,Sl=203,pr=204,mr=205,El=206,bl=207,Tl=208,wl=209,Al=210,Rl=211,Cl=212,Pl=213,Ll=214,gr=0,_r=1,xr=2,gi=3,vr=4,yr=5,Mr=6,Sr=7,ia=0,Il=1,Dl=2,An=0,Ul=1,Nl=2,Ol=3,Fl=4,Bl=5,kl=6,zl=7,wo=300,_i=301,xi=302,Er=303,br=304,Ps=306,Tr=1e3,Vn=1001,wr=1002,Ft=1003,Hl=1004,qi=1005,en=1006,Fs=1007,Wn=1008,gn=1009,Ao=1010,Ro=1011,Fi=1012,sa=1013,$n=1014,dn=1015,Bi=1016,ra=1017,aa=1018,vi=1020,Co=35902,Po=1021,Lo=1022,jt=1023,Io=1024,Do=1025,pi=1026,yi=1027,Uo=1028,oa=1029,No=1030,la=1031,ca=1033,ms=33776,gs=33777,_s=33778,xs=33779,Ar=35840,Rr=35841,Cr=35842,Pr=35843,Lr=36196,Ir=37492,Dr=37496,Ur=37808,Nr=37809,Or=37810,Fr=37811,Br=37812,kr=37813,zr=37814,Hr=37815,Gr=37816,Vr=37817,Wr=37818,qr=37819,$r=37820,Xr=37821,vs=36492,Yr=36494,Kr=36495,Oo=36283,jr=36284,Zr=36285,Jr=36286,Gl=3200,Vl=3201,Fo=0,Wl=1,Tn="",Ot="srgb",Mi="srgb-linear",Es="linear",tt="srgb",Kn=7680,Aa=519,ql=512,$l=513,Xl=514,Bo=515,Yl=516,Kl=517,jl=518,Zl=519,Ra=35044,Ca="300 es",un=2e3,bs=2001;class Ei{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const i=n[e];if(i!==void 0){const r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}}const St=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Bs=Math.PI/180,Qr=180/Math.PI;function ki(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(St[s&255]+St[s>>8&255]+St[s>>16&255]+St[s>>24&255]+"-"+St[e&255]+St[e>>8&255]+"-"+St[e>>16&15|64]+St[e>>24&255]+"-"+St[t&63|128]+St[t>>8&255]+"-"+St[t>>16&255]+St[t>>24&255]+St[n&255]+St[n>>8&255]+St[n>>16&255]+St[n>>24&255]).toLowerCase()}function ze(s,e,t){return Math.max(e,Math.min(t,s))}function Jl(s,e){return(s%e+e)%e}function ks(s,e,t){return(1-t)*s+t*e}function wi(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Lt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}class Ze{constructor(e=0,t=0){Ze.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ze(this.x,e.x,t.x),this.y=ze(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ze(this.x,e,t),this.y=ze(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*i+e.x,this.y=r*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ue{constructor(e,t,n,i,r,a,o,l,c){Ue.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c)}set(e,t,n,i,r,a,o,l,c){const h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],p=n[5],g=n[8],_=i[0],m=i[3],f=i[6],T=i[1],b=i[4],S=i[7],D=i[2],w=i[5],R=i[8];return r[0]=a*_+o*T+l*D,r[3]=a*m+o*b+l*w,r[6]=a*f+o*S+l*R,r[1]=c*_+h*T+d*D,r[4]=c*m+h*b+d*w,r[7]=c*f+h*S+d*R,r[2]=u*_+p*T+g*D,r[5]=u*m+p*b+g*w,r[8]=u*f+p*S+g*R,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*a-o*c,u=o*l-h*r,p=c*r-a*l,g=t*d+n*u+i*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return e[0]=d*_,e[1]=(i*c-h*n)*_,e[2]=(o*n-i*a)*_,e[3]=u*_,e[4]=(h*t-i*l)*_,e[5]=(i*r-o*t)*_,e[6]=p*_,e[7]=(n*l-c*t)*_,e[8]=(a*t-n*r)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-i*c,i*l,-i*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(zs.makeScale(e,t)),this}rotate(e){return this.premultiply(zs.makeRotation(-e)),this}translate(e,t){return this.premultiply(zs.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const zs=new Ue;function ko(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Ts(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Ql(){const s=Ts("canvas");return s.style.display="block",s}const Pa={};function Bn(s){s in Pa||(Pa[s]=!0,console.warn(s))}function ec(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function tc(s){const e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function nc(s){const e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const La=new Ue().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ia=new Ue().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ic(){const s={enabled:!0,workingColorSpace:Mi,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===tt&&(i.r=pn(i.r),i.g=pn(i.g),i.b=pn(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===tt&&(i.r=mi(i.r),i.g=mi(i.g),i.b=mi(i.b))),i},fromWorkingColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},toWorkingColorSpace:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Tn?Es:this.spaces[i].transfer},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Mi]:{primaries:e,whitePoint:n,transfer:Es,toXYZ:La,fromXYZ:Ia,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ot},outputColorSpaceConfig:{drawingBufferColorSpace:Ot}},[Ot]:{primaries:e,whitePoint:n,transfer:tt,toXYZ:La,fromXYZ:Ia,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ot}}}),s}const Ye=ic();function pn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function mi(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let jn;class sc{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{jn===void 0&&(jn=Ts("canvas")),jn.width=e.width,jn.height=e.height;const n=jn.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=jn}return t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Ts("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=pn(r[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(pn(t[n]/255)*255):t[n]=pn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let rc=0;class ha{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:rc++}),this.uuid=ki(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(Hs(i[a].image)):r.push(Hs(i[a]))}else r=Hs(i);n.url=r}return t||(e.images[this.uuid]=n),n}}function Hs(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?sc.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let ac=0;class Ct extends Ei{constructor(e=Ct.DEFAULT_IMAGE,t=Ct.DEFAULT_MAPPING,n=Vn,i=Vn,r=en,a=Wn,o=jt,l=gn,c=Ct.DEFAULT_ANISOTROPY,h=Tn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ac++}),this.uuid=ki(),this.name="",this.source=new ha(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ze(0,0),this.repeat=new Ze(1,1),this.center=new Ze(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ue,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==wo)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Tr:e.x=e.x-Math.floor(e.x);break;case Vn:e.x=e.x<0?0:1;break;case wr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Tr:e.y=e.y-Math.floor(e.y);break;case Vn:e.y=e.y<0?0:1;break;case wr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Ct.DEFAULT_IMAGE=null;Ct.DEFAULT_MAPPING=wo;Ct.DEFAULT_ANISOTROPY=1;class ct{constructor(e=0,t=0,n=0,i=1){ct.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r;const l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],p=l[5],g=l[9],_=l[2],m=l[6],f=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const b=(c+1)/2,S=(p+1)/2,D=(f+1)/2,w=(h+u)/4,R=(d+_)/4,P=(g+m)/4;return b>S&&b>D?b<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(b),i=w/n,r=R/n):S>D?S<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(S),n=w/i,r=P/i):D<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(D),n=R/r,i=P/r),this.set(n,i,r,t),this}let T=Math.sqrt((m-g)*(m-g)+(d-_)*(d-_)+(u-h)*(u-h));return Math.abs(T)<.001&&(T=1),this.x=(m-g)/T,this.y=(d-_)/T,this.z=(u-h)/T,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ze(this.x,e.x,t.x),this.y=ze(this.y,e.y,t.y),this.z=ze(this.z,e.z,t.z),this.w=ze(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ze(this.x,e,t),this.y=ze(this.y,e,t),this.z=ze(this.z,e,t),this.w=ze(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class oc extends Ei{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new ct(0,0,e,t),this.scissorTest=!1,this.viewport=new ct(0,0,e,t);const i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:en,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Ct(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const i=Object.assign({},e.textures[t].image);this.textures[t].source=new ha(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Xn extends oc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class zo extends Ct{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Ft,this.minFilter=Ft,this.wrapR=Vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class lc extends Ct{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Ft,this.minFilter=Ft,this.wrapR=Vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class zi{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],d=n[i+3];const u=r[a+0],p=r[a+1],g=r[a+2],_=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d;return}if(o===1){e[t+0]=u,e[t+1]=p,e[t+2]=g,e[t+3]=_;return}if(d!==_||l!==u||c!==p||h!==g){let m=1-o;const f=l*u+c*p+h*g+d*_,T=f>=0?1:-1,b=1-f*f;if(b>Number.EPSILON){const D=Math.sqrt(b),w=Math.atan2(D,f*T);m=Math.sin(m*w)/D,o=Math.sin(o*w)/D}const S=o*T;if(l=l*m+u*S,c=c*m+p*S,h=h*m+g*S,d=d*m+_*S,m===1-o){const D=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=D,c*=D,h*=D,d*=D}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,i,r,a){const o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],d=r[a],u=r[a+1],p=r[a+2],g=r[a+3];return e[t]=o*g+h*d+l*p-c*u,e[t+1]=l*g+h*u+c*d-o*p,e[t+2]=c*g+h*p+o*u-l*d,e[t+3]=h*g-o*d-l*u-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),d=o(r/2),u=l(n/2),p=l(i/2),g=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*p*g,this._y=c*p*d-u*h*g,this._z=c*h*g+u*p*d,this._w=c*h*d-u*p*g;break;case"YXZ":this._x=u*h*d+c*p*g,this._y=c*p*d-u*h*g,this._z=c*h*g-u*p*d,this._w=c*h*d+u*p*g;break;case"ZXY":this._x=u*h*d-c*p*g,this._y=c*p*d+u*h*g,this._z=c*h*g+u*p*d,this._w=c*h*d-u*p*g;break;case"ZYX":this._x=u*h*d-c*p*g,this._y=c*p*d+u*h*g,this._z=c*h*g-u*p*d,this._w=c*h*d+u*p*g;break;case"YZX":this._x=u*h*d+c*p*g,this._y=c*p*d+u*h*g,this._z=c*h*g-u*p*d,this._w=c*h*d-u*p*g;break;case"XZY":this._x=u*h*d-c*p*g,this._y=c*p*d-u*h*g,this._z=c*h*g+u*p*d,this._w=c*h*d+u*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=n+o+d;if(u>0){const p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-i)*p}else if(n>o&&n>d){const p=2*Math.sqrt(1+n-o-d);this._w=(h-l)/p,this._x=.25*p,this._y=(i+a)/p,this._z=(r+c)/p}else if(o>d){const p=2*Math.sqrt(1+o-n-d);this._w=(r-c)/p,this._x=(i+a)/p,this._y=.25*p,this._z=(l+h)/p}else{const p=2*Math.sqrt(1+d-n-o);this._w=(a-i)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ze(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,i=this._y,r=this._z,a=this._w;let o=a*e._w+n*e._x+i*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=i,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const p=1-t;return this._w=p*a+t*this._w,this._x=p*n+t*this._x,this._y=p*i+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),d=Math.sin((1-t)*h)/c,u=Math.sin(t*h)/c;return this._w=a*d+this._w*u,this._x=n*d+this._x*u,this._y=i*d+this._y*u,this._z=r*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class O{constructor(e=0,t=0,n=0){O.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Da.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Da.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*i-o*n),h=2*(o*t-r*i),d=2*(r*n-a*t);return this.x=t+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=i+l*d+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ze(this.x,e.x,t.x),this.y=ze(this.y,e.y,t.y),this.z=ze(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ze(this.x,e,t),this.y=ze(this.y,e,t),this.z=ze(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Gs.copy(this).projectOnVector(e),this.sub(Gs)}reflect(e){return this.sub(Gs.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Gs=new O,Da=new zi;class Hi{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(qt.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(qt.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=qt.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,qt):qt.fromBufferAttribute(r,a),qt.applyMatrix4(e.matrixWorld),this.expandByPoint(qt);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),$i.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),$i.copy(n.boundingBox)),$i.applyMatrix4(e.matrixWorld),this.union($i)}const i=e.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,qt),qt.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ai),Xi.subVectors(this.max,Ai),Zn.subVectors(e.a,Ai),Jn.subVectors(e.b,Ai),Qn.subVectors(e.c,Ai),vn.subVectors(Jn,Zn),yn.subVectors(Qn,Jn),In.subVectors(Zn,Qn);let t=[0,-vn.z,vn.y,0,-yn.z,yn.y,0,-In.z,In.y,vn.z,0,-vn.x,yn.z,0,-yn.x,In.z,0,-In.x,-vn.y,vn.x,0,-yn.y,yn.x,0,-In.y,In.x,0];return!Vs(t,Zn,Jn,Qn,Xi)||(t=[1,0,0,0,1,0,0,0,1],!Vs(t,Zn,Jn,Qn,Xi))?!1:(Yi.crossVectors(vn,yn),t=[Yi.x,Yi.y,Yi.z],Vs(t,Zn,Jn,Qn,Xi))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,qt).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(qt).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(rn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),rn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),rn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),rn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),rn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),rn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),rn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),rn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(rn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const rn=[new O,new O,new O,new O,new O,new O,new O,new O],qt=new O,$i=new Hi,Zn=new O,Jn=new O,Qn=new O,vn=new O,yn=new O,In=new O,Ai=new O,Xi=new O,Yi=new O,Dn=new O;function Vs(s,e,t,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){Dn.fromArray(s,r);const o=i.x*Math.abs(Dn.x)+i.y*Math.abs(Dn.y)+i.z*Math.abs(Dn.z),l=e.dot(Dn),c=t.dot(Dn),h=n.dot(Dn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const cc=new Hi,Ri=new O,Ws=new O;class da{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):cc.setFromPoints(e).getCenter(n);let i=0;for(let r=0,a=e.length;r<a;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ri.subVectors(e,this.center);const t=Ri.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Ri,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ws.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ri.copy(e.center).add(Ws)),this.expandByPoint(Ri.copy(e.center).sub(Ws))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const an=new O,qs=new O,Ki=new O,Mn=new O,$s=new O,ji=new O,Xs=new O;class hc{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,an)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=an.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(an.copy(this.origin).addScaledVector(this.direction,t),an.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){qs.copy(e).add(t).multiplyScalar(.5),Ki.copy(t).sub(e).normalize(),Mn.copy(this.origin).sub(qs);const r=e.distanceTo(t)*.5,a=-this.direction.dot(Ki),o=Mn.dot(this.direction),l=-Mn.dot(Ki),c=Mn.lengthSq(),h=Math.abs(1-a*a);let d,u,p,g;if(h>0)if(d=a*l-o,u=a*o-l,g=r*h,d>=0)if(u>=-g)if(u<=g){const _=1/h;d*=_,u*=_,p=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),p=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-r,-l),r),p=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),p=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(qs).addScaledVector(Ki,u),p}intersectSphere(e,t){an.subVectors(e.center,this.origin);const n=an.dot(this.direction),i=an.dot(an)-n*n,r=e.radius*e.radius;if(i>r)return null;const a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,i=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,i=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),d>=0?(o=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,an)!==null}intersectTriangle(e,t,n,i,r){$s.subVectors(t,e),ji.subVectors(n,e),Xs.crossVectors($s,ji);let a=this.direction.dot(Xs),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Mn.subVectors(this.origin,e);const l=o*this.direction.dot(ji.crossVectors(Mn,ji));if(l<0)return null;const c=o*this.direction.dot($s.cross(Mn));if(c<0||l+c>a)return null;const h=-o*Mn.dot(Xs);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ht{constructor(e,t,n,i,r,a,o,l,c,h,d,u,p,g,_,m){ht.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c,h,d,u,p,g,_,m)}set(e,t,n,i,r,a,o,l,c,h,d,u,p,g,_,m){const f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=i,f[1]=r,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=h,f[10]=d,f[14]=u,f[3]=p,f[7]=g,f[11]=_,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ht().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,i=1/ei.setFromMatrixColumn(e,0).length(),r=1/ei.setFromMatrixColumn(e,1).length(),a=1/ei.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){const u=a*h,p=a*d,g=o*h,_=o*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=p+g*c,t[5]=u-_*c,t[9]=-o*l,t[2]=_-u*c,t[6]=g+p*c,t[10]=a*l}else if(e.order==="YXZ"){const u=l*h,p=l*d,g=c*h,_=c*d;t[0]=u+_*o,t[4]=g*o-p,t[8]=a*c,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=p*o-g,t[6]=_+u*o,t[10]=a*l}else if(e.order==="ZXY"){const u=l*h,p=l*d,g=c*h,_=c*d;t[0]=u-_*o,t[4]=-a*d,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*h,t[9]=_-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const u=a*h,p=a*d,g=o*h,_=o*d;t[0]=l*h,t[4]=g*c-p,t[8]=u*c+_,t[1]=l*d,t[5]=_*c+u,t[9]=p*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const u=a*l,p=a*c,g=o*l,_=o*c;t[0]=l*h,t[4]=_-u*d,t[8]=g*d+p,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*d+g,t[10]=u-_*d}else if(e.order==="XZY"){const u=a*l,p=a*c,g=o*l,_=o*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+_,t[5]=a*h,t[9]=p*d-g,t[2]=g*d-p,t[6]=o*h,t[10]=_*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(dc,e,uc)}lookAt(e,t,n){const i=this.elements;return Ut.subVectors(e,t),Ut.lengthSq()===0&&(Ut.z=1),Ut.normalize(),Sn.crossVectors(n,Ut),Sn.lengthSq()===0&&(Math.abs(n.z)===1?Ut.x+=1e-4:Ut.z+=1e-4,Ut.normalize(),Sn.crossVectors(n,Ut)),Sn.normalize(),Zi.crossVectors(Ut,Sn),i[0]=Sn.x,i[4]=Zi.x,i[8]=Ut.x,i[1]=Sn.y,i[5]=Zi.y,i[9]=Ut.y,i[2]=Sn.z,i[6]=Zi.z,i[10]=Ut.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],p=n[13],g=n[2],_=n[6],m=n[10],f=n[14],T=n[3],b=n[7],S=n[11],D=n[15],w=i[0],R=i[4],P=i[8],M=i[12],v=i[1],A=i[5],G=i[9],N=i[13],X=i[2],K=i[6],$=i[10],V=i[14],z=i[3],ie=i[7],se=i[11],_e=i[15];return r[0]=a*w+o*v+l*X+c*z,r[4]=a*R+o*A+l*K+c*ie,r[8]=a*P+o*G+l*$+c*se,r[12]=a*M+o*N+l*V+c*_e,r[1]=h*w+d*v+u*X+p*z,r[5]=h*R+d*A+u*K+p*ie,r[9]=h*P+d*G+u*$+p*se,r[13]=h*M+d*N+u*V+p*_e,r[2]=g*w+_*v+m*X+f*z,r[6]=g*R+_*A+m*K+f*ie,r[10]=g*P+_*G+m*$+f*se,r[14]=g*M+_*N+m*V+f*_e,r[3]=T*w+b*v+S*X+D*z,r[7]=T*R+b*A+S*K+D*ie,r[11]=T*P+b*G+S*$+D*se,r[15]=T*M+b*N+S*V+D*_e,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],p=e[14],g=e[3],_=e[7],m=e[11],f=e[15];return g*(+r*l*d-i*c*d-r*o*u+n*c*u+i*o*p-n*l*p)+_*(+t*l*p-t*c*u+r*a*u-i*a*p+i*c*h-r*l*h)+m*(+t*c*d-t*o*p-r*a*d+n*a*p+r*o*h-n*c*h)+f*(-i*o*h-t*l*d+t*o*u+i*a*d-n*a*u+n*l*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],p=e[11],g=e[12],_=e[13],m=e[14],f=e[15],T=d*m*c-_*u*c+_*l*p-o*m*p-d*l*f+o*u*f,b=g*u*c-h*m*c-g*l*p+a*m*p+h*l*f-a*u*f,S=h*_*c-g*d*c+g*o*p-a*_*p-h*o*f+a*d*f,D=g*d*l-h*_*l-g*o*u+a*_*u+h*o*m-a*d*m,w=t*T+n*b+i*S+r*D;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/w;return e[0]=T*R,e[1]=(_*u*r-d*m*r-_*i*p+n*m*p+d*i*f-n*u*f)*R,e[2]=(o*m*r-_*l*r+_*i*c-n*m*c-o*i*f+n*l*f)*R,e[3]=(d*l*r-o*u*r-d*i*c+n*u*c+o*i*p-n*l*p)*R,e[4]=b*R,e[5]=(h*m*r-g*u*r+g*i*p-t*m*p-h*i*f+t*u*f)*R,e[6]=(g*l*r-a*m*r-g*i*c+t*m*c+a*i*f-t*l*f)*R,e[7]=(a*u*r-h*l*r+h*i*c-t*u*c-a*i*p+t*l*p)*R,e[8]=S*R,e[9]=(g*d*r-h*_*r-g*n*p+t*_*p+h*n*f-t*d*f)*R,e[10]=(a*_*r-g*o*r+g*n*c-t*_*c-a*n*f+t*o*f)*R,e[11]=(h*o*r-a*d*r-h*n*c+t*d*c+a*n*p-t*o*p)*R,e[12]=D*R,e[13]=(h*_*i-g*d*i+g*n*u-t*_*u-h*n*m+t*d*m)*R,e[14]=(g*o*i-a*_*i-g*n*l+t*_*l+a*n*m-t*o*m)*R,e[15]=(a*d*i-h*o*i+h*n*l-t*d*l-a*n*u+t*o*u)*R,this}scale(e){const t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,a){return this.set(1,n,r,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,d=o+o,u=r*c,p=r*h,g=r*d,_=a*h,m=a*d,f=o*d,T=l*c,b=l*h,S=l*d,D=n.x,w=n.y,R=n.z;return i[0]=(1-(_+f))*D,i[1]=(p+S)*D,i[2]=(g-b)*D,i[3]=0,i[4]=(p-S)*w,i[5]=(1-(u+f))*w,i[6]=(m+T)*w,i[7]=0,i[8]=(g+b)*R,i[9]=(m-T)*R,i[10]=(1-(u+_))*R,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;let r=ei.set(i[0],i[1],i[2]).length();const a=ei.set(i[4],i[5],i[6]).length(),o=ei.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],$t.copy(this);const c=1/r,h=1/a,d=1/o;return $t.elements[0]*=c,$t.elements[1]*=c,$t.elements[2]*=c,$t.elements[4]*=h,$t.elements[5]*=h,$t.elements[6]*=h,$t.elements[8]*=d,$t.elements[9]*=d,$t.elements[10]*=d,t.setFromRotationMatrix($t),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,i,r,a,o=un){const l=this.elements,c=2*r/(t-e),h=2*r/(n-i),d=(t+e)/(t-e),u=(n+i)/(n-i);let p,g;if(o===un)p=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===bs)p=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,a,o=un){const l=this.elements,c=1/(t-e),h=1/(n-i),d=1/(a-r),u=(t+e)*c,p=(n+i)*h;let g,_;if(o===un)g=(a+r)*d,_=-2*d;else if(o===bs)g=r*d,_=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const ei=new O,$t=new ht,dc=new O(0,0,0),uc=new O(1,1,1),Sn=new O,Zi=new O,Ut=new O,Ua=new ht,Na=new zi;class nn{constructor(e=0,t=0,n=0,i=nn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],d=i[2],u=i[6],p=i[10];switch(t){case"XYZ":this._y=Math.asin(ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ze(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ze(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ze(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ze(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-ze(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ua.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ua,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Na.setFromEuler(this),this.setFromQuaternion(Na,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}nn.DEFAULT_ORDER="XYZ";class Ho{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let fc=0;const Oa=new O,ti=new zi,on=new ht,Ji=new O,Ci=new O,pc=new O,mc=new zi,Fa=new O(1,0,0),Ba=new O(0,1,0),ka=new O(0,0,1),za={type:"added"},gc={type:"removed"},ni={type:"childadded",child:null},Ys={type:"childremoved",child:null};class yt extends Ei{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:fc++}),this.uuid=ki(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=yt.DEFAULT_UP.clone();const e=new O,t=new nn,n=new zi,i=new O(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ht},normalMatrix:{value:new Ue}}),this.matrix=new ht,this.matrixWorld=new ht,this.matrixAutoUpdate=yt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=yt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ho,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ti.setFromAxisAngle(e,t),this.quaternion.multiply(ti),this}rotateOnWorldAxis(e,t){return ti.setFromAxisAngle(e,t),this.quaternion.premultiply(ti),this}rotateX(e){return this.rotateOnAxis(Fa,e)}rotateY(e){return this.rotateOnAxis(Ba,e)}rotateZ(e){return this.rotateOnAxis(ka,e)}translateOnAxis(e,t){return Oa.copy(e).applyQuaternion(this.quaternion),this.position.add(Oa.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Fa,e)}translateY(e){return this.translateOnAxis(Ba,e)}translateZ(e){return this.translateOnAxis(ka,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(on.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ji.copy(e):Ji.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Ci.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?on.lookAt(Ci,Ji,this.up):on.lookAt(Ji,Ci,this.up),this.quaternion.setFromRotationMatrix(on),i&&(on.extractRotation(i.matrixWorld),ti.setFromRotationMatrix(on),this.quaternion.premultiply(ti.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(za),ni.child=e,this.dispatchEvent(ni),ni.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(gc),Ys.child=e,this.dispatchEvent(Ys),Ys.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),on.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),on.multiply(e.parent.matrixWorld)),e.applyMatrix4(on),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(za),ni.child=e,this.dispatchEvent(ni),ni.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ci,e,pc),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ci,mc,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));i.material=o}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];i.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),d=a(e.shapes),u=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=i,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}}yt.DEFAULT_UP=new O(0,1,0);yt.DEFAULT_MATRIX_AUTO_UPDATE=!0;yt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Xt=new O,ln=new O,Ks=new O,cn=new O,ii=new O,si=new O,Ha=new O,js=new O,Zs=new O,Js=new O,Qs=new ct,er=new ct,tr=new ct;class Kt{constructor(e=new O,t=new O,n=new O){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Xt.subVectors(e,t),i.cross(Xt);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){Xt.subVectors(i,t),ln.subVectors(n,t),Ks.subVectors(e,t);const a=Xt.dot(Xt),o=Xt.dot(ln),l=Xt.dot(Ks),c=ln.dot(ln),h=ln.dot(Ks),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;const u=1/d,p=(c*l-o*h)*u,g=(a*h-o*l)*u;return r.set(1-p-g,g,p)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,cn)===null?!1:cn.x>=0&&cn.y>=0&&cn.x+cn.y<=1}static getInterpolation(e,t,n,i,r,a,o,l){return this.getBarycoord(e,t,n,i,cn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,cn.x),l.addScaledVector(a,cn.y),l.addScaledVector(o,cn.z),l)}static getInterpolatedAttribute(e,t,n,i,r,a){return Qs.setScalar(0),er.setScalar(0),tr.setScalar(0),Qs.fromBufferAttribute(e,t),er.fromBufferAttribute(e,n),tr.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(Qs,r.x),a.addScaledVector(er,r.y),a.addScaledVector(tr,r.z),a}static isFrontFacing(e,t,n,i){return Xt.subVectors(n,t),ln.subVectors(e,t),Xt.cross(ln).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Xt.subVectors(this.c,this.b),ln.subVectors(this.a,this.b),Xt.cross(ln).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Kt.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Kt.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return Kt.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return Kt.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Kt.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,r=this.c;let a,o;ii.subVectors(i,n),si.subVectors(r,n),js.subVectors(e,n);const l=ii.dot(js),c=si.dot(js);if(l<=0&&c<=0)return t.copy(n);Zs.subVectors(e,i);const h=ii.dot(Zs),d=si.dot(Zs);if(h>=0&&d<=h)return t.copy(i);const u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(ii,a);Js.subVectors(e,r);const p=ii.dot(Js),g=si.dot(Js);if(g>=0&&p<=g)return t.copy(r);const _=p*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(si,o);const m=h*g-p*d;if(m<=0&&d-h>=0&&p-g>=0)return Ha.subVectors(r,i),o=(d-h)/(d-h+(p-g)),t.copy(i).addScaledVector(Ha,o);const f=1/(m+_+u);return a=_*f,o=u*f,t.copy(n).addScaledVector(ii,a).addScaledVector(si,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Go={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},En={h:0,s:0,l:0},Qi={h:0,s:0,l:0};function nr(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class ke{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ot){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ye.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=Ye.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ye.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=Ye.workingColorSpace){if(e=Jl(e,1),t=ze(t,0,1),n=ze(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=nr(a,r,e+1/3),this.g=nr(a,r,e),this.b=nr(a,r,e-1/3)}return Ye.toWorkingColorSpace(this,i),this}setStyle(e,t=Ot){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ot){const n=Go[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=pn(e.r),this.g=pn(e.g),this.b=pn(e.b),this}copyLinearToSRGB(e){return this.r=mi(e.r),this.g=mi(e.g),this.b=mi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ot){return Ye.fromWorkingColorSpace(Et.copy(this),e),Math.round(ze(Et.r*255,0,255))*65536+Math.round(ze(Et.g*255,0,255))*256+Math.round(ze(Et.b*255,0,255))}getHexString(e=Ot){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ye.workingColorSpace){Ye.fromWorkingColorSpace(Et.copy(this),t);const n=Et.r,i=Et.g,r=Et.b,a=Math.max(n,i,r),o=Math.min(n,i,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(i-r)/d+(i<r?6:0);break;case i:l=(r-n)/d+2;break;case r:l=(n-i)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Ye.workingColorSpace){return Ye.fromWorkingColorSpace(Et.copy(this),t),e.r=Et.r,e.g=Et.g,e.b=Et.b,e}getStyle(e=Ot){Ye.fromWorkingColorSpace(Et.copy(this),e);const t=Et.r,n=Et.g,i=Et.b;return e!==Ot?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(En),this.setHSL(En.h+e,En.s+t,En.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(En),e.getHSL(Qi);const n=ks(En.h,Qi.h,t),i=ks(En.s,Qi.s,t),r=ks(En.l,Qi.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Et=new ke;ke.NAMES=Go;let _c=0;class Gi extends Ei{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:_c++}),this.uuid=ki(),this.name="",this.type="Material",this.blending=fi,this.side=Rn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=pr,this.blendDst=mr,this.blendEquation=Hn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ke(0,0,0),this.blendAlpha=0,this.depthFunc=gi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Aa,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Kn,this.stencilZFail=Kn,this.stencilZPass=Kn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==fi&&(n.blending=this.blending),this.side!==Rn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==pr&&(n.blendSrc=this.blendSrc),this.blendDst!==mr&&(n.blendDst=this.blendDst),this.blendEquation!==Hn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==gi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Aa&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Kn&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Kn&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Kn&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=i(e.textures),a=i(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Ls extends Gi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new nn,this.combine=ia,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const ut=new O,es=new Ze;let xc=0;class tn{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:xc++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ra,this.updateRanges=[],this.gpuType=dn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)es.fromBufferAttribute(this,t),es.applyMatrix3(e),this.setXY(t,es.x,es.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ut.fromBufferAttribute(this,t),ut.applyMatrix3(e),this.setXYZ(t,ut.x,ut.y,ut.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ut.fromBufferAttribute(this,t),ut.applyMatrix4(e),this.setXYZ(t,ut.x,ut.y,ut.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ut.fromBufferAttribute(this,t),ut.applyNormalMatrix(e),this.setXYZ(t,ut.x,ut.y,ut.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ut.fromBufferAttribute(this,t),ut.transformDirection(e),this.setXYZ(t,ut.x,ut.y,ut.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=wi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Lt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=wi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Lt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=wi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Lt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=wi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Lt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=wi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Lt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Lt(t,this.array),n=Lt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=Lt(t,this.array),n=Lt(n,this.array),i=Lt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=Lt(t,this.array),n=Lt(n,this.array),i=Lt(i,this.array),r=Lt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ra&&(e.usage=this.usage),e}}class Vo extends tn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Wo extends tn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class wt extends tn{constructor(e,t,n){super(new Float32Array(e),t,n)}}let vc=0;const Ht=new ht,ir=new yt,ri=new O,Nt=new Hi,Pi=new Hi,gt=new O;class _n extends Ei{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:vc++}),this.uuid=ki(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ko(e)?Wo:Vo)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Ue().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ht.makeRotationFromQuaternion(e),this.applyMatrix4(Ht),this}rotateX(e){return Ht.makeRotationX(e),this.applyMatrix4(Ht),this}rotateY(e){return Ht.makeRotationY(e),this.applyMatrix4(Ht),this}rotateZ(e){return Ht.makeRotationZ(e),this.applyMatrix4(Ht),this}translate(e,t,n){return Ht.makeTranslation(e,t,n),this.applyMatrix4(Ht),this}scale(e,t,n){return Ht.makeScale(e,t,n),this.applyMatrix4(Ht),this}lookAt(e){return ir.lookAt(e),ir.updateMatrix(),this.applyMatrix4(ir.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ri).negate(),this.translate(ri.x,ri.y,ri.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,r=e.length;i<r;i++){const a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new wt(n,3))}else{const n=Math.min(e.length,t.count);for(let i=0;i<n;i++){const r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Hi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const r=t[n];Nt.setFromBufferAttribute(r),this.morphTargetsRelative?(gt.addVectors(this.boundingBox.min,Nt.min),this.boundingBox.expandByPoint(gt),gt.addVectors(this.boundingBox.max,Nt.max),this.boundingBox.expandByPoint(gt)):(this.boundingBox.expandByPoint(Nt.min),this.boundingBox.expandByPoint(Nt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new da);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){const n=this.boundingSphere.center;if(Nt.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];Pi.setFromBufferAttribute(o),this.morphTargetsRelative?(gt.addVectors(Nt.min,Pi.min),Nt.expandByPoint(gt),gt.addVectors(Nt.max,Pi.max),Nt.expandByPoint(gt)):(Nt.expandByPoint(Pi.min),Nt.expandByPoint(Pi.max))}Nt.getCenter(n);let i=0;for(let r=0,a=e.count;r<a;r++)gt.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(gt));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)gt.fromBufferAttribute(o,c),l&&(ri.fromBufferAttribute(e,c),gt.add(ri)),i=Math.max(i,n.distanceToSquared(gt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new tn(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let P=0;P<n.count;P++)o[P]=new O,l[P]=new O;const c=new O,h=new O,d=new O,u=new Ze,p=new Ze,g=new Ze,_=new O,m=new O;function f(P,M,v){c.fromBufferAttribute(n,P),h.fromBufferAttribute(n,M),d.fromBufferAttribute(n,v),u.fromBufferAttribute(r,P),p.fromBufferAttribute(r,M),g.fromBufferAttribute(r,v),h.sub(c),d.sub(c),p.sub(u),g.sub(u);const A=1/(p.x*g.y-g.x*p.y);isFinite(A)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(d,-p.y).multiplyScalar(A),m.copy(d).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(A),o[P].add(_),o[M].add(_),o[v].add(_),l[P].add(m),l[M].add(m),l[v].add(m))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let P=0,M=T.length;P<M;++P){const v=T[P],A=v.start,G=v.count;for(let N=A,X=A+G;N<X;N+=3)f(e.getX(N+0),e.getX(N+1),e.getX(N+2))}const b=new O,S=new O,D=new O,w=new O;function R(P){D.fromBufferAttribute(i,P),w.copy(D);const M=o[P];b.copy(M),b.sub(D.multiplyScalar(D.dot(M))).normalize(),S.crossVectors(w,M);const A=S.dot(l[P])<0?-1:1;a.setXYZW(P,b.x,b.y,b.z,A)}for(let P=0,M=T.length;P<M;++P){const v=T[P],A=v.start,G=v.count;for(let N=A,X=A+G;N<X;N+=3)R(e.getX(N+0)),R(e.getX(N+1)),R(e.getX(N+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new tn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);const i=new O,r=new O,a=new O,o=new O,l=new O,c=new O,h=new O,d=new O;if(e)for(let u=0,p=e.count;u<p;u+=3){const g=e.getX(u+0),_=e.getX(u+1),m=e.getX(u+2);i.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,m),h.subVectors(a,r),d.subVectors(i,r),h.cross(d),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,p=t.count;u<p;u+=3)i.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),d.subVectors(i,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)gt.fromBufferAttribute(e,t),gt.normalize(),e.setXYZ(t,gt.x,gt.y,gt.z)}toNonIndexed(){function e(o,l){const c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h);let p=0,g=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?p=l[_]*o.data.stride+o.offset:p=l[_]*h;for(let f=0;f<h;f++)u[g++]=c[p++]}return new tn(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new _n,n=this.index.array,i=this.attributes;for(const o in i){const l=i[o],c=e(l,n);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){const u=c[h],p=e(u,n);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const i={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){const p=c[d];h.push(p.toJSON(e.data))}h.length>0&&(i[l]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const i=e.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(t))}const r=e.morphAttributes;for(const c in r){const h=[],d=r[c];for(let u=0,p=d.length;u<p;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,h=a.length;c<h;c++){const d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ga=new ht,Un=new hc,ts=new da,Va=new O,ns=new O,is=new O,ss=new O,sr=new O,rs=new O,Wa=new O,as=new O;class Rt extends yt{constructor(e=new _n,t=new Ls){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const o=this.morphTargetInfluences;if(r&&o){rs.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],d=r[l];h!==0&&(sr.fromBufferAttribute(d,e),a?rs.addScaledVector(sr,h):rs.addScaledVector(sr.sub(t),h))}t.add(rs)}return t}raycast(e,t){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ts.copy(n.boundingSphere),ts.applyMatrix4(r),Un.copy(e.ray).recast(e.near),!(ts.containsPoint(Un.origin)===!1&&(Un.intersectSphere(ts,Va)===null||Un.origin.distanceToSquared(Va)>(e.far-e.near)**2))&&(Ga.copy(r).invert(),Un.copy(e.ray).applyMatrix4(Ga),!(n.boundingBox!==null&&Un.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Un)))}_computeIntersections(e,t,n){let i;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=u.length;g<_;g++){const m=u[g],f=a[m.materialIndex],T=Math.max(m.start,p.start),b=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let S=T,D=b;S<D;S+=3){const w=o.getX(S),R=o.getX(S+1),P=o.getX(S+2);i=os(this,f,e,n,c,h,d,w,R,P),i&&(i.faceIndex=Math.floor(S/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{const g=Math.max(0,p.start),_=Math.min(o.count,p.start+p.count);for(let m=g,f=_;m<f;m+=3){const T=o.getX(m),b=o.getX(m+1),S=o.getX(m+2);i=os(this,a,e,n,c,h,d,T,b,S),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=u.length;g<_;g++){const m=u[g],f=a[m.materialIndex],T=Math.max(m.start,p.start),b=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let S=T,D=b;S<D;S+=3){const w=S,R=S+1,P=S+2;i=os(this,f,e,n,c,h,d,w,R,P),i&&(i.faceIndex=Math.floor(S/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{const g=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let m=g,f=_;m<f;m+=3){const T=m,b=m+1,S=m+2;i=os(this,a,e,n,c,h,d,T,b,S),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}}function yc(s,e,t,n,i,r,a,o){let l;if(e.side===It?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,e.side===Rn,o),l===null)return null;as.copy(o),as.applyMatrix4(s.matrixWorld);const c=t.ray.origin.distanceTo(as);return c<t.near||c>t.far?null:{distance:c,point:as.clone(),object:s}}function os(s,e,t,n,i,r,a,o,l,c){s.getVertexPosition(o,ns),s.getVertexPosition(l,is),s.getVertexPosition(c,ss);const h=yc(s,e,t,n,ns,is,ss,Wa);if(h){const d=new O;Kt.getBarycoord(Wa,ns,is,ss,d),i&&(h.uv=Kt.getInterpolatedAttribute(i,o,l,c,d,new Ze)),r&&(h.uv1=Kt.getInterpolatedAttribute(r,o,l,c,d,new Ze)),a&&(h.normal=Kt.getInterpolatedAttribute(a,o,l,c,d,new O),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a:o,b:l,c,normal:new O,materialIndex:0};Kt.getNormal(ns,is,ss,u.normal),h.face=u,h.barycoord=d}return h}class xn extends _n{constructor(e=1,t=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};const o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],d=[];let u=0,p=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,i,a,2),g("x","z","y",1,-1,e,n,-t,i,a,3),g("x","y","z",1,-1,e,t,n,i,r,4),g("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new wt(c,3)),this.setAttribute("normal",new wt(h,3)),this.setAttribute("uv",new wt(d,2));function g(_,m,f,T,b,S,D,w,R,P,M){const v=S/R,A=D/P,G=S/2,N=D/2,X=w/2,K=R+1,$=P+1;let V=0,z=0;const ie=new O;for(let se=0;se<$;se++){const _e=se*A-N;for(let Ie=0;Ie<K;Ie++){const Fe=Ie*v-G;ie[_]=Fe*T,ie[m]=_e*b,ie[f]=X,c.push(ie.x,ie.y,ie.z),ie[_]=0,ie[m]=0,ie[f]=w>0?1:-1,h.push(ie.x,ie.y,ie.z),d.push(Ie/R),d.push(1-se/P),V+=1}}for(let se=0;se<P;se++)for(let _e=0;_e<R;_e++){const Ie=u+_e+K*se,Fe=u+_e+K*(se+1),Y=u+(_e+1)+K*(se+1),te=u+(_e+1)+K*se;l.push(Ie,Fe,te),l.push(Fe,Y,te),z+=6}o.addGroup(p,z,M),p+=z,u+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new xn(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Si(s){const e={};for(const t in s){e[t]={};for(const n in s[t]){const i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Tt(s){const e={};for(let t=0;t<s.length;t++){const n=Si(s[t]);for(const i in n)e[i]=n[i]}return e}function Mc(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function qo(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ye.workingColorSpace}const Sc={clone:Si,merge:Tt};var Ec=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,bc=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Cn extends Gi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ec,this.fragmentShader=bc,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Si(e.uniforms),this.uniformsGroups=Mc(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class $o extends yt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ht,this.projectionMatrix=new ht,this.projectionMatrixInverse=new ht,this.coordinateSystem=un}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const bn=new O,qa=new Ze,$a=new Ze;class Gt extends $o{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Qr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Bs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Qr*2*Math.atan(Math.tan(Bs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){bn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(bn.x,bn.y).multiplyScalar(-e/bn.z),bn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(bn.x,bn.y).multiplyScalar(-e/bn.z)}getViewSize(e,t){return this.getViewBounds(e,qa,$a),t.subVectors($a,qa)}setViewOffset(e,t,n,i,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Bs*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,t-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const ai=-90,oi=1;class Tc extends yt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Gt(ai,oi,e,t);i.layers=this.layers,this.add(i);const r=new Gt(ai,oi,e,t);r.layers=this.layers,this.add(r);const a=new Gt(ai,oi,e,t);a.layers=this.layers,this.add(a);const o=new Gt(ai,oi,e,t);o.layers=this.layers,this.add(o);const l=new Gt(ai,oi,e,t);l.layers=this.layers,this.add(l);const c=new Gt(ai,oi,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,r,a,o,l]=t;for(const c of t)this.remove(c);if(e===un)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===bs)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,a),e.setRenderTarget(n,2,i),e.render(t,o),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(d,u,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Xo extends Ct{constructor(e,t,n,i,r,a,o,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:_i,super(e,t,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class wc extends Xn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Xo(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:en}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new xn(5,5,5),r=new Cn({name:"CubemapFromEquirect",uniforms:Si(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:It,blending:wn});r.uniforms.tEquirect.value=t;const a=new Rt(i,r),o=t.minFilter;return t.minFilter===Wn&&(t.minFilter=en),new Tc(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,i){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(r)}}class At extends yt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Ac={type:"move"};class rr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new At,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new At,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new At,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const _ of e.hand.values()){const m=t.getJointPose(_,n),f=this._getHandJoint(c,_);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}const h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),p=.02,g=.005;c.inputState.pinching&&u>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ac)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new At;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class ua{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new ke(e),this.density=t}clone(){return new ua(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Rc extends yt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new nn,this.environmentIntensity=1,this.environmentRotation=new nn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}const ar=new O,Cc=new O,Pc=new Ue;class kn{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=ar.subVectors(n,t).cross(Cc.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(ar),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Pc.getNormalMatrix(e),i=this.coplanarPoint(ar).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Nn=new da,ls=new O;class fa{constructor(e=new kn,t=new kn,n=new kn,i=new kn,r=new kn,a=new kn){this.planes=[e,t,n,i,r,a]}set(e,t,n,i,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=un){const n=this.planes,i=e.elements,r=i[0],a=i[1],o=i[2],l=i[3],c=i[4],h=i[5],d=i[6],u=i[7],p=i[8],g=i[9],_=i[10],m=i[11],f=i[12],T=i[13],b=i[14],S=i[15];if(n[0].setComponents(l-r,u-c,m-p,S-f).normalize(),n[1].setComponents(l+r,u+c,m+p,S+f).normalize(),n[2].setComponents(l+a,u+h,m+g,S+T).normalize(),n[3].setComponents(l-a,u-h,m-g,S-T).normalize(),n[4].setComponents(l-o,u-d,m-_,S-b).normalize(),t===un)n[5].setComponents(l+o,u+d,m+_,S+b).normalize();else if(t===bs)n[5].setComponents(o,d,_,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Nn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Nn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Nn)}intersectsSprite(e){return Nn.center.set(0,0,0),Nn.radius=.7071067811865476,Nn.applyMatrix4(e.matrixWorld),this.intersectsSphere(Nn)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(ls.x=i.normal.x>0?e.max.x:e.min.x,ls.y=i.normal.y>0?e.max.y:e.min.y,ls.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(ls)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Lc extends Ct{constructor(e,t,n,i,r,a,o,l,c){super(e,t,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Yo extends Ct{constructor(e,t,n,i,r,a,o,l,c,h=pi){if(h!==pi&&h!==yi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===pi&&(n=$n),n===void 0&&h===yi&&(n=vi),super(null,i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Ft,this.minFilter=l!==void 0?l:Ft,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ha(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Is extends _n{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,d=e/o,u=t/l,p=[],g=[],_=[],m=[];for(let f=0;f<h;f++){const T=f*u-a;for(let b=0;b<c;b++){const S=b*d-r;g.push(S,-T,0),_.push(0,0,1),m.push(b/o),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let T=0;T<o;T++){const b=T+c*f,S=T+c*(f+1),D=T+1+c*(f+1),w=T+1+c*f;p.push(b,S,w),p.push(S,D,w)}this.setIndex(p),this.setAttribute("position",new wt(g,3)),this.setAttribute("normal",new wt(_,3)),this.setAttribute("uv",new wt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Is(e.width,e.height,e.widthSegments,e.heightSegments)}}class ws extends Gi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fo,this.normalScale=new Ze(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new nn,this.combine=ia,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Ic extends Gi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Gl,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Dc extends Gi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Ko extends yt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ke(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Uc extends Ko{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(yt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ke(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const or=new ht,Xa=new O,Ya=new O;class Nc{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ze(512,512),this.map=null,this.mapPass=null,this.matrix=new ht,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new fa,this._frameExtents=new Ze(1,1),this._viewportCount=1,this._viewports=[new ct(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Xa.setFromMatrixPosition(e.matrixWorld),t.position.copy(Xa),Ya.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ya),t.updateMatrixWorld(),or.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(or),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(or)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class jo extends $o{constructor(e=-1,t=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Oc extends Nc{constructor(){super(new jo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Fc extends Ko{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(yt.DEFAULT_UP),this.updateMatrix(),this.target=new yt,this.shadow=new Oc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Bc extends Gt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e,this.index=0}}function Ka(s,e,t,n){const i=kc(n);switch(t){case Po:return s*e;case Io:return s*e;case Do:return s*e*2;case Uo:return s*e/i.components*i.byteLength;case oa:return s*e/i.components*i.byteLength;case No:return s*e*2/i.components*i.byteLength;case la:return s*e*2/i.components*i.byteLength;case Lo:return s*e*3/i.components*i.byteLength;case jt:return s*e*4/i.components*i.byteLength;case ca:return s*e*4/i.components*i.byteLength;case ms:case gs:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case _s:case xs:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Rr:case Pr:return Math.max(s,16)*Math.max(e,8)/4;case Ar:case Cr:return Math.max(s,8)*Math.max(e,8)/2;case Lr:case Ir:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Dr:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Ur:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Nr:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Or:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Fr:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Br:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case kr:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case zr:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Hr:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Gr:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Vr:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Wr:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case qr:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case $r:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Xr:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case vs:case Yr:case Kr:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Oo:case jr:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Zr:case Jr:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function kc(s){switch(s){case gn:case Ao:return{byteLength:1,components:1};case Fi:case Ro:case Bi:return{byteLength:2,components:1};case ra:case aa:return{byteLength:2,components:4};case $n:case sa:case dn:return{byteLength:4,components:1};case Co:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:na}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=na);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Zo(){let s=null,e=!1,t=null,n=null;function i(r,a){t(r,a),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function zc(s){const e=new WeakMap;function t(o,l){const c=o.array,h=o.usage,d=c.byteLength,u=s.createBuffer();s.bindBuffer(l,u),s.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=s.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=s.HALF_FLOAT:p=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=s.SHORT;else if(c instanceof Uint32Array)p=s.UNSIGNED_INT;else if(c instanceof Int32Array)p=s.INT;else if(c instanceof Int8Array)p=s.BYTE;else if(c instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){const h=l.array,d=l.updateRanges;if(s.bindBuffer(c,o),d.length===0)s.bufferSubData(c,0,h);else{d.sort((p,g)=>p.start-g.start);let u=0;for(let p=1;p<d.length;p++){const g=d[u],_=d[p];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++u,d[u]=_)}d.length=u+1;for(let p=0,g=d.length;p<g;p++){const _=d[p];s.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(s.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:r,update:a}}var Hc=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Gc=`#ifdef USE_ALPHAHASH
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
#endif`,Vc=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Wc=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,qc=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,$c=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Xc=`#ifdef USE_AOMAP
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
#endif`,Yc=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Kc=`#ifdef USE_BATCHING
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
#endif`,jc=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Zc=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Jc=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Qc=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,eh=`#ifdef USE_IRIDESCENCE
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
#endif`,th=`#ifdef USE_BUMPMAP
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
#endif`,nh=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ih=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,sh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,rh=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ah=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,oh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,lh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ch=`#if defined( USE_COLOR_ALPHA )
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
#endif`,hh=`#define PI 3.141592653589793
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
} // validated`,dh=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,uh=`vec3 transformedNormal = objectNormal;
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
#endif`,fh=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ph=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,mh=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,gh=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,_h="gl_FragColor = linearToOutputTexel( gl_FragColor );",xh=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,vh=`#ifdef USE_ENVMAP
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
#endif`,yh=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Mh=`#ifdef USE_ENVMAP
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
#endif`,Sh=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Eh=`#ifdef USE_ENVMAP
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
#endif`,bh=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Th=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,wh=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ah=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Rh=`#ifdef USE_GRADIENTMAP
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
}`,Ch=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ph=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Lh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ih=`uniform bool receiveShadow;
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
#endif`,Dh=`#ifdef USE_ENVMAP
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
#endif`,Uh=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Nh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Oh=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Fh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Bh=`PhysicalMaterial material;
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
#endif`,kh=`struct PhysicalMaterial {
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
}`,zh=`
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
#endif`,Hh=`#if defined( RE_IndirectDiffuse )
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
#endif`,Gh=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Vh=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Wh=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qh=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$h=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Xh=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Yh=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Kh=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,jh=`#if defined( USE_POINTS_UV )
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
#endif`,Zh=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Jh=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Qh=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ed=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,td=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,nd=`#ifdef USE_MORPHTARGETS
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
#endif`,id=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,rd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ad=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,od=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ld=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,cd=`#ifdef USE_NORMALMAP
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
#endif`,hd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,dd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ud=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,fd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,pd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,md=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,gd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,_d=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,xd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,vd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,yd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Md=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Sd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ed=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bd=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Td=`float getShadowMask() {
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
}`,wd=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ad=`#ifdef USE_SKINNING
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
#endif`,Rd=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Cd=`#ifdef USE_SKINNING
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
#endif`,Pd=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ld=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Id=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Dd=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ud=`#ifdef USE_TRANSMISSION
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
#endif`,Nd=`#ifdef USE_TRANSMISSION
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
#endif`,Od=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kd=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const zd=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Hd=`uniform sampler2D t2D;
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
}`,Gd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vd=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Wd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qd=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$d=`#include <common>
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
}`,Xd=`#if DEPTH_PACKING == 3200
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
}`,Yd=`#define DISTANCE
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
}`,Kd=`#define DISTANCE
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
}`,jd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Zd=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jd=`uniform float scale;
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
}`,Qd=`uniform vec3 diffuse;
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
}`,eu=`#include <common>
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
}`,tu=`uniform vec3 diffuse;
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
}`,nu=`#define LAMBERT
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
}`,iu=`#define LAMBERT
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
}`,su=`#define MATCAP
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
}`,ru=`#define MATCAP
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
}`,au=`#define NORMAL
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
}`,ou=`#define NORMAL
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
}`,lu=`#define PHONG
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
}`,cu=`#define PHONG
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
}`,hu=`#define STANDARD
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
}`,du=`#define STANDARD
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
}`,uu=`#define TOON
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
}`,fu=`#define TOON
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
}`,pu=`uniform float size;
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
}`,mu=`uniform vec3 diffuse;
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
}`,gu=`#include <common>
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
}`,_u=`uniform vec3 color;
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
}`,xu=`uniform float rotation;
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
}`,vu=`uniform vec3 diffuse;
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
}`,Oe={alphahash_fragment:Hc,alphahash_pars_fragment:Gc,alphamap_fragment:Vc,alphamap_pars_fragment:Wc,alphatest_fragment:qc,alphatest_pars_fragment:$c,aomap_fragment:Xc,aomap_pars_fragment:Yc,batching_pars_vertex:Kc,batching_vertex:jc,begin_vertex:Zc,beginnormal_vertex:Jc,bsdfs:Qc,iridescence_fragment:eh,bumpmap_pars_fragment:th,clipping_planes_fragment:nh,clipping_planes_pars_fragment:ih,clipping_planes_pars_vertex:sh,clipping_planes_vertex:rh,color_fragment:ah,color_pars_fragment:oh,color_pars_vertex:lh,color_vertex:ch,common:hh,cube_uv_reflection_fragment:dh,defaultnormal_vertex:uh,displacementmap_pars_vertex:fh,displacementmap_vertex:ph,emissivemap_fragment:mh,emissivemap_pars_fragment:gh,colorspace_fragment:_h,colorspace_pars_fragment:xh,envmap_fragment:vh,envmap_common_pars_fragment:yh,envmap_pars_fragment:Mh,envmap_pars_vertex:Sh,envmap_physical_pars_fragment:Dh,envmap_vertex:Eh,fog_vertex:bh,fog_pars_vertex:Th,fog_fragment:wh,fog_pars_fragment:Ah,gradientmap_pars_fragment:Rh,lightmap_pars_fragment:Ch,lights_lambert_fragment:Ph,lights_lambert_pars_fragment:Lh,lights_pars_begin:Ih,lights_toon_fragment:Uh,lights_toon_pars_fragment:Nh,lights_phong_fragment:Oh,lights_phong_pars_fragment:Fh,lights_physical_fragment:Bh,lights_physical_pars_fragment:kh,lights_fragment_begin:zh,lights_fragment_maps:Hh,lights_fragment_end:Gh,logdepthbuf_fragment:Vh,logdepthbuf_pars_fragment:Wh,logdepthbuf_pars_vertex:qh,logdepthbuf_vertex:$h,map_fragment:Xh,map_pars_fragment:Yh,map_particle_fragment:Kh,map_particle_pars_fragment:jh,metalnessmap_fragment:Zh,metalnessmap_pars_fragment:Jh,morphinstance_vertex:Qh,morphcolor_vertex:ed,morphnormal_vertex:td,morphtarget_pars_vertex:nd,morphtarget_vertex:id,normal_fragment_begin:sd,normal_fragment_maps:rd,normal_pars_fragment:ad,normal_pars_vertex:od,normal_vertex:ld,normalmap_pars_fragment:cd,clearcoat_normal_fragment_begin:hd,clearcoat_normal_fragment_maps:dd,clearcoat_pars_fragment:ud,iridescence_pars_fragment:fd,opaque_fragment:pd,packing:md,premultiplied_alpha_fragment:gd,project_vertex:_d,dithering_fragment:xd,dithering_pars_fragment:vd,roughnessmap_fragment:yd,roughnessmap_pars_fragment:Md,shadowmap_pars_fragment:Sd,shadowmap_pars_vertex:Ed,shadowmap_vertex:bd,shadowmask_pars_fragment:Td,skinbase_vertex:wd,skinning_pars_vertex:Ad,skinning_vertex:Rd,skinnormal_vertex:Cd,specularmap_fragment:Pd,specularmap_pars_fragment:Ld,tonemapping_fragment:Id,tonemapping_pars_fragment:Dd,transmission_fragment:Ud,transmission_pars_fragment:Nd,uv_pars_fragment:Od,uv_pars_vertex:Fd,uv_vertex:Bd,worldpos_vertex:kd,background_vert:zd,background_frag:Hd,backgroundCube_vert:Gd,backgroundCube_frag:Vd,cube_vert:Wd,cube_frag:qd,depth_vert:$d,depth_frag:Xd,distanceRGBA_vert:Yd,distanceRGBA_frag:Kd,equirect_vert:jd,equirect_frag:Zd,linedashed_vert:Jd,linedashed_frag:Qd,meshbasic_vert:eu,meshbasic_frag:tu,meshlambert_vert:nu,meshlambert_frag:iu,meshmatcap_vert:su,meshmatcap_frag:ru,meshnormal_vert:au,meshnormal_frag:ou,meshphong_vert:lu,meshphong_frag:cu,meshphysical_vert:hu,meshphysical_frag:du,meshtoon_vert:uu,meshtoon_frag:fu,points_vert:pu,points_frag:mu,shadow_vert:gu,shadow_frag:_u,sprite_vert:xu,sprite_frag:vu},re={common:{diffuse:{value:new ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ue},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ue}},envmap:{envMap:{value:null},envMapRotation:{value:new Ue},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ue}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ue}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ue},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ue},normalScale:{value:new Ze(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ue},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ue}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ue}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ue}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ke(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0},uvTransform:{value:new Ue}},sprite:{diffuse:{value:new ke(16777215)},opacity:{value:1},center:{value:new Ze(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ue},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0}}},Zt={basic:{uniforms:Tt([re.common,re.specularmap,re.envmap,re.aomap,re.lightmap,re.fog]),vertexShader:Oe.meshbasic_vert,fragmentShader:Oe.meshbasic_frag},lambert:{uniforms:Tt([re.common,re.specularmap,re.envmap,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.fog,re.lights,{emissive:{value:new ke(0)}}]),vertexShader:Oe.meshlambert_vert,fragmentShader:Oe.meshlambert_frag},phong:{uniforms:Tt([re.common,re.specularmap,re.envmap,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.fog,re.lights,{emissive:{value:new ke(0)},specular:{value:new ke(1118481)},shininess:{value:30}}]),vertexShader:Oe.meshphong_vert,fragmentShader:Oe.meshphong_frag},standard:{uniforms:Tt([re.common,re.envmap,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.roughnessmap,re.metalnessmap,re.fog,re.lights,{emissive:{value:new ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Oe.meshphysical_vert,fragmentShader:Oe.meshphysical_frag},toon:{uniforms:Tt([re.common,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.gradientmap,re.fog,re.lights,{emissive:{value:new ke(0)}}]),vertexShader:Oe.meshtoon_vert,fragmentShader:Oe.meshtoon_frag},matcap:{uniforms:Tt([re.common,re.bumpmap,re.normalmap,re.displacementmap,re.fog,{matcap:{value:null}}]),vertexShader:Oe.meshmatcap_vert,fragmentShader:Oe.meshmatcap_frag},points:{uniforms:Tt([re.points,re.fog]),vertexShader:Oe.points_vert,fragmentShader:Oe.points_frag},dashed:{uniforms:Tt([re.common,re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Oe.linedashed_vert,fragmentShader:Oe.linedashed_frag},depth:{uniforms:Tt([re.common,re.displacementmap]),vertexShader:Oe.depth_vert,fragmentShader:Oe.depth_frag},normal:{uniforms:Tt([re.common,re.bumpmap,re.normalmap,re.displacementmap,{opacity:{value:1}}]),vertexShader:Oe.meshnormal_vert,fragmentShader:Oe.meshnormal_frag},sprite:{uniforms:Tt([re.sprite,re.fog]),vertexShader:Oe.sprite_vert,fragmentShader:Oe.sprite_frag},background:{uniforms:{uvTransform:{value:new Ue},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Oe.background_vert,fragmentShader:Oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ue}},vertexShader:Oe.backgroundCube_vert,fragmentShader:Oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Oe.cube_vert,fragmentShader:Oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Oe.equirect_vert,fragmentShader:Oe.equirect_frag},distanceRGBA:{uniforms:Tt([re.common,re.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Oe.distanceRGBA_vert,fragmentShader:Oe.distanceRGBA_frag},shadow:{uniforms:Tt([re.lights,re.fog,{color:{value:new ke(0)},opacity:{value:1}}]),vertexShader:Oe.shadow_vert,fragmentShader:Oe.shadow_frag}};Zt.physical={uniforms:Tt([Zt.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ue},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ue},clearcoatNormalScale:{value:new Ze(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ue},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ue},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ue},sheen:{value:0},sheenColor:{value:new ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ue},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ue},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ue},transmissionSamplerSize:{value:new Ze},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ue},attenuationDistance:{value:0},attenuationColor:{value:new ke(0)},specularColor:{value:new ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ue},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ue},anisotropyVector:{value:new Ze},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ue}}]),vertexShader:Oe.meshphysical_vert,fragmentShader:Oe.meshphysical_frag};const cs={r:0,b:0,g:0},On=new nn,yu=new ht;function Mu(s,e,t,n,i,r,a){const o=new ke(0);let l=r===!0?0:1,c,h,d=null,u=0,p=null;function g(b){let S=b.isScene===!0?b.background:null;return S&&S.isTexture&&(S=(b.backgroundBlurriness>0?t:e).get(S)),S}function _(b){let S=!1;const D=g(b);D===null?f(o,l):D&&D.isColor&&(f(D,1),S=!0);const w=s.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,a):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(s.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(b,S){const D=g(S);D&&(D.isCubeTexture||D.mapping===Ps)?(h===void 0&&(h=new Rt(new xn(1,1,1),new Cn({name:"BackgroundCubeMaterial",uniforms:Si(Zt.backgroundCube.uniforms),vertexShader:Zt.backgroundCube.vertexShader,fragmentShader:Zt.backgroundCube.fragmentShader,side:It,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,R,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),On.copy(S.backgroundRotation),On.x*=-1,On.y*=-1,On.z*=-1,D.isCubeTexture&&D.isRenderTargetTexture===!1&&(On.y*=-1,On.z*=-1),h.material.uniforms.envMap.value=D,h.material.uniforms.flipEnvMap.value=D.isCubeTexture&&D.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(yu.makeRotationFromEuler(On)),h.material.toneMapped=Ye.getTransfer(D.colorSpace)!==tt,(d!==D||u!==D.version||p!==s.toneMapping)&&(h.material.needsUpdate=!0,d=D,u=D.version,p=s.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):D&&D.isTexture&&(c===void 0&&(c=new Rt(new Is(2,2),new Cn({name:"BackgroundMaterial",uniforms:Si(Zt.background.uniforms),vertexShader:Zt.background.vertexShader,fragmentShader:Zt.background.fragmentShader,side:Rn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=D,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=Ye.getTransfer(D.colorSpace)!==tt,D.matrixAutoUpdate===!0&&D.updateMatrix(),c.material.uniforms.uvTransform.value.copy(D.matrix),(d!==D||u!==D.version||p!==s.toneMapping)&&(c.material.needsUpdate=!0,d=D,u=D.version,p=s.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function f(b,S){b.getRGB(cs,qo(s)),n.buffers.color.setClear(cs.r,cs.g,cs.b,S,a)}function T(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(b,S=1){o.set(b),l=S,f(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,f(o,l)},render:_,addToRenderList:m,dispose:T}}function Su(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=u(null);let r=i,a=!1;function o(v,A,G,N,X){let K=!1;const $=d(N,G,A);r!==$&&(r=$,c(r.object)),K=p(v,N,G,X),K&&g(v,N,G,X),X!==null&&e.update(X,s.ELEMENT_ARRAY_BUFFER),(K||a)&&(a=!1,S(v,A,G,N),X!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(X).buffer))}function l(){return s.createVertexArray()}function c(v){return s.bindVertexArray(v)}function h(v){return s.deleteVertexArray(v)}function d(v,A,G){const N=G.wireframe===!0;let X=n[v.id];X===void 0&&(X={},n[v.id]=X);let K=X[A.id];K===void 0&&(K={},X[A.id]=K);let $=K[N];return $===void 0&&($=u(l()),K[N]=$),$}function u(v){const A=[],G=[],N=[];for(let X=0;X<t;X++)A[X]=0,G[X]=0,N[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:G,attributeDivisors:N,object:v,attributes:{},index:null}}function p(v,A,G,N){const X=r.attributes,K=A.attributes;let $=0;const V=G.getAttributes();for(const z in V)if(V[z].location>=0){const se=X[z];let _e=K[z];if(_e===void 0&&(z==="instanceMatrix"&&v.instanceMatrix&&(_e=v.instanceMatrix),z==="instanceColor"&&v.instanceColor&&(_e=v.instanceColor)),se===void 0||se.attribute!==_e||_e&&se.data!==_e.data)return!0;$++}return r.attributesNum!==$||r.index!==N}function g(v,A,G,N){const X={},K=A.attributes;let $=0;const V=G.getAttributes();for(const z in V)if(V[z].location>=0){let se=K[z];se===void 0&&(z==="instanceMatrix"&&v.instanceMatrix&&(se=v.instanceMatrix),z==="instanceColor"&&v.instanceColor&&(se=v.instanceColor));const _e={};_e.attribute=se,se&&se.data&&(_e.data=se.data),X[z]=_e,$++}r.attributes=X,r.attributesNum=$,r.index=N}function _(){const v=r.newAttributes;for(let A=0,G=v.length;A<G;A++)v[A]=0}function m(v){f(v,0)}function f(v,A){const G=r.newAttributes,N=r.enabledAttributes,X=r.attributeDivisors;G[v]=1,N[v]===0&&(s.enableVertexAttribArray(v),N[v]=1),X[v]!==A&&(s.vertexAttribDivisor(v,A),X[v]=A)}function T(){const v=r.newAttributes,A=r.enabledAttributes;for(let G=0,N=A.length;G<N;G++)A[G]!==v[G]&&(s.disableVertexAttribArray(G),A[G]=0)}function b(v,A,G,N,X,K,$){$===!0?s.vertexAttribIPointer(v,A,G,X,K):s.vertexAttribPointer(v,A,G,N,X,K)}function S(v,A,G,N){_();const X=N.attributes,K=G.getAttributes(),$=A.defaultAttributeValues;for(const V in K){const z=K[V];if(z.location>=0){let ie=X[V];if(ie===void 0&&(V==="instanceMatrix"&&v.instanceMatrix&&(ie=v.instanceMatrix),V==="instanceColor"&&v.instanceColor&&(ie=v.instanceColor)),ie!==void 0){const se=ie.normalized,_e=ie.itemSize,Ie=e.get(ie);if(Ie===void 0)continue;const Fe=Ie.buffer,Y=Ie.type,te=Ie.bytesPerElement,xe=Y===s.INT||Y===s.UNSIGNED_INT||ie.gpuType===sa;if(ie.isInterleavedBufferAttribute){const ae=ie.data,Ee=ae.stride,He=ie.offset;if(ae.isInstancedInterleavedBuffer){for(let we=0;we<z.locationSize;we++)f(z.location+we,ae.meshPerAttribute);v.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let we=0;we<z.locationSize;we++)m(z.location+we);s.bindBuffer(s.ARRAY_BUFFER,Fe);for(let we=0;we<z.locationSize;we++)b(z.location+we,_e/z.locationSize,Y,se,Ee*te,(He+_e/z.locationSize*we)*te,xe)}else{if(ie.isInstancedBufferAttribute){for(let ae=0;ae<z.locationSize;ae++)f(z.location+ae,ie.meshPerAttribute);v.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let ae=0;ae<z.locationSize;ae++)m(z.location+ae);s.bindBuffer(s.ARRAY_BUFFER,Fe);for(let ae=0;ae<z.locationSize;ae++)b(z.location+ae,_e/z.locationSize,Y,se,_e*te,_e/z.locationSize*ae*te,xe)}}else if($!==void 0){const se=$[V];if(se!==void 0)switch(se.length){case 2:s.vertexAttrib2fv(z.location,se);break;case 3:s.vertexAttrib3fv(z.location,se);break;case 4:s.vertexAttrib4fv(z.location,se);break;default:s.vertexAttrib1fv(z.location,se)}}}}T()}function D(){P();for(const v in n){const A=n[v];for(const G in A){const N=A[G];for(const X in N)h(N[X].object),delete N[X];delete A[G]}delete n[v]}}function w(v){if(n[v.id]===void 0)return;const A=n[v.id];for(const G in A){const N=A[G];for(const X in N)h(N[X].object),delete N[X];delete A[G]}delete n[v.id]}function R(v){for(const A in n){const G=n[A];if(G[v.id]===void 0)continue;const N=G[v.id];for(const X in N)h(N[X].object),delete N[X];delete G[v.id]}}function P(){M(),a=!0,r!==i&&(r=i,c(r.object))}function M(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:P,resetDefaultState:M,dispose:D,releaseStatesOfGeometry:w,releaseStatesOfProgram:R,initAttributes:_,enableAttribute:m,disableUnusedAttributes:T}}function Eu(s,e,t){let n;function i(c){n=c}function r(c,h){s.drawArrays(n,c,h),t.update(h,n,1)}function a(c,h,d){d!==0&&(s.drawArraysInstanced(n,c,h,d),t.update(h,n,d))}function o(c,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,d);let p=0;for(let g=0;g<d;g++)p+=h[g];t.update(p,n,1)}function l(c,h,d,u){if(d===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)a(c[g],h[g],u[g]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,h,0,u,0,d);let g=0;for(let _=0;_<d;_++)g+=h[_]*u[_];t.update(g,n,1)}}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function bu(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const R=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(R){return!(R!==jt&&n.convert(R)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){const P=R===Bi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==gn&&n.convert(R)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==dn&&!P)}function l(R){if(R==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const d=t.logarithmicDepthBuffer===!0,u=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),f=s.getParameter(s.MAX_VERTEX_ATTRIBS),T=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),b=s.getParameter(s.MAX_VARYING_VECTORS),S=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),D=g>0,w=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:u,maxTextures:p,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:T,maxVaryings:b,maxFragmentUniforms:S,vertexTextures:D,maxSamples:w}}function Tu(s){const e=this;let t=null,n=0,i=!1,r=!1;const a=new kn,o=new Ue,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const p=d.length!==0||u||n!==0||i;return i=u,n=d.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,p){const g=d.clippingPlanes,_=d.clipIntersection,m=d.clipShadows,f=s.get(d);if(!i||g===null||g.length===0||r&&!m)r?h(null):c();else{const T=r?0:n,b=T*4;let S=f.clippingState||null;l.value=S,S=h(g,u,b,p);for(let D=0;D!==b;++D)S[D]=t[D];f.clippingState=S,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=T}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,u,p,g){const _=d!==null?d.length:0;let m=null;if(_!==0){if(m=l.value,g!==!0||m===null){const f=p+_*4,T=u.matrixWorldInverse;o.getNormalMatrix(T),(m===null||m.length<f)&&(m=new Float32Array(f));for(let b=0,S=p;b!==_;++b,S+=4)a.copy(d[b]).applyMatrix4(T,o),a.normal.toArray(m,S),m[S+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function wu(s){let e=new WeakMap;function t(a,o){return o===Er?a.mapping=_i:o===br&&(a.mapping=xi),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===Er||o===br)if(e.has(a)){const l=e.get(a).texture;return t(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new wc(l.height);return c.fromEquirectangularTexture(s,a),e.set(a,c),a.addEventListener("dispose",i),t(c.texture,a.mapping)}else return null}}return a}function i(a){const o=a.target;o.removeEventListener("dispose",i);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}const hi=4,ja=[.125,.215,.35,.446,.526,.582],Gn=20,lr=new jo,Za=new ke;let cr=null,hr=0,dr=0,ur=!1;const zn=(1+Math.sqrt(5))/2,li=1/zn,Ja=[new O(-zn,li,0),new O(zn,li,0),new O(-li,0,zn),new O(li,0,zn),new O(0,zn,-li),new O(0,zn,li),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)],Au=new O;class Qa{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100,r={}){const{size:a=256,position:o=Au}=r;cr=this._renderer.getRenderTarget(),hr=this._renderer.getActiveCubeFace(),dr=this._renderer.getActiveMipmapLevel(),ur=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,i,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=no(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=to(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(cr,hr,dr),this._renderer.xr.enabled=ur,e.scissorTest=!1,hs(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===_i||e.mapping===xi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),cr=this._renderer.getRenderTarget(),hr=this._renderer.getActiveCubeFace(),dr=this._renderer.getActiveMipmapLevel(),ur=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:en,minFilter:en,generateMipmaps:!1,type:Bi,format:jt,colorSpace:Mi,depthBuffer:!1},i=eo(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=eo(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ru(r)),this._blurMaterial=Cu(r,e,t)}return i}_compileMaterial(e){const t=new Rt(this._lodPlanes[0],e);this._renderer.compile(t,lr)}_sceneToCubeUV(e,t,n,i,r){const l=new Gt(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,p=d.toneMapping;d.getClearColor(Za),d.toneMapping=An,d.autoClear=!1;const g=new Ls({name:"PMREM.Background",side:It,depthWrite:!1,depthTest:!1}),_=new Rt(new xn,g);let m=!1;const f=e.background;f?f.isColor&&(g.color.copy(f),e.background=null,m=!0):(g.color.copy(Za),m=!0);for(let T=0;T<6;T++){const b=T%3;b===0?(l.up.set(0,c[T],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[T],r.y,r.z)):b===1?(l.up.set(0,0,c[T]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[T],r.z)):(l.up.set(0,c[T],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[T]));const S=this._cubeSize;hs(i,b*S,T>2?S:0,S,S),d.setRenderTarget(i),m&&d.render(_,l),d.render(e,l)}_.geometry.dispose(),_.material.dispose(),d.toneMapping=p,d.autoClear=u,e.background=f}_textureToCubeUV(e,t){const n=this._renderer,i=e.mapping===_i||e.mapping===xi;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=no()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=to());const r=i?this._cubemapMaterial:this._equirectMaterial,a=new Rt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;const l=this._cubeSize;hs(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,lr)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Ja[(i-r-1)%Ja.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,i,r){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,i,"latitudinal",r),this._halfBlur(a,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new Rt(this._lodPlanes[i],c),u=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Gn-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):Gn;m>Gn&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Gn}`);const f=[];let T=0;for(let R=0;R<Gn;++R){const P=R/_,M=Math.exp(-P*P/2);f.push(M),R===0?T+=M:R<m&&(T+=2*M)}for(let R=0;R<f.length;R++)f[R]=f[R]/T;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=f,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);const{_lodMax:b}=this;u.dTheta.value=g,u.mipInt.value=b-n;const S=this._sizeLods[i],D=3*S*(i>b-hi?i-b+hi:0),w=4*(this._cubeSize-S);hs(t,D,w,3*S,2*S),l.setRenderTarget(t),l.render(d,lr)}}function Ru(s){const e=[],t=[],n=[];let i=s;const r=s-hi+1+ja.length;for(let a=0;a<r;a++){const o=Math.pow(2,i);t.push(o);let l=1/o;a>s-hi?l=ja[a-s+hi-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),h=-c,d=1+c,u=[h,h,d,h,d,d,h,h,d,d,h,d],p=6,g=6,_=3,m=2,f=1,T=new Float32Array(_*g*p),b=new Float32Array(m*g*p),S=new Float32Array(f*g*p);for(let w=0;w<p;w++){const R=w%3*2/3-1,P=w>2?0:-1,M=[R,P,0,R+2/3,P,0,R+2/3,P+1,0,R,P,0,R+2/3,P+1,0,R,P+1,0];T.set(M,_*g*w),b.set(u,m*g*w);const v=[w,w,w,w,w,w];S.set(v,f*g*w)}const D=new _n;D.setAttribute("position",new tn(T,_)),D.setAttribute("uv",new tn(b,m)),D.setAttribute("faceIndex",new tn(S,f)),e.push(D),i>hi&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function eo(s,e,t){const n=new Xn(s,e,t);return n.texture.mapping=Ps,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function hs(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function Cu(s,e,t){const n=new Float32Array(Gn),i=new O(0,1,0);return new Cn({name:"SphericalGaussianBlur",defines:{n:Gn,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:pa(),fragmentShader:`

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
		`,blending:wn,depthTest:!1,depthWrite:!1})}function to(){return new Cn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:pa(),fragmentShader:`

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
		`,blending:wn,depthTest:!1,depthWrite:!1})}function no(){return new Cn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:pa(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:wn,depthTest:!1,depthWrite:!1})}function pa(){return`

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
	`}function Pu(s){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===Er||l===br,h=l===_i||l===xi;if(c||h){let d=e.get(o);const u=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return t===null&&(t=new Qa(s)),d=c?t.fromEquirectangular(o,d):t.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),d.texture;if(d!==void 0)return d.texture;{const p=o.image;return c&&p&&p.height>0||h&&p&&i(p)?(t===null&&(t=new Qa(s)),d=c?t.fromEquirectangular(o):t.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),o.addEventListener("dispose",r),d.texture):null}}}return o}function i(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function Lu(s){const e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&Bn("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Iu(s,e,t,n){const i={},r=new WeakMap;function a(d){const u=d.target;u.index!==null&&e.remove(u.index);for(const g in u.attributes)e.remove(u.attributes[g]);u.removeEventListener("dispose",a),delete i[u.id];const p=r.get(u);p&&(e.remove(p),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function o(d,u){return i[u.id]===!0||(u.addEventListener("dispose",a),i[u.id]=!0,t.memory.geometries++),u}function l(d){const u=d.attributes;for(const p in u)e.update(u[p],s.ARRAY_BUFFER)}function c(d){const u=[],p=d.index,g=d.attributes.position;let _=0;if(p!==null){const T=p.array;_=p.version;for(let b=0,S=T.length;b<S;b+=3){const D=T[b+0],w=T[b+1],R=T[b+2];u.push(D,w,w,R,R,D)}}else if(g!==void 0){const T=g.array;_=g.version;for(let b=0,S=T.length/3-1;b<S;b+=3){const D=b+0,w=b+1,R=b+2;u.push(D,w,w,R,R,D)}}else return;const m=new(ko(u)?Wo:Vo)(u,1);m.version=_;const f=r.get(d);f&&e.remove(f),r.set(d,m)}function h(d){const u=r.get(d);if(u){const p=d.index;p!==null&&u.version<p.version&&c(d)}else c(d);return r.get(d)}return{get:o,update:l,getWireframeAttribute:h}}function Du(s,e,t){let n;function i(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,p){s.drawElements(n,p,r,u*a),t.update(p,n,1)}function c(u,p,g){g!==0&&(s.drawElementsInstanced(n,p,r,u*a,g),t.update(p,n,g))}function h(u,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,u,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];t.update(m,n,1)}function d(u,p,g,_){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<u.length;f++)c(u[f]/a,p[f],_[f]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,u,0,_,0,g);let f=0;for(let T=0;T<g;T++)f+=p[T]*_[T];t.update(f,n,1)}}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function Uu(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=o*(r/3);break;case s.LINES:t.lines+=o*(r/2);break;case s.LINE_STRIP:t.lines+=o*(r-1);break;case s.LINE_LOOP:t.lines+=o*r;break;case s.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function Nu(s,e,t){const n=new WeakMap,i=new ct;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0;let u=n.get(o);if(u===void 0||u.count!==d){let v=function(){P.dispose(),n.delete(o),o.removeEventListener("dispose",v)};var p=v;u!==void 0&&u.texture.dispose();const g=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],T=o.morphAttributes.normal||[],b=o.morphAttributes.color||[];let S=0;g===!0&&(S=1),_===!0&&(S=2),m===!0&&(S=3);let D=o.attributes.position.count*S,w=1;D>e.maxTextureSize&&(w=Math.ceil(D/e.maxTextureSize),D=e.maxTextureSize);const R=new Float32Array(D*w*4*d),P=new zo(R,D,w,d);P.type=dn,P.needsUpdate=!0;const M=S*4;for(let A=0;A<d;A++){const G=f[A],N=T[A],X=b[A],K=D*w*4*A;for(let $=0;$<G.count;$++){const V=$*M;g===!0&&(i.fromBufferAttribute(G,$),R[K+V+0]=i.x,R[K+V+1]=i.y,R[K+V+2]=i.z,R[K+V+3]=0),_===!0&&(i.fromBufferAttribute(N,$),R[K+V+4]=i.x,R[K+V+5]=i.y,R[K+V+6]=i.z,R[K+V+7]=0),m===!0&&(i.fromBufferAttribute(X,$),R[K+V+8]=i.x,R[K+V+9]=i.y,R[K+V+10]=i.z,R[K+V+11]=X.itemSize===4?i.w:1)}}u={count:d,texture:P,size:new Ze(D,w)},n.set(o,u),o.addEventListener("dispose",v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,t);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const _=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(s,"morphTargetBaseInfluence",_),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:r}}function Ou(s,e,t,n){let i=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,d=e.get(l,h);if(i.get(d)!==c&&(e.update(d),i.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),i.get(l)!==c&&(t.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const u=l.skeleton;i.get(u)!==c&&(u.update(),i.set(u,c))}return d}function a(){i=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}const Jo=new Ct,io=new Yo(1,1),Qo=new zo,el=new lc,tl=new Xo,so=[],ro=[],ao=new Float32Array(16),oo=new Float32Array(9),lo=new Float32Array(4);function bi(s,e,t){const n=s[0];if(n<=0||n>0)return s;const i=e*t;let r=so[i];if(r===void 0&&(r=new Float32Array(i),so[i]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function pt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function mt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Ds(s,e){let t=ro[e];t===void 0&&(t=new Int32Array(e),ro[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function Fu(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function Bu(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pt(t,e))return;s.uniform2fv(this.addr,e),mt(t,e)}}function ku(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(pt(t,e))return;s.uniform3fv(this.addr,e),mt(t,e)}}function zu(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pt(t,e))return;s.uniform4fv(this.addr,e),mt(t,e)}}function Hu(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(pt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),mt(t,e)}else{if(pt(t,n))return;lo.set(n),s.uniformMatrix2fv(this.addr,!1,lo),mt(t,n)}}function Gu(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(pt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),mt(t,e)}else{if(pt(t,n))return;oo.set(n),s.uniformMatrix3fv(this.addr,!1,oo),mt(t,n)}}function Vu(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(pt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),mt(t,e)}else{if(pt(t,n))return;ao.set(n),s.uniformMatrix4fv(this.addr,!1,ao),mt(t,n)}}function Wu(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function qu(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pt(t,e))return;s.uniform2iv(this.addr,e),mt(t,e)}}function $u(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(pt(t,e))return;s.uniform3iv(this.addr,e),mt(t,e)}}function Xu(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pt(t,e))return;s.uniform4iv(this.addr,e),mt(t,e)}}function Yu(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function Ku(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pt(t,e))return;s.uniform2uiv(this.addr,e),mt(t,e)}}function ju(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(pt(t,e))return;s.uniform3uiv(this.addr,e),mt(t,e)}}function Zu(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pt(t,e))return;s.uniform4uiv(this.addr,e),mt(t,e)}}function Ju(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(io.compareFunction=Bo,r=io):r=Jo,t.setTexture2D(e||r,i)}function Qu(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||el,i)}function ef(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||tl,i)}function tf(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Qo,i)}function nf(s){switch(s){case 5126:return Fu;case 35664:return Bu;case 35665:return ku;case 35666:return zu;case 35674:return Hu;case 35675:return Gu;case 35676:return Vu;case 5124:case 35670:return Wu;case 35667:case 35671:return qu;case 35668:case 35672:return $u;case 35669:case 35673:return Xu;case 5125:return Yu;case 36294:return Ku;case 36295:return ju;case 36296:return Zu;case 35678:case 36198:case 36298:case 36306:case 35682:return Ju;case 35679:case 36299:case 36307:return Qu;case 35680:case 36300:case 36308:case 36293:return ef;case 36289:case 36303:case 36311:case 36292:return tf}}function sf(s,e){s.uniform1fv(this.addr,e)}function rf(s,e){const t=bi(e,this.size,2);s.uniform2fv(this.addr,t)}function af(s,e){const t=bi(e,this.size,3);s.uniform3fv(this.addr,t)}function of(s,e){const t=bi(e,this.size,4);s.uniform4fv(this.addr,t)}function lf(s,e){const t=bi(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function cf(s,e){const t=bi(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function hf(s,e){const t=bi(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function df(s,e){s.uniform1iv(this.addr,e)}function uf(s,e){s.uniform2iv(this.addr,e)}function ff(s,e){s.uniform3iv(this.addr,e)}function pf(s,e){s.uniform4iv(this.addr,e)}function mf(s,e){s.uniform1uiv(this.addr,e)}function gf(s,e){s.uniform2uiv(this.addr,e)}function _f(s,e){s.uniform3uiv(this.addr,e)}function xf(s,e){s.uniform4uiv(this.addr,e)}function vf(s,e,t){const n=this.cache,i=e.length,r=Ds(t,i);pt(n,r)||(s.uniform1iv(this.addr,r),mt(n,r));for(let a=0;a!==i;++a)t.setTexture2D(e[a]||Jo,r[a])}function yf(s,e,t){const n=this.cache,i=e.length,r=Ds(t,i);pt(n,r)||(s.uniform1iv(this.addr,r),mt(n,r));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||el,r[a])}function Mf(s,e,t){const n=this.cache,i=e.length,r=Ds(t,i);pt(n,r)||(s.uniform1iv(this.addr,r),mt(n,r));for(let a=0;a!==i;++a)t.setTextureCube(e[a]||tl,r[a])}function Sf(s,e,t){const n=this.cache,i=e.length,r=Ds(t,i);pt(n,r)||(s.uniform1iv(this.addr,r),mt(n,r));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||Qo,r[a])}function Ef(s){switch(s){case 5126:return sf;case 35664:return rf;case 35665:return af;case 35666:return of;case 35674:return lf;case 35675:return cf;case 35676:return hf;case 5124:case 35670:return df;case 35667:case 35671:return uf;case 35668:case 35672:return ff;case 35669:case 35673:return pf;case 5125:return mf;case 36294:return gf;case 36295:return _f;case 36296:return xf;case 35678:case 36198:case 36298:case 36306:case 35682:return vf;case 35679:case 36299:case 36307:return yf;case 35680:case 36300:case 36308:case 36293:return Mf;case 36289:case 36303:case 36311:case 36292:return Sf}}class bf{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=nf(t.type)}}class Tf{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ef(t.type)}}class wf{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let r=0,a=i.length;r!==a;++r){const o=i[r];o.setValue(e,t[o.id],n)}}}const fr=/(\w+)(\])?(\[|\.)?/g;function co(s,e){s.seq.push(e),s.map[e.id]=e}function Af(s,e,t){const n=s.name,i=n.length;for(fr.lastIndex=0;;){const r=fr.exec(n),a=fr.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){co(t,c===void 0?new bf(o,s,e):new Tf(o,s,e));break}else{let d=t.map[o];d===void 0&&(d=new wf(o),co(t,d)),t=d}}}class ys{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=e.getActiveUniform(t,i),a=e.getUniformLocation(t,r.name);Af(r,a,this)}}setValue(e,t,n,i){const r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,r=e.length;i!==r;++i){const a=e[i];a.id in t&&n.push(a)}return n}}function ho(s,e,t){const n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}const Rf=37297;let Cf=0;function Pf(s,e){const t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=i;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const uo=new Ue;function Lf(s){Ye._getMatrix(uo,Ye.workingColorSpace,s);const e=`mat3( ${uo.elements.map(t=>t.toFixed(4))} )`;switch(Ye.getTransfer(s)){case Es:return[e,"LinearTransferOETF"];case tt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function fo(s,e,t){const n=s.getShaderParameter(e,s.COMPILE_STATUS),i=s.getShaderInfoLog(e).trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const a=parseInt(r[1]);return t.toUpperCase()+`

`+i+`

`+Pf(s.getShaderSource(e),a)}else return i}function If(s,e){const t=Lf(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Df(s,e){let t;switch(e){case Ul:t="Linear";break;case Nl:t="Reinhard";break;case Ol:t="Cineon";break;case Fl:t="ACESFilmic";break;case kl:t="AgX";break;case zl:t="Neutral";break;case Bl:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const ds=new O;function Uf(){Ye.getLuminanceCoefficients(ds);const s=ds.x.toFixed(4),e=ds.y.toFixed(4),t=ds.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Nf(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ui).join(`
`)}function Of(s){const e=[];for(const t in s){const n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Ff(s,e){const t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(e,i),a=r.name;let o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:o}}return t}function Ui(s){return s!==""}function po(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function mo(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Bf=/^[ \t]*#include +<([\w\d./]+)>/gm;function ea(s){return s.replace(Bf,zf)}const kf=new Map;function zf(s,e){let t=Oe[e];if(t===void 0){const n=kf.get(e);if(n!==void 0)t=Oe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return ea(t)}const Hf=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function go(s){return s.replace(Hf,Gf)}function Gf(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function _o(s){let e=`precision ${s.precision} float;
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
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Vf(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===To?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===fl?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===hn&&(e="SHADOWMAP_TYPE_VSM"),e}function Wf(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case _i:case xi:e="ENVMAP_TYPE_CUBE";break;case Ps:e="ENVMAP_TYPE_CUBE_UV";break}return e}function qf(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case xi:e="ENVMAP_MODE_REFRACTION";break}return e}function $f(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case ia:e="ENVMAP_BLENDING_MULTIPLY";break;case Il:e="ENVMAP_BLENDING_MIX";break;case Dl:e="ENVMAP_BLENDING_ADD";break}return e}function Xf(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Yf(s,e,t,n){const i=s.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=Vf(t),c=Wf(t),h=qf(t),d=$f(t),u=Xf(t),p=Nf(t),g=Of(r),_=i.createProgram();let m,f,T=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ui).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ui).join(`
`),f.length>0&&(f+=`
`)):(m=[_o(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ui).join(`
`),f=[_o(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==An?"#define TONE_MAPPING":"",t.toneMapping!==An?Oe.tonemapping_pars_fragment:"",t.toneMapping!==An?Df("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Oe.colorspace_pars_fragment,If("linearToOutputTexel",t.outputColorSpace),Uf(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ui).join(`
`)),a=ea(a),a=po(a,t),a=mo(a,t),o=ea(o),o=po(o,t),o=mo(o,t),a=go(a),o=go(o),t.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",t.glslVersion===Ca?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ca?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const b=T+m+a,S=T+f+o,D=ho(i,i.VERTEX_SHADER,b),w=ho(i,i.FRAGMENT_SHADER,S);i.attachShader(_,D),i.attachShader(_,w),t.index0AttributeName!==void 0?i.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function R(A){if(s.debug.checkShaderErrors){const G=i.getProgramInfoLog(_).trim(),N=i.getShaderInfoLog(D).trim(),X=i.getShaderInfoLog(w).trim();let K=!0,$=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(K=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,_,D,w);else{const V=fo(i,D,"vertex"),z=fo(i,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+G+`
`+V+`
`+z)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):(N===""||X==="")&&($=!1);$&&(A.diagnostics={runnable:K,programLog:G,vertexShader:{log:N,prefix:m},fragmentShader:{log:X,prefix:f}})}i.deleteShader(D),i.deleteShader(w),P=new ys(i,_),M=Ff(i,_)}let P;this.getUniforms=function(){return P===void 0&&R(this),P};let M;this.getAttributes=function(){return M===void 0&&R(this),M};let v=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=i.getProgramParameter(_,Rf)),v},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Cf++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=D,this.fragmentShader=w,this}let Kf=0;class jf{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Zf(e),t.set(e,n)),n}}class Zf{constructor(e){this.id=Kf++,this.code=e,this.usedTimes=0}}function Jf(s,e,t,n,i,r,a){const o=new Ho,l=new jf,c=new Set,h=[],d=i.logarithmicDepthBuffer,u=i.vertexTextures;let p=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(M){return c.add(M),M===0?"uv":`uv${M}`}function m(M,v,A,G,N){const X=G.fog,K=N.geometry,$=M.isMeshStandardMaterial?G.environment:null,V=(M.isMeshStandardMaterial?t:e).get(M.envMap||$),z=V&&V.mapping===Ps?V.image.height:null,ie=g[M.type];M.precision!==null&&(p=i.getMaxPrecision(M.precision),p!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",p,"instead."));const se=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,_e=se!==void 0?se.length:0;let Ie=0;K.morphAttributes.position!==void 0&&(Ie=1),K.morphAttributes.normal!==void 0&&(Ie=2),K.morphAttributes.color!==void 0&&(Ie=3);let Fe,Y,te,xe;if(ie){const Qe=Zt[ie];Fe=Qe.vertexShader,Y=Qe.fragmentShader}else Fe=M.vertexShader,Y=M.fragmentShader,l.update(M),te=l.getVertexShaderID(M),xe=l.getFragmentShaderID(M);const ae=s.getRenderTarget(),Ee=s.state.buffers.depth.getReversed(),He=N.isInstancedMesh===!0,we=N.isBatchedMesh===!0,st=!!M.map,Je=!!M.matcap,Be=!!V,C=!!M.aoMap,Bt=!!M.lightMap,Ge=!!M.bumpMap,Ve=!!M.normalMap,Me=!!M.displacementMap,it=!!M.emissiveMap,ye=!!M.metalnessMap,E=!!M.roughnessMap,x=M.anisotropy>0,F=M.clearcoat>0,Z=M.dispersion>0,Q=M.iridescence>0,j=M.sheen>0,ve=M.transmission>0,ce=x&&!!M.anisotropyMap,fe=F&&!!M.clearcoatMap,qe=F&&!!M.clearcoatNormalMap,ne=F&&!!M.clearcoatRoughnessMap,pe=Q&&!!M.iridescenceMap,Ae=Q&&!!M.iridescenceThicknessMap,Ce=j&&!!M.sheenColorMap,me=j&&!!M.sheenRoughnessMap,We=!!M.specularMap,Ne=!!M.specularColorMap,nt=!!M.specularIntensityMap,L=ve&&!!M.transmissionMap,oe=ve&&!!M.thicknessMap,W=!!M.gradientMap,J=!!M.alphaMap,de=M.alphaTest>0,he=!!M.alphaHash,De=!!M.extensions;let at=An;M.toneMapped&&(ae===null||ae.isXRRenderTarget===!0)&&(at=s.toneMapping);const Mt={shaderID:ie,shaderType:M.type,shaderName:M.name,vertexShader:Fe,fragmentShader:Y,defines:M.defines,customVertexShaderID:te,customFragmentShaderID:xe,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:p,batching:we,batchingColor:we&&N._colorsTexture!==null,instancing:He,instancingColor:He&&N.instanceColor!==null,instancingMorph:He&&N.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:ae===null?s.outputColorSpace:ae.isXRRenderTarget===!0?ae.texture.colorSpace:Mi,alphaToCoverage:!!M.alphaToCoverage,map:st,matcap:Je,envMap:Be,envMapMode:Be&&V.mapping,envMapCubeUVHeight:z,aoMap:C,lightMap:Bt,bumpMap:Ge,normalMap:Ve,displacementMap:u&&Me,emissiveMap:it,normalMapObjectSpace:Ve&&M.normalMapType===Wl,normalMapTangentSpace:Ve&&M.normalMapType===Fo,metalnessMap:ye,roughnessMap:E,anisotropy:x,anisotropyMap:ce,clearcoat:F,clearcoatMap:fe,clearcoatNormalMap:qe,clearcoatRoughnessMap:ne,dispersion:Z,iridescence:Q,iridescenceMap:pe,iridescenceThicknessMap:Ae,sheen:j,sheenColorMap:Ce,sheenRoughnessMap:me,specularMap:We,specularColorMap:Ne,specularIntensityMap:nt,transmission:ve,transmissionMap:L,thicknessMap:oe,gradientMap:W,opaque:M.transparent===!1&&M.blending===fi&&M.alphaToCoverage===!1,alphaMap:J,alphaTest:de,alphaHash:he,combine:M.combine,mapUv:st&&_(M.map.channel),aoMapUv:C&&_(M.aoMap.channel),lightMapUv:Bt&&_(M.lightMap.channel),bumpMapUv:Ge&&_(M.bumpMap.channel),normalMapUv:Ve&&_(M.normalMap.channel),displacementMapUv:Me&&_(M.displacementMap.channel),emissiveMapUv:it&&_(M.emissiveMap.channel),metalnessMapUv:ye&&_(M.metalnessMap.channel),roughnessMapUv:E&&_(M.roughnessMap.channel),anisotropyMapUv:ce&&_(M.anisotropyMap.channel),clearcoatMapUv:fe&&_(M.clearcoatMap.channel),clearcoatNormalMapUv:qe&&_(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ne&&_(M.clearcoatRoughnessMap.channel),iridescenceMapUv:pe&&_(M.iridescenceMap.channel),iridescenceThicknessMapUv:Ae&&_(M.iridescenceThicknessMap.channel),sheenColorMapUv:Ce&&_(M.sheenColorMap.channel),sheenRoughnessMapUv:me&&_(M.sheenRoughnessMap.channel),specularMapUv:We&&_(M.specularMap.channel),specularColorMapUv:Ne&&_(M.specularColorMap.channel),specularIntensityMapUv:nt&&_(M.specularIntensityMap.channel),transmissionMapUv:L&&_(M.transmissionMap.channel),thicknessMapUv:oe&&_(M.thicknessMap.channel),alphaMapUv:J&&_(M.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&(Ve||x),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!K.attributes.uv&&(st||J),fog:!!X,useFog:M.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Ee,skinning:N.isSkinnedMesh===!0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:_e,morphTextureStride:Ie,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:s.shadowMap.enabled&&A.length>0,shadowMapType:s.shadowMap.type,toneMapping:at,decodeVideoTexture:st&&M.map.isVideoTexture===!0&&Ye.getTransfer(M.map.colorSpace)===tt,decodeVideoTextureEmissive:it&&M.emissiveMap.isVideoTexture===!0&&Ye.getTransfer(M.emissiveMap.colorSpace)===tt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Jt,flipSided:M.side===It,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:De&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(De&&M.extensions.multiDraw===!0||we)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Mt.vertexUv1s=c.has(1),Mt.vertexUv2s=c.has(2),Mt.vertexUv3s=c.has(3),c.clear(),Mt}function f(M){const v=[];if(M.shaderID?v.push(M.shaderID):(v.push(M.customVertexShaderID),v.push(M.customFragmentShaderID)),M.defines!==void 0)for(const A in M.defines)v.push(A),v.push(M.defines[A]);return M.isRawShaderMaterial===!1&&(T(v,M),b(v,M),v.push(s.outputColorSpace)),v.push(M.customProgramCacheKey),v.join()}function T(M,v){M.push(v.precision),M.push(v.outputColorSpace),M.push(v.envMapMode),M.push(v.envMapCubeUVHeight),M.push(v.mapUv),M.push(v.alphaMapUv),M.push(v.lightMapUv),M.push(v.aoMapUv),M.push(v.bumpMapUv),M.push(v.normalMapUv),M.push(v.displacementMapUv),M.push(v.emissiveMapUv),M.push(v.metalnessMapUv),M.push(v.roughnessMapUv),M.push(v.anisotropyMapUv),M.push(v.clearcoatMapUv),M.push(v.clearcoatNormalMapUv),M.push(v.clearcoatRoughnessMapUv),M.push(v.iridescenceMapUv),M.push(v.iridescenceThicknessMapUv),M.push(v.sheenColorMapUv),M.push(v.sheenRoughnessMapUv),M.push(v.specularMapUv),M.push(v.specularColorMapUv),M.push(v.specularIntensityMapUv),M.push(v.transmissionMapUv),M.push(v.thicknessMapUv),M.push(v.combine),M.push(v.fogExp2),M.push(v.sizeAttenuation),M.push(v.morphTargetsCount),M.push(v.morphAttributeCount),M.push(v.numDirLights),M.push(v.numPointLights),M.push(v.numSpotLights),M.push(v.numSpotLightMaps),M.push(v.numHemiLights),M.push(v.numRectAreaLights),M.push(v.numDirLightShadows),M.push(v.numPointLightShadows),M.push(v.numSpotLightShadows),M.push(v.numSpotLightShadowsWithMaps),M.push(v.numLightProbes),M.push(v.shadowMapType),M.push(v.toneMapping),M.push(v.numClippingPlanes),M.push(v.numClipIntersection),M.push(v.depthPacking)}function b(M,v){o.disableAll(),v.supportsVertexTextures&&o.enable(0),v.instancing&&o.enable(1),v.instancingColor&&o.enable(2),v.instancingMorph&&o.enable(3),v.matcap&&o.enable(4),v.envMap&&o.enable(5),v.normalMapObjectSpace&&o.enable(6),v.normalMapTangentSpace&&o.enable(7),v.clearcoat&&o.enable(8),v.iridescence&&o.enable(9),v.alphaTest&&o.enable(10),v.vertexColors&&o.enable(11),v.vertexAlphas&&o.enable(12),v.vertexUv1s&&o.enable(13),v.vertexUv2s&&o.enable(14),v.vertexUv3s&&o.enable(15),v.vertexTangents&&o.enable(16),v.anisotropy&&o.enable(17),v.alphaHash&&o.enable(18),v.batching&&o.enable(19),v.dispersion&&o.enable(20),v.batchingColor&&o.enable(21),M.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reverseDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),M.push(o.mask)}function S(M){const v=g[M.type];let A;if(v){const G=Zt[v];A=Sc.clone(G.uniforms)}else A=M.uniforms;return A}function D(M,v){let A;for(let G=0,N=h.length;G<N;G++){const X=h[G];if(X.cacheKey===v){A=X,++A.usedTimes;break}}return A===void 0&&(A=new Yf(s,v,M,r),h.push(A)),A}function w(M){if(--M.usedTimes===0){const v=h.indexOf(M);h[v]=h[h.length-1],h.pop(),M.destroy()}}function R(M){l.remove(M)}function P(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:S,acquireProgram:D,releaseProgram:w,releaseShaderCache:R,programs:h,dispose:P}}function Qf(){let s=new WeakMap;function e(a){return s.has(a)}function t(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function ep(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function xo(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function vo(){const s=[];let e=0;const t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function a(d,u,p,g,_,m){let f=s[e];return f===void 0?(f={id:d.id,object:d,geometry:u,material:p,groupOrder:g,renderOrder:d.renderOrder,z:_,group:m},s[e]=f):(f.id=d.id,f.object=d,f.geometry=u,f.material=p,f.groupOrder=g,f.renderOrder=d.renderOrder,f.z=_,f.group=m),e++,f}function o(d,u,p,g,_,m){const f=a(d,u,p,g,_,m);p.transmission>0?n.push(f):p.transparent===!0?i.push(f):t.push(f)}function l(d,u,p,g,_,m){const f=a(d,u,p,g,_,m);p.transmission>0?n.unshift(f):p.transparent===!0?i.unshift(f):t.unshift(f)}function c(d,u){t.length>1&&t.sort(d||ep),n.length>1&&n.sort(u||xo),i.length>1&&i.sort(u||xo)}function h(){for(let d=e,u=s.length;d<u;d++){const p=s[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:o,unshift:l,finish:h,sort:c}}function tp(){let s=new WeakMap;function e(n,i){const r=s.get(n);let a;return r===void 0?(a=new vo,s.set(n,[a])):i>=r.length?(a=new vo,r.push(a)):a=r[i],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function np(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new O,color:new ke};break;case"SpotLight":t={position:new O,direction:new O,color:new ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new ke,groundColor:new ke};break;case"RectAreaLight":t={color:new ke,position:new O,halfWidth:new O,halfHeight:new O};break}return s[e.id]=t,t}}}function ip(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let sp=0;function rp(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function ap(s){const e=new np,t=ip(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new O);const i=new O,r=new ht,a=new ht;function o(c){let h=0,d=0,u=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let p=0,g=0,_=0,m=0,f=0,T=0,b=0,S=0,D=0,w=0,R=0;c.sort(rp);for(let M=0,v=c.length;M<v;M++){const A=c[M],G=A.color,N=A.intensity,X=A.distance,K=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)h+=G.r*N,d+=G.g*N,u+=G.b*N;else if(A.isLightProbe){for(let $=0;$<9;$++)n.probe[$].addScaledVector(A.sh.coefficients[$],N);R++}else if(A.isDirectionalLight){const $=e.get(A);if($.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){const V=A.shadow,z=t.get(A);z.shadowIntensity=V.intensity,z.shadowBias=V.bias,z.shadowNormalBias=V.normalBias,z.shadowRadius=V.radius,z.shadowMapSize=V.mapSize,n.directionalShadow[p]=z,n.directionalShadowMap[p]=K,n.directionalShadowMatrix[p]=A.shadow.matrix,T++}n.directional[p]=$,p++}else if(A.isSpotLight){const $=e.get(A);$.position.setFromMatrixPosition(A.matrixWorld),$.color.copy(G).multiplyScalar(N),$.distance=X,$.coneCos=Math.cos(A.angle),$.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),$.decay=A.decay,n.spot[_]=$;const V=A.shadow;if(A.map&&(n.spotLightMap[D]=A.map,D++,V.updateMatrices(A),A.castShadow&&w++),n.spotLightMatrix[_]=V.matrix,A.castShadow){const z=t.get(A);z.shadowIntensity=V.intensity,z.shadowBias=V.bias,z.shadowNormalBias=V.normalBias,z.shadowRadius=V.radius,z.shadowMapSize=V.mapSize,n.spotShadow[_]=z,n.spotShadowMap[_]=K,S++}_++}else if(A.isRectAreaLight){const $=e.get(A);$.color.copy(G).multiplyScalar(N),$.halfWidth.set(A.width*.5,0,0),$.halfHeight.set(0,A.height*.5,0),n.rectArea[m]=$,m++}else if(A.isPointLight){const $=e.get(A);if($.color.copy(A.color).multiplyScalar(A.intensity),$.distance=A.distance,$.decay=A.decay,A.castShadow){const V=A.shadow,z=t.get(A);z.shadowIntensity=V.intensity,z.shadowBias=V.bias,z.shadowNormalBias=V.normalBias,z.shadowRadius=V.radius,z.shadowMapSize=V.mapSize,z.shadowCameraNear=V.camera.near,z.shadowCameraFar=V.camera.far,n.pointShadow[g]=z,n.pointShadowMap[g]=K,n.pointShadowMatrix[g]=A.shadow.matrix,b++}n.point[g]=$,g++}else if(A.isHemisphereLight){const $=e.get(A);$.skyColor.copy(A.color).multiplyScalar(N),$.groundColor.copy(A.groundColor).multiplyScalar(N),n.hemi[f]=$,f++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=re.LTC_FLOAT_1,n.rectAreaLTC2=re.LTC_FLOAT_2):(n.rectAreaLTC1=re.LTC_HALF_1,n.rectAreaLTC2=re.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;const P=n.hash;(P.directionalLength!==p||P.pointLength!==g||P.spotLength!==_||P.rectAreaLength!==m||P.hemiLength!==f||P.numDirectionalShadows!==T||P.numPointShadows!==b||P.numSpotShadows!==S||P.numSpotMaps!==D||P.numLightProbes!==R)&&(n.directional.length=p,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=f,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=S,n.spotShadowMap.length=S,n.directionalShadowMatrix.length=T,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=S+D-w,n.spotLightMap.length=D,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=R,P.directionalLength=p,P.pointLength=g,P.spotLength=_,P.rectAreaLength=m,P.hemiLength=f,P.numDirectionalShadows=T,P.numPointShadows=b,P.numSpotShadows=S,P.numSpotMaps=D,P.numLightProbes=R,n.version=sp++)}function l(c,h){let d=0,u=0,p=0,g=0,_=0;const m=h.matrixWorldInverse;for(let f=0,T=c.length;f<T;f++){const b=c[f];if(b.isDirectionalLight){const S=n.directional[d];S.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),S.direction.sub(i),S.direction.transformDirection(m),d++}else if(b.isSpotLight){const S=n.spot[p];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),S.direction.sub(i),S.direction.transformDirection(m),p++}else if(b.isRectAreaLight){const S=n.rectArea[g];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(m),a.identity(),r.copy(b.matrixWorld),r.premultiply(m),a.extractRotation(r),S.halfWidth.set(b.width*.5,0,0),S.halfHeight.set(0,b.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),g++}else if(b.isPointLight){const S=n.point[u];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(m),u++}else if(b.isHemisphereLight){const S=n.hemi[_];S.direction.setFromMatrixPosition(b.matrixWorld),S.direction.transformDirection(m),_++}}}return{setup:o,setupView:l,state:n}}function yo(s){const e=new ap(s),t=[],n=[];function i(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function op(s){let e=new WeakMap;function t(i,r=0){const a=e.get(i);let o;return a===void 0?(o=new yo(s),e.set(i,[o])):r>=a.length?(o=new yo(s),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const lp=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,cp=`uniform sampler2D shadow_pass;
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
}`;function hp(s,e,t){let n=new fa;const i=new Ze,r=new Ze,a=new ct,o=new Ic({depthPacking:Vl}),l=new Dc,c={},h=t.maxTextureSize,d={[Rn]:It,[It]:Rn,[Jt]:Jt},u=new Cn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ze},radius:{value:4}},vertexShader:lp,fragmentShader:cp}),p=u.clone();p.defines.HORIZONTAL_PASS=1;const g=new _n;g.setAttribute("position",new tn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Rt(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=To;let f=this.type;this.render=function(w,R,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;const M=s.getRenderTarget(),v=s.getActiveCubeFace(),A=s.getActiveMipmapLevel(),G=s.state;G.setBlending(wn),G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);const N=f!==hn&&this.type===hn,X=f===hn&&this.type!==hn;for(let K=0,$=w.length;K<$;K++){const V=w[K],z=V.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",V,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;i.copy(z.mapSize);const ie=z.getFrameExtents();if(i.multiply(ie),r.copy(z.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/ie.x),i.x=r.x*ie.x,z.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/ie.y),i.y=r.y*ie.y,z.mapSize.y=r.y)),z.map===null||N===!0||X===!0){const _e=this.type!==hn?{minFilter:Ft,magFilter:Ft}:{};z.map!==null&&z.map.dispose(),z.map=new Xn(i.x,i.y,_e),z.map.texture.name=V.name+".shadowMap",z.camera.updateProjectionMatrix()}s.setRenderTarget(z.map),s.clear();const se=z.getViewportCount();for(let _e=0;_e<se;_e++){const Ie=z.getViewport(_e);a.set(r.x*Ie.x,r.y*Ie.y,r.x*Ie.z,r.y*Ie.w),G.viewport(a),z.updateMatrices(V,_e),n=z.getFrustum(),S(R,P,z.camera,V,this.type)}z.isPointLightShadow!==!0&&this.type===hn&&T(z,P),z.needsUpdate=!1}f=this.type,m.needsUpdate=!1,s.setRenderTarget(M,v,A)};function T(w,R){const P=e.update(_);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Xn(i.x,i.y)),u.uniforms.shadow_pass.value=w.map.texture,u.uniforms.resolution.value=w.mapSize,u.uniforms.radius.value=w.radius,s.setRenderTarget(w.mapPass),s.clear(),s.renderBufferDirect(R,null,P,u,_,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value=w.mapSize,p.uniforms.radius.value=w.radius,s.setRenderTarget(w.map),s.clear(),s.renderBufferDirect(R,null,P,p,_,null)}function b(w,R,P,M){let v=null;const A=P.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(A!==void 0)v=A;else if(v=P.isPointLight===!0?l:o,s.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){const G=v.uuid,N=R.uuid;let X=c[G];X===void 0&&(X={},c[G]=X);let K=X[N];K===void 0&&(K=v.clone(),X[N]=K,R.addEventListener("dispose",D)),v=K}if(v.visible=R.visible,v.wireframe=R.wireframe,M===hn?v.side=R.shadowSide!==null?R.shadowSide:R.side:v.side=R.shadowSide!==null?R.shadowSide:d[R.side],v.alphaMap=R.alphaMap,v.alphaTest=R.alphaTest,v.map=R.map,v.clipShadows=R.clipShadows,v.clippingPlanes=R.clippingPlanes,v.clipIntersection=R.clipIntersection,v.displacementMap=R.displacementMap,v.displacementScale=R.displacementScale,v.displacementBias=R.displacementBias,v.wireframeLinewidth=R.wireframeLinewidth,v.linewidth=R.linewidth,P.isPointLight===!0&&v.isMeshDistanceMaterial===!0){const G=s.properties.get(v);G.light=P}return v}function S(w,R,P,M,v){if(w.visible===!1)return;if(w.layers.test(R.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&v===hn)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,w.matrixWorld);const N=e.update(w),X=w.material;if(Array.isArray(X)){const K=N.groups;for(let $=0,V=K.length;$<V;$++){const z=K[$],ie=X[z.materialIndex];if(ie&&ie.visible){const se=b(w,ie,M,v);w.onBeforeShadow(s,w,R,P,N,se,z),s.renderBufferDirect(P,null,N,se,w,z),w.onAfterShadow(s,w,R,P,N,se,z)}}}else if(X.visible){const K=b(w,X,M,v);w.onBeforeShadow(s,w,R,P,N,K,null),s.renderBufferDirect(P,null,N,K,w,null),w.onAfterShadow(s,w,R,P,N,K,null)}}const G=w.children;for(let N=0,X=G.length;N<X;N++)S(G[N],R,P,M,v)}function D(w){w.target.removeEventListener("dispose",D);for(const P in c){const M=c[P],v=w.target.uuid;v in M&&(M[v].dispose(),delete M[v])}}}const dp={[gr]:_r,[xr]:Mr,[vr]:Sr,[gi]:yr,[_r]:gr,[Mr]:xr,[Sr]:vr,[yr]:gi};function up(s,e){function t(){let L=!1;const oe=new ct;let W=null;const J=new ct(0,0,0,0);return{setMask:function(de){W!==de&&!L&&(s.colorMask(de,de,de,de),W=de)},setLocked:function(de){L=de},setClear:function(de,he,De,at,Mt){Mt===!0&&(de*=at,he*=at,De*=at),oe.set(de,he,De,at),J.equals(oe)===!1&&(s.clearColor(de,he,De,at),J.copy(oe))},reset:function(){L=!1,W=null,J.set(-1,0,0,0)}}}function n(){let L=!1,oe=!1,W=null,J=null,de=null;return{setReversed:function(he){if(oe!==he){const De=e.get("EXT_clip_control");oe?De.clipControlEXT(De.LOWER_LEFT_EXT,De.ZERO_TO_ONE_EXT):De.clipControlEXT(De.LOWER_LEFT_EXT,De.NEGATIVE_ONE_TO_ONE_EXT);const at=de;de=null,this.setClear(at)}oe=he},getReversed:function(){return oe},setTest:function(he){he?ae(s.DEPTH_TEST):Ee(s.DEPTH_TEST)},setMask:function(he){W!==he&&!L&&(s.depthMask(he),W=he)},setFunc:function(he){if(oe&&(he=dp[he]),J!==he){switch(he){case gr:s.depthFunc(s.NEVER);break;case _r:s.depthFunc(s.ALWAYS);break;case xr:s.depthFunc(s.LESS);break;case gi:s.depthFunc(s.LEQUAL);break;case vr:s.depthFunc(s.EQUAL);break;case yr:s.depthFunc(s.GEQUAL);break;case Mr:s.depthFunc(s.GREATER);break;case Sr:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}J=he}},setLocked:function(he){L=he},setClear:function(he){de!==he&&(oe&&(he=1-he),s.clearDepth(he),de=he)},reset:function(){L=!1,W=null,J=null,de=null,oe=!1}}}function i(){let L=!1,oe=null,W=null,J=null,de=null,he=null,De=null,at=null,Mt=null;return{setTest:function(Qe){L||(Qe?ae(s.STENCIL_TEST):Ee(s.STENCIL_TEST))},setMask:function(Qe){oe!==Qe&&!L&&(s.stencilMask(Qe),oe=Qe)},setFunc:function(Qe,Vt,sn){(W!==Qe||J!==Vt||de!==sn)&&(s.stencilFunc(Qe,Vt,sn),W=Qe,J=Vt,de=sn)},setOp:function(Qe,Vt,sn){(he!==Qe||De!==Vt||at!==sn)&&(s.stencilOp(Qe,Vt,sn),he=Qe,De=Vt,at=sn)},setLocked:function(Qe){L=Qe},setClear:function(Qe){Mt!==Qe&&(s.clearStencil(Qe),Mt=Qe)},reset:function(){L=!1,oe=null,W=null,J=null,de=null,he=null,De=null,at=null,Mt=null}}}const r=new t,a=new n,o=new i,l=new WeakMap,c=new WeakMap;let h={},d={},u=new WeakMap,p=[],g=null,_=!1,m=null,f=null,T=null,b=null,S=null,D=null,w=null,R=new ke(0,0,0),P=0,M=!1,v=null,A=null,G=null,N=null,X=null;const K=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let $=!1,V=0;const z=s.getParameter(s.VERSION);z.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(z)[1]),$=V>=1):z.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),$=V>=2);let ie=null,se={};const _e=s.getParameter(s.SCISSOR_BOX),Ie=s.getParameter(s.VIEWPORT),Fe=new ct().fromArray(_e),Y=new ct().fromArray(Ie);function te(L,oe,W,J){const de=new Uint8Array(4),he=s.createTexture();s.bindTexture(L,he),s.texParameteri(L,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(L,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let De=0;De<W;De++)L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY?s.texImage3D(oe,0,s.RGBA,1,1,J,0,s.RGBA,s.UNSIGNED_BYTE,de):s.texImage2D(oe+De,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,de);return he}const xe={};xe[s.TEXTURE_2D]=te(s.TEXTURE_2D,s.TEXTURE_2D,1),xe[s.TEXTURE_CUBE_MAP]=te(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),xe[s.TEXTURE_2D_ARRAY]=te(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),xe[s.TEXTURE_3D]=te(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ae(s.DEPTH_TEST),a.setFunc(gi),Ge(!1),Ve(Ea),ae(s.CULL_FACE),C(wn);function ae(L){h[L]!==!0&&(s.enable(L),h[L]=!0)}function Ee(L){h[L]!==!1&&(s.disable(L),h[L]=!1)}function He(L,oe){return d[L]!==oe?(s.bindFramebuffer(L,oe),d[L]=oe,L===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=oe),L===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=oe),!0):!1}function we(L,oe){let W=p,J=!1;if(L){W=u.get(oe),W===void 0&&(W=[],u.set(oe,W));const de=L.textures;if(W.length!==de.length||W[0]!==s.COLOR_ATTACHMENT0){for(let he=0,De=de.length;he<De;he++)W[he]=s.COLOR_ATTACHMENT0+he;W.length=de.length,J=!0}}else W[0]!==s.BACK&&(W[0]=s.BACK,J=!0);J&&s.drawBuffers(W)}function st(L){return g!==L?(s.useProgram(L),g=L,!0):!1}const Je={[Hn]:s.FUNC_ADD,[ml]:s.FUNC_SUBTRACT,[gl]:s.FUNC_REVERSE_SUBTRACT};Je[_l]=s.MIN,Je[xl]=s.MAX;const Be={[vl]:s.ZERO,[yl]:s.ONE,[Ml]:s.SRC_COLOR,[pr]:s.SRC_ALPHA,[Al]:s.SRC_ALPHA_SATURATE,[Tl]:s.DST_COLOR,[El]:s.DST_ALPHA,[Sl]:s.ONE_MINUS_SRC_COLOR,[mr]:s.ONE_MINUS_SRC_ALPHA,[wl]:s.ONE_MINUS_DST_COLOR,[bl]:s.ONE_MINUS_DST_ALPHA,[Rl]:s.CONSTANT_COLOR,[Cl]:s.ONE_MINUS_CONSTANT_COLOR,[Pl]:s.CONSTANT_ALPHA,[Ll]:s.ONE_MINUS_CONSTANT_ALPHA};function C(L,oe,W,J,de,he,De,at,Mt,Qe){if(L===wn){_===!0&&(Ee(s.BLEND),_=!1);return}if(_===!1&&(ae(s.BLEND),_=!0),L!==pl){if(L!==m||Qe!==M){if((f!==Hn||S!==Hn)&&(s.blendEquation(s.FUNC_ADD),f=Hn,S=Hn),Qe)switch(L){case fi:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ba:s.blendFunc(s.ONE,s.ONE);break;case Ta:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case wa:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case fi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ba:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Ta:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case wa:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}T=null,b=null,D=null,w=null,R.set(0,0,0),P=0,m=L,M=Qe}return}de=de||oe,he=he||W,De=De||J,(oe!==f||de!==S)&&(s.blendEquationSeparate(Je[oe],Je[de]),f=oe,S=de),(W!==T||J!==b||he!==D||De!==w)&&(s.blendFuncSeparate(Be[W],Be[J],Be[he],Be[De]),T=W,b=J,D=he,w=De),(at.equals(R)===!1||Mt!==P)&&(s.blendColor(at.r,at.g,at.b,Mt),R.copy(at),P=Mt),m=L,M=!1}function Bt(L,oe){L.side===Jt?Ee(s.CULL_FACE):ae(s.CULL_FACE);let W=L.side===It;oe&&(W=!W),Ge(W),L.blending===fi&&L.transparent===!1?C(wn):C(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);const J=L.stencilWrite;o.setTest(J),J&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),it(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?ae(s.SAMPLE_ALPHA_TO_COVERAGE):Ee(s.SAMPLE_ALPHA_TO_COVERAGE)}function Ge(L){v!==L&&(L?s.frontFace(s.CW):s.frontFace(s.CCW),v=L)}function Ve(L){L!==dl?(ae(s.CULL_FACE),L!==A&&(L===Ea?s.cullFace(s.BACK):L===ul?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ee(s.CULL_FACE),A=L}function Me(L){L!==G&&($&&s.lineWidth(L),G=L)}function it(L,oe,W){L?(ae(s.POLYGON_OFFSET_FILL),(N!==oe||X!==W)&&(s.polygonOffset(oe,W),N=oe,X=W)):Ee(s.POLYGON_OFFSET_FILL)}function ye(L){L?ae(s.SCISSOR_TEST):Ee(s.SCISSOR_TEST)}function E(L){L===void 0&&(L=s.TEXTURE0+K-1),ie!==L&&(s.activeTexture(L),ie=L)}function x(L,oe,W){W===void 0&&(ie===null?W=s.TEXTURE0+K-1:W=ie);let J=se[W];J===void 0&&(J={type:void 0,texture:void 0},se[W]=J),(J.type!==L||J.texture!==oe)&&(ie!==W&&(s.activeTexture(W),ie=W),s.bindTexture(L,oe||xe[L]),J.type=L,J.texture=oe)}function F(){const L=se[ie];L!==void 0&&L.type!==void 0&&(s.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function Z(){try{s.compressedTexImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Q(){try{s.compressedTexImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function j(){try{s.texSubImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ve(){try{s.texSubImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ce(){try{s.compressedTexSubImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function fe(){try{s.compressedTexSubImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function qe(){try{s.texStorage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ne(){try{s.texStorage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function pe(){try{s.texImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Ae(){try{s.texImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Ce(L){Fe.equals(L)===!1&&(s.scissor(L.x,L.y,L.z,L.w),Fe.copy(L))}function me(L){Y.equals(L)===!1&&(s.viewport(L.x,L.y,L.z,L.w),Y.copy(L))}function We(L,oe){let W=c.get(oe);W===void 0&&(W=new WeakMap,c.set(oe,W));let J=W.get(L);J===void 0&&(J=s.getUniformBlockIndex(oe,L.name),W.set(L,J))}function Ne(L,oe){const J=c.get(oe).get(L);l.get(oe)!==J&&(s.uniformBlockBinding(oe,J,L.__bindingPointIndex),l.set(oe,J))}function nt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},ie=null,se={},d={},u=new WeakMap,p=[],g=null,_=!1,m=null,f=null,T=null,b=null,S=null,D=null,w=null,R=new ke(0,0,0),P=0,M=!1,v=null,A=null,G=null,N=null,X=null,Fe.set(0,0,s.canvas.width,s.canvas.height),Y.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ae,disable:Ee,bindFramebuffer:He,drawBuffers:we,useProgram:st,setBlending:C,setMaterial:Bt,setFlipSided:Ge,setCullFace:Ve,setLineWidth:Me,setPolygonOffset:it,setScissorTest:ye,activeTexture:E,bindTexture:x,unbindTexture:F,compressedTexImage2D:Z,compressedTexImage3D:Q,texImage2D:pe,texImage3D:Ae,updateUBOMapping:We,uniformBlockBinding:Ne,texStorage2D:qe,texStorage3D:ne,texSubImage2D:j,texSubImage3D:ve,compressedTexSubImage2D:ce,compressedTexSubImage3D:fe,scissor:Ce,viewport:me,reset:nt}}function fp(s,e,t,n,i,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ze,h=new WeakMap;let d;const u=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,x){return p?new OffscreenCanvas(E,x):Ts("canvas")}function _(E,x,F){let Z=1;const Q=ye(E);if((Q.width>F||Q.height>F)&&(Z=F/Math.max(Q.width,Q.height)),Z<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){const j=Math.floor(Z*Q.width),ve=Math.floor(Z*Q.height);d===void 0&&(d=g(j,ve));const ce=x?g(j,ve):d;return ce.width=j,ce.height=ve,ce.getContext("2d").drawImage(E,0,0,j,ve),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+j+"x"+ve+")."),ce}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),E;return E}function m(E){return E.generateMipmaps}function f(E){s.generateMipmap(E)}function T(E){return E.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?s.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function b(E,x,F,Z,Q=!1){if(E!==null){if(s[E]!==void 0)return s[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let j=x;if(x===s.RED&&(F===s.FLOAT&&(j=s.R32F),F===s.HALF_FLOAT&&(j=s.R16F),F===s.UNSIGNED_BYTE&&(j=s.R8)),x===s.RED_INTEGER&&(F===s.UNSIGNED_BYTE&&(j=s.R8UI),F===s.UNSIGNED_SHORT&&(j=s.R16UI),F===s.UNSIGNED_INT&&(j=s.R32UI),F===s.BYTE&&(j=s.R8I),F===s.SHORT&&(j=s.R16I),F===s.INT&&(j=s.R32I)),x===s.RG&&(F===s.FLOAT&&(j=s.RG32F),F===s.HALF_FLOAT&&(j=s.RG16F),F===s.UNSIGNED_BYTE&&(j=s.RG8)),x===s.RG_INTEGER&&(F===s.UNSIGNED_BYTE&&(j=s.RG8UI),F===s.UNSIGNED_SHORT&&(j=s.RG16UI),F===s.UNSIGNED_INT&&(j=s.RG32UI),F===s.BYTE&&(j=s.RG8I),F===s.SHORT&&(j=s.RG16I),F===s.INT&&(j=s.RG32I)),x===s.RGB_INTEGER&&(F===s.UNSIGNED_BYTE&&(j=s.RGB8UI),F===s.UNSIGNED_SHORT&&(j=s.RGB16UI),F===s.UNSIGNED_INT&&(j=s.RGB32UI),F===s.BYTE&&(j=s.RGB8I),F===s.SHORT&&(j=s.RGB16I),F===s.INT&&(j=s.RGB32I)),x===s.RGBA_INTEGER&&(F===s.UNSIGNED_BYTE&&(j=s.RGBA8UI),F===s.UNSIGNED_SHORT&&(j=s.RGBA16UI),F===s.UNSIGNED_INT&&(j=s.RGBA32UI),F===s.BYTE&&(j=s.RGBA8I),F===s.SHORT&&(j=s.RGBA16I),F===s.INT&&(j=s.RGBA32I)),x===s.RGB&&F===s.UNSIGNED_INT_5_9_9_9_REV&&(j=s.RGB9_E5),x===s.RGBA){const ve=Q?Es:Ye.getTransfer(Z);F===s.FLOAT&&(j=s.RGBA32F),F===s.HALF_FLOAT&&(j=s.RGBA16F),F===s.UNSIGNED_BYTE&&(j=ve===tt?s.SRGB8_ALPHA8:s.RGBA8),F===s.UNSIGNED_SHORT_4_4_4_4&&(j=s.RGBA4),F===s.UNSIGNED_SHORT_5_5_5_1&&(j=s.RGB5_A1)}return(j===s.R16F||j===s.R32F||j===s.RG16F||j===s.RG32F||j===s.RGBA16F||j===s.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function S(E,x){let F;return E?x===null||x===$n||x===vi?F=s.DEPTH24_STENCIL8:x===dn?F=s.DEPTH32F_STENCIL8:x===Fi&&(F=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===$n||x===vi?F=s.DEPTH_COMPONENT24:x===dn?F=s.DEPTH_COMPONENT32F:x===Fi&&(F=s.DEPTH_COMPONENT16),F}function D(E,x){return m(E)===!0||E.isFramebufferTexture&&E.minFilter!==Ft&&E.minFilter!==en?Math.log2(Math.max(x.width,x.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?x.mipmaps.length:1}function w(E){const x=E.target;x.removeEventListener("dispose",w),P(x),x.isVideoTexture&&h.delete(x)}function R(E){const x=E.target;x.removeEventListener("dispose",R),v(x)}function P(E){const x=n.get(E);if(x.__webglInit===void 0)return;const F=E.source,Z=u.get(F);if(Z){const Q=Z[x.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&M(E),Object.keys(Z).length===0&&u.delete(F)}n.remove(E)}function M(E){const x=n.get(E);s.deleteTexture(x.__webglTexture);const F=E.source,Z=u.get(F);delete Z[x.__cacheKey],a.memory.textures--}function v(E){const x=n.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),n.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(x.__webglFramebuffer[Z]))for(let Q=0;Q<x.__webglFramebuffer[Z].length;Q++)s.deleteFramebuffer(x.__webglFramebuffer[Z][Q]);else s.deleteFramebuffer(x.__webglFramebuffer[Z]);x.__webglDepthbuffer&&s.deleteRenderbuffer(x.__webglDepthbuffer[Z])}else{if(Array.isArray(x.__webglFramebuffer))for(let Z=0;Z<x.__webglFramebuffer.length;Z++)s.deleteFramebuffer(x.__webglFramebuffer[Z]);else s.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&s.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&s.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let Z=0;Z<x.__webglColorRenderbuffer.length;Z++)x.__webglColorRenderbuffer[Z]&&s.deleteRenderbuffer(x.__webglColorRenderbuffer[Z]);x.__webglDepthRenderbuffer&&s.deleteRenderbuffer(x.__webglDepthRenderbuffer)}const F=E.textures;for(let Z=0,Q=F.length;Z<Q;Z++){const j=n.get(F[Z]);j.__webglTexture&&(s.deleteTexture(j.__webglTexture),a.memory.textures--),n.remove(F[Z])}n.remove(E)}let A=0;function G(){A=0}function N(){const E=A;return E>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+i.maxTextures),A+=1,E}function X(E){const x=[];return x.push(E.wrapS),x.push(E.wrapT),x.push(E.wrapR||0),x.push(E.magFilter),x.push(E.minFilter),x.push(E.anisotropy),x.push(E.internalFormat),x.push(E.format),x.push(E.type),x.push(E.generateMipmaps),x.push(E.premultiplyAlpha),x.push(E.flipY),x.push(E.unpackAlignment),x.push(E.colorSpace),x.join()}function K(E,x){const F=n.get(E);if(E.isVideoTexture&&Me(E),E.isRenderTargetTexture===!1&&E.version>0&&F.__version!==E.version){const Z=E.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(F,E,x);return}}t.bindTexture(s.TEXTURE_2D,F.__webglTexture,s.TEXTURE0+x)}function $(E,x){const F=n.get(E);if(E.version>0&&F.__version!==E.version){Y(F,E,x);return}t.bindTexture(s.TEXTURE_2D_ARRAY,F.__webglTexture,s.TEXTURE0+x)}function V(E,x){const F=n.get(E);if(E.version>0&&F.__version!==E.version){Y(F,E,x);return}t.bindTexture(s.TEXTURE_3D,F.__webglTexture,s.TEXTURE0+x)}function z(E,x){const F=n.get(E);if(E.version>0&&F.__version!==E.version){te(F,E,x);return}t.bindTexture(s.TEXTURE_CUBE_MAP,F.__webglTexture,s.TEXTURE0+x)}const ie={[Tr]:s.REPEAT,[Vn]:s.CLAMP_TO_EDGE,[wr]:s.MIRRORED_REPEAT},se={[Ft]:s.NEAREST,[Hl]:s.NEAREST_MIPMAP_NEAREST,[qi]:s.NEAREST_MIPMAP_LINEAR,[en]:s.LINEAR,[Fs]:s.LINEAR_MIPMAP_NEAREST,[Wn]:s.LINEAR_MIPMAP_LINEAR},_e={[ql]:s.NEVER,[Zl]:s.ALWAYS,[$l]:s.LESS,[Bo]:s.LEQUAL,[Xl]:s.EQUAL,[jl]:s.GEQUAL,[Yl]:s.GREATER,[Kl]:s.NOTEQUAL};function Ie(E,x){if(x.type===dn&&e.has("OES_texture_float_linear")===!1&&(x.magFilter===en||x.magFilter===Fs||x.magFilter===qi||x.magFilter===Wn||x.minFilter===en||x.minFilter===Fs||x.minFilter===qi||x.minFilter===Wn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(E,s.TEXTURE_WRAP_S,ie[x.wrapS]),s.texParameteri(E,s.TEXTURE_WRAP_T,ie[x.wrapT]),(E===s.TEXTURE_3D||E===s.TEXTURE_2D_ARRAY)&&s.texParameteri(E,s.TEXTURE_WRAP_R,ie[x.wrapR]),s.texParameteri(E,s.TEXTURE_MAG_FILTER,se[x.magFilter]),s.texParameteri(E,s.TEXTURE_MIN_FILTER,se[x.minFilter]),x.compareFunction&&(s.texParameteri(E,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(E,s.TEXTURE_COMPARE_FUNC,_e[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Ft||x.minFilter!==qi&&x.minFilter!==Wn||x.type===dn&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){const F=e.get("EXT_texture_filter_anisotropic");s.texParameterf(E,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,i.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function Fe(E,x){let F=!1;E.__webglInit===void 0&&(E.__webglInit=!0,x.addEventListener("dispose",w));const Z=x.source;let Q=u.get(Z);Q===void 0&&(Q={},u.set(Z,Q));const j=X(x);if(j!==E.__cacheKey){Q[j]===void 0&&(Q[j]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,F=!0),Q[j].usedTimes++;const ve=Q[E.__cacheKey];ve!==void 0&&(Q[E.__cacheKey].usedTimes--,ve.usedTimes===0&&M(x)),E.__cacheKey=j,E.__webglTexture=Q[j].texture}return F}function Y(E,x,F){let Z=s.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(Z=s.TEXTURE_2D_ARRAY),x.isData3DTexture&&(Z=s.TEXTURE_3D);const Q=Fe(E,x),j=x.source;t.bindTexture(Z,E.__webglTexture,s.TEXTURE0+F);const ve=n.get(j);if(j.version!==ve.__version||Q===!0){t.activeTexture(s.TEXTURE0+F);const ce=Ye.getPrimaries(Ye.workingColorSpace),fe=x.colorSpace===Tn?null:Ye.getPrimaries(x.colorSpace),qe=x.colorSpace===Tn||ce===fe?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,x.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,x.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,qe);let ne=_(x.image,!1,i.maxTextureSize);ne=it(x,ne);const pe=r.convert(x.format,x.colorSpace),Ae=r.convert(x.type);let Ce=b(x.internalFormat,pe,Ae,x.colorSpace,x.isVideoTexture);Ie(Z,x);let me;const We=x.mipmaps,Ne=x.isVideoTexture!==!0,nt=ve.__version===void 0||Q===!0,L=j.dataReady,oe=D(x,ne);if(x.isDepthTexture)Ce=S(x.format===yi,x.type),nt&&(Ne?t.texStorage2D(s.TEXTURE_2D,1,Ce,ne.width,ne.height):t.texImage2D(s.TEXTURE_2D,0,Ce,ne.width,ne.height,0,pe,Ae,null));else if(x.isDataTexture)if(We.length>0){Ne&&nt&&t.texStorage2D(s.TEXTURE_2D,oe,Ce,We[0].width,We[0].height);for(let W=0,J=We.length;W<J;W++)me=We[W],Ne?L&&t.texSubImage2D(s.TEXTURE_2D,W,0,0,me.width,me.height,pe,Ae,me.data):t.texImage2D(s.TEXTURE_2D,W,Ce,me.width,me.height,0,pe,Ae,me.data);x.generateMipmaps=!1}else Ne?(nt&&t.texStorage2D(s.TEXTURE_2D,oe,Ce,ne.width,ne.height),L&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,ne.width,ne.height,pe,Ae,ne.data)):t.texImage2D(s.TEXTURE_2D,0,Ce,ne.width,ne.height,0,pe,Ae,ne.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){Ne&&nt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,oe,Ce,We[0].width,We[0].height,ne.depth);for(let W=0,J=We.length;W<J;W++)if(me=We[W],x.format!==jt)if(pe!==null)if(Ne){if(L)if(x.layerUpdates.size>0){const de=Ka(me.width,me.height,x.format,x.type);for(const he of x.layerUpdates){const De=me.data.subarray(he*de/me.data.BYTES_PER_ELEMENT,(he+1)*de/me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,W,0,0,he,me.width,me.height,1,pe,De)}x.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,W,0,0,0,me.width,me.height,ne.depth,pe,me.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,W,Ce,me.width,me.height,ne.depth,0,me.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ne?L&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,W,0,0,0,me.width,me.height,ne.depth,pe,Ae,me.data):t.texImage3D(s.TEXTURE_2D_ARRAY,W,Ce,me.width,me.height,ne.depth,0,pe,Ae,me.data)}else{Ne&&nt&&t.texStorage2D(s.TEXTURE_2D,oe,Ce,We[0].width,We[0].height);for(let W=0,J=We.length;W<J;W++)me=We[W],x.format!==jt?pe!==null?Ne?L&&t.compressedTexSubImage2D(s.TEXTURE_2D,W,0,0,me.width,me.height,pe,me.data):t.compressedTexImage2D(s.TEXTURE_2D,W,Ce,me.width,me.height,0,me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ne?L&&t.texSubImage2D(s.TEXTURE_2D,W,0,0,me.width,me.height,pe,Ae,me.data):t.texImage2D(s.TEXTURE_2D,W,Ce,me.width,me.height,0,pe,Ae,me.data)}else if(x.isDataArrayTexture)if(Ne){if(nt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,oe,Ce,ne.width,ne.height,ne.depth),L)if(x.layerUpdates.size>0){const W=Ka(ne.width,ne.height,x.format,x.type);for(const J of x.layerUpdates){const de=ne.data.subarray(J*W/ne.data.BYTES_PER_ELEMENT,(J+1)*W/ne.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,J,ne.width,ne.height,1,pe,Ae,de)}x.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,pe,Ae,ne.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Ce,ne.width,ne.height,ne.depth,0,pe,Ae,ne.data);else if(x.isData3DTexture)Ne?(nt&&t.texStorage3D(s.TEXTURE_3D,oe,Ce,ne.width,ne.height,ne.depth),L&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,pe,Ae,ne.data)):t.texImage3D(s.TEXTURE_3D,0,Ce,ne.width,ne.height,ne.depth,0,pe,Ae,ne.data);else if(x.isFramebufferTexture){if(nt)if(Ne)t.texStorage2D(s.TEXTURE_2D,oe,Ce,ne.width,ne.height);else{let W=ne.width,J=ne.height;for(let de=0;de<oe;de++)t.texImage2D(s.TEXTURE_2D,de,Ce,W,J,0,pe,Ae,null),W>>=1,J>>=1}}else if(We.length>0){if(Ne&&nt){const W=ye(We[0]);t.texStorage2D(s.TEXTURE_2D,oe,Ce,W.width,W.height)}for(let W=0,J=We.length;W<J;W++)me=We[W],Ne?L&&t.texSubImage2D(s.TEXTURE_2D,W,0,0,pe,Ae,me):t.texImage2D(s.TEXTURE_2D,W,Ce,pe,Ae,me);x.generateMipmaps=!1}else if(Ne){if(nt){const W=ye(ne);t.texStorage2D(s.TEXTURE_2D,oe,Ce,W.width,W.height)}L&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,pe,Ae,ne)}else t.texImage2D(s.TEXTURE_2D,0,Ce,pe,Ae,ne);m(x)&&f(Z),ve.__version=j.version,x.onUpdate&&x.onUpdate(x)}E.__version=x.version}function te(E,x,F){if(x.image.length!==6)return;const Z=Fe(E,x),Q=x.source;t.bindTexture(s.TEXTURE_CUBE_MAP,E.__webglTexture,s.TEXTURE0+F);const j=n.get(Q);if(Q.version!==j.__version||Z===!0){t.activeTexture(s.TEXTURE0+F);const ve=Ye.getPrimaries(Ye.workingColorSpace),ce=x.colorSpace===Tn?null:Ye.getPrimaries(x.colorSpace),fe=x.colorSpace===Tn||ve===ce?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,x.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,x.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,fe);const qe=x.isCompressedTexture||x.image[0].isCompressedTexture,ne=x.image[0]&&x.image[0].isDataTexture,pe=[];for(let J=0;J<6;J++)!qe&&!ne?pe[J]=_(x.image[J],!0,i.maxCubemapSize):pe[J]=ne?x.image[J].image:x.image[J],pe[J]=it(x,pe[J]);const Ae=pe[0],Ce=r.convert(x.format,x.colorSpace),me=r.convert(x.type),We=b(x.internalFormat,Ce,me,x.colorSpace),Ne=x.isVideoTexture!==!0,nt=j.__version===void 0||Z===!0,L=Q.dataReady;let oe=D(x,Ae);Ie(s.TEXTURE_CUBE_MAP,x);let W;if(qe){Ne&&nt&&t.texStorage2D(s.TEXTURE_CUBE_MAP,oe,We,Ae.width,Ae.height);for(let J=0;J<6;J++){W=pe[J].mipmaps;for(let de=0;de<W.length;de++){const he=W[de];x.format!==jt?Ce!==null?Ne?L&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,de,0,0,he.width,he.height,Ce,he.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,de,We,he.width,he.height,0,he.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ne?L&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,de,0,0,he.width,he.height,Ce,me,he.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,de,We,he.width,he.height,0,Ce,me,he.data)}}}else{if(W=x.mipmaps,Ne&&nt){W.length>0&&oe++;const J=ye(pe[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,oe,We,J.width,J.height)}for(let J=0;J<6;J++)if(ne){Ne?L&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,pe[J].width,pe[J].height,Ce,me,pe[J].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,We,pe[J].width,pe[J].height,0,Ce,me,pe[J].data);for(let de=0;de<W.length;de++){const De=W[de].image[J].image;Ne?L&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,de+1,0,0,De.width,De.height,Ce,me,De.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,de+1,We,De.width,De.height,0,Ce,me,De.data)}}else{Ne?L&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Ce,me,pe[J]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,We,Ce,me,pe[J]);for(let de=0;de<W.length;de++){const he=W[de];Ne?L&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,de+1,0,0,Ce,me,he.image[J]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,de+1,We,Ce,me,he.image[J])}}}m(x)&&f(s.TEXTURE_CUBE_MAP),j.__version=Q.version,x.onUpdate&&x.onUpdate(x)}E.__version=x.version}function xe(E,x,F,Z,Q,j){const ve=r.convert(F.format,F.colorSpace),ce=r.convert(F.type),fe=b(F.internalFormat,ve,ce,F.colorSpace),qe=n.get(x),ne=n.get(F);if(ne.__renderTarget=x,!qe.__hasExternalTextures){const pe=Math.max(1,x.width>>j),Ae=Math.max(1,x.height>>j);Q===s.TEXTURE_3D||Q===s.TEXTURE_2D_ARRAY?t.texImage3D(Q,j,fe,pe,Ae,x.depth,0,ve,ce,null):t.texImage2D(Q,j,fe,pe,Ae,0,ve,ce,null)}t.bindFramebuffer(s.FRAMEBUFFER,E),Ve(x)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Z,Q,ne.__webglTexture,0,Ge(x)):(Q===s.TEXTURE_2D||Q>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,Z,Q,ne.__webglTexture,j),t.bindFramebuffer(s.FRAMEBUFFER,null)}function ae(E,x,F){if(s.bindRenderbuffer(s.RENDERBUFFER,E),x.depthBuffer){const Z=x.depthTexture,Q=Z&&Z.isDepthTexture?Z.type:null,j=S(x.stencilBuffer,Q),ve=x.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ce=Ge(x);Ve(x)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ce,j,x.width,x.height):F?s.renderbufferStorageMultisample(s.RENDERBUFFER,ce,j,x.width,x.height):s.renderbufferStorage(s.RENDERBUFFER,j,x.width,x.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,ve,s.RENDERBUFFER,E)}else{const Z=x.textures;for(let Q=0;Q<Z.length;Q++){const j=Z[Q],ve=r.convert(j.format,j.colorSpace),ce=r.convert(j.type),fe=b(j.internalFormat,ve,ce,j.colorSpace),qe=Ge(x);F&&Ve(x)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,qe,fe,x.width,x.height):Ve(x)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,qe,fe,x.width,x.height):s.renderbufferStorage(s.RENDERBUFFER,fe,x.width,x.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ee(E,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,E),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Z=n.get(x.depthTexture);Z.__renderTarget=x,(!Z.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),K(x.depthTexture,0);const Q=Z.__webglTexture,j=Ge(x);if(x.depthTexture.format===pi)Ve(x)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Q,0,j):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Q,0);else if(x.depthTexture.format===yi)Ve(x)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Q,0,j):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function He(E){const x=n.get(E),F=E.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==E.depthTexture){const Z=E.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),Z){const Q=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,Z.removeEventListener("dispose",Q)};Z.addEventListener("dispose",Q),x.__depthDisposeCallback=Q}x.__boundDepthTexture=Z}if(E.depthTexture&&!x.__autoAllocateDepthBuffer){if(F)throw new Error("target.depthTexture not supported in Cube render targets");Ee(x.__webglFramebuffer,E)}else if(F){x.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(t.bindFramebuffer(s.FRAMEBUFFER,x.__webglFramebuffer[Z]),x.__webglDepthbuffer[Z]===void 0)x.__webglDepthbuffer[Z]=s.createRenderbuffer(),ae(x.__webglDepthbuffer[Z],E,!1);else{const Q=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,j=x.__webglDepthbuffer[Z];s.bindRenderbuffer(s.RENDERBUFFER,j),s.framebufferRenderbuffer(s.FRAMEBUFFER,Q,s.RENDERBUFFER,j)}}else if(t.bindFramebuffer(s.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=s.createRenderbuffer(),ae(x.__webglDepthbuffer,E,!1);else{const Z=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Q=x.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Q),s.framebufferRenderbuffer(s.FRAMEBUFFER,Z,s.RENDERBUFFER,Q)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function we(E,x,F){const Z=n.get(E);x!==void 0&&xe(Z.__webglFramebuffer,E,E.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),F!==void 0&&He(E)}function st(E){const x=E.texture,F=n.get(E),Z=n.get(x);E.addEventListener("dispose",R);const Q=E.textures,j=E.isWebGLCubeRenderTarget===!0,ve=Q.length>1;if(ve||(Z.__webglTexture===void 0&&(Z.__webglTexture=s.createTexture()),Z.__version=x.version,a.memory.textures++),j){F.__webglFramebuffer=[];for(let ce=0;ce<6;ce++)if(x.mipmaps&&x.mipmaps.length>0){F.__webglFramebuffer[ce]=[];for(let fe=0;fe<x.mipmaps.length;fe++)F.__webglFramebuffer[ce][fe]=s.createFramebuffer()}else F.__webglFramebuffer[ce]=s.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){F.__webglFramebuffer=[];for(let ce=0;ce<x.mipmaps.length;ce++)F.__webglFramebuffer[ce]=s.createFramebuffer()}else F.__webglFramebuffer=s.createFramebuffer();if(ve)for(let ce=0,fe=Q.length;ce<fe;ce++){const qe=n.get(Q[ce]);qe.__webglTexture===void 0&&(qe.__webglTexture=s.createTexture(),a.memory.textures++)}if(E.samples>0&&Ve(E)===!1){F.__webglMultisampledFramebuffer=s.createFramebuffer(),F.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let ce=0;ce<Q.length;ce++){const fe=Q[ce];F.__webglColorRenderbuffer[ce]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,F.__webglColorRenderbuffer[ce]);const qe=r.convert(fe.format,fe.colorSpace),ne=r.convert(fe.type),pe=b(fe.internalFormat,qe,ne,fe.colorSpace,E.isXRRenderTarget===!0),Ae=Ge(E);s.renderbufferStorageMultisample(s.RENDERBUFFER,Ae,pe,E.width,E.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ce,s.RENDERBUFFER,F.__webglColorRenderbuffer[ce])}s.bindRenderbuffer(s.RENDERBUFFER,null),E.depthBuffer&&(F.__webglDepthRenderbuffer=s.createRenderbuffer(),ae(F.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(j){t.bindTexture(s.TEXTURE_CUBE_MAP,Z.__webglTexture),Ie(s.TEXTURE_CUBE_MAP,x);for(let ce=0;ce<6;ce++)if(x.mipmaps&&x.mipmaps.length>0)for(let fe=0;fe<x.mipmaps.length;fe++)xe(F.__webglFramebuffer[ce][fe],E,x,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ce,fe);else xe(F.__webglFramebuffer[ce],E,x,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0);m(x)&&f(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ve){for(let ce=0,fe=Q.length;ce<fe;ce++){const qe=Q[ce],ne=n.get(qe);t.bindTexture(s.TEXTURE_2D,ne.__webglTexture),Ie(s.TEXTURE_2D,qe),xe(F.__webglFramebuffer,E,qe,s.COLOR_ATTACHMENT0+ce,s.TEXTURE_2D,0),m(qe)&&f(s.TEXTURE_2D)}t.unbindTexture()}else{let ce=s.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(ce=E.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ce,Z.__webglTexture),Ie(ce,x),x.mipmaps&&x.mipmaps.length>0)for(let fe=0;fe<x.mipmaps.length;fe++)xe(F.__webglFramebuffer[fe],E,x,s.COLOR_ATTACHMENT0,ce,fe);else xe(F.__webglFramebuffer,E,x,s.COLOR_ATTACHMENT0,ce,0);m(x)&&f(ce),t.unbindTexture()}E.depthBuffer&&He(E)}function Je(E){const x=E.textures;for(let F=0,Z=x.length;F<Z;F++){const Q=x[F];if(m(Q)){const j=T(E),ve=n.get(Q).__webglTexture;t.bindTexture(j,ve),f(j),t.unbindTexture()}}}const Be=[],C=[];function Bt(E){if(E.samples>0){if(Ve(E)===!1){const x=E.textures,F=E.width,Z=E.height;let Q=s.COLOR_BUFFER_BIT;const j=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ve=n.get(E),ce=x.length>1;if(ce)for(let fe=0;fe<x.length;fe++)t.bindFramebuffer(s.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+fe,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,ve.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+fe,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,ve.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let fe=0;fe<x.length;fe++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(Q|=s.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(Q|=s.STENCIL_BUFFER_BIT)),ce){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,ve.__webglColorRenderbuffer[fe]);const qe=n.get(x[fe]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,qe,0)}s.blitFramebuffer(0,0,F,Z,0,0,F,Z,Q,s.NEAREST),l===!0&&(Be.length=0,C.length=0,Be.push(s.COLOR_ATTACHMENT0+fe),E.depthBuffer&&E.resolveDepthBuffer===!1&&(Be.push(j),C.push(j),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,C)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Be))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ce)for(let fe=0;fe<x.length;fe++){t.bindFramebuffer(s.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+fe,s.RENDERBUFFER,ve.__webglColorRenderbuffer[fe]);const qe=n.get(x[fe]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,ve.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+fe,s.TEXTURE_2D,qe,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ve.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&l){const x=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[x])}}}function Ge(E){return Math.min(i.maxSamples,E.samples)}function Ve(E){const x=n.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function Me(E){const x=a.render.frame;h.get(E)!==x&&(h.set(E,x),E.update())}function it(E,x){const F=E.colorSpace,Z=E.format,Q=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||F!==Mi&&F!==Tn&&(Ye.getTransfer(F)===tt?(Z!==jt||Q!==gn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",F)),x}function ye(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=N,this.resetTextureUnits=G,this.setTexture2D=K,this.setTexture2DArray=$,this.setTexture3D=V,this.setTextureCube=z,this.rebindTextures=we,this.setupRenderTarget=st,this.updateRenderTargetMipmap=Je,this.updateMultisampleRenderTarget=Bt,this.setupDepthRenderbuffer=He,this.setupFrameBufferTexture=xe,this.useMultisampledRTT=Ve}function pp(s,e){function t(n,i=Tn){let r;const a=Ye.getTransfer(i);if(n===gn)return s.UNSIGNED_BYTE;if(n===ra)return s.UNSIGNED_SHORT_4_4_4_4;if(n===aa)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Co)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Ao)return s.BYTE;if(n===Ro)return s.SHORT;if(n===Fi)return s.UNSIGNED_SHORT;if(n===sa)return s.INT;if(n===$n)return s.UNSIGNED_INT;if(n===dn)return s.FLOAT;if(n===Bi)return s.HALF_FLOAT;if(n===Po)return s.ALPHA;if(n===Lo)return s.RGB;if(n===jt)return s.RGBA;if(n===Io)return s.LUMINANCE;if(n===Do)return s.LUMINANCE_ALPHA;if(n===pi)return s.DEPTH_COMPONENT;if(n===yi)return s.DEPTH_STENCIL;if(n===Uo)return s.RED;if(n===oa)return s.RED_INTEGER;if(n===No)return s.RG;if(n===la)return s.RG_INTEGER;if(n===ca)return s.RGBA_INTEGER;if(n===ms||n===gs||n===_s||n===xs)if(a===tt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ms)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===gs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===_s)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===xs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ms)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===gs)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===_s)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===xs)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ar||n===Rr||n===Cr||n===Pr)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ar)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Rr)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Cr)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Pr)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Lr||n===Ir||n===Dr)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Lr||n===Ir)return a===tt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Dr)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ur||n===Nr||n===Or||n===Fr||n===Br||n===kr||n===zr||n===Hr||n===Gr||n===Vr||n===Wr||n===qr||n===$r||n===Xr)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ur)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Nr)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Or)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Fr)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Br)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===kr)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===zr)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Hr)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Gr)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Vr)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Wr)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===qr)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===$r)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Xr)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===vs||n===Yr||n===Kr)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===vs)return a===tt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Yr)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Kr)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Oo||n===jr||n===Zr||n===Jr)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===vs)return r.COMPRESSED_RED_RGTC1_EXT;if(n===jr)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Zr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Jr)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===vi?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}const mp=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,gp=`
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

}`;class _p{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const i=new Ct,r=e.properties.get(i);r.__webglTexture=t.texture,(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Cn({vertexShader:mp,fragmentShader:gp,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Rt(new Is(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class xp extends Ei{constructor(e,t){super();const n=this;let i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,p=null,g=null;const _=new _p,m=t.getContextAttributes();let f=null,T=null;const b=[],S=[],D=new Ze;let w=null;const R=new Gt;R.viewport=new ct;const P=new Gt;P.viewport=new ct;const M=[R,P],v=new Bc;let A=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let te=b[Y];return te===void 0&&(te=new rr,b[Y]=te),te.getTargetRaySpace()},this.getControllerGrip=function(Y){let te=b[Y];return te===void 0&&(te=new rr,b[Y]=te),te.getGripSpace()},this.getHand=function(Y){let te=b[Y];return te===void 0&&(te=new rr,b[Y]=te),te.getHandSpace()};function N(Y){const te=S.indexOf(Y.inputSource);if(te===-1)return;const xe=b[te];xe!==void 0&&(xe.update(Y.inputSource,Y.frame,c||a),xe.dispatchEvent({type:Y.type,data:Y.inputSource}))}function X(){i.removeEventListener("select",N),i.removeEventListener("selectstart",N),i.removeEventListener("selectend",N),i.removeEventListener("squeeze",N),i.removeEventListener("squeezestart",N),i.removeEventListener("squeezeend",N),i.removeEventListener("end",X),i.removeEventListener("inputsourceschange",K);for(let Y=0;Y<b.length;Y++){const te=S[Y];te!==null&&(S[Y]=null,b[Y].disconnect(te))}A=null,G=null,_.reset(),e.setRenderTarget(f),p=null,u=null,d=null,i=null,T=null,Fe.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(D.width,D.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(Y){if(i=Y,i!==null){if(f=e.getRenderTarget(),i.addEventListener("select",N),i.addEventListener("selectstart",N),i.addEventListener("selectend",N),i.addEventListener("squeeze",N),i.addEventListener("squeezestart",N),i.addEventListener("squeezeend",N),i.addEventListener("end",X),i.addEventListener("inputsourceschange",K),m.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(D),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let xe=null,ae=null,Ee=null;m.depth&&(Ee=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,xe=m.stencil?yi:pi,ae=m.stencil?vi:$n);const He={colorFormat:t.RGBA8,depthFormat:Ee,scaleFactor:r};d=new XRWebGLBinding(i,t),u=d.createProjectionLayer(He),i.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),T=new Xn(u.textureWidth,u.textureHeight,{format:jt,type:gn,depthTexture:new Yo(u.textureWidth,u.textureHeight,ae,void 0,void 0,void 0,void 0,void 0,void 0,xe),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{const xe={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(i,t,xe),i.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),T=new Xn(p.framebufferWidth,p.framebufferHeight,{format:jt,type:gn,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),Fe.setContext(i),Fe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function K(Y){for(let te=0;te<Y.removed.length;te++){const xe=Y.removed[te],ae=S.indexOf(xe);ae>=0&&(S[ae]=null,b[ae].disconnect(xe))}for(let te=0;te<Y.added.length;te++){const xe=Y.added[te];let ae=S.indexOf(xe);if(ae===-1){for(let He=0;He<b.length;He++)if(He>=S.length){S.push(xe),ae=He;break}else if(S[He]===null){S[He]=xe,ae=He;break}if(ae===-1)break}const Ee=b[ae];Ee&&Ee.connect(xe)}}const $=new O,V=new O;function z(Y,te,xe){$.setFromMatrixPosition(te.matrixWorld),V.setFromMatrixPosition(xe.matrixWorld);const ae=$.distanceTo(V),Ee=te.projectionMatrix.elements,He=xe.projectionMatrix.elements,we=Ee[14]/(Ee[10]-1),st=Ee[14]/(Ee[10]+1),Je=(Ee[9]+1)/Ee[5],Be=(Ee[9]-1)/Ee[5],C=(Ee[8]-1)/Ee[0],Bt=(He[8]+1)/He[0],Ge=we*C,Ve=we*Bt,Me=ae/(-C+Bt),it=Me*-C;if(te.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(it),Y.translateZ(Me),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Ee[10]===-1)Y.projectionMatrix.copy(te.projectionMatrix),Y.projectionMatrixInverse.copy(te.projectionMatrixInverse);else{const ye=we+Me,E=st+Me,x=Ge-it,F=Ve+(ae-it),Z=Je*st/E*ye,Q=Be*st/E*ye;Y.projectionMatrix.makePerspective(x,F,Z,Q,ye,E),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function ie(Y,te){te===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(te.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(i===null)return;let te=Y.near,xe=Y.far;_.texture!==null&&(_.depthNear>0&&(te=_.depthNear),_.depthFar>0&&(xe=_.depthFar)),v.near=P.near=R.near=te,v.far=P.far=R.far=xe,(A!==v.near||G!==v.far)&&(i.updateRenderState({depthNear:v.near,depthFar:v.far}),A=v.near,G=v.far),R.layers.mask=Y.layers.mask|2,P.layers.mask=Y.layers.mask|4,v.layers.mask=R.layers.mask|P.layers.mask;const ae=Y.parent,Ee=v.cameras;ie(v,ae);for(let He=0;He<Ee.length;He++)ie(Ee[He],ae);Ee.length===2?z(v,R,P):v.projectionMatrix.copy(R.projectionMatrix),se(Y,v,ae)};function se(Y,te,xe){xe===null?Y.matrix.copy(te.matrixWorld):(Y.matrix.copy(xe.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(te.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(te.projectionMatrix),Y.projectionMatrixInverse.copy(te.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Qr*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(Y){l=Y,u!==null&&(u.fixedFoveation=Y),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Y)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(v)};let _e=null;function Ie(Y,te){if(h=te.getViewerPose(c||a),g=te,h!==null){const xe=h.views;p!==null&&(e.setRenderTargetFramebuffer(T,p.framebuffer),e.setRenderTarget(T));let ae=!1;xe.length!==v.cameras.length&&(v.cameras.length=0,ae=!0);for(let we=0;we<xe.length;we++){const st=xe[we];let Je=null;if(p!==null)Je=p.getViewport(st);else{const C=d.getViewSubImage(u,st);Je=C.viewport,we===0&&(e.setRenderTargetTextures(T,C.colorTexture,u.ignoreDepthValues?void 0:C.depthStencilTexture),e.setRenderTarget(T))}let Be=M[we];Be===void 0&&(Be=new Gt,Be.layers.enable(we),Be.viewport=new ct,M[we]=Be),Be.matrix.fromArray(st.transform.matrix),Be.matrix.decompose(Be.position,Be.quaternion,Be.scale),Be.projectionMatrix.fromArray(st.projectionMatrix),Be.projectionMatrixInverse.copy(Be.projectionMatrix).invert(),Be.viewport.set(Je.x,Je.y,Je.width,Je.height),we===0&&(v.matrix.copy(Be.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),ae===!0&&v.cameras.push(Be)}const Ee=i.enabledFeatures;if(Ee&&Ee.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&d){const we=d.getDepthInformation(xe[0]);we&&we.isValid&&we.texture&&_.init(e,we,i.renderState)}}for(let xe=0;xe<b.length;xe++){const ae=S[xe],Ee=b[xe];ae!==null&&Ee!==void 0&&Ee.update(ae,te,c||a)}_e&&_e(Y,te),te.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:te}),g=null}const Fe=new Zo;Fe.setAnimationLoop(Ie),this.setAnimationLoop=function(Y){_e=Y},this.dispose=function(){}}}const Fn=new nn,vp=new ht;function yp(s,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,qo(s)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function i(m,f,T,b,S){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),d(m,f)):f.isMeshPhongMaterial?(r(m,f),h(m,f)):f.isMeshStandardMaterial?(r(m,f),u(m,f),f.isMeshPhysicalMaterial&&p(m,f,S)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),_(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(a(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?l(m,f,T,b):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===It&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===It&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);const T=e.get(f),b=T.envMap,S=T.envMapRotation;b&&(m.envMap.value=b,Fn.copy(S),Fn.x*=-1,Fn.y*=-1,Fn.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Fn.y*=-1,Fn.z*=-1),m.envMapRotation.value.setFromMatrix4(vp.makeRotationFromEuler(Fn)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function a(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,T,b){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*T,m.scale.value=b*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function d(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function u(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,T){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===It&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=T.texture,m.transmissionSamplerSize.value.set(T.width,T.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function _(m,f){const T=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(T.matrixWorld),m.nearDistance.value=T.shadow.camera.near,m.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Mp(s,e,t,n){let i={},r={},a=[];const o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(T,b){const S=b.program;n.uniformBlockBinding(T,S)}function c(T,b){let S=i[T.id];S===void 0&&(g(T),S=h(T),i[T.id]=S,T.addEventListener("dispose",m));const D=b.program;n.updateUBOMapping(T,D);const w=e.render.frame;r[T.id]!==w&&(u(T),r[T.id]=w)}function h(T){const b=d();T.__bindingPointIndex=b;const S=s.createBuffer(),D=T.__size,w=T.usage;return s.bindBuffer(s.UNIFORM_BUFFER,S),s.bufferData(s.UNIFORM_BUFFER,D,w),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,b,S),S}function d(){for(let T=0;T<o;T++)if(a.indexOf(T)===-1)return a.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(T){const b=i[T.id],S=T.uniforms,D=T.__cache;s.bindBuffer(s.UNIFORM_BUFFER,b);for(let w=0,R=S.length;w<R;w++){const P=Array.isArray(S[w])?S[w]:[S[w]];for(let M=0,v=P.length;M<v;M++){const A=P[M];if(p(A,w,M,D)===!0){const G=A.__offset,N=Array.isArray(A.value)?A.value:[A.value];let X=0;for(let K=0;K<N.length;K++){const $=N[K],V=_($);typeof $=="number"||typeof $=="boolean"?(A.__data[0]=$,s.bufferSubData(s.UNIFORM_BUFFER,G+X,A.__data)):$.isMatrix3?(A.__data[0]=$.elements[0],A.__data[1]=$.elements[1],A.__data[2]=$.elements[2],A.__data[3]=0,A.__data[4]=$.elements[3],A.__data[5]=$.elements[4],A.__data[6]=$.elements[5],A.__data[7]=0,A.__data[8]=$.elements[6],A.__data[9]=$.elements[7],A.__data[10]=$.elements[8],A.__data[11]=0):($.toArray(A.__data,X),X+=V.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,G,A.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function p(T,b,S,D){const w=T.value,R=b+"_"+S;if(D[R]===void 0)return typeof w=="number"||typeof w=="boolean"?D[R]=w:D[R]=w.clone(),!0;{const P=D[R];if(typeof w=="number"||typeof w=="boolean"){if(P!==w)return D[R]=w,!0}else if(P.equals(w)===!1)return P.copy(w),!0}return!1}function g(T){const b=T.uniforms;let S=0;const D=16;for(let R=0,P=b.length;R<P;R++){const M=Array.isArray(b[R])?b[R]:[b[R]];for(let v=0,A=M.length;v<A;v++){const G=M[v],N=Array.isArray(G.value)?G.value:[G.value];for(let X=0,K=N.length;X<K;X++){const $=N[X],V=_($),z=S%D,ie=z%V.boundary,se=z+ie;S+=ie,se!==0&&D-se<V.storage&&(S+=D-se),G.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),G.__offset=S,S+=V.storage}}}const w=S%D;return w>0&&(S+=D-w),T.__size=S,T.__cache={},this}function _(T){const b={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(b.boundary=4,b.storage=4):T.isVector2?(b.boundary=8,b.storage=8):T.isVector3||T.isColor?(b.boundary=16,b.storage=12):T.isVector4?(b.boundary=16,b.storage=16):T.isMatrix3?(b.boundary=48,b.storage=48):T.isMatrix4?(b.boundary=64,b.storage=64):T.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",T),b}function m(T){const b=T.target;b.removeEventListener("dispose",m);const S=a.indexOf(b.__bindingPointIndex);a.splice(S,1),s.deleteBuffer(i[b.id]),delete i[b.id],delete r[b.id]}function f(){for(const T in i)s.deleteBuffer(i[T]);a=[],i={},r={}}return{bind:l,update:c,dispose:f}}class Sp{constructor(e={}){const{canvas:t=Ql(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,f=null;const T=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ot,this.toneMapping=An,this.toneMappingExposure=1;const S=this;let D=!1,w=0,R=0,P=null,M=-1,v=null;const A=new ct,G=new ct;let N=null;const X=new ke(0);let K=0,$=t.width,V=t.height,z=1,ie=null,se=null;const _e=new ct(0,0,$,V),Ie=new ct(0,0,$,V);let Fe=!1;const Y=new fa;let te=!1,xe=!1;this.transmissionResolutionScale=1;const ae=new ht,Ee=new ht,He=new O,we=new ct,st={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Je=!1;function Be(){return P===null?z:1}let C=n;function Bt(y,I){return t.getContext(y,I)}try{const y={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${na}`),t.addEventListener("webglcontextlost",J,!1),t.addEventListener("webglcontextrestored",de,!1),t.addEventListener("webglcontextcreationerror",he,!1),C===null){const I="webgl2";if(C=Bt(I,y),C===null)throw Bt(I)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(y){throw console.error("THREE.WebGLRenderer: "+y.message),y}let Ge,Ve,Me,it,ye,E,x,F,Z,Q,j,ve,ce,fe,qe,ne,pe,Ae,Ce,me,We,Ne,nt,L;function oe(){Ge=new Lu(C),Ge.init(),Ne=new pp(C,Ge),Ve=new bu(C,Ge,e,Ne),Me=new up(C,Ge),Ve.reverseDepthBuffer&&u&&Me.buffers.depth.setReversed(!0),it=new Uu(C),ye=new Qf,E=new fp(C,Ge,Me,ye,Ve,Ne,it),x=new wu(S),F=new Pu(S),Z=new zc(C),nt=new Su(C,Z),Q=new Iu(C,Z,it,nt),j=new Ou(C,Q,Z,it),Ce=new Nu(C,Ve,E),ne=new Tu(ye),ve=new Jf(S,x,F,Ge,Ve,nt,ne),ce=new yp(S,ye),fe=new tp,qe=new op(Ge),Ae=new Mu(S,x,F,Me,j,p,l),pe=new hp(S,j,Ve),L=new Mp(C,it,Ve,Me),me=new Eu(C,Ge,it),We=new Du(C,Ge,it),it.programs=ve.programs,S.capabilities=Ve,S.extensions=Ge,S.properties=ye,S.renderLists=fe,S.shadowMap=pe,S.state=Me,S.info=it}oe();const W=new xp(S,C);this.xr=W,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){const y=Ge.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){const y=Ge.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(y){y!==void 0&&(z=y,this.setSize($,V,!1))},this.getSize=function(y){return y.set($,V)},this.setSize=function(y,I,k=!0){if(W.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}$=y,V=I,t.width=Math.floor(y*z),t.height=Math.floor(I*z),k===!0&&(t.style.width=y+"px",t.style.height=I+"px"),this.setViewport(0,0,y,I)},this.getDrawingBufferSize=function(y){return y.set($*z,V*z).floor()},this.setDrawingBufferSize=function(y,I,k){$=y,V=I,z=k,t.width=Math.floor(y*k),t.height=Math.floor(I*k),this.setViewport(0,0,y,I)},this.getCurrentViewport=function(y){return y.copy(A)},this.getViewport=function(y){return y.copy(_e)},this.setViewport=function(y,I,k,H){y.isVector4?_e.set(y.x,y.y,y.z,y.w):_e.set(y,I,k,H),Me.viewport(A.copy(_e).multiplyScalar(z).round())},this.getScissor=function(y){return y.copy(Ie)},this.setScissor=function(y,I,k,H){y.isVector4?Ie.set(y.x,y.y,y.z,y.w):Ie.set(y,I,k,H),Me.scissor(G.copy(Ie).multiplyScalar(z).round())},this.getScissorTest=function(){return Fe},this.setScissorTest=function(y){Me.setScissorTest(Fe=y)},this.setOpaqueSort=function(y){ie=y},this.setTransparentSort=function(y){se=y},this.getClearColor=function(y){return y.copy(Ae.getClearColor())},this.setClearColor=function(){Ae.setClearColor(...arguments)},this.getClearAlpha=function(){return Ae.getClearAlpha()},this.setClearAlpha=function(){Ae.setClearAlpha(...arguments)},this.clear=function(y=!0,I=!0,k=!0){let H=0;if(y){let U=!1;if(P!==null){const ee=P.texture.format;U=ee===ca||ee===la||ee===oa}if(U){const ee=P.texture.type,le=ee===gn||ee===$n||ee===Fi||ee===vi||ee===ra||ee===aa,ue=Ae.getClearColor(),ge=Ae.getClearAlpha(),Pe=ue.r,Le=ue.g,Se=ue.b;le?(g[0]=Pe,g[1]=Le,g[2]=Se,g[3]=ge,C.clearBufferuiv(C.COLOR,0,g)):(_[0]=Pe,_[1]=Le,_[2]=Se,_[3]=ge,C.clearBufferiv(C.COLOR,0,_))}else H|=C.COLOR_BUFFER_BIT}I&&(H|=C.DEPTH_BUFFER_BIT),k&&(H|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",J,!1),t.removeEventListener("webglcontextrestored",de,!1),t.removeEventListener("webglcontextcreationerror",he,!1),Ae.dispose(),fe.dispose(),qe.dispose(),ye.dispose(),x.dispose(),F.dispose(),j.dispose(),nt.dispose(),L.dispose(),ve.dispose(),W.dispose(),W.removeEventListener("sessionstart",ga),W.removeEventListener("sessionend",_a),Pn.stop()};function J(y){y.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),D=!0}function de(){console.log("THREE.WebGLRenderer: Context Restored."),D=!1;const y=it.autoReset,I=pe.enabled,k=pe.autoUpdate,H=pe.needsUpdate,U=pe.type;oe(),it.autoReset=y,pe.enabled=I,pe.autoUpdate=k,pe.needsUpdate=H,pe.type=U}function he(y){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function De(y){const I=y.target;I.removeEventListener("dispose",De),at(I)}function at(y){Mt(y),ye.remove(y)}function Mt(y){const I=ye.get(y).programs;I!==void 0&&(I.forEach(function(k){ve.releaseProgram(k)}),y.isShaderMaterial&&ve.releaseShaderCache(y))}this.renderBufferDirect=function(y,I,k,H,U,ee){I===null&&(I=st);const le=U.isMesh&&U.matrixWorld.determinant()<0,ue=rl(y,I,k,H,U);Me.setMaterial(H,le);let ge=k.index,Pe=1;if(H.wireframe===!0){if(ge=Q.getWireframeAttribute(k),ge===void 0)return;Pe=2}const Le=k.drawRange,Se=k.attributes.position;let $e=Le.start*Pe,Ke=(Le.start+Le.count)*Pe;ee!==null&&($e=Math.max($e,ee.start*Pe),Ke=Math.min(Ke,(ee.start+ee.count)*Pe)),ge!==null?($e=Math.max($e,0),Ke=Math.min(Ke,ge.count)):Se!=null&&($e=Math.max($e,0),Ke=Math.min(Ke,Se.count));const dt=Ke-$e;if(dt<0||dt===1/0)return;nt.setup(U,H,ue,k,ge);let ot,Xe=me;if(ge!==null&&(ot=Z.get(ge),Xe=We,Xe.setIndex(ot)),U.isMesh)H.wireframe===!0?(Me.setLineWidth(H.wireframeLinewidth*Be()),Xe.setMode(C.LINES)):Xe.setMode(C.TRIANGLES);else if(U.isLine){let be=H.linewidth;be===void 0&&(be=1),Me.setLineWidth(be*Be()),U.isLineSegments?Xe.setMode(C.LINES):U.isLineLoop?Xe.setMode(C.LINE_LOOP):Xe.setMode(C.LINE_STRIP)}else U.isPoints?Xe.setMode(C.POINTS):U.isSprite&&Xe.setMode(C.TRIANGLES);if(U.isBatchedMesh)if(U._multiDrawInstances!==null)Bn("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Xe.renderMultiDrawInstances(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount,U._multiDrawInstances);else if(Ge.get("WEBGL_multi_draw"))Xe.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else{const be=U._multiDrawStarts,vt=U._multiDrawCounts,je=U._multiDrawCount,Wt=ge?Z.get(ge).bytesPerElement:1,Yn=ye.get(H).currentProgram.getUniforms();for(let Dt=0;Dt<je;Dt++)Yn.setValue(C,"_gl_DrawID",Dt),Xe.render(be[Dt]/Wt,vt[Dt])}else if(U.isInstancedMesh)Xe.renderInstances($e,dt,U.count);else if(k.isInstancedBufferGeometry){const be=k._maxInstanceCount!==void 0?k._maxInstanceCount:1/0,vt=Math.min(k.instanceCount,be);Xe.renderInstances($e,dt,vt)}else Xe.render($e,dt)};function Qe(y,I,k){y.transparent===!0&&y.side===Jt&&y.forceSinglePass===!1?(y.side=It,y.needsUpdate=!0,Wi(y,I,k),y.side=Rn,y.needsUpdate=!0,Wi(y,I,k),y.side=Jt):Wi(y,I,k)}this.compile=function(y,I,k=null){k===null&&(k=y),f=qe.get(k),f.init(I),b.push(f),k.traverseVisible(function(U){U.isLight&&U.layers.test(I.layers)&&(f.pushLight(U),U.castShadow&&f.pushShadow(U))}),y!==k&&y.traverseVisible(function(U){U.isLight&&U.layers.test(I.layers)&&(f.pushLight(U),U.castShadow&&f.pushShadow(U))}),f.setupLights();const H=new Set;return y.traverse(function(U){if(!(U.isMesh||U.isPoints||U.isLine||U.isSprite))return;const ee=U.material;if(ee)if(Array.isArray(ee))for(let le=0;le<ee.length;le++){const ue=ee[le];Qe(ue,k,U),H.add(ue)}else Qe(ee,k,U),H.add(ee)}),f=b.pop(),H},this.compileAsync=function(y,I,k=null){const H=this.compile(y,I,k);return new Promise(U=>{function ee(){if(H.forEach(function(le){ye.get(le).currentProgram.isReady()&&H.delete(le)}),H.size===0){U(y);return}setTimeout(ee,10)}Ge.get("KHR_parallel_shader_compile")!==null?ee():setTimeout(ee,10)})};let Vt=null;function sn(y){Vt&&Vt(y)}function ga(){Pn.stop()}function _a(){Pn.start()}const Pn=new Zo;Pn.setAnimationLoop(sn),typeof self<"u"&&Pn.setContext(self),this.setAnimationLoop=function(y){Vt=y,W.setAnimationLoop(y),y===null?Pn.stop():Pn.start()},W.addEventListener("sessionstart",ga),W.addEventListener("sessionend",_a),this.render=function(y,I){if(I!==void 0&&I.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),W.enabled===!0&&W.isPresenting===!0&&(W.cameraAutoUpdate===!0&&W.updateCamera(I),I=W.getCamera()),y.isScene===!0&&y.onBeforeRender(S,y,I,P),f=qe.get(y,b.length),f.init(I),b.push(f),Ee.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),Y.setFromProjectionMatrix(Ee),xe=this.localClippingEnabled,te=ne.init(this.clippingPlanes,xe),m=fe.get(y,T.length),m.init(),T.push(m),W.enabled===!0&&W.isPresenting===!0){const ee=S.xr.getDepthSensingMesh();ee!==null&&Ns(ee,I,-1/0,S.sortObjects)}Ns(y,I,0,S.sortObjects),m.finish(),S.sortObjects===!0&&m.sort(ie,se),Je=W.enabled===!1||W.isPresenting===!1||W.hasDepthSensing()===!1,Je&&Ae.addToRenderList(m,y),this.info.render.frame++,te===!0&&ne.beginShadows();const k=f.state.shadowsArray;pe.render(k,y,I),te===!0&&ne.endShadows(),this.info.autoReset===!0&&this.info.reset();const H=m.opaque,U=m.transmissive;if(f.setupLights(),I.isArrayCamera){const ee=I.cameras;if(U.length>0)for(let le=0,ue=ee.length;le<ue;le++){const ge=ee[le];va(H,U,y,ge)}Je&&Ae.render(y);for(let le=0,ue=ee.length;le<ue;le++){const ge=ee[le];xa(m,y,ge,ge.viewport)}}else U.length>0&&va(H,U,y,I),Je&&Ae.render(y),xa(m,y,I);P!==null&&R===0&&(E.updateMultisampleRenderTarget(P),E.updateRenderTargetMipmap(P)),y.isScene===!0&&y.onAfterRender(S,y,I),nt.resetDefaultState(),M=-1,v=null,b.pop(),b.length>0?(f=b[b.length-1],te===!0&&ne.setGlobalState(S.clippingPlanes,f.state.camera)):f=null,T.pop(),T.length>0?m=T[T.length-1]:m=null};function Ns(y,I,k,H){if(y.visible===!1)return;if(y.layers.test(I.layers)){if(y.isGroup)k=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(I);else if(y.isLight)f.pushLight(y),y.castShadow&&f.pushShadow(y);else if(y.isSprite){if(!y.frustumCulled||Y.intersectsSprite(y)){H&&we.setFromMatrixPosition(y.matrixWorld).applyMatrix4(Ee);const le=j.update(y),ue=y.material;ue.visible&&m.push(y,le,ue,k,we.z,null)}}else if((y.isMesh||y.isLine||y.isPoints)&&(!y.frustumCulled||Y.intersectsObject(y))){const le=j.update(y),ue=y.material;if(H&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),we.copy(y.boundingSphere.center)):(le.boundingSphere===null&&le.computeBoundingSphere(),we.copy(le.boundingSphere.center)),we.applyMatrix4(y.matrixWorld).applyMatrix4(Ee)),Array.isArray(ue)){const ge=le.groups;for(let Pe=0,Le=ge.length;Pe<Le;Pe++){const Se=ge[Pe],$e=ue[Se.materialIndex];$e&&$e.visible&&m.push(y,le,$e,k,we.z,Se)}}else ue.visible&&m.push(y,le,ue,k,we.z,null)}}const ee=y.children;for(let le=0,ue=ee.length;le<ue;le++)Ns(ee[le],I,k,H)}function xa(y,I,k,H){const U=y.opaque,ee=y.transmissive,le=y.transparent;f.setupLightsView(k),te===!0&&ne.setGlobalState(S.clippingPlanes,k),H&&Me.viewport(A.copy(H)),U.length>0&&Vi(U,I,k),ee.length>0&&Vi(ee,I,k),le.length>0&&Vi(le,I,k),Me.buffers.depth.setTest(!0),Me.buffers.depth.setMask(!0),Me.buffers.color.setMask(!0),Me.setPolygonOffset(!1)}function va(y,I,k,H){if((k.isScene===!0?k.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[H.id]===void 0&&(f.state.transmissionRenderTarget[H.id]=new Xn(1,1,{generateMipmaps:!0,type:Ge.has("EXT_color_buffer_half_float")||Ge.has("EXT_color_buffer_float")?Bi:gn,minFilter:Wn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ye.workingColorSpace}));const ee=f.state.transmissionRenderTarget[H.id],le=H.viewport||A;ee.setSize(le.z*S.transmissionResolutionScale,le.w*S.transmissionResolutionScale);const ue=S.getRenderTarget();S.setRenderTarget(ee),S.getClearColor(X),K=S.getClearAlpha(),K<1&&S.setClearColor(16777215,.5),S.clear(),Je&&Ae.render(k);const ge=S.toneMapping;S.toneMapping=An;const Pe=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),f.setupLightsView(H),te===!0&&ne.setGlobalState(S.clippingPlanes,H),Vi(y,k,H),E.updateMultisampleRenderTarget(ee),E.updateRenderTargetMipmap(ee),Ge.has("WEBGL_multisampled_render_to_texture")===!1){let Le=!1;for(let Se=0,$e=I.length;Se<$e;Se++){const Ke=I[Se],dt=Ke.object,ot=Ke.geometry,Xe=Ke.material,be=Ke.group;if(Xe.side===Jt&&dt.layers.test(H.layers)){const vt=Xe.side;Xe.side=It,Xe.needsUpdate=!0,ya(dt,k,H,ot,Xe,be),Xe.side=vt,Xe.needsUpdate=!0,Le=!0}}Le===!0&&(E.updateMultisampleRenderTarget(ee),E.updateRenderTargetMipmap(ee))}S.setRenderTarget(ue),S.setClearColor(X,K),Pe!==void 0&&(H.viewport=Pe),S.toneMapping=ge}function Vi(y,I,k){const H=I.isScene===!0?I.overrideMaterial:null;for(let U=0,ee=y.length;U<ee;U++){const le=y[U],ue=le.object,ge=le.geometry,Pe=H===null?le.material:H,Le=le.group;ue.layers.test(k.layers)&&ya(ue,I,k,ge,Pe,Le)}}function ya(y,I,k,H,U,ee){y.onBeforeRender(S,I,k,H,U,ee),y.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),U.onBeforeRender(S,I,k,H,y,ee),U.transparent===!0&&U.side===Jt&&U.forceSinglePass===!1?(U.side=It,U.needsUpdate=!0,S.renderBufferDirect(k,I,H,U,y,ee),U.side=Rn,U.needsUpdate=!0,S.renderBufferDirect(k,I,H,U,y,ee),U.side=Jt):S.renderBufferDirect(k,I,H,U,y,ee),y.onAfterRender(S,I,k,H,U,ee)}function Wi(y,I,k){I.isScene!==!0&&(I=st);const H=ye.get(y),U=f.state.lights,ee=f.state.shadowsArray,le=U.state.version,ue=ve.getParameters(y,U.state,ee,I,k),ge=ve.getProgramCacheKey(ue);let Pe=H.programs;H.environment=y.isMeshStandardMaterial?I.environment:null,H.fog=I.fog,H.envMap=(y.isMeshStandardMaterial?F:x).get(y.envMap||H.environment),H.envMapRotation=H.environment!==null&&y.envMap===null?I.environmentRotation:y.envMapRotation,Pe===void 0&&(y.addEventListener("dispose",De),Pe=new Map,H.programs=Pe);let Le=Pe.get(ge);if(Le!==void 0){if(H.currentProgram===Le&&H.lightsStateVersion===le)return Sa(y,ue),Le}else ue.uniforms=ve.getUniforms(y),y.onBeforeCompile(ue,S),Le=ve.acquireProgram(ue,ge),Pe.set(ge,Le),H.uniforms=ue.uniforms;const Se=H.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(Se.clippingPlanes=ne.uniform),Sa(y,ue),H.needsLights=ol(y),H.lightsStateVersion=le,H.needsLights&&(Se.ambientLightColor.value=U.state.ambient,Se.lightProbe.value=U.state.probe,Se.directionalLights.value=U.state.directional,Se.directionalLightShadows.value=U.state.directionalShadow,Se.spotLights.value=U.state.spot,Se.spotLightShadows.value=U.state.spotShadow,Se.rectAreaLights.value=U.state.rectArea,Se.ltc_1.value=U.state.rectAreaLTC1,Se.ltc_2.value=U.state.rectAreaLTC2,Se.pointLights.value=U.state.point,Se.pointLightShadows.value=U.state.pointShadow,Se.hemisphereLights.value=U.state.hemi,Se.directionalShadowMap.value=U.state.directionalShadowMap,Se.directionalShadowMatrix.value=U.state.directionalShadowMatrix,Se.spotShadowMap.value=U.state.spotShadowMap,Se.spotLightMatrix.value=U.state.spotLightMatrix,Se.spotLightMap.value=U.state.spotLightMap,Se.pointShadowMap.value=U.state.pointShadowMap,Se.pointShadowMatrix.value=U.state.pointShadowMatrix),H.currentProgram=Le,H.uniformsList=null,Le}function Ma(y){if(y.uniformsList===null){const I=y.currentProgram.getUniforms();y.uniformsList=ys.seqWithValue(I.seq,y.uniforms)}return y.uniformsList}function Sa(y,I){const k=ye.get(y);k.outputColorSpace=I.outputColorSpace,k.batching=I.batching,k.batchingColor=I.batchingColor,k.instancing=I.instancing,k.instancingColor=I.instancingColor,k.instancingMorph=I.instancingMorph,k.skinning=I.skinning,k.morphTargets=I.morphTargets,k.morphNormals=I.morphNormals,k.morphColors=I.morphColors,k.morphTargetsCount=I.morphTargetsCount,k.numClippingPlanes=I.numClippingPlanes,k.numIntersection=I.numClipIntersection,k.vertexAlphas=I.vertexAlphas,k.vertexTangents=I.vertexTangents,k.toneMapping=I.toneMapping}function rl(y,I,k,H,U){I.isScene!==!0&&(I=st),E.resetTextureUnits();const ee=I.fog,le=H.isMeshStandardMaterial?I.environment:null,ue=P===null?S.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Mi,ge=(H.isMeshStandardMaterial?F:x).get(H.envMap||le),Pe=H.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,Le=!!k.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Se=!!k.morphAttributes.position,$e=!!k.morphAttributes.normal,Ke=!!k.morphAttributes.color;let dt=An;H.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(dt=S.toneMapping);const ot=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,Xe=ot!==void 0?ot.length:0,be=ye.get(H),vt=f.state.lights;if(te===!0&&(xe===!0||y!==v)){const bt=y===v&&H.id===M;ne.setState(H,y,bt)}let je=!1;H.version===be.__version?(be.needsLights&&be.lightsStateVersion!==vt.state.version||be.outputColorSpace!==ue||U.isBatchedMesh&&be.batching===!1||!U.isBatchedMesh&&be.batching===!0||U.isBatchedMesh&&be.batchingColor===!0&&U.colorTexture===null||U.isBatchedMesh&&be.batchingColor===!1&&U.colorTexture!==null||U.isInstancedMesh&&be.instancing===!1||!U.isInstancedMesh&&be.instancing===!0||U.isSkinnedMesh&&be.skinning===!1||!U.isSkinnedMesh&&be.skinning===!0||U.isInstancedMesh&&be.instancingColor===!0&&U.instanceColor===null||U.isInstancedMesh&&be.instancingColor===!1&&U.instanceColor!==null||U.isInstancedMesh&&be.instancingMorph===!0&&U.morphTexture===null||U.isInstancedMesh&&be.instancingMorph===!1&&U.morphTexture!==null||be.envMap!==ge||H.fog===!0&&be.fog!==ee||be.numClippingPlanes!==void 0&&(be.numClippingPlanes!==ne.numPlanes||be.numIntersection!==ne.numIntersection)||be.vertexAlphas!==Pe||be.vertexTangents!==Le||be.morphTargets!==Se||be.morphNormals!==$e||be.morphColors!==Ke||be.toneMapping!==dt||be.morphTargetsCount!==Xe)&&(je=!0):(je=!0,be.__version=H.version);let Wt=be.currentProgram;je===!0&&(Wt=Wi(H,I,U));let Yn=!1,Dt=!1,Ti=!1;const rt=Wt.getUniforms(),kt=be.uniforms;if(Me.useProgram(Wt.program)&&(Yn=!0,Dt=!0,Ti=!0),H.id!==M&&(M=H.id,Dt=!0),Yn||v!==y){Me.buffers.depth.getReversed()?(ae.copy(y.projectionMatrix),tc(ae),nc(ae),rt.setValue(C,"projectionMatrix",ae)):rt.setValue(C,"projectionMatrix",y.projectionMatrix),rt.setValue(C,"viewMatrix",y.matrixWorldInverse);const Pt=rt.map.cameraPosition;Pt!==void 0&&Pt.setValue(C,He.setFromMatrixPosition(y.matrixWorld)),Ve.logarithmicDepthBuffer&&rt.setValue(C,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&rt.setValue(C,"isOrthographic",y.isOrthographicCamera===!0),v!==y&&(v=y,Dt=!0,Ti=!0)}if(U.isSkinnedMesh){rt.setOptional(C,U,"bindMatrix"),rt.setOptional(C,U,"bindMatrixInverse");const bt=U.skeleton;bt&&(bt.boneTexture===null&&bt.computeBoneTexture(),rt.setValue(C,"boneTexture",bt.boneTexture,E))}U.isBatchedMesh&&(rt.setOptional(C,U,"batchingTexture"),rt.setValue(C,"batchingTexture",U._matricesTexture,E),rt.setOptional(C,U,"batchingIdTexture"),rt.setValue(C,"batchingIdTexture",U._indirectTexture,E),rt.setOptional(C,U,"batchingColorTexture"),U._colorsTexture!==null&&rt.setValue(C,"batchingColorTexture",U._colorsTexture,E));const zt=k.morphAttributes;if((zt.position!==void 0||zt.normal!==void 0||zt.color!==void 0)&&Ce.update(U,k,Wt),(Dt||be.receiveShadow!==U.receiveShadow)&&(be.receiveShadow=U.receiveShadow,rt.setValue(C,"receiveShadow",U.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(kt.envMap.value=ge,kt.flipEnvMap.value=ge.isCubeTexture&&ge.isRenderTargetTexture===!1?-1:1),H.isMeshStandardMaterial&&H.envMap===null&&I.environment!==null&&(kt.envMapIntensity.value=I.environmentIntensity),Dt&&(rt.setValue(C,"toneMappingExposure",S.toneMappingExposure),be.needsLights&&al(kt,Ti),ee&&H.fog===!0&&ce.refreshFogUniforms(kt,ee),ce.refreshMaterialUniforms(kt,H,z,V,f.state.transmissionRenderTarget[y.id]),ys.upload(C,Ma(be),kt,E)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(ys.upload(C,Ma(be),kt,E),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&rt.setValue(C,"center",U.center),rt.setValue(C,"modelViewMatrix",U.modelViewMatrix),rt.setValue(C,"normalMatrix",U.normalMatrix),rt.setValue(C,"modelMatrix",U.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){const bt=H.uniformsGroups;for(let Pt=0,Os=bt.length;Pt<Os;Pt++){const Ln=bt[Pt];L.update(Ln,Wt),L.bind(Ln,Wt)}}return Wt}function al(y,I){y.ambientLightColor.needsUpdate=I,y.lightProbe.needsUpdate=I,y.directionalLights.needsUpdate=I,y.directionalLightShadows.needsUpdate=I,y.pointLights.needsUpdate=I,y.pointLightShadows.needsUpdate=I,y.spotLights.needsUpdate=I,y.spotLightShadows.needsUpdate=I,y.rectAreaLights.needsUpdate=I,y.hemisphereLights.needsUpdate=I}function ol(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(y,I,k){ye.get(y.texture).__webglTexture=I,ye.get(y.depthTexture).__webglTexture=k;const H=ye.get(y);H.__hasExternalTextures=!0,H.__autoAllocateDepthBuffer=k===void 0,H.__autoAllocateDepthBuffer||Ge.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),H.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(y,I){const k=ye.get(y);k.__webglFramebuffer=I,k.__useDefaultFramebuffer=I===void 0};const ll=C.createFramebuffer();this.setRenderTarget=function(y,I=0,k=0){P=y,w=I,R=k;let H=!0,U=null,ee=!1,le=!1;if(y){const ge=ye.get(y);if(ge.__useDefaultFramebuffer!==void 0)Me.bindFramebuffer(C.FRAMEBUFFER,null),H=!1;else if(ge.__webglFramebuffer===void 0)E.setupRenderTarget(y);else if(ge.__hasExternalTextures)E.rebindTextures(y,ye.get(y.texture).__webglTexture,ye.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){const Se=y.depthTexture;if(ge.__boundDepthTexture!==Se){if(Se!==null&&ye.has(Se)&&(y.width!==Se.image.width||y.height!==Se.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");E.setupDepthRenderbuffer(y)}}const Pe=y.texture;(Pe.isData3DTexture||Pe.isDataArrayTexture||Pe.isCompressedArrayTexture)&&(le=!0);const Le=ye.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Le[I])?U=Le[I][k]:U=Le[I],ee=!0):y.samples>0&&E.useMultisampledRTT(y)===!1?U=ye.get(y).__webglMultisampledFramebuffer:Array.isArray(Le)?U=Le[k]:U=Le,A.copy(y.viewport),G.copy(y.scissor),N=y.scissorTest}else A.copy(_e).multiplyScalar(z).floor(),G.copy(Ie).multiplyScalar(z).floor(),N=Fe;if(k!==0&&(U=ll),Me.bindFramebuffer(C.FRAMEBUFFER,U)&&H&&Me.drawBuffers(y,U),Me.viewport(A),Me.scissor(G),Me.setScissorTest(N),ee){const ge=ye.get(y.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+I,ge.__webglTexture,k)}else if(le){const ge=ye.get(y.texture),Pe=I;C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,ge.__webglTexture,k,Pe)}else if(y!==null&&k!==0){const ge=ye.get(y.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,ge.__webglTexture,k)}M=-1},this.readRenderTargetPixels=function(y,I,k,H,U,ee,le){if(!(y&&y.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ue=ye.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&le!==void 0&&(ue=ue[le]),ue){Me.bindFramebuffer(C.FRAMEBUFFER,ue);try{const ge=y.texture,Pe=ge.format,Le=ge.type;if(!Ve.textureFormatReadable(Pe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ve.textureTypeReadable(Le)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=y.width-H&&k>=0&&k<=y.height-U&&C.readPixels(I,k,H,U,Ne.convert(Pe),Ne.convert(Le),ee)}finally{const ge=P!==null?ye.get(P).__webglFramebuffer:null;Me.bindFramebuffer(C.FRAMEBUFFER,ge)}}},this.readRenderTargetPixelsAsync=async function(y,I,k,H,U,ee,le){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ue=ye.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&le!==void 0&&(ue=ue[le]),ue){const ge=y.texture,Pe=ge.format,Le=ge.type;if(!Ve.textureFormatReadable(Pe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ve.textureTypeReadable(Le))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(I>=0&&I<=y.width-H&&k>=0&&k<=y.height-U){Me.bindFramebuffer(C.FRAMEBUFFER,ue);const Se=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,Se),C.bufferData(C.PIXEL_PACK_BUFFER,ee.byteLength,C.STREAM_READ),C.readPixels(I,k,H,U,Ne.convert(Pe),Ne.convert(Le),0);const $e=P!==null?ye.get(P).__webglFramebuffer:null;Me.bindFramebuffer(C.FRAMEBUFFER,$e);const Ke=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await ec(C,Ke,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,Se),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,ee),C.deleteBuffer(Se),C.deleteSync(Ke),ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(y,I=null,k=0){y.isTexture!==!0&&(Bn("WebGLRenderer: copyFramebufferToTexture function signature has changed."),I=arguments[0]||null,y=arguments[1]);const H=Math.pow(2,-k),U=Math.floor(y.image.width*H),ee=Math.floor(y.image.height*H),le=I!==null?I.x:0,ue=I!==null?I.y:0;E.setTexture2D(y,0),C.copyTexSubImage2D(C.TEXTURE_2D,k,0,0,le,ue,U,ee),Me.unbindTexture()};const cl=C.createFramebuffer(),hl=C.createFramebuffer();this.copyTextureToTexture=function(y,I,k=null,H=null,U=0,ee=null){y.isTexture!==!0&&(Bn("WebGLRenderer: copyTextureToTexture function signature has changed."),H=arguments[0]||null,y=arguments[1],I=arguments[2],ee=arguments[3]||0,k=null),ee===null&&(U!==0?(Bn("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ee=U,U=0):ee=0);let le,ue,ge,Pe,Le,Se,$e,Ke,dt;const ot=y.isCompressedTexture?y.mipmaps[ee]:y.image;if(k!==null)le=k.max.x-k.min.x,ue=k.max.y-k.min.y,ge=k.isBox3?k.max.z-k.min.z:1,Pe=k.min.x,Le=k.min.y,Se=k.isBox3?k.min.z:0;else{const zt=Math.pow(2,-U);le=Math.floor(ot.width*zt),ue=Math.floor(ot.height*zt),y.isDataArrayTexture?ge=ot.depth:y.isData3DTexture?ge=Math.floor(ot.depth*zt):ge=1,Pe=0,Le=0,Se=0}H!==null?($e=H.x,Ke=H.y,dt=H.z):($e=0,Ke=0,dt=0);const Xe=Ne.convert(I.format),be=Ne.convert(I.type);let vt;I.isData3DTexture?(E.setTexture3D(I,0),vt=C.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(E.setTexture2DArray(I,0),vt=C.TEXTURE_2D_ARRAY):(E.setTexture2D(I,0),vt=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,I.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,I.unpackAlignment);const je=C.getParameter(C.UNPACK_ROW_LENGTH),Wt=C.getParameter(C.UNPACK_IMAGE_HEIGHT),Yn=C.getParameter(C.UNPACK_SKIP_PIXELS),Dt=C.getParameter(C.UNPACK_SKIP_ROWS),Ti=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,ot.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,ot.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Pe),C.pixelStorei(C.UNPACK_SKIP_ROWS,Le),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Se);const rt=y.isDataArrayTexture||y.isData3DTexture,kt=I.isDataArrayTexture||I.isData3DTexture;if(y.isDepthTexture){const zt=ye.get(y),bt=ye.get(I),Pt=ye.get(zt.__renderTarget),Os=ye.get(bt.__renderTarget);Me.bindFramebuffer(C.READ_FRAMEBUFFER,Pt.__webglFramebuffer),Me.bindFramebuffer(C.DRAW_FRAMEBUFFER,Os.__webglFramebuffer);for(let Ln=0;Ln<ge;Ln++)rt&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,ye.get(y).__webglTexture,U,Se+Ln),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,ye.get(I).__webglTexture,ee,dt+Ln)),C.blitFramebuffer(Pe,Le,le,ue,$e,Ke,le,ue,C.DEPTH_BUFFER_BIT,C.NEAREST);Me.bindFramebuffer(C.READ_FRAMEBUFFER,null),Me.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(U!==0||y.isRenderTargetTexture||ye.has(y)){const zt=ye.get(y),bt=ye.get(I);Me.bindFramebuffer(C.READ_FRAMEBUFFER,cl),Me.bindFramebuffer(C.DRAW_FRAMEBUFFER,hl);for(let Pt=0;Pt<ge;Pt++)rt?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,zt.__webglTexture,U,Se+Pt):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,zt.__webglTexture,U),kt?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,bt.__webglTexture,ee,dt+Pt):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,bt.__webglTexture,ee),U!==0?C.blitFramebuffer(Pe,Le,le,ue,$e,Ke,le,ue,C.COLOR_BUFFER_BIT,C.NEAREST):kt?C.copyTexSubImage3D(vt,ee,$e,Ke,dt+Pt,Pe,Le,le,ue):C.copyTexSubImage2D(vt,ee,$e,Ke,Pe,Le,le,ue);Me.bindFramebuffer(C.READ_FRAMEBUFFER,null),Me.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else kt?y.isDataTexture||y.isData3DTexture?C.texSubImage3D(vt,ee,$e,Ke,dt,le,ue,ge,Xe,be,ot.data):I.isCompressedArrayTexture?C.compressedTexSubImage3D(vt,ee,$e,Ke,dt,le,ue,ge,Xe,ot.data):C.texSubImage3D(vt,ee,$e,Ke,dt,le,ue,ge,Xe,be,ot):y.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,ee,$e,Ke,le,ue,Xe,be,ot.data):y.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,ee,$e,Ke,ot.width,ot.height,Xe,ot.data):C.texSubImage2D(C.TEXTURE_2D,ee,$e,Ke,le,ue,Xe,be,ot);C.pixelStorei(C.UNPACK_ROW_LENGTH,je),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Wt),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Yn),C.pixelStorei(C.UNPACK_SKIP_ROWS,Dt),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Ti),ee===0&&I.generateMipmaps&&C.generateMipmap(vt),Me.unbindTexture()},this.copyTextureToTexture3D=function(y,I,k=null,H=null,U=0){return y.isTexture!==!0&&(Bn("WebGLRenderer: copyTextureToTexture3D function signature has changed."),k=arguments[0]||null,H=arguments[1]||null,y=arguments[2],I=arguments[3],U=arguments[4]||0),Bn('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(y,I,k,H,U)},this.initRenderTarget=function(y){ye.get(y).__webglFramebuffer===void 0&&E.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?E.setTextureCube(y,0):y.isData3DTexture?E.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?E.setTexture2DArray(y,0):E.setTexture2D(y,0),Me.unbindTexture()},this.resetState=function(){w=0,R=0,P=null,Me.reset(),nt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return un}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=Ye._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ye._getUnpackColorSpace()}}const fn={town:{id:"town",name:"王都阿雷夫",sub:"安全區域 · 城鎮與商店",levelRange:"安全區",quizDifficulty:"easy",mapColor:"#c2b59b",skyColor:8112127,fogColor:10278655,fogDensity:.008,monsters:[]},grassland:{id:"grassland",name:"希望草原",sub:"推薦等級 Lv.1 - 4 · 山豬・山羌・水鹿・史萊姆棲息地",levelRange:"Lv.1-4",quizDifficulty:"easy",mapColor:"#5cb848",skyColor:7259135,fogColor:10017023,fogDensity:.009,monsters:["wild_boar","muntjac","sambar_deer","slime","dracky"]},desert:{id:"desert",name:"熱砂荒漠",sub:"推薦等級 Lv.4 - 7 · 遺跡與綠洲",levelRange:"Lv.4-7",quizDifficulty:"normal",mapColor:"#e2c46d",skyColor:16042876,fogColor:15913876,fogDensity:.011,monsters:["scorpion","sand_golem","mummy"]},labyrinth:{id:"labyrinth",name:"古代石窟迷宮",sub:"推薦等級 Lv.6 - 10 · 迷宮寶藏與陷阱",levelRange:"Lv.6-10",quizDifficulty:"normal",mapColor:"#697282",skyColor:2502210,fogColor:1975608,fogDensity:.022,monsters:["skeleton","mimic","gargoyle"]},underwater:{id:"underwater",name:"珊瑚海淵",sub:"推薦等級 Lv.7 - 11 · 水下沈船秘境",levelRange:"Lv.7-11",quizDifficulty:"normal",mapColor:"#2c82c9",skyColor:2258872,fogColor:1199746,fogDensity:.024,monsters:["sea_slime","sea_serpent","coral_crab"]},frost:{id:"frost",name:"極寒冰峰",sub:"推薦等級 Lv.9 - 13 · 長鬃山羊・水鹿與極地地形",levelRange:"Lv.9-13",quizDifficulty:"hard",mapColor:"#cbe8ff",skyColor:10339046,fogColor:12047600,fogDensity:.018,monsters:["formosan_serow","sambar_deer","ice_yeti","frost_wolf","ice_golem"]},volcano:{id:"volcano",name:"灼熱火山絕境",sub:"推薦等級 Lv.11 - 15 · 魔王城所在",levelRange:"Lv.11-15",quizDifficulty:"hard",mapColor:"#7a2b22",skyColor:3871250,fogColor:4658446,fogDensity:.019,monsters:["lava_demon","fire_knight","shadow_drake"]}},Qt={wooden_club:{id:"wooden_club",name:"檜木棒",slot:"weapon",atk:4,agi:0,price:40,color:9132587,desc:"冒險者最初的木製武器。"},copper_sword:{id:"copper_sword",name:"銅劍",slot:"weapon",atk:10,agi:0,price:150,color:14254147,desc:"鍛造紮實的青銅長劍。"},steel_sword:{id:"steel_sword",name:"鋼鐵長劍",slot:"weapon",atk:20,agi:2,price:420,color:13161180,desc:"鋒利耐用的精鋼之劍。"},flame_sword:{id:"flame_sword",name:"火焰魔劍",slot:"weapon",atk:34,agi:4,price:980,color:16734762,desc:"劍身纏繞熾熱魔力的寶劍。"},roto_sword:{id:"roto_sword",name:"羅德之劍",slot:"weapon",atk:54,agi:8,price:2500,color:5105407,desc:"傳說中討伐暗黑龍王的聖劍！"},holy_staff:{id:"holy_staff",name:"祝福木杖",slot:"weapon",atk:8,mp:12,price:180,color:15128208,desc:"提升魔力上限的法杖。"},sage_staff:{id:"sage_staff",name:"賢者之杖",slot:"weapon",atk:24,mp:30,agi:4,price:880,color:10644479,desc:"蘊含古代賢者智慧的結晶法杖。"},giant_axe:{id:"giant_axe",name:"大地戰斧",slot:"weapon",atk:38,agi:-1,price:900,color:10134704,desc:"沉重但威力驚人的戰士巨斧。"},cloth_tunic:{id:"cloth_tunic",name:"旅人布衣",slot:"armor",def:3,price:30,color:3896265,desc:"輕便的冒險服裝。"},leather_armor:{id:"leather_armor",name:"硬皮甲",slot:"armor",def:9,price:160,color:8211497,desc:"以堅韌獸皮製成的護甲。"},chain_mail:{id:"chain_mail",name:"鎖子甲",slot:"armor",def:18,price:460,color:10463928,desc:"鐵環交織而成，防禦力出色。"},dragon_mail:{id:"dragon_mail",name:"龍鱗鎧甲",slot:"armor",def:30,hp:25,price:1100,color:13187899,desc:"耐火耐寒的龍鱗戰甲。"},light_armor:{id:"light_armor",name:"光之鎧甲",slot:"armor",def:46,hp:45,agi:5,price:2600,color:16242004,desc:"閃耀神聖光輝的傳說防具。"},pot_lid:{id:"pot_lid",name:"木鍋蓋",slot:"shield",def:2,price:25,color:10251842,desc:"勉強能擋下史萊姆撞擊。"},iron_shield:{id:"iron_shield",name:"鐵盾",slot:"shield",def:10,price:240,color:10924735,desc:"堅固實用的騎士鐵盾。"},magic_shield:{id:"magic_shield",name:"魔法鏡盾",slot:"shield",def:20,mp:15,price:780,color:6458111,desc:"能減輕咒文傷害並增加魔力。"},hero_shield:{id:"hero_shield",name:"勇者之盾",slot:"shield",def:34,hp:20,price:1900,color:15777340,desc:"刻有勇者紋章的黃金聖盾。"},wind_ring:{id:"wind_ring",name:"疾風戒指",slot:"accessory",agi:12,price:380,color:6485417,desc:"大幅提升行動速度(AGI)。"},water_pearl:{id:"water_pearl",name:"避水珍珠",slot:"accessory",def:6,mp:15,waterBreath:!0,price:500,color:5431551,desc:"可在珊瑚海淵水下自由呼吸而不消耗氧氣！"},life_amulet:{id:"life_amulet",name:"生命護符",slot:"accessory",hp:40,def:6,price:650,color:16739221,desc:"大幅提高最大HP與防禦力。"},dragon_crest:{id:"dragon_crest",name:"龍王紋章",slot:"accessory",atk:12,def:12,agi:10,hp:30,price:1500,color:16238920,desc:"全能力大幅強化的至高飾品。"}},qn={herb:{id:"herb",name:"藥草",type:"heal_hp",power:38,price:15,desc:"回復單體隊友約 38 HP。"},high_herb:{id:"high_herb",name:"上等藥草",type:"heal_hp",power:95,price:45,desc:"回復單體隊友約 95 HP。"},magic_water:{id:"magic_water",name:"魔法聖水",type:"heal_mp",power:28,price:60,desc:"回復單體隊友約 28 MP。"},bomb_rock:{id:"bomb_rock",name:"爆彈石",type:"damage_aoe",power:45,price:90,desc:"戰鬥中使用：對敵全體造成約 45 火屬性傷害。"},yggdrasil_leaf:{id:"yggdrasil_leaf",name:"世界樹之葉",type:"revive",power:999,price:220,desc:"讓倒下的隊友以滿血復活！"}},As={flame_slash:{id:"flame_slash",name:"火焰斬",kind:"skill",mp:4,target:"enemy",mult:1.55,element:"fire",color:16736804,desc:"將火焰之力纏繞於劍上斬擊單體敵人。"},whirlwind_slash:{id:"whirlwind_slash",name:"迴旋斬",kind:"skill",mp:7,target:"all_enemies",mult:1.15,element:"physical",color:16770155,desc:"揮舞武器橫掃全體敵人！"},gigashlash:{id:"gigashlash",name:"雷光一閃",kind:"skill",mp:12,target:"enemy",mult:2.35,element:"lightning",color:6221567,desc:"勇者奧義！以極致雷光貫穿強敵。"},mighty_blow:{id:"mighty_blow",name:"渾身一擊",kind:"skill",mp:5,target:"enemy",mult:1.85,element:"physical",color:16751164,desc:"賭上全身力氣的猛烈重擊！"},double_strike:{id:"double_strike",name:"二連斬",kind:"skill",mp:6,target:"enemy",mult:1.9,element:"physical",color:14281983,desc:"連續揮出兩次快速斬擊。"},iron_guard_cry:{id:"iron_guard_cry",name:"戰吼鼓舞",kind:"skill",mp:6,target:"all_allies",effect:"atk_up",color:16757575,desc:"激勵全體隊友，提升物理攻擊力！"},mera:{id:"mera",name:"美拉 (火球術)",kind:"spell",mp:3,target:"enemy",power:32,element:"fire",color:16732442,desc:"發射火球燒灼單體敵人。"},merami:{id:"merami",name:"美拉米 (烈焰)",kind:"spell",mp:8,target:"enemy",power:78,element:"fire",color:16722688,desc:"釋放高熱烈焰轟擊單體敵人。"},io:{id:"io",name:"伊奧 (爆裂術)",kind:"spell",mp:7,target:"all_enemies",power:38,element:"explosion",color:16755243,desc:"在敵陣引發爆炸，傷害全體敵人。"},iora:{id:"iora",name:"伊奧拉 (大爆裂)",kind:"spell",mp:14,target:"all_enemies",power:82,element:"explosion",color:16742144,desc:"毀滅性的連續爆炸席捲所有敵人！"},bagi:{id:"bagi",name:"巴基 (真空波)",kind:"spell",mp:5,target:"all_enemies",power:28,element:"wind",color:5697694,desc:"召喚真空烈風切割全體敵人。"},hoimi:{id:"hoimi",name:"荷伊米 (治癒術)",kind:"spell",mp:3,target:"ally",effect:"heal",power:45,color:5767069,desc:"柔和聖光回復單體隊友 HP。"},behomara:{id:"behomara",name:"貝荷瑪拉 (群體治癒)",kind:"spell",mp:10,target:"all_allies",effect:"heal",power:68,color:7077826,desc:"神聖光雨同時回復全體隊友大量 HP！"},baikiruto:{id:"baikiruto",name:"拜奇爾托 (倍攻術)",kind:"spell",mp:6,target:"ally",effect:"atk_up",color:16736866,desc:"大幅提升指定隊友的物理攻擊力！"},rukanan:{id:"rukanan",name:"路卡南 (破甲術)",kind:"spell",mp:4,target:"all_enemies",effect:"def_down",color:12742399,desc:"削弱敵全體的防禦力！"}},Ms={wild_boar:{id:"wild_boar",name:"山豬",hp:34,atk:11,def:6,agi:11,exp:18,gold:22,model:"boar",color:4863274,scale:1.05,moves:["attack","heavy"]},muntjac:{id:"muntjac",name:"山羌",hp:25,atk:8,def:4,agi:16,exp:15,gold:18,model:"muntjac",color:11885102,scale:.95,moves:["attack"]},sambar_deer:{id:"sambar_deer",name:"水鹿",hp:44,atk:12,def:6,agi:15,exp:26,gold:32,model:"sambar",color:7031347,scale:1.15,moves:["attack","heavy"]},formosan_serow:{id:"formosan_serow",name:"長鬃山羊",hp:105,atk:29,def:17,agi:25,exp:110,gold:125,model:"serow",color:3881021,scale:1.1,moves:["attack","heavy"]},slime:{id:"slime",name:"史萊姆",hp:20,atk:7,def:3,agi:8,exp:12,gold:15,model:"slime",color:2856447,scale:1,moves:["attack"]},dracky:{id:"dracky",name:"德拉奇蝙蝠",hp:25,atk:9,def:4,agi:12,exp:16,gold:20,model:"bat",color:8077284,scale:1,moves:["attack","spell_minor"]},horned_rabbit:{id:"horned_rabbit",name:"獨角兔",hp:30,atk:11,def:5,agi:11,exp:20,gold:24,model:"quadruped",color:15127731,scale:1,moves:["attack"]},scorpion:{id:"scorpion",name:"沙漠巨蠍",hp:52,atk:17,def:9,agi:15,exp:38,gold:45,model:"quadruped",color:12868647,scale:1.15,moves:["attack","heavy"]},sand_golem:{id:"sand_golem",name:"砂岩魔像",hp:84,atk:22,def:15,agi:9,exp:58,gold:70,model:"golem",color:14267244,scale:1.35,moves:["attack","heavy"]},mummy:{id:"mummy",name:"遺跡木乃伊",hp:64,atk:19,def:10,agi:12,exp:46,gold:55,model:"humanoid",color:13616293,scale:1.05,moves:["attack","spell_minor"]},skeleton:{id:"skeleton",name:"迷宮骷髏兵",hp:78,atk:25,def:13,agi:18,exp:68,gold:80,model:"humanoid",color:15265269,scale:1.05,moves:["attack","heavy"]},mimic:{id:"mimic",name:"寶箱怪",hp:105,atk:29,def:18,agi:20,exp:100,gold:170,model:"golem",color:10049578,scale:1.1,moves:["attack","heavy","spell_aoe"]},gargoyle:{id:"gargoyle",name:"石像鬼",hp:96,atk:27,def:15,agi:21,exp:82,gold:95,model:"bat",color:7437708,scale:1.35,moves:["attack","spell_aoe"]},sea_slime:{id:"sea_slime",name:"珊瑚海史萊姆",hp:88,atk:25,def:14,agi:18,exp:76,gold:88,model:"slime",color:2548680,scale:1.2,moves:["attack","spell_aoe"]},sea_serpent:{id:"sea_serpent",name:"海淵水龍",hp:135,atk:33,def:18,agi:23,exp:120,gold:140,model:"dragon",color:1743574,scale:1.15,moves:["attack","breath"]},coral_crab:{id:"coral_crab",name:"深海巨蟹",hp:115,atk:30,def:22,agi:15,exp:96,gold:112,model:"quadruped",color:16734584,scale:1.25,moves:["attack","heavy"]},ice_yeti:{id:"ice_yeti",name:"極地雪怪",hp:155,atk:38,def:20,agi:20,exp:145,gold:165,model:"golem",color:14677503,scale:1.35,moves:["attack","heavy","breath"]},frost_wolf:{id:"frost_wolf",name:"冰原蒼狼",hp:120,atk:35,def:16,agi:28,exp:125,gold:140,model:"quadruped",color:9226741,scale:1.15,moves:["attack","heavy"]},ice_golem:{id:"ice_golem",name:"玄冰巨人",hp:175,atk:40,def:26,agi:13,exp:160,gold:185,model:"golem",color:6469877,scale:1.45,moves:["attack","heavy"]},lava_demon:{id:"lava_demon",name:"熔岩惡魔",hp:190,atk:44,def:22,agi:24,exp:195,gold:220,model:"golem",color:16731162,scale:1.3,moves:["attack","breath","spell_aoe"]},fire_knight:{id:"fire_knight",name:"炎獄騎士",hp:175,atk:43,def:25,agi:26,exp:185,gold:205,model:"humanoid",color:11871260,scale:1.2,moves:["attack","heavy","spell_minor"]},shadow_drake:{id:"shadow_drake",name:"暗影飛龍",hp:215,atk:48,def:24,agi:28,exp:230,gold:255,model:"dragon",color:6040463,scale:1.25,moves:["attack","breath"]},king_slime:{id:"king_slime",name:"史萊姆王 (BOSS)",hp:145,atk:22,def:11,agi:14,exp:160,gold:280,model:"king_slime",color:2525951,scale:1.8,isBoss:!0,moves:["attack","heavy","spell_aoe"]},dark_dragon_lord:{id:"dark_dragon_lord",name:"暗黑龍王 (最終魔王)",hp:580,atk:58,def:30,agi:30,exp:1500,gold:2500,model:"dragon",color:3869529,scale:2.1,isBoss:!0,moves:["attack","heavy","breath","spell_aoe"]}},nl={elina:{id:"elina",name:"艾莉娜",role:"神官僧侶",color:16233177,hatColor:16777215,baseLevel:2,hp:46,mp:24,atk:11,def:8,agi:13,growth:{hp:10,mp:6,atk:3,def:3,agi:3},weapon:"holy_staff",armor:"cloth_tunic",shield:null,accessory:null,abilities:["hoimi","bagi","baikiruto","behomara"],learnTable:{1:["hoimi"],2:["bagi"],4:["baikiruto"],6:["behomara"]},joinQuote:"「勇者大人！我能用治癒與支援咒文協助您，讓我們一起拯救這個方塊世界吧！」"},leo:{id:"leo",name:"雷歐",role:"重裝戰士",color:14238518,hatColor:10134704,baseLevel:5,hp:96,mp:16,atk:26,def:20,agi:11,growth:{hp:16,mp:3,atk:6,def:5,agi:2},weapon:"steel_sword",armor:"chain_mail",shield:"iron_shield",accessory:null,abilities:["mighty_blow","iron_guard_cry","whirlwind_slash"],learnTable:{1:["mighty_blow"],5:["iron_guard_cry"],7:["whirlwind_slash"]},joinQuote:"「哈哈！答題與劍術我都不會輸的！沙漠的危機就交給我的大劍吧！」"},selina:{id:"selina",name:"賽琳娜",role:"大魔導士",color:8078069,hatColor:4922792,baseLevel:7,hp:84,mp:58,atk:14,def:14,agi:24,growth:{hp:9,mp:10,atk:3,def:3,agi:5},weapon:"sage_staff",armor:"cloth_tunic",shield:null,accessory:"wind_ring",abilities:["mera","io","rukanan","merami","iora"],learnTable:{1:["mera","rukanan"],4:["io"],7:["merami"],9:["iora"]},joinQuote:"「太感謝你解開古代迷宮的封印！我的爆裂咒文與古代知識將為你所用。」"}};function Ep(){return{id:"hero",name:"排灣勇士",role:"排灣族山林獵人",color:1711657,hatColor:14038060,level:1,exp:0,nextExp:18,maxHp:68,hp:68,maxMp:24,mp:24,baseAtk:16,baseDef:10,baseAgi:14,growth:{hp:14,mp:5,atk:5,def:4,agi:3},equipment:{weapon:"wooden_club",armor:"cloth_tunic",shield:"pot_lid",accessory:null},abilities:["flame_slash","mera","hoimi"],learnTable:{1:["flame_slash","mera","hoimi"],3:["whirlwind_slash"],6:["merami"],9:["gigashlash"]}}}function bp(s){const e=nl[s];return{id:e.id,name:e.name,role:e.role,color:e.color,hatColor:e.hatColor,level:e.baseLevel,exp:0,nextExp:e.baseLevel*35,maxHp:e.hp,hp:e.hp,maxMp:e.mp,mp:e.mp,baseAtk:e.atk,baseDef:e.def,baseAgi:e.agi,growth:{...e.growth},equipment:{weapon:e.weapon,armor:e.armor,shield:e.shield,accessory:e.accessory},abilities:Object.entries(e.learnTable).filter(([t])=>Number(t)<=e.baseLevel).flatMap(([,t])=>t),learnTable:e.learnTable}}function _t(s){let e=s.baseAtk,t=s.baseDef,n=s.baseAgi,i=0,r=0,a=!1;for(const o of Object.values(s.equipment)){if(!o)continue;const l=Qt[o];l&&(e+=l.atk||0,t+=l.def||0,n+=l.agi||0,i+=l.hp||0,r+=l.mp||0,l.waterBreath&&(a=!0))}return{atk:e,def:t,agi:Math.max(1,n),maxHp:s.maxHp+i,maxMp:s.maxMp+r,waterBreath:a}}const B={AIR:0,GRASS:1,DIRT:2,STONE:3,COBBLESTONE:4,WOOD:5,LOG:6,LEAVES:7,SAND:8,SANDSTONE:9,CACTUS:10,WATER:11,CORAL_PINK:12,CORAL_CYAN:13,SEA_LANTERN:14,SNOW:15,ICE:16,OBSIDIAN:17,LAVA:18,BRICK:19,TORCH_STONE:20,GOLD_BLOCK:21,KELP:22},Te={GRASS_TOP:0,GRASS_SIDE:1,DIRT:2,STONE:3,COBBLESTONE:4,WOOD:5,LOG_SIDE:6,LOG_TOP:7,LEAVES:8,SAND:9,SANDSTONE:10,CACTUS:11,WATER:12,CORAL_PINK:13,CORAL_CYAN:14,SEA_LANTERN:15,SNOW:16,ICE:17,OBSIDIAN:18,LAVA:19,BRICK:20,TORCH_STONE:21,GOLD_BLOCK:22,KELP:23};function Tp(s,e){switch(s){case B.GRASS:return e===0?Te.GRASS_TOP:e===1?Te.DIRT:Te.GRASS_SIDE;case B.DIRT:return Te.DIRT;case B.STONE:return Te.STONE;case B.COBBLESTONE:return Te.COBBLESTONE;case B.WOOD:return Te.WOOD;case B.LOG:return e<=1?Te.LOG_TOP:Te.LOG_SIDE;case B.LEAVES:return Te.LEAVES;case B.SAND:return Te.SAND;case B.SANDSTONE:return Te.SANDSTONE;case B.CACTUS:return Te.CACTUS;case B.WATER:return Te.WATER;case B.CORAL_PINK:return Te.CORAL_PINK;case B.CORAL_CYAN:return Te.CORAL_CYAN;case B.SEA_LANTERN:return Te.SEA_LANTERN;case B.SNOW:return Te.SNOW;case B.ICE:return Te.ICE;case B.OBSIDIAN:return Te.OBSIDIAN;case B.LAVA:return Te.LAVA;case B.BRICK:return Te.BRICK;case B.TORCH_STONE:return Te.TORCH_STONE;case B.GOLD_BLOCK:return Te.GOLD_BLOCK;case B.KELP:return Te.KELP;default:return Te.STONE}}function il(s){let e=s%2147483647;return e<=0&&(e+=2147483646),()=>(e=e*16807%2147483647,(e-1)/2147483646)}function lt(s,e,t,n,i){const r=il(i),a=e*16,o=t*16;for(let l=0;l<16;l++)for(let c=0;c<16;c++)s.fillStyle=n[Math.floor(r()*n.length)],s.fillRect(a+c,o+l,1,1)}function wp(){const s=document.createElement("canvas");s.width=256,s.height=256;const e=s.getContext("2d"),t=(i,r)=>{const a=i%16,o=Math.floor(i/16);r(a,o)};t(Te.GRASS_TOP,(i,r)=>lt(e,i,r,["#55a83e","#62bd46","#4a9636","#72cb52"],101)),t(Te.DIRT,(i,r)=>lt(e,i,r,["#7c5438","#6e4930","#8b6040","#63412a"],102)),t(Te.GRASS_SIDE,(i,r)=>{lt(e,i,r,["#7c5438","#6e4930","#8b6040"],103);const a=i*16,o=r*16,l=il(202);for(let c=0;c<16;c++){const h=3+Math.floor(l()*3);for(let d=0;d<h;d++)e.fillStyle=d===0?"#62bd46":"#4a9636",e.fillRect(a+c,o+d,1,1)}}),t(Te.STONE,(i,r)=>lt(e,i,r,["#7e8590","#8a919c","#707782","#959ca6"],104)),t(Te.COBBLESTONE,(i,r)=>{lt(e,i,r,["#7d8490","#636a75","#959ca8","#525861"],105);const a=i*16,o=r*16;e.fillStyle="#484d57",e.fillRect(a,o+7,16,1),e.fillRect(a+7,o,1,16),e.fillRect(a,o+15,16,1)}),t(Te.WOOD,(i,r)=>{lt(e,i,r,["#a97a49","#b88754","#966b3d"],106);const a=i*16,o=r*16;e.fillStyle="#6b4926";for(let l=0;l<16;l+=4)e.fillRect(a,o+l,16,1)}),t(Te.LOG_SIDE,(i,r)=>{lt(e,i,r,["#5e4024","#4e341c","#6e4c2c"],107);const a=i*16,o=r*16;e.fillStyle="#3b2512";for(let l=2;l<16;l+=4)e.fillRect(a+l,o,1,16)}),t(Te.LOG_TOP,(i,r)=>{const a=i*16,o=r*16;e.fillStyle="#5e4024",e.fillRect(a,o,16,16),e.fillStyle="#c49b66",e.fillRect(a+2,o+2,12,12),e.fillStyle="#a8804f",e.fillRect(a+5,o+5,6,6)}),t(Te.LEAVES,(i,r)=>lt(e,i,r,["#2d7a2b","#389434","#226120","#48ad42"],108)),t(Te.SAND,(i,r)=>lt(e,i,r,["#e8d18b","#dec57c","#f0db9a","#d4ba70"],109)),t(Te.SANDSTONE,(i,r)=>{lt(e,i,r,["#d6b769","#caa958","#e2c57a"],110);const a=i*16,o=r*16;e.fillStyle="#b39042",e.fillRect(a,o+4,16,1),e.fillRect(a,o+12,16,1)}),t(Te.CACTUS,(i,r)=>{lt(e,i,r,["#2b8234","#246e2b","#34993e"],111);const a=i*16,o=r*16;e.fillStyle="#184d1d";for(let l=2;l<16;l+=4)e.fillRect(a+l,o,1,16);e.fillStyle="#d6f5c9",e.fillRect(a+4,o+4,1,1),e.fillRect(a+12,o+10,1,1)}),t(Te.WATER,(i,r)=>lt(e,i,r,["#2b87e3","#3696f2","#2375cc","#4da6ff"],112)),t(Te.CORAL_PINK,(i,r)=>lt(e,i,r,["#ff5e92","#ff85ad","#e33b72","#ffb3cb"],113)),t(Te.CORAL_CYAN,(i,r)=>lt(e,i,r,["#22d3ee","#38e8ff","#0ea5c6","#8af3ff"],114)),t(Te.SEA_LANTERN,(i,r)=>{const a=i*16,o=r*16;e.fillStyle="#73d9d9",e.fillRect(a,o,16,16),e.fillStyle="#c8ffff",e.fillRect(a+2,o+2,12,12),e.fillStyle="#ffffff",e.fillRect(a+5,o+5,6,6)}),t(Te.SNOW,(i,r)=>lt(e,i,r,["#f0f8ff","#e2f1fc","#ffffff","#d4e8f7"],116)),t(Te.ICE,(i,r)=>{lt(e,i,r,["#7ec8ff","#9bd7ff","#65b5f2"],117);const a=i*16,o=r*16;e.fillStyle="#d4f0ff",e.fillRect(a+2,o+3,5,1),e.fillRect(a+9,o+11,4,1)}),t(Te.OBSIDIAN,(i,r)=>lt(e,i,r,["#1b1429","#271c3b","#120c1c","#3c295c"],118)),t(Te.LAVA,(i,r)=>lt(e,i,r,["#ff4500","#ff7700","#ffd000","#cc2200"],119)),t(Te.BRICK,(i,r)=>{lt(e,i,r,["#5d6675","#515966","#697385"],120);const a=i*16,o=r*16;e.fillStyle="#363c47",e.fillRect(a,o+7,16,1),e.fillRect(a,o+15,16,1),e.fillRect(a+7,o,1,8),e.fillRect(a+15,o+8,1,8)}),t(Te.TORCH_STONE,(i,r)=>{lt(e,i,r,["#5d6675","#515966"],121);const a=i*16,o=r*16;e.fillStyle="#ff9d2e",e.fillRect(a+4,o+4,8,8),e.fillStyle="#fff08a",e.fillRect(a+6,o+6,4,4)}),t(Te.GOLD_BLOCK,(i,r)=>{lt(e,i,r,["#f5c842","#ffd95e","#dba622"],122);const a=i*16,o=r*16;e.fillStyle="#fff3a6",e.fillRect(a+2,o+2,12,2),e.fillRect(a+2,o+2,2,12)}),t(Te.KELP,(i,r)=>lt(e,i,r,["#1f8f54","#27a863","#166e3f"],123));const n=new Lc(s);return n.magFilter=Ft,n.minFilter=Ft,n.colorSpace=Ot,n.generateMipmaps=!1,n}const xt=-72,di=71,Yt=144,Li=36,Ss=12,Ii=16;function Mo(s,e,t){return(e*Yt+t)*Yt+s}function us(s,e){const t=Math.sin(s*127.1+e*311.7)*43758.5453123;return t-Math.floor(t)}function Di(s,e){const t=Math.floor(s),n=Math.floor(e),i=s-t,r=e-n,a=i*i*(3-2*i),o=r*r*(3-2*r),l=us(t,n),c=us(t+1,n),h=us(t,n+1),d=us(t+1,n+1);return l+(c-l)*a+(h-l)*o+(l-c-h+d)*a*o}function Ni(s,e){return s>=-16&&s<=16&&e>=-16&&e<=16?"town":e>=17&&s>=-46&&s<=46?"underwater":s<=-17&&e<=-25?"labyrinth":s>=-16&&s<=24&&e<=-25?"frost":s>=25&&e<=-25?"volcano":s>=17?"desert":"grassland"}class Ap{constructor(){this.blocks=new Uint8Array(Yt*Li*Yt),this.chests=[],this.npcs=[],this.bossSpawns=[],this.biomeCenters={town:{x:0,z:0,label:"王都阿雷夫"},grassland:{x:-44,z:2,label:"希望草原"},desert:{x:44,z:2,label:"熱砂荒漠"},underwater:{x:0,z:46,label:"珊瑚海淵"},labyrinth:{x:-28,z:-28,label:"古代迷宮入口"},frost:{x:4,z:-48,label:"極寒冰峰"},volcano:{x:48,z:-50,label:"灼熱火山"}},this.generate()}inBounds(e,t,n){return e>=xt&&e<=di&&n>=xt&&n<=di&&t>=0&&t<Li}getBlock(e,t,n){return this.inBounds(e,t,n)?this.blocks[Mo(e-xt,t,n-xt)]:B.AIR}setBlock(e,t,n,i){this.inBounds(e,t,n)&&(this.blocks[Mo(e-xt,t,n-xt)]=i)}isSolid(e,t,n){const i=this.getBlock(e,t,n);return i!==B.AIR&&i!==B.WATER&&i!==B.KELP}getSurfaceY(e,t){for(let n=2;n<Li-2;n++)if(this.isSolid(e,n-1,t)&&!this.isSolid(e,n,t)&&!this.isSolid(e,n+1,t))return n;for(let n=Li-1;n>=1;n--)if(this.isSolid(e,n,t))return n+1;return 13}fillBox(e,t,n,i,r,a,o){const l=Math.min(e,i),c=Math.max(e,i),h=Math.min(t,r),d=Math.max(t,r),u=Math.min(n,a),p=Math.max(n,a);for(let g=l;g<=c;g++)for(let _=h;_<=d;_++)for(let m=u;m<=p;m++)this.setBlock(g,_,m,o)}generate(){for(let e=xt;e<=di;e++)for(let t=xt;t<=di;t++){const n=Ni(e,t);let i=12,r=B.GRASS,a=B.DIRT;if(n==="town")i=12,r=B.COBBLESTONE,a=B.STONE;else if(n==="grassland"){const o=Di(e*.04,t*.04);i=12+Math.round(o*2),Math.abs(t)<=4&&(i=12),r=B.GRASS,a=B.DIRT}else if(n==="desert"){const o=Di(e*.045+10,t*.045+10);i=12+Math.round(o*2),Math.abs(t)<=4&&(i=12),r=B.SAND,a=B.SANDSTONE}else if(n==="underwater"){const o=Math.max(0,t-18),l=Math.max(0,46-Math.abs(e)),c=Math.min(1,o/12)*Math.min(1,l/8),h=Di(e*.06+30,t*.06+30);i=Math.round(12-c*7+h*1.5),i=Math.max(4,Math.min(12,i)),r=B.SAND,a=B.STONE}else if(n==="labyrinth")i=12,r=B.BRICK,a=B.STONE;else if(n==="frost"){const o=Di(e*.045+50,t*.045+50);i=12+Math.round(o*3),(Math.abs(e)<=4||t>=-50&&t<=-44)&&(i=12),r=o>.68?B.ICE:B.SNOW,a=B.STONE}else if(n==="volcano"){const o=Di(e*.05+90,t*.05+90);i=12+Math.round(o*2),r=B.OBSIDIAN,a=B.STONE}for(let o=0;o<=i;o++){let l=B.STONE;o===i?l=r:o>=i-2&&(l=a),this.setBlock(e,o,t,l)}if(n==="underwater"&&i<Ss)for(let o=i+1;o<=Ss;o++)this.setBlock(e,o,t,B.WATER)}this.buildTown(),this.buildGrassland(),this.buildDesert(),this.buildUnderwater(),this.buildLabyrinth(),this.buildHarshTerrain(),this.buildRoads(),this.populatePOIs()}buildRoads(){this.fillBox(-50,12,-1,-16,12,1,B.WOOD),this.fillBox(-50,13,-1,-16,18,1,B.AIR),this.fillBox(-55,12,0,-53,12,7,B.WOOD),this.fillBox(-55,13,0,-53,18,7,B.AIR),this.fillBox(16,12,-1,57,12,1,B.SANDSTONE),this.fillBox(16,13,-1,57,18,1,B.AIR),this.fillBox(-1,12,16,1,12,20,B.WOOD),this.fillBox(-1,13,16,1,18,20,B.AIR),this.fillBox(-2,12,-49,2,12,-16,B.COBBLESTONE),this.fillBox(-2,13,-49,2,20,-16,B.AIR),this.fillBox(-27,12,-30,-2,12,-27,B.COBBLESTONE),this.fillBox(-27,13,-30,-2,18,-27,B.AIR),this.fillBox(2,12,-49,24,12,-45,B.COBBLESTONE),this.fillBox(2,13,-49,24,18,-45,B.AIR)}buildTown(){this.fillBox(-15,13,-15,15,22,15,B.AIR),this.fillBox(-15,12,-15,15,12,15,B.COBBLESTONE),this.fillBox(-2,12,-2,2,12,2,B.SANDSTONE),this.setBlock(0,12,0,B.GOLD_BLOCK);for(let e=-16;e<=16;e++)Math.abs(e)>4&&(this.fillBox(e,13,-16,e,15,-16,B.BRICK),this.fillBox(e,13,16,e,15,16,B.BRICK),this.fillBox(-16,13,e,-16,15,e,B.BRICK),this.fillBox(16,13,e,16,15,e,B.BRICK));for(const e of[-5,5])this.fillBox(e,13,-16,e,16,-16,B.TORCH_STONE),this.fillBox(e,13,16,e,16,16,B.TORCH_STONE),this.fillBox(-16,13,e,-16,16,e,B.TORCH_STONE),this.fillBox(16,13,e,16,16,e,B.TORCH_STONE);this.buildHut(-13,-13,7,6,B.WOOD,B.LOG),this.buildHut(6,-13,7,6,B.SANDSTONE,B.BRICK),this.buildHut(-13,6,7,6,B.COBBLESTONE,B.GOLD_BLOCK)}buildHut(e,t,n,i,r,a){for(const o of[e,e+n])for(const l of[t,t+i])this.fillBox(o,13,l,o,16,l,r);this.fillBox(e,17,t,e+n,17,t+i,a)}buildGrassland(){const e=[[-26,-14],[-34,12],[-42,-8],[-55,16],[-62,-12],[-28,20],[-48,22],[-64,4],[-36,-18]];for(const[t,n]of e){const i=this.getSurfaceY(t,n);this.fillBox(t,i,n,t,i+3,n,B.LOG),this.fillBox(t-2,i+3,n-2,t+2,i+4,n+2,B.LEAVES),this.fillBox(t-1,i+5,n-1,t+1,i+5,n+1,B.LEAVES)}this.fillBox(-58,12,6,-50,13,14,B.COBBLESTONE),this.fillBox(-55,14,9,-53,14,11,B.GOLD_BLOCK)}buildDesert(){const e=[[24,10],[29,-12],[38,18],[45,-18],[62,16],[66,-4],[25,-16]];for(const[t,n]of e){const i=this.getSurfaceY(t,n);this.fillBox(t,i,n,t,i+3,n,B.CACTUS)}this.fillBox(30,12,2,38,16,10,B.AIR),this.fillBox(30,11,2,38,11,10,B.GRASS),this.fillBox(32,11,4,36,11,8,B.WATER),this.fillBox(31,12,3,31,16,3,B.LOG),this.fillBox(29,16,1,33,16,5,B.LEAVES);for(let t=0;t<7;t++)this.fillBox(49+t,13+t,-16+t,63-t,13+t,-2-t,B.SANDSTONE);this.fillBox(52,13,-13,60,16,-5,B.AIR),this.fillBox(54,13,-5,58,16,-1,B.AIR),this.setBlock(56,13,-9,B.GOLD_BLOCK)}buildUnderwater(){const e=[[-20,34,B.CORAL_PINK],[-10,44,B.CORAL_CYAN],[14,38,B.CORAL_PINK],[24,52,B.CORAL_CYAN],[-26,56,B.CORAL_CYAN],[8,60,B.CORAL_PINK]];for(const[n,i,r]of e){const a=this.getSurfaceY(n,i);this.fillBox(n,a,i,n+1,a+1,i+1,r),this.setBlock(n,a+2,i,B.SEA_LANTERN)}const t=[[-16,38],[-6,52],[18,46],[28,36],[-30,46],[12,64]];for(const[n,i]of t){const r=this.getSurfaceY(n,i);for(let a=r;a<Ss-1;a++)this.setBlock(n,a,i,B.KELP)}this.fillBox(-6,5,48,6,5,60,B.COBBLESTONE),this.fillBox(-5,6,49,-5,10,49,B.SANDSTONE),this.fillBox(5,6,49,5,10,49,B.SANDSTONE),this.fillBox(-5,6,59,-5,10,59,B.SANDSTONE),this.fillBox(5,6,59,5,10,59,B.SANDSTONE),this.fillBox(-2,6,53,2,6,55,B.GOLD_BLOCK),this.setBlock(0,7,54,B.SEA_LANTERN)}buildLabyrinth(){this.fillBox(-66,12,-66,-26,12,-26,B.BRICK),this.fillBox(-66,13,-66,-26,15,-26,B.BRICK);const a=Array.from({length:10},()=>Array(10).fill(!1)),o=[[9,9]];a[9][9]=!0;const l=(d,u)=>{const p=-66+u*4+1,g=-66+d*4+1;this.fillBox(p,13,g,p+2,15,g+2,B.AIR)};l(9,9);let c=4242;const h=()=>(c=c*16807%2147483647,(c-1)/2147483646);for(;o.length>0;){const[d,u]=o[o.length-1],p=[[-1,0],[1,0],[0,-1],[0,1]].filter(([g,_])=>{const m=d+g,f=u+_;return m>=0&&m<10&&f>=0&&f<10&&!a[m][f]});if(p.length===0)o.pop();else{const[g,_]=p[Math.floor(h()*p.length)],m=d+g,f=u+_;if(a[m][f]=!0,l(m,f),_!==0){const T=-66+Math.max(u,f)*4,b=-66+d*4+1;this.fillBox(T,13,b,T,15,b+2,B.AIR)}else{const T=-66+Math.max(d,m)*4,b=-66+u*4+1;this.fillBox(b,13,T,b+2,15,T,B.AIR)}(m+f)%3===0&&this.setBlock(-66+f*4,15,-66+m*4,B.TORCH_STONE),o.push([m,f])}}for(let d=1;d<9;d+=2)for(let u=1;u<9;u+=3)if(h()<.45){const p=-66+(u+1)*4,g=-66+d*4+1;this.fillBox(p,13,g,p,15,g+2,B.AIR)}this.fillBox(-31,13,-27,-26,15,-25,B.AIR),this.fillBox(-27,13,-31,-25,15,-26,B.AIR),this.fillBox(-65,13,-65,-55,15,-55,B.AIR),this.setBlock(-61,12,-61,B.GOLD_BLOCK)}buildHarshTerrain(){this.fillBox(-2,12,-36,2,12,-17,B.COBBLESTONE),this.fillBox(-2,13,-36,2,22,-17,B.AIR),this.fillBox(4,12,-52,14,12,-42,B.ICE),this.fillBox(4,13,-52,14,20,-42,B.AIR),this.fillBox(34,12,-66,66,12,-40,B.LAVA),this.fillBox(34,13,-66,66,24,-40,B.AIR),this.fillBox(22,12,-49,58,12,-45,B.OBSIDIAN),this.fillBox(22,13,-49,58,24,-45,B.AIR),this.fillBox(53,12,-62,59,12,-46,B.OBSIDIAN),this.fillBox(50,13,-64,62,13,-54,B.OBSIDIAN),this.fillBox(54,13,-60,58,13,-57,B.GOLD_BLOCK);for(const[e,t]of[[51,-63],[61,-63],[51,-55],[61,-55]])this.fillBox(e,14,t,e,19,t,B.TORCH_STONE)}populatePOIs(){const e=[{id:"c_town_1",x:10,z:10,biome:"town",reward:{gold:60,item:"herb",qty:3},label:"城鎮補給箱"},{id:"c_grass_1",x:-24,z:-8,biome:"grassland",reward:{gold:80,equip:"copper_sword"},label:"草原寶箱"},{id:"c_grass_2",x:-45,z:18,biome:"grassland",reward:{gold:90,equip:"leather_armor"},label:"樹林寶箱"},{id:"c_grass_3",x:-54,z:10,biome:"grassland",reward:{gold:150,equip:"iron_shield"},label:"史萊姆聖壇寶箱"},{id:"c_desert_1",x:26,z:-12,biome:"desert",reward:{gold:120,item:"high_herb",qty:2},label:"沙漠旅人箱"},{id:"c_desert_2",x:35,z:7,biome:"desert",reward:{gold:180,equip:"wind_ring"},label:"綠洲寶箱"},{id:"c_desert_3",x:56,z:-9,biome:"desert",reward:{gold:320,equip:"steel_sword"},label:"金字塔密室寶箱"},{id:"c_water_1",x:-18,z:36,biome:"underwater",reward:{gold:200,equip:"water_pearl"},label:"淺海珊瑚寶箱"},{id:"c_water_2",x:22,z:48,biome:"underwater",reward:{gold:260,item:"magic_water",qty:3},label:"深海秘寶"},{id:"c_water_3",x:0,z:54,biome:"underwater",reward:{gold:450,equip:"magic_shield"},label:"沈船神殿寶箱"},{id:"c_maze_1",x:-40,z:-36,biome:"labyrinth",reward:{gold:220,item:"bomb_rock",qty:3},label:"迷宮轉角寶箱"},{id:"c_maze_2",x:-32,z:-60,biome:"labyrinth",reward:{gold:300,equip:"life_amulet"},label:"石窟密寶"},{id:"c_maze_3",x:-61,z:-61,biome:"labyrinth",reward:{gold:500,equip:"flame_sword"},label:"迷宮聖域寶箱"},{id:"c_frost_1",x:9,z:-47,biome:"frost",reward:{gold:420,equip:"dragon_mail"},label:"冰湖中央寶箱"},{id:"c_frost_2",x:-10,z:-62,biome:"frost",reward:{gold:380,item:"yggdrasil_leaf",qty:2},label:"雪峰秘寶"},{id:"c_volcano_1",x:36,z:-47,biome:"volcano",reward:{gold:600,equip:"hero_shield"},label:"熔岩橋寶箱"},{id:"c_volcano_2",x:60,z:-32,biome:"volcano",reward:{gold:700,equip:"dragon_crest"},label:"火山秘寶"},{id:"c_volcano_3",x:56,z:-61,biome:"volcano",reward:{gold:1e3,equip:"roto_sword"},label:"傳說羅德寶箱"}];this.chests=e.map(t=>({...t,y:this.getSurfaceY(t.x,t.z),opened:!1})),this.npcs=[{id:"king",name:"阿雷夫國王",role:"king",x:0,z:-5,y:this.getSurfaceY(0,-5),color:16107586,hatColor:16766720},{id:"innkeeper",name:"宿屋老闆",role:"inn",x:-9,z:-9,y:this.getSurfaceY(-9,-9),color:4892774,hatColor:16777215},{id:"shopkeeper",name:"武器防具商人",role:"shop",x:9,z:-9,y:this.getSurfaceY(9,-9),color:14254147,hatColor:3896265},{id:"companion_elina",name:"艾莉娜 (神官)",role:"recruit",companionId:"elina",x:-9,z:9,y:this.getSurfaceY(-9,9),color:16233177,hatColor:16777215},{id:"companion_leo",name:"雷歐 (戰士)",role:"recruit",companionId:"leo",x:34,z:3,y:this.getSurfaceY(34,3),color:14238518,hatColor:10134704},{id:"companion_selina",name:"賽琳娜 (大魔導士)",role:"recruit",companionId:"selina",x:-60,z:-59,y:this.getSurfaceY(-60,-59),color:8078069,hatColor:4922792}],this.bossSpawns=[{id:"boss_king_slime",monsterId:"king_slime",x:-54,z:10,y:this.getSurfaceY(-54,10),defeated:!1},{id:"boss_dragon_lord",monsterId:"dark_dragon_lord",x:56,z:-58,y:this.getSurfaceY(56,-58),defeated:!1}]}buildMeshes(){const e=wp(),t=new ws({map:e,vertexColors:!0}),n=new ws({map:e,vertexColors:!0,transparent:!0,opacity:.72,side:Jt}),i=new At,r=Yt/Ii,a=[{dir:[0,1,0],corners:[[0,1,1],[1,1,1],[1,1,0],[0,1,0]],shade:1,fd:0},{dir:[0,-1,0],corners:[[0,0,0],[1,0,0],[1,0,1],[0,0,1]],shade:.58,fd:1},{dir:[1,0,0],corners:[[1,0,1],[1,0,0],[1,1,0],[1,1,1]],shade:.8,fd:2},{dir:[-1,0,0],corners:[[0,0,0],[0,0,1],[0,1,1],[0,1,0]],shade:.8,fd:3},{dir:[0,0,1],corners:[[0,0,1],[1,0,1],[1,1,1],[0,1,1]],shade:.88,fd:4},{dir:[0,0,-1],corners:[[1,0,0],[0,0,0],[0,1,0],[1,1,0]],shade:.88,fd:5}],o=1/16;for(let l=0;l<r;l++)for(let c=0;c<r;c++){const h=[],d=[],u=[],p=[],g=[],_=[],m=[],f=[],T=[],b=[],S=xt+l*Ii,D=xt+c*Ii;for(let w=0;w<Ii;w++)for(let R=0;R<Ii;R++){const P=S+w,M=D+R;for(let v=0;v<Li;v++){const A=this.getBlock(P,v,M);if(A===B.AIR)continue;const G=A===B.WATER||A===B.ICE;for(const N of a){const X=P+N.dir[0],K=v+N.dir[1],$=M+N.dir[2],V=this.getBlock(X,K,$);if(G){if(V===A||V!==B.AIR&&V!==B.WATER&&V!==B.KELP)continue}else if(V!==B.AIR&&V!==B.WATER&&V!==B.ICE&&V!==B.KELP)continue;const z=G?_:h,ie=G?m:d,se=G?f:u,_e=G?T:p,Ie=G?b:g,Fe=z.length/3,Y=Tp(A,N.fd),te=Y%16,xe=Math.floor(Y/16),ae=te*o+.001,Ee=(te+1)*o-.001,He=1-xe*o-.001,we=1-(xe+1)*o+.001,st=[[ae,we],[Ee,we],[Ee,He],[ae,He]];for(let Je=0;Je<4;Je++){const Be=N.corners[Je];z.push(P+Be[0]-.5,v+Be[1],M+Be[2]-.5),ie.push(N.dir[0],N.dir[1],N.dir[2]),se.push(st[Je][0],st[Je][1]);const C=A===B.LAVA||A===B.SEA_LANTERN||A===B.TORCH_STONE?1.15:N.shade;_e.push(C,C,C)}Ie.push(Fe,Fe+1,Fe+2,Fe,Fe+2,Fe+3)}}}if(h.length>0){const w=new _n;w.setAttribute("position",new wt(h,3)),w.setAttribute("normal",new wt(d,3)),w.setAttribute("uv",new wt(u,2)),w.setAttribute("color",new wt(p,3)),w.setIndex(g);const R=new Rt(w,t);i.add(R)}if(_.length>0){const w=new _n;w.setAttribute("position",new wt(_,3)),w.setAttribute("normal",new wt(m,3)),w.setAttribute("uv",new wt(f,2)),w.setAttribute("color",new wt(T,3)),w.setIndex(b);const R=new Rt(w,n);i.add(R)}}return i}}function q(s,e,t,n,i=0){const r=new xn(s,e,t),a=new ws({color:n,emissive:i});return new Rt(r,a)}function Oi({bodyColor:s=2911208,skinColor:e=16764840,hatColor:t=16107586,weaponColor:n=null,shieldColor:i=null,isHero:r=!1,isMage:a=!1}={}){const o=new At,l=r?14261100:e,c=r?1711657:s,h=q(.24,.52,.26,r?1448226:3885163);h.position.set(-.14,.26,0);const d=q(.24,.52,.26,r?1448226:3885163);if(d.position.set(.14,.26,0),o.add(h,d),r){const P=q(.26,.16,.28,12069167);P.position.set(0,-.08,0);const M=q(.26,.16,.28,12069167);M.position.set(0,-.08,0),h.add(P),d.add(M)}const u=q(.56,.62,.3,c);u.position.set(0,.83,0),o.add(u);let p=null;if(r){const P=q(.58,.12,.32,13184044);P.position.set(0,.58,0);const M=q(.46,.12,.32,15909176);M.position.set(0,.94,0);const v=q(.14,.14,.33,14038060);v.position.set(-.12,.78,0);const A=q(.14,.14,.33,3061874);A.position.set(.12,.78,0);const G=q(.1,.1,.34,3725045);G.position.set(0,.94,0);const N=q(.5,.56,.06,11018278);N.position.set(0,.82,-.18);const X=q(.52,.1,.07,15909176);X.position.set(0,.58,-.18),p=q(.64,.12,.32,13184044),p.position.set(0,1.1,0),o.add(P,M,v,A,G,N,X,p)}const g=q(.46,.46,.46,l);g.position.set(0,1.38,0),o.add(g);const _=q(.07,.08,.04,1710638);_.position.set(-.1,1.4,.23);const m=q(.07,.08,.04,1710638);if(m.position.set(.1,1.4,.23),o.add(_,m),r){const P=q(.5,.16,.5,1448226);P.position.set(0,1.56,0);const M=q(.46,.12,.46,2238003);M.position.set(0,1.65,0);const v=q(.38,.07,.52,14038060);v.position.set(0,1.56,0);const A=q(.22,.07,.53,16107586);A.position.set(0,1.56,0);const G=q(.06,.16,.06,16316142);G.position.set(-.14,1.62,.25),G.rotation.z=.28;const N=q(.06,.16,.06,16316142);N.position.set(.14,1.62,.25),N.rotation.z=-.28;const X=q(.06,.42,.06,2827296);X.position.set(-.1,1.88,-.06),X.rotation.z=.22;const K=q(.065,.12,.065,16119285);K.position.set(-.14,2.06,-.06),K.rotation.z=.22;const $=q(.06,.36,.06,3879210);$.position.set(.08,1.85,-.06),$.rotation.z=-.26;const V=q(.065,.1,.065,16119285);V.position.set(.12,2,-.06),V.rotation.z=-.26,o.add(P,M,v,A,G,N,X,K,$,V)}else if(a){const P=q(.68,.07,.68,t);P.position.set(0,1.62,0);const M=q(.38,.35,.38,t);M.position.set(0,1.82,0),o.add(P,M)}else{const P=q(.5,.2,.5,t);P.position.set(0,1.56,0),o.add(P)}const f=new At;f.position.set(-.38,1.06,0);const T=q(.2,.52,.22,r?l:c);if(T.position.set(0,-.22,0),f.add(T),r){const P=q(.22,.22,.24,1711657);P.position.set(0,-.06,0),f.add(P)}const b=new At;b.position.set(.38,1.06,0);const S=q(.2,.52,.22,r?l:c);if(S.position.set(0,-.22,0),b.add(S),r){const P=q(.22,.22,.24,1711657);P.position.set(0,-.06,0),b.add(P)}const D=new At;D.position.set(0,-.44,.22),b.add(D);const w=new At;w.position.set(-.14,-.26,.14),f.add(w),o.add(f,b);const R=(P,M,v)=>{for(;D.children.length;)D.remove(D.children[0]);for(;w.children.length;)w.remove(w.children[0]);if(P){const A=q(.08,.16,.08,6044190);A.rotation.x=Math.PI/2;const G=q(.09,.09,.65,P,P===5105407?1065045:0);G.position.set(0,.06,.28),D.add(A,G)}if(M){const A=q(.08,.44,.36,M);w.add(A)}v&&(r&&p?p.material.color.setHex(v):u.material.color.setHex(v))};return R(n,i,r?13184044:c),o.userData={leftLeg:h,rightLeg:d,leftArmPivot:f,rightArmPivot:b,setGearVisual:R,updateFromMember(P){var G,N,X,K,$,V;const M=(G=P.equipment)!=null&&G.weapon?(N=Qt[P.equipment.weapon])==null?void 0:N.color:null,v=(X=P.equipment)!=null&&X.shield?(K=Qt[P.equipment.shield])==null?void 0:K.color:null,A=($=P.equipment)!=null&&$.armor?(V=Qt[P.equipment.armor])==null?void 0:V.color:P.color;R(M,v,P.id==="hero"?A:P.color)}},o}function Rp(s=!1){const e=new At,t=q(.75,.45,.65,9132587);t.position.set(0,.225,0);const n=q(.79,.1,.69,16107586);n.position.set(0,.42,0);const i=new At;i.position.set(0,.45,-.32);const r=q(.75,.24,.65,11038260);r.position.set(0,.12,.32);const a=q(.14,.14,.08,16766720);return a.position.set(0,.02,.65),i.add(r,a),s&&(i.rotation.x=-.95),e.add(t,n,i),e.userData={lidPivot:i,opened:s},e}function ta(s){const e=new At,t=s.color||2856447,n=s.scale||1;if(s.model==="slime"||s.model==="king_slime"){const i=q(.82,.68,.82,t);i.position.set(0,.34,0);const r=q(.45,.26,.45,t);r.position.set(0,.78,0);const a=q(.12,.14,.06,16777215);a.position.set(-.18,.42,.42);const o=q(.06,.08,.04,1118481);o.position.set(-.18,.42,.45);const l=q(.12,.14,.06,16777215);l.position.set(.18,.42,.42);const c=q(.06,.08,.04,1118481);c.position.set(.18,.42,.45);const h=q(.28,.08,.05,13378082);if(h.position.set(0,.22,.42),e.add(i,r,a,o,l,c,h),s.model==="king_slime"){const d=q(.48,.22,.48,16766720,4469504);d.position.set(0,1,0),e.add(d)}}else if(s.model==="bat"){const i=q(.55,.55,.5,t);i.position.set(0,.9,0);const r=q(.6,.35,.08,t);r.position.set(-.55,.98,0);const a=q(.6,.35,.08,t);a.position.set(.55,.98,0);const o=q(.1,.1,.05,16767293);o.position.set(-.14,.96,.26);const l=q(.1,.1,.05,16767293);l.position.set(.14,.96,.26),e.add(i,r,a,o,l),e.userData.wings=[r,a]}else if(s.model==="golem"){const i=q(.32,.55,.32,t);i.position.set(-.22,.28,0);const r=q(.32,.55,.32,t);r.position.set(.22,.28,0);const a=q(.9,.85,.55,t);a.position.set(0,.98,0);const o=q(.45,.4,.42,t);o.position.set(0,1.6,.05);const l=q(.1,.08,.06,16729344,11149824);l.position.set(-.11,1.63,.26);const c=q(.1,.08,.06,16729344,11149824);c.position.set(.11,1.63,.26);const h=q(.28,.78,.28,t);h.position.set(-.62,.95,.08);const d=q(.28,.78,.28,t);d.position.set(.62,.95,.08),e.add(i,r,a,o,l,c,h,d)}else if(s.model==="dragon"){const i=q(.75,.65,1.15,t);i.position.set(0,.75,0);const r=q(.38,.55,.38,t);r.position.set(0,1.25,.52);const a=q(.52,.42,.65,t);a.position.set(0,1.56,.78);const o=q(.1,.28,.1,16107586);o.position.set(-.18,1.86,.62);const l=q(.1,.28,.1,16107586);l.position.set(.18,1.86,.62);const c=q(.1,.08,.06,16726843,11141120);c.position.set(-.22,1.6,1.08);const h=q(.1,.08,.06,16726843,11141120);h.position.set(.22,1.6,1.08);const d=q(.95,.55,.1,t);d.position.set(-.85,1.15,-.05);const u=q(.95,.55,.1,t);u.position.set(.85,1.15,-.05);const p=q(.28,.25,.85,t);p.position.set(0,.62,-.95),e.add(i,r,a,o,l,c,h,d,u,p),e.userData.wings=[d,u]}else if(s.model==="humanoid"){const i=Oi({bodyColor:t,skinColor:t,hatColor:3357517,weaponColor:11582151});e.add(i)}else if(s.model==="boar"){const i=q(.68,.52,.96,t);i.position.set(0,.52,0);const r=q(.22,.12,.85,2497817);r.position.set(0,.82,-.02);const a=q(.54,.46,.48,t);a.position.set(0,.6,.58);const o=q(.32,.2,.16,13076859);o.position.set(0,.48,.86);const l=q(.06,.18,.06,16249830);l.position.set(-.18,.56,.85),l.rotation.z=.25;const c=q(.06,.18,.06,16249830);c.position.set(.18,.56,.85),c.rotation.z=-.25;const h=q(.12,.14,.08,2497817);h.position.set(-.22,.88,.5);const d=q(.12,.14,.08,2497817);d.position.set(.22,.88,.5);const u=q(.07,.07,.04,1118481);u.position.set(-.18,.68,.82);const p=q(.07,.07,.04,1118481);p.position.set(.18,.68,.82);for(const[g,_]of[[-.22,-.32],[.22,-.32],[-.22,.32],[.22,.32]]){const m=q(.16,.3,.16,2497817);m.position.set(g,.15,_),e.add(m)}e.add(i,r,a,o,l,c,h,d,u,p)}else if(s.model==="muntjac"){const i=q(.46,.38,.78,t);i.position.set(0,.58,0);const r=q(.36,.1,.64,15785664);r.position.set(0,.39,0);const a=q(.22,.32,.22,t);a.position.set(0,.84,.34);const o=q(.3,.28,.38,t);o.position.set(0,1.02,.5);const l=q(.08,.18,.06,t);l.position.set(-.14,1.2,.42);const c=q(.08,.18,.06,t);c.position.set(.14,1.2,.42);const h=q(.04,.16,.04,14207144);h.position.set(-.07,1.22,.5);const d=q(.04,.16,.04,14207144);d.position.set(.07,1.22,.5);const u=q(.06,.06,.04,1710618);u.position.set(-.13,1.05,.64);const p=q(.06,.06,.04,1710618);p.position.set(.13,1.05,.64);for(const[g,_]of[[-.15,-.28],[.15,-.28],[-.15,.28],[.15,.28]]){const m=q(.11,.42,.11,7551518);m.position.set(g,.21,_),e.add(m)}e.add(i,r,a,o,l,c,h,d,u,p)}else if(s.model==="serow"){const i=q(.58,.5,.92,t);i.position.set(0,.68,0);const r=q(.42,.36,.36,15260088);r.position.set(0,.88,.34);const a=q(.38,.36,.44,2894639);a.position.set(0,1.12,.54);const o=q(.06,.28,.07,1315864);o.position.set(-.11,1.38,.46),o.rotation.x=-.38;const l=q(.06,.28,.07,1315864);l.position.set(.11,1.38,.46),l.rotation.x=-.38;const c=q(.08,.16,.06,t);c.position.set(-.2,1.22,.44);const h=q(.08,.16,.06,t);h.position.set(.2,1.22,.44);const d=q(.07,.07,.04,16765286);d.position.set(-.16,1.15,.74);const u=q(.07,.07,.04,16765286);u.position.set(.16,1.15,.74);for(const[p,g]of[[-.19,-.34],[.19,-.34],[-.19,.34],[.19,.34]]){const _=q(.15,.46,.15,2762796);_.position.set(p,.23,g),e.add(_)}e.add(i,r,a,o,l,c,h,d,u)}else if(s.model==="sambar"){const i=q(.62,.52,1.06,t);i.position.set(0,.82,0);const r=q(.14,.18,.12,15920608);r.position.set(0,.96,-.56);const a=q(.28,.48,.28,t);a.position.set(0,1.18,.44);const o=q(.36,.34,.46,t);o.position.set(0,1.44,.62);const l=q(.1,.2,.06,t);l.position.set(-.22,1.56,.5);const c=q(.1,.2,.06,t);c.position.set(.22,1.56,.5);const h=q(.06,.46,.06,15260088);h.position.set(-.12,1.78,.52),h.rotation.z=.2;const d=q(.05,.22,.05,15260088);d.position.set(-.2,1.88,.62),d.rotation.x=.55;const u=q(.06,.46,.06,15260088);u.position.set(.12,1.78,.52),u.rotation.z=-.2;const p=q(.05,.22,.05,15260088);p.position.set(.2,1.88,.62),p.rotation.x=.55;const g=q(.07,.07,.04,1710618);g.position.set(-.16,1.47,.82);const _=q(.07,.07,.04,1710618);_.position.set(.16,1.47,.82);for(const[m,f]of[[-.2,-.4],[.2,-.4],[-.2,.4],[.2,.4]]){const T=q(.14,.58,.14,4534048);T.position.set(m,.29,f),e.add(T)}e.add(i,r,a,o,l,c,h,d,u,p,g,_)}else{const i=q(.62,.42,.9,t);i.position.set(0,.52,0);const r=q(.42,.38,.42,t);r.position.set(0,.74,.54);const a=q(.08,.08,.05,16724787);a.position.set(-.12,.78,.75);const o=q(.08,.08,.05,16724787);o.position.set(.12,.78,.75);for(const[l,c]of[[-.22,-.32],[.22,-.32],[-.22,.32],[.22,.32]]){const h=q(.16,.36,.16,t);h.position.set(l,.18,c),e.add(h)}e.add(i,r,a,o)}return e.scale.setScalar(n),e}function ui(s,e,t=8,n=!0){const i=s.userData||{};if(i.wings&&(i.wings[0].rotation.z=Math.sin(e*9)*.45,i.wings[1].rotation.z=-Math.sin(e*9)*.45),!i.leftLeg||!i.rightLeg)return;const r=n?.55:0,a=Math.sin(e*t)*r;i.leftLeg.rotation.x=a,i.rightLeg.rotation.x=-a,i.leftArmPivot.rotation.x=-a*.8,i.rightArmPivot.rotation.x=a*.8}const So={english:[{diff:"easy",q:"英文單字「adventure」的中文意思是？",a:"冒險",wrong:["魔法","休息","交易"],exp:"adventure 意為「冒險、奇遇」。"},{diff:"easy",q:"英文單字「shield」的中文意思是？",a:"盾牌",wrong:["長劍","藥水","頭盔"],exp:"shield 是盾牌；sword 是劍。"},{diff:"easy",q:"「勇氣」的英文是哪一個？",a:"courage",wrong:["curtain","custom","cushion"],exp:"courage 表示勇氣。"},{diff:"easy",q:"下列哪一個單字代表「寶藏」？",a:"treasure",wrong:["measure","pleasure","pressure"],exp:"treasure 是財寶、寶藏。"},{diff:"easy",q:"「desert」與「dessert」的差別，哪個是指「沙漠」？",a:"desert",wrong:["dessert","deserve","design"],exp:"desert 一個 s 是沙漠；dessert 兩個 s 是甜點。"},{diff:"normal",q:"「He ___ to the castle yesterday.」空格應填入？",a:"went",wrong:["go","goes","going"],exp:"yesterday 為過去時間，動詞 go 用過去式 went。"},{diff:"normal",q:"英文單字「labyrinth」的意思是？",a:"迷宮",wrong:["城堡","海洋","山脈"],exp:"labyrinth 指複雜曲折的迷宮。"},{diff:"normal",q:"「Knowledge is power.」這句諺語的意思是？",a:"知識就是力量",wrong:["時間就是金錢","團結力量大","失敗為成功之母"],exp:"knowledge (知識) + power (力量)。"},{diff:"normal",q:"下列哪個字是「companion」的同義詞？",a:"partner",wrong:["enemy","stranger","rival"],exp:"companion 與 partner 都代表同伴、夥伴。"},{diff:"normal",q:"「If it rains tomorrow, we ___ stay at the inn.」應填？",a:"will",wrong:["did","were","had"],exp:"條件句「若明天下雨」，主句用未來式 will。"},{diff:"hard",q:"英文單字「resilient」最接近下列哪個意思？",a:"有韌性、能快速恢復的",wrong:["脆弱易碎的","傲慢無禮的","猶豫不決的"],exp:"resilient 指有彈性、遇到挫折能迅速復原的。"},{diff:"hard",q:"「Not only the hero but also his friends ___ ready.」應填？",a:"are",wrong:["is","was","has"],exp:"not only A but also B 連接主詞時，動詞隨較近的 B (his friends) 用複數 are。"},{diff:"hard",q:"「persevere」的中文意思是？",a:"堅持不懈",wrong:["中途放棄","預先警告","隨意保存"],exp:"persevere 意為面對困難仍堅持不懈。"},{diff:"hard",q:"「ephemeral」用來形容事物時，代表什麼性質？",a:"短暫的、朝生暮死的",wrong:["永恆不滅的","龐大無比的","深不可測的"],exp:"ephemeral 意為短暫的、轉瞬即逝的。"}],chinese:[{diff:"easy",q:"成語「畫蛇添足」是用來比喻什麼？",a:"多此一舉，反而壞事",wrong:["畫技非常高超","做事非常謹慎","動作十分迅速"],exp:"蛇本來沒有腳，硬畫上腳反而失去原本的好處，比喻多此一舉。"},{diff:"easy",q:"「一箭雙鵰」比喻做一件事同時達到幾個目的？",a:"兩個目的",wrong:["三個目的","四個目的","沒有目的"],exp:"射出一支箭同時打中兩隻鵰，比喻一舉兩得。"},{diff:"easy",q:"「亡羊補牢」的下一句常接什麼？",a:"為時未晚",wrong:["為時已晚","功虧一簣","雪上加霜"],exp:"亡羊補牢，猶未為晚，比喻發現錯誤及時補救還來得及。"},{diff:"easy",q:"下列哪個成語形容「讀書非常用功、廢寢忘食」？",a:"懸梁刺股",wrong:["守株待兔","井底之蛙","掩耳盜鈴"],exp:"懸梁刺股形容極為刻苦勤學。"},{diff:"normal",q:"「不入虎穴，焉得虎子」告訴我們什麼道理？",a:"不歷經艱險，就難以獲得成功",wrong:["不要接近危險的動物","老虎是很聰明的動物","凡事應該退一步海闊天空"],exp:"比喻必須親身冒險、深入實踐，才能取得重大成果。"},{diff:"normal",q:"「杯弓蛇影」常用來形容人怎麼樣？",a:"疑神疑鬼、自相驚擾",wrong:["酒量非常好","擅長射箭技巧","非常熱情好客"],exp:"把酒杯中弓的倒影誤以為是蛇，比喻疑神疑鬼。"},{diff:"normal",q:"唐詩「床前明月光，疑是地上霜」的作者是誰？",a:"李白",wrong:["杜甫","白居易","王維"],exp:"出自詩仙李白的《靜夜思》。"},{diff:"normal",q:"成語「破釜沉舟」典故與哪位歷史人物有關？",a:"項羽",wrong:["劉邦","韓信","諸葛亮"],exp:"鉅鹿之戰時項羽鑿沉渡船、砸破飯鍋，示必死決心。"},{diff:"hard",q:"下列哪一句成語「沒有」錯別字？",a:"按部就班",wrong:["按步就班","再接再勵","迫不急待"],exp:"正確寫法為：按部就班、再接再厲、迫不及待。"},{diff:"hard",q:"「問君能有幾多愁？恰似一江春水向東流。」出自哪位詞人？",a:"李煜（南唐後主）",wrong:["蘇軾","辛棄疾","李清照"],exp:"出自南唐後主李煜的《虞美人》。"},{diff:"hard",q:"《史記》的作者是誰，且該書屬於哪種體例？",a:"司馬遷，紀傳體通史",wrong:["司馬光，編年體通史","班固，斷代史","陳壽，國別史"],exp:"司馬遷著《史記》，為中國第一部紀傳體通史。"},{diff:"hard",q:"成語「韋編三絕」原本形容誰讀《易經》極為勤奮？",a:"孔子",wrong:["孟子","老子","莊子"],exp:"孔子晚年喜讀《周易》，把穿聯竹簡的皮繩翻斷了好幾次。"}],science:[{diff:"easy",q:"在標準大氣壓下，純水在攝氏幾度會結冰？",a:"0°C",wrong:["10°C","-10°C","100°C"],exp:"純水的凝固點（冰點）在 1 大氣壓下為 0°C。"},{diff:"easy",q:"植物行光合作用時，主要會吸收哪種氣體並釋放氧氣？",a:"二氧化碳",wrong:["氮氣","氫氣","一氧化碳"],exp:"植物吸收二氧化碳與水，利用光能合成葡萄糖並釋放氧氣。"},{diff:"easy",q:"太陽系中體積最大的行星是哪一顆？",a:"木星",wrong:["土星","地球","火星"],exp:"木星是太陽系八大行星中體積與質量最大的一顆。"},{diff:"easy",q:"人體血液中負責攜帶氧氣的主要細胞是？",a:"紅血球",wrong:["白血球","血小板","神經元"],exp:"紅血球含有血紅素，負責將氧氣運送至全身。"},{diff:"normal",q:"聲音無法在下列哪一種環境中傳播？",a:"真空（外太空）",wrong:["水中","鋼鐵中","空氣中"],exp:"聲音是機械波，需要介質才能傳播，無法在真空中傳遞。"},{diff:"normal",q:"地球大氣層中含量最多的氣體是什麼？",a:"氮氣（約 78%）",wrong:["氧氣（約 78%）","二氧化碳","氬氣"],exp:"大氣中約 78% 為氮氣，21% 為氧氣。"},{diff:"normal",q:"火山噴發出的熾熱岩漿冷卻凝固後，形成的岩石稱為？",a:"火成岩（如玄武岩、花崗岩）",wrong:["沉積岩","變質岩","石灰岩"],exp:"岩漿冷卻結晶形成火成岩。"},{diff:"normal",q:"鯨魚和海豚雖然生活在海洋裡，但牠們屬於哪一類動物？",a:"哺乳類",wrong:["魚類","兩生類","爬蟲類"],exp:"鯨豚用肺呼吸、胎生且以乳汁哺育幼崽，屬於哺乳類。"},{diff:"hard",q:"光在真空中的傳播速度大約是每秒多少公里？",a:"約 30 萬公里",wrong:["約 3 萬公里","約 340 公尺","約 300 萬公里"],exp:"光速約為 299,792 公里/秒（約 3×10⁸ m/s）。"},{diff:"hard",q:"化學元素週期表中，符號「Fe」與「Au」分別代表什麼金屬？",a:"鐵 與 金",wrong:["氟 與 銀","鐵 與 銀","銅 與 金"],exp:"Fe 來自拉丁文 Ferrum（鐵），Au 來自 Aurum（金）。"},{diff:"hard",q:"潛水員在深海承受極大水壓，每下潛約 10 公尺，水壓大約增加多少？",a:"約 1 大氣壓",wrong:["約 0.1 大氣壓","約 10 大氣壓","幾乎不變"],exp:"海水密度下，約每深 10 公尺增加 1 個大氣壓 (atm)。"}],geography:[{diff:"easy",q:"世界上面積最大的洲是哪一個？",a:"亞洲",wrong:["非洲","北美洲","歐洲"],exp:"亞洲面積約 4,458 萬平方公里，是世界最大洲。"},{diff:"easy",q:"世界上面積最大的沙漠（不含極地冰漠）是？",a:"撒哈拉沙漠",wrong:["戈壁沙漠","塔克拉瑪干沙漠","阿塔卡馬沙漠"],exp:"位於北非的撒哈拉沙漠是世界最大的熱帶沙漠。"},{diff:"easy",q:"台灣最高的山峰是哪一座？",a:"玉山",wrong:["雪山","阿里山","合歡山"],exp:"玉山主峰海拔 3,952 公尺，為台灣及東北亞第一高峰。"},{diff:"easy",q:"地球四大洋中，面積最大且最深的大洋是？",a:"太平洋",wrong:["大西洋","印度洋","北冰洋"],exp:"太平洋覆蓋地球約三分之一面積，且有最深的馬里亞納海溝。"},{diff:"normal",q:"古埃及文明發源於哪一條世界長河流域？",a:"尼羅河",wrong:["亞馬遜河","幼發拉底河","多瑙河"],exp:"尼羅河定期氾濫帶來肥沃淤泥，孕育了古埃及文明。"},{diff:"normal",q:"日本的首都是東京，那麼日本海拔最高的火山是？",a:"富士山",wrong:["阿蘇山","櫻島","淺間山"],exp:"富士山海拔 3,776 公尺，是日本最高峰與著名休火山。"},{diff:"normal",q:"連結地中海與紅海的重要人工運河是？",a:"蘇伊士運河",wrong:["巴拿馬運河","京杭大運河","基爾運河"],exp:"蘇伊士運河位於埃及，大幅縮短歐亞航程。"},{diff:"normal",q:"大堡礁（Great Barrier Reef）這座世界最大珊瑚礁群位於哪國？",a:"澳洲",wrong:["印尼","巴西","菲律賓"],exp:"大堡礁位於澳洲東北部昆士蘭省外海。"},{diff:"hard",q:"地理大發現時期，誰率領船隊完成人類史上首次環球航行（本人中途逝於菲律賓）？",a:"麥哲倫",wrong:["哥倫布","達伽馬","庫克船長"],exp:"麥哲倫船隊於 1519-1522 年完成首次環球航行。"},{diff:"hard",q:"「經度 0 度」本初子午線通過哪個國家的格林威治天文台？",a:"英國",wrong:["法國","美國","瑞士"],exp:"1884 年國際會議確定以英國倫敦格林威治天文台為本初子午線。"},{diff:"hard",q:"世界上平均海拔最高、有「世界屋脊」之稱的高原是？",a:"青藏高原",wrong:["巴西高原","德干高原","雲貴高原"],exp:"青藏高原平均海拔超過 4,000 公尺。"}]};function et(s,e){return Math.floor(Math.random()*(e-s+1))+s}function Cp(s){const e=et(0,3);let t="",n=0,i="";if(s==="easy")if(e<=1){const l=et(12,65),c=et(8,49);if(Math.random()<.5)n=l+c,t=`計算：${l} + ${c} = ?`,i=`${l} + ${c} = ${n}。`;else{const h=Math.max(l,c),d=Math.min(l,c);n=h-d,t=`計算：${h} - ${d} = ?`,i=`${h} - ${d} = ${n}。`}}else if(e===2){const l=et(3,12),c=et(3,12);n=l*c,t=`計算：${l} × ${c} = ?`,i=`九九乘法／乘積：${l} × ${c} = ${n}。`}else{const l=et(2,9),c=et(3,12),h=l*c;n=c,t=`一袋金幣有 ${h} G，平分給 ${l} 位冒險者，每人可得幾 G？`,i=`${h} ÷ ${l} = ${n} G。`}else if(s==="normal")if(e===0){const l=et(12,28),c=et(4,15),h=et(5,25);n=l*c+h,t=`先乘除後加減：${l} × ${c} + ${h} = ?`,i=`先算 ${l} × ${c} = ${l*c}，再加上 ${h} 等於 ${n}。`}else if(e===1){const l=et(4,18),c=et(2,5),h=et(3,15),d=c*l+h;n=l,t=`解一元一次方程式：${c}x + ${h} = ${d}，請問 x = ?`,i=`${c}x = ${d-h}，所以 x = ${n}。`}else if(e===2){const l=et(2,9)*50,c=[10,20,25,30,50][et(0,4)];n=l-l*c/100,t=`武器店特賣！原價 ${l} G 的防具打折降價 ${c}%，特價是多少 G？`,i=`折扣 ${l*c/100} G，${l} - ${l*c/100} = ${n} G。`}else{const l=et(5,14),c=et(4,12);n=l*c,t=`一個方塊房間長 ${l} 格、寬 ${c} 格，地板面積共有多少格？`,i=`長方形面積 = 長 × 寬 = ${l} × ${c} = ${n}。`}else if(e===0){const l=et(2,9),c=et(3,8);n=l*l+c*c,t=`計算平方和：${l}² + ${c}² = ?`,i=`${l}² = ${l*l}，${c}² = ${c*c}，相加為 ${n}。`}else if(e===1){const l=et(2,6),c=et(3,7);n=l+c*4,t=`觀察等差數列規律：${l}, ${l+c}, ${l+c*2}, ${l+c*3}, ( ? )`,i=`公差為 +${c}，下一項為 ${l+c*3} + ${c} = ${n}。`}else if(e===2){const l=et(6,15)*2,c=et(5,14);n=l*c/2,t=`三角形祭壇底邊長 ${l} 公尺、高 ${c} 公尺，面積是多少平方公尺？`,i=`三角形面積 = 底 × 高 ÷ 2 = ${l} × ${c} ÷ 2 = ${n}。`}else{const l=et(4,9)*10,c=et(2,5),h=et(15,45);n=l*c+h,t=`馬車以每小時 ${l} 公里行駛 ${c} 小時後，又走了 ${h} 公里，總共走了幾公里？`,i=`${l} × ${c} + ${h} = ${n} 公里。`}const r=new Set,a=[-10,-5,-3,-2,-1,1,2,3,4,5,8,10,12];let o=0;for(;r.size<3&&o<50;){o++;const l=a[et(0,a.length-1)],c=n+l;c!==n&&c>=0&&r.add(String(c))}for(;r.size<3;)r.add(String(n+r.size+7));return{category:"數學",question:t,correct:String(n),wrong:Array.from(r),explanation:i}}const Pp={math:"數學",english:"英文",chinese:"國語成語",science:"自然科學",geography:"地理歷史"};function Lp(s="all",e="normal"){let t=s;if(s==="all"){const a=["math","english","chinese","science","geography"];t=a[et(0,a.length-1)]}let n;if(t==="math")n=Cp(e);else{const a=So[t]||So.science,o=a.filter(h=>h.diff===e),l=o.length>0?o:a,c=l[et(0,l.length-1)];n={category:Pp[t],question:c.q,correct:c.a,wrong:[...c.wrong],explanation:c.exp}}const i=[n.correct,...n.wrong];for(let a=i.length-1;a>0;a--){const o=Math.floor(Math.random()*(a+1));[i[a],i[o]]=[i[o],i[a]]}const r=i.indexOf(n.correct);return{category:n.category,question:n.question,options:i,correctIndex:r,explanation:n.explanation}}const Ip="https://qvepxxnikggexobibsvw.supabase.co",Eo="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InF2ZXB4eG5pa2dnZXhvYmlic3Z3Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzYwMzk1OTQsImV4cCI6MjA5MTYxNTU5NH0.XZ44sLqdgtQ9UMx2mNZfI-SyxwRVXQFNr90kpGdrFWE",Us={beginner:"初級",intermediate:"中級",advanced:"高級",literacy:"素養題"};let mn=null,fs=null;async function sl(){if(mn)return mn;if(!fs){const e=`${"./".endsWith("/")?"./":".//"}exam-bank.json`;fs=fetch(e).then(t=>{if(!t.ok)throw new Error(`HTTP ${t.status}`);return t.json()}).then(t=>(mn=t,t)).catch(t=>(console.warn("無法載入考古題庫 /exam-bank.json:",t),fs=null,{students:{},nodeDescriptions:{},questionBank:{}}))}return fs}async function Rs(s,e={},t=3e3){const n=new AbortController,i=setTimeout(()=>n.abort(),t);try{const r=await fetch(`${Ip}/rest/v1/${s}`,{...e,signal:n.signal,headers:{apikey:Eo,Authorization:`Bearer ${Eo}`,"Content-Type":"application/json",...e.headers||{}}});if(!r.ok)throw new Error(`Supabase HTTP ${r.status}`);const a=await r.text();return a?JSON.parse(a):null}finally{clearTimeout(i)}}function ma(s){var e;return((e=mn==null?void 0:mn.nodeDescriptions)==null?void 0:e[s])||s}async function Dp(s){var c;const e=String(s||"").trim().toLowerCase();if(!e)return null;const t=await sl();let n=null;try{const h=await Rs(`students?id=eq.${encodeURIComponent(e)}&select=*`);if(Array.isArray(h)&&h.length>0){const d=h[0];n={id:d.id,name:d.name,fullName:`${d.id} ${d.name}`,rawWeakNodes:Array.isArray(d.weak_nodes)?d.weak_nodes:[],teacherId:d.teacher_id||"admin",source:"cloud"}}}catch{}if(!n&&((c=t.students)!=null&&c[e])){const h=t.students[e];n={id:e,name:h.name,fullName:h.fullName||`${e} ${h.name}`,rawWeakNodes:Array.isArray(h.weakNodes)?h.weakNodes:[],teacherId:h.teacher_id||"admin",source:"local"}}if(!n)return null;const i={};for(const h of n.rawWeakNodes){const d=String(h).trim().toUpperCase();d&&(i[d]=(i[d]||0)+1)}const r=Object.keys(i).sort((h,d)=>i[d]-i[h]),a=JSON.parse(localStorage.getItem(`quiz_progress_${e}`)||"{}");let o={};try{const h=await Rs(`practice_progress?student_id=eq.${encodeURIComponent(e)}&select=*`);if(Array.isArray(h))for(const d of h)o[`${d.node_code}_${d.level}`]=d.is_completed,o[`${d.node_code}_${d.level}_score`]=d.last_score}catch{}const l=JSON.parse(localStorage.getItem(`mc_dq_node_stats_${e}`)||"{}");return{...n,weakWeights:i,uniqueWeakNodes:r,progress:{...a,...o},gameNodeStats:l,pendingSync:{}}}function Cs(s,e="normal"){if(Us[s])return s;const t=s==="auto"?e:s;return t==="easy"?"beginner":t==="hard"?"advanced":"intermediate"}function Up(s,e){var r,a;const t=(mn==null?void 0:mn.questionBank)||{};let n=String(s||"").trim().toUpperCase();for(;n;){const o=(r=t[n])==null?void 0:r[e];if(Array.isArray(o)&&o.length>0)return{questions:o,matchedCode:n};const l=n.split("-");if(l.length<=1)break;l.pop(),n=l.join("-")}const i=String(s||"").trim().toUpperCase();for(const o of["beginner","intermediate","advanced","literacy"]){const l=(a=t[i])==null?void 0:a[o];if(Array.isArray(l)&&l.length>0)return{questions:l,matchedCode:i}}return{questions:[],matchedCode:null}}const ci=new Set;function Np(s,e="auto",t="beginner"){var p;if(!s||!s.uniqueWeakNodes||s.uniqueWeakNodes.length===0)return null;let n=[];Array.isArray(e)?n=e.filter(g=>s.uniqueWeakNodes.includes(g)):e&&e!=="auto"&&s.uniqueWeakNodes.includes(e)&&(n=[e]),n.length===0&&(n=[...s.uniqueWeakNodes]);let i=n[0];if(n.length>1){const g=n.filter(f=>{var T;return((T=s.progress)==null?void 0:T[`${f}_${t}`])!==!0}),_=g.length>0?g:n,m=[];for(const f of _){const T=((p=s.weakWeights)==null?void 0:p[f])||1;for(let b=0;b<T;b++)m.push(f)}i=m[Math.floor(Math.random()*m.length)]}const{questions:r,matchedCode:a}=Up(i,t);if(r.length===0)return null;let o=r.filter(g=>!ci.has(g.q));o.length===0&&(ci.clear(),o=r);const l=o[Math.floor(Math.random()*o.length)];if(ci.add(l.q),ci.size>40){const g=ci.values().next().value;ci.delete(g)}const c=l.options.map((g,_)=>({text:g,isCorrect:_===l.correct}));for(let g=c.length-1;g>0;g--){const _=Math.floor(Math.random()*(g+1));[c[g],c[_]]=[c[_],c[g]]}const h=c.findIndex(g=>g.isCorrect),d=ma(i),u=Us[t]||"初級";return{category:`${i} · ${u}`,nodeCode:i,matchedCode:a,nodeDesc:d,examLevel:t,question:`【${d}】
${l.q}`,options:c.map(g=>g.text),correctIndex:h,explanation:l.exp||"請參考題意與計算步驟。"}}async function Op(s,e,t,n){if(!s||!e)return null;const i=s.gameNodeStats[e]||{attempts:0,correct:0};i.attempts+=1,n&&(i.correct+=1),s.gameNodeStats[e]=i,localStorage.setItem(`mc_dq_node_stats_${s.id}`,JSON.stringify(s.gameNodeStats));const r=`${e}_${t}`,a=s.pendingSync[r]||{total:0,correct:0,startTime:Date.now()};if(a.total+=1,n&&(a.correct+=1),s.pendingSync[r]=a,a.total>=5){const o=a.correct,l=a.total,c=Math.max(5,Math.round((Date.now()-a.startTime)/1e3));delete s.pendingSync[r];const h=await Fp(s,e,t,o,l,c);return{batchCompleted:!0,nodeCode:e,level:t,score:o,total:l,synced:h}}return{batchCompleted:!1,count:a.total}}async function Fp(s,e,t,n,i,r=30){if(!s)return!1;const a=`${n}/${i}`,o=`${Math.round(n/i*100)}%`;s.progress[`${e}_${t}`]=!0,s.progress[`${e}_${t}_score`]=a,localStorage.setItem(`quiz_progress_${s.id}`,JSON.stringify(s.progress));try{return await Rs("practice_progress?on_conflict=student_id,node_code,level",{method:"POST",headers:{Prefer:"resolution=merge-duplicates"},body:JSON.stringify({student_id:s.id,node_code:e,level:t,is_completed:!0,last_score:a,teacher_id:s.teacherId||"admin",updated_at:new Date().toISOString()})}),await Rs("quiz_logs",{method:"POST",body:JSON.stringify([{student_id:s.id,name:s.name,node_code:e,level:t,score:a,accuracy:o,duration:r,teacher_id:s.teacherId||"admin",created_at:new Date().toISOString()}])}),!0}catch(l){return console.warn("雲端同步進度失敗（已保留本地紀錄）:",l.message),!1}}class Bp{constructor(){this.ctx=null,this.enabled=!0,this.bgmInterval=null,this.bgmMode="none",this.stepIdx=0}ensureCtx(){if(!this.enabled)return null;if(!this.ctx){const e=window.AudioContext||window.webkitAudioContext;e&&(this.ctx=new e)}return this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.ctx}playTone(e,t=.12,n="square",i=.08,r=0){const a=this.ensureCtx();if(!a)return;const o=a.currentTime+r,l=a.createOscillator(),c=a.createGain();l.type=n,l.frequency.setValueAtTime(e,o),c.gain.setValueAtTime(i,o),c.gain.exponentialRampToValueAtTime(.001,o+t),l.connect(c),c.connect(a.destination),l.start(o),l.stop(o+t+.02)}cursor(){this.playTone(660,.05,"square",.05)}confirm(){this.playTone(523,.07,"square",.06,0),this.playTone(784,.1,"square",.06,.06)}cancel(){this.playTone(340,.08,"triangle",.07,0),this.playTone(240,.1,"triangle",.07,.06)}jump(){const e=this.ensureCtx();if(!e)return;const t=e.currentTime,n=e.createOscillator(),i=e.createGain();n.type="triangle",n.frequency.setValueAtTime(220,t),n.frequency.exponentialRampToValueAtTime(480,t+.13),i.gain.setValueAtTime(.08,t),i.gain.exponentialRampToValueAtTime(.001,t+.14),n.connect(i),i.connect(e.destination),n.start(t),n.stop(t+.15)}slash(){this.playTone(420,.05,"sawtooth",.09,0),this.playTone(220,.09,"sawtooth",.08,.04)}hit(){this.playTone(130,.12,"sawtooth",.12,0),this.playTone(85,.14,"square",.1,.04)}critical(){this.playTone(587,.07,"square",.1,0),this.playTone(880,.09,"square",.1,.06),this.playTone(1174,.18,"square",.1,.12)}spell(){[440,554,659,880].forEach((t,n)=>this.playTone(t,.09,"sine",.08,n*.05))}heal(){[523,659,784,1046].forEach((t,n)=>this.playTone(t,.14,"triangle",.09,n*.07))}chest(){[523,659,784,1046].forEach((t,n)=>this.playTone(t,.16,"square",.08,n*.09))}quizCorrect(){this.playTone(659,.08,"triangle",.09,0),this.playTone(987,.16,"triangle",.09,.08)}quizWrong(){this.playTone(230,.14,"sawtooth",.08,0),this.playTone(180,.22,"sawtooth",.08,.12)}battleStart(){[330,392,494,659,784].forEach((t,n)=>this.playTone(t,.08,"square",.08,n*.05))}victory(){const e=[523,523,523,659,587,659,784],t=[0,.12,.24,.38,.56,.7,.86];e.forEach((n,i)=>this.playTone(n,.18,"square",.08,t[i]))}levelUp(){[523,587,659,784,1046].forEach((t,n)=>this.playTone(t,.2,"triangle",.1,n*.11))}setBgm(e){if(this.bgmMode===e||(this.bgmMode=e,this.bgmInterval&&(clearInterval(this.bgmInterval),this.bgmInterval=null),!this.enabled||e==="none"))return;this.stepIdx=0;const t=[261,329,392,329,440,392,349,329,293,349,440,392,329,293,261,0],n=[330,330,392,440,494,440,392,330,293,330,392,494,587,523,494,392],i=e==="battle"?190:320,r=e==="battle"?n:t;this.bgmInterval=setInterval(()=>{if(!this.enabled)return;const a=r[this.stepIdx%r.length];this.stepIdx++,a>0&&this.playTone(a,i/1400,e==="battle"?"square":"triangle",.025)},i)}toggle(){if(this.enabled=!this.enabled,!this.enabled&&this.bgmInterval)clearInterval(this.bgmInterval),this.bgmInterval=null;else if(this.enabled&&this.bgmMode!=="none"){const e=this.bgmMode;this.bgmMode="none",this.setBgm(e)}return this.enabled}}const Re=new Bp;function kp({subject:s="all",difficulty:e="normal",biomeDiff:t="normal",actionLabel:n="⚔️ 攻擊詠唱",state:i,showToast:r=null}){return new Promise(a=>{let o=null,l=!1;if(s==="weakness"&&i.student){const w=Cs(e,t),R=Array.isArray(i.selectedWeakNodes)&&i.selectedWeakNodes.length>0?i.selectedWeakNodes:i.targetWeakNode||"auto";o=Np(i.student,R,w),o&&(l=!0)}o||(o=Lp(s==="weakness"?"math":s,e==="beginner"?"easy":e==="advanced"||e==="literacy"?"hard":e==="intermediate"?"normal":e==="auto"?t:e));const c=document.getElementById("quiz-modal"),h=document.getElementById("quiz-badge"),d=document.getElementById("quiz-action-label"),u=document.getElementById("quiz-timer-text"),p=document.getElementById("quiz-question"),g=document.getElementById("quiz-options"),_=document.getElementById("quiz-feedback");h.textContent=o.category,d.textContent=`${n}（連對 ${i.quizStreak}）`,u.textContent="∞ 不限時",p.textContent=o.question,_.classList.add("hidden"),_.textContent="",g.innerHTML="",c.classList.remove("hidden");const m=l?12e3:7e3,f=performance.now();let T=!1;const b=()=>{window.removeEventListener("keydown",D)},S=w=>{if(T)return;T=!0,b();const R=performance.now()-f,P=w===o.correctIndex;if(Array.from(g.querySelectorAll("button")).forEach((v,A)=>{v.disabled=!0,A===o.correctIndex?v.classList.add("correct"):A===w&&v.classList.add("wrong")}),l&&i.student&&o.nodeCode&&Op(i.student,o.nodeCode,o.examLevel,P).then(v=>{v!=null&&v.batchCompleted&&r&&r(`🎯 完成【${o.nodeCode}】5題弱點特訓（答對 ${v.score}/${v.total}）${v.synced?" ☁️ 已同步至考古題系統":" 💾 已存本機"}`)}),P){i.quizStreak+=1,i.quizCorrectTotal+=1,Re.quizCorrect();const A=R<=m||i.quizStreak>=3;_.innerHTML=`<strong style="color:#4be384">✅ 答對了！</strong>${A?" ⚡ <strong>連擊／精準加成：威力提升！</strong>":""}<br/>${o.explanation}`,_.classList.remove("hidden"),setTimeout(()=>{c.classList.add("hidden"),a({success:!0,isCrit:A,streak:i.quizStreak})},850)}else i.quizStreak=0,Re.quizWrong(),_.innerHTML=`<strong style="color:#ff7878">❌ 答錯了！</strong> 正確答案是「<strong>${o.options[o.correctIndex]}</strong>」。<br/>${o.explanation}`,_.classList.remove("hidden"),setTimeout(()=>{c.classList.add("hidden"),a({success:!1,isCrit:!1,streak:0})},1900)};o.options.forEach((w,R)=>{const P=document.createElement("button");P.className="dq-btn quiz-opt",P.innerHTML=`<kbd>${R+1}</kbd> ${w}`,P.addEventListener("click",()=>S(R)),g.appendChild(P)});const D=w=>{["1","2","3","4"].includes(w.key)&&(w.preventDefault(),S(Number(w.key)-1))};window.addEventListener("keydown",D)})}const ps=s=>new Promise(e=>setTimeout(e,s));class zp{constructor({scene:e,camera:t,state:n,onFinish:i,showToast:r}){this.scene=e,this.camera=t,this.state=n,this.onFinish=i,this.showToast=r,this.active=!1,this.stageGroup=new At,this.particles=[],this.enemies=[],this.partyVisuals=[],this.enemyVisuals=[],this.selectedEnemyIdx=0,this.biomeId="grassland",this.anchorPos=new O,this.ui={root:document.getElementById("battle-ui"),partyBar:document.getElementById("battle-party-bar"),enemyBar:document.getElementById("battle-enemy-bar"),log:document.getElementById("battle-log"),commands:document.getElementById("battle-commands"),actorTitle:document.getElementById("battle-actor-title"),mainGrid:document.getElementById("cmd-main-grid"),subList:document.getElementById("cmd-sub-list"),floating:document.getElementById("floating-numbers")}}start({monsterIds:e,biomeId:t,centerPos:n,isBoss:i=!1,onBossDefeated:r=null}){for(this.active=!0,this.biomeId=t,this.isBoss=i,this.onBossDefeated=r,this.anchorPos.copy(n),Re.battleStart(),Re.setBgm("battle");this.stageGroup.children.length;)this.stageGroup.remove(this.stageGroup.children[0]);this.scene.add(this.stageGroup);const a={grassland:5022523,desert:14467180,labyrinth:5660526,underwater:1929384,frost:14150911,volcano:3874601,town:9147038},o=new xn(14,.4,14),l=new ws({color:a[t]||5022523}),c=new Rt(o,l);c.position.set(n.x,n.y-.2,n.z),this.stageGroup.add(c),this.enemies=e.map((h,d)=>{const u=Ms[h],p=e.filter(g=>g===h).length>1?` ${String.fromCharCode(65+d)}`:"";return{uid:`e_${d}`,spec:u,name:`${u.name}${p}`,maxHp:u.hp,hp:u.hp,atk:u.atk,def:u.def,agi:u.agi,defBuff:0,defending:!1}});for(const h of this.state.party)h.atkBuff=0,h.defending=!1;this.partyVisuals=this.state.party.map((h,d)=>{const u=this.state.party.length,p=(d-(u-1)/2)*2.1,g=Oi({bodyColor:h.color,hatColor:h.hatColor,isHero:h.id==="hero",isMage:h.id==="selina"});return g.userData.updateFromMember(h),g.position.set(n.x+p,n.y,n.z+3.4),g.rotation.y=Math.PI,this.stageGroup.add(g),{member:h,mesh:g,basePos:g.position.clone(),lunge:0}}),this.enemyVisuals=this.enemies.map((h,d)=>{const u=this.enemies.length,p=(d-(u-1)/2)*2.6,g=ta(h.spec);return g.position.set(n.x+p,n.y,n.z-2.6),g.rotation.y=0,this.stageGroup.add(g),{enemy:h,mesh:g,basePos:g.position.clone(),lunge:0,shake:0}}),this.selectedEnemyIdx=0,this.ui.log.innerHTML="",this.ui.root.classList.remove("hidden"),this.addLog(`⚠️ ${this.enemies.map(h=>h.name).join("、")} 出現了！`,"accent"),this.renderBars(),this.runBattleLoop()}addLog(e,t=""){const n=document.createElement("div");n.className=`log-line ${t}`,n.textContent=e,this.ui.log.appendChild(n),this.ui.log.scrollTop=this.ui.log.scrollHeight}renderBars(e=null,t=!1){this.ui.partyBar.innerHTML="";for(const n of this.state.party){const i=_t(n),r=document.createElement("div"),a=n.hp/i.maxHp;r.className="dq-box party-card",n.id===e&&r.classList.add("active"),n.hp<=0?r.classList.add("dead"):a<.3&&r.classList.add("low-hp"),r.innerHTML=`
        <div class="party-card-top">
          <span>${n.name}</span>
          <span>Lv.${n.level}</span>
        </div>
        <div class="stat-row"><span>HP</span><span>${n.hp}/${i.maxHp}</span></div>
        <div class="mini-hp-bar"><div class="mini-hp-fill" style="width:${Math.max(0,a*100)}%"></div></div>
        <div class="stat-row"><span>MP</span><span>${n.mp}/${i.maxMp}</span></div>
        <div class="mini-mp-bar"><div class="mini-mp-fill" style="width:${Math.max(0,n.mp/i.maxMp*100)}%"></div></div>
      `,this.ui.partyBar.appendChild(r)}this.ui.enemyBar.innerHTML="",this.enemies.forEach((n,i)=>{const r=document.createElement("div");r.className="dq-box enemy-pill",n.hp<=0&&r.classList.add("dead"),t&&n.hp>0&&r.classList.add("selectable"),i===this.selectedEnemyIdx&&n.hp>0&&r.classList.add("selected");const a=Math.max(0,Math.round(n.hp/n.maxHp*100));r.innerHTML=`<strong>${n.name}</strong> <span style="color:#ff9b9b">HP ${n.hp}/${n.maxHp}</span> (${a}%)`,r.addEventListener("click",()=>{n.hp>0&&(Re.cursor(),this.selectedEnemyIdx=i,this.renderBars(e,t))}),this.ui.enemyBar.appendChild(r)})}getLivingEnemyIdx(e){return this.enemies[e]&&this.enemies[e].hp>0?e:this.enemies.findIndex(t=>t.hp>0)}spawnParticles(e,t=16755234,n=16){const i=new xn(.18,.18,.18),r=new Ls({color:t});for(let a=0;a<n;a++){const o=new Rt(i,r);o.position.copy(e).add(new O(0,.8,0)),this.stageGroup.add(o),this.particles.push({mesh:o,vel:new O((Math.random()-.5)*6,2+Math.random()*4,(Math.random()-.5)*6),life:.65})}}showFloatingNumber(e,t,n="dmg"){const i=e.clone().add(new O(0,1.8,0));i.project(this.camera);const r=(i.x*.5+.5)*window.innerWidth,a=(-i.y*.5+.5)*window.innerHeight,o=document.createElement("div");o.className=`float-num ${n}`,o.style.left=`${r}px`,o.style.top=`${a}px`,o.textContent=t,this.ui.floating.appendChild(o),setTimeout(()=>o.remove(),1050)}promptMemberCommand(e){return new Promise(t=>{this.selectedEnemyIdx=this.getLivingEnemyIdx(this.selectedEnemyIdx),this.renderBars(e.id,!0),this.ui.commands.classList.remove("hidden"),this.ui.actorTitle.textContent=`${e.name} 的指令（點擊上方怪物可切換目標）`,this.ui.mainGrid.classList.remove("hidden"),this.ui.subList.classList.add("hidden"),this.ui.subList.innerHTML="";const n=a=>{this.ui.commands.classList.add("hidden"),t(a)},i=(a,o)=>{this.ui.mainGrid.classList.add("hidden"),this.ui.subList.classList.remove("hidden"),this.ui.subList.innerHTML="";const l=document.createElement("button");if(l.className="dq-btn",l.textContent="← 返回主選單",l.onclick=()=>{Re.cancel(),this.ui.subList.classList.add("hidden"),this.ui.mainGrid.classList.remove("hidden")},this.ui.subList.appendChild(l),a.length===0){const c=document.createElement("div");c.style.padding="8px",c.style.color="#9cb2e8",c.textContent="目前沒有可用的項目。",this.ui.subList.appendChild(c);return}a.forEach(c=>{const h=document.createElement("button");h.className="dq-cmd sub-item-btn",h.disabled=!!c.disabled,h.innerHTML=`<span>${c.label}</span><span style="color:#ffd76b;font-size:12px">${c.right}</span>`,h.onclick=()=>{Re.confirm(),o(c)},this.ui.subList.appendChild(h)})};this.ui.mainGrid.querySelectorAll("button").forEach(a=>{a.onclick=()=>{const o=a.dataset.cmd;if(Re.confirm(),o==="attack")n({type:"attack",targetIdx:this.selectedEnemyIdx});else if(o==="defend")n({type:"defend"});else if(o==="flee")n({type:"flee"});else if(o==="skill"||o==="spell"){const l=e.abilities.map(c=>As[c]).filter(c=>c&&c.kind===o).map(c=>({ab:c,label:`${c.name}`,right:`MP ${c.mp}`,disabled:e.mp<c.mp}));i(l,c=>{if(c.ab.target==="ally"){const h=this.state.party.filter(d=>d.hp>0);i(h.map(d=>({ally:d,label:`對 ${d.name} 施放`,right:`HP ${d.hp}/${_t(d).maxHp}`})),d=>{n({type:"ability",ability:c.ab,targetAllyId:d.ally.id})})}else n({type:"ability",ability:c.ab,targetIdx:this.selectedEnemyIdx})})}else if(o==="item"){const l=Object.entries(this.state.inventory.items).filter(([,c])=>c>0).map(([c,h])=>({item:qn[c],qty:h,label:`${qn[c].name}`,right:`×${h}`}));i(l,c=>{if(c.item.type==="damage_aoe")n({type:"item",item:c.item});else{const h=c.item.type==="revive"?this.state.party.filter(d=>d.hp<=0):this.state.party.filter(d=>d.hp>0);i(h.map(d=>({ally:d,label:`對 ${d.name} 使用`,right:`HP ${d.hp}/${_t(d).maxHp}`})),d=>{n({type:"item",item:c.item,targetAllyId:d.ally.id})})}})}}})})}async runBattleLoop(){let e=1;for(;this.active;){const t=[];let n=!1;for(const i of this.state.party){if(i.hp<=0)continue;i.defending=!1;const r=await this.promptMemberCommand(i);if(!this.active)return;if(r.type==="flee")if(this.isBoss)this.addLog("🚫 BOSS 戰無法逃跑！","bad"),t.push({side:"ally",actor:i,cmd:{type:"defend"},speed:999});else{n=!0;const a=_t(i).agi,o=this.enemies.reduce((l,c)=>l+(c.hp>0?c.agi:0),0)/Math.max(1,this.enemies.filter(l=>l.hp>0).length);if(Math.random()<.68+(a-o)*.015){this.addLog(`💨 ${i.name} 帶著隊伍成功逃離了戰鬥！`,"accent"),await ps(750),this.endBattle({outcome:"fled"});return}else{this.addLog(`💨 ${i.name} 試圖逃跑，但被魔物包圍了！`,"bad");break}}else{const o=_t(i).agi*(.85+Math.random()*.3)+(r.type==="defend"?500:0);t.push({side:"ally",actor:i,cmd:r,speed:o})}}(!n||t.length>=0)&&this.enemies.forEach((i,r)=>{if(i.hp<=0)return;const a=i.agi*(.85+Math.random()*.3);t.push({side:"enemy",actor:i,enemyIdx:r,speed:a})}),t.sort((i,r)=>r.speed-i.speed),this.addLog(`--- 第 ${e} 回合（依速度結算） ---`);for(const i of t){if(!this.active)return;if(this.checkBattleEnd())break;if(i.side==="ally"){if(i.actor.hp<=0)continue;await this.executeAllyAction(i.actor,i.cmd)}else{if(i.actor.hp<=0)continue;await this.executeEnemyAction(i.actor,i.enemyIdx)}if(this.renderBars(),this.checkBattleEnd())break;await ps(360)}if(this.checkBattleEnd()){await this.resolveOutcome();return}for(const i of this.state.party)i.atkBuff>0&&i.atkBuff--;for(const i of this.enemies)i.defBuff<0&&i.defBuff++;e++}}async executeAllyAction(e,t){var c;const n=this.partyVisuals.find(h=>h.member.id===e.id),i=_t(e);if(t.type==="defend"){e.defending=!0,e.mp=Math.min(i.maxMp,e.mp+3),this.addLog(`🛡️ ${e.name} 採取防禦姿態，並回復了 3 MP。`);return}if(t.type==="item"){const h=t.item;if((this.state.inventory.items[h.id]||0)<=0)return;if(this.state.inventory.items[h.id]--,h.type==="damage_aoe"){Re.spell(),this.addLog(`💣 ${e.name} 投擲了 ${h.name}！`,"accent");for(let d=0;d<this.enemies.length;d++){const u=this.enemies[d];if(u.hp<=0)continue;const p=Math.round(h.power*(.9+Math.random()*.2));u.hp=Math.max(0,u.hp-p);const g=this.enemyVisuals[d];g.shake=.35,this.spawnParticles(g.mesh.position,16734754,14),this.showFloatingNumber(g.mesh.position,`-${p}`,"dmg")}}else{const d=this.state.party.find(g=>g.id===t.targetAllyId)||e,u=_t(d),p=this.partyVisuals.find(g=>g.member.id===d.id);if(Re.heal(),h.type==="heal_hp"){const g=Math.min(u.maxHp-d.hp,h.power);d.hp+=g,this.addLog(`🧪 ${e.name} 使用 ${h.name}，${d.name} 回復了 ${g} HP！`,"good"),this.showFloatingNumber(p.mesh.position,`+${g}`,"heal")}else if(h.type==="heal_mp"){const g=Math.min(u.maxMp-d.mp,h.power);d.mp+=g,this.addLog(`💧 ${e.name} 使用 ${h.name}，${d.name} 回復了 ${g} MP！`,"good"),this.showFloatingNumber(p.mesh.position,`+${g} MP`,"heal")}else h.type==="revive"&&(d.hp=u.maxHp,this.addLog(`🌿 ${e.name} 使用 ${h.name}，${d.name} 完全復活了！`,"good"),this.showFloatingNumber(p.mesh.position,"復活!","heal"))}return}const r=((c=fn[this.biomeId])==null?void 0:c.quizDifficulty)||"normal",a=t.type==="attack"?`⚔️ ${e.name} 的攻擊`:`${t.ability.kind==="spell"?"✨":"⚡"} ${e.name} 詠唱：${t.ability.name}`,o=await kp({subject:this.state.quizSubject,difficulty:this.state.quizDifficulty,biomeDiff:r,actionLabel:a,state:this.state,showToast:this.showToast}),l=o.success?o.isCrit?1.45:1:.35;if(t.type==="attack"){const h=this.getLivingEnemyIdx(t.targetIdx);if(h<0)return;const d=this.enemies[h],u=this.enemyVisuals[h];n&&(n.lunge=1);const p=i.atk*(e.atkBuff>0?1.4:1),g=Math.max(0,d.def+d.defBuff*4);let _=Math.max(2,Math.round((p*.9-g*.45)*(.9+Math.random()*.2)*l));o.success&&o.isCrit?(Re.critical(),this.addLog(`💥 會心一擊！${e.name} 答題完美，對 ${d.name} 造成 ${_} 點暴擊傷害！`,"accent"),this.showFloatingNumber(u.mesh.position,`💥-${_}`,"crit")):o.success?(Re.slash(),this.addLog(`⚔️ ${e.name} 斬擊 ${d.name}，造成 ${_} 點傷害！`),this.showFloatingNumber(u.mesh.position,`-${_}`,"dmg")):(Re.hit(),this.addLog(`💫 ${e.name} 答題失誤力道減弱，對 ${d.name} 僅造成 ${_} 點傷害。`,"bad"),this.showFloatingNumber(u.mesh.position,`-${_}`,"dmg")),d.hp=Math.max(0,d.hp-_),u.shake=.35,this.spawnParticles(u.mesh.position,o.isCrit?16770125:16777215,12);return}if(t.type==="ability"){const h=t.ability;if(e.mp<h.mp){this.addLog(`⚠️ ${e.name} MP 不足，無法發動 ${h.name}！`,"bad");return}if(e.mp-=h.mp,h.effect==="heal"){Re.heal();const u=o.success?o.isCrit?1.4:1:.6,p=h.target==="all_allies"?this.state.party.filter(g=>g.hp>0):[this.state.party.find(g=>g.id===t.targetAllyId)||e];for(const g of p){if(g.hp<=0)continue;const _=_t(g),m=Math.round(h.power*u),f=Math.min(_.maxHp-g.hp,m);g.hp+=f;const T=this.partyVisuals.find(b=>b.member.id===g.id);this.spawnParticles(T.mesh.position,h.color,10),this.showFloatingNumber(T.mesh.position,`+${f}`,"heal")}this.addLog(`✨ ${e.name} 施放 ${h.name}，回復了隊友生命！`,"good");return}if(h.effect==="atk_up"){Re.spell();const u=h.target==="all_allies"?this.state.party.filter(g=>g.hp>0):[this.state.party.find(g=>g.id===t.targetAllyId)||e],p=o.success?4:2;for(const g of u){g.atkBuff=p;const _=this.partyVisuals.find(m=>m.member.id===g.id);this.spawnParticles(_.mesh.position,h.color,10),this.showFloatingNumber(_.mesh.position,"ATK UP!","heal")}this.addLog(`🔥 ${e.name} 發動 ${h.name}，攻擊力大幅提升！`,"good");return}if(h.effect==="def_down"){Re.spell();const u=o.success?-3:-1;for(let p=0;p<this.enemies.length;p++){const g=this.enemies[p];g.hp<=0||(g.defBuff=u,this.spawnParticles(this.enemyVisuals[p].mesh.position,h.color,10),this.showFloatingNumber(this.enemyVisuals[p].mesh.position,"DEF DOWN","crit"))}this.addLog(`🌀 ${e.name} 施放 ${h.name}，魔物防禦下降了！`,"accent");return}h.kind==="spell"?Re.spell():Re.slash(),n&&(n.lunge=1);const d=h.target==="all_enemies"?this.enemies.map((u,p)=>p).filter(u=>this.enemies[u].hp>0):[this.getLivingEnemyIdx(t.targetIdx)].filter(u=>u>=0);for(const u of d){const p=this.enemies[u],g=this.enemyVisuals[u];let _=0;if(h.kind==="skill"){const m=i.atk*(e.atkBuff>0?1.4:1),f=Math.max(0,p.def+p.defBuff*4);_=Math.max(4,Math.round((m*h.mult-f*.4)*l))}else _=Math.max(6,Math.round((h.power+e.level*2.5)*l));p.hp=Math.max(0,p.hp-_),g.shake=.4,this.spawnParticles(g.mesh.position,h.color,14),this.showFloatingNumber(g.mesh.position,o.isCrit?`💥-${_}`:`-${_}`,o.isCrit?"crit":"dmg")}this.addLog(o.success?`🌟 ${e.name} 成功詠唱 ${h.name}！`:`💫 ${e.name} 詠唱失誤，${h.name} 威力大幅減弱！`,o.success?"accent":"bad")}}async executeEnemyAction(e,t){const n=this.state.party.filter(a=>a.hp>0);if(n.length===0)return;const i=this.enemyVisuals[t];i&&(i.lunge=1);const r=e.spec.moves[Math.floor(Math.random()*e.spec.moves.length)];if(r==="spell_aoe"||r==="breath"){Re.spell();const a=r==="breath"?"吐出灼熱吐息":"施放群體攻擊咒文";this.addLog(`🔥 ${e.name} ${a}！`,"bad");for(const o of n){const l=_t(o),c=this.partyVisuals.find(d=>d.member.id===o.id);let h=Math.max(1,Math.round((e.atk*.58-l.def*.42)*(.9+Math.random()*.2)));o.defending&&(h=Math.max(1,Math.round(h*.35))),o.hp=Math.max(0,o.hp-h),this.spawnParticles(c.mesh.position,16732450,8),this.showFloatingNumber(c.mesh.position,`-${h}`,"enemy-dmg")}}else{Re.hit();const a=n[Math.floor(Math.random()*n.length)],o=_t(a),l=this.partyVisuals.find(d=>d.member.id===a.id),c=r==="heavy"?1.2:1;let h=Math.max(1,Math.round((e.atk*c-o.def*.55)*(.9+Math.random()*.2)));a.defending&&(h=Math.max(1,Math.round(h*.35))),a.hp=Math.max(0,a.hp-h),this.spawnParticles(l.mesh.position,16729156,10),this.showFloatingNumber(l.mesh.position,`-${h}`,"enemy-dmg"),this.addLog(`💢 ${e.name} ${r==="heavy"?"使出猛擊":"攻擊"} ${a.name}，造成 ${h} 點傷害！${a.defending?"（防禦減傷）":""}`,"bad")}}checkBattleEnd(){const e=this.enemies.every(n=>n.hp<=0),t=this.state.party.every(n=>n.hp<=0);return e||t}async resolveOutcome(){var t;if(this.enemies.every(n=>n.hp<=0)){Re.victory();let n=0,i=0;for(const r of this.enemies)n+=r.spec.exp,i+=r.spec.gold;this.state.gold+=i,this.addLog(`🎉 勝利！獲得 ${n} EXP 與 ${i} G！`,"good");for(const r of this.state.party){r.hp<=0&&(r.hp=1);const a=_t(r);for(r.hp=Math.min(a.maxHp,r.hp+Math.max(4,Math.round(a.maxHp*.2))),r.mp=Math.min(a.maxMp,r.mp+Math.max(2,Math.round(a.maxMp*.15))),r.exp+=n;r.exp>=r.nextExp;){r.exp-=r.nextExp,r.level+=1,r.nextExp=Math.round(r.nextExp*1.35+15),r.maxHp+=r.growth.hp,r.maxMp+=r.growth.mp,r.baseAtk+=r.growth.atk,r.baseDef+=r.growth.def,r.baseAgi+=r.growth.agi;const o=_t(r);r.hp=o.maxHp,r.mp=o.maxMp,Re.levelUp(),this.addLog(`🆙 ${r.name} 升到了 Lv.${r.level}！HP/MP 全滿！`,"accent");const l=((t=r.learnTable)==null?void 0:t[r.level])||[];for(const c of l)r.abilities.includes(c)||(r.abilities.push(c),this.addLog(`📖 ${r.name} 領悟了新能力【${As[c].name}】！`,"good"))}}Math.random()<.35&&(this.state.inventory.items.herb=(this.state.inventory.items.herb||0)+1,this.addLog("🎁 魔物掉落了【藥草 ×1】！","good")),this.renderBars(),await ps(1700),this.onBossDefeated&&this.onBossDefeated(),this.endBattle({outcome:"victory"})}else{this.addLog("💀 隊伍全滅了… 被聖光照耀送回王都阿雷夫教堂！","bad"),await ps(1800);const n=Math.floor(this.state.gold*.25);this.state.gold=Math.max(0,this.state.gold-n);for(const i of this.state.party){const r=_t(i);i.hp=r.maxHp,i.mp=r.maxMp}this.endBattle({outcome:"defeat",lostGold:n})}}endBattle(e){this.active=!1,this.ui.root.classList.add("hidden"),this.ui.commands.classList.add("hidden"),this.scene.remove(this.stageGroup),Re.setBgm("explore"),this.onFinish(e)}update(e,t){if(!this.active)return;const n=new O(this.anchorPos.x+2.4,this.anchorPos.y+4.4,this.anchorPos.z+9.2);this.camera.position.lerp(n,Math.min(1,e*5)),this.camera.lookAt(this.anchorPos.x,this.anchorPos.y+1.1,this.anchorPos.z-1.2);for(const i of this.partyVisuals)i.member.hp<=0?(i.mesh.rotation.x=-Math.PI/2,i.mesh.position.y=i.basePos.y+.3):(i.mesh.rotation.x=0,i.lunge>0?(i.lunge=Math.max(0,i.lunge-e*3.5),i.mesh.position.z=i.basePos.z-Math.sin(i.lunge*Math.PI)*1.6):i.mesh.position.copy(i.basePos),ui(i.mesh,t,4,!1));for(const i of this.enemyVisuals){if(i.enemy.hp<=0){i.mesh.visible=!1;continue}i.lunge>0?(i.lunge=Math.max(0,i.lunge-e*3.5),i.mesh.position.z=i.basePos.z+Math.sin(i.lunge*Math.PI)*1.6):i.mesh.position.z=i.basePos.z,i.shake>0?(i.shake=Math.max(0,i.shake-e),i.mesh.position.x=i.basePos.x+Math.sin(t*55)*.18):i.mesh.position.x=i.basePos.x,i.mesh.position.y=i.basePos.y+Math.abs(Math.sin(t*3.2))*.14,ui(i.mesh,t,6,!1)}for(let i=this.particles.length-1;i>=0;i--){const r=this.particles[i];r.life-=e,r.vel.y-=10*e,r.mesh.position.addScaledVector(r.vel,e),r.mesh.scale.setScalar(Math.max(.01,r.life*1.5)),r.life<=0&&(this.stageGroup.remove(r.mesh),this.particles.splice(i,1))}}}function ft(s){const e=document.getElementById("toast-container"),t=document.createElement("div");t.className="toast",t.textContent=s,e.appendChild(t),setTimeout(()=>t.remove(),3200)}class Hp{constructor({state:e,world:t,onEquipmentChanged:n,onPartyChanged:i,onTeleport:r,onSave:a,onStudentLogin:o}){this.state=e,this.world=t,this.onEquipmentChanged=n,this.onPartyChanged=i,this.onTeleport=r,this.onSave=a,this.onStudentLogin=o,this.overlay=document.getElementById("modal-overlay"),this.content=document.getElementById("modal-content"),this.minimapCanvas=document.getElementById("minimap-canvas"),this.minimapCtx=this.minimapCanvas.getContext("2d"),this.minimapBg=null,this.lastPartySig="",this.lastMinimapKey="",this.lastStudentSig="",this.buildMinimapBase()}isOpen(){return!this.overlay.classList.contains("hidden")}close(){Re.cancel(),this.overlay.classList.add("hidden"),this.content.innerHTML=""}openHtml(e,t){Re.confirm(),this.content.innerHTML=e,this.overlay.classList.remove("hidden");const n=this.content.querySelector("[data-close-modal]");n&&(n.onclick=()=>this.close()),t&&t(this.content)}buildMinimapBase(){var n;const e=document.createElement("canvas");e.width=150,e.height=150;const t=e.getContext("2d");for(let i=0;i<150;i+=2)for(let r=0;r<150;r+=2){const a=Math.floor(xt+i/150*Yt),o=Math.floor(xt+r/150*Yt),l=Ni(a,o);t.fillStyle=((n=fn[l])==null?void 0:n.mapColor)||"#555",t.fillRect(i,r,2,2)}this.minimapBg=e}updateHUD({pos:e,biomeId:t,underwater:n,oxygen:i}){const r=fn[t]||fn.grassland;document.getElementById("biome-name").textContent=`📍 ${r.name}`,document.getElementById("biome-sub").textContent=n?"🌊 水下探索中 · 按空白鍵上浮":r.sub,document.getElementById("coords-label").textContent=`X:${Math.round(e.x)} Z:${Math.round(e.z)}`;const a=document.getElementById("oxygen-bar-wrap");n?(a.classList.remove("hidden"),document.getElementById("oxygen-fill").style.width=`${Math.max(0,i)}%`):a.classList.add("hidden"),document.getElementById("hud-gold").textContent=this.state.gold,document.getElementById("hud-streak").textContent=this.state.quizStreak;const o=this.world.chests.filter(_=>_.opened).length;document.getElementById("hud-chests").textContent=`${o}/${this.world.chests.length}`;const l=document.getElementById("hud-student-badge");if(l){let _="👤 訪客模式 · 點此登入學生帳號";if(this.state.student){const m=this.state.student,f=this.state.selectedWeakNodes||[];let T=`科目：${this.state.quizSubject}`;this.state.quizSubject==="weakness"&&(f.length===1?T=`鎖定 ${f[0]}`:f.length>1&&f.length<m.uniqueWeakNodes.length?T=`已選 ${f.length} 個弱點`:T=`全部弱點 (${m.uniqueWeakNodes.length}單元)`),_=`🎓 ${m.name}(${m.id}) · ${T}`}_!==this.lastStudentSig&&(this.lastStudentSig=_,l.textContent=_)}const c=this.state.party.map(_=>{const m=_t(_);return`${_.id}:${_.level}:${_.hp}/${m.maxHp}:${_.mp}/${m.maxMp}`}).join("|");if(c!==this.lastPartySig){this.lastPartySig=c;const _=document.getElementById("hud-party-mini");_.innerHTML="";for(const m of this.state.party){const f=_t(m),T=document.createElement("div");T.className="mini-member",T.innerHTML=`
          <div><strong>${m.name}</strong> <span style="color:#ffd76b">Lv${m.level}</span></div>
          <div class="mini-bars">
            <div class="mini-hp-bar"><div class="mini-hp-fill" style="width:${m.hp/f.maxHp*100}%"></div></div>
            <div class="mini-mp-bar"><div class="mini-mp-fill" style="width:${m.mp/f.maxMp*100}%"></div></div>
          </div>
        `,_.appendChild(T)}}const h=`${Math.round(e.x*2)},${Math.round(e.z*2)},${o},${this.state.party.length}`;if(h===this.lastMinimapKey)return;this.lastMinimapKey=h;const d=this.minimapCtx;d.drawImage(this.minimapBg,0,0);const u=(_,m)=>[(_-xt)/Yt*150,(m-xt)/Yt*150];d.fillStyle="#ffe24a";for(const _ of this.world.chests){if(_.opened)continue;const[m,f]=u(_.x,_.z);d.fillRect(m-1.5,f-1.5,3,3)}d.fillStyle="#ff6be6";for(const _ of this.world.npcs)if(_.role==="recruit"&&!this.state.party.some(m=>m.id===_.companionId)){const[m,f]=u(_.x,_.z);d.fillRect(m-2.5,f-2.5,5,5)}d.fillStyle="#ff2b2b";for(const _ of this.world.bossSpawns){if(_.defeated)continue;const[m,f]=u(_.x,_.z);d.beginPath(),d.arc(m,f,3.5,0,Math.PI*2),d.fill()}const[p,g]=u(e.x,e.z);d.fillStyle="#ffffff",d.beginPath(),d.arc(p,g,4,0,Math.PI*2),d.fill(),d.strokeStyle="#000",d.lineWidth=1.5,d.stroke()}openPartyModal(e=0){const t=this.state.party[e]||this.state.party[0],n=_t(t),i={weapon:"武器",armor:"防具",shield:"盾牌",accessory:"飾品"},r=this.state.party.map((h,d)=>`<button class="dq-btn tab-btn ${d===e?"active":""}" data-m-idx="${d}">${h.name} (Lv.${h.level})</button>`).join(""),a=Object.entries(i).map(([h,d])=>{const u=t.equipment[h],p=u?Qt[u]:null;return`
          <div class="list-card">
            <div class="list-card-info">
              <div><strong>${d}：</strong>${p?p.name:'<span style="color:#7e93c9">未裝備</span>'}</div>
              <div class="list-card-sub">${p?p.desc:"從右側背包選擇裝備"}</div>
            </div>
            ${p?`<button class="dq-btn" data-unequip="${h}">卸下</button>`:""}
          </div>`}).join(""),o=this.state.inventory.equips.length===0?'<div style="color:#9db2e8">背包裡目前沒有多餘裝備，去開寶箱或去王都商店購買吧！</div>':this.state.inventory.equips.map((h,d)=>{const u=Qt[h],p=[u.atk?`攻+${u.atk}`:"",u.def?`防+${u.def}`:"",u.agi?`速+${u.agi}`:"",u.hp?`HP+${u.hp}`:"",u.mp?`MP+${u.mp}`:""].filter(Boolean).join(" ");return`
                <div class="list-card">
                  <div class="list-card-info">
                    <div><strong>${u.name}</strong> <span class="badge">${i[u.slot]}</span></div>
                    <div class="list-card-sub">${p} · ${u.desc}</div>
                  </div>
                  <button class="dq-btn" data-equip-idx="${d}">裝備</button>
                </div>`}).join(""),l=Object.entries(this.state.inventory.items).filter(([,h])=>h>0).map(([h,d])=>{const u=qn[h],p=u.type==="heal_hp"||u.type==="heal_mp";return`
          <div class="list-card">
            <div class="list-card-info">
              <div><strong>${u.name}</strong> ×${d}</div>
              <div class="list-card-sub">${u.desc}</div>
            </div>
            ${p?`<button class="dq-btn" data-use-item="${h}">對 ${t.name} 使用</button>`:'<span style="font-size:12px;color:#99afd9">戰鬥中專用</span>'}
          </div>`}).join(""),c=t.abilities.map(h=>As[h]).filter(Boolean).map(h=>`<span class="badge" title="${h.desc}">${h.name} (MP${h.mp})</span>`).join(" ");this.openHtml(`
      <div class="modal-header">
        <h2>🎒 隊伍、裝備與道具</h2>
        <button class="dq-btn" data-close-modal>關閉</button>
      </div>
      <div class="tab-bar">${r}</div>
      <div class="grid-2">
        <div>
          <div class="dq-box" style="margin-bottom:10px">
            <div style="font-size:16px;font-weight:900;color:#f6c945">${t.name} · ${t.role} (Lv.${t.level})</div>
            <div style="font-size:13px;margin-top:6px;line-height:1.7">
              HP: <strong>${t.hp}/${n.maxHp}</strong>　MP: <strong>${t.mp}/${n.maxMp}</strong>　EXP: ${t.exp}/${t.nextExp}<br/>
              攻擊力: <strong>${n.atk}</strong>　防禦力: <strong>${n.def}</strong>　速度: <strong>${n.agi}</strong>
              ${n.waterBreath?'<br/><span style="color:#52e0ff">🫧 避水珍珠生效中：水下無限呼吸</span>':""}
            </div>
            <div style="margin-top:8px;display:flex;gap:6px;flex-wrap:wrap">${c}</div>
          </div>
          <h4 style="margin:8px 0">目前裝備</h4>
          <div style="display:flex;flex-direction:column;gap:8px">${a}</div>
        </div>
        <div>
          <h4 style="margin:0 0 8px">裝備背包</h4>
          <div style="display:flex;flex-direction:column;gap:8px;max-height:220px;overflow-y:auto;margin-bottom:12px">
            ${o}
          </div>
          <h4 style="margin:8px 0">持有道具</h4>
          <div style="display:flex;flex-direction:column;gap:8px;max-height:170px;overflow-y:auto">
            ${l||'<div style="color:#9db2e8">沒有消耗道具</div>'}
          </div>
        </div>
      </div>
    `,h=>{h.querySelectorAll("[data-m-idx]").forEach(d=>{d.onclick=()=>this.openPartyModal(Number(d.dataset.mIdx))}),h.querySelectorAll("[data-equip-idx]").forEach(d=>{d.onclick=()=>{const u=Number(d.dataset.equipIdx),p=this.state.inventory.equips[u],g=Qt[p];if(!g)return;this.state.inventory.equips.splice(u,1);const _=t.equipment[g.slot];_&&this.state.inventory.equips.push(_),t.equipment[g.slot]=p,this.onEquipmentChanged(),ft(`✅ ${t.name} 裝備了【${g.name}】！`),this.openPartyModal(e)}}),h.querySelectorAll("[data-unequip]").forEach(d=>{d.onclick=()=>{const u=d.dataset.unequip,p=t.equipment[u];p&&(this.state.inventory.equips.push(p),t.equipment[u]=null,this.onEquipmentChanged()),this.openPartyModal(e)}}),h.querySelectorAll("[data-use-item]").forEach(d=>{d.onclick=()=>{const u=d.dataset.useItem,p=qn[u];if(!(!p||(this.state.inventory.items[u]||0)<=0)){if(p.type==="heal_hp"){if(t.hp>=n.maxHp)return ft("HP 已經是滿的了！");t.hp=Math.min(n.maxHp,t.hp+p.power)}else if(p.type==="heal_mp"){if(t.mp>=n.maxMp)return ft("MP 已經是滿的了！");t.mp=Math.min(n.maxMp,t.mp+p.power)}this.state.inventory.items[u]--,Re.heal(),this.openPartyModal(e)}}})})}openShopModal(){const e=["copper_sword","steel_sword","flame_sword","holy_staff","sage_staff","leather_armor","chain_mail","dragon_mail","iron_shield","magic_shield","wind_ring","water_pearl","life_amulet"],t=["herb","high_herb","magic_water","bomb_rock","yggdrasil_leaf"],n=e.map(r=>{const a=Qt[r],o=[a.atk?`攻+${a.atk}`:"",a.def?`防+${a.def}`:"",a.agi?`速+${a.agi}`:"",a.hp?`HP+${a.hp}`:"",a.mp?`MP+${a.mp}`:""].filter(Boolean).join(" ");return`
          <div class="list-card">
            <div class="list-card-info">
              <div><strong>${a.name}</strong> <span style="color:#ffd76b">${a.price} G</span></div>
              <div class="list-card-sub">${o} · ${a.desc}</div>
            </div>
            <button class="dq-btn" data-buy-eq="${r}" ${this.state.gold<a.price?"disabled":""}>購買</button>
          </div>`}).join(""),i=t.map(r=>{const a=qn[r];return`
          <div class="list-card">
            <div class="list-card-info">
              <div><strong>${a.name}</strong> <span style="color:#ffd76b">${a.price} G</span>（持有 ${this.state.inventory.items[r]||0}）</div>
              <div class="list-card-sub">${a.desc}</div>
            </div>
            <button class="dq-btn" data-buy-item="${r}" ${this.state.gold<a.price?"disabled":""}>購買</button>
          </div>`}).join("");this.openHtml(`
      <div class="modal-header">
        <h2>🏪 王都武器防具與道具店（持有：${this.state.gold} G）</h2>
        <button class="dq-btn" data-close-modal>離開商店</button>
      </div>
      <div class="grid-2">
        <div>
          <h4 style="margin:0 0 8px">⚔️ 裝備商店</h4>
          <div style="display:flex;flex-direction:column;gap:8px;max-height:380px;overflow-y:auto">${n}</div>
        </div>
        <div>
          <h4 style="margin:0 0 8px">🧪 消耗道具</h4>
          <div style="display:flex;flex-direction:column;gap:8px;max-height:380px;overflow-y:auto">${i}</div>
        </div>
      </div>
    `,r=>{r.querySelectorAll("[data-buy-eq]").forEach(a=>{a.onclick=()=>{const o=Qt[a.dataset.buyEq];this.state.gold<o.price||(this.state.gold-=o.price,this.state.inventory.equips.push(o.id),Re.chest(),ft(`🛍️ 購買了【${o.name}】，請到裝備選單(I)穿戴！`),this.openShopModal())}}),r.querySelectorAll("[data-buy-item]").forEach(a=>{a.onclick=()=>{const o=qn[a.dataset.buyItem];this.state.gold<o.price||(this.state.gold-=o.price,this.state.inventory.items[o.id]=(this.state.inventory.items[o.id]||0)+1,Re.confirm(),ft(`🛍️ 購買了【${o.name}】！`),this.openShopModal())}})})}openInnModal(){this.openHtml(`
      <div class="modal-header">
        <h2>🛏️ 阿雷夫旅店 (宿屋)</h2>
        <button class="dq-btn" data-close-modal>離開</button>
      </div>
      <p style="line-height:1.8">
        「歡迎來到王都旅店！住宿一晚只要 <strong>15 G</strong>，可以讓全體夥伴的 HP 與 MP 完全回復並記錄冒險進度喔！」
      </p>
      <div style="display:flex;gap:12px;margin-top:16px">
        <button class="dq-btn primary" id="btn-inn-rest" ${this.state.gold<15?"disabled":""}>💤 休息一晚 (15 G)</button>
        <button class="dq-btn" data-close-modal>下次再來</button>
      </div>
    `,e=>{e.querySelector("#btn-inn-rest").onclick=()=>{if(!(this.state.gold<15)){this.state.gold-=15;for(const t of this.state.party){const n=_t(t);t.hp=n.maxHp,t.mp=n.maxMp}Re.heal(),this.onSave(),ft("✨ 全隊體力與魔力已完全回復，冒險進度已保存！"),this.close()}}})}openWorldMapModal(e){const t=Object.entries(this.world.biomeCenters).map(([n,i])=>{const r=fn[n];return`
          <div class="list-card">
            <div class="list-card-info">
              <div><strong>${r.name}</strong> <span class="badge">${r.levelRange}</span></div>
              <div class="list-card-sub">座標 (${i.x}, ${i.z})</div>
            </div>
            <button class="dq-btn" data-warp="${n}">傳送</button>
          </div>`}).join("");this.openHtml(`
      <div class="modal-header">
        <h2>🗺️ 世界地圖與魯拉傳送水晶</h2>
        <button class="dq-btn" data-close-modal>關閉</button>
      </div>
      <div class="grid-2">
        <div style="text-align:center">
          <canvas id="big-map-canvas" width="300" height="300" style="border:2px solid #8cb2ff;border-radius:6px"></canvas>
          <div style="font-size:12px;color:#bdd0ff;margin-top:6px">
            ⬜ 你的位置　🟨 未開寶箱　🟪 未招募夥伴　🟥 BOSS 魔王
          </div>
        </div>
        <div style="display:flex;flex-direction:column;gap:8px;max-height:330px;overflow-y:auto">
          ${t}
        </div>
      </div>
    `,n=>{const r=n.querySelector("#big-map-canvas").getContext("2d");r.drawImage(this.minimapBg,0,0,300,300);const a=(c,h)=>[(c-xt)/Yt*300,(h-xt)/Yt*300];r.fillStyle="#ffe24a";for(const c of this.world.chests){if(c.opened)continue;const[h,d]=a(c.x,c.z);r.fillRect(h-3,d-3,6,6)}r.fillStyle="#ff6be6";for(const c of this.world.npcs)if(c.role==="recruit"&&!this.state.party.some(h=>h.id===c.companionId)){const[h,d]=a(c.x,c.z);r.fillRect(h-4,d-4,8,8)}r.fillStyle="#ff2b2b";for(const c of this.world.bossSpawns){if(c.defeated)continue;const[h,d]=a(c.x,c.z);r.beginPath(),r.arc(h,d,6,0,Math.PI*2),r.fill()}const[o,l]=a(e.x,e.z);r.fillStyle="#ffffff",r.beginPath(),r.arc(o,l,6,0,Math.PI*2),r.fill(),r.strokeStyle="#000",r.lineWidth=2,r.stroke(),n.querySelectorAll("[data-warp]").forEach(c=>{c.onclick=()=>{const h=this.world.biomeCenters[c.dataset.warp];h&&(Re.spell(),this.onTeleport(h.x,h.z),this.close(),ft(`✨ 使用魯拉咒文傳送到了【${h.label}】！`))}})})}openQuizSettingsModal(){var r;const e=this.state.student,t=Cs(this.state.quizDifficulty,"intermediate"),n=Us[t]||"初級";let i="";if(e){const a=new Set(((r=this.state.selectedWeakNodes)==null?void 0:r.length)>0?this.state.selectedWeakNodes:e.uniqueWeakNodes),o=e.uniqueWeakNodes.map(l=>{var _,m,f,T;const c=ma(l),h=((_=e.progress)==null?void 0:_[`${l}_${t}`])===!0,d=(m=e.progress)==null?void 0:m[`${l}_${t}_score`],u=(f=e.gameNodeStats)==null?void 0:f[l],p=u?`遊戲作答 ${u.correct}/${u.attempts}`:"尚未在遊戲作答",g=a.has(l);return`
            <div class="list-card" style="${g?"border-color:#f6c945;background:rgba(46,78,165,0.55)":"opacity:0.72"}">
              <label style="display:flex;align-items:flex-start;gap:10px;cursor:pointer;flex:1">
                <input type="checkbox" class="modal-weak-cb" value="${l}" ${g?"checked":""} style="width:18px;height:18px;margin-top:3px;accent-color:#f6c945" />
                <div class="list-card-info">
                  <div>
                    <strong>${l}</strong>
                    <span class="badge">${h?`✓ ${n}完成${d?` (${d})`:""}`:`待加強 · 錯題權重×${((T=e.weakWeights)==null?void 0:T[l])||1}`}</span>
                  </div>
                  <div class="list-card-sub">${c} · ${p}</div>
                </div>
              </label>
              <button class="dq-btn" data-pick-node="${l}">只練這題</button>
            </div>`}).join("");i=`
        <div class="dq-box" style="margin:12px 0;padding:10px 12px">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:8px">
            <div>
              <strong style="color:#f6c945">🎓 ${e.name} 同學（學號 ${e.id}）</strong>
              <span class="badge" id="modal-selected-count">已選 ${a.size} / ${e.uniqueWeakNodes.length} 個弱點</span>
            </div>
            <div style="display:flex;gap:6px;flex-wrap:wrap">
              <button class="chip-btn" id="btn-modal-all">全選</button>
              <button class="chip-btn" id="btn-modal-todo">只選未完成</button>
              <button class="chip-btn" id="btn-modal-none">清空</button>
            </div>
          </div>
          <div style="display:flex;flex-direction:column;gap:8px;max-height:240px;overflow-y:auto">
            ${o||'<div style="color:#9db2e8">此學生目前沒有弱點節點！</div>'}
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
          <input type="text" id="modal-sid-input" class="dq-input" placeholder="輸入學生號碼切換登入（例：502、503...）" value="${e?e.id:""}" />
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
    `,a=>{a.querySelector("#cfg-subject").onchange=u=>{this.state.quizSubject=u.target.value},a.querySelector("#cfg-diff").onchange=u=>{this.state.quizDifficulty=u.target.value,this.openQuizSettingsModal()};const o=async u=>{await this.onStudentLogin(u)&&this.openQuizSettingsModal()};a.querySelector("#modal-sid-btn").onclick=()=>{o(a.querySelector("#modal-sid-input").value)},a.querySelector("#modal-sid-input").onkeydown=u=>{u.key==="Enter"&&o(u.target.value)};const l=()=>{const u=Array.from(a.querySelectorAll(".modal-weak-cb:checked")).map(g=>g.value);this.state.selectedWeakNodes=u,this.state.quizSubject="weakness";const p=a.querySelector("#modal-selected-count");p&&e&&(p.textContent=`已選 ${u.length} / ${e.uniqueWeakNodes.length} 個弱點`)};a.querySelectorAll(".modal-weak-cb").forEach(u=>{u.onchange=l});const c=a.querySelector("#btn-modal-all");c&&e&&(c.onclick=()=>{this.state.selectedWeakNodes=[...e.uniqueWeakNodes],this.state.quizSubject="weakness",this.openQuizSettingsModal()});const h=a.querySelector("#btn-modal-todo");h&&e&&(h.onclick=()=>{const u=e.uniqueWeakNodes.filter(p=>{var g;return((g=e.progress)==null?void 0:g[`${p}_${t}`])!==!0});this.state.selectedWeakNodes=u.length>0?u:[...e.uniqueWeakNodes],this.state.quizSubject="weakness",this.openQuizSettingsModal()});const d=a.querySelector("#btn-modal-none");d&&(d.onclick=()=>{a.querySelectorAll(".modal-weak-cb").forEach(u=>{u.checked=!1}),l()}),a.querySelectorAll("[data-pick-node]").forEach(u=>{u.onclick=()=>{this.state.selectedWeakNodes=[u.dataset.pickNode],this.state.quizSubject="weakness",ft(`🎯 已鎖定練習弱點：【${u.dataset.pickNode}】`),this.openQuizSettingsModal()}})})}openNpcModal(e){if(e.role==="inn")return this.openInnModal();if(e.role==="shop")return this.openShopModal();if(e.role==="king"){const n=this.world.bossSpawns.find(i=>i.id==="boss_dragon_lord"&&!i.defeated)?`「勇敢的羅德後裔啊！方塊世界正遭到<strong>暗黑龍王</strong>的威脅，牠盤據在東北方的【灼熱火山絕境】。<br/><br/>
           先在城鎮西南方教堂招募神官<strong>艾莉娜</strong>，再去西方【希望草原】與東方【熱砂荒漠】鍛鍊答題實力與收集裝備，並找出迷宮與深海中的寶藏與夥伴吧！」`:"「真是太不可思議了！你已經擊敗了暗黑龍王，為方塊王國帶回和平！請繼續自由探索世界的每一個角落與寶箱吧！」";this.openHtml(`
        <div class="modal-header">
          <h2>👑 ${e.name}</h2>
          <button class="dq-btn" data-close-modal>退下</button>
        </div>
        <p style="line-height:1.85;font-size:15px">${n}</p>
      `);return}if(e.role==="recruit"){const t=nl[e.companionId];if(this.state.party.some(i=>i.id===t.id)){this.openHtml(`
          <div class="modal-header"><h2>💬 ${t.name}</h2><button class="dq-btn" data-close-modal>關閉</button></div>
          <p>「我們已經是並肩作戰的夥伴囉！」</p>
        `);return}this.openHtml(`
        <div class="modal-header">
          <h2>🤝 招募夥伴：${t.name}（${t.role}）</h2>
          <button class="dq-btn" data-close-modal>稍後再說</button>
        </div>
        <p style="line-height:1.8;font-size:15px">${t.joinQuote}</p>
        <div class="dq-box" style="margin:12px 0;font-size:13px">
          初始等級：Lv.${t.baseLevel}｜特長能力：${t.abilities.map(i=>{var r;return(r=As[i])==null?void 0:r.name}).join("、")}
        </div>
        <button class="dq-btn primary" id="btn-recruit-now">✨ 邀請 ${t.name} 加入隊伍！</button>
      `,i=>{i.querySelector("#btn-recruit-now").onclick=()=>{const r=bp(t.id);this.state.party.push(r),Re.levelUp(),this.onPartyChanged(),this.close(),ft(`🎉 夥伴【${t.name}】加入了冒險隊伍！`)}})}}}const Gp="mc_dq_3d_save_v1_",bo="mc_dq_last_student";class Vp{constructor(){this.canvas=document.getElementById("game-canvas"),this.renderer=new Sp({canvas:this.canvas,antialias:!0,alpha:!1,powerPreference:"default"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setSize(window.innerWidth,window.innerHeight),this.contextLost=!1,this.canvas.addEventListener("webglcontextlost",e=>{e.preventDefault(),this.contextLost=!0}),this.canvas.addEventListener("webglcontextrestored",()=>{this.contextLost=!1}),this.scene=new Rc,this.scene.background=new ke(8112127),this.scene.fog=new ua(10278655,.008),this.camera=new Gt(65,window.innerWidth/window.innerHeight,.25,180),this.hemiLight=new Uc(16777215,3885160,.9),this.scene.add(this.hemiLight),this.dirLight=new Fc(16774624,.95),this.dirLight.position.set(45,80,35),this.scene.add(this.dirLight),this.world=new Ap,this.worldMesh=this.world.buildMeshes(),this.scene.add(this.worldMesh),this.state={party:[Ep()],gold:180,inventory:{equips:[],items:{herb:6,high_herb:1,magic_water:2}},quizSubject:"all",quizDifficulty:"beginner",quizStreak:0,quizCorrectTotal:0,student:null,targetWeakNode:"auto",selectedWeakNodes:[]},this.worldLabelsEl=document.getElementById("world-labels"),this.labelPool=new Map,this.currentEnvMode="",this.currentCamDist=5.8,this.targetSkyColor=new ke(8112127),this.targetFogColor=new ke(10278655),this.lastPromptText="",this.worldSigns=[{id:"sign_w",text:"⬅️ 西門：希望草原",x:-16,y:15.2,z:0},{id:"sign_e",text:"➡️ 東門：熱砂荒漠",x:16,y:15.2,z:0},{id:"sign_s",text:"⬇️ 南門：珊瑚海淵",x:0,y:15.2,z:16},{id:"sign_n",text:"⬆️ 北門：迷宮・冰峰・火山",x:0,y:15.2,z:-16}],this.playerPos=new O(0,this.world.getSurfaceY(0,4),4),this.playerVel=new O,this.playerYaw=0,this.camPitch=.36,this.firstPerson=!1,this.onGround=!1,this.oxygen=100,this.trailHistory=[],this.keys=new Set,this.isDragging=!1,this.lastMouse={x:0,y:0},this.running=!1,this.encounterGrace=0,this.touchEnabled=typeof window<"u"&&("ontouchstart"in window||navigator.maxTouchPoints>0),this.touchMoveX=0,this.touchMoveY=0,this.touchSprint=!1,this.touchJump=!1,this.joyTouchId=null,this.lookTouchId=null,this.lastTouchLook={x:0,y:0},this.entityGroup=new At,this.scene.add(this.entityGroup),this.heroMesh=null,this.followerMeshes=[],this.chestMeshes=[],this.npcMeshes=[],this.roamingMonsters=[],this.bossMeshes=[],this.weatherParticles=[],this.initAmbientWeather(),this.initWorldEntities(),this.menuUI=new Hp({state:this.state,world:this.world,onEquipmentChanged:()=>this.refreshPartyVisuals(),onPartyChanged:()=>this.rebuildFollowersAndNpcs(),onTeleport:(e,t)=>{this.playerPos.set(e,this.world.getSurfaceY(e,t)+.5,t),this.playerVel.set(0,0,0),this.trailHistory=[]},onSave:()=>this.saveGame(),onStudentLogin:e=>this.handleStudentLogin(e)}),this.battle=new zp({scene:this.scene,camera:this.camera,state:this.state,showToast:ft,onFinish:e=>this.onBattleFinished(e)}),this.bindEvents(),this.initExamSystem(),this.lastTime=performance.now(),this.loop(this.lastTime)}async initExamSystem(){await sl();const e=localStorage.getItem(bo);e?(document.getElementById("student-id-input").value=e,await this.handleStudentLogin(e,!0)):this.checkSavedGame(),new URLSearchParams(window.location.search).get("autostart")==="1"&&(localStorage.getItem(this.getSaveKey())&&this.loadGame(),this.startAdventure(!0))}async handleStudentLogin(e,t=!1){const n=document.getElementById("student-login-msg"),i=await Dp(e);if(!i)return n&&(n.style.color="#ff8585",n.textContent="❌ 找不到該學生號碼，請確認座號或聯絡老師。"),t||ft("❌ 找不到該學生號碼"),!1;this.state.student=i,this.state.targetWeakNode="auto",this.state.selectedWeakNodes=[...i.uniqueWeakNodes],this.state.quizSubject="weakness",localStorage.setItem(bo,i.id);const r=document.getElementById("start-subject");return r&&(r.value="weakness"),n&&(n.style.color="#4be384",n.textContent=`✅ 已登入：${i.name} 同學（共 ${i.uniqueWeakNodes.length} 個弱點單元）`),this.checkSavedGame(),localStorage.getItem(this.getSaveKey())&&this.loadGame(),(!this.state.selectedWeakNodes||this.state.selectedWeakNodes.length===0)&&(this.state.selectedWeakNodes=[...i.uniqueWeakNodes]),this.renderTitleWeaknessPicker(),t||(Re.confirm(),ft(`🎓 已載入 ${i.name} 同學的 ${i.uniqueWeakNodes.length} 個弱點，請勾選後開始冒險！`)),!0}renderTitleWeaknessPicker(){var d,u,p,g;const e=document.getElementById("student-weakness-picker"),t=document.getElementById("title-weakness-list"),n=document.getElementById("picker-summary"),i=document.getElementById("btn-start-student"),r=this.state.student;if(!e||!t||!r){e&&e.classList.add("hidden"),i&&i.classList.add("hidden");return}e.classList.remove("hidden"),i&&i.classList.remove("hidden");const a=((d=document.getElementById("start-difficulty"))==null?void 0:d.value)||this.state.quizDifficulty,o=Cs(a,"intermediate"),l=Us[o]||"初級",c=new Set(this.state.selectedWeakNodes),h=()=>{const _=this.state.selectedWeakNodes.length;n&&(n.textContent=`請勾選要練習的弱點（已選 ${_} / ${r.uniqueWeakNodes.length} 個）：`),i&&(i.textContent=_>0?`⚔️ 開始弱點冒險（${_} 個單元）`:"⚔️ 開始全部弱點冒險")};t.innerHTML="";for(const _ of r.uniqueWeakNodes){const m=ma(_),f=((u=r.progress)==null?void 0:u[`${_}_${o}`])===!0,T=(p=r.progress)==null?void 0:p[`${_}_${o}_score`],b=c.has(_),S=document.createElement("label");S.className=`weak-check-item ${b?"checked":""}`,S.innerHTML=`
        <input type="checkbox" value="${_}" ${b?"checked":""} />
        <div class="weak-check-meta">
          <div class="weak-check-title">
            <strong style="color:#f6c945">${_}</strong>
            <span class="badge">${f?`✓ ${l}已完成${T?` (${T})`:""}`:`待加強 · 錯題權重×${((g=r.weakWeights)==null?void 0:g[_])||1}`}</span>
          </div>
          <div class="weak-check-desc">${m}</div>
        </div>
      `;const D=S.querySelector("input");D.onchange=()=>{S.classList.toggle("checked",D.checked),this.state.selectedWeakNodes=Array.from(t.querySelectorAll('input[type="checkbox"]:checked')).map(w=>w.value),h()},t.appendChild(S)}h()}getSaveKey(){return`${Gp}${this.state.student?this.state.student.id:"guest"}`}initAmbientWeather(){const e=new xn(.12,.12,.12),t=new Ls({color:16777215,transparent:!0,opacity:.7});for(let n=0;n<65;n++){const i=new Rt(e,t);i.visible=!1,this.scene.add(i),this.weatherParticles.push({mesh:i,ox:(Math.random()-.5)*24,oy:Math.random()*14,oz:(Math.random()-.5)*24,speed:1.5+Math.random()*2.5})}}initWorldEntities(){this.heroMesh=Oi({bodyColor:this.state.party[0].color,hatColor:this.state.party[0].hatColor,isHero:!0}),this.heroMesh.userData.updateFromMember(this.state.party[0]),this.entityGroup.add(this.heroMesh),this.chestMeshes=this.world.chests.map(e=>{const t=Rp(e.opened);return t.position.set(e.x,e.y,e.z),this.entityGroup.add(t),{data:e,mesh:t}}),this.rebuildFollowersAndNpcs(),this.bossMeshes=this.world.bossSpawns.map(e=>{const t=Ms[e.monsterId],n=ta(t);return n.position.set(e.x,e.y,e.z),n.visible=!e.defeated,this.entityGroup.add(n),{data:e,mesh:n}}),this.spawnInitialRoamingMonsters()}refreshPartyVisuals(){this.heroMesh&&this.heroMesh.userData.updateFromMember(this.state.party[0])}rebuildFollowersAndNpcs(){for(const e of this.followerMeshes)this.entityGroup.remove(e.mesh);this.followerMeshes=[];for(let e=1;e<this.state.party.length;e++){const t=this.state.party[e],n=Oi({bodyColor:t.color,hatColor:t.hatColor,isMage:t.id==="selina"});n.userData.updateFromMember(t),n.position.copy(this.playerPos),this.entityGroup.add(n),this.followerMeshes.push({member:t,mesh:n})}for(const e of this.npcMeshes)this.entityGroup.remove(e.mesh);this.npcMeshes=[];for(const e of this.world.npcs){if(e.role==="recruit"&&this.state.party.some(n=>n.id===e.companionId))continue;const t=Oi({bodyColor:e.color,hatColor:e.hatColor,isMage:e.companionId==="selina"});t.position.set(e.x,e.y,e.z),this.entityGroup.add(t),this.npcMeshes.push({data:e,mesh:t})}}spawnInitialRoamingMonsters(){const e=[{biome:"grassland",centers:[[-26,4],[-34,-8],[-44,12],[-54,-4],[-38,16],[-48,-14]],count:6,guaranteed:["wild_boar","muntjac","sambar_deer","wild_boar","slime"]},{biome:"desert",centers:[[28,12],[44,-10],[48,14],[32,-14]],count:5},{biome:"underwater",centers:[[-18,36],[16,40],[-8,56],[20,56]],count:5},{biome:"labyrinth",centers:[[-32,-32],[-44,-44],[-32,-56],[-56,-36]],count:5},{biome:"frost",centers:[[-6,-44],[10,-56],[-10,-58],[4,-52]],count:5,guaranteed:["formosan_serow","sambar_deer","formosan_serow"]},{biome:"volcano",centers:[[32,-47],[46,-47],[42,-34]],count:4}];for(const t of e){const n=fn[t.biome].monsters;for(let i=0;i<t.count;i++){const[r,a]=t.centers[i%t.centers.length],o=t.guaranteed&&i<t.guaranteed.length?t.guaranteed[i]:n[Math.floor(Math.random()*n.length)];this.spawnSingleMonster(o,t.biome,r,a)}}}spawnSingleMonster(e,t,n,i){const r=Ms[e],a=ta(r);let o=n,l=i;for(let h=0;h<16;h++){const d=Math.round(n+(Math.random()-.5)*6),u=Math.round(i+(Math.random()-.5)*6),p=this.world.getSurfaceY(d,u);if(this.world.getBlock(d,p-1,u)!==B.LAVA&&(t!=="labyrinth"||p<=14)){o=d,l=u;break}}const c=this.world.getSurfaceY(o,l);a.position.set(o,c,l),this.entityGroup.add(a),this.roamingMonsters.push({monsterId:e,biome:t,homeX:o,homeZ:l,mesh:a,dirAngle:Math.random()*Math.PI*2,respawnTimer:0,alive:!0})}bindEvents(){window.addEventListener("resize",()=>{this.camera.aspect=window.innerWidth/window.innerHeight,this.camera.updateProjectionMatrix(),this.renderer.setSize(window.innerWidth,window.innerHeight)}),window.addEventListener("keydown",e=>{var n,i;const t=!!Re.ctx;if(Re.ensureCtx(),!t&&this.running&&!this.battle.active&&Re.setBgm("explore"),this.keys.add(e.code),!this.running){const r=(n=document.activeElement)==null?void 0:n.tagName;if(e.code==="Enter"&&((i=document.activeElement)==null?void 0:i.id)==="student-id-input"){e.preventDefault(),this.handleStudentLogin(document.activeElement.value);return}(e.code==="Enter"||e.code==="Space")&&r!=="INPUT"&&r!=="SELECT"&&(e.preventDefault(),localStorage.getItem(this.getSaveKey())?this.loadGame():(this.state.quizSubject=document.getElementById("start-subject").value,this.state.quizDifficulty=document.getElementById("start-difficulty").value,!this.state.student&&this.state.quizSubject==="weakness"&&(this.state.quizSubject="all")),this.startAdventure());return}if(!this.battle.active){if(e.code==="Escape"&&this.menuUI.isOpen()){this.menuUI.close();return}this.menuUI.isOpen()||(["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(e.code)&&e.preventDefault(),e.code==="KeyE"?this.tryInteract():e.code==="KeyI"?this.menuUI.openPartyModal(0):e.code==="KeyM"?this.menuUI.openWorldMapModal(this.playerPos):e.code==="KeyQ"?this.menuUI.openQuizSettingsModal():e.code==="KeyV"&&this.toggleCameraMode())}}),window.addEventListener("keyup",e=>{this.keys.delete(e.code)}),this.canvas.addEventListener("mousedown",e=>{const t=!!Re.ctx;Re.ensureCtx(),!t&&this.running&&!this.battle.active&&Re.setBgm("explore"),!(!this.running||this.battle.active||this.menuUI.isOpen())&&(this.isDragging=!0,this.lastMouse={x:e.clientX,y:e.clientY})}),window.addEventListener("mousemove",e=>{if(!this.isDragging||!this.running||this.battle.active||this.menuUI.isOpen())return;const t=e.clientX-this.lastMouse.x,n=e.clientY-this.lastMouse.y;this.lastMouse={x:e.clientX,y:e.clientY},this.playerYaw-=t*.006,this.camPitch=Math.max(-.55,Math.min(.95,this.camPitch+n*.005))}),window.addEventListener("mouseup",()=>{this.isDragging=!1}),document.getElementById("btn-menu-party").onclick=()=>{this.battle.active||this.menuUI.openPartyModal(0)},document.getElementById("btn-menu-map").onclick=()=>{this.battle.active||this.menuUI.openWorldMapModal(this.playerPos)},document.getElementById("btn-menu-quiz").onclick=()=>{this.battle.active||this.menuUI.openQuizSettingsModal()},document.getElementById("btn-toggle-cam").onclick=e=>{e.currentTarget.blur(),this.toggleCameraMode()},document.getElementById("btn-toggle-touch").onclick=e=>{e.currentTarget.blur(),this.touchEnabled=!this.touchEnabled,this.syncTouchControlsVisibility(),ft(this.touchEnabled?"🕹️ 已開啟觸控虛擬搖桿":"⌨️ 已隱藏觸控虛擬搖桿")},document.getElementById("btn-toggle-sound").onclick=e=>{e.currentTarget.blur();const t=Re.toggle();document.getElementById("btn-toggle-sound").textContent=t?"🔊 音效":"🔇 靜音"},document.getElementById("btn-save-game").onclick=e=>{e.currentTarget.blur(),this.saveGame(),ft("💾 冒險進度已儲存！")},document.getElementById("hud-student-badge").onclick=()=>{this.battle.active||this.menuUI.openQuizSettingsModal()},document.getElementById("interaction-prompt").onclick=()=>{this.running&&!this.battle.active&&!this.menuUI.isOpen()&&this.tryInteract()},this.bindTouchControls(),document.getElementById("btn-student-login").onclick=async()=>{const e=document.getElementById("student-id-input").value;await this.handleStudentLogin(e)},document.getElementById("btn-start-student").onclick=()=>{this.state.student&&(this.state.quizSubject=document.getElementById("start-subject").value,this.state.quizDifficulty=document.getElementById("start-difficulty").value,this.state.selectedWeakNodes.length===0&&(this.state.selectedWeakNodes=[...this.state.student.uniqueWeakNodes]),this.startAdventure())},document.getElementById("start-difficulty").onchange=()=>{this.state.student&&this.renderTitleWeaknessPicker()},document.getElementById("btn-title-select-all").onclick=()=>{this.state.student&&(this.state.selectedWeakNodes=[...this.state.student.uniqueWeakNodes],this.renderTitleWeaknessPicker())},document.getElementById("btn-title-select-todo").onclick=()=>{var i;if(!this.state.student)return;const e=((i=document.getElementById("start-difficulty"))==null?void 0:i.value)||this.state.quizDifficulty,t=Cs(e,"intermediate"),n=this.state.student.uniqueWeakNodes.filter(r=>{var a;return((a=this.state.student.progress)==null?void 0:a[`${r}_${t}`])!==!0});this.state.selectedWeakNodes=n.length>0?n:[...this.state.student.uniqueWeakNodes],this.renderTitleWeaknessPicker()},document.getElementById("btn-title-select-none").onclick=()=>{this.state.selectedWeakNodes=[],this.renderTitleWeaknessPicker()},document.getElementById("btn-new-game").onclick=()=>{this.state.student=null,this.state.selectedWeakNodes=[],this.state.quizSubject=document.getElementById("start-subject").value,this.state.quizSubject==="weakness"&&(this.state.quizSubject="all"),this.state.quizDifficulty=document.getElementById("start-difficulty").value,this.startAdventure()},document.getElementById("btn-continue-game").onclick=()=>{this.loadGame(),this.startAdventure()}}syncTouchControlsVisibility(){const e=document.getElementById("touch-controls");e&&e.classList.toggle("hidden",!this.touchEnabled||!this.running||this.battle.active)}bindTouchControls(){const e=document.getElementById("touch-joystick"),t=document.getElementById("touch-joystick-knob"),n=document.getElementById("btn-touch-jump"),i=document.getElementById("btn-touch-interact"),r=()=>{const h=!!Re.ctx;Re.ensureCtx(),!h&&this.running&&!this.battle.active&&Re.setBgm("explore")},a=h=>{const d=e.getBoundingClientRect(),u=d.left+d.width/2,p=d.top+d.height/2,g=d.width*.42;let _=h.clientX-u,m=h.clientY-p;const f=Math.hypot(_,m);f>g&&(_=_/f*g,m=m/f*g),t.style.transform=`translate3d(${_}px, ${m}px, 0)`;const T=_/g,b=m/g;this.touchMoveX=Math.abs(T)<.14?0:T,this.touchMoveY=Math.abs(b)<.14?0:-b,this.touchSprint=f>=g*.85},o=()=>{this.joyTouchId=null,this.touchMoveX=0,this.touchMoveY=0,this.touchSprint=!1,t.style.transform="translate3d(0, 0, 0)"};e.addEventListener("touchstart",h=>{if(h.preventDefault(),r(),this.joyTouchId!==null)return;const d=h.changedTouches[0];this.joyTouchId=d.identifier,a(d)},{passive:!1}),e.addEventListener("touchmove",h=>{h.preventDefault();for(const d of h.changedTouches)if(d.identifier===this.joyTouchId){a(d);break}},{passive:!1});const l=h=>{for(const d of h.changedTouches)if(d.identifier===this.joyTouchId){o();break}};e.addEventListener("touchend",l),e.addEventListener("touchcancel",l),this.canvas.addEventListener("touchstart",h=>{if(r(),!(!this.running||this.battle.active||this.menuUI.isOpen())){h.preventDefault();for(const d of h.changedTouches)if(this.lookTouchId===null&&d.identifier!==this.joyTouchId){this.lookTouchId=d.identifier,this.lastTouchLook={x:d.clientX,y:d.clientY};break}}},{passive:!1}),this.canvas.addEventListener("touchmove",h=>{if(!(!this.running||this.battle.active||this.menuUI.isOpen())){h.preventDefault();for(const d of h.changedTouches)if(d.identifier===this.lookTouchId){const u=d.clientX-this.lastTouchLook.x,p=d.clientY-this.lastTouchLook.y;this.lastTouchLook={x:d.clientX,y:d.clientY},this.playerYaw-=u*.007,this.camPitch=Math.max(-.55,Math.min(.95,this.camPitch+p*.006));break}}},{passive:!1});const c=h=>{for(const d of h.changedTouches)if(d.identifier===this.lookTouchId){this.lookTouchId=null;break}};this.canvas.addEventListener("touchend",c),this.canvas.addEventListener("touchcancel",c),n.addEventListener("touchstart",h=>{h.preventDefault(),r(),this.touchJump=!0},{passive:!1}),n.addEventListener("touchend",()=>{this.touchJump=!1}),n.addEventListener("touchcancel",()=>{this.touchJump=!1}),n.addEventListener("mousedown",()=>{this.touchJump=!0}),window.addEventListener("mouseup",()=>{this.touchJump=!1}),i.addEventListener("click",h=>{h.currentTarget.blur(),this.running&&!this.battle.active&&!this.menuUI.isOpen()&&this.tryInteract()})}toggleCameraMode(){this.firstPerson=!this.firstPerson,this.heroMesh.visible=!this.firstPerson,document.getElementById("crosshair").classList.toggle("hidden",!this.firstPerson),ft(this.firstPerson?"👁️ 已切換為第一人稱視角":"🎥 已切換為第三人稱冒險視角")}startAdventure(e=!1){document.getElementById("title-screen").classList.add("hidden"),document.getElementById("hud").classList.remove("hidden"),this.running=!0,this.syncTouchControlsVisibility(),e||(Re.confirm(),Re.setBgm("explore")),this.state.student?ft(`⚔️ ${this.state.student.name} 同學出發！打怪將自動練習您的弱點單元！`):ft("⚔️ 歡迎來到麥塊勇者鬥惡龍！與王都國王或艾莉娜對話開始冒險吧！")}checkSavedGame(){const e=!!localStorage.getItem(this.getSaveKey());document.getElementById("btn-continue-game").classList.toggle("hidden",!e)}saveGame(){const{student:e,...t}=this.state,n={state:t,pos:{x:this.playerPos.x,y:this.playerPos.y,z:this.playerPos.z},openedChests:this.world.chests.filter(i=>i.opened).map(i=>i.id),defeatedBosses:this.world.bossSpawns.filter(i=>i.defeated).map(i=>i.id)};localStorage.setItem(this.getSaveKey(),JSON.stringify(n))}loadGame(){try{const e=localStorage.getItem(this.getSaveKey());if(!e)return;const t=JSON.parse(e);if(t.state){const r=this.state.student;this.state=Object.assign(this.state,t.state),r&&(this.state.student=r,this.state.quizSubject||(this.state.quizSubject="weakness"))}t.pos&&this.playerPos.set(t.pos.x,t.pos.y,t.pos.z);const n=new Set(t.openedChests||[]);this.chestMeshes.forEach(r=>{n.has(r.data.id)&&(r.data.opened=!0,r.mesh.userData.lidPivot.rotation.x=-.95)});const i=new Set(t.defeatedBosses||[]);this.bossMeshes.forEach(r=>{i.has(r.data.id)&&(r.data.defeated=!0,r.mesh.visible=!1)}),this.battle.state=this.state,this.menuUI.state=this.state,this.refreshPartyVisuals(),this.rebuildFollowersAndNpcs()}catch{}}getNearestInteractable(){let e=null,t=3;for(const n of this.chestMeshes){if(n.data.opened)continue;const i=this.playerPos.distanceTo(n.mesh.position);i<t&&(t=i,e={type:"chest",target:n,label:`開啟 ${n.data.label}`})}for(const n of this.npcMeshes){const i=this.playerPos.distanceTo(n.mesh.position);i<t&&(t=i,e={type:"npc",target:n,label:`與 ${n.data.name} 對話`})}for(const n of this.bossMeshes){if(n.data.defeated)continue;const i=this.playerPos.distanceTo(n.mesh.position);i<4.2&&i<t+1.2&&(t=i,e={type:"boss",target:n,label:`挑戰 ${Ms[n.data.monsterId].name}`})}return e}tryInteract(){const e=this.getNearestInteractable();if(e){if(e.type==="chest"){const t=e.target.data;t.opened=!0,e.target.mesh.userData.lidPivot.rotation.x=-.95,Re.chest();const n=[];if(t.reward.gold&&(this.state.gold+=t.reward.gold,n.push(`${t.reward.gold} G`)),t.reward.equip&&(this.state.inventory.equips.push(t.reward.equip),n.push(`裝備【${Qt[t.reward.equip].name}】`)),t.reward.item){const i=t.reward.qty||1;this.state.inventory.items[t.reward.item]=(this.state.inventory.items[t.reward.item]||0)+i,n.push(`${qn[t.reward.item].name} ×${i}`)}ft(`💎 開啟 ${t.label}！獲得 ${n.join("、")}！`)}else if(e.type==="npc")this.menuUI.openNpcModal(e.target.data);else if(e.type==="boss"){const t=e.target;this.launchBattle({monsterIds:[t.data.monsterId],biomeId:Ni(t.data.x,t.data.z),isBoss:!0,onBossDefeated:()=>{t.data.defeated=!0,t.mesh.visible=!1,t.data.monsterId==="dark_dragon_lord"&&(ft("🏆 恭喜你討伐了暗黑龍王！方塊世界重獲和平！"),this.saveGame())}})}}}launchBattle({monsterIds:e,biomeId:t,isBoss:n=!1,onBossDefeated:i=null}){if(this.battle.active||this.menuUI.isOpen())return;this.touchMoveX=0,this.touchMoveY=0,this.touchSprint=!1,this.touchJump=!1,this.joyTouchId=null,this.lookTouchId=null;const r=document.getElementById("touch-joystick-knob");r&&(r.style.transform="translate3d(0, 0, 0)"),this.entityGroup.visible=!1,document.getElementById("hud").classList.add("hidden"),this.worldLabelsEl.classList.add("hidden");const a=new O(Math.round(this.playerPos.x),Math.max(this.playerPos.y,6)+.5,Math.round(this.playerPos.z));this.battle.start({monsterIds:e,biomeId:t,centerPos:a,isBoss:n,onBossDefeated:i})}onBattleFinished(e){this.entityGroup.visible=!0,document.getElementById("hud").classList.remove("hidden"),this.syncTouchControlsVisibility(),this.encounterGrace=3.2,e.outcome==="defeat"&&(this.playerPos.set(0,this.world.getSurfaceY(0,4),4),this.playerVel.set(0,0,0),ft(`💫 全滅後被送回王都教堂，損失了 ${e.lostGold} G。`)),this.refreshPartyVisuals()}canOccupy(e,t,n){const r=[[e-.22,n-.22],[e+.22,n-.22],[e-.22,n+.22],[e+.22,n+.22]];for(const[a,o]of r){const l=Math.round(a),c=Math.round(o);if(l<xt||l>di||c<xt||c>di)return!1;const h=Math.floor(t+.05),d=Math.floor(t+1.45);if(this.world.isSolid(l,h,c)||this.world.isSolid(l,d,c))return!1}return!0}updatePlayer(e,t){this.keys.has("ArrowLeft")&&(this.playerYaw+=2.2*e),this.keys.has("ArrowRight")&&(this.playerYaw-=2.2*e);let n=this.touchMoveY,i=this.touchMoveX;(this.keys.has("KeyW")||this.keys.has("ArrowUp"))&&(n+=1),(this.keys.has("KeyS")||this.keys.has("ArrowDown"))&&(n-=1),this.keys.has("KeyA")&&(i-=1),this.keys.has("KeyD")&&(i+=1);const r=Math.round(this.playerPos.x),a=Math.round(this.playerPos.z),o=Ni(r,a),l=this.world.getBlock(r,Math.floor(this.playerPos.y+.4),a)===B.WATER||this.world.getBlock(r,Math.floor(this.playerPos.y+1.2),a)===B.WATER,c=this.world.getBlock(r,Math.floor(this.playerPos.y+1.3),a)===B.WATER,h=this.keys.has("ShiftLeft")||this.keys.has("ShiftRight")||this.touchSprint,d=l?h?7.6:5.8:h?11.4:8.4,u=Math.sin(this.playerYaw),p=Math.cos(this.playerYaw);let g=-u*n+p*i,_=-p*n-u*i;const m=Math.hypot(g,_),f=m>.01;if(f){const V=Math.min(1,m);g=g/m*d*V,_=_/m*d*V}const T=this.onGround||this.playerVel.y<=.6,b=this.playerPos.x+g*e;this.canOccupy(b,this.playerPos.y,this.playerPos.z)?this.playerPos.x=b:T&&this.canOccupy(b,this.playerPos.y+1.05,this.playerPos.z)&&(this.playerPos.x=b,this.playerPos.y+=1.02);const S=this.playerPos.z+_*e;this.canOccupy(this.playerPos.x,this.playerPos.y,S)?this.playerPos.z=S:T&&this.canOccupy(this.playerPos.x,this.playerPos.y+1.05,S)&&(this.playerPos.z=S,this.playerPos.y+=1.02);const D=this.keys.has("Space")||this.touchJump;l?(this.playerVel.y-=6.5*e,D&&(this.playerVel.y=4.6),this.playerVel.y=Math.max(-3.5,Math.min(5,this.playerVel.y))):(this.playerVel.y-=24*e,D&&this.onGround&&(this.playerVel.y=8.8,this.onGround=!1,Re.jump()));const w=this.playerPos.y+this.playerVel.y*e;if(this.playerVel.y<=0){const V=Math.floor(w-.02),z=.2,ie=[[this.playerPos.x,this.playerPos.z],[this.playerPos.x-z,this.playerPos.z-z],[this.playerPos.x+z,this.playerPos.z-z],[this.playerPos.x-z,this.playerPos.z+z],[this.playerPos.x+z,this.playerPos.z+z]];let se=!1;for(const[_e,Ie]of ie)if(this.world.isSolid(Math.round(_e),V,Math.round(Ie))){se=!0;break}se?(this.playerPos.y=V+1,this.playerVel.y=0,this.onGround=!0):(this.playerPos.y=w,this.onGround=!1)}else this.canOccupy(this.playerPos.x,w,this.playerPos.z)?this.playerPos.y=w:this.playerVel.y=0,this.onGround=!1;if(this.world.getBlock(Math.round(this.playerPos.x),Math.floor(this.playerPos.y-.2),Math.round(this.playerPos.z))===B.LAVA){this.playerVel.y=7;for(const V of this.state.party)V.hp=Math.max(1,V.hp-2)}const P=this.state.party.some(V=>_t(V).waterBreath);if(c&&!P?(this.oxygen=Math.max(0,this.oxygen-e*5.5),this.oxygen<=0&&(this.state.party[0].hp=Math.max(1,this.state.party[0].hp-e*4))):this.oxygen=Math.min(100,this.oxygen+e*25),this.heroMesh.position.copy(this.playerPos),f){const V=Math.atan2(g,_);this.heroMesh.rotation.y=V,this.trailHistory.unshift(this.playerPos.clone()),this.trailHistory.length>90&&this.trailHistory.pop()}if(ui(this.heroMesh,t,10,f),this.followerMeshes.forEach((V,z)=>{const ie=Math.min(this.trailHistory.length-1,(z+1)*14),se=this.trailHistory[ie]||this.playerPos;V.mesh.position.distanceTo(se)>.2?(V.mesh.position.lerp(se,Math.min(1,e*6)),V.mesh.lookAt(se.x,V.mesh.position.y,se.z),ui(V.mesh,t,9,!0)):ui(V.mesh,t,9,!1)}),this.firstPerson){this.camera.position.set(this.playerPos.x,this.playerPos.y+1.55,this.playerPos.z);const V=new O(-Math.sin(this.playerYaw)*Math.cos(this.camPitch),-Math.sin(this.camPitch),-Math.cos(this.playerYaw)*Math.cos(this.camPitch));this.camera.lookAt(this.camera.position.clone().add(V))}else{const z=new O(this.playerPos.x,this.playerPos.y+1.4,this.playerPos.z),ie=new O(Math.sin(this.playerYaw)*Math.cos(this.camPitch),Math.sin(this.camPitch)+.27,Math.cos(this.playerYaw)*Math.cos(this.camPitch)).normalize();let se=5.8;const _e=12;for(let Fe=2;Fe<=_e;Fe++){const Y=Fe/_e*5.8,te=z.clone().addScaledVector(ie,Y);if(te.y>this.playerPos.y+.85&&this.world.isSolid(Math.round(te.x),Math.floor(te.y),Math.round(te.z))){se=Math.max(1.8,(Fe-1.5)/_e*5.8);break}}this.currentCamDist+=(se-this.currentCamDist)*Math.min(1,e*8);const Ie=z.clone().addScaledVector(ie,this.currentCamDist);this.camera.position.copy(Ie),this.camera.lookAt(this.playerPos.x,this.playerPos.y+1.25,this.playerPos.z)}const M=fn[o]||fn.grassland,v=document.getElementById("env-overlay"),A=c?"underwater":o==="volcano"?"volcano":o==="frost"?"frost":"";A!==this.currentEnvMode&&(this.currentEnvMode=A,v.className=A);const G=Math.min(1,e*5);c?(this.targetSkyColor.setHex(739445),this.targetFogColor.setHex(739445),this.scene.fog.density+=(.048-this.scene.fog.density)*G):(this.targetSkyColor.setHex(M.skyColor),this.targetFogColor.setHex(M.fogColor),this.scene.fog.density+=(M.fogDensity-this.scene.fog.density)*G),this.scene.background.lerp(this.targetSkyColor,G),this.scene.fog.color.lerp(this.targetFogColor,G),this.updateWeather(e,o,c);const N=this.getNearestInteractable(),X=document.getElementById("interaction-prompt"),K=document.getElementById("btn-touch-interact"),$=N?N.label:"";$!==this.lastPromptText&&(this.lastPromptText=$,N?(X.innerHTML=this.touchEnabled?`👆 點此 ${N.label}`:`按 <kbd>E</kbd> ${N.label}`,X.classList.remove("hidden"),K&&(K.textContent=`💬 ${N.label}`,K.classList.remove("hidden"))):(X.classList.add("hidden"),K&&K.classList.add("hidden"))),this.menuUI.updateHUD({pos:this.playerPos,biomeId:o,underwater:c,oxygen:this.oxygen}),this.updateWorldLabels()}updateWorldLabels(){if(this.battle.active||this.menuUI.isOpen()){this.worldLabelsEl.classList.add("hidden");return}this.worldLabelsEl.classList.remove("hidden");const e=new Set,t=[];for(const n of this.npcMeshes)if(n.mesh.position.distanceTo(this.playerPos)<20){const i=n.data.role==="inn"?"🛏️ ":n.data.role==="shop"?"🏪 ":n.data.role==="king"?"👑 ":"🤝 ";t.push({id:`npc_${n.data.id}`,pos:n.mesh.position.clone().add(new O(0,2.2,0)),text:`${i}${n.data.name}`,cls:"world-label"})}for(const n of this.worldSigns){const i=new O(n.x,n.y,n.z);i.distanceTo(this.playerPos)<22&&t.push({id:n.id,pos:i,text:n.text,cls:"world-label sign"})}for(const n of this.chestMeshes)!n.data.opened&&n.mesh.position.distanceTo(this.playerPos)<12&&t.push({id:`chest_${n.data.id}`,pos:n.mesh.position.clone().add(new O(0,1.3,0)),text:`💎 ${n.data.label}`,cls:"world-label sign"});for(const n of t){const i=n.pos.clone().project(this.camera);if(i.z>1)continue;const r=Math.round((i.x*.5+.5)*window.innerWidth),a=Math.round((-i.y*.5+.5)*window.innerHeight);if(r<20||r>window.innerWidth-20||a<20||a>window.innerHeight-20)continue;e.add(n.id);let o=this.labelPool.get(n.id);o||(o=document.createElement("div"),o.className=n.cls,o.textContent=n.text,this.worldLabelsEl.appendChild(o),this.labelPool.set(n.id,o)),o.style.display="block",o.style.transform=`translate3d(${r}px, ${a}px, 0) translate(-50%, -100%)`}for(const[n,i]of this.labelPool.entries())e.has(n)||(i.style.display="none")}updateWeather(e,t,n){const i=t==="frost"||t==="volcano"||n,r=n?10416383:t==="volcano"?16742178:16777215;for(const a of this.weatherParticles)a.mesh.visible=i,i&&(a.mesh.material.color.setHex(r),t==="volcano"||n?(a.oy+=a.speed*e,a.oy>14&&(a.oy=0)):(a.oy-=a.speed*e,a.oy<0&&(a.oy=14)),a.mesh.position.set(this.playerPos.x+a.ox,this.playerPos.y-2+a.oy,this.playerPos.z+a.oz))}updateRoamingMonsters(e,t){var n;this.encounterGrace>0&&(this.encounterGrace-=e);for(const i of this.roamingMonsters){if(!i.alive){i.respawnTimer-=e,i.respawnTimer<=0&&(i.alive=!0,i.mesh.visible=!0,i.mesh.position.set(i.homeX,this.world.getSurfaceY(i.homeX,i.homeZ),i.homeZ));continue}const r=i.mesh.position.distanceTo(this.playerPos);r<8&&this.encounterGrace<=0?i.dirAngle=Math.atan2(this.playerPos.x-i.mesh.position.x,this.playerPos.z-i.mesh.position.z):Math.random()<e*.7&&(i.dirAngle+=(Math.random()-.5)*2);const a=r<7.5?2.1:1.2,o=i.mesh.position.x+Math.sin(i.dirAngle)*a*e,l=i.mesh.position.z+Math.cos(i.dirAngle)*a*e;if(Math.hypot(o-i.homeX,l-i.homeZ)<10&&Ni(Math.round(o),Math.round(l))===i.biome){const c=this.world.getSurfaceY(Math.round(o),Math.round(l)),h=this.world.getBlock(Math.round(o),c-1,Math.round(l)),d=i.biome==="labyrinth"&&this.world.isSolid(Math.round(o),13,Math.round(l));h!==B.LAVA&&!d?(i.mesh.position.set(o,i.biome==="underwater"?Math.min(Ss-2,c):c,l),i.mesh.rotation.y=i.dirAngle):i.dirAngle+=Math.PI}else i.dirAngle+=Math.PI*.75;if(ui(i.mesh,t,6,!0),r<1.3&&this.encounterGrace<=0&&!this.menuUI.isOpen()){i.alive=!1,i.mesh.visible=!1,i.respawnTimer=18;const c=fn[i.biome].monsters,h=((n=this.state.party[0])==null?void 0:n.level)||1,d=this.state.party.length>=2&&h>=2&&Math.random()<.45?2:1,u=[i.monsterId];for(let p=1;p<d;p++)u.push(c[Math.floor(Math.random()*c.length)]);this.launchBattle({monsterIds:u,biomeId:i.biome});break}}for(const i of this.npcMeshes)i.mesh.position.distanceTo(this.playerPos)<10&&i.mesh.lookAt(this.playerPos.x,i.mesh.position.y,this.playerPos.z)}loop(e){if(requestAnimationFrame(i=>this.loop(i)),this.contextLost)return;const t=Math.min(.05,Math.max(.001,(e-this.lastTime)/1e3));this.lastTime=e;const n=e/1e3;if(!this.running){const i=n*.14;this.camera.position.set(Math.sin(i)*28,24,Math.cos(i)*28),this.camera.lookAt(0,12,0),this.renderer.render(this.scene,this.camera);return}this.battle.active?this.battle.update(t,n):this.menuUI.isOpen()||(this.updatePlayer(t,n),this.updateRoamingMonsters(t,n)),this.renderer.render(this.scene,this.camera)}}window.addEventListener("DOMContentLoaded",()=>{new Vp});
