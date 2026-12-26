var t0=Object.defineProperty;var n0=(n,e)=>{for(var t in e)t0(n,t,{get:e[t],enumerable:!0})};var Ku=0,Hc=1,ju=2;var da=1,Qu=2,Ar=3,cs=0,In=1,dn=2,Ht=0,Rr=1,Vc=2,Gc=3,Wc=4,hs=5;var gi=100,ef=101,tf=102,nf=103,Zo=104,sf=200,xi=201,rf=202,af=203,qc=204,Xc=205,of=206,lf=207,cf=208,hf=209,uf=210,ff=211,df=212,pf=213,mf=214,yo=0,_o=1,Mo=2,vr=3,bo=4,wo=5,So=6,Eo=7,$c=0,gf=1,xf=2,Wn=0,Yc=1,Zc=2,Jc=3,Kc=4,jc=5,Qc=6,eh=7;var th=300,us=301,Hs=302,Jo=303,Ko=304,pa=306,To=1e3,wi=1001,Ao=1002,fn=1003,vf=1004;var ma=1005;var xt=1006,jo=1007;var pn=1008;var qn=1009,nh=1010,ih=1011,Cr=1012,Qo=1013,Xn=1014,Dn=1015,Ct=1016,el=1017,tl=1018,Pr=1020,sh=35902,rh=35899,ah=1021,oh=1022,ln=1023,Si=1026,fs=1027,ga=1028,nl=1029,Ri=1030,il=1031;var sl=1033,xa=33776,va=33777,ya=33778,_a=33779,rl=35840,al=35841,ol=35842,ll=35843,cl=36196,hl=37492,ul=37496,fl=37488,dl=37489,Ma=37490,pl=37491,ml=37808,gl=37809,xl=37810,vl=37811,yl=37812,_l=37813,Ml=37814,bl=37815,wl=37816,Sl=37817,El=37818,Tl=37819,Al=37820,Rl=37821,Cl=36492,Pl=36494,Il=36495,Ll=36283,Dl=36284,ba=36285,Fl=36286;var Qr=2300,Ro=2301,xo=2302,Nc=2303,Uc=2400,kc=2401,Oc=2402;var yf=3200;var lh=0,_f=1,ei="",Hn="srgb",ea="srgb-linear",ta="linear",kt="srgb";var vo=7680;var Mf=519,bf=512,wf=513,Sf=514,Nl=515,Ef=516,Tf=517,Ul=518,Af=519,Rf=35044;var wa="300 es",mi=2e3,na=2001;function i0(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function s0(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function ia(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Cf(){let n=ia("canvas");return n.style.display="block",n}var Iu={},Bs=null;function ch(n){Bs=n}function hh(...n){let e="THREE."+n.shift();Bs?Bs("log",e,...n):console.log(e,...n)}function Pf(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function nt(...n){n=Pf(n);let e="THREE."+n.shift();if(Bs)Bs("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function rt(...n){n=Pf(n);let e="THREE."+n.shift();if(Bs)Bs("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Os(...n){let e=n.join(" ");e in Iu||(Iu[e]=!0,nt(...n))}function If(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Lf={[yo]:_o,[Mo]:So,[bo]:Eo,[vr]:wo,[_o]:yo,[So]:Mo,[Eo]:bo,[wo]:vr},Ei=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},wn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Lu=1234567,Kr=Math.PI/180,yr=180/Math.PI;function Ir(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(wn[n&255]+wn[n>>8&255]+wn[n>>16&255]+wn[n>>24&255]+"-"+wn[e&255]+wn[e>>8&255]+"-"+wn[e>>16&15|64]+wn[e>>24&255]+"-"+wn[t&63|128]+wn[t>>8&255]+"-"+wn[t>>16&255]+wn[t>>24&255]+wn[i&255]+wn[i>>8&255]+wn[i>>16&255]+wn[i>>24&255]).toLowerCase()}function _t(n,e,t){return Math.max(e,Math.min(t,n))}function uh(n,e){return(n%e+e)%e}function r0(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function a0(n,e,t){return n!==e?(t-n)/(e-n):0}function jr(n,e,t){return(1-t)*n+t*e}function o0(n,e,t,i){return jr(n,e,1-Math.exp(-t*i))}function l0(n,e=1){return e-Math.abs(uh(n,e*2)-e)}function c0(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function h0(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function u0(n,e){return n+Math.floor(Math.random()*(e-n+1))}function f0(n,e){return n+Math.random()*(e-n)}function d0(n){return n*(.5-Math.random())}function p0(n){n!==void 0&&(Lu=n);let e=Lu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function m0(n){return n*Kr}function g0(n){return n*yr}function x0(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function v0(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function y0(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function _0(n,e,t,i,s){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+i)/2),f=a((e+i)/2),d=r((e-i)/2),u=a((e-i)/2),p=r((i-e)/2),M=a((i-e)/2);switch(s){case"XYX":n.set(o*f,c*d,c*u,o*l);break;case"YZY":n.set(c*u,o*f,c*d,o*l);break;case"ZXZ":n.set(c*d,c*u,o*f,o*l);break;case"XZX":n.set(o*f,c*M,c*p,o*l);break;case"YXY":n.set(c*p,o*f,c*M,o*l);break;case"ZYZ":n.set(c*M,c*p,o*f,o*l);break;default:nt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function gr(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:case Uint8ClampedArray:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function Cn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var fh={DEG2RAD:Kr,RAD2DEG:yr,generateUUID:Ir,clamp:_t,euclideanModulo:uh,mapLinear:r0,inverseLerp:a0,lerp:jr,damp:o0,pingpong:l0,smoothstep:c0,smootherstep:h0,randInt:u0,randFloat:f0,randFloatSpread:d0,seededRandom:p0,degToRad:m0,radToDeg:g0,isPowerOfTwo:x0,ceilPowerOfTwo:v0,floorPowerOfTwo:y0,setQuaternionFromProperEuler:_0,normalize:Cn,denormalize:gr},xh=class xh{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=_t(this.x,e.x,t.x),this.y=_t(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=_t(this.x,e,t),this.y=_t(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(_t(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(_t(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};xh.prototype.isVector2=!0;var et=xh,Vn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let c=i[s+0],l=i[s+1],f=i[s+2],d=i[s+3],u=r[a+0],p=r[a+1],M=r[a+2],P=r[a+3];if(d!==P||c!==u||l!==p||f!==M){let x=c*u+l*p+f*M+d*P;x<0&&(u=-u,p=-p,M=-M,P=-P,x=-x);let h=1-o;if(x<.9995){let b=Math.acos(x),A=Math.sin(b);h=Math.sin(h*b)/A,o=Math.sin(o*b)/A,c=c*h+u*o,l=l*h+p*o,f=f*h+M*o,d=d*h+P*o}else{c=c*h+u*o,l=l*h+p*o,f=f*h+M*o,d=d*h+P*o;let b=1/Math.sqrt(c*c+l*l+f*f+d*d);c*=b,l*=b,f*=b,d*=b}}e[t]=c,e[t+1]=l,e[t+2]=f,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],c=i[s+1],l=i[s+2],f=i[s+3],d=r[a],u=r[a+1],p=r[a+2],M=r[a+3];return e[t]=o*M+f*d+c*p-l*u,e[t+1]=c*M+f*u+l*d-o*p,e[t+2]=l*M+f*p+o*u-c*d,e[t+3]=f*M-o*d-c*u-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(i/2),f=o(s/2),d=o(r/2),u=c(i/2),p=c(s/2),M=c(r/2);switch(a){case"XYZ":this._x=u*f*d+l*p*M,this._y=l*p*d-u*f*M,this._z=l*f*M+u*p*d,this._w=l*f*d-u*p*M;break;case"YXZ":this._x=u*f*d+l*p*M,this._y=l*p*d-u*f*M,this._z=l*f*M-u*p*d,this._w=l*f*d+u*p*M;break;case"ZXY":this._x=u*f*d-l*p*M,this._y=l*p*d+u*f*M,this._z=l*f*M+u*p*d,this._w=l*f*d-u*p*M;break;case"ZYX":this._x=u*f*d-l*p*M,this._y=l*p*d+u*f*M,this._z=l*f*M-u*p*d,this._w=l*f*d+u*p*M;break;case"YZX":this._x=u*f*d+l*p*M,this._y=l*p*d+u*f*M,this._z=l*f*M-u*p*d,this._w=l*f*d-u*p*M;break;case"XZY":this._x=u*f*d-l*p*M,this._y=l*p*d-u*f*M,this._z=l*f*M+u*p*d,this._w=l*f*d+u*p*M;break;default:nt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],f=t[6],d=t[10],u=i+o+d;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(f-c)*p,this._y=(r-l)*p,this._z=(a-s)*p}else if(i>o&&i>d){let p=2*Math.sqrt(1+i-o-d);this._w=(f-c)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+l)/p}else if(o>d){let p=2*Math.sqrt(1+o-i-d);this._w=(r-l)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(c+f)/p}else{let p=2*Math.sqrt(1+d-i-o);this._w=(a-s)/p,this._x=(r+l)/p,this._y=(c+f)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(_t(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,f=t._w;return this._x=i*f+a*o+s*l-r*c,this._y=s*f+a*c+r*o-i*l,this._z=r*f+a*l+i*c-s*o,this._w=a*f-i*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),f=Math.sin(l);c=Math.sin(c*l)/f,t=Math.sin(t*l)/f,this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},vh=class vh{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Du.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Du.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*i),f=2*(o*t-r*s),d=2*(r*i-a*t);return this.x=t+c*l+a*d-o*f,this.y=i+c*f+o*l-r*d,this.z=s+c*d+r*f-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=_t(this.x,e.x,t.x),this.y=_t(this.y,e.y,t.y),this.z=_t(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=_t(this.x,e,t),this.y=_t(this.y,e,t),this.z=_t(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(_t(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return mc.copy(this).projectOnVector(e),this.sub(mc)}reflect(e){return this.sub(mc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(_t(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};vh.prototype.isVector3=!0;var ee=vh,mc=new ee,Du=new Vn,yh=class yh{constructor(e,t,i,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l)}set(e,t,i,s,r,a,o,c,l){let f=this.elements;return f[0]=e,f[1]=s,f[2]=o,f[3]=t,f[4]=r,f[5]=c,f[6]=i,f[7]=a,f[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],f=i[4],d=i[7],u=i[2],p=i[5],M=i[8],P=s[0],x=s[3],h=s[6],b=s[1],A=s[4],S=s[7],R=s[2],C=s[5],I=s[8];return r[0]=a*P+o*b+c*R,r[3]=a*x+o*A+c*C,r[6]=a*h+o*S+c*I,r[1]=l*P+f*b+d*R,r[4]=l*x+f*A+d*C,r[7]=l*h+f*S+d*I,r[2]=u*P+p*b+M*R,r[5]=u*x+p*A+M*C,r[8]=u*h+p*S+M*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],f=e[8];return t*a*f-t*o*l-i*r*f+i*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],f=e[8],d=f*a-o*l,u=o*c-f*r,p=l*r-a*c,M=t*d+i*u+s*p;if(M===0)return this.set(0,0,0,0,0,0,0,0,0);let P=1/M;return e[0]=d*P,e[1]=(s*l-f*i)*P,e[2]=(o*i-s*a)*P,e[3]=u*P,e[4]=(f*t-s*c)*P,e[5]=(s*r-o*t)*P,e[6]=p*P,e[7]=(i*c-l*t)*P,e[8]=(a*t-i*r)*P,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return Os("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(gc.makeScale(e,t)),this}rotate(e){return Os("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(gc.makeRotation(-e)),this}translate(e,t){return Os("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(gc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};yh.prototype.isMatrix3=!0;var ot=yh,gc=new ot,Fu=new ot().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Nu=new ot().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function M0(){let n={enabled:!0,workingColorSpace:ea,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===kt&&(s.r=Gi(s.r),s.g=Gi(s.g),s.b=Gi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===kt&&(s.r=xr(s.r),s.g=xr(s.g),s.b=xr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ei?ta:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Os("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Os("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ea]:{primaries:e,whitePoint:i,transfer:ta,toXYZ:Fu,fromXYZ:Nu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Hn},outputColorSpaceConfig:{drawingBufferColorSpace:Hn}},[Hn]:{primaries:e,whitePoint:i,transfer:kt,toXYZ:Fu,fromXYZ:Nu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Hn}}}),n}var wt=M0();function Gi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function xr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var ir,Co=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{ir===void 0&&(ir=ia("canvas")),ir.width=e.width,ir.height=e.height;let s=ir.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=ir}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ia("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Gi(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Gi(t[i]/255)*255):t[i]=Gi(t[i]);return{data:t,width:e.width,height:e.height}}else return nt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},b0=0,_r=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:b0++}),this.uuid=Ir(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(xc(s[a].image)):r.push(xc(s[a]))}else r=xc(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function xc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Co.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(nt("Texture: Unable to serialize Texture."),{})}var w0=0,vc=new ee,Pn=class n extends Ei{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=wi,s=wi,r=xt,a=pn,o=ln,c=qn,l=n.DEFAULT_ANISOTROPY,f=ei){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:w0++}),this.uuid=Ir(),this.name="",this.source=new _r(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new et(0,0),this.repeat=new et(1,1),this.center=new et(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ot,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(vc).x}get height(){return this.source.getSize(vc).y}get depth(){return this.source.getSize(vc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){nt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){nt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==th)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case To:e.x=e.x-Math.floor(e.x);break;case wi:e.x=e.x<0?0:1;break;case Ao:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case To:e.y=e.y-Math.floor(e.y);break;case wi:e.y=e.y<0?0:1;break;case Ao:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Pn.DEFAULT_IMAGE=null;Pn.DEFAULT_MAPPING=th;Pn.DEFAULT_ANISOTROPY=1;var _h=class _h{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,l=c[0],f=c[4],d=c[8],u=c[1],p=c[5],M=c[9],P=c[2],x=c[6],h=c[10];if(Math.abs(f-u)<.01&&Math.abs(d-P)<.01&&Math.abs(M-x)<.01){if(Math.abs(f+u)<.1&&Math.abs(d+P)<.1&&Math.abs(M+x)<.1&&Math.abs(l+p+h-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let A=(l+1)/2,S=(p+1)/2,R=(h+1)/2,C=(f+u)/4,I=(d+P)/4,y=(M+x)/4;return A>S&&A>R?A<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(A),s=C/i,r=I/i):S>R?S<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),i=C/s,r=y/s):R<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),i=I/r,s=y/r),this.set(i,s,r,t),this}let b=Math.sqrt((x-M)*(x-M)+(d-P)*(d-P)+(u-f)*(u-f));return Math.abs(b)<.001&&(b=1),this.x=(x-M)/b,this.y=(d-P)/b,this.z=(u-f)/b,this.w=Math.acos((l+p+h-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=_t(this.x,e.x,t.x),this.y=_t(this.y,e.y,t.y),this.z=_t(this.z,e.z,t.z),this.w=_t(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=_t(this.x,e,t),this.y=_t(this.y,e,t),this.z=_t(this.z,e,t),this.w=_t(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(_t(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};_h.prototype.isVector4=!0;var St=_h,Po=class extends Ei{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new St(0,0,e,t),this.scissorTest=!1,this.viewport=new St(0,0,e,t),this.textures=[];let s={width:e,height:t,depth:i.depth},r=new Pn(s),a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:xt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new _r(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pt=class extends Po{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},sa=class extends Pn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=fn,this.minFilter=fn,this.wrapR=wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Io=class extends Pn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=fn,this.minFilter=fn,this.wrapR=wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Yo=class Yo{constructor(e,t,i,s,r,a,o,c,l,f,d,u,p,M,P,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l,f,d,u,p,M,P,x)}set(e,t,i,s,r,a,o,c,l,f,d,u,p,M,P,x){let h=this.elements;return h[0]=e,h[4]=t,h[8]=i,h[12]=s,h[1]=r,h[5]=a,h[9]=o,h[13]=c,h[2]=l,h[6]=f,h[10]=d,h[14]=u,h[3]=p,h[7]=M,h[11]=P,h[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Yo().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/sr.setFromMatrixColumn(e,0).length(),r=1/sr.setFromMatrixColumn(e,1).length(),a=1/sr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),l=Math.sin(s),f=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let u=a*f,p=a*d,M=o*f,P=o*d;t[0]=c*f,t[4]=-c*d,t[8]=l,t[1]=p+M*l,t[5]=u-P*l,t[9]=-o*c,t[2]=P-u*l,t[6]=M+p*l,t[10]=a*c}else if(e.order==="YXZ"){let u=c*f,p=c*d,M=l*f,P=l*d;t[0]=u+P*o,t[4]=M*o-p,t[8]=a*l,t[1]=a*d,t[5]=a*f,t[9]=-o,t[2]=p*o-M,t[6]=P+u*o,t[10]=a*c}else if(e.order==="ZXY"){let u=c*f,p=c*d,M=l*f,P=l*d;t[0]=u-P*o,t[4]=-a*d,t[8]=M+p*o,t[1]=p+M*o,t[5]=a*f,t[9]=P-u*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let u=a*f,p=a*d,M=o*f,P=o*d;t[0]=c*f,t[4]=M*l-p,t[8]=u*l+P,t[1]=c*d,t[5]=P*l+u,t[9]=p*l-M,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let u=a*c,p=a*l,M=o*c,P=o*l;t[0]=c*f,t[4]=P-u*d,t[8]=M*d+p,t[1]=d,t[5]=a*f,t[9]=-o*f,t[2]=-l*f,t[6]=p*d+M,t[10]=u-P*d}else if(e.order==="XZY"){let u=a*c,p=a*l,M=o*c,P=o*l;t[0]=c*f,t[4]=-d,t[8]=l*f,t[1]=u*d+P,t[5]=a*f,t[9]=p*d-M,t[2]=M*d-p,t[6]=o*f,t[10]=P*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(S0,e,E0)}lookAt(e,t,i){let s=this.elements;return Bn.subVectors(e,t),Bn.lengthSq()===0&&(Bn.z=1),Bn.normalize(),Qi.crossVectors(i,Bn),Qi.lengthSq()===0&&(Math.abs(i.z)===1?Bn.x+=1e-4:Bn.z+=1e-4,Bn.normalize(),Qi.crossVectors(i,Bn)),Qi.normalize(),Ka.crossVectors(Bn,Qi),s[0]=Qi.x,s[4]=Ka.x,s[8]=Bn.x,s[1]=Qi.y,s[5]=Ka.y,s[9]=Bn.y,s[2]=Qi.z,s[6]=Ka.z,s[10]=Bn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],f=i[1],d=i[5],u=i[9],p=i[13],M=i[2],P=i[6],x=i[10],h=i[14],b=i[3],A=i[7],S=i[11],R=i[15],C=s[0],I=s[4],y=s[8],v=s[12],T=s[1],E=s[5],g=s[9],w=s[13],m=s[2],_=s[6],L=s[10],D=s[14],N=s[3],F=s[7],O=s[11],k=s[15];return r[0]=a*C+o*T+c*m+l*N,r[4]=a*I+o*E+c*_+l*F,r[8]=a*y+o*g+c*L+l*O,r[12]=a*v+o*w+c*D+l*k,r[1]=f*C+d*T+u*m+p*N,r[5]=f*I+d*E+u*_+p*F,r[9]=f*y+d*g+u*L+p*O,r[13]=f*v+d*w+u*D+p*k,r[2]=M*C+P*T+x*m+h*N,r[6]=M*I+P*E+x*_+h*F,r[10]=M*y+P*g+x*L+h*O,r[14]=M*v+P*w+x*D+h*k,r[3]=b*C+A*T+S*m+R*N,r[7]=b*I+A*E+S*_+R*F,r[11]=b*y+A*g+S*L+R*O,r[15]=b*v+A*w+S*D+R*k,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],f=e[2],d=e[6],u=e[10],p=e[14],M=e[3],P=e[7],x=e[11],h=e[15],b=c*p-l*u,A=o*p-l*d,S=o*u-c*d,R=a*p-l*f,C=a*u-c*f,I=a*d-o*f;return t*(P*b-x*A+h*S)-i*(M*b-x*R+h*C)+s*(M*A-P*R+h*I)-r*(M*S-P*C+x*I)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],f=e[10];return t*(a*f-o*l)-i*(r*f-o*c)+s*(r*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],f=e[8],d=e[9],u=e[10],p=e[11],M=e[12],P=e[13],x=e[14],h=e[15],b=t*o-i*a,A=t*c-s*a,S=t*l-r*a,R=i*c-s*o,C=i*l-r*o,I=s*l-r*c,y=f*P-d*M,v=f*x-u*M,T=f*h-p*M,E=d*x-u*P,g=d*h-p*P,w=u*h-p*x,m=b*w-A*g+S*E+R*T-C*v+I*y;if(m===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let _=1/m;return e[0]=(o*w-c*g+l*E)*_,e[1]=(s*g-i*w-r*E)*_,e[2]=(P*I-x*C+h*R)*_,e[3]=(u*C-d*I-p*R)*_,e[4]=(c*T-a*w-l*v)*_,e[5]=(t*w-s*T+r*v)*_,e[6]=(x*S-M*I-h*A)*_,e[7]=(f*I-u*S+p*A)*_,e[8]=(a*g-o*T+l*y)*_,e[9]=(i*T-t*g-r*y)*_,e[10]=(M*C-P*S+h*b)*_,e[11]=(d*S-f*C-p*b)*_,e[12]=(o*v-a*E-c*y)*_,e[13]=(t*E-i*v+s*y)*_,e[14]=(P*A-M*R-x*b)*_,e[15]=(f*R-d*A+u*b)*_,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,c=e.z,l=r*a,f=r*o;return this.set(l*a+i,l*o-s*c,l*c+s*o,0,l*o+s*c,f*o+i,f*c-s*a,0,l*c-s*o,f*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,f=a+a,d=o+o,u=r*l,p=r*f,M=r*d,P=a*f,x=a*d,h=o*d,b=c*l,A=c*f,S=c*d,R=i.x,C=i.y,I=i.z;return s[0]=(1-(P+h))*R,s[1]=(p+S)*R,s[2]=(M-A)*R,s[3]=0,s[4]=(p-S)*C,s[5]=(1-(u+h))*C,s[6]=(x+b)*C,s[7]=0,s[8]=(M+A)*I,s[9]=(x-b)*I,s[10]=(1-(u+P))*I,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=sr.set(s[0],s[1],s[2]).length(),o=sr.set(s[4],s[5],s[6]).length(),c=sr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),ui.copy(this);let l=1/a,f=1/o,d=1/c;return ui.elements[0]*=l,ui.elements[1]*=l,ui.elements[2]*=l,ui.elements[4]*=f,ui.elements[5]*=f,ui.elements[6]*=f,ui.elements[8]*=d,ui.elements[9]*=d,ui.elements[10]*=d,t.setFromRotationMatrix(ui),i.x=a,i.y=o,i.z=c,this}makePerspective(e,t,i,s,r,a,o=mi,c=!1){let l=this.elements,f=2*r/(t-e),d=2*r/(i-s),u=(t+e)/(t-e),p=(i+s)/(i-s),M,P;if(c)M=r/(a-r),P=a*r/(a-r);else if(o===mi)M=-(a+r)/(a-r),P=-2*a*r/(a-r);else if(o===na)M=-a/(a-r),P=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=f,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=d,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=M,l[14]=P,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=mi,c=!1){let l=this.elements,f=2/(t-e),d=2/(i-s),u=-(t+e)/(t-e),p=-(i+s)/(i-s),M,P;if(c)M=1/(a-r),P=a/(a-r);else if(o===mi)M=-2/(a-r),P=-(a+r)/(a-r);else if(o===na)M=-1/(a-r),P=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=f,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=d,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=M,l[14]=P,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Yo.prototype.isMatrix4=!0;var jt=Yo,sr=new ee,ui=new jt,S0=new ee(0,0,0),E0=new ee(1,1,1),Qi=new ee,Ka=new ee,Bn=new ee,Uu=new jt,ku=new Vn,Ti=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],f=s[9],d=s[2],u=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(_t(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-_t(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(_t(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-_t(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(_t(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-_t(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-f,p),this._y=0);break;default:nt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Uu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Uu,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ku.setFromEuler(this),this.setFromQuaternion(ku,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ti.DEFAULT_ORDER="XYZ";var ra=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},T0=0,Ou=new ee,rr=new Vn,ki=new jt,ja=new ee,$r=new ee,A0=new ee,R0=new Vn,Bu=new ee(1,0,0),zu=new ee(0,1,0),Hu=new ee(0,0,1),Vu={type:"added"},C0={type:"removed"},ar={type:"childadded",child:null},yc={type:"childremoved",child:null},Jn=class n extends Ei{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:T0++}),this.uuid=Ir(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new ee,t=new Ti,i=new Vn,s=new ee(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new jt},normalMatrix:{value:new ot}}),this.matrix=new jt,this.matrixWorld=new jt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ra,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return rr.setFromAxisAngle(e,t),this.quaternion.multiply(rr),this}rotateOnWorldAxis(e,t){return rr.setFromAxisAngle(e,t),this.quaternion.premultiply(rr),this}rotateX(e){return this.rotateOnAxis(Bu,e)}rotateY(e){return this.rotateOnAxis(zu,e)}rotateZ(e){return this.rotateOnAxis(Hu,e)}translateOnAxis(e,t){return Ou.copy(e).applyQuaternion(this.quaternion),this.position.add(Ou.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Bu,e)}translateY(e){return this.translateOnAxis(zu,e)}translateZ(e){return this.translateOnAxis(Hu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ki.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?ja.copy(e):ja.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),$r.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ki.lookAt($r,ja,this.up):ki.lookAt(ja,$r,this.up),this.quaternion.setFromRotationMatrix(ki),s&&(ki.extractRotation(s.matrixWorld),rr.setFromRotationMatrix(ki),this.quaternion.premultiply(rr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(rt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Vu),ar.child=e,this.dispatchEvent(ar),ar.child=null):rt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(C0),yc.child=e,this.dispatchEvent(yc),yc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ki.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ki.multiply(e.parent.matrixWorld)),e.applyMatrix4(ki),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Vu),ar.child=e,this.dispatchEvent(ar),ar.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($r,e,A0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($r,R0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,f=c.length;l<f;l++){let d=c[l];r(e.shapes,d)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),f=a(e.images),d=a(e.shapes),u=a(e.skeletons),p=a(e.animations),M=a(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),f.length>0&&(i.images=f),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),p.length>0&&(i.animations=p),M.length>0&&(i.nodes=M)}return i.object=s,i;function a(o){let c=[];for(let l in o){let f=o[l];delete f.metadata,c.push(f)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Jn.DEFAULT_UP=new ee(0,1,0);Jn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Jn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ks=class extends Jn{constructor(){super(),this.isGroup=!0,this.type="Group"}},P0={type:"move"},Mr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ks,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ks,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ee,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ee),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ks,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ee,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ee,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let P of e.hand.values()){let x=t.getJointPose(P,i),h=this._getHandJoint(l,P);x!==null&&(h.matrix.fromArray(x.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=x.radius),h.visible=x!==null}let f=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=f.position.distanceTo(d.position),p=.02,M=.005;l.inputState.pinching&&u>p+M?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=p-M&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(P0)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new ks;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Df={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},es={h:0,s:0,l:0},Qa={h:0,s:0,l:0};function _c(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var vt=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Hn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,wt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=wt.workingColorSpace){return this.r=e,this.g=t,this.b=i,wt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=wt.workingColorSpace){if(e=uh(e,1),t=_t(t,0,1),i=_t(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=_c(a,r,e+1/3),this.g=_c(a,r,e),this.b=_c(a,r,e-1/3)}return wt.colorSpaceToWorking(this,s),this}setStyle(e,t=Hn){function i(r){r!==void 0&&parseFloat(r)<1&&nt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:nt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);nt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Hn){let i=Df[e.toLowerCase()];return i!==void 0?this.setHex(i,t):nt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Gi(e.r),this.g=Gi(e.g),this.b=Gi(e.b),this}copyLinearToSRGB(e){return this.r=xr(e.r),this.g=xr(e.g),this.b=xr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Hn){return wt.workingToColorSpace(Sn.copy(this),e),Math.round(_t(Sn.r*255,0,255))*65536+Math.round(_t(Sn.g*255,0,255))*256+Math.round(_t(Sn.b*255,0,255))}getHexString(e=Hn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=wt.workingColorSpace){wt.workingToColorSpace(Sn.copy(this),t);let i=Sn.r,s=Sn.g,r=Sn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),c,l,f=(o+a)/2;if(o===a)c=0,l=0;else{let d=a-o;switch(l=f<=.5?d/(a+o):d/(2-a-o),a){case i:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-i)/d+2;break;case r:c=(i-s)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=f,e}getRGB(e,t=wt.workingColorSpace){return wt.workingToColorSpace(Sn.copy(this),t),e.r=Sn.r,e.g=Sn.g,e.b=Sn.b,e}getStyle(e=Hn){wt.workingToColorSpace(Sn.copy(this),e);let t=Sn.r,i=Sn.g,s=Sn.b;return e!==Hn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(es),this.setHSL(es.h+e,es.s+t,es.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(es),e.getHSL(Qa);let i=jr(es.h,Qa.h,t),s=jr(es.s,Qa.s,t),r=jr(es.l,Qa.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Sn=new vt;vt.NAMES=Df;var Wt=class extends Jn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ti,this.environmentIntensity=1,this.environmentRotation=new Ti,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},fi=new ee,Oi=new ee,Mc=new ee,Bi=new ee,or=new ee,lr=new ee,Gu=new ee,bc=new ee,wc=new ee,Sc=new ee,Ec=new St,Tc=new St,Ac=new St,ss=class n{constructor(e=new ee,t=new ee,i=new ee){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),fi.subVectors(e,t),s.cross(fi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){fi.subVectors(s,t),Oi.subVectors(i,t),Mc.subVectors(e,t);let a=fi.dot(fi),o=fi.dot(Oi),c=fi.dot(Mc),l=Oi.dot(Oi),f=Oi.dot(Mc),d=a*l-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,p=(l*c-o*f)*u,M=(a*f-o*c)*u;return r.set(1-p-M,M,p)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Bi)===null?!1:Bi.x>=0&&Bi.y>=0&&Bi.x+Bi.y<=1}static getInterpolation(e,t,i,s,r,a,o,c){return this.getBarycoord(e,t,i,s,Bi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Bi.x),c.addScaledVector(a,Bi.y),c.addScaledVector(o,Bi.z),c)}static getInterpolatedAttribute(e,t,i,s,r,a){return Ec.setScalar(0),Tc.setScalar(0),Ac.setScalar(0),Ec.fromBufferAttribute(e,t),Tc.fromBufferAttribute(e,i),Ac.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Ec,r.x),a.addScaledVector(Tc,r.y),a.addScaledVector(Ac,r.z),a}static isFrontFacing(e,t,i,s){return fi.subVectors(i,t),Oi.subVectors(e,t),fi.cross(Oi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return fi.subVectors(this.c,this.b),Oi.subVectors(this.a,this.b),fi.cross(Oi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;or.subVectors(s,i),lr.subVectors(r,i),bc.subVectors(e,i);let c=or.dot(bc),l=lr.dot(bc);if(c<=0&&l<=0)return t.copy(i);wc.subVectors(e,s);let f=or.dot(wc),d=lr.dot(wc);if(f>=0&&d<=f)return t.copy(s);let u=c*d-f*l;if(u<=0&&c>=0&&f<=0)return a=c/(c-f),t.copy(i).addScaledVector(or,a);Sc.subVectors(e,r);let p=or.dot(Sc),M=lr.dot(Sc);if(M>=0&&p<=M)return t.copy(r);let P=p*l-c*M;if(P<=0&&l>=0&&M<=0)return o=l/(l-M),t.copy(i).addScaledVector(lr,o);let x=f*M-p*d;if(x<=0&&d-f>=0&&p-M>=0)return Gu.subVectors(r,s),o=(d-f)/(d-f+(p-M)),t.copy(s).addScaledVector(Gu,o);let h=1/(x+P+u);return a=P*h,o=u*h,t.copy(i).addScaledVector(or,a).addScaledVector(lr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},rs=class{constructor(e=new ee(1/0,1/0,1/0),t=new ee(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(di.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(di.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=di.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,di):di.fromBufferAttribute(r,a),di.applyMatrix4(e.matrixWorld),this.expandByPoint(di);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),eo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),eo.copy(i.boundingBox)),eo.applyMatrix4(e.matrixWorld),this.union(eo)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,di),di.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Yr),to.subVectors(this.max,Yr),cr.subVectors(e.a,Yr),hr.subVectors(e.b,Yr),ur.subVectors(e.c,Yr),ts.subVectors(hr,cr),ns.subVectors(ur,hr),Ds.subVectors(cr,ur);let t=[0,-ts.z,ts.y,0,-ns.z,ns.y,0,-Ds.z,Ds.y,ts.z,0,-ts.x,ns.z,0,-ns.x,Ds.z,0,-Ds.x,-ts.y,ts.x,0,-ns.y,ns.x,0,-Ds.y,Ds.x,0];return!Rc(t,cr,hr,ur,to)||(t=[1,0,0,0,1,0,0,0,1],!Rc(t,cr,hr,ur,to))?!1:(no.crossVectors(ts,ns),t=[no.x,no.y,no.z],Rc(t,cr,hr,ur,to))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,di).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(di).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(zi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),zi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),zi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),zi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),zi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),zi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),zi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),zi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(zi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},zi=[new ee,new ee,new ee,new ee,new ee,new ee,new ee,new ee],di=new ee,eo=new rs,cr=new ee,hr=new ee,ur=new ee,ts=new ee,ns=new ee,Ds=new ee,Yr=new ee,to=new ee,no=new ee,Fs=new ee;function Rc(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Fs.fromArray(n,r);let o=s.x*Math.abs(Fs.x)+s.y*Math.abs(Fs.y)+s.z*Math.abs(Fs.z),c=e.dot(Fs),l=t.dot(Fs),f=i.dot(Fs);if(Math.max(-Math.max(c,l,f),Math.min(c,l,f))>o)return!1}return!0}var Vi=I0();function I0(){let n=new ArrayBuffer(4),e=new Float32Array(n),t=new Uint32Array(n),i=new Uint32Array(512),s=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(i[c]=0,i[c|256]=32768,s[c]=24,s[c|256]=24):l<-14?(i[c]=1024>>-l-14,i[c|256]=1024>>-l-14|32768,s[c]=-l-1,s[c|256]=-l-1):l<=15?(i[c]=l+15<<10,i[c|256]=l+15<<10|32768,s[c]=13,s[c|256]=13):l<128?(i[c]=31744,i[c|256]=64512,s[c]=24,s[c|256]=24):(i[c]=31744,i[c|256]=64512,s[c]=13,s[c|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,f=0;for(;(l&8388608)===0;)l<<=1,f-=8388608;l&=-8388609,f+=947912704,r[c]=l|f}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)a[c]=c<<23;a[31]=1199570944,a[32]=2147483648;for(let c=33;c<63;++c)a[c]=2147483648+(c-32<<23);a[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(o[c]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function L0(n){Math.abs(n)>65504&&nt("DataUtils.toHalfFloat(): Value out of range."),n=_t(n,-65504,65504),Vi.floatView[0]=n;let e=Vi.uint32View[0],t=e>>23&511;return Vi.baseTable[t]+((e&8388607)>>Vi.shiftTable[t])}function D0(n){let e=n>>10;return Vi.uint32View[0]=Vi.mantissaTable[Vi.offsetTable[e]+(n&1023)]+Vi.exponentTable[e],Vi.floatView[0]}var Kn=class{static toHalfFloat(e){return L0(e)}static fromHalfFloat(e){return D0(e)}},sn=new ee,io=new et,F0=0,xn=class extends Ei{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:F0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Rf,this.updateRanges=[],this.gpuType=Dn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)io.fromBufferAttribute(this,t),io.applyMatrix3(e),this.setXY(t,io.x,io.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)sn.fromBufferAttribute(this,t),sn.applyMatrix3(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)sn.fromBufferAttribute(this,t),sn.applyMatrix4(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)sn.fromBufferAttribute(this,t),sn.applyNormalMatrix(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)sn.fromBufferAttribute(this,t),sn.transformDirection(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=gr(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Cn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=gr(t,this.array)),t}setX(e,t){return this.normalized&&(t=Cn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=gr(t,this.array)),t}setY(e,t){return this.normalized&&(t=Cn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=gr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Cn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=gr(t,this.array)),t}setW(e,t){return this.normalized&&(t=Cn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Cn(t,this.array),i=Cn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=Cn(t,this.array),i=Cn(i,this.array),s=Cn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=Cn(t,this.array),i=Cn(i,this.array),s=Cn(s,this.array),r=Cn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}};var aa=class extends xn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var oa=class extends xn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var rn=class extends xn{constructor(e,t,i){super(new Float32Array(e),t,i)}},N0=new rs,Zr=new ee,Cc=new ee,br=class{constructor(e=new ee,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):N0.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Zr.subVectors(e,this.center);let t=Zr.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Zr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Cc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Zr.copy(e.center).add(Cc)),this.expandByPoint(Zr.copy(e.center).sub(Cc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},U0=0,Zn=new jt,Pc=new Jn,fr=new ee,zn=new rs,Jr=new rs,un=new ee,vn=class n extends Ei{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:U0++}),this.uuid=Ir(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(i0(e)?oa:aa)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ot().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Zn.makeRotationFromQuaternion(e),this.applyMatrix4(Zn),this}rotateX(e){return Zn.makeRotationX(e),this.applyMatrix4(Zn),this}rotateY(e){return Zn.makeRotationY(e),this.applyMatrix4(Zn),this}rotateZ(e){return Zn.makeRotationZ(e),this.applyMatrix4(Zn),this}translate(e,t,i){return Zn.makeTranslation(e,t,i),this.applyMatrix4(Zn),this}scale(e,t,i){return Zn.makeScale(e,t,i),this.applyMatrix4(Zn),this}lookAt(e){return Pc.lookAt(e),Pc.updateMatrix(),this.applyMatrix4(Pc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fr).negate(),this.translate(fr.x,fr.y,fr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new rn(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&nt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new rs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){rt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ee(-1/0,-1/0,-1/0),new ee(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];zn.setFromBufferAttribute(r),this.morphTargetsRelative?(un.addVectors(this.boundingBox.min,zn.min),this.boundingBox.expandByPoint(un),un.addVectors(this.boundingBox.max,zn.max),this.boundingBox.expandByPoint(un)):(this.boundingBox.expandByPoint(zn.min),this.boundingBox.expandByPoint(zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&rt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new br);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){rt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ee,1/0);return}if(e){let i=this.boundingSphere.center;if(zn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Jr.setFromBufferAttribute(o),this.morphTargetsRelative?(un.addVectors(zn.min,Jr.min),zn.expandByPoint(un),un.addVectors(zn.max,Jr.max),zn.expandByPoint(un)):(zn.expandByPoint(Jr.min),zn.expandByPoint(Jr.max))}zn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)un.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(un));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,f=o.count;l<f;l++)un.fromBufferAttribute(o,l),c&&(fr.fromBufferAttribute(e,l),un.add(fr)),s=Math.max(s,i.distanceToSquared(un))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&rt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){rt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new xn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],c=[];for(let y=0;y<i.count;y++)o[y]=new ee,c[y]=new ee;let l=new ee,f=new ee,d=new ee,u=new et,p=new et,M=new et,P=new ee,x=new ee;function h(y,v,T){l.fromBufferAttribute(i,y),f.fromBufferAttribute(i,v),d.fromBufferAttribute(i,T),u.fromBufferAttribute(r,y),p.fromBufferAttribute(r,v),M.fromBufferAttribute(r,T),f.sub(l),d.sub(l),p.sub(u),M.sub(u);let E=1/(p.x*M.y-M.x*p.y);isFinite(E)&&(P.copy(f).multiplyScalar(M.y).addScaledVector(d,-p.y).multiplyScalar(E),x.copy(d).multiplyScalar(p.x).addScaledVector(f,-M.x).multiplyScalar(E),o[y].add(P),o[v].add(P),o[T].add(P),c[y].add(x),c[v].add(x),c[T].add(x))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let y=0,v=b.length;y<v;++y){let T=b[y],E=T.start,g=T.count;for(let w=E,m=E+g;w<m;w+=3)h(e.getX(w+0),e.getX(w+1),e.getX(w+2))}let A=new ee,S=new ee,R=new ee,C=new ee;function I(y){R.fromBufferAttribute(s,y),C.copy(R);let v=o[y];A.copy(v),A.sub(R.multiplyScalar(R.dot(v))).normalize(),S.crossVectors(C,v);let E=S.dot(c[y])<0?-1:1;a.setXYZW(y,A.x,A.y,A.z,E)}for(let y=0,v=b.length;y<v;++y){let T=b[y],E=T.start,g=T.count;for(let w=E,m=E+g;w<m;w+=3)I(e.getX(w+0)),I(e.getX(w+1)),I(e.getX(w+2))}this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new xn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,p=i.count;u<p;u++)i.setXYZ(u,0,0,0);let s=new ee,r=new ee,a=new ee,o=new ee,c=new ee,l=new ee,f=new ee,d=new ee;if(e)for(let u=0,p=e.count;u<p;u+=3){let M=e.getX(u+0),P=e.getX(u+1),x=e.getX(u+2);s.fromBufferAttribute(t,M),r.fromBufferAttribute(t,P),a.fromBufferAttribute(t,x),f.subVectors(a,r),d.subVectors(s,r),f.cross(d),o.fromBufferAttribute(i,M),c.fromBufferAttribute(i,P),l.fromBufferAttribute(i,x),o.add(f),c.add(f),l.add(f),i.setXYZ(M,o.x,o.y,o.z),i.setXYZ(P,c.x,c.y,c.z),i.setXYZ(x,l.x,l.y,l.z)}else for(let u=0,p=t.count;u<p;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),f.subVectors(a,r),d.subVectors(s,r),f.cross(d),i.setXYZ(u+0,f.x,f.y,f.z),i.setXYZ(u+1,f.x,f.y,f.z),i.setXYZ(u+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)un.fromBufferAttribute(e,t),un.normalize(),e.setXYZ(t,un.x,un.y,un.z)}toNonIndexed(){function e(o,c){let l=o.array,f=o.itemSize,d=o.normalized,u=new l.constructor(c.length*f),p=0,M=0;for(let P=0,x=c.length;P<x;P++){o.isInterleavedBufferAttribute?p=c[P]*o.data.stride+o.offset:p=c[P]*f;for(let h=0;h<f;h++)u[M++]=l[p++]}return new xn(u,f,d)}if(this.index===null)return nt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,i);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let f=0,d=l.length;f<d;f++){let u=l[f],p=e(u,i);c.push(p)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],f=[];for(let d=0,u=l.length;d<u;d++){let p=l[d];f.push(p.toJSON(e.data))}f.length>0&&(s[c]=f,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let l in s){let f=s[l];this.setAttribute(l,f.clone(t))}let r=e.morphAttributes;for(let l in r){let f=[],d=r[l];for(let u=0,p=d.length;u<p;u++)f.push(d[u].clone(t));this.morphAttributes[l]=f}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,f=a.length;l<f;l++){let d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Ic=new ee,k0=new ee,O0=new ot,pi=class{constructor(e=new ee(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Ic.subVectors(i,t).cross(k0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(Ic),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||O0.getNormalMatrix(e),s=this.coplanarPoint(Ic).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},B0=0,zs=class extends Ei{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:B0++}),this.uuid=Ir(),this.name="",this.type="Material",this.blending=Rr,this.side=cs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=qc,this.blendDst=Xc,this.blendEquation=gi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new vt(0,0,0),this.blendAlpha=0,this.depthFunc=vr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Mf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=vo,this.stencilZFail=vo,this.stencilZPass=vo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){nt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){nt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new vt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new pi().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new et().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new et().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Hi=new ee,Lc=new ee,so=new ee,ro=new ee,Lo=class{constructor(e=new ee,t=new ee(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Hi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Hi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Hi.copy(this.origin).addScaledVector(this.direction,t),Hi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Lc.copy(e).add(t).multiplyScalar(.5),so.copy(t).sub(e).normalize(),ro.copy(this.origin).sub(Lc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(so),o=ro.dot(this.direction),c=-ro.dot(so),l=ro.lengthSq(),f=Math.abs(1-a*a),d,u,p,M;if(f>0)if(d=a*c-o,u=a*o-c,M=r*f,d>=0)if(u>=-M)if(u<=M){let P=1/f;d*=P,u*=P,p=d*(d+a*u+2*o)+u*(a*d+u+2*c)+l}else u=r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*c)+l;else u=-r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*c)+l;else u<=-M?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-c),r),p=-d*d+u*(u+2*c)+l):u<=M?(d=0,u=Math.min(Math.max(-r,-c),r),p=u*(u+2*c)+l):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-c),r),p=-d*d+u*(u+2*c)+l);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Lc).addScaledVector(so,u),p}intersectSphere(e,t){if(e.radius<0)return null;Hi.subVectors(e.center,this.origin);let i=Hi.dot(this.direction),s=Hi.dot(Hi)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,c,l=1/this.direction.x,f=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(i=(e.min.x-u.x)*l,s=(e.max.x-u.x)*l):(i=(e.max.x-u.x)*l,s=(e.min.x-u.x)*l),f>=0?(r=(e.min.y-u.y)*f,a=(e.max.y-u.y)*f):(r=(e.max.y-u.y)*f,a=(e.min.y-u.y)*f),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-u.z)*d,c=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,c=(e.min.z-u.z)*d),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Hi)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,f=o.z,d=e.x-a.x,u=e.y-a.y,p=e.z-a.z,M=t.x-a.x,P=t.y-a.y,x=t.z-a.z,h=i.x-a.x,b=i.y-a.y,A=i.z-a.z,S=Math.abs(c),R=Math.abs(l),C=Math.abs(f),I,y,v,T,E,g,w,m,_,L,D,N;if(S>=R&&S>=C?(v=c,g=d,_=M,N=h,c>=0?(I=l,y=f,T=u,E=p,w=P,m=x,L=b,D=A):(I=f,y=l,T=p,E=u,w=x,m=P,L=A,D=b)):R>=C?(v=l,g=u,_=P,N=b,l>=0?(I=f,y=c,T=p,E=d,w=x,m=M,L=A,D=h):(I=c,y=f,T=d,E=p,w=M,m=x,L=h,D=A)):(v=f,g=p,_=x,N=A,f>=0?(I=c,y=l,T=d,E=u,w=M,m=P,L=h,D=b):(I=l,y=c,T=u,E=d,w=P,m=M,L=b,D=h)),v===0)return null;let F=I/v,O=y/v,k=1/v,W=T-F*g,G=E-O*g,H=w-F*_,q=m-O*_,$=L-F*N,z=D-O*N,X=$*q-z*H,Q=W*z-G*$,re=H*G-q*W;if(s){if(X<0||Q<0||re<0)return null}else if((X<0||Q<0||re<0)&&(X>0||Q>0||re>0))return null;let ne=X+Q+re;if(ne===0)return null;let pe=k*(X*g+Q*_+re*N);return(ne>0?pe<0:pe>0)?null:this.at(pe/ne,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},la=class extends zs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ti,this.combine=$c,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Wu=new jt,Ns=new Lo,ao=new br,qu=new ee,oo=new ee,lo=new ee,co=new ee,Dc=new ee,ho=new ee,Xu=new ee,uo=new ee,ft=class extends Jn{constructor(e=new vn,t=new la){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){ho.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let f=o[c],d=r[c];f!==0&&(Dc.fromBufferAttribute(d,e),a?ho.addScaledVector(Dc,f):ho.addScaledVector(Dc.sub(t),f))}t.add(ho)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ao.copy(i.boundingSphere),ao.applyMatrix4(r),Ns.copy(e.ray).recast(e.near),!(ao.containsPoint(Ns.origin)===!1&&(Ns.intersectSphere(ao,qu)===null||Ns.origin.distanceToSquared(qu)>(e.far-e.near)**2))&&(Wu.copy(r).invert(),Ns.copy(e.ray).applyMatrix4(Wu),!(i.boundingBox!==null&&Ns.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Ns)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,f=r.attributes.uv1,d=r.attributes.normal,u=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let M=0,P=u.length;M<P;M++){let x=u[M],h=a[x.materialIndex],b=Math.max(x.start,p.start),A=Math.min(o.count,Math.min(x.start+x.count,p.start+p.count));for(let S=b,R=A;S<R;S+=3){let C=o.getX(S),I=o.getX(S+1),y=o.getX(S+2);s=fo(this,h,e,i,l,f,d,C,I,y),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let M=Math.max(0,p.start),P=Math.min(o.count,p.start+p.count);for(let x=M,h=P;x<h;x+=3){let b=o.getX(x),A=o.getX(x+1),S=o.getX(x+2);s=fo(this,a,e,i,l,f,d,b,A,S),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let M=0,P=u.length;M<P;M++){let x=u[M],h=a[x.materialIndex],b=Math.max(x.start,p.start),A=Math.min(c.count,Math.min(x.start+x.count,p.start+p.count));for(let S=b,R=A;S<R;S+=3){let C=S,I=S+1,y=S+2;s=fo(this,h,e,i,l,f,d,C,I,y),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let M=Math.max(0,p.start),P=Math.min(c.count,p.start+p.count);for(let x=M,h=P;x<h;x+=3){let b=x,A=x+1,S=x+2;s=fo(this,a,e,i,l,f,d,b,A,S),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}}};function z0(n,e,t,i,s,r,a,o){let c;if(e.side===In?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,e.side===cs,o),c===null)return null;uo.copy(o),uo.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(uo);return l<t.near||l>t.far?null:{distance:l,point:uo.clone(),object:n}}function fo(n,e,t,i,s,r,a,o,c,l){n.getVertexPosition(o,oo),n.getVertexPosition(c,lo),n.getVertexPosition(l,co);let f=z0(n,e,t,i,oo,lo,co,Xu);if(f){let d=new ee;ss.getBarycoord(Xu,oo,lo,co,d),s&&(f.uv=ss.getInterpolatedAttribute(s,o,c,l,d,new et)),r&&(f.uv1=ss.getInterpolatedAttribute(r,o,c,l,d,new et)),a&&(f.normal=ss.getInterpolatedAttribute(a,o,c,l,d,new ee),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));let u={a:o,b:c,c:l,normal:new ee,materialIndex:0};ss.getNormal(oo,lo,co,u.normal),f.face=u,f.barycoord=d}return f}var jn=class extends Pn{constructor(e=null,t=1,i=1,s,r,a,o,c,l=fn,f=fn,d,u){super(null,a,o,c,l,f,s,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Us=new br,H0=new et(.5,.5),po=new ee,ca=class{constructor(e=new pi,t=new pi,i=new pi,s=new pi,r=new pi,a=new pi){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=mi,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],f=r[4],d=r[5],u=r[6],p=r[7],M=r[8],P=r[9],x=r[10],h=r[11],b=r[12],A=r[13],S=r[14],R=r[15];if(s[0].setComponents(l-a,p-f,h-M,R-b).normalize(),s[1].setComponents(l+a,p+f,h+M,R+b).normalize(),s[2].setComponents(l+o,p+d,h+P,R+A).normalize(),s[3].setComponents(l-o,p-d,h-P,R-A).normalize(),i)s[4].setComponents(c,u,x,S).normalize(),s[5].setComponents(l-c,p-u,h-x,R-S).normalize();else if(s[4].setComponents(l-c,p-u,h-x,R-S).normalize(),t===mi)s[5].setComponents(l+c,p+u,h+x,R+S).normalize();else if(t===na)s[5].setComponents(c,u,x,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Us.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Us.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Us)}intersectsSprite(e){Us.center.set(0,0,0);let t=H0.distanceTo(e.center);return Us.radius=.7071067811865476+t,Us.applyMatrix4(e.matrixWorld),this.intersectsSphere(Us)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(po.x=s.normal.x>0?e.max.x:e.min.x,po.y=s.normal.y>0?e.max.y:e.min.y,po.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(po)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ha=class extends Pn{constructor(e=[],t=us,i,s,r,a,o,c,l,f){super(e,t,i,s,r,a,o,c,l,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},wr=class extends Pn{constructor(e,t,i,s,r,a,o,c,l){super(e,t,i,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ai=class extends Pn{constructor(e,t,i=Xn,s,r,a,o=fn,c=fn,l,f=Si,d=1){if(f!==Si&&f!==fs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,s,r,a,o,c,f,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new _r(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Do=class extends Ai{constructor(e,t=Xn,i=us,s,r,a=fn,o=fn,c,l=Si){let f={width:e,height:e,depth:1},d=[f,f,f,f,f,f];super(e,e,t,i,s,r,a,o,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ua=class extends Pn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Sr=class n extends vn{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],f=[],d=[],u=0,p=0;M("z","y","x",-1,-1,i,t,e,a,r,0),M("z","y","x",1,-1,i,t,-e,a,r,1),M("x","z","y",1,1,e,i,t,s,a,2),M("x","z","y",1,-1,e,i,-t,s,a,3),M("x","y","z",1,-1,e,t,i,s,r,4),M("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new rn(l,3)),this.setAttribute("normal",new rn(f,3)),this.setAttribute("uv",new rn(d,2));function M(P,x,h,b,A,S,R,C,I,y,v){let T=S/I,E=R/y,g=S/2,w=R/2,m=C/2,_=I+1,L=y+1,D=0,N=0,F=new ee;for(let O=0;O<L;O++){let k=O*E-w;for(let W=0;W<_;W++){let G=W*T-g;F[P]=G*b,F[x]=k*A,F[h]=m,l.push(F.x,F.y,F.z),F[P]=0,F[x]=0,F[h]=C>0?1:-1,f.push(F.x,F.y,F.z),d.push(W/I),d.push(1-O/y),D+=1}}for(let O=0;O<y;O++)for(let k=0;k<I;k++){let W=u+k+_*O,G=u+k+_*(O+1),H=u+(k+1)+_*(O+1),q=u+(k+1)+_*O;c.push(W,G,q),c.push(G,H,q),N+=6}o.addGroup(p,N,v),p+=N,u+=D}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Zt=class n extends vn{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),c=Math.floor(s),l=o+1,f=c+1,d=e/o,u=t/c,p=[],M=[],P=[],x=[];for(let h=0;h<f;h++){let b=h*u-a;for(let A=0;A<l;A++){let S=A*d-r;M.push(S,-b,0),P.push(0,0,1),x.push(A/o),x.push(1-h/c)}}for(let h=0;h<c;h++)for(let b=0;b<o;b++){let A=b+l*h,S=b+l*(h+1),R=b+1+l*(h+1),C=b+1+l*h;p.push(A,S,C),p.push(S,R,C)}this.setIndex(p),this.setAttribute("position",new rn(M,3)),this.setAttribute("normal",new rn(P,3)),this.setAttribute("uv",new rn(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var Er=class n extends vn{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(a+o,Math.PI),l=0,f=[],d=new ee,u=new ee,p=[],M=[],P=[],x=[];for(let h=0;h<=i;h++){let b=[],A=h/i,S=a+A*o,R=e*Math.cos(S),C=Math.sqrt(e*e-R*R),I=0;h===0&&a===0?I=.5/t:h===i&&c===Math.PI&&(I=-.5/t);for(let y=0;y<=t;y++){let v=y/t,T=s+v*r;d.x=-C*Math.cos(T),d.y=R,d.z=C*Math.sin(T),M.push(d.x,d.y,d.z),u.copy(d).normalize(),P.push(u.x,u.y,u.z),x.push(v+I,1-A),b.push(l++)}f.push(b)}for(let h=0;h<i;h++)for(let b=0;b<t;b++){let A=f[h][b+1],S=f[h][b],R=f[h+1][b],C=f[h+1][b+1];(h!==0||a>0)&&p.push(A,S,C),(h!==i-1||c<Math.PI)&&p.push(S,R,C)}this.setIndex(p),this.setAttribute("position",new rn(M,3)),this.setAttribute("normal",new rn(P,3)),this.setAttribute("uv",new rn(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function Vs(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if($u(s))s.isRenderTargetTexture?(nt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if($u(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function En(n){let e={};for(let t=0;t<n.length;t++){let i=Vs(n[t]);for(let s in i)e[s]=i[s]}return e}function $u(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function V0(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function dh(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:wt.workingColorSpace}var Ff={clone:Vs,merge:En},G0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,W0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Rt=class extends zs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=G0,this.fragmentShader=W0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Vs(e.uniforms),this.uniformsGroups=V0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new vt().setHex(s.value);break;case"v2":this.uniforms[i].value=new et().fromArray(s.value);break;case"v3":this.uniforms[i].value=new ee().fromArray(s.value);break;case"v4":this.uniforms[i].value=new St().fromArray(s.value);break;case"m3":this.uniforms[i].value=new ot().fromArray(s.value);break;case"m4":this.uniforms[i].value=new jt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Fo=class extends Rt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var No=class extends zs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=yf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Uo=class extends zs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function dr(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Fc(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var as=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ko=class extends as{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Uc,endingEnd:Uc}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case kc:r=e,o=2*t-i;break;case Oc:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case kc:a=e,c=2*i-t;break;case Oc:a=1,c=i+s[1]-s[0];break;default:a=e-1,c=t}let l=(i-t)*.5,f=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-i),this._offsetPrev=r*f,this._offsetNext=a*f}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,f=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,p=this._weightNext,M=(i-t)/(s-t),P=M*M,x=P*M,h=-u*x+2*u*P-u*M,b=(1+u)*x+(-1.5-2*u)*P+(-.5+u)*M+1,A=(-1-p)*x+(1.5+p)*P+.5*M,S=p*x-p*P;for(let R=0;R!==o;++R)r[R]=h*a[f+R]+b*a[l+R]+A*a[c+R]+S*a[d+R];return r}},Oo=class extends as{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,f=(i-t)/(s-t),d=1-f;for(let u=0;u!==o;++u)r[u]=a[l+u]*d+a[c+u]*f;return r}},Bo=class extends as{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},zo=class extends as{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,f=this.inTangents,d=this.outTangents;if(!f||!d){let M=(i-t)/(s-t),P=1-M;for(let x=0;x!==o;++x)r[x]=a[l+x]*P+a[c+x]*M;return r}let u=o*2,p=e-1;for(let M=0;M!==o;++M){let P=a[l+M],x=a[c+M],h=p*u+M*2,b=d[h],A=d[h+1],S=e*u+M*2,R=f[S],C=f[S+1],I=X0(i,t,b,R,s);r[M]=Nf(I,P,A,C,x)}return r}};function Nf(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function q0(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function X0(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=Nf(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let c=q0(r,e,t,i,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var Gn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=dr(t,this.TimeBufferType),this.values=dr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:dr(e.times,Array),values:dr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),Fc(e.settings)&&(i.settings={inTangents:dr(e.settings.inTangents,Array),outTangents:dr(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Bo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Oo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ko(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new zo(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Qr:t=this.InterpolantFactoryMethodDiscrete;break;case Ro:t=this.InterpolantFactoryMethodLinear;break;case xo:t=this.InterpolantFactoryMethodSmooth;break;case Nc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return nt("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Qr;case this.InterpolantFactoryMethodLinear:return Ro;case this.InterpolantFactoryMethodSmooth:return xo;case this.InterpolantFactoryMethodBezier:return Nc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;Fc(this.settings)&&(Yu(this.settings.inTangents,e),Yu(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(rt("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(rt("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){rt("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){rt("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&s0(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){rt("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===xo,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],f=e[o+1];if(l!==f&&(o!==1||l!==e[0]))if(s)c=!0;else{let d=o*i,u=d-i,p=d+i;for(let M=0;M!==i;++M){let P=t[d+M];if(P!==t[u+M]||P!==t[p+M]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let d=o*i,u=a*i;for(let p=0;p!==i;++p)t[u+p]=t[d+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,c=a*i,l=0;l!==i;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,Fc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Yu(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Gn.prototype.ValueTypeName="";Gn.prototype.TimeBufferType=Float32Array;Gn.prototype.ValueBufferType=Float32Array;Gn.prototype.DefaultInterpolation=Ro;var os=class extends Gn{constructor(e,t,i){super(e,t,i)}};os.prototype.ValueTypeName="bool";os.prototype.ValueBufferType=Array;os.prototype.DefaultInterpolation=Qr;os.prototype.InterpolantFactoryMethodLinear=void 0;os.prototype.InterpolantFactoryMethodSmooth=void 0;var Ho=class extends Gn{constructor(e,t,i,s){super(e,t,i,s)}};Ho.prototype.ValueTypeName="color";var Vo=class extends Gn{constructor(e,t,i,s){super(e,t,i,s)}};Vo.prototype.ValueTypeName="number";var Go=class extends as{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-t)/(s-t),l=e*o;for(let f=l+o;l!==f;l+=4)Vn.slerpFlat(r,0,a,l-o,a,l,c);return r}},fa=class extends Gn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Go(this.times,this.values,this.getValueSize(),e)}};fa.prototype.ValueTypeName="quaternion";fa.prototype.InterpolantFactoryMethodSmooth=void 0;var ls=class extends Gn{constructor(e,t,i){super(e,t,i)}};ls.prototype.ValueTypeName="string";ls.prototype.ValueBufferType=Array;ls.prototype.DefaultInterpolation=Qr;ls.prototype.InterpolantFactoryMethodLinear=void 0;ls.prototype.InterpolantFactoryMethodSmooth=void 0;var Wo=class extends Gn{constructor(e,t,i,s){super(e,t,i,s)}};Wo.prototype.ValueTypeName="vector";var qo=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(f){o++,r===!1&&s.onStart!==void 0&&s.onStart(f,a,o),r=!0},this.itemEnd=function(f){a++,s.onProgress!==void 0&&s.onProgress(f,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),c?c(f):f},this.setURLModifier=function(f){return c=f,this},this.addHandler=function(f,d){return l.push(f,d),this},this.removeHandler=function(f){let d=l.indexOf(f);return d!==-1&&l.splice(d,2),this},this.getHandler=function(f){for(let d=0,u=l.length;d<u;d+=2){let p=l[d],M=l[d+1];if(p.global&&(p.lastIndex=0),p.test(f))return M}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Uf=new qo,Xo=class{constructor(e){this.manager=e!==void 0?e:Uf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Xo.DEFAULT_MATERIAL_NAME="__DEFAULT";var mo=new ee,go=new Vn,bi=new ee,Qn=class extends Jn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new jt,this.projectionMatrix=new jt,this.projectionMatrixInverse=new jt,this.coordinateSystem=mi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(mo,go,bi),bi.x===1&&bi.y===1&&bi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(mo,go,bi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(mo,go,bi),bi.x===1&&bi.y===1&&bi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(mo,go,bi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},is=new ee,Zu=new et,Ju=new et,gn=class extends Qn{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=yr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Kr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return yr*2*Math.atan(Math.tan(Kr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){is.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(is.x,is.y).multiplyScalar(-e/is.z),is.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(is.x,is.y).multiplyScalar(-e/is.z)}getViewSize(e,t){return this.getViewBounds(e,Zu,Ju),t.subVectors(Ju,Zu)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Kr*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*i/l,s*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Wi=class extends Qn{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=f*this.view.offsetY,c=o-f*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var pr=-90,mr=1,Tr=class extends Jn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new gn(pr,mr,e,t);s.layers=this.layers,this.add(s);let r=new gn(pr,mr,e,t);r.layers=this.layers,this.add(r);let a=new gn(pr,mr,e,t);a.layers=this.layers,this.add(a);let o=new gn(pr,mr,e,t);o.layers=this.layers,this.add(o);let c=new gn(pr,mr,e,t);c.layers=this.layers,this.add(c);let l=new gn(pr,mr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===mi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===na)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,f]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),M=e.xr.enabled;e.xr.enabled=!1;let P=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let x=!1;e.isWebGLRenderer===!0?x=e.state.buffers.depth.getReversed():x=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,4,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.generateMipmaps=P,e.setRenderTarget(i,5,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),e.setRenderTarget(d,u,p),e.xr.enabled=M,i.texture.needsPMREMUpdate=!0}},$o=class extends gn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var ph="\\[\\]\\.:\\/",$0=new RegExp("["+ph+"]","g"),mh="[^"+ph+"]",Y0="[^"+ph.replace("\\.","")+"]",Z0=/((?:WC+[\/:])*)/.source.replace("WC",mh),J0=/(WCOD+)?/.source.replace("WCOD",Y0),K0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",mh),j0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",mh),Q0=new RegExp("^"+Z0+J0+K0+j0+"$"),em=["material","materials","bones","map"],Bc=class{constructor(e,t,i){let s=i||Yt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Yt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace($0,"")}static parseTrackName(e){let t=Q0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);em.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=i(o.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){nt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){rt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){rt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){rt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===l){l=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){rt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){rt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){rt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){rt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;rt("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){rt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){rt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Yt.Composite=Bc;Yt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Yt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Yt.prototype.GetterByBindingType=[Yt.prototype._getValue_direct,Yt.prototype._getValue_array,Yt.prototype._getValue_arrayElement,Yt.prototype._getValue_toArray];Yt.prototype.SetterByBindingTypeAndVersioning=[[Yt.prototype._setValue_direct,Yt.prototype._setValue_direct_setNeedsUpdate,Yt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Yt.prototype._setValue_array,Yt.prototype._setValue_array_setNeedsUpdate,Yt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Yt.prototype._setValue_arrayElement,Yt.prototype._setValue_arrayElement_setNeedsUpdate,Yt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Yt.prototype._setValue_fromArray,Yt.prototype._setValue_fromArray_setNeedsUpdate,Yt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var x_=new Float32Array(1);var Mh=class Mh{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};Mh.prototype.isMatrix2=!0;var zc=Mh;function gh(n,e,t,i){let s=tm(i);switch(t){case ah:return n*e;case ga:return n*e/s.components*s.byteLength;case nl:return n*e/s.components*s.byteLength;case Ri:return n*e*2/s.components*s.byteLength;case il:return n*e*2/s.components*s.byteLength;case oh:return n*e*3/s.components*s.byteLength;case ln:return n*e*4/s.components*s.byteLength;case sl:return n*e*4/s.components*s.byteLength;case xa:case va:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ya:case _a:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case al:case ll:return Math.max(n,16)*Math.max(e,8)/4;case rl:case ol:return Math.max(n,8)*Math.max(e,8)/2;case cl:case hl:case fl:case dl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ul:case Ma:case pl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ml:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case gl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case xl:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case vl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case yl:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case _l:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Ml:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case bl:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case wl:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Sl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case El:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Tl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Al:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Rl:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Cl:case Pl:case Il:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Ll:case Dl:return Math.ceil(n/4)*Math.ceil(e/4)*8;case ba:case Fl:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function tm(n){switch(n){case qn:case nh:return{byteLength:1,components:1};case Cr:case ih:case Ct:return{byteLength:2,components:1};case el:case tl:return{byteLength:2,components:4};case Xn:case Qo:case Dn:return{byteLength:4,components:1};case sh:case rh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?nt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");function sd(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function im(n){let e=new WeakMap;function t(o,c){let l=o.array,f=o.usage,d=l.byteLength,u=n.createBuffer();n.bindBuffer(c,u),n.bufferData(c,l,f),o.onUploadCallback();let p;if(l instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=n.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=n.SHORT;else if(l instanceof Uint32Array)p=n.UNSIGNED_INT;else if(l instanceof Int32Array)p=n.INT;else if(l instanceof Int8Array)p=n.BYTE;else if(l instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,c,l){let f=c.array,d=c.updateRanges;if(n.bindBuffer(l,o),d.length===0)n.bufferSubData(l,0,f);else{d.sort((p,M)=>p.start-M.start);let u=0;for(let p=1;p<d.length;p++){let M=d[u],P=d[p];P.start<=M.start+M.count+1?M.count=Math.max(M.count,P.start+P.count-M.start):(++u,d[u]=P)}d.length=u+1;for(let p=0,M=d.length;p<M;p++){let P=d[p];n.bufferSubData(l,P.start*f.BYTES_PER_ELEMENT,f,P.start,P.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(n.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let f=e.get(o);(!f||f.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var sm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,rm=`#ifdef USE_ALPHAHASH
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
#endif`,am=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,om=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,lm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,cm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,hm=`#ifdef USE_AOMAP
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
#endif`,um=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,fm=`#ifdef USE_BATCHING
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
#endif`,dm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,pm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,mm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,gm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,xm=`#ifdef USE_IRIDESCENCE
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
#endif`,vm=`#ifdef USE_BUMPMAP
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
#endif`,ym=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,_m=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Mm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,bm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,wm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Sm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Em=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Tm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Am=`#define PI 3.141592653589793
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
} // validated`,Rm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Cm=`vec3 transformedNormal = objectNormal;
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
#endif`,Pm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Im=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Lm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Dm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Fm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Nm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Um=`#ifdef USE_ENVMAP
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
#endif`,km=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Om=`#ifdef USE_ENVMAP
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
#endif`,Bm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,zm=`#ifdef USE_ENVMAP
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
#endif`,Hm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Vm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Gm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Wm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,qm=`#ifdef USE_GRADIENTMAP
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
}`,Xm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$m=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ym=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Zm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Jm=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureCubeUV( envMap, envMapRotation * retroVec, roughness );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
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
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Km=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,jm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Qm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,eg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,tg=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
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
#endif`,ng=`uniform sampler2D dfgLUT;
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
	vec3 f0 = material.specularColorBlended;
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
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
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
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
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
}`,ig=`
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
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,sg=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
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
#endif`,rg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ag=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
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
#endif`,og=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,lg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ug=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,fg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,dg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,pg=`#if defined( USE_POINTS_UV )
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
#endif`,mg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,gg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,xg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,vg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,yg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_g=`#ifdef USE_MORPHTARGETS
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
#endif`,Mg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,wg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Sg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Eg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Tg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ag=`#ifdef USE_NORMALMAP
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
#endif`,Rg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Cg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Pg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ig=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Lg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Dg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Fg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ng=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ug=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,kg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Og=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Bg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,zg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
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
#endif`,Hg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Vg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Gg=`float getShadowMask() {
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
}`,Wg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,qg=`#ifdef USE_SKINNING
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
#endif`,Xg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,$g=`#ifdef USE_SKINNING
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
#endif`,Yg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Zg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Jg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Kg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,jg=`#ifdef USE_TRANSMISSION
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
#endif`,Qg=`#ifdef USE_TRANSMISSION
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
#endif`,e1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,t1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,n1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,i1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,s1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,r1=`uniform sampler2D t2D;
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
}`,a1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,o1=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,l1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,c1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,h1=`#include <common>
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
}`,u1=`#if DEPTH_PACKING == 3200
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
}`,f1=`#define DISTANCE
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
}`,d1=`#define DISTANCE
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
}`,p1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,m1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,g1=`uniform float scale;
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
}`,x1=`uniform vec3 diffuse;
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
}`,v1=`#include <common>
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
}`,y1=`uniform vec3 diffuse;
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
}`,_1=`#define LAMBERT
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
}`,M1=`#define LAMBERT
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
#include <cube_uv_reflection_fragment>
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
}`,b1=`#define MATCAP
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
}`,w1=`#define MATCAP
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
}`,S1=`#define NORMAL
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
}`,E1=`#define NORMAL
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
}`,T1=`#define PHONG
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
}`,A1=`#define PHONG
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
#include <cube_uv_reflection_fragment>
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
}`,R1=`#define STANDARD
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
}`,C1=`#define STANDARD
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
}`,P1=`#define TOON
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
}`,I1=`#define TOON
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
}`,L1=`uniform float size;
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
}`,D1=`uniform vec3 diffuse;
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
}`,F1=`#include <common>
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
}`,N1=`uniform vec3 color;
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
}`,U1=`uniform float rotation;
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
}`,k1=`uniform vec3 diffuse;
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
}`,pt={alphahash_fragment:sm,alphahash_pars_fragment:rm,alphamap_fragment:am,alphamap_pars_fragment:om,alphatest_fragment:lm,alphatest_pars_fragment:cm,aomap_fragment:hm,aomap_pars_fragment:um,batching_pars_vertex:fm,batching_vertex:dm,begin_vertex:pm,beginnormal_vertex:mm,bsdfs:gm,iridescence_fragment:xm,bumpmap_pars_fragment:vm,clipping_planes_fragment:ym,clipping_planes_pars_fragment:_m,clipping_planes_pars_vertex:Mm,clipping_planes_vertex:bm,color_fragment:wm,color_pars_fragment:Sm,color_pars_vertex:Em,color_vertex:Tm,common:Am,cube_uv_reflection_fragment:Rm,defaultnormal_vertex:Cm,displacementmap_pars_vertex:Pm,displacementmap_vertex:Im,emissivemap_fragment:Lm,emissivemap_pars_fragment:Dm,colorspace_fragment:Fm,colorspace_pars_fragment:Nm,envmap_fragment:Um,envmap_common_pars_fragment:km,envmap_pars_fragment:Om,envmap_pars_vertex:Bm,envmap_physical_pars_fragment:Jm,envmap_vertex:zm,fog_vertex:Hm,fog_pars_vertex:Vm,fog_fragment:Gm,fog_pars_fragment:Wm,gradientmap_pars_fragment:qm,lightmap_pars_fragment:Xm,lights_lambert_fragment:$m,lights_lambert_pars_fragment:Ym,lights_pars_begin:Zm,lights_toon_fragment:Km,lights_toon_pars_fragment:jm,lights_phong_fragment:Qm,lights_phong_pars_fragment:eg,lights_physical_fragment:tg,lights_physical_pars_fragment:ng,lights_fragment_begin:ig,lights_fragment_maps:sg,lights_fragment_end:rg,lightprobes_pars_fragment:ag,logdepthbuf_fragment:og,logdepthbuf_pars_fragment:lg,logdepthbuf_pars_vertex:cg,logdepthbuf_vertex:hg,map_fragment:ug,map_pars_fragment:fg,map_particle_fragment:dg,map_particle_pars_fragment:pg,metalnessmap_fragment:mg,metalnessmap_pars_fragment:gg,morphinstance_vertex:xg,morphcolor_vertex:vg,morphnormal_vertex:yg,morphtarget_pars_vertex:_g,morphtarget_vertex:Mg,normal_fragment_begin:bg,normal_fragment_maps:wg,normal_pars_fragment:Sg,normal_pars_vertex:Eg,normal_vertex:Tg,normalmap_pars_fragment:Ag,clearcoat_normal_fragment_begin:Rg,clearcoat_normal_fragment_maps:Cg,clearcoat_pars_fragment:Pg,iridescence_pars_fragment:Ig,opaque_fragment:Lg,packing:Dg,premultiplied_alpha_fragment:Fg,project_vertex:Ng,dithering_fragment:Ug,dithering_pars_fragment:kg,roughnessmap_fragment:Og,roughnessmap_pars_fragment:Bg,shadowmap_pars_fragment:zg,shadowmap_pars_vertex:Hg,shadowmap_vertex:Vg,shadowmask_pars_fragment:Gg,skinbase_vertex:Wg,skinning_pars_vertex:qg,skinning_vertex:Xg,skinnormal_vertex:$g,specularmap_fragment:Yg,specularmap_pars_fragment:Zg,tonemapping_fragment:Jg,tonemapping_pars_fragment:Kg,transmission_fragment:jg,transmission_pars_fragment:Qg,uv_pars_fragment:e1,uv_pars_vertex:t1,uv_vertex:n1,worldpos_vertex:i1,background_vert:s1,background_frag:r1,backgroundCube_vert:a1,backgroundCube_frag:o1,cube_vert:l1,cube_frag:c1,depth_vert:h1,depth_frag:u1,distance_vert:f1,distance_frag:d1,equirect_vert:p1,equirect_frag:m1,linedashed_vert:g1,linedashed_frag:x1,meshbasic_vert:v1,meshbasic_frag:y1,meshlambert_vert:_1,meshlambert_frag:M1,meshmatcap_vert:b1,meshmatcap_frag:w1,meshnormal_vert:S1,meshnormal_frag:E1,meshphong_vert:T1,meshphong_frag:A1,meshphysical_vert:R1,meshphysical_frag:C1,meshtoon_vert:P1,meshtoon_frag:I1,points_vert:L1,points_frag:D1,shadow_vert:F1,shadow_frag:N1,sprite_vert:U1,sprite_frag:k1},Fe={common:{diffuse:{value:new vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ot},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ot}},envmap:{envMap:{value:null},envMapRotation:{value:new ot},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ot},normalScale:{value:new et(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new vt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new ee},probesMax:{value:new ee},probesResolution:{value:new ee}},points:{diffuse:{value:new vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0},uvTransform:{value:new ot}},sprite:{diffuse:{value:new vt(16777215)},opacity:{value:1},center:{value:new et(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ot},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0}}},Pi={basic:{uniforms:En([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.fog]),vertexShader:pt.meshbasic_vert,fragmentShader:pt.meshbasic_frag},lambert:{uniforms:En([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,Fe.lights,{emissive:{value:new vt(0)},envMapIntensity:{value:1}}]),vertexShader:pt.meshlambert_vert,fragmentShader:pt.meshlambert_frag},phong:{uniforms:En([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,Fe.lights,{emissive:{value:new vt(0)},specular:{value:new vt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:pt.meshphong_vert,fragmentShader:pt.meshphong_frag},standard:{uniforms:En([Fe.common,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.roughnessmap,Fe.metalnessmap,Fe.fog,Fe.lights,{emissive:{value:new vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag},toon:{uniforms:En([Fe.common,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.gradientmap,Fe.fog,Fe.lights,{emissive:{value:new vt(0)}}]),vertexShader:pt.meshtoon_vert,fragmentShader:pt.meshtoon_frag},matcap:{uniforms:En([Fe.common,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,{matcap:{value:null}}]),vertexShader:pt.meshmatcap_vert,fragmentShader:pt.meshmatcap_frag},points:{uniforms:En([Fe.points,Fe.fog]),vertexShader:pt.points_vert,fragmentShader:pt.points_frag},dashed:{uniforms:En([Fe.common,Fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pt.linedashed_vert,fragmentShader:pt.linedashed_frag},depth:{uniforms:En([Fe.common,Fe.displacementmap]),vertexShader:pt.depth_vert,fragmentShader:pt.depth_frag},normal:{uniforms:En([Fe.common,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,{opacity:{value:1}}]),vertexShader:pt.meshnormal_vert,fragmentShader:pt.meshnormal_frag},sprite:{uniforms:En([Fe.sprite,Fe.fog]),vertexShader:pt.sprite_vert,fragmentShader:pt.sprite_frag},background:{uniforms:{uvTransform:{value:new ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pt.background_vert,fragmentShader:pt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ot}},vertexShader:pt.backgroundCube_vert,fragmentShader:pt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pt.cube_vert,fragmentShader:pt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pt.equirect_vert,fragmentShader:pt.equirect_frag},distance:{uniforms:En([Fe.common,Fe.displacementmap,{referencePosition:{value:new ee},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pt.distance_vert,fragmentShader:pt.distance_frag},shadow:{uniforms:En([Fe.lights,Fe.fog,{color:{value:new vt(0)},opacity:{value:1}}]),vertexShader:pt.shadow_vert,fragmentShader:pt.shadow_frag}};Pi.physical={uniforms:En([Pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ot},clearcoatNormalScale:{value:new et(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ot},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ot},sheen:{value:0},sheenColor:{value:new vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ot},transmissionSamplerSize:{value:new et},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ot},attenuationDistance:{value:0},attenuationColor:{value:new vt(0)},specularColor:{value:new vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ot},anisotropyVector:{value:new et},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ot}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag};var kl={r:0,b:0,g:0},O1=new jt,rd=new ot;rd.set(-1,0,0,0,1,0,0,0,1);function B1(n,e,t,i,s,r){let a=new vt(0),o=s===!0?0:1,c,l,f=null,d=0,u=null;function p(b){let A=b.isScene===!0?b.background:null;if(A&&A.isTexture){let S=b.backgroundBlurriness>0;A=e.get(A,S)}return A}function M(b){let A=!1,S=p(b);S===null?x(a,o):S&&S.isColor&&(x(S,1),A=!0);let R=n.xr.getEnvironmentBlendMode();R==="additive"?t.buffers.color.setClear(0,0,0,1,r):R==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||A)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function P(b,A){let S=p(A);S&&(S.isCubeTexture||S.mapping===pa)?(l===void 0&&(l=new ft(new Sr(1,1,1),new Rt({name:"BackgroundCubeMaterial",uniforms:Vs(Pi.backgroundCube.uniforms),vertexShader:Pi.backgroundCube.vertexShader,fragmentShader:Pi.backgroundCube.fragmentShader,side:In,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(R,C,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=S,l.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(O1.makeRotationFromEuler(A.backgroundRotation)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(rd),l.material.toneMapped=wt.getTransfer(S.colorSpace)!==kt,(f!==S||d!==S.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,f=S,d=S.version,u=n.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null)):S&&S.isTexture&&(c===void 0&&(c=new ft(new Zt(2,2),new Rt({name:"BackgroundMaterial",uniforms:Vs(Pi.background.uniforms),vertexShader:Pi.background.vertexShader,fragmentShader:Pi.background.fragmentShader,side:cs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=S,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.toneMapped=wt.getTransfer(S.colorSpace)!==kt,S.matrixAutoUpdate===!0&&S.updateMatrix(),c.material.uniforms.uvTransform.value.copy(S.matrix),(f!==S||d!==S.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,f=S,d=S.version,u=n.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function x(b,A){b.getRGB(kl,dh(n)),t.buffers.color.setClear(kl.r,kl.g,kl.b,A,r)}function h(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,A=1){a.set(b),o=A,x(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(b){o=b,x(a,o)},render:M,addToRenderList:P,dispose:h}}function z1(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function o(E,g,w,m,_){let L=!1,D=d(E,m,w,g);r!==D&&(r=D,l(r.object)),L=p(E,m,w,_),L&&M(E,m,w,_),_!==null&&e.update(_,n.ELEMENT_ARRAY_BUFFER),(L||a)&&(a=!1,S(E,g,w,m),_!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(_).buffer))}function c(){return n.createVertexArray()}function l(E){return n.bindVertexArray(E)}function f(E){return n.deleteVertexArray(E)}function d(E,g,w,m){let _=m.wireframe===!0,L=i[g.id];L===void 0&&(L={},i[g.id]=L);let D=E.isInstancedMesh===!0?E.id:0,N=L[D];N===void 0&&(N={},L[D]=N);let F=N[w.id];F===void 0&&(F={},N[w.id]=F);let O=F[_];return O===void 0&&(O=u(c()),F[_]=O),O}function u(E){let g=[],w=[],m=[];for(let _=0;_<t;_++)g[_]=0,w[_]=0,m[_]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:g,enabledAttributes:w,attributeDivisors:m,object:E,attributes:{},index:null}}function p(E,g,w,m){let _=r.attributes,L=g.attributes,D=0,N=w.getAttributes();for(let F in N)if(N[F].location>=0){let k=_[F],W=L[F];if(W===void 0&&(F==="instanceMatrix"&&E.instanceMatrix&&(W=E.instanceMatrix),F==="instanceColor"&&E.instanceColor&&(W=E.instanceColor)),k===void 0||k.attribute!==W||W&&k.data!==W.data)return!0;D++}return r.attributesNum!==D||r.index!==m}function M(E,g,w,m){let _={},L=g.attributes,D=0,N=w.getAttributes();for(let F in N)if(N[F].location>=0){let k=L[F];k===void 0&&(F==="instanceMatrix"&&E.instanceMatrix&&(k=E.instanceMatrix),F==="instanceColor"&&E.instanceColor&&(k=E.instanceColor));let W={};W.attribute=k,k&&k.data&&(W.data=k.data),_[F]=W,D++}r.attributes=_,r.attributesNum=D,r.index=m}function P(){let E=r.newAttributes;for(let g=0,w=E.length;g<w;g++)E[g]=0}function x(E){h(E,0)}function h(E,g){let w=r.newAttributes,m=r.enabledAttributes,_=r.attributeDivisors;w[E]=1,m[E]===0&&(n.enableVertexAttribArray(E),m[E]=1),_[E]!==g&&(n.vertexAttribDivisor(E,g),_[E]=g)}function b(){let E=r.newAttributes,g=r.enabledAttributes;for(let w=0,m=g.length;w<m;w++)g[w]!==E[w]&&(n.disableVertexAttribArray(w),g[w]=0)}function A(E,g,w,m,_,L,D){D===!0?n.vertexAttribIPointer(E,g,w,_,L):n.vertexAttribPointer(E,g,w,m,_,L)}function S(E,g,w,m){P();let _=m.attributes,L=w.getAttributes(),D=g.defaultAttributeValues;for(let N in L){let F=L[N];if(F.location>=0){let O=_[N];if(O===void 0&&(N==="instanceMatrix"&&E.instanceMatrix&&(O=E.instanceMatrix),N==="instanceColor"&&E.instanceColor&&(O=E.instanceColor)),O!==void 0){let k=O.normalized,W=O.itemSize,G=e.get(O);if(G===void 0)continue;let H=G.buffer,q=G.type,$=G.bytesPerElement,z=q===n.INT||q===n.UNSIGNED_INT||O.gpuType===Qo;if(O.isInterleavedBufferAttribute){let X=O.data,Q=X.stride,re=O.offset;if(X.isInstancedInterleavedBuffer){for(let ne=0;ne<F.locationSize;ne++)h(F.location+ne,X.meshPerAttribute);E.isInstancedMesh!==!0&&m._maxInstanceCount===void 0&&(m._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let ne=0;ne<F.locationSize;ne++)x(F.location+ne);n.bindBuffer(n.ARRAY_BUFFER,H);for(let ne=0;ne<F.locationSize;ne++)A(F.location+ne,W/F.locationSize,q,k,Q*$,(re+W/F.locationSize*ne)*$,z)}else{if(O.isInstancedBufferAttribute){for(let X=0;X<F.locationSize;X++)h(F.location+X,O.meshPerAttribute);E.isInstancedMesh!==!0&&m._maxInstanceCount===void 0&&(m._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let X=0;X<F.locationSize;X++)x(F.location+X);n.bindBuffer(n.ARRAY_BUFFER,H);for(let X=0;X<F.locationSize;X++)A(F.location+X,W/F.locationSize,q,k,W*$,W/F.locationSize*X*$,z)}}else if(D!==void 0){let k=D[N];if(k!==void 0)switch(k.length){case 2:n.vertexAttrib2fv(F.location,k);break;case 3:n.vertexAttrib3fv(F.location,k);break;case 4:n.vertexAttrib4fv(F.location,k);break;default:n.vertexAttrib1fv(F.location,k)}}}}b()}function R(){v();for(let E in i){let g=i[E];for(let w in g){let m=g[w];for(let _ in m){let L=m[_];for(let D in L)f(L[D].object),delete L[D];delete m[_]}}delete i[E]}}function C(E){if(i[E.id]===void 0)return;let g=i[E.id];for(let w in g){let m=g[w];for(let _ in m){let L=m[_];for(let D in L)f(L[D].object),delete L[D];delete m[_]}}delete i[E.id]}function I(E){for(let g in i){let w=i[g];for(let m in w){let _=w[m];if(_[E.id]===void 0)continue;let L=_[E.id];for(let D in L)f(L[D].object),delete L[D];delete _[E.id]}}}function y(E){for(let g in i){let w=i[g],m=E.isInstancedMesh===!0?E.id:0,_=w[m];if(_!==void 0){for(let L in _){let D=_[L];for(let N in D)f(D[N].object),delete D[N];delete _[L]}delete w[m],Object.keys(w).length===0&&delete i[g]}}}function v(){T(),a=!0,r!==s&&(r=s,l(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:v,resetDefaultState:T,dispose:R,releaseStatesOfGeometry:C,releaseStatesOfObject:y,releaseStatesOfProgram:I,initAttributes:P,enableAttribute:x,disableUnusedAttributes:b}}function H1(n,e,t){let i;function s(c){i=c}function r(c,l){n.drawArrays(i,c,l),t.update(l,i,1)}function a(c,l,f){f!==0&&(n.drawArraysInstanced(i,c,l,f),t.update(l,i,f))}function o(c,l,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,f);let u=0;for(let p=0;p<f;p++)u+=l[p];t.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function V1(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let I=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(I){return!(I!==ln&&i.convert(I)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(I){let y=I===Ct&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(I!==qn&&I!==Dn&&!y&&i.convert(I)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(I){if(I==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",f=c(l);f!==l&&(nt("WebGLRenderer:",l,"not supported, using",f,"instead."),l=f);let d=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&u===!1&&nt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),M=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),P=n.getParameter(n.MAX_TEXTURE_SIZE),x=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),h=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),A=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),R=n.getParameter(n.MAX_SAMPLES),C=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:M,maxTextureSize:P,maxCubemapSize:x,maxAttributes:h,maxVertexUniforms:b,maxVaryings:A,maxFragmentUniforms:S,maxSamples:R,samples:C}}function G1(n){let e=this,t=null,i=0,s=!1,r=!1,a=new pi,o=new ot,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let p=d.length!==0||u||i!==0||s;return s=u,i=d.length,p},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=f(d,u,0)},this.setState=function(d,u,p){let M=d.clippingPlanes,P=d.clipIntersection,x=d.clipShadows,h=n.get(d);if(!s||M===null||M.length===0||r&&!x)r?f(null):l();else{let b=r?0:i,A=b*4,S=h.clippingState||null;c.value=S,S=f(M,u,A,p);for(let R=0;R!==A;++R)S[R]=t[R];h.clippingState=S,this.numIntersection=P?this.numPlanes:0,this.numPlanes+=b}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function f(d,u,p,M){let P=d!==null?d.length:0,x=null;if(P!==0){if(x=c.value,M!==!0||x===null){let h=p+P*4,b=u.matrixWorldInverse;o.getNormalMatrix(b),(x===null||x.length<h)&&(x=new Float32Array(h));for(let A=0,S=p;A!==P;++A,S+=4)a.copy(d[A]).applyMatrix4(b,o),a.normal.toArray(x,S),x[S+3]=a.constant}c.value=x,c.needsUpdate=!0}return e.numPlanes=P,e.numIntersection=0,x}}var Dr=4,W1=6,q1=20,X1=256,Sa=new Wi,kf=new vt,bh=null,wh=0,Sh=0,Eh=!1,$1=new ee,Gs=new ee,Bl=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=$1}=r;bh=this._renderer.getRenderTarget(),wh=this._renderer.getActiveCubeFace(),Sh=this._renderer.getActiveMipmapLevel(),Eh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,s,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=zf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Bf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(bh,wh,Sh),this._renderer.xr.enabled=Eh,e.scissorTest=!1,Lr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===us||e.mapping===Hs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),bh=this._renderer.getRenderTarget(),wh=this._renderer.getActiveCubeFace(),Sh=this._renderer.getActiveMipmapLevel(),Eh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:xt,minFilter:xt,generateMipmaps:!1,type:Ct,format:ln,colorSpace:ea,depthBuffer:!1},s=Of(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Of(e,t,i);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=Y1(r)),this._blurMaterial=J1(r,e,t),this._ggxMaterial=Z1(r,e,t)}return s}_compileMaterial(e){let t=new ft(new vn,e);this._renderer.compile(t,Sa)}_sceneToCubeUV(e,t,i,s,r){let c=new gn(90,1,t,i),l=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,p=d.toneMapping;d.getClearColor(kf),d.toneMapping=Wn,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new ft(new Sr,new la({name:"PMREM.Background",side:In,depthWrite:!1,depthTest:!1})));let P=this._backgroundBox,x=P.material,h=!1,b=e.background;b?b.isColor&&(x.color.copy(b),e.background=null,h=!0):(x.color.copy(kf),h=!0);for(let A=0;A<6;A++){let S=A%3;S===0?(c.up.set(0,l[A],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+f[A],r.y,r.z)):S===1?(c.up.set(0,0,l[A]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+f[A],r.z)):(c.up.set(0,l[A],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+f[A]));let R=this._cubeSize;Lr(s,S*R,A>2?R:0,R,R),d.setRenderTarget(s),h&&d.render(P,c),d.render(e,c)}d.toneMapping=p,d.autoClear=u,e.background=b}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===us||e.mapping===Hs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=zf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Bf());let r=s?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;let o=r.uniforms;o.envMap.value=e;let c=this._cubeSize;Lr(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(a,Sa)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=i}_applyGGXFilter(e,t,i){let s=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[i];o.material=a;let c=a.uniforms,l=i/(this._lodMeshes.length-1),f=t/(this._lodMeshes.length-1),d=Math.sqrt(l*l-f*f),u=l*1.25,p=d*u,{_lodMax:M}=this,P=this._sizeLods[i],x=3*P*(i>M-Dr?i-M+Dr:0),h=4*(this._cubeSize-P);c.envMap.value=e.texture,c.roughness.value=p,c.mipInt.value=M-t,Lr(r,x,h,3*P,2*P),s.setRenderTarget(r),s.render(o,Sa),c.envMap.value=r.texture,c.roughness.value=0,c.mipInt.value=M-i,Lr(e,x,h,3*P,2*P),s.setRenderTarget(e),s.render(o,Sa)}_blur(e,t,i,s){let r=this._pingPongRenderTarget,a=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(e,r,t,i,a),this._blurPass(r,e,i,i,a)}_blurPass(e,t,i,s,r){let a=this._renderer,o=this._blurMaterial,c=this._lodMeshes[s];c.material=o;let l=o.uniforms;l.envMap.value=e.texture,l.sigma.value=r,l.mipInt.value=this._lodMax-i;let f=this._sizeLods[s],d=3*f*(s>this._lodMax-Dr?s-this._lodMax+Dr:0),u=4*(this._cubeSize-f);Lr(t,d,u,3*f,2*f),a.setRenderTarget(t),a.render(c,Sa)}};function Y1(n){let e=[],t=[],i=n,s=n-Dr+1+W1;for(let r=0;r<s;r++){let a=Math.pow(2,i);e.push(a);let o=1/(a-2),c=-o,l=1+o,f=[c,c,l,c,l,l,c,c,l,l,c,l],d=6,u=6,p=3,M=new Float32Array(p*u*d),P=new Float32Array(p*u*d);for(let h=0;h<d;h++){let b=h%3*2/3-1,A=h>2?0:-1,S=[b,A,0,b+2/3,A,0,b+2/3,A+1,0,b,A,0,b+2/3,A+1,0,b,A+1,0];M.set(S,p*u*h);for(let R=0;R<u;R++){let C=f[R*2]*2-1,I=f[R*2+1]*2-1;h===0?Gs.set(1,I,C):h===1?Gs.set(-C,1,-I):h===2?Gs.set(-C,I,1):h===3?Gs.set(-1,I,-C):h===4?Gs.set(-C,-1,I):Gs.set(C,I,-1),Gs.toArray(P,(h*u+R)*p)}}let x=new vn;x.setAttribute("position",new xn(M,p)),x.setAttribute("outputDirection",new xn(P,p)),t.push(new ft(x,null)),i>Dr&&i--}return{lodMeshes:t,sizeLods:e}}function Of(n,e,t){let i=new Pt(n,e,t);return i.texture.mapping=pa,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Lr(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function Z1(n,e,t){return new Rt({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:X1,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:zl(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:Ht,depthTest:!1,depthWrite:!1})}function J1(n,e,t){return new Rt({name:"SphericalGaussianBlur",defines:{SAMPLES:q1,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:zl(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float sigma;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359
			#define GOLDEN_ANGLE 2.39996322973

			void main() {

				if ( sigma == 0.0 ) {

					gl_FragColor = vec4( bilinearCubeUV( envMap, vOutputDirection, mipInt ), 1.0 );
					return;

				}

				vec3 outputDirection = normalize( vOutputDirection );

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

					accumColor += weight * bilinearCubeUV( envMap, sampleDirection, mipInt );
					accumWeight += weight;

				}

				gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

			}
		`,blending:Ht,depthTest:!1,depthWrite:!1})}function Bf(){return new Rt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:zl(),fragmentShader:`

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
		`,blending:Ht,depthTest:!1,depthWrite:!1})}function zf(){return new Rt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:zl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ht,depthTest:!1,depthWrite:!1})}function zl(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var Nr=class extends Pt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new ha(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Sr(5,5,5),r=new Rt({name:"CubemapFromEquirect",uniforms:Vs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:In,blending:Ht});r.uniforms.tEquirect.value=t;let a=new ft(s,r),o=t.minFilter;return t.minFilter===pn&&(t.minFilter=xt),new Tr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}};function K1(n){let e=new WeakMap,t=new WeakMap,i=null;function s(u,p=!1){return u==null?null:p?a(u):r(u)}function r(u){if(u&&u.isTexture){let p=u.mapping;if(p===Jo||p===Ko)if(e.has(u)){let M=e.get(u).texture;return o(M,u.mapping)}else{let M=u.image;if(M&&M.height>0){let P=new Nr(M.height);return P.fromEquirectangularTexture(n,u),e.set(u,P),u.addEventListener("dispose",l),o(P.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture){let p=u.mapping,M=p===Jo||p===Ko,P=p===us||p===Hs;if(M||P){let x=t.get(u),h=x!==void 0?x.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==h)return i===null&&(i=new Bl(n)),x=M?i.fromEquirectangular(u,x):i.fromCubemap(u,x),x.texture.pmremVersion=u.pmremVersion,t.set(u,x),x.texture;if(x!==void 0)return x.texture;{let b=u.image;return M&&b&&b.height>0||P&&b&&c(b)?(i===null&&(i=new Bl(n)),x=M?i.fromEquirectangular(u):i.fromCubemap(u),x.texture.pmremVersion=u.pmremVersion,t.set(u,x),u.addEventListener("dispose",f),x.texture):null}}}return u}function o(u,p){return p===Jo?u.mapping=us:p===Ko&&(u.mapping=Hs),u}function c(u){let p=0,M=6;for(let P=0;P<M;P++)u[P]!==void 0&&p++;return p===M}function l(u){let p=u.target;p.removeEventListener("dispose",l);let M=e.get(p);M!==void 0&&(e.delete(p),M.dispose())}function f(u){let p=u.target;p.removeEventListener("dispose",f);let M=t.get(p);M!==void 0&&(t.delete(p),M.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function j1(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Os("WebGLRenderer: "+i+" extension not supported."),s}}}function Q1(n,e,t,i){let s={},r=new WeakMap;function a(d){let u=d.target;u.index!==null&&e.remove(u.index);for(let M in u.attributes)e.remove(u.attributes[M]);u.removeEventListener("dispose",a),delete s[u.id];let p=r.get(u);p&&(e.remove(p),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function o(d,u){return s[u.id]===!0||(u.addEventListener("dispose",a),s[u.id]=!0,t.memory.geometries++),u}function c(d){let u=d.attributes;for(let p in u)e.update(u[p],n.ARRAY_BUFFER)}function l(d){let u=[],p=d.index,M=d.attributes.position,P=0;if(M===void 0)return;if(p!==null){let b=p.array;P=p.version;for(let A=0,S=b.length;A<S;A+=3){let R=b[A+0],C=b[A+1],I=b[A+2];u.push(R,C,C,I,I,R)}}else{let b=M.array;P=M.version;for(let A=0,S=b.length/3-1;A<S;A+=3){let R=A+0,C=A+1,I=A+2;u.push(R,C,C,I,I,R)}}let x=new(M.count>=65535?oa:aa)(u,1);x.version=P;let h=r.get(d);h&&e.remove(h),r.set(d,x)}function f(d){let u=r.get(d);if(u){let p=d.index;p!==null&&u.version<p.version&&l(d)}else l(d);return r.get(d)}return{get:o,update:c,getWireframeAttribute:f}}function ex(n,e,t){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,u){n.drawElements(i,u,r,d*a),t.update(u,i,1)}function l(d,u,p){p!==0&&(n.drawElementsInstanced(i,u,r,d*a,p),t.update(u,i,p))}function f(d,u,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,d,0,p);let P=0;for(let x=0;x<p;x++)P+=u[x];t.update(P,i,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=f}function tx(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:rt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function nx(n,e,t){let i=new WeakMap,s=new St;function r(a,o,c){let l=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=f!==void 0?f.length:0,u=i.get(o);if(u===void 0||u.count!==d){let v=function(){I.dispose(),i.delete(o),o.removeEventListener("dispose",v)};u!==void 0&&u.texture.dispose();let p=o.morphAttributes.position!==void 0,M=o.morphAttributes.normal!==void 0,P=o.morphAttributes.color!==void 0,x=o.morphAttributes.position||[],h=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],A=0;p===!0&&(A=1),M===!0&&(A=2),P===!0&&(A=3);let S=o.attributes.position.count*A,R=1;S>e.maxTextureSize&&(R=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let C=new Float32Array(S*R*4*d),I=new sa(C,S,R,d);I.type=Dn,I.needsUpdate=!0;let y=A*4;for(let T=0;T<d;T++){let E=x[T],g=h[T],w=b[T],m=S*R*4*T;for(let _=0;_<E.count;_++){let L=_*y;p===!0&&(s.fromBufferAttribute(E,_),C[m+L+0]=s.x,C[m+L+1]=s.y,C[m+L+2]=s.z,C[m+L+3]=0),M===!0&&(s.fromBufferAttribute(g,_),C[m+L+4]=s.x,C[m+L+5]=s.y,C[m+L+6]=s.z,C[m+L+7]=0),P===!0&&(s.fromBufferAttribute(w,_),C[m+L+8]=s.x,C[m+L+9]=s.y,C[m+L+10]=s.z,C[m+L+11]=w.itemSize===4?s.w:1)}}u={count:d,texture:I,size:new et(S,R)},i.set(o,u),o.addEventListener("dispose",v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let p=0;for(let P=0;P<l.length;P++)p+=l[P];let M=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(n,"morphTargetBaseInfluence",M),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function ix(n,e,t,i,s){let r=new WeakMap;function a(l){let f=s.render.frame,d=l.geometry,u=e.get(l,d);if(r.get(u)!==f&&(e.update(u),r.set(u,f)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==f&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,f))),l.isSkinnedMesh){let p=l.skeleton;r.get(p)!==f&&(p.update(),r.set(p,f))}return u}function o(){r=new WeakMap}function c(l){let f=l.target;f.removeEventListener("dispose",c),i.releaseStatesOfObject(f),t.remove(f.instanceMatrix),f.instanceColor!==null&&t.remove(f.instanceColor)}return{update:a,dispose:o}}var sx={[Yc]:"LINEAR_TONE_MAPPING",[Zc]:"REINHARD_TONE_MAPPING",[Jc]:"CINEON_TONE_MAPPING",[Kc]:"ACES_FILMIC_TONE_MAPPING",[Qc]:"AGX_TONE_MAPPING",[eh]:"NEUTRAL_TONE_MAPPING",[jc]:"CUSTOM_TONE_MAPPING"};function rx(n,e,t,i,s,r){let a=new Pt(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=new vn;l.setAttribute("position",new rn([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute("uv",new rn([0,2,0,0,2,0],2));let f=new Fo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new ft(l,f),u=new Wi(-1,1,1,-1,0,1),p=null,M=null,P=!1,x,h=null,b=[],A=!1;this.setSize=function(S,R){a.setSize(S,R),o!==null&&o.setSize(S,R),c!==null&&c.setSize(S,R);for(let C=0;C<b.length;C++){let I=b[C];I.setSize&&I.setSize(S,R)}},this.setEffects=function(S){b=S,A=b.length>0&&b[0].isRenderPass===!0;let R=a.width,C=a.height;b.length>0&&o===null&&(o=new Pt(R,C,{type:Ct,depthBuffer:!1,stencilBuffer:!1}),c=new Pt(R,C,{type:Ct,depthBuffer:!1,stencilBuffer:!1}));for(let I=0;I<b.length;I++){let y=b[I];y.setSize&&y.setSize(R,C)}},this.begin=function(S,R){if(P||S.toneMapping===Wn&&b.length===0)return!1;if(h=R,R!==null){let C=R.width,I=R.height;(a.width!==C||a.height!==I)&&this.setSize(C,I)}return A===!1&&S.setRenderTarget(a),x=S.toneMapping,S.toneMapping=Wn,!0},this.hasRenderPass=function(){return A},this.end=function(S,R){S.toneMapping=x,P=!0;let C=a,I=o;for(let y=0;y<b.length;y++){let v=b[y];v.enabled!==!1&&(v.render(S,I,C,R),v.needsSwap!==!1&&(C=I,I=I===o?c:o))}if(p!==S.outputColorSpace||M!==S.toneMapping){p=S.outputColorSpace,M=S.toneMapping,f.defines={},wt.getTransfer(p)===kt&&(f.defines.SRGB_TRANSFER="");let y=sx[M];y&&(f.defines[y]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=C.texture,S.setRenderTarget(h),S.render(d,u),h=null,P=!1},this.isCompositing=function(){return P},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l.dispose(),f.dispose()}}var ad=new Pn,Rh=new Ai(1,1),od=new sa,ld=new Io,cd=new ha,Hf=[],Vf=[],Gf=new Float32Array(16),Wf=new Float32Array(9),qf=new Float32Array(4);function Ur(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Hf[s];if(r===void 0&&(r=new Float32Array(s),Hf[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function cn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function hn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Hl(n,e){let t=Vf[e];t===void 0&&(t=new Int32Array(e),Vf[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function ax(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function ox(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;n.uniform2fv(this.addr,e),hn(t,e)}}function lx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(cn(t,e))return;n.uniform3fv(this.addr,e),hn(t,e)}}function cx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;n.uniform4fv(this.addr,e),hn(t,e)}}function hx(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(cn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),hn(t,e)}else{if(cn(t,i))return;qf.set(i),n.uniformMatrix2fv(this.addr,!1,qf),hn(t,i)}}function ux(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(cn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),hn(t,e)}else{if(cn(t,i))return;Wf.set(i),n.uniformMatrix3fv(this.addr,!1,Wf),hn(t,i)}}function fx(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(cn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),hn(t,e)}else{if(cn(t,i))return;Gf.set(i),n.uniformMatrix4fv(this.addr,!1,Gf),hn(t,i)}}function dx(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function px(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;n.uniform2iv(this.addr,e),hn(t,e)}}function mx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(cn(t,e))return;n.uniform3iv(this.addr,e),hn(t,e)}}function gx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;n.uniform4iv(this.addr,e),hn(t,e)}}function xx(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function vx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;n.uniform2uiv(this.addr,e),hn(t,e)}}function yx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(cn(t,e))return;n.uniform3uiv(this.addr,e),hn(t,e)}}function _x(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;n.uniform4uiv(this.addr,e),hn(t,e)}}function Mx(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Rh.compareFunction=t.isReversedDepthBuffer()?Ul:Nl,r=Rh):r=ad,t.setTexture2D(e||r,s)}function bx(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||ld,s)}function wx(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||cd,s)}function Sx(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||od,s)}function Ex(n){switch(n){case 5126:return ax;case 35664:return ox;case 35665:return lx;case 35666:return cx;case 35674:return hx;case 35675:return ux;case 35676:return fx;case 5124:case 35670:return dx;case 35667:case 35671:return px;case 35668:case 35672:return mx;case 35669:case 35673:return gx;case 5125:return xx;case 36294:return vx;case 36295:return yx;case 36296:return _x;case 35678:case 36198:case 36298:case 36306:case 35682:return Mx;case 35679:case 36299:case 36307:return bx;case 35680:case 36300:case 36308:case 36293:return wx;case 36289:case 36303:case 36311:case 36292:return Sx}}function Tx(n,e){n.uniform1fv(this.addr,e)}function Ax(n,e){let t=Ur(e,this.size,2);n.uniform2fv(this.addr,t)}function Rx(n,e){let t=Ur(e,this.size,3);n.uniform3fv(this.addr,t)}function Cx(n,e){let t=Ur(e,this.size,4);n.uniform4fv(this.addr,t)}function Px(n,e){let t=Ur(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Ix(n,e){let t=Ur(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Lx(n,e){let t=Ur(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Dx(n,e){n.uniform1iv(this.addr,e)}function Fx(n,e){n.uniform2iv(this.addr,e)}function Nx(n,e){n.uniform3iv(this.addr,e)}function Ux(n,e){n.uniform4iv(this.addr,e)}function kx(n,e){n.uniform1uiv(this.addr,e)}function Ox(n,e){n.uniform2uiv(this.addr,e)}function Bx(n,e){n.uniform3uiv(this.addr,e)}function zx(n,e){n.uniform4uiv(this.addr,e)}function Hx(n,e,t){let i=this.cache,s=e.length,r=Hl(t,s);cn(i,r)||(n.uniform1iv(this.addr,r),hn(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Rh:a=ad;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Vx(n,e,t){let i=this.cache,s=e.length,r=Hl(t,s);cn(i,r)||(n.uniform1iv(this.addr,r),hn(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||ld,r[a])}function Gx(n,e,t){let i=this.cache,s=e.length,r=Hl(t,s);cn(i,r)||(n.uniform1iv(this.addr,r),hn(i,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||cd,r[a])}function Wx(n,e,t){let i=this.cache,s=e.length,r=Hl(t,s);cn(i,r)||(n.uniform1iv(this.addr,r),hn(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||od,r[a])}function qx(n){switch(n){case 5126:return Tx;case 35664:return Ax;case 35665:return Rx;case 35666:return Cx;case 35674:return Px;case 35675:return Ix;case 35676:return Lx;case 5124:case 35670:return Dx;case 35667:case 35671:return Fx;case 35668:case 35672:return Nx;case 35669:case 35673:return Ux;case 5125:return kx;case 36294:return Ox;case 36295:return Bx;case 36296:return zx;case 35678:case 36198:case 36298:case 36306:case 35682:return Hx;case 35679:case 36299:case 36307:return Vx;case 35680:case 36300:case 36308:case 36293:return Gx;case 36289:case 36303:case 36311:case 36292:return Wx}}var Ch=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Ex(t.type)}},Ph=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=qx(t.type)}},Ih=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},Th=/(\w+)(\])?(\[|\.)?/g;function Xf(n,e){n.seq.push(e),n.map[e.id]=e}function Xx(n,e,t){let i=n.name,s=i.length;for(Th.lastIndex=0;;){let r=Th.exec(i),a=Th.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Xf(t,l===void 0?new Ch(o,n,e):new Ph(o,n,e));break}else{let d=t.map[o];d===void 0&&(d=new Ih(o),Xf(t,d)),t=d}}}var Fr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);Xx(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function $f(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var $x=37297,Yx=0;function Zx(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var Yf=new ot;function Jx(n){wt._getMatrix(Yf,wt.workingColorSpace,n);let e=`mat3( ${Yf.elements.map(t=>t.toFixed(4))} )`;switch(wt.getTransfer(n)){case ta:return[e,"LinearTransferOETF"];case kt:return[e,"sRGBTransferOETF"];default:return nt("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Zf(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Zx(n.getShaderSource(e),o)}else return r}function Kx(n,e){let t=Jx(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}var jx={[Yc]:"Linear",[Zc]:"Reinhard",[Jc]:"Cineon",[Kc]:"ACESFilmic",[Qc]:"AgX",[eh]:"Neutral",[jc]:"Custom"};function Qx(n,e){let t=jx[e];return t===void 0?(nt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ol=new ee;function ev(){wt.getLuminanceCoefficients(Ol);let n=Ol.x.toFixed(4),e=Ol.y.toFixed(4),t=Ol.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function tv(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ta).join(`
`)}function nv(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function iv(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Ta(n){return n!==""}function Jf(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Kf(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var sv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Lh(n){return n.replace(sv,av)}var rv=new Map;function av(n,e){let t=pt[e];if(t===void 0){let i=rv.get(e);if(i!==void 0)t=pt[i],nt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return Lh(t)}var ov=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function jf(n){return n.replace(ov,lv)}function lv(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Qf(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var cv={[da]:"SHADOWMAP_TYPE_PCF",[Ar]:"SHADOWMAP_TYPE_VSM"};function hv(n){return cv[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var uv={[us]:"ENVMAP_TYPE_CUBE",[Hs]:"ENVMAP_TYPE_CUBE",[pa]:"ENVMAP_TYPE_CUBE_UV"};function fv(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":uv[n.envMapMode]||"ENVMAP_TYPE_CUBE"}var dv={[Hs]:"ENVMAP_MODE_REFRACTION"};function pv(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":dv[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var mv={[$c]:"ENVMAP_BLENDING_MULTIPLY",[gf]:"ENVMAP_BLENDING_MIX",[xf]:"ENVMAP_BLENDING_ADD"};function gv(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":mv[n.combine]||"ENVMAP_BLENDING_NONE"}function xv(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function vv(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=hv(t),l=fv(t),f=pv(t),d=gv(t),u=xv(t),p=tv(t),M=nv(r),P=s.createProgram(),x,h,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M].filter(Ta).join(`
`),x.length>0&&(x+=`
`),h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M].filter(Ta).join(`
`),h.length>0&&(h+=`
`)):(x=[Qf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ta).join(`
`),h=[Qf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+f:"",t.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Wn?"#define TONE_MAPPING":"",t.toneMapping!==Wn?pt.tonemapping_pars_fragment:"",t.toneMapping!==Wn?Qx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",pt.colorspace_pars_fragment,Kx("linearToOutputTexel",t.outputColorSpace),ev(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ta).join(`
`)),a=Lh(a),a=Jf(a,t),a=Kf(a,t),o=Lh(o),o=Jf(o,t),o=Kf(o,t),a=jf(a),o=jf(o),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,x=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,h=["#define varying in",t.glslVersion===wa?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===wa?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);let A=b+x+a,S=b+h+o,R=$f(s,s.VERTEX_SHADER,A),C=$f(s,s.FRAGMENT_SHADER,S);s.attachShader(P,R),s.attachShader(P,C),t.index0AttributeName!==void 0?s.bindAttribLocation(P,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(P,0,"position"),s.linkProgram(P);function I(E){if(n.debug.checkShaderErrors){let g=s.getProgramInfoLog(P)||"",w=s.getShaderInfoLog(R)||"",m=s.getShaderInfoLog(C)||"",_=g.trim(),L=w.trim(),D=m.trim(),N=!0,F=!0;if(s.getProgramParameter(P,s.LINK_STATUS)===!1)if(N=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,P,R,C);else{let O=Zf(s,R,"vertex"),k=Zf(s,C,"fragment");rt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(P,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+_+`
`+O+`
`+k)}else _!==""?nt("WebGLProgram: Program Info Log:",_):(L===""||D==="")&&(F=!1);F&&(E.diagnostics={runnable:N,programLog:_,vertexShader:{log:L,prefix:x},fragmentShader:{log:D,prefix:h}})}s.deleteShader(R),s.deleteShader(C),y=new Fr(s,P),v=iv(s,P)}let y;this.getUniforms=function(){return y===void 0&&I(this),y};let v;this.getAttributes=function(){return v===void 0&&I(this),v};let T=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=s.getProgramParameter(P,$x)),T},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(P),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Yx++,this.cacheKey=e,this.usedTimes=1,this.program=P,this.vertexShader=R,this.fragmentShader=C,this}var yv=0,Dh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Fh(e),t.set(e,i)),i}},Fh=class{constructor(e){this.id=yv++,this.code=e,this.usedTimes=0}};function _v(n){return n===Ri||n===Ma||n===ba}function Mv(n,e,t,i,s,r){let a=new ra,o=new Dh,c=new Set,l=[],f=new Map,d=i.logarithmicDepthBuffer,u=i.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function M(y){return c.add(y),y===0?"uv":`uv${y}`}function P(y,v,T,E,g,w){let m=E.fog,_=g.geometry,L=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?E.environment:null,D=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,N=e.get(y.envMap||L,D),F=N&&N.mapping===pa?N.image.height:null,O=p[y.type];y.precision!==null&&(u=i.getMaxPrecision(y.precision),u!==y.precision&&nt("WebGLProgram.getParameters:",y.precision,"not supported, using",u,"instead."));let k=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,W=k!==void 0?k.length:0,G=0;_.morphAttributes.position!==void 0&&(G=1),_.morphAttributes.normal!==void 0&&(G=2),_.morphAttributes.color!==void 0&&(G=3);let H,q,$,z;if(O){let Et=Pi[O];H=Et.vertexShader,q=Et.fragmentShader}else{H=y.vertexShader,q=y.fragmentShader;let Et=o.getVertexShaderStage(y),bt=o.getFragmentShaderStage(y);o.update(y,Et,bt),$=Et.id,z=bt.id}let X=n.getRenderTarget(),Q=n.state.buffers.depth.getReversed(),re=g.isInstancedMesh===!0,ne=g.isBatchedMesh===!0,pe=!!y.map,ye=!!y.matcap,me=!!N,de=!!y.aoMap,j=!!y.lightMap,fe=!!y.bumpMap&&y.wireframe===!1,ve=!!y.normalMap,Te=!!y.displacementMap,ge=!!y.emissiveMap,je=!!y.metalnessMap,Ge=!!y.roughnessMap,Y=y.anisotropy>0,$e=y.clearcoat>0,ze=y.dispersion>0,V=y.retroreflectivity>0,U=y.iridescence>0,K=y.sheen>0,te=y.transmission>0,he=Y&&!!y.anisotropyMap,_e=$e&&!!y.clearcoatMap,Se=$e&&!!y.clearcoatNormalMap,oe=$e&&!!y.clearcoatRoughnessMap,ue=U&&!!y.iridescenceMap,Pe=U&&!!y.iridescenceThicknessMap,Ue=K&&!!y.sheenColorMap,Ae=K&&!!y.sheenRoughnessMap,Ee=!!y.specularMap,ke=!!y.specularColorMap,He=!!y.specularIntensityMap,Je=te&&!!y.transmissionMap,Z=te&&!!y.thicknessMap,Re=!!y.gradientMap,ce=!!y.alphaMap,Me=y.alphaTest>0,be=!!y.alphaHash,xe=!!y.extensions,We=Wn;y.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(We=n.toneMapping);let Ve={shaderID:O,shaderType:y.type,shaderName:y.name,vertexShader:H,fragmentShader:q,defines:y.defines,customVertexShaderID:$,customFragmentShaderID:z,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:u,batching:ne,batchingColor:ne&&g._colorsTexture!==null,instancing:re,instancingColor:re&&g.instanceColor!==null,instancingMorph:re&&g.morphTexture!==null,outputColorSpace:X===null?n.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:wt.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:pe,matcap:ye,envMap:me,envMapMode:me&&N.mapping,envMapCubeUVHeight:F,aoMap:de,lightMap:j,bumpMap:fe,normalMap:ve,displacementMap:Te,emissiveMap:ge,normalMapObjectSpace:ve&&y.normalMapType===_f,normalMapTangentSpace:ve&&y.normalMapType===lh,packedNormalMap:ve&&y.normalMapType===lh&&_v(y.normalMap.format),metalnessMap:je,roughnessMap:Ge,anisotropy:Y,anisotropyMap:he,clearcoat:$e,clearcoatMap:_e,clearcoatNormalMap:Se,clearcoatRoughnessMap:oe,dispersion:ze,retroreflection:V,iridescence:U,iridescenceMap:ue,iridescenceThicknessMap:Pe,sheen:K,sheenColorMap:Ue,sheenRoughnessMap:Ae,specularMap:Ee,specularColorMap:ke,specularIntensityMap:He,transmission:te,transmissionMap:Je,thicknessMap:Z,gradientMap:Re,opaque:y.transparent===!1&&y.blending===Rr&&y.alphaToCoverage===!1,alphaMap:ce,alphaTest:Me,alphaHash:be,combine:y.combine,mapUv:pe&&M(y.map.channel),aoMapUv:de&&M(y.aoMap.channel),lightMapUv:j&&M(y.lightMap.channel),bumpMapUv:fe&&M(y.bumpMap.channel),normalMapUv:ve&&M(y.normalMap.channel),displacementMapUv:Te&&M(y.displacementMap.channel),emissiveMapUv:ge&&M(y.emissiveMap.channel),metalnessMapUv:je&&M(y.metalnessMap.channel),roughnessMapUv:Ge&&M(y.roughnessMap.channel),anisotropyMapUv:he&&M(y.anisotropyMap.channel),clearcoatMapUv:_e&&M(y.clearcoatMap.channel),clearcoatNormalMapUv:Se&&M(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:oe&&M(y.clearcoatRoughnessMap.channel),iridescenceMapUv:ue&&M(y.iridescenceMap.channel),iridescenceThicknessMapUv:Pe&&M(y.iridescenceThicknessMap.channel),sheenColorMapUv:Ue&&M(y.sheenColorMap.channel),sheenRoughnessMapUv:Ae&&M(y.sheenRoughnessMap.channel),specularMapUv:Ee&&M(y.specularMap.channel),specularColorMapUv:ke&&M(y.specularColorMap.channel),specularIntensityMapUv:He&&M(y.specularIntensityMap.channel),transmissionMapUv:Je&&M(y.transmissionMap.channel),thicknessMapUv:Z&&M(y.thicknessMap.channel),alphaMapUv:ce&&M(y.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(ve||Y),vertexNormals:!!_.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:g.isPoints===!0&&!!_.attributes.uv&&(pe||ce),fog:!!m,useFog:y.fog===!0,fogExp2:!!m&&m.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||_.attributes.normal===void 0&&ve===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Q,skinning:g.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:W,morphTextureStride:G,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numLightProbeGrids:w.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&T.length>0,shadowMapType:n.shadowMap.type,toneMapping:We,decodeVideoTexture:pe&&y.map.isVideoTexture===!0&&wt.getTransfer(y.map.colorSpace)===kt,decodeVideoTextureEmissive:ge&&y.emissiveMap.isVideoTexture===!0&&wt.getTransfer(y.emissiveMap.colorSpace)===kt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===dn,flipSided:y.side===In,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:xe&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(xe&&y.extensions.multiDraw===!0||ne)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Ve.vertexUv1s=c.has(1),Ve.vertexUv2s=c.has(2),Ve.vertexUv3s=c.has(3),c.clear(),Ve}function x(y){let v=[];if(y.shaderID?v.push(y.shaderID):(v.push(y.customVertexShaderID),v.push(y.customFragmentShaderID)),y.defines!==void 0)for(let T in y.defines)v.push(T),v.push(y.defines[T]);return y.isRawShaderMaterial===!1&&(h(v,y),b(v,y),v.push(n.outputColorSpace)),v.push(y.customProgramCacheKey),v.join()}function h(y,v){y.push(v.precision),y.push(v.outputColorSpace),y.push(v.envMapMode),y.push(v.envMapCubeUVHeight),y.push(v.mapUv),y.push(v.alphaMapUv),y.push(v.lightMapUv),y.push(v.aoMapUv),y.push(v.bumpMapUv),y.push(v.normalMapUv),y.push(v.displacementMapUv),y.push(v.emissiveMapUv),y.push(v.metalnessMapUv),y.push(v.roughnessMapUv),y.push(v.anisotropyMapUv),y.push(v.clearcoatMapUv),y.push(v.clearcoatNormalMapUv),y.push(v.clearcoatRoughnessMapUv),y.push(v.iridescenceMapUv),y.push(v.iridescenceThicknessMapUv),y.push(v.sheenColorMapUv),y.push(v.sheenRoughnessMapUv),y.push(v.specularMapUv),y.push(v.specularColorMapUv),y.push(v.specularIntensityMapUv),y.push(v.transmissionMapUv),y.push(v.thicknessMapUv),y.push(v.combine),y.push(v.fogExp2),y.push(v.sizeAttenuation),y.push(v.morphTargetsCount),y.push(v.morphAttributeCount),y.push(v.numSunLights),y.push(v.numDirLights),y.push(v.numPointLights),y.push(v.numSpotLights),y.push(v.numSpotLightMaps),y.push(v.numHemiLights),y.push(v.numRectAreaLights),y.push(v.numSunLightShadows),y.push(v.numDirLightShadows),y.push(v.numPointLightShadows),y.push(v.numSpotLightShadows),y.push(v.numSpotLightShadowsWithMaps),y.push(v.numLightProbes),y.push(v.shadowMapType),y.push(v.toneMapping),y.push(v.numClippingPlanes),y.push(v.numClipIntersection),y.push(v.depthPacking)}function b(y,v){a.disableAll(),v.instancing&&a.enable(0),v.instancingColor&&a.enable(1),v.instancingMorph&&a.enable(2),v.matcap&&a.enable(3),v.envMap&&a.enable(4),v.normalMapObjectSpace&&a.enable(5),v.normalMapTangentSpace&&a.enable(6),v.clearcoat&&a.enable(7),v.iridescence&&a.enable(8),v.alphaTest&&a.enable(9),v.vertexColors&&a.enable(10),v.vertexAlphas&&a.enable(11),v.vertexUv1s&&a.enable(12),v.vertexUv2s&&a.enable(13),v.vertexUv3s&&a.enable(14),v.vertexTangents&&a.enable(15),v.anisotropy&&a.enable(16),v.alphaHash&&a.enable(17),v.batching&&a.enable(18),v.dispersion&&a.enable(19),v.retroreflection&&a.enable(24),v.batchingColor&&a.enable(20),v.gradientMap&&a.enable(21),v.packedNormalMap&&a.enable(22),v.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reversedDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),v.numLightProbeGrids>0&&a.enable(22),v.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function A(y){let v=p[y.type],T;if(v){let E=Pi[v];T=Ff.clone(E.uniforms)}else T=y.uniforms;return T}function S(y,v){let T=f.get(v);return T!==void 0?++T.usedTimes:(T=new vv(n,v,y,s),l.push(T),f.set(v,T)),T}function R(y){if(--y.usedTimes===0){let v=l.indexOf(y);l[v]=l[l.length-1],l.pop(),f.delete(y.cacheKey),y.destroy()}}function C(y){o.remove(y)}function I(){o.dispose()}return{getParameters:P,getProgramCacheKey:x,getUniforms:A,acquireProgram:S,releaseProgram:R,releaseShaderCache:C,programs:l,dispose:I}}function bv(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,c){n.get(a)[o]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function wv(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function ed(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function td(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function o(u,p,M,P,x,h){let b=n[e];return b===void 0?(b={id:u.id,object:u,geometry:p,material:M,materialVariant:a(u),groupOrder:P,renderOrder:u.renderOrder,z:x,group:h},n[e]=b):(b.id=u.id,b.object=u,b.geometry=p,b.material=M,b.materialVariant=a(u),b.groupOrder=P,b.renderOrder=u.renderOrder,b.z=x,b.group=h),e++,b}function c(u,p,M,P,x,h,b){b.reversedDepth===!0&&(x=-x);let A=o(u,p,M,P,x,h);M.transmission>0?i.push(A):M.transparent===!0?s.push(A):t.push(A)}function l(u,p,M,P,x,h){let b=o(u,p,M,P,x,h);M.transmission>0?i.unshift(b):M.transparent===!0?s.unshift(b):t.unshift(b)}function f(u,p){t.length>1&&t.sort(u||wv),i.length>1&&i.sort(p||ed),s.length>1&&s.sort(p||ed)}function d(){for(let u=e,p=n.length;u<p;u++){let M=n[u];if(M.id===null)break;M.id=null,M.object=null,M.geometry=null,M.material=null,M.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:c,unshift:l,finish:d,sort:f}}function Sv(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new td,n.set(i,[a])):s>=r.length?(a=new td,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function Ev(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new ee,color:new vt};break;case"SpotLight":t={position:new ee,direction:new ee,color:new vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new ee,color:new vt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new ee,skyColor:new vt,groundColor:new vt};break;case"RectAreaLight":t={color:new vt,position:new ee,halfWidth:new ee,halfHeight:new ee};break}return n[e.id]=t,t}}}function Tv(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var Av=0;function Rv(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Cv(n){let e=new Ev,t=Tv(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new ee);let s=new ee,r=new jt,a=new jt;function o(l){let f=0,d=0,u=0;for(let g=0;g<9;g++)i.probe[g].set(0,0,0);let p=0,M=0,P=0,x=0,h=0,b=0,A=0,S=0,R=0,C=0,I=0,y=0,v=0,T=0;l.sort(Rv);for(let g=0,w=l.length;g<w;g++){let m=l[g],_=m.color,L=m.intensity,D=m.distance,N=null;if(m.shadow&&m.shadow.map&&(m.shadow.map.texture.format===Ri?N=m.shadow.map.texture:N=m.shadow.map.depthTexture||m.shadow.map.texture),m.isAmbientLight)f+=_.r*L,d+=_.g*L,u+=_.b*L;else if(m.isLightProbe){for(let F=0;F<9;F++)i.probe[F].addScaledVector(m.sh.coefficients[F],L);T++}else if(m.isSunLight){let F=e.get(m);if(F.color.copy(m.color).multiplyScalar(m.intensity),m.castShadow){let O=m.shadow,k=t.get(m);k.shadowIntensity=O.intensity,k.shadowBias=O.bias,k.shadowNormalBias=O.normalBias,k.shadowRadius=O.radius,k.shadowMapSize.copy(O.mapSize).multiply(O.getFrameExtents()),i.sunShadow[M]=k,i.sunShadowMap[M]=N;let W=O.getViewportCount();for(let G=0;G<W;G++)i.sunShadowMatrix[P+G]=O.getMatrix(G),i.sunShadowCascade[P+G]=O._cascadeData[G];P+=W,M++}i.sun[p]=F,p++}else if(m.isDirectionalLight){let F=e.get(m);if(F.color.copy(m.color).multiplyScalar(m.intensity),m.castShadow){let O=m.shadow,k=t.get(m);k.shadowIntensity=O.intensity,k.shadowBias=O.bias,k.shadowNormalBias=O.normalBias,k.shadowRadius=O.radius,k.shadowMapSize=O.mapSize,i.directionalShadow[x]=k,i.directionalShadowMap[x]=N,i.directionalShadowMatrix[x]=m.shadow.matrix,R++}i.directional[x]=F,x++}else if(m.isSpotLight){let F=e.get(m);F.position.setFromMatrixPosition(m.matrixWorld),F.color.copy(_).multiplyScalar(L),F.distance=D,F.coneCos=Math.cos(m.angle),F.penumbraCos=Math.cos(m.angle*(1-m.penumbra)),F.decay=m.decay,i.spot[b]=F;let O=m.shadow;if(m.map&&(i.spotLightMap[y]=m.map,y++,O.updateMatrices(m),m.castShadow&&v++),i.spotLightMatrix[b]=O.matrix,m.castShadow){let k=t.get(m);k.shadowIntensity=O.intensity,k.shadowBias=O.bias,k.shadowNormalBias=O.normalBias,k.shadowRadius=O.radius,k.shadowMapSize=O.mapSize,i.spotShadow[b]=k,i.spotShadowMap[b]=N,I++}b++}else if(m.isRectAreaLight){let F=e.get(m);F.color.copy(_).multiplyScalar(L),F.halfWidth.set(m.width*.5,0,0),F.halfHeight.set(0,m.height*.5,0),i.rectArea[A]=F,A++}else if(m.isPointLight){let F=e.get(m);if(F.color.copy(m.color).multiplyScalar(m.intensity),F.distance=m.distance,F.decay=m.decay,m.castShadow){let O=m.shadow,k=t.get(m);k.shadowIntensity=O.intensity,k.shadowBias=O.bias,k.shadowNormalBias=O.normalBias,k.shadowRadius=O.radius,k.shadowMapSize=O.mapSize,k.shadowCameraNear=O.camera.near,k.shadowCameraFar=O.camera.far,i.pointShadow[h]=k,i.pointShadowMap[h]=N,i.pointShadowMatrix[h]=m.shadow.matrix,C++}i.point[h]=F,h++}else if(m.isHemisphereLight){let F=e.get(m);F.skyColor.copy(m.color).multiplyScalar(L),F.groundColor.copy(m.groundColor).multiplyScalar(L),i.hemi[S]=F,S++}}A>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Fe.LTC_FLOAT_1,i.rectAreaLTC2=Fe.LTC_FLOAT_2):(i.rectAreaLTC1=Fe.LTC_HALF_1,i.rectAreaLTC2=Fe.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=d,i.ambient[2]=u;let E=i.hash;(E.sunLength!==p||E.directionalLength!==x||E.pointLength!==h||E.spotLength!==b||E.rectAreaLength!==A||E.hemiLength!==S||E.numSunShadows!==M||E.numDirectionalShadows!==R||E.numPointShadows!==C||E.numSpotShadows!==I||E.numSpotMaps!==y||E.numLightProbes!==T)&&(i.sun.length=p,i.directional.length=x,i.spot.length=b,i.rectArea.length=A,i.point.length=h,i.hemi.length=S,i.sunShadow.length=M,i.sunShadowMap.length=M,i.sunShadowMatrix.length=P,i.sunShadowCascade.length=P,i.directionalShadow.length=R,i.directionalShadowMap.length=R,i.directionalShadowMatrix.length=R,i.pointShadow.length=C,i.pointShadowMap.length=C,i.pointShadowMatrix.length=C,i.spotShadow.length=I,i.spotShadowMap.length=I,i.spotLightMatrix.length=I+y-v,i.spotLightMap.length=y,i.numSpotLightShadowsWithMaps=v,i.numLightProbes=T,E.sunLength=p,E.directionalLength=x,E.pointLength=h,E.spotLength=b,E.rectAreaLength=A,E.hemiLength=S,E.numSunShadows=M,E.numDirectionalShadows=R,E.numPointShadows=C,E.numSpotShadows=I,E.numSpotMaps=y,E.numLightProbes=T,i.version=Av++)}function c(l,f){let d=0,u=0,p=0,M=0,P=0,x=0,h=f.matrixWorldInverse;for(let b=0,A=l.length;b<A;b++){let S=l[b];if(S.isSunLight){let R=i.sun[d];R.direction.setFromMatrixPosition(S.matrixWorld),R.direction.transformDirection(h),d++}else if(S.isDirectionalLight){let R=i.directional[u];R.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(h),u++}else if(S.isSpotLight){let R=i.spot[M];R.position.setFromMatrixPosition(S.matrixWorld),R.position.applyMatrix4(h),R.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(h),M++}else if(S.isRectAreaLight){let R=i.rectArea[P];R.position.setFromMatrixPosition(S.matrixWorld),R.position.applyMatrix4(h),a.identity(),r.copy(S.matrixWorld),r.premultiply(h),a.extractRotation(r),R.halfWidth.set(S.width*.5,0,0),R.halfHeight.set(0,S.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),P++}else if(S.isPointLight){let R=i.point[p];R.position.setFromMatrixPosition(S.matrixWorld),R.position.applyMatrix4(h),p++}else if(S.isHemisphereLight){let R=i.hemi[x];R.direction.setFromMatrixPosition(S.matrixWorld),R.direction.transformDirection(h),x++}}}return{setup:o,setupView:c,state:i}}function nd(n){let e=new Cv(n),t=[],i=[],s=[];function r(u){d.camera=u,t.length=0,i.length=0,s.length=0}function a(u){t.push(u)}function o(u){i.push(u)}function c(u){s.push(u)}function l(){e.setup(t)}function f(u){e.setupView(t,u)}let d={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:l,setupLightsView:f,pushLight:a,pushShadow:o,pushLightProbeGrid:c}}function Pv(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new nd(n),e.set(s,[o])):r>=a.length?(o=new nd(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var Iv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Lv=`uniform sampler2D shadow_pass;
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
}`,Dv=[new ee(1,0,0),new ee(-1,0,0),new ee(0,1,0),new ee(0,-1,0),new ee(0,0,1),new ee(0,0,-1)],Fv=[new ee(0,-1,0),new ee(0,-1,0),new ee(0,0,1),new ee(0,0,-1),new ee(0,-1,0),new ee(0,-1,0)],id=new jt,Ea=new ee,Ah=new ee;function Nv(n,e,t){let i=new ca,s=new et,r=new et,a=new St,o=new No,c=new Uo,l={},f=t.maxTextureSize,d={[cs]:In,[In]:cs,[dn]:dn},u=new Rt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new et},radius:{value:4}},vertexShader:Iv,fragmentShader:Lv}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let M=new vn;M.setAttribute("position",new xn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let P=new ft(M,u),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=da;let h=this.type;this.render=function(C,I,y){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||C.length===0)return;this.type===Qu&&(nt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=da);let v=n.getRenderTarget(),T=n.getActiveCubeFace(),E=n.getActiveMipmapLevel(),g=n.state;g.setBlending(Ht),g.buffers.depth.getReversed()===!0?g.buffers.color.setClear(0,0,0,0):g.buffers.color.setClear(1,1,1,1),g.buffers.depth.setTest(!0),g.setScissorTest(!1);let w=h!==this.type;w&&I.traverse(function(m){m.material&&(Array.isArray(m.material)?m.material.forEach(_=>_.needsUpdate=!0):m.material.needsUpdate=!0)});for(let m=0,_=C.length;m<_;m++){let L=C[m],D=L.shadow;if(D===void 0){nt("WebGLShadowMap:",L,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;s.copy(D.mapSize);let N=D.getFrameExtents();s.multiply(N),r.copy(D.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/N.x),s.x=r.x*N.x,D.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/N.y),s.y=r.y*N.y,D.mapSize.y=r.y));let F=n.state.buffers.depth.getReversed();if(D.camera._reversedDepth=F,D.map===null||w===!0){if(D.map!==null&&(D.map.depthTexture!==null&&(D.map.depthTexture.dispose(),D.map.depthTexture=null),D.map.dispose()),this.type===Ar){if(L.isPointLight){nt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}D.map=new Pt(s.x,s.y,{format:Ri,type:Ct,minFilter:xt,magFilter:xt,generateMipmaps:!1}),D.map.texture.name=L.name+".shadowMap",D.map.depthTexture=new Ai(s.x,s.y,Dn),D.map.depthTexture.name=L.name+".shadowMapDepth",D.map.depthTexture.format=Si,D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=fn,D.map.depthTexture.magFilter=fn}else L.isPointLight?(D.map=new Nr(s.x),D.map.depthTexture=new Do(s.x,Xn)):(D.map=new Pt(s.x,s.y),D.map.depthTexture=new Ai(s.x,s.y,Xn)),D.map.depthTexture.name=L.name+".shadowMap",D.map.depthTexture.format=Si,this.type===da?(D.map.depthTexture.compareFunction=F?Ul:Nl,D.map.depthTexture.minFilter=xt,D.map.depthTexture.magFilter=xt):(D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=fn,D.map.depthTexture.magFilter=fn);D.camera.updateProjectionMatrix()}D.map.isWebGLCubeRenderTarget!==!0&&(D.map.width!==s.x||D.map.height!==s.y)&&D.map.setSize(s.x,s.y);let O=D.map.isWebGLCubeRenderTarget?6:D.getViewportCount();L.isPointLight!==!0&&D.updateMatrices(L,y);for(let k=0;k<O;k++){let W=D.getCamera(k);if(L.isPointLight){let G=D.camera,H=D.matrix,q=L.distance||G.far;q!==G.far&&(G.far=q,G.updateProjectionMatrix()),Ea.setFromMatrixPosition(L.matrixWorld),G.position.copy(Ea),Ah.copy(G.position),Ah.add(Dv[k]),G.up.copy(Fv[k]),G.lookAt(Ah),G.updateMatrixWorld(),H.makeTranslation(-Ea.x,-Ea.y,-Ea.z),id.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),D._frustum.setFromProjectionMatrix(id,G.coordinateSystem,G.reversedDepth)}if(D.map.isWebGLCubeRenderTarget)n.setRenderTarget(D.map,k),n.clear();else{k===0&&(n.setRenderTarget(D.map),n.clear());let G=D.getViewport(k);a.set(r.x*G.x,r.y*G.y,r.x*G.z,r.y*G.w),g.viewport(a)}i=D.getFrustum(k),S(I,y,W,L,this.type)}D.isPointLightShadow!==!0&&this.type===Ar&&b(D,y),D.needsUpdate=!1}h=this.type,x.needsUpdate=!1,n.setRenderTarget(v,T,E)};function b(C,I){let y=e.update(P);u.defines.VSM_SAMPLES!==C.blurSamples&&(u.defines.VSM_SAMPLES=C.blurSamples,p.defines.VSM_SAMPLES=C.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),C.mapPass===null?C.mapPass=new Pt(s.x,s.y,{format:Ri,type:Ct}):(C.mapPass.width!==C.map.width||C.mapPass.height!==C.map.height)&&C.mapPass.setSize(C.map.width,C.map.height),u.uniforms.shadow_pass.value=C.map.depthTexture,u.uniforms.resolution.value.set(C.map.width,C.map.height),u.uniforms.radius.value=C.radius,n.setRenderTarget(C.mapPass),n.clear(),n.renderBufferDirect(I,null,y,u,P,null),p.uniforms.shadow_pass.value=C.mapPass.texture,p.uniforms.resolution.value.set(C.map.width,C.map.height),p.uniforms.radius.value=C.radius,n.setRenderTarget(C.map),n.clear(),n.renderBufferDirect(I,null,y,p,P,null)}function A(C,I,y,v){let T=null,E=y.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(E!==void 0)T=E;else if(T=y.isPointLight===!0?c:o,n.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0||I.alphaToCoverage===!0){let g=T.uuid,w=I.uuid,m=l[g];m===void 0&&(m={},l[g]=m);let _=m[w];_===void 0&&(_=T.clone(),m[w]=_,I.addEventListener("dispose",R)),T=_}if(T.visible=I.visible,T.wireframe=I.wireframe,v===Ar?T.side=I.shadowSide!==null?I.shadowSide:I.side:T.side=I.shadowSide!==null?I.shadowSide:d[I.side],T.alphaMap=I.alphaMap,T.alphaTest=I.alphaToCoverage===!0?.5:I.alphaTest,T.map=I.map,T.clipShadows=I.clipShadows,T.clippingPlanes=I.clippingPlanes,T.clipIntersection=I.clipIntersection,T.displacementMap=I.displacementMap,T.displacementScale=I.displacementScale,T.displacementBias=I.displacementBias,T.wireframeLinewidth=I.wireframeLinewidth,T.linewidth=I.linewidth,y.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let g=n.properties.get(T);g.light=y}return T}function S(C,I,y,v,T){if(C.visible===!1)return;if(C.layers.test(I.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&T===Ar)&&(!C.frustumCulled||C.intersectsFrustum(i))){C.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,C.matrixWorld);let w=e.update(C),m=C.material;if(Array.isArray(m)){let _=w.groups;for(let L=0,D=_.length;L<D;L++){let N=_[L],F=m[N.materialIndex];if(F&&F.visible){let O=A(C,F,v,T);C.onBeforeShadow(n,C,I,y,w,O,N),n.renderBufferDirect(y,null,w,O,C,N),C.onAfterShadow(n,C,I,y,w,O,N)}}}else if(m.visible){let _=A(C,m,v,T);C.onBeforeShadow(n,C,I,y,w,_,null),n.renderBufferDirect(y,null,w,_,C,null),C.onAfterShadow(n,C,I,y,w,_,null)}}let g=C.children;for(let w=0,m=g.length;w<m;w++)S(g[w],I,y,v,T)}function R(C){C.target.removeEventListener("dispose",R);for(let y in l){let v=l[y],T=C.target.uuid;T in v&&(v[T].dispose(),delete v[T])}}}function Uv(n,e){function t(){let Z=!1,Re=new St,ce=null,Me=new St(0,0,0,0);return{setMask:function(be){ce!==be&&!Z&&(n.colorMask(be,be,be,be),ce=be)},setLocked:function(be){Z=be},setClear:function(be,xe,We,Ve,Et){Et===!0&&(be*=Ve,xe*=Ve,We*=Ve),Re.set(be,xe,We,Ve),Me.equals(Re)===!1&&(n.clearColor(be,xe,We,Ve),Me.copy(Re))},reset:function(){Z=!1,ce=null,Me.set(-1,0,0,0)}}}function i(){let Z=!1,Re=!1,ce=null,Me=null,be=null;return{setReversed:function(xe){if(Re!==xe){let We=e.get("EXT_clip_control");xe?We.clipControlEXT(We.LOWER_LEFT_EXT,We.ZERO_TO_ONE_EXT):We.clipControlEXT(We.LOWER_LEFT_EXT,We.NEGATIVE_ONE_TO_ONE_EXT),Re=xe;let Ve=be;be=null,this.setClear(Ve)}},getReversed:function(){return Re},setTest:function(xe){xe?X(n.DEPTH_TEST):Q(n.DEPTH_TEST)},setMask:function(xe){ce!==xe&&!Z&&(n.depthMask(xe),ce=xe)},setFunc:function(xe){if(Re&&(xe=Lf[xe]),Me!==xe){switch(xe){case yo:n.depthFunc(n.NEVER);break;case _o:n.depthFunc(n.ALWAYS);break;case Mo:n.depthFunc(n.LESS);break;case vr:n.depthFunc(n.LEQUAL);break;case bo:n.depthFunc(n.EQUAL);break;case wo:n.depthFunc(n.GEQUAL);break;case So:n.depthFunc(n.GREATER);break;case Eo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Me=xe}},setLocked:function(xe){Z=xe},setClear:function(xe){be!==xe&&(be=xe,Re&&(xe=1-xe),n.clearDepth(xe))},reset:function(){Z=!1,ce=null,Me=null,be=null,Re=!1}}}function s(){let Z=!1,Re=null,ce=null,Me=null,be=null,xe=null,We=null,Ve=null,Et=null;return{setTest:function(bt){Z||(bt?X(n.STENCIL_TEST):Q(n.STENCIL_TEST))},setMask:function(bt){Re!==bt&&!Z&&(n.stencilMask(bt),Re=bt)},setFunc:function(bt,_n,Mn){(ce!==bt||Me!==_n||be!==Mn)&&(n.stencilFunc(bt,_n,Mn),ce=bt,Me=_n,be=Mn)},setOp:function(bt,_n,Mn){(xe!==bt||We!==_n||Ve!==Mn)&&(n.stencilOp(bt,_n,Mn),xe=bt,We=_n,Ve=Mn)},setLocked:function(bt){Z=bt},setClear:function(bt){Et!==bt&&(n.clearStencil(bt),Et=bt)},reset:function(){Z=!1,Re=null,ce=null,Me=null,be=null,xe=null,We=null,Ve=null,Et=null}}}let r=new t,a=new i,o=new s,c=new WeakMap,l=new WeakMap,f={},d={},u={},p=new WeakMap,M=[],P=null,x=!1,h=null,b=null,A=null,S=null,R=null,C=null,I=null,y=new vt(0,0,0),v=0,T=!1,E=null,g=null,w=null,m=null,_=null,L=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,N=0,F=n.getParameter(n.VERSION);F.indexOf("WebGL")!==-1?(N=parseFloat(/^WebGL (\d)/.exec(F)[1]),D=N>=1):F.indexOf("OpenGL ES")!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),D=N>=2);let O=null,k={},W=n.getParameter(n.SCISSOR_BOX),G=n.getParameter(n.VIEWPORT),H=new St().fromArray(W),q=new St().fromArray(G);function $(Z,Re,ce,Me){let be=new Uint8Array(4),xe=n.createTexture();n.bindTexture(Z,xe),n.texParameteri(Z,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(Z,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let We=0;We<ce;We++)Z===n.TEXTURE_3D||Z===n.TEXTURE_2D_ARRAY?n.texImage3D(Re,0,n.RGBA,1,1,Me,0,n.RGBA,n.UNSIGNED_BYTE,be):n.texImage2D(Re+We,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,be);return xe}let z={};z[n.TEXTURE_2D]=$(n.TEXTURE_2D,n.TEXTURE_2D,1),z[n.TEXTURE_CUBE_MAP]=$(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),z[n.TEXTURE_2D_ARRAY]=$(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),z[n.TEXTURE_3D]=$(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),X(n.DEPTH_TEST),a.setFunc(vr),fe(!1),ve(Hc),X(n.CULL_FACE),de(Ht);function X(Z){f[Z]!==!0&&(n.enable(Z),f[Z]=!0)}function Q(Z){f[Z]!==!1&&(n.disable(Z),f[Z]=!1)}function re(Z,Re){return u[Z]!==Re?(n.bindFramebuffer(Z,Re),u[Z]=Re,Z===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=Re),Z===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=Re),!0):!1}function ne(Z,Re){let ce=M,Me=!1;if(Z){ce=p.get(Re),ce===void 0&&(ce=[],p.set(Re,ce));let be=Z.textures;if(ce.length!==be.length||ce[0]!==n.COLOR_ATTACHMENT0){for(let xe=0,We=be.length;xe<We;xe++)ce[xe]=n.COLOR_ATTACHMENT0+xe;ce.length=be.length,Me=!0}}else ce[0]!==n.BACK&&(ce[0]=n.BACK,Me=!0);Me&&n.drawBuffers(ce)}function pe(Z){return P!==Z?(n.useProgram(Z),P=Z,!0):!1}let ye={[gi]:n.FUNC_ADD,[ef]:n.FUNC_SUBTRACT,[tf]:n.FUNC_REVERSE_SUBTRACT};ye[nf]=n.MIN,ye[Zo]=n.MAX;let me={[sf]:n.ZERO,[xi]:n.ONE,[rf]:n.SRC_COLOR,[qc]:n.SRC_ALPHA,[uf]:n.SRC_ALPHA_SATURATE,[cf]:n.DST_COLOR,[of]:n.DST_ALPHA,[af]:n.ONE_MINUS_SRC_COLOR,[Xc]:n.ONE_MINUS_SRC_ALPHA,[hf]:n.ONE_MINUS_DST_COLOR,[lf]:n.ONE_MINUS_DST_ALPHA,[ff]:n.CONSTANT_COLOR,[df]:n.ONE_MINUS_CONSTANT_COLOR,[pf]:n.CONSTANT_ALPHA,[mf]:n.ONE_MINUS_CONSTANT_ALPHA};function de(Z,Re,ce,Me,be,xe,We,Ve,Et,bt){if(Z===Ht){x===!0&&(Q(n.BLEND),x=!1);return}if(x===!1&&(X(n.BLEND),x=!0),Z!==hs){if(Z!==h||bt!==T){if((b!==gi||R!==gi)&&(n.blendEquation(n.FUNC_ADD),b=gi,R=gi),bt)switch(Z){case Rr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Vc:n.blendFunc(n.ONE,n.ONE);break;case Gc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Wc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:rt("WebGLState: Invalid blending: ",Z);break}else switch(Z){case Rr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Vc:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Gc:rt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Wc:rt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:rt("WebGLState: Invalid blending: ",Z);break}A=null,S=null,C=null,I=null,y.set(0,0,0),v=0,h=Z,T=bt}return}be=be||Re,xe=xe||ce,We=We||Me,(Re!==b||be!==R)&&(n.blendEquationSeparate(ye[Re],ye[be]),b=Re,R=be),(ce!==A||Me!==S||xe!==C||We!==I)&&(n.blendFuncSeparate(me[ce],me[Me],me[xe],me[We]),A=ce,S=Me,C=xe,I=We),(Ve.equals(y)===!1||Et!==v)&&(n.blendColor(Ve.r,Ve.g,Ve.b,Et),y.copy(Ve),v=Et),h=Z,T=!1}function j(Z,Re){Z.side===dn?Q(n.CULL_FACE):X(n.CULL_FACE);let ce=Z.side===In;Re&&(ce=!ce),fe(ce),Z.blending===Rr&&Z.transparent===!1?de(Ht):de(Z.blending,Z.blendEquation,Z.blendSrc,Z.blendDst,Z.blendEquationAlpha,Z.blendSrcAlpha,Z.blendDstAlpha,Z.blendColor,Z.blendAlpha,Z.premultipliedAlpha),a.setFunc(Z.depthFunc),a.setTest(Z.depthTest),a.setMask(Z.depthWrite),r.setMask(Z.colorWrite);let Me=Z.stencilWrite;o.setTest(Me),Me&&(o.setMask(Z.stencilWriteMask),o.setFunc(Z.stencilFunc,Z.stencilRef,Z.stencilFuncMask),o.setOp(Z.stencilFail,Z.stencilZFail,Z.stencilZPass)),ge(Z.polygonOffset,Z.polygonOffsetFactor,Z.polygonOffsetUnits),Z.alphaToCoverage===!0?X(n.SAMPLE_ALPHA_TO_COVERAGE):Q(n.SAMPLE_ALPHA_TO_COVERAGE)}function fe(Z){E!==Z&&(Z?n.frontFace(n.CW):n.frontFace(n.CCW),E=Z)}function ve(Z){Z!==Ku?(X(n.CULL_FACE),Z!==g&&(Z===Hc?n.cullFace(n.BACK):Z===ju?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Q(n.CULL_FACE),g=Z}function Te(Z){Z!==w&&(D&&n.lineWidth(Z),w=Z)}function ge(Z,Re,ce){Z?(X(n.POLYGON_OFFSET_FILL),(m!==Re||_!==ce)&&(m=Re,_=ce,a.getReversed()&&(Re=-Re),n.polygonOffset(Re,ce))):Q(n.POLYGON_OFFSET_FILL)}function je(Z){Z?X(n.SCISSOR_TEST):Q(n.SCISSOR_TEST)}function Ge(Z){Z===void 0&&(Z=n.TEXTURE0+L-1),O!==Z&&(n.activeTexture(Z),O=Z)}function Y(Z,Re,ce){ce===void 0&&(O===null?ce=n.TEXTURE0+L-1:ce=O);let Me=k[ce];Me===void 0&&(Me={type:void 0,texture:void 0},k[ce]=Me),(Me.type!==Z||Me.texture!==Re)&&(O!==ce&&(n.activeTexture(ce),O=ce),n.bindTexture(Z,Re||z[Z]),Me.type=Z,Me.texture=Re)}function $e(){let Z=k[O];Z!==void 0&&Z.type!==void 0&&(n.bindTexture(Z.type,null),Z.type=void 0,Z.texture=void 0)}function ze(){try{n.compressedTexImage2D(...arguments)}catch(Z){rt("WebGLState:",Z)}}function V(){try{n.compressedTexImage3D(...arguments)}catch(Z){rt("WebGLState:",Z)}}function U(){try{n.texSubImage2D(...arguments)}catch(Z){rt("WebGLState:",Z)}}function K(){try{n.texSubImage3D(...arguments)}catch(Z){rt("WebGLState:",Z)}}function te(){try{n.compressedTexSubImage2D(...arguments)}catch(Z){rt("WebGLState:",Z)}}function he(){try{n.compressedTexSubImage3D(...arguments)}catch(Z){rt("WebGLState:",Z)}}function _e(){try{n.texStorage2D(...arguments)}catch(Z){rt("WebGLState:",Z)}}function Se(){try{n.texStorage3D(...arguments)}catch(Z){rt("WebGLState:",Z)}}function oe(){try{n.texImage2D(...arguments)}catch(Z){rt("WebGLState:",Z)}}function ue(){try{n.texImage3D(...arguments)}catch(Z){rt("WebGLState:",Z)}}function Pe(Z){return d[Z]!==void 0?d[Z]:n.getParameter(Z)}function Ue(Z,Re){d[Z]!==Re&&(n.pixelStorei(Z,Re),d[Z]=Re)}function Ae(Z){H.equals(Z)===!1&&(n.scissor(Z.x,Z.y,Z.z,Z.w),H.copy(Z))}function Ee(Z){q.equals(Z)===!1&&(n.viewport(Z.x,Z.y,Z.z,Z.w),q.copy(Z))}function ke(Z,Re){let ce=l.get(Re);ce===void 0&&(ce=new WeakMap,l.set(Re,ce));let Me=ce.get(Z);Me===void 0&&(Me=n.getUniformBlockIndex(Re,Z.name),ce.set(Z,Me))}function He(Z,Re){let Me=l.get(Re).get(Z);c.get(Re)!==Me&&(n.uniformBlockBinding(Re,Me,Z.__bindingPointIndex),c.set(Re,Me))}function Je(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),f={},d={},O=null,k={},u={},p=new WeakMap,M=[],P=null,x=!1,h=null,b=null,A=null,S=null,R=null,C=null,I=null,y=new vt(0,0,0),v=0,T=!1,E=null,g=null,w=null,m=null,_=null,H.set(0,0,n.canvas.width,n.canvas.height),q.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:X,disable:Q,bindFramebuffer:re,drawBuffers:ne,useProgram:pe,setBlending:de,setMaterial:j,setFlipSided:fe,setCullFace:ve,setLineWidth:Te,setPolygonOffset:ge,setScissorTest:je,activeTexture:Ge,bindTexture:Y,unbindTexture:$e,compressedTexImage2D:ze,compressedTexImage3D:V,texImage2D:oe,texImage3D:ue,pixelStorei:Ue,getParameter:Pe,updateUBOMapping:ke,uniformBlockBinding:He,texStorage2D:_e,texStorage3D:Se,texSubImage2D:U,texSubImage3D:K,compressedTexSubImage2D:te,compressedTexSubImage3D:he,scissor:Ae,viewport:Ee,reset:Je}}function kv(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new et,f=new WeakMap,d=new Set,u,p=new WeakMap,M=!1;try{M=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function P(V,U){return M?new OffscreenCanvas(V,U):ia("canvas")}function x(V,U,K){let te=1,he=ze(V);if((he.width>K||he.height>K)&&(te=K/Math.max(he.width,he.height)),te<1)if(typeof HTMLImageElement<"u"&&V instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&V instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&V instanceof ImageBitmap||typeof VideoFrame<"u"&&V instanceof VideoFrame){let _e=Math.floor(te*he.width),Se=Math.floor(te*he.height);u===void 0&&(u=P(_e,Se));let oe=U?P(_e,Se):u;return oe.width=_e,oe.height=Se,oe.getContext("2d").drawImage(V,0,0,_e,Se),nt("WebGLRenderer: Texture has been resized from ("+he.width+"x"+he.height+") to ("+_e+"x"+Se+")."),oe}else return"data"in V&&nt("WebGLRenderer: Image in DataTexture is too big ("+he.width+"x"+he.height+")."),V;return V}function h(V){return V.generateMipmaps}function b(V){n.generateMipmap(V)}function A(V){return V.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:V.isWebGL3DRenderTarget?n.TEXTURE_3D:V.isWebGLArrayRenderTarget||V.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(V,U,K,te,he,_e=!1){if(V!==null){if(n[V]!==void 0)return n[V];nt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+V+"'")}let Se;te&&(Se=e.get("EXT_texture_norm16"),Se||nt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let oe=U;if(U===n.RED&&(K===n.FLOAT&&(oe=n.R32F),K===n.HALF_FLOAT&&(oe=n.R16F),K===n.UNSIGNED_BYTE&&(oe=n.R8),K===n.UNSIGNED_SHORT&&Se&&(oe=Se.R16_EXT),K===n.SHORT&&Se&&(oe=Se.R16_SNORM_EXT)),U===n.RED_INTEGER&&(K===n.UNSIGNED_BYTE&&(oe=n.R8UI),K===n.UNSIGNED_SHORT&&(oe=n.R16UI),K===n.UNSIGNED_INT&&(oe=n.R32UI),K===n.BYTE&&(oe=n.R8I),K===n.SHORT&&(oe=n.R16I),K===n.INT&&(oe=n.R32I)),U===n.RG&&(K===n.FLOAT&&(oe=n.RG32F),K===n.HALF_FLOAT&&(oe=n.RG16F),K===n.UNSIGNED_BYTE&&(oe=n.RG8),K===n.UNSIGNED_SHORT&&Se&&(oe=Se.RG16_EXT),K===n.SHORT&&Se&&(oe=Se.RG16_SNORM_EXT)),U===n.RG_INTEGER&&(K===n.UNSIGNED_BYTE&&(oe=n.RG8UI),K===n.UNSIGNED_SHORT&&(oe=n.RG16UI),K===n.UNSIGNED_INT&&(oe=n.RG32UI),K===n.BYTE&&(oe=n.RG8I),K===n.SHORT&&(oe=n.RG16I),K===n.INT&&(oe=n.RG32I)),U===n.RGB_INTEGER&&(K===n.UNSIGNED_BYTE&&(oe=n.RGB8UI),K===n.UNSIGNED_SHORT&&(oe=n.RGB16UI),K===n.UNSIGNED_INT&&(oe=n.RGB32UI),K===n.BYTE&&(oe=n.RGB8I),K===n.SHORT&&(oe=n.RGB16I),K===n.INT&&(oe=n.RGB32I)),U===n.RGBA_INTEGER&&(K===n.UNSIGNED_BYTE&&(oe=n.RGBA8UI),K===n.UNSIGNED_SHORT&&(oe=n.RGBA16UI),K===n.UNSIGNED_INT&&(oe=n.RGBA32UI),K===n.BYTE&&(oe=n.RGBA8I),K===n.SHORT&&(oe=n.RGBA16I),K===n.INT&&(oe=n.RGBA32I)),U===n.RGB&&(K===n.UNSIGNED_SHORT&&Se&&(oe=Se.RGB16_EXT),K===n.SHORT&&Se&&(oe=Se.RGB16_SNORM_EXT),K===n.UNSIGNED_INT_5_9_9_9_REV&&(oe=n.RGB9_E5),K===n.UNSIGNED_INT_10F_11F_11F_REV&&(oe=n.R11F_G11F_B10F)),U===n.RGBA){let ue=_e?ta:wt.getTransfer(he);K===n.FLOAT&&(oe=n.RGBA32F),K===n.HALF_FLOAT&&(oe=n.RGBA16F),K===n.UNSIGNED_BYTE&&(oe=ue===kt?n.SRGB8_ALPHA8:n.RGBA8),K===n.UNSIGNED_SHORT&&Se&&(oe=Se.RGBA16_EXT),K===n.SHORT&&Se&&(oe=Se.RGBA16_SNORM_EXT),K===n.UNSIGNED_SHORT_4_4_4_4&&(oe=n.RGBA4),K===n.UNSIGNED_SHORT_5_5_5_1&&(oe=n.RGB5_A1)}return(oe===n.R16F||oe===n.R32F||oe===n.RG16F||oe===n.RG32F||oe===n.RGBA16F||oe===n.RGBA32F)&&e.get("EXT_color_buffer_float"),oe}function R(V,U){let K;return V?U===null||U===Xn||U===Pr?K=n.DEPTH24_STENCIL8:U===Dn?K=n.DEPTH32F_STENCIL8:U===Cr&&(K=n.DEPTH24_STENCIL8,nt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):U===null||U===Xn||U===Pr?K=n.DEPTH_COMPONENT24:U===Dn?K=n.DEPTH_COMPONENT32F:U===Cr&&(K=n.DEPTH_COMPONENT16),K}function C(V,U){return h(V)===!0||V.isFramebufferTexture&&V.minFilter!==fn&&V.minFilter!==xt?Math.log2(Math.max(U.width,U.height))+1:V.mipmaps!==void 0&&V.mipmaps.length>0?V.mipmaps.length:V.isCompressedTexture&&Array.isArray(V.image)?U.mipmaps.length:1}function I(V){let U=V.target;U.removeEventListener("dispose",I),v(U),U.isVideoTexture&&f.delete(U),U.isHTMLTexture&&d.delete(U)}function y(V){let U=V.target;U.removeEventListener("dispose",y),E(U)}function v(V){let U=i.get(V);if(U.__webglInit===void 0)return;let K=V.source,te=p.get(K);if(te){let he=te[U.__cacheKey];he.usedTimes--,he.usedTimes===0&&T(V),Object.keys(te).length===0&&p.delete(K)}i.remove(V)}function T(V){let U=i.get(V);n.deleteTexture(U.__webglTexture);let K=V.source,te=p.get(K);delete te[U.__cacheKey],a.memory.textures--}function E(V){let U=i.get(V);if(V.depthTexture&&(V.depthTexture.dispose(),i.remove(V.depthTexture)),V.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(U.__webglFramebuffer[te]))for(let he=0;he<U.__webglFramebuffer[te].length;he++)n.deleteFramebuffer(U.__webglFramebuffer[te][he]);else n.deleteFramebuffer(U.__webglFramebuffer[te]);U.__webglDepthbuffer&&n.deleteRenderbuffer(U.__webglDepthbuffer[te])}else{if(Array.isArray(U.__webglFramebuffer))for(let te=0;te<U.__webglFramebuffer.length;te++)n.deleteFramebuffer(U.__webglFramebuffer[te]);else n.deleteFramebuffer(U.__webglFramebuffer);if(U.__webglDepthbuffer&&n.deleteRenderbuffer(U.__webglDepthbuffer),U.__webglMultisampledFramebuffer&&n.deleteFramebuffer(U.__webglMultisampledFramebuffer),U.__webglColorRenderbuffer)for(let te=0;te<U.__webglColorRenderbuffer.length;te++)U.__webglColorRenderbuffer[te]&&n.deleteRenderbuffer(U.__webglColorRenderbuffer[te]);U.__webglDepthRenderbuffer&&n.deleteRenderbuffer(U.__webglDepthRenderbuffer)}let K=V.textures;for(let te=0,he=K.length;te<he;te++){let _e=i.get(K[te]);_e.__webglTexture&&(n.deleteTexture(_e.__webglTexture),a.memory.textures--),i.remove(K[te])}i.remove(V)}let g=0;function w(){g=0}function m(){return g}function _(V){g=V}function L(){let V=g;return V>=s.maxTextures&&nt("WebGLTextures: Trying to use "+(V+1)+" texture units while this GPU supports only "+s.maxTextures),g+=1,V}function D(V){let U=[];return U.push(V.wrapS),U.push(V.wrapT),U.push(V.wrapR||0),U.push(V.magFilter),U.push(V.minFilter),U.push(V.anisotropy),U.push(V.internalFormat),U.push(V.format),U.push(V.type),U.push(V.generateMipmaps),U.push(V.premultiplyAlpha),U.push(V.flipY),U.push(V.unpackAlignment),U.push(V.colorSpace),U.join()}function N(V,U){let K=i.get(V);if(V.isVideoTexture&&Y(V),V.isRenderTargetTexture===!1&&V.isExternalTexture!==!0&&V.version>0&&K.__version!==V.version){let te=V.image;if(te===null)nt("WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)nt("WebGLRenderer: Texture marked for update but image is incomplete");else{Q(K,V,U);return}}else V.isExternalTexture&&(K.__webglTexture=V.sourceTexture?V.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,K.__webglTexture,n.TEXTURE0+U)}function F(V,U){let K=i.get(V);if(V.isRenderTargetTexture===!1&&V.version>0&&K.__version!==V.version){Q(K,V,U);return}else V.isExternalTexture&&(K.__webglTexture=V.sourceTexture?V.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,K.__webglTexture,n.TEXTURE0+U)}function O(V,U){let K=i.get(V);if(V.isRenderTargetTexture===!1&&V.version>0&&K.__version!==V.version){Q(K,V,U);return}t.bindTexture(n.TEXTURE_3D,K.__webglTexture,n.TEXTURE0+U)}function k(V,U){let K=i.get(V);if(V.isCubeDepthTexture!==!0&&V.version>0&&K.__version!==V.version){re(K,V,U);return}t.bindTexture(n.TEXTURE_CUBE_MAP,K.__webglTexture,n.TEXTURE0+U)}let W={[To]:n.REPEAT,[wi]:n.CLAMP_TO_EDGE,[Ao]:n.MIRRORED_REPEAT},G={[fn]:n.NEAREST,[vf]:n.NEAREST_MIPMAP_NEAREST,[ma]:n.NEAREST_MIPMAP_LINEAR,[xt]:n.LINEAR,[jo]:n.LINEAR_MIPMAP_NEAREST,[pn]:n.LINEAR_MIPMAP_LINEAR},H={[bf]:n.NEVER,[Af]:n.ALWAYS,[wf]:n.LESS,[Nl]:n.LEQUAL,[Sf]:n.EQUAL,[Ul]:n.GEQUAL,[Ef]:n.GREATER,[Tf]:n.NOTEQUAL};function q(V,U){if(U.type===Dn&&e.has("OES_texture_float_linear")===!1&&(U.magFilter===xt||U.magFilter===jo||U.magFilter===ma||U.magFilter===pn||U.minFilter===xt||U.minFilter===jo||U.minFilter===ma||U.minFilter===pn)&&nt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(V,n.TEXTURE_WRAP_S,W[U.wrapS]),n.texParameteri(V,n.TEXTURE_WRAP_T,W[U.wrapT]),(V===n.TEXTURE_3D||V===n.TEXTURE_2D_ARRAY)&&n.texParameteri(V,n.TEXTURE_WRAP_R,W[U.wrapR]),n.texParameteri(V,n.TEXTURE_MAG_FILTER,G[U.magFilter]),n.texParameteri(V,n.TEXTURE_MIN_FILTER,G[U.minFilter]),U.compareFunction&&(n.texParameteri(V,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(V,n.TEXTURE_COMPARE_FUNC,H[U.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(U.magFilter===fn||U.minFilter!==ma&&U.minFilter!==pn||U.type===Dn&&e.has("OES_texture_float_linear")===!1)return;if(U.anisotropy>1||i.get(U).__currentAnisotropy){let K=e.get("EXT_texture_filter_anisotropic");n.texParameterf(V,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(U.anisotropy,s.getMaxAnisotropy())),i.get(U).__currentAnisotropy=U.anisotropy}}}function $(V,U){let K=!1;V.__webglInit===void 0&&(V.__webglInit=!0,U.addEventListener("dispose",I));let te=U.source,he=p.get(te);he===void 0&&(he={},p.set(te,he));let _e=D(U);if(_e!==V.__cacheKey){he[_e]===void 0&&(he[_e]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,K=!0),he[_e].usedTimes++;let Se=he[V.__cacheKey];Se!==void 0&&(he[V.__cacheKey].usedTimes--,Se.usedTimes===0&&T(U)),V.__cacheKey=_e,V.__webglTexture=he[_e].texture}return K}function z(V,U,K){return Math.floor(Math.floor(V/K)/U)}function X(V,U,K,te){let _e=V.updateRanges;if(_e.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,U.width,U.height,K,te,U.data);else{_e.sort((Ue,Ae)=>Ue.start-Ae.start);let Se=0;for(let Ue=1;Ue<_e.length;Ue++){let Ae=_e[Se],Ee=_e[Ue],ke=Ae.start+Ae.count,He=z(Ee.start,U.width,4),Je=z(Ae.start,U.width,4);Ee.start<=ke+1&&He===Je&&z(Ee.start+Ee.count-1,U.width,4)===He?Ae.count=Math.max(Ae.count,Ee.start+Ee.count-Ae.start):(++Se,_e[Se]=Ee)}_e.length=Se+1;let oe=t.getParameter(n.UNPACK_ROW_LENGTH),ue=t.getParameter(n.UNPACK_SKIP_PIXELS),Pe=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,U.width);for(let Ue=0,Ae=_e.length;Ue<Ae;Ue++){let Ee=_e[Ue],ke=Math.floor(Ee.start/4),He=Math.ceil(Ee.count/4),Je=ke%U.width,Z=Math.floor(ke/U.width),Re=He,ce=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Je),t.pixelStorei(n.UNPACK_SKIP_ROWS,Z),t.texSubImage2D(n.TEXTURE_2D,0,Je,Z,Re,ce,K,te,U.data)}V.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,oe),t.pixelStorei(n.UNPACK_SKIP_PIXELS,ue),t.pixelStorei(n.UNPACK_SKIP_ROWS,Pe)}}function Q(V,U,K){let te=n.TEXTURE_2D;(U.isDataArrayTexture||U.isCompressedArrayTexture)&&(te=n.TEXTURE_2D_ARRAY),U.isData3DTexture&&(te=n.TEXTURE_3D);let he=$(V,U),_e=U.source;t.bindTexture(te,V.__webglTexture,n.TEXTURE0+K);let Se=i.get(_e);if(_e.version!==Se.__version||he===!0){if(t.activeTexture(n.TEXTURE0+K),(typeof ImageBitmap<"u"&&U.image instanceof ImageBitmap)===!1){let ce=wt.getPrimaries(wt.workingColorSpace),Me=U.colorSpace===ei?null:wt.getPrimaries(U.colorSpace),be=U.colorSpace===ei||ce===Me?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,U.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,be)}t.pixelStorei(n.UNPACK_ALIGNMENT,U.unpackAlignment);let ue=x(U.image,!1,s.maxTextureSize);ue=$e(U,ue);let Pe=r.convert(U.format,U.colorSpace),Ue=r.convert(U.type),Ae=S(U.internalFormat,Pe,Ue,U.normalized,U.colorSpace,U.isVideoTexture);q(te,U);let Ee,ke=U.mipmaps,He=U.isVideoTexture!==!0,Je=Se.__version===void 0||he===!0,Z=_e.dataReady,Re=C(U,ue);if(U.isDepthTexture)Ae=R(U.format===fs,U.type),Je&&(He?t.texStorage2D(n.TEXTURE_2D,1,Ae,ue.width,ue.height):t.texImage2D(n.TEXTURE_2D,0,Ae,ue.width,ue.height,0,Pe,Ue,null));else if(U.isDataTexture)if(ke.length>0){He&&Je&&t.texStorage2D(n.TEXTURE_2D,Re,Ae,ke[0].width,ke[0].height);for(let ce=0,Me=ke.length;ce<Me;ce++)Ee=ke[ce],He?Z&&t.texSubImage2D(n.TEXTURE_2D,ce,0,0,Ee.width,Ee.height,Pe,Ue,Ee.data):t.texImage2D(n.TEXTURE_2D,ce,Ae,Ee.width,Ee.height,0,Pe,Ue,Ee.data);U.generateMipmaps=!1}else He?(Je&&t.texStorage2D(n.TEXTURE_2D,Re,Ae,ue.width,ue.height),Z&&X(U,ue,Pe,Ue)):t.texImage2D(n.TEXTURE_2D,0,Ae,ue.width,ue.height,0,Pe,Ue,ue.data);else if(U.isCompressedTexture)if(U.isCompressedArrayTexture){He&&Je&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Re,Ae,ke[0].width,ke[0].height,ue.depth);for(let ce=0,Me=ke.length;ce<Me;ce++)if(Ee=ke[ce],U.format!==ln)if(Pe!==null)if(He){if(Z)if(U.layerUpdates.size>0){let be=gh(Ee.width,Ee.height,U.format,U.type);for(let xe of U.layerUpdates){let We=Ee.data.subarray(xe*be/Ee.data.BYTES_PER_ELEMENT,(xe+1)*be/Ee.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,xe,Ee.width,Ee.height,1,Pe,We)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,0,Ee.width,Ee.height,ue.depth,Pe,Ee.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ce,Ae,Ee.width,Ee.height,ue.depth,0,Ee.data,0,0);else nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else He?Z&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,0,Ee.width,Ee.height,ue.depth,Pe,Ue,Ee.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ce,Ae,Ee.width,Ee.height,ue.depth,0,Pe,Ue,Ee.data);U.layerUpdates.size>0&&U.clearLayerUpdates()}else{He&&Je&&t.texStorage2D(n.TEXTURE_2D,Re,Ae,ke[0].width,ke[0].height);for(let ce=0,Me=ke.length;ce<Me;ce++)Ee=ke[ce],U.format!==ln?Pe!==null?He?Z&&t.compressedTexSubImage2D(n.TEXTURE_2D,ce,0,0,Ee.width,Ee.height,Pe,Ee.data):t.compressedTexImage2D(n.TEXTURE_2D,ce,Ae,Ee.width,Ee.height,0,Ee.data):nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):He?Z&&t.texSubImage2D(n.TEXTURE_2D,ce,0,0,Ee.width,Ee.height,Pe,Ue,Ee.data):t.texImage2D(n.TEXTURE_2D,ce,Ae,Ee.width,Ee.height,0,Pe,Ue,Ee.data)}else if(U.isDataArrayTexture)if(He){if(Je&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Re,Ae,ue.width,ue.height,ue.depth),Z)if(U.layerUpdates.size>0){let ce=gh(ue.width,ue.height,U.format,U.type);for(let Me of U.layerUpdates){let be=ue.data.subarray(Me*ce/ue.data.BYTES_PER_ELEMENT,(Me+1)*ce/ue.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Me,ue.width,ue.height,1,Pe,Ue,be)}U.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ue.width,ue.height,ue.depth,Pe,Ue,ue.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ae,ue.width,ue.height,ue.depth,0,Pe,Ue,ue.data);else if(U.isData3DTexture)He?(Je&&t.texStorage3D(n.TEXTURE_3D,Re,Ae,ue.width,ue.height,ue.depth),Z&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ue.width,ue.height,ue.depth,Pe,Ue,ue.data)):t.texImage3D(n.TEXTURE_3D,0,Ae,ue.width,ue.height,ue.depth,0,Pe,Ue,ue.data);else if(U.isFramebufferTexture){if(Je)if(He)t.texStorage2D(n.TEXTURE_2D,Re,Ae,ue.width,ue.height);else{let ce=ue.width,Me=ue.height;for(let be=0;be<Re;be++)t.texImage2D(n.TEXTURE_2D,be,Ae,ce,Me,0,Pe,Ue,null),ce>>=1,Me>>=1}}else if(U.isHTMLTexture){if("texElementImage2D"in n){let ce=n.canvas;if(ce.hasAttribute("layoutsubtree")||ce.setAttribute("layoutsubtree","true"),ue.parentNode!==ce){ce.appendChild(ue),d.add(U),ce.onpaint=Me=>{let be=Me.changedElements;for(let xe of d)be.includes(xe.image)&&(xe.needsUpdate=!0)},ce.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,ue);else{let be=n.RGBA,xe=n.RGBA,We=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,be,xe,We,ue)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ke.length>0){if(He&&Je){let ce=ze(ke[0]);t.texStorage2D(n.TEXTURE_2D,Re,Ae,ce.width,ce.height)}for(let ce=0,Me=ke.length;ce<Me;ce++)Ee=ke[ce],He?Z&&t.texSubImage2D(n.TEXTURE_2D,ce,0,0,Pe,Ue,Ee):t.texImage2D(n.TEXTURE_2D,ce,Ae,Pe,Ue,Ee);U.generateMipmaps=!1}else if(He){if(Je){let ce=ze(ue);t.texStorage2D(n.TEXTURE_2D,Re,Ae,ce.width,ce.height)}Z&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Pe,Ue,ue)}else t.texImage2D(n.TEXTURE_2D,0,Ae,Pe,Ue,ue);h(U)&&b(te),Se.__version=_e.version,U.onUpdate&&U.onUpdate(U)}V.__version=U.version}function re(V,U,K){if(U.image.length!==6)return;let te=$(V,U),he=U.source;t.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture,n.TEXTURE0+K);let _e=i.get(he);if(he.version!==_e.__version||te===!0){t.activeTexture(n.TEXTURE0+K);let Se=wt.getPrimaries(wt.workingColorSpace),oe=U.colorSpace===ei?null:wt.getPrimaries(U.colorSpace),ue=U.colorSpace===ei||Se===oe?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,U.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,U.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ue);let Pe=U.isCompressedTexture||U.image[0].isCompressedTexture,Ue=U.image[0]&&U.image[0].isDataTexture,Ae=[];for(let xe=0;xe<6;xe++)!Pe&&!Ue?Ae[xe]=x(U.image[xe],!0,s.maxCubemapSize):Ae[xe]=Ue?U.image[xe].image:U.image[xe],Ae[xe]=$e(U,Ae[xe]);let Ee=Ae[0],ke=r.convert(U.format,U.colorSpace),He=r.convert(U.type),Je=S(U.internalFormat,ke,He,U.normalized,U.colorSpace),Z=U.isVideoTexture!==!0,Re=_e.__version===void 0||te===!0,ce=he.dataReady,Me=C(U,Ee);q(n.TEXTURE_CUBE_MAP,U);let be;if(Pe){Z&&Re&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Me,Je,Ee.width,Ee.height);for(let xe=0;xe<6;xe++){be=Ae[xe].mipmaps;for(let We=0;We<be.length;We++){let Ve=be[We];U.format!==ln?ke!==null?Z?ce&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,We,0,0,Ve.width,Ve.height,ke,Ve.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,We,Je,Ve.width,Ve.height,0,Ve.data):nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Z?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,We,0,0,Ve.width,Ve.height,ke,He,Ve.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,We,Je,Ve.width,Ve.height,0,ke,He,Ve.data)}}}else{if(be=U.mipmaps,Z&&Re){be.length>0&&Me++;let xe=ze(Ae[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Me,Je,xe.width,xe.height)}for(let xe=0;xe<6;xe++)if(Ue){Z?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,Ae[xe].width,Ae[xe].height,ke,He,Ae[xe].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,Je,Ae[xe].width,Ae[xe].height,0,ke,He,Ae[xe].data);for(let We=0;We<be.length;We++){let Et=be[We].image[xe].image;Z?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,We+1,0,0,Et.width,Et.height,ke,He,Et.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,We+1,Je,Et.width,Et.height,0,ke,He,Et.data)}}else{Z?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,ke,He,Ae[xe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,Je,ke,He,Ae[xe]);for(let We=0;We<be.length;We++){let Ve=be[We];Z?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,We+1,0,0,ke,He,Ve.image[xe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,We+1,Je,ke,He,Ve.image[xe])}}}h(U)&&b(n.TEXTURE_CUBE_MAP),_e.__version=he.version,U.onUpdate&&U.onUpdate(U)}V.__version=U.version}function ne(V,U,K,te,he,_e){let Se=r.convert(K.format,K.colorSpace),oe=r.convert(K.type),ue=S(K.internalFormat,Se,oe,K.normalized,K.colorSpace),Pe=i.get(U),Ue=i.get(K);if(Ue.__renderTarget=U,!Pe.__hasExternalTextures){let Ae=Math.max(1,U.width>>_e),Ee=Math.max(1,U.height>>_e);he===n.TEXTURE_3D||he===n.TEXTURE_2D_ARRAY?t.texImage3D(he,_e,ue,Ae,Ee,U.depth,0,Se,oe,null):t.texImage2D(he,_e,ue,Ae,Ee,0,Se,oe,null)}t.bindFramebuffer(n.FRAMEBUFFER,V),Ge(U)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,te,he,Ue.__webglTexture,0,je(U)):(he===n.TEXTURE_2D||he>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&he<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,te,he,Ue.__webglTexture,_e),t.bindFramebuffer(n.FRAMEBUFFER,null)}function pe(V,U,K){if(n.bindRenderbuffer(n.RENDERBUFFER,V),U.depthBuffer){let te=U.depthTexture,he=te&&te.isDepthTexture?te.type:null,_e=R(U.stencilBuffer,he),Se=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Ge(U)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,je(U),_e,U.width,U.height):K?n.renderbufferStorageMultisample(n.RENDERBUFFER,je(U),_e,U.width,U.height):n.renderbufferStorage(n.RENDERBUFFER,_e,U.width,U.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Se,n.RENDERBUFFER,V)}else{let te=U.textures;for(let he=0;he<te.length;he++){let _e=te[he],Se=r.convert(_e.format,_e.colorSpace),oe=r.convert(_e.type),ue=S(_e.internalFormat,Se,oe,_e.normalized,_e.colorSpace);Ge(U)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,je(U),ue,U.width,U.height):K?n.renderbufferStorageMultisample(n.RENDERBUFFER,je(U),ue,U.width,U.height):n.renderbufferStorage(n.RENDERBUFFER,ue,U.width,U.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ye(V,U,K){let te=U.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,V),!(U.depthTexture&&U.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let he=i.get(U.depthTexture);if(he.__renderTarget=U,(!he.__webglTexture||U.depthTexture.image.width!==U.width||U.depthTexture.image.height!==U.height)&&(U.depthTexture.image.width=U.width,U.depthTexture.image.height=U.height,U.depthTexture.needsUpdate=!0),te){if(he.__webglInit===void 0&&(he.__webglInit=!0,U.depthTexture.addEventListener("dispose",I)),he.__webglTexture===void 0){he.__webglTexture=n.createTexture(),t.bindTexture(n.TEXTURE_CUBE_MAP,he.__webglTexture),q(n.TEXTURE_CUBE_MAP,U.depthTexture);let Pe=r.convert(U.depthTexture.format),Ue=r.convert(U.depthTexture.type),Ae;U.depthTexture.format===Si?Ae=n.DEPTH_COMPONENT24:U.depthTexture.format===fs&&(Ae=n.DEPTH24_STENCIL8);for(let Ee=0;Ee<6;Ee++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,Ae,U.width,U.height,0,Pe,Ue,null)}}else N(U.depthTexture,0);let _e=he.__webglTexture,Se=je(U),oe=te?n.TEXTURE_CUBE_MAP_POSITIVE_X+K:n.TEXTURE_2D,ue=U.depthTexture.format===fs?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(U.depthTexture.format===Si)Ge(U)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ue,oe,_e,0,Se):n.framebufferTexture2D(n.FRAMEBUFFER,ue,oe,_e,0);else if(U.depthTexture.format===fs)Ge(U)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ue,oe,_e,0,Se):n.framebufferTexture2D(n.FRAMEBUFFER,ue,oe,_e,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function me(V){let U=i.get(V),K=V.isWebGLCubeRenderTarget===!0;if(U.__boundDepthTexture!==V.depthTexture){let te=V.depthTexture;if(U.__depthDisposeCallback&&U.__depthDisposeCallback(),te){let he=()=>{delete U.__boundDepthTexture,delete U.__depthDisposeCallback,te.removeEventListener("dispose",he)};te.addEventListener("dispose",he),U.__depthDisposeCallback=he}U.__boundDepthTexture=te}if(V.depthTexture&&!U.__autoAllocateDepthBuffer)if(K)for(let te=0;te<6;te++)ye(U.__webglFramebuffer[te],V,te);else{let te=V.texture.mipmaps;te&&te.length>0?ye(U.__webglFramebuffer[0],V,0):ye(U.__webglFramebuffer,V,0)}else if(K){U.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(n.FRAMEBUFFER,U.__webglFramebuffer[te]),U.__webglDepthbuffer[te]===void 0)U.__webglDepthbuffer[te]=n.createRenderbuffer(),pe(U.__webglDepthbuffer[te],V,!1);else{let he=V.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_e=U.__webglDepthbuffer[te];n.bindRenderbuffer(n.RENDERBUFFER,_e),n.framebufferRenderbuffer(n.FRAMEBUFFER,he,n.RENDERBUFFER,_e)}}else{let te=V.texture.mipmaps;if(te&&te.length>0?t.bindFramebuffer(n.FRAMEBUFFER,U.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,U.__webglFramebuffer),U.__webglDepthbuffer===void 0)U.__webglDepthbuffer=n.createRenderbuffer(),pe(U.__webglDepthbuffer,V,!1);else{let he=V.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_e=U.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,_e),n.framebufferRenderbuffer(n.FRAMEBUFFER,he,n.RENDERBUFFER,_e)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function de(V,U,K){let te=i.get(V);U!==void 0&&ne(te.__webglFramebuffer,V,V.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),K!==void 0&&me(V)}function j(V){let U=V.texture,K=i.get(V),te=i.get(U);V.addEventListener("dispose",y);let he=V.textures,_e=V.isWebGLCubeRenderTarget===!0,Se=he.length>1;if(Se||(te.__webglTexture===void 0&&(te.__webglTexture=n.createTexture()),te.__version=U.version,a.memory.textures++),_e){K.__webglFramebuffer=[];for(let oe=0;oe<6;oe++)if(U.mipmaps&&U.mipmaps.length>0){K.__webglFramebuffer[oe]=[];for(let ue=0;ue<U.mipmaps.length;ue++)K.__webglFramebuffer[oe][ue]=n.createFramebuffer()}else K.__webglFramebuffer[oe]=n.createFramebuffer()}else{if(U.mipmaps&&U.mipmaps.length>0){K.__webglFramebuffer=[];for(let oe=0;oe<U.mipmaps.length;oe++)K.__webglFramebuffer[oe]=n.createFramebuffer()}else K.__webglFramebuffer=n.createFramebuffer();if(Se)for(let oe=0,ue=he.length;oe<ue;oe++){let Pe=i.get(he[oe]);Pe.__webglTexture===void 0&&(Pe.__webglTexture=n.createTexture(),a.memory.textures++)}if(V.samples>0&&Ge(V)===!1){K.__webglMultisampledFramebuffer=n.createFramebuffer(),K.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let oe=0;oe<he.length;oe++){let ue=he[oe];K.__webglColorRenderbuffer[oe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,K.__webglColorRenderbuffer[oe]);let Pe=r.convert(ue.format,ue.colorSpace),Ue=r.convert(ue.type),Ae=S(ue.internalFormat,Pe,Ue,ue.normalized,ue.colorSpace,V.isXRRenderTarget===!0),Ee=je(V);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ee,Ae,V.width,V.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+oe,n.RENDERBUFFER,K.__webglColorRenderbuffer[oe])}n.bindRenderbuffer(n.RENDERBUFFER,null),V.depthBuffer&&(K.__webglDepthRenderbuffer=n.createRenderbuffer(),pe(K.__webglDepthRenderbuffer,V,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(_e){t.bindTexture(n.TEXTURE_CUBE_MAP,te.__webglTexture),q(n.TEXTURE_CUBE_MAP,U);for(let oe=0;oe<6;oe++)if(U.mipmaps&&U.mipmaps.length>0)for(let ue=0;ue<U.mipmaps.length;ue++)ne(K.__webglFramebuffer[oe][ue],V,U,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,ue);else ne(K.__webglFramebuffer[oe],V,U,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0);h(U)&&b(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Se){for(let oe=0,ue=he.length;oe<ue;oe++){let Pe=he[oe],Ue=i.get(Pe),Ae=n.TEXTURE_2D;(V.isWebGL3DRenderTarget||V.isWebGLArrayRenderTarget)&&(Ae=V.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Ae,Ue.__webglTexture),q(Ae,Pe),ne(K.__webglFramebuffer,V,Pe,n.COLOR_ATTACHMENT0+oe,Ae,0),h(Pe)&&b(Ae)}t.unbindTexture()}else{let oe=n.TEXTURE_2D;if((V.isWebGL3DRenderTarget||V.isWebGLArrayRenderTarget)&&(oe=V.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(oe,te.__webglTexture),q(oe,U),U.mipmaps&&U.mipmaps.length>0)for(let ue=0;ue<U.mipmaps.length;ue++)ne(K.__webglFramebuffer[ue],V,U,n.COLOR_ATTACHMENT0,oe,ue);else ne(K.__webglFramebuffer,V,U,n.COLOR_ATTACHMENT0,oe,0);h(U)&&b(oe),t.unbindTexture()}V.depthBuffer&&me(V)}function fe(V){let U=V.textures;for(let K=0,te=U.length;K<te;K++){let he=U[K];if(h(he)){let _e=A(V),Se=i.get(he).__webglTexture;t.bindTexture(_e,Se),b(_e),t.unbindTexture()}}}let ve=[],Te=[];function ge(V){if(V.samples>0){if(Ge(V)===!1){let U=V.textures,K=V.width,te=V.height,he=n.COLOR_BUFFER_BIT,_e=V.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Se=i.get(V),oe=U.length>1;if(oe)for(let Pe=0;Pe<U.length;Pe++)t.bindFramebuffer(n.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Se.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Se.__webglMultisampledFramebuffer);let ue=V.texture.mipmaps;ue&&ue.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Se.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let Pe=0;Pe<U.length;Pe++){if(V.resolveDepthBuffer&&(V.depthBuffer&&(he|=n.DEPTH_BUFFER_BIT),V.stencilBuffer&&V.resolveStencilBuffer&&(he|=n.STENCIL_BUFFER_BIT)),oe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Se.__webglColorRenderbuffer[Pe]);let Ue=i.get(U[Pe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ue,0)}n.blitFramebuffer(0,0,K,te,0,0,K,te,he,n.NEAREST),c===!0&&(ve.length=0,Te.length=0,ve.push(n.COLOR_ATTACHMENT0+Pe),V.depthBuffer&&V.storeMultisampledDepthBuffer===!1&&(ve.push(_e),Te.push(_e),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Te)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ve))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),oe)for(let Pe=0;Pe<U.length;Pe++){t.bindFramebuffer(n.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pe,n.RENDERBUFFER,Se.__webglColorRenderbuffer[Pe]);let Ue=i.get(U[Pe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Se.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pe,n.TEXTURE_2D,Ue,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Se.__webglMultisampledFramebuffer)}else if(V.depthBuffer&&V.storeMultisampledDepthBuffer===!1&&c){let U=V.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[U])}}}function je(V){return Math.min(s.maxSamples,V.samples)}function Ge(V){let U=i.get(V);return V.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&U.__useRenderToTexture!==!1}function Y(V){let U=a.render.frame;f.get(V)!==U&&(f.set(V,U),V.update())}function $e(V,U){let K=V.colorSpace,te=V.format,he=V.type;return V.isCompressedTexture===!0||V.isVideoTexture===!0||K!==ea&&K!==ei&&(wt.getTransfer(K)===kt?(te!==ln||he!==qn)&&nt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):rt("WebGLTextures: Unsupported texture color space:",K)),U}function ze(V){return typeof HTMLImageElement<"u"&&V instanceof HTMLImageElement?(l.width=V.naturalWidth||V.width,l.height=V.naturalHeight||V.height):typeof VideoFrame<"u"&&V instanceof VideoFrame?(l.width=V.displayWidth,l.height=V.displayHeight):(l.width=V.width,l.height=V.height),l}this.allocateTextureUnit=L,this.resetTextureUnits=w,this.getTextureUnits=m,this.setTextureUnits=_,this.setTexture2D=N,this.setTexture2DArray=F,this.setTexture3D=O,this.setTextureCube=k,this.rebindTextures=de,this.setupRenderTarget=j,this.updateRenderTargetMipmap=fe,this.updateMultisampleRenderTarget=ge,this.setupDepthRenderbuffer=me,this.setupFrameBufferTexture=ne,this.useMultisampledRTT=Ge,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function Ov(n,e){function t(i,s=ei){let r,a=wt.getTransfer(s);if(i===qn)return n.UNSIGNED_BYTE;if(i===el)return n.UNSIGNED_SHORT_4_4_4_4;if(i===tl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===sh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===rh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===nh)return n.BYTE;if(i===ih)return n.SHORT;if(i===Cr)return n.UNSIGNED_SHORT;if(i===Qo)return n.INT;if(i===Xn)return n.UNSIGNED_INT;if(i===Dn)return n.FLOAT;if(i===Ct)return n.HALF_FLOAT;if(i===ah)return n.ALPHA;if(i===oh)return n.RGB;if(i===ln)return n.RGBA;if(i===Si)return n.DEPTH_COMPONENT;if(i===fs)return n.DEPTH_STENCIL;if(i===ga)return n.RED;if(i===nl)return n.RED_INTEGER;if(i===Ri)return n.RG;if(i===il)return n.RG_INTEGER;if(i===sl)return n.RGBA_INTEGER;if(i===xa||i===va||i===ya||i===_a)if(a===kt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===xa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===va)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===_a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===xa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===va)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ya)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===_a)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===rl||i===al||i===ol||i===ll)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===rl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===al)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ol)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ll)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===cl||i===hl||i===ul||i===fl||i===dl||i===Ma||i===pl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===cl||i===hl)return a===kt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===ul)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===fl)return r.COMPRESSED_R11_EAC;if(i===dl)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Ma)return r.COMPRESSED_RG11_EAC;if(i===pl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===ml||i===gl||i===xl||i===vl||i===yl||i===_l||i===Ml||i===bl||i===wl||i===Sl||i===El||i===Tl||i===Al||i===Rl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===ml)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===gl)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===xl)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===vl)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===yl)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===_l)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ml)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===bl)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===wl)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Sl)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===El)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Tl)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Al)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Rl)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Cl||i===Pl||i===Il)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Cl)return a===kt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Pl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Il)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ll||i===Dl||i===ba||i===Fl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Ll)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Dl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ba)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Fl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Pr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Bv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,zv=`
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

}`,Nh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new ua(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Rt({vertexShader:Bv,fragmentShader:zv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ft(new Zt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Uh=class extends Ei{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,f=null,d=null,u=null,p=null,M=null,P=typeof XRWebGLBinding<"u",x=new Nh,h={},b=t.getContextAttributes(),A=null,S=null,R=[],C=[],I=new et,y=null,v=null,T=new gn;T.viewport=new St;let E=new gn;E.viewport=new St;let g=[T,E],w=new $o,m=null,_=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let X=R[z];return X===void 0&&(X=new Mr,R[z]=X),X.getTargetRaySpace()},this.getControllerGrip=function(z){let X=R[z];return X===void 0&&(X=new Mr,R[z]=X),X.getGripSpace()},this.getHand=function(z){let X=R[z];return X===void 0&&(X=new Mr,R[z]=X),X.getHandSpace()};function L(z){let X=C.indexOf(z.inputSource);if(X===-1)return;let Q=R[X];Q!==void 0&&(Q.update(z.inputSource,z.frame,l||a),Q.dispatchEvent({type:z.type,data:z.inputSource}))}function D(){s.removeEventListener("select",L),s.removeEventListener("selectstart",L),s.removeEventListener("selectend",L),s.removeEventListener("squeeze",L),s.removeEventListener("squeezestart",L),s.removeEventListener("squeezeend",L),s.removeEventListener("end",D),s.removeEventListener("inputsourceschange",N);for(let z=0;z<R.length;z++){let X=C[z];X!==null&&(C[z]=null,R[z].disconnect(X))}m=null,_=null,x.reset();for(let z in h)delete h[z];if(e.setRenderTarget(A),p=null,u=null,d=null,s=null,S=null,$.stop(),i.isPresenting=!1,e.setPixelRatio(y),e.setSize(I.width,I.height,!1),v!==null){let z=v.camera;z.fov=v.fov,z.zoom=v.zoom,z.updateProjectionMatrix(),v=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){r=z,i.isPresenting===!0&&nt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){o=z,i.isPresenting===!0&&nt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(z){l=z},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d===null&&P&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return M},this.getSession=function(){return s},this.setSession=async function(z){if(s=z,s!==null){if(A=e.getRenderTarget(),s.addEventListener("select",L),s.addEventListener("selectstart",L),s.addEventListener("selectend",L),s.addEventListener("squeeze",L),s.addEventListener("squeezestart",L),s.addEventListener("squeezeend",L),s.addEventListener("end",D),s.addEventListener("inputsourceschange",N),b.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(I),P&&"createProjectionLayer"in XRWebGLBinding.prototype){let Q=null,re=null,ne=null;b.depth&&(ne=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Q=b.stencil?fs:Si,re=b.stencil?Pr:Xn);let pe={colorFormat:t.RGBA8,depthFormat:ne,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(pe),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),S=new Pt(u.textureWidth,u.textureHeight,{format:ln,type:qn,depthTexture:new Ai(u.textureWidth,u.textureHeight,re,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Q={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,Q),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new Pt(p.framebufferWidth,p.framebufferHeight,{format:ln,type:qn,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),$.setContext(s),$.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function N(z){for(let X=0;X<z.removed.length;X++){let Q=z.removed[X],re=C.indexOf(Q);re>=0&&(C[re]=null,R[re].disconnect(Q))}for(let X=0;X<z.added.length;X++){let Q=z.added[X],re=C.indexOf(Q);if(re===-1){for(let pe=0;pe<R.length;pe++)if(pe>=C.length){C.push(Q),re=pe;break}else if(C[pe]===null){C[pe]=Q,re=pe;break}if(re===-1)break}let ne=R[re];ne&&ne.connect(Q)}}let F=new ee,O=new ee;function k(z,X,Q){F.setFromMatrixPosition(X.matrixWorld),O.setFromMatrixPosition(Q.matrixWorld);let re=F.distanceTo(O),ne=X.projectionMatrix.elements,pe=Q.projectionMatrix.elements,ye=ne[14]/(ne[10]-1),me=ne[14]/(ne[10]+1),de=(ne[9]+1)/ne[5],j=(ne[9]-1)/ne[5],fe=(ne[8]-1)/ne[0],ve=(pe[8]+1)/pe[0],Te=ye*fe,ge=ye*ve,je=re/(-fe+ve),Ge=je*-fe;if(X.matrixWorld.decompose(z.position,z.quaternion,z.scale),z.translateX(Ge),z.translateZ(je),z.matrixWorld.compose(z.position,z.quaternion,z.scale),z.matrixWorldInverse.copy(z.matrixWorld).invert(),ne[10]===-1)z.projectionMatrix.copy(X.projectionMatrix),z.projectionMatrixInverse.copy(X.projectionMatrixInverse);else{let Y=ye+je,$e=me+je,ze=Te-Ge,V=ge+(re-Ge),U=de*me/$e*Y,K=j*me/$e*Y;z.projectionMatrix.makePerspective(ze,V,U,K,Y,$e),z.projectionMatrixInverse.copy(z.projectionMatrix).invert()}}function W(z,X){X===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(X.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(s===null)return;let X=z.near,Q=z.far;x.texture!==null&&(x.depthNear>0&&(X=x.depthNear),x.depthFar>0&&(Q=x.depthFar)),w.near=E.near=T.near=X,w.far=E.far=T.far=Q,(m!==w.near||_!==w.far)&&(s.updateRenderState({depthNear:w.near,depthFar:w.far}),m=w.near,_=w.far),w.layers.mask=z.layers.mask|6,T.layers.mask=w.layers.mask&-5,E.layers.mask=w.layers.mask&-3;let re=z.parent,ne=w.cameras;W(w,re);for(let pe=0;pe<ne.length;pe++)W(ne[pe],re);ne.length===2?k(w,T,E):w.projectionMatrix.copy(T.projectionMatrix),v===null&&z.isPerspectiveCamera&&(v={camera:z,fov:z.fov,zoom:z.zoom}),G(z,w,re)};function G(z,X,Q){Q===null?z.matrix.copy(X.matrixWorld):(z.matrix.copy(Q.matrixWorld),z.matrix.invert(),z.matrix.multiply(X.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(X.projectionMatrix),z.projectionMatrixInverse.copy(X.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=yr*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(u===null&&p===null))return c},this.setFoveation=function(z){c=z,u!==null&&(u.fixedFoveation=z),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=z)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(w)},this.getCameraTexture=function(z){return h[z]};let H=null;function q(z,X){if(f=X.getViewerPose(l||a),M=X,f!==null){let Q=f.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let re=!1;Q.length!==w.cameras.length&&(w.cameras.length=0,re=!0);for(let me=0;me<Q.length;me++){let de=Q[me],j=null;if(p!==null)j=p.getViewport(de);else{let ve=d.getViewSubImage(u,de);j=ve.viewport,me===0&&(e.setRenderTargetTextures(S,ve.colorTexture,ve.depthStencilTexture),e.setRenderTarget(S))}let fe=g[me];fe===void 0&&(fe=new gn,fe.layers.enable(me),fe.viewport=new St,g[me]=fe),fe.matrix.fromArray(de.transform.matrix),fe.matrix.decompose(fe.position,fe.quaternion,fe.scale),fe.projectionMatrix.fromArray(de.projectionMatrix),fe.projectionMatrixInverse.copy(fe.projectionMatrix).invert(),fe.viewport.set(j.x,j.y,j.width,j.height),me===0&&(w.matrix.copy(fe.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),re===!0&&w.cameras.push(fe)}let ne=s.enabledFeatures;if(ne&&ne.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&P){d=i.getBinding();let me=d.getDepthInformation(Q[0]);me&&me.isValid&&me.texture&&x.init(me,s.renderState)}if(ne&&ne.includes("camera-access")&&P){e.state.unbindTexture(),d=i.getBinding();for(let me=0;me<Q.length;me++){let de=Q[me].camera;if(de){let j=h[de];j||(j=new ua,h[de]=j);let fe=d.getCameraImage(de);j.sourceTexture=fe}}}}for(let Q=0;Q<R.length;Q++){let re=C[Q],ne=R[Q];re!==null&&ne!==void 0&&ne.update(re,X,l||a)}H&&H(z,X),X.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:X}),M=null}let $=new sd;$.setAnimationLoop(q),this.setAnimationLoop=function(z){H=z},this.dispose=function(){}}},Hv=new jt,hd=new ot;hd.set(-1,0,0,0,1,0,0,0,1);function Vv(n,e){function t(x,h){x.matrixAutoUpdate===!0&&x.updateMatrix(),h.value.copy(x.matrix)}function i(x,h){h.color.getRGB(x.fogColor.value,dh(n)),h.isFog?(x.fogNear.value=h.near,x.fogFar.value=h.far):h.isFogExp2&&(x.fogDensity.value=h.density)}function s(x,h,b,A,S){h.isNodeMaterial?h.uniformsNeedUpdate=!1:h.isMeshBasicMaterial?r(x,h):h.isMeshLambertMaterial?(r(x,h),h.envMap&&(x.envMapIntensity.value=h.envMapIntensity)):h.isMeshToonMaterial?(r(x,h),d(x,h)):h.isMeshPhongMaterial?(r(x,h),f(x,h),h.envMap&&(x.envMapIntensity.value=h.envMapIntensity)):h.isMeshStandardMaterial?(r(x,h),u(x,h),h.isMeshPhysicalMaterial&&p(x,h,S)):h.isMeshMatcapMaterial?(r(x,h),M(x,h)):h.isMeshDepthMaterial?r(x,h):h.isMeshDistanceMaterial?(r(x,h),P(x,h)):h.isMeshNormalMaterial?r(x,h):h.isLineBasicMaterial?(a(x,h),h.isLineDashedMaterial&&o(x,h)):h.isPointsMaterial?c(x,h,b,A):h.isSpriteMaterial?l(x,h):h.isShadowMaterial?(x.color.value.copy(h.color),x.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function r(x,h){x.opacity.value=h.opacity,h.color&&x.diffuse.value.copy(h.color),h.emissive&&x.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(x.map.value=h.map,t(h.map,x.mapTransform)),h.alphaMap&&(x.alphaMap.value=h.alphaMap,t(h.alphaMap,x.alphaMapTransform)),h.bumpMap&&(x.bumpMap.value=h.bumpMap,t(h.bumpMap,x.bumpMapTransform),x.bumpScale.value=h.bumpScale,h.side===In&&(x.bumpScale.value*=-1)),h.normalMap&&(x.normalMap.value=h.normalMap,t(h.normalMap,x.normalMapTransform),x.normalScale.value.copy(h.normalScale),h.side===In&&x.normalScale.value.negate()),h.displacementMap&&(x.displacementMap.value=h.displacementMap,t(h.displacementMap,x.displacementMapTransform),x.displacementScale.value=h.displacementScale,x.displacementBias.value=h.displacementBias),h.emissiveMap&&(x.emissiveMap.value=h.emissiveMap,t(h.emissiveMap,x.emissiveMapTransform)),h.specularMap&&(x.specularMap.value=h.specularMap,t(h.specularMap,x.specularMapTransform)),h.alphaTest>0&&(x.alphaTest.value=h.alphaTest);let b=e.get(h),A=b.envMap,S=b.envMapRotation;A&&(x.envMap.value=A,x.envMapRotation.value.setFromMatrix4(Hv.makeRotationFromEuler(S)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(hd),x.reflectivity.value=h.reflectivity,x.ior.value=h.ior,x.refractionRatio.value=h.refractionRatio),h.lightMap&&(x.lightMap.value=h.lightMap,x.lightMapIntensity.value=h.lightMapIntensity,t(h.lightMap,x.lightMapTransform)),h.aoMap&&(x.aoMap.value=h.aoMap,x.aoMapIntensity.value=h.aoMapIntensity,t(h.aoMap,x.aoMapTransform))}function a(x,h){x.diffuse.value.copy(h.color),x.opacity.value=h.opacity,h.map&&(x.map.value=h.map,t(h.map,x.mapTransform))}function o(x,h){x.dashSize.value=h.dashSize,x.totalSize.value=h.dashSize+h.gapSize,x.scale.value=h.scale}function c(x,h,b,A){x.diffuse.value.copy(h.color),x.opacity.value=h.opacity,x.size.value=h.size*b,x.scale.value=A*.5,h.map&&(x.map.value=h.map,t(h.map,x.uvTransform)),h.alphaMap&&(x.alphaMap.value=h.alphaMap,t(h.alphaMap,x.alphaMapTransform)),h.alphaTest>0&&(x.alphaTest.value=h.alphaTest)}function l(x,h){x.diffuse.value.copy(h.color),x.opacity.value=h.opacity,x.rotation.value=h.rotation,h.map&&(x.map.value=h.map,t(h.map,x.mapTransform)),h.alphaMap&&(x.alphaMap.value=h.alphaMap,t(h.alphaMap,x.alphaMapTransform)),h.alphaTest>0&&(x.alphaTest.value=h.alphaTest)}function f(x,h){x.specular.value.copy(h.specular),x.shininess.value=Math.max(h.shininess,1e-4)}function d(x,h){h.gradientMap&&(x.gradientMap.value=h.gradientMap)}function u(x,h){x.metalness.value=h.metalness,h.metalnessMap&&(x.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,x.metalnessMapTransform)),x.roughness.value=h.roughness,h.roughnessMap&&(x.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,x.roughnessMapTransform)),h.envMap&&(x.envMapIntensity.value=h.envMapIntensity)}function p(x,h,b){x.ior.value=h.ior,h.sheen>0&&(x.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),x.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(x.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,x.sheenColorMapTransform)),h.sheenRoughnessMap&&(x.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,x.sheenRoughnessMapTransform))),h.clearcoat>0&&(x.clearcoat.value=h.clearcoat,x.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(x.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,x.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(x.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===In&&x.clearcoatNormalScale.value.negate())),h.dispersion>0&&(x.dispersion.value=h.dispersion),h.retroreflectivity>0&&(x.retroreflectivity.value=h.retroreflectivity),h.iridescence>0&&(x.iridescence.value=h.iridescence,x.iridescenceIOR.value=h.iridescenceIOR,x.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(x.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,x.iridescenceMapTransform)),h.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),h.transmission>0&&(x.transmission.value=h.transmission,x.transmissionSamplerMap.value=b.texture,x.transmissionSamplerSize.value.set(b.width,b.height),h.transmissionMap&&(x.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,x.transmissionMapTransform)),x.thickness.value=h.thickness,h.thicknessMap&&(x.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=h.attenuationDistance,x.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(x.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(x.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=h.specularIntensity,x.specularColor.value.copy(h.specularColor),h.specularColorMap&&(x.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,x.specularColorMapTransform)),h.specularIntensityMap&&(x.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,x.specularIntensityMapTransform))}function M(x,h){h.matcap&&(x.matcap.value=h.matcap)}function P(x,h){let b=e.get(h).light;x.referencePosition.value.setFromMatrixPosition(b.matrixWorld),x.nearDistance.value=b.shadow.camera.near,x.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Gv(n,e,t,i){let s={},r={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(S,R){let C=R.program;i.uniformBlockBinding(S,C)}function l(S,R){let C=s[S.id];C===void 0&&(x(S),C=f(S),s[S.id]=C,S.addEventListener("dispose",b));let I=R.program;i.updateUBOMapping(S,I);let y=e.render.frame;r[S.id]!==y&&(u(S),r[S.id]=y)}function f(S){let R=d();S.__bindingPointIndex=R;let C=n.createBuffer(),I=S.__size,y=S.usage;return n.bindBuffer(n.UNIFORM_BUFFER,C),n.bufferData(n.UNIFORM_BUFFER,I,y),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,R,C),C}function d(){for(let S=0;S<o;S++)if(a.indexOf(S)===-1)return a.push(S),S;return rt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(S){let R=s[S.id],C=S.uniforms,I=S.__cache;n.bindBuffer(n.UNIFORM_BUFFER,R);for(let y=0,v=C.length;y<v;y++){let T=C[y];if(Array.isArray(T))for(let E=0,g=T.length;E<g;E++)p(T[E],y,E,I);else p(T,y,0,I)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(S,R,C,I){if(P(S,R,C,I)===!0){let y=S.__offset,v=S.value;if(Array.isArray(v)){let T=0;for(let E=0;E<v.length;E++){let g=v[E],w=h(g);M(g,S.__data,T),typeof g!="number"&&typeof g!="boolean"&&!g.isMatrix3&&!ArrayBuffer.isView(g)&&(T+=w.storage/Float32Array.BYTES_PER_ELEMENT)}}else M(v,S.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,y,S.__data)}}function M(S,R,C){typeof S=="number"||typeof S=="boolean"?R[0]=S:S.isMatrix3?(R[0]=S.elements[0],R[1]=S.elements[1],R[2]=S.elements[2],R[3]=0,R[4]=S.elements[3],R[5]=S.elements[4],R[6]=S.elements[5],R[7]=0,R[8]=S.elements[6],R[9]=S.elements[7],R[10]=S.elements[8],R[11]=0):ArrayBuffer.isView(S)?R.set(new S.constructor(S.buffer,S.byteOffset,R.length)):S.toArray(R,C)}function P(S,R,C,I){let y=S.value,v=R+"_"+C;if(I[v]===void 0)return typeof y=="number"||typeof y=="boolean"?I[v]=y:ArrayBuffer.isView(y)?I[v]=y.slice():I[v]=y.clone(),!0;{let T=I[v];if(typeof y=="number"||typeof y=="boolean"){if(T!==y)return I[v]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(T.equals(y)===!1)return T.copy(y),!0}}return!1}function x(S){let R=S.uniforms,C=0,I=16;for(let v=0,T=R.length;v<T;v++){let E=Array.isArray(R[v])?R[v]:[R[v]];for(let g=0,w=E.length;g<w;g++){let m=E[g],_=Array.isArray(m.value)?m.value:[m.value];for(let L=0,D=_.length;L<D;L++){let N=_[L],F=h(N),O=C%I,k=O%F.boundary,W=O+k;C+=k,W!==0&&I-W<F.storage&&(C+=I-W),m.__data=new Float32Array(F.storage/Float32Array.BYTES_PER_ELEMENT),m.__offset=C,C+=F.storage}}}let y=C%I;return y>0&&(C+=I-y),S.__size=C,S.__cache={},this}function h(S){let R={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(R.boundary=4,R.storage=4):S.isVector2?(R.boundary=8,R.storage=8):S.isVector3||S.isColor?(R.boundary=16,R.storage=12):S.isVector4?(R.boundary=16,R.storage=16):S.isMatrix3?(R.boundary=48,R.storage=48):S.isMatrix4?(R.boundary=64,R.storage=64):S.isTexture?nt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(R.boundary=16,R.storage=S.byteLength):nt("WebGLRenderer: Unsupported uniform value type.",S),R}function b(S){let R=S.target;R.removeEventListener("dispose",b);let C=a.indexOf(R.__bindingPointIndex);a.splice(C,1),n.deleteBuffer(s[R.id]),delete s[R.id],delete r[R.id]}function A(){for(let S in s)n.deleteBuffer(s[S]);a=[],s={},r={}}return{bind:c,update:l,dispose:A}}var Wv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ci=null;function qv(){return Ci===null&&(Ci=new jn(Wv,16,16,Ri,Ct),Ci.name="DFG_LUT",Ci.minFilter=xt,Ci.magFilter=xt,Ci.wrapS=wi,Ci.wrapT=wi,Ci.generateMipmaps=!1,Ci.needsUpdate=!0),Ci}var ds=class{constructor(e={}){let{canvas:t=Cf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:p=qn}=e;this.isWebGLRenderer=!0;let M;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");M=i.getContextAttributes().alpha}else M=a;let P=p,x=new Set([sl,il,nl]),h=new Set([qn,Xn,Cr,Pr,el,tl]),b=new Uint32Array(4),A=new Int32Array(4),S=new ee,R=null,C=null,I=[],y=[],v=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Wn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,g=null,w=null,m=null,_=null;this._outputColorSpace=Hn;let L=0,D=0,N=null,F=-1,O=null,k=new St,W=new St,G=null,H=new vt(0),q=0,$=t.width,z=t.height,X=1,Q=null,re=null,ne=new St(0,0,$,z),pe=new St(0,0,$,z),ye=!1,me=new ca,de=!1,j=!1,fe=new jt,ve=new ee,Te=new St,ge={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},je=!1;function Ge(){return N===null?X:1}let Y=i;function $e(B,J){return t.getContext(B,J)}let ze,V,U,K,te,he,_e,Se,oe,ue,Pe,Ue,Ae,Ee,ke,He,Je,Z,Re,ce,Me,be,xe;try{let B={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:f,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"186"}`),t.addEventListener("webglcontextlost",Et,!1),t.addEventListener("webglcontextrestored",bt,!1),t.addEventListener("webglcontextcreationerror",_n,!1),Y===null){let J="webgl2";if(Y=$e(J,B),Y===null)throw $e(J)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}We()}catch(B){throw t.removeEventListener("webglcontextlost",Et,!1),t.removeEventListener("webglcontextrestored",bt,!1),t.removeEventListener("webglcontextcreationerror",_n,!1),rt("WebGLRenderer: "+B.message),B}function We(){ze=new j1(Y),ze.init(),Me=new Ov(Y,ze),V=new V1(Y,ze,e,Me),U=new Uv(Y,ze),V.reversedDepthBuffer&&u&&U.buffers.depth.setReversed(!0),w=Y.createFramebuffer(),m=Y.createFramebuffer(),_=Y.createFramebuffer(),K=new tx(Y),te=new bv,he=new kv(Y,ze,U,te,V,Me,K),_e=new K1(T),Se=new im(Y),be=new z1(Y,Se),oe=new Q1(Y,Se,K,be),ue=new ix(Y,oe,Se,be,K),Z=new nx(Y,V,he),ke=new G1(te),Pe=new Mv(T,_e,ze,V,be,ke),Ue=new Vv(T,te),Ae=new Sv,Ee=new Pv(ze),Je=new B1(T,_e,U,ue,M,c),He=new Nv(T,ue,V),xe=new Gv(Y,K,V,U),Re=new H1(Y,ze,K),ce=new ex(Y,ze,K),K.programs=Pe.programs,T.capabilities=V,T.extensions=ze,T.properties=te,T.renderLists=Ae,T.shadowMap=He,T.state=U,T.info=K}P!==qn&&(v=new rx(P,t.width,t.height,o,s,r));let Ve=new Uh(T,Y);this.xr=Ve,this.getContext=function(){return Y},this.getContextAttributes=function(){return Y.getContextAttributes()},this.forceContextLoss=function(){let B=ze.get("WEBGL_lose_context");B&&B.loseContext()},this.forceContextRestore=function(){let B=ze.get("WEBGL_lose_context");B&&B.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(B){B!==void 0&&(X=B,this.setSize($,z,!1))},this.getSize=function(B){return B.set($,z)},this.setSize=function(B,J,ae=!0){if(Ve.isPresenting){nt("WebGLRenderer: Can't change size while VR device is presenting.");return}$=B,z=J,t.width=Math.floor(B*X),t.height=Math.floor(J*X),ae===!0&&(t.style.width=B+"px",t.style.height=J+"px"),v!==null&&v.setSize(t.width,t.height),this.setViewport(0,0,B,J)},this.getDrawingBufferSize=function(B){return B.set($*X,z*X).floor()},this.setDrawingBufferSize=function(B,J,ae){$=B,z=J,X=ae,t.width=Math.floor(B*ae),t.height=Math.floor(J*ae),this.setViewport(0,0,B,J)},this.setEffects=function(B){if(P===qn){rt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(B){for(let J=0;J<B.length;J++)if(B[J].isOutputPass===!0){nt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}v.setEffects(B||[])},this.getCurrentViewport=function(B){return B.copy(k)},this.getViewport=function(B){return B.copy(ne)},this.setViewport=function(B,J,ae,ie){B.isVector4?ne.set(B.x,B.y,B.z,B.w):ne.set(B,J,ae,ie),U.viewport(k.copy(ne).multiplyScalar(X).round())},this.getScissor=function(B){return B.copy(pe)},this.setScissor=function(B,J,ae,ie){B.isVector4?pe.set(B.x,B.y,B.z,B.w):pe.set(B,J,ae,ie),U.scissor(W.copy(pe).multiplyScalar(X).round())},this.getScissorTest=function(){return ye},this.setScissorTest=function(B){U.setScissorTest(ye=B)},this.setOpaqueSort=function(B){Q=B},this.setTransparentSort=function(B){re=B},this.getClearColor=function(B){return B.copy(Je.getClearColor())},this.setClearColor=function(){Je.setClearColor(...arguments)},this.getClearAlpha=function(){return Je.getClearAlpha()},this.setClearAlpha=function(){Je.setClearAlpha(...arguments)},this.clear=function(B=!0,J=!0,ae=!0){let ie=0;if(B){let se=!1;if(N!==null){let De=N.texture.format;se=x.has(De)}if(se){let De=N.texture.type,Oe=h.has(De),Le=Je.getClearColor(),Xe=Je.getClearAlpha(),Ye=Le.r,at=Le.g,mt=Le.b;Oe?(b[0]=Ye,b[1]=at,b[2]=mt,b[3]=Xe,Y.clearBufferuiv(Y.COLOR,0,b)):(A[0]=Ye,A[1]=at,A[2]=mt,A[3]=Xe,Y.clearBufferiv(Y.COLOR,0,A))}else ie|=Y.COLOR_BUFFER_BIT}J&&(ie|=Y.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ae&&(ie|=Y.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ie!==0&&Y.clear(ie)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(B){B.setRenderer(this),g=B},this.dispose=function(){t.removeEventListener("webglcontextlost",Et,!1),t.removeEventListener("webglcontextrestored",bt,!1),t.removeEventListener("webglcontextcreationerror",_n,!1),Je.dispose(),Ae.dispose(),Ee.dispose(),te.dispose(),_e.dispose(),ue.dispose(),be.dispose(),xe.dispose(),Pe.dispose(),Ve.dispose(),Ve.removeEventListener("sessionstart",st),Ve.removeEventListener("sessionend",ct),Ce.stop()};function Et(B){B.preventDefault(),hh("WebGLRenderer: Context Lost."),E=!0}function bt(){hh("WebGLRenderer: Context Restored."),E=!1;let B=K.autoReset,J=He.enabled,ae=He.autoUpdate,ie=He.needsUpdate,se=He.type;We(),K.autoReset=B,He.enabled=J,He.autoUpdate=ae,He.needsUpdate=ie,He.type=se}function _n(B){rt("WebGLRenderer: A WebGL context could not be created. Reason: ",B.statusMessage)}function Mn(B){let J=B.target;J.removeEventListener("dispose",Mn),Is(J)}function Is(B){Ls(B),te.remove(B)}function Ls(B){let J=te.get(B).programs;J!==void 0&&(J.forEach(function(ae){Pe.releaseProgram(ae)}),B.isShaderMaterial&&Pe.releaseShaderCache(B))}this.renderBufferDirect=function(B,J,ae,ie,se,De){J===null&&(J=ge);let Oe=se.isMesh&&se.matrixWorld.determinantAffine()<0,Le=Jt(B,J,ae,ie,se);U.setMaterial(ie,Oe);let Xe=ae.index,Ye=1;if(ie.wireframe===!0){if(Xe=oe.getWireframeAttribute(ae),Xe===void 0)return;Ye=2}let at=ae.drawRange,mt=ae.attributes.position,qe=at.start*Ye,dt=(at.start+at.count)*Ye;De!==null&&(qe=Math.max(qe,De.start*Ye),dt=Math.min(dt,(De.start+De.count)*Ye)),Xe!==null?(qe=Math.max(qe,0),dt=Math.min(dt,Xe.count)):mt!=null&&(qe=Math.max(qe,0),dt=Math.min(dt,mt.count));let Xt=dt-qe;if(Xt<0||Xt===1/0)return;be.setup(se,ie,Le,ae,Xe);let zt,Tt=Re;if(Xe!==null&&(zt=Se.get(Xe),Tt=ce,Tt.setIndex(zt)),se.isMesh)ie.wireframe===!0?(U.setLineWidth(ie.wireframeLinewidth*Ge()),Tt.setMode(Y.LINES)):Tt.setMode(Y.TRIANGLES);else if(se.isLine){let nn=ie.linewidth;nn===void 0&&(nn=1),U.setLineWidth(nn*Ge()),se.isLineSegments?Tt.setMode(Y.LINES):se.isLineLoop?Tt.setMode(Y.LINE_LOOP):Tt.setMode(Y.LINE_STRIP)}else se.isPoints?Tt.setMode(Y.POINTS):se.isSprite&&Tt.setMode(Y.TRIANGLES);if(se.isBatchedMesh)if(ze.get("WEBGL_multi_draw"))Tt.renderMultiDraw(se._multiDrawStarts,se._multiDrawCounts,se._multiDrawCount);else{let nn=se._multiDrawStarts,Be=se._multiDrawCounts,on=se._multiDrawCount,yt=Xe?Se.get(Xe).bytesPerElement:1,mn=te.get(ie).currentProgram.getUniforms();for(let bn=0;bn<on;bn++)mn.setValue(Y,"_gl_DrawID",bn),Tt.render(nn[bn]/yt,Be[bn])}else if(se.isInstancedMesh)Tt.renderInstances(qe,Xt,se.count);else if(ae.isInstancedBufferGeometry){let nn=ae._maxInstanceCount!==void 0?ae._maxInstanceCount:1/0,Be=Math.min(ae.instanceCount,nn);Tt.renderInstances(qe,Xt,Be)}else Tt.render(qe,Xt)};function ji(B,J,ae,ie){g!==null&&B.isNodeMaterial&&g.setObject(ie,B),de===!0&&ke.setState(B,ae,!1),B.transparent===!0&&B.side===dn&&B.forceSinglePass===!1?(B.side=In,B.needsUpdate=!0,gt(B,J,ie),B.side=cs,B.needsUpdate=!0,gt(B,J,ie),B.side=dn):gt(B,J,ie)}this.compile=function(B,J,ae=null){ae===null&&(ae=B),g!==null&&g.renderStart(B,J,ae),C=Ee.get(ae),C.init(J),y.push(C),ae.traverseVisible(function(se){se.isLight&&se.layers.test(J.layers)&&(C.pushLight(se),se.castShadow&&C.pushShadow(se))}),B!==ae&&B.traverseVisible(function(se){se.isLight&&se.layers.test(J.layers)&&(C.pushLight(se),se.castShadow&&C.pushShadow(se))}),C.setupLights(),g!==null&&g.updateLights(C.state.lightsArray),j=this.localClippingEnabled,de=ke.init(this.clippingPlanes,j),de===!0&&ke.setGlobalState(this.clippingPlanes,J),g!==null&&He.render(C.state.shadowsArray,ae,J);let ie=new Set;return B.traverse(function(se){if(!(se.isMesh||se.isPoints||se.isLine||se.isSprite))return;let De=se.material;if(De)if(Array.isArray(De))for(let Oe=0;Oe<De.length;Oe++){let Le=De[Oe];ji(Le,ae,J,se),ie.add(Le)}else ji(De,ae,J,se),ie.add(De)}),C=y.pop(),g!==null&&g.renderEnd(),ie},this.compileAsync=function(B,J,ae=null){let ie=this.compile(B,J,ae);return new Promise(se=>{function De(){if(ie.forEach(function(Oe){let Xe=te.get(Oe).currentProgram;(Xe===void 0||Xe.isReady())&&ie.delete(Oe)}),ie.size===0){se(B);return}setTimeout(De,10)}ze.get("KHR_parallel_shader_compile")!==null?De():setTimeout(De,10)})};let we=null;function Ze(B){we&&we(B)}function st(){Ce.stop()}function ct(){Ce.start()}let Ce=new sd;Ce.setAnimationLoop(Ze),typeof self<"u"&&Ce.setContext(self),this.setAnimationLoop=function(B){we=B,Ve.setAnimationLoop(B),B===null?Ce.stop():Ce.start()},Ve.addEventListener("sessionstart",st),Ve.addEventListener("sessionend",ct),this.render=function(B,J){if(J!==void 0&&J.isCamera!==!0){rt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;g!==null&&g.renderStart(B,J);let ae=Ve.enabled===!0&&Ve.isPresenting===!0,ie=v!==null&&(N===null||ae)&&v.begin(T,N);if(B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),J.parent===null&&J.matrixWorldAutoUpdate===!0&&J.updateMatrixWorld(),Ve.enabled===!0&&Ve.isPresenting===!0&&(v===null||v.isCompositing()===!1)&&(Ve.cameraAutoUpdate===!0&&Ve.updateCamera(J),J=Ve.getCamera()),B.isScene===!0&&B.onBeforeRender(T,B,J,N),C=Ee.get(B,y.length),C.init(J),C.state.textureUnits=he.getTextureUnits(),y.push(C),fe.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),me.setFromProjectionMatrix(fe,mi,J.reversedDepth),j=this.localClippingEnabled,de=ke.init(this.clippingPlanes,j),R=Ae.get(B,I.length),R.init(),I.push(R),Ve.enabled===!0&&Ve.isPresenting===!0){let Oe=T.xr.getDepthSensingMesh();Oe!==null&&Ie(Oe,J,-1/0,T.sortObjects)}Ie(B,J,0,T.sortObjects),R.finish(),g!==null&&g.updateLights(C.state.lightsArray),T.sortObjects===!0&&R.sort(Q,re),je=Ve.enabled===!1||Ve.isPresenting===!1||Ve.hasDepthSensing()===!1,je&&Je.addToRenderList(R,B),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),de===!0&&ke.beginShadows();let se=C.state.shadowsArray;if(He.render(se,B,J),de===!0&&ke.endShadows(),(ie&&v.hasRenderPass())===!1){let Oe=R.opaque,Le=R.transmissive;if(C.setupLights(),J.isArrayCamera){let Xe=J.cameras;if(Le.length>0)for(let Ye=0,at=Xe.length;Ye<at;Ye++){let mt=Xe[Ye];tt(Oe,Le,B,mt)}je&&Je.render(B);for(let Ye=0,at=Xe.length;Ye<at;Ye++){let mt=Xe[Ye];Ke(R,B,mt,mt.viewport)}}else Le.length>0&&tt(Oe,Le,B,J),je&&Je.render(B),Ke(R,B,J)}N!==null&&D===0&&(he.updateMultisampleRenderTarget(N),he.updateRenderTargetMipmap(N)),ie&&v.end(T),B.isScene===!0&&B.onAfterRender(T,B,J),be.resetDefaultState(),F=-1,O=null,y.pop(),y.length>0?(C=y[y.length-1],he.setTextureUnits(C.state.textureUnits),de===!0&&ke.setGlobalState(T.clippingPlanes,C.state.camera)):C=null,I.pop(),I.length>0?R=I[I.length-1]:R=null,g!==null&&g.renderEnd()};function Ie(B,J,ae,ie){if(B.visible===!1)return;if(B.layers.test(J.layers)){if(B.isGroup)ae=B.renderOrder;else if(B.isLOD)B.autoUpdate===!0&&B.update(J);else if(B.isLightProbeGrid)C.pushLightProbeGrid(B);else if(B.isLight)C.pushLight(B),B.castShadow&&C.pushShadow(B);else if(B.isSprite){if(!B.frustumCulled||B.intersectsFrustum(me)){ie&&Te.setFromMatrixPosition(B.matrixWorld).applyMatrix4(fe);let Oe=ue.update(B),Le=B.material;Le.visible&&R.push(B,Oe,Le,ae,Te.z,null,J)}}else if((B.isMesh||B.isLine||B.isPoints)&&(!B.frustumCulled||B.intersectsFrustum(me))){let Oe=ue.update(B),Le=B.material;if(ie&&(B.boundingSphere!==void 0?(B.boundingSphere===null&&B.computeBoundingSphere(),Te.copy(B.boundingSphere.center)):(Oe.boundingSphere===null&&Oe.computeBoundingSphere(),Te.copy(Oe.boundingSphere.center)),Te.applyMatrix4(B.matrixWorld).applyMatrix4(fe)),Array.isArray(Le)){let Xe=Oe.groups;for(let Ye=0,at=Xe.length;Ye<at;Ye++){let mt=Xe[Ye],qe=Le[mt.materialIndex];qe&&qe.visible&&R.push(B,Oe,qe,ae,Te.z,mt,J)}}else Le.visible&&R.push(B,Oe,Le,ae,Te.z,null,J)}}let De=B.children;for(let Oe=0,Le=De.length;Oe<Le;Oe++)Ie(De[Oe],J,ae,ie)}function Ke(B,J,ae,ie){let{opaque:se,transmissive:De,transparent:Oe}=B;C.setupLightsView(ae),de===!0&&ke.setGlobalState(T.clippingPlanes,ae),ie&&U.viewport(k.copy(ie)),se.length>0&&Qe(se,J,ae),De.length>0&&Qe(De,J,ae),Oe.length>0&&Qe(Oe,J,ae),U.buffers.depth.setTest(!0),U.buffers.depth.setMask(!0),U.buffers.color.setMask(!0),U.setPolygonOffset(!1)}function tt(B,J,ae,ie){if((ae.isScene===!0?ae.overrideMaterial:null)!==null)return;if(C.state.transmissionRenderTarget[ie.id]===void 0){let qe=ze.has("EXT_color_buffer_half_float")||ze.has("EXT_color_buffer_float");C.state.transmissionRenderTarget[ie.id]=new Pt(1,1,{generateMipmaps:!0,type:qe?Ct:qn,minFilter:pn,samples:Math.max(4,V.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:wt.workingColorSpace})}let De=C.state.transmissionRenderTarget[ie.id],Oe=ie.viewport||k;De.setSize(Oe.z*T.transmissionResolutionScale,Oe.w*T.transmissionResolutionScale);let Le=T.getRenderTarget(),Xe=T.getActiveCubeFace(),Ye=T.getActiveMipmapLevel();T.setRenderTarget(De),T.getClearColor(H),q=T.getClearAlpha(),q<1&&T.setClearColor(16777215,.5),T.clear(),je&&Je.render(ae);let at=T.toneMapping;T.toneMapping=Wn;let mt=ie.viewport;if(ie.viewport!==void 0&&(ie.viewport=void 0),C.setupLightsView(ie),de===!0&&ke.setGlobalState(T.clippingPlanes,ie),Qe(B,ae,ie),he.updateMultisampleRenderTarget(De),he.updateRenderTargetMipmap(De),ze.has("WEBGL_multisampled_render_to_texture")===!1){let qe=!1;for(let dt=0,Xt=J.length;dt<Xt;dt++){let zt=J[dt],{object:Tt,geometry:nn,material:Be,group:on}=zt;if(Be.side===dn&&Tt.layers.test(ie.layers)){let yt=Be.side;Be.side=In,Be.needsUpdate=!0,lt(Tt,ae,ie,nn,Be,on),Be.side=yt,Be.needsUpdate=!0,qe=!0}}qe===!0&&(he.updateMultisampleRenderTarget(De),he.updateRenderTargetMipmap(De))}T.setRenderTarget(Le,Xe,Ye),T.setClearColor(H,q),mt!==void 0&&(ie.viewport=mt),T.toneMapping=at}function Qe(B,J,ae){let ie=J.isScene===!0?J.overrideMaterial:null;for(let se=0,De=B.length;se<De;se++){let Oe=B[se],{object:Le,geometry:Xe,group:Ye}=Oe,at=Oe.material;at.allowOverride===!0&&ie!==null&&(at=ie),Le.layers.test(ae.layers)&&lt(Le,J,ae,Xe,at,Ye)}}function lt(B,J,ae,ie,se,De){g!==null&&se.isNodeMaterial&&g.setObject(B,se),B.onBeforeRender(T,J,ae,ie,se,De),B.modelViewMatrix.multiplyMatrices(ae.matrixWorldInverse,B.matrixWorld),B.normalMatrix.getNormalMatrix(B.modelViewMatrix),se.onBeforeRender(T,J,ae,ie,B,De),se.transparent===!0&&se.side===dn&&se.forceSinglePass===!1?(se.side=In,se.needsUpdate=!0,T.renderBufferDirect(ae,J,ie,se,B,De),se.side=cs,se.needsUpdate=!0,T.renderBufferDirect(ae,J,ie,se,B,De),se.side=dn):T.renderBufferDirect(ae,J,ie,se,B,De),B.onAfterRender(T,J,ae,ie,se,De)}function gt(B,J,ae){J.isScene!==!0&&(J=ge);let ie=te.get(B),se=C.state.lights,De=C.state.shadowsArray,Oe=se.state.version,Le=Pe.getParameters(B,se.state,De,J,ae,C.state.lightProbeGridArray),Xe=Pe.getProgramCacheKey(Le),Ye=ie.programs;ie.environment=B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial?J.environment:null,ie.fog=J.fog;let at=B.isMeshStandardMaterial||B.isMeshLambertMaterial&&!B.envMap||B.isMeshPhongMaterial&&!B.envMap;ie.envMap=_e.get(B.envMap||ie.environment,at),ie.envMapRotation=ie.environment!==null&&B.envMap===null?J.environmentRotation:B.envMapRotation,Ye===void 0&&(B.addEventListener("dispose",Mn),Ye=new Map,ie.programs=Ye);let mt=Ye.get(Xe);if(mt!==void 0){if(ie.currentProgram===mt&&ie.lightsStateVersion===Oe)return Vt(B,Le),mt}else Le.uniforms=Pe.getUniforms(B),g!==null&&B.isNodeMaterial&&g.build(B,ae,Le),B.onBeforeCompile(Le,T),mt=Pe.acquireProgram(Le,Xe),Ye.set(Xe,mt),ie.uniforms=Le.uniforms;let qe=ie.uniforms;return(!B.isShaderMaterial&&!B.isRawShaderMaterial||B.clipping===!0)&&(qe.clippingPlanes=ke.uniform),Vt(B,Le),ie.needsLights=Ln(B),ie.lightsStateVersion=Oe,ie.needsLights&&(qe.ambientLightColor.value=se.state.ambient,qe.lightProbe.value=se.state.probe,qe.sunLights.value=se.state.sun,qe.sunLightShadows.value=se.state.sunShadow,qe.directionalLights.value=se.state.directional,qe.directionalLightShadows.value=se.state.directionalShadow,qe.spotLights.value=se.state.spot,qe.spotLightShadows.value=se.state.spotShadow,qe.rectAreaLights.value=se.state.rectArea,qe.ltc_1.value=se.state.rectAreaLTC1,qe.ltc_2.value=se.state.rectAreaLTC2,qe.pointLights.value=se.state.point,qe.pointLightShadows.value=se.state.pointShadow,qe.hemisphereLights.value=se.state.hemi,qe.sunShadowMatrix.value=se.state.sunShadowMatrix,qe.sunShadowCascade.value=se.state.sunShadowCascade,qe.directionalShadowMatrix.value=se.state.directionalShadowMatrix,qe.spotLightMatrix.value=se.state.spotLightMatrix,qe.spotLightMap.value=se.state.spotLightMap,qe.pointShadowMatrix.value=se.state.pointShadowMatrix),ie.lightProbeGrid=C.state.lightProbeGridArray.length>0,ie.currentProgram=mt,ie.uniformsList=null,mt}function ht(B){if(B.uniformsList===null){let J=B.currentProgram.getUniforms();B.uniformsList=Fr.seqWithValue(J.seq,B.uniforms)}return B.uniformsList}function Vt(B,J){let ae=te.get(B);ae.outputColorSpace=J.outputColorSpace,ae.batching=J.batching,ae.batchingColor=J.batchingColor,ae.instancing=J.instancing,ae.instancingColor=J.instancingColor,ae.instancingMorph=J.instancingMorph,ae.skinning=J.skinning,ae.morphTargets=J.morphTargets,ae.morphNormals=J.morphNormals,ae.morphColors=J.morphColors,ae.morphTargetsCount=J.morphTargetsCount,ae.numClippingPlanes=J.numClippingPlanes,ae.numIntersection=J.numClipIntersection,ae.vertexAlphas=J.vertexAlphas,ae.vertexTangents=J.vertexTangents,ae.toneMapping=J.toneMapping}function Gt(B,J){if(B.length===0)return null;if(B.length===1)return B[0].texture!==null?B[0]:null;S.setFromMatrixPosition(J.matrixWorld);for(let ae=0,ie=B.length;ae<ie;ae++){let se=B[ae];if(se.texture!==null&&se.boundingBox.containsPoint(S))return se}return null}function Jt(B,J,ae,ie,se){J.isScene!==!0&&(J=ge),he.resetTextureUnits();let De=J.fog,Oe=ie.isMeshStandardMaterial||ie.isMeshLambertMaterial||ie.isMeshPhongMaterial?J.environment:null,Le=N===null?T.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:wt.workingColorSpace,Xe=ie.isMeshStandardMaterial||ie.isMeshLambertMaterial&&!ie.envMap||ie.isMeshPhongMaterial&&!ie.envMap,Ye=_e.get(ie.envMap||Oe,Xe),at=ie.vertexColors===!0&&!!ae.attributes.color&&ae.attributes.color.itemSize===4,mt=!!ae.attributes.tangent&&(!!ie.normalMap||ie.anisotropy>0),qe=!!ae.morphAttributes.position,dt=!!ae.morphAttributes.normal,Xt=!!ae.morphAttributes.color,zt=Wn;ie.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(zt=T.toneMapping);let Tt=ae.morphAttributes.position||ae.morphAttributes.normal||ae.morphAttributes.color,nn=Tt!==void 0?Tt.length:0,Be=te.get(ie),on=C.state.lights;if(de===!0&&(j===!0||B!==O)){let Ne=B===O&&ie.id===F;ke.setState(ie,B,Ne)}let yt=!1;ie.version===Be.__version?(Be.needsLights&&Be.lightsStateVersion!==on.state.version||Be.outputColorSpace!==Le||se.isBatchedMesh&&Be.batching===!1||!se.isBatchedMesh&&Be.batching===!0||se.isBatchedMesh&&Be.batchingColor===!0&&se._colorsTexture===null||se.isBatchedMesh&&Be.batchingColor===!1&&se._colorsTexture!==null||se.isInstancedMesh&&Be.instancing===!1||!se.isInstancedMesh&&Be.instancing===!0||se.isSkinnedMesh&&Be.skinning===!1||!se.isSkinnedMesh&&Be.skinning===!0||se.isInstancedMesh&&Be.instancingColor===!0&&se.instanceColor===null||se.isInstancedMesh&&Be.instancingColor===!1&&se.instanceColor!==null||se.isInstancedMesh&&Be.instancingMorph===!0&&se.morphTexture===null||se.isInstancedMesh&&Be.instancingMorph===!1&&se.morphTexture!==null||Be.envMap!==Ye||ie.fog===!0&&Be.fog!==De||Be.numClippingPlanes!==void 0&&(Be.numClippingPlanes!==ke.numPlanes||Be.numIntersection!==ke.numIntersection)||Be.vertexAlphas!==at||Be.vertexTangents!==mt||Be.morphTargets!==qe||Be.morphNormals!==dt||Be.morphColors!==Xt||Be.toneMapping!==zt||Be.morphTargetsCount!==nn||!!Be.lightProbeGrid!=C.state.lightProbeGridArray.length>0)&&(yt=!0):(yt=!0,Be.__version=ie.version);let mn=Be.currentProgram;yt===!0&&(mn=gt(ie,J,se),g&&ie.isNodeMaterial&&g.onUpdateProgram(ie,mn,Be));let bn=!1,li=!1,Ui=!1,Dt=mn.getUniforms(),$t=Be.uniforms;if(U.useProgram(mn.program)&&(bn=!0,li=!0,Ui=!0),ie.id!==F&&(F=ie.id,li=!0),Be.needsLights){let Ne=Gt(C.state.lightProbeGridArray,se);Be.lightProbeGrid!==Ne&&(Be.lightProbeGrid=Ne,li=!0)}if(bn||O!==B){U.buffers.depth.getReversed()&&B.reversedDepth!==!0&&(B._reversedDepth=!0,B.updateProjectionMatrix()),Dt.setValue(Y,"projectionMatrix",B.projectionMatrix),Dt.setValue(Y,"viewMatrix",B.matrixWorldInverse);let At=Dt.map.cameraPosition;At!==void 0&&At.setValue(Y,ve.setFromMatrixPosition(B.matrixWorld)),V.logarithmicDepthBuffer&&Dt.setValue(Y,"logDepthBufFC",2/(Math.log(B.far+1)/Math.LN2)),(ie.isMeshPhongMaterial||ie.isMeshToonMaterial||ie.isMeshLambertMaterial||ie.isMeshBasicMaterial||ie.isMeshStandardMaterial||ie.isShaderMaterial)&&Dt.setValue(Y,"isOrthographic",B.isOrthographicCamera===!0),O!==B&&(O=B,li=!0,Ui=!0)}if(Be.needsLights&&(on.state.sunShadowMap.length>0&&Dt.setValue(Y,"sunShadowMap",on.state.sunShadowMap,he),on.state.directionalShadowMap.length>0&&Dt.setValue(Y,"directionalShadowMap",on.state.directionalShadowMap,he),on.state.spotShadowMap.length>0&&Dt.setValue(Y,"spotShadowMap",on.state.spotShadowMap,he),on.state.pointShadowMap.length>0&&Dt.setValue(Y,"pointShadowMap",on.state.pointShadowMap,he)),se.isSkinnedMesh){Dt.setOptional(Y,se,"bindMatrix"),Dt.setOptional(Y,se,"bindMatrixInverse");let Ne=se.skeleton;Ne&&(Ne.boneTexture===null&&Ne.computeBoneTexture(),Dt.setValue(Y,"boneTexture",Ne.boneTexture,he))}se.isBatchedMesh&&(Dt.setOptional(Y,se,"batchingTexture"),Dt.setValue(Y,"batchingTexture",se._matricesTexture,he),Dt.setOptional(Y,se,"batchingIdTexture"),Dt.setValue(Y,"batchingIdTexture",se._indirectTexture,he),Dt.setOptional(Y,se,"batchingColorTexture"),se._colorsTexture!==null&&Dt.setValue(Y,"batchingColorTexture",se._colorsTexture,he));let ci=ae.morphAttributes;if((ci.position!==void 0||ci.normal!==void 0||ci.color!==void 0)&&Z.update(se,ae,mn),(li||Be.receiveShadow!==se.receiveShadow)&&(Be.receiveShadow=se.receiveShadow,Dt.setValue(Y,"receiveShadow",se.receiveShadow)),(ie.isMeshStandardMaterial||ie.isMeshLambertMaterial||ie.isMeshPhongMaterial)&&ie.envMap===null&&J.environment!==null&&($t.envMapIntensity.value=J.environmentIntensity),$t.dfgLUT!==void 0&&($t.dfgLUT.value=qv()),li){if(Dt.setValue(Y,"toneMappingExposure",T.toneMappingExposure),Be.needsLights&&Ni($t,Ui),De&&ie.fog===!0&&Ue.refreshFogUniforms($t,De),Ue.refreshMaterialUniforms($t,ie,X,z,C.state.transmissionRenderTarget[B.id]),Be.needsLights&&Be.lightProbeGrid){let Ne=Be.lightProbeGrid;$t.probesSH.value=Ne.texture,$t.probesMin.value.copy(Ne.boundingBox.min),$t.probesMax.value.copy(Ne.boundingBox.max),$t.probesResolution.value.copy(Ne.resolution)}Fr.upload(Y,ht(Be),$t,he)}if(ie.isShaderMaterial&&ie.uniformsNeedUpdate===!0&&(Fr.upload(Y,ht(Be),$t,he),ie.uniformsNeedUpdate=!1),ie.isSpriteMaterial&&Dt.setValue(Y,"center",se.center),Dt.setValue(Y,"modelViewMatrix",se.modelViewMatrix),Dt.setValue(Y,"normalMatrix",se.normalMatrix),Dt.setValue(Y,"modelMatrix",se.matrixWorld),ie.uniformsGroups!==void 0){let Ne=ie.uniformsGroups;for(let At=0,On=Ne.length;At<On;At++){let hi=Ne[At];xe.update(hi,mn),xe.bind(hi,mn)}}return mn}function Ni(B,J){B.ambientLightColor.needsUpdate=J,B.lightProbe.needsUpdate=J,B.sunLights.needsUpdate=J,B.sunLightShadows.needsUpdate=J,B.directionalLights.needsUpdate=J,B.directionalLightShadows.needsUpdate=J,B.pointLights.needsUpdate=J,B.pointLightShadows.needsUpdate=J,B.spotLights.needsUpdate=J,B.spotLightShadows.needsUpdate=J,B.rectAreaLights.needsUpdate=J,B.hemisphereLights.needsUpdate=J}function Ln(B){return B.isMeshLambertMaterial||B.isMeshToonMaterial||B.isMeshPhongMaterial||B.isMeshStandardMaterial||B.isShadowMaterial||B.isShaderMaterial&&B.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(B,J,ae){let ie=te.get(B);ie.__autoAllocateDepthBuffer=B.resolveDepthBuffer===!1,ie.__autoAllocateDepthBuffer===!1&&(ie.__useRenderToTexture=!1),te.get(B.texture).__webglTexture=J,te.get(B.depthTexture).__webglTexture=ie.__autoAllocateDepthBuffer?void 0:ae,ie.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(B,J){let ae=te.get(B);ae.__webglFramebuffer=J,ae.__useDefaultFramebuffer=J===void 0},this.setRenderTarget=function(B,J=0,ae=0){N=B,L=J,D=ae;let ie=null,se=!1,De=!1;if(B){let Le=te.get(B);if(Le.__useDefaultFramebuffer!==void 0){U.bindFramebuffer(Y.FRAMEBUFFER,Le.__webglFramebuffer),k.copy(B.viewport),W.copy(B.scissor),G=B.scissorTest,U.viewport(k),U.scissor(W),U.setScissorTest(G),F=-1;return}else if(Le.__webglFramebuffer===void 0)he.setupRenderTarget(B);else if(Le.__hasExternalTextures)he.rebindTextures(B,te.get(B.texture).__webglTexture,te.get(B.depthTexture).__webglTexture);else if(B.depthBuffer){let at=B.depthTexture;if(Le.__boundDepthTexture!==at){if(at!==null&&te.has(at)&&(B.width!==at.image.width||B.height!==at.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");he.setupDepthRenderbuffer(B)}}let Xe=B.texture;(Xe.isData3DTexture||Xe.isDataArrayTexture||Xe.isCompressedArrayTexture)&&(De=!0);let Ye=te.get(B).__webglFramebuffer;B.isWebGLCubeRenderTarget?(Array.isArray(Ye[J])?ie=Ye[J][ae]:ie=Ye[J],se=!0):B.samples>0&&he.useMultisampledRTT(B)===!1?ie=te.get(B).__webglMultisampledFramebuffer:Array.isArray(Ye)?ie=Ye[ae]:ie=Ye,k.copy(B.viewport),W.copy(B.scissor),G=B.scissorTest}else k.copy(ne).multiplyScalar(X).floor(),W.copy(pe).multiplyScalar(X).floor(),G=ye;if(ae!==0&&(ie=w),U.bindFramebuffer(Y.FRAMEBUFFER,ie)&&U.drawBuffers(B,ie),U.viewport(k),U.scissor(W),U.setScissorTest(G),se){let Le=te.get(B.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_CUBE_MAP_POSITIVE_X+J,Le.__webglTexture,ae)}else if(De){let Le=J;for(let Xe=0;Xe<B.textures.length;Xe++){let Ye=te.get(B.textures[Xe]);Y.framebufferTextureLayer(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0+Xe,Ye.__webglTexture,ae,Le)}}else if(B!==null&&ae!==0){let Le=te.get(B.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,Le.__webglTexture,ae)}F=-1};function kn(B){let J=te.get(B);return(J.__readFormat!==B.format||J.__readType!==B.type)&&(J.__readFormat=B.format,J.__readType=B.type,J.__formatReadable=V.textureFormatReadable(B.format),J.__typeReadable=V.textureTypeReadable(B.type)),J}this.readRenderTargetPixels=function(B,J,ae,ie,se,De,Oe,Le=0){if(!(B&&B.isWebGLRenderTarget)){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Xe=te.get(B).__webglFramebuffer;if(B.isWebGLCubeRenderTarget&&Oe!==void 0&&(Xe=Xe[Oe]),Xe){U.bindFramebuffer(Y.FRAMEBUFFER,Xe);try{let Ye=B.textures[Le],at=Ye.format,mt=Ye.type;B.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+Le);let qe=kn(Ye);if(qe.__formatReadable===!1){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(qe.__typeReadable===!1){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}J>=0&&J<=B.width-ie&&ae>=0&&ae<=B.height-se&&Y.readPixels(J,ae,ie,se,Me.convert(at),Me.convert(mt),De)}finally{let Ye=N!==null?te.get(N).__webglFramebuffer:null;U.bindFramebuffer(Y.FRAMEBUFFER,Ye)}}},this.readRenderTargetPixelsAsync=async function(B,J,ae,ie,se,De,Oe,Le=0){if(!(B&&B.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Xe=te.get(B).__webglFramebuffer;if(B.isWebGLCubeRenderTarget&&Oe!==void 0&&(Xe=Xe[Oe]),Xe)if(J>=0&&J<=B.width-ie&&ae>=0&&ae<=B.height-se){U.bindFramebuffer(Y.FRAMEBUFFER,Xe);let Ye=B.textures[Le],at=Ye.format,mt=Ye.type;B.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+Le);let qe=kn(Ye);if(qe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(qe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let dt=Y.createBuffer();Y.bindBuffer(Y.PIXEL_PACK_BUFFER,dt),Y.bufferData(Y.PIXEL_PACK_BUFFER,De.byteLength,Y.STREAM_READ),Y.readPixels(J,ae,ie,se,Me.convert(at),Me.convert(mt),0),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,null);let Xt=N!==null?te.get(N).__webglFramebuffer:null;U.bindFramebuffer(Y.FRAMEBUFFER,Xt);let zt=Y.fenceSync(Y.SYNC_GPU_COMMANDS_COMPLETE,0);return Y.flush(),await If(Y,zt,4),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,dt),Y.getBufferSubData(Y.PIXEL_PACK_BUFFER,0,De),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,null),Y.deleteBuffer(dt),Y.deleteSync(zt),De}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(B,J=null,ae=0){let ie=Math.pow(2,-ae),se=Math.floor(B.image.width*ie),De=Math.floor(B.image.height*ie),Oe=J!==null?J.x:0,Le=J!==null?J.y:0;he.setTexture2D(B,0),Y.copyTexSubImage2D(Y.TEXTURE_2D,ae,0,0,Oe,Le,se,De),U.unbindTexture()},this.copyTextureToTexture=function(B,J,ae=null,ie=null,se=0,De=0){let Oe,Le,Xe,Ye,at,mt,qe,dt,Xt,zt=B.isCompressedTexture?B.mipmaps[De]:B.image;if(ae!==null)Oe=ae.max.x-ae.min.x,Le=ae.max.y-ae.min.y,Xe=ae.isBox3?ae.max.z-ae.min.z:1,Ye=ae.min.x,at=ae.min.y,mt=ae.isBox3?ae.min.z:0;else{let $t=Math.pow(2,-se);Oe=Math.floor(zt.width*$t),Le=Math.floor(zt.height*$t),B.isDataArrayTexture?Xe=zt.depth:B.isData3DTexture?Xe=Math.floor(zt.depth*$t):Xe=1,Ye=0,at=0,mt=0}ie!==null?(qe=ie.x,dt=ie.y,Xt=ie.z):(qe=0,dt=0,Xt=0);let Tt=Me.convert(J.format),nn=Me.convert(J.type),Be;J.isData3DTexture?(he.setTexture3D(J,0),Be=Y.TEXTURE_3D):J.isDataArrayTexture||J.isCompressedArrayTexture?(he.setTexture2DArray(J,0),Be=Y.TEXTURE_2D_ARRAY):(he.setTexture2D(J,0),Be=Y.TEXTURE_2D),U.activeTexture(Y.TEXTURE0),U.pixelStorei(Y.UNPACK_FLIP_Y_WEBGL,J.flipY),U.pixelStorei(Y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),U.pixelStorei(Y.UNPACK_ALIGNMENT,J.unpackAlignment);let on=U.getParameter(Y.UNPACK_ROW_LENGTH),yt=U.getParameter(Y.UNPACK_IMAGE_HEIGHT),mn=U.getParameter(Y.UNPACK_SKIP_PIXELS),bn=U.getParameter(Y.UNPACK_SKIP_ROWS),li=U.getParameter(Y.UNPACK_SKIP_IMAGES);U.pixelStorei(Y.UNPACK_ROW_LENGTH,zt.width),U.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,zt.height),U.pixelStorei(Y.UNPACK_SKIP_PIXELS,Ye),U.pixelStorei(Y.UNPACK_SKIP_ROWS,at),U.pixelStorei(Y.UNPACK_SKIP_IMAGES,mt);let Ui=B.isDataArrayTexture||B.isData3DTexture,Dt=J.isDataArrayTexture||J.isData3DTexture;if(B.isDepthTexture){let $t=te.get(B),ci=te.get(J),Ne=te.get($t.__renderTarget),At=te.get(ci.__renderTarget);U.bindFramebuffer(Y.READ_FRAMEBUFFER,Ne.__webglFramebuffer),U.bindFramebuffer(Y.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let On=0;On<Xe;On++)Ui&&(Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,te.get(B).__webglTexture,se,mt+On),Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,te.get(J).__webglTexture,De,Xt+On)),Y.blitFramebuffer(Ye,at,Oe,Le,qe,dt,Oe,Le,Y.DEPTH_BUFFER_BIT,Y.NEAREST);U.bindFramebuffer(Y.READ_FRAMEBUFFER,null),U.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else if(se!==0||B.isRenderTargetTexture||te.has(B)){let $t=te.get(B),ci=te.get(J);U.bindFramebuffer(Y.READ_FRAMEBUFFER,m),U.bindFramebuffer(Y.DRAW_FRAMEBUFFER,_);for(let Ne=0;Ne<Xe;Ne++)Ui?Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,$t.__webglTexture,se,mt+Ne):Y.framebufferTexture2D(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,$t.__webglTexture,se),Dt?Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,ci.__webglTexture,De,Xt+Ne):Y.framebufferTexture2D(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,ci.__webglTexture,De),se!==0?Y.blitFramebuffer(Ye,at,Oe,Le,qe,dt,Oe,Le,Y.COLOR_BUFFER_BIT,Y.NEAREST):Dt?Y.copyTexSubImage3D(Be,De,qe,dt,Xt+Ne,Ye,at,Oe,Le):Y.copyTexSubImage2D(Be,De,qe,dt,Ye,at,Oe,Le);U.bindFramebuffer(Y.READ_FRAMEBUFFER,null),U.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else Dt?B.isDataTexture||B.isData3DTexture?Y.texSubImage3D(Be,De,qe,dt,Xt,Oe,Le,Xe,Tt,nn,zt.data):J.isCompressedArrayTexture?Y.compressedTexSubImage3D(Be,De,qe,dt,Xt,Oe,Le,Xe,Tt,zt.data):Y.texSubImage3D(Be,De,qe,dt,Xt,Oe,Le,Xe,Tt,nn,zt):B.isDataTexture?Y.texSubImage2D(Y.TEXTURE_2D,De,qe,dt,Oe,Le,Tt,nn,zt.data):B.isCompressedTexture?Y.compressedTexSubImage2D(Y.TEXTURE_2D,De,qe,dt,zt.width,zt.height,Tt,zt.data):Y.texSubImage2D(Y.TEXTURE_2D,De,qe,dt,Oe,Le,Tt,nn,zt);U.pixelStorei(Y.UNPACK_ROW_LENGTH,on),U.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,yt),U.pixelStorei(Y.UNPACK_SKIP_PIXELS,mn),U.pixelStorei(Y.UNPACK_SKIP_ROWS,bn),U.pixelStorei(Y.UNPACK_SKIP_IMAGES,li),De===0&&J.generateMipmaps&&Y.generateMipmap(Be),U.unbindTexture()},this.initRenderTarget=function(B){te.get(B).__webglFramebuffer===void 0&&he.setupRenderTarget(B)},this.initTexture=function(B){B.isCubeTexture?he.setTextureCube(B,0):B.isData3DTexture?he.setTexture3D(B,0):B.isDataArrayTexture||B.isCompressedArrayTexture?he.setTexture2DArray(B,0):he.setTexture2D(B,0),U.unbindTexture()},this.resetState=function(){L=0,D=0,N=null,U.reset(),be.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=wt._getDrawingBufferColorSpace(e),t.unpackColorSpace=wt._getUnpackColorSpace()}};var Ws=`vec4 cubic(sampler2D T, vec2 uv, int l){ vec2 z=vec2(textureSize(T,l)), p=uv*z-.5, f=fract(p), g=1.-f; p-=f; vec2 a=g*g*g/6., b=(4.-6.*f*f+3.*f*f*f)/6., d=f*f*f/6., c=1.-a-b-d, s=a+b, t=c+d, h=(p-.5+b/s)/z, k=(p+1.5+d/t)/z; float L=float(l);
  return (textureLod(T,h,L)*s.x+textureLod(T,vec2(k.x,h.y),L)*t.x)*s.y+(textureLod(T,vec2(h.x,k.y),L)*s.x+textureLod(T,k,L)*t.x)*t.y; }`;var ud=21;function kh(n,e){let t=0,i=0,s=0,r=0,a=0,o=0;return c=>{if(c>1)return;if(o>0){o-=c;return}if(i+=c,++s<6||i<.7)return;let l=i/s*1e3;if(i=s=0,l<ud){r=0;return}++r<2||(t<n-1?(t||(a=l),e(++t),o=.25,r=1):t&&l>a*.92&&(ud=a*1.2,e(t=0),o=.25,r=0))}}var fd=[1,.8,.62,.5];function Oh(n,{reduced:e=!1,dense:t=!1},i){let s=new ds({canvas:n,antialias:!t,alpha:!0,powerPreference:"high-performance"});s.setClearColor(0,0);let r={W:0,H:0,area:{x:0,y:0,w:1,h:1},aim:{x:0,y:0,w:1,h:1},mx:0,my:0,sx:0,sy:0,scroll:0,near:!1,down:!1,which:0,clock:0,scale:1,boost:1,reduced:e,small:matchMedia("(pointer: coarse)").matches},a=!1,o=!1,c=!1,l=0,f=3,d=-9;r.fit=h=>{r.boost=h,r.scale=1,M()},r.sure=!1;let u=i(s,r),p=kh(fd.length,h=>{r.scale=fd[h],M()});function M(){if(r.W=n.clientWidth,r.H=n.clientHeight,!r.W||!r.H)return;let h=devicePixelRatio||1;s.setPixelRatio((t?h<1.5?1.5:Math.min(h,2)*.8:Math.min(h,2))*r.scale*r.boost),s.setSize(r.W,r.H,!1),u.resize(s.getPixelRatio()),f=3}function P(h){if(c)return;requestAnimationFrame(P);let b=(h-l)/1e3||.016;if(l=h,!a||!o||document.hidden||!r.W||e&&f<=0)return;f--;let A=Math.min(b,.09);e||(r.clock+=A);let S=1-Math.exp(-(t?4.2:3)*A),R=1-Math.exp(-3.2*A);for(let C in r.area)r.area[C]+=(r.aim[C]-r.area[C])*(e?1:S);r.sx+=(r.mx-r.sx)*R,r.sy+=(r.my-r.sy)*R,u.render(A,r.near&&!r.down&&r.clock-d<2.6),!e&&!r.sure&&!r.hold&&p(b)}let x=new ResizeObserver(M);return x.observe(n),{start(){M(),Object.assign(r.area,r.aim),u.show(r.which,!0),a=!0,requestAnimationFrame(P)},show(h){h!==r.which&&(r.which=h,u.show(h,e),f=3)},visible(h){o=h,h&&(f=Math.max(f,2))},frame(h,b,A,S,R){Object.assign(r.aim,{x:h,y:b,w:A,h:S}),(R||!a)&&Object.assign(r.area,r.aim),u.frame?.(),f=Math.max(f,2)},mouse(h,b,A){r.mx=h,r.my=b,r.near=A,d=r.clock},away(){r.near=!1},drop(h){e||(r.down=h)},spin(h){e||u.spin?.(h)},sink(){u.sink?.()},drain(h){u.drain?.(h),f=Math.max(f,2)},dispose(){c=!0,x.disconnect(),u.dispose(),s.dispose(),s.forceContextLoss()},calm(...h){u.calm?.(...h),f=Math.max(f,2)},name(h){u.name?.(h),f=Math.max(f,2)},scroll(h){r.scroll=h},get which(){return r.which},get view(){return u},get state(){return{dropped:r.down,scale:r.scale,size:[r.W,r.H],...u.state?.()}}}}var zh=3.7,dd=.235,Aa={liquid:[0,0],mercury:[0,1],night:[1,0]},Xv={from:[0,.62,4.5],tilt:0,zoom:2.1,wide:1.5,edge:0,poles:[],rings:[],bias:-1.12,size:.235,tall:.4,hill:.12,splay:0,spire:0,drops:0,fall:0,print:0,mirror:1,mist:[5.2,3.4],sharp:4.4},Bh=[{from:[0,.74,4.5],tilt:.02,zoom:2.15,wide:1.9,poles:[[0,-.15,1.75,1]],tall:.8,hill:.3,splay:.16,mirror:0,sharp:4.35},{from:[0,1.75,4.4],tilt:.25,zoom:2.15,wide:2.3,edge:.1,rings:[[-1.1,.05,.81,1],[.5,-.26,.54,-1],[1.65,.08,.38,1]],size:.34,tall:.62,hill:.04,mirror:0,mist:[5.2,2.4],sharp:4.6},{from:[0,.6,4.6],wide:.9,spire:1,sharp:4.6},{from:[0,.7,4.6],drops:1,sharp:4.5},{from:[0,.95,4.5],tilt:.06,wide:.9,fall:1,sharp:4.4},{from:[0,3.2,3.5],tilt:.62,zoom:1.95,wide:1.35,edge:.18,bias:-.05,size:.15,tall:.085,hill:.1,print:1,mirror:0,mist:[5.5,.78],sharp:4.65}].map(n=>({...Xv,...n})),$v="out vec2 uv0; void main(){ uv0=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); }",ps="precision highp float; precision highp int; in vec2 uv0;",Vl=`
  const float HALF=${zh.toFixed(3)};
  float rnd(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
  vec4 cubic(sampler2D T, vec2 uv){ vec2 z=vec2(textureSize(T,0)), p=uv*z-.5, f=fract(p), g=1.-f; p-=f; vec2 a=g*g*g/6., b=(4.-6.*f*f+3.*f*f*f)/6., d=f*f*f/6., c=1.-a-b-d, s=a+b, t=c+d, h=(p-.5+b/s)/z, k=(p+1.5+d/t)/z; return (textureLod(T,h,0.)*s.x+textureLod(T,vec2(k.x,h.y),0.)*t.x)*s.y+(textureLod(T,vec2(h.x,k.y),0.)*s.x+textureLod(T,k,0.)*t.x)*t.y; }`,Yv=`${ps} out vec4 o; uniform sampler2D S; uniform vec2 dir; uniform float s1,s2; uniform bool one;
  void main(){ vec2 px=dir/vec2(textureSize(S,0)), acc=vec2(0.), w=vec2(0.); for(int i=-TAPS;i<=TAPS;i++){ float x=float(i); vec2 g=exp(-x*x*.5/vec2(s1*s1,s2*s2)); vec4 t=textureLod(S,uv0+px*x,0.); acc+=g*(one?t.xx:t.xy); w+=g; } o=vec4(acc/w,0.,1.); }`,Zv=`${ps} out vec4 o; uniform sampler2D S,B; uniform vec4 poles[2], rings[3], mag; uniform vec2 teeth[3]; uniform float dt,t,bias,press,print,size; uniform vec2 finger; uniform bool fresh;
  ${Vl}
  void main(){ vec2 p=(uv0*2.-1.)*HALF, f=vec2(0.); float m=0.;
    for(int i=0;i<2;i++){ float k=length(p-poles[i].xy)/max(poles[i].z,.01); m+=poles[i].w*exp(-k*k*k*k*.55-k*k*.25); }
    float gear=0., tooth=0.; for(int i=0;i<3;i++){ vec2 d=p-rings[i].xy; float l=length(d), k=(l-rings[i].z)/.30, on=smoothstep(0.,.4,abs(rings[i].w)); m=max(m,on*exp(-k*k*k*k-k*k*.5)); gear=max(gear,on); tooth=max(tooth,on*(.5+.5*cos(teeth[i].x*atan(d.y,d.x)+teeth[i].y))*exp(-pow((l-rings[i].z)/.15,2.))); f+=vec2(-d.y,d.x)/max(l,.05)*rings[i].w*.20*smoothstep(1.7,.9,abs(k)); }
    // Constant Machines: every tooth of a wheel has its place, and the wheels mesh
    float line=gear*(tooth*2.3-1.3);
    // About: a fingerprint. Rings in the middle, arches underneath, and the ridges sort out the rest
    if(print>.01){ vec2 q=(p-finger)*vec2(1.,-.82); float l=length(q-vec2(.03*q.y,.10)), arch=q.y+1.18-.34*exp(-q.x*q.x*2.2), tilt=.05*sin(q.y*5.+q.x*3.); float k=min(length((q-vec2(.03*q.y,.10))*vec2(1.10,.92)),arch*.86+.12*q.x)+tilt*.5; line=print*cos(k*6.2831853/size); m=max(m,print*smoothstep(1.16,.98,length((p-finger)/vec2(1.02,1.30)))); }
    float c=length(p-mag.xy)/.55; m+=mag.w*exp(-c*c); m*=1.-press; vec2 at=uv0-f*dt/(2.*HALF); vec4 s=textureLod(S,at,0.); vec2 g=textureLod(B,at,0.).xy;
    if(fresh) s=vec4(rnd(gl_FragCoord.xy)*.8-.4,0.,0.,0.);
    m=min(m,1.25)*smoothstep(1.,.84,max(abs(uv0.x*2.-1.),abs(uv0.y*2.-1.))); float u=tanh((g.x-g.y)*9.+bias+line*1.9+(rnd(gl_FragCoord.xy+fract(t)*97.)-.5)*.03);
    o=vec4(mix(s.x,u,1.-exp(-dt*14.)),s.y+(m-s.y)*(1.-exp(-dt*(m>s.y?3.4:5.2))),0.,1.); }`,Jv=`${ps} out vec4 o; uniform sampler2D V; uniform vec4 hits[3]; uniform float dt;
  ${Vl}
  void main(){ vec2 e=1./vec2(textureSize(V,0)), p=(uv0*2.-1.)*HALF; vec4 s=textureLod(V,uv0,0.); float n=0.; for(int j=-1;j<=1;j++) for(int i=-1;i<=1;i++) n+=textureLod(V,uv0+e*vec2(i,j),0.).x*(i==0&&j==0?0.:(i==0||j==0?.2:.05)); float dx=2.*HALF*e.x, v=s.y+dt*(1.25*1.25/(dx*dx)*3.*(n-s.x)-s.x*.6); v*=exp(-dt*.85); float h=s.x+v*dt; for(int i=0;i<3;i++){ vec2 d=(p-hits[i].xy)/hits[i].z; h+=hits[i].w*(1.-dot(d,d))*exp(-dot(d,d)); } h*=smoothstep(1.,.9,max(abs(uv0.x*2.-1.),abs(uv0.y*2.-1.))); o=vec4(clamp(h,-.16,.16),v,0.,1.); }`,Kv=`${ps} out vec4 o; uniform sampler2D S,B; uniform float tall,hill;
  ${Vl}
  void main(){ float a=cubic(S,uv0).y, c=clamp((cubic(B,uv0).x+.90)/1.80,0.,1.), cone=pow(1.-sqrt(max(0.,1.-c)),1.5), base=hill*a*a*(3.-2.*min(a,1.)); float most=tall*smoothstep(.10,.95,a)*(.30+.70*a); o=vec4(base+most*cone,base,a,base+most); }`,jv=`${ps} out vec4 o; uniform sampler2D H,V,W; uniform vec3 eye,cx,cy,cz; uniform vec2 mid,res,mist,point; uniform vec4 mag,drops[8]; uniform float foc,t,gentle,lid,wordy,night,metal,splay,spire,girth,many,wall,floorY;
  ${Vl}
  vec2 toUv(vec2 p){ return p/(2.*HALF)+.5; }
  bool inside(vec2 p){ return max(abs(p.x),abs(p.y))<HALF*.99; }
  float swell(vec2 p){ return .0035*(sin(p.x*2.1+p.y*1.3+t*.7)+sin(-p.x*1.4+p.y*2.7-t*.55)+.6*sin(p.x*4.3-p.y*3.1+t*.9)); }
  // PointOne: one point
  float peak(vec2 p){ if(spire<.002) return 0.; float l=length(p-point); return spire*(1.50*pow(max(0.,1.-l*.80/girth),5.2)+.05*exp(-l*l*3./(girth*girth))); }
  // Spikes lean away from the top of their hill, and toward the pointer
  vec2 lean(vec3 p){ vec2 d=mag.xy-p.xz; return p.xz*(1.-splay*p.y)-d*mag.z*exp(-dot(d,d)*1.6)*p.y; }
  float smin(float a, float b, float k){ float h=max(k-abs(a-b),0.)/k; return min(a,b)-h*h*k*.25; }
  float beads(vec3 p){ float d=9.; for(int i=0;i<8;i++) d=smin(d,length(p-drops[i].xyz)-drops[i].w,.16); return d; }
  float map(vec3 p){ vec2 q=lean(p); vec2 w=toUv(q); bool in0=inside(q); vec4 h=in0?textureLod(H,w,0.):vec4(0.); if(FULL&&in0&&abs(p.y-h.x)<.14) h.x=cubic(H,w).x; float v=in0?textureLod(V,w,0.).x:0., s=peak(q), d=max((p.y-h.x-v-s)*(spire>.002?.24:gentle*(1.-.58*smoothstep(.50,.92,p.y/max(h.w,.05))*step(.30,h.w))),(p.y-h.w-s*1.05-.10-v)*(spire>.002?.24:.55)); return many>.01?smin(d,beads(p),.24):d; }
  vec3 normal(vec3 p, float e){ e=max(e,HALF/float(textureSize(H,0).x)); float b=many>.01?beads(p):9.; vec2 q=lean(p), d=vec2(e,0.); vec3 n; if(inside(q)) n=vec3(cubic(H,toUv(q-d.xy)).x-cubic(H,toUv(q+d.xy)).x+cubic(V,toUv(q-d.xy)).x-cubic(V,toUv(q+d.xy)).x,0.,cubic(H,toUv(q-d.yx)).x-cubic(H,toUv(q+d.yx)).x+cubic(V,toUv(q-d.yx)).x-cubic(V,toUv(q+d.yx)).x); else n=vec3(0.); n+=vec3(swell(q-d.xy)-swell(q+d.xy)+peak(q-d.xy)-peak(q+d.xy),2.*e,swell(q-d.yx)-swell(q+d.yx)+peak(q-d.yx)-peak(q+d.yx)); n=normalize(n);
    if(b<.24){ vec3 k=vec3(0.); for(int i=0;i<4;i++){ vec3 s=.5773*(2.*vec3((((i+3)>>1)&1),((i>>1)&1),(i&1))-1.); k+=s*map(p+s*max(e,.004)); } n=normalize(k); }
    return n; }
  // The studio: windows of light around a white or a black room
  float pane(vec3 r, vec3 c, vec2 h, float s){ vec3 u=normalize(vec3(c.z,0.,-c.x)), v=cross(c,u); float w=dot(r,c); vec2 e=abs(vec2(dot(r,u),dot(r,v)))/max(w,.05)-h; return w<.05?0.:(1.-smoothstep(-s,s,max(e.x,e.y)))*min(1.,2.2*min(h.x,h.y)/(s+min(h.x,h.y))); }
  const vec3 DAY=vec3(.93,.93,.915), DARK=vec3(.0024,.0027,.0033);
  // 0 on still liquid, 1 on anything that slopes: a lamp mirrored whole in the still part is only a white patch
  float flatly=0.;
  vec3 room(vec3 r, float s){ float y=max(r.y,0.); vec3 a=vec3(0.), b=vec3(0.);
    if(night<.999){ a=mix(DAY,mix(vec3(.055,.057,.065),vec3(.36,.365,.38),metal),smoothstep(.02,mix(.42,.85,metal),y)); a*=1.-.60*smoothstep(.1,.9,r.z)*(1.-.5*metal); a+=vec3(1.0)*(1.-metal)*pane(r,normalize(vec3(.12,.86,-.50)),vec2(.95,.30),.42+s)*flatly; a+=vec3(9.)*flatly*pane(r,normalize(vec3(-.55,.80,-.06)),vec2(.44,.17),.03+s)+vec3(7.)*flatly*pane(r,normalize(vec3(.92,.40,-.12)),vec2(.055,.80),.03+s)+vec3(1.2)*flatly*pane(r,normalize(vec3(-.25,.55,.85)),vec2(.6,.22),.25+s); a*=1.-.8*metal*exp(-pow((r.y-.30-.06*sin(atan(r.x,r.z)*2.))/.10,2.)); }
    if(night>.001){ b=vec3(.004,.0045,.0055)+vec3(.085,.09,.10)*exp(-pow(r.y/.17,2.))*smoothstep(.9,-.6,r.z); b+=vec3(3.4,3.45,3.6)*flatly*pane(r,normalize(vec3(-.42,.50,.76)),vec2(.34,.30),.40+s); b+=vec3(20.,20.4,21.)*flatly*pane(r,normalize(vec3(-.80,.40,-.62)),vec2(.085,.62),.03+s)+vec3(13.,13.2,13.6)*flatly*pane(r,normalize(vec3(.92,.36,-.48)),vec2(.06,.70),.03+s)+vec3(4.5)*flatly*pane(r,normalize(vec3(.10,.97,-.20)),vec2(.60,.10),.05+s)+vec3(.16,.164,.175)*flatly*pane(r,normalize(vec3(.12,.80,-.58)),vec2(.95,.26),.42+s)+vec3(.55)*pane(r,normalize(vec3(.2,.55,.85)),vec2(.8,.22),.35+s); }
    return mix(a,b,night); }
  // The words stand on a wall behind the sea, and the sea mirrors them
  float words(vec3 p, vec3 r, float s){ if(wordy<.01||r.z>-.05) return 0.; vec3 q=p+r*(wall-p.z)/r.z-eye; float w=dot(q,cz); vec2 u=(vec2(dot(q,cx),dot(q,cy))/w*foc+mid)/res; return min(u.x,u.y)<0.||max(u.x,u.y)>1.||p.z<wall?0.:textureLod(W,u,clamp(log2(1.+s*90.),0.,6.)).a*wordy*smoothstep(floorY-foc*.004,floorY+foc*.05,gl_FragCoord.y); }
  float march(vec3 ro, vec3 rd, float a, float b, out bool hit){ hit=false; float g=a, d=0., was=0., last=a; for(int i=0;i<STEPS;i++){ d=map(ro+rd*g); if(d<FINE*g){ hit=true; break; } last=g; g+=max(d,FINE*4.*g); if(g>b) break; }
    // Out of steps while skimming past a spike: it's closer than anything behind it
    if(!hit&&g<b) return hit=true, g;
    if(hit){ float lo=last, hi=g; for(int i=0;i<5;i++){ float m=(lo+hi)*.5; if(map(ro+rd*m)<FINE*g) hi=m; else lo=m; } g=hi; } return min(g,b); }
  vec3 shade(vec3 p, vec3 rd, float g, vec3 n, float s, float thin){ float c=dot(n,-rd); if(c<.02){ n=normalize(n-rd*(.02-c)); c=.02; } vec3 r=reflect(rd,n); flatly=smoothstep(.9996,.990,n.y); vec4 h=inside(p.xz)?textureLod(H,toUv(p.xz),0.):vec4(0.); float ao=mix(1.,smoothstep(-.03,.34,p.y-h.y+.03),min(h.z,1.)*.8), F=pow(1.-max(c,thin),5.);
    vec3 l=room(r,s); l=mix(l,mix(vec3(.012),vec3(.92),night),words(p,r,s));
    // The liquid, mirrored in itself
    float k=.015, up=1.; bool hit=false; vec3 q=p; for(int i=0;i<BOUNCE;i++){ q=p+n*.012+r*k; if(q.y>1.75||q.y<-.05||k>3.) break; float d=map(q); up=min(up,.5+.5*d/(.05*k+.002)); if(d<.0004){ hit=true; break; } k+=clamp(d,.012,.22); } 
    if(hit){ vec3 m=normal(q,.02), z=reflect(r,m); flatly=1.; float f=pow(1.-clamp(dot(m,-r),0.,1.),5.); l=room(z,s+.10)*mix(.05+.95*f,.72,metal)*(z.y<0.?.3:1.); } else l*=mix(.15,1.,smoothstep(0.,1.,up));
    vec3 black=vec3(.0020,.0022,.0028)+l*(.045+.955*F)*mix(.35,1.,ao), chrome=l*mix(vec3(.80,.805,.82),vec3(1.),F)*mix(.5,1.,ao); return mix(black,chrome,metal); }
  void main(){
    vec2 s=(gl_FragCoord.xy-mid)/foc; vec3 rd=normalize(cz+s.x*cx+s.y*cy); float a=0., b=mist.x+mist.y*2.4, g=60.; o=vec4(0.,60.,0.,0.); bool some=true, hit=false;
    if(rd.y<-1e-4) b=min(b,(eye.y+.03)/-rd.y); else if(eye.y>lid) some=false; else b=min(b,(lid-eye.y)/max(rd.y,1e-4)); if(eye.y>lid) a=(eye.y-lid)/max(-rd.y,1e-4);
    if(some){ g=march(eye,rd,a,b,hit); if(!hit){ float k=eye.y/max(-rd.y,1e-5); some=rd.y<-1e-4&&k<mist.x+mist.y*2.2; g=k; } }
    if(!some) return; float px=g/foc, reach=max(px*2.,.005); vec3 p=eye+rd*g, n=normal(p,px*1.2), side=vec3(n.z,0.,-n.x); float l=length(side); side=l>.02?side/l:cx;
    // How far the surface turns within a pixel, going round the spike. The bright rim of a thin one is narrower than a pixel: dim it
    // by as much as it's narrower, or it breaks into dots
    float bend=length(normal(p+side*reach,px*1.2)-n)/reach*px; vec3 col=min(shade(p,rd,g,n,clamp(bend*2.2,0.,.6),clamp(sqrt(bend*1.3),.02,.60)),vec3(14.)); float al=exp(-pow(max(0.,g-mist.x)/mist.y,2.)*1.4); o=vec4(col.r*al,g,col.b*al,al); }`,Qv=`${ps} out vec4 o; uniform sampler2D C; uniform vec2 res; uniform float sharp,open,night,grain,foot,metal;
  vec4 pic(vec2 u, float l){ vec4 c=textureLod(C,u,l); c.g=mix(c.r,c.b,.25); return c; }
  float deep(vec2 u){ return texelFetch(C,clamp(ivec2(u*res),ivec2(0),ivec2(res)-1),0).g; }
  float size(float z){ return clamp(open*(z<sharp?.6:1.)*abs(1./z-1./sharp)*res.y,0.,res.y*.022); }
  void main(){ vec2 px=1./res; vec4 mid=pic(uv0,0.), acc=mid; float z=deep(uv0), me=size(z), n=1., most=res.y*.022, far=me; float turn=6.2831853*fract(52.9829189*fract(dot(gl_FragCoord.xy+grain,vec2(.06711056,.00583715))));
    #if BLUR>0
    // How far does any neighbour spread? Look no further than that
    for(int i=0;i<8;i++){ float a=float(i)*.7853982+turn*.125; float k=size(deep(uv0+vec2(cos(a),sin(a))*most*(i%2==0?.9:.45)*px)); far=max(far,k); } far=max(far,1.1);
    for(int i=1;i<BLUR;i++){ float r=far*sqrt(float(i)/float(BLUR)), a=turn+float(i)*2.3999632; vec2 u=uv0+vec2(cos(a),sin(a))*r*px; vec4 c=pic(u,0.); float y=deep(u), k=size(y); if(y>z) k=min(k,me*1.5); float m=smoothstep(r-1.2,r+1.2,k); acc+=mix(acc/n,c,m); n+=1.; }
    acc/=n;
    #endif
    vec4 glow=(pic(uv0,3.)+pic(uv0,4.)+pic(uv0,5.)+pic(uv0,6.))*.25; acc.rgb+=max(glow.rgb-vec3(.25)*glow.a,0.)*mix(.02,.09,night); vec3 col=acc.rgb/max(acc.a,.001); col=col*(2.51*col+.03)/(col*(2.43*col+.59)+.14); col=pow(clamp(col,0.,1.),vec3(1./2.2)); col*=mix(.36,1.,smoothstep(foot,foot+res.y*mix(.13,.26,metal),gl_FragCoord.y)); o=vec4(clamp(col,0.,1.)*acc.a,acc.a); }`,ey=`${ps} out vec4 o; uniform sampler2D F,P; uniform float k; void main(){ ivec2 c=ivec2(gl_FragCoord.xy), m=textureSize(F,0)-1; vec4 now=texelFetch(F,c,0), a=now, b=now, s=now, q=now*now; for(int j=-1;j<=1;j++) for(int i=-1;i<=1;i++) if(i!=0||j!=0){ vec4 v=texelFetch(F,clamp(c+ivec2(i,j),ivec2(0),m),0); a=min(a,v); b=max(b,v); s+=v; q+=v*v; } s/=9.; vec4 d=sqrt(max(q/9.-s*s,0.))*1.6; vec4 old=clamp(texelFetch(P,c,0),max(a,s-d),min(b,s+d)); o=mix(old,now,k); }`,ty=`${ps} out vec4 o; uniform sampler2D F; uniform vec2 px; uniform float soft,grain,night; void main(){ vec2 h=px*soft; o=(texture(F,uv0+vec2(h.x,h.y*.4))+texture(F,uv0+vec2(-h.x*.4,h.y))+texture(F,uv0+vec2(-h.x,-h.y*.4))+texture(F,uv0+vec2(h.x*.4,-h.y)))*.25; o.rgb=clamp(o.rgb+(fract(52.9829189*fract(dot(gl_FragCoord.xy+grain,vec2(.06711056,.00583715))))-.5)*mix(1.6,2.4,night)/255.*o.a,0.,o.a); }`,pd=(n,{reduced:e,look:t="liquid",start:i=0})=>Oh(n,{reduced:e,dense:!0},(s,r)=>{let a=r.small,o=a?384:640,c=a?96:160,l=(we=0,Ze=0,st=0)=>new ee(we,Ze,st),f=(we=0,Ze=0)=>new et(we,Ze),d=we=>Array.from({length:we},()=>new St),u=s.extensions.has("OES_texture_float_linear")&&s.extensions.has("EXT_color_buffer_float"),p=u?Dn:Ct,M=we=>new Pt(we,we,{type:p,minFilter:xt,magFilter:xt,depthBuffer:!1}),P=M(o),x=M(o),h=M(c),b=M(c),A=M(o),S=M(o),R=M(a?896:1792),C=new Pt(4,4,{type:Ct,minFilter:xt,magFilter:xt,depthBuffer:!1}),I=new Pt(4,4,{minFilter:xt,magFilter:xt,depthBuffer:!1}),y=()=>new Pt(4,4,{type:Ct,minFilter:xt,magFilter:xt,depthBuffer:!1}),v=y(),T=y(),E=0,g=!0;C.texture.generateMipmaps=!0,C.texture.minFilter=pn;let w=new Qn,m=new Wt,_=new ft(new Zt(2,2));_.frustumCulled=!1,m.add(_);let L=dd/6.54*o/(2*zh),D=L*1.9,N=(we,Ze,st={})=>new Rt({glslVersion:wa,vertexShader:$v,fragmentShader:we,uniforms:Ze,defines:st,depthTest:!1,depthWrite:!1,blending:Ht}),F=we=>Object.fromEntries(Object.entries(we).map(([Ze,st])=>[Ze,{value:st}])),O=document.createElement("canvas"),k=new wr(O);O.width=O.height=4,k.generateMipmaps=!0,k.minFilter=pn,k.colorSpace=ei;let W=F({S:null,dir:f(1,0),s1:L,s2:D,one:!0}),G=F({S:null,B:null,poles:d(2),rings:d(3),teeth:Array.from({length:3},()=>f()),mag:new St(9,9,0,0),dt:1/60,t:0,bias:-1.1,press:0,print:0,size:dd,finger:f(),fresh:!0}),H=F({V:null,hits:d(3),dt:1/120}),q=F({S:null,B:null,tall:0,hill:0}),$=F({H:R.texture,V:null,W:k,eye:l(),cx:l(),cy:l(),cz:l(),mid:f(),res:f(4,4),mist:f(5,3),point:f(),mag:l(9,9,0),drops:d(8),foc:1,t:0,gentle:.24,lid:1.6,wordy:0,night:0,metal:0,splay:0,spire:0,girth:1,floorY:0,many:0,wall:-3.4}),z=F({C:C.texture,res:f(4,4),sharp:4,open:.055,night:0,grain:0,foot:0,metal:0}),X=F({F:null,px:f(1,1),soft:.36,grain:0,night:0}),Q=F({F:I.texture,P:null,k:1});$.mag.value=new St(9,9,0,0);let re={blur:N(Yv,W,{TAPS:Math.ceil(D*2.6*1.45)}),grow:N(Zv,G),waves:N(Jv,H),raise:N(Kv,q),scene:N(jv,$,{STEPS:a?160:240,FULL:"false",FINE:a?".0003":".0002",BOUNCE:a?24:40}),lens:N(Qv,z,{BLUR:a?14:36}),keep:N(ey,Q),clean:N(ty,X)},ne=(we,Ze)=>{_.material=we,s.setRenderTarget(Ze),s.render(m,w)},pe=!1,ye=!1,me=!1,de=0,j=i,fe=i,ve=-1,Te=new Uint8Array(4);(async()=>{await Promise.resolve();let we=[];for(let Ze of Object.keys(re).reverse()){let st=new ft(_.geometry,re[Ze]),ct=new Wt;st.frustumCulled=!1,ct.add(st),s.setRenderTarget(Ze==="scene"?C:Ze==="lens"?I:Ze==="keep"?v:Ze==="clean"?null:P),we.push(s.compileAsync(ct,w))}s.setRenderTarget(null),await Promise.all(we),pe=!ye})();let ge=fh.clamp,je=(we,Ze,st)=>we+(Ze-we)*st,Ge=(we,Ze,st)=>{let ct=ge((st-we)/(Ze-we),0,1);return ct*ct*(3-2*ct)},Y=["tilt","zoom","wide","edge","bias","size","tall","hill","splay","spire","drops","fall","print","mirror","sharp"],$e=we=>({...Object.fromEntries(Y.map(Ze=>[Ze,we[Ze]])),x:we.from[0],y:we.from[1],z:we.from[2],m0:we.mist[0],m1:we.mist[1]}),ze=Bh.map($e),V={...ze[i]},U={...V},K=9,te=1.7,he=we=>we<.5?8*we*we*we*we:1-Math.pow(-2*we+2,4)/2,_e={n:Aa[t][0],m:Aa[t][1],tn:Aa[t][0],tm:Aa[t][1]},Se=0,oe=1,ue=0,Pe=0,Ue=0,Ae=0,Ee=0,ke=!1,He=!0,Je=400,Z=0,Re=0,ce=0,Me=0,be=f(9,9),xe=f(9,9),We=f(),Ve=[],Et=(we,Ze,st,ct)=>{Ve.length<6&&Ve.push([we,Ze,st,ct])};function bt(we){W.one.value=!0,W.S.value=P.texture,W.dir.value.set(1,0),ne(re.blur,A),W.one.value=!1,W.S.value=A.texture,W.dir.value.set(0,1),ne(re.blur,S),G.S.value=P.texture,G.B.value=S.texture,G.dt.value=we,G.t.value+=we,ne(re.grow,x),[P,x]=[x,P],G.fresh.value=!1}let _n=(we,Ze)=>Math.round(2*Math.PI*we/Ze);function Mn(we){let Ze=G.t.value*.2*2*Math.PI/we.size,st=0;we.rings.forEach((ct,Ce)=>{let Ie=_n(ct[2],we.size),Ke=we.rings[Ce-1];if(Ke){let tt=Math.atan2(ct[1]-Ke[1],ct[0]-Ke[0]);st=Math.PI-(_n(Ke[2],we.size)*tt+st)-Ie*(tt+Math.PI)}G.teeth.value[Ce].set(Ie,st-Math.sign(ct[3])*Ze)})}function Is(we){Mn(we),G.poles.value.forEach((Ze,st)=>{let ct=we.poles[st];ct?Ze.set(ct[0],ct[1],ct[2],ct[3]):Ze.w=0}),G.rings.value.forEach((Ze,st)=>{let ct=we.rings[st];ct?Ze.set(ct[0],ct[1],ct[2],ct[3]):Ze.w=0})}function Ls(){W.s1.value=V.size/6.54*o/(2*zh),W.s2.value=W.s1.value*1.9,G.size.value=V.size,G.print.value=V.print,G.bias.value=V.bias}function ji(we){Is(Bh[j]),Ls(),G.press.value=we,G.fresh.value=!0;for(let Ze=0;Ze<320;Ze++)bt(1/40)}return{show(we,Ze){we===j&&!Ze||(j=we,Object.assign(U,V),K=0,(Ze||r.reduced)&&(Object.assign(V,ze[we]),K=9,r.reduced&&(Z=0)))},tone(we,Ze){[_e.tn,_e.tm]=Aa[we],(Ze||r.reduced)&&(_e.n=_e.tn,_e.m=_e.tm)},words(we){if(Ae=0,!we)return;(()=>{let st=r.W,ct=r.H,Ce=Math.min(1,1400/st),Ie=O.getContext("2d");O.width=Math.round(st*Ce),O.height=Math.round(ct*Ce),Ie.scale(Ce,Ce),Ie.fillStyle="#fff";let Ke=getComputedStyle(we),tt=n.getBoundingClientRect();Ie.font=`${Ke.fontWeight} ${Ke.fontSize} ${Ke.fontFamily}`,Ie.letterSpacing=Ke.letterSpacing,Ie.textBaseline="alphabetic";let Qe=document.createRange(),lt=document.createTreeWalker(we,NodeFilter.SHOW_TEXT),gt;for(;gt=lt.nextNode();){let ht="",Vt=null,Gt=0,Jt=0,Ni=()=>{if(!ht.trim())return;let Ln=Ie.measureText(ht),kn=Jt-Vt;Ie.fillText(ht,Gt-tt.left,Vt-tt.top+(kn+Ln.fontBoundingBoxAscent-Ln.fontBoundingBoxDescent)/2)};for(let Ln=0;Ln<gt.length;Ln++){Qe.setStart(gt,Ln),Qe.setEnd(gt,Ln+1);let kn=Qe.getClientRects()[0];kn&&((Vt===null||Math.abs(kn.top-Vt)>4)&&(Ni(),ht="",Vt=kn.top,Gt=kn.left,Jt=kn.bottom),ht+=gt.data[Ln])}Ni()}k.dispose(),k.needsUpdate=!0,Ae=1})()},room(we){Je=we},hush(){Ae=0},spin(we){ce+=we},drain(we){Pe=we},splash:Et,resize(we){let Ze=Math.round(r.W*we),st=Math.round(r.H*we);for(let ct of[C,I,v,T])ct.setSize(Ze,st);g=!0,X.px.value.set(1/Ze,1/st),$.res.value.set(Ze,st),z.res.value.set(Ze,st)},render(we,Ze){if(r.hold=!pe||ve<0||r.clock-ve<1.6||K<1,!pe)return;let st=r.clock,ct=Ne=>r.reduced?1:1-Math.exp(-Ne*we),Ce=ve<0;Ce&&(ji(0),oe=0,ve=st),K+=we/te;let Ie=K>=1?1:he(K),Ke=ze[j];for(let Ne in V)V[Ne]=je(U[Ne],Ke[Ne],Ie);K<1&&(V.y+=Math.sin(Math.PI*Ie)*.35),_e.n+=(_e.tn-_e.n)*ct(3.2),_e.m+=(_e.tm-_e.m)*ct(3.2),$.night.value=z.night.value=_e.n,$.metal.value=z.metal.value=_e.m,Ue+=(Ae-Ue)*ct(Ae?3:9),$.wordy.value=Ue*V.mirror;let tt=!Ce&&(r.down||st-ve<.42&&!r.reduced);oe+=((tt?1:0)-oe)*ct(tt?12:6),ue+=(Pe-ue)*ct(8);let{W:Qe,H:lt,area:gt}=r,ht=s.getPixelRatio(),Vt=Math.hypot(V.z,V.y*.4),Gt=Math.min(gt.h*V.zoom,Qe/2*Vt/V.wide,Qe<lt*1.15?Je/.52/Math.max(.01,V.print):1e5)*(1+.05*ue),Jt=r.reduced?0:1,Ni=V.x+r.sx*.42+Jt*.1*Math.sin(st*.13),Ln=ge(V.fall,0,1),kn=V.y-r.sy*.1+Jt*.03*Math.sin(st*.21)+ue*.55*(1-Ln)-.42*Ln*Math.min(1,ue/.35),B=V.tilt+ue*.1*(1-Ln),J=$.eye.value.set(Ni,Math.max(.2,kn),V.z),ae=$.cz.value.set(-Ni/V.z*.9,-Math.tan(B),-1).normalize(),ie=$.cx.value.set(-ae.z,0,ae.x).normalize();$.cy.value.crossVectors(ie,ae);let se=gt.x+gt.w/2,De=Math.tan(B),Oe=kn*V.edge,Le=gt.y-Gt*(Oe-De)/(1+Oe*De);$.mid.value.set(se*ht,(lt-Le)*ht),$.foc.value=Gt*ht,$.mist.value.set(V.m0,V.m1),$.splay.value=V.splay,$.spire.value=V.spire*(1-.92*oe)*(Qe<lt*1.15?.35:1),$.girth.value=Qe<lt*1.15?.56:1,$.floorY.value=(lt-gt.y-Je)*ht,z.foot.value=(lt-gt.y-Je-6)*ht,$.many.value=Math.max(V.drops,V.fall),$.lid.value=Math.max(.1,V.tall+V.hill+.06,V.spire*1.62,V.drops*1.95,V.fall*2),$.gentle.value=ge(.24*3.4/Math.max(.1,V.tall/V.size),.24,.6)*(a?1.1:1),z.sharp.value=V.sharp;let Xe=((r.mx*.5+.5)*Qe-se)/Gt,Ye=-((r.my*.5+.5)*lt-Le)/Gt,at=l().copy(ae).addScaledVector(ie,Xe).addScaledVector($.cy.value,Ye),mt=at.y<-.02?(J.y-.12)/-at.y:9,qe=Math.min(mt,6.2/Math.max(.2,-at.z));if(We.set(J.x+at.x*qe,ge(J.z+at.z*qe,-2.2,1.35)),Ze&&(be.x>8&&be.copy(We),be.lerp(We,ct(9))),Se+=((Ze?1:0)-Se)*ct(Ze?5:1.6),be.x<8){let Ne=Math.min(1.5,Math.hypot(be.x-xe.x,be.y-xe.y)/Math.max(we,.008));Ze&&Ne>.15&&!r.reduced&&Et(be.x,be.y,.16,-.0035*Ne*Math.min(1,we*60))}xe.copy(be),G.mag.value.set(be.x,be.y,0,Se*(j===0?.55:.95)),$.mag.value.set(be.x,be.y,Se*.45,0),G.press.value=oe,Is(Bh[j]),j===0&&G.poles.value[0].set(.16*Math.sin(st*.23)*Jt,-.15+.1*Math.sin(st*.31)*Jt,1.75,1),Ls(),q.tall.value=V.tall,q.hill.value=V.hill;let dt=Qe<lt*1.15,Xt=(Ne,At=0)=>(dt?At:Ne)*Qe/2/Gt*Vt;$.point.value.set(Xt(.6,.46),-.1),G.finger.value.set(Xt(.4),dt?.1:-.12);let zt=Math.floor(st/6);zt!==Ee&&(Ee=zt,V.spire>.5&&!r.reduced&&Et($.point.value.x,$.point.value.y,.3,.024));let Tt=st%4.4,nn=Tt<.86,Be=1.9-2.45*Tt*Tt,on=ge((Tt-.98)/1.35,0,1),yt=(dt?.55:.92)*Math.sin(Math.PI*Math.pow(on,.8)),mn=ge((Tt-1.35)/1.25,0,1),bn=Xt(.4,.42);if(!nn&&!ke&&(ke=!0,V.fall>.5&&!r.reduced&&Et(bn,.1,.17,-.12)),nn&&(ke=He=!1),!He&&Tt>2.55&&(He=!0,V.fall>.5&&!r.reduced&&Et(bn,.1,.12,-.05)),$.drops.value.forEach((Ne,At)=>{if(V.fall>V.drops){if(At&&!r.reduced){let Cu=dt?.72:1;if(At===7)return Ne.set(bn,mn>0&&mn<1?yt*.2+(dt?.62:1.05)*Math.sin(Math.PI*(.38+.62*mn)):-3,.1,.075*Cu*V.fall*Ge(0,.1,mn));let Pu=(At-1)/5;return Ne.set(bn,on>0&&on<1?yt*Pu:-3,.1,je(.15,.06,Math.pow(Pu,.7))*Cu*V.fall*Ge(0,.25,yt))}let e0=At?.001:(dt?.085:.145)*ge(Tt<.86?1:0,0,1)*V.fall;return Ne.set(bn,At?-3:r.reduced?.75:nn?Be:-3,.1,r.reduced&&!At?.145:e0)}let On=st*.2+At*2.39996+.4*Math.sin(st*.4+At),hi=At?.46+.14*At:.05,Au=.78+.5*Math.sin(st*(.34+.03*At)+At*2.1)+(At?.14:.1),jp=dt?.55:1.35,Qp=[.4,.25,.18,.22,.14,.17,.11,.13][At]*(dt?.72:1);Ne.set(Xt(.34,.3)+Math.cos(On)*hi*jp,je(-.7,dt?Au*.62+.04:Au,V.drops),Math.sin(On)*hi*.75-.1,Qp*(1-.25*oe));let Ru=Ne.y-Ne.w;V.drops>.8&&Ru<.02&&Ru>-.1&&Math.random()<we*5&&!r.reduced&&Et(Ne.x,Ne.z,.12,-.01),Se>.01&&(Ne.x+=(be.x-Ne.x)*Se*.22,Ne.z+=(be.y-Ne.z)*Se*.16)}),ce*=Math.exp(-2*we),Re+=ce*we,Me=Math.min(Me+we*(K<1.4?1.7:1),.07),r.reduced)for(let Ne=0;Ne<200;Ne++)bt(1/40);else{let Ne=0;for(;Me>=1/60&&Ne++<3;)bt(1/60),Me-=1/60}for(let Ne=0;Ne<2;Ne++)H.hits.value.forEach((At,On)=>{let hi=Ne?0:Ve.shift();hi?At.set(...hi):At.set(9,9,1,0)}),H.V.value=h.texture,H.dt.value=Math.min(we,.02)/2,ne(re.waves,b),[h,b]=[b,h];W.one.value=!0,W.S.value=P.texture,W.dir.value.set(1,0),ne(re.blur,A),W.one.value=!1,W.S.value=A.texture,W.dir.value.set(0,1),ne(re.blur,S),q.S.value=P.texture,q.B.value=S.texture,ne(re.raise,R),$.V.value=h.texture,$.t.value=r.reduced?3:st;let li=$.mid.value.clone(),Ui=(Ne,At)=>{let On=1,hi=0;for(;Ne;)On/=At,hi+=On*(Ne%At),Ne=Ne/At|0;return hi},Dt=Ne=>{E=E%16+1,$.mid.value.set(li.x+Ui(E,2)-.5,li.y+Ui(E,3)-.5),z.grain.value=E*5.588,X.grain.value=r.reduced?0:E*7.13,X.night.value=_e.n,Q.k.value=g?1:Ne,Q.P.value=T.texture,ne(re.scene,C),ne(re.lens,I),ne(re.keep,v),X.F.value=v.texture,ne(re.clean,null),[v,T]=[T,v],g=!1};if(r.reduced&&!Ce)for(let Ne=0;Ne<12;Ne++)Dt(1/(Ne+1));else Dt(K<1?.5:Ze?.22:.12);if(!Ce)return;let $t=s.getContext(),ci=()=>$t.readPixels(0,0,1,1,$t.RGBA,$t.UNSIGNED_BYTE,Te);ci(),de=1e3;for(let Ne=0;Ne<2;Ne++){let At=performance.now();Dt(),ci(),de=Math.min(de,performance.now()-At)}r.sure=de>.2&&de<(a?2.5:6),de>.2&&de<7?r.fit(a?de<2?1.75:de<3.5?1.4:1:1.33):de>11&&r.fit(ge(Math.sqrt(10/de),.4,1)),r.reduced||(ji(1),oe=1),me=!0},state:()=>({shot:j,beat:+(r.clock%4.4).toFixed(2),go:+Math.min(1,K).toFixed(2),ready:me,cost:+de.toFixed(1),power:+Se.toFixed(2),calm:+oe.toFixed(2),night:+_e.n.toFixed(2),metal:+_e.m.toFixed(2),words:+Ue.toFixed(2)}),dispose(){ye=!0;for(let we of[P,x,A,S,R,h,b,C,I,v,T,k,_.geometry,...Object.values(re)])we.dispose()}}});var Gl={constant:"constant-machines",pointone:"pointone",lab:"lab",essays:"essays",about:"about"},vi=Object.keys(Gl),Hh=typeof document>"u"?"/":new URL("..",import.meta.url).pathname,en=n=>Hh+(n?Gl[n]?Gl[n]+"/":n.startsWith("lab-")?`lab/${n.slice(4)}/`:`essays/${n}/`:"");function Vh(n){if(!n.startsWith(Hh))return null;let[e,t,i]=n.slice(Hh.length).replace(/index\.html$/,"").split("/").filter(Boolean);if(!e)return"";let s=vi.find(r=>Gl[r]===e);return!s||i?null:t?s==="lab"?"lab-"+t:s==="essays"?t:null:s}var gd="krishsharma2308@gmail.com",md=(n,e)=>`<a href="${en(n)}">${e}</a>`,ms=[{id:"",name:"Krish Sharma",em:5.18,em2:2.99,text:`Engineer in New York. I work on AI for invoices, orders and billable hours, at ${md("constant","Constant Machines")} and ${md("pointone","PointOne")}.`,acts:[]},{id:"constant",name:"Constant Machines",em:7.9,em2:4.12,text:"AI that checks invoices, chases missing documents and keeps orders moving.",acts:[["See it work",en("constant")]]},{id:"pointone",name:"PointOne",em:4.12,text:"Where I\u2019m an engineer. It writes up a lawyer\u2019s day as time entries.",acts:[["See it work",en("pointone")]]},{id:"lab",name:"Lab",em:1.67,text:"Games, small AI models and simulations. All of them run in the page.",acts:[["Open the Lab",en("lab")]]},{id:"essays",name:"Essays",em:3.13,text:"Three short essays on progress, luck and proof.",acts:[["Read them",en("essays")]]},{id:"about",name:"About",em:2.71,text:"Before this, Morgan Stanley and machine learning research at Georgia Tech.",acts:[["More",en("about")],["Email me",`mailto:${gd}`]]}],qs="https://constantmachines.com",xd="https://pointone.com",vd=xd+"/blog/join-startup-vs-start-company",Gh={constant:{text:"AI that works the way you do. We build and run tools that check invoices, chase missing documents and keep orders moving, inside the systems a business already uses.",link:["constantmachines.com",qs+"/"],first:["Six paid orders. Six jobs in the queue. Two orders are missing.","Check your own",qs+"/order-check"],second:["We had two AI models do the billing for 40 made-up customers.","Read the test",qs+"/billing-test"],more:[["The shift that missed Friday\u2019s invoice","Staffing. Eight hours approved twelve minutes late.",qs+"/staffing"],["Two shops, one booking number","Auto repair. An AI receptionist and a brake inspection.",qs+"/bookings"],["What happens when a buyer clicks Send twice?","A test of our own quote form.",qs+"/form-retries"],["How much time did the AI actually save?","Counting the checking and the corrections too.",qs+"/cost-of-review"]]},pointone:{text:"I\u2019ve been an engineer here since January 2026. PointOne captures a lawyer\u2019s work as it happens, writes it up as time entries, and checks each one against the client\u2019s billing rules before it reaches a bill.",link:["pointone.com",xd+"/"],first:["A lawyer\u2019s day comes in pieces. The bill needs it in tenths of an hour.","A made-up day."],second:["This client won\u2019t pay for three tasks billed as one.","A made-up entry."],figures:[["270+","firms use PointOne"],["9<i>\u2013</i>15%","more billable hours captured"],["30 min","saved per person, every day"]],source:"PointOne\u2019s own figures, December 2026",quote:"I felt that if this exact same group of people were building in nearly any other space, they would still be one of the highest-performing teams.",from:["Why I joined PointOne",vd]}},Wh={lead:"I\u2019m an engineer in New York. I work on turning a day\u2019s work into an accurate bill.",text:[`I joined PointOne in January 2026 instead of starting another company. I\u2019d cofounded a few by then. Some failed and one was acquired. What decided it was the team, and <a href="${vd}">PointOne wrote about why</a>.`,"At Constant Machines we look at the same kind of problem in other businesses: an order that never reached the queue, a shift that missed the invoice, one booking number used by two shops.","I studied computer science at Georgia Tech. Before PointOne I worked on portfolio models at Morgan Stanley, and on neural networks that predict crystal structures."]},yd=[["Constant Machines","AI consulting and implementation","Now"],["PointOne","Engineer","Since January 2026"],["Morgan Stanley","Technology analyst intern in wealth management. Portfolio optimization models and the data behind them","2025"],["Fung Group, Georgia Tech","Machine learning intern. Graph neural networks for new materials","2024"],["Georgia Tech","Computer science, with a minor in FinTech","2022 \u2013 2025"]],_d=[["Cofounded",[["Deployo.ai, acquired 2025"],["Valence Ledger, 2025"]]],["Won",[["HackUTD"],["CornellRX"],["Hacklytics"],["Lightning Fast AI"],["VandyHacks, twice"],["UGA Idea Accelerator"],["Delta Innovation Hub pitch playoff"]]],["Built",[["InvestIQ","https://devpost.com/software/investiq-1b0cio"],["StepSync","https://devpost.com/software/stepsync-b9jz16"],["Music recognition","https://krish-shar.github.io/music-recognition-pages/"],["10-K insights","https://github.com/krish-shar/fintech-lab-project"],["Options pricing"]]]],Wl={mail:gd,links:[["GitHub","https://github.com/krish-shar"],["LinkedIn","https://www.linkedin.com/in/krish-shar"],["Devpost","https://devpost.com/Kraken2308"]]};var ti=[{id:"nearest-valley",title:"The Nearest Valley",date:"December 2026",teaser:"Doing more of what works is good advice with a flaw you can\u2019t see while you\u2019re following it.",text:["Most advice about getting better is the same advice. Notice what\u2019s working. Do more of it. Repeat.","It\u2019s good advice, and it has a flaw that\u2019s hard to see while you\u2019re following it. It can only take you to the nearest valley.","There\u2019s a procedure in machine learning that does exactly this. You put a ball on a hilly landscape where low is good, and at each step you move it a little in whichever direction goes down. It works surprisingly well. But if that\u2019s all you do, the ball comes to rest in the first dip it rolls into. There may be a much deeper valley one ridge over. The ball will never know, because every way out starts by going up.","What interests me is how the bottom of a small valley looks from inside. It doesn\u2019t look like failure. You tried things, they got better, and now every change you try makes things worse. That\u2019s also exactly what the best place in the world would look like. From where you\u2019re standing, you can\u2019t tell the two apart.","So people who are stuck rarely say they\u2019re stuck. They say they\u2019ve figured out what works. A company that has tuned the same product for five years says this. So does someone who is very good at a job they stopped liking. They aren\u2019t fooling themselves, or not in the usual way. Every experiment they run confirms it, because every experiment they run is small.","How do you get out? The people who train models had to solve this, and their answers are worth stealing.","One is noise. You deliberately move in directions that aren\u2019t the best one you can see. In a life, this is reading outside your field, or saying yes to a strange project. Any single one is probably a waste. That\u2019s the price of finding out what\u2019s over the ridge.","Another is momentum. A ball that\u2019s moving fast rolls straight through small dips. I think this is why some ambitious people seem oddly indifferent to their own successes. They noticed the valley. They were just going too fast to stop in it.","The third is to start again from somewhere else. This works best and nobody likes it, because you give back all the progress you made. It also gets more expensive every year, which is a good argument for doing it early.","A useful test is to ask when you last got worse at something on purpose. If you can\u2019t remember, you\u2019re in a valley. It might be the right one. But you haven\u2019t checked."]},{id:"one-life",title:"One Life at a Time",date:"December 2026",teaser:"A bet can be wonderful on average and ruinous for almost everyone who takes it.",text:["Here\u2019s a bet. I flip a coin. Heads, your money goes up by half. Tails, you lose 40% of it. You can play as many times as you like, but each time you bet everything you have.","The average outcome is wonderful. Each flip gains 5% on average, so after a hundred flips the average player has turned $100 into about $13,000.","But if you actually sit down and play, you\u2019ll probably lose nearly all of it. A win and a loss together leave you with 90 cents on the dollar, and a long run of flips is mostly wins and losses in equal number. After a hundred flips the typical player has about 52 cents.","Both of these are true. The average is huge because a few players get absurdly lucky and drag it up. If you could be all the players at once, you should take the bet. But you only get to be one of them.","I think this explains more about life than it should.","Take startups. An investor with a hundred companies gets something close to the average. A founder gets one draw. So when an investor tells a founder to swing for it, the advice is honest, but it\u2019s about a game the founder isn\u2019t playing. Neither of them is wrong. They\u2019re answering different questions, and the word \u201Cexpected\u201D hides it.","Or take advice from people who won. They\u2019ll tell you to go all in, because they went all in. They\u2019re reporting accurately. You just aren\u2019t hearing from everyone else who did.","The strange part is that you don\u2019t need a better coin. If you bet a quarter of your money each time instead of all of it, the typical player comes out ahead, with about $186. Same coin, same odds. Only the size of the bet changed.","People put most of their effort into deciding what to bet on, and almost none into deciding how much. I suspect it should be closer to even. An ordinary bet you can survive is worth more than a great one you can\u2019t, because surviving is how you get to the next one.","None of this is an argument for being timid. Before a big decision, most people ask whether it\u2019s a good bet. Ask instead whether you get to play again if it goes wrong. When the answer is yes, you can be much bolder than most people are. When it\u2019s no, the average is somebody else\u2019s number."]},{id:"easy-to-check",title:"Easy to Check",date:"December 2026",teaser:"Machines don\u2019t learn the easy jobs first. They learn the ones where you can tell who won.",text:["When people argue about which jobs machines will take, they usually sort them by difficulty. Easy ones first, hard ones later. This has turned out to be a bad way to predict anything. Machines beat the best Go players in the world years before they could reliably load a dishwasher.","A better way to sort them is by how easy they are to check.","Go is hard to play well, but checking is free: somebody won. Code passes its tests or it doesn\u2019t. When checking is cheap you can try a million things and keep what works, and something that can try a million things will eventually beat someone who can try ten.","Now think of the opposite kind of question. Was that a good decision? Did that conversation help? Is this essay true? You might find out in ten years, or never. There\u2019s nothing to practise against.","If that\u2019s right, it changes what\u2019s worth being good at. For most of history the bottleneck was making things, so we admired people who could make them. When making gets cheap, the bottleneck moves to knowing whether the thing you made is any good. We used to call that taste, and treat it as a luxury. I think it\u2019s about to become the job.","There\u2019s some arithmetic behind this. Suppose an agent gets each step of a task right 95% of the time. That sounds dependable. But over twenty steps it finishes without a mistake only about a third of the time. The agent didn\u2019t get worse. The task got longer. What rescues it is a check along the way: something that notices step six went wrong before step seven gets built on top of it.","So one question to ask about any piece of work is where the checks are. If there aren\u2019t any, going faster doesn\u2019t help. You just arrive at the wrong place sooner.","It also suggests something to do. Look for the things in your field that everyone agrees matter and nobody knows how to measure. Then figure out how to measure one of them. It\u2019s unglamorous work, and it\u2019s usually what everything else was waiting for.","But be careful which one you pick. Whatever you can check is what you\u2019ll get more of, even when it isn\u2019t quite what you wanted."]}];var kr=(n,e)=>`<a class="more" href="${e}">${n}</a>`,Md=n=>ms.find(e=>e.id===n).text,ny=n=>n.map(([e,t])=>`<div><dt>${e}</dt><dd>${t.map(([i,s])=>s?`<a href="${s}">${i}</a>`:`<span>${i}</span>`).join("")}</dd></div>`).join(""),bd=n=>`<header class="intro"><p>${n.text}</p>${kr(...n.link)}</header>`,ql=([n,e,t])=>`<div class="claim"><h3>${n}</h3><p>${t?kr(e,t):e}</p></div>`,wd=(n,e,t)=>`<section class="scene${t?" on":""}" aria-label="${n.name}" style="--em:${n.em};--phone:${n.em2||n.em}"><h${e?2:1} class="huge">${n.id?`<a href="${en(n.id)}">${n.name}</a>`:n.name}</h${e?2:1}><div class="foot"><p>${n.text}</p><div class="acts">${n.acts.map(([i,s])=>kr(i,s)).join("")}</div></div></section>`,qh={constant(){let n=Gh.constant;return`${bd(n)}${ql(n.first)}<div data-film="orders"></div>${ql(n.second)}<div data-film="billing"></div><div class="reads"><h3>More from Constant Machines</h3>${n.more.map(([e,t,i])=>`<a href="${i}"><b>${e}</b><span>${t}</span></a>`).join("")}</div>`},pointone(){let n=Gh.pointone;return`${bd(n)}${ql(n.first)}<div data-film="day"></div>${ql(n.second)}<div data-film="split"></div><dl class="figures">${n.figures.map(([e,t])=>`<div><dt>${e}</dt><dd>${t}</dd></div>`).join("")}</dl><p class="source">${n.source}</p><figure class="quote"><blockquote>\u201C${n.quote}\u201D</blockquote><figcaption>${kr(...n.from)}</figcaption></figure>`},lab:()=>`<header class="intro"><p>${Md("lab")}</p></header>`,essays:()=>`<header class="intro"><p>${Md("essays")}</p></header><div id="list">${ti.map(n=>`<a href="${en(n.id)}"><b>${n.title}</b><span>${n.teaser}</span></a>`).join("")}</div>`,about:()=>`<div class="who"><img src="${en("")}app/img/krish.webp" width="1000" height="1250" alt="Krish Sharma" decoding="async"><div><p class="hello">${Wh.lead}</p><div class="text">${Wh.text.map(n=>`<p>${n}</p>`).join("")}</div></div></div><dl id="jobs" class="rows">${yd.map(([n,e,t])=>`<div><dt>${n}</dt><dd>${e}</dd><dd>${t}</dd></div>`).join("")}</dl><details id="more"><summary>Earlier companies, awards and projects</summary><dl id="past" class="rows">${ny(_d)}</dl></details><footer id="contact"><a class="mail" href="mailto:${Wl.mail}">${Wl.mail}</a><nav aria-label="Profiles">${Wl.links.map(([n,e])=>kr(n,e)).join("")}</nav></footer>`};function Sd(n){let e=ti[(ti.indexOf(n)+1)%ti.length];return`<p class="up">${kr("All essays",en("essays"))}</p><h1>${n.title}</h1><div class="read"><nav class="index" aria-label="Essays">${ti.map(t=>`<a href="${en(t.id)}"${t===n?' aria-current="page"':""}>${t.title}</a>`).join("")}</nav><div class="text"><p class="date">${n.date}</p>${n.text.map(t=>`<p>${t}</p>`).join("")}</div></div><a class="next" href="${en(e.id)}" aria-label="Next: ${e.title}"><b>${e.title}</b><span>${e.teaser}</span></a>`}var Xh={liquid:"Black",mercury:"Mercury",night:"Night"};function Ed(n,{reduced:e,touch:t,cards:i,look:s,start:r=0,onstep:a,onlook:o,upright:c,low:l,tools:f}){n.innerHTML=`<canvas id="sea" aria-hidden="true"></canvas>${i.map((j,fe)=>wd(j,fe)).join("")}<button class="down">Scroll</button>`,f.insertAdjacentHTML("beforeend",`<div class="mats" role="group" aria-label="Finish of the liquid">${Object.keys(Xh).map(j=>`<button data-mat="${j}" aria-label="${Xh[j]}" title="${Xh[j]}"></button>`).join("")}</div>`);let d=[...n.querySelectorAll(".scene")],u=[...f.querySelectorAll(".mats button")],p=n.querySelector(".down"),M=i.length-1,P=-1,x=null,h=!0,b=!1,A=1,S=1,R=0;function C(j){A=n.clientWidth,S=n.clientHeight;let fe=d[Math.max(0,P)].querySelector(".huge"),ve=fe.offsetTop+fe.offsetHeight*.93,Te=h?0:parseFloat(getComputedStyle(n).scrollMarginTop)||0;x?.frame(0,ve-Te,A,Math.max(120,S-ve),j),x?.view.room(Math.max(90,d[Math.max(0,P)].querySelector(".foot").offsetTop-14-ve))}let I=0,y=0,v=(j=0)=>{clearTimeout(I),x?.view.words(null),I=setTimeout(()=>x?.view.words(d[P].querySelector(".huge")),j)};function T(j){s=j;for(let fe of u)fe.setAttribute("aria-pressed",fe.dataset.mat===j);o(j),x?.view.tone(j)}function E(){if(x)return;let j=n.querySelector("canvas"),fe=Math.max(0,P),ve=new Image;ve.onload=()=>{x||fe!==Math.max(0,P)||(j.style.backgroundImage=`url("${ve.src}")`,j.classList.add("ready"),n.classList.add("still"))},ve.src=new URL(`still/${c()?"p":"w"}${fe}.webp`,import.meta.url).href}function g(){let j=n.querySelector("canvas"),fe=j.cloneNode();fe.classList.remove("ready"),x?.dispose(),j.replaceWith(fe);try{x=pd(fe,{reduced:e,look:s,start:Math.max(0,P)})}catch(Te){console.warn("No 3D graphics here, so the page is words only.",Te.message),x=null}if(n.classList.toggle("flat",!x),f.classList.toggle("flat",!x),!x)return s!=="liquid"&&T("liquid"),E();x.show(Math.max(0,P)),C(!0),x.visible(_),x.start(),v(300);let ve=()=>{x&&(x.state.ready?requestAnimationFrame(()=>requestAnimationFrame(()=>fe.classList.add("ready"))):setTimeout(ve,40))};ve()}function w(j,fe){if(j=Math.max(0,Math.min(M,j)),j===P)return!1;let ve=j<P;return P=j,n.dataset.at=j,n.classList.toggle("back",ve),n.classList.toggle("quick",!!fe),d.forEach((Te,ge)=>{Te.classList.toggle("on",ge===j),Te.classList.toggle("past",ge<j),Te.inert=ge!==j}),p.classList.toggle("on",!j),p.tabIndex=j?-1:0,x?x.show(j):b&&E(),C(),v(fe?60:900),a(j),!0}let m=j=>w(P+j),_=!0,L=0,D=0,N=0,F=0,O=j=>{if(!h||j.ctrlKey)return;j.preventDefault();let fe=performance.now(),ve=j.deltaMode===1?j.deltaY*32:j.deltaMode===2?j.deltaY*S:j.deltaY,Te=Math.abs(ve),ge=fe-D>140,je=Te>F*1.35+3,Ge=Te>=60&&Math.abs(Te-F)<.5;if(D=fe,F=Te,fe-N<620){L=0;return}if(ge&&(L=0),!ge&&!je&&!Ge&&!L||(L+=ve,Math.abs(L)<28))return;let Y=Math.sign(L);L=0,m(Y)&&(N=fe)},k=j=>x?.mouse(j.clientX/A*2-1,j.clientY/S*2-1,_),W=null,G=0,H=0,q=!1,$=()=>{clearTimeout(H),G=performance.now(),x?.drop(!0)},z=j=>{if(!G)return;let fe=j-(performance.now()-G);G=0,H=setTimeout(()=>{x?.drop(!1),x?.view.splash(0,0,.34,.035)},Math.max(0,fe))},X=j=>{q=!1;let fe=!!j.target.closest("a,button,p");!h||!j.isPrimary||j.pointerType==="mouse"&&(j.button||fe)||(W={id:j.pointerId,link:fe,x:j.clientX,y:j.clientY,done:!1,far:0},j.pointerType==="mouse"?$():fe||k(j))},Q=j=>{if(k(j),!W||j.pointerId!==W.id||j.pointerType==="mouse")return;let fe=j.clientX-W.x,ve=j.clientY-W.y;W.far=Math.max(W.far,Math.hypot(fe,ve)),!W.done&&Math.abs(ve)>36&&Math.abs(ve)>Math.abs(fe)*1.1&&(W.done=q=!0,x?.away(),m(ve<0?1:-1))},re=j=>{if(z(500),j.pointerType!=="mouse"&&x?.away(),!W)return;let fe=W;W=null,j.type==="pointerup"&&j.pointerType!=="mouse"&&fe.far<9&&!fe.link&&($(),z(700))},ne=()=>x?.away(),pe=j=>{if(!h||j.ctrlKey||j.metaKey||j.altKey)return;let fe=j.target.closest?.("a,button");if(j.key===" "&&fe)return;let ve={ArrowDown:1,ArrowRight:1,PageDown:1," ":j.shiftKey?-1:1,ArrowUp:-1,ArrowLeft:-1,PageUp:-1}[j.key];ve?(j.preventDefault(),m(ve)):j.key==="Home"?w(0):j.key==="End"&&w(M)};n.addEventListener("wheel",O,{passive:!1}),n.addEventListener("pointerdown",X),n.addEventListener("pointermove",Q),n.addEventListener("pointerup",re),n.addEventListener("pointercancel",re),n.addEventListener("pointerleave",ne),n.addEventListener("click",j=>{q&&(q=!1,j.preventDefault())},!0),addEventListener("keydown",pe),addEventListener("blur",()=>z(0)),p.addEventListener("click",()=>m(1)),p.textContent=t?"Swipe up":"Scroll";for(let j of u)j.addEventListener("click",()=>T(j.dataset.mat));let ye=0;new ResizeObserver(()=>{C(!0),n.clientWidth!==ye&&(ye=n.clientWidth,v(120))}).observe(n),document.fonts?.ready.then(()=>{C(!0),v(60)});let me=!1,de=()=>{!me||document.hidden||R>5||(me=!1,R++,g())};return n.addEventListener("webglcontextlost",()=>{me=!0,setTimeout(de,250)},!0),document.addEventListener("visibilitychange",()=>setTimeout(de,250)),w(r,!0),T(s),b=!0,g(),t||addEventListener("pointermove",j=>{h||k(j)},{passive:!0}),requestAnimationFrame(()=>n.classList.remove("quick")),{to:w,step:m,pour:T,get at(){return P},get look(){return s},set on(j){if(j!==h){if(h=j,n.inert=!j,j||x?.away(),e||!b)return C(!0),v(60);n.classList.add("shift"),clearTimeout(y),y=setTimeout(()=>n.classList.remove("shift"),1300),C(),v(1e3)}},get on(){return h},place:C,drain(j){x?.drain(j)},see(j){j!==_&&(_=j,x?.visible(j),j||x?.away())},peek:()=>({at:P,on:h,look:s,shown:_,...x?x.state:{flat:!0}})}}var Td="float soft(vec2 p, vec2 c, vec2 h, float r){ vec2 d=abs(p-c)-h; return 1.-smoothstep(-r,r,max(d.x,d.y)); }",Ad=`vec3 room(vec3 r, float inside){ float up=max(r.z,.02), az=atan(r.y,r.x); vec2 c=r.xy/up; vec3 l=vec3(.060,.062,.070)+vec3(.70,.71,.73)*pow(1.-clamp(r.z,0.,1.),2.6); l+=vec3(1.25,1.3,1.42)*pow(clamp(1.-length((c-vec2(-.35,1.02))*vec2(.62,1.05)),0.,1.),1.6); l+=vec3(7.6,7.5,7.3)*soft(c,vec2(-.95,.62),vec2(.40,.15),.03); l+=vec3(3.2,3.3,3.5)*soft(c,vec2(1.45,.35),vec2(.13,.95),.05);
        // Tall lights at the sides, which run up every spike as one thin line
        float low=smoothstep(-.35,-.05,r.z)*(1.-smoothstep(.45,.75,r.z)); l+=low*(vec3(9.,8.9,8.7)*smoothstep(.17,.11,abs(az+2.62))+vec3(5.,5.2,5.6)*smoothstep(.12,.07,abs(az+.42))); vec3 below=mix(vec3(.62,.61,.60),vec3(.035,.037,.042),inside); return mix(below+l*low*.6,l,smoothstep(-.10,.06,r.z)); }`;var iy=Uint16Array.from({length:257},(n,e)=>Kn.toHalfFloat(e/256)),sy=Uint16Array.from({length:1024},(n,e)=>Kn.toHalfFloat(e/1024/256)),Or=null,$l=0;function $h(){if(Or||$l>4)return Or;$l++;try{let n=document.createElement("canvas"),e=new ds({canvas:n,alpha:!0,antialias:!1});e.setPixelRatio(1),e.setClearColor(0,0),e.setScissorTest(!0);let t={T:{value:null},size:{value:new et},deep:{value:20},lo:{value:.2},hi:{value:.6},unit:{value:12},m:{value:new St(-1e4,0,1,0)},far:{value:10},t:{value:0},cell:{value:1}},i=new Rt({depthTest:!1,depthWrite:!1,blending:Ht,uniforms:t,vertexShader:"varying vec2 q; void main(){ q=vec2(uv.x,1.-uv.y); gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:`precision highp float; varying vec2 q; uniform sampler2D T; uniform vec2 size; uniform vec4 m; uniform float deep,lo,hi,unit,far,t,cell; ${Ws} ${Td} ${Ad}
      // The smooth surface through the grid, and how it slopes, in one go. Reading the exact cells matters: a graphics card's own
      // blending is a little coarse, and a reflection turns that into rows of dots
      vec3 surface(vec2 p){ ivec2 z=textureSize(T,0)-1; vec2 s=p/size*vec2(z+1), q=s-.5, f=fract(q), g=1.-f; ivec2 o=ivec2(floor(q)); vec4 X=vec4(g.x*g.x*g.x,4.-6.*f.x*f.x+3.*f.x*f.x*f.x,4.-6.*g.x*g.x+3.*g.x*g.x*g.x,f.x*f.x*f.x)/6., Y=vec4(g.y*g.y*g.y,4.-6.*f.y*f.y+3.*f.y*f.y*f.y,4.-6.*g.y*g.y+3.*g.y*g.y*g.y,f.y*f.y*f.y)/6., U=vec4(-g.x*g.x,3.*f.x*f.x-4.*f.x,4.*g.x-3.*g.x*g.x,f.x*f.x)*.5, V=vec4(-g.y*g.y,3.*f.y*f.y-4.*f.y,4.*g.y-3.*g.y*g.y,f.y*f.y)*.5; vec3 a=vec3(0.); for(int j=0;j<4;j++){ vec4 r; for(int i=0;i<4;i++){ vec2 c=texelFetch(T,clamp(o+ivec2(i-1,j-1),ivec2(0),z),0).rg; r[i]=c.x+c.y; } a+=vec3(dot(r,X)*Y[j],dot(r,U)*Y[j],dot(r,X)*V[j]); } return vec3(a.x,a.yz*vec2(z+1)/size); }
      // Around the magnet the rim breaks into spikes that point away from it
      float comb(vec2 p,float g){ if(m.w<.01) return 1.; vec2 d=p-m.xy; float r=length(d)/m.z, k=pow(.5+.5*cos(atan(d.y,d.x)*unit+t),1.6); return 1.+g*m.w*exp(-r*r*.55)*smoothstep(.25,.95,r)*(k*1.9-.42); }
      float field(vec2 p,float g){ vec2 v=cubic(T,p/size,0).rg; return (v.x+v.y)*comb(p,g); }
      vec3 gloss(vec2 p){ vec3 w=surface(p); float a=comb(p,.45); vec2 k=w.yz*a; if(m.w>.01) k+=w.x*vec2(comb(p+vec2(1.,0.),.45)-a,comb(p+vec2(0.,1.),.45)-a); float s=1.-clamp((w.x*a-lo)/(hi-lo),0.,1.), up=deep*1.3*1.2*s*pow(max(1.-s*s,.03),-.4)/(hi-lo); vec3 n=normalize(vec3(-k.x*up,k.y*up,1.)), r=vec3(2.*n.z*n.x,2.*n.z*n.y,2.*n.z*n.z-1.); float f=.05+.34*pow(1.-n.z,5.); vec3 c=vec3(.005)+room(r,.8)*f*1.9; return c*(2.51*c+.03)/(c*(2.43*c+.59)+.14); }
      float shade(vec2 p){ return smoothstep(lo*.7,hi,textureLod(T,p/size,0.).r); }
      void main(){ vec2 p=q*size; float w=field(p,1.), a=clamp((w-lo)/max(fwidth(w)*1.2,1e-4)+.5,0.,1.), s=0.; for(int i=1;i<=6;i++){ float k=float(i)/6.; s+=shade(p-vec2(.62,.86)*far*k+vec2(.5-mod(float(i),2.))*far*.22)*(1.-k*.55); } s*=.115; vec3 c=vec3(0.);
        // Four looks at every pixel. A fold in the liquid is thinner than one, and would come out as dots
        if(a>0.){ c=(gloss(p+vec2(.375,.125))+gloss(p+vec2(-.125,.375))+gloss(p+vec2(-.375,-.125))+gloss(p+vec2(.125,-.375)))*.25; c=pow(clamp(c,0.,1.),vec3(1./2.2)); }
        gl_FragColor=vec4(c*a+vec3(.05,.05,.07)*s*(1.-a),a+s*(1.-a)); }`}),s=new Wt,r=new ft(new Zt(2,2),i);r.frustumCulled=!1,s.add(r),Or={canvas:n,r:e,u:t,scene:s,cam:new Qn,w:0,h:0,n:0},n.addEventListener("webglcontextlost",a=>{a.preventDefault(),Or=null})}catch{$l=9,Or=null}return Or}var Xl=0;function Cd(){let n=$h();if(!n||Xl>1)return!0;if(!Xl){Xl=1;let e=()=>{Xl=2};n.r.compileAsync(n.scene,n.cam).then(e,e),setTimeout(e,4e3)}return!1}var Rd=new WeakMap;function gs(n,e){if(matchMedia("(prefers-reduced-motion: reduce)").matches)return!0;let t=Rd.get(e[0][0]);if(t)return t.done;let i={done:!1},s=()=>{i.done=!0};return Rd.set(e[0][0],i),Promise.all(e.map(([r,a])=>(n.r.setRenderTarget(a),n.r.compileAsync(r,n.cam)))).then(s,s),n.r.setRenderTarget(null),!1}function ni(n,e){let t=new Uint16Array(n*e*2),i=new jn(t,n,e,Ri,Ct);i.minFilter=i.magFilter=xt;let s=new Float32Array(n*e),r=null;return{v:s,nx:n,ny:e,paint(a,o,c,l,f,d,{deep:u=20,lo:p=.2,hi:M=.6,unit:P=14,magnet:x=null,far:h=10,t:b=0}={}){let A=$h(),S=Math.round(l*d),R=Math.round(f*d);if(!S||!R)return;if(!A){r||=Object.assign(document.createElement("canvas"),{width:n,height:e});let I=r.getContext("2d"),y=I.createImageData(n,e);for(let v=0;v<s.length;v++)y.data[v*4+3]=255*Math.max(0,Math.min(1,(s[v]-p)/(M-p)*2));I.putImageData(y,0,0),a.drawImage(r,o,c,l,f);return}for(let I=0;I<s.length;I++){let y=s[I]<=0?0:s[I]>=1?255.999:s[I]*256,v=y|0;t[I*2]=iy[v],t[I*2+1]=sy[(y-v)*1024|0]}i.needsUpdate=!0,(S+2>A.w||R+2>A.h)&&(A.w=Math.max(A.w,S+2),A.h=Math.max(A.h,R+2),A.r.setSize(A.w,A.h,!1));let C=A.u;C.T.value=i,C.size.value.set(S,R),C.deep.value=u*d,C.lo.value=p,C.hi.value=M,C.unit.value=P,C.far.value=h*d,C.t.value=b,C.cell.value=S/n,x?C.m.value.set((x[0]-o)*d,(x[1]-c)*d,x[2]*d,x[3]):C.m.value.set(-1e4,0,1,0),A.r.setViewport(0,0,S,R),A.r.setScissor(0,0,S+2,R+2),A.r.clear(),A.r.render(A.scene,A.cam),++A.n>600&&($l=0),a.drawImage(A.canvas,0,A.h-R,S,R,o,c,l,f)},dispose(){i.dispose()}}}function Ii(n,e){let t=$h();return t?((n+2>t.w||e+2>t.h)&&(t.w=Math.max(t.w,n+2),t.h=Math.max(t.h,e+2),t.r.setSize(t.w,t.h,!1)),t):null}function Li(n,e,t,i,s,r,a,o,c){n.r.setRenderTarget(null),n.r.setViewport(0,0,i,s),n.r.setScissor(0,0,i+2,s+2),n.r.clear(),n.r.render(e,n.cam),t.drawImage(n.canvas,0,n.h-s,i,s,r,a,o,c)}var Mt="#0b0c0d",Ft="#0b0c0d",$i="#6a6e72";var le=(n,e=0,t=1)=>n<e?e:n>t?t:n,it=(n,e,t)=>n+(e-n)*t,tn=(n,e,t)=>(t=le((t-n)/(e-n)),t*t*(3-2*t)),It=n=>()=>{n=n+1831565813|0;let e=Math.imul(n^n>>>15,1|n);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296},yn=n=>Math.sqrt(-2*Math.log(n()||1e-9))*Math.cos(6.2831853*n()),ry=n=>Math.pow(le(n*(2.51*n+.03)/(n*(2.43*n+.59)+.14)),.45454545454545453)*255,Pd=(n,e,t,i,s,r,a)=>1-tn(-a,a,Math.max(Math.abs(n-t)-s,Math.abs(e-i)-r)),Br=n=>n,Id=n=>n<.8?.46*n/.8:.46+.54*Math.pow((n-.8)/.2,1.7),Yh=n=>n<.74?.05*n:.037+.963*Math.pow((n-.74)/.26,1.5),ay={black:[[.005,.005,.006],1.9,[1,1,1],0,Br,1,0],steel:[[.02,.02,.022],1,[.8,.805,.815],1,Br,1,0],pearl:[[1.23,1.21,1.18],.9,[1,1,1],0,Br,1,.7],stone:[[.1,.103,.108],1.3,[1,1,1],0,Br,1.4,0],lamp:[[2.3,2.3,2.3],.6,[1,1,1],0,Br,1,0,1],slate:[[.0075,.0078,.0085],1.35,[1,1,1],0,Id,7,0],shell:[[1.33,1.31,1.28],.6,[1,1,1],0,Id,4,1],chalk:[[1.3,1.29,1.27],.6,[1,1,1],0,Yh,2,.6],disc:[[.006,.006,.007],1.9,[1,1,1],0,Yh,2,0],plate:[[.02,.02,.022],1,[.8,.805,.815],1,Yh,1,0]},Xi={},Ld=[.75,.5,.36];function oy(n,e){let t=e>250?512:e>120?256:e>60?128:64,i=n+t;if(Xi[i])return Xi[i];let s=document.createElement("canvas");s.width=s.height=t;let r=s.getContext("2d"),a=r.createImageData(t,t),o=a.data,[c,l,f,d,u,p,M,P]=ay[n];for(let x=0;x<t;x++)for(let h=0;h<t;h++){let b=(h+.5)/t*2-1,A=1-(x+.5)/t*2,S=Math.hypot(b,A),R=le((1-S)*t/2);if(!R)continue;let C=u(Math.min(S,1))/(S||1),I=b*C,y=A*C,v=Math.sqrt(Math.max(0,1-I*I-y*y)),T=u===Br?0:.16,E=2*v*I+b*T,g=2*v*y+A*T,w=2*v*v-1,m=Math.max(w,.02),_=E/m,L=g/m,D=.055+.945*Math.pow(1-v,5),N=tn(-.35,.35,w),F=.05+.1*tn(.88,1,S),O=.05+.16*Math.pow(1-le(w),2.6)+1.3*Math.pow(le(1-Math.hypot((_+.35)*.62,(L-1.02)*1.05)),1.6)+7.6*Pd(_,L,-.95,.62,.4,.15,.03*p)/Math.sqrt(p)+3.2*Pd(_,L,1.45,.35,.13,.95,.05*p)/Math.sqrt(p);if(O=it(F,O,N),d){let H=-.55*I+.75*y;O=it(.1,.8,tn(-.62,.5,H))+.34*tn(.8,.98,S)*tn(.25,-.7,H),O+=2.6*tn(.3,0,Math.hypot(I+.34,(y-.42)*1.25)),O*=it(1,.55,tn(.92,1,S)*tn(-.2,.6,H))}let k=(-.5*I+.6*y+.9*v)/1.19,W=(x*t+h)*4,G=M?1-.045*M*(.5+.5*Math.sin(A*34+Math.sin(b*3+A*2)*2.2))*tn(1,.5,S):1;for(let H=0;H<3;H++)o[W+H]=ry(c[H]*G*(P?.55+1.5*v*v:M?.16+.98*le((k+Ld[H]*M)/(1+Ld[H]*M)):.42+.66*Math.max(0,k))+O*(d?.92:D*l)*f[H]);o[W+3]=R*255}return r.putImageData(a,0,0),Xi[i]=s}function ly(){if(Xi.shade)return Xi.shade;let n=document.createElement("canvas");n.width=n.height=128;let e=n.getContext("2d"),t=e.createRadialGradient(64,64,0,64,64,64);for(let[i,s]of[[0,.42],[.35,.3],[.6,.13],[.8,.035],[1,0]])t.addColorStop(i,`rgba(12,13,18,${s})`);return e.fillStyle=t,e.fillRect(0,0,128,128),Xi.shade=n}function Nt(n,e,t,i,s,r=0){let a=s*(1.75+r*.5),o=s*(.42+r);n.drawImage(ly(),t+o*.75-a,i+o-a,a*2,a*2),Kt(n,e,t,i,s)}var Kt=(n,e,t,i,s)=>n.drawImage(oy(e,s*2*Math.abs(n.getTransform().a)),t-s,i-s,s*2,s*2);function Dd(n,e,t,i){if(!Xi.spill){let r=document.createElement("canvas"),a=It(9);r.width=r.height=256;let o=r.getContext("2d"),c=o.createImageData(256,256);for(let l=0;l<256*256;l++){let f=Math.hypot(l%256+.5-128,(l/256|0)+.5-128)/128,d=f<1?.62*(1/(1+42*f*f)-1/43)*(1-f*f):0;c.data[l*4]=c.data[l*4+1]=c.data[l*4+2]=255,c.data[l*4+3]=d*255+(d?a()*1.6-.3:0)}o.putImageData(c,0,0),Xi.spill=r}n.drawImage(Xi.spill,e-i,t-i,i*2,i*2)}function xs(n,e,t,i,s,r,a=Mt){n.lineCap="round",n.strokeStyle=a,n.lineWidth=r,n.beginPath(),n.moveTo(e,t),n.lineTo(i,s),n.stroke(),n.strokeStyle="rgba(255,255,255,.34)",n.lineWidth=r*.16;let o=r*.2;n.beginPath(),n.moveTo(e-o,t-o),n.lineTo(i-o,s-o),n.stroke()}function yi(n,e,t,i){if(!(e.length<2)){n.strokeStyle=t,n.lineWidth=i,n.lineJoin=n.lineCap="round",n.beginPath(),n.moveTo(e[0][0],e[0][1]);for(let s=1;s<e.length;s++)n.lineTo(e[s][0],e[s][1]);n.stroke()}}var Qt=(n,e,t,i,s,r=$i,a="left")=>{n.font=`400 ${s}px "Inter Tight",system-ui,sans-serif`,n.fillStyle=r,n.textAlign=a,n.textBaseline="alphabetic",n.fillText(e,t,i)};var Xs=13;function Fd(n){let e=1,t=1,i=1,s=5,r=3,a=60,o=0,c=0,l=[],f=null,d=null,u=[],p=null,M=0,P=0,x=0,h=0,b=[],A=[0,0],S=n.preview?4:2,R=0,C=0,I=!1;function y(){let g=e>=t*.92,[w,m]=n.preview?[4,4]:[[4,3],[6,4],[7,4],[8,5],[9,6]][Math.min(M,4)];[s,r]=g?[w,m]:[m,w];let _=It(S+M*31),L=new Set,D=new Set([0]),N=[0],F={0:-1},O=(k,W)=>W*s+k;for(;N.length;){let k=N[N.length-1],W=k%s,G=k/s|0,H=[[1,0],[-1,0],[0,1],[0,-1]].map(([X,Q])=>[W+X,G+Q]).filter(([X,Q])=>X>=0&&Q>=0&&X<s&&Q<r&&!D.has(O(X,Q)));if(!H.length){N.pop();continue}let[q,$]=H[_()*H.length|0],z=O(q,$);D.add(z),F[z]=k,L.add(Math.min(k,z)+":"+Math.max(k,z)),N.push(z)}b=[];for(let k=s*r-1;k>=0;k=F[k])b.unshift([k%s+.5,(k/s|0)+.5]);l=[[0,0,s,0],[0,r,s,r],[0,0,0,r],[s,0,s,r]];for(let k=0;k<r;k++)for(let W=0;W<s;W++)W<s-1&&!L.has(O(W,k)+":"+O(W+1,k))&&l.push([W+1,k,W+1,k+1]),k<r-1&&!L.has(O(W,k)+":"+O(W,k+1))&&l.push([W,k+1,W+1,k+1]);u=Array.from({length:21},(k,W)=>{let G=W*2.4,H=.075*Math.sqrt(W);return{x:.5+Math.cos(G)*H,y:.5+Math.sin(G)*H,vx:0,vy:0}}),d?.dispose(),d=ni(s*Xs,r*Xs),p=null,h=0,R=0,C=0,v()}function v(){let g=n.preview,w=g?0:t>e?130:66,m=g?0:56;a=Math.min((e-(g?0:24)*2)/(s+(g?.55:.2)),(t-w-m)/(r+(g?.55:.2)),190),o=(e-a*s)/2,c=w+(t-w-m-a*r)/2,f=document.createElement("canvas"),f.width=e*i,f.height=t*i;let L=f.getContext("2d");L.setTransform(i*a,0,0,i*a,o*i,c*i),L.lineCap="round",L.lineWidth=.13;for(let[D,N,F,O]of[["rgba(12,13,18,.26)",.16,.06,.085],["rgba(12,13,18,.16)",.03,.012,.018]]){L.shadowColor=D,L.shadowBlur=N*a*i,L.shadowOffsetX=F*a*i,L.shadowOffsetY=O*a*i,L.strokeStyle="#fdfdfc",L.beginPath();for(let[k,W,G,H]of l)L.moveTo(k,W),L.lineTo(G,H);L.stroke()}}function T(g){let m=g/3;for(let _=0;_<3;_++){for(let L of u){let D=0,N=0;if(p){let F=p[0]-L.x,O=p[1]-L.y,k=Math.hypot(F,O)||1e-6,W=15/(1+(k/.75)**2)*Math.min(1,k/.16);D=F/k*W,N=O/k*W}for(let F of u){if(L===F)continue;let O=F.x-L.x,k=F.y-L.y,W=Math.hypot(O,k)||1e-6;if(W<.42){let G=W<.135?-(.135-W)*330:(1-(W-.135)/.285)*2.7;D+=O/W*G,N+=k/W*G}}L.vx=(L.vx+D*m)*Math.exp(-6.5*m),L.vy=(L.vy+N*m)*Math.exp(-6.5*m)}for(let L of u){L.x+=L.vx*m,L.y+=L.vy*m;for(let[D,N,F,O]of l){let k=F-D,W=O-N,G=le(((L.x-D)*k+(L.y-N)*W)/(k*k+W*W)),H=L.x-D-k*G,q=L.y-N-W*G,$=Math.hypot(H,q)||1e-6,z=.165;if($<z){L.x+=H/$*(z-$),L.y+=q/$*(z-$);let X=(L.vx*H+L.vy*q)/$;X<0&&(L.vx-=X*H/$,L.vy-=X*q/$)}}L.x=le(L.x,.16,s-.16),L.y=le(L.y,.16,r-.16)}}}let E=()=>{let g=0,w=0;for(let m of u)g+=m.x,w+=m.y;return[g/u.length,w/u.length]};return{size(g,w,m){let _=!l.length||g>=w*.92!=e>=t*.92;e=g,t=w,i=m,_?y():v()},step(g){if(x+=g,n.preview){let[w,m]=E();C<b.length-1&&Math.hypot(b[C][0]-w,b[C][1]-m)<.36&&C++;let _=b[C];p||=[w,m];let L=Math.hypot(_[0]-p[0],_[1]-p[1])||1;p[0]+=(_[0]-p[0])/L*Math.min(L,g*1.25),p[1]+=(_[1]-p[1])/L*Math.min(L,g*1.25)}else(A[0]||A[1])&&(p||=E(),p[0]=le(p[0]+A[0]*g*2.6,0,s),p[1]=le(p[1]+A[1]*g*2.6,0,r),I=!0);R+=((p?1:0)-R)*(1-Math.exp(-7*g)),h?(h+=g,p=[s-.5,r-.5],n.preview&&h>1.8&&(M=(M+1)%5,y())):I&&(P+=g),T(g),!h&&u.filter(w=>Math.hypot(w.x-s+.5,w.y-r+.5)<.42).length>=u.length-1&&(h=.001,n.preview||(I=!1,n.tell?.(`${P.toFixed(1)} seconds. Tap for ${M<4?"a bigger maze":"another maze"}`,1e5)))},draw(g){let w=o+(s-.5)*a,m=c+(r-.5)*a;g.strokeStyle=Ft,g.lineWidth=a*.045,g.beginPath(),g.arc(w,m,a*(.3+.012*Math.sin(x*3)),0,7),g.stroke();let _=d.v,L=d.nx,D=d.ny;_.fill(0);let N=.105,F=Math.ceil(N*3*Xs);for(let k of u){let W=k.x*Xs-.5,G=k.y*Xs-.5,H=Math.round(W),q=Math.round(G);for(let $=Math.max(0,q-F);$<=Math.min(D-1,q+F);$++)for(let z=Math.max(0,H-F);z<=Math.min(L-1,H+F);z++){let X=((z-W)**2+($-G)**2)/(Xs*Xs);_[$*L+z]+=Math.exp(-X/(N*N))}}for(let k=0;k<_.length;k++)_[k]&&(_[k]=_[k]/(_[k]+1.7));let O=p&&[o+p[0]*a,c+p[1]*a,a*.36,R];d.paint(g,o,c,a*s,a*r,i,{deep:a*.27,lo:.3,hi:.86,unit:13,magnet:O,far:a*.1,t:x*.5}),g.drawImage(f,0,0,e,t),O&&!h&&!n.preview&&(g.strokeStyle="rgba(11,12,13,.45)",g.lineWidth=1.2,g.beginPath(),g.arc(O[0],O[1],15,0,7),g.stroke())},down(g,w){if(h){h>.5&&(M++,M>4&&(S+=7),P=0,y(),n.tell?.("",0));return}I=!0,p=[(g-o)/a,(w-c)/a]},move(g,w){h||(p=[(g-o)/a,(w-c)/a],Math.hypot(p[0]-.5,p[1]-.5)<1.2&&(I=!0))},up(){n.touch&&!h&&(p=null)},out(){h||(p=null)},key(g,w){let m={ArrowLeft:[0,-1],ArrowRight:[0,1],ArrowUp:[1,-1],ArrowDown:[1,1]}[g];m&&(A[m[0]]=w?m[1]:0),w&&h&&(g==="Enter"||g===" ")&&this.down(0,0)},read:()=>[P.toFixed(1),"seconds"],restart(){P=0,I=!1,y()},dispose(){d?.dispose()},peek:()=>({level:M,won:h,t:P,at:E().map(g=>+g.toFixed(2)),C:s,R:r,route:b}),lead(g,w){p=[g,w],I=!0}}}var zr=1/90,Zh=8.6;function Nd(n){let e=1,t=1,i=1,s=10,r=10,a=1,o=0,c=n.preview?11:3,l=[],f=[0,0],d=[0,0],u=null,p=[],M=null,P=null,x=0,h=0,b=null,A=0,S=0,R=[0,5];function C(m,_,L){let D=f[0],N=f[1],F=L?[[D,N]]:null;for(let O=0;O<640;O++){[D,N,m,_]=I(D,N,m,_),L&&O%3===0&&F.push([D,N]);let k=y(D,N);if(k)return L&&F.push([D,N]),{hit:k===1,t:O*zr,path:F}}return{hit:!1,t:9,path:F}}function I(m,_,L,D){let N=0,F=0;for(let O of l){let k=O.x-m,W=O.y-_,G=k*k+W*W,H=O.m/(G*Math.sqrt(G));N+=k*H,F+=W*H}return L+=N*zr,D+=F*zr,[m+L*zr,_+D*zr,L,D]}function y(m,_){if((m-d[0])**2+(_-d[1])**2<.2)return 1;for(let L of l)if((m-L.x)**2+(_-L.y)**2<(L.r+.08)**2)return 2;return m<-5||_<-5||m>s+5||_>r+5?3:0}function v(){let m=s>=r,_=Math.min(4,1+(o+1>>1));for(let L=0;L<60;L++){let D=It(c++),N=n.preview?.5:.24+D()*.5,F=.22+D()*.5;f=m?[s*.13,r*N]:[s*N,r*.8],d=m?[s*.87,r*F]:[s*F,r*.24],l=[];for(let k=0;k<_*12&&l.length<_;k++){let W=l.length?.22+D()*.6:.42+D()*.16,G=l.length?(D()-.5)*6:(D()-.5)*.7,H=d[0]-f[0],q=d[1]-f[1],$=Math.hypot(H,q),z=.55+D()*.62,X=f[0]+H*W-q/$*G,Q=f[1]+q*W+H/$*G;X<z+.4||Q<z+.9||X>s-z-.4||Q>r-z-.9||l.some(re=>Math.hypot(re.x-X,re.y-Q)<re.r+z+.7)||Math.hypot(X-f[0],Q-f[1])<z+1.1||Math.hypot(X-d[0],Q-d[1])<z+.9||l.push({x:X,y:Q,r:z,m:z*z*17})}if(l.length<_)continue;let O=0;u=null;for(let k=4.4;k<Zh;k+=.95)for(let W=0;W<90;W++){let G=W/90*6.2831853,H=C(Math.cos(G)*k,Math.sin(G)*k);H.hit&&(O++,(!u||H.t>u.t)&&(u={t:H.t,q:G,s:k}))}if(O>2&&O<30&&u.t>1.4)break}u||={q:0,s:6},R=[Math.atan2(d[1]-f[1],d[0]-f[0]),6],p=[],M=null,h=0,A=n.preview?.7:0,b=null,n.preview&&T()}function T(){let m=document.createElement("canvas");m.width=e*a,m.height=t*a;let _=m.getContext("2d");_.scale(a*i,a*i);let L=[];for(let D=0;D<150;D++){let N=u.q+D/150*6.2831853,F=C(Math.cos(N)*u.s,Math.sin(N)*u.s,!0);F.hit?L.push(F.path):yi(_,F.path,"rgba(11,12,13,.15)",.9/i)}for(let D of L)yi(_,D,Ft,1.4/i);b=m}function E(m,_){M={x:f[0],y:f[1],vx:m,vy:_,path:[[...f]],n:0},x++}let g=()=>{o++,x=0,v(),n.tell?.("Drag back and let go",3500)},w=()=>{let m=P[0]-P[2],_=P[1]-P[3],L=Math.hypot(m,_)||1e-6,D=Math.min(Zh,L*3.1);return[m/L*D,_/L*D,L]};return{size(m,_,L){let D=!l.length||Math.abs(m/_-e/t)>.02;e=m,t=_,a=L,i=Math.min(e,t)/(n.preview?8.4:e>700?10:8.4),s=e/i,r=t/i,D?v():b&&T()},step(m){if(S+=m,h){h+=m,n.preview&&h>2.2&&(o=(o+1)%6,v());return}if(n.preview&&!M&&(A-=m)<0&&E(Math.cos(u.q)*u.s,Math.sin(u.q)*u.s),!!M)for(let _=0;_<Math.round(m/zr*1.15)+1;_++){[M.x,M.y,M.vx,M.vy]=I(M.x,M.y,M.vx,M.vy),M.n++%3===0&&M.path.push([M.x,M.y]);let L=y(M.x,M.y);if(L||M.n>1500){M.path.push([M.x,M.y]),p.push(M.path),p.length>14&&p.shift(),L===1?(h=.001,n.preview||(T(),n.tell?.(`${x===1?"First shot":x+" shots"}. Tap for the next one`,9e3))):n.preview&&(A=.8),M=null;break}}},draw(m){b&&(m.globalAlpha=n.preview?1:le(h*1.6),m.drawImage(b,0,0,e,t),m.globalAlpha=1),m.save(),m.scale(i,i);let _=1.2/i;p.forEach((D,N)=>yi(m,D,h&&N===p.length-1?Ft:`rgba(11,12,13,${n.preview?0:.1+.22*(N+1)/p.length})`,h&&N===p.length-1?2.2/i:_)),M&&yi(m,M.path,Mt,1.6/i);for(let D of l)Nt(m,"black",D.x,D.y,D.r);let L=.4+.05*Math.sin(S*3);if(m.strokeStyle=Ft,m.lineWidth=_,m.beginPath(),m.arc(d[0],d[1],L,0,7),m.stroke(),Nt(m,"steel",d[0],d[1],.2),P){let[D,N,F]=w(),O=f[0],k=f[1],W=D,G=N;m.fillStyle=Mt;for(let q=0;q<80;q++)[O,k,W,G]=I(O,k,W,G),q%6===5&&(m.globalAlpha=1-q/90,m.beginPath(),m.arc(O,k,.045,0,7),m.fill());m.globalAlpha=1;let H=Math.min(1,2.8/F);yi(m,[f,[f[0]-(P[0]-P[2])*H,f[1]-(P[1]-P[3])*H]],Mt,1.4/i),Nt(m,"steel",f[0]-(P[0]-P[2])*H,f[1]-(P[1]-P[3])*H,.17)}else M||Nt(m,"steel",f[0],f[1],.17);m.strokeStyle="rgba(11,12,13,.35)",m.lineWidth=_,m.beginPath(),m.arc(f[0],f[1],.32,0,7),m.stroke(),M&&Kt(m,"steel",M.x,M.y,.17),m.restore()},down(m,_){if(h)return g();M||(P=[m/i,_/i,m/i,_/i])},move(m,_){P&&(P[2]=m/i,P[3]=_/i)},up(){if(!P)return;let[m,_,L]=w();P=null,L>.3&&E(m,_)},key(m,_){if(_){if(h){(m==="Enter"||m===" ")&&g();return}if(!M){if(m==="Enter"||m===" ")return P=null,E(Math.cos(R[0])*R[1],Math.sin(R[0])*R[1]);if(m==="ArrowLeft"&&(R[0]-=.05),m==="ArrowRight"&&(R[0]+=.05),m==="ArrowUp"&&(R[1]=Math.min(Zh,R[1]+.2)),m==="ArrowDown"&&(R[1]=Math.max(2,R[1]-.2)),m.startsWith("Arrow")){let L=R[1]/3.1;P=[Math.cos(R[0])*L,Math.sin(R[0])*L,0,0]}}}},read:()=>[x,x===1?"shot":"shots"],restart(){o=0,x=0,c=3+Math.floor(S*7),v()},peek:()=>({level:o,shots:x,won:h,best:u,planets:l.length}),win(){E(Math.cos(u.q)*u.s,Math.sin(u.q)*u.s)}}}var si=7,ri=6,ii=(n,e)=>n*ri+e;function Ud(n,e,t){let i=n[ii(e,t)];for(let[s,r]of[[1,0],[0,1],[1,1],[1,-1]]){let a=1,o=[[e,t]];for(let c of[1,-1])for(let l=1;l<4;l++){let f=e+s*l*c,d=t+r*l*c;if(f<0||d<0||f>=si||d>=ri||n[ii(f,d)]!==i)break;a++,o.push([f,d])}if(a>3)return o}return null}function cy(n,e,t=Math.random){let i={n:0,w:0,kids:null,c:-1},s=new Int8Array(42),r=new Int8Array(si),a=0,o=d=>{d.kids=[];for(let u=0;u<si;u++)r[u]<ri&&d.kids.push({n:0,w:0,kids:null,c:u,over:0})};function c(){s.set(n);for(let x=0;x<si;x++){let h=0;for(;h<ri&&s[ii(x,h)];)h++;r[x]=h}let d=i,u=e,p=0,M=[i];for(;d.kids||o(d),!!d.kids.length;){let x=null,h=-1e9,b=Math.log(d.n+1);for(let A of d.kids){let S=A.n?A.w/A.n+1.15*Math.sqrt(b/A.n):1e3+t();S>h&&(h=S,x=A)}if(s[ii(x.c,r[x.c])]=u,r[x.c]++,M.push(x),x.over||x.n===0&&Ud(s,x.c,r[x.c]-1)){x.over=1,p=u;break}if(u=-u,x.n===0){p=l(u);break}d=x}let P=e;for(let x=0;x<M.length;x++){let h=M[x];h.n++,x&&(h.w+=p===P?1:p?0:.5,P=-P)}a++}function l(d){for(;;){let u=0;for(let x=0;x<si;x++)r[x]<ri&&u++;if(!u)return 0;let p=t()*u|0,M=0;for(;!(r[M]<ri&&p--===0);M++);s[ii(M,r[M])]=d;let P=r[M]++;if(f(M,P,d))return d;d=-d}}function f(d,u,p){if(u>2&&s[ii(d,u-1)]===p&&s[ii(d,u-2)]===p&&s[ii(d,u-3)]===p)return!0;for(let M=-1;M<2;M++){let P=1;for(let x=d+1,h=u+M;x<si&&h>=0&&h<ri&&s[ii(x,h)]===p;x++,h+=M)P++;for(let x=d-1,h=u-M;x>=0&&h>=0&&h<ri&&s[ii(x,h)]===p;x--,h-=M)P++;if(P>3)return!0}return!1}return{run(d){for(let u=0;u<d;u++)c()},get count(){return a},share(){let d=new Float32Array(si);for(let u of i.kids||[])d[u.c]=u.n/(i.n||1);return d},get move(){let d=null;for(let u of i.kids||[])(!d||u.n>d.n)&&(d=u);return d}}}function kd(n){let e=[500,1500,5e3,14e3,4e4],t=1,i=1,s=40,r=0,a=0,o,c,l,f,d,u,p=3,M=new Float32Array(si),P=new Float32Array(si),x=.5,h=0,b=0,A=0,S=0,R=!1,C=It(n.preview?21:Date.now()&65535),I=()=>{o=new Int8Array(42),c=[],l=1,f=null,u=null,P.fill(0),x=.5,A=0,h=n.preview?.5:0};I();let y=T=>{let E=0;for(;E<ri&&o[ii(T,E)];)E++;return E<ri?E:-1};function v(T,E){let g=y(T);if(g<0)return!1;o[ii(T,g)]=E,c.push({c:T,r:g,who:E,y:-1.1,v:0});let w=Ud(o,T,g);return w?u={who:E,L:w,t:0}:c.length===42&&(u={who:0,L:[],t:0}),l=-E,h=0,u&&!n.preview&&(u.who===1&&(S=Math.min(S+1,e.length-1)),n.tell?.(u.who===1?"You win. It looks further ahead next time. Tap to play again":u.who?"The computer wins. Tap to play again":"A draw. Tap to play again",9e3)),!0}return{size(T,E){t=T,i=E;let g=n.preview;s=Math.min(t/(g?8.6:8.2),i/(g?8.9:t>i?i<500?10.8:9.8:12)),r=t/2-s*3,a=g?i/2+s*2.75:i/2+s*(t>i?i<500?2.5:2.7:2.9)},step(T){b+=T;for(let _ of c){let L=ri-1-_.r;(_.y<L||_.v)&&(_.v+=46*T,_.y+=_.v*T,_.y>L&&(_.y=L,_.v=_.v>5?-_.v*.28:0))}for(let _=0;_<si;_++)M[_]+=(P[_]-M[_])*(1-Math.exp(-9*T));if(u){u.t+=T,n.preview&&u.t>2.6&&I();return}if(!(n.preview||l===-1))return;h+=T,f||=cy(o,l,C);let g=n.preview?900:e[S],w=performance.now();for(;f.count<g*le(h/.9)&&performance.now()-w<(n.preview?1.5:9);)f.run(25);P.set(f.share()),A=f.count;let m=f.move;if(m&&l===-1&&(x=m.w/m.n),h>(n.preview?1.15:1.05)&&f.count>=g){let _=m.c;f=null,v(_,l)}},draw(T){let E=_=>a-(ri-1-_)*s,g=_=>r+_*s,w=s*.43;T.lineCap="round";for(let _=0;_<si;_++){let L=!n.preview&&!u&&l===1&&_===p;T.strokeStyle=L?"rgba(11,12,13,.75)":"rgba(11,12,13,.26)",T.lineWidth=Math.max(1,s*.022),T.beginPath(),T.moveTo(g(_),E(0)-s*.62),T.lineTo(g(_),a+s*.62),T.stroke()}T.strokeStyle=Mt,T.lineWidth=Math.max(1,s*.03),T.beginPath(),T.moveTo(r-s*.5,a+s*.62),T.lineTo(r+s*6.5,a+s*.62),T.stroke(),!n.preview&&!u&&l===1&&y(p)>=0&&(T.globalAlpha=.38,Kt(T,"steel",g(p),E(0)-s*1.02,w),T.globalAlpha=1);for(let _ of c)u?.who&&u.t>.45&&!u.L.some(([L,D])=>L===_.c&&D===_.r)&&(T.globalAlpha=.22),Nt(T,_.who===1?"steel":"black",g(_.c),E(_.y),w),T.globalAlpha=1;let m=a+s*.62+s*.16;for(let _=0;_<si;_++){let L=M[_];T.fillStyle=L>.02&&L===Math.max(...M)?Mt:"rgba(11,12,13,.28)",T.fillRect(g(_)-s*.2,m,s*.4,Math.max(1,L*s*(n.preview?.9:i<500?.5:.85)))}},down(T){if(R=!u,u){u.t>.5&&(I(),n.tell?.("",0));return}p=le(Math.round((T-r)/s),0,6)},move(T){p=le(Math.round((T-r)/s),0,6)},up(){R&&!u&&l===1&&v(p,1),R=!1},key(T,E){E&&(T==="ArrowLeft"&&(p=Math.max(0,p-1)),T==="ArrowRight"&&(p=Math.min(6,p+1)),(T==="Enter"||T===" "||T==="ArrowDown")&&(u?I():l===1&&v(p,1)))},read:()=>[`${Math.round(x*100)}%`,A?`chance it wins, after trying ${A.toLocaleString("en-US")} games`:"chance it wins"],restart:I,peek:()=>({drops:c.length,turn:l,over:u?.who,looked:A,level:S})}}var Jl=9.8,Ra=.62,Ca=.62,Od=.6,Yl=.6;function hy(n,e){let[,,t,i,s,r]=n,a=Math.cos(t-s),o=Math.sin(t-s),c=(Od+Yl)*Ra,l=Yl*Ca*a,f=Ra*a,d=Ca,u=-Yl*Ca*r*r*o+(Od+Yl)*(Jl*Math.sin(t)-e*Math.cos(t)),p=Ra*i*i*o+Jl*Math.sin(s)-e*Math.cos(s),M=c*d-l*f;return[(u*d-l*p)/M,(c*p-f*u)/M]}var Bd=(n,e)=>{let[t,i]=hy(n,e);return[n[1],e,n[3],t-n[3]*.05,n[5],i-n[5]*.05]},Zl=(n,e,t)=>{let i=Bd(n,e),s=n.map((a,o)=>a+i[o]*t/2),r=Bd(s,e);return n.map((a,o)=>a+r[o]*t)},Jh=null;function uy(){if(Jh)return Jh;let n=1/120,e=[0,0,0,0,0,0],t=1e-4,i=e.map(()=>e.slice()),s=[6,.6,30,1,30,1],r=.012;for(let d=0;d<6;d++){let u=e.slice(),p=e.slice();u[d]=t,p[d]=-t;let M=Zl(u,0,n),P=Zl(p,0,n);for(let x=0;x<6;x++)i[x][d]=(M[x]-P[x])/2/t}let a=Zl(e,t,n).map(d=>d/t),o=(d,u)=>d.map(p=>e.map((M,P)=>p.reduce((x,h,b)=>x+h*u[b][P],0))),c=e.map((d,u)=>i.map(p=>p[u])),l=e.map((d,u)=>e.map((p,M)=>u===M?s[u]:0)),f=e;for(let d=0;d<900;d++){let u=l.map(h=>h.reduce((b,A,S)=>b+A*a[S],0)),p=r+a.reduce((h,b,A)=>h+b*u[A],0),M=o(l,i),P=e.map((h,b)=>a.reduce((A,S,R)=>A+S*M[R][b],0));f=P.map(h=>h/p);let x=o(c,M).map((h,b)=>h.map((A,S)=>A-P[b]*f[S]+(b===S?s[b]:0)));l=x.map((h,b)=>h.map((A,S)=>(A+x[S][b])/2))}return Jh=f}function zd(n){let e=1,t=1,i=100,s,r,a=0,o=0,c=!1,l=0,f=null,d=0,u=0,p=2,M=0,P=0,x=uy(),h=()=>{s={x:0,v:0,a:.03,p:0,L:1.35,down:0},r=[0,0,.03,0,-.02,0],a=0,c=n.preview,d=0,l=0,u=0,p=2.4};return h(),{size(b,A){e=b,t=A},lanes(){let b=e>t;return n.preview?[null,{cx:e/2,y:t*.74,S:e*.4,half:1}]:b?[{cx:e*.265,y:t*.76,S:Math.min(t*.4,e*.18),half:1.12},{cx:e*.735,y:t*.76,S:Math.min(t*.4,e*.18),half:1.12}]:[{cx:e/2,y:t*.85,S:Math.min(t*.235,e*.38),half:1.12},{cx:e/2,y:t*.44,S:Math.min(t*.2,e*.38),half:1.12}]},step(b){if(M+=b,d&&(d+=b),!n.preview&&!c){s.x+=(l-s.x)*(1-Math.exp(-14*b));return}d||(a+=b),p-=b,p<0&&(u=(Math.random()<.5?-1:1)*(.35+Math.min(.55,a*.012))*(n.preview?.7:1),p=1.6+Math.random()*1.8,r[5]+=u*.55,r[3]+=u*.2,s.p+=u*.34),u*=Math.exp(-3*b),P&&(l=le(l+P*b*2.6,-1.12,1.12));let A=Math.max(1,Math.round(b*240)),S=b/A,R=.26+.44*tn(0,30,a);for(let C=0;C<A;C++){let I=0;for(let y=0;y<6;y++)I-=x[y]*r[y];if(r=Zl(r,le(I,-60,60),S),s.down)s.v*=1-5*S,s.p+=Jl*Math.sin(s.a)/s.L*S,Math.abs(s.a)<1.52&&(s.a+=s.p*S);else{let y=le((l-s.x)*190-s.v*25,-46,46);s.v+=y*S,s.x+=s.v*S,s.p+=(Jl*R*Math.sin(s.a)-y*Math.cos(s.a))/s.L*S-s.p*.12*S,s.a+=s.p*S}}(r.some(C=>!(Math.abs(C)<9))||Math.abs(r[2])>1.2)&&(r=[0,0,.02,0,0,0]),s.L=1.35-.75*tn(4,70,a),!n.preview&&!s.down&&Math.abs(s.a)>1.05&&(s.down=1,d=.001,o=Math.max(o,a),n.tell?.(`${a.toFixed(1)} seconds. Tap to try again`,1e5))},draw(b){let[A,S]=this.lanes(),R=m=>{b.strokeStyle="rgba(11,12,13,.8)",b.lineWidth=1,b.beginPath(),b.moveTo(m.cx-m.half*m.S*1.06,m.y),b.lineTo(m.cx+m.half*m.S*1.06,m.y),b.stroke()},C=(m,_)=>{let L=m.cx+_*m.S,D=m.S*.16;return xs(b,L-D,m.y-m.S*.08,L+D,m.y-m.S*.08,m.S*.15),[L,m.y-m.S*.1]};if(A){R(A);let[m,_]=C(A,s.x),L=s.L*A.S*.86,D=m+Math.sin(s.a)*L,N=Math.min(A.y-A.S*.1,_-Math.cos(s.a)*L);xs(b,m,_,D,N,A.S*.062),Kt(b,"steel",D,N,A.S*.135),Qt(b,"You",A.cx,A.y+32,17,Mt,"center")}R(S);let[I,y]=C(S,le(r[0],-1.1,1.1)),v=S.S*(n.preview?1:.98),T=I+Math.sin(r[2])*Ra*v,E=y-Math.cos(r[2])*Ra*v,g=T+Math.sin(r[4])*Ca*v,w=E-Math.cos(r[4])*Ca*v;xs(b,I,y,T,E,S.S*.062),xs(b,T,E,g,w,S.S*.062),Kt(b,"steel",T,E,S.S*.075),Kt(b,"black",g,w,S.S*.135),n.preview||Qt(b,"The computer",S.cx,S.y+32,17,Mt,"center")},down(b){if(d){d>.6&&(h(),c=!0,n.tell?.("",0));return}c=!0,f=b},move(b){let A=this.lanes()[0];A&&f!==null&&(l=le(l+(b-f)/A.S,-1.12,1.12)),f=b},up(){n.touch&&(f=null)},key(b,A){b==="ArrowLeft"&&(P=A?-1:0),b==="ArrowRight"&&(P=A?1:0),A&&P&&(c=!0),A&&(b===" "||b==="Enter")&&(d&&h(),c=!0)},read:()=>[a.toFixed(1),o?`seconds. Best: ${o.toFixed(1)}`:"seconds"],restart(){h()},peek:()=>({t:a,on:c,over:d,it:r.map(b=>+b.toFixed(3)),a:+s.a.toFixed(3)})}}var $s=[-1.35,-.75,-.35,0,.35,.75,1.35],fy=$s.length+1,Pa=6,Kh=(fy+1)*Pa+(Pa+1)*2,_i=5.2,Kl=46;function jl(n,e,t){let i=n.map(u=>u.slice()),s=260,r=u=>{let p=[0];for(let h=0;h<u.length;h++){let b=u[h],A=u[(h+1)%u.length];p.push(p[h]+Math.hypot(A[0]-b[0],A[1]-b[1]))}let M=p[u.length],P=[],x=0;for(let h=0;h<s;h++){let b=h/s*M;for(;p[x+1]<b;)x++;let A=(b-p[x])/(p[x+1]-p[x]||1),S=u[x],R=u[(x+1)%u.length];P.push([S[0]+(R[0]-S[0])*A,S[1]+(R[1]-S[1])*A])}return[P,M]},a;[i]=r(i);for(let u=0;u<54;u++)i=i.map((p,M)=>{let P=i[(M+s-1)%s],x=i[(M+1)%s];return[(P[0]+p[0]*2+x[0])/4,(P[1]+p[1]*2+x[1])/4]});[i,a]=r(i);let o=1.25,c=Math.ceil(e/o)+1,l=Math.ceil(t/o)+1,f=new Float32Array(c*l).fill(30),d=Math.ceil((_i+3)/o);for(let u=0;u<s;u++){let p=i[u],M=i[(u+1)%s],P=M[0]-p[0],x=M[1]-p[1],h=P*P+x*x||1,b=Math.round(p[0]/o),A=Math.round(p[1]/o);for(let S=Math.max(0,A-d);S<=Math.min(l-1,A+d);S++)for(let R=Math.max(0,b-d);R<=Math.min(c-1,b+d);R++){let C=R*o-p[0],I=S*o-p[1],y=le((C*P+I*x)/h),v=Math.hypot(C-P*y,I-x*y);v<f[S*c+R]&&(f[S*c+R]=v)}}return{p:i,n:s,all:a,W:e,H:t,at(u,p){if(u/=o,p/=o,u<0||p<0||u>=c-1||p>=l-1)return 30;let M=u|0,P=p|0,x=u-M,h=p-P,b=P*c+M;return(f[b]*(1-x)+f[b+1]*x)*(1-h)+(f[b+c]*(1-x)+f[b+c+1]*x)*h}}}function Hd(n,e){let t=n>=e;return jl([[.1,.52],[.13,.2],[.32,.13],[.42,.34],[.54,.46],[.64,.22],[.8,.13],[.92,.32],[.86,.6],[.72,.66],[.7,.86],[.5,.87],[.4,.68],[.28,.84],[.13,.8]].map(([s,r])=>t?[s*n,r*e]:[(1-r)*n,s*e]),n,e)}var dy=n=>jl([[.12,.52],[.13,.24],[.3,.11],[.48,.2],[.62,.32],[.78,.24],[.9,.38],[.88,.66],[.76,.86],[.52,.88],[.4,.72],[.26,.78],[.15,.7]].map(([e,t])=>[e*n,t*n]),n,n);function py(n,e,t=5,i){let s=It(t),r=new Float32Array(Pa),a=new Float32Array($s.length),o=1,c,l=0,f=0,d=null,u=0,p=()=>Float32Array.from({length:Kh},()=>yn(s)*.9),M=h=>{let b=n.p[0],A=n.p[2];return{w:h,x:b[0],y:b[1],a:Math.atan2(A[1]-b[1],A[0]-b[0]),v:6,i:0,went:0,mark:0,idle:0,out:0,feel:new Float32Array($s.length)}};c=Array.from({length:e},(h,b)=>M(i?.[b%i.length]||p())),d=c[0];function P(h,b){for(let v=0;v<$s.length;v++){let T=h.a+$s[v],E=Math.cos(T),g=Math.sin(T),w=0;for(let m=0;m<16&&w<Kl;m++){let _=_i-n.at(h.x+E*w,h.y+g*w);if(_<.3)break;w+=Math.max(.5,_*.95)}a[v]=Math.min(w,Kl)/Kl}h.feel.set(a);let A=h.w,S=0;for(let v=0;v<Pa;v++){let T=A[S++];for(let E=0;E<$s.length;E++)T+=A[S++]*a[E]*2.4;T+=A[S++]*h.v/30,r[v]=Math.tanh(T)}let R=A[S++],C=A[S++];for(let v=0;v<Pa;v++)R+=A[S++]*r[v],C+=A[S++]*r[v];R=Math.tanh(R),C=Math.tanh(C+.4),h.v=le(h.v+((C>0?C*20:C*34)-h.v*.42)*b,0,40),h.a+=R*3.1*b*Math.min(1,h.v/7),h.x+=Math.cos(h.a)*h.v*b,h.y+=Math.sin(h.a)*h.v*b;let I=0,y=1e9;for(let v=-4;v<=7;v++){let T=n.p[(h.i+v+n.n)%n.n],E=(T[0]-h.x)**2+(T[1]-h.y)**2;E<y&&(y=E,I=v)}h.i=(h.i+I+n.n)%n.n,h.went+=I,h.went>h.mark+1?(h.mark=h.went,h.idle=0):h.idle+=b,(n.at(h.x,h.y)>_i-.7||h.idle>2.2)&&(h.out=.001)}function x(){c.sort((S,R)=>R.went-S.went);let h=c.slice(0,Math.max(4,e*.16|0)),b=h.slice(0,Math.max(2,e*.07|0)).map(S=>S.w),A=h[0].went<n.n*.9;for(;b.length<e;){if(b.length>e*.94&&A){b.push(p());continue}let S=h[s()*s()*h.length|0].w,R=h[s()*h.length|0].w,C=new Float32Array(Kh),I=s()<.4,y=s()<.5?.1:.35;for(let v=0;v<Kh;v++)C[v]=(I&&s()<.5?R[v]:S[v])+(s()<.3?yn(s)*y:0);b.push(C)}o++,l=0,f=0,c=b.map(M),d=c[0]}return{step(h){l+=h;let b=0;for(let A of c){if(A.out){A.out+=h;continue}P(A,h),A.out||b++,A.went>f&&(f=A.went,A!==d&&(d.out||A.went>d.went+4)&&(d=A))}u=Math.max(u,f/n.n),(!b||l>34||f>n.n*3)&&x()},get gen(){return o},get cars(){return c},get lead(){return d},get laps(){return f/n.n},get ever(){return u},brains:h=>c.slice().sort((b,A)=>A.went-b.went).slice(0,h).map(b=>b.w)}}function Vd(n){let e=1,t=1,i=1,s=160,r=100,a=null,o=null,c=null,l=1,f=null,d=n.preview?1:2,u=null,p=null,M=h=>{a=h,o=py(a,n.preview||n.touch?36:48,7,u),P()};function P(){c=document.createElement("canvas"),c.width=e*l,c.height=t*l;let h=c.getContext("2d");h.scale(i*l,i*l),h.lineJoin=h.lineCap="round",h.beginPath(),a.p.forEach(([R,C],I)=>I?h.lineTo(R,C):h.moveTo(R,C)),h.closePath(),h.shadowColor="rgba(12,13,18,.20)",h.shadowBlur=16*l,h.shadowOffsetX=5*l,h.shadowOffsetY=7*l,h.strokeStyle="#fff",h.lineWidth=_i*2,h.stroke(),h.shadowColor="transparent",h.strokeStyle="rgba(11,12,13,.13)",h.lineWidth=.22,h.setLineDash([1.6,2.4]),h.stroke(),h.setLineDash([]);let[b,A]=[a.p[1],a.p[3]],S=Math.atan2(A[1]-b[1],A[0]-b[0]);h.save(),h.translate(...b),h.rotate(S),h.fillStyle=Mt,h.fillRect(-.18,-_i,.36,_i*2),h.restore()}function x(h,b,A){h.save(),h.translate(b.x,b.y),h.rotate(b.a),n.preview&&h.scale(1.5,1.5),h.fillStyle=A,h.beginPath(),h.roundRect?h.roundRect(-1.75,-.95,3.5,1.9,.85):h.rect(-1.75,-.95,3.5,1.9),h.fill(),h.fillStyle="rgba(255,255,255,.42)",h.fillRect(.25,-.6,.55,1.2),h.restore()}return{size(h,b,A){let S=h/b,R=e/t;e=h,t=b,l=A;let C=n.preview?0:1,I=n.preview?Math.max(0,(t-e)/2):t>e?118:70,y=C*50,v=e,T=t-I-y;!a||Math.abs(S-R)>.02?(r=v>=T?100:100*T/v,s=v>=T?100*v/T:100,n.preview&&(s=r=96),p=null,i=v/s,this.top=I,M(n.preview?dy(96):Hd(s,r))):(i=v/s,P()),this.top=I},step(h){let b=n.preview?3:d;for(let A=0;A<b;A++)o.step(Math.min(h,1/50))},draw(h){h.save(),h.translate(0,this.top),h.drawImage(c,0,0,e,t),h.scale(i,i);for(let A of o.cars)A.out&&(h.globalAlpha=le(.3-A.out*.05,.07,.3),x(h,A,Mt));h.globalAlpha=1;let b=o.lead;b&&!b.out&&(h.strokeStyle="rgba(11,12,13,.55)",h.lineWidth=.2,$s.forEach((A,S)=>{let R=b.feel[S]*Kl;h.beginPath(),h.moveTo(b.x,b.y),h.lineTo(b.x+Math.cos(b.a+A)*R,b.y+Math.sin(b.a+A)*R),h.stroke()}));for(let A of o.cars)!A.out&&A!==b&&x(h,A,Mt);b&&!b.out&&x(h,b,Ft),f&&(h.strokeStyle="rgba(11,12,13,.12)",h.lineWidth=_i*2,h.lineCap=h.lineJoin="round",h.beginPath(),f.forEach(([A,S],R)=>R?h.lineTo(A,S):h.moveTo(A,S)),h.stroke()),h.restore()},down(h,b){f=[[h/i,(b-this.top)/i]]},move(h,b){if(!f)return;let A=f[f.length-1],S=[le(h/i,_i+1,s-_i-1),le((b-this.top)/i,_i+1,r-_i-1)];Math.hypot(S[0]-A[0],S[1]-A[1])>1.5&&f.push(S)},up(){let h=f;if(f=null,!h)return;let b=0;for(let A=1;A<h.length;A++)b+=Math.hypot(h[A][0]-h[A-1][0],h[A][1]-h[A-1][1]);b>110?(p=h.slice(1),M(jl(p,s,r)),n.tell?.("New road. They start again from nothing",4e3)):b>8&&n.tell?.("Draw a longer loop",2500)},more:()=>[[`Speed ${d}\xD7`,()=>{d=d===2?8:d===8?1:2}]],read:()=>[o.gen,`${o.gen===1?"generation":"generations"}. Best run: ${o.laps.toFixed(1)} laps`],restart(){M(p?jl(p,s,r):Hd(s,r))},peek:()=>({gen:o.gen,laps:o.laps,ever:o.ever})}}var my=[[0,1,.62],[0,2,.5],[2,3,.5],[0,4,.5],[4,5,.5]],Ia=[2.2,1.6,.6,.45,.6,.45],jh=15,La=12,qd=4,Ww=(jh+1)*La+(La+1)*qd,Yi=240,gy=(n,e)=>{let t=n<0?-n:n,i=e<0?-e:e,s=(t<i?t:i)/((t>i?t:i)||1),r=s*s,a=((-.0464964749*r+.15931422)*r-.327622764)*r*s+s;return i>t&&(a=1.57079637-a),n<0&&(a=3.14159274-a),e<0?-a:a},Ys=n=>n>3.14159265?n-6.2831853:n<-3.14159265?n+6.2831853:n,Gd=n=>(n=(n-Math.floor(n))*2-1,4*n*(1-(n<0?-n:n))),Wd=n=>n/(1+(n<0?-n:n));function Xd(n){let e=[0,.02,.12,.02,-.1,-.2],t=[.97,1.59,.485,0,.49,0],i=e.slice(),s=t.slice(),r=new Float64Array(6),a=new Float64Array(6),o=new Float64Array(jh),c=new Float64Array(La),l=[0,0,0,0],f=[0,0],d=0,u=0,p=!1,M=[0,0,0,0,0],P=0,x=1/Yi,h=(R,C)=>gy(e[C]-e[R],t[C]-t[R]),b=(R,C,I)=>{let y=e[C]-e[R],v=t[C]-t[R],T=y*y+v*v,E=I/T;r[C]-=v*E,a[C]+=y*E,r[R]+=v*E,a[R]-=y*E};function A(R){let C=(e[0]-i[0])*Yi,I=(t[0]-s[0])*Yi,[y,v,T,E,g]=R,w=Yi/4,m=0;o[0]=y*2,o[1]=Ys(y-M[0])*w*.25,o[2]=(t[0]-.9)*4,o[3]=C*.6,o[4]=I*.5,o[5]=v,o[6]=T,o[7]=E,o[8]=g,o[9]=(v-M[1])*w*.1,o[10]=(E-M[3])*w*.1,o[11]=f[0],o[12]=f[1],o[13]=Gd(d*1.35),o[14]=Gd(d*1.35+.25);for(let _=0;_<La;_++){let L=n[m++];for(let D=0;D<jh;D++)L+=n[m++]*o[D];c[_]=Wd(L)*1.6}for(let _=0;_<qd;_++){let L=n[m++];for(let D=0;D<La;D++)L+=n[m++]*c[D];l[_]=Wd(L)}for(let _=0;_<5;_++)M[_]=R[_]}function S(){let R=Ys(h(0,1)-1.57079637),C=h(0,2),I=h(2,3),y=h(0,4),v=h(4,5),T=Ys(C+1.57079637-R),E=Ys(I-C),g=Ys(y+1.57079637-R),w=Ys(v-y);u%4===0&&A([R,T,E,g,w]);for(let F=0;F<6;F++)r[F]=0,a[F]=-9.8*Ia[F];let m=(F,O,k,W,G,H,q)=>{let $=Ys(k-W)*Yi,z=G*(O-k)-H*$;return z=z>q?q:z<-q?-q:z,P+=(z<0?-z:z)*($<0?-$:$)*x,z},_=m(0,.25+l[0]*1.1,T,S.h1??T,70,3.2,34),L=m(1,-.55+l[1]*.75,E,S.k1??E,60,2.4,28),D=m(2,.25+l[2]*1.1,g,S.h2??g,70,3.2,34),N=m(3,-.55+l[3]*.75,w,S.k2??w,60,2.4,28);S.h1=T,S.k1=E,S.h2=g,S.k2=w,b(0,2,_-L),b(0,1,-(_+D)),b(2,3,L),b(0,4,D-N),b(4,5,N);for(let F=0;F<6;F++){let O=e[F]+(e[F]-i[F])*.9995+r[F]/Ia[F]*x*x,k=t[F]+(t[F]-s[F])*.9995+a[F]/Ia[F]*x*x;i[F]=e[F],s[F]=t[F],e[F]=O,t[F]=k}f[0]=f[1]=0;for(let F=0;F<7;F++){for(let[O,k,W]of my){let G=e[k]-e[O],H=t[k]-t[O],q=Math.sqrt(G*G+H*H)||1e-6,$=1/Ia[O],z=1/Ia[k],X=(q-W)/q/($+z);e[O]+=G*X*$,t[O]+=H*X*$,e[k]-=G*X*z,t[k]-=H*X*z}for(let O=0;O<6;O++)if(t[O]<0){let k=-t[O];t[O]=0;let W=e[O]-i[O],G=k*1.1+12e-5;e[O]=W>G?e[O]-G:W<-G?e[O]+G:i[O],s[O]<0&&(s[O]=0),O===3&&(f[0]=1),O===5&&(f[1]=1)}}d+=x,u++,(t[0]<.52||t[1]<t[0]+.12)&&(p=!0)}return{x:e,y:t,step:S,shove(R){i[0]-=R/Yi,i[1]-=R*1.2/Yi},get t(){return d},get down(){return p},get work(){return P}}}var $d=[[0,[-.011,.125,-.161,-.469,.076,.334,-.391,-.358,-.397,.352,-.119,.21,-.164,-.136,.117,.193,.074,-.064,.039,-.006,.133,-.189,-.126,.115,.487,-.226,.019,-.268,-.093,.419,.652,.248,.207,.278,.056,.157,-.621,.103,.153,.136,-.234,-.323,-.019,-.108,-.08,-.527,-.242,.109,-.239,.076,.249,.184,-.153,-.342,.353,.103,.055,-.077,-.071,.34,.045,-.276,.103,.011,-.204,-.001,-.238,.219,.171,.044,-.272,-.155,-.198,.204,.315,-.177,-.096,-.322,.179,.314,.042,.154,-.04,.128,-.176,-.009,-.288,.007,-.319,.035,-.26,-.224,.024,.036,-.142,.604,.125,.021,.015,.218,-.283,.548,-.215,-.256,.068,-.006,.001,-.263,.297,-.1,-.298,-.036,.031,.068,-.44,.28,-.027,-.104,-.297,.117,-.215,.032,.165,.095,-.312,.05,-.228,-.167,-.199,.18,-.116,.041,.185,.411,.239,-.316,.068,-.018,-.08,.125,.036,-.026,-.481,.08,-.412,.09,.03,-.454,.424,.081,.284,-.121,-.136,.441,.091,-.081,-.486,-.058,.123,.063,.034,-.169,-.11,.01,.214,-.096,-.025,-.212,-.066,.177,.199,.132,-.022,-.225,.45,-.558,.138,-.044,-.102,.081,.232,.034,-.078,.036,.164,.071,.321,.113,-.226,.22,.073,.098,.118,-.245,-.1,.213,.102,-.011,-.158,-.072,-.26,.242,.09,.023,.207,.117,.236,.093,-.223,-.164,.078,.523,-.057,-.017,-.03,-.465,-.119,.352,.014,-.007,-.024,-.331,-.042,.022,-.215,-.169,.765,-.008,-.056,-.119,-.162,-.224,-.068,.254,.023,.293,.492,.368,.36,.119,-.037,.364,.063,.021]],[5,[-.087,.148,-.16,-.349,.087,.19,-.508,-.531,-.368,.515,-.163,.298,-.264,-.234,.198,.065,.04,-.045,.067,-.165,.155,-.156,-.168,.091,.464,-.217,.021,-.13,-.069,.267,.719,.267,.36,.38,.008,.034,-.573,.237,.314,.07,-.254,-.228,.061,-.051,-.174,-.409,-.258,.023,-.169,.164,.274,.313,-.025,-.24,.304,.093,.065,-.042,-.229,.199,.113,-.157,-.026,-.103,-.074,.102,-.128,.161,.155,-.095,-.208,-.178,-.079,.066,.224,-.215,.069,-.296,.155,.437,.03,.221,.069,.069,-.223,.095,-.315,.092,-.284,.024,-.178,-.081,.023,.094,-.279,.736,.159,.15,.075,.148,-.235,.62,-.073,-.301,-.084,-.132,.072,-.313,.19,-.03,-.242,.011,-.105,.111,-.523,.374,.027,-.17,-.412,.059,-.189,.143,.126,.143,-.218,-.096,-.07,-.194,-.267,.134,-.036,.119,.136,.458,.234,-.323,.07,.041,-.017,.073,-.066,-.157,-.564,.048,-.246,.131,.157,-.576,.522,.239,.161,-.18,-.275,.34,.032,.054,-.332,.034,.049,.07,.069,-.301,-.174,.124,.192,-.013,-.034,-.344,.019,.052,.231,.097,.152,-.088,.59,-.504,.135,-.037,-.174,.097,.201,.006,-.114,-.071,.208,.198,.284,.085,-.144,.275,.187,.172,.263,-.398,-.008,.068,.044,-.143,-.1,.1,-.239,.308,-.034,-.056,.179,.027,.382,-.062,-.098,-.083,.033,.418,-.074,-.043,.094,-.482,.045,.22,-.152,.113,.002,-.428,.034,-.038,-.171,-.086,.894,.081,-.148,-.064,-.205,-.156,-.028,.145,.169,.315,.336,.537,.411,.084,.086,.233,-.051,-.08]],[20,[-.135,-.015,-.017,-.412,-.086,.076,-.474,-.58,-.216,.591,-.184,.527,-.216,-.315,.268,-.067,.091,.028,.172,-.279,.014,-.111,-.186,.197,.611,-.223,.111,-.049,-.21,.032,.524,.199,.649,.484,.045,-.103,-.691,.284,.43,-.157,-.163,-.09,-.031,-.037,-.041,-.449,-.408,.047,-.031,.166,.237,.31,.073,-.243,.418,-.055,-.082,.108,-.266,.191,.148,-.136,-.281,-.04,.075,.027,-.195,-.106,.231,-.378,-.182,-.167,.028,-.088,.301,-.421,.101,-.286,.105,.61,.098,.441,.303,-.107,-.254,.198,-.122,.187,-.15,.05,-.056,.013,-.103,.231,-.578,.836,.115,.259,-.123,.104,-.308,.576,.035,-.5,-.143,-.293,.107,-.464,-.053,.082,-.383,.345,-.127,-.078,-.438,.307,.165,-.136,-.421,.132,-.222,.317,.295,.14,-.212,-.205,.144,.02,-.09,.14,-.058,.007,.085,.399,.248,-.452,.039,.055,-.02,.055,-.209,-.092,-.848,.093,.144,.146,.107,-.688,.571,.432,.338,-.315,-.41,.208,-.091,-.021,-.043,.189,.032,.002,-.044,-.294,-.051,.221,.215,-.022,.033,-.38,.084,.104,.364,.27,.312,.011,.599,-.549,.011,-.019,-.185,.051,-.053,-.17,-.182,-.099,.156,.311,.264,.309,-.182,.412,.055,.181,.285,-.295,-.164,-.09,-.075,-.285,.161,.395,-.305,.505,.014,-.298,.268,-.266,.664,.048,-.175,.125,.151,.197,-.223,.165,.133,-.52,.336,.083,-.243,.056,-.177,-.54,-.032,-.106,.142,-.073,.932,.109,-.261,.081,-.269,-.129,-.259,-.269,.464,.207,.393,.873,.443,-.074,.127,.208,-.335,.118]],[160,[.177,-.13,.575,.045,-.149,-.033,-.441,-.09,-.517,1.004,.034,.378,.338,-1.025,.4,-1.264,.108,.153,-.119,.457,.174,-.143,-.745,-.183,.421,.073,.187,.777,.052,-.07,.691,-.504,1.597,.276,-.438,-.565,-.898,.662,.567,-.835,.276,.029,.471,.238,-.197,-.683,-.521,-.231,-.378,.321,.255,.054,-.17,-.896,.263,-.682,.355,-.16,-.141,.16,.963,-.553,.56,.071,.031,.042,.133,-.164,.413,-.885,.001,.047,.247,.491,.089,-.131,.051,-.373,.024,.482,.563,.539,.616,-.612,.119,-.069,-.561,.709,-.39,-.116,.229,-.697,-.367,.437,-1.261,.689,-.544,.869,.57,.429,-.092,1.005,.611,-.336,.482,-.345,.007,-.825,-.287,.227,-.429,1.036,-.593,-.541,-.488,-.286,.547,-.191,-1.089,.341,-.213,.446,.043,.368,-.513,-.62,.566,1.013,-.047,.378,.233,.14,-.311,.624,-.17,.296,-.172,.149,.04,-.497,-.413,.363,-.69,.251,-.089,.719,.149,-1.014,.959,.39,.779,-.44,-.747,-.036,-.366,-.549,.192,.55,.626,.586,-.192,-.635,.395,.468,.041,.169,-.324,-.721,-.104,-.149,.158,-.148,-.638,-.533,.977,-.555,-.029,-.699,-.444,.232,-.365,-.228,-.403,.089,.161,.919,.79,1.173,-.453,.47,-.369,-.175,-.14,-.018,-.229,.186,.131,-.089,.292,.826,-.531,.564,.718,-1.094,.406,-.895,.727,.824,-1.037,.199,.614,.516,-.381,1.254,-.317,-1.145,.624,-.026,.099,.466,-.088,-.645,-.047,.583,-.114,-.101,.838,.428,.149,.255,-.047,.347,-.99,-.845,.39,.045,.826,1.374,.775,.51,.467,.157,-.633,-.599]]];function Yd(n){let e=1,t=1,i=[],s=0,r=["No practice","5 rounds","20 rounds","160 rounds"],a=n.preview?[3]:[0,1,2,3],o=l=>({k:l,b:Xd($d[l][1]),cam:0,fell:0,best:0,over:0,falls:0});i=a.map(o);function c(l,f,d,u){let p=R=>[f.x[R]*d,-f.y[R]*d],[M,P]=p(0),[x,h]=p(1),b=(R,C,I,y)=>xs(l,...p(R),...p(C),I*u,y);b(0,4,.105*d,"#2b2d30"),b(4,5,.085*d,"#2b2d30");let A=it(M,x,.8),S=it(P,h,.8);xs(l,M,P,A,S,.17*d*u),b(0,2,.115*d,Ft),b(2,3,.092*d,Ft),Kt(l,"black",x+(x-M)*.12,h+(h-P)*.12,.125*d*u)}return{size(l,f){e=l,t=f},step(l){for(let f of i){let d=Math.round(l*Yi);for(let u=0;u<d;u++)(!f.b.down||f.fell<.7)&&f.b.step();if(f.b.down&&(f.fell+=l),f.best=Math.max(f.best,f.b.x[0]),f.cam+=(f.b.x[0]-f.cam)*(1-Math.exp(-6*l)),f.fell>1.8||f.b.x[0]>400){let u=f.falls+1,p=f.best;Object.assign(f,o(f.k)),f.falls=u,f.best=p}}},draw(l){let f=i.length,d=n.preview?0:t>e?118:Math.min(96,t*.2),u=t-d-(n.preview?0:54),p=u/f,M=n.preview?t*.36:Math.min(p*.46,e*.2);i.forEach((P,x)=>{let h=d+p*(x+1)-(n.preview?t*.2:p*.12),b=n.preview?e*.5:e>t?e*.56:e*.6;l.save(),l.beginPath(),l.rect(0,d+p*x-M*.3,e,p+M*.4),l.clip(),l.strokeStyle="rgba(11,12,13,.8)",l.lineWidth=1,l.beginPath(),l.moveTo(0,h),l.lineTo(e,h),l.stroke();let A=Math.floor(P.cam-b/M)-1,S=P.cam+(e-b)/M+1;l.strokeStyle="rgba(11,12,13,.4)";for(let R=Math.max(0,A);R<S;R++){let C=b+(R-P.cam)*M;l.beginPath(),l.moveTo(C,h),l.lineTo(C,h+(R%5?4:9)),l.stroke(),R%5===0&&!n.preview&&p>84&&Qt(l,R+" m",C+5,h+14,12)}if(l.translate(b+(P.b.x[0]-P.cam)*M-P.b.x[0]*M,h),c(l,P.b,M,1),l.restore(),!n.preview){let R=e>700?le(e*.024,18,40):18,C=`${Math.max(0,P.b.x[0]).toFixed(1)} m`;p<90?(Qt(l,r[P.k],R,h-11,17,Mt),Qt(l,C,R+96,h-11,15)):(Qt(l,r[P.k],R,h-p*.3,p>110?22:17,Mt),Qt(l,C,R,h-p*.3+(p>110?24:19),15))}})},down(l,f){if(n.preview)return;let d=t>e?118:Math.min(96,t*.2),u=le(Math.floor((f-d)/((t-d-54)/i.length)),0,i.length-1);i[u].b.shove(l>e*.56?-1.3:1.3)},key(l,f){if(f&&(l===" "||l==="Enter"))for(let d of i)d.b.shove(1.3)},read:()=>null,restart(){i=a.map(o)},peek:()=>i.map(l=>[l.k,+l.b.x[0].toFixed(1),l.falls])}}var Zd=5,xy=.5,vy=.5,Ql=1024/6.2831853,Jd=Float32Array.from({length:1024},(n,e)=>Math.cos(e/Ql)),Kd=Float32Array.from({length:1024},(n,e)=>Math.sin(e/Ql));function jd(n){let e=1,t=1,i=0,s=1,r=0,a=0,o,c,l,f,d,u,p=0,M=[],P=null,x=1,h=0,b=It(9),A=()=>(e>t*1.2?[[.22,.34],[.36,.74],[.52,.26],[.66,.7],[.8,.32],[.13,.72],[.89,.76]]:[[.24,.2],[.76,.16],[.5,.42],[.17,.6],[.83,.56],[.34,.86],[.72,.84]]).map(([T,E])=>[T*e,E*t]);function S(){o.fill(0);for(let T=0;T<p;T++)R(T);C()}function R(T){f[T]=2+b()*(r-5),d[T]=2+b()*(a-5),u[T]=b()*1024}function C(){for(let T=0;T<a;T++)for(let E=0;E<r;E++){let g=Math.max(0,1-Math.min(E,r-1-E)/20),w=Math.max(0,1-Math.min(T,a-1-T)/20);l[T*r+E]=-26*(g*g+w*w)}for(let[T,E]of M){let g=T/x,w=E/x;for(let m=Math.max(0,w-90|0);m<Math.min(a,w+90);m++)for(let _=Math.max(0,g-90|0);_<Math.min(r,g+90);_++)l[m*r+_]+=1.5*Math.exp(-Math.hypot(_-g,m-w)/25)}}function I(){let T=.10055555555555556;for(let g=1;g<a-1;g++){let w=g*r,m=o[w-r]+o[w]+o[w+r],_=o[w-r+1]+o[w+1]+o[w+r+1];for(let L=1;L<r-1;L++){w++;let D=o[w-r+1]+o[w+1]+o[w+r+1];c[w]=(m+_+D)*T,m=_,_=D}}let E=o;o=c,c=E}let y=(T,E,g)=>{g&=1023;let w=T+Jd[g]*Zd|0,m=E+Kd[g]*Zd|0;if(w<1||m<1||w>=r-1||m>=a-1)return-40;let _=m*r+w;return o[_]+l[_]};function v(){let T=xy*Ql|0,E=vy*Ql;for(let g=p*.002;g>0;g--)(g>=1||b()<g)&&R(b()*p|0);for(let g=0;g<p;g++){let w=u[g]|0,m=f[g],_=d[g],L=y(m,_,w),D=y(m,_,w-T),N=y(m,_,w+T);L<D||L<N?w+=D>N?-E:D<N||b()<.5?E:-E:w+=(b()-.5)*26,w&=1023;let F=m+Jd[w]*.95,O=_+Kd[w]*.95;(F<1||O<1||F>=r-1||O>=a-1)&&(w=b()*1024|0,F=m,O=_),f[g]=F,d[g]=O,u[g]=w;let k=(O|0)*r+(F|0);o[k]=Math.min(2,o[k]+.8)}for(let g of M){let w=g[0]/x|0,m=g[1]/x|0;for(let _=-3;_<=3;_++)for(let L=-3;L<=3;L++)if(L*L+_*_<10&&w+L>0&&w+L<r&&m+_>0&&m+_<a){let D=(m+_)*r+w+L;o[D]=Math.min(6,o[D]+1.2)}}}return{size(T,E,g){let w=n.preview?0:E>T?140:84,m=!n.preview&&E<500?34:0,_=e,L=t,D=r&&Math.abs(T-e)+Math.abs(E-w-m-t)<4;if(e=T,t=E-w-m,i=w,s=g,D)return;let N=n.preview?34e3:n.touch?46e3:92e3;x=Math.sqrt(e*t/N),r=Math.ceil(e/x)+1,a=Math.ceil(t/x)+1,o=new Float32Array(r*a),c=new Float32Array(r*a),l=new Float32Array(r*a),p=N*.092|0,f=new Float32Array(p),d=new Float32Array(p),u=new Float32Array(p),P?.dispose(),P=ni(r,a),M=M.length?M.map(([F,O])=>[F/_*e,O/L*t]):A(),S()},step(){h++,v(),I(),n.preview&&h%1500===0&&S()},draw(T){let E=P.v;for(let g=0;g<E.length;g++){let w=o[g];E[g]=w/(w+1.1)}P.paint(T,0,i,r*x,a*x,s,{deep:x*3.4,lo:.26,hi:.66,far:x*2.8});for(let[g,w]of M)Nt(T,"steel",g,w+i,n.preview?e*.024:n.touch?10:12)},down(T,E){E-=i;let g=M.findIndex(w=>Math.hypot(w[0]-T,w[1]-E)<24);g>=0&&M.length>2?M.splice(g,1):g<0&&M.length<24&&M.push([le(T,26,e-26),le(E,26,t-26)]),C()},read:()=>[M.length,"pieces of food"],restart(){M=A(),S()},dispose(){P?.dispose()},peek:()=>({n:p,nx:r,ny:a,food:M.length})}}var ut=72,eu=24,Di=eu*2,Lt=32,Qd=160,vs=Di*Lt+Lt+Lt*Lt+Lt+Lt+1,yy={star:[Array.from({length:11},(n,e)=>{let t=-Math.PI/2+e*Math.PI/5,i=e%2?.17:.4;return[.5+Math.cos(t)*i,.53+Math.sin(t)*i]})],spiral:[Array.from({length:90},(n,e)=>{let t=e/89,i=t*14;return[.5+Math.cos(i)*t*.37,.5+Math.sin(i)*t*.37]})],face:[Array.from({length:41},(n,e)=>[.5+Math.cos(e/40*6.283)*.36,.5+Math.sin(e/40*6.283)*.36]),[[.38,.4],[.38,.45]],[[.62,.4],[.62,.45]],Array.from({length:15},(n,e)=>{let t=.5+e/14*2.14;return[.5+Math.cos(t)*.19,.51+Math.sin(t)*.17]})],k:[[[.3,.16],[.3,.84]],[[.72,.18],[.32,.55]],[[.45,.44],[.74,.84]]]};function Qh(n){let e=It(n),t=new Float32Array(vs),i=new Float32Array(vs),s=new Float32Array(vs),r=new Float32Array(vs),a=Float32Array.from({length:eu*2},()=>yn(e)*5.2),o=new Float32Array(Di),c=new Float32Array(Lt),l=new Float32Array(Lt),f=new Float32Array(Lt),d=new Float32Array(Lt),u=Di*Lt+Lt,p=u+Lt*Lt+Lt,M=0;for(let h=0;h<Di*Lt;h++)t[h]=yn(e)*.2;for(let h=0;h<Lt*Lt;h++)t[u+h]=yn(e)*.25;for(let h=0;h<Lt;h++)t[p+h]=yn(e)*.2;t[vs-1]=-1.5;function P(h,b){h=h*2-1,b=b*2-1;for(let S=0;S<eu;S++){let R=a[S*2]*h+a[S*2+1]*b;o[S*2]=Math.sin(R),o[S*2+1]=Math.cos(R)}for(let S=0;S<Lt;S++){let R=t[Di*Lt+S],C=S*Di;for(let I=0;I<Di;I++)R+=t[C+I]*o[I];c[S]=R>0?R:R*.05}let A=t[vs-1];for(let S=0;S<Lt;S++){let R=t[u+Lt*Lt+S],C=u+S*Lt;for(let I=0;I<Lt;I++)R+=t[C+I]*c[I];l[S]=R>0?R:R*.05,A+=t[p+S]*l[S]}return 1/(1+Math.exp(-A))}function x(h,b){r.fill(0);for(let C=0;C<Qd;C++){let I,y,v;b.length&&C%3===0?(v=b[e()*b.length|0],I=v%ut,y=v/ut|0):(I=e()*ut|0,y=e()*ut|0,v=y*ut+I);let T=(P((I+.5)/ut,(y+.5)/ut)-h[v])/Qd;f.fill(0);for(let E=0;E<Lt;E++){let g=T*t[p+E]*(l[E]>0?1:.05);r[p+E]+=T*l[E],r[u+Lt*Lt+E]+=g;let w=u+E*Lt;for(let m=0;m<Lt;m++)r[w+m]+=g*c[m],f[m]+=g*t[w+m]}r[vs-1]+=T;for(let E=0;E<Lt;E++){let g=f[E]*(c[E]>0?1:.05);r[Di*Lt+E]+=g;let w=E*Di;for(let m=0;m<Di;m++)r[w+m]+=g*o[m]}}M++;let A=1-.9**M,S=1-.995**M,R=.006/(1+M/1500);for(let C=0;C<vs;C++)i[C]=i[C]*.9+r[C]*.1,s[C]=s[C]*.995+r[C]*r[C]*.005,t[C]-=R*i[C]/A/(Math.sqrt(s[C]/S)+1e-7)}return{ask:P,teach:x,get t(){return M}}}function ep(n){let e=1,t=1,i=1,s=[],r,a=new Float32Array(ut*ut),o=[],c=0,l=new Float32Array(ut*ut),f=new Float32Array(ut*ut),d=0,u=null,p=!1,M=0,P=0,x=3,h=ni(ut,ut),b=["star","spiral","face","k"],A=document.createElement("canvas");A.width=A.height=ut;let S=A.getContext("2d",{willReadFrequently:!0});function R(){S.clearRect(0,0,ut,ut),S.save(),S.scale(ut,ut);for(let E of s)yi(S,E.length>1?E:[E[0],[E[0][0]+.002,E[0][1]]],"#000",.085);S.restore();let T=S.getImageData(0,0,ut,ut).data;o=[];for(let E=0;E<ut*ut;E++)a[E]=T[E*4+3]/255,a[E]>.4&&o.push(E)}let C=new Float32Array(ut*ut),I=(T,E)=>{for(let g=0;g<ut;g++)for(let w=0;w<ut;w++){let m=g*ut+w,_=w?-1:0,L=w<ut-1?1:0,D=g?-ut:0,N=g<ut-1?ut:0;E[m]=(T[m]*4+(T[m+_]+T[m+L]+T[m+D]+T[m+N])*2+T[m+_+D]+T[m+L+D]+T[m+_+N]+T[m+L+N])/16}},y=T=>{s=yy[T].map(E=>E.map(g=>g.slice())),R(),r=Qh(x++),l.fill(0),P=0},v=()=>{let T=0,E=0;for(let g=0;g<ut*ut;g++){let w=l[g]>.5,m=a[g]>.5;w&&m&&T++,(w||m)&&E++}d=E?T/E:0};return y(n.preview?"star":"k"),p=!0,{size(T,E,g){e=T,t=E,i=g},boxes(){if(n.preview)return[null,[0,0,e]];let T=e>t,E=T?Math.min(t-190,e*.4):Math.min(e-48,(t-276)/2);return T?[[e/2-E-14,(t-E)/2+16,E],[e/2+14,(t-E)/2+16,E]]:[[(e-E)/2,152,E],[(e-E)/2,152+E+40,E]]},step(T){P+=T;let E=performance.now(),g=n.preview?1.6:7,w=n.preview?1:6;if(!u)for(let D=0;D<w&&performance.now()-E<g;D++)r.teach(a,o);let m=n.preview?7:14;for(let D=0;D<m;D++){let N=c;for(let F=0;F<ut;F++)l[N*ut+F]=r.ask((F+.5)/ut,(N+.5)/ut);c=(c+1)%ut,c||v()}let _=h.v,L=1-Math.exp(-10*T);for(let D=0;D<ut*ut;D++)f[D]+=(l[D]-f[D])*L;I(f,C),I(C,_),I(_,C),I(C,_),n.preview&&P>11&&y(b[++M%b.length])},draw(T){let[E,g]=this.boxes();if(E){for(let[w,m,_]of[E,g])T.fillStyle="#ebebe8",T.fillRect(w,m,_,_);T.save(),T.beginPath(),T.rect(E[0],E[1],E[2],E[2]),T.clip(),T.translate(E[0],E[1]),T.scale(E[2],E[2]);for(let w of s)yi(T,w.length>1?w:[w[0],[w[0][0]+.002,w[0][1]]],Ft,.085);T.restore(),Qt(T,"Yours. Draw here",E[0],E[1]+E[2]+26,16,Mt),Qt(T,"The network\u2019s",g[0],g[1]+g[2]+26,16,Mt)}h.paint(T,g[0],g[1],g[2],g[2],i,{deep:g[2]*.044,lo:.36,hi:.98,far:g[2]*.03})},down(T,E){let[g,w,m]=this.boxes()[0];T<g||E<w||T>g+m||E>w+m||(p&&(s=[],p=!1,r=Qh(x++)),u=[[(T-g)/m,(E-w)/m]],s.push(u),R())},move(T,E){if(!u)return;let[g,w,m]=this.boxes()[0],_=[le((T-g)/m),le((E-w)/m)],L=u[u.length-1];Math.hypot(_[0]-L[0],_[1]-L[1])>.008&&(u.push(_),R())},up(){u=null},read:()=>[`${Math.round(d*100)}%`,`match after ${r.t.toLocaleString("en-US")} lessons`],restart(){s=[],R(),r=Qh(x++),p=!1},redo:"Clear",dispose(){h.dispose()},peek:()=>({match:d,t:r.t})}}function _y(n){let e=n*n,t=Array.from({length:e},(d,u)=>{let p=u%n,M=u/n|0,P=[];return p&&P.push(u-1),p<n-1&&P.push(u+1),M&&P.push(u-n),M<n-1&&P.push(u+n),P}),i=new Int32Array(e),s=new Int16Array(e),r=new Int16Array(e),a=0;function o(d,u,p){let M=d[u];a+=2;let P=1,x=0;for(s[0]=u,i[u]=a;P;){let h=t[s[--P]];for(let b=0;b<h.length;b++){let A=h[b];if(i[A]>=a)continue;let S=d[A];if(S===M)i[A]=a,s[P++]=A;else if(!S&&(i[A]=a+1,r[x++]=A,x>=p))return x}}return x}let c=(d,u)=>{let p=d[u],M=[u],P=new Set(M);for(let x of M)for(let h of t[x])d[h]===p&&!P.has(h)&&(P.add(h),M.push(h));return M};return{S:n,n:e,nb:t,breath:o,group:c,takes:(d,u,p)=>{d[u]=p;let M=null;for(let P of t[u])d[P]===-p&&!o(d,P,1)&&(M=(M||[]).concat(c(d,P)));return d[u]=0,M},legal:(d,u,p)=>{if(d[u])return!1;d[u]=p;let M=o(d,u,1)>0;if(!M)for(let P of t[u])d[P]===-p&&!o(d,P,1)&&(M=!0);return d[u]=0,M},at:r}}function My(n,e,t,i=-1,s=Math.random,[r,a,o]=[.3,.7,2]){let{n:c,S:l,nb:f,breath:d,at:u}=n,p=new Int8Array(c),M={n:0,w:0,kids:null,c:i,end:0},P=0;function x(A,S){let R=[],C=-2;for(let I=0;I<c;I++)if(p[I]===-S&&d(p,I,2)===1){A.kids=[{n:0,w:0,kids:null,c:u[0],p:1,end:S}];return}for(let I=0;I<c;I++)p[I]===S&&d(p,I,2)===1&&(C=C===-2||C===u[0]?u[0]:-1);for(let I=0;I<c;I++){if(p[I]||C!==-2&&C!==I)continue;p[I]=S;let y=d(p,I,5),v=0;if(y>1){let T=I%l,E=I/l|0,g=Math.min(T,E,l-1-T,l-1-E),w=0;for(let m of f[I])if(p[m]===-S){w++;let _=d(p,m,4);v+=_===1?.22:_===2?.12:_===3?.05:0}else p[m]===S&&w++;if(w?v+=.04:v-=g?0:.2,v+=y>3?.03:y<3?-.06:0,A.c>=0){let m=Math.abs(A.c%l-T)+Math.abs((A.c/l|0)-E);v+=m<3?.06:m<4?.03:0}g||(v-=.05),R.push({n:0,w:0,kids:null,c:I,p:v,end:0})}p[I]=0}A.kids=R,R.length||(A.end=-S)}function h(A,S){let R=-1;for(let C=0;C<c*1.5;C++){if(S>=0&&d(p,S,2)===1)return A;if(R>=0){let y=f[R];for(let v=0;v<y.length;v++)if(p[y[v]]===-A&&d(p,y[v],2)===1)return A}let I=-1;if(S>=0){let y=f[S],v=-1;for(let T=0;T<y.length;T++)if(p[y[T]]===A){let E=d(p,y[T],3);if(E===1){I=u[0];break}E===2&&s()<.5&&(v=u[s()*2|0])}if(I>=0){if(p[I]=A,d(p,I,2)<2)return-A}else{if(v<0&&s()<.5){let T=d(p,S,3);T<4&&(v=u[s()*T|0])}v>=0&&!p[v]&&(p[v]=A,d(p,v,2)<2?p[v]=0:I=v)}}if(I<0){let y=0;for(;y<9;y++){let v=s()*c|0;if(!p[v]){if(p[v]=A,d(p,v,2)<2){p[v]=0;continue}I=v;break}}if(I<0)return C&1?A:-A}R=S,S=I,A=-A}return 0}function b(){p.set(e);let A=M,S=t,R=0,C=[M];for(;;){if(A.kids||x(A,S),A.end){R=A.end;break}let y=null,v=-1e9,T=Math.log(A.n+1);for(let E of A.kids){let g=E.n?E.w/E.n+r*Math.sqrt(T/E.n)+o*E.p/(1+E.n*.1):a+o*E.p+s()*.01;g>v&&(v=g,y=E)}if(C.push(y),p[y.c]=S,y.end){R=y.end;break}if(S=-S,!y.n){R=h(S,y.c);break}A=y}let I=t;for(let y=0;y<C.length;y++){let v=C[y];v.n++,y&&(v.w+=R===I?1:R?0:.5,I=-I)}P++}return{run(A){for(let S=0;S<A;S++)b()},get count(){return P},get kids(){return M.kids||[]},get size(){return M.n},get move(){let A=null;for(let S of M.kids||[])(!A||S.n>A.n)&&(A=S);return A}}}function tp(n){let e=n.preview?7:9,t=_y(e),i=[150,600,2500,9e3,26e3],s=It(n.preview?5:Date.now()&65535),r=1,a=1,o=40,c=0,l=0,f,d,u,p,M,P=-1,x=new Float32Array(t.n),h=.5,b=0,A=0,S=0,R=!1,C=-1,I=0,y=[];function v(){f=new Int8Array(t.n),d=[],u=1,p=null,M=null,C=-1,h=.5,b=0,A=n.preview?.3:0,x.fill(0),y=[]}v();let T=m=>[c+m%e*o,l+(m/e|0)*o],E=(m,_)=>{let L=Math.round((m-c)/o),D=Math.round((_-l)/o);return L<0||D<0||L>=e||D>=e||Math.hypot(c+L*o-m,l+D*o-_)>o*.75?-1:D*e+L},g=()=>{y=[];let m=new Set;for(let _=0;_<t.n;_++)if(f[_]&&t.breath(f,_,2)===1){let L=t.at[0];m.has(L)||(m.add(L),y.push(L))}};function w(m,_){if(!t.legal(f,m,_))return!1;let L=t.takes(f,m,_);return f[m]=_,C=m,d.push({c:m,who:_,t:0,turn:s()*6}),u=-_,A=0,p=null,L?(M={who:_,t:0,hit:new Set(L)},y=[],n.preview||(_===1&&(S=Math.min(S+1,i.length-1)),n.tell?.(_===1?"You took the first stone. It looks further ahead next time. Tap to play again":"It took the first stone. Tap to play again",9e3))):(g(),d.length>t.n-6&&(M={who:0,t:0,hit:new Set},n.tell?.("Nobody can take anything. A draw. Tap to play again",9e3))),!0}return{size(m,_){r=m,a=_;let L=n.preview,D=a>r;o=(L?r*.8:D?Math.min(r-40,a-330):Math.min(a-(a<500?96:210),r*.7))/(e-1+1.3),c=r/2-o*(e-1)/2,l=(L?a/2:a/2+(D?22:a<500?4:18))-o*(e-1)/2},step(m){I+=m;for(let W of d)W.t+=m;let _=p?.move?.n||1,L=1-Math.exp(-10*m),D=new Float32Array(t.n);if(p)for(let W of p.kids)D[W.c]=W.n/_;for(let W=0;W<t.n;W++)x[W]+=(D[W]-x[W])*L;if(M){M.t+=m,n.preview&&M.t>3&&v();return}if(!n.preview&&u===1)return;A+=m,p||=My(t,f,u,C,s);let N=n.preview?500:i[S],F=performance.now(),O=n.preview?1.4:9;for(;p.count<N*le(A/.8)&&performance.now()-F<O;)p.run(4);let k=p.move;b=p.count,k&&k.n&&u===-1&&(h=k.w/k.n),A>.95&&(p.count>=N||A>4)&&(k?w(k.c,u):M={who:0,t:0,hit:new Set})},draw(m){let _=o*(e-1),L=o*.65;m.save(),m.shadowColor="rgba(12,13,18,.20)",m.shadowBlur=o*.6*(n.preview?1:1.2),m.shadowOffsetX=o*.18,m.shadowOffsetY=o*.26,m.fillStyle="#fff",m.fillRect(c-L,l-L,_+L*2,_+L*2),m.restore(),m.strokeStyle="rgba(11,12,13,.42)",m.lineWidth=Math.max(.75,o*.018),m.beginPath();for(let F=0;F<e;F++)m.moveTo(c,l+F*o),m.lineTo(c+_,l+F*o),m.moveTo(c+F*o,l),m.lineTo(c+F*o,l+_);m.stroke(),m.fillStyle="rgba(11,12,13,.55)";let D=e===9?[2,6]:[2,4];for(let F of D)for(let O of D)m.beginPath(),m.arc(c+F*o,l+O*o,o*.055,0,7),m.fill();m.beginPath(),m.arc(c+_/2,l+_/2,o*.055,0,7),m.fill();for(let F=0;F<t.n;F++)if(x[F]>.03&&!f[F]){let[O,k]=T(F);m.fillStyle=`rgba(11,12,13,${.18+.4*x[F]})`,m.beginPath(),m.arc(O,k,o*.27*Math.sqrt(x[F]),0,7),m.fill()}for(let F of y){let[O,k]=T(F);m.strokeStyle=Ft,m.lineWidth=Math.max(1.2,o*.045),m.beginPath(),m.arc(O,k,o*.2,0,7),m.stroke()}let N=o*.475;for(let F of d){let[O,k]=T(F.c),G=Math.max(0,1-F.t/.16)**2*.9,H=Math.min(1,F.t/.07);if(M?.hit.has(F.c)&&M.t>.35){let q=le((M.t-.35)/.9);G=q*q*1.6,H=1-q*q,k-=o*q*q*.9}m.globalAlpha=H,Nt(m,F.who===1?"slate":"shell",O,k,N*(1+G*.12),0+G*.5),F.c===C&&!M&&(m.fillStyle=F.who===1?"#f6f6f4":Mt,m.beginPath(),m.arc(O,k,o*.075,0,7),m.fill()),m.globalAlpha=1}!n.preview&&!M&&u===1&&P>=0&&!f[P]&&t.legal(f,P,1)&&(m.globalAlpha=.45,Kt(m,"slate",...T(P),N),m.globalAlpha=1)},down(m,_){if(R=!M,M){M.t>.6&&(v(),n.tell?.("",0));return}P=E(m,_)},move(m,_){P=E(m,_)},out(){P=-1},up(){R&&!M&&u===1&&P>=0&&(w(P,1)?n.touch&&(P=-1):f[P]||n.tell?.("That stone would have no space around it",2500)),R=!1},key(m,_){if(!_)return;P<0&&(P=t.n>>1);let L=P%e,D=P/e|0;m==="ArrowLeft"&&L&&P--,m==="ArrowRight"&&L<e-1&&P++,m==="ArrowUp"&&D&&(P-=e),m==="ArrowDown"&&D<e-1&&(P+=e),(m==="Enter"||m===" ")&&(M?v():u===1&&w(P,1))},read:()=>[`${Math.round(h*100)}%`,b?`chance it wins, after trying ${b.toLocaleString("en-US")} games`:"chance it wins"],restart:v,peek:()=>({stones:d.length,turn:u,over:M?.who,looked:b,level:S,X:c,Y:l,u:o})}}var Bt=100,Hr=40,qt=4.6,Tn=6.6,ai=15,tu=260;function by(n,e=Math.random){let t={x:Bt/2,y:n/2,vx:0,vy:0},i=[{x:Bt/2,y:n-16,vx:0,vy:0,tx:Bt/2,ty:n-16,max:420},{x:Bt/2,y:16,vx:0,vy:0,tx:Bt/2,ty:16,max:150}],s=0,r=0,a=0,o=0,c=u=>{t.x=Bt/2+(e()-.5)*20,t.y=n/2+u*n*.12,t.vx=t.vy=0,s=0,r=a=0};function l(u){if(Math.abs(t.vy)<4||(u-t.y)/t.vy<0)return null;let p=(u-t.y)/t.vy,M=qt,P=Bt-qt,x=[[t.x,t.y]],h=t.x,b=t.y,A=t.vx,S=p;for(let R=0;R<7&&S>0;R++){let C=A>0?(P-h)/A:A<0?(M-h)/A:1e9,I=Math.min(C,S);h+=A*I,b+=t.vy*I,S-=I,x.push([h,b]),I===C&&(A=-A)}return{x:h,y:b,t:p,pts:x}}function f(u){let p=Math.max(1,Math.ceil(u*600)),M=u/p;for(let x=0;x<p&&!s;x++){i.forEach((C,I)=>{let y=I?Tn:n/2+Tn,v=I?n/2-Tn:n-Tn,T=le(C.tx,Tn,Bt-Tn)-C.x,E=le(C.ty,y,v)-C.y,g=Math.hypot(T,E),w=Math.min(C.max,g*42),m=g?w/g:0;C.vx=T*m,C.vy=E*m,C.x+=C.vx*M,C.y+=C.vy*M});let h=Math.exp(-.22*M);t.vx*=h,t.vy*=h,t.x+=t.vx*M,t.y+=t.vy*M;for(let C of i){let I=t.x-C.x,y=t.y-C.y,v=Math.hypot(I,y)||1e-6,T=qt+Tn;if(v<T){let E=I/v,g=y/v,w=(t.vx-C.vx)*E+(t.vy-C.vy)*g;t.x=C.x+E*T,t.y=C.y+g*T,w<0&&(t.vx-=1.86*w*E,t.vy-=1.86*w*g,o++)}}let b=Math.abs(t.x-Bt/2)<Hr/2-qt*.55;t.x<qt&&(t.x=qt,t.vx=Math.abs(t.vx)*.94),t.x>Bt-qt&&(t.x=Bt-qt,t.vx=-Math.abs(t.vx)*.94),b||(t.y<qt&&t.y>-qt&&(t.y=qt,t.vy=Math.abs(t.vy)*.94),t.y>n-qt&&t.y<n+qt&&(t.y=n-qt,t.vy=-Math.abs(t.vy)*.94));let A=t.x<ai?ai:t.x>Bt-ai?Bt-ai:0,S=t.y<ai?ai:t.y>n-ai?n-ai:0;if(A&&S&&!b){let C=t.x-A,I=t.y-S,y=Math.hypot(C,I)||1e-6,v=ai-qt;if(y>v){let T=C/y,E=I/y,g=t.vx*T+t.vy*E;t.x=A+T*v,t.y=S+E*v,g>0&&(t.vx-=1.94*g*T,t.vy-=1.94*g*E)}}for(let C of i){let I=Math.hypot(t.x-C.x,t.y-C.y),y=qt+Tn;I<y-.05&&(C.x-=(t.x-C.x)/(I||1)*(y-I),C.y-=(t.y-C.y)/(I||1)*(y-I))}let R=Math.hypot(t.vx,t.vy);R>tu&&(t.vx*=tu/R,t.vy*=tu/R),t.y<-qt*1.6&&(s=1),t.y>n+qt*1.6&&(s=-1)}r=Math.hypot(t.vx,t.vy)<5?r+u:0,a=Math.min(t.x,Bt-t.x)<ai&&Math.min(t.y,n-t.y)<ai?a+u:0}function d(u,p,M,P){let x=i[u],h=u?1:-1,b=u?15:n-15,A=u?t.y<n/2:t.y>n/2,S=t.vy*h<-4,R=Math.hypot(t.vx,t.vy);x.max=it(52,175,p),P.wait=(P.wait||0)-M;let C=S?l(b+h*2):null;if(P.wait<=0){P.wait=it(.34,.09,p);let I=(e()+e()-1)*it(21,10,p)*le(R/100,.35,2.1);P.see=C&&C.t<1.6?le((p<.3&&C.pts.length>2?t.x:C.x)+I,16,Bt-16):null}if(P.path=C&&C.t<2.2?C.pts:null,A&&(R<it(70,130,p)||!S&&R<60)&&(t.y-x.y)*h>-1){let I=P.aim??=(e()<.5?-1:1)*Hr*(.12+e()*.2),y=P.bank??=e()<.45?e()<.5?-1:1:0,v=y?y>0?2*(Bt-qt)-Bt/2:2*qt-Bt/2:Bt/2+I,T=u?n:0,E=v-t.x,g=T-t.y,w=Math.hypot(E,g),m=.05,_=t.x+t.vx*m,L=t.y+t.vy*m,D=_-E/w*(qt+Tn+3),N=L-g/w*(qt+Tn+3);Math.hypot(x.x-D,x.y-N)<5||P.go>0?(x.max=it(130,235,p),P.go=(P.go>0?P.go:.22)-M,x.tx=_+E/w*8,x.ty=L+g/w*8):(x.tx=D,x.ty=N)}else P.aim=P.bank=void 0,P.go=0,A&&(t.y-x.y)*h<0?(x.tx=t.x+(t.x>Bt/2?-13:13),x.ty=b-h*9):S&&P.see!=null?(x.tx=P.see,x.ty=b):(x.tx=Bt/2+(t.x-Bt/2)*.35,x.ty=b+h*4)}return{H:n,p:t,m:i,meet:l,step:f,play:d,serve:c,get goal(){return s},get still(){return a>2.5?9:r},get hits(){return o}}}function np(n){let e=1,t=1,i=4,s=0,r=0,a=null,o=[0,0],c=0,l=0,f=0,d=[],u=!1,p=0,M=[],P=0,x=It(n.preview?11:Date.now()&65535),h=[{},{}],b={},A=5,S=()=>{o=[0,0],c=0,l=.7,d=[],a.serve(n.preview?-1:1),n.preview&&(a.p.vx=60,a.p.vy=-90)};return{size(R,C,I){let y=a?.H;e=R,t=C;let v=n.preview,T=v?t*.05:t>e?148:t<500?14:132,E=v?t*.05:t<500?14:t>e?60:56,g=!v&&e>t*1.1;this.lay=g;let w=g?e-(t<500?n.edge*2+234:300):t-T-E,m=g?t-T-E:e-(v?e*.18:36),_=le(w/m*100,128,178);i=Math.min(m/100,w/_),_=Math.round(_),g?(s=e/2-i*_/2+(t<500?17:0),r=T+(t-T-E-i*100)/2):(s=(e-i*100)/2,r=T+(t-T-E-i*_)/2),(!a||Math.abs(y-_)>1)&&(a=by(_,x),S())},to(R,C){return this.lay?[s+(a.H-C)*i,r+R*i]:[s+R*i,r+C*i]},from(R,C){return this.lay?[(C-r)/i,a.H-(R-s)/i]:[(R-s)/i,(C-r)/i]},step(R){if(p=Math.max(0,p-R*2.2),c){c+=R,n.preview&&c>2&&S();return}let C=n.preview?.72:le(.18+f*.16+(o[0]-o[1])*.05,.08,1);if(l>0&&(l-=R,l<=0&&a.goal&&(a.serve(a.goal),d=[])),a.play(1,C,R,h[1]),n.preview)a.play(0,.66,R,h[0]);else{let y=a.m[0],v=95*R;if(b.ArrowLeft||b.ArrowRight||b.ArrowUp||b.ArrowDown){let T=(b.ArrowRight?1:0)-(b.ArrowLeft?1:0),E=(b.ArrowDown?1:0)-(b.ArrowUp?1:0);this.lay&&([T,E]=[E,-T]),y.tx=le(y.x+T*v*2.4,Tn,Bt-Tn),y.ty=le(y.y+E*v*2.4,a.H/2+Tn,a.H-Tn)}}if(a.goal&&l<=0&&(o[a.goal>0?0:1]++,l=.9,p=1,o[0]===A||o[1]===A)){c=.001;let y=o[0]===A;y&&f++,n.preview||n.tell?.(y?"You win. It gets quicker next time. Tap to play again":"The computer wins. Tap to play again",9e3);return}a.step(R),a.still>(n.preview?.8:3.5)&&(a.serve(a.p.y>a.H/2?1:-1),n.preview&&(a.p.vy=100,a.p.vx=50),d=[]),d.push([a.p.x,a.p.y]),d.length>16&&d.shift();let I=h[1].path;I?(M=I,P=1):P=Math.max(0,P-R*5)},draw(R){let C=this.lay,I=(C?a.H:100)*i,y=(C?100:a.H)*i,v=i*ai;R.save(),R.shadowColor="rgba(12,13,18,.20)",R.shadowBlur=i*9,R.shadowOffsetX=i*2.4,R.shadowOffsetY=i*3.4,R.fillStyle="#fff",R.beginPath(),R.roundRect?R.roundRect(s,r,I,y,v):R.rect(s,r,I,y),R.fill(),R.restore();let T=(g,w,m,_,L)=>{let[D,N]=this.to(g,w),F=C?Math.PI/2:0;R.beginPath(),R.arc(D,N,m*i,_+F,L+F),R.stroke()},E=(g,w,m,_)=>{R.beginPath(),R.moveTo(...this.to(g,w)),R.lineTo(...this.to(m,_)),R.stroke()};R.strokeStyle="rgba(11,12,13,.16)",R.lineWidth=Math.max(1,i*.4),E(0,a.H/2,Bt,a.H/2),T(Bt/2,a.H/2,13,0,7),T(Bt/2,0,Hr/2,0,Math.PI),T(Bt/2,a.H,Hr/2,Math.PI,Math.PI*2),R.lineCap="butt",R.lineWidth=Math.max(2,i*1.5);for(let[g,w]of[[0,0],[a.H,1]]){R.strokeStyle=p>0&&a.goal===(w?-1:1)?Ft:Mt;let m=g?-.6:.6;E(Bt/2-Hr/2,g+m,Bt/2+Hr/2,g+m)}if(P>0&&!a.goal&&M.length>1){R.globalAlpha=P*.75,R.strokeStyle=Ft,R.lineWidth=Math.max(1,i*.36),R.lineJoin="round",R.beginPath(),M.forEach((w,m)=>m?R.lineTo(...this.to(...w)):R.moveTo(...this.to(...h[1].path?[a.p.x,a.p.y]:w))),R.stroke();let g=M[M.length-1];R.beginPath(),R.arc(...this.to(...g),i*1.3,0,7),R.stroke(),R.globalAlpha=1}for(let g=0;g<d.length-1;g+=2){let w=g/d.length;R.fillStyle=`rgba(11,12,13,${w*w*.13})`,R.beginPath(),R.arc(...this.to(...d[g]),qt*i*it(.5,.95,w),0,7),R.fill()}a.p.y>-qt*1.5&&a.p.y<a.H+qt*1.5&&Nt(R,"disc",...this.to(a.p.x,a.p.y),qt*i,0),a.m.forEach((g,w)=>{let[m,_]=this.to(g.x,g.y);Nt(R,w?"chalk":"plate",m,_,Tn*i,.05),Nt(R,w?"pearl":"steel",m,_,Tn*i*.44,.1)})},down(R,C){if(c){c>.7&&(S(),n.tell?.("",0));return}u=!0,this.move(R,C)},move(R,C){if(n.touch&&!u)return;let[I,y]=this.from(R,C-(n.touch?34:0));a.m[0].tx=I,a.m[0].ty=y},up(){u=!1},key(R,C){b[R]=C,C&&c>.7&&(R==="Enter"||R===" ")&&S()},read:()=>[`${o[0]}\u2013${o[1]}`,"you and the computer, first to 5"],restart(){S()},peek:()=>({score:[...o],puck:[Math.round(a.p.x),Math.round(a.p.y)],me:[Math.round(a.m[0].x),Math.round(a.m[0].y)],level:f,hits:a.hits,done:c})}}function wy(n){let e=n.length,t=n.map(c=>n.map(l=>Math.hypot(c[0]-l[0],c[1]-l[1]))),i=c=>{let l=0;for(let f=0;f<c.length;f++)l+=t[c[f]][c[(f+1)%c.length]];return l};function s(c){let l=-1e-7,f=null;for(let u=0;u<e-1;u++)for(let p=u+2;p<e;p++){if(!u&&p===e-1)continue;let M=c[u],P=c[u+1],x=c[p],h=c[(p+1)%e],b=t[M][x]+t[P][h]-t[M][P]-t[x][h];b<l&&(l=b,f=[u,p])}let d=null;for(let u=1;u<4&&u<e-2;u++)for(let p=0;p<e;p++){let M=c[(p+e-1)%e],P=c[p],x=c[(p+u-1)%e],h=c[(p+u)%e],b=t[M][P]+t[x][h]-t[M][h];for(let A=0;A<e-u-1;A++){let S=c[(p+u+A)%e],R=c[(p+u+A+1)%e],C=Math.min(t[S][P]+t[x][R],t[S][x]+t[P][R])-t[S][R]-b;C<l&&(l=C,d=[p,u,A,t[S][P]+t[x][R]>t[S][x]+t[P][R]])}}if(d){let[u,p,M,P]=d,x=Array.from({length:p},(b,A)=>c[(u+A)%e]),h=Array.from({length:e-p},(b,A)=>c[(u+p+A)%e]);return P&&x.reverse(),h.splice(M+1,0,...x),h}if(f){let u=c.slice(),[p,M]=f;for(let P=p+1,x=M;P<x;P++,x--)[u[P],u[x]]=[u[x],u[P]];return u}return null}let r=c=>{for(let l;l=s(c);)c=l;return c};function a(c,l=Math.random){let f=null,d=1e9;for(let u=0;u<c;u++){let p=f&&u>6?o(f,l):ip(e,l);p=r(p);let M=i(p);M<d-1e-9&&(d=M,f=p)}return f}let o=(c,l)=>{let f=Array.from({length:3},()=>1+(l()*(e-1)|0)).sort((d,u)=>d-u);return[...c.slice(0,f[0]),...c.slice(f[1],f[2]),...c.slice(f[0],f[1]),...c.slice(f[2])]};return{long:i,better:s,best:a,settle:r}}var ip=(n,e)=>{let t=Array.from({length:n},(i,s)=>s);for(let i=n-1;i>0;i--){let s=e()*(i+1)|0;[t[i],t[s]]=[t[s],t[i]]}return t};function Sy(n,e,t,i){let s=[],r=Math.sqrt(e*t/n)*.78;for(let a=0;s.length<n;a++){a>400&&(a=0,r*=.94);let o=[i()*e,i()*t];s.every(c=>Math.hypot(o[0]-c[0],o[1]-c[1])>r)&&s.push(o)}return s}function sp(n){let e=[7,9,11,13,16,20],t=1,i=1,s=[0,0,1,1],r=[],a=null,o=[],c=[0,0],l=0,f=null,d=0,u=n.preview?4:Date.now()&65535,p=!1,M=0,P=9,x=null,h=[],b=0,A=0,S=It(u+1),R=E=>[s[0]+r[E][0]*s[2],s[1]+r[E][1]*s[3]];function C(){let E=n.preview?18:e[d],g=s[2]/s[3];r=Sy(E,g,1,S).map(([w,m])=>[w/g,m]),a=wy(r.map(([w,m])=>[w*g,m])),o=[],l=0,f=null,M=0,b=0,h=[],n.preview?x=ip(E,S):f=a.best(26,S)}let I=(E,g)=>{let w=-1,m=Math.max(26,P*2.4);for(let _=0;_<r.length;_++){let[L,D]=R(_),N=Math.hypot(L-E,D-g);N<m&&(m=N,w=_)}return w};function y(E,g){if(l||E<0)return;let w=o.indexOf(E);w<0?(o.push(E),o.length===r.length&&v()):!g&&w===o.length-1?o.pop():g||(o.length=w+1)}function v(){l=.001;let E=a.long(o),g=a.long(f);A=Math.max(0,(E/g-1)*100);let w=A<.05;w&&(d=Math.min(d+1,e.length-1)),n.tell?.(w?"You found the shortest one. Tap for more pins":`The black loop is ${A<1?A.toFixed(1):Math.round(A)}% shorter. Tap for new pins`.replace(/(\d+(\.\d+)?)% shorter/,()=>{let m=(1-g/E)*100;return`${m<1?m.toFixed(1):Math.round(m)}% shorter`}),12e3)}function T(E,g,w,m,_=!0){let L=(D,N)=>{E.beginPath(),g.forEach(([F,O],k)=>k?E.lineTo(F+D,O+N):E.moveTo(F+D,O+N))};if(E.lineCap=E.lineJoin="round",_)for(let[D,N]of[[2.6,.05],[1.5,.07]])L(m*1.1,m*1.7),E.strokeStyle=`rgba(12,13,18,${N})`,E.lineWidth=m*D,E.stroke();L(0,0),E.strokeStyle=w,E.lineWidth=m,E.stroke()}return{size(E,g){t=E,i=g;let w=n.preview,m=s[2]/s[3],_=w?t*.13:i>t?34:Math.max(60,t*.12),L=w?i*.13:i>t?156:i<500?84:128,D=w?i*.13:i<500?52:84;s=[_,L,t-_*2,i-L-D],P=w?t*.024:le(Math.min(t,i)*.019,10,16),(!r.length||Math.abs(s[2]/s[3]/m-1)>.05)&&C()},step(E){if(l&&(l+=E),!n.preview)return;for(let F of h)F.t+=E/.32;if(h.length&&h[0].t<1||(h=[],M-=E,M>0))return;let g=a.better(x);if(!g){if(f){C();return}f=x,M=3.2;return}let w=(F,O)=>F<O?`${F},${O}`:`${O},${F}`,m=F=>new Set(F.map((O,k)=>w(O,F[(k+1)%F.length]))),_=m(x),L=m(g),D=[..._].filter(F=>!L.has(F)).map(F=>F.split(",").map(Number)),N=[...L].filter(F=>!_.has(F)).map(F=>F.split(",").map(Number));for(let[F,O]of N){let k=D.findIndex(q=>q.includes(F)||q.includes(O));k<0&&(k=0);let W=D.splice(k,1)[0]||[F,O],G=W.includes(F)?F:O,H=G===F?O:F;h.push({keep:G,from:W[0]===G?W[1]:W[0],to:H,t:0,id:w(F,O)})}x=g,M=.1,b++},draw(E){let g=n.preview?Math.max(1.5,t*.008):3;if(n.preview){let w=new Set(h.map(_=>_.id)),m=f?Ft:Mt;x.forEach((_,L)=>{let D=x[(L+1)%x.length];w.has(_<D?`${_},${D}`:`${D},${_}`)||T(E,[R(_),R(D)],m,g)});for(let _ of h){let L=le(_.t),D=L*L*(3-2*L),N=R(_.from),F=R(_.to);T(E,[R(_.keep),[it(N[0],F[0],D),it(N[1],F[1],D)]],m,g)}}else{let w=l?[...o,o[0]]:o,m=w.map(R);if(l>.35&&A>=.05){let _=le((l-.35)/1.3),L=[...f,f[0]].map(R),D=_*(L.length-1),N=L.slice(0,Math.floor(D)+1);if(D%1){let F=L[Math.floor(D)],O=L[Math.floor(D)+1];N.push([it(F[0],O[0],D%1),it(F[1],O[1],D%1)])}m.length>1&&T(E,m,"rgba(11,12,13,.30)",g,!1),T(E,N,Ft,g*1.15)}else m.length&&!l&&m.push(c),m.length>1&&T(E,m,l&&A<.05?Ft:Mt,g)}r.forEach((w,m)=>{let[_,L]=R(m),D=!n.preview&&!l&&m===o[0]&&o.length>1;Nt(E,D?"steel":"black",_,L,P*(n.preview||o.includes(m)||l?1:1.12))})},down(E,g){if(c=[E,g],l){l>.8&&(C(),n.tell?.("",0));return}p=!0,y(I(E,g))},move(E,g){c=[E,g],p&&y(I(E,g),!0)},up(){p=!1,n.touch&&o.length&&!l&&(c=R(o[o.length-1]))},key(E,g){if(!g||l){g&&l>.8&&(E==="Enter"||E===" ")&&C();return}if(E==="ArrowLeft"&&o.length)o.pop(),c=o.length?R(o[o.length-1]):c;else if(E==="ArrowRight"||E==="ArrowUp"||E==="ArrowDown"||E==="Enter"||E===" "){let w=o.length?r[o[o.length-1]]:[0,0],m=-1,_=9;r.forEach((L,D)=>{let N=Math.hypot(L[0]-w[0],L[1]-w[1]);!o.includes(D)&&N<_&&(_=N,m=D)}),y(m),m>=0&&(c=R(m))}},read:()=>l?[A<.05?"Best":`+${A<1?A.toFixed(1):Math.round(A)}%`,A<.05?"nothing shorter found":"longer than it has to be"]:[`${o.length}/${r.length}`,"pins joined"],redo:"New pins",restart(){C(),n.tell?.("",0)},peek:()=>({n:r.length,done:o.length,closed:l,extra:A,level:d,tries:b,xy:r.map((E,g)=>R(g).map(Math.round)),top:f})}}var nu=5.6,Vr=3.4,rp=3.4;function tc(n,e=14){let[t,i,s]=n.lamp,r=Math.cos(s),a=Math.sin(s),o=-1,c=!1,l=[[t,i]],f=[];for(let d=0;d<e;d++){let u=1e9,p=null;r>1e-9&&(u=(n.W-t)/r),r<-1e-9&&(u=Math.min(u,-t/r)),a>1e-9&&(u=Math.min(u,(n.H-i)/a)),a<-1e-9&&(u=Math.min(u,-i/a)),n.m.forEach((A,S)=>{if(S===o)return;let R=Math.cos(A[2]),C=Math.sin(A[2]),I=r*C-a*R;if(Math.abs(I)<1e-6)return;let y=((A[0]-t)*C-(A[1]-i)*R)/I,v=((A[0]-t)*a-(A[1]-i)*r)/I;y>1e-4&&y<u&&Math.abs(v)<nu&&(u=y,p=["m",S])});let M=(A,S,R,C)=>{let I=A-t,y=S-i,v=I*r+y*a,T=I*I+y*y-R*R,E=v*v-T;if(E<0)return;let g=v-Math.sqrt(E);g>1e-4&&g<u&&(u=g,p=C)};for(let A of n.balls)M(A[0],A[1],Vr,["b"]);if(M(...n.goal,rp,["g"]),t+=r*u,i+=a*u,l.push([t,i]),!p||p[0]==="b")break;if(p[0]==="g"){c=!0;break}let P=n.m[p[1]],x=Math.cos(P[2]),h=Math.sin(P[2]),b=2*(r*x+a*h);r=b*x-r,a=b*h-a,o=p[1],f.push(o)}return{pts:l,lit:c,hits:f,dir:[r,a]}}var Ey=(n,e,t)=>{let i=Math.atan2(e[1]-n[1],e[0]-n[0]),s=Math.atan2(t[1]-e[1],t[0]-e[0]);return(i+s)/2},ec=(n,e,t)=>{let i=t[0]-e[0],s=t[1]-e[1],r=le(((n[0]-e[0])*i+(n[1]-e[1])*s)/(i*i+s*s));return Math.hypot(n[0]-e[0]-i*r,n[1]-e[1]-s*r)};function Ty(n,e,t,i){for(let s=0;s<4e3;s++){let r=e>n,a=r?[it(.2,.8,i())*n,0,Math.PI/2]:[0,it(.2,.8,i())*e,0],o=[[a[0],a[1]]],c=!0;for(let P=0;P<=t&&c;P++){c=!1;for(let x=0;x<40;x++){let h;if(P)h=[it(9,n-9,i()),it(9,e-9,i())];else{let S=it(.3,.85,i());h=r?[a[0],S*e]:[S*n,a[1]]}let b=o[o.length-1];if(!(Math.hypot(h[0]-b[0],h[1]-b[1])<34)){if(P){let S=o[o.length-2],R=Math.atan2(b[1]-S[1],b[0]-S[0]),C=Math.atan2(h[1]-b[1],h[0]-b[0]),I=Math.abs(Math.atan2(Math.sin(C-R),Math.cos(C-R)));if(I<.75||I>2.5)continue}if(!(o.some((S,R)=>R&&R<o.length-1&&ec(S,b,h)<13)||o.slice(0,-1).some((S,R)=>ec(h,S,o[R+1])<13))){o.push(h),c=!0;break}}}}if(!c)continue;let l=o[t+1],f=o.slice(1,-1).map((P,x)=>[P[0],P[1],Ey(o[x],P,o[x+2])]),d=[],u=o.slice(1).map((P,x)=>[o[x],P]),p=P=>u.every(([x,h])=>ec(P,x,h)>Vr+3.2)&&f.every(x=>Math.hypot(x[0]-P[0],x[1]-P[1])>nu+Vr+2.5)&&d.every(x=>Math.hypot(x[0]-P[0],x[1]-P[1])>Vr*2+2)&&Math.hypot(l[0]-P[0],l[1]-P[1])>13&&P[0]>6&&P[1]>6&&P[0]<n-6&&P[1]<e-6;for(let P=0;P<f.length-1&&c;P++)for(let x=P+2;x<=f.length;x++){let h=f[P],b=x===f.length?l:f[x];if(d.some(S=>ec(S,h,b)<Vr*.6))continue;let A=!1;for(let S=0;S<30&&!A;S++){let R=it(.25,.75,i()),C=[it(h[0],b[0],R),it(h[1],b[1],R)];p(C)&&(d.push(C),A=!0)}!A&&x===f.length&&(c=!1)}if(!c)continue;for(let P=0;P<60&&d.length<t+2;P++){let x=[it(7,n-7,i()),it(7,e-7,i())];p(x)&&d.push(x)}let M={W:n,H:e,lamp:a,m:f,balls:d,goal:l,answer:f.map(P=>P[2])};if(tc(M).lit){for(let P=0;P<40;P++)if(M.m.forEach((x,h)=>{x[2]=M.answer[h]+(i()<.5?-1:1)*it(.35,1.2,i())}),!tc(M).lit)return M}}return null}function ap(n){let e=[1,2,3,3,4,4,5],t=1,i=1,s=4,r=0,a=0,o=null,c=0,l=-1,f=0,d=0,u=0,p=0,M=0,P=0,x=null,h=null,b=It(n.preview?8:Date.now()&65535);function A(){o=null;for(let v=n.preview?3:e[Math.min(c,e.length-1)];!o;v=Math.max(1,v-1))o=Ty(S.W,S.H,v,b);u=0,d=0,l=-1,p=0,P=0,x=o.m.map(v=>v[2]),h=tc(o)}let S={W:100,H:100},R=(v,T)=>[r+v*s,a+T*s],C=(v,T)=>{let E=-1,g=15;return o.m.forEach((w,m)=>{let _=Math.hypot(w[0]-(v-r)/s,w[1]-(T-a)/s);_<g&&(g=_,E=m)}),E},I=v=>{let T=o.m[v],E=o.answer[v],g=Math.atan2(Math.sin(T[2]-E),Math.cos(T[2]-E));Math.abs(g)<.022?T[2]=E:Math.abs(Math.abs(g)-Math.PI)<.022&&(T[2]=E+Math.PI)};return{size(v,T){t=v,i=T;let E=n.preview,g=E?0:i>t?14:Math.max(24,t*.05),w=E?0:i>t?148:i<500?14:132,m=E?0:i<500?14:56,_=!E&&i<500?Math.max(g,n.edge+117):g,L=t-_*2,D=i-w-m,N=Math.min(L,D)/100,F=Math.round(Math.min(L/N,190)),O=Math.round(Math.min(D/N,190)),k=o&&Math.abs(F-S.W)<3&&Math.abs(O-S.H)<3;s=Math.min(L/F,D/O),r=(t-F*s)/2+(!E&&i<500?17:0),a=w+(D-O*s)/2,k||(S.W=F,S.H=O,A())},step(v){if(M+=v,n.preview&&!u){P+=v;let T=Math.floor(P/1.7),E=le((P-T*1.7)/1.25);if(T<o.m.length){let g=E*E*(3-2*E),w=Math.atan2(Math.sin(o.answer[T]-x[T]),Math.cos(o.answer[T]-x[T]));o.m[T][2]=x[T]+w*g+Math.sin(E*Math.PI)*.12*(1-E)}}h=tc(o),d+=((h.lit?1:0)-d)*(1-Math.exp(-v*(h.lit?7:10))),h.lit&&l<0&&!u&&(u=.001,n.preview||(c++,n.tell?.(c<e.length?"There it is. Tap for the next one":"There it is. Tap for another",9e3))),u&&(u+=v,n.preview&&u>3.2&&A())},draw(v){let{m:T,balls:E,goal:g}=o;v.fillStyle="#1b1d20",n.preview?v.fillRect(0,0,t,i):v.fillRect(r,a,o.W*s,o.H*s),v.save(),n.preview||(v.beginPath(),v.rect(r,a,o.W*s,o.H*s),v.clip());let[w,m]=R(...g),_=rp*s;if(d>.01){let G=_*14;v.globalAlpha=d,Dd(v,w,m,G),v.globalAlpha=1}v.lineJoin="miter",v.lineCap="butt";for(let[G,H]of[[10,.01],[8,.014],[6.2,.02],[4.6,.028],[3.2,.04],[2.1,.065],[1.3,.12]])v.strokeStyle=`rgba(255,255,255,${H})`,v.lineWidth=s*G,v.lineJoin="round",v.beginPath(),h.pts.forEach((q,$)=>$?v.lineTo(...R(...q)):v.moveTo(...R(...q))),v.stroke();let L=Vr*s;for(let G of E)Nt(v,"stone",...R(...G),L);Nt(v,"pearl",w,m,_),d>.01&&(v.globalAlpha=d,Kt(v,"lamp",w,m,_),v.globalAlpha=1);for(let G=0;G<T.length;G++)y(v,T[G],G===l||!n.preview&&!n.touch&&G===p&&l<0);v.strokeStyle="#fff",v.lineWidth=Math.max(1.4,s*.62),v.lineCap="round",v.beginPath(),h.pts.forEach((G,H)=>H?v.lineTo(...R(...G)):v.moveTo(...R(...G))),v.stroke();let D=h.pts[h.pts.length-1];if(!h.lit){let[G,H]=R(...D),q=v.createRadialGradient(G,H,0,G,H,s*4);q.addColorStop(0,"rgba(255,255,255,.5)"),q.addColorStop(1,"rgba(255,255,255,0)"),v.fillStyle=q,v.fillRect(G-s*4,H-s*4,s*8,s*8)}for(let G=0;G<T.length;G++)Kt(v,"steel",...R(T[G][0],T[G][1]),s*1.15);v.fillStyle="#e4e5e6";let[N,F,O]=o.lamp,[k,W]=R(N,F);v.save(),v.translate(k,W),v.rotate(O),v.fillRect(-s,-s*2.6,s*3.4,s*5.2),v.restore(),v.restore()},down(v,T){if(u){u>.5&&(A(),n.tell?.("",0));return}if(l=C(v,T),l>=0){p=l;let E=o.m[l];f=[Math.atan2(T-a-E[1]*s,v-r-E[0]*s),E[2]],this.last=[v,T]}},move(v,T){if(l<0){let F=C(v,T);F>=0&&(p=F);return}let E=o.m[l],g=r+E[0]*s,w=a+E[1]*s,m=v-g,_=T-w;if(Math.hypot(m,_)<7){f=[Math.atan2(_,m),E[2]];return}let D=Math.atan2(_,m),N=Math.atan2(Math.sin(D-f[0]),Math.cos(D-f[0]));E[2]=f[1]+N,I(l)},up(){l=-1},key(v,T){if(T){if(u){(v==="Enter"||v===" ")&&A();return}v==="Enter"||v===" "||v==="ArrowUp"||v==="ArrowDown"?p=(p+(v==="ArrowUp"?o.m.length-1:1))%o.m.length:(o.m[p][2]+=v==="ArrowLeft"?-.012:.012,I(p))}},dark:!0,read:()=>[`${c+(u?0:1)}`,u?"lit":`room. ${o.m.length} ${o.m.length===1?"mirror":"mirrors"} to turn`],redo:"New room",restart(){A(),n.tell?.("",0)},peek:()=>({level:c,lit:h.lit,won:u,m:o.m.map(v=>[...R(v[0],v[1]).map(Math.round),+v[2].toFixed(3)]),answer:o.answer,s})};function y(v,[T,E,g],w){let[m,_]=R(T,E),L=nu*s,D=Math.max(2,s*1.05);v.save(),v.translate(m,_),w&&(v.strokeStyle="rgba(255,255,255,.4)",v.lineWidth=1,v.beginPath(),v.arc(0,0,L*1.35,0,7),v.stroke()),v.save(),v.translate(s*.9,s*1.5),v.rotate(g),v.lineCap="round";for(let[O,k]of[[3.2,.05],[2,.09],[1.1,.12]])v.strokeStyle=`rgba(12,13,18,${k})`,v.lineWidth=D*O,v.beginPath(),v.moveTo(-L,0),v.lineTo(L,0),v.stroke();v.restore(),v.rotate(g);let N=Math.cos(g)>=0?1:-1,F=v.createLinearGradient(0,-D/2*N,0,D/2*N);for(let[O,k]of[[0,"#f4f5f6"],[.35,"#c9cbce"],[.55,"#8d9094"],[.8,"#54575b"],[1,"#9a9da0"]])F.addColorStop(O,k);v.fillStyle=F,v.fillRect(-L,-D/2,L*2,D),v.fillStyle="#e4e5e6",v.fillRect(-L-D*.35,-D*.7,D*.7,D*1.4),v.fillRect(L-D*.35,-D*.7,D*.7,D*1.4),v.restore()}}var Fa=" abcdefghijklmnopqrstuvwxyz.,\u2019",an=Fa.length,$n=14,Zi=10,Fn=144,ys=$n*Zi,Da=an*Zi+ys*Fn+Fn+Fn*an+an,Ay=ti.flatMap(n=>n.text).join(" ").toLowerCase().replace(/[“”"()$%]/g,"").replace(/[?!:;]/g,".").replace(/[^a-z.,’ ]+/g," ").replace(/ +/g," ").replace(/ ([.,])/g,"$1"),Gr=Uint8Array.from(Ay,n=>Fa.indexOf(n));function Ry(n){let e=It(n),t=new Float32Array(Da),i=new Float32Array(Da),s=new Float32Array(Da),r=new Float32Array(Da),a=new Float32Array(ys),o=new Float32Array(Fn),c=new Float32Array(Fn),l=new Float32Array(ys),f=new Float32Array(an),d=an*Zi,u=d+ys*Fn,p=u+Fn,M=p+Fn*an,P=0,x=0,h=new Uint8Array($n);for(let S=0;S<d;S++)t[S]=yn(e)*.5;for(let S=d;S<u;S++)t[S]=yn(e)*.14;for(let S=p;S<M;S++)t[S]=yn(e)*.05;function b(S,R,C=1){for(let v=0;v<$n;v++){let T=S[R+v]*Zi;for(let E=0;E<Zi;E++)a[v*Zi+E]=t[T+E]}for(let v=0;v<Fn;v++){let T=t[u+v],E=d+v*ys;for(let g=0;g<ys;g++)T+=t[E+g]*a[g];o[v]=Math.tanh(T)}let I=-1e9;for(let v=0;v<an;v++){let T=t[M+v],E=p+v*Fn;for(let g=0;g<Fn;g++)T+=t[E+g]*o[g];f[v]=T/C,f[v]>I&&(I=f[v])}let y=0;for(let v=0;v<an;v++)y+=f[v]=Math.exp(f[v]-I);for(let v=0;v<an;v++)f[v]/=y;return f}function A(S=32){r.fill(0);for(let y=0;y<S;y++){let v=e()*(Gr.length-$n-1)|0,T=Gr[v+$n];for(let g=0;g<$n;g++)h[g]=e()<.01?e()*an|0:Gr[v+g];b(h,0);let E=0;for(let g=1;g<an;g++)f[g]>f[E]&&(E=g);x+=((E===T?1:0)-x)*.0012,c.fill(0);for(let g=0;g<an;g++){let w=(f[g]-(g===T?1:0))/S,m=p+g*Fn;r[M+g]+=w;for(let _=0;_<Fn;_++)r[m+_]+=w*o[_],c[_]+=w*t[m+_]}l.fill(0);for(let g=0;g<Fn;g++){let w=c[g]*(1-o[g]*o[g]),m=d+g*ys;r[u+g]+=w;for(let _=0;_<ys;_++)r[m+_]+=w*a[_],l[_]+=w*t[m+_]}for(let g=0;g<$n;g++){let w=h[g]*Zi;for(let m=0;m<Zi;m++)r[w+m]+=l[g*Zi+m]}}P++;let R=1-.9**P,C=1-.99**P,I=.008/(1+P/1200);for(let y=0;y<Da;y++)i[y]=i[y]*.9+r[y]*.1,s[y]=s[y]*.99+r[y]*r[y]*.01,t[y]-=I*i[y]/R/(Math.sqrt(s[y]/C)+1e-6)}return{guess:b,lesson:A,get t(){return P},get right(){return x},rnd:e}}var op=(n,e)=>{for(let t=0;t<an;t++)if(e-=n[t],e<=0)return t;return 0};function lp(n){let e=1,t=1,i,s,r=new Float32Array(an),a=new Float32Array(an),o=0,c=3,l,f=0,d=-1,u=[],p=-1,M=0,P=[0,100,1e3,5e3],x=.35,h=["Before any lessons","After 100 lessons","After 1,000","After 5,000"],b=()=>{let w=i.rnd()*(Gr.length-400)|0;for(;Gr[w+$n-1];)w++;return[...Gr.subarray(w,w+$n)]},A=0;function S(){i=Ry(c++),s=b(),A=$n,l=[],f=0,d=-1,o=0,M=0,C()}let R=()=>x+.35*Math.exp(-i.t/500),C=()=>{if(r.set(i.guess(s,s.length-$n,R())),s[s.length-1]===0&&r[0]<1){let w=1/(1-r[0]);r[0]=0;for(let m=1;m<an;m++)r[m]*=w}},I=w=>w.map(m=>Fa[m]).join(""),y=()=>I(s.slice(A));function v(w){let m=b();for(let L=0;L<w+14;L++)m.push(op(i.guess(m,m.length-$n,R()),i.rnd()));let _=I(m.slice($n)).trim().slice(0,w);return _.slice(0,Math.max(_.lastIndexOf(" "),w*.7|0))}S();let T=(w,m)=>{w.font=`400 ${m}px Newsreader,Georgia,serif`,w.textBaseline="alphabetic",w.textAlign="left"};function E(w,m,_){let L=[],D="";for(let N of m.split(" ")){let F=D?D+" "+N:N;for(D&&w.measureText(F).width>_?(L.push(D),D=N):D=F;w.measureText(D).width>_&&D.length>1;){let O=D.length-1;for(;O>1&&w.measureText(D.slice(0,O)).width>_;)O--;L.push(D.slice(0,O)),D=D.slice(O)}}return L.push(D),L}let g=()=>{let w=t>e,m=w?20:Math.max(40,e*.09),_=e-m*2,L=t-(t<500?58:96),D=w?27:t<500?25:le(e*.029,28,46);return{tall:w,x:m,wide:_,barY:L,size:D}};return{size(w,m){e=w,t=m},step(w){let m=performance.now(),_=n.preview?2.2:8;for(;performance.now()-m<_&&(!n.preview&&f<P.length&&i.t>=P[f]&&l.push([h[f++],v(150)]),i.lesson(n.preview?12:32),!(n.preview&&i.t%3===0)););M=Math.max(0,M-w),o+=w;let L=d>=0?0:n.preview?.05:.07;if(o>L&&!(M>0&&d<0)){o=0;let D=d>=0?d:op(r,i.rnd());d>=0&&(M=.45),d=-1,(D||s[s.length-1])&&s.push(D),s.length>440&&(s.splice(0,60),A=Math.max(0,A-60))}C();for(let D=0;D<an;D++)a[D]+=(r[D]-a[D])*(1-Math.exp(-w*14));n.preview&&i.t>9e3&&S()},draw(w){if(n.preview){let de=e*.088,j=e*.09,fe=de*1.24,ve=7;T(w,de);let Te=E(w,y(),e*.82),ge=Math.max(0,Te.length-ve),je=t*.5-ve*fe/2+de*.95;w.fillStyle=Mt,Te.slice(ge).forEach((Y,$e,ze)=>{w.globalAlpha=$e===ze.length-1?1:.28+.72*($e+1)/ze.length,w.fillText(Y,j,je+$e*fe)}),w.globalAlpha=1;let Ge=Te[Te.length-1];w.fillStyle=Ft,w.fillRect(j+w.measureText(Ge).width+(s[s.length-1]===0?de*.24:de*.05),je+(Te.length-ge-1)*fe-de*.74,Math.max(1.5,de*.07),de*.95);return}let{tall:m,x:_,wide:L,barY:D,size:N}=g(),F=m?150:t<500?122:Math.max(150,t*.19),O=m?17:t<500?16:le(e*.0145,17,23),k=m?13:15,W=t<500?0:l.length;for(let de=0;de<W;de++){Qt(w,l[de][0],_,F,k,$i),T(w,O),w.fillStyle="rgba(11,12,13,.62)";let j=E(w,l[de][1],m?L:L-210).slice(0,m?t<720?1:2:1);m?(j.forEach((fe,ve)=>w.fillText(fe,_,F+22+ve*O*1.25)),F+=22+j.length*O*1.25+14):(w.fillText(j[0],_+210,F+1),F+=O*1.95)}let G=N*1.22,H=F+(W?m?10:18:0),q=Math.max(1,Math.floor((D-(t<500?34:64)-H)/G));Qt(w,"Now",_,H,k,$i),T(w,N);let $=E(w,y(),L),z=$.slice(-Math.min(q,m?7:4)),X=H+N*1.12;z.forEach((de,j)=>{w.fillStyle=Mt,w.globalAlpha=j===z.length-1?1:.35+.5*(j+1)/z.length,w.fillText(de,_,X+j*G)}),w.globalAlpha=1;let Q=z[z.length-1];w.fillStyle=Ft,w.fillRect(_+w.measureText(Q).width+(s[s.length-1]===0?N*.24:N*.05),X+(z.length-1)*G-N*.74,3,N*.95),u=[];let re=m?15:an,ne=L/re,pe=Math.ceil(an/re),ye=t<500||m?26:52,me=ye+28;for(let de=0;de<an;de++){let j=_+(de%re+.5)*ne,fe=D-(pe-1-(de/re|0))*me,ve=a[de],Te=ve===Math.max(...a);w.fillStyle=Te?Ft:de===p?Mt:"rgba(11,12,13,.80)",w.fillRect(j-ne*.28,fe-Math.max(1.5,ve*ye),ne*.56,Math.max(1.5,ve*ye)),Qt(w,de?Fa[de]:"\u2423",j,fe+19,m?15:16,de===p?Mt:$i,"center"),u.push([j,fe,ne,me])}},hit(w,m){return u.findIndex(([_,L,D,N])=>Math.abs(w-_)<D/2&&m>L-N+24&&m<L+28)},down(w,m){let _=this.hit(w,m);_>=0&&(d=_)},move(w,m){p=n.touch?-1:this.hit(w,m)},out(){p=-1},up(){},type(w){let m=Fa.indexOf(w.toLowerCase()==="'"?"\u2019":w.toLowerCase());return m<0?!1:(s.push(m),M=1.1,C(),!0)},read:()=>[`${Math.round(i.right*100)}%`,`of next letters guessed right, after ${i.t.toLocaleString("en-US")} lessons`],redo:"Start over",restart:S,peek:()=>({t:i.t,right:i.right,text:y().slice(-60),sure:Math.max(...a),past:l.length,cells:u.length})}}var iu=(()=>{let e=[.45,.1625,-.275,-.012500000000000011,-.225,-.1625,.049999999999999996,.012500000000000011];return Float64Array.from([0,1,2,3,4,5,6,7,1,0,7,6,5,4,3,2,2,7,0,5,6,3,4,1,3,6,5,0,7,2,1,4,4,5,6,7,0,1,2,3,5,4,3,2,1,0,7,6,6,3,4,1,2,7,0,5,7,2,1,4,3,6,5,0],t=>e[t]/(1-.3*.3))})(),[_s,Ms,bs,ws,Ss,Es,Ts,As]=iu;function Cy(n,e){let t=n+1,i=t*(e+1)*2,s=n*e,r=new Float64Array(s).fill(1),a=new Float64Array(s),o=new Float64Array(i),c=new Float64Array(i),l=new Float64Array(i),f=new Float64Array(i),d=new Float64Array(i),u=new Float64Array(i),p=new Float64Array(i),M=new Uint8Array(i),P=new Uint8Array(s),x=new Float64Array(s),h=new Float64Array(s),b=new Float64Array(8),A=(C,I)=>{let y=C/n|0,v=(y*t+C-y*n)*2;b[0]=I[v],b[1]=I[v+1],b[2]=I[v+2],b[3]=I[v+3];let T=v+t*2;return b[6]=I[T],b[7]=I[T+1],b[4]=I[T+2],b[5]=I[T+3],v};function S(C,I){I.fill(0);for(let y=0;y<s;y++){let v=A(y,C),T=v+t*2,E=a[y],g=b[0]*E,w=b[1]*E,m=b[2]*E,_=b[3]*E,L=b[4]*E,D=b[5]*E,N=b[6]*E,F=b[7]*E;I[v]+=_s*g+Ms*w+bs*m+ws*_+Ss*L+Es*D+Ts*N+As*F,I[v+1]+=Ms*g+_s*w+As*m+Ts*_+Es*L+Ss*D+ws*N+bs*F,I[v+2]+=bs*g+As*w+_s*m+Es*_+Ts*L+ws*D+Ss*N+Ms*F,I[v+3]+=ws*g+Ts*w+Es*m+_s*_+As*L+bs*D+Ms*N+Ss*F,I[T+2]+=Ss*g+Es*w+Ts*m+As*_+_s*L+Ms*D+bs*N+ws*F,I[T+3]+=Es*g+Ss*w+ws*m+bs*_+Ms*L+_s*D+As*N+Ts*F,I[T]+=Ts*g+ws*w+Ss*m+Ms*_+bs*L+As*D+_s*N+Es*F,I[T+1]+=As*g+bs*w+Ms*m+Ss*_+ws*L+Ts*D+Es*N+_s*F}for(let y=0;y<i;y++)M[y]&&(I[y]=0)}function R(C,I){p.fill(0);for(let T=0;T<s;T++){a[T]=.002+.998*r[T]**3;let E=T/n|0,g=(E*t+T-E*n)*2,w=g+t*2,m=a[T]*iu[0];for(let _=0;_<4;_++)p[g+_]+=m,p[w+_]+=m}S(o,u);let y=0;for(let T=0;T<i;T++)l[T]=M[T]?0:c[T]-u[T],f[T]=l[T]/p[T],d[T]=f[T],y+=l[T]*f[T];let v=0;for(;v<C&&y>1e-12;v++){S(d,u);let T=0;for(let m=0;m<i;m++)T+=d[m]*u[m];let E=y/T,g=0;for(let m=0;m<i;m++)o[m]+=E*d[m],l[m]-=E*u[m],f[m]=l[m]/p[m],g+=l[m]*f[m];let w=g/y;y=g;for(let m=0;m<i;m++)d[m]=f[m]+w*d[m];if(v%4===3&&performance.now()>I)break}return v}return{nx:n,ny:e,x:r,u:o,set(C,I,y=.42){c.fill(0),M.fill(0),P.fill(0);let v=le(Math.round(y*e),2,e-3);for(let T=0;T<n;T++)P[v*n+T]=1;for(let T=0;T<=n;T++)c[(v*t+T)*2+1]=1.6/n;for(let[T,E,g]of C){let w=le(Math.round(T*n),1,n-1),m=le(Math.round(E*e),1,e-1);for(let _=-1;_<=1;_++)for(let L=-1;L<=1;L++){let D=((m+_)*t+w+L)*2;g?M[D]=M[D+1]=1:c[D+1]+=.5/9}for(let _=-2;_<2;_++)for(let L=-2;L<2;L++)w+L>=0&&w+L<n&&m+_>=0&&m+_<e&&Math.hypot(L+.5,_+.5)<2&&(P[(m+_)*n+w+L]=1)}for(let T=0;T<i;T++)M[T]&&(o[T]=0);I&&(r.fill(1),o.fill(0))},loosen(C){let I=0;for(let y=0;y<s;y++)I+=r[y];I/=s;for(let y=0;y<s;y++)r[y]=it(r[y],I,C)},step(C,I,y){let v=performance.now();R(I,v+y);let T=0;for(let m=0;m<s;m++){A(m,o);let _=0;for(let L=0;L<8;L++){let D=0;for(let N=0;N<8;N++)D+=iu[L*8+N]*b[N];_+=D*b[L]}x[m]=3*r[m]*r[m]*_,x[m]>T&&(T=x[m])}for(let m=0;m<e;m++)for(let _=0;_<n;_++){let L=0,D=0;for(let F=Math.max(0,m-1);F<=Math.min(e-1,m+1);F++)for(let O=Math.max(0,_-1);O<=Math.min(n-1,_+1);O++){let k=1.8-Math.hypot(O-_,F-m),W=F*n+O;k>0&&(L+=k*r[W]*x[W],D+=k)}let N=m*n+_;h[N]=Math.sqrt(L/D/r[N]/(T||1))}let E=0,g=1e3,w=(m,_)=>P[m]?1:le(r[m]*h[m]/_,Math.max(.02,r[m]-.1),Math.min(1,r[m]+.1));for(let m=0;m<34;m++){let _=(E+g)/2,L=0;for(let D=0;D<s;D++)L+=w(D,_);L>C*s?E=_:g=_}for(let m=0;m<s;m++)r[m]=w(m,g);return performance.now()-v}}}function cp(n){let e=1,t=1,i=1,s=null,r=null,a=[0,0,1,1],o=[],c=-1,l=null,f=1,d=.22,u=0,p=!1,M=.7,P=n.preview?.2:.22,x=n.preview,h=()=>x?[[.09,.88,1],[.91,.88,1],[.5,.76]]:p?[[.09,.8,1],[.91,.8,1],[.5,.64]]:[[.06,.9,1],[.94,.9,1],[.34,.68],[.6,.68]],b=I=>s.set(o,I,M);function A(){o=h(),M=x?.8:p?.66:.7,f=1,u=0,d=P,b(!0)}let S=(I,y)=>[le((I-a[0])/a[2],.03,.97),le((y-a[1])/a[3],.04,.96)],R=(I,y)=>o.findIndex(([v,T])=>Math.hypot(a[0]+v*a[2]-I,a[1]+T*a[3]-y)<30),C=()=>a[1]+M*a[3];return{size(I,y,v){let T=p;e=I,t=y,i=v,p=t>e;let E=x?t*.05:p?136:Math.min(104,t*.24),g=x?t*.05:p?92:62,w=x||p?0:Math.max(24,e*.05);if(a=[w,E,e-w*2,t-E-g],s&&T===p)return;let m=x?2500:n.touch?2300:4200,_=Math.sqrt(a[2]*a[3]/m),L=Math.round(a[2]/_),D=Math.round(a[3]/_);r?.dispose(),s=Cy(L,D),r=ni(L+2,D+2),A()},step(I){if(u+=I,f+=(d-f)*(1-Math.exp(-I*.8)),x){let y=.5+.32*Math.sin(Math.max(0,u-7)*.26);Math.abs(y-o[2][0])>.02&&(o[2]=[y,.76],b(),s.loosen(.02))}s.step(f,x?14:34,x?2:7)},draw(I){let{nx:y,ny:v,x:T}=s,E=r.v,g=y+2;E.fill(0);for(let L=0;L<v;L++)for(let D=0;D<y;D++)E[(L+1)*g+D+1]=T[L*y+D];let w=a[2]/y,m=a[3]/v;r.paint(I,a[0]-w,a[1]-m,a[2]+w*2,a[3]+m*2,i,{deep:w*1.4,lo:.34,hi:.98,far:w*.9});let _=x?e*.032:n.touch?13:15;for(let[L,D,N]of o)Nt(I,N?"steel":"pearl",a[0]+L*a[2],a[1]+D*a[3],_)},down(I,y){c=R(I,y),c<0&&Math.abs(y-C())<16&&(c=-2),l=[I,y,!1]},move(I,y){if(l&&(Math.hypot(I-l[0],y-l[1])>6&&(l[2]=!0),!(!l[2]||c===-1))){if(c===-2){let v=M;if(M=le((y-a[1])/a[3],.12,.9),Math.abs(M-v)<.004){M=v;return}}else{let[v,T]=S(I,y);o[c]=[v,T,o[c][2]]}b(),s.loosen(.06),f=Math.max(f,d+.05)}},up(){if(l&&!l[2]){let I=o.filter(y=>!y[2]).length;c>=0?!o[c][2]&&I>1&&o.splice(c,1):I<7&&o.push(S(l[0],c===-2?C()-12:l[1])),b(),s.loosen(.5),f=Math.min(1,d+.25)}c=-1,l=null},more:()=>[[`Keep ${Math.round(d*100)}%`,()=>{d=d===.22?.35:d===.35?.15:.22,d>f&&s.loosen(.4)}]],read:()=>{let I=o.filter(y=>!y[2]).length;return[`${Math.round(f*100)}%`,`of the block left, holding a road and ${I} ${I===1?"weight":"weights"}`]},restart:A,dispose(){r?.dispose()},peek:()=>({keep:f,nx:s.nx,ny:s.ny,balls:o.length,road:M,left:s.x.reduce((I,y)=>I+y,0)/s.x.length})}}var Rs=.1;function Py(n,e,t=.512){let i=n*e,s=()=>Array.from({length:9},()=>new Float32Array(i)),r=s(),a=s(),o=new Float32Array(i).fill(Rs),c=new Float32Array(i),l=new Uint8Array(i),f=new Uint8Array(i),d={fx:0,fy:0},u=4/9,p=1/9,M=1/36,P=[0,3,4,1,2,7,8,5,6],x=[0,1,0,-1,0,1,-1,-1,1],h=[0,0,1,0,-1,1,1,-1,-1],b=[0,-1,-n,1,n,-1-n,1-n,1+n,n-1],A=(R,C,I,y)=>{let v=1-1.5*(I*I+y*y);R[0][C]=u*v;for(let T=1;T<9;T++){let E=3*(x[T]*I+h[T]*y);R[T][C]=(T<5?p:M)*(v+E+E*E/2)}};for(let R=0;R<i;R++)A(r,R,Rs,0),A(a,R,Rs,0);function S(){let[R,C,I,y,v,T,E,g,w]=r,[m,_,L,D,N,F,O,k,W]=a,G=[0,0,0,0,0,0,0,0,0],H=0,q=0;for(let z=1;z<e-1;z++)for(let X=1,Q=z*n+1;X<n-1;X++,Q++){if(l[Q])continue;let re=R[Q],ne,pe,ye,me,de,j,fe,ve;if(f[Q]){for(let Me=1;Me<9;Me++)if(l[Q+b[Me]]){let be=r[P[Me]][Q];G[Me]=be,H-=2*be*x[Me],q-=2*be*h[Me]}else G[Me]=r[Me][Q+b[Me]];ne=G[1],pe=G[2],ye=G[3],me=G[4],de=G[5],j=G[6],fe=G[7],ve=G[8]}else ne=C[Q-1],pe=I[Q-n],ye=y[Q+1],me=v[Q+n],de=T[Q-1-n],j=E[Q+1-n],fe=g[Q+1+n],ve=w[Q-1+n];let Te=re+ne+pe+ye+me+de+j+fe+ve,ge=(ne+de+ve-ye-j-fe)/Te,je=(pe+de+j-me-fe-ve)/Te,Ge=1-1.5*(ge*ge+je*je),Y=Te*p,$e=Te*M,ze=3*ge,V=3*je,U=ze+V,K=ze-V,te=ze*ze/2,he=V*V/2,_e=U*U/2,Se=K*K/2;o[Q]=ge,c[Q]=je;let oe=Y*(Ge+ze+te),ue=Y*(Ge+V+he),Pe=Y*(Ge-ze+te),Ue=Y*(Ge-V+he),Ae=$e*(Ge+U+_e),Ee=$e*(Ge-K+Se),ke=$e*(Ge-U+_e),He=$e*(Ge+K+Se),Je=ne-oe+ye-Pe+de-Ae+j-Ee+fe-ke+ve-He,Z=pe-ue+me-Ue+de-Ae+j-Ee+fe-ke+ve-He,Re=de-Ae-j+Ee+fe-ke-ve+He,ce=1/(.5*(t+Math.sqrt(t*t+.55*Math.sqrt(Je*Je+Z*Z+2*Re*Re)/Te)));m[Q]=re+(Te*u*Ge-re)*ce,_[Q]=ne+(oe-ne)*ce,L[Q]=pe+(ue-pe)*ce,D[Q]=ye+(Pe-ye)*ce,N[Q]=me+(Ue-me)*ce,F[Q]=de+(Ae-de)*ce,O[Q]=j+(Ee-j)*ce,k[Q]=fe+(ke-fe)*ce,W[Q]=ve+(He-ve)*ce}for(let z=0;z<n;z++)A(a,z,Rs,0),A(a,i-n+z,Rs,0);for(let z=1;z<e-1;z++){let X=z*n;A(a,X,Rs,0);for(let Q=0;Q<9;Q++)a[Q][X+n-1]=a[Q][X+n-2];o[X+n-1]=o[X+n-2],c[X+n-1]=c[X+n-2]}d.fx=H,d.fy=q;let $=r;r=a,a=$}return{W:n,H:e,ux:o,uy:c,solid:l,out:d,step:S,fill(R){let C=l.slice();l.fill(0);for(let I=2;I<e-2;I++)for(let y=3;y<n-3;y++){let v=!1;for(let T=0,E=R.length-1;T<R.length;E=T++){let[g,w]=R[T],[m,_]=R[E];w>I!=_>I&&y<(m-g)*(I-w)/(_-w)+g&&(v=!v)}v&&(l[I*n+y]=1)}for(let I=n+1;I<i-n-1;I++){l[I]?o[I]=c[I]=0:C[I]&&(A(r,I,0,0),A(a,I,0,0)),f[I]=0;for(let y=1;y<9;y++)l[I+b[y]]&&(f[I]=1)}},at(R,C){R=le(R,0,n-1.001),C=le(C,0,e-1.001);let I=R|0,y=C|0,v=R-I,T=C-y,E=y*n+I,g=(1-v)*(1-T),w=v*(1-T),m=(1-v)*T,_=v*T;return[o[E]*g+o[E+1]*w+o[E+n]*m+o[E+n+1]*_,c[E]*g+c[E+1]*w+c[E+n]*m+c[E+n+1]*_]}}}var Iy=Array.from({length:60},(n,e)=>{let t=e<30?1:-1,i=e<30?e/30:(60-e)/30,s=(1-Math.cos(i*Math.PI))/2,r=5*.17*(.2969*Math.sqrt(s)-.126*s-.3516*s*s+.2843*s**3-.1036*s**4)+.006,a=.07*Math.sin(Math.PI*s);return[s-.42,-a-t*r]}),su={Wing:[Iy,.1],Ball:[Array.from({length:40},(n,e)=>[Math.cos(e/40*6.2832)*.27,Math.sin(e/40*6.2832)*.27]),0],Plate:[[[-.05,-.4],[.05,-.4],[.05,.4],[-.05,.4]],.3]};function hp(n){let e=1,t=1,i=1,s=null,r=!1,a=1,o="Wing",c=null,l=.1,f=null,d=null,u=null,p=[],M=0,P=0,x=0,h=0,b=1,A=n.preview?6:5,S=(y,v)=>r?[t>e?e-v*a:0,y*a]:[y*a,v*a],R=(y,v)=>r?[v/a,(e-y)/a]:[y/a,v/a];function C(){let[y]=c?[c]:su[o],v=n.preview?s.W*.42:Math.min(s.W*.34,s.H*.6),T=c?1:v,E=Math.cos(l),g=Math.sin(l),w=s.W*(n.preview?.36:.32),m=s.H/2,_=y.map(([H,q])=>[w+(H*E-q*g)*T,m+(H*g+q*E)*T]);b=Math.max(..._.map(H=>H[0]))-Math.min(..._.map(H=>H[0])),b=Math.max(b,Math.max(..._.map(H=>H[1]))-Math.min(..._.map(H=>H[1]))),s.fill(_);let L=u.v,D=s.W;L.fill(0);let N=_.map(H=>H[0]),F=_.map(H=>H[1]),O=Math.max(1,Math.min(...N)-6|0),k=Math.min(D-2,Math.max(...N)+7|0),W=Math.max(1,Math.min(...F)-6|0),G=Math.min(s.H-2,Math.max(...F)+7|0);for(let H=W;H<=G;H++)for(let q=O;q<=k;q++){let $=!1,z=1e9;for(let X=0,Q=_.length-1;X<_.length;Q=X++){let[re,ne]=_[X],[pe,ye]=_[Q],me=pe-re,de=ye-ne;ne>H!=ye>H&&q<me*(H-ne)/de+re&&($=!$);let j=le(((q-re)*me+(H-ne)*de)/(me*me+de*de||1)),fe=q-re-me*j,ve=H-ne-de*j;z=Math.min(z,fe*fe+ve*ve)}z=Math.sqrt(z)*($?1:-1),L[r?q*s.H+(s.H-1-H):H*D+q]=le(.42+(z+.6)*.11)}}function I(){let y=n.preview?22:le(Math.round(s.H*.26),20,44);p=Array.from({length:y},(v,T)=>{let E=(T+.5)/y*(s.H-4)+2;return{y:E,pts:Array.from({length:Math.ceil((s.W-2)/1.4)},(g,w)=>[s.W-2-w*1.4,E]).filter(g=>g[0]>0)}})}return{size(y,v,T){let E=s&&r;e=y,t=v,i=T,r=t>e*1.15;let g=r?t:e,w=r?e:t,m=n.preview?9e3:n.touch?15e3:3e4,_=Math.sqrt(g*w/m);if(s&&E===r&&Math.abs(Math.ceil(g/_)-s.W)<3){a=g/(s.W-1);return}a=_,s=Py(Math.ceil(g/_)+1,Math.ceil(w/_)+1,n.preview?.518:.512),u?.dispose(),u=ni(r?s.H:s.W,r?s.W:s.H),C(),I()},step(y){if(h+=y,M++,n.preview){let w=.1+.16*Math.max(0,Math.sin(h*.45-.6));Math.abs(w-l)>.02&&(l=w,C())}let v=performance.now(),T=0;for(;T<A&&(T<2||performance.now()-v<9);T++)s.step();let E=.5*Rs*Rs*b,g=.03;P+=(s.out.fx/E-P)*g,x+=(-s.out.fy/E-x)*g;for(let w of p){for(let m of w.pts){let[_,L]=s.at(m[0],m[1]),[D,N]=s.at(m[0]+_*T/2,m[1]+L*T/2);m[0]+=D*T,m[1]+=N*T,D<0&&(m[3]=(m[3]||0)+1)}for((!w.pts.length||w.pts[w.pts.length-1][0]>1.3)&&w.pts.push([0,w.y]);w.pts.length>1&&w.pts[1][0]>s.W-1;)w.pts.shift();for(let m=w.pts.length-1;m>0;m--){let _=w.pts[m],L=w.pts[m-1];if(_[3]>(n.preview?5:90)||_[0]<s.W-1&&s.solid[(_[1]+.5|0)*s.W+(_[0]+.5|0)]){L&&(L[2]=1),w.pts.splice(m,1),w.pts[m]&&(w.pts[m][2]=1);continue}if(_[2])continue;let D=Math.hypot(_[0]-L[0],_[1]-L[1]);D>9?_[2]=1:D>2.4&&w.pts.length<(n.preview?260:560)&&w.pts.splice(m,0,[(_[0]+L[0])/2,(_[1]+L[1])/2])}w.pts.length>640&&w.pts.shift()}},draw(y){let v=n.preview?1:1.25,T=(p.length-1)/2;if(y.lineJoin=y.lineCap="round",p.forEach((w,m)=>{let _=Math.abs(m-T)<1.1;y.strokeStyle=_?Ft:"rgba(11,12,13,.62)",y.lineWidth=_?v*1.5:v,y.beginPath(),w.pts.forEach((L,D)=>{let[N,F]=S(L[0],L[1]);D&&!L[2]&&!(n.preview&&L[0]>w.pts[D-1][0]+.4)?y.lineTo(N,F):y.moveTo(N,F)}),y.lineTo(...S(0,w.y)),y.stroke()}),!n.preview){let w=t>e,m=0,_=w?0:-20,L=w?250:270,D=w?200:170;y.save(),y.globalCompositeOperation="destination-out",y.translate(m,_),y.scale(L,D);let N=y.createRadialGradient(.3,w?.52:.44,0,.3,w?.52:.44,.62);N.addColorStop(0,"#000"),N.addColorStop(.55,"#000"),N.addColorStop(1,"#0000"),y.fillStyle=N,y.fillRect(-.4,0,1.6,1.2),y.restore()}let E=r?e-(s.H-1)*a-a/2:-a/2,g=-a/2;u.paint(y,E,g,(r?s.H:s.W)*a,(r?s.W:s.H)*a,i,{deep:a*2.2,lo:.42,hi:1,far:a*1.6}),d&&yi(y,d,Mt,3)},down(y,v){let[T,E]=R(y,v),g=s.W*.32,w=s.H/2;Math.hypot(T-g,E-w)<b*.62?f=[Math.atan2(E-w,T-g),l,T,E]:d=[[y,v]]},move(y,v){if(f){let[,T]=R(y,v),E=le(f[1]+(T-f[3])/s.H*2.6*(f[2]<s.W*.32?-1:1),-1.2,1.2);Math.abs(E-l)>.012&&(l=E,C())}else if(d){let T=d[d.length-1];Math.hypot(y-T[0],v-T[1])>5&&d.push([y,v])}},up(){f=null;let y=d;if(d=null,!y)return;let v=y.map(([D,N])=>R(D,N)),T=v.map(D=>D[0]),E=v.map(D=>D[1]),g=Math.max(...T)-Math.min(...T),w=Math.max(...E)-Math.min(...E);if(Math.min(g,w)<5||v.length<8)return n.tell?.("Draw a closed shape",2500);let m=Math.min(1,s.W*.4/g,s.H*.6/w),_=(Math.max(...T)+Math.min(...T))/2,L=(Math.max(...E)+Math.min(...E))/2;c=v.map(([D,N])=>[(D-_)*m,(N-L)*m]),l=0,C()},key(y,v){if(v){if(y==="ArrowUp"||y==="ArrowRight")l=le(l+.05,-1.2,1.2);else if(y==="ArrowDown"||y==="ArrowLeft")l=le(l-.05,-1.2,1.2);else return;C()}},more:()=>[[c?"Yours":o,()=>{let y=Object.keys(su);o=c?y[0]:y[(y.indexOf(o)+1)%y.length],c=null,l=su[o][1],C()}]],read:()=>[Math.max(0,P).toFixed(2),`drag. Lift: ${x.toFixed(2)}`],restart(){c=null,o="Wing",l=.1,s=null,this.size(e,t,i)},dispose(){u?.dispose()},peek:()=>({drag:P,lift:x,tilt:l,name:o,own:!!c,W:s.W,H:s.H,ok:s.ux.every(isFinite)})}}function Ly(n,e=1e4){let t=new Map,i=e-1,s=e+1,r=0,a=e,o=e,c=0,l=[],f=h=>t.get(h)||0,d=(h,b)=>{b?t.set(h,b):t.delete(h)},u=()=>{for(let h=0;f(i)<=0&&h<300;h++)i--;for(let h=0;f(s)>=0&&h<300;h++)s++};for(let h=1;h<90;h++){let b=20+18*Math.sqrt(h);d(e-h,Math.round(b*(.5+n()))),d(e+h,-Math.round(b*(.5+n())))}function p(h,b){let A=o,S=b,R=0;for(let C=0;C<400&&S>0;C++){u();let I=h>0?s:i,y=Math.abs(f(I)),v=Math.min(y,S);if(!v)break;d(I,f(I)+h*v),S-=v,R+=v*I,o=I,l.push([I,h*v])}return u(),{got:b-S,price:R/Math.max(1,b-S),from:A,to:o}}function M(h,b,A){(h>0?b>=s:b<=i)||(d(b,f(b)+h*A),h>0?i=Math.max(i,b):s=Math.min(s,b))}function P(h){c+=h,l=[],a+=yn(n)*5.5*Math.sqrt(h),r+=(-r*.5+yn(n)*.9/Math.sqrt(h)*.55)*h;let b=(i+s)/2;for(let A=x(420*h);A>0;A--){let S=n()<.5+le((a-b)*.006,-.2,.2)?1:-1,R=1+Math.floor(-Math.log(n()||1e-9)*13*(n()<.3?2.4:1)),C=n()<.015&&R>6;M(S,S>0?s-R:i+R,C?260+n()*500|0:4+n()*26|0)}for(let[A,S]of t){let R=Math.abs(A-b);R>130?t.delete(A):n()<h*(.3+R*.004)&&d(A,Math.trunc(S*n()*.9))}for(let A=x(30*h*(1+Math.abs(r)*.9));A>0;A--){let S=.5+.34*Math.tanh(r*.9+(a-b)*.035);p(n()<S?1:-1,8+Math.exp(yn(n)*.9+3)|0)}u()}let x=h=>{let b=0,A=Math.exp(-h);if(h>30)return Math.max(0,Math.round(h+yn(n)*Math.sqrt(h)));let S=n();for(;S>A;)b++,S*=n();return b};return{step:P,take:p,book:t,get bid(){return i},get ask(){return s},get last(){return o},get trades(){return l},get mid(){return(i+s)/2},get time(){return c}}}function up(n){let e=1,t=1,i=1,s=null,r=null,a=null,o=0,c=3,l=6,f=0,d=0,u=1e4,p=[],M=[],P=0,x=1e4,h=0,b=90,A=0,S=0,R=60,C=new Map,I=It(n.preview?12:Date.now()&65535),y=n.preview?.1:.075,v=_=>`$${(_/100).toFixed(2)}`,T=()=>{s=Ly(I),p=[],M=[],C.clear();for(let _=0;_<40;_++)s.step(.1);if(u=x=s.mid,o)for(let _=0;_<o;_++)w()},E=()=>Math.ceil(R);function g(_){let L=1-Math.exp(-_*5);for(let[D,N]of s.book){let F=Math.abs(N),O=C.get(D)||0;C.set(D,O+(F-O)*L)}for(let[D,N]of C)s.book.has(D)||(N<1?C.delete(D):C.set(D,N*(1-L)))}function w(){s.step(y),g(y);let _=Math.floor(s.mid-75),L=new Uint8Array(150);for(let F=0;F<150;F++){let O=C.get(_+F)||0;L[F]=Math.round(255*(1-Math.exp(-O/420)))}let D=0,N=0;for(let[,F]of s.trades)F>0?D+=F:N-=F;p.push({lo:_,c:L,p:x+=(s.mid-x)*.45,bid:s.bid,ask:s.ask,buy:D,sell:N}),p.length>o+2&&(p.shift(),M=M.filter(F=>--F.i>0))}function m(_){let L=s.mid,D=s.take(_,900);if(!D.got)return;M.push({i:p.length-1,p:D.to,side:_});let N=Math.max(1,Math.round(Math.abs(s.mid-L)));n.tell?.(`You ${_>0?"bought":"sold"} ${D.got} at ${v(D.price)} on average. That moved the price ${N} ${N===1?"cent":"cents"}`,5e3)}return{size(_,L,D){e=_,t=L,i=D;let N=n.preview;for(b=N?e*.17:t>e?92:168,A=N?0:t>e?148:t<500?78:132,S=N?0:58,R=N||t<500?34:52,l=(t-A-S)/R,c=N?3:t>e?2.5:4,o=Math.ceil((e-b)/c)+1,r=Object.assign(document.createElement("canvas"),{width:o+1,height:600}),a=r.getContext("2d"),s||T();p.length<o;){let F=p[0];F?p.unshift({...F,buy:0,sell:0}):w()}for(;p.length>o+2;)p.shift()},step(_){for(P+=_,d+=_;d>y;)d-=y,w();u+=(s.mid-u)*(1-Math.exp(-_*1.4))},draw(_){let L=t-A-S,D=z=>A+L/2-(z-u)*l,N=p.length,F=d/y,O=z=>e-b-(N-1-z+F)*c,k=Math.floor(u-75),W=a.createImageData(o+1,600),G=W.data;for(let z=Math.max(0,N-o-1),X=o+1-(N-z);z<N;z++,X++){let{lo:Q,c:re}=p[z];if(!(X<0))for(let ne=0;ne<150;ne++){let pe=k+149-ne-Q;if(pe<0||pe>149)continue;let ye=re[pe]*.62;for(let me=0;me<3;me++){let de=((ne*4+me)*(o+1)+X)*4;G[de]=11,G[de+1]=12,G[de+2]=13,G[de+3]=ye}}}a.putImageData(W,0,0),_.save(),_.beginPath(),_.rect(0,A,e-b,L),_.clip(),_.imageSmoothingEnabled=!1,_.drawImage(r,O(N-1)-o*c,D(k+149)-l/2,(o+1)*c,150*l),_.imageSmoothingEnabled=!0;let H=n.preview?1.8:2.4;for(let[z,X]of[["rgba(246,246,244,.9)",H*3],[Ft,H]]){_.strokeStyle=z,_.lineWidth=X,_.lineJoin="round",_.beginPath();for(let Q=0;Q<N;Q++){let re=O(Q)+c/2,ne=D(p[Q].p);Q?_.lineTo(re,ne):_.moveTo(re,ne)}_.lineTo(e-b,D(x)),_.stroke()}for(let z of M){let X=O(z.i)+c/2,Q=D(p[z.i].p);_.fillStyle="#fff",_.strokeStyle=Mt,_.lineWidth=2,_.beginPath(),_.arc(X,Q,6,0,7),_.fill(),_.stroke()}_.restore();let q=e-b+(n.preview?6:10),$=b-(n.preview?8:t>e?58:88);for(let[z,X]of C){let Q=D(z);if(Q<A||Q>A+L)continue;let re=$*(1-Math.exp(-X/420));_.fillStyle=z<=s.bid?"rgba(11,12,13,.85)":"rgba(11,12,13,.42)",_.fillRect(q,Q-l/2+.75,re,Math.max(1,l-1.5))}if(!n.preview){let z=t>e?13:15,X=10;for(let pe=Math.ceil((u-R/2+2)/X)*X;pe<u+R/2-1;pe+=X)Math.abs(pe-x)>3&&Qt(_,v(pe),e-(t>e?8:18),D(pe)+z*.35,z,$i,"right");let Q=D(x);_.fillStyle=Ft;let re=t>e?50:66,ne=z+10;_.beginPath(),_.roundRect?_.roundRect(e-re-(t>e?3:10),Q-ne/2,re,ne,4):_.rect(e-re-10,Q-ne/2,re,ne),_.fill(),Qt(_,v(x),e-(t>e?8:18),Q+z*.35,z,"#fff","right")}},key(_,L){L&&(_==="ArrowUp"&&m(1),_==="ArrowDown"&&m(-1))},more:()=>[["Buy 900",()=>m(1)],["Sell 900",()=>m(-1)]],read:()=>{let _=s.ask-s.bid;return[v(x),`buyers and sellers are ${_} ${_===1?"cent":"cents"} apart`]},restart:T,peek:()=>({last:s.last,bid:s.bid,ask:s.ask,levels:s.book.size,mine:M.length})}}var Dy=Uint16Array.from({length:65536},(n,e)=>Kn.toHalfFloat((e-32768)/4096)),ru=n=>Dy[n<=-8?0:n>=7.99?65535:n*4096+32768|0],Fy=.105,fp=[.55,.75];function dp(n){let e=1,t=1,i=1,s=0,r=0,a,o,c,l,f=1,d=0,u=[],p=-1,M=null,P=!1,x=1.2,h=null,b=null,A=null,S=null,R=null,C=It(4),I=Array.from({length:7},(L,D)=>{let N=[.5,1.9,3.3,4.4,5.6,.1,2.6][D],F=[10,13.5,12,17,15,24,29][D];return{x:Math.cos(N)*F,y:Math.sin(N)*F,s:Math.sqrt(F)*.62,a:.74/Math.pow(F/9,1.05),p:D*1.7}}),y,v,T,E;function g(L,D,N,F){let O=L/f,k=D/f,W=Math.max(1.5,N/f),G=Math.ceil(W*3.4);for(let H=Math.max(1,k-G|0);H<Math.min(r-1,k+G);H++)for(let q=Math.max(1,O-G|0);q<Math.min(s-1,O+G);q++){let $=((q-O)**2+(H-k)**2)/(W*W);$<11&&(o[H*s+q]+=F*Math.exp(-$)*(1-$*.55))}}function w(){let L=Math.min(e,t);u=[["steel",.36,.42,.066],["black",.62,.6,.088],["pearl",.7,.3,.048]].map(([D,N,F,O])=>({k:D,x:N*e,y:F*t,r:O*L*(n.preview?1.15:1),vx:0,vy:0}))}function m(L){if(R===L)return;R=L;let D=n.preview?n.touch?220:420:n.touch?240:400,N=new Zt(1,1,D,Math.round(D*t/e));b=new Pt(8,8,{type:Ct,depthBuffer:!1,samples:4});let F={T:{value:null},size:{value:new et},deep:{value:1}};h=new Wt;let O=new ft(N,new Rt({depthTest:!1,depthWrite:!1,side:dn,transparent:!0,blending:hs,blendEquation:gi,blendSrc:xi,blendDst:xi,uniforms:F,vertexShader:`precision highp float;uniform sampler2D T;uniform vec2 size;uniform float deep;varying vec2 a,b;${Ws} void main(){vec2 s=vec2(uv.x,1.-uv.y)*1.36-.18;vec2 G=cubic(T,clamp(s,0.,1.),0).gb;a=s*size;b=a-G*deep*1.0;vec2 q=b/size;gl_Position=vec4(q.x*2.-1.,q.y*2.-1.,0.,1.);}`,fragmentShader:`precision highp float;varying vec2 a,b;uniform sampler2D T;uniform vec2 size;uniform float deep;${Ws}
      vec2 G(vec2 p){return cubic(T,clamp(p/size,0.,1.),0).gb;}
      void main(){float e=size.x/float(textureSize(T,0).x)*.75;vec2 x=(G(a+vec2(e,0.))-G(a-vec2(e,0.)))*deep/(2.*e),y=(G(a+vec2(0.,e))-G(a-vec2(0.,e)))*deep/(2.*e);float n=(1.-x.x)*(1.-y.y)-x.y*y.x;gl_FragColor=vec4(1./sqrt(n*n+.0045));}`}));O.frustumCulled=!1,h.add(O);let k={...F,C:{value:b.texture},B:{value:[0,1,2].map(()=>new St)},tile:{value:100},unit:{value:1}};S=new Wt;let W=new ft(new Zt(2,2),new Rt({depthTest:!1,depthWrite:!1,blending:Ht,uniforms:k,vertexShader:"varying vec2 q;void main(){q=vec2(uv.x,1.-uv.y);gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`precision highp float;varying vec2 q;uniform sampler2D T,C;uniform vec2 size;uniform float deep,tile,unit;uniform vec4 B[3];${Ws}
      float hash(vec2 p){vec3 a=fract(vec3(p.xyx)*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
      float ray(vec2 s,vec2 w){return texture2D(C,s).r*.28+(texture2D(C,s+w*vec2(1.,.4)).r+texture2D(C,s+w*vec2(-.4,1.)).r+texture2D(C,s-w*vec2(1.,.4)).r+texture2D(C,s-w*vec2(-.4,1.)).r)*.18;}
      vec3 light(vec2 f){vec2 s=f/size,w=vec2(deep*.0115)/size;float l=ray(s,w);l=l/(1.+l*.05);return vec3(l);}
      void main(){vec2 p=q*size;vec3 g=cubic(T,q,0).rgb;vec2 G=g.gb,f=p-G*deep*.62;vec2 c=abs(fract(f/tile)-.5)*tile,id=floor(f/tile);float j=tile*.5-max(c.x,c.y),seam=1.-smoothstep(unit*.8,unit*2.2,j),tone=hash(id+3.);vec3 stone=vec3(.80,.815,.80)*(.945+.075*tone);stone*=mix(1.,.60,seam);stone*=.985+.03*hash(floor(f/unit*.8));
       vec3 L=light(f);float sh=1.;for(int i=0;i<3;i++){float d=length(f-B[i].xy-vec2(${fp[0]},${fp[1]})*deep*.62)/B[i].z;sh*=mix(.16,1.,smoothstep(.72,1.22,d));float e=length(p-B[i].xy)/B[i].z;sh*=mix(.62,1.,smoothstep(.96,1.10,e));}
       vec3 col=stone*(vec3(.235,.27,.29)*(1.-.35*(1.-sh))+vec3(.80,.765,.70)*(L*.41+.07)*sh);col*=vec3(.66,.925,.95);
       vec3 n=normalize(vec3(-G*1.15,1.)),r=vec3(2.*n.z*n.x,-2.*n.z*n.y,2.*n.z*n.z-1.);float F=.035+.9*pow(1.-n.z,3.);float sky=smoothstep(-.7,.9,r.y*.8-r.x*.5);col+=vec3(1.,.99,.97)*(.25+1.9*sky*sky)*F;
       col=col*1.18;col=col*(2.51*col+.03)/(col*(2.43*col+.59)+.14);gl_FragColor=vec4(pow(clamp(col,0.,1.),vec3(1./2.2))+(hash(gl_FragCoord.xy)-.5)/255.,1.);}`}));W.frustumCulled=!1,S.add(W),S.u=k}let _=(L,D)=>{let N=le(L/f|0,1,s-2),F=le(D/f|0,1,r-2),O=F*s+N;return[c[O*4+4]-c[O*4-4],c[(O+s)*4]-c[(O-s)*4]]};return{size(L,D,N){let F=e,O=t;e=L,t=D,i=N;let k=n.preview?15e3:n.touch?22e3:46e3;if(f=Math.sqrt(e*t/k),s=Math.ceil(e/f)+1,r=Math.ceil(t/f)+1,a=new Float32Array(s*r),o=new Float32Array(s*r),c=new Float32Array(s*r*4),l?.dispose(),l=new jn(new Uint16Array(s*r*4),s,r,ln,Ct),l.minFilter=l.magFilter=xt,[y,v]=[0,1].map(()=>I.map(()=>new Float32Array(s))),[T,E]=[0,1].map(()=>I.map(()=>new Float32Array(r))),u.length)for(let W of u)W.x*=e/F,W.y*=t/O;else w();R=null,b?.dispose()},step(L){d+=L;let D=n.preview?3:2;d>x&&(x=d+(P?.05+C()*.08:n.preview?1.6+C()*2:3+C()*3),(P||n.preview)&&g(C()*e,C()*t,Math.min(e,t)*(P?.012:.09),P?-.42:-.05));for(let H=0;H<D;H++){for(let q=1;q<r-1;q++)for(let $=1,z=q*s+1;$<s-1;$++,z++)o[z]=(o[z]+((a[z-1]+a[z+1]+a[z-s]+a[z+s])*.25-a[z])*.62)*.9925;for(let q=0;q<a.length;q++)a[q]+=o[q];for(let q=0;q<s;q++)a[q]=a[q+s],a[(r-1)*s+q]=a[(r-2)*s+q];for(let q=0;q<r;q++)a[q*s]=a[q*s+1],a[q*s+s-1]=a[q*s+s-2]}let N=Math.max(e,t);I.forEach((H,q)=>{for(let $=0;$<s;$++){let z=H.x*$*f/N*1.7-H.s*d+H.p;y[q][$]=Math.sin(z)*H.a,v[q][$]=Math.cos(z)*H.a}for(let $=0;$<r;$++){let z=H.y*$*f/N*1.7;T[q][$]=Math.sin(z),E[q][$]=Math.cos(z)}});let F=0;for(let H=0;H<a.length;H+=7)F+=a[H];F/=a.length/7;for(let H=0,q=0;H<r;H++)for(let $=0;$<s;$++,q++){let z=a[q]-F;for(let X=0;X<7;X++)z+=y[X][$]*E[X][H]+v[X][$]*T[X][H];c[q*4]=z}let O=26/(N/f)*10,k=l.image.data,W=N/f/100*.56;for(let H=0,q=0;H<r;H++)for(let $=0;$<s;$++,q++){let z=$?q-1:q,X=$<s-1?q+1:q,Q=H?q-s:q,re=H<r-1?q+s:q;k[q*4]=ru(c[q*4]),k[q*4+1]=ru((c[X*4]-c[z*4])*W),k[q*4+2]=ru((c[re*4]-c[Q*4])*W)}l.needsUpdate=!0;let G=Math.min(e,t);u.forEach((H,q)=>{if(q===p&&M){let z=H.x,X=H.y;H.x+=(M[0]-H.x)*Math.min(1,L*14),H.y+=(M[1]-H.y)*Math.min(1,L*14),H.vx=(H.x-z)/L,H.vy=(H.y-X)/L}else{let[z,X]=_(H.x,H.y);H.vx+=-z*W*G*1.5*L,H.vy+=-X*W*G*1.5*L;let Q=Math.exp(-L*.9);H.vx*=Q,H.vy*=Q,H.x+=H.vx*L,H.y+=H.vy*L}H.x<H.r&&(H.x=H.r,H.vx=Math.abs(H.vx)*.6),H.x>e-H.r&&(H.x=e-H.r,H.vx=-Math.abs(H.vx)*.6),H.y<H.r&&(H.y=H.r,H.vy=Math.abs(H.vy)*.6),H.y>t-H.r&&(H.y=t-H.r,H.vy=-Math.abs(H.vy)*.6);let $=Math.hypot(H.vx,H.vy);if($>G*.05){let z=Math.min(1,$/G)*(n.preview?.05:.1);g(H.x+H.vx/$*H.r*.8,H.y+H.vy/$*H.r*.8,H.r*.55,z),g(H.x-H.vx/$*H.r*.8,H.y-H.vy/$*H.r*.8,H.r*.55,-z)}for(let z of u){if(z===H)continue;let X=z.x-H.x,Q=z.y-H.y,re=Math.hypot(X,Q)||1,ne=H.r+z.r-re;if(ne>0){let pe=X/re,ye=Q/re;H.x-=pe*ne/2,H.y-=ye*ne/2,z.x+=pe*ne/2,z.y+=ye*ne/2;let me=(H.vx-z.vx)*pe+(H.vy-z.vy)*ye;me>0&&(H.vx-=pe*me*.9,H.vy-=ye*me*.9,z.vx+=pe*me*.9,z.vy+=ye*me*.9)}}})},draw(L){let D=Math.round(e*i),N=Math.round(t*i),F=Ii(D,N);if(!F){L.fillStyle="#b9d3d6",L.fillRect(0,0,e,t);for(let G of u)Kt(L,G.k,G.x,G.y,G.r);return}if(m(F),n.preview&&!gs(F,[[S,null],[h,b]]))return;let O=S.u,k=Math.max(e,t),W=n.touch?Math.min(1.1,1e3/D):Math.min(1.7,2e3/D);b.setSize(Math.round(D*W),Math.round(N*W)),O.T.value=l,O.size.value.set(D,N),O.deep.value=k*Fy*i*(n.preview?.92:.72),O.tile.value=Math.min(e,t)*i/(n.preview?3:5),O.unit.value=Math.max(1,i*.9),u.forEach((G,H)=>O.B.value[H].set(G.x*i,G.y*i,G.r*i,0)),F.r.setRenderTarget(b),F.r.clear(),F.r.render(h,F.cam),Li(F,S,L,D,N,0,0,e,t);for(let G of u)Kt(L,G.k,G.x,G.y,G.r)},down(L,D){M=[L,D],p=u.findIndex(N=>Math.hypot(N.x-L,N.y-D)<N.r+14),p<0&&g(L,D,Math.min(e,t)*.034,-.42)},move(L,D){let N=M||[L,D],F=Math.hypot(L-N[0],D-N[1]);p<0&&F>1&&F<300&&g(L,D,Math.min(e,t)*.026,-Math.min(.11,F*.005)),M=[L,D]},up(){p=-1,n.touch&&(M=null)},out(){p<0&&(M=null)},read:()=>null,restart(){a.fill(0),o.fill(0),u=[],w()},redo:"Calm",more:()=>[[P?"Stop the rain":"Rain",()=>{P=!P,x=d}]],dispose(){l?.dispose(),b?.dispose()},peek:()=>({nx:s,ny:r,balls:u.map(L=>[L.x|0,L.y|0]),rain:P,top:a.reduce((L,D)=>Math.max(L,Math.abs(D)),0)})}}var Na=[["Coral",.056,.062],["Maze",.03,.057],["Spots",.035,.0648],["Worms",.054,.063]];function pp(n){let e=1,t=1,i=0,s=1,r=0,a=0,o,c,l,f,d=null,u=1,p=0,M=0,P=null,x=!1,h=0,b=[0,0],A=10,S=0,R=It(12);function C(T,E,g){let w=T/u,m=E/u;for(let _=Math.max(1,m-g|0);_<=Math.min(a-2,m+g);_++)for(let L=Math.max(1,w-g|0);L<=Math.min(r-2,w+g);L++)if((L-w)**2+(_-m)**2<=g*g){let D=_*r+L;c[D]=.5+R()*.1,o[D]=.35}}function I(){o.fill(1),c.fill(0),b=[e/2,t/2];for(let T=0;T<9;T++){let E=T/9*6.2832+R()*.5;C(b[0]+Math.cos(E)*A*(1.5+R()*.5),b[1]+Math.sin(E)*A*(1.5+R()*.5),2.6)}M=0}function y(){let[,T,E]=Na[p],g=T+E;for(let w=1;w<a-1;w++){let m=w*r+1;for(let _=1;_<r-1;_++,m++){let L=o[m],D=c[m],N=L*D*D;l[m]=L+.208*(o[m-1]+o[m+1]+o[m-r]+o[m+r]-4*L)-N+T*(1-L),f[m]=D+.104*(c[m-1]+c[m+1]+c[m-r]+c[m+r]-4*D)+N-g*D}}for(let w=0;w<r;w++)l[w]=l[(a-1)*r+w]=1,f[w]=f[(a-1)*r+w]=0;for(let w=0;w<a;w++)l[w*r]=l[w*r+r-1]=1,f[w*r]=f[w*r+r-1]=0;[o,l]=[l,o],[c,f]=[f,c]}function v(){let T=b[0]/u,E=b[1]/u,g=A/u*1.75;for(let w=Math.max(1,E-g|0);w<=Math.min(a-2,E+g);w++)for(let m=Math.max(1,T-g|0);m<=Math.min(r-2,T+g);m++){let _=Math.hypot(m-T,w-E)/g;if(_<1){let L=w*r+m,D=_<.72?0:(_-.72)/.28;c[L]*=.75+.25*D}}}return{size(T,E,g){let w=n.preview?0:E>T?148:108,m=!n.preview&&E<500?34:n.preview?0:54;if(r&&Math.abs(T-e)+Math.abs(E-w-m-t)<4){s=g;return}e=T,t=E-w-m,i=w,s=g;let _=n.preview?11500:n.touch?19e3:4e4;u=Math.sqrt(e*t/_),r=Math.ceil(e/u)+1,a=Math.ceil(t/u)+1,[o,c,l,f]=[0,1,2,3].map(()=>new Float32Array(r*a)),A=Math.max(12,Math.min(e,t)*(n.preview?.065:.042)),d?.dispose(),d=ni(r,a),I(),h=n.preview?1500:0},step(T){M+=T;let E=performance.now();for(;h>0&&performance.now()-E<7;)y(),v(),h--;let g=n.preview?7:n.touch?9:12;for(let m=0;m<g;m++)y();v(),P&&x==="draw"&&C(P[0],P[1],2.6),n.preview&&M>34&&(p=(p+1)%3,I());let w=0;for(let m=0;m<c.length;m+=5)c[m]>.16&&w++;S=w*5/c.length},draw(T){let E=d.v;for(let g=0;g<E.length;g++)E[g]=c[g]*2.3;d.paint(T,0,i,r*u,a*u,s,{deep:u*3,lo:.3,hi:.86,far:u*3}),Nt(T,"steel",b[0],b[1]+i,A)},down(T,E){E-=i,Math.hypot(T-b[0],E-b[1])<A+14?x="stone":(x="draw",P=[T,E])},move(T,E){if(E-=i,x==="stone")b=[le(T,A,e-A),le(E,A,t-A)];else if(x==="draw"){let g=P,w=Math.hypot(T-g[0],E-g[1]),m=Math.ceil(w/(u*3));for(let _=1;_<=m;_++)C(g[0]+(T-g[0])*_/m,g[1]+(E-g[1])*_/m,2.6);P=[T,E]}},up(){x=!1,P=null},read:()=>[Math.round(S*100)+"%","of the dish covered"],restart:I,redo:"Clear",more:()=>[[Na[(p+1)%Na.length][0],()=>{p=(p+1)%Na.length}]],dispose(){d?.dispose()},peek:()=>({nx:r,ny:a,full:S,kind:Na[p][0],bad:c.some(T=>!(T>-1&&T<2))})}}function gp(n){let e=1,t=1,i=0,s,r,a,o,c,l,f,d,u,p=1,M=0,P=0,x=0,h=null,b=4,A=1,S,R=0,C=It(21),I=new Int32Array(8),y=new Float32Array(8),v=null;function T(){for(let g=0;g<i;g++){let w=C()*6.2832,m=Math.sqrt(C())*A*.22;s[g]=e/2+Math.cos(w)*m,r[g]=t/2+Math.sin(w)*m,a[g]=.3+C()*.4,o[g]=A*.24,c[g]=(C()-.5)*A*.1,l[g]=0}}function E(){if(v)return v;v=document.createElement("canvas"),v.width=v.height=64;let g=v.getContext("2d"),w=g.createRadialGradient(32,32,0,32,32,32);for(let[m,_]of[[0,.34],[.4,.21],[.7,.07],[1,0]])w.addColorStop(m,`rgba(12,13,18,${_})`);return g.fillStyle=w,g.fillRect(0,0,64,64),v}return{size(g,w){let m=e,_=t,L=i;e=g,t=w,A=Math.min(Math.max(e,t*1.1),t*1.6);let D=n.preview?260:n.touch?420:900;if(b=n.preview?Math.max(2.6,e*.0125):n.touch?4.4:6,D!==L)i=D,[s,r,a,o,c,l,f]=Array.from({length:7},()=>new Float32Array(i)),d=new Int32Array(i),S=Array.from({length:i},(N,F)=>F),T();else for(let N=0;N<i;N++)s[N]*=e/m,r[N]*=t/_;p=A*.055,M=Math.ceil(e/p)+2,P=Math.ceil(t/p)+2,u=new Int32Array(M*P)},step(g){x+=g;let w=A*.27,m=e/2+Math.sin(x*.37)*e*.24+Math.sin(x*.91)*e*.06,_=t/2+Math.sin(x*.53+1)*t*.2,L=.5+.3*Math.sin(x*.61),D=h||(n.preview&&x%13>9.5?[e*((x%13-9.5)/3.5),t*(.3+.4*Math.sin(Math.floor(x/13)*2.4)**2)]:null),N=A*(n.preview?.17:.13),F=b*4.7;u.fill(-1);for(let k=0;k<i;k++){let W=le(r[k]/p|0,0,P-1)*M+le(s[k]/p|0,0,M-1);d[k]=u[W],u[W]=k}let O=0;for(let k=0;k<i;k++){let W=0,G=le(s[k]/p|0,0,M-1),H=le(r[k]/p|0,0,P-1);for(let fe=Math.max(0,H-1);fe<=Math.min(P-1,H+1);fe++)for(let ve=Math.max(0,G-1);ve<=Math.min(M-1,G+1);ve++){let Te=0;for(let ge=u[fe*M+ve];ge>=0&&Te<26;ge=d[ge]){if(ge===k)continue;Te++;let je=s[ge]-s[k],Ge=r[ge]-r[k],Y=(a[ge]-a[k])*A*.3,$e=je*je+Ge*Ge+Y*Y;if(W<7||$e<y[W-1]){let ze=W<7?W++:6;for(;ze>0&&y[ze-1]>$e;)y[ze]=y[ze-1],I[ze]=I[ze-1],ze--;y[ze]=$e,I[ze]=ge}}}let q=0,$=0,z=0;if(W){let fe=0,ve=0,Te=0,ge=0,je=0,Ge=0;for(let Y=0;Y<W;Y++){let $e=I[Y],ze=Math.sqrt(y[Y])||1;if(fe+=s[$e],ve+=r[$e],Te+=a[$e],ge+=o[$e],je+=c[$e],Ge+=l[$e],ze<F){let V=(1-ze/F)*A*3.4;q-=(s[$e]-s[k])/ze*V,$-=(r[$e]-r[k])/ze*V,z-=Math.sign(a[$e]-a[k])*(1-ze/F)*2.6}}q+=(fe/W-s[k])*5+(ge/W-o[k])*4.2,$+=(ve/W-r[k])*5+(je/W-c[k])*4.2,z+=(Te/W-a[k])*3+(Ge/W-l[k])*3}let X=m-s[k],Q=_-r[k],re=Math.hypot(X,Q)||1;q+=X/re*Math.min(re,A*.35)*1.05,$+=Q/re*Math.min(re,A*.35)*1.05,z+=(L-a[k])*1.4,O+=re;let ne=0;if(D){let fe=s[k]-D[0],ve=r[k]-D[1],Te=Math.hypot(fe,ve)||1;Te<N&&(ne=1-Te/N,q+=fe/Te*ne*A*8,$+=ve/Te*ne*A*8,z+=(a[k]>.5?1:-1)*ne*5)}f[k]=Math.max(f[k]*Math.exp(-g*1.6),ne);let pe=(s[k]-e/2)/(e*.43),ye=(r[k]-t/2)/(t*.4),me=Math.hypot(pe,ye);if(me>.86){let fe=(me-.86)*A*9/me;q-=pe*fe,$-=ye*fe}o[k]+=(q+(C()-.5)*A*.6)*g,c[k]+=($+(C()-.5)*A*.6)*g,l[k]=le((l[k]+z*g)*.99,-.8,.8);let de=Math.hypot(o[k],c[k])||1,j=le(de,w*.7,w*(1.35+f[k]*.9))/de;o[k]*=j,c[k]*=j}for(let k=0;k<i;k++)s[k]=le(s[k]+o[k]*g,1,e-1),r[k]=le(r[k]+c[k]*g,1,t-1),a[k]=le(a[k]+l[k]*g,.02,1);R=O/i/A,h&&(h[2]=(h[2]||0)+g),mp.f=D},draw(g){let w=E();S.sort((_,L)=>a[_]-a[L]);for(let _ of S){let L=b*(.62+a[_]*.95),D=b*(1+a[_]*6.5),N=L*(1.5+a[_]*1.5);g.globalAlpha=1-a[_]*.55,g.drawImage(w,s[_]+D*.62-N,r[_]+D-N,N*2,N*2)}g.globalAlpha=1;for(let _ of S)Kt(g,"black",s[_],r[_],b*(.62+a[_]*.95));let m=mp.f;if(m&&(h||n.preview)){let _=b*2.6,L=_*2;g.drawImage(w,m[0]+_*1.1-L,m[1]+_*1.7-L,L*2,L*2),Kt(g,"steel",m[0],m[1],_)}},down(g,w){h=[g,w,0]},move(g,w){(h||!n.touch)&&(h=[g,w,h?.[2]||0])},up(){n.touch&&(h=null)},out(){h=null},read:()=>[i,"birds, each watching seven"],restart:T,redo:"Regroup",peek:()=>({n:i,loose:R,bad:s.some(g=>!(g>=0&&g<=e))})}}var mp={};var Ua=56,xp=["Prism","Drop","Lens","Block"],Ny=(()=>{let n=(i,s,r,a,o)=>s*Math.exp(-.5*((i-r)*(i<r?a:o))**2),e=[],t=[0,0,0];for(let i=0;i<Ua;i++){let s=400+290*(i+.5)/Ua,r=n(s,.362,442,.0624,.0374)+n(s,1.056,599.8,.0264,.0323)+n(s,-.065,501.1,.049,.0382),a=n(s,.821,568.8,.0213,.0247)+n(s,.286,530.9,.0613,.0322),o=n(s,1.217,437,.0845,.0278)+n(s,.681,459,.0385,.0725),c=[3.2406*r-1.5372*a-.4986*o,-.9689*r+1.8758*a+.0415*o,.0557*r-.204*a+1.057*o].map(l=>Math.max(0,l+.02));c.forEach((l,f)=>{t[f]+=l}),e.push([s/1e3,c])}return e.map(([i,s])=>[1.385+.0345/(i*i),s.map((r,a)=>r/t[a])])})();function vp(n){let e=1,t=1,i=1,s=0,r=[.5,.5],a=.12,o=1,c=0,l=null,f=!0,d=null,u=null,p=null,M=null,P=null,x=0,h=[],b=!1,A=Ua*(n.preview?14:22)*7;function S(){let v=o;if(b=!1,s===0){let T=v*.27;h=[0,1,2].map(E=>[Math.cos(-Math.PI/2+E*2.0944)*T,Math.sin(-Math.PI/2+E*2.0944)*T])}else if(s===3){let T=v*.105,E=v*.25;h=[[-T,-E],[T,-E],[T,E],[-T,E]]}else if(s===1)b=!0,h=Array.from({length:120},(T,E)=>{let g=E/120*6.2832;return[Math.cos(g)*v*.21,Math.sin(g)*v*.21]});else{b=!0;let T=v*.4,E=v*.25,g=Math.sqrt(T*T-E*E),w=Math.asin(E/T);h=[];for(let m=0;m<60;m++){let _=-w+2*w*m/60;h.push([Math.cos(_)*T-g,Math.sin(_)*T])}for(let m=0;m<60;m++){let _=-w+2*w*m/60;h.push([g-Math.cos(_)*T,-Math.sin(_)*T])}}}function R(v,T,E,g){let w=1e9,m=0,_=0,L=Math.cos(a),D=Math.sin(a),N=h.length,F=(v-r[0]*e)*L+(T-r[1]*t)*D,O=-(v-r[0]*e)*D+(T-r[1]*t)*L,k=E*L+g*D,W=-E*D+g*L;for(let H=0;H<N;H++){let q=h[H],$=h[(H+1)%N],z=$[0]-q[0],X=$[1]-q[1],Q=k*X-W*z;if(Math.abs(Q)<1e-9)continue;let re=((q[0]-F)*X-(q[1]-O)*z)/Q,ne=((q[0]-F)*W-(q[1]-O)*k)/Q;if(re>.02&&re<w&&ne>=0&&ne<=1)if(w=re,b&&s===1)m=q[0]+z*ne,_=q[1]+X*ne;else if(b){let pe=o*.4,ye=Math.sqrt(pe*pe-(o*.25)**2),me=H<60?1:-1;m=q[0]+z*ne+me*ye,_=q[1]+X*ne}else m=X,_=-z}if(w>1e8)return null;let G=Math.hypot(m,_);return m/=G,_/=G,[w,m*L-_*D,m*D+_*L]}function C(){let v=d.attributes.position.array,T=d.attributes.color.array,E=d.attributes.side.array,g=A/Ua/7,w=o*(s===0?.02:s===3?.03:.2),m=s===0||s===3?o*.0042:o*.0032,_=0,L=e+t,D=t*(n.preview||t>e?.5:.52),N=(F,O,k,W,G,H)=>{if(_>=A)return;let q=k-F,$=W-O,z=Math.hypot(q,$)||1,X=-$/z*m,Q=q/z*m;for(let re=0;re<4;re++){let ne=re<2,pe=re%2?1:-1,ye=_*4+re;v[ye*3]=(ne?F:k)+X*pe,v[ye*3+1]=(ne?O:W)+Q*pe,E[ye]=pe;for(let me=0;me<3;me++)T[ye*3+me]=G[me]*H}_++};for(let F=0;F<g;F++){let O=((F+.5)/g-.5)*w,k=Math.exp(-1.6*((F+.5)/g*2-1)**2)*21/g;for(let W=0;W<Ua;W++){let[G,H]=Ny[W],q=[[-20,D+O+((W*7+F*3)%11/11-.5)*w/g,1,0,k,!1,0]];for(;q.length;){let[$,z,X,Q,re,ne,pe]=q.pop(),ye=R($,z,X,Q);if(!ye){N($,z,$+X*L,z+Q*L,H,re);continue}let me=$+X*ye[0],de=z+Q*ye[0];if(N($,z,me,de,H,re*(ne?.75:1)),pe>4)continue;let[,j,fe]=ye,ve=-(X*j+Q*fe);ve<0&&(j=-j,fe=-fe,ve=-ve);let Te=ne?G:1/G,ge=Te*Te*(1-ve*ve),je=X+2*ve*j,Ge=Q+2*ve*fe;if(ge>=1){q.push([me,de,je,Ge,re,ne,pe+1]);continue}let Y=Math.sqrt(1-ge),$e=ne?G:1,ze=ne?1:G,V=(($e*ve-ze*Y)/($e*ve+ze*Y))**2,U=(($e*Y-ze*ve)/($e*Y+ze*ve))**2,K=(V+U)/2;re*K>k*.018&&q.push([me,de,je,Ge,re*K*.6,ne,pe+1]),q.push([me,de,Te*X+(Te*ve-Y)*j,Te*Q+(Te*ve-Y)*fe,re*(1-K),!ne,pe+1])}}}x=_,d.setDrawRange(0,_*6);for(let F of["position","color","side"])d.attributes[F].needsUpdate=!0}function I(v){if(P===v)return;P=v,d=new vn,d.setAttribute("position",new xn(new Float32Array(A*12),3)),d.setAttribute("color",new xn(new Float32Array(A*12),3)),d.setAttribute("side",new xn(new Float32Array(A*4),1));let T=new Uint32Array(A*6);for(let _=0;_<A;_++)T.set([_*4,_*4+1,_*4+2,_*4+2,_*4+1,_*4+3],_*6);d.setIndex(new xn(T,1));let E={value:new et(1,1)};u=new Wt;let g=new ft(d,new Rt({depthTest:!1,depthWrite:!1,side:dn,transparent:!0,blending:hs,blendEquation:gi,blendSrc:xi,blendDst:xi,uniforms:{size:E},vertexShader:"attribute vec3 color;attribute float side;uniform vec2 size;varying vec3 c;varying float s;void main(){c=color;s=side;gl_Position=vec4(position.x/size.x*2.-1.,1.-position.y/size.y*2.,0.,1.);}",fragmentShader:"varying vec3 c;varying float s;void main(){float k=1.-s*s;gl_FragColor=vec4(c*k*k*1.5,1.);}"}));g.frustumCulled=!1,u.add(g),M=new Pt(8,8,{type:Ct,depthBuffer:!1,generateMipmaps:!0,minFilter:pn});let w={L:{value:M.texture},size:E,at:{value:new ee},S:{value:1},kind:{value:0},px:{value:1}};p=new Wt,p.u=w;let m=new ft(new Zt(2,2),new Rt({depthTest:!1,depthWrite:!1,blending:Ht,uniforms:w,vertexShader:"varying vec2 q;void main(){q=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`precision highp float;varying vec2 q;uniform sampler2D L;uniform vec2 size;uniform vec3 at;uniform float S,kind,px;
      float hash(vec2 p){vec3 a=fract(vec3(p.xyx)*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
      float glass(vec2 p){p-=at.xy;float c=cos(at.z),s=sin(at.z);p=vec2(p.x*c+p.y*s,-p.x*s+p.y*c);if(kind<.5){float d=-1e9;for(int i=0;i<3;i++){float b=float(i)*2.0944+1.5708;d=max(d,dot(p,vec2(cos(b),sin(b)))-S*.135);}return d;}if(kind<1.5)return length(p)-S*.21;if(kind<2.5){float R=S*.40,o=sqrt(R*R-S*S*.0625);return max(length(p+vec2(o,0))-R,length(p-vec2(o,0))-R);}vec2 e=abs(p)-vec2(S*.105,S*.25);return max(e.x,e.y);}
      void main(){vec2 p=vec2(q.x,1.-q.y)*size;vec3 c=texture2D(L,q).rgb,g=vec3(0);for(int i=0;i<4;i++){float l=float(i)+3.+log2(1./px);vec2 o=exp2(l)*.35/(size/px);g+=(textureLod(L,q+o*vec2(1.,.4),l).rgb+textureLod(L,q+o*vec2(-.4,1.),l).rgb+textureLod(L,q-o*vec2(1.,.4),l).rgb+textureLod(L,q-o*vec2(-.4,1.),l).rgb)*.25*(i==0?.05:i==1?.045:i==2?.04:.035);}c+=g;
       float d=glass(p),e=S*.0016+px*.5,in0=smoothstep(px*.7,-px*.7,d);vec2 n=vec2(glass(p+vec2(e,0))-glass(p-vec2(e,0)),glass(p+vec2(0,e))-glass(p-vec2(0,e)))/(2.*e);float rim=exp(min(d,0.)/(S*.0055)),mid=exp(min(d,0.)/(S*.05)),top=max(dot(n,normalize(vec2(-.5,-.85))),0.),low=max(dot(n,normalize(vec2(.6,.8))),0.);
       vec3 base=vec3(.0042,.0044,.0050)+vec3(.010,.0105,.012)*exp(-dot(q-vec2(.42,.62),q-vec2(.42,.62))*2.6);vec2 o=p-at.xy-vec2(S*.035,S*.05);base*=mix(.45,1.,smoothstep(-S*.02,S*.09,glass(p-vec2(S*.03,S*.045))));
       base=mix(base,vec3(.0125,.0135,.0155)+vec3(.030,.033,.037)*mid*(.3+top*1.5+low*.5)+vec3(.55,.58,.62)*rim*(.05+.75*top*top+.30*low*low),in0);c+=base;c*=1.25;c=c*(2.51*c+.03)/(c*(2.43*c+.59)+.14);gl_FragColor=vec4(pow(clamp(c,0.,1.),vec3(1./2.2))+(hash(gl_FragCoord.xy)-.5)/255.,1.);}`}));m.frustumCulled=!1,p.add(m),f=!0}let y=v=>{s=v,S(),a=[.12,0,0,.5][v],r=[e>t?.42:.44,.5],v===0&&(r[1]=.5+o*.045/t),f=!0};return{size(v,T,E){e=v,t=T,i=E,o=Math.min(e*1.05,t)*(n.preview?1.25:1.05),o=Math.min(o,e*1.5),y(s),P=null,M?.dispose(),d?.dispose()},step(v){c+=v,n.preview&&(a=.12+Math.sin(c*.42)*.24,f=!0)},draw(v){let T=Math.round(e*i),E=Math.round(t*i),g=Ii(T,E);if(!g){v.fillStyle="#0b0c0d",v.fillRect(0,0,e,t),n.preview||(v.fillStyle="#c9ccce",v.font='400 18px "Inter Tight",system-ui,sans-serif',v.textAlign="center",v.fillText("This piece needs 3D graphics,",e/2,t/2-12),v.fillText("and this browser has them off.",e/2,t/2+12),v.textAlign="left");return}if(I(g),n.preview&&!gs(g,[[p,null],[u,M]]))return;let w=p.u;w.size.value.set(e,t),w.at.value.set(r[0]*e,r[1]*t,a),w.S.value=o,w.kind.value=s,w.px.value=1/i,(f||M.width!==T)&&(f=!1,M.setSize(T,E),C(),g.r.setRenderTarget(M),g.r.clear(),g.r.render(u,g.cam)),Li(g,p,v,T,E,0,0,e,t)},down(v,T){let E=v-r[0]*e,g=T-r[1]*t;l=Math.hypot(E,g)<o*.09?["move",E,g]:["turn",Math.atan2(g,E)-a]},move(v,T){l&&(l[0]==="move"?r=[le((v-l[1])/e,.1,.9),le((T-l[2])/t,.15,.85)]:a=Math.atan2(T-r[1]*t,v-r[0]*e)-l[1],f=!0)},up(){l=null},key(v,T){if(!T)return;let E={ArrowLeft:-.05,ArrowRight:.05}[v];E&&(a+=E,f=!0)},read:()=>null,restart(){y(s)},dark:!0,more:()=>[[xp[(s+1)%4],()=>y((s+1)%4)]],dispose(){d?.dispose(),M?.dispose()},peek:()=>({used:x,MOST:A,kind:xp[s],a})}}function yp(n){let e=1,t=1,i=0,s,r,a=0,o=[],c=.5,l=.62,f=null,d=3,u=null,p=1,M=0,P=.012,x=()=>n.preview?2300:n.touch?4600:12e3;function h(){let S=It(d),R=()=>Math.sqrt(-2*Math.log(S()||1e-9))*Math.cos(6.2832*S());i=x(),s=new Float32Array(i*3),r=new Float32Array(i*3);let C=.45+S()*.5,I=S()<.5?1:-1,y=.3+S()*.24,v=1,T=v+C,E=1.5,g=Math.sqrt(2*T/E)*.94,w=Math.asin(le(y/E*1.5,0,.9))*I,m=-Math.cos(w)*g,_=Math.sin(w)*g;o=[{m:v,p:[-E*C/T,0,0],v:[-m*C/T,-_*C/T,0],r:.44},{m:C,p:[E*v/T,0,(S()-.5)*.2],v:[m*v/T,_*v/T,0],r:.3}];let L=[[S()*.7-.35,S()*6.28,I],[.5+S()*.9,S()*6.28,S()<.7?I:-I]];for(let D=0;D<i;D++){let N=D<i*.62?0:1,F=o[N],[O,k,W]=L[N],G=Math.min(F.r*1.25,F.r*(.1+.42*Math.sqrt(-Math.log(1-S()*.93)))),H=S()*6.2832,q=H-.62*Math.sin(2*(H+6.5*G/F.r*W)),$=Math.sqrt(F.m*G*G/Math.pow(G*G+P,1.5))*W,z=Math.cos(q)*G,X=Math.sin(q)*G,Q=R()*.012,re=-Math.sin(q)*$,ne=Math.cos(q)*$,pe=Math.cos(O),ye=Math.sin(O),me=Math.cos(k),de=Math.sin(k),j=(Te,ge,je)=>{let Ge=ge*pe-je*ye,Y=ge*ye+je*pe;return[Te*me-Ge*de,Te*de+Ge*me,Y]},fe=j(z,X,Q),ve=j(re,ne,R()*.03);for(let Te=0;Te<3;Te++)s[D*3+Te]=F.p[Te]+fe[Te],r[D*3+Te]=F.v[Te]+ve[Te]}a=0}function b(){if(u)return u;u=document.createElement("canvas"),u.width=u.height=16;let S=u.getContext("2d"),R=S.createRadialGradient(8,8,0,8,8,8);return R.addColorStop(0,"rgba(11,12,13,1)"),R.addColorStop(.45,"rgba(11,12,13,.85)"),R.addColorStop(1,"rgba(11,12,13,0)"),S.fillStyle=R,S.fillRect(0,0,16,16),u}let A=(S,R,C)=>{let I=S*Math.cos(c)-R*Math.sin(c),y=S*Math.sin(c)+R*Math.cos(c),v=Math.cos(l),T=Math.sin(l),E=y*T-C*v,g=y*v+C*T,w=1/(1+g*.16);return[e/2+I*p*w,t/2+E*p*w,g,w]};return{size(S,R){e=S,t=R,p=Math.min(e,t*1.25)*(n.preview?.5:.44),i!==x()&&h()},step(S){f||(c+=S*.05+M*S),M*=Math.exp(-S*2);let R=Math.min(S,.033)*.21,C=2,I=R/C;a+=S;for(let y=0;y<C;y++){let[v,T]=o,E=T.p[0]-v.p[0],g=T.p[1]-v.p[1],w=T.p[2]-v.p[2],m=E*E+g*g+w*w,_=1/Math.pow(m+.03,1.5),L=[0,1,2].map($=>T.v[$]-v.v[$]),D=.55*Math.exp(-m*5.5);[E,g,w].forEach(($,z)=>{v.v[z]+=($*_*T.m+L[z]*D*T.m/(v.m+T.m))*I,T.v[z]-=($*_*v.m+L[z]*D*v.m/(v.m+T.m))*I});for(let $ of o)for(let z=0;z<3;z++)$.p[z]+=$.v[z]*I;let[N,F,O]=v.p,[k,W,G]=T.p,H=v.m*I,q=T.m*I;for(let $=0;$<i*3;$+=3){let z=s[$],X=s[$+1],Q=s[$+2],re=N-z,ne=F-X,pe=O-Q,ye=k-z,me=W-X,de=G-Q,j=re*re+ne*ne+pe*pe+P,fe=ye*ye+me*me+de*de+P,ve=H/(j*Math.sqrt(j)),Te=q/(fe*Math.sqrt(fe));r[$]+=re*ve+ye*Te,r[$+1]+=ne*ve+me*Te,r[$+2]+=pe*ve+de*Te,s[$]=z+r[$]*I,s[$+1]=X+r[$+1]*I,s[$+2]=Q+r[$+2]*I}}a>(n.preview?30:75)&&(d++,h())},draw(S){let R=b(),C=n.preview?Math.max(.75,e*.003):n.touch?1:1.45,I=Math.cos(c),y=Math.sin(c),v=Math.cos(l),T=Math.sin(l),E=le((n.preview?30:75)-a,0,1)*le(a*1.5);S.globalAlpha=.62*E;for(let g=0;g<i*3;g+=3){let w=s[g],m=s[g+1],_=s[g+2],L=w*y+m*I,D=L*v+_*T,N=1/(1+D*.16),F=C*N*(.75+g%7*.09);S.drawImage(R,e/2+(w*I-m*y)*p*N-F,t/2+(L*T-_*v)*p*N-F,F*2,F*2)}S.globalAlpha=E,o.map((g,w)=>[...A(...g.p),w]).sort((g,w)=>w[2]-g[2]).forEach(([g,w,,m,_])=>Nt(S,_?"steel":"black",g,w,p*(_?.024:.031)*m)),S.globalAlpha=1},down(S,R){f=[S,R],M=0},move(S,R){if(!f)return;let C=(S-f[0])/p;c-=C*1.6,M=-C*14,l=le(l+(R-f[1])/p*1.4,.05,1.5),f=[S,R]},up(){f=null,M=le(M,-2,2)},read:()=>[i.toLocaleString("en-US"),"stars"],restart(){d++,h()},redo:"New pair",peek:()=>({n:i,t:a,bad:s.some(S=>!(Math.abs(S)<1e4)),apart:Math.hypot(...[0,1,2].map(S=>o[0].p[S]-o[1].p[S]))})}}var Uy="precision highp float;varying vec2 q;uniform sampler2D A,B;uniform vec2 px,asp;uniform float dt,k;",_p={push:"uniform vec4 at;uniform vec3 what;void main(){vec2 d=(q-at.xy)*asp;vec4 c=texture2D(A,q);gl_FragColor=c+vec4(what,0.)*exp(-dot(d,d)/at.z);}",carry:"void main(){vec2 c=q-dt*texture2D(B,q).xy/asp;gl_FragColor=texture2D(A,c)/(1.+k*dt);}",curl:"void main(){float l=texture2D(A,q-vec2(px.x,0)).y,r=texture2D(A,q+vec2(px.x,0)).y,b=texture2D(A,q-vec2(0,px.y)).x,t=texture2D(A,q+vec2(0,px.y)).x;gl_FragColor=vec4((r-l-t+b)*.5,0,0,1);}",swirl:"void main(){float l=abs(texture2D(B,q-vec2(px.x,0)).x),r=abs(texture2D(B,q+vec2(px.x,0)).x),b=abs(texture2D(B,q-vec2(0,px.y)).x),t=abs(texture2D(B,q+vec2(0,px.y)).x),c=texture2D(B,q).x;vec2 f=vec2(t-b,l-r)*.5;f=f/(length(f)+1e-4)*k*c;gl_FragColor=vec4(texture2D(A,q).xy+f*dt,0,1);}",spread:"void main(){float l=texture2D(A,q-vec2(px.x,0)).x,r=texture2D(A,q+vec2(px.x,0)).x,b=texture2D(A,q-vec2(0,px.y)).y,t=texture2D(A,q+vec2(0,px.y)).y;vec2 c=texture2D(A,q).xy;if(q.x-px.x<0.)l=-c.x;if(q.x+px.x>1.)r=-c.x;if(q.y-px.y<0.)b=-c.y;if(q.y+px.y>1.)t=-c.y;gl_FragColor=vec4((r-l+t-b)*.5,0,0,1);}",press:"void main(){float l=texture2D(A,q-vec2(px.x,0)).x,r=texture2D(A,q+vec2(px.x,0)).x,b=texture2D(A,q-vec2(0,px.y)).x,t=texture2D(A,q+vec2(0,px.y)).x;gl_FragColor=vec4((l+r+b+t-texture2D(B,q).x)*.25,0,0,1);}",settle:"void main(){float l=texture2D(B,q-vec2(px.x,0)).x,r=texture2D(B,q+vec2(px.x,0)).x,b=texture2D(B,q-vec2(0,px.y)).x,t=texture2D(B,q+vec2(0,px.y)).x;gl_FragColor=vec4(texture2D(A,q).xy-vec2(r-l,t-b)*.5,0,1);}",fade:"void main(){gl_FragColor=texture2D(A,q)*k;}",look:`float hash(vec2 p){vec3 a=fract(vec3(p.xyx)*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}float thick(vec2 u){vec2 c=texture2D(A,u).xy;return 1.-exp(-(c.x+c.y)*1.3);}
   void main(){vec2 c=max(texture2D(A,q).xy,0.);float e=1.6;vec2 g=vec2(thick(q+vec2(px.x*e,0))-thick(q-vec2(px.x*e,0)),thick(q+vec2(0,px.y*e))-thick(q-vec2(0,px.y*e)));float sh=0.;for(int i=1;i<=6;i++)sh+=thick(q+vec2(-.010,.017)*float(i)*.6/vec2(asp.x,1.))*(1.-float(i)/7.);
   vec3 paper=vec3(.900,.900,.885)*(1.03-.10*length(q-vec2(.32,.72)));paper*=1.-.055*sh;vec3 col=paper*exp(-c.x*vec3(3.5,3.25,2.95)-c.y*vec3(.02,2.55,5.0));float lit=dot(g,normalize(vec2(-.55,.80)));col*=1.+clamp(-lit*1.5,-.35,.5);col+=vec3(1.,.99,.97)*.10*smoothstep(.02,.30,-lit)*smoothstep(.2,1.4,c.x+c.y);gl_FragColor=vec4(pow(clamp(col,0.,1.),vec3(1./2.2))+(hash(gl_FragCoord.xy)-.5)/255.,1.);}`};function Wr(n){let e=1,t=1,i=1,s=null,r=null,a=null,o=null,c=[],l=[],f=[],d=null,u=null,p=0,M=0,P=0,x=0,h=0,b=0,A=null,S=[],R=0,C=0,I=.016,y=null,v=null,T=(N,F)=>new Pt(N,F,{type:Ct,format:ln,depthBuffer:!1,minFilter:xt,magFilter:xt,generateMipmaps:!1}),E=()=>{for(let N of[...c,...l,...f,d,u])N?.dispose();c=[],l=[],f=[],d=u=null};function g(){if(!o){o={};for(let N in _p)o[N]=new Rt({depthTest:!1,depthWrite:!1,blending:Ht,uniforms:{A:{value:null},B:{value:null},px:{value:new et},asp:{value:new et(1,1)},dt:{value:.016},k:{value:0},at:{value:new St},what:{value:new ee}},vertexShader:"varying vec2 q;void main(){q=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:Uy+_p[N]});a=new ft(new Zt(2,2),o.push),a.frustumCulled=!1,r=new Wt,r.add(a)}}function w(N){if(s===N&&c.length)return;E(),s=N;let F=n.preview?96:n.touch?128:176,O=n.preview?360:n.touch?640:1100,k=Math.min(e,t);p=Math.round(F*e/k),M=Math.round(F*t/k),P=Math.min(1800,Math.round(O*e/k)),x=Math.min(1800,Math.round(O*t/k)),c=[T(p,M),T(p,M)],f=[T(p,M),T(p,M)],d=T(p,M),u=T(p,M),l=[T(P,x),T(P,x)],g();for(let W of[...c,...l,...f])N.r.setRenderTarget(W),N.r.clear();if(n.preview)for(let W=0;W<260;W++)D(1/60),L(N,1/60)}function m(N,F,O,k,W,G,H=0){let q=o[F],$=q.uniforms;return a.material=q,$.A.value=O.texture,$.B.value=k?k.texture:null,$.px.value.set(1/(F==="look"?P:p),1/(F==="look"?x:M)),$.asp.value.set(e/t,1),$.dt.value=G,$.k.value=H,W&&(N.r.setRenderTarget(W),N.r.render(r,N.cam)),$}function _(N,F,O,k,W,G,H,q){let $=(z,X,Q)=>{let re=o.push.uniforms;re.at.value.set(F/e,1-O/t,Q,0),re.what.value.set(...X),m(N,"push",z[0],null,z[1],0),z.reverse()};$(c,[k/t,-W/t,0],G*G*1.9),H&&$(l,q?[0,H,0]:[H,0,0],G*G)}function L(N,F){for(let O of S)_(N,...O);S=[],R>0&&(R-=F,m(N,"fade",l[0],null,l[1],F,.93),l.reverse()),m(N,"curl",c[0],null,d,F),m(N,"swirl",c[0],d,c[1],F,n.preview?9:13),c.reverse(),m(N,"spread",c[0],null,u,F),m(N,"fade",f[0],null,f[1],F,.8),f.reverse();for(let O=0;O<(n.touch||n.preview?14:22);O++)m(N,"press",f[0],u,f[1],F),f.reverse();m(N,"settle",c[0],f[0],c[1],F),c.reverse(),m(N,"carry",c[0],c[0],c[1],F,.16),c.reverse(),m(N,"carry",l[0],c[0],l[1],F,n.preview?.17:.05),l.reverse()}function D(N){if(h+=N,!(n.preview||C<1))return;let F=Math.min(e,t);for(let[O,k]of[[0,0],[1,0]]){let W=h*(.62+O*.17)+O*3.1,G=e/2+Math.cos(W)*e*.3,H=t/2+Math.sin(W*1.31+O)*t*.3,q=-Math.sin(W)*F*.9+Math.cos(h*2.1+O)*F*.35,$=Math.cos(W*1.31+O)*F*.9+Math.sin(h*1.7+O)*F*.35;S.push([G,H,q*.22,$*.22,.026,k?.15:.135,k])}}return{size(N,F,O){Math.abs(N-e)+Math.abs(F-t)>1&&E(),e=N,t=F,i=O},step(N){I=N,D(N)},draw(N){let F=Math.round(e*i),O=Math.round(t*i),k=Ii(F,O);if(!k){N.fillStyle="#ebebe8",N.fillRect(0,0,e,t),n.preview||Qt(N,"This one needs 3D graphics, which are off in this browser.",e/2,t/2,16,$i,"center");return}g(),!(n.preview&&!gs(k,y||=Object.keys(o).map(W=>{let G=new ft(a.geometry,o[W]),H=new Wt;return G.frustumCulled=!1,H.add(G),[H,W==="look"?null:v||=T(4,4)]})))&&(w(k),L(k,le(I,.004,.033)),m(k,"look",l[0],null,null,0),Li(k,r,N,F,O,0,0,e,t))},down(N,F){C=1,A=[N,F];let O=Math.min(e,t);S.push([N,F,0,0,.04,.95,b])},move(N,F){let O=A;if(!O){if(!n.touch){C=Math.max(C,.5);let H=Wr.last;H&&S.push([N,F,(N-H[0])*5,(F-H[1])*5,.03,0,0]),Wr.last=[N,F]}return}let k=N-O[0],W=F-O[1],G=Math.min(12,Math.ceil(Math.hypot(k,W)/14));for(let H=1;H<=G;H++)S.push([O[0]+k*H/G,O[1]+W*H/G,k*13/G,W*13/G,.02,b?.55:.42,b]);A=[N,F]},up(){A=null},out(){Wr.last=null},read:()=>null,restart(){R=.9,C=1},redo:"Clean water",dispose(){if(E(),o)for(let N in o)o[N].dispose();a?.geometry.dispose(),o=null,Wr.last=null},peek:()=>({gw:p,gh:M,dw:P,color:b,any:C,live:c.length})}}var ky=Uint16Array.from({length:4097},(n,e)=>Kn.toHalfFloat(e/1024));function Mp(n){let e=n.preview?92:n.touch?130:170,t=e*2+1,i=1,s=1,r=1,a=new Float32Array(t*t),o=new Float32Array(t*t),c=new Uint8Array(t*t),l=new Uint8Array(t*t),f=null,d=null,u=null,p=1,M=0,P=.42,x=.001,h=null,b=0,A=0,S=[],R=.42,C=null,I=0,y=new Uint8Array(t*t),v=[];for(let L=1;L<t-1;L++)for(let D=1;D<t-1;D++){let N=D-e,F=L-e;Math.max(Math.abs(N),Math.abs(F),Math.abs(N+F))<e-1&&(y[L*t+D]=1,v.push(L*t+D))}let T=Int32Array.from(v),E=[1,-1,t,-t,t-1,1-t];function g(){R=.36+Math.random()*.16,S=Array.from({length:5},()=>[le(R+(Math.random()-.5)*.3,.28,.72),Math.pow(10,-3.6+Math.random()*1.5)]),h=null,a.fill(0);for(let D of T)a[D]=S[0][0];let L=e*t+e;a[L]=1.2,p=1,M=0,I++,A=Math.random()*1.05}function w(){let L=S[Math.min(4,Math.floor(p/e*5.4))];P+=((h===null?L[0]:.3+h*.42)-P)*.02,x+=(L[1]-x)*.02;for(let N of T)l[N]=a[N]>=1?1:0;for(let N of T){let F=l[N]||l[N+1]||l[N-1]||l[N+t]||l[N-t]||l[N+t-1]||l[N-t+1]?1:0;c[N]=F,o[N]=F?0:a[N]}for(let N of T){let F=o[N],O=(y[N+1]?o[N+1]:P)+(y[N-1]?o[N-1]:P)+(y[N+t]?o[N+t]:P)+(y[N-t]?o[N-t]:P)+(y[N+t-1]?o[N+t-1]:P)+(y[N-t+1]?o[N-t+1]:P);a[N]=(c[N]?a[N]+x:0)+F+.5*(O/6-F)}let D=e*t+e;for(;p<e-2&&a[D+p+1]>=1;)p++}function m(L){if(u===L)return;u=L,f?.dispose(),f=new jn(new Uint16Array(t*t),t,t,ga,Ct),f.minFilter=f.magFilter=xt;let D={T:{value:f},res:{value:new et},c:{value:new ee},spin:{value:0},n:{value:t},sway:{value:0}},N=new ft(new Zt(2,2),new Rt({depthTest:!1,depthWrite:!1,blending:Ht,uniforms:D,vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`precision highp float;uniform sampler2D T;uniform vec2 res;uniform vec3 c;uniform float spin,n,sway;
      float hash(vec2 p){vec3 a=fract(vec3(p.xyx)*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
      float ice(vec2 p){float j=p.y*1.1547005,i=p.x-j*.5;return texture2D(T,(vec2(i,j)+n*.5)/n).r;}
      float high(vec2 p){float s=ice(p);return smoothstep(.72,1.12,s)*.75+.55*(1.-exp(-max(s-1.,0.)*1.15));}
      vec3 night(vec2 q){float d=length(q-vec2(-.35,.45));return mix(vec3(.056,.060,.067),vec3(.0068,.0075,.0090),smoothstep(0.,1.5,d));}
      void main(){vec2 s=gl_FragCoord.xy,q=(s-res*.5)/min(res.x,res.y)*2.;vec2 p=(s-c.xy)/c.z;float a=cos(spin),b=sin(spin);p=vec2(p.x*a-p.y*b,p.x*b+p.y*a);float e=max(.55,.8/c.z);
       float h=high(p),m=smoothstep(.25,.62,ice(p)>.0?smoothstep(.86,1.04,ice(p)):0.);vec2 g=vec2(high(p+vec2(e,0))-high(p-vec2(e,0)),high(p+vec2(0,e))-high(p-vec2(0,e)))/(2.*e);g=vec2(g.x*a+g.y*b,-g.x*b+g.y*a);
       vec3 nn=normalize(vec3(-g*2.6,1.)),bg=night(q),col=bg;float halo=0.;for(int i=1;i<=8;i++){float f=float(i)/8.;halo+=smoothstep(.8,1.05,ice(p*(1.-f*.05)-vec2(0.,0.)))*(1.-f);}
       if(m>0.){vec3 L=normalize(vec3(-.55,.70,.62)),V=vec3(0,0,1),H=normalize(L+V);float lit=dot(nn,L),edge=length(g);vec3 through=night(q+nn.xy*1.3)*2.3;vec3 col2=through+vec3(.38,.41,.45)*(.10+.45*h)*smoothstep(-.4,1.,lit)+vec3(.72,.78,.85)*smoothstep(.06,.62,edge)*.55*(.45+.55*smoothstep(-.5,.7,lit));
        col2+=vec3(1.,.985,.95)*(1.3*pow(max(dot(nn,H),0.),46.)*smoothstep(.02,.2,edge)+2.6*pow(max(dot(nn,normalize(vec3(-.62,.50,.60))),0.),180.))+vec3(1.)*.40*pow(max(dot(nn,normalize(vec3(.80,-.42,.42))),0.),26.);col=mix(bg,col2,m);}
       col=col*1.55;col=col*(2.51*col+.03)/(col*(2.43*col+.59)+.14);gl_FragColor=vec4(pow(clamp(col,0.,1.),vec3(1./2.2))+(hash(s)-.5)/255.,1.);}`}));N.frustumCulled=!1,d=new Wt,d.add(N),d.u=D,d.q=N}g();let _=n.preview;return{dark:!0,size(L,D,N){i=L,s=D,r=N},step(L){if(b+=L,p<e-3){let D=n.preview?2:n.touch?3:4;for(let N=0;N<D;N++)w();if(_){let N=performance.now();for(;performance.now()-N<7&&p<e*.6;)w();_=p<e*.6}}else M+=L,n.preview&&M>4.5&&g()},draw(L){let D=Math.round(i*r),N=Math.round(s*r),F=Ii(D,N);if(!F){L.fillStyle="#141517",L.fillRect(0,0,i,s),n.preview||Qt(L,"This one needs 3D graphics, which are off in this browser.",i/2,s/2,16,"#c9ccce","center");return}if(m(F),n.preview&&!gs(F,[[d,null]]))return;let O=f.image.data;for(let H=0;H<a.length;H++)O[H]=ky[Math.min(4096,a[H]*1024)|0];f.needsUpdate=!0;let k=d.u,W=!n.preview&&s<500,G=(n.preview?.445:W?.42:i<s?.46:.43)*Math.min(i,s);k.res.value.set(D,N),k.c.value.set(D/2,N/2+(n.preview||W?0:6*r),G*r/e),k.spin.value=A+b*.035,Li(F,d,L,D,N,0,0,i,s)},down(L,D){C=D,h=le(1-D/s)},move(L,D){C!==null&&(h=le(1-D/s))},up(){C=null},key(L,D){D&&(L==="ArrowUp"&&(h=le((h??.5)+.1)),L==="ArrowDown"&&(h=le((h??.5)-.1)))},read:()=>[(p/e*4).toFixed(1)+" mm",h===null?"across, falling through its own weather":`across, in ${h>.66?"damp":h>.33?"ordinary":"dry"} air`],restart:g,redo:"New flake",dispose(){f?.dispose(),d?.q.material.dispose(),d?.q.geometry.dispose()},peek:()=>({reach:p,R:e,count:I,wet:h,bad:a.some(L=>!(L>=0&&L<1e3))})}}var Oy=[0,3,5,7,10],By=n=>98*Math.pow(2,(Oy[n%5]+12*Math.floor(n/5))/12);function bp(n){let e=1,t=1,i=[],s=null,r=0,a=0,o=0,c=!0,l=null,f=null,d={x:.2,y:.3,vx:.33,vy:.21},u=0,p=n.preview?9:0;function M(){let b=p||le(Math.round(e/58),7,21),A=n.preview?e*.13:Math.max(26,e*.055);r=n.preview?t*.1:t>e?132:t<500?78:104,a=n.preview?t*.9:t-(t<500?46:74),i=Array.from({length:b},(S,R)=>({i:R,x:it(A,e-A,b>1?R/(b-1):.5),a:new Float32Array(6),p:new Float32Array(6),s:it(n.preview?3.2:4.4,1.5,R/(b-1||1)),heat:0,buf:null}))}function P(b,A,S){if(!(n.preview||!c))try{if(l||(l=new(window.AudioContext||window.webkitAudioContext),f=l.createDynamicsCompressor(),f.connect(l.destination)),l.state==="suspended"&&l.resume(),!b.buf){let y=l.sampleRate,v=By(b.i),T=Math.round(y*3.2),E=Math.max(2,Math.round(y/v-.5)),g=l.createBuffer(1,T,y),w=g.getChannelData(0),m=new Float32Array(E),_=0;for(let D=0;D<E;D++)_+=(Math.random()*2-1-_)*.55,m[D]=_;let L=Math.pow(.001,1/(v*4.2));for(let D=0,N=0;D<T;D++){let F=(N+1)%E,O=m[N];w[D]=O*Math.min(1,(T-D)/(y*.3)),m[N]=(m[N]+m[F])*.5*L,N=F}b.buf=g}let R=l.createBufferSource(),C=l.createGain(),I=l.createBiquadFilter();if(R.buffer=b.buf,I.type="lowpass",I.frequency.value=900+5200*A+1800*Math.abs(S-.5),C.gain.value=.12+.42*A,R.connect(I),I.connect(C),l.createStereoPanner){let y=l.createStereoPanner();y.pan.value=le(b.x/e*2-1,-1,1)*.6,C.connect(y),y.connect(f)}else C.connect(f);R.start(),R.onended=()=>{R.disconnect(),C.disconnect()}}catch{c=!1}}function x(b,A,S){let R=le((A-r)/(a-r),.04,.96),C=le(S,.12,1),I=x.dir||1;for(let y=0;y<6;y++){let v=y+1;b.a[y]=b.a[y]*.4+I*C*2*Math.sin(v*Math.PI*R)/(v*v*Math.PI*Math.PI*R*(1-R)),b.p[y]=0}b.heat=1,u++,P(b,C,R)}function h(b,A,S){for(let R of i)if((b[0]-R.x)*(A[0]-R.x)<=0&&b[0]!==A[0]){let C=(R.x-b[0])/(A[0]-b[0]),I=b[1]+(A[1]-b[1])*C;I>r&&I<a&&(x.dir=Math.sign(A[0]-b[0]),x(R,I,S))}}return{size(b,A){e=b,t=A,M()},step(b){o+=b;for(let A of i){for(let S=0;S<6;S++)A.p[S]+=b*6.2832*(3.4+A.i*.42*9/Math.max(9,i.length))*(S+1),A.a[S]*=Math.exp(-b*(.75+S*.55));A.heat*=Math.exp(-b*1.3)}if(n.preview){let A=[d.x*e,d.y*t];d.x+=d.vx*b,d.y+=d.vy*b,(d.x<.06||d.x>.94)&&(d.vx*=-1,d.x=le(d.x,.06,.94)),(d.y<.2||d.y>.8)&&(d.vy*=-1,d.y=le(d.y,.2,.8)),h(A,[d.x*e,d.y*t],.75)}},draw(b){let A=Math.min(n.preview?e*.05:34,(i[1]?.x-i[0]?.x||60)*.62),S=34,R=(y,v,T)=>{let E=0;for(let g=0;g<6;g++)E+=y.a[g]*Math.sin((g+1)*Math.PI*v)*Math.cos(y.p[g]-T*(g+1));return E*A},C=(y,v,T,E)=>{b.beginPath();for(let g=0;g<=S;g++){let w=g/S,m=y.x+R(y,w,v)+T*(.4+Math.sin(Math.PI*w)),_=r+(a-r)*w+E;g?b.lineTo(m,_):b.moveTo(m,_)}};b.lineCap="butt",b.lineJoin="round";for(let y of i){let v=n.preview?5:9;for(let[T,E]of[[5,.045],[3,.06],[1.4,.08]])C(y,0,v*.7,v),b.strokeStyle=`rgba(12,13,18,${E})`,b.lineWidth=y.s*T,b.stroke()}for(let y of i){let v=le(y.heat),T=Math.abs(y.a[0])+Math.abs(y.a[1])>.02,E=[126,130,134].map(g=>Math.round(it(g,9,v))).join();if(T)for(let g=1;g<=7;g++)C(y,g*.42,0,0),b.strokeStyle=`rgba(${E},${(.17*(1-g/8)).toFixed(3)})`,b.lineWidth=y.s,b.stroke();C(y,0,0,0),b.strokeStyle=`rgb(${E})`,b.lineWidth=y.s,b.stroke(),b.save(),b.translate(-y.s*.17,0),b.strokeStyle="rgba(255,255,255,.82)",b.lineWidth=y.s*.3,C(y,0,0,0),b.stroke(),b.restore()}let I=n.preview?t*.028:11;for(let y of[r,a]){let v=i[0].x-I*1.6,T=i[i.length-1].x+I*1.6;b.save(),b.shadowColor="rgba(12,13,18,.30)",b.shadowBlur=I*1.5*b.getTransform().a,b.shadowOffsetY=I*.8*b.getTransform().a;let E=b.createLinearGradient(0,y-I/2,0,y+I/2);E.addColorStop(0,"#4a4d51"),E.addColorStop(.22,"#1d1f21"),E.addColorStop(1,"#08090a"),b.fillStyle=E,b.beginPath(),b.roundRect?b.roundRect(v,y-I/2,T-v,I,I/2):b.rect(v,y-I/2,T-v,I),b.fill(),b.restore();for(let g of i)Nt(b,"steel",g.x,y,I*.62,-.25)}n.preview&&Nt(b,"steel",d.x*e,d.y*t,e*.034,.5)},down(b,A){s=[b,A,performance.now()];let S=null,R=16;for(let C of i)Math.abs(C.x-b)<R&&(R=Math.abs(C.x-b),S=C);S&&A>r&&A<a&&(x.dir=1,x(S,A,.55))},move(b,A){let S=performance.now();if(s){let R=Math.abs(b-s[0])/Math.max(6,S-s[2]);h(s,[b,A],.16+R*.3)}s=[b,A,S]},up(){n.touch&&(s=null)},out(){s=null},key(b,A){if(!A)return;let S={ArrowLeft:-1,ArrowRight:1}[b];S&&(this.at=le((this.at??(S>0?-1:i.length))+S,0,i.length-1),x(i[this.at],it(r,a,.3),.6))},type(b){let A="asdfghjkl;qwertyuiop".indexOf(b.toLowerCase());return A<0||!i[A]?!1:(x(i[A],it(r,a,.3),.6),!0)},read:()=>null,restart(){for(let b of i)b.a.fill(0)},redo:"Quiet",more:()=>[[c?"Sound off":"Sound on",()=>{c=!c}]],dispose(){l?.close?.(),l=null},peek:()=>({n:i.length,played:u,loud:c,state:l?.state,move:Math.max(...i.map(b=>Math.abs(b.a[0])))})}}function wp(n){let e=1,t=1,i=n.preview?7:0,s=15,r=1,a=-1,o=null,c=1,l=[],f=10,d=0,u=1,p=n.preview?40:60,M=n.preview?14:22;function P(){s=n.preview||e<700?13:19;let h=n.preview?e*.1:Math.max(24,e*.07),b=(e-h*2)/(s-1);f=Math.min(b*.4,t*(n.preview?.045:.04)),l=Array.from({length:s},(R,C)=>h+C*b);let A=n.preview?t*.12:t>e?150:t<500?80:118,S=n.preview?t*.88:t-(t<500?52:84);d=(A+S)/2,u=(S-A)/2-f}let x=h=>{let b=(M+h)/p*6.28318,A=o?o[h]:c;return Math.cos(b*i)*A};return{size(h,b){e=h,t=b,P()},step(h){a<0&&(i+=h*r)},draw(h){let b=Math.max(1,f*.07);for(let A=0;A<s;A++)h.strokeStyle="rgba(12,13,18,.13)",h.lineWidth=b,h.beginPath(),h.moveTo(l[A],d-u),h.lineTo(l[A],d+u),h.stroke();for(let A=0;A<s;A++){let S=x(A);Nt(h,A===s>>1?"steel":"black",l[A],d+S*u,f,.35+.55*S*S)}},down(h,b){let A=0;for(let S=0;S<s;S++)Math.abs(l[S]-h)<Math.abs(l[A]-h)&&(A=S);a=A,o||(o=l.map(()=>c)),this.move(h,b)},move(h,b){if(a<0)return;let A=0;for(let I=0;I<s;I++)Math.abs(l[I]-h)<Math.abs(l[A]-h)&&(A=I);let S=le((b-d)/u,-1,1),R=Math.min(a,A),C=Math.max(a,A);i=0;for(let I=R;I<=C;I++)o[I]=S;a=A},up(){a=-1},read:()=>[Math.max(0,Math.ceil(p-i%p))+" s","until they line up again"],restart(){i=0,o=null,c=1},redo:"Line them up",more:()=>[[r===1?"Slow motion":"Normal speed",()=>{r=r===1?.3:1}]],peek:()=>({n:s,t:i,own:!!o})}}var Zs={magnet:{make:Fd,name:"Magnet",line:"Pull a drop of liquid through a maze.",hint:["Move the magnet to lead the liquid","Drag to lead the liquid"]},sling:{make:Nd,name:"Slingshot",line:"One push, then gravity takes over.",hint:["Drag back and let go","Drag back and let go"]},four:{make:kd,name:"Four in a row",line:"Against a computer that shows its thinking.",hint:["Yours are steel. Pick a wire","Yours are steel. Tap a wire"]},balance:{make:zd,name:"Balance",line:"You balance one rod. It balances two.",hint:["Click, then move the mouse to keep the rod up","Drag left and right to keep the rod up"]},go:{make:tp,name:"Go",line:"First to capture a stone wins.",hint:["You are black. Surround a white stone","You are black. Surround a white stone"]},hockey:{make:np,name:"Air hockey",line:"It works out where the puck will be.",hint:["Move the steel mallet","Drag to move the steel mallet"]},route:{make:sp,name:"Shortest route",line:"One loop through every pin.",hint:["Click the pins one after another","Drag through the pins, one after another"]},mirrors:{make:ap,name:"Light",line:"Turn the mirrors until it gets there.",hint:["Drag around a mirror to turn it. Light the white ball","Drag around a mirror to turn it. Light the white ball"]},drive:{make:Vd,name:"Learning to drive",line:"They start with no idea what a road is.",hint:["Draw a loop to give them a new road","Draw a loop to give them a new road"]},walk:{make:Yd,name:"Learning to walk",line:"One body, before and after practice.",hint:["Click a walker to push it","Tap a walker to push it"]},slime:{make:jd,name:"Slime mold",line:"No brain, and it still joins the food up.",hint:["Click to put down food, or to take it away","Tap to put down food, or to take it away"]},learn:{make:ep,name:"Learning to draw",line:"Draw something and a network copies it.",hint:["Draw anything in the first square","Draw anything in the first square"]},write:{make:lp,name:"Learning to write",line:"A tiny language model reads my essays.",hint:["Type a few letters and it carries on","Tap a letter to choose what comes next"]},bridge:{make:cp,name:"Bridge",line:"It cuts away whatever isn\u2019t helping.",hint:["Drag the road, the steel supports or the white weights","Drag the road, the steel supports or the white weights"]},wind:{make:hp,name:"Wind tunnel",line:"Tilt the wing, or draw your own.",hint:["Drag the wing to tilt it, or draw a shape","Drag the wing to tilt it, or draw a shape"]},market:{make:up,name:"Market",line:"Nobody sets the price.",hint:["Darker means more orders waiting at that price","Darker means more orders waiting at that price"]},water:{make:dp,name:"Water",line:"Every bright line is sunlight, bent by the surface.",hint:["Move over the water, or drag a ball","Drag across the water, or drag a ball"]},coral:{make:pp,name:"Coral",line:"Two chemicals and one rule.",hint:["Draw to start it growing somewhere new","Draw to start it growing somewhere new"]},flock:{make:gp,name:"Flock",line:"Each bird watches the seven nearest.",hint:["You are the hawk. Move through them","You are the hawk. Drag through them"]},prism:{make:vp,name:"Prism",line:"Glass bends every color differently.",hint:["Drag the edge of the glass to turn it, or the middle to move it","Drag the edge of the glass to turn it, or the middle to move it"]},ink:{make:Wr,name:"Ink",line:"Water, worked out sixty times a second.",hint:["Drag to pour ink, or stir without pressing","Drag to pour ink"]},snow:{make:Mp,name:"Snowflake",line:"Grown while you watch. Never the same twice.",hint:["Drag up for damper air, down for drier","Drag up for damper air, down for drier"]},strings:{make:bp,name:"Strings",line:"Steel wire you can play.",hint:["Sweep across the wires. This one has sound","Swipe across the wires. This one has sound"]},pendulums:{make:wp,name:"Pendulums",line:"They drift apart, then find each other again.",hint:["Drag across them to start them somewhere else","Drag across them to start them somewhere else"]},galaxies:{make:yp,name:"Galaxies",line:"Two meet, and hardly a star collides.",hint:["Drag to look around them","Drag to look around them"]}},ou=()=>Math.min(devicePixelRatio||1,2);function nc(n,e,t=ou()){let i=n.clientWidth,s=n.clientHeight;return!i||!s?!1:((n.width!==Math.round(i*t)||n.height!==Math.round(s*t))&&(n.width=Math.round(i*t),n.height=Math.round(s*t),e.size(i,s,t)),!0)}function au(n,e,t=ou()){let i=n.getContext("2d");i.setTransform(t,0,0,t,0,0),i.clearRect(0,0,n.clientWidth,n.clientHeight),e.draw(i)}function Sp({touch:n,reduced:e,onleave:t}){let i=C=>document.getElementById(C),s=[...document.querySelectorAll("[data-toy]")].map(C=>({id:C.dataset.toy,c:C.querySelector("canvas"),toy:null,on:!1,still:!1})),r=!1,a=null,o=0,c=0,l=new IntersectionObserver(C=>{for(let I of C){let y=s.find(v=>v.c===I.target);y.on=I.isIntersecting}},{rootMargin:"45% 0px"});for(let C of s)l.observe(C.c);let f=i("room"),d=i("floor"),u=f.querySelector(".gauge b"),p=f.querySelector(".gauge span"),M=f.querySelector(".say"),P=[i("extra"),i("extra2")],x="",h=0,b=(C,I)=>{clearTimeout(b.t),C&&(M.textContent=C),M.style.opacity=C?1:0,C&&I<5e4&&(b.t=setTimeout(()=>{M.style.opacity=0},I))},A=()=>{let C=a.toy.more?.()||[];P.forEach((I,y)=>{I.hidden=!C[y],C[y]&&I.textContent!==C[y][0]&&(I.textContent=C[y][0])})};function S(C){requestAnimationFrame(S);let I=Math.min(.05,(C-c)/1e3||.016);if(c=C,document.hidden)return;if(a){if(!nc(d,a.toy))return;a.toy.step(I),au(d,a.toy);let E=a.toy.read(),g=E?E.join("|"):"";g!==x&&(x=g,u.textContent=E?E[0]:"",p.textContent=E?E[1]:""),A();return}if(r||!s.some(E=>E.on)||!Cd())return;o++;let y=!1,v=h>13?4:h>8?3:2,T=performance.now();s.forEach((E,g)=>{if(E.on){if(!E.toy){if(y)return;if(y=!0,E.toy=Zs[E.id].make({preview:!0,touch:n}),nc(E.c,E.toy),e)for(let w=0;w<420;w++)E.toy.step(1/60);E.c.classList.add("ready")}if(e){let w=E.c.width;(!E.still||!E.c.clientWidth||Math.round(E.c.clientWidth*ou())!==w)&&(nc(E.c,E.toy),au(E.c,E.toy),E.still=!0);return}(o+g)%v||nc(E.c,E.toy)&&(E.toy.step(Math.min(.05,I*v)),au(E.c,E.toy))}}),h+=(performance.now()-T-h)*.03}requestAnimationFrame(S);let R=C=>{let I=d.getBoundingClientRect();return[C.clientX-I.left,C.clientY-I.top]};return d.addEventListener("pointerdown",C=>{!a||C.pointerType==="mouse"&&C.button||(d.setPointerCapture(C.pointerId),M.style.opacity!=="0"&&b.t&&b("",0),a.toy.down?.(...R(C)))}),d.addEventListener("pointermove",C=>{C.isPrimary&&a?.toy.move?.(...R(C))}),d.addEventListener("pointerup",C=>a?.toy.up?.(...R(C))),d.addEventListener("pointercancel",C=>a?.toy.up?.(...R(C))),d.addEventListener("pointerleave",()=>a?.toy.out?.()),addEventListener("keydown",C=>{if(a){if(C.key==="Escape")return t();if(!(C.target.closest("button")&&(C.key==="Enter"||C.key===" "))){if(C.key.length===1&&!C.ctrlKey&&!C.metaKey&&!C.altKey&&a.toy.type?.(C.key))return C.preventDefault();/^Arrow|^ $|^Enter$/.test(C.key)&&(C.preventDefault(),a.toy.key?.(C.key,!0))}}}),addEventListener("keyup",C=>a?.toy.key?.(C.key,!1)),i("redo").addEventListener("click",()=>a?.toy.restart()),i("exit").addEventListener("click",()=>t()),P.forEach((C,I)=>C.addEventListener("click",()=>a?.toy.more?.()[I]?.[1]())),{enter(C){let I=Zs[C];this.exit(),f.hidden=!1,f.dataset.id=C,d.width=d.height=0;let y=I.make({preview:!1,touch:n,tell:b,get edge(){return u.parentElement.offsetLeft}});a={id:C,toy:y},f.setAttribute("aria-label",I.name),d.setAttribute("aria-label",`${I.name}. ${I.line} ${I.hint[n?1:0]}`),f.classList.toggle("dark",!!y.dark),i("redo").textContent=y.redo||"Restart",A(),x="",u.textContent=p.textContent="",b(I.hint[n?1:0],6e3),d.focus({preventScroll:!0})},exit(){a&&(a.toy.dispose?.(),a=null,f.hidden=!0,clearTimeout(b.t))},quiet(C){r=C},get id(){return a?.id},get toy(){return a?.toy},get tiles(){return s}}}var zy=new Wi(-1,1,1,-1,0,1),lu=class extends vn{constructor(){super(),this.setAttribute("position",new rn([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new rn([0,2,0,0,2,0],2))}},Hy=new lu,ic=class{constructor(e){this._mesh=new ft(Hy,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,zy)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var du={};n0(du,{N:()=>Ut,PROVEN:()=>Js,R:()=>za,SIZE:()=>Ba,descend:()=>fu,makeLand:()=>cu,newBall:()=>hu,step:()=>uu});var Js=[1,2,3,4,7,8,11,12,13,18,20,22,23,25],Ba=160,Ut=512,za=.55,sc=(n,e,t)=>Math.min(t,Math.max(e,n)),Ep=(n,e,t)=>{let i=sc((t-n)/(e-n),0,1);return i*i*(3-2*i)},Oa=(n,e)=>{let t=Math.imul(n,374761393)+Math.imul(e,668265263)|0;return t=Math.imul(t^t>>>13,1274126177),((t^t>>>16)>>>0)/4294967296},Vy=(n,e)=>{let t=Math.floor(n),i=Math.floor(e),s=n-t,r=e-i,a=s*s*s*(s*(s*6-15)+10),o=r*r*r*(r*(r*6-15)+10),c=Oa(t,i),l=Oa(t+1,i),f=Oa(t,i+1),d=Oa(t+1,i+1);return c+(l-c)*a+(f-c)*o+(c-l-f+d)*a*o},ka=(n,e,t=3)=>{let i=0,s=.5,r=0;for(let a=0;a<t;a++)i+=s*Vy(n,e),r+=s,s*=.5,n=n*2.02+13.7,e=e*2.02+7.1;return i/r},Gy=n=>{let e=i=>Oa(n*31+i,n*17+5)-.5,t=n%2?1:-1;return{o:n===1?0:n*37.7,basins:[[t*(16+e(1)*14),-30+e(2)*10,-7.6,13],[-t*(30+e(3)*8),-16+e(4)*14,-4.6,11],[t*(34+e(5)*6),10+e(6)*12,-4.4,10],[e(7)*24-6*t,6+e(8)*8,-3.6,9]]}};function Wy(n,e,{o:t,basins:i}){let s=(ka(n*.021+3+t,e*.021+8)-.5)*46,r=(ka(n*.034+40+t,e*.034+2)-.5)*9,a=(e+.32*n+s+r)/23,o=a-Math.floor(a),l=(o<.68?Math.pow(o/.68,1.55):Math.pow(1-(o-.68)/.32,1.35))*(1.6+3.6*Ep(.3,.72,ka(n*.03+21+t,e*.03+5,2)))+3.2*(ka(n*.02+70+t,e*.02+30,2)-.5);for(let[d,u,p,M]of i)l+=p*Math.exp(-((n-d)**2+(e-u)**2)/(2*M*M));let f=Math.hypot(n,e);return l+15*Ep(50,82,f+(ka(n*.03,e*.03,2)-.5)*16)}function qy(n){let e=Math.tan(.4712041884816754)*Ba/(Ut-1),t=.24;for(let i=0;i<70;i++){let s=0,r=i&1;for(let a=0;a<(Ut-1)*(Ut-1);a++){let o=r?(Ut-1)*(Ut-1)-1-a:a,c=o%(Ut-1),l=(o/(Ut-1)|0)*Ut+c,f=n[l]-n[l+1];if(f>e||f<-e){let d=(f-Math.sign(f)*e)*t*2;n[l]-=d,n[l+1]+=d,s++}if(f=n[l]-n[l+Ut],f>e||f<-e){let d=(f-Math.sign(f)*e)*t*2;n[l]-=d,n[l+Ut]+=d,s++}}if(s<40)break}}function cu(n=1){let e=Gy(n),t=new Float32Array(Ut*Ut),i=d=>(d/(Ut-1)-.5)*Ba;for(let d=0;d<Ut;d++)for(let u=0;u<Ut;u++)t[d*Ut+u]=Wy(i(u),i(d),e);qy(t);let s=(d,u)=>{let p=sc((d/Ba+.5)*(Ut-1),0,Ut-1.001),M=sc((u/Ba+.5)*(Ut-1),0,Ut-1.001),P=p|0,x=M|0,h=p-P,b=M-x,A=x*Ut+P;return(t[A]*(1-h)+t[A+1]*h)*(1-b)+(t[A+Ut]*(1-h)+t[A+Ut+1]*h)*b},r=(d,u,p=.5)=>[(s(d+p,u)-s(d-p,u))/(2*p),(s(d,u+p)-s(d,u-p))/(2*p)],a=[0,0,1e9],o=[];for(let d=6;d<Ut-6;d+=1)for(let u=6;u<Ut-6;u+=1){let p=t[d*Ut+u];p<a[2]&&(a=[i(u),i(d),p]),p<=t[d*Ut+u-1]&&p<=t[d*Ut+u+1]&&p<=t[(d-1)*Ut+u]&&p<=t[(d+1)*Ut+u]&&o.push([i(u),i(d),p])}let c=Math.min(...o.filter(d=>Math.hypot(d[0]-a[0],d[1]-a[1])>16).map(d=>d[2])),l=Math.min(a[2]+1.15,c-.35),f=[0,0,-1e9];for(let d=-30;d<=-8;d+=.3)for(let u=28;u<=44;u+=.3){let p=s(d,u);p>f[2]&&Math.hypot(d,u)<47&&(f=[d,u,p])}return{H:t,h:s,grad:r,low:a,lows:o,dry:c,water:l,start:f}}var hu=n=>({x:n.start[0],z:n.start[1],y:n.start[2]+za,vx:0,vz:0,vy:0,air:!1,head:0,wet:0,time:0});function uu(n,e,t,i,s){e.time+=s,e.head+=t*2.1*s;let r=Math.sin(e.head),a=-Math.cos(e.head),o=14,[c,l]=n.grad(e.x,e.z),f=1+c*c+l*l,d=i>0?i*5.6:i*4.2;if(!e.air){e.vx+=(-o*c/f+r*d)*s,e.vz+=(-o*l/f+a*d)*s;let P=e.vx*-a+e.vz*r,x=1-Math.exp(-1.5*s);e.vx-=-a*P*x,e.vz-=r*P*x}let u=Math.exp(-(e.wet?2.4:e.air?.02:.3)*s);e.vx*=u,e.vz*=u,e.x+=e.vx*s,e.z+=e.vz*s;let p=Math.hypot(e.x,e.z);p>72&&(e.x*=72/p,e.z*=72/p,e.vx*=.9,e.vz*=.9);let M=n.h(e.x,e.z)+za*.93;if(e.air)e.vy-=o*s,e.y+=e.vy*s,e.y<=M&&(e.land=Math.min(1,-e.vy/9),e.y=M,e.air=!1);else{let P=e.y-M,x=(M-e.y)/s;P>.05&&Math.hypot(e.vx,e.vz)>6?(e.air=!0,e.vy=sc(e.up||0,-2,3.2),e.y+=e.vy*s):(e.up=x,e.y=M)}if(!e.wet&&n.h(e.x,e.z)<n.water-.12&&e.y<n.water+za&&(e.wet=e.time),e.wet){let P=n.water+za*.1;e.y<P&&(e.y=P)}}function fu(n){let[e,t]=n.start;e+=.4,t+=.6;let i=[[e,t]],s=0,r=0;for(let a=0;a<6e3;a++){let[o,c]=n.grad(e,t,.4);if(s=s*.9-o*.012,r=r*.9-c*.012,e+=s,t+=r,a%6===0&&i.push([e,t]),a>300&&Math.hypot(s,r)<2e-4)break}return{path:i,end:[e,t],above:n.h(e,t)-n.water}}var{SIZE:Ji,N:An,R:Ks}=du,pu=new ee(.42,.2,-1).normalize(),qr=`
precision highp float;
uniform vec3 uSun,uSunC,uHor,uZen; uniform float uTime,uFog,uLow;
float h21(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
vec3 h33(vec2 p){ vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973)); q+=dot(q,q.yxz+33.33); return fract((q.xxy+q.yzz)*q.zyx); }
float vn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y); }
float fb(vec2 p){ return vn(p)*.5+vn(p*2.03+7.)*.25+vn(p*4.1+3.)*.125+vn(p*8.3+9.)*.0625; }
vec3 air(vec3 d,float s){ float y=max(d.y,0.); vec3 c=mix(uHor,uZen,pow(y,.6)); float veil=fb(d.xz/(y+.22)*.9+uTime*.006); return c*(.86+.3*veil)+uSunC*(.055*pow(s,5.)+.16*pow(s,40.)*(.6+.8*veil)); }
vec3 sky(vec3 d){ float s=max(dot(d,uSun),0.); return air(d,s)+uSunC*(.55*pow(s,500.)+3.*smoothstep(.99965,.9999,s)); }
vec3 mist(vec3 c,vec3 v,float d,float y){ vec3 f=normalize(vec3(v.x,max(v.y,0.)*.5+.015,v.z)); float low=exp(-max(y+4.,0.)*.16)*uLow; float a=1.-exp(-pow(d*uFog*(1.+.7*low),1.45)); return mix(c,air(f,max(dot(v,uSun),0.))*.97,a); }
vec2 huv(vec2 p){ return p/${Ji.toFixed(1)}*${((An-1)/An).toFixed(8)}+.5; }`,Tp="varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,1.,1.); }";function Ap(n,{reduced:e=!1,onEvent:t=()=>{}}={}){let i=new ds({canvas:n,antialias:!1,powerPreference:"high-performance"});i.toneMapping=Wn,i.autoClear=!1;let s=new Wt,r=new gn(34,1,.12,400),a=new ic,o={uSun:{value:pu},uSunC:{value:new vt(3.4,2.75,2.1)},uHor:{value:new vt(.66,.67,.68)},uZen:{value:new vt(.27,.3,.345)},uTime:{value:0},uFog:{value:.017},uLow:{value:1}},c=(Ce,Ie,Ke={},tt={})=>new Rt({vertexShader:Ce,fragmentShader:Ie,uniforms:{...o,...Ke},...tt}),l=matchMedia("(pointer: coarse)").matches,f=null,d=new jn(new Uint16Array(An*An*4),An,An,ln,Ct);d.minFilter=d.magFilter=xt;let u=1024,p=new Pt(u,u,{type:Ct,depthBuffer:!1,generateMipmaps:!0,minFilter:pn,anisotropy:8}),M=2048,P=new Pt(M,M,{depthBuffer:!1,generateMipmaps:!0,minFilter:pn,anisotropy:8}),x=c(Tp,qr+`varying vec2 vUv; uniform sampler2D uH;
    float H(vec2 p){ return texture2D(uH,huv(p)).r; }
    void main(){ vec2 p=(vUv-.5)*${Ji.toFixed(1)}; float y=H(p); vec3 s=normalize(uSun); float vis=1.,t=.25; for(int i=0;i<90;i++){ vec3 q=vec3(p.x,y+.04,p.y)+s*t; if(abs(q.x)>79.||abs(q.z)>79.) break; vis=min(vis,.5+.5*(q.y-H(q.xz))/(t*.035+.03)); t+=.16+t*.045; }
      float ao=0.; for(int a=0;a<16;a++){ float an=(float(a)+.5)*.3927; vec2 d=vec2(cos(an),sin(an)); float hz=0.; for(int k=1;k<11;k++){ float r=float(k*k)*.16+.2; hz=max(hz,(H(p+d*r)-y)/r); } ao+=1.-hz/sqrt(1.+hz*hz); }
      gl_FragColor=vec4(smoothstep(0.,1.,vis),pow(ao/16.,1.25),0.,1.); }`,{uH:{value:d}},{depthTest:!1,depthWrite:!1}),h=(Ce,Ie)=>{a.material=Ce,i.setRenderTarget(Ie),a.render(i)},b=new ft(new Er(300,48,24),c("varying vec3 d; void main(){ d=position; gl_Position=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.); }",qr+"varying vec3 d; void main(){ gl_FragColor=vec4(sky(normalize(d)),1.); }",{},{side:dn,depthWrite:!1,depthTest:!1}));b.renderOrder=-10,b.layers.enable(1),b.frustumCulled=!1,s.add(b);let A={uH:{value:d},uL:{value:p.texture},uT:{value:P.texture},uC:{value:new et},uBall:{value:new ee},uWater:{value:0},uClip:{value:-1e3},uMap:{value:0},uAcc:{value:new vt("#0b0c0d")}},S=c(qr+"uniform sampler2D uH; uniform vec2 uC; varying vec3 vW; void main(){ vec2 p=position.xz+uC; vW=vec3(p.x,texture2D(uH,huv(clamp(p,-79.8,79.8))).r,p.y); gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.); }",qr+`
    uniform sampler2D uH,uL,uT; uniform vec3 uBall,uAcc; uniform float uWater,uClip,uMap; varying vec3 vW;
    const vec2 WD=vec2(.305,.952);
    float rq(vec2 p){ return dot(p,WD)*2.55+1.9*vn(p*.23)+.75*vn(p*.8+4.)+.12*vn(p*3.1); }
    float rip(vec2 p){ float q=rq(p)*6.2832; return sin(q+.75*sin(q+.4)); }
    void main(){ if(vW.y<uClip) discard; vec2 p=vW.xz; vec4 h=texture2D(uH,huv(p)); vec2 g=h.yz; vec3 V=cameraPosition-vW; float d=length(V); V/=d;
      vec4 li=texture2D(uL,p/${Ji.toFixed(1)}+.5); float slope=length(g);
      // wind ripples, fading with distance and on the steep slip faces
      float fw=fwidth(rq(p)); float amp=(.35+.65*smoothstep(.3,.65,vn(p*.11+20.)))*(1.-smoothstep(.36,.52,slope))*(1.-smoothstep(.12,.42,fw)); float wet=1.-smoothstep(.06,.75,vW.y-uWater); amp*=1.-wet;
      float e=.022; float r0=rip(p); vec2 rg=vec2(rip(p+vec2(e,0))-r0,rip(p+vec2(0,e))-r0)/e*.0135*amp;
      // lumps and streaks between ripple and dune scale
      float e2=.05; float m0=fb(p*1.3); vec2 mg=vec2(fb((p+vec2(e2,0.))*1.3)-m0,fb((p+vec2(0.,e2))*1.3)-m0)/e2*.09*(1.-smoothstep(12.,60.,d));
      // the ball's track: a groove with raised sides
      vec2 tu=p/${Ji.toFixed(1)}+.5; float te=.7/2048.; vec4 tk=texture2D(uT,tu); vec2 tg=vec2(texture2D(uT,tu+vec2(te,0.)).r-texture2D(uT,tu-vec2(te,0.)).r,texture2D(uT,tu+vec2(0.,te)).r-texture2D(uT,tu-vec2(0.,te)).r); float berm=tk.r<.45?1.:-1.;
      rg*=1.-smoothstep(.1,.5,tk.r)*.92; vec2 G=g+rg+mg*(1.-wet)+tg*berm*.55;
      vec3 n=normalize(vec3(-G.x,1.,-G.y));
      // grains, only where a pixel is smaller than a grain
      float px=fwidth(p.x)+fwidth(p.y); float near=1.-smoothstep(.006,.022,px); vec2 cell=floor(p*150.); vec3 r=h33(cell)-.5; vec3 ng=normalize(n+r*.55*near*(1.-wet*.6));
      vec3 S=uSun; float vis=li.r; vec3 bc=uBall-vW; float al=dot(bc,S); float off=length(bc-S*al); if(al>0.) vis*=smoothstep(${(Ks*.86).toFixed(3)},${(Ks*1.12).toFixed(3)}+al*.03,off+.001);
      float bl=max(length(bc),${(Ks*1.001).toFixed(4)}); float occ=1.-clamp(dot(n,bc/bl),0.,1.)*${(Ks*Ks).toFixed(4)}/(bl*bl)*.96; float ao=li.g*occ*(1.-.35*smoothstep(.3,.9,tk.r));
      float nl=max(dot(ng,S),0.),nv=max(dot(n,V),0.); vec3 H=normalize(S+V);
      vec3 alb=mix(vec3(.044,.042,.041),vec3(.074,.070,.066),vn(p*.6)*.5+r.x*near*.9+.25*(r0*.5+.5)*amp); alb*=mix(1.,.34,wet);
      vec3 col=alb*uSunC*nl*vis*3.1; col+=alb*mix(uHor*.35,uZen*1.5+uHor*.35,n.y*.5+.5)*ao*1.25;
      // low sun skimming the grains
      float back=pow(max(dot(-V,S),0.),3.); col+=uSunC*vis*(.018+.10*back)*pow(1.-nv,3.5)*(1.-wet);
      // sparkle, only where the lens is focused
      float fd=distance(cameraPosition,uBall); vec2 c2=floor(p*120.); vec3 r2=h33(c2+71.); vec3 fn=normalize(n+(r2-.5)*1.7); float gl=step(.955,h21(c2+13.))*pow(max(dot(fn,H),0.),220.); col+=uSunC*gl*vis*1.3*smoothstep(.0018,.0042,px)*(1.-smoothstep(.010,.034,px))*(1.-wet)*smoothstep(.74,.95,d/fd)*(1.-smoothstep(1.3,2.,d/fd));
      // wet rim of the pool
      vec3 wr=reflect(-V,normalize(mix(n,vec3(0.,1.,0.),.6))); col+=sky(vec3(wr.x,abs(wr.y),wr.z))*wet*(.03+.6*pow(1.-nv,5.))*ao;
      col=mix(col,vec3(.62),smoothstep(.2,.7,tk.r)*uMap*.75); col=mix(col,uAcc*.9,smoothstep(.2,.6,tk.g)*uMap);
      gl_FragColor=vec4(mist(col,-V,d,vW.y),1.); }`,A,{side:dn});function R(Ce,Ie,Ke){let tt=[0,0,0],Qe=[],lt=Math.log(Ke/.2+1)/Ce;for(let ht=1;ht<=Ce;ht++){let Vt=.2*(Math.exp(lt*ht)-1);for(let Gt=0;Gt<Ie;Gt++){let Jt=Gt/Ie*Math.PI*2;tt.push(Math.cos(Jt)*Vt,0,Math.sin(Jt)*Vt)}}for(let ht=0;ht<Ie;ht++)Qe.push(0,1+(ht+1)%Ie,1+ht);for(let ht=0;ht<Ce-1;ht++)for(let Vt=0;Vt<Ie;Vt++){let Gt=1+ht*Ie+Vt,Jt=1+ht*Ie+(Vt+1)%Ie;Qe.push(Gt,Jt,Gt+Ie,Jt,Jt+Ie,Gt+Ie)}let gt=new vn;return gt.setAttribute("position",new rn(tt,3)),gt.setIndex(Qe),gt}let C=new ft(l?R(170,260,150):R(380,640,150),S),I=new ft(R(64,96,150),S);C.frustumCulled=I.frustumCulled=!1,I.layers.set(1),s.add(C,I);let y=new Pt(2,2,{type:Ct,samples:4}),v=new gn,T=new jt;v.matrixAutoUpdate=v.matrixWorldAutoUpdate=!1,v.layers.enable(2),v.layers.disable(0),v.layers.enable(1);let E={uH:{value:d},uM:{value:y.texture},uRes:{value:new et},uHit:{value:new ee(0,0,-100)},uHasM:{value:0}},g=new ft(new Zt(60,60,1,1).rotateX(-Math.PI/2),c("varying vec3 vW; void main(){ vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }",qr+`
    uniform sampler2D uH,uM; uniform vec2 uRes; uniform vec3 uHit; uniform float uHasM; varying vec3 vW;
    void main(){ vec2 p=vW.xz; float dep=vW.y-texture2D(uH,huv(p)).r; if(dep<=0.) discard; vec3 V=cameraPosition-vW; float d=length(V); V/=d;
      vec2 g=(vec2(vn(p*1.6+uTime*.35),vn(p*1.6+40.-uTime*.3))-.5)*.008+(vec2(vn(p*6.+uTime*.7),vn(p*6.+9.+uTime*.6))-.5)*.006; g*=smoothstep(60.,8.,d)*smoothstep(0.,.3,dep);
      vec2 q=p-uHit.xy; float l=length(q),t=uTime-uHit.z; g+=q/max(l,.01)*sin(l*7.-t*9.)*.07*exp(-l*.22-t*.55)*smoothstep(t*2.6+.6,t*2.6-.4,l);
      vec3 n=normalize(vec3(-g.x,1.,-g.y)); vec3 rf=reflect(-V,n); rf.y=abs(rf.y); float f=.03+.97*pow(1.-max(dot(n,V),0.),4.2);
      vec2 uv=gl_FragCoord.xy/uRes+g*vec2(.9,1.6); vec3 tm=vec3(0.); float tw=0.; for(int i=-4;i<=4;i++){ float k=float(i),wt=exp(-k*k*.14); tm+=min(texture2D(uM,uv+vec2(0.,k*.0032)).rgb,vec3(9.))*wt; tw+=wt; } vec3 m=mix(sky(rf),tm/tw,uHasM);
      vec3 col=mix(vec3(.010,.014,.017),m,clamp(f,.10,1.)); gl_FragColor=vec4(mist(col,-V,d,vW.y),smoothstep(0.,.10,dep)); }`,E,{transparent:!0}));g.layers.set(2),s.add(g);let w=new Nr(l?128:384,{type:Ct,generateMipmaps:!0,minFilter:pn}),m=new Tr(.2,400,w);m.layers.disable(0),m.layers.enable(1);let _=c("varying vec3 vN,vP,vO; void main(){ vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz; vO=position; vN=normalize(mat3(modelMatrix)*normal); gl_Position=projectionMatrix*viewMatrix*w; }",qr+`
    uniform samplerCube uCube; uniform float uVis; varying vec3 vN,vP,vO;
    void main(){ vec3 N=normalize(vN),O=normalize(vO); vec3 V=normalize(cameraPosition-vP),Rf=reflect(-V,N); float fr=pow(1.-max(dot(N,V),0.),5.);
      float dust=smoothstep(.2,.8,vn(O.xy*9.+O.z*7.))*.05; vec3 c=textureLod(uCube,Rf,.4+dust*20.).rgb*.95+textureLod(uCube,Rf,4.).rgb*.05; c*=mix(vec3(.93,.935,.945),vec3(1.),fr); c=mix(c,vec3(.10),dust);
      c+=uSunC*uVis*(9.*pow(max(dot(Rf,uSun),0.),2600.)+.12*pow(max(dot(Rf,uSun),0.),60.)); gl_FragColor=vec4(mist(c,-V,length(cameraPosition-vP),vP.y),1.); }`,{uCube:{value:w.texture},uVis:{value:1}},{side:dn}),L=new ft(new Er(Ks,128,96),_);L.layers.set(2),s.add(L,m),r.layers.enable(2);let D=new Wt,N=new Wi(-Ji/2,Ji/2,Ji/2,-Ji/2,-1,1),F={a:{value:new et},b:{value:new et},w:{value:.6},ch:{value:new ee(1,0,0)}},O=new ft(new Zt(1,1),new Rt({uniforms:F,depthTest:!1,blending:hs,blendEquation:Zo,blendSrc:xi,blendDst:xi,vertexShader:"varying vec2 p; void main(){ vec4 q=modelMatrix*vec4(position,1.); p=q.xy; gl_Position=projectionMatrix*viewMatrix*q; }",fragmentShader:"uniform vec2 a,b; uniform float w; uniform vec3 ch; varying vec2 p; void main(){ vec2 d=b-a; float t=clamp(dot(p-a,d)/max(dot(d,d),1e-6),0.,1.); float l=length(p-a-d*t); gl_FragColor=vec4(ch*(1.-smoothstep(w*.12,w,l)),1.); }"}));O.frustumCulled=!1,D.add(O);function k(Ce,Ie,Ke,tt,Qe,lt){F.a.value.set(Ce,Ie),F.b.value.set(Ke,tt),F.w.value=Qe,F.ch.value.set(lt?0:1,lt?1:0,0),O.position.set((Ce+Ke)/2,(Ie+tt)/2,0),O.scale.set(Math.abs(Ke-Ce)+Qe*2.2,Math.abs(tt-Ie)+Qe*2.2,1),i.setRenderTarget(P),i.render(D,N)}let W=(Ce,Ie)=>new Rt({vertexShader:Tp,fragmentShader:Ce,uniforms:Ie,depthTest:!1,depthWrite:!1,blending:Ht}),G=()=>({value:null}),H=()=>({value:new et}),q=W(`varying vec2 vUv; uniform sampler2D c,dep; uniform vec2 px; uniform float focus,ap,mx,st; float lz(vec2 u){ float d=texture2D(dep,u).r; return 48./(400.-d*399.88); } float coc(float z){ return clamp(abs(1.-focus/z)*ap,0.,1.)*mx; }
    void main(){ float cz=lz(vUv),cs=coc(cz); vec3 col=texture2D(c,vUv).rgb; float tot=1.,r=st,a=0.; for(int i=0;i<140;i++){ if(r>=mx) break; vec2 u=vUv+vec2(cos(a),sin(a))*px*r; vec3 s=min(texture2D(c,u).rgb,vec3(7.)); float z=lz(u),k=coc(z); if(z>cz) k=min(k,cs*2.); float m=smoothstep(r-.5,r+.5,k); col+=mix(col/tot,s,m); tot+=1.; a+=2.39996323; r+=st/r; } gl_FragColor=vec4(col/tot,1.); }`,{c:G(),dep:G(),px:H(),focus:{value:8},ap:{value:1},mx:{value:9},st:{value:.8}}),$=W("varying vec2 vUv; uniform sampler2D c; void main(){ vec3 v=min(texture2D(c,vUv).rgb,vec3(8.)); float l=max(v.r,max(v.g,v.b)); gl_FragColor=vec4(v*smoothstep(.95,2.2,l),1.); }",{c:G()}),z=W("varying vec2 vUv; uniform sampler2D c; uniform vec2 d; void main(){ vec3 s=vec3(0.); float w=0.; for(int i=-12;i<=12;i++){ float g=exp(-float(i*i)/52.); s+=texture2D(c,vUv+d*float(i)).rgb*g; w+=g; } gl_FragColor=vec4(s/w,1.); }",{c:G(),d:H()}),X=W(`varying vec2 vUv; uniform sampler2D c,bl; uniform float t,asp,expo; float h(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
    vec3 film(vec3 x){ return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.); }
    void main(){ vec2 d=vUv-.5; vec2 o=d*dot(d,d)*.002; vec3 k=vec3(texture2D(c,vUv+o).r,texture2D(c,vUv).g,texture2D(c,vUv-o).b)+texture2D(bl,vUv).rgb*.16; k=film(k*expo); float lu=dot(k,vec3(.3,.6,.1)); k=mix(vec3(lu),k,1.12); k=mix(k,k*k*(3.-2.*k),.42); k*=1.-.26*smoothstep(.25,.95,length(d*vec2(min(asp,1.7)/1.7,1.)*1.25)); k=mix(k*12.92,1.055*pow(max(k,vec3(1e-5)),vec3(1./2.4))-.055,step(vec3(.0031308),k)); k+=(h(gl_FragCoord.xy+fract(t)*97.)-.5)*.014; gl_FragColor=vec4(k,1.); }`,{c:G(),bl:G(),t:{value:0},asp:{value:1},expo:{value:.9}}),Q=[[2,.8,9],[1.5,.9,8],[1.2,1.1,7],[1,1.5,6],[.72,2.2,4]],re=l?2:devicePixelRatio>1.4?1:0,ne=re,pe=1,ye=1,me,de,j,fe,ve=kh(Q.length-re,Ce=>{ne=re+Ce,Te()});function Te(){if(pe=n.clientWidth,ye=n.clientHeight,!pe||!ye)return;let[Ce,Ie,Ke]=Q[ne],tt=Math.min(devicePixelRatio||1,Ce),Qe=Math.round(pe*tt),lt=Math.round(ye*tt);i.setPixelRatio(1),i.setSize(Qe,lt,!1),[me,de,j,fe].forEach(ht=>ht?.dispose()),me=new Pt(Qe,lt,{type:Ct,samples:4,depthTexture:new Ai(Qe,lt,Xn)});let gt={type:Ct,depthBuffer:!1};de=new Pt(Qe,lt,gt),j=new Pt(Qe>>2,lt>>2,gt),fe=j.clone(),y.setSize(Qe>>1,lt>>1),q.uniforms.px.value.set(1/Qe,1/lt),q.uniforms.mx.value=Ke*tt,q.uniforms.st.value=Ie*Math.max(1,tt*.8),X.uniforms.asp.value=pe/ye,r.aspect=pe/ye,Re=!0}let ge,je=[],Ge=null,Y=0,$e="watch",ze=0,V=0,U=0,K=0,te=[0,0],he=new Vn,_e=new Vn,Se=new ee,oe=[0,0],ue=[0,0],Pe=[0,0],Ue=[0,0];function Ae(Ce){if(Ce!==Y){Y=Ce,f=cu(Ce);let Ie=d.image.data,Ke=Kn.toHalfFloat,tt=2*Ji/(An-1),Qe=Ke(1);for(let lt=0;lt<An;lt++)for(let gt=0;gt<An;gt++){let ht=lt*An+gt,Vt=Math.max(0,gt-1),Gt=Math.min(An-1,gt+1),Jt=Math.max(0,lt-1),Ni=Math.min(An-1,lt+1);Ie[ht*4]=Ke(f.H[ht]),Ie[ht*4+1]=Ke((f.H[lt*An+Gt]-f.H[lt*An+Vt])/tt),Ie[ht*4+2]=Ke((f.H[Ni*An+gt]-f.H[Jt*An+gt])/tt),Ie[ht*4+3]=Qe}d.needsUpdate=!0,h(x,p),Ge=null,g.position.set(f.low[0],f.water,f.low[1]),A.uWater.value=f.water}i.setRenderTarget(P),i.setClearColor(0,1),i.clear(),ge=hu(f),te=[ge.x,ge.z],je=[te],E.uHit.value.z=-100,A.uMap.value=0,K=0,U=0,he.identity().setFromEuler(new Ti(.5,.35,.2))}let Ee=new ee,ke=new ee,He=new ee,Je=new ee,Z=new ee,Re=!0,ce=34,Me=0,be=[0,0],xe=[0,0],We={x:.36,y:-.34,d:8.4},Ve={watch(){let Ce=-.2+Ue[0]*.045+(ze-.5)*.22,Ie=pe<ye*.9;He.set(ge.x+Math.sin(Ce)*We.d,ge.y+.22-Ue[1]*.1,ge.z+Math.cos(Ce)*We.d),Je.set(ge.x,ge.y+.35,ge.z),ce=Ie?40:30,xe=pe<ye*1.4?[0,pe>420?.26:Ie?.1:.42]:[We.x,We.y],q.uniforms.ap.value=1.5},play(Ce){let Ie=Math.hypot(ge.vx,ge.vz),Ke=ge.head-Me;Ke=Math.atan2(Math.sin(Ke),Math.cos(Ke)),Me+=Ke*(1-Math.exp(-3.6*Ce));let tt=5.4+Ie*.12;He.set(ge.x-Math.sin(Me)*tt,ge.y+1.75+Ie*.03,ge.z+Math.cos(Me)*tt),Je.set(ge.x+Math.sin(Me)*3.4,ge.y+.55,ge.z-Math.cos(Me)*3.4),ce=(pe<ye?58:46)+Ie*.75,xe=[0,0],q.uniforms.ap.value=.85},win(){let Ce=.4+(V-U)*.1;He.set(ge.x+Math.sin(Ce)*8.5,f.water+1.5,ge.z+Math.cos(Ce)*8.5),Je.set(ge.x,f.water+.5,ge.z),ce=pe<ye?56:42,xe=[0,.08],q.uniforms.ap.value=.8},map(){let Ce=(f.start[0]+f.low[0])/2,Ie=(f.start[1]+f.low[1])/2,Ke=pe<ye,tt=f.low[0]-f.start[0],Qe=f.low[1]-f.start[1],lt=Math.hypot(tt,Qe);tt/=lt,Qe/=lt,Ke||([tt,Qe]=[-Qe,tt]),tt*pu.x+Qe*pu.z<0&&(tt=-tt,Qe=-Qe);let gt=je.reduce((Vt,Gt)=>Math.max(Vt,Math.hypot(Gt[0]-Ce,Gt[1]-Ie)),lt/2)+7,ht=gt*2.35;He.set(Ce-tt*ht*.62,ht*.78,Ie-Qe*ht*.62),Je.set(Ce,-3,Ie),ce=46,xe=Ke?[0,.3]:[pe<1100?.3:.16,.1],q.uniforms.ap.value=0}};function Et(Ce){let Ie=$e;Ve[Ie](Ce);let Ke=Re?1:1-Math.exp(-(Ie==="play"?7:Ie==="map"?1.5:2.2)*Ce);Ee.lerp(He,Ke),ke.lerp(Je,Ke),r.fov+=(ce-r.fov)*(Re?1:1-Math.exp(-3*Ce)),be[0]+=(xe[0]-be[0])*Ke,be[1]+=(xe[1]-be[1])*Ke;let tt=Math.max(f.h(Ee.x,Ee.z),f.water)+.42;Ee.y<tt&&(Ee.y=tt),r.position.copy(Ee),r.lookAt(ke),r.setViewOffset(pe,ye,-be[0]*pe/2,be[1]*ye/2,pe,ye),r.updateMatrixWorld();let Qe=$e==="map"?1:0,lt=Re?1:1-Math.exp(-1.6*Ce);o.uFog.value+=((Qe?.0032:Ie==="watch"?.0115:.0195)-o.uFog.value)*lt,o.uLow.value+=((Qe?0:1)-o.uLow.value)*lt,A.uMap.value+=(Qe-A.uMap.value)*lt;let gt=Math.max(1,Z.copy(L.position).applyMatrix4(r.matrixWorldInverse).z*-1);q.uniforms.focus.value+=(gt-q.uniforms.focus.value)*(Re?1:1-Math.exp(-6*Ce)),Re=!1}function bt(Ce){if(V+=Ce,Ue[0]+=(Pe[0]-Ue[0])*Math.min(1,Ce*2.5),Ue[1]+=(Pe[1]-Ue[1])*Math.min(1,Ce*2.5),$e==="play"||$e==="win"||$e==="map"){let Ie=Math.max(1,Math.round(Ce*240)),Ke=Ce/Ie,tt=$e!=="play",Qe=1-Math.exp(-9*Ce);ue[0]+=((tt?0:oe[0])-ue[0])*Qe,ue[1]+=((tt?0:oe[1])-ue[1])*Qe;let lt=ge.x,gt=ge.z;for(let Jt=0;Jt<Ie;Jt++)uu(f,ge,ue[0],ue[1],Ke);tt&&(ge.time=ge.wet);let ht=ge.x-lt,Vt=ge.z-gt,Gt=Math.hypot(ht,Vt);if(Gt>1e-5&&(Se.set(Vt,0,-ht).normalize(),_e.setFromAxisAngle(Se,Gt/Ks),he.premultiply(_e)),ge.land&&(t("land",ge.land),ge.land=0),!ge.air&&!ge.wet?Math.hypot(ge.x-te[0],ge.z-te[1])>.12&&(k(te[0],te[1],ge.x,ge.z,.5),te=[ge.x,ge.z],je.push(te)):te=[ge.x,ge.z],ge.wet&&$e==="play"&&($e="win",U=V,E.uHit.value.set(ge.x,ge.z,o.uTime.value),Ge=Ge||fu(f),t("win",{time:ge.wet,above:Ge.above})),$e==="map"&&Ge&&K<Ge.path.length-1)for(let Jt=0;Jt<Math.ceil(Ge.path.length/90)&&K<Ge.path.length-1;Jt++,K++)k(...Ge.path[K],...Ge.path[K+1],.55,!0)}L.position.set(ge.x,ge.y,ge.z),L.quaternion.copy(he),A.uBall.value.copy(L.position)}function _n(Ce){if(b.position.set(0,0,0),A.uC.value.set(L.position.x,L.position.z),(ne<3||Ce%3===0)&&(L.visible=!1,g.visible=!0,E.uHasM.value=0,m.position.copy(L.position),m.update(i,s),L.visible=!0),Math.hypot(r.position.x-f.low[0],r.position.z-f.low[1])<55&&$e!=="map"){let Ke=f.water;T.set(1,0,0,0,0,-1,0,2*Ke,0,0,1,0,0,0,0,1),v.matrixWorldInverse.multiplyMatrices(r.matrixWorldInverse,T),v.matrixWorld.multiplyMatrices(T,r.matrixWorld),v.projectionMatrix.copy(r.projectionMatrix),v.projectionMatrixInverse.copy(r.projectionMatrixInverse),E.uRes.value.set(me.width,me.height),g.visible=!1,A.uClip.value=Ke-.03,v.layers.enable(0),v.layers.disable(1),i.setRenderTarget(y),i.clear(),i.render(s,v),g.visible=!0,A.uClip.value=-1e3,E.uHasM.value=1}A.uC.value.set(r.position.x,r.position.z),i.setRenderTarget(me),i.clear(),i.render(s,r),q.uniforms.c.value=me.texture,q.uniforms.dep.value=me.depthTexture,h(q,de),$.uniforms.c.value=de.texture,h($,j),z.uniforms.c.value=j.texture,z.uniforms.d.value.set(1.5/j.width,0),h(z,fe),z.uniforms.c.value=fe.texture,z.uniforms.d.value.set(0,1.5/j.height),h(z,j),X.uniforms.c.value=de.texture,X.uniforms.bl.value=j.texture,h(X,null)}let Mn=!1,Is=0,Ls=0,ji=!0,we=3,Ze=!1;function st(Ce){if(Ze)return;requestAnimationFrame(st);let Ie=(Ce-Is)/1e3;if(Is=Ce,!Mn||!ji||document.hidden||!me||e&&$e==="watch"&&we<=0)return;we--;let Ke=Math.min(.04,Ie||.016);o.uTime.value+=Ke,X.uniforms.t.value=o.uTime.value,bt(Ke),Et(Ke),_n(Ls++),Ls>40&&ve(Ie)}let ct=new ResizeObserver(()=>{Te(),we=3});return ct.observe(n),{async warm(){Te();let Ce=[],Ie=new Wt,Ke=new Qn;for(let tt of[x,q,$,z,X]){let Qe=new ft(new Zt(2,2),tt);Qe.frustumCulled=!1,Ie.add(Qe),i.setRenderTarget(tt===X?null:tt===x?p:de),Ce.push(i.compileAsync(Ie,Ke)),Ie.remove(Qe)}i.setRenderTarget(me),Ce.push(i.compileAsync(s,r)),i.setRenderTarget(null),await Promise.all(Ce)},start(){Mn||Ze||(Ae(1),Te(),L.position.set(ge.x,ge.y,ge.z),Mn=!0,requestAnimationFrame(st))},dispose(){Ze=!0,ct.disconnect(),i.dispose(),i.forceContextLoss()},view(Ce){Ce!==ze&&(we=Math.max(we,2)),ze=Ce},visible(Ce){ji=Ce},play(Ce=1){Ae(Ce),$e="play",Me=0,ge.head=0,oe[0]=oe[1]=ue[0]=ue[1]=0},leave(){(Y!==1||ge.time)&&Ae(1),$e="watch",Re=!0,we=3},map(){$e="map"},steer(Ce,Ie){oe[0]=Math.max(-1,Math.min(1,Ce)),oe[1]=Math.max(-1,Math.min(1,Ie))},mouse(Ce,Ie){Pe[0]=Ce,Pe[1]=Ie},marks(){if(!Ge)return[];let Ce=Ge.path[Ge.path.length-1];return[f.start,f.low,Ce].map(([Ie,Ke])=>(Z.set(Ie,Math.max(f.h(Ie,Ke),f.water),Ke).project(r),[(Z.x+1)/2*pe,(1-Z.y)/2*ye]))},get ball(){return ge},get land(){return f},get state(){return{mode:$e,tier:ne,seed:Y,size:[n.width,n.height]}},get above(){return Math.max(0,f.h(ge.x,ge.z)-f.water)},get speed(){return Math.hypot(ge.vx,ge.vz)}}}function Rp({touch:n,reduced:e,onleave:t}){let i=g=>document.getElementById(g),s=null,r=!1,a=0,o=null,c=!1,l,f;function d(){o=new AudioContext;let g=o.createBuffer(1,o.sampleRate*4,o.sampleRate),w=g.getChannelData(0);for(let _=0;_<w.length;_++)w[_]=Math.random()*2-1;let m=(_,L,D)=>{let N=o.createBufferSource();N.buffer=g,N.loop=!0;let F=o.createBiquadFilter();F.type=_,F.frequency.value=L,F.Q.value=D;let O=o.createGain();return O.gain.value=0,N.connect(F).connect(O).connect(o.destination),N.start(0,Math.random()*3),{f:F,g:O}};l=m("bandpass",380,.8),f=m("lowpass",240,.4)}function u(g,w,m,_){if(!c)return;let L=o.createOscillator(),D=o.createGain(),N=o.currentTime;L.frequency.setValueAtTime(g,N),_&&L.frequency.exponentialRampToValueAtTime(_,N+w),D.gain.setValueAtTime(m,N),D.gain.exponentialRampToValueAtTime(1e-4,N+w),L.connect(D).connect(o.destination),L.start(N),L.stop(N+w)}function p(g,w){g==="land"&&u(90,.16,.3*w,45),g==="win"&&(u(620,.5,.14,180),setTimeout(()=>u(930,.9,.06,420),160),n&&(i("stick").hidden=!0),i("hint").style.opacity=0,setTimeout(()=>{r&&(i("endh").textContent=`Found it in ${w.time.toFixed(0)} seconds.`,i("endp").textContent=`Gradient descent, started from the same ridge, stopped in a dry valley ${w.above.toFixed(1)} meters up.`,i("map").hidden=!1,i("end").hidden=!1,i("map").focus({preventScroll:!0}))},1600))}let M=40,P=(g,w)=>{clearTimeout(P.t),i("hint").textContent=g,i("hint").style.opacity=1,P.t=setTimeout(()=>{i("hint").style.opacity=0},w)};function x(){let g=s.ball,[w,m]=s.land.low,_=w-g.x,L=m-g.z,D=Math.atan2(_,-L)-g.head;D=Math.atan2(Math.sin(D),Math.cos(D));let N=D<0?"left":"right",F=Math.abs(D);P(`The water is ${Math.round(Math.hypot(_,L)/5)*5} meters away, ${F<.45?"straight ahead":F<1.2?"ahead and to the "+N:F<2.2?"to your "+N:"behind you"}.`,5e3)}function h(g){M=40,i("arena").focus({preventScroll:!0}),i("end").hidden=i("marks").hidden=!0,i("stick").hidden=!0,s.play(g),P(n?"Drag to steer. Pull up to push forward.":"Arrow keys or WASD to push and steer. Or hold the mouse button and point.",6500)}function b(g){if(s&&g&&s.start(),s||b.off)return s;try{let w=s=Ap(i("world"),{reduced:e,onEvent:p});if(g)w.start();else{let m=()=>w.start();w.warm().then(m,m)}}catch(w){console.error(w),s=null,b.off=!0,i("play").closest(".tile").hidden=!0}return window.__world=s,s}function A(g){return g&&b(!0),s?(r=g,R.clear(),v=null,document.body.classList.toggle("desert",g),i("hud").hidden=!g,g?(a=0,s.visible(!0),h(Js[0])):s.leave(),!0):!1}function S(){if(i("marks").hidden||!r)return;let g=s.marks();g.forEach(([w,m],_)=>{let L=i("marks").children[_],D=w<g[0][0],N=D?w-L.offsetWidth>20:w+L.offsetWidth<innerWidth-20;L.style.transform=`translate(${w}px,${m}px) translate(${_<2?"-50%,calc(-100% - 22px)":N?D?"calc(-100% - 12px),-50%":"12px,-50%":"-50%,18px"})`}),requestAnimationFrame(S)}let R=new Set,C={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,1],ArrowDown:[0,-1],a:[-1,0],d:[1,0],w:[0,1],s:[0,-1]},I=g=>g.key.length===1?g.key.toLowerCase():g.key,y=()=>{let g=0,w=0;R.forEach(m=>{g+=C[m][0],w+=C[m][1]}),s.steer(g*.8,w)};addEventListener("keydown",g=>{if(!r)return;if(g.key==="Escape")return t();let w=I(g);C[w]&&(g.preventDefault(),R.add(w),y())}),addEventListener("keyup",g=>{R.delete(I(g))&&r&&y()}),addEventListener("blur",()=>{R.clear(),r&&s.steer(0,0)});let v=null,T=i("arena");T.addEventListener("pointerdown",g=>{if(!(!r||g.target.closest("button,#end")))if(v=[g.clientX,g.clientY],T.setPointerCapture(g.pointerId),g.pointerType!=="mouse"){let w=i("stick");w.style.left=g.clientX+"px",w.style.top=g.clientY+"px",w.hidden=!1,w.firstElementChild.style.transform=""}else E(g)});function E(g){if(g.pointerType==="mouse")return s.steer((g.clientX/innerWidth-.5)*3,(.72-g.clientY/innerHeight)*3);let w=(g.clientX-v[0])/52,m=(g.clientY-v[1])/52,_=Math.max(1,Math.hypot(w,m));w/=_,m/=_,i("stick").firstElementChild.style.transform=`translate(${w*40}px,${m*40}px)`,s.steer(w*.85,-m)}T.addEventListener("pointermove",g=>{r&&v&&E(g)});for(let g of["pointerup","pointercancel"])T.addEventListener(g,()=>{v&&(v=null,i("stick").hidden=!0,r&&s.steer(0,0))});return i("leave").addEventListener("click",()=>t()),i("again").addEventListener("click",()=>h(Js[a%Js.length])),i("next").addEventListener("click",()=>h(Js[++a%Js.length])),i("map").addEventListener("click",()=>{s.map(),i("map").hidden=!0,setTimeout(()=>{r&&s.state.mode==="map"&&(i("marks").hidden=!1,S())},2600),i("endp").textContent="Your track is pale. Gradient descent\u2019s is black, and it only ever walks downhill."}),i("sound").addEventListener("click",()=>{o||d(),c=!c,i("sound").textContent=c?"Sound on":"Sound off",i("sound").setAttribute("aria-pressed",c)}),setInterval(()=>{if(!s||!r){o&&(l.g.gain.setTargetAtTime(0,o.currentTime,.2),f.g.gain.setTargetAtTime(0,o.currentTime,.1));return}if(i("above").textContent=s.above.toFixed(1),s.state.mode==="play"&&s.ball.time>M&&(M+=20,x()),o){let g=c?s.speed:0;l.g.gain.setTargetAtTime(c?.035+g*.006:0,o.currentTime,.3),l.f.frequency.setTargetAtTime(330+g*45,o.currentTime,.4),f.g.gain.setTargetAtTime(s.ball.air?0:Math.min(.3,g*.035),o.currentTime,.06)}},70),{build:b,open:A,see(){if(!s)return;let g=i("arena").getBoundingClientRect(),w=g.height>0&&g.top<innerHeight&&g.bottom>0;s.visible(w),w&&s.view(Math.max(0,Math.min(1,(innerHeight-g.top)/(innerHeight+g.height))))},hide(){s?.visible(!1)},mouse(g,w){s?.mouse(g,w)},mend(){if(!s)return;r&&t(),s.dispose(),s=null;let g=i("world");g.replaceWith(g.cloneNode()),b()},get playing(){return r},get world(){return s}}}function Cp(n,{reduced:e=!1}={}){let t=[...n.querySelectorAll("a")],i=document.createElement("div");i.className="ink",i.setAttribute("aria-hidden","true"),i.innerHTML=t.map(A=>`<span>${A.innerHTML}</span>`).join(""),n.append(i);let s=-1,r=-1,a=[0,0],o=[0,0],c=[0,0],l=40,f=0,d=0,u=[],p=[0,0],M=0,P=()=>{let A=n.getBoundingClientRect();l=A.height,A.width&&document.documentElement.style.setProperty("--menu",A.width+"px"),u=t.map(S=>{let R=S.getBoundingClientRect();return[R.left-A.left,R.right-A.left]}),b()};function x(A){let S=Math.min(.03,(A-d)/1e3||.016);d=A;let R=r>=0?r:s,C=u[R],I=!0,y=4,v=S/y;for(let T=0;T<y;T++){let E=C?(C[0]+C[1])/2>(a[0]+o[0])/2:0,g=(w,m,_)=>{let L=(m-w[0])*_-w[1]*2*.8*Math.sqrt(_);w[1]+=L*v,w[0]+=w[1]*v,(Math.abs(m-w[0])>.15||Math.abs(w[1])>2)&&(I=!1)};C&&(g(a,C[0],E?190:620),g(o,C[1],E?620:190)),g(c,C?1:0,260),g(p,M,500)}h(),f=I?0:requestAnimationFrame(x)}function h(){let A=Math.max(0,c[0]),S=Math.min(1,A*1.15),R=(a[0]+Math.max(o[0],a[0]+4))/2,C=R-(R-a[0])*S,I=R+(Math.max(o[0],a[0]+4)-R)*S,y=u[r>=0?r:s],v=y?y[1]-y[0]:I-C,T=Math.max(0,(I-C)/Math.max(1,v)-1),E=l/2*A*(1-p[0]*.1)*(1-Math.min(.3,T*.16)),g=l/2,w=Math.min(E,(I-C)/2),m=Math.min(.62,T*.42),_=(C+I)/2,L=E*(1-m),D=.5523*w,N=.5523*E;i.style.clipPath=A<.02?"inset(50%)":`path("M${C+w} ${g-E}C${C+w+(_-C-w)*.5} ${g-E} ${_-(_-C-w)*.45} ${g-L} ${_} ${g-L}C${_+(I-w-_)*.45} ${g-L} ${I-w-(I-w-_)*.5} ${g-E} ${I-w} ${g-E}C${I-w+D} ${g-E} ${I} ${g-N} ${I} ${g}C${I} ${g+N} ${I-w+D} ${g+E} ${I-w} ${g+E}C${I-w-(I-w-_)*.5} ${g+E} ${_+(I-w-_)*.45} ${g+L} ${_} ${g+L}C${_-(_-C-w)*.45} ${g+L} ${C+w+(_-C-w)*.5} ${g+E} ${C+w} ${g+E}C${C+w-D} ${g+E} ${C} ${g+N} ${C} ${g}C${C} ${g-N} ${C+w-D} ${g-E} ${C+w} ${g-E}Z")`,i.style.setProperty("--x",`${_}px`)}let b=()=>{if(u.length){if(e){let A=u[r>=0?r:s];return A&&(a=[A[0],0],o=[A[1],0]),c=[A?1:0,0],h()}f||(d=performance.now(),f=requestAnimationFrame(x))}};return t.forEach((A,S)=>{A.addEventListener("pointerenter",R=>{R.pointerType==="mouse"&&(s<0&&r<0&&c[0]<.1&&(a=[u[S][0]+18,0],o=[u[S][1]-18,0]),r=S,b())}),A.addEventListener("focus",()=>{A.matches(":focus-visible")&&(r=S,b())}),A.addEventListener("blur",()=>{r=-1,b()}),A.addEventListener("pointerdown",()=>{M=1,b()})}),n.addEventListener("pointerleave",()=>{r=-1,M=0,b()}),addEventListener("pointerup",()=>{M&&(M=0,b())}),new ResizeObserver(P).observe(n),document.fonts?.ready.then(P),P(),{set(A){A!==s&&(s<0&&u[A]&&(a=[u[A][0]+18,0],o=[u[A][1]-18,0]),s=A,t.forEach((S,R)=>R===A?S.setAttribute("aria-current","true"):S.removeAttribute("aria-current")),b())},measure:P,get busy(){return!!f},peek:()=>({at:s,hot:r,L:a[0],R:o[0],size:c[0]})}}var Ha=40,Xy=`precision highp float; precision highp int; varying vec2 q; uniform vec2 size; uniform vec4 A[${Ha}], B[${Ha}]; uniform int n; uniform float join,night,metal,far,t;
  // A drop is a long puddle: round at the ends, fullest in the middle, with no straight sides. How far a point is from its edge
  vec2 plump(vec2 o, vec4 a){ float e=min(abs(o.x)/(a.z+a.w),1.2), k=min(a.z/a.w,1.); return vec2(o.x,o.y*(1.+.15*k*e*e)); }
  float along(float x, float z){ if(z<.5) return 0.; float e=min(abs(x)/z,9.); return x*pow(1.+e*e*e*e*e,-.2); }
  float bristle(vec2 p, vec4 a, vec4 b, float n){ vec2 o=plump(p-a.xy,a); float c=along(o.x,b.z); vec2 v=vec2(o.x-c,o.y); float l=length(v), d=l-a.w, s=c+asin(clamp(v.x/max(l,1e-3),-1.,1.))*a.w, S=2.*a.z+3.14159*a.w, m=floor(S/(a.w*.60)+.5), z=6.28318*s/S*m, i=floor(s/S*m+.5)+(o.y>0.?m+3.:0.); return d-b.x*a.w*(pow(.5+.5*cos(z),2.7)*(1.12+.30*sin(i*2.4+n)+.14*sin(t*1.9+i*1.7+n))-.10)*smoothstep(-a.w*.62,a.w*.05,d); }
  float R=1., calm=0., shine=0.;
  // All the drops at once. Where two come close, their edges flow together. Returns the distance and which way the surface slopes
  vec3 field(vec2 p){ float d=1e5; vec2 g=vec2(0.,1.); for(int i=0;i<${Ha};i++){ if(i>=n) break; vec4 a=A[i], b=B[i]; float e; vec2 f; if(b.x>.002){ float n=float(i)*1.7; e=bristle(p,a,b,n); f=vec2(bristle(p+vec2(1.,0.),a,b,n),bristle(p+vec2(0.,1.),a,b,n))-e; } else { vec2 o=plump(p-a.xy,a); o.x-=along(o.x,b.z); float l=length(o); e=l-a.w; f=o/max(l,1e-3); } float h=clamp(.5+.5*(d-e)/join,0.,1.); d=mix(d,e,h)-join*h*(1.-h); g=mix(g,f,h); R=mix(R,a.w,h); calm=mix(calm,b.y,h); shine=mix(shine,b.w,h); } return vec3(d,g); }
  // The surface is never quite even, so no two drops catch the light alike, and a moving drop's reflections slide
  vec2 sway(vec2 p){ return vec2(sin(p.x*.83+p.y*.41+1.3)+.55*sin(p.y*1.37-p.x*.52+4.),sin(p.y*.97-p.x*.61+2.1)+.55*sin(p.x*1.21+p.y*.73)); }
  // The room the liquid reflects: one tall window, the pale wall around it, and the paper it lies on
  float pane(vec3 r, vec3 c, vec4 b, float s){ vec3 u=normalize(vec3(c.z,0.,-c.x)), v=cross(c,u); float w=dot(r,c); if(w<.05) return 0.; vec2 e=vec2(dot(r,u),dot(r,v))/w; e.x+=e.y*.25; return smoothstep(b.x-s,b.x+s,e.x)*smoothstep(b.y+s,b.y-s,e.x)*smoothstep(b.z-s,b.z+s,e.y)*smoothstep(b.w+s,b.w-s,e.y); }
  void main(){ vec2 p=q*size; vec3 f=field(p); float deep=R, soft=calm, chromed=max(metal,shine), a=clamp(.5-f.x/max(length(f.yz),.4),0.,1.); vec3 c=vec3(0.);
    if(a>0.){ float x=clamp(1.+f.x/deep,0.,1.), k=.985*pow(x,1.7); vec2 g=normalize(f.yz+1e-5)*k+sway(p/deep)*.080*(1.-x*x); vec3 m=vec3(g.x,-g.y,0.); m.z=sqrt(max(0.,1.-dot(m.xy,m.xy))); m=normalize(m); vec3 r=vec3(2.*m.z*m.xy,2.*m.z*m.z-1.); float F=.045+.955*pow(1.-m.z,5.);
      float key=pane(r,normalize(vec3(-.62,.55,.56)),vec4(-.42,.40,-.30,.34),.05)*(.45+.55*smoothstep(.1,.9,r.y)), low=pane(r,normalize(vec3(.72,-.45,.52)),vec4(-.16,.16,-.42,.42),.09), edge=smoothstep(1.,.90,x);
      float wall=smoothstep(.96,-.05,r.z)*(.16+.84*smoothstep(-.75,.8,r.y*.9-r.x*.45)), room=mix(wall*.95,wall*.42,night)*(.12+.88*edge);
      vec3 black=vec3(.0035,.0037,.0042)+vec3(key*6.5+low*2.2+room*1.35)*F+vec3(.62)*night*pow(x,24.)*(.35+.65*smoothstep(-.6,.9,m.y));
      vec2 w=sway(p/deep*.7+3.); float dusk=smoothstep(.60,.02,abs(r.z-.10+.10*w.x))*smoothstep(.65,-.60,r.y-r.x*.35); vec3 chrome=vec3(.80,.81,.83)*((mix(.50,.98,smoothstep(.99,.30,r.z)*(.45+.55*smoothstep(-.7,.7,r.y-r.x*.3)))+.05*w.y)*mix(1.,.10,dusk)*mix(.50,1.,edge)+key*1.5+low*.7);
      vec3 still=mix(vec3(.80,.805,.80),vec3(.0125,.0135,.0155),night)*(1.+.16*m.y*k); c=mix(mix(black,chrome,chromed),still,soft); c=c*(2.51*c+.03)/(c*(2.43*c+.59)+.14); c=pow(clamp(c,0.,1.),vec3(1./2.2)); c=mix(c,mix(vec3(.908,.913,.906),vec3(.098,.106,.116),night)*(1.+.045*m.y*k),soft*.85); }
    // A thin dark line where it touches the paper, and a wide faint shadow
    float s=0.; if(a<1.){ float u=1.-smoothstep(-far*.5,far*1.25,field(p-vec2(far*.06,far*.42)).x), v=1.-smoothstep(-1.,far*.28,f.x); s=(u*u*.17+v*.10)*(1.-calm*.8)*(1.-night); } gl_FragColor=vec4(c*a+vec3(.045,.047,.06)*s*(1.-a),a+s*(1.-a)); }`,$y=(n,e)=>n<.5?0:(n+e)/((1+e/n)**5-1)**.2,rc=null,mu=null;function Yy(){let n=()=>Array.from({length:Ha},()=>new St);rc=new Rt({depthTest:!1,depthWrite:!1,blending:Ht,uniforms:{size:{value:new et},A:{value:n()},B:{value:n()},n:{value:0},join:{value:10},night:{value:0},metal:{value:0},far:{value:20},t:{value:0}},vertexShader:"varying vec2 q; void main(){ q=vec2(uv.x,1.-uv.y); gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:Xy}),mu=new Wt;let e=new ft(new Zt(2,2),rc);e.frustumCulled=!1,mu.add(e)}function Va(n,e,t,i,s,{join:r=10,far:a=20,look:o="liquid",t:c=0}={}){let l=s.filter(M=>M.r>.4).slice(0,Ha),f=Math.round(e*i),d=Math.round(t*i);if(!l.length||!f||!d)return!0;let u=Ii(f,d);if(!u){for(let M of l)n.fillStyle=M.calm>.5?o==="night"?"#1d2023":"#e4e5e3":o==="night"?"#e8e9e7":"#0b0c0d",n.beginPath(),n.roundRect(M.x-M.half-M.r,M.y-M.r,(M.half+M.r)*2,M.r*2,M.r),n.fill();return!1}rc||Yy();let p=rc.uniforms;return l.forEach((M,P)=>{p.A.value[P].set(M.x*i,M.y*i,Math.max(0,M.half)*i,M.r*i),p.B.value[P].set(M.spike||0,M.calm||0,$y(Math.max(0,M.half)*i,M.r*i),M.shine||0)}),p.n.value=l.length,p.size.value.set(f,d),p.join.value=r*i,p.far.value=a*i,p.night.value=+(o==="night"),p.metal.value=+(o==="mercury"),p.t.value=c,Li(u,mu,n,f,d,0,0,e,t),!0}var Ga=()=>document.body.classList.contains("dark"),Ps=()=>document.body.dataset.look||"liquid",Cs=n=>(n=le(n),n*n*(3-2*n)),gu=n=>1-(1-le(n))**3,qa=n=>{let e=document.createElement("template");return e.innerHTML=n.trim(),e.content.firstChild},lc=n=>{let e=Math.min(devicePixelRatio||1,2),t=n.clientWidth,i=n.clientHeight;if(!t||!i)return null;(n.width!==Math.round(t*e)||n.height!==Math.round(i*e))&&(n.width=Math.round(t*e),n.height=Math.round(i*e));let s=n.getContext("2d");return s.setTransform(e,0,0,e,0,0),s.clearRect(0,0,t,i),[s,t,i]},Zy=["0041","0042","0043","0044","0045","0046"],Jy=["0041","0042","0042","0044","0045","0099"],Ky=[[0,0],[1,1],[3,3],[4,4]],jy={L:[0,1,2,3,4,5],R:[0,1,1.45,3,4,6]};function Ip(){let n=qa('<div class="film" style="--long:2.4"><div class="still orders"><canvas aria-hidden="true"></canvas><div class="heads"><div><b>6</b><span>paid orders</span></div><div class="mid"><b>=</b><span>The totals match</span></div><div><b>6</b><span>jobs in the queue</span></div></div><div class="board" aria-hidden="true"></div><p class="says" role="status"></p></div></div>'),e=n.querySelector("canvas"),t=n.querySelector(".board"),i=n.querySelector(".says"),[s,r,a]=n.querySelectorAll(".heads>div"),o=[...Zy.map((d,u)=>({n:d,i:u,side:"L"})),...Jy.map((d,u)=>({n:d,i:u,side:"R"}))].map(d=>({...d,e:t.appendChild(qa(`<i class="card">${d.n}</i>`)),at:jy[d.side][d.i],pair:Ky.some(u=>u[d.side==="L"?0:1]===d.i),turn:d.i*2+(d.side==="R"?1:0)})),c="",l=!1;function f(d,u,p=1,M=0){let P=lc(e);if(!P)return;let[x,h,b]=P,A=t.clientWidth,S=t.clientHeight,R=t.offsetLeft,C=t.offsetTop,I=A/3,y=Math.min(S/6,88),v=y*.76,T=le(I*.52,Math.min(78,I*.8),v*2.15),E=Math.min(28,Math.max(19,innerHeight*.029))*2.5,g=(d-.04)/.88*7,w=A/2,m=y*3,_=Ps()==="night",L=[],D=o.map(H=>le((p-.42-H.turn*.026)/.3)),N=D.reduce((H,q)=>H+1-Cs(q),0),F=Math.min(S*.42,I*.8,Math.sqrt(N*T*v*.9/Math.PI)),O=0;l=!1,o.forEach((H,q)=>{let $=Cs(D[q]),z=g-H.at,X=H.side==="L"?I/2:A-I/2,Q=(H.i+.5)*y,re=H.pair?Cs(z/.85):0,ne=Math.sin(re*Math.PI),pe=Math.sin($*Math.PI),ye=H.pair?tn(.8,1.25,z):0,me=H.pair?0:gu((z-.1)/.9),de=it(w,it(X,w,re),$),j=it(m,Q,$),fe=v/2,ve=it(Math.max(F,fe*.6),fe,le($*2.6))*(1-.14*ne),Te=Math.max(0,T/2-fe)*le($*1.6-.6)*(1+.55*ne+.55*tn(.7,1,re))+fe*.5*pe;L.push({x:R+de,y:C+j,half:Te,r:ve*(1-.15*me)*(H.side==="R"?1-ye:1),spike:me*.31,calm:ye,shine:_?me:0}),me>.01&&(l=!0),ye>.5&&H.side==="L"&&O++,H.e.style.transform=`translate3d(${de.toFixed(2)}px,${j.toFixed(2)}px,0) translate(-50%,-50%) scale(${1-me*(A<600?.16:.04)})`;let ge=H.pair?Math.abs(de-w)*2/E:9;H.e.style.opacity=tn(.86,1,$)*Math.max(tn(1.5,2.3,ge),H.side==="L"?1-tn(.02,.3,ge):0),H.e.classList.toggle("done",ye>.5),H.e.classList.toggle("odd",me>.3)}),n.classList.toggle("plain",!Va(x,h,b,e.width/h,L,{join:Math.min(v*.42,(y-v)*1.6),far:le(v*.26,9,16),look:Ps(),t:M/1e3}));let k=g<0?0:g<6.4?1:2,W=k+":"+O;if(W===c)return;c=W,n.dataset.phase=k;let G=(H,q,$)=>{H.firstElementChild.textContent=q,H.lastElementChild.textContent=$};k?(G(r,String(O),"matched"),k===2?(G(s,"2","missing jobs"),G(a,"2","extra jobs")):(G(s,"6","paid orders"),G(a,"6","jobs in the queue"))):(G(s,"6","paid orders"),G(r,"=","The totals match"),G(a,"6","jobs in the queue")),i.textContent=k===2?"0043 and 0046 have no job. 0042 is in the queue twice, and nobody paid for 0099.":k?"Now compare them one order at a time.":"Counting tells you nothing is wrong."}return{root:n,draw:f,scrub:!0,alive:()=>l}}var js=[[6,42,[0,0,3,0,0,0],"Supply agreement","Revise the indemnity clause"],[48,66,[1,1,1],"Supply agreement","Emails on the new clause"],[90,120,[2,2,2,2,2],"Lease dispute","Call with landlord\u2019s counsel"],[126,198,[3,3,0,3,3,3,0,3,3,0,0,0],"Lease dispute","Research notice periods"],[252,264,[1,1],"Lease dispute","Book a room for the inspection","Not billable to this client"],[270,378,[0,0,0,1,0,0,0,0,1,0,0,0,0,1,0,0,0,0],"Supply agreement","Draft the closing checklist"],[396,420,[2,2,2,2],"Supply agreement","Call on the closing date"],[432,480,[1,0,0,0,3,0,0,0],"Lease dispute","Reply to the inspection report"]],Qy=["Documents","Email","Calls","Web"],ac=540;function Lp(){let n=qa(`<div class="film" style="--long:2.7"><div class="still day"><div class="sum"><b>0.0</b><span>hours written up</span><time>9:00</time></div><canvas aria-hidden="true"></canvas><ol class="entries">${js.map(([c,l,,f,d,u])=>`<li><b>${((l-c)/60).toFixed(1)}</b><div><span>${d}</span><small>${u||f}</small></div></li>`).join("")}</ol></div></div>`),e=n.querySelector("canvas"),t=n.querySelector(".sum b"),i=n.querySelector("time"),s=[...n.querySelectorAll("li")],r=js.flatMap(([c,,l],f)=>l.reduce((d,u,p)=>{let M=d[d.length-1];return M?.lane===u?M.n++:d.push({e:f,i:p,n:1,lane:u,at:c+p*6}),d},[])),a="";function o(c,l,f=1){let d=lc(e);if(!d)return;let[u,p,M]=d,P=e.getBoundingClientRect(),x=s[0].getBoundingClientRect().left-P.left,h=p-x*2,b=le(Cs((f-.5)/.5)*.12+c/.93*.88)*ac,A=h<600,S=A?0:104,R=(h-S)/90,C=G=>S+G/6*R,I=A?M<600?7:12:14,y=A?M<600?28:32:Math.min(48,M*.068),v=A?9:Math.min(20,y*.42),T=A?.7:1.5,E=G=>{u.font=`400 ${G}px "Inter Tight",system-ui,sans-serif`};u.translate(x,0),u.textBaseline="middle";for(let G=0;G<4;G++){let H=I+y*(G+.5);u.strokeStyle=Ga()?"rgba(255,255,255,.16)":"rgba(11,12,13,.12)",u.lineWidth=1,u.beginPath(),u.moveTo(S,H+.5),u.lineTo(h,H+.5),u.stroke(),u.fillStyle=Ga()?"#9a9fa4":"#666a6e",E(A?13:y<24?14:16),u.fillText(Qy[G],0,A?H-14:H)}let g=C(b),w=[],m=s.map(G=>{let H=G.getBoundingClientRect();return[H.left-P.left-x,H.top-P.top+H.height/2,H.width,H.height]}),_=A?12:le(m[0][3]*.46,12,28),L=G=>{let H=js[G][2].length,[q,$,z]=m[G];return A?[q+z-H*R,$]:[q+80,$]},D=G=>le((b-js[G.e][1]-G.i*1.1)/36),N=(G,H,q,$,z)=>{if(q>.8){let X=Math.min(q,$)/2;w.push({x:x+G+q/2,y:H,half:q/2-X,r:X,calm:z?1:0,shine:Ga()&&!z?1:0})}};js.forEach(([,G,H,,,q],$)=>{let z=le((b-G-10)/26),X=Cs((b-G-H.length*1.1-24)/14),[Q,re]=L($);X>0&&N(Q+H.length*R*(1-X)/2,re,H.length*R*X,_,q),s[$].style.setProperty("--k",z),s[$].style.setProperty("--in",`${(1-gu(z))*14}px`),s[$].full=X>=1});for(let G of r){let H=!!js[G.e][5],q=D(G),$=C(G.at),z=I+y*(G.lane+.5),[X,Q]=L(G.e),re=G.n*R-T;if(u.fillStyle=Ga()?`rgba(255,255,255,${.2-.11*q})`:`rgba(11,12,13,${.13-.07*q})`,u.beginPath(),u.roundRect($,z-v/2,re,v,Math.min(re,v)/2),u.fill(),!q)N($,z,Math.min(re,g-$),v,H);else if(!s[G.e].full){let ne=Cs(q/.56),pe=Cs((q-.34)/.66);N(it($,X+G.i*R,ne),it(z,Q,pe),it(re,G.n*R,ne),it(v,_,tn(.5,1,q)),H)}}u.translate(-x,0),Va(u,p,M,e.width/p,w,{join:A?5:11,far:A?6:9,look:Ps()}),u.translate(x,0);let F=tn(ac-1,ac,b);if(u.globalAlpha=1-F,u.fillStyle=Ga()?"#f3f3ef":"#0b0c0d",A)for(let G=0;G<4;G++)u.fillRect(g-.75,I+y*(G+.5)-5,1.5,13);else u.fillRect(g-.5,0,1,I+y*4+4);u.globalAlpha=1;let O=js.reduce((G,[H,q,,,,$])=>G+(b>q+14&&!$?(q-H)/60:0),0).toFixed(1),k=Math.min(b,ac)+540,W=`${((k/60|0)+11)%12+1}:${String(Math.floor(k%60/6)*6).padStart(2,"0")}`;a!==O+W&&(a=O+W,t.textContent=O,i.textContent=W)}return{root:n,draw:o,scrub:!0}}function Dp(n,e){let t=0,i=!0,s=n.map(a=>({d:a,p:-1,q:0}));for(let a of s)a.d.poke=()=>{a.live=!1};function r(a){requestAnimationFrame(r);let o=Math.min(.05,(a-t)/1e3||.016);if(t=a,!(document.hidden||!i))for(let c of s){let l=c.d.root.getBoundingClientRect(),f=innerHeight;if(!l.height||l.top>f||l.bottom<0){l.height&&(c.p=c.q=l.top>0?0:1),c.live=!1;continue}let d=e?1:le(-l.top/(l.height-f)),u=e?1:le(1-l.top/f),p=c.p+c.q,M=1-Math.exp(-o*9);c.p=c.p<0||e?d:c.p+(d-c.p)*M,c.q=e?1:c.q+(u-c.q)*M,Math.abs(c.p-d)<1e-4&&(c.p=d),Math.abs(c.q-u)<1e-4&&(c.q=u);let P=innerWidth+"x"+f;(c.d.scrub?c.p+c.q!==p||!e&&c.d.alive?.()||!c.live||c.size!==P:!c.d.still||!c.live||c.size!==P)&&c.d.draw(c.p,o,c.q,e?0:a),c.live=!0,c.size=P}}return requestAnimationFrame(r),{pause(a){i=!a},redraw(){for(let a of s)a.live=!1}}}var Pp=[["Model A",[11,26]],["Model B",[]]],Wa=40;function Fp({reduced:n}={}){let e=qa(`<div class="tally" data-days="false"><div class="pick" role="group" aria-label="How the work arrived"><button aria-pressed="true">All at once</button><button aria-pressed="false">Day by day</button></div>${Pp.map(([M])=>`<div class="model"><p><b>40</b><span>of 40 right<br>${M}</span></p><canvas aria-hidden="true"></canvas></div>`).join("")}<p class="says" role="status"></p></div>`),t=[...e.querySelectorAll(".pick button")],i=e.querySelector(".says"),s=[...e.querySelectorAll(".model")].map((M,P)=>({c:M.querySelector("canvas"),b:M.querySelector("b"),bad:Pp[P][1],x:-999,y:-999,near:0,over:!1})),r=!1,a=0,o=n?1:0,c=0,l=!1,f=!0,d=M=>{r=M,e.dataset.days=M,t.forEach((P,x)=>P.setAttribute("aria-pressed",!!x===M)),i.textContent=M?"Then the requests came in one day at a time. Model\xA0A got two customers wrong. In both, a second request could have been a reminder or another order.":"With the whole month in front of them, both models got every invoice right to the cent.",f=!0,p.poke?.()};t.forEach((M,P)=>M.addEventListener("click",()=>{l=!0,d(!!P)}));for(let M of s){M.c.addEventListener("pointermove",P=>{let x=M.c.getBoundingClientRect();M.x=P.clientX-x.left,M.y=P.clientY-x.top,M.over=!0,f=!0,p.poke?.()});for(let P of["pointerleave","pointercancel"])M.c.addEventListener(P,()=>{M.over=!1,f=!0,p.poke?.()})}function u(M,P,x,h){x>.12&&(o=Math.min(1,o+P/1.5)),x>.36&&(c+=P),!l&&!r&&(n?x>.2:c>1.5)&&d(!0);let b=+r;a=n?b:b>a?Math.min(1,a+P/1.8):Math.max(0,a-P/.7);let A=a!==b||o<1;for(let S of s){let R=lc(S.c);if(!R)continue;let[C,I,y]=R,v=I>640?20:10,T=Wa/v,E=I/v,g=y/T,w=Math.min(E,g)*.31,m=[],_=S.over?1:0;S.near+=(_-S.near)*(1-Math.exp(-P*10)),Math.abs(_-S.near)>.01?A=!0:S.near=_;for(let D=0;D<Wa;D++){let N=D/Wa,F=gu((o*1.7-N*.7)/.9),O=S.bad.includes(D),k=le((a*1.25-N)/.16),W=Math.sin(k*Math.PI),G=O?Cs((a*1.25-N-.04)/.2):0,H=(D%v+.5)*E,q=(Math.floor(D/v)+.5)*g,$=S.x-H,z=S.y-q,X=S.near*Math.exp(-($*$+z*z)/(E*E*2.6));H+=$*X*.22,q+=z*X*.22,m.push({x:H,y:q-W*w*.5,half:0,r:F*w*(1+.18*X-.1*W+.16*G),spike:G*.3,shine:Ps()==="night"?G:0})}Va(C,I,y,S.c.width/I,m,{join:w*.7,far:w*.55,look:Ps(),t:h/1e3});let L=Wa-S.bad.filter(D=>a*1.25-D/Wa>.12).length;S.b.textContent!==String(L)&&(S.b.textContent=L)}f=A||a>.2||s.some(S=>S.over)||!l&&!r}let p={root:e,draw:u,scrub:!0,alive:()=>f};return d(!1),p}var oc=[["1.6","Draft the answer to the amended complaint"],["0.4","Call with the client about case strategy"],["1.2","Prepare responses to the first interrogatories"]],e_="3.2";function Np({reduced:n}={}){let e=qa(`<div class="split" data-cut="false"><div class="stage"><canvas aria-hidden="true"></canvas><b class="whole">${e_}</b>${oc.map(([y])=>`<b class="bit">${y}</b>`).join("")}<p class="block">${oc.map(([,y],v)=>v?y[0].toLowerCase()+y.slice(1):y).join("; ")}.</p>${oc.map(([,y])=>`<p class="task">${y}</p>`).join("")}</div><div class="rule"><p class="says" role="status"></p><button></button></div></div>`),t=e.querySelector("canvas"),i=e.querySelector(".stage"),s=e.querySelector(".whole"),r=[...e.querySelectorAll(".bit")],a=[...e.querySelectorAll(".task")],o=e.querySelector(".block"),c=e.querySelector(".says"),l=e.querySelector("button"),f=oc.map(([y])=>+y),d=f.reduce((y,v)=>y+v),u=!1,p=0,M=0,P=0,x=!1,h=!0,b=0,A=0,S=0,R=y=>{u=y,e.dataset.cut=y,c.textContent=y?"One entry per task. A lawyer looks it over and accepts.":"Client rule: no block billing. PointOne catches the entry before it reaches a bill.",l.textContent=y?"Put it back":"Split the entry",h=!0,I.poke?.()};l.addEventListener("click",()=>{x=!0,R(!u)});function C(y,v,T){T>.42&&(P+=v),!x&&!u&&(n?T>.2:P>2)&&R(!0);let E=+u;if(n)p=E;else{let ye=v/4;for(let me=0;me<4;me++)M+=((E-p)*60-M*11)*ye,p+=M*ye;Math.abs(E-p)<5e-4&&Math.abs(M)<.005&&(p=E,M=0)}let g=t.offsetLeft,w=t.clientWidth+g*2,m=w<700,_=m?27:Math.min(46,w*.034);if(w!==b){b=w;let pe=m?_+8:_+14;a.forEach(ye=>{ye.style.width=`${m?w:(w-w*.07)/3}px`}),A=pe+_+(m?12:26)+o.offsetHeight,S=m?pe+236+_+8+a[2].offsetHeight:pe+_+26+Math.max(...a.map(ye=>ye.offsetHeight)),t.style.height=`${Math.max(A,S)}px`}i.style.height=`${it(A,S,le(p)).toFixed(1)}px`;let L=lc(t);if(!L)return;let[D,N,F]=L,O=m?w*.94:w*.66,k=(O-_*0)/d,W=m?0:w*.035,G=[],H=0,q=(w+W)/3,$=m?_+8:_+14,z=Math.max(0,p),X=H,Q=le((z-.02)/.5),re=f.map((pe,ye)=>{let me=pe*k,de=X;X+=me;let j=ye?de-_:de,fe=de+me+(ye<2?_:0),ve=m?0:ye*q,Te=Math.max(me*(m?.98:Math.min(1,(q-W)/(f[0]*k))),_*2),ge=it(j,ve,z),je=it(fe,ve+Te,z),Ge=it($,m?$+ye*118:$,z);return[ge,je,Ge]});if(Q<=0)G.push({x:(re[0][0]+re[2][1])/2-g,y:$,half:(re[2][1]-re[0][0])/2-_,r:_,shine:+(Ps()==="night")});else for(let[pe,ye,me]of re)G.push({x:(pe+ye)/2-g,y:me,half:Math.max(0,(ye-pe)/2-_),r:_*(1-.1*Math.sin(le(z)*Math.PI)),shine:+(Ps()==="night")});Va(D,N,F,t.width/N,G,{join:.5+_*.85*Math.sin(le(z*1.1)*Math.PI),far:le(_*.34,9,16),look:Ps()});let ne=(pe,ye,me,de)=>{pe.style.transform=`translate3d(${ye.toFixed(1)}px,${me.toFixed(1)}px,0)`,pe.style.opacity=le(de).toFixed(3)};ne(s,H+_*1.4-s.offsetWidth/2,$,1-z*3),re.forEach(([pe,ye,me],de)=>{ne(r[de],Math.min(pe+_*1.4,(pe+ye)/2)-r[de].offsetWidth/2,me,(z-.55)*3),ne(a[de],m?0:de*q,me+_+(m?8:26),(z-.6)*3)}),ne(o,0,$+_+(m?12:26),1-z*2.6),h=p!==E||!x&&!u}let I={root:e,draw:C,scrub:!0,alive:()=>h};return R(!1),I}var Ot=n=>document.getElementById(n),Ki=document.body,Gp=n=>[...document.querySelectorAll(n)],wu=n=>n.getBoundingClientRect(),oi=()=>innerHeight,Mi=matchMedia("(prefers-reduced-motion: reduce)").matches,Ja=matchMedia("(pointer: coarse)").matches,Wp=(n,e)=>{try{if(e===void 0)return localStorage.getItem(n);localStorage.setItem(n,e)}catch{return null}},qp=matchMedia("(max-width:700px) and (orientation:portrait),(max-width:700px) and (min-height:501px)"),t_=matchMedia("(max-height:500px) and (orientation:landscape)"),vu=Object.fromEntries(ms.map(n=>[n.id,n.name])),Up=n=>vi.indexOf(n),n_=(()=>{try{let n=document.createElement("canvas").getContext("webgl2",{failIfMajorPerformanceCaveat:!0});if(!n)return!0;let e=n.getExtension("WEBGL_debug_renderer_info"),t=String(n.getParameter(e?e.UNMASKED_RENDERER_WEBGL:n.RENDERER));return n.getExtension("WEBGL_lose_context")?.loseContext(),/swiftshader|llvmpipe|softpipe|basic render|software/i.test(t)}catch{return!0}})();if(n_){let n=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(e,...t){return/webgl/.test(e)?null:n.call(this,e,...t)},ch((e,t,...i)=>{/WebGL context/.test(t)||console[e](t,...i)})}for(let n of vi)n==="lab"?Ot(n).querySelector(".intro")||Ot(n).insertAdjacentHTML("afterbegin",qh[n]()):Ot(n).innerHTML=qh[n]();var i_={orders:Ip,billing:Fp,day:Lp,split:Np},s_=Gp("[data-film]").map(n=>{let e=i_[n.dataset.film]({reduced:Mi});return n.replaceWith(e.root),e}),Xr=Dp(s_,Mi),uc={games:["desert","magnet","sling","four","balance","go","hockey","route","mirrors"],minds:["drive","walk","learn","write","slime"],sims:["water","ink","snow","bridge","wind","strings","flock","coral","prism","pendulums","galaxies","market"]},kp={drive:"Try driving",water:"Explore water"},r_=n=>n==="desert"?"":`<article class="tile${{water:" big far",drive:" big",market:" wide"}[n]||""}"><div class="pic" data-toy="${n}"><canvas aria-hidden="true"></canvas>${kp[n]?`<span class="cue" aria-hidden="true">${kp[n]}</span>`:""}</div><h3><a href="${en("lab-"+n)}">${Zs[n].name}</a></h3><p>${Zs[n].line}</p></article>`;for(let n in uc)Ot(n).insertAdjacentHTML("beforeend",uc[n].map(r_).join(""));var Ya=Gp("#tabs button"),yu="";function Za(n){if(n!==yu){yu=n;for(let e of Ya){let t=e.dataset.wall===n;e.setAttribute("aria-selected",t),e.tabIndex=t?0:-1,Ot(e.dataset.wall).hidden=!t}Fi.see()}}Ya.forEach((n,e)=>{n.addEventListener("click",()=>Za(n.dataset.wall)),n.addEventListener("keydown",t=>{let i={ArrowRight:1,ArrowLeft:-1}[t.key];if(!i)return;t.preventDefault();let s=Ya[(e+i+Ya.length)%Ya.length];Za(s.dataset.wall),s.focus()})});var a_=new URLSearchParams(location.search),o_=["liquid","mercury","night"],tr=a_.get("look")||Wp("look")||"liquid";o_.includes(tr)||(tr="liquid");var Nn=null,Rn="",Un="",Su=!1,Eu=!1,Yn="",Op=0,Xp=null,_u=innerWidth,$p=Cp(Ot("menu"),{reduced:Mi}),Yp=()=>{let n=tr==="night";Ki.dataset.look=tr,Ki.classList.toggle("dark",n),document.querySelector("meta[name=theme-color]").content=n?"#08090b":"#f6f6f4",Xr.redraw()};function nr(){let n=!!(Rn||Yn||Un);Nn&&(Nn.on=!n,Nn.drain(Rn?Math.min(1,.35+Math.max(0,scrollY/oi())):0),Nn.see(!Yn&&!Un&&(!Rn||scrollY<oi()*.85))),Ki.dataset.view=Yn?"essay":Rn,Ot("bar").classList.toggle("solid",Yn?scrollY>24:!!Rn&&scrollY>Ot("home").offsetTop-76),Ki.classList.toggle("named",!n&&Nn?.at===0),$p.set(Yn?3:Rn?Up(Rn):Nn?Up(ms[Nn.at].id):-1)}var Zp=()=>{let n=Yn?ti.find(e=>e.id===Yn).title:Un?Un==="desert"?"Desert":Zs[Un].name:Rn?vu[Rn]:"";document.title=n?`${n}, Krish Sharma`:"Krish Sharma"};function l_(){if(innerWidth!==_u)return;let n=oi();for(let e of[Ot("post"),...vi.map(Ot)]){let t=wu(e);if(t.height&&t.top<=n/2&&t.bottom>n/2){Xp={e,f:(n/2-t.top)/t.height};return}}}var Bp=0,Xa=0;function c_(){let n=scrollY,e=n-Bp;if(Bp=n,!e)return;Xa=e>0==Xa>0?Xa+e:e,!(Rn||Yn)||n<oi()*.4||qp.matches&&n+oi()>document.documentElement.scrollHeight-140||Xa<-14?Ki.classList.remove("reading"):Xa>30&&Ki.classList.add("reading")}addEventListener("scroll",()=>{Eu||(l_(),nr(),c_(),Fi.see())},{passive:!0});addEventListener("resize",()=>{let n=Xp,e=Ja&&innerWidth!==_u&&!Eu;_u=innerWidth,Xr.redraw(),e&&n&&requestAnimationFrame(()=>{let t=wu(n.e);t.height&&scrollTo({top:t.top+scrollY+n.f*t.height-oi()/2,behavior:"instant"})})});document.fonts?.ready.then(()=>Xr.redraw());var h_="cubic-bezier(.6,.02,.1,1)",u_=(n,e)=>`inset(${n.top}px ${innerWidth-n.right}px ${e===void 0?oi()-n.bottom+"px":`calc(${e}px - ${n.bottom}px)`} ${n.left}px round ${typeof n.round=="string"?n.round:Math.max(0,n.round||0)+"px"})`;function cc(n,e,t,i,s,r){if(n.getAnimations().forEach(o=>o.cancel()),Mi||!e||!n.animate)return i?.();let a=n.animate([{clipPath:u_(e,s),opacity:r?0:1},...r?[{opacity:1,offset:.3}]:[],{opacity:1,clipPath:`inset(0px 0px ${s===void 0?"0px":s-oi()+"px"} 0px round 0px)`}],{duration:720,easing:h_,direction:t?"reverse":"normal",fill:"both"});a.onfinish=()=>{i?.(),a.cancel()}}var Fi=Rp({touch:Ja,reduced:Mi,onleave:()=>Tu()}),Qs=Sp({touch:Ja,reduced:Mi,onleave:()=>Tu()}),f_=n=>document.querySelector(`a[href="${en("lab-"+n)}"]`).closest(".tile").querySelector(".pic"),hc=n=>{let e=wu(n);return e.height&&e.bottom>40&&e.top<oi()-40?e:null};function xu(n){if(n===Un)return;let e=Un;Za(Object.keys(uc).find(s=>uc[s].includes(n||e)));let t=f_(n||e);if(e==="desert"&&Fi.open(!1),Un=n,Eu=!!n,Zp(),n){e&&e!=="desert"&&Qs.exit();let s=hc(t);if(document.documentElement.style.overflow="hidden",Xr.pause(!0),n==="desert"){if(Ki.classList.add("playing"),!Fi.open(!0))return Tu();cc(Ot("arena"),s)}else{Fi.hide(),Qs.enter(n);let r=()=>{Un===n&&Ki.classList.add("playing")};s?cc(Ot("room"),s,!1,r):r()}return nr()}Ki.classList.remove("playing"),document.documentElement.style.overflow="",Xr.pause(!1),Su=!1;let i=t.closest(".tile").querySelector("a");if(hc(t)||t.closest(".tile").scrollIntoView({block:"center",behavior:"instant"}),e!=="desert"){let s=hc(t);s&&!Mi?cc(Ot("room"),s,!0,()=>{Un||Qs.exit()}):Qs.exit()}i.focus({preventScroll:!0}),nr(),Fi.see()}function Tu(){let n=Un,e=()=>{history.replaceState(null,"",en("lab")),pc()};if(!Su)return e();history.back(),setTimeout(()=>{Un===n&&e()},400)}Ot("lab").addEventListener("click",n=>{n.target.closest(".tile a")&&!(n.metaKey||n.ctrlKey||n.shiftKey)&&(Su=!0)});var d_="cubic-bezier(.16,.9,.2,1)",zp=n=>ms.findIndex(e=>e.id===n),$a=null;function p_(n){if(n===Rn)return;let e=Rn,t=Ot("home"),i=()=>{$a=null,t.hidden=!0;for(let r of vi)Ot(r).classList.remove("now")};if(Rn=n,$a?.cancel(),$a=null,!n){Nn.to(fc?0:zp(e),!0);let r=Math.min(scrollY,oi());if(scrollTo({top:0,behavior:"instant"}),nr(),Mi||!t.animate)return i();$a=t.animate([{transform:`translateY(${-r}px)`},{transform:`translateY(${oi()*.4}px)`}],{duration:520,easing:"cubic-bezier(.5,0,.3,1)"}),$a.onfinish=i;return}t.hidden=!1;for(let r of vi)Ot(r).classList.toggle("now",r===n);let s=vi[(vi.indexOf(n)+1)%vi.length];Ot("onward").href=en(s),Ot("onward").innerHTML=`<b>${vu[s]}</b><span>${ms.find(r=>r.id===s).text}</span>`,Ot("onward").setAttribute("aria-label","Next: "+vu[s]),er||scrollTo({top:0,behavior:"instant"}),Nn.to(zp(n),er),nr(),Xr.redraw(),Fi.see(),!(er||Mi||!t.animate)&&t.animate([{transform:`translateY(${oi()*.4}px)`},{transform:"none"}],{duration:1100,delay:e?220:0,easing:d_,fill:"backwards"})}var er=!0,fc=!1,Mu=n=>n===""||vi.includes(n)||n==="lab-desert"||n?.startsWith("lab-")&&!!Zs[n.slice(4)]||ti.some(e=>e.id===n),m_={work:"constant",contact:"about"};function dc(){let n=decodeURIComponent(location.hash.slice(1)),e=m_[n]||n;if(n&&Mu(e))return history.replaceState(history.state,"",en(e)+location.search),requestAnimationFrame(()=>{dc()===e&&scrollTo({top:0,behavior:"instant"})}),e;let t=Vh(location.pathname);return Mu(t)?t:""}var Jp=()=>history.replaceState({...history.state,y:Math.round(scrollY)},""),Hp=n=>{Jp(),history.pushState({},"",en(n)),pc()};function pc(n=0){let e=dc(),t=e.startsWith("lab-")?e.slice(4):"",i=ti.find(r=>r.id===e),s=!!Yn;if(i){Un&&xu(""),Yn||(Op=scrollY);let r=document.querySelector(`#list a[href="${en(e)}"]`),a=r&&hc(r);Yn=e,Ot("post").innerHTML=Sd(i),Ot("post").hidden=!1,Ot("home").hidden=!0,Qs.quiet(!0),er||(scrollTo({top:n,behavior:"instant"}),cc(Ot("post"),a,!1,null,Ot("post").offsetHeight))}else{let r=t?"lab":e,a=r!==Rn;Yn&&(Yn="",Ot("post").hidden=!0,Ot("home").hidden=!Rn,Qs.quiet(!1)),Un&&!t&&xu(""),a?p_(r):s&&!er&&scrollTo({top:Op,behavior:"instant"}),n&&r&&a&&scrollTo({top:n,behavior:"instant"}),t&&xu(t)}fc&&Nn.to(0,!0),er&&n&&scrollTo({top:n,behavior:"instant"}),er=fc=!1,Zp(),nr()}history.scrollRestoration="manual";addEventListener("pagehide",Jp);addEventListener("popstate",n=>pc(n.state?.y));document.addEventListener("click",n=>{let e=n.target.closest?.("a[href]");if(!e||n.defaultPrevented||n.button||n.metaKey||n.ctrlKey||n.shiftKey||n.altKey||e.target||e.origin!==location.origin||e.hash)return;let t=Vh(e.pathname);if(!Mu(t))return;n.preventDefault();let i=dc();t?t!==i?Hp(t):e.closest(".tile")||scrollTo({top:0,behavior:Mi?"instant":"smooth"}):i?(fc=!0,Hp("")):Nn.to(0)});Za("games");Yp();Nn=Ed(Ot("lander"),{reduced:Mi,touch:Ja,cards:ms,look:tr,upright:()=>qp.matches,low:()=>t_.matches,tools:Ot("bar"),onstep:()=>{Nn&&nr()},onlook:n=>{tr=n,Wp("look",n),Yp()}});pc(history.state?.y);window.__room=Qs;window.__nav=$p;window.__home=Nn;window.__page={get view(){return Rn},get look(){return tr},get group(){return yu},get here(){return dc()},showGroup:Za};new IntersectionObserver((n,e)=>{n.some(t=>t.isIntersecting)&&(e.disconnect(),setTimeout(()=>{Fi.build(),Fi.see()},Ja?800:1300))},{rootMargin:"130% 0px"}).observe(Ot("arena"));var bu=new Set,Vp=0;function Kp(){document.hidden||!bu.size||Vp>5||(Vp++,bu.delete("world")&&Fi.mend())}document.addEventListener("webglcontextlost",n=>{bu.add(n.target.id),setTimeout(Kp,250)},!0);document.addEventListener("visibilitychange",()=>setTimeout(Kp,250));
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
