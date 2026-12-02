(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=1e3,t=1001,n=1002,r=1003,i=1004,a=1005,o=1006,s=1007,c=1008,l=1009,u=1010,d=1011,f=1012,p=1013,m=1014,h=1015,g=1016,_=1017,v=1018,y=1020,b=35902,x=35899,S=1021,C=1022,w=1023,T=1026,E=1027,D=1028,O=1029,k=1030,A=1031,ee=1033,j=33776,te=33777,M=33778,ne=33779,N=35840,re=35841,ie=35842,ae=35843,oe=36196,se=37492,ce=37496,le=37488,P=37489,ue=37490,de=37491,fe=37808,pe=37809,me=37810,he=37811,ge=37812,_e=37813,ve=37814,ye=37815,be=37816,xe=37817,Se=37818,Ce=37819,we=37820,Te=37821,Ee=36492,De=36494,Oe=36495,ke=36283,Ae=36284,je=36285,Me=36286,Ne=2300,Pe=2301,F=2302,Fe=2303,Ie=2400,Le=2401,I=2402,Re=3200,ze=`srgb`,Be=`srgb-linear`,Ve=`linear`,He=`srgb`,Ue=7680,We=35044,Ge=2e3;function Ke(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function qe(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Je(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function Ye(){let e=Je(`canvas`);return e.style.display=`block`,e}var Xe={};function Ze(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function Qe(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function $e(...e){e=Qe(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function et(...e){e=Qe(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function tt(...e){let t=e.join(` `);t in Xe||(Xe[t]=!0,$e(...e))}function nt(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var rt={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},it=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},at=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),ot=1234567,st=Math.PI/180,ct=180/Math.PI;function lt(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(at[e&255]+at[e>>8&255]+at[e>>16&255]+at[e>>24&255]+`-`+at[t&255]+at[t>>8&255]+`-`+at[t>>16&15|64]+at[t>>24&255]+`-`+at[n&63|128]+at[n>>8&255]+`-`+at[n>>16&255]+at[n>>24&255]+at[r&255]+at[r>>8&255]+at[r>>16&255]+at[r>>24&255]).toLowerCase()}function ut(e,t,n){return Math.max(t,Math.min(n,e))}function dt(e,t){return(e%t+t)%t}function ft(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)}function pt(e,t,n){return e===t?0:(n-e)/(t-e)}function mt(e,t,n){return(1-n)*e+n*t}function ht(e,t,n,r){return mt(e,t,1-Math.exp(-n*r))}function gt(e,t=1){return t-Math.abs(dt(e,t*2)-t)}function _t(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function vt(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function yt(e,t){return e+Math.floor(Math.random()*(t-e+1))}function bt(e,t){return e+Math.random()*(t-e)}function xt(e){return e*(.5-Math.random())}function St(e){e!==void 0&&(ot=e);let t=ot+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Ct(e){return e*st}function wt(e){return e*ct}function Tt(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function Et(e){return 2**Math.ceil(Math.log(e)/Math.LN2)}function Dt(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function Ot(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:$e(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}}function kt(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function At(e,t){if(t.constructor===Float32Array)return e;let n=kt(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function jt(e,t){if(t.constructor===Float32Array)return e;let n=kt(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var Mt={DEG2RAD:st,RAD2DEG:ct,generateUUID:lt,clamp:ut,euclideanModulo:dt,mapLinear:ft,inverseLerp:pt,lerp:mt,damp:ht,pingpong:gt,smoothstep:_t,smootherstep:vt,randInt:yt,randFloat:bt,randFloatSpread:xt,seededRandom:St,degToRad:Ct,radToDeg:wt,isPowerOfTwo:Tt,ceilPowerOfTwo:Et,floorPowerOfTwo:Dt,setQuaternionFromProperEuler:Ot,normalize:jt,denormalize:At},L=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Nt=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:$e(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ut(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},R=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ft.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ft.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Pt.copy(this).projectOnVector(e),this.sub(Pt)}reflect(e){return this.sub(Pt.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Pt=new R,Ft=new Nt,It=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return tt(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(Lt.makeScale(e,t)),this}rotate(e){return tt(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(Lt.makeRotation(-e)),this}translate(e,t){return tt(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(Lt.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Lt=new It,Rt=new It().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),zt=new It().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Bt(){let e={enabled:!0,workingColorSpace:Be,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=Ht(e.r),e.g=Ht(e.g),e.b=Ht(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=Ut(e.r),e.g=Ut(e.g),e.b=Ut(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?Ve:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[Be]:{primaries:t,whitePoint:r,transfer:Ve,toXYZ:Rt,fromXYZ:zt,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:ze},outputColorSpaceConfig:{drawingBufferColorSpace:ze}},[ze]:{primaries:t,whitePoint:r,transfer:He,toXYZ:Rt,fromXYZ:zt,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:ze}}}),e}var Vt=Bt();function Ht(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Ut(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var Wt,Gt=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Wt===void 0&&(Wt=Je(`canvas`)),Wt.width=e.width,Wt.height=e.height;let t=Wt.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=Wt}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=Je(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=Ht(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(Ht(t[e]/255)*255):t[e]=Ht(t[e]);return{data:t,width:e.width,height:e.height}}return $e(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Kt=0,qt=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Kt++}),this.uuid=lt(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(Jt(r[t].image)):e.push(Jt(r[t]))}else e=Jt(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function Jt(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?Gt.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:($e(`Texture: Unable to serialize Texture.`),{})}var Yt=0,Xt=new R,Zt=class r extends it{constructor(e=r.DEFAULT_IMAGE,n=r.DEFAULT_MAPPING,i=t,a=t,s=o,u=c,d=w,f=l,p=r.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Yt++}),this.uuid=lt(),this.name=``,this.source=new qt(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=s,this.minFilter=u,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=f,this.offset=new L(0,0),this.repeat=new L(1,1),this.center=new L(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new It,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Xt).x}get height(){return this.source.getSize(Xt).y}get depth(){return this.source.getSize(Xt).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){$e(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?$e(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(r){if(this.mapping!==300)return r;if(r.applyMatrix3(this.matrix),r.x<0||r.x>1)switch(this.wrapS){case e:r.x-=Math.floor(r.x);break;case t:r.x=r.x<0?0:1;break;case n:Math.abs(Math.floor(r.x)%2)===1?r.x=Math.ceil(r.x)-r.x:r.x-=Math.floor(r.x)}if(r.y<0||r.y>1)switch(this.wrapT){case e:r.y-=Math.floor(r.y);break;case t:r.y=r.y<0?0:1;break;case n:Math.abs(Math.floor(r.y)%2)===1?r.y=Math.ceil(r.y)-r.y:r.y-=Math.floor(r.y)}return this.flipY&&(r.y=1-r.y),r}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Zt.DEFAULT_IMAGE=null,Zt.DEFAULT_MAPPING=300,Zt.DEFAULT_ANISOTROPY=1;var Qt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this.w=ut(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this.w=ut(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},$t=class extends it{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:o,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Qt(0,0,e,t),this.scissorTest=!1,this.viewport=new Qt(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new Zt({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:o,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new qt(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},en=class extends $t{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},tn=class extends Zt{constructor(e=null,n=1,i=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},nn=class extends Zt{constructor(e=null,n=1,i=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},rn=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/an.setFromMatrixColumn(e,0).length(),i=1/an.setFromMatrixColumn(e,1).length(),a=1/an.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(sn,e,cn)}lookAt(e,t,n){let r=this.elements;return dn.subVectors(e,t),dn.lengthSq()===0&&(dn.z=1),dn.normalize(),ln.crossVectors(n,dn),ln.lengthSq()===0&&(Math.abs(n.z)===1?dn.x+=1e-4:dn.z+=1e-4,dn.normalize(),ln.crossVectors(n,dn)),ln.normalize(),un.crossVectors(dn,ln),r[0]=ln.x,r[4]=un.x,r[8]=dn.x,r[1]=ln.y,r[5]=un.y,r[9]=dn.y,r[2]=ln.z,r[6]=un.z,r[10]=dn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],ee=r[10],j=r[14],te=r[3],M=r[7],ne=r[11],N=r[15];return i[0]=a*x+o*T+s*k+c*te,i[4]=a*S+o*E+s*A+c*M,i[8]=a*C+o*D+s*ee+c*ne,i[12]=a*w+o*O+s*j+c*N,i[1]=l*x+u*T+d*k+f*te,i[5]=l*S+u*E+d*A+f*M,i[9]=l*C+u*D+d*ee+f*ne,i[13]=l*w+u*O+d*j+f*N,i[2]=p*x+m*T+h*k+g*te,i[6]=p*S+m*E+h*A+g*M,i[10]=p*C+m*D+h*ee+g*ne,i[14]=p*w+m*O+h*j+g*N,i[3]=_*x+v*T+y*k+b*te,i[7]=_*S+v*E+y*A+b*M,i[11]=_*C+v*D+y*ee+b*ne,i[15]=_*w+v*O+y*j+b*N,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=an.set(r[0],r[1],r[2]).length(),o=an.set(r[4],r[5],r[6]).length(),s=an.set(r[8],r[9],r[10]).length();i<0&&(a=-a),on.copy(this);let c=1/a,l=1/o,u=1/s;return on.elements[0]*=c,on.elements[1]*=c,on.elements[2]*=c,on.elements[4]*=l,on.elements[5]*=l,on.elements[6]*=l,on.elements[8]*=u,on.elements[9]*=u,on.elements[10]*=u,t.setFromRotationMatrix(on),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=Ge,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=Ge,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},an=new R,on=new rn,sn=new R(0,0,0),cn=new R(1,1,1),ln=new R,un=new R,dn=new R,fn=new rn,pn=new Nt,mn=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(ut(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-ut(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(ut(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-ut(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(ut(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-ut(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:$e(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return fn.makeRotationFromQuaternion(e),this.setFromRotationMatrix(fn,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return pn.setFromEuler(this),this.setFromQuaternion(pn,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};mn.DEFAULT_ORDER=`XYZ`;var hn=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},gn=0,_n=new R,vn=new Nt,yn=new rn,bn=new R,xn=new R,Sn=new R,Cn=new Nt,wn=new R(1,0,0),Tn=new R(0,1,0),En=new R(0,0,1),Dn={type:`added`},On={type:`removed`},kn={type:`childadded`,child:null},An={type:`childremoved`,child:null},jn=class e extends it{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:gn++}),this.uuid=lt(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new R,n=new mn,r=new Nt,i=new R(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new rn},normalMatrix:{value:new It}}),this.matrix=new rn,this.matrixWorld=new rn,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new hn,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return vn.setFromAxisAngle(e,t),this.quaternion.multiply(vn),this}rotateOnWorldAxis(e,t){return vn.setFromAxisAngle(e,t),this.quaternion.premultiply(vn),this}rotateX(e){return this.rotateOnAxis(wn,e)}rotateY(e){return this.rotateOnAxis(Tn,e)}rotateZ(e){return this.rotateOnAxis(En,e)}translateOnAxis(e,t){return _n.copy(e).applyQuaternion(this.quaternion),this.position.add(_n.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(wn,e)}translateY(e){return this.translateOnAxis(Tn,e)}translateZ(e){return this.translateOnAxis(En,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(yn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?bn.copy(e):bn.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),xn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?yn.lookAt(xn,bn,this.up):yn.lookAt(bn,xn,this.up),this.quaternion.setFromRotationMatrix(yn),r&&(yn.extractRotation(r.matrixWorld),vn.setFromRotationMatrix(yn),this.quaternion.premultiply(vn.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(et(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Dn),kn.child=e,this.dispatchEvent(kn),kn.child=null):et(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(On),An.child=e,this.dispatchEvent(An),An.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),yn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),yn.multiply(e.parent.matrixWorld)),e.applyMatrix4(yn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Dn),kn.child=e,this.dispatchEvent(kn),kn.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xn,e,Sn),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xn,Cn,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};jn.DEFAULT_UP=new R(0,1,0),jn.DEFAULT_MATRIX_AUTO_UPDATE=!0,jn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var z=class extends jn{constructor(){super(),this.isGroup=!0,this.type=`Group`}},Mn={type:`move`},Nn=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new z,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new z,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new z,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Mn)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new z;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Pn={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Fn={h:0,s:0,l:0},In={h:0,s:0,l:0};function Ln(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}var B=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ze){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Vt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Vt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Vt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Vt.workingColorSpace){if(e=dt(e,1),t=ut(t,0,1),n=ut(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=Ln(i,r,e+1/3),this.g=Ln(i,r,e),this.b=Ln(i,r,e-1/3)}return Vt.colorSpaceToWorking(this,r),this}setStyle(e,t=ze){function n(t){t!==void 0&&parseFloat(t)<1&&$e(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:$e(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);$e(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ze){let n=Pn[e.toLowerCase()];return n===void 0?$e(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ht(e.r),this.g=Ht(e.g),this.b=Ht(e.b),this}copyLinearToSRGB(e){return this.r=Ut(e.r),this.g=Ut(e.g),this.b=Ut(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ze){return Vt.workingToColorSpace(Rn.copy(this),e),Math.round(ut(Rn.r*255,0,255))*65536+Math.round(ut(Rn.g*255,0,255))*256+Math.round(ut(Rn.b*255,0,255))}getHexString(e=ze){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Vt.workingColorSpace){Vt.workingToColorSpace(Rn.copy(this),t);let n=Rn.r,r=Rn.g,i=Rn.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=Vt.workingColorSpace){return Vt.workingToColorSpace(Rn.copy(this),t),e.r=Rn.r,e.g=Rn.g,e.b=Rn.b,e}getStyle(e=ze){Vt.workingToColorSpace(Rn.copy(this),e);let t=Rn.r,n=Rn.g,r=Rn.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(Fn),this.setHSL(Fn.h+e,Fn.s+t,Fn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Fn),e.getHSL(In);let n=mt(Fn.h,In.h,t),r=mt(Fn.s,In.s,t),i=mt(Fn.l,In.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Rn=new B;B.NAMES=Pn;var zn=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new B(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Bn=class extends jn{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mn,this.environmentIntensity=1,this.environmentRotation=new mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Vn=new R,Hn=new R,Un=new R,Wn=new R,Gn=new R,Kn=new R,qn=new R,Jn=new R,Yn=new R,Xn=new R,Zn=new Qt,Qn=new Qt,$n=new Qt,er=class e{constructor(e=new R,t=new R,n=new R){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Vn.subVectors(e,t),r.cross(Vn);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Vn.subVectors(r,t),Hn.subVectors(n,t),Un.subVectors(e,t);let a=Vn.dot(Vn),o=Vn.dot(Hn),s=Vn.dot(Un),c=Hn.dot(Hn),l=Hn.dot(Un),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Wn)!==null&&Wn.x>=0&&Wn.y>=0&&Wn.x+Wn.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Wn)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Wn.x),s.addScaledVector(a,Wn.y),s.addScaledVector(o,Wn.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return Zn.setScalar(0),Qn.setScalar(0),$n.setScalar(0),Zn.fromBufferAttribute(e,t),Qn.fromBufferAttribute(e,n),$n.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Zn,i.x),a.addScaledVector(Qn,i.y),a.addScaledVector($n,i.z),a}static isFrontFacing(e,t,n,r){return Vn.subVectors(n,t),Hn.subVectors(e,t),Vn.cross(Hn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Vn.subVectors(this.c,this.b),Hn.subVectors(this.a,this.b),Vn.cross(Hn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Gn.subVectors(r,n),Kn.subVectors(i,n),Jn.subVectors(e,n);let s=Gn.dot(Jn),c=Kn.dot(Jn);if(s<=0&&c<=0)return t.copy(n);Yn.subVectors(e,r);let l=Gn.dot(Yn),u=Kn.dot(Yn);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(Gn,a);Xn.subVectors(e,i);let f=Gn.dot(Xn),p=Kn.dot(Xn);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Kn,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return qn.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(qn,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Gn,a).addScaledVector(Kn,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},tr=class{constructor(e=new R(1/0,1/0,1/0),t=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(rr.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(rr.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=rr.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,rr):rr.fromBufferAttribute(r,t),rr.applyMatrix4(e.matrixWorld),this.expandByPoint(rr);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),ir.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),ir.copy(e.boundingBox)),ir.applyMatrix4(e.matrixWorld),this.union(ir)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,rr),rr.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(dr),fr.subVectors(this.max,dr),ar.subVectors(e.a,dr),or.subVectors(e.b,dr),sr.subVectors(e.c,dr),cr.subVectors(or,ar),lr.subVectors(sr,or),ur.subVectors(ar,sr);let t=[0,-cr.z,cr.y,0,-lr.z,lr.y,0,-ur.z,ur.y,cr.z,0,-cr.x,lr.z,0,-lr.x,ur.z,0,-ur.x,-cr.y,cr.x,0,-lr.y,lr.x,0,-ur.y,ur.x,0];return!hr(t,ar,or,sr,fr)||(t=[1,0,0,0,1,0,0,0,1],!hr(t,ar,or,sr,fr))?!1:(pr.crossVectors(cr,lr),t=[pr.x,pr.y,pr.z],hr(t,ar,or,sr,fr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,rr).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(rr).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(nr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),nr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),nr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),nr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),nr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),nr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),nr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),nr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(nr)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},nr=[new R,new R,new R,new R,new R,new R,new R,new R],rr=new R,ir=new tr,ar=new R,or=new R,sr=new R,cr=new R,lr=new R,ur=new R,dr=new R,fr=new R,pr=new R,mr=new R;function hr(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){mr.fromArray(e,a);let o=i.x*Math.abs(mr.x)+i.y*Math.abs(mr.y)+i.z*Math.abs(mr.z),s=t.dot(mr),c=n.dot(mr),l=r.dot(mr);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var gr=new R,_r=new L,vr=0,yr=class extends it{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:vr++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=We,this.updateRanges=[],this.gpuType=h,this.version=0,this._normalizationScale=e===void 0?void 0:kt(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)_r.fromBufferAttribute(this,t),_r.applyMatrix3(e),this.setXY(t,_r.x,_r.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)gr.fromBufferAttribute(this,t),gr.applyMatrix3(e),this.setXYZ(t,gr.x,gr.y,gr.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)gr.fromBufferAttribute(this,t),gr.applyMatrix4(e),this.setXYZ(t,gr.x,gr.y,gr.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)gr.fromBufferAttribute(this,t),gr.applyNormalMatrix(e),this.setXYZ(t,gr.x,gr.y,gr.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)gr.fromBufferAttribute(this,t),gr.transformDirection(e),this.setXYZ(t,gr.x,gr.y,gr.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?At(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?jt(e,this.array):Math.round(e*t)}},br=class extends yr{constructor(e,t,n){super(new Uint16Array(e),t,n)}},xr=class extends yr{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Sr=class extends yr{constructor(e,t,n){super(new Float32Array(e),t,n)}},Cr=new tr,wr=new R,Tr=new R,Er=class{constructor(e=new R,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?Cr.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;wr.subVectors(e,this.center);let t=wr.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(wr,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Tr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(wr.copy(e.center).add(Tr)),this.expandByPoint(wr.copy(e.center).sub(Tr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Dr=0,Or=new rn,kr=new jn,Ar=new R,jr=new tr,Mr=new tr,Nr=new R,Pr=class e extends it{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Dr++}),this.uuid=lt(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(Ke(e)?xr:br)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new It().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Or.makeRotationFromQuaternion(e),this.applyMatrix4(Or),this}rotateX(e){return Or.makeRotationX(e),this.applyMatrix4(Or),this}rotateY(e){return Or.makeRotationY(e),this.applyMatrix4(Or),this}rotateZ(e){return Or.makeRotationZ(e),this.applyMatrix4(Or),this}translate(e,t,n){return Or.makeTranslation(e,t,n),this.applyMatrix4(Or),this}scale(e,t,n){return Or.makeScale(e,t,n),this.applyMatrix4(Or),this}lookAt(e){return kr.lookAt(e),kr.updateMatrix(),this.applyMatrix4(kr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ar).negate(),this.translate(Ar.x,Ar.y,Ar.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new Sr(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&$e(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new tr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)et(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];jr.setFromBufferAttribute(n),this.morphTargetsRelative?(Nr.addVectors(this.boundingBox.min,jr.min),this.boundingBox.expandByPoint(Nr),Nr.addVectors(this.boundingBox.max,jr.max),this.boundingBox.expandByPoint(Nr)):(this.boundingBox.expandByPoint(jr.min),this.boundingBox.expandByPoint(jr.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&et(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Er);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)et(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new R,1/0);else if(e){let n=this.boundingSphere.center;if(jr.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Mr.setFromBufferAttribute(n),this.morphTargetsRelative?(Nr.addVectors(jr.min,Mr.min),jr.expandByPoint(Nr),Nr.addVectors(jr.max,Mr.max),jr.expandByPoint(Nr)):(jr.expandByPoint(Mr.min),jr.expandByPoint(Mr.max))}jr.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)Nr.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(Nr));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)Nr.fromBufferAttribute(a,t),o&&(Ar.fromBufferAttribute(e,t),Nr.add(Ar)),r=Math.max(r,n.distanceToSquared(Nr))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&et(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){et(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new yr(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new R,s[e]=new R;let l=new R,u=new R,d=new R,f=new L,p=new L,m=new L,h=new R,g=new R;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new R,b=new R,x=new R,S=new R;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new yr(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new R,i=new R,a=new R,o=new R,s=new R,c=new R,l=new R,u=new R;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Nr.fromBufferAttribute(e,t),Nr.normalize(),e.setXYZ(t,Nr.x,Nr.y,Nr.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new yr(a,r,i)}if(this.index===null)return $e(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=i[e],o=t(a,r);n.setAttribute(e,o)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=o[e],a=t(n,r);i.push(a)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},Fr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=We,this.updateRanges=[],this.version=0,this.uuid=lt()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Ir(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Ir(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Ir(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=lt()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var Lr=new R,Rr=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:kt(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Lr.fromBufferAttribute(this,t),Lr.applyMatrix4(e),this.setXYZ(t,Lr.x,Lr.y,Lr.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Lr.fromBufferAttribute(this,t),Lr.applyNormalMatrix(e),this.setXYZ(t,Lr.x,Lr.y,Lr.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Lr.fromBufferAttribute(this,t),Lr.transformDirection(e),this.setXYZ(t,Lr.x,Lr.y,Lr.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){Ze(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new yr(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ze(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?At(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?jt(e,this.data.array):Math.round(e*t)}},zr=new R,Br=new R,Vr=new It,Hr=class{constructor(e=new R(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=zr.subVectors(n,t).cross(Br.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(zr),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Vr.getNormalMatrix(e),r=this.coplanarPoint(zr).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Ur=0,Wr=class extends it{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ur++}),this.uuid=lt(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new B(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ue,this.stencilZFail=Ue,this.stencilZPass=Ue,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){$e(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?$e(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new B().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new Hr().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new L().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new L().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},Gr=class extends Wr{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new B(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Kr,qr=new R,Jr=new R,Yr=new R,Xr=new L,Zr=new L,Qr=new rn,$r=new R,ei=new R,ti=new R,ni=new L,ri=new L,ii=new L,ai=class extends jn{constructor(e=new Gr){if(super(),this.isSprite=!0,this.type=`Sprite`,Kr===void 0){Kr=new Pr;let e=new Fr(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);Kr.setIndex([0,1,2,0,2,3]),Kr.setAttribute(`position`,new Rr(e,3,0,!1)),Kr.setAttribute(`uv`,new Rr(e,2,3,!1))}this.geometry=Kr,this.material=e,this.center=new L(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&et(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),Jr.setFromMatrixScale(this.matrixWorld),Qr.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Yr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Jr.multiplyScalar(-Yr.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;oi($r.set(-.5,-.5,0),Yr,a,Jr,r,i),oi(ei.set(.5,-.5,0),Yr,a,Jr,r,i),oi(ti.set(.5,.5,0),Yr,a,Jr,r,i),ni.set(0,0),ri.set(1,0),ii.set(1,1);let o=e.ray.intersectTriangle($r,ei,ti,!1,qr);if(o===null&&(oi(ei.set(-.5,.5,0),Yr,a,Jr,r,i),ri.set(0,1),o=e.ray.intersectTriangle($r,ti,ei,!1,qr),o===null))return;let s=e.ray.origin.distanceTo(qr);s<e.near||s>e.far||t.push({distance:s,point:qr.clone(),uv:er.getInterpolation(qr,$r,ei,ti,ni,ri,ii,new L),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function oi(e,t,n,r,i,a){Xr.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?Zr.copy(Xr):(Zr.x=a*Xr.x-i*Xr.y,Zr.y=i*Xr.x+a*Xr.y),e.copy(t),e.x+=Zr.x,e.y+=Zr.y,e.applyMatrix4(Qr)}var si=new R,ci=new R,li=new R,ui=new R,di=class{constructor(e=new R,t=new R(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,si)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=si.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(si.copy(this.origin).addScaledVector(this.direction,t),si.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){ci.copy(e).add(t).multiplyScalar(.5),li.copy(t).sub(e).normalize(),ui.copy(this.origin).sub(ci);let i=e.distanceTo(t)*.5,a=-this.direction.dot(li),o=ui.dot(this.direction),s=-ui.dot(li),c=ui.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(ci).addScaledVector(li,d),f}intersectSphere(e,t){if(e.radius<0)return null;si.subVectors(e.center,this.origin);let n=si.dot(this.direction),r=si.dot(si)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,si)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,ee,j,te;if(y>=b&&y>=x?(w=s,D=u,A=p,te=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,ee=_,j=v):(S=l,C=c,T=f,E=d,O=h,k=m,ee=v,j=_)):b>=x?(w=c,D=d,A=m,te=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,ee=v,j=g):(S=s,C=l,T=u,E=f,O=p,k=h,ee=g,j=v)):(w=l,D=f,A=h,te=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,ee=g,j=_):(S=c,C=s,T=d,E=u,O=m,k=p,ee=_,j=g)),w===0)return null;let M=S/w,ne=C/w,N=1/w,re=T-M*D,ie=E-ne*D,ae=O-M*A,oe=k-ne*A,se=ee-M*te,ce=j-ne*te,le=se*oe-ce*ae,P=re*ce-ie*se,ue=ae*ie-oe*re;if(r){if(le<0||P<0||ue<0)return null}else if((le<0||P<0||ue<0)&&(le>0||P>0||ue>0))return null;let de=le+P+ue;if(de===0)return null;let fe=N*(le*D+P*A+ue*te);return(de>0?fe<0:fe>0)?null:this.at(fe/de,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},fi=class extends Wr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new B(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},pi=new rn,mi=new di,hi=new Er,gi=new R,_i=new R,vi=new R,yi=new R,bi=new R,xi=new R,Si=new R,Ci=new R,wi=class extends jn{constructor(e=new Pr,t=new fi){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){xi.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(bi.fromBufferAttribute(s,e),a?xi.addScaledVector(bi,r):xi.addScaledVector(bi.sub(t),r))}t.add(xi)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),hi.copy(n.boundingSphere),hi.applyMatrix4(i),mi.copy(e.ray).recast(e.near),hi.containsPoint(mi.origin)===!1&&(mi.intersectSphere(hi,gi)===null||mi.origin.distanceToSquared(gi)>(e.far-e.near)**2)||(pi.copy(i).invert(),mi.copy(e.ray).applyMatrix4(pi),(n.boundingBox===null||mi.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,mi)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=Ei(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=Ei(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=Ei(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=Ei(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function Ti(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;Ci.copy(s),Ci.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(Ci);return l<n.near||l>n.far?null:{distance:l,point:Ci.clone(),object:e}}function Ei(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,_i),e.getVertexPosition(c,vi),e.getVertexPosition(l,yi);let u=Ti(e,t,n,r,_i,vi,yi,Si);if(u){let e=new R;er.getBarycoord(Si,_i,vi,yi,e),i&&(u.uv=er.getInterpolatedAttribute(i,s,c,l,e,new L)),a&&(u.uv1=er.getInterpolatedAttribute(a,s,c,l,e,new L)),o&&(u.normal=er.getInterpolatedAttribute(o,s,c,l,e,new R),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new R,materialIndex:0};er.getNormal(_i,vi,yi,t.normal),u.face=t,u.barycoord=e}return u}var Di=class extends Zt{constructor(e=null,t=1,n=1,i,a,o,s,c,l=r,u=r,d,f){super(null,o,s,c,l,u,i,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Oi=class extends yr{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ki=new rn,Ai=new rn,ji=[],Mi=new tr,Ni=new rn,Pi=new wi,Fi=new Er,Ii=class extends wi{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Oi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,Ni)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new tr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ki),Mi.copy(e.boundingBox).applyMatrix4(ki),this.boundingBox.union(Mi)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Er),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ki),Fi.copy(e.boundingSphere).applyMatrix4(ki),this.boundingSphere.union(Fi)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Pi.geometry=this.geometry,Pi.material=this.material,Pi.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Fi.copy(this.boundingSphere),Fi.applyMatrix4(n),e.ray.intersectsSphere(Fi)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,ki),Ai.multiplyMatrices(n,ki),Pi.matrixWorld=Ai,Pi.raycast(e,ji);for(let e=0,n=ji.length;e<n;e++){let n=ji[e];n.instanceId=i,n.object=this,t.push(n)}ji.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Oi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Di(new Float32Array(r*this.count),r,this.count,D,h));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Li=new Er,Ri=new L(.5,.5),zi=new R,Bi=class{constructor(e=new Hr,t=new Hr,n=new Hr,r=new Hr,i=new Hr,a=new Hr){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ge,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Li.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Li.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Li)}intersectsSprite(e){return Li.center.set(0,0,0),Li.radius=.7071067811865476+Ri.distanceTo(e.center),Li.applyMatrix4(e.matrixWorld),this.intersectsSphere(Li)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(zi.x=r.normal.x>0?e.max.x:e.min.x,zi.y=r.normal.y>0?e.max.y:e.min.y,zi.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(zi)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Vi=new rn,Hi=class e{constructor(){this.coordinateSystem=Ge,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];Vi.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new Bi),n[e].setFromProjectionMatrix(Vi,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Bi),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},Ui=class extends Wr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new B(16777215),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Wi=new R,Gi=new R,Ki=new rn,qi=new di,Ji=new Er,Yi=new R,Xi=new R,Zi=class extends jn{constructor(e=new Pr,t=new Ui){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)Wi.fromBufferAttribute(t,e-1),Gi.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=Wi.distanceTo(Gi);e.setAttribute(`lineDistance`,new Sr(n,1))}else $e(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ji.copy(n.boundingSphere),Ji.applyMatrix4(r),Ji.radius+=i,e.ray.intersectsSphere(Ji)===!1)return;Ki.copy(r).invert(),qi.copy(e.ray).applyMatrix4(Ki);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=Qi(this,e,qi,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=Qi(this,e,qi,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=Qi(this,e,qi,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=Qi(this,e,qi,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function Qi(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(Wi.fromBufferAttribute(s,i),Gi.fromBufferAttribute(s,a),n.distanceSqToSegment(Wi,Gi,Yi,Xi)>r)return;Yi.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(Yi);if(!(c<t.near||c>t.far))return{distance:c,point:Xi.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var $i=class extends Wr{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new B(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ea=new rn,ta=new di,na=new Er,ra=new R,ia=class extends jn{constructor(e=new Pr,t=new $i){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),na.copy(n.boundingSphere),na.applyMatrix4(r),na.radius+=i,e.ray.intersectsSphere(na)===!1)return;ea.copy(r).invert(),ta.copy(e.ray).applyMatrix4(ea);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);ra.fromBufferAttribute(l,n),aa(ra,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)ra.fromBufferAttribute(l,a),aa(ra,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function aa(e,t,n,r,i,a,o){let s=ta.distanceSqToPoint(e);if(s<n){let n=new R;ta.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var oa=class extends Zt{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},sa=class extends Zt{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ca=class extends Zt{constructor(e,t,n=m,i,a,o,s=r,c=r,l,u=T,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},i,a,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new qt(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},la=class extends ca{constructor(e,t=m,n=301,i,a,o=r,s=r,c,l=T){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,i,a,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ua=class extends Zt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},da=class e extends Pr{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new Sr(c,3)),this.setAttribute(`normal`,new Sr(l,3)),this.setAttribute(`uv`,new Sr(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new R;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},fa=class e extends Pr{constructor(e=1,t=1,n=4,r=8,i=1){super(),this.type=`CapsuleGeometry`,this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:i},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),i=Math.max(1,Math.floor(i));let a=[],o=[],s=[],c=[],l=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+i,m=r+1,h=new R,g=new R;for(let _=0;_<=p;_++){let v=0,y=0,b=0,x=0;if(_<=n){let t=_/n,r=t*Math.PI/2;y=-l-e*Math.cos(r),b=e*Math.sin(r),x=-e*Math.cos(r),v=t*u}else if(_<=n+i){let r=(_-n)/i;y=-l+r*t,b=e,x=0,v=u+r*d}else{let t=(_-n-i)/n,r=t*Math.PI/2;y=l+e*Math.sin(r),b=e*Math.cos(r),x=e*Math.sin(r),v=u+d+t*u}let S=Math.max(0,Math.min(1,v/f)),C=0;_===0?C=.5/r:_===p&&(C=-.5/r);for(let e=0;e<=r;e++){let t=e/r,n=t*Math.PI*2,i=Math.sin(n),a=Math.cos(n);g.x=-b*a,g.y=y,g.z=b*i,o.push(g.x,g.y,g.z),h.set(-b*a,x,b*i),h.normalize(),s.push(h.x,h.y,h.z),c.push(t+C,S)}if(_>0){let e=(_-1)*m;for(let t=0;t<r;t++){let n=e+t,r=e+t+1,i=_*m+t,o=_*m+t+1;a.push(n,r,i),a.push(r,o,i)}}}this.setIndex(a),this.setAttribute(`position`,new Sr(o,3)),this.setAttribute(`normal`,new Sr(s,3)),this.setAttribute(`uv`,new Sr(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},pa=class e extends Pr{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new R,l=new L;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new Sr(a,3)),this.setAttribute(`normal`,new Sr(o,3)),this.setAttribute(`uv`,new Sr(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ma=class e extends Pr{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new Sr(u,3)),this.setAttribute(`normal`,new Sr(d,3)),this.setAttribute(`uv`,new Sr(f,2));function _(){let a=new R,_=new R,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new L,m=new R,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ha=class e extends ma{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ga=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){$e(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new L:new R);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new R,r=[],i=[],a=[],o=new R,s=new rn;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new R)}i[0]=new R,a[0]=new R;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(ut(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(ut(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},_a=class extends ga{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new L){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},va=class extends _a{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function ya(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var ba=new R,xa=new R,Sa=new ya,Ca=new ya,wa=new ya,Ta=class extends ga{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new R){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1);let c,l;this.closed||o>0?c=r[(o-1)%i]:(xa.subVectors(r[0],r[1]).add(r[0]),c=xa);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(ba.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=ba),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),Sa.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),Ca.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),wa.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(Sa.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),Ca.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),wa.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(Sa.calc(s),Ca.calc(s),wa.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new R().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Ea(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function Da(e,t){let n=1-e;return n*n*t}function Oa(e,t){return 2*(1-e)*e*t}function ka(e,t){return e*e*t}function Aa(e,t,n,r){return Da(e,t)+Oa(e,n)+ka(e,r)}function ja(e,t){let n=1-e;return n*n*n*t}function Ma(e,t){let n=1-e;return 3*n*n*e*t}function Na(e,t){return 3*(1-e)*e*e*t}function Pa(e,t){return e*e*e*t}function Fa(e,t,n,r,i){return ja(e,t)+Ma(e,n)+Na(e,r)+Pa(e,i)}var Ia=class extends ga{constructor(e=new L,t=new L,n=new L,r=new L){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new L){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(Fa(e,r.x,i.x,a.x,o.x),Fa(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},La=class extends ga{constructor(e=new R,t=new R,n=new R,r=new R){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new R){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(Fa(e,r.x,i.x,a.x,o.x),Fa(e,r.y,i.y,a.y,o.y),Fa(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ra=class extends ga{constructor(e=new L,t=new L){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new L){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},za=class extends ga{constructor(e=new R,t=new R){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new R){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new R){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ba=class extends ga{constructor(e=new L,t=new L,n=new L){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new L){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(Aa(e,r.x,i.x,a.x),Aa(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Va=class extends ga{constructor(e=new R,t=new R,n=new R){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new R){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(Aa(e,r.x,i.x,a.x),Aa(e,r.y,i.y,a.y),Aa(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ha=class extends ga{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new L){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(Ea(o,s.x,c.x,l.x,u.x),Ea(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new L().fromArray(n))}return this}},Ua=Object.freeze({__proto__:null,ArcCurve:va,CatmullRomCurve3:Ta,CubicBezierCurve:Ia,CubicBezierCurve3:La,EllipseCurve:_a,LineCurve:Ra,LineCurve3:za,QuadraticBezierCurve:Ba,QuadraticBezierCurve3:Va,SplineCurve:Ha}),Wa=class extends ga{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new Ua[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new Ua[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},Ga=class extends Wa{constructor(e){super(),this.type=`Path`,this.currentPoint=new L,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ra(this.currentPoint.clone(),new L(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new Ba(this.currentPoint.clone(),new L(e,t),new L(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new Ia(this.currentPoint.clone(),new L(e,t),new L(n,r),new L(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new Ha([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new _a(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ka=class extends Ga{constructor(e){super(e),this.uuid=lt(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new Ga().fromJSON(n))}return this}};function qa(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=Ja(e,0,i,n,!0),o=[];if(!a||a.next===a.prev)return o;let s,c,l;if(r&&(a=to(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return Xa(a,o,n,s,c,l,0),o}function Ja(e,t,n,r,i){let a;if(i===Eo(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=Co(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=Co(i/r|0,e[i],e[i+1],a);return a&&ho(a,a.next)&&(wo(a),a=a.next),a}function Ya(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(ho(n,n.next)||mo(n.prev,n,n.next)===0)){if(wo(n),n=t=n.prev,n===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function Xa(e,t,n,r,i,a,o){if(!e)return;!o&&a&&oo(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?Qa(e,r,i,a):Za(e))t.push(c.i,e.i,l.i),wo(e),e=l.next,s=l.next;else if(e=l,e===s){o?o===1?(e=$a(Ya(e),t),Xa(e,t,n,r,i,a,2)):o===2&&eo(e,t,n,r,i,a):Xa(Ya(e),t,n,r,i,a,1);break}}}function Za(e){let t=e.prev,n=e,r=e.next;if(mo(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&fo(i,s,a,c,o,l,m.x,m.y)&&mo(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Qa(e,t,n,r){let i=e.prev,a=e,o=e.next;if(mo(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=co(p,m,t,n,r),v=co(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&fo(s,u,c,d,l,f,y.x,y.y)&&mo(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&fo(s,u,c,d,l,f,b.x,b.y)&&mo(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&fo(s,u,c,d,l,f,y.x,y.y)&&mo(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&fo(s,u,c,d,l,f,b.x,b.y)&&mo(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function $a(e,t){let n=e;do{let r=n.prev,i=n.next.next;!ho(r,i)&&go(r,n,n.next,i)&&bo(r,i)&&bo(i,r)&&(t.push(r.i,n.i,i.i),wo(n),wo(n.next),n=e=i),n=n.next}while(n!==e);return Ya(n)}function eo(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&po(o,e)){let s=So(o,e);o=Ya(o,o.next),s=Ya(s,s.next),Xa(o,t,n,r,i,a,0),Xa(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function to(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=Ja(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(lo(o))}i.sort(no);for(let e=0;e<i.length;e++)n=ro(i[e],n);return n}function no(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y,n===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x))),n}function ro(e,t){let n=io(e,t);if(!n)return t;let r=So(n,e);return Ya(r,r.next),Ya(n,n.next)}function io(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(ho(e,n))return n;do{if(ho(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&uo(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);bo(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&ao(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function ao(e,t){return mo(e.prev,e,t.prev)<0&&mo(t.next,e,e.next)<0}function oo(e,t,n,r){let i=e;do i.z===0&&(i.z=co(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,so(i)}function so(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ,o);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function co(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function lo(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function uo(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function fo(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&uo(e,t,n,r,i,a,o,s)}function po(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!yo(e,t)&&(bo(e,t)&&bo(t,e)&&xo(e,t)&&(mo(e.prev,e,t.prev)||mo(e,t.prev,t))||ho(e,t)&&mo(e.prev,e,e.next)>0&&mo(t.prev,t,t.next)>0)}function mo(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function ho(e,t){return e.x===t.x&&e.y===t.y}function go(e,t,n,r){let i=vo(mo(e,t,n)),a=vo(mo(e,t,r)),o=vo(mo(n,r,e)),s=vo(mo(n,r,t));return!!(i!==a&&o!==s||i===0&&_o(e,n,t)||a===0&&_o(e,r,t)||o===0&&_o(n,e,r)||s===0&&_o(n,t,r))}function _o(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function vo(e){return e>0?1:e<0?-1:0}function yo(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&go(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function bo(e,t){return mo(e.prev,e,e.next)<0?mo(e,t,e.next)>=0&&mo(e,e.prev,t)>=0:mo(e,t,e.prev)<0||mo(e,e.next,t)<0}function xo(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function So(e,t){let n=To(e.i,e.x,e.y),r=To(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function Co(e,t,n,r){let i=To(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function wo(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function To(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Eo(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var Do=class{static triangulate(e,t,n=2){return qa(e,t,n)}},Oo=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];ko(e),Ao(n,e);let a=e.length;t.forEach(ko);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,Ao(n,t[e]);let o=Do.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function ko(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function Ao(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var jo=class e extends Pr{constructor(e=new Ka([new L(.5,.5),new L(-.5,.5),new L(-.5,-.5),new L(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++){let n=e[t];a(n)}this.setAttribute(`position`,new Sr(r,3)),this.setAttribute(`uv`,new Sr(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?Mo:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new R,b=new R,x=new R}l||(p=0,u=0,d=0,f=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;if(!Oo.isClockWise(C)){C=C.reverse();for(let e=0,t=w.length;e<t;e++){let t=w[e];Oo.isClockWise(t)&&(w[e]=t.reverse())}}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||et(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new L(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new L(r/a,i/a)}let ee=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),ee[e]=A(D[e],D[n],D[r]);let j=[],te,M=ee.concat();for(let e=0,t=E;e<t;e++){let t=w[e];te=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),te[e]=A(t[e],t[r],t[i]);j.push(te),M=M.concat(te)}let ne;if(p===0)ne=Oo.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],ee[t],a);se(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];te=j[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],te[e],a);se(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}ne=Oo.triangulateShape(e,t)}let N=ne.length,re=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],M[e],re):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),se(x.x,x.y,x.z)):se(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],M[t],re):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),se(x.x,x.y,x.z)):se(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],ee[e],r);se(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];te=j[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],te[e],r);_?se(i.x,i.y+g[s-1].y,g[s-1].x+n):se(i.x,i.y,c+n)}}}ie(),ae();function ie(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<N;e++){let n=ne[e];ce(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<N;e++){let n=ne[e];ce(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<N;e++){let t=ne[e];ce(t[2],t[1],t[0])}for(let e=0;e<N;e++){let t=ne[e];ce(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)}function ae(){let e=r.length/3,t=0;oe(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];oe(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}function oe(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);le(t+r+n,t+i+n,t+i+a,t+r+a)}}}function se(e,t,n){a.push(e),a.push(t),a.push(n)}function ce(e,t,i){P(e),P(t),P(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);ue(o[0]),ue(o[1]),ue(o[2])}function le(e,t,i,a){P(e),P(t),P(a),P(t),P(i),P(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);ue(s[0]),ue(s[1]),ue(s[3]),ue(s[1]),ue(s[2]),ue(s[3])}function P(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function ue(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return No(t,n,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Ua[i.type]().fromJSON(i)),new e(r,t.options)}},Mo={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new L(a,o),new L(s,c),new L(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new L(o,1-c),new L(l,1-d),new L(f,1-m),new L(h,1-_)]:[new L(s,1-c),new L(u,1-d),new L(p,1-m),new L(g,1-_)]}};function No(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}var Po=class e extends Pr{constructor(e=[new L(0,-.5),new L(.5,0),new L(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=ut(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new R,d=new L,f=new R,p=new R,m=new R,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=g*1,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=g*1,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r,o=r+e.length,s=r+e.length+1,c=r+1;i.push(a,o,c),i.push(s,c,o)}this.setIndex(i),this.setAttribute(`position`,new Sr(a,3)),this.setAttribute(`uv`,new Sr(o,2)),this.setAttribute(`normal`,new Sr(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},Fo=class e extends Pr{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new Sr(p,3)),this.setAttribute(`normal`,new Sr(m,3)),this.setAttribute(`uv`,new Sr(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},Io=class e extends Pr{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new R,p=new L;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new Sr(s,3)),this.setAttribute(`normal`,new Sr(c,3)),this.setAttribute(`uv`,new Sr(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Lo=class e extends Pr{constructor(e=new Ka([new L(0,.5),new L(-.5,-.5),new L(.5,-.5)]),t=12){super(),this.type=`ShapeGeometry`,this.parameters={shapes:e,curveSegments:t};let n=[],r=[],i=[],a=[],o=0,s=0;if(Array.isArray(e)===!1)c(e);else for(let t=0;t<e.length;t++)c(e[t]),this.addGroup(o,s,t),o+=s,s=0;this.setIndex(n),this.setAttribute(`position`,new Sr(r,3)),this.setAttribute(`normal`,new Sr(i,3)),this.setAttribute(`uv`,new Sr(a,2));function c(e){let o=r.length/3,c=e.extractPoints(t),l=c.shape,u=c.holes;Oo.isClockWise(l)===!1&&(l=l.reverse());for(let e=0,t=u.length;e<t;e++){let t=u[e];Oo.isClockWise(t)===!0&&(u[e]=t.reverse())}let d=Oo.triangulateShape(l,u);for(let e=0,t=u.length;e<t;e++){let t=u[e];l=l.concat(t)}for(let e=0,t=l.length;e<t;e++){let t=l[e];r.push(t.x,t.y,0),i.push(0,0,1),a.push(t.x,t.y)}for(let e=0,t=d.length;e<t;e++){let t=d[e],r=t[0]+o,i=t[1]+o,a=t[2]+o;n.push(r,i,a),s+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Ro(t,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}return new e(r,t.curveSegments)}};function Ro(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,r=e.length;n<r;n++){let r=e[n];t.shapes.push(r.uuid)}else t.shapes.push(e.uuid);return t}var zo=class e extends Pr{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new R,d=new R,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new Sr(p,3)),this.setAttribute(`normal`,new Sr(m,3)),this.setAttribute(`uv`,new Sr(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Bo=class e extends Pr{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new R,f=new R,p=new R;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new Sr(c,3)),this.setAttribute(`normal`,new Sr(l,3)),this.setAttribute(`uv`,new Sr(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},Vo=class e extends Pr{constructor(e=new Va(new R(-1,-1,0),new R(-1,1,0),new R(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new R,s=new R,c=new L,l=new R,u=[],d=[],f=[],p=[];m(),this.setIndex(p),this.setAttribute(`position`,new Sr(u,3)),this.setAttribute(`normal`,new Sr(d,3)),this.setAttribute(`uv`,new Sr(f,2));function m(){for(let e=0;e<t;e++)h(e);h(i===!1?t:0),_(),g()}function h(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}function g(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}function _(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new Ua[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Ho(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(Wo(i))i.isRenderTargetTexture?($e(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(Wo(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function Uo(e){let t={};for(let n=0;n<e.length;n++){let r=Ho(e[n]);for(let e in r)t[e]=r[e]}return t}function Wo(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function Go(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function Ko(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Vt.workingColorSpace}var qo={clone:Ho,merge:Uo},Jo=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Yo=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Xo=class extends Wr{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Jo,this.fragmentShader=Yo,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ho(e.uniforms),this.uniformsGroups=Go(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new B().setHex(r.value);break;case`v2`:this.uniforms[n].value=new L().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new R().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new Qt().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new It().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new rn().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Zo=class extends Xo{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},Qo=class extends Wr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new B(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new B(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new L(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},$o=class extends Qo{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new L(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ut(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new B(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new B(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new B(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return tt(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){tt(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},es=class extends Wr{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new B(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new B(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new L(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ts=class extends Wr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=Re,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ns=class extends Wr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function rs(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function is(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var as=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];validate_interval:{seek:{let a;linear_scan:{forward_scan:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break forward_scan;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break seek}a=t.length;break linear_scan}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break seek}a=n,n=0;break linear_scan}break validate_interval}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},os=class extends as{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ie,endingEnd:Ie}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Le:i=e,o=2*t-n;break;case I:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case Le:a=e,s=2*n-t;break;case I:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},ss=class extends as{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},cs=class extends as{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},ls=class extends as{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=fs(n,t,g,y,r);i[p]=us(x,o,_,b,m)}return i}};function us(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function ds(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function fs(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=us(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=ds(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var ps=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=rs(t,this.TimeBufferType),this.values=rs(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:rs(e.times,Array),values:rs(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),is(e.settings)&&(n.settings={inTangents:rs(e.settings.inTangents,Array),outTangents:rs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new cs(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ss(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new os(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ls(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ne:t=this.InterpolantFactoryMethodDiscrete;break;case Pe:t=this.InterpolantFactoryMethodLinear;break;case F:t=this.InterpolantFactoryMethodSmooth;break;case Fe:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return $e(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ne;case this.InterpolantFactoryMethodLinear:return Pe;case this.InterpolantFactoryMethodSmooth:return F;case this.InterpolantFactoryMethodBezier:return Fe}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;is(this.settings)&&(ms(this.settings.inTangents,e),ms(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;is(this.settings)&&(hs(this.settings.inTangents,e),hs(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(et(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(et(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){et(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){et(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&qe(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){et(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===F,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,is(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function ms(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function hs(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}ps.prototype.ValueTypeName=``,ps.prototype.TimeBufferType=Float32Array,ps.prototype.ValueBufferType=Float32Array,ps.prototype.DefaultInterpolation=Pe;var gs=class extends ps{constructor(e,t,n){super(e,t,n)}};gs.prototype.ValueTypeName=`bool`,gs.prototype.ValueBufferType=Array,gs.prototype.DefaultInterpolation=Ne,gs.prototype.InterpolantFactoryMethodLinear=void 0,gs.prototype.InterpolantFactoryMethodSmooth=void 0;var _s=class extends ps{constructor(e,t,n,r){super(e,t,n,r)}};_s.prototype.ValueTypeName=`color`;var vs=class extends ps{constructor(e,t,n,r){super(e,t,n,r)}};vs.prototype.ValueTypeName=`number`;var ys=class extends as{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)Nt.slerpFlat(i,0,a,c-o,a,c,s);return i}},bs=class extends ps{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new ys(this.times,this.values,this.getValueSize(),e)}};bs.prototype.ValueTypeName=`quaternion`,bs.prototype.InterpolantFactoryMethodSmooth=void 0;var xs=class extends ps{constructor(e,t,n){super(e,t,n)}};xs.prototype.ValueTypeName=`string`,xs.prototype.ValueBufferType=Array,xs.prototype.DefaultInterpolation=Ne,xs.prototype.InterpolantFactoryMethodLinear=void 0,xs.prototype.InterpolantFactoryMethodSmooth=void 0;var Ss=class extends ps{constructor(e,t,n,r){super(e,t,n,r)}};Ss.prototype.ValueTypeName=`vector`;var Cs=class extends jn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new B(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ws=class extends Cs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(jn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new B(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Ts=new rn,Es=new R,Ds=new R,Os=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new L(512,512),this.mapType=l,this.map=null,this.mapPass=null,this.matrix=new rn,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Bi,this._frameExtents=new L(1,1),this._viewportCount=1,this._viewports=[new Qt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Es.setFromMatrixPosition(e.matrixWorld),t.position.copy(Es),Ds.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ds),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){Ts.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Ts,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Ts)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ks=new R,As=new Nt,js=new R,Ms=class extends jn{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new rn,this.projectionMatrix=new rn,this.projectionMatrixInverse=new rn,this.coordinateSystem=Ge,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ks,As,js),js.x===1&&js.y===1&&js.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ks,As,js.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(ks,As,js),js.x===1&&js.y===1&&js.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ks,As,js.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ns=new R,Ps=new L,Fs=new L,Is=class extends Ms{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ct*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(st*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ct*2*Math.atan(Math.tan(st*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ns.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ns.x,Ns.y).multiplyScalar(-e/Ns.z),Ns.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ns.x,Ns.y).multiplyScalar(-e/Ns.z)}getViewSize(e,t){return this.getViewBounds(e,Ps,Fs),t.subVectors(Fs,Ps)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(st*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ls=class extends Os{constructor(){super(new Is(90,1,.5,500)),this.isPointLightShadow=!0}},Rs=class extends Cs{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new Ls}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},zs=class extends Ms{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Bs=class extends Os{constructor(){super(new zs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Vs=class extends Cs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(jn.DEFAULT_UP),this.updateMatrix(),this.target=new jn,this.shadow=new Bs}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Hs=-90,Us=1,Ws=class extends jn{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Is(Hs,Us,e,t);r.layers=this.layers,this.add(r);let i=new Is(Hs,Us,e,t);i.layers=this.layers,this.add(i);let a=new Is(Hs,Us,e,t);a.layers=this.layers,this.add(a);let o=new Is(Hs,Us,e,t);o.layers=this.layers,this.add(o);let s=new Is(Hs,Us,e,t);s.layers=this.layers,this.add(s);let c=new Is(Hs,Us,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Gs=class extends Is{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Ks=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=qs.bind(this),e.addEventListener(`visibilitychange`,this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener(`visibilitychange`,this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e===void 0?performance.now():e)-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function qs(){this._document.hidden===!1&&this.reset()}var Js=`\\[\\]\\.:\\/`,Ys=RegExp(`[\\[\\]\\.:\\/]`,`g`),Xs=`[^\\[\\]\\.:\\/]`,Zs=`[^`+Js.replace(`\\.`,``)+`]`,Qs=`((?:WC+[\\/:])*)`.replace(`WC`,Xs),$s=`(WCOD+)?`.replace(`WCOD`,Zs),ec=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,Xs),tc=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,Xs),nc=RegExp(`^`+Qs+$s+ec+tc+`$`),rc=[`material`,`materials`,`bones`,`map`],ic=class{constructor(e,t,n){let r=n||ac.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ac=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(Ys,``)}static parseTrackName(e){let t=nc.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);rc.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){$e(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){et(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){et(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){et(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){et(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){et(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){et(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){et(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){let e=n.nodeName;et(`PropertyBinding: Trying to update property for track: `+e+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){et(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){et(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ac.Composite=ic,ac.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},ac.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},ac.prototype.GetterByBindingType=[ac.prototype._getValue_direct,ac.prototype._getValue_array,ac.prototype._getValue_arrayElement,ac.prototype._getValue_toArray],ac.prototype.SetterByBindingTypeAndVersioning=[[ac.prototype._setValue_direct,ac.prototype._setValue_direct_setNeedsUpdate,ac.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ac.prototype._setValue_array,ac.prototype._setValue_array_setNeedsUpdate,ac.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ac.prototype._setValue_arrayElement,ac.prototype._setValue_arrayElement_setNeedsUpdate,ac.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ac.prototype._setValue_fromArray,ac.prototype._setValue_fromArray_setNeedsUpdate,ac.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var oc=new rn,sc=class{constructor(e,t,n=0,r=1/0){this.ray=new di(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new hn,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):et(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return oc.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(oc),this}intersectObject(e,t=!0,n=[]){return lc(e,this,n,t),n.sort(cc),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)lc(e[r],this,n,t);return n.sort(cc),n}};function cc(e,t){return e.distance-t.distance}function lc(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)lc(r[e],t,n,!0)}}(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});function uc(e,t,n,r){let i=dc(r);switch(n){case S:return e*t;case D:return e*t/i.components*i.byteLength;case O:return e*t/i.components*i.byteLength;case k:return e*t*2/i.components*i.byteLength;case A:return e*t*2/i.components*i.byteLength;case C:return e*t*3/i.components*i.byteLength;case w:return e*t*4/i.components*i.byteLength;case ee:return e*t*4/i.components*i.byteLength;case j:case te:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case M:case ne:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case re:case ae:return Math.max(e,16)*Math.max(t,8)/4;case N:case ie:return Math.max(e,8)*Math.max(t,8)/2;case oe:case se:case le:case P:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ce:case ue:case de:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case fe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case pe:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case me:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case he:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case ge:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case _e:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case ve:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case ye:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case be:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case xe:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Se:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Ce:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case we:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Te:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Ee:case De:case Oe:return Math.ceil(e/4)*Math.ceil(t/4)*16;case ke:case Ae:return Math.ceil(e/4)*Math.ceil(t/4)*8;case je:case Me:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function dc(e){switch(e){case l:case u:return{byteLength:1,components:1};case f:case d:case g:return{byteLength:2,components:1};case _:case v:return{byteLength:2,components:4};case m:case p:case h:return{byteLength:4,components:1};case b:case x:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?$e(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function fc(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function pc(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var mc={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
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
}`,lights_fragment_begin:`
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
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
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
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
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
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},V={common:{diffuse:{value:new B(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new It},alphaMap:{value:null},alphaMapTransform:{value:new It},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new It}},envmap:{envMap:{value:null},envMapRotation:{value:new It},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new It}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new It}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new It},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new It},normalScale:{value:new L(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new It},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new It}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new It}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new It}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new B(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new B(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new It},alphaTest:{value:0},uvTransform:{value:new It}},sprite:{diffuse:{value:new B(16777215)},opacity:{value:1},center:{value:new L(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new It},alphaMap:{value:null},alphaMapTransform:{value:new It},alphaTest:{value:0}}},hc={basic:{uniforms:Uo([V.common,V.specularmap,V.envmap,V.aomap,V.lightmap,V.fog]),vertexShader:mc.meshbasic_vert,fragmentShader:mc.meshbasic_frag},lambert:{uniforms:Uo([V.common,V.specularmap,V.envmap,V.aomap,V.lightmap,V.emissivemap,V.bumpmap,V.normalmap,V.displacementmap,V.fog,V.lights,{emissive:{value:new B(0)},envMapIntensity:{value:1}}]),vertexShader:mc.meshlambert_vert,fragmentShader:mc.meshlambert_frag},phong:{uniforms:Uo([V.common,V.specularmap,V.envmap,V.aomap,V.lightmap,V.emissivemap,V.bumpmap,V.normalmap,V.displacementmap,V.fog,V.lights,{emissive:{value:new B(0)},specular:{value:new B(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:mc.meshphong_vert,fragmentShader:mc.meshphong_frag},standard:{uniforms:Uo([V.common,V.envmap,V.aomap,V.lightmap,V.emissivemap,V.bumpmap,V.normalmap,V.displacementmap,V.roughnessmap,V.metalnessmap,V.fog,V.lights,{emissive:{value:new B(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:mc.meshphysical_vert,fragmentShader:mc.meshphysical_frag},toon:{uniforms:Uo([V.common,V.aomap,V.lightmap,V.emissivemap,V.bumpmap,V.normalmap,V.displacementmap,V.gradientmap,V.fog,V.lights,{emissive:{value:new B(0)}}]),vertexShader:mc.meshtoon_vert,fragmentShader:mc.meshtoon_frag},matcap:{uniforms:Uo([V.common,V.bumpmap,V.normalmap,V.displacementmap,V.fog,{matcap:{value:null}}]),vertexShader:mc.meshmatcap_vert,fragmentShader:mc.meshmatcap_frag},points:{uniforms:Uo([V.points,V.fog]),vertexShader:mc.points_vert,fragmentShader:mc.points_frag},dashed:{uniforms:Uo([V.common,V.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:mc.linedashed_vert,fragmentShader:mc.linedashed_frag},depth:{uniforms:Uo([V.common,V.displacementmap]),vertexShader:mc.depth_vert,fragmentShader:mc.depth_frag},normal:{uniforms:Uo([V.common,V.bumpmap,V.normalmap,V.displacementmap,{opacity:{value:1}}]),vertexShader:mc.meshnormal_vert,fragmentShader:mc.meshnormal_frag},sprite:{uniforms:Uo([V.sprite,V.fog]),vertexShader:mc.sprite_vert,fragmentShader:mc.sprite_frag},background:{uniforms:{uvTransform:{value:new It},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:mc.background_vert,fragmentShader:mc.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new It}},vertexShader:mc.backgroundCube_vert,fragmentShader:mc.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:mc.cube_vert,fragmentShader:mc.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:mc.equirect_vert,fragmentShader:mc.equirect_frag},distance:{uniforms:Uo([V.common,V.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:mc.distance_vert,fragmentShader:mc.distance_frag},shadow:{uniforms:Uo([V.lights,V.fog,{color:{value:new B(0)},opacity:{value:1}}]),vertexShader:mc.shadow_vert,fragmentShader:mc.shadow_frag}};hc.physical={uniforms:Uo([hc.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new It},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new It},clearcoatNormalScale:{value:new L(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new It},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new It},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new It},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new It},sheen:{value:0},sheenColor:{value:new B(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new It},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new It},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new It},transmissionSamplerSize:{value:new L},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new It},attenuationDistance:{value:0},attenuationColor:{value:new B(0)},specularColor:{value:new B(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new It},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new It},anisotropyVector:{value:new L},anisotropyMap:{value:null},anisotropyMapTransform:{value:new It}}]),vertexShader:mc.meshphysical_vert,fragmentShader:mc.meshphysical_frag};var gc={r:0,b:0,g:0},_c=new rn,vc=new It;vc.set(-1,0,0,0,1,0,0,0,1);function yc(e,t,n,r,i,a){let o=new B(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new wi(new da(1,1,1),new Xo({name:`BackgroundCubeMaterial`,uniforms:Ho(hc.backgroundCube.uniforms),vertexShader:hc.backgroundCube.vertexShader,fragmentShader:hc.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(_c.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(vc),l.material.toneMapped=Vt.getTransfer(i.colorSpace)!==He,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new wi(new Fo(2,2),new Xo({name:`BackgroundMaterial`,uniforms:Ho(hc.background.uniforms),vertexShader:hc.background.vertexShader,fragmentShader:hc.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=Vt.getTransfer(i.colorSpace)!==He,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(gc,Ko(e)),n.buffers.color.setClear(gc.r,gc.g,gc.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function bc(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function xc(e,t,n){let r;function i(e){r=e}function a(t,i){e.drawArrays(r,t,i),n.update(i,r,1)}function o(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))}function s(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}this.setMode=i,this.render=a,this.renderInstances=o,this.renderMultiDraw=s}function Sc(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&($e(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&$e(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&$e(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function Cc(e){let t=this,n=null,r=0,i=!1,a=!1,o=new Hr,s=new It,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var wc=class extends en{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new oa(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new da(5,5,5),i=new Xo({name:`CubemapFromEquirect`,uniforms:Ho(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new wi(r,i),s=t.minFilter;return t.minFilter===1008&&(t.minFilter=o),new Ws(1,10,this).update(e,a),t.minFilter=s,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},Tc=256,Ec=3,Dc=20,Oc=256,kc=16,Ac=3,jc=new R,Mc=new B,Nc=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ws(1,10,null),this._boxMesh=new wi(new da(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=jc}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(Mc));let h=new Ws(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Bc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Tc,Dt(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?Tc:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Pc(e,!1,!1),n=Math.log2(e)-Ec;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Pc(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=Bc()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=zc()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Ic(),this._integrationMaterial=Lc());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/kc);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-Ac)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(Oc*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Rc());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function Pc(e,t,n){return new wc(e,{minFilter:c,generateMipmaps:t,type:g,colorSpace:Be,depthBuffer:n})}function Fc(e,t,n){return new Xo({name:e,uniforms:t,vertexShader:mc.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function Ic(){return Fc(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Oc}u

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
	`)}function Lc(){return Fc(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:kc}},`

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
	`)}function Rc(){return Fc(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Dc}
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
	`)}function zc(){return Fc(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function Bc(){return Fc(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Vc(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n)){let e=t.get(n).texture;return s(e,n.mapping)}{let r=n.image;if(r&&r.height>0){let i=new wc(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new Nc(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new Nc(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function Hc(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&tt(`WebGLRenderer: `+e+` extension not supported.`),t}}}function Uc(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?xr:br)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function Wc(e,t,n){let r;function i(e){r=e}let a,o;function s(e){a=e.type,o=e.bytesPerElement}function c(t,i){e.drawElements(r,i,a,t*o),n.update(i,r,1)}function l(t,i,s){s!==0&&(e.drawElementsInstanced(r,i,a,t*o,s),n.update(i,r,s))}function u(e,i,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,i,0,a,e,0,o);let s=0;for(let e=0;e<o;e++)s+=i[e];n.update(s,r,1)}this.setMode=i,this.setIndex=s,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function Gc(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:et(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function Kc(e,t,n){let r=new WeakMap,i=new Qt;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let g=new Float32Array(p*m*4*u),_=new tn(g,p,m,u);_.type=h,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),g[d+s+0]=i.x,g[d+s+1]=i.y,g[d+s+2]=i.z,g[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),g[d+s+4]=i.x,g[d+s+5]=i.y,g[d+s+6]=i.z,g[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),g[d+s+8]=i.x,g[d+s+9]=i.y,g[d+s+10]=i.z,g[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:_,size:new L(p,m)},r.set(o,d);function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function qc(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var Jc={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function Yc(e,t,n,r,i,a){let o=new en(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new Pr;u.setAttribute(`position`,new Sr([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new Sr([0,2,0,0,2,0],2));let d=new Zo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new wi(u,d),p=new zs(-1,1,1,-1,0,1),m=null,h=null,_=!1,v,b=null,x=[],S=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new en(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}),c=new en(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new ca(t,n),a===!0&&(l.format=E,l.type=y)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(_||e.toneMapping===0&&x.length===0)return!1;if(b=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e,t){e.toneMapping=v,_=!0;let n=o,r=s;for(let i=0;i<x.length;i++){let a=x[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},Vt.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=Jc[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(b),e.render(f,p),b=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var Xc=new Zt,Zc=new ca(1,1),Qc=new la(1),$c=new tn,el=new nn,tl=new oa,nl=[],rl=[],il=new Float32Array(16),al=new Float32Array(9),ol=new Float32Array(4);function sl(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=nl[i];if(a===void 0&&(a=new Float32Array(i),nl[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function cl(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function ll(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function ul(e,t){let n=rl[t];n===void 0&&(n=new Int32Array(t),rl[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function dl(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function fl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(cl(n,t))return;e.uniform2fv(this.addr,t),ll(n,t)}}function pl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(cl(n,t))return;e.uniform3fv(this.addr,t),ll(n,t)}}function ml(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(cl(n,t))return;e.uniform4fv(this.addr,t),ll(n,t)}}function hl(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(cl(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),ll(n,t)}else{if(cl(n,r))return;ol.set(r),e.uniformMatrix2fv(this.addr,!1,ol),ll(n,r)}}function gl(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(cl(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),ll(n,t)}else{if(cl(n,r))return;al.set(r),e.uniformMatrix3fv(this.addr,!1,al),ll(n,r)}}function _l(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(cl(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),ll(n,t)}else{if(cl(n,r))return;il.set(r),e.uniformMatrix4fv(this.addr,!1,il),ll(n,r)}}function vl(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function yl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(cl(n,t))return;e.uniform2iv(this.addr,t),ll(n,t)}}function bl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(cl(n,t))return;e.uniform3iv(this.addr,t),ll(n,t)}}function xl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(cl(n,t))return;e.uniform4iv(this.addr,t),ll(n,t)}}function Sl(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Cl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(cl(n,t))return;e.uniform2uiv(this.addr,t),ll(n,t)}}function wl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(cl(n,t))return;e.uniform3uiv(this.addr,t),ll(n,t)}}function Tl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(cl(n,t))return;e.uniform4uiv(this.addr,t),ll(n,t)}}function El(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function Dl(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?El(Zc):Xc,n.setTexture2D(t||a,i)}function Ol(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||el,i)}function kl(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?El(Qc):tl,n.setTextureCube(t||a,i)}function Al(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||$c,i)}function jl(e){switch(e){case 5126:return dl;case 35664:return fl;case 35665:return pl;case 35666:return ml;case 35674:return hl;case 35675:return gl;case 35676:return _l;case 5124:case 35670:return vl;case 35667:case 35671:return yl;case 35668:case 35672:return bl;case 35669:case 35673:return xl;case 5125:return Sl;case 36294:return Cl;case 36295:return wl;case 36296:return Tl;case 35678:case 36198:case 36298:case 36306:case 35682:return Dl;case 35679:case 36299:case 36307:return Ol;case 35680:case 36300:case 36308:case 36293:return kl;case 36289:case 36303:case 36311:case 36292:return Al}}function Ml(e,t){e.uniform1fv(this.addr,t)}function Nl(e,t){let n=sl(t,this.size,2);e.uniform2fv(this.addr,n)}function Pl(e,t){let n=sl(t,this.size,3);e.uniform3fv(this.addr,n)}function Fl(e,t){let n=sl(t,this.size,4);e.uniform4fv(this.addr,n)}function Il(e,t){let n=sl(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Ll(e,t){let n=sl(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Rl(e,t){let n=sl(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function zl(e,t){e.uniform1iv(this.addr,t)}function Bl(e,t){e.uniform2iv(this.addr,t)}function Vl(e,t){e.uniform3iv(this.addr,t)}function Hl(e,t){e.uniform4iv(this.addr,t)}function Ul(e,t){e.uniform1uiv(this.addr,t)}function Wl(e,t){e.uniform2uiv(this.addr,t)}function Gl(e,t){e.uniform3uiv(this.addr,t)}function Kl(e,t){e.uniform4uiv(this.addr,t)}function ql(e,t,n){let r=this.cache,i=t.length,a=ul(n,i);cl(r,a)||(e.uniform1iv(this.addr,a),ll(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?El(Zc):Xc;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function Jl(e,t,n){let r=this.cache,i=t.length,a=ul(n,i);cl(r,a)||(e.uniform1iv(this.addr,a),ll(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||el,a[e])}function Yl(e,t,n){let r=this.cache,i=t.length,a=ul(n,i);cl(r,a)||(e.uniform1iv(this.addr,a),ll(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?El(Qc):tl;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function Xl(e,t,n){let r=this.cache,i=t.length,a=ul(n,i);cl(r,a)||(e.uniform1iv(this.addr,a),ll(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||$c,a[e])}function Zl(e){switch(e){case 5126:return Ml;case 35664:return Nl;case 35665:return Pl;case 35666:return Fl;case 35674:return Il;case 35675:return Ll;case 35676:return Rl;case 5124:case 35670:return zl;case 35667:case 35671:return Bl;case 35668:case 35672:return Vl;case 35669:case 35673:return Hl;case 5125:return Ul;case 36294:return Wl;case 36295:return Gl;case 36296:return Kl;case 35678:case 36198:case 36298:case 36306:case 35682:return ql;case 35679:case 36299:case 36307:return Jl;case 35680:case 36300:case 36308:case 36293:return Yl;case 36289:case 36303:case 36311:case 36292:return Xl}}var Ql=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=jl(t.type)}},$l=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Zl(t.type)}},eu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},tu=/(\w+)(\])?(\[|\.)?/g;function nu(e,t){e.seq.push(t),e.map[t.id]=t}function ru(e,t,n){let r=e.name,i=r.length;for(tu.lastIndex=0;;){let a=tu.exec(r),o=tu.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){nu(n,l===void 0?new Ql(s,e,t):new $l(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new eu(s),nu(n,e)),n=e}}}var iu=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);ru(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function au(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var ou=37297,su=0;function cu(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var lu=new It;function uu(e){Vt._getMatrix(lu,Vt.workingColorSpace,e);let t=`mat3( ${lu.elements.map(e=>e.toFixed(4))} )`;switch(Vt.getTransfer(e)){case Ve:return[t,`LinearTransferOETF`];case He:return[t,`sRGBTransferOETF`];default:return $e(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function du(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+cu(e.getShaderSource(t),r)}return i}function fu(e,t){let n=uu(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var pu={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function mu(e,t){let n=pu[t];return n===void 0?($e(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var hu=new R;function gu(){return Vt.getLuminanceCoefficients(hu),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${hu.x.toFixed(4)}, ${hu.y.toFixed(4)}, ${hu.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function _u(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(bu).join(`
`)}function vu(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function yu(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function bu(e){return e!==``}function xu(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Su(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Cu=/^[ \t]*#include +<([\w\d./]+)>/gm;function wu(e){return e.replace(Cu,Tu)}function Tu(e,t){let n=mc[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return wu(n)}var Eu=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Du(e){return e.replace(Eu,Ou)}function Ou(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function ku(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var Au={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function ju(e){return Au[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var Mu={302:`ENVMAP_MODE_REFRACTION`};function Nu(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:Mu[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var Pu={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function Fu(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:Pu[e.combine]||`ENVMAP_BLENDING_NONE`}function Iu(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=ju(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=Nu(n),d=Fu(n),f=_u(n),p=vu(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(bu).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(bu).join(`
`),g.length>0&&(g+=`
`)):(h=[ku(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(bu).join(`
`),g=[ku(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:mc.tonemapping_pars_fragment,n.toneMapping===0?``:mu(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,mc.colorspace_pars_fragment,fu(`linearToOutputTexel`,n.outputColorSpace),gu(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(bu).join(`
`)),o=wu(o),o=xu(o,n),o=Su(o,n),s=wu(s),s=xu(s,n),s=Su(s,n),o=Du(o),s=Du(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=au(i,i.VERTEX_SHADER,v),x=au(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=du(i,b,`vertex`),n=du(i,x,`fragment`);et(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):$e(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new iu(i,m),w=yu(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,ou)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=su++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var Lu=0,Ru=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new zu(e),t.set(e,n)),n}},zu=class{constructor(e){this.id=Lu++,this.code=e,this.usedTimes=0}};function Bu(e){return e===1030||e===37490||e===36285}function Vu(e,t,n,r,i,a){let o=new hn,s=new Ru,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&$e(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,O,k;if(x){let e=hc[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),ee=e.state.buffers.depth.getReversed(),j=m.isInstancedMesh===!0,te=m.isBatchedMesh===!0,M=!!i.map,ne=!!i.matcap,N=!!b,re=N&&b.isPMREMTexture===!0,ie=!!i.aoMap,ae=!!i.lightMap,oe=!!i.bumpMap&&i.wireframe===!1,se=!!i.normalMap,ce=!!i.displacementMap,le=!!i.emissiveMap,P=!!i.metalnessMap,ue=!!i.roughnessMap,de=i.anisotropy>0,fe=i.clearcoat>0,pe=i.diffuseRoughness>0,me=i.dispersion>0,he=i.retroreflectivity>0,ge=i.iridescence>0,_e=i.sheen>0,ve=i.transmission>0,ye=de&&!!i.anisotropyMap,be=fe&&!!i.clearcoatMap,xe=fe&&!!i.clearcoatNormalMap,Se=fe&&!!i.clearcoatRoughnessMap,Ce=pe&&!!i.diffuseRoughnessMap,we=ge&&!!i.iridescenceMap,Te=ge&&!!i.iridescenceThicknessMap,Ee=_e&&!!i.sheenColorMap,De=_e&&!!i.sheenRoughnessMap,Oe=!!i.specularMap,ke=!!i.specularColorMap,Ae=!!i.specularIntensityMap,je=ve&&!!i.transmissionMap,Me=ve&&!!i.thicknessMap,Ne=!!i.gradientMap,Pe=!!i.alphaMap,F=i.alphaTest>0,Fe=!!i.alphaHash,Ie=!!i.extensions,Le=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Le=e.toneMapping);let I=re?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,Re={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:te,batchingColor:te&&m._colorsTexture!==null,instancing:j,instancingColor:j&&m.instanceColor!==null,instancingMorph:j&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Vt.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:M,matcap:ne,envMap:N,envMapMode:N&&b.mapping,envMapPMREM:re,envMapMaxLod:re?I.length-1:null,envMapSize:re?I[0].width:null,aoMap:ie,lightMap:ae,bumpMap:oe,normalMap:se,displacementMap:ce,emissiveMap:le,normalMapObjectSpace:se&&i.normalMapType===1,normalMapTangentSpace:se&&i.normalMapType===0,packedNormalMap:se&&i.normalMapType===0&&Bu(i.normalMap.format),metalnessMap:P,roughnessMap:ue,anisotropy:de,anisotropyMap:ye,clearcoat:fe,clearcoatMap:be,clearcoatNormalMap:xe,clearcoatRoughnessMap:Se,diffuseRoughness:pe,diffuseRoughnessMap:Ce,dispersion:me,retroreflection:he,iridescence:ge,iridescenceMap:we,iridescenceThicknessMap:Te,sheen:_e,sheenColorMap:Ee,sheenRoughnessMap:De,specularMap:Oe,specularColorMap:ke,specularIntensityMap:Ae,transmission:ve,transmissionMap:je,thicknessMap:Me,gradientMap:Ne,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Pe,alphaTest:F,alphaHash:Fe,combine:i.combine,mapUv:M&&p(i.map.channel),aoMapUv:ie&&p(i.aoMap.channel),lightMapUv:ae&&p(i.lightMap.channel),bumpMapUv:oe&&p(i.bumpMap.channel),normalMapUv:se&&p(i.normalMap.channel),displacementMapUv:ce&&p(i.displacementMap.channel),emissiveMapUv:le&&p(i.emissiveMap.channel),metalnessMapUv:P&&p(i.metalnessMap.channel),roughnessMapUv:ue&&p(i.roughnessMap.channel),anisotropyMapUv:ye&&p(i.anisotropyMap.channel),clearcoatMapUv:be&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:xe&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Se&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ce&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:we&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Te&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:De&&p(i.sheenRoughnessMap.channel),specularMapUv:Oe&&p(i.specularMap.channel),specularColorMapUv:ke&&p(i.specularColorMap.channel),specularIntensityMapUv:Ae&&p(i.specularIntensityMap.channel),transmissionMapUv:je&&p(i.transmissionMap.channel),thicknessMapUv:Me&&p(i.thicknessMap.channel),alphaMapUv:Pe&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(se||de),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(M||Pe),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&se===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ee,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Le,decodeVideoTexture:M&&i.map.isVideoTexture===!0&&Vt.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:le&&i.emissiveMap.isVideoTexture===!0&&Vt.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Ie&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Ie&&i.extensions.multiDraw===!0||te)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Re.vertexUv1s=c.has(1),Re.vertexUv2s=c.has(2),Re.vertexUv3s=c.has(3),c.clear(),Re}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=hc[t];n=qo.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new Iu(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function Hu(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function Uu(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Wu(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Gu(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||Uu),r.length>1&&r.sort(t||Wu),i.length>1&&i.sort(t||Wu)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function Ku(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new Gu,e.set(t,[i])):n>=r.length?(i=new Gu,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function qu(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new R,color:new B};break;case`SpotLight`:n={position:new R,direction:new R,color:new B,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new R,color:new B,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new R,skyColor:new B,groundColor:new B};break;case`RectAreaLight`:n={color:new B,position:new R,halfWidth:new R,halfHeight:new R}}return e[t.id]=n,n}}}function Ju(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new L};break;case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new L};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new L,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var Yu=0;function Xu(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function Zu(e){let t=new qu,n=Ju(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new R);let i=new R,a=new rn,o=new rn;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(Xu);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=V.LTC_FLOAT_1,r.rectAreaLTC2=V.LTC_FLOAT_2):(r.rectAreaLTC1=V.LTC_HALF_1,r.rectAreaLTC2=V.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=Yu++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function Qu(e){let t=new Zu(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function $u(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new Qu(e),t.set(n,[a])):r>=i.length?(a=new Qu(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var ed=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,td=`uniform sampler2D shadow_pass;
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
}`,nd=[new R(1,0,0),new R(-1,0,0),new R(0,1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1)],rd=[new R(0,-1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1),new R(0,-1,0),new R(0,-1,0)],id=new rn,ad=new R,od=new R;function sd(e,t,n){let i=new Bi,a=new L,s=new L,c=new Qt,l=new ts,u=new ns,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},_=new Xo({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new L},radius:{value:4}},vertexShader:ed,fragmentShader:td}),v=_.clone();v.defines.HORIZONTAL_PASS=1;let y=new Pr;y.setAttribute(`position`,new yr(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new wi(y,_),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&($e(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),_=e.state;_.setBlending(0),_.buffers.depth.getReversed()===!0?_.buffers.color.setClear(0,0,0,0):_.buffers.color.setClear(1,1,1,1),_.buffers.depth.setTest(!0),_.setScissorTest(!1);let v=S!==this.type;v&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){$e(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;a.copy(p.mapSize);let y=p.getFrameExtents();a.multiply(y),s.copy(p.mapSize),(a.x>f||a.y>f)&&(a.x>f&&(s.x=Math.floor(f/y.x),a.x=s.x*y.x,p.mapSize.x=s.x),a.y>f&&(s.y=Math.floor(f/y.y),a.y=s.y*y.y,p.mapSize.y=s.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||v===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){$e(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new en(a.x,a.y,{format:k,type:g,minFilter:o,magFilter:o,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new ca(a.x,a.y,h),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=T,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=r,p.map.depthTexture.magFilter=r}else d.isPointLight?(p.map=new wc(a.x),p.map.depthTexture=new la(a.x,m)):(p.map=new en(a.x,a.y),p.map.depthTexture=new ca(a.x,a.y,m)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=T,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=o,p.map.depthTexture.magFilter=o):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=r,p.map.depthTexture.magFilter=r);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==a.x||p.map.height!==a.y)&&p.map.setSize(a.x,a.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,l);let S=p.camera.layers.mask&4294967294?p.camera.layers:l.layers;for(let t=0;t<x;t++){let r=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),ad.setFromMatrixPosition(d.matrixWorld),e.position.copy(ad),od.copy(e.position),od.add(nd[t]),e.up.copy(rd[t]),e.lookAt(od),e.updateMatrixWorld(),n.makeTranslation(-ad.x,-ad.y,-ad.z),id.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(id,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);c.set(s.x*n.x,s.y*n.y,s.x*n.z,s.y*n.w),_.viewport(c)}i=p.getFrustum(t),E(n,l,r,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let i=t.update(b);_.defines.VSM_SAMPLES!==n.blurSamples&&(_.defines.VSM_SAMPLES=n.blurSamples,v.defines.VSM_SAMPLES=n.blurSamples,_.needsUpdate=!0,v.needsUpdate=!0),n.mapPass===null?n.mapPass=new en(a.x,a.y,{format:k,type:g}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),_.uniforms.shadow_pass.value=n.map.depthTexture,_.uniforms.resolution.value.set(n.map.width,n.map.height),_.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,_,b,null),v.uniforms.shadow_pass.value=n.mapPass.texture,v.uniforms.resolution.value.set(n.map.width,n.map.height),v.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,v,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,D)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function E(n,r,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(i))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let i=t.update(n),s=n.material;if(Array.isArray(s)){let t=i.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,r,a,i,t,u),e.renderBufferDirect(a,null,i,t,n,u),n.onAfterShadow(e,n,r,a,i,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,r,a,i,t,null),e.renderBufferDirect(a,null,i,t,n,null),n.onAfterShadow(e,n,r,a,i,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)E(l[e],r,a,o,s,c)}function D(e){e.target.removeEventListener(`dispose`,D);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function cd(e,t){function n(){let t=!1,n=new Qt,r=null,i=new Qt(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?P(e.DEPTH_TEST):ue(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=rt[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?P(e.STENCIL_TEST):ue(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new B(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,ee=null,j=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),te=!1,M=0,ne=e.getParameter(e.VERSION);ne.indexOf(`WebGL`)===-1?ne.indexOf(`OpenGL ES`)!==-1&&(M=parseFloat(/^OpenGL ES (\d)/.exec(ne)[1]),te=M>=2):(M=parseFloat(/^WebGL (\d)/.exec(ne)[1]),te=M>=1);let N=null,re={},ie=e.getParameter(e.SCISSOR_BOX),ae=e.getParameter(e.VIEWPORT),oe=new Qt().fromArray(ie),se=new Qt().fromArray(ae);function ce(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let le={};le[e.TEXTURE_2D]=ce(e.TEXTURE_2D,e.TEXTURE_2D,1),le[e.TEXTURE_CUBE_MAP]=ce(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),le[e.TEXTURE_2D_ARRAY]=ce(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),le[e.TEXTURE_3D]=ce(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),P(e.DEPTH_TEST),o.setFunc(3),ve(!1),ye(1),P(e.CULL_FACE),ge(0);function P(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function ue(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function de(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function fe(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function pe(t){return h!==t&&(e.useProgram(t),h=t,!0)}let me={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};me[103]=e.MIN,me[104]=e.MAX;let he={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ge(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(ue(e.BLEND),g=!1);else if(g===!1&&(P(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:et(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:et(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:et(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:et(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(me[n],me[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(he[r],he[i],he[o],he[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function _e(t,n){t.side===2?ue(e.CULL_FACE):P(e.CULL_FACE);let r=t.side===1;n&&(r=!r),ve(r),t.blending===1&&t.transparent===!1?ge(0):ge(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),xe(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?P(e.SAMPLE_ALPHA_TO_COVERAGE):ue(e.SAMPLE_ALPHA_TO_COVERAGE)}function ve(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function ye(t){t===0?ue(e.CULL_FACE):(P(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function be(t){t!==k&&(te&&e.lineWidth(t),k=t)}function xe(t,n,r){t?(P(e.POLYGON_OFFSET_FILL),(A!==n||ee!==r)&&(A=n,ee=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):ue(e.POLYGON_OFFSET_FILL)}function Se(t){t?P(e.SCISSOR_TEST):ue(e.SCISSOR_TEST)}function Ce(t){t===void 0&&(t=e.TEXTURE0+j-1),N!==t&&(e.activeTexture(t),N=t)}function we(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+j-1:N);let i=re[r];i===void 0&&(i={type:void 0,texture:void 0},re[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||le[t]),i.type=t,i.texture=n)}function Te(){let t=re[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function Ee(){try{e.compressedTexImage2D(...arguments)}catch(e){et(`WebGLState:`,e)}}function De(){try{e.compressedTexImage3D(...arguments)}catch(e){et(`WebGLState:`,e)}}function Oe(){try{e.texSubImage2D(...arguments)}catch(e){et(`WebGLState:`,e)}}function ke(){try{e.texSubImage3D(...arguments)}catch(e){et(`WebGLState:`,e)}}function Ae(){try{e.compressedTexSubImage2D(...arguments)}catch(e){et(`WebGLState:`,e)}}function je(){try{e.compressedTexSubImage3D(...arguments)}catch(e){et(`WebGLState:`,e)}}function Me(){try{e.texStorage2D(...arguments)}catch(e){et(`WebGLState:`,e)}}function Ne(){try{e.texStorage3D(...arguments)}catch(e){et(`WebGLState:`,e)}}function Pe(){try{e.texImage2D(...arguments)}catch(e){et(`WebGLState:`,e)}}function F(){try{e.texImage3D(...arguments)}catch(e){et(`WebGLState:`,e)}}function Fe(t){return d[t]===void 0?e.getParameter(t):d[t]}function Ie(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function Le(t){oe.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),oe.copy(t))}function I(t){se.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),se.copy(t))}function Re(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function ze(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function Be(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},N=null,re={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new B(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,ee=null,oe.set(0,0,e.canvas.width,e.canvas.height),se.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:P,disable:ue,bindFramebuffer:de,drawBuffers:fe,useProgram:pe,setBlending:ge,setMaterial:_e,setFlipSided:ve,setCullFace:ye,setLineWidth:be,setPolygonOffset:xe,setScissorTest:Se,activeTexture:Ce,bindTexture:we,unbindTexture:Te,compressedTexImage2D:Ee,compressedTexImage3D:De,texImage2D:Pe,texImage3D:F,pixelStorei:Ie,getParameter:Fe,updateUBOMapping:Re,uniformBlockBinding:ze,texStorage2D:Me,texStorage3D:Ne,texSubImage2D:Oe,texSubImage3D:ke,compressedTexSubImage2D:Ae,compressedTexSubImage3D:je,scissor:Le,viewport:I,reset:Be}}function ld(l,u,d,f,p,m,h){let g=u.has(`WEBGL_multisampled_render_to_texture`)?u.get(`WEBGL_multisampled_render_to_texture`):null,_=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new L,y=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function D(e,t){return T?new OffscreenCanvas(e,t):Je(`canvas`)}function O(e,t,n){let r=1,i=Be(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=D(n,a));let o=t?D(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),$e(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&$e(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function k(e){return e.generateMipmaps}function A(e){l.generateMipmap(e)}function ee(e){return e.isWebGLCubeRenderTarget?l.TEXTURE_CUBE_MAP:e.isWebGL3DRenderTarget?l.TEXTURE_3D:e.isWebGLArrayRenderTarget||e.isCompressedArrayTexture?l.TEXTURE_2D_ARRAY:l.TEXTURE_2D}function j(e,t,n,r,i,a=!1){if(e!==null){if(l[e]!==void 0)return l[e];$e(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+e+`'`)}let o;r&&(o=u.get(`EXT_texture_norm16`),o||$e(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let s=t;if(t===l.RED&&(n===l.FLOAT&&(s=l.R32F),n===l.HALF_FLOAT&&(s=l.R16F),n===l.UNSIGNED_BYTE&&(s=l.R8),n===l.UNSIGNED_SHORT&&o&&(s=o.R16_EXT),n===l.SHORT&&o&&(s=o.R16_SNORM_EXT)),t===l.RED_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.R8UI),n===l.UNSIGNED_SHORT&&(s=l.R16UI),n===l.UNSIGNED_INT&&(s=l.R32UI),n===l.BYTE&&(s=l.R8I),n===l.SHORT&&(s=l.R16I),n===l.INT&&(s=l.R32I)),t===l.RG&&(n===l.FLOAT&&(s=l.RG32F),n===l.HALF_FLOAT&&(s=l.RG16F),n===l.UNSIGNED_BYTE&&(s=l.RG8),n===l.UNSIGNED_SHORT&&o&&(s=o.RG16_EXT),n===l.SHORT&&o&&(s=o.RG16_SNORM_EXT)),t===l.RG_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RG8UI),n===l.UNSIGNED_SHORT&&(s=l.RG16UI),n===l.UNSIGNED_INT&&(s=l.RG32UI),n===l.BYTE&&(s=l.RG8I),n===l.SHORT&&(s=l.RG16I),n===l.INT&&(s=l.RG32I)),t===l.RGB_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RGB8UI),n===l.UNSIGNED_SHORT&&(s=l.RGB16UI),n===l.UNSIGNED_INT&&(s=l.RGB32UI),n===l.BYTE&&(s=l.RGB8I),n===l.SHORT&&(s=l.RGB16I),n===l.INT&&(s=l.RGB32I)),t===l.RGBA_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RGBA8UI),n===l.UNSIGNED_SHORT&&(s=l.RGBA16UI),n===l.UNSIGNED_INT&&(s=l.RGBA32UI),n===l.BYTE&&(s=l.RGBA8I),n===l.SHORT&&(s=l.RGBA16I),n===l.INT&&(s=l.RGBA32I)),t===l.RGB&&(n===l.UNSIGNED_SHORT&&o&&(s=o.RGB16_EXT),n===l.SHORT&&o&&(s=o.RGB16_SNORM_EXT),n===l.UNSIGNED_INT_5_9_9_9_REV&&(s=l.RGB9_E5),n===l.UNSIGNED_INT_10F_11F_11F_REV&&(s=l.R11F_G11F_B10F)),t===l.RGBA){let e=a?Ve:Vt.getTransfer(i);n===l.FLOAT&&(s=l.RGBA32F),n===l.HALF_FLOAT&&(s=l.RGBA16F),n===l.UNSIGNED_BYTE&&(s=e===`srgb`?l.SRGB8_ALPHA8:l.RGBA8),n===l.UNSIGNED_SHORT&&o&&(s=o.RGBA16_EXT),n===l.SHORT&&o&&(s=o.RGBA16_SNORM_EXT),n===l.UNSIGNED_SHORT_4_4_4_4&&(s=l.RGBA4),n===l.UNSIGNED_SHORT_5_5_5_1&&(s=l.RGB5_A1)}return(s===l.R16F||s===l.R32F||s===l.RG16F||s===l.RG32F||s===l.RGBA16F||s===l.RGBA32F)&&u.get(`EXT_color_buffer_float`),s}function te(e,t){let n;return e?t===null||t===1014||t===1020?n=l.DEPTH24_STENCIL8:t===1015?n=l.DEPTH32F_STENCIL8:t===1012&&(n=l.DEPTH24_STENCIL8,$e(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):t===null||t===1014||t===1020?n=l.DEPTH_COMPONENT24:t===1015?n=l.DEPTH_COMPONENT32F:t===1012&&(n=l.DEPTH_COMPONENT16),n}function M(e,t){return k(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function ne(e){let t=new WeakRef(e);f.get(e).__ref=t,C.add(t),w.register(e,t,t)}function N(e){let t=f.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function re(e){ae(e.target)}function ie(e){oe(e.target)}function ae(e){e.removeEventListener(`dispose`,re),N(e),ce(e),e.isVideoTexture&&y.delete(e),e.isHTMLTexture&&b.delete(e)}function oe(e){e.removeEventListener(`dispose`,ie),N(e),P(e)}function se(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?oe(t):ae(t))}C.clear(),b.clear()}function ce(e){let t=f.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=S.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&le(e),Object.keys(r).length===0&&S.delete(n)}f.remove(e)}function le(e){let t=f.get(e);l.deleteTexture(t.__webglTexture);let n=e.source,r=S.get(n);delete r[t.__cacheKey],h.memory.textures--}function P(e){let t=f.get(e);t.__depthDisposeCallback&&t.__depthDisposeCallback();let n=e.depthTexture;if(n&&n.renderTarget===e&&ae(n),e.isWebGLCubeRenderTarget)for(let e=0;e<6;e++){if(Array.isArray(t.__webglFramebuffer[e]))for(let n=0;n<t.__webglFramebuffer[e].length;n++)l.deleteFramebuffer(t.__webglFramebuffer[e][n]);else l.deleteFramebuffer(t.__webglFramebuffer[e]);t.__webglDepthbuffer&&l.deleteRenderbuffer(t.__webglDepthbuffer[e])}else{if(Array.isArray(t.__webglFramebuffer))for(let e=0;e<t.__webglFramebuffer.length;e++)l.deleteFramebuffer(t.__webglFramebuffer[e]);else l.deleteFramebuffer(t.__webglFramebuffer);if(t.__webglDepthbuffer&&l.deleteRenderbuffer(t.__webglDepthbuffer),t.__webglMultisampledFramebuffer&&l.deleteFramebuffer(t.__webglMultisampledFramebuffer),t.__webglColorRenderbuffer)for(let e=0;e<t.__webglColorRenderbuffer.length;e++)t.__webglColorRenderbuffer[e]&&l.deleteRenderbuffer(t.__webglColorRenderbuffer[e]);t.__webglDepthRenderbuffer&&l.deleteRenderbuffer(t.__webglDepthRenderbuffer)}let r=e.textures;for(let e=0,t=r.length;e<t;e++){let t=f.get(r[e]);t.__webglTexture&&(l.deleteTexture(t.__webglTexture),h.memory.textures--),f.remove(r[e])}f.remove(e)}let ue=0;function de(){ue=0}function fe(){return ue}function pe(e){ue=e}function me(){let e=ue;return e>=p.maxTextures&&$e(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+p.maxTextures),ue+=1,e}function he(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function ge(e,t){let n=f.get(e);if(e.isVideoTexture&&Re(e),e.isRenderTargetTexture===!1&&e.isExternalTexture!==!0&&e.version>0&&n.__version!==e.version){let r=e.image;if(r===null)$e(`WebGLRenderer: Texture marked for update but no image data found.`);else if(r.complete===!1)$e(`WebGLRenderer: Texture marked for update but image is incomplete`);else{De(n,e,t);return}}else e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null);d.bindTexture(l.TEXTURE_2D,n.__webglTexture,l.TEXTURE0+t)}function _e(e,t){let n=f.get(e);e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version?De(n,e,t):(e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null),d.bindTexture(l.TEXTURE_2D_ARRAY,n.__webglTexture,l.TEXTURE0+t))}function ve(e,t){let n=f.get(e);e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version?De(n,e,t):d.bindTexture(l.TEXTURE_3D,n.__webglTexture,l.TEXTURE0+t)}function ye(e,t){let n=f.get(e);e.version>0&&n.__version!==e.version?Oe(n,e,t):d.bindTexture(l.TEXTURE_CUBE_MAP,n.__webglTexture,l.TEXTURE0+t)}let be={[e]:l.REPEAT,[t]:l.CLAMP_TO_EDGE,[n]:l.MIRRORED_REPEAT},xe={[r]:l.NEAREST,[i]:l.NEAREST_MIPMAP_NEAREST,[a]:l.NEAREST_MIPMAP_LINEAR,[o]:l.LINEAR,[s]:l.LINEAR_MIPMAP_NEAREST,[c]:l.LINEAR_MIPMAP_LINEAR},Se={512:l.NEVER,519:l.ALWAYS,513:l.LESS,515:l.LEQUAL,514:l.EQUAL,518:l.GEQUAL,516:l.GREATER,517:l.NOTEQUAL};function Ce(e,t){if(t.type===1015&&u.has(`OES_texture_float_linear`)===!1&&(t.magFilter===1006||t.magFilter===1007||t.magFilter===1005||t.magFilter===1008||t.minFilter===1006||t.minFilter===1007||t.minFilter===1005||t.minFilter===1008)&&$e(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),l.texParameteri(e,l.TEXTURE_WRAP_S,be[t.wrapS]),l.texParameteri(e,l.TEXTURE_WRAP_T,be[t.wrapT]),(e===l.TEXTURE_3D||e===l.TEXTURE_2D_ARRAY)&&l.texParameteri(e,l.TEXTURE_WRAP_R,be[t.wrapR]),l.texParameteri(e,l.TEXTURE_MAG_FILTER,xe[t.magFilter]),l.texParameteri(e,l.TEXTURE_MIN_FILTER,xe[t.minFilter]),t.compareFunction&&(l.texParameteri(e,l.TEXTURE_COMPARE_MODE,l.COMPARE_REF_TO_TEXTURE),l.texParameteri(e,l.TEXTURE_COMPARE_FUNC,Se[t.compareFunction])),u.has(`EXT_texture_filter_anisotropic`)===!0){if(t.magFilter===1003||t.minFilter!==1005&&t.minFilter!==1008||t.type===1015&&u.has(`OES_texture_float_linear`)===!1)return;if(t.anisotropy>1||f.get(t).__currentAnisotropy){let n=u.get(`EXT_texture_filter_anisotropic`);l.texParameterf(e,n.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(t.anisotropy,p.getMaxAnisotropy())),f.get(t).__currentAnisotropy=t.anisotropy}}}function we(e,t){let n=!1;e.__webglInit===void 0&&(e.__webglInit=!0,t.addEventListener(`dispose`,re),ne(t));let r=t.source,i=S.get(r);i===void 0&&(i={},S.set(r,i));let a=he(t);if(a!==e.__cacheKey){i[a]===void 0&&(i[a]={texture:l.createTexture(),usedTimes:0},h.memory.textures++,n=!0),i[a].usedTimes++;let r=i[e.__cacheKey];r!==void 0&&(i[e.__cacheKey].usedTimes--,r.usedTimes===0&&le(t)),e.__cacheKey=a,e.__webglTexture=i[a].texture}return n}function Te(e,t,n){return Math.floor(Math.floor(e/n)/t)}function Ee(e,t,n,r){let i=e.updateRanges;if(i.length===0)d.texSubImage2D(l.TEXTURE_2D,0,0,0,t.width,t.height,n,r,t.data);else{i.sort((e,t)=>e.start-t.start);let a=0;for(let e=1;e<i.length;e++){let n=i[a],r=i[e],o=n.start+n.count,s=Te(r.start,t.width,4),c=Te(n.start,t.width,4);r.start<=o+1&&s===c&&Te(r.start+r.count-1,t.width,4)===s?n.count=Math.max(n.count,r.start+r.count-n.start):(++a,i[a]=r)}i.length=a+1;let o=d.getParameter(l.UNPACK_ROW_LENGTH),s=d.getParameter(l.UNPACK_SKIP_PIXELS),c=d.getParameter(l.UNPACK_SKIP_ROWS);d.pixelStorei(l.UNPACK_ROW_LENGTH,t.width);for(let e=0,a=i.length;e<a;e++){let a=i[e],o=Math.floor(a.start/4),s=Math.ceil(a.count/4),c=o%t.width,u=Math.floor(o/t.width),f=s;d.pixelStorei(l.UNPACK_SKIP_PIXELS,c),d.pixelStorei(l.UNPACK_SKIP_ROWS,u),d.texSubImage2D(l.TEXTURE_2D,0,c,u,f,1,n,r,t.data)}e.clearUpdateRanges(),d.pixelStorei(l.UNPACK_ROW_LENGTH,o),d.pixelStorei(l.UNPACK_SKIP_PIXELS,s),d.pixelStorei(l.UNPACK_SKIP_ROWS,c)}}function De(e,t,n){let r=l.TEXTURE_2D;(t.isDataArrayTexture||t.isCompressedArrayTexture)&&(r=l.TEXTURE_2D_ARRAY),t.isData3DTexture&&(r=l.TEXTURE_3D);let i=we(e,t),a=t.source;d.bindTexture(r,e.__webglTexture,l.TEXTURE0+n);let o=f.get(a);if(a.version!==o.__version||i===!0){if(d.activeTexture(l.TEXTURE0+n),!(typeof ImageBitmap<`u`&&t.image instanceof ImageBitmap)){let e=Vt.getPrimaries(Vt.workingColorSpace),n=t.colorSpace===``?null:Vt.getPrimaries(t.colorSpace),r=t.colorSpace===``||e===n?l.NONE:l.BROWSER_DEFAULT_WEBGL;d.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,t.flipY),d.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),d.pixelStorei(l.UNPACK_COLORSPACE_CONVERSION_WEBGL,r)}d.pixelStorei(l.UNPACK_ALIGNMENT,t.unpackAlignment);let e=O(t.image,!1,p.maxTextureSize);e=ze(t,e);let s=m.convert(t.format,t.colorSpace),c=m.convert(t.type),u=j(t.internalFormat,s,c,t.normalized,t.colorSpace,t.isVideoTexture);Ce(r,t);let f,h=t.mipmaps,g=t.isVideoTexture!==!0,_=o.__version===void 0||i===!0,v=a.dataReady,y=M(t,e);if(t.isDepthTexture)u=te(t.format===E,t.type),_&&(g?d.texStorage2D(l.TEXTURE_2D,1,u,e.width,e.height):d.texImage2D(l.TEXTURE_2D,0,u,e.width,e.height,0,s,c,null));else if(t.isDataTexture){if(h.length>0){g&&_&&d.texStorage2D(l.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let e=0,t=h.length;e<t;e++)f=h[e],g?v&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,f.width,f.height,s,c,f.data):d.texImage2D(l.TEXTURE_2D,e,u,f.width,f.height,0,s,c,f.data);t.generateMipmaps=!1}else g?(_&&d.texStorage2D(l.TEXTURE_2D,y,u,e.width,e.height),v&&Ee(t,e,s,c)):d.texImage2D(l.TEXTURE_2D,0,u,e.width,e.height,0,s,c,e.data)}else if(t.isCompressedTexture){if(t.isCompressedArrayTexture){g&&_&&d.texStorage3D(l.TEXTURE_2D_ARRAY,y,u,h[0].width,h[0].height,e.depth);for(let n=0,r=h.length;n<r;n++)if(f=h[n],t.format!==1023){if(s!==null){if(g){if(v){if(t.layerUpdates.size>0){let e=uc(f.width,f.height,t.format,t.type);for(let r of t.layerUpdates){let t=f.data.subarray(r*e/f.data.BYTES_PER_ELEMENT,(r+1)*e/f.data.BYTES_PER_ELEMENT);d.compressedTexSubImage3D(l.TEXTURE_2D_ARRAY,n,0,0,r,f.width,f.height,1,s,t)}}else d.compressedTexSubImage3D(l.TEXTURE_2D_ARRAY,n,0,0,0,f.width,f.height,e.depth,s,f.data)}}else d.compressedTexImage3D(l.TEXTURE_2D_ARRAY,n,u,f.width,f.height,e.depth,0,f.data,0,0)}else $e(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else g?v&&d.texSubImage3D(l.TEXTURE_2D_ARRAY,n,0,0,0,f.width,f.height,e.depth,s,c,f.data):d.texImage3D(l.TEXTURE_2D_ARRAY,n,u,f.width,f.height,e.depth,0,s,c,f.data);t.layerUpdates.size>0&&t.clearLayerUpdates()}else{g&&_&&d.texStorage2D(l.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let e=0,n=h.length;e<n;e++)f=h[e],t.format===1023?g?v&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,f.width,f.height,s,c,f.data):d.texImage2D(l.TEXTURE_2D,e,u,f.width,f.height,0,s,c,f.data):s===null?$e(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):g?v&&d.compressedTexSubImage2D(l.TEXTURE_2D,e,0,0,f.width,f.height,s,f.data):d.compressedTexImage2D(l.TEXTURE_2D,e,u,f.width,f.height,0,f.data)}}else if(t.isDataArrayTexture){if(g){if(_&&d.texStorage3D(l.TEXTURE_2D_ARRAY,y,u,e.width,e.height,e.depth),v){if(t.layerUpdates.size>0){let n=uc(e.width,e.height,t.format,t.type);for(let r of t.layerUpdates){let t=e.data.subarray(r*n/e.data.BYTES_PER_ELEMENT,(r+1)*n/e.data.BYTES_PER_ELEMENT);d.texSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,r,e.width,e.height,1,s,c,t)}t.clearLayerUpdates()}else d.texSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,0,e.width,e.height,e.depth,s,c,e.data)}}else d.texImage3D(l.TEXTURE_2D_ARRAY,0,u,e.width,e.height,e.depth,0,s,c,e.data)}else if(t.isData3DTexture)g?(_&&d.texStorage3D(l.TEXTURE_3D,y,u,e.width,e.height,e.depth),v&&d.texSubImage3D(l.TEXTURE_3D,0,0,0,0,e.width,e.height,e.depth,s,c,e.data)):d.texImage3D(l.TEXTURE_3D,0,u,e.width,e.height,e.depth,0,s,c,e.data);else if(t.isFramebufferTexture){if(_){if(g)d.texStorage2D(l.TEXTURE_2D,y,u,e.width,e.height);else{let t=e.width,n=e.height;for(let e=0;e<y;e++)d.texImage2D(l.TEXTURE_2D,e,u,t,n,0,s,c,null),t>>=1,n>>=1}}}else if(t.isHTMLTexture){if(`texElementImage2D`in l){let n=l.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),e.parentNode!==n){n.appendChild(e),b.add(t),n.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(l.texElementImage2D.length===3)l.texElementImage2D(l.TEXTURE_2D,l.RGBA8,e);else{let t=l.RGBA,n=l.RGBA,r=l.UNSIGNED_BYTE;l.texElementImage2D(l.TEXTURE_2D,0,t,n,r,e)}l.texParameteri(l.TEXTURE_2D,l.TEXTURE_MIN_FILTER,l.LINEAR),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_S,l.CLAMP_TO_EDGE),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_T,l.CLAMP_TO_EDGE)}}else if(h.length>0){if(g&&_){let e=Be(h[0]);d.texStorage2D(l.TEXTURE_2D,y,u,e.width,e.height)}for(let e=0,t=h.length;e<t;e++)f=h[e],g?v&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,s,c,f):d.texImage2D(l.TEXTURE_2D,e,u,s,c,f);t.generateMipmaps=!1}else if(g){if(_){let t=Be(e);d.texStorage2D(l.TEXTURE_2D,y,u,t.width,t.height)}v&&d.texSubImage2D(l.TEXTURE_2D,0,0,0,s,c,e)}else d.texImage2D(l.TEXTURE_2D,0,u,s,c,e);k(t)&&t.mipmapsAutoUpdate===!0&&A(r),o.__version=a.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function Oe(e,t,n){if(t.image.length!==6)return;let r=we(e,t),i=t.source;d.bindTexture(l.TEXTURE_CUBE_MAP,e.__webglTexture,l.TEXTURE0+n);let a=f.get(i);if(i.version!==a.__version||r===!0){d.activeTexture(l.TEXTURE0+n);let e=Vt.getPrimaries(Vt.workingColorSpace),o=t.colorSpace===``?null:Vt.getPrimaries(t.colorSpace),s=t.colorSpace===``||e===o?l.NONE:l.BROWSER_DEFAULT_WEBGL;d.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,t.flipY),d.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),d.pixelStorei(l.UNPACK_ALIGNMENT,t.unpackAlignment),d.pixelStorei(l.UNPACK_COLORSPACE_CONVERSION_WEBGL,s);let c=t.isCompressedTexture||t.image[0].isCompressedTexture,u=t.image[0]&&t.image[0].isDataTexture,f=[];for(let e=0;e<6;e++)!c&&!u?f[e]=O(t.image[e],!0,p.maxCubemapSize):f[e]=u?t.image[e].image:t.image[e],f[e]=ze(t,f[e]);let h=f[0],g=m.convert(t.format,t.colorSpace),_=m.convert(t.type),v=j(t.internalFormat,g,_,t.normalized,t.colorSpace),y=t.isVideoTexture!==!0,b=a.__version===void 0||r===!0,x=i.dataReady,S=M(t,h);Ce(l.TEXTURE_CUBE_MAP,t);let C;if(t.isDepthTexture){if(v=te(t.format===E,t.type),b){if(y)d.texStorage2D(l.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let e=0;e<6;e++)d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,h.width,h.height,0,g,_,null)}}else if(c){y&&b&&d.texStorage2D(l.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let e=0;e<6;e++){C=f[e].mipmaps;for(let n=0;n<C.length;n++){let r=C[n];t.format===1023?y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,g,_,r.data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,v,r.width,r.height,0,g,_,r.data):g===null?$e(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&d.compressedTexSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,g,r.data):d.compressedTexImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,v,r.width,r.height,0,r.data)}}}else{if(C=t.mipmaps,y&&b){C.length>0&&S++;let e=Be(f[0]);d.texStorage2D(l.TEXTURE_CUBE_MAP,S,v,e.width,e.height)}for(let e=0;e<6;e++)if(u){y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,f[e].width,f[e].height,g,_,f[e].data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,f[e].width,f[e].height,0,g,_,f[e].data);for(let t=0;t<C.length;t++){let n=C[t].image[e].image;y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,n.width,n.height,g,_,n.data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,v,n.width,n.height,0,g,_,n.data)}}else{y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,g,_,f[e]):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,g,_,f[e]);for(let t=0;t<C.length;t++){let n=C[t];y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,g,_,n.image[e]):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,v,g,_,n.image[e])}}}k(t)&&t.mipmapsAutoUpdate===!0&&A(l.TEXTURE_CUBE_MAP),a.__version=i.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function ke(e,t,n,r,i,a){let o=m.convert(n.format,n.colorSpace),s=m.convert(n.type),c=j(n.internalFormat,o,s,n.normalized,n.colorSpace),u=f.get(t),p=f.get(n);if(p.__renderTarget=t,!u.__hasExternalTextures){let e=Math.max(1,t.width>>a),n=Math.max(1,t.height>>a);i===l.TEXTURE_3D||i===l.TEXTURE_2D_ARRAY?d.texImage3D(i,a,c,e,n,t.depth,0,o,s,null):d.texImage2D(i,a,c,e,n,0,o,s,null)}d.bindFramebuffer(l.FRAMEBUFFER,e),I(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,r,i,p.__webglTexture,0,Le(t)):(i===l.TEXTURE_2D||i>=l.TEXTURE_CUBE_MAP_POSITIVE_X&&i<=l.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&l.framebufferTexture2D(l.FRAMEBUFFER,r,i,p.__webglTexture,a),d.bindFramebuffer(l.FRAMEBUFFER,null)}function Ae(e,t,n){if(l.bindRenderbuffer(l.RENDERBUFFER,e),t.depthBuffer){let r=t.depthTexture,i=r&&r.isDepthTexture?r.type:null,a=te(t.stencilBuffer,i),o=t.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;I(t)?g.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,Le(t),a,t.width,t.height):n?l.renderbufferStorageMultisample(l.RENDERBUFFER,Le(t),a,t.width,t.height):l.renderbufferStorage(l.RENDERBUFFER,a,t.width,t.height),l.framebufferRenderbuffer(l.FRAMEBUFFER,o,l.RENDERBUFFER,e)}else{let e=t.textures;for(let r=0;r<e.length;r++){let i=e[r],a=m.convert(i.format,i.colorSpace),o=m.convert(i.type),s=j(i.internalFormat,a,o,i.normalized,i.colorSpace);I(t)?g.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,Le(t),s,t.width,t.height):n?l.renderbufferStorageMultisample(l.RENDERBUFFER,Le(t),s,t.width,t.height):l.renderbufferStorage(l.RENDERBUFFER,s,t.width,t.height)}}l.bindRenderbuffer(l.RENDERBUFFER,null)}function je(e,t,n){let r=t.isWebGLCubeRenderTarget===!0;if(d.bindFramebuffer(l.FRAMEBUFFER,e),!(t.depthTexture&&t.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let i=f.get(t.depthTexture);i.__renderTarget=t;let a=r?t.depthTexture.image[0]:t.depthTexture.image;i.__webglTexture&&a.width===t.width&&a.height===t.height||(a.width=t.width,a.height=t.height,t.depthTexture.needsUpdate=!0),r?ye(t.depthTexture,0):ge(t.depthTexture,0);let o=i.__webglTexture,s=Le(t),c=r?l.TEXTURE_CUBE_MAP_POSITIVE_X+n:l.TEXTURE_2D,u=t.depthTexture.format===1027?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;if(t.depthTexture.format===1026)I(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,u,c,o,0,s):l.framebufferTexture2D(l.FRAMEBUFFER,u,c,o,0);else if(t.depthTexture.format===1027)I(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,u,c,o,0,s):l.framebufferTexture2D(l.FRAMEBUFFER,u,c,o,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function Me(e){let t=f.get(e),n=e.isWebGLCubeRenderTarget===!0;if(t.__boundDepthTexture!==e.depthTexture){let n=e.depthTexture;if(t.__depthDisposeCallback&&t.__depthDisposeCallback(),n){let e=()=>{delete t.__boundDepthTexture,delete t.__depthDisposeCallback,n.removeEventListener(`dispose`,e)};n.addEventListener(`dispose`,e),t.__depthDisposeCallback=e}t.__boundDepthTexture=n}if(e.depthTexture&&!t.__autoAllocateDepthBuffer){if(n)for(let n=0;n<6;n++)je(t.__webglFramebuffer[n],e,n);else e.texture.mipmaps.length>0?je(t.__webglFramebuffer[0],e,0):je(t.__webglFramebuffer,e,0)}else if(n){t.__webglDepthbuffer=[];for(let n=0;n<6;n++)if(d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer[n]),t.__webglDepthbuffer[n]===void 0)t.__webglDepthbuffer[n]=l.createRenderbuffer(),Ae(t.__webglDepthbuffer[n],e,!1);else{let r=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,i=t.__webglDepthbuffer[n];l.bindRenderbuffer(l.RENDERBUFFER,i),l.framebufferRenderbuffer(l.FRAMEBUFFER,r,l.RENDERBUFFER,i)}}else if(e.texture.mipmaps.length>0?d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer[0]):d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer),t.__webglDepthbuffer===void 0)t.__webglDepthbuffer=l.createRenderbuffer(),Ae(t.__webglDepthbuffer,e,!1);else{let n=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,r=t.__webglDepthbuffer;l.bindRenderbuffer(l.RENDERBUFFER,r),l.framebufferRenderbuffer(l.FRAMEBUFFER,n,l.RENDERBUFFER,r)}d.bindFramebuffer(l.FRAMEBUFFER,null)}function Ne(e,t,n){let r=f.get(e);t!==void 0&&ke(r.__webglFramebuffer,e,e.texture,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,0),n!==void 0&&Me(e)}function Pe(e){let t=e.texture,n=f.get(e),r=f.get(t);e.addEventListener(`dispose`,ie),ne(e);let i=e.textures,a=e.isWebGLCubeRenderTarget===!0,o=i.length>1;if(o||(r.__webglTexture===void 0&&(r.__webglTexture=l.createTexture()),r.__version=t.version,h.memory.textures++),a){n.__webglFramebuffer=[];for(let e=0;e<6;e++)if(t.mipmaps.length>0){n.__webglFramebuffer[e]=[];for(let r=0;r<t.mipmaps.length;r++)n.__webglFramebuffer[e][r]=l.createFramebuffer()}else n.__webglFramebuffer[e]=l.createFramebuffer()}else{if(t.mipmaps.length>0){n.__webglFramebuffer=[];for(let e=0;e<t.mipmaps.length;e++)n.__webglFramebuffer[e]=l.createFramebuffer()}else n.__webglFramebuffer=l.createFramebuffer();if(o)for(let e=0,t=i.length;e<t;e++){let t=f.get(i[e]);t.__webglTexture===void 0&&(t.__webglTexture=l.createTexture(),h.memory.textures++)}if(e.samples>0&&I(e)===!1){n.__webglMultisampledFramebuffer=l.createFramebuffer(),n.__webglColorRenderbuffer=[],d.bindFramebuffer(l.FRAMEBUFFER,n.__webglMultisampledFramebuffer);for(let t=0;t<i.length;t++){let r=i[t];n.__webglColorRenderbuffer[t]=l.createRenderbuffer(),l.bindRenderbuffer(l.RENDERBUFFER,n.__webglColorRenderbuffer[t]);let a=m.convert(r.format,r.colorSpace),o=m.convert(r.type),s=j(r.internalFormat,a,o,r.normalized,r.colorSpace,e.isXRRenderTarget===!0),c=Le(e);l.renderbufferStorageMultisample(l.RENDERBUFFER,c,s,e.width,e.height),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+t,l.RENDERBUFFER,n.__webglColorRenderbuffer[t])}l.bindRenderbuffer(l.RENDERBUFFER,null),e.depthBuffer&&(n.__webglDepthRenderbuffer=l.createRenderbuffer(),Ae(n.__webglDepthRenderbuffer,e,!0)),d.bindFramebuffer(l.FRAMEBUFFER,null)}}if(a){d.bindTexture(l.TEXTURE_CUBE_MAP,r.__webglTexture),Ce(l.TEXTURE_CUBE_MAP,t);for(let r=0;r<6;r++)if(t.mipmaps.length>0)for(let i=0;i<t.mipmaps.length;i++)ke(n.__webglFramebuffer[r][i],e,t,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+r,i);else ke(n.__webglFramebuffer[r],e,t,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+r,0);k(t)?A(l.TEXTURE_CUBE_MAP):t.mipmaps.length>0&&l.texParameteri(l.TEXTURE_CUBE_MAP,l.TEXTURE_MAX_LEVEL,t.mipmaps.length-1),d.unbindTexture()}else if(o){for(let t=0,r=i.length;t<r;t++){let r=i[t],a=f.get(r),o=l.TEXTURE_2D;(e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(o=e.isWebGL3DRenderTarget?l.TEXTURE_3D:l.TEXTURE_2D_ARRAY),d.bindTexture(o,a.__webglTexture),Ce(o,r),ke(n.__webglFramebuffer,e,r,l.COLOR_ATTACHMENT0+t,o,0),k(r)&&A(o)}d.unbindTexture()}else{let i=l.TEXTURE_2D;if((e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(i=e.isWebGL3DRenderTarget?l.TEXTURE_3D:l.TEXTURE_2D_ARRAY),d.bindTexture(i,r.__webglTexture),Ce(i,t),t.mipmaps.length>0)for(let r=0;r<t.mipmaps.length;r++)ke(n.__webglFramebuffer[r],e,t,l.COLOR_ATTACHMENT0,i,r);else ke(n.__webglFramebuffer,e,t,l.COLOR_ATTACHMENT0,i,0);k(t)?A(i):t.mipmaps.length>0&&l.texParameteri(i,l.TEXTURE_MAX_LEVEL,t.mipmaps.length-1),d.unbindTexture()}e.depthBuffer&&Me(e)}function F(e){let t=e.textures;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(k(r)&&r.mipmapsAutoUpdate===!0){let t=ee(e),n=f.get(r).__webglTexture;d.bindTexture(t,n),A(t),d.unbindTexture()}}}let Fe=[];function Ie(e){if(e.samples>0){if(I(e)===!1){let t=e.textures,n=e.width,r=e.height,i=l.COLOR_BUFFER_BIT,a=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,o=f.get(e),s=t.length>1;if(s)for(let e=0;e<t.length;e++)d.bindFramebuffer(l.FRAMEBUFFER,o.__webglMultisampledFramebuffer),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.RENDERBUFFER,null),d.bindFramebuffer(l.FRAMEBUFFER,o.__webglFramebuffer),l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.TEXTURE_2D,null,0);d.bindFramebuffer(l.READ_FRAMEBUFFER,o.__webglMultisampledFramebuffer),e.texture.mipmaps.length>0?d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglFramebuffer[0]):d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglFramebuffer);for(let c=0;c<t.length;c++){if(e.resolveDepthBuffer&&(e.depthBuffer&&(i|=l.DEPTH_BUFFER_BIT),e.stencilBuffer&&e.resolveStencilBuffer&&(i|=l.STENCIL_BUFFER_BIT)),s){l.framebufferRenderbuffer(l.READ_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.RENDERBUFFER,o.__webglColorRenderbuffer[c]);let e=f.get(t[c]).__webglTexture;l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,e,0)}l.blitFramebuffer(0,0,n,r,0,0,n,r,i,l.NEAREST),_===!0&&(Fe.length=0,Fe.push(l.COLOR_ATTACHMENT0+c),e.depthBuffer&&e.storeMultisampledDepthBuffer===!1&&Fe.push(a),l.invalidateFramebuffer(l.READ_FRAMEBUFFER,Fe))}if(d.bindFramebuffer(l.READ_FRAMEBUFFER,null),d.bindFramebuffer(l.DRAW_FRAMEBUFFER,null),s)for(let e=0;e<t.length;e++){d.bindFramebuffer(l.FRAMEBUFFER,o.__webglMultisampledFramebuffer),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.RENDERBUFFER,o.__webglColorRenderbuffer[e]);let n=f.get(t[e]).__webglTexture;d.bindFramebuffer(l.FRAMEBUFFER,o.__webglFramebuffer),l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.TEXTURE_2D,n,0)}d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglMultisampledFramebuffer)}else if(e.depthBuffer&&e.storeMultisampledDepthBuffer===!1&&_){let t=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;l.invalidateFramebuffer(l.DRAW_FRAMEBUFFER,[t])}}}function Le(e){return Math.min(p.maxSamples,e.samples)}function I(e){let t=f.get(e);return e.samples>0&&u.has(`WEBGL_multisampled_render_to_texture`)===!0&&t.__useRenderToTexture!==!1}function Re(e){let t=h.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}function ze(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(Vt.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&$e(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):et(`WebGLTextures: Unsupported texture color space:`,n)),t}function Be(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=me,this.resetTextureUnits=de,this.getTextureUnits=fe,this.setTextureUnits=pe,this.setTexture2D=ge,this.setTexture2DArray=_e,this.setTexture3D=ve,this.setTextureCube=ye,this.rebindTextures=Ne,this.setupRenderTarget=Pe,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=Ie,this.setupDepthRenderbuffer=Me,this.setupFrameBufferTexture=ke,this.useMultisampledRTT=I,this.dispose=se}function ud(e,t){function n(n,r=``){let i,a=Vt.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var dd=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fd=`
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

}`,pd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ua(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Xo({vertexShader:dd,fragmentShader:fd,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new wi(new Fo(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},md=class extends it{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,u=null,d=null,f=null,p=null,h=null,g=typeof XRWebGLBinding<`u`,_=new pd,v={},b=t.getContextAttributes(),x=null,S=null,C=[],D=[],O=new L,k=null,A=null,ee=new Is;ee.viewport=new Qt;let j=new Is;j.viewport=new Qt;let te=[ee,j],M=new Gs,ne=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new Nn,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new Nn,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new Nn,C[e]=t),t.getHandSpace()};function re(e){let t=D.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ie(){r.removeEventListener(`select`,re),r.removeEventListener(`selectstart`,re),r.removeEventListener(`selectend`,re),r.removeEventListener(`squeeze`,re),r.removeEventListener(`squeezestart`,re),r.removeEventListener(`squeezeend`,re),r.removeEventListener(`end`,ie),r.removeEventListener(`inputsourceschange`,ae);for(let e=0;e<C.length;e++){let t=D[e];t!==null&&(D[e]=null,C[e].disconnect(t))}ne=null,N=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,P.stop(),n.isPresenting=!1,e.setPixelRatio(k),e.setSize(O.width,O.height,!1),A!==null){let e=A.camera;e.fov=A.fov,e.zoom=A.zoom,e.updateProjectionMatrix(),A=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&$e(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&$e(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return h},this.getSession=function(){return r},this.setSession=async function(u){if(r=u,r!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,re),r.addEventListener(`selectstart`,re),r.addEventListener(`selectend`,re),r.addEventListener(`squeeze`,re),r.addEventListener(`squeezestart`,re),r.addEventListener(`squeezeend`,re),r.addEventListener(`end`,ie),r.addEventListener(`inputsourceschange`,ae),b.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(O),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;b.depth&&(o=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=b.stencil?E:T,a=b.stencil?y:m);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new en(f.textureWidth,f.textureHeight,{format:w,type:l,depthTexture:new ca(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new en(p.framebufferWidth,p.framebufferHeight,{format:w,type:l,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),P.setContext(r),P.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function ae(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=D.indexOf(n);r>=0&&(D[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=D.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=D.length){D.push(n),r=e;break}else if(D[e]===null){D[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function oe(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),M.near=j.near=ee.near=t,M.far=j.far=ee.far=n,(ne!==M.near||N!==M.far)&&(r.updateRenderState({depthNear:M.near,depthFar:M.far}),ne=M.near,N=M.far),M.layers.mask=e.layers.mask|6,ee.layers.mask=M.layers.mask&-5,j.layers.mask=M.layers.mask&-3;let i=e.parent,a=M.cameras;oe(M,i);for(let e=0;e<a.length;e++)oe(a[e],i);M.projectionMatrix.copy(ee.projectionMatrix),M.projectionMatrixInverse.copy(ee.projectionMatrixInverse),A===null&&e.isPerspectiveCamera&&(A={camera:e,fov:e.fov,zoom:e.zoom}),se(e,M,i)};function se(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=ct*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(M)},this.getCameraTexture=function(e){return v[e]};let ce=null;function le(t,i){if(u=i.getViewerPose(c||a),h=i,u!==null){let t=u.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==M.cameras.length&&(M.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=te[n];o===void 0&&(o=new Is,o.layers.enable(n),o.viewport=new Qt,te[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(M.matrix.copy(o.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),i===!0&&M.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new ua,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=D[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ce&&ce(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),h=null}let P=new fc;P.setAnimationLoop(le),this.setAnimationLoop=function(e){ce=e},this.dispose=function(){}}},hd=new rn,gd=new It;gd.set(-1,0,0,0,1,0,0,0,1);function _d(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,Ko(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(hd.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(gd),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function vd(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=o[e],r=h(t,s),i=n%16,a=i%r.boundary,l=i+a;n+=a,l!==0&&16-l<r.storage&&(n+=16-l),e===0&&(c=n),n+=r.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?$e(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):$e(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var yd=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),bd=null;function xd(){return bd===null&&(bd=new Di(yd,16,16,k,g),bd.name=`DFG_LUT`,bd.minFilter=o,bd.magFilter=o,bd.wrapS=t,bd.wrapT=t,bd.generateMipmaps=!1,bd.needsUpdate=!0),bd}var Sd=class{constructor(e={}){let{canvas:t=Ye(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:u=!1,powerPreference:d=`default`,failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:h=!1,outputBufferType:b=l}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);x=n.getContextAttributes().alpha}else x=a;let S=b,C=new Set([ee,A,O]),w=new Set([l,m,f,y,_,v]),T=new Uint32Array(4),E=new Int32Array(4),D={textures:[],min:[],max:[],resolution:[]},k=null,j=null,te=[],M=[],ne=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,re=!1,ie=null,ae=null,oe=null,se=null;this._outputColorSpace=ze;let ce=0,le=0,P=null,ue=-1,de=null,fe=new Qt,pe=new Qt,me=null,he=new B(0),ge=0,_e=t.width,ve=t.height,ye=1,be=null,xe=null,Se=new Qt(0,0,_e,ve),Ce=new Qt(0,0,_e,ve),we=!1,Te=new Bi,Ee=new Hi,De=!1,Oe=!1,ke=new rn,Ae=new R,je=new Qt,Me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ne=!1;function Pe(){return P===null?ye:1}let F=n;function Fe(e,n){return t.getContext(e,n)}let Ie,Le,I,Re,Be,Ve,He,Ue,We,Ke,qe,Je,Xe,Qe,tt,rt,it,at,ot,st,ct,lt,ut;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:u,powerPreference:d,failIfMajorPerformanceCaveat:p};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,pt,!1),t.addEventListener(`webglcontextrestored`,mt,!1),t.addEventListener(`webglcontextcreationerror`,ht,!1),F===null){let t=`webgl2`;if(F=Fe(t,e),F===null)throw Fe(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}dt()}catch(e){throw t.removeEventListener(`webglcontextlost`,pt,!1),t.removeEventListener(`webglcontextrestored`,mt,!1),t.removeEventListener(`webglcontextcreationerror`,ht,!1),et(`WebGLRenderer: `+e.message),e}function dt(){Ie=new Hc(F),Ie.init(),ct=new ud(F,Ie),Le=new Sc(F,Ie,e,ct),I=new cd(F,Ie),Le.reversedDepthBuffer&&h&&I.buffers.depth.setReversed(!0),ae=F.createFramebuffer(),oe=F.createFramebuffer(),se=F.createFramebuffer(),Re=new Gc(F),Be=new Hu,Ve=new ld(F,Ie,I,Be,Le,ct,Re),He=new Vc(N),Ue=new pc(F),lt=new bc(F,Ue),We=new Uc(F,Ue,Re,lt),Ke=new qc(F,We,Ue,lt,Re),at=new Kc(F,Le,Ve),tt=new Cc(Be),qe=new Vu(N,He,Ie,Le,lt,tt),Je=new _d(N,Be),Xe=new Ku,Qe=new $u(Ie),it=new yc(N,He,I,Ke,x,s),rt=new sd(N,Ke,Le),ut=new vd(F,Re,Le,I),ot=new xc(F,Ie,Re),st=new Wc(F,Ie,Re),Re.programs=qe.programs,N.capabilities=Le,N.extensions=Ie,N.properties=Be,N.renderLists=Xe,N.shadowMap=rt,N.state=I,N.info=Re}S!==1009&&(ne=new Yc(S,t.width,t.height,o,r,i));let ft=new md(N,F);this.xr=ft,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let e=Ie.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Ie.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ye},this.setPixelRatio=function(e){e!==void 0&&(ye=e,this.setSize(_e,ve,!1))},this.getSize=function(e){return e.set(_e,ve)},this.setSize=function(e,n,r=!0){ft.isPresenting?$e(`WebGLRenderer: Can't change size while VR device is presenting.`):(_e=e,ve=n,t.width=Math.floor(e*ye),t.height=Math.floor(n*ye),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),ne!==null&&ne.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(_e*ye,ve*ye).floor()},this.setDrawingBufferSize=function(e,n,r){_e=e,ve=n,ye=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(S===1009)et(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){$e(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}ne.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(fe)},this.getViewport=function(e){return e.copy(Se)},this.setViewport=function(e,t,n,r){e.isVector4?Se.set(e.x,e.y,e.z,e.w):Se.set(e,t,n,r),I.viewport(fe.copy(Se).multiplyScalar(Pe()).round())},this.getScissor=function(e){return e.copy(Ce)},this.setScissor=function(e,t,n,r){e.isVector4?Ce.set(e.x,e.y,e.z,e.w):Ce.set(e,t,n,r),I.scissor(pe.copy(Ce).multiplyScalar(Pe()).round())},this.getScissorTest=function(){return we},this.setScissorTest=function(e){I.setScissorTest(we=e)},this.setOpaqueSort=function(e){be=e},this.setTransparentSort=function(e){xe=e},this.getClearColor=function(e){return e.copy(it.getClearColor())},this.setClearColor=function(){it.setClearColor(...arguments)},this.getClearAlpha=function(){return it.getClearAlpha()},this.setClearAlpha=function(){it.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(P!==null){let t=P.texture.format;e=C.has(t)}if(e){let e=P.texture.type,t=w.has(e),n=it.getClearColor(),r=it.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(T[0]=i,T[1]=a,T[2]=o,T[3]=r,F.clearBufferuiv(F.COLOR,0,T)):(E[0]=i,E[1]=a,E[2]=o,E[3]=r,F.clearBufferiv(F.COLOR,0,E))}else r|=F.COLOR_BUFFER_BIT}t&&(r|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),r!==0&&F.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),ie=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,pt,!1),t.removeEventListener(`webglcontextrestored`,mt,!1),t.removeEventListener(`webglcontextcreationerror`,ht,!1),it.dispose(),Xe.dispose(),Qe.dispose(),Ve.dispose(),Be.dispose(),He.dispose(),Ke.dispose(),We.dispose(),lt.dispose(),ut.dispose(),qe.dispose(),ft.dispose(),ft.removeEventListener(`sessionstart`,St),ft.removeEventListener(`sessionend`,Ct),wt.stop()};function pt(e){e.preventDefault(),Ze(`WebGLRenderer: Context Lost.`),re=!0}function mt(){Ze(`WebGLRenderer: Context Restored.`),re=!1;let e=Re.autoReset,t=rt.enabled,n=rt.autoUpdate,r=rt.needsUpdate,i=rt.type;dt(),Re.autoReset=e,rt.enabled=t,rt.autoUpdate=n,rt.needsUpdate=r,rt.type=i}function ht(e){et(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function gt(e){let t=e.target;t.removeEventListener(`dispose`,gt),_t(t)}function _t(e){vt(e),Be.remove(e)}function vt(e){let t=Be.get(e).programs;t!==void 0&&(t.forEach(function(e){qe.releaseProgram(e)}),e.isShaderMaterial&&qe.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Me);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=Pt(e,t,n,r,i);I.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=We.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;lt.setup(i,r,s,n,c);let h,g=ot;if(c!==null&&(h=Ue.get(c),g=st,g.setIndex(h)),i.isMesh)r.wireframe===!0?(I.setLineWidth(r.wireframeLinewidth*Pe()),g.setMode(F.LINES)):g.setMode(F.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),I.setLineWidth(e*Pe()),i.isLineSegments?g.setMode(F.LINES):i.isLineLoop?g.setMode(F.LINE_LOOP):g.setMode(F.LINE_STRIP)}else i.isPoints?g.setMode(F.POINTS):i.isSprite&&g.setMode(F.TRIANGLES);if(i.isBatchedMesh){if(Ie.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Ue.get(c).bytesPerElement:1,o=Be.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(F,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function yt(e,t,n,r){ie!==null&&e.isNodeMaterial&&ie.setObject(r,e),De===!0&&tt.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,jt(e,t,r),e.side=0,e.needsUpdate=!0,jt(e,t,r),e.side=2):jt(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),ie!==null&&ie.renderStart(e,t,n),j=Qe.get(n),j.init(t),M.push(j),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),j.setupLights(),ie!==null&&ie.updateLights(j.state.lightsArray),Oe=this.localClippingEnabled,De=tt.init(this.clippingPlanes,Oe),De===!0&&tt.setGlobalState(this.clippingPlanes,t),ie!==null&&rt.render(j.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];yt(o,n,t,e),r.add(o)}else yt(i,n,t,e),r.add(i)}}),j=M.pop(),ie!==null&&ie.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=Be.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Ie.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let bt=null;function xt(e){bt&&bt(e)}function St(){wt.stop()}function Ct(){wt.start()}let wt=new fc;wt.setAnimationLoop(xt),typeof self<`u`&&wt.setContext(self),this.setAnimationLoop=function(e){bt=e,ft.setAnimationLoop(e),e===null?wt.stop():wt.start()},ft.addEventListener(`sessionstart`,St),ft.addEventListener(`sessionend`,Ct),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){et(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(re===!0)return;ie!==null&&ie.renderStart(e,t);let n=ft.enabled===!0&&ft.isPresenting===!0,r=ne!==null&&(P===null||n)&&ne.begin(N,P);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),ft.enabled===!0&&ft.isPresenting===!0&&(ne===null||ne.isCompositing()===!1)&&(ft.cameraAutoUpdate===!0&&ft.updateCamera(t),t=ft.getCamera()),e.isScene===!0&&e.onBeforeRender(N,e,t,P),j=Qe.get(e,M.length),j.init(t),j.state.textureUnits=Ve.getTextureUnits(),M.push(j),ke.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?Ee.setFromArrayCamera(t):Te.setFromProjectionMatrix(ke,Ge,t.reversedDepth),Oe=this.localClippingEnabled,De=tt.init(this.clippingPlanes,Oe),k=Xe.get(e,te.length),k.init(),te.push(k),this.info.render.frame++,ft.enabled===!0&&ft.isPresenting===!0){let e=N.xr.getDepthSensingMesh();e!==null&&Tt(e,t,-1/0,N.sortObjects)}Tt(e,t,0,N.sortObjects),k.finish(),ie!==null&&ie.updateLights(j.state.lightsArray),N.sortObjects===!0&&k.sort(be,xe),Ne=ft.enabled===!1||ft.isPresenting===!1||ft.hasDepthSensing()===!1,Ne&&it.addToRenderList(k,e),this.info.autoReset===!0&&this.info.reset(),De===!0&&tt.beginShadows();let i=j.state.shadowsArray;if(rt.render(i,e,t),De===!0&&tt.endShadows(),(r&&ne.hasRenderPass())===!1){let n=k.opaque,r=k.transmissive;if(j.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++){let a=i[t];Dt(n,r,e,a)}Ne&&it.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];Et(k,e,n,n.viewport)}}else r.length>0&&Dt(n,r,e,t),Ne&&it.render(e),Et(k,e,t)}P!==null&&le===0&&(Ve.updateMultisampleRenderTarget(P),Ve.updateRenderTargetMipmap(P)),r&&ne.end(N),e.isScene===!0&&e.onAfterRender(N,e,t),lt.resetDefaultState(),ue=-1,de=null,M.pop(),M.length>0?(j=M[M.length-1],Ve.setTextureUnits(j.state.textureUnits),De===!0&&tt.setGlobalState(N.clippingPlanes,j.state.camera)):j=null,te.pop(),k=te.length>0?te[te.length-1]:null,ie!==null&&ie.renderEnd()};function Tt(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)j.pushLight(e),e.castShadow&&j.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?Ee:Te;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&je.setFromMatrixPosition(e.matrixWorld).applyMatrix4(ke);let i=Ke.update(e),a=e.material;a.visible&&k.push(e,i,a,n,je.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?Ee:Te;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=Ke.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),je.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),je.copy(e.boundingSphere.center)),je.applyMatrix4(e.matrixWorld).applyMatrix4(ke)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&k.push(e,i,c,n,je.z,s,t)}}else a.visible&&k.push(e,i,a,n,je.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)Tt(i[e],t,n,r)}function Et(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;j.setupLightsView(n),De===!0&&tt.setGlobalState(N.clippingPlanes,n),r&&I.viewport(fe.copy(r)),i.length>0&&Ot(i,t,n),a.length>0&&Ot(a,t,n),o.length>0&&Ot(o,t,n),I.buffers.depth.setTest(!0),I.buffers.depth.setMask(!0),I.buffers.color.setMask(!0),I.setPolygonOffset(!1)}function Dt(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(j.state.transmissionRenderTarget[r.id]===void 0){let e=Ie.has(`EXT_color_buffer_half_float`)||Ie.has(`EXT_color_buffer_float`);j.state.transmissionRenderTarget[r.id]=new en(1,1,{generateMipmaps:!0,type:e?g:l,minFilter:c,samples:Math.max(4,Le.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Vt.workingColorSpace})}let a=j.state.transmissionRenderTarget[r.id],o=r.viewport||fe;a.setSize(o.z*N.transmissionResolutionScale,o.w*N.transmissionResolutionScale);let s=N.getRenderTarget(),u=N.getActiveCubeFace(),d=N.getActiveMipmapLevel();N.setRenderTarget(a),N.getClearColor(he),ge=N.getClearAlpha(),ge<1&&N.setClearColor(16777215,.5),N.clear(),Ne&&it.render(n);let f=N.toneMapping;N.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),j.setupLightsView(r),De===!0&&tt.setGlobalState(N.clippingPlanes,r),Ot(e,n,r),Ve.updateMultisampleRenderTarget(a),Ve.updateRenderTargetMipmap(a),Ie.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,kt(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(Ve.updateMultisampleRenderTarget(a),Ve.updateRenderTargetMipmap(a))}N.setRenderTarget(s,u,d),N.setClearColor(he,ge),p!==void 0&&(r.viewport=p),N.toneMapping=f}function Ot(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&kt(o,t,n,s,l,c)}}function kt(e,t,n,r,i,a){ie!==null&&i.isNodeMaterial&&ie.setObject(e,i),e.onBeforeRender(N,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(N,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=2):N.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(N,t,n,r,i,a)}function At(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function jt(e,t,n){t.isScene!==!0&&(t=Me);let r=Be.get(e),i=j.state.lights,a=j.state.shadowsArray,o=i.state.version,s=qe.getParameters(e,i.state,a,t,n,j.state.lightProbeGridArray),c=qe.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=He.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,gt),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Nt(e,s),d}else s.uniforms=qe.getUniforms(e),ie!==null&&e.isNodeMaterial&&ie.build(e,n,s),e.onBeforeCompile(s,N),d=qe.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=tt.uniform),Nt(e,s),r.needsLights=It(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=At(j.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function Mt(e,t,n,r,i){let a=Be.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=jt(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function L(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=iu.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Nt(e,t){let n=Be.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Pt(e,t,n,r,i){t.isScene!==!0&&(t=Me),Ve.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=P===null?N.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Vt.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=He.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(h=N.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=Be.get(r),y=j.state.lights;if(De===!0&&(Oe===!0||e!==de)){let t=e===de&&r.id===ue;tt.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==tt.numPlanes||v.numIntersection!==tt.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===At(j.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?Mt(r,t,i,s,h):jt(r,t,i),ie&&r.isNodeMaterial&&ie.onUpdateProgram(r,S,v));let C=!1,w=!1,T=!1,E=S.getUniforms(),O=v.uniforms;if(I.useProgram(S.program)&&(C=!0,w=!0,T=!0),r.id!==ue&&(ue=r.id,w=!0),C||de!==e){I.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),E.setValue(F,`projectionMatrix`,e.projectionMatrix),E.setValue(F,`viewMatrix`,e.matrixWorldInverse);let t=E.map.cameraPosition;t!==void 0&&t.setValue(F,Ae.setFromMatrixPosition(e.matrixWorld)),Le.logarithmicDepthBuffer&&E.setValue(F,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&E.setValue(F,`isOrthographic`,e.isOrthographicCamera===!0),de!==e&&(de=e,w=!0,T=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&E.setValue(F,`sunShadowMap`,y.state.sunShadowMap,Ve),y.state.directionalShadowMap.length>0&&E.setValue(F,`directionalShadowMap`,y.state.directionalShadowMap,Ve),y.state.spotShadowMap.length>0&&E.setValue(F,`spotShadowMap`,y.state.spotShadowMap,Ve),y.state.pointShadowMap.length>0&&E.setValue(F,`pointShadowMap`,y.state.pointShadowMap,Ve)),i.isSkinnedMesh){E.setOptional(F,i,`bindMatrix`),E.setOptional(F,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),E.setValue(F,`boneTexture`,e.boneTexture,Ve))}i.isBatchedMesh&&(E.setOptional(F,i,`batchingTexture`),E.setValue(F,`batchingTexture`,i._matricesTexture,Ve),E.setOptional(F,i,`batchingIdTexture`),E.setValue(F,`batchingIdTexture`,i._indirectTexture,Ve),E.setOptional(F,i,`batchingColorTexture`),i._colorsTexture!==null&&E.setValue(F,`batchingColorTexture`,i._colorsTexture,Ve));let k=n.morphAttributes;if((k.position!==void 0||k.normal!==void 0||k.color!==void 0)&&at.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,E.setValue(F,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(O.envMapIntensity.value=t.environmentIntensity),O.dfgLUT!==void 0&&(O.dfgLUT.value=xd()),w){if(E.setValue(F,`toneMappingExposure`,N.toneMappingExposure),v.needsLights&&Ft(O,T),a&&r.fog===!0&&Je.refreshFogUniforms(O,a),Je.refreshMaterialUniforms(O,r,ye,ve,j.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=D,t=0;for(let n of j.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;O.probesSH.value=e.textures,O.probesMin.value=e.min,O.probesMax.value=e.max,O.probesResolution.value=e.resolution}iu.upload(F,L(v),O,Ve)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(iu.upload(F,L(v),O,Ve),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&E.setValue(F,`center`,i.center),E.setValue(F,`modelViewMatrix`,i.modelViewMatrix),E.setValue(F,`normalMatrix`,i.normalMatrix),E.setValue(F,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];ut.update(n,S),ut.bind(n,S)}}return S}function Ft(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function It(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return ce},this.getActiveMipmapLevel=function(){return le},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(e,t,n){let r=Be.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),Be.get(e.texture).__webglTexture=t,Be.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=Be.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){P=e,ce=t,le=n;let r=null,i=!1,a=!1;if(e){let o=Be.get(e);if(o.__useDefaultFramebuffer!==void 0){I.bindFramebuffer(F.FRAMEBUFFER,o.__webglFramebuffer),fe.copy(e.viewport),pe.copy(e.scissor),me=e.scissorTest,I.viewport(fe),I.scissor(pe),I.setScissorTest(me),ue=-1;return}if(o.__webglFramebuffer===void 0)Ve.setupRenderTarget(e);else if(o.__hasExternalTextures)Ve.rebindTextures(e,Be.get(e.texture).__webglTexture,Be.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&Be.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);Ve.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=Be.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&Ve.useMultisampledRTT(e)===!1?Be.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,fe.copy(e.viewport),pe.copy(e.scissor),me=e.scissorTest}else fe.copy(Se).multiplyScalar(ye).floor(),pe.copy(Ce).multiplyScalar(ye).floor(),me=we;if(n!==0&&(r=ae),I.bindFramebuffer(F.FRAMEBUFFER,r)&&I.drawBuffers(e,r),I.viewport(fe),I.scissor(pe),I.setScissorTest(me),i){let r=Be.get(e.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=Be.get(e.textures[t]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=Be.get(e.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,t.__webglTexture,n)}ue=-1};function Lt(e){let t=Be.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Le.textureFormatReadable(e.format),t.__typeReadable=Le.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){et(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=Be.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){I.bindFramebuffer(F.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+s);let u=Lt(o);if(u.__formatReadable===!1){et(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){et(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&F.readPixels(t,n,r,i,ct.convert(c),ct.convert(l),a)}finally{let e=P===null?null:Be.get(P).__webglFramebuffer;I.bindFramebuffer(F.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=Be.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){I.bindFramebuffer(F.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+s);let d=Lt(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,f),F.bufferData(F.PIXEL_PACK_BUFFER,a.byteLength,F.STREAM_READ),F.readPixels(t,n,r,i,ct.convert(l),ct.convert(u),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);let p=P===null?null:Be.get(P).__webglFramebuffer;I.bindFramebuffer(F.FRAMEBUFFER,p);let m=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await nt(F,m,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,f),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,a),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(f),F.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;Ve.setTexture2D(e,0),F.copyTexSubImage2D(F.TEXTURE_2D,n,0,0,o,s,i,a),I.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=ct.convert(t.format),_=ct.convert(t.type),v;t.isData3DTexture?(Ve.setTexture3D(t,0),v=F.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(Ve.setTexture2DArray(t,0),v=F.TEXTURE_2D_ARRAY):(Ve.setTexture2D(t,0),v=F.TEXTURE_2D),I.activeTexture(F.TEXTURE0),I.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,t.flipY),I.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),I.pixelStorei(F.UNPACK_ALIGNMENT,t.unpackAlignment);let y=I.getParameter(F.UNPACK_ROW_LENGTH),b=I.getParameter(F.UNPACK_IMAGE_HEIGHT),x=I.getParameter(F.UNPACK_SKIP_PIXELS),S=I.getParameter(F.UNPACK_SKIP_ROWS),C=I.getParameter(F.UNPACK_SKIP_IMAGES);I.pixelStorei(F.UNPACK_ROW_LENGTH,h.width),I.pixelStorei(F.UNPACK_IMAGE_HEIGHT,h.height),I.pixelStorei(F.UNPACK_SKIP_PIXELS,l),I.pixelStorei(F.UNPACK_SKIP_ROWS,u),I.pixelStorei(F.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=Be.get(e),r=Be.get(t),h=Be.get(n.__renderTarget),g=Be.get(r.__renderTarget);I.bindFramebuffer(F.READ_FRAMEBUFFER,h.__webglFramebuffer),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Be.get(e).__webglTexture,i,d+n),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Be.get(t).__webglTexture,a,m+n)),F.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,F.DEPTH_BUFFER_BIT,F.NEAREST);I.bindFramebuffer(F.READ_FRAMEBUFFER,null),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||Be.has(e)){let n=Be.get(e),r=Be.get(t);I.bindFramebuffer(F.READ_FRAMEBUFFER,oe),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,se);for(let e=0;e<c;e++)w?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,n.__webglTexture,i),T?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,r.__webglTexture,a),i===0?T?F.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):F.copyTexSubImage2D(v,a,f,p,l,u,o,s):F.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,F.COLOR_BUFFER_BIT,F.NEAREST);I.bindFramebuffer(F.READ_FRAMEBUFFER,null),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?F.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?F.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):F.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):F.texSubImage2D(F.TEXTURE_2D,a,f,p,o,s,g,_,h);I.pixelStorei(F.UNPACK_ROW_LENGTH,y),I.pixelStorei(F.UNPACK_IMAGE_HEIGHT,b),I.pixelStorei(F.UNPACK_SKIP_PIXELS,x),I.pixelStorei(F.UNPACK_SKIP_ROWS,S),I.pixelStorei(F.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&F.generateMipmap(v),I.unbindTexture()},this.initRenderTarget=function(e){Be.get(e).__webglFramebuffer===void 0&&Ve.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?Ve.setTextureCube(e,0):e.isData3DTexture?Ve.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?Ve.setTexture2DArray(e,0):Ve.setTexture2D(e,0),I.unbindTexture()},this.resetState=function(){ce=0,le=0,P=null,I.reset(),lt.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return Ge}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Vt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Vt._getUnpackColorSpace()}},Cd=class extends Bn{constructor(){super(),this.name=`RoomEnvironment`,this.position.y=-3.5;let e=new da;e.deleteAttribute(`uv`);let t=new Qo({side:1}),n=new Qo,r=new Rs(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let i=new wi(e,t);i.position.set(-.757,13.219,.717),i.scale.set(31.713,28.305,28.591),this.add(i);let a=new Ii(e,n,6),o=new jn;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let s=new wi(e,wd(50));s.position.set(-16.116,14.37,8.208),s.scale.set(.1,2.428,2.739),this.add(s);let c=new wi(e,wd(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let l=new wi(e,wd(17));l.position.set(14.904,12.198,-1.832),l.scale.set(.15,4.265,6.331),this.add(l);let u=new wi(e,wd(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new wi(e,wd(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new wi(e,wd(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function wd(e){return new es({color:0,emissive:16777215,emissiveIntensity:e})}var Td=class{ctx=null;sfxBus=null;musicBus=null;noise=null;sfxOn=!0;musicOn=!0;music=null;get state(){return this.ctx?.state??`none`}ensure(){try{if(!this.ctx){let e=new AudioContext;this.ctx=e;let t=e.createDynamicsCompressor();t.threshold.value=-18,t.ratio.value=4;let n=e.createGain();n.gain.value=.85,n.connect(t).connect(e.destination);let r=e.createDelay(1);r.delayTime.value=.23;let i=e.createGain();i.gain.value=.22;let a=e.createBiquadFilter();a.type=`lowpass`,a.frequency.value=2400;let o=e.createGain();o.gain.value=.28,o.connect(r).connect(a).connect(i).connect(r),a.connect(n),this.sfxBus=e.createGain(),this.sfxBus.connect(n),this.sfxBus.connect(o),this.musicBus=e.createGain(),this.musicBus.connect(n),this.musicBus.connect(o),this.applyLevels();let s=Math.floor(e.sampleRate*.6);this.noise=e.createBuffer(1,s,e.sampleRate);let c=this.noise.getChannelData(0);for(let e=0;e<s;e++)c[e]=Math.random()*2-1;this.music=new Ed(e,this.musicBus),this.musicOn&&this.music.start()}this.ctx.state===`suspended`&&this.ctx.resume()}catch{this.ctx=null}}pause(){this.ctx?.state===`running`&&this.ctx.suspend()}resume(){this.ctx?.state===`suspended`&&this.ctx.resume()}setSfx(e){this.sfxOn=e,this.applyLevels()}setMusic(e){this.musicOn=e,this.applyLevels(),e?this.music?.start():this.music?.stop()}applyLevels(){if(!this.ctx)return;let e=this.ctx.currentTime;this.sfxBus?.gain.setTargetAtTime(+!!this.sfxOn,e,.05),this.musicBus?.gain.setTargetAtTime(this.musicOn?.55:0,e,.3)}tone(e,t,n,r={}){let i=this.ctx;if(!i||!this.sfxBus)return;let a=i.currentTime+t,o=i.createOscillator();if(o.type=r.type??`sine`,o.frequency.setValueAtTime(e,a),r.to&&o.frequency.exponentialRampToValueAtTime(r.to,a+n),r.vibrato){let e=i.createOscillator(),t=i.createGain();e.frequency.value=r.vibratoRate??7,t.gain.value=r.vibrato,e.connect(t).connect(o.frequency),e.start(a),e.stop(a+n+.05)}let s=i.createGain(),c=r.gain??.12,l=r.attack??.01;s.gain.setValueAtTime(1e-4,a),s.gain.linearRampToValueAtTime(c,a+l),s.gain.exponentialRampToValueAtTime(1e-4,a+n),o.connect(s).connect(this.sfxBus),o.start(a),o.stop(a+n+.05)}hiss(e,t,n){let r=this.ctx;if(!r||!this.sfxBus||!this.noise)return;let i=r.currentTime+e,a=r.createBufferSource();a.buffer=this.noise;let o=r.createBiquadFilter();o.type=n.type??`bandpass`,o.Q.value=n.q??1,o.frequency.setValueAtTime(n.from,i),o.frequency.exponentialRampToValueAtTime(n.to,i+t);let s=r.createGain();s.gain.setValueAtTime(1e-4,i),s.gain.linearRampToValueAtTime(n.gain??.2,i+.01),s.gain.exponentialRampToValueAtTime(1e-4,i+t),a.connect(o).connect(s).connect(this.sfxBus),a.start(i),a.stop(i+t+.05)}play(e){if(!this.ctx||this.ctx.state!==`running`||!this.sfxOn)return;let t=[523.25,587.33,659.25,783.99,880,1046.5,1174.66,1318.5,1568],n=()=>t[3+Math.floor(Math.random()*6)];switch(e){case`pop`:this.tone(420,0,.12,{to:980,gain:.16}),this.tone(n(),.06,.5,{type:`triangle`,gain:.07}),this.tone(n()*1.5,.12,.6,{type:`sine`,gain:.05});break;case`whoosh`:this.hiss(0,.3,{from:2400,to:380,q:1.2,gain:.18}),this.tone(500,.02,.18,{to:200,gain:.06});break;case`swish`:this.hiss(0,.16,{from:1200,to:4200,q:.8,gain:.1});break;case`click`:this.tone(1250,0,.06,{type:`triangle`,to:720,gain:.1,attack:.003});break;case`giggle`:[700,840,760,900,820].forEach((e,t)=>this.tone(e,t*.085,.075,{to:e*1.25,gain:.09,vibrato:25,vibratoRate:30}));break;case`hello`:this.tone(523,0,.18,{to:600,gain:.1,vibrato:8}),this.tone(784,.17,.32,{to:830,gain:.1,vibrato:10});break;case`clap`:this.hiss(0,.07,{from:1800,to:900,q:.7,gain:.32}),this.tone(160,0,.05,{to:90,gain:.08});break;case`boing`:this.tone(170,0,.32,{to:560,gain:.16,vibrato:30,vibratoRate:16});break;case`twirl`:t.slice(0,8).forEach((e,t)=>this.tone(e,t*.055,.35,{type:`triangle`,gain:.06}));break;case`dance`:[523.25,659.25,783.99,659.25,880,783.99].forEach((e,t)=>this.tone(e,t*.13,.22,{type:`triangle`,gain:.08})),[130.8,196].forEach((e,t)=>this.tone(e,t*.39,.35,{gain:.12}));break;case`aww`:this.tone(660,0,.6,{to:500,gain:.1,vibrato:6,attack:.06}),this.tone(990,.05,.5,{to:750,gain:.04,attack:.06});break;case`boo`:[523.25,659.25,783.99,1046.5].forEach(e=>this.tone(e,0,.55,{type:`triangle`,gain:.06})),this.tone(600,0,.15,{to:1300,gain:.08});break;case`yawn`:this.tone(620,0,1,{to:240,gain:.1,vibrato:10,vibratoRate:5,attack:.15});break;case`drum`:this.tone(150,0,.14,{to:70,gain:.2,attack:.003}),this.hiss(0,.06,{from:2500,to:1200,q:.8,gain:.08});break;case`vroom`:this.tone(110,0,1.6,{type:`sawtooth`,to:180,gain:.035,vibrato:12,vibratoRate:18,attack:.25}),this.tone(220,.1,1.4,{type:`triangle`,to:330,gain:.03,attack:.3});break;case`roar`:this.tone(240,0,.7,{type:`sawtooth`,to:140,gain:.06,vibrato:25,vibratoRate:22,attack:.04}),this.tone(480,0,.5,{type:`triangle`,to:260,gain:.04,attack:.04}),this.hiss(0,.5,{from:900,to:400,q:1.5,gain:.06});break;case`kiss`:this.hiss(0,.05,{from:1800,to:3e3,q:2,gain:.12}),this.tone(700,.03,.1,{to:1100,gain:.08}),this.tone(1568,.1,.5,{type:`triangle`,gain:.05});break;case`tada`:this.tone(523.25,0,.12,{type:`triangle`,gain:.08}),[659.25,783.99,1046.5].forEach(e=>this.tone(e,.13,.6,{type:`triangle`,gain:.06}));break;case`achoo`:this.tone(500,0,.12,{to:700,gain:.07}),this.hiss(.02,.3,{from:5e3,to:1500,q:.6,gain:.25,type:`highpass`}),this.tone(900,.02,.18,{to:300,gain:.06});break;case`toot`:[0,.22].forEach(e=>{this.tone(392,e,.18,{type:`square`,gain:.04,attack:.01}),this.tone(494,e,.18,{type:`triangle`,gain:.05,attack:.01})});break;case`splash`:this.hiss(0,.35,{from:3e3,to:600,q:.7,gain:.2}),[.05,.12,.2].forEach(e=>this.tone(700+Math.random()*600,e,.08,{to:1500,gain:.04}));break;case`tweet`:[0,.12,.3].forEach(e=>this.tone(2200,e,.09,{to:3200,gain:.05,vibrato:60,vibratoRate:30}));break;case`chime`:[1046.5,1318.5,1568,2093].forEach((e,t)=>this.tone(e,t*.07,.7,{type:`sine`,gain:.05}));break;case`neigh`:this.tone(900,0,.5,{type:`sawtooth`,to:500,gain:.03,vibrato:60,vibratoRate:14,attack:.02}),this.tone(1300,0,.45,{type:`triangle`,to:700,gain:.04,vibrato:70,vibratoRate:14,attack:.02});break;case`blastoff`:this.hiss(0,1.2,{from:400,to:2500,q:.6,gain:.18}),this.tone(120,0,1,{type:`sawtooth`,to:600,gain:.03,attack:.1});break;case`munch`:this.hiss(0,.09,{from:1600,to:700,q:1.2,gain:.16}),this.tone(180,0,.07,{to:120,gain:.08});break;case`yum`:this.tone(330,0,.22,{to:392,gain:.08,vibrato:6,attack:.04}),this.tone(392,.24,.4,{to:523,gain:.09,vibrato:7,attack:.04});break;case`bubble`:this.tone(900+Math.random()*500,0,.09,{to:1800,gain:.05});break;case`wake`:this.tone(320,0,.16,{to:760,gain:.1});break;case`beep`:this.tone(880,0,.09,{type:`square`,gain:.035}),this.tone(660,.12,.11,{type:`square`,gain:.035});break;case`moo`:this.tone(210,0,.85,{type:`sawtooth`,to:160,gain:.04,vibrato:5,attack:.15}),this.tone(420,0,.8,{type:`triangle`,to:320,gain:.04,vibrato:6,attack:.15});break;case`cluck`:[0,.12,.22].forEach(e=>this.tone(760,e,.07,{type:`square`,to:520,gain:.03}));break;case`oink`:[0,.24].forEach(e=>this.tone(300,e,.18,{type:`sawtooth`,to:430,gain:.04,vibrato:30,vibratoRate:40}));break;case`baa`:this.tone(520,0,.6,{type:`sawtooth`,to:450,gain:.032,vibrato:28,vibratoRate:9,attack:.05}),this.tone(1040,0,.55,{type:`triangle`,to:900,gain:.025,vibrato:50,vibratoRate:9,attack:.05});break;case`whee`:this.tone(480,0,.75,{to:1400,gain:.08,vibrato:10,vibratoRate:6,attack:.05});break;case`squeak`:this.tone(1900,0,.12,{type:`triangle`,to:2500,gain:.03}),this.tone(2300,.16,.12,{type:`triangle`,to:1800,gain:.03})}}},Ed=class{ctx;out;timer=null;step=0;nextTime=0;stepDur=60/84/2;melody=[76,79,81,79,76,74,72,0,74,76,79,76,74,0,72,0,69,72,74,76,79,76,74,0,72,74,76,74,72,0,0,0];bass=[48,43,45,41];constructor(e,t){this.ctx=e,this.out=t}start(){this.timer===null&&(this.nextTime=this.ctx.currentTime+.1,this.timer=window.setInterval(()=>this.schedule(),60))}stop(){this.timer!==null&&window.clearInterval(this.timer),this.timer=null}schedule(){if(this.ctx.state!==`running`)this.nextTime=this.ctx.currentTime+.1;else for(this.nextTime<this.ctx.currentTime-.05&&(this.nextTime=this.ctx.currentTime+.05);this.nextTime<this.ctx.currentTime+.3;){let e=this.step%this.melody.length,t=this.melody[e];t&&this.bell(Dd(t),this.nextTime,.06),e%8==0&&this.pad(Dd(this.bass[Math.floor(e/8)]),this.nextTime,this.stepDur*7),e%8==4&&this.pad(Dd(this.bass[Math.floor(e/8)]+7),this.nextTime,this.stepDur*3.5,.025),this.nextTime+=this.stepDur,this.step++}}bell(e,t,n){for(let[r,i,a]of[[1,n,1.4],[2,n*.25,.6],[3.01,n*.12,.35]]){let n=this.ctx.createOscillator();n.frequency.value=e*r;let o=this.ctx.createGain();o.gain.setValueAtTime(1e-4,t),o.gain.linearRampToValueAtTime(i,t+.005),o.gain.exponentialRampToValueAtTime(1e-4,t+a),n.connect(o).connect(this.out),n.start(t),n.stop(t+a+.05)}}pad(e,t,n,r=.035){let i=this.ctx.createOscillator();i.type=`triangle`,i.frequency.value=e;let a=this.ctx.createGain();a.gain.setValueAtTime(1e-4,t),a.gain.linearRampToValueAtTime(r,t+.15),a.gain.exponentialRampToValueAtTime(1e-4,t+n),i.connect(a).connect(this.out),i.start(t),i.stop(t+n+.05)}},Dd=e=>440*2**((e-69)/12),Od=[`Samantha`,`Google UK English Female`,`Microsoft Aria`,`Microsoft Zira`,`Microsoft Jenny`,`Karen`,`Moira`,`Tessa`,`Google US English`],kd=class{available=typeof window<`u`&&`speechSynthesis`in window;log=[];enabled=!0;unlocked=!1;voice=null;last={text:``,at:0};constructor(){this.available&&(this.pickVoice(),window.speechSynthesis.addEventListener?.(`voiceschanged`,()=>this.pickVoice()))}get name(){return this.voice?.name??`default`}pickVoice(){let e=window.speechSynthesis.getVoices().filter(e=>/^en/i.test(e.lang));this.voice=Od.map(t=>e.find(e=>e.name.includes(t))).find(e=>!!e)??e.find(e=>e.default)??e[0]??null}unlock(){this.unlocked=!0}setEnabled(e){this.enabled=e,e||this.stop()}stop(){this.available&&window.speechSynthesis.cancel()}say(e,t=!0){if(!this.available||!this.enabled||!this.unlocked||!e)return;let n=performance.now();if(!(e===this.last.text&&n-this.last.at<800)){this.last={text:e,at:n};try{let n=window.speechSynthesis;t&&n.cancel();let r=new SpeechSynthesisUtterance(e);this.voice&&(r.voice=this.voice),r.lang=this.voice?.lang??`en-US`,r.pitch=1.35,r.rate=.92,r.volume=.9,n.speak(r),this.log.push(e),this.log.length>40&&this.log.shift()}catch{}}}};function Ad(e){return/[!?.]$/.test(e)?e:`${e}!`}function jd(e){let t={h:0,s:0,l:0};new B(e).getHSL(t,ze);let n=t.h*360,{s:r,l:i}=t;return i>.92||r<.25&&i>.8?`white`:i<.25?`black`:r<.15?`grey`:n<15||n>=340?i>.72?`pink`:`red`:n<45?i<.6&&r<.6?`brown`:`orange`:n<70?`yellow`:n<185?`green`:n<255?`blue`:n<290?`purple`:i>.6?`pink`:`purple`}function Md(e,t={}){e.position.set(t.x??0,t.y??0,t.z??0),e.rotation.set(t.rx??0,t.ry??0,t.rz??0);let n=t.s??1;return e.scale.set((t.sx??1)*n,(t.sy??1)*n,(t.sz??1)*n),e}function H(e,t,n={}){let r=Md(new wi(e,t),n);return r.castShadow=!0,r}function U(e=0,t=0,n=0){let r=new z;return r.position.set(e,t,n),r}function Nd(...e){let t=new z;return e.length&&t.add(...e),t}var W=(e,t=28,n=18)=>new zo(e,t,n),Pd=(e,t,n=32,r=14)=>new zo(e,n,r,0,Math.PI*2,0,t),G=(e,t,n,r=24,i=!1)=>new ma(e,t,n,r,1,i),Fd=(e,t,n=20)=>new ha(e,t,n),Id=(e,t,n=8,r=20)=>new fa(e,t,n,r),K=(e,t,n=Math.PI*2,r=12,i=40)=>new Bo(e,t,r,i,n);function Ld(e,t=36,n=0,r=Math.PI*2){return new Po(e.map(([e,t])=>new L(Math.max(e,0),t)),t,n,r)}function Rd(e,t,n,r,i=0,a=0,o=72,s=4){let c=[],l=[],u=[];for(let u=0;u<=s;u++){let d=u/s;for(let s=0;s<=o;s++){let u=s/o*Math.PI*2,f=e+(t-e)*d,p=n+(r-n)*d+a*d*d*Math.sin(u*i),m=f+a*.35*d*Math.cos(u*i);c.push(Math.sin(u)*m,p,Math.cos(u)*m),l.push(s/o,d)}}let d=o+1;for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=e*d+t,r=n+d;u.push(n,r,n+1,r,r+1,n+1)}let f=new Pr;return f.setAttribute(`position`,new Sr(c,3)),f.setAttribute(`uv`,new Sr(l,2)),f.setIndex(u),f.computeVertexNormals(),f}function zd(e=1){let t=e,n=new Ka;return n.moveTo(0,-.9*t),n.bezierCurveTo(.35*t,-.55*t,1*t,-.2*t,.9*t,.3*t),n.bezierCurveTo(.8*t,.85*t,.15*t,.9*t,0,.45*t),n.bezierCurveTo(-.15*t,.9*t,-.8*t,.85*t,-.9*t,.3*t),n.bezierCurveTo(-1*t,-.2*t,-.35*t,-.55*t,0,-.9*t),n}function Bd(e=1,t=.48,n=5){let r=new Ka;for(let i=0;i<=n*2;i++){let a=i%2==0?e:t,o=i/(n*2)*Math.PI*2+Math.PI/2,s=Math.cos(o)*a,c=Math.sin(o)*a;i===0?r.moveTo(s,c):r.lineTo(s,c)}return r}function Vd(e,t,n){let r=new jo(e,{depth:t,bevelEnabled:!0,bevelThickness:n,bevelSize:n,bevelSegments:4,curveSegments:16});return r.translate(0,0,-t/2),r}function q(e,t={}){return new Qo({color:t.map?16777215:e,map:t.map??null,roughness:t.rough??.8,metalness:t.metal??0,emissive:t.emissive??0,emissiveIntensity:t.glow??1,transparent:t.opacity!==void 0,opacity:t.opacity??1,side:t.side??0})}function J(e,t={}){let n=new B(e);return new $o({color:t.map?16777215:e,map:t.map??null,roughness:t.rough??.9,metalness:0,sheen:t.sheen??.8,sheenRoughness:.55,sheenColor:n.clone().lerp(new B(16777215),.55),transparent:t.opacity!==void 0,opacity:t.opacity??1,side:t.side??2})}function Y(e,t={}){return new $o({color:t.map?16777215:e,map:t.map??null,roughness:t.rough??.32,metalness:t.metal??0,clearcoat:1,clearcoatRoughness:.15,emissive:t.emissive??0,emissiveIntensity:t.glow??1,transparent:t.opacity!==void 0,opacity:t.opacity??1,side:t.side??0})}function Hd(e,t){return new fi({color:e,transparent:t!==void 0,opacity:t??1,depthWrite:t===void 0})}function Ud(e){let t=new Set;e.traverse(e=>{e.isLight&&e.dispose();let n=e,r=e.isSprite;if(!n.isMesh&&!e.isLine&&!e.isPoints&&!r)return;r||n.geometry.dispose();let i=n.material;Array.isArray(i)?i.forEach(e=>t.add(e)):i&&t.add(i)}),t.forEach(e=>e.dispose())}var Wd=Mt.clamp,Gd=Mt.lerp;function Kd(e,t,n){let r=Wd((n-e)/(t-e),0,1);return r*r*(3-2*r)}function qd(e,t,n,r=.2){return Kd(t,t+r,e)*(1-Kd(n-r,n,e))}function Jd(e){let t=Wd(e,0,1);return t<.5?4*t*t*t:1-(-2*t+2)**3/2}var Yd=class{stiffness;damping;value;velocity=0;constructor(e=0,t=120,n=12){this.stiffness=t,this.damping=n,this.value=e}step(e,t){let n=Math.max(1,Math.ceil(t/(1/120))),r=t/n;for(let t=0;t<n;t++){let t=-this.stiffness*(this.value-e)-this.damping*this.velocity;this.velocity+=t*r,this.value+=this.velocity*r}return this.value}},Xd={id:`bunny`,label:`Bunny`,kind:`animal`,favoriteFood:`carrot`,skin:16511462,belly:16777215,cheeks:16748456,muzzle:{color:16777215,y:-.085,z:.19,sx:.1,sy:.068,sz:.075},nose:{color:16748454,size:.02},hatFit:{y:0,s:1.02},decorate(e){let t=e.skinMaterial,n=J(16762063,{sheen:.6,side:0}),r=[];for(let i of[-1,1]){let a=U(i*.085,.21,-.03);a.rotation.z=-i*.12,a.add(H(Id(.05,.2,8,16),t,{y:.14,sz:.55}),H(Id(.03,.17,8,12),n,{y:.14,z:.016,sz:.4})),e.joints.head.add(a),r.push(a)}let i=new Qo({color:16777215,roughness:.3});for(let t of[-1,1])e.joints.head.add(H(new da(.018,.022,.01),i,{x:t*.0105,y:-.152,z:.248,rx:-.3}));e.joints.tail.add(H(W(.06,16,12),J(16777215,{sheen:1,side:0}),{z:-.02}));let a=[new Yd(0,60,5),new Yd(0,60,5)],o=2,s=0;return(e,t,n)=>{e>o&&(s=Math.random()<.5?0:1,a[s].velocity+=3,o=e+2+Math.random()*4),r.forEach((r,i)=>{let o=i===0?-1:1,s=Mt.clamp(n.velY*.35,-.6,.6);a[i].step(s,t),r.rotation.x=-.1-a[i].value,r.rotation.z=-o*(.12+.04*Math.sin(e*1.3+i)+Math.abs(n.spinVel)*.05)})}}},Zd={id:`bear`,label:`Bear`,kind:`animal`,favoriteFood:`honey`,skin:13208914,belly:15915445,cheeks:16748431,muzzle:{color:15981753,y:-.08,z:.19,sx:.115,sy:.08,sz:.08},nose:{color:4861732,size:.025},hatFit:{y:.01,s:1.04},decorate(e){let t=e.skinMaterial,n=J(15978664,{sheen:.6,side:0}),r=[];for(let i of[-1,1]){let a=U(i*.175,.17,-.02);a.add(H(W(.075,18,14),t,{sz:.6}),H(W(.045,14,10),n,{z:.026,sz:.4})),e.joints.head.add(a),r.push(a)}return e.joints.tail.add(H(W(.045,14,10),t)),e=>{r.forEach((t,n)=>t.rotation.z=.06*Math.sin(e*1.7+n*2))}}},Qd={id:`kitty`,label:`Kitty`,kind:`animal`,skin:15966810,belly:16773599,feet:16773599,cheeks:16748442,muzzle:{color:16773599,y:-.085,z:.2,sx:.1,sy:.062,sz:.068},nose:{color:16748447,size:.019},hatFit:{y:0,s:1.03},decorate(e){let t=e.skinMaterial,n=J(14251566,{sheen:.7,side:0}),r=J(16760006,{sheen:.5,side:0}),i=[];for(let n of[-1,1]){let a=U(n*.15,.175,-.01);a.rotation.z=-n*.38,a.add(H(Fd(.085,.15,4),t,{y:.06,ry:Math.PI/4,sz:.55}),H(Fd(.05,.1,4),r,{y:.045,z:.02,ry:Math.PI/4,sz:.3})),e.joints.head.add(a),i.push(a)}for(let[t,r]of[[0,.07],[-.05,.05],[.05,.05]])e.joints.head.add(H(Id(.012,r,4,8),n,{x:t,y:.17,z:.16,rx:.75,sz:.6}));for(let t of[.08,.16,.24])e.joints.spine.add(H(Id(.012,.12,4,8),n,{y:t,z:-.16+t*.12,rz:Math.PI/2,rx:.3,sz:.6}));let a=Hd(9071194);for(let t of[-1,1])for(let n of[-1,0,1]){let r=H(G(.0025,.0025,.11,4),a,{x:t*.135,y:-.085+n*.014,z:.232,rz:Math.PI/2+t*n*.18,ry:-t*.35});r.castShadow=!1,e.joints.head.add(r)}let o=[],s=e.joints.tail;for(let e=0;e<4;e++){let r=U(0,0,e===0?0:-.07);r.add(H(Id(.032-e*.003,.05,6,10),e===3?n:t,{z:-.035,rx:Math.PI/2})),s.add(r),o.push(r),s=r}return o[0].rotation.x=-.9,(e,t,n)=>{o.forEach((t,r)=>{t.rotation.y=.35*Math.sin(e*2.2-r*.7)+n.spinVel*.04,r>0&&(t.rotation.x=-.25)}),i.forEach((t,n)=>t.rotation.x=.05*Math.sin(e*2.6+n*1.3))}}},$d={id:`chick`,label:`Chick`,favoriteFood:`corn`,kind:`animal`,skin:16769385,belly:16774072,feet:16755021,cheeks:16751242,beak:{color:16752957},hatFit:{y:0,s:1.02},decorate(e){let t=e.skinMaterial,n=U(0,.235,.02);for(let[e,r]of[-.45,0,.45].entries()){let i=U();i.rotation.z=r,i.add(H(W(1,14,10),t,{y:.05+(e===1?.01:0),sx:.022,sy:.06,sz:.018})),n.add(i)}e.joints.head.add(n),e.hatHidden.push(n);let r=J(16767050,{sheen:1,side:0});for(let t of[-.5,0,.5])e.joints.tail.add(H(Fd(.03,.09,10),r,{y:.03,z:-.03,rx:-1.1,rz:t,sz:.5}));let i=new Yd(0,90,7);return(e,t,r)=>{i.step(Mt.clamp(-r.velY*.4,-.6,.6),t),n.rotation.x=-.1+i.value,n.rotation.z=.06*Math.sin(e*2.3)}}};function ef(e,t,n,r){let i=Hd(t);for(let t of[-1,1])for(let a of[-1,0,1]){let o=H(G(.0025,.0025,.11,4),i,{x:t*.13,y:n+a*.014,z:r,rz:Math.PI/2+t*a*.18,ry:-t*.35});o.castShadow=!1,e.joints.head.add(o)}}var tf={id:`mouse`,label:`Mouse`,kind:`animal`,favoriteFood:`cheese`,skin:13222616,belly:16774906,feet:16762063,cheeks:16752562,muzzle:{color:16774906,y:-.085,z:.2,sx:.088,sy:.058,sz:.066},nose:{color:16748459,size:.022},hatFit:{y:0,s:1.03},decorate(e){let t=e.skinMaterial,n=J(16762063,{sheen:.6,side:0}),r=[];for(let i of[-1,1]){let a=U(i*.17,.17,-.03);a.rotation.z=-i*.45,a.add(H(W(.115,24,16),t,{y:.07,sz:.3}),H(W(.08,20,14),n,{y:.07,z:.018,sz:.2})),e.joints.head.add(a),r.push(a)}ef(e,9075338,-.08,.236);let i=[],a=e.joints.tail;for(let e=0;e<6;e++){let t=U(0,0,e===0?0:-.055);t.add(H(Id(.014-e*.0014,.04,4,8),n,{z:-.028,rx:Math.PI/2})),a.add(t),i.push(t),a=t}i[0].rotation.x=-.5;let o=[new Yd(0,60,6),new Yd(0,60,6)],s=1.5;return(e,t,n)=>{e>s&&(o[Math.random()<.5?0:1].velocity+=4,s=e+1.5+Math.random()*3),r.forEach((e,r)=>{o[r].step(0,t),e.rotation.x=-.05-o[r].value*.3+Mt.clamp(n.velY*.15,-.3,.3)}),i.forEach((t,r)=>{t.rotation.y=.3*Math.sin(e*1.8-r*.6)+n.spinVel*.03,r>0&&(t.rotation.x=.3)})}}},nf={id:`fox`,label:`Fox`,kind:`animal`,favoriteFood:`grapes`,skin:15896893,belly:16774894,feet:5913134,cheeks:16748410,muzzle:{color:16774894,y:-.082,z:.19,sx:.11,sy:.07,sz:.082},nose:{color:3811876,size:.02},hatFit:{y:0,s:1.03},decorate(e){let t=e.skinMaterial,n=J(16774894,{sheen:.9,side:0}),r=J(5913134,{sheen:.7,side:0}),i=[];for(let a of[-1,1]){let o=U(a*.14,.18,-.01);o.rotation.z=-a*.32,o.add(H(Fd(.08,.17,16),t,{y:.07,sz:.5}),H(Fd(.05,.11,12),n,{y:.05,z:.02,sz:.3}),H(Fd(.034,.05,12),r,{y:.135,sz:.55})),e.joints.head.add(o),i.push(o)}for(let t of[-1,1])e.joints.head.add(H(Fd(.045,.09,10),n,{x:t*.235,y:-.08,z:.08,rz:-t*2,sz:.5}));let a=U(),o=H(Ld([[0,0],[.05,.02],[.085,.09],[.09,.15],[.07,.21],[0,.24]]),t),s=H(Ld([[0,0],[.071,0],[.06,.035],[0,.06]]),n,{y:.2}),c=new z;c.rotation.x=-1.1,c.scale.setScalar(1.35),c.add(o,s),a.add(c),e.joints.tail.add(a);let l=new Yd(0,40,5);return(e,t,n)=>{l.step(-n.spinVel*.1,t),a.rotation.y=.35*Math.sin(e*1.9)+l.value,a.rotation.z=.08*Math.sin(e*1.3),i.forEach((t,n)=>t.rotation.x=.05*Math.sin(e*2.3+n*1.7))}}},rf=new Map;function af(t,n,r,i,a){let o=a?`${t}@${a[0]}x${a[1]}`:t,s=rf.get(o);if(s)return s;let c,l=a?rf.get(t):void 0;if(l)c=l.clone();else{let e=document.createElement(`canvas`);e.width=n,e.height=r,i(e.getContext(`2d`),n,r),c=new sa(e),c.colorSpace=ze,c.anisotropy=4,a&&rf.set(t,c)}return a&&(c.wrapS=c.wrapT=e,c.repeat.set(a[0],a[1]),c.needsUpdate=!0),rf.set(o,c),c}var of=e=>`#${e.toString(16).padStart(6,`0`)}`;function X(e,t){let n=new B(e);return n.lerp(new B(t>0?16777215:0),Math.abs(t)),n.getHex()}function sf(e,t,n,r){e.beginPath(),e.moveTo(t,n+r*.9),e.bezierCurveTo(t-r*.35,n+r*.55,t-r,n+r*.2,t-r*.9,n-r*.3),e.bezierCurveTo(t-r*.8,n-r*.85,t-r*.15,n-r*.9,t,n-r*.45),e.bezierCurveTo(t+r*.15,n-r*.9,t+r*.8,n-r*.85,t+r*.9,n-r*.3),e.bezierCurveTo(t+r,n+r*.2,t+r*.35,n+r*.55,t,n+r*.9),e.fill()}function cf(e,t,n,r,i=r*.48,a=5){e.beginPath();for(let o=0;o<=a*2;o++){let s=o%2==0?r:i,c=o/(a*2)*Math.PI*2-Math.PI/2,l=t+Math.cos(c)*s,u=n+Math.sin(c)*s;o===0?e.moveTo(l,u):e.lineTo(l,u)}e.closePath(),e.fill()}function lf(e,t,n,r,i){e.beginPath(),e.arc(t,n,r,0,Math.PI*2),e.fill();let a=e.fillStyle;e.fillStyle=i,e.beginPath(),e.arc(t+r*.45,n-r*.25,r*.85,0,Math.PI*2),e.fill(),e.fillStyle=a}function uf(e,t,n,r=.06){let i=t*n/40;for(let a=0;a<i;a++)e.fillStyle=Math.random()<.5?`rgba(255,255,255,${r})`:`rgba(0,0,0,${r*.8})`,e.fillRect(Math.random()*t,Math.random()*n,1.5,1.5)}function Z(e,t,n,r=[4,2]){return af(`pattern:${e}:${t}:${n}`,128,128,(r,i,a)=>{let o=of(t),s=of(n);switch(r.fillStyle=o,r.fillRect(0,0,i,a),r.fillStyle=s,e){case`plain`:uf(r,i,a);break;case`stripes`:r.fillRect(0,0,i,a*.32),r.fillRect(0,a*.5,i,a*.32),uf(r,i,a);break;case`bee`:r.fillRect(0,0,i,a*.5),uf(r,i,a,.1);break;case`dots`:for(let[e,t]of[[.25,.25],[.75,.75]])r.beginPath(),r.arc(e*i,t*a,i*.11,0,Math.PI*2),r.fill();uf(r,i,a,.04);break;case`stars`:cf(r,i*.25,a*.27,i*.13),cf(r,i*.75,a*.77,i*.1),r.beginPath(),r.arc(i*.78,a*.2,i*.03,0,Math.PI*2),r.arc(i*.2,a*.78,i*.025,0,Math.PI*2),r.fill();break;case`moons`:lf(r,i*.28,a*.3,i*.13,o),r.fillStyle=s,cf(r,i*.75,a*.75,i*.1),r.beginPath(),r.arc(i*.8,a*.22,i*.03,0,Math.PI*2),r.arc(i*.22,a*.8,i*.025,0,Math.PI*2),r.fill();break;case`hearts`:sf(r,i*.25,a*.27,i*.12),sf(r,i*.75,a*.77,i*.12);break;case`gingham`:r.globalAlpha=.5,r.fillRect(0,0,i*.5,a),r.fillRect(0,0,i,a*.5),r.globalAlpha=1,r.fillRect(0,0,i*.5,a*.5);break;case`knit`:r.strokeStyle=s,r.lineWidth=5,r.lineCap=`round`;for(let e=0;e<4;e++)for(let t=0;t<4;t++){let n=(t+.5)*(i/4),o=(e+.2)*(a/4);r.beginPath(),r.moveTo(n-i*.09,o),r.lineTo(n,o+a*.16),r.lineTo(n+i*.09,o),r.stroke()}break;case`denim`:r.globalAlpha=.18;for(let e=-a;e<i;e+=6)r.fillRect(e,0,2,a);r.globalAlpha=1,uf(r,i,a,.08);break;case`straw`:r.strokeStyle=s,r.lineWidth=6;for(let e=0;e<4;e++){let t=(e+.5)*(a/4);r.beginPath();for(let n=0;n<=i;n+=8)r.lineTo(n,t+Math.sin(n*.2+e)*3);r.stroke()}uf(r,i,a,.08);break;case`glitter`:for(let e=0;e<140;e++){r.fillStyle=Math.random()<.5?`rgba(255,255,255,0.85)`:s;let e=1+Math.random()*2.5;r.fillRect(Math.random()*i,Math.random()*a,e,e)}break;case`rainbow`:{let e=[`#ff9aa8`,`#ffc48a`,`#ffe58a`,`#a8e6a0`,`#9fd3ff`,`#c6a8ff`];e.forEach((t,n)=>{r.fillStyle=t,r.fillRect(0,n*a/e.length,i,a/e.length+1)}),uf(r,i,a,.05);break}case`quilt`:for(let e=0;e<2;e++)for(let t=0;t<2;t++){let n=(t+.5)*(i/2),o=(e+.5)*(a/2),s=r.createRadialGradient(n,o,2,n,o,i*.36);s.addColorStop(0,`rgba(255,255,255,0.35)`),s.addColorStop(1,`rgba(0,0,0,0.12)`),r.fillStyle=s,r.fillRect(i/2*t,a/2*e,i/2,a/2)}r.strokeStyle=s,r.lineWidth=3,r.setLineDash([6,4]),r.strokeRect(1.5,1.5,i-3,a-3),r.beginPath(),r.moveTo(i/2,0),r.lineTo(i/2,a),r.moveTo(0,a/2),r.lineTo(i,a/2),r.stroke(),r.setLineDash([]);break;case`waffle`:r.strokeStyle=s,r.lineWidth=6;for(let e=-i;e<i*2;e+=32)r.beginPath(),r.moveTo(e,0),r.lineTo(e+a,a),r.moveTo(e+a,0),r.lineTo(e,a),r.stroke();uf(r,i,a,.08);break;case`swirl`:r.strokeStyle=s,r.lineWidth=9,r.lineCap=`round`,r.beginPath();for(let e=0;e<=220;e++){let t=e/220,n=t*Math.PI*7,o=t*i*.48,s=i/2+Math.cos(n)*o,c=a/2+Math.sin(n)*o;e===0?r.moveTo(s,c):r.lineTo(s,c)}r.stroke();break;case`plaid`:r.globalAlpha=.45,r.fillRect(0,a*.15,i,a*.25),r.fillRect(i*.15,0,i*.25,a),r.globalAlpha=.8,r.fillRect(0,a*.7,i,a*.06),r.fillRect(i*.7,0,i*.06,a),r.globalAlpha=1,uf(r,i,a,.05)}},r)}function df(e){return af(`sprite:${e}`,64,64,(t,n,r)=>{let i=n/2,a=r/2;switch(t.fillStyle=`#ffffff`,e){case`sparkle`:{let e=t.createRadialGradient(i,a,0,i,a,n/2);e.addColorStop(0,`rgba(255,255,255,0.9)`),e.addColorStop(.25,`rgba(255,255,255,0.35)`),e.addColorStop(1,`rgba(255,255,255,0)`),t.fillStyle=e,t.fillRect(0,0,n,r),t.fillStyle=`#ffffff`,cf(t,i,a,n*.46,n*.09,4);break}case`star`:cf(t,i,a+2,n*.44,n*.21);break;case`heart`:sf(t,i,a,n*.4);break;case`puff`:{let e=t.createRadialGradient(i,a,0,i,a,n/2);e.addColorStop(0,`rgba(255,255,255,1)`),e.addColorStop(.55,`rgba(255,255,255,0.8)`),e.addColorStop(1,`rgba(255,255,255,0)`),t.fillStyle=e,t.fillRect(0,0,n,r);break}case`glow`:case`snow`:{let o=t.createRadialGradient(i,a,0,i,a,n/2);o.addColorStop(0,`rgba(255,255,255,1)`),o.addColorStop(e===`snow`?.45:.2,`rgba(255,255,255,0.75)`),o.addColorStop(1,`rgba(255,255,255,0)`),t.fillStyle=o,t.fillRect(0,0,n,r);break}case`note`:t.beginPath(),t.ellipse(i-8,a+14,11,8,-.4,0,Math.PI*2),t.fill(),t.fillRect(i+1,a-22,5,38),t.beginPath(),t.moveTo(i+6,a-22),t.quadraticCurveTo(i+22,a-14,i+16,a-2),t.quadraticCurveTo(i+18,a-12,i+6,a-12),t.fill();break;case`zzz`:t.font=`bold 46px "Fredoka", "Nunito", "Arial Rounded MT Bold", system-ui, sans-serif`,t.textAlign=`center`,t.textBaseline=`middle`,t.fillText(`z`,i,a+2);break;case`bubble`:{let e=t.createRadialGradient(i,a,n*.3,i,a,n*.47);e.addColorStop(0,`rgba(255,255,255,0.05)`),e.addColorStop(.7,`rgba(200,230,255,0.55)`),e.addColorStop(.85,`rgba(255,200,240,0.8)`),e.addColorStop(1,`rgba(255,255,255,0)`),t.fillStyle=e,t.beginPath(),t.arc(i,a,n*.47,0,Math.PI*2),t.fill(),t.fillStyle=`rgba(255,255,255,0.9)`,t.beginPath(),t.ellipse(i-n*.15,a-r*.17,n*.09,r*.05,-.7,0,Math.PI*2),t.fill();break}case`shadow`:{let e=t.createRadialGradient(i,a,0,i,a,n/2);e.addColorStop(0,`rgba(0,0,0,0.55)`),e.addColorStop(.6,`rgba(0,0,0,0.25)`),e.addColorStop(1,`rgba(0,0,0,0)`),t.fillStyle=e,t.fillRect(0,0,n,r);break}}})}var ff=.26,pf=new R(ff*1.06,ff*.95,ff),mf=.3,hf=.075,gf=.31,_f=.21,vf=.135,yf=.255,bf=.13,xf=.125,Sf={x:.095,y:-.01},Q={y:-.015,z:.03,rx:.074,ry:.05,rz:.1},Cf=[[0,-.088],[.07,-.083],[.13,-.062],[.163,-.028],[.178,.02],[.177,.08],[.165,.15],[.145,.215],[.117,.275],[.078,.318],[0,.345]];function wf(e){let t=Cf;if(e<=t[0][1])return t[0][0];for(let n=1;n<t.length;n++)if(e<=t[n][1]){let r=(e-t[n-1][1])/(t[n][1]-t[n-1][1]);return t[n-1][0]+(t[n][0]-t[n-1][0])*r}return 0}function Tf(e,t,n,r={}){let i=r.steps??14,a=[];for(let o=0;o<=i;o++){let s=e+(t-e)*o/i,c=wf(s)*n+(r.pad??0);r.radius&&(c=r.radius(s,c)),a.push([c,s])}return Ld(a,r.segments??40,r.phiStart,r.phiLength)}function Ef(e,t,n,r){let i=n-e.x,a=r-e.y,o=1-(i/t.x)**2-(a/t.y)**2,s=t.z*Math.sqrt(Math.max(0,o));return{pos:new R(n,r,e.z+s),normal:new R(i/t.x**2,a/t.y**2,s/t.z**2).normalize()}}var Df=(e,t)=>Ef(new R,pf,e,t);function Of(e,t,n=.004){return e.position.copy(t.pos).addScaledVector(t.normal,n),e.lookAt(e.position.clone().add(t.normal)),e}var kf=[`L`,`R`],Af=e=>e===`L`?1:-1,jf=2825756,Mf=8010555,Nf=15764116,Pf=16774114,Ff=15654858;function If(e,t={}){let n=e.kind===`animal`?J(e.skin,{sheen:.9,rough:.95,side:0}):q(e.skin,{rough:.62,emissive:X(e.skin,-.6),glow:.12}),r=e.body!==void 0&&e.body!==e.skin?J(e.body,{sheen:.9,side:0}):n,i=e.limbs!==void 0&&e.limbs!==e.skin?J(e.limbs,{sheen:.9,rough:.95,side:0}):n,a=e.feet===void 0?i:J(e.feet,{sheen:.6,side:0}),o=new z;o.name=`rig:${e.id}`;let s=U();s.rotation.order=`YXZ`,o.add(s);let c=U(0,mf,0);s.add(c);let l=U();c.add(l);let u=U(0,gf,0);l.add(u);let d=U(0,_f,0);u.add(d);let f=U(0,e.hatFit.y,0);f.scale.setScalar(e.hatFit.s),d.add(f);let p=U(0,Sf.y,0);d.add(p);let m=U(0,.3,0);l.add(m);let h=U(0,.2,-.148);l.add(h);let g=U(0,.02,-.165);c.add(g);let _=e=>{let t=U(Af(e)*vf,yf,0);return t.rotation.order=`YXZ`,l.add(t),t},v=_(`L`),y=_(`R`),b=U(0,-.13,0),x=U(0,-.13,0);v.add(b),y.add(x);let S=U(0,-.125,0),C=U(0,-.125,0);b.add(S),x.add(C);let w=U(hf,0,0),T=U(-.075,0,0);c.add(w,T);let E=U(0,-.24,0),D=U(0,-.24,0);w.add(E),T.add(D);let O={root:o,mover:s,pelvis:c,spine:l,collar:m,back:h,neck:u,head:d,hat:f,face:p,shoulderL:v,shoulderR:y,elbowL:b,elbowR:x,handL:S,handR:C,hipL:w,hipR:T,footL:E,footR:D,tail:g},k=[],A=(e,t)=>(e.add(t),k.push(t),t);A(l,H(Ld(Cf,40),r)),e.belly!==void 0&&A(l,H(Tf(-.05,.2,1,{pad:.003,phiStart:-.75,phiLength:1.5,steps:10}),J(e.belly,{sheen:.8,side:0}))),A(d,H(W(1,40,28),n,{sx:pf.x,sy:pf.y,sz:pf.z}));for(let e of kf){let t=e===`L`?v:y,n=e===`L`?b:x,r=e===`L`?S:C;A(t,H(Id(.05,.1),i,{y:-.065})),A(n,H(Id(.047,.08),i,{y:-.05})),A(r,H(W(.058),i,{sy:1.05,sz:.85}));let o=e===`L`?w:T,s=e===`L`?E:D;A(o,H(Id(.068,.16),i,{y:-.12})),A(s,H(W(1),a,{y:Q.y,z:Q.z,sx:Q.rx,sy:Q.ry,sz:Q.rz}))}let ee=Lf(e,d,p,A),j=null;if(e.kind===`kid`&&!t.mannequin){let e=J(Pf,{sheen:.5}),t=J(Ff,{sheen:.5}),n=[],r=[],i=H(Tf(0,.316,1.035),e);l.add(i),n.push(i);for(let i of kf){let a=H(Id(.058,.03,6,18),e,{y:-.03});(i===`L`?v:y).add(a),n.push(a);let o=H(Id(.078,.04,6,18),t,{y:-.035});(i===`L`?w:T).add(o),r.push(o)}let a=H(Tf(-.09,.07,1.03),t);l.add(a),r.push(a),j={top:n,bottom:r}}let te={def:e,root:o,joints:O,face:ee,bodyMeshes:k,base:j,hatHidden:[],eyesHidden:[],animateExtras:null,skinMaterial:n,dispose(){o.removeFromParent(),Ud(o)}};if(te.animateExtras=e.decorate(te)??null,t.mannequin)for(let e of k)e.visible=!1;return te}function Lf(e,t,n,r){let i=Hd(jf),a=Hd(16777215),o=[];for(let e of kf){let t=Df(Af(e)*Sf.x,Sf.y),s=Of(new z,t,-.006);s.position.y-=Sf.y;let c=new z;c.add(H(W(.041,20,14),i,{sy:1.12,sz:.5}),H(W(.012,10,8),a,{x:.012,y:.02,z:.019}),H(W(.006,8,6),a,{x:-.012,y:-.014,z:.019}));let l=H(K(.03,.0085,Math.PI,8,20),i,{z:.012}),u=H(K(.03,.0075,Math.PI,8,20),i,{z:.012,rz:Math.PI,y:.012});s.add(c,l,u),r(n,s),o.push({open:c,happy:l,closed:u})}let s=Hd(e.cheeks,.55);for(let e of kf){let n=Df(Af(e)*.158,-.078),i=Of(H(new pa(.044,24),s),n,.006);i.scale.set(1.25,.8,1),i.castShadow=!1,r(t,i)}let c;if(e.muzzle){let n=e.muzzle,i=new R(0,n.y,n.z),a=new R(n.sx,n.sy,n.sz);if(r(t,H(W(1,28,18),J(n.color,{sheen:.7,side:0}),{y:n.y,z:n.z,sx:n.sx,sy:n.sy,sz:n.sz})),c=Ef(i,a,0,n.y-n.sy*.42),e.nose){let o=Ef(i,a,0,n.y+n.sy*.35);r(t,H(W(e.nose.size,16,12),q(e.nose.color,{rough:.35}),{sx:1.3,sy:.9})).position.copy(o.pos)}}else if(c=Df(0,-.112),!e.beak){let n=Df(0,-.06),i=e.nose?.color??X(e.skin,-.12);r(t,H(W(e.nose?.size??.017,14,10),q(i,{rough:.5}),{sx:1.3})).position.copy(n.pos)}if(e.beak){let n=Y(e.beak.color,{rough:.4}),i=Of(new z,Df(0,-.075),-.012);i.add(H(Fd(.047,.085,20),n,{y:.006,z:.03,rx:Math.PI/2,sz:.55}));let a=U(0,-.006,0);return a.add(H(Fd(.038,.066,18),n,{y:-.004,z:.026,rx:Math.PI/2,sz:.45})),i.add(a),r(t,i),Rf(o,e=>{a.rotation.x=e===`smile`?.05:e===`o`?.3:.55})}let l=Of(new z,c,.005);r(t,l);let u=Hd(Mf),d=Hd(Nf),f=H(K(.026,.0058,Math.PI,8,20),u,{rz:Math.PI,y:.012}),p=new z;p.add(H(new pa(.034,24,Math.PI,Math.PI),u,{y:.008}),H(new pa(.018,20,Math.PI,Math.PI),d,{y:-.012,z:.001,sx:1.1}));let m=new z;m.add(H(new pa(.03,24),u,{sy:.85}),H(new pa(.016,20),d,{y:-.012,z:.001,sx:1.2,sy:.7}));let h=H(new pa(.017,20),u,{sy:1.15}),g=new z;g.add(H(new pa(.034,24),u,{sx:.9,sy:1.3}),H(new pa(.018,20),d,{y:-.022,z:.001,sx:1.2,sy:.7}));let _={smile:f,grin:p,open:m,o:h,yawn:g};for(let e of Object.values(_))e.traverse(e=>e.castShadow=!1),l.add(e);return Rf(o,e=>{for(let[t,n]of Object.entries(_))n.visible=t===e})}function Rf(e,t){return{set(n,r,i){for(let t of e){t.open.visible=n===`open`||n===`wide`||n===`sleepy`,t.happy.visible=n===`happy`,t.closed.visible=n===`closed`;let e=n===`wide`?1.18:1,r=n===`sleepy`?.38:1;t.open.scale.set(e,e*r*(1-.92*i),e)}t(r)}}}function zf(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new Pr;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=Bf(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=Bf(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function Bf(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new yr(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}function Vf(e,t,n,r,i){return H(Tf(t,n,r,i),e)}function Hf(e,t,n,r=.013,i=0){return H(K(wf(t)*n+i,r,Math.PI*2,10,48),e,{y:t,rx:Math.PI/2})}function Uf(e,t,n,r){return Vf(e,t,n,r,{steps:3})}function Wf(e,t,n=.064,r,i=1.06){let a=Nd(H(Ld([[n*i,-t],[n,-t*.5],[n*.99,-.005],[n*.86,.03],[n*.5,.052],[0,.058]],28),e));return r&&a.add(H(K(n*i,.011,Math.PI*2,8,28),r,{y:-t,rx:Math.PI/2})),a}function Gf(e,t,n=.058,r){let i=Nd(H(Ld([[n*1.04,-t],[n,-t*.5],[n*1.02,.02],[n*1.06,.04]],24),e));return r&&i.add(H(K(n*1.04,.013,Math.PI*2,8,24),r,{y:-t,rx:Math.PI/2})),i}function Kf(e,t,n=.084,r,i=1.05){let a=Nd(H(Ld([[n*i,-t],[n,-t*.5],[n*1.02,0],[n*1.1,.05]],28),e));return r&&a.add(H(K(n*i+.002,.014,Math.PI*2,8,28),r,{y:-t,rx:Math.PI/2})),a}function qf(e,t,n=.006,r=0){let i=wf(e)*t+n,a=(wf(e+.01)-wf(e-.01))/.02;return{x:Math.sin(r)*i,y:e,z:Math.cos(r)*i,rx:Math.atan(a),ry:r}}function Jf(e,t,n=.006){return{y:e,z:-(wf(e)*t+n),ry:Math.PI}}function Yf(e,t,n,r=.014){return t.map(t=>H(W(r,12,8),e,{...qf(t,n,.002),sz:.6}))}function Xf(e,t=1,n={}){let r=Nd(H(Fd(.04*t,.075*t,16),e,{x:.042*t,rz:Math.PI/2,sz:.45}),H(Fd(.04*t,.075*t,16),e,{x:-.042*t,rz:-Math.PI/2,sz:.45}),H(W(.02*t,12,10),e,{z:.004*t}));return r.position.set(n.x??0,n.y??0,n.z??0),r.rotation.set(n.rx??0,n.ry??0,n.rz??0),r}function Zf(e,t,n=1,r={}){let i=new z;for(let t=0;t<5;t++){let r=t/5*Math.PI*2;i.add(H(W(.022*n,12,8),e,{x:Math.cos(r)*.024*n,y:Math.sin(r)*.024*n,sz:.45}))}return i.add(H(W(.014*n,10,8),t,{z:.008*n})),i.position.set(r.x??0,r.y??0,r.z??0),i.rotation.set(r.rx??0,r.ry??0,r.rz??0),i}function Qf(e,t,n){return H(Vd(zd(t),t*.2,t*.12),e,n)}function $f(e,t,n,r){let i=t.distanceTo(n),a=H(Id(r,Math.max(1e-4,i),4,8),e);return a.position.copy(t).add(n).multiplyScalar(.5),a.quaternion.setFromUnitVectors(new R(0,1,0),n.clone().sub(t).normalize()),a}function ep(e,t,n=.012){return H(new Vo(new Ta(t),24,n,8,!1),e)}function tp(e,t){let n=Nd(H(W(1,24,16),e,{y:-.015,z:-.105,sx:.15,sy:.075,sz:.085,rx:.3}));return t&&n.add(H(W(1,20,12),t,{y:0,z:-.085,sx:.11,sy:.04,sz:.05,rx:.3})),n}var np=e=>e===`L`?`shoulderL`:`shoulderR`,rp=e=>e===`L`?`elbowL`:`elbowR`,ip=e=>e===`L`?`hipL`:`hipR`,ap=e=>e===`L`?`footL`:`footR`;function op(e,t,n,r,i,a=22,o=.016){let s=a*4,c=[],l=[],u=[];for(let e=0;e<=5;e++){let u=e/5,d=r+(i-r)*u;for(let e=0;e<=s;e++){let r=e/s*Math.PI*2,i=e/s*a%1,f=1-4*Math.abs(i-.5),p=t+(n-t)*u+o*u*f;c.push(Math.sin(r)*p,d,Math.cos(r)*p),l.push(e/s,1-u)}}let d=s+1;for(let e=0;e<5;e++)for(let t=0;t<s;t++){let n=e*d+t,r=n+d;u.push(n,n+1,r,r,n+1,r+1)}let f=new Pr;return f.setAttribute(`position`,new Sr(c,3)),f.setAttribute(`uv`,new Sr(l,2)),f.setIndex(u),f.computeVertexNormals(),H(f,e)}function sp(e){e.updateMatrixWorld(!0);let t=new rn().copy(e.matrixWorld).invert(),n=new Map,r=new rn;e.traverse(e=>{let i=e;if(!i.isMesh||Array.isArray(i.material))return;let a=i.geometry.index?i.geometry.toNonIndexed():i.geometry.clone();for(let e of Object.keys(a.attributes))e!==`position`&&e!==`normal`&&e!==`uv`&&a.deleteAttribute(e);a.applyMatrix4(r.multiplyMatrices(t,i.matrixWorld));let o=n.get(i.material)??[];o.push(a),n.set(i.material,o),i.geometry.dispose()}),e.clear();for(let[t,r]of n){let n=zf(r);r.forEach(e=>e.dispose()),n&&e.add(H(n,t))}return e}function cp(e){return J(e,{sheen:.5,rough:.7,side:0})}function lp(e,t){for(let n of[-1,1])e.joints.head.add(H(W(.042,16,12),t,{x:n*ff*1.04,y:-.02,z:-.01,sx:.6}))}function up(e,t,n,r,i=1.05){let a=H(Pd(1,n,40,18),t,{rx:-r,sx:ff*1.06*i,sy:ff*.95*i,sz:ff*i});return e.joints.head.add(a),a}var dp={id:`mila`,label:`Mila`,kind:`kid`,skin:9067068,feet:16774894,cheeks:14708863,hatFit:{y:.025,s:1.1},decorate(e){let t=cp(2759703);lp(e,e.skinMaterial),up(e,t,1.25,.45,1.07);for(let n=0;n<11;n++){let r=-1.25+n/10*2.5,i=new R(Math.sin(r)*.255,.115+.05*Math.cos(r),Math.cos(r)*.2);Math.abs(r)<.5&&(i.y+=.02),e.joints.head.add(H(W(.045,12,10),t,{x:i.x,y:i.y,z:i.z}))}let n=[];for(let r of[-1,1]){let i=new z;i.position.set(r*.2,.2,-.04),i.add(H(W(.1,18,14),t));for(let e=0;e<8;e++){let n=e/8*Math.PI*2;i.add(H(W(.05,12,10),t,{x:Math.cos(n)*.075,y:Math.sin(n)*.075,z:.01}))}i.add(H(W(.055,12,10),t,{z:.06})),e.joints.head.add(i),n.push(i)}return e=>{n.forEach((t,n)=>t.rotation.set(0,0,.05*Math.sin(e*2.2+n*1.7)))}}},fp={id:`theo`,label:`Theo`,kind:`kid`,skin:16175800,feet:15332351,cheeks:16748447,hatFit:{y:.012,s:1.05},decorate(e){let t=cp(14251835);lp(e,e.skinMaterial),up(e,t,1.3,.42,1.045);let n=Df(-.04,.135),r=H(W(1,24,16),t,{x:n.pos.x,y:n.pos.y,z:n.pos.z-.045,sx:.19,sy:.075,sz:.09,rz:-.28,rx:-.35}),i=new z;i.position.set(.02,.245,.03),i.rotation.set(.2,0,-.3),i.add(H(new Bo(.035,.016,10,24,Math.PI*1.5),t,{ry:Math.PI/2})),e.joints.head.add(r,i),e.hatHidden.push(r,i);let a=new fi({color:13208164});for(let[t,n]of[[.12,-.05],[.15,-.035],[.135,-.025]])for(let r of[-1,1]){let i=Df(r*t,n),o=H(W(.0045,6,5),a);o.position.copy(i.pos),o.castShadow=!1,e.joints.head.add(o)}return e=>{i.rotation.z=-.3+.12*Math.sin(e*3.1)}}},pp={id:`kai`,label:`Kai`,kind:`kid`,skin:14262906,feet:16773590,cheeks:15892358,hatFit:{y:.012,s:1.06},decorate(e){let t=J(2038303,{sheen:.35,rough:.45,side:0});lp(e,e.skinMaterial),up(e,t,1.42,.12,1.05),e.joints.head.add(H(Pd(1,1.9,40,18),t,{rx:-1.3,sx:ff*1.1,sy:ff*.98,sz:ff*1.05,z:-.01})),e.joints.head.add(H(new ha(.02,.07,8),t,{y:.265,z:-.06,rx:-.6,rz:.4}))}};function mp(e,t){let n=new fi({color:t});for(let[t,r]of[[.12,-.05],[.15,-.035],[.135,-.025],[.165,-.055]])for(let i of[-1,1]){let a=H(W(.0045,6,5),n);a.position.copy(Df(i*t,r).pos),a.castShadow=!1,e.joints.head.add(a)}}var hp={id:`rosie`,label:`Rosie`,kind:`kid`,skin:16173224,feet:16773366,cheeks:16748447,hatFit:{y:.015,s:1.06},decorate(e){let t=cp(11028010),n=Y(8378032,{rough:.35});lp(e,e.skinMaterial),up(e,t,1.3,.38,1.05);let r=Df(0,.13),i=H(W(1,24,16),t,{x:0,y:r.pos.y,z:r.pos.z-.05,sx:.2,sy:.07,sz:.09,rx:-.4});e.joints.head.add(i),e.hatHidden.push(i);let a=[];for(let r of[-1,1]){let i=U(r*.25,.06,-.06);i.rotation.z=r*.5,i.add(H(K(.03,.012,Math.PI*2,8,20),n,{rx:Math.PI/2-.3,ry:r*.5}));for(let e=0;e<3;e++)i.add(H(W(.055-e*.01,14,10),t,{y:-.045-e*.05,x:r*e*.012}));e.joints.head.add(i),a.push(i)}return mp(e,13666916),(e,t,n)=>{a.forEach((t,r)=>{let i=r===0?-1:1;t.rotation.z=i*(.5+.08*Math.sin(e*2.4+r))+Mt.clamp(n.velY*.15,-.3,.3)*i,t.rotation.x=.06*Math.sin(e*1.7+r)})}}},gp={id:`niko`,label:`Niko`,kind:`kid`,skin:12159587,feet:15333119,cheeks:15233919,hatFit:{y:.02,s:1.07},decorate(e){let t=cp(2759959);lp(e,e.skinMaterial),up(e,t,1.22,.4,1.05);for(let n=0;n<26;n++){let r=n*2.39996,i=Math.sqrt((n+.5)/26)*.95*1.05,a=new R(Math.sin(i)*Math.cos(r),Math.cos(i),Math.sin(i)*Math.sin(r));if(a.applyAxisAngle(new R(1,0,0),-.4),a.z>.55&&a.y<.75)continue;let o=new R(a.x*ff*1.1,a.y*ff*1.01,a.z*ff*1.07),s=H(W(.042+n%3*.004,12,10),t,{x:o.x,y:o.y,z:o.z});e.joints.head.add(s),o.y>.12&&e.hatHidden.push(s)}let n=Y(7029808,{rough:.3}),r=Y(14676223,{opacity:.25,rough:.05});r.depthWrite=!1;let i=new z,a=Df(Sf.x,Sf.y).pos.z+.022;for(let e of[-1,1]){i.add(H(K(.056,.008,Math.PI*2,10,32),n,{x:e*Sf.x,z:a}));let t=H(new pa(.054,28),r,{x:e*Sf.x,z:a-.002});t.castShadow=!1,i.add(t),i.add($f(n,new R(e*.15,.004,a-.02),new R(e*.258,0,.17),.006),$f(n,new R(e*.258,0,.17),new R(e*.292,0,0),.006))}i.add(H(K(.02,.007,Math.PI,8,14),n,{y:.006,z:a+.004})),e.joints.face.add(i),e.eyesHidden.push(i)}},_p={id:`zoe`,label:`Zoe`,kind:`kid`,skin:11037509,feet:16773622,cheeks:15233919,hatFit:{y:.02,s:1.07},decorate(e){let t=cp(3810328),n=Y(16748472,{rough:.35});lp(e,e.skinMaterial),up(e,t,1.32,.42,1.05);let r=Df(-.04,.14),i=H(W(1,24,16),t,{x:-.03,y:r.pos.y,z:r.pos.z-.05,sx:.19,sy:.065,sz:.09,rx:-.45,rz:.3});e.joints.head.add(i),e.hatHidden.push(i);for(let n of[-1,1])e.joints.head.add(H(W(1,16,12),t,{x:n*.248,y:-.075,z:0,sx:.05,sy:.12,sz:.07,rz:n*.12}));let a=U(0,-.03,-.24);a.add(Xf(n,1.2,{y:.02,z:-.03,ry:Math.PI}));let o=[];for(let e=0;e<4;e++){let n=H(W(.05-e*.006,14,10),t,{y:-.03-e*.045,z:-.02-e*.012,sx:1.05,sz:.9});a.add(n),o.push(n)}e.joints.head.add(a);let s=new Yd(0,50,5);return(e,t,n)=>{s.step(-n.spinVel*.12,t),a.rotation.z=.08*Math.sin(e*2)+s.value,a.rotation.x=-.15+Mt.clamp(-n.velY*.2,-.4,.4),o.forEach((t,n)=>t.position.x=.008*n*Math.sin(e*2.4-n))}}},vp=3090992,yp={id:`panda`,label:`Panda`,kind:`animal`,skin:16513783,limbs:vp,cheeks:16752560,muzzle:{color:16777215,y:-.085,z:.19,sx:.1,sy:.068,sz:.075},nose:{color:vp,size:.023},hatFit:{y:.01,s:1.04},decorate(e){let t=J(vp,{sheen:.7,rough:.95,side:0});for(let n of[-1,1]){let r=Of(H(W(1,20,14),t,{sx:.058,sy:.074,sz:.014}),Df(n*(Sf.x+.006),Sf.y-.008),-.004);r.rotateZ(n*.55),r.castShadow=!1,e.joints.head.add(r)}let n=[];for(let r of[-1,1]){let i=U(r*.18,.17,-.02);i.add(H(W(.072,18,14),t,{sz:.65})),e.joints.head.add(i),n.push(i)}return e.joints.spine.add(H(Tf(.21,.33,1.006,{steps:6}),t)),e.joints.tail.add(H(W(.04,12,10),e.skinMaterial)),e=>{n.forEach((t,n)=>t.rotation.z=.05*Math.sin(e*1.5+n*2))}}},bp=11892810,xp=[dp,Xd,fp,Zd,pp,Qd,hp,{id:`puppy`,label:`Puppy`,kind:`animal`,favoriteFood:`cookie`,skin:16049353,belly:16775148,feet:16775148,cheeks:16751258,muzzle:{color:16775148,y:-.085,z:.19,sx:.112,sy:.075,sz:.08},nose:{color:2825756,size:.026},hatFit:{y:0,s:1.03},decorate(e){let t=J(bp,{sheen:.9,side:0}),n=Of(H(W(1,20,14),t,{sx:.075,sy:.068,sz:.014}),Df(Sf.x+.01,Sf.y+.008),-.004);n.castShadow=!1,e.joints.head.add(n),e.joints.spine.add(H(Tf(.08,.22,1,{pad:.003,phiStart:Math.PI-.6,phiLength:1,steps:6}),t));let r=[];for(let n of[-1,1]){let i=U(n*.215,.14,-.02);i.add(H(Id(.058,.13,8,14),t,{y:-.1,sz:.42})),e.joints.head.add(i),r.push(i)}let i=U();i.add(H(Id(.026,.08,6,10),e.skinMaterial,{y:.05,z:-.02,rx:-.5})),i.add(H(W(.03,12,10),t,{y:.1,z:-.045})),e.joints.tail.add(i);let a=[new Yd(0,70,6),new Yd(0,70,6)];return(e,t,n)=>{let o=Mt.clamp(-n.velY*.5,-.8,.8);r.forEach((r,i)=>{let s=i===0?-1:1;a[i].step(o+n.headVel*.04*s,t),r.rotation.z=s*(.22-a[i].value*.6),r.rotation.x=.08+.05*Math.sin(e*1.4+i)}),i.rotation.z=.55*Math.sin(e*10),i.rotation.x=-.2+.05*Math.sin(e*2)}}},gp,yp,$d,_p,nf,tf],Sp={id:`mannequin`,label:`Mannequin`,kind:`animal`,skin:16777215,cheeks:16777215,hatFit:{y:0,s:1},decorate(){}},Cp=new R;function wp(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;Cp.copy(t),Cp[r]=0,Cp.normalize();let l=.5*o/(o+s),u=1-Cp.angleTo(e)/c;return Math.sign(Cp[n])===1?u*l:s/(o+s)+l+l*(1-u)}var Tp=class e extends da{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new R,c=new R,l=new R(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new R,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=wp(m,c,`z`,`y`,i,n),f[a+1]=1-wp(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-wp(m,c,`z`,`y`,i,n),f[a+1]=1-wp(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-wp(m,c,`x`,`z`,i,e),f[a+1]=wp(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-wp(m,c,`x`,`z`,i,e),f[a+1]=1-wp(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-wp(m,c,`x`,`y`,i,e),f[a+1]=1-wp(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=wp(m,c,`x`,`y`,i,e),f[a+1]=1-wp(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}};function $(){let e={};return{map:e,add(t,...n){(e[t]??=[]).push(...n)}}}function Ep(e){let t=[];for(let n of[-1,1]){let r=new R(n*.152,.005,.25),i=new R(n*.258,0,.17),a=new R(n*.292,0,0);t.push($f(e,r,i,.0065),$f(e,i,a,.0065))}return t}var Dp=Df(Sf.x,Sf.y).pos.z,Op={id:`round-glasses`,label:`Round glasses`,slot:`eyes`,tab:`extras`,colors:[{main:9132604,accent:13625855},{main:16739211,accent:16770028},{main:16106818,accent:16774870},{main:3947594,accent:15134975}],build({main:e,accent:t}){let n=$(),r=Y(e,{rough:.3}),i=Y(t,{opacity:.28,rough:.05});i.depthWrite=!1;let a=Dp+.024;for(let e of[-1,1]){n.add(`face`,H(K(.058,.0095,Math.PI*2,10,36),r,{x:e*Sf.x,z:a}));let t=H(new pa(.056,32),i,{x:e*Sf.x,z:a-.002});t.castShadow=!1,n.add(`face`,t)}return n.add(`face`,H(K(.022,.0075,Math.PI,8,16),r,{y:.006,z:a+.004}),...Ep(r)),{parts:n.map}}},kp={id:`heart-sunglasses`,label:`Heart sunnies`,slot:`eyes`,tab:`extras`,colors:[{main:16735370,accent:16752575},{main:16765503,accent:16747586},{main:10185727,accent:13218815},{main:3985359,accent:10481904}],build({main:e,accent:t}){let n=$(),r=Y(e,{rough:.25}),i=Y(t,{rough:.05,opacity:.88}),a=Dp+.026;for(let e of[-1,1])n.add(`face`,H(Vd(zd(.075),.012,.007),r,{x:e*(Sf.x+.006),y:.004,z:a}),H(Vd(zd(.058),.006,.004),i,{x:e*(Sf.x+.006),y:.006,z:a+.012}));return n.add(`face`,H(K(.02,.008,Math.PI,8,16),r,{y:.03,z:a+.004}),...Ep(r)),{parts:n.map}}},Ap={id:`scarf`,label:`Scarf`,slot:`neck`,tab:`extras`,colors:[{main:16743291,accent:16774118},{main:8308963,accent:16777215},{main:16764764,accent:16747099},{main:10475684,accent:16774118}],build({main:e,accent:t}){let n=$(),r=J(16777215,{map:Z(`knit`,e,X(e,-.12),[16,2]),sheen:1}),i=J(16777215,{map:Z(`stripes`,e,t,[1,2.5]),sheen:1}),a=J(t,{sheen:1});n.add(`collar`,H(K(.132,.047,Math.PI*2,14,48),r,{y:-.02,rx:Math.PI/2,sz:.85}));let o=[];for(let[e,t]of[.06,.1].entries()){let r=U(t,-.04,wf(.26)*1.12+.02-e*.01);r.rotation.z=.08+e*.16,r.add(H(Id(.036,.1-e*.025,6,12),i,{y:-.085+e*.012,sz:.38}));for(let t=0;t<4;t++)r.add(H(G(.005,.005,.035,5),a,{x:-.024+t*.016,y:-.168+e*.024}));n.add(`collar`,r),o.push(r)}let s=new Yd(0,50,5),c=new Yd(0,50,5);return{parts:n.map,animate(e,t,n){s.step(-n.motion.spinVel*.12,t),c.step(Math.max(-.6,Math.min(.6,-n.motion.velY*.35)),t),o.forEach((t,n)=>{t.rotation.x=-.25-Math.abs(c.value)*.6+.03*Math.sin(e*1.7+n),t.rotation.z=.08+n*.16+s.value})}}}},jp={id:`bow-tie`,label:`Bow tie`,slot:`neck`,tab:`extras`,colors:[{main:16739211,accent:16777215},{main:5941734,accent:16769126},{main:16764764,accent:16747099},{main:10185727,accent:16777215}],build({main:e,accent:t}){let n=$(),r=J(16777215,{map:Z(`dots`,e,t,[2,2]),sheen:.5,rough:.5});return n.add(`collar`,Xf(r,1.25,{y:-.035,z:wf(.265)*1.1+.02,rx:-.35})),{parts:n.map}}},Mp={id:`necklace`,label:`Necklace`,slot:`neck`,tab:`extras`,colors:[{main:16757702,accent:11069135,extra:16773544},{main:16775920,accent:16775920,extra:16766688},{main:13011801,accent:9425830,extra:15909198},{main:13084415,accent:9425919,extra:16757702}],build({main:e,accent:t,extra:n}){let r=$(),i=[Y(e,{rough:.15}),Y(t,{rough:.15}),Y(n??e,{rough:.15})],a=new z;for(let e=0;e<17;e++){let t=-1.55+e/16*3.1,n=Math.cos(t),r=-.015-.06*n*n,o=wf(.3+r)*1.12+.02;a.add(H(W(e%2?.016:.02,14,10),i[e%3],{x:Math.sin(t)*o,y:r,z:n*o}))}return a.add(H(Vd(zd(.03),.012,.008),i[1],{y:-.1,z:wf(.19999999999999998)*1.12+.02,rx:-.35})),r.add(`collar`,sp(a)),{parts:r.map}}},Np={id:`cape`,label:`Super cape`,slot:`back`,tab:`wings`,view:`back`,colors:[{main:16735324,accent:16769126},{main:8019199,accent:14278118},{main:4033535,accent:16777215},{main:16748486,accent:16765503}],build({main:e,accent:t}){let n=$(),r=J(e,{sheen:.6,rough:.6}),i=Y(t,{rough:.3}),a=U(0,0,-.02),o=new ma(.135,.3,.45,40,6,!0,Math.PI/2-.35,Math.PI+.7);a.add(H(o,r,{y:-.45/2})),a.add(H(Vd(Bd(.055,.026),.012,.007),i,{y:-.21,z:-.218,ry:Math.PI,rx:-.36})),n.add(`collar`,a,H(K(.128,.014,Math.PI*2,8,40),r,{y:0,rx:Math.PI/2})),n.add(`collar`,H(Vd(Bd(.028,.013),.01,.006),i,{y:-.01,z:.142,rx:-.4}));let s=new Yd(.1,40,6);return{parts:n.map,animate(e,t,n){let r=n.motion,i=.12+Math.min(.9,Math.abs(r.spinVel)*.12+Math.abs(r.velY)*.5)+.03*Math.sin(e*1.6);s.step(i,t),a.rotation.x=s.value}}}},Pp={id:`fairy-wings`,label:`Fairy wings`,slot:`back`,tab:`wings`,view:`back`,colors:[{main:16766704,accent:13218815},{main:13234431,accent:10477823},{main:16774064,accent:16762592},{main:14090201,accent:10479817}],build({main:e,accent:t}){let n=$(),r=new $o({color:e,emissive:e,emissiveIntensity:.3,transparent:!0,opacity:.72,roughness:.2,iridescence:1,iridescenceIOR:1.5,side:2,depthWrite:!1}),i=Hd(t,.8),a=[];for(let e of[-1,1]){let t=U(e*.02,.04,-.01);t.add(H(new pa(1,32),r,{x:e*.2,y:.14,sx:.21,sy:.14,rz:e*.55}),H(new pa(1,28),r,{x:e*.15,y:-.06,sx:.13,sy:.085,rz:-e*.5}),H(new pa(.028,16),i,{x:e*.28,y:.2,z:.001}),H(new pa(.018,16),i,{x:e*.18,y:-.08,z:.001})),t.traverse(e=>e.castShadow=!1),n.add(`back`,sp(t)),a.push(t)}return{parts:n.map,animate(e){a.forEach((t,n)=>{let r=n===0?-1:1;t.rotation.y=-r*(.45+.22*Math.sin(e*6))})}}}},Fp={id:`backpack`,label:`Backpack`,slot:`back`,tab:`wings`,view:`back`,colors:[{main:16752491,accent:16773590},{main:9425919,accent:16769126},{main:12116128,accent:16752562},{main:13809919,accent:16777215}],build({main:e,accent:t}){let n=$(),r=J(e,{sheen:.5,rough:.8,side:0}),i=J(t,{sheen:.5,side:0}),a=J(X(e,-.15),{sheen:.4,side:0});n.add(`back`,H(new Tp(.23,.25,.11,4,.045),r,{y:-.01,z:-.06}),H(new Tp(.17,.095,.045,3,.02),i,{y:-.07,z:-.12}),H(new Tp(.22,.07,.115,3,.03),i,{y:.095,z:-.062}),H(Vd(Bd(.026,.012),.008,.005),r,{y:-.07,z:-.148,ry:Math.PI}),H(K(.03,.008,Math.PI,8,16),a,{y:.13,z:-.06}));let o=(e,t,n=1.13)=>Math.sqrt(Math.max(4e-4,(wf(t)*n)**2-e*e));for(let e of[-1,1]){let t=[new R(e*.065,.28,-.15),new R(e*.095,.325,-.04),new R(e*.1,.3,.07),new R(e*.1,.24,o(.1,.24)),new R(e*.115,.15,o(.115,.15)),new R(e*.15,.1,o(.15,.1))];n.add(`spine`,ep(a,t,.014))}return{parts:n.map}}},Ip={id:`star-glasses`,label:`Star glasses`,slot:`eyes`,tab:`extras`,colors:[{main:16765503,accent:16748459},{main:16735370,accent:16769126},{main:5941734,accent:11789823},{main:11902207,accent:16766704}],build({main:e,accent:t}){let n=$(),r=Y(e,{rough:.25}),i=Y(t,{rough:.05,opacity:.8}),a=Dp+.026;for(let e of[-1,1])n.add(`face`,H(Vd(Bd(.078,.042),.012,.007),r,{x:e*(Sf.x+.006),y:.002,z:a,rz:e*.15}),H(Vd(Bd(.06,.032),.006,.004),i,{x:e*(Sf.x+.006),y:.002,z:a+.012,rz:e*.15}));return n.add(`face`,H(K(.02,.008,Math.PI,8,16),r,{y:.02,z:a+.004}),...Ep(r)),{parts:n.map}}},Lp={id:`lei`,label:`Flower lei`,slot:`neck`,tab:`extras`,colors:[{main:16752562,accent:16773544,extra:16777215},{main:16757631,accent:16769126,extra:16748459},{main:13084415,accent:16777215,extra:10474495},{main:16777215,accent:16765503,extra:16766700}],build({main:e,accent:t,extra:n}){let r=$(),i=[J(e,{sheen:.6,side:0}),J(n??16777215,{sheen:.6,side:0})],a=q(t,{rough:.6}),o=new z;for(let e=0;e<15;e++){let t=e/15*Math.PI*2,n=Math.cos(t),r=-.02-.05*Math.max(0,n)*Math.max(0,n),s=wf(.3+r)*1.12+.025;o.add(Zf(i[e%2],a,1.05,{x:Math.sin(t)*s,y:r,z:n*s,ry:t,rx:-.35*Math.max(0,n)}))}return r.add(`collar`,sp(o)),{parts:r.map}}},Rp={id:`angel-wings`,label:`Angel wings`,slot:`back`,tab:`wings`,view:`back`,colors:[{main:16777215,accent:16773577},{main:16773366,accent:16766700},{main:15661055,accent:13625855},{main:16776166,accent:16771496}],build({main:e,accent:t}){let n=$(),r=[J(e,{sheen:1,rough:.9,side:0}),J(t,{sheen:1,rough:.9,side:0})],i=[];for(let e of[-1,1]){let t=U(e*.04,.05,-.02);for(let n=0;n<3;n++)for(let i=0;i<4;i++){let a=.35+i*.32,o=.11+n*.03-i*.012,s=.07+n*.06;t.add(H(W(1,14,10),r[(n+i)%2],{x:e*(.05+Math.cos(a)*s),y:.05+Math.sin(a)*s*.8-n*.03,z:-.01-n*.012,sx:.03,sy:o,sz:.014,rz:e*(a-Math.PI/2+.3)}))}n.add(`back`,sp(t)),i.push(t)}return{parts:n.map,animate(e){i.forEach((t,n)=>{let r=n===0?-1:1;t.rotation.y=-r*(.35+.16*Math.sin(e*3))})}}}},zp={id:`swim-goggles`,label:`Swim goggles`,slot:`eyes`,tab:`extras`,colors:[{main:16748459,accent:10479871},{main:5941734,accent:14087679},{main:16765503,accent:10937249},{main:3814456,accent:10474495}],build({main:e,accent:t}){let n=$(),r=Y(e,{rough:.35}),i=Y(t,{rough:.05,opacity:.55});i.depthWrite=!1;let a=Dp+.026,o=new z;for(let e of[-1,1]){o.add(H(K(.055,.014,Math.PI*2,10,32),r,{x:e*(Sf.x+.004),z:a,sy:.82}));let t=H(new pa(.052,28),i,{x:e*(Sf.x+.004),z:a+.004,sy:.82});t.castShadow=!1,o.add(t)}return o.add(H(Id(.009,.03,4,6),r,{z:a+.004,rz:Math.PI/2})),o.add(H(K(1,.011,Math.PI*2,6,48),r,{rx:Math.PI/2,sx:.292,sy:.276})),n.add(`face`,o),{parts:n.map}}},Bp={id:`medal`,label:`Gold medal`,slot:`neck`,tab:`extras`,colors:[{main:16106818,accent:16735340},{main:14278118,accent:5941734},{main:15246187,accent:10937249},{main:16106818,accent:13084415}],build({main:e,accent:t}){let n=$(),r=Y(e,{rough:.2,metal:.55}),i=J(t,{sheen:.6}),a=new z,o=e=>wf(.3+e)*1.11+.012;for(let e of[-1,1]){let t=new R(e*.075,-.005,o(-.005)*.7),n=new R(e*.012,-.11,o(-.11)),r=H(new da(.03,t.distanceTo(n),.005),i);r.position.copy(t).add(n).multiplyScalar(.5),r.quaternion.setFromUnitVectors(new R(0,1,0),t.clone().sub(n).normalize()),a.add(r)}let s=-.14;return a.add(H(G(.045,.045,.012,28),r,{y:s,z:o(s)+.004,rx:Math.PI/2-.3}),H(Vd(Bd(.026,.012),.006,.004),Y(X(e,.3),{rough:.2,metal:.4}),{y:s,z:o(s)+.013,rx:-.3})),n.add(`collar`,sp(a)),{parts:n.map}}},Vp={id:`necktie`,label:`Necktie`,slot:`neck`,tab:`extras`,colors:[{main:16739179,accent:16765503},{main:5932741,accent:16777215},{main:8115081,accent:16773544},{main:11902207,accent:16757713}],build({main:e,accent:t}){let n=$(),r=Y(e,{rough:.4}),i=Y(t,{rough:.25,metal:.3}),a=new Ka;a.moveTo(-.018,0),a.lineTo(.018,0),a.lineTo(.034,-.15),a.lineTo(0,-.18),a.lineTo(-.034,-.15),a.closePath();let o=wf(.265)*1.1+.015,s=new z;return s.add(H(W(1,14,10),r,{y:-.03,z:o,sx:.025,sy:.022,sz:.016}),H(Vd(a,.006,.004),r,{y:-.045,z:o-.004,rx:-.33}),H(new da(.05,.008,.006),i,{y:-.1,z:wf(.2)*1.1+.022,rx:-.33})),n.add(`collar`,sp(s)),{parts:n.map}}};function Hp(e,t){let n=e.getAttribute(`uv`);for(let e=0;e<n.count;e++)n.setXY(e,n.getX(e)*t,n.getY(e)*t);return e}var Up=[Op,kp,Ap,jp,Mp,Np,Pp,Fp,Ip,Lp,Rp,zp,Bp,Vp,{id:`bandana`,label:`Bandana`,slot:`neck`,tab:`extras`,colors:[{main:16739179,accent:16777215},{main:5941734,accent:16777215},{main:16765503,accent:16747099},{main:16752582,accent:16777215}],build({main:e,accent:t}){let n=$(),r=J(16777215,{map:Z(`dots`,e,t,[1,1]),sheen:.5,side:0}),i=J(e,{sheen:.5}),a=new Ka;a.moveTo(-.085,0),a.quadraticCurveTo(0,.012,.085,0),a.quadraticCurveTo(.03,-.05,.006,-.1),a.quadraticCurveTo(0,-.108,-.006,-.1),a.quadraticCurveTo(-.03,-.05,-.085,0);let o=wf(.27)*1.12+.008;return n.add(`collar`,H(K(.128,.017,Math.PI*2,10,40),i,{y:-.025,rx:Math.PI/2,sz:.8}),H(Hp(Vd(a,.004,.004),8),r,{y:-.03,z:o,rx:-.35}),H(W(.022,12,10),i,{y:-.025,z:-.128}),H(Id(.012,.03,4,8),i,{x:.016,y:-.05,z:-.135,rz:.5,sz:.5}),H(Id(.012,.03,4,8),i,{x:-.016,y:-.05,z:-.135,rz:-.5,sz:.5})),{parts:n.map}}},{id:`clown-nose`,label:`Clown nose`,slot:`nose`,tab:`extras`,colors:[{main:16731486,accent:16777215},{main:16752582,accent:16777215},{main:5941734,accent:16777215},{main:16765503,accent:16777215}],build({main:e,accent:t}){let n=$(),r=new z;return r.add(H(W(.043,24,18),Y(e,{rough:.15})),H(W(.011,10,8),Hd(t,.7),{x:-.014,y:.017,z:.034,sz:.4})),r.position.set(0,-.058,.268),n.add(`face`,r),{parts:n.map,animate(e){let t=Math.max(0,Math.sin(e*1.3))**12;r.scale.set(1+.12*t,1-.1*t,1-.08*t)}}}},{id:`turtle-shell`,label:`Turtle shell`,slot:`back`,tab:`wings`,view:`back`,colors:[{main:8115081,accent:14283460},{main:5941734,accent:14085375},{main:16752582,accent:16773622},{main:16757575,accent:16773544}],build({main:e,accent:t}){let n=$(),r=Y(e,{rough:.35}),i=Y(t,{rough:.35}),a=Y(X(e,-.2),{rough:.4}),o=J(X(e,-.25),{sheen:.4,side:0}),s=new z;s.position.set(0,-.01,-.005),s.add(H(Pd(1,Math.PI/2,32,12),r,{rx:-Math.PI/2,sx:.17,sy:.095,sz:.2}),H(K(1,.09,Math.PI*2,8,40),a,{sx:.17,sy:.2,sz:.12}),H(W(1,20,12),i,{y:0,z:-.093,sx:.06,sy:.07,sz:.012}));for(let e=0;e<6;e++){let t=e/6*Math.PI*2+Math.PI/6,n=Math.cos(t)*.105,r=Math.sin(t)*.125,a=1-(n/.17)**2-(r/.2)**2,o=-.095*Math.sqrt(Math.max(0,a));s.add(H(W(1,16,10),i,{x:n,y:r,z:o-.002,sx:.042,sy:.045,sz:.012,rz:t,ry:-n*2.5,rx:r*2.2}))}n.add(`back`,sp(s));let c=(e,t,n=1.13)=>Math.sqrt(Math.max(4e-4,(wf(t)*n)**2-e*e));for(let e of[-1,1]){let t=[new R(e*.065,.28,-.15),new R(e*.095,.325,-.04),new R(e*.1,.3,.07),new R(e*.1,.24,c(.1,.24)),new R(e*.115,.15,c(.115,.15)),new R(e*.15,.1,c(.15,.1))];n.add(`spine`,ep(o,t,.013))}return{parts:n.map}}}],Wp=[{id:`shorts`,label:`Shorts`,slot:`bottom`,tab:`bottoms`,colors:[{main:7315416,accent:16774112},{main:16748451,accent:16777215},{main:16764764,accent:16777215},{main:10475684,accent:16777215}],build({main:e,accent:t}){let n=$(),r=J(16777215,{map:Z(`denim`,e,e,[4,2]),sheen:.4}),i=J(X(e,.15),{sheen:.4});n.add(`spine`,Vf(r,-.095,.09,1.055),Uf(J(X(e,-.1),{sheen:.4}),.06,.095,1.07),H(W(.012,10,8),Y(t),qf(.078,1.07,.004)));for(let e of kf)n.add(ip(e),Kf(r,.1,.088,i,1.08));return{parts:n.map}}},{id:`tutu`,label:`Tutu`,slot:`bottom`,tab:`bottoms`,armsOut:.75,colors:[{main:16757713,accent:16748472},{main:14074623,accent:11902207},{main:12120284,accent:9428162},{main:16774896,accent:16766688}],build({main:e,accent:t}){let n=$(),r=Y(t,{rough:.35}),i=J(e,{sheen:.6}),a=[J(X(e,.2),{sheen:1,opacity:.88}),J(e,{sheen:1,opacity:.88}),J(X(t,.15),{sheen:1,opacity:.9})];n.add(`spine`,Vf(i,-.095,.06,1.045),Uf(r,.02,.085,1.075),H(Rd(.18,.37,.04,-.03,9,.025),a[0]),H(Rd(.18,.34,.035,-.01,9,.022),a[1],{ry:.17}),H(Rd(.18,.31,.04,.012,9,.02),a[2],{ry:.35}));for(let e of kf)n.add(ip(e),Kf(i,.045,.084));return{parts:n.map}}},{id:`overalls`,label:`Overalls`,slot:`bottom`,tab:`bottoms`,colors:[{main:5998277,accent:16106818},{main:16752562,accent:16777215},{main:15249483,accent:8014634},{main:10274209,accent:16774112}],build({main:e,accent:t}){let n=$(),r=J(16777215,{map:Z(`denim`,e,e,[4,2]),sheen:.4}),i=J(X(e,.2),{sheen:.4}),a=Y(t,{metal:.4,rough:.25}),o=1.1,s=.245;n.add(`spine`,Vf(r,-.095,.1,1.075),H(Tf(.05,s,o,{phiStart:-.58,phiLength:1.16,steps:6}),r),Qf(J(t,{sheen:.6,side:0}),.03,qf(.16,o,.006)));for(let e of[-1,1]){let t=wf(s)*o,i=e*.07,c=[new R(i,.235,t+.004),new R(e*.085,.3,.09),new R(e*.09,.322,0),new R(e*.08,.29,-.1),new R(e*.06,.2,-wf(.2)*o-.004),new R(e*.04,.1,-wf(.1)*1.08)];n.add(`spine`,ep(r,c,.014),H(W(.015,12,8),a,{x:i,y:.23299999999999998,z:t+.016,sz:.6}))}for(let e of kf)n.add(ip(e),Kf(r,.11,.09,i,1.08));return{parts:n.map}}},{id:`dot-pants`,label:`Dotty pants`,slot:`bottom`,tab:`bottoms`,colors:[{main:16762585,accent:16777215},{main:11065584,accent:16777215},{main:16773544,accent:16752562},{main:13101488,accent:16777215}],build({main:e,accent:t}){let n=$(),r=J(16777215,{map:Z(`dots`,e,t,[4,2]),sheen:.7}),i=J(16777215,{map:Z(`dots`,e,t,[3,3]),sheen:.7}),a=J(X(e,-.08),{sheen:.7});n.add(`spine`,Vf(r,-.095,.09,1.05),Hf(a,.088,1.06,.014));for(let e of kf)n.add(ip(e),Kf(i,.215,.082,a,1.04));return{parts:n.map}}},{id:`pleated-skirt`,label:`Pleated skirt`,slot:`bottom`,tab:`bottoms`,armsOut:.42,colors:[{main:16748459,accent:16774134},{main:5932741,accent:16769126},{main:9424799,accent:16777215},{main:13208914,accent:16773590}],build({main:e,accent:t}){let n=$(),r=J(16777215,{map:Z(`plaid`,e,t,[8,2]),sheen:.5}),i=J(X(e,-.1),{sheen:.5}),a=J(X(e,.5),{sheen:.5});n.add(`spine`,Vf(a,-.095,.06,1.04),Uf(i,.03,.085,1.075),op(r,wf(.04)*1.08,.27,.045,-.115,22,.016));for(let e of kf)n.add(ip(e),Kf(a,.04,.083));return{parts:n.map}}},{id:`jeans`,label:`Jeans`,slot:`bottom`,tab:`bottoms`,colors:[{main:5998277,accent:16748459},{main:9418214,accent:16765503},{main:4153247,accent:16739179},{main:15907020,accent:16777215}],build({main:e,accent:t}){let n=$(),r=J(16777215,{map:Z(`denim`,e,e,[4,2]),sheen:.4}),i=J(16777215,{map:Z(`denim`,e,e,[2,3]),sheen:.4}),a=J(X(e,.22),{sheen:.4}),o=J(t,{sheen:.6,side:0});n.add(`spine`,Vf(r,-.095,.09,1.055),Uf(J(X(e,-.1),{sheen:.4}),.06,.095,1.07),H(W(.012,10,8),Y(16106818,{metal:.4}),qf(.078,1.07,.004)));for(let e of kf)n.add(ip(e),Kf(i,.215,.085,a,1.06)),e===`L`&&n.add(ip(e),Qf(o,.026,{y:-.13,z:.09,rx:-.05}));return{parts:n.map}}},{id:`striped-leggings`,label:`Stripy leggings`,slot:`bottom`,tab:`bottoms`,colors:[{main:16752562,accent:16777215},{main:9425919,accent:16769126},{main:13084415,accent:10937249},{main:3814456,accent:16748459}],build({main:e,accent:t}){let n=$(),r=J(16777215,{map:Z(`stripes`,e,t,[4,2]),sheen:.6}),i=J(16777215,{map:Z(`stripes`,e,t,[1,6]),sheen:.6});n.add(`spine`,Vf(r,-.095,.09,1.04),Uf(J(e,{sheen:.6}),.06,.095,1.055));for(let e of kf)n.add(ip(e),Kf(i,.225,.075,void 0,1));return{parts:n.map}}},{id:`denim-skirt`,label:`Denim skirt`,slot:`bottom`,tab:`bottoms`,armsOut:.3,colors:[{main:7315416,accent:16765503},{main:11061488,accent:16748459},{main:16752562,accent:16777215},{main:15260872,accent:9418214}],build({main:e,accent:t}){let n=$(),r=J(16777215,{map:Z(`denim`,e,e,[6,2]),sheen:.4}),i=J(X(e,.35),{sheen:.3}),a=J(X(e,.55),{sheen:.4}),o=Y(t,{rough:.3,metal:.2});n.add(`spine`,Vf(a,-.095,.06,1.04),H(Ld([[.258,-.1],[.225,-.02],[.198,.06],[.19,.095]]),r),H(K(.258,.007,Math.PI*2,6,48),i,{y:-.09,rx:Math.PI/2}),Uf(J(X(e,-.08),{sheen:.4}),.065,.1,1.08),...[.04,-.02].map(e=>H(W(.011,10,8),o,{y:e,z:.226+(.04-e)*.45+.004})));for(let e of kf)n.add(ip(e),Kf(a,.04,.083));return{parts:n.map}}},{id:`ruffle-skirt`,label:`Ruffle skirt`,slot:`bottom`,tab:`bottoms`,armsOut:.48,colors:[{main:16752582,accent:16773544},{main:10474495,accent:16777215},{main:13084415,accent:16766688},{main:16757631,accent:16774894}],build({main:e,accent:t}){let n=$(),r=[J(e,{sheen:.8}),J(t,{sheen:.8}),J(X(e,.3),{sheen:.8})],i=J(X(e,.5),{sheen:.5}),a=J(X(e,-.12),{sheen:.5});n.add(`spine`,Vf(i,-.095,.06,1.04),Uf(a,.03,.085,1.075),H(Rd(.186,.215,.05,-.012,10,.008,72,3),r[0]),H(Rd(.205,.252,0,-.064,11,.012,72,3),r[1]),H(Rd(.238,.292,-.052,-.118,12,.016,72,3),r[2]));for(let e of kf)n.add(ip(e),Kf(i,.04,.083));return{parts:n.map}}},{id:`joggers`,label:`Joggers`,slot:`bottom`,tab:`bottoms`,colors:[{main:9416928,accent:16777215},{main:16752576,accent:16777215},{main:8378032,accent:16774894},{main:16761933,accent:16747099}],build({main:e,accent:t}){let n=$(),r=J(e,{sheen:.9,rough:.95}),i=J(16777215,{map:Z(`knit`,X(e,-.06),X(e,-.16),[14,1]),sheen:.9}),a=J(t,{sheen:.4});n.add(`spine`,Vf(r,-.095,.085,1.05),Uf(i,.04,.09,1.063),...[-1,1].map(e=>H(Id(.0045,.04,4,6),a,{...qf(.035,1.07,.004,e*.07),rz:e*.12})));for(let e of kf){let t=Af(e);n.add(ip(e),Kf(r,.2,.087,void 0,.93),H(G(.083,.082,.032,24,!0),i,{y:-.2}),H(Id(.006,.17,4,6),a,{x:t*.087,y:-.1,rz:t*.02}))}return{parts:n.map}}}],Gp=new mn(2.367,.045,.194);function Kp(e){return()=>{let t=$(),n=new z;e(n);let r=new z;r.rotation.copy(Gp),r.scale.setScalar(1.25),r.add(n);let i=new z;return i.position.set(.07,-.051,.067),i.add(r),t.add(`handR`,sp(i)),{parts:t.map}}}function qp(e,t,n,r,i,a){return{id:e,label:t,slot:`food`,tab:`food`,view:`three-quarter`,food:{crumbs:n},colors:[{main:r,accent:i}],build:Kp(a)}}var Jp=[qp(`apple`,`Apple`,16773590,16735324,8115081,e=>{e.add(H(W(.055,24,18),Y(16735324,{rough:.25}),{sy:.9}),H(G(.004,.005,.03,6),q(8017472),{y:.055}),H(W(1,12,8),q(8115081),{x:.015,y:.062,sx:.022,sy:.008,sz:.012,rz:-.4}))}),qp(`banana`,`Banana`,16774084,16769126,9071164,e=>{let t=new Va(new R(-.07,.04,0),new R(0,-.04,.01),new R(.07,.04,0));e.add(H(new Vo(t,20,.022,10,!1),q(16769126,{rough:.6})),H(W(.012,8,6),q(9071164),{x:-.07,y:.04}),H(W(.014,8,6),q(13217866),{x:.07,y:.04}))}),qp(`carrot`,`Carrot`,16755021,16752445,8115081,e=>{let t=q(16752445,{rough:.6}),n=q(7323482);e.add(H(Fd(.03,.15,16),t,{y:-.02,rz:Math.PI}));for(let t of[.02,-.02,-.06])e.add(H(K(.026-(.02-t)*.16,.003,Math.PI*2,4,16),q(15238701),{y:t,rx:Math.PI/2}));for(let t of[-.4,0,.4])e.add(H(Id(.008,.06,3,6),n,{y:.085,x:t*.03,rz:t}))}),qp(`strawberry`,`Strawberry`,16743306,16731501,8115081,e=>{e.add(H(Ld([[0,-.06],[.025,-.045],[.045,-.01],[.048,.02],[.03,.04],[0,.045]]),Y(16777215,{map:Z(`dots`,16731501,16769126,[5,3]),rough:.3})));for(let t=0;t<5;t++){let n=t/5*Math.PI*2;e.add(H(Fd(.014,.035,6),q(7323482),{x:Math.sin(n)*.02,y:.045,z:Math.cos(n)*.02,rx:Math.cos(n)*1.3,rz:-Math.sin(n)*1.3,sz:.4}))}}),qp(`watermelon`,`Watermelon`,16739194,16739194,6274922,e=>{let t=.09,n=Math.PI/3,r=(e,t)=>{let r=new Ka;return r.moveTo(Math.cos(-n/2-Math.PI/2)*e,Math.sin(-n/2-Math.PI/2)*e),r.absarc(0,0,t,-n/2-Math.PI/2,n/2-Math.PI/2,!1),e>0?r.absarc(0,0,e,n/2-Math.PI/2,-n/2-Math.PI/2,!0):r.lineTo(0,0),r},i=H(Vd(r(0,t*.86),.022,.004),q(16739194,{rough:.5})),a=H(Vd(r(t*.86,t),.024,.004),q(6274922,{rough:.6}));e.add(i,a);for(let[t,n]of[[-.012,-.04],[.014,-.05],[0,-.065]])e.add(H(W(.005,6,4),Hd(2825756),{x:t,y:n,z:.014,sy:1.6}));e.rotation.z=Math.PI,e.position.y=.03}),qp(`broccoli`,`Broccoli`,8111210,6269007,11917724,e=>{let t=q(6269007,{rough:.95});e.add(H(G(.016,.022,.07,10),q(11917724),{y:-.03})),e.add(H(W(.035,14,10),t,{y:.025}));for(let n=0;n<6;n++){let r=n/6*Math.PI*2;e.add(H(W(.026,12,8),t,{x:Math.cos(r)*.03,y:.015,z:Math.sin(r)*.03}))}}),qp(`cookie`,`Cookie`,14262369,14262369,5913126,e=>{e.add(H(G(.055,.055,.016,28),q(14262369,{rough:.9}),{rx:Math.PI/2}));for(let[t,n]of[[-.02,.02],[.022,.012],[0,-.022],[-.028,-.012],[.026,-.024]])for(let r of[-.009,.009])e.add(H(W(.007,6,4),q(5913126),{x:t,y:n,z:r,sz:.5}))}),qp(`cupcake`,`Cupcake`,16757702,16757702,16748459,e=>{let t=J(16762585,{sheen:.6,side:0});e.add(H(G(.045,.034,.05,20,!0),Y(16777215,{map:Z(`stripes`,16748459,16777215,[6,1]),rough:.5,side:2}),{y:-.03})),e.add(H(G(.034,.034,.004,20),q(13208914),{y:-.054})),e.add(H(K(.038,.016,Math.PI*2,10,24),t,{y:0,rx:Math.PI/2})),e.add(H(K(.026,.014,Math.PI*2,10,20),t,{y:.02,rx:Math.PI/2})),e.add(H(W(.018,12,10),t,{y:.036})),e.add(H(W(.012,10,8),Y(16727386,{rough:.2}),{y:.058}))}),qp(`pizza`,`Pizza`,16767354,16765503,16739164,e=>{let t=new Ka;t.moveTo(0,-.08),t.lineTo(.06,.05),t.lineTo(-.06,.05),t.closePath(),e.add(H(Vd(t,.01,.003),q(16765503,{rough:.7})),H(Id(.013,.11,4,8),q(14262369,{rough:.9}),{y:.055,rz:Math.PI/2}));for(let[t,n]of[[0,.015],[-.022,.035],[.022,.033],[0,-.025]])e.add(H(G(.012,.012,.004,14),q(16739164),{x:t,y:n,z:.009,rx:Math.PI/2}));e.rotation.z=Math.PI,e.position.y=.02}),qp(`honey`,`Honey`,16763213,16757575,16773590,e=>{let t=Y(15246141,{rough:.35}),n=Y(16763213,{rough:.1});e.add(H(Ld([[0,-.05],[.04,-.048],[.055,-.01],[.05,.03],[.038,.045]]),t),H(K(.04,.008,Math.PI*2,8,24),t,{y:.045,rx:Math.PI/2}),H(G(.056,.056,.022,24,!0),q(16773590,{side:2}),{y:0}),H(G(.036,.036,.006,20),n,{y:.046}),H(W(.012,10,8),n,{x:.035,y:.035,z:.02,sy:1.8}))}),qp(`orange`,`Orange`,16757575,16752430,8115081,e=>{e.add(H(W(.056,24,18),q(16752430,{rough:.55}),{sy:.95}),H(W(.008,8,6),q(9071164),{y:.053}),H(W(1,12,8),q(8115081),{x:.016,y:.058,sx:.024,sy:.007,sz:.012,rz:-.35}))}),qp(`grapes`,`Grapes`,11108320,10185686,8115081,e=>{let t=Y(10185686,{rough:.25});[4,3,3,2,1].forEach((n,r)=>{for(let i=0;i<n;i++){let a=(i-(n-1)/2)*.03,o=(r%2?.006:-.004)+(i%2?.004:0);e.add(H(W(.018,14,10),t,{x:a,y:.045-r*.026,z:o}))}}),e.add(H(G(.003,.004,.03,6),q(8017472),{y:.075}),H(W(1,12,8),q(8115081),{x:.022,y:.07,sx:.026,sy:.008,sz:.018,rz:-.3}))}),qp(`donut`,`Donut`,16757702,16757702,14262369,e=>{let t=[16777215,9425919,16769126,8115081,13084415];e.add(H(K(.038,.02,Math.PI*2,16,32),q(14262369,{rough:.8})),H(K(.038,.019,Math.PI*2,14,32),Y(16757702,{rough:.2}),{z:.007,sz:.85}));for(let n=0;n<14;n++){let r=n*2.4,i=.03+n%3*.008;e.add(H(Id(.0025,.008,3,5),q(t[n%t.length]),{x:Math.cos(r)*i,y:Math.sin(r)*i,z:.025,rz:r*1.7}))}}),qp(`sandwich`,`Sandwich`,15980964,15980964,8115081,e=>{let t=new Ka;t.moveTo(-.06,.035),t.lineTo(.06,.035),t.lineTo(0,-.06),t.closePath();let n=q(15980964,{rough:.9}),r=q(13208914,{rough:.9});e.add(H(Vd(t,.012,.006),n,{z:.02}),H(Vd(t,.012,.006),n,{z:-.02}),H(Vd(t,.006,.004),q(16765503,{rough:.6}),{z:.006,s:1.04}),H(Vd(t,.006,.004),q(16739164,{rough:.5}),{z:-.002,s:1.02}),H(Vd(t,.006,.004),q(8115081,{rough:.7}),{z:-.009,s:1.07}),H(Id(.013,.12,4,10),r,{y:.04,rz:Math.PI/2,sz:3.6}))}),qp(`cheese`,`Cheese`,16765503,16765503,15906565,e=>{let t=q(16765503,{rough:.55}),n=q(15251747,{rough:.7}),r=new Ka;r.moveTo(-.055,-.035),r.lineTo(.06,-.035),r.lineTo(-.055,.05),r.closePath(),e.add(H(Vd(r,.05,.006),t));for(let[t,r,i]of[[-.03,0,.012],[.015,-.018,.009],[-.035,.03,.007],[0,.01,.006]])e.add(H(W(i,12,8),n,{x:t,y:r,z:.031,sz:.35}))}),qp(`corn`,`Corn`,16769126,16765503,9425258,e=>{let t=Y(16765503,{rough:.35}),n=q(9425258,{rough:.8,side:2});e.add(H(Id(.026,.07,8,16),q(15909424,{rough:.6}),{y:.01}));for(let n=0;n<8;n++)for(let r=0;r<10;r++){let i=r/10*Math.PI*2+n%2*.31,a=-.03+n*.011,o=.026*(1-Math.max(0,(a-.03)/.04)**2*.5);e.add(H(W(.0075,6,5),t,{x:Math.sin(i)*o,y:a,z:Math.cos(i)*o}))}for(let t of[0,2.1,4.2])e.add(H(Fd(.022,.08,10),n,{x:Math.sin(t)*.022,y:-.05,z:Math.cos(t)*.022,rz:Math.sin(t)*.5,rx:Math.cos(t)*.5+Math.PI,sz:.4}))})],Yp=e=>e===`L`?`handL`:`handR`,Xp={id:`jetpack`,label:`Jetpack`,slot:`back`,tab:`wings`,view:`back`,colors:[{main:14278118,accent:16739194},{main:16752491,accent:5941734},{main:9425919,accent:16765503},{main:13084415,accent:10937249}],build({main:e,accent:t}){let n=$(),r=Y(e,{rough:.25,metal:.3}),i=Y(t,{rough:.3}),a=Y(5920096,{rough:.4}),o=new z;for(let e of[-1,1])o.add(H(Id(.05,.15,8,16),r,{x:e*.062,y:0,z:-.075}),H(K(.05,.008,Math.PI*2,6,20),i,{x:e*.062,y:.04,z:-.075,rx:Math.PI/2}),H(Fd(.034,.05,14),a,{x:e*.062,y:-.15,z:-.075}));o.add(H(new Tp(.08,.15,.06,2,.015),i,{y:0,z:-.04})),o.add(H(W(.012,8,6),new Qo({color:10485663,emissive:7339887,emissiveIntensity:1}),{y:.04,z:-.075})),n.add(`back`,sp(o));let s=new fi({color:16757575,transparent:!0,opacity:.9}),c=new fi({color:16773544,transparent:!0,opacity:.95}),l=[];for(let e of[-1,1]){let t=U(e*.062,-.175,-.075);t.add(H(Fd(.03,.12,12),s,{y:-.06,rx:Math.PI}),H(Fd(.016,.07,10),c,{y:-.035,rx:Math.PI})),t.traverse(e=>e.castShadow=!1),n.add(`back`,t),l.push(t)}return{parts:n.map,animate(e,t,n){let r=1+Math.min(1.5,Math.abs(n.motion.velY)*2);l.forEach((t,n)=>t.scale.set(1,(.8+.3*Math.abs(Math.sin(e*22+n*1.7)))*r,1))}}}},Zp={id:`dragon-wings`,label:`Dragon wings`,slot:`back`,tab:`wings`,view:`back`,colors:[{main:9425258,accent:5938762},{main:12098815,accent:8019199},{main:16748431,accent:14244956},{main:7259880,accent:3903449}],build({main:e,accent:t}){let n=$(),r=Y(e,{rough:.5,side:2}),i=Y(t,{rough:.4}),a=e=>{let t=new Ka;return t.moveTo(0,.02),t.quadraticCurveTo(e*.12,.2,e*.3,.2),t.quadraticCurveTo(e*.27,.1,e*.3,0),t.quadraticCurveTo(e*.24,.02,e*.2,-.06),t.quadraticCurveTo(e*.15,-.02,e*.1,-.08),t.quadraticCurveTo(e*.06,-.02,0,-.04),t.closePath(),t},o=[];for(let e of[-1,1]){let t=U(e*.03,.06,-.03),s=H(Vd(a(e),.006,.004),r);t.add(s);for(let[n,r]of[[.3,.2],[.2,-.06],[.1,-.08]]){let a=new R(e*n,r,.004),o=H(Id(.007,a.length(),3,6),i);o.position.copy(a).multiplyScalar(.5),o.quaternion.setFromUnitVectors(new R(0,1,0),a.clone().normalize()),t.add(o)}n.add(`back`,sp(t)),o.push(t)}return{parts:n.map,animate(e){o.forEach((t,n)=>{let r=n===0?-1:1;t.rotation.y=-r*(.5+.3*Math.sin(e*4)),t.rotation.z=r*.08*Math.sin(e*4+.5)})}}}},Qp={id:`mittens`,label:`Mittens`,slot:`gloves`,tab:`wings`,view:`three-quarter`,colors:[{main:16748431,accent:16774894},{main:9425919,accent:16777215},{main:10937249,accent:16773544},{main:13084415,accent:16774894}],build({main:e,accent:t}){let n=$(),r=J(16777215,{map:Z(`knit`,e,X(e,-.12),[3,2]),sheen:1,side:0}),i=J(t,{sheen:1,side:0});for(let e of kf){let t=e===`L`?-1:1,a=Nd(H(W(1,18,14),r,{y:-.005,sx:.07,sy:.078,sz:.064}),H(W(.026,10,8),r,{x:t*.05,y:.005,z:.03}),H(K(.06,.02,Math.PI*2,8,20),i,{y:.06,rx:Math.PI/2}),H(Vd(Bd(.018,.008),.004,.003),i,{y:-.01,z:-.064,ry:Math.PI}));n.add(Yp(e),sp(a))}return{parts:n.map}}},$p={id:`super-gloves`,label:`Super gloves`,slot:`gloves`,tab:`wings`,view:`three-quarter`,colors:[{main:16777215,accent:16735340},{main:16735340,accent:16769126},{main:5941734,accent:16777215},{main:16752582,accent:16773544}],build({main:e,accent:t}){let n=$(),r=Y(e,{rough:.45}),i=Y(t,{rough:.3});for(let e of kf){let t=Nd(H(W(1,18,14),r,{sx:.066,sy:.072,sz:.058}),H(G(.078,.056,.07,20,!0),r,{y:.07}),H(K(.078,.008,Math.PI*2,6,20),i,{y:.105,rx:Math.PI/2}),H(Vd(Bd(.024,.011),.005,.003),i,{y:.07,z:.072,rx:-.3}));n.add(Yp(e),sp(t))}return{parts:n.map}}},em={id:`heart-purse`,label:`Heart purse`,slot:`waist`,tab:`wings`,colors:[{main:16748459,accent:16765503},{main:13084415,accent:16777215},{main:16735340,accent:16773544},{main:9425919,accent:16752562}],build({main:e,accent:t}){let n=$(),r=Y(e,{rough:.35}),i=Y(t,{rough:.25,metal:.4}),a=(e,t,n=1)=>n*Math.sqrt(Math.max(4e-4,(wf(t)*1.13)**2-e*e));n.add(`spine`,ep(r,[new R(-.095,.322,0),new R(-.06,.25,a(-.06,.25)),new R(.05,.13,a(.05,.13)),new R(.16,.03,a(.16,.03)*.75)],.009),ep(r,[new R(-.095,.322,0),new R(-.06,.24,a(-.06,.24,-1)),new R(.06,.12,a(.06,.12,-1)),new R(.17,.03,a(.17,.03,-1)*.6)],.009));let o=new z;return o.add(H(Vd(zd(.06),.03,.016),r),H(W(.01,8,6),i,{y:.03,z:.035}),H(K(.02,.005,Math.PI,6,12),i,{y:.06})),o.position.set(.2,-0,.085),o.rotation.y=.75,n.add(`spine`,sp(o)),{parts:n.map}}},tm={id:`swim-ring`,label:`Swim ring`,slot:`waist`,tab:`wings`,armsOut:.5,colors:[{main:16748459,accent:16777215},{main:5941734,accent:16777215},{main:16765503,accent:16747099},{main:10937249,accent:16774894}],build({main:e,accent:t}){let n=$(),r=Y(e,{rough:.25}),i=Y(t,{rough:.25}),a=new z;for(let e=0;e<8;e++)a.add(H(K(.24,.066,Math.PI/4+.01,12,10),e%2?i:r,{rx:Math.PI/2,rz:e*Math.PI/4}));let o=Y(16769126,{rough:.3});return a.add(H(W(.055,16,12),o,{y:.085,z:.26}),H(Fd(.022,.05,10),Y(16752445,{rough:.3}),{y:.08,z:.315,rx:Math.PI/2,sz:.6}),H(W(.008,8,6),Hd(2825756),{x:-.02,y:.1,z:.305}),H(W(.008,8,6),Hd(2825756),{x:.02,y:.1,z:.305})),a.position.y=.03,n.add(`spine`,sp(a)),{parts:n.map}}};function nm(e){let t=new Ka;return t.moveTo(0,0),t.bezierCurveTo(.08*e,.16,.24*e,.27,.33*e,.21),t.bezierCurveTo(.38*e,.17,.34*e,.06,.25*e,.02),t.bezierCurveTo(.16*e,-.01,.06*e,-.01,0,0),t}function rm(e){let t=new Ka;return t.moveTo(0,0),t.bezierCurveTo(.1*e,0,.22*e,-.04,.22*e,-.13),t.bezierCurveTo(.22*e,-.2,.13*e,-.21,.08*e,-.15),t.bezierCurveTo(.04*e,-.1,.01*e,-.04,0,0),t}var im=[Xp,Zp,Qp,$p,em,tm,{id:`butterfly-wings`,label:`Butterfly wings`,slot:`back`,tab:`wings`,view:`back`,colors:[{main:16757575,accent:5913134,extra:16774894},{main:8308991,accent:3820171,extra:16773544},{main:16748486,accent:9058923,extra:16777215},{main:12118406,accent:3894090,extra:16769126}],build({main:e,accent:t,extra:n}){let r=$(),i=Y(e,{rough:.4,side:2}),a=Y(t,{rough:.5,side:2}),o=Y(n??16777215,{rough:.5,side:2}),s=Y(X(e,.15),{rough:.4,side:2}),c=[];for(let e of[-1,1]){let t=U(e*.02,.03,-.01),n=new Lo(nm(e),24),l=new Lo(rm(e),24);t.add(H(n.clone(),a,{x:-.012*e,y:-.006,s:1.06}),H(l.clone(),a,{x:-.01*e,y:.006,s:1.08}));for(let r of[.002,-.002]){let a=Math.sign(r);t.add(H(n.clone(),i,{z:r}),H(l.clone(),s,{z:r}),H(new pa(.03,18),o,{x:.26*e,y:.17,z:r+a*.002}),H(new pa(.018,14),o,{x:.3*e,y:.11,z:r+a*.002}),H(new pa(.022,14),o,{x:.16*e,y:-.12,z:r+a*.002}))}n.dispose(),l.dispose(),t.traverse(e=>e.castShadow=!1),r.add(`back`,sp(t)),c.push(t)}return{parts:r.map,animate(e){let t=Math.sin(e*3.2)*(.6+.4*Math.sin(e*.7));c.forEach((e,n)=>{let r=n===0?-1:1;e.rotation.y=-r*(.5+.3*t)})}}}},{id:`tool-belt`,label:`Tool belt`,slot:`waist`,tab:`wings`,view:`three-quarter`,colors:[{main:16757575,accent:16739179},{main:9425919,accent:16765503},{main:12116128,accent:16748459},{main:13208914,accent:16769126}],build({main:e,accent:t}){let n=$(),r=J(e,{sheen:.4,rough:.8,side:0}),i=J(X(e,-.12),{sheen:.4,rough:.8,side:0}),a=Y(16769126,{rough:.25,metal:.4}),o=Y(t,{rough:.3}),s=Y(16773590,{rough:.35}),c=.03,l=wf(c)*1.13,u=(e,t=0,n=0)=>({x:Math.sin(e)*(l+n),y:c+t,z:Math.cos(e)*(l+n),ry:e});n.add(`spine`,H(G(l+.004,l+.004,.045,48,!0),r,{y:c}),H(new Tp(.05,.042,.012,2,.006),a,u(0,0,.008)),H(new Tp(.075,.07,.04,3,.012),i,u(.95,-.025,.018)),H(new Tp(.06,.06,.035,3,.01),i,u(-.95,-.02,.016)));let d=new z;d.add(H(G(.009,.009,.11,10),s,{y:-.03}),H(new Tp(.075,.03,.03,2,.008),o,{y:.03})),d.position.set(u(1.5).x,-.010000000000000002,u(1.5).z+.012),d.rotation.set(0,1.5,.12);let f=new z;return f.add(H(Id(.014,.035,6,10),o,{y:.055}),H(G(.005,.005,.06,8),Y(14672878,{rough:.2,metal:.6}),{y:.01})),f.position.set(u(-.95).x,.024999999999999998,u(-.95).z+.002),f.rotation.set(0,-.95,.12),n.add(`spine`,sp(d),sp(f)),{parts:n.map}}}];function am(e,t=.18,n=0){return e.rotation.set(-t,0,n),e}var om={id:`beanie`,label:`Beanie`,slot:`hat`,tab:`hats`,colors:[{main:16230584,accent:16774118},{main:10475716,accent:16777215},{main:15909198,accent:14246971},{main:12166888,accent:16765404}],build({main:e,accent:t}){let n=$(),r=J(16777215,{map:Z(`knit`,e,X(e,-.12),[6,3]),sheen:1}),i=J(16777215,{map:Z(`knit`,X(e,-.05),X(e,-.18),[14,1]),sheen:1}),a=J(t,{sheen:1,side:0}),o=am(Nd(H(Pd(1,1.36),r,{sx:.292,sy:.282,sz:.282}),H(K(1,.045,Math.PI*2,12,48),i,{y:.06,rx:Math.PI/2,sx:.291,sy:.282}),H(W(.07,18,14),a,{y:.3})));for(let e=0;e<9;e++){let t=e/9*Math.PI*2;o.add(H(W(.03,10,8),a,{x:Math.cos(t)*.05,y:.3+Math.sin(t)*.05,z:Math.sin(t*2)*.02}))}return n.add(`hat`,sp(o)),{parts:n.map}}},sm={id:`sun-hat`,label:`Sun hat`,slot:`hat`,tab:`hats`,colors:[{main:15848346,accent:16752562,extra:16777215},{main:15848346,accent:9422847,extra:16769126},{main:16773596,accent:10934668,extra:16752562},{main:15848346,accent:13084415,extra:16773800}],build({main:e,accent:t,extra:n}){let r=$(),i=q(16777215,{map:Z(`straw`,e,X(e,-.12),[10,3]),rough:.9,side:2}),a=J(t,{sheen:.4,rough:.6}),o=J(n??16777215,{sheen:.5,side:0}),s=q(16765503),c=am(Nd(H(Ld([[.272,.05],[.276,.13],[.255,.21],[.19,.27],[0,.29]]),i),H(Rd(.268,.52,.06,.02,6,.018,72,5),i),H(G(.278,.276,.05,48,!0),a,{y:.085}),Zf(o,s,1.4,{x:.205,y:.1,z:.195,ry:.8}),Zf(o,s,1.1,{x:.255,y:.1,z:.12,ry:1.1})),.16,.06);return r.add(`hat`,sp(c)),{parts:r.map}}},cm={id:`party-hat`,label:`Party hat`,slot:`hat`,tab:`hats`,colors:[{main:9425919,accent:16774054},{main:16752562,accent:16777215},{main:11920289,accent:16765806},{main:13084415,accent:16757721}],build({main:e,accent:t}){let n=$(),r=Y(16777215,{map:Z(`dots`,e,t,[4,3]),rough:.5}),i=J(t,{sheen:1,side:0}),a=Nd(H(Fd(.13,.32,36),r,{y:.37}),H(K(.13,.022,Math.PI*2,10,36),i,{y:.215,rx:Math.PI/2}),H(W(.045,16,12),i,{y:.535}));return a.position.x=.03,a.rotation.set(-.12,0,-.16),n.add(`hat`,sp(a)),{parts:n.map}}},lm={id:`crown`,label:`Crown`,slot:`hat`,tab:`hats`,keepsHair:!0,colors:[{main:16106818,accent:16731501},{main:14278118,accent:5082111},{main:15906203,accent:3985297},{main:16752582,accent:16777215}],build({main:e,accent:t}){let n=$(),r=Y(e,{metal:.55,rough:.25,side:2}),i=Y(t,{rough:.1,emissive:t,glow:.15}),a=Nd(H(G(.19,.182,.075,48,!0),r,{y:.2}));a.add(H(K(.183,.012,Math.PI*2,8,48),r,{y:.163,rx:Math.PI/2}));for(let e=0;e<7;e++){let t=e/7*Math.PI*2,n=Math.sin(t)*.19,o=Math.cos(t)*.19;a.add(H(Fd(.04,.085,4),r,{x:n,y:.275,z:o,ry:t+Math.PI/4,sz:.5}),H(W(.016,12,10),r,{x:n*1.02,y:.322,z:o*1.02}),H(W(.018,12,10),i,{x:n*1.05,y:.2,z:o*1.05,sz:.6}))}return a.add(H(Vd(zd(.028),.01,.006),i,{y:.205,z:.198})),a.rotation.set(-.1,0,.08),n.add(`hat`,sp(a)),{parts:n.map}}},um={id:`flower-crown`,label:`Flower crown`,slot:`hat`,tab:`hats`,keepsHair:!0,colors:[{main:16754369,accent:16773544,extra:16777215},{main:13022207,accent:16773544,extra:16766700},{main:16777215,accent:16765806,extra:16771496},{main:16761994,accent:16775393,extra:16752562}],build({main:e,accent:t,extra:n}){let r=$(),i=q(8372090,{rough:.7}),a=q(9424774,{rough:.7}),o=J(e,{sheen:.6,side:0}),s=J(n??16777215,{sheen:.6,side:0}),c=q(t,{rough:.6}),l=Nd(H(K(.205,.012,Math.PI*2,8,48),i,{y:.165,rx:Math.PI/2}));for(let e=0;e<9;e++){let t=e/9*Math.PI*2,n=Math.sin(t)*.21,r=Math.cos(t)*.21;l.add(Zf(e%2?s:o,c,e%3==0?1.35:1.1,{x:n,y:.175,z:r,ry:t,rx:-.5}));let i=t+Math.PI/9;l.add(H(W(.022,8,6),a,{x:Math.sin(i)*.215,y:.16,z:Math.cos(i)*.215,ry:i,sx:.5,sz:.25,rz:.8}))}return l.rotation.set(-.14,0,.05),r.add(`hat`,sp(l)),{parts:r.map}}},dm={id:`cap`,label:`Cap`,slot:`hat`,tab:`hats`,colors:[{main:16739179,accent:16777215},{main:5941734,accent:16769126},{main:16757575,accent:16777215},{main:8115081,accent:16774870}],build({main:e,accent:t}){let n=$(),r=J(e,{sheen:.5,rough:.8}),i=J(X(e,-.08),{sheen:.4}),a=Y(t,{rough:.4}),o=am(Nd(H(Pd(1,1.3),r,{sx:.29,sy:.275,sz:.285}),H(W(.02,10,8),r,{y:.275}),H(G(.17,.17,.014,36,!1),i,{y:.07,z:.215,sz:1.25,rx:.14,sx:1.05}),H(Vd(Bd(.045,.021),.01,.006),a,{y:.16,z:.235,rx:-.55})),.08);return n.add(`hat`,sp(o)),{parts:n.map}}},fm={id:`hair-bow`,label:`Hair bow`,slot:`hat`,tab:`hats`,keepsHair:!0,colors:[{main:16748459,accent:16777215},{main:16735340,accent:16777215},{main:9425919,accent:16777215},{main:13084415,accent:16773544}],build({main:e,accent:t}){let n=$(),r=Y(16777215,{map:Z(`dots`,e,t,[2,2]),rough:.35}),i=Y(e,{rough:.35}),a=new z;for(let e of[-1,1])a.add(H(W(1,22,16),r,{x:e*.065,y:.01,sx:.07,sy:.052,sz:.03,rz:e*.35}),H(Id(.016,.06,4,10),i,{x:e*.03,y:-.06,rz:e*.45,sz:.5}));a.add(H(W(.024,14,10),i,{z:.01}));let o=new R(.12,.19,.11);return a.position.copy(o),a.lookAt(o.clone().add(new R(.42,.75,.52))),a.rotateZ(-.5),n.add(`hat`,sp(a)),{parts:n.map}}},pm={id:`cat-ears`,label:`Cat ears`,slot:`hat`,tab:`hats`,keepsHair:!0,colors:[{main:3814456,accent:16757702},{main:16757713,accent:16777215},{main:16774896,accent:16757702},{main:13084415,accent:16773544}],build({main:e,accent:t}){let n=$(),r=Y(e,{rough:.35}),i=J(e,{sheen:1,side:0}),a=J(t,{sheen:.8,side:0}),o=new z;o.add(H(K(.285,.014,Math.PI,8,40),r,{z:-.03,sy:.92}));for(let e of[-1,1])o.add(H(Fd(.075,.13,16),i,{x:e*.15,y:.265,z:-.03,rz:-e*.38,sz:.5}),H(Fd(.045,.085,12),a,{x:e*.148,y:.255,z:-.012,rz:-e*.38,sz:.3}));return o.rotation.x=-.15,n.add(`hat`,sp(o)),{parts:n.map}}},mm={id:`wizard-hat`,label:`Wizard hat`,slot:`hat`,tab:`hats`,colors:[{main:6970061,accent:16769126},{main:4029401,accent:16777215},{main:16748486,accent:16773544},{main:3100538,accent:13037823}],build({main:e,accent:t}){let n=$(),r=J(16777215,{map:Z(`stars`,e,t,[4,2]),sheen:.6}),i=J(e,{sheen:.6}),a=Y(t,{rough:.3}),o=new z;o.add(H(Rd(.2,.44,.14,.12,5,.012,72,4),i),H(G(.12,.23,.3,36,!0),r,{y:.29}),H(G(.233,.233,.04,36,!0),a,{y:.17}),H(Vd(Bd(.035,.016),.01,.006),a,{y:.24,z:.205,rx:-.38})),o.add(H(W(.118,24,16),r,{y:.44,sy:.7}));let s=U(0,.44,0);return s.rotation.z=-.55,s.add(H(Fd(.12,.26,32),r,{y:.12}),H(W(.03,12,10),a,{y:.25})),o.add(s),o.rotation.set(-.1,0,.05),n.add(`hat`,sp(o)),{parts:n.map}}},hm={id:`chef-hat`,label:`Chef hat`,slot:`hat`,tab:`hats`,colors:[{main:16777215,accent:16748459},{main:16774888,accent:9425919},{main:16777215,accent:16765503},{main:16773366,accent:11902207}],build({main:e,accent:t}){let n=$(),r=J(e,{sheen:.7,rough:.9}),i=J(t,{sheen:.5}),a=new z;a.add(H(G(.215,.205,.11,40,!0),r,{y:.19}),H(G(.218,.218,.025,40,!0),i,{y:.17})),a.add(H(W(.15,24,18),r,{y:.35,sy:.85}));for(let e=0;e<6;e++){let t=e/6*Math.PI*2;a.add(H(W(.11,18,14),r,{x:Math.cos(t)*.14,y:.31,z:Math.sin(t)*.14}))}return a.rotation.set(-.12,0,.06),n.add(`hat`,sp(a)),{parts:n.map}}},gm={id:`bunny-ears`,label:`Bunny ears`,slot:`hat`,tab:`hats`,keepsHair:!0,colors:[{main:16777215,accent:16757702},{main:16765411,accent:16748459},{main:14275790,accent:16762063},{main:13084415,accent:16773544}],build({main:e,accent:t}){let n=$(),r=Y(X(e,-.1),{rough:.35}),i=J(e,{sheen:1,side:0}),a=J(t,{sheen:.8,side:0}),o=new z;o.add(H(K(.285,.014,Math.PI,8,40),r,{z:-.03,sy:.92}));for(let e of[-1,1]){let t=U(e*.09,.255,-.03);t.rotation.z=e===1?-1:.12,t.add(H(Id(.045,.2,8,14),i,{y:.14,sz:.5}),H(Id(.026,.16,6,10),a,{y:.14,z:.013,sz:.35})),o.add(t)}return o.rotation.x=-.15,n.add(`hat`,sp(o)),{parts:n.map}}},_m={id:`pirate-hat`,label:`Pirate hat`,slot:`hat`,tab:`hats`,colors:[{main:3813440,accent:16765503},{main:8007227,accent:16777215},{main:3100538,accent:16765503},{main:7031349,accent:16748459}],build({main:e,accent:t}){let n=$(),r=J(e,{sheen:.4,rough:.85}),i=Y(t,{rough:.3,metal:.3}),a=new z;return a.add(H(Pd(1,1.25),r,{sx:.285,sy:.27,sz:.28})),a.add(H(Rd(.22,.43,.06,.19,3,.07,72,5),r,{ry:-Math.PI/6})),a.add(H(K(.276,.012,Math.PI*2,8,40),i,{y:.07,rx:Math.PI/2})),a.add(H(Vd(zd(.04),.012,.007),i,{y:.17,z:.255,rx:-.4})),a.rotation.set(-.12,0,-.06),n.add(`hat`,sp(a)),{parts:n.map}}},vm={id:`earflap-hat`,label:`Earflap hat`,slot:`hat`,tab:`hats`,colors:[{main:9425919,accent:16774894},{main:16752562,accent:16777215},{main:10937249,accent:16773544},{main:13208914,accent:16774894}],build({main:e,accent:t}){let n=$(),r=J(16777215,{map:Z(`knit`,e,X(e,-.12),[6,3]),sheen:1}),i=J(t,{sheen:1,side:0}),a=new z;a.add(H(Pd(1,1.42),r,{sx:.292,sy:.282,sz:.284}),H(K(1,.03,Math.PI*2,10,44),i,{y:.05,rx:Math.PI/2,sx:.291,sy:.283}),H(W(.065,16,12),i,{y:.3}));for(let e of[-1,1])a.add(H(W(1,18,12),r,{x:e*.27,y:-.02,sx:.05,sy:.11,sz:.1}),H(Id(.008,.07,4,6),i,{x:e*.275,y:-.15,z:.02}),H(W(.028,10,8),i,{x:e*.275,y:-.2,z:.02}));return a.rotation.x=-.12,n.add(`hat`,sp(a)),{parts:n.map}}};function ym(e,t,n,r,i=72,a=5){let o=[],s=[],c=[];for(let c=0;c<=a;c++){let l=c/a;for(let a=0;a<=i;a++){let c=a/i*Math.PI*2,u=e+(t-e)*l,d=Math.sin(c)**2,f=Math.max(0,-Math.cos(c))**2;o.push(Math.sin(c)*u,n+r*l*l*(d+.25*f)-.012*l,Math.cos(c)*u),s.push(a/i,l)}}let l=i+1;for(let e=0;e<a;e++)for(let t=0;t<i;t++){let n=e*l+t,r=n+l;c.push(n,r,n+1,r,r+1,n+1)}let u=new Pr;return u.setAttribute(`position`,new Sr(o,3)),u.setAttribute(`uv`,new Sr(s,2)),u.setIndex(c),u.computeVertexNormals(),u}var bm={id:`cowboy-hat`,label:`Cowboy hat`,slot:`hat`,tab:`hats`,colors:[{main:13208914,accent:8014378,extra:16765503},{main:16752582,accent:16777215,extra:16769126},{main:16774114,accent:5941734,extra:16765503},{main:11902207,accent:16769126,extra:16777215}],build({main:e,accent:t,extra:n}){let r=$(),i=J(e,{sheen:.35,rough:.9,side:2}),a=J(t,{sheen:.4,rough:.7}),o=Y(n??16765503,{rough:.25,metal:.3}),s=am(Nd(H(Ld([[.272,.05],[.274,.14],[.25,.24],[.19,.3],[.12,.295],[0,.27]]),i),H(ym(.268,.47,.06,.13),i),H(G(.276,.274,.045,48,!0),a,{y:.085}),H(Vd(Bd(.03,.014),.01,.005),o,{y:.09,z:.282,rx:-.05})),.14);return r.add(`hat`,sp(s)),{parts:r.map}}},xm={id:`bucket-hat`,label:`Bucket hat`,slot:`hat`,tab:`hats`,colors:[{main:16773544,accent:16748459},{main:10474495,accent:16777215},{main:12116128,accent:16774894},{main:16762536,accent:13084415}],build({main:e,accent:t}){let n=$(),r=J(16777215,{map:Z(`gingham`,e,t,[6,2]),sheen:.5,side:2}),i=J(X(e,-.2),{sheen:.3}),a=am(Nd(H(Ld([[.271,.05],[.274,.13],[.262,.21],[.215,.265],[0,.285]]),r),H(Rd(.268,.4,.062,-0,0,0,64,4),r),H(K(.335,.0035,Math.PI*2,4,64),i,{y:.033,rx:Math.PI/2}),H(K(.372,.0035,Math.PI*2,4,64),i,{y:.015,rx:Math.PI/2})),.1);return n.add(`hat`,sp(a)),{parts:n.map}}},Sm={id:`earmuffs`,label:`Earmuffs`,slot:`hat`,tab:`hats`,keepsHair:!0,colors:[{main:16762585,accent:16777215},{main:16774894,accent:10474495},{main:13084415,accent:16773544},{main:11069135,accent:16752562}],build({main:e,accent:t}){let n=$(),r=J(e,{sheen:1,rough:1,side:0}),i=Y(t,{rough:.3}),a=Nd(H(K(.292,.014,Math.PI,8,40),i,{y:-.01,sy:.98}));for(let e of[-1,1])a.add(H(G(.05,.05,.03,20),i,{x:e*.29,y:-.01,rz:Math.PI/2}),H(W(.078,20,16),r,{x:e*.318,y:-.01,sx:.62}),Cm(i,e));return n.add(`hat`,sp(a)),{parts:n.map}}};function Cm(e,t){return H(Vd(zd(.022),.008,.005),e,{x:t*.368,y:-.005,ry:t*Math.PI/2})}var wm=[om,sm,cm,lm,um,dm,fm,pm,mm,hm,gm,_m,vm,bm,xm,Sm],Tm={id:`party-dress`,label:`Party dress`,slot:`onepiece`,tab:`onepieces`,armsOut:.55,colors:[{main:16754377,accent:16777215},{main:10934527,accent:16777215},{main:16773544,accent:16752562},{main:13809919,accent:16774896}],build({main:e,accent:t}){let n=$(),r=J(16777215,{map:Z(`dots`,e,t,[5,2]),sheen:.8}),i=J(16777215,{map:Z(`dots`,e,t,[8,2]),sheen:.8}),a=J(t,{sheen:.8}),o=Y(X(e,-.15),{rough:.35});n.add(`spine`,Vf(r,.06,.318,1.07),H(Ld([[.335,-.17],[.29,-.09],[.225,.01],[.196,.075]]),i),H(Rd(.33,.37,-.168,-.19,16,.012,96,2),a),Hf(o,.075,1.12,.02),Hf(a,.305,1.08,.014),Xf(o,1.3,{y:.075,z:-wf(.075)*1.12-.02,ry:Math.PI}));for(let e of kf)n.add(np(e),H(W(.078,20,14),r,{y:-.02,sy:.8}));return{parts:n.map}}},Em={id:`dino-onesie`,label:`Dino suit`,slot:`onepiece`,tab:`onepieces`,view:`three-quarter`,colors:[{main:9425258,accent:16769162,extra:16752491},{main:7259880,accent:15267839,extra:3903449},{main:12098815,accent:16766704,extra:16744383},{main:16755021,accent:16771266,extra:16739179}],build({main:e,accent:t,extra:n}){let r=$(),i=J(e,{sheen:1}),a=J(t,{sheen:1}),o=Y(n??16752491,{rough:.5});r.add(`spine`,Vf(i,-.095,.318,1.08),H(Tf(-.06,.23,1.1,{phiStart:-.68,phiLength:1.36,steps:10}),a),Hf(a,.305,1.09,.016));for(let[e,t]of[.3,.22,.13,.04,-.04].entries()){let n=wf(t)*1.08,i=.075-e*.006;r.add(`spine`,H(Fd(.034,i,12),o,{y:t,z:-n-i*.3,rx:-Math.PI/2+.35,sx:.55}))}for(let e of kf)r.add(np(e),Wf(i,.13,.068)),r.add(rp(e),Gf(i,.09,.061,a)),r.add(ip(e),Kf(i,.215,.086,a));let s=[],c=null;for(let e=0;e<3;e++){let t=U(0,0,e===0?0:-.1+e*.012),n=.075-e*.02;t.add(H(Id(n,.06,8,14),i,{z:-.05,rx:Math.PI/2-.15})),t.add(H(Fd(.022,.045,10),o,{y:n*.85,z:-.05,rx:-.4,sx:.55})),c?c.add(t):r.add(`tail`,t),s.push(t),c=t}s[0].rotation.x=-.45;let l=new Yd(0,40,6);return{parts:r.map,animate(e,t,n){l.step(-n.motion.spinVel*.12,t),s.forEach((t,n)=>{t.rotation.y=.22*Math.sin(e*2.4-n*.8)+l.value*(n+1)*.5,n>0&&(t.rotation.x=.12+.04*Math.sin(e*2.4-n))})}}}},Dm={id:`bee-suit`,label:`Bee suit`,slot:`onepiece`,tab:`onepieces`,view:`three-quarter`,colors:[{main:16764735,accent:4863012},{main:16754377,accent:7027290},{main:9425919,accent:3100538},{main:12120232,accent:4153146}],build({main:e,accent:t}){let n=$(),r=J(16777215,{map:Z(`bee`,e,t,[1,3.2]),sheen:1}),i=J(t,{sheen:.9}),a=new $o({color:16777215,transparent:!0,opacity:.55,roughness:.15,iridescence:1,iridescenceIOR:1.4,side:2,depthWrite:!1});n.add(`spine`,Vf(r,-.095,.318,1.13,{pad:.004}),Hf(i,.305,1.12,.017));for(let e of kf)n.add(np(e),Wf(i,.075,.068)),n.add(ip(e),Kf(i,.18,.084));let o=[];for(let e of[-1,1]){let t=U(e*.03,.03,0);t.add(H(new pa(1,28),a,{x:e*.1,y:.05,sx:.11,sy:.07,rz:e*.5}),H(new pa(1,24),a,{x:e*.075,y:-.04,sx:.07,sy:.05,rz:-e*.4})),t.traverse(e=>e.castShadow=!1),n.add(`back`,t),o.push(t)}return{parts:n.map,animate(e){o.forEach((t,n)=>t.rotation.y=(n===0?1:-1)*(.45+.35*Math.sin(e*22)))}}}},Om={id:`pajamas`,label:`Sleepy PJs`,slot:`onepiece`,tab:`onepieces`,colors:[{main:12376053,accent:16777215},{main:16765411,accent:16774824},{main:14217416,accent:16777215},{main:4018060,accent:16769126}],build({main:e,accent:t}){let n=$(),r=J(16777215,{map:Z(`moons`,e,t,[4,3]),sheen:.9}),i=J(16777215,{map:Z(`moons`,e,t,[2,1.5]),sheen:.9}),a=J(t,{sheen:.6});n.add(`spine`,Vf(r,-.095,.318,1.08),Hf(a,.305,1.09,.014),...Yf(Y(t,{rough:.3}),[.06,.14,.22],1.08));for(let e of kf)n.add(np(e),Wf(i,.13,.068)),n.add(rp(e),Gf(i,.09,.061,a)),n.add(ip(e),Kf(i,.215,.086,a));return{parts:n.map}}},km={id:`ballgown`,label:`Ballgown`,slot:`onepiece`,tab:`onepieces`,armsOut:.85,colors:[{main:16757713,accent:16777215},{main:10934527,accent:16777215},{main:16773544,accent:16777215},{main:13809919,accent:16774896}],build({main:e,accent:t}){let n=$(),r=Y(16777215,{map:Z(`glitter`,e,X(e,.5),[4,2]),rough:.35,metal:.15,side:2}),i=J(e,{sheen:1,rough:.6}),a=J(X(e,.35),{sheen:1,opacity:.75}),o=J(t,{sheen:.8});n.add(`spine`,Vf(r,.06,.318,1.07),H(Ld([[.44,-.29],[.41,-.2],[.33,-.08],[.235,.03],[.195,.08]]),i),H(Ld([[.43,-.2],[.36,-.1],[.25,.02],[.2,.075]]),a),H(Rd(.425,.46,-.285,-.29,18,.01,96,2),o),Hf(o,.075,1.13,.02),Hf(o,.305,1.08,.012),Xf(o,1.4,{y:.075,z:-wf(.075)*1.13-.02,ry:Math.PI}));for(let e of kf)n.add(np(e),H(W(.082,20,14),a,{y:-.02,sy:.82}));return{parts:n.map}}},Am=[16751272,16761994,16770442,11069088,10474495,13019391],jm=[Tm,Em,Dm,Om,km,{id:`unicorn-suit`,label:`Unicorn suit`,slot:`onepiece`,tab:`onepieces`,view:`three-quarter`,colors:[{main:16774394,accent:16766700},{main:15524607,accent:16774394},{main:14480639,accent:16777215},{main:16774084,accent:16766700}],build({main:e,accent:t}){let n=$(),r=J(e,{sheen:1}),i=J(t,{sheen:1}),a=Am.map(e=>J(e,{sheen:1,side:0}));n.add(`spine`,Vf(r,-.095,.318,1.08),H(Tf(-.06,.23,1.1,{phiStart:-.68,phiLength:1.36,steps:10}),i),H(Vd(Bd(.04,.019),.012,.007),Y(16769126,{rough:.3}),qf(.14,1.1,.012)),Hf(i,.305,1.09,.016));for(let e=0;e<6;e++){let t=.31-e*.065,r=wf(t)*1.08;n.add(`spine`,H(W(.042,14,10),a[e],{y:t,z:-r-.012,sx:1.2}))}for(let e of kf)n.add(np(e),Wf(r,.13,.068)),n.add(rp(e),Gf(r,.09,.061,i)),n.add(ip(e),Kf(r,.215,.086,i));let o=[],s=null;for(let e=0;e<4;e++){let t=U(0,e===0?0:-.035,e===0?0:-.04);t.add(H(W(.045-e*.004,14,10),a[e*2%6],{z:-.03}),H(W(.035,12,10),a[(e*2+1)%6],{y:.02,z:-.05})),s?s.add(t):n.add(`tail`,t),o.push(t),s=t}o[0].rotation.x=.4;let c=new Yd(0,40,6);return{parts:n.map,animate(e,t,n){c.step(-n.motion.spinVel*.12,t),o.forEach((t,n)=>t.rotation.y=.25*Math.sin(e*2.6-n*.7)+c.value*(n+1)*.4)}}}},{id:`astronaut-suit`,label:`Space suit`,slot:`onepiece`,tab:`onepieces`,view:`three-quarter`,colors:[{main:16185339,accent:16747069},{main:16185339,accent:5941734},{main:16770800,accent:16739226},{main:15335412,accent:3985297}],build({main:e,accent:t}){let n=$(),r=J(e,{sheen:.6,rough:.8}),i=J(t,{sheen:.6}),a=Y(14672878,{rough:.35}),o=1.12;n.add(`spine`,Vf(r,-.095,.318,o,{pad:.004}),Hf(i,.04,o,.02,.003),Hf(i,.305,1.1,.02),H(new Tp(.13,.085,.03,3,.012),a,{...qf(.17,o,.012)})),[16735340,16765503,5941734].forEach((e,t)=>{let r=qf(.172,o,.03);n.add(`spine`,H(W(.011,10,8),Y(e,{rough:.2,emissive:e,glow:.3}),{...r,x:(t-1)*.034,sz:.6}))}),n.add(`back`,H(new Tp(.2,.22,.09,3,.03),a,{y:0,z:-.05}),H(G(.022,.022,.2,12),i,{x:-.06,y:0,z:-.1}),H(G(.022,.022,.2,12),i,{x:.06,y:0,z:-.1}));for(let e of kf)n.add(np(e),Wf(r,.13,.072,void 0,1.05)),n.add(rp(e),Gf(r,.09,.066,i)),n.add(ip(e),Kf(r,.215,.09,i,1.05));return{parts:n.map}}},{id:`swimsuit`,label:`Swimsuit`,slot:`onepiece`,tab:`onepieces`,colors:[{main:16748459,accent:16777215},{main:5951696,accent:16774054},{main:16765503,accent:16747099},{main:11902207,accent:16777215}],build({main:e,accent:t}){let n=$(),r=Y(16777215,{map:Z(`dots`,e,t,[5,2]),rough:.45,side:2}),i=J(X(e,.25),{sheen:.8});n.add(`spine`,Vf(r,-.095,.275,1.05),H(Rd(.18,.235,.02,-.02,12,.012,72,2),i),Hf(i,.272,1.06,.012));for(let e of[-1,1])n.add(`spine`,ep(r,[new R(e*.07,.27,wf(.27)*1.05*.8),new R(e*.095,.322,0),new R(e*.07,.26,-wf(.26)*1.05*.8)],.011));for(let e of kf)n.add(ip(e),Kf(r,.035,.08));return{parts:n.map}}},{id:`fairy-dress`,label:`Petal dress`,slot:`onepiece`,tab:`onepieces`,armsOut:.45,colors:[{main:16762592,accent:10937249},{main:13232383,accent:14074623},{main:16773544,accent:16757702},{main:14074623,accent:16774896}],build({main:e,accent:t}){let n=$(),r=J(e,{sheen:1,rough:.7}),i=J(X(e,-.06),{sheen:1,rough:.7}),a=J(X(e,.3),{sheen:1,rough:.7}),o=J(t,{sheen:.8});n.add(`spine`,Vf(r,.04,.318,1.07),Vf(r,-.095,.06,1.045));let s=new z;for(let[e,t]of[[0,i],[1,a]])for(let n=0;n<8;n++){let r=(n+e*.5)/8*Math.PI*2,i=U(Math.sin(r)*.18,.07-e*.01,Math.cos(r)*.18);i.rotation.y=r,i.add(H(W(1,16,12),t,{y:-.1+e*.02,z:.03,sx:.075,sy:.14-e*.025,sz:.022,rx:-.5-e*.15})),s.add(i)}for(let e=0;e<8;e++){let t=e/8*Math.PI*2,n=.105;s.add(H(W(1,10,8),o,{x:Math.sin(t)*n,y:.3,z:Math.cos(t)*n,ry:t,sx:.03,sy:.012,sz:.045,rx:.4}))}n.add(`spine`,sp(s));for(let e of kf)n.add(np(e),H(W(.07,18,12),a,{y:-.02,sy:.8}));return{parts:n.map}}},{id:`lion-suit`,label:`Lion suit`,slot:`onepiece`,tab:`onepieces`,view:`three-quarter`,colors:[{main:15906906,accent:13203259,extra:16773590},{main:16766624,accent:16752491,extra:16774894},{main:16773572,accent:16757702,extra:16777215},{main:14731775,accent:11902207,extra:16774911}],build({main:e,accent:t,extra:n}){let r=$(),i=J(e,{sheen:1}),a=J(t,{sheen:1,rough:1,side:0}),o=J(n??16773590,{sheen:1});r.add(`spine`,Vf(i,-.095,.318,1.08),H(Tf(-.06,.22,1.1,{phiStart:-.68,phiLength:1.36,steps:10}),o));let s=new z;s.add(H(K(.15,.055,Math.PI*2,10,36),a,{y:0,rx:Math.PI/2}));for(let e=0;e<14;e++){let t=e/14*Math.PI*2;s.add(H(W(.055,12,10),a,{x:Math.sin(t)*.19,y:.01+.015*Math.sin(t*3),z:Math.cos(t)*.19}))}r.add(`collar`,sp(s));for(let e of kf)r.add(np(e),Wf(i,.13,.068)),r.add(rp(e),Gf(i,.09,.061,o)),r.add(ip(e),Kf(i,.215,.086,o));let c=U();return c.rotation.x=-.6,c.add(H(Id(.016,.2,4,8),i,{y:-.01,z:-.1,rx:Math.PI/2+.6}),H(W(.042,12,10),a,{y:.06,z:-.2})),r.add(`tail`,c),{parts:r.map,animate(e,t,n){c.rotation.y=.4*Math.sin(e*2.2)-n.motion.spinVel*.05}}}},{id:`firefighter-suit`,label:`Firefighter`,slot:`onepiece`,tab:`onepieces`,armsOut:.3,colors:[{main:16764735,accent:14672878},{main:16735324,accent:16769126},{main:5932741,accent:14672878},{main:16752582,accent:16777215}],build({main:e,accent:t}){let n=$(),r=J(e,{sheen:.4,rough:.8}),i=Y(t,{rough:.25,emissive:t,glow:.15}),a=Y(3814456,{rough:.35}),o=wf(.03)*1.1;n.add(`spine`,Vf(r,-.12,.318,1.1,{steps:16,radius:(e,t)=>e<.03?Math.max(t,o)+(.03-e)*.25:t}),H(new Bo(o+.0375,.014,8,48),i,{y:-.08,rx:Math.PI/2}),Hf(i,.13,1.115,.014),Hf(r,.305,1.1,.02),...[.05,.13,.21].map(e=>H(new da(.04,.012,.012),a,qf(e,1.1,.008))));for(let e of kf)n.add(np(e),Wf(r,.13,.07)),n.add(rp(e),Gf(r,.09,.063,i)),n.add(ip(e),Kf(r,.215,.087,i));return{parts:n.map}}},{id:`penguin-suit`,label:`Penguin suit`,slot:`onepiece`,tab:`onepieces`,view:`three-quarter`,colors:[{main:3820139,accent:16777215,extra:16752445},{main:7259880,accent:16777215,extra:16765503},{main:16752582,accent:16777215,extra:16769126},{main:10128576,accent:16774894,extra:16748459}],build({main:e,accent:t,extra:n}){let r=$(),i=J(e,{sheen:1}),a=J(t,{sheen:1}),o=Y(n??16752445,{rough:.35});r.add(`spine`,Vf(i,-.095,.318,1.08),H(Tf(-.08,.29,1.1,{phiStart:-.85,phiLength:1.7,steps:12}),a),Hf(i,.305,1.09,.016),Xf(o,1.05,{y:.285,z:wf(.285)*1.1+.014,rx:-.45}));for(let e of kf)r.add(np(e),Wf(i,.13,.069)),r.add(rp(e),Gf(i,.09,.064,a)),r.add(ip(e),Kf(i,.215,.086,a));let s=U();return s.add(H(Fd(.05,.08,14),i,{y:-.02,z:-.04,rx:-Math.PI/2-.5,sx:1.3,sz:.5})),r.add(`tail`,s),{parts:r.map,animate(e,t,n){s.rotation.y=.35*Math.sin(e*5)*(.4+.6*Math.max(0,Math.sin(e*.9)))-n.motion.spinVel*.04}}}},{id:`doctor-coat`,label:`Doctor coat`,slot:`onepiece`,tab:`onepieces`,armsOut:.3,colors:[{main:16645629,accent:9425919,extra:16739211},{main:16645629,accent:11069135,extra:5941734},{main:16645629,accent:16762585,extra:11902207},{main:16774886,accent:13084415,extra:16747099}],build({main:e,accent:t,extra:n}){let r=$(),i=J(e,{sheen:.3,rough:.8}),a=J(t,{sheen:.4}),o=Y(n??16739211,{rough:.3}),s=Y(14672878,{rough:.2,metal:.6}),c=Y(X(e,-.15),{rough:.3}),l=1.1,u=wf(.03)*l,d=e=>e<.03?Math.max(wf(e)*l,u)+(.03-e)*.25:wf(e)*l,f=(e,t,n)=>{let r=d(e)+n;return{x:Math.sin(t)*r,y:e,z:Math.cos(t)*r,rx:Math.atan(-.25),ry:t}},p=(e,t,n=.012)=>Math.sqrt(Math.max(4e-4,(wf(t)*l+n)**2-e*e)),m=new Ka;m.moveTo(-.055,0),m.lineTo(.055,0),m.lineTo(0,-.085),m.closePath(),r.add(`spine`,Vf(i,-.13,.318,l,{steps:16,radius:(e,t)=>e<.03?Math.max(t,u)+(.03-e)*.25:t}),Hf(i,.305,1.1,.02),H(new Lo(m),a,qf(.3,l,.004)),$f(i,new R(-.056,.3,p(-.056,.3,.008)),new R(0,.2,p(0,.2,.008)),.012),$f(i,new R(.056,.3,p(.056,.3,.008)),new R(0,.2,p(0,.2,.008)),.012),...Yf(c,[.2,.13,.06],1.105,.012));for(let e of[-1,1])r.add(`spine`,H(new Tp(.065,.055,.012,2,.005),i,f(-.035,e*.62,.002)));r.add(`spine`,Qf(J(n??16739211,{sheen:.4,side:0}),.016,f(-.03,.62,.011)));let h=[];for(let e=0;e<=8;e++){let t=.6+e/8*(Math.PI*2-1.2);h.push(new R(Math.sin(t)*.132,.284,Math.cos(t)*.126))}r.add(`spine`,ep(o,[new R(-.072,.17,p(-.072,.17)),new R(-.08,.23,p(-.08,.23)),...h.reverse(),new R(.08,.22,p(.08,.22)),new R(.062,.135,p(.062,.135))],.0065),H(G(.024,.024,.012,20),s,{x:.06,y:.115,z:p(.06,.115,.018),rx:Math.PI/2-.2}),H(W(.011,10,8),s,{x:-.07,y:.162,z:p(-.07,.162,.016)}));for(let e of kf)r.add(np(e),Wf(i,.13,.07)),r.add(rp(e),Gf(i,.09,.063,i)),r.add(ip(e),Kf(a,.215,.086));return{parts:r.map}}}];function Mm(e,t,n=0){return H(W(1,28,18),e,{y:Q.y+n,z:Q.z,sx:Q.rx+t,sy:Q.ry+t,sz:Q.rz+t})}function Nm(e,t=.014){return H(W(1,28,12),e,{y:Q.y-Q.ry+.006,z:Q.z,sx:Q.rx+t,sy:.022,sz:Q.rz+t})}var Pm={id:`sneakers`,label:`Sneakers`,slot:`shoes`,tab:`shoes`,view:`three-quarter`,colors:[{main:8308963,accent:16777215},{main:16752562,accent:16777215},{main:16765503,accent:16777215},{main:11902207,accent:16774870}],build({main:e,accent:t}){let n=$(),r=J(e,{sheen:.5,side:0}),i=Y(t,{rough:.5}),a=J(X(e,-.15),{sheen:.5,side:0});for(let e of kf){let o=Nd(Mm(r,.01,.004),Nm(i),H(W(1,20,12),i,{y:Q.y-.018,z:Q.z+Q.rz-.01,sx:.06,sy:.034,sz:.035}),H(G(.083,.083,.03,28,!0),J(t,{sheen:.5}),{y:.03}));for(let e of[.045,.085])o.add(H(Id(.012,.11,4,8),a,{y:Q.y+.05-(e-.045)*.5,z:e,rz:Math.PI/2,rx:.35+e*2,sz:.6}));n.add(ap(e),sp(o))}return{parts:n.map}}},Fm={id:`rain-boots`,label:`Rain boots`,slot:`shoes`,tab:`shoes`,view:`three-quarter`,colors:[{main:16735324,accent:16777215},{main:16765503,accent:16777215},{main:5941734,accent:16777215},{main:16752582,accent:16777215}],build({main:e,accent:t}){let n=$(),r=Y(e,{rough:.22}),i=Y(16777215,{map:Z(`dots`,e,t,[3,1]),rough:.22,side:2}),a=Y(X(e,-.35),{rough:.5});for(let e of kf)n.add(ap(e),Nd(Mm(r,.012,.004),Nm(a,.016),H(G(.088,.083,.14,28,!0),i,{y:.06}),H(K(.088,.013,Math.PI*2,10,28),r,{y:.13,rx:Math.PI/2})));return{parts:n.map}}},Im={id:`bunny-slippers`,label:`Bunny slippers`,slot:`shoes`,tab:`shoes`,view:`three-quarter`,colors:[{main:16774896,accent:16757702},{main:16762585,accent:16777215},{main:14275790,accent:16757702},{main:13214334,accent:16766665}],build({main:e,accent:t}){let n=$(),r=J(e,{sheen:1,rough:1,side:0}),i=J(t,{sheen:.8,side:0}),a=Hd(2825756);for(let e of kf){let t=Nd(Mm(r,.02,.01)),o=Q.z+Q.rz;for(let e of[-1,1])t.add(H(Id(.022,.06,6,10),r,{x:e*.03,y:.055,z:o-.07,rx:-.6,rz:-e*.25,sz:.55}),H(Id(.012,.045,4,8),i,{x:e*.03,y:.055,z:o-.06,rx:-.6,rz:-e*.25,sz:.4}),H(W(.009,8,6),a,{x:e*.03,y:.022,z:o+.004}));t.add(H(W(.011,10,8),i,{y:.004,z:o+.016})),n.add(ap(e),sp(t))}return{parts:n.map}}},Lm={id:`sparkly-flats`,label:`Sparkly shoes`,slot:`shoes`,tab:`shoes`,view:`three-quarter`,colors:[{main:16752582,accent:16777215},{main:16106818,accent:16774870},{main:11902207,accent:16777215},{main:9425919,accent:16777215}],build({main:e,accent:t}){let n=$(),r=Y(16777215,{map:Z(`glitter`,e,X(e,.4),[3,2]),metal:.3,rough:.3}),i=Y(t,{rough:.3});for(let t of kf)n.add(ap(t),Nd(H(new zo(1,28,14,0,Math.PI*2,1.25,Math.PI-1.25),r,{y:Q.y+.004,z:Q.z,sx:Q.rx+.01,sy:Q.ry+.012,sz:Q.rz+.01}),Nm(Y(X(e,-.3),{rough:.5}),.012),Xf(i,.6,{y:Q.y+.03,z:Q.z+Q.rz-.01,rx:-.6})));return{parts:n.map}}},Rm=[16735370,16765503,5941734,8115081,11902207],zm={id:`light-up-sneakers`,label:`Light-up shoes`,slot:`shoes`,tab:`shoes`,view:`three-quarter`,colors:[{main:16777215,accent:16748459},{main:3814456,accent:9425919},{main:16752562,accent:16777215},{main:9425919,accent:16777215}],build({main:e,accent:t}){let n=$(),r=J(e,{sheen:.5,side:0}),i=Y(16777215,{rough:.5}),a=J(t,{sheen:.5,side:0}),o=Rm.map(e=>new Qo({color:e,emissive:e,emissiveIntensity:.3}));for(let e of kf){let t=Nd(Mm(r,.01,.004),Nm(i,.016));t.add(H(K(.05,.01,Math.PI,8,20),a,{y:Q.y+.02,z:Q.z+.01,ry:Math.PI/2,rz:Math.PI/2,sx:1.8}));for(let e=0;e<Rm.length;e++){let n=-1.2+e/(Rm.length-1)*2.4;t.add(H(W(.011,8,6),o[e],{x:Math.sin(n)*(Q.rx+.016),y:Q.y-Q.ry+.006,z:Q.z+Math.cos(n)*(Q.rz+.016)}))}n.add(ap(e),sp(t))}return{parts:n.map,animate(e){let t=Math.floor(e*8)%Rm.length;o.forEach((e,n)=>e.emissiveIntensity=n===t?2.2:.3)}}}},Bm={id:`snow-boots`,label:`Snow boots`,slot:`shoes`,tab:`shoes`,view:`three-quarter`,colors:[{main:16748431,accent:16774894},{main:9425919,accent:16774894},{main:13208914,accent:16774894},{main:11902207,accent:16774894}],build({main:e,accent:t}){let n=$(),r=Y(16777215,{map:Z(`quilt`,e,X(e,-.2),[4,2]),rough:.4,side:2}),i=J(t,{sheen:1,rough:1,side:0}),a=Y(X(e,-.4),{rough:.6});for(let t of kf){let o=Nd(Mm(Y(e,{rough:.4}),.022,.006),Nm(a,.026),H(G(.098,.092,.13,28,!0),r,{y:.06}),H(K(.098,.03,Math.PI*2,10,28),i,{y:.13,rx:Math.PI/2}));for(let e of[.06,.1])o.add(H(W(.012,8,6),i,{y:Q.y+.06-(e-.06)*.6,z:Q.z+e}));n.add(ap(t),sp(o))}return{parts:n.map}}},Vm={id:`sandals`,label:`Sandals`,slot:`shoes`,tab:`shoes`,view:`three-quarter`,colors:[{main:16748459,accent:16769126},{main:5951696,accent:16777215},{main:13208914,accent:16752562},{main:16765503,accent:16777215}],build({main:e,accent:t}){let n=$(),r=Y(e,{rough:.4}),i=Y(X(e,.35),{rough:.6}),a=J(t,{sheen:.6,side:0});for(let e of kf){let t=Nd(H(W(1,28,12),i,{y:Q.y-Q.ry+.004,z:Q.z,sx:Q.rx+.014,sy:.026,sz:Q.rz+.018}));for(let[e,n]of[[.065,.075],[0,.08]])t.add(H(K(n,.012,Math.PI,8,20),r,{y:Q.y-.02,z:Q.z+e,sy:.85}));t.add(Zf(a,Y(16765503),.8,{y:Q.y+.045,z:Q.z+.075,rx:-.6})),n.add(ap(e),sp(t))}return{parts:n.map}}},Hm={id:`roller-skates`,label:`Roller skates`,slot:`shoes`,tab:`shoes`,view:`three-quarter`,colors:[{main:16777215,accent:16748459},{main:16752562,accent:9425919},{main:9425919,accent:16765503},{main:13084415,accent:10937249}],build({main:e,accent:t}){let n=$(),r=Y(e,{rough:.35}),i=Y(14278118,{rough:.3,metal:.4}),a=Y(t,{rough:.3}),o=Y(X(t,-.3),{rough:.5});for(let e of kf){let t=Nd(Mm(r,.014,.004),H(G(.09,.086,.11,24,!0),r,{y:.045}),H(K(.09,.012,Math.PI*2,8,24),a,{y:.1,rx:Math.PI/2}),H(new da(.11,.014,.2),i,{y:Q.y-Q.ry-.006,z:Q.z}),H(W(.026,12,10),o,{y:Q.y-Q.ry,z:Q.z+Q.rz+.012}));for(let e of[-.052,.052])for(let n of[-.06,.07])t.add(H(G(.026,.026,.022,16),a,{x:e,y:Q.y-Q.ry-.03,z:Q.z+n,rz:Math.PI/2}));n.add(ap(e),sp(t))}return{parts:n.map}}},Um={id:`ballet-slippers`,label:`Ballet slippers`,slot:`shoes`,tab:`shoes`,view:`three-quarter`,colors:[{main:16762585,accent:16752575},{main:16774896,accent:16766688},{main:14074623,accent:11902207},{main:13232383,accent:10474495}],build({main:e,accent:t}){let n=$(),r=Y(e,{rough:.25}),i=Y(t,{rough:.3});for(let e of kf){let t=Nd(H(new zo(1,28,14,0,Math.PI*2,1.15,Math.PI-1.15),r,{y:Q.y+.004,z:Q.z,sx:Q.rx+.008,sy:Q.ry+.01,sz:Q.rz+.008}),Xf(i,.45,{y:Q.y+.032,z:Q.z+Q.rz-.02,rx:-.7}));for(let[e,n]of[.03,.065,.1].entries())t.add(H(K(.074-e*.002,.006,Math.PI*2,6,24),i,{y:n,rx:Math.PI/2+(e%2?.25:-.25)}));n.add(ap(e),sp(t))}return{parts:n.map}}},Wm={id:`frog-slippers`,label:`Frog slippers`,slot:`shoes`,tab:`shoes`,view:`three-quarter`,colors:[{main:9425258,accent:16752562},{main:7259880,accent:16765503},{main:16765503,accent:16747099},{main:13084415,accent:16777215}],build({main:e,accent:t}){let n=$(),r=J(e,{sheen:1,rough:1,side:0}),i=Y(16777215,{rough:.3}),a=Hd(2825756),o=J(t,{sheen:.6,side:0});for(let e of kf){let t=Q.z+Q.rz,s=Nd(Mm(r,.02,.01));for(let e of[-1,1])s.add(H(W(.028,12,10),r,{x:e*.034,y:.04,z:t-.055}),H(W(.02,10,8),i,{x:e*.034,y:.05,z:t-.045}),H(W(.009,8,6),a,{x:e*.034,y:.052,z:t-.028}),H(W(.012,8,6),o,{x:e*.05,y:0,z:t+0,sz:.4}));s.add(H(K(.028,.005,Math.PI,6,14),a,{y:0,z:t+.016,rz:Math.PI})),n.add(ap(e),sp(s))}return{parts:n.map}}};function Gm(){let e=new Ka;return e.moveTo(-.06,0),e.lineTo(.06,0),e.lineTo(.1,.17),e.quadraticCurveTo(.075,.2,.05,.185),e.quadraticCurveTo(.025,.205,0,.19),e.quadraticCurveTo(-.025,.205,-.05,.185),e.quadraticCurveTo(-.075,.2,-.1,.17),e.closePath(),e}var Km=[Pm,Fm,Im,Lm,zm,Bm,Vm,Hm,Um,Wm,{id:`flippers`,label:`Flippers`,slot:`shoes`,tab:`shoes`,view:`three-quarter`,colors:[{main:5941734,accent:16773544},{main:16748459,accent:16777215},{main:16765503,accent:16747099},{main:8115081,accent:16777215}],build({main:e,accent:t}){let n=$(),r=Y(e,{rough:.3}),i=Y(X(e,.15),{rough:.3,opacity:.92}),a=Y(t,{rough:.3}),o=Q.y-Q.ry+.008;for(let e of kf){let t=Nd(Mm(r,.012,.004),H(Vd(Gm(),.008,.004),i,{y:o,z:Q.z+.03,rx:Math.PI/2}),H(K(.085,.012,Math.PI*2,8,28),a,{y:.02,rx:Math.PI/2-.15}));for(let e of[-.045,.045])t.add(H(Id(.006,.12,4,8),a,{x:e,y:o+.008,z:Q.z+.13,rx:Math.PI/2,ry:e*2}));n.add(ap(e),sp(t))}return{parts:n.map}}},{id:`cowboy-boots`,label:`Cowboy boots`,slot:`shoes`,tab:`shoes`,view:`three-quarter`,colors:[{main:11563584,accent:16765503},{main:16752582,accent:16777215},{main:16774114,accent:5941734},{main:11902207,accent:16769126}],build({main:e,accent:t}){let n=$(),r=Y(e,{rough:.45}),i=Y(e,{rough:.45,side:2}),a=Y(X(e,-.35),{rough:.5}),o=Y(t,{rough:.3,metal:.2});for(let e of kf){let t=e===`L`?1:-1,s=Nd(H(W(1,28,18),r,{y:Q.y+.004,z:Q.z+.01,sx:Q.rx+.01,sy:Q.ry+.01,sz:Q.rz+.025}),Nm(a,.018),H(new da(.07,.03,.05),a,{y:Q.y-Q.ry-.004,z:Q.z-Q.rz+.03}),H(G(.094,.084,.15,28,!0),i,{y:.065}),H(Rd(.093,.1,.14,.15,6,.008,36,1),i),H(Vd(Bd(.026,.012),.006,.003),o,{x:t*.09,y:.075,rz:.2,ry:t*Math.PI/2}));n.add(ap(e),sp(s))}return{parts:n.map}}}],qm={id:`striped-tee`,label:`Striped tee`,slot:`top`,tab:`tops`,colors:[{main:8308963,accent:16775148},{main:16752562,accent:16777215},{main:16764764,accent:16777215},{main:10475684,accent:16775148}],build({main:e,accent:t}){let n=$(),r=J(16777215,{map:Z(`stripes`,e,t,[2,3]),sheen:.6}),i=J(16777215,{map:Z(`stripes`,e,t,[1,1]),sheen:.6}),a=J(e,{sheen:.6});n.add(`spine`,Vf(r,0,.316,1.07),Hf(a,0,1.07,.012),Hf(a,.305,1.08,.014));for(let e of kf)n.add(np(e),Wf(i,.075,.066,a));return{parts:n.map}}},Jm={id:`heart-sweater`,label:`Heart sweater`,slot:`top`,tab:`tops`,colors:[{main:16757702,accent:16735370},{main:11065584,accent:16743324},{main:16773590,accent:16739179},{main:13101488,accent:16777215}],build({main:e,accent:t}){let n=$(),r=J(16777215,{map:Z(`knit`,e,X(e,-.1),[8,4]),sheen:1}),i=J(16777215,{map:Z(`knit`,X(e,-.05),X(e,-.16),[16,1]),sheen:1}),a=J(t,{sheen:.8,side:0});n.add(`spine`,Vf(r,0,.318,1.085),Uf(i,-.03,.025,1.11),Hf(i,.305,1.09,.02),Qf(a,.055,{...qf(.15,1.085,.008)}));for(let e of kf)n.add(np(e),Wf(r,.13,.067)),n.add(rp(e),Gf(r,.085,.06,i));return{parts:n.map}}},Ym={id:`hoodie`,label:`Hoodie`,slot:`top`,tab:`tops`,colors:[{main:10467545,accent:16775148},{main:16233063,accent:16775148},{main:12822240,accent:16777215},{main:9424816,accent:16775148}],build({main:e,accent:t}){let n=$(),r=J(16777215,{map:Z(`plain`,e,e,[4,2]),sheen:1}),i=J(X(e,-.08),{sheen:1}),a=J(t,{sheen:.5,side:0});n.add(`spine`,Vf(r,0,.318,1.09),Uf(i,-.03,.02,1.11),H(Tf(.03,.12,1.14,{phiStart:-.62,phiLength:1.24,steps:4}),i)),n.add(`collar`,tp(r,i));for(let e of[-.035,.035]){let t=new R(e,-.01,wf(.29)*1.1+.008),r=new R(e*1.2,-.1,wf(.2)*1.1+.012);n.add(`collar`,$f(a,t,r,.006),H(W(.011,10,8),a,{x:r.x,y:r.y-.008,z:r.z}))}for(let e of kf)n.add(np(e),Wf(r,.13,.068)),n.add(rp(e),Gf(r,.085,.061,i));return{parts:n.map}}},Xm={id:`raincoat`,label:`Raincoat`,slot:`top`,tab:`tops`,armsOut:.45,colors:[{main:16765503,accent:3824268},{main:16739179,accent:16777215},{main:5941734,accent:16769126},{main:8115081,accent:16777215}],build({main:e,accent:t}){let n=$(),r=Y(e,{rough:.3,side:2}),i=J(16775148,{sheen:.4}),a=Y(t,{rough:.25}),o=wf(.03)*1.1;n.add(`spine`,Vf(r,-.15,.318,1.1,{steps:18,radius:(e,t)=>e<.03?Math.max(t,o)+(.03-e)*.5:t}),H(new Bo(o+.09,.012,8,48),r,{y:-.15,rx:Math.PI/2}),...Yf(a,[.04,.12,.2],1.1,.016));for(let e of[-1,1])n.add(`spine`,H(W(1,16,10),r,{x:e*.045,y:.285,z:wf(.285)*1.1+.01,sx:.05,sy:.03,sz:.014,rz:e*.55,rx:-.5}));n.add(`collar`,tp(r,i));for(let e of kf)n.add(np(e),Wf(r,.13,.07,void 0,1.1)),n.add(rp(e),Gf(r,.09,.064));return{parts:n.map}}},Zm={id:`pajama-top`,label:`Starry top`,slot:`top`,tab:`tops`,colors:[{main:4018060,accent:16769126},{main:16762585,accent:16777215},{main:12576473,accent:16777215},{main:13812978,accent:16773544}],build({main:e,accent:t}){let n=$(),r=J(16777215,{map:Z(`stars`,e,t,[4,3]),sheen:.7}),i=J(16777215,{map:Z(`stars`,e,t,[2,1]),sheen:.7}),a=J(t,{sheen:.4});n.add(`spine`,Vf(r,-.01,.318,1.08),Hf(a,-.01,1.08,.011),Hf(a,.305,1.09,.013),...Yf(Y(t,{rough:.3}),[.05,.13,.21],1.08));for(let e of kf)n.add(np(e),Wf(i,.13,.066)),n.add(rp(e),Gf(i,.085,.06,a));return{parts:n.map}}},Qm={id:`rainbow-sweater`,label:`Rainbow sweater`,slot:`top`,tab:`tops`,colors:[{main:16774894,accent:16751272},{main:16766692,accent:13019391},{main:14086143,accent:10474495},{main:16773572,accent:16761994}],build({main:e,accent:t}){let n=$(),r=J(16777215,{map:Z(`rainbow`,0,0,[1,1]),sheen:1}),i=J(16777215,{map:Z(`knit`,e,X(e,-.1),[8,4]),sheen:1}),a=J(16777215,{map:Z(`knit`,t,X(t,-.15),[16,1]),sheen:1});n.add(`spine`,Vf(r,0,.318,1.085),Uf(a,-.03,.025,1.11),Hf(a,.305,1.09,.02));for(let e of kf)n.add(np(e),Wf(i,.13,.067)),n.add(rp(e),Gf(i,.085,.06,a));return{parts:n.map}}},$m={id:`sailor-top`,label:`Sailor top`,slot:`top`,tab:`tops`,colors:[{main:16777215,accent:3100559,extra:16735340},{main:16774888,accent:4891608,extra:16765503},{main:16777215,accent:16748459,extra:9425919},{main:15398655,accent:3100559,extra:16752491}],build({main:e,accent:t,extra:n}){let r=$(),i=J(e,{sheen:.5}),a=J(t,{sheen:.5}),o=J(n??16735340,{sheen:.6});r.add(`spine`,Vf(i,0,.318,1.07),Hf(a,0,1.07,.012),H(Tf(.17,.315,1.11,{phiStart:Math.PI-.75,phiLength:1.5,steps:6}),a),H(Tf(.185,.2,1.115,{phiStart:Math.PI-.68,phiLength:1.36,steps:2}),J(16777215,{sheen:.4})),Xf(o,1.1,{...qf(.235,1.09,.012)}));for(let e of[-1,1]){let t=new R(e*.075,.305,wf(.305)*1.09*.55),n=new R(e*.012,.235,wf(.235)*1.09+.004);r.add(`spine`,$f(a,t,n,.008))}for(let e of kf)r.add(np(e),Wf(i,.075,.066,a));return{parts:r.map}}},eh={id:`puffer-jacket`,label:`Puffy jacket`,slot:`top`,tab:`tops`,armsOut:.35,colors:[{main:16748431,accent:16774894},{main:8308963,accent:16774894},{main:16765503,accent:16774894},{main:11902207,accent:16774894}],build({main:e,accent:t}){let n=$(),r=Y(16777215,{map:Z(`quilt`,e,X(e,-.2),[6,3]),rough:.35,side:2}),i=Y(e,{rough:.35}),a=J(t,{sheen:1,rough:1}),o=1.13;n.add(`spine`,Vf(r,-.02,.318,o,{pad:.004}));for(let e of[-.01,.07,.15,.23])n.add(`spine`,Hf(i,e,o,.022,.002));n.add(`spine`,H(new da(.008,.3,.008),Y(X(e,-.35)),{y:.15,z:wf(.15)*o+.02})),n.add(`collar`,H(K(.125,.035,Math.PI*2,10,36),a,{y:-.005,rx:Math.PI/2}),tp(i,a));for(let e of kf)n.add(np(e),Wf(r,.135,.076,i,1.05)),n.add(rp(e),Gf(r,.09,.068,a));return{parts:n.map}}},th={id:`cardigan`,label:`Cardigan`,slot:`top`,tab:`tops`,colors:[{main:16757702,accent:16777215},{main:16773590,accent:16748459},{main:10470888,accent:16774894},{main:13101488,accent:16777215}],build({main:e,accent:t}){let n=$(),r=J(16777215,{map:Z(`knit`,e,X(e,-.1),[8,4]),sheen:1}),i=J(16777215,{map:Z(`knit`,X(e,-.06),X(e,-.18),[2,8]),sheen:1}),a=J(t,{sheen:.5}),o=Y(X(e,-.35),{rough:.3}),s=.32;n.add(`spine`,Vf(a,0,.316,1.05),Vf(r,-.01,.318,1.09,{phiStart:s,phiLength:Math.PI*2-s*2}),Vf(i,-.01,.312,1.098,{phiStart:.3,phiLength:.09,steps:8}),Vf(i,-.01,.312,1.098,{phiStart:-.39,phiLength:.09,steps:8}),Vf(i,-.035,.02,1.11,{phiStart:s,phiLength:Math.PI*2-s*2,steps:3}),...[.05,.12,.19,.26].map(e=>H(W(.012,10,8),o,{...qf(e,1.1,.004,.355),sz:.6})));for(let e of[-1,1])n.add(`spine`,H(new da(.06,.05,.01),i,{...qf(.06,1.1,.004,e*.75)}));for(let e of kf)n.add(np(e),Wf(r,.13,.067)),n.add(rp(e),Gf(r,.085,.06,i));return{parts:n.map}}},nh={id:`star-tee`,label:`Star tee`,slot:`top`,tab:`tops`,colors:[{main:16769126,accent:16748459,extra:16777215},{main:9425919,accent:16765503,extra:16777215},{main:16752562,accent:9425919,extra:16774824},{main:10937249,accent:16777215,extra:16765503}],build({main:e,accent:t,extra:n}){let r=$(),i=J(16777215,{map:Z(`plain`,e,e,[4,2]),sheen:.5}),a=J(t,{sheen:.5});r.add(`spine`,Vf(i,0,.316,1.07),Hf(a,.305,1.08,.014),Hf(a,0,1.07,.01),H(Vd(Bd(.075,.034),.016,.01),Y(n??16777215,{rough:.3}),qf(.155,1.07,.012)));for(let t of kf)r.add(np(t),Wf(a,.08,.066,J(e,{sheen:.5})));return{parts:r.map}}};function rh(){let e=new Ka;return[[-.018,-.03],[.018,-.03],[.018,-.021],[.008,-.021],[.008,.032],[-.004,.032],[-.022,.018],[-.017,.01],[-.008,.017],[-.008,-.021],[-.018,-.021]].forEach(([t,n],r)=>r?e.lineTo(t,n):e.moveTo(t,n)),e.closePath(),e}var ih=[qm,Jm,Ym,Xm,Zm,Qm,$m,eh,th,nh,{id:`sports-jersey`,label:`Jersey`,slot:`top`,tab:`tops`,colors:[{main:16739179,accent:16777215},{main:5941734,accent:16769126},{main:8115081,accent:16777215},{main:11902207,accent:16773544}],build({main:e,accent:t}){let n=$(),r=J(e,{sheen:.45,rough:.75}),i=J(t,{sheen:.45,rough:.75}),a=J(t,{sheen:.3,side:0}),o=e=>H(Tf(.005,.27,1.082,{phiStart:e-.09,phiLength:.18,steps:10}),i);n.add(`spine`,Vf(r,0,.316,1.075),Hf(i,0,1.075,.012),Hf(i,.305,1.085,.015),o(Math.PI/2),o(-Math.PI/2),H(Vd(rh(),.006,.003),a,{...qf(.15,1.075,.006),s:1.5}),H(Vd(rh(),.006,.003),a,{...Jf(.16,1.075,.006),s:1.8}));for(let e of kf)n.add(np(e),Wf(r,.08,.067,i));return{parts:n.map}}},{id:`ruffle-blouse`,label:`Ruffle blouse`,slot:`top`,tab:`tops`,colors:[{main:16774894,accent:16752562},{main:16766688,accent:16777215},{main:14085375,accent:16777215},{main:16773544,accent:16747099}],build({main:e,accent:t}){let n=$(),r=J(16777215,{map:Z(`dots`,e,t,[5,3]),sheen:.6}),i=J(t,{sheen:.8}),a=Y(16775922,{rough:.2}),o=wf(.01)*1.07;n.add(`spine`,Vf(r,.01,.316,1.07),H(Rd(.095,.155,.312,.282,10,.009,64,3),i),H(Rd(o-.004,o+.05,.022,-.028,12,.012,72,3),i),...Yf(a,[.13,.19,.245],1.07,.011));for(let e of kf)n.add(np(e),H(W(.074,22,16),r,{y:-.028,sy:.85}),H(Rd(.056,.082,-.07,-.086,8,.006,40,2),i));return{parts:n.map}}}],ah={id:`balloon`,label:`Balloon`,slot:`hand`,tab:`toys`,colors:[{main:16739211,accent:16777215},{main:5941734,accent:16777215},{main:16765503,accent:16777215},{main:10475684,accent:16777215}],build({main:e}){let t=$(),n=Y(e,{rough:.12,emissive:e,glow:.08}),r=new z;r.add(H(W(.12,32,24),n,{sy:1.15}),H(new ha(.018,.03,12),n,{y:-.145}));let i=new Zi(new Pr().setAttribute(`position`,new Sr(new Float32Array(48),3)),new Ui({color:9076600}));i.frustumCulled=!1,t.add(`root`,r,i);let a=new R,o=new R,s=new R,c=new R,l=new R(-.24,.72,.04),u=!0,d=new R,f=new R;return{parts:t.map,animate(e,t,n){n.rig.joints.handR.getWorldPosition(a),n.rig.root.worldToLocal(a),c.copy(a).add(l),c.x+=.03*Math.sin(e*.9),c.z+=.02*Math.sin(e*1.3),u&&=(o.copy(c),!1);let p=Math.max(1,Math.ceil(t/(1/120))),m=t/p;for(let e=0;e<p;e++)s.addScaledVector(c.clone().sub(o),30*m).multiplyScalar(1-5*m),o.addScaledVector(s,m);r.position.copy(o),r.rotation.z=Mt.clamp(-s.x*.6,-.4,.4)+.05*Math.sin(e*1.1),d.set(o.x,o.y-.16,o.z),f.copy(a).lerp(d,.5),f.x+=.05;let h=i.geometry.getAttribute(`position`);for(let e=0;e<16;e++){let t=e/15,n=1-t;h.setXYZ(e,n*n*a.x+2*n*t*f.x+t*t*d.x,n*n*a.y+2*n*t*f.y+t*t*d.y,n*n*a.z+2*n*t*f.z+t*t*d.z)}h.needsUpdate=!0}}}},oh={id:`teddy`,label:`Teddy`,slot:`hand`,tab:`toys`,colors:[{main:13208914,accent:16748454},{main:16762585,accent:9425919},{main:16117734,accent:16739179},{main:10470888,accent:16769126}],build({main:e,accent:t}){let n=$(),r=J(e,{sheen:1,rough:1,side:0}),i=J(X(e,.45),{sheen:.8,side:0}),a=Hd(2825756),o=Nd(H(W(.055,20,14),r,{sy:1.12}),H(W(.032,14,10),i,{y:-.005,z:.035,sz:.5}),H(W(.05,20,14),r,{y:.085}),H(W(.02,12,10),i,{y:.073,z:.042,sz:.7}),H(W(.008,8,6),a,{y:.079,z:.057}),H(W(.0065,8,6),a,{x:-.018,y:.095,z:.044}),H(W(.0065,8,6),a,{x:.018,y:.095,z:.044}),Xf(Y(t,{rough:.35}),.45,{y:.045,z:.045}));for(let e of[-1,1])o.add(H(W(.019,12,10),r,{x:e*.036,y:.125,sz:.6}),H(Id(.017,.04,6,10),r,{x:e*.055,y:.02,rz:e*.7}),H(W(.024,12,10),r,{x:e*.032,y:-.055,z:.02,sz:1.2}));return o.position.set(-.02,-.085,.05),o.rotation.set(.1,.25,.35),n.add(`handR`,sp(o)),{parts:n.map}}},sh={id:`wand`,label:`Magic wand`,slot:`hand`,tab:`toys`,view:`three-quarter`,colors:[{main:16765503,accent:16752582},{main:14278118,accent:9425919},{main:16752582,accent:16777215},{main:11902207,accent:16773544}],build({main:e,accent:t}){let n=$(),r=Y(t,{rough:.3}),i=Y(e,{rough:.2,emissive:e,glow:.3,metal:.2}),a=J(X(t,.2),{sheen:.6}),o=new z;o.rotation.x=1.15,o.add(H(G(.008,.011,.26,10),r,{y:.1}));let s=U(0,.255,0);s.rotation.x=-1.15,s.add(H(Vd(Bd(.058,.027),.02,.008),i)),s.add(H(K(.025,.004,Math.PI*1.2,6,16),a,{x:-.02,y:-.06,rz:.5}),H(K(.02,.004,Math.PI*1.2,6,16),a,{x:.02,y:-.07,rz:2.4})),o.add(s),n.add(`handR`,o);let c=new R,l=0;return{parts:n.map,animate(e,t,n){s.rotation.z=.15*Math.sin(e*2),i.emissiveIntensity=.3+.25*(.5+.5*Math.sin(e*5)),e>l&&(l=e+.35+Math.random()*.3,s.getWorldPosition(c),n.sparkle(c))}}}};function ch(e,t,n,r=1/0){let i=new R,a=new R,o=new R,s=new R,c=new R,l=!0;return{hand:i,pos:a,vel:o,step(u,d,f){d.rig.joints.handR.getWorldPosition(i),d.rig.root.worldToLocal(i),s.copy(i).add(e).add(f),s.y=Math.min(s.y,r),l&&=(a.copy(s),!1);let p=Math.max(1,Math.ceil(u/(1/120))),m=u/p;for(let e=0;e<p;e++)o.addScaledVector(c.copy(s).sub(a),t*m).multiplyScalar(1-n*m),a.addScaledVector(o,m)}}}var lh=[ah,oh,sh,{id:`umbrella`,label:`Umbrella`,slot:`hand`,tab:`toys`,colors:[{main:16748459,accent:16777215},{main:9425919,accent:16774054},{main:16765503,accent:16747099},{main:11902207,accent:16777215}],build({main:e,accent:t}){let n=$(),r=J(e,{sheen:.4,rough:.6}),i=J(t,{sheen:.4,rough:.6}),a=Y(9076600,{rough:.3}),o=Y(X(e,-.2),{rough:.35}),s=new z,c=[[.36,-.05],[.3,.05],[.18,.13],[0,.17]];for(let e=0;e<8;e++)s.add(H(Ld(c,6,e/8*Math.PI*2,Math.PI/4),e%2?i:r));s.add(H(Rd(.355,.375,-.048,-.075,8,.012,64,2),r),H(W(.02,10,8),o,{y:.18}));let l=H(G(.009,.009,1,8),a),u=H(K(.035,.01,Math.PI,8,16),o);n.add(`root`,s,l,u);let d=ch(new R(.2,.9,.06),28,5,1.27),f=new R,p=new R(0,1,0),m=new R;return{parts:n.map,animate(e,t,n){f.set(.02*Math.sin(e*1.1),.01*Math.sin(e*1.7),0),d.step(t,n,f),s.position.copy(d.pos),s.rotation.set(Mt.clamp(d.vel.z*.5,-.4,.4),e*.3,Mt.clamp(-d.vel.x*.5,-.4,.4)),m.copy(d.pos).sub(d.hand);let r=m.length();l.position.copy(d.hand).addScaledVector(m,.5),l.scale.set(1,r,1),l.quaternion.setFromUnitVectors(p,m.normalize()),u.position.copy(d.hand).addScaledVector(m,-.03),u.quaternion.copy(l.quaternion),u.rotateZ(Math.PI)}}}},{id:`ice-cream`,label:`Ice cream`,slot:`hand`,tab:`toys`,view:`three-quarter`,colors:[{main:16757702,accent:16774108,extra:10116156},{main:11069135,accent:16774108,extra:16757702},{main:16773544,accent:16761994,extra:13084415},{main:13084415,accent:10474495,extra:16777215}],build({main:e,accent:t,extra:n}){let r=$(),i=q(16777215,{map:Z(`waffle`,15778426,14261066,[3,2]),rough:.8}),a=e=>Y(e,{rough:.55}),o=new z;o.rotation.x=1.05,o.add(H(new ha(.042,.13,20,1,!0),i,{y:.03,rz:Math.PI}),H(W(.048,18,14),a(e),{y:.11}),H(K(.045,.012,Math.PI*2,8,24),a(e),{y:.095,rx:Math.PI/2}),H(W(.042,18,14),a(t),{y:.175}),H(W(.036,18,14),a(n??e),{y:.232}),H(W(.016,12,10),Y(16727386,{rough:.2}),{y:.275}));let s=[16739211,5941734,16765503,8115081];for(let e=0;e<10;e++){let t=e*2.4,n=.16+e%3*.02;o.add(H(Id(.003,.01,2,4),Hd(s[e%4]),{x:Math.cos(t)*.04,y:n,z:Math.sin(t)*.04,rz:t,rx:t*.7}))}return o.position.set(0,0,.02),r.add(`handR`,sp(o)),{parts:r.map}}},{id:`bouquet`,label:`Flowers`,slot:`hand`,tab:`toys`,view:`three-quarter`,colors:[{main:16752562,accent:16774108,extra:16769126},{main:13084415,accent:15267839,extra:16777215},{main:16765503,accent:16773366,extra:16747099},{main:9425919,accent:16776166,extra:16752562}],build({main:e,accent:t,extra:n}){let r=$(),i=J(16777215,{map:Z(`dots`,t,X(t,-.12),[3,2]),sheen:.3}),a=[J(e,{sheen:.6}),J(n??16777215,{sheen:.6}),J(X(e,.4),{sheen:.6})],o=q(16765503),s=q(8373354),c=new z;c.rotation.x=.95,c.add(H(new ha(.07,.17,20,1,!0),i,{y:.06,rz:Math.PI})),c.add(Xf(Y(e,{rough:.35}),.5,{y:.02,z:.05})),[[0,.17,.02],[-.045,.155,.03],[.045,.155,.03],[-.025,.16,-.035],[.03,.165,-.03]].forEach(([e,t,n],r)=>{c.add(Zf(a[r%3],o,1.1,{x:e,y:t,z:n,rx:-1.2+n*6,ry:e*6}))});for(let e of[-1,1])c.add(H(W(1,10,8),s,{x:e*.06,y:.13,sx:.035,sy:.015,sz:.02,rz:e*.6}));return r.add(`handR`,sp(c)),{parts:r.map}}},{id:`bubble-wand`,label:`Bubbles`,slot:`hand`,tab:`toys`,view:`three-quarter`,colors:[{main:9425919,accent:16777215},{main:16748459,accent:16777215},{main:16765503,accent:16777215},{main:11069088,accent:16777215}],build({main:e}){let t=$(),n=Y(e,{rough:.3}),r=new $o({color:16777215,transparent:!0,opacity:.35,roughness:.1,iridescence:1,side:2,depthWrite:!1}),i=new z;i.rotation.x=1.15,i.add(H(G(.008,.01,.22,10),n,{y:.08}));let a=U(0,.22,0);a.rotation.x=-1.15,a.add(H(K(.04,.008,Math.PI*2,8,28),n),H(new pa(.038,24),r)),i.add(a),t.add(`handR`,i);let o=new R,s=.6;return{parts:t.map,animate(e,t,n){a.rotation.z=.15*Math.sin(e*3),e>s&&(s=e+.45+Math.random()*.4,a.getWorldPosition(o),n.bubble?.(o))}}}},{id:`pinwheel`,label:`Pinwheel`,slot:`hand`,tab:`toys`,view:`three-quarter`,colors:[{main:16748459,accent:9425919,extra:16769126},{main:10937249,accent:13084415,extra:16777215},{main:16757575,accent:16735370,extra:16773544},{main:5941734,accent:16777215,extra:10479871}],build({main:e,accent:t,extra:n}){let r=$(),i=Y(16777215,{rough:.3}),a=[e,t,n??e,t].map(e=>Y(e,{rough:.4,side:2})),o=new Ka;o.moveTo(0,0),o.lineTo(.075,.02),o.quadraticCurveTo(.06,.07,0,.08),o.closePath();let s=new z;s.rotation.x=1,s.add(H(G(.006,.008,.26,8),i,{y:.1}));let c=U(0,.24,.012);c.rotation.x=-1;let l=U();return a.forEach((e,t)=>l.add(H(Vd(o,.003,.002),e,{rz:t*Math.PI/2,ry:.25}))),l.add(H(W(.012,10,8),i,{z:.01})),c.add(l),s.add(c),r.add(`handR`,s),{parts:r.map,animate(e,t,n){let r=n.motion;l.rotation.z-=t*(3+Math.abs(r.spinVel)*1.2+Math.abs(r.velY)*6)}}}},{id:`lollipop`,label:`Lollipop`,slot:`hand`,tab:`toys`,colors:[{main:16777215,accent:16735370},{main:16773544,accent:9425919},{main:16769264,accent:11902207},{main:14087654,accent:8115081}],build({main:e,accent:t}){let n=$(),r=Y(16777215,{map:Z(`swirl`,e,t,[1,1]),rough:.15}),i=Y(t,{rough:.15}),a=Y(16777215,{rough:.5}),o=new z;o.rotation.x=1,o.add(H(G(.006,.006,.2,8),a,{y:.08}));let s=U(0,.24,0);return s.rotation.x=-1,s.add(H(new pa(.075,36),r,{z:.0125}),H(new pa(.075,36),r,{z:-.0125,ry:Math.PI}),H(G(.075,.075,.025,36,!0),i,{rx:Math.PI/2})),o.add(s),n.add(`handR`,o),{parts:n.map}}},{id:`kite`,label:`Kite`,slot:`hand`,tab:`toys`,colors:[{main:16748459,accent:16769126},{main:5941734,accent:16752491},{main:10937249,accent:13084415},{main:16757575,accent:9425919}],build({main:e,accent:t}){let n=$(),r=Y(e,{rough:.45,side:2}),i=Y(t,{rough:.45,side:2}),a=Y(13208922,{rough:.5}),o=e=>{let t=new Ka;return t.moveTo(0,.17),t.lineTo(e*.12,.02),t.lineTo(0,-.22),t.closePath(),t},s=new z;s.add(H(Vd(o(-1),.004,.002),r),H(Vd(o(1),.004,.002),i),H(G(.004,.004,.39,5),a,{y:-.025,z:.006}),H(G(.004,.004,.24,5),a,{y:.02,z:.006,rz:Math.PI/2}));let c=new z;c.add(sp(s));let l=[];for(let e=0;e<4;e++){let t=Xf(e%2?r:i,.4);l.push(t)}let u=new Zi(new Pr().setAttribute(`position`,new Sr(new Float32Array(48),3)),new Ui({color:9076600}));u.frustumCulled=!1,n.add(`root`,c,u,...l);let d=ch(new R(-.42,1,-.35),18,4,1.38),f=new R,p=new R,m=new R;return{parts:n.map,animate(e,t,n){f.set(.06*Math.sin(e*.8),.05*Math.sin(e*1.3),.03*Math.sin(e*.6)),d.step(t,n,f),c.position.copy(d.pos),c.rotation.set(-.25,.3,.25*Math.sin(e*1.1)-d.vel.x*.4),l.forEach((t,n)=>{let r=(n+1)*.09;t.position.set(d.pos.x+.04*Math.sin(e*3-n),d.pos.y-.22-r,d.pos.z-.02),t.rotation.z=.4*Math.sin(e*3-n*.8)}),p.copy(d.pos),m.copy(d.hand).lerp(p,.5),m.y-=.12;let r=u.geometry.getAttribute(`position`);for(let e=0;e<16;e++){let t=e/15,n=1-t;r.setXYZ(e,n*n*d.hand.x+2*n*t*m.x+t*t*p.x,n*n*d.hand.y+2*n*t*m.y+t*t*p.y,n*n*d.hand.z+2*n*t*m.z+t*t*p.z)}r.needsUpdate=!0}}}},{id:`rubber-duck`,label:`Rubber duck`,slot:`hand`,tab:`toys`,view:`three-quarter`,colors:[{main:16769126,accent:16752445},{main:16752582,accent:16765503},{main:9425919,accent:16752445},{main:16777215,accent:16752445}],build({main:e,accent:t}){let n=$(),r=Y(e,{rough:.3}),i=Y(t,{rough:.3}),a=Hd(2825756),o=new z;return o.add(H(W(1,20,14),r,{sx:.06,sy:.05,sz:.075}),H(W(.045,18,14),r,{y:.06,z:.035}),H(Fd(.02,.04,12),i,{y:.055,z:.085,rx:Math.PI/2,sz:.55}),H(W(.007,8,6),a,{x:-.022,y:.072,z:.07}),H(W(.007,8,6),a,{x:.022,y:.072,z:.07}),H(Fd(.025,.04,10),r,{y:.03,z:-.07,rx:-2.2,sz:.5})),o.position.set(-.015,-.075,.06),o.rotation.set(.1,.4,.1),n.add(`handR`,sp(o)),{parts:n.map}}},{id:`maracas`,label:`Maraca`,slot:`hand`,tab:`toys`,view:`three-quarter`,colors:[{main:16748459,accent:16769126},{main:8115081,accent:16748459},{main:5941734,accent:16777215},{main:16757575,accent:13084415}],build({main:e,accent:t}){let n=$(),r=Y(16777215,{map:Z(`dots`,e,t,[3,2]),rough:.3}),i=Y(X(e,-.2),{rough:.4}),a=Y(t,{rough:.3}),o=new z;o.rotation.x=.9;let s=new z;return s.add(H(G(.011,.015,.11,10),i,{y:.05}),H(W(.052,20,14),r,{y:.14,sy:1.1}),H(K(.052,.006,Math.PI*2,6,24),a,{y:.14,rx:Math.PI/2})),o.add(sp(s)),n.add(`handR`,o),{parts:n.map,animate(e){s.rotation.z=.22*Math.sin(e*16)*Math.max(0,Math.sin(e*1.4))}}}},{id:`toy-car`,label:`Toy car`,slot:`hand`,tab:`toys`,view:`three-quarter`,colors:[{main:16735324,accent:16769126},{main:5941734,accent:16777215},{main:16765503,accent:16748459},{main:8115081,accent:16773544}],build({main:e,accent:t}){let n=$(),r=Y(e,{rough:.2}),i=Y(13626111,{rough:.05,emissive:10474495,glow:.2}),a=Y(3814456,{rough:.6}),o=Y(16777215,{rough:.3}),s=Y(t,{rough:.2,emissive:t,glow:.4}),c=new z;c.add(H(new Tp(.075,.04,.13,3,.016),r,{y:0}),H(new Tp(.064,.038,.065,3,.016),r,{y:.032,z:-.01}),H(new Tp(.066,.026,.04,2,.008),i,{y:.034,z:.005,sx:1.01}),H(W(.009,8,6),s,{x:-.024,y:.002,z:.064}),H(W(.009,8,6),s,{x:.024,y:.002,z:.064}));for(let e of[-1,1])for(let t of[-.042,.042])c.add(H(G(.02,.02,.016,16),a,{x:e*.04,y:-.018,z:t,rz:Math.PI/2}),H(G(.009,.009,.018,10),o,{x:e*.041,y:-.018,z:t,rz:Math.PI/2}));return c.position.set(-.01,-.07,.065),c.rotation.set(.15,.6,0),n.add(`handR`,sp(c)),{parts:n.map}}},{id:`dino-plush`,label:`Dino`,slot:`hand`,tab:`toys`,view:`three-quarter`,colors:[{main:9425258,accent:16769162},{main:12098815,accent:16766704},{main:7259880,accent:16773544},{main:16755021,accent:16773590}],build({main:e,accent:t}){let n=$(),r=J(e,{sheen:1,rough:1,side:0}),i=J(t,{sheen:.9,side:0}),a=J(t,{sheen:.8,side:0}),o=Hd(2825756),s=new z;s.add(H(W(1,20,14),r,{sx:.05,sy:.06,sz:.055}),H(W(1,16,12),i,{y:-.005,z:.03,sx:.036,sy:.045,sz:.03}),H(W(1,18,14),r,{y:.075,z:.018,sx:.042,sy:.038,sz:.05}),H(W(.007,8,6),o,{x:-.02,y:.088,z:.05}),H(W(.007,8,6),o,{x:.02,y:.088,z:.05}),H(K(.012,.0025,Math.PI,4,10),o,{y:.068,z:.066,rz:Math.PI}),H(Fd(.03,.09,12),r,{y:-.03,z:-.07,rx:-2}));for(let e of[-1,1])s.add(H(Id(.016,.02,6,10),r,{x:e*.03,y:-.06,z:.01}),H(Id(.012,.02,6,10),r,{x:e*.048,y:.01,z:.02,rz:e*.6}));for(let[e,t]of[[.095,-.026],[.05,-.032],[.02,-.05],[-.015,-.052],[-.045,-.04]])s.add(H(Fd(.014,.026,8),a,{y:e,z:t-.006,rx:-1.35,sx:.5}));return s.position.set(-.02,-.085,.055),s.rotation.set(.1,.35,.3),n.add(`handR`,sp(s)),{parts:n.map}}},{id:`sand-bucket`,label:`Bucket`,slot:`hand`,tab:`toys`,view:`three-quarter`,colors:[{main:16748459,accent:16765503},{main:5941734,accent:16747099},{main:16765503,accent:8115081},{main:8115081,accent:16748459}],build({main:e,accent:t}){let n=$(),r=Y(e,{rough:.3,side:2}),i=Y(X(e,-.12),{rough:.3}),a=Y(t,{rough:.3}),o=q(15980964,{rough:1}),s=Y(t,{rough:.3}),c=U(0,-.02,.03);c.scale.setScalar(1.2);let l=new z;return l.position.y=-.11,l.add(H(G(.06,.045,.085,24,!0),r),H(G(.045,.045,.004,24),r,{y:-.042}),H(K(.06,.006,Math.PI*2,6,28),i,{y:.042,rx:Math.PI/2}),H(G(.056,.056,.004,24),o,{y:.03}),H(Vd(Bd(.02,.009),.004,.002),i,{z:.054,rx:-.17}),H(K(.06,.005,Math.PI,6,20),a,{y:.042,sy:1.15}),H(G(.004,.004,.07,6),s,{x:.02,y:.065,z:-.01,rz:-.35}),H(W(1,12,8),s,{x:.006,y:.03,z:-.01,sx:.016,sy:.022,sz:.004,rz:-.35})),c.add(l),n.add(`handR`,c),{parts:n.map,animate(e,t,n){c.rotation.z=.08*Math.sin(e*2.2)-n.motion.spinVel*.05,c.rotation.x=.05*Math.sin(e*1.7)}}}},{id:`butterfly-net`,label:`Butterfly net`,slot:`hand`,tab:`toys`,view:`three-quarter`,colors:[{main:16777215,accent:16748459},{main:15267839,accent:5941734},{main:16774870,accent:8115081},{main:16773366,accent:11902207}],build({main:e,accent:t}){let n=$(),r=Y(t,{rough:.3}),i=Y(X(t,-.1),{rough:.3}),a=new Qo({color:new B(e).lerp(new B(t),.35),transparent:!0,opacity:.75,side:2,depthWrite:!1,roughness:.9}),o=new z;o.rotation.x=1,o.add(H(G(.007,.009,.3,8),r,{y:.12}));let s=U(0,.27,0);s.rotation.x=-.6;let c=H(Ld([[0,-.1],[.03,-.095],[.055,-.06],[.068,-.02],[.07,0]]),a,{y:.07,z:0,rx:Math.PI/2});return c.castShadow=!1,s.add(H(K(.07,.006,Math.PI*2,6,32),i,{y:.07}),c),o.add(s),n.add(`handR`,o),{parts:n.map,animate(e,t,n){s.rotation.x=-.6+.08*Math.sin(e*2.1)+Math.max(-.3,Math.min(.3,n.motion.velY*.2)),c.scale.set(1,1,1+.08*Math.sin(e*3.3))}}}}],uh=[...wm,...ih,...Wp,...jm,...Km,...Up,...im,...lh,...Jp],dh=(e,t,n)=>({id:e,label:t,iconItem:n,items:uh.filter(t=>t.tab===e)}),fh=[dh(`hats`,`Hats`,`beanie`),dh(`tops`,`Tops`,`striped-tee`),dh(`bottoms`,`Bottoms`,`shorts`),dh(`onepieces`,`Dresses and suits`,`party-dress`),dh(`shoes`,`Shoes`,`sneakers`),dh(`extras`,`Glasses and necklaces`,`heart-sunglasses`),dh(`wings`,`Wings, gloves and bags`,`fairy-wings`),dh(`toys`,`Toys`,`teddy`),dh(`food`,`Food`,`apple`)],ph=new Map(uh.map(e=>[e.id,e])),mh=.5,hh=.18,gh={onepiece:[`top`,`bottom`],top:[`onepiece`],bottom:[`onepiece`]};function _h(e){return e<=0?0:e>=1?1:2**(-10*e)*Math.sin((e*10-.75)*(2*Math.PI/3))+1}var vh=class{rig;worn=new Map;leaving=[];constructor(e){this.rig=e,this.syncBase()}get state(){let e={};for(let[t,n]of this.worn)e[t]={id:n.def.id,color:n.color};return e}get slots(){return[...this.worn.keys()]}get armsOut(){let e=0;for(let t of this.worn.values())e=Math.max(e,t.def.armsOut??0);return e}isWorn(e){for(let t of this.worn.values())if(t.def.id===e)return!0;return!1}colorOf(e){for(let t of this.worn.values())if(t.def.id===e)return t.color}itemIn(e){return this.worn.get(e)?.def}wear(e,t=0,n=!0){let r=[];for(let t of[e.slot,...gh[e.slot]??[]]){let e=this.worn.get(t)?.def.id;e&&this.remove(t,n)&&r.push(e)}t=Math.max(0,Math.min(e.colors.length-1,t));let i=e.build(e.colors[t]),a=[];for(let[t,n]of Object.entries(i.parts))for(let r of n)r.traverse(t=>t.userData.itemId=e.id),this.rig.joints[t].add(r),a.push(r);let o={def:e,color:t,built:i,objects:a,scales:a.map(e=>e.scale.clone()),age:n?0:mh};return this.worn.set(e.slot,o),this.applyPop(o),this.syncBase(),r}remove(e,t=!0){let n=this.worn.get(e);if(!n)return!1;if(this.worn.delete(e),t)this.leaving.push({objects:n.objects,scales:n.objects.map(e=>e.scale.clone()),age:0});else for(let e of n.objects)e.removeFromParent(),Ud(e);return this.syncBase(),!0}removeItem(e,t=!0){for(let[n,r]of this.worn)if(r.def.id===e)return this.remove(n,t);return!1}recolor(e,t){for(let n of this.worn.values())if(n.def.id===e){if(n.color===t)return;this.remove(n.def.slot,!1),this.wear(n.def,t,!0);return}}setVisible(e,t){for(let n of this.worn.values())if(n.def.id===e)for(let e of n.objects)e.visible=t}load(e){for(let e of[...this.worn.keys()])this.remove(e,!1);for(let t of Object.values(e)){let e=t&&ph.get(t.id);e&&this.wear(e,t.color,!1)}}static itemOf(e){for(let t=e;t;t=t.parent)if(typeof t.userData.itemId==`string`)return t.userData.itemId;return null}update(e,t,n){for(let r of this.worn.values())r.age<mh&&(r.age+=t,this.applyPop(r)),r.built.animate?.(e,t,n);for(let e=this.leaving.length-1;e>=0;e--){let n=this.leaving[e];n.age+=t;let r=Math.max(0,1-n.age/hh);if(n.objects.forEach((e,t)=>e.scale.copy(n.scales[t]).multiplyScalar(.2+.8*r)),n.age>=hh){for(let e of n.objects)e.removeFromParent(),Ud(e);this.leaving.splice(e,1)}}}applyPop(e){let t=.45+.55*_h(Math.min(1,e.age/mh));e.objects.forEach((n,r)=>n.scale.copy(e.scales[r]).multiplyScalar(t))}syncBase(){let e=this.worn.get(`hat`);for(let t of this.rig.hatHidden)t.visible=!e||!!e.def.keepsHair;for(let e of this.rig.eyesHidden)e.visible=!this.worn.has(`eyes`);let t=this.rig.base;if(!t)return;let n=!this.worn.has(`top`)&&!this.worn.has(`onepiece`),r=!this.worn.has(`bottom`)&&!this.worn.has(`onepiece`);for(let e of t.top)e.visible=n;for(let e of t.bottom)e.visible=r}dispose(){for(let e of[...this.worn.keys()])this.remove(e,!1);for(let e of this.leaving)for(let t of e.objects)t.removeFromParent(),Ud(t);this.leaving.length=0}},yh=8,bh=14,xh=.012,Sh=new tr(new R(-.34,-.02,-.25),new R(.34,1.15,.25)),Ch=class{d;raycaster=new sc;ndc=new L;v=new R;drag=null;press=null;lastMove=0;overCharacter=!1;constructor(e){this.d=e,this.raycaster.params.Line={threshold:.02},this.raycaster.params.Points={threshold:.02},e.canvas.addEventListener(`pointerdown`,e=>this.canvasDown(e)),window.addEventListener(`pointermove`,e=>this.move(e)),window.addEventListener(`pointerup`,e=>this.up(e)),window.addEventListener(`pointercancel`,e=>this.cancel(e)),window.addEventListener(`pointerdown`,()=>e.onFirstTouch(),{capture:!0})}get dragging(){return this.drag!==null}startCardDrag(e,t,n){this.drag={id:t.pointerId,kind:`card`,item:e,itemId:e.id,from:n},this.showGhost(this.d.thumbOf(e.id),t.clientX,t.clientY),this.d.animator().reaching=!0,this.d.onPickUp()}update(e){e-this.lastMove>3&&!this.drag&&this.d.animator().look.multiplyScalar(.97)}canvasDown(e){if(!e.isPrimary||this.drag||this.press)return;let t=this.pick(e.clientX,e.clientY),n=t?vh.itemOf(t.object):null;this.press={id:e.pointerId,x:e.clientX,y:e.clientY,t:performance.now(),lastX:e.clientX,lastT:performance.now(),itemId:n,onBody:!!t,prop:t?null:this.pickProp(e.clientX,e.clientY),mode:`pending`};try{this.d.canvas.setPointerCapture(e.pointerId)}catch{}}move(e){if(!e.isPrimary)return;if(this.lastMove=performance.now()/1e3,this.aim(e.clientX,e.clientY),this.drag&&e.pointerId===this.drag.id){this.moveGhost(e.clientX,e.clientY);let t=this.isOverCharacter(e.clientX,e.clientY);t!==this.overCharacter&&(this.overCharacter=t,this.d.ghost.classList.toggle(`over`,t));return}let t=this.press;if(!t||e.pointerId!==t.id)return;let n=e.clientX-t.x,r=e.clientY-t.y;if(t.mode===`pending`&&Math.hypot(n,r)>(t.itemId?bh:yh)){if(t.itemId){let n=t.itemId;this.press=null,this.drag={id:e.pointerId,kind:`pull`,item:null,itemId:n,from:null},this.showGhost(this.d.thumbOf(n),e.clientX,e.clientY),this.overCharacter=!0,this.d.ghost.classList.add(`over`),this.d.onPickUp(),this.pulled?.(n,!0);return}t.mode=`spin`,this.d.animator().spinning=!0}if(t.mode===`spin`){let n=performance.now(),r=Math.max(.008,(n-t.lastT)/1e3);this.d.animator().spinBy((e.clientX-t.lastX)*xh,r),t.lastX=e.clientX,t.lastT=n}}pulled=null;up(e){if(this.drag&&e.pointerId===this.drag.id){let t=this.isOverCharacter(e.clientX,e.clientY),n=this.drag;this.drag=null,this.d.animator().reaching=!1,this.d.ghost.classList.remove(`over`),this.overCharacter=!1,n.kind===`card`?t&&n.item?(this.hideGhost(`in`),this.d.onDropOnCharacter(n.item)):this.returnGhost(n.from):t?(this.hideGhost(`in`),this.d.onPullBack(n.itemId)):(this.hideGhost(`poof`),this.d.onPullOff(n.itemId,{x:e.clientX,y:e.clientY}));return}let t=this.press;if(!t||e.pointerId!==t.id)return;this.press=null;let n=this.d.animator();if(t.mode===`spin`)n.spinning=!1,performance.now()-t.lastT>80&&(n.yawVel=0);else if(performance.now()-t.t<600){if(t.onBody)this.d.onTapCharacter();else if(t.prop)this.d.onTapProp(t.prop.tap,t.prop.point);else{let t=this.groundPoint(e.clientX,e.clientY);t&&this.d.onTapBackground(t)}}}cancel(e){if(this.drag&&e.pointerId===this.drag.id){let e=this.drag;this.drag=null,this.d.animator().reaching=!1,e.kind===`pull`&&this.d.onPullBack(e.itemId),this.returnGhost(e.from)}this.press&&e.pointerId===this.press.id&&(this.d.animator().spinning=!1,this.press=null)}setNdc(e,t){let n=this.d.canvas.getBoundingClientRect();this.ndc.set((e-n.left)/n.width*2-1,-((t-n.top)/n.height)*2+1),this.raycaster.setFromCamera(this.ndc,this.d.camera)}pick(e,t){this.setNdc(e,t);let n=this.raycaster.intersectObject(this.d.rig().root,!0);for(let e of n){let t=!0;for(let n=e.object;n;n=n.parent)n.visible||(t=!1);if(t)return e}return null}pickProp(e,t){let n=this.d.props();if(!n.length)return null;this.setNdc(e,t);let r=null;for(let e of n){let t=this.raycaster.intersectObject(e.object,!0)[0];t&&(!r||t.distance<r.distance)&&(r={tap:e,point:t.point.clone(),distance:t.distance})}return r?{tap:r.tap,point:r.point}:null}isOverCharacter(e,t){if(this.pick(e,t))return!0;let n=this.characterRect(),r=n.w*.15,i=n.h*.08;return e>n.x-r&&e<n.x+n.w+r&&t>n.y-i&&t<n.y+n.h+i}characterRect(){let e=this.d.canvas.getBoundingClientRect(),t=this.d.rig().root;t.updateMatrixWorld();let n=1/0,r=1/0,i=-1/0,a=-1/0;for(let o=0;o<8;o++){this.v.set(o&1?Sh.max.x:Sh.min.x,o&2?Sh.max.y:Sh.min.y,o&4?Sh.max.z:Sh.min.z),this.v.applyMatrix4(t.matrixWorld).project(this.d.camera);let s=e.left+(this.v.x+1)/2*e.width,c=e.top+(1-this.v.y)/2*e.height;n=Math.min(n,s),i=Math.max(i,s),r=Math.min(r,c),a=Math.max(a,c)}return{x:n,y:r,w:i-n,h:a-r}}groundPoint(e,t){this.setNdc(e,t);let n=this.raycaster.ray,r=new Hr(new R(0,1,0),0),i=new Hr(new R(0,0,1),.6),a=new R;return n.intersectPlane(i,a)&&a.y>.05||n.intersectPlane(r,a)?a:null}aim(e,t){this.d.rig().joints.head.getWorldPosition(this.v).project(this.d.camera);let n=this.d.canvas.getBoundingClientRect(),r=n.left+(this.v.x+1)/2*n.width,i=n.top+(1-this.v.y)/2*n.height,a=Math.max(200,n.height*.35);this.d.animator().look.set(Mt.clamp((e-r)/a,-1,1),Mt.clamp((i-t)/a,-1,1))}showGhost(e,t,n){let r=this.d.ghost;r.src=e,r.className=`ghost show`,r.style.transition=`none`,this.moveGhost(t,n)}moveGhost(e,t){this.d.ghost.style.setProperty(`--x`,`${e}px`),this.d.ghost.style.setProperty(`--y`,`${t}px`)}hideGhost(e){let t=this.d.ghost;t.style.transition=``,t.className=`ghost ${e}`}returnGhost(e){let t=this.d.ghost;t.style.transition=``,e&&this.moveGhost(e.left+e.width/2,e.top+e.height/2),t.className=`ghost back`}},wh=`hop.spin.squash.lean.tilt.swayX.hipTilt.spineX.spineY.spineZ.neckX.neckY.neckZ.armLOut.armLFwd.armLIn.elbowLBend.elbowLSwing.armROut.armRFwd.armRIn.elbowRBend.elbowRSwing.legLFwd.legLOut.legRFwd.legROut.footLPoint.footRPoint.shoulderReach`.split(`.`),Th=[`hop`,`spin`];function Eh(){let e={};for(let t of wh)e[t]=0;return e.squash=1,e.armLOut=.14,e.armROut=.14,e.elbowLBend=.25,e.elbowRBend=.25,e}function Dh(e,t){for(let n of wh)e[n]=t[n];return e}function Oh(e,t,n,r,i){e.armLOut=e.armROut=t,e.armLFwd=e.armRFwd=n,e.armLIn=e.armRIn=r,e.elbowLBend=e.elbowRBend=i}var kh=.2,Ah=.3,jh=2.5,Mh=class{rig;time=0;look=new L;reaching=!1;armsOut=0;yaw=0;yawVel=0;spinning=!1;motion={velY:0,spinVel:0,headVel:0};onEvent=null;gesture=null;idle=Eh();gest=Eh();out=Eh();lookSmooth=new L;reach=new Yd(0,60,14);boing=new Yd(0,260,10);appear=new Yd(1,140,11);armsOutSmooth=.14;lastSpinInput=-10;nextBlink=1.5;blinkStart=-1;prevHop=0;prevSpin=0;prevNeckY=0;constructor(e){this.rig=e}get gestureId(){return this.gesture?.def.id??null}play(e){this.gesture={def:e,t:0,fired:0}}stop(){this.gesture=null}bounce(e=1){this.boing.velocity-=2.6*e}popIn(){this.appear.value=0,this.appear.velocity=0}spinBy(e,t){this.yaw+=e,this.yawVel=t>0?Wd(e/t,-12,12):0,this.lastSpinInput=this.time}update(e){this.time+=e;let t=this.time,n=this.rig,r=this.idle;Dh(r,Nh),this.lookSmooth.lerp(this.look,1-Math.exp(-e*5));let i=this.lookSmooth.x,a=this.lookSmooth.y;r.squash=1+.012*Math.sin(t*2.1),r.spineX=.02*Math.sin(t*2.1+.5),r.spineY=i*.12,r.tilt=.025*Math.sin(t*.8),r.swayX=.006*Math.sin(t*.8),r.neckY=i*.45,r.neckX=-a*.25,r.neckZ=.05*Math.sin(t*.7+1),this.armsOutSmooth+=(Math.max(Nh.armLOut,this.armsOut)-this.armsOutSmooth)*(1-Math.exp(-e*6)),r.armLOut=this.armsOutSmooth+.03*Math.sin(t*1.1),r.armROut=this.armsOutSmooth+.03*Math.sin(t*1.1+1);let o=`open`,s=`smile`,c=this.out;Dh(c,r);let l=this.gesture;if(l){l.t+=e;let t=l.def.duration,n=Kd(0,kh,l.t)*(1-Kd(t-Ah,t,l.t));Dh(this.gest,r),this.gest.hop=0,this.gest.spin=0,l.def.pose(Math.min(l.t,t),this.gest);for(let e of wh)c[e]=Gd(r[e],this.gest[e],n);for(let e of Th)c[e]=this.gest[e];let i=l.def.face(l.t);i&&n>.4&&([o,s]=i);let a=l.def.events;for(;l.fired<a.length&&a[l.fired].at<=l.t;)this.onEvent?.(a[l.fired],l.def),l.fired++;l.t>=t&&(this.gesture=null)}this.reach.step(+!!this.reaching,e);let u=Wd(this.reach.value,0,1.2);if(u>.001){let e=Math.sin(t*12);c.armLOut=Gd(c.armLOut,.45+.1*e,u),c.armROut=Gd(c.armROut,.45-.1*e,u),c.armLFwd=Gd(c.armLFwd,1.45,u),c.armRFwd=Gd(c.armRFwd,1.45,u),c.armLIn=Gd(c.armLIn,0,u),c.armRIn=Gd(c.armRIn,0,u),c.elbowLBend=Gd(c.elbowLBend,.25,u),c.elbowRBend=Gd(c.elbowRBend,.25,u),c.hop+=.02*Math.abs(Math.sin(t*8))*u,u>.5&&!l&&([o,s]=[`wide`,`open`])}if(!this.spinning){if(t-this.lastSpinInput<jh)this.yawVel*=Math.exp(-e*3),this.yaw+=this.yawVel*e;else{let t=Math.round(this.yaw/(Math.PI*2))*Math.PI*2,n=1-Math.exp(-e*3),r=this.yaw;this.yaw=Gd(this.yaw,t,n),this.yawVel=e>0?(this.yaw-r)/e:0}}this.boing.step(0,e),this.appear.step(1,e);let d=0;if(t>this.nextBlink&&(this.blinkStart=t,this.nextBlink=t+2+Math.random()*3+(Math.random()<.2?-1.6:0)),this.blinkStart>=0&&t-this.blinkStart<.16&&(d=Math.sin(Math.PI*(t-this.blinkStart)/.16)),e>0){this.motion.velY=(c.hop-this.prevHop)/e;let t=c.spin-this.prevSpin;Math.abs(t)>Math.PI&&(t=0),this.motion.spinVel=t/e+this.yawVel,this.motion.headVel=(c.neckY-this.prevNeckY)/e}this.prevHop=c.hop,this.prevSpin=c.spin,this.prevNeckY=c.neckY,Ph(n,c,this.yaw,1+this.boing.value*.1,Math.max(0,this.appear.value)),n.face.set(o,s,o===`open`?d:0),n.animateExtras?.(t,e,this.motion)}},Nh=Eh();function Ph(e,t,n,r,i){let a=e.joints;a.root.rotation.y=n;let o=t.squash*r,s=1/Math.sqrt(Math.max(.3,o));a.mover.position.y=t.hop,a.mover.rotation.set(t.lean,t.spin,t.tilt),a.mover.scale.set(s*i,o*i,s*i),a.pelvis.position.x=t.swayX,a.pelvis.rotation.z=t.hipTilt,a.spine.rotation.set(t.spineX,t.spineY,t.spineZ),a.neck.rotation.set(t.neckX,t.neckY,t.neckZ);for(let e of[`L`,`R`]){let n=Af(e),r=e===`L`?a.shoulderL:a.shoulderR,i=e===`L`?a.elbowL:a.elbowR;r.rotation.set(-t[`arm${e}Fwd`],-n*t[`arm${e}In`],n*t[`arm${e}Out`]),i.rotation.set(-t[`elbow${e}Bend`],0,n*t[`elbow${e}Swing`]);let o=t.shoulderReach;r.position.set(n*(vf-.02*o),yf+.03*o,.075*o),i.position.y=-bf*(1+.3*o),(e===`L`?a.handL:a.handR).position.y=-xf*(1+.3*o);let s=e===`L`?a.hipL:a.hipR,c=e===`L`?a.footL:a.footR,l=t[`leg${e}Fwd`],u=t[`leg${e}Out`];s.rotation.set(-l,0,n*u),c.rotation.set(l+t[`foot${e}Point`],0,-n*u)}}var Fh=[`One!`,`Two!`,`Three!`,`Four!`,`Five!`,`Six!`],Ih={id:`wave`,label:`Wave`,icon:`👋`,duration:2,pose(e,t){t.armROut=2.55,t.armRFwd=.3,t.armRIn=0,t.elbowRBend=.25,t.elbowRSwing=.5*Math.sin(e*12),t.armLOut=.22,t.spineZ=.06,t.neckZ=-.12,t.squash=1+.015*Math.sin(e*12)},face:()=>[`happy`,`grin`],events:[{at:.12,sound:`hello`},{at:.45,fx:`sparkles`,from:`handR`,count:5}]},Lh=[.42,.8,1.18,1.56],Rh={id:`clap`,label:`Clap`,icon:`👏`,duration:1.95,pose(e,t){let n=e<.25?0:.5+.5*Math.cos(2*Math.PI*(e-Lh[0])/.38);Oh(t,.12,1.25,.12+.45*n,.45),t.neckX=.1,t.squash=1-.03*n},face:()=>[`happy`,`grin`],events:[...Lh.map((e,t)=>({at:e,sound:`clap`,say:Fh[t]})),{at:Lh[1],fx:`sparkles`,from:`hands`,count:4},{at:Lh[3],fx:`sparkles`,from:`hands`,count:6}]},zh=.05,Bh=.8;function Vh(e){if(e<zh||e>1.6500000000000001)return{pre:0,air:0,land:0,a:0};let t=(e-zh)%Bh,n=Kd(0,.14,t)*(1-Kd(.14,.22,t)),r=Math.min(1,Math.max(0,(t-.2)/.4));return{pre:n,air:t>.2&&t<.6?Math.sin(Math.PI*r):0,land:t>.58&&t<.8?Math.sin(Math.PI*(t-.58)/.22):0,a:r}}var Hh={id:`hop`,label:`Hop`,icon:`🐸`,duration:1.75,pose(e,t){let n=Vh(e);t.hop=.3*n.air,t.squash=1-.16*n.pre-.14*n.land+.1*n.air*(1-n.a),Oh(t,.3+2*n.air,.15*n.air-.35*n.pre,0,.2),t.legLFwd=t.legRFwd=.3*n.air,t.legLOut=t.legROut=.08*n.air,t.footLPoint=t.footRPoint=.35*n.air,t.spineX=.1*n.pre},face(e){return Vh(e).air>.2?[`wide`,`open`]:[`happy`,`grin`]},events:[{at:.25,sound:`boing`,say:Fh[0]},{at:.67,fx:`puff`,from:`feet`,count:5},{at:1.05,sound:`boing`,say:Fh[1]},{at:1.4700000000000002,fx:`puff`,from:`feet`,count:5}]},Uh={id:`twirl`,label:`Twirl`,icon:`🌀`,duration:1.65,pose(e,t){t.spin=Math.PI*2*Jd(e/1.5),t.hop=.05*Math.sin(Math.PI*Math.min(1,e/1.5)),Oh(t,1.35,.2,0,.15),t.neckZ=.15,t.squash=1.03},face:()=>[`happy`,`grin`],events:[{at:.05,sound:`twirl`},{at:.5,fx:`sparkles`,from:`body`,count:10},{at:1.1,fx:`stars`,from:`head`,count:5}]},Wh=2*Math.PI*1.6,Gh={id:`dance`,label:`Dance`,icon:`🎵`,duration:2.8,pose(e,t){let n=Math.sin(Wh*e),r=Math.cos(Wh*e);t.swayX=.035*n,t.hipTilt=.12*n,t.tilt=-.07*n,t.spineZ=-.08*n,t.spineY=.12*r,t.neckZ=.14*n,t.armLOut=.6+1.7*Math.max(0,n),t.armROut=.6+1.7*Math.max(0,-n),t.armLFwd=t.armRFwd=.25,t.elbowLBend=.4+.5*Math.max(0,-n),t.elbowRBend=.4+.5*Math.max(0,n),t.hop=.03*Math.abs(n),t.squash=1-.04*Math.abs(r),t.legLOut=.12*Math.max(0,n),t.legROut=.12*Math.max(0,-n)},face:()=>[`happy`,`grin`],events:[{at:.05,sound:`dance`},...[.3,.75,1.2,1.65,2.1].map(e=>({at:e,fx:`notes`,from:`head`,count:1}))]},Kh={id:`hug`,label:`Hug`,icon:`🤗`,duration:2.3,pose(e,t){Oh(t,.3,1.2,.8,1.55),t.squash=.96+.02*Math.sin(e*6),t.tilt=.08*Math.sin(e*4),t.neckZ=.16+.06*Math.sin(e*4),t.neckX=.1,t.spineX=.08},face:()=>[`happy`,`smile`],events:[{at:.15,sound:`aww`},{at:.5,fx:`hearts`,from:`chest`,count:4},{at:1.25,fx:`hearts`,from:`chest`,count:5}]},qh={id:`peekaboo`,label:`Peekaboo`,icon:`🙈`,duration:2.4,pose(e,t){let n=Kd(1.05,1.25,e),r=1-n;t.armLOut=t.armROut=.1*r+2.3*n,t.armLFwd=t.armRFwd=2.2*r+.5*n,t.armLIn=t.armRIn=.25*r,t.elbowLBend=t.elbowRBend=.55*r+.2*n,t.shoulderReach=r,t.neckX=.1*r-.12*n,t.spineX=.04*r,t.hop=.08*qd(e,1.15,1.6,.2)},face(e){return e<1.12?[`closed`,`smile`]:[`wide`,`open`]},events:[{at:1.15,sound:`boo`},{at:1.2,fx:`sparkles`,from:`head`,count:8}]},Jh={id:`sleepy`,label:`Sleepy`,icon:`😴`,duration:3.2,pose(e,t){let n=qd(e,0,1.05,.3),r=qd(e,.95,2.6,.3),i=qd(e,2.5,3,.08);t.armLOut=t.armROut=.14+2.6*n,t.armLFwd=t.armRFwd=.25*n,t.elbowLBend=t.elbowRBend=.25-.2*n,t.spineX=-.1*n+.06*r,t.squash=1+.05*n-.03*r+.01*Math.sin(e*2)*r,t.neckZ=.35*r,t.neckX=.15*r-.1*n,t.tilt=.05*r,t.neckY=.25*Math.sin((e-2.5)*25)*i},face(e){return e<1?[`closed`,`yawn`]:e<2.5?[`closed`,`o`]:e<2.9?[`wide`,`open`]:[`open`,`smile`]},events:[{at:.1,sound:`yawn`},{at:1.2,fx:`zzz`,from:`head`,count:1},{at:1.7,fx:`zzz`,from:`head`,count:1},{at:2.2,fx:`zzz`,from:`head`,count:1},{at:2.52,sound:`wake`}]},Yh=2*Math.PI*1.5,Xh={id:`march`,label:`March`,icon:`🥁`,duration:2.4,pose(e,t){let n=Math.sin(Yh*e);t.legLFwd=.7*Math.max(0,n),t.legRFwd=.7*Math.max(0,-n),t.footLPoint=-.3*Math.max(0,n),t.footRPoint=-.3*Math.max(0,-n),t.armLFwd=-.55*n,t.armRFwd=.55*n,t.armLOut=t.armROut=.2,t.elbowLBend=t.elbowRBend=.7,t.hop=.03*Math.abs(n),t.neckX=-.05+.06*Math.abs(n),t.tilt=.04*n},face:()=>[`open`,`grin`],events:[...[.33,.67,1,1.33,1.67,2].map((e,t)=>({at:e,sound:`drum`,say:t%2==0?Fh[t/2]:void 0})),{at:.5,fx:`notes`,from:`head`,count:1},{at:1.5,fx:`notes`,from:`head`,count:1}]},Zh={id:`airplane`,label:`Airplane`,icon:`✈️`,duration:2.6,pose(e,t){let n=Math.min(1,e/2.5);Oh(t,1.5,.1,0,.05),t.tilt=.28*Math.sin(e*2.4),t.spin=.45*Math.sin(2*Math.PI*n),t.spineX=.12,t.neckX=-.1;let r=Math.sin(e*14);t.legLFwd=.25*Math.max(0,r),t.legRFwd=.25*Math.max(0,-r),t.hop=.025*Math.abs(r)*qd(e,.1,2.5,.3)},face:()=>[`wide`,`grin`],events:[{at:.05,sound:`vroom`},{at:.8,fx:`sparkles`,from:`body`,count:5},{at:1.6,fx:`sparkles`,from:`body`,count:5}]},Qh={id:`roar`,label:`Dino roar`,icon:`🦖`,duration:2.2,pose(e,t){let n=qd(e,1,1.9,.15),r=qd(e,.15,.45,.12),i=qd(e,.5,.8,.12);t.armLOut=t.armROut=.55+.6*n,t.armLFwd=t.armRFwd=1.1+.5*n,t.armLIn=t.armRIn=.15,t.elbowLBend=t.elbowRBend=1.2-.6*n,t.legLFwd=.45*r,t.legRFwd=.45*i,t.squash=1-.06*(r+i)+.05*n,t.spineX=.12-.22*n,t.neckX=.1-.35*n,t.neckZ=.05*Math.sin(e*30)*n},face(e){return e>1&&e<1.9?[`closed`,`yawn`]:[`open`,`grin`]},events:[{at:.42,fx:`puff`,from:`feet`,count:4},{at:.77,fx:`puff`,from:`feet`,count:4},{at:1.02,sound:`roar`},{at:1.1,fx:`stars`,from:`head`,count:4}]},$h={id:`kiss`,label:`Blow a kiss`,icon:`😘`,duration:1.9,pose(e,t){let n=qd(e,.05,.95,.25),r=qd(e,.85,1.85,.2);t.armRFwd=2.1*n+.7*r,t.armRIn=.3*n,t.armROut=.14+1.3*r,t.elbowRBend=.25+1*n,t.shoulderReach=.9*n,t.armLOut=.25,t.neckZ=.12*r,t.neckX=.06*n,t.hop=.04*qd(e,.9,1.3,.15)},face(e){return e<.95?[`closed`,`o`]:[`happy`,`grin`]},events:[{at:.9,sound:`kiss`},{at:.95,fx:`hearts`,from:`handR`,count:6}]},eg={id:`bow`,label:`Ta-da!`,icon:`🎩`,duration:2.3,pose(e,t){let n=qd(e,0,.75,.2),r=qd(e,.7,2.2,.35);t.armLOut=1.6*n+.3*r,t.armLFwd=.7*r,t.armLIn=.75*r,t.elbowLBend=.2+1.1*r,t.armROut=1.6*n+1.1*r,t.armRFwd=.2*r,t.spineX=.32*r,t.spineY=.3*r,t.neckX=.18*r,t.hop=.06*qd(e,.05,.45,.15),t.legLOut=.12*n,t.legROut=.12*n},face:()=>[`happy`,`grin`],events:[{at:.08,sound:`tada`},{at:.3,fx:`stars`,from:`head`,count:7}]},tg={id:`achoo`,label:`Achoo!`,icon:`🤧`,duration:2.3,pose(e,t){let n=Kd(.1,1,e)*(1-Kd(1.02,1.1,e)),r=qd(e,1.02,1.6,.06),i=qd(e,1.5,2.3,.2);t.neckX=-.35*n+.35*r,t.spineX=-.12*n+.22*r,t.armLOut=t.armROut=.14+.25*n,t.armLFwd=t.armRFwd=.5*r,t.elbowLBend=t.elbowRBend=.25+.6*r,t.squash=1+.04*n-.12*r,t.hop=.05*r,t.neckZ=.1*Math.sin(e*20)*i},face(e){return e<1.02?[`closed`,e<.5?`o`:`open`]:e<1.5?[`closed`,`open`]:[`happy`,`grin`]},events:[{at:1.02,sound:`achoo`},{at:1.06,fx:`puff`,from:`head`,count:8},{at:1.55,sound:`giggle`}]},ng={id:`eat`,label:`Eat`,icon:`🍎`,duration:2.7,pose(e,t){let n=qd(e,.05,2.05,.35),r=qd(e,2,2.7,.2),i=e>.7&&e<2?Math.abs(Math.sin((e-.7)*Math.PI*4.4)):0;t.armRFwd=1.15*n+.7*r,t.armRIn=.35*n+.6*r,t.elbowRBend=.25+.95*n+.8*r,t.shoulderReach=n,t.armLFwd=.5*r,t.armLIn=.5*r,t.elbowLBend=.25+.7*r,t.neckX=.08*n+.05*i,t.squash=1-.02*i},face(e){return e<.6?[`open`,`open`]:e<2?[Math.floor(e*9)%2?`happy`:`closed`,Math.floor(e*9)%2?`open`:`smile`]:[`happy`,`grin`]},events:[...[.8,1.25,1.7].map(e=>({at:e,cue:`bite`})),{at:2.02,cue:`done`}]},rg={id:`hello`,label:`Hello`,icon:`👋`,duration:1.6,pose(e,t){Ih.pose(e,t),t.hop=.06*qd(e,0,.4,.15)},face:()=>[`happy`,`grin`],events:[{at:.1,sound:`hello`}]},ig={id:`giggle`,label:`Giggle`,icon:`😆`,duration:1.1,pose(e,t){let n=1-e/1.1;t.tilt=.1*Math.sin(e*24)*n,t.neckZ=.12*Math.sin(e*24+1)*n,Oh(t,.35,.55,.5,1.1),t.spineX=.06},face:()=>[`happy`,`grin`],events:[{at:0,sound:`giggle`},{at:.1,fx:`hearts`,from:`head`,count:3}]},ag=.1,og=.72;function sg(e){if(e<ag||e>2.2600000000000002)return{pre:0,air:0,land:0};let t=(e-ag)%og;return{pre:Kd(0,.12,t)*(1-Kd(.12,.18,t)),air:t>.16&&t<.54?Math.sin(Math.PI*(t-.16)/.38):0,land:t>.52&&t<.72?Math.sin(Math.PI*(t-.52)/.2):0}}var cg={id:`star-jump`,label:`Star jump`,icon:`⭐`,duration:2.41,pose(e,t){let n=sg(e);t.hop=.22*n.air,t.squash=1-.14*n.pre-.12*n.land+.06*n.air,t.armLOut=t.armROut=.2+2.3*n.air,t.armLFwd=t.armRFwd=.15*n.air,t.elbowLBend=t.elbowRBend=.25-.2*n.air,t.legLOut=t.legROut=.38*n.air,t.footLPoint=t.footRPoint=.3*n.air,t.spineX=.08*n.pre},face(e){return sg(e).air>.3?[`wide`,`open`]:[`happy`,`grin`]},events:[0,1,2].flatMap(e=>[{at:ag+og*e+.17,sound:`boing`,say:Fh[e]},{at:ag+og*e+.33,fx:`stars`,from:`hands`,count:3}])},lg={id:`swim`,label:`Swim`,icon:`🏊`,duration:2.8,pose(e,t){let n=qd(e,0,2.8,.3),r=e*7;t.armLFwd=n*(1.3+1.3*Math.sin(r)),t.armRFwd=n*(1.3+1.3*Math.sin(r+Math.PI)),t.armLOut=t.armROut=.14+.3*n,t.elbowLBend=.25+n*.4*(1-Math.sin(r)),t.elbowRBend=.25+n*.4*(1+Math.sin(r)),t.legLFwd=.18*n*Math.sin(r*1.6),t.legRFwd=-.18*n*Math.sin(r*1.6),t.spineX=.22*n,t.neckX=-.18*n,t.neckZ=.1*n*Math.sin(r),t.tilt=.05*n*Math.sin(r),t.hop=.03*n*(1+Math.sin(r*2))},face:()=>[`happy`,`o`],events:[{at:.1,sound:`splash`},...[.6,1.2,1.8,2.3].flatMap(e=>[{at:e,fx:`bubbles`,from:`head`,count:4},{at:e+.05,sound:`bubble`}])]},ug={id:`wiggle`,label:`Wiggle`,icon:`🐛`,duration:2.4,pose(e,t){let n=qd(e,0,2.4,.25),r=Math.sin(e*15);t.hipTilt=.22*n*r,t.swayX=.03*n*r,t.tilt=-.05*n*r,t.spineZ=-.12*n*r,t.neckZ=.15*n*r,Oh(t,.55*n+.14,.35*n,0,.25+1.1*n),t.elbowLSwing=.3*n*r,t.elbowRSwing=-.3*n*r,t.squash=1-.05*n*Math.abs(Math.cos(e*15)),t.spineX=.08*n},face:()=>[`happy`,`grin`],events:[{at:.05,sound:`giggle`},{at:.35,sound:`dance`},...[.6,1.2,1.8].map(e=>({at:e,fx:`notes`,from:`body`,count:2}))]},dg={id:`so-big`,label:`So big!`,icon:`🙌`,duration:2.4,pose(e,t){let n=qd(e,.05,1,.3),r=qd(e,.95,2.3,.3);t.squash=1-.16*n+.06*r,t.spineX=.3*n-.08*r,t.neckX=.15*n-.15*r,Oh(t,.14+2.75*r,.9*n+.25*r,.6*n,.25+1*n-.2*r),t.legLFwd=t.legRFwd=.12*n,t.footLPoint=t.footRPoint=.45*r,t.hop=.05*r+.03*r*Math.sin(e*9)},face(e){return e<1?[`happy`,`smile`]:[`wide`,`open`]},events:[{at:.2,sound:`aww`},{at:1.05,sound:`tada`,say:`So big!`},{at:1.25,fx:`stars`,from:`head`,count:8}]},fg=[.35,.72,1.09,1.46,1.83],pg={id:`drum`,label:`Drum`,icon:`🥁`,duration:2.3,pose(e,t){let n=qd(e,0,2.3,.25),r=0,i=0;fg.forEach((t,n)=>{let a=Math.max(0,1-Math.abs(e-t)/.18);n%2?r=Math.max(r,a):i=Math.max(i,a)}),Oh(t,.25*n+.14,.75*n,.35*n,.25+1*n),t.armLFwd+=.5*n*(1-r)-.2*n,t.armRFwd+=.5*n*(1-i)-.2*n,t.elbowLBend+=.3*r*n,t.elbowRBend+=.3*i*n,t.neckX=.12*n,t.squash=1-.03*(r+i),t.neckZ=.1*n*Math.sin(e*8.5)},face:()=>[`happy`,`grin`],events:[...fg.map((e,t)=>({at:e,sound:`drum`,say:Fh[t]})),{at:fg[4],fx:`notes`,from:`hands`,count:4}]},mg=(e,t)=>Math.floor(e*t)/t,hg=[Ih,Rh,Hh,Uh,Gh,Kh,qh,Jh,Xh,Zh,Qh,$h,eg,tg,cg,lg,ug,dg,pg,{id:`robot`,label:`Robot`,icon:`🤖`,duration:2.8,pose(e,t){let n=qd(e,0,2.8,.2),r=mg(e,3),i=Math.floor(e*1.5)%2?1:-1;t.armLOut=.6*n,t.armROut=.6*n,t.armLFwd=n*(.6+.6*i),t.armRFwd=n*(.6-.6*i),t.elbowLBend=t.elbowRBend=.25+1.3*n,t.neckY=.4*n*Math.sin(r*Math.PI*1.4),t.spineY=-.25*n*Math.sin(r*Math.PI*.7),t.squash=1-.03*n*(Math.floor(e*3)%2)},face:()=>[`wide`,`o`],events:[...[.1,.77,1.44,2.11].map(e=>({at:e,sound:`beep`})),{at:.8,fx:`sparkles`,from:`head`,count:4},{at:2.1,fx:`sparkles`,from:`head`,count:4}]},{id:`wash-hands`,label:`Wash hands`,icon:`🧼`,duration:2.6,pose(e,t){let n=qd(e,0,2.6,.3),r=e*13;Oh(t,.14,1.05*n,.55*n,.25+.55*n),t.armLFwd+=.12*n*Math.sin(r),t.armRFwd+=.12*n*Math.sin(r+Math.PI),t.elbowLSwing=.15*n*Math.cos(r),t.elbowRSwing=-.15*n*Math.cos(r),t.neckX=.18*n,t.spineX=.06*n,t.tilt=.03*n*Math.sin(r*.5)},face:()=>[`happy`,`smile`],events:[{at:.25,say:`Scrub, scrub!`},...[.4,.8,1.2,1.6,2].flatMap(e=>[{at:e,fx:`bubbles`,from:`hands`,count:3},{at:e+.03,sound:`bubble`}])]}];[...hg];function gg(e,t,n,r,i){let a=new wi(new zo(e,8,6),new fi({visible:!1}));return a.position.set(t,n,r),i?.add(a),a}function _g(e,t,n,r,i,a,o){let s=new wi(new da(e,t,n),new fi({visible:!1}));return s.position.set(r,i,a),o?.add(s),s}var vg=class{start=-1e9;trigger(e){this.start=e}progress(e,t){let n=(e-this.start)/t;return n>=0&&n<=1?n:-1}active(e,t){return this.progress(e,t)>=0}};function yg(e){let t=e.fog??{color:e.background,near:80,far:120};return new zn(t.color,t.near,t.far)}function bg(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}var xg=class{parts=[];holder=new jn;add(e,t,n){let r=e.index?e.toNonIndexed():e;r!==e&&e.dispose(),r.getAttribute(`uv`)||r.setAttribute(`uv`,new Sr(new Float32Array(r.getAttribute(`position`).count*2),2)),Md(this.holder,n).updateMatrix(),r.applyMatrix4(this.holder.matrix);let i=new B(t),a=r.getAttribute(`position`).count,o=new Float32Array(a*3);for(let e=0;e<a;e++)o.set([i.r,i.g,i.b],e*3);r.setAttribute(`color`,new yr(o,3)),this.parts.push(r)}mesh(e,t){let n=zf(this.parts)??new Pr;for(let e of this.parts)e.dispose();this.parts.length=0;let r=new wi(n,new Qo({vertexColors:!0,roughness:e}));return r.castShadow=t,r.receiveShadow=!0,r}};function Sg(e,t=!1){return e.traverse(e=>{e.isMesh&&(e.receiveShadow=!0,e.castShadow=t)}),e}function Cg(e,t,n=40){let r=af(`sky:${e}`,4,256,(e,n,r)=>{let i=e.createLinearGradient(0,0,0,r);for(let[e,n]of t)i.addColorStop(e,n);e.fillStyle=i,e.fillRect(0,0,n,r)}),i=new wi(new zo(n,32,16),new fi({map:r,side:1,fog:!1,depthWrite:!1}));return i.renderOrder=-10,i}var wg=-2.7;function Tg(){let e=new z,t=bg(31);e.add(Cg(`beach`,[[0,`#79c6ef`],[.42,`#bfe6ff`],[.51,`#fff1d8`],[1,`#fff1d8`]])),e.add(H(new pa(1.6,40),Hd(16774064),{x:-6,y:9,z:-26}));let n=af(`sand`,128,128,(e,t,n)=>{e.fillStyle=`#f6dfb0`,e.fillRect(0,0,t,n);for(let r=0;r<380;r++)e.fillStyle=Math.random()<.5?`rgba(200,160,100,0.35)`:`rgba(255,255,255,0.6)`,e.fillRect(Math.random()*t,Math.random()*n,1.5,1.5)},[26,26]),r=Sg(new wi(new pa(30,64),q(16777215,{map:n,rough:1})));r.rotation.x=-Math.PI/2,e.add(r);let i=af(`sea`,128,128,(e,t,n)=>{e.fillStyle=`#5fc0dc`,e.fillRect(0,0,t,n),e.strokeStyle=`rgba(255,255,255,0.35)`,e.lineWidth=3;for(let r=0;r<6;r++){let i=(r+.5)*(n/6);e.beginPath();for(let n=0;n<=t;n+=8)e.lineTo(n,i+Math.sin(n/t*Math.PI*4+r)*4);e.stroke()}},[12,10]),a=new wi(new Fo(70,40),new Qo({map:i,roughness:.2,metalness:.1}));a.rotation.x=-Math.PI/2,a.position.set(0,.012,-22.7),a.receiveShadow=!0,e.add(a);let o=new wi(new Fo(70,1.2),new Qo({color:10478572,roughness:.3,transparent:!0,opacity:.85}));o.rotation.x=-Math.PI/2,o.position.set(0,.014,-3.3000000000000003),e.add(o);let s=new wi(Eg(),new fi({color:16777215,transparent:!0,opacity:.85}));s.position.set(0,.018,wg),e.add(s);let c=new z,l=q(13210460,{rough:.9});for(let e=0;e<6;e++)c.add(H(G(.07-e*.004,.08-e*.004,.34,10),l,{x:e*e*.012,y:.17+e*.32}));let u=q(7128170,{rough:.8});for(let e=0;e<7;e++){let t=e/7*Math.PI*2;c.add(H(Id(.06,.6,6,10),u,{x:.3+Math.cos(t)*.35,y:1.98,z:Math.sin(t)*.35,ry:-t,rz:Math.PI/2-.45,sz:.3}))}c.add(H(W(.07,10,8),q(9067060),{x:.32,y:1.88,z:.06}),H(W(.07,10,8),q(9067060),{x:.24,y:1.86,z:-.06})),c.position.set(-1.4,0,-2.35),c.scale.setScalar(.8),e.add(Sg(c,!0));let d=new z;d.add(H(G(.018,.018,1.5,8),Y(16777215,{rough:.4}),{y:.75}));let f=q(16743306,{rough:.7,side:2}),p=q(16775922,{rough:.7,side:2}),m=[[.75,1.32],[.55,1.45],[.28,1.54],[0,1.58]];for(let e=0;e<8;e++)d.add(H(Ld(m,6,e/8*Math.PI*2,Math.PI/4),e%2?p:f));d.rotation.z=.12,d.position.set(1.05,0,-1.55),e.add(Sg(d,!0));let h=new wi(new da(.55,.012,.9),q(16777215,{map:Z(`stripes`,9425919,16775922,[1,4])}));h.position.set(.95,.006,-1.15),h.rotation.y=.5,e.add(Sg(h));let g=new xg,_=15781781;g.add(G(.2,.22,.16,20),_,{x:-1.05,y:.08,z:-1.65}),g.add(G(.12,.14,.14,18),_,{x:-1.05,y:.23,z:-1.65});for(let e=0;e<6;e++){let t=e/6*Math.PI*2;g.add(new da(.04,.04,.04),_,{x:-1.05+Math.cos(t)*.11,y:.32,z:-1.65+Math.sin(t)*.11})}g.add(G(.004,.004,.14,4),9071194,{x:-1.05,y:.37,z:-1.65}),g.add(Fd(.035,.05,3),16743306,{x:-1.03,y:.42,z:-1.65,rz:-Math.PI/2,sz:.2}),g.add(G(.085,.065,.13,18,!0),6273279,{x:-.7,y:.065,z:-.95}),g.add(G(.065,.065,.006,18),6273279,{x:-.7,y:.004,z:-.95}),g.add(K(.08,.006,Math.PI,6,16),16765503,{x:-.7,y:.13,z:-.95,ry:.4}),g.add(G(.008,.008,.26,6),16765503,{x:-.48,y:.05,z:-1.05,rz:1.25,ry:.5}),g.add(new da(.07,.01,.09),16748459,{x:-.35,y:.012,z:-1,ry:.5});let v=[16752491,16748459,16763213];for(let e=0;e<7;e++){let n=(t()-.5)*2.6,r=-.6-t()*1.6;Math.abs(n)<.4&&r>-1||(e%2?g.add(Vd(Bd(.05,.022),.012,.008),v[e%3],{x:n,y:.012,z:r,rx:-Math.PI/2,rz:t()*6}):g.add(W(.04,12,8),16773350,{x:n,y:0,z:r,sy:.5,ry:t()*6}))}e.add(g.mesh(.8,!0));let y=new z,b=Y(16743260,{rough:.45});y.add(H(W(1,18,12),b,{y:.05,sx:.08,sy:.04,sz:.06}));for(let e of[-1,1]){y.add(H(G(.006,.006,.05,5),b,{x:e*.025,y:.1,z:.03}),H(W(.012,8,6),Hd(2825756),{x:e*.025,y:.125,z:.03}),H(W(.028,10,8),b,{x:e*.1,y:.05,z:.05,sz:.7}));for(let t=0;t<3;t++)y.add(H(Id(.006,.05,2,4),b,{x:e*.07,y:.025,z:-.02+t*.025,rz:e*1.1}))}e.add(Sg(y,!0));let x=new z;x.add(H(new da(.9,.18,.3),q(16748395),{y:.05}),H(G(.02,.02,1,6),q(9071194),{y:.6}),H(Fd(.4,.85,3),q(16775922,{side:2}),{x:.18,y:.62,sz:.05})),x.position.set(3.2,0,-12),e.add(x);let S=H(W(.075,12,10),q(9067060),{x:.3,y:1.86,z:.12});S.visible=!1,c.add(S);let C=new vg,w=new vg,T=new vg,E=new vg;return{group:e,taps:[{object:gg(.18,0,.06,0,y),label:`Crab`,react(e,t){C.trigger(e),t.sound(`clap`),t.burst(`sparkles`,y.position.clone().setY(.2),5)}},{object:d,label:`Umbrella`,react(e,t){w.trigger(e),t.sound(`twirl`)}},{object:gg(1,0,.5,0,x),label:`Boat`,react(e,t){T.trigger(e),t.sound(`toot`)}},{object:c,label:`Coconut`,react(e,t){E.trigger(e),t.sound(`boing`)}},{object:gg(.32,-1.05,.2,-1.65,e),label:`Sandcastle`,react(e,t){t.sound(`tada`),t.burst(`stars`,new R(-1.05,.45,-1.6),6)}},{object:a,label:`Splash`,react(e,t,n){t.sound(`splash`),t.burst(`puff`,n.clone().setY(.05),8),t.burst(`bubbles`,n.clone().setY(.1),4)}}],update(e){i.offset.set(e*.01,-e*.03),s.position.z=wg+.07*Math.sin(e*.9),s.material.opacity=.65+.2*Math.sin(e*.9+1);let t=-.85+.3*Math.sin(e*.6),n=C.progress(e,1.3);y.position.set(t,n>=0?Math.abs(Math.sin(n*Math.PI*4))*.08:0,-.75),y.rotation.y=n>=0?n*Math.PI*4:0,y.rotation.z=.06*Math.sin(e*14);let r=w.progress(e,1.5);d.rotation.y=r>=0?(1-(1-r)**3)*Math.PI*4:0;let a=T.progress(e,2),o=a>=0?(1-a)*3:1;x.position.y=.05*o*Math.sin(e*1.2*(a>=0?3:1)),x.rotation.z=.06*o*Math.sin(e*.9*(a>=0?3:1));let c=E.progress(e,3);if(S.visible=c>=0,c>=0){let e=Math.min(1,c/.25),t=1.86-1.79*e*e,n=c>.25&&c<.45?Math.sin((c-.25)/.2*Math.PI)*.25:0;S.position.set(.3+c*.4,t+n,.12+c*.3),S.scale.setScalar(c>.85?(1-c)/.15:1)}},dispose:()=>Ud(e)}}function Eg(){let e=[],t=[];for(let t=0;t<=120;t++){let n=-20+40*t/120,r=.06*Math.sin(n*2.1)+.04*Math.sin(n*5.3);e.push(n,0,r+.08,n,0,r-.08)}for(let e=0;e<120;e++){let n=e*2;t.push(n,n+2,n+1,n+1,n+2,n+3)}let n=new Pr;return n.setAttribute(`position`,new Sr(e,3)),n.setIndex(t),n.computeVertexNormals(),n}function Dg(){let e=new z,t=bg(7),n=af(`wallpaper`,128,128,(e,t,n)=>{e.fillStyle=`#f6dfe6`,e.fillRect(0,0,t,n),e.fillStyle=`#fbeef2`;for(let r=0;r<t;r+=32)e.fillRect(r,0,14,n);e.fillStyle=`#ffd98a`,cf(e,24,30,9),cf(e,88,94,7),e.fillStyle=`#c9b8ef`,e.beginPath(),e.arc(90,26,4,0,Math.PI*2),e.arc(28,96,3.5,0,Math.PI*2),e.fill()},[16,6]),r=Sg(new wi(new Fo(18,7),q(16777215,{map:n,rough:.95})));r.position.set(0,3,-2.3),e.add(r),e.add(Sg(H(new da(18,.9,.06),q(16774374,{rough:.8}),{y:.45,z:-2.26})),Sg(H(new da(18,.06,.1),q(15257528),{y:.92,z:-2.24})),Sg(H(new da(18,.12,.1),q(14268570),{y:.06,z:-2.23})));let i=af(`planks`,256,256,(e,t,n)=>{for(let r=0;r<8;r++){let i=200+Math.round(Math.sin(r*2.3)*10);e.fillStyle=`rgb(${i+30}, ${i-15}, ${i-70})`,e.fillRect(0,r*n/8,t,n/8),e.fillStyle=`rgba(120, 70, 40, 0.25)`,e.fillRect(0,r*n/8,t,2),e.fillRect(r*97%t,r*n/8,2,n/8)}},[4,6]),a=Sg(new wi(new Fo(18,12),q(16777215,{map:i,rough:.7})));a.rotation.x=-Math.PI/2,a.position.z=3.5,e.add(a);let o=af(`rug`,256,256,(e,t,n)=>{let r=[`#ffc9d6`,`#fff3e6`,`#ffd9a8`,`#fff3e6`,`#c9e6ff`,`#fff3e6`,`#ffc9d6`];r.forEach((i,a)=>{e.fillStyle=i,e.beginPath(),e.arc(t/2,n/2,t/2*(1-a/r.length),0,Math.PI*2),e.fill()})}),s=Sg(new wi(new pa(1.15,64),J(16777215,{map:o,sheen:1})));s.rotation.x=-Math.PI/2,s.position.y=.008,e.add(s,Sg(H(K(1.15,.035,Math.PI*2,8,80),J(16763350,{sheen:1}),{y:.01,rx:Math.PI/2})));let c=af(`window-night`,128,160,(e,t,n)=>{let r=e.createLinearGradient(0,0,0,n);r.addColorStop(0,`#3b3f7a`),r.addColorStop(1,`#8a7bc4`),e.fillStyle=r,e.fillRect(0,0,t,n),e.fillStyle=`#fff6c9`,e.beginPath(),e.arc(84,44,20,0,Math.PI*2),e.fill(),e.fillStyle=`#4a4c88`,e.beginPath(),e.arc(94,38,18,0,Math.PI*2),e.fill(),e.fillStyle=`#ffffff`;for(let r=0;r<14;r++)cf(e,r*47%t,10+r*71%(n-20),2+r%3)}),l=Nd(H(new Tp(1.3,1.6,.12,3,.06),q(16775407)),H(new Fo(1.1,1.4),new fi({map:c}),{z:.065}),H(new da(.05,1.4,.03),q(16775407),{z:.08}),H(new da(1.1,.05,.03),q(16775407),{z:.08})),u=J(16757702,{sheen:1});for(let e of[-1,1]){let t=new z;for(let n=0;n<4;n++)t.add(H(G(.06,.1,1.8,12),u,{x:e*(.62+n*.07),z:.12+n%2*.03}));t.add(H(K(.16,.03,Math.PI*2,8,20),q(16773544),{x:e*.72,y:-.15,z:.2,rx:Math.PI/2,sz:.7})),l.add(t)}l.position.set(1.15,1.85,-2.2),e.add(Sg(l));let d=[],f=[16769162,16757702,11789823,13234352,16764831],p=-4.5,m=e=>1.36-.22*Math.abs(Math.sin((e-p)*Math.PI/.8)),h=[];for(let e=p;e<=.30000099999999996;e+=.05)h.push(new R(e,m(e),-2.18));e.add(new Zi(new Pr().setFromPoints(h),new Ui({color:9071194})));let g=0;for(let t=-4.4;t<=.3;t+=.2){let n=f[g++%f.length],r=H(W(.045,12,10),new Qo({color:n,emissive:n,emissiveIntensity:1.2}),{x:t,y:m(t)-.05,z:-2.15,sy:1.3});r.castShadow=!1,d.push(r),e.add(r)}let _=J(16777215,{map:Z(`gingham`,16774118,10934527,[4,3]),sheen:.8}),v=Nd(H(new Tp(1.6,.35,2.2,3,.06),q(14264439),{y:.22}),H(new Tp(1.5,.22,2.1,4,.1),_,{y:.48}),H(new Tp(1.2,.18,.45,4,.08),J(16777215,{sheen:.8}),{y:.65,z:-.75}),H(new Tp(1.7,1,.12,3,.05),q(14264439),{y:.55,z:-1.1}));v.position.set(-2.4,0,-1.3),v.rotation.y=.15,e.add(Sg(v,!0));let y=[16752562,9425919,16769126,10937249],b=[[-.78,.11,-.95,.3],[-.53,.11,-1.05,-.2],[-.66,.33,-1,.1]],x=new z;x.position.set(-.66,0,-1),b.forEach(([e,t,n,r],i)=>x.add(H(new Tp(.22,.22,.22,3,.03),Y(y[i],{rough:.5}),{x:e+.66,y:t,z:n+1,ry:r}))),e.add(Sg(x,!0));let S=Z(`stripes`,16748451,16774118,[1,3]),C=Sg(H(W(.15,24,16),Y(16777215,{map:S,rough:.35}),{x:.72,y:.15,z:-.7,rz:.5}),!0);e.add(C);let w=Nd(H(Ld([[.16,0],[.2,.32],[.22,.34],[0,.34]]),Y(15902594,{rough:.6})));for(let e=0;e<7;e++){let n=e/7*Math.PI*2;w.add(H(W(.12,12,10),q(9424774),{x:Math.cos(n)*.1,y:.5+t()*.15,z:Math.sin(n)*.1,sx:.6,sy:1.3,rz:Math.cos(n)*.5,rx:Math.sin(n)*.5}))}w.position.set(.95,0,-1.9),e.add(Sg(w,!0));let T=Nd(...Array.from({length:5},(e,t)=>{let n=t/5*Math.PI*2;return H(W(.045,10,8),q(16752575),{x:Math.cos(n)*.05,y:Math.sin(n)*.05,sz:.4})}),H(W(.032,10,8),q(16765503),{z:.02}));T.position.set(0,.86,.06),T.scale.setScalar(.001),w.add(T);let E=new ai(new Gr({map:df(`glow`),color:16774857,transparent:!0,opacity:0,depthWrite:!1}));E.scale.set(.45,.06,1),l.add(E);let D=new vg,O=new vg,k=new vg,A=new vg,ee=new vg,j=_g(4.8,.4,.2,-4.2/2,1.25,-2.15,e),te=d.map(e=>e.material.color.getHex()),M=new B;return{group:e,taps:[{object:j,label:`Twinkle lights`,react(e,t){D.trigger(e),t.sound(`chime`)}},{object:C,label:`Ball`,react(e,t){O.trigger(e),t.sound(`boing`)}},{object:x,label:`Blocks`,react(e,t){k.trigger(e),t.sound(`drum`),t.burst(`stars`,new R(-.66,.5,-1),4)}},{object:w,label:`Flower`,react(e,t){A.trigger(e),t.sound(`pop`),t.burst(`sparkles`,new R(.95,.9,-1.8),6)}},{object:l,label:`Shooting star`,react(e,t){ee.trigger(e),t.sound(`twirl`)}}],update(e){let t=D.progress(e,2.5);d.forEach((n,r)=>{let i=n.material;t>=0?(M.setHSL((r*.08+e*1.5)%1,.8,.7),i.color.copy(M),i.emissive.copy(M),i.emissiveIntensity=1.6):(i.color.setHex(te[r]),i.emissive.setHex(te[r]),i.emissiveIntensity=.7+.6*(.5+.5*Math.sin(e*2.2+r*1.7)))});let n=O.progress(e,1.4);C.position.y=.15+(n>=0?Math.abs(Math.sin(n*Math.PI*3))*.4*(1-n):0),n>=0&&(C.rotation.x-=.15);let r=k.progress(e,1.2);x.rotation.z=r>=0?.12*Math.sin(r*Math.PI*7)*(1-r):0;let i=A.progress(e,4);w.rotation.z=i>=0?.1*Math.sin(i*Math.PI*10)*Math.max(0,1-i*3):0,T.scale.setScalar(i>=0?Math.max(.001,Math.min(1,i*6)*Math.min(1,(1-i)*6)):.001);let a=ee.progress(e,.9);E.material.opacity=a>=0?Math.sin(Math.PI*a):0,a>=0&&(E.position.set(-.45+a*.9,.55-a*.6,.1),E.material.rotation=-.6)},dispose:()=>Ud(e)}}var Og=2825756;function kg(){let e=q(16775924,{rough:.8}),t=q(3814456,{rough:.8}),n=q(16757702,{rough:.6}),r=new z;r.add(H(W(1,24,16),e,{y:.48,sx:.24,sy:.22,sz:.38}));for(let[e,n,i,a]of[[.16,.55,.06,.1],[-.17,.5,-.14,.11],[.06,.65,-.2,.09],[-.12,.6,.2,.08]])r.add(H(W(a,14,10),t,{x:e,y:n,z:i,sx:.75}));for(let n of[-.13,.13])for(let i of[-.23,.23])r.add(H(G(.05,.045,.3,12),e,{x:n,y:.17,z:i}),H(G(.05,.05,.05,12),t,{x:n,y:.025,z:i}));let i=U(0,.62,.36);i.add(H(W(1,20,14),e,{y:.02,z:.06,sx:.14,sy:.13,sz:.14}),H(W(1,18,12),n,{y:-.04,z:.17,sx:.12,sy:.08,sz:.07}),H(W(.012,8,6),Hd(9063002),{x:-.04,y:-.03,z:.235}),H(W(.012,8,6),Hd(9063002),{x:.04,y:-.03,z:.235}),H(W(.02,10,8),Hd(Og),{x:-.07,y:.06,z:.17}),H(W(.02,10,8),Hd(Og),{x:.07,y:.06,z:.17}));for(let t of[-1,1])i.add(H(W(1,12,8),e,{x:t*.16,y:.07,z:.03,sx:.07,sy:.035,sz:.04,rz:t*.3}),H(Fd(.02,.06,8),q(16773590),{x:t*.08,y:.14,z:.04,rz:-t*.4}));r.add(i);let a=U(0,.6,-.36);return a.add(H(G(.01,.01,.3,6),e,{y:-.15}),H(W(.035,10,8),t,{y:-.31,sy:1.4})),r.add(a),{group:r,head:i,tail:a}}function Ag(){let e=q(16775922,{rough:1}),t=q(5917266,{rough:.8}),n=new z,r=new z;r.add(H(W(1,20,14),e,{y:.36,sx:.2,sy:.17,sz:.25}));let i=bg(5);for(let t=0;t<12;t++){let n=t/12*Math.PI*2;r.add(H(W(.09+i()*.03,12,10),e,{x:Math.sin(n)*.15,y:.38+Math.cos(n*2)*.06,z:Math.cos(n)*.2}))}r.add(H(W(.1,12,10),e,{y:.5})),n.add(r);for(let e of[-.09,.09])for(let r of[-.13,.13])n.add(H(G(.025,.022,.24,8),t,{x:e,y:.12,z:r}));let a=U(0,.45,.24);a.add(H(W(1,16,12),t,{y:-.02,z:.04,sx:.08,sy:.09,sz:.1}),H(W(.07,12,10),e,{y:.06,z:0}),H(W(.014,8,6),Hd(16777215),{x:-.04,y:0,z:.12}),H(W(.014,8,6),Hd(16777215),{x:.04,y:0,z:.12}),H(W(.008,6,5),Hd(Og),{x:-.04,y:0,z:.132}),H(W(.008,6,5),Hd(Og),{x:.04,y:0,z:.132}));for(let e of[-1,1])a.add(H(W(1,10,8),t,{x:e*.1,y:0,sx:.06,sy:.025,sz:.035,rz:-e*.4}));return n.add(a),{group:n,head:a,fluff:r}}function jg(){let e=q(16757702,{rough:.6}),t=q(16748459,{rough:.5}),n=new z;n.add(H(W(1,22,16),e,{y:.22,sx:.17,sy:.15,sz:.23}));for(let t of[-.09,.09])for(let r of[-.12,.12])n.add(H(G(.035,.03,.1,10),e,{x:t,y:.05,z:r}));let r=U(0,.27,.2);r.add(H(W(.13,20,14),e,{z:.02}),H(G(.055,.06,.05,18),t,{y:-.02,z:.13,rx:Math.PI/2}),H(W(.012,8,6),Hd(9063002),{x:-.02,y:-.02,z:.157}),H(W(.012,8,6),Hd(9063002),{x:.02,y:-.02,z:.157}),H(W(.016,8,6),Hd(Og),{x:-.06,y:.05,z:.11}),H(W(.016,8,6),Hd(Og),{x:.06,y:.05,z:.11}));for(let t of[-1,1])r.add(H(Fd(.05,.08,10),e,{x:t*.08,y:.12,z:0,rz:-t*.5,rx:.4,sz:.4}));n.add(r);let i=U(0,.25,-.22);return i.add(H(K(.025,.008,Math.PI*1.6,6,16),t,{y:.02,z:-.02,ry:Math.PI/2})),n.add(i),{group:n,head:r,tail:i}}function Mg(){let e=q(16774890,{rough:.8}),t=q(16735324,{rough:.5}),n=q(16755021,{rough:.5}),r=new z,i=new z;i.add(H(W(.11,18,14),e,{y:.15,sz:1.2}));for(let[t,n,r]of[[.23,-.11,-.6],[.2,-.13,-.9],[.26,-.09,-.3]])i.add(H(W(1,10,8),e,{y:t,z:n,sx:.025,sy:.06,sz:.035,rx:r}));let a=[];for(let e of[-1,1]){let t=U(e*.1,.17,0);t.add(H(W(1,12,8),q(15918806,{rough:.8}),{y:-.02,z:-.02,sx:.03,sy:.06,sz:.09})),i.add(t),a.push(t)}let o=U(0,.27,.08);o.add(H(W(.065,16,12),e),H(Fd(.02,.05,8),n,{y:-.005,z:.08,rx:Math.PI/2}),H(W(1,8,6),t,{y:-.045,z:.06,sx:.012,sy:.022,sz:.01}),H(W(.012,8,6),Hd(Og),{x:-.035,y:.015,z:.05}),H(W(.012,8,6),Hd(Og),{x:.035,y:.015,z:.05}));for(let e of[-.025,.005,.035])o.add(H(W(.02,8,6),t,{y:.07,z:e}));i.add(o),r.add(i);for(let e of[-.04,.04])r.add(H(G(.007,.007,.06,6),n,{x:e,y:.03}));return{group:r,body:i,head:o,wings:a}}function Ng(){let e=new z,t=bg(23),n=Cg(`farm`,[[0,`#8fcdf5`],[.42,`#cfeaff`],[.53,`#fff1d6`],[1,`#fff1d6`]]);e.add(n);let r=af(`grass`,128,128,(e,t,n)=>{e.fillStyle=`#a8dc8a`,e.fillRect(0,0,t,n);for(let r=0;r<260;r++)e.fillStyle=Math.random()<.5?`#97d17a`:`#b9e69c`,e.fillRect(Math.random()*t,Math.random()*n,2,5)},[30,30]),i=Sg(new wi(new pa(30,64),q(16777215,{map:r,rough:1})));i.rotation.x=-Math.PI/2,e.add(i);let a=new xg,o=[10934668,10146687,11919514];for(let e=0;e<6;e++)a.add(W(1,32,16),o[e%3],{x:-14+e*6+t()*2,y:-1.5,z:-17-t()*4,sx:5+t()*3,sy:3+t(),sz:3});for(let e=0;e<7;e++){let n=-7+e*2.3+t()*.8,r=-9-t()*2.5;a.add(G(.12,.16,1,8),10120010,{x:n,y:.5,z:r}),a.add(W(.75,16,12),[8373354,9424762,7649378][e%3],{x:n,y:1.4,z:r,sy:.9})}e.add(a.mesh(.9,!1)),e.add(H(new pa(1.3,40),Hd(16773544),{x:6,y:8.5,z:-25}));let s=new z;s.position.set(-1.25,0,-5.6),s.rotation.y=.25;let c=new xg,l=15230042,u=16775922;c.add(new da(2.2,1.5,1.6),l,{y:.75});let d=new Ka;d.moveTo(-1.25,0),d.lineTo(1.25,0),d.lineTo(0,.85),d.closePath();let f=new jo(d,{depth:1.8,bevelEnabled:!1});f.translate(0,0,-.9),c.add(f,9062972,{y:1.5});for(let e of[-1.1,1.1])c.add(new da(.08,1.5,.08),u,{x:e,y:.75,z:.8});c.add(new da(.42,.42,.04),u,{y:1.55,z:.82}),c.add(new da(.32,.32,.04),5913134,{y:1.55,z:.84}),c.add(new da(1.02,.08,.06),u,{y:1.04,z:.82}),c.add(new da(.98,1,.02),4861478,{y:.5,z:.79}),s.add(c.mesh(.8,!0));let p=q(l,{rough:.8}),m=q(u,{rough:.7}),h=[];for(let e of[-1,1]){let t=U(e*.5,0,.83),n=new z;n.position.x=-e*.245,n.add(H(new da(.49,1,.05),p,{y:.5}));for(let e of[.95,-.95])n.add(H(new da(.06,1.05,.02),m,{y:.5,z:.03,rz:e}));n.add(H(new da(.49,.06,.02),m,{y:.97,z:.03})),t.add(n),s.add(t),h.push(t)}e.add(Sg(s,!0));let g=new xg,_=15255968;for(let e=-7;e<=7;e+=.55)g.add(new da(.07,.55,.07),_,{x:e,y:.275,z:-3.4});for(let e of[.2,.42])g.add(new da(14.2,.06,.04),_,{y:e,z:-3.36});for(let[e,t,n]of[[1.7,-4.3,.3],[2.35,-4.6,-.2],[2,-4.45,.1]]){let r=e===2?.62:.3;g.add(G(.3,.3,.6,20),15913067,{x:e,y:r,z:t,rz:Math.PI/2,ry:n}),g.add(K(.3,.012,Math.PI*2,4,24),14263361,{x:e,y:r,z:t,ry:n+Math.PI/2})}e.add(g.mesh(.95,!0));let v=kg();v.group.position.set(1.1,0,-2.75),v.group.rotation.y=-.55;let y=Ag();y.group.position.set(-1.15,0,-2.5),y.group.rotation.y=.5;let b=jg();b.group.position.set(1,0,-1.15),b.group.rotation.y=-.75;let x=Mg();x.group.position.set(-.9,0,-.95),x.group.rotation.y=.6;for(let t of[v,y,b,x])e.add(Sg(t.group,!0));let S=new vg,C=new vg,w=new vg,T=new vg,E=new vg,D=[],O=q(16773596,{rough:.5}),k=t=>{if(D.length>=5){let e=D.shift();e.egg.removeFromParent(),e.egg.geometry.dispose()}let n=H(W(.035,14,10),O,{sy:1.3}),r=D.length*1.3+.4;n.position.set(x.group.position.x+Math.cos(r)*.17,.045,x.group.position.z+Math.sin(r)*.12+.05),n.scale.setScalar(.001),e.add(n),D.push({egg:n,born:t})},A=(e,t)=>e.position.clone().setY(t);return{group:e,taps:[{object:v.group,label:`Cow`,react(e,t){S.trigger(e),t.sound(`moo`),t.burst(`hearts`,A(v.group,.95),4)}},{object:y.group,label:`Sheep`,react(e,t){C.trigger(e),t.sound(`baa`),t.burst(`puff`,A(y.group,.45),8)}},{object:b.group,label:`Piggy`,react(e,t){w.trigger(e),t.sound(`oink`),t.burst(`puff`,A(b.group,.08),6),t.burst(`hearts`,A(b.group,.5),2)}},{object:gg(.22,0,.17,0,x.group),label:`Hen`,react(e,t){T.trigger(e),k(e),t.sound(`cluck`),t.burst(`puff`,A(x.group,.2),5)}},{object:s,label:`Barn`,react(e,t,n){E.active(e,2.6)||(E.trigger(e),t.sound(`neigh`),t.burst(`notes`,n,3),t.burst(`stars`,s.position.clone().setY(.6).add(new R(0,0,1)),6))}}],update(e){let t=S.progress(e,1.4),n=t>=0?Math.sin(t*Math.PI*3)*(1-t)*.35:0;v.head.rotation.x=.05*Math.sin(e*1.3)+n,v.head.rotation.y=.15*Math.sin(e*.6),v.tail.rotation.z=(.25+(t>=0?.5*(1-t):0))*Math.sin(e*(t>=0?9:2.2));let r=C.progress(e,1);y.group.position.y=r>=0?Math.abs(Math.sin(r*Math.PI*2))*(1-r)*.18:0,y.fluff.rotation.z=r>=0?Math.sin(r*Math.PI*8)*(1-r)*.12:0,y.head.rotation.x=.06*Math.sin(e*4.5);let i=w.progress(e,1.1);b.group.rotation.y=-.75+(i>=0?(1-(1-i)**3)*Math.PI*2:0),b.group.position.y=i>=0?Math.sin(i*Math.PI)*.12:0,b.tail.rotation.z=.5*Math.sin(e*7),b.head.rotation.x=.05*Math.sin(e*3);let a=T.progress(e,.9),o=Math.max(0,Math.sin(e*1.6))**8;x.body.rotation.x=.5*o,x.group.position.y=a>=0?Math.sin(a*Math.PI)*.15:0;let s=a>=0?.9*Math.abs(Math.sin(a*Math.PI*6)):.05*Math.sin(e*3);x.wings[0].rotation.z=-s,x.wings[1].rotation.z=s;for(let t of D){let n=Math.min(1,(e-t.born)/.4);t.egg.scale.setScalar(Math.max(.001,n+Math.sin(n*Math.PI)*.3))}let c=E.progress(e,2.6),l=c>=0?Math.sin(Math.min(1,c*1.4)*Math.PI):0;h[0].rotation.y=-1.6*l,h[1].rotation.y=1.6*l},dispose:()=>Ud(e)}}function Pg(){let e=new z,t=bg(11);e.add(Cg(`garden`,[[0,`#8fcdf5`],[.45,`#c6e9ff`],[.55,`#fff6e0`],[1,`#fff6e0`]]));let n=af(`grass`,128,128,(e,t,n)=>{e.fillStyle=`#a8dc8a`,e.fillRect(0,0,t,n);for(let r=0;r<260;r++)e.fillStyle=Math.random()<.5?`#97d17a`:`#b9e69c`,e.fillRect(Math.random()*t,Math.random()*n,2,5)},[30,30]),r=Sg(new wi(new pa(30,64),q(16777215,{map:n,rough:1})));r.rotation.x=-Math.PI/2,e.add(r);let i=[10146687,9226356,11066506];for(let n=0;n<6;n++)e.add(H(W(1,32,16),q(i[n%3],{rough:1}),{x:-14+n*6+t()*2,y:-1.5,z:-16-t()*4,sx:5+t()*3,sy:3+t(),sz:3}));e.add(H(new pa(1.4,40),Hd(16773544),{x:7,y:9,z:-25}));let a=new xg,o=16775922;for(let e=-7;e<=7;e+=.34)a.add(new da(.16,.8,.05),o,{x:e,y:.4,z:-2.6}),a.add(Fd(.115,.14,4),o,{x:e,y:.87,z:-2.6,ry:Math.PI/4,sz:.4});a.add(new da(14.5,.08,.04),o,{y:.25,z:-2.64}),a.add(new da(14.5,.08,.04),o,{y:.6,z:-2.64}),e.add(a.mesh(.7,!0));let s=new xg,c=[],l=[8373354,9424762,7649378];for(let e=0;e<9;e++){let n=-7+e*1.75+t()*.4,r=-3-t()*.3;c.push(new R(n,.4,r+.1));for(let e=0;e<5;e++)s.add(W(.32+t()*.15,16,12),l[e%3],{x:n+(e-2)*.22,y:.25+t()*.15,z:r+t()*.2})}e.add(s.mesh(.85,!0));let u=new xg,d=[16752562,16769126,13084415,16777215,16757631,10474495];for(let e=0;e<46;e++){let n=t()*Math.PI*2,r=1+t()*4,i=Math.cos(n)*r*1.6,a=Math.sin(n)*r*.55-.6;if(a>1.2)continue;let o=.12+t()*.14;u.add(G(.008,.01,o,5),7320410,{x:i,y:o/2,z:a});for(let t=0;t<5;t++){let n=t/5*Math.PI*2;u.add(W(.03,8,6),d[e%d.length],{x:i+Math.cos(n)*.03,y:o,z:a+Math.sin(n)*.03,sy:.45})}u.add(W(.02,8,6),16765503,{x:i,y:o+.01,z:a})}e.add(u.mesh(.6,!1));let f=q(16777215,{rough:1,emissive:16777215,glow:.35}),p=[];for(let n=0;n<5;n++){let r=new z;for(let e=0;e<5;e++)r.add(H(W(.6+t()*.4,16,12),f,{x:(e-2)*.6,y:Math.sin(e)*.2,sy:.75}));r.position.set(-12+n*6,5+t()*2.5,-14-t()*5),r.traverse(e=>e.castShadow=!1),e.add(r),p.push(r)}let m=[],h=[16757713,11786751,16773544];for(let t=0;t<3;t++){let n=new Qo({color:h[t],side:2,roughness:.6}),r=new z,i=[];for(let e of[-1,1]){let t=H(new pa(.05,16),n,{x:e*.04,sy:1.3}),a=new z;a.add(t),r.add(a),i.push(t)}r.add(H(Fg(.008,.05),q(5917250),{rx:Math.PI/2})),gg(.2,0,0,0,r),e.add(r),m.push({body:r,wings:i,phase:t*2.1,speed:.35+t*.08,rx:1.4+t*.4,ry:.4,cy:1+t*.25,clock:0,boost:0})}let g=[],_=[16748459,16765503,13084415,9425919,16757631,16777215],v=0,y=(t,n)=>{if(g.length>=12){let e=g.shift();e.flower.removeFromParent(),Ud(e.flower)}let r=.22,i=q(_[v++%_.length],{rough:.6}),a=Nd(H(G(.012,.014,r,6),q(7320410),{y:r/2}),H(W(.035,10,8),q(16765503),{y:r,z:.01}));for(let e=0;e<6;e++){let t=e/6*Math.PI*2;a.add(H(W(.045,10,8),i,{x:Math.cos(t)*.05,y:r+Math.sin(t)*.05,sz:.4}))}a.add(H(W(.04,8,6),q(9424762),{x:.04,y:r*.45,sx:1.2,sy:.4,sz:.6,rz:.5})),a.position.set(n.x,0,n.z),a.scale.setScalar(.001),e.add(a),g.push({flower:a,born:t})};return{group:e,taps:[{object:r,label:`Flower`,react(e,t,n){y(e,n),t.sound(`pop`),t.burst(`sparkles`,n.clone().setY(.25),5)}},...m.map(e=>({object:e.body,label:`Butterfly`,react(t,n){e.boost=6,n.sound(`swish`),n.burst(`sparkles`,e.body.position.clone(),4)}})),...c.map(t=>({object:gg(.55,t.x,t.y,t.z,e),label:`Birdie`,react(e,n){n.sound(`tweet`),n.burst(`notes`,t.clone().setY(.9),2),n.burst(`puff`,t.clone().setY(.6),4)}}))],update(e,t){for(let t of g){let n=Math.min(1,(e-t.born)/.5);t.flower.scale.setScalar(Math.max(.001,1+Math.sin(n*Math.PI*1.5)*(1-n)*.4-(1-n)*(1-n)))}p.forEach((e,t)=>{e.position.x+=.004*(1+t*.2),e.position.x>16&&(e.position.x=-16)});for(let n of m){n.boost*=Math.exp(-t*1.5),n.clock+=t*n.speed*(1+n.boost);let r=n.clock+n.phase;n.body.position.set(Math.sin(r)*n.rx,n.cy+Math.sin(r*2.3)*n.ry,-1+Math.cos(r*.7)*.6),n.body.rotation.y=Math.cos(r)>0?.6:-.6+Math.PI;let i=Math.sin(e*18+n.phase)*1.1;n.wings[0].parent.rotation.y=i,n.wings[1].parent.rotation.y=-i}},dispose:()=>Ud(e)}}function Fg(e,t){return new fa(e,t,4,8)}function Ig(){let e=new z,t=bg(31),n=Cg(`playground`,[[0,`#7fc4f2`],[.42,`#c2e6ff`],[.53,`#eaf7ff`],[1,`#eaf7ff`]]);e.add(n);let r=af(`grass`,128,128,(e,t,n)=>{e.fillStyle=`#a8dc8a`,e.fillRect(0,0,t,n);for(let r=0;r<260;r++)e.fillStyle=Math.random()<.5?`#97d17a`:`#b9e69c`,e.fillRect(Math.random()*t,Math.random()*n,2,5)},[30,30]),i=Sg(new wi(new pa(30,64),q(16777215,{map:r,rough:1})));i.rotation.x=-Math.PI/2,e.add(i);let a=Sg(H(new pa(3.4,64),q(16767431,{rough:1}),{y:.004,rx:-Math.PI/2,sy:.8}));a.castShadow=!1,e.add(a);let o=new xg;for(let e=0;e<9;e++){let n=-8+e*2+t()*.8,r=-6.5-t()*3;o.add(G(.12,.16,1.1,8),10120010,{x:n,y:.55,z:r}),o.add(W(.8,16,12),[8373354,9424762,7649378][e%3],{x:n,y:1.55,z:r,sy:.9})}for(let e=0;e<10;e++)o.add(W(.4+t()*.2,14,10),[9424762,8373354][e%2],{x:-7+e*1.5,y:.2,z:-4.6-t()*.6});e.add(o.mesh(.9,!1));let s=e=>Y(e,{rough:.3}),c=new z;c.position.set(-1.05,0,-2.9),c.rotation.y=.3;let l=s(5941734);for(let e of[-.6,.6])for(let t of[-.35,.35])c.add($f(l,new R(e,0,t),new R(e,1.35,0),.03));c.add(H(G(.035,.035,1.3,12),l,{y:1.35,rz:Math.PI/2}));let u=U(0,1.35,0),d=q(12109014,{rough:.4}),f=s(16748459);for(let e of[-.17,.17])u.add(H(G(.008,.008,.95,6),d,{x:e,y:-.475}));u.add(H(new Tp(.42,.04,.2,2,.015),f,{y:-.96})),c.add(u),e.add(Sg(c,!0));let p=new z;p.position.set(1.05,0,-3),p.rotation.y=-.5;let m=s(16765503),h=Y(8115081,{rough:.25,side:2}),g=.95;for(let e of[-.18,.18])p.add($f(m,new R(e,0,-.55),new R(e,1.2999999999999998,-.3),.025));for(let e=1;e<=4;e++){let t=e/5;p.add(H(G(.015,.015,.36,8),m,{y:1.2999999999999998*t*.78,z:-.55+.25*t*.78,rz:Math.PI/2}))}p.add(H(new Tp(.46,.05,.3,2,.015),s(16748459),{y:g,z:-.25}));for(let e of[-.2,.2])p.add($f(m,new R(e,0,-.12),new R(e,g,-.12),.025));let _=Math.hypot(g,1.15),v=Math.atan2(g,1.15),y=new z;y.position.set(0,.495,.45),y.rotation.x=v,y.add(H(new da(.4,.025,_),h),H(new da(.03,.09,_),h,{x:-.2,y:.04}),H(new da(.03,.09,_),h,{x:.2,y:.04})),p.add(y);let b=H(W(.07,18,14),Y(16739179,{rough:.25}));b.visible=!1,p.add(b),e.add(Sg(p,!0));let x=new z;x.position.set(-.95,0,-1.45),x.rotation.y=.5,x.add(H(Fd(.14,.26,3),s(16757575),{y:.13,ry:Math.PI/2,sz:.6}));let S=U(0,.27,0);S.add(H(new Tp(1.1,.05,.16,2,.02),s(13084415)));for(let e of[-.5,.5])S.add(H(new Tp(.16,.04,.2,2,.015),s(16748459),{x:e*.98,y:.04})),S.add($f(s(5941734),new R(e*.7,.02,0),new R(e*.7,.2,0),.015));x.add(S),e.add(Sg(x,!0));let C=new z;C.position.set(1,0,-1.1),C.rotation.y=-.4;let w=new xg;for(let[e,t,n,r]of[[0,.33,.8,.07],[0,-.33,.8,.07],[.37,0,.07,.6],[-.37,0,.07,.6]])w.add(new da(n,.12,r),5941734,{x:e,y:.06,z:t});w.add(new da(.68,.06,.6),15980964,{y:.03}),w.add(Fd(.14,.15,16),15255690,{x:-.12,y:.13,z:-.05}),w.add(G(.05,.05,.08,12),15255690,{x:-.12,y:.24,z:-.05}),w.add(G(.06,.045,.09,16),16748459,{x:.18,y:.1,z:.1}),C.add(w.mesh(.85,!0));let T=U(-.12,.28,-.05);T.add(H(G(.004,.004,.14,4),q(9071194),{y:.07})),T.add(H(new Fo(.07,.045),q(16735324,{side:2}),{x:.035,y:.12})),C.add(T),e.add(Sg(C,!0));let E=new vg,D=new vg,O=new vg,k=new vg,A=(e,t=0,n=0,r=0)=>e.localToWorld(new R(t,n,r)),ee=[{object:c,label:`Swing`,react(e,t){E.trigger(e),t.sound(`squeak`),t.burst(`sparkles`,A(u,0,-.95,0),5)}},{object:p,label:`Slide`,react(e,t){D.active(e,1.6)||(D.trigger(e),t.sound(`whee`),t.burst(`stars`,A(p,0,1.15,-.2),5))}},{object:x,label:`Seesaw`,react(e,t){O.trigger(e),t.sound(`boing`),t.burst(`sparkles`,A(x,0,.4,0),5)}},{object:_g(.85,.35,.7,0,.15,0,C),label:`Sandbox`,react(e,t){k.trigger(e),t.sound(`swish`),t.burst(`puff`,A(C,0,.12,0),8)}}],j=new R(0,1.05,-.2);return{group:e,taps:ee,update(e){let t=E.progress(e,4);u.rotation.x=.06*Math.sin(e*1.2)+(t>=0?.75*Math.sin(t*Math.PI*7)*(1-t):0);let n=D.progress(e,1.6);if(b.visible=n>=0,n>=0){if(n<.15)b.position.copy(j).setY(j.y+.04);else if(n<.7){let e=(n-.15)/.55,t=e*e*_;b.position.set(0,.585+(_/2-t)*Math.sin(v),.45-(_/2-t)*Math.cos(v))}else{let e=(n-.7)/.3;b.position.set(0,.07+Math.abs(Math.sin(e*Math.PI*2))*(1-e)*.25,.45+Math.cos(v)*_*.5+e*.5)}b.rotation.x=n*25}let r=O.progress(e,2.4);S.rotation.z=.04*Math.sin(e*.9)+(r>=0?.28*Math.sin(r*Math.PI*4)*(1-r*.6):0);let i=k.progress(e,1.5);T.rotation.y=.3*Math.sin(e*(i>=0?14:3))},dispose:()=>Ud(e)}}function Lg(){let t=new z,n=bg(53),r=Cg(`sea`,[[0,`#8be0ec`],[.35,`#45b6cc`],[.52,`#2a90aa`],[1,`#1f7a92`]]);t.add(r);let i=af(`sea-sand`,128,128,(e,t,n)=>{e.fillStyle=`#efd9a8`,e.fillRect(0,0,t,n);for(let r=0;r<300;r++)e.fillStyle=Math.random()<.5?`rgba(190,150,90,0.3)`:`rgba(255,255,255,0.5)`,e.fillRect(Math.random()*t,Math.random()*n,1.5,1.5)},[24,24]),a=Sg(new wi(new pa(30,64),q(16777215,{map:i,rough:1})));a.rotation.x=-Math.PI/2,t.add(a);let o=af(`caustics`,256,256,(e,t,n)=>{e.strokeStyle=`rgba(255,255,255,0.9)`,e.lineWidth=3;for(let r=0;r<40;r++){let i=Math.random()*t,a=Math.random()*n,o=14+Math.random()*26;e.beginPath();for(let t=0;t<=7;t++){let n=t/7*Math.PI*2,s=o*(.75+.25*Math.sin(n*3+r)),c=i+Math.cos(n)*s,l=a+Math.sin(n)*s;t===0?e.moveTo(c,l):e.lineTo(c,l)}e.stroke()}}).clone();o.wrapS=o.wrapT=e,o.repeat.set(6,6),o.needsUpdate=!0;let s=new wi(new pa(12,48),new fi({map:o,color:13039359,transparent:!0,opacity:.18,blending:2,depthWrite:!1}));s.rotation.x=-Math.PI/2,s.position.y=.006,t.add(s);let c=af(`light-shaft`,16,128,(e,t,n)=>{let r=e.createLinearGradient(0,0,0,n);r.addColorStop(0,`rgba(255,255,255,0.8)`),r.addColorStop(1,`rgba(255,255,255,0)`),e.fillStyle=r,e.fillRect(0,0,t,n)}),l=[];for(let e=0;e<4;e++){let n=new wi(new Fo(.9,7),new fi({map:c,color:14679039,transparent:!0,opacity:.18,blending:2,depthWrite:!1,side:2,fog:!1}));n.position.set(-3+e*2.1,3.2,-3.5-e%2*1.5),n.rotation.z=.35,t.add(n),l.push(n)}let u=new xg,d=(e,t,n,r)=>{u.add(Id(.035*r,.25*r,4,8),n,{x:e,y:.14*r,z:t});for(let[i,a]of[[-.6,.18],[.5,.22],[.1,.3],[-.2,.26]])u.add(Id(.028*r,.16*r,4,8),n,{x:e+Math.sin(i)*.08*r,y:a*r,z:t+Math.cos(i*3)*.04*r,rz:-i*.9})};d(-1,-1.25,16748459,1.3),d(1.15,-1.7,16753515,1.5),d(-1.6,-2.4,13084415,1.6);for(let[e,t,n,r]of[[.75,-1.1,.14,11902207],[-.55,-1.9,.12,16765503],[1.7,-2.6,.2,16748459]]){u.add(W(n,18,12),r,{x:e,y:n*.6,z:t,sy:.75});for(let i=0;i<6;i++){let a=i/6*Math.PI*2;u.add(W(n*.35,10,8),r,{x:e+Math.cos(a)*n*.7,y:n*.75,z:t+Math.sin(a)*n*.7})}}for(let e=0;e<4;e++)u.add(G(.035,.03,.18+e*.05,10,!0),8378032,{x:.45+e*.06,y:.1+e*.025,z:-2.1+e%2*.05});for(let e=0;e<8;e++){let t=(n()-.5)*2.8,r=-.6-n()*1.8;Math.abs(t)<.45&&r>-1.1||(e%2?u.add(Vd(Bd(.05,.022),.012,.008),16752491,{x:t,y:.012,z:r,rx:-Math.PI/2,rz:n()*6}):u.add(W(.035,12,8),16773350,{x:t,y:0,z:r,sy:.5}))}t.add(u.mesh(.75,!0));let f=new z;f.position.set(-.62,0,-1.75),f.rotation.y=.4;let p=q(12023882,{rough:.75}),m=Y(16765503,{rough:.3});f.add(H(new Tp(.34,.2,.22,2,.02),p,{y:.1})),f.add(H(W(.12,16,10),m,{y:.2,sy:.35})),f.add(H(new da(.05,.08,.02),m,{y:.17,z:.12}));let h=U(0,.2,-.11);h.add(H(G(.11,.11,.34,16,!1),q(13208149,{rough:.75}),{z:.11,rz:Math.PI/2})),f.add(h),t.add(Sg(f,!0));let g=q(6274938,{rough:.8}),_=[];for(let[e,n,r]of[[-1.3,-1.6,6],[-.85,-2.1,5],[1.4,-1.3,5],[.95,-2.3,7],[-2.2,-2.8,7],[2.3,-2.9,6]]){let i=[],a=t;for(let t=0;t<r;t++){let r=U(t===0?e:0,t===0?0:.17,t===0?n:0);r.add(H(Id(.035,.12,4,8),g,{y:.085,sz:.35})),a.add(r),i.push(r),a=r}_.push(i)}let v=[16757575,16748459,9425919,16769126].map((e,n)=>{let r=new z,i=Y(e,{rough:.4});r.add(H(W(1,18,12),i,{sx:.12,sy:.08,sz:.05}));let a=U(-.11,0,0);a.add(H(Fd(.06,.09,4),i,{x:-.04,rz:Math.PI/2,sz:.25})),r.add(a);for(let e of[-1,1])r.add(H(W(.012,8,6),Hd(2825756),{x:.07,y:.02,z:e*.04}));return r.add(H(Fd(.04,.06,4),i,{y:.07,rz:-.4,sz:.2})),r.traverse(e=>e.castShadow=!1),t.add(r),gg(.2,0,0,0,r),{f:r,tail:a,dart:new vg,extra:0,phase:n*1.7,rx:1.6+n*.4,rz:.5+n%2*.4,cy:.7+n*.3,speed:.35+n*.07,cz:-2-n%3*.6}}),y=new Float32Array(270),b=new Float32Array(90);for(let e=0;e<90;e++)y[e*3]=(n()-.5)*8,y[e*3+1]=n()*5,y[e*3+2]=-1-n()*5,b[e]=.25+n()*.35;let x=new Pr().setAttribute(`position`,new yr(y,3)),S=new ia(x,new $i({color:16777215,size:.12,map:df(`bubble`),transparent:!0,depthWrite:!1}));S.frustumCulled=!1,t.add(S);let C=new vg,w=_.map(()=>new vg),T=[[-1,.3,-1.25],[1.15,.35,-1.7],[-1.6,.4,-2.4],[.75,.1,-1.1],[-.55,.1,-1.9],[1.7,.15,-2.6]];return{group:t,taps:[...v.map(e=>({object:e.f,label:`Fish`,react(t,n){e.dart.trigger(t),n.sound(`bubble`),n.burst(`bubbles`,e.f.position.clone(),8)}})),{object:f,label:`Treasure`,react(e,t){C.active(e,2.6)||(C.trigger(e),t.sound(`tada`),t.burst(`sparkles`,f.position.clone().setY(.35),10),t.burst(`stars`,f.position.clone().setY(.3),4))}},...T.map(([e,n,r])=>({object:gg(.25,e,n,r,t),label:`Coral`,react(t,i){i.sound(`bubble`),i.burst(`bubbles`,new R(e,n+.2,r),9)}})),..._.map((e,n)=>({object:gg(.22,e[0].position.x,e.length*.085,e[0].position.z,t),label:`Seaweed`,react(e,t){w[n].trigger(e),t.sound(`swish`)}})),{object:a,label:`Sand`,react(e,t,n){t.sound(`swish`),t.burst(`puff`,n.clone().setY(.05),6)}}],update(e,t){o.offset.set(e*.02,Math.sin(e*.3)*.05+e*.01),l.forEach((t,n)=>t.material.opacity=.14+.08*Math.sin(e*.7+n*1.3)),_.forEach((t,n)=>t.forEach((t,r)=>{let i=w[n].progress(e,1.6);t.rotation.z=i>=0?(.16+.35*(1-i))*Math.sin(e*7+n+r*.9):.16*Math.sin(e*1.2+n+r*.5),t.rotation.x=.08*Math.sin(e*.9+n*2+r*.4)}));let n=C.progress(e,2.6);h.rotation.x=n>=0?-1.15*Math.min(1,n/.15,(1-n)/.25):0;for(let n of v){let r=n.dart.progress(e,1.4);r>=0&&(n.extra+=t*4*(1-r));let i=e*n.speed+n.phase+n.extra,a=Math.sin(i)*n.rx,o=n.cz+Math.cos(i)*n.rz;n.f.position.set(a,n.cy+.08*Math.sin(i*2.2),o),n.f.rotation.y=Math.atan2(Math.sin(i)*n.rz,Math.cos(i)*n.rx),n.tail.rotation.y=.5*Math.sin(e*(r>=0?24:9)+n.phase)}for(let n=0;n<90;n++){let r=y[n*3+1]+b[n]*t;r>5&&(r-=5),y[n*3+1]=r,y[n*3]+=Math.sin(e*2+n)*.05*t}x.getAttribute(`position`).needsUpdate=!0},dispose:()=>{Ud(t),o.dispose()}}}function Rg(){let e=new z,t=bg(23);e.add(Cg(`snow`,[[0,`#26305e`],[.35,`#4a4f8f`],[.5,`#c79ac9`],[.56,`#f3c9d6`],[1,`#f3c9d6`]]));let n=[];for(let e=0;e<160;e++){let e=t()*Math.PI*2,r=.15+t()*1.2;n.push(Math.cos(e)*Math.cos(r)*35,Math.sin(r)*35,Math.sin(e)*Math.cos(r)*35-5)}let r=new ia(new Pr().setAttribute(`position`,new Sr(n,3)),new $i({color:16777215,size:.35,map:df(`glow`),transparent:!0,depthWrite:!1,fog:!1}));e.add(r),e.add(H(new pa(1.2,40),Hd(16774870),{x:-8,y:10,z:-26}));let i=q(16777215,{map:af(`snow-ground`,128,128,(e,t,n)=>{e.fillStyle=`#f4f7ff`,e.fillRect(0,0,t,n);for(let r=0;r<200;r++)e.fillStyle=Math.random()<.5?`rgba(200,210,240,0.35)`:`rgba(255,255,255,0.9)`,e.beginPath(),e.arc(Math.random()*t,Math.random()*n,1+Math.random()*2,0,Math.PI*2),e.fill()},[24,24]),rough:.9}),a=Sg(new wi(new pa(30,64),i));a.rotation.x=-Math.PI/2,e.add(a);for(let n=0;n<7;n++)e.add(Sg(H(W(1,24,12),i,{x:-9+n*3+t(),y:-.3,z:-6-t()*6,sx:2+t()*2,sy:.9+t()*.6,sz:1.5})));let o=q(4160094,{rough:.9}),s=q(16777215,{rough:.8}),c=q(8017472),l=[],u=(t,n,r)=>{let i=Nd(H(G(.08,.1,.4,8),c,{y:.2}));for(let e=0;e<3;e++){let t=.45+e*.42,n=.7-e*.18;i.add(H(Fd(n,.75,10),o,{y:t}),H(Fd(n*.62,.32,10),s,{y:t+.24}))}i.position.set(t,0,n),i.scale.setScalar(r),e.add(Sg(i,!0)),l.push(i)};[[-2.4,-3.6,1.1],[-3.9,-4.8,1.4],[2.6,-3.9,1.2],[4.2,-5.2,1.5],[-6.2,-6.8,1.9],[6.6,-7.2,2],[-1,-7,1.3],[-.2,-9.5,1.6]].forEach(([e,t,n])=>u(e,t,n));let d=Nd(H(new Tp(1.4,.9,1,2,.04),q(12023898),{y:.45}),H(Fd(1.05,.6,4),s,{y:1.2,ry:Math.PI/4,sz:.75}),H(new da(.16,.4,.16),q(10116936),{x:.4,y:1.3}));for(let e of[-.35,.35])d.add(H(new Fo(.26,.26),Hd(16765562),{x:e,y:.5,z:.505}));d.add(H(new Fo(.24,.42),Hd(9067076),{y:.21,z:.505})),d.position.set(-1.9,0,-8.5),d.rotation.y=.35,e.add(Sg(d,!0));let f=Hd(2829107),p=Nd(H(W(.32,24,16),i,{y:.28}),H(W(.23,24,16),i,{y:.7}),H(W(.17,24,16),i,{y:1.02}),H(Fd(.035,.16,10),q(16747069),{y:1.02,z:.22,rx:Math.PI/2}),H(W(.022,8,6),f,{x:-.06,y:1.07,z:.15}),H(W(.022,8,6),f,{x:.06,y:1.07,z:.15}),H(K(.17,.045,Math.PI*2,10,24),J(16743291,{sheen:1}),{y:.87,rx:Math.PI/2}),H(G(.012,.012,.4,5),c,{x:-.3,y:.78,rz:1})),m=H(G(.012,.012,.4,5),c,{x:.3,y:.82,rz:-1.1});p.add(m),p.position.set(-.8,0,-1.35),p.rotation.y=.45,p.scale.setScalar(.8),e.add(Sg(p,!0));let h=q(3880272,{rough:.5}),g=Nd(H(G(.04,.05,1.6,10),h,{y:.8}),H(new Tp(.24,.3,.24,2,.03),new Qo({color:16767370,emissive:16761963,emissiveIntensity:1.4}),{y:1.75}),H(Fd(.2,.14,4),h,{y:1.97,ry:Math.PI/4})),_=new ai(new Gr({map:df(`glow`),color:16761963,transparent:!0,opacity:.55,depthWrite:!1}));_.position.y=1.75,_.scale.setScalar(1.3),g.add(_);let v=new Rs(16758887,3,5,1.5);v.position.y=1.7,g.add(v),g.position.set(.85,0,-1.25),e.add(Sg(g,!0)),_.castShadow=!1;let y=new Float32Array(1500),b=new Float32Array(500);for(let e=0;e<500;e++)y[e*3]=(t()-.5)*12,y[e*3+1]=t()*5,y[e*3+2]=-5+t()*7,b[e]=.25+t()*.35;let x=new Pr().setAttribute(`position`,new yr(y,3)),S=new ia(x,new $i({color:16777215,size:.09,map:df(`snow`),transparent:!0,depthWrite:!1}));S.frustumCulled=!1,e.add(S);let C=new vg,w=new vg,T=new vg,E=l.map(()=>new vg),D=null,O=0,k=new R;return{group:e,taps:[{object:p,label:`Snowman`,react(e,t){C.trigger(e),t.sound(`boing`),t.burst(`sparkles`,new R(-.8,1,-1.2),5)}},{object:g,label:`Lantern`,react(e,t){w.trigger(e),t.sound(`chime`),t.burst(`sparkles`,new R(.85,1.75,-1.15),6)}},{object:d,label:`Cabin`,react(e,t){T.trigger(e),D=t,O=4,t.sound(`pop`)}},...l.map((e,t)=>({object:e,label:`Tree`,react(n,r){E[t].trigger(n),r.sound(`swish`);let i=e.position.clone().setY(1.6*e.scale.y);r.burst(`puff`,i,8)}})),{object:a,label:`Snow`,react(e,t,n){t.sound(`swish`),t.burst(`puff`,n.clone().setY(.05),7)}}],update(e,t){let n=C.progress(e,1.6);m.rotation.z=n>=0?-1.6+.5*Math.sin(n*Math.PI*8):-1.1,p.position.y=n>=0?Math.abs(Math.sin(n*Math.PI*2))*.12*(1-n):0;let r=w.progress(e,1.8),i=r>=0?Math.sin(Math.PI*r):0;v.intensity=3+6*i,_.scale.setScalar(1.3+1.2*i),l.forEach((t,n)=>{let r=E[n].progress(e,1);t.rotation.z=r>=0?.06*Math.sin(r*Math.PI*8)*(1-r):0});let a=T.progress(e,2);a>=0&&D&&O>0&&a>(4-O)*.2&&(O--,d.localToWorld(k.set(.4,1.55,0)),D.burst(`puff`,k,3));for(let n=0;n<500;n++){let r=y[n*3+1]-b[n]*t;r<0&&(r+=5),y[n*3+1]=r,y[n*3]+=Math.sin(e*.8+n)*.08*t}x.getAttribute(`position`).needsUpdate=!0,_.material.opacity=.5+.08*Math.sin(e*3)+.3*i},dispose:()=>Ud(e)}}function zg(){let e=new z,t=bg(47),n=Cg(`space`,[[0,`#17123a`],[.38,`#2c2564`],[.5,`#4a3a86`],[1,`#2a2155`]]);e.add(n);let r=(n,r)=>{let i=[];for(let e=0;e<n;e++){let e=t()*Math.PI*2,n=.08+t()*1.35;i.push(Math.cos(e)*Math.cos(n)*34,Math.sin(n)*34,Math.sin(e)*Math.cos(n)*34-4)}let a=new ia(new Pr().setAttribute(`position`,new Sr(i,3)),new $i({color:16777215,size:r,map:df(`glow`),transparent:!0,depthWrite:!1,fog:!1}));return e.add(a),a.material},i=r(220,.4),a=r(140,.6),o=af(`moon-ground`,256,256,(e,t,n)=>{e.fillStyle=`#bdb6dc`,e.fillRect(0,0,t,n);for(let r=0;r<26;r++){let r=Math.random()*t,i=Math.random()*n,a=5+Math.random()*18;e.fillStyle=`rgba(120,108,170,0.35)`,e.beginPath(),e.arc(r,i,a,0,Math.PI*2),e.fill(),e.strokeStyle=`rgba(255,255,255,0.35)`,e.lineWidth=2,e.beginPath(),e.arc(r-1,i-1,a,Math.PI*.9,Math.PI*1.9),e.stroke()}},[10,10]),s=Sg(new wi(new pa(30,64),q(16777215,{map:o,rough:1})));s.rotation.x=-Math.PI/2,e.add(s);let c=new xg;for(let[e,t,n]of[[-1.1,-1.3,.35],[1.3,-2,.45],[-.4,-2.6,.3]])c.add(K(n,n*.18,Math.PI*2,8,28),11117007,{x:e,y:0,z:t,rx:Math.PI/2,sz:.5});for(let e=0;e<9;e++){let e=(t()-.5)*3,n=-.7-t()*2;Math.abs(e)<.45&&n>-1.1||c.add(W(.04+t()*.06,10,8),10129860,{x:e,y:.01,z:n,sy:.6})}e.add(c.mesh(.95,!0));let l=new z;l.add(H(W(1.6,40,28),q(16762024,{rough:.9}))),l.add(H(W(1.62,40,28),q(16755082,{rough:.9,opacity:.5}),{sy:.25}));let u=H(new Io(2.1,2.9,64),q(16773577,{rough:.8,side:2,opacity:.85}),{rx:Math.PI/2});l.add(u),l.rotation.set(.35,0,.3),l.position.set(-2.3,1.35,-10),l.scale.setScalar(.7),l.traverse(e=>e.castShadow=!1),e.add(l);let d=H(W(.8,32,20),q(11069135,{rough:.9}),{x:2.3,y:1.7,z:-11}),f=1.3,p=H(W(.38,24,16),q(16757713,{rough:.9}),{x:1.4,y:f,z:-12});d.castShadow=p.castShadow=!1,e.add(d,p);let m=new z,h=Y(16448255,{rough:.3}),g=Y(16739194,{rough:.3});m.add(H(Ld([[0,0],[.13,.05],[.16,.25],[.14,.45],[0,.5]]),h,{y:.18}),H(Fd(.125,.2,24),g,{y:.74}),H(K(.06,.014,Math.PI*2,8,24),g,{y:.47,z:.145}),H(new pa(.055,20),new Qo({color:10474495,emissive:7321855,emissiveIntensity:.6}),{y:.47,z:.15}));for(let e=0;e<3;e++){let t=e/3*Math.PI*2;m.add(H(Fd(.09,.18,3),g,{x:Math.sin(t)*.14,y:.24,z:Math.cos(t)*.14,ry:t,sz:.15}))}let _=H(Fd(.08,.22,16),new fi({color:16757575,transparent:!0,opacity:.9}),{y:.08,rx:Math.PI});_.castShadow=!1,m.add(_),m.add(H(G(.07,.09,.05,16),q(9076920),{y:.19})),m.position.set(.85,.1,-1.7),m.rotation.z=-.1,e.add(Sg(m,!0));let v=new ai(new Gr({map:df(`glow`),color:16774857,transparent:!0,opacity:0,depthWrite:!1,fog:!1}));v.scale.set(1.6,.12,1),e.add(v);let y=new R,b=new R,x=2,S=1.1,C=new vg,w=new vg,T=new vg,E=new vg,D=[{object:m,label:`Blast off`,react(e,t){C.active(e,3.2)||(C.trigger(e),t.sound(`blastoff`),t.burst(`puff`,m.position.clone().setY(.1),8))}},{object:l,label:`Planet`,react(e,t,n){w.trigger(e),t.sound(`twirl`),t.burst(`sparkles`,n,8)}},{object:d,label:`Planet`,react(e,t,n){T.trigger(e),t.sound(`boing`),t.burst(`stars`,n,5)}},{object:p,label:`Planet`,react(e,t,n){E.trigger(e),t.sound(`pop`),t.burst(`stars`,n,5)}},{object:n,label:`Shooting star`,react(e,t,n){let r=n.clone().setLength(13);r.y=Math.max(r.y,2.2),y.copy(r).add(new R(-3,.8,0)),b.copy(r).add(new R(3,-.8,0)),x=e,t.sound(`chime`)}},{object:s,label:`Moon dust`,react(e,t,n){t.sound(`swish`),t.burst(`puff`,n.clone().setY(.05),7)}}],O=(e,t)=>{let n=e.progress(t,.9);return n>=0?Math.abs(Math.sin(n*Math.PI*2))*(1-n)*.6:0};return{group:e,taps:D,update(e){i.opacity=.65+.35*Math.sin(e*1.3),a.opacity=.65+.35*Math.sin(e*1.7+2);let t=w.progress(e,2.2);l.rotation.y=e*.05+(t>=0?(1-(1-t)**3)*Math.PI*4:0),d.position.y=1.7+O(T,e),p.position.y=f+O(E,e);let n=C.progress(e,3.2),r=0;n>=0&&(r=n<.45?7*(n/.45)**2:n<.55?7:7*(1-(n-.55)/.45)**2),m.position.y=.12+.06*Math.sin(e*1.6)+r,m.rotation.z=-.1+(r>0?.03:.04)*Math.sin(e*(r>0?9:1.1)),_.scale.set(1,(.8+.3*Math.abs(Math.sin(e*18)))*(r>.01?2.4:1),1),e>x+S+3&&(x=e,y.set(-6+Math.random()*6,3.2+Math.random()*1.2,-12),b.copy(y).add(new R(6,-1.6,0)));let o=(e-x)/S,s=v.material;o>=0&&o<=1?(v.position.lerpVectors(y,b,o),s.rotation=Math.atan2(b.y-y.y,b.x-y.x),s.opacity=Math.sin(Math.PI*o)):s.opacity=0},dispose:()=>Ud(e)}}var Bg=-2.3,Vg={x:0,z:-1.35,rx:1.15,rz:.45};function Hg(){let e=new z,t=af(`toyshop-wall`,128,128,(e,t,n)=>{e.fillStyle=`#d9f0e6`,e.fillRect(0,0,t,n),e.fillStyle=`#c4e6d8`;for(let r=0;r<t;r+=32)e.fillRect(r,0,16,n);e.fillStyle=`#fff6ee`;for(let[t,n]of[[24,30],[88,94]])e.beginPath(),e.arc(t,n,5,0,Math.PI*2),e.fill()},[16,6]),n=Sg(new wi(new Fo(18,7),q(16777215,{map:t,rough:.95})));n.position.set(0,3,Bg),e.add(n);let r=af(`toyshop-floor`,64,64,(e,t,n)=>{e.fillStyle=`#fff3e3`,e.fillRect(0,0,t,n),e.fillStyle=`#ffd9c4`,e.fillRect(0,0,t/2,n/2),e.fillRect(t/2,n/2,t/2,n/2)},[24,16]),i=Sg(new wi(new Fo(18,12),q(16777215,{map:r,rough:.6})));i.rotation.x=-Math.PI/2,i.position.z=3.5,e.add(i);let a=new xg,o=14264439,s=(e,t)=>{let n=.32,r=-2.13;for(let i of[e-t/2,e+t/2])a.add(new da(.06,1.9,n),o,{x:i,y:.95,z:r});for(let i of[.05,.65,1.25,1.85])a.add(new da(t,.05,n),o,{x:e,y:i,z:r});let i=[16752562,9425919,16769126,10937249,13084415,16757631],s=0;for(let n of[.08,.68,1.28])for(let o=0;o<4;o++){let c=e-t/2+.2+o*((t-.4)/3),l=i[s++%i.length];switch((s+o)%4){case 0:a.add(new Tp(.14,.14,.14,2,.02),l,{x:c,y:n+.07,z:r,ry:.3}),a.add(new Tp(.11,.11,.11,2,.02),i[(s+2)%6],{x:c+.02,y:n+.2,z:r,ry:-.2});break;case 1:a.add(W(.1,16,12),l,{x:c,y:n+.1,z:r});break;case 2:a.add(W(.08,14,10),l,{x:c,y:n+.08,z:r}),a.add(W(.065,14,10),l,{x:c,y:n+.2,z:r}),a.add(W(.025,8,6),l,{x:c-.045,y:n+.26,z:r}),a.add(W(.025,8,6),l,{x:c+.045,y:n+.26,z:r});break;default:a.add(G(.08,.08,.12,16),l,{x:c,y:n+.06,z:r}),a.add(G(.083,.083,.02,16),16774894,{x:c,y:n+.125,z:r})}}};s(-1.55,1.1),s(1.55,1.1),a.add(K(1,.035,Math.PI*2,6,64),13208922,{x:Vg.x,y:.012,z:Vg.z,rx:Math.PI/2,sx:Vg.rx,sy:Vg.rz,sz:.3}),e.add(a.mesh(.8,!0));let c=new z,l=Y(16774894,{rough:.5}),u=Y(16752562,{rough:.5});c.add(H(K(.42,.025,Math.PI*.6,8,24),q(14264439),{y:.43,rz:Math.PI*1.2,sz:1}),H(Id(.1,.28,8,14),l,{y:.46,rz:Math.PI/2}),H(Id(.065,.16,8,12),l,{x:.2,y:.6,rz:-.6}),H(Id(.05,.08,6,10),l,{x:.3,y:.66,rz:Math.PI/2-.3}),H(W(.012,8,6),q(2825756),{x:.27,y:.72,z:.05}),H(Fd(.07,.25,8),u,{x:-.25,y:.45,rz:1.9,sz:.4}));for(let[e,t]of[[-.13,-.06],[-.13,.06],[.13,-.06],[.13,.06]])c.add(H(G(.02,.02,.22,8),q(14264439),{x:e,y:.28,z:t}));for(let e=0;e<4;e++)c.add(H(W(.035,10,8),u,{x:.12+e*.03,y:.66+e*.02,z:0}));c.position.set(-.95,0,-1),c.rotation.y=.5,e.add(Sg(c,!0));let d=[16752562,16769126,9425919,10937249,13084415],f=[],p=-2.0999999999999996,m=e=>1.32-.25*Math.cos(e*Math.PI/2),h=[];for(let e=-1;e<=1+1e-6;e+=.05)h.push(new R(e,m(e),-2.1099999999999994));e.add(new Zi(new Pr().setFromPoints(h),new Ui({color:9071194})));let g=0;for(let t=-.9;t<=.900001;t+=.2){let n=H(Fd(.1,.2,3),q(d[g++%d.length],{side:2}),{x:t,y:m(t)-.1,z:p,rz:Math.PI,sz:.12});n.castShadow=!1,f.push(n),e.add(n)}let _=[],v=[],y=1.98;for(let t of[-.62,.62]){let n=new z;n.add(H(G(.006,.006,y,4),q(7032639),{y:y/2}),H(Fd(.18,.16,24),q(16765562,{side:2,rough:.6}),{y:-.02}),H(W(.05,12,8),new Qo({color:16773577,emissive:16765562,emissiveIntensity:1.5}),{y:-.09}));let r=new ai(new Gr({map:df(`glow`),color:16761963,transparent:!0,opacity:.45,depthWrite:!1}));r.position.y=-.1,r.scale.setScalar(.8),r.raycast=()=>{},n.add(r),gg(.24,0,-.05,0,n),_.push(r);let i=U(t,3.4,-1);n.position.y=-1.98,n.traverse(e=>e.castShadow=!1),i.add(n),e.add(i),v.push(i)}let b=[16743306,9425919,16769126],x=b.map((t,n)=>{let r=new z,i=Y(t,{rough:.4}),a=Y(7032639,{rough:.5});n===0?r.add(H(G(.06,.06,.18,16),i,{y:.1,rz:Math.PI/2}),H(new Tp(.1,.13,.12,2,.02),i,{x:-.1,y:.12}),H(G(.025,.02,.08,10),a,{x:.06,y:.19})):(r.add(H(new Tp(.2,.09,.12,2,.02),i,{y:.08})),r.add(H(W(.04,10,8),Y(b[(n+1)%3]),{y:.15})));for(let e of[-.06,.06])for(let t of[-.065,.065])r.add(H(G(.028,.028,.015,12),a,{x:e,y:.03,z:t,rx:Math.PI/2}));return e.add(Sg(r,!0)),r}),S=new vg,C=new vg,w=new vg,T=v.map(()=>new vg),E=0,D=(e,t)=>{S.trigger(e),t.sound(`toot`);let n=x[0].position;t.burst(`puff`,new R(n.x,.3,n.z),5)},O=(e,t,n)=>{t.sound(`pop`),t.burst(`stars`,n,5),t.burst(`notes`,n,3)};return{group:e,taps:[...x.map(e=>({object:e,label:`Choo choo`,react:D})),{object:c,label:`Horsey`,react(e,t){C.trigger(e),t.sound(`neigh`),t.burst(`hearts`,c.position.clone().setY(.8),3)}},{object:_g(1.2,1.9,.36,-1.55,.95,-2.13,e),label:`Toys`,react:O},{object:_g(1.2,1.9,.36,1.55,.95,-2.13,e),label:`Toys`,react:O},...v.map((e,t)=>({object:e,label:`Lamp`,react(e,n){T[t].trigger(e),n.sound(`chime`)}})),{object:_g(2,.45,.2,0,1.1,p,e),label:`Flags`,react(e,t){w.trigger(e),t.sound(`swish`)}}],update(e,t){let n=C.progress(e,2.2);c.rotation.z=n>=0?(.08+.3*(1-n))*Math.sin(e*6):.08*Math.sin(e*1.4);let r=w.progress(e,1.8);f.forEach((t,n)=>t.rotation.x=r>=0?(.15+.6*(1-r))*Math.sin(e*9+n*.9):.15*Math.sin(e*1.5+n*.7)),v.forEach((t,n)=>{let r=T[n].progress(e,2.4);t.rotation.z=r>=0?.12*(1-r)*Math.sin(r*Math.PI*6):0,_[n].material.opacity=(r>=0?.75-.3*r:.4)+.06*Math.sin(e*2.3+n)});let i=S.progress(e,3);i>=0&&(E+=t*1.8*(1-i)),x.forEach((t,n)=>{let r=e*.45+E-n*.24,i=Vg.x+Math.cos(r)*Vg.rx,a=Vg.z+Math.sin(r)*Vg.rz;t.position.set(i,.015,a),t.rotation.y=Math.atan2(-Math.cos(r)*Vg.rz,-Math.sin(r)*Vg.rx)})},dispose:()=>Ud(e)}}var Ug=[{id:`bedroom`,label:`Bedroom`,icon:`🛏️`,lighting:{background:16179174,fog:null,hemiSky:16773862,hemiGround:14268576,hemi:1.5,key:16769732,keyIntensity:2.1,fill:14214911,fillIntensity:.6,rim:16766640,rimIntensity:1,exposure:1},build:Dg},{id:`garden`,label:`Garden`,icon:`🌷`,lighting:{background:13036031,fog:{color:15267071,near:10,far:32},hemiSky:15136511,hemiGround:11066506,hemi:1.5,key:16773846,keyIntensity:2.5,fill:13625087,fillIntensity:.6,rim:16773321,rimIntensity:1.2,exposure:1},build:Pg},{id:`snow`,label:`Snowy evening`,icon:`⛄`,lighting:{background:4870031,fog:{color:10128576,near:8,far:30},hemiSky:13226751,hemiGround:15788799,hemi:1.35,key:14081279,keyIntensity:1.5,fill:16763296,fillIntensity:.9,rim:16756843,rimIntensity:1.4,exposure:1},build:Rg},{id:`beach`,label:`Sunny beach`,icon:`🏖️`,lighting:{background:12576511,fog:{color:14939391,near:12,far:40},hemiSky:15398911,hemiGround:15981742,hemi:1.5,key:16773334,keyIntensity:2.5,fill:13625855,fillIntensity:.6,rim:16773321,rimIntensity:1.2,exposure:1},build:Tg},{id:`space`,label:`Starry space`,icon:`🚀`,lighting:{background:3024742,fog:{color:3878771,near:14,far:45},hemiSky:14077183,hemiGround:9076920,hemi:1.45,key:16777215,keyIntensity:2.1,fill:16752598,fillIntensity:.7,rim:10474495,rimIntensity:1.5,exposure:1.05},build:zg},{id:`sea`,label:`Under the sea`,icon:`🐠`,lighting:{background:3121077,fog:{color:4699078,near:5,far:20},hemiSky:13039359,hemiGround:6269108,hemi:1.55,key:15268863,keyIntensity:1.8,fill:10479871,fillIntensity:.8,rim:12580607,rimIntensity:1.2,exposure:1.05},build:Lg},{id:`toyshop`,label:`Toy shop`,icon:`🧸`,lighting:{background:14282982,fog:null,hemiSky:16773600,hemiGround:14266512,hemi:1.5,key:16769728,keyIntensity:2,fill:14214911,fillIntensity:.6,rim:16766640,rimIntensity:1,exposure:1},build:Hg},{id:`farm`,label:`Farm`,icon:`🐮`,lighting:{background:13626111,fog:{color:15985884,near:11,far:34},hemiSky:16774112,hemiGround:11917711,hemi:1.5,key:16771268,keyIntensity:2.5,fill:14083839,fillIntensity:.6,rim:16769200,rimIntensity:1.2,exposure:1},build:Ng},{id:`playground`,label:`Playground`,icon:`🎈`,lighting:{background:12773119,fog:{color:15398655,near:10,far:30},hemiSky:15398911,hemiGround:11919514,hemi:1.55,key:16774368,keyIntensity:2.5,fill:14084863,fillIntensity:.6,rim:16773328,rimIntensity:1.2,exposure:1},build:Ig}],Wg={hearts:[16744355,16752575,16757702,16739211],sparkles:[16777215,16773544,16766704,13234431],notes:[16748472,9422847,10937249,13084415,16764764],zzz:[13089023,11784703],stars:[16769126,16773544,16763213],puff:[16777215,16774894]},Gg=class{group=new z;pool=[];next=0;tmp=new R;amount=1;constructor(e=160){this.group.name=`particles`;for(let t=0;t<e;t++){let e=new Gr({transparent:!0,depthWrite:!1,opacity:0}),t=new ai(e);t.visible=!1,t.renderOrder=10,this.group.add(t),this.pool.push({sprite:t,material:e,vel:new R,age:0,life:0,size:0,spin:0,gravity:0,drag:0,grow:0,sway:0,phase:0,twinkle:!1})}}take(){let e=this.pool[this.next];return this.next=(this.next+1)%this.pool.length,e}spawn(e,t,n,r){let i=this.take();i.material.map=df(e),i.material.color.setHex(t),i.material.rotation=r.spin?Math.random()*Math.PI*2:0,i.material.needsUpdate=!0,i.sprite.position.copy(n),i.sprite.visible=!0,i.vel.copy(r.vel??this.tmp.set(0,0,0)),i.age=0,i.life=r.life??1,i.size=r.size??.08,i.spin=r.spin??0,i.gravity=r.gravity??0,i.drag=r.drag??0,i.grow=r.grow??0,i.sway=r.sway??0,i.phase=Math.random()*Math.PI*2,i.twinkle=r.twinkle??!1,this.place(i)}burst(e,t,n=6,r=16777215){let i=Math.max(1,Math.round(n*this.amount)),a=e=>e[Math.floor(Math.random()*e.length)],o=(e,t)=>e+Math.random()*(t-e);for(let n=0;n<i;n++){let s=n/i*Math.PI*2+Math.random()*.5;switch(e){case`hearts`:this.spawn(`heart`,a(Wg.hearts),t.clone().add(new R(o(-.12,.12),o(-.03,.05),.12)),{vel:new R(Math.cos(s)*.12,o(.35,.6),.05),life:o(1.2,1.7),size:o(.06,.1),sway:.25,drag:.6});break;case`sparkles`:this.spawn(`sparkle`,a(Wg.sparkles),t,{vel:new R(Math.cos(s)*o(.35,.7),Math.sin(s)*o(.35,.7)+.2,o(.05,.25)),life:o(.6,.95),size:o(.06,.11),drag:2.5,spin:o(-3,3),twinkle:!0});break;case`stars`:this.spawn(`star`,a(Wg.stars),t,{vel:new R(Math.cos(s)*o(.3,.55),o(.6,1),o(.05,.2)),life:o(.9,1.3),size:o(.05,.08),gravity:-1.6,spin:o(-4,4)});break;case`notes`:this.spawn(`note`,a(Wg.notes),t.clone().add(new R(o(-.15,.15),.05,.1)),{vel:new R(o(-.15,.15),o(.3,.45),.05),life:o(1.3,1.7),size:o(.08,.11),sway:.35});break;case`zzz`:this.spawn(`zzz`,a(Wg.zzz),t.clone().add(new R(.12,.08,.05)),{vel:new R(.12,.28,.02),life:1.8,size:.07,grow:.06,sway:.15});break;case`crumbs`:this.spawn(`snow`,n%3==0?16777215:r,t.clone().add(new R(o(-.02,.02),o(-.01,.01),.02)),{vel:new R(o(-.35,.35),o(.1,.45),o(.15,.4)),life:o(.5,.8),size:o(.022,.038),gravity:-2.6});break;case`bubbles`:this.spawn(`bubble`,16777215,t.clone().add(new R(o(-.03,.03),o(-.02,.03),.02)),{vel:new R(o(-.12,.12),o(.18,.32),o(.12,.25)),life:o(1.6,2.4),size:o(.05,.09),grow:.02,sway:.3,drag:.4});break;case`puff`:this.spawn(`puff`,a(Wg.puff),t.clone().add(new R(Math.cos(s)*.06,.02,Math.sin(s)*.06)),{vel:new R(Math.cos(s)*o(.25,.45),o(.05,.2),Math.sin(s)*o(.25,.45)),life:o(.45,.7),size:o(.07,.11),grow:.12,drag:3});break;case`pop`:this.burst(`sparkles`,t,7),this.burst(`stars`,t,3);return}}}update(e){for(let t of this.pool)t.sprite.visible&&(t.age+=e,t.age>=t.life?t.sprite.visible=!1:(t.vel.y+=t.gravity*e,t.vel.multiplyScalar(Math.exp(-t.drag*e)),t.sprite.position.addScaledVector(t.vel,e),t.sway&&(t.sprite.position.x+=Math.sin(t.age*4+t.phase)*t.sway*e),t.material.rotation+=t.spin*e,this.place(t)))}place(e){let t=e.age/e.life,n=Math.min(1,e.age/.12),r=t<.6?1:1-(t-.6)/.4,i=e.size*(.4+.6*n)+e.grow*e.age;e.twinkle&&(i*=.75+.35*Math.abs(Math.sin(e.age*14+e.phase))),e.sprite.scale.setScalar(i),e.material.opacity=r*n}clear(){for(let e of this.pool)e.sprite.visible=!1}},Kg=new R(0,.2,1).normalize();function qg(e,t){let n=new Sd({antialias:!0,alpha:!0});n.setPixelRatio(Math.min(window.devicePixelRatio,2)),n.toneMapping=7,n.toneMappingExposure=1,n.shadowMap.enabled=!0,n.shadowMap.type=1,n.debug.checkShaderErrors=!1,n.domElement.className=`scene`,e.appendChild(n.domElement);let r=new Bn;r.background=new B(16180952);let i=new ws(16774376,14268576,1.6);r.add(i);let a=new Vs(16769732,2.2);a.position.set(1.6,3.2,2.6),a.castShadow=!0,a.shadow.mapSize.set(1024,1024),a.shadow.camera.left=-1.6,a.shadow.camera.right=1.6,a.shadow.camera.top=2,a.shadow.camera.bottom=-1,a.shadow.camera.near=.5,a.shadow.camera.far=9,a.shadow.bias=-4e-4,a.shadow.normalBias=.02,a.shadow.radius=4,r.add(a);let o=new Vs(14214911,.7);o.position.set(-2.5,1.2,1.8),r.add(o);let s=new Vs(16766640,1.1);s.position.set(-.8,2.2,-2.5),r.add(s);let c=new Er(new R(0,.7,0),.8),l=new Is(28,1,.1,60),u={renderer:n,scene:r,camera:l,hemi:i,key:a,fill:o,rim:s,focus:c,free:{x:0,y:0,w:1,h:1},resize(){let e=window.innerWidth,r=window.innerHeight;if(e===0||r===0)return;n.setSize(e,r);let i=t();i.w=Math.max(80,i.w),i.h=Math.max(80,i.h),u.free=i,l.aspect=i.w/i.h,l.setViewOffset(i.w,i.h,-i.x,-i.y,e,r),l.updateProjectionMatrix();let a=Yg(c.radius,c.radius*Jg,l.fov,l.aspect);l.position.copy(c.center).addScaledVector(Kg,a),l.lookAt(c.center)},render(){n.render(r,l),Qg(n)}};return u}var Jg=.72;function Yg(e,t,n,r){let i=Mt.degToRad(n)/2,a=Math.atan(Math.tan(i)*r);return Math.max(e/Math.sin(i),t/Math.sin(a))}async function Xg(e,t,n,r=null){let i=e.compileAsync(t,n,r);Qg(e),await Promise.race([i,new Promise(e=>setTimeout(e,1500))])}var Zg=new WeakSet;function Qg(e){for(let t of e.info.programs??[])Zg.has(t)||(Zg.add(t),t.usedTimes++)}var $g=`cozy-closet:v1`,e_={character:`mila`,backdrop:`bedroom`,music:!0,sound:!0,voice:!0,outfits:{}};function t_(){try{let e=localStorage.getItem($g);if(!e)return structuredClone(e_);let t=JSON.parse(e);return{character:typeof t.character==`string`?t.character:e_.character,backdrop:typeof t.backdrop==`string`?t.backdrop:e_.backdrop,music:typeof t.music==`boolean`?t.music:e_.music,sound:typeof t.sound==`boolean`?t.sound:e_.sound,voice:typeof t.voice==`boolean`?t.voice:e_.voice,outfits:t.outfits&&typeof t.outfits==`object`?t.outfits:{}}}catch{return structuredClone(e_)}}var n_=null;function r_(e){n_!==null&&window.clearTimeout(n_),n_=window.setTimeout(()=>{n_=null;try{localStorage.setItem($g,JSON.stringify(e))}catch{}},250)}var i_=12,a_=8,o_=64,s_=60,c_=48,l_=(e,t,n)=>Math.min(n,Math.max(t,e));function u_(e,t){let n=e<t,r,i,a=1,o=88;if(n){let n=Math.round(l_(t*.38,214,340));i={x:i_*.66,y:t-n-i_*.66,w:e-i_*1.33,h:n},r={x:0,y:0,w:e,h:i.y};let s=n-o_-s_-16;a=Math.max(1,Math.floor((s+a_)/86)),o=Math.floor((s-(a-1)*a_)/a)}else{let n=Math.round(l_(e*.34,286,430));i={x:e-n-i_,y:i_,w:n,h:t-24},r={x:0,y:0,w:i.x,h:t}}let s=Math.floor((r.w-24-56)/8),c=s>=c_?1:2,l=c===1?Math.min(64,s):Math.round(l_((r.w-24-24)/4,c_,56)),u=c*l+(c-1)*a_+24,d=Math.round(l_(Math.min(r.w,r.h)*.13,56,76)),f=i_+d*.45,p={x:r.x+f,y:r.y+i_,w:Math.max(80,r.w-f*2),h:Math.max(80,r.h-u-i_)};return{portrait:n,width:e,height:t,free:r,frame:p,wardrobe:i,hud:d,toggle:44,gesture:l,gestureRows:c,rows:a,card:o}}function d_(e){let t=document.documentElement.style,n=e=>`${Math.round(e)}px`;t.setProperty(`--free-w`,n(e.free.w)),t.setProperty(`--free-h`,n(e.free.h)),t.setProperty(`--wardrobe-x`,n(e.wardrobe.x)),t.setProperty(`--wardrobe-y`,n(e.wardrobe.y)),t.setProperty(`--wardrobe-w`,n(e.wardrobe.w)),t.setProperty(`--wardrobe-h`,n(e.wardrobe.h)),t.setProperty(`--hud`,n(e.hud)),t.setProperty(`--toggle`,n(e.toggle)),t.setProperty(`--gesture`,n(e.gesture)),t.setProperty(`--gesture-cols`,String(e.gestureRows===1?8:4)),t.setProperty(`--gesture-rows`,String(e.gestureRows)),t.setProperty(`--rows`,String(e.rows)),t.setProperty(`--card`,n(e.card)),document.body.classList.toggle(`portrait`,e.portrait),document.body.classList.toggle(`landscape`,!e.portrait)}function f_(e){let t=document.createElement(`div`);t.className=`picker picker-${e.kind}`,t.setAttribute(`role`,`dialog`),t.setAttribute(`aria-modal`,`true`),t.setAttribute(`aria-label`,e.label),t.hidden=!0;let n=document.createElement(`div`);n.className=`sheet`;let r=document.createElement(`div`);r.className=`sheet-head`;let i=document.createElement(`span`);i.className=`sheet-icon`,i.textContent=e.icon,i.setAttribute(`aria-hidden`,`true`);let a=document.createElement(`button`);a.type=`button`,a.className=`sheet-close`,a.setAttribute(`aria-label`,`Close`),a.textContent=`✕`,r.append(i,a);let o=document.createElement(`div`);o.className=`choices`;let s=new Map;for(let t of e.options){let n=document.createElement(`button`);n.type=`button`,n.className=`choice loading`,n.setAttribute(`aria-label`,t.label),n.title=t.label;let r=document.createElement(`span`);r.className=`choice-pic`;let i=document.createElement(`span`);i.className=`choice-icon`,i.textContent=t.icon,i.setAttribute(`aria-hidden`,`true`);let a=document.createElement(`img`);a.alt=``,a.draggable=!1,r.append(i,a);let c=document.createElement(`span`);c.className=`choice-label`,c.textContent=t.label,n.append(r,c),n.addEventListener(`click`,()=>{e.onPick(t.id),u.close()}),o.append(n),s.set(t.id,n)}n.append(r,o),t.append(n);let c=null,l=!1;t.addEventListener(`click`,e=>{e.target===t&&u.close()}),a.addEventListener(`click`,()=>u.close()),window.addEventListener(`keydown`,e=>{l&&e.key===`Escape`&&(e.preventDefault(),u.close())});let u={element:t,get isOpen(){return l},open(n){if(l)return;l=!0,c=n??null,t.hidden=!1,requestAnimationFrame(()=>t.classList.add(`show`)),e.onOpen?.();let r=o.querySelector(`.choice.active`)??o.querySelector(`button`);r?.focus({preventScroll:!0}),r?.scrollIntoView({block:`nearest`})},close(){l&&(l=!1,t.classList.remove(`show`),t.hidden=!0,c?.focus({preventScroll:!0}))},setActive(e){for(let[t,n]of s)n.classList.toggle(`active`,t===e),n.setAttribute(`aria-pressed`,String(t===e))},setThumb(e,t){let n=s.get(e),r=n?.querySelector(`img`);n&&r&&(r.src=t,n.classList.remove(`loading`))}};return u}var p_=10,m_=`<svg viewBox="0 0 24 24" width="55%" height="55%" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h13"/><path d="M13 6l6 6-6 6"/></svg>`,h_=`<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9h14l-4-4"/><path d="M20 15H6l4 4"/></svg>`;function g_(e,t,n){let r=document.createElement(`button`);return r.type=`button`,r.className=e,r.setAttribute(`aria-label`,t),r.title=t,typeof n==`string`?r.textContent=n:n&&r.append(n),r}function __(){let e=document.createElement(`img`);return e.alt=``,e.draggable=!1,e}function v_(e,t=`pulse`){e.classList.remove(t),e.offsetWidth,e.classList.add(t)}function y_(e){let t=new Map,n=new Map;for(let t of e.tabs)for(let e of t.items)n.set(e.id,e);let r=g_(`hud-friend loading`,`Choose a friend`),i=__(),a=document.createElement(`span`);a.className=`hud-badge`,a.innerHTML=h_,r.append(i,a);let o=new Map,s=``,c=f_({icon:`🧸`,label:`Friends`,kind:`friends`,options:e.characters.map(e=>({id:e.id,label:e.label,icon:`🙂`})),onPick:t=>{let n=e.characters.find(e=>e.id===t);n&&e.onCharacter(n)},onOpen:()=>e.onPickerOpen(`friends`)});r.addEventListener(`click`,()=>{v_(r),e.onUiTap(),c.open(r)});let l=document.createElement(`div`);l.className=`hud-right`;let u=g_(`hud-place loading`,`Choose a place`),d=document.createElement(`span`);d.className=`hud-place-icon`,d.setAttribute(`aria-hidden`,`true`);let f=__(),p=document.createElement(`span`);p.className=`hud-badge`,p.innerHTML=h_,u.append(d,f,p);let m=new Map,h=``,g=f_({icon:`🗺️`,label:`Places`,kind:`places`,options:e.backdrops.map(e=>({id:e.id,label:e.label,icon:e.icon})),onPick:t=>{let n=e.backdrops.find(e=>e.id===t);n&&e.onBackdrop(n)},onOpen:()=>e.onPickerOpen(`places`)});u.addEventListener(`click`,()=>{v_(u),e.onUiTap(),g.open(u)});let _=g_(`round toggle`,`Music`,`🎵`),v=g_(`round toggle`,`Sounds`,`🔊`),y=g_(`round toggle`,`Talking`,`🗣️`),b=!0,x=!0,S=!0;_.addEventListener(`click`,()=>e.onMusic(!b)),v.addEventListener(`click`,()=>e.onSound(!x)),y.addEventListener(`click`,()=>e.onVoice(!S));let C=document.createElement(`div`);C.className=`hud-toggles`,C.append(_,v,y),l.append(u,C);let w=document.createElement(`nav`);w.className=`gestures`,w.setAttribute(`aria-label`,`Moves`);let T=new Map;for(let t of e.gestures){let n=g_(`move`,t.label,t.icon);n.addEventListener(`click`,()=>{v_(n),e.onGesture(t)}),w.append(n),T.set(t.id,n)}let E=e.gestures.length>8?7:8,D=Math.ceil(e.gestures.length/E),O=0,k=g_(`move more`,`More moves`),A=Array.from({length:D},()=>document.createElement(`i`)),ee=document.createElement(`span`);ee.className=`dots`,ee.append(...A),k.innerHTML=m_,k.append(ee);let j=(t,n)=>{O=t,e.gestures.forEach((e,t)=>{let r=T.get(e.id),i=Math.floor(t/E)===O;r.hidden=!i,i&&n&&v_(r,`pop-in`)}),A.forEach((e,t)=>e.classList.toggle(`on`,t===O))};D>1&&(k.addEventListener(`click`,()=>{v_(k),e.onUiTap(),j((O+1)%D,!0)}),w.append(k),j(0,!1));let te=document.createElement(`aside`);te.className=`wardrobe`,te.setAttribute(`aria-label`,`Wardrobe`);let M=document.createElement(`div`);M.className=`tabs`,M.setAttribute(`role`,`tablist`);let ne=document.createElement(`div`);ne.className=`cards`;let N=document.createElement(`div`);N.className=`paint`;let re=g_(`clear-all`,`Take everything off`,`🧺`);re.disabled=!0,re.addEventListener(`click`,()=>{v_(re),e.onClearAll()});let ie=__();ie.className=`paint-item`;let ae=[],oe=document.createElement(`div`);oe.className=`pots`;for(let t=0;t<4;t++){let n=g_(`pot`,`Colour ${t+1}`);n.addEventListener(`click`,()=>{v_(n),e.onPaint(t)}),oe.append(n),ae.push(n)}N.append(re,ie,oe),te.append(M,ne,N);let se=new Map,ce=new Map,le=e.tabs[0],P=``,ue=()=>!1,de=null,fe=0,pe=(e,t)=>{let n=e.querySelector(`img`);n&&(t?(n.src=t,e.classList.remove(`loading`)):e.classList.add(`loading`))},me=e=>{ne.replaceChildren(),ce.clear();for(let n of e.items){let e=g_(`card`,n.label,__()),r=document.createElement(`span`);r.className=`badge`,r.textContent=`♥`,r.setAttribute(`aria-hidden`,`true`),e.append(r),e.dataset.item=n.id,pe(e,t.get(n.id)),he(e,n),ne.append(e),ce.set(n.id,e)}ne.scrollTo({left:0,top:0}),ge()},he=(t,n)=>{let r=null;t.addEventListener(`pointerdown`,e=>{!e.isPrimary||e.button>0||(r={x:e.clientX,y:e.clientY,id:e.pointerId,dragging:!1,touch:e.pointerType!==`mouse`})}),t.addEventListener(`pointermove`,i=>{if(!r||i.pointerId!==r.id||r.dragging)return;let a=i.clientX-r.x,o=i.clientY-r.y;if(!(Math.hypot(a,o)<p_)){if(r.touch&&(document.body.classList.contains(`portrait`)?Math.abs(a)>Math.abs(o):Math.abs(o)>Math.abs(a)))r=null;else{r.dragging=!0;try{t.setPointerCapture(i.pointerId)}catch{}e.onCardDrag(n,i)}}}),t.addEventListener(`pointerup`,i=>{if(!r||i.pointerId!==r.id)return;let a=r.dragging;r=null,a||(v_(t),e.onCardTap(n))}),t.addEventListener(`pointercancel`,()=>r=null),t.addEventListener(`click`,t=>{t.detail===0&&e.onCardTap(n)})},ge=()=>{for(let[e,t]of ce){let r=ue(e);t.classList.toggle(`worn`,r);let i=n.get(e);t.setAttribute(`aria-label`,r?`Take off ${i.label}`:`Put on ${i.label}`),t.setAttribute(`aria-pressed`,String(r))}let t=!1;for(let n of e.tabs){let e=n.items.some(e=>ue(e.id));t||=e,se.get(n.id)?.classList.toggle(`has-worn`,e)}re.disabled=!t},_e=()=>{let e=de;if(N.classList.toggle(`empty`,!e),!e)return;let n=t.get(e.id);n&&(ie.src=n),ie.style.visibility=n?``:`hidden`,ae.forEach((t,n)=>{let r=e.colors[n];t.hidden=!r,r&&(t.style.setProperty(`--pot`,of(r.main)),t.style.setProperty(`--pot-accent`,of(r.accent)),t.classList.toggle(`active`,n===fe),t.setAttribute(`aria-label`,`${e.label}, colour ${n+1}`))})},ve=t=>{let n=e.tabs.find(e=>e.id===t)??e.tabs[0];if(n.id!==P){P=n.id,le=n;for(let[e,t]of se)t.classList.toggle(`active`,e===n.id),t.setAttribute(`aria-selected`,String(e===n.id));me(n),e.onTab(n)}};for(let t of e.tabs){let e=g_(`tab loading`,t.label,__());e.setAttribute(`role`,`tab`),e.dataset.icon=t.iconItem,e.addEventListener(`click`,()=>{t.id!==P&&v_(e),ve(t.id)}),M.append(e),se.set(t.id,e)}return e.root.append(r,l,w,te,c.element,g.element),ve(e.tabs[0].id),{get activeTab(){return le},setCharacter(t){s=t,c.setActive(t);let n=e.characters.find(e=>e.id===t);r.setAttribute(`aria-label`,`Choose a friend (now ${n?.label??t})`);let a=o.get(t);r.classList.toggle(`loading`,!a),a&&(i.src=a)},setBackdrop(t){h=t,g.setActive(t);let n=e.backdrops.find(e=>e.id===t);d.textContent=n?.icon??``,u.setAttribute(`aria-label`,`Choose a place (now ${n?.label??t})`);let r=m.get(t);u.classList.toggle(`loading`,!r),r&&(f.src=r)},setMusic(e){b=e,_.classList.toggle(`off`,!e),_.setAttribute(`aria-pressed`,String(e)),_.title=e?`Music on`:`Music off`},setSound(e){x=e,v.classList.toggle(`off`,!e),v.textContent=e?`🔊`:`🔈`,v.setAttribute(`aria-pressed`,String(e)),v.title=e?`Sounds on`:`Sounds off`},setVoice(e){S=e,y.classList.toggle(`off`,!e),y.setAttribute(`aria-pressed`,String(e)),y.title=e?`Talking on`:`Talking off`},setWorn(e){ue=e,ge()},setSelected(e,t){de=e,fe=t,_e()},setThumb(e,n){t.set(e,n);let r=ce.get(e);r&&pe(r,n);for(let t of se.values())t.dataset.icon===e&&pe(t,n);de?.id===e&&_e()},thumbOf:e=>t.get(e)??``,setFriendThumb(e,t){o.set(e,t),c.setThumb(e,t),e===s&&(i.src=t,r.classList.remove(`loading`))},setPlaceThumb(e,t){m.set(e,t),g.setThumb(e,t),e===h&&(f.src=t,u.classList.remove(`loading`))},showTab:ve,pulseGesture(t){let n=T.get(t);if(!n)return;let r=e.gestures.findIndex(e=>e.id===t);D>1&&Math.floor(r/E)!==O&&j(Math.floor(r/E),!0),v_(n)},wiggleCard(){let e=[...ce.values()].filter(e=>!e.classList.contains(`worn`)),t=e[Math.floor(Math.random()*e.length)];t&&v_(t,`wiggle`)},closePickers(){c.close(),g.close()}}}function b_(e,t){let n=document.createElement(`div`);n.className=`splash`,n.setAttribute(`role`,`dialog`),n.setAttribute(`aria-label`,`Cozy Closet`);let r=document.createElement(`div`);r.className=`splash-friend`;let i=document.createElement(`img`);i.alt=``,i.draggable=!1,r.append(i);let a=document.createElement(`h1`);a.className=`splash-title`,a.textContent=`Cozy Closet`;let o=document.createElement(`button`);o.type=`button`,o.className=`splash-play`,o.setAttribute(`aria-label`,`Play`),o.innerHTML=`<svg viewBox="0 0 24 24" width="44" height="44" aria-hidden="true"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.4-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z" fill="currentColor"/></svg>`;let s=document.createElement(`div`);s.className=`splash-deco`,s.setAttribute(`aria-hidden`,`true`);for(let e of[`⭐`,`💗`,`☁️`,`🌸`,`✨`,`🎈`]){let t=document.createElement(`span`);t.textContent=e,s.append(t)}n.append(s,r,a,o),e.append(n),o.focus({preventScroll:!0});let c=!0,l=()=>{c&&(u.hide(),t())};n.addEventListener(`pointerup`,l),o.addEventListener(`click`,l);let u={get visible(){return c},setFriend(e){i.src=e,r.classList.add(`ready`)},hide(){c&&(c=!1,n.classList.add(`leaving`),window.setTimeout(()=>n.remove(),500))}};return u}var x_=192,S_={front:new R(.18,.22,1).normalize(),"three-quarter":new R(.75,.45,1).normalize(),back:new R(.45,.25,-1).normalize()},C_=class{renderer;scene=new Bn;camera=new Is(26,1,.05,20);placeCamera=new Is(48,1,.1,80);mannequin;outfit;canvas=document.createElement(`canvas`);g;box=new tr;part=new tr;playScene=null;constructor(e,t){this.renderer=e,this.scene.environment=t,this.scene.environmentIntensity=.55,this.scene.add(new ws(16774894,14206136,1.7));let n=new Vs(16771280,2);n.position.set(1.5,2.5,3);let r=new Vs(16769216,1.2);r.position.set(-1,1.5,-3),this.scene.add(n,r),this.mannequin=If(Sp,{mannequin:!0}),this.scene.add(this.mannequin.root),this.outfit=new vh(this.mannequin),this.canvas.width=this.canvas.height=x_,this.g=this.canvas.getContext(`2d`)}item(e,t=0){if(e.slot===`food`)return this.food(e);this.outfit.wear(e,t,!1),this.mannequin.root.updateMatrixWorld(!0);let n={rig:this.mannequin,motion:{velY:0,spinVel:0,headVel:0},sparkle(){}};for(let e=0;e<3;e++)this.outfit.update(e,.5,n);this.mannequin.root.updateMatrixWorld(!0),this.box.makeEmpty();let r=[];this.mannequin.root.traverse(t=>{t.userData.itemId===e.id&&t.isMesh&&(this.part.setFromObject(t,!0),this.box.union(this.part),r.push(t))}),this.frameBox(this.box,S_[e.view??`front`],1.12);let i=this.shoot();return this.warm(r),this.outfit.remove(e.slot,!1),i}frameBox(e,t,n){let r=this.camera,i=e.getCenter(new R),a=Math.tan(Mt.degToRad(r.fov/2)),o=e.getSize(new R).length()*2,s=new R;for(let c=0;c<3;c++){r.position.copy(i).addScaledVector(t,o),r.lookAt(i),r.updateMatrixWorld(!0);let c=1/0,l=-1/0,u=1/0,d=-1/0;for(let t=0;t<8;t++){s.set(t&1?e.max.x:e.min.x,t&2?e.max.y:e.min.y,t&4?e.max.z:e.min.z),s.applyMatrix4(r.matrixWorldInverse);let n=Math.max(.01,-s.z);c=Math.min(c,s.x/n),l=Math.max(l,s.x/n),u=Math.min(u,s.y/n),d=Math.max(d,s.y/n)}let f=new R().setFromMatrixColumn(r.matrixWorld,0),p=new R().setFromMatrixColumn(r.matrixWorld,1);i.addScaledVector(f,(c+l)/2*o).addScaledVector(p,(u+d)/2*o);let m=Math.max(l-c,d-u)/2;o*=m*n/a}r.position.copy(i).addScaledVector(t,o),r.lookAt(i)}character(e){let t=If(e);t.face.set(`open`,`smile`,0),t.joints.shoulderL.rotation.z=.14,t.joints.shoulderR.rotation.z=-.14,this.scene.add(t.root),t.root.updateMatrixWorld(!0);let n=new R(0,.84,0),r=.4/Math.sin(Mt.degToRad(this.camera.fov/2));this.camera.position.copy(n).addScaledVector(new R(0,.1,1).normalize(),r),this.camera.lookAt(n);let i=this.shoot();return t.dispose(),i}food(e){let t=new z;t.quaternion.setFromEuler(Gp).invert();for(let n of e.build(e.colors[0]).parts.handR??[])t.add(n);this.scene.add(t),t.updateMatrixWorld(!0),this.box.setFromObject(t,!0),this.frameBox(this.box,S_[e.view??`front`],1.15);let n=this.shoot();return this.warm([t]),t.removeFromParent(),Ud(t),n}warm(e){if(this.playScene){for(let t of e)this.renderer.compile(t,this.camera,this.playScene);Qg(this.renderer)}}async place(e){let t=new Bn,n=e.lighting;t.environment=this.scene.environment,t.environmentIntensity=.45,t.background=new B(n.background),t.fog=yg(n);let r=new ws(n.hemiSky,n.hemiGround,n.hemi),i=new Vs(n.key,n.keyIntensity);i.position.set(1.6,3.2,2.6);let a=new Vs(n.fill,n.fillIntensity);a.position.set(-2.5,1.2,1.8),t.add(r,i,a);let o=e.build();return t.add(o.group),o.update(1,1/30),this.placeCamera.position.set(0,1.1,3.6),this.placeCamera.lookAt(0,.8,-1),await Xg(this.renderer,t,this.placeCamera),{shoot:()=>{let e=this.renderer.toneMappingExposure;this.renderer.toneMappingExposure=n.exposure;let r=this.shoot(t,this.placeCamera);return this.renderer.toneMappingExposure=e,o.dispose(),Ud(t),r}}}shoot(e=this.scene,t=this.camera){let n=this.renderer,r=n.getPixelRatio(),i=n.domElement,a=Math.min(x_,i.width,i.height),o=a/r,s=n.getViewport(new Qt),c=n.getScissor(new Qt),l=n.getScissorTest(),u=n.getClearColor(new B),d=n.getClearAlpha();return n.setRenderTarget(null),n.setViewport(0,0,o,o),n.setScissor(0,0,o,o),n.setScissorTest(!0),n.setClearColor(0,0),n.clear(),n.render(e,t),Qg(n),this.g.clearRect(0,0,x_,x_),this.g.drawImage(i,0,i.height-a,a,a,0,0,x_,x_),n.setViewport(s),n.setScissor(c),n.setScissorTest(l),n.setClearColor(u,d),w_(this.canvas)}};function w_(e){return new Promise(t=>e.toBlob(e=>t(e?URL.createObjectURL(e):``),`image/png`))}var T_=class{jobs=new Map;order=0;get pending(){return this.jobs.size}add(e,t,n=0){let r=this.jobs.get(e);r?(r.priority=Math.max(r.priority,n),r.run=t):this.jobs.set(e,{key:e,priority:n,order:this.order++,run:t})}prioritize(e,t){for(let n of this.jobs.values())e.some(e=>n.key.startsWith(e))&&(n.priority=Math.max(n.priority,t))}pump(e){let t=performance.now();for(;this.jobs.size;){let n=null;for(let e of this.jobs.values())(!n||e.priority>n.priority||e.priority===n.priority&&e.order<n.order)&&(n=e);if(this.jobs.delete(n.key),n.run(),performance.now()-t>=e)break}}},E_=.1,D_=10,O_=260,k_={hat:{joint:`hat`,y:.25},eyes:{joint:`face`,y:0},nose:{joint:`face`,y:-.06},neck:{joint:`collar`,y:0},top:{joint:`spine`,y:.18},bottom:{joint:`pelvis`,y:-.05},onepiece:{joint:`spine`,y:.12},shoes:{joint:`footL`,y:0},back:{joint:`back`,y:0},hand:{joint:`handR`,y:0},gloves:{joint:`handL`,y:0},waist:{joint:`pelvis`,y:.02},food:{joint:`handR`,y:0}},A_=[`hat`,`eyes`,`nose`,`hand`,`gloves`,`back`,`neck`,`waist`,`top`,`onepiece`,`bottom`,`shoes`],j_=25,M_=20,N_=[`wave`,`hop`,`twirl`,`clap`,`dance`],P_={splash:30,play:6},F_=e=>new Promise(t=>setTimeout(t,e)),I_=e=>e.charAt(0).toUpperCase()+e.slice(1);function L_(e=12){try{let t=navigator.userActivation;if(t&&!t.hasBeenActive)return;navigator.vibrate?.(e)}catch{}}function R_(){let e=t_(),t=document.getElementById(`app`),n=u_(window.innerWidth,window.innerHeight);d_(n);let r=qg(t,()=>({...n.frame}));r.resize();let i=new Nc(r.renderer),a=i.fromScene(new Cd,.04).texture;i.dispose(),r.scene.environment=a,r.scene.environmentIntensity=.45;let o=window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,s=new Gg;s.amount=o?.5:1,r.scene.add(s.group);let c=new wi(new Fo(1,1),new fi({map:df(`shadow`),transparent:!0,depthWrite:!1,opacity:.4}));c.rotation.x=-Math.PI/2,c.position.y=.014,c.renderOrder=1,r.scene.add(c);let l=Ug.find(t=>t.id===e.backdrop)??Ug[0],u=null,d=e=>{u&&(r.scene.remove(u.group),u.dispose()),l=e,u=e.build(),r.scene.add(u.group);let t=e.lighting;r.scene.background=new B(t.background),r.scene.fog=yg(t),r.hemi.color.setHex(t.hemiSky),r.hemi.groundColor.setHex(t.hemiGround),r.hemi.intensity=t.hemi,r.key.color.setHex(t.key),r.key.intensity=t.keyIntensity,r.fill.color.setHex(t.fill),r.fill.intensity=t.fillIntensity,r.rim.color.setHex(t.rim),r.rim.intensity=t.rimIntensity,r.renderer.toneMappingExposure=t.exposure,document.querySelector(`meta[name="theme-color"]`)?.setAttribute(`content`,`#${t.background.toString(16).padStart(6,`0`)}`)};d(l);let f=new Td;f.setSfx(e.sound),f.setMusic(e.music);let p=new kd;p.setEnabled(e.voice);let m=xp.find(t=>t.id===e.character)??xp[0],h,g,_,v,y=e=>{Math.random()<s.amount&&s.burst(`sparkles`,e,1)},b=e=>{s.burst(`bubbles`,e,1),Math.random()<.35&&f.play(`bubble`)},x=new Map,S=()=>{e.character=m.id,e.backdrop=l.id,e.outfits[m.id]=g.state,r_(e)},C=(e,t=0,n=0)=>{let r=e.getWorldPosition(new R);return r.y+=t,r.z+=n,r},w=e=>{let t=h.joints;switch(e){case`head`:return C(t.head,.28,.08);case`chest`:return C(t.spine,.22,.22);case`hands`:return C(t.handL).add(C(t.handR)).multiplyScalar(.5).add(new R(0,.03,.06));case`handR`:return C(t.handR,.05,.05);case`feet`:return C(t.root,.03,.05);default:return C(t.spine,.25,.1)}},T=e=>{e.sound&&f.play(e.sound),e.fx&&s.burst(e.fx,w(e.from),e.count??5),e.say&&p.say(e.say,!1),e.cue===`bite`&&ee(),e.cue===`done`&&j()},E={burst:(e,t,n)=>s.burst(e,t,n??6),sound:e=>f.play(e)},D=null,O=()=>C(h.joints.face,-.1,.24),k=()=>{D&&=(D.object.removeFromParent(),Ud(D.object),D.toy&&D.outfit===g&&g.setVisible(D.toy,!0),null)},A=e=>{k();let t=e.build(e.colors[0]),n=new z;for(let e of t.parts.handR??[])n.add(e);h.joints.handR.add(n);let r=g.itemIn(`hand`)?.id??null;r&&g.setVisible(r,!1),D={item:e,object:n,bites:0,toy:r,outfit:g},_.play(ng),f.play(`pop`),L_(),p.say(Ad(e.label))},ee=()=>{D&&(D.bites++,D.object.scale.setScalar(Math.max(.05,1-D.bites/3)),s.burst(`crumbs`,O(),7,D.item.food?.crumbs??16777215),f.play(`munch`))},j=()=>{if(!D)return;let e=D.item;k();let t=m.favoriteFood===e.id;s.burst(`hearts`,C(h.joints.head,.28,.08),t?10:5),f.play(`yum`),t?(s.burst(`stars`,C(h.joints.head,.3,.1),6),_.bounce(1.4),p.say(e.label+`! My favourite!`)):p.say(`Yum yum!`)},te=(t,n)=>{let i=_?_.look.clone():new L;h&&(e.outfits[m.id]=g.state,s.burst(`puff`,C(h.joints.spine,.2,.1),10),g.dispose(),h.dispose()),D=null,m=t,h=If(t),r.scene.add(h.root),g=new vh(h),g.load(e.outfits[t.id]??{}),_=new Mh(h),_.look.copy(i),_.onEvent=T,v={rig:h,motion:_.motion,sparkle:y,bubble:b},n&&(_.popIn(),_.play(rg),s.burst(`pop`,C(h.joints.spine,.3,.15),8),f.play(`pop`),p.say(`Hi! I'm `+t.label+`!`)),we.setCharacter(t.id);for(let e of Object.values(g.state)){let t=e&&ph.get(e.id);t&&oe(t,e.color)}le()},M=new C_(r.renderer,a);M.playScene=r.scene;let ne=new T_,N=new Map,re=new Map,ie=(e,t,n)=>{let r=re.get(e)??{n:0,url:``};re.set(e,r);let i=++r.n;t.then(e=>{if(!e)return;if(i!==r.n)return URL.revokeObjectURL(e);let t=r.url;r.url=e,n(e),t&&window.setTimeout(()=>URL.revokeObjectURL(t),5e3)})},ae=(e,t)=>{let n=`item:${e.id}`;ne.add(n,()=>ie(n,M.item(e,N.get(e.id)??0),t=>we.setThumb(e.id,t)),t)},oe=(e,t)=>{x.set(e.id,t),(N.get(e.id)??0)!==t&&(N.set(e.id,t),ae(e,90))},se=null,ce=e=>{se=e,we.setSelected(e,e?g.colorOf(e.id)??x.get(e.id)??0:0)},le=()=>{we.setWorn(e=>g.isWorn(e)),ce(se)},P=e=>{let t=k_[e.slot],n=C(h.joints[t.joint],t.y,.12);s.burst(`pop`,n,7)},ue=(e,t)=>{let n=t??x.get(e.id)??0;x.set(e.id,n),g.wear(e,n),f.play(`pop`),p.say(I_(jd(e.colors[n].main)+` `+e.label.toLowerCase()+`!`)),P(e),_.bounce(.6),L_(),se=e,le(),S()},de=(e,t=!0)=>{if(!g.removeItem(e,t))return;f.play(`whoosh`);let n=ph.get(e)?.label;n&&p.say(`Bye-bye, `+n.toLowerCase()+`!`),L_(),le(),S()},fe=!1,pe=()=>{if(fe)return;let e=A_.map(e=>g.itemIn(e)).filter(e=>!!e);if(!e.length)return;fe=!0,p.say(`All off!`);let t=g;e.forEach((n,r)=>window.setTimeout(()=>{if(g===t){let e=k_[n.slot];s.burst(`puff`,C(h.joints[e.joint],e.y,.12),6),g.removeItem(n.id),f.play(`whoosh`),_.bounce(.3),L_(8),le()}r===e.length-1&&(fe=!1,g===t&&(_.play(ig),S()))},r*150))},me=e=>{if(e.slot===`food`)return A(e);if(g.isWorn(e.id)){se=e;let t=k_[e.slot];s.burst(`puff`,C(h.joints[t.joint],t.y,.12),6),de(e.id)}else ue(e)},he=e=>{let t=se;t&&t.colors[e]&&(oe(t,e),g.isWorn(t.id)?(g.recolor(t.id,e),f.play(`pop`),p.say(I_(jd(t.colors[e].main))+`!`),P(t),_.bounce(.4),le(),S()):ue(t,e))},ge=0,_e=async()=>{ge++,await Xg(r.renderer,r.scene,r.camera),ge--},ve=document.createElement(`div`);ve.className=`fade`;let ye=l,be=!1,xe=async e=>{if(ye=e,we.setBackdrop(e.id),!(be||e===l)){for(be=!0,f.play(`swish`),p.say(Ad(e.label));ye!==l;)ve.classList.add(`on`),await F_(O_),d(ye),await _e(),ve.classList.remove(`on`),await F_(O_);be=!1,S()}},Se=document.createElement(`img`);Se.className=`ghost`,Se.alt=``,Se.draggable=!1;let Ce=null,we=y_({root:t,characters:xp,backdrops:Ug,gestures:hg,tabs:fh,onCharacter:e=>{e.id===m.id?_.play(rg):(te(e,!0),S())},onBackdrop:e=>void xe(e),onGesture:e=>{p.say(Ad(e.label)),_.play(e)},onMusic:t=>{e.music=t,f.setMusic(t),we.setMusic(t),S()},onSound:t=>{e.sound=t,f.setSfx(t),we.setSound(t),t&&f.play(`click`),S()},onVoice:t=>{e.voice=t,p.setEnabled(t),we.setVoice(t),t&&p.say(`Hello!`),S()},onTab:e=>{f.play(`click`),ne.prioritize(e.items.map(e=>`item:${e.id}`),60)},onCardTap:e=>me(e),onPaint:e=>he(e),onClearAll:()=>pe(),onCardDrag:(e,t)=>{e.slot!==`food`&&ce(e),Ce?.startCardDrag(e,t,t.currentTarget?.getBoundingClientRect()??null)},onPickerOpen:e=>{f.play(`swish`),ne.prioritize([e===`friends`?`char:`:`place:`],70)},onUiTap:()=>f.play(`click`)});t.append(ve,Se),te(m,!1),we.setBackdrop(l.id),we.setMusic(e.music),we.setSound(e.sound),we.setVoice(e.voice);let Te=new Set(we.activeTab.items.map(e=>e.id)),Ee=new Set(fh.map(e=>e.iconItem));for(let e of uh)ae(e,Te.has(e.id)?50:Ee.has(e.id)?40:5);for(let e of xp)ne.add(`char:${e.id}`,()=>ie(`char:${e.id}`,M.character(e),t=>{we.setFriendThumb(e.id,t),e.id===m.id&&Ae.setFriend(t)}),e.id===m.id?100:10);for(let e of Ug){let t=`place:${e.id}`,n=n=>ne.add(`${t}:shoot`,()=>ie(t,n.shoot(),t=>we.setPlaceThumb(e.id,t)),100);ne.add(t,()=>void M.place(e).then(n),e.id===l.id?45:3)}let De=0,Oe=0,ke=0,Ae=b_(t,()=>{f.ensure(),p.unlock(),p.say(`Let's play!`),Oe=De,_.play(rg)}),je=()=>Oe=De;window.addEventListener(`pointerdown`,je,{capture:!0}),window.addEventListener(`keydown`,je,{capture:!0});let Me=()=>{if(Ae.visible||Ne.dragging||_.gestureId||De-Oe<j_||De-ke<M_)return;ke=De;let e=N_[Math.floor(Math.random()*N_.length)],t=hg.find(t=>t.id===e);t&&(_.play(t),we.pulseGesture(t.id)),we.wiggleCard()},Ne=new Ch({canvas:r.renderer.domElement,ghost:Se,camera:r.camera,rig:()=>h,animator:()=>_,thumbOf:e=>we.thumbOf(e),onDropOnCharacter:e=>{e.slot===`food`?A(e):g.isWorn(e.id)?(_.bounce(.5),P(e),f.play(`pop`)):ue(e)},onPullOff:e=>{let t=ph.get(e);if(t){se=t;let e=k_[t.slot];s.burst(`puff`,C(h.joints[e.joint],e.y,.15),8)}de(e,!1)},onPullBack:e=>{g.setVisible(e,!0),_.bounce(.4),f.play(`pop`)},onTapCharacter:()=>{_.play(ig),_.bounce(1)},props:()=>u?.taps??[],onTapProp:(e,t)=>{e.react(De,E,t),p.say(Ad(e.label)),L_(8)},onTapBackground:e=>{s.burst(`sparkles`,e,5),f.play(`click`)},onPickUp:()=>f.play(`swish`),onFirstTouch:()=>{f.ensure(),p.unlock()}});Ne.pulled=(e,t)=>g.setVisible(e,!t),Ce=Ne,document.addEventListener(`contextmenu`,e=>e.preventDefault()),document.addEventListener(`dblclick`,e=>e.preventDefault()),document.addEventListener(`gesturestart`,e=>e.preventDefault()),window.addEventListener(`wheel`,e=>e.ctrlKey&&e.preventDefault(),{passive:!1}),document.addEventListener(`visibilitychange`,()=>{document.hidden?(f.pause(),p.stop()):f.resume()}),window.addEventListener(`resize`,()=>{n=u_(window.innerWidth,window.innerHeight),d_(n),r.resize()});let Pe=e=>{De+=e,Me(),D&&_.gestureId!==`eat`&&k(),_.armsOut=g.armsOut,_.update(e),h.root.updateMatrixWorld(!0),g.update(De,e,v),s.update(e),u?.update(De,e),Ne.update(De);let t=1/(1+h.joints.mover.position.y*3);c.scale.setScalar(.85*t),c.material.opacity=.4*t,ne.pending&&ne.pump(Ae.visible?P_.splash:P_.play),ge>0&&(Ae.visible||be)||r.render()};_e();let F=new Ks;F.connect(document);let Fe=-1/0;r.renderer.setAnimationLoop(e=>{e-Fe<D_||(Fe=e,F.update(e),Pe(Math.min(F.getDelta(),E_)))})}try{R_()}catch(e){console.error(e),document.body.textContent=`Sorry, this device could not start the 3D scene.`}