import{p as gg}from"./index-eJ_5E3b4.js";/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Mu="187",Wr={ROTATE:0,DOLLY:1,PAN:2},Gr={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},_g=0,Pf=1,vg=2,Vo=1,xg=2,No=3,Is=0,Sn=1,an=2,Xr=0,or=1,hs=2,Lf=3,Df=4,yg=5,kr=100,Mg=101,Sg=102,bg=103,wg=104,Eg=200,Tg=201,Ag=202,Rg=203,Zp=204,Kp=205,Cg=206,Pg=207,Lg=208,Dg=209,Ig=210,Ng=211,Ug=212,Og=213,Fg=214,oh=0,ah=1,lh=2,Qo=3,ch=4,hh=5,uh=6,fh=7,Kl=0,zg=1,Bg=2,os=0,$p=1,Jp=2,Qp=3,Su=4,jp=5,tm=6,em=7,nm=300,Qr=301,jo=302,ac=303,lc=304,dh=1e3,is=1001,ph=1002,Mn=1003,kg=1004,Ta=1005,mn=1006,cc=1007,ss=1008,ti=1009,im=1010,sm=1011,ta=1012,bu=1013,ki=1014,Ei=1015,gi=1016,wu=1017,Eu=1018,jr=1020,rm=35902,om=35899,am=1021,lm=1022,Ti=1023,Ns=1026,As=1027,Tu=1028,Au=1029,ur=1030,Ru=1031,Cu=1033,dl=33776,pl=33777,ml=33778,gl=33779,mh=35840,gh=35841,_h=35842,vh=35843,xh=36196,yh=37492,Mh=37496,Sh=37488,bh=37489,El=37490,wh=37491,Eh=37808,Th=37809,Ah=37810,Rh=37811,Ch=37812,Ph=37813,Lh=37814,Dh=37815,Ih=37816,Nh=37817,Uh=37818,Oh=37819,Fh=37820,zh=37821,Bh=36492,kh=36494,Gh=36495,Vh=36283,Hh=36284,Tl=36285,Wh=36286,Gg=3200,ea=0,Vg=1,Ts="",kn="srgb",Al="srgb-linear",Rl="linear",Pe="srgb",hc=7680,Hg=519,Wg=512,Xg=513,Yg=514,cm=515,qg=516,Zg=517,hm=518,um=519,fm=35044,If=35048,Nf="300 es",Ai=2e3,na=2001;function Kg(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function ia(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function $g(){const s=ia("canvas");return s.style.display="block",s}const Uf={};function Cl(...s){const t="THREE."+s.shift();console.log(t,...s)}function dm(s){const t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function ie(...s){s=dm(s);const t="THREE."+s.shift();{const e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function be(...s){s=dm(s);const t="THREE."+s.shift();{const e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function Yr(...s){const t=s.join(" ");t in Uf||(Uf[t]=!0,ie(...s))}function Jg(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const Qg={[oh]:oh,[lh]:uh,[ch]:ch,[Qo]:hh,[ah]:ah,[uh]:lh,[fh]:fh,[hh]:Qo};class Bs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const i=n[t];if(i!==void 0){const r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}}const Tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Of=1234567;const Ho=Math.PI/180,sa=180/Math.PI;function ds(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Tn[s&255]+Tn[s>>8&255]+Tn[s>>16&255]+Tn[s>>24&255]+"-"+Tn[t&255]+Tn[t>>8&255]+"-"+Tn[t>>16&15|64]+Tn[t>>24&255]+"-"+Tn[e&63|128]+Tn[e>>8&255]+"-"+Tn[e>>16&255]+Tn[e>>24&255]+Tn[n&255]+Tn[n>>8&255]+Tn[n>>16&255]+Tn[n>>24&255]).toLowerCase()}function le(s,t,e){return Math.max(t,Math.min(e,s))}function Pu(s,t){return(s%t+t)%t}function jg(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function t_(s,t,e){return s!==t?(e-s)/(t-s):0}function Wo(s,t,e){return(1-e)*s+e*t}function e_(s,t,e,n){return Wo(s,t,1-Math.exp(-e*n))}function n_(s,t=1){return t-Math.abs(Pu(s,t*2)-t)}function i_(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function s_(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function r_(s,t){return s+Math.floor(Math.random()*(t-s+1))}function o_(s,t){return s+Math.random()*(t-s)}function a_(s){return s*(.5-Math.random())}function l_(s){s!==void 0&&(Of=s);let t=Of+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function c_(s){return s*Ho}function h_(s){return s*sa}function u_(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function f_(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function pm(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function d_(s,t,e,n,i){const r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),d=o((t-n)/2),f=r((n-t)/2),_=o((n-t)/2);switch(i){case"XYX":s.set(a*h,l*u,l*d,a*c);break;case"YZY":s.set(l*d,a*h,l*u,a*c);break;case"ZXZ":s.set(l*u,l*d,a*h,a*c);break;case"XZX":s.set(a*h,l*_,l*f,a*c);break;case"YXY":s.set(l*f,a*h,l*_,a*c);break;case"ZYZ":s.set(l*_,l*f,a*h,a*c);break;default:ie("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function $l(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Lu(s,t){if(t.constructor===Float32Array)return s;const e=$l(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function Du(s,t){if(t.constructor===Float32Array)return s;const e=$l(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}const Vt={DEG2RAD:Ho,RAD2DEG:sa,generateUUID:ds,clamp:le,euclideanModulo:Pu,mapLinear:jg,inverseLerp:t_,lerp:Wo,damp:e_,pingpong:n_,smoothstep:i_,smootherstep:s_,randInt:r_,randFloat:o_,randFloatSpread:a_,seededRandom:l_,degToRad:c_,radToDeg:h_,isPowerOfTwo:u_,ceilPowerOfTwo:f_,floorPowerOfTwo:pm,setQuaternionFromProperEuler:d_,normalize:Du,denormalize:Lu},Ef=class Ef{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(le(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Ef.prototype.isVector2=!0;let ct=Ef;class Gi{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],d=r[o+0],f=r[o+1],_=r[o+2],g=r[o+3];if(u!==g||l!==d||c!==f||h!==_){let m=l*d+c*f+h*_+u*g;m<0&&(d=-d,f=-f,_=-_,g=-g,m=-m);let p=1-a;if(m<.9995){const v=Math.acos(m),x=Math.sin(v);p=Math.sin(p*v)/x,a=Math.sin(a*v)/x,l=l*p+d*a,c=c*p+f*a,h=h*p+_*a,u=u*p+g*a}else{l=l*p+d*a,c=c*p+f*a,h=h*p+_*a,u=u*p+g*a;const v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,o){const a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[o],d=r[o+1],f=r[o+2],_=r[o+3];return t[e]=a*_+h*u+l*f-c*d,t[e+1]=l*_+h*d+c*u-a*f,t[e+2]=c*_+h*f+a*d-l*u,t[e+3]=h*_-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(r/2),d=l(n/2),f=l(i/2),_=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*_,this._y=c*f*u-d*h*_,this._z=c*h*_+d*f*u,this._w=c*h*u-d*f*_;break;case"YXZ":this._x=d*h*u+c*f*_,this._y=c*f*u-d*h*_,this._z=c*h*_-d*f*u,this._w=c*h*u+d*f*_;break;case"ZXY":this._x=d*h*u-c*f*_,this._y=c*f*u+d*h*_,this._z=c*h*_+d*f*u,this._w=c*h*u-d*f*_;break;case"ZYX":this._x=d*h*u-c*f*_,this._y=c*f*u+d*h*_,this._z=c*h*_-d*f*u,this._w=c*h*u+d*f*_;break;case"YZX":this._x=d*h*u+c*f*_,this._y=c*f*u+d*h*_,this._z=c*h*_-d*f*u,this._w=c*h*u-d*f*_;break;case"XZY":this._x=d*h*u-c*f*_,this._y=c*f*u-d*h*_,this._z=c*h*_+d*f*u,this._w=c*h*u+d*f*_;break;default:ie("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-i)*f}else if(n>a&&n>u){const f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+c)/f}else if(a>u){const f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-n-a);this._w=(o-i)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(le(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+i*c-r*l,this._y=i*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,i=-i,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){const c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Tf=class Tf{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ff.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ff.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),h=2*(a*e-r*i),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=i+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return uc.copy(this).projectOnVector(t),this.sub(uc)}reflect(t){return this.sub(uc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(le(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Tf.prototype.isVector3=!0;let N=Tf;const uc=new N,Ff=new Gi,Af=class Af{constructor(t,e,n,i,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c)}set(t,e,n,i,r,o,a,l,c){const h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],_=n[8],g=i[0],m=i[3],p=i[6],v=i[1],x=i[4],M=i[7],w=i[2],S=i[5],y=i[8];return r[0]=o*g+a*v+l*w,r[3]=o*m+a*x+l*S,r[6]=o*p+a*M+l*y,r[1]=c*g+h*v+u*w,r[4]=c*m+h*x+u*S,r[7]=c*p+h*M+u*y,r[2]=d*g+f*v+_*w,r[5]=d*m+f*x+_*S,r[8]=d*p+f*M+_*y,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+i*r*c-i*o*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,_=e*u+n*d+i*f;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/_;return t[0]=u*g,t[1]=(i*c-h*n)*g,t[2]=(a*n-i*o)*g,t[3]=d*g,t[4]=(h*e-i*l)*g,t[5]=(i*r-a*e)*g,t[6]=f*g,t[7]=(n*l-c*e)*g,t[8]=(o*e-n*r)*g,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Yr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(fc.makeScale(t,e)),this}rotate(t){return Yr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(fc.makeRotation(-t)),this}translate(t,e){return Yr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(fc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Af.prototype.isMatrix3=!0;let oe=Af;const fc=new oe,zf=new oe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Bf=new oe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function p_(){const s={enabled:!0,workingColorSpace:Al,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Pe&&(i.r=as(i.r),i.g=as(i.g),i.b=as(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Pe&&(i.r=qr(i.r),i.g=qr(i.g),i.b=qr(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ts?Rl:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Al]:{primaries:t,whitePoint:n,transfer:Rl,toXYZ:zf,fromXYZ:Bf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:kn},outputColorSpaceConfig:{drawingBufferColorSpace:kn}},[kn]:{primaries:t,whitePoint:n,transfer:Pe,toXYZ:zf,fromXYZ:Bf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:kn}}}),s}const Me=p_();function as(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function qr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let vr;class m_{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{vr===void 0&&(vr=ia("canvas")),vr.width=t.width,vr.height=t.height;const i=vr.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=vr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=ia("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=as(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(as(e[n]/255)*255):e[n]=as(e[n]);return{data:e,width:t.width,height:t.height}}else return ie("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let g_=0;class Iu{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:g_++}),this.uuid=ds(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(dc(i[o].image)):r.push(dc(i[o]))}else r=dc(i);n.url=r}return e||(t.images[this.uuid]=n),n}}function dc(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?m_.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(ie("Texture: Unable to serialize Texture."),{})}let __=0;const pc=new N;class gn extends Bs{constructor(t=gn.DEFAULT_IMAGE,e=gn.DEFAULT_MAPPING,n=is,i=is,r=mn,o=ss,a=Ti,l=ti,c=gn.DEFAULT_ANISOTROPY,h=Ts){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:__++}),this.uuid=ds(),this.name="",this.source=new Iu(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ct(0,0),this.repeat=new ct(1,1),this.center=new ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new oe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(pc).x}get height(){return this.source.getSize(pc).y}get depth(){return this.source.getSize(pc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){ie(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){ie(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==nm)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case dh:t.x=t.x-Math.floor(t.x);break;case is:t.x=t.x<0?0:1;break;case ph:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case dh:t.y=t.y-Math.floor(t.y);break;case is:t.y=t.y<0?0:1;break;case ph:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}gn.DEFAULT_IMAGE=null;gn.DEFAULT_MAPPING=nm;gn.DEFAULT_ANISOTROPY=1;const Rf=class Rf{constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r;const l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],_=l[9],g=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-g)<.01&&Math.abs(_-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+g)<.1&&Math.abs(_+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const x=(c+1)/2,M=(f+1)/2,w=(p+1)/2,S=(h+d)/4,y=(u+g)/4,b=(_+m)/4;return x>M&&x>w?x<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(x),i=S/n,r=y/n):M>w?M<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(M),n=S/i,r=b/i):w<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(w),n=y/r,i=b/r),this.set(n,i,r,e),this}let v=Math.sqrt((m-_)*(m-_)+(u-g)*(u-g)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(m-_)/v,this.y=(u-g)/v,this.z=(d-h)/v,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this.w=le(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this.w=le(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Rf.prototype.isVector4=!0;let ke=Rf;class v_ extends Bs{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:mn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ke(0,0,t,e),this.scissorTest=!1,this.viewport=new ke(0,0,t,e),this.textures=[];const i=n.count;for(let r=0;r<i;r++)this.textures[r]=new gn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:mn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const i=Object.assign({},t.textures[e].image);this.textures[e].source=new Iu(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class mi extends v_{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class mm extends gn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Mn,this.minFilter=Mn,this.wrapR=is,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class x_ extends gn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Mn,this.minFilter=Mn,this.wrapR=is,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}const Zl=class Zl{constructor(t,e,n,i,r,o,a,l,c,h,u,d,f,_,g,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c,h,u,d,f,_,g,m)}set(t,e,n,i,r,o,a,l,c,h,u,d,f,_,g,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=_,p[11]=g,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Zl().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,n=t.elements,i=1/xr.setFromMatrixColumn(t,0).length(),r=1/xr.setFromMatrixColumn(t,1).length(),o=1/xr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const d=o*h,f=o*u,_=a*h,g=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+_*c,e[5]=d-g*c,e[9]=-a*l,e[2]=g-d*c,e[6]=_+f*c,e[10]=o*l}else if(t.order==="YXZ"){const d=l*h,f=l*u,_=c*h,g=c*u;e[0]=d+g*a,e[4]=_*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-_,e[6]=g+d*a,e[10]=o*l}else if(t.order==="ZXY"){const d=l*h,f=l*u,_=c*h,g=c*u;e[0]=d-g*a,e[4]=-o*u,e[8]=_+f*a,e[1]=f+_*a,e[5]=o*h,e[9]=g-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const d=o*h,f=o*u,_=a*h,g=a*u;e[0]=l*h,e[4]=_*c-f,e[8]=d*c+g,e[1]=l*u,e[5]=g*c+d,e[9]=f*c-_,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const d=o*l,f=o*c,_=a*l,g=a*c;e[0]=l*h,e[4]=g-d*u,e[8]=_*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+_,e[10]=d-g*u}else if(t.order==="XZY"){const d=o*l,f=o*c,_=a*l,g=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+g,e[5]=o*h,e[9]=f*u-_,e[2]=_*u-f,e[6]=a*h,e[10]=g*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(y_,t,M_)}lookAt(t,e,n){const i=this.elements;return Kn.subVectors(t,e),Kn.lengthSq()===0&&(Kn.z=1),Kn.normalize(),vs.crossVectors(n,Kn),vs.lengthSq()===0&&(Math.abs(n.z)===1?Kn.x+=1e-4:Kn.z+=1e-4,Kn.normalize(),vs.crossVectors(n,Kn)),vs.normalize(),Aa.crossVectors(Kn,vs),i[0]=vs.x,i[4]=Aa.x,i[8]=Kn.x,i[1]=vs.y,i[5]=Aa.y,i[9]=Kn.y,i[2]=vs.z,i[6]=Aa.z,i[10]=Kn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],_=n[2],g=n[6],m=n[10],p=n[14],v=n[3],x=n[7],M=n[11],w=n[15],S=i[0],y=i[4],b=i[8],T=i[12],C=i[1],L=i[5],D=i[9],O=i[13],P=i[2],I=i[6],F=i[10],G=i[14],tt=i[3],H=i[7],K=i[11],et=i[15];return r[0]=o*S+a*C+l*P+c*tt,r[4]=o*y+a*L+l*I+c*H,r[8]=o*b+a*D+l*F+c*K,r[12]=o*T+a*O+l*G+c*et,r[1]=h*S+u*C+d*P+f*tt,r[5]=h*y+u*L+d*I+f*H,r[9]=h*b+u*D+d*F+f*K,r[13]=h*T+u*O+d*G+f*et,r[2]=_*S+g*C+m*P+p*tt,r[6]=_*y+g*L+m*I+p*H,r[10]=_*b+g*D+m*F+p*K,r[14]=_*T+g*O+m*G+p*et,r[3]=v*S+x*C+M*P+w*tt,r[7]=v*y+x*L+M*I+w*H,r[11]=v*b+x*D+M*F+w*K,r[15]=v*T+x*O+M*G+w*et,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],_=t[3],g=t[7],m=t[11],p=t[15],v=l*f-c*d,x=a*f-c*u,M=a*d-l*u,w=o*f-c*h,S=o*d-l*h,y=o*u-a*h;return e*(g*v-m*x+p*M)-n*(_*v-m*w+p*S)+i*(_*x-g*w+p*y)-r*(_*M-g*S+m*y)}determinantAffine(){const t=this.elements,e=t[0],n=t[4],i=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+i*(r*c-o*l)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],_=t[12],g=t[13],m=t[14],p=t[15],v=e*a-n*o,x=e*l-i*o,M=e*c-r*o,w=n*l-i*a,S=n*c-r*a,y=i*c-r*l,b=h*g-u*_,T=h*m-d*_,C=h*p-f*_,L=u*m-d*g,D=u*p-f*g,O=d*p-f*m,P=v*O-x*D+M*L+w*C-S*T+y*b;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const I=1/P;return t[0]=(a*O-l*D+c*L)*I,t[1]=(i*D-n*O-r*L)*I,t[2]=(g*y-m*S+p*w)*I,t[3]=(d*S-u*y-f*w)*I,t[4]=(l*C-o*O-c*T)*I,t[5]=(e*O-i*C+r*T)*I,t[6]=(m*M-_*y-p*x)*I,t[7]=(h*y-d*M+f*x)*I,t[8]=(o*D-a*C+c*b)*I,t[9]=(n*C-e*D-r*b)*I,t[10]=(_*S-g*M+p*v)*I,t[11]=(u*M-h*S-f*v)*I,t[12]=(a*T-o*L-l*b)*I,t[13]=(e*L-n*T+i*b)*I,t[14]=(g*x-_*w-m*v)*I,t[15]=(h*w-u*x+d*v)*I,this}scale(t){const e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,_=r*u,g=o*h,m=o*u,p=a*u,v=l*c,x=l*h,M=l*u,w=n.x,S=n.y,y=n.z;return i[0]=(1-(g+p))*w,i[1]=(f+M)*w,i[2]=(_-x)*w,i[3]=0,i[4]=(f-M)*S,i[5]=(1-(d+p))*S,i[6]=(m+v)*S,i[7]=0,i[8]=(_+x)*y,i[9]=(m-v)*y,i[10]=(1-(d+g))*y,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=xr.set(i[0],i[1],i[2]).length();const a=xr.set(i[4],i[5],i[6]).length(),l=xr.set(i[8],i[9],i[10]).length();r<0&&(o=-o),yi.copy(this);const c=1/o,h=1/a,u=1/l;return yi.elements[0]*=c,yi.elements[1]*=c,yi.elements[2]*=c,yi.elements[4]*=h,yi.elements[5]*=h,yi.elements[6]*=h,yi.elements[8]*=u,yi.elements[9]*=u,yi.elements[10]*=u,e.setFromRotationMatrix(yi),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,i,r,o,a=Ai,l=!1){const c=this.elements,h=2*r/(e-t),u=2*r/(n-i),d=(e+t)/(e-t),f=(n+i)/(n-i);let _,g;if(l)_=r/(o-r),g=o*r/(o-r);else if(a===Ai)_=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===na)_=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=Ai,l=!1){const c=this.elements,h=2/(e-t),u=2/(n-i),d=-(e+t)/(e-t),f=-(n+i)/(n-i);let _,g;if(l)_=1/(o-r),g=o/(o-r);else if(a===Ai)_=-2/(o-r),g=-(o+r)/(o-r);else if(a===na)_=-1/(o-r),g=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=_,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Zl.prototype.isMatrix4=!0;let we=Zl;const xr=new N,yi=new we,y_=new N(0,0,0),M_=new N(1,1,1),vs=new N,Aa=new N,Kn=new N,kf=new we,Gf=new Gi;class Li{constructor(t=0,e=0,n=0,i=Li.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(le(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-le(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(le(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-le(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(le(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-le(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:ie("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return kf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(kf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Gf.setFromEuler(this),this.setFromQuaternion(Gf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Li.DEFAULT_ORDER="XYZ";class Nu{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let S_=0;const Vf=new N,yr=new Gi,Zi=new we,Ra=new N,go=new N,b_=new N,w_=new Gi,Hf=new N(1,0,0),Wf=new N(0,1,0),Xf=new N(0,0,1),Yf={type:"added"},E_={type:"removed"},Mr={type:"childadded",child:null},mc={type:"childremoved",child:null};class ze extends Bs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:S_++}),this.uuid=ds(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ze.DEFAULT_UP.clone();const t=new N,e=new Li,n=new Gi,i=new N(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new we},normalMatrix:{value:new oe}}),this.matrix=new we,this.matrixWorld=new we,this.matrixAutoUpdate=ze.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ze.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Nu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return yr.setFromAxisAngle(t,e),this.quaternion.multiply(yr),this}rotateOnWorldAxis(t,e){return yr.setFromAxisAngle(t,e),this.quaternion.premultiply(yr),this}rotateX(t){return this.rotateOnAxis(Hf,t)}rotateY(t){return this.rotateOnAxis(Wf,t)}rotateZ(t){return this.rotateOnAxis(Xf,t)}translateOnAxis(t,e){return Vf.copy(t).applyQuaternion(this.quaternion),this.position.add(Vf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Hf,t)}translateY(t){return this.translateOnAxis(Wf,t)}translateZ(t){return this.translateOnAxis(Xf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Zi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ra.copy(t):Ra.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),go.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Zi.lookAt(go,Ra,this.up):Zi.lookAt(Ra,go,this.up),this.quaternion.setFromRotationMatrix(Zi),i&&(Zi.extractRotation(i.matrixWorld),yr.setFromRotationMatrix(Zi),this.quaternion.premultiply(yr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(be("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Yf),Mr.child=t,this.dispatchEvent(Mr),Mr.child=null):be("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(E_),mc.child=t,this.dispatchEvent(mc),mc.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Zi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Zi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Zi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Yf),Mr.child=t,this.dispatchEvent(Mr),Mr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(go,t,b_),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(go,w_,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,n=t.y,i=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*i,r[13]+=n-r[1]*e-r[5]*n-r[9]*i,r[14]+=i-r[2]*e-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){const r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];i.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),_=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),_.length>0&&(n.nodes=_)}return n.object=i,n;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}ze.DEFAULT_UP=new N(0,1,0);ze.DEFAULT_MATRIX_AUTO_UPDATE=!0;ze.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Zt extends ze{constructor(){super(),this.isGroup=!0,this.type="Group"}}const T_={type:"move"};class gc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Zt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Zt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Zt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const g of t.hand.values()){const m=e.getJointPose(g,n),p=this._getHandJoint(c,g);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,_=.005;c.inputState.pinching&&d>f+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(T_)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Zt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const gm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},xs={h:0,s:0,l:0},Ca={h:0,s:0,l:0};function _c(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class Ft{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=kn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Me.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=Me.workingColorSpace){return this.r=t,this.g=e,this.b=n,Me.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=Me.workingColorSpace){if(t=Pu(t,1),e=le(e,0,1),n=le(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=_c(o,r,t+1/3),this.g=_c(o,r,t),this.b=_c(o,r,t-1/3)}return Me.colorSpaceToWorking(this,i),this}setStyle(t,e=kn){function n(r){r!==void 0&&parseFloat(r)<1&&ie("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ie("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);ie("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=kn){const n=gm[t.toLowerCase()];return n!==void 0?this.setHex(n,e):ie("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=as(t.r),this.g=as(t.g),this.b=as(t.b),this}copyLinearToSRGB(t){return this.r=qr(t.r),this.g=qr(t.g),this.b=qr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=kn){return Me.workingToColorSpace(An.copy(this),t),Math.round(le(An.r*255,0,255))*65536+Math.round(le(An.g*255,0,255))*256+Math.round(le(An.b*255,0,255))}getHexString(t=kn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Me.workingColorSpace){Me.workingToColorSpace(An.copy(this),e);const n=An.r,i=An.g,r=An.b,o=Math.max(n,i,r),a=Math.min(n,i,r);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Me.workingColorSpace){return Me.workingToColorSpace(An.copy(this),e),t.r=An.r,t.g=An.g,t.b=An.b,t}getStyle(t=kn){Me.workingToColorSpace(An.copy(this),t);const e=An.r,n=An.g,i=An.b;return t!==kn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(xs),this.setHSL(xs.h+t,xs.s+e,xs.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(xs),t.getHSL(Ca);const n=Wo(xs.h,Ca.h,e),i=Wo(xs.s,Ca.s,e),r=Wo(xs.l,Ca.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const An=new Ft;Ft.NAMES=gm;class Uu{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ft(t),this.density=e}clone(){return new Uu(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Pl extends ze{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Li,this.environmentIntensity=1,this.environmentRotation=new Li,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}const Mi=new N,Ki=new N,vc=new N,$i=new N,Sr=new N,br=new N,qf=new N,xc=new N,yc=new N,Mc=new N,Sc=new ke,bc=new ke,wc=new ke;class ei{constructor(t=new N,e=new N,n=new N){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Mi.subVectors(t,e),i.cross(Mi);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){Mi.subVectors(i,e),Ki.subVectors(n,e),vc.subVectors(t,e);const o=Mi.dot(Mi),a=Mi.dot(Ki),l=Mi.dot(vc),c=Ki.dot(Ki),h=Ki.dot(vc),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;const d=1/u,f=(c*l-a*h)*d,_=(o*h-a*l)*d;return r.set(1-f-_,_,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,$i)===null?!1:$i.x>=0&&$i.y>=0&&$i.x+$i.y<=1}static getInterpolation(t,e,n,i,r,o,a,l){return this.getBarycoord(t,e,n,i,$i)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,$i.x),l.addScaledVector(o,$i.y),l.addScaledVector(a,$i.z),l)}static getInterpolatedAttribute(t,e,n,i,r,o){return Sc.setScalar(0),bc.setScalar(0),wc.setScalar(0),Sc.fromBufferAttribute(t,e),bc.fromBufferAttribute(t,n),wc.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(Sc,r.x),o.addScaledVector(bc,r.y),o.addScaledVector(wc,r.z),o}static isFrontFacing(t,e,n,i){return Mi.subVectors(n,e),Ki.subVectors(t,e),Mi.cross(Ki).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Mi.subVectors(this.c,this.b),Ki.subVectors(this.a,this.b),Mi.cross(Ki).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return ei.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return ei.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return ei.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return ei.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return ei.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,r=this.c;let o,a;Sr.subVectors(i,n),br.subVectors(r,n),xc.subVectors(t,n);const l=Sr.dot(xc),c=br.dot(xc);if(l<=0&&c<=0)return e.copy(n);yc.subVectors(t,i);const h=Sr.dot(yc),u=br.dot(yc);if(h>=0&&u<=h)return e.copy(i);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(Sr,o);Mc.subVectors(t,r);const f=Sr.dot(Mc),_=br.dot(Mc);if(_>=0&&f<=_)return e.copy(r);const g=f*c-l*_;if(g<=0&&c>=0&&_<=0)return a=c/(c-_),e.copy(n).addScaledVector(br,a);const m=h*_-f*u;if(m<=0&&u-h>=0&&f-_>=0)return qf.subVectors(r,i),a=(u-h)/(u-h+(f-_)),e.copy(i).addScaledVector(qf,a);const p=1/(m+g+d);return o=g*p,a=d*p,e.copy(n).addScaledVector(Sr,o).addScaledVector(br,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class pr{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Si.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Si.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Si.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Si):Si.fromBufferAttribute(r,o),Si.applyMatrix4(t.matrixWorld),this.expandByPoint(Si);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Pa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Pa.copy(n.boundingBox)),Pa.applyMatrix4(t.matrixWorld),this.union(Pa)}const i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Si),Si.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(_o),La.subVectors(this.max,_o),wr.subVectors(t.a,_o),Er.subVectors(t.b,_o),Tr.subVectors(t.c,_o),ys.subVectors(Er,wr),Ms.subVectors(Tr,Er),qs.subVectors(wr,Tr);let e=[0,-ys.z,ys.y,0,-Ms.z,Ms.y,0,-qs.z,qs.y,ys.z,0,-ys.x,Ms.z,0,-Ms.x,qs.z,0,-qs.x,-ys.y,ys.x,0,-Ms.y,Ms.x,0,-qs.y,qs.x,0];return!Ec(e,wr,Er,Tr,La)||(e=[1,0,0,0,1,0,0,0,1],!Ec(e,wr,Er,Tr,La))?!1:(Da.crossVectors(ys,Ms),e=[Da.x,Da.y,Da.z],Ec(e,wr,Er,Tr,La))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Si).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Si).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ji[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ji[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ji[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ji[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ji[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ji[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ji[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ji[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ji),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Ji=[new N,new N,new N,new N,new N,new N,new N,new N],Si=new N,Pa=new pr,wr=new N,Er=new N,Tr=new N,ys=new N,Ms=new N,qs=new N,_o=new N,La=new N,Da=new N,Zs=new N;function Ec(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Zs.fromArray(s,r);const a=i.x*Math.abs(Zs.x)+i.y*Math.abs(Zs.y)+i.z*Math.abs(Zs.z),l=t.dot(Zs),c=e.dot(Zs),h=n.dot(Zs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const je=new N,Ia=new ct;let A_=0;class _n extends Bs{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:A_++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=fm,this.updateRanges=[],this.gpuType=Ei,this.version=0,this._normalizationScale=t!==void 0?$l(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ia.fromBufferAttribute(this,e),Ia.applyMatrix3(t),this.setXY(e,Ia.x,Ia.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyMatrix3(t),this.setXYZ(e,je.x,je.y,je.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyMatrix4(t),this.setXYZ(e,je.x,je.y,je.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyNormalMatrix(t),this.setXYZ(e,je.x,je.y,je.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.transformDirection(t),this.setXYZ(e,je.x,je.y,je.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Lu(t,this.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):Du(t,this.array)}}class _m extends _n{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class vm extends _n{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class te extends _n{constructor(t,e,n){super(new Float32Array(t),e,n)}}const R_=new pr,vo=new N,Tc=new N;class mr{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):R_.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;vo.subVectors(t,this.center);const e=vo.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(vo,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Tc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(vo.copy(t.center).add(Tc)),this.expandByPoint(vo.copy(t.center).sub(Tc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let C_=0;const ci=new we,Ac=new ze,Ar=new N,$n=new pr,xo=new pr,pn=new N;class ve extends Bs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:C_++}),this.uuid=ds(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Kg(t)?vm:_m)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new oe().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ci.makeRotationFromQuaternion(t),this.applyMatrix4(ci),this}rotateX(t){return ci.makeRotationX(t),this.applyMatrix4(ci),this}rotateY(t){return ci.makeRotationY(t),this.applyMatrix4(ci),this}rotateZ(t){return ci.makeRotationZ(t),this.applyMatrix4(ci),this}translate(t,e,n){return ci.makeTranslation(t,e,n),this.applyMatrix4(ci),this}scale(t,e,n){return ci.makeScale(t,e,n),this.applyMatrix4(ci),this}lookAt(t){return Ac.lookAt(t),Ac.updateMatrix(),this.applyMatrix4(Ac.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ar).negate(),this.translate(Ar.x,Ar.y,Ar.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,r=t.length;i<r;i++){const o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new te(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&ie("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new pr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){be("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const r=e[n];$n.setFromBufferAttribute(r),this.morphTargetsRelative?(pn.addVectors(this.boundingBox.min,$n.min),this.boundingBox.expandByPoint(pn),pn.addVectors(this.boundingBox.max,$n.max),this.boundingBox.expandByPoint(pn)):(this.boundingBox.expandByPoint($n.min),this.boundingBox.expandByPoint($n.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&be('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new mr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){be("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){const n=this.boundingSphere.center;if($n.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];xo.setFromBufferAttribute(a),this.morphTargetsRelative?(pn.addVectors($n.min,xo.min),$n.expandByPoint(pn),pn.addVectors($n.max,xo.max),$n.expandByPoint(pn)):($n.expandByPoint(xo.min),$n.expandByPoint(xo.max))}$n.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)pn.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(pn));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)pn.fromBufferAttribute(a,c),l&&(Ar.fromBufferAttribute(t,c),pn.add(Ar)),i=Math.max(i,n.distanceToSquared(pn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&be('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){be("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,r=e.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new _n(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));const a=[],l=[],c=new Uint8Array(n.count);for(let T=0;T<n.count;T++)a[T]=new N,l[T]=new N;const h=new N,u=new N,d=new N,f=new ct,_=new ct,g=new ct,m=new N,p=new N;function v(T,C,L){c[T]=c[C]=c[L]=1,h.fromBufferAttribute(n,T),u.fromBufferAttribute(n,C),d.fromBufferAttribute(n,L),f.fromBufferAttribute(r,T),_.fromBufferAttribute(r,C),g.fromBufferAttribute(r,L),u.sub(h),d.sub(h),_.sub(f),g.sub(f);const D=1/(_.x*g.y-g.x*_.y);isFinite(D)&&(m.copy(u).multiplyScalar(g.y).addScaledVector(d,-_.y).multiplyScalar(D),p.copy(d).multiplyScalar(_.x).addScaledVector(u,-g.x).multiplyScalar(D),a[T].add(m),a[C].add(m),a[L].add(m),l[T].add(p),l[C].add(p),l[L].add(p))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let T=0,C=x.length;T<C;++T){const L=x[T],D=L.start,O=L.count;for(let P=D,I=D+O;P<I;P+=3)v(t.getX(P+0),t.getX(P+1),t.getX(P+2))}const M=new N,w=new N,S=new N,y=new N;function b(T){S.fromBufferAttribute(i,T),y.copy(S);const C=a[T];M.copy(C),M.sub(S.multiplyScalar(S.dot(C))).normalize(),w.crossVectors(y,C);const D=w.dot(l[T])<0?-1:1;o.setXYZW(T,M.x,M.y,M.z,D)}for(let T=0,C=n.count;T<C;++T)c[T]&&b(T);this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new _n(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const i=new N,r=new N,o=new N,a=new N,l=new N,c=new N,h=new N,u=new N;if(t)for(let d=0,f=t.count;d<f;d+=3){const _=t.getX(d+0),g=t.getX(d+1),m=t.getX(d+2);i.fromBufferAttribute(e,_),r.fromBufferAttribute(e,g),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,_),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)i.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)pn.fromBufferAttribute(t,e),pn.normalize(),t.setXYZ(e,pn.x,pn.y,pn.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h);let f=0,_=0;for(let g=0,m=l.length;g<m;g++){a.isInterleavedBufferAttribute?f=l[g]*a.data.stride+a.offset:f=l[g]*h;for(let p=0;p<h;p++)d[_++]=c[f++]}return new _n(d,h,u)}if(this.index===null)return ie("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ve,n=this.index.array,i=this.attributes;for(const a in i){const l=i[a],c=t(l,n);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){const d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const i=t.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,h=o.length;c<h;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class P_{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=fm,this.updateRanges=[],this.version=0,this.uuid=ds()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=Zf(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);const n=new this.array.constructor(t.arrayBuffers[e]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=Zf(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function Zf(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=ds()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}const Nn=new N;class Ll{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i,this._normalizationScale=t!==void 0?$l(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Nn.fromBufferAttribute(this,e),Nn.applyMatrix4(t),this.setXYZ(e,Nn.x,Nn.y,Nn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Nn.fromBufferAttribute(this,e),Nn.applyNormalMatrix(t),this.setXYZ(e,Nn.x,Nn.y,Nn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Nn.fromBufferAttribute(this,e),Nn.transformDirection(t),this.setXYZ(e,Nn.x,Nn.y,Nn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Cl("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new _n(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Ll(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Cl("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Lu(t,this.data.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):Du(t,this.data.array)}}const Rc=new N,L_=new N,D_=new oe;class es{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=Rc.subVectors(n,e).cross(L_.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){const i=t.delta(Rc),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(i,o)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||D_.getNormalMatrix(t),i=this.coplanarPoint(Rc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let I_=0;class Wi extends Bs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:I_++}),this.uuid=ds(),this.name="",this.type="Material",this.blending=or,this.side=Is,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Zp,this.blendDst=Kp,this.blendEquation=kr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ft(0,0,0),this.blendAlpha=0,this.depthFunc=Qo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Hg,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=hc,this.stencilZFail=hc,this.stencilZPass=hc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){ie(`Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){ie(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ft().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new es().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ct().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ct().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Ou extends Wi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ft(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Rr;const yo=new N,Cr=new N,Pr=new N,Lr=new ct,Mo=new ct,xm=new we,Na=new N,So=new N,Ua=new N,Kf=new ct,Cc=new ct,$f=new ct;class ym extends ze{constructor(t=new Ou){if(super(),this.isSprite=!0,this.type="Sprite",Rr===void 0){Rr=new ve;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new P_(e,5);Rr.setIndex([0,1,2,0,2,3]),Rr.setAttribute("position",new Ll(n,3,0,!1)),Rr.setAttribute("uv",new Ll(n,2,3,!1))}this.geometry=Rr,this.material=t,this.center=new ct(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&be('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Cr.setFromMatrixScale(this.matrixWorld),xm.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Pr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Cr.multiplyScalar(-Pr.z);const n=this.material.rotation;let i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));const o=this.center;Oa(Na.set(-.5,-.5,0),Pr,o,Cr,i,r),Oa(So.set(.5,-.5,0),Pr,o,Cr,i,r),Oa(Ua.set(.5,.5,0),Pr,o,Cr,i,r),Kf.set(0,0),Cc.set(1,0),$f.set(1,1);let a=t.ray.intersectTriangle(Na,So,Ua,!1,yo);if(a===null&&(Oa(So.set(-.5,.5,0),Pr,o,Cr,i,r),Cc.set(0,1),a=t.ray.intersectTriangle(Na,Ua,So,!1,yo),a===null))return;const l=t.ray.origin.distanceTo(yo);l<t.near||l>t.far||e.push({distance:l,point:yo.clone(),uv:ei.getInterpolation(yo,Na,So,Ua,Kf,Cc,$f,new ct),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){const e=super.toJSON(t);return e.object.center=this.center.toArray(),e}}function Oa(s,t,e,n,i,r){Lr.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(Mo.x=r*Lr.x-i*Lr.y,Mo.y=i*Lr.x+r*Lr.y):Mo.copy(Lr),s.copy(t),s.x+=Mo.x,s.y+=Mo.y,s.applyMatrix4(xm)}const Qi=new N,Pc=new N,Fa=new N,za=new N;class ya{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Qi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Qi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Qi.copy(this.origin).addScaledVector(this.direction,e),Qi.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Pc.copy(t).add(e).multiplyScalar(.5),Fa.copy(e).sub(t).normalize(),za.copy(this.origin).sub(Pc);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Fa),a=za.dot(this.direction),l=-za.dot(Fa),c=za.lengthSq(),h=Math.abs(1-o*o);let u,d,f,_;if(h>0)if(u=o*l-a,d=o*a-l,_=r*h,u>=0)if(d>=-_)if(d<=_){const g=1/h;u*=g,d*=g,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-_?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=_?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Pc).addScaledVector(Fa,d),f}intersectSphere(t,e){if(t.radius<0)return null;Qi.subVectors(t.center,this.origin);const n=Qi.dot(this.direction),i=Qi.dot(Qi)-n*n,r=t.radius*t.radius;if(i>r)return null;const o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,i=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,i=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Qi)!==null}intersectTriangle(t,e,n,i,r){const o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=t.x-o.x,d=t.y-o.y,f=t.z-o.z,_=e.x-o.x,g=e.y-o.y,m=e.z-o.z,p=n.x-o.x,v=n.y-o.y,x=n.z-o.z,M=Math.abs(l),w=Math.abs(c),S=Math.abs(h);let y,b,T,C,L,D,O,P,I,F,G,tt;if(M>=w&&M>=S?(T=l,D=u,I=_,tt=p,l>=0?(y=c,b=h,C=d,L=f,O=g,P=m,F=v,G=x):(y=h,b=c,C=f,L=d,O=m,P=g,F=x,G=v)):w>=S?(T=c,D=d,I=g,tt=v,c>=0?(y=h,b=l,C=f,L=u,O=m,P=_,F=x,G=p):(y=l,b=h,C=u,L=f,O=_,P=m,F=p,G=x)):(T=h,D=f,I=m,tt=x,h>=0?(y=l,b=c,C=u,L=d,O=_,P=g,F=p,G=v):(y=c,b=l,C=d,L=u,O=g,P=_,F=v,G=p)),T===0)return null;const H=y/T,K=b/T,et=1/T,Z=C-H*D,St=L-K*D,X=O-H*I,ot=P-K*I,W=F-H*tt,at=G-K*tt,nt=W*ot-at*X,Mt=Z*at-St*W,It=X*St-ot*Z;if(i){if(nt<0||Mt<0||It<0)return null}else if((nt<0||Mt<0||It<0)&&(nt>0||Mt>0||It>0))return null;const Tt=nt+Mt+It;if(Tt===0)return null;const Yt=et*(nt*D+Mt*I+It*tt);return(Tt>0?Yt<0:Yt>0)?null:this.at(Yt/Tt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Fn extends Wi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Li,this.combine=Kl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Jf=new we,Ks=new ya,Ba=new mr,Qf=new N,ka=new N,Ga=new N,Va=new N,Lc=new N,Ha=new N,jf=new N,Wa=new N;class jt extends ze{constructor(t=new ve,e=new Fn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const a=this.morphTargetInfluences;if(r&&a){Ha.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=a[l],u=r[l];h!==0&&(Lc.fromBufferAttribute(u,t),o?Ha.addScaledVector(Lc,h):Ha.addScaledVector(Lc.sub(e),h))}e.add(Ha)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ba.copy(n.boundingSphere),Ba.applyMatrix4(r),Ks.copy(t.ray).recast(t.near),!(Ba.containsPoint(Ks.origin)===!1&&(Ks.intersectSphere(Ba,Qf)===null||Ks.origin.distanceToSquared(Qf)>(t.far-t.near)**2))&&(Jf.copy(r).invert(),Ks.copy(t.ray).applyMatrix4(Jf),!(n.boundingBox!==null&&Ks.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ks)))}_computeIntersections(t,e,n){let i;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,g=d.length;_<g;_++){const m=d[_],p=o[m.materialIndex],v=Math.max(m.start,f.start),x=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let M=v,w=x;M<w;M+=3){const S=a.getX(M),y=a.getX(M+1),b=a.getX(M+2);i=Xa(this,p,t,n,c,h,u,S,y,b),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const _=Math.max(0,f.start),g=Math.min(a.count,f.start+f.count);for(let m=_,p=g;m<p;m+=3){const v=a.getX(m),x=a.getX(m+1),M=a.getX(m+2);i=Xa(this,o,t,n,c,h,u,v,x,M),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let _=0,g=d.length;_<g;_++){const m=d[_],p=o[m.materialIndex],v=Math.max(m.start,f.start),x=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let M=v,w=x;M<w;M+=3){const S=M,y=M+1,b=M+2;i=Xa(this,p,t,n,c,h,u,S,y,b),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const _=Math.max(0,f.start),g=Math.min(l.count,f.start+f.count);for(let m=_,p=g;m<p;m+=3){const v=m,x=m+1,M=m+2;i=Xa(this,o,t,n,c,h,u,v,x,M),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}}function N_(s,t,e,n,i,r,o,a){let l;if(t.side===Sn?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,t.side===Is,a),l===null)return null;Wa.copy(a),Wa.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(Wa);return c<e.near||c>e.far?null:{distance:c,point:Wa.clone(),object:s}}function Xa(s,t,e,n,i,r,o,a,l,c){s.getVertexPosition(a,ka),s.getVertexPosition(l,Ga),s.getVertexPosition(c,Va);const h=N_(s,t,e,n,ka,Ga,Va,jf);if(h){const u=new N;ei.getBarycoord(jf,ka,Ga,Va,u),i&&(h.uv=ei.getInterpolatedAttribute(i,a,l,c,u,new ct)),r&&(h.uv1=ei.getInterpolatedAttribute(r,a,l,c,u,new ct)),o&&(h.normal=ei.getInterpolatedAttribute(o,a,l,c,u,new N),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new N,materialIndex:0};ei.getNormal(ka,Ga,Va,d.normal),h.face=d,h.barycoord=u}return h}class Jl extends gn{constructor(t=null,e=1,n=1,i,r,o,a,l,c=Mn,h=Mn,u,d){super(null,o,a,l,c,h,i,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class td extends _n{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Dr=new we,ed=new we,Ya=[],nd=new pr,U_=new we,bo=new jt,wo=new mr;class ls extends jt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new td(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,U_)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new pr),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Dr),nd.copy(t.boundingBox).applyMatrix4(Dr),this.boundingBox.union(nd)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new mr),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Dr),wo.copy(t.boundingSphere).applyMatrix4(Dr),this.boundingSphere.union(wo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(bo.geometry=this.geometry,bo.material=this.material,bo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),wo.copy(this.boundingSphere),wo.applyMatrix4(n),t.ray.intersectsSphere(wo)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Dr),ed.multiplyMatrices(n,Dr),bo.matrixWorld=ed,bo.raycast(t,Ya);for(let o=0,a=Ya.length;o<a;o++){const l=Ya[o];l.instanceId=r,l.object=this,e.push(l)}Ya.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new td(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Jl(new Float32Array(i*this.count),i,this.count,Tu,Ei));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=i*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const $s=new mr,O_=new ct(.5,.5),qa=new N;class ra{constructor(t=new es,e=new es,n=new es,i=new es,r=new es,o=new es){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ai,n=!1){const i=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],_=r[8],g=r[9],m=r[10],p=r[11],v=r[12],x=r[13],M=r[14],w=r[15];if(i[0].setComponents(c-o,f-h,p-_,w-v).normalize(),i[1].setComponents(c+o,f+h,p+_,w+v).normalize(),i[2].setComponents(c+a,f+u,p+g,w+x).normalize(),i[3].setComponents(c-a,f-u,p-g,w-x).normalize(),n)i[4].setComponents(l,d,m,M).normalize(),i[5].setComponents(c-l,f-d,p-m,w-M).normalize();else if(i[4].setComponents(c-l,f-d,p-m,w-M).normalize(),e===Ai)i[5].setComponents(c+l,f+d,p+m,w+M).normalize();else if(e===na)i[5].setComponents(l,d,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),$s.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),$s.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere($s)}intersectsSprite(t){$s.center.set(0,0,0);const e=O_.distanceTo(t.center);return $s.radius=.7071067811865476+e,$s.applyMatrix4(t.matrixWorld),this.intersectsSphere($s)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(qa.x=i.normal.x>0?t.max.x:t.min.x,qa.y=i.normal.y>0?t.max.y:t.min.y,qa.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(qa)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const id=new we;class Fu{constructor(){this.coordinateSystem=Ai,this._frustums=[],this._count=0}setFromArrayCamera(t){const e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){const r=e[i];id.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new ra),n[i].setFromProjectionMatrix(id,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new ra),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new Fu().copy(this)}}class zu extends Wi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ft(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Dl=new N,Il=new N,sd=new we,Eo=new ya,Za=new mr,Dc=new N,rd=new N;class Mm extends ze{constructor(t=new ve,e=new zu){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)Dl.fromBufferAttribute(e,i-1),Il.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Dl.distanceTo(Il);t.setAttribute("lineDistance",new te(n,1))}else ie("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Za.copy(n.boundingSphere),Za.applyMatrix4(i),Za.radius+=r,t.ray.intersectsSphere(Za)===!1)return;sd.copy(i).invert(),Eo.copy(t.ray).applyMatrix4(sd);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){const f=Math.max(0,o.start),_=Math.min(h.count,o.start+o.count);for(let g=f,m=_-1;g<m;g+=c){const p=h.getX(g),v=h.getX(g+1),x=Ka(this,t,Eo,l,p,v,g);x&&e.push(x)}if(this.isLineLoop){const g=h.getX(_-1),m=h.getX(f),p=Ka(this,t,Eo,l,g,m,_-1);p&&e.push(p)}}else{const f=Math.max(0,o.start),_=Math.min(d.count,o.start+o.count);for(let g=f,m=_-1;g<m;g+=c){const p=Ka(this,t,Eo,l,g,g+1,g);p&&e.push(p)}if(this.isLineLoop){const g=Ka(this,t,Eo,l,_-1,f,_-1);g&&e.push(g)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Ka(s,t,e,n,i,r,o){const a=s.geometry.attributes.position;if(Dl.fromBufferAttribute(a,i),Il.fromBufferAttribute(a,r),e.distanceSqToSegment(Dl,Il,Dc,rd)>n)return;Dc.applyMatrix4(s.matrixWorld);const c=t.ray.origin.distanceTo(Dc);if(!(c<t.near||c>t.far))return{distance:c,point:rd.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}class F_ extends Mm{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}}class Bu extends Wi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ft(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const od=new we,Xh=new ya,$a=new mr,Ja=new N;class co extends ze{constructor(t=new ve,e=new Bu){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),$a.copy(n.boundingSphere),$a.applyMatrix4(i),$a.radius+=r,t.ray.intersectsSphere($a)===!1)return;od.copy(i).invert(),Xh.copy(t.ray).applyMatrix4(od);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){const d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let _=d,g=f;_<g;_++){const m=c.getX(_);Ja.fromBufferAttribute(u,m),ad(Ja,m,l,i,t,e,this)}}else{const d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let _=d,g=f;_<g;_++)Ja.fromBufferAttribute(u,_),ad(Ja,_,l,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function ad(s,t,e,n,i,r,o){const a=Xh.distanceSqToPoint(s);if(a<e){const l=new N;Xh.closestPointToPoint(s,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class z_ extends gn{constructor(t,e,n,i,r=mn,o=mn,a,l,c){super(t,e,n,i,r,o,a,l,c),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;const h=this;function u(){h.needsUpdate=!0,h._requestVideoFrameCallbackId=t.requestVideoFrameCallback(u)}"requestVideoFrameCallback"in t&&(this._requestVideoFrameCallbackId=t.requestVideoFrameCallback(u))}clone(){return new this.constructor(this.image).copy(this)}update(){const t=this.image;"requestVideoFrameCallback"in t===!1&&t.readyState>=t.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&(this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),this._requestVideoFrameCallbackId=0),super.dispose()}}class Sm extends gn{constructor(t=[],e=Qr,n,i,r,o,a,l,c,h){super(t,e,n,i,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class bm extends gn{constructor(t,e,n,i,r,o,a,l,c){super(t,e,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class to extends gn{constructor(t,e,n=ki,i,r,o,a=Mn,l=Mn,c,h=Ns,u=1){if(h!==Ns&&h!==As)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:t,height:e,depth:u};super(d,i,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Iu(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class wm extends to{constructor(t,e=ki,n=Qr,i,r,o=Mn,a=Mn,l,c=Ns){const h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,i,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class Em extends gn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class ps extends ve{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};const a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],h=[],u=[];let d=0,f=0;_("z","y","x",-1,-1,n,e,t,o,r,0),_("z","y","x",1,-1,n,e,-t,o,r,1),_("x","z","y",1,1,t,n,e,i,o,2),_("x","z","y",1,-1,t,n,-e,i,o,3),_("x","y","z",1,-1,t,e,n,i,r,4),_("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new te(c,3)),this.setAttribute("normal",new te(h,3)),this.setAttribute("uv",new te(u,2));function _(g,m,p,v,x,M,w,S,y,b,T){const C=M/y,L=w/b,D=M/2,O=w/2,P=S/2,I=y+1,F=b+1;let G=0,tt=0;const H=new N;for(let K=0;K<F;K++){const et=K*L-O;for(let Z=0;Z<I;Z++){const St=Z*C-D;H[g]=St*v,H[m]=et*x,H[p]=P,c.push(H.x,H.y,H.z),H[g]=0,H[m]=0,H[p]=S>0?1:-1,h.push(H.x,H.y,H.z),u.push(Z/y),u.push(1-K/b),G+=1}}for(let K=0;K<b;K++)for(let et=0;et<y;et++){const Z=d+et+I*K,St=d+et+I*(K+1),X=d+(et+1)+I*(K+1),ot=d+(et+1)+I*K;l.push(Z,St,ot),l.push(St,X,ot),tt+=6}a.addGroup(f,tt,T),f+=tt,d+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ps(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class ku extends ve{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const r=[],o=[],a=[],l=[],c=new N,h=new ct;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){const f=n+u/e*i;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new te(o,3)),this.setAttribute("normal",new te(a,3)),this.setAttribute("uv",new te(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ku(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Zn extends ve{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;i=Math.floor(i),r=Math.floor(r);const h=[],u=[],d=[],f=[];let _=0;const g=[],m=n/2;let p=0;v(),o===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new te(u,3)),this.setAttribute("normal",new te(d,3)),this.setAttribute("uv",new te(f,2));function v(){const M=new N,w=new N;let S=0;const y=(e-t)/n;for(let b=0;b<=r;b++){const T=[],C=b/r,L=C*(e-t)+t;for(let D=0;D<=i;D++){const O=D/i,P=O*l+a,I=Math.sin(P),F=Math.cos(P);w.x=L*I,w.y=-C*n+m,w.z=L*F,u.push(w.x,w.y,w.z),M.set(I,y,F).normalize(),d.push(M.x,M.y,M.z),f.push(O,1-C),T.push(_++)}g.push(T)}for(let b=0;b<i;b++)for(let T=0;T<r;T++){const C=g[T][b],L=g[T+1][b],D=g[T+1][b+1],O=g[T][b+1];(t>0||T!==0)&&(h.push(C,L,O),S+=3),(e>0||T!==r-1)&&(h.push(L,D,O),S+=3)}c.addGroup(p,S,0),p+=S}function x(M){const w=_,S=new ct,y=new N;let b=0;const T=M===!0?t:e,C=M===!0?1:-1;for(let D=1;D<=i;D++)u.push(0,m*C,0),d.push(0,C,0),f.push(.5,.5),_++;const L=_;for(let D=0;D<=i;D++){const P=D/i*l+a,I=Math.cos(P),F=Math.sin(P);y.x=T*F,y.y=m*C,y.z=T*I,u.push(y.x,y.y,y.z),d.push(0,C,0),S.x=I*.5+.5,S.y=F*.5*C+.5,f.push(S.x,S.y),_++}for(let D=0;D<i;D++){const O=w+D,P=L+D;M===!0?h.push(P,P+1,O):h.push(P+1,P,O),b+=3}c.addGroup(p,b,M===!0?1:2),p+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Zn(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Gu extends Zn{constructor(t=1,e=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new Gu(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Vu extends ve{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const r=[],o=[];a(i),c(n),h(),this.setAttribute("position",new te(r,3)),this.setAttribute("normal",new te(r.slice(),3)),this.setAttribute("uv",new te(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(v){const x=new N,M=new N,w=new N;for(let S=0;S<e.length;S+=3)f(e[S+0],x),f(e[S+1],M),f(e[S+2],w),l(x,M,w,v)}function l(v,x,M,w){const S=w+1,y=[];for(let b=0;b<=S;b++){y[b]=[];const T=v.clone().lerp(M,b/S),C=x.clone().lerp(M,b/S),L=S-b;for(let D=0;D<=L;D++)D===0&&b===S?y[b][D]=T:y[b][D]=T.clone().lerp(C,D/L)}for(let b=0;b<S;b++)for(let T=0;T<2*(S-b)-1;T++){const C=Math.floor(T/2);T%2===0?(d(y[b][C+1]),d(y[b+1][C]),d(y[b][C])):(d(y[b][C+1]),d(y[b+1][C+1]),d(y[b+1][C]))}}function c(v){const x=new N;for(let M=0;M<r.length;M+=3)x.x=r[M+0],x.y=r[M+1],x.z=r[M+2],x.normalize().multiplyScalar(v),r[M+0]=x.x,r[M+1]=x.y,r[M+2]=x.z}function h(){const v=new N;for(let x=0;x<r.length;x+=3){v.x=r[x+0],v.y=r[x+1],v.z=r[x+2];const M=m(v)/2/Math.PI+.5,w=p(v)/Math.PI+.5;o.push(M,1-w)}_(),u()}function u(){for(let v=0;v<o.length;v+=6){const x=o[v+0],M=o[v+2],w=o[v+4],S=Math.max(x,M,w),y=Math.min(x,M,w);S>.9&&y<.1&&(x<.2&&(o[v+0]+=1),M<.2&&(o[v+2]+=1),w<.2&&(o[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function f(v,x){const M=v*3;x.x=t[M+0],x.y=t[M+1],x.z=t[M+2]}function _(){const v=new N,x=new N,M=new N,w=new N,S=new ct,y=new ct,b=new ct;for(let T=0,C=0;T<r.length;T+=9,C+=6){v.set(r[T+0],r[T+1],r[T+2]),x.set(r[T+3],r[T+4],r[T+5]),M.set(r[T+6],r[T+7],r[T+8]),S.set(o[C+0],o[C+1]),y.set(o[C+2],o[C+3]),b.set(o[C+4],o[C+5]),w.copy(v).add(x).add(M).divideScalar(3);const L=m(w);g(S,C+0,v,L),g(y,C+2,x,L),g(b,C+4,M,L)}}function g(v,x,M,w){w<0&&v.x===1&&(o[x]=v.x-1),M.x===0&&M.z===0&&(o[x]=w/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vu(t.vertices,t.indices,t.radius,t.detail)}}class Xi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ie("Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let i=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);const h=n[i],d=n[i+1]-h,f=(o-h)/d;return(i+f)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);const o=this.getPoint(i),a=this.getPoint(r),l=e||(o.isVector2?new ct:new N);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new N,i=[],r=[],o=[],a=new N,l=new we;for(let f=0;f<=t;f++){const _=f/t;i[f]=this.getTangentAt(_,new N)}r[0]=new N,o[0]=new N;let c=Number.MAX_VALUE;const h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();const _=Math.acos(le(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,_))}o[f].crossVectors(i[f],r[f])}if(e===!0){let f=Math.acos(le(r[0].dot(r[t]),-1,1));f/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let _=1;_<=t;_++)r[_].applyMatrix4(l.makeRotationAxis(i[_],f*_)),o[_].crossVectors(i[_],r[_])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}}class Hu extends Xi{constructor(t=0,e=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new ct){const n=e,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);const a=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class B_ extends Hu{constructor(t,e,n,i,r,o){super(t,e,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Wu(){let s=0,t=0,e=0,n=0;function i(r,o,a,l){s=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,i(o,a,d,f)},calc:function(r){const o=r*r,a=o*r;return s+t*r+e*o+n*a}}}const ld=new N,cd=new N,Ic=new Wu,Nc=new Wu,Uc=new Wu;class fr extends Xi{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new N){const n=e,i=this.points,r=i.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%r]:(cd.subVectors(i[0],i[1]).add(i[0]),c=cd);const u=i[a%r],d=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(ld.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=ld),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let _=Math.pow(c.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);g<1e-4&&(g=1),_<1e-4&&(_=g),m<1e-4&&(m=g),Ic.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,_,g,m),Nc.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,_,g,m),Uc.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,_,g,m)}else this.curveType==="catmullrom"&&(Ic.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Nc.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Uc.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Ic.calc(l),Nc.calc(l),Uc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new N().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function hd(s,t,e,n,i){const r=(n-t)*.5,o=(i-e)*.5,a=s*s,l=s*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*s+e}function k_(s,t){const e=1-s;return e*e*t}function G_(s,t){return 2*(1-s)*s*t}function V_(s,t){return s*s*t}function Xo(s,t,e,n){return k_(s,t)+G_(s,e)+V_(s,n)}function H_(s,t){const e=1-s;return e*e*e*t}function W_(s,t){const e=1-s;return 3*e*e*s*t}function X_(s,t){return 3*(1-s)*s*s*t}function Y_(s,t){return s*s*s*t}function Yo(s,t,e,n,i){return H_(s,t)+W_(s,e)+X_(s,n)+Y_(s,i)}class Tm extends Xi{constructor(t=new ct,e=new ct,n=new ct,i=new ct){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new ct){const n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Yo(t,i.x,r.x,o.x,a.x),Yo(t,i.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Am extends Xi{constructor(t=new N,e=new N,n=new N,i=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new N){const n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Yo(t,i.x,r.x,o.x,a.x),Yo(t,i.y,r.y,o.y,a.y),Yo(t,i.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Rm extends Xi{constructor(t=new ct,e=new ct){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ct){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ct){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class q_ extends Xi{constructor(t=new N,e=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new N){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new N){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Cm extends Xi{constructor(t=new ct,e=new ct,n=new ct){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ct){const n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(Xo(t,i.x,r.x,o.x),Xo(t,i.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Pm extends Xi{constructor(t=new N,e=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new N){const n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(Xo(t,i.x,r.x,o.x),Xo(t,i.y,r.y,o.y),Xo(t,i.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Lm extends Xi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ct){const n=e,i=this.points,r=(i.length-1)*t,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(hd(a,l.x,c.x,h.x,u.x),hd(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new ct().fromArray(i))}return this}}var Nl=Object.freeze({__proto__:null,ArcCurve:B_,CatmullRomCurve3:fr,CubicBezierCurve:Tm,CubicBezierCurve3:Am,EllipseCurve:Hu,LineCurve:Rm,LineCurve3:q_,QuadraticBezierCurve:Cm,QuadraticBezierCurve3:Pm,SplineCurve:Lm});class Xu extends Xi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Nl[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const o=i[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const o=r[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(new Nl[i.type]().fromJSON(i))}return this.cacheLengths=null,this}}class ud extends Xu{constructor(t){super(),this.type="Path",this.currentPoint=new ct,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Rm(this.currentPoint.clone(),new ct(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const r=new Cm(this.currentPoint.clone(),new ct(t,e),new ct(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,o){const a=new Tm(this.currentPoint.clone(),new ct(t,e),new ct(n,i),new ct(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Lm(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,i,r,o),this}absarc(t,e,n,i,r,o){return this.absellipse(t,e,n,n,i,r,o),this}ellipse(t,e,n,i,r,o,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,r,o,a,l),this}absellipse(t,e,n,i,r,o,a,l){const c=new Hu(t,e,n,i,r,o,a,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class ms extends ud{constructor(t){super(t),this.uuid=ds(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(new ud().fromJSON(i))}return this}}function Z_(s,t,e=2){const n=t&&t.length,i=n?t[0]*e:s.length;let r=Dm(s,0,i,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=j_(s,t,r,e)),s.length>80*e){a=s[0],l=s[1];let h=a,u=l;for(let d=e;d<i;d+=e){const f=s[d],_=s[d+1];f<a&&(a=f),_<l&&(l=_),f>h&&(h=f),_>u&&(u=_)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return oa(r,o,e,a,l,c,0),o}function Dm(s,t,e,n,i){let r;if(i===hv(s,t,e,n)>0)for(let o=t;o<e;o+=n)r=fd(o/n|0,s[o],s[o+1],r);else for(let o=e-n;o>=t;o-=n)r=fd(o/n|0,s[o],s[o+1],r);return r&&eo(r,r.next)&&(la(r),r=r.next),r}function dr(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(eo(e,e.next)||Ye(e.prev,e,e.next)===0)){if(la(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function oa(s,t,e,n,i,r,o){if(!s)return;!o&&r&&sv(s,n,i,r);let a=s;for(;s.prev!==s.next;){const l=s.prev,c=s.next;if(r?$_(s,n,i,r):K_(s)){t.push(l.i,s.i,c.i),la(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=J_(dr(s),t),oa(s,t,e,n,i,r,2)):o===2&&Q_(s,t,e,n,i,r):oa(dr(s),t,e,n,i,r,1);break}}}function K_(s){const t=s.prev,e=s,n=s.next;if(Ye(t,e,n)>=0)return!1;const i=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(i,r,o),u=Math.min(a,l,c),d=Math.max(i,r,o),f=Math.max(a,l,c);let _=n.next;for(;_!==t;){if(_.x>=h&&_.x<=d&&_.y>=u&&_.y<=f&&Uo(i,a,r,l,o,c,_.x,_.y)&&Ye(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function $_(s,t,e,n){const i=s.prev,r=s,o=s.next;if(Ye(i,r,o)>=0)return!1;const a=i.x,l=r.x,c=o.x,h=i.y,u=r.y,d=o.y,f=Math.min(a,l,c),_=Math.min(h,u,d),g=Math.max(a,l,c),m=Math.max(h,u,d),p=Yh(f,_,t,e,n),v=Yh(g,m,t,e,n);let x=s.prevZ,M=s.nextZ;for(;x&&x.z>=p&&M&&M.z<=v;){if(x.x>=f&&x.x<=g&&x.y>=_&&x.y<=m&&x!==i&&x!==o&&Uo(a,h,l,u,c,d,x.x,x.y)&&Ye(x.prev,x,x.next)>=0||(x=x.prevZ,M.x>=f&&M.x<=g&&M.y>=_&&M.y<=m&&M!==i&&M!==o&&Uo(a,h,l,u,c,d,M.x,M.y)&&Ye(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;x&&x.z>=p;){if(x.x>=f&&x.x<=g&&x.y>=_&&x.y<=m&&x!==i&&x!==o&&Uo(a,h,l,u,c,d,x.x,x.y)&&Ye(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;M&&M.z<=v;){if(M.x>=f&&M.x<=g&&M.y>=_&&M.y<=m&&M!==i&&M!==o&&Uo(a,h,l,u,c,d,M.x,M.y)&&Ye(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function J_(s,t){let e=s;do{const n=e.prev,i=e.next.next;!eo(n,i)&&Nm(n,e,e.next,i)&&aa(n,i)&&aa(i,n)&&(t.push(n.i,e.i,i.i),la(e),la(e.next),e=s=i),e=e.next}while(e!==s);return dr(e)}function Q_(s,t,e,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&av(o,a)){let l=Um(o,a);o=dr(o,o.next),l=dr(l,l.next),oa(o,t,e,n,i,r,0),oa(l,t,e,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function j_(s,t,e,n){const i=[];for(let r=0,o=t.length;r<o;r++){const a=t[r]*n,l=r<o-1?t[r+1]*n:s.length,c=Dm(s,a,l,n,!1);c===c.next&&(c.steiner=!0),i.push(ov(c))}i.sort(tv);for(let r=0;r<i.length;r++)e=ev(i[r],e);return e}function tv(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){const n=(s.next.y-s.y)/(s.next.x-s.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function ev(s,t){const e=nv(s,t);if(!e)return t;const n=Um(e,s);return dr(n,n.next),dr(e,e.next)}function nv(s,t){let e=t;const n=s.x,i=s.y;let r=-1/0,o;if(eo(s,e))return e;do{if(eo(s,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){const u=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;const a=o,l=o.x,c=o.y;let h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Im(i<c?n:r,i,l,c,i<c?r:n,i,e.x,e.y)){const u=Math.abs(i-e.y)/(n-e.x);aa(e,s)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&iv(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function iv(s,t){return Ye(s.prev,s,t.prev)<0&&Ye(t.next,s,s.next)<0}function sv(s,t,e,n){let i=s;do i.z===0&&(i.z=Yh(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,rv(i)}function rv(s){let t,e=1;do{let n=s,i;s=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=o}r.nextZ=null,e*=2}while(t>1);return s}function Yh(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function ov(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Im(s,t,e,n,i,r,o,a){return(i-o)*(t-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(i-o)*(n-a)}function Uo(s,t,e,n,i,r,o,a){return!(s===o&&t===a)&&Im(s,t,e,n,i,r,o,a)}function av(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!lv(s,t)&&(aa(s,t)&&aa(t,s)&&cv(s,t)&&(Ye(s.prev,s,t.prev)||Ye(s,t.prev,t))||eo(s,t)&&Ye(s.prev,s,s.next)>0&&Ye(t.prev,t,t.next)>0)}function Ye(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function eo(s,t){return s.x===t.x&&s.y===t.y}function Nm(s,t,e,n){const i=ja(Ye(s,t,e)),r=ja(Ye(s,t,n)),o=ja(Ye(e,n,s)),a=ja(Ye(e,n,t));return!!(i!==r&&o!==a||i===0&&Qa(s,e,t)||r===0&&Qa(s,n,t)||o===0&&Qa(e,s,n)||a===0&&Qa(e,t,n))}function Qa(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function ja(s){return s>0?1:s<0?-1:0}function lv(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&Nm(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function aa(s,t){return Ye(s.prev,s,s.next)<0?Ye(s,t,s.next)>=0&&Ye(s,s.prev,t)>=0:Ye(s,t,s.prev)<0||Ye(s,s.next,t)<0}function cv(s,t){let e=s,n=!1;const i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function Um(s,t){const e=qh(s.i,s.x,s.y),n=qh(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function fd(s,t,e,n){const i=qh(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function la(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function qh(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function hv(s,t,e,n){let i=0;for(let r=t,o=e-n;r<e;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}class uv{static triangulate(t,e,n=2){return Z_(t,e,n)}}class rs{static area(t){const e=t.length;let n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return rs.area(t)<0}static triangulateShape(t,e){const n=[],i=[],r=[];dd(t),pd(n,t);let o=t.length;e.forEach(dd);for(let l=0;l<e.length;l++)i.push(o),o+=e[l].length,pd(n,e[l]);const a=uv.triangulate(n,i);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function dd(s){const t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function pd(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}class ks extends ve{constructor(t=new ms([new ct(.5,.5),new ct(-.5,.5),new ct(-.5,-.5),new ct(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,i=[],r=[];for(let a=0,l=t.length;a<l;a++){const c=t[a];o(c)}this.setAttribute("position",new te(i,3)),this.setAttribute("uv",new te(r,2)),this.computeVertexNormals();function o(a){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,_=e.bevelSize!==void 0?e.bevelSize:f-.1,g=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:fv;let x,M=!1,w,S,y,b;if(p){x=p.getSpacedPoints(h),M=!0,d=!1;const $=p.isCatmullRomCurve3?p.closed:!1;w=p.computeFrenetFrames(h,$),S=new N,y=new N,b=new N}d||(m=0,f=0,_=0,g=0);const T=a.extractPoints(c);let C=T.shape;const L=T.holes;if(!rs.isClockWise(C)){C=C.reverse();for(let $=0,xt=L.length;$<xt;$++){const pt=L[$];rs.isClockWise(pt)&&(L[$]=pt.reverse())}}function O($){const pt=10000000000000001e-36;let Rt=$[0];for(let ft=1;ft<=$.length;ft++){const Ot=ft%$.length,mt=$[Ot],Bt=mt.x-Rt.x,Xt=mt.y-Rt.y,ee=Bt*Bt+Xt*Xt,z=Math.max(Math.abs(mt.x),Math.abs(mt.y),Math.abs(Rt.x),Math.abs(Rt.y)),xe=pt*z*z;if(ee<=xe){$.splice(Ot,1),ft--;continue}Rt=mt}}O(C),L.forEach(O);const P=L.length,I=C;for(let $=0;$<P;$++){const xt=L[$];C=C.concat(xt)}function F($,xt,pt){return xt||be("ExtrudeGeometry: vec does not exist"),$.clone().addScaledVector(xt,pt)}const G=C.length;function tt($,xt,pt){let Rt,ft,Ot;const mt=$.x-xt.x,Bt=$.y-xt.y,Xt=pt.x-$.x,ee=pt.y-$.y,z=mt*mt+Bt*Bt,xe=mt*ee-Bt*Xt;if(Math.abs(xe)>Number.EPSILON){const Jt=Math.sqrt(z),fe=Math.sqrt(Xt*Xt+ee*ee),At=xt.x-Bt/Jt,me=xt.y+mt/Jt,ht=pt.x-ee/fe,V=pt.y+Xt/fe,A=((ht-At)*ee-(V-me)*Xt)/(mt*ee-Bt*Xt);Rt=At+mt*A-$.x,ft=me+Bt*A-$.y;const E=Rt*Rt+ft*ft;if(E<=2)return new ct(Rt,ft);Ot=Math.sqrt(E/2)}else{let Jt=!1;mt>Number.EPSILON?Xt>Number.EPSILON&&(Jt=!0):mt<-Number.EPSILON?Xt<-Number.EPSILON&&(Jt=!0):Math.sign(Bt)===Math.sign(ee)&&(Jt=!0),Jt?(Rt=-Bt,ft=mt,Ot=Math.sqrt(z)):(Rt=mt,ft=Bt,Ot=Math.sqrt(z/2))}return new ct(Rt/Ot,ft/Ot)}const H=[];for(let $=0,xt=I.length,pt=xt-1,Rt=$+1;$<xt;$++,pt++,Rt++)pt===xt&&(pt=0),Rt===xt&&(Rt=0),H[$]=tt(I[$],I[pt],I[Rt]);const K=[];let et,Z=H.concat();for(let $=0,xt=P;$<xt;$++){const pt=L[$];et=[];for(let Rt=0,ft=pt.length,Ot=ft-1,mt=Rt+1;Rt<ft;Rt++,Ot++,mt++)Ot===ft&&(Ot=0),mt===ft&&(mt=0),et[Rt]=tt(pt[Rt],pt[Ot],pt[mt]);K.push(et),Z=Z.concat(et)}let St;if(m===0)St=rs.triangulateShape(I,L);else{const $=[],xt=[];for(let pt=0;pt<m;pt++){const Rt=pt/m,ft=f*Math.cos(Rt*Math.PI/2),Ot=_*Math.sin(Rt*Math.PI/2)+g;for(let mt=0,Bt=I.length;mt<Bt;mt++){const Xt=F(I[mt],H[mt],Ot);Mt(Xt.x,Xt.y,-ft),Rt===0&&$.push(Xt)}for(let mt=0,Bt=P;mt<Bt;mt++){const Xt=L[mt];et=K[mt];const ee=[];for(let z=0,xe=Xt.length;z<xe;z++){const Jt=F(Xt[z],et[z],Ot);Mt(Jt.x,Jt.y,-ft),Rt===0&&ee.push(Jt)}Rt===0&&xt.push(ee)}}St=rs.triangulateShape($,xt)}const X=St.length,ot=_+g;for(let $=0;$<G;$++){const xt=d?F(C[$],Z[$],ot):C[$];M?(y.copy(w.normals[0]).multiplyScalar(xt.x),S.copy(w.binormals[0]).multiplyScalar(xt.y),b.copy(x[0]).add(y).add(S),Mt(b.x,b.y,b.z)):Mt(xt.x,xt.y,0)}for(let $=1;$<=h;$++)for(let xt=0;xt<G;xt++){const pt=d?F(C[xt],Z[xt],ot):C[xt];M?(y.copy(w.normals[$]).multiplyScalar(pt.x),S.copy(w.binormals[$]).multiplyScalar(pt.y),b.copy(x[$]).add(y).add(S),Mt(b.x,b.y,b.z)):Mt(pt.x,pt.y,u/h*$)}for(let $=m-1;$>=0;$--){const xt=$/m,pt=f*Math.cos(xt*Math.PI/2),Rt=_*Math.sin(xt*Math.PI/2)+g;for(let ft=0,Ot=I.length;ft<Ot;ft++){const mt=F(I[ft],H[ft],Rt);Mt(mt.x,mt.y,u+pt)}for(let ft=0,Ot=L.length;ft<Ot;ft++){const mt=L[ft];et=K[ft];for(let Bt=0,Xt=mt.length;Bt<Xt;Bt++){const ee=F(mt[Bt],et[Bt],Rt);M?Mt(ee.x,ee.y+x[h-1].y,x[h-1].x+pt):Mt(ee.x,ee.y,u+pt)}}}W(),at();function W(){const $=i.length/3;if(d){let xt=0,pt=G*xt;for(let Rt=0;Rt<X;Rt++){const ft=St[Rt];It(ft[2]+pt,ft[1]+pt,ft[0]+pt)}xt=h+m*2,pt=G*xt;for(let Rt=0;Rt<X;Rt++){const ft=St[Rt];It(ft[0]+pt,ft[1]+pt,ft[2]+pt)}}else{for(let xt=0;xt<X;xt++){const pt=St[xt];It(pt[2],pt[1],pt[0])}for(let xt=0;xt<X;xt++){const pt=St[xt];It(pt[0]+G*h,pt[1]+G*h,pt[2]+G*h)}}n.addGroup($,i.length/3-$,0)}function at(){const $=i.length/3;let xt=0;nt(I,xt),xt+=I.length;for(let pt=0,Rt=L.length;pt<Rt;pt++){const ft=L[pt];nt(ft,xt),xt+=ft.length}n.addGroup($,i.length/3-$,1)}function nt($,xt){let pt=$.length;for(;--pt>=0;){const Rt=pt;let ft=pt-1;ft<0&&(ft=$.length-1);for(let Ot=0,mt=h+m*2;Ot<mt;Ot++){const Bt=G*Ot,Xt=G*(Ot+1),ee=xt+Rt+Bt,z=xt+ft+Bt,xe=xt+ft+Xt,Jt=xt+Rt+Xt;Tt(ee,z,xe,Jt)}}}function Mt($,xt,pt){l.push($),l.push(xt),l.push(pt)}function It($,xt,pt){Yt($),Yt(xt),Yt(pt);const Rt=i.length/3,ft=v.generateTopUV(n,i,Rt-3,Rt-2,Rt-1);Kt(ft[0]),Kt(ft[1]),Kt(ft[2])}function Tt($,xt,pt,Rt){Yt($),Yt(xt),Yt(Rt),Yt(xt),Yt(pt),Yt(Rt);const ft=i.length/3,Ot=v.generateSideWallUV(n,i,ft-6,ft-3,ft-2,ft-1);Kt(Ot[0]),Kt(Ot[1]),Kt(Ot[3]),Kt(Ot[1]),Kt(Ot[2]),Kt(Ot[3])}function Yt($){i.push(l[$*3+0]),i.push(l[$*3+1]),i.push(l[$*3+2])}function Kt($){r.push($.x),r.push($.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return dv(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];n.push(a)}const i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Nl[i.type]().fromJSON(i)),new ks(n,t.options)}}const fv={generateTopUV:function(s,t,e,n,i){const r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[i*3],h=t[i*3+1];return[new ct(r,o),new ct(a,l),new ct(c,h)]},generateSideWallUV:function(s,t,e,n,i,r){const o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[i*3],f=t[i*3+1],_=t[i*3+2],g=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new ct(o,1-l),new ct(c,1-u),new ct(d,1-_),new ct(g,1-p)]:[new ct(a,1-l),new ct(h,1-u),new ct(f,1-_),new ct(m,1-p)]}};function dv(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Ql extends Vu{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ql(t.radius,t.detail)}}class Ma extends ve{constructor(t=[new ct(0,-.5),new ct(.5,0),new ct(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=le(i,0,Math.PI*2);const r=[],o=[],a=[],l=[],c=[],h=1/e,u=new N,d=new ct,f=new N,_=new N,g=new N;let m=0,p=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:m=t[v+1].x-t[v].x,p=t[v+1].y-t[v].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:g.normalize(),l.push(g.x,g.y,g.z);break;default:m=t[v+1].x-t[v].x,p=t[v+1].y-t[v].y,f.x=p*1,f.y=-m,f.z=p*0,_.copy(f),f.x+=g.x,f.y+=g.y,f.z+=g.z,f.normalize(),l.push(f.x,f.y,f.z),g.copy(_)}for(let v=0;v<=e;v++){const x=n+v*h*i,M=Math.sin(x),w=Math.cos(x);for(let S=0;S<=t.length-1;S++){u.x=t[S].x*M,u.y=t[S].y,u.z=t[S].x*w,o.push(u.x,u.y,u.z),d.x=v/e,d.y=S/(t.length-1),a.push(d.x,d.y);const y=l[3*S+0]*M,b=l[3*S+1],T=l[3*S+0]*w;c.push(y,b,T)}}for(let v=0;v<e;v++)for(let x=0;x<t.length-1;x++){const M=x+v*t.length,w=M,S=M+t.length,y=M+t.length+1,b=M+1;r.push(w,S,b),r.push(y,b,S)}this.setIndex(r),this.setAttribute("position",new te(o,3)),this.setAttribute("uv",new te(a,2)),this.setAttribute("normal",new te(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ma(t.points,t.segments,t.phiStart,t.phiLength)}}class Vi extends ve{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=t/a,d=e/l,f=[],_=[],g=[],m=[];for(let p=0;p<h;p++){const v=p*d-o;for(let x=0;x<c;x++){const M=x*u-r;_.push(M,-v,0),g.push(0,0,1),m.push(x/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<a;v++){const x=v+c*p,M=v+c*(p+1),w=v+1+c*(p+1),S=v+1+c*p;f.push(x,M,S),f.push(M,w,S)}this.setIndex(f),this.setAttribute("position",new te(_,3)),this.setAttribute("normal",new te(g,3)),this.setAttribute("uv",new te(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vi(t.width,t.height,t.widthSegments,t.heightSegments)}}class Yu extends ve{constructor(t=.5,e=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);const a=[],l=[],c=[],h=[];let u=t;const d=(e-t)/i,f=new N,_=new ct;for(let g=0;g<=i;g++){for(let m=0;m<=n;m++){const p=r+m/n*o;f.x=u*Math.cos(p),f.y=u*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),_.x=(f.x/e+1)/2,_.y=(f.y/e+1)/2,h.push(_.x,_.y)}u+=d}for(let g=0;g<i;g++){const m=g*(n+1);for(let p=0;p<n;p++){const v=p+m,x=v,M=v+n+1,w=v+n+2,S=v+1;a.push(x,M,S),a.push(M,w,S)}}this.setIndex(a),this.setAttribute("position",new te(l,3)),this.setAttribute("normal",new te(c,3)),this.setAttribute("uv",new te(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Yu(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class qu extends ve{constructor(t=new ms([new ct(0,.5),new ct(-.5,-.5),new ct(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],i=[],r=[],o=[];let a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new te(i,3)),this.setAttribute("normal",new te(r,3)),this.setAttribute("uv",new te(o,2));function c(h){const u=i.length/3,d=h.extractPoints(e);let f=d.shape;const _=d.holes;rs.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,p=_.length;m<p;m++){const v=_[m];rs.isClockWise(v)===!0&&(_[m]=v.reverse())}const g=rs.triangulateShape(f,_);for(let m=0,p=_.length;m<p;m++){const v=_[m];f=f.concat(v)}for(let m=0,p=f.length;m<p;m++){const v=f[m];i.push(v.x,v.y,0),r.push(0,0,1),o.push(v.x,v.y)}for(let m=0,p=g.length;m<p;m++){const v=g[m],x=v[0]+u,M=v[1]+u,w=v[2]+u;n.push(x,M,w),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return pv(e,t)}static fromJSON(t,e){const n=[];for(let i=0,r=t.shapes.length;i<r;i++){const o=e[t.shapes[i]];n.push(o)}return new qu(n,t.curveSegments)}}function pv(s,t){if(t.shapes=[],Array.isArray(s))for(let e=0,n=s.length;e<n;e++){const i=s[e];t.shapes.push(i.uuid)}else t.shapes.push(s.uuid);return t}class Di extends ve{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const h=[],u=new N,d=new N,f=[],_=[],g=[],m=[];for(let p=0;p<=n;p++){const v=[],x=p/n,M=o+x*a,w=t*Math.cos(M),S=Math.sqrt(t*t-w*w);let y=0;p===0&&o===0?y=.5/e:p===n&&l===Math.PI&&(y=-.5/e);for(let b=0;b<=e;b++){const T=b/e,C=i+T*r;u.x=-S*Math.cos(C),u.y=w,u.z=S*Math.sin(C),_.push(u.x,u.y,u.z),d.copy(u).normalize(),g.push(d.x,d.y,d.z),m.push(T+y,1-x),v.push(c++)}h.push(v)}for(let p=0;p<n;p++)for(let v=0;v<e;v++){const x=h[p][v+1],M=h[p][v],w=h[p+1][v],S=h[p+1][v+1];(p!==0||o>0)&&f.push(x,M,S),(p!==n-1||l<Math.PI)&&f.push(M,w,S)}this.setIndex(f),this.setAttribute("position",new te(_,3)),this.setAttribute("normal",new te(g,3)),this.setAttribute("uv",new te(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Di(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class zn extends ve{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),i=Math.floor(i);const l=[],c=[],h=[],u=[],d=new N,f=new N,_=new N;for(let g=0;g<=n;g++){const m=o+g/n*a;for(let p=0;p<=i;p++){const v=p/i*r;f.x=(t+e*Math.cos(m))*Math.cos(v),f.y=(t+e*Math.cos(m))*Math.sin(v),f.z=e*Math.sin(m),c.push(f.x,f.y,f.z),d.x=t*Math.cos(v),d.y=t*Math.sin(v),_.subVectors(f,d).normalize(),h.push(_.x,_.y,_.z),u.push(p/i),u.push(g/n)}}for(let g=1;g<=n;g++)for(let m=1;m<=i;m++){const p=(i+1)*g+m-1,v=(i+1)*(g-1)+m-1,x=(i+1)*(g-1)+m,M=(i+1)*g+m;l.push(p,v,M),l.push(v,x,M)}this.setIndex(l),this.setAttribute("position",new te(c,3)),this.setAttribute("normal",new te(h,3)),this.setAttribute("uv",new te(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new zn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}}class jl extends ve{constructor(t=new Pm(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),e=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:r};const o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new N,l=new N,c=new ct;let h=new N;const u=[],d=[],f=[],_=[];g(),this.setIndex(_),this.setAttribute("position",new te(u,3)),this.setAttribute("normal",new te(d,3)),this.setAttribute("uv",new te(f,2));function g(){for(let x=0;x<e;x++)m(x);m(r===!1?e:0),v(),p()}function m(x){h=t.getPointAt(x/e,h);const M=o.normals[x],w=o.binormals[x];for(let S=0;S<=i;S++){const y=S/i*Math.PI*2,b=Math.sin(y),T=-Math.cos(y);l.x=T*M.x+b*w.x,l.y=T*M.y+b*w.y,l.z=T*M.z+b*w.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function p(){for(let x=1;x<=e;x++)for(let M=1;M<=i;M++){const w=(i+1)*(x-1)+(M-1),S=(i+1)*x+(M-1),y=(i+1)*x+M,b=(i+1)*(x-1)+M;_.push(w,S,b),_.push(S,y,b)}}function v(){for(let x=0;x<=e;x++)for(let M=0;M<=i;M++)c.x=x/e,c.y=M/i,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new jl(new Nl[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}function no(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];if(md(i))i.isRenderTargetTexture?(ie("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(md(i[0])){const r=[];for(let o=0,a=i.length;o<a;o++)r[o]=i[o].clone();t[e][n]=r}else t[e][n]=i.slice();else t[e][n]=i}}return t}function Un(s){const t={};for(let e=0;e<s.length;e++){const n=no(s[e]);for(const i in n)t[i]=n[i]}return t}function md(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function mv(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Om(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Me.workingColorSpace}const gv={clone:no,merge:Un};var _v=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,vv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class cn extends Wi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_v,this.fragmentShader=vv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=no(t.uniforms),this.uniformsGroups=mv(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const n in t.uniforms){const i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new Ft().setHex(i.value);break;case"v2":this.uniforms[n].value=new ct().fromArray(i.value);break;case"v3":this.uniforms[n].value=new N().fromArray(i.value);break;case"v4":this.uniforms[n].value=new ke().fromArray(i.value);break;case"m3":this.uniforms[n].value=new oe().fromArray(i.value);break;case"m4":this.uniforms[n].value=new we().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class xv extends cn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class ue extends Wi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ft(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ea,this.normalScale=new ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Li,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Zu extends ue{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ct(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return le(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ft(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ft(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ft(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Yr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Yr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class Ku extends Wi{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Ft(16777215),this.specular=new Ft(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ea,this.normalScale=new ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Li,this.combine=Kl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class yv extends Wi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ea,this.normalScale=new ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Li,this.combine=Kl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Mv extends Wi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Gg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Sv extends Wi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Oc={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(gd(s)||(this.files[s]=t))},get:function(s){if(this.enabled!==!1&&!gd(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function gd(s){try{const t=s.slice(s.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}class bv{constructor(t,e,n){const i=this;let r=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){const f=c[u],_=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const wv=new bv;class $u{constructor(t){this.manager=t!==void 0?t:wv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){const n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}}$u.DEFAULT_MATERIAL_NAME="__DEFAULT";const Ir=new WeakMap;class Ev extends $u{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,o=Oc.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let u=Ir.get(o);u===void 0&&(u=[],Ir.set(o,u)),u.push({onLoad:e,onError:i})}return o}const a=ia("img");function l(){h(),e&&e(this);const u=Ir.get(this)||[];for(let d=0;d<u.length;d++){const f=u[d];f.onLoad&&f.onLoad(this)}Ir.delete(this),r.manager.itemEnd(t)}function c(u){h(),i&&i(u),Oc.remove(`image:${t}`);const d=Ir.get(this)||[];for(let f=0;f<d.length;f++){const _=d[f];_.onError&&_.onError(u)}Ir.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Oc.add(`image:${t}`,a),r.manager.itemStart(t),a.fetchPriority=this.priority,a.src=t,a}}class Tv extends $u{constructor(t){super(t)}load(t,e,n,i){const r=new gn,o=new Ev(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,i),r}}class Ju extends ze{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ft(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class Av extends Ju{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ze.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ft(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const Fc=new we,_d=new N,vd=new N;class Fm{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ct(512,512),this.mapType=ti,this.map=null,this.mapPass=null,this.matrix=new we,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ra,this._frameExtents=new ct(1,1),this._viewportCount=1,this._viewports=[new ke(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera;_d.setFromMatrixPosition(t.matrixWorld),e.position.copy(_d),vd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(vd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){Fc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Fc,t.coordinateSystem,t.reversedDepth);const r=this._frameExtents,o=i?i.z/r.x:1,a=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;t.coordinateSystem===na||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(Fc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const tl=new N,el=new Gi,Ii=new N;class Qu extends ze{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new we,this.projectionMatrix=new we,this.projectionMatrixInverse=new we,this.coordinateSystem=Ai,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(tl,el,Ii),Ii.x===1&&Ii.y===1&&Ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(tl,el,Ii.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(tl,el,Ii),Ii.x===1&&Ii.y===1&&Ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(tl,el,Ii.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Ss=new N,xd=new ct,yd=new ct;class jn extends Qu{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=sa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ho*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return sa*2*Math.atan(Math.tan(Ho*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ss.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ss.x,Ss.y).multiplyScalar(-t/Ss.z),Ss.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ss.x,Ss.y).multiplyScalar(-t/Ss.z)}getViewSize(t,e){return this.getViewBounds(t,xd,yd),e.subVectors(yd,xd)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Ho*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class Rv extends Fm{constructor(){super(new jn(90,1,.5,500)),this.isPointLightShadow=!0}}class Ul extends Ju{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Rv}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}}class zm extends Qu{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Cv extends Fm{constructor(){super(new zm(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Md extends Ju{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ze.DEFAULT_UP),this.updateMatrix(),this.target=new ze,this.shadow=new Cv}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}const Nr=-90,Ur=1;class Zh extends ze{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new jn(Nr,Ur,t,e);i.layers=this.layers,this.add(i);const r=new jn(Nr,Ur,t,e);r.layers=this.layers,this.add(r);const o=new jn(Nr,Ur,t,e);o.layers=this.layers,this.add(o);const a=new jn(Nr,Ur,t,e);a.layers=this.layers,this.add(a);const l=new jn(Nr,Ur,t,e);l.layers=this.layers,this.add(l);const c=new jn(Nr,Ur,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,l]=e;for(const c of e)this.remove(c);if(t===Ai)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===na)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;const g=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=g,t.setRenderTarget(n,5,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}}class Pv extends jn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}const Sd=new we;class Kh{constructor(t,e,n=0,i=1/0){this.ray=new ya(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new Nu,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):be("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Sd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Sd),this}intersectObject(t,e=!0,n=[]){return $h(t,this,n,e),n.sort(bd),n}intersectObjects(t,e=!0,n=[]){for(let i=0,r=t.length;i<r;i++)$h(t[i],this,n,e);return n.sort(bd),n}}function bd(s,t){return s.distance-t.distance}function $h(s,t,e,n){let i=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){const r=s.children;for(let o=0,a=r.length;o<a;o++)$h(r[o],t,e,!0)}}class wd{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=le(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(le(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class Lv extends Bs{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}}function Ed(s,t,e,n){const i=Dv(n);switch(e){case am:return s*t;case Tu:return s*t/i.components*i.byteLength;case Au:return s*t/i.components*i.byteLength;case ur:return s*t*2/i.components*i.byteLength;case Ru:return s*t*2/i.components*i.byteLength;case lm:return s*t*3/i.components*i.byteLength;case Ti:return s*t*4/i.components*i.byteLength;case Cu:return s*t*4/i.components*i.byteLength;case dl:case pl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case ml:case gl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case gh:case vh:return Math.max(s,16)*Math.max(t,8)/4;case mh:case _h:return Math.max(s,8)*Math.max(t,8)/2;case xh:case yh:case Sh:case bh:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Mh:case El:case wh:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Eh:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Th:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Ah:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Rh:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Ch:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Ph:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Lh:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Dh:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Ih:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Nh:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Uh:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Oh:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Fh:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case zh:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Bh:case kh:case Gh:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Vh:case Hh:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Tl:case Wh:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Dv(s){switch(s){case ti:case im:return{byteLength:1,components:1};case ta:case sm:case gi:return{byteLength:2,components:1};case wu:case Eu:return{byteLength:2,components:4};case ki:case bu:case Ei:return{byteLength:4,components:1};case rm:case om:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Mu}}));typeof window<"u"&&(window.__THREE__?ie("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Mu);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Bm(){let s=null,t=!1,e=null,n=null;function i(r,o){n=s.requestAnimationFrame(i),e(r,o)}return{start:function(){t!==!0&&e!==null&&s!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Iv(s){const t=new WeakMap;function e(a,l){const c=a.array,h=a.usage,u=c.byteLength,d=s.createBuffer();s.bindBuffer(l,d),s.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=s.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){const h=l.array,u=l.updateRanges;if(s.bindBuffer(c,a),u.length===0)s.bufferSubData(c,0,h);else{u.sort((f,_)=>f.start-_.start);let d=0;for(let f=1;f<u.length;f++){const _=u[d],g=u[f];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++d,u[d]=g)}u.length=d+1;for(let f=0,_=u.length;f<_;f++){const g=u[f];s.bufferSubData(c,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(s.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:r,update:o}}var Nv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Uv=`#ifdef USE_ALPHAHASH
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
#endif`,Ov=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Fv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,zv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Bv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,kv=`#ifdef USE_AOMAP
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
#endif`,Gv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Vv=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Hv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Wv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Xv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Yv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,qv=`#ifdef USE_IRIDESCENCE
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
#endif`,Zv=`#ifdef USE_BUMPMAP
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
#endif`,Kv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,$v=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Jv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Qv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,jv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,tx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ex=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,nx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,ix=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,sx=`vec3 transformedNormal = objectNormal;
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
#endif`,rx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ox=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ax=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,lx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,cx="gl_FragColor = linearToOutputTexel( gl_FragColor );",hx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ux=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,fx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,dx=`#ifdef USE_ENVMAP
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
#endif`,px=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,mx=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,gx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,_x=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,vx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,xx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,yx=`#ifdef USE_GRADIENTMAP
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
}`,Mx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Sx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,bx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,wx=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
#endif
#include <lightprobes_pars_fragment>`,Ex=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Tx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ax=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Rx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Cx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Px=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,Lx=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Dx=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Ix=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Nx=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ux=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Ox=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Fx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,kx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Gx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Vx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Hx=`#if defined( USE_POINTS_UV )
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
#endif`,Wx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Xx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Yx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,qx=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Zx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Kx=`#ifdef USE_MORPHTARGETS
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
#endif`,$x=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Qx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,jx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,t1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,e1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,n1=`#ifdef USE_NORMALMAP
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
#endif`,i1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,s1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,r1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,o1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,a1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,l1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,c1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,h1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,u1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,f1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,d1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,p1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,m1=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,g1=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,_1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,v1=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,x1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,y1=`#ifdef USE_SKINNING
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
#endif`,M1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,S1=`#ifdef USE_SKINNING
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
#endif`,b1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,w1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,E1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,T1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,A1=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,R1=`#ifdef USE_TRANSMISSION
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
#endif`,C1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,P1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,L1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,D1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const I1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,N1=`uniform sampler2D t2D;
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
}`,U1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,O1=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,F1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,z1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,B1=`#include <common>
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
}`,k1=`#if DEPTH_PACKING == 3200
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,G1=`#define DISTANCE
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
}`,V1=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,H1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,W1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,X1=`uniform float scale;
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
}`,Y1=`uniform vec3 diffuse;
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
}`,q1=`#include <common>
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
}`,Z1=`uniform vec3 diffuse;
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
}`,K1=`#define LAMBERT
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
}`,$1=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,J1=`#define MATCAP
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
}`,Q1=`#define MATCAP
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
}`,j1=`#define NORMAL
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
}`,ty=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,ey=`#define PHONG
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
}`,ny=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,iy=`#define STANDARD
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
}`,sy=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,ry=`#define TOON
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
}`,oy=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,ay=`uniform float size;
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
}`,ly=`uniform vec3 diffuse;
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
}`,cy=`#include <common>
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
}`,hy=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,uy=`uniform float rotation;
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
}`,fy=`uniform vec3 diffuse;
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
}`,he={alphahash_fragment:Nv,alphahash_pars_fragment:Uv,alphamap_fragment:Ov,alphamap_pars_fragment:Fv,alphatest_fragment:zv,alphatest_pars_fragment:Bv,aomap_fragment:kv,aomap_pars_fragment:Gv,batching_pars_vertex:Vv,batching_vertex:Hv,begin_vertex:Wv,beginnormal_vertex:Xv,bsdfs:Yv,iridescence_fragment:qv,bumpmap_pars_fragment:Zv,clipping_planes_fragment:Kv,clipping_planes_pars_fragment:$v,clipping_planes_pars_vertex:Jv,clipping_planes_vertex:Qv,color_fragment:jv,color_pars_fragment:tx,color_pars_vertex:ex,color_vertex:nx,common:ix,defaultnormal_vertex:sx,displacementmap_pars_vertex:rx,displacementmap_vertex:ox,emissivemap_fragment:ax,emissivemap_pars_fragment:lx,colorspace_fragment:cx,colorspace_pars_fragment:hx,envmap_fragment:ux,envmap_common_pars_fragment:fx,envmap_pars_fragment:dx,envmap_pars_vertex:px,envmap_physical_pars_fragment:Ex,envmap_vertex:mx,fog_vertex:gx,fog_pars_vertex:_x,fog_fragment:vx,fog_pars_fragment:xx,gradientmap_pars_fragment:yx,lightmap_pars_fragment:Mx,lights_lambert_fragment:Sx,lights_lambert_pars_fragment:bx,lights_pars_begin:wx,lights_toon_fragment:Tx,lights_toon_pars_fragment:Ax,lights_phong_fragment:Rx,lights_phong_pars_fragment:Cx,lights_physical_fragment:Px,lights_physical_pars_fragment:Lx,lights_fragment_begin:Dx,lights_fragment_maps:Ix,lights_fragment_end:Nx,lightprobes_pars_fragment:Ux,logdepthbuf_fragment:Ox,logdepthbuf_pars_fragment:Fx,logdepthbuf_pars_vertex:zx,logdepthbuf_vertex:Bx,map_fragment:kx,map_pars_fragment:Gx,map_particle_fragment:Vx,map_particle_pars_fragment:Hx,metalnessmap_fragment:Wx,metalnessmap_pars_fragment:Xx,morphinstance_vertex:Yx,morphcolor_vertex:qx,morphnormal_vertex:Zx,morphtarget_pars_vertex:Kx,morphtarget_vertex:$x,normal_fragment_begin:Jx,normal_fragment_maps:Qx,normal_pars_fragment:jx,normal_pars_vertex:t1,normal_vertex:e1,normalmap_pars_fragment:n1,clearcoat_normal_fragment_begin:i1,clearcoat_normal_fragment_maps:s1,clearcoat_pars_fragment:r1,iridescence_pars_fragment:o1,opaque_fragment:a1,packing:l1,premultiplied_alpha_fragment:c1,project_vertex:h1,dithering_fragment:u1,dithering_pars_fragment:f1,roughnessmap_fragment:d1,roughnessmap_pars_fragment:p1,shadowmap_pars_fragment:m1,shadowmap_pars_vertex:g1,shadowmap_vertex:_1,shadowmask_pars_fragment:v1,skinbase_vertex:x1,skinning_pars_vertex:y1,skinning_vertex:M1,skinnormal_vertex:S1,specularmap_fragment:b1,specularmap_pars_fragment:w1,tonemapping_fragment:E1,tonemapping_pars_fragment:T1,transmission_fragment:A1,transmission_pars_fragment:R1,uv_pars_fragment:C1,uv_pars_vertex:P1,uv_vertex:L1,worldpos_vertex:D1,background_vert:I1,background_frag:N1,backgroundCube_vert:U1,backgroundCube_frag:O1,cube_vert:F1,cube_frag:z1,depth_vert:B1,depth_frag:k1,distance_vert:G1,distance_frag:V1,equirect_vert:H1,equirect_frag:W1,linedashed_vert:X1,linedashed_frag:Y1,meshbasic_vert:q1,meshbasic_frag:Z1,meshlambert_vert:K1,meshlambert_frag:$1,meshmatcap_vert:J1,meshmatcap_frag:Q1,meshnormal_vert:j1,meshnormal_frag:ty,meshphong_vert:ey,meshphong_frag:ny,meshphysical_vert:iy,meshphysical_frag:sy,meshtoon_vert:ry,meshtoon_frag:oy,points_vert:ay,points_frag:ly,shadow_vert:cy,shadow_frag:hy,sprite_vert:uy,sprite_frag:fy},Nt={common:{diffuse:{value:new Ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new oe},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new oe}},envmap:{envMap:{value:null},envMapRotation:{value:new oe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new oe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new oe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new oe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new oe},normalScale:{value:new ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new oe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new oe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new oe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new oe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ft(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0},uvTransform:{value:new oe}},sprite:{diffuse:{value:new Ft(16777215)},opacity:{value:1},center:{value:new ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new oe},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0}}},Oi={basic:{uniforms:Un([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.fog]),vertexShader:he.meshbasic_vert,fragmentShader:he.meshbasic_frag},lambert:{uniforms:Un([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new Ft(0)},envMapIntensity:{value:1}}]),vertexShader:he.meshlambert_vert,fragmentShader:he.meshlambert_frag},phong:{uniforms:Un([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new Ft(0)},specular:{value:new Ft(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:he.meshphong_vert,fragmentShader:he.meshphong_frag},standard:{uniforms:Un([Nt.common,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.roughnessmap,Nt.metalnessmap,Nt.fog,Nt.lights,{emissive:{value:new Ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag},toon:{uniforms:Un([Nt.common,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.gradientmap,Nt.fog,Nt.lights,{emissive:{value:new Ft(0)}}]),vertexShader:he.meshtoon_vert,fragmentShader:he.meshtoon_frag},matcap:{uniforms:Un([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,{matcap:{value:null}}]),vertexShader:he.meshmatcap_vert,fragmentShader:he.meshmatcap_frag},points:{uniforms:Un([Nt.points,Nt.fog]),vertexShader:he.points_vert,fragmentShader:he.points_frag},dashed:{uniforms:Un([Nt.common,Nt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:he.linedashed_vert,fragmentShader:he.linedashed_frag},depth:{uniforms:Un([Nt.common,Nt.displacementmap]),vertexShader:he.depth_vert,fragmentShader:he.depth_frag},normal:{uniforms:Un([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,{opacity:{value:1}}]),vertexShader:he.meshnormal_vert,fragmentShader:he.meshnormal_frag},sprite:{uniforms:Un([Nt.sprite,Nt.fog]),vertexShader:he.sprite_vert,fragmentShader:he.sprite_frag},background:{uniforms:{uvTransform:{value:new oe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:he.background_vert,fragmentShader:he.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new oe}},vertexShader:he.backgroundCube_vert,fragmentShader:he.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:he.cube_vert,fragmentShader:he.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:he.equirect_vert,fragmentShader:he.equirect_frag},distance:{uniforms:Un([Nt.common,Nt.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:he.distance_vert,fragmentShader:he.distance_frag},shadow:{uniforms:Un([Nt.lights,Nt.fog,{color:{value:new Ft(0)},opacity:{value:1}}]),vertexShader:he.shadow_vert,fragmentShader:he.shadow_frag}};Oi.physical={uniforms:Un([Oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new oe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new oe},clearcoatNormalScale:{value:new ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new oe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new oe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new oe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new oe},sheen:{value:0},sheenColor:{value:new Ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new oe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new oe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new oe},transmissionSamplerSize:{value:new ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new oe},attenuationDistance:{value:0},attenuationColor:{value:new Ft(0)},specularColor:{value:new Ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new oe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new oe},anisotropyVector:{value:new ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new oe}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag};const nl={r:0,b:0,g:0},dy=new we,km=new oe;km.set(-1,0,0,0,1,0,0,0,1);function py(s,t,e,n,i,r){const o=new Ft(0);let a=i===!0?0:1,l,c,h=null,u=0,d=null;function f(v){let x=v.isScene===!0?v.background:null;if(x&&x.isTexture){const M=v.backgroundBlurriness>0;x=t.get(x,M)}return x}function _(v){let x=!1;const M=f(v);M===null?m(o,a):M&&M.isColor&&(m(M,1),x=!0);const w=s.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||x)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(v,x){const M=f(x);M&&M.isCubeTexture?(c===void 0&&(c=new jt(new ps(1,1,1),new cn({name:"BackgroundCubeMaterial",uniforms:no(Oi.backgroundCube.uniforms),vertexShader:Oi.backgroundCube.vertexShader,fragmentShader:Oi.backgroundCube.fragmentShader,side:Sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,S,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(dy.makeRotationFromEuler(x.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(km),c.material.toneMapped=Me.getTransfer(M.colorSpace)!==Pe,(h!==M||u!==M.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,h=M,u=M.version,d=s.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new jt(new Vi(2,2),new cn({name:"BackgroundMaterial",uniforms:no(Oi.background.uniforms),vertexShader:Oi.background.vertexShader,fragmentShader:Oi.background.fragmentShader,side:Is,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=Me.getTransfer(M.colorSpace)!==Pe,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||u!==M.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,h=M,u=M.version,d=s.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function m(v,x){v.getRGB(nl,Om(s)),e.buffers.color.setClear(nl.r,nl.g,nl.b,x,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,x=1){o.set(v),a=x,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(v){a=v,m(o,a)},render:_,addToRenderList:g,dispose:p}}function my(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null);let r=i,o=!1;function a(L,D,O,P,I){let F=!1;const G=u(L,P,O,D);r!==G&&(r=G,c(r.object)),F=f(L,P,O,I),F&&_(L,P,O,I),I!==null&&t.update(I,s.ELEMENT_ARRAY_BUFFER),(F||o)&&(o=!1,M(L,D,O,P),I!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(I).buffer))}function l(){return s.createVertexArray()}function c(L){return s.bindVertexArray(L)}function h(L){return s.deleteVertexArray(L)}function u(L,D,O,P){const I=P.wireframe===!0;let F=n[D.id];F===void 0&&(F={},n[D.id]=F);const G=L.isInstancedMesh===!0?L.id:0;let tt=F[G];tt===void 0&&(tt={},F[G]=tt);let H=tt[O.id];H===void 0&&(H={},tt[O.id]=H);let K=H[I];return K===void 0&&(K=d(l()),H[I]=K),K}function d(L){const D=[],O=[],P=[];for(let I=0;I<e;I++)D[I]=0,O[I]=0,P[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:O,attributeDivisors:P,object:L,attributes:{},index:null}}function f(L,D,O,P){const I=r.attributes,F=D.attributes;let G=0;const tt=O.getAttributes();for(const H in tt)if(tt[H].location>=0){const et=I[H];let Z=F[H];if(Z===void 0&&(H==="instanceMatrix"&&L.instanceMatrix&&(Z=L.instanceMatrix),H==="instanceColor"&&L.instanceColor&&(Z=L.instanceColor)),et===void 0||et.attribute!==Z||Z&&et.data!==Z.data)return!0;G++}return r.attributesNum!==G||r.index!==P}function _(L,D,O,P){const I={},F=D.attributes;let G=0;const tt=O.getAttributes();for(const H in tt)if(tt[H].location>=0){let et=F[H];et===void 0&&(H==="instanceMatrix"&&L.instanceMatrix&&(et=L.instanceMatrix),H==="instanceColor"&&L.instanceColor&&(et=L.instanceColor));const Z={};Z.attribute=et,et&&et.data&&(Z.data=et.data),I[H]=Z,G++}r.attributes=I,r.attributesNum=G,r.index=P}function g(){const L=r.newAttributes;for(let D=0,O=L.length;D<O;D++)L[D]=0}function m(L){p(L,0)}function p(L,D){const O=r.newAttributes,P=r.enabledAttributes,I=r.attributeDivisors;O[L]=1,P[L]===0&&(s.enableVertexAttribArray(L),P[L]=1),I[L]!==D&&(s.vertexAttribDivisor(L,D),I[L]=D)}function v(){const L=r.newAttributes,D=r.enabledAttributes;for(let O=0,P=D.length;O<P;O++)D[O]!==L[O]&&(s.disableVertexAttribArray(O),D[O]=0)}function x(L,D,O,P,I,F,G){G===!0?s.vertexAttribIPointer(L,D,O,I,F):s.vertexAttribPointer(L,D,O,P,I,F)}function M(L,D,O,P){g();const I=P.attributes,F=O.getAttributes(),G=D.defaultAttributeValues;for(const tt in F){const H=F[tt];if(H.location>=0){let K=I[tt];if(K===void 0&&(tt==="instanceMatrix"&&L.instanceMatrix&&(K=L.instanceMatrix),tt==="instanceColor"&&L.instanceColor&&(K=L.instanceColor)),K!==void 0){const et=K.normalized,Z=K.itemSize,St=t.get(K);if(St===void 0)continue;const X=St.buffer,ot=St.type,W=St.bytesPerElement,at=ot===s.INT||ot===s.UNSIGNED_INT||K.gpuType===bu;if(K.isInterleavedBufferAttribute){const nt=K.data,Mt=nt.isInterleavedBuffer===!0?nt.stride:nt.itemSize,It=K.offset;if(nt.isInstancedInterleavedBuffer||nt.isInstancedBufferAttribute){for(let Tt=0;Tt<H.locationSize;Tt++)p(H.location+Tt,nt.meshPerAttribute);L.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let Tt=0;Tt<H.locationSize;Tt++)m(H.location+Tt);s.bindBuffer(s.ARRAY_BUFFER,X);for(let Tt=0;Tt<H.locationSize;Tt++)x(H.location+Tt,Z/H.locationSize,ot,et,Mt*W,(It+Z/H.locationSize*Tt)*W,at)}else{if(K.isInstancedBufferAttribute){for(let nt=0;nt<H.locationSize;nt++)p(H.location+nt,K.meshPerAttribute);L.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let nt=0;nt<H.locationSize;nt++)m(H.location+nt);s.bindBuffer(s.ARRAY_BUFFER,X);for(let nt=0;nt<H.locationSize;nt++)x(H.location+nt,Z/H.locationSize,ot,et,Z*W,Z/H.locationSize*nt*W,at)}}else if(G!==void 0){const et=G[tt];if(et!==void 0)switch(et.length){case 2:s.vertexAttrib2fv(H.location,et);break;case 3:s.vertexAttrib3fv(H.location,et);break;case 4:s.vertexAttrib4fv(H.location,et);break;default:s.vertexAttrib1fv(H.location,et)}}}}v()}function w(){T();for(const L in n){const D=n[L];for(const O in D){const P=D[O];for(const I in P){const F=P[I];for(const G in F)h(F[G].object),delete F[G];delete P[I]}}delete n[L]}}function S(L){if(n[L.id]===void 0)return;const D=n[L.id];for(const O in D){const P=D[O];for(const I in P){const F=P[I];for(const G in F)h(F[G].object),delete F[G];delete P[I]}}delete n[L.id]}function y(L){for(const D in n){const O=n[D];for(const P in O){const I=O[P];if(I[L.id]===void 0)continue;const F=I[L.id];for(const G in F)h(F[G].object),delete F[G];delete I[L.id]}}}function b(L){for(const D in n){const O=n[D],P=L.isInstancedMesh===!0?L.id:0,I=O[P];if(I!==void 0){for(const F in I){const G=I[F];for(const tt in G)h(G[tt].object),delete G[tt];delete I[F]}delete O[P],Object.keys(O).length===0&&delete n[D]}}}function T(){C(),o=!0,r!==i&&(r=i,c(r.object))}function C(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:T,resetDefaultState:C,dispose:w,releaseStatesOfGeometry:S,releaseStatesOfObject:b,releaseStatesOfProgram:y,initAttributes:g,enableAttribute:m,disableUnusedAttributes:v}}function gy(s,t,e){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(s.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];e.update(d,n,1)}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function _y(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const y=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(y){return!(y!==Ti&&n.convert(y)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(y){const b=y===gi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(y!==ti&&y!==Ei&&!b&&n.convert(y)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(ie("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&ie("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&ie("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),x=s.getParameter(s.MAX_VARYING_VECTORS),M=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),w=s.getParameter(s.MAX_SAMPLES),S=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:_,maxTextureSize:g,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:v,maxVaryings:x,maxFragmentUniforms:M,maxSamples:w,samples:S}}function vy(s){const t=this;let e=null,n=0,i=!1,r=!1;const o=new es,a=new oe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){const _=u.clippingPlanes,g=u.clipIntersection,m=u.clipShadows,p=s.get(u);if(!i||_===null||_.length===0||r&&!m)r?h(null):c();else{const v=r?0:n,x=v*4;let M=p.clippingState||null;l.value=M,M=h(_,d,x,f);for(let w=0;w!==x;++w)M[w]=e[w];p.clippingState=M,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,_){const g=u!==null?u.length:0;let m=null;if(g!==0){if(m=l.value,_!==!0||m===null){const p=f+g*4,v=d.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let x=0,M=f;x!==g;++x,M+=4)o.copy(u[x]).applyMatrix4(v,a),o.normal.toArray(m,M),m[M+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,m}}class ju extends mi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Sm(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new ps(5,5,5),r=new cn({name:"CubemapFromEquirect",uniforms:no(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Sn,blending:Xr});r.uniforms.tEquirect.value=e;const o=new jt(i,r),a=e.minFilter;return e.minFilter===ss&&(e.minFilter=mn),new Zh(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}}const Td=256,xy=3,yy=20,Gm=256,Vm=16,My=3,Sy=new N,by=new Ft;class ca{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Zh(1,10,null),this._boxMesh=new jt(new ps(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,r={}){const{size:o=256,position:a=Sy}=r,l=this._renderer;this._setSize(o);const c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);const u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,_=l.autoClearStencil,g=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,g===null&&(t.background=l.getClearColor(by));const m=new Zh(n,i,h);return m.position.copy(a),m.update(l,t),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=_,t.background=g,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Cd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Rd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Td,pm(t))}_fromTexture(t,e){t.mapping===Qr||t.mapping===jo?this._setSize(t.image.length===0?Td:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){const t=this._cubeSize,e=Ad(t,!1,!1),n=Math.log2(t)-xy;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){const e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ad(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){const i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=t,r.activeMipmapLevel=e;const o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Qr||t.mapping===jo?(this._cubemapMaterial===null&&(this._cubemapMaterial=Cd()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Rd()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=wy(),this._integrationMaterial=Ey());const e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Vm);for(let o=0;o<=n;o++){const a=ca.lodToRoughness(o,n);if(o>n-My)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{const l=a>0?Math.log2(e)+.5*Math.log2(6/(Gm*Math.pow(a,4)))+.5:0;i.roughness.value=a,i.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Ty());const n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._renderCube(t,0,n),i.envMap.value=t.texture,this._renderCube(r,0,n)}}function Ad(s,t,e){return new ju(s,{minFilter:ss,generateMipmaps:t,type:gi,colorSpace:Al,depthBuffer:e})}function Sa(s,t,e){return new cn({name:s,uniforms:t,vertexShader:he.cube_vert,fragmentShader:e,side:Sn,blending:Xr,depthTest:!1,depthWrite:!1})}function wy(){return Sa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Gm}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Ey(){return Sa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Vm}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Ty(){return Sa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${yy}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Rd(){return Sa("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Cd(){return Sa("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Ay(s){let t=new WeakMap,e=new WeakMap,n=null;function i(d,f=!1){return d==null?null:f?o(d):r(d)}function r(d){if(d&&d.isTexture){const f=d.mapping;if(f===ac||f===lc)if(t.has(d)){const _=t.get(d).texture;return a(_,d.mapping)}else{const _=d.image;if(_&&_.height>0){const g=new ju(_.height);return g.fromEquirectangularTexture(s,d),t.set(d,g),d.addEventListener("dispose",c),a(g.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){const f=d.mapping,_=f===ac||f===lc,g=f===Qr||f===jo;if(_||g){let m=e.get(d);const p=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return n===null&&(n=new ca(s)),m=_?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{const v=d.image;return _&&v&&v.height>0||g&&v&&l(v)?(n===null&&(n=new ca(s)),m=_?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function a(d,f){return f===ac?d.mapping=Qr:f===lc&&(d.mapping=jo),d}function l(d){let f=0;const _=6;for(let g=0;g<_;g++)d[g]!==void 0&&f++;return f===_}function c(d){const f=d.target;f.removeEventListener("dispose",c);const _=t.get(f);_!==void 0&&(t.delete(f),_.dispose())}function h(d){const f=d.target;f.removeEventListener("dispose",h);const _=e.get(f);_!==void 0&&(e.delete(f),_.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:u}}function Ry(s){const t={};function e(n){if(t[n]!==void 0)return t[n];const i=s.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&Yr("WebGLRenderer: "+n+" extension not supported."),i}}}function Cy(s,t,e,n){const i={},r=new WeakMap,o=new FinalizationRegistry(_=>delete i[_]);function a(_){l(_.target)}function l(_){_.index!==null&&t.remove(_.index);for(const m in _.attributes)t.remove(_.attributes[m]);_.removeEventListener("dispose",a),delete i[_.id],o.unregister(_);const g=r.get(_);g&&(t.remove(g),r.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,e.memory.geometries--}function c(_,g){return i[g.id]!==void 0||(g.addEventListener("dispose",a),i[g.id]=new WeakRef(g),o.register(g,g.id,g),e.memory.geometries++),g}function h(_){const g=_.attributes;for(const m in g)t.update(g[m],s.ARRAY_BUFFER)}function u(_){const g=_.index,m=_.attributes.position;let p=0;if(m===void 0)return;const v=g!==null?g.array.length:m.array.length/3-1,x=m.count>=65535?vm:_m,M=new x(Math.ceil(v/3)*6,1),w=M.array;if(g!==null){const y=g.array;p=g.version;for(let b=0,T=0;b<v;b+=3){const C=y[b+0],L=y[b+1],D=y[b+2];w[T++]=C,w[T++]=L,w[T++]=L,w[T++]=D,w[T++]=D,w[T++]=C}}else{p=m.version;for(let y=0,b=0;y<v;y+=3){const T=y+0,C=y+1,L=y+2;w[b++]=T,w[b++]=C,w[b++]=C,w[b++]=L,w[b++]=L,w[b++]=T}}M.version=p;const S=r.get(_);S&&t.remove(S),r.set(_,M)}function d(_){const g=r.get(_);if(g){const m=_.index;m!==null&&g.version<m.version&&u(_)}else u(_);return r.get(_)}function f(){for(const _ in i){const g=i[_].deref();g!==void 0&&l(g)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function Py(s,t,e){let n;function i(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,d){s.drawElements(n,d,r,u*o),e.update(d,n,1)}function c(u,d,f){f!==0&&(s.drawElementsInstanced(n,d,r,u*o,f),e.update(d,n,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let g=0;for(let m=0;m<f;m++)g+=d[m];e.update(g,n,1)}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Ly(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:be("WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Dy(s,t,e){const n=new WeakMap,i=new ke;function r(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(a);if(d===void 0||d.count!==u){let T=function(){y.dispose(),n.delete(a),a.removeEventListener("dispose",T)};d!==void 0&&d.texture.dispose();const f=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],v=a.morphAttributes.color||[];let x=0;f===!0&&(x=1),_===!0&&(x=2),g===!0&&(x=3);let M=a.attributes.position.count*x,w=1;M>t.maxTextureSize&&(w=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);const S=new Float32Array(M*w*4*u),y=new mm(S,M,w,u);y.type=Ei,y.needsUpdate=!0;const b=x*4;for(let C=0;C<u;C++){const L=m[C],D=p[C],O=v[C],P=M*w*4*C;for(let I=0;I<L.count;I++){const F=I*b;f===!0&&(i.fromBufferAttribute(L,I),S[P+F+0]=i.x,S[P+F+1]=i.y,S[P+F+2]=i.z,S[P+F+3]=0),_===!0&&(i.fromBufferAttribute(D,I),S[P+F+4]=i.x,S[P+F+5]=i.y,S[P+F+6]=i.z,S[P+F+7]=0),g===!0&&(i.fromBufferAttribute(O,I),S[P+F+8]=i.x,S[P+F+9]=i.y,S[P+F+10]=i.z,S[P+F+11]=O.itemSize===4?i.w:1)}}d={count:u,texture:y,size:new ct(M,w)},n.set(a,d),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let f=0;for(let g=0;g<c.length;g++)f+=c[g];const _=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",_),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function Iy(s,t,e,n,i){let r=new WeakMap;function o(c){const h=i.render.frame,u=c.geometry,d=t.get(c,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){const f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function a(){r=new WeakMap}function l(c){const h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}const Ny={[$p]:"LINEAR_TONE_MAPPING",[Jp]:"REINHARD_TONE_MAPPING",[Qp]:"CINEON_TONE_MAPPING",[Su]:"ACES_FILMIC_TONE_MAPPING",[tm]:"AGX_TONE_MAPPING",[em]:"NEUTRAL_TONE_MAPPING",[jp]:"CUSTOM_TONE_MAPPING"};function Uy(s,t,e,n,i,r){const o=new mi(t,e,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,l=null,c=null;const h=new ve;h.setAttribute("position",new te([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new te([0,2,0,0,2,0],2));const u=new xv({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new jt(h,u),f=new zm(-1,1,1,-1,0,1);let _=null,g=null,m=!1,p,v=null,x=[],M=!1;this.setSize=function(w,S){o.setSize(w,S),a!==null&&a.setSize(w,S),l!==null&&l.setSize(w,S);for(let y=0;y<x.length;y++){const b=x[y];b.setSize&&b.setSize(w,S)}},this.setEffects=function(w){x=w,M=x.length>0&&x[0].isRenderPass===!0;const S=o.width,y=o.height;x.length>0&&a===null&&(a=new mi(S,y,{type:gi,depthBuffer:!1,stencilBuffer:!1}),l=new mi(S,y,{type:gi,depthBuffer:!1,stencilBuffer:!1}));const b=i===!0&&x.some(T=>T.needsDepthTexture===!0);b!==(o.depthTexture!==null)&&(b===!0&&c===null&&(c=new to(S,y),r===!0&&(c.format=As,c.type=jr)),o.dispose(),o.depthTexture=b?c:null,o.resolveDepthBuffer=b,o.storeMultisampledDepthBuffer=b);for(let T=0;T<x.length;T++){const C=x[T];C.setSize&&C.setSize(S,y),b&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(w,S){if(m||w.toneMapping===os&&x.length===0)return!1;if(v=S,S!==null){const y=S.width,b=S.height;(o.width!==y||o.height!==b)&&this.setSize(y,b)}return M===!1&&w.setRenderTarget(o),p=w.toneMapping,w.toneMapping=os,!0},this.hasRenderPass=function(){return M},this.end=function(w,S){w.toneMapping=p,m=!0;let y=o,b=a;for(let T=0;T<x.length;T++){const C=x[T];C.enabled!==!1&&(C.render(w,b,y,S),C.needsSwap!==!1&&(y=b,b=b===a?l:a))}if(_!==w.outputColorSpace||g!==w.toneMapping){_=w.outputColorSpace,g=w.toneMapping,u.defines={},Me.getTransfer(_)===Pe&&(u.defines.SRGB_TRANSFER="");const T=Ny[g];T&&(u.defines[T]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=y.texture,w.setRenderTarget(v),w.render(d,f),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}const Hm=new gn,Wm=new to(1,1),Xm=new wm(1),Ym=new mm,qm=new x_,Zm=new Sm,Pd=[],Ld=[],Dd=new Float32Array(16),Id=new Float32Array(9),Nd=new Float32Array(4);function ho(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let r=Pd[i];if(r===void 0&&(r=new Float32Array(i),Pd[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function hn(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function un(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function tc(s,t){let e=Ld[t];e===void 0&&(e=new Int32Array(t),Ld[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function Oy(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Fy(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(hn(e,t))return;s.uniform2fv(this.addr,t),un(e,t)}}function zy(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(hn(e,t))return;s.uniform3fv(this.addr,t),un(e,t)}}function By(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(hn(e,t))return;s.uniform4fv(this.addr,t),un(e,t)}}function ky(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(hn(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),un(e,t)}else{if(hn(e,n))return;Nd.set(n),s.uniformMatrix2fv(this.addr,!1,Nd),un(e,n)}}function Gy(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(hn(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),un(e,t)}else{if(hn(e,n))return;Id.set(n),s.uniformMatrix3fv(this.addr,!1,Id),un(e,n)}}function Vy(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(hn(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),un(e,t)}else{if(hn(e,n))return;Dd.set(n),s.uniformMatrix4fv(this.addr,!1,Dd),un(e,n)}}function Hy(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Wy(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(hn(e,t))return;s.uniform2iv(this.addr,t),un(e,t)}}function Xy(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(hn(e,t))return;s.uniform3iv(this.addr,t),un(e,t)}}function Yy(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(hn(e,t))return;s.uniform4iv(this.addr,t),un(e,t)}}function qy(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Zy(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(hn(e,t))return;s.uniform2uiv(this.addr,t),un(e,t)}}function Ky(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(hn(e,t))return;s.uniform3uiv(this.addr,t),un(e,t)}}function $y(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(hn(e,t))return;s.uniform4uiv(this.addr,t),un(e,t)}}function ec(s){return s.version===0&&(s.compareFunction=um,s.needsUpdate=!0),s}function Jy(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=ec(Wm):r=Hm,e.setTexture2D(t||r,i)}function Qy(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||qm,i)}function jy(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=ec(Xm):r=Zm,e.setTextureCube(t||r,i)}function tM(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Ym,i)}function eM(s){switch(s){case 5126:return Oy;case 35664:return Fy;case 35665:return zy;case 35666:return By;case 35674:return ky;case 35675:return Gy;case 35676:return Vy;case 5124:case 35670:return Hy;case 35667:case 35671:return Wy;case 35668:case 35672:return Xy;case 35669:case 35673:return Yy;case 5125:return qy;case 36294:return Zy;case 36295:return Ky;case 36296:return $y;case 35678:case 36198:case 36298:case 36306:case 35682:return Jy;case 35679:case 36299:case 36307:return Qy;case 35680:case 36300:case 36308:case 36293:return jy;case 36289:case 36303:case 36311:case 36292:return tM}}function nM(s,t){s.uniform1fv(this.addr,t)}function iM(s,t){const e=ho(t,this.size,2);s.uniform2fv(this.addr,e)}function sM(s,t){const e=ho(t,this.size,3);s.uniform3fv(this.addr,e)}function rM(s,t){const e=ho(t,this.size,4);s.uniform4fv(this.addr,e)}function oM(s,t){const e=ho(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function aM(s,t){const e=ho(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function lM(s,t){const e=ho(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function cM(s,t){s.uniform1iv(this.addr,t)}function hM(s,t){s.uniform2iv(this.addr,t)}function uM(s,t){s.uniform3iv(this.addr,t)}function fM(s,t){s.uniform4iv(this.addr,t)}function dM(s,t){s.uniform1uiv(this.addr,t)}function pM(s,t){s.uniform2uiv(this.addr,t)}function mM(s,t){s.uniform3uiv(this.addr,t)}function gM(s,t){s.uniform4uiv(this.addr,t)}function _M(s,t,e){const n=this.cache,i=t.length,r=tc(e,i);hn(n,r)||(s.uniform1iv(this.addr,r),un(n,r));let o;this.type===s.SAMPLER_2D_SHADOW?o=ec(Wm):o=Hm;for(let a=0;a!==i;++a)e.setTexture2D(t[a]||o,r[a])}function vM(s,t,e){const n=this.cache,i=t.length,r=tc(e,i);hn(n,r)||(s.uniform1iv(this.addr,r),un(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||qm,r[o])}function xM(s,t,e){const n=this.cache,i=t.length,r=tc(e,i);hn(n,r)||(s.uniform1iv(this.addr,r),un(n,r));let o;this.type===s.SAMPLER_CUBE_SHADOW?o=ec(Xm):o=Zm;for(let a=0;a!==i;++a)e.setTextureCube(t[a]||o,r[a])}function yM(s,t,e){const n=this.cache,i=t.length,r=tc(e,i);hn(n,r)||(s.uniform1iv(this.addr,r),un(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||Ym,r[o])}function MM(s){switch(s){case 5126:return nM;case 35664:return iM;case 35665:return sM;case 35666:return rM;case 35674:return oM;case 35675:return aM;case 35676:return lM;case 5124:case 35670:return cM;case 35667:case 35671:return hM;case 35668:case 35672:return uM;case 35669:case 35673:return fM;case 5125:return dM;case 36294:return pM;case 36295:return mM;case 36296:return gM;case 35678:case 36198:case 36298:case 36306:case 35682:return _M;case 35679:case 36299:case 36307:return vM;case 35680:case 36300:case 36308:case 36293:return xM;case 36289:case 36303:case 36311:case 36292:return yM}}class SM{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=eM(e.type)}}class bM{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=MM(e.type)}}class wM{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let r=0,o=i.length;r!==o;++r){const a=i[r];a.setValue(t,e[a.id],n)}}}const zc=/(\w+)(\])?(\[|\.)?/g;function Ud(s,t){s.seq.push(t),s.map[t.id]=t}function EM(s,t,e){const n=s.name,i=n.length;for(zc.lastIndex=0;;){const r=zc.exec(n),o=zc.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){Ud(e,c===void 0?new SM(a,s,t):new bM(a,s,t));break}else{let u=e.map[a];u===void 0&&(u=new wM(a),Ud(e,u)),e=u}}}class _l{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){const a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);EM(a,l,this)}const i=[],r=[];for(const o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(o):r.push(o);i.length>0&&(this.seq=i.concat(r))}setValue(t,e,n,i){const r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,r=t.length;i!==r;++i){const o=t[i];o.id in e&&n.push(o)}return n}}function Od(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const TM=37297;let AM=0;function RM(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const Fd=new oe;function CM(s){Me._getMatrix(Fd,Me.workingColorSpace,s);const t=`mat3( ${Fd.elements.map(e=>e.toFixed(4))} )`;switch(Me.getTransfer(s)){case Rl:return[t,"LinearTransferOETF"];case Pe:return[t,"sRGBTransferOETF"];default:return ie("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function zd(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+RM(s.getShaderSource(t),a)}else return r}function PM(s,t){const e=CM(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const LM={[$p]:"Linear",[Jp]:"Reinhard",[Qp]:"Cineon",[Su]:"ACESFilmic",[tm]:"AgX",[em]:"Neutral",[jp]:"Custom"};function DM(s,t){const e=LM[t];return e===void 0?(ie("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const il=new N;function IM(){Me.getLuminanceCoefficients(il);const s=il.x.toFixed(4),t=il.y.toFixed(4),e=il.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function NM(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Oo).join(`
`)}function UM(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function OM(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(t,i),o=r.name;let a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function Oo(s){return s!==""}function Bd(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function kd(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const FM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Jh(s){return s.replace(FM,zM)}function zM(s,t){const e=he[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Jh(e)}const BM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Gd(s){return s.replace(BM,kM)}function kM(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Vd(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}const GM={[Vo]:"SHADOWMAP_TYPE_PCF",[No]:"SHADOWMAP_TYPE_VSM"};function VM(s){return GM[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const HM={[jo]:"ENVMAP_MODE_REFRACTION"};function WM(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":HM[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}const XM={[Kl]:"ENVMAP_BLENDING_MULTIPLY",[zg]:"ENVMAP_BLENDING_MIX",[Bg]:"ENVMAP_BLENDING_ADD"};function YM(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":XM[s.combine]||"ENVMAP_BLENDING_NONE"}function qM(s,t,e,n){const i=s.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=VM(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=WM(e),u=YM(e),d=NM(e),f=UM(r),_=i.createProgram();let g,m,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Oo).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Oo).join(`
`),m.length>0&&(m+=`
`)):(g=[Vd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Oo).join(`
`),m=[Vd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==os?"#define TONE_MAPPING":"",e.toneMapping!==os?he.tonemapping_pars_fragment:"",e.toneMapping!==os?DM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",he.colorspace_pars_fragment,PM("linearToOutputTexel",e.outputColorSpace),IM(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Oo).join(`
`)),o=Jh(o),o=Bd(o,e),o=kd(o,e),a=Jh(a),a=Bd(a,e),a=kd(a,e),o=Gd(o),a=Gd(a),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===Nf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Nf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const v=p+g+o,x=p+m+a,M=Od(i,i.VERTEX_SHADER,v),w=Od(i,i.FRAGMENT_SHADER,x);i.attachShader(_,M),i.attachShader(_,w),e.index0AttributeName!==void 0?i.bindAttribLocation(_,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function S(C){if(s.debug.checkShaderErrors){const L=i.getProgramInfoLog(_)||"",D=i.getShaderInfoLog(M)||"",O=i.getShaderInfoLog(w)||"",P=L.trim(),I=D.trim(),F=O.trim();let G=!0,tt=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(G=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,_,M,w);else{const H=zd(i,M,"vertex"),K=zd(i,w,"fragment");be("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+P+`
`+H+`
`+K)}else P!==""?ie("WebGLProgram: Program Info Log:",P):(I===""||F==="")&&(tt=!1);tt&&(C.diagnostics={runnable:G,programLog:P,vertexShader:{log:I,prefix:g},fragmentShader:{log:F,prefix:m}})}i.deleteShader(M),i.deleteShader(w),y=new _l(i,_),b=OM(i,_)}let y;this.getUniforms=function(){return y===void 0&&S(this),y};let b;this.getAttributes=function(){return b===void 0&&S(this),b};let T=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(_,TM)),T},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=AM++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=M,this.fragmentShader=w,this}let ZM=0;class KM{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){const i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new $M(t),e.set(t,n)),n}}class $M{constructor(t){this.id=ZM++,this.code=t,this.usedTimes=0}}function JM(s){return s===ur||s===El||s===Tl}function QM(s,t,e,n,i,r){const o=new Nu,a=new KM,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(y){return l.add(y),y===0?"uv":`uv${y}`}function _(y,b,T,C,L,D){const O=C.fog,P=L.geometry,I=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?C.environment:null,F=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,G=t.get(y.envMap||I,F),tt=d[y.type];let H=n.precision;y.precision!==null&&(H=n.getMaxPrecision(y.precision),H!==y.precision&&ie("WebGLProgram.getParameters:",y.precision,"not supported, using",H,"instead."));const K=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,et=K!==void 0?K.length:0;let Z=0;P.morphAttributes.position!==void 0&&(Z=1),P.morphAttributes.normal!==void 0&&(Z=2),P.morphAttributes.color!==void 0&&(Z=3);let St,X,ot,W;if(tt){const Lt=Oi[tt];St=Lt.vertexShader,X=Lt.fragmentShader}else{St=y.vertexShader,X=y.fragmentShader;const Lt=a.getVertexShaderStage(y),de=a.getFragmentShaderStage(y);a.update(y,Lt,de),ot=Lt.id,W=de.id}const at=s.getRenderTarget(),nt=s.state.buffers.depth.getReversed(),Mt=L.isInstancedMesh===!0,It=L.isBatchedMesh===!0,Tt=!!y.map,Yt=!!y.matcap,Kt=!!G,$=Kt&&G.isPMREMTexture===!0,xt=!!y.aoMap,pt=!!y.lightMap,Rt=!!y.bumpMap&&y.wireframe===!1,ft=!!y.normalMap,Ot=!!y.displacementMap,mt=!!y.emissiveMap,Bt=!!y.metalnessMap,Xt=!!y.roughnessMap,ee=y.anisotropy>0,z=y.clearcoat>0,xe=y.diffuseRoughness>0,Jt=y.dispersion>0,fe=y.retroreflectivity>0,At=y.iridescence>0,me=y.sheen>0,ht=y.transmission>0,V=ee&&!!y.anisotropyMap,A=z&&!!y.clearcoatMap,E=z&&!!y.clearcoatNormalMap,B=z&&!!y.clearcoatRoughnessMap,lt=xe&&!!y.diffuseRoughnessMap,it=At&&!!y.iridescenceMap,yt=At&&!!y.iridescenceThicknessMap,bt=me&&!!y.sheenColorMap,j=me&&!!y.sheenRoughnessMap,st=!!y.specularMap,wt=!!y.specularColorMap,U=!!y.specularIntensityMap,rt=ht&&!!y.transmissionMap,Q=ht&&!!y.thicknessMap,Et=!!y.gradientMap,ut=!!y.alphaMap,dt=y.alphaTest>0,Pt=!!y.alphaHash,Qt=!!y.extensions;let gt=os;y.toneMapped&&(at===null||at.isXRRenderTarget===!0)&&(gt=s.toneMapping);const zt=$?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,re={shaderID:tt,shaderType:y.type,shaderName:y.name,vertexShader:St,fragmentShader:X,defines:y.defines,customVertexShaderID:ot,customFragmentShaderID:W,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:H,batching:It,batchingColor:It&&L._colorsTexture!==null,instancing:Mt,instancingColor:Mt&&L.instanceColor!==null,instancingMorph:Mt&&L.morphTexture!==null,outputColorSpace:at===null?s.outputColorSpace:at.isXRRenderTarget===!0?at.texture.colorSpace:Me.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:Tt,matcap:Yt,envMap:Kt,envMapMode:Kt&&G.mapping,envMapPMREM:$,envMapMaxLod:$?zt.length-1:null,envMapSize:$?zt[0].width:null,aoMap:xt,lightMap:pt,bumpMap:Rt,normalMap:ft,displacementMap:Ot,emissiveMap:mt,normalMapObjectSpace:ft&&y.normalMapType===Vg,normalMapTangentSpace:ft&&y.normalMapType===ea,packedNormalMap:ft&&y.normalMapType===ea&&JM(y.normalMap.format),metalnessMap:Bt,roughnessMap:Xt,anisotropy:ee,anisotropyMap:V,clearcoat:z,clearcoatMap:A,clearcoatNormalMap:E,clearcoatRoughnessMap:B,diffuseRoughness:xe,diffuseRoughnessMap:lt,dispersion:Jt,retroreflection:fe,iridescence:At,iridescenceMap:it,iridescenceThicknessMap:yt,sheen:me,sheenColorMap:bt,sheenRoughnessMap:j,specularMap:st,specularColorMap:wt,specularIntensityMap:U,transmission:ht,transmissionMap:rt,thicknessMap:Q,gradientMap:Et,opaque:y.transparent===!1&&y.blending===or&&y.alphaToCoverage===!1,alphaMap:ut,alphaTest:dt,alphaHash:Pt,combine:y.combine,mapUv:Tt&&f(y.map.channel),aoMapUv:xt&&f(y.aoMap.channel),lightMapUv:pt&&f(y.lightMap.channel),bumpMapUv:Rt&&f(y.bumpMap.channel),normalMapUv:ft&&f(y.normalMap.channel),displacementMapUv:Ot&&f(y.displacementMap.channel),emissiveMapUv:mt&&f(y.emissiveMap.channel),metalnessMapUv:Bt&&f(y.metalnessMap.channel),roughnessMapUv:Xt&&f(y.roughnessMap.channel),anisotropyMapUv:V&&f(y.anisotropyMap.channel),clearcoatMapUv:A&&f(y.clearcoatMap.channel),clearcoatNormalMapUv:E&&f(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:B&&f(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:lt&&f(y.diffuseRoughnessMap.channel),iridescenceMapUv:it&&f(y.iridescenceMap.channel),iridescenceThicknessMapUv:yt&&f(y.iridescenceThicknessMap.channel),sheenColorMapUv:bt&&f(y.sheenColorMap.channel),sheenRoughnessMapUv:j&&f(y.sheenRoughnessMap.channel),specularMapUv:st&&f(y.specularMap.channel),specularColorMapUv:wt&&f(y.specularColorMap.channel),specularIntensityMapUv:U&&f(y.specularIntensityMap.channel),transmissionMapUv:rt&&f(y.transmissionMap.channel),thicknessMapUv:Q&&f(y.thicknessMap.channel),alphaMapUv:ut&&f(y.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(ft||ee),vertexNormals:!!P.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!P.attributes.uv&&(Tt||ut),fog:!!O,useFog:y.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||P.attributes.normal===void 0&&ft===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:nt,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:et,morphTextureStride:Z,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:D.filter(Lt=>Lt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:s.shadowMap.enabled&&T.length>0,shadowMapType:s.shadowMap.type,toneMapping:gt,decodeVideoTexture:Tt&&y.map.isVideoTexture===!0&&Me.getTransfer(y.map.colorSpace)===Pe,decodeVideoTextureEmissive:mt&&y.emissiveMap.isVideoTexture===!0&&Me.getTransfer(y.emissiveMap.colorSpace)===Pe,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===an,flipSided:y.side===Sn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Qt&&y.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Qt&&y.extensions.multiDraw===!0||It)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return re.vertexUv1s=l.has(1),re.vertexUv2s=l.has(2),re.vertexUv3s=l.has(3),l.clear(),re}function g(y){const b=[];if(y.shaderID?b.push(y.shaderID):(b.push(y.customVertexShaderID),b.push(y.customFragmentShaderID)),y.defines!==void 0)for(const T in y.defines)b.push(T),b.push(y.defines[T]);return y.isRawShaderMaterial===!1&&(m(b,y),p(b,y),b.push(s.outputColorSpace)),b.push(y.customProgramCacheKey),b.join()}function m(y,b){y.push(b.precision),y.push(b.outputColorSpace),y.push(b.envMapMode),y.push(b.envMapPMREM),y.push(b.envMapMaxLod),y.push(b.envMapSize),y.push(b.mapUv),y.push(b.alphaMapUv),y.push(b.lightMapUv),y.push(b.aoMapUv),y.push(b.bumpMapUv),y.push(b.normalMapUv),y.push(b.displacementMapUv),y.push(b.emissiveMapUv),y.push(b.metalnessMapUv),y.push(b.roughnessMapUv),y.push(b.anisotropyMapUv),y.push(b.clearcoatMapUv),y.push(b.clearcoatNormalMapUv),y.push(b.clearcoatRoughnessMapUv),y.push(b.diffuseRoughnessMapUv),y.push(b.iridescenceMapUv),y.push(b.iridescenceThicknessMapUv),y.push(b.sheenColorMapUv),y.push(b.sheenRoughnessMapUv),y.push(b.specularMapUv),y.push(b.specularColorMapUv),y.push(b.specularIntensityMapUv),y.push(b.transmissionMapUv),y.push(b.thicknessMapUv),y.push(b.combine),y.push(b.fogExp2),y.push(b.sizeAttenuation),y.push(b.morphTargetsCount),y.push(b.numSunLights),y.push(b.numDirLights),y.push(b.numPointLights),y.push(b.numSpotLights),y.push(b.numSpotLightMaps),y.push(b.numHemiLights),y.push(b.numRectAreaLights),y.push(b.numSunLightShadows),y.push(b.numDirLightShadows),y.push(b.numPointLightShadows),y.push(b.numSpotLightShadows),y.push(b.numSpotLightShadowsWithMaps),y.push(b.numLightProbes),y.push(b.numLightProbeGrids),y.push(b.shadowMapType),y.push(b.toneMapping),y.push(b.numClippingPlanes),y.push(b.numClipIntersection),y.push(b.depthPacking)}function p(y,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),y.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),y.push(o.mask)}function v(y){const b=d[y.type];let T;if(b){const C=Oi[b];T=gv.clone(C.uniforms)}else T=y.uniforms;return T}function x(y,b){let T=h.get(b);return T!==void 0?++T.usedTimes:(T=new qM(s,b,y,i),c.push(T),h.set(b,T)),T}function M(y){if(--y.usedTimes===0){const b=c.indexOf(y);c[b]=c[c.length-1],c.pop(),h.delete(y.cacheKey),y.destroy()}}function w(y){a.remove(y)}function S(){a.dispose()}return{getParameters:_,getProgramCacheKey:g,getUniforms:v,acquireProgram:x,releaseProgram:M,releaseShaderCache:w,programs:c,dispose:S}}function jM(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function tS(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function Hd(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Wd(){const s=[];let t=0;const e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,_,g,m,p){let v=s[t];return v===void 0?(v={id:d.id,object:d,geometry:f,material:_,materialVariant:o(d),groupOrder:g,renderOrder:d.renderOrder,z:m,group:p},s[t]=v):(v.id=d.id,v.object=d,v.geometry=f,v.material=_,v.materialVariant=o(d),v.groupOrder=g,v.renderOrder=d.renderOrder,v.z=m,v.group=p),t++,v}function l(d,f,_,g,m,p,v){v.reversedDepth===!0&&(m=-m);const x=a(d,f,_,g,m,p);_.transmission>0?n.push(x):_.transparent===!0?i.push(x):e.push(x)}function c(d,f,_,g,m,p){const v=a(d,f,_,g,m,p);_.transmission>0?n.unshift(v):_.transparent===!0?i.unshift(v):e.unshift(v)}function h(d,f){e.length>1&&e.sort(d||tS),n.length>1&&n.sort(f||Hd),i.length>1&&i.sort(f||Hd)}function u(){for(let d=t,f=s.length;d<f;d++){const _=s[d];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:u,sort:h}}function eS(){let s=new WeakMap;function t(n,i){const r=s.get(n);let o;return r===void 0?(o=new Wd,s.set(n,[o])):i>=r.length?(o=new Wd,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function nS(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new N,color:new Ft};break;case"SpotLight":e={position:new N,direction:new N,color:new Ft,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new Ft,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new Ft,groundColor:new Ft};break;case"RectAreaLight":e={color:new Ft,position:new N,halfWidth:new N,halfHeight:new N};break}return s[t.id]=e,e}}}function iS(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let sS=0;function rS(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function oS(s){const t=new nS,e=iS(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new N);const i=new N,r=new we,o=new we;function a(c){let h=0,u=0,d=0;for(let D=0;D<9;D++)n.probe[D].set(0,0,0);let f=0,_=0,g=0,m=0,p=0,v=0,x=0,M=0,w=0,S=0,y=0,b=0,T=0,C=0;c.sort(rS);for(let D=0,O=c.length;D<O;D++){const P=c[D],I=P.color,F=P.intensity,G=P.distance;let tt=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===ur?tt=P.shadow.map.texture:tt=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=I.r*F,u+=I.g*F,d+=I.b*F;else if(P.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(P.sh.coefficients[H],F);C++}else if(P.isSunLight){const H=t.get(P);if(H.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const K=P.shadow,et=e.get(P);et.shadowIntensity=K.intensity,et.shadowBias=K.bias,et.shadowNormalBias=K.normalBias,et.shadowRadius=K.radius,et.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),n.sunShadow[_]=et,n.sunShadowMap[_]=tt;const Z=K.getViewportCount();for(let St=0;St<Z;St++)n.sunShadowMatrix[g+St]=K.getMatrix(St),n.sunShadowCascade[g+St]=K._cascadeData[St];g+=Z,_++}n.sun[f]=H,f++}else if(P.isDirectionalLight){const H=t.get(P);if(H.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const K=P.shadow,et=e.get(P);et.shadowIntensity=K.intensity,et.shadowBias=K.bias,et.shadowNormalBias=K.normalBias,et.shadowRadius=K.radius,et.shadowMapSize=K.mapSize,n.directionalShadow[m]=et,n.directionalShadowMap[m]=tt,n.directionalShadowMatrix[m]=P.shadow.matrix,w++}n.directional[m]=H,m++}else if(P.isSpotLight){const H=t.get(P);H.position.setFromMatrixPosition(P.matrixWorld),H.color.copy(I).multiplyScalar(F),H.distance=G,H.coneCos=Math.cos(P.angle),H.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),H.decay=P.decay,n.spot[v]=H;const K=P.shadow;if(P.map&&(n.spotLightMap[b]=P.map,b++,K.updateMatrices(P),P.castShadow&&T++),n.spotLightMatrix[v]=K.matrix,P.castShadow){const et=e.get(P);et.shadowIntensity=K.intensity,et.shadowBias=K.bias,et.shadowNormalBias=K.normalBias,et.shadowRadius=K.radius,et.shadowMapSize=K.mapSize,n.spotShadow[v]=et,n.spotShadowMap[v]=tt,y++}v++}else if(P.isRectAreaLight){const H=t.get(P);H.color.copy(I).multiplyScalar(F),H.halfWidth.set(P.width*.5,0,0),H.halfHeight.set(0,P.height*.5,0),n.rectArea[x]=H,x++}else if(P.isPointLight){const H=t.get(P);if(H.color.copy(P.color).multiplyScalar(P.intensity),H.distance=P.distance,H.decay=P.decay,P.castShadow){const K=P.shadow,et=e.get(P);et.shadowIntensity=K.intensity,et.shadowBias=K.bias,et.shadowNormalBias=K.normalBias,et.shadowRadius=K.radius,et.shadowMapSize=K.mapSize,et.shadowCameraNear=K.camera.near,et.shadowCameraFar=K.camera.far,n.pointShadow[p]=et,n.pointShadowMap[p]=tt,n.pointShadowMatrix[p]=P.shadow.matrix,S++}n.point[p]=H,p++}else if(P.isHemisphereLight){const H=t.get(P);H.skyColor.copy(P.color).multiplyScalar(F),H.groundColor.copy(P.groundColor).multiplyScalar(F),n.hemi[M]=H,M++}}x>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Nt.LTC_FLOAT_1,n.rectAreaLTC2=Nt.LTC_FLOAT_2):(n.rectAreaLTC1=Nt.LTC_HALF_1,n.rectAreaLTC2=Nt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const L=n.hash;(L.sunLength!==f||L.directionalLength!==m||L.pointLength!==p||L.spotLength!==v||L.rectAreaLength!==x||L.hemiLength!==M||L.numSunShadows!==_||L.numDirectionalShadows!==w||L.numPointShadows!==S||L.numSpotShadows!==y||L.numSpotMaps!==b||L.numLightProbes!==C)&&(n.sun.length=f,n.directional.length=m,n.spot.length=v,n.rectArea.length=x,n.point.length=p,n.hemi.length=M,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=g,n.sunShadowCascade.length=g,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=y,n.spotShadowMap.length=y,n.spotLightMatrix.length=y+b-T,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=C,L.sunLength=f,L.directionalLength=m,L.pointLength=p,L.spotLength=v,L.rectAreaLength=x,L.hemiLength=M,L.numSunShadows=_,L.numDirectionalShadows=w,L.numPointShadows=S,L.numSpotShadows=y,L.numSpotMaps=b,L.numLightProbes=C,n.version=sS++)}function l(c,h){let u=0,d=0,f=0,_=0,g=0,m=0;const p=h.matrixWorldInverse;for(let v=0,x=c.length;v<x;v++){const M=c[v];if(M.isSunLight){const w=n.sun[u];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(p),u++}else if(M.isDirectionalLight){const w=n.directional[d];w.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(i),w.direction.transformDirection(p),d++}else if(M.isSpotLight){const w=n.spot[_];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(p),w.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(i),w.direction.transformDirection(p),_++}else if(M.isRectAreaLight){const w=n.rectArea[g];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(p),o.identity(),r.copy(M.matrixWorld),r.premultiply(p),o.extractRotation(r),w.halfWidth.set(M.width*.5,0,0),w.halfHeight.set(0,M.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),g++}else if(M.isPointLight){const w=n.point[f];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(p),f++}else if(M.isHemisphereLight){const w=n.hemi[m];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(p),m++}}}return{setup:a,setupView:l,state:n}}function Xd(s){const t=new oS(s),e=[],n=[],i=[];function r(u){h.camera=u,e.length=0,n.length=0,i.length=0}function o(u){u.isLightProbeGrid?i.push(u):e.push(u)}function a(u){n.push(u)}function l(){t.setup(e),i.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(e,u)}const h={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function aS(s){let t=new WeakMap;function e(i,r=0){const o=t.get(i);let a;return o===void 0?(a=new Xd(s),t.set(i,[a])):r>=o.length?(a=new Xd(s),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const lS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,cS=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,hS=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],uS=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],Yd=new we,To=new N,Bc=new N;function fS(s,t,e){let n=new ra;const i=new ct,r=new ct,o=new ke,a=new Mv,l=new Sv,c={},h=e.maxTextureSize,u={[Is]:Sn,[Sn]:Is,[an]:an},d=new cn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ct},radius:{value:4}},vertexShader:lS,fragmentShader:cS}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const _=new ve;_.setAttribute("position",new _n(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new jt(_,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Vo;let p=this.type;this.render=function(S,y,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===xg&&(ie("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Vo);const T=s.getRenderTarget(),C=s.getActiveCubeFace(),L=s.getActiveMipmapLevel(),D=s.state;D.setBlending(Xr),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const O=p!==this.type;O&&y.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(I=>I.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,I=S.length;P<I;P++){const F=S[P],G=F.shadow;if(G===void 0){ie("WebGLShadowMap:",F,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;i.copy(G.mapSize);const tt=G.getFrameExtents();i.multiply(tt),r.copy(G.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/tt.x),i.x=r.x*tt.x,G.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/tt.y),i.y=r.y*tt.y,G.mapSize.y=r.y));const H=s.state.buffers.depth.getReversed();if(G.camera._reversedDepth=H,G.map===null||O===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===No){if(F.isPointLight){ie("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new mi(i.x,i.y,{format:ur,type:gi,minFilter:mn,magFilter:mn,generateMipmaps:!1}),G.map.texture.name=F.name+".shadowMap",G.map.depthTexture=new to(i.x,i.y,Ei),G.map.depthTexture.name=F.name+".shadowMapDepth",G.map.depthTexture.format=Ns,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Mn,G.map.depthTexture.magFilter=Mn}else F.isPointLight?(G.map=new ju(i.x),G.map.depthTexture=new wm(i.x,ki)):(G.map=new mi(i.x,i.y),G.map.depthTexture=new to(i.x,i.y,ki)),G.map.depthTexture.name=F.name+".shadowMap",G.map.depthTexture.format=Ns,this.type===Vo?(G.map.depthTexture.compareFunction=H?hm:cm,G.map.depthTexture.minFilter=mn,G.map.depthTexture.magFilter=mn):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Mn,G.map.depthTexture.magFilter=Mn);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==i.x||G.map.height!==i.y)&&G.map.setSize(i.x,i.y);const K=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();F.isPointLight!==!0&&G.updateMatrices(F,b);const et=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:b.layers;for(let Z=0;Z<K;Z++){const St=G.getCamera(Z);if(F.isPointLight){const X=G.camera,ot=G.matrix,W=F.distance||X.far;W!==X.far&&(X.far=W,X.updateProjectionMatrix()),To.setFromMatrixPosition(F.matrixWorld),X.position.copy(To),Bc.copy(X.position),Bc.add(hS[Z]),X.up.copy(uS[Z]),X.lookAt(Bc),X.updateMatrixWorld(),ot.makeTranslation(-To.x,-To.y,-To.z),Yd.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),G._frustum.setFromProjectionMatrix(Yd,X.coordinateSystem,X.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)s.setRenderTarget(G.map,Z),s.clear();else{Z===0&&(s.setRenderTarget(G.map),s.clear());const X=G.getViewport(Z);o.set(r.x*X.x,r.y*X.y,r.x*X.z,r.y*X.w),D.viewport(o)}n=G.getFrustum(Z),M(y,b,St,F,et,this.type)}G.isPointLightShadow!==!0&&this.type===No&&v(G,b),G.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(T,C,L)};function v(S,y){const b=t.update(g);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new mi(i.x,i.y,{format:ur,type:gi}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),d.uniforms.shadow_pass.value=S.map.depthTexture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,s.setRenderTarget(S.mapPass),s.clear(),s.renderBufferDirect(y,null,b,d,g,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,s.setRenderTarget(S.map),s.clear(),s.renderBufferDirect(y,null,b,f,g,null)}function x(S,y,b,T){let C=null;const L=b.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(L!==void 0)C=L;else if(C=b.isPointLight===!0?l:a,s.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){const D=C.uuid,O=y.uuid;let P=c[D];P===void 0&&(P={},c[D]=P);let I=P[O];I===void 0&&(I=C.clone(),P[O]=I,y.addEventListener("dispose",w)),C=I}if(C.visible=y.visible,C.wireframe=y.wireframe,T===No?C.side=y.shadowSide!==null?y.shadowSide:y.side:C.side=y.shadowSide!==null?y.shadowSide:u[y.side],C.alphaMap=y.alphaMap,C.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,C.map=y.map,C.clipShadows=y.clipShadows,C.clippingPlanes=y.clippingPlanes,C.clipIntersection=y.clipIntersection,C.displacementMap=y.displacementMap,C.displacementScale=y.displacementScale,C.displacementBias=y.displacementBias,C.wireframeLinewidth=y.wireframeLinewidth,C.linewidth=y.linewidth,b.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const D=s.properties.get(C);D.light=b}return C}function M(S,y,b,T,C,L){if(S.visible===!1)return;if(S.layers.test(C)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&L===No)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,S.matrixWorld);const P=t.update(S),I=S.material;if(Array.isArray(I)){const F=P.groups;for(let G=0,tt=F.length;G<tt;G++){const H=F[G],K=I[H.materialIndex];if(K&&K.visible){const et=x(S,K,T,L);S.onBeforeShadow(s,S,y,b,P,et,H),s.renderBufferDirect(b,null,P,et,S,H),S.onAfterShadow(s,S,y,b,P,et,H)}}}else if(I.visible){const F=x(S,I,T,L);S.onBeforeShadow(s,S,y,b,P,F,null),s.renderBufferDirect(b,null,P,F,S,null),S.onAfterShadow(s,S,y,b,P,F,null)}}const O=S.children;for(let P=0,I=O.length;P<I;P++)M(O[P],y,b,T,C,L)}function w(S){S.target.removeEventListener("dispose",w);for(const b in c){const T=c[b],C=S.target.uuid;C in T&&(T[C].dispose(),delete T[C])}}}function dS(s,t){function e(){let U=!1;const rt=new ke;let Q=null;const Et=new ke(0,0,0,0);return{setMask:function(ut){Q!==ut&&!U&&(s.colorMask(ut,ut,ut,ut),Q=ut)},setLocked:function(ut){U=ut},setClear:function(ut,dt,Pt,Qt,gt){gt===!0&&(ut*=Qt,dt*=Qt,Pt*=Qt),rt.set(ut,dt,Pt,Qt),Et.equals(rt)===!1&&(s.clearColor(ut,dt,Pt,Qt),Et.copy(rt))},reset:function(){U=!1,Q=null,Et.set(-1,0,0,0)}}}function n(){let U=!1,rt=!1,Q=null,Et=null,ut=null;return{setReversed:function(dt){if(rt!==dt){const Pt=t.get("EXT_clip_control");dt?Pt.clipControlEXT(Pt.LOWER_LEFT_EXT,Pt.ZERO_TO_ONE_EXT):Pt.clipControlEXT(Pt.LOWER_LEFT_EXT,Pt.NEGATIVE_ONE_TO_ONE_EXT),rt=dt;const Qt=ut;ut=null,this.setClear(Qt)}},getReversed:function(){return rt},setTest:function(dt){dt?nt(s.DEPTH_TEST):Mt(s.DEPTH_TEST)},setMask:function(dt){Q!==dt&&!U&&(s.depthMask(dt),Q=dt)},setFunc:function(dt){if(rt&&(dt=Qg[dt]),Et!==dt){switch(dt){case oh:s.depthFunc(s.NEVER);break;case ah:s.depthFunc(s.ALWAYS);break;case lh:s.depthFunc(s.LESS);break;case Qo:s.depthFunc(s.LEQUAL);break;case ch:s.depthFunc(s.EQUAL);break;case hh:s.depthFunc(s.GEQUAL);break;case uh:s.depthFunc(s.GREATER);break;case fh:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Et=dt}},setLocked:function(dt){U=dt},setClear:function(dt){ut!==dt&&(ut=dt,rt&&(dt=1-dt),s.clearDepth(dt))},reset:function(){U=!1,Q=null,Et=null,ut=null,rt=!1}}}function i(){let U=!1,rt=null,Q=null,Et=null,ut=null,dt=null,Pt=null,Qt=null,gt=null;return{setTest:function(zt){U||(zt?nt(s.STENCIL_TEST):Mt(s.STENCIL_TEST))},setMask:function(zt){rt!==zt&&!U&&(s.stencilMask(zt),rt=zt)},setFunc:function(zt,re,Lt){(Q!==zt||Et!==re||ut!==Lt)&&(s.stencilFunc(zt,re,Lt),Q=zt,Et=re,ut=Lt)},setOp:function(zt,re,Lt){(dt!==zt||Pt!==re||Qt!==Lt)&&(s.stencilOp(zt,re,Lt),dt=zt,Pt=re,Qt=Lt)},setLocked:function(zt){U=zt},setClear:function(zt){gt!==zt&&(s.clearStencil(zt),gt=zt)},reset:function(){U=!1,rt=null,Q=null,Et=null,ut=null,dt=null,Pt=null,Qt=null,gt=null}}}const r=new e,o=new n,a=new i;let l={};const c=new WeakMap;let h={},u={},d={},f=new WeakMap,_=[],g=null,m=!1,p=null,v=null,x=null,M=null,w=null,S=null,y=null,b=new Ft(0,0,0),T=0,C=!1,L=null,D=null,O=null,P=null,I=null;const F=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,tt=0;const H=s.getParameter(s.VERSION);H.indexOf("WebGL")!==-1?(tt=parseFloat(/^WebGL (\d)/.exec(H)[1]),G=tt>=1):H.indexOf("OpenGL ES")!==-1&&(tt=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),G=tt>=2);let K=null,et={};const Z=s.getParameter(s.SCISSOR_BOX),St=s.getParameter(s.VIEWPORT),X=new ke().fromArray(Z),ot=new ke().fromArray(St);function W(U,rt,Q,Et){const ut=new Uint8Array(4),dt=s.createTexture();s.bindTexture(U,dt),s.texParameteri(U,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(U,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Pt=0;Pt<Q;Pt++)U===s.TEXTURE_3D||U===s.TEXTURE_2D_ARRAY?s.texImage3D(rt,0,s.RGBA,1,1,Et,0,s.RGBA,s.UNSIGNED_BYTE,ut):s.texImage2D(rt+Pt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ut);return dt}const at={};at[s.TEXTURE_2D]=W(s.TEXTURE_2D,s.TEXTURE_2D,1),at[s.TEXTURE_CUBE_MAP]=W(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),at[s.TEXTURE_2D_ARRAY]=W(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),at[s.TEXTURE_3D]=W(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),nt(s.DEPTH_TEST),o.setFunc(Qo),Rt(!1),ft(Pf),nt(s.CULL_FACE),xt(Xr);function nt(U){h[U]!==!0&&(s.enable(U),h[U]=!0)}function Mt(U){h[U]!==!1&&(s.disable(U),h[U]=!1)}function It(U,rt){return d[U]!==rt?(s.bindFramebuffer(U,rt),d[U]=rt,U===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=rt),U===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=rt),!0):!1}function Tt(U,rt){let Q=_,Et=!1;if(U){Q=f.get(rt),Q===void 0&&(Q=[],f.set(rt,Q));const ut=U.textures;if(Q.length!==ut.length||Q[0]!==s.COLOR_ATTACHMENT0){for(let dt=0,Pt=ut.length;dt<Pt;dt++)Q[dt]=s.COLOR_ATTACHMENT0+dt;Q.length=ut.length,Et=!0}}else Q[0]!==s.BACK&&(Q[0]=s.BACK,Et=!0);Et&&s.drawBuffers(Q)}function Yt(U){return g!==U?(s.useProgram(U),g=U,!0):!1}const Kt={[kr]:s.FUNC_ADD,[Mg]:s.FUNC_SUBTRACT,[Sg]:s.FUNC_REVERSE_SUBTRACT};Kt[bg]=s.MIN,Kt[wg]=s.MAX;const $={[Eg]:s.ZERO,[Tg]:s.ONE,[Ag]:s.SRC_COLOR,[Zp]:s.SRC_ALPHA,[Ig]:s.SRC_ALPHA_SATURATE,[Lg]:s.DST_COLOR,[Cg]:s.DST_ALPHA,[Rg]:s.ONE_MINUS_SRC_COLOR,[Kp]:s.ONE_MINUS_SRC_ALPHA,[Dg]:s.ONE_MINUS_DST_COLOR,[Pg]:s.ONE_MINUS_DST_ALPHA,[Ng]:s.CONSTANT_COLOR,[Ug]:s.ONE_MINUS_CONSTANT_COLOR,[Og]:s.CONSTANT_ALPHA,[Fg]:s.ONE_MINUS_CONSTANT_ALPHA};function xt(U,rt,Q,Et,ut,dt,Pt,Qt,gt,zt){if(U===Xr){m===!0&&(Mt(s.BLEND),m=!1);return}if(m===!1&&(nt(s.BLEND),m=!0),U!==yg){if(U!==p||zt!==C){if((v!==kr||w!==kr)&&(s.blendEquation(s.FUNC_ADD),v=kr,w=kr),zt)switch(U){case or:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case hs:s.blendFunc(s.ONE,s.ONE);break;case Lf:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Df:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:be("WebGLState: Invalid blending: ",U);break}else switch(U){case or:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case hs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Lf:be("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Df:be("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:be("WebGLState: Invalid blending: ",U);break}x=null,M=null,S=null,y=null,b.set(0,0,0),T=0,p=U,C=zt}return}ut=ut||rt,dt=dt||Q,Pt=Pt||Et,(rt!==v||ut!==w)&&(s.blendEquationSeparate(Kt[rt],Kt[ut]),v=rt,w=ut),(Q!==x||Et!==M||dt!==S||Pt!==y)&&(s.blendFuncSeparate($[Q],$[Et],$[dt],$[Pt]),x=Q,M=Et,S=dt,y=Pt),(Qt.equals(b)===!1||gt!==T)&&(s.blendColor(Qt.r,Qt.g,Qt.b,gt),b.copy(Qt),T=gt),p=U,C=!1}function pt(U,rt){U.side===an?Mt(s.CULL_FACE):nt(s.CULL_FACE);let Q=U.side===Sn;rt&&(Q=!Q),Rt(Q),U.blending===or&&U.transparent===!1?xt(Xr):xt(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);const Et=U.stencilWrite;a.setTest(Et),Et&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),mt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?nt(s.SAMPLE_ALPHA_TO_COVERAGE):Mt(s.SAMPLE_ALPHA_TO_COVERAGE)}function Rt(U){L!==U&&(U?s.frontFace(s.CW):s.frontFace(s.CCW),L=U)}function ft(U){U!==_g?(nt(s.CULL_FACE),U!==D&&(U===Pf?s.cullFace(s.BACK):U===vg?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Mt(s.CULL_FACE),D=U}function Ot(U){U!==O&&(G&&s.lineWidth(U),O=U)}function mt(U,rt,Q){U?(nt(s.POLYGON_OFFSET_FILL),(P!==rt||I!==Q)&&(P=rt,I=Q,o.getReversed()&&(rt=-rt,Q=-Q),s.polygonOffset(rt,Q))):Mt(s.POLYGON_OFFSET_FILL)}function Bt(U){U?nt(s.SCISSOR_TEST):Mt(s.SCISSOR_TEST)}function Xt(U){U===void 0&&(U=s.TEXTURE0+F-1),K!==U&&(s.activeTexture(U),K=U)}function ee(U,rt,Q){Q===void 0&&(K===null?Q=s.TEXTURE0+F-1:Q=K);let Et=et[Q];Et===void 0&&(Et={type:void 0,texture:void 0},et[Q]=Et),(Et.type!==U||Et.texture!==rt)&&(K!==Q&&(s.activeTexture(Q),K=Q),s.bindTexture(U,rt||at[U]),Et.type=U,Et.texture=rt)}function z(){const U=et[K];U!==void 0&&U.type!==void 0&&(s.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function xe(){try{s.compressedTexImage2D(...arguments)}catch(U){be("WebGLState:",U)}}function Jt(){try{s.compressedTexImage3D(...arguments)}catch(U){be("WebGLState:",U)}}function fe(){try{s.texSubImage2D(...arguments)}catch(U){be("WebGLState:",U)}}function At(){try{s.texSubImage3D(...arguments)}catch(U){be("WebGLState:",U)}}function me(){try{s.compressedTexSubImage2D(...arguments)}catch(U){be("WebGLState:",U)}}function ht(){try{s.compressedTexSubImage3D(...arguments)}catch(U){be("WebGLState:",U)}}function V(){try{s.texStorage2D(...arguments)}catch(U){be("WebGLState:",U)}}function A(){try{s.texStorage3D(...arguments)}catch(U){be("WebGLState:",U)}}function E(){try{s.texImage2D(...arguments)}catch(U){be("WebGLState:",U)}}function B(){try{s.texImage3D(...arguments)}catch(U){be("WebGLState:",U)}}function lt(U){return u[U]!==void 0?u[U]:s.getParameter(U)}function it(U,rt){u[U]!==rt&&(s.pixelStorei(U,rt),u[U]=rt)}function yt(U){X.equals(U)===!1&&(s.scissor(U.x,U.y,U.z,U.w),X.copy(U))}function bt(U){ot.equals(U)===!1&&(s.viewport(U.x,U.y,U.z,U.w),ot.copy(U))}function j(U,rt){let Q=c.get(rt);Q===void 0&&(Q=new WeakMap,c.set(rt,Q));let Et=Q.get(U);Et===void 0&&(Et=s.getUniformBlockIndex(rt,U.name),s.uniformBlockBinding(rt,Et,Et),Q.set(U,Et))}function st(U,rt,Q){const ut=c.get(rt).get(U);l[ut]!==Q&&(s.bindBufferBase(s.UNIFORM_BUFFER,ut,Q),l[ut]=Q)}function wt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},u={},K=null,et={},d={},l={},f=new WeakMap,_=[],g=null,m=!1,p=null,v=null,x=null,M=null,w=null,S=null,y=null,b=new Ft(0,0,0),T=0,C=!1,L=null,D=null,O=null,P=null,I=null,X.set(0,0,s.canvas.width,s.canvas.height),ot.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:nt,disable:Mt,bindFramebuffer:It,drawBuffers:Tt,useProgram:Yt,setBlending:xt,setMaterial:pt,setFlipSided:Rt,setCullFace:ft,setLineWidth:Ot,setPolygonOffset:mt,setScissorTest:Bt,activeTexture:Xt,bindTexture:ee,unbindTexture:z,compressedTexImage2D:xe,compressedTexImage3D:Jt,texImage2D:E,texImage3D:B,pixelStorei:it,getParameter:lt,updateUBOMapping:j,uniformBlockBinding:st,texStorage2D:V,texStorage3D:A,texSubImage2D:fe,texSubImage3D:At,compressedTexSubImage2D:me,compressedTexSubImage3D:ht,scissor:yt,viewport:bt,reset:wt}}function pS(s,t,e,n,i,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ct,h=new WeakMap,u=new Set;let d;const f=new WeakMap,_=new Set,g=new FinalizationRegistry(A=>_.delete(A));let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(A,E){return m?new OffscreenCanvas(A,E):ia("canvas")}function v(A,E,B){let lt=1;const it=V(A);if((it.width>B||it.height>B)&&(lt=B/Math.max(it.width,it.height)),lt<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const yt=Math.floor(lt*it.width),bt=Math.floor(lt*it.height);d===void 0&&(d=p(yt,bt));const j=E?p(yt,bt):d;return j.width=yt,j.height=bt,j.getContext("2d").drawImage(A,0,0,yt,bt),ie("WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+yt+"x"+bt+")."),j}else return"data"in A&&ie("WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),A;return A}function x(A){return A.generateMipmaps}function M(A){s.generateMipmap(A)}function w(A){return A.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?s.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function S(A,E,B,lt,it,yt=!1){if(A!==null){if(s[A]!==void 0)return s[A];ie("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let bt;lt&&(bt=t.get("EXT_texture_norm16"),bt||ie("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=E;if(E===s.RED&&(B===s.FLOAT&&(j=s.R32F),B===s.HALF_FLOAT&&(j=s.R16F),B===s.UNSIGNED_BYTE&&(j=s.R8),B===s.UNSIGNED_SHORT&&bt&&(j=bt.R16_EXT),B===s.SHORT&&bt&&(j=bt.R16_SNORM_EXT)),E===s.RED_INTEGER&&(B===s.UNSIGNED_BYTE&&(j=s.R8UI),B===s.UNSIGNED_SHORT&&(j=s.R16UI),B===s.UNSIGNED_INT&&(j=s.R32UI),B===s.BYTE&&(j=s.R8I),B===s.SHORT&&(j=s.R16I),B===s.INT&&(j=s.R32I)),E===s.RG&&(B===s.FLOAT&&(j=s.RG32F),B===s.HALF_FLOAT&&(j=s.RG16F),B===s.UNSIGNED_BYTE&&(j=s.RG8),B===s.UNSIGNED_SHORT&&bt&&(j=bt.RG16_EXT),B===s.SHORT&&bt&&(j=bt.RG16_SNORM_EXT)),E===s.RG_INTEGER&&(B===s.UNSIGNED_BYTE&&(j=s.RG8UI),B===s.UNSIGNED_SHORT&&(j=s.RG16UI),B===s.UNSIGNED_INT&&(j=s.RG32UI),B===s.BYTE&&(j=s.RG8I),B===s.SHORT&&(j=s.RG16I),B===s.INT&&(j=s.RG32I)),E===s.RGB_INTEGER&&(B===s.UNSIGNED_BYTE&&(j=s.RGB8UI),B===s.UNSIGNED_SHORT&&(j=s.RGB16UI),B===s.UNSIGNED_INT&&(j=s.RGB32UI),B===s.BYTE&&(j=s.RGB8I),B===s.SHORT&&(j=s.RGB16I),B===s.INT&&(j=s.RGB32I)),E===s.RGBA_INTEGER&&(B===s.UNSIGNED_BYTE&&(j=s.RGBA8UI),B===s.UNSIGNED_SHORT&&(j=s.RGBA16UI),B===s.UNSIGNED_INT&&(j=s.RGBA32UI),B===s.BYTE&&(j=s.RGBA8I),B===s.SHORT&&(j=s.RGBA16I),B===s.INT&&(j=s.RGBA32I)),E===s.RGB&&(B===s.UNSIGNED_SHORT&&bt&&(j=bt.RGB16_EXT),B===s.SHORT&&bt&&(j=bt.RGB16_SNORM_EXT),B===s.UNSIGNED_INT_5_9_9_9_REV&&(j=s.RGB9_E5),B===s.UNSIGNED_INT_10F_11F_11F_REV&&(j=s.R11F_G11F_B10F)),E===s.RGBA){const st=yt?Rl:Me.getTransfer(it);B===s.FLOAT&&(j=s.RGBA32F),B===s.HALF_FLOAT&&(j=s.RGBA16F),B===s.UNSIGNED_BYTE&&(j=st===Pe?s.SRGB8_ALPHA8:s.RGBA8),B===s.UNSIGNED_SHORT&&bt&&(j=bt.RGBA16_EXT),B===s.SHORT&&bt&&(j=bt.RGBA16_SNORM_EXT),B===s.UNSIGNED_SHORT_4_4_4_4&&(j=s.RGBA4),B===s.UNSIGNED_SHORT_5_5_5_1&&(j=s.RGB5_A1)}return(j===s.R16F||j===s.R32F||j===s.RG16F||j===s.RG32F||j===s.RGBA16F||j===s.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function y(A,E){let B;return A?E===null||E===ki||E===jr?B=s.DEPTH24_STENCIL8:E===Ei?B=s.DEPTH32F_STENCIL8:E===ta&&(B=s.DEPTH24_STENCIL8,ie("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===ki||E===jr?B=s.DEPTH_COMPONENT24:E===Ei?B=s.DEPTH_COMPONENT32F:E===ta&&(B=s.DEPTH_COMPONENT16),B}function b(A,E){return x(A)===!0||A.isFramebufferTexture&&A.minFilter!==Mn&&A.minFilter!==mn?Math.log2(Math.max(E.width,E.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?E.mipmaps.length:1}function T(A){const E=new WeakRef(A);n.get(A).__ref=E,_.add(E),g.register(A,E,E)}function C(A){const E=n.get(A).__ref;E!==void 0&&(_.delete(E),g.unregister(E))}function L(A){O(A.target)}function D(A){P(A.target)}function O(A){A.removeEventListener("dispose",L),C(A),F(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&u.delete(A)}function P(A){A.removeEventListener("dispose",D),C(A),tt(A)}function I(){for(const A of _){const E=A.deref();E!==void 0&&(E.isRenderTarget===!0?P(E):O(E))}_.clear(),u.clear()}function F(A){const E=n.get(A);if(E.__webglInit===void 0)return;const B=A.source,lt=f.get(B);if(lt){const it=lt[E.__cacheKey];it.usedTimes--,it.usedTimes===0&&G(A),Object.keys(lt).length===0&&f.delete(B)}n.remove(A)}function G(A){const E=n.get(A);s.deleteTexture(E.__webglTexture);const B=A.source,lt=f.get(B);delete lt[E.__cacheKey],o.memory.textures--}function tt(A){const E=n.get(A);E.__depthDisposeCallback&&E.__depthDisposeCallback();const B=A.depthTexture;if(B&&B.renderTarget===A&&O(B),A.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(E.__webglFramebuffer[it]))for(let yt=0;yt<E.__webglFramebuffer[it].length;yt++)s.deleteFramebuffer(E.__webglFramebuffer[it][yt]);else s.deleteFramebuffer(E.__webglFramebuffer[it]);E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer[it])}else{if(Array.isArray(E.__webglFramebuffer))for(let it=0;it<E.__webglFramebuffer.length;it++)s.deleteFramebuffer(E.__webglFramebuffer[it]);else s.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&s.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let it=0;it<E.__webglColorRenderbuffer.length;it++)E.__webglColorRenderbuffer[it]&&s.deleteRenderbuffer(E.__webglColorRenderbuffer[it]);E.__webglDepthRenderbuffer&&s.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const lt=A.textures;for(let it=0,yt=lt.length;it<yt;it++){const bt=n.get(lt[it]);bt.__webglTexture&&(s.deleteTexture(bt.__webglTexture),o.memory.textures--),n.remove(lt[it])}n.remove(A)}let H=0;function K(){H=0}function et(){return H}function Z(A){H=A}function St(){const A=H;return A>=i.maxTextures&&ie("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+i.maxTextures),H+=1,A}function X(A){const E=[];return E.push(A.wrapS),E.push(A.wrapT),E.push(A.wrapR||0),E.push(A.magFilter),E.push(A.minFilter),E.push(A.anisotropy),E.push(A.internalFormat),E.push(A.format),E.push(A.type),E.push(A.generateMipmaps),E.push(A.mipmapsAutoUpdate),E.push(A.premultiplyAlpha),E.push(A.flipY),E.push(A.unpackAlignment),E.push(A.colorSpace),E.join()}function ot(A,E){const B=n.get(A);if(A.isVideoTexture&&me(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&B.__version!==A.version){const lt=A.image;if(lt===null)ie("WebGLRenderer: Texture marked for update but no image data found.");else if(lt.complete===!1)ie("WebGLRenderer: Texture marked for update but image is incomplete");else{pt(B,A,E);return}}else A.isExternalTexture&&(B.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,B.__webglTexture,s.TEXTURE0+E)}function W(A,E){const B=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&B.__version!==A.version){pt(B,A,E);return}else A.isExternalTexture&&(B.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,B.__webglTexture,s.TEXTURE0+E)}function at(A,E){const B=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&B.__version!==A.version){pt(B,A,E);return}e.bindTexture(s.TEXTURE_3D,B.__webglTexture,s.TEXTURE0+E)}function nt(A,E){const B=n.get(A);if(A.version>0&&B.__version!==A.version){Rt(B,A,E);return}e.bindTexture(s.TEXTURE_CUBE_MAP,B.__webglTexture,s.TEXTURE0+E)}const Mt={[dh]:s.REPEAT,[is]:s.CLAMP_TO_EDGE,[ph]:s.MIRRORED_REPEAT},It={[Mn]:s.NEAREST,[kg]:s.NEAREST_MIPMAP_NEAREST,[Ta]:s.NEAREST_MIPMAP_LINEAR,[mn]:s.LINEAR,[cc]:s.LINEAR_MIPMAP_NEAREST,[ss]:s.LINEAR_MIPMAP_LINEAR},Tt={[Wg]:s.NEVER,[um]:s.ALWAYS,[Xg]:s.LESS,[cm]:s.LEQUAL,[Yg]:s.EQUAL,[hm]:s.GEQUAL,[qg]:s.GREATER,[Zg]:s.NOTEQUAL};function Yt(A,E){if(E.type===Ei&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===mn||E.magFilter===cc||E.magFilter===Ta||E.magFilter===ss||E.minFilter===mn||E.minFilter===cc||E.minFilter===Ta||E.minFilter===ss)&&ie("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(A,s.TEXTURE_WRAP_S,Mt[E.wrapS]),s.texParameteri(A,s.TEXTURE_WRAP_T,Mt[E.wrapT]),(A===s.TEXTURE_3D||A===s.TEXTURE_2D_ARRAY)&&s.texParameteri(A,s.TEXTURE_WRAP_R,Mt[E.wrapR]),s.texParameteri(A,s.TEXTURE_MAG_FILTER,It[E.magFilter]),s.texParameteri(A,s.TEXTURE_MIN_FILTER,It[E.minFilter]),E.compareFunction&&(s.texParameteri(A,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(A,s.TEXTURE_COMPARE_FUNC,Tt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Mn||E.minFilter!==Ta&&E.minFilter!==ss||E.type===Ei&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){const B=t.get("EXT_texture_filter_anisotropic");s.texParameterf(A,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,i.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function Kt(A,E){let B=!1;A.__webglInit===void 0&&(A.__webglInit=!0,E.addEventListener("dispose",L),T(E));const lt=E.source;let it=f.get(lt);it===void 0&&(it={},f.set(lt,it));const yt=X(E);if(yt!==A.__cacheKey){it[yt]===void 0&&(it[yt]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,B=!0),it[yt].usedTimes++;const bt=it[A.__cacheKey];bt!==void 0&&(it[A.__cacheKey].usedTimes--,bt.usedTimes===0&&G(E)),A.__cacheKey=yt,A.__webglTexture=it[yt].texture}return B}function $(A,E,B){return Math.floor(Math.floor(A/B)/E)}function xt(A,E,B,lt){const yt=A.updateRanges;if(yt.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,E.width,E.height,B,lt,E.data);else{yt.sort((U,rt)=>U.start-rt.start);let bt=0;for(let U=1;U<yt.length;U++){const rt=yt[bt],Q=yt[U],Et=rt.start+rt.count,ut=$(Q.start,E.width,4),dt=$(rt.start,E.width,4);Q.start<=Et+1&&ut===dt&&$(Q.start+Q.count-1,E.width,4)===ut?rt.count=Math.max(rt.count,Q.start+Q.count-rt.start):(++bt,yt[bt]=Q)}yt.length=bt+1;const j=e.getParameter(s.UNPACK_ROW_LENGTH),st=e.getParameter(s.UNPACK_SKIP_PIXELS),wt=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,E.width);for(let U=0,rt=yt.length;U<rt;U++){const Q=yt[U],Et=Math.floor(Q.start/4),ut=Math.ceil(Q.count/4),dt=Et%E.width,Pt=Math.floor(Et/E.width),Qt=ut,gt=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,dt),e.pixelStorei(s.UNPACK_SKIP_ROWS,Pt),e.texSubImage2D(s.TEXTURE_2D,0,dt,Pt,Qt,gt,B,lt,E.data)}A.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,j),e.pixelStorei(s.UNPACK_SKIP_PIXELS,st),e.pixelStorei(s.UNPACK_SKIP_ROWS,wt)}}function pt(A,E,B){let lt=s.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(lt=s.TEXTURE_2D_ARRAY),E.isData3DTexture&&(lt=s.TEXTURE_3D);const it=Kt(A,E),yt=E.source;e.bindTexture(lt,A.__webglTexture,s.TEXTURE0+B);const bt=n.get(yt);if(yt.version!==bt.__version||it===!0){if(e.activeTexture(s.TEXTURE0+B),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){const gt=Me.getPrimaries(Me.workingColorSpace),zt=E.colorSpace===Ts?null:Me.getPrimaries(E.colorSpace),re=E.colorSpace===Ts||gt===zt?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,re)}e.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment);let st=v(E.image,!1,i.maxTextureSize);st=ht(E,st);const wt=r.convert(E.format,E.colorSpace),U=r.convert(E.type);let rt=S(E.internalFormat,wt,U,E.normalized,E.colorSpace,E.isVideoTexture);Yt(lt,E);let Q;const Et=E.mipmaps,ut=E.isVideoTexture!==!0,dt=bt.__version===void 0||it===!0,Pt=yt.dataReady,Qt=b(E,st);if(E.isDepthTexture)rt=y(E.format===As,E.type),dt&&(ut?e.texStorage2D(s.TEXTURE_2D,1,rt,st.width,st.height):e.texImage2D(s.TEXTURE_2D,0,rt,st.width,st.height,0,wt,U,null));else if(E.isDataTexture)if(Et.length>0){ut&&dt&&e.texStorage2D(s.TEXTURE_2D,Qt,rt,Et[0].width,Et[0].height);for(let gt=0,zt=Et.length;gt<zt;gt++)Q=Et[gt],ut?Pt&&e.texSubImage2D(s.TEXTURE_2D,gt,0,0,Q.width,Q.height,wt,U,Q.data):e.texImage2D(s.TEXTURE_2D,gt,rt,Q.width,Q.height,0,wt,U,Q.data);E.generateMipmaps=!1}else ut?(dt&&e.texStorage2D(s.TEXTURE_2D,Qt,rt,st.width,st.height),Pt&&xt(E,st,wt,U)):e.texImage2D(s.TEXTURE_2D,0,rt,st.width,st.height,0,wt,U,st.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){ut&&dt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Qt,rt,Et[0].width,Et[0].height,st.depth);for(let gt=0,zt=Et.length;gt<zt;gt++)if(Q=Et[gt],E.format!==Ti)if(wt!==null)if(ut){if(Pt)if(E.layerUpdates.size>0){const re=Ed(Q.width,Q.height,E.format,E.type);for(const Lt of E.layerUpdates){const de=Q.data.subarray(Lt*re/Q.data.BYTES_PER_ELEMENT,(Lt+1)*re/Q.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,gt,0,0,Lt,Q.width,Q.height,1,wt,de)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,gt,0,0,0,Q.width,Q.height,st.depth,wt,Q.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,gt,rt,Q.width,Q.height,st.depth,0,Q.data,0,0);else ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ut?Pt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,gt,0,0,0,Q.width,Q.height,st.depth,wt,U,Q.data):e.texImage3D(s.TEXTURE_2D_ARRAY,gt,rt,Q.width,Q.height,st.depth,0,wt,U,Q.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{ut&&dt&&e.texStorage2D(s.TEXTURE_2D,Qt,rt,Et[0].width,Et[0].height);for(let gt=0,zt=Et.length;gt<zt;gt++)Q=Et[gt],E.format!==Ti?wt!==null?ut?Pt&&e.compressedTexSubImage2D(s.TEXTURE_2D,gt,0,0,Q.width,Q.height,wt,Q.data):e.compressedTexImage2D(s.TEXTURE_2D,gt,rt,Q.width,Q.height,0,Q.data):ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ut?Pt&&e.texSubImage2D(s.TEXTURE_2D,gt,0,0,Q.width,Q.height,wt,U,Q.data):e.texImage2D(s.TEXTURE_2D,gt,rt,Q.width,Q.height,0,wt,U,Q.data)}else if(E.isDataArrayTexture)if(ut){if(dt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Qt,rt,st.width,st.height,st.depth),Pt)if(E.layerUpdates.size>0){const gt=Ed(st.width,st.height,E.format,E.type);for(const zt of E.layerUpdates){const re=st.data.subarray(zt*gt/st.data.BYTES_PER_ELEMENT,(zt+1)*gt/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,zt,st.width,st.height,1,wt,U,re)}E.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,wt,U,st.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,rt,st.width,st.height,st.depth,0,wt,U,st.data);else if(E.isData3DTexture)ut?(dt&&e.texStorage3D(s.TEXTURE_3D,Qt,rt,st.width,st.height,st.depth),Pt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,wt,U,st.data)):e.texImage3D(s.TEXTURE_3D,0,rt,st.width,st.height,st.depth,0,wt,U,st.data);else if(E.isFramebufferTexture){if(dt)if(ut)e.texStorage2D(s.TEXTURE_2D,Qt,rt,st.width,st.height);else{let gt=st.width,zt=st.height;for(let re=0;re<Qt;re++)e.texImage2D(s.TEXTURE_2D,re,rt,gt,zt,0,wt,U,null),gt>>=1,zt>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in s){const gt=s.canvas;if(gt.hasAttribute("layoutsubtree")||gt.setAttribute("layoutsubtree","true"),st.parentNode!==gt){gt.appendChild(st),u.add(E),gt.onpaint=zt=>{const re=zt.changedElements;for(const Lt of u)re.includes(Lt.image)&&(Lt.needsUpdate=!0)},gt.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,st);else{const re=s.RGBA,Lt=s.RGBA,de=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,re,Lt,de,st)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(Et.length>0){if(ut&&dt){const gt=V(Et[0]);e.texStorage2D(s.TEXTURE_2D,Qt,rt,gt.width,gt.height)}for(let gt=0,zt=Et.length;gt<zt;gt++)Q=Et[gt],ut?Pt&&e.texSubImage2D(s.TEXTURE_2D,gt,0,0,wt,U,Q):e.texImage2D(s.TEXTURE_2D,gt,rt,wt,U,Q);E.generateMipmaps=!1}else if(ut){if(dt){const gt=V(st);e.texStorage2D(s.TEXTURE_2D,Qt,rt,gt.width,gt.height)}Pt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,wt,U,st)}else e.texImage2D(s.TEXTURE_2D,0,rt,wt,U,st);x(E)&&E.mipmapsAutoUpdate===!0&&M(lt),bt.__version=yt.version,E.onUpdate&&E.onUpdate(E)}A.__version=E.version}function Rt(A,E,B){if(E.image.length!==6)return;const lt=Kt(A,E),it=E.source;e.bindTexture(s.TEXTURE_CUBE_MAP,A.__webglTexture,s.TEXTURE0+B);const yt=n.get(it);if(it.version!==yt.__version||lt===!0){e.activeTexture(s.TEXTURE0+B);const bt=Me.getPrimaries(Me.workingColorSpace),j=E.colorSpace===Ts?null:Me.getPrimaries(E.colorSpace),st=E.colorSpace===Ts||bt===j?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,st);const wt=E.isCompressedTexture||E.image[0].isCompressedTexture,U=E.image[0]&&E.image[0].isDataTexture,rt=[];for(let Lt=0;Lt<6;Lt++)!wt&&!U?rt[Lt]=v(E.image[Lt],!0,i.maxCubemapSize):rt[Lt]=U?E.image[Lt].image:E.image[Lt],rt[Lt]=ht(E,rt[Lt]);const Q=rt[0],Et=r.convert(E.format,E.colorSpace),ut=r.convert(E.type);let dt=S(E.internalFormat,Et,ut,E.normalized,E.colorSpace);const Pt=E.isVideoTexture!==!0,Qt=yt.__version===void 0||lt===!0,gt=it.dataReady;let zt=b(E,Q);Yt(s.TEXTURE_CUBE_MAP,E);let re;if(E.isDepthTexture){if(dt=y(E.format===As,E.type),Qt)if(Pt)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,dt,Q.width,Q.height);else for(let Lt=0;Lt<6;Lt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,dt,Q.width,Q.height,0,Et,ut,null)}else if(wt){Pt&&Qt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,zt,dt,Q.width,Q.height);for(let Lt=0;Lt<6;Lt++){re=rt[Lt].mipmaps;for(let de=0;de<re.length;de++){const Ee=re[de];E.format!==Ti?Et!==null?Pt?gt&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,de,0,0,Ee.width,Ee.height,Et,Ee.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,de,dt,Ee.width,Ee.height,0,Ee.data):ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Pt?gt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,de,0,0,Ee.width,Ee.height,Et,ut,Ee.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,de,dt,Ee.width,Ee.height,0,Et,ut,Ee.data)}}}else{if(re=E.mipmaps,Pt&&Qt){re.length>0&&zt++;const Lt=V(rt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,zt,dt,Lt.width,Lt.height)}for(let Lt=0;Lt<6;Lt++)if(U){Pt?gt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,0,0,rt[Lt].width,rt[Lt].height,Et,ut,rt[Lt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,dt,rt[Lt].width,rt[Lt].height,0,Et,ut,rt[Lt].data);for(let de=0;de<re.length;de++){const fn=re[de].image[Lt].image;Pt?gt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,de+1,0,0,fn.width,fn.height,Et,ut,fn.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,de+1,dt,fn.width,fn.height,0,Et,ut,fn.data)}}else{Pt?gt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,0,0,Et,ut,rt[Lt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,dt,Et,ut,rt[Lt]);for(let de=0;de<re.length;de++){const Ee=re[de];Pt?gt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,de+1,0,0,Et,ut,Ee.image[Lt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,de+1,dt,Et,ut,Ee.image[Lt])}}}x(E)&&E.mipmapsAutoUpdate===!0&&M(s.TEXTURE_CUBE_MAP),yt.__version=it.version,E.onUpdate&&E.onUpdate(E)}A.__version=E.version}function ft(A,E,B,lt,it,yt){const bt=r.convert(B.format,B.colorSpace),j=r.convert(B.type),st=S(B.internalFormat,bt,j,B.normalized,B.colorSpace),wt=n.get(E),U=n.get(B);if(U.__renderTarget=E,!wt.__hasExternalTextures){const rt=Math.max(1,E.width>>yt),Q=Math.max(1,E.height>>yt);it===s.TEXTURE_3D||it===s.TEXTURE_2D_ARRAY?e.texImage3D(it,yt,st,rt,Q,E.depth,0,bt,j,null):e.texImage2D(it,yt,st,rt,Q,0,bt,j,null)}e.bindFramebuffer(s.FRAMEBUFFER,A),At(E)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,lt,it,U.__webglTexture,0,fe(E)):(it===s.TEXTURE_2D||it>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,lt,it,U.__webglTexture,yt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Ot(A,E,B){if(s.bindRenderbuffer(s.RENDERBUFFER,A),E.depthBuffer){const lt=E.depthTexture,it=lt&&lt.isDepthTexture?lt.type:null,yt=y(E.stencilBuffer,it),bt=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;At(E)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,fe(E),yt,E.width,E.height):B?s.renderbufferStorageMultisample(s.RENDERBUFFER,fe(E),yt,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,yt,E.width,E.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,bt,s.RENDERBUFFER,A)}else{const lt=E.textures;for(let it=0;it<lt.length;it++){const yt=lt[it],bt=r.convert(yt.format,yt.colorSpace),j=r.convert(yt.type),st=S(yt.internalFormat,bt,j,yt.normalized,yt.colorSpace);At(E)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,fe(E),st,E.width,E.height):B?s.renderbufferStorageMultisample(s.RENDERBUFFER,fe(E),st,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,st,E.width,E.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function mt(A,E,B){const lt=E.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,A),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const it=n.get(E.depthTexture);it.__renderTarget=E;const yt=lt?E.depthTexture.image[0]:E.depthTexture.image;(!it.__webglTexture||yt.width!==E.width||yt.height!==E.height)&&(yt.width=E.width,yt.height=E.height,E.depthTexture.needsUpdate=!0),lt?nt(E.depthTexture,0):ot(E.depthTexture,0);const bt=it.__webglTexture,j=fe(E),st=lt?s.TEXTURE_CUBE_MAP_POSITIVE_X+B:s.TEXTURE_2D,wt=E.depthTexture.format===As?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(E.depthTexture.format===Ns)At(E)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,wt,st,bt,0,j):s.framebufferTexture2D(s.FRAMEBUFFER,wt,st,bt,0);else if(E.depthTexture.format===As)At(E)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,wt,st,bt,0,j):s.framebufferTexture2D(s.FRAMEBUFFER,wt,st,bt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Bt(A){const E=n.get(A),B=A.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==A.depthTexture){const lt=A.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),lt){const it=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,lt.removeEventListener("dispose",it)};lt.addEventListener("dispose",it),E.__depthDisposeCallback=it}E.__boundDepthTexture=lt}if(A.depthTexture&&!E.__autoAllocateDepthBuffer)if(B)for(let lt=0;lt<6;lt++)mt(E.__webglFramebuffer[lt],A,lt);else A.texture.mipmaps.length>0?mt(E.__webglFramebuffer[0],A,0):mt(E.__webglFramebuffer,A,0);else if(B){E.__webglDepthbuffer=[];for(let lt=0;lt<6;lt++)if(e.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[lt]),E.__webglDepthbuffer[lt]===void 0)E.__webglDepthbuffer[lt]=s.createRenderbuffer(),Ot(E.__webglDepthbuffer[lt],A,!1);else{const it=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,yt=E.__webglDepthbuffer[lt];s.bindRenderbuffer(s.RENDERBUFFER,yt),s.framebufferRenderbuffer(s.FRAMEBUFFER,it,s.RENDERBUFFER,yt)}}else if(A.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=s.createRenderbuffer(),Ot(E.__webglDepthbuffer,A,!1);else{const it=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,yt=E.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,yt),s.framebufferRenderbuffer(s.FRAMEBUFFER,it,s.RENDERBUFFER,yt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Xt(A,E,B){const lt=n.get(A);E!==void 0&&ft(lt.__webglFramebuffer,A,A.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),B!==void 0&&Bt(A)}function ee(A){const E=A.texture,B=n.get(A),lt=n.get(E);A.addEventListener("dispose",D),T(A);const it=A.textures,yt=A.isWebGLCubeRenderTarget===!0,bt=it.length>1;if(bt||(lt.__webglTexture===void 0&&(lt.__webglTexture=s.createTexture()),lt.__version=E.version,o.memory.textures++),yt){B.__webglFramebuffer=[];for(let j=0;j<6;j++)if(E.mipmaps.length>0){B.__webglFramebuffer[j]=[];for(let st=0;st<E.mipmaps.length;st++)B.__webglFramebuffer[j][st]=s.createFramebuffer()}else B.__webglFramebuffer[j]=s.createFramebuffer()}else{if(E.mipmaps.length>0){B.__webglFramebuffer=[];for(let j=0;j<E.mipmaps.length;j++)B.__webglFramebuffer[j]=s.createFramebuffer()}else B.__webglFramebuffer=s.createFramebuffer();if(bt)for(let j=0,st=it.length;j<st;j++){const wt=n.get(it[j]);wt.__webglTexture===void 0&&(wt.__webglTexture=s.createTexture(),o.memory.textures++)}if(A.samples>0&&At(A)===!1){B.__webglMultisampledFramebuffer=s.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let j=0;j<it.length;j++){const st=it[j];B.__webglColorRenderbuffer[j]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,B.__webglColorRenderbuffer[j]);const wt=r.convert(st.format,st.colorSpace),U=r.convert(st.type),rt=S(st.internalFormat,wt,U,st.normalized,st.colorSpace,A.isXRRenderTarget===!0),Q=fe(A);s.renderbufferStorageMultisample(s.RENDERBUFFER,Q,rt,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+j,s.RENDERBUFFER,B.__webglColorRenderbuffer[j])}s.bindRenderbuffer(s.RENDERBUFFER,null),A.depthBuffer&&(B.__webglDepthRenderbuffer=s.createRenderbuffer(),Ot(B.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(yt){e.bindTexture(s.TEXTURE_CUBE_MAP,lt.__webglTexture),Yt(s.TEXTURE_CUBE_MAP,E);for(let j=0;j<6;j++)if(E.mipmaps.length>0)for(let st=0;st<E.mipmaps.length;st++)ft(B.__webglFramebuffer[j][st],A,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+j,st);else ft(B.__webglFramebuffer[j],A,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);x(E)?M(s.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}else if(bt){for(let j=0,st=it.length;j<st;j++){const wt=it[j],U=n.get(wt);let rt=s.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(rt=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(rt,U.__webglTexture),Yt(rt,wt),ft(B.__webglFramebuffer,A,wt,s.COLOR_ATTACHMENT0+j,rt,0),x(wt)&&M(rt)}e.unbindTexture()}else{let j=s.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(j=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(j,lt.__webglTexture),Yt(j,E),E.mipmaps.length>0)for(let st=0;st<E.mipmaps.length;st++)ft(B.__webglFramebuffer[st],A,E,s.COLOR_ATTACHMENT0,j,st);else ft(B.__webglFramebuffer,A,E,s.COLOR_ATTACHMENT0,j,0);x(E)?M(j):E.mipmaps.length>0&&s.texParameteri(j,s.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}A.depthBuffer&&Bt(A)}function z(A){const E=A.textures;for(let B=0,lt=E.length;B<lt;B++){const it=E[B];if(x(it)&&it.mipmapsAutoUpdate===!0){const yt=w(A),bt=n.get(it).__webglTexture;e.bindTexture(yt,bt),M(yt),e.unbindTexture()}}}const xe=[];function Jt(A){if(A.samples>0){if(At(A)===!1){const E=A.textures,B=A.width,lt=A.height;let it=s.COLOR_BUFFER_BIT;const yt=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,bt=n.get(A),j=E.length>1;if(j)for(let wt=0;wt<E.length;wt++)e.bindFramebuffer(s.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+wt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,bt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+wt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,bt.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,bt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let wt=0;wt<E.length;wt++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(it|=s.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(it|=s.STENCIL_BUFFER_BIT)),j){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,bt.__webglColorRenderbuffer[wt]);const U=n.get(E[wt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,U,0)}s.blitFramebuffer(0,0,B,lt,0,0,B,lt,it,s.NEAREST),l===!0&&(xe.length=0,xe.push(s.COLOR_ATTACHMENT0+wt),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&xe.push(yt),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,xe))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),j)for(let wt=0;wt<E.length;wt++){e.bindFramebuffer(s.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+wt,s.RENDERBUFFER,bt.__webglColorRenderbuffer[wt]);const U=n.get(E[wt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,bt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+wt,s.TEXTURE_2D,U,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,bt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){const E=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[E])}}}function fe(A){return Math.min(i.maxSamples,A.samples)}function At(A){const E=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function me(A){const E=o.render.frame;h.get(A)!==E&&(h.set(A,E),A.update())}function ht(A,E){const B=A.colorSpace,lt=A.format,it=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||B!==Al&&B!==Ts&&(Me.getTransfer(B)===Pe?(lt!==Ti||it!==ti)&&ie("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):be("WebGLTextures: Unsupported texture color space:",B)),E}function V(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=St,this.resetTextureUnits=K,this.getTextureUnits=et,this.setTextureUnits=Z,this.setTexture2D=ot,this.setTexture2DArray=W,this.setTexture3D=at,this.setTextureCube=nt,this.rebindTextures=Xt,this.setupRenderTarget=ee,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=Jt,this.setupDepthRenderbuffer=Bt,this.setupFrameBufferTexture=ft,this.useMultisampledRTT=At,this.dispose=I}function mS(s,t){function e(n,i=Ts){let r;const o=Me.getTransfer(i);if(n===ti)return s.UNSIGNED_BYTE;if(n===wu)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Eu)return s.UNSIGNED_SHORT_5_5_5_1;if(n===rm)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===om)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===im)return s.BYTE;if(n===sm)return s.SHORT;if(n===ta)return s.UNSIGNED_SHORT;if(n===bu)return s.INT;if(n===ki)return s.UNSIGNED_INT;if(n===Ei)return s.FLOAT;if(n===gi)return s.HALF_FLOAT;if(n===am)return s.ALPHA;if(n===lm)return s.RGB;if(n===Ti)return s.RGBA;if(n===Ns)return s.DEPTH_COMPONENT;if(n===As)return s.DEPTH_STENCIL;if(n===Tu)return s.RED;if(n===Au)return s.RED_INTEGER;if(n===ur)return s.RG;if(n===Ru)return s.RG_INTEGER;if(n===Cu)return s.RGBA_INTEGER;if(n===dl||n===pl||n===ml||n===gl)if(o===Pe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===dl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===pl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ml)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===gl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===dl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===pl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ml)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===gl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===mh||n===gh||n===_h||n===vh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===mh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===gh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===_h)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===vh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===xh||n===yh||n===Mh||n===Sh||n===bh||n===El||n===wh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===xh||n===yh)return o===Pe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Mh)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Sh)return r.COMPRESSED_R11_EAC;if(n===bh)return r.COMPRESSED_SIGNED_R11_EAC;if(n===El)return r.COMPRESSED_RG11_EAC;if(n===wh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Eh||n===Th||n===Ah||n===Rh||n===Ch||n===Ph||n===Lh||n===Dh||n===Ih||n===Nh||n===Uh||n===Oh||n===Fh||n===zh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Eh)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Th)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ah)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Rh)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ch)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ph)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Lh)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Dh)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ih)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Nh)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Uh)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Oh)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Fh)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===zh)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Bh||n===kh||n===Gh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Bh)return o===Pe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===kh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Gh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Vh||n===Hh||n===Tl||n===Wh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Vh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Hh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Tl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Wh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===jr?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}const gS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,_S=`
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

}`;class vS{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new Em(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new cn({vertexShader:gS,fragmentShader:_S,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new jt(new Vi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class xS extends Bs{constructor(t,e){super();const n=this;let i=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,_=null;const g=typeof XRWebGLBinding<"u",m=new vS,p={},v=e.getContextAttributes();let x=null,M=null;const w=[],S=[],y=new ct;let b=null,T=null;const C=new jn;C.viewport=new ke;const L=new jn;L.viewport=new ke;const D=[C,L],O=new Pv;let P=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let ot=w[X];return ot===void 0&&(ot=new gc,w[X]=ot),ot.getTargetRaySpace()},this.getControllerGrip=function(X){let ot=w[X];return ot===void 0&&(ot=new gc,w[X]=ot),ot.getGripSpace()},this.getHand=function(X){let ot=w[X];return ot===void 0&&(ot=new gc,w[X]=ot),ot.getHandSpace()};function F(X){const ot=S.indexOf(X.inputSource);if(ot===-1)return;const W=w[ot];W!==void 0&&(W.update(X.inputSource,X.frame,c||o),W.dispatchEvent({type:X.type,data:X.inputSource}))}function G(){i.removeEventListener("select",F),i.removeEventListener("selectstart",F),i.removeEventListener("selectend",F),i.removeEventListener("squeeze",F),i.removeEventListener("squeezestart",F),i.removeEventListener("squeezeend",F),i.removeEventListener("end",G),i.removeEventListener("inputsourceschange",tt);for(let X=0;X<w.length;X++){const ot=S[X];ot!==null&&(S[X]=null,w[X].disconnect(ot))}P=null,I=null,m.reset();for(const X in p)delete p[X];if(t.setRenderTarget(x),f=null,d=null,u=null,i=null,M=null,St.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(y.width,y.height,!1),T!==null){const X=T.camera;X.fov=T.fov,X.zoom=T.zoom,X.updateProjectionMatrix(),T=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&ie("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,n.isPresenting===!0&&ie("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&g&&(u=new XRWebGLBinding(i,e)),u},this.getFrame=function(){return _},this.getSession=function(){return i},this.setSession=async function(X){if(i=X,i!==null){if(x=t.getRenderTarget(),i.addEventListener("select",F),i.addEventListener("selectstart",F),i.addEventListener("selectend",F),i.addEventListener("squeeze",F),i.addEventListener("squeezestart",F),i.addEventListener("squeezeend",F),i.addEventListener("end",G),i.addEventListener("inputsourceschange",tt),v.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(y),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let W=null,at=null,nt=null;v.depth&&(nt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,W=v.stencil?As:Ns,at=v.stencil?jr:ki);const Mt={colorFormat:e.RGBA8,depthFormat:nt,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Mt),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new mi(d.textureWidth,d.textureHeight,{format:Ti,type:ti,depthTexture:new to(d.textureWidth,d.textureHeight,at,void 0,void 0,void 0,void 0,void 0,void 0,W),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const W={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,e,W),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new mi(f.framebufferWidth,f.framebufferHeight,{format:Ti,type:ti,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),St.setContext(i),St.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function tt(X){for(let ot=0;ot<X.removed.length;ot++){const W=X.removed[ot],at=S.indexOf(W);at>=0&&(S[at]=null,w[at].disconnect(W))}for(let ot=0;ot<X.added.length;ot++){const W=X.added[ot];let at=S.indexOf(W);if(at===-1){for(let Mt=0;Mt<w.length;Mt++)if(Mt>=S.length){S.push(W),at=Mt;break}else if(S[Mt]===null){S[Mt]=W,at=Mt;break}if(at===-1)break}const nt=w[at];nt&&nt.connect(W)}}function H(X,ot){ot===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(ot.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(i===null)return;let ot=X.near,W=X.far;m.texture!==null&&(m.depthNear>0&&(ot=m.depthNear),m.depthFar>0&&(W=m.depthFar)),O.near=L.near=C.near=ot,O.far=L.far=C.far=W,(P!==O.near||I!==O.far)&&(i.updateRenderState({depthNear:O.near,depthFar:O.far}),P=O.near,I=O.far),O.layers.mask=X.layers.mask|6,C.layers.mask=O.layers.mask&-5,L.layers.mask=O.layers.mask&-3;const at=X.parent,nt=O.cameras;H(O,at);for(let Mt=0;Mt<nt.length;Mt++)H(nt[Mt],at);O.projectionMatrix.copy(C.projectionMatrix),O.projectionMatrixInverse.copy(C.projectionMatrixInverse),T===null&&X.isPerspectiveCamera&&(T={camera:X,fov:X.fov,zoom:X.zoom}),K(X,O,at)};function K(X,ot,W){W===null?X.matrix.copy(ot.matrixWorld):(X.matrix.copy(W.matrixWorld),X.matrix.invert(),X.matrix.multiply(ot.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(ot.projectionMatrix),X.projectionMatrixInverse.copy(ot.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=sa*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(X){l=X,d!==null&&(d.fixedFoveation=X),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=X)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(O)},this.getCameraTexture=function(X){return p[X]};let et=null;function Z(X,ot){if(h=ot.getViewerPose(c||o),_=ot,h!==null){const W=h.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let at=!1;W.length!==O.cameras.length&&(O.cameras.length=0,at=!0);for(let Tt=0;Tt<W.length;Tt++){const Yt=W[Tt];let Kt=null;if(f!==null)Kt=f.getViewport(Yt);else{const xt=u.getViewSubImage(d,Yt);Kt=xt.viewport,Tt===0&&(t.setRenderTargetTextures(M,xt.colorTexture,xt.depthStencilTexture),t.setRenderTarget(M))}let $=D[Tt];$===void 0&&($=new jn,$.layers.enable(Tt),$.viewport=new ke,D[Tt]=$),$.matrix.fromArray(Yt.transform.matrix),$.matrix.decompose($.position,$.quaternion,$.scale),$.projectionMatrix.fromArray(Yt.projectionMatrix),$.projectionMatrixInverse.copy($.projectionMatrix).invert(),$.viewport.set(Kt.x,Kt.y,Kt.width,Kt.height),Tt===0&&(O.matrix.copy($.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),at===!0&&O.cameras.push($)}const nt=i.enabledFeatures;if(nt&&nt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&g){u=n.getBinding();const Tt=u.getDepthInformation(W[0]);Tt&&Tt.isValid&&Tt.texture&&m.init(Tt,i.renderState)}if(nt&&nt.includes("camera-access")&&g){t.state.unbindTexture(),u=n.getBinding();for(let Tt=0;Tt<W.length;Tt++){const Yt=W[Tt].camera;if(Yt){let Kt=p[Yt];Kt||(Kt=new Em,p[Yt]=Kt);const $=u.getCameraImage(Yt);Kt.sourceTexture=$}}}}for(let W=0;W<w.length;W++){const at=S[W],nt=w[W];at!==null&&nt!==void 0&&nt.update(at,ot,c||o)}et&&et(X,ot),ot.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ot}),_=null}const St=new Bm;St.setAnimationLoop(Z),this.setAnimationLoop=function(X){et=X},this.dispose=function(){}}}const yS=new we,Km=new oe;Km.set(-1,0,0,0,1,0,0,0,1);function MS(s,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Om(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,v,x,M){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,M)):p.isMeshMatcapMaterial?(r(m,p),_(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),g(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,v,x):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Sn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Sn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const v=t.get(p),x=v.envMap,M=v.envMapRotation;x&&(m.envMap.value=x,m.envMapRotation.value.setFromMatrix4(yS.makeRotationFromEuler(M)).transpose(),x.isCubeTexture&&x.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Km),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,v,x){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=x*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,v){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Sn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,p){p.matcap&&(m.matcap.value=p.matcap)}function g(m,p){const v=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function SS(s,t,e,n){let i={},r={};function o(v,x){const M=x.program;n.uniformBlockBinding(v,M,i[v.id])}function a(v,x){let M=i[v.id];M===void 0&&(_(v),M=l(v),i[v.id]=M,v.addEventListener("dispose",m));const w=x.program;n.updateUBOMapping(v,w);const S=t.render.frame;r[v.id]!==S&&(c(v),r[v.id]=S)}function l(v){const x=s.createBuffer(),M=v.__size,w=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,x),s.bufferData(s.UNIFORM_BUFFER,M,w),s.bindBuffer(s.UNIFORM_BUFFER,null),x}function c(v){const x=i[v.id],M=v.uniforms,w=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,x);for(let S=0,y=M.length;S<y;S++){const b=M[S];if(Array.isArray(b))for(let T=0,C=b.length;T<C;T++)h(b[T],S,T,w);else h(b,S,0,w)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(v,x,M,w){if(d(v,x,M,w)===!0){const S=v.__offset,y=v.value;if(Array.isArray(y)){let b=0;for(let T=0;T<y.length;T++){const C=y[T],L=g(C,!0);u(C,v.__data,b),b+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else u(y,v.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,S,v.__data)}}function u(v,x,M){typeof v=="number"||typeof v=="boolean"?x[M]=v:v.isMatrix3?(x[M]=v.elements[0],x[M+1]=v.elements[1],x[M+2]=v.elements[2],x[M+3]=0,x[M+4]=v.elements[3],x[M+5]=v.elements[4],x[M+6]=v.elements[5],x[M+7]=0,x[M+8]=v.elements[6],x[M+9]=v.elements[7],x[M+10]=v.elements[8],x[M+11]=0):ArrayBuffer.isView(v)?x.set(v.subarray(0,x.length-M),M):v.toArray(x,M)}function d(v,x,M,w){const S=v.value,y=x+"_"+M;if(Array.isArray(S)){w[y]===void 0&&(w[y]=[]);const b=w[y];let T=!1;for(let C=0;C<S.length;C++)f(S[C],b,C)===!0&&(T=!0);return T}return f(S,w,y)}function f(v,x,M){if(x[M]===void 0)return typeof v=="number"||typeof v=="boolean"?x[M]=v:ArrayBuffer.isView(v)?x[M]=v.slice():x[M]=v.clone(),!0;{const w=x[M];if(typeof v=="number"||typeof v=="boolean"){if(w!==v)return x[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(w.equals(v)===!1)return w.copy(v),!0}}return!1}function _(v){const x=v.uniforms;let M=0;const w=16;for(let y=0,b=x.length;y<b;y++){const T=Array.isArray(x[y])?x[y]:[x[y]];for(let C=0,L=T.length;C<L;C++){const D=T[C],O=Array.isArray(D.value)?D.value:[D.value],P=Array.isArray(x[y])||Array.isArray(D.value);let I=M;for(let G=0,tt=O.length;G<tt;G++){const H=O[G],K=g(H,P),et=M%w,Z=et%K.boundary,St=et+Z;M+=Z,St!==0&&w-St<K.storage&&(M+=w-St),G===0&&(I=M),M+=K.storage}const F=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new F((M-I)/Float32Array.BYTES_PER_ELEMENT),D.__offset=I}}const S=M%w;return S>0&&(M+=w-S),v.__size=M,v.__cache={},this}function g(v,x){const M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=16,M.storage=48):v.isMatrix4?(M.boundary=16,M.storage=64):v.isTexture?ie("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):ie("WebGLRenderer: Unsupported uniform value type.",v),x===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(v){const x=v.target;x.removeEventListener("dispose",m),s.deleteBuffer(i[x.id]),delete i[x.id],delete r[x.id]}function p(){for(const v in i)s.deleteBuffer(i[v]);i={},r={}}return{bind:o,update:a,dispose:p}}const bS=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Ni=null;function wS(){return Ni===null&&(Ni=new Jl(bS,16,16,ur,gi),Ni.name="DFG_LUT",Ni.minFilter=mn,Ni.magFilter=mn,Ni.wrapS=is,Ni.wrapT=is,Ni.generateMipmaps=!1,Ni.needsUpdate=!0),Ni}class ES{constructor(t={}){const{canvas:e=$g(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=ti}=t;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=o;const g=f,m=new Set([Cu,Ru,Au]),p=new Set([ti,ki,ta,jr,wu,Eu]),v=new Uint32Array(4),x=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]};let w=null,S=null;const y=[],b=[];let T=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=os,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const C=this;let L=!1,D=null,O=null,P=null,I=null;this._outputColorSpace=kn;let F=0,G=0,tt=null,H=-1,K=null;const et=new ke,Z=new ke;let St=null;const X=new Ft(0);let ot=0,W=e.width,at=e.height,nt=1,Mt=null,It=null;const Tt=new ke(0,0,W,at),Yt=new ke(0,0,W,at);let Kt=!1;const $=new ra,xt=new Fu;let pt=!1,Rt=!1;const ft=new we,Ot=new N,mt=new ke,Bt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Xt=!1;function ee(){return tt===null?nt:1}let z=n;function xe(R,k){return e.getContext(R,k)}let Jt,fe,At,me,ht,V,A,E,B,lt,it,yt,bt,j,st,wt,U,rt,Q,Et,ut,dt,Pt;try{const R={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Mu}`),e.addEventListener("webglcontextlost",zt,!1),e.addEventListener("webglcontextrestored",re,!1),e.addEventListener("webglcontextcreationerror",Lt,!1),z===null){const k="webgl2";if(z=xe(k,R),z===null)throw xe(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Qt()}catch(R){throw e.removeEventListener("webglcontextlost",zt,!1),e.removeEventListener("webglcontextrestored",re,!1),e.removeEventListener("webglcontextcreationerror",Lt,!1),be("WebGLRenderer: "+R.message),R}function Qt(){Jt=new Ry(z),Jt.init(),ut=new mS(z,Jt),fe=new _y(z,Jt,t,ut),At=new dS(z,Jt),fe.reversedDepthBuffer&&d&&At.buffers.depth.setReversed(!0),O=z.createFramebuffer(),P=z.createFramebuffer(),I=z.createFramebuffer(),me=new Ly(z),ht=new jM,V=new pS(z,Jt,At,ht,fe,ut,me),A=new Ay(C),E=new Iv(z),dt=new my(z,E),B=new Cy(z,E,me,dt),lt=new Iy(z,B,E,dt,me),rt=new Dy(z,fe,V),st=new vy(ht),it=new QM(C,A,Jt,fe,dt,st),yt=new MS(C,ht),bt=new eS,j=new aS(Jt),U=new py(C,A,At,lt,_,l),wt=new fS(C,lt,fe),Pt=new SS(z,me,fe,At),Q=new gy(z,Jt,me),Et=new Py(z,Jt,me),me.programs=it.programs,C.capabilities=fe,C.extensions=Jt,C.properties=ht,C.renderLists=bt,C.shadowMap=wt,C.state=At,C.info=me}g!==ti&&(T=new Uy(g,e.width,e.height,a,i,r));const gt=new xS(C,z);this.xr=gt,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){const R=Jt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=Jt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return nt},this.setPixelRatio=function(R){R!==void 0&&(nt=R,this.setSize(W,at,!1))},this.getSize=function(R){return R.set(W,at)},this.setSize=function(R,k,J=!0){if(gt.isPresenting){ie("WebGLRenderer: Can't change size while VR device is presenting.");return}W=R,at=k,e.width=Math.floor(R*nt),e.height=Math.floor(k*nt),J===!0&&(e.style.width=R+"px",e.style.height=k+"px"),T!==null&&T.setSize(e.width,e.height),this.setViewport(0,0,R,k)},this.getDrawingBufferSize=function(R){return R.set(W*nt,at*nt).floor()},this.setDrawingBufferSize=function(R,k,J){W=R,at=k,nt=J,e.width=Math.floor(R*J),e.height=Math.floor(k*J),this.setViewport(0,0,R,k)},this.setEffects=function(R){if(g===ti){be("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let k=0;k<R.length;k++)if(R[k].isOutputPass===!0){ie("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(et)},this.getViewport=function(R){return R.copy(Tt)},this.setViewport=function(R,k,J,Y){R.isVector4?Tt.set(R.x,R.y,R.z,R.w):Tt.set(R,k,J,Y),At.viewport(et.copy(Tt).multiplyScalar(ee()).round())},this.getScissor=function(R){return R.copy(Yt)},this.setScissor=function(R,k,J,Y){R.isVector4?Yt.set(R.x,R.y,R.z,R.w):Yt.set(R,k,J,Y),At.scissor(Z.copy(Yt).multiplyScalar(ee()).round())},this.getScissorTest=function(){return Kt},this.setScissorTest=function(R){At.setScissorTest(Kt=R)},this.setOpaqueSort=function(R){Mt=R},this.setTransparentSort=function(R){It=R},this.getClearColor=function(R){return R.copy(U.getClearColor())},this.setClearColor=function(){U.setClearColor(...arguments)},this.getClearAlpha=function(){return U.getClearAlpha()},this.setClearAlpha=function(){U.setClearAlpha(...arguments)},this.clear=function(R=!0,k=!0,J=!0){let Y=0;if(R){let q=!1;if(tt!==null){const Ct=tt.texture.format;q=m.has(Ct)}if(q){const Ct=tt.texture.type,Gt=p.has(Ct),Dt=U.getClearColor(),Ut=U.getClearAlpha(),qt=Dt.r,ae=Dt.g,ge=Dt.b;Gt?(v[0]=qt,v[1]=ae,v[2]=ge,v[3]=Ut,z.clearBufferuiv(z.COLOR,0,v)):(x[0]=qt,x[1]=ae,x[2]=ge,x[3]=Ut,z.clearBufferiv(z.COLOR,0,x))}else Y|=z.COLOR_BUFFER_BIT}k&&(Y|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(Y|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&z.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),D=R},this.dispose=function(){e.removeEventListener("webglcontextlost",zt,!1),e.removeEventListener("webglcontextrestored",re,!1),e.removeEventListener("webglcontextcreationerror",Lt,!1),U.dispose(),bt.dispose(),j.dispose(),V.dispose(),ht.dispose(),A.dispose(),lt.dispose(),B.dispose(),dt.dispose(),Pt.dispose(),it.dispose(),gt.dispose(),gt.removeEventListener("sessionstart",uo),gt.removeEventListener("sessionend",fo),li.stop()};function zt(R){R.preventDefault(),Cl("WebGLRenderer: Context Lost."),L=!0}function re(){Cl("WebGLRenderer: Context Restored."),L=!1;const R=me.autoReset,k=wt.enabled,J=wt.autoUpdate,Y=wt.needsUpdate,q=wt.type;Qt(),me.autoReset=R,wt.enabled=k,wt.autoUpdate=J,wt.needsUpdate=Y,wt.type=q}function Lt(R){be("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function de(R){const k=R.target;k.removeEventListener("dispose",de),Ee(k)}function Ee(R){fn(R),ht.remove(R)}function fn(R){const k=ht.get(R).programs;k!==void 0&&(k.forEach(function(J){it.releaseProgram(J)}),R.isShaderMaterial&&it.releaseShaderCache(R))}this.renderBufferDirect=function(R,k,J,Y,q,Ct){k===null&&(k=Bt);const Gt=q.isMesh&&q.matrixWorld.determinantAffine()<0,Dt=ye(R,k,J,Y,q);At.setMaterial(Y,Gt);let Ut=J.index,qt=1;if(Y.wireframe===!0){if(Ut=B.getWireframeAttribute(J),Ut===void 0)return;qt=2}const ae=J.drawRange,ge=J.attributes.position;let Ht=ae.start*qt,_e=(ae.start+ae.count)*qt;Ct!==null&&(Ht=Math.max(Ht,Ct.start*qt),_e=Math.min(_e,(Ct.start+Ct.count)*qt)),Ut!==null?(Ht=Math.max(Ht,0),_e=Math.min(_e,Ut.count)):ge!=null&&(Ht=Math.max(Ht,0),_e=Math.min(_e,ge.count));const Qe=_e-Ht;if(Qe<0||Qe===1/0)return;dt.setup(q,Y,Dt,J,Ut);let Fe,Ue=Q;if(Ut!==null&&(Fe=E.get(Ut),Ue=Et,Ue.setIndex(Fe)),q.isMesh)Y.wireframe===!0?(At.setLineWidth(Y.wireframeLinewidth*ee()),Ue.setMode(z.LINES)):Ue.setMode(z.TRIANGLES);else if(q.isLine){let wn=Y.linewidth;wn===void 0&&(wn=1),At.setLineWidth(wn*ee()),q.isLineSegments?Ue.setMode(z.LINES):q.isLineLoop?Ue.setMode(z.LINE_LOOP):Ue.setMode(z.LINE_STRIP)}else q.isPoints?Ue.setMode(z.POINTS):q.isSprite&&Ue.setMode(z.TRIANGLES);if(q.isBatchedMesh)if(Jt.get("WEBGL_multi_draw"))Ue.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{const wn=q._multiDrawStarts,Wt=q._multiDrawCounts,In=q._multiDrawCount,Re=Ut?E.get(Ut).bytesPerElement:1,Xs=ht.get(Y).currentProgram.getUniforms();for(let En=0;En<In;En++)Xs.setValue(z,"_gl_DrawID",En),Ue.render(wn[En]/Re,Wt[En])}else if(q.isInstancedMesh)Ue.renderInstances(Ht,Qe,q.count);else if(J.isInstancedBufferGeometry){const wn=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Wt=Math.min(J.instanceCount,wn);Ue.renderInstances(Ht,Qe,Wt)}else Ue.render(Ht,Qe)};function _i(R,k,J,Y){D!==null&&R.isNodeMaterial&&D.setObject(Y,R),pt===!0&&st.setState(R,J,!1),R.transparent===!0&&R.side===an&&R.forceSinglePass===!1?(R.side=Sn,R.needsUpdate=!0,vt(R,k,Y),R.side=Is,R.needsUpdate=!0,vt(R,k,Y),R.side=an):vt(R,k,Y)}this.compile=function(R,k,J=null){J===null&&(J=R),D!==null&&D.renderStart(R,k,J),S=j.get(J),S.init(k),b.push(S),J.traverseVisible(function(q){q.isLight&&q.layers.test(k.layers)&&(S.pushLight(q),q.castShadow&&S.pushShadow(q))}),R!==J&&R.traverseVisible(function(q){q.isLight&&q.layers.test(k.layers)&&(S.pushLight(q),q.castShadow&&S.pushShadow(q))}),S.setupLights(),D!==null&&D.updateLights(S.state.lightsArray),Rt=this.localClippingEnabled,pt=st.init(this.clippingPlanes,Rt),pt===!0&&st.setGlobalState(this.clippingPlanes,k),D!==null&&wt.render(S.state.shadowsArray,J,k);const Y=new Set;return R.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;const Ct=q.material;if(Ct)if(Array.isArray(Ct))for(let Gt=0;Gt<Ct.length;Gt++){const Dt=Ct[Gt];_i(Dt,J,k,q),Y.add(Dt)}else _i(Ct,J,k,q),Y.add(Ct)}),S=b.pop(),D!==null&&D.renderEnd(),Y},this.compileAsync=function(R,k,J=null){const Y=this.compile(R,k,J);return new Promise(q=>{function Ct(){if(Y.forEach(function(Gt){const Ut=ht.get(Gt).currentProgram;(Ut===void 0||Ut.isReady())&&Y.delete(Gt)}),Y.size===0){q(R);return}setTimeout(Ct,10)}Jt.get("KHR_parallel_shader_compile")!==null?Ct():setTimeout(Ct,10)})};let gs=null;function wa(R){gs&&gs(R)}function uo(){li.stop()}function fo(){li.start()}const li=new Bm;li.setAnimationLoop(wa),typeof self<"u"&&li.setContext(self),this.setAnimationLoop=function(R){gs=R,gt.setAnimationLoop(R),R===null?li.stop():li.start()},gt.addEventListener("sessionstart",uo),gt.addEventListener("sessionend",fo),this.render=function(R,k){if(k!==void 0&&k.isCamera!==!0){be("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;D!==null&&D.renderStart(R,k);const J=gt.enabled===!0&&gt.isPresenting===!0,Y=T!==null&&(tt===null||J)&&T.begin(C,tt);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),gt.enabled===!0&&gt.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(gt.cameraAutoUpdate===!0&&gt.updateCamera(k),k=gt.getCamera()),R.isScene===!0&&R.onBeforeRender(C,R,k,tt),S=j.get(R,b.length),S.init(k),S.state.textureUnits=V.getTextureUnits(),b.push(S),ft.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?xt.setFromArrayCamera(k):$.setFromProjectionMatrix(ft,Ai,k.reversedDepth),Rt=this.localClippingEnabled,pt=st.init(this.clippingPlanes,Rt),w=bt.get(R,y.length),w.init(),y.push(w),this.info.render.frame++,gt.enabled===!0&&gt.isPresenting===!0){const Gt=C.xr.getDepthSensingMesh();Gt!==null&&Vs(Gt,k,-1/0,C.sortObjects)}Vs(R,k,0,C.sortObjects),w.finish(),D!==null&&D.updateLights(S.state.lightsArray),C.sortObjects===!0&&w.sort(Mt,It),Xt=gt.enabled===!1||gt.isPresenting===!1||gt.hasDepthSensing()===!1,Xt&&U.addToRenderList(w,R),this.info.autoReset===!0&&this.info.reset(),pt===!0&&st.beginShadows();const q=S.state.shadowsArray;if(wt.render(q,R,k),pt===!0&&st.endShadows(),(Y&&T.hasRenderPass())===!1){const Gt=w.opaque,Dt=w.transmissive;if(S.setupLights(),k.isArrayCamera){const Ut=k.cameras;if(Dt.length>0)for(let qt=0,ae=Ut.length;qt<ae;qt++){const ge=Ut[qt];_r(Gt,Dt,R,ge)}Xt&&U.render(R);for(let qt=0,ae=Ut.length;qt<ae;qt++){const ge=Ut[qt];Hs(w,R,ge,ge.viewport)}}else Dt.length>0&&_r(Gt,Dt,R,k),Xt&&U.render(R),Hs(w,R,k)}tt!==null&&G===0&&(V.updateMultisampleRenderTarget(tt),V.updateRenderTargetMipmap(tt)),Y&&T.end(C),R.isScene===!0&&R.onAfterRender(C,R,k),dt.resetDefaultState(),H=-1,K=null,b.pop(),b.length>0?(S=b[b.length-1],V.setTextureUnits(S.state.textureUnits),pt===!0&&st.setGlobalState(C.clippingPlanes,S.state.camera)):S=null,y.pop(),y.length>0?w=y[y.length-1]:w=null,D!==null&&D.renderEnd()};function Vs(R,k,J,Y){if(R.visible===!1)return;if(R.layers.test(k.layers)){if(R.isGroup)J=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(k);else if(R.isLight)S.pushLight(R),R.castShadow&&S.pushShadow(R);else if(R.isSprite){const Gt=k.isArrayCamera?xt:$;if(!R.frustumCulled||R.intersectsFrustum(Gt)){Y&&mt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(ft);const Dt=lt.update(R),Ut=R.material;Ut.visible&&w.push(R,Dt,Ut,J,mt.z,null,k)}}else if(R.isMesh||R.isLine||R.isPoints){const Gt=k.isArrayCamera?xt:$;if(!R.frustumCulled||R.intersectsFrustum(Gt)){const Dt=lt.update(R),Ut=R.material;if(Y&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),mt.copy(R.boundingSphere.center)):(Dt.boundingSphere===null&&Dt.computeBoundingSphere(),mt.copy(Dt.boundingSphere.center)),mt.applyMatrix4(R.matrixWorld).applyMatrix4(ft)),Array.isArray(Ut)){const qt=Dt.groups;for(let ae=0,ge=qt.length;ae<ge;ae++){const Ht=qt[ae],_e=Ut[Ht.materialIndex];_e&&_e.visible&&w.push(R,Dt,_e,J,mt.z,Ht,k)}}else Ut.visible&&w.push(R,Dt,Ut,J,mt.z,null,k)}}}const Ct=R.children;for(let Gt=0,Dt=Ct.length;Gt<Dt;Gt++)Vs(Ct[Gt],k,J,Y)}function Hs(R,k,J,Y){const{opaque:q,transmissive:Ct,transparent:Gt}=R;S.setupLightsView(J),pt===!0&&st.setGlobalState(C.clippingPlanes,J),Y&&At.viewport(et.copy(Y)),q.length>0&&Ws(q,k,J),Ct.length>0&&Ws(Ct,k,J),Gt.length>0&&Ws(Gt,k,J),At.buffers.depth.setTest(!0),At.buffers.depth.setMask(!0),At.buffers.color.setMask(!0),At.setPolygonOffset(!1)}function _r(R,k,J,Y){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[Y.id]===void 0){const Ht=Jt.has("EXT_color_buffer_half_float")||Jt.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[Y.id]=new mi(1,1,{generateMipmaps:!0,type:Ht?gi:ti,minFilter:ss,samples:Math.max(4,fe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Me.workingColorSpace})}const Ct=S.state.transmissionRenderTarget[Y.id],Gt=Y.viewport||et;Ct.setSize(Gt.z*C.transmissionResolutionScale,Gt.w*C.transmissionResolutionScale);const Dt=C.getRenderTarget(),Ut=C.getActiveCubeFace(),qt=C.getActiveMipmapLevel();C.setRenderTarget(Ct),C.getClearColor(X),ot=C.getClearAlpha(),ot<1&&C.setClearColor(16777215,.5),C.clear(),Xt&&U.render(J);const ae=C.toneMapping;C.toneMapping=os;const ge=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),S.setupLightsView(Y),pt===!0&&st.setGlobalState(C.clippingPlanes,Y),Ws(R,J,Y),V.updateMultisampleRenderTarget(Ct),V.updateRenderTargetMipmap(Ct),Jt.has("WEBGL_multisampled_render_to_texture")===!1){let Ht=!1;for(let _e=0,Qe=k.length;_e<Qe;_e++){const Fe=k[_e],{object:Ue,geometry:wn,material:Wt,group:In}=Fe;if(Wt.side===an&&Ue.layers.test(Y.layers)){const Re=Wt.side;Wt.side=Sn,Wt.needsUpdate=!0,po(Ue,J,Y,wn,Wt,In),Wt.side=Re,Wt.needsUpdate=!0,Ht=!0}}Ht===!0&&(V.updateMultisampleRenderTarget(Ct),V.updateRenderTargetMipmap(Ct))}C.setRenderTarget(Dt,Ut,qt),C.setClearColor(X,ot),ge!==void 0&&(Y.viewport=ge),C.toneMapping=ae}function Ws(R,k,J){const Y=k.isScene===!0?k.overrideMaterial:null;for(let q=0,Ct=R.length;q<Ct;q++){const Gt=R[q],{object:Dt,geometry:Ut,group:qt}=Gt;let ae=Gt.material;ae.allowOverride===!0&&Y!==null&&(ae=Y),Dt.layers.test(J.layers)&&po(Dt,k,J,Ut,ae,qt)}}function po(R,k,J,Y,q,Ct){D!==null&&q.isNodeMaterial&&D.setObject(R,q),R.onBeforeRender(C,k,J,Y,q,Ct),R.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),q.onBeforeRender(C,k,J,Y,R,Ct),q.transparent===!0&&q.side===an&&q.forceSinglePass===!1?(q.side=Sn,q.needsUpdate=!0,C.renderBufferDirect(J,k,Y,q,R,Ct),q.side=Is,q.needsUpdate=!0,C.renderBufferDirect(J,k,Y,q,R,Ct),q.side=an):C.renderBufferDirect(J,k,Y,q,R,Ct),R.onAfterRender(C,k,J,Y,q,Ct)}function mo(R){let k=0;for(const J of R)J.texture!==null&&k++;return k}function vt(R,k,J){k.isScene!==!0&&(k=Bt);const Y=ht.get(R),q=S.state.lights,Ct=S.state.shadowsArray,Gt=q.state.version,Dt=it.getParameters(R,q.state,Ct,k,J,S.state.lightProbeGridArray),Ut=it.getProgramCacheKey(Dt);let qt=Y.programs;Y.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?k.environment:null,Y.fog=k.fog;const ae=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;Y.envMap=A.get(R.envMap||Y.environment,ae),Y.envMapRotation=Y.environment!==null&&R.envMap===null?k.environmentRotation:R.envMapRotation,qt===void 0&&(R.addEventListener("dispose",de),qt=new Map,Y.programs=qt,Y.programVariants=new Map);let ge=qt.get(Ut);if(ge!==void 0){if(Y.currentProgram===ge&&Y.lightsStateVersion===Gt)return Ge(R,Dt),ge}else Dt.uniforms=it.getUniforms(R),D!==null&&R.isNodeMaterial&&D.build(R,J,Dt),R.onBeforeCompile(Dt,C),ge=it.acquireProgram(Dt,Ut),qt.set(Ut,ge),Y.uniforms=Dt.uniforms;const Ht=Y.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Ht.clippingPlanes=st.uniform),Ge(R,Dt),Y.needsLights=vi(R),Y.lightsStateVersion=Gt,Y.needsLights&&(Ht.ambientLightColor.value=q.state.ambient,Ht.lightProbe.value=q.state.probe,Ht.sunLights.value=q.state.sun,Ht.sunLightShadows.value=q.state.sunShadow,Ht.directionalLights.value=q.state.directional,Ht.directionalLightShadows.value=q.state.directionalShadow,Ht.spotLights.value=q.state.spot,Ht.spotLightShadows.value=q.state.spotShadow,Ht.rectAreaLights.value=q.state.rectArea,Ht.ltc_1.value=q.state.rectAreaLTC1,Ht.ltc_2.value=q.state.rectAreaLTC2,Ht.pointLights.value=q.state.point,Ht.pointLightShadows.value=q.state.pointShadow,Ht.hemisphereLights.value=q.state.hemi,Ht.sunShadowMatrix.value=q.state.sunShadowMatrix,Ht.sunShadowCascade.value=q.state.sunShadowCascade,Ht.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Ht.spotLightMatrix.value=q.state.spotLightMatrix,Ht.spotLightMap.value=q.state.spotLightMap,Ht.pointShadowMatrix.value=q.state.pointShadowMatrix),Y.numLightProbeGrids=mo(S.state.lightProbeGridArray),Y.currentProgram=ge,Y.uniformsList=null,ge}function $t(R,k,J,Y,q){const Ct=ht.get(R),Gt=Ct.currentProgram.id+","+Y+","+q;let Dt=Ct.programVariants.get(Gt);return Dt===void 0?(Dt=vt(R,k,J),Ct.programVariants.set(Gt,Dt)):(Ct.currentProgram=Dt,Ct.uniformsList=null,Ct.outputColorSpace=Y,Ct.toneMapping=q),Dt}function kt(R){if(R.uniformsList===null){const k=R.currentProgram.getUniforms();R.uniformsList=_l.seqWithValue(k.seq,R.uniforms)}return R.uniformsList}function Ge(R,k){const J=ht.get(R);J.outputColorSpace=k.outputColorSpace,J.batching=k.batching,J.batchingColor=k.batchingColor,J.instancing=k.instancing,J.instancingColor=k.instancingColor,J.instancingMorph=k.instancingMorph,J.skinning=k.skinning,J.morphTargets=k.morphTargets,J.morphNormals=k.morphNormals,J.morphColors=k.morphColors,J.morphTargetsCount=k.morphTargetsCount,J.numClippingPlanes=k.numClippingPlanes,J.numIntersection=k.numClipIntersection,J.vertexAlphas=k.vertexAlphas,J.vertexTangents=k.vertexTangents,J.toneMapping=k.toneMapping}function ye(R,k,J,Y,q){k.isScene!==!0&&(k=Bt),V.resetTextureUnits();const Ct=k.fog,Gt=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?k.environment:null,Dt=tt===null?C.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:Me.workingColorSpace,Ut=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,qt=A.get(Y.envMap||Gt,Ut),ae=Y.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,ge=!!J.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Ht=!!J.morphAttributes.position,_e=!!J.morphAttributes.normal,Qe=!!J.morphAttributes.color;let Fe=os;Y.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(Fe=C.toneMapping);const Ue=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,wn=Ue!==void 0?Ue.length:0,Wt=ht.get(Y),In=S.state.lights;if(pt===!0&&(Rt===!0||R!==K)){const Ve=R===K&&Y.id===H;st.setState(Y,R,Ve)}let Re=!1,Xs=!1;Y.version===Wt.__version?Wt.needsLights&&Wt.lightsStateVersion!==In.state.version||q.isBatchedMesh&&Wt.batching===!1||!q.isBatchedMesh&&Wt.batching===!0||q.isBatchedMesh&&Wt.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&Wt.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&Wt.instancing===!1||!q.isInstancedMesh&&Wt.instancing===!0||q.isSkinnedMesh&&Wt.skinning===!1||!q.isSkinnedMesh&&Wt.skinning===!0||q.isInstancedMesh&&Wt.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Wt.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Wt.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Wt.instancingMorph===!1&&q.morphTexture!==null||Wt.envMap!==qt||Y.fog===!0&&Wt.fog!==Ct||Wt.numClippingPlanes!==void 0&&(Wt.numClippingPlanes!==st.numPlanes||Wt.numIntersection!==st.numIntersection)||Wt.vertexAlphas!==ae||Wt.vertexTangents!==ge||Wt.morphTargets!==Ht||Wt.morphNormals!==_e||Wt.morphColors!==Qe||Wt.morphTargetsCount!==wn||Wt.numLightProbeGrids!==mo(S.state.lightProbeGridArray)?Re=!0:(Wt.outputColorSpace!==Dt||Wt.toneMapping!==Fe)&&(Xs=!0):(Re=!0,Wt.__version=Y.version);let En=Wt.currentProgram;(Re===!0||Xs===!0)&&(En=Xs===!0?$t(Y,k,q,Dt,Fe):vt(Y,k,q),D&&Y.isNodeMaterial&&D.onUpdateProgram(Y,En,Wt));let Ea=!1,_s=!1,Ys=!1;const Te=En.getUniforms(),xn=Wt.uniforms;if(At.useProgram(En.program)&&(Ea=!0,_s=!0,Ys=!0),Y.id!==H&&(H=Y.id,_s=!0),Ea||K!==R){At.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Te.setValue(z,"projectionMatrix",R.projectionMatrix),Te.setValue(z,"viewMatrix",R.matrixWorldInverse);const dn=Te.map.cameraPosition;dn!==void 0&&dn.setValue(z,Ot.setFromMatrixPosition(R.matrixWorld)),fe.logarithmicDepthBuffer&&Te.setValue(z,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&Te.setValue(z,"isOrthographic",R.isOrthographicCamera===!0),K!==R&&(K=R,_s=!0,Ys=!0)}if(Wt.needsLights&&(In.state.sunShadowMap.length>0&&Te.setValue(z,"sunShadowMap",In.state.sunShadowMap,V),In.state.directionalShadowMap.length>0&&Te.setValue(z,"directionalShadowMap",In.state.directionalShadowMap,V),In.state.spotShadowMap.length>0&&Te.setValue(z,"spotShadowMap",In.state.spotShadowMap,V),In.state.pointShadowMap.length>0&&Te.setValue(z,"pointShadowMap",In.state.pointShadowMap,V)),q.isSkinnedMesh){Te.setOptional(z,q,"bindMatrix"),Te.setOptional(z,q,"bindMatrixInverse");const Ve=q.skeleton;Ve&&(Ve.boneTexture===null&&Ve.computeBoneTexture(),Te.setValue(z,"boneTexture",Ve.boneTexture,V))}q.isBatchedMesh&&(Te.setOptional(z,q,"batchingTexture"),Te.setValue(z,"batchingTexture",q._matricesTexture,V),Te.setOptional(z,q,"batchingIdTexture"),Te.setValue(z,"batchingIdTexture",q._indirectTexture,V),Te.setOptional(z,q,"batchingColorTexture"),q._colorsTexture!==null&&Te.setValue(z,"batchingColorTexture",q._colorsTexture,V));const xi=J.morphAttributes;if((xi.position!==void 0||xi.normal!==void 0||xi.color!==void 0)&&rt.update(q,J,En),(_s||Wt.receiveShadow!==q.receiveShadow)&&(Wt.receiveShadow=q.receiveShadow,Te.setValue(z,"receiveShadow",q.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&k.environment!==null&&(xn.envMapIntensity.value=k.environmentIntensity),xn.dfgLUT!==void 0&&(xn.dfgLUT.value=wS()),_s){if(Te.setValue(z,"toneMappingExposure",C.toneMappingExposure),Wt.needsLights&&Ne(xn,Ys),Ct&&Y.fog===!0&&yt.refreshFogUniforms(xn,Ct),yt.refreshMaterialUniforms(xn,Y,nt,at,S.state.transmissionRenderTarget[R.id]),Wt.needsLights&&Wt.numLightProbeGrids>0){const Ve=M;let dn=0;for(const qi of S.state.lightProbeGridArray)qi.texture!==null&&(Ve.textures[dn]=qi.texture,Ve.min[dn]=qi.boundingBox.min,Ve.max[dn]=qi.boundingBox.max,Ve.resolution[dn]=qi.resolution,dn++);for(const qi in Ve)Ve[qi].length=dn;xn.probesSH.value=Ve.textures,xn.probesMin.value=Ve.min,xn.probesMax.value=Ve.max,xn.probesResolution.value=Ve.resolution}_l.upload(z,kt(Wt),xn,V)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(_l.upload(z,kt(Wt),xn,V),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&Te.setValue(z,"center",q.center),Te.setValue(z,"modelViewMatrix",q.modelViewMatrix),Te.setValue(z,"normalMatrix",q.normalMatrix),Te.setValue(z,"modelMatrix",q.matrixWorld),Y.uniformsGroups!==void 0){const Ve=Y.uniformsGroups;for(let dn=0,qi=Ve.length;dn<qi;dn++){const Cf=Ve[dn];Pt.update(Cf,En),Pt.bind(Cf,En)}}return En}function Ne(R,k){R.ambientLightColor.needsUpdate=k,R.lightProbe.needsUpdate=k,R.sunLights.needsUpdate=k,R.sunLightShadows.needsUpdate=k,R.directionalLights.needsUpdate=k,R.directionalLightShadows.needsUpdate=k,R.pointLights.needsUpdate=k,R.pointLightShadows.needsUpdate=k,R.spotLights.needsUpdate=k,R.spotLightShadows.needsUpdate=k,R.rectAreaLights.needsUpdate=k,R.hemisphereLights.needsUpdate=k}function vi(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return tt},this.setRenderTargetTextures=function(R,k,J){const Y=ht.get(R);Y.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),ht.get(R.texture).__webglTexture=k,ht.get(R.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:J,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,k){const J=ht.get(R);J.__webglFramebuffer=k,J.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(R,k=0,J=0){tt=R,F=k,G=J;let Y=null,q=!1,Ct=!1;if(R){const Dt=ht.get(R);if(Dt.__useDefaultFramebuffer!==void 0){At.bindFramebuffer(z.FRAMEBUFFER,Dt.__webglFramebuffer),et.copy(R.viewport),Z.copy(R.scissor),St=R.scissorTest,At.viewport(et),At.scissor(Z),At.setScissorTest(St),H=-1;return}else if(Dt.__webglFramebuffer===void 0)V.setupRenderTarget(R);else if(Dt.__hasExternalTextures)V.rebindTextures(R,ht.get(R.texture).__webglTexture,ht.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const ae=R.depthTexture;if(Dt.__boundDepthTexture!==ae){if(ae!==null&&ht.has(ae)&&(R.width!==ae.image.width||R.height!==ae.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");V.setupDepthRenderbuffer(R)}}const Ut=R.texture;(Ut.isData3DTexture||Ut.isDataArrayTexture||Ut.isCompressedArrayTexture)&&(Ct=!0);const qt=ht.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(qt[k])?Y=qt[k][J]:Y=qt[k],q=!0):R.samples>0&&V.useMultisampledRTT(R)===!1?Y=ht.get(R).__webglMultisampledFramebuffer:Array.isArray(qt)?Y=qt[J]:Y=qt,et.copy(R.viewport),Z.copy(R.scissor),St=R.scissorTest}else et.copy(Tt).multiplyScalar(nt).floor(),Z.copy(Yt).multiplyScalar(nt).floor(),St=Kt;if(J!==0&&(Y=O),At.bindFramebuffer(z.FRAMEBUFFER,Y)&&At.drawBuffers(R,Y),At.viewport(et),At.scissor(Z),At.setScissorTest(St),q){const Dt=ht.get(R.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+k,Dt.__webglTexture,J)}else if(Ct){const Dt=k;for(let Ut=0;Ut<R.textures.length;Ut++){const qt=ht.get(R.textures[Ut]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Ut,qt.__webglTexture,J,Dt)}}else if(R!==null&&J!==0){const Dt=ht.get(R.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Dt.__webglTexture,J)}H=-1};function Yi(R){const k=ht.get(R);return(k.__readFormat!==R.format||k.__readType!==R.type)&&(k.__readFormat=R.format,k.__readType=R.type,k.__formatReadable=fe.textureFormatReadable(R.format),k.__typeReadable=fe.textureTypeReadable(R.type)),k}this.readRenderTargetPixels=function(R,k,J,Y,q,Ct,Gt,Dt=0){if(!(R&&R.isWebGLRenderTarget)){be("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ut=ht.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Gt!==void 0&&(Ut=Ut[Gt],Array.isArray(Ut)&&(Ut=Ut[0])),Ut){At.bindFramebuffer(z.FRAMEBUFFER,Ut);try{const qt=R.textures[Dt],ae=qt.format,ge=qt.type;R.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Dt);const Ht=Yi(qt);if(Ht.__formatReadable===!1){be("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ht.__typeReadable===!1){be("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=R.width-Y&&J>=0&&J<=R.height-q&&z.readPixels(k,J,Y,q,ut.convert(ae),ut.convert(ge),Ct)}finally{const qt=tt!==null?ht.get(tt).__webglFramebuffer:null;At.bindFramebuffer(z.FRAMEBUFFER,qt)}}},this.readRenderTargetPixelsAsync=async function(R,k,J,Y,q,Ct,Gt,Dt=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ut=ht.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Gt!==void 0&&(Ut=Ut[Gt],Array.isArray(Ut)&&(Ut=Ut[0])),Ut)if(k>=0&&k<=R.width-Y&&J>=0&&J<=R.height-q){At.bindFramebuffer(z.FRAMEBUFFER,Ut);const qt=R.textures[Dt],ae=qt.format,ge=qt.type;R.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Dt);const Ht=Yi(qt);if(Ht.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ht.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const _e=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,_e),z.bufferData(z.PIXEL_PACK_BUFFER,Ct.byteLength,z.STREAM_READ),z.readPixels(k,J,Y,q,ut.convert(ae),ut.convert(ge),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null);const Qe=tt!==null?ht.get(tt).__webglFramebuffer:null;At.bindFramebuffer(z.FRAMEBUFFER,Qe);const Fe=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Jg(z,Fe,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,_e),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,Ct),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(_e),z.deleteSync(Fe),Ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,k=null,J=0){const Y=Math.pow(2,-J),q=Math.floor(R.image.width*Y),Ct=Math.floor(R.image.height*Y),Gt=k!==null?k.x:0,Dt=k!==null?k.y:0;V.setTexture2D(R,0),z.copyTexSubImage2D(z.TEXTURE_2D,J,0,0,Gt,Dt,q,Ct),At.unbindTexture()},this.copyTextureToTexture=function(R,k,J=null,Y=null,q=0,Ct=0){let Gt,Dt,Ut,qt,ae,ge,Ht,_e,Qe;const Fe=R.isCompressedTexture?R.mipmaps[Ct]:R.image;if(J!==null)Gt=J.max.x-J.min.x,Dt=J.max.y-J.min.y,Ut=J.isBox3?J.max.z-J.min.z:1,qt=J.min.x,ae=J.min.y,ge=J.isBox3?J.min.z:0;else{const Te=Math.pow(2,-q);Gt=Math.floor(Fe.width*Te),Dt=Math.floor(Fe.height*Te),R.isDataArrayTexture?Ut=Fe.depth:R.isData3DTexture?Ut=Math.floor(Fe.depth*Te):Ut=1,qt=0,ae=0,ge=0}Y!==null?(Ht=Y.x,_e=Y.y,Qe=Y.z):(Ht=0,_e=0,Qe=0);const Ue=ut.convert(k.format),wn=ut.convert(k.type);let Wt;k.isData3DTexture?(V.setTexture3D(k,0),Wt=z.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(V.setTexture2DArray(k,0),Wt=z.TEXTURE_2D_ARRAY):(V.setTexture2D(k,0),Wt=z.TEXTURE_2D),At.activeTexture(z.TEXTURE0),At.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,k.flipY),At.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),At.pixelStorei(z.UNPACK_ALIGNMENT,k.unpackAlignment);const In=At.getParameter(z.UNPACK_ROW_LENGTH),Re=At.getParameter(z.UNPACK_IMAGE_HEIGHT),Xs=At.getParameter(z.UNPACK_SKIP_PIXELS),En=At.getParameter(z.UNPACK_SKIP_ROWS),Ea=At.getParameter(z.UNPACK_SKIP_IMAGES);At.pixelStorei(z.UNPACK_ROW_LENGTH,Fe.width),At.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Fe.height),At.pixelStorei(z.UNPACK_SKIP_PIXELS,qt),At.pixelStorei(z.UNPACK_SKIP_ROWS,ae),At.pixelStorei(z.UNPACK_SKIP_IMAGES,ge);const _s=R.isDataArrayTexture||R.isData3DTexture,Ys=k.isDataArrayTexture||k.isData3DTexture;if(R.isDepthTexture){const Te=ht.get(R),xn=ht.get(k),xi=ht.get(Te.__renderTarget),Ve=ht.get(xn.__renderTarget);At.bindFramebuffer(z.READ_FRAMEBUFFER,xi.__webglFramebuffer),At.bindFramebuffer(z.DRAW_FRAMEBUFFER,Ve.__webglFramebuffer);for(let dn=0;dn<Ut;dn++)_s&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ht.get(R).__webglTexture,q,ge+dn),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ht.get(k).__webglTexture,Ct,Qe+dn)),z.blitFramebuffer(qt,ae,qt+Gt,ae+Dt,Ht,_e,Ht+Gt,_e+Dt,z.DEPTH_BUFFER_BIT,z.NEAREST);At.bindFramebuffer(z.READ_FRAMEBUFFER,null),At.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(q!==0||R.isRenderTargetTexture||ht.has(R)){const Te=ht.get(R),xn=ht.get(k);At.bindFramebuffer(z.READ_FRAMEBUFFER,P),At.bindFramebuffer(z.DRAW_FRAMEBUFFER,I);for(let xi=0;xi<Ut;xi++)_s?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Te.__webglTexture,q,ge+xi):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Te.__webglTexture,q),Ys?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,xn.__webglTexture,Ct,Qe+xi):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,xn.__webglTexture,Ct),q!==0?z.blitFramebuffer(qt,ae,qt+Gt,ae+Dt,Ht,_e,Ht+Gt,_e+Dt,z.COLOR_BUFFER_BIT,z.NEAREST):Ys?z.copyTexSubImage3D(Wt,Ct,Ht,_e,Qe+xi,qt,ae,Gt,Dt):z.copyTexSubImage2D(Wt,Ct,Ht,_e,qt,ae,Gt,Dt);At.bindFramebuffer(z.READ_FRAMEBUFFER,null),At.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Ys?R.isDataTexture||R.isData3DTexture?z.texSubImage3D(Wt,Ct,Ht,_e,Qe,Gt,Dt,Ut,Ue,wn,Fe.data):k.isCompressedArrayTexture?z.compressedTexSubImage3D(Wt,Ct,Ht,_e,Qe,Gt,Dt,Ut,Ue,Fe.data):z.texSubImage3D(Wt,Ct,Ht,_e,Qe,Gt,Dt,Ut,Ue,wn,Fe):R.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,Ct,Ht,_e,Gt,Dt,Ue,wn,Fe.data):R.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,Ct,Ht,_e,Fe.width,Fe.height,Ue,Fe.data):z.texSubImage2D(z.TEXTURE_2D,Ct,Ht,_e,Gt,Dt,Ue,wn,Fe);At.pixelStorei(z.UNPACK_ROW_LENGTH,In),At.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Re),At.pixelStorei(z.UNPACK_SKIP_PIXELS,Xs),At.pixelStorei(z.UNPACK_SKIP_ROWS,En),At.pixelStorei(z.UNPACK_SKIP_IMAGES,Ea),Ct===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&z.generateMipmap(Wt),At.unbindTexture()},this.initRenderTarget=function(R){ht.get(R).__webglFramebuffer===void 0&&V.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?V.setTextureCube(R,0):R.isData3DTexture?V.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?V.setTexture2DArray(R,0):V.setTexture2D(R,0),At.unbindTexture()},this.resetState=function(){F=0,G=0,tt=null,At.reset(),dt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=Me._getDrawingBufferColorSpace(t),e.unpackColorSpace=Me._getUnpackColorSpace()}}const qd={type:"change"},tf={type:"start"},$m={type:"end"},sl=new ya,Zd=new es,TS=Math.cos(70*Vt.DEG2RAD),rn=new N,Bn=2*Math.PI,Ce={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},kc=1e-6;class Kd extends Lv{constructor(t,e=null){super(t,e),this.state=Ce.NONE,this.target=new N,this.cursor=new N,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Wr.ROTATE,MIDDLE:Wr.DOLLY,RIGHT:Wr.PAN},this.touches={ONE:Gr.ROTATE,TWO:Gr.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new N,this._lastQuaternion=new Gi,this._lastTargetPosition=new N,this._quat=new Gi().setFromUnitVectors(t.up,new N(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new wd,this._sphericalDelta=new wd,this._scale=1,this._panOffset=new N,this._rotateStart=new ct,this._rotateEnd=new ct,this._rotateDelta=new ct,this._panStart=new ct,this._panEnd=new ct,this._panDelta=new ct,this._dollyStart=new ct,this._dollyEnd=new ct,this._dollyDelta=new ct,this._dollyDirection=new N,this._mouse=new ct,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=RS.bind(this),this._onPointerDown=AS.bind(this),this._onPointerUp=CS.bind(this),this._onContextMenu=OS.bind(this),this._onMouseWheel=DS.bind(this),this._onKeyDown=IS.bind(this),this._onTouchStart=NS.bind(this),this._onTouchMove=US.bind(this),this._onMouseDown=PS.bind(this),this._onMouseMove=LS.bind(this),this._interceptControlDown=FS.bind(this),this._interceptControlUp=zS.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Ce.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(qd),this.update(),this.state=Ce.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){const e=this.object.position;rn.copy(e).sub(this.target),rn.applyQuaternion(this._quat),this._spherical.setFromVector3(rn),this.autoRotate&&this.state===Ce.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,i=this.maxAzimuthAngle;isFinite(n)&&isFinite(i)&&(n<-Math.PI?n+=Bn:n>Math.PI&&(n-=Bn),i<-Math.PI?i+=Bn:i>Math.PI&&(i-=Bn),n<=i?this._spherical.theta=Math.max(n,Math.min(i,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+i)/2?Math.max(n,this._spherical.theta):Math.min(i,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(rn.setFromSpherical(this._spherical),rn.applyQuaternion(this._quatInverse),e.copy(this.target).add(rn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){const a=rn.length();o=this._clampDistance(a*this._scale);const l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){const a=new N(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;const c=new N(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=rn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(sl.origin.copy(this.object.position),sl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(sl.direction))<TS?this.object.lookAt(this.target):(Zd.setFromNormalAndCoplanarPoint(this.object.up,this.target),sl.intersectPlane(Zd,this.target))))}else if(this.object.isOrthographicCamera){const o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>kc||8*(1-this._lastQuaternion.dot(this.object.quaternion))>kc||this._lastTargetPosition.distanceToSquared(this.target)>kc?(this.dispatchEvent(qd),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Bn/60*this.autoRotateSpeed*t:Bn/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){rn.setFromMatrixColumn(e,0),rn.multiplyScalar(-t),this._panOffset.add(rn)}_panUp(t,e){this.screenSpacePanning===!0?rn.setFromMatrixColumn(e,1):(rn.setFromMatrixColumn(e,0),rn.crossVectors(this.object.up,rn)),rn.multiplyScalar(t),this._panOffset.add(rn)}_pan(t,e){const n=this.domElement;if(this.object.isPerspectiveCamera){const i=this.object.position;rn.copy(i).sub(this.target);let r=rn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),i=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=i/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(Bn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Bn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Bn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Bn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Bn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Bn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),i=.5*(t.pageY+e.y);this._rotateStart.set(n,i)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),i=.5*(t.pageY+e.y);this._panStart.set(n,i)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,i=t.pageY-e.y,r=Math.sqrt(n*n+i*i);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const n=this._getSecondPointerPosition(t),i=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(i,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(Bn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Bn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),i=.5*(t.pageY+e.y);this._panEnd.set(n,i)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,i=t.pageY-e.y,r=Math.sqrt(n*n+i*i);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new ct,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function AS(s){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(s.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(s)&&(this._addPointer(s),s.pointerType==="touch"?this._onTouchStart(s):this._onMouseDown(s),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function RS(s){this.enabled!==!1&&(s.pointerType==="touch"?this._onTouchMove(s):this._onMouseMove(s))}function CS(s){switch(this._removePointer(s),this._pointers.length){case 0:this.domElement.releasePointerCapture(s.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent($m),this.state=Ce.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function PS(s){let t;switch(s.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Wr.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(s),this.state=Ce.DOLLY;break;case Wr.ROTATE:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=Ce.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=Ce.ROTATE}break;case Wr.PAN:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=Ce.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=Ce.PAN}break;default:this.state=Ce.NONE}this.state!==Ce.NONE&&this.dispatchEvent(tf)}function LS(s){switch(this.state){case Ce.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(s);break;case Ce.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(s);break;case Ce.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(s);break}}function DS(s){this.enabled===!1||this.enableZoom===!1||this.state!==Ce.NONE||(s.preventDefault(),this.dispatchEvent(tf),this._handleMouseWheel(this._customWheelEvent(s)),this.dispatchEvent($m))}function IS(s){this.enabled!==!1&&this._handleKeyDown(s)}function NS(s){switch(this._trackPointer(s),this._pointers.length){case 1:switch(this.touches.ONE){case Gr.ROTATE:if(this.enableRotate===!1){this.state=Ce.NONE;break}this._handleTouchStartRotate(s),this.state=Ce.TOUCH_ROTATE;break;case Gr.PAN:if(this.enablePan===!1){this.state=Ce.NONE;break}this._handleTouchStartPan(s),this.state=Ce.TOUCH_PAN;break;default:this.state=Ce.NONE}break;case 2:switch(this.touches.TWO){case Gr.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(s),this.state=Ce.TOUCH_DOLLY_PAN;break;case Gr.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(s),this.state=Ce.TOUCH_DOLLY_ROTATE;break;default:this.state=Ce.NONE}break;default:this.state=Ce.NONE}this.state!==Ce.NONE&&this.dispatchEvent(tf)}function US(s){switch(this._trackPointer(s),this.state){case Ce.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(s),this.update();break;case Ce.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(s),this.update();break;case Ce.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(s),this.update();break;case Ce.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(s),this.update();break;default:this.state=Ce.NONE}}function OS(s){this.enabled!==!1&&s.preventDefault()}function FS(s){s.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function zS(s){s.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}class BS extends Pl{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;const t=new ps;t.deleteAttribute("uv");const e=new ue({side:Sn}),n=new ue,i=new Ul(16777215,900,28,2);i.position.set(.418,16.199,.3),this.add(i);const r=new jt(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const o=new ls(t,n,6),a=new ze;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);const l=new jt(t,Or(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);const c=new jt(t,Or(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);const h=new jt(t,Or(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);const u=new jt(t,Or(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);const d=new jt(t,Or(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);const f=new jt(t,Or(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){const t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(const e of t)e.dispose()}}function Or(s){return new yv({color:0,emissive:16777215,emissiveIntensity:s})}function ji(s){if(s===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return s}function Jm(s,t){s.prototype=Object.create(t.prototype),s.prototype.constructor=s,s.__proto__=t}/*!
 * GSAP 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var ri={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},ha={duration:.5,overwrite:!1,delay:0},ef,bn,Be,di=1e8,Ie=1/di,Qh=Math.PI*2,kS=Qh/4,GS=0,Qm=Math.sqrt,VS=Math.cos,HS=Math.sin,vn=function(t){return typeof t=="string"},Ze=function(t){return typeof t=="function"},us=function(t){return typeof t=="number"},nf=function(t){return typeof t>"u"},Hi=function(t){return typeof t=="object"},Vn=function(t){return t!==!1},sf=function(){return typeof window<"u"},rl=function(t){return Ze(t)||vn(t)},jm=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},Ln=Array.isArray,WS=/random\([^)]+\)/g,XS=/,\s*/g,$d=/(?:-?\.?\d|\.)+/gi,t0=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,Vr=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,Gc=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,e0=/[+-]=-?[.\d]+/,YS=/[^,'"\[\]\s]+/gi,qS=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,Xe,Ui,jh,rf,oi={},Ol={},n0,i0=function(t){return(Ol=io(t,oi))&&qn},of=function(t,e){return console.warn("Invalid property",t,"set to",e,"Missing plugin? gsap.registerPlugin()")},ua=function(t,e){return!e&&console.warn(t)},s0=function(t,e){return t&&(oi[t]=e)&&Ol&&(Ol[t]=e)||oi},fa=function(){return 0},ZS={suppressEvents:!0,isStart:!0,kill:!1},vl={suppressEvents:!0,kill:!1},KS={suppressEvents:!0},af={},Ls=[],tu={},r0,Qn={},Vc={},Jd=30,xl=[],lf="",cf=function(t){var e=t[0],n,i;if(Hi(e)||Ze(e)||(t=[t]),!(n=(e._gsap||{}).harness)){for(i=xl.length;i--&&!xl[i].targetTest(e););n=xl[i]}for(i=t.length;i--;)t[i]&&(t[i]._gsap||(t[i]._gsap=new A0(t[i],n)))||t.splice(i,1);return t},ar=function(t){return t._gsap||cf(pi(t))[0]._gsap},o0=function(t,e,n){return(n=t[e])&&Ze(n)?t[e]():nf(n)&&t.getAttribute&&t.getAttribute(e)||n},Hn=function(t,e){return(t=t.split(",")).forEach(e)||t},$e=function(t){return Math.round(t*1e5)/1e5||0},We=function(t){return Math.round(t*1e7)/1e7||0},Zr=function(t,e){var n=e.charAt(0),i=parseFloat(e.substr(2));return t=parseFloat(t),n==="+"?t+i:n==="-"?t-i:n==="*"?t*i:t/i},$S=function(t,e){for(var n=e.length,i=0;t.indexOf(e[i])<0&&++i<n;);return i<n},Fl=function(){var t=Ls.length,e=Ls.slice(0),n,i;for(tu={},Ls.length=0,n=0;n<t;n++)i=e[n],i&&i._lazy&&(i.render(i._lazy[0],i._lazy[1],!0)._lazy=0)},hf=function(t){return!!(t._initted||t._startAt||t.add)},a0=function(t,e,n,i){Ls.length&&!bn&&Fl(),t.render(e,n,!!(bn&&e<0&&hf(t))),Ls.length&&!bn&&Fl()},l0=function(t){var e=parseFloat(t);return(e||e===0)&&(t+"").match(YS).length<2?e:vn(t)?t.trim():t},c0=function(t){return t},ai=function(t,e){for(var n in e)n in t||(t[n]=e[n]);return t},JS=function(t){return function(e,n){for(var i in n)i in e||i==="duration"&&t||i==="ease"||(e[i]=n[i])}},io=function(t,e){for(var n in e)t[n]=e[n];return t},Qd=function s(t,e){for(var n in e)n!=="__proto__"&&n!=="constructor"&&n!=="prototype"&&(t[n]=Hi(e[n])?s(t[n]||(t[n]={}),e[n]):e[n]);return t},zl=function(t,e){var n={},i;for(i in t)i in e||(n[i]=t[i]);return n},qo=function(t){var e=t.parent||Xe,n=t.keyframes?JS(Ln(t.keyframes)):ai;if(Vn(t.inherit))for(;e;)n(t,e.vars.defaults),e=e.parent||e._dp;return t},QS=function(t,e){for(var n=t.length,i=n===e.length;i&&n--&&t[n]===e[n];);return n<0},h0=function(t,e,n,i,r){var o=t[i],a;if(r)for(a=e[r];o&&o[r]>a;)o=o._prev;return o?(e._next=o._next,o._next=e):(e._next=t[n],t[n]=e),e._next?e._next._prev=e:t[i]=e,e._prev=o,e.parent=e._dp=t,e},nc=function(t,e,n,i){n===void 0&&(n="_first"),i===void 0&&(i="_last");var r=e._prev,o=e._next;r?r._next=o:t[n]===e&&(t[n]=o),o?o._prev=r:t[i]===e&&(t[i]=r),e._next=e._prev=e.parent=null},Us=function(t,e){t.parent&&(!e||t.parent.autoRemoveChildren)&&t.parent.remove&&t.parent.remove(t),t._act=0},lr=function(t,e){if(t&&(!e||e._end>t._dur||e._start<0))for(var n=t;n;)n._dirty=1,n=n.parent;return t},jS=function(t){for(var e=t.parent;e&&e.parent;)e._dirty=1,e.totalDuration(),e=e.parent;return t},eu=function(t,e,n,i){return t._startAt&&(bn?t._startAt.revert(vl):t.vars.immediateRender&&!t.vars.autoRevert||t._startAt.render(e,!0,i))},tb=function s(t){return!t||t._ts&&s(t.parent)},jd=function(t){return t._repeat?so(t._tTime,t=t.duration()+t._rDelay)*t:0},so=function(t,e){var n=Math.floor(t=We(t/e));return t&&n===t?n-1:n},Bl=function(t,e){return(t-e._start)*e._ts+(e._ts>=0?0:e._dirty?e.totalDuration():e._tDur)},ic=function(t){return t._end=We(t._start+(t._tDur/Math.abs(t._ts||t._rts||Ie)||0))},sc=function(t,e){var n=t._dp;return n&&n.smoothChildTiming&&t._ts&&(t._start=We(n._time-(t._ts>0?e/t._ts:((t._dirty?t.totalDuration():t._tDur)-e)/-t._ts)),ic(t),n._dirty||lr(n,t)),t},u0=function(t,e){var n;if((e._time||!e._dur&&e._initted||e._start<t._time&&(e._dur||!e.add))&&(n=Bl(t.rawTime(),e),(!e._dur||ba(0,e.totalDuration(),n)-e._tTime>Ie)&&e.render(n,!0)),lr(t,e)._dp&&t._initted&&t._time>=t._dur&&t._ts){if(t._dur<t.duration())for(n=t;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;t._zTime=-Ie}},Fi=function(t,e,n,i){return e.parent&&Us(e),e._start=We((us(n)?n:!n&&kl(e)&&(!t._last||t._last._start>=t._time)?t._last?t._last._start:t._time:n||t!==Xe?ui(t,n,e):t._time)+e._delay),e._end=We(e._start+(e.totalDuration()/Math.abs(e.timeScale())||0)),h0(t,e,"_first","_last",t._sort?"_start":0),kl(e)||(t._recent=e),i||u0(t,e),t._ts<0&&sc(t,t._tTime),t},f0=function(t,e){return(oi.ScrollTrigger||of("scrollTrigger",e))&&oi.ScrollTrigger.create(e,t)},d0=function(t,e,n,i,r){if(ff(t,e,r),!t._initted)return 1;if(!n&&t._pt&&!bn&&(t._dur&&t.vars.lazy!==!1||!t._dur&&t.vars.lazy)&&r0!==ni.frame)return Ls.push(t),t._lazy=[r,i],1},eb=function s(t){var e=t.parent;return e&&e._ts&&e._initted&&!e._lock&&(e.rawTime()<0||s(e))},kl=function(t){var e=t.data;return e==="isFromStart"||e==="isStart"},nb=function(t,e,n,i){var r=t.ratio,o=e<0||!e&&(!t._start&&eb(t)&&!(!t._initted&&kl(t))||(t._ts<0||t._dp._ts<0)&&!kl(t))?0:1,a=t._rDelay,l=0,c,h,u;if(a&&t._repeat&&(l=ba(0,t._tDur,e),h=so(l,a),t._yoyo&&h&1&&(o=1-o),h!==so(t._tTime,a)&&(r=1-o,t.vars.repeatRefresh&&t._initted&&t.invalidate())),o!==r||bn||i||t._zTime===Ie||!e&&t._zTime){if(!t._initted&&d0(t,e,i,n,l))return;for(u=t._zTime,t._zTime=e||(n?Ie:0),n||(n=e&&!u),t.ratio=o,t._from&&(o=1-o),t._time=0,t._tTime=l,c=t._pt;c;)c.r(o,c.d),c=c._next;e<0&&eu(t,e,n,!0),t._onUpdate&&!n&&ii(t,"onUpdate"),l&&t._repeat&&!n&&t.parent&&ii(t,"onRepeat"),(e>=t._tDur||e<0)&&t.ratio===o&&(o&&Us(t,1),!n&&!bn&&(ii(t,o?"onComplete":"onReverseComplete",!0),t._prom&&t._prom()))}else t._zTime||(t._zTime=e)},ib=function(t,e,n){var i;if(n>e)for(i=t._first;i&&i._start<=n;){if(i.data==="isPause"&&i._start>e)return i;i=i._next}else for(i=t._last;i&&i._start>=n;){if(i.data==="isPause"&&i._start<e)return i;i=i._prev}},ro=function(t,e,n,i){var r=t._repeat,o=We(e)||0,a=t._tTime/t._tDur;return a&&!i&&(t._time*=o/t._dur),t._dur=o,t._tDur=r?r<0?1e10:We(o*(r+1)+t._rDelay*r):o,a>0&&!i&&sc(t,t._tTime=t._tDur*a),t.parent&&ic(t),n||lr(t.parent,t),t},tp=function(t){return t instanceof Gn?lr(t):ro(t,t._dur)},sb={_start:0,endTime:fa,totalDuration:fa},ui=function s(t,e,n){var i=t.labels,r=t._recent||sb,o=t.duration()>=di?r.endTime(!1):t._dur,a,l,c;return vn(e)&&(isNaN(e)||e in i)?(l=e.charAt(0),c=e.substr(-1)==="%",a=e.indexOf("="),l==="<"||l===">"?(a>=0&&(e=e.replace(/=/,"")),(l==="<"?r._start:r.endTime(r._repeat>=0))+(parseFloat(e.substr(1))||0)*(c?(a<0?r:n).totalDuration()/100:1)):a<0?(e in i||(i[e]=o),i[e]):(l=parseFloat(e.charAt(a-1)+e.substr(a+1)),c&&n&&(l=l/100*(Ln(n)?n[0]:n).totalDuration()),a>1?s(t,e.substr(0,a-1),n)+l:o+l)):e==null?o:+e},Zo=function(t,e,n){var i=us(e[1]),r=(i?2:1)+(t<2?0:1),o=e[r],a,l;if(i&&(o.duration=e[1]),o.parent=n,t){for(a=o,l=n;l&&!("immediateRender"in a);)a=l.vars.defaults||{},l=Vn(l.vars.inherit)&&l.parent;o.immediateRender=Vn(a.immediateRender),t<2?o.runBackwards=1:o.startAt=e[r-1]}return new tn(e[0],o,e[r+1])},Gs=function(t,e){return t||t===0?e(t):e},ba=function(t,e,n){return n<t?t:n>e?e:n},Rn=function(t,e){return!vn(t)||!(e=qS.exec(t))?"":e[1]},rb=function(t,e,n){return Gs(n,function(i){return ba(t,e,i)})},nu=[].slice,p0=function(t,e){return t&&Hi(t)&&"length"in t&&(!e&&!t.length||t.length-1 in t&&Hi(t[0]))&&!t.nodeType&&t!==Ui},ob=function(t,e,n){return n===void 0&&(n=[]),t.forEach(function(i){var r;return vn(i)&&!e||p0(i,1)?(r=n).push.apply(r,pi(i)):n.push(i)})||n},pi=function(t,e,n){return Be&&!e&&Be.selector?Be.selector(t):vn(t)&&!n&&(jh||!oo())?nu.call((e||rf).querySelectorAll(t),0):Ln(t)?ob(t,n):p0(t)?nu.call(t,0):t?[t]:[]},iu=function(t){return t=pi(t)[0]||ua("Invalid scope")||{},function(e){var n=t.current||t.nativeElement||t;return pi(e,n.querySelectorAll?n:n===t?ua("Invalid scope")||rf.createElement("div"):t)}},m0=function(t){return t.sort(function(){return .5-Math.random()})},g0=function(t){if(Ze(t))return t;var e=Hi(t)?t:{each:t},n=cr(e.ease),i=e.from||0,r=parseFloat(e.base)||0,o={},a=i>0&&i<1,l=isNaN(i)||a,c=e.axis,h=i,u=i;return vn(i)?h=u={center:.5,edges:.5,end:1}[i]||0:!a&&l&&(h=i[0],u=i[1]),function(d,f,_){var g=(_||e).length,m=o[g],p,v,x,M,w,S,y,b,T;if(!m){if(T=e.grid==="auto"?0:(e.grid||[1,di])[1],!T){for(y=-di;y<(y=_[T++].getBoundingClientRect().left)&&T<g;);T<g&&T--}for(m=o[g]=[],p=l?Math.min(T,g)*h-.5:i%T,v=T===di?0:l?g*u/T-.5:i/T|0,y=0,b=di,S=0;S<g;S++)x=S%T-p,M=v-(S/T|0),m[S]=w=c?Math.abs(c==="y"?M:x):Qm(x*x+M*M),w>y&&(y=w),w<b&&(b=w);i==="random"&&m0(m),m.max=y-b,m.min=b,m.v=g=(parseFloat(e.amount)||parseFloat(e.each)*(T>g?g-1:c?c==="y"?g/T:T:Math.max(T,g/T))||0)*(i==="edges"?-1:1),m.b=g<0?r-g:r,m.u=Rn(e.amount||e.each)||0,n=n&&g<0?xb(n):n}return g=(m[d]-m.min)/m.max||0,We(m.b+(n?n(g):g)*m.v)+m.u}},su=function(t){var e=Math.pow(10,((t+"").split(".")[1]||"").length);return function(n){var i=We(Math.round(parseFloat(n)/t)*t*e);return(i-i%1)/e+(us(n)?0:Rn(n))}},_0=function(t,e){var n=Ln(t),i,r;return!n&&Hi(t)&&(i=n=t.radius||di,t.values?(t=pi(t.values),(r=!us(t[0]))&&(i*=i)):t=su(t.increment)),Gs(e,n?Ze(t)?function(o){return r=t(o),Math.abs(r-o)<=i?r:o}:function(o){for(var a=parseFloat(r?o.x:o),l=parseFloat(r?o.y:0),c=di,h=0,u=t.length,d,f;u--;)r?(d=t[u].x-a,f=t[u].y-l,d=d*d+f*f):d=Math.abs(t[u]-a),d<c&&(c=d,h=u);return h=!i||c<=i?t[h]:o,r||h===o||us(o)?h:h+Rn(o)}:su(t))},v0=function(t,e,n,i){return Gs(Ln(t)?!e:n===!0?!!(n=0):!i,function(){return Ln(t)?t[~~(Math.random()*t.length)]:(n=n||1e-5)&&(i=n<1?Math.pow(10,(n+"").length-2):1)&&Math.floor(Math.round((t-n/2+Math.random()*(e-t+n*.99))/n)*n*i)/i})},ab=function(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];return function(i){return e.reduce(function(r,o){return o(r)},i)}},lb=function(t,e){return function(n){return t(parseFloat(n))+(e||Rn(n))}},cb=function(t,e,n){return y0(t,e,0,1,n)},x0=function(t,e,n){return Gs(n,function(i){return t[~~e(i)]})},hb=function s(t,e,n){var i=e-t;return Ln(t)?x0(t,s(0,t.length),e):Gs(n,function(r){return(i+(r-t)%i)%i+t})},ub=function s(t,e,n){var i=e-t,r=i*2;return Ln(t)?x0(t,s(0,t.length-1),e):Gs(n,function(o){return o=(r+(o-t)%r)%r||0,t+(o>i?r-o:o)})},da=function(t){return t.replace(WS,function(e){var n=e.indexOf("[")+1,i=e.substring(n||7,n?e.indexOf("]"):e.length-1).split(XS);return v0(n?i:+i[0],n?0:+i[1],+i[2]||1e-5)})},y0=function(t,e,n,i,r){var o=e-t,a=i-n;return Gs(r,function(l){return n+((l-t)/o*a||0)})},fb=function s(t,e,n,i){var r=isNaN(t+e)?0:function(f){return(1-f)*t+f*e};if(!r){var o=vn(t),a={},l,c,h,u,d;if(n===!0&&(i=1)&&(n=null),o)t={p:t},e={p:e};else if(Ln(t)&&!Ln(e)){for(h=[],u=t.length,d=u-2,c=1;c<u;c++)h.push(s(t[c-1],t[c]));u--,r=function(_){_*=u;var g=Math.min(d,~~_);return h[g](_-g)},n=e}else i||(t=io(Ln(t)?[]:{},t));if(!h){for(l in e)uf.call(a,t,l,"get",e[l]);r=function(_){return mf(_,a)||(o?t.p:t)}}}return Gs(n,r)},ep=function(t,e,n){var i=t.labels,r=di,o,a,l;for(o in i)a=i[o]-e,a<0==!!n&&a&&r>(a=Math.abs(a))&&(l=o,r=a);return l},ii=function(t,e,n){var i=t.vars,r=i[e],o=Be,a=t._ctx,l,c,h;if(r)return l=i[e+"Params"],c=i.callbackScope||t,n&&Ls.length&&Fl(),a&&(Be=a),h=l?r.apply(c,l):r.call(c),Be=o,h},Fo=function(t){return Us(t),t.scrollTrigger&&t.scrollTrigger.kill(!!bn),t.progress()<1&&ii(t,"onInterrupt"),t},Hr,M0=[],S0=function(t){if(t)if(t=!t.name&&t.default||t,sf()||t.headless){var e=t.name,n=Ze(t),i=e&&!n&&t.init?function(){this._props=[]}:t,r={init:fa,render:mf,add:uf,kill:Cb,modifier:Rb,rawVars:0},o={targetTest:0,get:0,getSetter:pf,aliases:{},register:0};if(oo(),t!==i){if(Qn[e])return;ai(i,ai(zl(t,r),o)),io(i.prototype,io(r,zl(t,o))),Qn[i.prop=e]=i,t.targetTest&&(xl.push(i),af[e]=1),e=(e==="css"?"CSS":e.charAt(0).toUpperCase()+e.substr(1))+"Plugin"}s0(e,i),t.register&&t.register(qn,i,Wn)}else M0.push(t)},Oe=255,zo={aqua:[0,Oe,Oe],lime:[0,Oe,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,Oe],navy:[0,0,128],white:[Oe,Oe,Oe],olive:[128,128,0],yellow:[Oe,Oe,0],orange:[Oe,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[Oe,0,0],pink:[Oe,192,203],cyan:[0,Oe,Oe],transparent:[Oe,Oe,Oe,0]},Hc=function(t,e,n){return t+=t<0?1:t>1?-1:0,(t*6<1?e+(n-e)*t*6:t<.5?n:t*3<2?e+(n-e)*(2/3-t)*6:e)*Oe+.5|0},b0=function(t,e,n){var i=t?us(t)?[t>>16,t>>8&Oe,t&Oe]:0:zo.black,r,o,a,l,c,h,u,d,f,_;if(!i){if(t.substr(-1)===","&&(t=t.substr(0,t.length-1)),zo[t])i=zo[t];else if(t.charAt(0)==="#"){if(t.length<6&&(r=t.charAt(1),o=t.charAt(2),a=t.charAt(3),t="#"+r+r+o+o+a+a+(t.length===5?t.charAt(4)+t.charAt(4):"")),t.length===9)return i=parseInt(t.substr(1,6),16),[i>>16,i>>8&Oe,i&Oe,parseInt(t.substr(7),16)/255];t=parseInt(t.substr(1),16),i=[t>>16,t>>8&Oe,t&Oe]}else if(t.substr(0,3)==="hsl"){if(i=_=t.match($d),!e)l=+i[0]%360/360,c=+i[1]/100,h=+i[2]/100,o=h<=.5?h*(c+1):h+c-h*c,r=h*2-o,i.length>3&&(i[3]*=1),i[0]=Hc(l+1/3,r,o),i[1]=Hc(l,r,o),i[2]=Hc(l-1/3,r,o);else if(~t.indexOf("="))return i=t.match(t0),n&&i.length<4&&(i[3]=1),i}else i=t.match($d)||zo.transparent;i=i.map(Number)}return e&&!_&&(r=i[0]/Oe,o=i[1]/Oe,a=i[2]/Oe,u=Math.max(r,o,a),d=Math.min(r,o,a),h=(u+d)/2,u===d?l=c=0:(f=u-d,c=h>.5?f/(2-u-d):f/(u+d),l=u===r?(o-a)/f+(o<a?6:0):u===o?(a-r)/f+2:(r-o)/f+4,l*=60),i[0]=~~(l+.5),i[1]=~~(c*100+.5),i[2]=~~(h*100+.5)),n&&i.length<4&&(i[3]=1),i},w0=function(t){var e=[],n=[],i=-1;return t.split(Ds).forEach(function(r){var o=r.match(Vr)||[];e.push.apply(e,o),n.push(i+=o.length+1)}),e.c=n,e},np=function(t,e,n){var i="",r=(t+i).match(Ds),o=e?"hsla(":"rgba(",a=0,l,c,h,u;if(!r)return t;if(r=r.map(function(d){return(d=b0(d,e,1))&&o+(e?d[0]+","+d[1]+"%,"+d[2]+"%,"+d[3]:d.join(","))+")"}),n&&(h=w0(t),l=n.c,l.join(i)!==h.c.join(i)))for(c=t.replace(Ds,"1").split(Vr),u=c.length-1;a<u;a++)i+=c[a]+(~l.indexOf(a)?r.shift()||o+"0,0,0,0)":(h.length?h:r.length?r:n).shift());if(!c)for(c=t.split(Ds),u=c.length-1;a<u;a++)i+=c[a]+r[a];return i+c[u]},Ds=(function(){var s="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",t;for(t in zo)s+="|"+t+"\\b";return new RegExp(s+")","gi")})(),db=/hsl[a]?\(/,E0=function(t){var e=t.join(" "),n;if(Ds.lastIndex=0,Ds.test(e))return n=db.test(e),t[1]=np(t[1],n),t[0]=np(t[0],n,w0(t[1])),!0},pa,ni=(function(){var s=Date.now,t=500,e=33,n=s(),i=n,r=1e3/240,o=r,a=[],l,c,h,u,d,f,_=function g(m){var p=s()-i,v=m===!0,x,M,w,S;if((p>t||p<0)&&(n+=p-e),i+=p,w=i-n,x=w-o,(x>0||v)&&(S=++u.frame,d=w-u.time*1e3,u.time=w=w/1e3,o+=x+(x>=r?0:r-x),M=1),v||(l=c(g)),M)for(f=0;f<a.length;f++)a[f](w,d,S,m)};return u={time:0,frame:0,tick:function(){_(!0)},deltaRatio:function(m){return d/(1e3/(m||60))},wake:function(){n0&&(!jh&&sf()&&(Ui=jh=window,rf=Ui.document||{},oi.gsap=qn,(Ui.gsapVersions||(Ui.gsapVersions=[])).push(qn.version),i0(Ol||Ui.GreenSockGlobals||!Ui.gsap&&Ui||{}),M0.forEach(S0)),h=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&u.sleep(),c=h||function(m){return setTimeout(m,o-u.time*1e3+1|0)},pa=1,_(2))},sleep:function(){(h?cancelAnimationFrame:clearTimeout)(l),pa=0,c=fa},lagSmoothing:function(m,p){t=m||1/0,e=Math.min(p||33,t)},fps:function(m){r=1e3/(m||240),o=u.time*1e3+r},add:function(m,p,v){var x=p?function(M,w,S,y){m(M,w,S,y),u.remove(x)}:m;return u.remove(m),a[v?"unshift":"push"](x),oo(),x},remove:function(m,p){~(p=a.indexOf(m))&&a.splice(p,1)&&f>=p&&f--},_listeners:a},u})(),oo=function(){return!pa&&ni.wake()},Se={},pb=/^[\d.\-M][\d.\-,\s]/,mb=/["']/g,gb=function(t){for(var e={},n=t.substr(1,t.length-3).split(":"),i=n[0],r=1,o=n.length,a,l,c;r<o;r++)l=n[r],a=r!==o-1?l.lastIndexOf(","):l.length,c=l.substr(0,a),e[i]=isNaN(c)?c.replace(mb,"").trim():+c,i=l.substr(a+1).trim();return e},_b=function(t){var e=t.indexOf("(")+1,n=t.indexOf(")"),i=t.indexOf("(",e);return t.substring(e,~i&&i<n?t.indexOf(")",n+1):n)},vb=function(t){var e=(t+"").split("("),n=Se[e[0]];return n&&e.length>1&&n.config?n.config.apply(null,~t.indexOf("{")?[gb(e[1])]:_b(t).split(",").map(l0)):Se._CE&&pb.test(t)?Se._CE("",t):n},xb=function(t){return function(e){return 1-t(1-e)}},cr=function(t,e){return t&&(Ze(t)?t:Se[t]||vb(t))||e},gr=function(t,e,n,i){n===void 0&&(n=function(l){return 1-e(1-l)}),i===void 0&&(i=function(l){return l<.5?e(l*2)/2:1-e((1-l)*2)/2});var r={easeIn:e,easeOut:n,easeInOut:i},o;return Hn(t,function(a){Se[a]=oi[a]=r,Se[o=a.toLowerCase()]=n;for(var l in r)Se[o+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=Se[a+"."+l]=r[l]}),r},T0=function(t){return function(e){return e<.5?(1-t(1-e*2))/2:.5+t((e-.5)*2)/2}},Wc=function s(t,e,n){var i=e>=1?e:1,r=(n||(t?.3:.45))/(e<1?e:1),o=r/Qh*(Math.asin(1/i)||0),a=function(h){return h===1?1:i*Math.pow(2,-10*h)*HS((h-o)*r)+1},l=t==="out"?a:t==="in"?function(c){return 1-a(1-c)}:T0(a);return r=Qh/r,l.config=function(c,h){return s(t,c,h)},l},Xc=function s(t,e){e===void 0&&(e=1.70158);var n=function(o){return o?--o*o*((e+1)*o+e)+1:0},i=t==="out"?n:t==="in"?function(r){return 1-n(1-r)}:T0(n);return i.config=function(r){return s(t,r)},i};Hn("Linear,Quad,Cubic,Quart,Quint,Strong",function(s,t){var e=t<5?t+1:t;gr(s+",Power"+(e-1),t?function(n){return Math.pow(n,e)}:function(n){return n},function(n){return 1-Math.pow(1-n,e)},function(n){return n<.5?Math.pow(n*2,e)/2:1-Math.pow((1-n)*2,e)/2})});Se.Linear.easeNone=Se.none=Se.Linear.easeIn;gr("Elastic",Wc("in"),Wc("out"),Wc());(function(s,t){var e=1/t,n=2*e,i=2.5*e,r=function(a){return a<e?s*a*a:a<n?s*Math.pow(a-1.5/t,2)+.75:a<i?s*(a-=2.25/t)*a+.9375:s*Math.pow(a-2.625/t,2)+.984375};gr("Bounce",function(o){return 1-r(1-o)},r)})(7.5625,2.75);gr("Expo",function(s){return Math.pow(2,10*(s-1))*s+s*s*s*s*s*s*(1-s)});gr("Circ",function(s){return-(Qm(1-s*s)-1)});gr("Sine",function(s){return s===1?1:-VS(s*kS)+1});gr("Back",Xc("in"),Xc("out"),Xc());Se.SteppedEase=Se.steps=oi.SteppedEase={config:function(t,e){t===void 0&&(t=1);var n=1/t,i=t+(e?0:1),r=e?1:0,o=1-Ie;return function(a){return((i*ba(0,o,a)|0)+r)*n}}};ha.ease=Se["quad.out"];Hn("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(s){return lf+=s+","+s+"Params,"});var A0=function(t,e){this.id=GS++,t._gsap=this,this.target=t,this.harness=e,this.get=e?e.get:o0,this.set=e?e.getSetter:pf},ma=(function(){function s(e){this.vars=e,this._delay=+e.delay||0,(this._repeat=e.repeat===1/0?-2:e.repeat||0)&&(this._rDelay=e.repeatDelay||0,this._yoyo=!!e.yoyo||!!e.yoyoEase),this._ts=1,ro(this,+e.duration,1,1),this.data=e.data,Be&&(this._ctx=Be,Be.data.push(this)),pa||ni.wake()}var t=s.prototype;return t.delay=function(n){return n||n===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+n-this._delay),this._delay=n,this):this._delay},t.duration=function(n){return arguments.length?this.totalDuration(this._repeat>0?n+(n+this._rDelay)*this._repeat:n):this.totalDuration()&&this._dur},t.totalDuration=function(n){return arguments.length?(this._dirty=0,ro(this,this._repeat<0?n:(n-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},t.totalTime=function(n,i){if(oo(),!arguments.length)return this._tTime;var r=this._dp;if(r&&r.smoothChildTiming&&this._ts){for(sc(this,n),!r._dp||r.parent||u0(r,this);r&&r.parent;)r.parent._time!==r._start+(r._ts>=0?r._tTime/r._ts:(r.totalDuration()-r._tTime)/-r._ts)&&r.totalTime(r._tTime,!0),r=r.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&n<this._tDur||this._ts<0&&n>0||!this._tDur&&!n)&&Fi(this._dp,this,this._start-this._delay)}return(this._tTime!==n||!this._dur&&!i||this._initted&&Math.abs(this._zTime)===Ie||!this._initted&&this._dur&&n||!n&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=n),a0(this,n,i)),this},t.time=function(n,i){return arguments.length?this.totalTime(Math.min(this.totalDuration(),n+jd(this))%(this._dur+this._rDelay)||(n?this._dur:0),i):this._time},t.totalProgress=function(n,i){return arguments.length?this.totalTime(this.totalDuration()*n,i):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},t.progress=function(n,i){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-n:n)+jd(this),i):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},t.iteration=function(n,i){var r=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(n-1)*r,i):this._repeat?so(this._tTime,r)+1:1},t.timeScale=function(n,i){if(!arguments.length)return this._rts===-Ie?0:this._rts;if(this._rts===n)return this;var r=this.parent&&this._ts?Bl(this.parent._time,this):this._tTime,o=this._rts<0;this._rts=+n||0,this._ts=this._ps||n===-Ie?0:this._rts;var a=this.totalDuration();return(o!==this._rts<0||r>0&&r<a)&&this.totalTime(ba(-Math.abs(this._delay),a,r),i!==!1),ic(this),jS(this)},t.paused=function(n){if(!arguments.length)return this._ps;if(this._ps!==n)if(this._ps=n,n)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{oo(),this._ts=this._rts;var i=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,r=this.progress()===1&&Math.abs(this._zTime)!==Ie,o;if(r)for(this._tTime-=Ie,o=this._first;o;){if(!o._dur&&o._zTime<0&&o._ts&&o._start<=i+Ie){r=!1;break}o=o._next}this.totalTime(i,r)}return this},t.startTime=function(n){if(arguments.length){this._start=We(n);var i=this.parent||this._dp;return i&&(i._sort||!this.parent)&&Fi(i,this,this._start-this._delay),this}return this._start},t.endTime=function(n){return this._start+(Vn(n)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},t.rawTime=function(n){var i=this.parent||this._dp;return i?n&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?Bl(i.rawTime(n),this):this._tTime:this._tTime},t.revert=function(n){n===void 0&&(n=KS);var i=bn;return bn=n,hf(this)&&(this.timeline&&this.timeline.revert(n),this.totalTime(-.01,n.suppressEvents)),this.data!=="nested"&&n.kill!==!1&&this.kill(),bn=i,this},t.globalTime=function(n){for(var i=this,r=arguments.length?n:i.rawTime();i;)r=i._start+r/(Math.abs(i._ts)||1),i=i._dp;return!this.parent&&this._sat?this._sat.globalTime(n):r},t.repeat=function(n){return arguments.length?(this._repeat=n===1/0?-2:n,tp(this)):this._repeat===-2?1/0:this._repeat},t.repeatDelay=function(n){if(arguments.length){var i=this._time;return this._rDelay=n,tp(this),i?this.time(i):this}return this._rDelay},t.yoyo=function(n){return arguments.length?(this._yoyo=n,this):this._yoyo},t.seek=function(n,i){return this.totalTime(ui(this,n),Vn(i))},t.restart=function(n,i){return this.play().totalTime(n?-this._delay:0,Vn(i)),this._dur||(this._zTime=-Ie),this},t.play=function(n,i){return n!=null&&this.seek(n,i),this.reversed(!1).paused(!1)},t.reverse=function(n,i){return n!=null&&this.seek(n||this.totalDuration(),i),this.reversed(!0).paused(!1)},t.pause=function(n,i){return n!=null&&this.seek(n,i),this.paused(!0)},t.resume=function(){return this.paused(!1)},t.reversed=function(n){return arguments.length?(!!n!==this.reversed()&&this.timeScale(-this._rts||(n?-Ie:0)),this):this._rts<0},t.invalidate=function(){return this._initted=this._act=0,this._zTime=-Ie,this},t.isActive=function(){var n=this.parent||this._dp,i=this._start,r;return!!(!n||this._ts&&this._initted&&n.isActive()&&(r=n.rawTime(!0))>=i&&r<this.endTime(!0)-Ie)},t.eventCallback=function(n,i,r){var o=this.vars;return arguments.length>1?(i?(o[n]=i,r&&(o[n+"Params"]=r),n==="onUpdate"&&(this._onUpdate=i)):delete o[n],this):o[n]},t.then=function(n){var i=this,r=i._prom;return new Promise(function(o){var a=Ze(n)?n:c0,l=function(){var h=i.then;i.then=null,r&&r(),Ze(a)&&(a=a(i))&&(a.then||a===i)&&(i.then=h),o(a),i.then=h};i._initted&&i.totalProgress()===1&&i._ts>=0||!i._tTime&&i._ts<0?l():i._prom=l})},t.kill=function(){Fo(this)},s})();ai(ma.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-Ie,_prom:0,_ps:!1,_rts:1});var Gn=(function(s){Jm(t,s);function t(n,i){var r;return n===void 0&&(n={}),r=s.call(this,n)||this,r.labels={},r.smoothChildTiming=!!n.smoothChildTiming,r.autoRemoveChildren=!!n.autoRemoveChildren,r._sort=Vn(n.sortChildren),Xe&&Fi(n.parent||Xe,ji(r),i),n.reversed&&r.reverse(),n.paused&&r.paused(!0),n.scrollTrigger&&f0(ji(r),n.scrollTrigger),r}var e=t.prototype;return e.to=function(i,r,o){return Zo(0,arguments,this),this},e.from=function(i,r,o){return Zo(1,arguments,this),this},e.fromTo=function(i,r,o,a){return Zo(2,arguments,this),this},e.set=function(i,r,o){return r.duration=0,r.parent=this,qo(r).repeatDelay||(r.repeat=0),r.immediateRender=!!r.immediateRender,new tn(i,r,ui(this,o),1),this},e.call=function(i,r,o){return Fi(this,tn.delayedCall(0,i,r),o)},e.staggerTo=function(i,r,o,a,l,c,h){return o.duration=r,o.stagger=o.stagger||a,o.onComplete=c,o.onCompleteParams=h,o.parent=this,new tn(i,o,ui(this,l)),this},e.staggerFrom=function(i,r,o,a,l,c,h){return o.runBackwards=1,qo(o).immediateRender=Vn(o.immediateRender),this.staggerTo(i,r,o,a,l,c,h)},e.staggerFromTo=function(i,r,o,a,l,c,h,u){return a.startAt=o,qo(a).immediateRender=Vn(a.immediateRender),this.staggerTo(i,r,a,l,c,h,u)},e.render=function(i,r,o){var a=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,h=i<=0?0:We(i),u=this._zTime<0!=i<0&&(this._initted||!c),d,f,_,g,m,p,v,x,M,w,S,y;if(this!==Xe&&h>l&&i>=0&&(h=l),h!==this._tTime||o||u){if(a!==this._time&&c&&(h+=this._time-a,i+=this._time-a),d=h,M=this._start,x=this._ts,p=!x,u&&(c||(a=this._zTime),(i||!r)&&(this._zTime=i)),this._repeat){if(S=this._yoyo,m=c+this._rDelay,this._repeat<-1&&i<0)return this.totalTime(m*100+i,r,o);if(d=We(h%m),h===l?(g=this._repeat,d=c):(w=We(h/m),g=~~w,g&&g===w&&(d=c,g--),d>c&&(d=c)),w=so(this._tTime,m),!a&&this._tTime&&w!==g&&this._tTime-w*m-this._dur<=0&&(w=g),S&&g&1&&(d=c-d,y=1),g!==w&&!this._lock){var b=S&&w&1,T=b===(S&&g&1);if(g<w&&(b=!b),a=b?0:h%c?c:h,this._lock=1,this.render(a||(y?0:We(g*m)),r,!c)._lock=0,this._tTime=h,!r&&this.parent&&ii(this,"onRepeat"),this.vars.repeatRefresh&&!y&&(this.invalidate()._lock=1,w=g),a&&a!==this._time||p!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,T&&(this._lock=2,a=b?c:-1e-4,this.render(a,!0),this.vars.repeatRefresh&&!y&&this.invalidate()),this._lock=0,!this._ts&&!p)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(v=ib(this,We(a),We(d)),v&&(h-=d-(d=v._start))),this._tTime=h,this._time=d,this._act=!!x,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=i,a=0),!a&&h&&c&&!r&&!w&&(ii(this,"onStart"),this._tTime!==h))return this;if(d>=a&&i>=0)for(f=this._first;f;){if(_=f._next,(f._act||d>=f._start)&&f._ts&&v!==f){if(f.parent!==this)return this.render(i,r,o);if(f.render(f._ts>0?(d-f._start)*f._ts:(f._dirty?f.totalDuration():f._tDur)+(d-f._start)*f._ts,r,o),d!==this._time||!this._ts&&!p){v=0,_&&(h+=this._zTime=-Ie);break}}f=_}else{f=this._last;for(var C=i<0?i:d;f;){if(_=f._prev,(f._act||C<=f._end)&&f._ts&&v!==f){if(f.parent!==this)return this.render(i,r,o);if(f.render(f._ts>0?(C-f._start)*f._ts:(f._dirty?f.totalDuration():f._tDur)+(C-f._start)*f._ts,r,o||bn&&hf(f)),d!==this._time||!this._ts&&!p){v=0,_&&(h+=this._zTime=C?-Ie:Ie);break}}f=_}}if(v&&!r&&(this.pause(),v.render(d>=a?0:-Ie)._zTime=d>=a?1:-1,this._ts))return this._start=M,ic(this),this.render(i,r,o);this._onUpdate&&!r&&ii(this,"onUpdate",!0),(h===l&&this._tTime>=this.totalDuration()||!h&&a)&&(M===this._start||Math.abs(x)!==Math.abs(this._ts))&&(this._lock||((i||!c)&&(h===l&&this._ts>0||!h&&this._ts<0)&&Us(this,1),!r&&!(i<0&&!a)&&(h||a||!l)&&(ii(this,h===l&&i>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(h<l&&this.timeScale()>0)&&this._prom())))}return this},e.add=function(i,r){var o=this;if(us(r)||(r=ui(this,r,i)),!(i instanceof ma)){if(Ln(i))return i.forEach(function(a){return o.add(a,r)}),this;if(vn(i))return this.addLabel(i,r);if(Ze(i))i=tn.delayedCall(0,i);else return this}return this!==i?Fi(this,i,r):this},e.getChildren=function(i,r,o,a){i===void 0&&(i=!0),r===void 0&&(r=!0),o===void 0&&(o=!0),a===void 0&&(a=-di);for(var l=[],c=this._first;c;)c._start>=a&&(c instanceof tn?r&&l.push(c):(o&&l.push(c),i&&l.push.apply(l,c.getChildren(!0,r,o)))),c=c._next;return l},e.getById=function(i){for(var r=this.getChildren(1,1,1),o=r.length;o--;)if(r[o].vars.id===i)return r[o]},e.remove=function(i){return vn(i)?this.removeLabel(i):Ze(i)?this.killTweensOf(i):(i.parent===this&&nc(this,i),i===this._recent&&(this._recent=this._last),lr(this))},e.totalTime=function(i,r){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=We(ni.time-(this._ts>0?i/this._ts:(this.totalDuration()-i)/-this._ts))),s.prototype.totalTime.call(this,i,r),this._forcing=0,this):this._tTime},e.addLabel=function(i,r){return this.labels[i]=ui(this,r),this},e.removeLabel=function(i){return delete this.labels[i],this},e.addPause=function(i,r,o){var a=tn.delayedCall(0,r||fa,o);return a.data="isPause",this._hasPause=1,Fi(this,a,ui(this,i))},e.removePause=function(i){var r=this._first;for(i=ui(this,i);r;)r._start===i&&r.data==="isPause"&&Us(r),r=r._next},e.killTweensOf=function(i,r,o){for(var a=this.getTweensOf(i,o),l=a.length;l--;)Rs!==a[l]&&a[l].kill(i,r);return this},e.getTweensOf=function(i,r){for(var o=[],a=pi(i),l=this._first,c=us(r),h;l;)l instanceof tn?$S(l._targets,a)&&(c?(!Rs||l._initted&&l._ts)&&l.globalTime(0)<=r&&l.globalTime(l.totalDuration())>r:!r||l.isActive())&&o.push(l):(h=l.getTweensOf(a,r)).length&&o.push.apply(o,h),l=l._next;return o},e.tweenTo=function(i,r){r=r||{};var o=this,a=ui(o,i),l=r,c=l.startAt,h=l.onStart,u=l.onStartParams,d=l.immediateRender,f,_=tn.to(o,ai({ease:r.ease||"none",lazy:!1,immediateRender:!1,time:a,overwrite:"auto",duration:r.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale())||Ie,onStart:function(){if(o.pause(),!f){var m=r.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale());_._dur!==m&&ro(_,m,0,1).render(_._time,!0,!0),f=1}h&&h.apply(_,u||[])}},r));return d?_.render(0):_},e.tweenFromTo=function(i,r,o){return this.tweenTo(r,ai({startAt:{time:ui(this,i)}},o))},e.recent=function(){return this._recent},e.nextLabel=function(i){return i===void 0&&(i=this._time),ep(this,ui(this,i))},e.previousLabel=function(i){return i===void 0&&(i=this._time),ep(this,ui(this,i),1)},e.currentLabel=function(i){return arguments.length?this.seek(i,!0):this.previousLabel(this._time+Ie)},e.shiftChildren=function(i,r,o){o===void 0&&(o=0);var a=this._first,l=this.labels,c;for(i=We(i);a;)a._start>=o&&(a._start+=i,a._end+=i),a=a._next;if(r)for(c in l)l[c]>=o&&(l[c]+=i);return lr(this)},e.invalidate=function(i){var r=this._first;for(this._lock=0;r;)r.invalidate(i),r=r._next;return s.prototype.invalidate.call(this,i)},e.clear=function(i){i===void 0&&(i=!0);for(var r=this._first,o;r;)o=r._next,this.remove(r),r=o;return this._dp&&(this._time=this._tTime=this._pTime=0),i&&(this.labels={}),lr(this)},e.totalDuration=function(i){var r=0,o=this,a=o._last,l=di,c,h,u;if(arguments.length)return o.timeScale((o._repeat<0?o.duration():o.totalDuration())/(o.reversed()?-i:i));if(o._dirty){for(u=o.parent;a;)c=a._prev,a._dirty&&a.totalDuration(),h=a._start,h>l&&o._sort&&a._ts&&!o._lock?(o._lock=1,Fi(o,a,h-a._delay,1)._lock=0):l=h,h<0&&a._ts&&(r-=h,(!u&&!o._dp||u&&u.smoothChildTiming)&&(o._start+=We(h/o._ts),o._time-=h,o._tTime-=h),o.shiftChildren(-h,!1,-1/0),l=0),a._end>r&&a._ts&&(r=a._end),a=c;ro(o,o===Xe&&o._time>r?o._time:r,1,1),o._dirty=0}return o._tDur},t.updateRoot=function(i){if(Xe._ts&&(a0(Xe,Bl(i,Xe)),r0=ni.frame),ni.frame>=Jd){Jd+=ri.autoSleep||120;var r=Xe._first;if((!r||!r._ts)&&ri.autoSleep&&ni._listeners.length<2){for(;r&&!r._ts;)r=r._next;r||ni.sleep()}}},t})(ma);ai(Gn.prototype,{_lock:0,_hasPause:0,_forcing:0});var yb=function(t,e,n,i,r,o,a){var l=new Wn(this._pt,t,e,0,1,D0,null,r),c=0,h=0,u,d,f,_,g,m,p,v;for(l.b=n,l.e=i,n+="",i+="",(p=~i.indexOf("random("))&&(i=da(i)),o&&(v=[n,i],o(v,t,e),n=v[0],i=v[1]),d=n.match(Gc)||[];u=Gc.exec(i);)_=u[0],g=i.substring(c,u.index),f?f=(f+1)%5:g.substr(-5)==="rgba("&&(f=1),_!==d[h++]&&(m=parseFloat(d[h-1])||0,l._pt={_next:l._pt,p:g||h===1?g:",",s:m,c:_.charAt(1)==="="?Zr(m,_)-m:parseFloat(_)-m,m:f&&f<4?Math.round:0},c=Gc.lastIndex);return l.c=c<i.length?i.substring(c,i.length):"",l.fp=a,(e0.test(i)||p)&&(l.e=0),this._pt=l,l},uf=function(t,e,n,i,r,o,a,l,c,h){Ze(i)&&(i=i(r||0,t,o));var u=t[e],d=n!=="get"?n:Ze(u)?c?t[e.indexOf("set")||!Ze(t["get"+e.substr(3)])?e:"get"+e.substr(3)](c):t[e]():u,f=Ze(u)?c?Eb:P0:df,_;if(vn(i)&&(~i.indexOf("random(")&&(i=da(i)),i.charAt(1)==="="&&(_=Zr(d,i)+(Rn(d)||0),(_||_===0)&&(i=_))),!h||d!==i||ru)return!isNaN(d*i)&&i!==""?(_=new Wn(this._pt,t,e,+d||0,i-(d||0),typeof u=="boolean"?Ab:L0,0,f),c&&(_.fp=c),a&&_.modifier(a,this,t),this._pt=_):(!u&&!(e in t)&&of(e,i),yb.call(this,t,e,d,i,f,l||ri.stringFilter,c))},Mb=function(t,e,n,i,r){if(Ze(t)&&(t=Ko(t,r,e,n,i)),!Hi(t)||t.style&&t.nodeType||Ln(t)||jm(t))return vn(t)?Ko(t,r,e,n,i):t;var o={},a;for(a in t)o[a]=Ko(t[a],r,e,n,i);return o},R0=function(t,e,n,i,r,o){var a,l,c,h;if(Qn[t]&&(a=new Qn[t]).init(r,a.rawVars?e[t]:Mb(e[t],i,r,o,n),n,i,o)!==!1&&(n._pt=l=new Wn(n._pt,r,t,0,1,a.render,a,0,a.priority),n!==Hr))for(c=n._ptLookup[n._targets.indexOf(r)],h=a._props.length;h--;)c[a._props[h]]=l;return a},Rs,ru,ff=function s(t,e,n){var i=t.vars,r=i.ease,o=i.startAt,a=i.immediateRender,l=i.lazy,c=i.onUpdate,h=i.runBackwards,u=i.yoyoEase,d=i.keyframes,f=i.autoRevert,_=t._dur,g=t._startAt,m=t._targets,p=t.parent,v=p&&p.data==="nested"?p.vars.targets:m,x=t._overwrite==="auto"&&!ef,M=t.timeline,w=i.easeReverse||u,S,y,b,T,C,L,D,O,P,I,F,G,tt;if(M&&(!d||!r)&&(r="none"),t._ease=cr(r,ha.ease),t._rEase=w&&(cr(w)||t._ease),t._from=!M&&!!i.runBackwards,t._from&&(t.ratio=1),!M||d&&!i.stagger){if(O=m[0]?ar(m[0]).harness:0,G=O&&i[O.prop],S=zl(i,af),g&&(g._zTime<0&&g.progress(1),e<0&&h&&a&&!f?g.render(-1,!0):g.revert(h&&_?vl:ZS),g._lazy=0),o){if(Us(t._startAt=tn.set(m,ai({data:"isStart",overwrite:!1,parent:p,immediateRender:!0,lazy:!g&&Vn(l),startAt:null,delay:0,onUpdate:c&&function(){return ii(t,"onUpdate")},stagger:0},o))),t._startAt._dp=0,t._startAt._sat=t,e<0&&(bn||!a&&!f)&&t._startAt.revert(vl),a&&_&&e<=0&&n<=0){e&&(t._zTime=e);return}}else if(h&&_&&!g){if(e&&(a=!1),b=ai({overwrite:!1,data:"isFromStart",lazy:a&&!g&&Vn(l),immediateRender:a,stagger:0,parent:p},S),G&&(b[O.prop]=G),Us(t._startAt=tn.set(m,b)),t._startAt._dp=0,t._startAt._sat=t,e<0&&(bn?t._startAt.revert(vl):t._startAt.render(-1,!0)),t._zTime=e,!a)s(t._startAt,Ie,Ie);else if(!e)return}for(t._pt=t._ptCache=0,l=_&&Vn(l)||l&&!_,y=0;y<m.length;y++){if(C=m[y],D=C._gsap||cf(m)[y]._gsap,t._ptLookup[y]=I={},tu[D.id]&&Ls.length&&Fl(),F=v===m?y:v.indexOf(C),O&&(P=new O).init(C,G||S,t,F,v)!==!1&&(t._pt=T=new Wn(t._pt,C,P.name,0,1,P.render,P,0,P.priority),P._props.forEach(function(H){I[H]=T}),P.priority&&(L=1)),!O||G)for(b in S)Qn[b]&&(P=R0(b,S,t,F,C,v))?P.priority&&(L=1):I[b]=T=uf.call(t,C,b,"get",S[b],F,v,0,i.stringFilter);t._op&&t._op[y]&&t.kill(C,t._op[y]),x&&t._pt&&(Rs=t,Xe.killTweensOf(C,I,t.globalTime(e)),tt=!t.parent,Rs=0),t._pt&&l&&(tu[D.id]=1)}L&&I0(t),t._onInit&&t._onInit(t)}t._onUpdate=c,t._initted=(!t._op||t._pt)&&!tt,d&&e<=0&&M.render(di,!0,!0)},Sb=function(t,e,n,i,r,o,a,l){var c=(t._pt&&t._ptCache||(t._ptCache={}))[e],h,u,d,f;if(!c)for(c=t._ptCache[e]=[],d=t._ptLookup,f=t._targets.length;f--;){if(h=d[f][e],h&&h.d&&h.d._pt)for(h=h.d._pt;h&&h.p!==e&&h.fp!==e;)h=h._next;if(!h)return ru=1,t.vars[e]="+=0",ff(t,a),ru=0,l?ua(e+" not eligible for reset. Try splitting into individual properties"):1;c.push(h)}for(f=c.length;f--;)u=c[f],h=u._pt||u,h.s=(i||i===0)&&!r?i:h.s+(i||0)+o*h.c,h.c=n-h.s,u.e&&(u.e=$e(n)+Rn(u.e)),u.b&&(u.b=h.s+Rn(u.b))},bb=function(t,e){var n=t[0]?ar(t[0]).harness:0,i=n&&n.aliases,r,o,a,l;if(!i)return e;r=io({},e);for(o in i)if(o in r)for(l=i[o].split(","),a=l.length;a--;)r[l[a]]=r[o];return r},wb=function(t,e,n,i){var r=e.ease||i||"power1.inOut",o,a;if(Ln(e))a=n[t]||(n[t]=[]),e.forEach(function(l,c){return a.push({t:c/(e.length-1)*100,v:l,e:r})});else for(o in e)a=n[o]||(n[o]=[]),o==="ease"||a.push({t:parseFloat(t),v:e[o],e:r})},Ko=function(t,e,n,i,r){return Ze(t)?t.call(e,n,i,r):vn(t)&&~t.indexOf("random(")?da(t):t},Gl=lf+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",C0={};Hn(Gl+",id,stagger,delay,duration,paused,scrollTrigger",function(s){return C0[s]=1});Gl=Gl.split(",");var tn=(function(s){Jm(t,s);function t(n,i,r,o){var a;typeof i=="number"&&(r.duration=i,i=r,r=null),a=s.call(this,o?i:qo(i))||this;var l=a.vars,c=l.duration,h=l.delay,u=l.immediateRender,d=l.stagger,f=l.overwrite,_=l.keyframes,g=l.defaults,m=l.scrollTrigger,p=i.parent||Xe,v=(Ln(n)||jm(n)?us(n[0]):"length"in i)?[n]:pi(n),x,M,w,S,y,b,T,C;if(a._targets=v.length?cf(v):ua("GSAP target "+n+" not found. https://gsap.com",!ri.nullTargetWarn)||[],a._ptLookup=[],a._overwrite=f,_||d||rl(c)||rl(h)){i=a.vars;var L=i.easeReverse||i.yoyoEase;if(x=a.timeline=new Gn({data:"nested",defaults:g||{},targets:p&&p.data==="nested"?p.vars.targets:v}),x.kill(),x.parent=x._dp=ji(a),x._start=0,d||rl(c)||rl(h)){if(S=v.length,T=d&&g0(d),Hi(d))for(y in d)~Gl.indexOf(y)&&(C||(C={}),C[y]=d[y]);for(M=0;M<S;M++)w=zl(i,C0),w.stagger=0,L&&(w.easeReverse=L),C&&io(w,C),b=v[M],w.duration=+Ko(c,ji(a),M,b,v),w.delay=(+Ko(h,ji(a),M,b,v)||0)-a._delay,!d&&S===1&&w.delay&&(a._delay=h=w.delay,a._start+=h,w.delay=0),x.to(b,w,T?T(M,b,v):0),x._ease=Se.none;x.duration()?c=h=0:a.timeline=0}else if(_){qo(ai(x.vars.defaults,{ease:"none"})),x._ease=cr(_.ease||i.ease||"none");var D=0,O,P,I;if(Ln(_))_.forEach(function(F){return x.to(v,F,">")}),x.duration();else{w={};for(y in _)y==="ease"||y==="easeEach"||wb(y,_[y],w,_.easeEach);for(y in w)for(O=w[y].sort(function(F,G){return F.t-G.t}),D=0,M=0;M<O.length;M++)P=O[M],I={ease:P.e,duration:(P.t-(M?O[M-1].t:0))/100*c},I[y]=P.v,x.to(v,I,D),D+=I.duration;x.duration()<c&&x.to({},{duration:c-x.duration()})}}c||a.duration(c=x.duration())}else a.timeline=0;return f===!0&&!ef&&(Rs=ji(a),Xe.killTweensOf(v),Rs=0),Fi(p,ji(a),r),i.reversed&&a.reverse(),i.paused&&a.paused(!0),(u||!c&&!_&&a._start===We(p._time)&&Vn(u)&&tb(ji(a))&&p.data!=="nested")&&(a._tTime=-Ie,a.render(Math.max(0,-h)||0)),m&&f0(ji(a),m),a}var e=t.prototype;return e.render=function(i,r,o){var a=this._time,l=this._tDur,c=this._dur,h=i<0,u=i>l-Ie&&!h?l:i<Ie?0:i,d,f,_,g,m,p,v,x;if(!c)nb(this,i,r,o);else if(u!==this._tTime||!i||o||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==h||this._lazy){if(d=u,x=this.timeline,this._repeat){if(g=c+this._rDelay,this._repeat<-1&&h)return this.totalTime(g*100+i,r,o);if(d=We(u%g),u===l?(_=this._repeat,d=c):(m=We(u/g),_=~~m,_&&_===m?(d=c,_--):d>c&&(d=c)),p=this._yoyo&&_&1,p&&(d=c-d),m=so(this._tTime,g),d===a&&!o&&this._initted&&_===m)return this._tTime=u,this;_!==m&&this.vars.repeatRefresh&&!p&&!this._lock&&d!==g&&this._initted&&(this._lock=o=1,this.render(We(g*_),!0).invalidate()._lock=0)}if(!this._initted){if(d0(this,h?i:d,o,r,u))return this._tTime=0,this;if(a!==this._time&&!(o&&this.vars.repeatRefresh&&_!==m))return this;if(c!==this._dur)return this.render(i,r,o)}if(this._rEase){var M=d<a;if(M!==this._inv){var w=M?a:c-a;this._inv=M,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=a,this._invRecip=w?(M?-1:1)/w:0,this._invScale=M?-this.ratio:1-this.ratio,this._invEase=M?this._rEase:this._ease}this.ratio=v=this._invRatio+this._invScale*this._invEase((d-this._invTime)*this._invRecip)}else this.ratio=v=this._ease(d/c);if(this._from&&(this.ratio=v=1-v),this._tTime=u,this._time=d,!this._act&&this._ts&&(this._act=1,this._lazy=0),!a&&u&&!r&&!m&&(ii(this,"onStart"),this._tTime!==u))return this;for(f=this._pt;f;)f.r(v,f.d),f=f._next;x&&x.render(i<0?i:x._dur*x._ease(d/this._dur),r,o)||this._startAt&&(this._zTime=i),this._onUpdate&&!r&&(h&&eu(this,i,r,o),ii(this,"onUpdate")),this._repeat&&_!==m&&this.vars.onRepeat&&!r&&this.parent&&ii(this,"onRepeat"),(u===this._tDur||!u)&&this._tTime===u&&(h&&!this._onUpdate&&eu(this,i,!0,!0),(i||!c)&&(u===this._tDur&&this._ts>0||!u&&this._ts<0)&&Us(this,1),!r&&!(h&&!a)&&(u||a||p)&&(ii(this,u===l?"onComplete":"onReverseComplete",!0),this._prom&&!(u<l&&this.timeScale()>0)&&this._prom()))}return this},e.targets=function(){return this._targets},e.invalidate=function(i){return(!i||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(i),s.prototype.invalidate.call(this,i)},e.resetTo=function(i,r,o,a,l){pa||ni.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),h;return this._initted||ff(this,c),h=this._ease(c/this._dur),Sb(this,i,r,o,a,h,c,l)?this.resetTo(i,r,o,a,1):(sc(this,0),this.parent||h0(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},e.kill=function(i,r){if(r===void 0&&(r="all"),!i&&(!r||r==="all"))return this._lazy=this._pt=0,this.parent?Fo(this):this.scrollTrigger&&this.scrollTrigger.kill(!!bn),this;if(this.timeline){var o=this.timeline.totalDuration();return this.timeline.killTweensOf(i,r,Rs&&Rs.vars.overwrite!==!0)._first||Fo(this),this.parent&&o!==this.timeline.totalDuration()&&ro(this,this._dur*this.timeline._tDur/o,0,1),this}var a=this._targets,l=i?pi(i):a,c=this._ptLookup,h=this._pt,u,d,f,_,g,m,p;if((!r||r==="all")&&QS(a,l))return r==="all"&&(this._pt=0),Fo(this);for(u=this._op=this._op||[],r!=="all"&&(vn(r)&&(g={},Hn(r,function(v){return g[v]=1}),r=g),r=bb(a,r)),p=a.length;p--;)if(~l.indexOf(a[p])){d=c[p],r==="all"?(u[p]=r,_=d,f={}):(f=u[p]=u[p]||{},_=r);for(g in _)m=d&&d[g],m&&((!("kill"in m.d)||m.d.kill(g)===!0)&&nc(this,m,"_pt"),delete d[g]),f!=="all"&&(f[g]=1)}return this._initted&&!this._pt&&h&&Fo(this),this},t.to=function(i,r){return new t(i,r,arguments[2])},t.from=function(i,r){return Zo(1,arguments)},t.delayedCall=function(i,r,o,a){return new t(r,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:i,onComplete:r,onReverseComplete:r,onCompleteParams:o,onReverseCompleteParams:o,callbackScope:a})},t.fromTo=function(i,r,o){return Zo(2,arguments)},t.set=function(i,r){return r.duration=0,r.repeatDelay||(r.repeat=0),new t(i,r)},t.killTweensOf=function(i,r,o){return Xe.killTweensOf(i,r,o)},t})(ma);ai(tn.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});Hn("staggerTo,staggerFrom,staggerFromTo",function(s){tn[s]=function(){var t=new Gn,e=nu.call(arguments,0);return e.splice(s==="staggerFromTo"?5:4,0,0),t[s].apply(t,e)}});var df=function(t,e,n){return t[e]=n},P0=function(t,e,n){return t[e](n)},Eb=function(t,e,n,i){return t[e](i.fp,n)},Tb=function(t,e,n){return t.setAttribute(e,n)},pf=function(t,e){return Ze(t[e])?P0:nf(t[e])&&t.setAttribute?Tb:df},L0=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e6)/1e6,e)},Ab=function(t,e){return e.set(e.t,e.p,!!(e.s+e.c*t),e)},D0=function(t,e){var n=e._pt,i="";if(!t&&e.b)i=e.b;else if(t===1&&e.e)i=e.e;else{for(;n;)i=n.p+(n.m?n.m(n.s+n.c*t):Math.round((n.s+n.c*t)*1e4)/1e4)+i,n=n._next;i+=e.c}e.set(e.t,e.p,i,e)},mf=function(t,e){for(var n=e._pt;n;)n.r(t,n.d),n=n._next},Rb=function(t,e,n,i){for(var r=this._pt,o;r;)o=r._next,r.p===i&&r.modifier(t,e,n),r=o},Cb=function(t){for(var e=this._pt,n,i;e;)i=e._next,e.p===t&&!e.op||e.op===t?nc(this,e,"_pt"):e.dep||(n=1),e=i;return!n},Pb=function(t,e,n,i){i.mSet(t,e,i.m.call(i.tween,n,i.mt),i)},I0=function(t){for(var e=t._pt,n,i,r,o;e;){for(n=e._next,i=r;i&&i.pr>e.pr;)i=i._next;(e._prev=i?i._prev:o)?e._prev._next=e:r=e,(e._next=i)?i._prev=e:o=e,e=n}t._pt=r},Wn=(function(){function s(e,n,i,r,o,a,l,c,h){this.t=n,this.s=r,this.c=o,this.p=i,this.r=a||L0,this.d=l||this,this.set=c||df,this.pr=h||0,this._next=e,e&&(e._prev=this)}var t=s.prototype;return t.modifier=function(n,i,r){this.mSet=this.mSet||this.set,this.set=Pb,this.m=n,this.mt=r,this.tween=i},s})();Hn(lf+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(s){return af[s]=1});oi.TweenMax=oi.TweenLite=tn;oi.TimelineLite=oi.TimelineMax=Gn;Xe=new Gn({sortChildren:!1,defaults:ha,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});ri.stringFilter=E0;var hr=[],yl={},Lb=[],ip=0,Db=0,Yc=function(t){return(yl[t]||Lb).map(function(e){return e()})},ga=function(){var t=Date.now(),e=[];t-ip>2&&(Yc("matchMediaInit"),hr.forEach(function(n){var i=n.queries,r=n.conditions,o,a,l,c;for(a in i)o=Ui.matchMedia(i[a]).matches,o&&(l=1),o!==r[a]&&(r[a]=o,c=1);c&&(n.revert(),l&&e.push(n))}),Yc("matchMediaRevert"),e.forEach(function(n){return n.onMatch(n,function(i){return n.add(null,i)})}),ip=t,Yc("matchMedia"))},N0=(function(){function s(e,n){this.selector=n&&iu(n),this.data=[],this._r=[],this.isReverted=!1,this.id=Db++,e&&this.add(e)}var t=s.prototype;return t.add=function(n,i,r){Ze(n)&&(r=i,i=n,n=Ze);var o=this,a=function(){var c=Be,h=o.selector,u;return c&&c!==o&&c.data.push(o),r&&(o.selector=iu(r)),Be=o,u=i.apply(o,arguments),Ze(u)&&o._r.push(u),Be=c,o.selector=h,o.isReverted=!1,u};return o.last=a,n===Ze?a(o,function(l){return o.add(null,l)}):n?o[n]=a:a},t.ignore=function(n){var i=Be;Be=null,n(this),Be=i},t.getTweens=function(){var n=[];return this.data.forEach(function(i){return i instanceof s?n.push.apply(n,i.getTweens()):i instanceof tn&&!(i.parent&&i.parent.data==="nested")&&n.push(i)}),n},t.clear=function(){this._r.length=this.data.length=0},t.kill=function(n,i){var r=this;if(n?(function(){for(var a=r.getTweens(),l=r.data.length,c;l--;)c=r.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(h){return a.splice(a.indexOf(h),1)}));for(a.map(function(h){return{g:h._dur||h._delay||h._sat&&!h._sat.vars.immediateRender?h.globalTime(0):-1/0,t:h}}).sort(function(h,u){return u.g-h.g||-1/0}).forEach(function(h){return h.t.revert(n)}),l=r.data.length;l--;)c=r.data[l],c instanceof Gn?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof tn)&&c.revert&&c.revert(n);r._r.forEach(function(h){return h(n,r)}),r.isReverted=!0})():this.data.forEach(function(a){return a.kill&&a.kill()}),this.clear(),i){for(var o=hr.length;o--;)hr[o].id===this.id&&hr.splice(o,1);this._mqs&&this._mqs.forEach(function(a){return a.removeListener?a.removeListener(ga):a.removeEventListener("change",ga)}),this._mqs=null}},t.revert=function(n){this.kill(n||{})},s})(),Ib=(function(){function s(e){this.contexts=[],this.scope=e,Be&&Be.data.push(this)}var t=s.prototype;return t.add=function(n,i,r){Hi(n)||(n={matches:n});var o=new N0(0,r||this.scope),a=o.conditions={},l,c,h;Be&&!o.selector&&(o.selector=Be.selector),this.contexts.push(o),i=o.add("onMatch",i),o.queries=n;for(c in n)c==="all"?h=1:(l=Ui.matchMedia(n[c]),l&&(hr.indexOf(o)<0&&hr.push(o),(a[c]=l.matches)&&(h=1),l.addListener?l.addListener(ga):l.addEventListener("change",ga),(o._mqs||(o._mqs=[])).push(l)));return h&&i(o,function(u){return o.add(null,u)}),this},t.revert=function(n){this.kill(n||{})},t.kill=function(n){this.contexts.forEach(function(i){return i.kill(n,!0)})},s})(),Vl={registerPlugin:function(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];e.forEach(function(i){return S0(i)})},timeline:function(t){return new Gn(t)},getTweensOf:function(t,e){return Xe.getTweensOf(t,e)},getProperty:function(t,e,n,i){vn(t)&&(t=pi(t)[0]);var r=ar(t||{}).get,o=n?c0:l0;return n==="native"&&(n=""),t&&(e?o((Qn[e]&&Qn[e].get||r)(t,e,n,i)):function(a,l,c){return o((Qn[a]&&Qn[a].get||r)(t,a,l,c))})},quickSetter:function(t,e,n){if(t=pi(t),t.length>1){var i=t.map(function(h){return qn.quickSetter(h,e,n)}),r=i.length;return function(h){for(var u=r;u--;)i[u](h)}}t=t[0]||{};var o=Qn[e],a=ar(t),l=a.harness&&(a.harness.aliases||{})[e]||e,c=o?function(h){var u=new o;Hr._pt=0,u.init(t,n?h+n:h,Hr,0,[t]),u.render(1,u),Hr._pt&&mf(1,Hr)}:a.set(t,l);return o?c:function(h){return c(t,l,n?h+n:h,a,1)}},quickTo:function(t,e,n){var i,r=qn.to(t,ai((i={},i[e]="+=0.1",i.paused=!0,i.stagger=0,i),n||{})),o=function(l,c,h){return r.resetTo(e,l,c,h)};return o.tween=r,o},isTweening:function(t){return Xe.getTweensOf(t,!0).length>0},defaults:function(t){return t&&t.ease&&(t.ease=cr(t.ease,ha.ease)),Qd(ha,t||{})},config:function(t){return Qd(ri,t||{})},registerEffect:function(t){var e=t.name,n=t.effect,i=t.plugins,r=t.defaults,o=t.extendTimeline;(i||"").split(",").forEach(function(a){return a&&!Qn[a]&&!oi[a]&&ua(e+" effect requires "+a+" plugin.")}),Vc[e]=function(a,l,c){return n(pi(a),ai(l||{},r),c)},o&&(Gn.prototype[e]=function(a,l,c){return this.add(Vc[e](a,Hi(l)?l:(c=l)&&{},this),c)})},registerEase:function(t,e){Se[t]=cr(e)},parseEase:function(t,e){return arguments.length?cr(t,e):Se},getById:function(t){return Xe.getById(t)},exportRoot:function(t,e){t===void 0&&(t={});var n=new Gn(t),i,r;for(n.smoothChildTiming=Vn(t.smoothChildTiming),Xe.remove(n),n._dp=0,n._time=n._tTime=Xe._time,i=Xe._first;i;)r=i._next,(e||!(!i._dur&&i instanceof tn&&i.vars.onComplete===i._targets[0]))&&Fi(n,i,i._start-i._delay),i=r;return Fi(Xe,n,0),n},context:function(t,e){return t?new N0(t,e):Be},matchMedia:function(t){return new Ib(t)},matchMediaRefresh:function(){return hr.forEach(function(t){var e=t.conditions,n,i;for(i in e)e[i]&&(e[i]=!1,n=1);n&&t.revert()})||ga()},addEventListener:function(t,e){var n=yl[t]||(yl[t]=[]);~n.indexOf(e)||n.push(e)},removeEventListener:function(t,e){var n=yl[t],i=n&&n.indexOf(e);i>=0&&n.splice(i,1)},utils:{wrap:hb,wrapYoyo:ub,distribute:g0,random:v0,snap:_0,normalize:cb,getUnit:Rn,clamp:rb,splitColor:b0,toArray:pi,selector:iu,mapRange:y0,pipe:ab,unitize:lb,interpolate:fb,shuffle:m0},install:i0,effects:Vc,ticker:ni,updateRoot:Gn.updateRoot,plugins:Qn,globalTimeline:Xe,core:{PropTween:Wn,globals:s0,Tween:tn,Timeline:Gn,Animation:ma,getCache:ar,_removeLinkedListItem:nc,reverting:function(){return bn},context:function(t){return t&&Be&&(Be.data.push(t),t._ctx=Be),Be},suppressOverwrites:function(t){return ef=t}}};Hn("to,from,fromTo,delayedCall,set,killTweensOf",function(s){return Vl[s]=tn[s]});ni.add(Gn.updateRoot);Hr=Vl.to({},{duration:0});var Nb=function(t,e){for(var n=t._pt;n&&n.p!==e&&n.op!==e&&n.fp!==e;)n=n._next;return n},Ub=function(t,e){var n=t._targets,i,r,o;for(i in e)for(r=n.length;r--;)o=t._ptLookup[r][i],o&&(o=o.d)&&(o._pt&&(o=Nb(o,i)),o&&o.modifier&&o.modifier(e[i],t,n[r],i))},qc=function(t,e){return{name:t,headless:1,rawVars:1,init:function(i,r,o){o._onInit=function(a){var l,c;if(vn(r)&&(l={},Hn(r,function(h){return l[h]=1}),r=l),e){l={};for(c in r)l[c]=e(r[c]);r=l}Ub(a,r)}}}},qn=Vl.registerPlugin({name:"attr",init:function(t,e,n,i,r){var o,a,l;this.tween=n;for(o in e)l=t.getAttribute(o)||"",a=this.add(t,"setAttribute",(l||0)+"",e[o],i,r,0,0,o),a.op=o,a.b=l,this._props.push(o)},render:function(t,e){for(var n=e._pt;n;)bn?n.set(n.t,n.p,n.b,n):n.r(t,n.d),n=n._next}},{name:"endArray",headless:1,init:function(t,e){for(var n=e.length;n--;)this.add(t,n,t[n]||0,e[n],0,0,0,0,0,1)}},qc("roundProps",su),qc("modifiers"),qc("snap",_0))||Vl;tn.version=Gn.version=qn.version="3.15.1";n0=1;sf()&&oo();Se.Power0;Se.Power1;Se.Power2;Se.Power3;Se.Power4;Se.Linear;Se.Quad;Se.Cubic;Se.Quart;Se.Quint;Se.Strong;Se.Elastic;Se.Back;Se.SteppedEase;Se.Bounce;Se.Sine;Se.Expo;Se.Circ;/*!
 * CSSPlugin 3.15.1
 * https://gsap.com
 *
 * Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var sp,Cs,Kr,gf,rr,rp,_f,Ob=function(){return typeof window<"u"},fs={},nr=180/Math.PI,$r=Math.PI/180,Fr=Math.atan2,op=1e8,vf=/([A-Z])/g,Fb=/(left|right|width|margin|padding|x)/i,zb=/[\s,\(]\S/,zi={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},ou=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e4)/1e4+e.u,e)},Bb=function(t,e){return e.set(e.t,e.p,t===1?e.e:Math.round((e.s+e.c*t)*1e4)/1e4+e.u,e)},kb=function(t,e){return e.set(e.t,e.p,t?Math.round((e.s+e.c*t)*1e4)/1e4+e.u:e.b,e)},Gb=function(t,e){return e.set(e.t,e.p,t===1?e.e:t?Math.round((e.s+e.c*t)*1e4)/1e4+e.u:e.b,e)},Vb=function(t,e){var n=e.s+e.c*t;e.set(e.t,e.p,~~(n+(n<0?-.5:.5))+e.u,e)},U0=function(t,e){return e.set(e.t,e.p,t?e.e:e.b,e)},O0=function(t,e){return e.set(e.t,e.p,t!==1?e.b:e.e,e)},Hb=function(t,e,n){return t.style[e]=n},Wb=function(t,e,n){return t.style.setProperty(e,n)},Xb=function(t,e,n){return t._gsap[e]=n},Yb=function(t,e,n){return t._gsap.scaleX=t._gsap.scaleY=n},qb=function(t,e,n,i,r){var o=t._gsap;o.scaleX=o.scaleY=n,o.renderTransform(r,o)},Zb=function(t,e,n,i,r){var o=t._gsap;o[e]=n,o.renderTransform(r,o)},qe="transform",Xn=qe+"Origin",Kb=function s(t,e){var n=this,i=this.target,r=i.style,o=i._gsap;if(t in fs&&r){if(this.tfm=this.tfm||{},t!=="transform")t=zi[t]||t,~t.indexOf(",")?t.split(",").forEach(function(a){return n.tfm[a]=ns(i,a)}):this.tfm[t]=o.x?o[t]:ns(i,t),t===Xn&&(this.tfm.zOrigin=o.zOrigin);else return zi.transform.split(",").forEach(function(a){return s.call(n,a,e)});if(this.props.indexOf(qe)>=0)return;o.svg&&(this.svgo=i.getAttribute("data-svg-origin"),this.props.push(Xn,e,"")),t=qe}(r||e)&&this.props.push(t,e,r[t])},F0=function(t){t.translate&&(t.removeProperty("translate"),t.removeProperty("scale"),t.removeProperty("rotate"))},$b=function(){var t=this.props,e=this.target,n=e.style,i=e._gsap,r,o;for(r=0;r<t.length;r+=3)t[r+1]?t[r+1]===2?e[t[r]](t[r+2]):e[t[r]]=t[r+2]:t[r+2]?n[t[r]]=t[r+2]:n.removeProperty(t[r].substr(0,2)==="--"?t[r]:t[r].replace(vf,"-$1").toLowerCase());if(this.tfm){for(o in this.tfm)i[o]=this.tfm[o];i.svg&&(i.renderTransform(),e.setAttribute("data-svg-origin",this.svgo||"")),r=_f(),(!r||!r.isStart)&&!n[qe]&&(F0(n),i.zOrigin&&n[Xn]&&(n[Xn]+=" "+i.zOrigin+"px",i.zOrigin=0,i.renderTransform()),i.uncache=1)}},z0=function(t,e){var n={target:t,props:[],revert:$b,save:Kb};return t._gsap||qn.core.getCache(t),e&&t.style&&t.nodeType&&e.split(",").forEach(function(i){return n.save(i)}),n},B0,au=function(t,e){var n=Cs.createElementNS?Cs.createElementNS((e||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),t):Cs.createElement(t);return n&&n.style?n:Cs.createElement(t)},si=function s(t,e,n){var i=getComputedStyle(t);return i[e]||i.getPropertyValue(e.replace(vf,"-$1").toLowerCase())||i.getPropertyValue(e)||!n&&s(t,ao(e)||e,1)||""},ap="O,Moz,ms,Ms,Webkit".split(","),ao=function(t,e,n){var i=e||rr,r=i.style,o=5;if(t in r&&!n)return t;for(t=t.charAt(0).toUpperCase()+t.substr(1);o--&&!(ap[o]+t in r););return o<0?null:(o===3?"ms":o>=0?ap[o]:"")+t},lu=function(){Ob()&&window.document&&(sp=window,Cs=sp.document,Kr=Cs.documentElement,rr=au("div")||{style:{}},au("div"),qe=ao(qe),Xn=qe+"Origin",rr.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",B0=!!ao("perspective"),_f=qn.core.reverting,gf=1)},lp=function(t){var e=t.ownerSVGElement,n=au("svg",e&&e.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),i=t.cloneNode(!0),r;i.style.display="block",n.appendChild(i),Kr.appendChild(n);try{r=i.getBBox()}catch{}return n.removeChild(i),Kr.removeChild(n),r},cp=function(t,e){for(var n=e.length;n--;)if(t.hasAttribute(e[n]))return t.getAttribute(e[n])},k0=function(t){var e,n;try{e=t.getBBox()}catch{e=lp(t),n=1}return e&&(e.width||e.height)||n||(e=lp(t)),e&&!e.width&&!e.x&&!e.y?{x:+cp(t,["x","cx","x1"])||0,y:+cp(t,["y","cy","y1"])||0,width:0,height:0}:e},G0=function(t){return!!(t.getCTM&&(!t.parentNode||t.ownerSVGElement)&&k0(t))},Os=function(t,e){if(e){var n=t.style,i;e in fs&&e!==Xn&&(e=qe),n.removeProperty?(i=e.substr(0,2),(i==="ms"||e.substr(0,6)==="webkit")&&(e="-"+e),n.removeProperty(i==="--"?e:e.replace(vf,"-$1").toLowerCase())):n.removeAttribute(e)}},Ps=function(t,e,n,i,r,o){var a=new Wn(t._pt,e,n,0,1,o?O0:U0);return t._pt=a,a.b=i,a.e=r,t._props.push(n),a},hp={deg:1,rad:1,turn:1},Jb={grid:1,flex:1},Fs=function s(t,e,n,i){var r=parseFloat(n)||0,o=(n+"").trim().substr((r+"").length)||"px",a=rr.style,l=Fb.test(e),c=t.tagName.toLowerCase()==="svg",h=(c?"client":"offset")+(l?"Width":"Height"),u=100,d=i==="px",f=i==="%",_,g,m,p;if(i===o||!r||hp[i]||hp[o])return r;if(o!=="px"&&!d&&(r=s(t,e,n,"px")),p=t.getCTM&&G0(t),(f||o==="%")&&(fs[e]||~e.indexOf("adius")))return _=p?t.getBBox()[l?"width":"height"]:t[h],$e(f?r/_*u:r/100*_);if(a[l?"width":"height"]=u+(d?o:i),g=i!=="rem"&&~e.indexOf("adius")||i==="em"&&t.appendChild&&!c?t:t.parentNode,p&&(g=(t.ownerSVGElement||{}).parentNode),(!g||g===Cs||!g.appendChild)&&(g=Cs.body),m=g._gsap,m&&f&&m.width&&l&&m.time===ni.time&&!m.uncache)return $e(r/m.width*u);if(f&&(e==="height"||e==="width")){var v=t.style[e];t.style[e]=u+i,_=t[h],v?t.style[e]=v:Os(t,e)}else(f||o==="%")&&!Jb[si(g,"display")]&&(a.position=si(t,"position")),g===t&&(a.position="static"),g.appendChild(rr),_=rr[h],g.removeChild(rr),a.position="absolute";return l&&f&&(m=ar(g),m.time=ni.time,m.width=g[h]),$e(d?_*r/u:_&&r?u/_*r:0)},ns=function(t,e,n,i){var r;return gf||lu(),e in zi&&e!=="transform"&&(e=zi[e],~e.indexOf(",")&&(e=e.split(",")[0])),fs[e]&&e!=="transform"?(r=va(t,i),r=e!=="transformOrigin"?r[e]:r.svg?r.origin:Wl(si(t,Xn))+" "+r.zOrigin+"px"):(r=t.style[e],(!r||r==="auto"||i||~(r+"").indexOf("calc("))&&(r=Hl[e]&&Hl[e](t,e,n)||si(t,e)||o0(t,e)||(e==="opacity"?1:0))),n&&!~(r+"").trim().indexOf(" ")?Fs(t,e,r,n)+n:r},Qb=function(t,e,n,i){if(!n||n==="none"){var r=ao(e,t,1),o=r&&si(t,r,1);o&&o!==n?(e=r,n=o):e==="borderColor"&&(n=si(t,"borderTopColor"))}var a=new Wn(this._pt,t.style,e,0,1,D0),l=0,c=0,h,u,d,f,_,g,m,p,v,x,M,w;if(a.b=n,a.e=i,n+="",i+="",i.substring(0,6)==="var(--"&&(i=si(t,i.substring(4,i.indexOf(")")))),i==="auto"&&(g=t.style[e],t.style[e]=i,i=si(t,e)||i,g?t.style[e]=g:Os(t,e)),h=[n,i],E0(h),n=h[0],i=h[1],d=n.match(Vr)||[],w=i.match(Vr)||[],w.length){for(;u=Vr.exec(i);)m=u[0],v=i.substring(l,u.index),_?_=(_+1)%5:(v.substr(-5)==="rgba("||v.substr(-5)==="hsla(")&&(_=1),m!==(g=d[c++]||"")&&(f=parseFloat(g)||0,M=g.substr((f+"").length),m.charAt(1)==="="&&(m=Zr(f,m)+M),p=parseFloat(m),x=m.substr((p+"").length),l=Vr.lastIndex-x.length,x||(x=x||ri.units[e]||M,l===i.length&&(i+=x,a.e+=x)),M!==x&&(f=Fs(t,e,g,x)||0),a._pt={_next:a._pt,p:v||c===1?v:",",s:f,c:p-f,m:_&&_<4||e==="zIndex"?Math.round:0});a.c=l<i.length?i.substring(l,i.length):""}else a.r=e==="display"&&i==="none"?O0:U0;return e0.test(i)&&(a.e=0),this._pt=a,a},up={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},jb=function(t){var e=t.split(" "),n=e[0],i=e[1]||"50%";return(n==="top"||n==="bottom"||i==="left"||i==="right")&&(t=n,n=i,i=t),e[0]=up[n]||n,e[1]=up[i]||i,e.join(" ")},t2=function(t,e){if(e.tween&&e.tween._time===e.tween._dur){var n=e.t,i=n.style,r=e.u,o=n._gsap,a,l,c;if(r==="all"||r===!0)i.cssText="",l=1;else for(r=r.split(","),c=r.length;--c>-1;)a=r[c],fs[a]&&(l=1,a=a==="transformOrigin"?Xn:qe),Os(n,a);l&&(Os(n,qe),o&&(o.svg&&n.removeAttribute("transform"),i.scale=i.rotate=i.translate="none",va(n,1),o.uncache=1,F0(i)))}},Hl={clearProps:function(t,e,n,i,r){if(r.data!=="isFromStart"){var o=t._pt=new Wn(t._pt,e,n,0,0,t2);return o.u=i,o.pr=-10,o.tween=r,t._props.push(n),1}}},_a=[1,0,0,1,0,0],V0={},H0=function(t){return t==="matrix(1, 0, 0, 1, 0, 0)"||t==="none"||!t},fp=function(t){var e=si(t,qe);return H0(e)?_a:e.substr(7).match(t0).map($e)},xf=function(t,e){var n=t._gsap||ar(t),i=t.style,r=fp(t),o,a,l,c;return n.svg&&t.getAttribute("transform")?(l=t.transform.baseVal.consolidate().matrix,r=[l.a,l.b,l.c,l.d,l.e,l.f],r.join(",")==="1,0,0,1,0,0"?_a:r):(r===_a&&!t.offsetParent&&t!==Kr&&!n.svg&&(l=i.display,i.display="block",o=t.parentNode,(!o||!t.offsetParent&&!t.getBoundingClientRect().width)&&(c=1,a=t.nextElementSibling,Kr.appendChild(t)),r=fp(t),l?i.display=l:Os(t,"display"),c&&(a?o.insertBefore(t,a):o?o.appendChild(t):Kr.removeChild(t))),e&&r.length>6?[r[0],r[1],r[4],r[5],r[12],r[13]]:r)},cu=function(t,e,n,i,r,o){var a=t._gsap,l=r||xf(t,!0),c=a.xOrigin||0,h=a.yOrigin||0,u=a.xOffset||0,d=a.yOffset||0,f=l[0],_=l[1],g=l[2],m=l[3],p=l[4],v=l[5],x=e.split(" "),M=parseFloat(x[0])||0,w=parseFloat(x[1])||0,S,y,b,T;n?l!==_a&&(y=f*m-_*g)&&(b=M*(m/y)+w*(-g/y)+(g*v-m*p)/y,T=M*(-_/y)+w*(f/y)-(f*v-_*p)/y,M=b,w=T):(S=k0(t),M=S.x+(~x[0].indexOf("%")?M/100*S.width:M),w=S.y+(~(x[1]||x[0]).indexOf("%")?w/100*S.height:w)),i||i!==!1&&a.smooth?(p=M-c,v=w-h,a.xOffset=u+(p*f+v*g)-p,a.yOffset=d+(p*_+v*m)-v):a.xOffset=a.yOffset=0,a.xOrigin=M,a.yOrigin=w,a.smooth=!!i,a.origin=e,a.originIsAbsolute=!!n,t.style[Xn]="0px 0px",o&&(Ps(o,a,"xOrigin",c,M),Ps(o,a,"yOrigin",h,w),Ps(o,a,"xOffset",u,a.xOffset),Ps(o,a,"yOffset",d,a.yOffset)),t.setAttribute("data-svg-origin",M+" "+w)},va=function(t,e){var n=t._gsap||new A0(t);if("x"in n&&!e&&!n.uncache)return n;var i=t.style,r=n.scaleX<0,o="px",a="deg",l=getComputedStyle(t),c=si(t,Xn)||"0",h,u,d,f,_,g,m,p,v,x,M,w,S,y,b,T,C,L,D,O,P,I,F,G,tt,H,K,et,Z,St,X,ot;return h=u=d=g=m=p=v=x=M=0,f=_=1,n.svg=!!(t.getCTM&&G0(t)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(i[qe]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[qe]!=="none"?l[qe]:"")),i.scale=i.rotate=i.translate="none"),y=xf(t,n.svg),n.svg&&(n.uncache?(tt=t.getBBox(),c=n.xOrigin-tt.x+"px "+(n.yOrigin-tt.y)+"px",G=""):G=!e&&t.getAttribute("data-svg-origin"),cu(t,G||c,!!G||n.originIsAbsolute,n.smooth!==!1,y)),w=n.xOrigin||0,S=n.yOrigin||0,y!==_a&&(L=y[0],D=y[1],O=y[2],P=y[3],h=I=y[4],u=F=y[5],y.length===6?(f=Math.sqrt(L*L+D*D),_=Math.sqrt(P*P+O*O),g=L||D?Fr(D,L)*nr:0,v=O||P?Fr(O,P)*nr+g:0,v&&(_*=Math.abs(Math.cos(v*$r))),n.svg&&(h-=w-(w*L+S*O),u-=S-(w*D+S*P))):(ot=y[6],St=y[7],K=y[8],et=y[9],Z=y[10],X=y[11],h=y[12],u=y[13],d=y[14],b=Fr(ot,Z),m=b*nr,b&&(T=Math.cos(-b),C=Math.sin(-b),G=I*T+K*C,tt=F*T+et*C,H=ot*T+Z*C,K=I*-C+K*T,et=F*-C+et*T,Z=ot*-C+Z*T,X=St*-C+X*T,I=G,F=tt,ot=H),b=Fr(-O,Z),p=b*nr,b&&(T=Math.cos(-b),C=Math.sin(-b),G=L*T-K*C,tt=D*T-et*C,H=O*T-Z*C,X=P*C+X*T,L=G,D=tt,O=H),b=Fr(D,L),g=b*nr,b&&(T=Math.cos(b),C=Math.sin(b),G=L*T+D*C,tt=I*T+F*C,D=D*T-L*C,F=F*T-I*C,L=G,I=tt),m&&Math.abs(m)+Math.abs(g)>359.9&&(m=g=0,p=180-p),f=$e(Math.sqrt(L*L+D*D+O*O)),_=$e(Math.sqrt(F*F+ot*ot)),b=Fr(I,F),v=Math.abs(b)>2e-4?b*nr:0,M=X?1/(X<0?-X:X):0),n.svg&&(G=t.getAttribute("transform"),n.forceCSS=t.setAttribute("transform","")||!H0(si(t,qe)),G&&t.setAttribute("transform",G))),Math.abs(v)>90&&Math.abs(v)<270&&(r?(f*=-1,v+=g<=0?180:-180,g+=g<=0?180:-180):(_*=-1,v+=v<=0?180:-180)),e=e||n.uncache,n.x=h-((n.xPercent=h&&(!e&&n.xPercent||(Math.round(t.offsetWidth/2)===Math.round(-h)?-50:0)))?t.offsetWidth*n.xPercent/100:0)+o,n.y=u-((n.yPercent=u&&(!e&&n.yPercent||(Math.round(t.offsetHeight/2)===Math.round(-u)?-50:0)))?t.offsetHeight*n.yPercent/100:0)+o,n.z=d+o,n.scaleX=$e(f),n.scaleY=$e(_),n.rotation=$e(g)+a,n.rotationX=$e(m)+a,n.rotationY=$e(p)+a,n.skewX=v+a,n.skewY=x+a,n.transformPerspective=M+o,(n.zOrigin=parseFloat(c.split(" ")[2])||!e&&n.zOrigin||0)&&(i[Xn]=Wl(c)),n.xOffset=n.yOffset=0,n.force3D=ri.force3D,n.renderTransform=n.svg?n2:B0?W0:e2,n.uncache=0,n},Wl=function(t){return(t=t.split(" "))[0]+" "+t[1]},Zc=function(t,e,n){var i=Rn(e);return $e(parseFloat(e)+parseFloat(Fs(t,"x",n+"px",i)))+i},e2=function(t,e){e.z="0px",e.rotationY=e.rotationX="0deg",e.force3D=0,W0(t,e)},Js="0deg",Ao="0px",Qs=") ",W0=function(t,e){var n=e||this,i=n.xPercent,r=n.yPercent,o=n.x,a=n.y,l=n.z,c=n.rotation,h=n.rotationY,u=n.rotationX,d=n.skewX,f=n.skewY,_=n.scaleX,g=n.scaleY,m=n.transformPerspective,p=n.force3D,v=n.target,x=n.zOrigin,M="",w=p==="auto"&&t&&t!==1||p===!0;if(x&&(u!==Js||h!==Js)){var S=parseFloat(h)*$r,y=Math.sin(S),b=Math.cos(S),T;S=parseFloat(u)*$r,T=Math.cos(S),o=Zc(v,o,y*T*-x),a=Zc(v,a,-Math.sin(S)*-x),l=Zc(v,l,b*T*-x+x)}m!==Ao&&(M+="perspective("+m+Qs),(i||r)&&(M+="translate("+i+"%, "+r+"%) "),(w||o!==Ao||a!==Ao||l!==Ao)&&(M+=l!==Ao||w?"translate3d("+o+", "+a+", "+l+") ":"translate("+o+", "+a+Qs),c!==Js&&(M+="rotate("+c+Qs),h!==Js&&(M+="rotateY("+h+Qs),u!==Js&&(M+="rotateX("+u+Qs),(d!==Js||f!==Js)&&(M+="skew("+d+", "+f+Qs),(_!==1||g!==1)&&(M+="scale("+_+", "+g+Qs),v.style[qe]=M||"translate(0, 0)"},n2=function(t,e){var n=e||this,i=n.xPercent,r=n.yPercent,o=n.x,a=n.y,l=n.rotation,c=n.skewX,h=n.skewY,u=n.scaleX,d=n.scaleY,f=n.target,_=n.xOrigin,g=n.yOrigin,m=n.xOffset,p=n.yOffset,v=n.forceCSS,x=parseFloat(o),M=parseFloat(a),w,S,y,b,T;l=parseFloat(l),c=parseFloat(c),h=parseFloat(h),h&&(h=parseFloat(h),c+=h,l+=h),l||c?(l*=$r,c*=$r,w=Math.cos(l)*u,S=Math.sin(l)*u,y=Math.sin(l-c)*-d,b=Math.cos(l-c)*d,c&&(h*=$r,T=Math.tan(c-h),T=Math.sqrt(1+T*T),y*=T,b*=T,h&&(T=Math.tan(h),T=Math.sqrt(1+T*T),w*=T,S*=T)),w=$e(w),S=$e(S),y=$e(y),b=$e(b)):(w=u,b=d,S=y=0),(x&&!~(o+"").indexOf("px")||M&&!~(a+"").indexOf("px"))&&(x=Fs(f,"x",o,"px"),M=Fs(f,"y",a,"px")),(_||g||m||p)&&(x=$e(x+_-(_*w+g*y)+m),M=$e(M+g-(_*S+g*b)+p)),(i||r)&&(T=f.getBBox(),x=$e(x+i/100*T.width),M=$e(M+r/100*T.height)),T="matrix("+w+","+S+","+y+","+b+","+x+","+M+")",f.setAttribute("transform",T),v&&(f.style[qe]=T)},i2=function(t,e,n,i,r){var o=360,a=vn(r),l=parseFloat(r)*(a&&~r.indexOf("rad")?nr:1),c=l-i,h=i+c+"deg",u,d;return a&&(u=r.split("_")[1],u==="short"&&(c%=o,c!==c%(o/2)&&(c+=c<0?o:-o)),u==="cw"&&c<0?c=(c+o*op)%o-~~(c/o)*o:u==="ccw"&&c>0&&(c=(c-o*op)%o-~~(c/o)*o)),t._pt=d=new Wn(t._pt,e,n,i,c,Bb),d.e=h,d.u="deg",t._props.push(n),d},dp=function(t,e){for(var n in e)t[n]=e[n];return t},s2=function(t,e,n){var i=dp({},n._gsap),r="perspective,force3D,transformOrigin,svgOrigin",o=n.style,a,l,c,h,u,d,f,_;i.svg?(c=n.getAttribute("transform"),n.setAttribute("transform",""),o[qe]=e,a=va(n,1),Os(n,qe),n.setAttribute("transform",c)):(c=getComputedStyle(n)[qe],o[qe]=e,a=va(n,1),o[qe]=c);for(l in fs)c=i[l],h=a[l],c!==h&&r.indexOf(l)<0&&(f=Rn(c),_=Rn(h),u=f!==_?Fs(n,l,c,_):parseFloat(c),d=parseFloat(h),t._pt=new Wn(t._pt,a,l,u,d-u,ou),t._pt.u=_||0,t._props.push(l));dp(a,i)};Hn("padding,margin,Width,Radius",function(s,t){var e="Top",n="Right",i="Bottom",r="Left",o=(t<3?[e,n,i,r]:[e+r,e+n,i+n,i+r]).map(function(a){return t<2?s+a:"border"+a+s});Hl[t>1?"border"+s:s]=function(a,l,c,h,u){var d,f;if(arguments.length<4)return d=o.map(function(_){return ns(a,_,c)}),f=d.join(" "),f.split(d[0]).length===5?d[0]:f;d=(h+"").split(" "),f={},o.forEach(function(_,g){return f[_]=d[g]=d[g]||d[(g-1)/2|0]}),a.init(l,f,u)}});var X0={name:"css",register:lu,targetTest:function(t){return t.style&&t.nodeType},init:function(t,e,n,i,r){var o=this._props,a=t.style,l=n.vars.startAt,c,h,u,d,f,_,g,m,p,v,x,M,w,S,y,b,T;gf||lu(),this.styles=this.styles||z0(t),b=this.styles.props,this.tween=n;for(g in e)if(g!=="autoRound"&&(h=e[g],!(Qn[g]&&R0(g,e,n,i,t,r)))){if(f=typeof h,_=Hl[g],f==="function"&&(h=h.call(n,i,t,r),f=typeof h),f==="string"&&~h.indexOf("random(")&&(h=da(h)),_)_(this,t,g,h,n)&&(y=1);else if(g.substr(0,2)==="--")c=(getComputedStyle(t).getPropertyValue(g)+"").trim(),h+="",Ds.lastIndex=0,Ds.test(c)||(m=Rn(c),p=Rn(h),p?m!==p&&(c=Fs(t,g,c,p)+p):m&&(h+=m)),this.add(a,"setProperty",c,h,i,r,0,0,g),o.push(g),b.push(g,0,a[g]);else if(f!=="undefined"){if(l&&g in l?(c=typeof l[g]=="function"?l[g].call(n,i,t,r):l[g],vn(c)&&~c.indexOf("random(")&&(c=da(c)),Rn(c+"")||c==="auto"||(c+=ri.units[g]||Rn(ns(t,g))||""),(c+"").charAt(1)==="="&&(c=ns(t,g))):c=ns(t,g),d=parseFloat(c),v=f==="string"&&h.charAt(1)==="="&&h.substr(0,2),v&&(h=h.substr(2)),u=parseFloat(h),g in zi&&(g==="autoAlpha"&&(d===1&&ns(t,"visibility")==="hidden"&&u&&(d=0),b.push("visibility",0,a.visibility),Ps(this,a,"visibility",d?"inherit":"hidden",u?"inherit":"hidden",!u)),g!=="scale"&&g!=="transform"&&(g=zi[g],~g.indexOf(",")&&(g=g.split(",")[0]))),x=g in fs,x){if(this.styles.save(g),T=h,f==="string"&&h.substring(0,6)==="var(--"){if(h=si(t,h.substring(4,h.indexOf(")"))),h.substring(0,5)==="calc("){var C=t.style.perspective;t.style.perspective=h,h=si(t,"perspective"),C?t.style.perspective=C:Os(t,"perspective")}u=parseFloat(h)}if(M||(w=t._gsap,w.renderTransform&&!e.parseTransform||va(t,e.parseTransform),S=e.smoothOrigin!==!1&&w.smooth,M=this._pt=new Wn(this._pt,a,qe,0,1,w.renderTransform,w,0,-1),M.dep=1),g==="scale")this._pt=new Wn(this._pt,w,"scaleY",w.scaleY,(v?Zr(w.scaleY,v+u):u)-w.scaleY||0,ou),this._pt.u=0,o.push("scaleY",g),g+="X";else if(g==="transformOrigin"){b.push(Xn,0,a[Xn]),h=jb(h),w.svg?cu(t,h,0,S,0,this):(p=parseFloat(h.split(" ")[2])||0,p!==w.zOrigin&&Ps(this,w,"zOrigin",w.zOrigin,p),Ps(this,a,g,Wl(c),Wl(h)));continue}else if(g==="svgOrigin"){cu(t,h,1,S,0,this);continue}else if(g in V0){i2(this,w,g,d,v?Zr(d,v+h):h);continue}else if(g==="smoothOrigin"){Ps(this,w,"smooth",w.smooth,h);continue}else if(g==="force3D"){w[g]=h;continue}else if(g==="transform"){s2(this,h,t);continue}}else g in a||(g=ao(g)||g);if(x||(u||u===0)&&(d||d===0)&&!zb.test(h)&&g in a)m=(c+"").substr((d+"").length),u||(u=0),p=Rn(h)||(g in ri.units?ri.units[g]:m),m!==p&&(d=Fs(t,g,c,p)),this._pt=new Wn(this._pt,x?w:a,g,d,(v?Zr(d,v+u):u)-d,!x&&(p==="px"||g==="zIndex")&&e.autoRound!==!1?Vb:ou),this._pt.u=p||0,x&&T!==h?(this._pt.b=c,this._pt.e=T,this._pt.r=Gb):m!==p&&p!=="%"&&(this._pt.b=c,this._pt.r=kb);else if(g in a)Qb.call(this,t,g,c,v?v+h:h);else if(g in t)this.add(t,g,c||t[g],v?v+h:h,i,r);else if(g!=="parseTransform"){of(g,h);continue}x||(g in a?b.push(g,0,a[g]):typeof t[g]=="function"?b.push(g,2,t[g]()):b.push(g,1,c||t[g])),o.push(g)}}y&&I0(this)},render:function(t,e){if(e.tween._time||!_f())for(var n=e._pt;n;)n.r(t,n.d),n=n._next;else e.styles.revert()},get:ns,aliases:zi,getSetter:function(t,e,n){var i=zi[e];return i&&i.indexOf(",")<0&&(e=i),e in fs&&e!==Xn&&(t._gsap.x||ns(t,"x"))?n&&rp===n?e==="scale"?Yb:Xb:(rp=n||{})&&(e==="scale"?qb:Zb):t.style&&!nf(t.style[e])?Hb:~e.indexOf("-")?Wb:pf(t,e)},core:{_removeProperty:Os,_getMatrix:xf}};qn.utils.checkPrefix=ao;qn.core.getStyleSaver=z0;(function(s,t,e,n){var i=Hn(s+","+t+","+e,function(r){fs[r]=1});Hn(t,function(r){ri.units[r]="deg",V0[r]=1}),zi[i[13]]=s+","+t,Hn(n,function(r){var o=r.split(":");zi[o[1]]=i[o[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");Hn("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(s){ri.units[s]="px"});qn.registerPlugin(X0);var cs=qn.registerPlugin(X0)||qn;cs.core.Tween;const ce=Math.PI*2,_t=(s,t,e)=>new N(s,t,e);function Ke(s){return()=>(s=Math.imul(s,1664525)+1013904223>>>0,s/4294967296)}const r2=new ps;function pe(s,t,e,n,i,r,o,a){const l=new jt(r2,t);return l.position.set(e,n,i),l.scale.set(r,o,a),s.add(l),l}function ln(s,t,e,n,i,r=i){const o=e.clone().lerp(n,.5),a=pe(s,t,o.x,o.y,o.z,i,e.distanceTo(n),r);return a.quaternion.setFromUnitVectors(_t(0,1,0),n.clone().sub(e).normalize()),a}function o2(){const s=document.createElement("canvas");s.width=s.height=128;const t=s.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);for(const[n,i]of[[0,1],[.08,.9],[.19,.46],[.45,.13],[1,0]])e.addColorStop(n,"rgba(255,255,255,"+i+")");return t.fillStyle=e,t.fillRect(0,0,128,128),new bm(s)}function en(s,t,e,n,i,r=1){const o=new ym(new Ou({map:t,color:e,opacity:r,depthWrite:!1,blending:hs,fog:!1,toneMapped:!1}));return o.position.copy(n),o.scale.setScalar(i),s.add(o),o}function Dn(s,t,e,n,i=1){const r=new ve;return r.setAttribute("position",new te(s,3)),new co(r,new Bu({color:t,map:e,size:n,opacity:i,transparent:!0,depthWrite:!1,blending:hs,toneMapped:!1}))}function yf(s,t,e,n){const i=Ke(s),r=[],o=[],a=["#132619","#223a25","#304c30","#3e5634","#556342"].map(_=>new Ft(_)),l=["#778ca1","#a7b7c8","#d3dfeb"].map(_=>new Ft(_)),c=_t(0,1,0);function h(_,g,m,p){r.push(..._.toArray(),...g.toArray(),...m.toArray());for(let v=0;v<3;v++)o.push(p.r,p.g,p.b)}function u(_,g,m,p){const v=g.clone().sub(_),x=v.clone().cross(c).normalize(),M=x.clone().cross(v).normalize(),w=t===!0?13:t?9:4;for(let S=0;S<w;S++){const y=(S+i()*.8)/w,b=_.clone().addScaledVector(v,y);for(let T=0;T<(t===!0?7:t?6:4);T++){const C=T*2.4+S*.48,L=m*(.56+i()*.64)*(1-y*.62),D=x.clone().multiplyScalar(Math.cos(C)).addScaledVector(M,Math.sin(C)),O=b.clone().addScaledVector(D,L).addScaledVector(v,.18+i()*.13),P=L*(t?.12:.24),I=p&&D.y>.12&&i()<.74?l[Math.floor(i()*l.length)]:a[Math.floor(i()*a.length)];h(b.clone().addScaledVector(x,P),O,b.clone().addScaledVector(x,-P),I),t===!0&&h(b.clone().addScaledVector(M,P*.6),O,b.clone().addScaledVector(M,-P*.6),I)}}}const d=t===!0?30:t?25:17;for(let _=0;_<d;_++){const g=_/d,m=4.65*Math.pow(1-g,.91)*(.94+.07*Math.cos(_*2.1)),p=Math.max(4,Math.round((t?13:9)-g*6));for(let v=0;v<p;v++){const x=ce*v/p+_*1.97+i()*.43,M=_t(Math.cos(x),0,Math.sin(x)),w=_t(-M.z,0,M.x),S=m*(.75+i()*.32),y=1.38+g*12+(i()-.5)*.41,b=i()<e,T=L=>M.clone().multiplyScalar(.12+S*L).addScaledVector(c,y-S*.3*L+S*.24*L*L);n&&n.push(T(.87),T(1.03)),u(T(.02),T(1.05),.19+.065*S,b);const C=t===!0?12:t?9:5;for(let L=0;L<C;L++){const D=(L+1)/(C+1);for(const O of[-1,1]){const P=T(D),I=T(D+.13+i()*.16).addScaledVector(w,O*S*(.07+.21*(1-D))*(.55+i()*.6)).addScaledVector(c,S*(.011+i()*.065));n&&L===C-2&&n.push(P.clone().lerp(I,.84)),u(P,I,.085+S*.049,b)}}}}u(_t(0,12.8,0),_t(0,13.55,.06),.21,e>.5);const f=new ve;return f.setAttribute("position",new te(r,3)),f.setAttribute("color",new te(o,3)),f.computeVertexNormals(),f}function Y0(s){const t=new ms;for(let n=0;n<10;n++){const i=Math.PI/2+n*Math.PI/5,r=n%2?s*.41:s;t[n?"lineTo":"moveTo"](Math.cos(i)*r,Math.sin(i)*r)}t.closePath();const e=new ks(t,{depth:.14,bevelEnabled:!0,bevelSize:.065,bevelThickness:.07,bevelSegments:2});return e.translate(0,0,-.07),e}function q0(s,t=!1){const e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,l=new ve;l.morphTargetsRelative=a;let c=0;for(let h=0;h<s.length;++h){const u=s[h];let d=0,f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const _ in u.attributes){if(!n.has(_))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+_+'" attribute exists among all geometries, or in none of them.'),null;r[_]===void 0&&(r[_]=[]),r[_].push(u.attributes[_]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const _ in u.morphAttributes){if(!i.has(_))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[_].length!==s[0].morphAttributes[_].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+_+'" morph attribute.'),null;o[_]===void 0&&(o[_]=[]),o[_].push(u.morphAttributes[_]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let _;if(e)_=u.index.count;else if(u.attributes.position!==void 0)_=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,_,h),c+=_}}if(e){let h=0;const u=[];for(let d=0;d<s.length;++d){const f=s[d].index;for(let _=0;_<f.count;++_)u.push(f.getX(_)+h);h+=s[d].attributes.position.count}l.setIndex(u)}for(const h in r){const u=pp(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in o){const u=o[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){const f=[];for(let g=0;g<o[h].length;++g)f.push(o[h][g][d]);const _=pp(f);if(!_)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(_)}}}return l}function pp(s){let t,e,n,i=-1,r=0;for(let c=0;c<s.length;++c){const h=s[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const o=new t(r),a=new _n(o,e,n);let l=0;for(let c=0;c<s.length;++c){const h=s[c];if(h.isInterleavedBufferAttribute){const u=l/e;for(let d=0,f=h.count;d<f;d++)for(let _=0;_<e;_++){const g=h.getComponent(d,_);a.setComponent(d+u,_,g)}}else o.set(h.array,l);l+=h.count*e}return i!==void 0&&(a.gpuType=i),a}function a2(s,t=1e-4){t=Math.max(t,Number.EPSILON);const e={},n=s.getIndex(),i=s.getAttribute("position"),r=n?n.count:i.count;let o=0;const a=Object.keys(s.attributes),l=[],c=new Map,h=[],u=["getX","getY","getZ","getW"],d=t*.5,f=Math.log10(1/t),_=Math.pow(10,f),g=d*_;for(let p=0;p<r;p++){const v=n?n.getX(p):p;let x="";for(let M=0,w=a.length;M<w;M++){const S=a[M],y=s.getAttribute(S),b=y.itemSize;for(let T=0;T<b;T++)x+=`${Math.trunc(y[u[T]](v)*_+g)},`}x in e?h.push(e[x]):(l.push(v),e[x]=o,h.push(o),o++)}const m=s.clone();for(const p in s.attributes)m.setAttribute(p,mp(s.attributes[p],l,c));for(const p in s.morphAttributes)m.morphAttributes[p]=s.morphAttributes[p].map(v=>mp(v,l,c));return m.setIndex(h),m}function mp(s,t,e=new Map){const n=s.isInterleavedBufferAttribute,i=n?s.data:s,r=n?i.stride:s.itemSize;let o=n?e.get(i):void 0;if(o===void 0){const l=new i.array.constructor(t.length*r);for(let c=0;c<t.length;c++)for(let h=0;h<r;h++)l[c*r+h]=i.array[t[c]*r+h];o=n?new i.constructor(l,r,i.meshPerAttribute):new s.constructor(l,s.itemSize,s.normalized,s.meshPerAttribute),o.setUsage(i.usage),n&&e.set(i,o)}const a=n?new s.constructor(o,s.itemSize,s.offset,s.normalized):o;return a.name=s.name,n||(a.gpuType=s.gpuType),a}const Ml=_t(0,0,61),Sl=_t(0,0,40),De=Object.fromEntries(Object.entries({town:[[-5,60],[-15,62],[-24,56],[-30,48],[-27,39],[-20,34],[-12,37],[-5.4,43.6],[-1.1,43]],forest:[[5,60],[15,64],[26,61],[34,54],[33,45],[27,37],[17,35],[9,39],[3.7,44],[.95,43]]}).map(([s,t])=>[s,new fr([Ml.clone(),...t.map(([e,n])=>_t(e,0,n)),Sl.clone()])]));function l2(s,t){const e=De[s],n=new Xu,i=_t(t.x,0,t.z),r=Sl.distanceTo(i),o=Sl.clone().addScaledVector(e.getTangentAt(1),r*.29);return n.add(e),n.add(new Am(Sl,o,i.clone().add(_t(0,0,r*.32)),i)),n}const on={x:43,z:40,rx:9.8,rz:12.4,level:-.3};function Z0(s){return 1+.095*Math.sin(s*3+.3)+.047*Math.sin(s*7-.7)}function lo(s,t){const e=(s-on.x)/on.rx,n=(t-on.z)/on.rz;return Math.hypot(e,n)/Z0(Math.atan2(n,e))}const gp=De.town.getPointAt(.6),ol=De.town.getTangentAt(.6);function c2(s,t){const e=s-gp.x,n=t-gp.z,i=-ol.z*e+ol.x*n,o=ol.x*e+ol.z*n-.46*Math.sin(i*.44);return{across:i,channel:o}}const h2=Object.values(De).flatMap(s=>s.getSpacedPoints(78));function xa(s,t){let e=1/0;for(const n of h2)e=Math.min(e,(n.x-s)**2+(n.z-t)**2);return Math.sqrt(e)}const K0=[-42,26,89,46],Bo=1024,bl=576,[Kc,$c,u2,f2]=K0,Jc=u2/Bo,Qc=f2/bl;function d2(){const s=new Uint8Array(Bo*bl*4);function t(n,i,r,o,a,l,c=1){const h=Math.max(r,o),u=Math.sin(a),d=Math.cos(a),f=Math.max(0,Math.floor((n-h-Kc)/Jc)),_=Math.max(0,Math.floor((i-h-$c)/Qc)),g=Math.min(Bo-1,Math.ceil((n+h-Kc)/Jc)),m=Math.min(bl-1,Math.ceil((i+h-$c)/Qc));for(let p=_;p<=m;p++)for(let v=f;v<=g;v++){const x=Kc+(v+.5)*Jc-n,M=$c+(p+.5)*Qc-i,w=Math.hypot((x*d-M*u)/r,(x*u+M*d)/o);if(w>=1)continue;const S=(p*Bo+v)*4+l,y=1-Vt.smoothstep(w,l<2?.58:.55,1);s[S]=Math.max(s[S],Math.round(255*c*y))}}for(const[n,i]of Object.entries(De)){const r=n==="forest",o=r?1:0,a=i.getLength();for(let c=0;c<a;c+=.27){const h=c/a,u=i.getPointAt(h),d=i.getTangentAt(h),f=Math.atan2(d.x,d.z),_=(r?1.24:1.55)+.16*Math.sin(c*.46)+.11*Math.sin(c*1.13);t(u.x,u.z,_,.45,f,o)}const l=Ke(r?733:831);for(let c=2,h=0;c<a-1.4;c+=.44+l()*.21,h++){const u=c/a;if(r&&u>.43&&u<.565||!r&&u>.565&&u<.639||h%17===16)continue;const d=i.getPointAt(u),f=i.getTangentAt(u),_=Math.atan2(f.x,f.z),g=(h%2?.19:-.19)+.52*Math.sin(c*.13);d.x-=f.z*g,d.z+=f.x*g;const m=_+(h%2?.19:-.19),p=.51+l()*.39;t(d.x,d.z,.114,.129,m,2,p),t(d.x-f.x*.19,d.z-f.z*.19,.088,.09,m,2,p*.9),t(d.x+f.x*.48,d.z+f.z*.48,.075,.12,m,3,p)}}for(let n=40;n>=32.5;n-=.24)t(.2,n,1.12,.42,0,1,Vt.smoothstep(n,32.4,36));const e=new Jl(s,Bo,bl,Ti);return e.minFilter=e.magFilter=mn,e.needsUpdate=!0,{texture:e,bounds:new ke(...K0)}}const p2=`
  vec2 trailUV=(snowPosition.xz-trailBounds.xy)/trailBounds.zw;
  vec4 lane=texture2D(trailPaintMap,clamp(trailUV,0.,1.));
  float compacted=smoothstep(.1,.96,lane.g);
  float verge=.5+.5*sin(snowPosition.x*3.1+sin(snowPosition.z*2.8));
  vec3 packed=diffuseColor.rgb*mix(vec3(.48,.58,.73),vec3(.74,.82,.93),verge);
  diffuseColor.rgb=mix(diffuseColor.rgb,packed,compacted*.87);
  vec2 p=snowPosition.xz;
  vec2 tiles=vec2(p.x/.48+.38*p.y,p.y/.30);
  tiles.x+=.5*mod(floor(tiles.y),2.);
  vec2 stoneUV=abs(fract(tiles)-.5)*2.;
  float stone=1.-smoothstep(.83,.99,length(stoneUV*stoneUV)+.032*sin(p.x*28.+p.y*11.));
  float shade=fract(sin(dot(floor(tiles),vec2(73.13,10.7)))*41917.32);
  vec3 slate=mix(vec3(.107,.116,.143),vec3(.248,.181,.133),shade);
  vec3 settled=mix(diffuseColor.rgb*.53,slate,stone*(.77+.16*verge));
  diffuseColor.rgb=mix(diffuseColor.rgb,settled,smoothstep(.13,.96,lane.r)*.91);
  diffuseColor.rgb*=1.-lane.b*(.39+.13*compacted);
  diffuseColor.rgb+=lane.a*vec3(.017,.022,.029);
`,$0=`
  vec3 forestMoonDirection() { return normalize(vec3(.83,.335,-.52)); }
  vec3 forestAurora(vec3 direction, float time) {
    float a=atan(direction.x,-direction.z), h=direction.y;
    float folding=a+.065*sin(a*7.5+h*3.+time*.23);
    float hem=.24+.075*sin(folding*3.1+time*.14)+.042*sin(folding*7.8-time*.12);
    float drape=h-hem;
    float folds=.58+.26*sin(folding*23.+4.1*sin(folding*5.3)+time*.32);
    float fibres=.70+.19*sin(folding*91.+3.5*sin(folding*17.))+ .08*sin(folding*169.);
    float part=smoothstep(-.026,.019,drape)*exp(-max(0.,drape)*(6.+folds*5.));
    float rear=exp(-abs(h-hem-.13-.038*sin(a*9.+time*.14))*15.);
    float gate=.38+.62*pow(.5+.5*cos(a*1.75-.85),2.);
    vec3 color=mix(vec3(.05,.67,.52),vec3(.27,.30,.77),smoothstep(.015,.15,drape));
    color=mix(color,vec3(.56,.27,.70),smoothstep(.14,.29,drape)*.83);
    return (color*part*folds*fibres*1.07+vec3(.22,.15,.43)*rear*.49)
      *gate*smoothstep(.115,.21,h)*(1.-smoothstep(.60,.86,h));
  }
`,m2=(s,t)=>Math.sin(s*.39+t*.28)*Math.cos(t*.42)*.19+Math.sin(s*.17-t*.24)*.26+Math.cos(s*.86-t*.36)*.06,J0=s=>Math.sin(s*.109)*2.2,Xl=(s,t)=>t>30?Math.min(xa(s,t),t<42?Math.abs(s):1/0):Math.abs(s-J0(t));function Cn(s,t){const e=Vt.smoothstep(Xl(s,t),1.35,4.6),n=Vt.smoothstep(Math.hypot(s,t),5.4,10);let i=m2(s,t)*(.25+.75*e)*n+(.12+.42*Math.pow(.5+.5*Math.sin(s*.23+t*.29),2))*e*n+1.8*Math.exp(-s*s/63-(t-49)**2/94)*e+2.3*Math.exp(-s*s/51-(t-34)**2/9.5);if(s>29&&s<57&&t>23&&t<57&&(i-=1.16*(1-Vt.smoothstep(lo(s,t),.86,1.14))),s<-19&&t>30&&t<62){const{across:r,channel:o}=c2(s,t);i-=.7*(1-Vt.smoothstep(Math.abs(o),.82,1.95))*(1-Vt.smoothstep(Math.abs(r),8,11))}return i}function g2(s,t=!1){const e=new cn({side:Sn,depthWrite:!1,fog:!1,uniforms:{time:{value:0},style:{value:t?1:0},forest:{value:0},townFlight:{value:0},townMoon:{value:new N(0,1,0)}},vertexShader:"varying vec3 p; void main(){ p=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:["varying vec3 p; uniform float time; uniform float style, forest, townFlight; uniform vec3 townMoon;","float hash(vec2 q){return fract(sin(dot(q,vec2(127.1,311.7)))*43758.5453);}","float noise(vec2 q){vec2 i=floor(q), f=fract(q); f=f*f*(3.-2.*f); return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}",$0,"void main(){","vec3 d=normalize(p); float y=max(d.y,0.);","vec3 col=mix(vec3(.22,.30,.43),vec3(.016,.031,.068),smoothstep(-.035,.61,d.y));","vec3 moon=normalize(vec3(-.51,.46,-.91)); float m=distance(d,moon);","col+=vec3(.16,.23,.33)*exp(-m*6.);","vec2 uv=vec2(atan(d.x,-d.z)*3.,d.y*17.);","float n=noise(uv)*.57+noise(uv*2.4)*.28+noise(uv*5.5)*.15;","col+=vec3(.063,.089,.128)*smoothstep(.34,.76,n)*smoothstep(.01,.2,y)*(1.-smoothstep(.38,.9,y));","col+=vec3(.65,.70,.73)*(1.-smoothstep(.016,.019,m))*(1.-forest)*(1.-townFlight);","vec3 townSight=normalize(p-cameraPosition), moonSight=normalize(townMoon-cameraPosition);","float moonR=distance(townSight,moonSight);","vec2 mineral=vec2(townSight.x+.6*townSight.z,townSight.y)*132.;","float maria=noise(mineral)*.64+noise(mineral*3.4)*.36;","col+=townFlight*(vec3(.26,.30,.36)*exp(-moonR*15.)+","vec3(.80,.81,.76)*(.77+.23*maria)*(1.-smoothstep(.059,.0605,moonR)));","float w=atan(d.x,-d.z); float u=d.y;","float ribbon=.28+sin(w*2.2+time*.09)*.105+sin(w*5.-time*.068)*.059;","float ray=pow(.5+.5*sin(w*49.+sin(w*15.)*1.6+time*.19),2.);","float veil=exp(-abs(u-ribbon)*(17.+ray*5.))*smoothstep(-.14,.04,u);","float gate=.25+.75*pow(.5+.5*sin(w*1.72-1.5),2.);","vec3 aurora=mix(vec3(.08,.44,.33),vec3(.32,.20,.48),smoothstep(-.04,.12,u-ribbon));","col+=aurora*veil*gate*(.22+.20*ray)*(1.-forest);","vec3 forestView=normalize(p-cameraPosition);","float forestMoon=distance(forestView,forestMoonDirection());","col+=(forestAurora(forestView,time)+vec3(.44,.55,.73)*exp(-forestMoon*14.)*.48","+vec3(.77,.83,.91)*(1.-smoothstep(.016,.020,forestMoon)))*forest;","vec2 q=vec2(w,u);","for(int i=0;i<3;i++){float k=float(i); float clock=time+k*3.24+1.8, period=9.4+k*2.7;","vec2 id=vec2(floor(clock/period),k); float phase=mod(clock,period);","float seed=hash(id+vec2(.31,4.7)); vec2 p0=vec2(-1.65+hash(id+2.1)*3.3,.21+.34*hash(id+8.4));","vec2 v=normalize(vec2(seed>.25?.86:-.86,-.23-.42*seed));","vec2 delta=q-p0-v*min(phase,1.42)*(.32+.46*seed); float a=dot(delta,v);","float distanceToTrail=length(delta-v*a); float tail=(1.-smoothstep(0.,.16+.16*seed,abs(a)))*step(a,.005);","float life=smoothstep(.0,.16,phase)*(1.-smoothstep(.80,1.42,phase));","col+=mix(vec3(.68,.75,.84),vec3(.87,.71,.50),seed)*life*(exp(-distanceToTrail*(510.-160.*seed))*tail*.72+exp(-length(delta)*360.));}","col=mix(col, col*.45+vec3(.008,.005,.022)+aurora*veil*gate*.27,style);","gl_FragColor=vec4(col,1.); }"].join(`
`)}),n=new jt(new Di(165,40,24),e);n.renderOrder=-10,s.add(n);const i=Ke(876),r=[];for(let a=0;a<1500;a++){const l=i()*ce,c=.11+i()*.87,h=Math.sqrt(1-c*c);r.push(Math.cos(l)*h*133,c*133,Math.sin(l)*h*133)}const o=new ve().setAttribute("position",new te(r,3));return s.add(new co(o,new Bu({color:"#b9cce7",size:t?1.65:1.45,transparent:!0,opacity:t?.83:.65,sizeAttenuation:!1,fog:!1}))),(a,l=0,c=0,h)=>{e.uniforms.time.value=a,e.uniforms.forest.value=l,e.uniforms.townFlight.value=c,h&&e.uniforms.townMoon.value.copy(h)}}function _2(s){const t=new Vi(165,165,175,175);t.rotateX(-Math.PI/2);const e=t.attributes.position,n=[],i=new Ft("#b3c1d4"),r=new Ft("#8295af"),o=new Ft;for(let _=0;_<e.count;_++){const g=e.getX(_),m=e.getZ(_);e.setY(_,Cn(g,m));const p=(1-Vt.smoothstep(Xl(g,m),.8,2.9))*Vt.smoothstep(m,3,10);o.copy(i).lerp(r,p*.57).multiplyScalar(.93+.13*Math.cos(g*1.8+m*2.6)*Math.sin(m*1.6)),n.push(o.r,o.g,o.b)}t.setAttribute("color",new te(n,3)),t.computeVertexNormals();const a=new ue({vertexColors:!0,roughness:.9}),l=d2();a.userData.trailPaint=l.texture,a.onBeforeCompile=_=>{_.uniforms.trailPaintMap={value:l.texture},_.uniforms.trailBounds={value:l.bounds},_.vertexShader=`varying vec3 snowPosition;
`+_.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
snowPosition=position;`),_.fragmentShader=`varying vec3 snowPosition; uniform sampler2D trailPaintMap; uniform vec4 trailBounds;
`+_.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
float grain=fract(sin(dot(floor(snowPosition.xz*62.),vec2(12.9898,78.233)))*43758.54); diffuseColor.rgb*=.91+.17*grain;`+p2)};const c=new jt(t,a);c.receiveShadow=!0,s.add(c);const h=Ke(731),u=new Ql(1,3),d=u.attributes.position;for(let _=0;_<d.count;_++){const g=d.getX(_),m=d.getY(_),p=d.getZ(_),v=.13*Math.sin(17*g+12*p)*Math.cos(7*m-4*p)+.075*Math.cos(29*g-9*m)*Math.cos(21*p);d.setY(_,m+v*Math.max(m,0))}u.computeVertexNormals();const f=new ue({color:"#40516a",roughness:1,flatShading:!0});for(let _=0;_<32;_++){const g=_*ce/32,m=new jt(u,f);m.position.set(Math.sin(g)*112,-3,Math.cos(g)*112),m.scale.set(17+h()*19,11+h()*16,13+h()*15),m.rotation.y=g,s.add(m)}}const rc=new ue({vertexColors:!0,roughness:.88,side:an,emissive:"#15251c",emissiveIntensity:.28}),v2=new ue({color:"#36271f"}),_p=new ue({color:"#503124",roughness:.92}),fi=new ue({color:"#251923",roughness:.84}),Ro=new ue({color:"#855638",roughness:.78}),jc=new ue({color:"#c2d1e1",roughness:.84}),x2=new Fn({color:"#ffc479",toneMapped:!1}),y2=new Fn({color:"#ffe3a6",toneMapped:!1}),vp=new ue({color:"#625b62"});function Q0(s,t,e,n,i){const r=new Map;for(const o of n){const a=o[0].elements,l=Math.floor(a[12]/i)+","+Math.floor(a[14]/i);r.has(l)||r.set(l,[]),r.get(l).push(o)}for(const o of r.values()){const a=new ls(...t,o.length),l=new ls(...e,o.length);for(const[c,[h,u]]of o.entries())a.setMatrixAt(c,h),l.setMatrixAt(c,u);s.add(a,l)}}function M2(s,t){const e=Ke(328),n=[[-11,3,1.05],[12,5,1.02],[-14,-1,.89],[15,-2,1.13],[-9,16,1.09],[10,16,1.24],[-7,27,1.03],[9,27,1.1],[-6,35,1.1],[7,33,1.12],[-7,45,1.03],[8,42,.94],[-7,53,.95],[9,52,1.07],[-.7,51.8,.94]];for(let l=0;l<(t?87:142);l++){const c=e()*ce,h=19+e()*44,u=Math.cos(c)*h,d=Math.sin(c)*h;d>7&&Xl(u,d)<4.9||d>-21&&d<-3&&Math.abs(u)<25||n.push([u,d,.34+e()*.84])}const i=n.filter(([l,c,h])=>lo(l,c)>1.16&&Math.hypot((l-25)/9.4,(c-37)/6.3)>1&&(c<30||Xl(l,c)>6.4*h+1.2)),r=yf(890,!1,.88),o=new ze,a=i.map(([l,c,h])=>{const u=Cn(l,c);o.position.set(l,u,c),o.rotation.set(0,e()*ce,0),o.scale.set(h*(.75+e()*.23),h,h),o.updateMatrix();const d=o.matrix.clone();return o.position.y+=4*h,o.updateMatrix(),[d,o.matrix.clone()]});Q0(s,[r,rc],[new Zn(.14,.26,8,7),v2],a,23)}function j0(s,t,e,n,i,r,o,a=x2){const l=new Zt;l.position.set(e,Cn(e,n),n),l.scale.setScalar(i),l.rotation.y=r,s.add(l);const c=4.5,h=2.8,u=3.4,d=5.16;pe(l,vp,0,.16,0,c+.2,.34,u+.2),pe(l,_p,0,h/2,0,c,h,u);for(let g=.39;g<h;g+=.22){pe(l,fi,0,g,u/2,c,.027,.028);for(const m of[-1,1])pe(l,fi,m*c/2,g,0,.035,.025,u)}const f=new ms;f.moveTo(-c/2,h),f.lineTo(c/2,h),f.lineTo(0,d),f.closePath();const _=new jt(new ks(f,{depth:u,bevelEnabled:!1}),_p);_.position.z=-u/2,l.add(_);for(const g of[-1,1]){const m=_t(0,d,0),p=_t(g*(c/2+.33),h-.21,0);ln(l,fi,m,p,.3,u+.72),ln(l,jc,m.clone().add(_t(0,.24,0)),p.clone().add(_t(0,.21,0)),.22,u+.78),ln(l,Ro,_t(0,d-.1,u/2+.16),_t(g*(c/2+.29),h-.31,u/2+.16),.14),ln(l,fi,_t(g*.78,h+.05,u/2+.04),_t(g*1.48,h+.8,u/2+.04),.11);for(let v=1;v<=12;v++){const x=_t(0,d-.14,u/2+.33).lerp(_t(g*2.57,h-.36,u/2+.33),v/12);l.updateMatrixWorld(!0),o.push(...l.localToWorld(x).toArray())}}pe(l,fi,.96,4.55,-.62,.52,1.65,.58),pe(l,jc,.96,5.42,-.62,.64,.13,.69);for(const[g,m,p,v]of[[-1.38,1.64,.85,1.16],[1.38,1.64,.85,1.16],[0,3.64,.59,.87]]){const x=u/2+.065;pe(l,fi,g,m,x,p+.18,v+.16,.11),pe(l,a,g,m,x+.065,p,v,.035),pe(l,Ro,g,m,x+.1,.053,v,.04),pe(l,Ro,g,m,x+.1,p,.053,.04),pe(l,jc,g,m-v/2-.11,x+.085,p+.24,.09,.29),en(l,t,"#ffa94e",_t(g,m,x+.24),p*4.1,.8)}pe(l,fi,0,.94,u/2+.06,.82,1.88,.13),pe(l,a,0,1.36,u/2+.14,.36,.46,.04),pe(l,Ro,0,1.36,u/2+.17,.035,.46,.03),pe(l,Ro,0,h-.18,u/2+.09,c+.08,.16,.18);for(let g=0;g<3;g++)pe(l,vp,0,.09+g*.085,2.27-g*.17,1.3,.16,.38);return l}function hu(s,t,e,n,i,r=y2){const o=new Zt;o.position.set(e,Cn(e,n),n),o.scale.setScalar(i),s.add(o),pe(o,fi,0,.12,0,.36,.24,.36),pe(o,fi,0,.41,0,.1,.57,.1),pe(o,fi,0,.71,0,.32,.1,.32),pe(o,r,0,.91,0,.16,.31,.16);for(const c of[-1,1])for(const h of[-1,1])pe(o,fi,c*.136,.9,h*.136,.036,.37,.036);const a=new jt(new Zn(.072,.25,.19,4),fi);a.position.y=1.17,a.rotation.y=Math.PI/4,o.add(a),en(o,t,"#ffaf52",_t(0,.94,.17),2.8,.95);const l=new jt(new Vi(2.9,2.9),new Fn({map:t,color:"#f4a657",transparent:!0,opacity:.72,depthWrite:!1,blending:hs}));return l.rotation.x=-Math.PI/2,l.position.y=.046,o.add(l),o}function Pn(s,t){const e=new Map,n=new Set,i=new we;for(const r of t)r.updateMatrixWorld(!0),r.traverse(o=>{if(!o.isMesh||o.material.transparent)return;const a=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();a.applyMatrix4(i.copy(o.matrixWorld)),e.has(o.material)||e.set(o.material,[]),e.get(o.material).push(a),n.add(o)});for(const r of n)r.removeFromParent();for(const[r,o]of e)s.add(new jt(q0(o),r)),o.forEach(a=>a.dispose())}function S2(s,t,e){const n=g2(s);_2(s),M2(s,e);const i=new Zt;s.add(i);const r=[],o=[];for(const[l,c,h,u]of[[-8.6,-6.6,1.2,.27],[-15.2,-10.7,1.23,.48],[-22.4,-14.6,1.41,.57],[8.9,-7.8,1.23,-.35],[15.8,-12.2,1.42,-.47],[23.4,-15.5,1.34,-.49],[-6.5,-15.5,.95,.21],[7.6,-19.5,1.02,-.25],[1.2,-23,1.04,.12]])o.push(j0(i,t,l,c,h,u,r));for(const l of[-7,7])o.push(hu(i,t,l,-3.2,1.3));Pn(i,o),i.add(Dn(r,"#ffac51",t,.67)),i.add(Dn(r,"#ffe3a7",t,.21));const a=[];for(let l=0;l<10;l++){const c=5.7+l*3;for(const h of[-1,1])a.push(hu(s,t,J0(c)+h*(2.5+.11*Math.sin(l*3)),c,l<2?1.07:.84))}return Pn(s,a),{tick:n,plaza:i}}const{clamp:ko,lerp:bi,smootherstep:b2}=Vt,$o=Vt.degToRad,sr=(s,t,e)=>b2(s,t,e),bs=(s,t,e,n,i)=>sr(s,t,e)*(1-sr(s,n,i)),Co=s=>Math.atan2(-s.x,-s.z),w2=new N(0,1,0),Po=new N,xp=new N,ws=new N,E2=new Gi,yp=new Li(0,0,0,"YXZ"),ir=(s,t)=>Math.atan2(Math.sin(s-t),Math.cos(s-t)),wl=1.68,Go=1.5,T2=2,uu={cameraAt:.642,subjectAt:.775},fu={town:{at:.35,yaw:-28,elevation:24,direction:1,depth:11},forest:{at:.365,yaw:51,elevation:14,direction:-1,depth:45}};function A2(s,t){const e=l2(s,t),n=e.getLength(),i=De[s].getLength(),r=D=>ko(D/i,0,1),o=(D,O)=>e.getPoint(ko(D/n,0,1),O),a=D=>{const O=ko(D+1,0,n-6);return o(O+6,Po),o(O,xp),Co(Po.sub(xp))},l=fu[s],c=D=>{const O=Math.abs(ir(a(D+4),a(D-3))),P=r(D),I=bs(P,l.at-.097,l.at-.052,l.at+.052,l.at+.109),F=s==="forest"?bs(P,.52,.565,.65,.72):bs(P,.48,.55,.615,.68),G=bi(3.75,1.45,sr(O,.11,.93)),tt=Z=>bi(Math.min(1,Z**(2/3)),1,sr(Z,.42,1)),H=tt(D/4),K=tt((n-D)/4.8),et=t.z>31?bi(1,.62,sr(P,.86,.975)):1;return bi(G,1.17,Math.max(I,F))*Math.min(H,K)*et},h=1200,u=n/h,d=new Float64Array(h+1);d[0]=2.8;for(let D=1;D<=h;D++)d[D]=d[D-1]+u/c((D-.5)*u);const f=new Float64Array(h+1),_=new Float64Array(h+1);for(let D=1;D<h;D++){const O=d[D]-d[D-1],P=d[D+1]-d[D];f[D]=u*2/(O+P),_[D]=2*(u/P-u/O)/(O+P)}const g=D=>{const O=ko(D/u,0,h),P=Math.floor(O);return bi(d[P],d[Math.min(P+1,h)],O-P)};function m(D){if(D<=d[0])return 0;if(D>=d[h])return n;let O=0,P=h;for(;P-O>1;){const ot=P+O>>1;d[ot]>D?P=ot:O=ot}const I=d[P]-d[O],F=(D-d[O])/I,G=f[O]*I,tt=f[P]*I,H=_[O]*I**2,K=_[P]*I**2,et=H/2,Z=u-G-et,St=tt-G-H,X=K-H;return u*O+F*(G+F*(et+F*(10*Z-4*St+X/2+F*(-15*Z+7*St-X+F*(6*Z-3*St+X/2)))))}const p=D=>sr(D,i-1,n-.55),v=Math.ceil(n/.46),x=Array.from({length:v+1},(D,O)=>{const P=O*n/v,I=o(P,new N);return I.y=bi(w(P),t.y,p(P)),I});x.unshift(x[0].clone().multiplyScalar(2).sub(x[1])),x.push(t.clone().multiplyScalar(2).sub(x.at(-2)));function M(D,O){const P=D*v/n,I=Math.min(v-1,Math.floor(P)),F=P-I;O.copy(x[I]).multiplyScalar((1-F)**3/6).addScaledVector(x[I+1],(3*F**3-6*F*F+4)/6).addScaledVector(x[I+2],(-3*F**3+3*F*F+3*F+1)/6).addScaledVector(x[I+3],F**3/6)}function w(D){if(D<=0)return Cn(0,61)+wl;let O=0;for(let I=-3;I<=3;I++)o(D+I*.8,Po),O+=Math.max(Cn(Po.x,Po.z),-.08)*(4-Math.abs(I));const P=s==="town"?.46*bs(r(D),.54,.585,.615,.66):0;return bi(Cn(0,61)+wl,O/16+wl+P,sr(D,0,4))}const S=g(i*l.at),y=g(i*uu.cameraAt),b=(D,O)=>{const P=De.town,I=P.getPointAt(D),F=P.getTangentAt(D);return I.x-=F.z*O,I.z+=F.x*O,I},T=s==="town"?b(.252,3.65):null,C=s==="town"?b(.552,4.67):null,L=s==="forest"?De[s].getPointAt(uu.subjectAt):null;return{path:e,length:n,duration:d[h],events:{flight:S,deer:y,meteor:g(i*.25)},distanceAt:m,routeProgress:r,pose(D,O,P,I,F){M(D,P);const G=p(D),tt=bs(O,S-6.5,S-1.7,S+1.7,S+6.5),H=a(Math.min(D,n-10));let K=H+ir($o(-l.yaw),H)*tt*.99;if(T){const et=r(D),Z=bs(et,.14,.18,.215,.263),St=bs(et,.418,.47,.509,.569);K+=ir(Co(ws.copy(T).sub(P)),K)*Z*.46,K+=ir(Co(ws.copy(C).sub(P)),K)*St*.77*(1-tt)}if(L){const et=bs(O,y-6,y-1.8,y+1.8,y+6);K+=ir(Co(ws.copy(L).sub(P)),K)*et*.72}ws.copy(I).sub(P),F.yaw=K+ir(Co(ws),K)*G,F.pitch=bi($o(bi(-6.5,s==="town"?9:3.5,tt)),Math.atan2(ws.y,Math.hypot(ws.x,ws.z)),G),F.arrival=G}}}function R2(s,t,e,n){const i=1-t.arrival,r=E2.setFromAxisAngle(w2,t.yaw+e.yaw*i),o=t.heading.angleTo(r),a=Math.min(1-Math.exp(-n*2.25),$o(25)*n/Math.max(o,1e-5));t.heading.slerp(r,a);const l=2*Math.atan2(t.heading.y,t.heading.w),c=bi(t.pitch,ko(t.pitch+e.pitch,$o(-17),$o(10)),i);t.elevation=Vt.damp(t.elevation,c,2.5,n),yp.set(bi(t.elevation,t.pitch,t.arrival),l+ir(t.yaw,l)*t.arrival,0),s.quaternion.setFromEuler(yp)}const Lo=new N;function hi(s,t,e,n,i,r){const o=2*Math.PI*i/4,a=Math.max(r-2*i,0),l=Math.PI/4;Lo.copy(t),Lo[n]=0,Lo.normalize();const c=.5*o/(o+a),h=1-Lo.angleTo(s)/l;return Math.sign(Lo[e])===1?h*c:a/(o+a)+c+c*(1-h)}class Mf extends ps{constructor(t=1,e=1,n=1,i=2,r=.1){const o=i*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:i,radius:r},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const l=new N,c=new N,h=new N(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,_=u.length/6,g=new N,m=.5/o;for(let p=0,v=0;p<u.length;p+=3,v+=2)switch(l.fromArray(u,p),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),u[p+0]=h.x*Math.sign(l.x)+c.x*r,u[p+1]=h.y*Math.sign(l.y)+c.y*r,u[p+2]=h.z*Math.sign(l.z)+c.z*r,d[p+0]=c.x,d[p+1]=c.y,d[p+2]=c.z,Math.floor(p/_)){case 0:g.set(1,0,0),f[v+0]=hi(g,c,"z","y",r,n),f[v+1]=1-hi(g,c,"y","z",r,e);break;case 1:g.set(-1,0,0),f[v+0]=1-hi(g,c,"z","y",r,n),f[v+1]=1-hi(g,c,"y","z",r,e);break;case 2:g.set(0,1,0),f[v+0]=1-hi(g,c,"x","z",r,t),f[v+1]=hi(g,c,"z","x",r,n);break;case 3:g.set(0,-1,0),f[v+0]=1-hi(g,c,"x","z",r,t),f[v+1]=1-hi(g,c,"z","x",r,n);break;case 4:g.set(0,0,1),f[v+0]=1-hi(g,c,"x","y",r,t),f[v+1]=1-hi(g,c,"y","x",r,e);break;case 5:g.set(0,0,-1),f[v+0]=hi(g,c,"x","y",r,t),f[v+1]=1-hi(g,c,"y","x",r,e);break}}static fromJSON(t){return new Mf(t.width,t.height,t.depth,t.segments,t.radius)}}const Ae=(s,t=0,e=.66)=>new ue({color:s,metalness:t,roughness:e}),Le=Ae("#dbac57",.52,.29),Yn=Ae("#b01f39",.18,.32),Je=Ae("#fff0d6",.06,.46),Yl=new Fn({color:"#ffca80"}),C2=new Di(1,16,12),P2=new Mf(1,1,1,2,.085);function sn(s,t,e,n=0,i=0,r=0){const o=new jt(t,e);return o.position.set(n,i,r),s.add(o),o}function ne(s,t,e,n,i,r,o,a){const l=sn(s,C2,t,e,n,i);return l.scale.set(r,o,a),l}function se(s,t,e,n,i,r,o,a){const l=sn(s,P2,t,e,n,i);return l.scale.set(r,o,a),l}function Bi(s,t,e,n=24){return sn(s,new Ma(e.map(([i,r])=>new ct(i,r)),n),t)}function nn(s,t,e,n,i=28,r=8){return sn(s,new jl(e,i,n,r),t)}function yn(s){return new fr(s.map(t=>_t(...t)))}function tg(s,t,e,n=e*.26){const i=new ms;for(let o=0;o<10;o++){const a=Math.PI/2+o*ce/10,l=e*(o%2?.46:1);o===0?i.moveTo(Math.cos(a)*l,Math.sin(a)*l):i.lineTo(Math.cos(a)*l,Math.sin(a)*l)}i.closePath();const r=new ks(i,{depth:n,bevelThickness:e*.055,bevelSize:e*.046,bevelSegments:2});return r.translate(0,0,-n/2),sn(s,r,t)}function Sf(s,t=Yn){for(const e of[-1,1])nn(s,t,yn([[0,0,0],[e*.3,.17,.04],[e*.33,.02,.04],[e*.19,-.025,.03],[0,0,0]]),.039,18),nn(s,t,yn([[0,0,0],[e*.1,-.13,.02],[e*.19,-.23,.04]]),.034,12);ne(s,t,0,0,.02,.067,.062,.046)}function zs(s,t,e=Le){se(s,t,0,.27,0,.68,.53,.62),se(s,e,0,.28,0,.13,.55,.634);const n=new Zt;n.position.set(0,.55,-.31),s.add(n),se(n,t,0,.04,.31,.74,.13,.69),se(n,e,0,.108,.31,.12,.014,.68),se(n,e,0,.108,.31,.74,.013,.1);const i=new Zt;return i.position.set(0,.152,.31),i.rotation.x=-Math.PI/2,i.scale.setScalar(.65),n.add(i),Sf(i,e),n}function eg(s){const t=new Zt;return s.add(t),Bi(t,Le,[[0,-.06],[.12,-.06],[.19,-.12],[.23,-.22],[.26,-.38],[.33,-.47],[.34,-.51],[.32,-.535],[.27,-.53],[.255,-.49],[.22,-.41],[.18,-.23],[.12,-.13],[0,-.12]]),ne(t,Le,0,-.53,0,.067,.08,.066),ne(t,Yn,0,-.057,0,.11,.077,.1),t}function du(s,t,e,{kind:n="ornament",radius:i=.45,tint:r="#ffe1a1"}={}){const o=en(s,t,r,_t(0,0,0),i*4,0);e.push({root:s,halo:o,kind:n,radius:i,base:s.position.y,tilt:s.rotation.z,charge:0})}const js=new ue({color:"#a22138",roughness:.3,metalness:.17,emissive:"#501727",emissiveIntensity:.42}),tr=new ue({color:"#edb364",roughness:.38,metalness:.37,emissive:"#b16a27",emissiveIntensity:.23}),Mp=Ae("#6b1b2c",0,.88),L2=Ae("#b28b57",0,.94),Sp=Ae("#28563e"),al=Ae("#33222a"),bp=Ae("#e1a48d"),th=new ue({color:"#fff0db",roughness:.88,emissive:"#f1c29e",emissiveIntensity:.21});function ng(s,t,e){const n=new Zt;s.add(n);const i=new ms;i.moveTo(-1.22,.42),i.bezierCurveTo(-1.41,.53,-1.36,.95,-1.22,1.13),i.bezierCurveTo(-1.13,1.26,-.96,1.19,-.9,1.04),i.bezierCurveTo(-.69,.71,-.08,.62,.46,.68),i.bezierCurveTo(.76,.72,.98,.87,1.12,.94),i.quadraticCurveTo(1.25,.98,1.27,.83),i.bezierCurveTo(1.29,.62,.99,.44,.66,.39),i.quadraticCurveTo(-.38,.28,-1.22,.42);const r=new ks(i,{depth:.083,bevelEnabled:!0,bevelThickness:.036,bevelSize:.037,bevelSegments:2,curveSegments:14});for(const l of[-1,1]){const c=l*.42;sn(n,r,js,0,0,c-.043),nn(n,tr,yn([[-1.44,.2,c],[-1.2,.088,c],[-.71,.063,c],[.64,.073,c],[1.14,.13,c],[1.47,.39,c],[1.51,.54,c],[1.37,.6,c]]),.041,30),nn(n,tr,yn([[-1.25,.54,c*1.13],[-.8,.46,c*1.13],[-.04,.45,c*1.13],[.63,.51,c*1.13],[1.16,.8,c*1.13]]),.021,24);for(const[h,u]of[[-.89,.46],[.12,.43],[.77,.51]])nn(n,tr,yn([[h,.11,c],[h-.04,.26,c],[h+.032,u,c]]),.027,9)}se(n,js,0,.46,0,2.13,.28,.86),se(n,Mp,-.37,.71,0,.9,.17,.73),se(n,js,-1.1,.73,0,.23,.66,.83),se(n,tr,.98,.65,0,.145,.17,.95),en(n,t,"#ffd299",_t(1.08,.72,0),.58,.37);const o=new Zt;if(o.position.set(-.9,.72,.13),o.scale.setScalar(.58),o.rotation.y=.28,zs(o,Sp,Le),n.add(o),!e){for(const[l,c,h,u]of[[-.49,-.17,.65,Yn],[-.18,.08,.78,Sp],[.37,-.14,.61,Mp]]){const d=new Zt;d.position.set(l,.7,c),d.scale.setScalar(h),d.rotation.y=l*2,n.add(d),zs(d,u)}return n}ne(n,L2,-.8,1,-.12,.38,.41,.33).rotation.z=-.25,ne(n,tr,-.94,1.37,-.12,.091,.07,.094);const a=new Zt;a.position.set(-.03,.7,0),n.add(a),ne(a,js,0,.39,0,.306,.346,.29),ne(a,al,.056,.245,0,.27,.081,.294),se(a,tr,.314,.255,0,.059,.107,.132);for(const l of[-.17,.17])ne(a,al,.38,.12,l,.22,.107,.127),nn(a,js,yn([[.01,.53,l],[.26,.54,l*1.6],[.51,.59,l*1.63]]),.084,15),ne(a,th,.49,.585,l*1.63,.074,.086,.084),ne(a,al,.57,.59,l*1.66,.096,.063,.067);ne(a,bp,.105,.805,0,.175,.191,.167),ne(a,th,.223,.728,0,.137,.18,.172).rotation.z=.42,ne(a,bp,.27,.814,0,.059,.05,.064);for(const l of[-.088,.088])ne(a,al,.24,.868,l,.023,.02,.025);ne(a,th,.088,.944,0,.201,.053,.183),ne(a,js,.045,1.055,0,.164,.171,.151).rotation.z=.45,ne(a,js,-.079,1.137,.005,.141,.076,.098).rotation.z=-.5,ne(a,Je,-.184,1.099,.01,.071,.07,.074);for(const l of[-1,1])nn(n,tr,yn([[.5,1.27,l*.23],[1.55,.94,l*.26],[3,.88,l*.25],[4.5,.89,l*.23]]),.016,25,6);return n}const ig=Ae("#584237"),sg=Ae("#473a34"),rg=Ae("#dbe8f2"),D2=Ae("#667381"),og=Ae("#22483e"),I2=Ae("#795034"),N2=Ae("#7da5c4"),U2=new ue({color:"#9ac7e7",roughness:.54,emissive:"#447faa",emissiveIntensity:.68}),O2=new Ku({color:"#69bad8",emissive:"#264871",specular:"#dbffff",shininess:100}),Jo=new Ql(1,3),Do=Jo.attributes.position;for(let s=0;s<Do.count;s++){const t=Do.getX(s),e=Do.getY(s),n=Do.getZ(s),i=1+.115*Math.sin(t*10.9+e*3.6)*Math.cos(n*10.3-e*8.4)+.06*Math.sin(t*19.2-n*15.8)*Math.sin(e*17.7+n*3.7);Do.setXYZ(s,t*i,e*i,n*i)}Jo.computeVertexNormals();og.onBeforeCompile=s=>{s.vertexShader=`varying vec3 foliageP;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 foliageP=position;`),s.fragmentShader=`varying vec3 foliageP;
`+s.fragmentShader.replace("#include <color_fragment>",`
    #include <color_fragment>
    float needles=sin((foliageP.x+foliageP.y*.4)*65.+sin(foliageP.z*7.)*2.7)*sin((foliageP.z-foliageP.y*.39)*69.);
    float sprays=.53+.47*sin(foliageP.x*17.4+foliageP.y*21.3)*sin(foliageP.z*15.+foliageP.x*6.);
    diffuseColor.rgb*=.77+.25*sprays+.17*needles;
    diffuseColor.rgb+=vec3(.026,.045,.044)*smoothstep(.37,.74,foliageP.y)*sprays;
  `)};const F2=new Zn(.062,.085,1,8),z2=new Zn(.45,.82,1,10),B2=new Zn(.018,.23,1,6),k2=new Ma([[0,0],[.72,0],[1,.19],[.94,.36],[.68,.71],[.32,.9],[0,1]].map(s=>new ct(...s)),16),G2=new Di(1,7,5);function V2(){const s=[];for(let e=0;e<32;e++){const n=e/33,i=e*2.39996,r=.68*Math.sin(.42+n*2.69)**.62,o=G2.clone();o.scale(.34,.29,.2),o.rotateX(-.62),o.translate(0,n*1.75,r),o.rotateY(i),s.push(o)}const t=q0(s);return s.forEach(e=>e.dispose()),t}function H2(){const s=[],t=[],e=["#142e24","#2f5340","#255043","#7ba69d","#bdd5dc","#dae6ed"].map(o=>new Ft(o)),n=Ke(341);function i(o,a,l,c){s.push(...o,...a,...l);for(let h=0;h<3;h++)t.push(e[c].r,e[c].g,e[c].b)}for(let o=0;o<11;o++)for(let a=0;a<9;a++){const l=o/11,c=.19+l*2,h=a*ce/9+o*1.71,u=(1-l)**.86*(.68+n()*.24),d=_t(Math.cos(h),0,Math.sin(h)),f=_t(-d.z,0,d.x),_=_t(0,c,0),g=w=>_.clone().addScaledVector(d,w),m=g(u*.63).add(_t(0,.065,0)),p=g(u).add(_t(0,-.13+u*.11,0)),v=g(u*.36),x=v.clone().addScaledVector(f,u*.24),M=v.clone().addScaledVector(f,-u*.24);i(_,x,m,3),i(_,m,M,4),i(x,p,m,4),i(m,p,M,5),i(_,p,x,0),i(_,M,p,1);for(const w of[-1,1])for(let S=0;S<4;S++){const y=g(u*(.25+S*.133)),b=y.clone().addScaledVector(f,w*u*(.33-S*.051)).addScaledVector(d,u*.18);b.y-=.055,i(y,b,y.clone().addScaledVector(d,u*.19).add(_t(0,.035,0)),S%2?2:4)}}const r=new ve;return r.setAttribute("position",new te(s,3)),r.setAttribute("color",new te(t,3)),r.computeVertexNormals(),r}function W2(s,t,e,n,i,r,o){const[a,l,c,h]=i,u=Ke(Math.round(a*8e4)+c*133),d=new Map,f=new ze;function _(p,v,x,M,w,S,y,b,T,C,L,D){f.position.set(x.x+M,x.y+w,x.z+S),f.scale.set(y,b,T),f.rotation.set(C,L,D),f.updateMatrix();const O=d.get(v)??{geometry:p,matrices:[]};O.matrices.push(f.matrix.clone()),d.set(v,O)}const g=h==="mushrooms"?1.95:h==="slope"?3.45:2.5,m=r?3:5;for(let p=0;p<m;p++){const v=Vt.lerp(a,l,(p+.3+u()*.48)/m),{point:x}=e(t,v,c*(g+u()*.83));if(n&&lo(x.x,x.z)<1.08||xa(x.x,x.z)<1.78)continue;const M=h==="slope"?.48+u()*.57:.65+u()*.8;h==="grove"&&p%2===0&&(_(X2,rc,x,0,0,0,M*.73,M*.73,M*.73,0,u()*ce,0),_(F2,ig,x,0,M*.36,0,M*.64,M*.8,M*.64,0,0,0));for(let w=0;w<3;w++){const S=u()*ce,y=.23+u()*.54,b=Math.cos(S)*y,T=Math.sin(S)*y,C=(.27+u()*.24)*M;if(h==="mushrooms"){const L=C*(.7+u()*.4),D=C*.58;_(z2,N2,x,b,L*.38,T,D*.34,L*.85,D*.34,.19,S,.1),_(k2,U2,x,b,L*.75,T,D,L*.37,D,.11,S,-.08),o.push(x.x+b,x.y+L*.9,x.z+T)}else h==="ice"?(_(B2,O2,x,b,C*.7,T,C*1.22,C*1.95,C*1.22,u()*.45,S,u()*.4),w!==0&&o.push(x.x+b,x.y+C*1.6,x.z+T)):(_(Jo,og,x,b,C*.37,T,C,C*.72,C*.86,.12,S,.13),_(Jo,rg,x,b-.026,C*.7,T,C*.81,C*.44,C*.74,.12,S,.13),n&&w!==0&&o.push(x.x+b-.05,x.y+C*.96,x.z+T),!n&&w!==0&&_(Y2,I2,x,b*.74,.12,T*1.12,.09,.105,.09,.8,S,.28))}_(Jo,D2,x,.35,.065,-.46,.35,.18,.25,.21,u()*ce,.22)}for(const[p,{geometry:v,matrices:x}]of d){const M=new ls(v,p,x.length);x.forEach((w,S)=>M.setMatrixAt(S,w)),s.add(M)}}const X2=H2(),Y2=V2();function eh(s,t,e,n,i,r,o){const a=new Zt,l=[],c=[];for(let u=0;u<6;u++){const d=Vt.lerp(n,i,u/5),{point:f,forward:_}=e(t,d,r*(1.94+.2*Math.sin(u*.7))),g=Math.atan2(_.x,_.z),m=.7+.035*Math.sin(u*2.6);if(se(a,ig,f.x,f.y+m*.48,f.z,.15,m,.17).rotation.y=g,se(a,rg,f.x,f.y+m,f.z,.18,.076,.19).rotation.y=g,l.push(f.clone().add(_t(0,m*.83,0))),u===1||u===4){const p=new Zt;p.position.copy(f).add(_t(0,m-.13,0)),p.rotation.y=g-r*Math.PI/2,p.scale.setScalar(.53),a.add(p),Sf(p)}}for(let u=1;u<l.length;u++){const d=l[u-1],f=l[u];for(const _ of[0,.28]){const g=d.clone().add(_t(0,-_,0)),m=f.clone().add(_t(0,-_,0));ln(a,sg,g,m,.075,.1)}for(let _=0;_<6;_++){const g=_/6,m=d.clone().lerp(f,g);m.y-=Math.sin(g*Math.PI)*.12,c.push(...m.toArray())}}const h=Dn(c,"#ffcb76",o,.23,.9);return s.add(a,h),Pn(s,[a]),h}function bf(s,t,e,n,i,r=!1){const o=yn([t.toArray(),t.clone().lerp(e,.5).add(_t(0,-n,0)).toArray(),e.toArray()]),a=nn(s,sg,o,.021,22,5),l=[],c=[],h=Math.ceil(t.distanceTo(e)*5);for(let f=0;f<=h;f++){const _=o.getPointAt(f/h);_.y-=.055,(f%5===2?c:l).push(..._.toArray())}const u=Dn(l,r?"#a6d9ff":"#ffce80",i,.24,.85),d=Dn(c,r?"#e7eaff":"#ef8266",i,.2,.76);return s.add(u,d),{cable:a,primary:u,secondary:d}}function ag(s,t,e,n,i,r){const o=[];if((n?[[.03,.11,-1,"grove"],[.065,.14,1,"mushrooms"],[.13,.205,-1,"mushrooms"],[.21,.28,1,"grove"],[.27,.37,-1,"grove"],[.362,.427,1,"ice"],[.39,.449,-1,"ice"],[.534,.61,-1,"ice"],[.58,.643,1,"mushrooms"],[.622,.696,1,"grove"],[.663,.728,-1,"mushrooms"],[.735,.795,1,"ice"],[.787,.85,-1,"grove"],[.816,.896,1,"mushrooms"],[.88,.945,-1,"grove"],[.901,.944,1,"slope"]]:[[.03,.105,1,"grove"],[.071,.15,-1,"grove"],[.131,.191,1,"grove"],[.187,.24,-1,"shrubs"],[.278,.337,1,"shrubs"],[.365,.434,1,"grove"],[.455,.516,-1,"shrubs"],[.53,.568,1,"shrubs"],[.64,.7,-1,"shrubs"],[.708,.77,1,"grove"],[.772,.835,-1,"grove"],[.81,.879,1,"shrubs"],[.887,.94,-1,"grove"],[.899,.946,1,"slope"]]).forEach(c=>W2(s,t,e,n,c,r,o)),n){const c=Dn(o,"#91dafa",i,.27,.49);return s.add(c),h=>{c.material.opacity=.47+.13*Math.sin(h*1.13)}}const l=[eh(s,t,e,.08,.139,1,i),eh(s,t,e,.204,.258,-1,i),eh(s,t,e,.774,.831,1,i)];return c=>l.forEach((h,u)=>{h.material.opacity=.83+.11*Math.sin(c*1.91+u*2)})}function q2(){let s,t=0,e;const n=new N,i=new N;function r(){if((s==null?void 0:s.state)!=="running"||s.currentTime<t)return;const o=s.currentTime;t=o+.31;for(const[a,l,c]of[[987.77,.042,.73],[1975.5,.016,.48],[2648,.011,.31],[4154,.006,.18]]){const h=s.createOscillator(),u=s.createGain();h.frequency.value=a,u.gain.setValueAtTime(1e-4,o),u.gain.exponentialRampToValueAtTime(l,o+.008),u.gain.exponentialRampToValueAtTime(1e-4,o+c),h.connect(u).connect(s.destination),h.start(o),h.stop(o+c)}}return{unlock(){const o=window.AudioContext??window.webkitAudioContext;o&&(s??(s=new o),s.state==="suspended"&&s.resume().catch(()=>{}))},reset(){e=void 0},tick(o,a,l,c){let h,u=12;if(a)for(const d of o){d.root.getWorldPosition(n),d.kind==="bell"&&(n.y-=.27),a.ray.closestPointToPoint(n,i);const f=a.ray.origin.distanceTo(i);f<u&&f>0&&i.distanceToSquared(n)<d.radius**2&&(u=f,h=d)}h&&h!==e&&(h.charge=1,h.age=0,h.kind==="bell"&&r()),e=h;for(const[d,f]of o.entries()){f.age=(f.age??0)+c,f.charge=Vt.damp(f.charge,f===e?.52:0,3.4,c),f.halo.material.opacity=f.charge*(f.kind==="bell"?.38:.62);const _=f.kind==="bell"?.49*Math.sin(f.age*12)*Math.exp(-f.age*2.4):.12*f.charge*Math.sin(f.age*6);f.root.rotation.z=f.tilt+.084*Math.sin(l*1.33+d*2.3)+_,f.root.position.y=f.base+(f.kind==="bell"?0:.11*Math.sin(l*1.05+d*1.7))}},dispose(){s&&s.state!=="closed"&&s.close().catch(()=>{})}}}function Z2(s){const t=Array.from({length:s},()=>_t(0,0,0)),e=new N,n=new N;return(i,r,o,a,l,c)=>{const h=t[i];if(h.multiplyScalar(Math.exp(-c*2.5)),n.set(r,o,a).add(h),l&&n.distanceToSquared(l.ray.origin)<121){l.ray.closestPointToPoint(n,e);const u=e.subVectors(n,e),d=u.length();d<.8&&d>1e-4&&h.addScaledVector(u,(.8-d)*c*15/d)}return n.set(r,o,a).add(h)}}const ts=Vt.smoothstep,wp=new ue({color:"#634433",roughness:.83}),Ep=new ue({color:"#d9e7ef",roughness:.8});new ue({color:"#dbad59",metalness:.54,roughness:.31});const K2=new ue({color:"#992a39",roughness:.46});function Ri(s,t,e,n=2){const i=new ve,r=new _n(new Float32Array(t*3),3).setUsage(If),o=new _n(new Float32Array(t*2),2).setUsage(If);i.setAttribute("position",r),i.setAttribute("spark",o);const a={value:new Ft(e)},l=new cn({uniforms:{tint:a,spread:{value:n}},transparent:!0,depthWrite:!1,blending:hs,vertexShader:`
      attribute vec2 spark; varying float opacity; uniform float spread;
      void main(){
        vec4 p=modelViewMatrix*vec4(position,1.);
        gl_Position=projectionMatrix*p;
        gl_PointSize=clamp(spark.x*440./max(1.,-p.z),1.,spread);
        opacity=spark.y;
      }`,fragmentShader:`
      uniform vec3 tint; varying float opacity;
      void main(){
        float r=length(gl_PointCoord-.5)*2.;
        float core=1.-smoothstep(.18,.63,r);
        float edge=(1.-smoothstep(.05,1.,r))*.27;
        gl_FragColor=vec4(tint,opacity*(core*.8+edge));
        #include <colorspace_fragment>
      }`}),c=new co(i,l);return c.frustumCulled=!1,s.add(c),{points:c,position:r,state:o,tint:a,commit(){r.needsUpdate=o.needsUpdate=!0}}}function $2(s,t,e,n,i){const r=new Zt;r.name="Timber arch with garland lights",r.position.copy(t),r.rotation.y=Math.atan2(e.x,e.z),s.add(r);const o=[];for(let u=0;u<=12;u++){const d=u/12*Math.PI;o.push(_t(Math.cos(d)*2.43,3.15+Math.sin(d)*1.65,0))}for(const u of[-1,1])pe(r,wp,u*2.43,1.52,0,.28,3.38,.34),pe(r,Ep,u*2.43,.21,0,.48,.32,.5);for(let u=1;u<o.length;u++){ln(r,wp,o[u-1],o[u],.29,.36);const d=_t(0,.16,0);ln(r,Ep,o[u-1].clone().add(d),o[u].clone().add(d),.087,.43)}const a=["#ffbf64","#ffe6a2","#f98784","#8edac2"],l=a.map(u=>new Fn({color:u,toneMapped:!1})),c=new Di(.052,8,6);r.updateMatrixWorld(!0);const h=a.map(()=>[]);for(const u of[-1,1])for(let d=0;d<31;d++){const f=d/30*Math.PI,_=_t(Math.cos(f)*2.38,3.1+Math.sin(f)*1.61,u*.225),g=d%a.length,m=new jt(c,l[g]);m.position.copy(_),r.add(m),h[g].push(...r.localToWorld(_).toArray())}h.forEach((u,d)=>s.add(Dn(u,a[d],n,.25,.98))),i.push(r)}function J2(s){const t={value:0},e={value:0},n=[],i=[];for(let a=0;a<=40;a++){const l=(a/40-.5)*21.8,c=.46*Math.sin(-l*.44),h=1.6-.58*ts(Math.abs(l),8,10.9)+.14*Math.cos(l*.8);n.push(l,-.14,c-h,l,-.14,c+h),a<40&&i.push(a*2,a*2+1,a*2+2,a*2+1,a*2+3,a*2+2)}const r=new ve().setAttribute("position",new te(n,3));r.setIndex(i);const o=new jt(r,new cn({side:an,uniforms:{time:t,warmth:e},vertexShader:"varying vec2 p;void main(){p=position.xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`
      varying vec2 p;uniform float time,warmth;
      void main(){
        float edge=smoothstep(.78,1.55,abs(p.y-.46*sin(-p.x*.44)));
        float filigree=pow(.5+.5*sin(p.x*18.4+p.y*31.+.47*sin(p.x*11.)),37.);
        float shine=.62+.29*sin(p.x*33.+p.y*15.+time*.61);
        float reflection=exp(-abs(p.x-1.32)*1.65)+exp(-abs(p.x+1.30)*1.8);
        vec3 col=mix(vec3(.075,.14,.21),vec3(.38,.52,.62),edge)+filigree*vec3(.12,.19,.24);
        col+=shine*reflection*warmth*vec3(.31,.16,.062)*(1.-edge);
        gl_FragColor=vec4(col,1.);
      }`}));return o.name="Frosted creek",s.add(o),{clock:t,warmth:e}}function Q2(s,t,e,n){const i=n?4:6,r=new Ou({map:e,color:"#a6bdce",transparent:!0,depthWrite:!1,opacity:.16,toneMapped:!1}),o=t.map(a=>Array.from({length:i},(l,c)=>{const h=new ym(r.clone());return s.add(h),{origin:a,sprite:h,i:c}})).flat();return r.dispose(),a=>{for(const{origin:l,sprite:c,i:h}of o){const u=(a*.23+h/i)%1;c.position.set(l.x+u*u*1.35,l.y+u*2.9,l.z+.36*u*Math.sin(a*.45+h)),c.scale.setScalar(.34+u*1.55),c.material.opacity=.18*Math.sin(u*Math.PI)**1.2}}}function j2(s,t){const e=Ke(317),n=t.filter((r,o)=>o%3===0).map(({point:r,scale:o})=>({x:r.x+.9*o,z:r.z,h:r.y+3.8*o,phase:e()*10})),i=Ri(s,n.length*4,"#d8eaff",6);return r=>{n.forEach(({x:o,z:a,h:l,phase:c},h)=>{for(let u=0;u<4;u++){const d=(r+c-u*.08)%9,f=Math.min(d/2.1,1);i.position.setXYZ(h*4+u,o+f*(.5+u*.17),l-2.9*f*f,a+.3*Math.sin(6*f+u)),i.state.setXY(h*4+u,.052,Math.sin(f*Math.PI)*.54)}}),i.commit()}}function tw(s){const t=Ke(s),e=[],n=[],i=[],r=11,o=36,a=new Ft("#56718e"),l=new Ft("#bdcfe1"),c=new Ft,h=t()*ce;for(let d=0;d<=r;d++){const f=d/r;for(let _=0;_<=o;_++){const g=_/o*ce,m=.79+.16*Math.sin(g*3+h)+.1*Math.cos(g*7-h)+.055*Math.sin(g*11+f*8),p=Math.pow(1-f,.88)*m,v=f+Math.sin(3*g+h)*Math.sin(Math.PI*f)*.073+.038*Math.cos(g*9+f*11)*Math.sin(Math.PI*f);e.push(Math.cos(g)*p+f*.19*Math.sin(h),v,Math.sin(g)*p+f*.13*Math.cos(h));const x=ts(v,.46+.09*Math.sin(g*4+h)+.025*Math.cos(g*13),.76);if(c.copy(a).lerp(l,x).multiplyScalar(.89+.14*Math.sin(g*5+h+f*8)),n.push(c.r,c.g,c.b),d<r&&_<o){const M=d*(o+1)+_;i.push(M,M+o+1,M+1,M+1,M+o+1,M+o+2)}}}const u=new ve().setAttribute("position",new te(e,3)).setAttribute("color",new te(n,3));return u.setIndex(i),u.computeVertexNormals(),u}function ew(s,t){const e=Ke(87373),n=new Zn(.032,.3,1,5,1),i=new ls(n,new Ku({color:"#89c9ec",emissive:"#142e55",specular:"#d1f1ff",shininess:112,transparent:!0,opacity:.85,flatShading:!0}),t?39:60),r=new ze;let o=0;for(const x of[.25,.33,.405,.47,.55,.63,.75]){const M=x*ce,w=on.x+Math.cos(M)*on.rx*1.32,S=on.z+Math.sin(M)*on.rz*1.24;for(let y=0;y<(t?5:8);y++){const b=w+(e()-.5)*2.1,T=S+(e()-.5)*1.9;if(lo(b,T)<1.12||xa(b,T)<1.6)continue;const C=.39+e()*.79;r.position.set(b,Cn(b,T)+C*.38,T),r.scale.set(C*.68,C,C*.68),r.rotation.set((e()-.5)*.65,e()*ce,(e()-.5)*.52),r.updateMatrix(),i.setMatrixAt(o++,r.matrix)}}i.count=o,s.add(i);const a=Ri(s,t?40:72,"#b5ffd7",7),l=Z2(a.position.count),c=Array.from({length:t?4:7},(x,M)=>{const w=.235+M*(t?.14:.072),S=De.forest.getPointAt(w),y=De.forest.getTangentAt(w);return S.addScaledVector(_t(-y.z,0,y.x),(M%2?1:-1)*(2.4+e()*.62)),{x:S.x,z:S.z,y:Cn(S.x,S.z)+.7+e()*.82,phase:e()*ce}}),h=Array.from({length:a.position.count},(x,M)=>{if(M<c.length*3){const{x:b,y:T,z:C,phase:L}=c[M%c.length];return{x:b+(e()-.5)*1.24,z:C+(e()-.5)*1.38,y:T+e()*.7,phase:L+M*.41}}const w=e()*ce,S=on.x+Math.cos(w)*(on.rx+2.2+e()*2),y=on.z+Math.sin(w)*(on.rz+1.8+e()*2);return{x:S,z:y,y:Cn(S,y)+.36+e()*2,phase:e()*ce}}),u=new ms;u.moveTo(0,0),u.quadraticCurveTo(.28,.46,.37,.22),u.quadraticCurveTo(.52,-.01,.15,-.06),u.quadraticCurveTo(.28,-.26,.07,-.19),u.lineTo(0,0);const d=new qu(u,7),f=new Fn({color:"#addfff",side:an,transparent:!0,opacity:.84}),_=new ls(d,f,t?8:14);_.frustumCulled=!1,s.add(_);const g=c;_.count=g.length*2;const m=new ue({vertexColors:!0,roughness:.96,flatShading:!0,side:an});for(const[x,M,w,S,y]of[[0,89,14,22,24],[1,93,39,27,29],[2,87,57,24,24],[3,111,22,29,36],[4,103,65,33,33],[5,81,-2,25,21]]){const b=new jt(tw(849+x*797),m);b.position.set(M,-2.7,w),b.scale.set(S,y,S*1.24),b.rotation.y=x*.71,s.add(b)}const p=[[.14,0],[.14,.19],[1,.19],[.49,.42],[.76,.39],[.34,.65],[.49,.62],[0,1]].map(([x,M])=>new ct(x,M)),v=new ls(new Ma(p,9),new ue({color:"#253b4b",roughness:1,side:an,flatShading:!0}),t?32:60);for(let x=0;x<v.count;x++){const M=58+e()*20,w=15+e()*61,S=2.4+e()*5.3;r.position.set(M,Cn(M,w)-.4,w),r.scale.set(S*.25,S,S*.25),r.rotation.set(0,e()*ce,0),r.updateMatrix(),v.setMatrixAt(x,r.matrix)}return s.add(v),(x,M,w)=>{h.forEach(({x:S,y,z:b,phase:T},C)=>{const L=l(C,S+.68*Math.sin(x*.74+T),y+.43*Math.sin(x*1.01+T*2),b+.58*Math.cos(x*.57+T),M,w);a.position.setXYZ(C,L.x,L.y,L.z),a.state.setXY(C,.043,.22+.62*(.5+.5*Math.cos(x*2.7+T*8))**3)}),a.commit(),g.forEach(({x:S,y,z:b,phase:T},C)=>{for(const L of[-1,1]){r.position.set(S+1.1*Math.sin(x*.88+T),y+.58+.43*Math.sin(x*1.49+T),b+.78*Math.cos(x*.66+T));const D=.21+.94*Math.sin(x*14+T);r.rotation.set(-.3,L===1?D:Math.PI-D,.18*Math.sin(x*2+T)),r.scale.setScalar(.79),r.updateMatrix(),_.setMatrixAt(C*2+(L===1?1:0),r.matrix)}}),_.instanceMatrix.needsUpdate=!0}}function nw(s,t,e){const n=new Zt,i=new Zt;n.name="Surprise gift",n.add(i),s.add(n);const r=K2.clone(),o=zs(i,r),a=en(i,t,"#fff0bc",_t(0,.52,0),.95,0),l=en(n,t,"#ffd58f",_t(0,.84,0),1.72,0),c=Ri(n,e?20:32,"#ffc46e",9),h=Ke(5729),u=Array.from({length:c.position.count},()=>_t((h()-.5)*2,.2+h(),(h()-.5)*2));let d=1/0,f,_,g,m,p,v;return{place(x,M,w){n.position.copy(x),d=M,f=void 0,_=1/0,g=m=0,v=!1,p=w,r.color.set(w?"#c48631":"#992a39"),n.visible=!1,i.visible=!1,o.rotation.x=0},tick(x,M,w,S,y=0){if(x<d)return;f??(f=M);const b=M-f;n.visible=w>.04;const T=ts(b,.1,.82)*w;i.visible=T>.005,i.position.y=.33+.13*Math.sin(M*2.2),i.scale.setScalar(Math.max(.001,T)),i.rotation.y=.31*M,i.updateWorldMatrix(!0,!0),g=Math.max(0,g-y);const C=!!(S&&T>.7&&S.ray.origin.distanceToSquared(n.position)<100&&S.intersectObject(i,!0).some(({object:D})=>D.isMesh));(C&&!v&&g===0||p&&b>.95&&_===1/0)&&(_=0,g=1.5),Number.isFinite(_)&&(_+=y),v=C;const L=ts(_,0,.26)*(1-ts(_,.85,1.48));m=Vt.damp(m,L,17,y),o.rotation.x=-m*1.42,a.material.opacity=m*.94,l.material.opacity=w*(1-ts(b,.24,.94))*ts(b,0,.14)*.62;for(const[D,O]of u.entries()){const P=Number.isFinite(_)?_:b,I=1-Math.exp(-P*1.75),F=D<6&&P>1.35;c.position.setXYZ(D,O.x*I*1.32+(F?.13*Math.sin(M*2+D):0),.68+O.y*I*1.62-Math.min(P,1.4)**2*.25+(F?.12*Math.sin(M*2.8+D):0),O.z*I*1.3);const G=F?.25*(.6+.4*Math.sin(M*3+D)):ts(P,0,.19)*(1-ts(P,.6,1.38));c.state.setXY(D,.072,G*w)}c.commit()},visible(){return n.visible&&i.visible},hit(x){return x.intersectObject(i,!0).some(({object:M})=>M.isMesh)}}}const pu=Ae("#9c552e",0,.81),Ci=Ae("#654030"),Pi=Ae("#224c38"),iw=Ae("#233c39",.25,.41),wi=Ae("#242533",.45,.48),sw=Ae("#d4e5ef",0,.85),rw=new Fn({color:"#ffc680"}),oc=[Yn,Pi,Ae("#d6a44f"),Ae("#3b587d")];function wf(s,t,e,n,i){const r=new Zt;r.position.set(t,e,n),r.scale.setScalar(i),s.add(r),sn(r,new zn(.36,.103,10,30),Pi);for(let a=0;a<22;a++){const l=a*ce/22,c=ne(r,a%5===0?Yn:Pi,.365*Math.cos(l),.365*Math.sin(l),.072,.055,.085,.05);c.rotation.z=l}const o=new Zt;o.position.set(0,-.34,.13),o.scale.setScalar(.56),r.add(o),Sf(o)}function zr(s,t,e,n,i,r){const o=new Zt;o.position.set(t,e,n),o.rotation.z=r,o.scale.setScalar(i),s.add(o);const a=yn([[0,0,0],[0,.52,0],[0,1.11,0],[.06,1.4,0],[.31,1.51,0],[.52,1.34,0],[.52,1.15,0]]),l=new jl(a,56,.091,12),c=l.attributes.uv,h=[],u=new Ft("#fff0d7"),d=new Ft("#ae2035");for(let _=0;_<c.count;_++){const g=(c.getX(_)*11+c.getY(_))%1;h.push(...(g<.38?d:u).toArray())}l.setAttribute("color",new te(h,3)),sn(o,l,ow);const f=a.getPoint(1);ne(o,Je,f.x,f.y,f.z,.09,.09,.09)}const ow=new ue({vertexColors:!0,roughness:.39});function aw(s,t){const e=new ms;e.moveTo(-1.38,0),e.lineTo(1.38,0),e.lineTo(1.38,2.15),e.lineTo(0,3.37),e.lineTo(-1.38,2.15),e.closePath(),sn(s,new ks(e,{depth:2.27,bevelSize:.065,bevelThickness:.065,bevelSegments:2}),pu,0,.06,-1.14);for(const n of[-1,1]){se(s,Ci,n*.78,2.86,0,1.99,.23,2.82).rotation.z=-n*.72,se(s,Je,n*.78,2.97,0,2.02,.17,2.91).rotation.z=-n*.72,nn(s,Je,yn([[0,3.53,1.46],[n*.37,3.17,1.49],[n*.74,2.88,1.49],[n*1.12,2.53,1.49],[n*1.55,2.22,1.46]]),.056),se(s,Je,n*1.3,1.11,1.19,.073,2.03,.075),se(s,Ci,n*.86,1.31,1.18,.76,.86,.12),se(s,rw,n*.86,1.32,1.253,.57,.65,.034),se(s,Je,n*.86,1.33,1.28,.051,.69,.045),se(s,Je,n*.86,1.35,1.28,.61,.053,.045),en(s,t,"#ffc16e",_t(n*.86,1.32,1.27),1.27,.38);for(let i=0;i<5;i++)ne(s,oc[i%4],n*(.29+i*.25),2.09,1.24,.075,.082,.047)}se(s,Ci,0,.58,1.17,.64,1.12,.11),nn(s,Je,yn([[-.343,.13,1.24],[-.335,.94,1.24],[0,1.25,1.24],[.33,.94,1.24],[.343,.13,1.24]]),.046),wf(s,0,2.44,1.25,.88),se(s,pu,.82,3.11,-.47,.37,.82,.48),se(s,Je,.82,3.55,-.47,.44,.12,.54)}function Tp(s,t,e,n){for(const r of[-1.05,1.05])for(const o of[-.63,.63])se(s,Ci,r,1.05,o,.11,2.1,.12),ne(s,Le,r,2.13,o,.094,.1,.094);se(s,Pi,0,.47,.54,2.08,.86,.22),se(s,pu,0,.93,.53,2.28,.13,.62),se(s,Ci,0,.55,-.64,2.18,1.16,.13);const i=[];for(let r=0;r<12;r++){const o=(r-5.5)*.209,a=se(s,r%2?Je:e,o,2.19,0,.215,.075,1.65);a.rotation.x=.19,ne(s,r%2?Je:e,o,2.025,.82,.105,.15,.048),ne(s,Yl,o,1.93,.79,.038,.042,.034),i.push(o,1.93,.83)}if(s.add(Dn(i,"#ffca85",t,.22,.8)),n)for(let r=0;r<5;r++){const o=Bi(s,r%2?Pi:Je,[[0,0],[.083,0],[.1,.17],[.104,.2],[.084,.2],[.076,.17],[.06,.04],[0,.04]],14);o.position.set((r-2)*.27,1,.6+r%2*.14),sn(s,new zn(.064,.016,7,12),Je,o.position.x+.096,1.11,o.position.z),ne(s,Ci,o.position.x,1.18,o.position.z,.075,.012,.077);for(let a=0;a<3;a++)se(s,Je,o.position.x+(a-1)*.037,1.197,o.position.z+Math.sin(a)*.034,.036,.034,.036)}if(n){const r=new Zt;r.position.set(0,2.51,.8),s.add(r),se(r,Ci,0,0,0,.78,.48,.075),se(r,Le,0,0,.044,.72,.425,.028),se(r,Pi,0,0,.065,.65,.36,.032),se(r,Je,-.024,-.023,.11,.21,.155,.064),sn(r,new zn(.058,.024,8,17),Je,.095,-.012,.138);for(const o of[-.068,.012])nn(r,Je,yn([[o,.078,.12],[o+.02,.107,.12],[o,.143,.12]]),.011,8,5)}else for(let r=0;r<4;r++){const o=new Zt;o.position.set((r-1.5)*.47,.99,.63),o.scale.setScalar(.43+r*.035),o.rotation.y=r*.37,s.add(o),zs(o,oc[(r+1)%4])}wf(s,0,.55,.69,.53),en(s,t,"#ffba70",_t(0,1.35,.4),2.3,.28)}function lw(s,t){ne(s,t,0,0,0,.46,.24,.17),ne(s,t,.29,.19,0,.14,.29,.134).rotation.z=-.55,ne(s,t,.49,.36,0,.23,.13,.12).rotation.z=-.23,ne(s,Je,.64,.31,0,.103,.087,.102);for(const e of[-1,1]){ne(s,wi,.49,.4,e*.1,.034,.032,.021),ne(s,t,.382,.48,e*.069,.048,.11,.041).rotation.z=.17;const n=e*.1;nn(s,t,yn([[.26,-.09,n],[.4,-.25,n],[.54,-.35+e*.06,n]]),.058,12),nn(s,t,yn([[-.3,-.1,n],[-.4,-.31,n],[-.49,-.46+e*.08,n]]),.062,12),ne(s,Le,.54,-.35+e*.06,n,.072,.055,.054),ne(s,Le,-.49,-.46+e*.08,n,.07,.055,.056)}nn(s,Le,yn([[.31,.44,0],[.21,.3,-.025],[.12,.14,0]]),.077,12),nn(s,Le,yn([[-.4,.06,0],[-.64,-.05,0],[-.72,-.29,0],[-.65,-.43,0]]),.058,12),ne(s,Yn,-.08,.165,0,.23,.107,.205),ne(s,Le,-.08,.237,0,.19,.058,.147)}function cw(s,t,e){Bi(s,Ci,[[0,.018],[2.35,.018],[2.55,.07],[2.55,.22],[2.4,.3],[0,.3]]),Bi(s,Le,[[2.39,.23],[2.55,.2],[2.56,.13],[2.51,.12],[2.39,.18]],48);const n=new Zt;s.add(n),Bi(n,Le,[[0,.28],[.43,.28],[.38,.44],[.26,.57],[.19,.72],[.19,2.99],[.34,3.17],[0,3.18]]);const i=[0,.16,.34,.6,.83,1],r=[4.19,3.98,3.72,3.5,3.41,3.39],o=16;for(let d=0;d<o;d++){const f=[],_=[];for(let m=0;m<i.length;m++)for(let p=0;p<=4;p++){const v=(d+p/4)*ce/o,x=.09+i[m]*2.44,M=r[m]-.041*i[m]*Math.sin(p/4*Math.PI);if(f.push(x*Math.cos(v),M,x*Math.sin(v)),m>0&&p<4){const w=m*5+p;_.push(w-5,w-4,w,w-4,w+1,w)}}const g=new ve().setAttribute("position",new te(f,3));g.setIndex(_),g.computeVertexNormals(),sn(n,g,d%2?lg:cg)}Bi(n,Yn,[[2.41,3.24],[2.52,3.25],[2.57,3.32],[2.53,3.42],[2.4,3.43]],64);for(const d of[3.23,3.44]){const f=sn(n,new zn(2.49,.042,8,64),Le,0,d,0);f.rotation.x=Math.PI/2}const a=tg(n,Le,.27);a.position.y=4.44;const l=[];for(let d=0;d<64;d++){const f=d*ce/64;l.push(2.54*Math.cos(f),3.332,2.54*Math.sin(f))}n.add(Dn(l,"#ffc37c",t,.24,.95)),en(n,t,"#ffb45c",_t(0,2.81,0),4.1,.19);const c=Array.from({length:e?5:7},(d,f)=>{const _=f*ce/(e?5:7),g=new Zt,m=1.83*Math.cos(_),p=1.83*Math.sin(_);return g.position.set(m,1.37,p),g.rotation.y=-_-Math.PI/2,n.add(g),ln(n,Le,_t(m,.3,p),_t(m,3.33,p),.043),lw(g,[Je,Ae("#89604c"),Ae("#40556a")][f%3]),g}),h=n.children.filter(d=>!c.includes(d));n.updateMatrixWorld(!0);const u=new Zt;n.remove(...h),u.add(...h),Pn(u,[u]),n.add(u);for(const d of c){n.remove(d);const f=d.position.clone(),_=d.rotation.y;d.position.set(0,0,0),d.rotation.y=0,Pn(d,[d]),d.position.copy(f),d.rotation.y=_,n.add(d)}return d=>{n.rotation.y=d*.17,c.forEach((f,_)=>f.position.y=1.37+.27*Math.sin(d*1.1+_*2.4))}}const lg=Ae("#ad3144",.06,.56),cg=Ae("#f5dfbf",.04,.52);lg.side=cg.side=an;function hw(s,t,e,n,i){const r=sn(s,new zn(i,.047,9,24),wi,t,e,n);r.rotation.y=Math.PI/2,ne(s,Le,t,e,n,.054,.097,.097);for(let o=0;o<8;o++){const a=o*ce/8;ln(s,Le,_t(t,e,n),_t(t,e+i*Math.cos(a),n+i*Math.sin(a)),.023)}return r}function uw(s,t,e,n,i){const r=new fr(Array.from({length:15},(u,d)=>{const f=.294+d*.25/14;return e(t,f,-4.35).point})),o=new Zt;s.add(o);for(const u of[-1,1]){const d=new fr(r.getSpacedPoints(42).map((f,_)=>{const g=r.getTangentAt(_/42);return f.addScaledVector(_t(-g.z,0,g.x),u*.47),f.y=Cn(f.x,f.z)+.16,f}));nn(o,wi,d,.037,68,7)}const a=r.getLength(),l=Math.ceil(a/.49);for(let u=0;u<=l;u++){const d=r.getPointAt(u/l),f=r.getTangentAt(u/l);se(o,Ci,d.x,d.y+.075,d.z,1.32,.11,.23).rotation.y=Math.atan2(f.x,f.z)}Pn(s,[o]);const c=[];for(let u=0;u<3;u++){const d=new Zt,f=new Zt,_=[];se(f,wi,0,.36,0,1.12,.19,u===0?2.3:1.77);for(const g of[-1,1])for(const[m,p]of(u===0?[-.76,-.16,.72]:[-.59,.59]).entries()){const v=new Zt,x=u===0&&m<2?.32:.23;hw(v,0,0,0,x),Pn(v,[v]),v.position.set(g*.51,.16+x,p),d.add(v),_.push(v)}if(u===0){const g=Bi(f,iw,[[0,0],[.37,0],[.41,.08],[.41,1.42],[.33,1.54],[0,1.54]]);g.rotation.x=Math.PI/2,g.position.set(0,.95,1.02);for(const p of[-.39,.13,.73])sn(f,new zn(.412,.034,8,26),Le,0,.95,p);ne(f,wi,0,.95,1.06,.36,.36,.085),sn(f,new zn(.296,.035,9,26),Le,0,.95,1.125),ne(f,Yl,0,1.13,1.21,.122,.13,.088),en(f,n,"#ffd38c",_t(0,1.13,1.275),1.09,.57),Bi(f,wi,[[0,0],[.106,0],[.103,.36],[.145,.42],[.17,.49],[.16,.54],[.1,.54],[.095,.39]]).position.set(0,1.27,.64),se(f,Yn,0,.81,-.75,1.04,.85,.71);for(const p of[-1,1])se(f,Le,p*.506,1.31,-.75,.065,.45,.56),se(f,Yl,p*.546,1.31,-.75,.035,.34,.41),se(f,wi,p*.568,1.31,-.75,.025,.37,.038);se(f,wi,0,1.64,-.76,1.21,.16,.89),se(f,Le,0,.42,1.18,1.24,.1,.17)}else{se(f,u===1?Yn:Pi,0,.55,0,1.1,.34,1.82);const g=[];for(const m of[-1,1]){se(f,Le,m*.53,.72,0,.062,.066,1.83);for(let p=0;p<8;p++)g.push(m*.566,.655+Math.sin(p*Math.PI/7)*.045,(p-3.5)*.21)}f.add(Dn(g,"#ffca7a",n,.19,.88));for(let m=0;m<6;m++){const p=new Zt;p.position.set((m%2-.5)*.47,.67+(m===5?.35:0),(Math.floor(m/2)-1)*.53),p.scale.setScalar(.6+m%3*.08),p.rotation.y=m*.58,f.add(p),zs(p,oc[(m+u)%4],m%3===0?Je:Le)}}Pn(f,[f]),d.add(f),s.add(d),c.push({car:d,wheels:_})}const h=Ri(c[0].car,i?16:29,"#c8d9ec",23);return u=>{const d=a-6,_=d*(1-Math.exp(-u*.61/d)),g=5.15+_;c.forEach(({car:m,wheels:p},v)=>{const x=Vt.clamp((g-v*2.19)/a,0,1),M=r.getTangentAt(x);m.position.copy(r.getPointAt(x)),m.rotation.y=Math.atan2(M.x,M.z);for(const w of p)w.rotation.x=-_/(w.position.y-.16)});for(let m=0;m<h.position.count;m++){const p=(u*.62+m*.119)%1;h.position.setXYZ(m,Math.sin(m*2.4)*p*.26,1.83+p*1.9,.65-p*(.58+Math.sin(m)*.12)),h.state.setXY(m,.19+p*.52,Math.sin(Math.PI*p)*.145)}h.commit()}}function Ap(s,t){for(const[r,o]of t?[[.52,.59],[1.21,.47],[1.79,.34]]:[[.39,.45],[.99,.36],[1.47,.28]])ne(s,sw,0,r,0,o,o,o);const e=t?1.8:1.48;for(const r of[-1,1])ne(s,wi,r*.1,e+.067,t?.304:.252,.037,.039,.023),nn(s,Ci,yn([[r*.3,e-.59,0],[r*.57,e-.46,.02],[r*.7,e-.27,.09]]),.035,14);const n=sn(s,new Gu(.059,.24,12),Ae("#e98d34"),0,e-.03,t?.41:.34);n.rotation.x=Math.PI/2;const i=sn(s,new zn(t?.295:.234,.061,9,23),t?Pi:Yn,0,e-.26,0);i.rotation.x=Math.PI/2,se(s,t?Pi:Yn,.13,e-.39,t?.31:.24,.14,.32,.083).rotation.z=.21;for(let r=0;r<3;r++)ne(s,wi,0,e-.48-r*.15,.34,.044,.043,.031);t?Bi(s,wi,[[0,2.05],[.41,2.05],[.4,2.11],[.26,2.11],[.23,2.45],[0,2.46]]):(ne(s,Yn,0,e+.23,0,.277,.175,.27),ne(s,Je,.063,e+.401,-.015,.084,.08,.083))}function fw(s,t,e,n,i,r){const o=new Zt;s.add(o);function a(g,m,p,v=o,x=!1){const{point:M,side:w}=e(t,g,m),S=new Zt;p(S),S.position.copy(M);const y=x?t.getPointAt(Math.max(0,g-.12)).sub(M):w.multiplyScalar(-Math.sign(m));return S.rotation.y=Math.atan2(y.x,y.z),v.add(S),S}a(.245,4.04,g=>aw(g,n),o,!0),a(.282,4.18,g=>Tp(g,n,Yn,!0),o,!0),a(.317,4.13,g=>Tp(g,n,Pi,!1),o,!0),a(.214,2,g=>zr(g,0,0,0,1,-.18)),a(.271,-2.69,g=>zr(g,0,0,0,1.28,.13)),a(.369,2.32,g=>zr(g,0,0,0,.89,-.12)),a(.493,4.54,g=>{for(let m=0;m<6;m++){const p=new Zt;p.position.set((m%3-1)*.62,m>=3?.55:0,m>=3?-.16:.2),p.rotation.y=m*.68,g.add(p),zs(p,oc[m%4])}});const l=new Zt;s.add(l);let c;a(.552,5.32,g=>{c=cw(g,n,i)},l),a(.538,-2.41,g=>Ap(g,!0)),a(.645,3,g=>Ap(g,!1));const h=new Zt,u=e(t,.185,0);h.position.copy(u.point),h.rotation.y=Math.atan2(u.forward.x,u.forward.z),o.add(h),wf(h,0,4.34,-.26,1);for(const g of[-1,1]){const m=a(.181,g*2.02,()=>{},l),p=new Zt;m.add(p),p.position.set(0,2.76,0),eg(p).scale.setScalar(.94),du(p,n,r,{kind:"bell",radius:.43})}for(const[g,m,p]of[[.246,4.03,1],[.311,4.12,.84],[.552,5.05,1.24]]){const{point:v}=e(t,g,m),x=new Ul("#ffaf5b",19*p,8.5,2);x.position.copy(v).add(_t(0,2.19,0)),s.add(x)}const d=ag(s,t,e,!1,n,i);a(.782,-3.98,g=>{const m=ng(g,n,!1);m.rotation.y=.94,m.scale.setScalar(1.16);for(const[p,v,x]of[[-.79,.92,.59],[.02,1.03,.78],[.81,.67,.61]]){const M=new Zt;M.position.set(p,0,v),M.scale.setScalar(x),M.rotation.y=p,g.add(M),zs(M,p>0?Pi:Yn)}},o,!0),a(.745,2.33,g=>{zr(g,0,0,0,.87,-.18),zr(g,.59,0,-.12,.64,.27)}),a(.842,-2.57,g=>zr(g,0,0,0,.7,.14),o,!0);const f=[];for(const[g,m,p,v]of[[.266,.31,1,3.9],[.759,.812,-1,3.42]]){const x=e(t,g,p*v).point,M=e(t,m,p*v).point;for(const S of[x,M])se(o,Ci,S.x,S.y+1.55,S.z,.123,3.1,.13),ne(o,Le,S.x,S.y+3.11,S.z,.12,.13,.12);const w=bf(o,x.add(_t(0,3.03,0)),M.add(_t(0,3.03,0)),.52,n);f.push(w)}const _=uw(s,t,e,n,i);return Pn(s,[o]),g=>{d(g),f.forEach(({primary:m,secondary:p},v)=>{m.material.opacity=.87+.1*Math.sin(g*1.36+v*1.94),p.material.opacity=.66+.17*Math.cos(g*.97+v)}),_(g),c(g)}}const He=new ei,ll=new N,Rp=new ct,Cp=new ct,Pp=new ct;class dw{constructor(t){this.geometry=t.geometry,this.randomFunction=Math.random,this.indexAttribute=this.geometry.index,this.positionAttribute=this.geometry.getAttribute("position"),this.normalAttribute=this.geometry.getAttribute("normal"),this.colorAttribute=this.geometry.getAttribute("color"),this.uvAttribute=this.geometry.getAttribute("uv"),this.weightAttribute=null,this.distribution=null}setWeightAttribute(t){return this.weightAttribute=t?this.geometry.getAttribute(t):null,this}build(){const t=this.indexAttribute,e=this.positionAttribute,n=this.weightAttribute,i=t?t.count/3:e.count/3,r=new Float32Array(i);for(let l=0;l<i;l++){let c=1,h=3*l,u=3*l+1,d=3*l+2;t&&(h=t.getX(h),u=t.getX(u),d=t.getX(d)),n&&(c=n.getX(h)+n.getX(u)+n.getX(d)),He.a.fromBufferAttribute(e,h),He.b.fromBufferAttribute(e,u),He.c.fromBufferAttribute(e,d),c*=He.getArea(),r[l]=c}const o=new Float32Array(i);let a=0;for(let l=0;l<i;l++)a+=r[l],o[l]=a;return this.distribution=o,this}setRandomGenerator(t){return this.randomFunction=t,this}sample(t,e,n,i){const r=this._sampleFaceIndex();return this._sampleFace(r,t,e,n,i)}_sampleFaceIndex(){const t=this.distribution[this.distribution.length-1];return this._binarySearch(this.randomFunction()*t)}_binarySearch(t){const e=this.distribution;let n=0,i=e.length-1,r=-1;for(;n<=i;){const o=Math.ceil((n+i)/2);if(o===0||e[o-1]<=t&&e[o]>t){r=o;break}else t<e[o]?i=o-1:n=o+1}return r}_sampleFace(t,e,n,i,r){let o=this.randomFunction(),a=this.randomFunction();o+a>1&&(o=1-o,a=1-a);const l=this.indexAttribute;let c=t*3,h=t*3+1,u=t*3+2;return l&&(c=l.getX(c),h=l.getX(h),u=l.getX(u)),He.a.fromBufferAttribute(this.positionAttribute,c),He.b.fromBufferAttribute(this.positionAttribute,h),He.c.fromBufferAttribute(this.positionAttribute,u),e.set(0,0,0).addScaledVector(He.a,o).addScaledVector(He.b,a).addScaledVector(He.c,1-(o+a)),n!==void 0&&(this.normalAttribute!==void 0?(He.a.fromBufferAttribute(this.normalAttribute,c),He.b.fromBufferAttribute(this.normalAttribute,h),He.c.fromBufferAttribute(this.normalAttribute,u),n.set(0,0,0).addScaledVector(He.a,o).addScaledVector(He.b,a).addScaledVector(He.c,1-(o+a)).normalize()):He.getNormal(n)),i!==void 0&&this.colorAttribute!==void 0&&(He.a.fromBufferAttribute(this.colorAttribute,c),He.b.fromBufferAttribute(this.colorAttribute,h),He.c.fromBufferAttribute(this.colorAttribute,u),ll.set(0,0,0).addScaledVector(He.a,o).addScaledVector(He.b,a).addScaledVector(He.c,1-(o+a)),i.r=ll.x,i.g=ll.y,i.b=ll.z),r!==void 0&&this.uvAttribute!==void 0&&(Rp.fromBufferAttribute(this.uvAttribute,c),Cp.fromBufferAttribute(this.uvAttribute,h),Pp.fromBufferAttribute(this.uvAttribute,u),r.set(0,0).addScaledVector(Rp,o).addScaledVector(Cp,a).addScaledVector(Pp,1-(o+a))),this}}const pw=Ae("#355761",.13,.49),mw=new Ku({color:"#80c8ed",specular:"#e4f6ff",shininess:135,emissive:"#152751",transparent:!0,opacity:.56,depthWrite:!1}),mu=Ae("#acceed",.3,.28),ql=new Fn({color:"#b9ecff"}),gw=new cn({transparent:!0,depthWrite:!1,side:Is,vertexShader:`
    varying vec3 n,v,p;
    void main(){
      vec4 view=modelViewMatrix*vec4(position,1.);
      n=normalize(normalMatrix*normal);v=-view.xyz;p=normalize(position);
      gl_Position=projectionMatrix*view;
    }`,fragmentShader:`
    varying vec3 n,v,p;
    void main(){
      vec3 N=normalize(n);
      float edge=pow(1.-max(0.,dot(N,normalize(v))),3.);
      float key=pow(max(0.,dot(N,normalize(vec3(-.48,.73,.57)))),26.);
      float gild=pow(.5+.5*cos(p.y*27.+2.1*sin(p.x*5.)),18.);
      gl_FragColor=vec4(mix(vec3(.19,.44,.70),vec3(.79,.91,1.),edge*.72+key*.28)+gild*vec3(.26,.19,.08),
        .126+edge*.57+key*.53+gild*.17);
      #include <colorspace_fragment>
    }`});function Lp(s,t){for(let e=0;e<6;e++){const n=ce*e/6,i=Math.cos(n),r=Math.sin(n);ln(s,mu,_t(0,0,0),_t(i*t,r*t,0),.02);for(const o of[.51,.72])for(const a of[-1,1]){const l=n+a*.85;ln(s,mu,_t(i*t*o,r*t*o,0),_t(t*(i*o+.23*Math.cos(l)),t*(r*o+.23*Math.sin(l)),0),.014)}ne(s,ql,i*t,r*t,0,.031,.031,.031)}ne(s,ql,0,0,0,.071,.071,.037)}function _w(s){ne(s,gw,0,0,0,.33,.33,.33),ne(s,Yl,0,0,0,.045,.045,.045);const t=sn(s,new zn(.292,.01,8,30),Le,0,.146,0);t.rotation.x=Math.PI/2,Bi(s,Le,[[0,.289],[.088,.289],[.084,.321],[.071,.372],[0,.372]]),sn(s,new zn(.047,.01,8,16),Le,0,.39,0);for(let e=0;e<7;e++){const n=e*ce/7;ne(s,ql,.236*Math.cos(n),Math.sin(e*4)*.18,.236*Math.sin(n),.017,.016,.017)}}const cl=Ae("#4b3936",.02,.82),nh=Ae("#7c6052",.04,.8),vw=new Fn({color:"#ffc180"});function xw(s,t,e){const o=(d,f=0)=>{const _=t.getPointAt(Vt.lerp(.433,.563,d)),g=t.getTangentAt(Vt.lerp(.433,.563,d));return _.addScaledVector(_t(-g.z,0,g.x),f),_.y=.035+Math.sin(d*Math.PI)*.23,{p:_,dir:g}},a=new ls(new ps(1,1,1),cl,33),l=new Zt;s.add(l);const c=[],h=new ls(new Zn(.022,.22,1,6),mw,18),u=new ze;for(let d=0;d<=32;d++){const{p:f,dir:_}=o(d/32);if(u.position.copy(f),u.rotation.set(0,Math.atan2(_.x,_.z),0),u.scale.set(2.58,.19,t.getLength()*(.563-.433)/32*.95),d%4===0){const g=se(l,nh,f.x,f.y-.075,f.z,2.69,.14,.14);g.rotation.y=u.rotation.y}u.updateMatrix(),a.setMatrixAt(d,u.matrix)}s.add(a,h);for(const d of[-1,1]){const f=new fr(Array.from({length:17},(m,p)=>o(p/16,d*1.24).p.add(_t(0,.1,0))));nn(l,nh,f,.078,52);const _=new fr(Array.from({length:17},(m,p)=>{const v=p/16;return o(v,d*1.32).p.add(_t(0,.27+.44*Math.sin(v*Math.PI)**.7,0))}));nn(l,cl,_,.071,52);const g=_.clone();g.points.forEach(m=>{m.y+=.059}),nn(l,mu,g,.034,48);for(let m=0;m<9;m++){const p=_.getPoint(m/8);u.position.copy(p),u.position.y-=.31,u.scale.set(1,.82+Math.sin(m*Math.PI/8)*.43,1),u.rotation.set(0,m*.69,d*.095),u.updateMatrix(),h.setMatrixAt(m+(d===1?9:0),u.matrix),se(l,nh,p.x,p.y-.32,p.z,.105,.67,.105),m===1||m===4||m===7?(se(l,cl,p.x,p.y+.083,p.z,.26,.1,.25),se(l,vw,p.x,p.y+.209,p.z,.137,.2,.133),se(l,cl,p.x,p.y+.33,p.z,.225,.076,.22),en(l,e,"#ffc382",p.clone().add(_t(0,.21,0)),.55,.55),c.push(p.clone().add(_t(0,.21,0)))):ne(l,ql,p.x,p.y+.15,p.z,.034,.04,.034)}}return Pn(s,[l]),c}function yw(s,t,e,n,i,r,o){for(const[v,x,M]of[[.125,-2.27,2.29],[.153,2.14,2.79],[.17,-2.46,3.48]]){const{point:w,forward:S}=e(t,v,x),y=new Zt;Lp(y,.37),Pn(y,[y]),y.position.copy(w).add(_t(0,M,0)),y.rotation.y=Math.atan2(-S.x,-S.z),y.scale.setScalar(1.27),s.add(y),du(y,n,r,{radius:.49,tint:"#a6dfff"})}const a=[_w,eg,v=>tg(v,Le,.37),v=>Lp(v,.35)];[[.217,2.35,2.18],[.253,-2.35,2.23],[.275,2.52,2.96],[.3,-2.08,2.3],[.32,2.5,2.35],[.344,-2.4,2.77],[.361,2.4,2.24],[.393,-2.24,2.43],[.41,2.48,2.99]].forEach(([v,x,M],w)=>{const{point:S,forward:y}=e(t,v,x),b=new Zt;a[w%4](b),Pn(b,[b]),b.position.copy(S).add(_t(0,M,0)),b.rotation.y=Math.atan2(-y.x,-y.z),b.rotation.z=Math.sin(w*4)*.13,s.add(b),du(b,n,r,{kind:w%4===1?"bell":"ornament",radius:w%4===1?.46:.41,tint:w%4===3?"#b9dfff":"#ffe1a1"})});const c=xw(s,t,n),h=ag(s,t,e,!0,n,i),u=[];for(const[v,x]of[[.163,.073],[.288,.07],[.721,.063],[.822,.066]]){const M=[-1,1].map(y=>{const b=e(t,v+(y===1?x:0),y*6.5).point;return o.filter(T=>T.sign===y).sort((T,C)=>T.point.distanceToSquared(b)-C.point.distanceToSquared(b))[0]});if(M.some(y=>!y)||M[0].point.distanceTo(M[1].point)>23)continue;const[w,S]=M.map(({point:y})=>y.clone().add(_t(0,4.4,0)));u.push(bf(s,w,S,1.35,n,!0))}Pn(s,u.map(({cable:v})=>v));const d=new Zt;for(const[v,x,M]of[[.682,3.38,.68],[.848,3.42,.84],[.859,3.71,.52]]){const{point:w}=e(t,v,x),S=new Zt;S.position.copy(w).add(_t(0,-.055,0)),S.scale.setScalar(M),S.rotation.y=v*8,d.add(S),zs(S,pw),en(d,n,"#ffd593",w.clone().add(_t(0,M*.68,0)),.68,.38)}s.add(d),Pn(s,[d]);const f=Ke(24775),_=Ri(s,i?375:780,"#c6e2ff",4.6),g=Array.from({length:_.position.count},()=>{const v=f()*ce,x=22+f()*72;return[on.x+Math.cos(v)*x,5+f()*37,on.z+Math.sin(v)*x,f()*ce,.13+f()*.3]}),m=Ri(s,i?48:92,"#ffd38d",6),p=Array.from({length:m.position.count},()=>{const{point:v}=e(t,.895+f()*.034,(f()-.5)*5.9);return[v.x,v.y+.1+f()*4.1,v.z,f()*ce]});return{lanterns:c,tick(v){h(v),u.forEach(({primary:x,secondary:M},w)=>{x.material.opacity=.73+.15*Math.sin(v*1.33+w*1.74),M.material.opacity=.66+.2*Math.cos(v*1.68+w*2.1)}),g.forEach(([x,M,w,S,y],b)=>{_.position.setXYZ(b,x+1.4*Math.sin(v*.083+S),M+.78*Math.sin(v*.09+S),w+1.6*Math.cos(v*.051+S)),_.state.setXY(b,y,.32+.65*(.5+.5*Math.sin(v*.77+S*15))**2)}),_.commit(),p.forEach(([x,M,w,S],y)=>{m.position.setXYZ(y,x+.28*Math.cos(v*.6+S),M+.26*Math.sin(v*.6+S),w),m.state.setXY(y,.034+.029*Math.sin(S)**2,.31+.43*Math.sin(v*1.3+S)**2)}),m.commit()}}}function Mw(s,t){const e=Ri(s,t?820:1500,"#d2ecff",5.5),n=new Fn({color:"#395e95",transparent:!0,opacity:0,depthWrite:!1});e.points.renderOrder=2;const i=Ke(84642),r=[],o=[];s.traverse(_=>{_.isMesh&&o.push(_)});const a=o.map(_=>{const{x:g,y:m,z:p}=_.scale;return(g*m+m*p+p*g)*(_.geometry.type==="BoxGeometry"?.12:1)}),l=a.reduce((_,g)=>_+g,0);let c=0;const h=new N;o.forEach((_,g)=>{const m=new dw(_).setRandomGenerator(i).build();for(c+=a[g]/l*e.position.count;r.length<Math.round(c);)m.sample(h),r.push({part:_,point:h.clone(),phase:i()*ce,size:.031+i()*.038});_.material=n,_.renderOrder=1});const u=new we,d=o.map(()=>new we),f=new Map(o.map((_,g)=>[_,d[g]]));return(_,g)=>{s.updateMatrixWorld(!0),u.copy(s.matrixWorld).invert(),o.forEach((p,v)=>d[v].multiplyMatrices(u,p.matrixWorld));const m=Math.max(1-Vt.smoothstep(g,-3.95,-2.75),Vt.smoothstep(g,2.9,4.35));n.opacity=(1-m)*.37,r.forEach(({part:p,point:v,phase:x,size:M},w)=>{h.copy(v).applyMatrix4(f.get(p)),h.x+=m*.74*Math.sin(x*7),h.y+=m*(.1+.55*Math.sin(x)**2),h.z+=m*.61*Math.cos(x*11),e.position.setXYZ(w,h.x,h.y,h.z),e.state.setXY(w,M,(1-m)*(.4+.57*Math.sin(_*3.4+x)**2))}),e.commit()}}const Io=Vt.smoothstep,hg=new ue({color:"#c6d5e2",roughness:.92}),gu=new ue({color:"#273934",roughness:.93}),Jr=new ue({color:"#5d4538",roughness:.82}),ug=new ue({color:"#b18448",metalness:.28,roughness:.57});function Jn(s,t,e){const n=s.getPointAt(t),i=s.getTangentAt(t),r=_t(-i.z,0,i.x);return n.addScaledVector(r,e),n.y=Cn(n.x,n.z),{point:n,forward:i,side:r}}function Dp(s,t,e,n){const i=Ke(e?9123:9155),r=[],o=n?11:16;for(let d=0;d<o;d++){const f=.08+d*.86/(o-1);for(const _ of[-1,1]){if(!e&&_===1&&f>.15&&f<.68||e&&(f>.585&&f<.76||_===1&&f>.32&&f<.65))continue;const g=.83+i()*.52,{point:m,side:p}=Jn(t,f,_*(g*4.65+2.25+i()*1.15));xa(m.x,m.z)>g*4.02+1.65&&lo(m.x,m.z)>1.16&&r.push({point:m,side:p,sign:_,scale:g})}}if(e)for(const d of[.19,.26,.33,.76])for(const f of[-1,1]){const{point:_,side:g}=Jn(t,d,f*7.46);xa(_.x,_.z)>6.9&&lo(_.x,_.z)>1.15&&r.push({point:_,side:g,sign:f,scale:1.36})}const a={value:0},l=rc.clone();l.onBeforeCompile=d=>{d.uniforms.journeyWind=a,d.vertexShader=`uniform float journeyWind;
`+d.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      float phase=instanceMatrix[3].x*.37+instanceMatrix[3].z*.19;
      float tip=smoothstep(.45,3.,length(position.xz))*.062+position.y*.005;
      transformed.x+=sin(journeyWind*1.31+phase+position.y*.21)*tip;
      transformed.z+=cos(journeyWind*.94+phase+position.y*.31)*tip*.81;
    `)};const c=new ze,h=new N,u=r.map(({point:d,side:f,sign:_,scale:g})=>{c.position.copy(d),c.rotation.set(f.z*_*.1,i()*6.28,-f.x*_*.11,"YXZ"),c.scale.set(g*.63,g,g*.63),c.updateMatrix();const m=c.matrix.clone();return h.set(0,4*g,0).applyQuaternion(c.quaternion),c.position.add(h),c.updateMatrix(),[m,c.matrix.clone()]});return Q0(s,[yf(e?448:192,!1,e?.99:.92),l],[new Zn(.15,.27,8,7),Jr],u,17),{wind:a,trees:r}}function Sw(s,t){const e={value:0},n=new ku(1,80),i=n.attributes.position;for(let o=1;o<i.count;o++){const a=i.getX(o),l=i.getY(o),c=Z0(Math.atan2(-l,a))*1.17;i.setXY(o,a*c,l*c)}const r=new jt(n,new cn({uniforms:{time:e,bridgeLanterns:{value:t}},side:an,vertexShader:`varying vec2 p; varying vec3 world;
      void main(){p=uv*2.-1.;world=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`
      varying vec2 p; varying vec3 world; uniform float time; uniform vec3 bridgeLanterns[6];
      ${$0}
      float hash(vec2 a){return fract(sin(dot(a,vec2(127.1,311.7)))*43758.5453);}
      void main() {
        vec3 normal=normalize(vec3(.025*sin(world.x*1.3+world.z*.23+time*.4),1.,.020*cos(world.z*1.8+time*.49)));
        vec3 sight=normalize(world-cameraPosition);
        vec3 reflection=reflect(sight,normal);
        float frost=smoothstep(.69,1.,length(p));
        float moon=distance(reflection,forestMoonDirection());
        vec2 grid=vec2(atan(reflection.x,-reflection.z),reflection.y)*83.;
        vec2 cell=floor(grid);
        float stars=(1.-smoothstep(.019,.085,length(fract(grid)-vec2(hash(cell),hash(cell+9.)))))*step(.90,hash(cell+7.));
        float cracks=pow(.5+.5*cos((p.x+p.y*.41+.04*sin(p.y*18.))*51.),44.);
        float fresnel=.34+.66*pow(1.-abs(sight.y),3.);
        vec3 col=mix(vec3(.062,.117,.167),vec3(.29,.40,.51),frost);
        col+=(forestAurora(reflection,time)*.82+vec3(.49,.62,.79)*(exp(-moon*38.)*.18+(1.-smoothstep(.014,.026,moon))*.55+stars*.44))*fresnel*(1.-frost*.86);
        col+=vec3(.14,.21,.28)*cracks*(.14+frost*.24);
        for(int i=0;i<6;i++){
          vec3 delta=bridgeLanterns[i]-world;
          vec3 lanternDirection=normalize(delta);
          float streak=length((reflection-lanternDirection)*vec3(1.,.46,1.));
          float shine=exp(-streak*34.)*.76/(1.+dot(delta,delta)*.29);
          col+=vec3(.86,.48,.22)*shine*(1.-frost*.69);
        }
        gl_FragColor=vec4(col,1.);
      }
    `}));return r.position.set(on.x,on.level,on.z),r.rotation.x=-Math.PI/2,r.scale.set(on.rx,on.rz,1),r.name="Frozen lake and sky reflection",s.add(r),e}function bw(s,t){const e=new Zt;e.position.copy(t);const n=new Di(1,14,10);for(const[r,o]of[[.53,.57],[1.34,.42],[1.93,.3]]){const a=new jt(n,hg);a.position.y=r,a.scale.setScalar(o),e.add(a)}const i=new jt(new zn(.3,.045,6,20),new ue({color:"#893b38"}));return i.position.y=1.69,i.rotation.x=Math.PI/2,e.add(i),pe(e,ug,0,1.9,.3,.055,.06,.19),pe(e,gu,-.09,2.01,.267,.052,.052,.05),pe(e,gu,.09,2.01,.267,.052,.052,.05),ln(e,Jr,_t(-.28,1.24,0),_t(-.68,1.63,-.12),.039),ln(e,Jr,_t(.28,1.24,0),_t(.66,1.43,.22),.039),s.add(e),e}function Ip(s,t=!1){const e=new Zt;s.add(e);const n=new ue({color:t?"#33212a":"#b28465",roughness:.79,emissive:t?"#3b261c":"#5c3824",emissiveIntensity:.31}),i=new ue({color:t?"#a47449":"#b5a088",roughness:.88,emissive:"#614125",emissiveIntensity:.28}),r=new Di(1,14,9),o=new Zt;o.position.set(.47,1.43,0),e.add(o);function a(c,h,u,d,f,_,g=0,m=e){const p=new jt(r,n);p.position.set(c,h,u),p.scale.set(d,f,_),p.rotation.z=g,m.add(p)}if(a(0,.93,0,.77,.35,.27),a(.51,1.22,0,.24,.48,.19,-.49),a(.35,.14,0,.37,.2,.18,0,o),a(-.73,1.03,0,.2,.1,.11,-.43),!t){const c=new ue({color:"#49352f",roughness:.86});for(const u of[-1,1]){const d=new jt(r,c);d.position.set(.38,.205,u*.157),d.scale.set(.034,.034,.022),o.add(d)}const h=new jt(r,c);h.position.set(.68,.11,0),h.scale.set(.058,.072,.105),o.add(h)}const l=[];for(const c of[-.49,.44])for(const h of[-.18,.18]){const u=new Zt;u.position.set(c,.86,h),ln(u,n,_t(0,0,0),_t(.05,-.44,0),.106),ln(u,n,_t(.05,-.44,0),_t(-.04,-.8,0),.066),e.add(u),l.push(u)}for(const c of[-1,1]){a(.22,.26,c*.17,.14,.07,.15,0,o);const h=_t(.22,.27,c*.13),u=_t(-.02,.7,c*.28);ln(o,i,h,u,.044),ln(o,i,u,_t(.11,.85,c*.35),.032),ln(o,i,_t(.06,.55,c*.24),_t(.3,.69,c*.34),.034)}return{animal:e,legs:l,head:o}}function Np(s,t,e){const n=new Zt,i=new Zt,r=new Zt;s.add(n,i,r);const o=q2(),a={town:[],forest:[]},l=Dp(n,De.town,!1,e),c=Dp(i,De.forest,!0,e),h=j2(n,l.trees),u=ew(i,e),d=Ke(3518),f=[];for(let ht=0;ht<(e?115:188);ht++){const V=d()*Math.PI,{point:A}=Jn(De.forest,.13+d()*.24,Math.cos(V)*(2.4+d()));A.y+=2.1+Math.sin(V)*3.6+d()*.8,f.push(...A.toArray())}const _=Dn(f,"#b5ddff",t,.112,.31);i.add(_);const g=new Float32Array(48),m=new ve().setAttribute("position",new _n(g,3));m.setAttribute("color",new te(Array.from({length:16},(ht,V)=>{const A=(V/15)**2;return[.63*A,.78*A,A]}).flat(),3));const p=new Mm(m,new zu({transparent:!0,vertexColors:!0,depthWrite:!1,blending:hs}));p.frustumCulled=!1;const v=en(i,t,"#d5ecff",_t(0,0,0),.57,.7);i.add(p);const x=[],M=[],w=[],S=[],y=[],b=[],T=new Ft("#ffce85"),C=new Ft("#262236"),L=new Ft("#84543d");for(const[ht,V,A]of[[.19,7,1],[.32,8.4,1.22],[.45,-8.5,1.04],[.72,-6,1.29],[.831,-6.95,.99]]){const{point:E,side:B}=Jn(De.town,ht,V),lt=Math.atan2(-B.x*Math.sign(V),-B.z*Math.sign(V)),it=new Fn({color:L,toneMapped:!1}),yt=j0(n,t,E.x,E.z,A,lt,w,it),bt=yt.children.filter(wt=>wt.isSprite);y.push(yt.localToWorld(_t(.96,5.51,-.62)));const j=new jt(new zn(.29,.075,7,20),gu);j.position.set(0,2.24,1.84),yt.add(j);for(let wt=0;wt<6;wt++){const U=wt*ce/6,rt=new jt(new Di(.039,6,5),ug);rt.position.set(Math.cos(U)*.277,2.24+Math.sin(U)*.277,1.928),yt.add(rt)}en(yt,t,"#e1403e",_t(0,2.03,1.93),.22,.54);const st=bf(yt,_t(-2.29,2.71,1.85),_t(2.29,2.71,1.85),.24,t);b.push(st),S.push(yt),x.push({t:ht,material:it,halos:bt,base:L})}const D=Q2(n,y,t,e),O=Jn(De.town,.185,0);$2(n,O.point,O.forward,t,S);for(let ht=0;ht<11;ht++){const V=.12+ht*.064,{point:A}=Jn(De.town,V,(ht%2?1:-1)*2.15),E=new Fn({color:C,toneMapped:!1}),B=hu(n,t,A.x,A.z,1.2,E);M.push({t:V,material:E,halos:B.children.filter(lt=>{var it;return(it=lt.material)==null?void 0:it.transparent})}),S.push(B)}S.push(bw(n,Jn(De.town,.73,3).point));const P=new Zt,I=Jn(De.town,.6,0);P.position.copy(I.point),P.position.y=.03,P.rotation.y=Math.atan2(I.forward.x,I.forward.z),n.add(P);const F=J2(P);for(let ht=0;ht<18;ht++){const V=.3+Math.sin(ht/17*Math.PI)*.12,A=-2.1+ht*.25;pe(P,Jr,0,V,A,2.65,.15,.246);for(const E of[-1,1])pe(P,hg,E*1.05,V+.08,A,.5,.028,.244)}for(const ht of[-1,1]){for(let V=0;V<5;V++){const A=-2.06+V*1.03;pe(P,Jr,ht*1.35,.72,A,.12,1.2,.12);const E=en(P,t,"#ffc26e",_t(ht*1.35,1.33,A),.68,0);M.push({t:.57+V*.013,halos:[E]})}ln(P,Jr,_t(ht*1.35,1.12,-2.15),_t(ht*1.35,1.12,2.15),.115)}S.push(P),Pn(n,S),n.add(Dn(w,"#ffc480",t,.19,.62));const G=fw(n,De.town,Jn,t,e,a.town),tt=yw(i,De.forest,Jn,t,e,a.forest,c.trees),H=Sw(i,tt.lanterns),K=en(r,t,"#ffe1a2",_t(0,0,0),.51,.84);K.name="Guide sprite";const et=en(r,t,"#fff9e2",_t(0,0,0),.14,1),Z=Ri(r,22,"#ffd08e",8);Z.points.name="Short-lived guide trail";const St=Ri(i,e?60:100,"#b0daff",6),X=nw(r,t,e),{animal:ot,legs:W,head:at}=Ip(i);ot.name="Forest deer";const nt=Mw(ot,e);ot.scale.setScalar(.85);const Mt=De.forest,It=Ri(i,16,"#d4eaff",5),Tt=new Zt;Tt.name="Santa and flying reindeer";const Yt=ng(Tt,t,!0);Pn(Tt,[Yt]);const Kt=Array.from({length:2},(ht,V)=>{const A=Ip(Tt,!0);return A.animal.position.set(2.16+V*2.02,.13+V*.09,0),A.animal.scale.setScalar(.86),A});r.add(Tt);const $=Ri(r,e?25:38,"#ffca83",6),xt=Object.fromEntries(Object.entries(fu).map(([ht,V])=>{const A=Vt.degToRad(V.yaw),{depth:E}=V,B=_t(Math.cos(A),0,Math.sin(A)),lt=De[ht].getPointAt(V.at);lt.addScaledVector(_t(Math.sin(A),0,-Math.cos(A)),E),lt.y=1.68+E*Math.tan(Vt.degToRad(V.elevation)),B.multiplyScalar(V.direction);const it=De[ht].getTangentAt(V.at).multiplyScalar(1.16);return[ht,{side:B,center:lt,lead:it,rotation:-Math.atan2(B.z,B.x),depth:E,scale:E/45}]})),pt=De.town.getPointAt(fu.town.at).setY(1.68),Rt=xt.town.center.clone().lerp(pt,-6);let ft,Ot=!1;const mt=new N,Bt=new N,Xt=[...x,...M],ee=Ke(5786),z=Array.from({length:St.position.count},()=>{const{point:ht}=Jn(De.forest,.16+ee()*.68,(ee()-.5)*6.8);return ht.y+=.44+ee()*4.5,{point:ht,phase:ee()*ce}}),xe={town:new Ft("#ffdb95"),forest:new Ft("#a6dcff")},Jt={town:new Ft("#ffd08e"),forest:new Ft("#a0d9fc")},fe=(ht,V,A,E)=>{const B=Vt.clamp(V,0,1);ht instanceof Xu?ht.getPoint(B,mt):ht.getPointAt(B,mt),mt.y=Cn(mt.x,mt.z)+1.93+.22*Math.sin(A*3.25),mt.x+=.23*Math.sin(A*1.64)+E*.13,mt.z+=.1*Math.cos(A*1.47)};function At(ht,V,A,E=1,B,lt=.58,it,yt=0){if(!ft)return;const bt=ft==="forest";bt?(H.value=V,c.wind.value=V,tt.tick(V),u(V,it,yt),z.forEach(({point:ut,phase:dt},Pt)=>{St.position.setXYZ(Pt,ut.x+.46*Math.sin(V*.88+dt),ut.y+.36*Math.sin(V*.41+dt*2),ut.z+.53*Math.cos(V*.53+dt)),St.state.setXY(Pt,.055,.27+.66*(.5+.5*Math.sin(V*2.07+dt))**2)}),St.commit()):(F.clock.value=V,F.warmth.value=Io(ht,.48,.64),l.wind.value=V,G(V),b.forEach(({primary:ut,secondary:dt},Pt)=>{ut.material.opacity=.77+.14*Math.sin(V*1.09+Pt*1.7),dt.material.opacity=.62+.14*Math.cos(V*1.57+Pt)}),D(V),h(V));const j=(A==null?void 0:A.path)??De[ft],st=(A==null?void 0:A.travelAt(V))??ht,wt=(A==null?void 0:A.lead)??.062;fe(j,st+wt,V,0),K.position.copy(mt),et.position.copy(mt),K.scale.setScalar(.5+.055*Math.sin(V*4.7));const U=1-Io(st,.95,1);for(let ut=0;ut<Z.position.count;ut++){const dt=ut/(Z.position.count-1),Pt=dt*.39;fe(j,((A==null?void 0:A.travelAt(V-Pt))??st)+wt,V-Pt,dt*Math.sin(ut*2.4)),Z.position.setXYZ(ut,mt.x,mt.y+.2*dt*Math.cos(ut*2.4),mt.z+.12*dt*Math.sin(ut*3.1)),Z.state.setXY(ut,.055-.023*dt,U*(1-dt)**1.85*(.6+.32*Math.sin(ut*13.1+V*11)**2))}Z.commit(),K.material.opacity=U*.84,et.material.opacity=U;for(const{t:ut,material:dt,halos:Pt,base:Qt=C}of Xt){const gt=Io(ht,ut-.16,ut-.016);dt==null||dt.color.copy(Qt).lerp(T,gt);for(const zt of Pt)zt.material.opacity=gt*.63}_.material.opacity=.36+.16*Math.sin(V*2.2);const rt=(V-((B==null?void 0:B.meteor)??1/0))/1.54;if(p.visible=v.visible=bt&&rt>0&&rt<1,p.visible){const ut=Math.sin(Math.PI*rt)**.78;v.position.set(63+rt*18,17.5-rt*7.3,36+rt*6),v.material.opacity=ut,p.material.opacity=ut*.91;const dt=m.attributes.position;for(let Pt=0;Pt<dt.count;Pt++){const Qt=1-Pt/(dt.count-1);dt.setXYZ(Pt,v.position.x-Qt*5.6,v.position.y+Qt*2.55,v.position.z-Qt*1.86)}dt.needsUpdate=!0}const Q=(V-((B==null?void 0:B.deer)??1/0))/Go;if(ot.visible=It.points.visible=bt&&Q>-3.95&&Q<4.35,ot.visible){const ut=Vt.clamp(uu.subjectAt+Q*.0085,.72,.84),{point:dt,forward:Pt}=Jn(Mt,ut,1.88+.21*Math.sin(Q*.85));ot.position.copy(dt),ot.position.y+=.034*Math.sin(Q*8)**2,ot.rotation.y=Math.atan2(-Pt.z,Pt.x)+.18*Math.sin(Q*.91),at.rotation.z=.14*Math.sin(Q*1.6)-.15*Math.sin(Q*.64)**2,W.forEach((gt,zt)=>gt.rotation.z=.27*Math.sin(Q*4.8+(zt===0||zt===3?0:Math.PI))),nt(V,Q);const Qt=Io(Q,-3.95,-2.7)*(1-Io(Q,2.9,4.35));for(let gt=0;gt<It.position.count;gt++){const zt=gt/(It.position.count-1);mt.copy(ot.position).addScaledVector(Pt,-zt*1.28),It.position.setXYZ(gt,mt.x+.16*Math.sin(gt*2.1),mt.y+.13+zt*.42,mt.z+.29*Math.cos(gt*1.83)),It.state.setXY(gt,.048,Qt*(.3+.22*Math.sin(V*3+gt))*(1-zt*.65))}It.commit()}o.tick(a[ft],it,V,yt),X.tick(ht,V,E,it,yt);const Et=(V-((B==null?void 0:B.flight)??1/0))/Go;if(Tt.visible=Math.abs(Et)<2.5,$.points.visible=Et>-2.5&&Et<3.55,$.points.visible){const{side:ut,center:dt,lead:Pt,rotation:Qt,depth:gt,scale:zt}=xt[ft],re=1.95*zt,Lt=gt*lt+3.38*re,de=Ee=>2*Lt*Ee/T2-2.1*re;Tt.position.copy(dt).addScaledVector(ut,de(Et)).addScaledVector(Pt,Et*Go),Tt.scale.setScalar(re),Tt.position.y+=.24*Math.sin(Et*.8),Tt.rotation.set(.035,Qt,.035),Kt.forEach(({legs:Ee},fn)=>Ee.forEach((_i,gs)=>_i.rotation.z=.25*Math.sin(Et*8+gs*1.5+fn)));for(let Ee=0;Ee<$.position.count;Ee++){const fn=Ee*.087%1.06,_i=Et-fn;Bt.copy(dt).addScaledVector(ut,de(_i)-zt*(2.2+Ee%7*.19)).addScaledVector(Pt,_i*Go),$.position.setXYZ(Ee,Bt.x,Bt.y+.38+Math.sin(Ee*5.1)*(.15+fn*.28)-fn*.32,Bt.z+Math.cos(Ee*3)*(.1+fn*.33)),$.state.setXY(Ee,.2,(Math.abs(_i)<2.5?1:0)*.72*(1-fn/1.06)**1.6)}$.commit()}}function me(ht){if(ft=ht,o.reset(),Ot=!1,n.visible=ht==="town",i.visible=ht==="forest",r.visible=!!ht,ht){const V=ht==="town"?[[.16,2.58],[.56,-2.66],[.73,-2.82]]:[[.735,2.02],[.792,-2.09],[.835,2.15]],[A,E]=V[Math.floor(Math.random()*V.length)];X.place(Jn(De[ht],A,E).point,A-.075,ht==="forest"),K.material.color.copy(xe[ht]),Z.tint.value.copy(Jt[ht]),At(0,0)}}return me(null),{townMoon:Rt,select:me,tick:At,unlockTouch:o.unlock,dispose:o.dispose,async prepare(ht){await ht(),n.visible=!0;const V=ht();n.visible=ft==="town",await V},findBlessing(ht){return!ft||!X.visible()||Ot||!X.hit(ht)?!1:(Ot=!0,!0)}}}const ww=[[0,2.18,["// Play the authored growth sequence","video.src = ASSETS + file","const { video, movie, offset } = clip","movie.needsUpdate = true","uniforms.film.value = movie"]],[2.2,6.42,["// Gather the grains at their anchors","base[at] = authored[source]","base[at+1] = authored[source+1]","base[at+2] = authored[source+2]","float blend = smoothstep(","  seed*.15, .81+seed*.19, spread);","vec3 world = mix(anchor, rotateY(loose,c,s), blend);","world = mix(world, valentine, heart);"]],[7.74,9.49,["// Carry a glint along the ribbon","path[index] = authored[source+5]","float front = smoothstep(-.30,.45,","  world.z/max(.024,length(world.xz)));"]],[9.49,10.6,["// Shape the heart and light its core","valentine[at] = 16*Math.sin(curve)**3*scale","valentine[at+1] = (13*Math.cos(curve)","  -5*Math.cos(2*curve)-2*Math.cos(3*curve)","  -Math.cos(4*curve))*scale","vec3 anchor = kind==2. ? position","  : rotateY(position,c,s);"]],[10.6,11.58,["// Rotate the canopy around the Y axis","angle.value = (manualAngle+autoAngle)%TAU","float c = cos(angle), s = sin(angle);","return vec3(c*point.x+s*point.z,","  point.y, c*point.z-s*point.x);"]]],Ew=new Set(["const","new","float","vec2","vec3","if","return"]),Tw=ww.flatMap(([s,t,e])=>{const n=e.reduce((o,a)=>o+a.length+1,0),i=(t-s)/n;let r=s;return e.map(o=>{const a=[r,o.length*i,o];return r+=(o.length+1)*i,a})});function Aw(s,t){const e=document.createElement("div");e.className="silver-lettering",e.hidden=!0;const n=document.createElement("div");n.className="silver-code",n.tabIndex=0,n.setAttribute("aria-label","圣诞树动画源码");const i=document.createElement("div");i.className="silver-filename",i.textContent="particles.js",n.append(i);const r=document.createElement("span");r.className="silver-caret",r.setAttribute("aria-hidden","true");const o=Tw.map(([p,v,x],M)=>{const w=document.createElement("div");w.className="silver-code-line";const S=document.createElement("span");S.className="silver-line-number",S.textContent=M+1;const y=document.createElement("code"),b=(x.match(/\/\/.*|'[^']*'|\b[A-Za-z_]\w*|(?:\d+(?:\.\d*)?|\.\d+)|\s+|./g)??[]).map(T=>{const C=document.createElement("span");return T.startsWith("//")?C.className="comment":/^(?:'|\d|\.\d)/.test(T)?C.className="literal":Ew.has(T)?C.className="keyword":x.slice(x.indexOf(T)+T.length).startsWith("(")&&(C.className="function-name"),y.append(C),{value:T,node:C}});return w.append(S,y),n.append(w),{row:w,code:y,tokens:b,length:x.length,start:p,duration:v,shown:-1}}),a=document.createElement("div");a.className="silver-greeting",a.setAttribute("role","img"),a.setAttribute("aria-label","Merry Christmas"),a.style.setProperty("--greeting-mask",`url("${t}greeting.png")`);const l=document.createElement("span");l.className="silver-greeting-halo";const c=document.createElement("span");c.className="silver-greeting-mask",l.append(c);const h=document.createElement("span");h.className="silver-greeting-mask silver-greeting-ink";const u=document.createElement("span");u.className="silver-greeting-mask silver-greeting-shine";const d=document.createElement("span");d.className="silver-greeting-glint",u.append(d),a.append(l,h,u),e.append(n,a),s.append(e);let f,_,g;function m(p,v=!1){let x,M=!1;for(const y of o){const b=p>=y.start;b!==y.started&&(y.started=b,y.row.style.visibility=b?"":"hidden",y===o[0]&&(n.style.visibility=b?"":"hidden"),M=!0),b&&y.length&&(x=y);let T=b?y.length:0;if(b&&y.duration&&(T=Math.min(y.length,Math.floor((p-y.start)/y.duration*y.length))),y.shown!==T){y.shown=T,M=!0;for(const{value:C,node:L}of y.tokens)L.textContent=C.slice(0,Math.max(0,T)),T-=C.length}}if(f!==x&&(f==null||f.row.classList.remove("in-progress"),f=x,f&&(f.row.classList.add("in-progress"),f.code.append(r))),M&&f&&n.scrollHeight>n.clientHeight){f.row.offsetTop<n.scrollTop&&(n.scrollTop=f.row.offsetTop);const y=f.row.offsetTop+f.row.offsetHeight;y>n.scrollTop+n.clientHeight&&(n.scrollTop=y-n.clientHeight)}const w=Math.max(0,Math.min(1,(p-10.27)/1.12)),S=w*w*(3-2*w);S!==_&&(_=S,a.style.setProperty("--written",`${S*108}%`),a.style.visibility=w>0?"":"hidden"),v!==g&&(g=v,e.classList.toggle("is-written",v))}return{show(p){e.hidden=!p},fit(p){e.style.setProperty("--film-top",`${p.top}px`),e.style.setProperty("--film-height",`${p.height}px`),e.style.setProperty("--film-width",`${p.width}px`)},update:m,dispose(){e.remove()}}}const Rw=`
  uniform vec2 fitSize, fitCenter;
  uniform float cue, openingTime, zoom;
  varying vec2 giftFrame;
  varying float timeline, settled;
  void main() {
    timeline=cue<0. ? cue : openingTime;
    settled=smoothstep(.20,2.44,timeline);
    float scale=mix(1.,zoom,settled);
    vec2 centre=mix(vec2(.503,.248),vec2(.500,.064),settled);
    float flight=smoothstep(-.19,-.07,timeline)*(1.-step(0.,timeline));
    giftFrame=position.xy*mix(vec2(161.,128.),vec2(235.,154.),flight);
    vec2 uv=.5+(centre-.5+giftFrame/vec2(1052.,592.))*scale;
    gl_Position=vec4((fitCenter+(uv-.5)*fitSize)*2.-1.,0.,1.);
  }
`,Cw=`
  uniform float time;
  varying vec2 giftFrame;
  varying float timeline, settled;
  vec2 turnGift(vec2 p,float radians) {
    float c=cos(radians), s=sin(radians);
    return vec2(c*p.x-s*p.y,s*p.x+c*p.y);
  }
  vec3 giftBox(vec3 origin,vec3 ray,vec3 centre,vec3 size,vec3 tint,float pulse,bool openTop,out float nearHit,out float edgeCoverage) {
    vec3 signRay=sign(ray);
    vec3 inv=signRay/max(abs(ray),vec3(.001));
    vec3 first=(-size-origin+centre)*inv;
    vec3 last=(size-origin+centre)*inv;
    vec3 entry=min(first,last), leave=max(first,last);
    float hit=max(entry.x,max(entry.y,entry.z));
    float through=min(leave.x,min(leave.y,leave.z))-hit;
    nearHit=through>0. ? hit : 100.;
    edgeCoverage=smoothstep(0.,.018,through);
    if(through<=0.) return vec3(0.);

    vec3 point=origin+ray*hit-centre;
    vec3 face=step(vec3(hit-.0002),entry);
    if(face.y>.5 && openTop) {
      vec3 innerSize=size-vec3(.028,.032,.028);
      vec2 openingInset=innerSize.xz-abs(point.xz);
      float aperture=smoothstep(-.003,.003,min(openingInset.x,openingInset.y));
      // Continue through the opening to the first interior wall or the base.
      vec3 innerHit=(signRay*innerSize-point)*inv;
      float depth=max(0.,min(innerHit.y,min(innerHit.x,innerHit.z)));
      nearHit+=aperture*depth;
      float shade=mix(.90,.42,smoothstep(0.,.45,depth));
      return mix(vec3(.25,.26,.27),vec3(.12,.124,.13)*shade,aperture);
    }
    if(face.y>.5 && point.y<0.) return vec3(.105,.109,.115);

    vec3 inset=size-abs(point);
    float edge=min(inset.x+face.x,inset.y+face.y);
    edge=min(edge,inset.z+face.z);
    vec3 bevel=(1.-smoothstep(vec3(0.),vec3(.022),inset))*sign(point);
    vec3 normal=normalize(face*sign(point)+.56*bevel);
    vec3 light=normalize(vec3(-.58,.76,.61));
    float diffuse=.39+.59*max(.0,dot(normal,light));
    float specular=pow(max(.0,dot(normal,normalize(light-ray))),27.);
    float wrapDistance=min(abs(point.x)+face.x,abs(point.z)+face.z);
    float ribbon=1.-smoothstep(.054,.065,wrapDistance);
    float thread=cos((point.y+.22*point.x+.15*point.z)*435.)*.018;
    float seam=1.-smoothstep(.004,.015,edge);
    float raised=.04*cos(point.y*3.5+point.x*2.)+thread;
    vec3 caseColour=tint*(diffuse+raised)+vec3(.19)*specular;
    float weave=.57+diffuse*.19+specular*.12+thread;
    vec3 silk=vec3(.85,.90,.97)*weave+vec3(.043)*pulse;
    return min(mix(caseColour,silk,ribbon)+seam*.075,vec3(.91,.94,.96));
  }
  float ribbonLoop(vec2 p,float side,out float fold) {
    vec2 loop=turnGift(vec2(side*p.x,p.y)-vec2(.171,.39),-.40);
    vec2 section=loop/vec2(.185,.084);
    float distance=length(section);
    fold=.62+.24*cos(3.1*section.x-.68*section.y);
    return 1.-smoothstep(.13,.23,abs(distance-1.));
  }
  float silkTail(vec2 point,vec2 from,vec2 to) {
    vec2 line=to-from;
    float along=clamp(dot(point-from,line)/dot(line,line),0.,1.);
    float d=length(point-mix(from,to,along));
    return (1.-smoothstep(.016,.025,d))*(1.-smoothstep(.94,1.,along));
  }
  float giftDot(vec2 delta,float size) {
    return 1.-smoothstep(size*.45,size,length(delta));
  }
  vec3 curve(vec3 start,vec3 c1,vec3 c2,vec3 end,float t) {
    vec3 a=mix(start,c1,t), b=mix(c1,c2,t), c=mix(c2,end,t);
    return mix(mix(a,b,t),mix(b,c,t),t);
  }
  void placeLight(inout vec4 layer,vec3 colour,float opacity) {
    float alpha=clamp(opacity,0.,1.);
    layer.rgb=colour*alpha+layer.rgb*(1.-alpha);
    layer.a=alpha+layer.a*(1.-alpha);
  }
  void main() {
    const float launchStart=-.32;
    const float giftFadeEnd=1.10;
    const float climbStart=-.54;
    const float climbEnd=-.20;
    if(timeline>=giftFadeEnd) discard;
    vec2 frame=giftFrame;
    float charge=smoothstep(-.92,-.16,timeline)*(1.-smoothstep(.04,1.22,timeline));
    float release=smoothstep(launchStart,-.011,timeline);
    float breath=.5+.5*sin(time*4.0);
    float hover=2.8*sin(time*3.8)*(1.-.68*charge)*(1.-settled);
    float size=mix(106.,62.,settled);
    vec2 p=(frame-vec2(0.,hover))/size;
    float lift=.026*(1.-settled)+.014*breath*(1.-settled)+.135*charge;
    vec3 ray=-normalize(vec3(.67+.065*sin(time*1.8)*(1.-settled),.66,1.40));
    vec3 right=normalize(cross(ray,vec3(0.,1.,0.)));
    vec3 up=cross(right,ray);
    vec3 eye=-ray*4.+right*p.x+up*p.y;

    vec4 layer=vec4(0.);
    // The two pieces use separate depths to keep the lifted lid and body
    // in the correct order around the open seam.
    float bodyDepth, lidDepth, bodyEdge, lidEdge;
    vec3 body=giftBox(eye,ray,vec3(0.,-.075,0.),vec3(.325,.238,.256),vec3(.42,.45,.50),breath,true,bodyDepth,bodyEdge);
    vec3 lid=giftBox(eye,ray,vec3(0.,.200+lift,0.),vec3(.362,.060,.286),vec3(.51,.55,.62),breath,false,lidDepth,lidEdge);
    float rimY=.126+.84*lift-.18*abs(p.x+.07);
    float seam=(1.-smoothstep(.30,.39,abs(p.x)))*exp(-abs(p.y-rimY)*(61.-22.*charge));
    float seamLight=seam*(.02+.30*charge)*(.75+.25*breath);
    placeLight(layer,vec3(.63,.81,1.),seamLight);
    if(min(bodyDepth,lidDepth)<50.){
      bool lidInFront=lidDepth<bodyDepth;
      vec3 cover=(lidInFront ? lid : body)+vec3(.49,.66,.82)*seamLight*.38;
      placeLight(layer,cover,lidInFront ? lidEdge : bodyEdge);
    }

    vec2 bow=vec2(p.x+.015,p.y-lift*.82);
    float leftFold,rightFold;
    float left=ribbonLoop(bow,-1.,leftFold);
    float rightLoop=ribbonLoop(bow,1.,rightFold);
    float tails=max(silkTail(bow,vec2(0.,.32),vec2(-.145,.245)),silkTail(bow,vec2(.02,.32),vec2(.16,.22)));
    float knot=1.-smoothstep(.033,.051,length((bow-vec2(.002,.32))*vec2(1.,1.14)));
    float silk=max(max(left,rightLoop),max(tails,knot));
    float glint=pow(.5+.5*sin(time*5.9+bow.x*13.),6.);
    float reflect=max(max(left*leftFold,rightLoop*rightFold),.57*max(tails,knot));
    placeLight(layer,vec3(.83,.89,.97)*(.42+.53*reflect+.13*glint),silk);

    // Fade the premultiplied gift as one layer.
    layer*=1.-smoothstep(launchStart,giftFadeEnd,timeline);

    float tail=1.-smoothstep(-.05,.62,timeline);
    float motes=0.;
    if(tail>0. && abs(p.x)<1.25 && p.y>-.30 && p.y<1.04) for(int i=0;i<17;i++){
      float id=float(i)+1.;
      float seed=fract(id*.618034);
      float angle=id*2.39996+time*(.57+seed*.72);
      float reach=mix(.62+seed*.38,.16+seed*.33,charge);
      vec2 orbit=vec2(cos(angle)*reach,sin(angle)*reach*.45+.20+seed*.26);
      orbit+=vec2(-release*seed*.43,.22*release*sin(angle));
      float pointSize=.0065+seed*.009;
      float flicker=.34+.66*pow(.5+.5*sin(time*(4.+seed*3.)+id*63.),2.);
      motes+=(giftDot(p-orbit,pointSize)+.17*giftDot(p-orbit,pointSize*2.0))*flicker;
    }
    placeLight(layer,vec3(.60,.75,.94),motes*tail*.82);

    if(timeline>-.67 && timeline<0.){
      // Start inside the box, rise through the opening and clear the front
      // of the lid before matching the original film's first light.
      vec3 inside=vec3(-.035,.052,-.155), exitPoint=vec3(-.16,.408,.359);
      float climb=clamp((timeline-climbStart)/(climbEnd-climbStart),0.,1.);
      vec3 point=curve(inside,vec3(-.045,.095,-.144),vec3(-.105,.178,.30),exitPoint,climb);
      mat3 basis=transpose(mat3(right,up,ray));
      vec3 depart=basis*exitPoint;
      vec3 goal=vec3((vec2(418.,592.-405.)-vec2(.503,.248)*vec2(1052.,592.)-vec2(0.,hover))/size,depart.z);
      float flight=clamp((timeline-climbEnd)/-climbEnd,0.,1.);
      if(flight>0.) point=curve(depart,depart+vec3(-.095,.205,0.),goal+vec3(.48,-.045,0.),goal,flight);
      else point=basis*point;

      bool lidInFront=lidDepth<bodyDepth;
      float depth=min(bodyDepth,lidDepth);
      float coverage=lidInFront ? lidEdge : bodyEdge;
      float occlusion=mix(1.,smoothstep(-.018,.012,depth-(4.+point.z)),coverage);
      vec2 delta=p*size-point.xy*size;
      delta.y*=1.07;
      float ignition=smoothstep(-.67,-.51,timeline);
      float bloom=smoothstep(-.125,-.003,timeline);
      float core=giftDot(delta,mix(3.2+climb*1.8,67.,bloom));
      float halo=giftDot(delta,mix(12.+climb*8.,117.,bloom));
      vec3 haloColour=mix(vec3(.61,.78,.96),vec3(.92,.92,.95),bloom);
      placeLight(layer,haloColour,ignition*occlusion*halo*mix(.32,.59,bloom));
      placeLight(layer,vec3(.97,.99,1.),ignition*occlusion*core*mix(.92,1.,bloom));
    }
    if(layer.a<.002) discard;
    gl_FragColor=sRGBTransferEOTF(vec4(layer.rgb/layer.a,layer.a));
    #include <colorspace_fragment>
  }
`,hl=16800,Up=[0,0,1,0,0,1,0,2,0,1,0,0,1,0,1,0,2,0,0,1],Pw=`
  attribute vec2 starLayer;
  uniform vec2 fitSize, fitCenter, viewSize;
  uniform float time, pixels;
  varying float depth, brightness;
  void main() {
    float seed=starLayer.y;
    depth=starLayer.x;
    float mid=step(.5,depth);
    float nearLayer=step(1.5,depth);
    float speed=(.70+1.70*seed)+mid*(1.9+2.2*seed)+nearLayer*(3.8+5.0*seed);
    vec2 wind=vec2(speed,(.20+.25*seed+mid*.20+nearLayer*.34)*speed)*time/viewSize;
    vec2 curl=(.002+mid*.006+nearLayer*.009)*vec2(
      sin(seed*57.1+time*(.22+seed*.15)),cos(seed*40.3+time*(.15+seed*.11)));

    // Most stars cover the viewport uniformly. The others trace a loose
    // curved belt below the tree, with darkness between individual grains.
    vec2 origin=position.xy;
    float belt=.43+.105*sin((origin.x-.19)*5.2)-.02*cos(origin.x*11.7);
    float inBelt=step(.77,position.z);
    origin.y=mix(origin.y,belt+(origin.y-.5)*(.27+seed*.20),inBelt);
    vec2 point=fract(origin+wind+curl);
    vec2 film=(point-fitCenter)/fitSize+.5;
    float crownWidth=(1.-film.y)*.23+.022;
    float inside=1.-smoothstep(crownWidth*.81,crownWidth+.065,abs(film.x-.5));
    float crown=inside*smoothstep(.03,.165,film.y)*(1.-smoothstep(.86,.975,film.y));
    vec2 border=min(point,1.-point)*viewSize;
    float wrap=smoothstep(0.,6.,min(border.x,border.y));
    float twinkle=.57+.43*pow(.5+.5*sin(time*(.60+seed*2.4)+seed*635.),3.1);
    float shine=.33+.27*seed+mid*.18+nearLayer*.18;
    brightness=wrap*(1.-.78*crown)*shine*twinkle;
    float size=1.32+.70*seed+mid*.66+nearLayer*(.77+.80*pow(seed,5.));
    gl_PointSize=max(2.25,size*pixels);
    gl_Position=vec4(point*2.-1.,.10,1.);
  }
`,Lw=`
  uniform float dustDetail;
  varying float depth, brightness;
  void main() {
    float radius=length(gl_PointCoord-.5)*2.;
    float aa=clamp(fwidth(radius)*.44,.075,.33);
    float coreRadius=mix(.31,.43,depth*.5);
    float core=1.-smoothstep(coreRadius-aa,coreRadius+aa,radius);
    float halo=pow(1.-smoothstep(.29,.95,radius),2.)*.095;
    float alpha=(core+halo)*brightness*dustDetail;
    vec3 white=mix(vec3(.66,.76,.96),vec3(.98),depth*.5);
    gl_FragColor=vec4(white,alpha);
    #include <colorspace_fragment>
  }
`;function Dw(s,t,e,n){const i=Ke(2026122701),r=new Float32Array(hl*3),o=new Float32Array(hl*2);for(let f=0;f<hl;f++)r[f*3]=(.5+f*.754877666+.037*i())%1,r[f*3+1]=(.5+f*.569840291+.037*i())%1,r[f*3+2]=i(),o[f*2]=Up[f%Up.length],o[f*2+1]=i();const a=new ve;a.setAttribute("position",new _n(r,3)),a.setAttribute("starLayer",new _n(o,2));const l={value:0},c={value:new ct(1,1)},h={value:1},u=new cn({uniforms:{fitSize:s,fitCenter:t,time:e,viewSize:c,pixels:h,dustDetail:l},vertexShader:Pw,fragmentShader:Lw,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1}),d=new co(a,u);return d.renderOrder=.1,d.frustumCulled=!1,d.visible=!1,{points:d,detail:l,fit(f,_,g){c.value.set(f,_),h.value=g;const m=f*_,p=Math.round(m/(n?75:91));a.setDrawRange(0,Vt.clamp(p,n?1700:3e3,n?5800:hl))},fade(f){l.value=f,d.visible=f>0}}}const Iw=`
  attribute vec3 scattered, valentine;
  attribute float glow, seed, kind, pathPosition;
  uniform vec2 fitSize, fitCenter, palmOffset;
  uniform float time, spread, heart, angle, zoom, pixels;
  varying float intensity, halo;
  vec3 rotateY(vec3 point,float c,float s){
    return vec3(c*point.x+s*point.z,point.y,c*point.z-s*point.x);
  }
  void main(){
    float blend=smoothstep(seed*.15,.81+seed*.19,spread);
    vec3 loose=scattered+.019*vec3(sin(time*.71+seed*57.3),cos(time*.56+seed*57.3),sin(time*.68+seed*71.4));
    float c=cos(angle), s=sin(angle);
    vec3 anchor=kind==2. ? position : rotateY(position,c,s);
    vec3 world=mix(anchor,rotateY(loose,c,s),blend);
    world=mix(world,valentine,heart);
    float perspective=1./(1.-world.z*.31*max(blend,heart));
    vec2 screen=fitCenter+world.xy*fitSize*zoom*perspective/vec2(1052./592.,1.);
    screen+=palmOffset*blend*(1.-heart)*(.9+.2*seed);
    gl_Position=vec4(screen*2.-1.,-world.z,1.);
    float front=smoothstep(-.30,.45,world.z/max(.024,length(world.xz)));
    float flash=pow(.5+.5*sin(time*(1.16+seed*3.)+seed*131.),4.);
    float silver=kind==1. ? .72+.28*pow(.5+.5*sin(pathPosition*48.-time*1.8),4.) : .75+.25*flash;
    if(kind==2.) silver*=.92+.08*sin(time*1.40);
    float exposure=kind==1. ? mix(.08,1.62,front)
      : kind==2. ? .81 : mix(.45,1.04,front);
    intensity=pow(glow,.60)*silver*mix(exposure,.59,blend);
    halo=mix(kind==1. ? .20 : .096,.084,smoothstep(.05,.65,blend));
    float style=kind==1. ? .60 : kind==2. ? .16 : 0.;
    float size=1.13+1.80*sqrt(glow)+style+1.19*pow(seed,11.);
    gl_PointSize=clamp(size*pixels*perspective,1.8,6.9);
  }
`,Nw=`
  uniform float opacity;
  varying float intensity, halo;
  void main(){
    float d=length(gl_PointCoord-.5);
    if(d>.5) discard;
    float core=1.-smoothstep(.17,.32,d);
    float rim=pow(1.-smoothstep(.14,.48,d),2.2);
    vec3 colour=mix(vec3(.74,.81,.91),vec3(.99),core);
    gl_FragColor=vec4(colour,min(.96,(core+halo*rim)*intensity)*opacity);
    #include <colorspace_fragment>
  }
`;function Uw(s,t,e){const n=new Float32Array(s),i=Ke(20261225),r=n.length/6,o=t?Math.round(r*.386):r,a=new Float32Array(o*3),l=new Float32Array(o*3),c=new Float32Array(o*3),h=new Float32Array(o),u=new Float32Array(o),d=new Float32Array(o),f=new Float32Array(o);for(let p=0;p<o;p++){const v=Math.floor(p*r/o)*6,x=p*3;a[x]=n[v],a[x+1]=n[v+1],a[x+2]=n[v+2],u[p]=n[v+3],d[p]=n[v+4],f[p]=n[v+5];const M=i()*ce,w=i()*2-1,S=.27+i()*.43,y=Math.sqrt(1-w*w)*S;l[x]=Math.cos(M)*y,l[x+1]=w*S*.65,l[x+2]=Math.sin(M)*y*.7;const b=i()*ce,T=(.5+Math.sqrt(i())*.5)*.0155;c[x]=16*Math.sin(b)**3*T,c[x+1]=(13*Math.cos(b)-5*Math.cos(2*b)-2*Math.cos(3*b)-Math.cos(4*b))*T,c[x+2]=(i()-.5)*.14,h[p]=i()}const _=new ve;for(const[p,v,x]of[["position",a,3],["scattered",l,3],["valentine",c,3],["seed",h,1],["glow",u,1],["kind",d,1],["pathPosition",f,1]])_.setAttribute(p,new _n(v,x));const g=new cn({vertexShader:Iw,fragmentShader:Nw,uniforms:e,blending:hs,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1}),m=new co(_,g);return m.frustumCulled=!1,m.renderOrder=1,m}const Ow=2,Fw=1.1,zw=349,Bw=30,kw=56,Gw=.874,Vw=.5,Hw=1,On={visualStart:Ow,silentPrelude:Fw,visualFrames:zw,frameRate:Bw,vocalFrame:kw,vocalOnset:Gw,songLeadSeconds:Vw,fadeSeconds:Hw},Ww=1052,Xw=592,Yw=Ww/Xw,ul="/christmas-wonderland_MAO/silver-tree/",qw=55,Op=.54,Br=On.visualFrames/On.frameRate,fl=On.visualStart+On.vocalFrame/On.frameRate-On.vocalOnset-On.songLeadSeconds,Fp=.08,fg=2900,ih=9,Zw=`
  varying vec2 screenUV;
  void main(){
    screenUV = uv;
    gl_Position = vec4(position.xy,0.,1.);
  }
`,Kw=`
  varying vec2 screenUV;
  uniform sampler2D film, night, crown;
  uniform vec2 fitSize, fitCenter;
  uniform float filmMix, zoom, giftCue, openingTime, dustDetail, angle, time, crownOpacity;
  vec3 removeBakedGift(sampler2D source,vec2 uv,float early,float floor) {
    vec3 image=texture2D(source,uv).rgb;
    if(early>0.){
      vec2 pixel=uv*vec2(1052.,592.);
      vec2 edge=abs(pixel-vec2(530.,139.))-vec2(33.,48.);
      float distance=length(max(edge,0.))+min(max(edge.x,edge.y),0.)-13.;
      float cover=(1.-smoothstep(-2.,17.,distance))*early;
      if(cover>0.){
        // Continue the broad light from both sides of the old box. The
        // outer samples stop individual trail sparks from being smeared
        // across the patch.
        vec2 left=vec2(462./1052.,uv.y);
        vec3 above=texture2D(source,left+vec2(0.,11./592.)).rgb;
        vec3 below=texture2D(source,left-vec2(0.,11./592.)).rgb;
        vec3 middle=texture2D(source,left).rgb;
        vec3 glow=mix(min(above,below),min(middle,max(above,below)),.40);
        vec3 farSide=texture2D(source,vec2(.576,uv.y)).rgb;
        float falloff=exp2(-max(0.,pixel.x-466.)*.047)*smoothstep(95.,132.,pixel.y);
        image=mix(image,mix(farSide,glow,falloff),cover);
      }
    }
    float last=(1.-smoothstep(.022,.037,abs(uv.x-.5)))
      *(1.-smoothstep(.031,.049,abs(uv.y-.036)))*floor;
    if(last>0.){
      vec3 ground=.5*(texture2D(source,uv+vec2(.049,0.)).rgb+texture2D(source,uv-vec2(.049,0.)).rgb);
      image=mix(image,ground,last);
    }
    return image;
  }
  float crownLight(vec2 uv) {
    // The source plate keeps the actual bough edges and ribbon. Reproject
    // its resolved grain texture around the measured radius of each row.
    vec2 pixel=uv*vec2(1052.,592.);
    vec2 sampleUV=(pixel-vec2(300.,36.))/vec2(452.,526.);
    if(any(lessThan(sampleUV,vec2(0.))) || any(greaterThan(sampleUV,vec2(1.)))) return 0.;
    vec3 source=texture2D(crown,sampleUV).rgb;
    float detail=source.r-source.g;
    if(pixel.y>502.) return max(0.,source.r+.08*detail)*(.982+.022*sin(time*1.40));
    float radius=max(2.,source.b*224.);
    float across=clamp((pixel.x-526.)/radius,-1.,1.);
    float bearing=asin(across);
    float around=bearing-angle;
    float travel=(sin(around)-across)*radius;
    vec2 rotatedUV=sampleUV+vec2(travel/452.,0.);
    vec2 rotated=texture2D(crown,rotatedUV).rg;
    float support=smoothstep(.014,.105,source.g)*(1.-smoothstep(.82,1.,abs(across)));
    // At grazing angles the unwrap stretches texels into streaks. Taper
    // that contribution and retain the original grain and bright ribbon.
    float scale=abs(cos(around))/max(.12,cos(bearing));
    float fidelity=smoothstep(.42,.84,scale)*(1.-smoothstep(1.32,2.05,scale));
    float turn=.60*support*fidelity*(1.-.36*smoothstep(.40,.74,source.g));
    float grit=mix(detail,rotated.r-rotated.g,turn);
    float energy=inversesqrt((1.-turn)*(1.-turn)+turn*turn);
    grit*=mix(1.,energy,smoothstep(2.,11.,abs(travel)));
    float shades=(rotated.g-source.g)*.15*support*fidelity;
    float glint=sin(pixel.y*.088+around*.85-time*2.2)*.055*source.g;
    return max(0.,source.g+shades+1.08*grit+glint);
  }
  void main(){
    vec2 uv=(screenUV-fitCenter)/fitSize+.5;
    vec3 sky=mix(vec3(.032,.039,.046),vec3(.044,.051,.063),screenUV.y);
    float side=smoothstep(.008,.22,min(uv.x,1.-uv.x));
    float crownWidth=1.-smoothstep(.055,.17,abs(uv.x-.5));
    float floor=smoothstep(0.,mix(.13,.026,crownWidth),uv.y);
    float frame=side*floor*smoothstep(.001,.072,1.-uv.y);
    vec3 plate=sky;
    if(frame>0.){
      vec3 image=vec3(0.);
      if(filmMix<1.){
        vec2 bodyUV=(uv-.5)/zoom+.5;
        image=removeBakedGift(night,bodyUV,0.,1.);
        float outer=smoothstep(.10,.30,abs(bodyUV.x-.5))*smoothstep(.09,.30,bodyUV.y);
        image=mix(image,sky,outer*dustDetail*.76);
        if(crownOpacity>0.) image+=vec3(.989,1.,1.015)*crownLight(bodyUV)*crownOpacity;
      }
      // The poster contains the film's orb. Keep it hidden during the live launch.
      if(giftCue<0.) image=sky*vec3(.76,.81,.89);
      else if(filmMix>0.){
        float early=1.-smoothstep(.42,.63,openingTime);
        float late=smoothstep(4.82,5.07,openingTime);
        vec3 opening=removeBakedGift(film,uv,early,late);
        float detail=.38*smoothstep(8.2,9.4,openingTime)
          *(1.-smoothstep(.18,.225,abs(uv.x-.5)))*smoothstep(.079,.100,uv.y);
        if(detail>.001){
          vec2 texel=vec2(1./1052.,1./592.);
          vec3 neighbours=.25*(texture2D(film,uv+vec2(texel.x,0.)).rgb
            +texture2D(film,uv-vec2(texel.x,0.)).rgb
            +texture2D(film,uv+vec2(0.,texel.y)).rgb
            +texture2D(film,uv-vec2(0.,texel.y)).rgb);
          opening=clamp(opening+detail*(opening-neighbours),0.,1.);
        }
        image=mix(image,opening,filmMix);
      }
      plate=mix(sky,image,frame);
    }
    gl_FragColor=sRGBTransferEOTF(vec4(plate,1.));
    #include <colorspace_fragment>
  }
`,$w=`
  uniform vec2 fitSize, fitCenter, viewSize;
  uniform float time, pixels;
  varying float sparkle;
  void main(){
    float seed = position.z;
    float layer = floor(seed*3.)*.5;
    float jitter = fract(seed*41.57);
    vec2 wind = vec2(.55+layer*8.+jitter*1.8,.2+layer*3.)*time/viewSize;
    vec2 drift = (.0015+layer*.006)*vec2(sin(time*.23+seed*50.),cos(time*.17+seed*61.));
    vec2 point = fract(position.xy+wind+drift);
    vec2 frame = (point-fitCenter)/fitSize+.5;
    float photo = smoothstep(.018,.24,min(frame.x,1.-frame.x))*
                  smoothstep(.008,.16,min(frame.y,1.-frame.y));
    float crownWidth=(1.-frame.y)*.22+.023;
    float crown = (1.-smoothstep(crownWidth*.88,crownWidth+ .058,abs(frame.x-.5)))*
                  smoothstep(.025,.10,frame.y)*(1.-smoothstep(.87,.97,frame.y));
    vec2 boundary = min(point,1.-point)*viewSize;
    float life = smoothstep(0.,16.,min(boundary.x,boundary.y));
    float pulse = .63+.37*sin(time*(.77+seed*1.44)+seed*58.);
    sparkle = life*(1.-.59*photo)*(1.-.95*crown)*(.26+.42*layer+.22*jitter)*(.65+.35*pulse);
    gl_Position=vec4(point*2.-1.,.15,1.);
    gl_PointSize=pixels*(1.18+1.95*layer+.65*jitter+2.25*layer*pow(jitter,8.));
  }
`,Jw=`
  uniform float openingOpacity;
  varying float sparkle;
  void main(){
    float r=length(gl_PointCoord-.5)*2.;
    float core = 1.-smoothstep(.13,.43,r);
    float halo = (1.-smoothstep(.30,1.,r))*.25;
    gl_FragColor=vec4(.79,.86,.97,(core+halo)*sparkle*.82*openingOpacity);
    #include <colorspace_fragment>
  }
`;function Qw(s,t,e){const n=s/t<.93,i=e?t*.05:n?Math.min(140,t*.17):t*.08,r=e?t*.04:n?Math.min(145,t*.23):Math.min(136,t*.22),o=Math.max(1,Math.min(t-i-r,s*(n?1.34:.78))),a=i+(t-i-r-o)/2;return{width:o*Yw,height:o,top:a,center:1-(a+o/2)/t}}function jw(s){const t=Ke(20261206),e=new Float32Array(fg*3);for(let o=0;o<e.length;o++)e[o]=t();const n=new ve;n.setAttribute("position",new _n(e,3));const i=new cn({uniforms:s,vertexShader:$w,fragmentShader:Jw,depthWrite:!1,depthTest:!1,transparent:!0,toneMapped:!1}),r=new co(n,i);return r.frustumCulled=!1,r}function tE(s,t,e,n,i,r,o){const a=document.createElement("div");a.className="silver-opening-layer",a.setAttribute("aria-hidden","true");function l(V,A,E,B="metadata"){const lt=document.createElement("video");return lt.className=A,lt.muted=!0,lt.defaultMuted=!0,lt.playsInline=!0,lt.preload=B,lt.src=ul+V,a.append(lt),{video:lt,movie:new z_(lt),offset:E}}const c="?prelude=continuous",h=l("opening-gift-silent.mp4"+c,"silver-opening-media",On.silentPrelude,"auto"),u=c+"&cue="+On.vocalFrame+"-"+On.vocalOnset+"&lead="+On.songLeadSeconds,d=l("opening-score.mp4"+u,"silver-opening-media silver-scored-media",On.visualStart),f=l("opening-score-act-two.mp4"+u,"silver-opening-media silver-act-two-media",On.visualStart),_=[h,d,f];let g=h,m;t.append(a);const p=Aw(t,ul),v={value:new ct(1,1)},x={value:new ct(.5,.5)},M={value:0},w={value:1},S=new Jl(new Uint8Array([9,12,13,255]),1,1);S.needsUpdate=!0;const y={poster:"opening-poster.webp",night:"night.webp",crown:"reference-crown.webp"},b=new Map,T={fitSize:v,fitCenter:x,angle:M,zoom:w,film:{value:S},filmMix:{value:0},night:{value:S},crown:{value:S},crownOpacity:{value:0},time:{value:0},giftCue:{value:0},openingTime:{value:Br}},C=Dw(v,x,T.time,e);T.dustDetail=C.detail,s.add(C.points);const L={time:{value:0},spread:{value:0},heart:{value:0},opacity:{value:0},pixels:{value:1},fitSize:v,fitCenter:x,angle:M,zoom:w,palmOffset:{value:new ct}},D=new jt(new Vi(2,2),new cn({vertexShader:Zw,fragmentShader:Kw,uniforms:T,depthWrite:!1,depthTest:!1,toneMapped:!1}));D.frustumCulled=!1,D.renderOrder=-1,s.add(D);const O=new jt(new Vi(2,2),new cn({vertexShader:Rw,fragmentShader:Cw,uniforms:{fitSize:v,fitCenter:x,zoom:w,cue:T.giftCue,openingTime:T.openingTime,time:T.time},transparent:!0,depthWrite:!1,depthTest:!1,toneMapped:!1}));O.frustumCulled=!1,O.renderOrder=2,s.add(O);const P={fitSize:v,fitCenter:x,time:T.time,viewSize:{value:new ct(1,1)},pixels:{value:1},openingOpacity:{value:1}},I=jw(P);s.add(I);let F,G,tt,H=!1,K=!1,et=!1,Z=0,St=0,X=0,ot=!1,W=0,at=0,nt=0,Mt=!1,It=!1,Tt=1,Yt=0,Kt=0,$=!1,xt=!1,pt;const Rt=new ct,ft=new Tv,Ot=new Map;function mt(V,A){if(Ot.has(V))return Ot.get(V);const E=ft.loadAsync(ul+A).then(B=>{if(K){B.dispose();return}B.generateMipmaps=V!=="poster",B.minFilter=B.generateMipmaps?ss:mn,B.anisotropy=B.generateMipmaps?4:1,b.set(V,B),V!=="poster"?T[V].value=B:T.film.value===S&&(T.film.value=B)});return Ot.set(V,E),E}mt("poster",y.poster).catch(()=>{});function Bt(){F||(F=Promise.allSettled([...Object.entries(y).map(([V,A])=>mt(V,A)),fetch(ul+"crown-grains.f32").then(V=>{if(!V.ok)throw new Error("Silver tree particle data unavailable");return V.arrayBuffer()}).then(V=>{K||(G=Uw(V,e,L),G.visible=!1,s.add(G),o())})]))}function Xt(){const V=t.clientWidth,A=t.clientHeight;if(!V||!A)return;const E=Qw(V,A,et);v.value.set(E.width/V,E.height/A),x.value.set(.5,E.center);for(const{video:lt}of _)lt.style.width=E.width+"px",lt.style.height=E.height+"px",lt.style.top=(1-E.center)*100+"%";L.pixels.value=Math.max(.82,E.height/635)*Tt,P.viewSize.value.set(V,A),P.pixels.value=Tt;const B=V*A;I.geometry.setDrawRange(0,Vt.clamp(Math.round(B/(e?1050:770)),250,e?1100:fg)),C.fit(V,A,Tt),p.fit(E)}function ee(V=!1){if(!ot||!H||xt)return;xt=!0;const A=++Z;g===h||!$?g.video.pause():!V&&g!==f&&(g.video.currentTime=g.offset+Br,g.video.play().catch(()=>{})),!b.has("night")||!b.has("crown")||!G?F.then(()=>{!K&&A===Z&&z(V)}):z(V)}function z(V){H=!1,xt=!1,Yt=0,Kt=0,T.openingTime.value=Br,T.filmMix.value=V?1:0,T.giftCue.value=0,p.update(1/0,!0),p.show(!0),i("ready")}const xe=V=>{const A=V.currentTarget;if(A!==g.video||!ot||(ee(!0),g===h||!$))return;const E=Z;A.currentTime=fl,A.play().catch(()=>{ot&&$&&E===Z&&A===g.video&&Jt(V)})},Jt=V=>{V.currentTarget!==g.video||!ot||(g!==h?($=!1,m==null||m(),H&&At(!0),r()):H&&ee())};function fe(){tt==null||tt.kill(),L.heart.value=0,L.spread.value=0,W=0,C.fade(0),P.openingOpacity.value=1,I.visible=!0,M.value=0,Yt=0,Kt=0,at=0,nt=0,w.value=1,St=0,X=0,pt=void 0,Rt.set(0,0),L.palmOffset.value.set(0,0)}function At(V,A){ot=!0;const E=$?A?f:d:h;Bt(),fe(),Xt(),T.film.value=b.get("poster")??S;const B=++Z;g.video.pause(),m==null||m(),xt=!1,g=E;const{video:lt,offset:it}=g;lt.preload="auto",lt.muted=!$;const yt=V?0:g===f?fl-On.fadeSeconds-Fp:it+Br,bt=()=>{if(!(!ot||B!==Z)){if(g===f){const j=()=>A.fadeOut(Math.max(0,fl-lt.currentTime-Fp),On.fadeSeconds);m=()=>{lt.removeEventListener("playing",j),A.stop(),m=void 0},lt.addEventListener("playing",j,{once:!0})}return lt.play().catch(j=>{if(B===Z){if(g!==h)throw $=!1,m==null||m(),V&&At(!0),j;ee()}})}};if(!V)return T.openingTime.value=Br,H=!1,T.filmMix.value=0,T.giftCue.value=0,p.update(1/0,!0),p.show(!0),i("ready"),$?(lt.currentTime=yt,bt()):void 0;if(H=!0,T.filmMix.value=1,T.giftCue.value=-it,T.openingTime.value=0,p.update(-1),p.show(!0),lt.currentTime=yt,i("opening"),g===h){requestAnimationFrame(()=>requestAnimationFrame(()=>void bt()));return}return bt()}function me(){ot=!1,H=!1,Z++,m==null||m(),g.video.pause(),p.show(!1),Mt=!1,It=!1}function ht(){if(!ot||!H||xt)return;const{video:V,movie:A,offset:E}=g,B=V.currentTime-E;if(T.openingTime.value=Math.max(0,B),V.readyState>=2&&T.film.value!==A&&(A.needsUpdate=!0,T.film.value=A),B<0||V.readyState<2){T.giftCue.value=Math.min(B,-.012);return}T.giftCue.value=0,p.update(B),B>=Br&&ee(!0)}for(const{video:V}of _)V.addEventListener("timeupdate",ht),V.addEventListener("ended",xe),V.addEventListener("error",Jt);return Xt(),{enter:At,exit:me,skip:ee,reset:fe,fit:Xt,get playing(){return H},get usingScore(){return g!==h&&!g.video.ended},clean(V){et=V,Xt()},density(V){Tt=V,Xt()},pointer(V){Mt=V},gesture(V){It=V},async music(V){if($=V,!V){m==null||m(),g!==h&&(g.video.muted=!0,H||g.video.pause());return}ot&&(g!==h&&!g.video.ended&&(!H||g.video.currentTime<fl)?(g.video.muted=!1,await g.video.play()):await At(H||n))},follow(V){if(!V){pt=void 0;return}if(!pt){const A=L.palmOffset.value;pt={x:V.x-A.x,y:V.y+A.y}}Rt.set(Vt.clamp(V.x-pt.x,-.4,.4),Vt.clamp(pt.y-V.y,-.4,.4))},spread(V){St=V,V||(pt=void 0)},rotate(V){X+=V},heart(){tt==null||tt.kill(),tt=cs.timeline().to(L.heart,{value:1,duration:n?.85:.1,ease:"power3.inOut"}).to(L.heart,{value:0,duration:n?1.1:.1,delay:1.5,ease:"power2.inOut"})},tick(V,A,E,B){if(T.time.value=V,H)return ht(),G&&(G.visible=!1),0;const lt=n?1-Math.exp(-A*4.5):1;ot&&(Yt+=A,T.filmMix.value>0&&(Kt+=Math.min(A,.05),T.filmMix.value=1-Vt.smoothstep(Kt,0,Op),T.filmMix.value===0&&(T.film.value=b.get("poster")??S)));const it=Vt.smoothstep(Yt,.18,.85);C.fade(it),P.openingOpacity.value=1-it,I.visible=it<1,L.time.value=V;const yt=Math.min(A,.08),bt=L.spread.value-St,j=(W+ih*bt)*yt,st=Math.exp(-ih*yt);L.spread.value=n?Vt.clamp(St+(bt+j)*st,0,1):St,W=n?(W-ih*j)*st:0;const wt=L.palmOffset.value;!St&&L.spread.value<.006&&Rt.set(0,0);const U=10+11*Vt.smoothstep(wt.distanceToSquared(Rt),4e-6,.0025);if(wt.lerp(Rt,1-Math.exp(-yt*U)),ot&&n&&!Mt&&!It){const ut=Vt.smoothstep(Yt,0,Op);at=(at+A*ut*ce/qw)%ce}const rt=(X+E-nt)%ce,Q=Math.atan2(Math.sin(rt),Math.cos(rt));nt+=Q*lt,M.value=(nt+at)%ce,w.value=Vt.lerp(w.value,B,lt);const Et=Math.max(L.spread.value,L.heart.value);return T.crownOpacity.value=b.has("crown")?1-Vt.smoothstep(Et,0,.48):0,L.opacity.value=(1-T.filmMix.value)*(1-.956*T.crownOpacity.value),G&&(G.visible=L.opacity.value>0),L.spread.value},dispose(){K=!0,me();for(const{video:V,movie:A}of _)V.removeEventListener("timeupdate",ht),V.removeEventListener("ended",xe),V.removeEventListener("error",Jt),A.dispose(),V.removeAttribute("src"),V.load();a.remove(),p.dispose(),S.dispose();for(const V of b.values())V.dispose();tt==null||tt.kill()}}}const Es=(s,t=0,e=1)=>Math.max(t,Math.min(e,s)),zp=(s,t,e)=>s+(t-s)*e,Bp=[["雪夜捎来一封信","轻触拆信"],["有颗星在等你","点开看看"],["月亮藏了个秘密","轻触解封"],["今夜有信未读","拆开看看"],["星光偷写了一句","轻触读信"],["风把悄悄话送来了","轻触揭晓"],["一片雪记住了你","点开听听"],["谁把愿望留在树上","轻触拾起"]];function sh(s,[t,e]){s.querySelector(".star-letter-teaser").textContent=t,s.querySelector(".star-letter-prompt").textContent=e}function kp(){const s=document.createElement("span");return s.className="star-letter-face",s.innerHTML=`
    <span class="star-letter-teaser"></span>
    <span class="star-letter-prompt"></span>
    <span class="star-letter-glints" aria-hidden="true"><i></i><i></i><i></i></span>
  `,s}function eE(s,t){const e=document.createElement("div");e.className="star-letter-layer",e.hidden=!0;const n=document.createElement("dialog");n.className="star-letter-reading",n.setAttribute("aria-labelledby","star-letter-title"),n.innerHTML=`
    <div class="star-letter-shade" aria-hidden="true"></div>
    <article class="star-letter-paper">
      <header>
        <h2 id="star-letter-title"></h2>
        <button type="button" aria-label="合上来信" autofocus>×</button>
      </header>
      <div class="star-letter-scroll" tabindex="0" aria-label="留言正文">
        <p class="star-letter-message"></p>
        <p class="star-letter-signature"></p>
        <img class="star-letter-attachment" hidden>
      </div>
      <div class="star-letter-flourish" aria-hidden="true">✧</div>
    </article>
    <div class="star-letter-cover" aria-hidden="true"></div>
    <div class="star-letter-burst" aria-hidden="true"></div>
  `;const i=n.querySelector(".star-letter-shade"),r=n.querySelector(".star-letter-paper"),o=n.querySelector(".star-letter-cover"),a=r.querySelector("h2"),l=r.querySelector("button"),c=r.querySelector(".star-letter-message"),h=r.querySelector(".star-letter-signature"),u=r.querySelector("img"),d=r.querySelector(".star-letter-scroll"),f=n.querySelector(".star-letter-burst"),_=kp(),g=document.createElement("img");g.alt="",o.append(_,g);const m=Array.from({length:16},(W,at)=>{const nt=document.createElement("i"),Mt=at*2.39996,It=64+at*47%160,Tt=at%5===0?4:at%3===0?2.6:1.5;return nt.style.setProperty("--spark-size",Tt+"px"),f.append(nt),{node:nt,x:Math.cos(Mt)*It,y:Math.sin(Mt)*It*.72}});s.append(e,n);const p=new Set,v={value:0};let x,M,w=!1,S=!1,y=0,b=!1;const T=[];let C=0,L=0,D=0,O=0,P=0,I=0;function F(){C=s.clientWidth,L=s.clientHeight,D=Es(C*.2,148,232),O=D*.65,e.style.setProperty("--letter-width",D+"px"),e.style.setProperty("--letter-height",O+"px"),o.style.setProperty("--letter-width",D+"px"),n.open&&(tt(),et())}const G=new ResizeObserver(F);G.observe(s),G.observe(r),F();function tt(){P=r.offsetWidth,I=r.offsetHeight}function H(W){c.textContent=W.message||"",c.hidden=!W.message,h.textContent=W.nickname?"— "+W.nickname:"",h.hidden=!W.nickname,u.hidden=!W.photo,W.photo?(u.getAttribute("src")!==W.photo&&(u.src=W.photo),u.alt=W.nickname?W.nickname+" 的圣诞照片":"附在来信里的圣诞照片"):u.removeAttribute("src")}function K(W){const{photo:at}=W,nt=URL.createObjectURL(at.thumbnail),Mt=URL.createObjectURL(at.original);T.push(nt,Mt),g.src=nt,u.alt=at.name||"星环照片",u.hidden=!1,u.src=nt;const It=new Image;It.src=Mt,It.decode().then(()=>{x===W&&T.includes(Mt)&&(u.src=Mt)}).catch(()=>{})}function et(){const W=v.value,{x:at,y:nt,w:Mt=D,h:It=O,scale:Tt=1,angle:Yt}=x.layout,Kt=at-C/2,$=nt-L/2+y*(1-Es(W*4)),xt=1-W,pt=Es((W-.17)/.83),Rt=Mt*Tt/P,ft=It*Tt/I,Ot=Math.min(Rt,ft),mt=zp(x.photo?Ot:Rt,1,pt),Bt=zp(x.photo?Ot:ft,1,pt);i.style.opacity=Es(W*1.25),r.style.opacity=Es((W-.14)*4.8),r.style.transform=`translate3d(${Kt*xt}px,${$*xt+12*pt*xt}px,0) rotate(${Yt*xt}deg) scale(${mt},${Bt})`,r.style.clipPath=pt===1?"none":`inset(${(1-pt)*14}% 0 0 round 10px)`,o.style.opacity=1-Es((W-.19)*2.5),o.style.width=Mt+"px",o.style.height=It+"px",o.style.transform=`translate3d(${Kt*xt}px,${$*xt}px,0) rotateZ(${Yt*xt}deg) perspective(600px) rotateX(${-69*pt}deg) scale(${Tt*(1+W*.9)})`,f.style.transform=`translate3d(${Kt*xt}px,${$*xt}px,0)`;const Xt=Es((W-.12)/.88),ee=w||!t?0:Math.sin(Xt*Math.PI)*(1-Xt*.64);for(const{node:z,x:xe,y:Jt}of m)z.style.opacity=ee,z.style.transform=`translate3d(${xe*Xt}px,${Jt*Xt}px,0) rotate(45deg)`;r.classList.toggle("is-readable",W>.86&&!w)}function Z(){if(M==null||M.kill(),!x)return;const W=x;if(x=null,n.close(),W.photo){W.mesh.material.visible=!0,g.removeAttribute("src"),u.removeAttribute("src");for(const at of T.splice(0))URL.revokeObjectURL(at);return}W.button.classList.remove("is-reading"),W.button.setAttribute("aria-expanded","false"),S&&!e.hidden&&W.button.isConnected&&W.button.focus({preventScroll:!0}),S=!1}function St(W,at,nt){if(M==null||M.kill(),!t){v.value=W,et(),nt==null||nt();return}M=cs.to(v,{value:W,duration:at,ease:"power2.inOut",onUpdate:et,onComplete:nt})}function X(W,at=!1){if(n.open||s.parentElement.querySelector("dialog[open]"))return!1;x=W,S=at,w=!1,b=!1,v.value=0;const nt=!!W.photo;if(n.classList.toggle("is-photo",nt),a.textContent=nt?"星环照片":"圣诞树留言",l.setAttribute("aria-label",nt?"合上照片":"合上来信"),d.setAttribute("aria-label",nt?"照片":"留言正文"),nt)y=0,c.hidden=h.hidden=!0,K(W),W.mesh.material.visible=!1;else{const Mt=W.button.firstElementChild.getBoundingClientRect(),It=W.button.getBoundingClientRect();y=Mt.top+Mt.height/2-(It.top+It.height/2),sh(_,W.greeting),H(W.post),W.button.classList.add("is-reading"),W.button.setAttribute("aria-expanded","true")}return n.showModal(),tt(),d.scrollTop=0,et(),St(1,.78),!0}function ot(){!x||w||(w=!0,y=0,St(0,.55,Z))}return l.addEventListener("click",ot),n.addEventListener("cancel",W=>{W.preventDefault(),ot()}),n.addEventListener("pointerdown",W=>{b=W.target===i}),n.addEventListener("click",W=>{b&&W.target===i&&ot(),b=!1}),{add(){const W=document.createElement("button");W.type="button",W.className="star-letter-card",W.setAttribute("aria-haspopup","dialog"),W.setAttribute("aria-expanded","false"),W.hidden=!0,W.append(kp());const at={button:W};return W.addEventListener("click",nt=>X(at,nt.detail===0)),e.append(W),p.add(at),at},update(W,at,nt){W.post=at;const Mt=at.kind==="wish"?"许愿星":"圣诞挂件";W.button.setAttribute("aria-label","打开圣诞来信 · "+Mt+(at.nickname?" · "+at.nickname:"")),W.greeting=Bp[nt%Bp.length],sh(W.button,W.greeting),W===x&&(sh(_,W.greeting),H(at))},remove(W){var at;W===x&&Z(),p.delete(W),(at=W.button)==null||at.remove()},place(W,{x:at,y:nt,depth:Mt,scale:It,opacity:Tt}){const Yt=D*It/2,Kt=W.layout={x:Es(at*C,Yt+8,C-Yt-8),y:nt*L,scale:It,angle:(at-.5)*18,depth:Mt},{style:$}=W.button;$.transform=`translate3d(${Kt.x-D/2}px,${Kt.y-O/2}px,0) rotate(${Kt.angle}deg) scale(${It})`,$.opacity=Tt*(.95+.025*(Mt+1)),$.zIndex=Math.round(Mt*100)+100,W.button.hidden=Tt<.04},pick({x:W,y:at}){let nt;for(const Mt of p){if(e.hidden||Mt.button.hidden)continue;const It=Mt.layout;Math.abs(W*C-It.x)>D*It.scale*.5+5||Math.abs(at*L-It.y)>O*It.scale*.5+5||(!nt||It.depth>nt.layout.depth)&&(nt=Mt)}return nt?X(nt):!1},show(W){if(e.hidden=!W,!W){Z();for(const at of p)at.button.hidden=!0}},get reading(){return n.open},get readingPhoto(){return x!=null&&x.photo?x:null},openPhoto:X,dispose(){Z(),G.disconnect(),e.remove(),n.remove()}}}const rh=Math.PI*2,er=96,nE=`
  varying vec2 frameUV;
  void main(){frameUV=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
`,iE=`
  uniform sampler2D imageMap;
  uniform float opacity;
  varying vec2 frameUV;
  void main(){
    vec2 edge=min(frameUV,1.-frameUV);
    float margin=min(edge.x,edge.y);
    float feather=max(.001,fwidth(margin));
    if(margin<.002) discard;
    float outline=smoothstep(.026-feather,.026+feather,margin);
    vec2 photoUV=clamp((frameUV-.029)/.942,0.,1.);
    vec3 image=texture2D(imageMap,photoUV).rgb;
    float sheen=.68+.26*sin((frameUV.x-frameUV.y)*2.9+.9);
    vec3 silver=vec3(.62,.72,.87)*sheen;
    silver += .23*exp(-pow((margin-.021)*210.,2.));
    float glow=outline+(1.-outline)*smoothstep(.002,.018,margin);
    gl_FragColor=vec4(mix(silver,image,outline),opacity*glow);
    #include <colorspace_fragment>
  }
`;function sE(s,t,e,n){const i=new Zt;i.visible=!1,s.add(i);const r=new Vi(1,1),o=new Kh,a=new ct,l=new N,c=new Yu(.94,1.06,er),h=new jt(c,new Fn({color:"#aabfdf",side:an,transparent:!0,depthWrite:!1,opacity:0})),u=new ve().setAttribute("position",new _n(new Float32Array(er*3),3)),d=new F_(u,new zu({color:"#d3e4ff",transparent:!0,depthWrite:!1,opacity:0}));h.frustumCulled=d.frustumCulled=!1,h.renderOrder=d.renderOrder=2,i.add(h,d);const f=c.attributes.position,_=u.attributes.position,g=eE(e,n);let m=[],p=[],v=new Map,x="tree",M=0,w=0,S=0,y=0,b=0,T=0,C=0,L=!1;function D(Z){const St=new bm(Z);return St.colorSpace=kn,St.anisotropy=4,St}function O(Z){var St;g.remove(Z.letter??Z),!Z.letter&&(Z.mesh.removeFromParent(),Z.mesh.material.dispose(),(St=Z.preview)==null||St.dispose())}function P(Z){!Z.photo||Z.preview||Z.loading||(Z.loading=!0,gg(Z.photo.thumbnail,512).then(St=>{L||v.get(Z.key)!==Z||(Z.preview=D(St),Z.aspect=St.width/St.height,Z.mesh.material.uniforms.imageMap.value=Z.preview)}).catch(()=>{}).finally(()=>{Z.loading=!1}))}function I(){const Z=new Map,St=[],X=[...p].sort((W,at)=>W.created-at.created||W.id.localeCompare(at.id)),ot=new Map(X.map((W,at)=>[W.id,at]));for(let W=0;W<Math.max(m.length,p.length);W++)m[W]&&St.push({key:"photo:"+m[W].id,photo:m[W]}),p[W]&&St.push({key:"post:"+p[W].id,post:p[W]});for(const{key:W,photo:at,post:nt}of St){let Mt=v.get(W);if(nt)Mt??(Mt={key:W,letter:g.add()}),g.update(Mt.letter,nt,ot.get(nt.id));else if(!Mt){const It=new cn({vertexShader:nE,fragmentShader:iE,uniforms:{imageMap:{value:null},opacity:{value:0}},transparent:!0,depthWrite:!1,toneMapped:!1}),Tt=new jt(r,It);Tt.visible=!1,Tt.renderOrder=3,Mt={key:W,photo:at,mesh:Tt,aspect:at.aspect},Tt.userData.record=Mt,i.add(Tt)}Z.set(W,Mt)}for(const[W,at]of v)Z.has(W)||O(at);if(v=Z,x!=="tree")for(const W of v.values())P(W)}function F(Z){const{position:St,scale:X,rotation:ot}=Z.mesh,W=e.clientWidth,at=e.clientHeight,nt=at/(2*Math.tan(Vt.degToRad(t.fov/2))*-St.z);Z.layout={x:W*.5+St.x*nt,y:at*.5-St.y*nt,w:X.x*nt*Math.cos(ot.y),h:X.y*nt*Math.cos(ot.x),angle:-Vt.radToDeg(ot.z)}}function G(Z){x=Z,e.classList.toggle("has-photo-space",x!=="tree"),g.show(x!=="tree")}function tt(Z){if(x==="leaving")return w=1,G("entering"),!0;if(x!=="tree")return!1;w=1,C=Z,S=y=b=T=0,G("entering");for(const St of v.values())P(St);return!0}function H(Z=!1){return x==="tree"?!1:(w=0,G("leaving"),Z&&(M=0,i.visible=!1,G("tree")),!0)}function K(Z,St=!0){if(g.reading||x!=="space"&&(x!=="entering"||M<.55))return!1;if(St&&g.pick(Z))return!0;const X=[...v.values()].map(nt=>nt.mesh).filter(nt=>nt==null?void 0:nt.visible);if(!X.length)return!1;i.updateMatrixWorld(!0),t.updateMatrixWorld(!0),a.set(Z.x*2-1,1-Z.y*2),o.setFromCamera(a,t);const ot=o.intersectObjects(X,!1)[0];let W=ot==null?void 0:ot.object.userData.record,at=.08;if(!W)for(const nt of X){nt.getWorldPosition(l).project(t);const Mt=Math.hypot(l.x-a.x,l.y-a.y);Mt<at&&(at=Mt,W=nt.userData.record)}return W?(F(W),g.openPhoto(W)):!1}function et(Z,St,X){if(x==="tree")return;const ot=n?1-Math.exp(-Math.min(St,.15)*5.4):1;if(M=Vt.lerp(M,w,ot),x==="entering"&&M>.96&&G("space"),x==="leaving"&&M<.012){H(!0);return}S=Vt.lerp(S,b,ot),y=Vt.lerp(y,T,ot),t.updateMatrixWorld(),i.position.copy(t.position),i.quaternion.copy(t.quaternion),i.visible=M>.012;const W=22,at=Math.tan(Vt.degToRad(t.fov/2))*W,nt=at*t.aspect,Mt=Math.max(1,v.size),It=Vt.smoothstep(M,0,1),Tt=Math.min(nt*(t.aspect<1.05?.8:.56),at*1.16),Yt=Math.min(at*.42,Tt*.48)*(1+y*.35),Kt=S+X-C+(n?Z*.16:0);function $(ft,Ot,mt){const Bt=W-Ot*4.8*mt,Xt=Bt/W;return l.set(ft*Tt*mt*Xt,((Yt*Ot+.19*Tt*ft+.05*at+.48)*mt-.48)*Xt,-Bt),l}if(h.visible=d.visible=!!v.size,h.material.opacity=.13*It,d.material.opacity=.48*It,v.size){for(let ft=0;ft<f.count;ft++){const Ot=ft>er?1.042:.958,mt=ft%(er+1)*rh/er,Bt=$(Math.cos(mt)*Ot,Math.sin(mt)*Ot,It);f.setXYZ(ft,Bt.x,Bt.y,Bt.z)}for(let ft=0;ft<er;ft++){const Ot=rh*ft/er,mt=$(Math.cos(Ot),Math.sin(Ot),It);_.setXYZ(ft,mt.x,mt.y,mt.z-.025)}f.needsUpdate=_.needsUpdate=!0}const xt=Math.min(nt,at)*.35,pt=Math.min(xt,Tt*3.3/Math.max(5,Mt));let Rt=0;for(const ft of v.values()){const Ot=rh*Rt/Mt+Kt+.72,mt=Math.cos(Ot),Bt=Math.sin(Ot);if(ft.letter){const{x:fe,y:At,z:me}=$(mt,Bt,It),ht=W/-me;g.place(ft.letter,{x:.5+.5*fe*ht/nt,y:.5-.5*At*ht/at,depth:Bt,scale:It*(.92+.08*Bt)*Math.min(1,Math.sqrt(8/Mt)),opacity:It}),Rt++;continue}const Xt=ft.aspect,ee=Xt>=1?pt:pt*Xt,z=Xt>=1?pt/Xt:pt,xe=Math.max(.001,It),Jt=ft.mesh;Jt.position.copy($(mt,Bt,It)),Jt.rotation.set(-.06*Bt,.23*mt,-.09*mt),Jt.scale.set(ee*xe,z*xe,1),Jt.material.uniforms.opacity.value=It*(.91+.08*(Bt+1)/2),Jt.visible=!!ft.preview&&It>.015,ft===g.readingPhoto&&F(ft),Rt++}}return{open:tt,close:H,pick:K,tick:et,setPhotos(Z){m=Z,I()},setKeepsakes(Z){p=Z,I()},get active(){return x!=="tree"},get reading(){return g.reading},get size(){return v.size},steer({x:Z,y:St,roll:X}){x!=="space"&&x!=="entering"||(b+=Z*4.5+X*.83,T=Vt.clamp(T+St*3.7,-.78,.78))},dispose(){L=!0;for(const Z of v.values())O(Z);g.dispose(),r.dispose(),c.dispose(),u.dispose(),h.material.dispose(),d.material.dispose(),i.removeFromParent()}}}const Gp={red:"#ce3543",gold:"#edbd65",green:"#3e9477",ivory:"#fae8cb"};function rE(){const s=new ms;return s.moveTo(0,-.56),s.bezierCurveTo(-1.04,.1,-.58,.94,0,.51),s.bezierCurveTo(.58,.94,1.04,.1,0,-.56),new ks(s,{depth:.16,bevelEnabled:!0,bevelSize:.055,bevelThickness:.055})}const dg="#ffcd6b",_u=[{offset:.071,color:dg,opacity:.22,blending:hs},{offset:.029,color:"#ffdc8a",opacity:.95,blending:or}];function oE(s){const t=new ve().setAttribute("position",s.attributes.position).setIndex(s.index),e=a2(t);e.computeVertexNormals();const n=e.attributes.normal,i=new N,r=new N,o=_u.map(({offset:a})=>{const l=e.clone(),c=l.attributes.position;for(let h=0;h<c.count;h++)i.fromBufferAttribute(c,h),r.fromBufferAttribute(n,h),i.addScaledVector(r,a),c.setXYZ(h,i.x,i.y,i.z);return l});return e.dispose(),o}const aE=.43,Vp=_t(0,1,0);function Hp(s){const t=23.5-s.z,e=s.y-7.68,n=t-e*.06;return _t((s.x-.35+t*.015)/n,(e+t*.06)/n,n)}function lE({foliage:s,branchTips:t,baubles:e}){const o=new Float32Array(3584).fill(-1/0),a=s.geometry.attributes.position,l=u=>Math.floor(u/.22+56/2),c=u=>Math.floor(u/.22);for(let u=0;u<a.count;u++){const d=l(a.getX(u)),f=c(a.getY(u));if(d<0||d>=56||f<0||f>=64)continue;const _=f*56+d;o[_]=Math.max(o[_],a.getZ(u))}const h=e.map(u=>({...u,view:Hp(u.position)}));return t.filter(u=>u.y>2.1&&u.y<12.5).flatMap(u=>{const d=_t(u.x,0,u.z).normalize(),f=u.clone().addScaledVector(d,.22);f.y-=.48;const _=o[c(f.y)*56+l(f.x)],g=Hp(f),m=u.z>.25&&d.z>.3,p=m&&_<f.z+.15,v={tip:u,position:f,view:g,radius:aE,facing:m,clear:p};return h.some(x=>vu(v,x))?[]:[v]})}function vu(s,t){const e=s.radius+t.radius+.08;if(s.position.distanceToSquared(t.position)<e*e)return!0;if(!s.facing||t.position.z<0)return!1;const n=s.radius/s.view.z+t.radius/t.view.z;return Math.hypot(s.view.x-t.view.x,s.view.y-t.view.y)<n}function cE(s,t,e){const n=new Zt;s.add(n);const i={ball:new Di(.56,22,16),star:Y0(.65),heart:rE()};let r=new Map,o=[];const a=new Map,l=new Map,c=new Zn(.015,.015,1,8),h=new ue({color:"#d5a853",metalness:.48,roughness:.37,emissive:"#6a4014",emissiveIntensity:.36});let u;function d(p,v,x){const{anchor:M,mesh:w,cord:S}=p.userData,y=p.position.equals(M);M.copy(v.position),y&&p.position.copy(M),p.rotation.y=Math.atan2(M.x,M.z),w.geometry.computeBoundingBox();const b=_t(0,(w.geometry.boundingBox.max.y-(x==="heart"?.16:.022))*w.scale.y,0),T=v.tip.clone().sub(M).applyAxisAngle(Vp,-p.rotation.y),C=T.clone().sub(b);S.position.copy(b).lerp(T,.5),S.scale.y=C.length(),S.quaternion.setFromUnitVectors(Vp,C.normalize())}function f(p,v){l.has(v)||l.set(v,oE(v));const x=l.get(v);_u.forEach(({color:M,blending:w},S)=>{const y=p.children[S];if(y){y.geometry=x[S];return}const b=new jt(x[S],new Fn({color:M,side:Sn,transparent:!0,depthWrite:!1,blending:w,toneMapped:!1}));b.raycast=()=>{},p.add(b)})}function _(p,v=0){const{mesh:x,halo:M,wish:w}=p.userData;x.material.emissiveIntensity=(w?.82:.94)+1.48*v,M?M.material.opacity=.66+.18*v:x.children.forEach((S,y)=>{S.material.opacity=Math.min(1,_u[y].opacity*(1+.55*v))})}function g(p){var v;p.userData.mesh.traverse(x=>x.material.dispose()),(v=p.userData.halo)==null||v.material.dispose(),p.removeFromParent()}function m(p){var M;r=new Map(p.map(w=>[w.id,w]));for(const[w,S]of a)r.has(w)||(g(S),a.delete(w));p.length&&(u??(u=lE(e)));const v=[],x=new Set;for(const w of[...p].sort((S,y)=>S.created-y.created||S.id.localeCompare(y.id))){const S=a.get(w.id),y=w.kind==="wish",b=y?"#ffe3a0":Gp[w.color]||Gp.gold,T=i[w.shape]??i.ball,C=(M=u.reduce((I,F)=>{if(v.some(H=>vu(F,H)||vu(H,F)))return I;const G=v.reduce((H,K)=>Math.min(H,F.position.distanceTo(K.position)),4),tt=(F.clear?12:F.facing?6:0)+G-.18*Math.abs(F.position.y-6.5);return!I||tt>I.score?{candidate:F,score:tt}:I},null))==null?void 0:M.candidate;if(!C){S&&(S.visible=!1);continue}if(v.push(C),x.add(w.id),S){const{mesh:I}=S.userData;I.geometry!==T&&(I.geometry=T,y||f(I,T)),I.material.color.set(b),d(S,C,w.shape),o.includes(S)||(S.visible=!0);continue}const L=new Zt,D=new jt(T,new Zu({color:b,metalness:.49,roughness:.2,clearcoat:1,emissive:y?b:"#d59037"}));D.scale.setScalar(y?.48:.56),L.add(D);const O=y?en(L,t,dg,_t(0,0,.035),1.14):null;y||f(D,T);const P=new jt(c,h);P.raycast=()=>{},L.add(P),L.userData={kind:"community",id:w.id,anchor:_t(0,0,0),mesh:D,halo:O,wish:y,cord:P},d(L,C,w.shape),_(L),n.add(L),a.set(w.id,L)}o=p.filter(w=>x.has(w.id)).map(w=>a.get(w.id))}return{setPosts:m,illuminate:_,get classic(){return o},visible(p){n.visible=p},find(p){return r.get(p)},item(p){const v=a.get(p);return o.includes(v)?v:void 0},dispose(){a.forEach(g),a.clear(),n.removeFromParent(),c.dispose(),h.dispose(),Object.values(i).forEach(p=>p.dispose());for(const p of l.values())p.forEach(v=>v.dispose())}}}function hE(s){const t=[new mi(1,1,{type:gi}),new mi(1,1,{type:gi})],e={village:{value:t[0].texture},stars:{value:t[1].texture},amount:{value:0}},n=new jt(new Vi(2,2),new cn({uniforms:e,depthWrite:!1,depthTest:!1,vertexShader:"varying vec2 unit;void main(){unit=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
      varying vec2 unit;
      uniform sampler2D village, stars;
      uniform float amount;
      void main(){
        gl_FragColor=texture2D(village,unit);
        #include <tonemapping_fragment>
        // The authored star film is already graded. Apply the classic
        // renderer's tone mapping before mixing the two scenes.
        gl_FragColor=vec4(mix(gl_FragColor.rgb,texture2D(stars,unit).rgb,amount),1.);
        #include <colorspace_fragment>
      }
    `})),i=new Pl;i.add(n);const r=new Qu,o=new ct;return{draw(a,l,c,h,u){if(u<.003||u>.997){u<.5?s.render(a,c):s.render(l,h);return}const d=Math.min(1,s.getPixelRatio());s.getSize(o);for(let f=0;f<2;f++)t[f].setSize(Math.round(o.x*d),Math.round(o.y*d)),s.setRenderTarget(t[f]),f===0?s.render(a,c):s.render(l,h);s.setRenderTarget(null),e.amount.value=u,s.render(i,r)},dispose(){t.forEach(a=>a.dispose()),n.geometry.dispose(),n.material.dispose()}}}const Wp=new ue({color:"#e0ac56",metalness:.75,roughness:.26}),pg=new Zu({color:"#be243a",roughness:.32,metalness:.32,sheen:.65,sheenColor:new Ft("#f18472"),side:an}),mg=new ue({color:"#ebbb65",metalness:.55,roughness:.43,side:an});function xu(s,t){const e=[],n=[];for(let r=0;r<=s;r++)e.push(...t(r/s,-1).toArray(),...t(r/s,1).toArray()),r<s&&n.push(r*2,r*2+1,r*2+2,r*2+1,r*2+3,r*2+2);const i=new ve;return i.setAttribute("position",new te(e,3)),i.setIndex(n),i.computeVertexNormals(),i}function yu(s){return 4.6*Math.pow(Math.max(.012,1-(s-1.38)/12),.91)}function uE(s){function e(n,i){const r=n*ce*5.15+.4,o=1.48+n*10.85+.17*Math.sin(r*2.03),a=yu(o)*(.93+.062*Math.cos(r*3.2))+.12;return _t(Math.cos(r)*a,o+i*(.11-n*.032),Math.sin(r)*a)}s.add(new jt(xu(450,e),mg));for(const n of[-1,1])s.add(new jt(xu(450,(i,r)=>e(i,n*(.91+r*.07)).multiply(_t(1.004,1,1.004))),pg))}const fE=new Di(1,18,12),dE=new Zn(1,1,1,12),pE=new zn(1,.13,5,14),Xp=["#ce263b","#9e182b","#f5ba66","#f5dfae","#bf4b32"].map(s=>new Zu({color:s,metalness:.44,roughness:.16,clearcoat:1,clearcoatRoughness:.09}));function mE(s,t,e){const n=new Zt,i=Xp[t%Xp.length],r=new jt(fE,i);r.scale.set(s,s*(t%8===0?1.27:1),s),n.add(r);const o=new jt(dE,Wp);o.position.y=r.scale.y+s*.11,o.scale.set(s*.27,s*.3,s*.27),n.add(o);const a=new jt(pE,Wp);return a.position.y=o.position.y+s*.23,a.scale.setScalar(s*.18),n.add(a),n.rotation.z=(e()-.5)*.32,n.userData.kind="ornament",n}const Yp=["#9c2033","#c84c45","#1f4c46","#e0c29c","#355b68","#783747","#b98851"].map(s=>new ue({color:s,roughness:.67,metalness:.09})),gE=[-1,1].map(s=>xu(23,(t,e)=>{const n=t*ce;return _t(s*(1-Math.cos(n))*.2,Math.sin(Math.PI*t)*.185+Math.sin(n)*.039,e*(.037+.045*Math.sin(Math.PI*t))+Math.sin(n)*.044)}));function _E(s,t){const e=new Zt,n=Yp[s%Yp.length],i=s%4===3?pg:mg,r=.42+t()*.75,o=.34+t()*.66,a=.43+t()*.57,l=new Zt;l.position.y=o,e.add(l),pe(e,n,0,o/2,0,r,o,a),pe(e,i,0,o/2,0,r*.16,o+.01,a+.017),pe(e,i,0,o/2,0,r+.017,o+.01,a*.18),pe(l,n,0,0,0,r+.072,.126,a+.072),pe(l,i,0,.006,0,r*.16,.133,a+.082),pe(l,i,0,.007,0,r+.082,.135,a*.18),pe(l,i,0,.12,0,.12,.11,.12);for(const c of gE){const h=new jt(c,i);h.position.y=.096,h.scale.setScalar(r*.88),l.add(h)}return e.userData={kind:"gift",lid:l,baseY:o},e}function vE(s,t,e){const n=new Zt;s.add(n);const i=[],r=new jt(yf(3152,e?"medium":!0,.28,i),rc);r.castShadow=!0,n.add(r);const o=new jt(new Zn(.061,.33,13.3,13),new ue({color:"#39281d",roughness:.93}));o.position.y=6.5,n.add(o),uE(n);const a=Ke(3791),l=[],c=[],h=e?71:105;for(let x=0;x<h;x++){const M=x/h,w=1.48+M*11.32+a()*.23,S=x*2.39996+a()*.27,y=yu(w)*(.89+a()*.14)+.08,b=mE((.18+a()*.18)*(1-M*.37),x,a);b.position.set(Math.cos(S)*y,w,Math.sin(S)*y),c.push({position:b.position,radius:b.children[0].scale.y}),l.push(b),n.add(b)}for(let x=0;x<(e?32:46);x++){const M=x*2.39996,w=1.35+Math.sqrt(x/46)*3.9+a()*.32,S=Math.cos(M)*w,y=Math.sin(M)*w,b=_E(x,a);b.position.set(S,Cn(S,y)+.017,y),b.rotation.y=a()*ce,l.push(b),n.add(b)}const u=new ue({color:"#ffe7aa",emissive:"#ffab39",emissiveIntensity:2.35,metalness:.48,roughness:.26}),d=new jt(Y0(.74),u);d.position.y=13.9,n.add(d);const f=en(n,t,"#ffae4d",d.position,6.8,.92),_=en(n,t,"#ffdf91",d.position,1.55,.88);_.position.z+=.15;const g=[[],[],[],[]];for(let x=0;x<(e?680:1100);x++){const M=x/(e?680:1100),w=x*2.39996+a()*.8,S=1.34+Math.pow(M,1.43)*12.03,y=yu(S)*(.73+a()*.38)+.12;g[x%g.length].push(Math.cos(w)*y,S,Math.sin(w)*y)}const m={value:1};function p(x){return x.material.onBeforeCompile=M=>{M.uniforms.treeReveal=m,M.vertexShader=`uniform float treeReveal; varying float lit;
`+M.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
lit=1.-smoothstep(treeReveal-.145,treeReveal,position.y/14.);`),M.fragmentShader=`varying float lit;
`+M.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.a*=lit;`)},x}const v=g.map((x,M)=>{const w=Dn(x,M%2?"#ff9f39":"#ffbe57",t,.86,.84),S=Dn(x,"#fff0bd",t,.26,1);return n.add(p(w),p(S)),{halo:w,pin:S}});return{interactive:l,foliage:r,branchTips:i,baubles:c,root:n,tick(x,M,w=1){m.value=w*1.15;const S=Vt.smoothstep(w,.73,1);d.rotation.y=Math.atan2(M.position.x,M.position.z)+Math.sin(x*.65)*.12,f.material.opacity=(.77+Math.sin(x*1.5)*.13)*S,_.material.opacity=.88*S,u.emissiveIntensity=.14+2.21*S,v.forEach(({halo:y,pin:b},T)=>{const C=Math.sin(x*(1.2+T*.28)+T*2.8)*.16+Math.cos(x*2.58+T)*.1;y.material.opacity=.86+C,b.material.opacity=.81+C*.66})}}}function qp(s,t,e,n,i,r){const o=Ke(r),a=[],l=[];for(let h=0;h<e;h++)a.push((o()-.5)*65,o()*24,(o()-.41)*65),l.push(.55+o()*1.22,o()*ce);const c=Dn(a,"#d8e9ff",t,n,i);return c.material.blending=or,c.frustumCulled=!1,s.add(c),(h,u,d)=>{const f=c.geometry.attributes.position,_=f.array,g=(d==null?void 0:d.x)??0,m=(d==null?void 0:d.z)??0;for(let p=0;p<e;p++){const v=p*3;_[v]+=(.13+Math.sin(u*.8+l[p*2+1])*.46)*h,_[v+1]-=l[p*2]*h,_[v+1]<.08&&(_[v+1]+=24),(_[v]<g-32.5||_[v]>=g+32.5)&&(_[v]=g+Vt.euclideanModulo(_[v]-g+32.5,65)-32.5),(_[v+2]<m-32.5||_[v+2]>=m+32.5)&&(_[v+2]=m+Vt.euclideanModulo(_[v+2]-m+32.5,65)-32.5)}f.needsUpdate=!0}}function xE(s,t){const n=new Float32Array(177),i=Dn(n,"#ffd38c",t,.42,0);i.frustumCulled=!1,s.add(i);const r=Ke(151),o=Array.from({length:59},()=>{const u=r()*ce,d=.3+r()*1.7;return _t(Math.cos(u)*d,.4+r()*2.4,Math.sin(u)*d)}),a={t:1},l=new N;let c;function h(){c==null||c.getWorldPosition(l);const{t:u}=a,d=i.geometry.attributes.position;o.forEach((f,_)=>d.setXYZ(_,l.x+f.x*u,l.y+f.y*u-u*u*.68,l.z+f.z*u)),d.needsUpdate=!0,i.material.opacity=Math.sin(Math.PI*u)**.6}return{play(u,d,f=!1){cs.killTweensOf(a),c=f?u:null,u.getWorldPosition(l),a.t=.08,h(),cs.to(a,{t:1,duration:d?1.48:.38,ease:"power2.out",onUpdate:h})},dispose(){cs.killTweensOf(a)}}}function ME(s,t,e,n,i,r){var mo;const o=matchMedia("(pointer: coarse)").matches||innerWidth<720,a=!matchMedia("(prefers-reduced-motion: reduce)").matches,l=new ES({antialias:!o,alpha:!1,powerPreference:o?"low-power":"high-performance"});l.domElement.setAttribute("aria-label","互动 3D 圣诞村。拖动环绕，滚动或双指缩放。"),l.domElement.setAttribute("role","img"),l.outputColorSpace=kn,l.toneMapping=Su,l.toneMappingExposure=1.08,l.shadowMap.enabled=!o,l.shadowMap.type=Vo,l.shadowMap.autoUpdate=!1,s.append(l.domElement);const c=new Pl;c.fog=new Uu("#344863",.0135);const h=new jn(42,1,.15,230),u=new Kd(h,l.domElement);u.enableDamping=a,u.dampingFactor=.078,u.enablePan=!1,u.minDistance=9.6,u.maxDistance=37,u.minPolarAngle=.72,u.maxPolarAngle=Math.PI/2-.045,u.rotateSpeed=.53,u.zoomSpeed=.74;const d=new jn(42,1,.15,230),f=new Kd(d,l.domElement);f.enabled=!1,f.enableDamping=a,f.dampingFactor=.078,f.enablePan=!1,f.rotateSpeed=.53,f.zoomSpeed=.74,f.minPolarAngle=1.2,f.maxPolarAngle=Math.PI/2;const _=o2(),g=new ca(l),m=new BS,p=g.fromScene(m,.07);c.environment=p.texture,c.environmentIntensity=.66,m.dispose(),g.dispose();const v=new Av("#a6c5f8","#504344",1.02);c.add(v);const x=new Md("#a9c7ff",2);x.position.set(-20,32,-19),x.castShadow=!o,x.shadow.mapSize.set(1536,1536),Object.assign(x.shadow.camera,{left:-20,right:20,top:20,bottom:-20,far:80}),x.shadow.normalBias=.045,c.add(x);const M=new Ul("#ffb45d",270,31,2);M.position.set(3,7.5,7.8),c.add(M);const w=new Ul("#ffb05d",64,11,2);w.position.set(-1,1.12,1),c.add(w);const S=new Md("#e7ba89",.85);S.position.set(7,11,6),c.add(S);const{tick:y,plaza:b}=S2(c,_,o);let T,C=!1,L=!1;const D=new Pl;let O;function P(){const vt=()=>{O=void 0,l.compileAsync(D,d).catch(()=>{})};window.requestIdleCallback?O=window.requestIdleCallback(vt,{timeout:450}):vt()}const I=tE(D,s,o,a,vt=>{H&&(f.enabled=vt==="ready"),n(vt)},()=>t("music-error"),P);f.addEventListener("start",()=>I.pointer(!0)),f.addEventListener("end",()=>I.pointer(!1));const F=sE(D,d,s,a),G=hE(l),tt={amount:0};let H=!1,K;const et=vE(c,_,o),Z=cE(c,_,et),St=[qp(c,_,o?850:1800,.14,.72,42),qp(c,_,o?110:240,.4,.43,43)],X=xE(c,_),ot=new Kh,W=new ct,at=l.domElement;let nt,Mt,It,Tt=!1,Yt=0,Kt=!0;const $=_t(0,6.28,0),xt=new N,pt={heading:new Gi,yaw:0,pitch:0,elevation:0,arrival:0},Rt=new ct,ft=new Kh;let Ot=!1;const mt={yaw:0,pitch:0,wantedYaw:0,wantedPitch:0,last:-1/0};let Bt,Xt=0,ee=0,z,xe;const Jt=new Ft("#344863"),fe=new Ft("#2b4565"),At=new Ft("#475369");let me=!1,ht=_t(.35,7.68,23.5),V=0,A=0,E=24;function B(){const vt=s.clientWidth,$t=s.clientHeight;!vt||!$t||(h.fov=me?42+3*A:42,h.setViewOffset(vt,$t,-vt*(me?0:V),me?-$t*.057:-$t*.015,vt,$t))}function lt(){const vt=s.clientWidth,$t=s.clientHeight;if(!vt||!$t)return;me=vt/$t<.93,ht=me?_t(.25,7.45,Math.max(29.5,16.5/(vt/$t))):_t(.35,7.68,23.5),ht.y=Math.max(ht.y,$.y+Math.hypot(ht.x-$.x,ht.z-$.z)/Math.tan(u.maxPolarAngle)),u.maxDistance=Math.max(38,ht.z+6);const kt=Math.max(24,13.7/(vt/$t));d.position.sub(f.target).multiplyScalar(kt/E).add(f.target),E=kt,d.aspect=vt/$t,d.updateProjectionMatrix(),f.minDistance=E*.7,f.maxDistance=E*1.38,yt(vt,$t),l.setSize(vt,$t),B()}let it=devicePixelRatio;function yt(vt=s.clientWidth,$t=s.clientHeight){it=devicePixelRatio;const kt=H?Math.min(Math.max(it,o?1:1.25),o?2.25:2.6,Math.sqrt((o?3e6:62e5)/Math.max(1,vt*$t))):Math.min(it,o?1.22:1.55);kt!==l.getPixelRatio()&&l.setPixelRatio(kt),I.density(kt)}lt();const bt=new ResizeObserver(lt);bt.observe(s);function j(vt=ht){Mt=void 0,de(),Tt=!1,Bt=void 0,Xt=ee=0,c.fog.density=.0135,c.fog.color.copy(Jt),x.intensity=2,v.intensity=1.02,c.environmentIntensity=.66,b.visible=et.root.visible=!0,Z.visible(!0),T==null||T.select(null),u.enabled=!0,u.target.copy($),h.position.copy(vt),V=.131,A=0,B(),u.update(),e("explore"),r(null)}function st(){f.reset(),f.target.copy($),d.position.set(0,$.y,E),f.update(),f.saveState(),I.reset()}function wt(){H?(Qt(),st()):j()}function U(){H||(Mt=void 0,de(),Bt=void 0,Tt=!1,T??(T=Np(c,_,o)),T.select(null),Xt=ee=0,c.fog.density=.017,c.fog.color.copy(Jt),x.intensity=2,v.intensity=1.02,c.environmentIntensity=.66,b.visible=et.root.visible=!0,Z.visible(!0),u.enabled&&u.enableDamping&&(u.enableDamping=!1,u.update(),u.enableDamping=a),u.enabled=!1,h.position.copy(Ml),h.position.y=Cn(Ml.x,Ml.z)+wl,h.rotation.set(Vt.degToRad(-6.5),0,0,"YXZ"),V=0,A=1,B(),r(null),C?e("route"):(e("loading"),T.prepare(()=>l.compileAsync(c,h)).catch(()=>{}).then(()=>{C=!0,!L&&!H&&!u.enabled&&!Tt&&e("route")})))}function rt(vt="town"){if(H||!De[vt])return;if(!a)return j();Mt=void 0,de(),u.enabled=!1,Tt=!0,Bt=vt,T??(T=Np(c,_,o)),Ot=!1,T.unlockTouch(),T.select(vt),Object.assign(mt,{yaw:0,pitch:0,wantedYaw:0,wantedPitch:0,last:-1/0}),pt.heading.identity(),pt.elevation=Vt.degToRad(-6.5);const $t=ht.clone(),kt=A2(vt,$t),Ge=Ne=>kt.distanceAt(Ne)/kt.length;let ye=0;It=!1,r({id:vt,paused:!1}),e("intro"),Mt=(Ne,vi)=>{It||(ye=Math.min(kt.duration,ye+Ne*Go));const Yi=kt.distanceAt(ye),R=kt.routeProgress(Yi);kt.pose(Yi,ye,xt,$,pt),h.position.copy(xt);const k=1-Vt.smootherstep(vi-mt.last,2300,5500);mt.yaw=Vt.damp(mt.yaw,mt.wantedYaw*k,2.7,Ne),mt.pitch=Vt.damp(mt.pitch,mt.wantedPitch*k,2.7,Ne),R2(h,pt,mt,Ne);const J=pt.arrival,Y=.131*J;V!==Y&&(V=Y,A=1-J,B());const q=Vt.smoothstep(ye,0,5)*(1-J);Xt=vt==="forest"?q:0;const Ct=Math.abs(ye-kt.events.flight);ee=vt==="town"?1-Vt.smoothstep(Ct,7.5,13):0,c.fog.density=Vt.lerp(.017,.0135,J)+(vt==="forest"?8e-4*q:0),c.fog.color.copy(Jt).lerp(vt==="forest"?fe:At,q),x.intensity=Vt.lerp(2,vt==="forest"?.93:1.04,q),v.intensity=Vt.lerp(1.02,vt==="forest"?.68:.73,q),c.environmentIntensity=Vt.lerp(.66,vt==="forest"?.37:.43,q),Ot&&(h.updateMatrixWorld(),ft.setFromCamera(Rt,h)),T.tick(R,ye,{path:kt.path,travelAt:Ge,lead:4.9/kt.length},1-J,kt.events,h.aspect*Math.tan(Vt.degToRad(h.fov*.5)),Ot?ft:null,Ne),ye>=kt.duration&&j($t)}}function Q(){!Tt||!Bt||(It=!It,r({id:Bt,paused:It}))}function Et(vt,$t){var kt;(kt=I.enter(vt,$t))==null||kt.catch(()=>t("music-error"))}function ut(vt,$t=!1,kt=!1,Ge){const ye=vt==="stars";if(H===ye)return;H||j(),H=ye,yt(),at.setAttribute("aria-label",ye?"银白粒子圣诞树。开场结束后可拖动、缩放或使用手势。":"互动 3D 圣诞村。拖动环绕，滚动或双指缩放。");const Ne=a&&!$t?1.1:0;K==null||K.kill(),u.enabled=!ye,f.enabled=!1,ye?(st(),I.music(kt),Et(a,Ge)):(F.close(!0),I.exit(),I.music(!1),j()),K=cs.to(tt,{amount:ye?1:0,duration:Ne,ease:"sine.inOut"})}function dt(){H&&(I.playing?I.skip():(F.close(!0),st(),Et(!0)))}async function Pt(vt){vt&&!I.usingScore&&(F.close(!0),st()),await I.music(vt)}function Qt(){I.gesture(!1),F.close()&&I.spread(0)}function gt(vt){F.open(f.getAzimuthalAngle())&&(I.spread(1),vt&&I.follow(vt),F.size||t("photo-space-empty"))}function zt(vt,$t){if(!(!H||I.playing)&&!(F.reading&&vt!=="idle")){if(vt==="follow"){F.active&&I.follow($t);return}if(I.gesture(vt!=="idle"),vt==="idle"){I.follow();return}if(vt==="open"){gt($t);return}if(vt==="rotate"){F.active?F.steer($t):I.rotate(-$t.roll*1.9);return}if(vt==="pinch"){F.active&&F.pick($t);return}vt==="fist"&&(F.close(),I.gesture(!1)),re(vt,$t)}}function re(vt,$t){if(!H)return!1;if(I.playing){if(vt==="rotate")return!1;I.skip()}return vt==="fist"&&(F.close(),I.spread(0)),vt==="open"&&I.spread(1),vt==="pinch"&&gt(),vt==="rotate"&&I.rotate($t),vt==="heart"&&I.heart(),vt==="ok"&&t("blessing"),!0}const Lt=new Map;function de(){if(xe==null||xe.kill(),!z)return;const{anchor:vt}=z.userData;z.visible=!0,z.position.copy(vt),z.scale.setScalar(1),Z.illuminate(z),z=null}function Ee(vt,$t){if(H||vt!=="classic")return;const kt=Z.item($t);if(!kt)return;j(),z=kt;const{anchor:Ge,wish:ye}=kt.userData,Ne={flight:0,shine:1},vi=new N,Yi=new N;kt.visible=!1,u.enabled=!1,xe=cs.timeline({delay:K!=null&&K.isActive()?1.1:0,onComplete:()=>{u.enabled=!0,u.update(),z=null}}).call(()=>{h.updateMatrixWorld(),vi.set(0,0,.947).unproject(h),Yi.copy(vi).lerp(Ge,.48),Yi.y+=.95,kt.position.copy(vi),kt.visible=!0,Z.illuminate(kt,.65),X.play(kt,a,!0)}).to(Ne,{flight:1,duration:a?ye?1.85:1.18:.01,ease:"sine.inOut",onUpdate:()=>{const R=Ne.flight,k=1-R;kt.position.set(0,0,0).addScaledVector(vi,k*k).addScaledVector(Yi,2*k*R).addScaledVector(Ge,R*R),kt.scale.setScalar(1.32-.32*R)}}).call(()=>{X.play(kt,a),u.enabled=!0,u.update(),Z.illuminate(kt,1)}).to(Ne,{shine:0,duration:a?2.1:.8,ease:"power2.inOut",onUpdate:()=>{Z.illuminate(kt,Ne.shine)}})}function fn(vt){var Ne;(Ne=Lt.get(vt))==null||Ne.kill();const{lid:$t,baseY:kt,kind:Ge}=vt.userData,ye=cs.timeline({onComplete:()=>Lt.delete(vt)});Lt.set(vt,ye),Ge==="gift"?ye.to($t.position,{y:kt+(a?.74:.11),duration:.49,ease:"back.out(1.4)"},0).to($t.rotation,{z:a?-.31:0,duration:.45},0).to($t.position,{y:kt,duration:.42,ease:"sine.inOut"},.88).to($t.rotation,{z:0,duration:.42},.88):ye.to(vt.scale,{x:1.3,y:1.3,z:1.3,duration:.23,ease:"back.out(2)"}).to(vt.scale,{x:1,y:1,z:1,duration:.5,ease:"elastic.out(1,.5)"}),X.play(vt,a),t(Ge,Z.find(vt.userData.id))}function _i(vt){if(!vt.isPrimary||vt.button!==0){nt=null;return}nt={x:vt.clientX,y:vt.clientY,id:vt.pointerId}}function gs(vt){const $t=nt;if(nt=null,!$t||$t.id!==vt.pointerId||Math.hypot(vt.clientX-$t.x,vt.clientY-$t.y)>7)return;const kt=at.getBoundingClientRect();if(W.set((vt.clientX-kt.left)*2/kt.width-1,1-(vt.clientY-kt.top)*2/kt.height),H){if(I.playing)return;F.pick({x:(W.x+1)/2,y:(1-W.y)/2},!1);return}if(ot.setFromCamera(W,h),Tt){T.findBlessing(ot)&&t("trail-blessing");return}if(!u.enabled)return;const Ge=ot.intersectObjects([...Z.classic,...et.interactive],!0).find(vi=>!vi.object.isSprite&&vi.object.userData.pickable!==!1);if(!Ge)return;let ye=Ge.object;for(;!ye.userData.kind&&ye.parent;)ye=ye.parent;ot.far=Ge.distance;const Ne=ot.intersectObject(et.foliage,!1)[0];ot.far=1/0,!(Ne&&Ge.distance-Ne.distance>.4)&&ye.userData.kind&&fn(ye)}function wa(){nt=null}function uo(vt){if(!Tt||vt.pointerType!=="mouse")return;const{left:$t,top:kt,width:Ge,height:ye}=at.getBoundingClientRect();Rt.set((vt.clientX-$t)/Ge*2-1,1-(vt.clientY-kt)/ye*2),Ot=!0,mt.wantedYaw=Vt.clamp(Rt.x,-1,1)*-.32;const Ne=Vt.clamp(1-(vt.clientY-kt)/ye*2,-1,1);mt.wantedPitch=Ne*(Ne>0?.19:.15),mt.last=performance.now()}function fo(){Ot=!1,mt.last=Math.min(mt.last,performance.now()-1700)}at.addEventListener("pointerdown",_i),at.addEventListener("pointerup",gs),at.addEventListener("pointercancel",wa),at.addEventListener("pointermove",uo),at.addEventListener("pointerleave",fo);let li=0,Vs=0,Hs=performance.now();function _r(vt){devicePixelRatio!==it&&yt();const $t=Math.max(0,(vt-Hs)/1e3),kt=Math.min(.035,$t);if(Hs=vt,Mt==null||Mt(kt,vt),li+=kt,a&&(!H||tt.amount<.999)){const ye=Tt||!u.enabled&&!z?h.position:void 0;for(const Ne of St)Ne(kt,li,ye)}et.tick(a?li:0,h),u.enabled&&u.update(),f.enabled&&f.update(),y(a?li:0,Xt,ee,T==null?void 0:T.townMoon),(H||tt.amount>.003)&&(a&&(Vs+=Math.min(2,$t)),I.tick(Vs,$t,f.getAzimuthalAngle(),E/f.getDistance()),F.tick(Vs,$t,f.getAzimuthalAngle())),G.draw(c,D,h,d,tt.amount),Kt&&(Yt=requestAnimationFrame(_r))}function Ws(){Kt=!document.hidden,cancelAnimationFrame(Yt),Kt&&(Hs=performance.now(),Yt=requestAnimationFrame(_r))}document.addEventListener("visibilitychange",Ws),l.shadowMap.needsUpdate=!o,i==="stars"?(j(),ut("stars",!0)):U(),_r(Hs);const po=i!=="stars"&&((mo=window.requestIdleCallback)==null?void 0:mo.call(window,()=>{H||l.compileAsync(D,d).catch(()=>{})},{timeout:700}));return{intro:rt,chooseRoute:U,pauseJourney:Q,hangKeepsake:Ee,home:wt,mode:ut,act:re,replayStars:dt,cameraGesture:zt,stopPhotoSpace:Qt,starMusic:Pt,setCleanView:I.clean,setPhotos:F.setPhotos,setKeepsakes({classic:vt,stars:$t}){Z.setPosts(vt),F.setKeepsakes($t)},dispose(){L=!0,po&&window.cancelIdleCallback(po),O&&window.cancelIdleCallback(O),Mt=void 0,de();for(const kt of Lt.values())kt.kill();X.dispose(),K==null||K.kill(),Z.dispose(),F.dispose(),I.dispose(),G.dispose(),T==null||T.dispose(),cancelAnimationFrame(Yt),bt.disconnect(),u.dispose(),f.dispose(),document.removeEventListener("visibilitychange",Ws),at.removeEventListener("pointerdown",_i),at.removeEventListener("pointerup",gs),at.removeEventListener("pointercancel",wa),at.removeEventListener("pointermove",uo),at.removeEventListener("pointerleave",fo);const vt=new Set,$t=kt=>{var Ge;kt.geometry&&vt.add(kt.geometry),kt.material&&vt.add(kt.material),(Ge=kt.material)!=null&&Ge.userData.trailPaint&&vt.add(kt.material.userData.trailPaint)};c.traverse($t),D.traverse($t),vt.forEach(kt=>kt.dispose()),_.dispose(),p.dispose(),l.dispose(),at.remove()}}}export{ME as mountWorld};
