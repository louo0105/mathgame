(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=e(i);fetch(i.href,r)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const ia="174",fl=0,Ea=1,pl=2,Ao=1,ml=2,un=3,Cn=0,Ue=1,en=2,An=0,pi=1,Ta=2,wa=3,Aa=4,gl=5,Gn=100,_l=101,xl=102,vl=103,yl=104,Ml=200,Sl=201,bl=202,El=203,pr=204,mr=205,Tl=206,wl=207,Al=208,Rl=209,Cl=210,Ll=211,Pl=212,Il=213,Dl=214,gr=0,_r=1,xr=2,_i=3,vr=4,yr=5,Mr=6,Sr=7,sa=0,Ul=1,Nl=2,Rn=0,Ol=1,Bl=2,Fl=3,kl=4,zl=5,Hl=6,Gl=7,Ro=300,xi=301,vi=302,br=303,Er=304,Ls=306,Tr=1e3,Wn=1001,wr=1002,ke=1003,Vl=1004,$i=1005,nn=1006,Bs=1007,qn=1008,xn=1009,Co=1010,Lo=1011,Fi=1012,ra=1013,Xn=1014,fn=1015,ki=1016,aa=1017,oa=1018,yi=1020,Po=35902,Io=1021,Do=1022,Je=1023,Uo=1024,No=1025,mi=1026,Mi=1027,Oo=1028,la=1029,Bo=1030,ca=1031,da=1033,gs=33776,_s=33777,xs=33778,vs=33779,Ar=35840,Rr=35841,Cr=35842,Lr=35843,Pr=36196,Ir=37492,Dr=37496,Ur=37808,Nr=37809,Or=37810,Br=37811,Fr=37812,kr=37813,zr=37814,Hr=37815,Gr=37816,Vr=37817,Wr=37818,qr=37819,$r=37820,Xr=37821,ys=36492,Yr=36494,jr=36495,Fo=36283,Kr=36284,Zr=36285,Jr=36286,Wl=3200,ql=3201,ko=0,$l=1,wn="",Fe="srgb",Si="srgb-linear",Es="linear",re="srgb",Kn=7680,Ra=519,Xl=512,Yl=513,jl=514,zo=515,Kl=516,Zl=517,Jl=518,Ql=519,Ca=35044,La="300 es",pn=2e3,Ts=2001;class Ei{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const i=n[t];if(i!==void 0){const r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}}const we=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Fs=Math.PI/180,Qr=180/Math.PI;function zi(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(we[s&255]+we[s>>8&255]+we[s>>16&255]+we[s>>24&255]+"-"+we[t&255]+we[t>>8&255]+"-"+we[t>>16&15|64]+we[t>>24&255]+"-"+we[e&63|128]+we[e>>8&255]+"-"+we[e>>16&255]+we[e>>24&255]+we[n&255]+we[n>>8&255]+we[n>>16&255]+we[n>>24&255]).toLowerCase()}function qt(s,t,e){return Math.max(t,Math.min(e,s))}function tc(s,t){return(s%t+t)%t}function ks(s,t,e){return(1-e)*s+e*t}function Ai(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function De(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}class ee{constructor(t=0,e=0){ee.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=qt(this.x,t.x,e.x),this.y=qt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=qt(this.x,t,e),this.y=qt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ft{constructor(t,e,n,i,r,o,a,l,c){Ft.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c)}set(t,e,n,i,r,o,a,l,c){const d=this.elements;return d[0]=t,d[1]=i,d[2]=a,d[3]=e,d[4]=r,d[5]=l,d[6]=n,d[7]=o,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],d=n[4],h=n[7],u=n[2],f=n[5],g=n[8],_=i[0],m=i[3],p=i[6],T=i[1],b=i[4],M=i[7],D=i[2],R=i[5],C=i[8];return r[0]=o*_+a*T+l*D,r[3]=o*m+a*b+l*R,r[6]=o*p+a*M+l*C,r[1]=c*_+d*T+h*D,r[4]=c*m+d*b+h*R,r[7]=c*p+d*M+h*C,r[2]=u*_+f*T+g*D,r[5]=u*m+f*b+g*R,r[8]=u*p+f*M+g*C,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],d=t[8];return e*o*d-e*a*c-n*r*d+n*a*l+i*r*c-i*o*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],d=t[8],h=d*o-a*c,u=a*l-d*r,f=c*r-o*l,g=e*h+n*u+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=h*_,t[1]=(i*c-d*n)*_,t[2]=(a*n-i*o)*_,t[3]=u*_,t[4]=(d*e-i*l)*_,t[5]=(i*r-a*e)*_,t[6]=f*_,t[7]=(n*l-c*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(zs.makeScale(t,e)),this}rotate(t){return this.premultiply(zs.makeRotation(-t)),this}translate(t,e){return this.premultiply(zs.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const zs=new Ft;function Ho(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function ws(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function ec(){const s=ws("canvas");return s.style.display="block",s}const Pa={};function kn(s){s in Pa||(Pa[s]=!0,console.warn(s))}function nc(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function ic(s){const t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function sc(s){const t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Ia=new Ft().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Da=new Ft().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function rc(){const s={enabled:!0,workingColorSpace:Si,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===re&&(i.r=gn(i.r),i.g=gn(i.g),i.b=gn(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===re&&(i.r=gi(i.r),i.g=gi(i.g),i.b=gi(i.b))),i},fromWorkingColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},toWorkingColorSpace:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===wn?Es:this.spaces[i].transfer},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Si]:{primaries:t,whitePoint:n,transfer:Es,toXYZ:Ia,fromXYZ:Da,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Fe},outputColorSpaceConfig:{drawingBufferColorSpace:Fe}},[Fe]:{primaries:t,whitePoint:n,transfer:re,toXYZ:Ia,fromXYZ:Da,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Fe}}}),s}const Zt=rc();function gn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function gi(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let Zn;class ac{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Zn===void 0&&(Zn=ws("canvas")),Zn.width=t.width,Zn.height=t.height;const n=Zn.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Zn}return e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=ws("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=gn(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(gn(e[n]/255)*255):e[n]=gn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let oc=0;class ha{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:oc++}),this.uuid=zi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Hs(i[o].image)):r.push(Hs(i[o]))}else r=Hs(i);n.url=r}return e||(t.images[this.uuid]=n),n}}function Hs(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?ac.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let lc=0;class Pe extends Ei{constructor(t=Pe.DEFAULT_IMAGE,e=Pe.DEFAULT_MAPPING,n=Wn,i=Wn,r=nn,o=qn,a=Je,l=xn,c=Pe.DEFAULT_ANISOTROPY,d=wn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:lc++}),this.uuid=zi(),this.name="",this.source=new ha(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ee(0,0),this.repeat=new ee(1,1),this.center=new ee(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ft,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ro)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Tr:t.x=t.x-Math.floor(t.x);break;case Wn:t.x=t.x<0?0:1;break;case wr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Tr:t.y=t.y-Math.floor(t.y);break;case Wn:t.y=t.y<0?0:1;break;case wr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Pe.DEFAULT_IMAGE=null;Pe.DEFAULT_MAPPING=Ro;Pe.DEFAULT_ANISOTROPY=1;class fe{constructor(t=0,e=0,n=0,i=1){fe.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r;const l=t.elements,c=l[0],d=l[4],h=l[8],u=l[1],f=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(d-u)<.01&&Math.abs(h-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(d+u)<.1&&Math.abs(h+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const b=(c+1)/2,M=(f+1)/2,D=(p+1)/2,R=(d+u)/4,C=(h+_)/4,U=(g+m)/4;return b>M&&b>D?b<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(b),i=R/n,r=C/n):M>D?M<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(M),n=R/i,r=U/i):D<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(D),n=C/r,i=U/r),this.set(n,i,r,e),this}let T=Math.sqrt((m-g)*(m-g)+(h-_)*(h-_)+(u-d)*(u-d));return Math.abs(T)<.001&&(T=1),this.x=(m-g)/T,this.y=(h-_)/T,this.z=(u-d)/T,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=qt(this.x,t.x,e.x),this.y=qt(this.y,t.y,e.y),this.z=qt(this.z,t.z,e.z),this.w=qt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=qt(this.x,t,e),this.y=qt(this.y,t,e),this.z=qt(this.z,t,e),this.w=qt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class cc extends Ei{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new fe(0,0,t,e),this.scissorTest=!1,this.viewport=new fe(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:nn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Pe(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const i=Object.assign({},t.textures[e].image);this.textures[e].source=new ha(i)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Yn extends cc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Go extends Pe{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=ke,this.minFilter=ke,this.wrapR=Wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class dc extends Pe{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=ke,this.minFilter=ke,this.wrapR=Wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Hi{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let l=n[i+0],c=n[i+1],d=n[i+2],h=n[i+3];const u=r[o+0],f=r[o+1],g=r[o+2],_=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=d,t[e+3]=h;return}if(a===1){t[e+0]=u,t[e+1]=f,t[e+2]=g,t[e+3]=_;return}if(h!==_||l!==u||c!==f||d!==g){let m=1-a;const p=l*u+c*f+d*g+h*_,T=p>=0?1:-1,b=1-p*p;if(b>Number.EPSILON){const D=Math.sqrt(b),R=Math.atan2(D,p*T);m=Math.sin(m*R)/D,a=Math.sin(a*R)/D}const M=a*T;if(l=l*m+u*M,c=c*m+f*M,d=d*m+g*M,h=h*m+_*M,m===1-a){const D=1/Math.sqrt(l*l+c*c+d*d+h*h);l*=D,c*=D,d*=D,h*=D}}t[e]=l,t[e+1]=c,t[e+2]=d,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,i,r,o){const a=n[i],l=n[i+1],c=n[i+2],d=n[i+3],h=r[o],u=r[o+1],f=r[o+2],g=r[o+3];return t[e]=a*g+d*h+l*f-c*u,t[e+1]=l*g+d*u+c*h-a*f,t[e+2]=c*g+d*f+a*u-l*h,t[e+3]=d*g-a*h-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),d=a(i/2),h=a(r/2),u=l(n/2),f=l(i/2),g=l(r/2);switch(o){case"XYZ":this._x=u*d*h+c*f*g,this._y=c*f*h-u*d*g,this._z=c*d*g+u*f*h,this._w=c*d*h-u*f*g;break;case"YXZ":this._x=u*d*h+c*f*g,this._y=c*f*h-u*d*g,this._z=c*d*g-u*f*h,this._w=c*d*h+u*f*g;break;case"ZXY":this._x=u*d*h-c*f*g,this._y=c*f*h+u*d*g,this._z=c*d*g+u*f*h,this._w=c*d*h-u*f*g;break;case"ZYX":this._x=u*d*h-c*f*g,this._y=c*f*h+u*d*g,this._z=c*d*g-u*f*h,this._w=c*d*h+u*f*g;break;case"YZX":this._x=u*d*h+c*f*g,this._y=c*f*h+u*d*g,this._z=c*d*g-u*f*h,this._w=c*d*h-u*f*g;break;case"XZY":this._x=u*d*h-c*f*g,this._y=c*f*h-u*d*g,this._z=c*d*g+u*f*h,this._w=c*d*h+u*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],d=e[6],h=e[10],u=n+a+h;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(d-l)*f,this._y=(r-c)*f,this._z=(o-i)*f}else if(n>a&&n>h){const f=2*Math.sqrt(1+n-a-h);this._w=(d-l)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+c)/f}else if(a>h){const f=2*Math.sqrt(1+a-n-h);this._w=(r-c)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(l+d)/f}else{const f=2*Math.sqrt(1+h-n-a);this._w=(o-i)/f,this._x=(r+c)/f,this._y=(l+d)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(qt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,d=e._w;return this._x=n*d+o*a+i*c-r*l,this._y=i*d+o*l+r*a-n*c,this._z=r*d+o*c+n*l-i*a,this._w=o*d-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+i*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),d=Math.atan2(c,a),h=Math.sin((1-e)*d)/c,u=Math.sin(e*d)/c;return this._w=o*h+this._w*u,this._x=n*h+this._x*u,this._y=i*h+this._y*u,this._z=r*h+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class B{constructor(t=0,e=0,n=0){B.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ua.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ua.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),d=2*(a*e-r*i),h=2*(r*n-o*e);return this.x=e+l*c+o*h-a*d,this.y=n+l*d+a*c-r*h,this.z=i+l*h+r*d-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=qt(this.x,t.x,e.x),this.y=qt(this.y,t.y,e.y),this.z=qt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=qt(this.x,t,e),this.y=qt(this.y,t,e),this.z=qt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Gs.copy(this).projectOnVector(t),this.sub(Gs)}reflect(t){return this.sub(Gs.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Gs=new B,Ua=new Hi;class Gi{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Xe.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Xe.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Xe.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Xe):Xe.fromBufferAttribute(r,o),Xe.applyMatrix4(t.matrixWorld),this.expandByPoint(Xe);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Xi.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Xi.copy(n.boundingBox)),Xi.applyMatrix4(t.matrixWorld),this.union(Xi)}const i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Xe),Xe.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ri),Yi.subVectors(this.max,Ri),Jn.subVectors(t.a,Ri),Qn.subVectors(t.b,Ri),ti.subVectors(t.c,Ri),yn.subVectors(Qn,Jn),Mn.subVectors(ti,Qn),Dn.subVectors(Jn,ti);let e=[0,-yn.z,yn.y,0,-Mn.z,Mn.y,0,-Dn.z,Dn.y,yn.z,0,-yn.x,Mn.z,0,-Mn.x,Dn.z,0,-Dn.x,-yn.y,yn.x,0,-Mn.y,Mn.x,0,-Dn.y,Dn.x,0];return!Vs(e,Jn,Qn,ti,Yi)||(e=[1,0,0,0,1,0,0,0,1],!Vs(e,Jn,Qn,ti,Yi))?!1:(ji.crossVectors(yn,Mn),e=[ji.x,ji.y,ji.z],Vs(e,Jn,Qn,ti,Yi))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Xe).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Xe).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(on[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),on[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),on[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),on[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),on[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),on[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),on[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),on[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(on),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const on=[new B,new B,new B,new B,new B,new B,new B,new B],Xe=new B,Xi=new Gi,Jn=new B,Qn=new B,ti=new B,yn=new B,Mn=new B,Dn=new B,Ri=new B,Yi=new B,ji=new B,Un=new B;function Vs(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Un.fromArray(s,r);const a=i.x*Math.abs(Un.x)+i.y*Math.abs(Un.y)+i.z*Math.abs(Un.z),l=t.dot(Un),c=e.dot(Un),d=n.dot(Un);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>a)return!1}return!0}const hc=new Gi,Ci=new B,Ws=new B;class ua{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):hc.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ci.subVectors(t,this.center);const e=Ci.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Ci,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ws.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ci.copy(t.center).add(Ws)),this.expandByPoint(Ci.copy(t.center).sub(Ws))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const ln=new B,qs=new B,Ki=new B,Sn=new B,$s=new B,Zi=new B,Xs=new B;class uc{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ln)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=ln.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ln.copy(this.origin).addScaledVector(this.direction,e),ln.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){qs.copy(t).add(e).multiplyScalar(.5),Ki.copy(e).sub(t).normalize(),Sn.copy(this.origin).sub(qs);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Ki),a=Sn.dot(this.direction),l=-Sn.dot(Ki),c=Sn.lengthSq(),d=Math.abs(1-o*o);let h,u,f,g;if(d>0)if(h=o*l-a,u=o*a-l,g=r*d,h>=0)if(u>=-g)if(u<=g){const _=1/d;h*=_,u*=_,f=h*(h+o*u+2*a)+u*(o*h+u+2*l)+c}else u=r,h=Math.max(0,-(o*u+a)),f=-h*h+u*(u+2*l)+c;else u=-r,h=Math.max(0,-(o*u+a)),f=-h*h+u*(u+2*l)+c;else u<=-g?(h=Math.max(0,-(-o*r+a)),u=h>0?-r:Math.min(Math.max(-r,-l),r),f=-h*h+u*(u+2*l)+c):u<=g?(h=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(h=Math.max(0,-(o*r+a)),u=h>0?r:Math.min(Math.max(-r,-l),r),f=-h*h+u*(u+2*l)+c);else u=o>0?-r:r,h=Math.max(0,-(o*u+a)),f=-h*h+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(qs).addScaledVector(Ki,u),f}intersectSphere(t,e){ln.subVectors(t.center,this.origin);const n=ln.dot(this.direction),i=ln.dot(ln)-n*n,r=t.radius*t.radius;if(i>r)return null;const o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,l;const c=1/this.direction.x,d=1/this.direction.y,h=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,i=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,i=(t.min.x-u.x)*c),d>=0?(r=(t.min.y-u.y)*d,o=(t.max.y-u.y)*d):(r=(t.max.y-u.y)*d,o=(t.min.y-u.y)*d),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),h>=0?(a=(t.min.z-u.z)*h,l=(t.max.z-u.z)*h):(a=(t.max.z-u.z)*h,l=(t.min.z-u.z)*h),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,ln)!==null}intersectTriangle(t,e,n,i,r){$s.subVectors(e,t),Zi.subVectors(n,t),Xs.crossVectors($s,Zi);let o=this.direction.dot(Xs),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Sn.subVectors(this.origin,t);const l=a*this.direction.dot(Zi.crossVectors(Sn,Zi));if(l<0)return null;const c=a*this.direction.dot($s.cross(Sn));if(c<0||l+c>o)return null;const d=-a*Sn.dot(Xs);return d<0?null:this.at(d/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class pe{constructor(t,e,n,i,r,o,a,l,c,d,h,u,f,g,_,m){pe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c,d,h,u,f,g,_,m)}set(t,e,n,i,r,o,a,l,c,d,h,u,f,g,_,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=d,p[10]=h,p[14]=u,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new pe().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/ei.setFromMatrixColumn(t,0).length(),r=1/ei.setFromMatrixColumn(t,1).length(),o=1/ei.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),d=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){const u=o*d,f=o*h,g=a*d,_=a*h;e[0]=l*d,e[4]=-l*h,e[8]=c,e[1]=f+g*c,e[5]=u-_*c,e[9]=-a*l,e[2]=_-u*c,e[6]=g+f*c,e[10]=o*l}else if(t.order==="YXZ"){const u=l*d,f=l*h,g=c*d,_=c*h;e[0]=u+_*a,e[4]=g*a-f,e[8]=o*c,e[1]=o*h,e[5]=o*d,e[9]=-a,e[2]=f*a-g,e[6]=_+u*a,e[10]=o*l}else if(t.order==="ZXY"){const u=l*d,f=l*h,g=c*d,_=c*h;e[0]=u-_*a,e[4]=-o*h,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*d,e[9]=_-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const u=o*d,f=o*h,g=a*d,_=a*h;e[0]=l*d,e[4]=g*c-f,e[8]=u*c+_,e[1]=l*h,e[5]=_*c+u,e[9]=f*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const u=o*l,f=o*c,g=a*l,_=a*c;e[0]=l*d,e[4]=_-u*h,e[8]=g*h+f,e[1]=h,e[5]=o*d,e[9]=-a*d,e[2]=-c*d,e[6]=f*h+g,e[10]=u-_*h}else if(t.order==="XZY"){const u=o*l,f=o*c,g=a*l,_=a*c;e[0]=l*d,e[4]=-h,e[8]=c*d,e[1]=u*h+_,e[5]=o*d,e[9]=f*h-g,e[2]=g*h-f,e[6]=a*d,e[10]=_*h+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(fc,t,pc)}lookAt(t,e,n){const i=this.elements;return Oe.subVectors(t,e),Oe.lengthSq()===0&&(Oe.z=1),Oe.normalize(),bn.crossVectors(n,Oe),bn.lengthSq()===0&&(Math.abs(n.z)===1?Oe.x+=1e-4:Oe.z+=1e-4,Oe.normalize(),bn.crossVectors(n,Oe)),bn.normalize(),Ji.crossVectors(Oe,bn),i[0]=bn.x,i[4]=Ji.x,i[8]=Oe.x,i[1]=bn.y,i[5]=Ji.y,i[9]=Oe.y,i[2]=bn.z,i[6]=Ji.z,i[10]=Oe.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],d=n[1],h=n[5],u=n[9],f=n[13],g=n[2],_=n[6],m=n[10],p=n[14],T=n[3],b=n[7],M=n[11],D=n[15],R=i[0],C=i[4],U=i[8],S=i[12],x=i[1],w=i[5],G=i[9],O=i[13],Y=i[2],j=i[6],$=i[10],W=i[14],k=i[3],it=i[7],st=i[11],ft=i[15];return r[0]=o*R+a*x+l*Y+c*k,r[4]=o*C+a*w+l*j+c*it,r[8]=o*U+a*G+l*$+c*st,r[12]=o*S+a*O+l*W+c*ft,r[1]=d*R+h*x+u*Y+f*k,r[5]=d*C+h*w+u*j+f*it,r[9]=d*U+h*G+u*$+f*st,r[13]=d*S+h*O+u*W+f*ft,r[2]=g*R+_*x+m*Y+p*k,r[6]=g*C+_*w+m*j+p*it,r[10]=g*U+_*G+m*$+p*st,r[14]=g*S+_*O+m*W+p*ft,r[3]=T*R+b*x+M*Y+D*k,r[7]=T*C+b*w+M*j+D*it,r[11]=T*U+b*G+M*$+D*st,r[15]=T*S+b*O+M*W+D*ft,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],d=t[2],h=t[6],u=t[10],f=t[14],g=t[3],_=t[7],m=t[11],p=t[15];return g*(+r*l*h-i*c*h-r*a*u+n*c*u+i*a*f-n*l*f)+_*(+e*l*f-e*c*u+r*o*u-i*o*f+i*c*d-r*l*d)+m*(+e*c*h-e*a*f-r*o*h+n*o*f+r*a*d-n*c*d)+p*(-i*a*d-e*l*h+e*a*u+i*o*h-n*o*u+n*l*d)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],d=t[8],h=t[9],u=t[10],f=t[11],g=t[12],_=t[13],m=t[14],p=t[15],T=h*m*c-_*u*c+_*l*f-a*m*f-h*l*p+a*u*p,b=g*u*c-d*m*c-g*l*f+o*m*f+d*l*p-o*u*p,M=d*_*c-g*h*c+g*a*f-o*_*f-d*a*p+o*h*p,D=g*h*l-d*_*l-g*a*u+o*_*u+d*a*m-o*h*m,R=e*T+n*b+i*M+r*D;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/R;return t[0]=T*C,t[1]=(_*u*r-h*m*r-_*i*f+n*m*f+h*i*p-n*u*p)*C,t[2]=(a*m*r-_*l*r+_*i*c-n*m*c-a*i*p+n*l*p)*C,t[3]=(h*l*r-a*u*r-h*i*c+n*u*c+a*i*f-n*l*f)*C,t[4]=b*C,t[5]=(d*m*r-g*u*r+g*i*f-e*m*f-d*i*p+e*u*p)*C,t[6]=(g*l*r-o*m*r-g*i*c+e*m*c+o*i*p-e*l*p)*C,t[7]=(o*u*r-d*l*r+d*i*c-e*u*c-o*i*f+e*l*f)*C,t[8]=M*C,t[9]=(g*h*r-d*_*r-g*n*f+e*_*f+d*n*p-e*h*p)*C,t[10]=(o*_*r-g*a*r+g*n*c-e*_*c-o*n*p+e*a*p)*C,t[11]=(d*a*r-o*h*r-d*n*c+e*h*c+o*n*f-e*a*f)*C,t[12]=D*C,t[13]=(d*_*i-g*h*i+g*n*u-e*_*u-d*n*m+e*h*m)*C,t[14]=(g*a*i-o*_*i-g*n*l+e*_*l+o*n*m-e*a*m)*C,t[15]=(o*h*i-d*a*i+d*n*l-e*h*l-o*n*u+e*a*u)*C,this}scale(t){const e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,d=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,d*a+n,d*l-i*o,0,c*l-i*a,d*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,d=o+o,h=a+a,u=r*c,f=r*d,g=r*h,_=o*d,m=o*h,p=a*h,T=l*c,b=l*d,M=l*h,D=n.x,R=n.y,C=n.z;return i[0]=(1-(_+p))*D,i[1]=(f+M)*D,i[2]=(g-b)*D,i[3]=0,i[4]=(f-M)*R,i[5]=(1-(u+p))*R,i[6]=(m+T)*R,i[7]=0,i[8]=(g+b)*C,i[9]=(m-T)*C,i[10]=(1-(u+_))*C,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let r=ei.set(i[0],i[1],i[2]).length();const o=ei.set(i[4],i[5],i[6]).length(),a=ei.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],Ye.copy(this);const c=1/r,d=1/o,h=1/a;return Ye.elements[0]*=c,Ye.elements[1]*=c,Ye.elements[2]*=c,Ye.elements[4]*=d,Ye.elements[5]*=d,Ye.elements[6]*=d,Ye.elements[8]*=h,Ye.elements[9]*=h,Ye.elements[10]*=h,e.setFromRotationMatrix(Ye),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,i,r,o,a=pn){const l=this.elements,c=2*r/(e-t),d=2*r/(n-i),h=(e+t)/(e-t),u=(n+i)/(n-i);let f,g;if(a===pn)f=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Ts)f=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=d,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=pn){const l=this.elements,c=1/(e-t),d=1/(n-i),h=1/(o-r),u=(e+t)*c,f=(n+i)*d;let g,_;if(a===pn)g=(o+r)*h,_=-2*h;else if(a===Ts)g=r*h,_=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*d,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const ei=new B,Ye=new pe,fc=new B(0,0,0),pc=new B(1,1,1),bn=new B,Ji=new B,Oe=new B,Na=new pe,Oa=new Hi;class rn{constructor(t=0,e=0,n=0,i=rn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],d=i[9],h=i[2],u=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(qt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-d,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-qt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(qt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-qt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(qt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-qt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-d,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Na.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Na,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Oa.setFromEuler(this),this.setFromQuaternion(Oa,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}rn.DEFAULT_ORDER="XYZ";class Vo{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let mc=0;const Ba=new B,ni=new Hi,cn=new pe,Qi=new B,Li=new B,gc=new B,_c=new Hi,Fa=new B(1,0,0),ka=new B(0,1,0),za=new B(0,0,1),Ha={type:"added"},xc={type:"removed"},ii={type:"childadded",child:null},Ys={type:"childremoved",child:null};class Ee extends Ei{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:mc++}),this.uuid=zi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ee.DEFAULT_UP.clone();const t=new B,e=new rn,n=new Hi,i=new B(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new pe},normalMatrix:{value:new Ft}}),this.matrix=new pe,this.matrixWorld=new pe,this.matrixAutoUpdate=Ee.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ee.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Vo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ni.setFromAxisAngle(t,e),this.quaternion.multiply(ni),this}rotateOnWorldAxis(t,e){return ni.setFromAxisAngle(t,e),this.quaternion.premultiply(ni),this}rotateX(t){return this.rotateOnAxis(Fa,t)}rotateY(t){return this.rotateOnAxis(ka,t)}rotateZ(t){return this.rotateOnAxis(za,t)}translateOnAxis(t,e){return Ba.copy(t).applyQuaternion(this.quaternion),this.position.add(Ba.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Fa,t)}translateY(t){return this.translateOnAxis(ka,t)}translateZ(t){return this.translateOnAxis(za,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(cn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Qi.copy(t):Qi.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Li.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?cn.lookAt(Li,Qi,this.up):cn.lookAt(Qi,Li,this.up),this.quaternion.setFromRotationMatrix(cn),i&&(cn.extractRotation(i.matrixWorld),ni.setFromRotationMatrix(cn),this.quaternion.premultiply(ni.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ha),ii.child=t,this.dispatchEvent(ii),ii.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(xc),Ys.child=t,this.dispatchEvent(Ys),Ys.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),cn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),cn.multiply(t.parent.matrixWorld)),t.applyMatrix4(cn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ha),ii.child=t,this.dispatchEvent(ii),ii.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Li,t,gc),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Li,_c,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){const h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];i.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),d=o(t.images),h=o(t.shapes),u=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),d.length>0&&(n.images=d),h.length>0&&(n.shapes=h),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){const l=[];for(const c in a){const d=a[c];delete d.metadata,l.push(d)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}Ee.DEFAULT_UP=new B(0,1,0);Ee.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ee.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const je=new B,dn=new B,js=new B,hn=new B,si=new B,ri=new B,Ga=new B,Ks=new B,Zs=new B,Js=new B,Qs=new fe,tr=new fe,er=new fe;class Ze{constructor(t=new B,e=new B,n=new B){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),je.subVectors(t,e),i.cross(je);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){je.subVectors(i,e),dn.subVectors(n,e),js.subVectors(t,e);const o=je.dot(je),a=je.dot(dn),l=je.dot(js),c=dn.dot(dn),d=dn.dot(js),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;const u=1/h,f=(c*l-a*d)*u,g=(o*d-a*l)*u;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,hn)===null?!1:hn.x>=0&&hn.y>=0&&hn.x+hn.y<=1}static getInterpolation(t,e,n,i,r,o,a,l){return this.getBarycoord(t,e,n,i,hn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,hn.x),l.addScaledVector(o,hn.y),l.addScaledVector(a,hn.z),l)}static getInterpolatedAttribute(t,e,n,i,r,o){return Qs.setScalar(0),tr.setScalar(0),er.setScalar(0),Qs.fromBufferAttribute(t,e),tr.fromBufferAttribute(t,n),er.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(Qs,r.x),o.addScaledVector(tr,r.y),o.addScaledVector(er,r.z),o}static isFrontFacing(t,e,n,i){return je.subVectors(n,e),dn.subVectors(t,e),je.cross(dn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return je.subVectors(this.c,this.b),dn.subVectors(this.a,this.b),je.cross(dn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Ze.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Ze.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return Ze.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return Ze.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Ze.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,r=this.c;let o,a;si.subVectors(i,n),ri.subVectors(r,n),Ks.subVectors(t,n);const l=si.dot(Ks),c=ri.dot(Ks);if(l<=0&&c<=0)return e.copy(n);Zs.subVectors(t,i);const d=si.dot(Zs),h=ri.dot(Zs);if(d>=0&&h<=d)return e.copy(i);const u=l*h-d*c;if(u<=0&&l>=0&&d<=0)return o=l/(l-d),e.copy(n).addScaledVector(si,o);Js.subVectors(t,r);const f=si.dot(Js),g=ri.dot(Js);if(g>=0&&f<=g)return e.copy(r);const _=f*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(ri,a);const m=d*g-f*h;if(m<=0&&h-d>=0&&f-g>=0)return Ga.subVectors(r,i),a=(h-d)/(h-d+(f-g)),e.copy(i).addScaledVector(Ga,a);const p=1/(m+_+u);return o=_*p,a=u*p,e.copy(n).addScaledVector(si,o).addScaledVector(ri,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Wo={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},En={h:0,s:0,l:0},ts={h:0,s:0,l:0};function nr(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class Wt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Fe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Zt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=Zt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Zt.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=Zt.workingColorSpace){if(t=tc(t,1),e=qt(e,0,1),n=qt(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=nr(o,r,t+1/3),this.g=nr(o,r,t),this.b=nr(o,r,t-1/3)}return Zt.toWorkingColorSpace(this,i),this}setStyle(t,e=Fe){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Fe){const n=Wo[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=gn(t.r),this.g=gn(t.g),this.b=gn(t.b),this}copyLinearToSRGB(t){return this.r=gi(t.r),this.g=gi(t.g),this.b=gi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Fe){return Zt.fromWorkingColorSpace(Ae.copy(this),t),Math.round(qt(Ae.r*255,0,255))*65536+Math.round(qt(Ae.g*255,0,255))*256+Math.round(qt(Ae.b*255,0,255))}getHexString(t=Fe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Zt.workingColorSpace){Zt.fromWorkingColorSpace(Ae.copy(this),e);const n=Ae.r,i=Ae.g,r=Ae.b,o=Math.max(n,i,r),a=Math.min(n,i,r);let l,c;const d=(a+o)/2;if(a===o)l=0,c=0;else{const h=o-a;switch(c=d<=.5?h/(o+a):h/(2-o-a),o){case n:l=(i-r)/h+(i<r?6:0);break;case i:l=(r-n)/h+2;break;case r:l=(n-i)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=d,t}getRGB(t,e=Zt.workingColorSpace){return Zt.fromWorkingColorSpace(Ae.copy(this),e),t.r=Ae.r,t.g=Ae.g,t.b=Ae.b,t}getStyle(t=Fe){Zt.fromWorkingColorSpace(Ae.copy(this),t);const e=Ae.r,n=Ae.g,i=Ae.b;return t!==Fe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(En),this.setHSL(En.h+t,En.s+e,En.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(En),t.getHSL(ts);const n=ks(En.h,ts.h,e),i=ks(En.s,ts.s,e),r=ks(En.l,ts.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ae=new Wt;Wt.NAMES=Wo;let vc=0;class Vi extends Ei{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:vc++}),this.uuid=zi(),this.name="",this.type="Material",this.blending=pi,this.side=Cn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=pr,this.blendDst=mr,this.blendEquation=Gn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Wt(0,0,0),this.blendAlpha=0,this.depthFunc=_i,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ra,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Kn,this.stencilZFail=Kn,this.stencilZPass=Kn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==pi&&(n.blending=this.blending),this.side!==Cn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==pr&&(n.blendSrc=this.blendSrc),this.blendDst!==mr&&(n.blendDst=this.blendDst),this.blendEquation!==Gn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==_i&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ra&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Kn&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Kn&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Kn&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Ps extends Vi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rn,this.combine=sa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const _e=new B,es=new ee;let yc=0;class sn{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:yc++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ca,this.updateRanges=[],this.gpuType=fn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)es.fromBufferAttribute(this,e),es.applyMatrix3(t),this.setXY(e,es.x,es.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.applyMatrix3(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.applyMatrix4(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.applyNormalMatrix(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.transformDirection(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ai(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=De(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ai(e,this.array)),e}setX(t,e){return this.normalized&&(e=De(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ai(e,this.array)),e}setY(t,e){return this.normalized&&(e=De(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ai(e,this.array)),e}setZ(t,e){return this.normalized&&(e=De(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ai(e,this.array)),e}setW(t,e){return this.normalized&&(e=De(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=De(e,this.array),n=De(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=De(e,this.array),n=De(n,this.array),i=De(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=De(e,this.array),n=De(n,this.array),i=De(i,this.array),r=De(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ca&&(t.usage=this.usage),t}}class qo extends sn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class $o extends sn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Le extends sn{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Mc=0;const Ge=new pe,ir=new Ee,ai=new B,Be=new Gi,Pi=new Gi,Me=new B;class vn extends Ei{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Mc++}),this.uuid=zi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ho(t)?$o:qo)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Ft().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ge.makeRotationFromQuaternion(t),this.applyMatrix4(Ge),this}rotateX(t){return Ge.makeRotationX(t),this.applyMatrix4(Ge),this}rotateY(t){return Ge.makeRotationY(t),this.applyMatrix4(Ge),this}rotateZ(t){return Ge.makeRotationZ(t),this.applyMatrix4(Ge),this}translate(t,e,n){return Ge.makeTranslation(t,e,n),this.applyMatrix4(Ge),this}scale(t,e,n){return Ge.makeScale(t,e,n),this.applyMatrix4(Ge),this}lookAt(t){return ir.lookAt(t),ir.updateMatrix(),this.applyMatrix4(ir.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ai).negate(),this.translate(ai.x,ai.y,ai.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,r=t.length;i<r;i++){const o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Le(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const r=e[n];Be.setFromBufferAttribute(r),this.morphTargetsRelative?(Me.addVectors(this.boundingBox.min,Be.min),this.boundingBox.expandByPoint(Me),Me.addVectors(this.boundingBox.max,Be.max),this.boundingBox.expandByPoint(Me)):(this.boundingBox.expandByPoint(Be.min),this.boundingBox.expandByPoint(Be.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ua);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){const n=this.boundingSphere.center;if(Be.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];Pi.setFromBufferAttribute(a),this.morphTargetsRelative?(Me.addVectors(Be.min,Pi.min),Be.expandByPoint(Me),Me.addVectors(Be.max,Pi.max),Be.expandByPoint(Me)):(Be.expandByPoint(Pi.min),Be.expandByPoint(Pi.max))}Be.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)Me.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Me));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let c=0,d=a.count;c<d;c++)Me.fromBufferAttribute(a,c),l&&(ai.fromBufferAttribute(t,c),Me.add(ai)),i=Math.max(i,n.distanceToSquared(Me))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new sn(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let U=0;U<n.count;U++)a[U]=new B,l[U]=new B;const c=new B,d=new B,h=new B,u=new ee,f=new ee,g=new ee,_=new B,m=new B;function p(U,S,x){c.fromBufferAttribute(n,U),d.fromBufferAttribute(n,S),h.fromBufferAttribute(n,x),u.fromBufferAttribute(r,U),f.fromBufferAttribute(r,S),g.fromBufferAttribute(r,x),d.sub(c),h.sub(c),f.sub(u),g.sub(u);const w=1/(f.x*g.y-g.x*f.y);isFinite(w)&&(_.copy(d).multiplyScalar(g.y).addScaledVector(h,-f.y).multiplyScalar(w),m.copy(h).multiplyScalar(f.x).addScaledVector(d,-g.x).multiplyScalar(w),a[U].add(_),a[S].add(_),a[x].add(_),l[U].add(m),l[S].add(m),l[x].add(m))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let U=0,S=T.length;U<S;++U){const x=T[U],w=x.start,G=x.count;for(let O=w,Y=w+G;O<Y;O+=3)p(t.getX(O+0),t.getX(O+1),t.getX(O+2))}const b=new B,M=new B,D=new B,R=new B;function C(U){D.fromBufferAttribute(i,U),R.copy(D);const S=a[U];b.copy(S),b.sub(D.multiplyScalar(D.dot(S))).normalize(),M.crossVectors(R,S);const w=M.dot(l[U])<0?-1:1;o.setXYZW(U,b.x,b.y,b.z,w)}for(let U=0,S=T.length;U<S;++U){const x=T[U],w=x.start,G=x.count;for(let O=w,Y=w+G;O<Y;O+=3)C(t.getX(O+0)),C(t.getX(O+1)),C(t.getX(O+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new sn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);const i=new B,r=new B,o=new B,a=new B,l=new B,c=new B,d=new B,h=new B;if(t)for(let u=0,f=t.count;u<f;u+=3){const g=t.getX(u+0),_=t.getX(u+1),m=t.getX(u+2);i.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),d.subVectors(o,r),h.subVectors(i,r),d.cross(h),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),a.add(d),l.add(d),c.add(d),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)i.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),d.subVectors(o,r),h.subVectors(i,r),d.cross(h),n.setXYZ(u+0,d.x,d.y,d.z),n.setXYZ(u+1,d.x,d.y,d.z),n.setXYZ(u+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Me.fromBufferAttribute(t,e),Me.normalize(),t.setXYZ(e,Me.x,Me.y,Me.z)}toNonIndexed(){function t(a,l){const c=a.array,d=a.itemSize,h=a.normalized,u=new c.constructor(l.length*d);let f=0,g=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*d;for(let p=0;p<d;p++)u[g++]=c[f++]}return new sn(u,d,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new vn,n=this.index.array,i=this.attributes;for(const a in i){const l=i[a],c=t(l,n);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let d=0,h=c.length;d<h;d++){const u=c[d],f=t(u,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],d=[];for(let h=0,u=c.length;h<u;h++){const f=c[h];d.push(f.toJSON(t.data))}d.length>0&&(i[l]=d,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const c in i){const d=i[c];this.setAttribute(c,d.clone(e))}const r=t.morphAttributes;for(const c in r){const d=[],h=r[c];for(let u=0,f=h.length;u<f;u++)d.push(h[u].clone(e));this.morphAttributes[c]=d}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,d=o.length;c<d;c++){const h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Va=new pe,Nn=new uc,ns=new ua,Wa=new B,is=new B,ss=new B,rs=new B,sr=new B,as=new B,qa=new B,os=new B;class se extends Ee{constructor(t=new vn,e=new Ps){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const a=this.morphTargetInfluences;if(r&&a){as.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const d=a[l],h=r[l];d!==0&&(sr.fromBufferAttribute(h,t),o?as.addScaledVector(sr,d):as.addScaledVector(sr.sub(e),d))}e.add(as)}return e}raycast(t,e){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ns.copy(n.boundingSphere),ns.applyMatrix4(r),Nn.copy(t.ray).recast(t.near),!(ns.containsPoint(Nn.origin)===!1&&(Nn.intersectSphere(ns,Wa)===null||Nn.origin.distanceToSquared(Wa)>(t.far-t.near)**2))&&(Va.copy(r).invert(),Nn.copy(t.ray).applyMatrix4(Va),!(n.boundingBox!==null&&Nn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Nn)))}_computeIntersections(t,e,n){let i;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,d=r.attributes.uv1,h=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=u.length;g<_;g++){const m=u[g],p=o[m.materialIndex],T=Math.max(m.start,f.start),b=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let M=T,D=b;M<D;M+=3){const R=a.getX(M),C=a.getX(M+1),U=a.getX(M+2);i=ls(this,p,t,n,c,d,h,R,C,U),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const T=a.getX(m),b=a.getX(m+1),M=a.getX(m+2);i=ls(this,o,t,n,c,d,h,T,b,M),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=u.length;g<_;g++){const m=u[g],p=o[m.materialIndex],T=Math.max(m.start,f.start),b=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let M=T,D=b;M<D;M+=3){const R=M,C=M+1,U=M+2;i=ls(this,p,t,n,c,d,h,R,C,U),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const T=m,b=m+1,M=m+2;i=ls(this,o,t,n,c,d,h,T,b,M),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}}function Sc(s,t,e,n,i,r,o,a){let l;if(t.side===Ue?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,t.side===Cn,a),l===null)return null;os.copy(a),os.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(os);return c<e.near||c>e.far?null:{distance:c,point:os.clone(),object:s}}function ls(s,t,e,n,i,r,o,a,l,c){s.getVertexPosition(a,is),s.getVertexPosition(l,ss),s.getVertexPosition(c,rs);const d=Sc(s,t,e,n,is,ss,rs,qa);if(d){const h=new B;Ze.getBarycoord(qa,is,ss,rs,h),i&&(d.uv=Ze.getInterpolatedAttribute(i,a,l,c,h,new ee)),r&&(d.uv1=Ze.getInterpolatedAttribute(r,a,l,c,h,new ee)),o&&(d.normal=Ze.getInterpolatedAttribute(o,a,l,c,h,new B),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));const u={a,b:l,c,normal:new B,materialIndex:0};Ze.getNormal(is,ss,rs,u.normal),d.face=u,d.barycoord=h}return d}class ce extends vn{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};const a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],d=[],h=[];let u=0,f=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,i,o,2),g("x","z","y",1,-1,t,n,-e,i,o,3),g("x","y","z",1,-1,t,e,n,i,r,4),g("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Le(c,3)),this.setAttribute("normal",new Le(d,3)),this.setAttribute("uv",new Le(h,2));function g(_,m,p,T,b,M,D,R,C,U,S){const x=M/C,w=D/U,G=M/2,O=D/2,Y=R/2,j=C+1,$=U+1;let W=0,k=0;const it=new B;for(let st=0;st<$;st++){const ft=st*w-O;for(let Lt=0;Lt<j;Lt++){const Nt=Lt*x-G;it[_]=Nt*T,it[m]=ft*b,it[p]=Y,c.push(it.x,it.y,it.z),it[_]=0,it[m]=0,it[p]=R>0?1:-1,d.push(it.x,it.y,it.z),h.push(Lt/C),h.push(1-st/U),W+=1}}for(let st=0;st<U;st++)for(let ft=0;ft<C;ft++){const Lt=u+ft+j*st,Nt=u+ft+j*(st+1),X=u+(ft+1)+j*(st+1),tt=u+(ft+1)+j*st;l.push(Lt,Nt,tt),l.push(Nt,X,tt),k+=6}a.addGroup(f,k,S),f+=k,u+=W}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ce(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function bi(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Ce(s){const t={};for(let e=0;e<s.length;e++){const n=bi(s[e]);for(const i in n)t[i]=n[i]}return t}function bc(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Xo(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Zt.workingColorSpace}const Ec={clone:bi,merge:Ce};var Tc=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,wc=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ln extends Vi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Tc,this.fragmentShader=wc,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=bi(t.uniforms),this.uniformsGroups=bc(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Yo extends Ee{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pe,this.projectionMatrix=new pe,this.projectionMatrixInverse=new pe,this.coordinateSystem=pn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Tn=new B,$a=new ee,Xa=new ee;class We extends Yo{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Qr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Fs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Qr*2*Math.atan(Math.tan(Fs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Tn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Tn.x,Tn.y).multiplyScalar(-t/Tn.z),Tn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Tn.x,Tn.y).multiplyScalar(-t/Tn.z)}getViewSize(t,e){return this.getViewBounds(t,$a,Xa),e.subVectors(Xa,$a)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Fs*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const oi=-90,li=1;class Ac extends Ee{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new We(oi,li,t,e);i.layers=this.layers,this.add(i);const r=new We(oi,li,t,e);r.layers=this.layers,this.add(r);const o=new We(oi,li,t,e);o.layers=this.layers,this.add(o);const a=new We(oi,li,t,e);a.layers=this.layers,this.add(a);const l=new We(oi,li,t,e);l.layers=this.layers,this.add(l);const c=new We(oi,li,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,l]=e;for(const c of e)this.remove(c);if(t===pn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ts)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,d]=this.children,h=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,i),t.render(e,d),t.setRenderTarget(h,u,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class jo extends Pe{constructor(t,e,n,i,r,o,a,l,c,d){t=t!==void 0?t:[],e=e!==void 0?e:xi,super(t,e,n,i,r,o,a,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Rc extends Yn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new jo(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:nn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new ce(5,5,5),r=new Ln({name:"CubemapFromEquirect",uniforms:bi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ue,blending:An});r.uniforms.tEquirect.value=e;const o=new se(i,r),a=e.minFilter;return e.minFilter===qn&&(e.minFilter=nn),new Ac(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,i){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}}class xe extends Ee{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Cc={type:"move"};class rr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new xe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new xe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new xe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const _ of t.hand.values()){const m=e.getJointPose(_,n),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const d=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],u=d.position.distanceTo(h.position),f=.02,g=.005;c.inputState.pinching&&u>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Cc)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new xe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class fa{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Wt(t),this.density=e}clone(){return new fa(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Lc extends Ee{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new rn,this.environmentIntensity=1,this.environmentRotation=new rn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}const ar=new B,Pc=new B,Ic=new Ft;class zn{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=ar.subVectors(n,e).cross(Pc.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(ar),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Ic.getNormalMatrix(t),i=this.coplanarPoint(ar).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const On=new ua,cs=new B;class pa{constructor(t=new zn,e=new zn,n=new zn,i=new zn,r=new zn,o=new zn){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=pn){const n=this.planes,i=t.elements,r=i[0],o=i[1],a=i[2],l=i[3],c=i[4],d=i[5],h=i[6],u=i[7],f=i[8],g=i[9],_=i[10],m=i[11],p=i[12],T=i[13],b=i[14],M=i[15];if(n[0].setComponents(l-r,u-c,m-f,M-p).normalize(),n[1].setComponents(l+r,u+c,m+f,M+p).normalize(),n[2].setComponents(l+o,u+d,m+g,M+T).normalize(),n[3].setComponents(l-o,u-d,m-g,M-T).normalize(),n[4].setComponents(l-a,u-h,m-_,M-b).normalize(),e===pn)n[5].setComponents(l+a,u+h,m+_,M+b).normalize();else if(e===Ts)n[5].setComponents(a,h,_,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),On.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),On.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(On)}intersectsSprite(t){return On.center.set(0,0,0),On.radius=.7071067811865476,On.applyMatrix4(t.matrixWorld),this.intersectsSphere(On)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(cs.x=i.normal.x>0?t.max.x:t.min.x,cs.y=i.normal.y>0?t.max.y:t.min.y,cs.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(cs)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Dc extends Pe{constructor(t,e,n,i,r,o,a,l,c){super(t,e,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ko extends Pe{constructor(t,e,n,i,r,o,a,l,c,d=mi){if(d!==mi&&d!==Mi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&d===mi&&(n=Xn),n===void 0&&d===Mi&&(n=yi),super(null,i,r,o,a,l,d,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:ke,this.minFilter=l!==void 0?l:ke,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ha(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Is extends vn{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,d=l+1,h=t/a,u=e/l,f=[],g=[],_=[],m=[];for(let p=0;p<d;p++){const T=p*u-o;for(let b=0;b<c;b++){const M=b*h-r;g.push(M,-T,0),_.push(0,0,1),m.push(b/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let T=0;T<a;T++){const b=T+c*p,M=T+c*(p+1),D=T+1+c*(p+1),R=T+1+c*p;f.push(b,M,R),f.push(M,D,R)}this.setIndex(f),this.setAttribute("position",new Le(g,3)),this.setAttribute("normal",new Le(_,3)),this.setAttribute("uv",new Le(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Is(t.width,t.height,t.widthSegments,t.heightSegments)}}class Qe extends Vi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ko,this.normalScale=new ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rn,this.combine=sa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Uc extends Vi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Wl,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Nc extends Vi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Zo extends Ee{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Wt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Oc extends Zo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ee.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Wt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const or=new pe,Ya=new B,ja=new B;class Bc{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ee(512,512),this.map=null,this.mapPass=null,this.matrix=new pe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new pa,this._frameExtents=new ee(1,1),this._viewportCount=1,this._viewports=[new fe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Ya.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ya),ja.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ja),e.updateMatrixWorld(),or.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(or),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(or)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Jo extends Yo{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=d*this.view.offsetY,l=a-d*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Fc extends Bc{constructor(){super(new Jo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class kc extends Zo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ee.DEFAULT_UP),this.updateMatrix(),this.target=new Ee,this.shadow=new Fc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class zc extends We{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t,this.index=0}}function Ka(s,t,e,n){const i=Hc(n);switch(e){case Io:return s*t;case Uo:return s*t;case No:return s*t*2;case Oo:return s*t/i.components*i.byteLength;case la:return s*t/i.components*i.byteLength;case Bo:return s*t*2/i.components*i.byteLength;case ca:return s*t*2/i.components*i.byteLength;case Do:return s*t*3/i.components*i.byteLength;case Je:return s*t*4/i.components*i.byteLength;case da:return s*t*4/i.components*i.byteLength;case gs:case _s:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case xs:case vs:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Rr:case Lr:return Math.max(s,16)*Math.max(t,8)/4;case Ar:case Cr:return Math.max(s,8)*Math.max(t,8)/2;case Pr:case Ir:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Dr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ur:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Nr:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Or:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Br:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Fr:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case kr:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case zr:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Hr:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Gr:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Vr:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Wr:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case qr:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case $r:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Xr:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case ys:case Yr:case jr:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Fo:case Kr:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Zr:case Jr:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Hc(s){switch(s){case xn:case Co:return{byteLength:1,components:1};case Fi:case Lo:case ki:return{byteLength:2,components:1};case aa:case oa:return{byteLength:2,components:4};case Xn:case ra:case fn:return{byteLength:4,components:1};case Po:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ia}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ia);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Qo(){let s=null,t=!1,e=null,n=null;function i(r,o){e(r,o),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Gc(s){const t=new WeakMap;function e(a,l){const c=a.array,d=a.usage,h=c.byteLength,u=s.createBuffer();s.bindBuffer(l,u),s.bufferData(l,c,d),a.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){const d=l.array,h=l.updateRanges;if(s.bindBuffer(c,a),h.length===0)s.bufferSubData(c,0,d);else{h.sort((f,g)=>f.start-g.start);let u=0;for(let f=1;f<h.length;f++){const g=h[u],_=h[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++u,h[u]=_)}h.length=u+1;for(let f=0,g=h.length;f<g;f++){const _=h[f];s.bufferSubData(c,_.start*d.BYTES_PER_ELEMENT,d,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(s.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const d=t.get(a);(!d||d.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:r,update:o}}var Vc=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Wc=`#ifdef USE_ALPHAHASH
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
#endif`,qc=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,$c=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Xc=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Yc=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,jc=`#ifdef USE_AOMAP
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
#endif`,Kc=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Zc=`#ifdef USE_BATCHING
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
#endif`,Jc=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Qc=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,td=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ed=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,nd=`#ifdef USE_IRIDESCENCE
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
#endif`,id=`#ifdef USE_BUMPMAP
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
#endif`,sd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,rd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ad=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,od=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ld=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,cd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,dd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,hd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,ud=`#define PI 3.141592653589793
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
} // validated`,fd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,pd=`vec3 transformedNormal = objectNormal;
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
#endif`,md=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,gd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,_d=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,xd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,vd="gl_FragColor = linearToOutputTexel( gl_FragColor );",yd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Md=`#ifdef USE_ENVMAP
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
#endif`,Sd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,bd=`#ifdef USE_ENVMAP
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
#endif`,Ed=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Td=`#ifdef USE_ENVMAP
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
#endif`,wd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ad=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Rd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Cd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ld=`#ifdef USE_GRADIENTMAP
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
}`,Pd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Id=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Dd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ud=`uniform bool receiveShadow;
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
#endif`,Nd=`#ifdef USE_ENVMAP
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
#endif`,Od=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Bd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Fd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,kd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,zd=`PhysicalMaterial material;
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
#endif`,Hd=`struct PhysicalMaterial {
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
}`,Gd=`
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
#endif`,Vd=`#if defined( RE_IndirectDiffuse )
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
#endif`,Wd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,qd=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,$d=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xd=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Yd=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,jd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Kd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Zd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Jd=`#if defined( USE_POINTS_UV )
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
#endif`,Qd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,th=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,eh=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,nh=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ih=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sh=`#ifdef USE_MORPHTARGETS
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
#endif`,rh=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ah=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,oh=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,lh=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ch=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dh=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,hh=`#ifdef USE_NORMALMAP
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
#endif`,uh=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,fh=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ph=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,mh=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,gh=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,_h=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,xh=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,vh=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,yh=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Mh=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Sh=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,bh=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Eh=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Th=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,wh=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ah=`float getShadowMask() {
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
}`,Rh=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ch=`#ifdef USE_SKINNING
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
#endif`,Lh=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ph=`#ifdef USE_SKINNING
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
#endif`,Ih=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Dh=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Uh=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Nh=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Oh=`#ifdef USE_TRANSMISSION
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
#endif`,Bh=`#ifdef USE_TRANSMISSION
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
#endif`,Fh=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kh=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zh=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hh=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Gh=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Vh=`uniform sampler2D t2D;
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
}`,Wh=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qh=`#ifdef ENVMAP_TYPE_CUBE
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
}`,$h=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xh=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yh=`#include <common>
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
}`,jh=`#if DEPTH_PACKING == 3200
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
}`,Kh=`#define DISTANCE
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
}`,Zh=`#define DISTANCE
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
}`,Jh=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Qh=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tu=`uniform float scale;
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
}`,eu=`uniform vec3 diffuse;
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
}`,nu=`#include <common>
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
}`,iu=`uniform vec3 diffuse;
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
}`,su=`#define LAMBERT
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
}`,ru=`#define LAMBERT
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
}`,au=`#define MATCAP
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
}`,ou=`#define MATCAP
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
}`,lu=`#define NORMAL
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
}`,cu=`#define NORMAL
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
}`,du=`#define PHONG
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
}`,hu=`#define PHONG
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
}`,uu=`#define STANDARD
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
}`,fu=`#define STANDARD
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
}`,pu=`#define TOON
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
}`,mu=`#define TOON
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
}`,gu=`uniform float size;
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
}`,_u=`uniform vec3 diffuse;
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
}`,xu=`#include <common>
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
}`,vu=`uniform vec3 color;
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
}`,yu=`uniform float rotation;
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
}`,Mu=`uniform vec3 diffuse;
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
}`,zt={alphahash_fragment:Vc,alphahash_pars_fragment:Wc,alphamap_fragment:qc,alphamap_pars_fragment:$c,alphatest_fragment:Xc,alphatest_pars_fragment:Yc,aomap_fragment:jc,aomap_pars_fragment:Kc,batching_pars_vertex:Zc,batching_vertex:Jc,begin_vertex:Qc,beginnormal_vertex:td,bsdfs:ed,iridescence_fragment:nd,bumpmap_pars_fragment:id,clipping_planes_fragment:sd,clipping_planes_pars_fragment:rd,clipping_planes_pars_vertex:ad,clipping_planes_vertex:od,color_fragment:ld,color_pars_fragment:cd,color_pars_vertex:dd,color_vertex:hd,common:ud,cube_uv_reflection_fragment:fd,defaultnormal_vertex:pd,displacementmap_pars_vertex:md,displacementmap_vertex:gd,emissivemap_fragment:_d,emissivemap_pars_fragment:xd,colorspace_fragment:vd,colorspace_pars_fragment:yd,envmap_fragment:Md,envmap_common_pars_fragment:Sd,envmap_pars_fragment:bd,envmap_pars_vertex:Ed,envmap_physical_pars_fragment:Nd,envmap_vertex:Td,fog_vertex:wd,fog_pars_vertex:Ad,fog_fragment:Rd,fog_pars_fragment:Cd,gradientmap_pars_fragment:Ld,lightmap_pars_fragment:Pd,lights_lambert_fragment:Id,lights_lambert_pars_fragment:Dd,lights_pars_begin:Ud,lights_toon_fragment:Od,lights_toon_pars_fragment:Bd,lights_phong_fragment:Fd,lights_phong_pars_fragment:kd,lights_physical_fragment:zd,lights_physical_pars_fragment:Hd,lights_fragment_begin:Gd,lights_fragment_maps:Vd,lights_fragment_end:Wd,logdepthbuf_fragment:qd,logdepthbuf_pars_fragment:$d,logdepthbuf_pars_vertex:Xd,logdepthbuf_vertex:Yd,map_fragment:jd,map_pars_fragment:Kd,map_particle_fragment:Zd,map_particle_pars_fragment:Jd,metalnessmap_fragment:Qd,metalnessmap_pars_fragment:th,morphinstance_vertex:eh,morphcolor_vertex:nh,morphnormal_vertex:ih,morphtarget_pars_vertex:sh,morphtarget_vertex:rh,normal_fragment_begin:ah,normal_fragment_maps:oh,normal_pars_fragment:lh,normal_pars_vertex:ch,normal_vertex:dh,normalmap_pars_fragment:hh,clearcoat_normal_fragment_begin:uh,clearcoat_normal_fragment_maps:fh,clearcoat_pars_fragment:ph,iridescence_pars_fragment:mh,opaque_fragment:gh,packing:_h,premultiplied_alpha_fragment:xh,project_vertex:vh,dithering_fragment:yh,dithering_pars_fragment:Mh,roughnessmap_fragment:Sh,roughnessmap_pars_fragment:bh,shadowmap_pars_fragment:Eh,shadowmap_pars_vertex:Th,shadowmap_vertex:wh,shadowmask_pars_fragment:Ah,skinbase_vertex:Rh,skinning_pars_vertex:Ch,skinning_vertex:Lh,skinnormal_vertex:Ph,specularmap_fragment:Ih,specularmap_pars_fragment:Dh,tonemapping_fragment:Uh,tonemapping_pars_fragment:Nh,transmission_fragment:Oh,transmission_pars_fragment:Bh,uv_pars_fragment:Fh,uv_pars_vertex:kh,uv_vertex:zh,worldpos_vertex:Hh,background_vert:Gh,background_frag:Vh,backgroundCube_vert:Wh,backgroundCube_frag:qh,cube_vert:$h,cube_frag:Xh,depth_vert:Yh,depth_frag:jh,distanceRGBA_vert:Kh,distanceRGBA_frag:Zh,equirect_vert:Jh,equirect_frag:Qh,linedashed_vert:tu,linedashed_frag:eu,meshbasic_vert:nu,meshbasic_frag:iu,meshlambert_vert:su,meshlambert_frag:ru,meshmatcap_vert:au,meshmatcap_frag:ou,meshnormal_vert:lu,meshnormal_frag:cu,meshphong_vert:du,meshphong_frag:hu,meshphysical_vert:uu,meshphysical_frag:fu,meshtoon_vert:pu,meshtoon_frag:mu,points_vert:gu,points_frag:_u,shadow_vert:xu,shadow_frag:vu,sprite_vert:yu,sprite_frag:Mu},at={common:{diffuse:{value:new Wt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ft},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ft}},envmap:{envMap:{value:null},envMapRotation:{value:new Ft},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ft}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ft}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ft},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ft},normalScale:{value:new ee(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ft},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ft}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ft}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ft}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Wt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Wt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0},uvTransform:{value:new Ft}},sprite:{diffuse:{value:new Wt(16777215)},opacity:{value:1},center:{value:new ee(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ft},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0}}},tn={basic:{uniforms:Ce([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.fog]),vertexShader:zt.meshbasic_vert,fragmentShader:zt.meshbasic_frag},lambert:{uniforms:Ce([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.fog,at.lights,{emissive:{value:new Wt(0)}}]),vertexShader:zt.meshlambert_vert,fragmentShader:zt.meshlambert_frag},phong:{uniforms:Ce([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.fog,at.lights,{emissive:{value:new Wt(0)},specular:{value:new Wt(1118481)},shininess:{value:30}}]),vertexShader:zt.meshphong_vert,fragmentShader:zt.meshphong_frag},standard:{uniforms:Ce([at.common,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.roughnessmap,at.metalnessmap,at.fog,at.lights,{emissive:{value:new Wt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:zt.meshphysical_vert,fragmentShader:zt.meshphysical_frag},toon:{uniforms:Ce([at.common,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.gradientmap,at.fog,at.lights,{emissive:{value:new Wt(0)}}]),vertexShader:zt.meshtoon_vert,fragmentShader:zt.meshtoon_frag},matcap:{uniforms:Ce([at.common,at.bumpmap,at.normalmap,at.displacementmap,at.fog,{matcap:{value:null}}]),vertexShader:zt.meshmatcap_vert,fragmentShader:zt.meshmatcap_frag},points:{uniforms:Ce([at.points,at.fog]),vertexShader:zt.points_vert,fragmentShader:zt.points_frag},dashed:{uniforms:Ce([at.common,at.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:zt.linedashed_vert,fragmentShader:zt.linedashed_frag},depth:{uniforms:Ce([at.common,at.displacementmap]),vertexShader:zt.depth_vert,fragmentShader:zt.depth_frag},normal:{uniforms:Ce([at.common,at.bumpmap,at.normalmap,at.displacementmap,{opacity:{value:1}}]),vertexShader:zt.meshnormal_vert,fragmentShader:zt.meshnormal_frag},sprite:{uniforms:Ce([at.sprite,at.fog]),vertexShader:zt.sprite_vert,fragmentShader:zt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ft},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:zt.background_vert,fragmentShader:zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ft}},vertexShader:zt.backgroundCube_vert,fragmentShader:zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:zt.cube_vert,fragmentShader:zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:zt.equirect_vert,fragmentShader:zt.equirect_frag},distanceRGBA:{uniforms:Ce([at.common,at.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:zt.distanceRGBA_vert,fragmentShader:zt.distanceRGBA_frag},shadow:{uniforms:Ce([at.lights,at.fog,{color:{value:new Wt(0)},opacity:{value:1}}]),vertexShader:zt.shadow_vert,fragmentShader:zt.shadow_frag}};tn.physical={uniforms:Ce([tn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ft},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ft},clearcoatNormalScale:{value:new ee(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ft},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ft},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ft},sheen:{value:0},sheenColor:{value:new Wt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ft},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ft},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ft},transmissionSamplerSize:{value:new ee},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ft},attenuationDistance:{value:0},attenuationColor:{value:new Wt(0)},specularColor:{value:new Wt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ft},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ft},anisotropyVector:{value:new ee},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ft}}]),vertexShader:zt.meshphysical_vert,fragmentShader:zt.meshphysical_frag};const ds={r:0,b:0,g:0},Bn=new rn,Su=new pe;function bu(s,t,e,n,i,r,o){const a=new Wt(0);let l=r===!0?0:1,c,d,h=null,u=0,f=null;function g(b){let M=b.isScene===!0?b.background:null;return M&&M.isTexture&&(M=(b.backgroundBlurriness>0?e:t).get(M)),M}function _(b){let M=!1;const D=g(b);D===null?p(a,l):D&&D.isColor&&(p(D,1),M=!0);const R=s.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,o):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(b,M){const D=g(M);D&&(D.isCubeTexture||D.mapping===Ls)?(d===void 0&&(d=new se(new ce(1,1,1),new Ln({name:"BackgroundCubeMaterial",uniforms:bi(tn.backgroundCube.uniforms),vertexShader:tn.backgroundCube.vertexShader,fragmentShader:tn.backgroundCube.fragmentShader,side:Ue,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(R,C,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(d)),Bn.copy(M.backgroundRotation),Bn.x*=-1,Bn.y*=-1,Bn.z*=-1,D.isCubeTexture&&D.isRenderTargetTexture===!1&&(Bn.y*=-1,Bn.z*=-1),d.material.uniforms.envMap.value=D,d.material.uniforms.flipEnvMap.value=D.isCubeTexture&&D.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(Su.makeRotationFromEuler(Bn)),d.material.toneMapped=Zt.getTransfer(D.colorSpace)!==re,(h!==D||u!==D.version||f!==s.toneMapping)&&(d.material.needsUpdate=!0,h=D,u=D.version,f=s.toneMapping),d.layers.enableAll(),b.unshift(d,d.geometry,d.material,0,0,null)):D&&D.isTexture&&(c===void 0&&(c=new se(new Is(2,2),new Ln({name:"BackgroundMaterial",uniforms:bi(tn.background.uniforms),vertexShader:tn.background.vertexShader,fragmentShader:tn.background.fragmentShader,side:Cn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=D,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=Zt.getTransfer(D.colorSpace)!==re,D.matrixAutoUpdate===!0&&D.updateMatrix(),c.material.uniforms.uvTransform.value.copy(D.matrix),(h!==D||u!==D.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,h=D,u=D.version,f=s.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function p(b,M){b.getRGB(ds,Xo(s)),n.buffers.color.setClear(ds.r,ds.g,ds.b,M,o)}function T(){d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,M=1){a.set(b),l=M,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,p(a,l)},render:_,addToRenderList:m,dispose:T}}function Eu(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=u(null);let r=i,o=!1;function a(x,w,G,O,Y){let j=!1;const $=h(O,G,w);r!==$&&(r=$,c(r.object)),j=f(x,O,G,Y),j&&g(x,O,G,Y),Y!==null&&t.update(Y,s.ELEMENT_ARRAY_BUFFER),(j||o)&&(o=!1,M(x,w,G,O),Y!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(Y).buffer))}function l(){return s.createVertexArray()}function c(x){return s.bindVertexArray(x)}function d(x){return s.deleteVertexArray(x)}function h(x,w,G){const O=G.wireframe===!0;let Y=n[x.id];Y===void 0&&(Y={},n[x.id]=Y);let j=Y[w.id];j===void 0&&(j={},Y[w.id]=j);let $=j[O];return $===void 0&&($=u(l()),j[O]=$),$}function u(x){const w=[],G=[],O=[];for(let Y=0;Y<e;Y++)w[Y]=0,G[Y]=0,O[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:G,attributeDivisors:O,object:x,attributes:{},index:null}}function f(x,w,G,O){const Y=r.attributes,j=w.attributes;let $=0;const W=G.getAttributes();for(const k in W)if(W[k].location>=0){const st=Y[k];let ft=j[k];if(ft===void 0&&(k==="instanceMatrix"&&x.instanceMatrix&&(ft=x.instanceMatrix),k==="instanceColor"&&x.instanceColor&&(ft=x.instanceColor)),st===void 0||st.attribute!==ft||ft&&st.data!==ft.data)return!0;$++}return r.attributesNum!==$||r.index!==O}function g(x,w,G,O){const Y={},j=w.attributes;let $=0;const W=G.getAttributes();for(const k in W)if(W[k].location>=0){let st=j[k];st===void 0&&(k==="instanceMatrix"&&x.instanceMatrix&&(st=x.instanceMatrix),k==="instanceColor"&&x.instanceColor&&(st=x.instanceColor));const ft={};ft.attribute=st,st&&st.data&&(ft.data=st.data),Y[k]=ft,$++}r.attributes=Y,r.attributesNum=$,r.index=O}function _(){const x=r.newAttributes;for(let w=0,G=x.length;w<G;w++)x[w]=0}function m(x){p(x,0)}function p(x,w){const G=r.newAttributes,O=r.enabledAttributes,Y=r.attributeDivisors;G[x]=1,O[x]===0&&(s.enableVertexAttribArray(x),O[x]=1),Y[x]!==w&&(s.vertexAttribDivisor(x,w),Y[x]=w)}function T(){const x=r.newAttributes,w=r.enabledAttributes;for(let G=0,O=w.length;G<O;G++)w[G]!==x[G]&&(s.disableVertexAttribArray(G),w[G]=0)}function b(x,w,G,O,Y,j,$){$===!0?s.vertexAttribIPointer(x,w,G,Y,j):s.vertexAttribPointer(x,w,G,O,Y,j)}function M(x,w,G,O){_();const Y=O.attributes,j=G.getAttributes(),$=w.defaultAttributeValues;for(const W in j){const k=j[W];if(k.location>=0){let it=Y[W];if(it===void 0&&(W==="instanceMatrix"&&x.instanceMatrix&&(it=x.instanceMatrix),W==="instanceColor"&&x.instanceColor&&(it=x.instanceColor)),it!==void 0){const st=it.normalized,ft=it.itemSize,Lt=t.get(it);if(Lt===void 0)continue;const Nt=Lt.buffer,X=Lt.type,tt=Lt.bytesPerElement,pt=X===s.INT||X===s.UNSIGNED_INT||it.gpuType===ra;if(it.isInterleavedBufferAttribute){const rt=it.data,Mt=rt.stride,Gt=it.offset;if(rt.isInstancedInterleavedBuffer){for(let Et=0;Et<k.locationSize;Et++)p(k.location+Et,rt.meshPerAttribute);x.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let Et=0;Et<k.locationSize;Et++)m(k.location+Et);s.bindBuffer(s.ARRAY_BUFFER,Nt);for(let Et=0;Et<k.locationSize;Et++)b(k.location+Et,ft/k.locationSize,X,st,Mt*tt,(Gt+ft/k.locationSize*Et)*tt,pt)}else{if(it.isInstancedBufferAttribute){for(let rt=0;rt<k.locationSize;rt++)p(k.location+rt,it.meshPerAttribute);x.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let rt=0;rt<k.locationSize;rt++)m(k.location+rt);s.bindBuffer(s.ARRAY_BUFFER,Nt);for(let rt=0;rt<k.locationSize;rt++)b(k.location+rt,ft/k.locationSize,X,st,ft*tt,ft/k.locationSize*rt*tt,pt)}}else if($!==void 0){const st=$[W];if(st!==void 0)switch(st.length){case 2:s.vertexAttrib2fv(k.location,st);break;case 3:s.vertexAttrib3fv(k.location,st);break;case 4:s.vertexAttrib4fv(k.location,st);break;default:s.vertexAttrib1fv(k.location,st)}}}}T()}function D(){U();for(const x in n){const w=n[x];for(const G in w){const O=w[G];for(const Y in O)d(O[Y].object),delete O[Y];delete w[G]}delete n[x]}}function R(x){if(n[x.id]===void 0)return;const w=n[x.id];for(const G in w){const O=w[G];for(const Y in O)d(O[Y].object),delete O[Y];delete w[G]}delete n[x.id]}function C(x){for(const w in n){const G=n[w];if(G[x.id]===void 0)continue;const O=G[x.id];for(const Y in O)d(O[Y].object),delete O[Y];delete G[x.id]}}function U(){S(),o=!0,r!==i&&(r=i,c(r.object))}function S(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:U,resetDefaultState:S,dispose:D,releaseStatesOfGeometry:R,releaseStatesOfProgram:C,initAttributes:_,enableAttribute:m,disableUnusedAttributes:T}}function Tu(s,t,e){let n;function i(c){n=c}function r(c,d){s.drawArrays(n,c,d),e.update(d,n,1)}function o(c,d,h){h!==0&&(s.drawArraysInstanced(n,c,d,h),e.update(d,n,h))}function a(c,d,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,d,0,h);let f=0;for(let g=0;g<h;g++)f+=d[g];e.update(f,n,1)}function l(c,d,h,u){if(h===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],d[g],u[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,d,0,u,0,h);let g=0;for(let _=0;_<h;_++)g+=d[_]*u[_];e.update(g,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function wu(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const C=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(C){return!(C!==Je&&n.convert(C)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){const U=C===ki&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==xn&&n.convert(C)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==fn&&!U)}function l(C){if(C==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const d=l(c);d!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);const h=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),T=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),b=s.getParameter(s.MAX_VARYING_VECTORS),M=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),D=g>0,R=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:T,maxVaryings:b,maxFragmentUniforms:M,vertexTextures:D,maxSamples:R}}function Au(s){const t=this;let e=null,n=0,i=!1,r=!1;const o=new zn,a=new Ft,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){const f=h.length!==0||u||n!==0||i;return i=u,n=h.length,f},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,u){e=d(h,u,0)},this.setState=function(h,u,f){const g=h.clippingPlanes,_=h.clipIntersection,m=h.clipShadows,p=s.get(h);if(!i||g===null||g.length===0||r&&!m)r?d(null):c();else{const T=r?0:n,b=T*4;let M=p.clippingState||null;l.value=M,M=d(g,u,b,f);for(let D=0;D!==b;++D)M[D]=e[D];p.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=T}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function d(h,u,f,g){const _=h!==null?h.length:0;let m=null;if(_!==0){if(m=l.value,g!==!0||m===null){const p=f+_*4,T=u.matrixWorldInverse;a.getNormalMatrix(T),(m===null||m.length<p)&&(m=new Float32Array(p));for(let b=0,M=f;b!==_;++b,M+=4)o.copy(h[b]).applyMatrix4(T,a),o.normal.toArray(m,M),m[M+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function Ru(s){let t=new WeakMap;function e(o,a){return a===br?o.mapping=xi:a===Er&&(o.mapping=vi),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===br||a===Er)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new Rc(l.height);return c.fromEquirectangularTexture(s,o),t.set(o,c),o.addEventListener("dispose",i),e(c.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const hi=4,Za=[.125,.215,.35,.446,.526,.582],Vn=20,lr=new Jo,Ja=new Wt;let cr=null,dr=0,hr=0,ur=!1;const Hn=(1+Math.sqrt(5))/2,ci=1/Hn,Qa=[new B(-Hn,ci,0),new B(Hn,ci,0),new B(-ci,0,Hn),new B(ci,0,Hn),new B(0,Hn,-ci),new B(0,Hn,ci),new B(-1,1,-1),new B(1,1,-1),new B(-1,1,1),new B(1,1,1)],Cu=new B;class to{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100,r={}){const{size:o=256,position:a=Cu}=r;cr=this._renderer.getRenderTarget(),dr=this._renderer.getActiveCubeFace(),hr=this._renderer.getActiveMipmapLevel(),ur=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,i,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=io(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=no(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(cr,dr,hr),this._renderer.xr.enabled=ur,t.scissorTest=!1,hs(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===xi||t.mapping===vi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),cr=this._renderer.getRenderTarget(),dr=this._renderer.getActiveCubeFace(),hr=this._renderer.getActiveMipmapLevel(),ur=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:nn,minFilter:nn,generateMipmaps:!1,type:ki,format:Je,colorSpace:Si,depthBuffer:!1},i=eo(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=eo(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Lu(r)),this._blurMaterial=Pu(r,t,e)}return i}_compileMaterial(t){const e=new se(this._lodPlanes[0],t);this._renderer.compile(e,lr)}_sceneToCubeUV(t,e,n,i,r){const l=new We(90,1,e,n),c=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(Ja),h.toneMapping=Rn,h.autoClear=!1;const g=new Ps({name:"PMREM.Background",side:Ue,depthWrite:!1,depthTest:!1}),_=new se(new ce,g);let m=!1;const p=t.background;p?p.isColor&&(g.color.copy(p),t.background=null,m=!0):(g.color.copy(Ja),m=!0);for(let T=0;T<6;T++){const b=T%3;b===0?(l.up.set(0,c[T],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+d[T],r.y,r.z)):b===1?(l.up.set(0,0,c[T]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+d[T],r.z)):(l.up.set(0,c[T],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+d[T]));const M=this._cubeSize;hs(i,b*M,T>2?M:0,M,M),h.setRenderTarget(i),m&&h.render(_,l),h.render(t,l)}_.geometry.dispose(),_.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=p}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===xi||t.mapping===vi;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=io()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=no());const r=i?this._cubemapMaterial:this._equirectMaterial,o=new se(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const l=this._cubeSize;hs(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,lr)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Qa[(i-r-1)%Qa.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,i,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",r),this._halfBlur(o,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const d=3,h=new se(this._lodPlanes[i],c),u=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Vn-1),_=r/g,m=isFinite(r)?1+Math.floor(d*_):Vn;m>Vn&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Vn}`);const p=[];let T=0;for(let C=0;C<Vn;++C){const U=C/_,S=Math.exp(-U*U/2);p.push(S),C===0?T+=S:C<m&&(T+=2*S)}for(let C=0;C<p.length;C++)p[C]=p[C]/T;u.envMap.value=t.texture,u.samples.value=m,u.weights.value=p,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);const{_lodMax:b}=this;u.dTheta.value=g,u.mipInt.value=b-n;const M=this._sizeLods[i],D=3*M*(i>b-hi?i-b+hi:0),R=4*(this._cubeSize-M);hs(e,D,R,3*M,2*M),l.setRenderTarget(e),l.render(h,lr)}}function Lu(s){const t=[],e=[],n=[];let i=s;const r=s-hi+1+Za.length;for(let o=0;o<r;o++){const a=Math.pow(2,i);e.push(a);let l=1/a;o>s-hi?l=Za[o-s+hi-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),d=-c,h=1+c,u=[d,d,h,d,h,h,d,d,h,h,d,h],f=6,g=6,_=3,m=2,p=1,T=new Float32Array(_*g*f),b=new Float32Array(m*g*f),M=new Float32Array(p*g*f);for(let R=0;R<f;R++){const C=R%3*2/3-1,U=R>2?0:-1,S=[C,U,0,C+2/3,U,0,C+2/3,U+1,0,C,U,0,C+2/3,U+1,0,C,U+1,0];T.set(S,_*g*R),b.set(u,m*g*R);const x=[R,R,R,R,R,R];M.set(x,p*g*R)}const D=new vn;D.setAttribute("position",new sn(T,_)),D.setAttribute("uv",new sn(b,m)),D.setAttribute("faceIndex",new sn(M,p)),t.push(D),i>hi&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function eo(s,t,e){const n=new Yn(s,t,e);return n.texture.mapping=Ls,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function hs(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function Pu(s,t,e){const n=new Float32Array(Vn),i=new B(0,1,0);return new Ln({name:"SphericalGaussianBlur",defines:{n:Vn,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:ma(),fragmentShader:`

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
		`,blending:An,depthTest:!1,depthWrite:!1})}function no(){return new Ln({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ma(),fragmentShader:`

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
		`,blending:An,depthTest:!1,depthWrite:!1})}function io(){return new Ln({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ma(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:An,depthTest:!1,depthWrite:!1})}function ma(){return`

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
	`}function Iu(s){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===br||l===Er,d=l===xi||l===vi;if(c||d){let h=t.get(a);const u=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new to(s)),h=c?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{const f=a.image;return c&&f&&f.height>0||d&&f&&i(f)?(e===null&&(e=new to(s)),h=c?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function i(a){let l=0;const c=6;for(let d=0;d<c;d++)a[d]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Du(s){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&kn("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Uu(s,t,e,n){const i={},r=new WeakMap;function o(h){const u=h.target;u.index!==null&&t.remove(u.index);for(const g in u.attributes)t.remove(u.attributes[g]);u.removeEventListener("dispose",o),delete i[u.id];const f=r.get(u);f&&(t.remove(f),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(h,u){return i[u.id]===!0||(u.addEventListener("dispose",o),i[u.id]=!0,e.memory.geometries++),u}function l(h){const u=h.attributes;for(const f in u)t.update(u[f],s.ARRAY_BUFFER)}function c(h){const u=[],f=h.index,g=h.attributes.position;let _=0;if(f!==null){const T=f.array;_=f.version;for(let b=0,M=T.length;b<M;b+=3){const D=T[b+0],R=T[b+1],C=T[b+2];u.push(D,R,R,C,C,D)}}else if(g!==void 0){const T=g.array;_=g.version;for(let b=0,M=T.length/3-1;b<M;b+=3){const D=b+0,R=b+1,C=b+2;u.push(D,R,R,C,C,D)}}else return;const m=new(Ho(u)?$o:qo)(u,1);m.version=_;const p=r.get(h);p&&t.remove(p),r.set(h,m)}function d(h){const u=r.get(h);if(u){const f=h.index;f!==null&&u.version<f.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:l,getWireframeAttribute:d}}function Nu(s,t,e){let n;function i(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,f){s.drawElements(n,f,r,u*o),e.update(f,n,1)}function c(u,f,g){g!==0&&(s.drawElementsInstanced(n,f,r,u*o,g),e.update(f,n,g))}function d(u,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,n,1)}function h(u,f,g,_){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<u.length;p++)c(u[p]/o,f[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,u,0,_,0,g);let p=0;for(let T=0;T<g;T++)p+=f[T]*_[T];e.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=d,this.renderMultiDrawInstances=h}function Ou(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Bu(s,t,e){const n=new WeakMap,i=new fe;function r(o,a,l){const c=o.morphTargetInfluences,d=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=d!==void 0?d.length:0;let u=n.get(a);if(u===void 0||u.count!==h){let x=function(){U.dispose(),n.delete(a),a.removeEventListener("dispose",x)};var f=x;u!==void 0&&u.texture.dispose();const g=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],T=a.morphAttributes.normal||[],b=a.morphAttributes.color||[];let M=0;g===!0&&(M=1),_===!0&&(M=2),m===!0&&(M=3);let D=a.attributes.position.count*M,R=1;D>t.maxTextureSize&&(R=Math.ceil(D/t.maxTextureSize),D=t.maxTextureSize);const C=new Float32Array(D*R*4*h),U=new Go(C,D,R,h);U.type=fn,U.needsUpdate=!0;const S=M*4;for(let w=0;w<h;w++){const G=p[w],O=T[w],Y=b[w],j=D*R*4*w;for(let $=0;$<G.count;$++){const W=$*S;g===!0&&(i.fromBufferAttribute(G,$),C[j+W+0]=i.x,C[j+W+1]=i.y,C[j+W+2]=i.z,C[j+W+3]=0),_===!0&&(i.fromBufferAttribute(O,$),C[j+W+4]=i.x,C[j+W+5]=i.y,C[j+W+6]=i.z,C[j+W+7]=0),m===!0&&(i.fromBufferAttribute(Y,$),C[j+W+8]=i.x,C[j+W+9]=i.y,C[j+W+10]=i.z,C[j+W+11]=Y.itemSize===4?i.w:1)}}u={count:h,texture:U,size:new ee(D,R)},n.set(a,u),a.addEventListener("dispose",x)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const _=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(s,"morphTargetBaseInfluence",_),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:r}}function Fu(s,t,e,n){let i=new WeakMap;function r(l){const c=n.render.frame,d=l.geometry,h=t.get(l,d);if(i.get(h)!==c&&(t.update(h),i.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const u=l.skeleton;i.get(u)!==c&&(u.update(),i.set(u,c))}return h}function o(){i=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}const tl=new Pe,so=new Ko(1,1),el=new Go,nl=new dc,il=new jo,ro=[],ao=[],oo=new Float32Array(16),lo=new Float32Array(9),co=new Float32Array(4);function Ti(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let r=ro[i];if(r===void 0&&(r=new Float32Array(i),ro[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function ve(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function ye(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Ds(s,t){let e=ao[t];e===void 0&&(e=new Int32Array(t),ao[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function ku(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function zu(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ve(e,t))return;s.uniform2fv(this.addr,t),ye(e,t)}}function Hu(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ve(e,t))return;s.uniform3fv(this.addr,t),ye(e,t)}}function Gu(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ve(e,t))return;s.uniform4fv(this.addr,t),ye(e,t)}}function Vu(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(ve(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),ye(e,t)}else{if(ve(e,n))return;co.set(n),s.uniformMatrix2fv(this.addr,!1,co),ye(e,n)}}function Wu(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(ve(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),ye(e,t)}else{if(ve(e,n))return;lo.set(n),s.uniformMatrix3fv(this.addr,!1,lo),ye(e,n)}}function qu(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(ve(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),ye(e,t)}else{if(ve(e,n))return;oo.set(n),s.uniformMatrix4fv(this.addr,!1,oo),ye(e,n)}}function $u(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Xu(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ve(e,t))return;s.uniform2iv(this.addr,t),ye(e,t)}}function Yu(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ve(e,t))return;s.uniform3iv(this.addr,t),ye(e,t)}}function ju(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ve(e,t))return;s.uniform4iv(this.addr,t),ye(e,t)}}function Ku(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Zu(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ve(e,t))return;s.uniform2uiv(this.addr,t),ye(e,t)}}function Ju(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ve(e,t))return;s.uniform3uiv(this.addr,t),ye(e,t)}}function Qu(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ve(e,t))return;s.uniform4uiv(this.addr,t),ye(e,t)}}function tf(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(so.compareFunction=zo,r=so):r=tl,e.setTexture2D(t||r,i)}function ef(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||nl,i)}function nf(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||il,i)}function sf(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||el,i)}function rf(s){switch(s){case 5126:return ku;case 35664:return zu;case 35665:return Hu;case 35666:return Gu;case 35674:return Vu;case 35675:return Wu;case 35676:return qu;case 5124:case 35670:return $u;case 35667:case 35671:return Xu;case 35668:case 35672:return Yu;case 35669:case 35673:return ju;case 5125:return Ku;case 36294:return Zu;case 36295:return Ju;case 36296:return Qu;case 35678:case 36198:case 36298:case 36306:case 35682:return tf;case 35679:case 36299:case 36307:return ef;case 35680:case 36300:case 36308:case 36293:return nf;case 36289:case 36303:case 36311:case 36292:return sf}}function af(s,t){s.uniform1fv(this.addr,t)}function of(s,t){const e=Ti(t,this.size,2);s.uniform2fv(this.addr,e)}function lf(s,t){const e=Ti(t,this.size,3);s.uniform3fv(this.addr,e)}function cf(s,t){const e=Ti(t,this.size,4);s.uniform4fv(this.addr,e)}function df(s,t){const e=Ti(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function hf(s,t){const e=Ti(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function uf(s,t){const e=Ti(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function ff(s,t){s.uniform1iv(this.addr,t)}function pf(s,t){s.uniform2iv(this.addr,t)}function mf(s,t){s.uniform3iv(this.addr,t)}function gf(s,t){s.uniform4iv(this.addr,t)}function _f(s,t){s.uniform1uiv(this.addr,t)}function xf(s,t){s.uniform2uiv(this.addr,t)}function vf(s,t){s.uniform3uiv(this.addr,t)}function yf(s,t){s.uniform4uiv(this.addr,t)}function Mf(s,t,e){const n=this.cache,i=t.length,r=Ds(e,i);ve(n,r)||(s.uniform1iv(this.addr,r),ye(n,r));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||tl,r[o])}function Sf(s,t,e){const n=this.cache,i=t.length,r=Ds(e,i);ve(n,r)||(s.uniform1iv(this.addr,r),ye(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||nl,r[o])}function bf(s,t,e){const n=this.cache,i=t.length,r=Ds(e,i);ve(n,r)||(s.uniform1iv(this.addr,r),ye(n,r));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||il,r[o])}function Ef(s,t,e){const n=this.cache,i=t.length,r=Ds(e,i);ve(n,r)||(s.uniform1iv(this.addr,r),ye(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||el,r[o])}function Tf(s){switch(s){case 5126:return af;case 35664:return of;case 35665:return lf;case 35666:return cf;case 35674:return df;case 35675:return hf;case 35676:return uf;case 5124:case 35670:return ff;case 35667:case 35671:return pf;case 35668:case 35672:return mf;case 35669:case 35673:return gf;case 5125:return _f;case 36294:return xf;case 36295:return vf;case 36296:return yf;case 35678:case 36198:case 36298:case 36306:case 35682:return Mf;case 35679:case 36299:case 36307:return Sf;case 35680:case 36300:case 36308:case 36293:return bf;case 36289:case 36303:case 36311:case 36292:return Ef}}class wf{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=rf(e.type)}}class Af{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Tf(e.type)}}class Rf{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let r=0,o=i.length;r!==o;++r){const a=i[r];a.setValue(t,e[a.id],n)}}}const fr=/(\w+)(\])?(\[|\.)?/g;function ho(s,t){s.seq.push(t),s.map[t.id]=t}function Cf(s,t,e){const n=s.name,i=n.length;for(fr.lastIndex=0;;){const r=fr.exec(n),o=fr.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){ho(e,c===void 0?new wf(a,s,t):new Af(a,s,t));break}else{let h=e.map[a];h===void 0&&(h=new Rf(a),ho(e,h)),e=h}}}class Ms{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=t.getActiveUniform(e,i),o=t.getUniformLocation(e,r.name);Cf(r,o,this)}}setValue(t,e,n,i){const r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,r=t.length;i!==r;++i){const o=t[i];o.id in e&&n.push(o)}return n}}function uo(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const Lf=37297;let Pf=0;function If(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const fo=new Ft;function Df(s){Zt._getMatrix(fo,Zt.workingColorSpace,s);const t=`mat3( ${fo.elements.map(e=>e.toFixed(4))} )`;switch(Zt.getTransfer(s)){case Es:return[t,"LinearTransferOETF"];case re:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function po(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+If(s.getShaderSource(t),o)}else return i}function Uf(s,t){const e=Df(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Nf(s,t){let e;switch(t){case Ol:e="Linear";break;case Bl:e="Reinhard";break;case Fl:e="Cineon";break;case kl:e="ACESFilmic";break;case Hl:e="AgX";break;case Gl:e="Neutral";break;case zl:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const us=new B;function Of(){Zt.getLuminanceCoefficients(us);const s=us.x.toFixed(4),t=us.y.toFixed(4),e=us.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Bf(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ni).join(`
`)}function Ff(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function kf(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(t,i),o=r.name;let a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function Ni(s){return s!==""}function mo(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function go(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const zf=/^[ \t]*#include +<([\w\d./]+)>/gm;function ta(s){return s.replace(zf,Gf)}const Hf=new Map;function Gf(s,t){let e=zt[t];if(e===void 0){const n=Hf.get(t);if(n!==void 0)e=zt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return ta(e)}const Vf=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _o(s){return s.replace(Vf,Wf)}function Wf(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function xo(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}function qf(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Ao?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===ml?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===un&&(t="SHADOWMAP_TYPE_VSM"),t}function $f(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case xi:case vi:t="ENVMAP_TYPE_CUBE";break;case Ls:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Xf(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case vi:t="ENVMAP_MODE_REFRACTION";break}return t}function Yf(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case sa:t="ENVMAP_BLENDING_MULTIPLY";break;case Ul:t="ENVMAP_BLENDING_MIX";break;case Nl:t="ENVMAP_BLENDING_ADD";break}return t}function jf(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Kf(s,t,e,n){const i=s.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=qf(e),c=$f(e),d=Xf(e),h=Yf(e),u=jf(e),f=Bf(e),g=Ff(r),_=i.createProgram();let m,p,T=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ni).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ni).join(`
`),p.length>0&&(p+=`
`)):(m=[xo(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ni).join(`
`),p=[xo(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+d:"",e.envMap?"#define "+h:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Rn?"#define TONE_MAPPING":"",e.toneMapping!==Rn?zt.tonemapping_pars_fragment:"",e.toneMapping!==Rn?Nf("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",zt.colorspace_pars_fragment,Uf("linearToOutputTexel",e.outputColorSpace),Of(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ni).join(`
`)),o=ta(o),o=mo(o,e),o=go(o,e),a=ta(a),a=mo(a,e),a=go(a,e),o=_o(o),a=_o(a),e.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===La?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===La?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const b=T+m+o,M=T+p+a,D=uo(i,i.VERTEX_SHADER,b),R=uo(i,i.FRAGMENT_SHADER,M);i.attachShader(_,D),i.attachShader(_,R),e.index0AttributeName!==void 0?i.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function C(w){if(s.debug.checkShaderErrors){const G=i.getProgramInfoLog(_).trim(),O=i.getShaderInfoLog(D).trim(),Y=i.getShaderInfoLog(R).trim();let j=!0,$=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(j=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,_,D,R);else{const W=po(i,D,"vertex"),k=po(i,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+G+`
`+W+`
`+k)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):(O===""||Y==="")&&($=!1);$&&(w.diagnostics={runnable:j,programLog:G,vertexShader:{log:O,prefix:m},fragmentShader:{log:Y,prefix:p}})}i.deleteShader(D),i.deleteShader(R),U=new Ms(i,_),S=kf(i,_)}let U;this.getUniforms=function(){return U===void 0&&C(this),U};let S;this.getAttributes=function(){return S===void 0&&C(this),S};let x=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=i.getProgramParameter(_,Lf)),x},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Pf++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=D,this.fragmentShader=R,this}let Zf=0;class Jf{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Qf(t),e.set(t,n)),n}}class Qf{constructor(t){this.id=Zf++,this.code=t,this.usedTimes=0}}function tp(s,t,e,n,i,r,o){const a=new Vo,l=new Jf,c=new Set,d=[],h=i.logarithmicDepthBuffer,u=i.vertexTextures;let f=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,x,w,G,O){const Y=G.fog,j=O.geometry,$=S.isMeshStandardMaterial?G.environment:null,W=(S.isMeshStandardMaterial?e:t).get(S.envMap||$),k=W&&W.mapping===Ls?W.image.height:null,it=g[S.type];S.precision!==null&&(f=i.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));const st=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,ft=st!==void 0?st.length:0;let Lt=0;j.morphAttributes.position!==void 0&&(Lt=1),j.morphAttributes.normal!==void 0&&(Lt=2),j.morphAttributes.color!==void 0&&(Lt=3);let Nt,X,tt,pt;if(it){const ne=tn[it];Nt=ne.vertexShader,X=ne.fragmentShader}else Nt=S.vertexShader,X=S.fragmentShader,l.update(S),tt=l.getVertexShaderID(S),pt=l.getFragmentShaderID(S);const rt=s.getRenderTarget(),Mt=s.state.buffers.depth.getReversed(),Gt=O.isInstancedMesh===!0,Et=O.isBatchedMesh===!0,jt=!!S.map,Vt=!!S.matcap,Ot=!!W,A=!!S.aoMap,ae=!!S.lightMap,Ut=!!S.bumpMap,Rt=!!S.normalMap,dt=!!S.displacementMap,Ht=!!S.emissiveMap,yt=!!S.metalnessMap,E=!!S.roughnessMap,v=S.anisotropy>0,F=S.clearcoat>0,Z=S.dispersion>0,Q=S.iridescence>0,K=S.sheen>0,St=S.transmission>0,ct=v&&!!S.anisotropyMap,gt=F&&!!S.clearcoatMap,Xt=F&&!!S.clearcoatNormalMap,nt=F&&!!S.clearcoatRoughnessMap,_t=Q&&!!S.iridescenceMap,Ct=Q&&!!S.iridescenceThicknessMap,Pt=K&&!!S.sheenColorMap,xt=K&&!!S.sheenRoughnessMap,$t=!!S.specularMap,kt=!!S.specularColorMap,oe=!!S.specularIntensityMap,P=St&&!!S.transmissionMap,ot=St&&!!S.thicknessMap,q=!!S.gradientMap,J=!!S.alphaMap,ut=S.alphaTest>0,ht=!!S.alphaHash,Bt=!!S.extensions;let de=Rn;S.toneMapped&&(rt===null||rt.isXRRenderTarget===!0)&&(de=s.toneMapping);const Te={shaderID:it,shaderType:S.type,shaderName:S.name,vertexShader:Nt,fragmentShader:X,defines:S.defines,customVertexShaderID:tt,customFragmentShaderID:pt,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:Et,batchingColor:Et&&O._colorsTexture!==null,instancing:Gt,instancingColor:Gt&&O.instanceColor!==null,instancingMorph:Gt&&O.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:rt===null?s.outputColorSpace:rt.isXRRenderTarget===!0?rt.texture.colorSpace:Si,alphaToCoverage:!!S.alphaToCoverage,map:jt,matcap:Vt,envMap:Ot,envMapMode:Ot&&W.mapping,envMapCubeUVHeight:k,aoMap:A,lightMap:ae,bumpMap:Ut,normalMap:Rt,displacementMap:u&&dt,emissiveMap:Ht,normalMapObjectSpace:Rt&&S.normalMapType===$l,normalMapTangentSpace:Rt&&S.normalMapType===ko,metalnessMap:yt,roughnessMap:E,anisotropy:v,anisotropyMap:ct,clearcoat:F,clearcoatMap:gt,clearcoatNormalMap:Xt,clearcoatRoughnessMap:nt,dispersion:Z,iridescence:Q,iridescenceMap:_t,iridescenceThicknessMap:Ct,sheen:K,sheenColorMap:Pt,sheenRoughnessMap:xt,specularMap:$t,specularColorMap:kt,specularIntensityMap:oe,transmission:St,transmissionMap:P,thicknessMap:ot,gradientMap:q,opaque:S.transparent===!1&&S.blending===pi&&S.alphaToCoverage===!1,alphaMap:J,alphaTest:ut,alphaHash:ht,combine:S.combine,mapUv:jt&&_(S.map.channel),aoMapUv:A&&_(S.aoMap.channel),lightMapUv:ae&&_(S.lightMap.channel),bumpMapUv:Ut&&_(S.bumpMap.channel),normalMapUv:Rt&&_(S.normalMap.channel),displacementMapUv:dt&&_(S.displacementMap.channel),emissiveMapUv:Ht&&_(S.emissiveMap.channel),metalnessMapUv:yt&&_(S.metalnessMap.channel),roughnessMapUv:E&&_(S.roughnessMap.channel),anisotropyMapUv:ct&&_(S.anisotropyMap.channel),clearcoatMapUv:gt&&_(S.clearcoatMap.channel),clearcoatNormalMapUv:Xt&&_(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:nt&&_(S.clearcoatRoughnessMap.channel),iridescenceMapUv:_t&&_(S.iridescenceMap.channel),iridescenceThicknessMapUv:Ct&&_(S.iridescenceThicknessMap.channel),sheenColorMapUv:Pt&&_(S.sheenColorMap.channel),sheenRoughnessMapUv:xt&&_(S.sheenRoughnessMap.channel),specularMapUv:$t&&_(S.specularMap.channel),specularColorMapUv:kt&&_(S.specularColorMap.channel),specularIntensityMapUv:oe&&_(S.specularIntensityMap.channel),transmissionMapUv:P&&_(S.transmissionMap.channel),thicknessMapUv:ot&&_(S.thicknessMap.channel),alphaMapUv:J&&_(S.alphaMap.channel),vertexTangents:!!j.attributes.tangent&&(Rt||v),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!j.attributes.uv&&(jt||J),fog:!!Y,useFog:S.fog===!0,fogExp2:!!Y&&Y.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:Mt,skinning:O.isSkinnedMesh===!0,morphTargets:j.morphAttributes.position!==void 0,morphNormals:j.morphAttributes.normal!==void 0,morphColors:j.morphAttributes.color!==void 0,morphTargetsCount:ft,morphTextureStride:Lt,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:s.shadowMap.enabled&&w.length>0,shadowMapType:s.shadowMap.type,toneMapping:de,decodeVideoTexture:jt&&S.map.isVideoTexture===!0&&Zt.getTransfer(S.map.colorSpace)===re,decodeVideoTextureEmissive:Ht&&S.emissiveMap.isVideoTexture===!0&&Zt.getTransfer(S.emissiveMap.colorSpace)===re,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===en,flipSided:S.side===Ue,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Bt&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Bt&&S.extensions.multiDraw===!0||Et)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Te.vertexUv1s=c.has(1),Te.vertexUv2s=c.has(2),Te.vertexUv3s=c.has(3),c.clear(),Te}function p(S){const x=[];if(S.shaderID?x.push(S.shaderID):(x.push(S.customVertexShaderID),x.push(S.customFragmentShaderID)),S.defines!==void 0)for(const w in S.defines)x.push(w),x.push(S.defines[w]);return S.isRawShaderMaterial===!1&&(T(x,S),b(x,S),x.push(s.outputColorSpace)),x.push(S.customProgramCacheKey),x.join()}function T(S,x){S.push(x.precision),S.push(x.outputColorSpace),S.push(x.envMapMode),S.push(x.envMapCubeUVHeight),S.push(x.mapUv),S.push(x.alphaMapUv),S.push(x.lightMapUv),S.push(x.aoMapUv),S.push(x.bumpMapUv),S.push(x.normalMapUv),S.push(x.displacementMapUv),S.push(x.emissiveMapUv),S.push(x.metalnessMapUv),S.push(x.roughnessMapUv),S.push(x.anisotropyMapUv),S.push(x.clearcoatMapUv),S.push(x.clearcoatNormalMapUv),S.push(x.clearcoatRoughnessMapUv),S.push(x.iridescenceMapUv),S.push(x.iridescenceThicknessMapUv),S.push(x.sheenColorMapUv),S.push(x.sheenRoughnessMapUv),S.push(x.specularMapUv),S.push(x.specularColorMapUv),S.push(x.specularIntensityMapUv),S.push(x.transmissionMapUv),S.push(x.thicknessMapUv),S.push(x.combine),S.push(x.fogExp2),S.push(x.sizeAttenuation),S.push(x.morphTargetsCount),S.push(x.morphAttributeCount),S.push(x.numDirLights),S.push(x.numPointLights),S.push(x.numSpotLights),S.push(x.numSpotLightMaps),S.push(x.numHemiLights),S.push(x.numRectAreaLights),S.push(x.numDirLightShadows),S.push(x.numPointLightShadows),S.push(x.numSpotLightShadows),S.push(x.numSpotLightShadowsWithMaps),S.push(x.numLightProbes),S.push(x.shadowMapType),S.push(x.toneMapping),S.push(x.numClippingPlanes),S.push(x.numClipIntersection),S.push(x.depthPacking)}function b(S,x){a.disableAll(),x.supportsVertexTextures&&a.enable(0),x.instancing&&a.enable(1),x.instancingColor&&a.enable(2),x.instancingMorph&&a.enable(3),x.matcap&&a.enable(4),x.envMap&&a.enable(5),x.normalMapObjectSpace&&a.enable(6),x.normalMapTangentSpace&&a.enable(7),x.clearcoat&&a.enable(8),x.iridescence&&a.enable(9),x.alphaTest&&a.enable(10),x.vertexColors&&a.enable(11),x.vertexAlphas&&a.enable(12),x.vertexUv1s&&a.enable(13),x.vertexUv2s&&a.enable(14),x.vertexUv3s&&a.enable(15),x.vertexTangents&&a.enable(16),x.anisotropy&&a.enable(17),x.alphaHash&&a.enable(18),x.batching&&a.enable(19),x.dispersion&&a.enable(20),x.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),x.fog&&a.enable(0),x.useFog&&a.enable(1),x.flatShading&&a.enable(2),x.logarithmicDepthBuffer&&a.enable(3),x.reverseDepthBuffer&&a.enable(4),x.skinning&&a.enable(5),x.morphTargets&&a.enable(6),x.morphNormals&&a.enable(7),x.morphColors&&a.enable(8),x.premultipliedAlpha&&a.enable(9),x.shadowMapEnabled&&a.enable(10),x.doubleSided&&a.enable(11),x.flipSided&&a.enable(12),x.useDepthPacking&&a.enable(13),x.dithering&&a.enable(14),x.transmission&&a.enable(15),x.sheen&&a.enable(16),x.opaque&&a.enable(17),x.pointsUvs&&a.enable(18),x.decodeVideoTexture&&a.enable(19),x.decodeVideoTextureEmissive&&a.enable(20),x.alphaToCoverage&&a.enable(21),S.push(a.mask)}function M(S){const x=g[S.type];let w;if(x){const G=tn[x];w=Ec.clone(G.uniforms)}else w=S.uniforms;return w}function D(S,x){let w;for(let G=0,O=d.length;G<O;G++){const Y=d[G];if(Y.cacheKey===x){w=Y,++w.usedTimes;break}}return w===void 0&&(w=new Kf(s,x,S,r),d.push(w)),w}function R(S){if(--S.usedTimes===0){const x=d.indexOf(S);d[x]=d[d.length-1],d.pop(),S.destroy()}}function C(S){l.remove(S)}function U(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:M,acquireProgram:D,releaseProgram:R,releaseShaderCache:C,programs:d,dispose:U}}function ep(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function np(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function vo(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function yo(){const s=[];let t=0;const e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(h,u,f,g,_,m){let p=s[t];return p===void 0?(p={id:h.id,object:h,geometry:u,material:f,groupOrder:g,renderOrder:h.renderOrder,z:_,group:m},s[t]=p):(p.id=h.id,p.object=h,p.geometry=u,p.material=f,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=_,p.group=m),t++,p}function a(h,u,f,g,_,m){const p=o(h,u,f,g,_,m);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):e.push(p)}function l(h,u,f,g,_,m){const p=o(h,u,f,g,_,m);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):e.unshift(p)}function c(h,u){e.length>1&&e.sort(h||np),n.length>1&&n.sort(u||vo),i.length>1&&i.sort(u||vo)}function d(){for(let h=t,u=s.length;h<u;h++){const f=s[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:a,unshift:l,finish:d,sort:c}}function ip(){let s=new WeakMap;function t(n,i){const r=s.get(n);let o;return r===void 0?(o=new yo,s.set(n,[o])):i>=r.length?(o=new yo,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function sp(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new B,color:new Wt};break;case"SpotLight":e={position:new B,direction:new B,color:new Wt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new Wt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new Wt,groundColor:new Wt};break;case"RectAreaLight":e={color:new Wt,position:new B,halfWidth:new B,halfHeight:new B};break}return s[t.id]=e,e}}}function rp(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let ap=0;function op(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function lp(s){const t=new sp,e=rp(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new B);const i=new B,r=new pe,o=new pe;function a(c){let d=0,h=0,u=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let f=0,g=0,_=0,m=0,p=0,T=0,b=0,M=0,D=0,R=0,C=0;c.sort(op);for(let S=0,x=c.length;S<x;S++){const w=c[S],G=w.color,O=w.intensity,Y=w.distance,j=w.shadow&&w.shadow.map?w.shadow.map.texture:null;if(w.isAmbientLight)d+=G.r*O,h+=G.g*O,u+=G.b*O;else if(w.isLightProbe){for(let $=0;$<9;$++)n.probe[$].addScaledVector(w.sh.coefficients[$],O);C++}else if(w.isDirectionalLight){const $=t.get(w);if($.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){const W=w.shadow,k=e.get(w);k.shadowIntensity=W.intensity,k.shadowBias=W.bias,k.shadowNormalBias=W.normalBias,k.shadowRadius=W.radius,k.shadowMapSize=W.mapSize,n.directionalShadow[f]=k,n.directionalShadowMap[f]=j,n.directionalShadowMatrix[f]=w.shadow.matrix,T++}n.directional[f]=$,f++}else if(w.isSpotLight){const $=t.get(w);$.position.setFromMatrixPosition(w.matrixWorld),$.color.copy(G).multiplyScalar(O),$.distance=Y,$.coneCos=Math.cos(w.angle),$.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),$.decay=w.decay,n.spot[_]=$;const W=w.shadow;if(w.map&&(n.spotLightMap[D]=w.map,D++,W.updateMatrices(w),w.castShadow&&R++),n.spotLightMatrix[_]=W.matrix,w.castShadow){const k=e.get(w);k.shadowIntensity=W.intensity,k.shadowBias=W.bias,k.shadowNormalBias=W.normalBias,k.shadowRadius=W.radius,k.shadowMapSize=W.mapSize,n.spotShadow[_]=k,n.spotShadowMap[_]=j,M++}_++}else if(w.isRectAreaLight){const $=t.get(w);$.color.copy(G).multiplyScalar(O),$.halfWidth.set(w.width*.5,0,0),$.halfHeight.set(0,w.height*.5,0),n.rectArea[m]=$,m++}else if(w.isPointLight){const $=t.get(w);if($.color.copy(w.color).multiplyScalar(w.intensity),$.distance=w.distance,$.decay=w.decay,w.castShadow){const W=w.shadow,k=e.get(w);k.shadowIntensity=W.intensity,k.shadowBias=W.bias,k.shadowNormalBias=W.normalBias,k.shadowRadius=W.radius,k.shadowMapSize=W.mapSize,k.shadowCameraNear=W.camera.near,k.shadowCameraFar=W.camera.far,n.pointShadow[g]=k,n.pointShadowMap[g]=j,n.pointShadowMatrix[g]=w.shadow.matrix,b++}n.point[g]=$,g++}else if(w.isHemisphereLight){const $=t.get(w);$.skyColor.copy(w.color).multiplyScalar(O),$.groundColor.copy(w.groundColor).multiplyScalar(O),n.hemi[p]=$,p++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=at.LTC_FLOAT_1,n.rectAreaLTC2=at.LTC_FLOAT_2):(n.rectAreaLTC1=at.LTC_HALF_1,n.rectAreaLTC2=at.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=h,n.ambient[2]=u;const U=n.hash;(U.directionalLength!==f||U.pointLength!==g||U.spotLength!==_||U.rectAreaLength!==m||U.hemiLength!==p||U.numDirectionalShadows!==T||U.numPointShadows!==b||U.numSpotShadows!==M||U.numSpotMaps!==D||U.numLightProbes!==C)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=T,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=M+D-R,n.spotLightMap.length=D,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=C,U.directionalLength=f,U.pointLength=g,U.spotLength=_,U.rectAreaLength=m,U.hemiLength=p,U.numDirectionalShadows=T,U.numPointShadows=b,U.numSpotShadows=M,U.numSpotMaps=D,U.numLightProbes=C,n.version=ap++)}function l(c,d){let h=0,u=0,f=0,g=0,_=0;const m=d.matrixWorldInverse;for(let p=0,T=c.length;p<T;p++){const b=c[p];if(b.isDirectionalLight){const M=n.directional[h];M.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(m),h++}else if(b.isSpotLight){const M=n.spot[f];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(m),f++}else if(b.isRectAreaLight){const M=n.rectArea[g];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(m),o.identity(),r.copy(b.matrixWorld),r.premultiply(m),o.extractRotation(r),M.halfWidth.set(b.width*.5,0,0),M.halfHeight.set(0,b.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),g++}else if(b.isPointLight){const M=n.point[u];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(m),u++}else if(b.isHemisphereLight){const M=n.hemi[_];M.direction.setFromMatrixPosition(b.matrixWorld),M.direction.transformDirection(m),_++}}}return{setup:a,setupView:l,state:n}}function Mo(s){const t=new lp(s),e=[],n=[];function i(d){c.camera=d,e.length=0,n.length=0}function r(d){e.push(d)}function o(d){n.push(d)}function a(){t.setup(e)}function l(d){t.setupView(e,d)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function cp(s){let t=new WeakMap;function e(i,r=0){const o=t.get(i);let a;return o===void 0?(a=new Mo(s),t.set(i,[a])):r>=o.length?(a=new Mo(s),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const dp=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,hp=`uniform sampler2D shadow_pass;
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
}`;function up(s,t,e){let n=new pa;const i=new ee,r=new ee,o=new fe,a=new Uc({depthPacking:ql}),l=new Nc,c={},d=e.maxTextureSize,h={[Cn]:Ue,[Ue]:Cn,[en]:en},u=new Ln({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ee},radius:{value:4}},vertexShader:dp,fragmentShader:hp}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const g=new vn;g.setAttribute("position",new sn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new se(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ao;let p=this.type;this.render=function(R,C,U){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||R.length===0)return;const S=s.getRenderTarget(),x=s.getActiveCubeFace(),w=s.getActiveMipmapLevel(),G=s.state;G.setBlending(An),G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);const O=p!==un&&this.type===un,Y=p===un&&this.type!==un;for(let j=0,$=R.length;j<$;j++){const W=R[j],k=W.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",W,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;i.copy(k.mapSize);const it=k.getFrameExtents();if(i.multiply(it),r.copy(k.mapSize),(i.x>d||i.y>d)&&(i.x>d&&(r.x=Math.floor(d/it.x),i.x=r.x*it.x,k.mapSize.x=r.x),i.y>d&&(r.y=Math.floor(d/it.y),i.y=r.y*it.y,k.mapSize.y=r.y)),k.map===null||O===!0||Y===!0){const ft=this.type!==un?{minFilter:ke,magFilter:ke}:{};k.map!==null&&k.map.dispose(),k.map=new Yn(i.x,i.y,ft),k.map.texture.name=W.name+".shadowMap",k.camera.updateProjectionMatrix()}s.setRenderTarget(k.map),s.clear();const st=k.getViewportCount();for(let ft=0;ft<st;ft++){const Lt=k.getViewport(ft);o.set(r.x*Lt.x,r.y*Lt.y,r.x*Lt.z,r.y*Lt.w),G.viewport(o),k.updateMatrices(W,ft),n=k.getFrustum(),M(C,U,k.camera,W,this.type)}k.isPointLightShadow!==!0&&this.type===un&&T(k,U),k.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(S,x,w)};function T(R,C){const U=t.update(_);u.defines.VSM_SAMPLES!==R.blurSamples&&(u.defines.VSM_SAMPLES=R.blurSamples,f.defines.VSM_SAMPLES=R.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new Yn(i.x,i.y)),u.uniforms.shadow_pass.value=R.map.texture,u.uniforms.resolution.value=R.mapSize,u.uniforms.radius.value=R.radius,s.setRenderTarget(R.mapPass),s.clear(),s.renderBufferDirect(C,null,U,u,_,null),f.uniforms.shadow_pass.value=R.mapPass.texture,f.uniforms.resolution.value=R.mapSize,f.uniforms.radius.value=R.radius,s.setRenderTarget(R.map),s.clear(),s.renderBufferDirect(C,null,U,f,_,null)}function b(R,C,U,S){let x=null;const w=U.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(w!==void 0)x=w;else if(x=U.isPointLight===!0?l:a,s.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){const G=x.uuid,O=C.uuid;let Y=c[G];Y===void 0&&(Y={},c[G]=Y);let j=Y[O];j===void 0&&(j=x.clone(),Y[O]=j,C.addEventListener("dispose",D)),x=j}if(x.visible=C.visible,x.wireframe=C.wireframe,S===un?x.side=C.shadowSide!==null?C.shadowSide:C.side:x.side=C.shadowSide!==null?C.shadowSide:h[C.side],x.alphaMap=C.alphaMap,x.alphaTest=C.alphaTest,x.map=C.map,x.clipShadows=C.clipShadows,x.clippingPlanes=C.clippingPlanes,x.clipIntersection=C.clipIntersection,x.displacementMap=C.displacementMap,x.displacementScale=C.displacementScale,x.displacementBias=C.displacementBias,x.wireframeLinewidth=C.wireframeLinewidth,x.linewidth=C.linewidth,U.isPointLight===!0&&x.isMeshDistanceMaterial===!0){const G=s.properties.get(x);G.light=U}return x}function M(R,C,U,S,x){if(R.visible===!1)return;if(R.layers.test(C.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&x===un)&&(!R.frustumCulled||n.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,R.matrixWorld);const O=t.update(R),Y=R.material;if(Array.isArray(Y)){const j=O.groups;for(let $=0,W=j.length;$<W;$++){const k=j[$],it=Y[k.materialIndex];if(it&&it.visible){const st=b(R,it,S,x);R.onBeforeShadow(s,R,C,U,O,st,k),s.renderBufferDirect(U,null,O,st,R,k),R.onAfterShadow(s,R,C,U,O,st,k)}}}else if(Y.visible){const j=b(R,Y,S,x);R.onBeforeShadow(s,R,C,U,O,j,null),s.renderBufferDirect(U,null,O,j,R,null),R.onAfterShadow(s,R,C,U,O,j,null)}}const G=R.children;for(let O=0,Y=G.length;O<Y;O++)M(G[O],C,U,S,x)}function D(R){R.target.removeEventListener("dispose",D);for(const U in c){const S=c[U],x=R.target.uuid;x in S&&(S[x].dispose(),delete S[x])}}}const fp={[gr]:_r,[xr]:Mr,[vr]:Sr,[_i]:yr,[_r]:gr,[Mr]:xr,[Sr]:vr,[yr]:_i};function pp(s,t){function e(){let P=!1;const ot=new fe;let q=null;const J=new fe(0,0,0,0);return{setMask:function(ut){q!==ut&&!P&&(s.colorMask(ut,ut,ut,ut),q=ut)},setLocked:function(ut){P=ut},setClear:function(ut,ht,Bt,de,Te){Te===!0&&(ut*=de,ht*=de,Bt*=de),ot.set(ut,ht,Bt,de),J.equals(ot)===!1&&(s.clearColor(ut,ht,Bt,de),J.copy(ot))},reset:function(){P=!1,q=null,J.set(-1,0,0,0)}}}function n(){let P=!1,ot=!1,q=null,J=null,ut=null;return{setReversed:function(ht){if(ot!==ht){const Bt=t.get("EXT_clip_control");ot?Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.ZERO_TO_ONE_EXT):Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.NEGATIVE_ONE_TO_ONE_EXT);const de=ut;ut=null,this.setClear(de)}ot=ht},getReversed:function(){return ot},setTest:function(ht){ht?rt(s.DEPTH_TEST):Mt(s.DEPTH_TEST)},setMask:function(ht){q!==ht&&!P&&(s.depthMask(ht),q=ht)},setFunc:function(ht){if(ot&&(ht=fp[ht]),J!==ht){switch(ht){case gr:s.depthFunc(s.NEVER);break;case _r:s.depthFunc(s.ALWAYS);break;case xr:s.depthFunc(s.LESS);break;case _i:s.depthFunc(s.LEQUAL);break;case vr:s.depthFunc(s.EQUAL);break;case yr:s.depthFunc(s.GEQUAL);break;case Mr:s.depthFunc(s.GREATER);break;case Sr:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}J=ht}},setLocked:function(ht){P=ht},setClear:function(ht){ut!==ht&&(ot&&(ht=1-ht),s.clearDepth(ht),ut=ht)},reset:function(){P=!1,q=null,J=null,ut=null,ot=!1}}}function i(){let P=!1,ot=null,q=null,J=null,ut=null,ht=null,Bt=null,de=null,Te=null;return{setTest:function(ne){P||(ne?rt(s.STENCIL_TEST):Mt(s.STENCIL_TEST))},setMask:function(ne){ot!==ne&&!P&&(s.stencilMask(ne),ot=ne)},setFunc:function(ne,qe,an){(q!==ne||J!==qe||ut!==an)&&(s.stencilFunc(ne,qe,an),q=ne,J=qe,ut=an)},setOp:function(ne,qe,an){(ht!==ne||Bt!==qe||de!==an)&&(s.stencilOp(ne,qe,an),ht=ne,Bt=qe,de=an)},setLocked:function(ne){P=ne},setClear:function(ne){Te!==ne&&(s.clearStencil(ne),Te=ne)},reset:function(){P=!1,ot=null,q=null,J=null,ut=null,ht=null,Bt=null,de=null,Te=null}}}const r=new e,o=new n,a=new i,l=new WeakMap,c=new WeakMap;let d={},h={},u=new WeakMap,f=[],g=null,_=!1,m=null,p=null,T=null,b=null,M=null,D=null,R=null,C=new Wt(0,0,0),U=0,S=!1,x=null,w=null,G=null,O=null,Y=null;const j=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let $=!1,W=0;const k=s.getParameter(s.VERSION);k.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(k)[1]),$=W>=1):k.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),$=W>=2);let it=null,st={};const ft=s.getParameter(s.SCISSOR_BOX),Lt=s.getParameter(s.VIEWPORT),Nt=new fe().fromArray(ft),X=new fe().fromArray(Lt);function tt(P,ot,q,J){const ut=new Uint8Array(4),ht=s.createTexture();s.bindTexture(P,ht),s.texParameteri(P,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(P,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Bt=0;Bt<q;Bt++)P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY?s.texImage3D(ot,0,s.RGBA,1,1,J,0,s.RGBA,s.UNSIGNED_BYTE,ut):s.texImage2D(ot+Bt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ut);return ht}const pt={};pt[s.TEXTURE_2D]=tt(s.TEXTURE_2D,s.TEXTURE_2D,1),pt[s.TEXTURE_CUBE_MAP]=tt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),pt[s.TEXTURE_2D_ARRAY]=tt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),pt[s.TEXTURE_3D]=tt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),rt(s.DEPTH_TEST),o.setFunc(_i),Ut(!1),Rt(Ea),rt(s.CULL_FACE),A(An);function rt(P){d[P]!==!0&&(s.enable(P),d[P]=!0)}function Mt(P){d[P]!==!1&&(s.disable(P),d[P]=!1)}function Gt(P,ot){return h[P]!==ot?(s.bindFramebuffer(P,ot),h[P]=ot,P===s.DRAW_FRAMEBUFFER&&(h[s.FRAMEBUFFER]=ot),P===s.FRAMEBUFFER&&(h[s.DRAW_FRAMEBUFFER]=ot),!0):!1}function Et(P,ot){let q=f,J=!1;if(P){q=u.get(ot),q===void 0&&(q=[],u.set(ot,q));const ut=P.textures;if(q.length!==ut.length||q[0]!==s.COLOR_ATTACHMENT0){for(let ht=0,Bt=ut.length;ht<Bt;ht++)q[ht]=s.COLOR_ATTACHMENT0+ht;q.length=ut.length,J=!0}}else q[0]!==s.BACK&&(q[0]=s.BACK,J=!0);J&&s.drawBuffers(q)}function jt(P){return g!==P?(s.useProgram(P),g=P,!0):!1}const Vt={[Gn]:s.FUNC_ADD,[_l]:s.FUNC_SUBTRACT,[xl]:s.FUNC_REVERSE_SUBTRACT};Vt[vl]=s.MIN,Vt[yl]=s.MAX;const Ot={[Ml]:s.ZERO,[Sl]:s.ONE,[bl]:s.SRC_COLOR,[pr]:s.SRC_ALPHA,[Cl]:s.SRC_ALPHA_SATURATE,[Al]:s.DST_COLOR,[Tl]:s.DST_ALPHA,[El]:s.ONE_MINUS_SRC_COLOR,[mr]:s.ONE_MINUS_SRC_ALPHA,[Rl]:s.ONE_MINUS_DST_COLOR,[wl]:s.ONE_MINUS_DST_ALPHA,[Ll]:s.CONSTANT_COLOR,[Pl]:s.ONE_MINUS_CONSTANT_COLOR,[Il]:s.CONSTANT_ALPHA,[Dl]:s.ONE_MINUS_CONSTANT_ALPHA};function A(P,ot,q,J,ut,ht,Bt,de,Te,ne){if(P===An){_===!0&&(Mt(s.BLEND),_=!1);return}if(_===!1&&(rt(s.BLEND),_=!0),P!==gl){if(P!==m||ne!==S){if((p!==Gn||M!==Gn)&&(s.blendEquation(s.FUNC_ADD),p=Gn,M=Gn),ne)switch(P){case pi:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ta:s.blendFunc(s.ONE,s.ONE);break;case wa:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Aa:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}else switch(P){case pi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ta:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case wa:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Aa:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}T=null,b=null,D=null,R=null,C.set(0,0,0),U=0,m=P,S=ne}return}ut=ut||ot,ht=ht||q,Bt=Bt||J,(ot!==p||ut!==M)&&(s.blendEquationSeparate(Vt[ot],Vt[ut]),p=ot,M=ut),(q!==T||J!==b||ht!==D||Bt!==R)&&(s.blendFuncSeparate(Ot[q],Ot[J],Ot[ht],Ot[Bt]),T=q,b=J,D=ht,R=Bt),(de.equals(C)===!1||Te!==U)&&(s.blendColor(de.r,de.g,de.b,Te),C.copy(de),U=Te),m=P,S=!1}function ae(P,ot){P.side===en?Mt(s.CULL_FACE):rt(s.CULL_FACE);let q=P.side===Ue;ot&&(q=!q),Ut(q),P.blending===pi&&P.transparent===!1?A(An):A(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),o.setFunc(P.depthFunc),o.setTest(P.depthTest),o.setMask(P.depthWrite),r.setMask(P.colorWrite);const J=P.stencilWrite;a.setTest(J),J&&(a.setMask(P.stencilWriteMask),a.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),a.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),Ht(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?rt(s.SAMPLE_ALPHA_TO_COVERAGE):Mt(s.SAMPLE_ALPHA_TO_COVERAGE)}function Ut(P){x!==P&&(P?s.frontFace(s.CW):s.frontFace(s.CCW),x=P)}function Rt(P){P!==fl?(rt(s.CULL_FACE),P!==w&&(P===Ea?s.cullFace(s.BACK):P===pl?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Mt(s.CULL_FACE),w=P}function dt(P){P!==G&&($&&s.lineWidth(P),G=P)}function Ht(P,ot,q){P?(rt(s.POLYGON_OFFSET_FILL),(O!==ot||Y!==q)&&(s.polygonOffset(ot,q),O=ot,Y=q)):Mt(s.POLYGON_OFFSET_FILL)}function yt(P){P?rt(s.SCISSOR_TEST):Mt(s.SCISSOR_TEST)}function E(P){P===void 0&&(P=s.TEXTURE0+j-1),it!==P&&(s.activeTexture(P),it=P)}function v(P,ot,q){q===void 0&&(it===null?q=s.TEXTURE0+j-1:q=it);let J=st[q];J===void 0&&(J={type:void 0,texture:void 0},st[q]=J),(J.type!==P||J.texture!==ot)&&(it!==q&&(s.activeTexture(q),it=q),s.bindTexture(P,ot||pt[P]),J.type=P,J.texture=ot)}function F(){const P=st[it];P!==void 0&&P.type!==void 0&&(s.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function Z(){try{s.compressedTexImage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Q(){try{s.compressedTexImage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function K(){try{s.texSubImage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function St(){try{s.texSubImage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function ct(){try{s.compressedTexSubImage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function gt(){try{s.compressedTexSubImage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Xt(){try{s.texStorage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function nt(){try{s.texStorage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function _t(){try{s.texImage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Ct(){try{s.texImage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Pt(P){Nt.equals(P)===!1&&(s.scissor(P.x,P.y,P.z,P.w),Nt.copy(P))}function xt(P){X.equals(P)===!1&&(s.viewport(P.x,P.y,P.z,P.w),X.copy(P))}function $t(P,ot){let q=c.get(ot);q===void 0&&(q=new WeakMap,c.set(ot,q));let J=q.get(P);J===void 0&&(J=s.getUniformBlockIndex(ot,P.name),q.set(P,J))}function kt(P,ot){const J=c.get(ot).get(P);l.get(ot)!==J&&(s.uniformBlockBinding(ot,J,P.__bindingPointIndex),l.set(ot,J))}function oe(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),d={},it=null,st={},h={},u=new WeakMap,f=[],g=null,_=!1,m=null,p=null,T=null,b=null,M=null,D=null,R=null,C=new Wt(0,0,0),U=0,S=!1,x=null,w=null,G=null,O=null,Y=null,Nt.set(0,0,s.canvas.width,s.canvas.height),X.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:rt,disable:Mt,bindFramebuffer:Gt,drawBuffers:Et,useProgram:jt,setBlending:A,setMaterial:ae,setFlipSided:Ut,setCullFace:Rt,setLineWidth:dt,setPolygonOffset:Ht,setScissorTest:yt,activeTexture:E,bindTexture:v,unbindTexture:F,compressedTexImage2D:Z,compressedTexImage3D:Q,texImage2D:_t,texImage3D:Ct,updateUBOMapping:$t,uniformBlockBinding:kt,texStorage2D:Xt,texStorage3D:nt,texSubImage2D:K,texSubImage3D:St,compressedTexSubImage2D:ct,compressedTexSubImage3D:gt,scissor:Pt,viewport:xt,reset:oe}}function mp(s,t,e,n,i,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ee,d=new WeakMap;let h;const u=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,v){return f?new OffscreenCanvas(E,v):ws("canvas")}function _(E,v,F){let Z=1;const Q=yt(E);if((Q.width>F||Q.height>F)&&(Z=F/Math.max(Q.width,Q.height)),Z<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){const K=Math.floor(Z*Q.width),St=Math.floor(Z*Q.height);h===void 0&&(h=g(K,St));const ct=v?g(K,St):h;return ct.width=K,ct.height=St,ct.getContext("2d").drawImage(E,0,0,K,St),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+K+"x"+St+")."),ct}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),E;return E}function m(E){return E.generateMipmaps}function p(E){s.generateMipmap(E)}function T(E){return E.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?s.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function b(E,v,F,Z,Q=!1){if(E!==null){if(s[E]!==void 0)return s[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let K=v;if(v===s.RED&&(F===s.FLOAT&&(K=s.R32F),F===s.HALF_FLOAT&&(K=s.R16F),F===s.UNSIGNED_BYTE&&(K=s.R8)),v===s.RED_INTEGER&&(F===s.UNSIGNED_BYTE&&(K=s.R8UI),F===s.UNSIGNED_SHORT&&(K=s.R16UI),F===s.UNSIGNED_INT&&(K=s.R32UI),F===s.BYTE&&(K=s.R8I),F===s.SHORT&&(K=s.R16I),F===s.INT&&(K=s.R32I)),v===s.RG&&(F===s.FLOAT&&(K=s.RG32F),F===s.HALF_FLOAT&&(K=s.RG16F),F===s.UNSIGNED_BYTE&&(K=s.RG8)),v===s.RG_INTEGER&&(F===s.UNSIGNED_BYTE&&(K=s.RG8UI),F===s.UNSIGNED_SHORT&&(K=s.RG16UI),F===s.UNSIGNED_INT&&(K=s.RG32UI),F===s.BYTE&&(K=s.RG8I),F===s.SHORT&&(K=s.RG16I),F===s.INT&&(K=s.RG32I)),v===s.RGB_INTEGER&&(F===s.UNSIGNED_BYTE&&(K=s.RGB8UI),F===s.UNSIGNED_SHORT&&(K=s.RGB16UI),F===s.UNSIGNED_INT&&(K=s.RGB32UI),F===s.BYTE&&(K=s.RGB8I),F===s.SHORT&&(K=s.RGB16I),F===s.INT&&(K=s.RGB32I)),v===s.RGBA_INTEGER&&(F===s.UNSIGNED_BYTE&&(K=s.RGBA8UI),F===s.UNSIGNED_SHORT&&(K=s.RGBA16UI),F===s.UNSIGNED_INT&&(K=s.RGBA32UI),F===s.BYTE&&(K=s.RGBA8I),F===s.SHORT&&(K=s.RGBA16I),F===s.INT&&(K=s.RGBA32I)),v===s.RGB&&F===s.UNSIGNED_INT_5_9_9_9_REV&&(K=s.RGB9_E5),v===s.RGBA){const St=Q?Es:Zt.getTransfer(Z);F===s.FLOAT&&(K=s.RGBA32F),F===s.HALF_FLOAT&&(K=s.RGBA16F),F===s.UNSIGNED_BYTE&&(K=St===re?s.SRGB8_ALPHA8:s.RGBA8),F===s.UNSIGNED_SHORT_4_4_4_4&&(K=s.RGBA4),F===s.UNSIGNED_SHORT_5_5_5_1&&(K=s.RGB5_A1)}return(K===s.R16F||K===s.R32F||K===s.RG16F||K===s.RG32F||K===s.RGBA16F||K===s.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function M(E,v){let F;return E?v===null||v===Xn||v===yi?F=s.DEPTH24_STENCIL8:v===fn?F=s.DEPTH32F_STENCIL8:v===Fi&&(F=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Xn||v===yi?F=s.DEPTH_COMPONENT24:v===fn?F=s.DEPTH_COMPONENT32F:v===Fi&&(F=s.DEPTH_COMPONENT16),F}function D(E,v){return m(E)===!0||E.isFramebufferTexture&&E.minFilter!==ke&&E.minFilter!==nn?Math.log2(Math.max(v.width,v.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?v.mipmaps.length:1}function R(E){const v=E.target;v.removeEventListener("dispose",R),U(v),v.isVideoTexture&&d.delete(v)}function C(E){const v=E.target;v.removeEventListener("dispose",C),x(v)}function U(E){const v=n.get(E);if(v.__webglInit===void 0)return;const F=E.source,Z=u.get(F);if(Z){const Q=Z[v.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&S(E),Object.keys(Z).length===0&&u.delete(F)}n.remove(E)}function S(E){const v=n.get(E);s.deleteTexture(v.__webglTexture);const F=E.source,Z=u.get(F);delete Z[v.__cacheKey],o.memory.textures--}function x(E){const v=n.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),n.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(v.__webglFramebuffer[Z]))for(let Q=0;Q<v.__webglFramebuffer[Z].length;Q++)s.deleteFramebuffer(v.__webglFramebuffer[Z][Q]);else s.deleteFramebuffer(v.__webglFramebuffer[Z]);v.__webglDepthbuffer&&s.deleteRenderbuffer(v.__webglDepthbuffer[Z])}else{if(Array.isArray(v.__webglFramebuffer))for(let Z=0;Z<v.__webglFramebuffer.length;Z++)s.deleteFramebuffer(v.__webglFramebuffer[Z]);else s.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&s.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&s.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let Z=0;Z<v.__webglColorRenderbuffer.length;Z++)v.__webglColorRenderbuffer[Z]&&s.deleteRenderbuffer(v.__webglColorRenderbuffer[Z]);v.__webglDepthRenderbuffer&&s.deleteRenderbuffer(v.__webglDepthRenderbuffer)}const F=E.textures;for(let Z=0,Q=F.length;Z<Q;Z++){const K=n.get(F[Z]);K.__webglTexture&&(s.deleteTexture(K.__webglTexture),o.memory.textures--),n.remove(F[Z])}n.remove(E)}let w=0;function G(){w=0}function O(){const E=w;return E>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+i.maxTextures),w+=1,E}function Y(E){const v=[];return v.push(E.wrapS),v.push(E.wrapT),v.push(E.wrapR||0),v.push(E.magFilter),v.push(E.minFilter),v.push(E.anisotropy),v.push(E.internalFormat),v.push(E.format),v.push(E.type),v.push(E.generateMipmaps),v.push(E.premultiplyAlpha),v.push(E.flipY),v.push(E.unpackAlignment),v.push(E.colorSpace),v.join()}function j(E,v){const F=n.get(E);if(E.isVideoTexture&&dt(E),E.isRenderTargetTexture===!1&&E.version>0&&F.__version!==E.version){const Z=E.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(F,E,v);return}}e.bindTexture(s.TEXTURE_2D,F.__webglTexture,s.TEXTURE0+v)}function $(E,v){const F=n.get(E);if(E.version>0&&F.__version!==E.version){X(F,E,v);return}e.bindTexture(s.TEXTURE_2D_ARRAY,F.__webglTexture,s.TEXTURE0+v)}function W(E,v){const F=n.get(E);if(E.version>0&&F.__version!==E.version){X(F,E,v);return}e.bindTexture(s.TEXTURE_3D,F.__webglTexture,s.TEXTURE0+v)}function k(E,v){const F=n.get(E);if(E.version>0&&F.__version!==E.version){tt(F,E,v);return}e.bindTexture(s.TEXTURE_CUBE_MAP,F.__webglTexture,s.TEXTURE0+v)}const it={[Tr]:s.REPEAT,[Wn]:s.CLAMP_TO_EDGE,[wr]:s.MIRRORED_REPEAT},st={[ke]:s.NEAREST,[Vl]:s.NEAREST_MIPMAP_NEAREST,[$i]:s.NEAREST_MIPMAP_LINEAR,[nn]:s.LINEAR,[Bs]:s.LINEAR_MIPMAP_NEAREST,[qn]:s.LINEAR_MIPMAP_LINEAR},ft={[Xl]:s.NEVER,[Ql]:s.ALWAYS,[Yl]:s.LESS,[zo]:s.LEQUAL,[jl]:s.EQUAL,[Jl]:s.GEQUAL,[Kl]:s.GREATER,[Zl]:s.NOTEQUAL};function Lt(E,v){if(v.type===fn&&t.has("OES_texture_float_linear")===!1&&(v.magFilter===nn||v.magFilter===Bs||v.magFilter===$i||v.magFilter===qn||v.minFilter===nn||v.minFilter===Bs||v.minFilter===$i||v.minFilter===qn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(E,s.TEXTURE_WRAP_S,it[v.wrapS]),s.texParameteri(E,s.TEXTURE_WRAP_T,it[v.wrapT]),(E===s.TEXTURE_3D||E===s.TEXTURE_2D_ARRAY)&&s.texParameteri(E,s.TEXTURE_WRAP_R,it[v.wrapR]),s.texParameteri(E,s.TEXTURE_MAG_FILTER,st[v.magFilter]),s.texParameteri(E,s.TEXTURE_MIN_FILTER,st[v.minFilter]),v.compareFunction&&(s.texParameteri(E,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(E,s.TEXTURE_COMPARE_FUNC,ft[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===ke||v.minFilter!==$i&&v.minFilter!==qn||v.type===fn&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){const F=t.get("EXT_texture_filter_anisotropic");s.texParameterf(E,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,i.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function Nt(E,v){let F=!1;E.__webglInit===void 0&&(E.__webglInit=!0,v.addEventListener("dispose",R));const Z=v.source;let Q=u.get(Z);Q===void 0&&(Q={},u.set(Z,Q));const K=Y(v);if(K!==E.__cacheKey){Q[K]===void 0&&(Q[K]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,F=!0),Q[K].usedTimes++;const St=Q[E.__cacheKey];St!==void 0&&(Q[E.__cacheKey].usedTimes--,St.usedTimes===0&&S(v)),E.__cacheKey=K,E.__webglTexture=Q[K].texture}return F}function X(E,v,F){let Z=s.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(Z=s.TEXTURE_2D_ARRAY),v.isData3DTexture&&(Z=s.TEXTURE_3D);const Q=Nt(E,v),K=v.source;e.bindTexture(Z,E.__webglTexture,s.TEXTURE0+F);const St=n.get(K);if(K.version!==St.__version||Q===!0){e.activeTexture(s.TEXTURE0+F);const ct=Zt.getPrimaries(Zt.workingColorSpace),gt=v.colorSpace===wn?null:Zt.getPrimaries(v.colorSpace),Xt=v.colorSpace===wn||ct===gt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,v.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,v.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xt);let nt=_(v.image,!1,i.maxTextureSize);nt=Ht(v,nt);const _t=r.convert(v.format,v.colorSpace),Ct=r.convert(v.type);let Pt=b(v.internalFormat,_t,Ct,v.colorSpace,v.isVideoTexture);Lt(Z,v);let xt;const $t=v.mipmaps,kt=v.isVideoTexture!==!0,oe=St.__version===void 0||Q===!0,P=K.dataReady,ot=D(v,nt);if(v.isDepthTexture)Pt=M(v.format===Mi,v.type),oe&&(kt?e.texStorage2D(s.TEXTURE_2D,1,Pt,nt.width,nt.height):e.texImage2D(s.TEXTURE_2D,0,Pt,nt.width,nt.height,0,_t,Ct,null));else if(v.isDataTexture)if($t.length>0){kt&&oe&&e.texStorage2D(s.TEXTURE_2D,ot,Pt,$t[0].width,$t[0].height);for(let q=0,J=$t.length;q<J;q++)xt=$t[q],kt?P&&e.texSubImage2D(s.TEXTURE_2D,q,0,0,xt.width,xt.height,_t,Ct,xt.data):e.texImage2D(s.TEXTURE_2D,q,Pt,xt.width,xt.height,0,_t,Ct,xt.data);v.generateMipmaps=!1}else kt?(oe&&e.texStorage2D(s.TEXTURE_2D,ot,Pt,nt.width,nt.height),P&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,nt.width,nt.height,_t,Ct,nt.data)):e.texImage2D(s.TEXTURE_2D,0,Pt,nt.width,nt.height,0,_t,Ct,nt.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){kt&&oe&&e.texStorage3D(s.TEXTURE_2D_ARRAY,ot,Pt,$t[0].width,$t[0].height,nt.depth);for(let q=0,J=$t.length;q<J;q++)if(xt=$t[q],v.format!==Je)if(_t!==null)if(kt){if(P)if(v.layerUpdates.size>0){const ut=Ka(xt.width,xt.height,v.format,v.type);for(const ht of v.layerUpdates){const Bt=xt.data.subarray(ht*ut/xt.data.BYTES_PER_ELEMENT,(ht+1)*ut/xt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,q,0,0,ht,xt.width,xt.height,1,_t,Bt)}v.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,q,0,0,0,xt.width,xt.height,nt.depth,_t,xt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,q,Pt,xt.width,xt.height,nt.depth,0,xt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else kt?P&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,q,0,0,0,xt.width,xt.height,nt.depth,_t,Ct,xt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,q,Pt,xt.width,xt.height,nt.depth,0,_t,Ct,xt.data)}else{kt&&oe&&e.texStorage2D(s.TEXTURE_2D,ot,Pt,$t[0].width,$t[0].height);for(let q=0,J=$t.length;q<J;q++)xt=$t[q],v.format!==Je?_t!==null?kt?P&&e.compressedTexSubImage2D(s.TEXTURE_2D,q,0,0,xt.width,xt.height,_t,xt.data):e.compressedTexImage2D(s.TEXTURE_2D,q,Pt,xt.width,xt.height,0,xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):kt?P&&e.texSubImage2D(s.TEXTURE_2D,q,0,0,xt.width,xt.height,_t,Ct,xt.data):e.texImage2D(s.TEXTURE_2D,q,Pt,xt.width,xt.height,0,_t,Ct,xt.data)}else if(v.isDataArrayTexture)if(kt){if(oe&&e.texStorage3D(s.TEXTURE_2D_ARRAY,ot,Pt,nt.width,nt.height,nt.depth),P)if(v.layerUpdates.size>0){const q=Ka(nt.width,nt.height,v.format,v.type);for(const J of v.layerUpdates){const ut=nt.data.subarray(J*q/nt.data.BYTES_PER_ELEMENT,(J+1)*q/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,J,nt.width,nt.height,1,_t,Ct,ut)}v.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,_t,Ct,nt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Pt,nt.width,nt.height,nt.depth,0,_t,Ct,nt.data);else if(v.isData3DTexture)kt?(oe&&e.texStorage3D(s.TEXTURE_3D,ot,Pt,nt.width,nt.height,nt.depth),P&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,_t,Ct,nt.data)):e.texImage3D(s.TEXTURE_3D,0,Pt,nt.width,nt.height,nt.depth,0,_t,Ct,nt.data);else if(v.isFramebufferTexture){if(oe)if(kt)e.texStorage2D(s.TEXTURE_2D,ot,Pt,nt.width,nt.height);else{let q=nt.width,J=nt.height;for(let ut=0;ut<ot;ut++)e.texImage2D(s.TEXTURE_2D,ut,Pt,q,J,0,_t,Ct,null),q>>=1,J>>=1}}else if($t.length>0){if(kt&&oe){const q=yt($t[0]);e.texStorage2D(s.TEXTURE_2D,ot,Pt,q.width,q.height)}for(let q=0,J=$t.length;q<J;q++)xt=$t[q],kt?P&&e.texSubImage2D(s.TEXTURE_2D,q,0,0,_t,Ct,xt):e.texImage2D(s.TEXTURE_2D,q,Pt,_t,Ct,xt);v.generateMipmaps=!1}else if(kt){if(oe){const q=yt(nt);e.texStorage2D(s.TEXTURE_2D,ot,Pt,q.width,q.height)}P&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,_t,Ct,nt)}else e.texImage2D(s.TEXTURE_2D,0,Pt,_t,Ct,nt);m(v)&&p(Z),St.__version=K.version,v.onUpdate&&v.onUpdate(v)}E.__version=v.version}function tt(E,v,F){if(v.image.length!==6)return;const Z=Nt(E,v),Q=v.source;e.bindTexture(s.TEXTURE_CUBE_MAP,E.__webglTexture,s.TEXTURE0+F);const K=n.get(Q);if(Q.version!==K.__version||Z===!0){e.activeTexture(s.TEXTURE0+F);const St=Zt.getPrimaries(Zt.workingColorSpace),ct=v.colorSpace===wn?null:Zt.getPrimaries(v.colorSpace),gt=v.colorSpace===wn||St===ct?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,v.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,v.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt);const Xt=v.isCompressedTexture||v.image[0].isCompressedTexture,nt=v.image[0]&&v.image[0].isDataTexture,_t=[];for(let J=0;J<6;J++)!Xt&&!nt?_t[J]=_(v.image[J],!0,i.maxCubemapSize):_t[J]=nt?v.image[J].image:v.image[J],_t[J]=Ht(v,_t[J]);const Ct=_t[0],Pt=r.convert(v.format,v.colorSpace),xt=r.convert(v.type),$t=b(v.internalFormat,Pt,xt,v.colorSpace),kt=v.isVideoTexture!==!0,oe=K.__version===void 0||Z===!0,P=Q.dataReady;let ot=D(v,Ct);Lt(s.TEXTURE_CUBE_MAP,v);let q;if(Xt){kt&&oe&&e.texStorage2D(s.TEXTURE_CUBE_MAP,ot,$t,Ct.width,Ct.height);for(let J=0;J<6;J++){q=_t[J].mipmaps;for(let ut=0;ut<q.length;ut++){const ht=q[ut];v.format!==Je?Pt!==null?kt?P&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,ut,0,0,ht.width,ht.height,Pt,ht.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,ut,$t,ht.width,ht.height,0,ht.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):kt?P&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,ut,0,0,ht.width,ht.height,Pt,xt,ht.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,ut,$t,ht.width,ht.height,0,Pt,xt,ht.data)}}}else{if(q=v.mipmaps,kt&&oe){q.length>0&&ot++;const J=yt(_t[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,ot,$t,J.width,J.height)}for(let J=0;J<6;J++)if(nt){kt?P&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,_t[J].width,_t[J].height,Pt,xt,_t[J].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,$t,_t[J].width,_t[J].height,0,Pt,xt,_t[J].data);for(let ut=0;ut<q.length;ut++){const Bt=q[ut].image[J].image;kt?P&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,ut+1,0,0,Bt.width,Bt.height,Pt,xt,Bt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,ut+1,$t,Bt.width,Bt.height,0,Pt,xt,Bt.data)}}else{kt?P&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Pt,xt,_t[J]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,$t,Pt,xt,_t[J]);for(let ut=0;ut<q.length;ut++){const ht=q[ut];kt?P&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,ut+1,0,0,Pt,xt,ht.image[J]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,ut+1,$t,Pt,xt,ht.image[J])}}}m(v)&&p(s.TEXTURE_CUBE_MAP),K.__version=Q.version,v.onUpdate&&v.onUpdate(v)}E.__version=v.version}function pt(E,v,F,Z,Q,K){const St=r.convert(F.format,F.colorSpace),ct=r.convert(F.type),gt=b(F.internalFormat,St,ct,F.colorSpace),Xt=n.get(v),nt=n.get(F);if(nt.__renderTarget=v,!Xt.__hasExternalTextures){const _t=Math.max(1,v.width>>K),Ct=Math.max(1,v.height>>K);Q===s.TEXTURE_3D||Q===s.TEXTURE_2D_ARRAY?e.texImage3D(Q,K,gt,_t,Ct,v.depth,0,St,ct,null):e.texImage2D(Q,K,gt,_t,Ct,0,St,ct,null)}e.bindFramebuffer(s.FRAMEBUFFER,E),Rt(v)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Z,Q,nt.__webglTexture,0,Ut(v)):(Q===s.TEXTURE_2D||Q>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,Z,Q,nt.__webglTexture,K),e.bindFramebuffer(s.FRAMEBUFFER,null)}function rt(E,v,F){if(s.bindRenderbuffer(s.RENDERBUFFER,E),v.depthBuffer){const Z=v.depthTexture,Q=Z&&Z.isDepthTexture?Z.type:null,K=M(v.stencilBuffer,Q),St=v.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ct=Ut(v);Rt(v)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ct,K,v.width,v.height):F?s.renderbufferStorageMultisample(s.RENDERBUFFER,ct,K,v.width,v.height):s.renderbufferStorage(s.RENDERBUFFER,K,v.width,v.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,St,s.RENDERBUFFER,E)}else{const Z=v.textures;for(let Q=0;Q<Z.length;Q++){const K=Z[Q],St=r.convert(K.format,K.colorSpace),ct=r.convert(K.type),gt=b(K.internalFormat,St,ct,K.colorSpace),Xt=Ut(v);F&&Rt(v)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Xt,gt,v.width,v.height):Rt(v)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Xt,gt,v.width,v.height):s.renderbufferStorage(s.RENDERBUFFER,gt,v.width,v.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Mt(E,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,E),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Z=n.get(v.depthTexture);Z.__renderTarget=v,(!Z.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),j(v.depthTexture,0);const Q=Z.__webglTexture,K=Ut(v);if(v.depthTexture.format===mi)Rt(v)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Q,0,K):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Q,0);else if(v.depthTexture.format===Mi)Rt(v)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Q,0,K):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function Gt(E){const v=n.get(E),F=E.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==E.depthTexture){const Z=E.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),Z){const Q=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,Z.removeEventListener("dispose",Q)};Z.addEventListener("dispose",Q),v.__depthDisposeCallback=Q}v.__boundDepthTexture=Z}if(E.depthTexture&&!v.__autoAllocateDepthBuffer){if(F)throw new Error("target.depthTexture not supported in Cube render targets");Mt(v.__webglFramebuffer,E)}else if(F){v.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(e.bindFramebuffer(s.FRAMEBUFFER,v.__webglFramebuffer[Z]),v.__webglDepthbuffer[Z]===void 0)v.__webglDepthbuffer[Z]=s.createRenderbuffer(),rt(v.__webglDepthbuffer[Z],E,!1);else{const Q=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,K=v.__webglDepthbuffer[Z];s.bindRenderbuffer(s.RENDERBUFFER,K),s.framebufferRenderbuffer(s.FRAMEBUFFER,Q,s.RENDERBUFFER,K)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=s.createRenderbuffer(),rt(v.__webglDepthbuffer,E,!1);else{const Z=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Q=v.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Q),s.framebufferRenderbuffer(s.FRAMEBUFFER,Z,s.RENDERBUFFER,Q)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Et(E,v,F){const Z=n.get(E);v!==void 0&&pt(Z.__webglFramebuffer,E,E.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),F!==void 0&&Gt(E)}function jt(E){const v=E.texture,F=n.get(E),Z=n.get(v);E.addEventListener("dispose",C);const Q=E.textures,K=E.isWebGLCubeRenderTarget===!0,St=Q.length>1;if(St||(Z.__webglTexture===void 0&&(Z.__webglTexture=s.createTexture()),Z.__version=v.version,o.memory.textures++),K){F.__webglFramebuffer=[];for(let ct=0;ct<6;ct++)if(v.mipmaps&&v.mipmaps.length>0){F.__webglFramebuffer[ct]=[];for(let gt=0;gt<v.mipmaps.length;gt++)F.__webglFramebuffer[ct][gt]=s.createFramebuffer()}else F.__webglFramebuffer[ct]=s.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){F.__webglFramebuffer=[];for(let ct=0;ct<v.mipmaps.length;ct++)F.__webglFramebuffer[ct]=s.createFramebuffer()}else F.__webglFramebuffer=s.createFramebuffer();if(St)for(let ct=0,gt=Q.length;ct<gt;ct++){const Xt=n.get(Q[ct]);Xt.__webglTexture===void 0&&(Xt.__webglTexture=s.createTexture(),o.memory.textures++)}if(E.samples>0&&Rt(E)===!1){F.__webglMultisampledFramebuffer=s.createFramebuffer(),F.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let ct=0;ct<Q.length;ct++){const gt=Q[ct];F.__webglColorRenderbuffer[ct]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,F.__webglColorRenderbuffer[ct]);const Xt=r.convert(gt.format,gt.colorSpace),nt=r.convert(gt.type),_t=b(gt.internalFormat,Xt,nt,gt.colorSpace,E.isXRRenderTarget===!0),Ct=Ut(E);s.renderbufferStorageMultisample(s.RENDERBUFFER,Ct,_t,E.width,E.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ct,s.RENDERBUFFER,F.__webglColorRenderbuffer[ct])}s.bindRenderbuffer(s.RENDERBUFFER,null),E.depthBuffer&&(F.__webglDepthRenderbuffer=s.createRenderbuffer(),rt(F.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(K){e.bindTexture(s.TEXTURE_CUBE_MAP,Z.__webglTexture),Lt(s.TEXTURE_CUBE_MAP,v);for(let ct=0;ct<6;ct++)if(v.mipmaps&&v.mipmaps.length>0)for(let gt=0;gt<v.mipmaps.length;gt++)pt(F.__webglFramebuffer[ct][gt],E,v,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ct,gt);else pt(F.__webglFramebuffer[ct],E,v,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0);m(v)&&p(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(St){for(let ct=0,gt=Q.length;ct<gt;ct++){const Xt=Q[ct],nt=n.get(Xt);e.bindTexture(s.TEXTURE_2D,nt.__webglTexture),Lt(s.TEXTURE_2D,Xt),pt(F.__webglFramebuffer,E,Xt,s.COLOR_ATTACHMENT0+ct,s.TEXTURE_2D,0),m(Xt)&&p(s.TEXTURE_2D)}e.unbindTexture()}else{let ct=s.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(ct=E.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(ct,Z.__webglTexture),Lt(ct,v),v.mipmaps&&v.mipmaps.length>0)for(let gt=0;gt<v.mipmaps.length;gt++)pt(F.__webglFramebuffer[gt],E,v,s.COLOR_ATTACHMENT0,ct,gt);else pt(F.__webglFramebuffer,E,v,s.COLOR_ATTACHMENT0,ct,0);m(v)&&p(ct),e.unbindTexture()}E.depthBuffer&&Gt(E)}function Vt(E){const v=E.textures;for(let F=0,Z=v.length;F<Z;F++){const Q=v[F];if(m(Q)){const K=T(E),St=n.get(Q).__webglTexture;e.bindTexture(K,St),p(K),e.unbindTexture()}}}const Ot=[],A=[];function ae(E){if(E.samples>0){if(Rt(E)===!1){const v=E.textures,F=E.width,Z=E.height;let Q=s.COLOR_BUFFER_BIT;const K=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,St=n.get(E),ct=v.length>1;if(ct)for(let gt=0;gt<v.length;gt++)e.bindFramebuffer(s.FRAMEBUFFER,St.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+gt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,St.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+gt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,St.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let gt=0;gt<v.length;gt++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(Q|=s.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(Q|=s.STENCIL_BUFFER_BIT)),ct){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,St.__webglColorRenderbuffer[gt]);const Xt=n.get(v[gt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Xt,0)}s.blitFramebuffer(0,0,F,Z,0,0,F,Z,Q,s.NEAREST),l===!0&&(Ot.length=0,A.length=0,Ot.push(s.COLOR_ATTACHMENT0+gt),E.depthBuffer&&E.resolveDepthBuffer===!1&&(Ot.push(K),A.push(K),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,A)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Ot))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ct)for(let gt=0;gt<v.length;gt++){e.bindFramebuffer(s.FRAMEBUFFER,St.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+gt,s.RENDERBUFFER,St.__webglColorRenderbuffer[gt]);const Xt=n.get(v[gt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,St.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+gt,s.TEXTURE_2D,Xt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,St.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&l){const v=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[v])}}}function Ut(E){return Math.min(i.maxSamples,E.samples)}function Rt(E){const v=n.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function dt(E){const v=o.render.frame;d.get(E)!==v&&(d.set(E,v),E.update())}function Ht(E,v){const F=E.colorSpace,Z=E.format,Q=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||F!==Si&&F!==wn&&(Zt.getTransfer(F)===re?(Z!==Je||Q!==xn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",F)),v}function yt(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=O,this.resetTextureUnits=G,this.setTexture2D=j,this.setTexture2DArray=$,this.setTexture3D=W,this.setTextureCube=k,this.rebindTextures=Et,this.setupRenderTarget=jt,this.updateRenderTargetMipmap=Vt,this.updateMultisampleRenderTarget=ae,this.setupDepthRenderbuffer=Gt,this.setupFrameBufferTexture=pt,this.useMultisampledRTT=Rt}function gp(s,t){function e(n,i=wn){let r;const o=Zt.getTransfer(i);if(n===xn)return s.UNSIGNED_BYTE;if(n===aa)return s.UNSIGNED_SHORT_4_4_4_4;if(n===oa)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Po)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Co)return s.BYTE;if(n===Lo)return s.SHORT;if(n===Fi)return s.UNSIGNED_SHORT;if(n===ra)return s.INT;if(n===Xn)return s.UNSIGNED_INT;if(n===fn)return s.FLOAT;if(n===ki)return s.HALF_FLOAT;if(n===Io)return s.ALPHA;if(n===Do)return s.RGB;if(n===Je)return s.RGBA;if(n===Uo)return s.LUMINANCE;if(n===No)return s.LUMINANCE_ALPHA;if(n===mi)return s.DEPTH_COMPONENT;if(n===Mi)return s.DEPTH_STENCIL;if(n===Oo)return s.RED;if(n===la)return s.RED_INTEGER;if(n===Bo)return s.RG;if(n===ca)return s.RG_INTEGER;if(n===da)return s.RGBA_INTEGER;if(n===gs||n===_s||n===xs||n===vs)if(o===re)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===gs)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===_s)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===xs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===vs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===gs)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===_s)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===xs)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===vs)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ar||n===Rr||n===Cr||n===Lr)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ar)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Rr)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Cr)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Lr)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Pr||n===Ir||n===Dr)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Pr||n===Ir)return o===re?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Dr)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ur||n===Nr||n===Or||n===Br||n===Fr||n===kr||n===zr||n===Hr||n===Gr||n===Vr||n===Wr||n===qr||n===$r||n===Xr)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ur)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Nr)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Or)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Br)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Fr)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===kr)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===zr)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Hr)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Gr)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Vr)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Wr)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===qr)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===$r)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Xr)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ys||n===Yr||n===jr)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ys)return o===re?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Yr)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===jr)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Fo||n===Kr||n===Zr||n===Jr)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ys)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Kr)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Zr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Jr)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===yi?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}const _p=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,xp=`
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

}`;class vp{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new Pe,r=t.properties.get(i);r.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Ln({vertexShader:_p,fragmentShader:xp,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new se(new Is(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class yp extends Ei{constructor(t,e){super();const n=this;let i=null,r=1,o=null,a="local-floor",l=1,c=null,d=null,h=null,u=null,f=null,g=null;const _=new vp,m=e.getContextAttributes();let p=null,T=null;const b=[],M=[],D=new ee;let R=null;const C=new We;C.viewport=new fe;const U=new We;U.viewport=new fe;const S=[C,U],x=new zc;let w=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let tt=b[X];return tt===void 0&&(tt=new rr,b[X]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function(X){let tt=b[X];return tt===void 0&&(tt=new rr,b[X]=tt),tt.getGripSpace()},this.getHand=function(X){let tt=b[X];return tt===void 0&&(tt=new rr,b[X]=tt),tt.getHandSpace()};function O(X){const tt=M.indexOf(X.inputSource);if(tt===-1)return;const pt=b[tt];pt!==void 0&&(pt.update(X.inputSource,X.frame,c||o),pt.dispatchEvent({type:X.type,data:X.inputSource}))}function Y(){i.removeEventListener("select",O),i.removeEventListener("selectstart",O),i.removeEventListener("selectend",O),i.removeEventListener("squeeze",O),i.removeEventListener("squeezestart",O),i.removeEventListener("squeezeend",O),i.removeEventListener("end",Y),i.removeEventListener("inputsourceschange",j);for(let X=0;X<b.length;X++){const tt=M[X];tt!==null&&(M[X]=null,b[X].disconnect(tt))}w=null,G=null,_.reset(),t.setRenderTarget(p),f=null,u=null,h=null,i=null,T=null,Nt.stop(),n.isPresenting=!1,t.setPixelRatio(R),t.setSize(D.width,D.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(X){if(i=X,i!==null){if(p=t.getRenderTarget(),i.addEventListener("select",O),i.addEventListener("selectstart",O),i.addEventListener("selectend",O),i.addEventListener("squeeze",O),i.addEventListener("squeezestart",O),i.addEventListener("squeezeend",O),i.addEventListener("end",Y),i.addEventListener("inputsourceschange",j),m.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(D),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let pt=null,rt=null,Mt=null;m.depth&&(Mt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,pt=m.stencil?Mi:mi,rt=m.stencil?yi:Xn);const Gt={colorFormat:e.RGBA8,depthFormat:Mt,scaleFactor:r};h=new XRWebGLBinding(i,e),u=h.createProjectionLayer(Gt),i.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),T=new Yn(u.textureWidth,u.textureHeight,{format:Je,type:xn,depthTexture:new Ko(u.textureWidth,u.textureHeight,rt,void 0,void 0,void 0,void 0,void 0,void 0,pt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{const pt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,e,pt),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),T=new Yn(f.framebufferWidth,f.framebufferHeight,{format:Je,type:xn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),Nt.setContext(i),Nt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function j(X){for(let tt=0;tt<X.removed.length;tt++){const pt=X.removed[tt],rt=M.indexOf(pt);rt>=0&&(M[rt]=null,b[rt].disconnect(pt))}for(let tt=0;tt<X.added.length;tt++){const pt=X.added[tt];let rt=M.indexOf(pt);if(rt===-1){for(let Gt=0;Gt<b.length;Gt++)if(Gt>=M.length){M.push(pt),rt=Gt;break}else if(M[Gt]===null){M[Gt]=pt,rt=Gt;break}if(rt===-1)break}const Mt=b[rt];Mt&&Mt.connect(pt)}}const $=new B,W=new B;function k(X,tt,pt){$.setFromMatrixPosition(tt.matrixWorld),W.setFromMatrixPosition(pt.matrixWorld);const rt=$.distanceTo(W),Mt=tt.projectionMatrix.elements,Gt=pt.projectionMatrix.elements,Et=Mt[14]/(Mt[10]-1),jt=Mt[14]/(Mt[10]+1),Vt=(Mt[9]+1)/Mt[5],Ot=(Mt[9]-1)/Mt[5],A=(Mt[8]-1)/Mt[0],ae=(Gt[8]+1)/Gt[0],Ut=Et*A,Rt=Et*ae,dt=rt/(-A+ae),Ht=dt*-A;if(tt.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(Ht),X.translateZ(dt),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),Mt[10]===-1)X.projectionMatrix.copy(tt.projectionMatrix),X.projectionMatrixInverse.copy(tt.projectionMatrixInverse);else{const yt=Et+dt,E=jt+dt,v=Ut-Ht,F=Rt+(rt-Ht),Z=Vt*jt/E*yt,Q=Ot*jt/E*yt;X.projectionMatrix.makePerspective(v,F,Z,Q,yt,E),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function it(X,tt){tt===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(tt.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(i===null)return;let tt=X.near,pt=X.far;_.texture!==null&&(_.depthNear>0&&(tt=_.depthNear),_.depthFar>0&&(pt=_.depthFar)),x.near=U.near=C.near=tt,x.far=U.far=C.far=pt,(w!==x.near||G!==x.far)&&(i.updateRenderState({depthNear:x.near,depthFar:x.far}),w=x.near,G=x.far),C.layers.mask=X.layers.mask|2,U.layers.mask=X.layers.mask|4,x.layers.mask=C.layers.mask|U.layers.mask;const rt=X.parent,Mt=x.cameras;it(x,rt);for(let Gt=0;Gt<Mt.length;Gt++)it(Mt[Gt],rt);Mt.length===2?k(x,C,U):x.projectionMatrix.copy(C.projectionMatrix),st(X,x,rt)};function st(X,tt,pt){pt===null?X.matrix.copy(tt.matrixWorld):(X.matrix.copy(pt.matrixWorld),X.matrix.invert(),X.matrix.multiply(tt.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(tt.projectionMatrix),X.projectionMatrixInverse.copy(tt.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Qr*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(X){l=X,u!==null&&(u.fixedFoveation=X),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=X)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(x)};let ft=null;function Lt(X,tt){if(d=tt.getViewerPose(c||o),g=tt,d!==null){const pt=d.views;f!==null&&(t.setRenderTargetFramebuffer(T,f.framebuffer),t.setRenderTarget(T));let rt=!1;pt.length!==x.cameras.length&&(x.cameras.length=0,rt=!0);for(let Et=0;Et<pt.length;Et++){const jt=pt[Et];let Vt=null;if(f!==null)Vt=f.getViewport(jt);else{const A=h.getViewSubImage(u,jt);Vt=A.viewport,Et===0&&(t.setRenderTargetTextures(T,A.colorTexture,u.ignoreDepthValues?void 0:A.depthStencilTexture),t.setRenderTarget(T))}let Ot=S[Et];Ot===void 0&&(Ot=new We,Ot.layers.enable(Et),Ot.viewport=new fe,S[Et]=Ot),Ot.matrix.fromArray(jt.transform.matrix),Ot.matrix.decompose(Ot.position,Ot.quaternion,Ot.scale),Ot.projectionMatrix.fromArray(jt.projectionMatrix),Ot.projectionMatrixInverse.copy(Ot.projectionMatrix).invert(),Ot.viewport.set(Vt.x,Vt.y,Vt.width,Vt.height),Et===0&&(x.matrix.copy(Ot.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),rt===!0&&x.cameras.push(Ot)}const Mt=i.enabledFeatures;if(Mt&&Mt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&h){const Et=h.getDepthInformation(pt[0]);Et&&Et.isValid&&Et.texture&&_.init(t,Et,i.renderState)}}for(let pt=0;pt<b.length;pt++){const rt=M[pt],Mt=b[pt];rt!==null&&Mt!==void 0&&Mt.update(rt,tt,c||o)}ft&&ft(X,tt),tt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:tt}),g=null}const Nt=new Qo;Nt.setAnimationLoop(Lt),this.setAnimationLoop=function(X){ft=X},this.dispose=function(){}}}const Fn=new rn,Mp=new pe;function Sp(s,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Xo(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,T,b,M){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),d(m,p)):p.isMeshStandardMaterial?(r(m,p),u(m,p),p.isMeshPhysicalMaterial&&f(m,p,M)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,T,b):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Ue&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Ue&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const T=t.get(p),b=T.envMap,M=T.envMapRotation;b&&(m.envMap.value=b,Fn.copy(M),Fn.x*=-1,Fn.y*=-1,Fn.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Fn.y*=-1,Fn.z*=-1),m.envMapRotation.value.setFromMatrix4(Mp.makeRotationFromEuler(Fn)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,T,b){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*T,m.scale.value=b*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function d(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,T){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ue&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=T.texture,m.transmissionSamplerSize.value.set(T.width,T.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){const T=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(T.matrixWorld),m.nearDistance.value=T.shadow.camera.near,m.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function bp(s,t,e,n){let i={},r={},o=[];const a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(T,b){const M=b.program;n.uniformBlockBinding(T,M)}function c(T,b){let M=i[T.id];M===void 0&&(g(T),M=d(T),i[T.id]=M,T.addEventListener("dispose",m));const D=b.program;n.updateUBOMapping(T,D);const R=t.render.frame;r[T.id]!==R&&(u(T),r[T.id]=R)}function d(T){const b=h();T.__bindingPointIndex=b;const M=s.createBuffer(),D=T.__size,R=T.usage;return s.bindBuffer(s.UNIFORM_BUFFER,M),s.bufferData(s.UNIFORM_BUFFER,D,R),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,b,M),M}function h(){for(let T=0;T<a;T++)if(o.indexOf(T)===-1)return o.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(T){const b=i[T.id],M=T.uniforms,D=T.__cache;s.bindBuffer(s.UNIFORM_BUFFER,b);for(let R=0,C=M.length;R<C;R++){const U=Array.isArray(M[R])?M[R]:[M[R]];for(let S=0,x=U.length;S<x;S++){const w=U[S];if(f(w,R,S,D)===!0){const G=w.__offset,O=Array.isArray(w.value)?w.value:[w.value];let Y=0;for(let j=0;j<O.length;j++){const $=O[j],W=_($);typeof $=="number"||typeof $=="boolean"?(w.__data[0]=$,s.bufferSubData(s.UNIFORM_BUFFER,G+Y,w.__data)):$.isMatrix3?(w.__data[0]=$.elements[0],w.__data[1]=$.elements[1],w.__data[2]=$.elements[2],w.__data[3]=0,w.__data[4]=$.elements[3],w.__data[5]=$.elements[4],w.__data[6]=$.elements[5],w.__data[7]=0,w.__data[8]=$.elements[6],w.__data[9]=$.elements[7],w.__data[10]=$.elements[8],w.__data[11]=0):($.toArray(w.__data,Y),Y+=W.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,G,w.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(T,b,M,D){const R=T.value,C=b+"_"+M;if(D[C]===void 0)return typeof R=="number"||typeof R=="boolean"?D[C]=R:D[C]=R.clone(),!0;{const U=D[C];if(typeof R=="number"||typeof R=="boolean"){if(U!==R)return D[C]=R,!0}else if(U.equals(R)===!1)return U.copy(R),!0}return!1}function g(T){const b=T.uniforms;let M=0;const D=16;for(let C=0,U=b.length;C<U;C++){const S=Array.isArray(b[C])?b[C]:[b[C]];for(let x=0,w=S.length;x<w;x++){const G=S[x],O=Array.isArray(G.value)?G.value:[G.value];for(let Y=0,j=O.length;Y<j;Y++){const $=O[Y],W=_($),k=M%D,it=k%W.boundary,st=k+it;M+=it,st!==0&&D-st<W.storage&&(M+=D-st),G.__data=new Float32Array(W.storage/Float32Array.BYTES_PER_ELEMENT),G.__offset=M,M+=W.storage}}}const R=M%D;return R>0&&(M+=D-R),T.__size=M,T.__cache={},this}function _(T){const b={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(b.boundary=4,b.storage=4):T.isVector2?(b.boundary=8,b.storage=8):T.isVector3||T.isColor?(b.boundary=16,b.storage=12):T.isVector4?(b.boundary=16,b.storage=16):T.isMatrix3?(b.boundary=48,b.storage=48):T.isMatrix4?(b.boundary=64,b.storage=64):T.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",T),b}function m(T){const b=T.target;b.removeEventListener("dispose",m);const M=o.indexOf(b.__bindingPointIndex);o.splice(M,1),s.deleteBuffer(i[b.id]),delete i[b.id],delete r[b.id]}function p(){for(const T in i)s.deleteBuffer(i[T]);o=[],i={},r={}}return{bind:l,update:c,dispose:p}}class Ep{constructor(t={}){const{canvas:e=ec(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,p=null;const T=[],b=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Fe,this.toneMapping=Rn,this.toneMappingExposure=1;const M=this;let D=!1,R=0,C=0,U=null,S=-1,x=null;const w=new fe,G=new fe;let O=null;const Y=new Wt(0);let j=0,$=e.width,W=e.height,k=1,it=null,st=null;const ft=new fe(0,0,$,W),Lt=new fe(0,0,$,W);let Nt=!1;const X=new pa;let tt=!1,pt=!1;this.transmissionResolutionScale=1;const rt=new pe,Mt=new pe,Gt=new B,Et=new fe,jt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Vt=!1;function Ot(){return U===null?k:1}let A=n;function ae(y,I){return e.getContext(y,I)}try{const y={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${ia}`),e.addEventListener("webglcontextlost",J,!1),e.addEventListener("webglcontextrestored",ut,!1),e.addEventListener("webglcontextcreationerror",ht,!1),A===null){const I="webgl2";if(A=ae(I,y),A===null)throw ae(I)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(y){throw console.error("THREE.WebGLRenderer: "+y.message),y}let Ut,Rt,dt,Ht,yt,E,v,F,Z,Q,K,St,ct,gt,Xt,nt,_t,Ct,Pt,xt,$t,kt,oe,P;function ot(){Ut=new Du(A),Ut.init(),kt=new gp(A,Ut),Rt=new wu(A,Ut,t,kt),dt=new pp(A,Ut),Rt.reverseDepthBuffer&&u&&dt.buffers.depth.setReversed(!0),Ht=new Ou(A),yt=new ep,E=new mp(A,Ut,dt,yt,Rt,kt,Ht),v=new Ru(M),F=new Iu(M),Z=new Gc(A),oe=new Eu(A,Z),Q=new Uu(A,Z,Ht,oe),K=new Fu(A,Q,Z,Ht),Pt=new Bu(A,Rt,E),nt=new Au(yt),St=new tp(M,v,F,Ut,Rt,oe,nt),ct=new Sp(M,yt),gt=new ip,Xt=new cp(Ut),Ct=new bu(M,v,F,dt,K,f,l),_t=new up(M,K,Rt),P=new bp(A,Ht,Rt,dt),xt=new Tu(A,Ut,Ht),$t=new Nu(A,Ut,Ht),Ht.programs=St.programs,M.capabilities=Rt,M.extensions=Ut,M.properties=yt,M.renderLists=gt,M.shadowMap=_t,M.state=dt,M.info=Ht}ot();const q=new yp(M,A);this.xr=q,this.getContext=function(){return A},this.getContextAttributes=function(){return A.getContextAttributes()},this.forceContextLoss=function(){const y=Ut.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){const y=Ut.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(y){y!==void 0&&(k=y,this.setSize($,W,!1))},this.getSize=function(y){return y.set($,W)},this.setSize=function(y,I,H=!0){if(q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}$=y,W=I,e.width=Math.floor(y*k),e.height=Math.floor(I*k),H===!0&&(e.style.width=y+"px",e.style.height=I+"px"),this.setViewport(0,0,y,I)},this.getDrawingBufferSize=function(y){return y.set($*k,W*k).floor()},this.setDrawingBufferSize=function(y,I,H){$=y,W=I,k=H,e.width=Math.floor(y*H),e.height=Math.floor(I*H),this.setViewport(0,0,y,I)},this.getCurrentViewport=function(y){return y.copy(w)},this.getViewport=function(y){return y.copy(ft)},this.setViewport=function(y,I,H,V){y.isVector4?ft.set(y.x,y.y,y.z,y.w):ft.set(y,I,H,V),dt.viewport(w.copy(ft).multiplyScalar(k).round())},this.getScissor=function(y){return y.copy(Lt)},this.setScissor=function(y,I,H,V){y.isVector4?Lt.set(y.x,y.y,y.z,y.w):Lt.set(y,I,H,V),dt.scissor(G.copy(Lt).multiplyScalar(k).round())},this.getScissorTest=function(){return Nt},this.setScissorTest=function(y){dt.setScissorTest(Nt=y)},this.setOpaqueSort=function(y){it=y},this.setTransparentSort=function(y){st=y},this.getClearColor=function(y){return y.copy(Ct.getClearColor())},this.setClearColor=function(){Ct.setClearColor(...arguments)},this.getClearAlpha=function(){return Ct.getClearAlpha()},this.setClearAlpha=function(){Ct.setClearAlpha(...arguments)},this.clear=function(y=!0,I=!0,H=!0){let V=0;if(y){let N=!1;if(U!==null){const et=U.texture.format;N=et===da||et===ca||et===la}if(N){const et=U.texture.type,lt=et===xn||et===Xn||et===Fi||et===yi||et===aa||et===oa,mt=Ct.getClearColor(),vt=Ct.getClearAlpha(),It=mt.r,Dt=mt.g,Tt=mt.b;lt?(g[0]=It,g[1]=Dt,g[2]=Tt,g[3]=vt,A.clearBufferuiv(A.COLOR,0,g)):(_[0]=It,_[1]=Dt,_[2]=Tt,_[3]=vt,A.clearBufferiv(A.COLOR,0,_))}else V|=A.COLOR_BUFFER_BIT}I&&(V|=A.DEPTH_BUFFER_BIT),H&&(V|=A.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),A.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",J,!1),e.removeEventListener("webglcontextrestored",ut,!1),e.removeEventListener("webglcontextcreationerror",ht,!1),Ct.dispose(),gt.dispose(),Xt.dispose(),yt.dispose(),v.dispose(),F.dispose(),K.dispose(),oe.dispose(),P.dispose(),St.dispose(),q.dispose(),q.removeEventListener("sessionstart",_a),q.removeEventListener("sessionend",xa),Pn.stop()};function J(y){y.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),D=!0}function ut(){console.log("THREE.WebGLRenderer: Context Restored."),D=!1;const y=Ht.autoReset,I=_t.enabled,H=_t.autoUpdate,V=_t.needsUpdate,N=_t.type;ot(),Ht.autoReset=y,_t.enabled=I,_t.autoUpdate=H,_t.needsUpdate=V,_t.type=N}function ht(y){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function Bt(y){const I=y.target;I.removeEventListener("dispose",Bt),de(I)}function de(y){Te(y),yt.remove(y)}function Te(y){const I=yt.get(y).programs;I!==void 0&&(I.forEach(function(H){St.releaseProgram(H)}),y.isShaderMaterial&&St.releaseShaderCache(y))}this.renderBufferDirect=function(y,I,H,V,N,et){I===null&&(I=jt);const lt=N.isMesh&&N.matrixWorld.determinant()<0,mt=ol(y,I,H,V,N);dt.setMaterial(V,lt);let vt=H.index,It=1;if(V.wireframe===!0){if(vt=Q.getWireframeAttribute(H),vt===void 0)return;It=2}const Dt=H.drawRange,Tt=H.attributes.position;let Yt=Dt.start*It,Jt=(Dt.start+Dt.count)*It;et!==null&&(Yt=Math.max(Yt,et.start*It),Jt=Math.min(Jt,(et.start+et.count)*It)),vt!==null?(Yt=Math.max(Yt,0),Jt=Math.min(Jt,vt.count)):Tt!=null&&(Yt=Math.max(Yt,0),Jt=Math.min(Jt,Tt.count));const ge=Jt-Yt;if(ge<0||ge===1/0)return;oe.setup(N,V,mt,H,vt);let he,Kt=xt;if(vt!==null&&(he=Z.get(vt),Kt=$t,Kt.setIndex(he)),N.isMesh)V.wireframe===!0?(dt.setLineWidth(V.wireframeLinewidth*Ot()),Kt.setMode(A.LINES)):Kt.setMode(A.TRIANGLES);else if(N.isLine){let wt=V.linewidth;wt===void 0&&(wt=1),dt.setLineWidth(wt*Ot()),N.isLineSegments?Kt.setMode(A.LINES):N.isLineLoop?Kt.setMode(A.LINE_LOOP):Kt.setMode(A.LINE_STRIP)}else N.isPoints?Kt.setMode(A.POINTS):N.isSprite&&Kt.setMode(A.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)kn("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Kt.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(Ut.get("WEBGL_multi_draw"))Kt.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{const wt=N._multiDrawStarts,be=N._multiDrawCounts,Qt=N._multiDrawCount,$e=vt?Z.get(vt).bytesPerElement:1,jn=yt.get(V).currentProgram.getUniforms();for(let Ne=0;Ne<Qt;Ne++)jn.setValue(A,"_gl_DrawID",Ne),Kt.render(wt[Ne]/$e,be[Ne])}else if(N.isInstancedMesh)Kt.renderInstances(Yt,ge,N.count);else if(H.isInstancedBufferGeometry){const wt=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,be=Math.min(H.instanceCount,wt);Kt.renderInstances(Yt,ge,be)}else Kt.render(Yt,ge)};function ne(y,I,H){y.transparent===!0&&y.side===en&&y.forceSinglePass===!1?(y.side=Ue,y.needsUpdate=!0,qi(y,I,H),y.side=Cn,y.needsUpdate=!0,qi(y,I,H),y.side=en):qi(y,I,H)}this.compile=function(y,I,H=null){H===null&&(H=y),p=Xt.get(H),p.init(I),b.push(p),H.traverseVisible(function(N){N.isLight&&N.layers.test(I.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),y!==H&&y.traverseVisible(function(N){N.isLight&&N.layers.test(I.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),p.setupLights();const V=new Set;return y.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;const et=N.material;if(et)if(Array.isArray(et))for(let lt=0;lt<et.length;lt++){const mt=et[lt];ne(mt,H,N),V.add(mt)}else ne(et,H,N),V.add(et)}),p=b.pop(),V},this.compileAsync=function(y,I,H=null){const V=this.compile(y,I,H);return new Promise(N=>{function et(){if(V.forEach(function(lt){yt.get(lt).currentProgram.isReady()&&V.delete(lt)}),V.size===0){N(y);return}setTimeout(et,10)}Ut.get("KHR_parallel_shader_compile")!==null?et():setTimeout(et,10)})};let qe=null;function an(y){qe&&qe(y)}function _a(){Pn.stop()}function xa(){Pn.start()}const Pn=new Qo;Pn.setAnimationLoop(an),typeof self<"u"&&Pn.setContext(self),this.setAnimationLoop=function(y){qe=y,q.setAnimationLoop(y),y===null?Pn.stop():Pn.start()},q.addEventListener("sessionstart",_a),q.addEventListener("sessionend",xa),this.render=function(y,I){if(I!==void 0&&I.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(q.cameraAutoUpdate===!0&&q.updateCamera(I),I=q.getCamera()),y.isScene===!0&&y.onBeforeRender(M,y,I,U),p=Xt.get(y,b.length),p.init(I),b.push(p),Mt.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),X.setFromProjectionMatrix(Mt),pt=this.localClippingEnabled,tt=nt.init(this.clippingPlanes,pt),m=gt.get(y,T.length),m.init(),T.push(m),q.enabled===!0&&q.isPresenting===!0){const et=M.xr.getDepthSensingMesh();et!==null&&Ns(et,I,-1/0,M.sortObjects)}Ns(y,I,0,M.sortObjects),m.finish(),M.sortObjects===!0&&m.sort(it,st),Vt=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1,Vt&&Ct.addToRenderList(m,y),this.info.render.frame++,tt===!0&&nt.beginShadows();const H=p.state.shadowsArray;_t.render(H,y,I),tt===!0&&nt.endShadows(),this.info.autoReset===!0&&this.info.reset();const V=m.opaque,N=m.transmissive;if(p.setupLights(),I.isArrayCamera){const et=I.cameras;if(N.length>0)for(let lt=0,mt=et.length;lt<mt;lt++){const vt=et[lt];ya(V,N,y,vt)}Vt&&Ct.render(y);for(let lt=0,mt=et.length;lt<mt;lt++){const vt=et[lt];va(m,y,vt,vt.viewport)}}else N.length>0&&ya(V,N,y,I),Vt&&Ct.render(y),va(m,y,I);U!==null&&C===0&&(E.updateMultisampleRenderTarget(U),E.updateRenderTargetMipmap(U)),y.isScene===!0&&y.onAfterRender(M,y,I),oe.resetDefaultState(),S=-1,x=null,b.pop(),b.length>0?(p=b[b.length-1],tt===!0&&nt.setGlobalState(M.clippingPlanes,p.state.camera)):p=null,T.pop(),T.length>0?m=T[T.length-1]:m=null};function Ns(y,I,H,V){if(y.visible===!1)return;if(y.layers.test(I.layers)){if(y.isGroup)H=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(I);else if(y.isLight)p.pushLight(y),y.castShadow&&p.pushShadow(y);else if(y.isSprite){if(!y.frustumCulled||X.intersectsSprite(y)){V&&Et.setFromMatrixPosition(y.matrixWorld).applyMatrix4(Mt);const lt=K.update(y),mt=y.material;mt.visible&&m.push(y,lt,mt,H,Et.z,null)}}else if((y.isMesh||y.isLine||y.isPoints)&&(!y.frustumCulled||X.intersectsObject(y))){const lt=K.update(y),mt=y.material;if(V&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),Et.copy(y.boundingSphere.center)):(lt.boundingSphere===null&&lt.computeBoundingSphere(),Et.copy(lt.boundingSphere.center)),Et.applyMatrix4(y.matrixWorld).applyMatrix4(Mt)),Array.isArray(mt)){const vt=lt.groups;for(let It=0,Dt=vt.length;It<Dt;It++){const Tt=vt[It],Yt=mt[Tt.materialIndex];Yt&&Yt.visible&&m.push(y,lt,Yt,H,Et.z,Tt)}}else mt.visible&&m.push(y,lt,mt,H,Et.z,null)}}const et=y.children;for(let lt=0,mt=et.length;lt<mt;lt++)Ns(et[lt],I,H,V)}function va(y,I,H,V){const N=y.opaque,et=y.transmissive,lt=y.transparent;p.setupLightsView(H),tt===!0&&nt.setGlobalState(M.clippingPlanes,H),V&&dt.viewport(w.copy(V)),N.length>0&&Wi(N,I,H),et.length>0&&Wi(et,I,H),lt.length>0&&Wi(lt,I,H),dt.buffers.depth.setTest(!0),dt.buffers.depth.setMask(!0),dt.buffers.color.setMask(!0),dt.setPolygonOffset(!1)}function ya(y,I,H,V){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[V.id]===void 0&&(p.state.transmissionRenderTarget[V.id]=new Yn(1,1,{generateMipmaps:!0,type:Ut.has("EXT_color_buffer_half_float")||Ut.has("EXT_color_buffer_float")?ki:xn,minFilter:qn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Zt.workingColorSpace}));const et=p.state.transmissionRenderTarget[V.id],lt=V.viewport||w;et.setSize(lt.z*M.transmissionResolutionScale,lt.w*M.transmissionResolutionScale);const mt=M.getRenderTarget();M.setRenderTarget(et),M.getClearColor(Y),j=M.getClearAlpha(),j<1&&M.setClearColor(16777215,.5),M.clear(),Vt&&Ct.render(H);const vt=M.toneMapping;M.toneMapping=Rn;const It=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),p.setupLightsView(V),tt===!0&&nt.setGlobalState(M.clippingPlanes,V),Wi(y,H,V),E.updateMultisampleRenderTarget(et),E.updateRenderTargetMipmap(et),Ut.has("WEBGL_multisampled_render_to_texture")===!1){let Dt=!1;for(let Tt=0,Yt=I.length;Tt<Yt;Tt++){const Jt=I[Tt],ge=Jt.object,he=Jt.geometry,Kt=Jt.material,wt=Jt.group;if(Kt.side===en&&ge.layers.test(V.layers)){const be=Kt.side;Kt.side=Ue,Kt.needsUpdate=!0,Ma(ge,H,V,he,Kt,wt),Kt.side=be,Kt.needsUpdate=!0,Dt=!0}}Dt===!0&&(E.updateMultisampleRenderTarget(et),E.updateRenderTargetMipmap(et))}M.setRenderTarget(mt),M.setClearColor(Y,j),It!==void 0&&(V.viewport=It),M.toneMapping=vt}function Wi(y,I,H){const V=I.isScene===!0?I.overrideMaterial:null;for(let N=0,et=y.length;N<et;N++){const lt=y[N],mt=lt.object,vt=lt.geometry,It=V===null?lt.material:V,Dt=lt.group;mt.layers.test(H.layers)&&Ma(mt,I,H,vt,It,Dt)}}function Ma(y,I,H,V,N,et){y.onBeforeRender(M,I,H,V,N,et),y.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),N.onBeforeRender(M,I,H,V,y,et),N.transparent===!0&&N.side===en&&N.forceSinglePass===!1?(N.side=Ue,N.needsUpdate=!0,M.renderBufferDirect(H,I,V,N,y,et),N.side=Cn,N.needsUpdate=!0,M.renderBufferDirect(H,I,V,N,y,et),N.side=en):M.renderBufferDirect(H,I,V,N,y,et),y.onAfterRender(M,I,H,V,N,et)}function qi(y,I,H){I.isScene!==!0&&(I=jt);const V=yt.get(y),N=p.state.lights,et=p.state.shadowsArray,lt=N.state.version,mt=St.getParameters(y,N.state,et,I,H),vt=St.getProgramCacheKey(mt);let It=V.programs;V.environment=y.isMeshStandardMaterial?I.environment:null,V.fog=I.fog,V.envMap=(y.isMeshStandardMaterial?F:v).get(y.envMap||V.environment),V.envMapRotation=V.environment!==null&&y.envMap===null?I.environmentRotation:y.envMapRotation,It===void 0&&(y.addEventListener("dispose",Bt),It=new Map,V.programs=It);let Dt=It.get(vt);if(Dt!==void 0){if(V.currentProgram===Dt&&V.lightsStateVersion===lt)return ba(y,mt),Dt}else mt.uniforms=St.getUniforms(y),y.onBeforeCompile(mt,M),Dt=St.acquireProgram(mt,vt),It.set(vt,Dt),V.uniforms=mt.uniforms;const Tt=V.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(Tt.clippingPlanes=nt.uniform),ba(y,mt),V.needsLights=cl(y),V.lightsStateVersion=lt,V.needsLights&&(Tt.ambientLightColor.value=N.state.ambient,Tt.lightProbe.value=N.state.probe,Tt.directionalLights.value=N.state.directional,Tt.directionalLightShadows.value=N.state.directionalShadow,Tt.spotLights.value=N.state.spot,Tt.spotLightShadows.value=N.state.spotShadow,Tt.rectAreaLights.value=N.state.rectArea,Tt.ltc_1.value=N.state.rectAreaLTC1,Tt.ltc_2.value=N.state.rectAreaLTC2,Tt.pointLights.value=N.state.point,Tt.pointLightShadows.value=N.state.pointShadow,Tt.hemisphereLights.value=N.state.hemi,Tt.directionalShadowMap.value=N.state.directionalShadowMap,Tt.directionalShadowMatrix.value=N.state.directionalShadowMatrix,Tt.spotShadowMap.value=N.state.spotShadowMap,Tt.spotLightMatrix.value=N.state.spotLightMatrix,Tt.spotLightMap.value=N.state.spotLightMap,Tt.pointShadowMap.value=N.state.pointShadowMap,Tt.pointShadowMatrix.value=N.state.pointShadowMatrix),V.currentProgram=Dt,V.uniformsList=null,Dt}function Sa(y){if(y.uniformsList===null){const I=y.currentProgram.getUniforms();y.uniformsList=Ms.seqWithValue(I.seq,y.uniforms)}return y.uniformsList}function ba(y,I){const H=yt.get(y);H.outputColorSpace=I.outputColorSpace,H.batching=I.batching,H.batchingColor=I.batchingColor,H.instancing=I.instancing,H.instancingColor=I.instancingColor,H.instancingMorph=I.instancingMorph,H.skinning=I.skinning,H.morphTargets=I.morphTargets,H.morphNormals=I.morphNormals,H.morphColors=I.morphColors,H.morphTargetsCount=I.morphTargetsCount,H.numClippingPlanes=I.numClippingPlanes,H.numIntersection=I.numClipIntersection,H.vertexAlphas=I.vertexAlphas,H.vertexTangents=I.vertexTangents,H.toneMapping=I.toneMapping}function ol(y,I,H,V,N){I.isScene!==!0&&(I=jt),E.resetTextureUnits();const et=I.fog,lt=V.isMeshStandardMaterial?I.environment:null,mt=U===null?M.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:Si,vt=(V.isMeshStandardMaterial?F:v).get(V.envMap||lt),It=V.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,Dt=!!H.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Tt=!!H.morphAttributes.position,Yt=!!H.morphAttributes.normal,Jt=!!H.morphAttributes.color;let ge=Rn;V.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(ge=M.toneMapping);const he=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,Kt=he!==void 0?he.length:0,wt=yt.get(V),be=p.state.lights;if(tt===!0&&(pt===!0||y!==x)){const Re=y===x&&V.id===S;nt.setState(V,y,Re)}let Qt=!1;V.version===wt.__version?(wt.needsLights&&wt.lightsStateVersion!==be.state.version||wt.outputColorSpace!==mt||N.isBatchedMesh&&wt.batching===!1||!N.isBatchedMesh&&wt.batching===!0||N.isBatchedMesh&&wt.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&wt.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&wt.instancing===!1||!N.isInstancedMesh&&wt.instancing===!0||N.isSkinnedMesh&&wt.skinning===!1||!N.isSkinnedMesh&&wt.skinning===!0||N.isInstancedMesh&&wt.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&wt.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&wt.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&wt.instancingMorph===!1&&N.morphTexture!==null||wt.envMap!==vt||V.fog===!0&&wt.fog!==et||wt.numClippingPlanes!==void 0&&(wt.numClippingPlanes!==nt.numPlanes||wt.numIntersection!==nt.numIntersection)||wt.vertexAlphas!==It||wt.vertexTangents!==Dt||wt.morphTargets!==Tt||wt.morphNormals!==Yt||wt.morphColors!==Jt||wt.toneMapping!==ge||wt.morphTargetsCount!==Kt)&&(Qt=!0):(Qt=!0,wt.__version=V.version);let $e=wt.currentProgram;Qt===!0&&($e=qi(V,I,N));let jn=!1,Ne=!1,wi=!1;const le=$e.getUniforms(),ze=wt.uniforms;if(dt.useProgram($e.program)&&(jn=!0,Ne=!0,wi=!0),V.id!==S&&(S=V.id,Ne=!0),jn||x!==y){dt.buffers.depth.getReversed()?(rt.copy(y.projectionMatrix),ic(rt),sc(rt),le.setValue(A,"projectionMatrix",rt)):le.setValue(A,"projectionMatrix",y.projectionMatrix),le.setValue(A,"viewMatrix",y.matrixWorldInverse);const Ie=le.map.cameraPosition;Ie!==void 0&&Ie.setValue(A,Gt.setFromMatrixPosition(y.matrixWorld)),Rt.logarithmicDepthBuffer&&le.setValue(A,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&le.setValue(A,"isOrthographic",y.isOrthographicCamera===!0),x!==y&&(x=y,Ne=!0,wi=!0)}if(N.isSkinnedMesh){le.setOptional(A,N,"bindMatrix"),le.setOptional(A,N,"bindMatrixInverse");const Re=N.skeleton;Re&&(Re.boneTexture===null&&Re.computeBoneTexture(),le.setValue(A,"boneTexture",Re.boneTexture,E))}N.isBatchedMesh&&(le.setOptional(A,N,"batchingTexture"),le.setValue(A,"batchingTexture",N._matricesTexture,E),le.setOptional(A,N,"batchingIdTexture"),le.setValue(A,"batchingIdTexture",N._indirectTexture,E),le.setOptional(A,N,"batchingColorTexture"),N._colorsTexture!==null&&le.setValue(A,"batchingColorTexture",N._colorsTexture,E));const He=H.morphAttributes;if((He.position!==void 0||He.normal!==void 0||He.color!==void 0)&&Pt.update(N,H,$e),(Ne||wt.receiveShadow!==N.receiveShadow)&&(wt.receiveShadow=N.receiveShadow,le.setValue(A,"receiveShadow",N.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(ze.envMap.value=vt,ze.flipEnvMap.value=vt.isCubeTexture&&vt.isRenderTargetTexture===!1?-1:1),V.isMeshStandardMaterial&&V.envMap===null&&I.environment!==null&&(ze.envMapIntensity.value=I.environmentIntensity),Ne&&(le.setValue(A,"toneMappingExposure",M.toneMappingExposure),wt.needsLights&&ll(ze,wi),et&&V.fog===!0&&ct.refreshFogUniforms(ze,et),ct.refreshMaterialUniforms(ze,V,k,W,p.state.transmissionRenderTarget[y.id]),Ms.upload(A,Sa(wt),ze,E)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Ms.upload(A,Sa(wt),ze,E),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&le.setValue(A,"center",N.center),le.setValue(A,"modelViewMatrix",N.modelViewMatrix),le.setValue(A,"normalMatrix",N.normalMatrix),le.setValue(A,"modelMatrix",N.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){const Re=V.uniformsGroups;for(let Ie=0,Os=Re.length;Ie<Os;Ie++){const In=Re[Ie];P.update(In,$e),P.bind(In,$e)}}return $e}function ll(y,I){y.ambientLightColor.needsUpdate=I,y.lightProbe.needsUpdate=I,y.directionalLights.needsUpdate=I,y.directionalLightShadows.needsUpdate=I,y.pointLights.needsUpdate=I,y.pointLightShadows.needsUpdate=I,y.spotLights.needsUpdate=I,y.spotLightShadows.needsUpdate=I,y.rectAreaLights.needsUpdate=I,y.hemisphereLights.needsUpdate=I}function cl(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(y,I,H){yt.get(y.texture).__webglTexture=I,yt.get(y.depthTexture).__webglTexture=H;const V=yt.get(y);V.__hasExternalTextures=!0,V.__autoAllocateDepthBuffer=H===void 0,V.__autoAllocateDepthBuffer||Ut.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),V.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(y,I){const H=yt.get(y);H.__webglFramebuffer=I,H.__useDefaultFramebuffer=I===void 0};const dl=A.createFramebuffer();this.setRenderTarget=function(y,I=0,H=0){U=y,R=I,C=H;let V=!0,N=null,et=!1,lt=!1;if(y){const vt=yt.get(y);if(vt.__useDefaultFramebuffer!==void 0)dt.bindFramebuffer(A.FRAMEBUFFER,null),V=!1;else if(vt.__webglFramebuffer===void 0)E.setupRenderTarget(y);else if(vt.__hasExternalTextures)E.rebindTextures(y,yt.get(y.texture).__webglTexture,yt.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){const Tt=y.depthTexture;if(vt.__boundDepthTexture!==Tt){if(Tt!==null&&yt.has(Tt)&&(y.width!==Tt.image.width||y.height!==Tt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");E.setupDepthRenderbuffer(y)}}const It=y.texture;(It.isData3DTexture||It.isDataArrayTexture||It.isCompressedArrayTexture)&&(lt=!0);const Dt=yt.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Dt[I])?N=Dt[I][H]:N=Dt[I],et=!0):y.samples>0&&E.useMultisampledRTT(y)===!1?N=yt.get(y).__webglMultisampledFramebuffer:Array.isArray(Dt)?N=Dt[H]:N=Dt,w.copy(y.viewport),G.copy(y.scissor),O=y.scissorTest}else w.copy(ft).multiplyScalar(k).floor(),G.copy(Lt).multiplyScalar(k).floor(),O=Nt;if(H!==0&&(N=dl),dt.bindFramebuffer(A.FRAMEBUFFER,N)&&V&&dt.drawBuffers(y,N),dt.viewport(w),dt.scissor(G),dt.setScissorTest(O),et){const vt=yt.get(y.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_CUBE_MAP_POSITIVE_X+I,vt.__webglTexture,H)}else if(lt){const vt=yt.get(y.texture),It=I;A.framebufferTextureLayer(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,vt.__webglTexture,H,It)}else if(y!==null&&H!==0){const vt=yt.get(y.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,vt.__webglTexture,H)}S=-1},this.readRenderTargetPixels=function(y,I,H,V,N,et,lt){if(!(y&&y.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let mt=yt.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&lt!==void 0&&(mt=mt[lt]),mt){dt.bindFramebuffer(A.FRAMEBUFFER,mt);try{const vt=y.texture,It=vt.format,Dt=vt.type;if(!Rt.textureFormatReadable(It)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Rt.textureTypeReadable(Dt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=y.width-V&&H>=0&&H<=y.height-N&&A.readPixels(I,H,V,N,kt.convert(It),kt.convert(Dt),et)}finally{const vt=U!==null?yt.get(U).__webglFramebuffer:null;dt.bindFramebuffer(A.FRAMEBUFFER,vt)}}},this.readRenderTargetPixelsAsync=async function(y,I,H,V,N,et,lt){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let mt=yt.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&lt!==void 0&&(mt=mt[lt]),mt){const vt=y.texture,It=vt.format,Dt=vt.type;if(!Rt.textureFormatReadable(It))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Rt.textureTypeReadable(Dt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(I>=0&&I<=y.width-V&&H>=0&&H<=y.height-N){dt.bindFramebuffer(A.FRAMEBUFFER,mt);const Tt=A.createBuffer();A.bindBuffer(A.PIXEL_PACK_BUFFER,Tt),A.bufferData(A.PIXEL_PACK_BUFFER,et.byteLength,A.STREAM_READ),A.readPixels(I,H,V,N,kt.convert(It),kt.convert(Dt),0);const Yt=U!==null?yt.get(U).__webglFramebuffer:null;dt.bindFramebuffer(A.FRAMEBUFFER,Yt);const Jt=A.fenceSync(A.SYNC_GPU_COMMANDS_COMPLETE,0);return A.flush(),await nc(A,Jt,4),A.bindBuffer(A.PIXEL_PACK_BUFFER,Tt),A.getBufferSubData(A.PIXEL_PACK_BUFFER,0,et),A.deleteBuffer(Tt),A.deleteSync(Jt),et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(y,I=null,H=0){y.isTexture!==!0&&(kn("WebGLRenderer: copyFramebufferToTexture function signature has changed."),I=arguments[0]||null,y=arguments[1]);const V=Math.pow(2,-H),N=Math.floor(y.image.width*V),et=Math.floor(y.image.height*V),lt=I!==null?I.x:0,mt=I!==null?I.y:0;E.setTexture2D(y,0),A.copyTexSubImage2D(A.TEXTURE_2D,H,0,0,lt,mt,N,et),dt.unbindTexture()};const hl=A.createFramebuffer(),ul=A.createFramebuffer();this.copyTextureToTexture=function(y,I,H=null,V=null,N=0,et=null){y.isTexture!==!0&&(kn("WebGLRenderer: copyTextureToTexture function signature has changed."),V=arguments[0]||null,y=arguments[1],I=arguments[2],et=arguments[3]||0,H=null),et===null&&(N!==0?(kn("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),et=N,N=0):et=0);let lt,mt,vt,It,Dt,Tt,Yt,Jt,ge;const he=y.isCompressedTexture?y.mipmaps[et]:y.image;if(H!==null)lt=H.max.x-H.min.x,mt=H.max.y-H.min.y,vt=H.isBox3?H.max.z-H.min.z:1,It=H.min.x,Dt=H.min.y,Tt=H.isBox3?H.min.z:0;else{const He=Math.pow(2,-N);lt=Math.floor(he.width*He),mt=Math.floor(he.height*He),y.isDataArrayTexture?vt=he.depth:y.isData3DTexture?vt=Math.floor(he.depth*He):vt=1,It=0,Dt=0,Tt=0}V!==null?(Yt=V.x,Jt=V.y,ge=V.z):(Yt=0,Jt=0,ge=0);const Kt=kt.convert(I.format),wt=kt.convert(I.type);let be;I.isData3DTexture?(E.setTexture3D(I,0),be=A.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(E.setTexture2DArray(I,0),be=A.TEXTURE_2D_ARRAY):(E.setTexture2D(I,0),be=A.TEXTURE_2D),A.pixelStorei(A.UNPACK_FLIP_Y_WEBGL,I.flipY),A.pixelStorei(A.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),A.pixelStorei(A.UNPACK_ALIGNMENT,I.unpackAlignment);const Qt=A.getParameter(A.UNPACK_ROW_LENGTH),$e=A.getParameter(A.UNPACK_IMAGE_HEIGHT),jn=A.getParameter(A.UNPACK_SKIP_PIXELS),Ne=A.getParameter(A.UNPACK_SKIP_ROWS),wi=A.getParameter(A.UNPACK_SKIP_IMAGES);A.pixelStorei(A.UNPACK_ROW_LENGTH,he.width),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,he.height),A.pixelStorei(A.UNPACK_SKIP_PIXELS,It),A.pixelStorei(A.UNPACK_SKIP_ROWS,Dt),A.pixelStorei(A.UNPACK_SKIP_IMAGES,Tt);const le=y.isDataArrayTexture||y.isData3DTexture,ze=I.isDataArrayTexture||I.isData3DTexture;if(y.isDepthTexture){const He=yt.get(y),Re=yt.get(I),Ie=yt.get(He.__renderTarget),Os=yt.get(Re.__renderTarget);dt.bindFramebuffer(A.READ_FRAMEBUFFER,Ie.__webglFramebuffer),dt.bindFramebuffer(A.DRAW_FRAMEBUFFER,Os.__webglFramebuffer);for(let In=0;In<vt;In++)le&&(A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,yt.get(y).__webglTexture,N,Tt+In),A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,yt.get(I).__webglTexture,et,ge+In)),A.blitFramebuffer(It,Dt,lt,mt,Yt,Jt,lt,mt,A.DEPTH_BUFFER_BIT,A.NEAREST);dt.bindFramebuffer(A.READ_FRAMEBUFFER,null),dt.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else if(N!==0||y.isRenderTargetTexture||yt.has(y)){const He=yt.get(y),Re=yt.get(I);dt.bindFramebuffer(A.READ_FRAMEBUFFER,hl),dt.bindFramebuffer(A.DRAW_FRAMEBUFFER,ul);for(let Ie=0;Ie<vt;Ie++)le?A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,He.__webglTexture,N,Tt+Ie):A.framebufferTexture2D(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,He.__webglTexture,N),ze?A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,Re.__webglTexture,et,ge+Ie):A.framebufferTexture2D(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,Re.__webglTexture,et),N!==0?A.blitFramebuffer(It,Dt,lt,mt,Yt,Jt,lt,mt,A.COLOR_BUFFER_BIT,A.NEAREST):ze?A.copyTexSubImage3D(be,et,Yt,Jt,ge+Ie,It,Dt,lt,mt):A.copyTexSubImage2D(be,et,Yt,Jt,It,Dt,lt,mt);dt.bindFramebuffer(A.READ_FRAMEBUFFER,null),dt.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else ze?y.isDataTexture||y.isData3DTexture?A.texSubImage3D(be,et,Yt,Jt,ge,lt,mt,vt,Kt,wt,he.data):I.isCompressedArrayTexture?A.compressedTexSubImage3D(be,et,Yt,Jt,ge,lt,mt,vt,Kt,he.data):A.texSubImage3D(be,et,Yt,Jt,ge,lt,mt,vt,Kt,wt,he):y.isDataTexture?A.texSubImage2D(A.TEXTURE_2D,et,Yt,Jt,lt,mt,Kt,wt,he.data):y.isCompressedTexture?A.compressedTexSubImage2D(A.TEXTURE_2D,et,Yt,Jt,he.width,he.height,Kt,he.data):A.texSubImage2D(A.TEXTURE_2D,et,Yt,Jt,lt,mt,Kt,wt,he);A.pixelStorei(A.UNPACK_ROW_LENGTH,Qt),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,$e),A.pixelStorei(A.UNPACK_SKIP_PIXELS,jn),A.pixelStorei(A.UNPACK_SKIP_ROWS,Ne),A.pixelStorei(A.UNPACK_SKIP_IMAGES,wi),et===0&&I.generateMipmaps&&A.generateMipmap(be),dt.unbindTexture()},this.copyTextureToTexture3D=function(y,I,H=null,V=null,N=0){return y.isTexture!==!0&&(kn("WebGLRenderer: copyTextureToTexture3D function signature has changed."),H=arguments[0]||null,V=arguments[1]||null,y=arguments[2],I=arguments[3],N=arguments[4]||0),kn('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(y,I,H,V,N)},this.initRenderTarget=function(y){yt.get(y).__webglFramebuffer===void 0&&E.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?E.setTextureCube(y,0):y.isData3DTexture?E.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?E.setTexture2DArray(y,0):E.setTexture2D(y,0),dt.unbindTexture()},this.resetState=function(){R=0,C=0,U=null,dt.reset(),oe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return pn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=Zt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Zt._getUnpackColorSpace()}}const mn={town:{id:"town",name:"舊古樓／Giring 石板聚落",sub:"安全區域 · 部落家屋建設、工藝與 Pulingaw 祭壇",levelRange:"部落中心",quizDifficulty:"easy",mapColor:"#7a808a",skyColor:8112127,fogColor:10803199,fogDensity:.007,monsters:[]},grassland:{id:"grassland",name:"迷霧古林（舊古樓／舊來義）",sub:"推薦等級 Lv.1 - 4 · 山豬・山羌・水鹿・頁岩礦脈",levelRange:"Lv.1-4",quizDifficulty:"easy",mapColor:"#489e3c",skyColor:8042713,fogColor:10997467,fogDensity:.011,monsters:["wild_boar","muntjac","sambar_deer","viper"]},desert:{id:"desert",name:"大武山南麓旱坡",sub:"推薦等級 Lv.4 - 7 · 旱坡獵場與野生小米叢",levelRange:"Lv.4-7",quizDifficulty:"normal",mapColor:"#cfa963",skyColor:15124618,fogColor:15257760,fogDensity:.01,monsters:["wild_boar","viper","muntjac","rock_boar"]},labyrinth:{id:"labyrinth",name:"古代祖靈石窟迷陣",sub:"推薦等級 Lv.6 - 10 · 祖靈石碑與遠古寶藏",levelRange:"Lv.6-10",quizDifficulty:"normal",mapColor:"#565f6e",skyColor:2502210,fogColor:1975608,fogDensity:.02,monsters:["stone_guardian","viper","shadow_boar"]},underwater:{id:"underwater",name:"白鷺與望嘉溪谷（瓦魯斯溪）",sub:"推薦等級 Lv.3 - 8 · 巨蝦與巨蟹爭地流域・深潭秘寶",levelRange:"Lv.3-8",quizDifficulty:"normal",mapColor:"#2c82c9",skyColor:6273256,fogColor:2190238,fogDensity:.018,monsters:["giant_shrimp","giant_crab","river_spirit"]},frost:{id:"frost",name:"聖山之巔（Kavulungan）",sub:"推薦等級 Lv.8 - 13 · 太陽神卵生遺址・長鬃山羊・水鹿",levelRange:"Lv.8-13",quizDifficulty:"hard",mapColor:"#d7ecff",skyColor:10339046,fogColor:12770549,fogDensity:.015,monsters:["formosan_serow","sambar_deer","cloud_leopard"]},volcano:{id:"volcano",name:"紅眼禁地（巴里隱居山腳）",sub:"推薦等級 Lv.10 - 15 · 焦黑岩地・檳榔結界與巴里試煉",levelRange:"Lv.10-15",quizDifficulty:"hard",mapColor:"#662b26",skyColor:4528923,fogColor:5382425,fogDensity:.017,monsters:["bali_sentinel","shadow_boar","crimson_viper"]}},Tp=[{id:"act1",title:"第一幕：荒野求生與獵犬引路",summary:"大洪水退去！跟隨神聖獵犬（Giring），探索迷霧古林與望嘉溪谷，並平息「巨蝦與巨蟹」的領土衝突。"},{id:"act2",title:"第二幕：石板屋聚落與階級秩序",summary:"開採黑灰頁岩與木竹，搭建「石板屋、穀倉、集會所」，並鍛造排灣三寶（青銅刀、古陶壺、琉璃珠）提升部落威望！"},{id:"act3",title:"第三幕：人神盟約與五年祭（Maljeveq）",summary:"籌備祭品並舉辦五年祭「刺福球」盛典，通過聖山之巔（Kavulungan）百步蛇靈與紅眼禁地的試煉！"}],So={slate_house:{id:"slate_house",name:"傳統石板屋家屋 (Giring)",cost:{slate:6,wood:4},reputation:20,morale:15,desc:"以黑灰頁岩堆疊、刻有百步蛇紋立柱的家屋，大幅提升部落安居度與全隊體力上限(+10 HP)。"},granary:{id:"granary",name:"高架小米穀倉",cost:{wood:5,millet:3},reputation:15,morale:15,desc:"防鼠防潮的高架竹木穀倉，儲存糧食並讓全隊出戰回復與補給更充裕。"},meeting_hall:{id:"meeting_hall",name:"部落集會所 (Tjakuvukuvulj)",cost:{slate:8,wood:6,meat:2},reputation:30,morale:20,desc:"勇士與長老商議政事、訓練年輕獵人的神聖集會所，全隊攻擊與防禦 +3。"},chieftain_platform:{id:"chieftain_platform",name:"頭目祖靈柱與司令台",cost:{slate:10,wood:6,millet:4},reputation:45,morale:25,desc:"象徵人神盟約與貴族責任的石板司令台，完成後即可開啟「五年祭 Maljeveq」最高盛典！"}},Ve={wooden_club:{id:"wooden_club",name:"竹木短矛",slot:"weapon",atk:5,agi:1,price:40,color:9132587,desc:"大洪水後倖存族人削製的基礎狩獵竹矛。"},copper_sword:{id:"copper_sword",name:"傳統獵弓",slot:"weapon",atk:11,agi:3,price:150,color:14254147,desc:"以彈性竹材製作的排灣族山林獵弓。"},steel_sword:{id:"steel_sword",name:"精鋼山刀 (Lalaw)",slot:"weapon",atk:21,agi:3,price:420,color:13161180,desc:"開山闢路與狩獵山豬必備的雙刃山刀。"},bronze_dagger:{id:"bronze_dagger",name:"排灣三寶・青銅刀",slot:"weapon",atk:35,agi:5,price:920,craftCost:{slate:4,wood:3,gold:250},color:13933368,desc:"排灣三寶之一！刻有祖靈紋飾的禮儀與戰鬥青銅刀。"},flame_sword:{id:"flame_sword",name:"巴里赤焰長矛",slot:"weapon",atk:38,agi:5,price:1050,color:16734762,desc:"融合紅眼禁地火石力量的熾熱長矛。"},roto_sword:{id:"roto_sword",name:"太陽神・聖山祖靈刃",slot:"weapon",atk:56,agi:9,price:2500,color:5105407,desc:"傳說中太陽神與百步蛇守護的聖山神刃！"},holy_staff:{id:"holy_staff",name:"Pulingaw 靈占木杖",slot:"weapon",atk:9,mp:14,price:180,color:15128208,desc:"女巫師用以祈福、驅邪與溝通祖靈的法杖。"},sage_staff:{id:"sage_staff",name:"神珠聖木法杖",slot:"weapon",atk:25,mp:32,agi:4,price:880,color:10644479,desc:"鑲嵌無患子神珠的高階巫師法杖。"},cloth_tunic:{id:"cloth_tunic",name:"傳統麻布獵衣",slot:"armor",def:4,price:30,color:1711657,desc:"輕便耐穿的排灣族黑底麻織服。"},rain_cloak:{id:"rain_cloak",name:"芋頭葉防雨蓑衣",slot:"armor",def:8,weatherProof:!0,price:140,craftCost:{wood:3,millet:1,gold:40},color:5082170,desc:"大武山暴雨必備！可抵禦午後雷陣雨與山嵐寒氣。"},leather_armor:{id:"leather_armor",name:"山豬皮護甲",slot:"armor",def:11,price:180,color:8211497,desc:"以山豬厚皮鞣製而成的山林獵甲。"},chain_mail:{id:"chain_mail",name:"水鹿皮百步蛇紋甲",slot:"armor",def:20,hp:15,price:460,color:12069167,desc:"繡有百步蛇菱形紋的勇士戰甲。"},dragon_mail:{id:"dragon_mail",name:"黑灰頁岩鱗甲",slot:"armor",def:32,hp:30,weatherProof:!0,price:1100,color:6055027,desc:"耐風雨且極為堅固的聖山礦石戰甲。"},light_armor:{id:"light_armor",name:"太陽神・貴族禮裝鎧",slot:"armor",def:48,hp:50,agi:5,weatherProof:!0,price:2600,color:16242004,desc:"閃耀太陽與神鷹榮耀的傳說排灣族大禮服甲。"},pot_lid:{id:"pot_lid",name:"硬木獵盾",slot:"shield",def:3,price:25,color:10251842,desc:"以相思木削製的輕便盾牌。"},iron_shield:{id:"iron_shield",name:"山羊角飾盾",slot:"shield",def:11,price:240,color:10924735,desc:"鑲有長鬃山羊角紋飾的堅固木鐵盾。"},ancient_pottery:{id:"ancient_pottery",name:"排灣三寶・古陶壺",slot:"shield",def:22,mp:18,hp:15,price:780,craftCost:{slate:3,millet:2,gold:200},color:12085308,desc:"排灣三寶之一！祖靈棲息的神聖古陶壺，大幅提升靈力與防護。"},magic_shield:{id:"magic_shield",name:"溪谷水神護盾",slot:"shield",def:22,mp:15,price:780,color:6458111,desc:"蘊含大洪水犧牲水神庇佑的靈力盾牌。"},hero_shield:{id:"hero_shield",name:"百步蛇守護大盾",slot:"shield",def:36,hp:25,price:1900,color:15777340,desc:"刻有百步蛇守護圖騰的部落至寶之盾。"},wind_ring:{id:"wind_ring",name:"山羌靈足飾環",slot:"accessory",agi:12,price:380,color:6485417,desc:"如山羌般迅捷奔馳於山林，大幅提升速度(AGI)。"},water_pearl:{id:"water_pearl",name:"瓦魯斯避水靈珠",slot:"accessory",def:6,mp:15,waterBreath:!0,price:460,color:5431551,desc:"可在望嘉溪谷深潭下自由呼吸而不消耗氧氣！"},glass_beads:{id:"glass_beads",name:"排灣三寶・孔雀琉璃珠",slot:"accessory",atk:8,def:8,mp:20,hp:25,price:850,craftCost:{slate:2,wood:2,gold:220},color:3725045,desc:"排灣三寶之一！象徵守護與盟約的神聖琉璃珠項鍊。"},life_amulet:{id:"life_amulet",name:"山豬牙勇氣項鍊",slot:"accessory",hp:40,atk:6,def:6,price:650,color:16117980,desc:"勇士狩獵山豬後佩戴的榮耀牙飾。"},dragon_crest:{id:"dragon_crest",name:"太陽神紅白神卵紋章",slot:"accessory",atk:14,def:14,agi:10,hp:35,price:1600,color:16238920,desc:"蘊含聖山起源神力的至高信物。"}},$n={herb:{id:"herb",name:"山蘇與野芋頭",type:"heal_hp",power:42,price:15,desc:"大武山採集的傳統山林野菜，回復單體隊友約 42 HP。"},high_herb:{id:"high_herb",name:"大武山聖草藥",type:"heal_hp",power:100,price:45,desc:"聖山之巔採集的珍貴草藥，回復單體隊友約 100 HP。"},magic_water:{id:"magic_water",name:"傳統小米酒",type:"heal_mp",power:32,price:55,desc:"古陶壺釀造的香醇小米酒，回復 32 MP（也是五年祭必備祭品）。"},bomb_rock:{id:"bomb_rock",name:"石壓火藥石",type:"damage_aoe",power:48,price:90,desc:"戰鬥中使用：對敵全體造成約 48 點爆發傷害。"},yggdrasil_leaf:{id:"yggdrasil_leaf",name:"無患子神珠（靈占）",type:"revive",power:999,price:220,desc:"女巫師祈福神珠，讓倒下的隊友以滿血復活！"}},As={flame_slash:{id:"flame_slash",name:"獵矛連刺",kind:"skill",mp:4,target:"enemy",mult:1.55,element:"physical",color:16736804,desc:"排灣族獵人精準的長矛突刺攻擊單體獵物。"},whirlwind_slash:{id:"whirlwind_slash",name:"石板旋風斬",kind:"skill",mp:7,target:"all_enemies",mult:1.2,element:"physical",color:16770155,desc:"揮舞山刀橫掃周圍所有野獸與敵人！"},gigashlash:{id:"gigashlash",name:"聖山雷霆一擊",kind:"skill",mp:12,target:"enemy",mult:2.4,element:"lightning",color:6221567,desc:"召喚聖山大武山祖靈雷光貫穿強敵！"},mighty_blow:{id:"mighty_blow",name:"勇士撲擊",kind:"skill",mp:5,target:"enemy",mult:1.85,element:"physical",color:16751164,desc:"賭上全身力氣的猛烈狩獵重擊！"},double_strike:{id:"double_strike",name:"獵犬雙咬／連擊",kind:"skill",mp:5,target:"enemy",mult:1.85,element:"physical",color:14281983,desc:"敏捷連續發動兩次快速突擊。"},iron_guard_cry:{id:"iron_guard_cry",name:"部落戰歌鼓舞",kind:"skill",mp:6,target:"all_allies",effect:"atk_up",color:16757575,desc:"唱起排灣古謠戰歌，大幅提升全隊攻擊力！"},mera:{id:"mera",name:"巴里赤焰術",kind:"spell",mp:3,target:"enemy",power:34,element:"fire",color:16732442,desc:"凝聚赤紅烈焰燒灼單體敵人。"},merami:{id:"merami",name:"聖山烈陽火",kind:"spell",mp:8,target:"enemy",power:80,element:"fire",color:16722688,desc:"引動太陽神灼熱光芒轟擊單體敵人。"},io:{id:"io",name:"山嵐震爆術",kind:"spell",mp:7,target:"all_enemies",power:40,element:"explosion",color:16755243,desc:"在敵陣引發震撼爆裂，傷害全體敵人。"},iora:{id:"iora",name:"大武山神怒",kind:"spell",mp:14,target:"all_enemies",power:85,element:"explosion",color:16742144,desc:"毀滅性的聖山能量席捲所有敵人！"},bagi:{id:"bagi",name:"溪谷疾風術",kind:"spell",mp:5,target:"all_enemies",power:30,element:"wind",color:5697694,desc:"召喚山谷強風切割全體敵人。"},hoimi:{id:"hoimi",name:"Pulingaw 靈占治癒",kind:"spell",mp:3,target:"ally",effect:"heal",power:48,color:5767069,desc:"女巫師以神珠祈福，回復單體隊友 HP。"},behomara:{id:"behomara",name:"祖靈甘霖（群體治癒）",kind:"spell",mp:10,target:"all_allies",effect:"heal",power:72,color:7077826,desc:"大武山祖靈降下聖光甘霖，同時回復全隊大量 HP！"},baikiruto:{id:"baikiruto",name:"勇士祝福（倍攻）",kind:"spell",mp:6,target:"ally",effect:"atk_up",color:16736866,desc:"將祖靈勇氣灌注給指定隊友，大幅提升攻擊力！"},rukanan:{id:"rukanan",name:"破甲咒術",kind:"spell",mp:4,target:"all_enemies",effect:"def_down",color:12742399,desc:"削弱敵全體的防禦力！"}},Ss={wild_boar:{id:"wild_boar",name:"山豬",hp:34,atk:11,def:6,agi:11,exp:18,gold:22,dropResource:{meat:2},model:"boar",color:4863274,scale:1.05,moves:["attack","heavy"]},muntjac:{id:"muntjac",name:"山羌",hp:25,atk:8,def:4,agi:16,exp:15,gold:18,dropResource:{meat:1},model:"muntjac",color:11885102,scale:.95,moves:["attack"]},sambar_deer:{id:"sambar_deer",name:"水鹿",hp:44,atk:12,def:6,agi:15,exp:26,gold:32,dropResource:{meat:2},model:"sambar",color:7031347,scale:1.15,moves:["attack","heavy"]},formosan_serow:{id:"formosan_serow",name:"長鬃山羊",hp:105,atk:29,def:17,agi:25,exp:110,gold:125,dropResource:{meat:3},model:"serow",color:3881021,scale:1.1,moves:["attack","heavy"]},viper:{id:"viper",name:"山林毒蛇",hp:26,atk:10,def:4,agi:14,exp:16,gold:18,model:"snake",color:4946482,scale:1,moves:["attack"]},rock_boar:{id:"rock_boar",name:"巨岩花紋山豬",hp:74,atk:20,def:12,agi:13,exp:48,gold:58,dropResource:{meat:3,slate:1},model:"boar",color:7231821,scale:1.25,moves:["attack","heavy"]},stone_guardian:{id:"stone_guardian",name:"古代石窟守衛",hp:88,atk:24,def:15,agi:14,exp:70,gold:85,dropResource:{slate:2},model:"golem",color:7305093,scale:1.2,moves:["attack","heavy"]},shadow_boar:{id:"shadow_boar",name:"赤目狂暴山豬",hp:130,atk:34,def:18,agi:20,exp:130,gold:145,dropResource:{meat:3},model:"boar",color:3676446,scale:1.35,moves:["attack","heavy","breath"]},giant_shrimp:{id:"giant_shrimp",name:"瓦魯斯巨蝦",hp:62,atk:17,def:10,agi:19,exp:45,gold:55,model:"shrimp",color:15099205,scale:1.2,moves:["attack","heavy"]},giant_crab:{id:"giant_crab",name:"望嘉巨蟹",hp:76,atk:20,def:16,agi:13,exp:56,gold:68,model:"crab",color:13187919,scale:1.25,moves:["attack","heavy"]},river_spirit:{id:"river_spirit",name:"溪谷急流靈",hp:68,atk:18,def:12,agi:21,exp:52,gold:62,model:"spirit",color:2537955,scale:1.15,moves:["attack","spell_aoe"]},cloud_leopard:{id:"cloud_leopard",name:"大武山雲豹",hp:145,atk:35,def:18,agi:30,exp:150,gold:175,model:"leopard",color:14264407,scale:1.25,moves:["attack","heavy"]},bali_sentinel:{id:"bali_sentinel",name:"紅眼結界石像",hp:185,atk:42,def:24,agi:20,exp:190,gold:215,dropResource:{slate:3},model:"golem",color:4531755,scale:1.35,moves:["attack","heavy","spell_aoe"]},crimson_viper:{id:"crimson_viper",name:"赤炎百步蛇影",hp:165,atk:40,def:20,agi:26,exp:175,gold:195,model:"snake",color:10692134,scale:1.25,moves:["attack","breath"]},boss_shrimp_crab:{id:"boss_shrimp_crab",name:"爭地巨蟹王 (溪谷頭目)",hp:180,atk:26,def:15,agi:17,exp:210,gold:350,dropResource:{meat:3,millet:2},model:"crab_boss",color:16727386,scale:1.75,isBoss:!0,moves:["attack","heavy","spell_aoe"]},king_slime:{id:"king_slime",name:"花紋山豬王 (迷霧古林頭目)",hp:145,atk:22,def:11,agi:15,exp:170,gold:280,dropResource:{meat:4,slate:2},model:"boar",color:7028262,scale:1.65,isBoss:!0,moves:["attack","heavy","breath"]},dark_dragon_lord:{id:"dark_dragon_lord",name:"紅眼巴里魔像王 (最終試煉)",hp:560,atk:54,def:28,agi:29,exp:1500,gold:2500,dropResource:{slate:6,millet:4},model:"golem_king",color:3871517,scale:1.85,isBoss:!0,moves:["attack","heavy","breath","spell_aoe"]}},sl={giring_dog:{id:"giring_dog",name:"奇靈聖犬",role:"古樓尋地獵犬",color:13210443,hatColor:16107586,modelType:"dog",baseLevel:1,hp:54,mp:14,atk:15,def:9,agi:20,growth:{hp:11,mp:3,atk:5,def:3,agi:4},weapon:null,armor:null,shield:null,accessory:null,abilities:["double_strike","mighty_blow"],learnTable:{1:["double_strike"],4:["mighty_blow"]},joinQuote:"「汪！（神聖獵犬低吼著朝舊古樓與溪谷方向點頭，願意為你帶路並肩狩獵！）」"},elina:{id:"elina",name:"莎卡努 (女巫師)",role:"Pulingaw 靈占巫師",color:9186646,hatColor:16115912,baseLevel:2,hp:58,mp:30,atk:12,def:9,agi:14,growth:{hp:11,mp:7,atk:3,def:3,agi:3},weapon:"holy_staff",armor:"cloth_tunic",shield:null,accessory:null,abilities:["hoimi","bagi","baikiruto","behomara"],learnTable:{1:["hoimi"],2:["bagi"],4:["baikiruto"],6:["behomara"]},joinQuote:"「我是部落的女巫師 Pulingaw 莎卡努！我將帶著神珠與靈占祝禱守護大家！」"},leo:{id:"leo",name:"卡勒斯 (貴族勇士)",role:"頭目家族守護者",color:12069167,hatColor:16107586,baseLevel:5,hp:105,mp:18,atk:26,def:20,agi:12,growth:{hp:16,mp:3,atk:6,def:5,agi:2},weapon:"steel_sword",armor:"chain_mail",shield:"iron_shield",accessory:null,abilities:["mighty_blow","iron_guard_cry","whirlwind_slash"],learnTable:{1:["mighty_blow"],5:["iron_guard_cry"],7:["whirlwind_slash"]},joinQuote:"「身為大武山頭目家族的勇士，守護族人與分享獵物是我們的責任！」"},selina:{id:"selina",name:"姆娃 (太陽巫女)",role:"聖山神語傳承者",color:4926330,hatColor:3725045,baseLevel:7,hp:92,mp:64,atk:15,def:15,agi:24,growth:{hp:10,mp:10,atk:3,def:3,agi:5},weapon:"sage_staff",armor:"cloth_tunic",shield:null,accessory:"wind_ring",abilities:["mera","io","rukanan","merami","iora"],learnTable:{1:["mera","rukanan"],4:["io"],7:["merami"],9:["iora"]},joinQuote:"「謝謝你通過祖靈石窟的考驗！太陽神與百步蛇的古老祝詞將為部落帶來力量。」"}};function wp(){return{id:"hero",name:"排灣勇士",role:"大洪水倖存者・山林獵人",color:1711657,hatColor:14038060,level:1,exp:0,nextExp:18,maxHp:68,hp:68,maxMp:24,mp:24,baseAtk:16,baseDef:10,baseAgi:14,growth:{hp:14,mp:5,atk:5,def:4,agi:3},equipment:{weapon:"wooden_club",armor:"cloth_tunic",shield:"pot_lid",accessory:null},abilities:["flame_slash","mera","hoimi"],learnTable:{1:["flame_slash","mera","hoimi"],3:["whirlwind_slash"],6:["merami"],9:["gigashlash"]}}}function Ap(s){const t=sl[s];return{id:t.id,name:t.name,role:t.role,color:t.color,hatColor:t.hatColor,modelType:t.modelType||"humanoid",level:t.baseLevel,exp:0,nextExp:t.baseLevel*35,maxHp:t.hp,hp:t.hp,maxMp:t.mp,mp:t.mp,baseAtk:t.atk,baseDef:t.def,baseAgi:t.agi,growth:{...t.growth},equipment:{weapon:t.weapon,armor:t.armor,shield:t.shield,accessory:t.accessory},abilities:Object.entries(t.learnTable).filter(([e])=>Number(e)<=t.baseLevel).flatMap(([,e])=>e),learnTable:t.learnTable}}function me(s){let t=s.baseAtk,e=s.baseDef,n=s.baseAgi,i=0,r=0,o=!1,a=!1;for(const l of Object.values(s.equipment)){if(!l)continue;const c=Ve[l];c&&(t+=c.atk||0,e+=c.def||0,n+=c.agi||0,i+=c.hp||0,r+=c.mp||0,c.waterBreath&&(o=!0),c.weatherProof&&(a=!0))}return{atk:t,def:e,agi:Math.max(1,n),maxHp:s.maxHp+i,maxMp:s.maxMp+r,waterBreath:o,weatherProof:a}}const z={AIR:0,GRASS:1,DIRT:2,STONE:3,COBBLESTONE:4,WOOD:5,LOG:6,LEAVES:7,SAND:8,SANDSTONE:9,CACTUS:10,WATER:11,CORAL_PINK:12,CORAL_CYAN:13,SEA_LANTERN:14,SNOW:15,ICE:16,OBSIDIAN:17,LAVA:18,BRICK:19,TORCH_STONE:20,GOLD_BLOCK:21,KELP:22},At={GRASS_TOP:0,GRASS_SIDE:1,DIRT:2,STONE:3,COBBLESTONE:4,WOOD:5,LOG_SIDE:6,LOG_TOP:7,LEAVES:8,SAND:9,SANDSTONE:10,CACTUS:11,WATER:12,CORAL_PINK:13,CORAL_CYAN:14,SEA_LANTERN:15,SNOW:16,ICE:17,OBSIDIAN:18,LAVA:19,BRICK:20,TORCH_STONE:21,GOLD_BLOCK:22,KELP:23};function Rp(s,t){switch(s){case z.GRASS:return t===0?At.GRASS_TOP:t===1?At.DIRT:At.GRASS_SIDE;case z.DIRT:return At.DIRT;case z.STONE:return At.STONE;case z.COBBLESTONE:return At.COBBLESTONE;case z.WOOD:return At.WOOD;case z.LOG:return t<=1?At.LOG_TOP:At.LOG_SIDE;case z.LEAVES:return At.LEAVES;case z.SAND:return At.SAND;case z.SANDSTONE:return At.SANDSTONE;case z.CACTUS:return At.CACTUS;case z.WATER:return At.WATER;case z.CORAL_PINK:return At.CORAL_PINK;case z.CORAL_CYAN:return At.CORAL_CYAN;case z.SEA_LANTERN:return At.SEA_LANTERN;case z.SNOW:return At.SNOW;case z.ICE:return At.ICE;case z.OBSIDIAN:return At.OBSIDIAN;case z.LAVA:return At.LAVA;case z.BRICK:return At.BRICK;case z.TORCH_STONE:return At.TORCH_STONE;case z.GOLD_BLOCK:return At.GOLD_BLOCK;case z.KELP:return At.KELP;default:return At.STONE}}function rl(s){let t=s%2147483647;return t<=0&&(t+=2147483646),()=>(t=t*16807%2147483647,(t-1)/2147483646)}function ue(s,t,e,n,i){const r=rl(i),o=t*16,a=e*16;for(let l=0;l<16;l++)for(let c=0;c<16;c++)s.fillStyle=n[Math.floor(r()*n.length)],s.fillRect(o+c,a+l,1,1)}function Cp(){const s=document.createElement("canvas");s.width=256,s.height=256;const t=s.getContext("2d"),e=(i,r)=>{const o=i%16,a=Math.floor(i/16);r(o,a)};e(At.GRASS_TOP,(i,r)=>ue(t,i,r,["#55a83e","#62bd46","#4a9636","#72cb52"],101)),e(At.DIRT,(i,r)=>ue(t,i,r,["#7c5438","#6e4930","#8b6040","#63412a"],102)),e(At.GRASS_SIDE,(i,r)=>{ue(t,i,r,["#7c5438","#6e4930","#8b6040"],103);const o=i*16,a=r*16,l=rl(202);for(let c=0;c<16;c++){const d=3+Math.floor(l()*3);for(let h=0;h<d;h++)t.fillStyle=h===0?"#62bd46":"#4a9636",t.fillRect(o+c,a+h,1,1)}}),e(At.STONE,(i,r)=>ue(t,i,r,["#7e8590","#8a919c","#707782","#959ca6"],104)),e(At.COBBLESTONE,(i,r)=>{ue(t,i,r,["#7d8490","#636a75","#959ca8","#525861"],105);const o=i*16,a=r*16;t.fillStyle="#484d57",t.fillRect(o,a+7,16,1),t.fillRect(o+7,a,1,16),t.fillRect(o,a+15,16,1)}),e(At.WOOD,(i,r)=>{ue(t,i,r,["#a97a49","#b88754","#966b3d"],106);const o=i*16,a=r*16;t.fillStyle="#6b4926";for(let l=0;l<16;l+=4)t.fillRect(o,a+l,16,1)}),e(At.LOG_SIDE,(i,r)=>{ue(t,i,r,["#5e4024","#4e341c","#6e4c2c"],107);const o=i*16,a=r*16;t.fillStyle="#3b2512";for(let l=2;l<16;l+=4)t.fillRect(o+l,a,1,16)}),e(At.LOG_TOP,(i,r)=>{const o=i*16,a=r*16;t.fillStyle="#5e4024",t.fillRect(o,a,16,16),t.fillStyle="#c49b66",t.fillRect(o+2,a+2,12,12),t.fillStyle="#a8804f",t.fillRect(o+5,a+5,6,6)}),e(At.LEAVES,(i,r)=>ue(t,i,r,["#2d7a2b","#389434","#226120","#48ad42"],108)),e(At.SAND,(i,r)=>ue(t,i,r,["#e8d18b","#dec57c","#f0db9a","#d4ba70"],109)),e(At.SANDSTONE,(i,r)=>{ue(t,i,r,["#d6b769","#caa958","#e2c57a"],110);const o=i*16,a=r*16;t.fillStyle="#b39042",t.fillRect(o,a+4,16,1),t.fillRect(o,a+12,16,1)}),e(At.CACTUS,(i,r)=>{ue(t,i,r,["#2b8234","#246e2b","#34993e"],111);const o=i*16,a=r*16;t.fillStyle="#184d1d";for(let l=2;l<16;l+=4)t.fillRect(o+l,a,1,16);t.fillStyle="#d6f5c9",t.fillRect(o+4,a+4,1,1),t.fillRect(o+12,a+10,1,1)}),e(At.WATER,(i,r)=>ue(t,i,r,["#2b87e3","#3696f2","#2375cc","#4da6ff"],112)),e(At.CORAL_PINK,(i,r)=>ue(t,i,r,["#ff5e92","#ff85ad","#e33b72","#ffb3cb"],113)),e(At.CORAL_CYAN,(i,r)=>ue(t,i,r,["#22d3ee","#38e8ff","#0ea5c6","#8af3ff"],114)),e(At.SEA_LANTERN,(i,r)=>{const o=i*16,a=r*16;t.fillStyle="#73d9d9",t.fillRect(o,a,16,16),t.fillStyle="#c8ffff",t.fillRect(o+2,a+2,12,12),t.fillStyle="#ffffff",t.fillRect(o+5,a+5,6,6)}),e(At.SNOW,(i,r)=>ue(t,i,r,["#f0f8ff","#e2f1fc","#ffffff","#d4e8f7"],116)),e(At.ICE,(i,r)=>{ue(t,i,r,["#7ec8ff","#9bd7ff","#65b5f2"],117);const o=i*16,a=r*16;t.fillStyle="#d4f0ff",t.fillRect(o+2,a+3,5,1),t.fillRect(o+9,a+11,4,1)}),e(At.OBSIDIAN,(i,r)=>ue(t,i,r,["#1b1429","#271c3b","#120c1c","#3c295c"],118)),e(At.LAVA,(i,r)=>ue(t,i,r,["#ff4500","#ff7700","#ffd000","#cc2200"],119)),e(At.BRICK,(i,r)=>{ue(t,i,r,["#5d6675","#515966","#697385"],120);const o=i*16,a=r*16;t.fillStyle="#363c47",t.fillRect(o,a+7,16,1),t.fillRect(o,a+15,16,1),t.fillRect(o+7,a,1,8),t.fillRect(o+15,a+8,1,8)}),e(At.TORCH_STONE,(i,r)=>{ue(t,i,r,["#5d6675","#515966"],121);const o=i*16,a=r*16;t.fillStyle="#ff9d2e",t.fillRect(o+4,a+4,8,8),t.fillStyle="#fff08a",t.fillRect(o+6,a+6,4,4)}),e(At.GOLD_BLOCK,(i,r)=>{ue(t,i,r,["#f5c842","#ffd95e","#dba622"],122);const o=i*16,a=r*16;t.fillStyle="#fff3a6",t.fillRect(o+2,a+2,12,2),t.fillRect(o+2,a+2,2,12)}),e(At.KELP,(i,r)=>ue(t,i,r,["#1f8f54","#27a863","#166e3f"],123));const n=new Dc(s);return n.magFilter=ke,n.minFilter=ke,n.colorSpace=Fe,n.generateMipmaps=!1,n}const Se=-72,ui=71,Ke=144,Ii=36,bs=12,Di=16;function bo(s,t,e){return(t*Ke+e)*Ke+s}function fs(s,t){const e=Math.sin(s*127.1+t*311.7)*43758.5453123;return e-Math.floor(e)}function Ui(s,t){const e=Math.floor(s),n=Math.floor(t),i=s-e,r=t-n,o=i*i*(3-2*i),a=r*r*(3-2*r),l=fs(e,n),c=fs(e+1,n),d=fs(e,n+1),h=fs(e+1,n+1);return l+(c-l)*o+(d-l)*a+(l-c-d+h)*o*a}function Oi(s,t){return s>=-16&&s<=16&&t>=-16&&t<=16?"town":t>=17&&s>=-46&&s<=46?"underwater":s<=-17&&t<=-25?"labyrinth":s>=-16&&s<=24&&t<=-25?"frost":s>=25&&t<=-25?"volcano":s>=17?"desert":"grassland"}class Lp{constructor(){this.blocks=new Uint8Array(Ke*Ii*Ke),this.chests=[],this.npcs=[],this.bossSpawns=[],this.resourceNodes=[],this.biomeCenters={town:{x:0,z:0,label:"舊古樓／Giring 石板聚落"},grassland:{x:-44,z:2,label:"迷霧古林（舊來義）"},desert:{x:44,z:2,label:"大武山南麓旱坡"},underwater:{x:0,z:46,label:"白鷺與望嘉溪谷"},labyrinth:{x:-28,z:-28,label:"祖靈石窟入口"},frost:{x:4,z:-48,label:"聖山之巔 Kavulungan"},volcano:{x:48,z:-50,label:"紅眼禁地（巴里）"}},this.generate()}inBounds(t,e,n){return t>=Se&&t<=ui&&n>=Se&&n<=ui&&e>=0&&e<Ii}getBlock(t,e,n){return this.inBounds(t,e,n)?this.blocks[bo(t-Se,e,n-Se)]:z.AIR}setBlock(t,e,n,i){this.inBounds(t,e,n)&&(this.blocks[bo(t-Se,e,n-Se)]=i)}isSolid(t,e,n){const i=this.getBlock(t,e,n);return i!==z.AIR&&i!==z.WATER&&i!==z.KELP}getSurfaceY(t,e){for(let n=2;n<Ii-2;n++)if(this.isSolid(t,n-1,e)&&!this.isSolid(t,n,e)&&!this.isSolid(t,n+1,e))return n;for(let n=Ii-1;n>=1;n--)if(this.isSolid(t,n,e))return n+1;return 13}fillBox(t,e,n,i,r,o,a){const l=Math.min(t,i),c=Math.max(t,i),d=Math.min(e,r),h=Math.max(e,r),u=Math.min(n,o),f=Math.max(n,o);for(let g=l;g<=c;g++)for(let _=d;_<=h;_++)for(let m=u;m<=f;m++)this.setBlock(g,_,m,a)}generate(){for(let t=Se;t<=ui;t++)for(let e=Se;e<=ui;e++){const n=Oi(t,e);let i=12,r=z.GRASS,o=z.DIRT;if(n==="town")i=12,r=z.COBBLESTONE,o=z.STONE;else if(n==="grassland"){const a=Ui(t*.04,e*.04);i=12+Math.round(a*2),Math.abs(e)<=4&&(i=12),r=z.GRASS,o=z.DIRT}else if(n==="desert"){const a=Ui(t*.045+10,e*.045+10);i=12+Math.round(a*2),Math.abs(e)<=4&&(i=12),r=z.SAND,o=z.SANDSTONE}else if(n==="underwater"){const a=Math.max(0,e-18),l=Math.max(0,46-Math.abs(t)),c=Math.min(1,a/12)*Math.min(1,l/8),d=Ui(t*.06+30,e*.06+30);i=Math.round(12-c*7+d*1.5),i=Math.max(4,Math.min(12,i)),r=z.SAND,o=z.STONE}else if(n==="labyrinth")i=12,r=z.BRICK,o=z.STONE;else if(n==="frost"){const a=Ui(t*.045+50,e*.045+50);i=12+Math.round(a*3),(Math.abs(t)<=4||e>=-50&&e<=-44)&&(i=12),r=a>.68?z.ICE:z.SNOW,o=z.STONE}else if(n==="volcano"){const a=Ui(t*.05+90,e*.05+90);i=12+Math.round(a*2),r=z.OBSIDIAN,o=z.STONE}for(let a=0;a<=i;a++){let l=z.STONE;a===i?l=r:a>=i-2&&(l=o),this.setBlock(t,a,e,l)}if(n==="underwater"&&i<bs)for(let a=i+1;a<=bs;a++)this.setBlock(t,a,e,z.WATER)}this.buildTown(),this.buildGrassland(),this.buildDesert(),this.buildUnderwater(),this.buildLabyrinth(),this.buildHarshTerrain(),this.buildRoads(),this.populatePOIs()}buildRoads(){this.fillBox(-50,12,-1,-16,12,1,z.WOOD),this.fillBox(-50,13,-1,-16,18,1,z.AIR),this.fillBox(-55,12,0,-53,12,7,z.WOOD),this.fillBox(-55,13,0,-53,18,7,z.AIR),this.fillBox(16,12,-1,57,12,1,z.SANDSTONE),this.fillBox(16,13,-1,57,18,1,z.AIR),this.fillBox(-1,12,16,1,12,20,z.WOOD),this.fillBox(-1,13,16,1,18,20,z.AIR),this.fillBox(-2,12,-49,2,12,-16,z.COBBLESTONE),this.fillBox(-2,13,-49,2,20,-16,z.AIR),this.fillBox(-27,12,-30,-2,12,-27,z.COBBLESTONE),this.fillBox(-27,13,-30,-2,18,-27,z.AIR),this.fillBox(2,12,-49,24,12,-45,z.COBBLESTONE),this.fillBox(2,13,-49,24,18,-45,z.AIR)}buildTown(){this.fillBox(-15,13,-15,15,22,15,z.AIR),this.fillBox(-15,12,-15,15,12,15,z.COBBLESTONE),this.fillBox(-2,12,-2,2,12,2,z.SANDSTONE),this.setBlock(0,12,0,z.GOLD_BLOCK);for(let t=-16;t<=16;t++)Math.abs(t)>4&&(this.fillBox(t,13,-16,t,15,-16,z.BRICK),this.fillBox(t,13,16,t,15,16,z.BRICK),this.fillBox(-16,13,t,-16,15,t,z.BRICK),this.fillBox(16,13,t,16,15,t,z.BRICK));for(const t of[-5,5])this.fillBox(t,13,-16,t,16,-16,z.TORCH_STONE),this.fillBox(t,13,16,t,16,16,z.TORCH_STONE),this.fillBox(-16,13,t,-16,16,t,z.TORCH_STONE),this.fillBox(16,13,t,16,16,t,z.TORCH_STONE);this.buildHut(-13,-13,7,6,z.WOOD,z.LOG),this.buildHut(6,-13,7,6,z.SANDSTONE,z.BRICK),this.buildHut(-13,6,7,6,z.COBBLESTONE,z.GOLD_BLOCK)}buildHut(t,e,n,i,r,o){for(const a of[t,t+n])for(const l of[e,e+i])this.fillBox(a,13,l,a,16,l,r);this.fillBox(t,17,e,t+n,17,e+i,o)}buildGrassland(){const t=[[-26,-14],[-34,12],[-42,-8],[-55,16],[-62,-12],[-28,20],[-48,22],[-64,4],[-36,-18]];for(const[e,n]of t){const i=this.getSurfaceY(e,n);this.fillBox(e,i,n,e,i+3,n,z.LOG),this.fillBox(e-2,i+3,n-2,e+2,i+4,n+2,z.LEAVES),this.fillBox(e-1,i+5,n-1,e+1,i+5,n+1,z.LEAVES)}this.fillBox(-58,12,6,-50,13,14,z.COBBLESTONE),this.fillBox(-55,14,9,-53,14,11,z.GOLD_BLOCK)}buildDesert(){const t=[[24,10],[29,-12],[38,18],[45,-18],[62,16],[66,-4],[25,-16]];for(const[e,n]of t){const i=this.getSurfaceY(e,n);this.fillBox(e,i,n,e,i+3,n,z.CACTUS)}this.fillBox(30,12,2,38,16,10,z.AIR),this.fillBox(30,11,2,38,11,10,z.GRASS),this.fillBox(32,11,4,36,11,8,z.WATER),this.fillBox(31,12,3,31,16,3,z.LOG),this.fillBox(29,16,1,33,16,5,z.LEAVES);for(let e=0;e<7;e++)this.fillBox(49+e,13+e,-16+e,63-e,13+e,-2-e,z.SANDSTONE);this.fillBox(52,13,-13,60,16,-5,z.AIR),this.fillBox(54,13,-5,58,16,-1,z.AIR),this.setBlock(56,13,-9,z.GOLD_BLOCK)}buildUnderwater(){const t=[[-20,34,z.CORAL_PINK],[-10,44,z.CORAL_CYAN],[14,38,z.CORAL_PINK],[24,52,z.CORAL_CYAN],[-26,56,z.CORAL_CYAN],[8,60,z.CORAL_PINK]];for(const[n,i,r]of t){const o=this.getSurfaceY(n,i);this.fillBox(n,o,i,n+1,o+1,i+1,r),this.setBlock(n,o+2,i,z.SEA_LANTERN)}const e=[[-16,38],[-6,52],[18,46],[28,36],[-30,46],[12,64]];for(const[n,i]of e){const r=this.getSurfaceY(n,i);for(let o=r;o<bs-1;o++)this.setBlock(n,o,i,z.KELP)}this.fillBox(-6,5,48,6,5,60,z.COBBLESTONE),this.fillBox(-5,6,49,-5,10,49,z.SANDSTONE),this.fillBox(5,6,49,5,10,49,z.SANDSTONE),this.fillBox(-5,6,59,-5,10,59,z.SANDSTONE),this.fillBox(5,6,59,5,10,59,z.SANDSTONE),this.fillBox(-2,6,53,2,6,55,z.GOLD_BLOCK),this.setBlock(0,7,54,z.SEA_LANTERN)}buildLabyrinth(){this.fillBox(-66,12,-66,-26,12,-26,z.BRICK),this.fillBox(-66,13,-66,-26,15,-26,z.BRICK);const o=Array.from({length:10},()=>Array(10).fill(!1)),a=[[9,9]];o[9][9]=!0;const l=(h,u)=>{const f=-66+u*4+1,g=-66+h*4+1;this.fillBox(f,13,g,f+2,15,g+2,z.AIR)};l(9,9);let c=4242;const d=()=>(c=c*16807%2147483647,(c-1)/2147483646);for(;a.length>0;){const[h,u]=a[a.length-1],f=[[-1,0],[1,0],[0,-1],[0,1]].filter(([g,_])=>{const m=h+g,p=u+_;return m>=0&&m<10&&p>=0&&p<10&&!o[m][p]});if(f.length===0)a.pop();else{const[g,_]=f[Math.floor(d()*f.length)],m=h+g,p=u+_;if(o[m][p]=!0,l(m,p),_!==0){const T=-66+Math.max(u,p)*4,b=-66+h*4+1;this.fillBox(T,13,b,T,15,b+2,z.AIR)}else{const T=-66+Math.max(h,m)*4,b=-66+u*4+1;this.fillBox(b,13,T,b+2,15,T,z.AIR)}(m+p)%3===0&&this.setBlock(-66+p*4,15,-66+m*4,z.TORCH_STONE),a.push([m,p])}}for(let h=1;h<9;h+=2)for(let u=1;u<9;u+=3)if(d()<.45){const f=-66+(u+1)*4,g=-66+h*4+1;this.fillBox(f,13,g,f,15,g+2,z.AIR)}this.fillBox(-31,13,-27,-26,15,-25,z.AIR),this.fillBox(-27,13,-31,-25,15,-26,z.AIR),this.fillBox(-65,13,-65,-55,15,-55,z.AIR),this.setBlock(-61,12,-61,z.GOLD_BLOCK)}buildHarshTerrain(){this.fillBox(-2,12,-36,2,12,-17,z.COBBLESTONE),this.fillBox(-2,13,-36,2,22,-17,z.AIR),this.fillBox(4,12,-52,14,12,-42,z.ICE),this.fillBox(4,13,-52,14,20,-42,z.AIR),this.fillBox(34,12,-66,66,12,-40,z.LAVA),this.fillBox(34,13,-66,66,24,-40,z.AIR),this.fillBox(22,12,-49,58,12,-45,z.OBSIDIAN),this.fillBox(22,13,-49,58,24,-45,z.AIR),this.fillBox(53,12,-62,59,12,-46,z.OBSIDIAN),this.fillBox(50,13,-64,62,13,-54,z.OBSIDIAN),this.fillBox(54,13,-60,58,13,-57,z.GOLD_BLOCK);for(const[t,e]of[[51,-63],[61,-63],[51,-55],[61,-55]])this.fillBox(t,14,e,t,19,e,z.TORCH_STONE)}populatePOIs(){const t=[{id:"c_town_1",x:10,z:10,biome:"town",reward:{gold:80,item:"herb",qty:3,res:{slate:3,wood:3}},label:"聚落補給陶箱"},{id:"c_grass_1",x:-24,z:-8,biome:"grassland",reward:{gold:90,equip:"copper_sword",res:{wood:3}},label:"古林獵人箱"},{id:"c_grass_2",x:-45,z:18,biome:"grassland",reward:{gold:100,equip:"leather_armor",res:{slate:3}},label:"千年巨木秘寶"},{id:"c_grass_3",x:-54,z:10,biome:"grassland",reward:{gold:160,equip:"iron_shield",res:{meat:3}},label:"古樓聖壇寶箱"},{id:"c_desert_1",x:26,z:-12,biome:"desert",reward:{gold:130,item:"high_herb",qty:2,res:{millet:3}},label:"旱坡小米補給箱"},{id:"c_desert_2",x:35,z:7,biome:"desert",reward:{gold:190,equip:"wind_ring",res:{wood:3}},label:"山泉秘寶"},{id:"c_desert_3",x:56,z:-9,biome:"desert",reward:{gold:320,equip:"steel_sword",res:{slate:4}},label:"石砌密室寶箱"},{id:"c_water_1",x:-18,z:36,biome:"underwater",reward:{gold:200,equip:"water_pearl",res:{wood:3}},label:"望嘉溪潭寶箱"},{id:"c_water_2",x:22,z:48,biome:"underwater",reward:{gold:260,item:"magic_water",qty:3,res:{millet:3}},label:"瓦魯斯溪秘寶"},{id:"c_water_3",x:0,z:54,biome:"underwater",reward:{gold:450,equip:"magic_shield",res:{slate:4}},label:"退水祭壇寶箱"},{id:"c_maze_1",x:-40,z:-36,biome:"labyrinth",reward:{gold:220,item:"bomb_rock",qty:3,res:{slate:3}},label:"石窟轉角寶箱"},{id:"c_maze_2",x:-32,z:-60,biome:"labyrinth",reward:{gold:300,equip:"life_amulet",res:{meat:3}},label:"祖靈石碑秘寶"},{id:"c_maze_3",x:-61,z:-61,biome:"labyrinth",reward:{gold:500,equip:"flame_sword",res:{slate:5}},label:"石窟聖域寶箱"},{id:"c_frost_1",x:9,z:-47,biome:"frost",reward:{gold:420,equip:"dragon_mail",res:{slate:4}},label:"神卵聖湖寶箱"},{id:"c_frost_2",x:-10,z:-62,biome:"frost",reward:{gold:380,item:"yggdrasil_leaf",qty:2,res:{millet:4}},label:"聖山雪峰秘寶"},{id:"c_volcano_1",x:36,z:-47,biome:"volcano",reward:{gold:600,equip:"hero_shield"},label:"檳榔結界橋寶箱"},{id:"c_volcano_2",x:60,z:-32,biome:"volcano",reward:{gold:700,equip:"dragon_crest"},label:"紅眼巴里秘寶"},{id:"c_volcano_3",x:56,z:-61,biome:"volcano",reward:{gold:1e3,equip:"roto_sword"},label:"太陽神・祖靈寶箱"}];this.chests=t.map(n=>({...n,y:this.getSurfaceY(n.x,n.z),opened:!1})),this.npcs=[{id:"king",name:"大洪水長老 (Vuvu)",role:"king",x:0,z:-5,y:this.getSurfaceY(0,-5),color:12069167,hatColor:16107586},{id:"innkeeper",name:"部落篝火休憩處",role:"inn",x:-9,z:-9,y:this.getSurfaceY(-9,-9),color:4892774,hatColor:16777215},{id:"shopkeeper",name:"三寶工藝・裝備作坊",role:"shop",x:9,z:-9,y:this.getSurfaceY(9,-9),color:14254147,hatColor:3896265},{id:"companion_dog",name:"奇靈聖犬 (獵犬)",role:"recruit",companionId:"giring_dog",x:-11,z:2,y:this.getSurfaceY(-11,2),color:13210443,hatColor:16107586,modelType:"dog"},{id:"companion_elina",name:"莎卡努 (女巫師)",role:"recruit",companionId:"elina",x:-9,z:9,y:this.getSurfaceY(-9,9),color:9186646,hatColor:16115912},{id:"companion_leo",name:"卡勒斯 (貴族勇士)",role:"recruit",companionId:"leo",x:34,z:3,y:this.getSurfaceY(34,3),color:12069167,hatColor:16107586},{id:"companion_selina",name:"姆娃 (太陽巫女)",role:"recruit",companionId:"selina",x:-60,z:-59,y:this.getSurfaceY(-60,-59),color:4926330,hatColor:3725045}],this.bossSpawns=[{id:"boss_king_slime",monsterId:"king_slime",x:-54,z:10,y:this.getSurfaceY(-54,10),defeated:!1},{id:"boss_shrimp_crab",monsterId:"boss_shrimp_crab",x:0,z:54,y:this.getSurfaceY(0,54),defeated:!1},{id:"boss_dragon_lord",monsterId:"dark_dragon_lord",x:56,z:-58,y:this.getSurfaceY(56,-58),defeated:!1}];const e=[{id:"r_slate_1",kind:"slate",label:"黑灰頁岩礦脈",x:-22,z:6,amount:4},{id:"r_slate_2",kind:"slate",label:"黑灰頁岩礦脈",x:-40,z:-10,amount:5},{id:"r_slate_3",kind:"slate",label:"祖靈石板脈",x:-28,z:-32,amount:5},{id:"r_slate_4",kind:"slate",label:"聖山頁岩脈",x:6,z:-38,amount:6},{id:"r_wood_1",kind:"wood",label:"古林箭竹木叢",x:-25,z:-3,amount:4},{id:"r_wood_2",kind:"wood",label:"溪谷巨竹叢",x:-8,z:22,amount:4},{id:"r_wood_3",kind:"wood",label:"古林相思木",x:-48,z:12,amount:5},{id:"r_wood_4",kind:"wood",label:"紅眼檳榔林",x:32,z:-30,amount:5},{id:"r_millet_1",kind:"millet",label:"野生小米叢",x:22,z:4,amount:3},{id:"r_millet_2",kind:"millet",label:"野生芋頭與小米",x:-20,z:12,amount:3},{id:"r_millet_3",kind:"millet",label:"望嘉溪畔小米",x:8,z:20,amount:4},{id:"r_millet_4",kind:"millet",label:"聖山藥草小米叢",x:-4,z:-42,amount:4}];this.resourceNodes=e.map(n=>({...n,y:this.getSurfaceY(n.x,n.z),cooldown:0}))}buildMeshes(){const t=Cp(),e=new Qe({map:t,vertexColors:!0}),n=new Qe({map:t,vertexColors:!0,transparent:!0,opacity:.72,side:en}),i=new xe,r=Ke/Di,o=[{dir:[0,1,0],corners:[[0,1,1],[1,1,1],[1,1,0],[0,1,0]],shade:1,fd:0},{dir:[0,-1,0],corners:[[0,0,0],[1,0,0],[1,0,1],[0,0,1]],shade:.58,fd:1},{dir:[1,0,0],corners:[[1,0,1],[1,0,0],[1,1,0],[1,1,1]],shade:.8,fd:2},{dir:[-1,0,0],corners:[[0,0,0],[0,0,1],[0,1,1],[0,1,0]],shade:.8,fd:3},{dir:[0,0,1],corners:[[0,0,1],[1,0,1],[1,1,1],[0,1,1]],shade:.88,fd:4},{dir:[0,0,-1],corners:[[1,0,0],[0,0,0],[0,1,0],[1,1,0]],shade:.88,fd:5}],a=1/16;for(let l=0;l<r;l++)for(let c=0;c<r;c++){const d=[],h=[],u=[],f=[],g=[],_=[],m=[],p=[],T=[],b=[],M=Se+l*Di,D=Se+c*Di;for(let R=0;R<Di;R++)for(let C=0;C<Di;C++){const U=M+R,S=D+C;for(let x=0;x<Ii;x++){const w=this.getBlock(U,x,S);if(w===z.AIR)continue;const G=w===z.WATER||w===z.ICE;for(const O of o){const Y=U+O.dir[0],j=x+O.dir[1],$=S+O.dir[2],W=this.getBlock(Y,j,$);if(G){if(W===w||W!==z.AIR&&W!==z.WATER&&W!==z.KELP)continue}else if(W!==z.AIR&&W!==z.WATER&&W!==z.ICE&&W!==z.KELP)continue;const k=G?_:d,it=G?m:h,st=G?p:u,ft=G?T:f,Lt=G?b:g,Nt=k.length/3,X=Rp(w,O.fd),tt=X%16,pt=Math.floor(X/16),rt=tt*a+.001,Mt=(tt+1)*a-.001,Gt=1-pt*a-.001,Et=1-(pt+1)*a+.001,jt=[[rt,Et],[Mt,Et],[Mt,Gt],[rt,Gt]];for(let Vt=0;Vt<4;Vt++){const Ot=O.corners[Vt];k.push(U+Ot[0]-.5,x+Ot[1],S+Ot[2]-.5),it.push(O.dir[0],O.dir[1],O.dir[2]),st.push(jt[Vt][0],jt[Vt][1]);const A=w===z.LAVA||w===z.SEA_LANTERN||w===z.TORCH_STONE?1.15:O.shade;ft.push(A,A,A)}Lt.push(Nt,Nt+1,Nt+2,Nt,Nt+2,Nt+3)}}}if(d.length>0){const R=new vn;R.setAttribute("position",new Le(d,3)),R.setAttribute("normal",new Le(h,3)),R.setAttribute("uv",new Le(u,2)),R.setAttribute("color",new Le(f,3)),R.setIndex(g);const C=new se(R,e);i.add(C)}if(_.length>0){const R=new vn;R.setAttribute("position",new Le(_,3)),R.setAttribute("normal",new Le(m,3)),R.setAttribute("uv",new Le(p,2)),R.setAttribute("color",new Le(T,3)),R.setIndex(b);const C=new se(R,n);i.add(C)}}return i}}function L(s,t,e,n,i=0){const r=new ce(s,t,e),o=new Qe({color:n,emissive:i});return new se(r,o)}function Bi({bodyColor:s=1711657,skinColor:t=14063206,hatColor:e=16107586,weaponColor:n=null,shieldColor:i=null,isHero:r=!1,isMage:o=!1,paiwanRole:a=""}={}){const l=new xe,c=a||(r?"hero":o?"shaman":"warrior"),d=t===16764840?14063206:t,h=c==="elder"?15067115:1447968,u={hero:1711657,noble:9379108,shaman:5511993,sun_priest:3022674,elder:2757657,innkeeper:2046541,crafter:2827554,warrior:s||1711657},f={hero:13184044,noble:16107586,shaman:14038060,sun_priest:3725045,elder:13184044,innkeeper:4892774,crafter:14254147,warrior:13184044},g=u[c]||s,_=f[c]||13184044,m=c==="noble"||c==="elder"?14038060:c==="sun_priest"?3725045:12069167,p=L(.24,.52,.26,1448226);p.position.set(-.14,.26,0);const T=L(.24,.52,.26,1448226);T.position.set(.14,.26,0);const b=L(.26,.16,.28,m);b.position.set(0,-.08,0);const M=L(.26,.16,.28,m);if(M.position.set(0,-.08,0),p.add(b),T.add(M),l.add(p,T),c==="shaman"||c==="sun_priest"||c==="elder"){const A=L(.56,.24,.34,g);A.position.set(0,.44,0);const ae=L(.58,.06,.35,_);ae.position.set(0,.35,0),l.add(A,ae)}const D=L(.56,.62,.3,g);D.position.set(0,.83,0),l.add(D);const R=L(.58,.11,.32,_);R.position.set(0,.58,0);const C=L(.46,.11,.32,15909176);C.position.set(0,.94,0);const U=L(.13,.13,.33,14038060);U.position.set(-.12,.77,0);const S=L(.13,.13,.33,3061874);S.position.set(.12,.77,0);const x=L(.1,.1,.34,c==="sun_priest"?16107586:3725045);x.position.set(0,.94,0);const G=L(.5,.54,.06,c==="sun_priest"?4008046:c==="innkeeper"?2578760:c==="crafter"?6044190:11018278);G.position.set(0,.82,-.18);const O=L(.52,.09,.07,15909176);O.position.set(0,.58,-.18);const Y=L(.64,.11,.32,_);Y.position.set(0,1.1,0),l.add(R,C,U,S,x,G,O,Y);const j=L(.46,.46,.46,d);j.position.set(0,1.38,0),l.add(j);const $=L(.48,.36,.1,h);$.position.set(0,1.4,-.21);const W=L(.07,.24,.3,h);W.position.set(-.23,1.42,-.05);const k=L(.07,.24,.3,h);if(k.position.set(.23,1.42,-.05),l.add($,W,k),c==="elder"){const A=L(.24,.18,.06,15067115);A.position.set(0,1.19,.23),l.add(A)}const it=L(.07,.08,.04,1710638);it.position.set(-.1,1.4,.23);const st=L(.07,.08,.04,1710638);st.position.set(.1,1.4,.23),l.add(it,st);const ft=L(.5,.15,.5,1448226);ft.position.set(0,1.56,0);const Lt=L(.46,.1,.46,2238003);Lt.position.set(0,1.64,0);const Nt=L(.38,.07,.52,c==="sun_priest"?3725045:14038060);Nt.position.set(0,1.56,0);const X=L(.2,.07,.53,16107586);if(X.position.set(0,1.56,0),l.add(ft,Lt,Nt,X),c==="hero"||c==="noble"||c==="elder"||c==="warrior"){const A=L(.06,.15,.06,16316142);A.position.set(-.14,1.62,.25),A.rotation.z=.28;const ae=L(.06,.15,.06,16316142);ae.position.set(.14,1.62,.25),ae.rotation.z=-.28,l.add(A,ae),(c==="noble"?[-.14,0,.14]:[-.1,.08]).forEach((Rt,dt)=>{const Ht=L(.055,dt===1&&c==="noble"?.46:.38,.055,2827296);Ht.position.set(Rt,1.86,-.06),Ht.rotation.z=-Rt*1.8;const yt=L(.06,.11,.06,16119285);yt.position.set(Rt*1.35,dt===1&&c==="noble"?2.08:2.02,-.06),yt.rotation.z=-Rt*1.8,l.add(Ht,yt)})}else if(c==="shaman"||c==="sun_priest"){const A=L(.14,.14,.1,16775403);A.position.set(-.22,1.62,.16);const ae=L(.14,.14,.1,16775403);ae.position.set(.22,1.62,.16);const Ut=L(.06,.06,.12,16107586);Ut.position.set(-.22,1.62,.16);const Rt=L(.06,.06,.12,16107586);Rt.position.set(.22,1.62,.16);const dt=L(.14,.14,.08,c==="sun_priest"?3725045:16739211);dt.position.set(0,1.66,.25),l.add(A,ae,Ut,Rt,dt)}else{const A=L(.14,.14,.09,16774102);A.position.set(.18,1.6,.22),l.add(A)}const tt=new xe;tt.position.set(-.38,1.06,0);const pt=L(.2,.52,.22,d);pt.position.set(0,-.22,0);const rt=L(.22,.22,.24,g);rt.position.set(0,-.06,0),tt.add(pt,rt);const Mt=new xe;Mt.position.set(.38,1.06,0);const Gt=L(.2,.52,.22,d);Gt.position.set(0,-.22,0);const Et=L(.22,.22,.24,g);Et.position.set(0,-.06,0),Mt.add(Gt,Et);const jt=new xe;jt.position.set(0,-.44,.22),Mt.add(jt);const Vt=new xe;Vt.position.set(-.14,-.26,.14),tt.add(Vt),l.add(tt,Mt);const Ot=(A,ae,Ut)=>{for(;jt.children.length;)jt.remove(jt.children[0]);for(;Vt.children.length;)Vt.remove(Vt.children[0]);const Rt=A||(c==="elder"?9132587:c==="shaman"||c==="sun_priest"?12753234:c==="crafter"?12088115:null);if(Rt)if(c==="elder"||c==="shaman"||c==="sun_priest"){const dt=L(.08,.95,.08,7029795);dt.position.set(0,.2,.06);const Ht=L(.18,.18,.18,c==="sun_priest"?3725045:16107586,3351040);Ht.position.set(0,.7,.06),jt.add(dt,Ht)}else{const dt=L(.08,.16,.08,6044190);dt.rotation.x=Math.PI/2;const Ht=L(.09,.09,.65,Rt,Rt===5105407?1065045:0);Ht.position.set(0,.06,.28),jt.add(dt,Ht)}if(ae){const dt=L(.08,.44,.36,ae);Vt.add(dt)}Ut&&Y.material.color.setHex(Ut)};return Ot(n,i,_),l.userData={leftLeg:p,rightLeg:T,leftArmPivot:tt,rightArmPivot:Mt,setGearVisual:Ot,updateFromMember(A){var dt,Ht,yt,E,v,F;const ae=(dt=A.equipment)!=null&&dt.weapon?(Ht=Ve[A.equipment.weapon])==null?void 0:Ht.color:null,Ut=(yt=A.equipment)!=null&&yt.shield?(E=Ve[A.equipment.shield])==null?void 0:E.color:null,Rt=(v=A.equipment)!=null&&v.armor?(F=Ve[A.equipment.armor])==null?void 0:F.color:_;Ot(ae,Ut,Rt)}},l}function Pp(s=!1){const t=new xe,e=L(.75,.45,.65,9132587);e.position.set(0,.225,0);const n=L(.79,.1,.69,16107586);n.position.set(0,.42,0);const i=new xe;i.position.set(0,.45,-.32);const r=L(.75,.24,.65,11038260);r.position.set(0,.12,.32);const o=L(.14,.14,.08,16766720);return o.position.set(0,.02,.65),i.add(r,o),s&&(i.rotation.x=-.95),t.add(e,n,i),t.userData={lidPivot:i,opened:s},t}function ea(s=13210443){const t=new xe,e=L(.42,.34,.72,s);e.position.set(0,.42,0);const n=L(.44,.32,.26,15785664);n.position.set(0,.43,.24);const i=L(.4,.1,.14,14038060);i.position.set(0,.56,.32);const r=L(.36,.32,.36,s);r.position.set(0,.68,.44);const o=L(.2,.14,.16,2760988);o.position.set(0,.62,.64);const a=L(.09,.16,.08,7030050);a.position.set(-.14,.88,.38);const l=L(.09,.16,.08,7030050);l.position.set(.14,.88,.38);const c=L(.06,.06,.04,1118481);c.position.set(-.11,.72,.62);const d=L(.06,.06,.04,1118481);d.position.set(.11,.72,.62);const h=L(.1,.28,.1,15785664);h.position.set(0,.6,-.4),h.rotation.x=-.5;for(const[u,f]of[[-.14,-.24],[.14,-.24],[-.14,.24],[.14,.24]]){const g=L(.12,.32,.12,10251828);g.position.set(u,.16,f),t.add(g)}return t.add(e,n,i,r,o,a,l,c,d,h),t.userData={isDog:!0,updateFromMember(){}},t}function na(s){const t=new xe,e=s.color||2856447,n=s.scale||1;if(s.model==="slime"||s.model==="king_slime"){const i=L(.82,.68,.82,e);i.position.set(0,.34,0);const r=L(.45,.26,.45,e);r.position.set(0,.78,0);const o=L(.12,.14,.06,16777215);o.position.set(-.18,.42,.42);const a=L(.06,.08,.04,1118481);a.position.set(-.18,.42,.45);const l=L(.12,.14,.06,16777215);l.position.set(.18,.42,.42);const c=L(.06,.08,.04,1118481);c.position.set(.18,.42,.45);const d=L(.28,.08,.05,13378082);if(d.position.set(0,.22,.42),t.add(i,r,o,a,l,c,d),s.model==="king_slime"){const h=L(.48,.22,.48,16766720,4469504);h.position.set(0,1,0),t.add(h)}}else if(s.model==="bat"){const i=L(.55,.55,.5,e);i.position.set(0,.9,0);const r=L(.6,.35,.08,e);r.position.set(-.55,.98,0);const o=L(.6,.35,.08,e);o.position.set(.55,.98,0);const a=L(.1,.1,.05,16767293);a.position.set(-.14,.96,.26);const l=L(.1,.1,.05,16767293);l.position.set(.14,.96,.26),t.add(i,r,o,a,l),t.userData.wings=[r,o]}else if(s.model==="golem"){const i=L(.32,.55,.32,e);i.position.set(-.22,.28,0);const r=L(.32,.55,.32,e);r.position.set(.22,.28,0);const o=L(.9,.85,.55,e);o.position.set(0,.98,0);const a=L(.45,.4,.42,e);a.position.set(0,1.6,.05);const l=L(.1,.08,.06,16729344,11149824);l.position.set(-.11,1.63,.26);const c=L(.1,.08,.06,16729344,11149824);c.position.set(.11,1.63,.26);const d=L(.32,.32,.58,s.id==="bali_sentinel"?14235704:5032432,s.id==="bali_sentinel"?6684672:671058);d.position.set(0,.98,0),d.rotation.z=Math.PI/4;const h=L(.28,.78,.28,e);h.position.set(-.62,.95,.08);const u=L(.28,.78,.28,e);u.position.set(.62,.95,.08),t.add(i,r,o,a,l,c,d,h,u)}else if(s.model==="golem_king"){const i=L(.38,.62,.38,2234396);i.position.set(-.26,.31,0);const r=L(.38,.62,.38,2234396);r.position.set(.26,.31,0);const o=L(1.08,.96,.64,e);o.position.set(0,1.1,0);const a=L(.4,.4,.68,16722731,10027008);a.position.set(0,1.1,0),a.rotation.z=Math.PI/4;const l=L(.56,.48,.52,2757659);l.position.set(0,1.84,.06);const c=L(.14,.1,.06,16720418,15597568);c.position.set(-.14,1.88,.32);const d=L(.14,.1,.06,16720418,15597568);d.position.set(.14,1.88,.32);const h=L(.62,.16,.56,16107586,5583616);h.position.set(0,2.15,.06);const u=L(.12,.34,.12,16726843,6684672);u.position.set(-.24,2.34,.06);const f=L(.12,.34,.12,16726843,6684672);f.position.set(.24,2.34,.06);const g=L(.36,.94,.36,2757659);g.position.set(-.78,1.04,.12);const _=L(.36,.94,.36,2757659);_.position.set(.78,1.04,.12),t.add(i,r,o,a,l,c,d,h,u,f,g,_)}else if(s.model==="snake"){[[0,.14,.52,.34,.24,.44],[-.14,.14,.18,.36,.24,.36],[-.22,.14,-.14,.34,.22,.36],[.06,.14,-.44,.3,.2,.36],[.24,.14,-.72,.22,.16,.34],[.12,.14,-.98,.14,.12,.26]].forEach(([h,u,f,g,_,m],p)=>{const T=L(g,_,m,e);if(T.position.set(h,u,f),t.add(T),p<5){const b=L(g*.52,.06,m*.52,s.id==="crimson_viper"?16107586:1976598);b.position.set(h,u+_/2+.02,f),b.rotation.y=Math.PI/4,t.add(b)}});const r=L(.28,.36,.28,e);r.position.set(0,.36,.64),r.rotation.x=.25;const o=L(.42,.24,.46,e);o.position.set(0,.54,.78);const a=L(.22,.18,.16,e);a.position.set(0,.56,1.04);const l=L(.08,.08,.05,16767293,8930304);l.position.set(-.16,.6,.94);const c=L(.08,.08,.05,16767293,8930304);c.position.set(.16,.6,.94);const d=L(.06,.03,.26,16726876);d.position.set(0,.48,1.2),t.add(r,o,a,l,c,d)}else if(s.model==="shrimp"){for(let u=0;u<4;u++){const f=L(.46-u*.05,.32-u*.03,.32,e);f.position.set(0,.42-u*.05,.28-u*.3),t.add(f)}const i=L(.46,.08,.24,16752488);i.position.set(0,.22,-.82);const r=L(.48,.38,.44,e);r.position.set(0,.52,.52);const o=L(.08,.08,.08,1118481);o.position.set(-.18,.64,.74);const a=L(.08,.08,.08,1118481);a.position.set(.18,.64,.74);const l=L(.04,.04,.72,16757642);l.position.set(-.2,.6,1.05),l.rotation.y=.25;const c=L(.04,.04,.72,16757642);c.position.set(.2,.6,1.05),c.rotation.y=-.25;const d=L(.18,.16,.48,16731438);d.position.set(-.34,.36,.8);const h=L(.18,.16,.48,16731438);h.position.set(.34,.36,.8);for(let u=0;u<3;u++){const f=L(.24,.08,.08,13060140);f.position.set(-.3,.18,.25-u*.28);const g=L(.24,.08,.08,13060140);g.position.set(.3,.18,.25-u*.28),t.add(f,g)}t.add(i,r,o,a,l,c,d,h)}else if(s.model==="crab"||s.model==="crab_boss"){const i=L(1.06,.36,.78,e);i.position.set(0,.36,0);const r=L(.82,.16,.56,10033966);r.position.set(0,.56,-.04);const o=L(.07,.18,.07,1118481);o.position.set(-.22,.62,.34);const a=L(.07,.18,.07,1118481);a.position.set(.22,.62,.34);const l=L(.26,.22,.42,e);l.position.set(-.58,.46,.44);const c=L(.32,.28,.38,16734830);c.position.set(-.52,.54,.76);const d=L(.26,.22,.42,e);d.position.set(.58,.46,.44);const h=L(.32,.28,.38,16734830);h.position.set(.52,.54,.76);for(let u=-1;u<=1;u++){const f=L(.42,.1,.1,9379374);f.position.set(-.68,.16,u*.26),f.rotation.z=.35;const g=L(.42,.1,.1,9379374);g.position.set(.68,.16,u*.26),g.rotation.z=-.35,t.add(f,g)}if(t.add(i,r,o,a,l,c,d,h),s.model==="crab_boss"){const u=L(.48,.2,.44,16766720,5583616);u.position.set(0,.72,-.02),t.add(u)}}else if(s.model==="spirit"){const i=L(.56,.64,.56,e,740198);i.position.set(0,.85,0);const r=L(.84,.18,.84,8055039);r.position.set(0,.52,0);const o=L(.68,.14,.68,13105151);o.position.set(0,.26,0);const a=L(.11,.11,.05,16777215,6743807);a.position.set(-.14,.92,.29);const l=L(.11,.11,.05,16777215,6743807);l.position.set(.14,.92,.29),t.add(i,r,o,a,l)}else if(s.model==="leopard"){const i=L(.54,.44,1.06,e);i.position.set(0,.58,0);for(const[u,f]of[[-.25,-.22],[-.25,.22],[.25,-.22],[.25,.22]]){const g=L(.08,.22,.24,3876892);g.position.set(u,.6,f),t.add(g)}const r=L(.4,.36,.42,e);r.position.set(0,.86,.62);const o=L(.24,.16,.16,15916994);o.position.set(0,.78,.86);const a=L(.1,.12,.06,3876892);a.position.set(-.15,1.08,.56);const l=L(.1,.12,.06,3876892);l.position.set(.15,1.08,.56);const c=L(.07,.07,.04,16769610);c.position.set(-.12,.9,.83);const d=L(.07,.07,.04,16769610);d.position.set(.12,.9,.83);const h=L(.14,.14,.82,3876892);h.position.set(0,.66,-.82),h.rotation.x=-.35;for(const[u,f]of[[-.18,-.38],[.18,-.38],[-.18,.38],[.18,.38]]){const g=L(.15,.4,.15,e);g.position.set(u,.2,f),t.add(g)}t.add(i,r,o,a,l,c,d,h)}else if(s.model==="dragon"){const i=L(.75,.65,1.15,e);i.position.set(0,.75,0);const r=L(.38,.55,.38,e);r.position.set(0,1.25,.52);const o=L(.52,.42,.65,e);o.position.set(0,1.56,.78);const a=L(.1,.28,.1,16107586);a.position.set(-.18,1.86,.62);const l=L(.1,.28,.1,16107586);l.position.set(.18,1.86,.62);const c=L(.1,.08,.06,16726843,11141120);c.position.set(-.22,1.6,1.08);const d=L(.1,.08,.06,16726843,11141120);d.position.set(.22,1.6,1.08);const h=L(.95,.55,.1,e);h.position.set(-.85,1.15,-.05);const u=L(.95,.55,.1,e);u.position.set(.85,1.15,-.05);const f=L(.28,.25,.85,e);f.position.set(0,.62,-.95),t.add(i,r,o,a,l,c,d,h,u,f),t.userData.wings=[h,u]}else if(s.model==="humanoid"){const i=Bi({bodyColor:e,skinColor:e,hatColor:3357517,weaponColor:11582151});t.add(i)}else if(s.model==="boar"){const i=L(.68,.52,.96,e);i.position.set(0,.52,0);const r=L(.22,.12,.85,2497817);r.position.set(0,.82,-.02);const o=L(.54,.46,.48,e);o.position.set(0,.6,.58);const a=L(.32,.2,.16,13076859);a.position.set(0,.48,.86);const l=L(.06,.18,.06,16249830);l.position.set(-.18,.56,.85),l.rotation.z=.25;const c=L(.06,.18,.06,16249830);c.position.set(.18,.56,.85),c.rotation.z=-.25;const d=L(.12,.14,.08,2497817);d.position.set(-.22,.88,.5);const h=L(.12,.14,.08,2497817);h.position.set(.22,.88,.5);const u=L(.07,.07,.04,1118481);u.position.set(-.18,.68,.82);const f=L(.07,.07,.04,1118481);f.position.set(.18,.68,.82);for(const[g,_]of[[-.22,-.32],[.22,-.32],[-.22,.32],[.22,.32]]){const m=L(.16,.3,.16,2497817);m.position.set(g,.15,_),t.add(m)}if(s.id==="rock_boar"||s.isBoss)for(const g of[-.22,.02,.24]){const _=L(.71,.28,.1,15916736);_.position.set(0,.58,g),t.add(_)}if(s.isBoss){const g=L(.38,.18,.38,16766720,5583616);g.position.set(0,.96,.56),t.add(g)}t.add(i,r,o,a,l,c,d,h,u,f)}else if(s.model==="muntjac"){const i=L(.46,.38,.78,e);i.position.set(0,.58,0);const r=L(.36,.1,.64,15785664);r.position.set(0,.39,0);const o=L(.22,.32,.22,e);o.position.set(0,.84,.34);const a=L(.3,.28,.38,e);a.position.set(0,1.02,.5);const l=L(.08,.18,.06,e);l.position.set(-.14,1.2,.42);const c=L(.08,.18,.06,e);c.position.set(.14,1.2,.42);const d=L(.04,.16,.04,14207144);d.position.set(-.07,1.22,.5);const h=L(.04,.16,.04,14207144);h.position.set(.07,1.22,.5);const u=L(.06,.06,.04,1710618);u.position.set(-.13,1.05,.64);const f=L(.06,.06,.04,1710618);f.position.set(.13,1.05,.64);for(const[g,_]of[[-.15,-.28],[.15,-.28],[-.15,.28],[.15,.28]]){const m=L(.11,.42,.11,7551518);m.position.set(g,.21,_),t.add(m)}t.add(i,r,o,a,l,c,d,h,u,f)}else if(s.model==="serow"){const i=L(.58,.5,.92,e);i.position.set(0,.68,0);const r=L(.42,.36,.36,15260088);r.position.set(0,.88,.34);const o=L(.38,.36,.44,2894639);o.position.set(0,1.12,.54);const a=L(.06,.28,.07,1315864);a.position.set(-.11,1.38,.46),a.rotation.x=-.38;const l=L(.06,.28,.07,1315864);l.position.set(.11,1.38,.46),l.rotation.x=-.38;const c=L(.08,.16,.06,e);c.position.set(-.2,1.22,.44);const d=L(.08,.16,.06,e);d.position.set(.2,1.22,.44);const h=L(.07,.07,.04,16765286);h.position.set(-.16,1.15,.74);const u=L(.07,.07,.04,16765286);u.position.set(.16,1.15,.74);for(const[f,g]of[[-.19,-.34],[.19,-.34],[-.19,.34],[.19,.34]]){const _=L(.15,.46,.15,2762796);_.position.set(f,.23,g),t.add(_)}t.add(i,r,o,a,l,c,d,h,u)}else if(s.model==="sambar"){const i=L(.62,.52,1.06,e);i.position.set(0,.82,0);const r=L(.14,.18,.12,15920608);r.position.set(0,.96,-.56);const o=L(.28,.48,.28,e);o.position.set(0,1.18,.44);const a=L(.36,.34,.46,e);a.position.set(0,1.44,.62);const l=L(.1,.2,.06,e);l.position.set(-.22,1.56,.5);const c=L(.1,.2,.06,e);c.position.set(.22,1.56,.5);const d=L(.06,.46,.06,15260088);d.position.set(-.12,1.78,.52),d.rotation.z=.2;const h=L(.05,.22,.05,15260088);h.position.set(-.2,1.88,.62),h.rotation.x=.55;const u=L(.06,.46,.06,15260088);u.position.set(.12,1.78,.52),u.rotation.z=-.2;const f=L(.05,.22,.05,15260088);f.position.set(.2,1.88,.62),f.rotation.x=.55;const g=L(.07,.07,.04,1710618);g.position.set(-.16,1.47,.82);const _=L(.07,.07,.04,1710618);_.position.set(.16,1.47,.82);for(const[m,p]of[[-.2,-.4],[.2,-.4],[-.2,.4],[.2,.4]]){const T=L(.14,.58,.14,4534048);T.position.set(m,.29,p),t.add(T)}t.add(i,r,o,a,l,c,d,h,u,f,g,_)}else{const i=L(.62,.42,.9,e);i.position.set(0,.52,0);const r=L(.42,.38,.42,e);r.position.set(0,.74,.54);const o=L(.08,.08,.05,16724787);o.position.set(-.12,.78,.75);const a=L(.08,.08,.05,16724787);a.position.set(.12,.78,.75);for(const[l,c]of[[-.22,-.32],[.22,-.32],[-.22,.32],[.22,.32]]){const d=L(.16,.36,.16,e);d.position.set(l,.18,c),t.add(d)}t.add(i,r,o,a)}return t.scale.setScalar(n),t}function fi(s,t,e=8,n=!0){const i=s.userData||{};if(i.wings&&(i.wings[0].rotation.z=Math.sin(t*9)*.45,i.wings[1].rotation.z=-Math.sin(t*9)*.45),!i.leftLeg||!i.rightLeg)return;const r=n?.55:0,o=Math.sin(t*e)*r;i.leftLeg.rotation.x=o,i.rightLeg.rotation.x=-o,i.leftArmPivot.rotation.x=-o*.8,i.rightArmPivot.rotation.x=o*.8}const Eo={english:[{diff:"easy",q:"英文單字「adventure」的中文意思是？",a:"冒險",wrong:["魔法","休息","交易"],exp:"adventure 意為「冒險、奇遇」。"},{diff:"easy",q:"英文單字「shield」的中文意思是？",a:"盾牌",wrong:["長劍","藥水","頭盔"],exp:"shield 是盾牌；sword 是劍。"},{diff:"easy",q:"「勇氣」的英文是哪一個？",a:"courage",wrong:["curtain","custom","cushion"],exp:"courage 表示勇氣。"},{diff:"easy",q:"下列哪一個單字代表「寶藏」？",a:"treasure",wrong:["measure","pleasure","pressure"],exp:"treasure 是財寶、寶藏。"},{diff:"easy",q:"「desert」與「dessert」的差別，哪個是指「沙漠」？",a:"desert",wrong:["dessert","deserve","design"],exp:"desert 一個 s 是沙漠；dessert 兩個 s 是甜點。"},{diff:"normal",q:"「He ___ to the castle yesterday.」空格應填入？",a:"went",wrong:["go","goes","going"],exp:"yesterday 為過去時間，動詞 go 用過去式 went。"},{diff:"normal",q:"英文單字「labyrinth」的意思是？",a:"迷宮",wrong:["城堡","海洋","山脈"],exp:"labyrinth 指複雜曲折的迷宮。"},{diff:"normal",q:"「Knowledge is power.」這句諺語的意思是？",a:"知識就是力量",wrong:["時間就是金錢","團結力量大","失敗為成功之母"],exp:"knowledge (知識) + power (力量)。"},{diff:"normal",q:"下列哪個字是「companion」的同義詞？",a:"partner",wrong:["enemy","stranger","rival"],exp:"companion 與 partner 都代表同伴、夥伴。"},{diff:"normal",q:"「If it rains tomorrow, we ___ stay at the inn.」應填？",a:"will",wrong:["did","were","had"],exp:"條件句「若明天下雨」，主句用未來式 will。"},{diff:"hard",q:"英文單字「resilient」最接近下列哪個意思？",a:"有韌性、能快速恢復的",wrong:["脆弱易碎的","傲慢無禮的","猶豫不決的"],exp:"resilient 指有彈性、遇到挫折能迅速復原的。"},{diff:"hard",q:"「Not only the hero but also his friends ___ ready.」應填？",a:"are",wrong:["is","was","has"],exp:"not only A but also B 連接主詞時，動詞隨較近的 B (his friends) 用複數 are。"},{diff:"hard",q:"「persevere」的中文意思是？",a:"堅持不懈",wrong:["中途放棄","預先警告","隨意保存"],exp:"persevere 意為面對困難仍堅持不懈。"},{diff:"hard",q:"「ephemeral」用來形容事物時，代表什麼性質？",a:"短暫的、朝生暮死的",wrong:["永恆不滅的","龐大無比的","深不可測的"],exp:"ephemeral 意為短暫的、轉瞬即逝的。"}],chinese:[{diff:"easy",q:"成語「畫蛇添足」是用來比喻什麼？",a:"多此一舉，反而壞事",wrong:["畫技非常高超","做事非常謹慎","動作十分迅速"],exp:"蛇本來沒有腳，硬畫上腳反而失去原本的好處，比喻多此一舉。"},{diff:"easy",q:"「一箭雙鵰」比喻做一件事同時達到幾個目的？",a:"兩個目的",wrong:["三個目的","四個目的","沒有目的"],exp:"射出一支箭同時打中兩隻鵰，比喻一舉兩得。"},{diff:"easy",q:"「亡羊補牢」的下一句常接什麼？",a:"為時未晚",wrong:["為時已晚","功虧一簣","雪上加霜"],exp:"亡羊補牢，猶未為晚，比喻發現錯誤及時補救還來得及。"},{diff:"easy",q:"下列哪個成語形容「讀書非常用功、廢寢忘食」？",a:"懸梁刺股",wrong:["守株待兔","井底之蛙","掩耳盜鈴"],exp:"懸梁刺股形容極為刻苦勤學。"},{diff:"normal",q:"「不入虎穴，焉得虎子」告訴我們什麼道理？",a:"不歷經艱險，就難以獲得成功",wrong:["不要接近危險的動物","老虎是很聰明的動物","凡事應該退一步海闊天空"],exp:"比喻必須親身冒險、深入實踐，才能取得重大成果。"},{diff:"normal",q:"「杯弓蛇影」常用來形容人怎麼樣？",a:"疑神疑鬼、自相驚擾",wrong:["酒量非常好","擅長射箭技巧","非常熱情好客"],exp:"把酒杯中弓的倒影誤以為是蛇，比喻疑神疑鬼。"},{diff:"normal",q:"唐詩「床前明月光，疑是地上霜」的作者是誰？",a:"李白",wrong:["杜甫","白居易","王維"],exp:"出自詩仙李白的《靜夜思》。"},{diff:"normal",q:"成語「破釜沉舟」典故與哪位歷史人物有關？",a:"項羽",wrong:["劉邦","韓信","諸葛亮"],exp:"鉅鹿之戰時項羽鑿沉渡船、砸破飯鍋，示必死決心。"},{diff:"hard",q:"下列哪一句成語「沒有」錯別字？",a:"按部就班",wrong:["按步就班","再接再勵","迫不急待"],exp:"正確寫法為：按部就班、再接再厲、迫不及待。"},{diff:"hard",q:"「問君能有幾多愁？恰似一江春水向東流。」出自哪位詞人？",a:"李煜（南唐後主）",wrong:["蘇軾","辛棄疾","李清照"],exp:"出自南唐後主李煜的《虞美人》。"},{diff:"hard",q:"《史記》的作者是誰，且該書屬於哪種體例？",a:"司馬遷，紀傳體通史",wrong:["司馬光，編年體通史","班固，斷代史","陳壽，國別史"],exp:"司馬遷著《史記》，為中國第一部紀傳體通史。"},{diff:"hard",q:"成語「韋編三絕」原本形容誰讀《易經》極為勤奮？",a:"孔子",wrong:["孟子","老子","莊子"],exp:"孔子晚年喜讀《周易》，把穿聯竹簡的皮繩翻斷了好幾次。"}],science:[{diff:"easy",q:"在標準大氣壓下，純水在攝氏幾度會結冰？",a:"0°C",wrong:["10°C","-10°C","100°C"],exp:"純水的凝固點（冰點）在 1 大氣壓下為 0°C。"},{diff:"easy",q:"植物行光合作用時，主要會吸收哪種氣體並釋放氧氣？",a:"二氧化碳",wrong:["氮氣","氫氣","一氧化碳"],exp:"植物吸收二氧化碳與水，利用光能合成葡萄糖並釋放氧氣。"},{diff:"easy",q:"太陽系中體積最大的行星是哪一顆？",a:"木星",wrong:["土星","地球","火星"],exp:"木星是太陽系八大行星中體積與質量最大的一顆。"},{diff:"easy",q:"人體血液中負責攜帶氧氣的主要細胞是？",a:"紅血球",wrong:["白血球","血小板","神經元"],exp:"紅血球含有血紅素，負責將氧氣運送至全身。"},{diff:"normal",q:"聲音無法在下列哪一種環境中傳播？",a:"真空（外太空）",wrong:["水中","鋼鐵中","空氣中"],exp:"聲音是機械波，需要介質才能傳播，無法在真空中傳遞。"},{diff:"normal",q:"地球大氣層中含量最多的氣體是什麼？",a:"氮氣（約 78%）",wrong:["氧氣（約 78%）","二氧化碳","氬氣"],exp:"大氣中約 78% 為氮氣，21% 為氧氣。"},{diff:"normal",q:"火山噴發出的熾熱岩漿冷卻凝固後，形成的岩石稱為？",a:"火成岩（如玄武岩、花崗岩）",wrong:["沉積岩","變質岩","石灰岩"],exp:"岩漿冷卻結晶形成火成岩。"},{diff:"normal",q:"鯨魚和海豚雖然生活在海洋裡，但牠們屬於哪一類動物？",a:"哺乳類",wrong:["魚類","兩生類","爬蟲類"],exp:"鯨豚用肺呼吸、胎生且以乳汁哺育幼崽，屬於哺乳類。"},{diff:"hard",q:"光在真空中的傳播速度大約是每秒多少公里？",a:"約 30 萬公里",wrong:["約 3 萬公里","約 340 公尺","約 300 萬公里"],exp:"光速約為 299,792 公里/秒（約 3×10⁸ m/s）。"},{diff:"hard",q:"化學元素週期表中，符號「Fe」與「Au」分別代表什麼金屬？",a:"鐵 與 金",wrong:["氟 與 銀","鐵 與 銀","銅 與 金"],exp:"Fe 來自拉丁文 Ferrum（鐵），Au 來自 Aurum（金）。"},{diff:"hard",q:"潛水員在深海承受極大水壓，每下潛約 10 公尺，水壓大約增加多少？",a:"約 1 大氣壓",wrong:["約 0.1 大氣壓","約 10 大氣壓","幾乎不變"],exp:"海水密度下，約每深 10 公尺增加 1 個大氣壓 (atm)。"}],geography:[{diff:"easy",q:"世界上面積最大的洲是哪一個？",a:"亞洲",wrong:["非洲","北美洲","歐洲"],exp:"亞洲面積約 4,458 萬平方公里，是世界最大洲。"},{diff:"easy",q:"世界上面積最大的沙漠（不含極地冰漠）是？",a:"撒哈拉沙漠",wrong:["戈壁沙漠","塔克拉瑪干沙漠","阿塔卡馬沙漠"],exp:"位於北非的撒哈拉沙漠是世界最大的熱帶沙漠。"},{diff:"easy",q:"台灣最高的山峰是哪一座？",a:"玉山",wrong:["雪山","阿里山","合歡山"],exp:"玉山主峰海拔 3,952 公尺，為台灣及東北亞第一高峰。"},{diff:"easy",q:"地球四大洋中，面積最大且最深的大洋是？",a:"太平洋",wrong:["大西洋","印度洋","北冰洋"],exp:"太平洋覆蓋地球約三分之一面積，且有最深的馬里亞納海溝。"},{diff:"normal",q:"古埃及文明發源於哪一條世界長河流域？",a:"尼羅河",wrong:["亞馬遜河","幼發拉底河","多瑙河"],exp:"尼羅河定期氾濫帶來肥沃淤泥，孕育了古埃及文明。"},{diff:"normal",q:"日本的首都是東京，那麼日本海拔最高的火山是？",a:"富士山",wrong:["阿蘇山","櫻島","淺間山"],exp:"富士山海拔 3,776 公尺，是日本最高峰與著名休火山。"},{diff:"normal",q:"連結地中海與紅海的重要人工運河是？",a:"蘇伊士運河",wrong:["巴拿馬運河","京杭大運河","基爾運河"],exp:"蘇伊士運河位於埃及，大幅縮短歐亞航程。"},{diff:"normal",q:"大堡礁（Great Barrier Reef）這座世界最大珊瑚礁群位於哪國？",a:"澳洲",wrong:["印尼","巴西","菲律賓"],exp:"大堡礁位於澳洲東北部昆士蘭省外海。"},{diff:"hard",q:"地理大發現時期，誰率領船隊完成人類史上首次環球航行（本人中途逝於菲律賓）？",a:"麥哲倫",wrong:["哥倫布","達伽馬","庫克船長"],exp:"麥哲倫船隊於 1519-1522 年完成首次環球航行。"},{diff:"hard",q:"「經度 0 度」本初子午線通過哪個國家的格林威治天文台？",a:"英國",wrong:["法國","美國","瑞士"],exp:"1884 年國際會議確定以英國倫敦格林威治天文台為本初子午線。"},{diff:"hard",q:"世界上平均海拔最高、有「世界屋脊」之稱的高原是？",a:"青藏高原",wrong:["巴西高原","德干高原","雲貴高原"],exp:"青藏高原平均海拔超過 4,000 公尺。"}]};function ie(s,t){return Math.floor(Math.random()*(t-s+1))+s}function Ip(s){const t=ie(0,3);let e="",n=0,i="";if(s==="easy")if(t<=1){const l=ie(12,65),c=ie(8,49);if(Math.random()<.5)n=l+c,e=`計算：${l} + ${c} = ?`,i=`${l} + ${c} = ${n}。`;else{const d=Math.max(l,c),h=Math.min(l,c);n=d-h,e=`計算：${d} - ${h} = ?`,i=`${d} - ${h} = ${n}。`}}else if(t===2){const l=ie(3,12),c=ie(3,12);n=l*c,e=`計算：${l} × ${c} = ?`,i=`九九乘法／乘積：${l} × ${c} = ${n}。`}else{const l=ie(2,9),c=ie(3,12),d=l*c;n=c,e=`一袋金幣有 ${d} G，平分給 ${l} 位冒險者，每人可得幾 G？`,i=`${d} ÷ ${l} = ${n} G。`}else if(s==="normal")if(t===0){const l=ie(12,28),c=ie(4,15),d=ie(5,25);n=l*c+d,e=`先乘除後加減：${l} × ${c} + ${d} = ?`,i=`先算 ${l} × ${c} = ${l*c}，再加上 ${d} 等於 ${n}。`}else if(t===1){const l=ie(4,18),c=ie(2,5),d=ie(3,15),h=c*l+d;n=l,e=`解一元一次方程式：${c}x + ${d} = ${h}，請問 x = ?`,i=`${c}x = ${h-d}，所以 x = ${n}。`}else if(t===2){const l=ie(2,9)*50,c=[10,20,25,30,50][ie(0,4)];n=l-l*c/100,e=`武器店特賣！原價 ${l} G 的防具打折降價 ${c}%，特價是多少 G？`,i=`折扣 ${l*c/100} G，${l} - ${l*c/100} = ${n} G。`}else{const l=ie(5,14),c=ie(4,12);n=l*c,e=`一個方塊房間長 ${l} 格、寬 ${c} 格，地板面積共有多少格？`,i=`長方形面積 = 長 × 寬 = ${l} × ${c} = ${n}。`}else if(t===0){const l=ie(2,9),c=ie(3,8);n=l*l+c*c,e=`計算平方和：${l}² + ${c}² = ?`,i=`${l}² = ${l*l}，${c}² = ${c*c}，相加為 ${n}。`}else if(t===1){const l=ie(2,6),c=ie(3,7);n=l+c*4,e=`觀察等差數列規律：${l}, ${l+c}, ${l+c*2}, ${l+c*3}, ( ? )`,i=`公差為 +${c}，下一項為 ${l+c*3} + ${c} = ${n}。`}else if(t===2){const l=ie(6,15)*2,c=ie(5,14);n=l*c/2,e=`三角形祭壇底邊長 ${l} 公尺、高 ${c} 公尺，面積是多少平方公尺？`,i=`三角形面積 = 底 × 高 ÷ 2 = ${l} × ${c} ÷ 2 = ${n}。`}else{const l=ie(4,9)*10,c=ie(2,5),d=ie(15,45);n=l*c+d,e=`馬車以每小時 ${l} 公里行駛 ${c} 小時後，又走了 ${d} 公里，總共走了幾公里？`,i=`${l} × ${c} + ${d} = ${n} 公里。`}const r=new Set,o=[-10,-5,-3,-2,-1,1,2,3,4,5,8,10,12];let a=0;for(;r.size<3&&a<50;){a++;const l=o[ie(0,o.length-1)],c=n+l;c!==n&&c>=0&&r.add(String(c))}for(;r.size<3;)r.add(String(n+r.size+7));return{category:"數學",question:e,correct:String(n),wrong:Array.from(r),explanation:i}}const Dp={math:"數學",english:"英文",chinese:"國語成語",science:"自然科學",geography:"地理歷史"};function Up(s="all",t="normal"){let e=s;if(s==="all"){const o=["math","english","chinese","science","geography"];e=o[ie(0,o.length-1)]}let n;if(e==="math")n=Ip(t);else{const o=Eo[e]||Eo.science,a=o.filter(d=>d.diff===t),l=a.length>0?a:o,c=l[ie(0,l.length-1)];n={category:Dp[e],question:c.q,correct:c.a,wrong:[...c.wrong],explanation:c.exp}}const i=[n.correct,...n.wrong];for(let o=i.length-1;o>0;o--){const a=Math.floor(Math.random()*(o+1));[i[o],i[a]]=[i[a],i[o]]}const r=i.indexOf(n.correct);return{category:n.category,question:n.question,options:i,correctIndex:r,explanation:n.explanation}}const Np="https://qvepxxnikggexobibsvw.supabase.co",To="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InF2ZXB4eG5pa2dnZXhvYmlic3Z3Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzYwMzk1OTQsImV4cCI6MjA5MTYxNTU5NH0.XZ44sLqdgtQ9UMx2mNZfI-SyxwRVXQFNr90kpGdrFWE",Us={beginner:"初級",intermediate:"中級",advanced:"高級",literacy:"素養題"};let _n=null,ps=null;async function al(){if(_n)return _n;if(!ps){const t=`${"./".endsWith("/")?"./":".//"}exam-bank.json`;ps=fetch(t).then(e=>{if(!e.ok)throw new Error(`HTTP ${e.status}`);return e.json()}).then(e=>(_n=e,e)).catch(e=>(console.warn("無法載入考古題庫 /exam-bank.json:",e),ps=null,{students:{},nodeDescriptions:{},questionBank:{}}))}return ps}async function Rs(s,t={},e=3e3){const n=new AbortController,i=setTimeout(()=>n.abort(),e);try{const r=await fetch(`${Np}/rest/v1/${s}`,{...t,signal:n.signal,headers:{apikey:To,Authorization:`Bearer ${To}`,"Content-Type":"application/json",...t.headers||{}}});if(!r.ok)throw new Error(`Supabase HTTP ${r.status}`);const o=await r.text();return o?JSON.parse(o):null}finally{clearTimeout(i)}}function ga(s){var t;return((t=_n==null?void 0:_n.nodeDescriptions)==null?void 0:t[s])||s}async function Op(s){var c;const t=String(s||"").trim().toLowerCase();if(!t)return null;const e=await al();let n=null;try{const d=await Rs(`students?id=eq.${encodeURIComponent(t)}&select=*`);if(Array.isArray(d)&&d.length>0){const h=d[0];n={id:h.id,name:h.name,fullName:`${h.id} ${h.name}`,rawWeakNodes:Array.isArray(h.weak_nodes)?h.weak_nodes:[],teacherId:h.teacher_id||"admin",source:"cloud"}}}catch{}if(!n&&((c=e.students)!=null&&c[t])){const d=e.students[t];n={id:t,name:d.name,fullName:d.fullName||`${t} ${d.name}`,rawWeakNodes:Array.isArray(d.weakNodes)?d.weakNodes:[],teacherId:d.teacher_id||"admin",source:"local"}}if(!n)return null;const i={};for(const d of n.rawWeakNodes){const h=String(d).trim().toUpperCase();h&&(i[h]=(i[h]||0)+1)}const r=Object.keys(i).sort((d,h)=>i[h]-i[d]),o=JSON.parse(localStorage.getItem(`quiz_progress_${t}`)||"{}");let a={};try{const d=await Rs(`practice_progress?student_id=eq.${encodeURIComponent(t)}&select=*`);if(Array.isArray(d))for(const h of d)a[`${h.node_code}_${h.level}`]=h.is_completed,a[`${h.node_code}_${h.level}_score`]=h.last_score}catch{}const l=JSON.parse(localStorage.getItem(`mc_dq_node_stats_${t}`)||"{}");return{...n,weakWeights:i,uniqueWeakNodes:r,progress:{...o,...a},gameNodeStats:l,pendingSync:{}}}function Cs(s,t="normal"){if(Us[s])return s;const e=s==="auto"?t:s;return e==="easy"?"beginner":e==="hard"?"advanced":"intermediate"}function Bp(s,t){var r,o;const e=(_n==null?void 0:_n.questionBank)||{};let n=String(s||"").trim().toUpperCase();for(;n;){const a=(r=e[n])==null?void 0:r[t];if(Array.isArray(a)&&a.length>0)return{questions:a,matchedCode:n};const l=n.split("-");if(l.length<=1)break;l.pop(),n=l.join("-")}const i=String(s||"").trim().toUpperCase();for(const a of["beginner","intermediate","advanced","literacy"]){const l=(o=e[i])==null?void 0:o[a];if(Array.isArray(l)&&l.length>0)return{questions:l,matchedCode:i}}return{questions:[],matchedCode:null}}const di=new Set;function Fp(s,t="auto",e="beginner"){var f;if(!s||!s.uniqueWeakNodes||s.uniqueWeakNodes.length===0)return null;let n=[];Array.isArray(t)?n=t.filter(g=>s.uniqueWeakNodes.includes(g)):t&&t!=="auto"&&s.uniqueWeakNodes.includes(t)&&(n=[t]),n.length===0&&(n=[...s.uniqueWeakNodes]);let i=n[0];if(n.length>1){const g=n.filter(p=>{var T;return((T=s.progress)==null?void 0:T[`${p}_${e}`])!==!0}),_=g.length>0?g:n,m=[];for(const p of _){const T=((f=s.weakWeights)==null?void 0:f[p])||1;for(let b=0;b<T;b++)m.push(p)}i=m[Math.floor(Math.random()*m.length)]}const{questions:r,matchedCode:o}=Bp(i,e);if(r.length===0)return null;let a=r.filter(g=>!di.has(g.q));a.length===0&&(di.clear(),a=r);const l=a[Math.floor(Math.random()*a.length)];if(di.add(l.q),di.size>40){const g=di.values().next().value;di.delete(g)}const c=l.options.map((g,_)=>({text:g,isCorrect:_===l.correct}));for(let g=c.length-1;g>0;g--){const _=Math.floor(Math.random()*(g+1));[c[g],c[_]]=[c[_],c[g]]}const d=c.findIndex(g=>g.isCorrect),h=ga(i),u=Us[e]||"初級";return{category:`${i} · ${u}`,nodeCode:i,matchedCode:o,nodeDesc:h,examLevel:e,question:`【${h}】
${l.q}`,options:c.map(g=>g.text),correctIndex:d,explanation:l.exp||"請參考題意與計算步驟。"}}async function kp(s,t,e,n){if(!s||!t)return null;const i=s.gameNodeStats[t]||{attempts:0,correct:0};i.attempts+=1,n&&(i.correct+=1),s.gameNodeStats[t]=i,localStorage.setItem(`mc_dq_node_stats_${s.id}`,JSON.stringify(s.gameNodeStats));const r=`${t}_${e}`,o=s.pendingSync[r]||{total:0,correct:0,startTime:Date.now()};if(o.total+=1,n&&(o.correct+=1),s.pendingSync[r]=o,o.total>=5){const a=o.correct,l=o.total,c=Math.max(5,Math.round((Date.now()-o.startTime)/1e3));delete s.pendingSync[r];const d=await zp(s,t,e,a,l,c);return{batchCompleted:!0,nodeCode:t,level:e,score:a,total:l,synced:d}}return{batchCompleted:!1,count:o.total}}async function zp(s,t,e,n,i,r=30){if(!s)return!1;const o=`${n}/${i}`,a=`${Math.round(n/i*100)}%`;s.progress[`${t}_${e}`]=!0,s.progress[`${t}_${e}_score`]=o,localStorage.setItem(`quiz_progress_${s.id}`,JSON.stringify(s.progress));try{return await Rs("practice_progress?on_conflict=student_id,node_code,level",{method:"POST",headers:{Prefer:"resolution=merge-duplicates"},body:JSON.stringify({student_id:s.id,node_code:t,level:e,is_completed:!0,last_score:o,teacher_id:s.teacherId||"admin",updated_at:new Date().toISOString()})}),await Rs("quiz_logs",{method:"POST",body:JSON.stringify([{student_id:s.id,name:s.name,node_code:t,level:e,score:o,accuracy:a,duration:r,teacher_id:s.teacherId||"admin",created_at:new Date().toISOString()}])}),!0}catch(l){return console.warn("雲端同步進度失敗（已保留本地紀錄）:",l.message),!1}}class Hp{constructor(){this.ctx=null,this.enabled=!0,this.bgmInterval=null,this.bgmMode="none",this.stepIdx=0}ensureCtx(){if(!this.enabled)return null;if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;t&&(this.ctx=new t)}return this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.ctx}playTone(t,e=.12,n="square",i=.08,r=0){const o=this.ensureCtx();if(!o)return;const a=o.currentTime+r,l=o.createOscillator(),c=o.createGain();l.type=n,l.frequency.setValueAtTime(t,a),c.gain.setValueAtTime(i,a),c.gain.exponentialRampToValueAtTime(.001,a+e),l.connect(c),c.connect(o.destination),l.start(a),l.stop(a+e+.02)}cursor(){this.playTone(660,.05,"square",.05)}confirm(){this.playTone(523,.07,"square",.06,0),this.playTone(784,.1,"square",.06,.06)}cancel(){this.playTone(340,.08,"triangle",.07,0),this.playTone(240,.1,"triangle",.07,.06)}jump(){const t=this.ensureCtx();if(!t)return;const e=t.currentTime,n=t.createOscillator(),i=t.createGain();n.type="triangle",n.frequency.setValueAtTime(220,e),n.frequency.exponentialRampToValueAtTime(480,e+.13),i.gain.setValueAtTime(.08,e),i.gain.exponentialRampToValueAtTime(.001,e+.14),n.connect(i),i.connect(t.destination),n.start(e),n.stop(e+.15)}slash(){this.playTone(420,.05,"sawtooth",.09,0),this.playTone(220,.09,"sawtooth",.08,.04)}hit(){this.playTone(130,.12,"sawtooth",.12,0),this.playTone(85,.14,"square",.1,.04)}critical(){this.playTone(587,.07,"square",.1,0),this.playTone(880,.09,"square",.1,.06),this.playTone(1174,.18,"square",.1,.12)}spell(){[440,554,659,880].forEach((e,n)=>this.playTone(e,.09,"sine",.08,n*.05))}heal(){[523,659,784,1046].forEach((e,n)=>this.playTone(e,.14,"triangle",.09,n*.07))}chest(){[523,659,784,1046].forEach((e,n)=>this.playTone(e,.16,"square",.08,n*.09))}quizCorrect(){this.playTone(659,.08,"triangle",.09,0),this.playTone(987,.16,"triangle",.09,.08)}quizWrong(){this.playTone(230,.14,"sawtooth",.08,0),this.playTone(180,.22,"sawtooth",.08,.12)}battleStart(){[330,392,494,659,784].forEach((e,n)=>this.playTone(e,.08,"square",.08,n*.05))}victory(){const t=[523,523,523,659,587,659,784],e=[0,.12,.24,.38,.56,.7,.86];t.forEach((n,i)=>this.playTone(n,.18,"square",.08,e[i]))}levelUp(){[523,587,659,784,1046].forEach((e,n)=>this.playTone(e,.2,"triangle",.1,n*.11))}setBgm(t){if(this.bgmMode===t||(this.bgmMode=t,this.bgmInterval&&(clearInterval(this.bgmInterval),this.bgmInterval=null),!this.enabled||t==="none"))return;this.stepIdx=0;const e=[261,329,392,329,440,392,349,329,293,349,440,392,329,293,261,0],n=[330,330,392,440,494,440,392,330,293,330,392,494,587,523,494,392],i=t==="battle"?190:320,r=t==="battle"?n:e;this.bgmInterval=setInterval(()=>{if(!this.enabled)return;const o=r[this.stepIdx%r.length];this.stepIdx++,o>0&&this.playTone(o,i/1400,t==="battle"?"square":"triangle",.025)},i)}toggle(){if(this.enabled=!this.enabled,!this.enabled&&this.bgmInterval)clearInterval(this.bgmInterval),this.bgmInterval=null;else if(this.enabled&&this.bgmMode!=="none"){const t=this.bgmMode;this.bgmMode="none",this.setBgm(t)}return this.enabled}}const bt=new Hp;function Gp({subject:s="all",difficulty:t="normal",biomeDiff:e="normal",actionLabel:n="⚔️ 攻擊詠唱",state:i,showToast:r=null}){return new Promise(o=>{let a=null,l=!1;if(s==="weakness"&&i.student){const R=Cs(t,e),C=Array.isArray(i.selectedWeakNodes)&&i.selectedWeakNodes.length>0?i.selectedWeakNodes:i.targetWeakNode||"auto";a=Fp(i.student,C,R),a&&(l=!0)}a||(a=Up(s==="weakness"?"math":s,t==="beginner"?"easy":t==="advanced"||t==="literacy"?"hard":t==="intermediate"?"normal":t==="auto"?e:t));const c=document.getElementById("quiz-modal"),d=document.getElementById("quiz-badge"),h=document.getElementById("quiz-action-label"),u=document.getElementById("quiz-timer-text"),f=document.getElementById("quiz-question"),g=document.getElementById("quiz-options"),_=document.getElementById("quiz-feedback");d.textContent=a.category,h.textContent=`${n}（連對 ${i.quizStreak}）`,u.textContent="∞ 不限時",f.textContent=a.question,_.classList.add("hidden"),_.textContent="",g.innerHTML="",c.classList.remove("hidden");const m=l?12e3:7e3,p=performance.now();let T=!1;const b=()=>{window.removeEventListener("keydown",D)},M=R=>{if(T)return;T=!0,b();const C=performance.now()-p,U=R===a.correctIndex;if(Array.from(g.querySelectorAll("button")).forEach((x,w)=>{x.disabled=!0,w===a.correctIndex?x.classList.add("correct"):w===R&&x.classList.add("wrong")}),l&&i.student&&a.nodeCode&&kp(i.student,a.nodeCode,a.examLevel,U).then(x=>{x!=null&&x.batchCompleted&&r&&r(`🎯 完成【${a.nodeCode}】5題弱點特訓（答對 ${x.score}/${x.total}）${x.synced?" ☁️ 已同步至考古題系統":" 💾 已存本機"}`)}),U){i.quizStreak+=1,i.quizCorrectTotal+=1,bt.quizCorrect();const w=C<=m||i.quizStreak>=3;_.innerHTML=`<strong style="color:#4be384">✅ 答對了！</strong>${w?" ⚡ <strong>連擊／精準加成：威力提升！</strong>":""}<br/>${a.explanation}`,_.classList.remove("hidden"),setTimeout(()=>{c.classList.add("hidden"),o({success:!0,isCrit:w,streak:i.quizStreak})},850)}else i.quizStreak=0,bt.quizWrong(),_.innerHTML=`<strong style="color:#ff7878">❌ 答錯了！</strong> 正確答案是「<strong>${a.options[a.correctIndex]}</strong>」。<br/>${a.explanation}`,_.classList.remove("hidden"),setTimeout(()=>{c.classList.add("hidden"),o({success:!1,isCrit:!1,streak:0})},1900)};a.options.forEach((R,C)=>{const U=document.createElement("button");U.className="dq-btn quiz-opt",U.innerHTML=`<kbd>${C+1}</kbd> ${R}`,U.addEventListener("click",()=>M(C)),g.appendChild(U)});const D=R=>{["1","2","3","4"].includes(R.key)&&(R.preventDefault(),M(Number(R.key)-1))};window.addEventListener("keydown",D)})}const ms=s=>new Promise(t=>setTimeout(t,s));class Vp{constructor({scene:t,camera:e,state:n,onFinish:i,showToast:r}){this.scene=t,this.camera=e,this.state=n,this.onFinish=i,this.showToast=r,this.active=!1,this.stageGroup=new xe,this.particles=[],this.enemies=[],this.partyVisuals=[],this.enemyVisuals=[],this.selectedEnemyIdx=0,this.biomeId="grassland",this.anchorPos=new B,this.ui={root:document.getElementById("battle-ui"),partyBar:document.getElementById("battle-party-bar"),enemyBar:document.getElementById("battle-enemy-bar"),log:document.getElementById("battle-log"),commands:document.getElementById("battle-commands"),actorTitle:document.getElementById("battle-actor-title"),mainGrid:document.getElementById("cmd-main-grid"),subList:document.getElementById("cmd-sub-list"),floating:document.getElementById("floating-numbers")}}start({monsterIds:t,biomeId:e,centerPos:n,isBoss:i=!1,onBossDefeated:r=null}){for(this.active=!0,this.biomeId=e,this.isBoss=i,this.onBossDefeated=r,this.anchorPos.copy(n),bt.battleStart(),bt.setBgm("battle");this.stageGroup.children.length;)this.stageGroup.remove(this.stageGroup.children[0]);this.scene.add(this.stageGroup);const o={grassland:5022523,desert:14467180,labyrinth:5660526,underwater:1929384,frost:14150911,volcano:3874601,town:9147038},a=new ce(14,.4,14),l=new Qe({color:o[e]||5022523}),c=new se(a,l);c.position.set(n.x,n.y-.2,n.z),this.stageGroup.add(c),this.enemies=t.map((d,h)=>{const u=Ss[d],f=t.filter(g=>g===d).length>1?` ${String.fromCharCode(65+h)}`:"";return{uid:`e_${h}`,spec:u,name:`${u.name}${f}`,maxHp:u.hp,hp:u.hp,atk:u.atk,def:u.def,agi:u.agi,defBuff:0,defending:!1}});for(const d of this.state.party)d.atkBuff=0,d.defending=!1;this.partyVisuals=this.state.party.map((d,h)=>{const u=this.state.party.length,f=(h-(u-1)/2)*2.1,g={hero:"hero",leo:"noble",elina:"shaman",selina:"sun_priest"},_=d.modelType==="dog"?ea(d.color):Bi({bodyColor:d.color,hatColor:d.hatColor,isHero:d.id==="hero",isMage:d.id==="selina"||d.id==="elina",paiwanRole:g[d.id]||"warrior"});return _.userData.updateFromMember(d),_.position.set(n.x+f,n.y,n.z+3.4),_.rotation.y=Math.PI,this.stageGroup.add(_),{member:d,mesh:_,basePos:_.position.clone(),lunge:0}}),this.enemyVisuals=this.enemies.map((d,h)=>{const u=this.enemies.length,f=(h-(u-1)/2)*2.6,g=na(d.spec);return g.position.set(n.x+f,n.y,n.z-2.6),g.rotation.y=0,this.stageGroup.add(g),{enemy:d,mesh:g,basePos:g.position.clone(),lunge:0,shake:0}}),this.selectedEnemyIdx=0,this.ui.log.innerHTML="",this.ui.root.classList.remove("hidden"),this.addLog(`⚠️ ${this.enemies.map(d=>d.name).join("、")} 出現了！`,"accent"),this.renderBars(),this.runBattleLoop()}addLog(t,e=""){const n=document.createElement("div");n.className=`log-line ${e}`,n.textContent=t,this.ui.log.appendChild(n),this.ui.log.scrollTop=this.ui.log.scrollHeight}renderBars(t=null,e=!1){this.ui.partyBar.innerHTML="";for(const n of this.state.party){const i=me(n),r=document.createElement("div"),o=n.hp/i.maxHp;r.className="dq-box party-card",n.id===t&&r.classList.add("active"),n.hp<=0?r.classList.add("dead"):o<.3&&r.classList.add("low-hp"),r.innerHTML=`
        <div class="party-card-top">
          <span>${n.name}</span>
          <span>Lv.${n.level}</span>
        </div>
        <div class="stat-row"><span>HP</span><span>${n.hp}/${i.maxHp}</span></div>
        <div class="mini-hp-bar"><div class="mini-hp-fill" style="width:${Math.max(0,o*100)}%"></div></div>
        <div class="stat-row"><span>MP</span><span>${n.mp}/${i.maxMp}</span></div>
        <div class="mini-mp-bar"><div class="mini-mp-fill" style="width:${Math.max(0,n.mp/i.maxMp*100)}%"></div></div>
      `,this.ui.partyBar.appendChild(r)}this.ui.enemyBar.innerHTML="",this.enemies.forEach((n,i)=>{const r=document.createElement("div");r.className="dq-box enemy-pill",n.hp<=0&&r.classList.add("dead"),e&&n.hp>0&&r.classList.add("selectable"),i===this.selectedEnemyIdx&&n.hp>0&&r.classList.add("selected");const o=Math.max(0,Math.round(n.hp/n.maxHp*100));r.innerHTML=`<strong>${n.name}</strong> <span style="color:#ff9b9b">HP ${n.hp}/${n.maxHp}</span> (${o}%)`,r.addEventListener("click",()=>{n.hp>0&&(bt.cursor(),this.selectedEnemyIdx=i,this.renderBars(t,e))}),this.ui.enemyBar.appendChild(r)})}getLivingEnemyIdx(t){return this.enemies[t]&&this.enemies[t].hp>0?t:this.enemies.findIndex(e=>e.hp>0)}spawnParticles(t,e=16755234,n=16){const i=new ce(.18,.18,.18),r=new Ps({color:e});for(let o=0;o<n;o++){const a=new se(i,r);a.position.copy(t).add(new B(0,.8,0)),this.stageGroup.add(a),this.particles.push({mesh:a,vel:new B((Math.random()-.5)*6,2+Math.random()*4,(Math.random()-.5)*6),life:.65})}}showFloatingNumber(t,e,n="dmg"){const i=t.clone().add(new B(0,1.8,0));i.project(this.camera);const r=(i.x*.5+.5)*window.innerWidth,o=(-i.y*.5+.5)*window.innerHeight,a=document.createElement("div");a.className=`float-num ${n}`,a.style.left=`${r}px`,a.style.top=`${o}px`,a.textContent=e,this.ui.floating.appendChild(a),setTimeout(()=>a.remove(),1050)}promptMemberCommand(t){return new Promise(e=>{this.selectedEnemyIdx=this.getLivingEnemyIdx(this.selectedEnemyIdx),this.renderBars(t.id,!0),this.ui.commands.classList.remove("hidden"),this.ui.actorTitle.textContent=`${t.name} 的指令（點擊上方怪物可切換目標）`,this.ui.mainGrid.classList.remove("hidden"),this.ui.subList.classList.add("hidden"),this.ui.subList.innerHTML="";const n=o=>{this.ui.commands.classList.add("hidden"),e(o)},i=(o,a)=>{this.ui.mainGrid.classList.add("hidden"),this.ui.subList.classList.remove("hidden"),this.ui.subList.innerHTML="";const l=document.createElement("button");if(l.className="dq-btn",l.textContent="← 返回主選單",l.onclick=()=>{bt.cancel(),this.ui.subList.classList.add("hidden"),this.ui.mainGrid.classList.remove("hidden")},this.ui.subList.appendChild(l),o.length===0){const c=document.createElement("div");c.style.padding="8px",c.style.color="#9cb2e8",c.textContent="目前沒有可用的項目。",this.ui.subList.appendChild(c);return}o.forEach(c=>{const d=document.createElement("button");d.className="dq-cmd sub-item-btn",d.disabled=!!c.disabled,d.innerHTML=`<span>${c.label}</span><span style="color:#ffd76b;font-size:12px">${c.right}</span>`,d.onclick=()=>{bt.confirm(),a(c)},this.ui.subList.appendChild(d)})};this.ui.mainGrid.querySelectorAll("button").forEach(o=>{o.onclick=()=>{const a=o.dataset.cmd;if(bt.confirm(),a==="attack")n({type:"attack",targetIdx:this.selectedEnemyIdx});else if(a==="defend")n({type:"defend"});else if(a==="flee")n({type:"flee"});else if(a==="skill"||a==="spell"){const l=t.abilities.map(c=>As[c]).filter(c=>c&&c.kind===a).map(c=>({ab:c,label:`${c.name}`,right:`MP ${c.mp}`,disabled:t.mp<c.mp}));i(l,c=>{if(c.ab.target==="ally"){const d=this.state.party.filter(h=>h.hp>0);i(d.map(h=>({ally:h,label:`對 ${h.name} 施放`,right:`HP ${h.hp}/${me(h).maxHp}`})),h=>{n({type:"ability",ability:c.ab,targetAllyId:h.ally.id})})}else n({type:"ability",ability:c.ab,targetIdx:this.selectedEnemyIdx})})}else if(a==="item"){const l=Object.entries(this.state.inventory.items).filter(([,c])=>c>0).map(([c,d])=>({item:$n[c],qty:d,label:`${$n[c].name}`,right:`×${d}`}));i(l,c=>{if(c.item.type==="damage_aoe")n({type:"item",item:c.item});else{const d=c.item.type==="revive"?this.state.party.filter(h=>h.hp<=0):this.state.party.filter(h=>h.hp>0);i(d.map(h=>({ally:h,label:`對 ${h.name} 使用`,right:`HP ${h.hp}/${me(h).maxHp}`})),h=>{n({type:"item",item:c.item,targetAllyId:h.ally.id})})}})}}})})}async runBattleLoop(){let t=1;for(;this.active;){const e=[];let n=!1;for(const i of this.state.party){if(i.hp<=0)continue;i.defending=!1;const r=await this.promptMemberCommand(i);if(!this.active)return;if(r.type==="flee")if(this.isBoss)this.addLog("🚫 BOSS 戰無法逃跑！","bad"),e.push({side:"ally",actor:i,cmd:{type:"defend"},speed:999});else{n=!0;const o=me(i).agi,a=this.enemies.reduce((l,c)=>l+(c.hp>0?c.agi:0),0)/Math.max(1,this.enemies.filter(l=>l.hp>0).length);if(Math.random()<.68+(o-a)*.015){this.addLog(`💨 ${i.name} 帶著隊伍成功逃離了戰鬥！`,"accent"),await ms(750),this.endBattle({outcome:"fled"});return}else{this.addLog(`💨 ${i.name} 試圖逃跑，但被魔物包圍了！`,"bad");break}}else{const a=me(i).agi*(.85+Math.random()*.3)+(r.type==="defend"?500:0);e.push({side:"ally",actor:i,cmd:r,speed:a})}}(!n||e.length>=0)&&this.enemies.forEach((i,r)=>{if(i.hp<=0)return;const o=i.agi*(.85+Math.random()*.3);e.push({side:"enemy",actor:i,enemyIdx:r,speed:o})}),e.sort((i,r)=>r.speed-i.speed),this.addLog(`--- 第 ${t} 回合（依速度結算） ---`);for(const i of e){if(!this.active)return;if(this.checkBattleEnd())break;if(i.side==="ally"){if(i.actor.hp<=0)continue;await this.executeAllyAction(i.actor,i.cmd)}else{if(i.actor.hp<=0)continue;await this.executeEnemyAction(i.actor,i.enemyIdx)}if(this.renderBars(),this.checkBattleEnd())break;await ms(360)}if(this.checkBattleEnd()){await this.resolveOutcome();return}for(const i of this.state.party)i.atkBuff>0&&i.atkBuff--;for(const i of this.enemies)i.defBuff<0&&i.defBuff++;t++}}getTribeAtkMult(){var e,n;let t=1;return this.state.sisiOmen==="good"?t*=1.15:this.state.sisiOmen==="bad"&&(t*=.85),(this.state.festivalBlessing==="warrior"||this.state.festivalBlessing==="chieftain")&&(t*=1.18),(n=(e=this.state.tribe)==null?void 0:e.buildings)!=null&&n.includes("meeting_hall")&&(t*=1.08),t}async executeAllyAction(t,e){var c;const n=this.partyVisuals.find(d=>d.member.id===t.id),i=me(t);if(e.type==="defend"){t.defending=!0,t.mp=Math.min(i.maxMp,t.mp+3),this.addLog(`🛡️ ${t.name} 採取防禦姿態，並回復了 3 MP。`);return}if(e.type==="item"){const d=e.item;if((this.state.inventory.items[d.id]||0)<=0)return;if(this.state.inventory.items[d.id]--,d.type==="damage_aoe"){bt.spell(),this.addLog(`💣 ${t.name} 投擲了 ${d.name}！`,"accent");for(let h=0;h<this.enemies.length;h++){const u=this.enemies[h];if(u.hp<=0)continue;const f=Math.round(d.power*(.9+Math.random()*.2));u.hp=Math.max(0,u.hp-f);const g=this.enemyVisuals[h];g.shake=.35,this.spawnParticles(g.mesh.position,16734754,14),this.showFloatingNumber(g.mesh.position,`-${f}`,"dmg")}}else{const h=this.state.party.find(g=>g.id===e.targetAllyId)||t,u=me(h),f=this.partyVisuals.find(g=>g.member.id===h.id);if(bt.heal(),d.type==="heal_hp"){const g=Math.min(u.maxHp-h.hp,d.power);h.hp+=g,this.addLog(`🧪 ${t.name} 使用 ${d.name}，${h.name} 回復了 ${g} HP！`,"good"),this.showFloatingNumber(f.mesh.position,`+${g}`,"heal")}else if(d.type==="heal_mp"){const g=Math.min(u.maxMp-h.mp,d.power);h.mp+=g,this.addLog(`💧 ${t.name} 使用 ${d.name}，${h.name} 回復了 ${g} MP！`,"good"),this.showFloatingNumber(f.mesh.position,`+${g} MP`,"heal")}else d.type==="revive"&&(h.hp=u.maxHp,this.addLog(`🌿 ${t.name} 使用 ${d.name}，${h.name} 完全復活了！`,"good"),this.showFloatingNumber(f.mesh.position,"復活!","heal"))}return}const r=((c=mn[this.biomeId])==null?void 0:c.quizDifficulty)||"normal",o=e.type==="attack"?`⚔️ ${t.name} 的攻擊`:`${e.ability.kind==="spell"?"✨":"⚡"} ${t.name} 詠唱：${e.ability.name}`,a=await Gp({subject:this.state.quizSubject,difficulty:this.state.quizDifficulty,biomeDiff:r,actionLabel:o,state:this.state,showToast:this.showToast}),l=a.success?a.isCrit?1.45:1:.35;if(e.type==="attack"){const d=this.getLivingEnemyIdx(e.targetIdx);if(d<0)return;const h=this.enemies[d],u=this.enemyVisuals[d];n&&(n.lunge=1);const f=i.atk*(t.atkBuff>0?1.4:1)*this.getTribeAtkMult(),g=Math.max(0,h.def+h.defBuff*4);let _=Math.max(2,Math.round((f*.9-g*.45)*(.9+Math.random()*.2)*l));a.success&&a.isCrit?(bt.critical(),this.addLog(`💥 會心一擊！${t.name} 答題完美，對 ${h.name} 造成 ${_} 點暴擊傷害！`,"accent"),this.showFloatingNumber(u.mesh.position,`💥-${_}`,"crit")):a.success?(bt.slash(),this.addLog(`⚔️ ${t.name} 斬擊 ${h.name}，造成 ${_} 點傷害！`),this.showFloatingNumber(u.mesh.position,`-${_}`,"dmg")):(bt.hit(),this.addLog(`💫 ${t.name} 答題失誤力道減弱，對 ${h.name} 僅造成 ${_} 點傷害。`,"bad"),this.showFloatingNumber(u.mesh.position,`-${_}`,"dmg")),h.hp=Math.max(0,h.hp-_),u.shake=.35,this.spawnParticles(u.mesh.position,a.isCrit?16770125:16777215,12);return}if(e.type==="ability"){const d=e.ability;if(t.mp<d.mp){this.addLog(`⚠️ ${t.name} MP 不足，無法發動 ${d.name}！`,"bad");return}if(t.mp-=d.mp,d.effect==="heal"){bt.heal();const u=a.success?a.isCrit?1.4:1:.6,f=d.target==="all_allies"?this.state.party.filter(g=>g.hp>0):[this.state.party.find(g=>g.id===e.targetAllyId)||t];for(const g of f){if(g.hp<=0)continue;const _=me(g),m=Math.round(d.power*u),p=Math.min(_.maxHp-g.hp,m);g.hp+=p;const T=this.partyVisuals.find(b=>b.member.id===g.id);this.spawnParticles(T.mesh.position,d.color,10),this.showFloatingNumber(T.mesh.position,`+${p}`,"heal")}this.addLog(`✨ ${t.name} 施放 ${d.name}，回復了隊友生命！`,"good");return}if(d.effect==="atk_up"){bt.spell();const u=d.target==="all_allies"?this.state.party.filter(g=>g.hp>0):[this.state.party.find(g=>g.id===e.targetAllyId)||t],f=a.success?4:2;for(const g of u){g.atkBuff=f;const _=this.partyVisuals.find(m=>m.member.id===g.id);this.spawnParticles(_.mesh.position,d.color,10),this.showFloatingNumber(_.mesh.position,"ATK UP!","heal")}this.addLog(`🔥 ${t.name} 發動 ${d.name}，攻擊力大幅提升！`,"good");return}if(d.effect==="def_down"){bt.spell();const u=a.success?-3:-1;for(let f=0;f<this.enemies.length;f++){const g=this.enemies[f];g.hp<=0||(g.defBuff=u,this.spawnParticles(this.enemyVisuals[f].mesh.position,d.color,10),this.showFloatingNumber(this.enemyVisuals[f].mesh.position,"DEF DOWN","crit"))}this.addLog(`🌀 ${t.name} 施放 ${d.name}，魔物防禦下降了！`,"accent");return}d.kind==="spell"?bt.spell():bt.slash(),n&&(n.lunge=1);const h=d.target==="all_enemies"?this.enemies.map((u,f)=>f).filter(u=>this.enemies[u].hp>0):[this.getLivingEnemyIdx(e.targetIdx)].filter(u=>u>=0);for(const u of h){const f=this.enemies[u],g=this.enemyVisuals[u];let _=0;if(d.kind==="skill"){const m=i.atk*(t.atkBuff>0?1.4:1)*this.getTribeAtkMult(),p=Math.max(0,f.def+f.defBuff*4);_=Math.max(4,Math.round((m*d.mult-p*.4)*l))}else _=Math.max(6,Math.round((d.power+t.level*2.5)*l*this.getTribeAtkMult()));f.hp=Math.max(0,f.hp-_),g.shake=.4,this.spawnParticles(g.mesh.position,d.color,14),this.showFloatingNumber(g.mesh.position,a.isCrit?`💥-${_}`:`-${_}`,a.isCrit?"crit":"dmg")}this.addLog(a.success?`🌟 ${t.name} 成功詠唱 ${d.name}！`:`💫 ${t.name} 詠唱失誤，${d.name} 威力大幅減弱！`,a.success?"accent":"bad")}}async executeEnemyAction(t,e){const n=this.state.party.filter(o=>o.hp>0);if(n.length===0)return;const i=this.enemyVisuals[e];i&&(i.lunge=1);const r=t.spec.moves[Math.floor(Math.random()*t.spec.moves.length)];if(r==="spell_aoe"||r==="breath"){bt.spell();const o=r==="breath"?"吐出灼熱吐息":"施放群體攻擊咒文";this.addLog(`🔥 ${t.name} ${o}！`,"bad");for(const a of n){const l=me(a),c=this.partyVisuals.find(h=>h.member.id===a.id);let d=Math.max(1,Math.round((t.atk*.58-l.def*.42)*(.9+Math.random()*.2)));a.defending&&(d=Math.max(1,Math.round(d*.35))),a.hp=Math.max(0,a.hp-d),this.spawnParticles(c.mesh.position,16732450,8),this.showFloatingNumber(c.mesh.position,`-${d}`,"enemy-dmg")}}else{bt.hit();const o=n[Math.floor(Math.random()*n.length)],a=me(o),l=this.partyVisuals.find(h=>h.member.id===o.id),c=r==="heavy"?1.2:1;let d=Math.max(1,Math.round((t.atk*c-a.def*.55)*(.9+Math.random()*.2)));o.defending&&(d=Math.max(1,Math.round(d*.35))),o.hp=Math.max(0,o.hp-d),this.spawnParticles(l.mesh.position,16729156,10),this.showFloatingNumber(l.mesh.position,`-${d}`,"enemy-dmg"),this.addLog(`💢 ${t.name} ${r==="heavy"?"使出猛擊":"攻擊"} ${o.name}，造成 ${d} 點傷害！${o.defending?"（防禦減傷）":""}`,"bad")}}checkBattleEnd(){const t=this.enemies.every(n=>n.hp<=0),e=this.state.party.every(n=>n.hp<=0);return t||e}async resolveOutcome(){var e;if(this.enemies.every(n=>n.hp<=0)){bt.victory();let n=0,i=0;const r={meat:0,slate:0,millet:0};for(const a of this.enemies)if(n+=a.spec.exp,i+=a.spec.gold,a.spec.dropResource)for(const[l,c]of Object.entries(a.spec.dropResource))r[l]=(r[l]||0)+c;this.state.gold+=i,this.state.resources&&(this.state.resources.meat+=r.meat,this.state.resources.slate+=r.slate,this.state.resources.millet+=r.millet);const o=[];r.meat&&o.push(`獸肉×${r.meat}`),r.slate&&o.push(`石板×${r.slate}`),r.millet&&o.push(`小米×${r.millet}`),this.addLog(`🎉 狩獵勝利！獲得 ${n} EXP、${i} 貝幣${o.length?`與 ${o.join("、")}`:""}！`,"good");for(const a of this.state.party){a.hp<=0&&(a.hp=1);const l=me(a);for(a.hp=Math.min(l.maxHp,a.hp+Math.max(4,Math.round(l.maxHp*.2))),a.mp=Math.min(l.maxMp,a.mp+Math.max(2,Math.round(l.maxMp*.15))),a.exp+=n;a.exp>=a.nextExp;){a.exp-=a.nextExp,a.level+=1,a.nextExp=Math.round(a.nextExp*1.35+15),a.maxHp+=a.growth.hp,a.maxMp+=a.growth.mp,a.baseAtk+=a.growth.atk,a.baseDef+=a.growth.def,a.baseAgi+=a.growth.agi;const c=me(a);a.hp=c.maxHp,a.mp=c.maxMp,bt.levelUp(),this.addLog(`🆙 ${a.name} 升到了 Lv.${a.level}！HP/MP 全滿！`,"accent");const d=((e=a.learnTable)==null?void 0:e[a.level])||[];for(const h of d)a.abilities.includes(h)||(a.abilities.push(h),this.addLog(`📖 ${a.name} 領悟了新能力【${As[h].name}】！`,"good"))}}Math.random()<.35&&(this.state.inventory.items.herb=(this.state.inventory.items.herb||0)+1,this.addLog("🎁 獲得戰利品【山蘇與野芋頭 ×1】！","good")),this.renderBars(),await ms(1700),this.onBossDefeated&&this.onBossDefeated(),this.endBattle({outcome:"victory"})}else{this.addLog("💀 隊伍體力耗盡… 奇靈聖犬與祖靈守護著你退回舊古樓石板聚落！","bad"),await ms(1800);const n=Math.floor(this.state.gold*.25);this.state.gold=Math.max(0,this.state.gold-n);for(const i of this.state.party){const r=me(i);i.hp=r.maxHp,i.mp=r.maxMp}this.endBattle({outcome:"defeat",lostGold:n})}}endBattle(t){this.active=!1,this.ui.root.classList.add("hidden"),this.ui.commands.classList.add("hidden"),this.scene.remove(this.stageGroup),bt.setBgm("explore"),this.onFinish(t)}update(t,e){if(!this.active)return;const n=new B(this.anchorPos.x+2.5,this.anchorPos.y+4.8,this.anchorPos.z+9.6);this.camera.position.lerp(n,Math.min(1,t*5)),this.camera.lookAt(this.anchorPos.x,this.anchorPos.y+1.15,this.anchorPos.z-.6);for(const i of this.partyVisuals)i.member.hp<=0?(i.mesh.rotation.x=-Math.PI/2,i.mesh.position.y=i.basePos.y+.3):(i.mesh.rotation.x=0,i.lunge>0?(i.lunge=Math.max(0,i.lunge-t*3.5),i.mesh.position.z=i.basePos.z-Math.sin(i.lunge*Math.PI)*1.6):i.mesh.position.copy(i.basePos),fi(i.mesh,e,4,!1));for(const i of this.enemyVisuals){if(i.enemy.hp<=0){i.mesh.visible=!1;continue}i.lunge>0?(i.lunge=Math.max(0,i.lunge-t*3.5),i.mesh.position.z=i.basePos.z+Math.sin(i.lunge*Math.PI)*1.6):i.mesh.position.z=i.basePos.z,i.shake>0?(i.shake=Math.max(0,i.shake-t),i.mesh.position.x=i.basePos.x+Math.sin(e*55)*.18):i.mesh.position.x=i.basePos.x,i.mesh.position.y=i.basePos.y+Math.abs(Math.sin(e*3.2))*.14,fi(i.mesh,e,6,!1)}for(let i=this.particles.length-1;i>=0;i--){const r=this.particles[i];r.life-=t,r.vel.y-=10*t,r.mesh.position.addScaledVector(r.vel,t),r.mesh.scale.setScalar(Math.max(.01,r.life*1.5)),r.life<=0&&(this.stageGroup.remove(r.mesh),this.particles.splice(i,1))}}}function te(s){const t=document.getElementById("toast-container"),e=document.createElement("div");e.className="toast",e.textContent=s,t.appendChild(e),setTimeout(()=>e.remove(),3200)}class Wp{constructor({state:t,world:e,onEquipmentChanged:n,onPartyChanged:i,onTeleport:r,onSave:o,onStudentLogin:a,onTribeBuilt:l}){this.state=t,this.world=e,this.onEquipmentChanged=n,this.onPartyChanged=i,this.onTeleport=r,this.onSave=o,this.onStudentLogin=a,this.onTribeBuilt=l,this.overlay=document.getElementById("modal-overlay"),this.content=document.getElementById("modal-content"),this.minimapCanvas=document.getElementById("minimap-canvas"),this.minimapCtx=this.minimapCanvas.getContext("2d"),this.minimapBg=null,this.lastPartySig="",this.lastMinimapKey="",this.lastStudentSig="",this.buildMinimapBase()}isOpen(){return!this.overlay.classList.contains("hidden")}close(){bt.cancel(),this.overlay.classList.add("hidden"),this.content.innerHTML=""}openHtml(t,e){bt.confirm(),this.content.innerHTML=t,this.overlay.classList.remove("hidden");const n=this.content.querySelector("[data-close-modal]");n&&(n.onclick=()=>this.close()),e&&e(this.content)}buildMinimapBase(){var n;const t=document.createElement("canvas");t.width=150,t.height=150;const e=t.getContext("2d");for(let i=0;i<150;i+=2)for(let r=0;r<150;r+=2){const o=Math.floor(Se+i/150*Ke),a=Math.floor(Se+r/150*Ke),l=Oi(o,a);e.fillStyle=((n=mn[l])==null?void 0:n.mapColor)||"#555",e.fillRect(i,r,2,2)}this.minimapBg=t}updateHUD({pos:t,biomeId:e,underwater:n,oxygen:i}){var C,U,S;const r=mn[e]||mn.grassland;document.getElementById("biome-name").textContent=`📍 ${r.name}`,document.getElementById("biome-sub").textContent=n?"🌊 水下探索中 · 按空白鍵上浮":r.sub,document.getElementById("coords-label").textContent=`X:${Math.round(t.x)} Z:${Math.round(t.z)}`;const o=document.getElementById("oxygen-bar-wrap");n?(o.classList.remove("hidden"),document.getElementById("oxygen-fill").style.width=`${Math.max(0,i)}%`):o.classList.add("hidden"),document.getElementById("hud-gold").textContent=this.state.gold,document.getElementById("hud-streak").textContent=this.state.quizStreak;const a=this.world.chests.filter(x=>x.opened).length;document.getElementById("hud-chests").textContent=`${a}/${this.world.chests.length}`;const l=this.state.resources||{},c=document.getElementById("hud-res-slate");c&&(c.textContent=l.slate||0);const d=document.getElementById("hud-res-wood");d&&(d.textContent=l.wood||0);const h=document.getElementById("hud-res-millet");h&&(h.textContent=l.millet||0);const u=document.getElementById("hud-res-meat");u&&(u.textContent=l.meat||0);const f=document.getElementById("hud-act-badge"),g=document.getElementById("hud-omen-badge"),_=document.getElementById("hud-weather-badge");if(f||g||_){const x=((U=(C=this.state.tribe)==null?void 0:C.buildings)==null?void 0:U.length)||0,w=(S=this.state.tribe)!=null&&S.festivalWon?"👑 黃金時代":x>=2?"📜 第三幕 · 五年祭":x>=1||this.state.party.length>=2?"📜 第二幕 · 建社":"📜 第一幕 · 獵犬引路",G=this.state.sisiOmen||"neutral",O=G==="good"?"🐦 sisi 吉兆(+15%)":G==="bad"?"🐦 sisi 凶兆(-15%)":"🐦 sisi 平穩",Y=this.state.weatherState||"clear",j=Y==="storm"?"⛈️ 午後雷陣雨":Y==="mist"?"🌫️ 山嵐迷霧":"🌤️ 晴",$=`${w}|${O}|${j}`;$!==this.lastStorySig&&(this.lastStorySig=$,f&&(f.textContent=w),g&&(g.textContent=O),_&&(_.textContent=j))}const m=document.getElementById("hud-student-badge");if(m){let x="👤 訪客模式 · 點此登入學生帳號";if(this.state.student){const w=this.state.student,G=this.state.selectedWeakNodes||[];let O=`科目：${this.state.quizSubject}`;this.state.quizSubject==="weakness"&&(G.length===1?O=`鎖定 ${G[0]}`:G.length>1&&G.length<w.uniqueWeakNodes.length?O=`已選 ${G.length} 個弱點`:O=`全部弱點 (${w.uniqueWeakNodes.length}單元)`),x=`🎓 ${w.name}(${w.id}) · ${O}`}x!==this.lastStudentSig&&(this.lastStudentSig=x,m.textContent=x)}const p=this.state.party.map(x=>{const w=me(x);return`${x.id}:${x.level}:${x.hp}/${w.maxHp}:${x.mp}/${w.maxMp}`}).join("|");if(p!==this.lastPartySig){this.lastPartySig=p;const x=document.getElementById("hud-party-mini");x.innerHTML="";for(const w of this.state.party){const G=me(w),O=document.createElement("div");O.className="mini-member",O.innerHTML=`
          <div><strong>${w.name}</strong> <span style="color:#ffd76b">Lv${w.level}</span></div>
          <div class="mini-bars">
            <div class="mini-hp-bar"><div class="mini-hp-fill" style="width:${w.hp/G.maxHp*100}%"></div></div>
            <div class="mini-mp-bar"><div class="mini-mp-fill" style="width:${w.mp/G.maxMp*100}%"></div></div>
          </div>
        `,x.appendChild(O)}}const T=`${Math.round(t.x*2)},${Math.round(t.z*2)},${a},${this.state.party.length}`;if(T===this.lastMinimapKey)return;this.lastMinimapKey=T;const b=this.minimapCtx;b.drawImage(this.minimapBg,0,0);const M=(x,w)=>[(x-Se)/Ke*150,(w-Se)/Ke*150];b.fillStyle="#ffe24a";for(const x of this.world.chests){if(x.opened)continue;const[w,G]=M(x.x,x.z);b.fillRect(w-1.5,G-1.5,3,3)}b.fillStyle="#ff6be6";for(const x of this.world.npcs)if(x.role==="recruit"&&!this.state.party.some(w=>w.id===x.companionId)){const[w,G]=M(x.x,x.z);b.fillRect(w-2.5,G-2.5,5,5)}b.fillStyle="#ff2b2b";for(const x of this.world.bossSpawns){if(x.defeated)continue;const[w,G]=M(x.x,x.z);b.beginPath(),b.arc(w,G,3.5,0,Math.PI*2),b.fill()}const[D,R]=M(t.x,t.z);b.fillStyle="#ffffff",b.beginPath(),b.arc(D,R,4,0,Math.PI*2),b.fill(),b.strokeStyle="#000",b.lineWidth=1.5,b.stroke()}openPartyModal(t=0){const e=this.state.party[t]||this.state.party[0],n=me(e),i={weapon:"武器",armor:"防具",shield:"盾牌",accessory:"飾品"},r=this.state.party.map((d,h)=>`<button class="dq-btn tab-btn ${h===t?"active":""}" data-m-idx="${h}">${d.name} (Lv.${d.level})</button>`).join(""),o=Object.entries(i).map(([d,h])=>{const u=e.equipment[d],f=u?Ve[u]:null;return`
          <div class="list-card">
            <div class="list-card-info">
              <div><strong>${h}：</strong>${f?f.name:'<span style="color:#7e93c9">未裝備</span>'}</div>
              <div class="list-card-sub">${f?f.desc:"從右側背包選擇裝備"}</div>
            </div>
            ${f?`<button class="dq-btn" data-unequip="${d}">卸下</button>`:""}
          </div>`}).join(""),a=this.state.inventory.equips.length===0?'<div style="color:#9db2e8">背包裡目前沒有多餘裝備，去開寶箱或去王都商店購買吧！</div>':this.state.inventory.equips.map((d,h)=>{const u=Ve[d],f=[u.atk?`攻+${u.atk}`:"",u.def?`防+${u.def}`:"",u.agi?`速+${u.agi}`:"",u.hp?`HP+${u.hp}`:"",u.mp?`MP+${u.mp}`:""].filter(Boolean).join(" ");return`
                <div class="list-card">
                  <div class="list-card-info">
                    <div><strong>${u.name}</strong> <span class="badge">${i[u.slot]}</span></div>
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
          </div>`}).join(""),c=e.abilities.map(d=>As[d]).filter(Boolean).map(d=>`<span class="badge" title="${d.desc}">${d.name} (MP${d.mp})</span>`).join(" ");this.openHtml(`
      <div class="modal-header">
        <h2>🎒 隊伍、裝備與道具</h2>
        <button class="dq-btn" data-close-modal>關閉</button>
      </div>
      <div class="tab-bar">${r}</div>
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
          <div style="display:flex;flex-direction:column;gap:8px;max-height:220px;overflow-y:auto;margin-bottom:12px">
            ${a}
          </div>
          <h4 style="margin:8px 0">持有道具</h4>
          <div style="display:flex;flex-direction:column;gap:8px;max-height:170px;overflow-y:auto">
            ${l||'<div style="color:#9db2e8">沒有消耗道具</div>'}
          </div>
        </div>
      </div>
    `,d=>{d.querySelectorAll("[data-m-idx]").forEach(h=>{h.onclick=()=>this.openPartyModal(Number(h.dataset.mIdx))}),d.querySelectorAll("[data-equip-idx]").forEach(h=>{h.onclick=()=>{const u=Number(h.dataset.equipIdx),f=this.state.inventory.equips[u],g=Ve[f];if(!g)return;this.state.inventory.equips.splice(u,1);const _=e.equipment[g.slot];_&&this.state.inventory.equips.push(_),e.equipment[g.slot]=f,this.onEquipmentChanged(),te(`✅ ${e.name} 裝備了【${g.name}】！`),this.openPartyModal(t)}}),d.querySelectorAll("[data-unequip]").forEach(h=>{h.onclick=()=>{const u=h.dataset.unequip,f=e.equipment[u];f&&(this.state.inventory.equips.push(f),e.equipment[u]=null,this.onEquipmentChanged()),this.openPartyModal(t)}}),d.querySelectorAll("[data-use-item]").forEach(h=>{h.onclick=()=>{const u=h.dataset.useItem,f=$n[u];if(!(!f||(this.state.inventory.items[u]||0)<=0)){if(f.type==="heal_hp"){if(e.hp>=n.maxHp)return te("HP 已經是滿的了！");e.hp=Math.min(n.maxHp,e.hp+f.power)}else if(f.type==="heal_mp"){if(e.mp>=n.maxMp)return te("MP 已經是滿的了！");e.mp=Math.min(n.maxMp,e.mp+f.power)}this.state.inventory.items[u]--,bt.heal(),this.openPartyModal(t)}}})})}openShopModal(){const t=["copper_sword","steel_sword","flame_sword","holy_staff","sage_staff","rain_cloak","leather_armor","chain_mail","dragon_mail","iron_shield","magic_shield","wind_ring","water_pearl","life_amulet"],e=["herb","high_herb","magic_water","bomb_rock","yggdrasil_leaf"],n=t.map(r=>{const o=Ve[r],a=[o.atk?`攻+${o.atk}`:"",o.def?`防+${o.def}`:"",o.agi?`速+${o.agi}`:"",o.hp?`HP+${o.hp}`:"",o.mp?`MP+${o.mp}`:""].filter(Boolean).join(" ");return`
          <div class="list-card">
            <div class="list-card-info">
              <div><strong>${o.name}</strong> <span style="color:#ffd76b">${o.price} 貝幣</span></div>
              <div class="list-card-sub">${a} · ${o.desc}</div>
            </div>
            <button class="dq-btn" data-buy-eq="${r}" ${this.state.gold<o.price?"disabled":""}>交換</button>
          </div>`}).join(""),i=e.map(r=>{const o=$n[r];return`
          <div class="list-card">
            <div class="list-card-info">
              <div><strong>${o.name}</strong> <span style="color:#ffd76b">${o.price} 貝幣</span>（持有 ${this.state.inventory.items[r]||0}）</div>
              <div class="list-card-sub">${o.desc}</div>
            </div>
            <button class="dq-btn" data-buy-item="${r}" ${this.state.gold<o.price?"disabled":""}>交換</button>
          </div>`}).join("");this.openHtml(`
      <div class="modal-header">
        <h2>🏺 三寶工藝與部落交換所（持有：${this.state.gold} 貝幣）</h2>
        <button class="dq-btn" data-close-modal>離開</button>
      </div>
      <div class="grid-2">
        <div>
          <h4 style="margin:0 0 8px">⚔️ 獵具與護甲</h4>
          <div style="display:flex;flex-direction:column;gap:8px;max-height:380px;overflow-y:auto">${n}</div>
        </div>
        <div>
          <h4 style="margin:0 0 8px">🌿 山林補給與祭品</h4>
          <div style="display:flex;flex-direction:column;gap:8px;max-height:380px;overflow-y:auto">${i}</div>
        </div>
      </div>
    `,r=>{r.querySelectorAll("[data-buy-eq]").forEach(o=>{o.onclick=()=>{const a=Ve[o.dataset.buyEq];this.state.gold<a.price||(this.state.gold-=a.price,this.state.inventory.equips.push(a.id),bt.chest(),te(`🛍️ 獲得了【${a.name}】，請到裝備選單(I)穿戴！`),this.openShopModal())}}),r.querySelectorAll("[data-buy-item]").forEach(o=>{o.onclick=()=>{const a=$n[o.dataset.buyItem];this.state.gold<a.price||(this.state.gold-=a.price,this.state.inventory.items[a.id]=(this.state.inventory.items[a.id]||0)+1,bt.confirm(),te(`🛍️ 獲得了【${a.name}】！`),this.openShopModal())}})})}openInnModal(){this.openHtml(`
      <div class="modal-header">
        <h2>🔥 舊古樓部落篝火與 Pulingaw 祈福</h2>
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
    `,t=>{t.querySelector("#btn-inn-rest").onclick=()=>{if(!(this.state.gold<15)){this.state.gold-=15,this.state.sisiOmen="good";for(const e of this.state.party){const n=me(e);e.hp=n.maxHp,e.mp=n.maxMp}bt.heal(),this.onSave(),te("✨ 全隊體力全滿、獲得「吉兆庇佑」，進度已保存！"),this.close()}},t.querySelector("#btn-inn-divine").onclick=()=>{this.state.sisiOmen="good",bt.spell(),te("🔮 女巫師 Pulingaw 以無患子神珠祝禱：出獵運勢轉為大吉！"),this.close()}})}openTribeModal(){const t=this.state.resources||{slate:0,wood:0,millet:0,meat:0},e=this.state.tribe||{buildings:[],reputation:10,morale:60,festivalWon:!1},n=["rain_cloak","bronze_dagger","ancient_pottery","glass_beads"],i=e.festivalWon?2:e.buildings.length>=2||e.reputation>=35?1:0,r=Tp[i],o=h=>(!h.slate||t.slate>=h.slate)&&(!h.wood||t.wood>=h.wood)&&(!h.millet||t.millet>=h.millet)&&(!h.meat||t.meat>=h.meat)&&(!h.gold||this.state.gold>=h.gold),a=h=>{h.slate&&(t.slate-=h.slate),h.wood&&(t.wood-=h.wood),h.millet&&(t.millet-=h.millet),h.meat&&(t.meat-=h.meat),h.gold&&(this.state.gold-=h.gold)},l=h=>[h.slate?`🪨頁岩×${h.slate}`:"",h.wood?`🎍竹木×${h.wood}`:"",h.millet?`🌾小米×${h.millet}`:"",h.meat?`🍖獸肉×${h.meat}`:"",h.gold?`🐚貝幣×${h.gold}`:""].filter(Boolean).join(" "),c=Object.values(So).map(h=>{const u=e.buildings.includes(h.id),f=!u&&o(h.cost);return`
          <div class="list-card" style="${u?"border-color:#4be384":""}">
            <div class="list-card-info">
              <div><strong>${h.name}</strong> ${u?'<span class="badge">✓ 已竣工</span>':`<span class="badge">${l(h.cost)}</span>`}</div>
              <div class="list-card-sub">${h.desc}</div>
            </div>
            ${u?'<span style="color:#4be384;font-weight:900">已建成</span>':`<button class="dq-btn primary" data-build-id="${h.id}" ${f?"":"disabled"}>建造</button>`}
          </div>`}).join(""),d=n.map(h=>{const u=Ve[h],f=o(u.craftCost||{});return`
          <div class="list-card">
            <div class="list-card-info">
              <div><strong>${u.name}</strong> <span class="badge">${l(u.craftCost||{})}</span></div>
              <div class="list-card-sub">${u.desc}</div>
            </div>
            <button class="dq-btn" data-craft-id="${h}" ${f?"":"disabled"}>鍛造</button>
          </div>`}).join("");this.openHtml(`
      <div class="modal-header">
        <h2>🏠 大武山部落建設、排灣三寶與五年祭 (Maljeveq)</h2>
        <button class="dq-btn" data-close-modal>關閉</button>
      </div>

      <div class="dq-box" style="margin-bottom:12px;padding:10px 12px">
        <div style="color:#f6c945;font-weight:900">📜 ${r.title}</div>
        <div style="font-size:13px;color:#dbe7ff;margin:4px 0 8px">${r.summary}</div>
        <div style="display:flex;gap:12px;flex-wrap:wrap;font-size:13px">
          <span>🪨 頁岩: <strong>${t.slate}</strong></span>
          <span>🎍 竹木: <strong>${t.wood}</strong></span>
          <span>🌾 小米: <strong>${t.millet}</strong></span>
          <span>🍖 獸肉: <strong>${t.meat}</strong></span>
          <span>🏅 威望: <strong>${e.reputation}</strong></span>
          <span>❤️ 民心: <strong>${e.morale}%</strong></span>
        </div>
      </div>

      <div class="grid-2">
        <div>
          <h4 style="margin:0 0 8px">🏛️ 石板屋聚落建築</h4>
          <div style="display:flex;flex-direction:column;gap:8px;max-height:270px;overflow-y:auto">${c}</div>
        </div>
        <div>
          <h4 style="margin:0 0 8px">💎 排灣三寶工藝＆祭儀分享</h4>
          <div style="display:flex;flex-direction:column;gap:8px;max-height:270px;overflow-y:auto">
            ${d}
            <div class="list-card">
              <div class="list-card-info">
                <div><strong>🍖 與族人分享獵物</strong> <span class="badge">🍖獸肉×2</span></div>
                <div class="list-card-sub">貴族的責任！分享獸肉給老人與弱小，提升民心 +15% 與威望 +10。</div>
              </div>
              <button class="dq-btn" id="btn-share-meat" ${t.meat>=2?"":"disabled"}>分享</button>
            </div>
            <div class="list-card" style="border-color:#f6c945">
              <div class="list-card-info">
                <div><strong>🎋 舉辦五年祭「刺福球」盛典</strong> <span class="badge">🌾小米×2（或隨時預演）</span></div>
                <div class="list-card-sub">透過刺中神聖藤球，祈求豐收、勇士神力與頭目庇佑！</div>
              </div>
              <button class="dq-btn primary" id="btn-start-maljeveq">開始刺福球</button>
            </div>
          </div>
        </div>
      </div>
    `,h=>{h.querySelectorAll("[data-build-id]").forEach(u=>{u.onclick=()=>{const f=So[u.dataset.buildId];if(!(!f||e.buildings.includes(f.id)||!o(f.cost))){if(a(f.cost),e.buildings.push(f.id),e.reputation+=f.reputation,e.morale=Math.min(100,e.morale+f.morale),f.id==="slate_house")for(const g of this.state.party)g.maxHp+=10,g.hp+=10;this.onTribeBuilt&&this.onTribeBuilt(f.id),bt.levelUp(),te(`🏛️ 成功建成【${f.name}】！部落威望大幅提升！`),this.openTribeModal()}}}),h.querySelectorAll("[data-craft-id]").forEach(u=>{u.onclick=()=>{const f=Ve[u.dataset.craftId];!f||!o(f.craftCost||{})||(a(f.craftCost||{}),this.state.inventory.equips.push(f.id),e.reputation+=15,bt.chest(),te(`✨ 成功鍛造【${f.name}】！已放入裝備背包(I)！`),this.openTribeModal())}}),h.querySelector("#btn-share-meat").onclick=()=>{t.meat<2||(t.meat-=2,e.morale=Math.min(100,e.morale+15),e.reputation+=10,bt.heal(),te("❤️ 族人感謝頭目的分享！部落民心 +15%、威望 +10！"),this.openTribeModal())},h.querySelector("#btn-start-maljeveq").onclick=()=>{t.millet>=2&&(t.millet-=2),this.openMaljeveqModal()}})}openMaljeveqModal(){this.openHtml(`
      <div class="modal-header">
        <h2>🎋 五年祭 (Maljeveq) — 神聖刺福球大典</h2>
        <button class="dq-btn" data-close-modal>離開祭場</button>
      </div>
      <p style="font-size:14px;line-height:1.6">
        當藤球擺盪進入中央 <strong>金色長竹竿刺點區</strong> 時，點擊下方「<strong>🎋 刺下福球！</strong>」或按 <kbd>空白鍵</kbd>！<br/>
        不同福球將帶來不同祝福：🟡 <strong>頭目球（全能力+18% ＆ 全隊回滿）</strong>・🔴 <strong>勇士球（攻擊+18%）</strong>・🟢 <strong>豐收球（貝幣與物資大豐收）</strong>
      </p>
      <div style="text-align:center;margin:12px 0">
        <canvas id="maljeveq-canvas" width="520" height="240" style="max-width:100%;background:#0c1738;border:2px solid #f6c945;border-radius:8px"></canvas>
      </div>
      <div style="display:flex;justify-content:center;gap:12px">
        <button class="dq-btn primary" id="btn-pole-strike" style="font-size:18px;padding:12px 28px">🎋 刺下福球！</button>
      </div>
      <div id="maljeveq-result" style="margin-top:12px;text-align:center;font-weight:900;font-size:16px"></div>
    `,t=>{const n=t.querySelector("#maljeveq-canvas").getContext("2d"),i=t.querySelector("#maljeveq-result"),r=t.querySelector("#btn-pole-strike"),o=[{label:"🟡 頭目球",color:"#ffd93d",key:"chieftain",r:16},{label:"🔴 勇士球",color:"#ff5252",key:"warrior",r:18},{label:"🟢 豐收球",color:"#4be384",key:"harvest",r:20}];let a=0,l=0,c=!1,d=0;const h=()=>{cancelAnimationFrame(d),window.removeEventListener("keydown",f)},u=()=>{if(c)return;c=!0,h(),r.disabled=!0;const m=o[a],p=260+Math.sin(l*2.8)*190;if(Math.abs(p-260)<=36){bt.levelUp();const b=this.state.tribe;if(b.festivalWon=!0,b.reputation+=50,b.morale=100,m.key==="chieftain"){this.state.festivalBlessing="chieftain";for(const M of this.state.party){const D=me(M);M.hp=D.maxHp,M.mp=D.maxMp}i.innerHTML=`<span style="color:#ffd93d">🎉 精準刺中【${m.label}】！全隊體力靈力全滿、攻擊威力永久提升 +18%！</span>`}else m.key==="warrior"?(this.state.festivalBlessing="warrior",i.innerHTML=`<span style="color:#ff7878">🔥 成功刺中【${m.label}】！獲得祖靈勇氣庇佑，攻擊威力 +18%！</span>`):(this.state.gold+=220,this.state.resources.millet+=4,this.state.resources.meat+=3,i.innerHTML=`<span style="color:#4be384">🌾 刺中【${m.label}】！部落豐收獲得 220 貝幣、小米×4、獸肉×3！</span>`);te(`🎋 五年祭刺福球成功！獲得【${m.label}】庇佑！`)}else bt.quizWrong(),i.innerHTML='<span style="color:#ff9b9b">💫 長竹竿稍微偏離了藤球！沒關係，可隨時再次舉辦刺福球！</span>',setTimeout(()=>{t.isConnected&&(c=!1,r.disabled=!1,a=(a+1)%o.length,i.textContent="",window.addEventListener("keydown",f),d=requestAnimationFrame(_))},1300)},f=m=>{m.code==="Space"&&(m.preventDefault(),u())};window.addEventListener("keydown",f),r.onclick=u;const g=t.querySelector("[data-close-modal]");g&&(g.onclick=()=>{h(),this.close()});const _=()=>{if(!t.isConnected||c)return;l+=.025,a=Math.floor(l/2.6)%o.length;const m=o[a],p=260+Math.sin(l*2.8)*190,T=85+Math.cos(l*5.6)*20;n.clearRect(0,0,520,240),n.fillStyle="rgba(246, 201, 69, 0.16)",n.fillRect(224,0,72,240),n.strokeStyle="#f6c945",n.strokeRect(224,2,72,236),n.fillStyle="#c29952",n.fillRect(256,125,8,115),n.fillStyle="#fff5cc",n.beginPath(),n.moveTo(260,108),n.lineTo(254,126),n.lineTo(266,126),n.closePath(),n.fill(),n.strokeStyle="rgba(255,255,255,0.35)",n.beginPath(),n.moveTo(260,0),n.lineTo(p,T),n.stroke(),n.fillStyle=m.color,n.beginPath(),n.arc(p,T,m.r,0,Math.PI*2),n.fill(),n.strokeStyle="#fff",n.lineWidth=2,n.stroke(),n.fillStyle="#fff",n.font="bold 14px sans-serif",n.fillText(`目前福球：${m.label}`,14,24),d=requestAnimationFrame(_)};d=requestAnimationFrame(_)})}openWorldMapModal(t){const e=Object.entries(this.world.biomeCenters).map(([n,i])=>{const r=mn[n];return`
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
          ${e}
        </div>
      </div>
    `,n=>{const r=n.querySelector("#big-map-canvas").getContext("2d");r.drawImage(this.minimapBg,0,0,300,300);const o=(c,d)=>[(c-Se)/Ke*300,(d-Se)/Ke*300];r.fillStyle="#ffe24a";for(const c of this.world.chests){if(c.opened)continue;const[d,h]=o(c.x,c.z);r.fillRect(d-3,h-3,6,6)}r.fillStyle="#ff6be6";for(const c of this.world.npcs)if(c.role==="recruit"&&!this.state.party.some(d=>d.id===c.companionId)){const[d,h]=o(c.x,c.z);r.fillRect(d-4,h-4,8,8)}r.fillStyle="#ff2b2b";for(const c of this.world.bossSpawns){if(c.defeated)continue;const[d,h]=o(c.x,c.z);r.beginPath(),r.arc(d,h,6,0,Math.PI*2),r.fill()}const[a,l]=o(t.x,t.z);r.fillStyle="#ffffff",r.beginPath(),r.arc(a,l,6,0,Math.PI*2),r.fill(),r.strokeStyle="#000",r.lineWidth=2,r.stroke(),n.querySelectorAll("[data-warp]").forEach(c=>{c.onclick=()=>{const d=this.world.biomeCenters[c.dataset.warp];d&&(bt.spell(),this.onTeleport(d.x,d.z),this.close(),te(`✨ 使用魯拉咒文傳送到了【${d.label}】！`))}})})}openQuizSettingsModal(){var r;const t=this.state.student,e=Cs(this.state.quizDifficulty,"intermediate"),n=Us[e]||"初級";let i="";if(t){const o=new Set(((r=this.state.selectedWeakNodes)==null?void 0:r.length)>0?this.state.selectedWeakNodes:t.uniqueWeakNodes),a=t.uniqueWeakNodes.map(l=>{var _,m,p,T;const c=ga(l),d=((_=t.progress)==null?void 0:_[`${l}_${e}`])===!0,h=(m=t.progress)==null?void 0:m[`${l}_${e}_score`],u=(p=t.gameNodeStats)==null?void 0:p[l],f=u?`遊戲作答 ${u.correct}/${u.attempts}`:"尚未在遊戲作答",g=o.has(l);return`
            <div class="list-card" style="${g?"border-color:#f6c945;background:rgba(46,78,165,0.55)":"opacity:0.72"}">
              <label style="display:flex;align-items:flex-start;gap:10px;cursor:pointer;flex:1">
                <input type="checkbox" class="modal-weak-cb" value="${l}" ${g?"checked":""} style="width:18px;height:18px;margin-top:3px;accent-color:#f6c945" />
                <div class="list-card-info">
                  <div>
                    <strong>${l}</strong>
                    <span class="badge">${d?`✓ ${n}完成${h?` (${h})`:""}`:`待加強 · 錯題權重×${((T=t.weakWeights)==null?void 0:T[l])||1}`}</span>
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
            ${a||'<div style="color:#9db2e8">此學生目前沒有弱點節點！</div>'}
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
    `,o=>{o.querySelector("#cfg-subject").onchange=u=>{this.state.quizSubject=u.target.value},o.querySelector("#cfg-diff").onchange=u=>{this.state.quizDifficulty=u.target.value,this.openQuizSettingsModal()};const a=async u=>{await this.onStudentLogin(u)&&this.openQuizSettingsModal()};o.querySelector("#modal-sid-btn").onclick=()=>{a(o.querySelector("#modal-sid-input").value)},o.querySelector("#modal-sid-input").onkeydown=u=>{u.key==="Enter"&&a(u.target.value)};const l=()=>{const u=Array.from(o.querySelectorAll(".modal-weak-cb:checked")).map(g=>g.value);this.state.selectedWeakNodes=u,this.state.quizSubject="weakness";const f=o.querySelector("#modal-selected-count");f&&t&&(f.textContent=`已選 ${u.length} / ${t.uniqueWeakNodes.length} 個弱點`)};o.querySelectorAll(".modal-weak-cb").forEach(u=>{u.onchange=l});const c=o.querySelector("#btn-modal-all");c&&t&&(c.onclick=()=>{this.state.selectedWeakNodes=[...t.uniqueWeakNodes],this.state.quizSubject="weakness",this.openQuizSettingsModal()});const d=o.querySelector("#btn-modal-todo");d&&t&&(d.onclick=()=>{const u=t.uniqueWeakNodes.filter(f=>{var g;return((g=t.progress)==null?void 0:g[`${f}_${e}`])!==!0});this.state.selectedWeakNodes=u.length>0?u:[...t.uniqueWeakNodes],this.state.quizSubject="weakness",this.openQuizSettingsModal()});const h=o.querySelector("#btn-modal-none");h&&(h.onclick=()=>{o.querySelectorAll(".modal-weak-cb").forEach(u=>{u.checked=!1}),l()}),o.querySelectorAll("[data-pick-node]").forEach(u=>{u.onclick=()=>{this.state.selectedWeakNodes=[u.dataset.pickNode],this.state.quizSubject="weakness",te(`🎯 已鎖定練習弱點：【${u.dataset.pickNode}】`),this.openQuizSettingsModal()}})})}openNpcModal(t){if(t.role==="inn")return this.openInnModal();if(t.role==="shop")return this.openShopModal();if(t.role==="king"){const e=this.world.bossSpawns.find(r=>r.id==="boss_dragon_lord"&&!r.defeated),n=this.world.bossSpawns.find(r=>r.id==="boss_shrimp_crab"&&!r.defeated),i=e?`「孩子啊，你還記得嗎？太陽神在<strong>聖山大武山（Kavulungan）</strong>產下紅、白神卵，由百步蛇守護孵化了貴族始祖；大地與箭竹則孕育了平民始祖。<br/><br/>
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
      `,r=>{r.querySelector("#btn-elder-tribe").onclick=()=>this.openTribeModal()});return}if(t.role==="recruit"){const e=sl[t.companionId];if(this.state.party.some(i=>i.id===e.id)){this.openHtml(`
          <div class="modal-header"><h2>💬 ${e.name}</h2><button class="dq-btn" data-close-modal>關閉</button></div>
          <p>「我們已經是並肩作戰的夥伴囉！」</p>
        `);return}this.openHtml(`
        <div class="modal-header">
          <h2>🤝 招募夥伴：${e.name}（${e.role}）</h2>
          <button class="dq-btn" data-close-modal>稍後再說</button>
        </div>
        <p style="line-height:1.8;font-size:15px">${e.joinQuote}</p>
        <div class="dq-box" style="margin:12px 0;font-size:13px">
          初始等級：Lv.${e.baseLevel}｜特長能力：${e.abilities.map(i=>{var r;return(r=As[i])==null?void 0:r.name}).join("、")}
        </div>
        <button class="dq-btn primary" id="btn-recruit-now">✨ 邀請 ${e.name} 加入隊伍！</button>
      `,i=>{i.querySelector("#btn-recruit-now").onclick=()=>{const r=Ap(e.id);this.state.party.push(r),bt.levelUp(),this.onPartyChanged(),this.close(),te(`🎉 夥伴【${e.name}】加入了冒險隊伍！`)}})}}}const qp="mc_dq_3d_save_v1_",wo="mc_dq_last_student";class $p{constructor(){this.canvas=document.getElementById("game-canvas"),this.renderer=new Ep({canvas:this.canvas,antialias:!0,alpha:!1,powerPreference:"default"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setSize(window.innerWidth,window.innerHeight),this.contextLost=!1,this.canvas.addEventListener("webglcontextlost",t=>{t.preventDefault(),this.contextLost=!0}),this.canvas.addEventListener("webglcontextrestored",()=>{this.contextLost=!1}),this.scene=new Lc,this.scene.background=new Wt(8112127),this.scene.fog=new fa(10278655,.008),this.camera=new We(65,window.innerWidth/window.innerHeight,.25,180),this.hemiLight=new Oc(16777215,3885160,.9),this.scene.add(this.hemiLight),this.dirLight=new kc(16774624,.95),this.dirLight.position.set(45,80,35),this.scene.add(this.dirLight),this.world=new Lp,this.worldMesh=this.world.buildMeshes(),this.scene.add(this.worldMesh),this.state={party:[wp()],gold:180,inventory:{equips:[],items:{herb:6,high_herb:1,magic_water:2}},resources:{slate:2,wood:2,millet:1,meat:1},tribe:{buildings:[],reputation:10,morale:70,festivalWon:!1},sisiOmen:"neutral",festivalBlessing:null,weatherState:"clear",quizSubject:"all",quizDifficulty:"beginner",quizStreak:0,quizCorrectTotal:0,student:null,targetWeakNode:"auto",selectedWeakNodes:[]},this.worldLabelsEl=document.getElementById("world-labels"),this.labelPool=new Map,this.currentEnvMode="",this.currentCamDist=5.8,this.targetSkyColor=new Wt(8112127),this.targetFogColor=new Wt(10278655),this.lastPromptText="",this.weatherTimer=22,this.lastBiomeId="town",this.stormTick=0,this.worldSigns=[{id:"sign_w",text:"⬅️ 西門：迷霧古林（舊古樓）",x:-16,y:15.2,z:0},{id:"sign_e",text:"➡️ 東門：大武山南麓旱坡",x:16,y:15.2,z:0},{id:"sign_s",text:"⬇️ 南門：白鷺與望嘉溪谷",x:0,y:15.2,z:16},{id:"sign_n",text:"⬆️ 北門：祖靈石窟・聖山・紅眼禁地",x:0,y:15.2,z:-16}],this.playerPos=new B(0,this.world.getSurfaceY(0,4),4),this.playerVel=new B,this.playerYaw=0,this.camPitch=.36,this.firstPerson=!1,this.onGround=!1,this.oxygen=100,this.trailHistory=[],this.keys=new Set,this.isDragging=!1,this.lastMouse={x:0,y:0},this.running=!1,this.encounterGrace=0,this.touchEnabled=typeof window<"u"&&("ontouchstart"in window||navigator.maxTouchPoints>0),this.touchMoveX=0,this.touchMoveY=0,this.touchSprint=!1,this.touchJump=!1,this.joyTouchId=null,this.lookTouchId=null,this.lastTouchLook={x:0,y:0},this.entityGroup=new xe,this.scene.add(this.entityGroup),this.tribeBuildingGroup=new xe,this.entityGroup.add(this.tribeBuildingGroup),this.heroMesh=null,this.followerMeshes=[],this.chestMeshes=[],this.resourceMeshes=[],this.npcMeshes=[],this.roamingMonsters=[],this.bossMeshes=[],this.weatherParticles=[],this.initAmbientWeather(),this.initWorldEntities(),this.menuUI=new Wp({state:this.state,world:this.world,onEquipmentChanged:()=>this.refreshPartyVisuals(),onPartyChanged:()=>this.rebuildFollowersAndNpcs(),onTribeBuilt:t=>this.buildTribeStructureMesh(t),onTeleport:(t,e)=>{this.playerPos.set(t,this.world.getSurfaceY(t,e)+.5,e),this.playerVel.set(0,0,0),this.trailHistory=[]},onSave:()=>this.saveGame(),onStudentLogin:t=>this.handleStudentLogin(t)}),this.battle=new Vp({scene:this.scene,camera:this.camera,state:this.state,showToast:te,onFinish:t=>this.onBattleFinished(t)}),this.bindEvents(),this.initExamSystem(),this.lastTime=performance.now(),this.loop(this.lastTime)}async initExamSystem(){await al();const t=localStorage.getItem(wo);t?(document.getElementById("student-id-input").value=t,await this.handleStudentLogin(t,!0)):this.checkSavedGame(),new URLSearchParams(window.location.search).get("autostart")==="1"&&(localStorage.getItem(this.getSaveKey())&&this.loadGame(),this.startAdventure(!0))}async handleStudentLogin(t,e=!1){const n=document.getElementById("student-login-msg"),i=await Op(t);if(!i)return n&&(n.style.color="#ff8585",n.textContent="❌ 找不到該學生號碼，請確認座號或聯絡老師。"),e||te("❌ 找不到該學生號碼"),!1;this.state.student=i,this.state.targetWeakNode="auto",this.state.selectedWeakNodes=[...i.uniqueWeakNodes],this.state.quizSubject="weakness",localStorage.setItem(wo,i.id);const r=document.getElementById("start-subject");return r&&(r.value="weakness"),n&&(n.style.color="#4be384",n.textContent=`✅ 已登入：${i.name} 同學（共 ${i.uniqueWeakNodes.length} 個弱點單元）`),this.checkSavedGame(),localStorage.getItem(this.getSaveKey())&&this.loadGame(),(!this.state.selectedWeakNodes||this.state.selectedWeakNodes.length===0)&&(this.state.selectedWeakNodes=[...i.uniqueWeakNodes]),this.renderTitleWeaknessPicker(),e||(bt.confirm(),te(`🎓 已載入 ${i.name} 同學的 ${i.uniqueWeakNodes.length} 個弱點，請勾選後開始冒險！`)),!0}renderTitleWeaknessPicker(){var h,u,f,g;const t=document.getElementById("student-weakness-picker"),e=document.getElementById("title-weakness-list"),n=document.getElementById("picker-summary"),i=document.getElementById("btn-start-student"),r=this.state.student;if(!t||!e||!r){t&&t.classList.add("hidden"),i&&i.classList.add("hidden");return}t.classList.remove("hidden"),i&&i.classList.remove("hidden");const o=((h=document.getElementById("start-difficulty"))==null?void 0:h.value)||this.state.quizDifficulty,a=Cs(o,"intermediate"),l=Us[a]||"初級",c=new Set(this.state.selectedWeakNodes),d=()=>{const _=this.state.selectedWeakNodes.length;n&&(n.textContent=`請勾選要練習的弱點（已選 ${_} / ${r.uniqueWeakNodes.length} 個）：`),i&&(i.textContent=_>0?`⚔️ 開始弱點冒險（${_} 個單元）`:"⚔️ 開始全部弱點冒險")};e.innerHTML="";for(const _ of r.uniqueWeakNodes){const m=ga(_),p=((u=r.progress)==null?void 0:u[`${_}_${a}`])===!0,T=(f=r.progress)==null?void 0:f[`${_}_${a}_score`],b=c.has(_),M=document.createElement("label");M.className=`weak-check-item ${b?"checked":""}`,M.innerHTML=`
        <input type="checkbox" value="${_}" ${b?"checked":""} />
        <div class="weak-check-meta">
          <div class="weak-check-title">
            <strong style="color:#f6c945">${_}</strong>
            <span class="badge">${p?`✓ ${l}已完成${T?` (${T})`:""}`:`待加強 · 錯題權重×${((g=r.weakWeights)==null?void 0:g[_])||1}`}</span>
          </div>
          <div class="weak-check-desc">${m}</div>
        </div>
      `;const D=M.querySelector("input");D.onchange=()=>{M.classList.toggle("checked",D.checked),this.state.selectedWeakNodes=Array.from(e.querySelectorAll('input[type="checkbox"]:checked')).map(R=>R.value),d()},e.appendChild(M)}d()}getSaveKey(){return`${qp}${this.state.student?this.state.student.id:"guest"}`}initAmbientWeather(){const t=new ce(.12,.12,.12),e=new Ps({color:16777215,transparent:!0,opacity:.7});for(let n=0;n<65;n++){const i=new se(t,e);i.visible=!1,this.scene.add(i),this.weatherParticles.push({mesh:i,ox:(Math.random()-.5)*24,oy:Math.random()*14,oz:(Math.random()-.5)*24,speed:1.5+Math.random()*2.5})}}initWorldEntities(){this.heroMesh=Bi({bodyColor:this.state.party[0].color,hatColor:this.state.party[0].hatColor,isHero:!0}),this.heroMesh.userData.updateFromMember(this.state.party[0]),this.entityGroup.add(this.heroMesh),this.chestMeshes=this.world.chests.map(t=>{const e=Pp(t.opened);return e.position.set(t.x,t.y,t.z),this.entityGroup.add(e),{data:t,mesh:e}}),this.resourceMeshes=(this.world.resourceNodes||[]).map(t=>{const e=new xe,n=t.type==="slate"?4937059:t.type==="wood"?6660877:16436245,i=new Qe({color:n}),r=new se(new ce(.75,.7,.75),i);r.position.y=.35,r.castShadow=!0,e.add(r);const o=new se(new ce(.45,.45,.45),new Qe({color:t.type==="slate"?3621201:t.type==="wood"?5078031:15381256}));return o.position.set(.18,.8,-.1),e.add(o),e.position.set(t.x,t.y,t.z),this.entityGroup.add(e),{data:t,mesh:e}}),this.syncTribeBuildingsVisual(),this.rebuildFollowersAndNpcs(),this.bossMeshes=this.world.bossSpawns.map(t=>{const e=Ss[t.monsterId],n=na(e);return n.position.set(t.x,t.y,t.z),n.visible=!t.defeated,this.entityGroup.add(n),{data:t,mesh:n}}),this.spawnInitialRoamingMonsters()}refreshPartyVisuals(){this.heroMesh&&this.heroMesh.userData.updateFromMember(this.state.party[0])}rebuildFollowersAndNpcs(){for(const e of this.followerMeshes)this.entityGroup.remove(e.mesh);this.followerMeshes=[];const t={hero:"hero",leo:"noble",elina:"shaman",selina:"sun_priest"};for(let e=1;e<this.state.party.length;e++){const n=this.state.party[e],i=n.modelType==="dog"?ea(n.color):Bi({bodyColor:n.color,hatColor:n.hatColor,isMage:n.id==="selina"||n.id==="elina",paiwanRole:t[n.id]||"warrior"});i.userData.updateFromMember&&i.userData.updateFromMember(n),i.position.copy(this.playerPos),this.entityGroup.add(i),this.followerMeshes.push({member:n,mesh:i})}for(const e of this.npcMeshes)this.entityGroup.remove(e.mesh);this.npcMeshes=[];for(const e of this.world.npcs){if(e.role==="recruit"&&this.state.party.some(r=>r.id===e.companionId))continue;const n=e.role==="king"?"elder":e.role==="inn"?"innkeeper":e.role==="shop"?"crafter":t[e.companionId]||"warrior",i=e.modelType==="dog"?ea(e.color):Bi({bodyColor:e.color,hatColor:e.hatColor,isMage:e.companionId==="selina"||e.companionId==="elina",paiwanRole:n});i.position.set(e.x,e.y,e.z),this.entityGroup.add(i),this.npcMeshes.push({data:e,mesh:i})}}syncTribeBuildingsVisual(){var e;for(;this.tribeBuildingGroup.children.length>0;)this.tribeBuildingGroup.remove(this.tribeBuildingGroup.children[0]);const t=((e=this.state.tribe)==null?void 0:e.buildings)||[];for(const n of t)this.buildTribeStructureMesh(n)}buildTribeStructureMesh(t){if(this.tribeBuildingGroup.getObjectByName(`tribe_${t}`))return;const e=new xe;e.name=`tribe_${t}`;const n=new Qe({color:4147028}),i=new Qe({color:2501427}),r=new Qe({color:8015920}),o=new Qe({color:14251782});if(t==="slate_house"){const a=new se(new ce(3.4,2.2,3),n);a.position.y=1.1;const l=new se(new ce(3.8,.45,3.4),i);l.position.y=2.4;const c=new se(new ce(.9,1.3,.2),r);c.position.set(0,.65,1.52),e.add(a,l,c);const d=this.world.getSurfaceY(-9,7);e.position.set(-9,d,7)}else if(t==="granary"){const a=[[-.9,-.9],[.9,-.9],[-.9,.9],[.9,.9]];for(const[h,u]of a){const f=new se(new ce(.3,1,.3),r);f.position.set(h,.5,u),e.add(f)}const l=new se(new ce(2.4,1.5,2.4),r);l.position.y=1.7;const c=new se(new ce(2.8,.5,2.8),o);c.position.y=2.65,e.add(l,c);const d=this.world.getSurfaceY(9,7);e.position.set(9,d,7)}else if(t==="meeting_hall"){const a=new se(new ce(4.2,2.5,3.4),n);a.position.y=1.25;const l=new se(new ce(4.8,.55,4),i);l.position.y=2.75;const c=new se(new ce(.5,2.4,.5),o);c.position.set(-1.5,1.2,1.75);const d=c.clone();d.position.x=1.5,e.add(a,l,c,d);const h=this.world.getSurfaceY(-9,-7);e.position.set(-9,h,-7)}else if(t==="chieftain_platform"){const a=new se(new ce(3.8,.8,3.8),n);a.position.y=.4;const l=new se(new ce(.7,3.4,.7),r);l.position.y=2.1;const c=new se(new ce(1.1,.8,.35),o);c.position.set(0,3.5,.25),e.add(a,l,c);const d=this.world.getSurfaceY(9,-7);e.position.set(9,d,-7)}this.tribeBuildingGroup.add(e)}spawnInitialRoamingMonsters(){const t=[{biome:"grassland",centers:[[-26,4],[-34,-8],[-44,12],[-54,-4],[-38,16],[-48,-14]],count:6,guaranteed:["wild_boar","muntjac","sambar_deer","wild_boar","muntjac"]},{biome:"desert",centers:[[28,12],[44,-10],[48,14],[32,-14]],count:5,guaranteed:["muntjac","wild_boar","crimson_viper"]},{biome:"underwater",centers:[[-18,36],[16,40],[-8,56],[20,56]],count:5,guaranteed:["giant_shrimp","giant_crab","river_spirit","giant_shrimp"]},{biome:"labyrinth",centers:[[-32,-32],[-44,-44],[-32,-56],[-56,-36]],count:5,guaranteed:["crimson_viper","stone_guardian","bali_sentinel"]},{biome:"frost",centers:[[-6,-44],[10,-56],[-10,-58],[4,-52]],count:5,guaranteed:["formosan_serow","sambar_deer","cloud_leopard"]},{biome:"volcano",centers:[[32,-47],[46,-47],[42,-34]],count:4,guaranteed:["bali_sentinel","crimson_viper","cloud_leopard"]}];for(const e of t){const n=mn[e.biome].monsters;for(let i=0;i<e.count;i++){const[r,o]=e.centers[i%e.centers.length],a=e.guaranteed&&i<e.guaranteed.length?e.guaranteed[i]:n[Math.floor(Math.random()*n.length)];this.spawnSingleMonster(a,e.biome,r,o)}}}spawnSingleMonster(t,e,n,i){const r=Ss[t],o=na(r);let a=n,l=i;for(let d=0;d<16;d++){const h=Math.round(n+(Math.random()-.5)*6),u=Math.round(i+(Math.random()-.5)*6),f=this.world.getSurfaceY(h,u);if(this.world.getBlock(h,f-1,u)!==z.LAVA&&(e!=="labyrinth"||f<=14)){a=h,l=u;break}}const c=this.world.getSurfaceY(a,l);o.position.set(a,c,l),this.entityGroup.add(o),this.roamingMonsters.push({monsterId:t,biome:e,homeX:a,homeZ:l,mesh:o,dirAngle:Math.random()*Math.PI*2,respawnTimer:0,alive:!0})}bindEvents(){window.addEventListener("resize",()=>{this.camera.aspect=window.innerWidth/window.innerHeight,this.camera.updateProjectionMatrix(),this.renderer.setSize(window.innerWidth,window.innerHeight)}),window.addEventListener("keydown",t=>{var n,i;const e=!!bt.ctx;if(bt.ensureCtx(),!e&&this.running&&!this.battle.active&&bt.setBgm("explore"),this.keys.add(t.code),!this.running){const r=(n=document.activeElement)==null?void 0:n.tagName;if(t.code==="Enter"&&((i=document.activeElement)==null?void 0:i.id)==="student-id-input"){t.preventDefault(),this.handleStudentLogin(document.activeElement.value);return}(t.code==="Enter"||t.code==="Space")&&r!=="INPUT"&&r!=="SELECT"&&(t.preventDefault(),localStorage.getItem(this.getSaveKey())?this.loadGame():(this.state.quizSubject=document.getElementById("start-subject").value,this.state.quizDifficulty=document.getElementById("start-difficulty").value,!this.state.student&&this.state.quizSubject==="weakness"&&(this.state.quizSubject="all")),this.startAdventure());return}if(!this.battle.active){if(t.code==="Escape"&&this.menuUI.isOpen()){this.menuUI.close();return}this.menuUI.isOpen()||(["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(t.code)&&t.preventDefault(),t.code==="KeyE"?this.tryInteract():t.code==="KeyI"?this.menuUI.openPartyModal(0):t.code==="KeyB"?this.menuUI.openTribeModal():t.code==="KeyM"?this.menuUI.openWorldMapModal(this.playerPos):t.code==="KeyQ"?this.menuUI.openQuizSettingsModal():t.code==="KeyV"&&this.toggleCameraMode())}}),window.addEventListener("keyup",t=>{this.keys.delete(t.code)}),this.canvas.addEventListener("mousedown",t=>{const e=!!bt.ctx;bt.ensureCtx(),!e&&this.running&&!this.battle.active&&bt.setBgm("explore"),!(!this.running||this.battle.active||this.menuUI.isOpen())&&(this.isDragging=!0,this.lastMouse={x:t.clientX,y:t.clientY})}),window.addEventListener("mousemove",t=>{if(!this.isDragging||!this.running||this.battle.active||this.menuUI.isOpen())return;const e=t.clientX-this.lastMouse.x,n=t.clientY-this.lastMouse.y;this.lastMouse={x:t.clientX,y:t.clientY},this.playerYaw-=e*.006,this.camPitch=Math.max(-.55,Math.min(.95,this.camPitch+n*.005))}),window.addEventListener("mouseup",()=>{this.isDragging=!1}),document.getElementById("btn-menu-party").onclick=()=>{this.battle.active||this.menuUI.openPartyModal(0)},document.getElementById("btn-menu-tribe").onclick=()=>{this.battle.active||this.menuUI.openTribeModal()},document.getElementById("btn-menu-map").onclick=()=>{this.battle.active||this.menuUI.openWorldMapModal(this.playerPos)},document.getElementById("btn-menu-quiz").onclick=()=>{this.battle.active||this.menuUI.openQuizSettingsModal()},document.getElementById("btn-toggle-cam").onclick=t=>{t.currentTarget.blur(),this.toggleCameraMode()},document.getElementById("btn-toggle-touch").onclick=t=>{t.currentTarget.blur(),this.touchEnabled=!this.touchEnabled,this.syncTouchControlsVisibility(),te(this.touchEnabled?"🕹️ 已開啟觸控虛擬搖桿":"⌨️ 已隱藏觸控虛擬搖桿")},document.getElementById("btn-toggle-sound").onclick=t=>{t.currentTarget.blur();const e=bt.toggle();document.getElementById("btn-toggle-sound").textContent=e?"🔊 音效":"🔇 靜音"},document.getElementById("btn-save-game").onclick=t=>{t.currentTarget.blur(),this.saveGame(),te("💾 冒險進度已儲存！")},document.getElementById("hud-student-badge").onclick=()=>{this.battle.active||this.menuUI.openQuizSettingsModal()},document.getElementById("interaction-prompt").onclick=()=>{this.running&&!this.battle.active&&!this.menuUI.isOpen()&&this.tryInteract()},this.bindTouchControls(),document.getElementById("btn-student-login").onclick=async()=>{const t=document.getElementById("student-id-input").value;await this.handleStudentLogin(t)},document.getElementById("btn-start-student").onclick=()=>{this.state.student&&(this.state.quizSubject=document.getElementById("start-subject").value,this.state.quizDifficulty=document.getElementById("start-difficulty").value,this.state.selectedWeakNodes.length===0&&(this.state.selectedWeakNodes=[...this.state.student.uniqueWeakNodes]),this.startAdventure())},document.getElementById("start-difficulty").onchange=()=>{this.state.student&&this.renderTitleWeaknessPicker()},document.getElementById("btn-title-select-all").onclick=()=>{this.state.student&&(this.state.selectedWeakNodes=[...this.state.student.uniqueWeakNodes],this.renderTitleWeaknessPicker())},document.getElementById("btn-title-select-todo").onclick=()=>{var i;if(!this.state.student)return;const t=((i=document.getElementById("start-difficulty"))==null?void 0:i.value)||this.state.quizDifficulty,e=Cs(t,"intermediate"),n=this.state.student.uniqueWeakNodes.filter(r=>{var o;return((o=this.state.student.progress)==null?void 0:o[`${r}_${e}`])!==!0});this.state.selectedWeakNodes=n.length>0?n:[...this.state.student.uniqueWeakNodes],this.renderTitleWeaknessPicker()},document.getElementById("btn-title-select-none").onclick=()=>{this.state.selectedWeakNodes=[],this.renderTitleWeaknessPicker()},document.getElementById("btn-new-game").onclick=()=>{this.state.student=null,this.state.selectedWeakNodes=[],this.state.quizSubject=document.getElementById("start-subject").value,this.state.quizSubject==="weakness"&&(this.state.quizSubject="all"),this.state.quizDifficulty=document.getElementById("start-difficulty").value,this.startAdventure()},document.getElementById("btn-continue-game").onclick=()=>{this.loadGame(),this.startAdventure()}}syncTouchControlsVisibility(){const t=document.getElementById("touch-controls");t&&t.classList.toggle("hidden",!this.touchEnabled||!this.running||this.battle.active)}bindTouchControls(){const t=document.getElementById("touch-joystick"),e=document.getElementById("touch-joystick-knob"),n=document.getElementById("btn-touch-jump"),i=document.getElementById("btn-touch-interact"),r=()=>{const d=!!bt.ctx;bt.ensureCtx(),!d&&this.running&&!this.battle.active&&bt.setBgm("explore")},o=d=>{const h=t.getBoundingClientRect(),u=h.left+h.width/2,f=h.top+h.height/2,g=h.width*.42;let _=d.clientX-u,m=d.clientY-f;const p=Math.hypot(_,m);p>g&&(_=_/p*g,m=m/p*g),e.style.transform=`translate3d(${_}px, ${m}px, 0)`;const T=_/g,b=m/g;this.touchMoveX=Math.abs(T)<.14?0:T,this.touchMoveY=Math.abs(b)<.14?0:-b,this.touchSprint=p>=g*.85},a=()=>{this.joyTouchId=null,this.touchMoveX=0,this.touchMoveY=0,this.touchSprint=!1,e.style.transform="translate3d(0, 0, 0)"};t.addEventListener("touchstart",d=>{if(d.preventDefault(),r(),this.joyTouchId!==null)return;const h=d.changedTouches[0];this.joyTouchId=h.identifier,o(h)},{passive:!1}),t.addEventListener("touchmove",d=>{d.preventDefault();for(const h of d.changedTouches)if(h.identifier===this.joyTouchId){o(h);break}},{passive:!1});const l=d=>{for(const h of d.changedTouches)if(h.identifier===this.joyTouchId){a();break}};t.addEventListener("touchend",l),t.addEventListener("touchcancel",l),this.canvas.addEventListener("touchstart",d=>{if(r(),!(!this.running||this.battle.active||this.menuUI.isOpen())){d.preventDefault();for(const h of d.changedTouches)if(this.lookTouchId===null&&h.identifier!==this.joyTouchId){this.lookTouchId=h.identifier,this.lastTouchLook={x:h.clientX,y:h.clientY};break}}},{passive:!1}),this.canvas.addEventListener("touchmove",d=>{if(!(!this.running||this.battle.active||this.menuUI.isOpen())){d.preventDefault();for(const h of d.changedTouches)if(h.identifier===this.lookTouchId){const u=h.clientX-this.lastTouchLook.x,f=h.clientY-this.lastTouchLook.y;this.lastTouchLook={x:h.clientX,y:h.clientY},this.playerYaw-=u*.007,this.camPitch=Math.max(-.55,Math.min(.95,this.camPitch+f*.006));break}}},{passive:!1});const c=d=>{for(const h of d.changedTouches)if(h.identifier===this.lookTouchId){this.lookTouchId=null;break}};this.canvas.addEventListener("touchend",c),this.canvas.addEventListener("touchcancel",c),n.addEventListener("touchstart",d=>{d.preventDefault(),r(),this.touchJump=!0},{passive:!1}),n.addEventListener("touchend",()=>{this.touchJump=!1}),n.addEventListener("touchcancel",()=>{this.touchJump=!1}),n.addEventListener("mousedown",()=>{this.touchJump=!0}),window.addEventListener("mouseup",()=>{this.touchJump=!1}),i.addEventListener("click",d=>{d.currentTarget.blur(),this.running&&!this.battle.active&&!this.menuUI.isOpen()&&this.tryInteract()})}toggleCameraMode(){this.firstPerson=!this.firstPerson,this.heroMesh.visible=!this.firstPerson,document.getElementById("crosshair").classList.toggle("hidden",!this.firstPerson),te(this.firstPerson?"👁️ 已切換為第一人稱視角":"🎥 已切換為第三人稱冒險視角")}startAdventure(t=!1){document.getElementById("title-screen").classList.add("hidden"),document.getElementById("hud").classList.remove("hidden"),this.running=!0,this.syncTouchControlsVisibility(),t||(bt.confirm(),bt.setBgm("explore")),this.state.student?te(`⛰️ ${this.state.student.name} 勇士啟程！跟隨奇靈聖犬與部落長老的指引，練習弱點守護大武山吧！`):te("⛰️ 歡迎來到望嘉國小《聖山之裔：大武山紀元》！與大洪水長老或奇靈聖犬對話展開冒險！")}checkSavedGame(){const t=!!localStorage.getItem(this.getSaveKey());document.getElementById("btn-continue-game").classList.toggle("hidden",!t)}saveGame(){const{student:t,...e}=this.state,n={state:e,pos:{x:this.playerPos.x,y:this.playerPos.y,z:this.playerPos.z},openedChests:this.world.chests.filter(i=>i.opened).map(i=>i.id),gatheredResources:(this.world.resourceNodes||[]).filter(i=>i.gathered).map(i=>i.id),defeatedBosses:this.world.bossSpawns.filter(i=>i.defeated).map(i=>i.id)};localStorage.setItem(this.getSaveKey(),JSON.stringify(n))}loadGame(){try{const t=localStorage.getItem(this.getSaveKey());if(!t)return;const e=JSON.parse(t);if(e.state){const o=this.state.student,a={slate:2,wood:2,millet:1,meat:1},l={buildings:[],reputation:10,morale:70,festivalWon:!1};this.state=Object.assign(this.state,e.state),this.state.resources=Object.assign(a,e.state.resources||{}),this.state.tribe=Object.assign(l,e.state.tribe||{}),this.state.sisiOmen||(this.state.sisiOmen="neutral"),this.state.weatherState||(this.state.weatherState="clear"),o&&(this.state.student=o,this.state.quizSubject||(this.state.quizSubject="weakness"))}e.pos&&this.playerPos.set(e.pos.x,e.pos.y,e.pos.z);const n=new Set(e.openedChests||[]);this.chestMeshes.forEach(o=>{n.has(o.data.id)&&(o.data.opened=!0,o.mesh.userData.lidPivot.rotation.x=-.95)});const i=new Set(e.gatheredResources||[]);this.resourceMeshes.forEach(o=>{i.has(o.data.id)&&(o.data.gathered=!0,o.mesh.visible=!1)});const r=new Set(e.defeatedBosses||[]);this.bossMeshes.forEach(o=>{r.has(o.data.id)&&(o.data.defeated=!0,o.mesh.visible=!1)}),this.battle.state=this.state,this.menuUI.state=this.state,this.refreshPartyVisuals(),this.rebuildFollowersAndNpcs(),this.syncTribeBuildingsVisual()}catch{}}getNearestInteractable(){let t=null,e=3;for(const n of this.chestMeshes){if(n.data.opened)continue;const i=this.playerPos.distanceTo(n.mesh.position);i<e&&(e=i,t={type:"chest",target:n,label:`開啟 ${n.data.label}`})}for(const n of this.resourceMeshes){if(n.data.gathered)continue;const i=this.playerPos.distanceTo(n.mesh.position);i<e&&(e=i,t={type:"resource",target:n,label:`採集 ${n.data.label}`})}for(const n of this.npcMeshes){const i=this.playerPos.distanceTo(n.mesh.position);i<e&&(e=i,t={type:"npc",target:n,label:`與 ${n.data.name} 對話`})}for(const n of this.bossMeshes){if(n.data.defeated)continue;const i=this.playerPos.distanceTo(n.mesh.position);i<4.2&&i<e+1.2&&(e=i,t={type:"boss",target:n,label:`挑戰 ${Ss[n.data.monsterId].name}`})}return t}tryInteract(){const t=this.getNearestInteractable();if(t){if(t.type==="chest"){const e=t.target.data;e.opened=!0,t.target.mesh.userData.lidPivot.rotation.x=-.95,bt.chest();const n=[];if(e.reward.gold&&(this.state.gold+=e.reward.gold,n.push(`${e.reward.gold} G`)),e.reward.equip&&(this.state.inventory.equips.push(e.reward.equip),n.push(`裝備【${Ve[e.reward.equip].name}】`)),e.reward.item){const i=e.reward.qty||1;this.state.inventory.items[e.reward.item]=(this.state.inventory.items[e.reward.item]||0)+i,n.push(`${$n[e.reward.item].name} ×${i}`)}if(e.reward.res){this.state.resources=this.state.resources||{slate:0,wood:0,millet:0,meat:0};const i={slate:"黑灰頁岩",wood:"竹木",millet:"小米",meat:"獸肉"};for(const[r,o]of Object.entries(e.reward.res))this.state.resources[r]=(this.state.resources[r]||0)+o,n.push(`${i[r]||r} ×${o}`)}te(`💎 開啟 ${e.label}！獲得 ${n.join("、")}！`)}else if(t.type==="resource"){const e=t.target.data;e.gathered=!0,t.target.mesh.visible=!1,this.state.resources=this.state.resources||{slate:0,wood:0,millet:0,meat:0},this.state.resources[e.type]=(this.state.resources[e.type]||0)+(e.qty||2),bt.chest(),te(`⛏️ 採集了 ${e.label} ×${e.qty||2}！可按 (B) 回部落建造石板屋！`)}else if(t.type==="npc")this.menuUI.openNpcModal(t.target.data);else if(t.type==="boss"){const e=t.target;this.launchBattle({monsterIds:[e.data.monsterId],biomeId:Oi(e.data.x,e.data.z),isBoss:!0,onBossDefeated:()=>{e.data.defeated=!0,e.mesh.visible=!1,e.data.monsterId==="boss_shrimp_crab"?(this.state.tribe.reputation=(this.state.tribe.reputation||0)+15,te("🦀 平息了瓦魯斯溪巨蝦巨蟹領土之爭！部落威望 +15！")):e.data.monsterId==="dark_dragon_lord"&&(this.state.tribe.reputation=(this.state.tribe.reputation||0)+30,te("🌋 破除紅眼巴里魔像結界！大武山人神盟約邁向和平！"),this.saveGame())}})}}}launchBattle({monsterIds:t,biomeId:e,isBoss:n=!1,onBossDefeated:i=null}){if(this.battle.active||this.menuUI.isOpen())return;this.touchMoveX=0,this.touchMoveY=0,this.touchSprint=!1,this.touchJump=!1,this.joyTouchId=null,this.lookTouchId=null;const r=document.getElementById("touch-joystick-knob");r&&(r.style.transform="translate3d(0, 0, 0)"),this.entityGroup.visible=!1,document.getElementById("hud").classList.add("hidden"),this.worldLabelsEl.classList.add("hidden");const o=new B(Math.round(this.playerPos.x),Math.max(this.playerPos.y,6)+.5,Math.round(this.playerPos.z));this.battle.start({monsterIds:t,biomeId:e,centerPos:o,isBoss:n,onBossDefeated:i})}onBattleFinished(t){this.entityGroup.visible=!0,document.getElementById("hud").classList.remove("hidden"),this.syncTouchControlsVisibility(),this.encounterGrace=3.2,t.outcome==="defeat"&&(this.playerPos.set(0,this.world.getSurfaceY(0,4),4),this.playerVel.set(0,0,0),te(`💫 部落族人已將你救回舊古樓篝火休憩處，遺落了 ${t.lostGold} G。`)),this.refreshPartyVisuals()}canOccupy(t,e,n){const r=[[t-.22,n-.22],[t+.22,n-.22],[t-.22,n+.22],[t+.22,n+.22]];for(const[o,a]of r){const l=Math.round(o),c=Math.round(a);if(l<Se||l>ui||c<Se||c>ui)return!1;const d=Math.floor(e+.05),h=Math.floor(e+1.45);if(this.world.isSolid(l,d,c)||this.world.isSolid(l,h,c))return!1}return!0}updatePlayer(t,e){this.keys.has("ArrowLeft")&&(this.playerYaw+=2.2*t),this.keys.has("ArrowRight")&&(this.playerYaw-=2.2*t);let n=this.touchMoveY,i=this.touchMoveX;(this.keys.has("KeyW")||this.keys.has("ArrowUp"))&&(n+=1),(this.keys.has("KeyS")||this.keys.has("ArrowDown"))&&(n-=1),this.keys.has("KeyA")&&(i-=1),this.keys.has("KeyD")&&(i+=1);const r=Math.round(this.playerPos.x),o=Math.round(this.playerPos.z),a=Oi(r,o),l=this.world.getBlock(r,Math.floor(this.playerPos.y+.4),o)===z.WATER||this.world.getBlock(r,Math.floor(this.playerPos.y+1.2),o)===z.WATER,c=this.world.getBlock(r,Math.floor(this.playerPos.y+1.3),o)===z.WATER,d=this.keys.has("ShiftLeft")||this.keys.has("ShiftRight")||this.touchSprint,h=l?d?7.6:5.8:d?11.4:8.4,u=Math.sin(this.playerYaw),f=Math.cos(this.playerYaw);let g=-u*n+f*i,_=-f*n-u*i;const m=Math.hypot(g,_),p=m>.01;if(p){const W=Math.min(1,m);g=g/m*h*W,_=_/m*h*W}const T=this.onGround||this.playerVel.y<=.6,b=this.playerPos.x+g*t;this.canOccupy(b,this.playerPos.y,this.playerPos.z)?this.playerPos.x=b:T&&this.canOccupy(b,this.playerPos.y+1.05,this.playerPos.z)&&(this.playerPos.x=b,this.playerPos.y+=1.02);const M=this.playerPos.z+_*t;this.canOccupy(this.playerPos.x,this.playerPos.y,M)?this.playerPos.z=M:T&&this.canOccupy(this.playerPos.x,this.playerPos.y+1.05,M)&&(this.playerPos.z=M,this.playerPos.y+=1.02);const D=this.keys.has("Space")||this.touchJump;l?(this.playerVel.y-=6.5*t,D&&(this.playerVel.y=4.6),this.playerVel.y=Math.max(-3.5,Math.min(5,this.playerVel.y))):(this.playerVel.y-=24*t,D&&this.onGround&&(this.playerVel.y=8.8,this.onGround=!1,bt.jump()));const R=this.playerPos.y+this.playerVel.y*t;if(this.playerVel.y<=0){const W=Math.floor(R-.02),k=.2,it=[[this.playerPos.x,this.playerPos.z],[this.playerPos.x-k,this.playerPos.z-k],[this.playerPos.x+k,this.playerPos.z-k],[this.playerPos.x-k,this.playerPos.z+k],[this.playerPos.x+k,this.playerPos.z+k]];let st=!1;for(const[ft,Lt]of it)if(this.world.isSolid(Math.round(ft),W,Math.round(Lt))){st=!0;break}st?(this.playerPos.y=W+1,this.playerVel.y=0,this.onGround=!0):(this.playerPos.y=R,this.onGround=!1)}else this.canOccupy(this.playerPos.x,R,this.playerPos.z)?this.playerPos.y=R:this.playerVel.y=0,this.onGround=!1;if(this.world.getBlock(Math.round(this.playerPos.x),Math.floor(this.playerPos.y-.2),Math.round(this.playerPos.z))===z.LAVA){this.playerVel.y=7;for(const W of this.state.party)W.hp=Math.max(1,W.hp-2)}const U=this.state.party.some(W=>me(W).waterBreath);if(c&&!U?(this.oxygen=Math.max(0,this.oxygen-t*5.5),this.oxygen<=0&&(this.state.party[0].hp=Math.max(1,this.state.party[0].hp-t*4))):this.oxygen=Math.min(100,this.oxygen+t*25),this.heroMesh.position.copy(this.playerPos),p){const W=Math.atan2(g,_);this.heroMesh.rotation.y=W,this.trailHistory.unshift(this.playerPos.clone()),this.trailHistory.length>90&&this.trailHistory.pop()}if(fi(this.heroMesh,e,10,p),this.followerMeshes.forEach((W,k)=>{const it=Math.min(this.trailHistory.length-1,(k+1)*14),st=this.trailHistory[it]||this.playerPos;W.mesh.position.distanceTo(st)>.2?(W.mesh.position.lerp(st,Math.min(1,t*6)),W.mesh.lookAt(st.x,W.mesh.position.y,st.z),fi(W.mesh,e,9,!0)):fi(W.mesh,e,9,!1)}),this.firstPerson){this.camera.position.set(this.playerPos.x,this.playerPos.y+1.55,this.playerPos.z);const W=new B(-Math.sin(this.playerYaw)*Math.cos(this.camPitch),-Math.sin(this.camPitch),-Math.cos(this.playerYaw)*Math.cos(this.camPitch));this.camera.lookAt(this.camera.position.clone().add(W))}else{const k=new B(this.playerPos.x,this.playerPos.y+1.4,this.playerPos.z),it=new B(Math.sin(this.playerYaw)*Math.cos(this.camPitch),Math.sin(this.camPitch)+.27,Math.cos(this.playerYaw)*Math.cos(this.camPitch)).normalize();let st=5.8;const ft=12;for(let Nt=2;Nt<=ft;Nt++){const X=Nt/ft*5.8,tt=k.clone().addScaledVector(it,X);if(tt.y>this.playerPos.y+.85&&this.world.isSolid(Math.round(tt.x),Math.floor(tt.y),Math.round(tt.z))){st=Math.max(1.8,(Nt-1.5)/ft*5.8);break}}this.currentCamDist+=(st-this.currentCamDist)*Math.min(1,t*8);const Lt=k.clone().addScaledVector(it,this.currentCamDist);this.camera.position.copy(Lt),this.camera.lookAt(this.playerPos.x,this.playerPos.y+1.25,this.playerPos.z)}const S=mn[a]||mn.grassland,x=document.getElementById("env-overlay"),w=c?"underwater":a==="volcano"?"volcano":a==="frost"?"frost":"";w!==this.currentEnvMode&&(this.currentEnvMode=w,x.className=w);const G=Math.min(1,t*5);if(c?(this.targetSkyColor.setHex(739445),this.targetFogColor.setHex(739445),this.scene.fog.density+=(.048-this.scene.fog.density)*G):(this.targetSkyColor.setHex(S.skyColor),this.targetFogColor.setHex(S.fogColor),this.scene.fog.density+=(S.fogDensity-this.scene.fog.density)*G),this.scene.background.lerp(this.targetSkyColor,G),this.scene.fog.color.lerp(this.targetFogColor,G),this.updateWeather(t,a,c),a!==this.lastBiomeId&&(this.lastBiomeId=a,["grassland","desert","frost","volcano"].includes(a)&&Math.random()<.38)){const W=Math.random()<.55;this.state.sisiOmen=W?"good":"bad",te(W?"🐦 占卜鳥 sisi 在右側林間清脆啼鳴：祖靈吉兆！（狩獵攻擊力 +15%）":"🐦 占卜鳥 sisi 在前方急促亂鳴：山林凶兆！（攻擊 -15%，可找部落巫師 Pulingaw 祈福化解）")}if(a==="town")this.state.weatherState="clear";else{if(this.weatherTimer-=t,this.weatherTimer<=0){this.weatherTimer=26+Math.random()*18;const W=Math.random(),k=W<.45?"clear":W<.75?"mist":"storm";if(k!==this.state.weatherState)if(this.state.weatherState=k,k==="storm"){const it=this.state.party.some(st=>me(st).weatherProof);te(it?"⛈️ 大武山午後雷陣雨降臨！芋頭葉防雨蓑衣成功為你擋雨！":"⛈️ 大武山午後雷陣雨來襲！未穿戴芋頭葉防雨蓑衣將受雨水寒氣侵襲！")}else k==="mist"&&te("🌫️ 山嵐迷霧籠罩大武山林...")}this.state.weatherState==="storm"&&(this.state.party.some(k=>me(k).weatherProof)||(this.stormTick+=t,this.stormTick>=4.5&&(this.stormTick=0,this.state.party[0].hp=Math.max(1,this.state.party[0].hp-1))))}const O=this.getNearestInteractable(),Y=document.getElementById("interaction-prompt"),j=document.getElementById("btn-touch-interact"),$=O?O.label:"";$!==this.lastPromptText&&(this.lastPromptText=$,O?(Y.innerHTML=this.touchEnabled?`👆 點此 ${O.label}`:`按 <kbd>E</kbd> ${O.label}`,Y.classList.remove("hidden"),j&&(j.textContent=`💬 ${O.label}`,j.classList.remove("hidden"))):(Y.classList.add("hidden"),j&&j.classList.add("hidden"))),this.menuUI.updateHUD({pos:this.playerPos,biomeId:a,underwater:c,oxygen:this.oxygen}),this.updateWorldLabels()}updateWorldLabels(){if(this.battle.active||this.menuUI.isOpen()){this.worldLabelsEl.classList.add("hidden");return}this.worldLabelsEl.classList.remove("hidden");const t=new Set,e=[];for(const n of this.npcMeshes)if(n.mesh.position.distanceTo(this.playerPos)<20){const i=n.data.role==="inn"?"🛏️ ":n.data.role==="shop"?"🏪 ":n.data.role==="king"?"👑 ":"🤝 ";e.push({id:`npc_${n.data.id}`,pos:n.mesh.position.clone().add(new B(0,2.2,0)),text:`${i}${n.data.name}`,cls:"world-label"})}for(const n of this.worldSigns){const i=new B(n.x,n.y,n.z);i.distanceTo(this.playerPos)<22&&e.push({id:n.id,pos:i,text:n.text,cls:"world-label sign"})}for(const n of this.chestMeshes)!n.data.opened&&n.mesh.position.distanceTo(this.playerPos)<12&&e.push({id:`chest_${n.data.id}`,pos:n.mesh.position.clone().add(new B(0,1.3,0)),text:`💎 ${n.data.label}`,cls:"world-label sign"});for(const n of this.resourceMeshes)!n.data.gathered&&n.mesh.position.distanceTo(this.playerPos)<12&&e.push({id:`res_${n.data.id}`,pos:n.mesh.position.clone().add(new B(0,1.35,0)),text:`⛏️ ${n.data.label}`,cls:"world-label sign"});for(const n of e){const i=n.pos.clone().project(this.camera);if(i.z>1)continue;const r=Math.round((i.x*.5+.5)*window.innerWidth),o=Math.round((-i.y*.5+.5)*window.innerHeight);if(r<20||r>window.innerWidth-20||o<20||o>window.innerHeight-20)continue;t.add(n.id);let a=this.labelPool.get(n.id);a||(a=document.createElement("div"),a.className=n.cls,a.textContent=n.text,this.worldLabelsEl.appendChild(a),this.labelPool.set(n.id,a)),a.style.display="block",a.style.transform=`translate3d(${r}px, ${o}px, 0) translate(-50%, -100%)`}for(const[n,i]of this.labelPool.entries())t.has(n)||(i.style.display="none")}updateWeather(t,e,n){const i=e!=="town"&&this.state.weatherState!=="clear",r=e==="frost"||e==="volcano"||n||i,o=n?10416383:e==="volcano"?16742178:this.state.weatherState==="storm"?8308991:this.state.weatherState==="mist"?14477299:16777215;for(const a of this.weatherParticles)if(a.mesh.visible=r,!!r){if(a.mesh.material.color.setHex(o),e==="volcano"||n)a.oy+=a.speed*t,a.oy>14&&(a.oy=0);else{const l=this.state.weatherState==="storm"?2.6:1;a.oy-=a.speed*l*t,a.oy<0&&(a.oy=14)}a.mesh.position.set(this.playerPos.x+a.ox,this.playerPos.y-2+a.oy,this.playerPos.z+a.oz)}}updateRoamingMonsters(t,e){var n;this.encounterGrace>0&&(this.encounterGrace-=t);for(const i of this.roamingMonsters){if(!i.alive){i.respawnTimer-=t,i.respawnTimer<=0&&(i.alive=!0,i.mesh.visible=!0,i.mesh.position.set(i.homeX,this.world.getSurfaceY(i.homeX,i.homeZ),i.homeZ));continue}const r=i.mesh.position.distanceTo(this.playerPos);r<8&&this.encounterGrace<=0?i.dirAngle=Math.atan2(this.playerPos.x-i.mesh.position.x,this.playerPos.z-i.mesh.position.z):Math.random()<t*.7&&(i.dirAngle+=(Math.random()-.5)*2);const o=r<7.5?2.1:1.2,a=i.mesh.position.x+Math.sin(i.dirAngle)*o*t,l=i.mesh.position.z+Math.cos(i.dirAngle)*o*t;if(Math.hypot(a-i.homeX,l-i.homeZ)<10&&Oi(Math.round(a),Math.round(l))===i.biome){const c=this.world.getSurfaceY(Math.round(a),Math.round(l)),d=this.world.getBlock(Math.round(a),c-1,Math.round(l)),h=i.biome==="labyrinth"&&this.world.isSolid(Math.round(a),13,Math.round(l));d!==z.LAVA&&!h?(i.mesh.position.set(a,i.biome==="underwater"?Math.min(bs-2,c):c,l),i.mesh.rotation.y=i.dirAngle):i.dirAngle+=Math.PI}else i.dirAngle+=Math.PI*.75;if(fi(i.mesh,e,6,!0),r<1.3&&this.encounterGrace<=0&&!this.menuUI.isOpen()){i.alive=!1,i.mesh.visible=!1,i.respawnTimer=18;const c=mn[i.biome].monsters,d=((n=this.state.party[0])==null?void 0:n.level)||1,h=this.state.party.length>=2&&d>=2&&Math.random()<.45?2:1,u=[i.monsterId];for(let f=1;f<h;f++)u.push(c[Math.floor(Math.random()*c.length)]);this.launchBattle({monsterIds:u,biomeId:i.biome});break}}for(const i of this.npcMeshes)i.mesh.position.distanceTo(this.playerPos)<10&&i.mesh.lookAt(this.playerPos.x,i.mesh.position.y,this.playerPos.z)}loop(t){if(requestAnimationFrame(i=>this.loop(i)),this.contextLost)return;const e=Math.min(.05,Math.max(.001,(t-this.lastTime)/1e3));this.lastTime=t;const n=t/1e3;if(!this.running){const i=n*.14;this.camera.position.set(Math.sin(i)*28,24,Math.cos(i)*28),this.camera.lookAt(0,12,0),this.renderer.render(this.scene,this.camera);return}this.battle.active?this.battle.update(e,n):this.menuUI.isOpen()||(this.updatePlayer(e,n),this.updateRoamingMonsters(e,n)),this.renderer.render(this.scene,this.camera)}}window.addEventListener("DOMContentLoaded",()=>{new $p});
