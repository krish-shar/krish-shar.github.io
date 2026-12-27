var _0=Object.defineProperty;var M0=(n,e)=>{for(var t in e)_0(n,t,{get:e[t],enumerable:!0})};var yf=0,rh=1,_f=2;var wa=1,Mf=2,Fr=3,xs=0,Pn=1,dn=2,Gt=0,Nr=1,ah=2,oh=3,lh=4,vs=5;var yi=100,wf=101,bf=102,Sf=103,ll=104,Ef=200,_i=201,Tf=202,Af=203,ch=204,hh=205,Rf=206,Cf=207,If=208,Pf=209,Lf=210,Df=211,Ff=212,Nf=213,Uf=214,Lo=0,Do=1,Fo=2,Er=3,No=4,Uo=5,ko=6,Oo=7,uh=0,kf=1,Of=2,Wn=0,fh=1,dh=2,ph=3,mh=4,gh=5,xh=6,vh=7;var yh=300,ys=301,Ys=302,cl=303,hl=304,ba=306,Bo=1e3,Ai=1001,zo=1002,fn=1003,Bf=1004;var Sa=1005;var mt=1006,ul=1007;var pn=1008;var qn=1009,_h=1010,Mh=1011,Ur=1012,fl=1013,Xn=1014,Nn=1015,St=1016,dl=1017,pl=1018,kr=1020,wh=35902,bh=35899,Sh=1021,Eh=1022,on=1023,Ri=1026,_s=1027,Ea=1028,ml=1029,Li=1030,gl=1031;var xl=1033,Ta=33776,Aa=33777,Ra=33778,Ca=33779,vl=35840,yl=35841,_l=35842,Ml=35843,wl=36196,bl=37492,Sl=37496,El=37488,Tl=37489,Ia=37490,Al=37491,Rl=37808,Cl=37809,Il=37810,Pl=37811,Ll=37812,Dl=37813,Fl=37814,Nl=37815,Ul=37816,kl=37817,Ol=37818,Bl=37819,zl=37820,Hl=37821,Vl=36492,Gl=36494,Wl=36495,ql=36283,Xl=36284,Pa=36285,$l=36286;var la=2300,Ho=2301,Io=2302,Qc=2303,eh=2400,th=2401,nh=2402;var zf=3200;var Th=0,Hf=1,ri="",Hn="srgb",ca="srgb-linear",ha="linear",Ut="srgb";var Po=7680;var Vf=519,Gf=512,Wf=513,qf=514,Yl=515,Xf=516,$f=517,Zl=518,Yf=519,Zf=35044;var La="300 es",vi=2e3,ua=2001;function w0(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function b0(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function fa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Jf(){let n=fa("canvas");return n.style.display="block",n}var ju={},Xs=null;function Ah(n){Xs=n}function Rh(...n){let e="THREE."+n.shift();Xs?Xs("log",e,...n):console.log(e,...n)}function Kf(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function it(...n){n=Kf(n);let e="THREE."+n.shift();if(Xs)Xs("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function st(...n){n=Kf(n);let e="THREE."+n.shift();if(Xs)Xs("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function qs(...n){let e=n.join(" ");e in ju||(ju[e]=!0,it(...n))}function jf(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Qf={[Lo]:Do,[Fo]:ko,[No]:Oo,[Er]:Uo,[Do]:Lo,[ko]:Fo,[Oo]:No,[Uo]:Er},Ci=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Qu=1234567,aa=Math.PI/180,Tr=180/Math.PI;function Or(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Mn[n&255]+Mn[n>>8&255]+Mn[n>>16&255]+Mn[n>>24&255]+"-"+Mn[e&255]+Mn[e>>8&255]+"-"+Mn[e>>16&15|64]+Mn[e>>24&255]+"-"+Mn[t&63|128]+Mn[t>>8&255]+"-"+Mn[t>>16&255]+Mn[t>>24&255]+Mn[i&255]+Mn[i>>8&255]+Mn[i>>16&255]+Mn[i>>24&255]).toLowerCase()}function xt(n,e,t){return Math.max(e,Math.min(t,n))}function Ch(n,e){return(n%e+e)%e}function S0(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function E0(n,e,t){return n!==e?(t-n)/(e-n):0}function oa(n,e,t){return(1-t)*n+t*e}function T0(n,e,t,i){return oa(n,e,1-Math.exp(-t*i))}function A0(n,e=1){return e-Math.abs(Ch(n,e*2)-e)}function R0(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function C0(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function I0(n,e){return n+Math.floor(Math.random()*(e-n+1))}function P0(n,e){return n+Math.random()*(e-n)}function L0(n){return n*(.5-Math.random())}function D0(n){n!==void 0&&(Qu=n);let e=Qu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function F0(n){return n*aa}function N0(n){return n*Tr}function U0(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function k0(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function O0(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function B0(n,e,t,i,s){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+i)/2),f=a((e+i)/2),m=r((e-i)/2),u=a((e-i)/2),d=r((i-e)/2),v=a((i-e)/2);switch(s){case"XYX":n.set(o*f,c*m,c*u,o*l);break;case"YZY":n.set(c*u,o*f,c*m,o*l);break;case"ZXZ":n.set(c*m,c*u,o*f,o*l);break;case"XZX":n.set(o*f,c*v,c*d,o*l);break;case"YXY":n.set(c*d,o*f,c*v,o*l);break;case"ZYZ":n.set(c*v,c*d,o*f,o*l);break;default:it("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function br(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:case Uint8ClampedArray:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function Cn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var Ih={DEG2RAD:aa,RAD2DEG:Tr,generateUUID:Or,clamp:xt,euclideanModulo:Ch,mapLinear:S0,inverseLerp:E0,lerp:oa,damp:T0,pingpong:A0,smoothstep:R0,smootherstep:C0,randInt:I0,randFloat:P0,randFloatSpread:L0,seededRandom:D0,degToRad:F0,radToDeg:N0,isPowerOfTwo:U0,ceilPowerOfTwo:k0,floorPowerOfTwo:O0,setQuaternionFromProperEuler:B0,normalize:Cn,denormalize:br},Nh=class Nh{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=xt(this.x,e.x,t.x),this.y=xt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=xt(this.x,e,t),this.y=xt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(xt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(xt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Nh.prototype.isVector2=!0;var tt=Nh,Vn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let c=i[s+0],l=i[s+1],f=i[s+2],m=i[s+3],u=r[a+0],d=r[a+1],v=r[a+2],I=r[a+3];if(m!==I||c!==u||l!==d||f!==v){let g=c*u+l*d+f*v+m*I;g<0&&(u=-u,d=-d,v=-v,I=-I,g=-g);let h=1-o;if(g<.9995){let b=Math.acos(g),C=Math.sin(b);h=Math.sin(h*b)/C,o=Math.sin(o*b)/C,c=c*h+u*o,l=l*h+d*o,f=f*h+v*o,m=m*h+I*o}else{c=c*h+u*o,l=l*h+d*o,f=f*h+v*o,m=m*h+I*o;let b=1/Math.sqrt(c*c+l*l+f*f+m*m);c*=b,l*=b,f*=b,m*=b}}e[t]=c,e[t+1]=l,e[t+2]=f,e[t+3]=m}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],c=i[s+1],l=i[s+2],f=i[s+3],m=r[a],u=r[a+1],d=r[a+2],v=r[a+3];return e[t]=o*v+f*m+c*d-l*u,e[t+1]=c*v+f*u+l*m-o*d,e[t+2]=l*v+f*d+o*u-c*m,e[t+3]=f*v-o*m-c*u-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(i/2),f=o(s/2),m=o(r/2),u=c(i/2),d=c(s/2),v=c(r/2);switch(a){case"XYZ":this._x=u*f*m+l*d*v,this._y=l*d*m-u*f*v,this._z=l*f*v+u*d*m,this._w=l*f*m-u*d*v;break;case"YXZ":this._x=u*f*m+l*d*v,this._y=l*d*m-u*f*v,this._z=l*f*v-u*d*m,this._w=l*f*m+u*d*v;break;case"ZXY":this._x=u*f*m-l*d*v,this._y=l*d*m+u*f*v,this._z=l*f*v+u*d*m,this._w=l*f*m-u*d*v;break;case"ZYX":this._x=u*f*m-l*d*v,this._y=l*d*m+u*f*v,this._z=l*f*v-u*d*m,this._w=l*f*m+u*d*v;break;case"YZX":this._x=u*f*m+l*d*v,this._y=l*d*m+u*f*v,this._z=l*f*v-u*d*m,this._w=l*f*m-u*d*v;break;case"XZY":this._x=u*f*m-l*d*v,this._y=l*d*m-u*f*v,this._z=l*f*v+u*d*m,this._w=l*f*m+u*d*v;break;default:it("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],f=t[6],m=t[10],u=i+o+m;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(f-c)*d,this._y=(r-l)*d,this._z=(a-s)*d}else if(i>o&&i>m){let d=2*Math.sqrt(1+i-o-m);this._w=(f-c)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+l)/d}else if(o>m){let d=2*Math.sqrt(1+o-i-m);this._w=(r-l)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(c+f)/d}else{let d=2*Math.sqrt(1+m-i-o);this._w=(a-s)/d,this._x=(r+l)/d,this._y=(c+f)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(xt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,f=t._w;return this._x=i*f+a*o+s*l-r*c,this._y=s*f+a*c+r*o-i*l,this._z=r*f+a*l+i*c-s*o,this._w=a*f-i*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),f=Math.sin(l);c=Math.sin(c*l)/f,t=Math.sin(t*l)/f,this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Uh=class Uh{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ef.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ef.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*i),f=2*(o*t-r*s),m=2*(r*i-a*t);return this.x=t+c*l+a*m-o*f,this.y=i+c*f+o*l-r*m,this.z=s+c*m+r*f-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=xt(this.x,e.x,t.x),this.y=xt(this.y,e.y,t.y),this.z=xt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=xt(this.x,e,t),this.y=xt(this.y,e,t),this.z=xt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(xt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Dc.copy(this).projectOnVector(e),this.sub(Dc)}reflect(e){return this.sub(Dc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(xt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Uh.prototype.isVector3=!0;var ie=Uh,Dc=new ie,ef=new Vn,kh=class kh{constructor(e,t,i,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l)}set(e,t,i,s,r,a,o,c,l){let f=this.elements;return f[0]=e,f[1]=s,f[2]=o,f[3]=t,f[4]=r,f[5]=c,f[6]=i,f[7]=a,f[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],f=i[4],m=i[7],u=i[2],d=i[5],v=i[8],I=s[0],g=s[3],h=s[6],b=s[1],C=s[4],E=s[7],T=s[2],R=s[5],L=s[8];return r[0]=a*I+o*b+c*T,r[3]=a*g+o*C+c*R,r[6]=a*h+o*E+c*L,r[1]=l*I+f*b+m*T,r[4]=l*g+f*C+m*R,r[7]=l*h+f*E+m*L,r[2]=u*I+d*b+v*T,r[5]=u*g+d*C+v*R,r[8]=u*h+d*E+v*L,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],f=e[8];return t*a*f-t*o*l-i*r*f+i*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],f=e[8],m=f*a-o*l,u=o*c-f*r,d=l*r-a*c,v=t*m+i*u+s*d;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let I=1/v;return e[0]=m*I,e[1]=(s*l-f*i)*I,e[2]=(o*i-s*a)*I,e[3]=u*I,e[4]=(f*t-s*c)*I,e[5]=(s*r-o*t)*I,e[6]=d*I,e[7]=(i*c-l*t)*I,e[8]=(a*t-i*r)*I,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return qs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Fc.makeScale(e,t)),this}rotate(e){return qs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Fc.makeRotation(-e)),this}translate(e,t){return qs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Fc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};kh.prototype.isMatrix3=!0;var lt=kh,Fc=new lt,tf=new lt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),nf=new lt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function z0(){let n={enabled:!0,workingColorSpace:ca,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ut&&(s.r=$i(s.r),s.g=$i(s.g),s.b=$i(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ut&&(s.r=Sr(s.r),s.g=Sr(s.g),s.b=Sr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ri?ha:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return qs("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return qs("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ca]:{primaries:e,whitePoint:i,transfer:ha,toXYZ:tf,fromXYZ:nf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Hn},outputColorSpaceConfig:{drawingBufferColorSpace:Hn}},[Hn]:{primaries:e,whitePoint:i,transfer:Ut,toXYZ:tf,fromXYZ:nf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Hn}}}),n}var wt=z0();function $i(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Sr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var hr,Vo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{hr===void 0&&(hr=fa("canvas")),hr.width=e.width,hr.height=e.height;let s=hr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=hr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=fa("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=$i(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor($i(t[i]/255)*255):t[i]=$i(t[i]);return{data:t,width:e.width,height:e.height}}else return it("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},H0=0,Ar=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:H0++}),this.uuid=Or(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Nc(s[a].image)):r.push(Nc(s[a]))}else r=Nc(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Nc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Vo.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(it("Texture: Unable to serialize Texture."),{})}var V0=0,Uc=new ie,In=class n extends Ci{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Ai,s=Ai,r=mt,a=pn,o=on,c=qn,l=n.DEFAULT_ANISOTROPY,f=ri){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:V0++}),this.uuid=Or(),this.name="",this.source=new Ar(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new tt(0,0),this.repeat=new tt(1,1),this.center=new tt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new lt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Uc).x}get height(){return this.source.getSize(Uc).y}get depth(){return this.source.getSize(Uc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){it(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){it(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==yh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Bo:e.x=e.x-Math.floor(e.x);break;case Ai:e.x=e.x<0?0:1;break;case zo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Bo:e.y=e.y-Math.floor(e.y);break;case Ai:e.y=e.y<0?0:1;break;case zo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};In.DEFAULT_IMAGE=null;In.DEFAULT_MAPPING=yh;In.DEFAULT_ANISOTROPY=1;var Oh=class Oh{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,l=c[0],f=c[4],m=c[8],u=c[1],d=c[5],v=c[9],I=c[2],g=c[6],h=c[10];if(Math.abs(f-u)<.01&&Math.abs(m-I)<.01&&Math.abs(v-g)<.01){if(Math.abs(f+u)<.1&&Math.abs(m+I)<.1&&Math.abs(v+g)<.1&&Math.abs(l+d+h-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let C=(l+1)/2,E=(d+1)/2,T=(h+1)/2,R=(f+u)/4,L=(m+I)/4,M=(v+g)/4;return C>E&&C>T?C<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(C),s=R/i,r=L/i):E>T?E<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),i=R/s,r=M/s):T<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),i=L/r,s=M/r),this.set(i,s,r,t),this}let b=Math.sqrt((g-v)*(g-v)+(m-I)*(m-I)+(u-f)*(u-f));return Math.abs(b)<.001&&(b=1),this.x=(g-v)/b,this.y=(m-I)/b,this.z=(u-f)/b,this.w=Math.acos((l+d+h-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=xt(this.x,e.x,t.x),this.y=xt(this.y,e.y,t.y),this.z=xt(this.z,e.z,t.z),this.w=xt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=xt(this.x,e,t),this.y=xt(this.y,e,t),this.z=xt(this.z,e,t),this.w=xt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(xt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Oh.prototype.isVector4=!0;var vt=Oh,Go=class extends Ci{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:mt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new vt(0,0,e,t),this.scissorTest=!1,this.viewport=new vt(0,0,e,t),this.textures=[];let s={width:e,height:t,depth:i.depth},r=new In(s),a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:mt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ar(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},At=class extends Go{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},da=class extends In{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=fn,this.minFilter=fn,this.wrapR=Ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Wo=class extends In{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=fn,this.minFilter=fn,this.wrapR=Ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var ol=class ol{constructor(e,t,i,s,r,a,o,c,l,f,m,u,d,v,I,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l,f,m,u,d,v,I,g)}set(e,t,i,s,r,a,o,c,l,f,m,u,d,v,I,g){let h=this.elements;return h[0]=e,h[4]=t,h[8]=i,h[12]=s,h[1]=r,h[5]=a,h[9]=o,h[13]=c,h[2]=l,h[6]=f,h[10]=m,h[14]=u,h[3]=d,h[7]=v,h[11]=I,h[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ol().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/ur.setFromMatrixColumn(e,0).length(),r=1/ur.setFromMatrixColumn(e,1).length(),a=1/ur.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),l=Math.sin(s),f=Math.cos(r),m=Math.sin(r);if(e.order==="XYZ"){let u=a*f,d=a*m,v=o*f,I=o*m;t[0]=c*f,t[4]=-c*m,t[8]=l,t[1]=d+v*l,t[5]=u-I*l,t[9]=-o*c,t[2]=I-u*l,t[6]=v+d*l,t[10]=a*c}else if(e.order==="YXZ"){let u=c*f,d=c*m,v=l*f,I=l*m;t[0]=u+I*o,t[4]=v*o-d,t[8]=a*l,t[1]=a*m,t[5]=a*f,t[9]=-o,t[2]=d*o-v,t[6]=I+u*o,t[10]=a*c}else if(e.order==="ZXY"){let u=c*f,d=c*m,v=l*f,I=l*m;t[0]=u-I*o,t[4]=-a*m,t[8]=v+d*o,t[1]=d+v*o,t[5]=a*f,t[9]=I-u*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let u=a*f,d=a*m,v=o*f,I=o*m;t[0]=c*f,t[4]=v*l-d,t[8]=u*l+I,t[1]=c*m,t[5]=I*l+u,t[9]=d*l-v,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let u=a*c,d=a*l,v=o*c,I=o*l;t[0]=c*f,t[4]=I-u*m,t[8]=v*m+d,t[1]=m,t[5]=a*f,t[9]=-o*f,t[2]=-l*f,t[6]=d*m+v,t[10]=u-I*m}else if(e.order==="XZY"){let u=a*c,d=a*l,v=o*c,I=o*l;t[0]=c*f,t[4]=-m,t[8]=l*f,t[1]=u*m+I,t[5]=a*f,t[9]=d*m-v,t[2]=v*m-d,t[6]=o*f,t[10]=I*m+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(G0,e,W0)}lookAt(e,t,i){let s=this.elements;return Bn.subVectors(e,t),Bn.lengthSq()===0&&(Bn.z=1),Bn.normalize(),os.crossVectors(i,Bn),os.lengthSq()===0&&(Math.abs(i.z)===1?Bn.x+=1e-4:Bn.z+=1e-4,Bn.normalize(),os.crossVectors(i,Bn)),os.normalize(),ho.crossVectors(Bn,os),s[0]=os.x,s[4]=ho.x,s[8]=Bn.x,s[1]=os.y,s[5]=ho.y,s[9]=Bn.y,s[2]=os.z,s[6]=ho.z,s[10]=Bn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],f=i[1],m=i[5],u=i[9],d=i[13],v=i[2],I=i[6],g=i[10],h=i[14],b=i[3],C=i[7],E=i[11],T=i[15],R=s[0],L=s[4],M=s[8],A=s[12],_=s[1],y=s[5],x=s[9],S=s[13],p=s[2],w=s[6],P=s[10],D=s[14],F=s[3],N=s[7],k=s[11],B=s[15];return r[0]=a*R+o*_+c*p+l*F,r[4]=a*L+o*y+c*w+l*N,r[8]=a*M+o*x+c*P+l*k,r[12]=a*A+o*S+c*D+l*B,r[1]=f*R+m*_+u*p+d*F,r[5]=f*L+m*y+u*w+d*N,r[9]=f*M+m*x+u*P+d*k,r[13]=f*A+m*S+u*D+d*B,r[2]=v*R+I*_+g*p+h*F,r[6]=v*L+I*y+g*w+h*N,r[10]=v*M+I*x+g*P+h*k,r[14]=v*A+I*S+g*D+h*B,r[3]=b*R+C*_+E*p+T*F,r[7]=b*L+C*y+E*w+T*N,r[11]=b*M+C*x+E*P+T*k,r[15]=b*A+C*S+E*D+T*B,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],f=e[2],m=e[6],u=e[10],d=e[14],v=e[3],I=e[7],g=e[11],h=e[15],b=c*d-l*u,C=o*d-l*m,E=o*u-c*m,T=a*d-l*f,R=a*u-c*f,L=a*m-o*f;return t*(I*b-g*C+h*E)-i*(v*b-g*T+h*R)+s*(v*C-I*T+h*L)-r*(v*E-I*R+g*L)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],f=e[10];return t*(a*f-o*l)-i*(r*f-o*c)+s*(r*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],f=e[8],m=e[9],u=e[10],d=e[11],v=e[12],I=e[13],g=e[14],h=e[15],b=t*o-i*a,C=t*c-s*a,E=t*l-r*a,T=i*c-s*o,R=i*l-r*o,L=s*l-r*c,M=f*I-m*v,A=f*g-u*v,_=f*h-d*v,y=m*g-u*I,x=m*h-d*I,S=u*h-d*g,p=b*S-C*x+E*y+T*_-R*A+L*M;if(p===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/p;return e[0]=(o*S-c*x+l*y)*w,e[1]=(s*x-i*S-r*y)*w,e[2]=(I*L-g*R+h*T)*w,e[3]=(u*R-m*L-d*T)*w,e[4]=(c*_-a*S-l*A)*w,e[5]=(t*S-s*_+r*A)*w,e[6]=(g*E-v*L-h*C)*w,e[7]=(f*L-u*E+d*C)*w,e[8]=(a*x-o*_+l*M)*w,e[9]=(i*_-t*x-r*M)*w,e[10]=(v*R-I*E+h*b)*w,e[11]=(m*E-f*R-d*b)*w,e[12]=(o*A-a*y-c*M)*w,e[13]=(t*y-i*A+s*M)*w,e[14]=(I*C-v*T-g*b)*w,e[15]=(f*T-m*C+u*b)*w,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,c=e.z,l=r*a,f=r*o;return this.set(l*a+i,l*o-s*c,l*c+s*o,0,l*o+s*c,f*o+i,f*c-s*a,0,l*c-s*o,f*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,f=a+a,m=o+o,u=r*l,d=r*f,v=r*m,I=a*f,g=a*m,h=o*m,b=c*l,C=c*f,E=c*m,T=i.x,R=i.y,L=i.z;return s[0]=(1-(I+h))*T,s[1]=(d+E)*T,s[2]=(v-C)*T,s[3]=0,s[4]=(d-E)*R,s[5]=(1-(u+h))*R,s[6]=(g+b)*R,s[7]=0,s[8]=(v+C)*L,s[9]=(g-b)*L,s[10]=(1-(u+I))*L,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=ur.set(s[0],s[1],s[2]).length(),o=ur.set(s[4],s[5],s[6]).length(),c=ur.set(s[8],s[9],s[10]).length();r<0&&(a=-a),pi.copy(this);let l=1/a,f=1/o,m=1/c;return pi.elements[0]*=l,pi.elements[1]*=l,pi.elements[2]*=l,pi.elements[4]*=f,pi.elements[5]*=f,pi.elements[6]*=f,pi.elements[8]*=m,pi.elements[9]*=m,pi.elements[10]*=m,t.setFromRotationMatrix(pi),i.x=a,i.y=o,i.z=c,this}makePerspective(e,t,i,s,r,a,o=vi,c=!1){let l=this.elements,f=2*r/(t-e),m=2*r/(i-s),u=(t+e)/(t-e),d=(i+s)/(i-s),v,I;if(c)v=r/(a-r),I=a*r/(a-r);else if(o===vi)v=-(a+r)/(a-r),I=-2*a*r/(a-r);else if(o===ua)v=-a/(a-r),I=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=f,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=m,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=v,l[14]=I,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=vi,c=!1){let l=this.elements,f=2/(t-e),m=2/(i-s),u=-(t+e)/(t-e),d=-(i+s)/(i-s),v,I;if(c)v=1/(a-r),I=a/(a-r);else if(o===vi)v=-2/(a-r),I=-(a+r)/(a-r);else if(o===ua)v=-1/(a-r),I=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=f,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=m,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=v,l[14]=I,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};ol.prototype.isMatrix4=!0;var Jt=ol,ur=new ie,pi=new Jt,G0=new ie(0,0,0),W0=new ie(1,1,1),os=new ie,ho=new ie,Bn=new ie,sf=new Jt,rf=new Vn,Ii=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],f=s[9],m=s[2],u=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(xt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-xt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-m,r),this._z=0);break;case"ZXY":this._x=Math.asin(xt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-m,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-xt(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(xt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,l),this._y=Math.atan2(-m,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-xt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-f,d),this._y=0);break;default:it("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return sf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(sf,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return rf.setFromEuler(this),this.setFromQuaternion(rf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ii.DEFAULT_ORDER="XYZ";var pa=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},q0=0,af=new ie,fr=new Vn,Hi=new Jt,uo=new ie,na=new ie,X0=new ie,$0=new Vn,of=new ie(1,0,0),lf=new ie(0,1,0),cf=new ie(0,0,1),hf={type:"added"},Y0={type:"removed"},dr={type:"childadded",child:null},kc={type:"childremoved",child:null},ti=class n extends Ci{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:q0++}),this.uuid=Or(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new ie,t=new Ii,i=new Vn,s=new ie(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Jt},normalMatrix:{value:new lt}}),this.matrix=new Jt,this.matrixWorld=new Jt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new pa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return fr.setFromAxisAngle(e,t),this.quaternion.multiply(fr),this}rotateOnWorldAxis(e,t){return fr.setFromAxisAngle(e,t),this.quaternion.premultiply(fr),this}rotateX(e){return this.rotateOnAxis(of,e)}rotateY(e){return this.rotateOnAxis(lf,e)}rotateZ(e){return this.rotateOnAxis(cf,e)}translateOnAxis(e,t){return af.copy(e).applyQuaternion(this.quaternion),this.position.add(af.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(of,e)}translateY(e){return this.translateOnAxis(lf,e)}translateZ(e){return this.translateOnAxis(cf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Hi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?uo.copy(e):uo.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),na.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Hi.lookAt(na,uo,this.up):Hi.lookAt(uo,na,this.up),this.quaternion.setFromRotationMatrix(Hi),s&&(Hi.extractRotation(s.matrixWorld),fr.setFromRotationMatrix(Hi),this.quaternion.premultiply(fr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(st("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(hf),dr.child=e,this.dispatchEvent(dr),dr.child=null):st("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Y0),kc.child=e,this.dispatchEvent(kc),kc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Hi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Hi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Hi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(hf),dr.child=e,this.dispatchEvent(dr),dr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(na,e,X0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(na,$0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,f=c.length;l<f;l++){let m=c[l];r(e.shapes,m)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),f=a(e.images),m=a(e.shapes),u=a(e.skeletons),d=a(e.animations),v=a(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),f.length>0&&(i.images=f),m.length>0&&(i.shapes=m),u.length>0&&(i.skeletons=u),d.length>0&&(i.animations=d),v.length>0&&(i.nodes=v)}return i.object=s,i;function a(o){let c=[];for(let l in o){let f=o[l];delete f.metadata,c.push(f)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};ti.DEFAULT_UP=new ie(0,1,0);ti.DEFAULT_MATRIX_AUTO_UPDATE=!0;ti.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ws=class extends ti{constructor(){super(),this.isGroup=!0,this.type="Group"}},Z0={type:"move"},Rr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ws,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ws,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ie,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ie),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ws,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ie,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ie,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let I of e.hand.values()){let g=t.getJointPose(I,i),h=this._getHandJoint(l,I);g!==null&&(h.matrix.fromArray(g.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=g.radius),h.visible=g!==null}let f=l.joints["index-finger-tip"],m=l.joints["thumb-tip"],u=f.position.distanceTo(m.position),d=.02,v=.005;l.inputState.pinching&&u>d+v?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=d-v&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Z0)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Ws;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},ed={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ls={h:0,s:0,l:0},fo={h:0,s:0,l:0};function Oc(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var gt=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Hn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,wt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=wt.workingColorSpace){return this.r=e,this.g=t,this.b=i,wt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=wt.workingColorSpace){if(e=Ch(e,1),t=xt(t,0,1),i=xt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Oc(a,r,e+1/3),this.g=Oc(a,r,e),this.b=Oc(a,r,e-1/3)}return wt.colorSpaceToWorking(this,s),this}setStyle(e,t=Hn){function i(r){r!==void 0&&parseFloat(r)<1&&it("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:it("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);it("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Hn){let i=ed[e.toLowerCase()];return i!==void 0?this.setHex(i,t):it("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=$i(e.r),this.g=$i(e.g),this.b=$i(e.b),this}copyLinearToSRGB(e){return this.r=Sr(e.r),this.g=Sr(e.g),this.b=Sr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Hn){return wt.workingToColorSpace(wn.copy(this),e),Math.round(xt(wn.r*255,0,255))*65536+Math.round(xt(wn.g*255,0,255))*256+Math.round(xt(wn.b*255,0,255))}getHexString(e=Hn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=wt.workingColorSpace){wt.workingToColorSpace(wn.copy(this),t);let i=wn.r,s=wn.g,r=wn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),c,l,f=(o+a)/2;if(o===a)c=0,l=0;else{let m=a-o;switch(l=f<=.5?m/(a+o):m/(2-a-o),a){case i:c=(s-r)/m+(s<r?6:0);break;case s:c=(r-i)/m+2;break;case r:c=(i-s)/m+4;break}c/=6}return e.h=c,e.s=l,e.l=f,e}getRGB(e,t=wt.workingColorSpace){return wt.workingToColorSpace(wn.copy(this),t),e.r=wn.r,e.g=wn.g,e.b=wn.b,e}getStyle(e=Hn){wt.workingToColorSpace(wn.copy(this),e);let t=wn.r,i=wn.g,s=wn.b;return e!==Hn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(ls),this.setHSL(ls.h+e,ls.s+t,ls.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ls),e.getHSL(fo);let i=oa(ls.h,fo.h,t),s=oa(ls.s,fo.s,t),r=oa(ls.l,fo.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},wn=new gt;gt.NAMES=ed;var Wt=class extends ti{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ii,this.environmentIntensity=1,this.environmentRotation=new Ii,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},mi=new ie,Vi=new ie,Bc=new ie,Gi=new ie,pr=new ie,mr=new ie,uf=new ie,zc=new ie,Hc=new ie,Vc=new ie,Gc=new vt,Wc=new vt,qc=new vt,fs=class n{constructor(e=new ie,t=new ie,i=new ie){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),mi.subVectors(e,t),s.cross(mi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){mi.subVectors(s,t),Vi.subVectors(i,t),Bc.subVectors(e,t);let a=mi.dot(mi),o=mi.dot(Vi),c=mi.dot(Bc),l=Vi.dot(Vi),f=Vi.dot(Bc),m=a*l-o*o;if(m===0)return r.set(0,0,0),null;let u=1/m,d=(l*c-o*f)*u,v=(a*f-o*c)*u;return r.set(1-d-v,v,d)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Gi)===null?!1:Gi.x>=0&&Gi.y>=0&&Gi.x+Gi.y<=1}static getInterpolation(e,t,i,s,r,a,o,c){return this.getBarycoord(e,t,i,s,Gi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Gi.x),c.addScaledVector(a,Gi.y),c.addScaledVector(o,Gi.z),c)}static getInterpolatedAttribute(e,t,i,s,r,a){return Gc.setScalar(0),Wc.setScalar(0),qc.setScalar(0),Gc.fromBufferAttribute(e,t),Wc.fromBufferAttribute(e,i),qc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Gc,r.x),a.addScaledVector(Wc,r.y),a.addScaledVector(qc,r.z),a}static isFrontFacing(e,t,i,s){return mi.subVectors(i,t),Vi.subVectors(e,t),mi.cross(Vi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return mi.subVectors(this.c,this.b),Vi.subVectors(this.a,this.b),mi.cross(Vi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;pr.subVectors(s,i),mr.subVectors(r,i),zc.subVectors(e,i);let c=pr.dot(zc),l=mr.dot(zc);if(c<=0&&l<=0)return t.copy(i);Hc.subVectors(e,s);let f=pr.dot(Hc),m=mr.dot(Hc);if(f>=0&&m<=f)return t.copy(s);let u=c*m-f*l;if(u<=0&&c>=0&&f<=0)return a=c/(c-f),t.copy(i).addScaledVector(pr,a);Vc.subVectors(e,r);let d=pr.dot(Vc),v=mr.dot(Vc);if(v>=0&&d<=v)return t.copy(r);let I=d*l-c*v;if(I<=0&&l>=0&&v<=0)return o=l/(l-v),t.copy(i).addScaledVector(mr,o);let g=f*v-d*m;if(g<=0&&m-f>=0&&d-v>=0)return uf.subVectors(r,s),o=(m-f)/(m-f+(d-v)),t.copy(s).addScaledVector(uf,o);let h=1/(g+I+u);return a=I*h,o=u*h,t.copy(i).addScaledVector(pr,a).addScaledVector(mr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ds=class{constructor(e=new ie(1/0,1/0,1/0),t=new ie(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(gi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(gi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=gi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,gi):gi.fromBufferAttribute(r,a),gi.applyMatrix4(e.matrixWorld),this.expandByPoint(gi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),po.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),po.copy(i.boundingBox)),po.applyMatrix4(e.matrixWorld),this.union(po)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,gi),gi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ia),mo.subVectors(this.max,ia),gr.subVectors(e.a,ia),xr.subVectors(e.b,ia),vr.subVectors(e.c,ia),cs.subVectors(xr,gr),hs.subVectors(vr,xr),zs.subVectors(gr,vr);let t=[0,-cs.z,cs.y,0,-hs.z,hs.y,0,-zs.z,zs.y,cs.z,0,-cs.x,hs.z,0,-hs.x,zs.z,0,-zs.x,-cs.y,cs.x,0,-hs.y,hs.x,0,-zs.y,zs.x,0];return!Xc(t,gr,xr,vr,mo)||(t=[1,0,0,0,1,0,0,0,1],!Xc(t,gr,xr,vr,mo))?!1:(go.crossVectors(cs,hs),t=[go.x,go.y,go.z],Xc(t,gr,xr,vr,mo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,gi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(gi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Wi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Wi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Wi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Wi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Wi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Wi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Wi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Wi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Wi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Wi=[new ie,new ie,new ie,new ie,new ie,new ie,new ie,new ie],gi=new ie,po=new ds,gr=new ie,xr=new ie,vr=new ie,cs=new ie,hs=new ie,zs=new ie,ia=new ie,mo=new ie,go=new ie,Hs=new ie;function Xc(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Hs.fromArray(n,r);let o=s.x*Math.abs(Hs.x)+s.y*Math.abs(Hs.y)+s.z*Math.abs(Hs.z),c=e.dot(Hs),l=t.dot(Hs),f=i.dot(Hs);if(Math.max(-Math.max(c,l,f),Math.min(c,l,f))>o)return!1}return!0}var Xi=J0();function J0(){let n=new ArrayBuffer(4),e=new Float32Array(n),t=new Uint32Array(n),i=new Uint32Array(512),s=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(i[c]=0,i[c|256]=32768,s[c]=24,s[c|256]=24):l<-14?(i[c]=1024>>-l-14,i[c|256]=1024>>-l-14|32768,s[c]=-l-1,s[c|256]=-l-1):l<=15?(i[c]=l+15<<10,i[c|256]=l+15<<10|32768,s[c]=13,s[c|256]=13):l<128?(i[c]=31744,i[c|256]=64512,s[c]=24,s[c|256]=24):(i[c]=31744,i[c|256]=64512,s[c]=13,s[c|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,f=0;for(;(l&8388608)===0;)l<<=1,f-=8388608;l&=-8388609,f+=947912704,r[c]=l|f}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)a[c]=c<<23;a[31]=1199570944,a[32]=2147483648;for(let c=33;c<63;++c)a[c]=2147483648+(c-32<<23);a[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(o[c]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function K0(n){Math.abs(n)>65504&&it("DataUtils.toHalfFloat(): Value out of range."),n=xt(n,-65504,65504),Xi.floatView[0]=n;let e=Xi.uint32View[0],t=e>>23&511;return Xi.baseTable[t]+((e&8388607)>>Xi.shiftTable[t])}function j0(n){let e=n>>10;return Xi.uint32View[0]=Xi.mantissaTable[Xi.offsetTable[e]+(n&1023)]+Xi.exponentTable[e],Xi.floatView[0]}var ni=class{static toHalfFloat(e){return K0(e)}static fromHalfFloat(e){return j0(e)}},nn=new ie,xo=new tt,Q0=0,xn=class extends Ci{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Q0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Zf,this.updateRanges=[],this.gpuType=Nn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)xo.fromBufferAttribute(this,t),xo.applyMatrix3(e),this.setXY(t,xo.x,xo.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)nn.fromBufferAttribute(this,t),nn.applyMatrix3(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)nn.fromBufferAttribute(this,t),nn.applyMatrix4(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)nn.fromBufferAttribute(this,t),nn.applyNormalMatrix(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)nn.fromBufferAttribute(this,t),nn.transformDirection(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=br(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Cn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=br(t,this.array)),t}setX(e,t){return this.normalized&&(t=Cn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=br(t,this.array)),t}setY(e,t){return this.normalized&&(t=Cn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=br(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Cn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=br(t,this.array)),t}setW(e,t){return this.normalized&&(t=Cn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Cn(t,this.array),i=Cn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=Cn(t,this.array),i=Cn(i,this.array),s=Cn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=Cn(t,this.array),i=Cn(i,this.array),s=Cn(s,this.array),r=Cn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}};var ma=class extends xn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var ga=class extends xn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var sn=class extends xn{constructor(e,t,i){super(new Float32Array(e),t,i)}},em=new ds,sa=new ie,$c=new ie,Cr=class{constructor(e=new ie,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):em.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;sa.subVectors(e,this.center);let t=sa.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(sa,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):($c.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(sa.copy(e.center).add($c)),this.expandByPoint(sa.copy(e.center).sub($c))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},tm=0,ei=new Jt,Yc=new ti,yr=new ie,zn=new ds,ra=new ds,un=new ie,vn=class n extends Ci{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:tm++}),this.uuid=Or(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(w0(e)?ga:ma)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new lt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ei.makeRotationFromQuaternion(e),this.applyMatrix4(ei),this}rotateX(e){return ei.makeRotationX(e),this.applyMatrix4(ei),this}rotateY(e){return ei.makeRotationY(e),this.applyMatrix4(ei),this}rotateZ(e){return ei.makeRotationZ(e),this.applyMatrix4(ei),this}translate(e,t,i){return ei.makeTranslation(e,t,i),this.applyMatrix4(ei),this}scale(e,t,i){return ei.makeScale(e,t,i),this.applyMatrix4(ei),this}lookAt(e){return Yc.lookAt(e),Yc.updateMatrix(),this.applyMatrix4(Yc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(yr).negate(),this.translate(yr.x,yr.y,yr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new sn(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&it("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ds);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){st("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ie(-1/0,-1/0,-1/0),new ie(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];zn.setFromBufferAttribute(r),this.morphTargetsRelative?(un.addVectors(this.boundingBox.min,zn.min),this.boundingBox.expandByPoint(un),un.addVectors(this.boundingBox.max,zn.max),this.boundingBox.expandByPoint(un)):(this.boundingBox.expandByPoint(zn.min),this.boundingBox.expandByPoint(zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&st('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Cr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){st("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ie,1/0);return}if(e){let i=this.boundingSphere.center;if(zn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];ra.setFromBufferAttribute(o),this.morphTargetsRelative?(un.addVectors(zn.min,ra.min),zn.expandByPoint(un),un.addVectors(zn.max,ra.max),zn.expandByPoint(un)):(zn.expandByPoint(ra.min),zn.expandByPoint(ra.max))}zn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)un.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(un));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,f=o.count;l<f;l++)un.fromBufferAttribute(o,l),c&&(yr.fromBufferAttribute(e,l),un.add(yr)),s=Math.max(s,i.distanceToSquared(un))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&st('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){st("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new xn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],c=[];for(let M=0;M<i.count;M++)o[M]=new ie,c[M]=new ie;let l=new ie,f=new ie,m=new ie,u=new tt,d=new tt,v=new tt,I=new ie,g=new ie;function h(M,A,_){l.fromBufferAttribute(i,M),f.fromBufferAttribute(i,A),m.fromBufferAttribute(i,_),u.fromBufferAttribute(r,M),d.fromBufferAttribute(r,A),v.fromBufferAttribute(r,_),f.sub(l),m.sub(l),d.sub(u),v.sub(u);let y=1/(d.x*v.y-v.x*d.y);isFinite(y)&&(I.copy(f).multiplyScalar(v.y).addScaledVector(m,-d.y).multiplyScalar(y),g.copy(m).multiplyScalar(d.x).addScaledVector(f,-v.x).multiplyScalar(y),o[M].add(I),o[A].add(I),o[_].add(I),c[M].add(g),c[A].add(g),c[_].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let M=0,A=b.length;M<A;++M){let _=b[M],y=_.start,x=_.count;for(let S=y,p=y+x;S<p;S+=3)h(e.getX(S+0),e.getX(S+1),e.getX(S+2))}let C=new ie,E=new ie,T=new ie,R=new ie;function L(M){T.fromBufferAttribute(s,M),R.copy(T);let A=o[M];C.copy(A),C.sub(T.multiplyScalar(T.dot(A))).normalize(),E.crossVectors(R,A);let y=E.dot(c[M])<0?-1:1;a.setXYZW(M,C.x,C.y,C.z,y)}for(let M=0,A=b.length;M<A;++M){let _=b[M],y=_.start,x=_.count;for(let S=y,p=y+x;S<p;S+=3)L(e.getX(S+0)),L(e.getX(S+1)),L(e.getX(S+2))}this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new xn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,d=i.count;u<d;u++)i.setXYZ(u,0,0,0);let s=new ie,r=new ie,a=new ie,o=new ie,c=new ie,l=new ie,f=new ie,m=new ie;if(e)for(let u=0,d=e.count;u<d;u+=3){let v=e.getX(u+0),I=e.getX(u+1),g=e.getX(u+2);s.fromBufferAttribute(t,v),r.fromBufferAttribute(t,I),a.fromBufferAttribute(t,g),f.subVectors(a,r),m.subVectors(s,r),f.cross(m),o.fromBufferAttribute(i,v),c.fromBufferAttribute(i,I),l.fromBufferAttribute(i,g),o.add(f),c.add(f),l.add(f),i.setXYZ(v,o.x,o.y,o.z),i.setXYZ(I,c.x,c.y,c.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let u=0,d=t.count;u<d;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),f.subVectors(a,r),m.subVectors(s,r),f.cross(m),i.setXYZ(u+0,f.x,f.y,f.z),i.setXYZ(u+1,f.x,f.y,f.z),i.setXYZ(u+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)un.fromBufferAttribute(e,t),un.normalize(),e.setXYZ(t,un.x,un.y,un.z)}toNonIndexed(){function e(o,c){let l=o.array,f=o.itemSize,m=o.normalized,u=new l.constructor(c.length*f),d=0,v=0;for(let I=0,g=c.length;I<g;I++){o.isInterleavedBufferAttribute?d=c[I]*o.data.stride+o.offset:d=c[I]*f;for(let h=0;h<f;h++)u[v++]=l[d++]}return new xn(u,f,m)}if(this.index===null)return it("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,i);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let f=0,m=l.length;f<m;f++){let u=l[f],d=e(u,i);c.push(d)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],f=[];for(let m=0,u=l.length;m<u;m++){let d=l[m];f.push(d.toJSON(e.data))}f.length>0&&(s[c]=f,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let l in s){let f=s[l];this.setAttribute(l,f.clone(t))}let r=e.morphAttributes;for(let l in r){let f=[],m=r[l];for(let u=0,d=m.length;u<d;u++)f.push(m[u].clone(t));this.morphAttributes[l]=f}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,f=a.length;l<f;l++){let m=a[l];this.addGroup(m.start,m.count,m.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Zc=new ie,nm=new ie,im=new lt,xi=class{constructor(e=new ie(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Zc.subVectors(i,t).cross(nm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(Zc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||im.getNormalMatrix(e),s=this.coplanarPoint(Zc).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},sm=0,$s=class extends Ci{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:sm++}),this.uuid=Or(),this.name="",this.type="Material",this.blending=Nr,this.side=xs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ch,this.blendDst=hh,this.blendEquation=yi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new gt(0,0,0),this.blendAlpha=0,this.depthFunc=Er,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Vf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Po,this.stencilZFail=Po,this.stencilZPass=Po,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){it(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){it(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new gt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new xi().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new tt().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new tt().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var qi=new ie,Jc=new ie,vo=new ie,yo=new ie,qo=class{constructor(e=new ie,t=new ie(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,qi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=qi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(qi.copy(this.origin).addScaledVector(this.direction,t),qi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Jc.copy(e).add(t).multiplyScalar(.5),vo.copy(t).sub(e).normalize(),yo.copy(this.origin).sub(Jc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(vo),o=yo.dot(this.direction),c=-yo.dot(vo),l=yo.lengthSq(),f=Math.abs(1-a*a),m,u,d,v;if(f>0)if(m=a*c-o,u=a*o-c,v=r*f,m>=0)if(u>=-v)if(u<=v){let I=1/f;m*=I,u*=I,d=m*(m+a*u+2*o)+u*(a*m+u+2*c)+l}else u=r,m=Math.max(0,-(a*u+o)),d=-m*m+u*(u+2*c)+l;else u=-r,m=Math.max(0,-(a*u+o)),d=-m*m+u*(u+2*c)+l;else u<=-v?(m=Math.max(0,-(-a*r+o)),u=m>0?-r:Math.min(Math.max(-r,-c),r),d=-m*m+u*(u+2*c)+l):u<=v?(m=0,u=Math.min(Math.max(-r,-c),r),d=u*(u+2*c)+l):(m=Math.max(0,-(a*r+o)),u=m>0?r:Math.min(Math.max(-r,-c),r),d=-m*m+u*(u+2*c)+l);else u=a>0?-r:r,m=Math.max(0,-(a*u+o)),d=-m*m+u*(u+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,m),s&&s.copy(Jc).addScaledVector(vo,u),d}intersectSphere(e,t){if(e.radius<0)return null;qi.subVectors(e.center,this.origin);let i=qi.dot(this.direction),s=qi.dot(qi)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,c,l=1/this.direction.x,f=1/this.direction.y,m=1/this.direction.z,u=this.origin;return l>=0?(i=(e.min.x-u.x)*l,s=(e.max.x-u.x)*l):(i=(e.max.x-u.x)*l,s=(e.min.x-u.x)*l),f>=0?(r=(e.min.y-u.y)*f,a=(e.max.y-u.y)*f):(r=(e.max.y-u.y)*f,a=(e.min.y-u.y)*f),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),m>=0?(o=(e.min.z-u.z)*m,c=(e.max.z-u.z)*m):(o=(e.max.z-u.z)*m,c=(e.min.z-u.z)*m),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,qi)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,f=o.z,m=e.x-a.x,u=e.y-a.y,d=e.z-a.z,v=t.x-a.x,I=t.y-a.y,g=t.z-a.z,h=i.x-a.x,b=i.y-a.y,C=i.z-a.z,E=Math.abs(c),T=Math.abs(l),R=Math.abs(f),L,M,A,_,y,x,S,p,w,P,D,F;if(E>=T&&E>=R?(A=c,x=m,w=v,F=h,c>=0?(L=l,M=f,_=u,y=d,S=I,p=g,P=b,D=C):(L=f,M=l,_=d,y=u,S=g,p=I,P=C,D=b)):T>=R?(A=l,x=u,w=I,F=b,l>=0?(L=f,M=c,_=d,y=m,S=g,p=v,P=C,D=h):(L=c,M=f,_=m,y=d,S=v,p=g,P=h,D=C)):(A=f,x=d,w=g,F=C,f>=0?(L=c,M=l,_=m,y=u,S=v,p=I,P=h,D=b):(L=l,M=c,_=u,y=m,S=I,p=v,P=b,D=h)),A===0)return null;let N=L/A,k=M/A,B=1/A,q=_-N*x,V=y-k*x,G=S-N*w,Z=p-k*w,X=P-N*F,O=D-k*F,W=X*Z-O*G,Y=q*O-V*X,se=G*V-Z*q;if(s){if(W<0||Y<0||se<0)return null}else if((W<0||Y<0||se<0)&&(W>0||Y>0||se>0))return null;let re=W+Y+se;if(re===0)return null;let fe=B*(W*x+Y*w+se*F);return(re>0?fe<0:fe>0)?null:this.at(fe/re,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},xa=class extends $s{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ii,this.combine=uh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ff=new Jt,Vs=new qo,_o=new Cr,df=new ie,Mo=new ie,wo=new ie,bo=new ie,Kc=new ie,So=new ie,pf=new ie,Eo=new ie,ft=class extends ti{constructor(e=new vn,t=new xa){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){So.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let f=o[c],m=r[c];f!==0&&(Kc.fromBufferAttribute(m,e),a?So.addScaledVector(Kc,f):So.addScaledVector(Kc.sub(t),f))}t.add(So)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),_o.copy(i.boundingSphere),_o.applyMatrix4(r),Vs.copy(e.ray).recast(e.near),!(_o.containsPoint(Vs.origin)===!1&&(Vs.intersectSphere(_o,df)===null||Vs.origin.distanceToSquared(df)>(e.far-e.near)**2))&&(ff.copy(r).invert(),Vs.copy(e.ray).applyMatrix4(ff),!(i.boundingBox!==null&&Vs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Vs)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,f=r.attributes.uv1,m=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let v=0,I=u.length;v<I;v++){let g=u[v],h=a[g.materialIndex],b=Math.max(g.start,d.start),C=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let E=b,T=C;E<T;E+=3){let R=o.getX(E),L=o.getX(E+1),M=o.getX(E+2);s=To(this,h,e,i,l,f,m,R,L,M),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let v=Math.max(0,d.start),I=Math.min(o.count,d.start+d.count);for(let g=v,h=I;g<h;g+=3){let b=o.getX(g),C=o.getX(g+1),E=o.getX(g+2);s=To(this,a,e,i,l,f,m,b,C,E),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let v=0,I=u.length;v<I;v++){let g=u[v],h=a[g.materialIndex],b=Math.max(g.start,d.start),C=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let E=b,T=C;E<T;E+=3){let R=E,L=E+1,M=E+2;s=To(this,h,e,i,l,f,m,R,L,M),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let v=Math.max(0,d.start),I=Math.min(c.count,d.start+d.count);for(let g=v,h=I;g<h;g+=3){let b=g,C=g+1,E=g+2;s=To(this,a,e,i,l,f,m,b,C,E),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function rm(n,e,t,i,s,r,a,o){let c;if(e.side===Pn?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,e.side===xs,o),c===null)return null;Eo.copy(o),Eo.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(Eo);return l<t.near||l>t.far?null:{distance:l,point:Eo.clone(),object:n}}function To(n,e,t,i,s,r,a,o,c,l){n.getVertexPosition(o,Mo),n.getVertexPosition(c,wo),n.getVertexPosition(l,bo);let f=rm(n,e,t,i,Mo,wo,bo,pf);if(f){let m=new ie;fs.getBarycoord(pf,Mo,wo,bo,m),s&&(f.uv=fs.getInterpolatedAttribute(s,o,c,l,m,new tt)),r&&(f.uv1=fs.getInterpolatedAttribute(r,o,c,l,m,new tt)),a&&(f.normal=fs.getInterpolatedAttribute(a,o,c,l,m,new ie),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));let u={a:o,b:c,c:l,normal:new ie,materialIndex:0};fs.getNormal(Mo,wo,bo,u.normal),f.face=u,f.barycoord=m}return f}var ii=class extends In{constructor(e=null,t=1,i=1,s,r,a,o,c,l=fn,f=fn,m,u){super(null,a,o,c,l,f,s,r,m,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Gs=new Cr,am=new tt(.5,.5),Ao=new ie,va=class{constructor(e=new xi,t=new xi,i=new xi,s=new xi,r=new xi,a=new xi){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=vi,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],f=r[4],m=r[5],u=r[6],d=r[7],v=r[8],I=r[9],g=r[10],h=r[11],b=r[12],C=r[13],E=r[14],T=r[15];if(s[0].setComponents(l-a,d-f,h-v,T-b).normalize(),s[1].setComponents(l+a,d+f,h+v,T+b).normalize(),s[2].setComponents(l+o,d+m,h+I,T+C).normalize(),s[3].setComponents(l-o,d-m,h-I,T-C).normalize(),i)s[4].setComponents(c,u,g,E).normalize(),s[5].setComponents(l-c,d-u,h-g,T-E).normalize();else if(s[4].setComponents(l-c,d-u,h-g,T-E).normalize(),t===vi)s[5].setComponents(l+c,d+u,h+g,T+E).normalize();else if(t===ua)s[5].setComponents(c,u,g,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Gs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Gs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Gs)}intersectsSprite(e){Gs.center.set(0,0,0);let t=am.distanceTo(e.center);return Gs.radius=.7071067811865476+t,Gs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Gs)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Ao.x=s.normal.x>0?e.max.x:e.min.x,Ao.y=s.normal.y>0?e.max.y:e.min.y,Ao.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ao)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ya=class extends In{constructor(e=[],t=ys,i,s,r,a,o,c,l,f){super(e,t,i,s,r,a,o,c,l,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ir=class extends In{constructor(e,t,i,s,r,a,o,c,l){super(e,t,i,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Pi=class extends In{constructor(e,t,i=Xn,s,r,a,o=fn,c=fn,l,f=Ri,m=1){if(f!==Ri&&f!==_s)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:m};super(u,s,r,a,o,c,f,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ar(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Xo=class extends Pi{constructor(e,t=Xn,i=ys,s,r,a=fn,o=fn,c,l=Ri){let f={width:e,height:e,depth:1},m=[f,f,f,f,f,f];super(e,e,t,i,s,r,a,o,c,l),this.image=m,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},_a=class extends In{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Pr=class n extends vn{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],f=[],m=[],u=0,d=0;v("z","y","x",-1,-1,i,t,e,a,r,0),v("z","y","x",1,-1,i,t,-e,a,r,1),v("x","z","y",1,1,e,i,t,s,a,2),v("x","z","y",1,-1,e,i,-t,s,a,3),v("x","y","z",1,-1,e,t,i,s,r,4),v("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new sn(l,3)),this.setAttribute("normal",new sn(f,3)),this.setAttribute("uv",new sn(m,2));function v(I,g,h,b,C,E,T,R,L,M,A){let _=E/L,y=T/M,x=E/2,S=T/2,p=R/2,w=L+1,P=M+1,D=0,F=0,N=new ie;for(let k=0;k<P;k++){let B=k*y-S;for(let q=0;q<w;q++){let V=q*_-x;N[I]=V*b,N[g]=B*C,N[h]=p,l.push(N.x,N.y,N.z),N[I]=0,N[g]=0,N[h]=R>0?1:-1,f.push(N.x,N.y,N.z),m.push(q/L),m.push(1-k/M),D+=1}}for(let k=0;k<M;k++)for(let B=0;B<L;B++){let q=u+B+w*k,V=u+B+w*(k+1),G=u+(B+1)+w*(k+1),Z=u+(B+1)+w*k;c.push(q,V,Z),c.push(V,G,Z),F+=6}o.addGroup(d,F,A),d+=F,u+=D}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var $t=class n extends vn{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),c=Math.floor(s),l=o+1,f=c+1,m=e/o,u=t/c,d=[],v=[],I=[],g=[];for(let h=0;h<f;h++){let b=h*u-a;for(let C=0;C<l;C++){let E=C*m-r;v.push(E,-b,0),I.push(0,0,1),g.push(C/o),g.push(1-h/c)}}for(let h=0;h<c;h++)for(let b=0;b<o;b++){let C=b+l*h,E=b+l*(h+1),T=b+1+l*(h+1),R=b+1+l*h;d.push(C,E,R),d.push(E,T,R)}this.setIndex(d),this.setAttribute("position",new sn(v,3)),this.setAttribute("normal",new sn(I,3)),this.setAttribute("uv",new sn(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var Lr=class n extends vn{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(a+o,Math.PI),l=0,f=[],m=new ie,u=new ie,d=[],v=[],I=[],g=[];for(let h=0;h<=i;h++){let b=[],C=h/i,E=a+C*o,T=e*Math.cos(E),R=Math.sqrt(e*e-T*T),L=0;h===0&&a===0?L=.5/t:h===i&&c===Math.PI&&(L=-.5/t);for(let M=0;M<=t;M++){let A=M/t,_=s+A*r;m.x=-R*Math.cos(_),m.y=T,m.z=R*Math.sin(_),v.push(m.x,m.y,m.z),u.copy(m).normalize(),I.push(u.x,u.y,u.z),g.push(A+L,1-C),b.push(l++)}f.push(b)}for(let h=0;h<i;h++)for(let b=0;b<t;b++){let C=f[h][b+1],E=f[h][b],T=f[h+1][b],R=f[h+1][b+1];(h!==0||a>0)&&d.push(C,E,R),(h!==i-1||c<Math.PI)&&d.push(E,T,R)}this.setIndex(d),this.setAttribute("position",new sn(v,3)),this.setAttribute("normal",new sn(I,3)),this.setAttribute("uv",new sn(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function Zs(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(mf(s))s.isRenderTargetTexture?(it("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(mf(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function bn(n){let e={};for(let t=0;t<n.length;t++){let i=Zs(n[t]);for(let s in i)e[s]=i[s]}return e}function mf(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function om(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Ph(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:wt.workingColorSpace}var td={clone:Zs,merge:bn},lm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,cm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,bt=class extends $s{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=lm,this.fragmentShader=cm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Zs(e.uniforms),this.uniformsGroups=om(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new gt().setHex(s.value);break;case"v2":this.uniforms[i].value=new tt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new ie().fromArray(s.value);break;case"v4":this.uniforms[i].value=new vt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new lt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Jt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},$o=class extends bt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Yo=class extends $s{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=zf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Zo=class extends $s{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function _r(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function jc(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var ps=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Jo=class extends ps{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:eh,endingEnd:eh}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case th:r=e,o=2*t-i;break;case nh:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case th:a=e,c=2*i-t;break;case nh:a=1,c=i+s[1]-s[0];break;default:a=e-1,c=t}let l=(i-t)*.5,f=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-i),this._offsetPrev=r*f,this._offsetNext=a*f}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,f=this._offsetPrev,m=this._offsetNext,u=this._weightPrev,d=this._weightNext,v=(i-t)/(s-t),I=v*v,g=I*v,h=-u*g+2*u*I-u*v,b=(1+u)*g+(-1.5-2*u)*I+(-.5+u)*v+1,C=(-1-d)*g+(1.5+d)*I+.5*v,E=d*g-d*I;for(let T=0;T!==o;++T)r[T]=h*a[f+T]+b*a[l+T]+C*a[c+T]+E*a[m+T];return r}},Ko=class extends ps{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,f=(i-t)/(s-t),m=1-f;for(let u=0;u!==o;++u)r[u]=a[l+u]*m+a[c+u]*f;return r}},jo=class extends ps{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Qo=class extends ps{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,f=this.inTangents,m=this.outTangents;if(!f||!m){let v=(i-t)/(s-t),I=1-v;for(let g=0;g!==o;++g)r[g]=a[l+g]*I+a[c+g]*v;return r}let u=o*2,d=e-1;for(let v=0;v!==o;++v){let I=a[l+v],g=a[c+v],h=d*u+v*2,b=m[h],C=m[h+1],E=e*u+v*2,T=f[E],R=f[E+1],L=um(i,t,b,T,s);r[v]=nd(L,I,C,R,g)}return r}};function nd(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function hm(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function um(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=nd(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let c=hm(r,e,t,i,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var Gn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=_r(t,this.TimeBufferType),this.values=_r(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:_r(e.times,Array),values:_r(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),jc(e.settings)&&(i.settings={inTangents:_r(e.settings.inTangents,Array),outTangents:_r(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new jo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ko(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Jo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Qo(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case la:t=this.InterpolantFactoryMethodDiscrete;break;case Ho:t=this.InterpolantFactoryMethodLinear;break;case Io:t=this.InterpolantFactoryMethodSmooth;break;case Qc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return it("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return la;case this.InterpolantFactoryMethodLinear:return Ho;case this.InterpolantFactoryMethodSmooth:return Io;case this.InterpolantFactoryMethodBezier:return Qc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;jc(this.settings)&&(gf(this.settings.inTangents,e),gf(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(st("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(st("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){st("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){st("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&b0(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){st("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Io,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],f=e[o+1];if(l!==f&&(o!==1||l!==e[0]))if(s)c=!0;else{let m=o*i,u=m-i,d=m+i;for(let v=0;v!==i;++v){let I=t[m+v];if(I!==t[u+v]||I!==t[d+v]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let m=o*i,u=a*i;for(let d=0;d!==i;++d)t[u+d]=t[m+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,c=a*i,l=0;l!==i;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,jc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function gf(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Gn.prototype.ValueTypeName="";Gn.prototype.TimeBufferType=Float32Array;Gn.prototype.ValueBufferType=Float32Array;Gn.prototype.DefaultInterpolation=Ho;var ms=class extends Gn{constructor(e,t,i){super(e,t,i)}};ms.prototype.ValueTypeName="bool";ms.prototype.ValueBufferType=Array;ms.prototype.DefaultInterpolation=la;ms.prototype.InterpolantFactoryMethodLinear=void 0;ms.prototype.InterpolantFactoryMethodSmooth=void 0;var el=class extends Gn{constructor(e,t,i,s){super(e,t,i,s)}};el.prototype.ValueTypeName="color";var tl=class extends Gn{constructor(e,t,i,s){super(e,t,i,s)}};tl.prototype.ValueTypeName="number";var nl=class extends ps{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-t)/(s-t),l=e*o;for(let f=l+o;l!==f;l+=4)Vn.slerpFlat(r,0,a,l-o,a,l,c);return r}},Ma=class extends Gn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new nl(this.times,this.values,this.getValueSize(),e)}};Ma.prototype.ValueTypeName="quaternion";Ma.prototype.InterpolantFactoryMethodSmooth=void 0;var gs=class extends Gn{constructor(e,t,i){super(e,t,i)}};gs.prototype.ValueTypeName="string";gs.prototype.ValueBufferType=Array;gs.prototype.DefaultInterpolation=la;gs.prototype.InterpolantFactoryMethodLinear=void 0;gs.prototype.InterpolantFactoryMethodSmooth=void 0;var il=class extends Gn{constructor(e,t,i,s){super(e,t,i,s)}};il.prototype.ValueTypeName="vector";var sl=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(f){o++,r===!1&&s.onStart!==void 0&&s.onStart(f,a,o),r=!0},this.itemEnd=function(f){a++,s.onProgress!==void 0&&s.onProgress(f,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),c?c(f):f},this.setURLModifier=function(f){return c=f,this},this.addHandler=function(f,m){return l.push(f,m),this},this.removeHandler=function(f){let m=l.indexOf(f);return m!==-1&&l.splice(m,2),this},this.getHandler=function(f){for(let m=0,u=l.length;m<u;m+=2){let d=l[m],v=l[m+1];if(d.global&&(d.lastIndex=0),d.test(f))return v}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},id=new sl,rl=class{constructor(e){this.manager=e!==void 0?e:id,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};rl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ro=new ie,Co=new Vn,Ti=new ie,si=class extends ti{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Jt,this.projectionMatrix=new Jt,this.projectionMatrixInverse=new Jt,this.coordinateSystem=vi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ro,Co,Ti),Ti.x===1&&Ti.y===1&&Ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ro,Co,Ti.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Ro,Co,Ti),Ti.x===1&&Ti.y===1&&Ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ro,Co,Ti.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},us=new ie,xf=new tt,vf=new tt,gn=class extends si{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Tr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(aa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Tr*2*Math.atan(Math.tan(aa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){us.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(us.x,us.y).multiplyScalar(-e/us.z),us.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(us.x,us.y).multiplyScalar(-e/us.z)}getViewSize(e,t){return this.getViewBounds(e,xf,vf),t.subVectors(vf,xf)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(aa*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*i/l,s*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Yi=class extends si{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=f*this.view.offsetY,c=o-f*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Mr=-90,wr=1,Dr=class extends ti{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new gn(Mr,wr,e,t);s.layers=this.layers,this.add(s);let r=new gn(Mr,wr,e,t);r.layers=this.layers,this.add(r);let a=new gn(Mr,wr,e,t);a.layers=this.layers,this.add(a);let o=new gn(Mr,wr,e,t);o.layers=this.layers,this.add(o);let c=new gn(Mr,wr,e,t);c.layers=this.layers,this.add(c);let l=new gn(Mr,wr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===vi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===ua)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,f]=this.children,m=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;let I=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.generateMipmaps=I,e.setRenderTarget(i,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),e.setRenderTarget(m,u,d),e.xr.enabled=v,i.texture.needsPMREMUpdate=!0}},al=class extends gn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Lh="\\[\\]\\.:\\/",fm=new RegExp("["+Lh+"]","g"),Dh="[^"+Lh+"]",dm="[^"+Lh.replace("\\.","")+"]",pm=/((?:WC+[\/:])*)/.source.replace("WC",Dh),mm=/(WCOD+)?/.source.replace("WCOD",dm),gm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Dh),xm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Dh),vm=new RegExp("^"+pm+mm+gm+xm+"$"),ym=["material","materials","bones","map"],ih=class{constructor(e,t,i){let s=i||Xt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Xt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(fm,"")}static parseTrackName(e){let t=vm.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);ym.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=i(o.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){it("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){st("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){st("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){st("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===l){l=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){st("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){st("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){st("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){st("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;st("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){st("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){st("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Xt.Composite=ih;Xt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Xt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Xt.prototype.GetterByBindingType=[Xt.prototype._getValue_direct,Xt.prototype._getValue_array,Xt.prototype._getValue_arrayElement,Xt.prototype._getValue_toArray];Xt.prototype.SetterByBindingTypeAndVersioning=[[Xt.prototype._setValue_direct,Xt.prototype._setValue_direct_setNeedsUpdate,Xt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Xt.prototype._setValue_array,Xt.prototype._setValue_array_setNeedsUpdate,Xt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Xt.prototype._setValue_arrayElement,Xt.prototype._setValue_arrayElement_setNeedsUpdate,Xt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Xt.prototype._setValue_fromArray,Xt.prototype._setValue_fromArray_setNeedsUpdate,Xt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var k_=new Float32Array(1);var Bh=class Bh{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};Bh.prototype.isMatrix2=!0;var sh=Bh;function Fh(n,e,t,i){let s=_m(i);switch(t){case Sh:return n*e;case Ea:return n*e/s.components*s.byteLength;case ml:return n*e/s.components*s.byteLength;case Li:return n*e*2/s.components*s.byteLength;case gl:return n*e*2/s.components*s.byteLength;case Eh:return n*e*3/s.components*s.byteLength;case on:return n*e*4/s.components*s.byteLength;case xl:return n*e*4/s.components*s.byteLength;case Ta:case Aa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ra:case Ca:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case yl:case Ml:return Math.max(n,16)*Math.max(e,8)/4;case vl:case _l:return Math.max(n,8)*Math.max(e,8)/2;case wl:case bl:case El:case Tl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Sl:case Ia:case Al:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Rl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Cl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Il:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Pl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Ll:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Dl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Fl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Nl:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Ul:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case kl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Ol:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Bl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case zl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Hl:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Vl:case Gl:case Wl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case ql:case Xl:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Pa:case $l:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function _m(n){switch(n){case qn:case _h:return{byteLength:1,components:1};case Ur:case Mh:case St:return{byteLength:2,components:1};case dl:case pl:return{byteLength:2,components:4};case Xn:case fl:case Nn:return{byteLength:4,components:1};case wh:case bh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?it("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");function Ed(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function wm(n){let e=new WeakMap;function t(o,c){let l=o.array,f=o.usage,m=l.byteLength,u=n.createBuffer();n.bindBuffer(c,u),n.bufferData(c,l,f),o.onUploadCallback();let d;if(l instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=n.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=n.SHORT;else if(l instanceof Uint32Array)d=n.UNSIGNED_INT;else if(l instanceof Int32Array)d=n.INT;else if(l instanceof Int8Array)d=n.BYTE;else if(l instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:m}}function i(o,c,l){let f=c.array,m=c.updateRanges;if(n.bindBuffer(l,o),m.length===0)n.bufferSubData(l,0,f);else{m.sort((d,v)=>d.start-v.start);let u=0;for(let d=1;d<m.length;d++){let v=m[u],I=m[d];I.start<=v.start+v.count+1?v.count=Math.max(v.count,I.start+I.count-v.start):(++u,m[u]=I)}m.length=u+1;for(let d=0,v=m.length;d<v;d++){let I=m[d];n.bufferSubData(l,I.start*f.BYTES_PER_ELEMENT,f,I.start,I.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(n.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let f=e.get(o);(!f||f.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var bm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Sm=`#ifdef USE_ALPHAHASH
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
#endif`,Em=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Tm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Am=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Rm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Cm=`#ifdef USE_AOMAP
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
#endif`,Im=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Pm=`#ifdef USE_BATCHING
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
#endif`,Lm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Dm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Fm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Nm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Um=`#ifdef USE_IRIDESCENCE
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
#endif`,km=`#ifdef USE_BUMPMAP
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
#endif`,Om=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Bm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,zm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Hm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Vm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Gm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Wm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,qm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Xm=`#define PI 3.141592653589793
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
} // validated`,$m=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ym=`vec3 transformedNormal = objectNormal;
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
#endif`,Zm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Jm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Km=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,jm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Qm="gl_FragColor = linearToOutputTexel( gl_FragColor );",eg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,tg=`#ifdef USE_ENVMAP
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
#endif`,ng=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,ig=`#ifdef USE_ENVMAP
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
#endif`,sg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,rg=`#ifdef USE_ENVMAP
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
#endif`,ag=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,og=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,lg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,cg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,hg=`#ifdef USE_GRADIENTMAP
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
}`,ug=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,fg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,dg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,pg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,mg=`#ifdef USE_ENVMAP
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
#endif`,gg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,xg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,vg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,yg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_g=`PhysicalMaterial material;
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
#endif`,Mg=`uniform sampler2D dfgLUT;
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
}`,wg=`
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
#endif`,bg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Sg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Eg=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,Tg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ag=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ig=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Pg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Lg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Dg=`#if defined( USE_POINTS_UV )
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
#endif`,Fg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ng=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ug=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,kg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Og=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bg=`#ifdef USE_MORPHTARGETS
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
#endif`,zg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Vg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Gg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Xg=`#ifdef USE_NORMALMAP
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
#endif`,$g=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Yg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Zg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Jg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Kg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,jg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Qg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,e1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,t1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,n1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,i1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,s1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,r1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,a1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,o1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,l1=`float getShadowMask() {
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
}`,c1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,h1=`#ifdef USE_SKINNING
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
#endif`,u1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,f1=`#ifdef USE_SKINNING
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
#endif`,d1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,p1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,m1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,g1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,x1=`#ifdef USE_TRANSMISSION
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
#endif`,v1=`#ifdef USE_TRANSMISSION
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
#endif`,y1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,M1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,w1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,b1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,S1=`uniform sampler2D t2D;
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
}`,E1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,T1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,A1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,R1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,C1=`#include <common>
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
}`,I1=`#if DEPTH_PACKING == 3200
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
}`,P1=`#define DISTANCE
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
}`,L1=`#define DISTANCE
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
}`,D1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,F1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,N1=`uniform float scale;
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
}`,U1=`uniform vec3 diffuse;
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
}`,k1=`#include <common>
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
}`,O1=`uniform vec3 diffuse;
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
}`,B1=`#define LAMBERT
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
}`,z1=`#define LAMBERT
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
}`,H1=`#define MATCAP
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
}`,V1=`#define MATCAP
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
}`,G1=`#define NORMAL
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
}`,W1=`#define NORMAL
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
}`,q1=`#define PHONG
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
}`,X1=`#define PHONG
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
}`,$1=`#define STANDARD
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
}`,Y1=`#define STANDARD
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
}`,Z1=`#define TOON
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
}`,J1=`#define TOON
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
}`,K1=`uniform float size;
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
}`,j1=`uniform vec3 diffuse;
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
}`,Q1=`#include <common>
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
}`,ex=`uniform vec3 color;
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
}`,tx=`uniform float rotation;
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
}`,nx=`uniform vec3 diffuse;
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
}`,pt={alphahash_fragment:bm,alphahash_pars_fragment:Sm,alphamap_fragment:Em,alphamap_pars_fragment:Tm,alphatest_fragment:Am,alphatest_pars_fragment:Rm,aomap_fragment:Cm,aomap_pars_fragment:Im,batching_pars_vertex:Pm,batching_vertex:Lm,begin_vertex:Dm,beginnormal_vertex:Fm,bsdfs:Nm,iridescence_fragment:Um,bumpmap_pars_fragment:km,clipping_planes_fragment:Om,clipping_planes_pars_fragment:Bm,clipping_planes_pars_vertex:zm,clipping_planes_vertex:Hm,color_fragment:Vm,color_pars_fragment:Gm,color_pars_vertex:Wm,color_vertex:qm,common:Xm,cube_uv_reflection_fragment:$m,defaultnormal_vertex:Ym,displacementmap_pars_vertex:Zm,displacementmap_vertex:Jm,emissivemap_fragment:Km,emissivemap_pars_fragment:jm,colorspace_fragment:Qm,colorspace_pars_fragment:eg,envmap_fragment:tg,envmap_common_pars_fragment:ng,envmap_pars_fragment:ig,envmap_pars_vertex:sg,envmap_physical_pars_fragment:mg,envmap_vertex:rg,fog_vertex:ag,fog_pars_vertex:og,fog_fragment:lg,fog_pars_fragment:cg,gradientmap_pars_fragment:hg,lightmap_pars_fragment:ug,lights_lambert_fragment:fg,lights_lambert_pars_fragment:dg,lights_pars_begin:pg,lights_toon_fragment:gg,lights_toon_pars_fragment:xg,lights_phong_fragment:vg,lights_phong_pars_fragment:yg,lights_physical_fragment:_g,lights_physical_pars_fragment:Mg,lights_fragment_begin:wg,lights_fragment_maps:bg,lights_fragment_end:Sg,lightprobes_pars_fragment:Eg,logdepthbuf_fragment:Tg,logdepthbuf_pars_fragment:Ag,logdepthbuf_pars_vertex:Rg,logdepthbuf_vertex:Cg,map_fragment:Ig,map_pars_fragment:Pg,map_particle_fragment:Lg,map_particle_pars_fragment:Dg,metalnessmap_fragment:Fg,metalnessmap_pars_fragment:Ng,morphinstance_vertex:Ug,morphcolor_vertex:kg,morphnormal_vertex:Og,morphtarget_pars_vertex:Bg,morphtarget_vertex:zg,normal_fragment_begin:Hg,normal_fragment_maps:Vg,normal_pars_fragment:Gg,normal_pars_vertex:Wg,normal_vertex:qg,normalmap_pars_fragment:Xg,clearcoat_normal_fragment_begin:$g,clearcoat_normal_fragment_maps:Yg,clearcoat_pars_fragment:Zg,iridescence_pars_fragment:Jg,opaque_fragment:Kg,packing:jg,premultiplied_alpha_fragment:Qg,project_vertex:e1,dithering_fragment:t1,dithering_pars_fragment:n1,roughnessmap_fragment:i1,roughnessmap_pars_fragment:s1,shadowmap_pars_fragment:r1,shadowmap_pars_vertex:a1,shadowmap_vertex:o1,shadowmask_pars_fragment:l1,skinbase_vertex:c1,skinning_pars_vertex:h1,skinning_vertex:u1,skinnormal_vertex:f1,specularmap_fragment:d1,specularmap_pars_fragment:p1,tonemapping_fragment:m1,tonemapping_pars_fragment:g1,transmission_fragment:x1,transmission_pars_fragment:v1,uv_pars_fragment:y1,uv_pars_vertex:_1,uv_vertex:M1,worldpos_vertex:w1,background_vert:b1,background_frag:S1,backgroundCube_vert:E1,backgroundCube_frag:T1,cube_vert:A1,cube_frag:R1,depth_vert:C1,depth_frag:I1,distance_vert:P1,distance_frag:L1,equirect_vert:D1,equirect_frag:F1,linedashed_vert:N1,linedashed_frag:U1,meshbasic_vert:k1,meshbasic_frag:O1,meshlambert_vert:B1,meshlambert_frag:z1,meshmatcap_vert:H1,meshmatcap_frag:V1,meshnormal_vert:G1,meshnormal_frag:W1,meshphong_vert:q1,meshphong_frag:X1,meshphysical_vert:$1,meshphysical_frag:Y1,meshtoon_vert:Z1,meshtoon_frag:J1,points_vert:K1,points_frag:j1,shadow_vert:Q1,shadow_frag:ex,sprite_vert:tx,sprite_frag:nx},Be={common:{diffuse:{value:new gt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new lt}},envmap:{envMap:{value:null},envMapRotation:{value:new lt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new lt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new lt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new lt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new lt},normalScale:{value:new tt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new lt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new lt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new lt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new lt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new gt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new ie},probesMax:{value:new ie},probesResolution:{value:new ie}},points:{diffuse:{value:new gt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0},uvTransform:{value:new lt}},sprite:{diffuse:{value:new gt(16777215)},opacity:{value:1},center:{value:new tt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}}},Fi={basic:{uniforms:bn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.fog]),vertexShader:pt.meshbasic_vert,fragmentShader:pt.meshbasic_frag},lambert:{uniforms:bn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new gt(0)},envMapIntensity:{value:1}}]),vertexShader:pt.meshlambert_vert,fragmentShader:pt.meshlambert_frag},phong:{uniforms:bn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new gt(0)},specular:{value:new gt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:pt.meshphong_vert,fragmentShader:pt.meshphong_frag},standard:{uniforms:bn([Be.common,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.roughnessmap,Be.metalnessmap,Be.fog,Be.lights,{emissive:{value:new gt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag},toon:{uniforms:bn([Be.common,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.gradientmap,Be.fog,Be.lights,{emissive:{value:new gt(0)}}]),vertexShader:pt.meshtoon_vert,fragmentShader:pt.meshtoon_frag},matcap:{uniforms:bn([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,{matcap:{value:null}}]),vertexShader:pt.meshmatcap_vert,fragmentShader:pt.meshmatcap_frag},points:{uniforms:bn([Be.points,Be.fog]),vertexShader:pt.points_vert,fragmentShader:pt.points_frag},dashed:{uniforms:bn([Be.common,Be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pt.linedashed_vert,fragmentShader:pt.linedashed_frag},depth:{uniforms:bn([Be.common,Be.displacementmap]),vertexShader:pt.depth_vert,fragmentShader:pt.depth_frag},normal:{uniforms:bn([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,{opacity:{value:1}}]),vertexShader:pt.meshnormal_vert,fragmentShader:pt.meshnormal_frag},sprite:{uniforms:bn([Be.sprite,Be.fog]),vertexShader:pt.sprite_vert,fragmentShader:pt.sprite_frag},background:{uniforms:{uvTransform:{value:new lt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pt.background_vert,fragmentShader:pt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new lt}},vertexShader:pt.backgroundCube_vert,fragmentShader:pt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pt.cube_vert,fragmentShader:pt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pt.equirect_vert,fragmentShader:pt.equirect_frag},distance:{uniforms:bn([Be.common,Be.displacementmap,{referencePosition:{value:new ie},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pt.distance_vert,fragmentShader:pt.distance_frag},shadow:{uniforms:bn([Be.lights,Be.fog,{color:{value:new gt(0)},opacity:{value:1}}]),vertexShader:pt.shadow_vert,fragmentShader:pt.shadow_frag}};Fi.physical={uniforms:bn([Fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new lt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new lt},clearcoatNormalScale:{value:new tt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new lt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new lt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new lt},sheen:{value:0},sheenColor:{value:new gt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new lt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new lt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new lt},transmissionSamplerSize:{value:new tt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new lt},attenuationDistance:{value:0},attenuationColor:{value:new gt(0)},specularColor:{value:new gt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new lt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new lt},anisotropyVector:{value:new tt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new lt}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag};var Jl={r:0,b:0,g:0},ix=new Jt,Td=new lt;Td.set(-1,0,0,0,1,0,0,0,1);function sx(n,e,t,i,s,r){let a=new gt(0),o=s===!0?0:1,c,l,f=null,m=0,u=null;function d(b){let C=b.isScene===!0?b.background:null;if(C&&C.isTexture){let E=b.backgroundBlurriness>0;C=e.get(C,E)}return C}function v(b){let C=!1,E=d(b);E===null?g(a,o):E&&E.isColor&&(g(E,1),C=!0);let T=n.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||C)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function I(b,C){let E=d(C);E&&(E.isCubeTexture||E.mapping===ba)?(l===void 0&&(l=new ft(new Pr(1,1,1),new bt({name:"BackgroundCubeMaterial",uniforms:Zs(Fi.backgroundCube.uniforms),vertexShader:Fi.backgroundCube.vertexShader,fragmentShader:Fi.backgroundCube.fragmentShader,side:Pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(T,R,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=E,l.material.uniforms.backgroundBlurriness.value=C.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(ix.makeRotationFromEuler(C.backgroundRotation)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Td),l.material.toneMapped=wt.getTransfer(E.colorSpace)!==Ut,(f!==E||m!==E.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,f=E,m=E.version,u=n.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null)):E&&E.isTexture&&(c===void 0&&(c=new ft(new $t(2,2),new bt({name:"BackgroundMaterial",uniforms:Zs(Fi.background.uniforms),vertexShader:Fi.background.vertexShader,fragmentShader:Fi.background.fragmentShader,side:xs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=E,c.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,c.material.toneMapped=wt.getTransfer(E.colorSpace)!==Ut,E.matrixAutoUpdate===!0&&E.updateMatrix(),c.material.uniforms.uvTransform.value.copy(E.matrix),(f!==E||m!==E.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,f=E,m=E.version,u=n.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function g(b,C){b.getRGB(Jl,Ph(n)),t.buffers.color.setClear(Jl.r,Jl.g,Jl.b,C,r)}function h(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,C=1){a.set(b),o=C,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(b){o=b,g(a,o)},render:v,addToRenderList:I,dispose:h}}function rx(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function o(y,x,S,p,w){let P=!1,D=m(y,p,S,x);r!==D&&(r=D,l(r.object)),P=d(y,p,S,w),P&&v(y,p,S,w),w!==null&&e.update(w,n.ELEMENT_ARRAY_BUFFER),(P||a)&&(a=!1,E(y,x,S,p),w!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(w).buffer))}function c(){return n.createVertexArray()}function l(y){return n.bindVertexArray(y)}function f(y){return n.deleteVertexArray(y)}function m(y,x,S,p){let w=p.wireframe===!0,P=i[x.id];P===void 0&&(P={},i[x.id]=P);let D=y.isInstancedMesh===!0?y.id:0,F=P[D];F===void 0&&(F={},P[D]=F);let N=F[S.id];N===void 0&&(N={},F[S.id]=N);let k=N[w];return k===void 0&&(k=u(c()),N[w]=k),k}function u(y){let x=[],S=[],p=[];for(let w=0;w<t;w++)x[w]=0,S[w]=0,p[w]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:x,enabledAttributes:S,attributeDivisors:p,object:y,attributes:{},index:null}}function d(y,x,S,p){let w=r.attributes,P=x.attributes,D=0,F=S.getAttributes();for(let N in F)if(F[N].location>=0){let B=w[N],q=P[N];if(q===void 0&&(N==="instanceMatrix"&&y.instanceMatrix&&(q=y.instanceMatrix),N==="instanceColor"&&y.instanceColor&&(q=y.instanceColor)),B===void 0||B.attribute!==q||q&&B.data!==q.data)return!0;D++}return r.attributesNum!==D||r.index!==p}function v(y,x,S,p){let w={},P=x.attributes,D=0,F=S.getAttributes();for(let N in F)if(F[N].location>=0){let B=P[N];B===void 0&&(N==="instanceMatrix"&&y.instanceMatrix&&(B=y.instanceMatrix),N==="instanceColor"&&y.instanceColor&&(B=y.instanceColor));let q={};q.attribute=B,B&&B.data&&(q.data=B.data),w[N]=q,D++}r.attributes=w,r.attributesNum=D,r.index=p}function I(){let y=r.newAttributes;for(let x=0,S=y.length;x<S;x++)y[x]=0}function g(y){h(y,0)}function h(y,x){let S=r.newAttributes,p=r.enabledAttributes,w=r.attributeDivisors;S[y]=1,p[y]===0&&(n.enableVertexAttribArray(y),p[y]=1),w[y]!==x&&(n.vertexAttribDivisor(y,x),w[y]=x)}function b(){let y=r.newAttributes,x=r.enabledAttributes;for(let S=0,p=x.length;S<p;S++)x[S]!==y[S]&&(n.disableVertexAttribArray(S),x[S]=0)}function C(y,x,S,p,w,P,D){D===!0?n.vertexAttribIPointer(y,x,S,w,P):n.vertexAttribPointer(y,x,S,p,w,P)}function E(y,x,S,p){I();let w=p.attributes,P=S.getAttributes(),D=x.defaultAttributeValues;for(let F in P){let N=P[F];if(N.location>=0){let k=w[F];if(k===void 0&&(F==="instanceMatrix"&&y.instanceMatrix&&(k=y.instanceMatrix),F==="instanceColor"&&y.instanceColor&&(k=y.instanceColor)),k!==void 0){let B=k.normalized,q=k.itemSize,V=e.get(k);if(V===void 0)continue;let G=V.buffer,Z=V.type,X=V.bytesPerElement,O=Z===n.INT||Z===n.UNSIGNED_INT||k.gpuType===fl;if(k.isInterleavedBufferAttribute){let W=k.data,Y=W.stride,se=k.offset;if(W.isInstancedInterleavedBuffer){for(let re=0;re<N.locationSize;re++)h(N.location+re,W.meshPerAttribute);y.isInstancedMesh!==!0&&p._maxInstanceCount===void 0&&(p._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let re=0;re<N.locationSize;re++)g(N.location+re);n.bindBuffer(n.ARRAY_BUFFER,G);for(let re=0;re<N.locationSize;re++)C(N.location+re,q/N.locationSize,Z,B,Y*X,(se+q/N.locationSize*re)*X,O)}else{if(k.isInstancedBufferAttribute){for(let W=0;W<N.locationSize;W++)h(N.location+W,k.meshPerAttribute);y.isInstancedMesh!==!0&&p._maxInstanceCount===void 0&&(p._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let W=0;W<N.locationSize;W++)g(N.location+W);n.bindBuffer(n.ARRAY_BUFFER,G);for(let W=0;W<N.locationSize;W++)C(N.location+W,q/N.locationSize,Z,B,q*X,q/N.locationSize*W*X,O)}}else if(D!==void 0){let B=D[F];if(B!==void 0)switch(B.length){case 2:n.vertexAttrib2fv(N.location,B);break;case 3:n.vertexAttrib3fv(N.location,B);break;case 4:n.vertexAttrib4fv(N.location,B);break;default:n.vertexAttrib1fv(N.location,B)}}}}b()}function T(){A();for(let y in i){let x=i[y];for(let S in x){let p=x[S];for(let w in p){let P=p[w];for(let D in P)f(P[D].object),delete P[D];delete p[w]}}delete i[y]}}function R(y){if(i[y.id]===void 0)return;let x=i[y.id];for(let S in x){let p=x[S];for(let w in p){let P=p[w];for(let D in P)f(P[D].object),delete P[D];delete p[w]}}delete i[y.id]}function L(y){for(let x in i){let S=i[x];for(let p in S){let w=S[p];if(w[y.id]===void 0)continue;let P=w[y.id];for(let D in P)f(P[D].object),delete P[D];delete w[y.id]}}}function M(y){for(let x in i){let S=i[x],p=y.isInstancedMesh===!0?y.id:0,w=S[p];if(w!==void 0){for(let P in w){let D=w[P];for(let F in D)f(D[F].object),delete D[F];delete w[P]}delete S[p],Object.keys(S).length===0&&delete i[x]}}}function A(){_(),a=!0,r!==s&&(r=s,l(r.object))}function _(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:A,resetDefaultState:_,dispose:T,releaseStatesOfGeometry:R,releaseStatesOfObject:M,releaseStatesOfProgram:L,initAttributes:I,enableAttribute:g,disableUnusedAttributes:b}}function ax(n,e,t){let i;function s(c){i=c}function r(c,l){n.drawArrays(i,c,l),t.update(l,i,1)}function a(c,l,f){f!==0&&(n.drawArraysInstanced(i,c,l,f),t.update(l,i,f))}function o(c,l,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,f);let u=0;for(let d=0;d<f;d++)u+=l[d];t.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function ox(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let L=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(L){return!(L!==on&&i.convert(L)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(L){let M=L===St&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(L!==qn&&L!==Nn&&!M&&i.convert(L)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(L){if(L==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",f=c(l);f!==l&&(it("WebGLRenderer:",l,"not supported, using",f,"instead."),l=f);let m=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&u===!1&&it("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),I=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),h=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),C=n.getParameter(n.MAX_VARYING_VECTORS),E=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=n.getParameter(n.MAX_SAMPLES),R=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:m,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:v,maxTextureSize:I,maxCubemapSize:g,maxAttributes:h,maxVertexUniforms:b,maxVaryings:C,maxFragmentUniforms:E,maxSamples:T,samples:R}}function lx(n){let e=this,t=null,i=0,s=!1,r=!1,a=new xi,o=new lt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(m,u){let d=m.length!==0||u||i!==0||s;return s=u,i=m.length,d},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(m,u){t=f(m,u,0)},this.setState=function(m,u,d){let v=m.clippingPlanes,I=m.clipIntersection,g=m.clipShadows,h=n.get(m);if(!s||v===null||v.length===0||r&&!g)r?f(null):l();else{let b=r?0:i,C=b*4,E=h.clippingState||null;c.value=E,E=f(v,u,C,d);for(let T=0;T!==C;++T)E[T]=t[T];h.clippingState=E,this.numIntersection=I?this.numPlanes:0,this.numPlanes+=b}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function f(m,u,d,v){let I=m!==null?m.length:0,g=null;if(I!==0){if(g=c.value,v!==!0||g===null){let h=d+I*4,b=u.matrixWorldInverse;o.getNormalMatrix(b),(g===null||g.length<h)&&(g=new Float32Array(h));for(let C=0,E=d;C!==I;++C,E+=4)a.copy(m[C]).applyMatrix4(b,o),a.normal.toArray(g,E),g[E+3]=a.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=I,e.numIntersection=0,g}}var zr=4,cx=6,hx=20,ux=256,Da=new Yi,sd=new gt,zh=null,Hh=0,Vh=0,Gh=!1,fx=new ie,Js=new ie,jl=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=fx}=r;zh=this._renderer.getRenderTarget(),Hh=this._renderer.getActiveCubeFace(),Vh=this._renderer.getActiveMipmapLevel(),Gh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,s,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=od(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ad(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(zh,Hh,Vh),this._renderer.xr.enabled=Gh,e.scissorTest=!1,Br(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ys||e.mapping===Ys?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),zh=this._renderer.getRenderTarget(),Hh=this._renderer.getActiveCubeFace(),Vh=this._renderer.getActiveMipmapLevel(),Gh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:mt,minFilter:mt,generateMipmaps:!1,type:St,format:on,colorSpace:ca,depthBuffer:!1},s=rd(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=rd(e,t,i);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=dx(r)),this._blurMaterial=mx(r,e,t),this._ggxMaterial=px(r,e,t)}return s}_compileMaterial(e){let t=new ft(new vn,e);this._renderer.compile(t,Da)}_sceneToCubeUV(e,t,i,s,r){let c=new gn(90,1,t,i),l=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],m=this._renderer,u=m.autoClear,d=m.toneMapping;m.getClearColor(sd),m.toneMapping=Wn,m.autoClear=!1,m.state.buffers.depth.getReversed()&&(m.setRenderTarget(s),m.clearDepth(),m.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new ft(new Pr,new xa({name:"PMREM.Background",side:Pn,depthWrite:!1,depthTest:!1})));let I=this._backgroundBox,g=I.material,h=!1,b=e.background;b?b.isColor&&(g.color.copy(b),e.background=null,h=!0):(g.color.copy(sd),h=!0);for(let C=0;C<6;C++){let E=C%3;E===0?(c.up.set(0,l[C],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+f[C],r.y,r.z)):E===1?(c.up.set(0,0,l[C]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+f[C],r.z)):(c.up.set(0,l[C],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+f[C]));let T=this._cubeSize;Br(s,E*T,C>2?T:0,T,T),m.setRenderTarget(s),h&&m.render(I,c),m.render(e,c)}m.toneMapping=d,m.autoClear=u,e.background=b}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===ys||e.mapping===Ys;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=od()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ad());let r=s?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;let o=r.uniforms;o.envMap.value=e;let c=this._cubeSize;Br(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(a,Da)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=i}_applyGGXFilter(e,t,i){let s=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[i];o.material=a;let c=a.uniforms,l=i/(this._lodMeshes.length-1),f=t/(this._lodMeshes.length-1),m=Math.sqrt(l*l-f*f),u=l*1.25,d=m*u,{_lodMax:v}=this,I=this._sizeLods[i],g=3*I*(i>v-zr?i-v+zr:0),h=4*(this._cubeSize-I);c.envMap.value=e.texture,c.roughness.value=d,c.mipInt.value=v-t,Br(r,g,h,3*I,2*I),s.setRenderTarget(r),s.render(o,Da),c.envMap.value=r.texture,c.roughness.value=0,c.mipInt.value=v-i,Br(e,g,h,3*I,2*I),s.setRenderTarget(e),s.render(o,Da)}_blur(e,t,i,s){let r=this._pingPongRenderTarget,a=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(e,r,t,i,a),this._blurPass(r,e,i,i,a)}_blurPass(e,t,i,s,r){let a=this._renderer,o=this._blurMaterial,c=this._lodMeshes[s];c.material=o;let l=o.uniforms;l.envMap.value=e.texture,l.sigma.value=r,l.mipInt.value=this._lodMax-i;let f=this._sizeLods[s],m=3*f*(s>this._lodMax-zr?s-this._lodMax+zr:0),u=4*(this._cubeSize-f);Br(t,m,u,3*f,2*f),a.setRenderTarget(t),a.render(c,Da)}};function dx(n){let e=[],t=[],i=n,s=n-zr+1+cx;for(let r=0;r<s;r++){let a=Math.pow(2,i);e.push(a);let o=1/(a-2),c=-o,l=1+o,f=[c,c,l,c,l,l,c,c,l,l,c,l],m=6,u=6,d=3,v=new Float32Array(d*u*m),I=new Float32Array(d*u*m);for(let h=0;h<m;h++){let b=h%3*2/3-1,C=h>2?0:-1,E=[b,C,0,b+2/3,C,0,b+2/3,C+1,0,b,C,0,b+2/3,C+1,0,b,C+1,0];v.set(E,d*u*h);for(let T=0;T<u;T++){let R=f[T*2]*2-1,L=f[T*2+1]*2-1;h===0?Js.set(1,L,R):h===1?Js.set(-R,1,-L):h===2?Js.set(-R,L,1):h===3?Js.set(-1,L,-R):h===4?Js.set(-R,-1,L):Js.set(R,L,-1),Js.toArray(I,(h*u+T)*d)}}let g=new vn;g.setAttribute("position",new xn(v,d)),g.setAttribute("outputDirection",new xn(I,d)),t.push(new ft(g,null)),i>zr&&i--}return{lodMeshes:t,sizeLods:e}}function rd(n,e,t){let i=new At(n,e,t);return i.texture.mapping=ba,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Br(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function px(n,e,t){return new bt({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:ux,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Ql(),fragmentShader:`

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
		`,blending:Gt,depthTest:!1,depthWrite:!1})}function mx(n,e,t){return new bt({name:"SphericalGaussianBlur",defines:{SAMPLES:hx,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:Ql(),fragmentShader:`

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
		`,blending:Gt,depthTest:!1,depthWrite:!1})}function ad(){return new bt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ql(),fragmentShader:`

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
		`,blending:Gt,depthTest:!1,depthWrite:!1})}function od(){return new bt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ql(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Gt,depthTest:!1,depthWrite:!1})}function Ql(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var Vr=class extends At{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new ya(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Pr(5,5,5),r=new bt({name:"CubemapFromEquirect",uniforms:Zs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Pn,blending:Gt});r.uniforms.tEquirect.value=t;let a=new ft(s,r),o=t.minFilter;return t.minFilter===pn&&(t.minFilter=mt),new Dr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}};function gx(n){let e=new WeakMap,t=new WeakMap,i=null;function s(u,d=!1){return u==null?null:d?a(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===cl||d===hl)if(e.has(u)){let v=e.get(u).texture;return o(v,u.mapping)}else{let v=u.image;if(v&&v.height>0){let I=new Vr(v.height);return I.fromEquirectangularTexture(n,u),e.set(u,I),u.addEventListener("dispose",l),o(I.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture){let d=u.mapping,v=d===cl||d===hl,I=d===ys||d===Ys;if(v||I){let g=t.get(u),h=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==h)return i===null&&(i=new jl(n)),g=v?i.fromEquirectangular(u,g):i.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,t.set(u,g),g.texture;if(g!==void 0)return g.texture;{let b=u.image;return v&&b&&b.height>0||I&&b&&c(b)?(i===null&&(i=new jl(n)),g=v?i.fromEquirectangular(u):i.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,t.set(u,g),u.addEventListener("dispose",f),g.texture):null}}}return u}function o(u,d){return d===cl?u.mapping=ys:d===hl&&(u.mapping=Ys),u}function c(u){let d=0,v=6;for(let I=0;I<v;I++)u[I]!==void 0&&d++;return d===v}function l(u){let d=u.target;d.removeEventListener("dispose",l);let v=e.get(d);v!==void 0&&(e.delete(d),v.dispose())}function f(u){let d=u.target;d.removeEventListener("dispose",f);let v=t.get(d);v!==void 0&&(t.delete(d),v.dispose())}function m(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:m}}function xx(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&qs("WebGLRenderer: "+i+" extension not supported."),s}}}function vx(n,e,t,i){let s={},r=new WeakMap;function a(m){let u=m.target;u.index!==null&&e.remove(u.index);for(let v in u.attributes)e.remove(u.attributes[v]);u.removeEventListener("dispose",a),delete s[u.id];let d=r.get(u);d&&(e.remove(d),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function o(m,u){return s[u.id]===!0||(u.addEventListener("dispose",a),s[u.id]=!0,t.memory.geometries++),u}function c(m){let u=m.attributes;for(let d in u)e.update(u[d],n.ARRAY_BUFFER)}function l(m){let u=[],d=m.index,v=m.attributes.position,I=0;if(v===void 0)return;if(d!==null){let b=d.array;I=d.version;for(let C=0,E=b.length;C<E;C+=3){let T=b[C+0],R=b[C+1],L=b[C+2];u.push(T,R,R,L,L,T)}}else{let b=v.array;I=v.version;for(let C=0,E=b.length/3-1;C<E;C+=3){let T=C+0,R=C+1,L=C+2;u.push(T,R,R,L,L,T)}}let g=new(v.count>=65535?ga:ma)(u,1);g.version=I;let h=r.get(m);h&&e.remove(h),r.set(m,g)}function f(m){let u=r.get(m);if(u){let d=m.index;d!==null&&u.version<d.version&&l(m)}else l(m);return r.get(m)}return{get:o,update:c,getWireframeAttribute:f}}function yx(n,e,t){let i;function s(m){i=m}let r,a;function o(m){r=m.type,a=m.bytesPerElement}function c(m,u){n.drawElements(i,u,r,m*a),t.update(u,i,1)}function l(m,u,d){d!==0&&(n.drawElementsInstanced(i,u,r,m*a,d),t.update(u,i,d))}function f(m,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,m,0,d);let I=0;for(let g=0;g<d;g++)I+=u[g];t.update(I,i,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=f}function _x(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:st("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Mx(n,e,t){let i=new WeakMap,s=new vt;function r(a,o,c){let l=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,m=f!==void 0?f.length:0,u=i.get(o);if(u===void 0||u.count!==m){let A=function(){L.dispose(),i.delete(o),o.removeEventListener("dispose",A)};u!==void 0&&u.texture.dispose();let d=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,I=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],h=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],C=0;d===!0&&(C=1),v===!0&&(C=2),I===!0&&(C=3);let E=o.attributes.position.count*C,T=1;E>e.maxTextureSize&&(T=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);let R=new Float32Array(E*T*4*m),L=new da(R,E,T,m);L.type=Nn,L.needsUpdate=!0;let M=C*4;for(let _=0;_<m;_++){let y=g[_],x=h[_],S=b[_],p=E*T*4*_;for(let w=0;w<y.count;w++){let P=w*M;d===!0&&(s.fromBufferAttribute(y,w),R[p+P+0]=s.x,R[p+P+1]=s.y,R[p+P+2]=s.z,R[p+P+3]=0),v===!0&&(s.fromBufferAttribute(x,w),R[p+P+4]=s.x,R[p+P+5]=s.y,R[p+P+6]=s.z,R[p+P+7]=0),I===!0&&(s.fromBufferAttribute(S,w),R[p+P+8]=s.x,R[p+P+9]=s.y,R[p+P+10]=s.z,R[p+P+11]=S.itemSize===4?s.w:1)}}u={count:m,texture:L,size:new tt(E,T)},i.set(o,u),o.addEventListener("dispose",A)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let d=0;for(let I=0;I<l.length;I++)d+=l[I];let v=o.morphTargetsRelative?1:1-d;c.getUniforms().setValue(n,"morphTargetBaseInfluence",v),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function wx(n,e,t,i,s){let r=new WeakMap;function a(l){let f=s.render.frame,m=l.geometry,u=e.get(l,m);if(r.get(u)!==f&&(e.update(u),r.set(u,f)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==f&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,f))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==f&&(d.update(),r.set(d,f))}return u}function o(){r=new WeakMap}function c(l){let f=l.target;f.removeEventListener("dispose",c),i.releaseStatesOfObject(f),t.remove(f.instanceMatrix),f.instanceColor!==null&&t.remove(f.instanceColor)}return{update:a,dispose:o}}var bx={[fh]:"LINEAR_TONE_MAPPING",[dh]:"REINHARD_TONE_MAPPING",[ph]:"CINEON_TONE_MAPPING",[mh]:"ACES_FILMIC_TONE_MAPPING",[xh]:"AGX_TONE_MAPPING",[vh]:"NEUTRAL_TONE_MAPPING",[gh]:"CUSTOM_TONE_MAPPING"};function Sx(n,e,t,i,s,r){let a=new At(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=new vn;l.setAttribute("position",new sn([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute("uv",new sn([0,2,0,0,2,0],2));let f=new $o({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),m=new ft(l,f),u=new Yi(-1,1,1,-1,0,1),d=null,v=null,I=!1,g,h=null,b=[],C=!1;this.setSize=function(E,T){a.setSize(E,T),o!==null&&o.setSize(E,T),c!==null&&c.setSize(E,T);for(let R=0;R<b.length;R++){let L=b[R];L.setSize&&L.setSize(E,T)}},this.setEffects=function(E){b=E,C=b.length>0&&b[0].isRenderPass===!0;let T=a.width,R=a.height;b.length>0&&o===null&&(o=new At(T,R,{type:St,depthBuffer:!1,stencilBuffer:!1}),c=new At(T,R,{type:St,depthBuffer:!1,stencilBuffer:!1}));for(let L=0;L<b.length;L++){let M=b[L];M.setSize&&M.setSize(T,R)}},this.begin=function(E,T){if(I||E.toneMapping===Wn&&b.length===0)return!1;if(h=T,T!==null){let R=T.width,L=T.height;(a.width!==R||a.height!==L)&&this.setSize(R,L)}return C===!1&&E.setRenderTarget(a),g=E.toneMapping,E.toneMapping=Wn,!0},this.hasRenderPass=function(){return C},this.end=function(E,T){E.toneMapping=g,I=!0;let R=a,L=o;for(let M=0;M<b.length;M++){let A=b[M];A.enabled!==!1&&(A.render(E,L,R,T),A.needsSwap!==!1&&(R=L,L=L===o?c:o))}if(d!==E.outputColorSpace||v!==E.toneMapping){d=E.outputColorSpace,v=E.toneMapping,f.defines={},wt.getTransfer(d)===Ut&&(f.defines.SRGB_TRANSFER="");let M=bx[v];M&&(f.defines[M]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=R.texture,E.setRenderTarget(h),E.render(m,u),h=null,I=!1},this.isCompositing=function(){return I},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l.dispose(),f.dispose()}}var Ad=new In,Xh=new Pi(1,1),Rd=new da,Cd=new Wo,Id=new ya,ld=[],cd=[],hd=new Float32Array(16),ud=new Float32Array(9),fd=new Float32Array(4);function Gr(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=ld[s];if(r===void 0&&(r=new Float32Array(s),ld[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function ln(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function cn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function ec(n,e){let t=cd[e];t===void 0&&(t=new Int32Array(e),cd[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Ex(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Tx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ln(t,e))return;n.uniform2fv(this.addr,e),cn(t,e)}}function Ax(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(ln(t,e))return;n.uniform3fv(this.addr,e),cn(t,e)}}function Rx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ln(t,e))return;n.uniform4fv(this.addr,e),cn(t,e)}}function Cx(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(ln(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),cn(t,e)}else{if(ln(t,i))return;fd.set(i),n.uniformMatrix2fv(this.addr,!1,fd),cn(t,i)}}function Ix(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(ln(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),cn(t,e)}else{if(ln(t,i))return;ud.set(i),n.uniformMatrix3fv(this.addr,!1,ud),cn(t,i)}}function Px(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(ln(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),cn(t,e)}else{if(ln(t,i))return;hd.set(i),n.uniformMatrix4fv(this.addr,!1,hd),cn(t,i)}}function Lx(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Dx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ln(t,e))return;n.uniform2iv(this.addr,e),cn(t,e)}}function Fx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ln(t,e))return;n.uniform3iv(this.addr,e),cn(t,e)}}function Nx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ln(t,e))return;n.uniform4iv(this.addr,e),cn(t,e)}}function Ux(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function kx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ln(t,e))return;n.uniform2uiv(this.addr,e),cn(t,e)}}function Ox(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ln(t,e))return;n.uniform3uiv(this.addr,e),cn(t,e)}}function Bx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ln(t,e))return;n.uniform4uiv(this.addr,e),cn(t,e)}}function zx(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Xh.compareFunction=t.isReversedDepthBuffer()?Zl:Yl,r=Xh):r=Ad,t.setTexture2D(e||r,s)}function Hx(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Cd,s)}function Vx(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Id,s)}function Gx(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Rd,s)}function Wx(n){switch(n){case 5126:return Ex;case 35664:return Tx;case 35665:return Ax;case 35666:return Rx;case 35674:return Cx;case 35675:return Ix;case 35676:return Px;case 5124:case 35670:return Lx;case 35667:case 35671:return Dx;case 35668:case 35672:return Fx;case 35669:case 35673:return Nx;case 5125:return Ux;case 36294:return kx;case 36295:return Ox;case 36296:return Bx;case 35678:case 36198:case 36298:case 36306:case 35682:return zx;case 35679:case 36299:case 36307:return Hx;case 35680:case 36300:case 36308:case 36293:return Vx;case 36289:case 36303:case 36311:case 36292:return Gx}}function qx(n,e){n.uniform1fv(this.addr,e)}function Xx(n,e){let t=Gr(e,this.size,2);n.uniform2fv(this.addr,t)}function $x(n,e){let t=Gr(e,this.size,3);n.uniform3fv(this.addr,t)}function Yx(n,e){let t=Gr(e,this.size,4);n.uniform4fv(this.addr,t)}function Zx(n,e){let t=Gr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Jx(n,e){let t=Gr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Kx(n,e){let t=Gr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function jx(n,e){n.uniform1iv(this.addr,e)}function Qx(n,e){n.uniform2iv(this.addr,e)}function ev(n,e){n.uniform3iv(this.addr,e)}function tv(n,e){n.uniform4iv(this.addr,e)}function nv(n,e){n.uniform1uiv(this.addr,e)}function iv(n,e){n.uniform2uiv(this.addr,e)}function sv(n,e){n.uniform3uiv(this.addr,e)}function rv(n,e){n.uniform4uiv(this.addr,e)}function av(n,e,t){let i=this.cache,s=e.length,r=ec(t,s);ln(i,r)||(n.uniform1iv(this.addr,r),cn(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Xh:a=Ad;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function ov(n,e,t){let i=this.cache,s=e.length,r=ec(t,s);ln(i,r)||(n.uniform1iv(this.addr,r),cn(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Cd,r[a])}function lv(n,e,t){let i=this.cache,s=e.length,r=ec(t,s);ln(i,r)||(n.uniform1iv(this.addr,r),cn(i,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Id,r[a])}function cv(n,e,t){let i=this.cache,s=e.length,r=ec(t,s);ln(i,r)||(n.uniform1iv(this.addr,r),cn(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Rd,r[a])}function hv(n){switch(n){case 5126:return qx;case 35664:return Xx;case 35665:return $x;case 35666:return Yx;case 35674:return Zx;case 35675:return Jx;case 35676:return Kx;case 5124:case 35670:return jx;case 35667:case 35671:return Qx;case 35668:case 35672:return ev;case 35669:case 35673:return tv;case 5125:return nv;case 36294:return iv;case 36295:return sv;case 36296:return rv;case 35678:case 36198:case 36298:case 36306:case 35682:return av;case 35679:case 36299:case 36307:return ov;case 35680:case 36300:case 36308:case 36293:return lv;case 36289:case 36303:case 36311:case 36292:return cv}}var $h=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Wx(t.type)}},Yh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=hv(t.type)}},Zh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},Wh=/(\w+)(\])?(\[|\.)?/g;function dd(n,e){n.seq.push(e),n.map[e.id]=e}function uv(n,e,t){let i=n.name,s=i.length;for(Wh.lastIndex=0;;){let r=Wh.exec(i),a=Wh.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){dd(t,l===void 0?new $h(o,n,e):new Yh(o,n,e));break}else{let m=t.map[o];m===void 0&&(m=new Zh(o),dd(t,m)),t=m}}}var Hr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);uv(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function pd(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var fv=37297,dv=0;function pv(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var md=new lt;function mv(n){wt._getMatrix(md,wt.workingColorSpace,n);let e=`mat3( ${md.elements.map(t=>t.toFixed(4))} )`;switch(wt.getTransfer(n)){case ha:return[e,"LinearTransferOETF"];case Ut:return[e,"sRGBTransferOETF"];default:return it("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function gd(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+pv(n.getShaderSource(e),o)}else return r}function gv(n,e){let t=mv(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}var xv={[fh]:"Linear",[dh]:"Reinhard",[ph]:"Cineon",[mh]:"ACESFilmic",[xh]:"AgX",[vh]:"Neutral",[gh]:"Custom"};function vv(n,e){let t=xv[e];return t===void 0?(it("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Kl=new ie;function yv(){wt.getLuminanceCoefficients(Kl);let n=Kl.x.toFixed(4),e=Kl.y.toFixed(4),t=Kl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function _v(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Na).join(`
`)}function Mv(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function wv(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Na(n){return n!==""}function xd(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function vd(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var bv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Jh(n){return n.replace(bv,Ev)}var Sv=new Map;function Ev(n,e){let t=pt[e];if(t===void 0){let i=Sv.get(e);if(i!==void 0)t=pt[i],it('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return Jh(t)}var Tv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function yd(n){return n.replace(Tv,Av)}function Av(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function _d(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var Rv={[wa]:"SHADOWMAP_TYPE_PCF",[Fr]:"SHADOWMAP_TYPE_VSM"};function Cv(n){return Rv[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Iv={[ys]:"ENVMAP_TYPE_CUBE",[Ys]:"ENVMAP_TYPE_CUBE",[ba]:"ENVMAP_TYPE_CUBE_UV"};function Pv(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":Iv[n.envMapMode]||"ENVMAP_TYPE_CUBE"}var Lv={[Ys]:"ENVMAP_MODE_REFRACTION"};function Dv(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Lv[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Fv={[uh]:"ENVMAP_BLENDING_MULTIPLY",[kf]:"ENVMAP_BLENDING_MIX",[Of]:"ENVMAP_BLENDING_ADD"};function Nv(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Fv[n.combine]||"ENVMAP_BLENDING_NONE"}function Uv(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function kv(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=Cv(t),l=Pv(t),f=Dv(t),m=Nv(t),u=Uv(t),d=_v(t),v=Mv(r),I=s.createProgram(),g,h,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(Na).join(`
`),g.length>0&&(g+=`
`),h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(Na).join(`
`),h.length>0&&(h+=`
`)):(g=[_d(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Na).join(`
`),h=[_d(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+f:"",t.envMap?"#define "+m:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Wn?"#define TONE_MAPPING":"",t.toneMapping!==Wn?pt.tonemapping_pars_fragment:"",t.toneMapping!==Wn?vv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",pt.colorspace_pars_fragment,gv("linearToOutputTexel",t.outputColorSpace),yv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Na).join(`
`)),a=Jh(a),a=xd(a,t),a=vd(a,t),o=Jh(o),o=xd(o,t),o=vd(o,t),a=yd(a),o=yd(o),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,h=["#define varying in",t.glslVersion===La?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===La?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);let C=b+g+a,E=b+h+o,T=pd(s,s.VERTEX_SHADER,C),R=pd(s,s.FRAGMENT_SHADER,E);s.attachShader(I,T),s.attachShader(I,R),t.index0AttributeName!==void 0?s.bindAttribLocation(I,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(I,0,"position"),s.linkProgram(I);function L(y){if(n.debug.checkShaderErrors){let x=s.getProgramInfoLog(I)||"",S=s.getShaderInfoLog(T)||"",p=s.getShaderInfoLog(R)||"",w=x.trim(),P=S.trim(),D=p.trim(),F=!0,N=!0;if(s.getProgramParameter(I,s.LINK_STATUS)===!1)if(F=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,I,T,R);else{let k=gd(s,T,"vertex"),B=gd(s,R,"fragment");st("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(I,s.VALIDATE_STATUS)+`

Material Name: `+y.name+`
Material Type: `+y.type+`

Program Info Log: `+w+`
`+k+`
`+B)}else w!==""?it("WebGLProgram: Program Info Log:",w):(P===""||D==="")&&(N=!1);N&&(y.diagnostics={runnable:F,programLog:w,vertexShader:{log:P,prefix:g},fragmentShader:{log:D,prefix:h}})}s.deleteShader(T),s.deleteShader(R),M=new Hr(s,I),A=wv(s,I)}let M;this.getUniforms=function(){return M===void 0&&L(this),M};let A;this.getAttributes=function(){return A===void 0&&L(this),A};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(I,fv)),_},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(I),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=dv++,this.cacheKey=e,this.usedTimes=1,this.program=I,this.vertexShader=T,this.fragmentShader=R,this}var Ov=0,Kh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new jh(e),t.set(e,i)),i}},jh=class{constructor(e){this.id=Ov++,this.code=e,this.usedTimes=0}};function Bv(n){return n===Li||n===Ia||n===Pa}function zv(n,e,t,i,s,r){let a=new pa,o=new Kh,c=new Set,l=[],f=new Map,m=i.logarithmicDepthBuffer,u=i.precision,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(M){return c.add(M),M===0?"uv":`uv${M}`}function I(M,A,_,y,x,S){let p=y.fog,w=x.geometry,P=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?y.environment:null,D=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,F=e.get(M.envMap||P,D),N=F&&F.mapping===ba?F.image.height:null,k=d[M.type];M.precision!==null&&(u=i.getMaxPrecision(M.precision),u!==M.precision&&it("WebGLProgram.getParameters:",M.precision,"not supported, using",u,"instead."));let B=w.morphAttributes.position||w.morphAttributes.normal||w.morphAttributes.color,q=B!==void 0?B.length:0,V=0;w.morphAttributes.position!==void 0&&(V=1),w.morphAttributes.normal!==void 0&&(V=2),w.morphAttributes.color!==void 0&&(V=3);let G,Z,X,O;if(k){let It=Fi[k];G=It.vertexShader,Z=It.fragmentShader}else{G=M.vertexShader,Z=M.fragmentShader;let It=o.getVertexShaderStage(M),dt=o.getFragmentShaderStage(M);o.update(M,It,dt),X=It.id,O=dt.id}let W=n.getRenderTarget(),Y=n.state.buffers.depth.getReversed(),se=x.isInstancedMesh===!0,re=x.isBatchedMesh===!0,fe=!!M.map,be=!!M.matcap,ye=!!F,pe=!!M.aoMap,ve=!!M.lightMap,me=!!M.bumpMap&&M.wireframe===!1,_e=!!M.normalMap,Ee=!!M.displacementMap,oe=!!M.emissiveMap,Q=!!M.metalnessMap,we=!!M.roughnessMap,$=M.anisotropy>0,Fe=M.clearcoat>0,Ne=M.dispersion>0,H=M.retroreflectivity>0,U=M.iridescence>0,j=M.sheen>0,ne=M.transmission>0,ue=$&&!!M.anisotropyMap,Me=Fe&&!!M.clearcoatMap,Te=Fe&&!!M.clearcoatNormalMap,ce=Fe&&!!M.clearcoatRoughnessMap,de=U&&!!M.iridescenceMap,Pe=U&&!!M.iridescenceThicknessMap,ze=j&&!!M.sheenColorMap,Ie=j&&!!M.sheenRoughnessMap,Re=!!M.specularMap,qe=!!M.specularColorMap,$e=!!M.specularIntensityMap,je=ne&&!!M.transmissionMap,K=ne&&!!M.thicknessMap,Ae=!!M.gradientMap,he=!!M.alphaMap,Se=M.alphaTest>0,Ce=!!M.alphaHash,xe=!!M.extensions,Ze=Wn;M.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(Ze=n.toneMapping);let Xe={shaderID:k,shaderType:M.type,shaderName:M.name,vertexShader:G,fragmentShader:Z,defines:M.defines,customVertexShaderID:X,customFragmentShaderID:O,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:u,batching:re,batchingColor:re&&x._colorsTexture!==null,instancing:se,instancingColor:se&&x.instanceColor!==null,instancingMorph:se&&x.morphTexture!==null,outputColorSpace:W===null?n.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:wt.workingColorSpace,alphaToCoverage:!!M.alphaToCoverage,map:fe,matcap:be,envMap:ye,envMapMode:ye&&F.mapping,envMapCubeUVHeight:N,aoMap:pe,lightMap:ve,bumpMap:me,normalMap:_e,displacementMap:Ee,emissiveMap:oe,normalMapObjectSpace:_e&&M.normalMapType===Hf,normalMapTangentSpace:_e&&M.normalMapType===Th,packedNormalMap:_e&&M.normalMapType===Th&&Bv(M.normalMap.format),metalnessMap:Q,roughnessMap:we,anisotropy:$,anisotropyMap:ue,clearcoat:Fe,clearcoatMap:Me,clearcoatNormalMap:Te,clearcoatRoughnessMap:ce,dispersion:Ne,retroreflection:H,iridescence:U,iridescenceMap:de,iridescenceThicknessMap:Pe,sheen:j,sheenColorMap:ze,sheenRoughnessMap:Ie,specularMap:Re,specularColorMap:qe,specularIntensityMap:$e,transmission:ne,transmissionMap:je,thicknessMap:K,gradientMap:Ae,opaque:M.transparent===!1&&M.blending===Nr&&M.alphaToCoverage===!1,alphaMap:he,alphaTest:Se,alphaHash:Ce,combine:M.combine,mapUv:fe&&v(M.map.channel),aoMapUv:pe&&v(M.aoMap.channel),lightMapUv:ve&&v(M.lightMap.channel),bumpMapUv:me&&v(M.bumpMap.channel),normalMapUv:_e&&v(M.normalMap.channel),displacementMapUv:Ee&&v(M.displacementMap.channel),emissiveMapUv:oe&&v(M.emissiveMap.channel),metalnessMapUv:Q&&v(M.metalnessMap.channel),roughnessMapUv:we&&v(M.roughnessMap.channel),anisotropyMapUv:ue&&v(M.anisotropyMap.channel),clearcoatMapUv:Me&&v(M.clearcoatMap.channel),clearcoatNormalMapUv:Te&&v(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ce&&v(M.clearcoatRoughnessMap.channel),iridescenceMapUv:de&&v(M.iridescenceMap.channel),iridescenceThicknessMapUv:Pe&&v(M.iridescenceThicknessMap.channel),sheenColorMapUv:ze&&v(M.sheenColorMap.channel),sheenRoughnessMapUv:Ie&&v(M.sheenRoughnessMap.channel),specularMapUv:Re&&v(M.specularMap.channel),specularColorMapUv:qe&&v(M.specularColorMap.channel),specularIntensityMapUv:$e&&v(M.specularIntensityMap.channel),transmissionMapUv:je&&v(M.transmissionMap.channel),thicknessMapUv:K&&v(M.thicknessMap.channel),alphaMapUv:he&&v(M.alphaMap.channel),vertexTangents:!!w.attributes.tangent&&(_e||$),vertexNormals:!!w.attributes.normal,vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!w.attributes.color&&w.attributes.color.itemSize===4,pointsUvs:x.isPoints===!0&&!!w.attributes.uv&&(fe||he),fog:!!p,useFog:M.fog===!0,fogExp2:!!p&&p.isFogExp2,flatShading:M.wireframe===!1&&(M.flatShading===!0||w.attributes.normal===void 0&&_e===!1&&(M.isMeshLambertMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isMeshPhysicalMaterial)),sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:Y,skinning:x.isSkinnedMesh===!0,hasPositionAttribute:w.attributes.position!==void 0,morphTargets:w.morphAttributes.position!==void 0,morphNormals:w.morphAttributes.normal!==void 0,morphColors:w.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:V,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numLightProbeGrids:S.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&_.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ze,decodeVideoTexture:fe&&M.map.isVideoTexture===!0&&wt.getTransfer(M.map.colorSpace)===Ut,decodeVideoTextureEmissive:oe&&M.emissiveMap.isVideoTexture===!0&&wt.getTransfer(M.emissiveMap.colorSpace)===Ut,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===dn,flipSided:M.side===Pn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:xe&&M.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(xe&&M.extensions.multiDraw===!0||re)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Xe.vertexUv1s=c.has(1),Xe.vertexUv2s=c.has(2),Xe.vertexUv3s=c.has(3),c.clear(),Xe}function g(M){let A=[];if(M.shaderID?A.push(M.shaderID):(A.push(M.customVertexShaderID),A.push(M.customFragmentShaderID)),M.defines!==void 0)for(let _ in M.defines)A.push(_),A.push(M.defines[_]);return M.isRawShaderMaterial===!1&&(h(A,M),b(A,M),A.push(n.outputColorSpace)),A.push(M.customProgramCacheKey),A.join()}function h(M,A){M.push(A.precision),M.push(A.outputColorSpace),M.push(A.envMapMode),M.push(A.envMapCubeUVHeight),M.push(A.mapUv),M.push(A.alphaMapUv),M.push(A.lightMapUv),M.push(A.aoMapUv),M.push(A.bumpMapUv),M.push(A.normalMapUv),M.push(A.displacementMapUv),M.push(A.emissiveMapUv),M.push(A.metalnessMapUv),M.push(A.roughnessMapUv),M.push(A.anisotropyMapUv),M.push(A.clearcoatMapUv),M.push(A.clearcoatNormalMapUv),M.push(A.clearcoatRoughnessMapUv),M.push(A.iridescenceMapUv),M.push(A.iridescenceThicknessMapUv),M.push(A.sheenColorMapUv),M.push(A.sheenRoughnessMapUv),M.push(A.specularMapUv),M.push(A.specularColorMapUv),M.push(A.specularIntensityMapUv),M.push(A.transmissionMapUv),M.push(A.thicknessMapUv),M.push(A.combine),M.push(A.fogExp2),M.push(A.sizeAttenuation),M.push(A.morphTargetsCount),M.push(A.morphAttributeCount),M.push(A.numSunLights),M.push(A.numDirLights),M.push(A.numPointLights),M.push(A.numSpotLights),M.push(A.numSpotLightMaps),M.push(A.numHemiLights),M.push(A.numRectAreaLights),M.push(A.numSunLightShadows),M.push(A.numDirLightShadows),M.push(A.numPointLightShadows),M.push(A.numSpotLightShadows),M.push(A.numSpotLightShadowsWithMaps),M.push(A.numLightProbes),M.push(A.shadowMapType),M.push(A.toneMapping),M.push(A.numClippingPlanes),M.push(A.numClipIntersection),M.push(A.depthPacking)}function b(M,A){a.disableAll(),A.instancing&&a.enable(0),A.instancingColor&&a.enable(1),A.instancingMorph&&a.enable(2),A.matcap&&a.enable(3),A.envMap&&a.enable(4),A.normalMapObjectSpace&&a.enable(5),A.normalMapTangentSpace&&a.enable(6),A.clearcoat&&a.enable(7),A.iridescence&&a.enable(8),A.alphaTest&&a.enable(9),A.vertexColors&&a.enable(10),A.vertexAlphas&&a.enable(11),A.vertexUv1s&&a.enable(12),A.vertexUv2s&&a.enable(13),A.vertexUv3s&&a.enable(14),A.vertexTangents&&a.enable(15),A.anisotropy&&a.enable(16),A.alphaHash&&a.enable(17),A.batching&&a.enable(18),A.dispersion&&a.enable(19),A.retroreflection&&a.enable(24),A.batchingColor&&a.enable(20),A.gradientMap&&a.enable(21),A.packedNormalMap&&a.enable(22),A.vertexNormals&&a.enable(23),M.push(a.mask),a.disableAll(),A.fog&&a.enable(0),A.useFog&&a.enable(1),A.flatShading&&a.enable(2),A.logarithmicDepthBuffer&&a.enable(3),A.reversedDepthBuffer&&a.enable(4),A.skinning&&a.enable(5),A.morphTargets&&a.enable(6),A.morphNormals&&a.enable(7),A.morphColors&&a.enable(8),A.premultipliedAlpha&&a.enable(9),A.shadowMapEnabled&&a.enable(10),A.doubleSided&&a.enable(11),A.flipSided&&a.enable(12),A.useDepthPacking&&a.enable(13),A.dithering&&a.enable(14),A.transmission&&a.enable(15),A.sheen&&a.enable(16),A.opaque&&a.enable(17),A.pointsUvs&&a.enable(18),A.decodeVideoTexture&&a.enable(19),A.decodeVideoTextureEmissive&&a.enable(20),A.alphaToCoverage&&a.enable(21),A.numLightProbeGrids>0&&a.enable(22),A.hasPositionAttribute&&a.enable(23),M.push(a.mask)}function C(M){let A=d[M.type],_;if(A){let y=Fi[A];_=td.clone(y.uniforms)}else _=M.uniforms;return _}function E(M,A){let _=f.get(A);return _!==void 0?++_.usedTimes:(_=new kv(n,A,M,s),l.push(_),f.set(A,_)),_}function T(M){if(--M.usedTimes===0){let A=l.indexOf(M);l[A]=l[l.length-1],l.pop(),f.delete(M.cacheKey),M.destroy()}}function R(M){o.remove(M)}function L(){o.dispose()}return{getParameters:I,getProgramCacheKey:g,getUniforms:C,acquireProgram:E,releaseProgram:T,releaseShaderCache:R,programs:l,dispose:L}}function Hv(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,c){n.get(a)[o]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function Vv(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Md(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function wd(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function o(u,d,v,I,g,h){let b=n[e];return b===void 0?(b={id:u.id,object:u,geometry:d,material:v,materialVariant:a(u),groupOrder:I,renderOrder:u.renderOrder,z:g,group:h},n[e]=b):(b.id=u.id,b.object=u,b.geometry=d,b.material=v,b.materialVariant=a(u),b.groupOrder=I,b.renderOrder=u.renderOrder,b.z=g,b.group=h),e++,b}function c(u,d,v,I,g,h,b){b.reversedDepth===!0&&(g=-g);let C=o(u,d,v,I,g,h);v.transmission>0?i.push(C):v.transparent===!0?s.push(C):t.push(C)}function l(u,d,v,I,g,h){let b=o(u,d,v,I,g,h);v.transmission>0?i.unshift(b):v.transparent===!0?s.unshift(b):t.unshift(b)}function f(u,d){t.length>1&&t.sort(u||Vv),i.length>1&&i.sort(d||Md),s.length>1&&s.sort(d||Md)}function m(){for(let u=e,d=n.length;u<d;u++){let v=n[u];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:c,unshift:l,finish:m,sort:f}}function Gv(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new wd,n.set(i,[a])):s>=r.length?(a=new wd,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function Wv(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new ie,color:new gt};break;case"SpotLight":t={position:new ie,direction:new ie,color:new gt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new ie,color:new gt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new ie,skyColor:new gt,groundColor:new gt};break;case"RectAreaLight":t={color:new gt,position:new ie,halfWidth:new ie,halfHeight:new ie};break}return n[e.id]=t,t}}}function qv(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var Xv=0;function $v(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Yv(n){let e=new Wv,t=qv(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new ie);let s=new ie,r=new Jt,a=new Jt;function o(l){let f=0,m=0,u=0;for(let x=0;x<9;x++)i.probe[x].set(0,0,0);let d=0,v=0,I=0,g=0,h=0,b=0,C=0,E=0,T=0,R=0,L=0,M=0,A=0,_=0;l.sort($v);for(let x=0,S=l.length;x<S;x++){let p=l[x],w=p.color,P=p.intensity,D=p.distance,F=null;if(p.shadow&&p.shadow.map&&(p.shadow.map.texture.format===Li?F=p.shadow.map.texture:F=p.shadow.map.depthTexture||p.shadow.map.texture),p.isAmbientLight)f+=w.r*P,m+=w.g*P,u+=w.b*P;else if(p.isLightProbe){for(let N=0;N<9;N++)i.probe[N].addScaledVector(p.sh.coefficients[N],P);_++}else if(p.isSunLight){let N=e.get(p);if(N.color.copy(p.color).multiplyScalar(p.intensity),p.castShadow){let k=p.shadow,B=t.get(p);B.shadowIntensity=k.intensity,B.shadowBias=k.bias,B.shadowNormalBias=k.normalBias,B.shadowRadius=k.radius,B.shadowMapSize.copy(k.mapSize).multiply(k.getFrameExtents()),i.sunShadow[v]=B,i.sunShadowMap[v]=F;let q=k.getViewportCount();for(let V=0;V<q;V++)i.sunShadowMatrix[I+V]=k.getMatrix(V),i.sunShadowCascade[I+V]=k._cascadeData[V];I+=q,v++}i.sun[d]=N,d++}else if(p.isDirectionalLight){let N=e.get(p);if(N.color.copy(p.color).multiplyScalar(p.intensity),p.castShadow){let k=p.shadow,B=t.get(p);B.shadowIntensity=k.intensity,B.shadowBias=k.bias,B.shadowNormalBias=k.normalBias,B.shadowRadius=k.radius,B.shadowMapSize=k.mapSize,i.directionalShadow[g]=B,i.directionalShadowMap[g]=F,i.directionalShadowMatrix[g]=p.shadow.matrix,T++}i.directional[g]=N,g++}else if(p.isSpotLight){let N=e.get(p);N.position.setFromMatrixPosition(p.matrixWorld),N.color.copy(w).multiplyScalar(P),N.distance=D,N.coneCos=Math.cos(p.angle),N.penumbraCos=Math.cos(p.angle*(1-p.penumbra)),N.decay=p.decay,i.spot[b]=N;let k=p.shadow;if(p.map&&(i.spotLightMap[M]=p.map,M++,k.updateMatrices(p),p.castShadow&&A++),i.spotLightMatrix[b]=k.matrix,p.castShadow){let B=t.get(p);B.shadowIntensity=k.intensity,B.shadowBias=k.bias,B.shadowNormalBias=k.normalBias,B.shadowRadius=k.radius,B.shadowMapSize=k.mapSize,i.spotShadow[b]=B,i.spotShadowMap[b]=F,L++}b++}else if(p.isRectAreaLight){let N=e.get(p);N.color.copy(w).multiplyScalar(P),N.halfWidth.set(p.width*.5,0,0),N.halfHeight.set(0,p.height*.5,0),i.rectArea[C]=N,C++}else if(p.isPointLight){let N=e.get(p);if(N.color.copy(p.color).multiplyScalar(p.intensity),N.distance=p.distance,N.decay=p.decay,p.castShadow){let k=p.shadow,B=t.get(p);B.shadowIntensity=k.intensity,B.shadowBias=k.bias,B.shadowNormalBias=k.normalBias,B.shadowRadius=k.radius,B.shadowMapSize=k.mapSize,B.shadowCameraNear=k.camera.near,B.shadowCameraFar=k.camera.far,i.pointShadow[h]=B,i.pointShadowMap[h]=F,i.pointShadowMatrix[h]=p.shadow.matrix,R++}i.point[h]=N,h++}else if(p.isHemisphereLight){let N=e.get(p);N.skyColor.copy(p.color).multiplyScalar(P),N.groundColor.copy(p.groundColor).multiplyScalar(P),i.hemi[E]=N,E++}}C>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Be.LTC_FLOAT_1,i.rectAreaLTC2=Be.LTC_FLOAT_2):(i.rectAreaLTC1=Be.LTC_HALF_1,i.rectAreaLTC2=Be.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=m,i.ambient[2]=u;let y=i.hash;(y.sunLength!==d||y.directionalLength!==g||y.pointLength!==h||y.spotLength!==b||y.rectAreaLength!==C||y.hemiLength!==E||y.numSunShadows!==v||y.numDirectionalShadows!==T||y.numPointShadows!==R||y.numSpotShadows!==L||y.numSpotMaps!==M||y.numLightProbes!==_)&&(i.sun.length=d,i.directional.length=g,i.spot.length=b,i.rectArea.length=C,i.point.length=h,i.hemi.length=E,i.sunShadow.length=v,i.sunShadowMap.length=v,i.sunShadowMatrix.length=I,i.sunShadowCascade.length=I,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=R,i.pointShadowMap.length=R,i.pointShadowMatrix.length=R,i.spotShadow.length=L,i.spotShadowMap.length=L,i.spotLightMatrix.length=L+M-A,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=_,y.sunLength=d,y.directionalLength=g,y.pointLength=h,y.spotLength=b,y.rectAreaLength=C,y.hemiLength=E,y.numSunShadows=v,y.numDirectionalShadows=T,y.numPointShadows=R,y.numSpotShadows=L,y.numSpotMaps=M,y.numLightProbes=_,i.version=Xv++)}function c(l,f){let m=0,u=0,d=0,v=0,I=0,g=0,h=f.matrixWorldInverse;for(let b=0,C=l.length;b<C;b++){let E=l[b];if(E.isSunLight){let T=i.sun[m];T.direction.setFromMatrixPosition(E.matrixWorld),T.direction.transformDirection(h),m++}else if(E.isDirectionalLight){let T=i.directional[u];T.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(h),u++}else if(E.isSpotLight){let T=i.spot[v];T.position.setFromMatrixPosition(E.matrixWorld),T.position.applyMatrix4(h),T.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(h),v++}else if(E.isRectAreaLight){let T=i.rectArea[I];T.position.setFromMatrixPosition(E.matrixWorld),T.position.applyMatrix4(h),a.identity(),r.copy(E.matrixWorld),r.premultiply(h),a.extractRotation(r),T.halfWidth.set(E.width*.5,0,0),T.halfHeight.set(0,E.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),I++}else if(E.isPointLight){let T=i.point[d];T.position.setFromMatrixPosition(E.matrixWorld),T.position.applyMatrix4(h),d++}else if(E.isHemisphereLight){let T=i.hemi[g];T.direction.setFromMatrixPosition(E.matrixWorld),T.direction.transformDirection(h),g++}}}return{setup:o,setupView:c,state:i}}function bd(n){let e=new Yv(n),t=[],i=[],s=[];function r(u){m.camera=u,t.length=0,i.length=0,s.length=0}function a(u){t.push(u)}function o(u){i.push(u)}function c(u){s.push(u)}function l(){e.setup(t)}function f(u){e.setupView(t,u)}let m={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:m,setupLights:l,setupLightsView:f,pushLight:a,pushShadow:o,pushLightProbeGrid:c}}function Zv(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new bd(n),e.set(s,[o])):r>=a.length?(o=new bd(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var Jv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Kv=`uniform sampler2D shadow_pass;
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
}`,jv=[new ie(1,0,0),new ie(-1,0,0),new ie(0,1,0),new ie(0,-1,0),new ie(0,0,1),new ie(0,0,-1)],Qv=[new ie(0,-1,0),new ie(0,-1,0),new ie(0,0,1),new ie(0,0,-1),new ie(0,-1,0),new ie(0,-1,0)],Sd=new Jt,Fa=new ie,qh=new ie;function ey(n,e,t){let i=new va,s=new tt,r=new tt,a=new vt,o=new Yo,c=new Zo,l={},f=t.maxTextureSize,m={[xs]:Pn,[Pn]:xs,[dn]:dn},u=new bt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new tt},radius:{value:4}},vertexShader:Jv,fragmentShader:Kv}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let v=new vn;v.setAttribute("position",new xn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let I=new ft(v,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=wa;let h=this.type;this.render=function(R,L,M){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||R.length===0)return;this.type===Mf&&(it("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=wa);let A=n.getRenderTarget(),_=n.getActiveCubeFace(),y=n.getActiveMipmapLevel(),x=n.state;x.setBlending(Gt),x.buffers.depth.getReversed()===!0?x.buffers.color.setClear(0,0,0,0):x.buffers.color.setClear(1,1,1,1),x.buffers.depth.setTest(!0),x.setScissorTest(!1);let S=h!==this.type;S&&L.traverse(function(p){p.material&&(Array.isArray(p.material)?p.material.forEach(w=>w.needsUpdate=!0):p.material.needsUpdate=!0)});for(let p=0,w=R.length;p<w;p++){let P=R[p],D=P.shadow;if(D===void 0){it("WebGLShadowMap:",P,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;s.copy(D.mapSize);let F=D.getFrameExtents();s.multiply(F),r.copy(D.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/F.x),s.x=r.x*F.x,D.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/F.y),s.y=r.y*F.y,D.mapSize.y=r.y));let N=n.state.buffers.depth.getReversed();if(D.camera._reversedDepth=N,D.map===null||S===!0){if(D.map!==null&&(D.map.depthTexture!==null&&(D.map.depthTexture.dispose(),D.map.depthTexture=null),D.map.dispose()),this.type===Fr){if(P.isPointLight){it("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}D.map=new At(s.x,s.y,{format:Li,type:St,minFilter:mt,magFilter:mt,generateMipmaps:!1}),D.map.texture.name=P.name+".shadowMap",D.map.depthTexture=new Pi(s.x,s.y,Nn),D.map.depthTexture.name=P.name+".shadowMapDepth",D.map.depthTexture.format=Ri,D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=fn,D.map.depthTexture.magFilter=fn}else P.isPointLight?(D.map=new Vr(s.x),D.map.depthTexture=new Xo(s.x,Xn)):(D.map=new At(s.x,s.y),D.map.depthTexture=new Pi(s.x,s.y,Xn)),D.map.depthTexture.name=P.name+".shadowMap",D.map.depthTexture.format=Ri,this.type===wa?(D.map.depthTexture.compareFunction=N?Zl:Yl,D.map.depthTexture.minFilter=mt,D.map.depthTexture.magFilter=mt):(D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=fn,D.map.depthTexture.magFilter=fn);D.camera.updateProjectionMatrix()}D.map.isWebGLCubeRenderTarget!==!0&&(D.map.width!==s.x||D.map.height!==s.y)&&D.map.setSize(s.x,s.y);let k=D.map.isWebGLCubeRenderTarget?6:D.getViewportCount();P.isPointLight!==!0&&D.updateMatrices(P,M);for(let B=0;B<k;B++){let q=D.getCamera(B);if(P.isPointLight){let V=D.camera,G=D.matrix,Z=P.distance||V.far;Z!==V.far&&(V.far=Z,V.updateProjectionMatrix()),Fa.setFromMatrixPosition(P.matrixWorld),V.position.copy(Fa),qh.copy(V.position),qh.add(jv[B]),V.up.copy(Qv[B]),V.lookAt(qh),V.updateMatrixWorld(),G.makeTranslation(-Fa.x,-Fa.y,-Fa.z),Sd.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),D._frustum.setFromProjectionMatrix(Sd,V.coordinateSystem,V.reversedDepth)}if(D.map.isWebGLCubeRenderTarget)n.setRenderTarget(D.map,B),n.clear();else{B===0&&(n.setRenderTarget(D.map),n.clear());let V=D.getViewport(B);a.set(r.x*V.x,r.y*V.y,r.x*V.z,r.y*V.w),x.viewport(a)}i=D.getFrustum(B),E(L,M,q,P,this.type)}D.isPointLightShadow!==!0&&this.type===Fr&&b(D,M),D.needsUpdate=!1}h=this.type,g.needsUpdate=!1,n.setRenderTarget(A,_,y)};function b(R,L){let M=e.update(I);u.defines.VSM_SAMPLES!==R.blurSamples&&(u.defines.VSM_SAMPLES=R.blurSamples,d.defines.VSM_SAMPLES=R.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),R.mapPass===null?R.mapPass=new At(s.x,s.y,{format:Li,type:St}):(R.mapPass.width!==R.map.width||R.mapPass.height!==R.map.height)&&R.mapPass.setSize(R.map.width,R.map.height),u.uniforms.shadow_pass.value=R.map.depthTexture,u.uniforms.resolution.value.set(R.map.width,R.map.height),u.uniforms.radius.value=R.radius,n.setRenderTarget(R.mapPass),n.clear(),n.renderBufferDirect(L,null,M,u,I,null),d.uniforms.shadow_pass.value=R.mapPass.texture,d.uniforms.resolution.value.set(R.map.width,R.map.height),d.uniforms.radius.value=R.radius,n.setRenderTarget(R.map),n.clear(),n.renderBufferDirect(L,null,M,d,I,null)}function C(R,L,M,A){let _=null,y=M.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(y!==void 0)_=y;else if(_=M.isPointLight===!0?c:o,n.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0||L.alphaToCoverage===!0){let x=_.uuid,S=L.uuid,p=l[x];p===void 0&&(p={},l[x]=p);let w=p[S];w===void 0&&(w=_.clone(),p[S]=w,L.addEventListener("dispose",T)),_=w}if(_.visible=L.visible,_.wireframe=L.wireframe,A===Fr?_.side=L.shadowSide!==null?L.shadowSide:L.side:_.side=L.shadowSide!==null?L.shadowSide:m[L.side],_.alphaMap=L.alphaMap,_.alphaTest=L.alphaToCoverage===!0?.5:L.alphaTest,_.map=L.map,_.clipShadows=L.clipShadows,_.clippingPlanes=L.clippingPlanes,_.clipIntersection=L.clipIntersection,_.displacementMap=L.displacementMap,_.displacementScale=L.displacementScale,_.displacementBias=L.displacementBias,_.wireframeLinewidth=L.wireframeLinewidth,_.linewidth=L.linewidth,M.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let x=n.properties.get(_);x.light=M}return _}function E(R,L,M,A,_){if(R.visible===!1)return;if(R.layers.test(L.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&_===Fr)&&(!R.frustumCulled||R.intersectsFrustum(i))){R.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,R.matrixWorld);let S=e.update(R),p=R.material;if(Array.isArray(p)){let w=S.groups;for(let P=0,D=w.length;P<D;P++){let F=w[P],N=p[F.materialIndex];if(N&&N.visible){let k=C(R,N,A,_);R.onBeforeShadow(n,R,L,M,S,k,F),n.renderBufferDirect(M,null,S,k,R,F),R.onAfterShadow(n,R,L,M,S,k,F)}}}else if(p.visible){let w=C(R,p,A,_);R.onBeforeShadow(n,R,L,M,S,w,null),n.renderBufferDirect(M,null,S,w,R,null),R.onAfterShadow(n,R,L,M,S,w,null)}}let x=R.children;for(let S=0,p=x.length;S<p;S++)E(x[S],L,M,A,_)}function T(R){R.target.removeEventListener("dispose",T);for(let M in l){let A=l[M],_=R.target.uuid;_ in A&&(A[_].dispose(),delete A[_])}}}function ty(n,e){function t(){let K=!1,Ae=new vt,he=null,Se=new vt(0,0,0,0);return{setMask:function(Ce){he!==Ce&&!K&&(n.colorMask(Ce,Ce,Ce,Ce),he=Ce)},setLocked:function(Ce){K=Ce},setClear:function(Ce,xe,Ze,Xe,It){It===!0&&(Ce*=Xe,xe*=Xe,Ze*=Xe),Ae.set(Ce,xe,Ze,Xe),Se.equals(Ae)===!1&&(n.clearColor(Ce,xe,Ze,Xe),Se.copy(Ae))},reset:function(){K=!1,he=null,Se.set(-1,0,0,0)}}}function i(){let K=!1,Ae=!1,he=null,Se=null,Ce=null;return{setReversed:function(xe){if(Ae!==xe){let Ze=e.get("EXT_clip_control");xe?Ze.clipControlEXT(Ze.LOWER_LEFT_EXT,Ze.ZERO_TO_ONE_EXT):Ze.clipControlEXT(Ze.LOWER_LEFT_EXT,Ze.NEGATIVE_ONE_TO_ONE_EXT),Ae=xe;let Xe=Ce;Ce=null,this.setClear(Xe)}},getReversed:function(){return Ae},setTest:function(xe){xe?W(n.DEPTH_TEST):Y(n.DEPTH_TEST)},setMask:function(xe){he!==xe&&!K&&(n.depthMask(xe),he=xe)},setFunc:function(xe){if(Ae&&(xe=Qf[xe]),Se!==xe){switch(xe){case Lo:n.depthFunc(n.NEVER);break;case Do:n.depthFunc(n.ALWAYS);break;case Fo:n.depthFunc(n.LESS);break;case Er:n.depthFunc(n.LEQUAL);break;case No:n.depthFunc(n.EQUAL);break;case Uo:n.depthFunc(n.GEQUAL);break;case ko:n.depthFunc(n.GREATER);break;case Oo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Se=xe}},setLocked:function(xe){K=xe},setClear:function(xe){Ce!==xe&&(Ce=xe,Ae&&(xe=1-xe),n.clearDepth(xe))},reset:function(){K=!1,he=null,Se=null,Ce=null,Ae=!1}}}function s(){let K=!1,Ae=null,he=null,Se=null,Ce=null,xe=null,Ze=null,Xe=null,It=null;return{setTest:function(dt){K||(dt?W(n.STENCIL_TEST):Y(n.STENCIL_TEST))},setMask:function(dt){Ae!==dt&&!K&&(n.stencilMask(dt),Ae=dt)},setFunc:function(dt,an,mn){(he!==dt||Se!==an||Ce!==mn)&&(n.stencilFunc(dt,an,mn),he=dt,Se=an,Ce=mn)},setOp:function(dt,an,mn){(xe!==dt||Ze!==an||Xe!==mn)&&(n.stencilOp(dt,an,mn),xe=dt,Ze=an,Xe=mn)},setLocked:function(dt){K=dt},setClear:function(dt){It!==dt&&(n.clearStencil(dt),It=dt)},reset:function(){K=!1,Ae=null,he=null,Se=null,Ce=null,xe=null,Ze=null,Xe=null,It=null}}}let r=new t,a=new i,o=new s,c=new WeakMap,l=new WeakMap,f={},m={},u={},d=new WeakMap,v=[],I=null,g=!1,h=null,b=null,C=null,E=null,T=null,R=null,L=null,M=new gt(0,0,0),A=0,_=!1,y=null,x=null,S=null,p=null,w=null,P=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,F=0,N=n.getParameter(n.VERSION);N.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(N)[1]),D=F>=1):N.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),D=F>=2);let k=null,B={},q=n.getParameter(n.SCISSOR_BOX),V=n.getParameter(n.VIEWPORT),G=new vt().fromArray(q),Z=new vt().fromArray(V);function X(K,Ae,he,Se){let Ce=new Uint8Array(4),xe=n.createTexture();n.bindTexture(K,xe),n.texParameteri(K,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(K,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ze=0;Ze<he;Ze++)K===n.TEXTURE_3D||K===n.TEXTURE_2D_ARRAY?n.texImage3D(Ae,0,n.RGBA,1,1,Se,0,n.RGBA,n.UNSIGNED_BYTE,Ce):n.texImage2D(Ae+Ze,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ce);return xe}let O={};O[n.TEXTURE_2D]=X(n.TEXTURE_2D,n.TEXTURE_2D,1),O[n.TEXTURE_CUBE_MAP]=X(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),O[n.TEXTURE_2D_ARRAY]=X(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),O[n.TEXTURE_3D]=X(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),W(n.DEPTH_TEST),a.setFunc(Er),me(!1),_e(rh),W(n.CULL_FACE),pe(Gt);function W(K){f[K]!==!0&&(n.enable(K),f[K]=!0)}function Y(K){f[K]!==!1&&(n.disable(K),f[K]=!1)}function se(K,Ae){return u[K]!==Ae?(n.bindFramebuffer(K,Ae),u[K]=Ae,K===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=Ae),K===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=Ae),!0):!1}function re(K,Ae){let he=v,Se=!1;if(K){he=d.get(Ae),he===void 0&&(he=[],d.set(Ae,he));let Ce=K.textures;if(he.length!==Ce.length||he[0]!==n.COLOR_ATTACHMENT0){for(let xe=0,Ze=Ce.length;xe<Ze;xe++)he[xe]=n.COLOR_ATTACHMENT0+xe;he.length=Ce.length,Se=!0}}else he[0]!==n.BACK&&(he[0]=n.BACK,Se=!0);Se&&n.drawBuffers(he)}function fe(K){return I!==K?(n.useProgram(K),I=K,!0):!1}let be={[yi]:n.FUNC_ADD,[wf]:n.FUNC_SUBTRACT,[bf]:n.FUNC_REVERSE_SUBTRACT};be[Sf]=n.MIN,be[ll]=n.MAX;let ye={[Ef]:n.ZERO,[_i]:n.ONE,[Tf]:n.SRC_COLOR,[ch]:n.SRC_ALPHA,[Lf]:n.SRC_ALPHA_SATURATE,[If]:n.DST_COLOR,[Rf]:n.DST_ALPHA,[Af]:n.ONE_MINUS_SRC_COLOR,[hh]:n.ONE_MINUS_SRC_ALPHA,[Pf]:n.ONE_MINUS_DST_COLOR,[Cf]:n.ONE_MINUS_DST_ALPHA,[Df]:n.CONSTANT_COLOR,[Ff]:n.ONE_MINUS_CONSTANT_COLOR,[Nf]:n.CONSTANT_ALPHA,[Uf]:n.ONE_MINUS_CONSTANT_ALPHA};function pe(K,Ae,he,Se,Ce,xe,Ze,Xe,It,dt){if(K===Gt){g===!0&&(Y(n.BLEND),g=!1);return}if(g===!1&&(W(n.BLEND),g=!0),K!==vs){if(K!==h||dt!==_){if((b!==yi||T!==yi)&&(n.blendEquation(n.FUNC_ADD),b=yi,T=yi),dt)switch(K){case Nr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ah:n.blendFunc(n.ONE,n.ONE);break;case oh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case lh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:st("WebGLState: Invalid blending: ",K);break}else switch(K){case Nr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ah:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case oh:st("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case lh:st("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:st("WebGLState: Invalid blending: ",K);break}C=null,E=null,R=null,L=null,M.set(0,0,0),A=0,h=K,_=dt}return}Ce=Ce||Ae,xe=xe||he,Ze=Ze||Se,(Ae!==b||Ce!==T)&&(n.blendEquationSeparate(be[Ae],be[Ce]),b=Ae,T=Ce),(he!==C||Se!==E||xe!==R||Ze!==L)&&(n.blendFuncSeparate(ye[he],ye[Se],ye[xe],ye[Ze]),C=he,E=Se,R=xe,L=Ze),(Xe.equals(M)===!1||It!==A)&&(n.blendColor(Xe.r,Xe.g,Xe.b,It),M.copy(Xe),A=It),h=K,_=!1}function ve(K,Ae){K.side===dn?Y(n.CULL_FACE):W(n.CULL_FACE);let he=K.side===Pn;Ae&&(he=!he),me(he),K.blending===Nr&&K.transparent===!1?pe(Gt):pe(K.blending,K.blendEquation,K.blendSrc,K.blendDst,K.blendEquationAlpha,K.blendSrcAlpha,K.blendDstAlpha,K.blendColor,K.blendAlpha,K.premultipliedAlpha),a.setFunc(K.depthFunc),a.setTest(K.depthTest),a.setMask(K.depthWrite),r.setMask(K.colorWrite);let Se=K.stencilWrite;o.setTest(Se),Se&&(o.setMask(K.stencilWriteMask),o.setFunc(K.stencilFunc,K.stencilRef,K.stencilFuncMask),o.setOp(K.stencilFail,K.stencilZFail,K.stencilZPass)),oe(K.polygonOffset,K.polygonOffsetFactor,K.polygonOffsetUnits),K.alphaToCoverage===!0?W(n.SAMPLE_ALPHA_TO_COVERAGE):Y(n.SAMPLE_ALPHA_TO_COVERAGE)}function me(K){y!==K&&(K?n.frontFace(n.CW):n.frontFace(n.CCW),y=K)}function _e(K){K!==yf?(W(n.CULL_FACE),K!==x&&(K===rh?n.cullFace(n.BACK):K===_f?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Y(n.CULL_FACE),x=K}function Ee(K){K!==S&&(D&&n.lineWidth(K),S=K)}function oe(K,Ae,he){K?(W(n.POLYGON_OFFSET_FILL),(p!==Ae||w!==he)&&(p=Ae,w=he,a.getReversed()&&(Ae=-Ae),n.polygonOffset(Ae,he))):Y(n.POLYGON_OFFSET_FILL)}function Q(K){K?W(n.SCISSOR_TEST):Y(n.SCISSOR_TEST)}function we(K){K===void 0&&(K=n.TEXTURE0+P-1),k!==K&&(n.activeTexture(K),k=K)}function $(K,Ae,he){he===void 0&&(k===null?he=n.TEXTURE0+P-1:he=k);let Se=B[he];Se===void 0&&(Se={type:void 0,texture:void 0},B[he]=Se),(Se.type!==K||Se.texture!==Ae)&&(k!==he&&(n.activeTexture(he),k=he),n.bindTexture(K,Ae||O[K]),Se.type=K,Se.texture=Ae)}function Fe(){let K=B[k];K!==void 0&&K.type!==void 0&&(n.bindTexture(K.type,null),K.type=void 0,K.texture=void 0)}function Ne(){try{n.compressedTexImage2D(...arguments)}catch(K){st("WebGLState:",K)}}function H(){try{n.compressedTexImage3D(...arguments)}catch(K){st("WebGLState:",K)}}function U(){try{n.texSubImage2D(...arguments)}catch(K){st("WebGLState:",K)}}function j(){try{n.texSubImage3D(...arguments)}catch(K){st("WebGLState:",K)}}function ne(){try{n.compressedTexSubImage2D(...arguments)}catch(K){st("WebGLState:",K)}}function ue(){try{n.compressedTexSubImage3D(...arguments)}catch(K){st("WebGLState:",K)}}function Me(){try{n.texStorage2D(...arguments)}catch(K){st("WebGLState:",K)}}function Te(){try{n.texStorage3D(...arguments)}catch(K){st("WebGLState:",K)}}function ce(){try{n.texImage2D(...arguments)}catch(K){st("WebGLState:",K)}}function de(){try{n.texImage3D(...arguments)}catch(K){st("WebGLState:",K)}}function Pe(K){return m[K]!==void 0?m[K]:n.getParameter(K)}function ze(K,Ae){m[K]!==Ae&&(n.pixelStorei(K,Ae),m[K]=Ae)}function Ie(K){G.equals(K)===!1&&(n.scissor(K.x,K.y,K.z,K.w),G.copy(K))}function Re(K){Z.equals(K)===!1&&(n.viewport(K.x,K.y,K.z,K.w),Z.copy(K))}function qe(K,Ae){let he=l.get(Ae);he===void 0&&(he=new WeakMap,l.set(Ae,he));let Se=he.get(K);Se===void 0&&(Se=n.getUniformBlockIndex(Ae,K.name),he.set(K,Se))}function $e(K,Ae){let Se=l.get(Ae).get(K);c.get(Ae)!==Se&&(n.uniformBlockBinding(Ae,Se,K.__bindingPointIndex),c.set(Ae,Se))}function je(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),f={},m={},k=null,B={},u={},d=new WeakMap,v=[],I=null,g=!1,h=null,b=null,C=null,E=null,T=null,R=null,L=null,M=new gt(0,0,0),A=0,_=!1,y=null,x=null,S=null,p=null,w=null,G.set(0,0,n.canvas.width,n.canvas.height),Z.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:W,disable:Y,bindFramebuffer:se,drawBuffers:re,useProgram:fe,setBlending:pe,setMaterial:ve,setFlipSided:me,setCullFace:_e,setLineWidth:Ee,setPolygonOffset:oe,setScissorTest:Q,activeTexture:we,bindTexture:$,unbindTexture:Fe,compressedTexImage2D:Ne,compressedTexImage3D:H,texImage2D:ce,texImage3D:de,pixelStorei:ze,getParameter:Pe,updateUBOMapping:qe,uniformBlockBinding:$e,texStorage2D:Me,texStorage3D:Te,texSubImage2D:U,texSubImage3D:j,compressedTexSubImage2D:ne,compressedTexSubImage3D:ue,scissor:Ie,viewport:Re,reset:je}}function ny(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new tt,f=new WeakMap,m=new Set,u,d=new WeakMap,v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function I(H,U){return v?new OffscreenCanvas(H,U):fa("canvas")}function g(H,U,j){let ne=1,ue=Ne(H);if((ue.width>j||ue.height>j)&&(ne=j/Math.max(ue.width,ue.height)),ne<1)if(typeof HTMLImageElement<"u"&&H instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&H instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&H instanceof ImageBitmap||typeof VideoFrame<"u"&&H instanceof VideoFrame){let Me=Math.floor(ne*ue.width),Te=Math.floor(ne*ue.height);u===void 0&&(u=I(Me,Te));let ce=U?I(Me,Te):u;return ce.width=Me,ce.height=Te,ce.getContext("2d").drawImage(H,0,0,Me,Te),it("WebGLRenderer: Texture has been resized from ("+ue.width+"x"+ue.height+") to ("+Me+"x"+Te+")."),ce}else return"data"in H&&it("WebGLRenderer: Image in DataTexture is too big ("+ue.width+"x"+ue.height+")."),H;return H}function h(H){return H.generateMipmaps}function b(H){n.generateMipmap(H)}function C(H){return H.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:H.isWebGL3DRenderTarget?n.TEXTURE_3D:H.isWebGLArrayRenderTarget||H.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function E(H,U,j,ne,ue,Me=!1){if(H!==null){if(n[H]!==void 0)return n[H];it("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+H+"'")}let Te;ne&&(Te=e.get("EXT_texture_norm16"),Te||it("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ce=U;if(U===n.RED&&(j===n.FLOAT&&(ce=n.R32F),j===n.HALF_FLOAT&&(ce=n.R16F),j===n.UNSIGNED_BYTE&&(ce=n.R8),j===n.UNSIGNED_SHORT&&Te&&(ce=Te.R16_EXT),j===n.SHORT&&Te&&(ce=Te.R16_SNORM_EXT)),U===n.RED_INTEGER&&(j===n.UNSIGNED_BYTE&&(ce=n.R8UI),j===n.UNSIGNED_SHORT&&(ce=n.R16UI),j===n.UNSIGNED_INT&&(ce=n.R32UI),j===n.BYTE&&(ce=n.R8I),j===n.SHORT&&(ce=n.R16I),j===n.INT&&(ce=n.R32I)),U===n.RG&&(j===n.FLOAT&&(ce=n.RG32F),j===n.HALF_FLOAT&&(ce=n.RG16F),j===n.UNSIGNED_BYTE&&(ce=n.RG8),j===n.UNSIGNED_SHORT&&Te&&(ce=Te.RG16_EXT),j===n.SHORT&&Te&&(ce=Te.RG16_SNORM_EXT)),U===n.RG_INTEGER&&(j===n.UNSIGNED_BYTE&&(ce=n.RG8UI),j===n.UNSIGNED_SHORT&&(ce=n.RG16UI),j===n.UNSIGNED_INT&&(ce=n.RG32UI),j===n.BYTE&&(ce=n.RG8I),j===n.SHORT&&(ce=n.RG16I),j===n.INT&&(ce=n.RG32I)),U===n.RGB_INTEGER&&(j===n.UNSIGNED_BYTE&&(ce=n.RGB8UI),j===n.UNSIGNED_SHORT&&(ce=n.RGB16UI),j===n.UNSIGNED_INT&&(ce=n.RGB32UI),j===n.BYTE&&(ce=n.RGB8I),j===n.SHORT&&(ce=n.RGB16I),j===n.INT&&(ce=n.RGB32I)),U===n.RGBA_INTEGER&&(j===n.UNSIGNED_BYTE&&(ce=n.RGBA8UI),j===n.UNSIGNED_SHORT&&(ce=n.RGBA16UI),j===n.UNSIGNED_INT&&(ce=n.RGBA32UI),j===n.BYTE&&(ce=n.RGBA8I),j===n.SHORT&&(ce=n.RGBA16I),j===n.INT&&(ce=n.RGBA32I)),U===n.RGB&&(j===n.UNSIGNED_SHORT&&Te&&(ce=Te.RGB16_EXT),j===n.SHORT&&Te&&(ce=Te.RGB16_SNORM_EXT),j===n.UNSIGNED_INT_5_9_9_9_REV&&(ce=n.RGB9_E5),j===n.UNSIGNED_INT_10F_11F_11F_REV&&(ce=n.R11F_G11F_B10F)),U===n.RGBA){let de=Me?ha:wt.getTransfer(ue);j===n.FLOAT&&(ce=n.RGBA32F),j===n.HALF_FLOAT&&(ce=n.RGBA16F),j===n.UNSIGNED_BYTE&&(ce=de===Ut?n.SRGB8_ALPHA8:n.RGBA8),j===n.UNSIGNED_SHORT&&Te&&(ce=Te.RGBA16_EXT),j===n.SHORT&&Te&&(ce=Te.RGBA16_SNORM_EXT),j===n.UNSIGNED_SHORT_4_4_4_4&&(ce=n.RGBA4),j===n.UNSIGNED_SHORT_5_5_5_1&&(ce=n.RGB5_A1)}return(ce===n.R16F||ce===n.R32F||ce===n.RG16F||ce===n.RG32F||ce===n.RGBA16F||ce===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ce}function T(H,U){let j;return H?U===null||U===Xn||U===kr?j=n.DEPTH24_STENCIL8:U===Nn?j=n.DEPTH32F_STENCIL8:U===Ur&&(j=n.DEPTH24_STENCIL8,it("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):U===null||U===Xn||U===kr?j=n.DEPTH_COMPONENT24:U===Nn?j=n.DEPTH_COMPONENT32F:U===Ur&&(j=n.DEPTH_COMPONENT16),j}function R(H,U){return h(H)===!0||H.isFramebufferTexture&&H.minFilter!==fn&&H.minFilter!==mt?Math.log2(Math.max(U.width,U.height))+1:H.mipmaps!==void 0&&H.mipmaps.length>0?H.mipmaps.length:H.isCompressedTexture&&Array.isArray(H.image)?U.mipmaps.length:1}function L(H){let U=H.target;U.removeEventListener("dispose",L),A(U),U.isVideoTexture&&f.delete(U),U.isHTMLTexture&&m.delete(U)}function M(H){let U=H.target;U.removeEventListener("dispose",M),y(U)}function A(H){let U=i.get(H);if(U.__webglInit===void 0)return;let j=H.source,ne=d.get(j);if(ne){let ue=ne[U.__cacheKey];ue.usedTimes--,ue.usedTimes===0&&_(H),Object.keys(ne).length===0&&d.delete(j)}i.remove(H)}function _(H){let U=i.get(H);n.deleteTexture(U.__webglTexture);let j=H.source,ne=d.get(j);delete ne[U.__cacheKey],a.memory.textures--}function y(H){let U=i.get(H);if(H.depthTexture&&(H.depthTexture.dispose(),i.remove(H.depthTexture)),H.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(U.__webglFramebuffer[ne]))for(let ue=0;ue<U.__webglFramebuffer[ne].length;ue++)n.deleteFramebuffer(U.__webglFramebuffer[ne][ue]);else n.deleteFramebuffer(U.__webglFramebuffer[ne]);U.__webglDepthbuffer&&n.deleteRenderbuffer(U.__webglDepthbuffer[ne])}else{if(Array.isArray(U.__webglFramebuffer))for(let ne=0;ne<U.__webglFramebuffer.length;ne++)n.deleteFramebuffer(U.__webglFramebuffer[ne]);else n.deleteFramebuffer(U.__webglFramebuffer);if(U.__webglDepthbuffer&&n.deleteRenderbuffer(U.__webglDepthbuffer),U.__webglMultisampledFramebuffer&&n.deleteFramebuffer(U.__webglMultisampledFramebuffer),U.__webglColorRenderbuffer)for(let ne=0;ne<U.__webglColorRenderbuffer.length;ne++)U.__webglColorRenderbuffer[ne]&&n.deleteRenderbuffer(U.__webglColorRenderbuffer[ne]);U.__webglDepthRenderbuffer&&n.deleteRenderbuffer(U.__webglDepthRenderbuffer)}let j=H.textures;for(let ne=0,ue=j.length;ne<ue;ne++){let Me=i.get(j[ne]);Me.__webglTexture&&(n.deleteTexture(Me.__webglTexture),a.memory.textures--),i.remove(j[ne])}i.remove(H)}let x=0;function S(){x=0}function p(){return x}function w(H){x=H}function P(){let H=x;return H>=s.maxTextures&&it("WebGLTextures: Trying to use "+(H+1)+" texture units while this GPU supports only "+s.maxTextures),x+=1,H}function D(H){let U=[];return U.push(H.wrapS),U.push(H.wrapT),U.push(H.wrapR||0),U.push(H.magFilter),U.push(H.minFilter),U.push(H.anisotropy),U.push(H.internalFormat),U.push(H.format),U.push(H.type),U.push(H.generateMipmaps),U.push(H.premultiplyAlpha),U.push(H.flipY),U.push(H.unpackAlignment),U.push(H.colorSpace),U.join()}function F(H,U){let j=i.get(H);if(H.isVideoTexture&&$(H),H.isRenderTargetTexture===!1&&H.isExternalTexture!==!0&&H.version>0&&j.__version!==H.version){let ne=H.image;if(ne===null)it("WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)it("WebGLRenderer: Texture marked for update but image is incomplete");else{Y(j,H,U);return}}else H.isExternalTexture&&(j.__webglTexture=H.sourceTexture?H.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,j.__webglTexture,n.TEXTURE0+U)}function N(H,U){let j=i.get(H);if(H.isRenderTargetTexture===!1&&H.version>0&&j.__version!==H.version){Y(j,H,U);return}else H.isExternalTexture&&(j.__webglTexture=H.sourceTexture?H.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,j.__webglTexture,n.TEXTURE0+U)}function k(H,U){let j=i.get(H);if(H.isRenderTargetTexture===!1&&H.version>0&&j.__version!==H.version){Y(j,H,U);return}t.bindTexture(n.TEXTURE_3D,j.__webglTexture,n.TEXTURE0+U)}function B(H,U){let j=i.get(H);if(H.isCubeDepthTexture!==!0&&H.version>0&&j.__version!==H.version){se(j,H,U);return}t.bindTexture(n.TEXTURE_CUBE_MAP,j.__webglTexture,n.TEXTURE0+U)}let q={[Bo]:n.REPEAT,[Ai]:n.CLAMP_TO_EDGE,[zo]:n.MIRRORED_REPEAT},V={[fn]:n.NEAREST,[Bf]:n.NEAREST_MIPMAP_NEAREST,[Sa]:n.NEAREST_MIPMAP_LINEAR,[mt]:n.LINEAR,[ul]:n.LINEAR_MIPMAP_NEAREST,[pn]:n.LINEAR_MIPMAP_LINEAR},G={[Gf]:n.NEVER,[Yf]:n.ALWAYS,[Wf]:n.LESS,[Yl]:n.LEQUAL,[qf]:n.EQUAL,[Zl]:n.GEQUAL,[Xf]:n.GREATER,[$f]:n.NOTEQUAL};function Z(H,U){if(U.type===Nn&&e.has("OES_texture_float_linear")===!1&&(U.magFilter===mt||U.magFilter===ul||U.magFilter===Sa||U.magFilter===pn||U.minFilter===mt||U.minFilter===ul||U.minFilter===Sa||U.minFilter===pn)&&it("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(H,n.TEXTURE_WRAP_S,q[U.wrapS]),n.texParameteri(H,n.TEXTURE_WRAP_T,q[U.wrapT]),(H===n.TEXTURE_3D||H===n.TEXTURE_2D_ARRAY)&&n.texParameteri(H,n.TEXTURE_WRAP_R,q[U.wrapR]),n.texParameteri(H,n.TEXTURE_MAG_FILTER,V[U.magFilter]),n.texParameteri(H,n.TEXTURE_MIN_FILTER,V[U.minFilter]),U.compareFunction&&(n.texParameteri(H,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(H,n.TEXTURE_COMPARE_FUNC,G[U.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(U.magFilter===fn||U.minFilter!==Sa&&U.minFilter!==pn||U.type===Nn&&e.has("OES_texture_float_linear")===!1)return;if(U.anisotropy>1||i.get(U).__currentAnisotropy){let j=e.get("EXT_texture_filter_anisotropic");n.texParameterf(H,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(U.anisotropy,s.getMaxAnisotropy())),i.get(U).__currentAnisotropy=U.anisotropy}}}function X(H,U){let j=!1;H.__webglInit===void 0&&(H.__webglInit=!0,U.addEventListener("dispose",L));let ne=U.source,ue=d.get(ne);ue===void 0&&(ue={},d.set(ne,ue));let Me=D(U);if(Me!==H.__cacheKey){ue[Me]===void 0&&(ue[Me]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,j=!0),ue[Me].usedTimes++;let Te=ue[H.__cacheKey];Te!==void 0&&(ue[H.__cacheKey].usedTimes--,Te.usedTimes===0&&_(U)),H.__cacheKey=Me,H.__webglTexture=ue[Me].texture}return j}function O(H,U,j){return Math.floor(Math.floor(H/j)/U)}function W(H,U,j,ne){let Me=H.updateRanges;if(Me.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,U.width,U.height,j,ne,U.data);else{Me.sort((ze,Ie)=>ze.start-Ie.start);let Te=0;for(let ze=1;ze<Me.length;ze++){let Ie=Me[Te],Re=Me[ze],qe=Ie.start+Ie.count,$e=O(Re.start,U.width,4),je=O(Ie.start,U.width,4);Re.start<=qe+1&&$e===je&&O(Re.start+Re.count-1,U.width,4)===$e?Ie.count=Math.max(Ie.count,Re.start+Re.count-Ie.start):(++Te,Me[Te]=Re)}Me.length=Te+1;let ce=t.getParameter(n.UNPACK_ROW_LENGTH),de=t.getParameter(n.UNPACK_SKIP_PIXELS),Pe=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,U.width);for(let ze=0,Ie=Me.length;ze<Ie;ze++){let Re=Me[ze],qe=Math.floor(Re.start/4),$e=Math.ceil(Re.count/4),je=qe%U.width,K=Math.floor(qe/U.width),Ae=$e,he=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,je),t.pixelStorei(n.UNPACK_SKIP_ROWS,K),t.texSubImage2D(n.TEXTURE_2D,0,je,K,Ae,he,j,ne,U.data)}H.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,ce),t.pixelStorei(n.UNPACK_SKIP_PIXELS,de),t.pixelStorei(n.UNPACK_SKIP_ROWS,Pe)}}function Y(H,U,j){let ne=n.TEXTURE_2D;(U.isDataArrayTexture||U.isCompressedArrayTexture)&&(ne=n.TEXTURE_2D_ARRAY),U.isData3DTexture&&(ne=n.TEXTURE_3D);let ue=X(H,U),Me=U.source;t.bindTexture(ne,H.__webglTexture,n.TEXTURE0+j);let Te=i.get(Me);if(Me.version!==Te.__version||ue===!0){if(t.activeTexture(n.TEXTURE0+j),(typeof ImageBitmap<"u"&&U.image instanceof ImageBitmap)===!1){let he=wt.getPrimaries(wt.workingColorSpace),Se=U.colorSpace===ri?null:wt.getPrimaries(U.colorSpace),Ce=U.colorSpace===ri||he===Se?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,U.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ce)}t.pixelStorei(n.UNPACK_ALIGNMENT,U.unpackAlignment);let de=g(U.image,!1,s.maxTextureSize);de=Fe(U,de);let Pe=r.convert(U.format,U.colorSpace),ze=r.convert(U.type),Ie=E(U.internalFormat,Pe,ze,U.normalized,U.colorSpace,U.isVideoTexture);Z(ne,U);let Re,qe=U.mipmaps,$e=U.isVideoTexture!==!0,je=Te.__version===void 0||ue===!0,K=Me.dataReady,Ae=R(U,de);if(U.isDepthTexture)Ie=T(U.format===_s,U.type),je&&($e?t.texStorage2D(n.TEXTURE_2D,1,Ie,de.width,de.height):t.texImage2D(n.TEXTURE_2D,0,Ie,de.width,de.height,0,Pe,ze,null));else if(U.isDataTexture)if(qe.length>0){$e&&je&&t.texStorage2D(n.TEXTURE_2D,Ae,Ie,qe[0].width,qe[0].height);for(let he=0,Se=qe.length;he<Se;he++)Re=qe[he],$e?K&&t.texSubImage2D(n.TEXTURE_2D,he,0,0,Re.width,Re.height,Pe,ze,Re.data):t.texImage2D(n.TEXTURE_2D,he,Ie,Re.width,Re.height,0,Pe,ze,Re.data);U.generateMipmaps=!1}else $e?(je&&t.texStorage2D(n.TEXTURE_2D,Ae,Ie,de.width,de.height),K&&W(U,de,Pe,ze)):t.texImage2D(n.TEXTURE_2D,0,Ie,de.width,de.height,0,Pe,ze,de.data);else if(U.isCompressedTexture)if(U.isCompressedArrayTexture){$e&&je&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ae,Ie,qe[0].width,qe[0].height,de.depth);for(let he=0,Se=qe.length;he<Se;he++)if(Re=qe[he],U.format!==on)if(Pe!==null)if($e){if(K)if(U.layerUpdates.size>0){let Ce=Fh(Re.width,Re.height,U.format,U.type);for(let xe of U.layerUpdates){let Ze=Re.data.subarray(xe*Ce/Re.data.BYTES_PER_ELEMENT,(xe+1)*Ce/Re.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,he,0,0,xe,Re.width,Re.height,1,Pe,Ze)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,he,0,0,0,Re.width,Re.height,de.depth,Pe,Re.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,he,Ie,Re.width,Re.height,de.depth,0,Re.data,0,0);else it("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else $e?K&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,he,0,0,0,Re.width,Re.height,de.depth,Pe,ze,Re.data):t.texImage3D(n.TEXTURE_2D_ARRAY,he,Ie,Re.width,Re.height,de.depth,0,Pe,ze,Re.data);U.layerUpdates.size>0&&U.clearLayerUpdates()}else{$e&&je&&t.texStorage2D(n.TEXTURE_2D,Ae,Ie,qe[0].width,qe[0].height);for(let he=0,Se=qe.length;he<Se;he++)Re=qe[he],U.format!==on?Pe!==null?$e?K&&t.compressedTexSubImage2D(n.TEXTURE_2D,he,0,0,Re.width,Re.height,Pe,Re.data):t.compressedTexImage2D(n.TEXTURE_2D,he,Ie,Re.width,Re.height,0,Re.data):it("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):$e?K&&t.texSubImage2D(n.TEXTURE_2D,he,0,0,Re.width,Re.height,Pe,ze,Re.data):t.texImage2D(n.TEXTURE_2D,he,Ie,Re.width,Re.height,0,Pe,ze,Re.data)}else if(U.isDataArrayTexture)if($e){if(je&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ae,Ie,de.width,de.height,de.depth),K)if(U.layerUpdates.size>0){let he=Fh(de.width,de.height,U.format,U.type);for(let Se of U.layerUpdates){let Ce=de.data.subarray(Se*he/de.data.BYTES_PER_ELEMENT,(Se+1)*he/de.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Se,de.width,de.height,1,Pe,ze,Ce)}U.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,de.width,de.height,de.depth,Pe,ze,de.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ie,de.width,de.height,de.depth,0,Pe,ze,de.data);else if(U.isData3DTexture)$e?(je&&t.texStorage3D(n.TEXTURE_3D,Ae,Ie,de.width,de.height,de.depth),K&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,de.width,de.height,de.depth,Pe,ze,de.data)):t.texImage3D(n.TEXTURE_3D,0,Ie,de.width,de.height,de.depth,0,Pe,ze,de.data);else if(U.isFramebufferTexture){if(je)if($e)t.texStorage2D(n.TEXTURE_2D,Ae,Ie,de.width,de.height);else{let he=de.width,Se=de.height;for(let Ce=0;Ce<Ae;Ce++)t.texImage2D(n.TEXTURE_2D,Ce,Ie,he,Se,0,Pe,ze,null),he>>=1,Se>>=1}}else if(U.isHTMLTexture){if("texElementImage2D"in n){let he=n.canvas;if(he.hasAttribute("layoutsubtree")||he.setAttribute("layoutsubtree","true"),de.parentNode!==he){he.appendChild(de),m.add(U),he.onpaint=Se=>{let Ce=Se.changedElements;for(let xe of m)Ce.includes(xe.image)&&(xe.needsUpdate=!0)},he.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,de);else{let Ce=n.RGBA,xe=n.RGBA,Ze=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Ce,xe,Ze,de)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(qe.length>0){if($e&&je){let he=Ne(qe[0]);t.texStorage2D(n.TEXTURE_2D,Ae,Ie,he.width,he.height)}for(let he=0,Se=qe.length;he<Se;he++)Re=qe[he],$e?K&&t.texSubImage2D(n.TEXTURE_2D,he,0,0,Pe,ze,Re):t.texImage2D(n.TEXTURE_2D,he,Ie,Pe,ze,Re);U.generateMipmaps=!1}else if($e){if(je){let he=Ne(de);t.texStorage2D(n.TEXTURE_2D,Ae,Ie,he.width,he.height)}K&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Pe,ze,de)}else t.texImage2D(n.TEXTURE_2D,0,Ie,Pe,ze,de);h(U)&&b(ne),Te.__version=Me.version,U.onUpdate&&U.onUpdate(U)}H.__version=U.version}function se(H,U,j){if(U.image.length!==6)return;let ne=X(H,U),ue=U.source;t.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+j);let Me=i.get(ue);if(ue.version!==Me.__version||ne===!0){t.activeTexture(n.TEXTURE0+j);let Te=wt.getPrimaries(wt.workingColorSpace),ce=U.colorSpace===ri?null:wt.getPrimaries(U.colorSpace),de=U.colorSpace===ri||Te===ce?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,U.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,U.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,de);let Pe=U.isCompressedTexture||U.image[0].isCompressedTexture,ze=U.image[0]&&U.image[0].isDataTexture,Ie=[];for(let xe=0;xe<6;xe++)!Pe&&!ze?Ie[xe]=g(U.image[xe],!0,s.maxCubemapSize):Ie[xe]=ze?U.image[xe].image:U.image[xe],Ie[xe]=Fe(U,Ie[xe]);let Re=Ie[0],qe=r.convert(U.format,U.colorSpace),$e=r.convert(U.type),je=E(U.internalFormat,qe,$e,U.normalized,U.colorSpace),K=U.isVideoTexture!==!0,Ae=Me.__version===void 0||ne===!0,he=ue.dataReady,Se=R(U,Re);Z(n.TEXTURE_CUBE_MAP,U);let Ce;if(Pe){K&&Ae&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Se,je,Re.width,Re.height);for(let xe=0;xe<6;xe++){Ce=Ie[xe].mipmaps;for(let Ze=0;Ze<Ce.length;Ze++){let Xe=Ce[Ze];U.format!==on?qe!==null?K?he&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ze,0,0,Xe.width,Xe.height,qe,Xe.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ze,je,Xe.width,Xe.height,0,Xe.data):it("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):K?he&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ze,0,0,Xe.width,Xe.height,qe,$e,Xe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ze,je,Xe.width,Xe.height,0,qe,$e,Xe.data)}}}else{if(Ce=U.mipmaps,K&&Ae){Ce.length>0&&Se++;let xe=Ne(Ie[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Se,je,xe.width,xe.height)}for(let xe=0;xe<6;xe++)if(ze){K?he&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,Ie[xe].width,Ie[xe].height,qe,$e,Ie[xe].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,je,Ie[xe].width,Ie[xe].height,0,qe,$e,Ie[xe].data);for(let Ze=0;Ze<Ce.length;Ze++){let It=Ce[Ze].image[xe].image;K?he&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ze+1,0,0,It.width,It.height,qe,$e,It.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ze+1,je,It.width,It.height,0,qe,$e,It.data)}}else{K?he&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,qe,$e,Ie[xe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,je,qe,$e,Ie[xe]);for(let Ze=0;Ze<Ce.length;Ze++){let Xe=Ce[Ze];K?he&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ze+1,0,0,qe,$e,Xe.image[xe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ze+1,je,qe,$e,Xe.image[xe])}}}h(U)&&b(n.TEXTURE_CUBE_MAP),Me.__version=ue.version,U.onUpdate&&U.onUpdate(U)}H.__version=U.version}function re(H,U,j,ne,ue,Me){let Te=r.convert(j.format,j.colorSpace),ce=r.convert(j.type),de=E(j.internalFormat,Te,ce,j.normalized,j.colorSpace),Pe=i.get(U),ze=i.get(j);if(ze.__renderTarget=U,!Pe.__hasExternalTextures){let Ie=Math.max(1,U.width>>Me),Re=Math.max(1,U.height>>Me);ue===n.TEXTURE_3D||ue===n.TEXTURE_2D_ARRAY?t.texImage3D(ue,Me,de,Ie,Re,U.depth,0,Te,ce,null):t.texImage2D(ue,Me,de,Ie,Re,0,Te,ce,null)}t.bindFramebuffer(n.FRAMEBUFFER,H),we(U)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ne,ue,ze.__webglTexture,0,Q(U)):(ue===n.TEXTURE_2D||ue>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ue<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ne,ue,ze.__webglTexture,Me),t.bindFramebuffer(n.FRAMEBUFFER,null)}function fe(H,U,j){if(n.bindRenderbuffer(n.RENDERBUFFER,H),U.depthBuffer){let ne=U.depthTexture,ue=ne&&ne.isDepthTexture?ne.type:null,Me=T(U.stencilBuffer,ue),Te=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;we(U)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Q(U),Me,U.width,U.height):j?n.renderbufferStorageMultisample(n.RENDERBUFFER,Q(U),Me,U.width,U.height):n.renderbufferStorage(n.RENDERBUFFER,Me,U.width,U.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Te,n.RENDERBUFFER,H)}else{let ne=U.textures;for(let ue=0;ue<ne.length;ue++){let Me=ne[ue],Te=r.convert(Me.format,Me.colorSpace),ce=r.convert(Me.type),de=E(Me.internalFormat,Te,ce,Me.normalized,Me.colorSpace);we(U)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Q(U),de,U.width,U.height):j?n.renderbufferStorageMultisample(n.RENDERBUFFER,Q(U),de,U.width,U.height):n.renderbufferStorage(n.RENDERBUFFER,de,U.width,U.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function be(H,U,j){let ne=U.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,H),!(U.depthTexture&&U.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ue=i.get(U.depthTexture);if(ue.__renderTarget=U,(!ue.__webglTexture||U.depthTexture.image.width!==U.width||U.depthTexture.image.height!==U.height)&&(U.depthTexture.image.width=U.width,U.depthTexture.image.height=U.height,U.depthTexture.needsUpdate=!0),ne){if(ue.__webglInit===void 0&&(ue.__webglInit=!0,U.depthTexture.addEventListener("dispose",L)),ue.__webglTexture===void 0){ue.__webglTexture=n.createTexture(),t.bindTexture(n.TEXTURE_CUBE_MAP,ue.__webglTexture),Z(n.TEXTURE_CUBE_MAP,U.depthTexture);let Pe=r.convert(U.depthTexture.format),ze=r.convert(U.depthTexture.type),Ie;U.depthTexture.format===Ri?Ie=n.DEPTH_COMPONENT24:U.depthTexture.format===_s&&(Ie=n.DEPTH24_STENCIL8);for(let Re=0;Re<6;Re++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,Ie,U.width,U.height,0,Pe,ze,null)}}else F(U.depthTexture,0);let Me=ue.__webglTexture,Te=Q(U),ce=ne?n.TEXTURE_CUBE_MAP_POSITIVE_X+j:n.TEXTURE_2D,de=U.depthTexture.format===_s?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(U.depthTexture.format===Ri)we(U)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,de,ce,Me,0,Te):n.framebufferTexture2D(n.FRAMEBUFFER,de,ce,Me,0);else if(U.depthTexture.format===_s)we(U)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,de,ce,Me,0,Te):n.framebufferTexture2D(n.FRAMEBUFFER,de,ce,Me,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ye(H){let U=i.get(H),j=H.isWebGLCubeRenderTarget===!0;if(U.__boundDepthTexture!==H.depthTexture){let ne=H.depthTexture;if(U.__depthDisposeCallback&&U.__depthDisposeCallback(),ne){let ue=()=>{delete U.__boundDepthTexture,delete U.__depthDisposeCallback,ne.removeEventListener("dispose",ue)};ne.addEventListener("dispose",ue),U.__depthDisposeCallback=ue}U.__boundDepthTexture=ne}if(H.depthTexture&&!U.__autoAllocateDepthBuffer)if(j)for(let ne=0;ne<6;ne++)be(U.__webglFramebuffer[ne],H,ne);else{let ne=H.texture.mipmaps;ne&&ne.length>0?be(U.__webglFramebuffer[0],H,0):be(U.__webglFramebuffer,H,0)}else if(j){U.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)if(t.bindFramebuffer(n.FRAMEBUFFER,U.__webglFramebuffer[ne]),U.__webglDepthbuffer[ne]===void 0)U.__webglDepthbuffer[ne]=n.createRenderbuffer(),fe(U.__webglDepthbuffer[ne],H,!1);else{let ue=H.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Me=U.__webglDepthbuffer[ne];n.bindRenderbuffer(n.RENDERBUFFER,Me),n.framebufferRenderbuffer(n.FRAMEBUFFER,ue,n.RENDERBUFFER,Me)}}else{let ne=H.texture.mipmaps;if(ne&&ne.length>0?t.bindFramebuffer(n.FRAMEBUFFER,U.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,U.__webglFramebuffer),U.__webglDepthbuffer===void 0)U.__webglDepthbuffer=n.createRenderbuffer(),fe(U.__webglDepthbuffer,H,!1);else{let ue=H.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Me=U.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Me),n.framebufferRenderbuffer(n.FRAMEBUFFER,ue,n.RENDERBUFFER,Me)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function pe(H,U,j){let ne=i.get(H);U!==void 0&&re(ne.__webglFramebuffer,H,H.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),j!==void 0&&ye(H)}function ve(H){let U=H.texture,j=i.get(H),ne=i.get(U);H.addEventListener("dispose",M);let ue=H.textures,Me=H.isWebGLCubeRenderTarget===!0,Te=ue.length>1;if(Te||(ne.__webglTexture===void 0&&(ne.__webglTexture=n.createTexture()),ne.__version=U.version,a.memory.textures++),Me){j.__webglFramebuffer=[];for(let ce=0;ce<6;ce++)if(U.mipmaps&&U.mipmaps.length>0){j.__webglFramebuffer[ce]=[];for(let de=0;de<U.mipmaps.length;de++)j.__webglFramebuffer[ce][de]=n.createFramebuffer()}else j.__webglFramebuffer[ce]=n.createFramebuffer()}else{if(U.mipmaps&&U.mipmaps.length>0){j.__webglFramebuffer=[];for(let ce=0;ce<U.mipmaps.length;ce++)j.__webglFramebuffer[ce]=n.createFramebuffer()}else j.__webglFramebuffer=n.createFramebuffer();if(Te)for(let ce=0,de=ue.length;ce<de;ce++){let Pe=i.get(ue[ce]);Pe.__webglTexture===void 0&&(Pe.__webglTexture=n.createTexture(),a.memory.textures++)}if(H.samples>0&&we(H)===!1){j.__webglMultisampledFramebuffer=n.createFramebuffer(),j.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let ce=0;ce<ue.length;ce++){let de=ue[ce];j.__webglColorRenderbuffer[ce]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,j.__webglColorRenderbuffer[ce]);let Pe=r.convert(de.format,de.colorSpace),ze=r.convert(de.type),Ie=E(de.internalFormat,Pe,ze,de.normalized,de.colorSpace,H.isXRRenderTarget===!0),Re=Q(H);n.renderbufferStorageMultisample(n.RENDERBUFFER,Re,Ie,H.width,H.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ce,n.RENDERBUFFER,j.__webglColorRenderbuffer[ce])}n.bindRenderbuffer(n.RENDERBUFFER,null),H.depthBuffer&&(j.__webglDepthRenderbuffer=n.createRenderbuffer(),fe(j.__webglDepthRenderbuffer,H,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Me){t.bindTexture(n.TEXTURE_CUBE_MAP,ne.__webglTexture),Z(n.TEXTURE_CUBE_MAP,U);for(let ce=0;ce<6;ce++)if(U.mipmaps&&U.mipmaps.length>0)for(let de=0;de<U.mipmaps.length;de++)re(j.__webglFramebuffer[ce][de],H,U,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,de);else re(j.__webglFramebuffer[ce],H,U,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0);h(U)&&b(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Te){for(let ce=0,de=ue.length;ce<de;ce++){let Pe=ue[ce],ze=i.get(Pe),Ie=n.TEXTURE_2D;(H.isWebGL3DRenderTarget||H.isWebGLArrayRenderTarget)&&(Ie=H.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Ie,ze.__webglTexture),Z(Ie,Pe),re(j.__webglFramebuffer,H,Pe,n.COLOR_ATTACHMENT0+ce,Ie,0),h(Pe)&&b(Ie)}t.unbindTexture()}else{let ce=n.TEXTURE_2D;if((H.isWebGL3DRenderTarget||H.isWebGLArrayRenderTarget)&&(ce=H.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ce,ne.__webglTexture),Z(ce,U),U.mipmaps&&U.mipmaps.length>0)for(let de=0;de<U.mipmaps.length;de++)re(j.__webglFramebuffer[de],H,U,n.COLOR_ATTACHMENT0,ce,de);else re(j.__webglFramebuffer,H,U,n.COLOR_ATTACHMENT0,ce,0);h(U)&&b(ce),t.unbindTexture()}H.depthBuffer&&ye(H)}function me(H){let U=H.textures;for(let j=0,ne=U.length;j<ne;j++){let ue=U[j];if(h(ue)){let Me=C(H),Te=i.get(ue).__webglTexture;t.bindTexture(Me,Te),b(Me),t.unbindTexture()}}}let _e=[],Ee=[];function oe(H){if(H.samples>0){if(we(H)===!1){let U=H.textures,j=H.width,ne=H.height,ue=n.COLOR_BUFFER_BIT,Me=H.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Te=i.get(H),ce=U.length>1;if(ce)for(let Pe=0;Pe<U.length;Pe++)t.bindFramebuffer(n.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Te.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Te.__webglMultisampledFramebuffer);let de=H.texture.mipmaps;de&&de.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Te.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let Pe=0;Pe<U.length;Pe++){if(H.resolveDepthBuffer&&(H.depthBuffer&&(ue|=n.DEPTH_BUFFER_BIT),H.stencilBuffer&&H.resolveStencilBuffer&&(ue|=n.STENCIL_BUFFER_BIT)),ce){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Te.__webglColorRenderbuffer[Pe]);let ze=i.get(U[Pe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ze,0)}n.blitFramebuffer(0,0,j,ne,0,0,j,ne,ue,n.NEAREST),c===!0&&(_e.length=0,Ee.length=0,_e.push(n.COLOR_ATTACHMENT0+Pe),H.depthBuffer&&H.storeMultisampledDepthBuffer===!1&&(_e.push(Me),Ee.push(Me),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Ee)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,_e))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ce)for(let Pe=0;Pe<U.length;Pe++){t.bindFramebuffer(n.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pe,n.RENDERBUFFER,Te.__webglColorRenderbuffer[Pe]);let ze=i.get(U[Pe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Te.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pe,n.TEXTURE_2D,ze,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Te.__webglMultisampledFramebuffer)}else if(H.depthBuffer&&H.storeMultisampledDepthBuffer===!1&&c){let U=H.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[U])}}}function Q(H){return Math.min(s.maxSamples,H.samples)}function we(H){let U=i.get(H);return H.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&U.__useRenderToTexture!==!1}function $(H){let U=a.render.frame;f.get(H)!==U&&(f.set(H,U),H.update())}function Fe(H,U){let j=H.colorSpace,ne=H.format,ue=H.type;return H.isCompressedTexture===!0||H.isVideoTexture===!0||j!==ca&&j!==ri&&(wt.getTransfer(j)===Ut?(ne!==on||ue!==qn)&&it("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):st("WebGLTextures: Unsupported texture color space:",j)),U}function Ne(H){return typeof HTMLImageElement<"u"&&H instanceof HTMLImageElement?(l.width=H.naturalWidth||H.width,l.height=H.naturalHeight||H.height):typeof VideoFrame<"u"&&H instanceof VideoFrame?(l.width=H.displayWidth,l.height=H.displayHeight):(l.width=H.width,l.height=H.height),l}this.allocateTextureUnit=P,this.resetTextureUnits=S,this.getTextureUnits=p,this.setTextureUnits=w,this.setTexture2D=F,this.setTexture2DArray=N,this.setTexture3D=k,this.setTextureCube=B,this.rebindTextures=pe,this.setupRenderTarget=ve,this.updateRenderTargetMipmap=me,this.updateMultisampleRenderTarget=oe,this.setupDepthRenderbuffer=ye,this.setupFrameBufferTexture=re,this.useMultisampledRTT=we,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function iy(n,e){function t(i,s=ri){let r,a=wt.getTransfer(s);if(i===qn)return n.UNSIGNED_BYTE;if(i===dl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===pl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===wh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===bh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===_h)return n.BYTE;if(i===Mh)return n.SHORT;if(i===Ur)return n.UNSIGNED_SHORT;if(i===fl)return n.INT;if(i===Xn)return n.UNSIGNED_INT;if(i===Nn)return n.FLOAT;if(i===St)return n.HALF_FLOAT;if(i===Sh)return n.ALPHA;if(i===Eh)return n.RGB;if(i===on)return n.RGBA;if(i===Ri)return n.DEPTH_COMPONENT;if(i===_s)return n.DEPTH_STENCIL;if(i===Ea)return n.RED;if(i===ml)return n.RED_INTEGER;if(i===Li)return n.RG;if(i===gl)return n.RG_INTEGER;if(i===xl)return n.RGBA_INTEGER;if(i===Ta||i===Aa||i===Ra||i===Ca)if(a===Ut)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ta)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ta)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Aa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ra)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ca)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===vl||i===yl||i===_l||i===Ml)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===vl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===yl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===_l)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ml)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===wl||i===bl||i===Sl||i===El||i===Tl||i===Ia||i===Al)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===wl||i===bl)return a===Ut?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Sl)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===El)return r.COMPRESSED_R11_EAC;if(i===Tl)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Ia)return r.COMPRESSED_RG11_EAC;if(i===Al)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Rl||i===Cl||i===Il||i===Pl||i===Ll||i===Dl||i===Fl||i===Nl||i===Ul||i===kl||i===Ol||i===Bl||i===zl||i===Hl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Rl)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Cl)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Il)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Pl)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ll)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Dl)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Fl)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Nl)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ul)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===kl)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ol)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Bl)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===zl)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Hl)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Vl||i===Gl||i===Wl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Vl)return a===Ut?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Gl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Wl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ql||i===Xl||i===Pa||i===$l)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===ql)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Xl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Pa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===$l)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===kr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var sy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ry=`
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

}`,Qh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new _a(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new bt({vertexShader:sy,fragmentShader:ry,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ft(new $t(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},eu=class extends Ci{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,f=null,m=null,u=null,d=null,v=null,I=typeof XRWebGLBinding<"u",g=new Qh,h={},b=t.getContextAttributes(),C=null,E=null,T=[],R=[],L=new tt,M=null,A=null,_=new gn;_.viewport=new vt;let y=new gn;y.viewport=new vt;let x=[_,y],S=new al,p=null,w=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(O){let W=T[O];return W===void 0&&(W=new Rr,T[O]=W),W.getTargetRaySpace()},this.getControllerGrip=function(O){let W=T[O];return W===void 0&&(W=new Rr,T[O]=W),W.getGripSpace()},this.getHand=function(O){let W=T[O];return W===void 0&&(W=new Rr,T[O]=W),W.getHandSpace()};function P(O){let W=R.indexOf(O.inputSource);if(W===-1)return;let Y=T[W];Y!==void 0&&(Y.update(O.inputSource,O.frame,l||a),Y.dispatchEvent({type:O.type,data:O.inputSource}))}function D(){s.removeEventListener("select",P),s.removeEventListener("selectstart",P),s.removeEventListener("selectend",P),s.removeEventListener("squeeze",P),s.removeEventListener("squeezestart",P),s.removeEventListener("squeezeend",P),s.removeEventListener("end",D),s.removeEventListener("inputsourceschange",F);for(let O=0;O<T.length;O++){let W=R[O];W!==null&&(R[O]=null,T[O].disconnect(W))}p=null,w=null,g.reset();for(let O in h)delete h[O];if(e.setRenderTarget(C),d=null,u=null,m=null,s=null,E=null,X.stop(),i.isPresenting=!1,e.setPixelRatio(M),e.setSize(L.width,L.height,!1),A!==null){let O=A.camera;O.fov=A.fov,O.zoom=A.zoom,O.updateProjectionMatrix(),A=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(O){r=O,i.isPresenting===!0&&it("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(O){o=O,i.isPresenting===!0&&it("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(O){l=O},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return m===null&&I&&(m=new XRWebGLBinding(s,t)),m},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(O){if(s=O,s!==null){if(C=e.getRenderTarget(),s.addEventListener("select",P),s.addEventListener("selectstart",P),s.addEventListener("selectend",P),s.addEventListener("squeeze",P),s.addEventListener("squeezestart",P),s.addEventListener("squeezeend",P),s.addEventListener("end",D),s.addEventListener("inputsourceschange",F),b.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(L),I&&"createProjectionLayer"in XRWebGLBinding.prototype){let Y=null,se=null,re=null;b.depth&&(re=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Y=b.stencil?_s:Ri,se=b.stencil?kr:Xn);let fe={colorFormat:t.RGBA8,depthFormat:re,scaleFactor:r};m=this.getBinding(),u=m.createProjectionLayer(fe),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),E=new At(u.textureWidth,u.textureHeight,{format:on,type:qn,depthTexture:new Pi(u.textureWidth,u.textureHeight,se,void 0,void 0,void 0,void 0,void 0,void 0,Y),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Y={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,Y),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),E=new At(d.framebufferWidth,d.framebufferHeight,{format:on,type:qn,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),X.setContext(s),X.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function F(O){for(let W=0;W<O.removed.length;W++){let Y=O.removed[W],se=R.indexOf(Y);se>=0&&(R[se]=null,T[se].disconnect(Y))}for(let W=0;W<O.added.length;W++){let Y=O.added[W],se=R.indexOf(Y);if(se===-1){for(let fe=0;fe<T.length;fe++)if(fe>=R.length){R.push(Y),se=fe;break}else if(R[fe]===null){R[fe]=Y,se=fe;break}if(se===-1)break}let re=T[se];re&&re.connect(Y)}}let N=new ie,k=new ie;function B(O,W,Y){N.setFromMatrixPosition(W.matrixWorld),k.setFromMatrixPosition(Y.matrixWorld);let se=N.distanceTo(k),re=W.projectionMatrix.elements,fe=Y.projectionMatrix.elements,be=re[14]/(re[10]-1),ye=re[14]/(re[10]+1),pe=(re[9]+1)/re[5],ve=(re[9]-1)/re[5],me=(re[8]-1)/re[0],_e=(fe[8]+1)/fe[0],Ee=be*me,oe=be*_e,Q=se/(-me+_e),we=Q*-me;if(W.matrixWorld.decompose(O.position,O.quaternion,O.scale),O.translateX(we),O.translateZ(Q),O.matrixWorld.compose(O.position,O.quaternion,O.scale),O.matrixWorldInverse.copy(O.matrixWorld).invert(),re[10]===-1)O.projectionMatrix.copy(W.projectionMatrix),O.projectionMatrixInverse.copy(W.projectionMatrixInverse);else{let $=be+Q,Fe=ye+Q,Ne=Ee-we,H=oe+(se-we),U=pe*ye/Fe*$,j=ve*ye/Fe*$;O.projectionMatrix.makePerspective(Ne,H,U,j,$,Fe),O.projectionMatrixInverse.copy(O.projectionMatrix).invert()}}function q(O,W){W===null?O.matrixWorld.copy(O.matrix):O.matrixWorld.multiplyMatrices(W.matrixWorld,O.matrix),O.matrixWorldInverse.copy(O.matrixWorld).invert()}this.updateCamera=function(O){if(s===null)return;let W=O.near,Y=O.far;g.texture!==null&&(g.depthNear>0&&(W=g.depthNear),g.depthFar>0&&(Y=g.depthFar)),S.near=y.near=_.near=W,S.far=y.far=_.far=Y,(p!==S.near||w!==S.far)&&(s.updateRenderState({depthNear:S.near,depthFar:S.far}),p=S.near,w=S.far),S.layers.mask=O.layers.mask|6,_.layers.mask=S.layers.mask&-5,y.layers.mask=S.layers.mask&-3;let se=O.parent,re=S.cameras;q(S,se);for(let fe=0;fe<re.length;fe++)q(re[fe],se);re.length===2?B(S,_,y):S.projectionMatrix.copy(_.projectionMatrix),A===null&&O.isPerspectiveCamera&&(A={camera:O,fov:O.fov,zoom:O.zoom}),V(O,S,se)};function V(O,W,Y){Y===null?O.matrix.copy(W.matrixWorld):(O.matrix.copy(Y.matrixWorld),O.matrix.invert(),O.matrix.multiply(W.matrixWorld)),O.matrix.decompose(O.position,O.quaternion,O.scale),O.updateMatrixWorld(!0),O.projectionMatrix.copy(W.projectionMatrix),O.projectionMatrixInverse.copy(W.projectionMatrixInverse),O.isPerspectiveCamera&&(O.fov=Tr*2*Math.atan(1/O.projectionMatrix.elements[5]),O.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(u===null&&d===null))return c},this.setFoveation=function(O){c=O,u!==null&&(u.fixedFoveation=O),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=O)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(S)},this.getCameraTexture=function(O){return h[O]};let G=null;function Z(O,W){if(f=W.getViewerPose(l||a),v=W,f!==null){let Y=f.views;d!==null&&(e.setRenderTargetFramebuffer(E,d.framebuffer),e.setRenderTarget(E));let se=!1;Y.length!==S.cameras.length&&(S.cameras.length=0,se=!0);for(let ye=0;ye<Y.length;ye++){let pe=Y[ye],ve=null;if(d!==null)ve=d.getViewport(pe);else{let _e=m.getViewSubImage(u,pe);ve=_e.viewport,ye===0&&(e.setRenderTargetTextures(E,_e.colorTexture,_e.depthStencilTexture),e.setRenderTarget(E))}let me=x[ye];me===void 0&&(me=new gn,me.layers.enable(ye),me.viewport=new vt,x[ye]=me),me.matrix.fromArray(pe.transform.matrix),me.matrix.decompose(me.position,me.quaternion,me.scale),me.projectionMatrix.fromArray(pe.projectionMatrix),me.projectionMatrixInverse.copy(me.projectionMatrix).invert(),me.viewport.set(ve.x,ve.y,ve.width,ve.height),ye===0&&(S.matrix.copy(me.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),se===!0&&S.cameras.push(me)}let re=s.enabledFeatures;if(re&&re.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&I){m=i.getBinding();let ye=m.getDepthInformation(Y[0]);ye&&ye.isValid&&ye.texture&&g.init(ye,s.renderState)}if(re&&re.includes("camera-access")&&I){e.state.unbindTexture(),m=i.getBinding();for(let ye=0;ye<Y.length;ye++){let pe=Y[ye].camera;if(pe){let ve=h[pe];ve||(ve=new _a,h[pe]=ve);let me=m.getCameraImage(pe);ve.sourceTexture=me}}}}for(let Y=0;Y<T.length;Y++){let se=R[Y],re=T[Y];se!==null&&re!==void 0&&re.update(se,W,l||a)}G&&G(O,W),W.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:W}),v=null}let X=new Ed;X.setAnimationLoop(Z),this.setAnimationLoop=function(O){G=O},this.dispose=function(){}}},ay=new Jt,Pd=new lt;Pd.set(-1,0,0,0,1,0,0,0,1);function oy(n,e){function t(g,h){g.matrixAutoUpdate===!0&&g.updateMatrix(),h.value.copy(g.matrix)}function i(g,h){h.color.getRGB(g.fogColor.value,Ph(n)),h.isFog?(g.fogNear.value=h.near,g.fogFar.value=h.far):h.isFogExp2&&(g.fogDensity.value=h.density)}function s(g,h,b,C,E){h.isNodeMaterial?h.uniformsNeedUpdate=!1:h.isMeshBasicMaterial?r(g,h):h.isMeshLambertMaterial?(r(g,h),h.envMap&&(g.envMapIntensity.value=h.envMapIntensity)):h.isMeshToonMaterial?(r(g,h),m(g,h)):h.isMeshPhongMaterial?(r(g,h),f(g,h),h.envMap&&(g.envMapIntensity.value=h.envMapIntensity)):h.isMeshStandardMaterial?(r(g,h),u(g,h),h.isMeshPhysicalMaterial&&d(g,h,E)):h.isMeshMatcapMaterial?(r(g,h),v(g,h)):h.isMeshDepthMaterial?r(g,h):h.isMeshDistanceMaterial?(r(g,h),I(g,h)):h.isMeshNormalMaterial?r(g,h):h.isLineBasicMaterial?(a(g,h),h.isLineDashedMaterial&&o(g,h)):h.isPointsMaterial?c(g,h,b,C):h.isSpriteMaterial?l(g,h):h.isShadowMaterial?(g.color.value.copy(h.color),g.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function r(g,h){g.opacity.value=h.opacity,h.color&&g.diffuse.value.copy(h.color),h.emissive&&g.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(g.map.value=h.map,t(h.map,g.mapTransform)),h.alphaMap&&(g.alphaMap.value=h.alphaMap,t(h.alphaMap,g.alphaMapTransform)),h.bumpMap&&(g.bumpMap.value=h.bumpMap,t(h.bumpMap,g.bumpMapTransform),g.bumpScale.value=h.bumpScale,h.side===Pn&&(g.bumpScale.value*=-1)),h.normalMap&&(g.normalMap.value=h.normalMap,t(h.normalMap,g.normalMapTransform),g.normalScale.value.copy(h.normalScale),h.side===Pn&&g.normalScale.value.negate()),h.displacementMap&&(g.displacementMap.value=h.displacementMap,t(h.displacementMap,g.displacementMapTransform),g.displacementScale.value=h.displacementScale,g.displacementBias.value=h.displacementBias),h.emissiveMap&&(g.emissiveMap.value=h.emissiveMap,t(h.emissiveMap,g.emissiveMapTransform)),h.specularMap&&(g.specularMap.value=h.specularMap,t(h.specularMap,g.specularMapTransform)),h.alphaTest>0&&(g.alphaTest.value=h.alphaTest);let b=e.get(h),C=b.envMap,E=b.envMapRotation;C&&(g.envMap.value=C,g.envMapRotation.value.setFromMatrix4(ay.makeRotationFromEuler(E)).transpose(),C.isCubeTexture&&C.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Pd),g.reflectivity.value=h.reflectivity,g.ior.value=h.ior,g.refractionRatio.value=h.refractionRatio),h.lightMap&&(g.lightMap.value=h.lightMap,g.lightMapIntensity.value=h.lightMapIntensity,t(h.lightMap,g.lightMapTransform)),h.aoMap&&(g.aoMap.value=h.aoMap,g.aoMapIntensity.value=h.aoMapIntensity,t(h.aoMap,g.aoMapTransform))}function a(g,h){g.diffuse.value.copy(h.color),g.opacity.value=h.opacity,h.map&&(g.map.value=h.map,t(h.map,g.mapTransform))}function o(g,h){g.dashSize.value=h.dashSize,g.totalSize.value=h.dashSize+h.gapSize,g.scale.value=h.scale}function c(g,h,b,C){g.diffuse.value.copy(h.color),g.opacity.value=h.opacity,g.size.value=h.size*b,g.scale.value=C*.5,h.map&&(g.map.value=h.map,t(h.map,g.uvTransform)),h.alphaMap&&(g.alphaMap.value=h.alphaMap,t(h.alphaMap,g.alphaMapTransform)),h.alphaTest>0&&(g.alphaTest.value=h.alphaTest)}function l(g,h){g.diffuse.value.copy(h.color),g.opacity.value=h.opacity,g.rotation.value=h.rotation,h.map&&(g.map.value=h.map,t(h.map,g.mapTransform)),h.alphaMap&&(g.alphaMap.value=h.alphaMap,t(h.alphaMap,g.alphaMapTransform)),h.alphaTest>0&&(g.alphaTest.value=h.alphaTest)}function f(g,h){g.specular.value.copy(h.specular),g.shininess.value=Math.max(h.shininess,1e-4)}function m(g,h){h.gradientMap&&(g.gradientMap.value=h.gradientMap)}function u(g,h){g.metalness.value=h.metalness,h.metalnessMap&&(g.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,g.metalnessMapTransform)),g.roughness.value=h.roughness,h.roughnessMap&&(g.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,g.roughnessMapTransform)),h.envMap&&(g.envMapIntensity.value=h.envMapIntensity)}function d(g,h,b){g.ior.value=h.ior,h.sheen>0&&(g.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),g.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(g.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,g.sheenColorMapTransform)),h.sheenRoughnessMap&&(g.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,g.sheenRoughnessMapTransform))),h.clearcoat>0&&(g.clearcoat.value=h.clearcoat,g.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(g.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,g.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(g.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Pn&&g.clearcoatNormalScale.value.negate())),h.dispersion>0&&(g.dispersion.value=h.dispersion),h.retroreflectivity>0&&(g.retroreflectivity.value=h.retroreflectivity),h.iridescence>0&&(g.iridescence.value=h.iridescence,g.iridescenceIOR.value=h.iridescenceIOR,g.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(g.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,g.iridescenceMapTransform)),h.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),h.transmission>0&&(g.transmission.value=h.transmission,g.transmissionSamplerMap.value=b.texture,g.transmissionSamplerSize.value.set(b.width,b.height),h.transmissionMap&&(g.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,g.transmissionMapTransform)),g.thickness.value=h.thickness,h.thicknessMap&&(g.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=h.attenuationDistance,g.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(g.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(g.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=h.specularIntensity,g.specularColor.value.copy(h.specularColor),h.specularColorMap&&(g.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,g.specularColorMapTransform)),h.specularIntensityMap&&(g.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,g.specularIntensityMapTransform))}function v(g,h){h.matcap&&(g.matcap.value=h.matcap)}function I(g,h){let b=e.get(h).light;g.referencePosition.value.setFromMatrixPosition(b.matrixWorld),g.nearDistance.value=b.shadow.camera.near,g.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function ly(n,e,t,i){let s={},r={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(E,T){let R=T.program;i.uniformBlockBinding(E,R)}function l(E,T){let R=s[E.id];R===void 0&&(g(E),R=f(E),s[E.id]=R,E.addEventListener("dispose",b));let L=T.program;i.updateUBOMapping(E,L);let M=e.render.frame;r[E.id]!==M&&(u(E),r[E.id]=M)}function f(E){let T=m();E.__bindingPointIndex=T;let R=n.createBuffer(),L=E.__size,M=E.usage;return n.bindBuffer(n.UNIFORM_BUFFER,R),n.bufferData(n.UNIFORM_BUFFER,L,M),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,T,R),R}function m(){for(let E=0;E<o;E++)if(a.indexOf(E)===-1)return a.push(E),E;return st("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(E){let T=s[E.id],R=E.uniforms,L=E.__cache;n.bindBuffer(n.UNIFORM_BUFFER,T);for(let M=0,A=R.length;M<A;M++){let _=R[M];if(Array.isArray(_))for(let y=0,x=_.length;y<x;y++)d(_[y],M,y,L);else d(_,M,0,L)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(E,T,R,L){if(I(E,T,R,L)===!0){let M=E.__offset,A=E.value;if(Array.isArray(A)){let _=0;for(let y=0;y<A.length;y++){let x=A[y],S=h(x);v(x,E.__data,_),typeof x!="number"&&typeof x!="boolean"&&!x.isMatrix3&&!ArrayBuffer.isView(x)&&(_+=S.storage/Float32Array.BYTES_PER_ELEMENT)}}else v(A,E.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,M,E.__data)}}function v(E,T,R){typeof E=="number"||typeof E=="boolean"?T[0]=E:E.isMatrix3?(T[0]=E.elements[0],T[1]=E.elements[1],T[2]=E.elements[2],T[3]=0,T[4]=E.elements[3],T[5]=E.elements[4],T[6]=E.elements[5],T[7]=0,T[8]=E.elements[6],T[9]=E.elements[7],T[10]=E.elements[8],T[11]=0):ArrayBuffer.isView(E)?T.set(new E.constructor(E.buffer,E.byteOffset,T.length)):E.toArray(T,R)}function I(E,T,R,L){let M=E.value,A=T+"_"+R;if(L[A]===void 0)return typeof M=="number"||typeof M=="boolean"?L[A]=M:ArrayBuffer.isView(M)?L[A]=M.slice():L[A]=M.clone(),!0;{let _=L[A];if(typeof M=="number"||typeof M=="boolean"){if(_!==M)return L[A]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(_.equals(M)===!1)return _.copy(M),!0}}return!1}function g(E){let T=E.uniforms,R=0,L=16;for(let A=0,_=T.length;A<_;A++){let y=Array.isArray(T[A])?T[A]:[T[A]];for(let x=0,S=y.length;x<S;x++){let p=y[x],w=Array.isArray(p.value)?p.value:[p.value];for(let P=0,D=w.length;P<D;P++){let F=w[P],N=h(F),k=R%L,B=k%N.boundary,q=k+B;R+=B,q!==0&&L-q<N.storage&&(R+=L-q),p.__data=new Float32Array(N.storage/Float32Array.BYTES_PER_ELEMENT),p.__offset=R,R+=N.storage}}}let M=R%L;return M>0&&(R+=L-M),E.__size=R,E.__cache={},this}function h(E){let T={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(T.boundary=4,T.storage=4):E.isVector2?(T.boundary=8,T.storage=8):E.isVector3||E.isColor?(T.boundary=16,T.storage=12):E.isVector4?(T.boundary=16,T.storage=16):E.isMatrix3?(T.boundary=48,T.storage=48):E.isMatrix4?(T.boundary=64,T.storage=64):E.isTexture?it("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(E)?(T.boundary=16,T.storage=E.byteLength):it("WebGLRenderer: Unsupported uniform value type.",E),T}function b(E){let T=E.target;T.removeEventListener("dispose",b);let R=a.indexOf(T.__bindingPointIndex);a.splice(R,1),n.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function C(){for(let E in s)n.deleteBuffer(s[E]);a=[],s={},r={}}return{bind:c,update:l,dispose:C}}var cy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Di=null;function hy(){return Di===null&&(Di=new ii(cy,16,16,Li,St),Di.name="DFG_LUT",Di.minFilter=mt,Di.magFilter=mt,Di.wrapS=Ai,Di.wrapT=Ai,Di.generateMipmaps=!1,Di.needsUpdate=!0),Di}var Ms=class{constructor(e={}){let{canvas:t=Jf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:u=!1,outputBufferType:d=qn}=e;this.isWebGLRenderer=!0;let v;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=i.getContextAttributes().alpha}else v=a;let I=d,g=new Set([xl,gl,ml]),h=new Set([qn,Xn,Ur,kr,dl,pl]),b=new Uint32Array(4),C=new Int32Array(4),E=new ie,T=null,R=null,L=[],M=[],A=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Wn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,y=!1,x=null,S=null,p=null,w=null;this._outputColorSpace=Hn;let P=0,D=0,F=null,N=-1,k=null,B=new vt,q=new vt,V=null,G=new gt(0),Z=0,X=t.width,O=t.height,W=1,Y=null,se=null,re=new vt(0,0,X,O),fe=new vt(0,0,X,O),be=!1,ye=new va,pe=!1,ve=!1,me=new Jt,_e=new ie,Ee=new vt,oe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Q=!1;function we(){return F===null?W:1}let $=i;function Fe(z,J){return t.getContext(z,J)}let Ne,H,U,j,ne,ue,Me,Te,ce,de,Pe,ze,Ie,Re,qe,$e,je,K,Ae,he,Se,Ce,xe;try{let z={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:f,failIfMajorPerformanceCaveat:m};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"186"}`),t.addEventListener("webglcontextlost",It,!1),t.addEventListener("webglcontextrestored",dt,!1),t.addEventListener("webglcontextcreationerror",an,!1),$===null){let J="webgl2";if($=Fe(J,z),$===null)throw Fe(J)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ze()}catch(z){throw t.removeEventListener("webglcontextlost",It,!1),t.removeEventListener("webglcontextrestored",dt,!1),t.removeEventListener("webglcontextcreationerror",an,!1),st("WebGLRenderer: "+z.message),z}function Ze(){Ne=new xx($),Ne.init(),Se=new iy($,Ne),H=new ox($,Ne,e,Se),U=new ty($,Ne),H.reversedDepthBuffer&&u&&U.buffers.depth.setReversed(!0),S=$.createFramebuffer(),p=$.createFramebuffer(),w=$.createFramebuffer(),j=new _x($),ne=new Hv,ue=new ny($,Ne,U,ne,H,Se,j),Me=new gx(_),Te=new wm($),Ce=new rx($,Te),ce=new vx($,Te,j,Ce),de=new wx($,ce,Te,Ce,j),K=new Mx($,H,ue),qe=new lx(ne),Pe=new zv(_,Me,Ne,H,Ce,qe),ze=new oy(_,ne),Ie=new Gv,Re=new Zv(Ne),je=new sx(_,Me,U,de,v,c),$e=new ey(_,de,H),xe=new ly($,j,H,U),Ae=new ax($,Ne,j),he=new yx($,Ne,j),j.programs=Pe.programs,_.capabilities=H,_.extensions=Ne,_.properties=ne,_.renderLists=Ie,_.shadowMap=$e,_.state=U,_.info=j}I!==qn&&(A=new Sx(I,t.width,t.height,o,s,r));let Xe=new eu(_,$);this.xr=Xe,this.getContext=function(){return $},this.getContextAttributes=function(){return $.getContextAttributes()},this.forceContextLoss=function(){let z=Ne.get("WEBGL_lose_context");z&&z.loseContext()},this.forceContextRestore=function(){let z=Ne.get("WEBGL_lose_context");z&&z.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(z){z!==void 0&&(W=z,this.setSize(X,O,!1))},this.getSize=function(z){return z.set(X,O)},this.setSize=function(z,J,ae=!0){if(Xe.isPresenting){it("WebGLRenderer: Can't change size while VR device is presenting.");return}X=z,O=J,t.width=Math.floor(z*W),t.height=Math.floor(J*W),ae===!0&&(t.style.width=z+"px",t.style.height=J+"px"),A!==null&&A.setSize(t.width,t.height),this.setViewport(0,0,z,J)},this.getDrawingBufferSize=function(z){return z.set(X*W,O*W).floor()},this.setDrawingBufferSize=function(z,J,ae){X=z,O=J,W=ae,t.width=Math.floor(z*ae),t.height=Math.floor(J*ae),this.setViewport(0,0,z,J)},this.setEffects=function(z){if(I===qn){st("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(z){for(let J=0;J<z.length;J++)if(z[J].isOutputPass===!0){it("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(z||[])},this.getCurrentViewport=function(z){return z.copy(B)},this.getViewport=function(z){return z.copy(re)},this.setViewport=function(z,J,ae,ee){z.isVector4?re.set(z.x,z.y,z.z,z.w):re.set(z,J,ae,ee),U.viewport(B.copy(re).multiplyScalar(W).round())},this.getScissor=function(z){return z.copy(fe)},this.setScissor=function(z,J,ae,ee){z.isVector4?fe.set(z.x,z.y,z.z,z.w):fe.set(z,J,ae,ee),U.scissor(q.copy(fe).multiplyScalar(W).round())},this.getScissorTest=function(){return be},this.setScissorTest=function(z){U.setScissorTest(be=z)},this.setOpaqueSort=function(z){Y=z},this.setTransparentSort=function(z){se=z},this.getClearColor=function(z){return z.copy(je.getClearColor())},this.setClearColor=function(){je.setClearColor(...arguments)},this.getClearAlpha=function(){return je.getClearAlpha()},this.setClearAlpha=function(){je.setClearAlpha(...arguments)},this.clear=function(z=!0,J=!0,ae=!0){let ee=0;if(z){let te=!1;if(F!==null){let Le=F.texture.format;te=g.has(Le)}if(te){let Le=F.texture.type,Oe=h.has(Le),Ue=je.getClearColor(),Ve=je.getClearAlpha(),He=Ue.r,Qe=Ue.g,ot=Ue.b;Oe?(b[0]=He,b[1]=Qe,b[2]=ot,b[3]=Ve,$.clearBufferuiv($.COLOR,0,b)):(C[0]=He,C[1]=Qe,C[2]=ot,C[3]=Ve,$.clearBufferiv($.COLOR,0,C))}else ee|=$.COLOR_BUFFER_BIT}J&&(ee|=$.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ae&&(ee|=$.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ee!==0&&$.clear(ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(z){z.setRenderer(this),x=z},this.dispose=function(){t.removeEventListener("webglcontextlost",It,!1),t.removeEventListener("webglcontextrestored",dt,!1),t.removeEventListener("webglcontextcreationerror",an,!1),je.dispose(),Ie.dispose(),Re.dispose(),ne.dispose(),Me.dispose(),de.dispose(),Ce.dispose(),xe.dispose(),Pe.dispose(),Xe.dispose(),Xe.removeEventListener("sessionstart",rs),Xe.removeEventListener("sessionend",zi),De.stop()};function It(z){z.preventDefault(),Rh("WebGLRenderer: Context Lost."),y=!0}function dt(){Rh("WebGLRenderer: Context Restored."),y=!1;let z=j.autoReset,J=$e.enabled,ae=$e.autoUpdate,ee=$e.needsUpdate,te=$e.type;Ze(),j.autoReset=z,$e.enabled=J,$e.autoUpdate=ae,$e.needsUpdate=ee,$e.type=te}function an(z){st("WebGLRenderer: A WebGL context could not be created. Reason: ",z.statusMessage)}function mn(z){let J=z.target;J.removeEventListener("dispose",mn),is(J)}function is(z){ss(z),ne.remove(z)}function ss(z){let J=ne.get(z).programs;J!==void 0&&(J.forEach(function(ae){Pe.releaseProgram(ae)}),z.isShaderMaterial&&Pe.releaseShaderCache(z))}this.renderBufferDirect=function(z,J,ae,ee,te,Le){J===null&&(J=oe);let Oe=te.isMesh&&te.matrixWorld.determinantAffine()<0,Ue=Ke(z,J,ae,ee,te);U.setMaterial(ee,Oe);let Ve=ae.index,He=1;if(ee.wireframe===!0){if(Ve=ce.getWireframeAttribute(ae),Ve===void 0)return;He=2}let Qe=ae.drawRange,ot=ae.attributes.position,Je=Qe.start*He,Et=(Qe.start+Qe.count)*He;Le!==null&&(Je=Math.max(Je,Le.start*He),Et=Math.min(Et,(Le.start+Le.count)*He)),Ve!==null?(Je=Math.max(Je,0),Et=Math.min(Et,Ve.count)):ot!=null&&(Je=Math.max(Je,0),Et=Math.min(Et,ot.count));let Zt=Et-Je;if(Zt<0||Zt===1/0)return;Ce.setup(te,ee,Ue,ae,Ve);let Ht,Pt=Ae;if(Ve!==null&&(Ht=Te.get(Ve),Pt=he,Pt.setIndex(Ht)),te.isMesh)ee.wireframe===!0?(U.setLineWidth(ee.wireframeLinewidth*we()),Pt.setMode($.LINES)):Pt.setMode($.TRIANGLES);else if(te.isLine){let Qt=ee.linewidth;Qt===void 0&&(Qt=1),U.setLineWidth(Qt*we()),te.isLineSegments?Pt.setMode($.LINES):te.isLineLoop?Pt.setMode($.LINE_LOOP):Pt.setMode($.LINE_STRIP)}else te.isPoints?Pt.setMode($.POINTS):te.isSprite&&Pt.setMode($.TRIANGLES);if(te.isBatchedMesh)if(Ne.get("WEBGL_multi_draw"))Pt.renderMultiDraw(te._multiDrawStarts,te._multiDrawCounts,te._multiDrawCount);else{let Qt=te._multiDrawStarts,We=te._multiDrawCounts,hn=te._multiDrawCount,Mt=Ve?Te.get(Ve).bytesPerElement:1,Rn=ne.get(ee).currentProgram.getUniforms();for(let On=0;On<hn;On++)Rn.setValue($,"_gl_DrawID",On),Pt.render(Qt[On]/Mt,We[On])}else if(te.isInstancedMesh)Pt.renderInstances(Je,Zt,te.count);else if(ae.isInstancedBufferGeometry){let Qt=ae._maxInstanceCount!==void 0?ae._maxInstanceCount:1/0,We=Math.min(ae.instanceCount,Qt);Pt.renderInstances(Je,Zt,We)}else Pt.render(Je,Zt)};function ht(z,J,ae,ee){x!==null&&z.isNodeMaterial&&x.setObject(ee,z),pe===!0&&qe.setState(z,ae,!1),z.transparent===!0&&z.side===dn&&z.forceSinglePass===!1?(z.side=Pn,z.needsUpdate=!0,zt(z,J,ee),z.side=xs,z.needsUpdate=!0,zt(z,J,ee),z.side=dn):zt(z,J,ee)}this.compile=function(z,J,ae=null){ae===null&&(ae=z),x!==null&&x.renderStart(z,J,ae),R=Re.get(ae),R.init(J),M.push(R),ae.traverseVisible(function(te){te.isLight&&te.layers.test(J.layers)&&(R.pushLight(te),te.castShadow&&R.pushShadow(te))}),z!==ae&&z.traverseVisible(function(te){te.isLight&&te.layers.test(J.layers)&&(R.pushLight(te),te.castShadow&&R.pushShadow(te))}),R.setupLights(),x!==null&&x.updateLights(R.state.lightsArray),ve=this.localClippingEnabled,pe=qe.init(this.clippingPlanes,ve),pe===!0&&qe.setGlobalState(this.clippingPlanes,J),x!==null&&$e.render(R.state.shadowsArray,ae,J);let ee=new Set;return z.traverse(function(te){if(!(te.isMesh||te.isPoints||te.isLine||te.isSprite))return;let Le=te.material;if(Le)if(Array.isArray(Le))for(let Oe=0;Oe<Le.length;Oe++){let Ue=Le[Oe];ht(Ue,ae,J,te),ee.add(Ue)}else ht(Le,ae,J,te),ee.add(Le)}),R=M.pop(),x!==null&&x.renderEnd(),ee},this.compileAsync=function(z,J,ae=null){let ee=this.compile(z,J,ae);return new Promise(te=>{function Le(){if(ee.forEach(function(Oe){let Ve=ne.get(Oe).currentProgram;(Ve===void 0||Ve.isReady())&&ee.delete(Oe)}),ee.size===0){te(z);return}setTimeout(Le,10)}Ne.get("KHR_parallel_shader_compile")!==null?Le():setTimeout(Le,10)})};let tn=null;function Zn(z){tn&&tn(z)}function rs(){De.stop()}function zi(){De.start()}let De=new Ed;De.setAnimationLoop(Zn),typeof self<"u"&&De.setContext(self),this.setAnimationLoop=function(z){tn=z,Xe.setAnimationLoop(z),z===null?De.stop():De.start()},Xe.addEventListener("sessionstart",rs),Xe.addEventListener("sessionend",zi),this.render=function(z,J){if(J!==void 0&&J.isCamera!==!0){st("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(y===!0)return;x!==null&&x.renderStart(z,J);let ae=Xe.enabled===!0&&Xe.isPresenting===!0,ee=A!==null&&(F===null||ae)&&A.begin(_,F);if(z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),J.parent===null&&J.matrixWorldAutoUpdate===!0&&J.updateMatrixWorld(),Xe.enabled===!0&&Xe.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(Xe.cameraAutoUpdate===!0&&Xe.updateCamera(J),J=Xe.getCamera()),z.isScene===!0&&z.onBeforeRender(_,z,J,F),R=Re.get(z,M.length),R.init(J),R.state.textureUnits=ue.getTextureUnits(),M.push(R),me.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),ye.setFromProjectionMatrix(me,vi,J.reversedDepth),ve=this.localClippingEnabled,pe=qe.init(this.clippingPlanes,ve),T=Ie.get(z,L.length),T.init(),L.push(T),Xe.enabled===!0&&Xe.isPresenting===!0){let Oe=_.xr.getDepthSensingMesh();Oe!==null&&Ge(Oe,J,-1/0,_.sortObjects)}Ge(z,J,0,_.sortObjects),T.finish(),x!==null&&x.updateLights(R.state.lightsArray),_.sortObjects===!0&&T.sort(Y,se),Q=Xe.enabled===!1||Xe.isPresenting===!1||Xe.hasDepthSensing()===!1,Q&&je.addToRenderList(T,z),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),pe===!0&&qe.beginShadows();let te=R.state.shadowsArray;if($e.render(te,z,J),pe===!0&&qe.endShadows(),(ee&&A.hasRenderPass())===!1){let Oe=T.opaque,Ue=T.transmissive;if(R.setupLights(),J.isArrayCamera){let Ve=J.cameras;if(Ue.length>0)for(let He=0,Qe=Ve.length;He<Qe;He++){let ot=Ve[He];ct(Oe,Ue,z,ot)}Q&&je.render(z);for(let He=0,Qe=Ve.length;He<Qe;He++){let ot=Ve[He];rt(T,z,ot,ot.viewport)}}else Ue.length>0&&ct(Oe,Ue,z,J),Q&&je.render(z),rt(T,z,J)}F!==null&&D===0&&(ue.updateMultisampleRenderTarget(F),ue.updateRenderTargetMipmap(F)),ee&&A.end(_),z.isScene===!0&&z.onAfterRender(_,z,J),Ce.resetDefaultState(),N=-1,k=null,M.pop(),M.length>0?(R=M[M.length-1],ue.setTextureUnits(R.state.textureUnits),pe===!0&&qe.setGlobalState(_.clippingPlanes,R.state.camera)):R=null,L.pop(),L.length>0?T=L[L.length-1]:T=null,x!==null&&x.renderEnd()};function Ge(z,J,ae,ee){if(z.visible===!1)return;if(z.layers.test(J.layers)){if(z.isGroup)ae=z.renderOrder;else if(z.isLOD)z.autoUpdate===!0&&z.update(J);else if(z.isLightProbeGrid)R.pushLightProbeGrid(z);else if(z.isLight)R.pushLight(z),z.castShadow&&R.pushShadow(z);else if(z.isSprite){if(!z.frustumCulled||z.intersectsFrustum(ye)){ee&&Ee.setFromMatrixPosition(z.matrixWorld).applyMatrix4(me);let Oe=de.update(z),Ue=z.material;Ue.visible&&T.push(z,Oe,Ue,ae,Ee.z,null,J)}}else if((z.isMesh||z.isLine||z.isPoints)&&(!z.frustumCulled||z.intersectsFrustum(ye))){let Oe=de.update(z),Ue=z.material;if(ee&&(z.boundingSphere!==void 0?(z.boundingSphere===null&&z.computeBoundingSphere(),Ee.copy(z.boundingSphere.center)):(Oe.boundingSphere===null&&Oe.computeBoundingSphere(),Ee.copy(Oe.boundingSphere.center)),Ee.applyMatrix4(z.matrixWorld).applyMatrix4(me)),Array.isArray(Ue)){let Ve=Oe.groups;for(let He=0,Qe=Ve.length;He<Qe;He++){let ot=Ve[He],Je=Ue[ot.materialIndex];Je&&Je.visible&&T.push(z,Oe,Je,ae,Ee.z,ot,J)}}else Ue.visible&&T.push(z,Oe,Ue,ae,Ee.z,null,J)}}let Le=z.children;for(let Oe=0,Ue=Le.length;Oe<Ue;Oe++)Ge(Le[Oe],J,ae,ee)}function rt(z,J,ae,ee){let{opaque:te,transmissive:Le,transparent:Oe}=z;R.setupLightsView(ae),pe===!0&&qe.setGlobalState(_.clippingPlanes,ae),ee&&U.viewport(B.copy(ee)),te.length>0&&at(te,J,ae),Le.length>0&&at(Le,J,ae),Oe.length>0&&at(Oe,J,ae),U.buffers.depth.setTest(!0),U.buffers.depth.setMask(!0),U.buffers.color.setMask(!0),U.setPolygonOffset(!1)}function ct(z,J,ae,ee){if((ae.isScene===!0?ae.overrideMaterial:null)!==null)return;if(R.state.transmissionRenderTarget[ee.id]===void 0){let Je=Ne.has("EXT_color_buffer_half_float")||Ne.has("EXT_color_buffer_float");R.state.transmissionRenderTarget[ee.id]=new At(1,1,{generateMipmaps:!0,type:Je?St:qn,minFilter:pn,samples:Math.max(4,H.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:wt.workingColorSpace})}let Le=R.state.transmissionRenderTarget[ee.id],Oe=ee.viewport||B;Le.setSize(Oe.z*_.transmissionResolutionScale,Oe.w*_.transmissionResolutionScale);let Ue=_.getRenderTarget(),Ve=_.getActiveCubeFace(),He=_.getActiveMipmapLevel();_.setRenderTarget(Le),_.getClearColor(G),Z=_.getClearAlpha(),Z<1&&_.setClearColor(16777215,.5),_.clear(),Q&&je.render(ae);let Qe=_.toneMapping;_.toneMapping=Wn;let ot=ee.viewport;if(ee.viewport!==void 0&&(ee.viewport=void 0),R.setupLightsView(ee),pe===!0&&qe.setGlobalState(_.clippingPlanes,ee),at(z,ae,ee),ue.updateMultisampleRenderTarget(Le),ue.updateRenderTargetMipmap(Le),Ne.has("WEBGL_multisampled_render_to_texture")===!1){let Je=!1;for(let Et=0,Zt=J.length;Et<Zt;Et++){let Ht=J[Et],{object:Pt,geometry:Qt,material:We,group:hn}=Ht;if(We.side===dn&&Pt.layers.test(ee.layers)){let Mt=We.side;We.side=Pn,We.needsUpdate=!0,_t(Pt,ae,ee,Qt,We,hn),We.side=Mt,We.needsUpdate=!0,Je=!0}}Je===!0&&(ue.updateMultisampleRenderTarget(Le),ue.updateRenderTargetMipmap(Le))}_.setRenderTarget(Ue,Ve,He),_.setClearColor(G,Z),ot!==void 0&&(ee.viewport=ot),_.toneMapping=Qe}function at(z,J,ae){let ee=J.isScene===!0?J.overrideMaterial:null;for(let te=0,Le=z.length;te<Le;te++){let Oe=z[te],{object:Ue,geometry:Ve,group:He}=Oe,Qe=Oe.material;Qe.allowOverride===!0&&ee!==null&&(Qe=ee),Ue.layers.test(ae.layers)&&_t(Ue,J,ae,Ve,Qe,He)}}function _t(z,J,ae,ee,te,Le){x!==null&&te.isNodeMaterial&&x.setObject(z,te),z.onBeforeRender(_,J,ae,ee,te,Le),z.modelViewMatrix.multiplyMatrices(ae.matrixWorldInverse,z.matrixWorld),z.normalMatrix.getNormalMatrix(z.modelViewMatrix),te.onBeforeRender(_,J,ae,ee,z,Le),te.transparent===!0&&te.side===dn&&te.forceSinglePass===!1?(te.side=Pn,te.needsUpdate=!0,_.renderBufferDirect(ae,J,ee,te,z,Le),te.side=xs,te.needsUpdate=!0,_.renderBufferDirect(ae,J,ee,te,z,Le),te.side=dn):_.renderBufferDirect(ae,J,ee,te,z,Le),z.onAfterRender(_,J,ae,ee,te,Le)}function zt(z,J,ae){J.isScene!==!0&&(J=oe);let ee=ne.get(z),te=R.state.lights,Le=R.state.shadowsArray,Oe=te.state.version,Ue=Pe.getParameters(z,te.state,Le,J,ae,R.state.lightProbeGridArray),Ve=Pe.getProgramCacheKey(Ue),He=ee.programs;ee.environment=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?J.environment:null,ee.fog=J.fog;let Qe=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap;ee.envMap=Me.get(z.envMap||ee.environment,Qe),ee.envMapRotation=ee.environment!==null&&z.envMap===null?J.environmentRotation:z.envMapRotation,He===void 0&&(z.addEventListener("dispose",mn),He=new Map,ee.programs=He);let ot=He.get(Ve);if(ot!==void 0){if(ee.currentProgram===ot&&ee.lightsStateVersion===Oe)return ke(z,Ue),ot}else Ue.uniforms=Pe.getUniforms(z),x!==null&&z.isNodeMaterial&&x.build(z,ae,Ue),z.onBeforeCompile(Ue,_),ot=Pe.acquireProgram(Ue,Ve),He.set(Ve,ot),ee.uniforms=Ue.uniforms;let Je=ee.uniforms;return(!z.isShaderMaterial&&!z.isRawShaderMaterial||z.clipping===!0)&&(Je.clippingPlanes=qe.uniform),ke(z,Ue),ee.needsLights=An(z),ee.lightsStateVersion=Oe,ee.needsLights&&(Je.ambientLightColor.value=te.state.ambient,Je.lightProbe.value=te.state.probe,Je.sunLights.value=te.state.sun,Je.sunLightShadows.value=te.state.sunShadow,Je.directionalLights.value=te.state.directional,Je.directionalLightShadows.value=te.state.directionalShadow,Je.spotLights.value=te.state.spot,Je.spotLightShadows.value=te.state.spotShadow,Je.rectAreaLights.value=te.state.rectArea,Je.ltc_1.value=te.state.rectAreaLTC1,Je.ltc_2.value=te.state.rectAreaLTC2,Je.pointLights.value=te.state.point,Je.pointLightShadows.value=te.state.pointShadow,Je.hemisphereLights.value=te.state.hemi,Je.sunShadowMatrix.value=te.state.sunShadowMatrix,Je.sunShadowCascade.value=te.state.sunShadowCascade,Je.directionalShadowMatrix.value=te.state.directionalShadowMatrix,Je.spotLightMatrix.value=te.state.spotLightMatrix,Je.spotLightMap.value=te.state.spotLightMap,Je.pointShadowMatrix.value=te.state.pointShadowMatrix),ee.lightProbeGrid=R.state.lightProbeGridArray.length>0,ee.currentProgram=ot,ee.uniformsList=null,ot}function ge(z){if(z.uniformsList===null){let J=z.currentProgram.getUniforms();z.uniformsList=Hr.seqWithValue(J.seq,z.uniforms)}return z.uniformsList}function ke(z,J){let ae=ne.get(z);ae.outputColorSpace=J.outputColorSpace,ae.batching=J.batching,ae.batchingColor=J.batchingColor,ae.instancing=J.instancing,ae.instancingColor=J.instancingColor,ae.instancingMorph=J.instancingMorph,ae.skinning=J.skinning,ae.morphTargets=J.morphTargets,ae.morphNormals=J.morphNormals,ae.morphColors=J.morphColors,ae.morphTargetsCount=J.morphTargetsCount,ae.numClippingPlanes=J.numClippingPlanes,ae.numIntersection=J.numClipIntersection,ae.vertexAlphas=J.vertexAlphas,ae.vertexTangents=J.vertexTangents,ae.toneMapping=J.toneMapping}function Ye(z,J){if(z.length===0)return null;if(z.length===1)return z[0].texture!==null?z[0]:null;E.setFromMatrixPosition(J.matrixWorld);for(let ae=0,ee=z.length;ae<ee;ae++){let te=z[ae];if(te.texture!==null&&te.boundingBox.containsPoint(E))return te}return null}function Ke(z,J,ae,ee,te){J.isScene!==!0&&(J=oe),ue.resetTextureUnits();let Le=J.fog,Oe=ee.isMeshStandardMaterial||ee.isMeshLambertMaterial||ee.isMeshPhongMaterial?J.environment:null,Ue=F===null?_.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:wt.workingColorSpace,Ve=ee.isMeshStandardMaterial||ee.isMeshLambertMaterial&&!ee.envMap||ee.isMeshPhongMaterial&&!ee.envMap,He=Me.get(ee.envMap||Oe,Ve),Qe=ee.vertexColors===!0&&!!ae.attributes.color&&ae.attributes.color.itemSize===4,ot=!!ae.attributes.tangent&&(!!ee.normalMap||ee.anisotropy>0),Je=!!ae.morphAttributes.position,Et=!!ae.morphAttributes.normal,Zt=!!ae.morphAttributes.color,Ht=Wn;ee.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(Ht=_.toneMapping);let Pt=ae.morphAttributes.position||ae.morphAttributes.normal||ae.morphAttributes.color,Qt=Pt!==void 0?Pt.length:0,We=ne.get(ee),hn=R.state.lights;if(pe===!0&&(ve===!0||z!==k)){let Ot=z===k&&ee.id===N;qe.setState(ee,z,Ot)}let Mt=!1;ee.version===We.__version?(We.needsLights&&We.lightsStateVersion!==hn.state.version||We.outputColorSpace!==Ue||te.isBatchedMesh&&We.batching===!1||!te.isBatchedMesh&&We.batching===!0||te.isBatchedMesh&&We.batchingColor===!0&&te._colorsTexture===null||te.isBatchedMesh&&We.batchingColor===!1&&te._colorsTexture!==null||te.isInstancedMesh&&We.instancing===!1||!te.isInstancedMesh&&We.instancing===!0||te.isSkinnedMesh&&We.skinning===!1||!te.isSkinnedMesh&&We.skinning===!0||te.isInstancedMesh&&We.instancingColor===!0&&te.instanceColor===null||te.isInstancedMesh&&We.instancingColor===!1&&te.instanceColor!==null||te.isInstancedMesh&&We.instancingMorph===!0&&te.morphTexture===null||te.isInstancedMesh&&We.instancingMorph===!1&&te.morphTexture!==null||We.envMap!==He||ee.fog===!0&&We.fog!==Le||We.numClippingPlanes!==void 0&&(We.numClippingPlanes!==qe.numPlanes||We.numIntersection!==qe.numIntersection)||We.vertexAlphas!==Qe||We.vertexTangents!==ot||We.morphTargets!==Je||We.morphNormals!==Et||We.morphColors!==Zt||We.toneMapping!==Ht||We.morphTargetsCount!==Qt||!!We.lightProbeGrid!=R.state.lightProbeGridArray.length>0)&&(Mt=!0):(Mt=!0,We.__version=ee.version);let Rn=We.currentProgram;Mt===!0&&(Rn=zt(ee,J,te),x&&ee.isNodeMaterial&&x.onUpdateProgram(ee,Rn,We));let On=!1,Fn=!1,as=!1,Nt=Rn.getUniforms(),Vt=We.uniforms;if(U.useProgram(Rn.program)&&(On=!0,Fn=!0,as=!0),ee.id!==N&&(N=ee.id,Fn=!0),We.needsLights){let Ot=Ye(R.state.lightProbeGridArray,te);We.lightProbeGrid!==Ot&&(We.lightProbeGrid=Ot,Fn=!0)}if(On||k!==z){U.buffers.depth.getReversed()&&z.reversedDepth!==!0&&(z._reversedDepth=!0,z.updateProjectionMatrix()),Nt.setValue($,"projectionMatrix",z.projectionMatrix),Nt.setValue($,"viewMatrix",z.matrixWorldInverse);let Jn=Nt.map.cameraPosition;Jn!==void 0&&Jn.setValue($,_e.setFromMatrixPosition(z.matrixWorld)),H.logarithmicDepthBuffer&&Nt.setValue($,"logDepthBufFC",2/(Math.log(z.far+1)/Math.LN2)),(ee.isMeshPhongMaterial||ee.isMeshToonMaterial||ee.isMeshLambertMaterial||ee.isMeshBasicMaterial||ee.isMeshStandardMaterial||ee.isShaderMaterial)&&Nt.setValue($,"isOrthographic",z.isOrthographicCamera===!0),k!==z&&(k=z,Fn=!0,as=!0)}if(We.needsLights&&(hn.state.sunShadowMap.length>0&&Nt.setValue($,"sunShadowMap",hn.state.sunShadowMap,ue),hn.state.directionalShadowMap.length>0&&Nt.setValue($,"directionalShadowMap",hn.state.directionalShadowMap,ue),hn.state.spotShadowMap.length>0&&Nt.setValue($,"spotShadowMap",hn.state.spotShadowMap,ue),hn.state.pointShadowMap.length>0&&Nt.setValue($,"pointShadowMap",hn.state.pointShadowMap,ue)),te.isSkinnedMesh){Nt.setOptional($,te,"bindMatrix"),Nt.setOptional($,te,"bindMatrixInverse");let Ot=te.skeleton;Ot&&(Ot.boneTexture===null&&Ot.computeBoneTexture(),Nt.setValue($,"boneTexture",Ot.boneTexture,ue))}te.isBatchedMesh&&(Nt.setOptional($,te,"batchingTexture"),Nt.setValue($,"batchingTexture",te._matricesTexture,ue),Nt.setOptional($,te,"batchingIdTexture"),Nt.setValue($,"batchingIdTexture",te._indirectTexture,ue),Nt.setOptional($,te,"batchingColorTexture"),te._colorsTexture!==null&&Nt.setValue($,"batchingColorTexture",te._colorsTexture,ue));let Si=ae.morphAttributes;if((Si.position!==void 0||Si.normal!==void 0||Si.color!==void 0)&&K.update(te,ae,Rn),(Fn||We.receiveShadow!==te.receiveShadow)&&(We.receiveShadow=te.receiveShadow,Nt.setValue($,"receiveShadow",te.receiveShadow)),(ee.isMeshStandardMaterial||ee.isMeshLambertMaterial||ee.isMeshPhongMaterial)&&ee.envMap===null&&J.environment!==null&&(Vt.envMapIntensity.value=J.environmentIntensity),Vt.dfgLUT!==void 0&&(Vt.dfgLUT.value=hy()),Fn){if(Nt.setValue($,"toneMappingExposure",_.toneMappingExposure),We.needsLights&&_n(Vt,as),Le&&ee.fog===!0&&ze.refreshFogUniforms(Vt,Le),ze.refreshMaterialUniforms(Vt,ee,W,O,R.state.transmissionRenderTarget[z.id]),We.needsLights&&We.lightProbeGrid){let Ot=We.lightProbeGrid;Vt.probesSH.value=Ot.texture,Vt.probesMin.value.copy(Ot.boundingBox.min),Vt.probesMax.value.copy(Ot.boundingBox.max),Vt.probesResolution.value.copy(Ot.resolution)}Hr.upload($,ge(We),Vt,ue)}if(ee.isShaderMaterial&&ee.uniformsNeedUpdate===!0&&(Hr.upload($,ge(We),Vt,ue),ee.uniformsNeedUpdate=!1),ee.isSpriteMaterial&&Nt.setValue($,"center",te.center),Nt.setValue($,"modelViewMatrix",te.modelViewMatrix),Nt.setValue($,"normalMatrix",te.normalMatrix),Nt.setValue($,"modelMatrix",te.matrixWorld),ee.uniformsGroups!==void 0){let Ot=ee.uniformsGroups;for(let Jn=0,Ei=Ot.length;Jn<Ei;Jn++){let Kn=Ot[Jn];xe.update(Kn,Rn),xe.bind(Kn,Rn)}}return Rn}function _n(z,J){z.ambientLightColor.needsUpdate=J,z.lightProbe.needsUpdate=J,z.sunLights.needsUpdate=J,z.sunLightShadows.needsUpdate=J,z.directionalLights.needsUpdate=J,z.directionalLightShadows.needsUpdate=J,z.pointLights.needsUpdate=J,z.pointLightShadows.needsUpdate=J,z.spotLights.needsUpdate=J,z.spotLightShadows.needsUpdate=J,z.rectAreaLights.needsUpdate=J,z.hemisphereLights.needsUpdate=J}function An(z){return z.isMeshLambertMaterial||z.isMeshToonMaterial||z.isMeshPhongMaterial||z.isMeshStandardMaterial||z.isShadowMaterial||z.isShaderMaterial&&z.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(z,J,ae){let ee=ne.get(z);ee.__autoAllocateDepthBuffer=z.resolveDepthBuffer===!1,ee.__autoAllocateDepthBuffer===!1&&(ee.__useRenderToTexture=!1),ne.get(z.texture).__webglTexture=J,ne.get(z.depthTexture).__webglTexture=ee.__autoAllocateDepthBuffer?void 0:ae,ee.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(z,J){let ae=ne.get(z);ae.__webglFramebuffer=J,ae.__useDefaultFramebuffer=J===void 0},this.setRenderTarget=function(z,J=0,ae=0){F=z,P=J,D=ae;let ee=null,te=!1,Le=!1;if(z){let Ue=ne.get(z);if(Ue.__useDefaultFramebuffer!==void 0){U.bindFramebuffer($.FRAMEBUFFER,Ue.__webglFramebuffer),B.copy(z.viewport),q.copy(z.scissor),V=z.scissorTest,U.viewport(B),U.scissor(q),U.setScissorTest(V),N=-1;return}else if(Ue.__webglFramebuffer===void 0)ue.setupRenderTarget(z);else if(Ue.__hasExternalTextures)ue.rebindTextures(z,ne.get(z.texture).__webglTexture,ne.get(z.depthTexture).__webglTexture);else if(z.depthBuffer){let Qe=z.depthTexture;if(Ue.__boundDepthTexture!==Qe){if(Qe!==null&&ne.has(Qe)&&(z.width!==Qe.image.width||z.height!==Qe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ue.setupDepthRenderbuffer(z)}}let Ve=z.texture;(Ve.isData3DTexture||Ve.isDataArrayTexture||Ve.isCompressedArrayTexture)&&(Le=!0);let He=ne.get(z).__webglFramebuffer;z.isWebGLCubeRenderTarget?(Array.isArray(He[J])?ee=He[J][ae]:ee=He[J],te=!0):z.samples>0&&ue.useMultisampledRTT(z)===!1?ee=ne.get(z).__webglMultisampledFramebuffer:Array.isArray(He)?ee=He[ae]:ee=He,B.copy(z.viewport),q.copy(z.scissor),V=z.scissorTest}else B.copy(re).multiplyScalar(W).floor(),q.copy(fe).multiplyScalar(W).floor(),V=be;if(ae!==0&&(ee=S),U.bindFramebuffer($.FRAMEBUFFER,ee)&&U.drawBuffers(z,ee),U.viewport(B),U.scissor(q),U.setScissorTest(V),te){let Ue=ne.get(z.texture);$.framebufferTexture2D($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_CUBE_MAP_POSITIVE_X+J,Ue.__webglTexture,ae)}else if(Le){let Ue=J;for(let Ve=0;Ve<z.textures.length;Ve++){let He=ne.get(z.textures[Ve]);$.framebufferTextureLayer($.FRAMEBUFFER,$.COLOR_ATTACHMENT0+Ve,He.__webglTexture,ae,Ue)}}else if(z!==null&&ae!==0){let Ue=ne.get(z.texture);$.framebufferTexture2D($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,Ue.__webglTexture,ae)}N=-1};function Dn(z){let J=ne.get(z);return(J.__readFormat!==z.format||J.__readType!==z.type)&&(J.__readFormat=z.format,J.__readType=z.type,J.__formatReadable=H.textureFormatReadable(z.format),J.__typeReadable=H.textureTypeReadable(z.type)),J}this.readRenderTargetPixels=function(z,J,ae,ee,te,Le,Oe,Ue=0){if(!(z&&z.isWebGLRenderTarget)){st("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ve=ne.get(z).__webglFramebuffer;if(z.isWebGLCubeRenderTarget&&Oe!==void 0&&(Ve=Ve[Oe]),Ve){U.bindFramebuffer($.FRAMEBUFFER,Ve);try{let He=z.textures[Ue],Qe=He.format,ot=He.type;z.textures.length>1&&$.readBuffer($.COLOR_ATTACHMENT0+Ue);let Je=Dn(He);if(Je.__formatReadable===!1){st("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Je.__typeReadable===!1){st("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}J>=0&&J<=z.width-ee&&ae>=0&&ae<=z.height-te&&$.readPixels(J,ae,ee,te,Se.convert(Qe),Se.convert(ot),Le)}finally{let He=F!==null?ne.get(F).__webglFramebuffer:null;U.bindFramebuffer($.FRAMEBUFFER,He)}}},this.readRenderTargetPixelsAsync=async function(z,J,ae,ee,te,Le,Oe,Ue=0){if(!(z&&z.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ve=ne.get(z).__webglFramebuffer;if(z.isWebGLCubeRenderTarget&&Oe!==void 0&&(Ve=Ve[Oe]),Ve)if(J>=0&&J<=z.width-ee&&ae>=0&&ae<=z.height-te){U.bindFramebuffer($.FRAMEBUFFER,Ve);let He=z.textures[Ue],Qe=He.format,ot=He.type;z.textures.length>1&&$.readBuffer($.COLOR_ATTACHMENT0+Ue);let Je=Dn(He);if(Je.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Je.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Et=$.createBuffer();$.bindBuffer($.PIXEL_PACK_BUFFER,Et),$.bufferData($.PIXEL_PACK_BUFFER,Le.byteLength,$.STREAM_READ),$.readPixels(J,ae,ee,te,Se.convert(Qe),Se.convert(ot),0),$.bindBuffer($.PIXEL_PACK_BUFFER,null);let Zt=F!==null?ne.get(F).__webglFramebuffer:null;U.bindFramebuffer($.FRAMEBUFFER,Zt);let Ht=$.fenceSync($.SYNC_GPU_COMMANDS_COMPLETE,0);return $.flush(),await jf($,Ht,4),$.bindBuffer($.PIXEL_PACK_BUFFER,Et),$.getBufferSubData($.PIXEL_PACK_BUFFER,0,Le),$.bindBuffer($.PIXEL_PACK_BUFFER,null),$.deleteBuffer(Et),$.deleteSync(Ht),Le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(z,J=null,ae=0){let ee=Math.pow(2,-ae),te=Math.floor(z.image.width*ee),Le=Math.floor(z.image.height*ee),Oe=J!==null?J.x:0,Ue=J!==null?J.y:0;ue.setTexture2D(z,0),$.copyTexSubImage2D($.TEXTURE_2D,ae,0,0,Oe,Ue,te,Le),U.unbindTexture()},this.copyTextureToTexture=function(z,J,ae=null,ee=null,te=0,Le=0){let Oe,Ue,Ve,He,Qe,ot,Je,Et,Zt,Ht=z.isCompressedTexture?z.mipmaps[Le]:z.image;if(ae!==null)Oe=ae.max.x-ae.min.x,Ue=ae.max.y-ae.min.y,Ve=ae.isBox3?ae.max.z-ae.min.z:1,He=ae.min.x,Qe=ae.min.y,ot=ae.isBox3?ae.min.z:0;else{let Vt=Math.pow(2,-te);Oe=Math.floor(Ht.width*Vt),Ue=Math.floor(Ht.height*Vt),z.isDataArrayTexture?Ve=Ht.depth:z.isData3DTexture?Ve=Math.floor(Ht.depth*Vt):Ve=1,He=0,Qe=0,ot=0}ee!==null?(Je=ee.x,Et=ee.y,Zt=ee.z):(Je=0,Et=0,Zt=0);let Pt=Se.convert(J.format),Qt=Se.convert(J.type),We;J.isData3DTexture?(ue.setTexture3D(J,0),We=$.TEXTURE_3D):J.isDataArrayTexture||J.isCompressedArrayTexture?(ue.setTexture2DArray(J,0),We=$.TEXTURE_2D_ARRAY):(ue.setTexture2D(J,0),We=$.TEXTURE_2D),U.activeTexture($.TEXTURE0),U.pixelStorei($.UNPACK_FLIP_Y_WEBGL,J.flipY),U.pixelStorei($.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),U.pixelStorei($.UNPACK_ALIGNMENT,J.unpackAlignment);let hn=U.getParameter($.UNPACK_ROW_LENGTH),Mt=U.getParameter($.UNPACK_IMAGE_HEIGHT),Rn=U.getParameter($.UNPACK_SKIP_PIXELS),On=U.getParameter($.UNPACK_SKIP_ROWS),Fn=U.getParameter($.UNPACK_SKIP_IMAGES);U.pixelStorei($.UNPACK_ROW_LENGTH,Ht.width),U.pixelStorei($.UNPACK_IMAGE_HEIGHT,Ht.height),U.pixelStorei($.UNPACK_SKIP_PIXELS,He),U.pixelStorei($.UNPACK_SKIP_ROWS,Qe),U.pixelStorei($.UNPACK_SKIP_IMAGES,ot);let as=z.isDataArrayTexture||z.isData3DTexture,Nt=J.isDataArrayTexture||J.isData3DTexture;if(z.isDepthTexture){let Vt=ne.get(z),Si=ne.get(J),Ot=ne.get(Vt.__renderTarget),Jn=ne.get(Si.__renderTarget);U.bindFramebuffer($.READ_FRAMEBUFFER,Ot.__webglFramebuffer),U.bindFramebuffer($.DRAW_FRAMEBUFFER,Jn.__webglFramebuffer);for(let Ei=0;Ei<Ve;Ei++)as&&($.framebufferTextureLayer($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,ne.get(z).__webglTexture,te,ot+Ei),$.framebufferTextureLayer($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,ne.get(J).__webglTexture,Le,Zt+Ei)),$.blitFramebuffer(He,Qe,Oe,Ue,Je,Et,Oe,Ue,$.DEPTH_BUFFER_BIT,$.NEAREST);U.bindFramebuffer($.READ_FRAMEBUFFER,null),U.bindFramebuffer($.DRAW_FRAMEBUFFER,null)}else if(te!==0||z.isRenderTargetTexture||ne.has(z)){let Vt=ne.get(z),Si=ne.get(J);U.bindFramebuffer($.READ_FRAMEBUFFER,p),U.bindFramebuffer($.DRAW_FRAMEBUFFER,w);for(let Ot=0;Ot<Ve;Ot++)as?$.framebufferTextureLayer($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,Vt.__webglTexture,te,ot+Ot):$.framebufferTexture2D($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,Vt.__webglTexture,te),Nt?$.framebufferTextureLayer($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,Si.__webglTexture,Le,Zt+Ot):$.framebufferTexture2D($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,Si.__webglTexture,Le),te!==0?$.blitFramebuffer(He,Qe,Oe,Ue,Je,Et,Oe,Ue,$.COLOR_BUFFER_BIT,$.NEAREST):Nt?$.copyTexSubImage3D(We,Le,Je,Et,Zt+Ot,He,Qe,Oe,Ue):$.copyTexSubImage2D(We,Le,Je,Et,He,Qe,Oe,Ue);U.bindFramebuffer($.READ_FRAMEBUFFER,null),U.bindFramebuffer($.DRAW_FRAMEBUFFER,null)}else Nt?z.isDataTexture||z.isData3DTexture?$.texSubImage3D(We,Le,Je,Et,Zt,Oe,Ue,Ve,Pt,Qt,Ht.data):J.isCompressedArrayTexture?$.compressedTexSubImage3D(We,Le,Je,Et,Zt,Oe,Ue,Ve,Pt,Ht.data):$.texSubImage3D(We,Le,Je,Et,Zt,Oe,Ue,Ve,Pt,Qt,Ht):z.isDataTexture?$.texSubImage2D($.TEXTURE_2D,Le,Je,Et,Oe,Ue,Pt,Qt,Ht.data):z.isCompressedTexture?$.compressedTexSubImage2D($.TEXTURE_2D,Le,Je,Et,Ht.width,Ht.height,Pt,Ht.data):$.texSubImage2D($.TEXTURE_2D,Le,Je,Et,Oe,Ue,Pt,Qt,Ht);U.pixelStorei($.UNPACK_ROW_LENGTH,hn),U.pixelStorei($.UNPACK_IMAGE_HEIGHT,Mt),U.pixelStorei($.UNPACK_SKIP_PIXELS,Rn),U.pixelStorei($.UNPACK_SKIP_ROWS,On),U.pixelStorei($.UNPACK_SKIP_IMAGES,Fn),Le===0&&J.generateMipmaps&&$.generateMipmap(We),U.unbindTexture()},this.initRenderTarget=function(z){ne.get(z).__webglFramebuffer===void 0&&ue.setupRenderTarget(z)},this.initTexture=function(z){z.isCubeTexture?ue.setTextureCube(z,0):z.isData3DTexture?ue.setTexture3D(z,0):z.isDataArrayTexture||z.isCompressedArrayTexture?ue.setTexture2DArray(z,0):ue.setTexture2D(z,0),U.unbindTexture()},this.resetState=function(){P=0,D=0,F=null,U.reset(),Ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return vi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=wt._getDrawingBufferColorSpace(e),t.unpackColorSpace=wt._getUnpackColorSpace()}};var Ks=`vec4 cubic(sampler2D T, vec2 uv, int l){ vec2 z=vec2(textureSize(T,l)), p=uv*z-.5, f=fract(p), g=1.-f; p-=f; vec2 a=g*g*g/6., b=(4.-6.*f*f+3.*f*f*f)/6., d=f*f*f/6., c=1.-a-b-d, s=a+b, t=c+d, h=(p-.5+b/s)/z, k=(p+1.5+d/t)/z; float L=float(l);
  return (textureLod(T,h,L)*s.x+textureLod(T,vec2(k.x,h.y),L)*t.x)*s.y+(textureLod(T,vec2(h.x,k.y),L)*s.x+textureLod(T,k,L)*t.x)*t.y; }`;var Ld=21;function tu(n,e){let t=0,i=0,s=0,r=0,a=0,o=0;return c=>{if(c>1)return;if(o>0){o-=c;return}if(i+=c,++s<6||i<.7)return;let l=i/s*1e3;if(i=s=0,l<Ld){r=0;return}++r<2||(t<n-1?(t||(a=l),e(++t),o=.25,r=1):t&&l>a*.92&&(Ld=a*1.2,e(t=0),o=.25,r=0))}}var Dd=[1,.8,.62,.5];function nu(n,{reduced:e=!1,dense:t=!1},i){let s=new Ms({canvas:n,antialias:!t,alpha:!0,powerPreference:"high-performance"});s.setClearColor(0,0);let r={W:0,H:0,area:{x:0,y:0,w:1,h:1},aim:{x:0,y:0,w:1,h:1},mx:0,my:0,sx:0,sy:0,scroll:0,near:!1,down:!1,which:0,clock:0,scale:1,boost:1,reduced:e,small:matchMedia("(pointer: coarse)").matches},a=!1,o=!1,c=!1,l=0,f=3,m=-9;r.fit=h=>{r.boost=h,r.scale=1,v()},r.sure=!1;let u=i(s,r),d=tu(Dd.length,h=>{r.scale=Dd[h],v()});function v(){if(r.W=n.clientWidth,r.H=n.clientHeight,!r.W||!r.H)return;let h=devicePixelRatio||1;s.setPixelRatio((t?h<1.5?1.5:Math.min(h,2)*.8:Math.min(h,2))*r.scale*r.boost),s.setSize(r.W,r.H,!1),u.resize(s.getPixelRatio()),f=3}function I(h){if(c)return;requestAnimationFrame(I);let b=(h-l)/1e3||.016;if(l=h,!a||!o||document.hidden||!r.W||e&&f<=0)return;f--;let C=Math.min(b,.09);e||(r.clock+=C);let E=1-Math.exp(-(t?4.2:3)*C),T=1-Math.exp(-3.2*C);for(let R in r.area)r.area[R]+=(r.aim[R]-r.area[R])*(e?1:E);r.sx+=(r.mx-r.sx)*T,r.sy+=(r.my-r.sy)*T,u.render(C,r.near&&!r.down&&r.clock-m<2.6),!e&&!r.sure&&!r.hold&&d(b)}let g=new ResizeObserver(v);return g.observe(n),{start(){v(),Object.assign(r.area,r.aim),u.show(r.which,!0),a=!0,requestAnimationFrame(I)},show(h){h!==r.which&&(r.which=h,u.show(h,e),f=3)},visible(h){o=h,h&&(f=Math.max(f,2))},frame(h,b,C,E,T){Object.assign(r.aim,{x:h,y:b,w:C,h:E}),(T||!a)&&Object.assign(r.area,r.aim),u.frame?.(),f=Math.max(f,2)},mouse(h,b,C){r.mx=h,r.my=b,r.near=C,m=r.clock},away(){r.near=!1},drop(h){e||(r.down=h)},spin(h){e||u.spin?.(h)},sink(){u.sink?.()},drain(h){u.drain?.(h),f=Math.max(f,2)},dispose(){c=!0,g.disconnect(),u.dispose(),s.dispose(),s.forceContextLoss()},calm(...h){u.calm?.(...h),f=Math.max(f,2)},name(h){u.name?.(h),f=Math.max(f,2)},scroll(h){r.scroll=h},get which(){return r.which},get view(){return u},get state(){return{dropped:r.down,scale:r.scale,size:[r.W,r.H],...u.state?.()}}}}var iu=3.7,Fd=.235,Ua={liquid:[0,0],mercury:[0,1],night:[1,0]},uy={from:[0,.62,4.5],tilt:0,zoom:2.1,wide:1.5,edge:0,poles:[],rings:[],bias:-1.12,size:.235,tall:.4,hill:.12,splay:0,spire:0,drops:0,fall:0,print:0,mirror:1,mist:[5.2,3.4],sharp:4.4,open:[.19,.035,0,1],held:[.19,.035,0,1],read:1},tc=[{from:[0,1.11,4.5],tilt:.02,zoom:2.15,wide:1.68,poles:[[0,-.15,1.75,1]],size:.31,tall:.5,hill:.59,splay:.08,mirror:0,sharp:4.05},{from:[0,1.75,4.4],tilt:.25,zoom:2.15,wide:2.3,edge:.1,rings:[[-1.1,.05,.81,1],[.5,-.26,.54,-1],[1.65,.08,.38,1]],size:.34,tall:.62,hill:.04,mirror:0,mist:[5.2,2.4],sharp:4.6,open:[-.75,0,.002,1]},{from:[0,.6,4.6],wide:.9,spire:1,sharp:4.6,held:[-.1,0,-.022,.7],read:0},{from:[0,.7,4.6],drops:1,sharp:4.5,held:[0,0,.02,.88],read:0},{from:[0,.95,4.5],tilt:.06,wide:.9,fall:1,sharp:4.4,open:[-.42,0,0,1],held:[-.42,0,0,1]},{from:[0,3.2,3.5],tilt:.62,zoom:1.95,wide:1.35,edge:.18,bias:-.05,size:.15,tall:.085,hill:.1,print:1,mirror:0,mist:[5.5,.78],sharp:4.65,open:[-.85,0,-.01,.56],held:[-.8,0,-.008,.6]}].map(n=>({...uy,...n})),fy="out vec2 uv0; void main(){ uv0=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); }",ws="precision highp float; precision highp int; in vec2 uv0;",nc=`
  const float HALF=${iu.toFixed(3)};
  float rnd(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
  vec4 cubic(sampler2D T, vec2 uv){ vec2 z=vec2(textureSize(T,0)), p=uv*z-.5, f=fract(p), g=1.-f; p-=f; vec2 a=g*g*g/6., b=(4.-6.*f*f+3.*f*f*f)/6., d=f*f*f/6., c=1.-a-b-d, s=a+b, t=c+d, h=(p-.5+b/s)/z, k=(p+1.5+d/t)/z; return (textureLod(T,h,0.)*s.x+textureLod(T,vec2(k.x,h.y),0.)*t.x)*s.y+(textureLod(T,vec2(h.x,k.y),0.)*s.x+textureLod(T,k,0.)*t.x)*t.y; }`,dy=`${ws} out vec4 o; uniform sampler2D S; uniform vec2 dir; uniform float s1,s2; uniform bool one;
  void main(){ vec2 px=dir/vec2(textureSize(S,0)), acc=vec2(0.), w=vec2(0.); for(int i=-TAPS;i<=TAPS;i++){ float x=float(i); vec2 g=exp(-x*x*.5/vec2(s1*s1,s2*s2)); vec4 t=textureLod(S,uv0+px*x,0.); acc+=g*(one?t.xx:t.xy); w+=g; } o=vec4(acc/w,0.,1.); }`,py=`${ws} out vec4 o; uniform sampler2D S,B; uniform vec4 poles[2], rings[3], mag; uniform vec2 teeth[3],stir; uniform float dt,t,bias,press,print,size; uniform vec2 finger; uniform bool fresh;
  ${nc}
  void main(){ vec2 p=(uv0*2.-1.)*HALF, f=vec2(0.); float m=0.;
    for(int i=0;i<2;i++){ float k=length(p-poles[i].xy)/max(poles[i].z,.01); m+=poles[i].w*exp(-k*k*k*k*.55-k*k*.25); }
    float gear=0., tooth=0.; for(int i=0;i<3;i++){ vec2 d=p-rings[i].xy; float l=length(d), k=(l-rings[i].z)/.30, on=smoothstep(0.,.4,abs(rings[i].w)); m=max(m,on*exp(-k*k*k*k-k*k*.5)); gear=max(gear,on); tooth=max(tooth,on*(.5+.5*cos(teeth[i].x*atan(d.y,d.x)+teeth[i].y))*exp(-pow((l-rings[i].z)/.15,2.))); f+=vec2(-d.y,d.x)/max(l,.05)*rings[i].w*.20*smoothstep(1.7,.9,abs(k)); }
    // Constant Machines: every tooth of a wheel has its place, and the wheels mesh
    float line=gear*(tooth*2.3-1.3);
    // About: a fingerprint. Rings in the middle, arches underneath, and the ridges sort out the rest
    if(print>.01){ vec2 q=(p-finger)*vec2(1.,-.82); float l=length(q-vec2(.03*q.y,.10)), arch=q.y+1.18-.34*exp(-q.x*q.x*2.2), tilt=.05*sin(q.y*5.+q.x*3.); float k=min(length((q-vec2(.03*q.y,.10))*vec2(1.10,.92)),arch*.86+.12*q.x)+tilt*.5; line=print*cos(k*6.2831853/size); m=max(m,print*smoothstep(1.16,.98,length((p-finger)/vec2(1.02,1.30)))); }
    float c=length(p-mag.xy)/.55; m+=mag.w*exp(-c*c); m*=1.-press; f+=stir*exp(-c*c*.55); // the liquid is carried along by the hand
    vec2 at=uv0-f*dt/(2.*HALF); vec4 s=textureLod(S,at,0.); vec2 g=textureLod(B,at,0.).xy;
    if(fresh) s=vec4(rnd(gl_FragCoord.xy)*.8-.4,0.,0.,0.);
    m=min(m,1.25)*smoothstep(1.,.84,max(abs(uv0.x*2.-1.),abs(uv0.y*2.-1.))); float u=tanh((g.x-g.y)*9.+bias+line*1.9+(rnd(gl_FragCoord.xy+fract(t)*97.)-.5)*.03);
    o=vec4(mix(s.x,u,1.-exp(-dt*14.)),s.y+(m-s.y)*(1.-exp(-dt*(m>s.y?3.4:5.2))),0.,1.); }`,my=`${ws} out vec4 o; uniform sampler2D V; uniform vec4 hits[3]; uniform float dt;
  ${nc}
  void main(){ vec2 e=1./vec2(textureSize(V,0)), p=(uv0*2.-1.)*HALF; vec4 s=textureLod(V,uv0,0.); float n=0.; for(int j=-1;j<=1;j++) for(int i=-1;i<=1;i++) n+=textureLod(V,uv0+e*vec2(i,j),0.).x*(i==0&&j==0?0.:(i==0||j==0?.2:.05)); float dx=2.*HALF*e.x, v=s.y+dt*(1.25*1.25/(dx*dx)*3.*(n-s.x)-s.x*.6); v*=exp(-dt*.85); float h=s.x+v*dt; for(int i=0;i<3;i++){ vec2 d=(p-hits[i].xy)/hits[i].z; h+=hits[i].w*(1.-dot(d,d))*exp(-dot(d,d)); } h*=smoothstep(1.,.9,max(abs(uv0.x*2.-1.),abs(uv0.y*2.-1.))); o=vec4(clamp(h,-.16,.16),v,0.,1.); }`,gy=`${ws} out vec4 o; uniform sampler2D S,B; uniform float tall,hill,crest,phase; uniform vec4 pull;
  ${nc}
  void main(){ float a=cubic(S,uv0).y, c=clamp((cubic(B,uv0).x+.90)/1.80,0.,1.), cone=pow(1.-sqrt(max(0.,1.-c)),1.5), base=hill*a*a*(3.-2.*min(a,1.)); float most=tall*smoothstep(.10,.95,a)*(.30+.70*a); if(crest>.001){
    vec2 p=(uv0*2.-1.)*HALF;
    float x=p.x, z=p.y, t=phase-1.35;
    float center=.42*sin(t*.78);
    float spine=z+.34-.56*sin(x*1.5+t*.65);
    float d=spine-.2*sin(x*2.2-t);
    float w=.43+.13*cos(2.*x+t);
    float ridge=exp(-d*d/(w*w)-.29*(x-center)*(x-center));
    float lace=spine-.86-.22*cos(x*2.-t);
    float roll=exp(-lace*lace*14.-.29*(x+.85)*(x+.85));
    float tail=spine+.94+.2*sin(x*2.+t);
    float fold=exp(-tail*tail*9.-.4*(x-1.25)*(x-1.25));
    vec2 delta=p-pull.xy;
    float hand=pull.z*exp(-dot(delta,delta)*3.6);
    float field=min(1.,ridge+.46*roll+.65*fold);
    float height=(field+.52*hand*(1.-field))*(1.-smoothstep(2.8,3.65,max(abs(p.x),abs(p.y))));
    base=mix(base,hill*height*pull.w,crest);
    most=mix(most,tall*smoothstep(.20,1.,field+.45*hand)*pull.w,crest);
    cone=mix(cone,pow(cone,.85),crest);
  }
  o=vec4(base+most*cone,base,a,base+most); }`,xy=`${ws} out vec4 o; uniform sampler2D H,V,W; uniform vec3 eye,cx,cy,cz; uniform vec2 mid,res,mist,point; uniform vec4 mag,drops[8]; uniform float foc,t,gentle,lid,wordy,night,metal,splay,spire,girth,many,wall,floorY;
  ${nc}
  vec2 toUv(vec2 p){ return p/(2.*HALF)+.5; }
  bool inside(vec2 p){ return max(abs(p.x),abs(p.y))<HALF*.99; }
  float swell(vec2 p){ return .0035*(sin(p.x*2.1+p.y*1.3+t*.7)+sin(-p.x*1.4+p.y*2.7-t*.55)+.6*sin(p.x*4.3-p.y*3.1+t*.9)); }
  // PointOne: one point
  float peak(vec2 p){ if(spire<.002) return 0.; float l=length(p-point); return spire*(1.50*pow(max(0.,1.-l*.80/girth),5.2)+.05*exp(-l*l*3./(girth*girth))); }
  // Spikes lean away from the top of their hill, and toward the pointer
  vec2 lean(vec3 p){ vec2 d=mag.xy-p.xz; return p.xz*(1.-splay*p.y)-d*mag.z*exp(-dot(d,d)*1.6)*p.y; }
  float smin(float a, float b, float k){ float h=max(k-abs(a-b),0.)/k; return min(a,b)-h*h*k*.25; }
  float beads(vec3 p){ float d=9.; for(int i=0;i<8;i++) d=smin(d,length(p-drops[i].xyz)-drops[i].w,.16); return d; }
  float map(vec3 p){ vec2 q=lean(p); vec2 w=toUv(q); bool in0=inside(q); vec4 h=in0?textureLod(H,w,0.):vec4(0.); if(FULL&&in0&&abs(p.y-h.x)<.14) h.x=cubic(H,w).x; float v=in0?textureLod(V,w,0.).x:0., s=peak(q), d=max((p.y-h.x-v-s)*(spire>.002?.24:gentle*(1.-.58*smoothstep(.50,.92,p.y/max(h.w,.05))*step(.30,h.w))),(p.y-h.w-s*1.05-.10-v)*(spire>.002?.24:mix(.55,.16,clamp(splay*12.5,0.,1.)))); return many>.01?smin(d,beads(p),.24):d; }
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
    float strip=pane(r,normalize(vec3(-.82,.26,.52)),vec2(.115,.56),.065+s);
    float rim=pane(r,normalize(vec3(.74,.18,.65)),vec2(.055,.65),.045+s);
    return mix(a,b,night)+flatly*splay*(1.-metal*.85)*vec3(94.*strip+50.*rim); }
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
    float bend=length(normal(p+side*reach,px*1.2)-n)/reach*px; vec3 col=min(shade(p,rd,g,n,clamp(bend*2.2,0.,.6),clamp(sqrt(bend*1.3),.02,.60)),vec3(14.)); float al=exp(-pow(max(0.,g-mist.x)/mist.y,2.)*1.4); o=vec4(col.r*al,g,col.b*al,al); }`,vy=`${ws} out vec4 o; uniform sampler2D C; uniform vec2 res; uniform float sharp,open,night,grain,foot,metal;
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
    vec4 glow=(pic(uv0,3.)+pic(uv0,4.)+pic(uv0,5.)+pic(uv0,6.))*.25; acc.rgb+=max(glow.rgb-vec3(.25)*glow.a,0.)*mix(.02,.09,night); vec3 col=acc.rgb/max(acc.a,.001); col=col*(2.51*col+.03)/(col*(2.43*col+.59)+.14); col=pow(clamp(col,0.,1.),vec3(1./2.2)); col*=mix(.36,1.,smoothstep(foot,foot+res.y*mix(.13,.26,metal),gl_FragCoord.y)); o=vec4(clamp(col,0.,1.)*acc.a,acc.a); }`,yy=`${ws} out vec4 o; uniform sampler2D F,P; uniform float k; void main(){ ivec2 c=ivec2(gl_FragCoord.xy), m=textureSize(F,0)-1; vec4 now=texelFetch(F,c,0), a=now, b=now, s=now, q=now*now; for(int j=-1;j<=1;j++) for(int i=-1;i<=1;i++) if(i!=0||j!=0){ vec4 v=texelFetch(F,clamp(c+ivec2(i,j),ivec2(0),m),0); a=min(a,v); b=max(b,v); s+=v; q+=v*v; } s/=9.; vec4 d=sqrt(max(q/9.-s*s,0.))*1.6; vec4 old=clamp(texelFetch(P,c,0),max(a,s-d),min(b,s+d)); o=mix(old,now,k); }`,_y=`${ws} out vec4 o; uniform sampler2D F; uniform vec2 px; uniform float soft,grain,night; void main(){ vec2 h=px*soft; o=(texture(F,uv0+vec2(h.x,h.y*.4))+texture(F,uv0+vec2(-h.x*.4,h.y))+texture(F,uv0+vec2(-h.x,-h.y*.4))+texture(F,uv0+vec2(h.x*.4,-h.y)))*.25; o.rgb=clamp(o.rgb+(fract(52.9829189*fract(dot(gl_FragCoord.xy+grain,vec2(.06711056,.00583715))))-.5)*mix(1.6,2.4,night)/255.*o.a,0.,o.a); }`,Nd=(n,{reduced:e,look:t="liquid",start:i=0})=>nu(n,{reduced:e,dense:!0},(s,r)=>{let a=r.small,o=a?384:640,c=a?96:160,l=(ge=0,ke=0,Ye=0)=>new ie(ge,ke,Ye),f=(ge=0,ke=0)=>new tt(ge,ke),m=ge=>Array.from({length:ge},()=>new vt),u=s.extensions.has("OES_texture_float_linear")&&s.extensions.has("EXT_color_buffer_float"),d=u?Nn:St,v=ge=>new At(ge,ge,{type:d,minFilter:mt,magFilter:mt,depthBuffer:!1}),I=v(o),g=v(o),h=v(c),b=v(c),C=v(o),E=v(o),T=v(a?896:1792),R=new At(4,4,{type:St,minFilter:mt,magFilter:mt,depthBuffer:!1}),L=new At(4,4,{minFilter:mt,magFilter:mt,depthBuffer:!1}),M=()=>new At(4,4,{type:St,minFilter:mt,magFilter:mt,depthBuffer:!1}),A=M(),_=M(),y=0,x=!0;R.texture.generateMipmaps=!0,R.texture.minFilter=pn;let S=new si,p=new Wt,w=new ft(new $t(2,2));w.frustumCulled=!1,p.add(w);let P=Fd/6.54*o/(2*iu),D=P*1.9,F=(ge,ke,Ye={})=>new bt({glslVersion:La,vertexShader:fy,fragmentShader:ge,uniforms:ke,defines:Ye,depthTest:!1,depthWrite:!1,blending:Gt}),N=ge=>Object.fromEntries(Object.entries(ge).map(([ke,Ye])=>[ke,{value:Ye}])),k=document.createElement("canvas"),B=new Ir(k);k.width=k.height=4,B.generateMipmaps=!0,B.minFilter=pn,B.colorSpace=ri;let q=N({S:null,dir:f(1,0),s1:P,s2:D,one:!0}),V=N({S:null,B:null,poles:m(2),rings:m(3),teeth:Array.from({length:3},()=>f()),stir:f(),mag:new vt(9,9,0,0),dt:1/60,t:0,bias:-1.1,press:0,print:0,size:Fd,finger:f(),fresh:!0}),G=N({V:null,hits:m(3),dt:1/120}),Z=N({S:null,B:null,tall:0,hill:0,crest:0,phase:0,pull:new vt}),X=N({H:T.texture,V:null,W:B,eye:l(),cx:l(),cy:l(),cz:l(),mid:f(),res:f(4,4),mist:f(5,3),point:f(),mag:l(9,9,0),drops:m(8),foc:1,t:0,gentle:.24,lid:1.6,wordy:0,night:0,metal:0,splay:0,spire:0,girth:1,floorY:0,many:0,wall:-3.4}),O=N({C:R.texture,res:f(4,4),sharp:4,open:.055,night:0,grain:0,foot:0,metal:0}),W=N({F:null,px:f(1,1),soft:.36,grain:0,night:0}),Y=N({F:L.texture,P:null,k:1});X.mag.value=new vt(9,9,0,0);let se={blur:F(dy,q,{TAPS:Math.ceil(D*2.6*1.45)}),grow:F(py,V),waves:F(my,G),raise:F(gy,Z),scene:F(xy,X,{STEPS:a?160:240,FULL:"false",FINE:a?".0003":".0002",BOUNCE:a?24:40}),lens:F(vy,O,{BLUR:a?14:36}),keep:F(yy,Y),clean:F(_y,W)},re=(ge,ke)=>{w.material=ge,s.setRenderTarget(ke),s.render(p,S)},fe=!1,be=!1,ye=!1,pe=0,ve=i,me=i,_e=-1,Ee=new Uint8Array(4);(async()=>{await Promise.resolve();let ge=[];for(let ke of Object.keys(se).reverse()){let Ye=new ft(w.geometry,se[ke]),Ke=new Wt;Ye.frustumCulled=!1,Ke.add(Ye),s.setRenderTarget(ke==="scene"?R:ke==="lens"?L:ke==="keep"?A:ke==="clean"?null:I),ge.push(s.compileAsync(Ke,S))}s.setRenderTarget(null),await Promise.all(ge),fe=!be})();let oe=Ih.clamp,Q=(ge,ke,Ye)=>ge+(ke-ge)*Ye,we=(ge,ke,Ye)=>{let Ke=oe((Ye-ge)/(ke-ge),0,1);return Ke*Ke*(3-2*Ke)},$=["tilt","zoom","wide","edge","bias","size","tall","hill","splay","spire","drops","fall","print","mirror","sharp","read"],Fe=ge=>({...Object.fromEntries($.map(ke=>[ke,ge[ke]])),...Object.fromEntries(["open","held"].flatMap(ke=>ge[ke].map((Ye,Ke)=>[ke+Ke,Ye]))),x:ge.from[0],y:ge.from[1],z:ge.from[2],m0:ge.mist[0],m1:ge.mist[1]}),Ne=tc.map(Fe),H={...Ne[i]},U={...H},j=9,ne=1.7,ue=ge=>ge<.5?8*ge*ge*ge*ge:1-Math.pow(-2*ge+2,4)/2,Me={n:Ua[t][0],m:Ua[t][1],tn:Ua[t][0],tm:Ua[t][1]},Te=0,ce=1,de=0,Pe=0,ze=0,Ie=0,Re=0,qe=!1,$e=!0,je=400,K=0,Ae=0,he=0,Se=0,Ce=0,xe=0,Ze=!1,Xe=0,It=9,dt=0,an=0,mn=0,is=!1,ss=!1,ht=f(9,9),tn=f(9,9),Zn=f(),rs=f(),zi=[],De=(ge,ke,Ye,Ke)=>{zi.length<6&&zi.push([ge,ke,Ye,Ke])};function Ge(ge){q.one.value=!0,q.S.value=I.texture,q.dir.value.set(1,0),re(se.blur,C),q.one.value=!1,q.S.value=C.texture,q.dir.value.set(0,1),re(se.blur,E),V.S.value=I.texture,V.B.value=E.texture,V.dt.value=ge,V.t.value+=ge,re(se.grow,g),[I,g]=[g,I],V.fresh.value=!1}let rt=(ge,ke)=>Math.round(2*Math.PI*ge/ke);function ct(ge){let ke=(V.t.value*.2+Ae)*2*Math.PI/ge.size,Ye=0;ge.rings.forEach((Ke,_n)=>{let An=rt(Ke[2],ge.size),Dn=ge.rings[_n-1];if(Dn){let z=Math.atan2(Ke[1]-Dn[1],Ke[0]-Dn[0]);Ye=Math.PI-(rt(Dn[2],ge.size)*z+Ye)-An*(z+Math.PI)}V.teeth.value[_n].set(An,Ye-Math.sign(Ke[3])*ke)})}function at(ge){ct(ge),V.poles.value.forEach((ke,Ye)=>{let Ke=ge.poles[Ye];Ke?ke.set(Ke[0],Ke[1],Ke[2],Ke[3]):ke.w=0}),V.rings.value.forEach((ke,Ye)=>{let Ke=ge.rings[Ye];Ke?ke.set(Ke[0],Ke[1],Ke[2],Ke[3]):ke.w=0})}function _t(){q.s1.value=H.size/6.54*o/(2*iu),q.s2.value=q.s1.value*1.9,V.size.value=H.size,V.print.value=H.print,V.bias.value=H.bias}function zt(ge){at(tc[ve]),_t(),V.press.value=ge,V.fresh.value=!0;for(let ke=0;ke<320;ke++)Ge(1/40)}return{show(ge,ke){ge===ve&&!ke||(ve=ge,Object.assign(U,H),j=0,ss=!ke,(ke||r.reduced)&&(Object.assign(H,Ne[ge]),j=9,r.reduced&&(K=0)))},tone(ge,ke){[Me.tn,Me.tm]=Ua[ge],(ke||r.reduced)&&(Me.n=Me.tn,Me.m=Me.tm)},words(ge){if(Ie=0,!ge)return;(()=>{let Ye=r.W,Ke=r.H,_n=Math.min(1,1400/Ye),An=k.getContext("2d");k.width=Math.round(Ye*_n),k.height=Math.round(Ke*_n),An.scale(_n,_n),An.fillStyle="#fff";let Dn=getComputedStyle(ge),z=n.getBoundingClientRect();An.font=`${Dn.fontWeight} ${Dn.fontSize} ${Dn.fontFamily}`,An.letterSpacing=Dn.letterSpacing,An.textBaseline="alphabetic";let J=document.createRange(),ae=document.createTreeWalker(ge,NodeFilter.SHOW_TEXT),ee;for(;ee=ae.nextNode();){let te="",Le=null,Oe=0,Ue=0,Ve=()=>{if(!te.trim())return;let He=An.measureText(te),Qe=Ue-Le;An.fillText(te,Oe-z.left,Le-z.top+(Qe+He.fontBoundingBoxAscent-He.fontBoundingBoxDescent)/2)};for(let He=0;He<ee.length;He++){J.setStart(ee,He),J.setEnd(ee,He+1);let Qe=J.getClientRects()[0];Qe&&((Le===null||Math.abs(Qe.top-Le)>4)&&(Ve(),te="",Le=Qe.top,Oe=Qe.left,Ue=Qe.bottom),te+=ee.data[He])}Ve()}B.dispose(),B.needsUpdate=!0,Ie=1})()},room(ge){je=ge},drain(ge){Pe=ge},splash:De,grip(ge){xe=ge?1:0},poke(){Ze=!r.reduced},rouse(ge){mn=ge&&!r.reduced?1:0},resize(ge){let ke=Math.round(r.W*ge),Ye=Math.round(r.H*ge);for(let Ke of[R,L,A,_])Ke.setSize(ke,Ye);x=!0,W.px.value.set(1/ke,1/Ye),X.res.value.set(ke,Ye),O.res.value.set(ke,Ye)},render(ge,ke){if(r.hold=!fe||_e<0||r.clock-_e<1.6||j<1,!fe)return;let Ye=r.clock,Ke=et=>r.reduced?1:1-Math.exp(-et*ge),_n=_e<0;_n&&(zt(0),ce=0,_e=Ye),j+=ge/ne;let An=j>=1?1:ue(j),Dn=Ne[ve];for(let et in H)H[et]=Q(U[et],Dn[et],An);j<1&&(H.y+=Math.sin(Math.PI*An)*.35),Me.n+=(Me.tn-Me.n)*Ke(3.2),Me.m+=(Me.tm-Me.m)*Ke(3.2),X.night.value=O.night.value=Me.n,X.metal.value=O.metal.value=Me.m,ze+=(Ie-ze)*Ke(Ie?3:9),X.wordy.value=ze*H.mirror*(1-oe(de/.35,0,1)*(1-H.read));let z=!_n&&(r.down||Ye-_e<.42&&!r.reduced);if(ce+=((z?1:0)-ce)*Ke(z?12:6),z?is=!0:is&&ce<.16&&(is=!1,an+=2.6),ss&&j>.6&&(ss=!1,an+=2.2),!r.reduced)for(let et=0;et<3;et++){let Tt=ge/3;an+=((.1*mn-dt)*120-an*6.5)*Tt,dt=oe(dt+an*Tt,-.12,.26)}let J=1+dt;de+=(Pe-de)*Ke(8);let{W:ae,H:ee,area:te}=r,Le=s.getPixelRatio(),Oe=oe(de/.35,0,1),Ue=Math.max(0,de-.35),Ve=ae<ee*1.15?"held":"open",He=Math.hypot(H.z,H.y*.4),Qe=Math.min(te.h*H.zoom,ae/2*He/H.wide,ae<ee*1.15?je/.52/Math.max(.01,H.print):1e5)*(1+.05*Ue)*Q(Ve==="held"?1+.12*Math.max(H.spire,H.fall,H.drops):1,H[Ve+3],Oe),ot=r.reduced?0:1,Je=H.x+r.sx*.42+ot*.1*Math.sin(Ye*.13),Et=oe(H.fall,0,1),Zt=H.y-r.sy*.1+ot*.03*Math.sin(Ye*.21)+Oe*H[Ve+0]+Ue*.55*(1-Et),Ht=H.tilt+Oe*H[Ve+1]+Ue*.1*(1-Et),Pt=X.eye.value.set(Je,Math.max(.2,Zt),H.z),Qt=X.cz.value.set(-Je/H.z*.9,-Math.tan(Ht),-1).normalize(),We=X.cx.value.set(-Qt.z,0,Qt.x).normalize();X.cy.value.crossVectors(We,Qt);let hn=te.x+te.w/2,Mt=Math.tan(Ht),Rn=Zt*H.edge,On=te.y-Qe*(Rn-Mt)/(1+Rn*Mt)-Oe*H[Ve+2]*ee;X.mid.value.set(hn*Le,(ee-On)*Le),X.foc.value=Qe*Le,X.mist.value.set(H.m0,H.m1),X.splay.value=H.splay,X.spire.value=H.spire*(1+dt*.55)*(1-.92*ce)*(ae<ee*1.15?.35:1),X.girth.value=ae<ee*1.15?.56:1,X.floorY.value=(ee-te.y-je)*Le,O.foot.value=(ee-te.y-je-6)*Le,X.many.value=Math.max(H.drops,H.fall),X.lid.value=Math.max(.1,H.tall*Math.max(1,J)+H.hill+.06,H.spire*1.62*Math.max(1,1+dt*.55),H.drops*1.95,H.fall*2),X.gentle.value=oe(.24*3.4/Math.max(.1,H.tall*J/H.size),.24,.6)*(a?1.1:1),O.sharp.value=H.sharp;let Fn=oe(H.splay/.08,0,1);O.open.value=Q(.055,.02,Fn),W.soft.value=Q(.36,.18,Fn);let as=((r.mx*.5+.5)*ae-hn)/Qe,Nt=-((r.my*.5+.5)*ee-On)/Qe,Vt=l().copy(Qt).addScaledVector(We,as).addScaledVector(X.cy.value,Nt),Si=Vt.y<-.02?(Pt.y-.12)/-Vt.y:9,Ot=Math.min(Si,6.2/Math.max(.2,-Vt.z));Zn.set(Pt.x+Vt.x*Ot,oe(Pt.z+Vt.z*Ot,-2.2,1.35)),It=ke||r.down?0:It+ge;let Jn=ve===0&&It>2.4&&ot;if(Xe+=((Jn?1:0)-Xe)*Ke(Jn?.8:5),ke)ht.x>8&&(ht.copy(Zn),tn.copy(Zn)),ht.lerp(Zn,Ke(9));else if(Jn){let et=Math.min(1.25,ae/2/Qe*He*.62),Tt=et*Math.sin(Ye*.31),jn=.05+.55*Math.sin(Ye*.23+1);ht.x>8&&(ht.set(Tt,jn),tn.copy(ht)),ht.x+=(Tt-ht.x)*Ke(1.1),ht.y+=(jn-ht.y)*Ke(1.1)}Ze&&(Ze=!1,De(Zn.x,Zn.y,.17,-.055)),Ce+=(xe-Ce)*Ke(8),rs.set(oe((ht.x-tn.x)/Math.max(ge,.008),-2.4,2.4),oe((ht.y-tn.y)/Math.max(ge,.008),-2.4,2.4)).multiplyScalar(ke&&ot?.22+.68*Ce:0),V.stir.value.lerp(rs,Ke(14));let Ei=0;if(Ce>.05&&ke){let et=(ht.x-tn.x)/Math.max(ge,.008),Tt=(ht.y-tn.y)/Math.max(ge,.008),jn=tc[ve].rings;if(jn.length){let Qn=jn.reduce((cr,Bs)=>Math.abs(Math.hypot(ht.x-cr[0],ht.y-cr[1])-cr[2])<Math.abs(Math.hypot(ht.x-Bs[0],ht.y-Bs[1])-Bs[2])?cr:Bs),ta=ht.x-Qn[0],co=ht.y-Qn[1];Ei=Math.sign(Qn[3])*(ta*Tt-co*et)/Math.max(.3,Math.hypot(ta,co))}else Ei=-et*.9;he+=(oe(Ei,-1.5,1.5)-he)*Ke(9)*Ce}if(Te+=((ke?1:0)-Te)*Ke(ke?5:1.6),ht.x<8){let et=Math.min(1.5,Math.hypot(ht.x-tn.x,ht.y-tn.y)/Math.max(ge,.008));ke&&et>.15&&!r.reduced&&De(ht.x,ht.y,.16,-.0035*et*Math.min(1,ge*60))}tn.copy(ht),V.mag.value.set(ht.x,ht.y,0,Math.max(Te*(ve===0?.32:.95)*(1+.3*Ce),Xe*.12)),X.mag.value.set(ht.x,ht.y,Math.max(Te*(.45+.2*Ce),Xe*.15),0),V.press.value=ce,at(tc[ve]),ve===0&&V.poles.value[0].set(.16*Math.sin(Ye*.23)*ot,-.15+.1*Math.sin(Ye*.31)*ot,1.75,1),_t(),Z.tall.value=H.tall*Q(J,Math.min(J,1.06),Fn),Z.hill.value=H.hill,X.gentle.value=Q(X.gentle.value,.19,Fn),Z.crest.value=Fn,Z.phase.value=ot*Ye*.38,Z.pull.value.set(ht.x,ht.y,Te*(.6+Ce*.4),1-ce);let Kn=ae<ee*1.15,ao=(et,Tt=0)=>(Kn?Tt:et)*ae/2/Qe*He;X.point.value.set(ao(.6,.46),-.1),V.finger.value.set(ao(.4),Kn?.1:-.12);let Xu=Math.floor(Ye/6);Xu!==Re&&(Re=Xu,H.spire>.5&&!r.reduced&&De(X.point.value.x,X.point.value.y,.3,.024));let Os=Ye%4.4,Cc=Os<.86,v0=1.9-2.45*Os*Os,oo=oe((Os-.98)/1.35,0,1),Ic=(Kn?.55:.92)*Math.sin(Math.PI*Math.pow(oo,.8)),lo=oe((Os-1.35)/1.25,0,1),ea=ao(.4,.42);if(!Cc&&!qe&&(qe=!0,H.fall>.5&&!r.reduced&&De(ea,.1,.17,-.12)),Cc&&(qe=$e=!1),!$e&&Os>2.55&&($e=!0,H.fall>.5&&!r.reduced&&De(ea,.1,.12,-.05)),X.drops.value.forEach((et,Tt)=>{if(H.fall>H.drops){if(Tt&&!r.reduced){let Ju=Kn?.72:1;if(Tt===7)return et.set(ea,lo>0&&lo<1?Ic*.2+(Kn?.62:1.05)*Math.sin(Math.PI*(.38+.62*lo)):-3,.1,.075*Ju*H.fall*we(0,.1,lo));let Ku=(Tt-1)/5;return et.set(ea,oo>0&&oo<1?Ic*Ku:-3,.1,Q(.15,.06,Math.pow(Ku,.7))*Ju*H.fall*we(0,.25,Ic))}let y0=Tt?.001:(Kn?.085:.145)*oe(Os<.86?1:0,0,1)*H.fall;return et.set(ea,Tt?-3:r.reduced?.75:Cc?v0:-3,.1,r.reduced&&!Tt?.145:y0)}let jn=Ye*.2+Ae*1.2+Tt*2.39996+.4*Math.sin(Ye*.4+Tt),Qn=Tt?.46+.14*Tt:.05,ta=.78+.5*Math.sin(Ye*(.34+.03*Tt)+Tt*2.1)+(Tt?.14:.1),co=Kn?.55-.13*Oe:1.35,cr=[.4,.25,.18,.22,.14,.17,.11,.13][Tt]*(Kn?.72:1);et.set(ao(.34,.3+.16*Oe)+Math.cos(jn)*Qn*co,Q(-.7,Kn?ta*.62+.04:ta,H.drops),Math.sin(jn)*Qn*.75-.1,cr*(1-.25*ce)*(1+oo*.5));let Bs=et.y-et.w;H.drops>.8&&Bs<.02&&Bs>-.1&&Math.random()<ge*5&&!r.reduced&&De(et.x,et.z,.12,-.01),Te>.01&&(et.x+=(ht.x-et.x)*Te*.22,et.z+=(ht.y-et.z)*Te*.16)}),he*=Math.exp(-2*ge),Ae+=he*ge,Se=Math.min(Se+ge*(j<1.4?1.7:1),.07),r.reduced)for(let et=0;et<200;et++)Ge(1/40);else{let et=0;for(;Se>=1/60&&et++<3;)Ge(1/60),Se-=1/60}for(let et=0;et<2;et++)G.hits.value.forEach((Tt,jn)=>{let Qn=et?0:zi.shift();Qn?Tt.set(...Qn):Tt.set(9,9,1,0)}),G.V.value=h.texture,G.dt.value=Math.min(ge,.02)/2,re(se.waves,b),[h,b]=[b,h];q.one.value=!0,q.S.value=I.texture,q.dir.value.set(1,0),re(se.blur,C),q.one.value=!1,q.S.value=C.texture,q.dir.value.set(0,1),re(se.blur,E),Z.S.value=I.texture,Z.B.value=E.texture,re(se.raise,T),X.V.value=h.texture,X.t.value=r.reduced?3:Ye;let $u=X.mid.value.clone(),Yu=(et,Tt)=>{let jn=1,Qn=0;for(;et;)jn/=Tt,Qn+=jn*(et%Tt),et=et/Tt|0;return Qn},Pc=et=>{y=y%16+1,X.mid.value.set($u.x+Yu(y,2)-.5,$u.y+Yu(y,3)-.5),O.grain.value=y*5.588,W.grain.value=r.reduced?0:y*7.13,W.night.value=Me.n,Y.k.value=x?1:et,Y.P.value=_.texture,re(se.scene,R),re(se.lens,L),re(se.keep,A),W.F.value=A.texture,re(se.clean,null),[A,_]=[_,A],x=!1};if(r.reduced&&!_n)for(let et=0;et<12;et++)Pc(1/(et+1));else Pc(j<1?.5:ke?.22:.12);if(!_n)return;let Lc=s.getContext(),Zu=()=>Lc.readPixels(0,0,1,1,Lc.RGBA,Lc.UNSIGNED_BYTE,Ee);Zu(),pe=1e3;for(let et=0;et<2;et++){let Tt=performance.now();Pc(),Zu(),pe=Math.min(pe,performance.now()-Tt)}r.sure=pe>.2&&pe<(a?2.5:6),pe>.2&&pe<7?r.fit(a?pe<2?1.75:pe<3.5?1.4:1:1.33):pe>11&&r.fit(oe(Math.sqrt(10/pe),.4,1)),r.reduced||(zt(1),ce=1),ye=!0},state:()=>({shot:ve,beat:+(r.clock%4.4).toFixed(2),go:+Math.min(1,j).toFixed(2),ready:ye,cost:+pe.toFixed(1),power:+Te.toFixed(2),calm:+ce.toFixed(2),night:+Me.n.toFixed(2),metal:+Me.m.toFixed(2),words:+ze.toFixed(2),leap:+dt.toFixed(3),spun:+Ae.toFixed(2),ghost:+Xe.toFixed(2),grip:+Ce.toFixed(2),at:[+ht.x.toFixed(2),+ht.y.toFixed(2)]}),dispose(){be=!0;for(let ge of[I,g,C,E,T,h,b,R,L,A,_,B,w.geometry,...Object.values(se)])ge.dispose()}}});var ic={constant:"constant-machines",pointone:"pointone",lab:"lab",essays:"essays",about:"about"},ai=Object.keys(ic),su=typeof document>"u"?"/":new URL("..",import.meta.url).pathname,jt=n=>su+(n?ic[n]?ic[n]+"/":n.startsWith("lab-")?`lab/${n.slice(4)}/`:`essays/${n}/`:"");function ru(n){if(!n.startsWith(su))return null;let[e,t,i]=n.slice(su.length).replace(/index\.html$/,"").split("/").filter(Boolean);if(!e)return"";let s=ai.find(r=>ic[r]===e);return!s||i?null:t?s==="lab"?"lab-"+t:s==="essays"?t:null:s}var kd="krishsharma2308@gmail.com",Ud=(n,e)=>`<a href="${jt(n)}">${e}</a>`,bs=[{id:"",name:"Krish Sharma",em:5.18,em2:2.99,text:`Engineer in New York. I work on AI for invoices, orders and billable hours, at ${Ud("constant","Constant Machines")} and ${Ud("pointone","PointOne")}.`,acts:[]},{id:"constant",name:"Constant Machines",em:7.9,em2:4.12,text:"AI that checks invoices, chases missing documents and keeps orders moving.",acts:[["See it work",jt("constant")]]},{id:"pointone",name:"PointOne",em:4.12,text:"Where I\u2019m an engineer. It writes up a lawyer\u2019s day as time entries.",acts:[["See it work",jt("pointone")]]},{id:"lab",name:"Lab",em:1.67,text:"Games, small AI models and simulations. All of them run in the page.",acts:[["Open the Lab",jt("lab")]]},{id:"essays",name:"Essays",em:3.13,text:"Three short essays on progress, luck and proof.",acts:[["Read them",jt("essays")]]},{id:"about",name:"About",em:2.71,text:"Before this, Morgan Stanley and machine learning research at Georgia Tech.",acts:[["More",jt("about")],["Email me",`mailto:${kd}`]]}],js="https://constantmachines.com",Od="https://pointone.com",Bd=Od+"/blog/join-startup-vs-start-company",au={constant:{text:"AI that works the way you do. We build and run tools that check invoices, chase missing documents and keep orders moving, inside the systems a business already uses.",link:["constantmachines.com",js+"/"],first:["Six paid orders. Six jobs in the queue. Two orders are missing.","Check your own",js+"/order-check"],second:["We had two AI models do the billing for 40 made-up customers.","Read the test",js+"/billing-test"],more:[["The shift that missed Friday\u2019s invoice","Staffing. Eight hours approved twelve minutes late.",js+"/staffing"],["Two shops, one booking number","Auto repair. An AI receptionist and a brake inspection.",js+"/bookings"],["What happens when a buyer clicks Send twice?","A test of our own quote form.",js+"/form-retries"],["How much time did the AI actually save?","Counting the checking and the corrections too.",js+"/cost-of-review"]]},pointone:{text:"I\u2019ve been an engineer here since January 2026. PointOne captures a lawyer\u2019s work as it happens, writes it up as time entries, and checks each one against the client\u2019s billing rules before it reaches a bill.",link:["pointone.com",Od+"/"],first:["A lawyer\u2019s day comes in pieces. The bill needs it in tenths of an hour.","A made-up day."],second:["This client won\u2019t pay for three tasks billed as one.","A made-up entry."],figures:[["270+","firms use PointOne"],["9<i>\u2013</i>15%","more billable hours captured"],["30 min","saved per person, every day"]],source:"PointOne\u2019s own figures, December 2026",quote:"I felt that if this exact same group of people were building in nearly any other space, they would still be one of the highest-performing teams.",from:["Why I joined PointOne",Bd]}},ou={lead:"I\u2019m an engineer in New York. I work on turning a day\u2019s work into an accurate bill.",text:[`I joined PointOne in January 2026 instead of starting another company. I\u2019d cofounded a few by then. Some failed and one was acquired. What decided it was the team, and <a href="${Bd}">PointOne wrote about why</a>.`,"At Constant Machines we look at the same kind of problem in other businesses: an order that never reached the queue, a shift that missed the invoice, one booking number used by two shops.","I studied computer science at Georgia Tech. Before PointOne I worked on portfolio models at Morgan Stanley, and on neural networks that predict crystal structures."]},zd=[["Constant Machines","AI consulting and implementation","Now"],["PointOne","Engineer","Since January 2026"],["Morgan Stanley","Technology analyst intern in wealth management. Portfolio optimization models and the data behind them","2025"],["Fung Group, Georgia Tech","Machine learning intern. Graph neural networks for new materials","2024"],["Georgia Tech","Computer science, with a minor in FinTech","2022 \u2013 2025"]],Hd=[["Cofounded",[["Deployo.ai, acquired 2025"],["Valence Ledger, 2025"]]],["Won",[["HackUTD"],["CornellRX"],["Hacklytics"],["Lightning Fast AI"],["VandyHacks, twice"],["UGA Idea Accelerator"],["Delta Innovation Hub pitch playoff"]]],["Built",[["InvestIQ","https://devpost.com/software/investiq-1b0cio"],["StepSync","https://devpost.com/software/stepsync-b9jz16"],["Music recognition","https://krish-shar.github.io/music-recognition-pages/"],["10-K insights","https://github.com/krish-shar/fintech-lab-project"],["Options pricing"]]]],sc={mail:kd,links:[["GitHub","https://github.com/krish-shar"],["LinkedIn","https://www.linkedin.com/in/krish-shar"],["Devpost","https://devpost.com/Kraken2308"]]};var oi=[{id:"see-you-tuesday",title:"See You Tuesday",date:"December 2026",teaser:"I think I gave myself too much credit for being a good friend in college.",text:["I think I gave myself too much credit for being a good friend in college.","If you and I had a class together on Tuesdays and Thursdays, I could be fifteen minutes late, forget to answer your text, and leave town for the weekend. On Tuesday you\u2019d still be there. We\u2019d walk out together, one of us would be hungry, and we\u2019d get lunch.","I graduated from Georgia Tech last year. One thing I miss about school is how little courage it took to see somebody a second time.","There\u2019s a particular kind of friend I\u2019m thinking of. You\u2019d be genuinely happy to run into them at the airport. You\u2019d change seats to sit together. But if you found out they lived twenty minutes away, you might go a year without seeing them.","I used to think that was a pretty honest measure of how close two people were. If we wanted to see each other badly enough, surely one of us would pick up the phone.","Then I tried to imagine how many of my close friendships would have survived that test in the first month. How many people would I have called, after one decent conversation, to ask if they wanted to have lunch twice a week for the next four years?","Probably nobody. And that\u2019s more or less what we ended up doing.","I find it a little embarrassing to admit how much I want to see someone when I have no particular news. A birthday is useful. So is a visit to their city. Both let me get away with leaving out the part where I was making dinner on a Wednesday and thought it would be nice to have them around.","That\u2019s the part I\u2019d like to get better at saying.","There\u2019s a small difference between \u201CWe should catch up\u201D and \u201CI\u2019m making too much pasta on Tuesday. Want to come over?\u201D The second one gives somebody the chance to say no. I suspect that\u2019s why I like sending the first one so much.","It also gives them the chance to come over."]},{id:"halfway-through",title:"Halfway Through an Argument",date:"December 2026",teaser:"What counts as progress if you\u2019re still making the same mistake?",text:["There\u2019s a miserable little moment halfway through an argument when you realize the other person is right and you still have about forty seconds of material left.","Some of it is pretty good. You\u2019ve been waiting your turn to say it.","I\u2019m interested in what happens in those forty seconds because I think it\u2019s possible to spend years getting better at something and have very little to show for it if you\u2019re looking at the wrong end of the day.","Say you have a bad habit of making a joke at somebody\u2019s expense when you feel left out. The first time you notice this about yourself, you\u2019re in the shower three days later. By then you\u2019ve already told two friends the story of how weird everybody got at dinner.","A few months later you do it again. This time you figure it out on the walk home. You send a text. It takes a while to write because the first three drafts are mostly about how bad you feel.","Then one night you hear yourself say it. You\u2019re still at the table. You can see the person\u2019s face.","By one perfectly reasonable measure you\u2019ve made the same mistake three times. The person on the receiving end would be entitled to wonder when all this reflection was going to start paying off.","But the distance between doing the thing and knowing you\u2019re doing it has gone from three days to about a second. And now, for the first time, you can do something the other people at the table will actually hear.","\u201CThat was mean. I\u2019m sorry.\u201D","There\u2019s a temptation to keep talking here. Explain what you meant, get a laugh, give everybody a way to tell you it\u2019s fine. I think part of growing up is being willing to sit through the next few uncomfortable seconds yourself.","The next time, if you\u2019re lucky, you catch the joke a second earlier.","I like how little there is to see when that finally happens. Somebody finishes telling a story. You pass the bread. Dinner goes on."]},{id:"nearest-valley",title:"The Nearest Valley",date:"December 2026",teaser:"Doing more of what works is good advice with a flaw you can\u2019t see while you\u2019re following it.",text:["Most advice about getting better is the same advice. Notice what\u2019s working. Do more of it. Repeat.","It\u2019s good advice, and it has a flaw that\u2019s hard to see while you\u2019re following it. It can only take you to the nearest valley.","There\u2019s a procedure in machine learning that does exactly this. You put a ball on a hilly landscape where low is good, and at each step you move it a little in whichever direction goes down. It works surprisingly well. But if that\u2019s all you do, the ball comes to rest in the first dip it rolls into. There may be a much deeper valley one ridge over. The ball will never know, because every way out starts by going up.","What interests me is how the bottom of a small valley looks from inside. It doesn\u2019t look like failure. You tried things, they got better, and now every change you try makes things worse. That\u2019s also exactly what the best place in the world would look like. From where you\u2019re standing, you can\u2019t tell the two apart.","So people who are stuck rarely say they\u2019re stuck. They say they\u2019ve figured out what works. A company that has tuned the same product for five years says this. So does someone who is very good at a job they stopped liking. They aren\u2019t fooling themselves, or not in the usual way. Every experiment they run confirms it, because every experiment they run is small.","How do you get out? The people who train models had to solve this, and their answers are worth stealing.","One is noise. You deliberately move in directions that aren\u2019t the best one you can see. In a life, this is reading outside your field, or saying yes to a strange project. Any single one is probably a waste. That\u2019s the price of finding out what\u2019s over the ridge.","Another is momentum. A ball that\u2019s moving fast rolls straight through small dips. I think this is why some ambitious people seem oddly indifferent to their own successes. They noticed the valley. They were just going too fast to stop in it.","The third is to start again from somewhere else. This works best and nobody likes it, because you give back all the progress you made. It also gets more expensive every year, which is a good argument for doing it early.","A useful test is to ask when you last got worse at something on purpose. If you can\u2019t remember, you\u2019re in a valley. It might be the right one. But you haven\u2019t checked."]},{id:"one-life",title:"One Life at a Time",date:"December 2026",teaser:"A bet can be wonderful on average and ruinous for almost everyone who takes it.",text:["Here\u2019s a bet. I flip a coin. Heads, your money goes up by half. Tails, you lose 40% of it. You can play as many times as you like, but each time you bet everything you have.","The average outcome is wonderful. Each flip gains 5% on average, so after a hundred flips the average player has turned $100 into about $13,000.","But if you actually sit down and play, you\u2019ll probably lose nearly all of it. A win and a loss together leave you with 90 cents on the dollar, and a long run of flips is mostly wins and losses in equal number. After a hundred flips the typical player has about 52 cents.","Both of these are true. The average is huge because a few players get absurdly lucky and drag it up. If you could be all the players at once, you should take the bet. But you only get to be one of them.","I think this explains more about life than it should.","Take startups. An investor with a hundred companies gets something close to the average. A founder gets one draw. So when an investor tells a founder to swing for it, the advice is honest, but it\u2019s about a game the founder isn\u2019t playing. Neither of them is wrong. They\u2019re answering different questions, and the word \u201Cexpected\u201D hides it.","Or take advice from people who won. They\u2019ll tell you to go all in, because they went all in. They\u2019re reporting accurately. You just aren\u2019t hearing from everyone else who did.","The strange part is that you don\u2019t need a better coin. If you bet a quarter of your money each time instead of all of it, the typical player comes out ahead, with about $186. Same coin, same odds. Only the size of the bet changed.","People put most of their effort into deciding what to bet on, and almost none into deciding how much. I suspect it should be closer to even. An ordinary bet you can survive is worth more than a great one you can\u2019t, because surviving is how you get to the next one.","None of this is an argument for being timid. Before a big decision, most people ask whether it\u2019s a good bet. Ask instead whether you get to play again if it goes wrong. When the answer is yes, you can be much bolder than most people are. When it\u2019s no, the average is somebody else\u2019s number."]},{id:"easy-to-check",title:"Easy to Check",date:"December 2026",teaser:"Machines don\u2019t learn the easy jobs first. They learn the ones where you can tell who won.",text:["When people argue about which jobs machines will take, they usually sort them by difficulty. Easy ones first, hard ones later. This has turned out to be a bad way to predict anything. Machines beat the best Go players in the world years before they could reliably load a dishwasher.","A better way to sort them is by how easy they are to check.","Go is hard to play well, but checking is free: somebody won. Code passes its tests or it doesn\u2019t. When checking is cheap you can try a million things and keep what works, and something that can try a million things will eventually beat someone who can try ten.","Now think of the opposite kind of question. Was that a good decision? Did that conversation help? Is this essay true? You might find out in ten years, or never. There\u2019s nothing to practise against.","If that\u2019s right, it changes what\u2019s worth being good at. For most of history the bottleneck was making things, so we admired people who could make them. When making gets cheap, the bottleneck moves to knowing whether the thing you made is any good. We used to call that taste, and treat it as a luxury. I think it\u2019s about to become the job.","There\u2019s some arithmetic behind this. Suppose an agent gets each step of a task right 95% of the time. That sounds dependable. But over twenty steps it finishes without a mistake only about a third of the time. The agent didn\u2019t get worse. The task got longer. What rescues it is a check along the way: something that notices step six went wrong before step seven gets built on top of it.","So one question to ask about any piece of work is where the checks are. If there aren\u2019t any, going faster doesn\u2019t help. You just arrive at the wrong place sooner.","It also suggests something to do. Look for the things in your field that everyone agrees matter and nobody knows how to measure. Then figure out how to measure one of them. It\u2019s unglamorous work, and it\u2019s usually what everything else was waiting for.","But be careful which one you pick. Whatever you can check is what you\u2019ll get more of, even when it isn\u2019t quite what you wanted."]}];var Wr=(n,e)=>`<a class="more" href="${e}">${n}</a>`,Vd=n=>bs.find(e=>e.id===n).text,My=n=>n.map(([e,t])=>`<div><dt>${e}</dt><dd>${t.map(([i,s])=>s?`<a href="${s}">${i}</a>`:`<span>${i}</span>`).join("")}</dd></div>`).join(""),Gd=n=>`<header class="intro"><p>${n.text}</p>${Wr(...n.link)}</header>`,rc=([n,e,t])=>`<div class="claim"><h3>${n}</h3><p>${t?Wr(e,t):e}</p></div>`,Wd=(n,e,t)=>`<section class="scene${t?" on":""}" aria-label="${n.name}" style="--em:${n.em};--phone:${n.em2||n.em}"><h${e?2:1} class="huge">${n.id?`<a href="${jt(n.id)}">${n.name}</a>`:n.name}</h${e?2:1}><div class="foot"><p>${n.text}</p><div class="acts">${n.acts.map(([i,s])=>Wr(i,s)).join("")}</div></div></section>`,lu={constant(){let n=au.constant;return`${Gd(n)}${rc(n.first)}<div data-film="orders"></div>${rc(n.second)}<div data-film="billing"></div><div class="reads"><h3>More from Constant Machines</h3>${n.more.map(([e,t,i])=>`<a href="${i}"><b>${e}</b><span>${t}</span></a>`).join("")}</div>`},pointone(){let n=au.pointone;return`${Gd(n)}${rc(n.first)}<div data-film="day"></div>${rc(n.second)}<div data-film="split"></div><dl class="figures">${n.figures.map(([e,t])=>`<div><dt>${e}</dt><dd>${t}</dd></div>`).join("")}</dl><p class="source">${n.source}</p><figure class="quote"><blockquote>\u201C${n.quote}\u201D</blockquote><figcaption>${Wr(...n.from)}</figcaption></figure>`},lab:()=>`<header class="intro"><p>${Vd("lab")}</p></header>`,essays:()=>`<header class="intro"><p>${Vd("essays")}</p></header><div id="list">${oi.map(n=>`<a href="${jt(n.id)}"><b>${n.title}</b><span>${n.teaser}</span></a>`).join("")}</div>`,about:()=>`<div class="who"><img src="${jt("")}app/img/krish.webp" width="1000" height="1250" alt="Krish Sharma" decoding="async"><div><p class="hello">${ou.lead}</p><div class="text">${ou.text.map(n=>`<p>${n}</p>`).join("")}</div></div></div><dl id="jobs" class="rows">${zd.map(([n,e,t])=>`<div><dt>${n}</dt><dd>${e}</dd><dd>${t}</dd></div>`).join("")}</dl><details id="more"><summary>Earlier companies, awards and projects</summary><dl id="past" class="rows">${My(Hd)}</dl></details><footer id="contact"><a class="mail" href="mailto:${sc.mail}">${sc.mail}</a><nav aria-label="Profiles">${sc.links.map(([n,e])=>Wr(n,e)).join("")}</nav></footer>`};function qd(n){let e=oi[(oi.indexOf(n)+1)%oi.length];return`<p class="up">${Wr("All essays",jt("essays"))}</p><h1>${n.title}</h1><div class="read"><nav class="index" aria-label="Essays">${oi.map(t=>`<a href="${jt(t.id)}"${t===n?' aria-current="page"':""}>${t.title}</a>`).join("")}</nav><div class="text"><p class="date">${n.date}</p>${n.text.map(t=>`<p>${t}</p>`).join("")}</div></div><a class="next" href="${jt(e.id)}" aria-label="Next: ${e.title}"><b>${e.title}</b><span>${e.teaser}</span></a>`}var cu={liquid:"Black",mercury:"Mercury",night:"Night"};function Xd(n,{reduced:e,touch:t,cards:i,look:s,start:r=0,onstep:a,onlook:o,upright:c,low:l,tools:f}){n.innerHTML=`<canvas id="sea" aria-hidden="true"></canvas>${i.map((Q,we)=>Wd(Q,we)).join("")}<button class="down">Scroll</button>`,f.insertAdjacentHTML("beforeend",`<div class="mats" role="group" aria-label="Finish of the liquid">${Object.keys(cu).map(Q=>`<button data-mat="${Q}" aria-label="${cu[Q]}" title="${cu[Q]}"></button>`).join("")}</div>`);let m=[...n.querySelectorAll(".scene")],u=[...f.querySelectorAll(".mats button")],d=n.querySelector(".down"),v=i.length-1,I=-1,g=null,h=!0,b=!1,C=1,E=1,T=0;function R(Q){C=n.clientWidth,E=n.clientHeight;let we=m[Math.max(0,I)].querySelector(".huge"),$=we.offsetTop+we.offsetHeight*.93,Fe=h?0:parseFloat(getComputedStyle(n).scrollMarginTop)||0;g?.frame(0,$-Fe,C,Math.max(120,E-$),Q),g?.view.room(Math.max(90,m[Math.max(0,I)].querySelector(".foot").offsetTop-14-$))}let L=0,M=0,A=(Q=0)=>{clearTimeout(L),g?.view.words(null),L=setTimeout(()=>g?.view.words(m[I].querySelector(".huge")),Q)};function _(Q,we=!0){b&&Q!==s&&!e&&(W(),Y(430)),s=Q;for(let $ of u)$.setAttribute("aria-pressed",$.dataset.mat===Q);o(Q,we),g?.view.tone(Q)}let y;function x(){if(g||!b)return;let Q=n.querySelector("canvas"),we=new URL(`still/${c()?"p":"w"}${Math.max(0,I)}.webp`,import.meta.url).href;if(y?.src===we)return;let $=y=new Image;$.onload=()=>{g||$!==y||(Q.style.backgroundImage=`url("${we}")`,Q.classList.add("ready"),n.classList.add("still"))},$.src=we}function S(){y=null;let Q=n.querySelector("canvas"),we=Q.cloneNode();we.classList.remove("ready"),g?.dispose(),Q.replaceWith(we);try{g=Nd(we,{reduced:e,look:s,start:Math.max(0,I)})}catch(Fe){console.warn("No 3D graphics here, so using a still image.",Fe.message),g=null}if(n.classList.toggle("flat",!g),f.classList.toggle("flat",!g),!g)return s!=="liquid"&&_("liquid",!1),x();g.show(Math.max(0,I)),R(!0),g.visible(P),g.start(),A(300);let $=()=>{g&&(g.state.ready?requestAnimationFrame(()=>requestAnimationFrame(()=>we.classList.add("ready"))):setTimeout($,40))};$()}function p(Q,we){if(Q=Math.max(0,Math.min(v,Q)),Q===I)return!1;clearTimeout(O);let $=Q<I;return I=Q,n.dataset.at=Q,n.classList.toggle("back",$),n.classList.toggle("quick",!!we),m.forEach((Fe,Ne)=>{Fe.classList.toggle("on",Ne===Q),Fe.classList.toggle("past",Ne<Q),Fe.inert=Ne!==Q}),d.classList.toggle("on",!Q),d.tabIndex=Q?-1:0,g?g.show(Q):b&&x(),R(),A(we?60:900),a(Q),!0}let w=Q=>p(I+Q),P=!0,D=0,F=0,N=0,k=0,B=Q=>{if(!h||Q.ctrlKey)return;Q.preventDefault();let we=performance.now(),$=Q.deltaMode===1?Q.deltaY*32:Q.deltaMode===2?Q.deltaY*E:Q.deltaY,Fe=Math.abs($),Ne=we-F>140,H=Fe>k*1.35+3,U=Fe>=60&&Math.abs(Fe-k)<.5;if(F=we,k=Fe,we-N<620){D=0;return}if(Ne&&(D=0),!Ne&&!H&&!U&&!D||(D+=$,Math.abs(D)<28))return;let j=Math.sign(D);D=0,w(j)&&(N=we)},q=Q=>g?.mouse(Q.clientX/C*2-1,Q.clientY/E*2-1,P),V=null,G=0,Z=0,X=!1,O=0,W=()=>{clearTimeout(Z),G=performance.now(),g?.drop(!0)},Y=Q=>{if(!G)return;let we=Q-(performance.now()-G);G=0,Z=setTimeout(()=>{g?.drop(!1),g?.view.splash(0,0,.34,.035)},Math.max(0,we))},se=Q=>{g?.view.grip(Q),Q&&G&&(clearTimeout(Z),G=0,g?.drop(!1))},re=Q=>{X=!1;let we=!!Q.target.closest("a,button,p");!(h||P)||!Q.isPrimary||Q.pointerType==="mouse"&&(Q.button||we)||(V={id:Q.pointerId,link:we,x:Q.clientX,y:Q.clientY,done:!1,far:0,grip:!1},we||(q(Q),g?.view.poke()),Q.pointerType==="mouse"&&W())},fe=Q=>{if(q(Q),!V||Q.pointerId!==V.id)return;let we=Q.clientX-V.x,$=Q.clientY-V.y;V.far=Math.max(V.far,Math.hypot(we,$)),!V.done&&!V.grip&&!V.link&&(Q.pointerType==="mouse"?V.far>10:Math.abs(we)>14&&Math.abs(we)>Math.abs($))&&(V.grip=!0,se(!0)),h&&Q.pointerType!=="mouse"&&!V.done&&!V.grip&&Math.abs($)>36&&Math.abs($)>Math.abs(we)*1.1&&(V.done=X=!0,g?.away(),w($<0?1:-1))},be=Q=>{if(!V||Q.pointerId!==V.id)return;Y(500),Q.pointerType!=="mouse"&&g?.away();let we=V;V=null,se(!1),Q.type==="pointerup"&&Q.pointerType!=="mouse"&&we.far<9&&!we.link&&(W(),Y(700))},ye=()=>g?.away(),pe=Q=>{if(!h||Q.ctrlKey||Q.metaKey||Q.altKey)return;let we=Q.target.closest?.("a,button");if(Q.key===" "&&we)return;let $={ArrowDown:1,ArrowRight:1,PageDown:1," ":Q.shiftKey?-1:1,ArrowUp:-1,ArrowLeft:-1,PageUp:-1}[Q.key];$?(Q.preventDefault(),w($)):Q.key==="Home"?p(0):Q.key==="End"&&p(v)};n.addEventListener("wheel",B,{passive:!1}),n.addEventListener("pointerdown",re),n.addEventListener("pointermove",fe),n.addEventListener("pointerup",be),n.addEventListener("pointercancel",be),n.addEventListener("pointerleave",ye),n.addEventListener("click",Q=>{X&&(X=!1,Q.preventDefault())},!0),addEventListener("keydown",pe),addEventListener("blur",()=>{V=null,se(!1),Y(0),ye()});let ve=Q=>!h&&P&&(Q.target===document.body||Q.target===document.documentElement)&&Q.clientX<document.documentElement.clientWidth;addEventListener("pointerdown",Q=>{ve(Q)&&re(Q)}),addEventListener("mousedown",Q=>{ve(Q)&&!Q.button&&Q.preventDefault()}),addEventListener("pointermove",Q=>{h||(V?fe(Q):t||q(Q))},{passive:!0});for(let Q of["pointerup","pointercancel"])addEventListener(Q,we=>{V&&be(we)});n.addEventListener("pointerover",Q=>{Q.pointerType==="mouse"&&g?.view.rouse(!!Q.target.closest(".huge a,.more"))});let me=Q=>{clearTimeout(O),!(e||t||!g||Q>=0&&!P)&&(O=setTimeout(()=>g?.show(Q<0?I:Q),Q<0?240:170))};d.addEventListener("click",()=>w(1)),d.textContent=t?"Swipe up":"Scroll";for(let Q of u)Q.addEventListener("click",()=>_(Q.dataset.mat));let _e=0;new ResizeObserver(()=>{R(!0),g||x(),n.clientWidth!==_e&&(_e=n.clientWidth,A(120))}).observe(n),document.fonts?.ready.then(()=>{R(!0),A(60)});let Ee=!1,oe=()=>{!Ee||document.hidden||T>5||(Ee=!1,T++,S())};return n.addEventListener("webglcontextlost",()=>{Ee=!0,setTimeout(oe,250)},!0),document.addEventListener("visibilitychange",()=>setTimeout(oe,250)),p(r,!0),_(s),b=!0,S(),requestAnimationFrame(()=>n.classList.remove("quick")),{to:p,step:w,pour:_,tease:me,get at(){return I},get look(){return s},set on(Q){if(Q!==h){if(h=Q,n.inert=!Q,V&&(V=null,se(!1),Y(0)),g?.view.rouse(!1),Q||g?.away(),e||!b)return R(!0),A(60);n.classList.add("shift"),clearTimeout(M),M=setTimeout(()=>n.classList.remove("shift"),1300),R(),A(1e3)}},get on(){return h},place:R,drain(Q){g?.drain(Q)},see(Q){Q!==P&&(P=Q,g?.visible(Q),Q||g?.away())},peek:()=>({at:I,on:h,look:s,shown:P,...g?g.state:{flat:!0}})}}var $d="float soft(vec2 p, vec2 c, vec2 h, float r){ vec2 d=abs(p-c)-h; return 1.-smoothstep(-r,r,max(d.x,d.y)); }",Yd=`vec3 room(vec3 r, float inside){ float up=max(r.z,.02), az=atan(r.y,r.x); vec2 c=r.xy/up; vec3 l=vec3(.060,.062,.070)+vec3(.70,.71,.73)*pow(1.-clamp(r.z,0.,1.),2.6); l+=vec3(1.25,1.3,1.42)*pow(clamp(1.-length((c-vec2(-.35,1.02))*vec2(.62,1.05)),0.,1.),1.6); l+=vec3(7.6,7.5,7.3)*soft(c,vec2(-.95,.62),vec2(.40,.15),.03); l+=vec3(3.2,3.3,3.5)*soft(c,vec2(1.45,.35),vec2(.13,.95),.05);
        // Tall lights at the sides, which run up every spike as one thin line
        float low=smoothstep(-.35,-.05,r.z)*(1.-smoothstep(.45,.75,r.z)); l+=low*(vec3(9.,8.9,8.7)*smoothstep(.17,.11,abs(az+2.62))+vec3(5.,5.2,5.6)*smoothstep(.12,.07,abs(az+.42))); vec3 below=mix(vec3(.62,.61,.60),vec3(.035,.037,.042),inside); return mix(below+l*low*.6,l,smoothstep(-.10,.06,r.z)); }`;var wy=Uint16Array.from({length:257},(n,e)=>ni.toHalfFloat(e/256)),by=Uint16Array.from({length:1024},(n,e)=>ni.toHalfFloat(e/1024/256)),qr=null,oc=0;function hu(){if(qr||oc>4)return qr;oc++;try{let n=document.createElement("canvas"),e=new Ms({canvas:n,alpha:!0,antialias:!1});e.setPixelRatio(1),e.setClearColor(0,0),e.setScissorTest(!0);let t={T:{value:null},size:{value:new tt},deep:{value:20},lo:{value:.2},hi:{value:.6},unit:{value:12},m:{value:new vt(-1e4,0,1,0)},far:{value:10},t:{value:0},cell:{value:1}},i=new bt({depthTest:!1,depthWrite:!1,blending:Gt,uniforms:t,vertexShader:"varying vec2 q; void main(){ q=vec2(uv.x,1.-uv.y); gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:`precision highp float; varying vec2 q; uniform sampler2D T; uniform vec2 size; uniform vec4 m; uniform float deep,lo,hi,unit,far,t,cell; ${Ks} ${$d} ${Yd}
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
        gl_FragColor=vec4(c*a+vec3(.05,.05,.07)*s*(1.-a),a+s*(1.-a)); }`}),s=new Wt,r=new ft(new $t(2,2),i);r.frustumCulled=!1,s.add(r),qr={canvas:n,r:e,u:t,scene:s,cam:new si,w:0,h:0,n:0},n.addEventListener("webglcontextlost",a=>{a.preventDefault(),qr=null})}catch{oc=9,qr=null}return qr}var ac=0;function Jd(){let n=hu();if(!n||ac>1)return!0;if(!ac){ac=1;let e=()=>{ac=2};n.r.compileAsync(n.scene,n.cam).then(e,e),setTimeout(e,4e3)}return!1}var Zd=new WeakMap;function Ss(n,e){if(matchMedia("(prefers-reduced-motion: reduce)").matches)return!0;let t=Zd.get(e[0][0]);if(t)return t.done;let i={done:!1},s=()=>{i.done=!0};return Zd.set(e[0][0],i),Promise.all(e.map(([r,a])=>(n.r.setRenderTarget(a),n.r.compileAsync(r,n.cam)))).then(s,s),n.r.setRenderTarget(null),!1}function li(n,e){let t=new Uint16Array(n*e*2),i=new ii(t,n,e,Li,St);i.minFilter=i.magFilter=mt;let s=new Float32Array(n*e),r=null;return{v:s,nx:n,ny:e,paint(a,o,c,l,f,m,{deep:u=20,lo:d=.2,hi:v=.6,unit:I=14,magnet:g=null,far:h=10,t:b=0}={}){let C=hu(),E=Math.round(l*m),T=Math.round(f*m);if(!E||!T)return;if(!C){r||=Object.assign(document.createElement("canvas"),{width:n,height:e});let L=r.getContext("2d"),M=L.createImageData(n,e);for(let A=0;A<s.length;A++)M.data[A*4+3]=255*Math.max(0,Math.min(1,(s[A]-d)/(v-d)*2));L.putImageData(M,0,0),a.drawImage(r,o,c,l,f);return}for(let L=0;L<s.length;L++){let M=s[L]<=0?0:s[L]>=1?255.999:s[L]*256,A=M|0;t[L*2]=wy[A],t[L*2+1]=by[(M-A)*1024|0]}i.needsUpdate=!0,(E+2>C.w||T+2>C.h)&&(C.w=Math.max(C.w,E+2),C.h=Math.max(C.h,T+2),C.r.setSize(C.w,C.h,!1));let R=C.u;R.T.value=i,R.size.value.set(E,T),R.deep.value=u*m,R.lo.value=d,R.hi.value=v,R.unit.value=I,R.far.value=h*m,R.t.value=b,R.cell.value=E/n,g?R.m.value.set((g[0]-o)*m,(g[1]-c)*m,g[2]*m,g[3]):R.m.value.set(-1e4,0,1,0),C.r.setViewport(0,0,E,T),C.r.setScissor(0,0,E+2,T+2),C.r.clear(),C.r.render(C.scene,C.cam),++C.n>600&&(oc=0),a.drawImage(C.canvas,0,C.h-T,E,T,o,c,l,f)},dispose(){i.dispose()}}}function Ni(n,e){let t=hu();return t?((n+2>t.w||e+2>t.h)&&(t.w=Math.max(t.w,n+2),t.h=Math.max(t.h,e+2),t.r.setSize(t.w,t.h,!1)),t):null}function Ui(n,e,t,i,s,r,a,o,c){n.r.setRenderTarget(null),n.r.setViewport(0,0,i,s),n.r.setScissor(0,0,i+2,s+2),n.r.clear(),n.r.render(e,n.cam),t.drawImage(n.canvas,0,n.h-s,i,s,r,a,o,c)}var yt="#0b0c0d",Lt="#0b0c0d",Ki="#6a6e72";var le=(n,e=0,t=1)=>n<e?e:n>t?t:n,nt=(n,e,t)=>n+(e-n)*t,en=(n,e,t)=>(t=le((t-n)/(e-n)),t*t*(3-2*t)),Rt=n=>()=>{n=n+1831565813|0;let e=Math.imul(n^n>>>15,1|n);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296},yn=n=>Math.sqrt(-2*Math.log(n()||1e-9))*Math.cos(6.2831853*n()),Sy=n=>Math.pow(le(n*(2.51*n+.03)/(n*(2.43*n+.59)+.14)),.45454545454545453)*255,Kd=(n,e,t,i,s,r,a)=>1-en(-a,a,Math.max(Math.abs(n-t)-s,Math.abs(e-i)-r)),Xr=n=>n,jd=n=>n<.8?.46*n/.8:.46+.54*Math.pow((n-.8)/.2,1.7),uu=n=>n<.74?.05*n:.037+.963*Math.pow((n-.74)/.26,1.5),Ey={black:[[.005,.005,.006],1.9,[1,1,1],0,Xr,1,0],steel:[[.02,.02,.022],1,[.8,.805,.815],1,Xr,1,0],pearl:[[1.23,1.21,1.18],.9,[1,1,1],0,Xr,1,.7],stone:[[.1,.103,.108],1.3,[1,1,1],0,Xr,1.4,0],lamp:[[2.3,2.3,2.3],.6,[1,1,1],0,Xr,1,0,1],slate:[[.0075,.0078,.0085],1.35,[1,1,1],0,jd,7,0],shell:[[1.33,1.31,1.28],.6,[1,1,1],0,jd,4,1],chalk:[[1.3,1.29,1.27],.6,[1,1,1],0,uu,2,.6],disc:[[.006,.006,.007],1.9,[1,1,1],0,uu,2,0],plate:[[.02,.02,.022],1,[.8,.805,.815],1,uu,1,0]},Ji={},Qd=[.75,.5,.36];function Ty(n,e){let t=e>250?512:e>120?256:e>60?128:64,i=n+t;if(Ji[i])return Ji[i];let s=document.createElement("canvas");s.width=s.height=t;let r=s.getContext("2d"),a=r.createImageData(t,t),o=a.data,[c,l,f,m,u,d,v,I]=Ey[n];for(let g=0;g<t;g++)for(let h=0;h<t;h++){let b=(h+.5)/t*2-1,C=1-(g+.5)/t*2,E=Math.hypot(b,C),T=le((1-E)*t/2);if(!T)continue;let R=u(Math.min(E,1))/(E||1),L=b*R,M=C*R,A=Math.sqrt(Math.max(0,1-L*L-M*M)),_=u===Xr?0:.16,y=2*A*L+b*_,x=2*A*M+C*_,S=2*A*A-1,p=Math.max(S,.02),w=y/p,P=x/p,D=.055+.945*Math.pow(1-A,5),F=en(-.35,.35,S),N=.05+.1*en(.88,1,E),k=.05+.16*Math.pow(1-le(S),2.6)+1.3*Math.pow(le(1-Math.hypot((w+.35)*.62,(P-1.02)*1.05)),1.6)+7.6*Kd(w,P,-.95,.62,.4,.15,.03*d)/Math.sqrt(d)+3.2*Kd(w,P,1.45,.35,.13,.95,.05*d)/Math.sqrt(d);if(k=nt(N,k,F),m){let G=-.55*L+.75*M;k=nt(.1,.8,en(-.62,.5,G))+.34*en(.8,.98,E)*en(.25,-.7,G),k+=2.6*en(.3,0,Math.hypot(L+.34,(M-.42)*1.25)),k*=nt(1,.55,en(.92,1,E)*en(-.2,.6,G))}let B=(-.5*L+.6*M+.9*A)/1.19,q=(g*t+h)*4,V=v?1-.045*v*(.5+.5*Math.sin(C*34+Math.sin(b*3+C*2)*2.2))*en(1,.5,E):1;for(let G=0;G<3;G++)o[q+G]=Sy(c[G]*V*(I?.55+1.5*A*A:v?.16+.98*le((B+Qd[G]*v)/(1+Qd[G]*v)):.42+.66*Math.max(0,B))+k*(m?.92:D*l)*f[G]);o[q+3]=T*255}return r.putImageData(a,0,0),Ji[i]=s}function Ay(){if(Ji.shade)return Ji.shade;let n=document.createElement("canvas");n.width=n.height=128;let e=n.getContext("2d"),t=e.createRadialGradient(64,64,0,64,64,64);for(let[i,s]of[[0,.42],[.35,.3],[.6,.13],[.8,.035],[1,0]])t.addColorStop(i,`rgba(12,13,18,${s})`);return e.fillStyle=t,e.fillRect(0,0,128,128),Ji.shade=n}function Dt(n,e,t,i,s,r=0){let a=s*(1.75+r*.5),o=s*(.42+r);n.drawImage(Ay(),t+o*.75-a,i+o-a,a*2,a*2),Yt(n,e,t,i,s)}var Yt=(n,e,t,i,s)=>n.drawImage(Ty(e,s*2*Math.abs(n.getTransform().a)),t-s,i-s,s*2,s*2);function ep(n,e,t,i){if(!Ji.spill){let r=document.createElement("canvas"),a=Rt(9);r.width=r.height=256;let o=r.getContext("2d"),c=o.createImageData(256,256);for(let l=0;l<256*256;l++){let f=Math.hypot(l%256+.5-128,(l/256|0)+.5-128)/128,m=f<1?.62*(1/(1+42*f*f)-1/43)*(1-f*f):0;c.data[l*4]=c.data[l*4+1]=c.data[l*4+2]=255,c.data[l*4+3]=m*255+(m?a()*1.6-.3:0)}o.putImageData(c,0,0),Ji.spill=r}n.drawImage(Ji.spill,e-i,t-i,i*2,i*2)}function Es(n,e,t,i,s,r,a=yt){n.lineCap="round",n.strokeStyle=a,n.lineWidth=r,n.beginPath(),n.moveTo(e,t),n.lineTo(i,s),n.stroke(),n.strokeStyle="rgba(255,255,255,.34)",n.lineWidth=r*.16;let o=r*.2;n.beginPath(),n.moveTo(e-o,t-o),n.lineTo(i-o,s-o),n.stroke()}function Mi(n,e,t,i){if(!(e.length<2)){n.strokeStyle=t,n.lineWidth=i,n.lineJoin=n.lineCap="round",n.beginPath(),n.moveTo(e[0][0],e[0][1]);for(let s=1;s<e.length;s++)n.lineTo(e[s][0],e[s][1]);n.stroke()}}var Kt=(n,e,t,i,s,r=Ki,a="left")=>{n.font=`400 ${s}px "Inter Tight",system-ui,sans-serif`,n.fillStyle=r,n.textAlign=a,n.textBaseline="alphabetic",n.fillText(e,t,i)};var Qs=13;function tp(n){let e=1,t=1,i=1,s=5,r=3,a=60,o=0,c=0,l=[],f=null,m=null,u=[],d=null,v=0,I=0,g=0,h=0,b=[],C=[0,0],E=n.preview?4:2,T=0,R=0,L=!1;function M(){let x=e>=t*.92,[S,p]=n.preview?[4,4]:[[4,3],[6,4],[7,4],[8,5],[9,6]][Math.min(v,4)];[s,r]=x?[S,p]:[p,S];let w=Rt(E+v*31),P=new Set,D=new Set([0]),F=[0],N={0:-1},k=(B,q)=>q*s+B;for(;F.length;){let B=F[F.length-1],q=B%s,V=B/s|0,G=[[1,0],[-1,0],[0,1],[0,-1]].map(([W,Y])=>[q+W,V+Y]).filter(([W,Y])=>W>=0&&Y>=0&&W<s&&Y<r&&!D.has(k(W,Y)));if(!G.length){F.pop();continue}let[Z,X]=G[w()*G.length|0],O=k(Z,X);D.add(O),N[O]=B,P.add(Math.min(B,O)+":"+Math.max(B,O)),F.push(O)}b=[];for(let B=s*r-1;B>=0;B=N[B])b.unshift([B%s+.5,(B/s|0)+.5]);l=[[0,0,s,0],[0,r,s,r],[0,0,0,r],[s,0,s,r]];for(let B=0;B<r;B++)for(let q=0;q<s;q++)q<s-1&&!P.has(k(q,B)+":"+k(q+1,B))&&l.push([q+1,B,q+1,B+1]),B<r-1&&!P.has(k(q,B)+":"+k(q,B+1))&&l.push([q,B+1,q+1,B+1]);u=Array.from({length:21},(B,q)=>{let V=q*2.4,G=.075*Math.sqrt(q);return{x:.5+Math.cos(V)*G,y:.5+Math.sin(V)*G,vx:0,vy:0}}),m?.dispose(),m=li(s*Qs,r*Qs),d=null,h=0,T=0,R=0,A()}function A(){let x=n.preview,S=x?0:t>e?130:66,p=x?0:56;a=Math.min((e-(x?0:24)*2)/(s+(x?.55:.2)),(t-S-p)/(r+(x?.55:.2)),190),o=(e-a*s)/2,c=S+(t-S-p-a*r)/2,f=document.createElement("canvas"),f.width=e*i,f.height=t*i;let P=f.getContext("2d");P.setTransform(i*a,0,0,i*a,o*i,c*i),P.lineCap="round",P.lineWidth=.13;for(let[D,F,N,k]of[["rgba(12,13,18,.26)",.16,.06,.085],["rgba(12,13,18,.16)",.03,.012,.018]]){P.shadowColor=D,P.shadowBlur=F*a*i,P.shadowOffsetX=N*a*i,P.shadowOffsetY=k*a*i,P.strokeStyle="#fdfdfc",P.beginPath();for(let[B,q,V,G]of l)P.moveTo(B,q),P.lineTo(V,G);P.stroke()}}function _(x){let p=x/3;for(let w=0;w<3;w++){for(let P of u){let D=0,F=0;if(d){let N=d[0]-P.x,k=d[1]-P.y,B=Math.hypot(N,k)||1e-6,q=15/(1+(B/.75)**2)*Math.min(1,B/.16);D=N/B*q,F=k/B*q}for(let N of u){if(P===N)continue;let k=N.x-P.x,B=N.y-P.y,q=Math.hypot(k,B)||1e-6;if(q<.42){let V=q<.135?-(.135-q)*330:(1-(q-.135)/.285)*2.7;D+=k/q*V,F+=B/q*V}}P.vx=(P.vx+D*p)*Math.exp(-6.5*p),P.vy=(P.vy+F*p)*Math.exp(-6.5*p)}for(let P of u){P.x+=P.vx*p,P.y+=P.vy*p;for(let[D,F,N,k]of l){let B=N-D,q=k-F,V=le(((P.x-D)*B+(P.y-F)*q)/(B*B+q*q)),G=P.x-D-B*V,Z=P.y-F-q*V,X=Math.hypot(G,Z)||1e-6,O=.165;if(X<O){P.x+=G/X*(O-X),P.y+=Z/X*(O-X);let W=(P.vx*G+P.vy*Z)/X;W<0&&(P.vx-=W*G/X,P.vy-=W*Z/X)}}P.x=le(P.x,.16,s-.16),P.y=le(P.y,.16,r-.16)}}}let y=()=>{let x=0,S=0;for(let p of u)x+=p.x,S+=p.y;return[x/u.length,S/u.length]};return{size(x,S,p){let w=!l.length||x>=S*.92!=e>=t*.92;e=x,t=S,i=p,w?M():A()},step(x){if(g+=x,n.preview){let[S,p]=y();R<b.length-1&&Math.hypot(b[R][0]-S,b[R][1]-p)<.36&&R++;let w=b[R];d||=[S,p];let P=Math.hypot(w[0]-d[0],w[1]-d[1])||1;d[0]+=(w[0]-d[0])/P*Math.min(P,x*1.25),d[1]+=(w[1]-d[1])/P*Math.min(P,x*1.25)}else(C[0]||C[1])&&(d||=y(),d[0]=le(d[0]+C[0]*x*2.6,0,s),d[1]=le(d[1]+C[1]*x*2.6,0,r),L=!0);T+=((d?1:0)-T)*(1-Math.exp(-7*x)),h?(h+=x,d=[s-.5,r-.5],n.preview&&h>1.8&&(v=(v+1)%5,M())):L&&(I+=x),_(x),!h&&u.filter(S=>Math.hypot(S.x-s+.5,S.y-r+.5)<.42).length>=u.length-1&&(h=.001,n.preview||(L=!1,n.tell?.(`${I.toFixed(1)} seconds. Tap for ${v<4?"a bigger maze":"another maze"}`,1e5)))},draw(x){let S=o+(s-.5)*a,p=c+(r-.5)*a;x.strokeStyle=Lt,x.lineWidth=a*.045,x.beginPath(),x.arc(S,p,a*(.3+.012*Math.sin(g*3)),0,7),x.stroke();let w=m.v,P=m.nx,D=m.ny;w.fill(0);let F=.105,N=Math.ceil(F*3*Qs);for(let B of u){let q=B.x*Qs-.5,V=B.y*Qs-.5,G=Math.round(q),Z=Math.round(V);for(let X=Math.max(0,Z-N);X<=Math.min(D-1,Z+N);X++)for(let O=Math.max(0,G-N);O<=Math.min(P-1,G+N);O++){let W=((O-q)**2+(X-V)**2)/(Qs*Qs);w[X*P+O]+=Math.exp(-W/(F*F))}}for(let B=0;B<w.length;B++)w[B]&&(w[B]=w[B]/(w[B]+1.7));let k=d&&[o+d[0]*a,c+d[1]*a,a*.36,T];m.paint(x,o,c,a*s,a*r,i,{deep:a*.27,lo:.3,hi:.86,unit:13,magnet:k,far:a*.1,t:g*.5}),x.drawImage(f,0,0,e,t),k&&!h&&!n.preview&&(x.strokeStyle="rgba(11,12,13,.45)",x.lineWidth=1.2,x.beginPath(),x.arc(k[0],k[1],15,0,7),x.stroke())},down(x,S){if(h){h>.5&&(v++,v>4&&(E+=7),I=0,M(),n.tell?.("",0));return}L=!0,d=[(x-o)/a,(S-c)/a]},move(x,S){h||(d=[(x-o)/a,(S-c)/a],Math.hypot(d[0]-.5,d[1]-.5)<1.2&&(L=!0))},up(){n.touch&&!h&&(d=null)},out(){h||(d=null)},key(x,S){let p={ArrowLeft:[0,-1],ArrowRight:[0,1],ArrowUp:[1,-1],ArrowDown:[1,1]}[x];p&&(C[p[0]]=S?p[1]:0),S&&h&&(x==="Enter"||x===" ")&&this.down(0,0)},read:()=>[I.toFixed(1),"seconds"],restart(){I=0,L=!1,M()},dispose(){m?.dispose()},peek:()=>({level:v,won:h,t:I,at:y().map(x=>+x.toFixed(2)),C:s,R:r,route:b}),lead(x,S){d=[x,S],L=!0}}}var $r=1/90,fu=8.6;function np(n){let e=1,t=1,i=1,s=10,r=10,a=1,o=0,c=n.preview?11:3,l=[],f=[0,0],m=[0,0],u=null,d=[],v=null,I=null,g=0,h=0,b=null,C=0,E=0,T=[0,5];function R(p,w,P){let D=f[0],F=f[1],N=P?[[D,F]]:null;for(let k=0;k<640;k++){[D,F,p,w]=L(D,F,p,w),P&&k%3===0&&N.push([D,F]);let B=M(D,F);if(B)return P&&N.push([D,F]),{hit:B===1,t:k*$r,path:N}}return{hit:!1,t:9,path:N}}function L(p,w,P,D){let F=0,N=0;for(let k of l){let B=k.x-p,q=k.y-w,V=B*B+q*q,G=k.m/(V*Math.sqrt(V));F+=B*G,N+=q*G}return P+=F*$r,D+=N*$r,[p+P*$r,w+D*$r,P,D]}function M(p,w){if((p-m[0])**2+(w-m[1])**2<.2)return 1;for(let P of l)if((p-P.x)**2+(w-P.y)**2<(P.r+.08)**2)return 2;return p<-5||w<-5||p>s+5||w>r+5?3:0}function A(){let p=s>=r,w=Math.min(4,1+(o+1>>1));for(let P=0;P<60;P++){let D=Rt(c++),F=n.preview?.5:.24+D()*.5,N=.22+D()*.5;f=p?[s*.13,r*F]:[s*F,r*.8],m=p?[s*.87,r*N]:[s*N,r*.24],l=[];for(let B=0;B<w*12&&l.length<w;B++){let q=l.length?.22+D()*.6:.42+D()*.16,V=l.length?(D()-.5)*6:(D()-.5)*.7,G=m[0]-f[0],Z=m[1]-f[1],X=Math.hypot(G,Z),O=.55+D()*.62,W=f[0]+G*q-Z/X*V,Y=f[1]+Z*q+G/X*V;W<O+.4||Y<O+.9||W>s-O-.4||Y>r-O-.9||l.some(se=>Math.hypot(se.x-W,se.y-Y)<se.r+O+.7)||Math.hypot(W-f[0],Y-f[1])<O+1.1||Math.hypot(W-m[0],Y-m[1])<O+.9||l.push({x:W,y:Y,r:O,m:O*O*17})}if(l.length<w)continue;let k=0;u=null;for(let B=4.4;B<fu;B+=.95)for(let q=0;q<90;q++){let V=q/90*6.2831853,G=R(Math.cos(V)*B,Math.sin(V)*B);G.hit&&(k++,(!u||G.t>u.t)&&(u={t:G.t,q:V,s:B}))}if(k>2&&k<30&&u.t>1.4)break}u||={q:0,s:6},T=[Math.atan2(m[1]-f[1],m[0]-f[0]),6],d=[],v=null,h=0,C=n.preview?.7:0,b=null,n.preview&&_()}function _(){let p=document.createElement("canvas");p.width=e*a,p.height=t*a;let w=p.getContext("2d");w.scale(a*i,a*i);let P=[];for(let D=0;D<150;D++){let F=u.q+D/150*6.2831853,N=R(Math.cos(F)*u.s,Math.sin(F)*u.s,!0);N.hit?P.push(N.path):Mi(w,N.path,"rgba(11,12,13,.15)",.9/i)}for(let D of P)Mi(w,D,Lt,1.4/i);b=p}function y(p,w){v={x:f[0],y:f[1],vx:p,vy:w,path:[[...f]],n:0},g++}let x=()=>{o++,g=0,A(),n.tell?.("Drag back and let go",3500)},S=()=>{let p=I[0]-I[2],w=I[1]-I[3],P=Math.hypot(p,w)||1e-6,D=Math.min(fu,P*3.1);return[p/P*D,w/P*D,P]};return{size(p,w,P){let D=!l.length||Math.abs(p/w-e/t)>.02;e=p,t=w,a=P,i=Math.min(e,t)/(n.preview?8.4:e>700?10:8.4),s=e/i,r=t/i,D?A():b&&_()},step(p){if(E+=p,h){h+=p,n.preview&&h>2.2&&(o=(o+1)%6,A());return}if(n.preview&&!v&&(C-=p)<0&&y(Math.cos(u.q)*u.s,Math.sin(u.q)*u.s),!!v)for(let w=0;w<Math.round(p/$r*1.15)+1;w++){[v.x,v.y,v.vx,v.vy]=L(v.x,v.y,v.vx,v.vy),v.n++%3===0&&v.path.push([v.x,v.y]);let P=M(v.x,v.y);if(P||v.n>1500){v.path.push([v.x,v.y]),d.push(v.path),d.length>14&&d.shift(),P===1?(h=.001,n.preview||(_(),n.tell?.(`${g===1?"First shot":g+" shots"}. Tap for the next one`,9e3))):n.preview&&(C=.8),v=null;break}}},draw(p){b&&(p.globalAlpha=n.preview?1:le(h*1.6),p.drawImage(b,0,0,e,t),p.globalAlpha=1),p.save(),p.scale(i,i);let w=1.2/i;d.forEach((D,F)=>Mi(p,D,h&&F===d.length-1?Lt:`rgba(11,12,13,${n.preview?0:.1+.22*(F+1)/d.length})`,h&&F===d.length-1?2.2/i:w)),v&&Mi(p,v.path,yt,1.6/i);for(let D of l)Dt(p,"black",D.x,D.y,D.r);let P=.4+.05*Math.sin(E*3);if(p.strokeStyle=Lt,p.lineWidth=w,p.beginPath(),p.arc(m[0],m[1],P,0,7),p.stroke(),Dt(p,"steel",m[0],m[1],.2),I){let[D,F,N]=S(),k=f[0],B=f[1],q=D,V=F;p.fillStyle=yt;for(let Z=0;Z<80;Z++)[k,B,q,V]=L(k,B,q,V),Z%6===5&&(p.globalAlpha=1-Z/90,p.beginPath(),p.arc(k,B,.045,0,7),p.fill());p.globalAlpha=1;let G=Math.min(1,2.8/N);Mi(p,[f,[f[0]-(I[0]-I[2])*G,f[1]-(I[1]-I[3])*G]],yt,1.4/i),Dt(p,"steel",f[0]-(I[0]-I[2])*G,f[1]-(I[1]-I[3])*G,.17)}else v||Dt(p,"steel",f[0],f[1],.17);p.strokeStyle="rgba(11,12,13,.35)",p.lineWidth=w,p.beginPath(),p.arc(f[0],f[1],.32,0,7),p.stroke(),v&&Yt(p,"steel",v.x,v.y,.17),p.restore()},down(p,w){if(h)return x();v||(I=[p/i,w/i,p/i,w/i])},move(p,w){I&&(I[2]=p/i,I[3]=w/i)},up(){if(!I)return;let[p,w,P]=S();I=null,P>.3&&y(p,w)},key(p,w){if(w){if(h){(p==="Enter"||p===" ")&&x();return}if(!v){if(p==="Enter"||p===" ")return I=null,y(Math.cos(T[0])*T[1],Math.sin(T[0])*T[1]);if(p==="ArrowLeft"&&(T[0]-=.05),p==="ArrowRight"&&(T[0]+=.05),p==="ArrowUp"&&(T[1]=Math.min(fu,T[1]+.2)),p==="ArrowDown"&&(T[1]=Math.max(2,T[1]-.2)),p.startsWith("Arrow")){let P=T[1]/3.1;I=[Math.cos(T[0])*P,Math.sin(T[0])*P,0,0]}}}},read:()=>[g,g===1?"shot":"shots"],restart(){o=0,g=0,c=3+Math.floor(E*7),A()},peek:()=>({level:o,shots:g,won:h,best:u,planets:l.length}),win(){y(Math.cos(u.q)*u.s,Math.sin(u.q)*u.s)}}}var hi=7,ui=6,ci=(n,e)=>n*ui+e;function ip(n,e,t){let i=n[ci(e,t)];for(let[s,r]of[[1,0],[0,1],[1,1],[1,-1]]){let a=1,o=[[e,t]];for(let c of[1,-1])for(let l=1;l<4;l++){let f=e+s*l*c,m=t+r*l*c;if(f<0||m<0||f>=hi||m>=ui||n[ci(f,m)]!==i)break;a++,o.push([f,m])}if(a>3)return o}return null}function Ry(n,e,t=Math.random){let i={n:0,w:0,kids:null,c:-1},s=new Int8Array(42),r=new Int8Array(hi),a=0,o=m=>{m.kids=[];for(let u=0;u<hi;u++)r[u]<ui&&m.kids.push({n:0,w:0,kids:null,c:u,over:0})};function c(){s.set(n);for(let g=0;g<hi;g++){let h=0;for(;h<ui&&s[ci(g,h)];)h++;r[g]=h}let m=i,u=e,d=0,v=[i];for(;m.kids||o(m),!!m.kids.length;){let g=null,h=-1e9,b=Math.log(m.n+1);for(let C of m.kids){let E=C.n?C.w/C.n+1.15*Math.sqrt(b/C.n):1e3+t();E>h&&(h=E,g=C)}if(s[ci(g.c,r[g.c])]=u,r[g.c]++,v.push(g),g.over||g.n===0&&ip(s,g.c,r[g.c]-1)){g.over=1,d=u;break}if(u=-u,g.n===0){d=l(u);break}m=g}let I=e;for(let g=0;g<v.length;g++){let h=v[g];h.n++,g&&(h.w+=d===I?1:d?0:.5,I=-I)}a++}function l(m){for(;;){let u=0;for(let g=0;g<hi;g++)r[g]<ui&&u++;if(!u)return 0;let d=t()*u|0,v=0;for(;!(r[v]<ui&&d--===0);v++);s[ci(v,r[v])]=m;let I=r[v]++;if(f(v,I,m))return m;m=-m}}function f(m,u,d){if(u>2&&s[ci(m,u-1)]===d&&s[ci(m,u-2)]===d&&s[ci(m,u-3)]===d)return!0;for(let v=-1;v<2;v++){let I=1;for(let g=m+1,h=u+v;g<hi&&h>=0&&h<ui&&s[ci(g,h)]===d;g++,h+=v)I++;for(let g=m-1,h=u-v;g>=0&&h>=0&&h<ui&&s[ci(g,h)]===d;g--,h-=v)I++;if(I>3)return!0}return!1}return{run(m){for(let u=0;u<m;u++)c()},get count(){return a},share(){let m=new Float32Array(hi);for(let u of i.kids||[])m[u.c]=u.n/(i.n||1);return m},get move(){let m=null;for(let u of i.kids||[])(!m||u.n>m.n)&&(m=u);return m}}}function sp(n){let e=[500,1500,5e3,14e3,4e4],t=1,i=1,s=40,r=0,a=0,o,c,l,f,m,u,d=3,v=new Float32Array(hi),I=new Float32Array(hi),g=.5,h=0,b=0,C=0,E=0,T=!1,R=Rt(n.preview?21:Date.now()&65535),L=()=>{o=new Int8Array(42),c=[],l=1,f=null,u=null,I.fill(0),g=.5,C=0,h=n.preview?.5:0};L();let M=_=>{let y=0;for(;y<ui&&o[ci(_,y)];)y++;return y<ui?y:-1};function A(_,y){let x=M(_);if(x<0)return!1;o[ci(_,x)]=y,c.push({c:_,r:x,who:y,y:-1.1,v:0});let S=ip(o,_,x);return S?u={who:y,L:S,t:0}:c.length===42&&(u={who:0,L:[],t:0}),l=-y,h=0,u&&!n.preview&&(u.who===1&&(E=Math.min(E+1,e.length-1)),n.tell?.(u.who===1?"You win. It looks further ahead next time. Tap to play again":u.who?"The computer wins. Tap to play again":"A draw. Tap to play again",9e3)),!0}return{size(_,y){t=_,i=y;let x=n.preview;s=Math.min(t/(x?8.6:8.2),i/(x?8.9:t>i?i<500?10.8:9.8:12)),r=t/2-s*3,a=x?i/2+s*2.75:i/2+s*(t>i?i<500?2.5:2.7:2.9)},step(_){b+=_;for(let w of c){let P=ui-1-w.r;(w.y<P||w.v)&&(w.v+=46*_,w.y+=w.v*_,w.y>P&&(w.y=P,w.v=w.v>5?-w.v*.28:0))}for(let w=0;w<hi;w++)v[w]+=(I[w]-v[w])*(1-Math.exp(-9*_));if(u){u.t+=_,n.preview&&u.t>2.6&&L();return}if(!(n.preview||l===-1))return;h+=_,f||=Ry(o,l,R);let x=n.preview?900:e[E],S=performance.now();for(;f.count<x*le(h/.9)&&performance.now()-S<(n.preview?1.5:9);)f.run(25);I.set(f.share()),C=f.count;let p=f.move;if(p&&l===-1&&(g=p.w/p.n),h>(n.preview?1.15:1.05)&&f.count>=x){let w=p.c;f=null,A(w,l)}},draw(_){let y=w=>a-(ui-1-w)*s,x=w=>r+w*s,S=s*.43;_.lineCap="round";for(let w=0;w<hi;w++){let P=!n.preview&&!u&&l===1&&w===d;_.strokeStyle=P?"rgba(11,12,13,.75)":"rgba(11,12,13,.26)",_.lineWidth=Math.max(1,s*.022),_.beginPath(),_.moveTo(x(w),y(0)-s*.62),_.lineTo(x(w),a+s*.62),_.stroke()}_.strokeStyle=yt,_.lineWidth=Math.max(1,s*.03),_.beginPath(),_.moveTo(r-s*.5,a+s*.62),_.lineTo(r+s*6.5,a+s*.62),_.stroke(),!n.preview&&!u&&l===1&&M(d)>=0&&(_.globalAlpha=.38,Yt(_,"steel",x(d),y(0)-s*1.02,S),_.globalAlpha=1);for(let w of c)u?.who&&u.t>.45&&!u.L.some(([P,D])=>P===w.c&&D===w.r)&&(_.globalAlpha=.22),Dt(_,w.who===1?"steel":"black",x(w.c),y(w.y),S),_.globalAlpha=1;let p=a+s*.62+s*.16;for(let w=0;w<hi;w++){let P=v[w];_.fillStyle=P>.02&&P===Math.max(...v)?yt:"rgba(11,12,13,.28)",_.fillRect(x(w)-s*.2,p,s*.4,Math.max(1,P*s*(n.preview?.9:i<500?.5:.85)))}},down(_){if(T=!u,u){u.t>.5&&(L(),n.tell?.("",0));return}d=le(Math.round((_-r)/s),0,6)},move(_){d=le(Math.round((_-r)/s),0,6)},up(){T&&!u&&l===1&&A(d,1),T=!1},key(_,y){y&&(_==="ArrowLeft"&&(d=Math.max(0,d-1)),_==="ArrowRight"&&(d=Math.min(6,d+1)),(_==="Enter"||_===" "||_==="ArrowDown")&&(u?L():l===1&&A(d,1)))},read:()=>[`${Math.round(g*100)}%`,C?`chance it wins, after trying ${C.toLocaleString("en-US")} games`:"chance it wins"],restart:L,peek:()=>({drops:c.length,turn:l,over:u?.who,looked:C,level:E})}}var hc=9.8,ka=.62,Oa=.62,rp=.6,lc=.6;function Cy(n,e){let[,,t,i,s,r]=n,a=Math.cos(t-s),o=Math.sin(t-s),c=(rp+lc)*ka,l=lc*Oa*a,f=ka*a,m=Oa,u=-lc*Oa*r*r*o+(rp+lc)*(hc*Math.sin(t)-e*Math.cos(t)),d=ka*i*i*o+hc*Math.sin(s)-e*Math.cos(s),v=c*m-l*f;return[(u*m-l*d)/v,(c*d-f*u)/v]}var ap=(n,e)=>{let[t,i]=Cy(n,e);return[n[1],e,n[3],t-n[3]*.05,n[5],i-n[5]*.05]},cc=(n,e,t)=>{let i=ap(n,e),s=n.map((a,o)=>a+i[o]*t/2),r=ap(s,e);return n.map((a,o)=>a+r[o]*t)},du=null;function Iy(){if(du)return du;let n=1/120,e=[0,0,0,0,0,0],t=1e-4,i=e.map(()=>e.slice()),s=[6,.6,30,1,30,1],r=.012;for(let m=0;m<6;m++){let u=e.slice(),d=e.slice();u[m]=t,d[m]=-t;let v=cc(u,0,n),I=cc(d,0,n);for(let g=0;g<6;g++)i[g][m]=(v[g]-I[g])/2/t}let a=cc(e,t,n).map(m=>m/t),o=(m,u)=>m.map(d=>e.map((v,I)=>d.reduce((g,h,b)=>g+h*u[b][I],0))),c=e.map((m,u)=>i.map(d=>d[u])),l=e.map((m,u)=>e.map((d,v)=>u===v?s[u]:0)),f=e;for(let m=0;m<900;m++){let u=l.map(h=>h.reduce((b,C,E)=>b+C*a[E],0)),d=r+a.reduce((h,b,C)=>h+b*u[C],0),v=o(l,i),I=e.map((h,b)=>a.reduce((C,E,T)=>C+E*v[T][b],0));f=I.map(h=>h/d);let g=o(c,v).map((h,b)=>h.map((C,E)=>C-I[b]*f[E]+(b===E?s[b]:0)));l=g.map((h,b)=>h.map((C,E)=>(C+g[E][b])/2))}return du=f}function op(n){let e=1,t=1,i=100,s,r,a=0,o=0,c=!1,l=0,f=null,m=0,u=0,d=2,v=0,I=0,g=Iy(),h=()=>{s={x:0,v:0,a:.03,p:0,L:1.35,down:0},r=[0,0,.03,0,-.02,0],a=0,c=n.preview,m=0,l=0,u=0,d=2.4};return h(),{size(b,C){e=b,t=C},lanes(){let b=e>t;return n.preview?[null,{cx:e/2,y:t*.74,S:e*.4,half:1}]:b?[{cx:e*.265,y:t*.76,S:Math.min(t*.4,e*.18),half:1.12},{cx:e*.735,y:t*.76,S:Math.min(t*.4,e*.18),half:1.12}]:[{cx:e/2,y:t*.85,S:Math.min(t*.235,e*.38),half:1.12},{cx:e/2,y:t*.44,S:Math.min(t*.2,e*.38),half:1.12}]},step(b){if(v+=b,m&&(m+=b),!n.preview&&!c){s.x+=(l-s.x)*(1-Math.exp(-14*b));return}m||(a+=b),d-=b,d<0&&(u=(Math.random()<.5?-1:1)*(.35+Math.min(.55,a*.012))*(n.preview?.7:1),d=1.6+Math.random()*1.8,r[5]+=u*.55,r[3]+=u*.2,s.p+=u*.34),u*=Math.exp(-3*b),I&&(l=le(l+I*b*2.6,-1.12,1.12));let C=Math.max(1,Math.round(b*240)),E=b/C,T=.26+.44*en(0,30,a);for(let R=0;R<C;R++){let L=0;for(let M=0;M<6;M++)L-=g[M]*r[M];if(r=cc(r,le(L,-60,60),E),s.down)s.v*=1-5*E,s.p+=hc*Math.sin(s.a)/s.L*E,Math.abs(s.a)<1.52&&(s.a+=s.p*E);else{let M=le((l-s.x)*190-s.v*25,-46,46);s.v+=M*E,s.x+=s.v*E,s.p+=(hc*T*Math.sin(s.a)-M*Math.cos(s.a))/s.L*E-s.p*.12*E,s.a+=s.p*E}}(r.some(R=>!(Math.abs(R)<9))||Math.abs(r[2])>1.2)&&(r=[0,0,.02,0,0,0]),s.L=1.35-.75*en(4,70,a),!n.preview&&!s.down&&Math.abs(s.a)>1.05&&(s.down=1,m=.001,o=Math.max(o,a),n.tell?.(`${a.toFixed(1)} seconds. Tap to try again`,1e5))},draw(b){let[C,E]=this.lanes(),T=p=>{b.strokeStyle="rgba(11,12,13,.8)",b.lineWidth=1,b.beginPath(),b.moveTo(p.cx-p.half*p.S*1.06,p.y),b.lineTo(p.cx+p.half*p.S*1.06,p.y),b.stroke()},R=(p,w)=>{let P=p.cx+w*p.S,D=p.S*.16;return Es(b,P-D,p.y-p.S*.08,P+D,p.y-p.S*.08,p.S*.15),[P,p.y-p.S*.1]};if(C){T(C);let[p,w]=R(C,s.x),P=s.L*C.S*.86,D=p+Math.sin(s.a)*P,F=Math.min(C.y-C.S*.1,w-Math.cos(s.a)*P);Es(b,p,w,D,F,C.S*.062),Yt(b,"steel",D,F,C.S*.135),Kt(b,"You",C.cx,C.y+32,17,yt,"center")}T(E);let[L,M]=R(E,le(r[0],-1.1,1.1)),A=E.S*(n.preview?1:.98),_=L+Math.sin(r[2])*ka*A,y=M-Math.cos(r[2])*ka*A,x=_+Math.sin(r[4])*Oa*A,S=y-Math.cos(r[4])*Oa*A;Es(b,L,M,_,y,E.S*.062),Es(b,_,y,x,S,E.S*.062),Yt(b,"steel",_,y,E.S*.075),Yt(b,"black",x,S,E.S*.135),n.preview||Kt(b,"The computer",E.cx,E.y+32,17,yt,"center")},down(b){if(m){m>.6&&(h(),c=!0,n.tell?.("",0));return}c=!0,f=b},move(b){let C=this.lanes()[0];C&&f!==null&&(l=le(l+(b-f)/C.S,-1.12,1.12)),f=b},up(){n.touch&&(f=null)},key(b,C){b==="ArrowLeft"&&(I=C?-1:0),b==="ArrowRight"&&(I=C?1:0),C&&I&&(c=!0),C&&(b===" "||b==="Enter")&&(m&&h(),c=!0)},read:()=>[a.toFixed(1),o?`seconds. Best: ${o.toFixed(1)}`:"seconds"],restart(){h()},peek:()=>({t:a,on:c,over:m,it:r.map(b=>+b.toFixed(3)),a:+s.a.toFixed(3)})}}var er=[-1.35,-.75,-.35,0,.35,.75,1.35],Py=er.length+1,Ba=6,pu=(Py+1)*Ba+(Ba+1)*2,wi=5.2,uc=46;function fc(n,e,t){let i=n.map(u=>u.slice()),s=260,r=u=>{let d=[0];for(let h=0;h<u.length;h++){let b=u[h],C=u[(h+1)%u.length];d.push(d[h]+Math.hypot(C[0]-b[0],C[1]-b[1]))}let v=d[u.length],I=[],g=0;for(let h=0;h<s;h++){let b=h/s*v;for(;d[g+1]<b;)g++;let C=(b-d[g])/(d[g+1]-d[g]||1),E=u[g],T=u[(g+1)%u.length];I.push([E[0]+(T[0]-E[0])*C,E[1]+(T[1]-E[1])*C])}return[I,v]},a;[i]=r(i);for(let u=0;u<54;u++)i=i.map((d,v)=>{let I=i[(v+s-1)%s],g=i[(v+1)%s];return[(I[0]+d[0]*2+g[0])/4,(I[1]+d[1]*2+g[1])/4]});[i,a]=r(i);let o=1.25,c=Math.ceil(e/o)+1,l=Math.ceil(t/o)+1,f=new Float32Array(c*l).fill(30),m=Math.ceil((wi+3)/o);for(let u=0;u<s;u++){let d=i[u],v=i[(u+1)%s],I=v[0]-d[0],g=v[1]-d[1],h=I*I+g*g||1,b=Math.round(d[0]/o),C=Math.round(d[1]/o);for(let E=Math.max(0,C-m);E<=Math.min(l-1,C+m);E++)for(let T=Math.max(0,b-m);T<=Math.min(c-1,b+m);T++){let R=T*o-d[0],L=E*o-d[1],M=le((R*I+L*g)/h),A=Math.hypot(R-I*M,L-g*M);A<f[E*c+T]&&(f[E*c+T]=A)}}return{p:i,n:s,all:a,W:e,H:t,at(u,d){if(u/=o,d/=o,u<0||d<0||u>=c-1||d>=l-1)return 30;let v=u|0,I=d|0,g=u-v,h=d-I,b=I*c+v;return(f[b]*(1-g)+f[b+1]*g)*(1-h)+(f[b+c]*(1-g)+f[b+c+1]*g)*h}}}function lp(n,e){let t=n>=e;return fc([[.1,.52],[.13,.2],[.32,.13],[.42,.34],[.54,.46],[.64,.22],[.8,.13],[.92,.32],[.86,.6],[.72,.66],[.7,.86],[.5,.87],[.4,.68],[.28,.84],[.13,.8]].map(([s,r])=>t?[s*n,r*e]:[(1-r)*n,s*e]),n,e)}var Ly=n=>fc([[.12,.52],[.13,.24],[.3,.11],[.48,.2],[.62,.32],[.78,.24],[.9,.38],[.88,.66],[.76,.86],[.52,.88],[.4,.72],[.26,.78],[.15,.7]].map(([e,t])=>[e*n,t*n]),n,n);function Dy(n,e,t=5,i){let s=Rt(t),r=new Float32Array(Ba),a=new Float32Array(er.length),o=1,c,l=0,f=0,m=null,u=0,d=()=>Float32Array.from({length:pu},()=>yn(s)*.9),v=h=>{let b=n.p[0],C=n.p[2];return{w:h,x:b[0],y:b[1],a:Math.atan2(C[1]-b[1],C[0]-b[0]),v:6,i:0,went:0,mark:0,idle:0,out:0,feel:new Float32Array(er.length)}};c=Array.from({length:e},(h,b)=>v(i?.[b%i.length]||d())),m=c[0];function I(h,b){for(let A=0;A<er.length;A++){let _=h.a+er[A],y=Math.cos(_),x=Math.sin(_),S=0;for(let p=0;p<16&&S<uc;p++){let w=wi-n.at(h.x+y*S,h.y+x*S);if(w<.3)break;S+=Math.max(.5,w*.95)}a[A]=Math.min(S,uc)/uc}h.feel.set(a);let C=h.w,E=0;for(let A=0;A<Ba;A++){let _=C[E++];for(let y=0;y<er.length;y++)_+=C[E++]*a[y]*2.4;_+=C[E++]*h.v/30,r[A]=Math.tanh(_)}let T=C[E++],R=C[E++];for(let A=0;A<Ba;A++)T+=C[E++]*r[A],R+=C[E++]*r[A];T=Math.tanh(T),R=Math.tanh(R+.4),h.v=le(h.v+((R>0?R*20:R*34)-h.v*.42)*b,0,40),h.a+=T*3.1*b*Math.min(1,h.v/7),h.x+=Math.cos(h.a)*h.v*b,h.y+=Math.sin(h.a)*h.v*b;let L=0,M=1e9;for(let A=-4;A<=7;A++){let _=n.p[(h.i+A+n.n)%n.n],y=(_[0]-h.x)**2+(_[1]-h.y)**2;y<M&&(M=y,L=A)}h.i=(h.i+L+n.n)%n.n,h.went+=L,h.went>h.mark+1?(h.mark=h.went,h.idle=0):h.idle+=b,(n.at(h.x,h.y)>wi-.7||h.idle>2.2)&&(h.out=.001)}function g(){c.sort((E,T)=>T.went-E.went);let h=c.slice(0,Math.max(4,e*.16|0)),b=h.slice(0,Math.max(2,e*.07|0)).map(E=>E.w),C=h[0].went<n.n*.9;for(;b.length<e;){if(b.length>e*.94&&C){b.push(d());continue}let E=h[s()*s()*h.length|0].w,T=h[s()*h.length|0].w,R=new Float32Array(pu),L=s()<.4,M=s()<.5?.1:.35;for(let A=0;A<pu;A++)R[A]=(L&&s()<.5?T[A]:E[A])+(s()<.3?yn(s)*M:0);b.push(R)}o++,l=0,f=0,c=b.map(v),m=c[0]}return{step(h){l+=h;let b=0;for(let C of c){if(C.out){C.out+=h;continue}I(C,h),C.out||b++,C.went>f&&(f=C.went,C!==m&&(m.out||C.went>m.went+4)&&(m=C))}u=Math.max(u,f/n.n),(!b||l>34||f>n.n*3)&&g()},get gen(){return o},get cars(){return c},get lead(){return m},get laps(){return f/n.n},get ever(){return u},brains:h=>c.slice().sort((b,C)=>C.went-b.went).slice(0,h).map(b=>b.w)}}function cp(n){let e=1,t=1,i=1,s=160,r=100,a=null,o=null,c=null,l=1,f=null,m=n.preview?1:2,u=null,d=null,v=h=>{a=h,o=Dy(a,n.preview||n.touch?36:48,7,u),I()};function I(){c=document.createElement("canvas"),c.width=e*l,c.height=t*l;let h=c.getContext("2d");h.scale(i*l,i*l),h.lineJoin=h.lineCap="round",h.beginPath(),a.p.forEach(([T,R],L)=>L?h.lineTo(T,R):h.moveTo(T,R)),h.closePath(),h.shadowColor="rgba(12,13,18,.20)",h.shadowBlur=16*l,h.shadowOffsetX=5*l,h.shadowOffsetY=7*l,h.strokeStyle="#fff",h.lineWidth=wi*2,h.stroke(),h.shadowColor="transparent",h.strokeStyle="rgba(11,12,13,.13)",h.lineWidth=.22,h.setLineDash([1.6,2.4]),h.stroke(),h.setLineDash([]);let[b,C]=[a.p[1],a.p[3]],E=Math.atan2(C[1]-b[1],C[0]-b[0]);h.save(),h.translate(...b),h.rotate(E),h.fillStyle=yt,h.fillRect(-.18,-wi,.36,wi*2),h.restore()}function g(h,b,C){h.save(),h.translate(b.x,b.y),h.rotate(b.a),n.preview&&h.scale(1.5,1.5),h.fillStyle=C,h.beginPath(),h.roundRect?h.roundRect(-1.75,-.95,3.5,1.9,.85):h.rect(-1.75,-.95,3.5,1.9),h.fill(),h.fillStyle="rgba(255,255,255,.42)",h.fillRect(.25,-.6,.55,1.2),h.restore()}return{size(h,b,C){let E=h/b,T=e/t;e=h,t=b,l=C;let R=n.preview?0:1,L=n.preview?Math.max(0,(t-e)/2):t>e?118:70,M=R*50,A=e,_=t-L-M;!a||Math.abs(E-T)>.02?(r=A>=_?100:100*_/A,s=A>=_?100*A/_:100,n.preview&&(s=r=96),d=null,i=A/s,this.top=L,v(n.preview?Ly(96):lp(s,r))):(i=A/s,I()),this.top=L},step(h){let b=n.preview?3:m;for(let C=0;C<b;C++)o.step(Math.min(h,1/50))},draw(h){h.save(),h.translate(0,this.top),h.drawImage(c,0,0,e,t),h.scale(i,i);for(let C of o.cars)C.out&&(h.globalAlpha=le(.3-C.out*.05,.07,.3),g(h,C,yt));h.globalAlpha=1;let b=o.lead;b&&!b.out&&(h.strokeStyle="rgba(11,12,13,.55)",h.lineWidth=.2,er.forEach((C,E)=>{let T=b.feel[E]*uc;h.beginPath(),h.moveTo(b.x,b.y),h.lineTo(b.x+Math.cos(b.a+C)*T,b.y+Math.sin(b.a+C)*T),h.stroke()}));for(let C of o.cars)!C.out&&C!==b&&g(h,C,yt);b&&!b.out&&g(h,b,Lt),f&&(h.strokeStyle="rgba(11,12,13,.12)",h.lineWidth=wi*2,h.lineCap=h.lineJoin="round",h.beginPath(),f.forEach(([C,E],T)=>T?h.lineTo(C,E):h.moveTo(C,E)),h.stroke()),h.restore()},down(h,b){f=[[h/i,(b-this.top)/i]]},move(h,b){if(!f)return;let C=f[f.length-1],E=[le(h/i,wi+1,s-wi-1),le((b-this.top)/i,wi+1,r-wi-1)];Math.hypot(E[0]-C[0],E[1]-C[1])>1.5&&f.push(E)},up(){let h=f;if(f=null,!h)return;let b=0;for(let C=1;C<h.length;C++)b+=Math.hypot(h[C][0]-h[C-1][0],h[C][1]-h[C-1][1]);b>110?(d=h.slice(1),v(fc(d,s,r)),n.tell?.("New road. They start again from nothing",4e3)):b>8&&n.tell?.("Draw a longer loop",2500)},more:()=>[[`Speed ${m}\xD7`,()=>{m=m===2?8:m===8?1:2}]],read:()=>[o.gen,`${o.gen===1?"generation":"generations"}. Best run: ${o.laps.toFixed(1)} laps`],restart(){v(d?fc(d,s,r):lp(s,r))},peek:()=>({gen:o.gen,laps:o.laps,ever:o.ever})}}var Fy=[[0,1,.62],[0,2,.5],[2,3,.5],[0,4,.5],[4,5,.5]],za=[2.2,1.6,.6,.45,.6,.45],mu=15,Ha=12,fp=4,hS=(mu+1)*Ha+(Ha+1)*fp,ji=240,Ny=(n,e)=>{let t=n<0?-n:n,i=e<0?-e:e,s=(t<i?t:i)/((t>i?t:i)||1),r=s*s,a=((-.0464964749*r+.15931422)*r-.327622764)*r*s+s;return i>t&&(a=1.57079637-a),n<0&&(a=3.14159274-a),e<0?-a:a},tr=n=>n>3.14159265?n-6.2831853:n<-3.14159265?n+6.2831853:n,hp=n=>(n=(n-Math.floor(n))*2-1,4*n*(1-(n<0?-n:n))),up=n=>n/(1+(n<0?-n:n));function dp(n){let e=[0,.02,.12,.02,-.1,-.2],t=[.97,1.59,.485,0,.49,0],i=e.slice(),s=t.slice(),r=new Float64Array(6),a=new Float64Array(6),o=new Float64Array(mu),c=new Float64Array(Ha),l=[0,0,0,0],f=[0,0],m=0,u=0,d=!1,v=[0,0,0,0,0],I=0,g=1/ji,h=(T,R)=>Ny(e[R]-e[T],t[R]-t[T]),b=(T,R,L)=>{let M=e[R]-e[T],A=t[R]-t[T],_=M*M+A*A,y=L/_;r[R]-=A*y,a[R]+=M*y,r[T]+=A*y,a[T]-=M*y};function C(T){let R=(e[0]-i[0])*ji,L=(t[0]-s[0])*ji,[M,A,_,y,x]=T,S=ji/4,p=0;o[0]=M*2,o[1]=tr(M-v[0])*S*.25,o[2]=(t[0]-.9)*4,o[3]=R*.6,o[4]=L*.5,o[5]=A,o[6]=_,o[7]=y,o[8]=x,o[9]=(A-v[1])*S*.1,o[10]=(y-v[3])*S*.1,o[11]=f[0],o[12]=f[1],o[13]=hp(m*1.35),o[14]=hp(m*1.35+.25);for(let w=0;w<Ha;w++){let P=n[p++];for(let D=0;D<mu;D++)P+=n[p++]*o[D];c[w]=up(P)*1.6}for(let w=0;w<fp;w++){let P=n[p++];for(let D=0;D<Ha;D++)P+=n[p++]*c[D];l[w]=up(P)}for(let w=0;w<5;w++)v[w]=T[w]}function E(){let T=tr(h(0,1)-1.57079637),R=h(0,2),L=h(2,3),M=h(0,4),A=h(4,5),_=tr(R+1.57079637-T),y=tr(L-R),x=tr(M+1.57079637-T),S=tr(A-M);u%4===0&&C([T,_,y,x,S]);for(let N=0;N<6;N++)r[N]=0,a[N]=-9.8*za[N];let p=(N,k,B,q,V,G,Z)=>{let X=tr(B-q)*ji,O=V*(k-B)-G*X;return O=O>Z?Z:O<-Z?-Z:O,I+=(O<0?-O:O)*(X<0?-X:X)*g,O},w=p(0,.25+l[0]*1.1,_,E.h1??_,70,3.2,34),P=p(1,-.55+l[1]*.75,y,E.k1??y,60,2.4,28),D=p(2,.25+l[2]*1.1,x,E.h2??x,70,3.2,34),F=p(3,-.55+l[3]*.75,S,E.k2??S,60,2.4,28);E.h1=_,E.k1=y,E.h2=x,E.k2=S,b(0,2,w-P),b(0,1,-(w+D)),b(2,3,P),b(0,4,D-F),b(4,5,F);for(let N=0;N<6;N++){let k=e[N]+(e[N]-i[N])*.9995+r[N]/za[N]*g*g,B=t[N]+(t[N]-s[N])*.9995+a[N]/za[N]*g*g;i[N]=e[N],s[N]=t[N],e[N]=k,t[N]=B}f[0]=f[1]=0;for(let N=0;N<7;N++){for(let[k,B,q]of Fy){let V=e[B]-e[k],G=t[B]-t[k],Z=Math.sqrt(V*V+G*G)||1e-6,X=1/za[k],O=1/za[B],W=(Z-q)/Z/(X+O);e[k]+=V*W*X,t[k]+=G*W*X,e[B]-=V*W*O,t[B]-=G*W*O}for(let k=0;k<6;k++)if(t[k]<0){let B=-t[k];t[k]=0;let q=e[k]-i[k],V=B*1.1+12e-5;e[k]=q>V?e[k]-V:q<-V?e[k]+V:i[k],s[k]<0&&(s[k]=0),k===3&&(f[0]=1),k===5&&(f[1]=1)}}m+=g,u++,(t[0]<.52||t[1]<t[0]+.12)&&(d=!0)}return{x:e,y:t,step:E,shove(T){i[0]-=T/ji,i[1]-=T*1.2/ji},get t(){return m},get down(){return d},get work(){return I}}}var pp=[[0,[-.011,.125,-.161,-.469,.076,.334,-.391,-.358,-.397,.352,-.119,.21,-.164,-.136,.117,.193,.074,-.064,.039,-.006,.133,-.189,-.126,.115,.487,-.226,.019,-.268,-.093,.419,.652,.248,.207,.278,.056,.157,-.621,.103,.153,.136,-.234,-.323,-.019,-.108,-.08,-.527,-.242,.109,-.239,.076,.249,.184,-.153,-.342,.353,.103,.055,-.077,-.071,.34,.045,-.276,.103,.011,-.204,-.001,-.238,.219,.171,.044,-.272,-.155,-.198,.204,.315,-.177,-.096,-.322,.179,.314,.042,.154,-.04,.128,-.176,-.009,-.288,.007,-.319,.035,-.26,-.224,.024,.036,-.142,.604,.125,.021,.015,.218,-.283,.548,-.215,-.256,.068,-.006,.001,-.263,.297,-.1,-.298,-.036,.031,.068,-.44,.28,-.027,-.104,-.297,.117,-.215,.032,.165,.095,-.312,.05,-.228,-.167,-.199,.18,-.116,.041,.185,.411,.239,-.316,.068,-.018,-.08,.125,.036,-.026,-.481,.08,-.412,.09,.03,-.454,.424,.081,.284,-.121,-.136,.441,.091,-.081,-.486,-.058,.123,.063,.034,-.169,-.11,.01,.214,-.096,-.025,-.212,-.066,.177,.199,.132,-.022,-.225,.45,-.558,.138,-.044,-.102,.081,.232,.034,-.078,.036,.164,.071,.321,.113,-.226,.22,.073,.098,.118,-.245,-.1,.213,.102,-.011,-.158,-.072,-.26,.242,.09,.023,.207,.117,.236,.093,-.223,-.164,.078,.523,-.057,-.017,-.03,-.465,-.119,.352,.014,-.007,-.024,-.331,-.042,.022,-.215,-.169,.765,-.008,-.056,-.119,-.162,-.224,-.068,.254,.023,.293,.492,.368,.36,.119,-.037,.364,.063,.021]],[5,[-.087,.148,-.16,-.349,.087,.19,-.508,-.531,-.368,.515,-.163,.298,-.264,-.234,.198,.065,.04,-.045,.067,-.165,.155,-.156,-.168,.091,.464,-.217,.021,-.13,-.069,.267,.719,.267,.36,.38,.008,.034,-.573,.237,.314,.07,-.254,-.228,.061,-.051,-.174,-.409,-.258,.023,-.169,.164,.274,.313,-.025,-.24,.304,.093,.065,-.042,-.229,.199,.113,-.157,-.026,-.103,-.074,.102,-.128,.161,.155,-.095,-.208,-.178,-.079,.066,.224,-.215,.069,-.296,.155,.437,.03,.221,.069,.069,-.223,.095,-.315,.092,-.284,.024,-.178,-.081,.023,.094,-.279,.736,.159,.15,.075,.148,-.235,.62,-.073,-.301,-.084,-.132,.072,-.313,.19,-.03,-.242,.011,-.105,.111,-.523,.374,.027,-.17,-.412,.059,-.189,.143,.126,.143,-.218,-.096,-.07,-.194,-.267,.134,-.036,.119,.136,.458,.234,-.323,.07,.041,-.017,.073,-.066,-.157,-.564,.048,-.246,.131,.157,-.576,.522,.239,.161,-.18,-.275,.34,.032,.054,-.332,.034,.049,.07,.069,-.301,-.174,.124,.192,-.013,-.034,-.344,.019,.052,.231,.097,.152,-.088,.59,-.504,.135,-.037,-.174,.097,.201,.006,-.114,-.071,.208,.198,.284,.085,-.144,.275,.187,.172,.263,-.398,-.008,.068,.044,-.143,-.1,.1,-.239,.308,-.034,-.056,.179,.027,.382,-.062,-.098,-.083,.033,.418,-.074,-.043,.094,-.482,.045,.22,-.152,.113,.002,-.428,.034,-.038,-.171,-.086,.894,.081,-.148,-.064,-.205,-.156,-.028,.145,.169,.315,.336,.537,.411,.084,.086,.233,-.051,-.08]],[20,[-.135,-.015,-.017,-.412,-.086,.076,-.474,-.58,-.216,.591,-.184,.527,-.216,-.315,.268,-.067,.091,.028,.172,-.279,.014,-.111,-.186,.197,.611,-.223,.111,-.049,-.21,.032,.524,.199,.649,.484,.045,-.103,-.691,.284,.43,-.157,-.163,-.09,-.031,-.037,-.041,-.449,-.408,.047,-.031,.166,.237,.31,.073,-.243,.418,-.055,-.082,.108,-.266,.191,.148,-.136,-.281,-.04,.075,.027,-.195,-.106,.231,-.378,-.182,-.167,.028,-.088,.301,-.421,.101,-.286,.105,.61,.098,.441,.303,-.107,-.254,.198,-.122,.187,-.15,.05,-.056,.013,-.103,.231,-.578,.836,.115,.259,-.123,.104,-.308,.576,.035,-.5,-.143,-.293,.107,-.464,-.053,.082,-.383,.345,-.127,-.078,-.438,.307,.165,-.136,-.421,.132,-.222,.317,.295,.14,-.212,-.205,.144,.02,-.09,.14,-.058,.007,.085,.399,.248,-.452,.039,.055,-.02,.055,-.209,-.092,-.848,.093,.144,.146,.107,-.688,.571,.432,.338,-.315,-.41,.208,-.091,-.021,-.043,.189,.032,.002,-.044,-.294,-.051,.221,.215,-.022,.033,-.38,.084,.104,.364,.27,.312,.011,.599,-.549,.011,-.019,-.185,.051,-.053,-.17,-.182,-.099,.156,.311,.264,.309,-.182,.412,.055,.181,.285,-.295,-.164,-.09,-.075,-.285,.161,.395,-.305,.505,.014,-.298,.268,-.266,.664,.048,-.175,.125,.151,.197,-.223,.165,.133,-.52,.336,.083,-.243,.056,-.177,-.54,-.032,-.106,.142,-.073,.932,.109,-.261,.081,-.269,-.129,-.259,-.269,.464,.207,.393,.873,.443,-.074,.127,.208,-.335,.118]],[160,[.177,-.13,.575,.045,-.149,-.033,-.441,-.09,-.517,1.004,.034,.378,.338,-1.025,.4,-1.264,.108,.153,-.119,.457,.174,-.143,-.745,-.183,.421,.073,.187,.777,.052,-.07,.691,-.504,1.597,.276,-.438,-.565,-.898,.662,.567,-.835,.276,.029,.471,.238,-.197,-.683,-.521,-.231,-.378,.321,.255,.054,-.17,-.896,.263,-.682,.355,-.16,-.141,.16,.963,-.553,.56,.071,.031,.042,.133,-.164,.413,-.885,.001,.047,.247,.491,.089,-.131,.051,-.373,.024,.482,.563,.539,.616,-.612,.119,-.069,-.561,.709,-.39,-.116,.229,-.697,-.367,.437,-1.261,.689,-.544,.869,.57,.429,-.092,1.005,.611,-.336,.482,-.345,.007,-.825,-.287,.227,-.429,1.036,-.593,-.541,-.488,-.286,.547,-.191,-1.089,.341,-.213,.446,.043,.368,-.513,-.62,.566,1.013,-.047,.378,.233,.14,-.311,.624,-.17,.296,-.172,.149,.04,-.497,-.413,.363,-.69,.251,-.089,.719,.149,-1.014,.959,.39,.779,-.44,-.747,-.036,-.366,-.549,.192,.55,.626,.586,-.192,-.635,.395,.468,.041,.169,-.324,-.721,-.104,-.149,.158,-.148,-.638,-.533,.977,-.555,-.029,-.699,-.444,.232,-.365,-.228,-.403,.089,.161,.919,.79,1.173,-.453,.47,-.369,-.175,-.14,-.018,-.229,.186,.131,-.089,.292,.826,-.531,.564,.718,-1.094,.406,-.895,.727,.824,-1.037,.199,.614,.516,-.381,1.254,-.317,-1.145,.624,-.026,.099,.466,-.088,-.645,-.047,.583,-.114,-.101,.838,.428,.149,.255,-.047,.347,-.99,-.845,.39,.045,.826,1.374,.775,.51,.467,.157,-.633,-.599]]];function mp(n){let e=1,t=1,i=[],s=0,r=["No practice","5 rounds","20 rounds","160 rounds"],a=n.preview?[3]:[0,1,2,3],o=l=>({k:l,b:dp(pp[l][1]),cam:0,fell:0,best:0,over:0,falls:0});i=a.map(o);function c(l,f,m,u){let d=T=>[f.x[T]*m,-f.y[T]*m],[v,I]=d(0),[g,h]=d(1),b=(T,R,L,M)=>Es(l,...d(T),...d(R),L*u,M);b(0,4,.105*m,"#2b2d30"),b(4,5,.085*m,"#2b2d30");let C=nt(v,g,.8),E=nt(I,h,.8);Es(l,v,I,C,E,.17*m*u),b(0,2,.115*m,Lt),b(2,3,.092*m,Lt),Yt(l,"black",g+(g-v)*.12,h+(h-I)*.12,.125*m*u)}return{size(l,f){e=l,t=f},step(l){for(let f of i){let m=Math.round(l*ji);for(let u=0;u<m;u++)(!f.b.down||f.fell<.7)&&f.b.step();if(f.b.down&&(f.fell+=l),f.best=Math.max(f.best,f.b.x[0]),f.cam+=(f.b.x[0]-f.cam)*(1-Math.exp(-6*l)),f.fell>1.8||f.b.x[0]>400){let u=f.falls+1,d=f.best;Object.assign(f,o(f.k)),f.falls=u,f.best=d}}},draw(l){let f=i.length,m=n.preview?0:t>e?118:Math.min(96,t*.2),u=t-m-(n.preview?0:54),d=u/f,v=n.preview?t*.36:Math.min(d*.46,e*.2);i.forEach((I,g)=>{let h=m+d*(g+1)-(n.preview?t*.2:d*.12),b=n.preview?e*.5:e>t?e*.56:e*.6;l.save(),l.beginPath(),l.rect(0,m+d*g-v*.3,e,d+v*.4),l.clip(),l.strokeStyle="rgba(11,12,13,.8)",l.lineWidth=1,l.beginPath(),l.moveTo(0,h),l.lineTo(e,h),l.stroke();let C=Math.floor(I.cam-b/v)-1,E=I.cam+(e-b)/v+1;l.strokeStyle="rgba(11,12,13,.4)";for(let T=Math.max(0,C);T<E;T++){let R=b+(T-I.cam)*v;l.beginPath(),l.moveTo(R,h),l.lineTo(R,h+(T%5?4:9)),l.stroke(),T%5===0&&!n.preview&&d>84&&Kt(l,T+" m",R+5,h+14,12)}if(l.translate(b+(I.b.x[0]-I.cam)*v-I.b.x[0]*v,h),c(l,I.b,v,1),l.restore(),!n.preview){let T=e>700?le(e*.024,18,40):18,R=`${Math.max(0,I.b.x[0]).toFixed(1)} m`;d<90?(Kt(l,r[I.k],T,h-11,17,yt),Kt(l,R,T+96,h-11,15)):(Kt(l,r[I.k],T,h-d*.3,d>110?22:17,yt),Kt(l,R,T,h-d*.3+(d>110?24:19),15))}})},down(l,f){if(n.preview)return;let m=t>e?118:Math.min(96,t*.2),u=le(Math.floor((f-m)/((t-m-54)/i.length)),0,i.length-1);i[u].b.shove(l>e*.56?-1.3:1.3)},key(l,f){if(f&&(l===" "||l==="Enter"))for(let m of i)m.b.shove(1.3)},read:()=>null,restart(){i=a.map(o)},peek:()=>i.map(l=>[l.k,+l.b.x[0].toFixed(1),l.falls])}}var gp=5,Uy=.5,ky=.5,dc=1024/6.2831853,xp=Float32Array.from({length:1024},(n,e)=>Math.cos(e/dc)),vp=Float32Array.from({length:1024},(n,e)=>Math.sin(e/dc));function yp(n){let e=1,t=1,i=0,s=1,r=0,a=0,o,c,l,f,m,u,d=0,v=[],I=null,g=1,h=0,b=Rt(9),C=()=>(e>t*1.2?[[.22,.34],[.36,.74],[.52,.26],[.66,.7],[.8,.32],[.13,.72],[.89,.76]]:[[.24,.2],[.76,.16],[.5,.42],[.17,.6],[.83,.56],[.34,.86],[.72,.84]]).map(([_,y])=>[_*e,y*t]);function E(){o.fill(0);for(let _=0;_<d;_++)T(_);R()}function T(_){f[_]=2+b()*(r-5),m[_]=2+b()*(a-5),u[_]=b()*1024}function R(){for(let _=0;_<a;_++)for(let y=0;y<r;y++){let x=Math.max(0,1-Math.min(y,r-1-y)/20),S=Math.max(0,1-Math.min(_,a-1-_)/20);l[_*r+y]=-26*(x*x+S*S)}for(let[_,y]of v){let x=_/g,S=y/g;for(let p=Math.max(0,S-90|0);p<Math.min(a,S+90);p++)for(let w=Math.max(0,x-90|0);w<Math.min(r,x+90);w++)l[p*r+w]+=1.5*Math.exp(-Math.hypot(w-x,p-S)/25)}}function L(){let _=.10055555555555556;for(let x=1;x<a-1;x++){let S=x*r,p=o[S-r]+o[S]+o[S+r],w=o[S-r+1]+o[S+1]+o[S+r+1];for(let P=1;P<r-1;P++){S++;let D=o[S-r+1]+o[S+1]+o[S+r+1];c[S]=(p+w+D)*_,p=w,w=D}}let y=o;o=c,c=y}let M=(_,y,x)=>{x&=1023;let S=_+xp[x]*gp|0,p=y+vp[x]*gp|0;if(S<1||p<1||S>=r-1||p>=a-1)return-40;let w=p*r+S;return o[w]+l[w]};function A(){let _=Uy*dc|0,y=ky*dc;for(let x=d*.002;x>0;x--)(x>=1||b()<x)&&T(b()*d|0);for(let x=0;x<d;x++){let S=u[x]|0,p=f[x],w=m[x],P=M(p,w,S),D=M(p,w,S-_),F=M(p,w,S+_);P<D||P<F?S+=D>F?-y:D<F||b()<.5?y:-y:S+=(b()-.5)*26,S&=1023;let N=p+xp[S]*.95,k=w+vp[S]*.95;(N<1||k<1||N>=r-1||k>=a-1)&&(S=b()*1024|0,N=p,k=w),f[x]=N,m[x]=k,u[x]=S;let B=(k|0)*r+(N|0);o[B]=Math.min(2,o[B]+.8)}for(let x of v){let S=x[0]/g|0,p=x[1]/g|0;for(let w=-3;w<=3;w++)for(let P=-3;P<=3;P++)if(P*P+w*w<10&&S+P>0&&S+P<r&&p+w>0&&p+w<a){let D=(p+w)*r+S+P;o[D]=Math.min(6,o[D]+1.2)}}}return{size(_,y,x){let S=n.preview?0:y>_?140:84,p=!n.preview&&y<500?34:0,w=e,P=t,D=r&&Math.abs(_-e)+Math.abs(y-S-p-t)<4;if(e=_,t=y-S-p,i=S,s=x,D)return;let F=n.preview?34e3:n.touch?46e3:92e3;g=Math.sqrt(e*t/F),r=Math.ceil(e/g)+1,a=Math.ceil(t/g)+1,o=new Float32Array(r*a),c=new Float32Array(r*a),l=new Float32Array(r*a),d=F*.092|0,f=new Float32Array(d),m=new Float32Array(d),u=new Float32Array(d),I?.dispose(),I=li(r,a),v=v.length?v.map(([N,k])=>[N/w*e,k/P*t]):C(),E()},step(){h++,A(),L(),n.preview&&h%1500===0&&E()},draw(_){let y=I.v;for(let x=0;x<y.length;x++){let S=o[x];y[x]=S/(S+1.1)}I.paint(_,0,i,r*g,a*g,s,{deep:g*3.4,lo:.26,hi:.66,far:g*2.8});for(let[x,S]of v)Dt(_,"steel",x,S+i,n.preview?e*.024:n.touch?10:12)},down(_,y){y-=i;let x=v.findIndex(S=>Math.hypot(S[0]-_,S[1]-y)<24);x>=0&&v.length>2?v.splice(x,1):x<0&&v.length<24&&v.push([le(_,26,e-26),le(y,26,t-26)]),R()},read:()=>[v.length,"pieces of food"],restart(){v=C(),E()},dispose(){I?.dispose()},peek:()=>({n:d,nx:r,ny:a,food:v.length})}}var ut=72,xu=24,ki=xu*2,Ct=32,_p=160,Ts=ki*Ct+Ct+Ct*Ct+Ct+Ct+1,Oy={star:[Array.from({length:11},(n,e)=>{let t=-Math.PI/2+e*Math.PI/5,i=e%2?.17:.4;return[.5+Math.cos(t)*i,.53+Math.sin(t)*i]})],spiral:[Array.from({length:90},(n,e)=>{let t=e/89,i=t*14;return[.5+Math.cos(i)*t*.37,.5+Math.sin(i)*t*.37]})],face:[Array.from({length:41},(n,e)=>[.5+Math.cos(e/40*6.283)*.36,.5+Math.sin(e/40*6.283)*.36]),[[.38,.4],[.38,.45]],[[.62,.4],[.62,.45]],Array.from({length:15},(n,e)=>{let t=.5+e/14*2.14;return[.5+Math.cos(t)*.19,.51+Math.sin(t)*.17]})],k:[[[.3,.16],[.3,.84]],[[.72,.18],[.32,.55]],[[.45,.44],[.74,.84]]]};function gu(n){let e=Rt(n),t=new Float32Array(Ts),i=new Float32Array(Ts),s=new Float32Array(Ts),r=new Float32Array(Ts),a=Float32Array.from({length:xu*2},()=>yn(e)*5.2),o=new Float32Array(ki),c=new Float32Array(Ct),l=new Float32Array(Ct),f=new Float32Array(Ct),m=new Float32Array(Ct),u=ki*Ct+Ct,d=u+Ct*Ct+Ct,v=0;for(let h=0;h<ki*Ct;h++)t[h]=yn(e)*.2;for(let h=0;h<Ct*Ct;h++)t[u+h]=yn(e)*.25;for(let h=0;h<Ct;h++)t[d+h]=yn(e)*.2;t[Ts-1]=-1.5;function I(h,b){h=h*2-1,b=b*2-1;for(let E=0;E<xu;E++){let T=a[E*2]*h+a[E*2+1]*b;o[E*2]=Math.sin(T),o[E*2+1]=Math.cos(T)}for(let E=0;E<Ct;E++){let T=t[ki*Ct+E],R=E*ki;for(let L=0;L<ki;L++)T+=t[R+L]*o[L];c[E]=T>0?T:T*.05}let C=t[Ts-1];for(let E=0;E<Ct;E++){let T=t[u+Ct*Ct+E],R=u+E*Ct;for(let L=0;L<Ct;L++)T+=t[R+L]*c[L];l[E]=T>0?T:T*.05,C+=t[d+E]*l[E]}return 1/(1+Math.exp(-C))}function g(h,b){r.fill(0);for(let R=0;R<_p;R++){let L,M,A;b.length&&R%3===0?(A=b[e()*b.length|0],L=A%ut,M=A/ut|0):(L=e()*ut|0,M=e()*ut|0,A=M*ut+L);let _=(I((L+.5)/ut,(M+.5)/ut)-h[A])/_p;f.fill(0);for(let y=0;y<Ct;y++){let x=_*t[d+y]*(l[y]>0?1:.05);r[d+y]+=_*l[y],r[u+Ct*Ct+y]+=x;let S=u+y*Ct;for(let p=0;p<Ct;p++)r[S+p]+=x*c[p],f[p]+=x*t[S+p]}r[Ts-1]+=_;for(let y=0;y<Ct;y++){let x=f[y]*(c[y]>0?1:.05);r[ki*Ct+y]+=x;let S=y*ki;for(let p=0;p<ki;p++)r[S+p]+=x*o[p]}}v++;let C=1-.9**v,E=1-.995**v,T=.006/(1+v/1500);for(let R=0;R<Ts;R++)i[R]=i[R]*.9+r[R]*.1,s[R]=s[R]*.995+r[R]*r[R]*.005,t[R]-=T*i[R]/C/(Math.sqrt(s[R]/E)+1e-7)}return{ask:I,teach:g,get t(){return v}}}function Mp(n){let e=1,t=1,i=1,s=[],r,a=new Float32Array(ut*ut),o=[],c=0,l=new Float32Array(ut*ut),f=new Float32Array(ut*ut),m=0,u=null,d=!1,v=0,I=0,g=3,h=li(ut,ut),b=["star","spiral","face","k"],C=document.createElement("canvas");C.width=C.height=ut;let E=C.getContext("2d",{willReadFrequently:!0});function T(){E.clearRect(0,0,ut,ut),E.save(),E.scale(ut,ut);for(let y of s)Mi(E,y.length>1?y:[y[0],[y[0][0]+.002,y[0][1]]],"#000",.085);E.restore();let _=E.getImageData(0,0,ut,ut).data;o=[];for(let y=0;y<ut*ut;y++)a[y]=_[y*4+3]/255,a[y]>.4&&o.push(y)}let R=new Float32Array(ut*ut),L=(_,y)=>{for(let x=0;x<ut;x++)for(let S=0;S<ut;S++){let p=x*ut+S,w=S?-1:0,P=S<ut-1?1:0,D=x?-ut:0,F=x<ut-1?ut:0;y[p]=(_[p]*4+(_[p+w]+_[p+P]+_[p+D]+_[p+F])*2+_[p+w+D]+_[p+P+D]+_[p+w+F]+_[p+P+F])/16}},M=_=>{s=Oy[_].map(y=>y.map(x=>x.slice())),T(),r=gu(g++),l.fill(0),I=0},A=()=>{let _=0,y=0;for(let x=0;x<ut*ut;x++){let S=l[x]>.5,p=a[x]>.5;S&&p&&_++,(S||p)&&y++}m=y?_/y:0};return M(n.preview?"star":"k"),d=!0,{size(_,y,x){e=_,t=y,i=x},boxes(){if(n.preview)return[null,[0,0,e]];let _=e>t,y=_?Math.min(t-190,e*.4):Math.min(e-48,(t-276)/2);return _?[[e/2-y-14,(t-y)/2+16,y],[e/2+14,(t-y)/2+16,y]]:[[(e-y)/2,152,y],[(e-y)/2,152+y+40,y]]},step(_){I+=_;let y=performance.now(),x=n.preview?1.6:7,S=n.preview?1:6;if(!u)for(let D=0;D<S&&performance.now()-y<x;D++)r.teach(a,o);let p=n.preview?7:14;for(let D=0;D<p;D++){let F=c;for(let N=0;N<ut;N++)l[F*ut+N]=r.ask((N+.5)/ut,(F+.5)/ut);c=(c+1)%ut,c||A()}let w=h.v,P=1-Math.exp(-10*_);for(let D=0;D<ut*ut;D++)f[D]+=(l[D]-f[D])*P;L(f,R),L(R,w),L(w,R),L(R,w),n.preview&&I>11&&M(b[++v%b.length])},draw(_){let[y,x]=this.boxes();if(y){for(let[S,p,w]of[y,x])_.fillStyle="#ebebe8",_.fillRect(S,p,w,w);_.save(),_.beginPath(),_.rect(y[0],y[1],y[2],y[2]),_.clip(),_.translate(y[0],y[1]),_.scale(y[2],y[2]);for(let S of s)Mi(_,S.length>1?S:[S[0],[S[0][0]+.002,S[0][1]]],Lt,.085);_.restore(),Kt(_,"Yours. Draw here",y[0],y[1]+y[2]+26,16,yt),Kt(_,"The network\u2019s",x[0],x[1]+x[2]+26,16,yt)}h.paint(_,x[0],x[1],x[2],x[2],i,{deep:x[2]*.044,lo:.36,hi:.98,far:x[2]*.03})},down(_,y){let[x,S,p]=this.boxes()[0];_<x||y<S||_>x+p||y>S+p||(d&&(s=[],d=!1,r=gu(g++)),u=[[(_-x)/p,(y-S)/p]],s.push(u),T())},move(_,y){if(!u)return;let[x,S,p]=this.boxes()[0],w=[le((_-x)/p),le((y-S)/p)],P=u[u.length-1];Math.hypot(w[0]-P[0],w[1]-P[1])>.008&&(u.push(w),T())},up(){u=null},read:()=>[`${Math.round(m*100)}%`,`match after ${r.t.toLocaleString("en-US")} lessons`],restart(){s=[],T(),r=gu(g++),d=!1},redo:"Clear",dispose(){h.dispose()},peek:()=>({match:m,t:r.t})}}function By(n){let e=n*n,t=Array.from({length:e},(m,u)=>{let d=u%n,v=u/n|0,I=[];return d&&I.push(u-1),d<n-1&&I.push(u+1),v&&I.push(u-n),v<n-1&&I.push(u+n),I}),i=new Int32Array(e),s=new Int16Array(e),r=new Int16Array(e),a=0;function o(m,u,d){let v=m[u];a+=2;let I=1,g=0;for(s[0]=u,i[u]=a;I;){let h=t[s[--I]];for(let b=0;b<h.length;b++){let C=h[b];if(i[C]>=a)continue;let E=m[C];if(E===v)i[C]=a,s[I++]=C;else if(!E&&(i[C]=a+1,r[g++]=C,g>=d))return g}}return g}let c=(m,u)=>{let d=m[u],v=[u],I=new Set(v);for(let g of v)for(let h of t[g])m[h]===d&&!I.has(h)&&(I.add(h),v.push(h));return v};return{S:n,n:e,nb:t,breath:o,group:c,takes:(m,u,d)=>{m[u]=d;let v=null;for(let I of t[u])m[I]===-d&&!o(m,I,1)&&(v=(v||[]).concat(c(m,I)));return m[u]=0,v},legal:(m,u,d)=>{if(m[u])return!1;m[u]=d;let v=o(m,u,1)>0;if(!v)for(let I of t[u])m[I]===-d&&!o(m,I,1)&&(v=!0);return m[u]=0,v},at:r}}function zy(n,e,t,i=-1,s=Math.random,[r,a,o]=[.3,.7,2]){let{n:c,S:l,nb:f,breath:m,at:u}=n,d=new Int8Array(c),v={n:0,w:0,kids:null,c:i,end:0},I=0;function g(C,E){let T=[],R=-2;for(let L=0;L<c;L++)if(d[L]===-E&&m(d,L,2)===1){C.kids=[{n:0,w:0,kids:null,c:u[0],p:1,end:E}];return}for(let L=0;L<c;L++)d[L]===E&&m(d,L,2)===1&&(R=R===-2||R===u[0]?u[0]:-1);for(let L=0;L<c;L++){if(d[L]||R!==-2&&R!==L)continue;d[L]=E;let M=m(d,L,5),A=0;if(M>1){let _=L%l,y=L/l|0,x=Math.min(_,y,l-1-_,l-1-y),S=0;for(let p of f[L])if(d[p]===-E){S++;let w=m(d,p,4);A+=w===1?.22:w===2?.12:w===3?.05:0}else d[p]===E&&S++;if(S?A+=.04:A-=x?0:.2,A+=M>3?.03:M<3?-.06:0,C.c>=0){let p=Math.abs(C.c%l-_)+Math.abs((C.c/l|0)-y);A+=p<3?.06:p<4?.03:0}x||(A-=.05),T.push({n:0,w:0,kids:null,c:L,p:A,end:0})}d[L]=0}C.kids=T,T.length||(C.end=-E)}function h(C,E){let T=-1;for(let R=0;R<c*1.5;R++){if(E>=0&&m(d,E,2)===1)return C;if(T>=0){let M=f[T];for(let A=0;A<M.length;A++)if(d[M[A]]===-C&&m(d,M[A],2)===1)return C}let L=-1;if(E>=0){let M=f[E],A=-1;for(let _=0;_<M.length;_++)if(d[M[_]]===C){let y=m(d,M[_],3);if(y===1){L=u[0];break}y===2&&s()<.5&&(A=u[s()*2|0])}if(L>=0){if(d[L]=C,m(d,L,2)<2)return-C}else{if(A<0&&s()<.5){let _=m(d,E,3);_<4&&(A=u[s()*_|0])}A>=0&&!d[A]&&(d[A]=C,m(d,A,2)<2?d[A]=0:L=A)}}if(L<0){let M=0;for(;M<9;M++){let A=s()*c|0;if(!d[A]){if(d[A]=C,m(d,A,2)<2){d[A]=0;continue}L=A;break}}if(L<0)return R&1?C:-C}T=E,E=L,C=-C}return 0}function b(){d.set(e);let C=v,E=t,T=0,R=[v];for(;;){if(C.kids||g(C,E),C.end){T=C.end;break}let M=null,A=-1e9,_=Math.log(C.n+1);for(let y of C.kids){let x=y.n?y.w/y.n+r*Math.sqrt(_/y.n)+o*y.p/(1+y.n*.1):a+o*y.p+s()*.01;x>A&&(A=x,M=y)}if(R.push(M),d[M.c]=E,M.end){T=M.end;break}if(E=-E,!M.n){T=h(E,M.c);break}C=M}let L=t;for(let M=0;M<R.length;M++){let A=R[M];A.n++,M&&(A.w+=T===L?1:T?0:.5,L=-L)}I++}return{run(C){for(let E=0;E<C;E++)b()},get count(){return I},get kids(){return v.kids||[]},get size(){return v.n},get move(){let C=null;for(let E of v.kids||[])(!C||E.n>C.n)&&(C=E);return C}}}function wp(n){let e=n.preview?7:9,t=By(e),i=[150,600,2500,9e3,26e3],s=Rt(n.preview?5:Date.now()&65535),r=1,a=1,o=40,c=0,l=0,f,m,u,d,v,I=-1,g=new Float32Array(t.n),h=.5,b=0,C=0,E=0,T=!1,R=-1,L=0,M=[];function A(){f=new Int8Array(t.n),m=[],u=1,d=null,v=null,R=-1,h=.5,b=0,C=n.preview?.3:0,g.fill(0),M=[]}A();let _=p=>[c+p%e*o,l+(p/e|0)*o],y=(p,w)=>{let P=Math.round((p-c)/o),D=Math.round((w-l)/o);return P<0||D<0||P>=e||D>=e||Math.hypot(c+P*o-p,l+D*o-w)>o*.75?-1:D*e+P},x=()=>{M=[];let p=new Set;for(let w=0;w<t.n;w++)if(f[w]&&t.breath(f,w,2)===1){let P=t.at[0];p.has(P)||(p.add(P),M.push(P))}};function S(p,w){if(!t.legal(f,p,w))return!1;let P=t.takes(f,p,w);return f[p]=w,R=p,m.push({c:p,who:w,t:0,turn:s()*6}),u=-w,C=0,d=null,P?(v={who:w,t:0,hit:new Set(P)},M=[],n.preview||(w===1&&(E=Math.min(E+1,i.length-1)),n.tell?.(w===1?"You took the first stone. It looks further ahead next time. Tap to play again":"It took the first stone. Tap to play again",9e3))):(x(),m.length>t.n-6&&(v={who:0,t:0,hit:new Set},n.tell?.("Nobody can take anything. A draw. Tap to play again",9e3))),!0}return{size(p,w){r=p,a=w;let P=n.preview,D=a>r;o=(P?r*.8:D?Math.min(r-40,a-330):Math.min(a-(a<500?96:210),r*.7))/(e-1+1.3),c=r/2-o*(e-1)/2,l=(P?a/2:a/2+(D?22:a<500?4:18))-o*(e-1)/2},step(p){L+=p;for(let q of m)q.t+=p;let w=d?.move?.n||1,P=1-Math.exp(-10*p),D=new Float32Array(t.n);if(d)for(let q of d.kids)D[q.c]=q.n/w;for(let q=0;q<t.n;q++)g[q]+=(D[q]-g[q])*P;if(v){v.t+=p,n.preview&&v.t>3&&A();return}if(!n.preview&&u===1)return;C+=p,d||=zy(t,f,u,R,s);let F=n.preview?500:i[E],N=performance.now(),k=n.preview?1.4:9;for(;d.count<F*le(C/.8)&&performance.now()-N<k;)d.run(4);let B=d.move;b=d.count,B&&B.n&&u===-1&&(h=B.w/B.n),C>.95&&(d.count>=F||C>4)&&(B?S(B.c,u):v={who:0,t:0,hit:new Set})},draw(p){let w=o*(e-1),P=o*.65;p.save(),p.shadowColor="rgba(12,13,18,.20)",p.shadowBlur=o*.6*(n.preview?1:1.2),p.shadowOffsetX=o*.18,p.shadowOffsetY=o*.26,p.fillStyle="#fff",p.fillRect(c-P,l-P,w+P*2,w+P*2),p.restore(),p.strokeStyle="rgba(11,12,13,.42)",p.lineWidth=Math.max(.75,o*.018),p.beginPath();for(let N=0;N<e;N++)p.moveTo(c,l+N*o),p.lineTo(c+w,l+N*o),p.moveTo(c+N*o,l),p.lineTo(c+N*o,l+w);p.stroke(),p.fillStyle="rgba(11,12,13,.55)";let D=e===9?[2,6]:[2,4];for(let N of D)for(let k of D)p.beginPath(),p.arc(c+N*o,l+k*o,o*.055,0,7),p.fill();p.beginPath(),p.arc(c+w/2,l+w/2,o*.055,0,7),p.fill();for(let N=0;N<t.n;N++)if(g[N]>.03&&!f[N]){let[k,B]=_(N);p.fillStyle=`rgba(11,12,13,${.18+.4*g[N]})`,p.beginPath(),p.arc(k,B,o*.27*Math.sqrt(g[N]),0,7),p.fill()}for(let N of M){let[k,B]=_(N);p.strokeStyle=Lt,p.lineWidth=Math.max(1.2,o*.045),p.beginPath(),p.arc(k,B,o*.2,0,7),p.stroke()}let F=o*.475;for(let N of m){let[k,B]=_(N.c),V=Math.max(0,1-N.t/.16)**2*.9,G=Math.min(1,N.t/.07);if(v?.hit.has(N.c)&&v.t>.35){let Z=le((v.t-.35)/.9);V=Z*Z*1.6,G=1-Z*Z,B-=o*Z*Z*.9}p.globalAlpha=G,Dt(p,N.who===1?"slate":"shell",k,B,F*(1+V*.12),0+V*.5),N.c===R&&!v&&(p.fillStyle=N.who===1?"#f6f6f4":yt,p.beginPath(),p.arc(k,B,o*.075,0,7),p.fill()),p.globalAlpha=1}!n.preview&&!v&&u===1&&I>=0&&!f[I]&&t.legal(f,I,1)&&(p.globalAlpha=.45,Yt(p,"slate",..._(I),F),p.globalAlpha=1)},down(p,w){if(T=!v,v){v.t>.6&&(A(),n.tell?.("",0));return}I=y(p,w)},move(p,w){I=y(p,w)},out(){I=-1},up(){T&&!v&&u===1&&I>=0&&(S(I,1)?n.touch&&(I=-1):f[I]||n.tell?.("That stone would have no space around it",2500)),T=!1},key(p,w){if(!w)return;I<0&&(I=t.n>>1);let P=I%e,D=I/e|0;p==="ArrowLeft"&&P&&I--,p==="ArrowRight"&&P<e-1&&I++,p==="ArrowUp"&&D&&(I-=e),p==="ArrowDown"&&D<e-1&&(I+=e),(p==="Enter"||p===" ")&&(v?A():u===1&&S(I,1))},read:()=>[`${Math.round(h*100)}%`,b?`chance it wins, after trying ${b.toLocaleString("en-US")} games`:"chance it wins"],restart:A,peek:()=>({stones:m.length,turn:u,over:v?.who,looked:b,level:E,X:c,Y:l,u:o})}}var Bt=100,Yr=40,qt=4.6,Sn=6.6,fi=15,vu=260;function Hy(n,e=Math.random){let t={x:Bt/2,y:n/2,vx:0,vy:0},i=[{x:Bt/2,y:n-16,vx:0,vy:0,tx:Bt/2,ty:n-16,max:420},{x:Bt/2,y:16,vx:0,vy:0,tx:Bt/2,ty:16,max:150}],s=0,r=0,a=0,o=0,c=u=>{t.x=Bt/2+(e()-.5)*20,t.y=n/2+u*n*.12,t.vx=t.vy=0,s=0,r=a=0};function l(u){if(Math.abs(t.vy)<4||(u-t.y)/t.vy<0)return null;let d=(u-t.y)/t.vy,v=qt,I=Bt-qt,g=[[t.x,t.y]],h=t.x,b=t.y,C=t.vx,E=d;for(let T=0;T<7&&E>0;T++){let R=C>0?(I-h)/C:C<0?(v-h)/C:1e9,L=Math.min(R,E);h+=C*L,b+=t.vy*L,E-=L,g.push([h,b]),L===R&&(C=-C)}return{x:h,y:b,t:d,pts:g}}function f(u){let d=Math.max(1,Math.ceil(u*600)),v=u/d;for(let g=0;g<d&&!s;g++){i.forEach((R,L)=>{let M=L?Sn:n/2+Sn,A=L?n/2-Sn:n-Sn,_=le(R.tx,Sn,Bt-Sn)-R.x,y=le(R.ty,M,A)-R.y,x=Math.hypot(_,y),S=Math.min(R.max,x*42),p=x?S/x:0;R.vx=_*p,R.vy=y*p,R.x+=R.vx*v,R.y+=R.vy*v});let h=Math.exp(-.22*v);t.vx*=h,t.vy*=h,t.x+=t.vx*v,t.y+=t.vy*v;for(let R of i){let L=t.x-R.x,M=t.y-R.y,A=Math.hypot(L,M)||1e-6,_=qt+Sn;if(A<_){let y=L/A,x=M/A,S=(t.vx-R.vx)*y+(t.vy-R.vy)*x;t.x=R.x+y*_,t.y=R.y+x*_,S<0&&(t.vx-=1.86*S*y,t.vy-=1.86*S*x,o++)}}let b=Math.abs(t.x-Bt/2)<Yr/2-qt*.55;t.x<qt&&(t.x=qt,t.vx=Math.abs(t.vx)*.94),t.x>Bt-qt&&(t.x=Bt-qt,t.vx=-Math.abs(t.vx)*.94),b||(t.y<qt&&t.y>-qt&&(t.y=qt,t.vy=Math.abs(t.vy)*.94),t.y>n-qt&&t.y<n+qt&&(t.y=n-qt,t.vy=-Math.abs(t.vy)*.94));let C=t.x<fi?fi:t.x>Bt-fi?Bt-fi:0,E=t.y<fi?fi:t.y>n-fi?n-fi:0;if(C&&E&&!b){let R=t.x-C,L=t.y-E,M=Math.hypot(R,L)||1e-6,A=fi-qt;if(M>A){let _=R/M,y=L/M,x=t.vx*_+t.vy*y;t.x=C+_*A,t.y=E+y*A,x>0&&(t.vx-=1.94*x*_,t.vy-=1.94*x*y)}}for(let R of i){let L=Math.hypot(t.x-R.x,t.y-R.y),M=qt+Sn;L<M-.05&&(R.x-=(t.x-R.x)/(L||1)*(M-L),R.y-=(t.y-R.y)/(L||1)*(M-L))}let T=Math.hypot(t.vx,t.vy);T>vu&&(t.vx*=vu/T,t.vy*=vu/T),t.y<-qt*1.6&&(s=1),t.y>n+qt*1.6&&(s=-1)}r=Math.hypot(t.vx,t.vy)<5?r+u:0,a=Math.min(t.x,Bt-t.x)<fi&&Math.min(t.y,n-t.y)<fi?a+u:0}function m(u,d,v,I){let g=i[u],h=u?1:-1,b=u?15:n-15,C=u?t.y<n/2:t.y>n/2,E=t.vy*h<-4,T=Math.hypot(t.vx,t.vy);g.max=nt(52,175,d),I.wait=(I.wait||0)-v;let R=E?l(b+h*2):null;if(I.wait<=0){I.wait=nt(.34,.09,d);let L=(e()+e()-1)*nt(21,10,d)*le(T/100,.35,2.1);I.see=R&&R.t<1.6?le((d<.3&&R.pts.length>2?t.x:R.x)+L,16,Bt-16):null}if(I.path=R&&R.t<2.2?R.pts:null,C&&(T<nt(70,130,d)||!E&&T<60)&&(t.y-g.y)*h>-1){let L=I.aim??=(e()<.5?-1:1)*Yr*(.12+e()*.2),M=I.bank??=e()<.45?e()<.5?-1:1:0,A=M?M>0?2*(Bt-qt)-Bt/2:2*qt-Bt/2:Bt/2+L,_=u?n:0,y=A-t.x,x=_-t.y,S=Math.hypot(y,x),p=.05,w=t.x+t.vx*p,P=t.y+t.vy*p,D=w-y/S*(qt+Sn+3),F=P-x/S*(qt+Sn+3);Math.hypot(g.x-D,g.y-F)<5||I.go>0?(g.max=nt(130,235,d),I.go=(I.go>0?I.go:.22)-v,g.tx=w+y/S*8,g.ty=P+x/S*8):(g.tx=D,g.ty=F)}else I.aim=I.bank=void 0,I.go=0,C&&(t.y-g.y)*h<0?(g.tx=t.x+(t.x>Bt/2?-13:13),g.ty=b-h*9):E&&I.see!=null?(g.tx=I.see,g.ty=b):(g.tx=Bt/2+(t.x-Bt/2)*.35,g.ty=b+h*4)}return{H:n,p:t,m:i,meet:l,step:f,play:m,serve:c,get goal(){return s},get still(){return a>2.5?9:r},get hits(){return o}}}function bp(n){let e=1,t=1,i=4,s=0,r=0,a=null,o=[0,0],c=0,l=0,f=0,m=[],u=!1,d=0,v=[],I=0,g=Rt(n.preview?11:Date.now()&65535),h=[{},{}],b={},C=5,E=()=>{o=[0,0],c=0,l=.7,m=[],a.serve(n.preview?-1:1),n.preview&&(a.p.vx=60,a.p.vy=-90)};return{size(T,R,L){let M=a?.H;e=T,t=R;let A=n.preview,_=A?t*.05:t>e?148:t<500?14:132,y=A?t*.05:t<500?14:t>e?60:56,x=!A&&e>t*1.1;this.lay=x;let S=x?e-(t<500?n.edge*2+234:300):t-_-y,p=x?t-_-y:e-(A?e*.18:36),w=le(S/p*100,128,178);i=Math.min(p/100,S/w),w=Math.round(w),x?(s=e/2-i*w/2+(t<500?17:0),r=_+(t-_-y-i*100)/2):(s=(e-i*100)/2,r=_+(t-_-y-i*w)/2),(!a||Math.abs(M-w)>1)&&(a=Hy(w,g),E())},to(T,R){return this.lay?[s+(a.H-R)*i,r+T*i]:[s+T*i,r+R*i]},from(T,R){return this.lay?[(R-r)/i,a.H-(T-s)/i]:[(T-s)/i,(R-r)/i]},step(T){if(d=Math.max(0,d-T*2.2),c){c+=T,n.preview&&c>2&&E();return}let R=n.preview?.72:le(.18+f*.16+(o[0]-o[1])*.05,.08,1);if(l>0&&(l-=T,l<=0&&a.goal&&(a.serve(a.goal),m=[])),a.play(1,R,T,h[1]),n.preview)a.play(0,.66,T,h[0]);else{let M=a.m[0],A=95*T;if(b.ArrowLeft||b.ArrowRight||b.ArrowUp||b.ArrowDown){let _=(b.ArrowRight?1:0)-(b.ArrowLeft?1:0),y=(b.ArrowDown?1:0)-(b.ArrowUp?1:0);this.lay&&([_,y]=[y,-_]),M.tx=le(M.x+_*A*2.4,Sn,Bt-Sn),M.ty=le(M.y+y*A*2.4,a.H/2+Sn,a.H-Sn)}}if(a.goal&&l<=0&&(o[a.goal>0?0:1]++,l=.9,d=1,o[0]===C||o[1]===C)){c=.001;let M=o[0]===C;M&&f++,n.preview||n.tell?.(M?"You win. It gets quicker next time. Tap to play again":"The computer wins. Tap to play again",9e3);return}a.step(T),a.still>(n.preview?.8:3.5)&&(a.serve(a.p.y>a.H/2?1:-1),n.preview&&(a.p.vy=100,a.p.vx=50),m=[]),m.push([a.p.x,a.p.y]),m.length>16&&m.shift();let L=h[1].path;L?(v=L,I=1):I=Math.max(0,I-T*5)},draw(T){let R=this.lay,L=(R?a.H:100)*i,M=(R?100:a.H)*i,A=i*fi;T.save(),T.shadowColor="rgba(12,13,18,.20)",T.shadowBlur=i*9,T.shadowOffsetX=i*2.4,T.shadowOffsetY=i*3.4,T.fillStyle="#fff",T.beginPath(),T.roundRect?T.roundRect(s,r,L,M,A):T.rect(s,r,L,M),T.fill(),T.restore();let _=(x,S,p,w,P)=>{let[D,F]=this.to(x,S),N=R?Math.PI/2:0;T.beginPath(),T.arc(D,F,p*i,w+N,P+N),T.stroke()},y=(x,S,p,w)=>{T.beginPath(),T.moveTo(...this.to(x,S)),T.lineTo(...this.to(p,w)),T.stroke()};T.strokeStyle="rgba(11,12,13,.16)",T.lineWidth=Math.max(1,i*.4),y(0,a.H/2,Bt,a.H/2),_(Bt/2,a.H/2,13,0,7),_(Bt/2,0,Yr/2,0,Math.PI),_(Bt/2,a.H,Yr/2,Math.PI,Math.PI*2),T.lineCap="butt",T.lineWidth=Math.max(2,i*1.5);for(let[x,S]of[[0,0],[a.H,1]]){T.strokeStyle=d>0&&a.goal===(S?-1:1)?Lt:yt;let p=x?-.6:.6;y(Bt/2-Yr/2,x+p,Bt/2+Yr/2,x+p)}if(I>0&&!a.goal&&v.length>1){T.globalAlpha=I*.75,T.strokeStyle=Lt,T.lineWidth=Math.max(1,i*.36),T.lineJoin="round",T.beginPath(),v.forEach((S,p)=>p?T.lineTo(...this.to(...S)):T.moveTo(...this.to(...h[1].path?[a.p.x,a.p.y]:S))),T.stroke();let x=v[v.length-1];T.beginPath(),T.arc(...this.to(...x),i*1.3,0,7),T.stroke(),T.globalAlpha=1}for(let x=0;x<m.length-1;x+=2){let S=x/m.length;T.fillStyle=`rgba(11,12,13,${S*S*.13})`,T.beginPath(),T.arc(...this.to(...m[x]),qt*i*nt(.5,.95,S),0,7),T.fill()}a.p.y>-qt*1.5&&a.p.y<a.H+qt*1.5&&Dt(T,"disc",...this.to(a.p.x,a.p.y),qt*i,0),a.m.forEach((x,S)=>{let[p,w]=this.to(x.x,x.y);Dt(T,S?"chalk":"plate",p,w,Sn*i,.05),Dt(T,S?"pearl":"steel",p,w,Sn*i*.44,.1)})},down(T,R){if(c){c>.7&&(E(),n.tell?.("",0));return}u=!0,this.move(T,R)},move(T,R){if(n.touch&&!u)return;let[L,M]=this.from(T,R-(n.touch?34:0));a.m[0].tx=L,a.m[0].ty=M},up(){u=!1},key(T,R){b[T]=R,R&&c>.7&&(T==="Enter"||T===" ")&&E()},read:()=>[`${o[0]}\u2013${o[1]}`,"you and the computer, first to 5"],restart(){E()},peek:()=>({score:[...o],puck:[Math.round(a.p.x),Math.round(a.p.y)],me:[Math.round(a.m[0].x),Math.round(a.m[0].y)],level:f,hits:a.hits,done:c})}}function Vy(n){let e=n.length,t=n.map(c=>n.map(l=>Math.hypot(c[0]-l[0],c[1]-l[1]))),i=c=>{let l=0;for(let f=0;f<c.length;f++)l+=t[c[f]][c[(f+1)%c.length]];return l};function s(c){let l=-1e-7,f=null;for(let u=0;u<e-1;u++)for(let d=u+2;d<e;d++){if(!u&&d===e-1)continue;let v=c[u],I=c[u+1],g=c[d],h=c[(d+1)%e],b=t[v][g]+t[I][h]-t[v][I]-t[g][h];b<l&&(l=b,f=[u,d])}let m=null;for(let u=1;u<4&&u<e-2;u++)for(let d=0;d<e;d++){let v=c[(d+e-1)%e],I=c[d],g=c[(d+u-1)%e],h=c[(d+u)%e],b=t[v][I]+t[g][h]-t[v][h];for(let C=0;C<e-u-1;C++){let E=c[(d+u+C)%e],T=c[(d+u+C+1)%e],R=Math.min(t[E][I]+t[g][T],t[E][g]+t[I][T])-t[E][T]-b;R<l&&(l=R,m=[d,u,C,t[E][I]+t[g][T]>t[E][g]+t[I][T]])}}if(m){let[u,d,v,I]=m,g=Array.from({length:d},(b,C)=>c[(u+C)%e]),h=Array.from({length:e-d},(b,C)=>c[(u+d+C)%e]);return I&&g.reverse(),h.splice(v+1,0,...g),h}if(f){let u=c.slice(),[d,v]=f;for(let I=d+1,g=v;I<g;I++,g--)[u[I],u[g]]=[u[g],u[I]];return u}return null}let r=c=>{for(let l;l=s(c);)c=l;return c};function a(c,l=Math.random){let f=null,m=1e9;for(let u=0;u<c;u++){let d=f&&u>6?o(f,l):Sp(e,l);d=r(d);let v=i(d);v<m-1e-9&&(m=v,f=d)}return f}let o=(c,l)=>{let f=Array.from({length:3},()=>1+(l()*(e-1)|0)).sort((m,u)=>m-u);return[...c.slice(0,f[0]),...c.slice(f[1],f[2]),...c.slice(f[0],f[1]),...c.slice(f[2])]};return{long:i,better:s,best:a,settle:r}}var Sp=(n,e)=>{let t=Array.from({length:n},(i,s)=>s);for(let i=n-1;i>0;i--){let s=e()*(i+1)|0;[t[i],t[s]]=[t[s],t[i]]}return t};function Gy(n,e,t,i){let s=[],r=Math.sqrt(e*t/n)*.78;for(let a=0;s.length<n;a++){a>400&&(a=0,r*=.94);let o=[i()*e,i()*t];s.every(c=>Math.hypot(o[0]-c[0],o[1]-c[1])>r)&&s.push(o)}return s}function Ep(n){let e=[7,9,11,13,16,20],t=1,i=1,s=[0,0,1,1],r=[],a=null,o=[],c=[0,0],l=0,f=null,m=0,u=n.preview?4:Date.now()&65535,d=!1,v=0,I=9,g=null,h=[],b=0,C=0,E=Rt(u+1),T=y=>[s[0]+r[y][0]*s[2],s[1]+r[y][1]*s[3]];function R(){let y=n.preview?18:e[m],x=s[2]/s[3];r=Gy(y,x,1,E).map(([S,p])=>[S/x,p]),a=Vy(r.map(([S,p])=>[S*x,p])),o=[],l=0,f=null,v=0,b=0,h=[],n.preview?g=Sp(y,E):f=a.best(26,E)}let L=(y,x)=>{let S=-1,p=Math.max(26,I*2.4);for(let w=0;w<r.length;w++){let[P,D]=T(w),F=Math.hypot(P-y,D-x);F<p&&(p=F,S=w)}return S};function M(y,x){if(l||y<0)return;let S=o.indexOf(y);S<0?(o.push(y),o.length===r.length&&A()):!x&&S===o.length-1?o.pop():x||(o.length=S+1)}function A(){l=.001;let y=a.long(o),x=a.long(f);C=Math.max(0,(y/x-1)*100);let S=C<.05;S&&(m=Math.min(m+1,e.length-1)),n.tell?.(S?"You found the shortest one. Tap for more pins":`The black loop is ${C<1?C.toFixed(1):Math.round(C)}% shorter. Tap for new pins`.replace(/(\d+(\.\d+)?)% shorter/,()=>{let p=(1-x/y)*100;return`${p<1?p.toFixed(1):Math.round(p)}% shorter`}),12e3)}function _(y,x,S,p,w=!0){let P=(D,F)=>{y.beginPath(),x.forEach(([N,k],B)=>B?y.lineTo(N+D,k+F):y.moveTo(N+D,k+F))};if(y.lineCap=y.lineJoin="round",w)for(let[D,F]of[[2.6,.05],[1.5,.07]])P(p*1.1,p*1.7),y.strokeStyle=`rgba(12,13,18,${F})`,y.lineWidth=p*D,y.stroke();P(0,0),y.strokeStyle=S,y.lineWidth=p,y.stroke()}return{size(y,x){t=y,i=x;let S=n.preview,p=s[2]/s[3],w=S?t*.13:i>t?34:Math.max(60,t*.12),P=S?i*.13:i>t?156:i<500?84:128,D=S?i*.13:i<500?52:84;s=[w,P,t-w*2,i-P-D],I=S?t*.024:le(Math.min(t,i)*.019,10,16),(!r.length||Math.abs(s[2]/s[3]/p-1)>.05)&&R()},step(y){if(l&&(l+=y),!n.preview)return;for(let N of h)N.t+=y/.32;if(h.length&&h[0].t<1||(h=[],v-=y,v>0))return;let x=a.better(g);if(!x){if(f){R();return}f=g,v=3.2;return}let S=(N,k)=>N<k?`${N},${k}`:`${k},${N}`,p=N=>new Set(N.map((k,B)=>S(k,N[(B+1)%N.length]))),w=p(g),P=p(x),D=[...w].filter(N=>!P.has(N)).map(N=>N.split(",").map(Number)),F=[...P].filter(N=>!w.has(N)).map(N=>N.split(",").map(Number));for(let[N,k]of F){let B=D.findIndex(Z=>Z.includes(N)||Z.includes(k));B<0&&(B=0);let q=D.splice(B,1)[0]||[N,k],V=q.includes(N)?N:k,G=V===N?k:N;h.push({keep:V,from:q[0]===V?q[1]:q[0],to:G,t:0,id:S(N,k)})}g=x,v=.1,b++},draw(y){let x=n.preview?Math.max(1.5,t*.008):3;if(n.preview){let S=new Set(h.map(w=>w.id)),p=f?Lt:yt;g.forEach((w,P)=>{let D=g[(P+1)%g.length];S.has(w<D?`${w},${D}`:`${D},${w}`)||_(y,[T(w),T(D)],p,x)});for(let w of h){let P=le(w.t),D=P*P*(3-2*P),F=T(w.from),N=T(w.to);_(y,[T(w.keep),[nt(F[0],N[0],D),nt(F[1],N[1],D)]],p,x)}}else{let S=l?[...o,o[0]]:o,p=S.map(T);if(l>.35&&C>=.05){let w=le((l-.35)/1.3),P=[...f,f[0]].map(T),D=w*(P.length-1),F=P.slice(0,Math.floor(D)+1);if(D%1){let N=P[Math.floor(D)],k=P[Math.floor(D)+1];F.push([nt(N[0],k[0],D%1),nt(N[1],k[1],D%1)])}p.length>1&&_(y,p,"rgba(11,12,13,.30)",x,!1),_(y,F,Lt,x*1.15)}else p.length&&!l&&p.push(c),p.length>1&&_(y,p,l&&C<.05?Lt:yt,x)}r.forEach((S,p)=>{let[w,P]=T(p),D=!n.preview&&!l&&p===o[0]&&o.length>1;Dt(y,D?"steel":"black",w,P,I*(n.preview||o.includes(p)||l?1:1.12))})},down(y,x){if(c=[y,x],l){l>.8&&(R(),n.tell?.("",0));return}d=!0,M(L(y,x))},move(y,x){c=[y,x],d&&M(L(y,x),!0)},up(){d=!1,n.touch&&o.length&&!l&&(c=T(o[o.length-1]))},key(y,x){if(!x||l){x&&l>.8&&(y==="Enter"||y===" ")&&R();return}if(y==="ArrowLeft"&&o.length)o.pop(),c=o.length?T(o[o.length-1]):c;else if(y==="ArrowRight"||y==="ArrowUp"||y==="ArrowDown"||y==="Enter"||y===" "){let S=o.length?r[o[o.length-1]]:[0,0],p=-1,w=9;r.forEach((P,D)=>{let F=Math.hypot(P[0]-S[0],P[1]-S[1]);!o.includes(D)&&F<w&&(w=F,p=D)}),M(p),p>=0&&(c=T(p))}},read:()=>l?[C<.05?"Best":`+${C<1?C.toFixed(1):Math.round(C)}%`,C<.05?"nothing shorter found":"longer than it has to be"]:[`${o.length}/${r.length}`,"pins joined"],redo:"New pins",restart(){R(),n.tell?.("",0)},peek:()=>({n:r.length,done:o.length,closed:l,extra:C,level:m,tries:b,xy:r.map((y,x)=>T(x).map(Math.round)),top:f})}}var yu=5.6,Zr=3.4,Tp=3.4;function mc(n,e=14){let[t,i,s]=n.lamp,r=Math.cos(s),a=Math.sin(s),o=-1,c=!1,l=[[t,i]],f=[];for(let m=0;m<e;m++){let u=1e9,d=null;r>1e-9&&(u=(n.W-t)/r),r<-1e-9&&(u=Math.min(u,-t/r)),a>1e-9&&(u=Math.min(u,(n.H-i)/a)),a<-1e-9&&(u=Math.min(u,-i/a)),n.m.forEach((C,E)=>{if(E===o)return;let T=Math.cos(C[2]),R=Math.sin(C[2]),L=r*R-a*T;if(Math.abs(L)<1e-6)return;let M=((C[0]-t)*R-(C[1]-i)*T)/L,A=((C[0]-t)*a-(C[1]-i)*r)/L;M>1e-4&&M<u&&Math.abs(A)<yu&&(u=M,d=["m",E])});let v=(C,E,T,R)=>{let L=C-t,M=E-i,A=L*r+M*a,_=L*L+M*M-T*T,y=A*A-_;if(y<0)return;let x=A-Math.sqrt(y);x>1e-4&&x<u&&(u=x,d=R)};for(let C of n.balls)v(C[0],C[1],Zr,["b"]);if(v(...n.goal,Tp,["g"]),t+=r*u,i+=a*u,l.push([t,i]),!d||d[0]==="b")break;if(d[0]==="g"){c=!0;break}let I=n.m[d[1]],g=Math.cos(I[2]),h=Math.sin(I[2]),b=2*(r*g+a*h);r=b*g-r,a=b*h-a,o=d[1],f.push(o)}return{pts:l,lit:c,hits:f,dir:[r,a]}}var Wy=(n,e,t)=>{let i=Math.atan2(e[1]-n[1],e[0]-n[0]),s=Math.atan2(t[1]-e[1],t[0]-e[0]);return(i+s)/2},pc=(n,e,t)=>{let i=t[0]-e[0],s=t[1]-e[1],r=le(((n[0]-e[0])*i+(n[1]-e[1])*s)/(i*i+s*s));return Math.hypot(n[0]-e[0]-i*r,n[1]-e[1]-s*r)};function qy(n,e,t,i){for(let s=0;s<4e3;s++){let r=e>n,a=r?[nt(.2,.8,i())*n,0,Math.PI/2]:[0,nt(.2,.8,i())*e,0],o=[[a[0],a[1]]],c=!0;for(let I=0;I<=t&&c;I++){c=!1;for(let g=0;g<40;g++){let h;if(I)h=[nt(9,n-9,i()),nt(9,e-9,i())];else{let E=nt(.3,.85,i());h=r?[a[0],E*e]:[E*n,a[1]]}let b=o[o.length-1];if(!(Math.hypot(h[0]-b[0],h[1]-b[1])<34)){if(I){let E=o[o.length-2],T=Math.atan2(b[1]-E[1],b[0]-E[0]),R=Math.atan2(h[1]-b[1],h[0]-b[0]),L=Math.abs(Math.atan2(Math.sin(R-T),Math.cos(R-T)));if(L<.75||L>2.5)continue}if(!(o.some((E,T)=>T&&T<o.length-1&&pc(E,b,h)<13)||o.slice(0,-1).some((E,T)=>pc(h,E,o[T+1])<13))){o.push(h),c=!0;break}}}}if(!c)continue;let l=o[t+1],f=o.slice(1,-1).map((I,g)=>[I[0],I[1],Wy(o[g],I,o[g+2])]),m=[],u=o.slice(1).map((I,g)=>[o[g],I]),d=I=>u.every(([g,h])=>pc(I,g,h)>Zr+3.2)&&f.every(g=>Math.hypot(g[0]-I[0],g[1]-I[1])>yu+Zr+2.5)&&m.every(g=>Math.hypot(g[0]-I[0],g[1]-I[1])>Zr*2+2)&&Math.hypot(l[0]-I[0],l[1]-I[1])>13&&I[0]>6&&I[1]>6&&I[0]<n-6&&I[1]<e-6;for(let I=0;I<f.length-1&&c;I++)for(let g=I+2;g<=f.length;g++){let h=f[I],b=g===f.length?l:f[g];if(m.some(E=>pc(E,h,b)<Zr*.6))continue;let C=!1;for(let E=0;E<30&&!C;E++){let T=nt(.25,.75,i()),R=[nt(h[0],b[0],T),nt(h[1],b[1],T)];d(R)&&(m.push(R),C=!0)}!C&&g===f.length&&(c=!1)}if(!c)continue;for(let I=0;I<60&&m.length<t+2;I++){let g=[nt(7,n-7,i()),nt(7,e-7,i())];d(g)&&m.push(g)}let v={W:n,H:e,lamp:a,m:f,balls:m,goal:l,answer:f.map(I=>I[2])};if(mc(v).lit){for(let I=0;I<40;I++)if(v.m.forEach((g,h)=>{g[2]=v.answer[h]+(i()<.5?-1:1)*nt(.35,1.2,i())}),!mc(v).lit)return v}}return null}function Ap(n){let e=[1,2,3,3,4,4,5],t=1,i=1,s=4,r=0,a=0,o=null,c=0,l=-1,f=0,m=0,u=0,d=0,v=0,I=0,g=null,h=null,b=Rt(n.preview?8:Date.now()&65535);function C(){o=null;for(let A=n.preview?3:e[Math.min(c,e.length-1)];!o;A=Math.max(1,A-1))o=qy(E.W,E.H,A,b);u=0,m=0,l=-1,d=0,I=0,g=o.m.map(A=>A[2]),h=mc(o)}let E={W:100,H:100},T=(A,_)=>[r+A*s,a+_*s],R=(A,_)=>{let y=-1,x=15;return o.m.forEach((S,p)=>{let w=Math.hypot(S[0]-(A-r)/s,S[1]-(_-a)/s);w<x&&(x=w,y=p)}),y},L=A=>{let _=o.m[A],y=o.answer[A],x=Math.atan2(Math.sin(_[2]-y),Math.cos(_[2]-y));Math.abs(x)<.022?_[2]=y:Math.abs(Math.abs(x)-Math.PI)<.022&&(_[2]=y+Math.PI)};return{size(A,_){t=A,i=_;let y=n.preview,x=y?0:i>t?14:Math.max(24,t*.05),S=y?0:i>t?148:i<500?14:132,p=y?0:i<500?14:56,w=!y&&i<500?Math.max(x,n.edge+117):x,P=t-w*2,D=i-S-p,F=Math.min(P,D)/100,N=Math.round(Math.min(P/F,190)),k=Math.round(Math.min(D/F,190)),B=o&&Math.abs(N-E.W)<3&&Math.abs(k-E.H)<3;s=Math.min(P/N,D/k),r=(t-N*s)/2+(!y&&i<500?17:0),a=S+(D-k*s)/2,B||(E.W=N,E.H=k,C())},step(A){if(v+=A,n.preview&&!u){I+=A;let _=Math.floor(I/1.7),y=le((I-_*1.7)/1.25);if(_<o.m.length){let x=y*y*(3-2*y),S=Math.atan2(Math.sin(o.answer[_]-g[_]),Math.cos(o.answer[_]-g[_]));o.m[_][2]=g[_]+S*x+Math.sin(y*Math.PI)*.12*(1-y)}}h=mc(o),m+=((h.lit?1:0)-m)*(1-Math.exp(-A*(h.lit?7:10))),h.lit&&l<0&&!u&&(u=.001,n.preview||(c++,n.tell?.(c<e.length?"There it is. Tap for the next one":"There it is. Tap for another",9e3))),u&&(u+=A,n.preview&&u>3.2&&C())},draw(A){let{m:_,balls:y,goal:x}=o;A.fillStyle="#1b1d20",n.preview?A.fillRect(0,0,t,i):A.fillRect(r,a,o.W*s,o.H*s),A.save(),n.preview||(A.beginPath(),A.rect(r,a,o.W*s,o.H*s),A.clip());let[S,p]=T(...x),w=Tp*s;if(m>.01){let V=w*14;A.globalAlpha=m,ep(A,S,p,V),A.globalAlpha=1}A.lineJoin="miter",A.lineCap="butt";for(let[V,G]of[[10,.01],[8,.014],[6.2,.02],[4.6,.028],[3.2,.04],[2.1,.065],[1.3,.12]])A.strokeStyle=`rgba(255,255,255,${G})`,A.lineWidth=s*V,A.lineJoin="round",A.beginPath(),h.pts.forEach((Z,X)=>X?A.lineTo(...T(...Z)):A.moveTo(...T(...Z))),A.stroke();let P=Zr*s;for(let V of y)Dt(A,"stone",...T(...V),P);Dt(A,"pearl",S,p,w),m>.01&&(A.globalAlpha=m,Yt(A,"lamp",S,p,w),A.globalAlpha=1);for(let V=0;V<_.length;V++)M(A,_[V],V===l||!n.preview&&!n.touch&&V===d&&l<0);A.strokeStyle="#fff",A.lineWidth=Math.max(1.4,s*.62),A.lineCap="round",A.beginPath(),h.pts.forEach((V,G)=>G?A.lineTo(...T(...V)):A.moveTo(...T(...V))),A.stroke();let D=h.pts[h.pts.length-1];if(!h.lit){let[V,G]=T(...D),Z=A.createRadialGradient(V,G,0,V,G,s*4);Z.addColorStop(0,"rgba(255,255,255,.5)"),Z.addColorStop(1,"rgba(255,255,255,0)"),A.fillStyle=Z,A.fillRect(V-s*4,G-s*4,s*8,s*8)}for(let V=0;V<_.length;V++)Yt(A,"steel",...T(_[V][0],_[V][1]),s*1.15);A.fillStyle="#e4e5e6";let[F,N,k]=o.lamp,[B,q]=T(F,N);A.save(),A.translate(B,q),A.rotate(k),A.fillRect(-s,-s*2.6,s*3.4,s*5.2),A.restore(),A.restore()},down(A,_){if(u){u>.5&&(C(),n.tell?.("",0));return}if(l=R(A,_),l>=0){d=l;let y=o.m[l];f=[Math.atan2(_-a-y[1]*s,A-r-y[0]*s),y[2]],this.last=[A,_]}},move(A,_){if(l<0){let N=R(A,_);N>=0&&(d=N);return}let y=o.m[l],x=r+y[0]*s,S=a+y[1]*s,p=A-x,w=_-S;if(Math.hypot(p,w)<7){f=[Math.atan2(w,p),y[2]];return}let D=Math.atan2(w,p),F=Math.atan2(Math.sin(D-f[0]),Math.cos(D-f[0]));y[2]=f[1]+F,L(l)},up(){l=-1},key(A,_){if(_){if(u){(A==="Enter"||A===" ")&&C();return}A==="Enter"||A===" "||A==="ArrowUp"||A==="ArrowDown"?d=(d+(A==="ArrowUp"?o.m.length-1:1))%o.m.length:(o.m[d][2]+=A==="ArrowLeft"?-.012:.012,L(d))}},dark:!0,read:()=>[`${c+(u?0:1)}`,u?"lit":`room. ${o.m.length} ${o.m.length===1?"mirror":"mirrors"} to turn`],redo:"New room",restart(){C(),n.tell?.("",0)},peek:()=>({level:c,lit:h.lit,won:u,m:o.m.map(A=>[...T(A[0],A[1]).map(Math.round),+A[2].toFixed(3)]),answer:o.answer,s})};function M(A,[_,y,x],S){let[p,w]=T(_,y),P=yu*s,D=Math.max(2,s*1.05);A.save(),A.translate(p,w),S&&(A.strokeStyle="rgba(255,255,255,.4)",A.lineWidth=1,A.beginPath(),A.arc(0,0,P*1.35,0,7),A.stroke()),A.save(),A.translate(s*.9,s*1.5),A.rotate(x),A.lineCap="round";for(let[k,B]of[[3.2,.05],[2,.09],[1.1,.12]])A.strokeStyle=`rgba(12,13,18,${B})`,A.lineWidth=D*k,A.beginPath(),A.moveTo(-P,0),A.lineTo(P,0),A.stroke();A.restore(),A.rotate(x);let F=Math.cos(x)>=0?1:-1,N=A.createLinearGradient(0,-D/2*F,0,D/2*F);for(let[k,B]of[[0,"#f4f5f6"],[.35,"#c9cbce"],[.55,"#8d9094"],[.8,"#54575b"],[1,"#9a9da0"]])N.addColorStop(k,B);A.fillStyle=N,A.fillRect(-P,-D/2,P*2,D),A.fillStyle="#e4e5e6",A.fillRect(-P-D*.35,-D*.7,D*.7,D*1.4),A.fillRect(P-D*.35,-D*.7,D*.7,D*1.4),A.restore()}}var Ga=" abcdefghijklmnopqrstuvwxyz.,\u2019",rn=Ga.length,$n=14,Qi=10,Un=144,As=$n*Qi,Va=rn*Qi+As*Un+Un+Un*rn+rn,Xy=oi.flatMap(n=>n.text).join(" ").toLowerCase().replace(/[“”"()$%]/g,"").replace(/[?!:;]/g,".").replace(/[^a-z.,’ ]+/g," ").replace(/ +/g," ").replace(/ ([.,])/g,"$1"),Jr=Uint8Array.from(Xy,n=>Ga.indexOf(n));function $y(n){let e=Rt(n),t=new Float32Array(Va),i=new Float32Array(Va),s=new Float32Array(Va),r=new Float32Array(Va),a=new Float32Array(As),o=new Float32Array(Un),c=new Float32Array(Un),l=new Float32Array(As),f=new Float32Array(rn),m=rn*Qi,u=m+As*Un,d=u+Un,v=d+Un*rn,I=0,g=0,h=new Uint8Array($n);for(let E=0;E<m;E++)t[E]=yn(e)*.5;for(let E=m;E<u;E++)t[E]=yn(e)*.14;for(let E=d;E<v;E++)t[E]=yn(e)*.05;function b(E,T,R=1){for(let A=0;A<$n;A++){let _=E[T+A]*Qi;for(let y=0;y<Qi;y++)a[A*Qi+y]=t[_+y]}for(let A=0;A<Un;A++){let _=t[u+A],y=m+A*As;for(let x=0;x<As;x++)_+=t[y+x]*a[x];o[A]=Math.tanh(_)}let L=-1e9;for(let A=0;A<rn;A++){let _=t[v+A],y=d+A*Un;for(let x=0;x<Un;x++)_+=t[y+x]*o[x];f[A]=_/R,f[A]>L&&(L=f[A])}let M=0;for(let A=0;A<rn;A++)M+=f[A]=Math.exp(f[A]-L);for(let A=0;A<rn;A++)f[A]/=M;return f}function C(E=32){r.fill(0);for(let M=0;M<E;M++){let A=e()*(Jr.length-$n-1)|0,_=Jr[A+$n];for(let x=0;x<$n;x++)h[x]=e()<.01?e()*rn|0:Jr[A+x];b(h,0);let y=0;for(let x=1;x<rn;x++)f[x]>f[y]&&(y=x);g+=((y===_?1:0)-g)*.0012,c.fill(0);for(let x=0;x<rn;x++){let S=(f[x]-(x===_?1:0))/E,p=d+x*Un;r[v+x]+=S;for(let w=0;w<Un;w++)r[p+w]+=S*o[w],c[w]+=S*t[p+w]}l.fill(0);for(let x=0;x<Un;x++){let S=c[x]*(1-o[x]*o[x]),p=m+x*As;r[u+x]+=S;for(let w=0;w<As;w++)r[p+w]+=S*a[w],l[w]+=S*t[p+w]}for(let x=0;x<$n;x++){let S=h[x]*Qi;for(let p=0;p<Qi;p++)r[S+p]+=l[x*Qi+p]}}I++;let T=1-.9**I,R=1-.99**I,L=.008/(1+I/1200);for(let M=0;M<Va;M++)i[M]=i[M]*.9+r[M]*.1,s[M]=s[M]*.99+r[M]*r[M]*.01,t[M]-=L*i[M]/T/(Math.sqrt(s[M]/R)+1e-6)}return{guess:b,lesson:C,get t(){return I},get right(){return g},rnd:e}}var Rp=(n,e)=>{for(let t=0;t<rn;t++)if(e-=n[t],e<=0)return t;return 0};function Cp(n){let e=1,t=1,i,s,r=new Float32Array(rn),a=new Float32Array(rn),o=0,c=3,l,f=0,m=-1,u=[],d=-1,v=0,I=[0,100,1e3,5e3],g=.35,h=["Before any lessons","After 100 lessons","After 1,000","After 5,000"],b=()=>{let S=i.rnd()*(Jr.length-400)|0;for(;Jr[S+$n-1];)S++;return[...Jr.subarray(S,S+$n)]},C=0;function E(){i=$y(c++),s=b(),C=$n,l=[],f=0,m=-1,o=0,v=0,R()}let T=()=>g+.35*Math.exp(-i.t/500),R=()=>{if(r.set(i.guess(s,s.length-$n,T())),s[s.length-1]===0&&r[0]<1){let S=1/(1-r[0]);r[0]=0;for(let p=1;p<rn;p++)r[p]*=S}},L=S=>S.map(p=>Ga[p]).join(""),M=()=>L(s.slice(C));function A(S){let p=b();for(let P=0;P<S+14;P++)p.push(Rp(i.guess(p,p.length-$n,T()),i.rnd()));let w=L(p.slice($n)).trim().slice(0,S);return w.slice(0,Math.max(w.lastIndexOf(" "),S*.7|0))}E();let _=(S,p)=>{S.font=`400 ${p}px Newsreader,Georgia,serif`,S.textBaseline="alphabetic",S.textAlign="left"};function y(S,p,w){let P=[],D="";for(let F of p.split(" ")){let N=D?D+" "+F:F;for(D&&S.measureText(N).width>w?(P.push(D),D=F):D=N;S.measureText(D).width>w&&D.length>1;){let k=D.length-1;for(;k>1&&S.measureText(D.slice(0,k)).width>w;)k--;P.push(D.slice(0,k)),D=D.slice(k)}}return P.push(D),P}let x=()=>{let S=t>e,p=S?20:Math.max(40,e*.09),w=e-p*2,P=t-(t<500?58:96),D=S?27:t<500?25:le(e*.029,28,46);return{tall:S,x:p,wide:w,barY:P,size:D}};return{size(S,p){e=S,t=p},step(S){let p=performance.now(),w=n.preview?2.2:8;for(;performance.now()-p<w&&(!n.preview&&f<I.length&&i.t>=I[f]&&l.push([h[f++],A(150)]),i.lesson(n.preview?12:32),!(n.preview&&i.t%3===0)););v=Math.max(0,v-S),o+=S;let P=m>=0?0:n.preview?.05:.07;if(o>P&&!(v>0&&m<0)){o=0;let D=m>=0?m:Rp(r,i.rnd());m>=0&&(v=.45),m=-1,(D||s[s.length-1])&&s.push(D),s.length>440&&(s.splice(0,60),C=Math.max(0,C-60))}R();for(let D=0;D<rn;D++)a[D]+=(r[D]-a[D])*(1-Math.exp(-S*14));n.preview&&i.t>9e3&&E()},draw(S){if(n.preview){let pe=e*.088,ve=e*.09,me=pe*1.24,_e=7;_(S,pe);let Ee=y(S,M(),e*.82),oe=Math.max(0,Ee.length-_e),Q=t*.5-_e*me/2+pe*.95;S.fillStyle=yt,Ee.slice(oe).forEach(($,Fe,Ne)=>{S.globalAlpha=Fe===Ne.length-1?1:.28+.72*(Fe+1)/Ne.length,S.fillText($,ve,Q+Fe*me)}),S.globalAlpha=1;let we=Ee[Ee.length-1];S.fillStyle=Lt,S.fillRect(ve+S.measureText(we).width+(s[s.length-1]===0?pe*.24:pe*.05),Q+(Ee.length-oe-1)*me-pe*.74,Math.max(1.5,pe*.07),pe*.95);return}let{tall:p,x:w,wide:P,barY:D,size:F}=x(),N=p?150:t<500?122:Math.max(150,t*.19),k=p?17:t<500?16:le(e*.0145,17,23),B=p?13:15,q=t<500?0:l.length;for(let pe=0;pe<q;pe++){Kt(S,l[pe][0],w,N,B,Ki),_(S,k),S.fillStyle="rgba(11,12,13,.62)";let ve=y(S,l[pe][1],p?P:P-210).slice(0,p?t<720?1:2:1);p?(ve.forEach((me,_e)=>S.fillText(me,w,N+22+_e*k*1.25)),N+=22+ve.length*k*1.25+14):(S.fillText(ve[0],w+210,N+1),N+=k*1.95)}let V=F*1.22,G=N+(q?p?10:18:0),Z=Math.max(1,Math.floor((D-(t<500?34:64)-G)/V));Kt(S,"Now",w,G,B,Ki),_(S,F);let X=y(S,M(),P),O=X.slice(-Math.min(Z,p?7:4)),W=G+F*1.12;O.forEach((pe,ve)=>{S.fillStyle=yt,S.globalAlpha=ve===O.length-1?1:.35+.5*(ve+1)/O.length,S.fillText(pe,w,W+ve*V)}),S.globalAlpha=1;let Y=O[O.length-1];S.fillStyle=Lt,S.fillRect(w+S.measureText(Y).width+(s[s.length-1]===0?F*.24:F*.05),W+(O.length-1)*V-F*.74,3,F*.95),u=[];let se=p?15:rn,re=P/se,fe=Math.ceil(rn/se),be=t<500||p?26:52,ye=be+28;for(let pe=0;pe<rn;pe++){let ve=w+(pe%se+.5)*re,me=D-(fe-1-(pe/se|0))*ye,_e=a[pe],Ee=_e===Math.max(...a);S.fillStyle=Ee?Lt:pe===d?yt:"rgba(11,12,13,.80)",S.fillRect(ve-re*.28,me-Math.max(1.5,_e*be),re*.56,Math.max(1.5,_e*be)),Kt(S,pe?Ga[pe]:"\u2423",ve,me+19,p?15:16,pe===d?yt:Ki,"center"),u.push([ve,me,re,ye])}},hit(S,p){return u.findIndex(([w,P,D,F])=>Math.abs(S-w)<D/2&&p>P-F+24&&p<P+28)},down(S,p){let w=this.hit(S,p);w>=0&&(m=w)},move(S,p){d=n.touch?-1:this.hit(S,p)},out(){d=-1},up(){},type(S){let p=Ga.indexOf(S.toLowerCase()==="'"?"\u2019":S.toLowerCase());return p<0?!1:(s.push(p),v=1.1,R(),!0)},read:()=>[`${Math.round(i.right*100)}%`,`of next letters guessed right, after ${i.t.toLocaleString("en-US")} lessons`],redo:"Start over",restart:E,peek:()=>({t:i.t,right:i.right,text:M().slice(-60),sure:Math.max(...a),past:l.length,cells:u.length})}}var _u=(()=>{let e=[.45,.1625,-.275,-.012500000000000011,-.225,-.1625,.049999999999999996,.012500000000000011];return Float64Array.from([0,1,2,3,4,5,6,7,1,0,7,6,5,4,3,2,2,7,0,5,6,3,4,1,3,6,5,0,7,2,1,4,4,5,6,7,0,1,2,3,5,4,3,2,1,0,7,6,6,3,4,1,2,7,0,5,7,2,1,4,3,6,5,0],t=>e[t]/(1-.3*.3))})(),[Rs,Cs,Is,Ps,Ls,Ds,Fs,Ns]=_u;function Yy(n,e){let t=n+1,i=t*(e+1)*2,s=n*e,r=new Float64Array(s).fill(1),a=new Float64Array(s),o=new Float64Array(i),c=new Float64Array(i),l=new Float64Array(i),f=new Float64Array(i),m=new Float64Array(i),u=new Float64Array(i),d=new Float64Array(i),v=new Uint8Array(i),I=new Uint8Array(s),g=new Float64Array(s),h=new Float64Array(s),b=new Float64Array(8),C=(R,L)=>{let M=R/n|0,A=(M*t+R-M*n)*2;b[0]=L[A],b[1]=L[A+1],b[2]=L[A+2],b[3]=L[A+3];let _=A+t*2;return b[6]=L[_],b[7]=L[_+1],b[4]=L[_+2],b[5]=L[_+3],A};function E(R,L){L.fill(0);for(let M=0;M<s;M++){let A=C(M,R),_=A+t*2,y=a[M],x=b[0]*y,S=b[1]*y,p=b[2]*y,w=b[3]*y,P=b[4]*y,D=b[5]*y,F=b[6]*y,N=b[7]*y;L[A]+=Rs*x+Cs*S+Is*p+Ps*w+Ls*P+Ds*D+Fs*F+Ns*N,L[A+1]+=Cs*x+Rs*S+Ns*p+Fs*w+Ds*P+Ls*D+Ps*F+Is*N,L[A+2]+=Is*x+Ns*S+Rs*p+Ds*w+Fs*P+Ps*D+Ls*F+Cs*N,L[A+3]+=Ps*x+Fs*S+Ds*p+Rs*w+Ns*P+Is*D+Cs*F+Ls*N,L[_+2]+=Ls*x+Ds*S+Fs*p+Ns*w+Rs*P+Cs*D+Is*F+Ps*N,L[_+3]+=Ds*x+Ls*S+Ps*p+Is*w+Cs*P+Rs*D+Ns*F+Fs*N,L[_]+=Fs*x+Ps*S+Ls*p+Cs*w+Is*P+Ns*D+Rs*F+Ds*N,L[_+1]+=Ns*x+Is*S+Cs*p+Ls*w+Ps*P+Fs*D+Ds*F+Rs*N}for(let M=0;M<i;M++)v[M]&&(L[M]=0)}function T(R,L){d.fill(0);for(let _=0;_<s;_++){a[_]=.002+.998*r[_]**3;let y=_/n|0,x=(y*t+_-y*n)*2,S=x+t*2,p=a[_]*_u[0];for(let w=0;w<4;w++)d[x+w]+=p,d[S+w]+=p}E(o,u);let M=0;for(let _=0;_<i;_++)l[_]=v[_]?0:c[_]-u[_],f[_]=l[_]/d[_],m[_]=f[_],M+=l[_]*f[_];let A=0;for(;A<R&&M>1e-12;A++){E(m,u);let _=0;for(let p=0;p<i;p++)_+=m[p]*u[p];let y=M/_,x=0;for(let p=0;p<i;p++)o[p]+=y*m[p],l[p]-=y*u[p],f[p]=l[p]/d[p],x+=l[p]*f[p];let S=x/M;M=x;for(let p=0;p<i;p++)m[p]=f[p]+S*m[p];if(A%4===3&&performance.now()>L)break}return A}return{nx:n,ny:e,x:r,u:o,set(R,L,M=.42){c.fill(0),v.fill(0),I.fill(0);let A=le(Math.round(M*e),2,e-3);for(let _=0;_<n;_++)I[A*n+_]=1;for(let _=0;_<=n;_++)c[(A*t+_)*2+1]=1.6/n;for(let[_,y,x]of R){let S=le(Math.round(_*n),1,n-1),p=le(Math.round(y*e),1,e-1);for(let w=-1;w<=1;w++)for(let P=-1;P<=1;P++){let D=((p+w)*t+S+P)*2;x?v[D]=v[D+1]=1:c[D+1]+=.5/9}for(let w=-2;w<2;w++)for(let P=-2;P<2;P++)S+P>=0&&S+P<n&&p+w>=0&&p+w<e&&Math.hypot(P+.5,w+.5)<2&&(I[(p+w)*n+S+P]=1)}for(let _=0;_<i;_++)v[_]&&(o[_]=0);L&&(r.fill(1),o.fill(0))},loosen(R){let L=0;for(let M=0;M<s;M++)L+=r[M];L/=s;for(let M=0;M<s;M++)r[M]=nt(r[M],L,R)},step(R,L,M){let A=performance.now();T(L,A+M);let _=0;for(let p=0;p<s;p++){C(p,o);let w=0;for(let P=0;P<8;P++){let D=0;for(let F=0;F<8;F++)D+=_u[P*8+F]*b[F];w+=D*b[P]}g[p]=3*r[p]*r[p]*w,g[p]>_&&(_=g[p])}for(let p=0;p<e;p++)for(let w=0;w<n;w++){let P=0,D=0;for(let N=Math.max(0,p-1);N<=Math.min(e-1,p+1);N++)for(let k=Math.max(0,w-1);k<=Math.min(n-1,w+1);k++){let B=1.8-Math.hypot(k-w,N-p),q=N*n+k;B>0&&(P+=B*r[q]*g[q],D+=B)}let F=p*n+w;h[F]=Math.sqrt(P/D/r[F]/(_||1))}let y=0,x=1e3,S=(p,w)=>I[p]?1:le(r[p]*h[p]/w,Math.max(.02,r[p]-.1),Math.min(1,r[p]+.1));for(let p=0;p<34;p++){let w=(y+x)/2,P=0;for(let D=0;D<s;D++)P+=S(D,w);P>R*s?y=w:x=w}for(let p=0;p<s;p++)r[p]=S(p,x);return performance.now()-A}}}function Ip(n){let e=1,t=1,i=1,s=null,r=null,a=[0,0,1,1],o=[],c=-1,l=null,f=1,m=.22,u=0,d=!1,v=.7,I=n.preview?.2:.22,g=n.preview,h=()=>g?[[.09,.88,1],[.91,.88,1],[.5,.76]]:d?[[.09,.8,1],[.91,.8,1],[.5,.64]]:[[.06,.9,1],[.94,.9,1],[.34,.68],[.6,.68]],b=L=>s.set(o,L,v);function C(){o=h(),v=g?.8:d?.66:.7,f=1,u=0,m=I,b(!0)}let E=(L,M)=>[le((L-a[0])/a[2],.03,.97),le((M-a[1])/a[3],.04,.96)],T=(L,M)=>o.findIndex(([A,_])=>Math.hypot(a[0]+A*a[2]-L,a[1]+_*a[3]-M)<30),R=()=>a[1]+v*a[3];return{size(L,M,A){let _=d;e=L,t=M,i=A,d=t>e;let y=g?t*.05:d?136:Math.min(104,t*.24),x=g?t*.05:d?92:62,S=g?e*.05:d?0:Math.max(24,e*.05);if(a=[S,y,e-S*2,t-y-x],s&&_===d)return;let p=g?2500:n.touch?2300:4200,w=Math.sqrt(a[2]*a[3]/p),P=Math.round(a[2]/w),D=Math.round(a[3]/w);r?.dispose(),s=Yy(P,D),r=li(P+2,D+2),C()},step(L){if(u+=L,f+=(m-f)*(1-Math.exp(-L*.8)),g){let M=.5+.32*Math.sin(Math.max(0,u-7)*.26);Math.abs(M-o[2][0])>.02&&(o[2]=[M,.76],b(),s.loosen(.02))}s.step(f,g?14:34,g?2:7)},draw(L){let{nx:M,ny:A,x:_}=s,y=r.v,x=M+2;y.fill(0);for(let P=0;P<A;P++)for(let D=0;D<M;D++)y[(P+1)*x+D+1]=_[P*M+D];let S=a[2]/M,p=a[3]/A;r.paint(L,a[0]-S,a[1]-p,a[2]+S*2,a[3]+p*2,i,{deep:S*1.4,lo:.34,hi:.98,far:S*.9});let w=g?e*.032:n.touch?13:15;for(let[P,D,F]of o)Dt(L,F?"steel":"pearl",a[0]+P*a[2],a[1]+D*a[3],w)},down(L,M){c=T(L,M),c<0&&Math.abs(M-R())<16&&(c=-2),l=[L,M,!1]},move(L,M){if(l&&(Math.hypot(L-l[0],M-l[1])>6&&(l[2]=!0),!(!l[2]||c===-1))){if(c===-2){let A=v;if(v=le((M-a[1])/a[3],.12,.9),Math.abs(v-A)<.004){v=A;return}}else{let[A,_]=E(L,M);o[c]=[A,_,o[c][2]]}b(),s.loosen(.06),f=Math.max(f,m+.05)}},up(){if(l&&!l[2]){let L=o.filter(M=>!M[2]).length;c>=0?!o[c][2]&&L>1&&o.splice(c,1):L<7&&o.push(E(l[0],c===-2?R()-12:l[1])),b(),s.loosen(.5),f=Math.min(1,m+.25)}c=-1,l=null},more:()=>[[`Keep ${Math.round(m*100)}%`,()=>{m=m===.22?.35:m===.35?.15:.22,m>f&&s.loosen(.4)}]],read:()=>{let L=o.filter(M=>!M[2]).length;return[`${Math.round(f*100)}%`,`of the block left, holding a road and ${L} ${L===1?"weight":"weights"}`]},restart:C,dispose(){r?.dispose()},peek:()=>({keep:f,nx:s.nx,ny:s.ny,balls:o.length,road:v,left:s.x.reduce((L,M)=>L+M,0)/s.x.length})}}var es=.1;function Zy(n,e,t=.512){let i=n*e,s=()=>Array.from({length:9},()=>new Float32Array(i)),r=s(),a=s(),o=new Float32Array(i).fill(es),c=new Float32Array(i),l=new Uint8Array(i),f=new Uint8Array(i),m={fx:0,fy:0},u=4/9,d=1/9,v=1/36,I=[0,3,4,1,2,7,8,5,6],g=[0,1,0,-1,0,1,-1,-1,1],h=[0,0,1,0,-1,1,1,-1,-1],b=[0,-1,-n,1,n,-1-n,1-n,1+n,n-1],C=(T,R,L,M)=>{let A=1-1.5*(L*L+M*M);T[0][R]=u*A;for(let _=1;_<9;_++){let y=3*(g[_]*L+h[_]*M);T[_][R]=(_<5?d:v)*(A+y+y*y/2)}};for(let T=0;T<i;T++)C(r,T,es,0),C(a,T,es,0);function E(){let[T,R,L,M,A,_,y,x,S]=r,[p,w,P,D,F,N,k,B,q]=a,V=[0,0,0,0,0,0,0,0,0],G=0,Z=0;for(let O=1;O<e-1;O++)for(let W=1,Y=O*n+1;W<n-1;W++,Y++){if(l[Y])continue;let se=T[Y],re,fe,be,ye,pe,ve,me,_e;if(f[Y]){for(let Se=1;Se<9;Se++)if(l[Y+b[Se]]){let Ce=r[I[Se]][Y];V[Se]=Ce,G-=2*Ce*g[Se],Z-=2*Ce*h[Se]}else V[Se]=r[Se][Y+b[Se]];re=V[1],fe=V[2],be=V[3],ye=V[4],pe=V[5],ve=V[6],me=V[7],_e=V[8]}else re=R[Y-1],fe=L[Y-n],be=M[Y+1],ye=A[Y+n],pe=_[Y-1-n],ve=y[Y+1-n],me=x[Y+1+n],_e=S[Y-1+n];let Ee=se+re+fe+be+ye+pe+ve+me+_e,oe=(re+pe+_e-be-ve-me)/Ee,Q=(fe+pe+ve-ye-me-_e)/Ee,we=1-1.5*(oe*oe+Q*Q),$=Ee*d,Fe=Ee*v,Ne=3*oe,H=3*Q,U=Ne+H,j=Ne-H,ne=Ne*Ne/2,ue=H*H/2,Me=U*U/2,Te=j*j/2;o[Y]=oe,c[Y]=Q;let ce=$*(we+Ne+ne),de=$*(we+H+ue),Pe=$*(we-Ne+ne),ze=$*(we-H+ue),Ie=Fe*(we+U+Me),Re=Fe*(we-j+Te),qe=Fe*(we-U+Me),$e=Fe*(we+j+Te),je=re-ce+be-Pe+pe-Ie+ve-Re+me-qe+_e-$e,K=fe-de+ye-ze+pe-Ie+ve-Re+me-qe+_e-$e,Ae=pe-Ie-ve+Re+me-qe-_e+$e,he=1/(.5*(t+Math.sqrt(t*t+.55*Math.sqrt(je*je+K*K+2*Ae*Ae)/Ee)));p[Y]=se+(Ee*u*we-se)*he,w[Y]=re+(ce-re)*he,P[Y]=fe+(de-fe)*he,D[Y]=be+(Pe-be)*he,F[Y]=ye+(ze-ye)*he,N[Y]=pe+(Ie-pe)*he,k[Y]=ve+(Re-ve)*he,B[Y]=me+(qe-me)*he,q[Y]=_e+($e-_e)*he}for(let O=0;O<n;O++)C(a,O,es,0),C(a,i-n+O,es,0);for(let O=1;O<e-1;O++){let W=O*n;C(a,W,es,0);for(let Y=0;Y<9;Y++)a[Y][W+n-1]=a[Y][W+n-2];o[W+n-1]=o[W+n-2],c[W+n-1]=c[W+n-2]}m.fx=G,m.fy=Z;let X=r;r=a,a=X}return{W:n,H:e,ux:o,uy:c,solid:l,out:m,step:E,fill(T){let R=l.slice();l.fill(0);for(let L=2;L<e-2;L++)for(let M=3;M<n-3;M++){let A=!1;for(let _=0,y=T.length-1;_<T.length;y=_++){let[x,S]=T[_],[p,w]=T[y];S>L!=w>L&&M<(p-x)*(L-S)/(w-S)+x&&(A=!A)}A&&(l[L*n+M]=1)}for(let L=n+1;L<i-n-1;L++){l[L]?o[L]=c[L]=0:R[L]&&(C(r,L,0,0),C(a,L,0,0)),f[L]=0;for(let M=1;M<9;M++)l[L+b[M]]&&(f[L]=1)}},at(T,R,L=o,M=c){T=le(T,0,n-1.001),R=le(R,0,e-1.001);let A=T|0,_=R|0,y=T-A,x=R-_,S=_*n+A,p=(1-y)*(1-x),w=y*(1-x),P=(1-y)*x,D=y*x;return[L[S]*p+L[S+1]*w+L[S+n]*P+L[S+n+1]*D,M[S]*p+M[S+1]*w+M[S+n]*P+M[S+n+1]*D]}}}var Jy=Array.from({length:60},(n,e)=>{let t=e<30?1:-1,i=e<30?e/30:(60-e)/30,s=(1-Math.cos(i*Math.PI))/2,r=5*.17*(.2969*Math.sqrt(s)-.126*s-.3516*s*s+.2843*s**3-.1036*s**4)+.006,a=.07*Math.sin(Math.PI*s);return[s-.42,-a-t*r]}),Mu={Wing:[Jy,.1],Ball:[Array.from({length:40},(n,e)=>[Math.cos(e/40*6.2832)*.27,Math.sin(e/40*6.2832)*.27]),0],Plate:[[[-.05,-.4],[.05,-.4],[.05,.4],[-.05,.4]],.3]};function Pp(n){let e=1,t=1,i=1,s=null,r=!1,a=1,o="Wing",c=null,l=.1,f=null,m=null,u=null,d=[],v=null,I=0,g=0,h=0,b=0,C=1,E=null,T=n.preview?6:5,R=(_,y)=>r?[t>e?e-y*a:0,_*a]:[_*a,y*a],L=(_,y)=>r?[y/a,(e-_)/a]:[_/a,y/a];function M(){let[_]=c?[c]:Mu[o],y=n.preview?s.W*.42:Math.min(s.W*.34,s.H*.6),x=c?1:y,S=Math.cos(l),p=Math.sin(l),w=s.W*(n.preview?.36:.32),P=s.H/2,D=_.map(([X,O])=>[w+(X*S-O*p)*x,P+(X*p+O*S)*x]);C=Math.max(...D.map(X=>X[0]))-Math.min(...D.map(X=>X[0])),C=Math.max(C,Math.max(...D.map(X=>X[1]))-Math.min(...D.map(X=>X[1]))),s.fill(D);let F=u.v,N=s.W;F.fill(0);let k=D.map(X=>X[0]),B=D.map(X=>X[1]),q=Math.max(1,Math.min(...k)-6|0),V=Math.min(N-2,Math.max(...k)+7|0),G=Math.max(1,Math.min(...B)-6|0),Z=Math.min(s.H-2,Math.max(...B)+7|0);for(let X=G;X<=Z;X++)for(let O=q;O<=V;O++){let W=!1,Y=1e9;for(let se=0,re=D.length-1;se<D.length;re=se++){let[fe,be]=D[se],[ye,pe]=D[re],ve=ye-fe,me=pe-be;be>X!=pe>X&&O<ve*(X-be)/me+fe&&(W=!W);let _e=le(((O-fe)*ve+(X-be)*me)/(ve*ve+me*me||1)),Ee=O-fe-ve*_e,oe=X-be-me*_e;Y=Math.min(Y,Ee*Ee+oe*oe)}Y=Math.sqrt(Y)*(W?1:-1),F[r?O*s.H+(s.H-1-X):X*N+O]=le(.42+(Y+.6)*.11)}}function A(){v=n.preview?[s.ux.slice(),s.uy.slice()]:null;let _=n.preview?22:le(Math.round(s.H*.26),20,44);d=Array.from({length:_},(y,x)=>{let S=(x+.5)/_*(s.H-4)+2;return{y:S,pts:Array.from({length:Math.ceil((s.W-2)/1.4)},(p,w)=>[s.W-2-w*1.4,S]).filter(p=>p[0]>0)}})}return{size(_,y,x){let S=s&&r;e=_,t=y,i=x,r=t>e*1.15;let p=r?t:e,w=r?e:t,P=n.preview?9e3:n.touch?15e3:3e4,D=Math.sqrt(p*w/P);if(s&&S===r&&Math.abs(Math.ceil(p/D)-s.W)<3){a=p/(s.W-1);return}a=D,s=Zy(Math.ceil(p/D)+1,Math.ceil(w/D)+1,n.preview?.518:.512),u?.dispose(),u=li(r?s.H:s.W,r?s.W:s.H),M(),A()},step(_){if(b+=_,I++,n.preview){let w=E===null?.1+.16*Math.max(0,Math.sin(b*.45-.6)):l+le(E-l,-.03,.03);Math.abs(w-l)>.02&&(l=w,M())}let y=performance.now(),x=0;for(;x<T&&(x<2||performance.now()-y<9);x++)s.step();let S=.5*es*es*C,p=.03;if(g+=(s.out.fx/S-g)*p,h+=(-s.out.fy/S-h)*p,v){let[P,D]=v;for(let F=0;F<P.length;F++)P[F]+=(s.ux[F]-P[F])*.045,D[F]+=(s.uy[F]-D[F])*.045;for(let F of d){let N=0,k=F.y;F.pts=[[N,k]];for(let B=0;B<240&&N<s.W-1;B++){let[q,V]=s.at(N,k,P,D),G=Math.hypot(q,V)||1;if([q,V]=s.at(N+q/G*.6,k+V/G*.6,P,D),G=Math.hypot(q,V),G<es*.03)break;N+=q/G*1.2,k+=V/G*1.2,F.pts.push([N,k])}}return}for(let w of d){for(let P of w.pts){let[D,F]=s.at(P[0],P[1]),[N,k]=s.at(P[0]+D*x/2,P[1]+F*x/2);P[0]+=N*x,P[1]+=k*x,N<0&&(P[3]=(P[3]||0)+1)}for((!w.pts.length||w.pts[w.pts.length-1][0]>1.3)&&w.pts.push([0,w.y]);w.pts.length>1&&w.pts[1][0]>s.W-1;)w.pts.shift();for(let P=w.pts.length-1;P>0;P--){let D=w.pts[P],F=w.pts[P-1];if(D[3]>90||D[0]<s.W-1&&s.solid[(D[1]+.5|0)*s.W+(D[0]+.5|0)]){F&&(F[2]=1),w.pts.splice(P,1),w.pts[P]&&(w.pts[P][2]=1);continue}if(D[2])continue;let N=Math.hypot(D[0]-F[0],D[1]-F[1]);N>9?D[2]=1:N>2.4&&w.pts.length<560&&w.pts.splice(P,0,[(D[0]+F[0])/2,(D[1]+F[1])/2])}w.pts.length>640&&w.pts.shift()}},draw(_){let y=n.preview?1:1.25,x=(d.length-1)/2;if(_.lineJoin=_.lineCap="round",d.forEach((w,P)=>{let D=Math.abs(P-x)<1.1;_.strokeStyle=D?Lt:"rgba(11,12,13,.62)",_.lineWidth=D?y*1.5:y,_.beginPath(),w.pts.forEach((F,N)=>{let[k,B]=R(F[0],F[1]);N&&!F[2]?_.lineTo(k,B):_.moveTo(k,B)}),v||_.lineTo(...R(0,w.y)),_.stroke()}),!n.preview){let w=t>e,P=0,D=w?0:-20,F=w?250:270,N=w?200:170;_.save(),_.globalCompositeOperation="destination-out",_.translate(P,D),_.scale(F,N);let k=_.createRadialGradient(.3,w?.52:.44,0,.3,w?.52:.44,.62);k.addColorStop(0,"#000"),k.addColorStop(.55,"#000"),k.addColorStop(1,"#0000"),_.fillStyle=k,_.fillRect(-.4,0,1.6,1.2),_.restore()}let S=r?e-(s.H-1)*a-a/2:-a/2,p=-a/2;u.paint(_,S,p,(r?s.H:s.W)*a,(r?s.W:s.H)*a,i,{deep:a*2.2,lo:.42,hi:1,far:a*1.6}),m&&Mi(_,m,yt,3)},look(_,y){E=le(y/t,0,1)*.62-.2},out(){E=null},down(_,y){let[x,S]=L(_,y),p=s.W*.32,w=s.H/2;Math.hypot(x-p,S-w)<C*.62?f=[Math.atan2(S-w,x-p),l,x,S]:m=[[_,y]]},move(_,y){if(f){let[,x]=L(_,y),S=le(f[1]+(x-f[3])/s.H*2.6*(f[2]<s.W*.32?-1:1),-1.2,1.2);Math.abs(S-l)>.012&&(l=S,M())}else if(m){let x=m[m.length-1];Math.hypot(_-x[0],y-x[1])>5&&m.push([_,y])}},up(){f=null;let _=m;if(m=null,!_)return;let y=_.map(([N,k])=>L(N,k)),x=y.map(N=>N[0]),S=y.map(N=>N[1]),p=Math.max(...x)-Math.min(...x),w=Math.max(...S)-Math.min(...S);if(Math.min(p,w)<5||y.length<8)return n.tell?.("Draw a closed shape",2500);let P=Math.min(1,s.W*.4/p,s.H*.6/w),D=(Math.max(...x)+Math.min(...x))/2,F=(Math.max(...S)+Math.min(...S))/2;c=y.map(([N,k])=>[(N-D)*P,(k-F)*P]),l=0,M()},key(_,y){if(y){if(_==="ArrowUp"||_==="ArrowRight")l=le(l+.05,-1.2,1.2);else if(_==="ArrowDown"||_==="ArrowLeft")l=le(l-.05,-1.2,1.2);else return;M()}},more:()=>[[c?"Yours":o,()=>{let _=Object.keys(Mu);o=c?_[0]:_[(_.indexOf(o)+1)%_.length],c=null,l=Mu[o][1],M()}]],read:()=>[Math.max(0,g).toFixed(2),`drag. Lift: ${h.toFixed(2)}`],restart(){c=null,o="Wing",l=.1,s=null,this.size(e,t,i)},dispose(){u?.dispose()},peek:()=>({drag:g,lift:h,tilt:l,name:o,own:!!c,W:s.W,H:s.H,ok:s.ux.every(isFinite)})}}function Ky(n,e=1e4){let t=new Map,i=e-1,s=e+1,r=0,a=e,o=e,c=0,l=[],f=h=>t.get(h)||0,m=(h,b)=>{b?t.set(h,b):t.delete(h)},u=()=>{for(let h=0;f(i)<=0&&h<300;h++)i--;for(let h=0;f(s)>=0&&h<300;h++)s++};for(let h=1;h<90;h++){let b=20+18*Math.sqrt(h);m(e-h,Math.round(b*(.5+n()))),m(e+h,-Math.round(b*(.5+n())))}function d(h,b){let C=o,E=b,T=0;for(let R=0;R<400&&E>0;R++){u();let L=h>0?s:i,M=Math.abs(f(L)),A=Math.min(M,E);if(!A)break;m(L,f(L)+h*A),E-=A,T+=A*L,o=L,l.push([L,h*A])}return u(),{got:b-E,price:T/Math.max(1,b-E),from:C,to:o}}function v(h,b,C){(h>0?b>=s:b<=i)||(m(b,f(b)+h*C),h>0?i=Math.max(i,b):s=Math.min(s,b))}function I(h){c+=h,l=[],a+=yn(n)*5.5*Math.sqrt(h),r+=(-r*.5+yn(n)*.9/Math.sqrt(h)*.55)*h;let b=(i+s)/2;for(let C=g(420*h);C>0;C--){let E=n()<.5+le((a-b)*.006,-.2,.2)?1:-1,T=1+Math.floor(-Math.log(n()||1e-9)*13*(n()<.3?2.4:1)),R=n()<.015&&T>6;v(E,E>0?s-T:i+T,R?260+n()*500|0:4+n()*26|0)}for(let[C,E]of t){let T=Math.abs(C-b);T>130?t.delete(C):n()<h*(.3+T*.004)&&m(C,Math.trunc(E*n()*.9))}for(let C=g(30*h*(1+Math.abs(r)*.9));C>0;C--){let E=.5+.34*Math.tanh(r*.9+(a-b)*.035);d(n()<E?1:-1,8+Math.exp(yn(n)*.9+3)|0)}u()}let g=h=>{let b=0,C=Math.exp(-h);if(h>30)return Math.max(0,Math.round(h+yn(n)*Math.sqrt(h)));let E=n();for(;E>C;)b++,E*=n();return b};return{step:I,take:d,book:t,get bid(){return i},get ask(){return s},get last(){return o},get trades(){return l},get mid(){return(i+s)/2},get time(){return c}}}function Lp(n){let e=1,t=1,i=1,s=null,r=null,a=null,o=0,c=3,l=6,f=0,m=0,u=1e4,d=[],v=[],I=0,g=1e4,h=0,b=90,C=0,E=0,T=60,R=new Map,L=Rt(n.preview?12:Date.now()&65535),M=n.preview?.1:.075,A=w=>`$${(w/100).toFixed(2)}`,_=()=>{s=Ky(L),d=[],v=[],R.clear();for(let w=0;w<40;w++)s.step(.1);if(u=g=s.mid,o)for(let w=0;w<o;w++)S()},y=()=>Math.ceil(T);function x(w){let P=1-Math.exp(-w*5);for(let[D,F]of s.book){let N=Math.abs(F),k=R.get(D)||0;R.set(D,k+(N-k)*P)}for(let[D,F]of R)s.book.has(D)||(F<1?R.delete(D):R.set(D,F*(1-P)))}function S(){s.step(M),x(M);let w=Math.floor(s.mid-75),P=new Uint8Array(150);for(let N=0;N<150;N++){let k=R.get(w+N)||0;P[N]=Math.round(255*(1-Math.exp(-k/420)))}let D=0,F=0;for(let[,N]of s.trades)N>0?D+=N:F-=N;d.push({lo:w,c:P,p:g+=(s.mid-g)*.45,bid:s.bid,ask:s.ask,buy:D,sell:F}),d.length>o+2&&(d.shift(),v=v.filter(N=>--N.i>0))}function p(w){let P=s.mid,D=s.take(w,900);if(!D.got)return;v.push({i:d.length-1,p:D.to,side:w});let F=Math.max(1,Math.round(Math.abs(s.mid-P)));n.tell?.(`You ${w>0?"bought":"sold"} ${D.got} at ${A(D.price)} on average. That moved the price ${F} ${F===1?"cent":"cents"}`,5e3)}return{size(w,P,D){e=w,t=P,i=D;let F=n.preview;for(b=F?e*.17:t>e?92:168,C=F?0:t>e?148:t<500?78:132,E=F?0:58,T=F||t<500?34:52,l=(t-C-E)/T,c=F?3:t>e?2.5:4,o=Math.ceil((e-b)/c)+1,r=Object.assign(document.createElement("canvas"),{width:o+1,height:600}),a=r.getContext("2d"),s||_();d.length<o;){let N=d[0];N?d.unshift({...N,buy:0,sell:0}):S()}for(;d.length>o+2;)d.shift()},step(w){for(I+=w,m+=w;m>M;)m-=M,S();u+=(s.mid-u)*(1-Math.exp(-w*1.4))},draw(w){let P=t-C-E,D=O=>C+P/2-(O-u)*l,F=d.length,N=m/M,k=O=>e-b-(F-1-O+N)*c,B=Math.floor(u-75),q=a.createImageData(o+1,600),V=q.data;for(let O=Math.max(0,F-o-1),W=o+1-(F-O);O<F;O++,W++){let{lo:Y,c:se}=d[O];if(!(W<0))for(let re=0;re<150;re++){let fe=B+149-re-Y;if(fe<0||fe>149)continue;let be=se[fe]*.62;for(let ye=0;ye<3;ye++){let pe=((re*4+ye)*(o+1)+W)*4;V[pe]=11,V[pe+1]=12,V[pe+2]=13,V[pe+3]=be}}}a.putImageData(q,0,0),w.save(),w.beginPath(),w.rect(0,C,e-b,P),w.clip(),w.imageSmoothingEnabled=!1,w.drawImage(r,k(F-1)-o*c,D(B+149)-l/2,(o+1)*c,150*l),w.imageSmoothingEnabled=!0;let G=n.preview?1.8:2.4;for(let[O,W]of[["rgba(246,246,244,.9)",G*3],[Lt,G]]){w.strokeStyle=O,w.lineWidth=W,w.lineJoin="round",w.beginPath();for(let Y=0;Y<F;Y++){let se=k(Y)+c/2,re=D(d[Y].p);Y?w.lineTo(se,re):w.moveTo(se,re)}w.lineTo(e-b,D(g)),w.stroke()}for(let O of v){let W=k(O.i)+c/2,Y=D(d[O.i].p);w.fillStyle="#fff",w.strokeStyle=yt,w.lineWidth=2,w.beginPath(),w.arc(W,Y,6,0,7),w.fill(),w.stroke()}w.restore();let Z=e-b+(n.preview?6:10),X=b-(n.preview?8:t>e?58:88);for(let[O,W]of R){let Y=D(O);if(Y<C||Y>C+P)continue;let se=X*(1-Math.exp(-W/420));w.fillStyle=O<=s.bid?"rgba(11,12,13,.85)":"rgba(11,12,13,.42)",w.fillRect(Z,Y-l/2+.75,se,Math.max(1,l-1.5))}if(!n.preview){let O=t>e?13:15,W=10;for(let fe=Math.ceil((u-T/2+2)/W)*W;fe<u+T/2-1;fe+=W)Math.abs(fe-g)>3&&Kt(w,A(fe),e-(t>e?8:18),D(fe)+O*.35,O,Ki,"right");let Y=D(g);w.fillStyle=Lt;let se=t>e?50:66,re=O+10;w.beginPath(),w.roundRect?w.roundRect(e-se-(t>e?3:10),Y-re/2,se,re,4):w.rect(e-se-10,Y-re/2,se,re),w.fill(),Kt(w,A(g),e-(t>e?8:18),Y+O*.35,O,"#fff","right")}},key(w,P){P&&(w==="ArrowUp"&&p(1),w==="ArrowDown"&&p(-1))},more:()=>[["Buy 900",()=>p(1)],["Sell 900",()=>p(-1)]],read:()=>{let w=s.ask-s.bid;return[A(g),`buyers and sellers are ${w} ${w===1?"cent":"cents"} apart`]},restart:_,peek:()=>({last:s.last,bid:s.bid,ask:s.ask,levels:s.book.size,mine:v.length})}}var jy=Uint16Array.from({length:65536},(n,e)=>ni.toHalfFloat((e-32768)/4096)),wu=n=>jy[n<=-8?0:n>=7.99?65535:n*4096+32768|0],Qy=.105,Dp=[.55,.75];function Fp(n){let e=1,t=1,i=1,s=0,r=0,a,o,c,l,f=1,m=0,u=[],d=-1,v=null,I=!1,g=1.2,h=null,b=null,C=null,E=null,T=null,R=Rt(4),L=Array.from({length:7},(P,D)=>{let F=[.5,1.9,3.3,4.4,5.6,.1,2.6][D],N=[10,13.5,12,17,15,24,29][D];return{x:Math.cos(F)*N,y:Math.sin(F)*N,s:Math.sqrt(N)*.62,a:.74/Math.pow(N/9,1.05),p:D*1.7}}),M,A,_,y;function x(P,D,F,N){let k=P/f,B=D/f,q=Math.max(1.5,F/f),V=Math.ceil(q*3.4);for(let G=Math.max(1,B-V|0);G<Math.min(r-1,B+V);G++)for(let Z=Math.max(1,k-V|0);Z<Math.min(s-1,k+V);Z++){let X=((Z-k)**2+(G-B)**2)/(q*q);X<11&&(o[G*s+Z]+=N*Math.exp(-X)*(1-X*.55))}}function S(){let P=Math.min(e,t);u=[["steel",.36,.42,.066],["black",.62,.6,.088],["pearl",.7,.3,.048]].map(([D,F,N,k])=>({k:D,x:F*e,y:N*t,r:k*P*(n.preview?1.15:1),vx:0,vy:0}))}function p(P){if(T===P)return;T=P;let D=n.preview?n.touch?220:420:n.touch?240:400,F=new $t(1,1,D,Math.round(D*t/e));b=new At(8,8,{type:St,depthBuffer:!1,samples:4});let N={T:{value:null},size:{value:new tt},deep:{value:1}};h=new Wt;let k=new ft(F,new bt({depthTest:!1,depthWrite:!1,side:dn,transparent:!0,blending:vs,blendEquation:yi,blendSrc:_i,blendDst:_i,uniforms:N,vertexShader:`precision highp float;uniform sampler2D T;uniform vec2 size;uniform float deep;varying vec2 a,b;${Ks} void main(){vec2 s=vec2(uv.x,1.-uv.y)*1.36-.18;vec2 G=cubic(T,clamp(s,0.,1.),0).gb;a=s*size;b=a-G*deep*1.0;vec2 q=b/size;gl_Position=vec4(q.x*2.-1.,q.y*2.-1.,0.,1.);}`,fragmentShader:`precision highp float;varying vec2 a,b;uniform sampler2D T;uniform vec2 size;uniform float deep;${Ks}
      vec2 G(vec2 p){return cubic(T,clamp(p/size,0.,1.),0).gb;}
      void main(){float e=size.x/float(textureSize(T,0).x)*.75;vec2 x=(G(a+vec2(e,0.))-G(a-vec2(e,0.)))*deep/(2.*e),y=(G(a+vec2(0.,e))-G(a-vec2(0.,e)))*deep/(2.*e);float n=(1.-x.x)*(1.-y.y)-x.y*y.x;gl_FragColor=vec4(1./sqrt(n*n+.0045));}`}));k.frustumCulled=!1,h.add(k);let B={...N,C:{value:b.texture},B:{value:[0,1,2].map(()=>new vt)},tile:{value:100},unit:{value:1}};E=new Wt;let q=new ft(new $t(2,2),new bt({depthTest:!1,depthWrite:!1,blending:Gt,uniforms:B,vertexShader:"varying vec2 q;void main(){q=vec2(uv.x,1.-uv.y);gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`precision highp float;varying vec2 q;uniform sampler2D T,C;uniform vec2 size;uniform float deep,tile,unit;uniform vec4 B[3];${Ks}
      float hash(vec2 p){vec3 a=fract(vec3(p.xyx)*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
      float ray(vec2 s,vec2 w){return texture2D(C,s).r*.28+(texture2D(C,s+w*vec2(1.,.4)).r+texture2D(C,s+w*vec2(-.4,1.)).r+texture2D(C,s-w*vec2(1.,.4)).r+texture2D(C,s-w*vec2(-.4,1.)).r)*.18;}
      vec3 light(vec2 f){vec2 s=f/size,w=vec2(deep*.0115)/size;float l=ray(s,w);l=l/(1.+l*.05);return vec3(l);}
      void main(){vec2 p=q*size;vec3 g=cubic(T,q,0).rgb;vec2 G=g.gb,f=p-G*deep*.62;vec2 c=abs(fract(f/tile)-.5)*tile,id=floor(f/tile);float j=tile*.5-max(c.x,c.y),seam=1.-smoothstep(unit*.8,unit*2.2,j),tone=hash(id+3.);vec3 stone=vec3(.80,.815,.80)*(.945+.075*tone);stone*=mix(1.,.60,seam);stone*=.985+.03*hash(floor(f/unit*.8));
       vec3 L=light(f);float sh=1.;for(int i=0;i<3;i++){float d=length(f-B[i].xy-vec2(${Dp[0]},${Dp[1]})*deep*.62)/B[i].z;sh*=mix(.16,1.,smoothstep(.72,1.22,d));float e=length(p-B[i].xy)/B[i].z;sh*=mix(.62,1.,smoothstep(.96,1.10,e));}
       vec3 col=stone*(vec3(.235,.27,.29)*(1.-.35*(1.-sh))+vec3(.80,.765,.70)*(L*.41+.07)*sh);col*=vec3(.66,.925,.95);
       vec3 n=normalize(vec3(-G*1.15,1.)),r=vec3(2.*n.z*n.x,-2.*n.z*n.y,2.*n.z*n.z-1.);float F=.035+.9*pow(1.-n.z,3.);float sky=smoothstep(-.7,.9,r.y*.8-r.x*.5);col+=vec3(1.,.99,.97)*(.25+1.9*sky*sky)*F;
       col=col*1.18;col=col*(2.51*col+.03)/(col*(2.43*col+.59)+.14);gl_FragColor=vec4(pow(clamp(col,0.,1.),vec3(1./2.2))+(hash(gl_FragCoord.xy)-.5)/255.,1.);}`}));q.frustumCulled=!1,E.add(q),E.u=B}let w=(P,D)=>{let F=le(P/f|0,1,s-2),N=le(D/f|0,1,r-2),k=N*s+F;return[c[k*4+4]-c[k*4-4],c[(k+s)*4]-c[(k-s)*4]]};return{size(P,D,F){let N=e,k=t;e=P,t=D,i=F;let B=n.preview?15e3:n.touch?22e3:46e3;if(f=Math.sqrt(e*t/B),s=Math.ceil(e/f)+1,r=Math.ceil(t/f)+1,a=new Float32Array(s*r),o=new Float32Array(s*r),c=new Float32Array(s*r*4),l?.dispose(),l=new ii(new Uint16Array(s*r*4),s,r,on,St),l.minFilter=l.magFilter=mt,[M,A]=[0,1].map(()=>L.map(()=>new Float32Array(s))),[_,y]=[0,1].map(()=>L.map(()=>new Float32Array(r))),u.length)for(let q of u)q.x*=e/N,q.y*=t/k;else S();T=null,b?.dispose()},step(P){m+=P;let D=n.preview?3:2;m>g&&(g=m+(I?.05+R()*.08:n.preview?1.6+R()*2:3+R()*3),(I||n.preview)&&x(R()*e,R()*t,Math.min(e,t)*(I?.012:.09),I?-.42:-.05));for(let G=0;G<D;G++){for(let Z=1;Z<r-1;Z++)for(let X=1,O=Z*s+1;X<s-1;X++,O++)o[O]=(o[O]+((a[O-1]+a[O+1]+a[O-s]+a[O+s])*.25-a[O])*.62)*.9925;for(let Z=0;Z<a.length;Z++)a[Z]+=o[Z];for(let Z=0;Z<s;Z++)a[Z]=a[Z+s],a[(r-1)*s+Z]=a[(r-2)*s+Z];for(let Z=0;Z<r;Z++)a[Z*s]=a[Z*s+1],a[Z*s+s-1]=a[Z*s+s-2]}let F=Math.max(e,t);L.forEach((G,Z)=>{for(let X=0;X<s;X++){let O=G.x*X*f/F*1.7-G.s*m+G.p;M[Z][X]=Math.sin(O)*G.a,A[Z][X]=Math.cos(O)*G.a}for(let X=0;X<r;X++){let O=G.y*X*f/F*1.7;_[Z][X]=Math.sin(O),y[Z][X]=Math.cos(O)}});let N=0;for(let G=0;G<a.length;G+=7)N+=a[G];N/=a.length/7;for(let G=0,Z=0;G<r;G++)for(let X=0;X<s;X++,Z++){let O=a[Z]-N;for(let W=0;W<7;W++)O+=M[W][X]*y[W][G]+A[W][X]*_[W][G];c[Z*4]=O}let k=26/(F/f)*10,B=l.image.data,q=F/f/100*.56;for(let G=0,Z=0;G<r;G++)for(let X=0;X<s;X++,Z++){let O=X?Z-1:Z,W=X<s-1?Z+1:Z,Y=G?Z-s:Z,se=G<r-1?Z+s:Z;B[Z*4]=wu(c[Z*4]),B[Z*4+1]=wu((c[W*4]-c[O*4])*q),B[Z*4+2]=wu((c[se*4]-c[Y*4])*q)}l.needsUpdate=!0;let V=Math.min(e,t);u.forEach((G,Z)=>{if(Z===d&&v){let O=G.x,W=G.y;G.x+=(v[0]-G.x)*Math.min(1,P*14),G.y+=(v[1]-G.y)*Math.min(1,P*14),G.vx=(G.x-O)/P,G.vy=(G.y-W)/P}else{let[O,W]=w(G.x,G.y);G.vx+=-O*q*V*1.5*P,G.vy+=-W*q*V*1.5*P;let Y=Math.exp(-P*.9);G.vx*=Y,G.vy*=Y,G.x+=G.vx*P,G.y+=G.vy*P}G.x<G.r&&(G.x=G.r,G.vx=Math.abs(G.vx)*.6),G.x>e-G.r&&(G.x=e-G.r,G.vx=-Math.abs(G.vx)*.6),G.y<G.r&&(G.y=G.r,G.vy=Math.abs(G.vy)*.6),G.y>t-G.r&&(G.y=t-G.r,G.vy=-Math.abs(G.vy)*.6);let X=Math.hypot(G.vx,G.vy);if(X>V*.05){let O=Math.min(1,X/V)*(n.preview?.05:.1);x(G.x+G.vx/X*G.r*.8,G.y+G.vy/X*G.r*.8,G.r*.55,O),x(G.x-G.vx/X*G.r*.8,G.y-G.vy/X*G.r*.8,G.r*.55,-O)}for(let O of u){if(O===G)continue;let W=O.x-G.x,Y=O.y-G.y,se=Math.hypot(W,Y)||1,re=G.r+O.r-se;if(re>0){let fe=W/se,be=Y/se;G.x-=fe*re/2,G.y-=be*re/2,O.x+=fe*re/2,O.y+=be*re/2;let ye=(G.vx-O.vx)*fe+(G.vy-O.vy)*be;ye>0&&(G.vx-=fe*ye*.9,G.vy-=be*ye*.9,O.vx+=fe*ye*.9,O.vy+=be*ye*.9)}}})},draw(P){let D=Math.round(e*i),F=Math.round(t*i),N=Ni(D,F);if(!N){P.fillStyle="#b9d3d6",P.fillRect(0,0,e,t);for(let V of u)Yt(P,V.k,V.x,V.y,V.r);return}if(p(N),n.preview&&!Ss(N,[[E,null],[h,b]]))return;let k=E.u,B=Math.max(e,t),q=n.touch?Math.min(1.1,1e3/D):Math.min(1.7,2e3/D);b.setSize(Math.round(D*q),Math.round(F*q)),k.T.value=l,k.size.value.set(D,F),k.deep.value=B*Qy*i*(n.preview?.92:.72),k.tile.value=Math.min(e,t)*i/(n.preview?3:5),k.unit.value=Math.max(1,i*.9),u.forEach((V,G)=>k.B.value[G].set(V.x*i,V.y*i,V.r*i,0)),N.r.setRenderTarget(b),N.r.clear(),N.r.render(h,N.cam),Ui(N,E,P,D,F,0,0,e,t);for(let V of u)Yt(P,V.k,V.x,V.y,V.r)},down(P,D){v=[P,D],d=u.findIndex(F=>Math.hypot(F.x-P,F.y-D)<F.r+14),d<0&&x(P,D,Math.min(e,t)*.034,-.42)},move(P,D){let F=v||[P,D],N=Math.hypot(P-F[0],D-F[1]);d<0&&N>1&&N<300&&x(P,D,Math.min(e,t)*.026,-Math.min(.11,N*.005)),v=[P,D]},up(){d=-1,n.touch&&(v=null)},out(){d<0&&(v=null)},read:()=>null,restart(){a.fill(0),o.fill(0),u=[],S()},redo:"Calm",more:()=>[[I?"Stop the rain":"Rain",()=>{I=!I,g=m}]],dispose(){l?.dispose(),b?.dispose()},peek:()=>({nx:s,ny:r,balls:u.map(P=>[P.x|0,P.y|0]),rain:I,top:a.reduce((P,D)=>Math.max(P,Math.abs(D)),0)})}}var Wa=[["Coral",.056,.062],["Maze",.03,.057],["Spots",.035,.0648],["Worms",.054,.063]];function Np(n){let e=1,t=1,i=0,s=1,r=0,a=0,o,c,l,f,m=null,u=1,d=0,v=0,I=null,g=!1,h=0,b=[0,0],C=10,E=0,T=Rt(12);function R(_,y,x){let S=_/u,p=y/u;for(let w=Math.max(1,p-x|0);w<=Math.min(a-2,p+x);w++)for(let P=Math.max(1,S-x|0);P<=Math.min(r-2,S+x);P++)if((P-S)**2+(w-p)**2<=x*x){let D=w*r+P;c[D]=.5+T()*.1,o[D]=.35}}function L(){o.fill(1),c.fill(0),b=[e/2,t/2];for(let _=0;_<9;_++){let y=_/9*6.2832+T()*.5;R(b[0]+Math.cos(y)*C*(1.5+T()*.5),b[1]+Math.sin(y)*C*(1.5+T()*.5),2.6)}v=0}function M(){let[,_,y]=Wa[d],x=_+y;for(let S=1;S<a-1;S++){let p=S*r+1;for(let w=1;w<r-1;w++,p++){let P=o[p],D=c[p],F=P*D*D;l[p]=P+.208*(o[p-1]+o[p+1]+o[p-r]+o[p+r]-4*P)-F+_*(1-P),f[p]=D+.104*(c[p-1]+c[p+1]+c[p-r]+c[p+r]-4*D)+F-x*D}}for(let S=0;S<r;S++)l[S]=l[(a-1)*r+S]=1,f[S]=f[(a-1)*r+S]=0;for(let S=0;S<a;S++)l[S*r]=l[S*r+r-1]=1,f[S*r]=f[S*r+r-1]=0;[o,l]=[l,o],[c,f]=[f,c]}function A(){let _=b[0]/u,y=b[1]/u,x=C/u*1.75;for(let S=Math.max(1,y-x|0);S<=Math.min(a-2,y+x);S++)for(let p=Math.max(1,_-x|0);p<=Math.min(r-2,_+x);p++){let w=Math.hypot(p-_,S-y)/x;if(w<1){let P=S*r+p,D=w<.72?0:(w-.72)/.28;c[P]*=.75+.25*D}}}return{size(_,y,x){let S=n.preview?0:y>_?148:108,p=!n.preview&&y<500?34:n.preview?0:54;if(r&&Math.abs(_-e)+Math.abs(y-S-p-t)<4){s=x;return}e=_,t=y-S-p,i=S,s=x;let w=n.preview?11500:n.touch?19e3:4e4;u=Math.sqrt(e*t/w),r=Math.ceil(e/u)+1,a=Math.ceil(t/u)+1,[o,c,l,f]=[0,1,2,3].map(()=>new Float32Array(r*a)),C=Math.max(12,Math.min(e,t)*(n.preview?.065:.042)),m?.dispose(),m=li(r,a),L(),h=n.preview?1500:0},step(_){v+=_;let y=performance.now();for(;h>0&&performance.now()-y<7;)M(),A(),h--;let x=n.preview?7:n.touch?9:12;for(let p=0;p<x;p++)M();A(),I&&g==="draw"&&R(I[0],I[1],2.6),n.preview&&v>34&&(d=(d+1)%3,L());let S=0;for(let p=0;p<c.length;p+=5)c[p]>.16&&S++;E=S*5/c.length},draw(_){let y=m.v;for(let x=0;x<y.length;x++)y[x]=c[x]*2.3;m.paint(_,0,i,r*u,a*u,s,{deep:u*3,lo:.3,hi:.86,far:u*3}),Dt(_,"steel",b[0],b[1]+i,C)},down(_,y){y-=i,Math.hypot(_-b[0],y-b[1])<C+14?g="stone":(g="draw",I=[_,y])},move(_,y){if(y-=i,g==="stone")b=[le(_,C,e-C),le(y,C,t-C)];else if(g==="draw"){let x=I,S=Math.hypot(_-x[0],y-x[1]),p=Math.ceil(S/(u*3));for(let w=1;w<=p;w++)R(x[0]+(_-x[0])*w/p,x[1]+(y-x[1])*w/p,2.6);I=[_,y]}},up(){g=!1,I=null},read:()=>[Math.round(E*100)+"%","of the dish covered"],restart:L,redo:"Clear",more:()=>[[Wa[(d+1)%Wa.length][0],()=>{d=(d+1)%Wa.length}]],dispose(){m?.dispose()},peek:()=>({nx:r,ny:a,full:E,kind:Wa[d][0],bad:c.some(_=>!(_>-1&&_<2))})}}function kp(n){let e=1,t=1,i=0,s,r,a,o,c,l,f,m,u,d=1,v=0,I=0,g=0,h=null,b=4,C=1,E,T=0,R=Rt(21),L=new Int32Array(8),M=new Float32Array(8),A=null;function _(){for(let x=0;x<i;x++){let S=R()*6.2832,p=Math.sqrt(R())*C*.22;s[x]=e/2+Math.cos(S)*p,r[x]=t/2+Math.sin(S)*p,a[x]=.3+R()*.4,o[x]=C*.24,c[x]=(R()-.5)*C*.1,l[x]=0}}function y(){if(A)return A;A=document.createElement("canvas"),A.width=A.height=64;let x=A.getContext("2d"),S=x.createRadialGradient(32,32,0,32,32,32);for(let[p,w]of[[0,.34],[.4,.21],[.7,.07],[1,0]])S.addColorStop(p,`rgba(12,13,18,${w})`);return x.fillStyle=S,x.fillRect(0,0,64,64),A}return{size(x,S){let p=e,w=t,P=i;e=x,t=S,C=Math.min(Math.max(e,t*1.1),t*1.6);let D=n.preview?260:n.touch?420:900;if(b=n.preview?Math.max(2.6,e*.0125):n.touch?4.4:6,D!==P)i=D,[s,r,a,o,c,l,f]=Array.from({length:7},()=>new Float32Array(i)),m=new Int32Array(i),E=Array.from({length:i},(F,N)=>N),_();else for(let F=0;F<i;F++)s[F]*=e/p,r[F]*=t/w;d=C*.055,v=Math.ceil(e/d)+2,I=Math.ceil(t/d)+2,u=new Int32Array(v*I)},step(x){g+=x;let S=C*.27,p=e/2+Math.sin(g*.37)*e*.24+Math.sin(g*.91)*e*.06,w=t/2+Math.sin(g*.53+1)*t*.2,P=.5+.3*Math.sin(g*.61),D=h||(n.preview&&g%13>9.5?[e*((g%13-9.5)/3.5),t*(.3+.4*Math.sin(Math.floor(g/13)*2.4)**2)]:null),F=C*(n.preview?.17:.13),N=b*4.7;u.fill(-1);for(let B=0;B<i;B++){let q=le(r[B]/d|0,0,I-1)*v+le(s[B]/d|0,0,v-1);m[B]=u[q],u[q]=B}let k=0;for(let B=0;B<i;B++){let q=0,V=le(s[B]/d|0,0,v-1),G=le(r[B]/d|0,0,I-1);for(let me=Math.max(0,G-1);me<=Math.min(I-1,G+1);me++)for(let _e=Math.max(0,V-1);_e<=Math.min(v-1,V+1);_e++){let Ee=0;for(let oe=u[me*v+_e];oe>=0&&Ee<26;oe=m[oe]){if(oe===B)continue;Ee++;let Q=s[oe]-s[B],we=r[oe]-r[B],$=(a[oe]-a[B])*C*.3,Fe=Q*Q+we*we+$*$;if(q<7||Fe<M[q-1]){let Ne=q<7?q++:6;for(;Ne>0&&M[Ne-1]>Fe;)M[Ne]=M[Ne-1],L[Ne]=L[Ne-1],Ne--;M[Ne]=Fe,L[Ne]=oe}}}let Z=0,X=0,O=0;if(q){let me=0,_e=0,Ee=0,oe=0,Q=0,we=0;for(let $=0;$<q;$++){let Fe=L[$],Ne=Math.sqrt(M[$])||1;if(me+=s[Fe],_e+=r[Fe],Ee+=a[Fe],oe+=o[Fe],Q+=c[Fe],we+=l[Fe],Ne<N){let H=(1-Ne/N)*C*3.4;Z-=(s[Fe]-s[B])/Ne*H,X-=(r[Fe]-r[B])/Ne*H,O-=Math.sign(a[Fe]-a[B])*(1-Ne/N)*2.6}}Z+=(me/q-s[B])*5+(oe/q-o[B])*4.2,X+=(_e/q-r[B])*5+(Q/q-c[B])*4.2,O+=(Ee/q-a[B])*3+(we/q-l[B])*3}let W=p-s[B],Y=w-r[B],se=Math.hypot(W,Y)||1;Z+=W/se*Math.min(se,C*.35)*1.05,X+=Y/se*Math.min(se,C*.35)*1.05,O+=(P-a[B])*1.4,k+=se;let re=0;if(D){let me=s[B]-D[0],_e=r[B]-D[1],Ee=Math.hypot(me,_e)||1;Ee<F&&(re=1-Ee/F,Z+=me/Ee*re*C*8,X+=_e/Ee*re*C*8,O+=(a[B]>.5?1:-1)*re*5)}f[B]=Math.max(f[B]*Math.exp(-x*1.6),re);let fe=(s[B]-e/2)/(e*.43),be=(r[B]-t/2)/(t*.4),ye=Math.hypot(fe,be);if(ye>.86){let me=(ye-.86)*C*9/ye;Z-=fe*me,X-=be*me}o[B]+=(Z+(R()-.5)*C*.6)*x,c[B]+=(X+(R()-.5)*C*.6)*x,l[B]=le((l[B]+O*x)*.99,-.8,.8);let pe=Math.hypot(o[B],c[B])||1,ve=le(pe,S*.7,S*(1.35+f[B]*.9))/pe;o[B]*=ve,c[B]*=ve}for(let B=0;B<i;B++)s[B]=le(s[B]+o[B]*x,1,e-1),r[B]=le(r[B]+c[B]*x,1,t-1),a[B]=le(a[B]+l[B]*x,.02,1);T=k/i/C,h&&(h[2]=(h[2]||0)+x),Up.f=D},draw(x){let S=y();E.sort((w,P)=>a[w]-a[P]);for(let w of E){let P=b*(.62+a[w]*.95),D=b*(1+a[w]*6.5),F=P*(1.5+a[w]*1.5);x.globalAlpha=1-a[w]*.55,x.drawImage(S,s[w]+D*.62-F,r[w]+D-F,F*2,F*2)}x.globalAlpha=1;for(let w of E)Yt(x,"black",s[w],r[w],b*(.62+a[w]*.95));let p=Up.f;if(p&&(h||n.preview)){let w=b*2.6,P=w*2;x.drawImage(S,p[0]+w*1.1-P,p[1]+w*1.7-P,P*2,P*2),Yt(x,"steel",p[0],p[1],w)}},down(x,S){h=[x,S,0]},move(x,S){(h||!n.touch)&&(h=[x,S,h?.[2]||0])},up(){n.touch&&(h=null)},out(){h=null},read:()=>[i,"birds, each watching seven"],restart:_,redo:"Regroup",peek:()=>({n:i,loose:T,bad:s.some(x=>!(x>=0&&x<=e))})}}var Up={};var qa=56,Op=["Prism","Drop","Lens","Block"],e_=(()=>{let n=(i,s,r,a,o)=>s*Math.exp(-.5*((i-r)*(i<r?a:o))**2),e=[],t=[0,0,0];for(let i=0;i<qa;i++){let s=400+290*(i+.5)/qa,r=n(s,.362,442,.0624,.0374)+n(s,1.056,599.8,.0264,.0323)+n(s,-.065,501.1,.049,.0382),a=n(s,.821,568.8,.0213,.0247)+n(s,.286,530.9,.0613,.0322),o=n(s,1.217,437,.0845,.0278)+n(s,.681,459,.0385,.0725),c=[3.2406*r-1.5372*a-.4986*o,-.9689*r+1.8758*a+.0415*o,.0557*r-.204*a+1.057*o].map(l=>Math.max(0,l+.02));c.forEach((l,f)=>{t[f]+=l}),e.push([s/1e3,c])}return e.map(([i,s])=>[1.385+.0345/(i*i),s.map((r,a)=>r/t[a])])})();function Bp(n){let e=1,t=1,i=1,s=0,r=[.5,.5],a=.12,o=1,c=0,l=null,f=!0,m=null,u=null,d=null,v=null,I=null,g=0,h=[],b=!1,C=null,E=qa*(n.preview?14:22)*7;function T(){let _=o;if(b=!1,s===0){let y=_*.27;h=[0,1,2].map(x=>[Math.cos(-Math.PI/2+x*2.0944)*y,Math.sin(-Math.PI/2+x*2.0944)*y])}else if(s===3){let y=_*.105,x=_*.25;h=[[-y,-x],[y,-x],[y,x],[-y,x]]}else if(s===1)b=!0,h=Array.from({length:120},(y,x)=>{let S=x/120*6.2832;return[Math.cos(S)*_*.21,Math.sin(S)*_*.21]});else{b=!0;let y=_*.4,x=_*.25,S=Math.sqrt(y*y-x*x),p=Math.asin(x/y);h=[];for(let w=0;w<60;w++){let P=-p+2*p*w/60;h.push([Math.cos(P)*y-S,Math.sin(P)*y])}for(let w=0;w<60;w++){let P=-p+2*p*w/60;h.push([S-Math.cos(P)*y,-Math.sin(P)*y])}}}function R(_,y,x,S){let p=1e9,w=0,P=0,D=Math.cos(a),F=Math.sin(a),N=h.length,k=(_-r[0]*e)*D+(y-r[1]*t)*F,B=-(_-r[0]*e)*F+(y-r[1]*t)*D,q=x*D+S*F,V=-x*F+S*D;for(let Z=0;Z<N;Z++){let X=h[Z],O=h[(Z+1)%N],W=O[0]-X[0],Y=O[1]-X[1],se=q*Y-V*W;if(Math.abs(se)<1e-9)continue;let re=((X[0]-k)*Y-(X[1]-B)*W)/se,fe=((X[0]-k)*V-(X[1]-B)*q)/se;if(re>.02&&re<p&&fe>=0&&fe<=1)if(p=re,b&&s===1)w=X[0]+W*fe,P=X[1]+Y*fe;else if(b){let be=o*.4,ye=Math.sqrt(be*be-(o*.25)**2),pe=Z<60?1:-1;w=X[0]+W*fe+pe*ye,P=X[1]+Y*fe}else w=Y,P=-W}if(p>1e8)return null;let G=Math.hypot(w,P);return w/=G,P/=G,[p,w*D-P*F,w*F+P*D]}function L(){let _=m.attributes.position.array,y=m.attributes.color.array,x=m.attributes.side.array,S=E/qa/7,p=o*(s===0?.02:s===3?.03:.2),w=s===0||s===3?o*.0042:o*.0032,P=0,D=e+t,F=t*(n.preview||t>e?.5:.52),N=(k,B,q,V,G,Z)=>{if(P>=E)return;let X=q-k,O=V-B,W=Math.hypot(X,O)||1,Y=-O/W*w,se=X/W*w;for(let re=0;re<4;re++){let fe=re<2,be=re%2?1:-1,ye=P*4+re;_[ye*3]=(fe?k:q)+Y*be,_[ye*3+1]=(fe?B:V)+se*be,x[ye]=be;for(let pe=0;pe<3;pe++)y[ye*3+pe]=G[pe]*Z}P++};for(let k=0;k<S;k++){let B=((k+.5)/S-.5)*p,q=Math.exp(-1.6*((k+.5)/S*2-1)**2)*21/S;for(let V=0;V<qa;V++){let[G,Z]=e_[V],X=[[-20,F+B+((V*7+k*3)%11/11-.5)*p/S,1,0,q,!1,0]];for(;X.length;){let[O,W,Y,se,re,fe,be]=X.pop(),ye=R(O,W,Y,se);if(!ye){N(O,W,O+Y*D,W+se*D,Z,re);continue}let pe=O+Y*ye[0],ve=W+se*ye[0];if(N(O,W,pe,ve,Z,re*(fe?.75:1)),be>4)continue;let[,me,_e]=ye,Ee=-(Y*me+se*_e);Ee<0&&(me=-me,_e=-_e,Ee=-Ee);let oe=fe?G:1/G,Q=oe*oe*(1-Ee*Ee),we=Y+2*Ee*me,$=se+2*Ee*_e;if(Q>=1){X.push([pe,ve,we,$,re,fe,be+1]);continue}let Fe=Math.sqrt(1-Q),Ne=fe?G:1,H=fe?1:G,U=((Ne*Ee-H*Fe)/(Ne*Ee+H*Fe))**2,j=((Ne*Fe-H*Ee)/(Ne*Fe+H*Ee))**2,ne=(U+j)/2;re*ne>q*.018&&X.push([pe,ve,we,$,re*ne*.6,fe,be+1]),X.push([pe,ve,oe*Y+(oe*Ee-Fe)*me,oe*se+(oe*Ee-Fe)*_e,re*(1-ne),!fe,be+1])}}}g=P,m.setDrawRange(0,P*6);for(let k of["position","color","side"])m.attributes[k].needsUpdate=!0}function M(_){if(I===_)return;I=_,m=new vn,m.setAttribute("position",new xn(new Float32Array(E*12),3)),m.setAttribute("color",new xn(new Float32Array(E*12),3)),m.setAttribute("side",new xn(new Float32Array(E*4),1));let y=new Uint32Array(E*6);for(let P=0;P<E;P++)y.set([P*4,P*4+1,P*4+2,P*4+2,P*4+1,P*4+3],P*6);m.setIndex(new xn(y,1));let x={value:new tt(1,1)};u=new Wt;let S=new ft(m,new bt({depthTest:!1,depthWrite:!1,side:dn,transparent:!0,blending:vs,blendEquation:yi,blendSrc:_i,blendDst:_i,uniforms:{size:x},vertexShader:"attribute vec3 color;attribute float side;uniform vec2 size;varying vec3 c;varying float s;void main(){c=color;s=side;gl_Position=vec4(position.x/size.x*2.-1.,1.-position.y/size.y*2.,0.,1.);}",fragmentShader:"varying vec3 c;varying float s;void main(){float k=1.-s*s;gl_FragColor=vec4(c*k*k*1.5,1.);}"}));S.frustumCulled=!1,u.add(S),v=new At(8,8,{type:St,depthBuffer:!1,generateMipmaps:!0,minFilter:pn});let p={L:{value:v.texture},size:x,at:{value:new ie},S:{value:1},kind:{value:0},px:{value:1}};d=new Wt,d.u=p;let w=new ft(new $t(2,2),new bt({depthTest:!1,depthWrite:!1,blending:Gt,uniforms:p,vertexShader:"varying vec2 q;void main(){q=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`precision highp float;varying vec2 q;uniform sampler2D L;uniform vec2 size;uniform vec3 at;uniform float S,kind,px;
      float hash(vec2 p){vec3 a=fract(vec3(p.xyx)*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
      float glass(vec2 p){p-=at.xy;float c=cos(at.z),s=sin(at.z);p=vec2(p.x*c+p.y*s,-p.x*s+p.y*c);if(kind<.5){float d=-1e9;for(int i=0;i<3;i++){float b=float(i)*2.0944+1.5708;d=max(d,dot(p,vec2(cos(b),sin(b)))-S*.135);}return d;}if(kind<1.5)return length(p)-S*.21;if(kind<2.5){float R=S*.40,o=sqrt(R*R-S*S*.0625);return max(length(p+vec2(o,0))-R,length(p-vec2(o,0))-R);}vec2 e=abs(p)-vec2(S*.105,S*.25);return max(e.x,e.y);}
      void main(){vec2 p=vec2(q.x,1.-q.y)*size;vec3 c=texture2D(L,q).rgb,g=vec3(0);for(int i=0;i<4;i++){float l=float(i)+3.+log2(1./px);vec2 o=exp2(l)*.35/(size/px);g+=(textureLod(L,q+o*vec2(1.,.4),l).rgb+textureLod(L,q+o*vec2(-.4,1.),l).rgb+textureLod(L,q-o*vec2(1.,.4),l).rgb+textureLod(L,q-o*vec2(-.4,1.),l).rgb)*.25*(i==0?.05:i==1?.045:i==2?.04:.035);}c+=g;
       float d=glass(p),e=S*.0016+px*.5,in0=smoothstep(px*.7,-px*.7,d);vec2 n=vec2(glass(p+vec2(e,0))-glass(p-vec2(e,0)),glass(p+vec2(0,e))-glass(p-vec2(0,e)))/(2.*e);float rim=exp(min(d,0.)/(S*.0055)),mid=exp(min(d,0.)/(S*.05)),top=max(dot(n,normalize(vec2(-.5,-.85))),0.),low=max(dot(n,normalize(vec2(.6,.8))),0.);
       vec3 base=vec3(.0042,.0044,.0050)+vec3(.010,.0105,.012)*exp(-dot(q-vec2(.42,.62),q-vec2(.42,.62))*2.6);vec2 o=p-at.xy-vec2(S*.035,S*.05);base*=mix(.45,1.,smoothstep(-S*.02,S*.09,glass(p-vec2(S*.03,S*.045))));
       base=mix(base,vec3(.0125,.0135,.0155)+vec3(.030,.033,.037)*mid*(.3+top*1.5+low*.5)+vec3(.55,.58,.62)*rim*(.05+.75*top*top+.30*low*low),in0);c+=base;c*=1.25;c=c*(2.51*c+.03)/(c*(2.43*c+.59)+.14);gl_FragColor=vec4(pow(clamp(c,0.,1.),vec3(1./2.2))+(hash(gl_FragCoord.xy)-.5)/255.,1.);}`}));w.frustumCulled=!1,d.add(w),f=!0}let A=_=>{s=_,T(),a=[.12,0,0,.5][_],r=[e>t?.42:.44,.5],_===0&&(r[1]=.5+o*.045/t),f=!0};return{size(_,y,x){e=_,t=y,i=x,o=Math.min(e*1.05,t)*(n.preview?1.25:1.05),o=Math.min(o,e*1.5),A(s),I=null,v?.dispose(),m?.dispose()},step(_){c+=_,n.preview&&(a+=((C===null?.12+Math.sin(c*.42)*.24:C)-a)*(C===null?Math.min(1,_*2):Math.min(1,_*7)),f=!0)},draw(_){let y=Math.round(e*i),x=Math.round(t*i),S=Ni(y,x);if(!S){_.fillStyle="#0b0c0d",_.fillRect(0,0,e,t),n.preview||(_.fillStyle="#c9ccce",_.font='400 18px "Inter Tight",system-ui,sans-serif',_.textAlign="center",_.fillText("This piece needs 3D graphics,",e/2,t/2-12),_.fillText("and this browser has them off.",e/2,t/2+12),_.textAlign="left");return}if(M(S),n.preview&&!Ss(S,[[d,null],[u,v]]))return;let p=d.u;p.size.value.set(e,t),p.at.value.set(r[0]*e,r[1]*t,a),p.S.value=o,p.kind.value=s,p.px.value=1/i,(f||v.width!==y)&&(f=!1,v.setSize(y,x),L(),S.r.setRenderTarget(v),S.r.clear(),S.r.render(u,S.cam)),Ui(S,d,_,y,x,0,0,e,t)},look(_){C=(_/e-.5)*1.1},out(){C=null},down(_,y){let x=_-r[0]*e,S=y-r[1]*t;l=Math.hypot(x,S)<o*.09?["move",x,S]:["turn",Math.atan2(S,x)-a]},move(_,y){l&&(l[0]==="move"?r=[le((_-l[1])/e,.1,.9),le((y-l[2])/t,.15,.85)]:a=Math.atan2(y-r[1]*t,_-r[0]*e)-l[1],f=!0)},up(){l=null},key(_,y){if(!y)return;let x={ArrowLeft:-.05,ArrowRight:.05}[_];x&&(a+=x,f=!0)},read:()=>null,restart(){A(s)},dark:!0,more:()=>[[Op[(s+1)%4],()=>A((s+1)%4)]],dispose(){m?.dispose(),v?.dispose()},peek:()=>({used:g,MOST:E,kind:Op[s],a})}}function zp(n){let e=1,t=1,i=0,s,r,a=0,o=[],c=.5,l=.62,f=null,m=null,u=3,d=null,v=1,I=0,g=.012,h=()=>n.preview?2300:n.touch?4600:12e3;function b(){let T=Rt(u),R=()=>Math.sqrt(-2*Math.log(T()||1e-9))*Math.cos(6.2832*T());i=h(),s=new Float32Array(i*3),r=new Float32Array(i*3);let L=.45+T()*.5,M=T()<.5?1:-1,A=.3+T()*.24,_=1,y=_+L,x=1.5,S=Math.sqrt(2*y/x)*.94,p=Math.asin(le(A/x*1.5,0,.9))*M,w=-Math.cos(p)*S,P=Math.sin(p)*S;o=[{m:_,p:[-x*L/y,0,0],v:[-w*L/y,-P*L/y,0],r:.44},{m:L,p:[x*_/y,0,(T()-.5)*.2],v:[w*_/y,P*_/y,0],r:.3}];let D=[[T()*.7-.35,T()*6.28,M],[.5+T()*.9,T()*6.28,T()<.7?M:-M]];for(let F=0;F<i;F++){let N=F<i*.62?0:1,k=o[N],[B,q,V]=D[N],G=Math.min(k.r*1.25,k.r*(.1+.42*Math.sqrt(-Math.log(1-T()*.93)))),Z=T()*6.2832,X=Z-.62*Math.sin(2*(Z+6.5*G/k.r*V)),O=Math.sqrt(k.m*G*G/Math.pow(G*G+g,1.5))*V,W=Math.cos(X)*G,Y=Math.sin(X)*G,se=R()*.012,re=-Math.sin(X)*O,fe=Math.cos(X)*O,be=Math.cos(B),ye=Math.sin(B),pe=Math.cos(q),ve=Math.sin(q),me=(oe,Q,we)=>{let $=Q*be-we*ye,Fe=Q*ye+we*be;return[oe*pe-$*ve,oe*ve+$*pe,Fe]},_e=me(W,Y,se),Ee=me(re,fe,R()*.03);for(let oe=0;oe<3;oe++)s[F*3+oe]=k.p[oe]+_e[oe],r[F*3+oe]=k.v[oe]+Ee[oe]}a=0}function C(){if(d)return d;d=document.createElement("canvas"),d.width=d.height=16;let T=d.getContext("2d"),R=T.createRadialGradient(8,8,0,8,8,8);return R.addColorStop(0,"rgba(11,12,13,1)"),R.addColorStop(.45,"rgba(11,12,13,.85)"),R.addColorStop(1,"rgba(11,12,13,0)"),T.fillStyle=R,T.fillRect(0,0,16,16),d}let E=(T,R,L)=>{let M=T*Math.cos(c)-R*Math.sin(c),A=T*Math.sin(c)+R*Math.cos(c),_=Math.cos(l),y=Math.sin(l),x=A*y-L*_,S=A*_+L*y,p=1/(1+S*.16);return[e/2+M*v*p,t/2+x*v*p,S,p]};return{size(T,R){e=T,t=R,v=Math.min(e,t*1.25)*(n.preview?.5:.44),i!==h()&&b()},step(T){f||(c+=T*.05+I*T),I*=Math.exp(-T*2);let R=Math.min(T,.033)*.21,L=2,M=R/L;a+=T;for(let A=0;A<L;A++){let[_,y]=o,x=y.p[0]-_.p[0],S=y.p[1]-_.p[1],p=y.p[2]-_.p[2],w=x*x+S*S+p*p,P=1/Math.pow(w+.03,1.5),D=[0,1,2].map(O=>y.v[O]-_.v[O]),F=.55*Math.exp(-w*5.5);[x,S,p].forEach((O,W)=>{_.v[W]+=(O*P*y.m+D[W]*F*y.m/(_.m+y.m))*M,y.v[W]-=(O*P*_.m+D[W]*F*_.m/(_.m+y.m))*M});for(let O of o)for(let W=0;W<3;W++)O.p[W]+=O.v[W]*M;let[N,k,B]=_.p,[q,V,G]=y.p,Z=_.m*M,X=y.m*M;for(let O=0;O<i*3;O+=3){let W=s[O],Y=s[O+1],se=s[O+2],re=N-W,fe=k-Y,be=B-se,ye=q-W,pe=V-Y,ve=G-se,me=re*re+fe*fe+be*be+g,_e=ye*ye+pe*pe+ve*ve+g,Ee=Z/(me*Math.sqrt(me)),oe=X/(_e*Math.sqrt(_e));r[O]+=re*Ee+ye*oe,r[O+1]+=fe*Ee+pe*oe,r[O+2]+=be*Ee+ve*oe,s[O]=W+r[O]*M,s[O+1]=Y+r[O+1]*M,s[O+2]=se+r[O+2]*M}}a>(n.preview?30:75)&&(u++,b())},draw(T){let R=C(),L=n.preview?Math.max(.75,e*.003):n.touch?1:1.45,M=Math.cos(c),A=Math.sin(c),_=Math.cos(l),y=Math.sin(l),x=le((n.preview?30:75)-a,0,1)*le(a*1.5);T.globalAlpha=.62*x;for(let S=0;S<i*3;S+=3){let p=s[S],w=s[S+1],P=s[S+2],D=p*A+w*M,F=D*_+P*y,N=1/(1+F*.16),k=L*N*(.75+S%7*.09);T.drawImage(R,e/2+(p*M-w*A)*v*N-k,t/2+(D*y-P*_)*v*N-k,k*2,k*2)}T.globalAlpha=x,o.map((S,p)=>[...E(...S.p),p]).sort((S,p)=>p[2]-S[2]).forEach(([S,p,,w,P])=>Dt(T,P?"steel":"black",S,p,v*(P?.024:.031)*w)),T.globalAlpha=1},look(T,R){m&&(I=le(I-(T-m[0])/v*2.2,-2.4,2.4),l=le(l+(R-m[1])/v*.5,.2,1.3)),m=[T,R]},out(){m=null},down(T,R){f=[T,R],I=0},move(T,R){if(!f)return;let L=(T-f[0])/v;c-=L*1.6,I=-L*14,l=le(l+(R-f[1])/v*1.4,.05,1.5),f=[T,R]},up(){f=null,I=le(I,-2,2)},read:()=>[i.toLocaleString("en-US"),"stars"],restart(){u++,b()},redo:"New pair",peek:()=>({n:i,t:a,bad:s.some(T=>!(Math.abs(T)<1e4)),apart:Math.hypot(...[0,1,2].map(T=>o[0].p[T]-o[1].p[T]))})}}var t_="precision highp float;varying vec2 q;uniform sampler2D A,B;uniform vec2 px,asp;uniform float dt,k;",Hp={push:"uniform vec4 at;uniform vec3 what;void main(){vec2 d=(q-at.xy)*asp;vec4 c=texture2D(A,q);gl_FragColor=c+vec4(what,0.)*exp(-dot(d,d)/at.z);}",carry:"void main(){vec2 c=q-dt*texture2D(B,q).xy/asp;gl_FragColor=texture2D(A,c)/(1.+k*dt);}",curl:"void main(){float l=texture2D(A,q-vec2(px.x,0)).y,r=texture2D(A,q+vec2(px.x,0)).y,b=texture2D(A,q-vec2(0,px.y)).x,t=texture2D(A,q+vec2(0,px.y)).x;gl_FragColor=vec4((r-l-t+b)*.5,0,0,1);}",swirl:"void main(){float l=abs(texture2D(B,q-vec2(px.x,0)).x),r=abs(texture2D(B,q+vec2(px.x,0)).x),b=abs(texture2D(B,q-vec2(0,px.y)).x),t=abs(texture2D(B,q+vec2(0,px.y)).x),c=texture2D(B,q).x;vec2 f=vec2(t-b,l-r)*.5;f=f/(length(f)+1e-4)*k*c;gl_FragColor=vec4(texture2D(A,q).xy+f*dt,0,1);}",spread:"void main(){float l=texture2D(A,q-vec2(px.x,0)).x,r=texture2D(A,q+vec2(px.x,0)).x,b=texture2D(A,q-vec2(0,px.y)).y,t=texture2D(A,q+vec2(0,px.y)).y;vec2 c=texture2D(A,q).xy;if(q.x-px.x<0.)l=-c.x;if(q.x+px.x>1.)r=-c.x;if(q.y-px.y<0.)b=-c.y;if(q.y+px.y>1.)t=-c.y;gl_FragColor=vec4((r-l+t-b)*.5,0,0,1);}",press:"void main(){float l=texture2D(A,q-vec2(px.x,0)).x,r=texture2D(A,q+vec2(px.x,0)).x,b=texture2D(A,q-vec2(0,px.y)).x,t=texture2D(A,q+vec2(0,px.y)).x;gl_FragColor=vec4((l+r+b+t-texture2D(B,q).x)*.25,0,0,1);}",settle:"void main(){float l=texture2D(B,q-vec2(px.x,0)).x,r=texture2D(B,q+vec2(px.x,0)).x,b=texture2D(B,q-vec2(0,px.y)).x,t=texture2D(B,q+vec2(0,px.y)).x;gl_FragColor=vec4(texture2D(A,q).xy-vec2(r-l,t-b)*.5,0,1);}",fade:"void main(){gl_FragColor=texture2D(A,q)*k;}",look:`float hash(vec2 p){vec3 a=fract(vec3(p.xyx)*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}float thick(vec2 u){vec2 c=texture2D(A,u).xy;return 1.-exp(-(c.x+c.y)*1.3);}
   void main(){vec2 c=max(texture2D(A,q).xy,0.);float e=1.6;vec2 g=vec2(thick(q+vec2(px.x*e,0))-thick(q-vec2(px.x*e,0)),thick(q+vec2(0,px.y*e))-thick(q-vec2(0,px.y*e)));float sh=0.;for(int i=1;i<=6;i++)sh+=thick(q+vec2(-.010,.017)*float(i)*.6/vec2(asp.x,1.))*(1.-float(i)/7.);
   vec3 paper=vec3(.900,.900,.885)*(1.03-.10*length(q-vec2(.32,.72)));paper*=1.-.055*sh;vec3 col=paper*exp(-c.x*vec3(3.5,3.25,2.95)-c.y*vec3(.02,2.55,5.0));float lit=dot(g,normalize(vec2(-.55,.80)));col*=1.+clamp(-lit*1.5,-.35,.5);col+=vec3(1.,.99,.97)*.10*smoothstep(.02,.30,-lit)*smoothstep(.2,1.4,c.x+c.y);gl_FragColor=vec4(pow(clamp(col,0.,1.),vec3(1./2.2))+(hash(gl_FragCoord.xy)-.5)/255.,1.);}`};function Kr(n){let e=1,t=1,i=1,s=null,r=null,a=null,o=null,c=[],l=[],f=[],m=null,u=null,d=0,v=0,I=0,g=0,h=0,b=0,C=null,E=[],T=0,R=0,L=.016,M=null,A=null,_=(F,N)=>new At(F,N,{type:St,format:on,depthBuffer:!1,minFilter:mt,magFilter:mt,generateMipmaps:!1}),y=()=>{for(let F of[...c,...l,...f,m,u])F?.dispose();c=[],l=[],f=[],m=u=null};function x(){if(!o){o={};for(let F in Hp)o[F]=new bt({depthTest:!1,depthWrite:!1,blending:Gt,uniforms:{A:{value:null},B:{value:null},px:{value:new tt},asp:{value:new tt(1,1)},dt:{value:.016},k:{value:0},at:{value:new vt},what:{value:new ie}},vertexShader:"varying vec2 q;void main(){q=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:t_+Hp[F]});a=new ft(new $t(2,2),o.push),a.frustumCulled=!1,r=new Wt,r.add(a)}}function S(F){if(s===F&&c.length)return;y(),s=F;let N=n.preview?96:n.touch?128:176,k=n.preview?360:n.touch?640:1100,B=Math.min(e,t);d=Math.round(N*e/B),v=Math.round(N*t/B),I=Math.min(1800,Math.round(k*e/B)),g=Math.min(1800,Math.round(k*t/B)),c=[_(d,v),_(d,v)],f=[_(d,v),_(d,v)],m=_(d,v),u=_(d,v),l=[_(I,g),_(I,g)],x();for(let q of[...c,...l,...f])F.r.setRenderTarget(q),F.r.clear();if(n.preview)for(let q=0;q<260;q++)D(1/60),P(F,1/60)}function p(F,N,k,B,q,V,G=0){let Z=o[N],X=Z.uniforms;return a.material=Z,X.A.value=k.texture,X.B.value=B?B.texture:null,X.px.value.set(1/(N==="look"?I:d),1/(N==="look"?g:v)),X.asp.value.set(e/t,1),X.dt.value=V,X.k.value=G,q&&(F.r.setRenderTarget(q),F.r.render(r,F.cam)),X}function w(F,N,k,B,q,V,G,Z){let X=(O,W,Y)=>{let se=o.push.uniforms;se.at.value.set(N/e,1-k/t,Y,0),se.what.value.set(...W),p(F,"push",O[0],null,O[1],0),O.reverse()};X(c,[B/t,-q/t,0],V*V*1.9),G&&X(l,Z?[0,G,0]:[G,0,0],V*V)}function P(F,N){for(let k of E)w(F,...k);E=[],T>0&&(T-=N,p(F,"fade",l[0],null,l[1],N,.93),l.reverse()),p(F,"curl",c[0],null,m,N),p(F,"swirl",c[0],m,c[1],N,n.preview?9:13),c.reverse(),p(F,"spread",c[0],null,u,N),p(F,"fade",f[0],null,f[1],N,.8),f.reverse();for(let k=0;k<(n.touch||n.preview?14:22);k++)p(F,"press",f[0],u,f[1],N),f.reverse();p(F,"settle",c[0],f[0],c[1],N),c.reverse(),p(F,"carry",c[0],c[0],c[1],N,.16),c.reverse(),p(F,"carry",l[0],c[0],l[1],N,n.preview?.17:.05),l.reverse()}function D(F){if(h+=F,!(n.preview||R<1))return;let N=Math.min(e,t);for(let[k,B]of[[0,0],[1,0]]){let q=h*(.62+k*.17)+k*3.1,V=e/2+Math.cos(q)*e*.3,G=t/2+Math.sin(q*1.31+k)*t*.3,Z=-Math.sin(q)*N*.9+Math.cos(h*2.1+k)*N*.35,X=Math.cos(q*1.31+k)*N*.9+Math.sin(h*1.7+k)*N*.35;E.push([V,G,Z*.22,X*.22,.026,B?.15:.135,B])}}return{size(F,N,k){Math.abs(F-e)+Math.abs(N-t)>1&&y(),e=F,t=N,i=k},step(F){L=F,D(F)},draw(F){let N=Math.round(e*i),k=Math.round(t*i),B=Ni(N,k);if(!B){F.fillStyle="#ebebe8",F.fillRect(0,0,e,t),n.preview||Kt(F,"This one needs 3D graphics, which are off in this browser.",e/2,t/2,16,Ki,"center");return}x(),!(n.preview&&!Ss(B,M||=Object.keys(o).map(q=>{let V=new ft(a.geometry,o[q]),G=new Wt;return V.frustumCulled=!1,G.add(V),[G,q==="look"?null:A||=_(4,4)]})))&&(S(B),P(B,le(L,.004,.033)),p(B,"look",l[0],null,null,0),Ui(B,r,F,N,k,0,0,e,t))},down(F,N){R=1,C=[F,N];let k=Math.min(e,t);E.push([F,N,0,0,.04,.95,b])},move(F,N){let k=C;if(!k){if(!n.touch){R=Math.max(R,.5);let G=Kr.last;G&&E.push([F,N,(F-G[0])*5,(N-G[1])*5,.03,0,0]),Kr.last=[F,N]}return}let B=F-k[0],q=N-k[1],V=Math.min(12,Math.ceil(Math.hypot(B,q)/14));for(let G=1;G<=V;G++)E.push([k[0]+B*G/V,k[1]+q*G/V,B*13/V,q*13/V,.02,b?.55:.42,b]);C=[F,N]},up(){C=null},out(){Kr.last=null},read:()=>null,restart(){T=.9,R=1},redo:"Clean water",dispose(){if(y(),o)for(let F in o)o[F].dispose();a?.geometry.dispose(),o=null,Kr.last=null},peek:()=>({gw:d,gh:v,dw:I,color:b,any:R,live:c.length})}}var n_=Uint16Array.from({length:4097},(n,e)=>ni.toHalfFloat(e/1024));function Vp(n){let e=n.preview?92:n.touch?130:170,t=e*2+1,i=1,s=1,r=1,a=new Float32Array(t*t),o=new Float32Array(t*t),c=new Uint8Array(t*t),l=new Uint8Array(t*t),f=null,m=null,u=null,d=1,v=0,I=.42,g=.001,h=null,b=0,C=0,E=[],T=.42,R=null,L=0,M=new Uint8Array(t*t),A=[];for(let P=1;P<t-1;P++)for(let D=1;D<t-1;D++){let F=D-e,N=P-e;Math.max(Math.abs(F),Math.abs(N),Math.abs(F+N))<e-1&&(M[P*t+D]=1,A.push(P*t+D))}let _=Int32Array.from(A),y=[1,-1,t,-t,t-1,1-t];function x(){T=.36+Math.random()*.16,E=Array.from({length:5},()=>[le(T+(Math.random()-.5)*.3,.28,.72),Math.pow(10,-3.6+Math.random()*1.5)]),h=null,a.fill(0);for(let D of _)a[D]=E[0][0];let P=e*t+e;a[P]=1.2,d=1,v=0,L++,C=Math.random()*1.05}function S(){let P=E[Math.min(4,Math.floor(d/e*5.4))];I+=((h===null?P[0]:.3+h*.42)-I)*.02,g+=(P[1]-g)*.02;for(let F of _)l[F]=a[F]>=1?1:0;for(let F of _){let N=l[F]||l[F+1]||l[F-1]||l[F+t]||l[F-t]||l[F+t-1]||l[F-t+1]?1:0;c[F]=N,o[F]=N?0:a[F]}for(let F of _){let N=o[F],k=(M[F+1]?o[F+1]:I)+(M[F-1]?o[F-1]:I)+(M[F+t]?o[F+t]:I)+(M[F-t]?o[F-t]:I)+(M[F+t-1]?o[F+t-1]:I)+(M[F-t+1]?o[F-t+1]:I);a[F]=(c[F]?a[F]+g:0)+N+.5*(k/6-N)}let D=e*t+e;for(;d<e-2&&a[D+d+1]>=1;)d++}function p(P){if(u===P)return;u=P,f?.dispose(),f=new ii(new Uint16Array(t*t),t,t,Ea,St),f.minFilter=f.magFilter=mt;let D={T:{value:f},res:{value:new tt},c:{value:new ie},spin:{value:0},n:{value:t},sway:{value:0}},F=new ft(new $t(2,2),new bt({depthTest:!1,depthWrite:!1,blending:Gt,uniforms:D,vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`precision highp float;uniform sampler2D T;uniform vec2 res;uniform vec3 c;uniform float spin,n,sway;
      float hash(vec2 p){vec3 a=fract(vec3(p.xyx)*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
      float ice(vec2 p){float j=p.y*1.1547005,i=p.x-j*.5;return texture2D(T,(vec2(i,j)+n*.5)/n).r;}
      float high(vec2 p){float s=ice(p);return smoothstep(.72,1.12,s)*.75+.55*(1.-exp(-max(s-1.,0.)*1.15));}
      vec3 night(vec2 q){float d=length(q-vec2(-.35,.45));return mix(vec3(.056,.060,.067),vec3(.0068,.0075,.0090),smoothstep(0.,1.5,d));}
      void main(){vec2 s=gl_FragCoord.xy,q=(s-res*.5)/min(res.x,res.y)*2.;vec2 p=(s-c.xy)/c.z;float a=cos(spin),b=sin(spin);p=vec2(p.x*a-p.y*b,p.x*b+p.y*a);float e=max(.55,.8/c.z);
       float h=high(p),m=smoothstep(.25,.62,ice(p)>.0?smoothstep(.86,1.04,ice(p)):0.);vec2 g=vec2(high(p+vec2(e,0))-high(p-vec2(e,0)),high(p+vec2(0,e))-high(p-vec2(0,e)))/(2.*e);g=vec2(g.x*a+g.y*b,-g.x*b+g.y*a);
       vec3 nn=normalize(vec3(-g*2.6,1.)),bg=night(q),col=bg;float halo=0.;for(int i=1;i<=8;i++){float f=float(i)/8.;halo+=smoothstep(.8,1.05,ice(p*(1.-f*.05)-vec2(0.,0.)))*(1.-f);}
       if(m>0.){vec3 L=normalize(vec3(-.55,.70,.62)),V=vec3(0,0,1),H=normalize(L+V);float lit=dot(nn,L),edge=length(g);vec3 through=night(q+nn.xy*1.3)*2.3;vec3 col2=through+vec3(.38,.41,.45)*(.10+.45*h)*smoothstep(-.4,1.,lit)+vec3(.72,.78,.85)*smoothstep(.06,.62,edge)*.55*(.45+.55*smoothstep(-.5,.7,lit));
        col2+=vec3(1.,.985,.95)*(1.3*pow(max(dot(nn,H),0.),46.)*smoothstep(.02,.2,edge)+2.6*pow(max(dot(nn,normalize(vec3(-.62,.50,.60))),0.),180.))+vec3(1.)*.40*pow(max(dot(nn,normalize(vec3(.80,-.42,.42))),0.),26.);col=mix(bg,col2,m);}
       col=col*1.55;col=col*(2.51*col+.03)/(col*(2.43*col+.59)+.14);gl_FragColor=vec4(pow(clamp(col,0.,1.),vec3(1./2.2))+(hash(s)-.5)/255.,1.);}`}));F.frustumCulled=!1,m=new Wt,m.add(F),m.u=D,m.q=F}x();let w=n.preview;return{dark:!0,size(P,D,F){i=P,s=D,r=F},step(P){if(b+=P,d<e-3){let D=n.preview?2:n.touch?3:4;for(let F=0;F<D;F++)S();if(w){let F=performance.now();for(;performance.now()-F<7&&d<e*.6;)S();w=d<e*.6}}else v+=P,n.preview&&v>4.5&&x()},draw(P){let D=Math.round(i*r),F=Math.round(s*r),N=Ni(D,F);if(!N){P.fillStyle="#141517",P.fillRect(0,0,i,s),n.preview||Kt(P,"This one needs 3D graphics, which are off in this browser.",i/2,s/2,16,"#c9ccce","center");return}if(p(N),n.preview&&!Ss(N,[[m,null]]))return;let k=f.image.data;for(let G=0;G<a.length;G++)k[G]=n_[Math.min(4096,a[G]*1024)|0];f.needsUpdate=!0;let B=m.u,q=!n.preview&&s<500,V=(n.preview?.445:q?.42:i<s?.46:.43)*Math.min(i,s);B.res.value.set(D,F),B.c.value.set(D/2,F/2+(n.preview||q?0:6*r),V*r/e),B.spin.value=C+b*.035,Ui(N,m,P,D,F,0,0,i,s)},down(P,D){R=D,h=le(1-D/s)},move(P,D){R!==null&&(h=le(1-D/s))},up(){R=null},key(P,D){D&&(P==="ArrowUp"&&(h=le((h??.5)+.1)),P==="ArrowDown"&&(h=le((h??.5)-.1)))},read:()=>[(d/e*4).toFixed(1)+" mm",h===null?"across, falling through its own weather":`across, in ${h>.66?"damp":h>.33?"ordinary":"dry"} air`],restart:x,redo:"New flake",dispose(){f?.dispose(),m?.q.material.dispose(),m?.q.geometry.dispose()},peek:()=>({reach:d,R:e,count:L,wet:h,bad:a.some(P=>!(P>=0&&P<1e3))})}}var i_=[0,3,5,7,10],s_=n=>98*Math.pow(2,(i_[n%5]+12*Math.floor(n/5))/12);function Gp(n){let e=1,t=1,i=[],s=null,r=0,a=0,o=0,c=!0,l=null,f=null,m={x:.2,y:.3,vx:.33,vy:.21},u=0,d=n.preview?9:0;function v(){let b=d||le(Math.round(e/58),7,21),C=n.preview?e*.13:Math.max(26,e*.055);r=n.preview?t*.1:t>e?132:t<500?78:104,a=n.preview?t*.9:t-(t<500?46:74),i=Array.from({length:b},(E,T)=>({i:T,x:nt(C,e-C,b>1?T/(b-1):.5),a:new Float32Array(6),p:new Float32Array(6),s:nt(n.preview?3.2:4.4,1.5,T/(b-1||1)),heat:0,buf:null}))}function I(b,C,E){if(!(n.preview||!c))try{if(l||(l=new(window.AudioContext||window.webkitAudioContext),f=l.createDynamicsCompressor(),f.connect(l.destination)),l.state==="suspended"&&l.resume(),!b.buf){let M=l.sampleRate,A=s_(b.i),_=Math.round(M*3.2),y=Math.max(2,Math.round(M/A-.5)),x=l.createBuffer(1,_,M),S=x.getChannelData(0),p=new Float32Array(y),w=0;for(let D=0;D<y;D++)w+=(Math.random()*2-1-w)*.55,p[D]=w;let P=Math.pow(.001,1/(A*4.2));for(let D=0,F=0;D<_;D++){let N=(F+1)%y,k=p[F];S[D]=k*Math.min(1,(_-D)/(M*.3)),p[F]=(p[F]+p[N])*.5*P,F=N}b.buf=x}let T=l.createBufferSource(),R=l.createGain(),L=l.createBiquadFilter();if(T.buffer=b.buf,L.type="lowpass",L.frequency.value=900+5200*C+1800*Math.abs(E-.5),R.gain.value=.12+.42*C,T.connect(L),L.connect(R),l.createStereoPanner){let M=l.createStereoPanner();M.pan.value=le(b.x/e*2-1,-1,1)*.6,R.connect(M),M.connect(f)}else R.connect(f);T.start(),T.onended=()=>{T.disconnect(),R.disconnect()}}catch{c=!1}}function g(b,C,E){let T=le((C-r)/(a-r),.04,.96),R=le(E,.12,1),L=g.dir||1;for(let M=0;M<6;M++){let A=M+1;b.a[M]=b.a[M]*.4+L*R*2*Math.sin(A*Math.PI*T)/(A*A*Math.PI*Math.PI*T*(1-T)),b.p[M]=0}b.heat=1,u++,I(b,R,T)}function h(b,C,E){for(let T of i)if((b[0]-T.x)*(C[0]-T.x)<=0&&b[0]!==C[0]){let R=(T.x-b[0])/(C[0]-b[0]),L=b[1]+(C[1]-b[1])*R;L>r&&L<a&&(g.dir=Math.sign(C[0]-b[0]),g(T,L,E))}}return{size(b,C){e=b,t=C,v()},step(b){o+=b;for(let C of i){for(let E=0;E<6;E++)C.p[E]+=b*6.2832*(3.4+C.i*.42*9/Math.max(9,i.length))*(E+1),C.a[E]*=Math.exp(-b*(.75+E*.55));C.heat*=Math.exp(-b*1.3)}if(n.preview){let C=[m.x*e,m.y*t];m.x+=m.vx*b,m.y+=m.vy*b,(m.x<.06||m.x>.94)&&(m.vx*=-1,m.x=le(m.x,.06,.94)),(m.y<.2||m.y>.8)&&(m.vy*=-1,m.y=le(m.y,.2,.8)),h(C,[m.x*e,m.y*t],.75)}},draw(b){let C=Math.min(n.preview?e*.05:34,(i[1]?.x-i[0]?.x||60)*.62),E=34,T=(M,A,_)=>{let y=0;for(let x=0;x<6;x++)y+=M.a[x]*Math.sin((x+1)*Math.PI*A)*Math.cos(M.p[x]-_*(x+1));return y*C},R=(M,A,_,y)=>{b.beginPath();for(let x=0;x<=E;x++){let S=x/E,p=M.x+T(M,S,A)+_*(.4+Math.sin(Math.PI*S)),w=r+(a-r)*S+y;x?b.lineTo(p,w):b.moveTo(p,w)}};b.lineCap="butt",b.lineJoin="round";for(let M of i){let A=n.preview?5:9;for(let[_,y]of[[5,.045],[3,.06],[1.4,.08]])R(M,0,A*.7,A),b.strokeStyle=`rgba(12,13,18,${y})`,b.lineWidth=M.s*_,b.stroke()}for(let M of i){let A=le(M.heat),_=Math.abs(M.a[0])+Math.abs(M.a[1])>.02,y=[126,130,134].map(x=>Math.round(nt(x,9,A))).join();if(_)for(let x=1;x<=7;x++)R(M,x*.42,0,0),b.strokeStyle=`rgba(${y},${(.17*(1-x/8)).toFixed(3)})`,b.lineWidth=M.s,b.stroke();R(M,0,0,0),b.strokeStyle=`rgb(${y})`,b.lineWidth=M.s,b.stroke(),b.save(),b.translate(-M.s*.17,0),b.strokeStyle="rgba(255,255,255,.82)",b.lineWidth=M.s*.3,R(M,0,0,0),b.stroke(),b.restore()}let L=n.preview?t*.028:11;for(let M of[r,a]){let A=i[0].x-L*1.6,_=i[i.length-1].x+L*1.6;b.save(),b.shadowColor="rgba(12,13,18,.30)",b.shadowBlur=L*1.5*b.getTransform().a,b.shadowOffsetY=L*.8*b.getTransform().a;let y=b.createLinearGradient(0,M-L/2,0,M+L/2);y.addColorStop(0,"#4a4d51"),y.addColorStop(.22,"#1d1f21"),y.addColorStop(1,"#08090a"),b.fillStyle=y,b.beginPath(),b.roundRect?b.roundRect(A,M-L/2,_-A,L,L/2):b.rect(A,M-L/2,_-A,L),b.fill(),b.restore();for(let x of i)Dt(b,"steel",x.x,M,L*.62,-.25)}n.preview&&Dt(b,"steel",m.x*e,m.y*t,e*.034,.5)},down(b,C){s=[b,C,performance.now()];let E=null,T=16;for(let R of i)Math.abs(R.x-b)<T&&(T=Math.abs(R.x-b),E=R);E&&C>r&&C<a&&(g.dir=1,g(E,C,.55))},move(b,C){let E=performance.now();if(s){let T=Math.abs(b-s[0])/Math.max(6,E-s[2]);h(s,[b,C],.16+T*.3)}s=[b,C,E]},up(){n.touch&&(s=null)},out(){s=null},key(b,C){if(!C)return;let E={ArrowLeft:-1,ArrowRight:1}[b];E&&(this.at=le((this.at??(E>0?-1:i.length))+E,0,i.length-1),g(i[this.at],nt(r,a,.3),.6))},type(b){let C="asdfghjkl;qwertyuiop".indexOf(b.toLowerCase());return C<0||!i[C]?!1:(g(i[C],nt(r,a,.3),.6),!0)},read:()=>null,restart(){for(let b of i)b.a.fill(0)},redo:"Quiet",more:()=>[[c?"Sound off":"Sound on",()=>{c=!c}]],dispose(){l?.close?.(),l=null},peek:()=>({n:i.length,played:u,loud:c,state:l?.state,move:Math.max(...i.map(b=>Math.abs(b.a[0])))})}}function Wp(n){let e=1,t=1,i=n.preview?7:0,s=15,r=1,a=-1,o=null,c=1,l=[],f=10,m=0,u=1,d=n.preview?40:60,v=n.preview?14:22;function I(){s=n.preview||e<700?13:19;let h=n.preview?e*.1:Math.max(24,e*.07),b=(e-h*2)/(s-1);f=Math.min(b*.4,t*(n.preview?.045:.04)),l=Array.from({length:s},(T,R)=>h+R*b);let C=n.preview?t*.12:t>e?150:t<500?80:118,E=n.preview?t*.88:t-(t<500?52:84);m=(C+E)/2,u=(E-C)/2-f}let g=h=>{let b=(v+h)/d*6.28318,C=o?o[h]:c;return Math.cos(b*i)*C};return{size(h,b){e=h,t=b,I()},step(h){a<0&&(i+=h*r)},draw(h){let b=Math.max(1,f*.07);for(let C=0;C<s;C++)h.strokeStyle="rgba(12,13,18,.13)",h.lineWidth=b,h.beginPath(),h.moveTo(l[C],m-u),h.lineTo(l[C],m+u),h.stroke();for(let C=0;C<s;C++){let E=g(C);Dt(h,C===s>>1?"steel":"black",l[C],m+E*u,f,.35+.55*E*E)}},down(h,b){let C=0;for(let E=0;E<s;E++)Math.abs(l[E]-h)<Math.abs(l[C]-h)&&(C=E);a=C,o||(o=l.map(()=>c)),this.move(h,b)},move(h,b){if(a<0)return;let C=0;for(let L=0;L<s;L++)Math.abs(l[L]-h)<Math.abs(l[C]-h)&&(C=L);let E=le((b-m)/u,-1,1),T=Math.min(a,C),R=Math.max(a,C);i=0;for(let L=T;L<=R;L++)o[L]=E;a=C},up(){a=-1},read:()=>[Math.max(0,Math.ceil(d-i%d))+" s","until they line up again"],restart(){i=0,o=null,c=1},redo:"Line them up",more:()=>[[r===1?"Slow motion":"Normal speed",()=>{r=r===1?.3:1}]],peek:()=>({n:s,t:i,own:!!o})}}var nr={magnet:{make:tp,name:"Magnet",line:"Pull a drop of liquid through a maze.",hint:["Move the magnet to lead the liquid","Drag to lead the liquid"]},sling:{make:np,name:"Slingshot",line:"One push, then gravity takes over.",hint:["Drag back and let go","Drag back and let go"]},four:{make:sp,name:"Four in a row",line:"Against a computer that shows its thinking.",hint:["Yours are steel. Pick a wire","Yours are steel. Tap a wire"]},balance:{make:op,name:"Balance",line:"You balance one rod. It balances two.",hint:["Click, then move the mouse to keep the rod up","Drag left and right to keep the rod up"]},go:{make:wp,name:"Go",line:"First to capture a stone wins.",hint:["You are black. Surround a white stone","You are black. Surround a white stone"]},hockey:{make:bp,name:"Air hockey",line:"It works out where the puck will be.",hint:["Move the steel mallet","Drag to move the steel mallet"]},route:{make:Ep,name:"Shortest route",line:"One loop through every pin.",hint:["Click the pins one after another","Drag through the pins, one after another"]},mirrors:{make:Ap,name:"Light",line:"Turn the mirrors until it gets there.",hint:["Drag around a mirror to turn it. Light the white ball","Drag around a mirror to turn it. Light the white ball"]},drive:{make:cp,name:"Learning to drive",line:"They start with no idea what a road is.",hint:["Draw a loop to give them a new road","Draw a loop to give them a new road"]},walk:{make:mp,name:"Learning to walk",line:"One body, before and after practice.",hint:["Click a walker to push it","Tap a walker to push it"]},slime:{make:yp,name:"Slime mold",line:"No brain, and it still joins the food up.",hint:["Click to put down food, or to take it away","Tap to put down food, or to take it away"]},learn:{make:Mp,name:"Learning to draw",line:"Draw something and a network copies it.",hint:["Draw anything in the first square","Draw anything in the first square"]},write:{make:Cp,name:"Learning to write",line:"A tiny language model reads my essays.",hint:["Type a few letters and it carries on","Tap a letter to choose what comes next"]},bridge:{make:Ip,name:"Bridge",line:"It cuts away whatever isn\u2019t helping.",hint:["Drag the road, the steel supports or the white weights","Drag the road, the steel supports or the white weights"]},wind:{make:Pp,name:"Wind tunnel",line:"Tilt the wing, or draw your own.",hint:["Drag the wing to tilt it, or draw a shape","Drag the wing to tilt it, or draw a shape"]},market:{make:Lp,name:"Market",line:"Nobody sets the price.",hint:["Darker means more orders waiting at that price","Darker means more orders waiting at that price"]},water:{make:Fp,name:"Water",line:"Every bright line is sunlight, bent by the surface.",hint:["Move over the water, or drag a ball","Drag across the water, or drag a ball"]},coral:{make:Np,name:"Coral",line:"Two chemicals and one rule.",hint:["Draw to start it growing somewhere new","Draw to start it growing somewhere new"]},flock:{make:kp,name:"Flock",line:"Each bird watches the seven nearest.",hint:["You are the hawk. Move through them","You are the hawk. Drag through them"]},prism:{make:Bp,name:"Prism",line:"Glass bends every color differently.",hint:["Drag the edge of the glass to turn it, or the middle to move it","Drag the edge of the glass to turn it, or the middle to move it"]},ink:{make:Kr,name:"Ink",line:"Water, worked out sixty times a second.",hint:["Drag to pour ink, or stir without pressing","Drag to pour ink"]},snow:{make:Vp,name:"Snowflake",line:"Grown while you watch. Never the same twice.",hint:["Drag up for damper air, down for drier","Drag up for damper air, down for drier"]},strings:{make:Gp,name:"Strings",line:"Steel wire you can play.",hint:["Sweep across the wires. This one has sound","Swipe across the wires. This one has sound"]},pendulums:{make:Wp,name:"Pendulums",line:"They drift apart, then find each other again.",hint:["Drag across them to start them somewhere else","Drag across them to start them somewhere else"]},galaxies:{make:zp,name:"Galaxies",line:"Two meet, and hardly a star collides.",hint:["Drag to look around them","Drag to look around them"]}},r_=new Set(["water","ink","flock","strings","wind","prism","galaxies"]),Su=()=>Math.min(devicePixelRatio||1,2);function gc(n,e,t=Su()){let i=n.clientWidth,s=n.clientHeight;return!i||!s?!1:((n.width!==Math.round(i*t)||n.height!==Math.round(s*t))&&(n.width=Math.round(i*t),n.height=Math.round(s*t),e.size(i,s,t)),!0)}function bu(n,e,t=Su()){let i=n.getContext("2d");i.setTransform(t,0,0,t,0,0),i.clearRect(0,0,n.clientWidth,n.clientHeight),e.draw(i)}function qp({touch:n,reduced:e,onleave:t}){let i=R=>document.getElementById(R),s=[...document.querySelectorAll("[data-toy]")].map(R=>({id:R.dataset.toy,c:R.querySelector("canvas"),toy:null,on:!1,still:!1})),r=!1,a=null,o=0,c=0,l=new IntersectionObserver(R=>{for(let L of R){let M=s.find(A=>A.c===L.target);M.on=L.isIntersecting}},{rootMargin:"45% 0px"});for(let R of s)l.observe(R.c);let f=i("room"),m=i("floor"),u=f.querySelector(".gauge b"),d=f.querySelector(".gauge span"),v=f.querySelector(".say"),I=[i("extra"),i("extra2")],g="",h=0,b=(R,L)=>{clearTimeout(b.t),R&&(v.textContent=R),v.style.opacity=R?1:0,R&&L<5e4&&(b.t=setTimeout(()=>{v.style.opacity=0},L))},C=()=>{let R=a.toy.more?.()||[];I.forEach((L,M)=>{L.hidden=!R[M],R[M]&&L.textContent!==R[M][0]&&(L.textContent=R[M][0])})};function E(R){requestAnimationFrame(E);let L=Math.min(.05,(R-c)/1e3||.016);if(c=R,document.hidden)return;if(a){if(!gc(m,a.toy))return;a.toy.step(L),bu(m,a.toy);let y=a.toy.read(),x=y?y.join("|"):"";x!==g&&(g=x,u.textContent=y?y[0]:"",d.textContent=y?y[1]:""),C();return}if(r||!s.some(y=>y.on)||!Jd())return;o++;let M=!1,A=h>13?4:h>8?3:2,_=performance.now();s.forEach((y,x)=>{if(y.on){if(!y.toy){if(M)return;if(M=!0,y.toy=nr[y.id].make({preview:!0,touch:n}),gc(y.c,y.toy),e)for(let S=0;S<420;S++)y.toy.step(1/60);y.c.classList.add("ready")}if(e){let S=y.c.width;(!y.still||!y.c.clientWidth||Math.round(y.c.clientWidth*Su())!==S)&&(gc(y.c,y.toy),bu(y.c,y.toy),y.still=!0);return}!y.hot&&(o+x)%A||gc(y.c,y.toy)&&(y.toy.step(Math.min(.05,L*(y.hot?1:A))),bu(y.c,y.toy))}}),h+=(performance.now()-_-h)*.03}if(requestAnimationFrame(E),!n&&!e)for(let R of s){if(!r_.has(R.id))continue;let L=R.c.closest(".tile");L.addEventListener("pointermove",M=>{if(M.pointerType!=="mouse"||!R.toy)return;let A=R.c.getBoundingClientRect(),_=(M.clientX-A.left)/A.width*R.c.clientWidth,y=(M.clientY-A.top)/A.height*R.c.clientHeight;if(y>R.c.clientHeight){R.hot&&(R.hot=!1,R.toy.out?.());return}R.hot=!0,(R.toy.look||R.toy.move).call(R.toy,_,y)}),L.addEventListener("pointerleave",()=>{R.hot&&(R.hot=!1,R.toy?.out?.())})}let T=R=>{let L=m.getBoundingClientRect();return[R.clientX-L.left,R.clientY-L.top]};return m.addEventListener("pointerdown",R=>{!a||R.pointerType==="mouse"&&R.button||(m.setPointerCapture(R.pointerId),v.style.opacity!=="0"&&b.t&&b("",0),a.toy.down?.(...T(R)))}),m.addEventListener("pointermove",R=>{R.isPrimary&&a?.toy.move?.(...T(R))}),m.addEventListener("pointerup",R=>a?.toy.up?.(...T(R))),m.addEventListener("pointercancel",R=>a?.toy.up?.(...T(R))),m.addEventListener("pointerleave",()=>a?.toy.out?.()),addEventListener("keydown",R=>{if(a){if(R.key==="Escape")return t();if(!(R.target.closest("button")&&(R.key==="Enter"||R.key===" "))){if(R.key.length===1&&!R.ctrlKey&&!R.metaKey&&!R.altKey&&a.toy.type?.(R.key))return R.preventDefault();/^Arrow|^ $|^Enter$/.test(R.key)&&(R.preventDefault(),a.toy.key?.(R.key,!0))}}}),addEventListener("keyup",R=>a?.toy.key?.(R.key,!1)),i("redo").addEventListener("click",()=>a?.toy.restart()),i("exit").addEventListener("click",()=>t()),I.forEach((R,L)=>R.addEventListener("click",()=>a?.toy.more?.()[L]?.[1]())),{enter(R){let L=nr[R];this.exit(),f.hidden=!1,f.dataset.id=R,m.width=m.height=0;let M=L.make({preview:!1,touch:n,tell:b,get edge(){return u.parentElement.offsetLeft}});a={id:R,toy:M},f.setAttribute("aria-label",L.name),m.setAttribute("aria-label",`${L.name}. ${L.line} ${L.hint[n?1:0]}`),f.classList.toggle("dark",!!M.dark),i("redo").textContent=M.redo||"Restart",C(),g="",u.textContent=d.textContent="",b(L.hint[n?1:0],6e3),m.focus({preventScroll:!0})},exit(){a&&(a.toy.dispose?.(),a=null,f.hidden=!0,clearTimeout(b.t))},quiet(R){r=R},get id(){return a?.id},get toy(){return a?.toy},get tiles(){return s}}}var a_=new Yi(-1,1,1,-1,0,1),Eu=class extends vn{constructor(){super(),this.setAttribute("position",new sn([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new sn([0,2,0,0,2,0],2))}},o_=new Eu,xc=class{constructor(e){this._mesh=new ft(o_,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,a_)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Iu={};M0(Iu,{N:()=>Ft,PROVEN:()=>ir,R:()=>Za,SIZE:()=>Ya,descend:()=>Cu,makeLand:()=>Tu,newBall:()=>Au,step:()=>Ru});var ir=[1,2,3,4,7,8,11,12,13,18,20,22,23,25],Ya=160,Ft=512,Za=.55,vc=(n,e,t)=>Math.min(t,Math.max(e,n)),Xp=(n,e,t)=>{let i=vc((t-n)/(e-n),0,1);return i*i*(3-2*i)},$a=(n,e)=>{let t=Math.imul(n,374761393)+Math.imul(e,668265263)|0;return t=Math.imul(t^t>>>13,1274126177),((t^t>>>16)>>>0)/4294967296},l_=(n,e)=>{let t=Math.floor(n),i=Math.floor(e),s=n-t,r=e-i,a=s*s*s*(s*(s*6-15)+10),o=r*r*r*(r*(r*6-15)+10),c=$a(t,i),l=$a(t+1,i),f=$a(t,i+1),m=$a(t+1,i+1);return c+(l-c)*a+(f-c)*o+(c-l-f+m)*a*o},Xa=(n,e,t=3)=>{let i=0,s=.5,r=0;for(let a=0;a<t;a++)i+=s*l_(n,e),r+=s,s*=.5,n=n*2.02+13.7,e=e*2.02+7.1;return i/r},c_=n=>{let e=i=>$a(n*31+i,n*17+5)-.5,t=n%2?1:-1;return{o:n===1?0:n*37.7,basins:[[t*(16+e(1)*14),-30+e(2)*10,-7.6,13],[-t*(30+e(3)*8),-16+e(4)*14,-4.6,11],[t*(34+e(5)*6),10+e(6)*12,-4.4,10],[e(7)*24-6*t,6+e(8)*8,-3.6,9]]}};function h_(n,e,{o:t,basins:i}){let s=(Xa(n*.021+3+t,e*.021+8)-.5)*46,r=(Xa(n*.034+40+t,e*.034+2)-.5)*9,a=(e+.32*n+s+r)/23,o=a-Math.floor(a),l=(o<.68?Math.pow(o/.68,1.55):Math.pow(1-(o-.68)/.32,1.35))*(1.6+3.6*Xp(.3,.72,Xa(n*.03+21+t,e*.03+5,2)))+3.2*(Xa(n*.02+70+t,e*.02+30,2)-.5);for(let[m,u,d,v]of i)l+=d*Math.exp(-((n-m)**2+(e-u)**2)/(2*v*v));let f=Math.hypot(n,e);return l+15*Xp(50,82,f+(Xa(n*.03,e*.03,2)-.5)*16)}function u_(n){let e=Math.tan(.4712041884816754)*Ya/(Ft-1),t=.24;for(let i=0;i<70;i++){let s=0,r=i&1;for(let a=0;a<(Ft-1)*(Ft-1);a++){let o=r?(Ft-1)*(Ft-1)-1-a:a,c=o%(Ft-1),l=(o/(Ft-1)|0)*Ft+c,f=n[l]-n[l+1];if(f>e||f<-e){let m=(f-Math.sign(f)*e)*t*2;n[l]-=m,n[l+1]+=m,s++}if(f=n[l]-n[l+Ft],f>e||f<-e){let m=(f-Math.sign(f)*e)*t*2;n[l]-=m,n[l+Ft]+=m,s++}}if(s<40)break}}function Tu(n=1){let e=c_(n),t=new Float32Array(Ft*Ft),i=m=>(m/(Ft-1)-.5)*Ya;for(let m=0;m<Ft;m++)for(let u=0;u<Ft;u++)t[m*Ft+u]=h_(i(u),i(m),e);u_(t);let s=(m,u)=>{let d=vc((m/Ya+.5)*(Ft-1),0,Ft-1.001),v=vc((u/Ya+.5)*(Ft-1),0,Ft-1.001),I=d|0,g=v|0,h=d-I,b=v-g,C=g*Ft+I;return(t[C]*(1-h)+t[C+1]*h)*(1-b)+(t[C+Ft]*(1-h)+t[C+Ft+1]*h)*b},r=(m,u,d=.5)=>[(s(m+d,u)-s(m-d,u))/(2*d),(s(m,u+d)-s(m,u-d))/(2*d)],a=[0,0,1e9],o=[];for(let m=6;m<Ft-6;m+=1)for(let u=6;u<Ft-6;u+=1){let d=t[m*Ft+u];d<a[2]&&(a=[i(u),i(m),d]),d<=t[m*Ft+u-1]&&d<=t[m*Ft+u+1]&&d<=t[(m-1)*Ft+u]&&d<=t[(m+1)*Ft+u]&&o.push([i(u),i(m),d])}let c=Math.min(...o.filter(m=>Math.hypot(m[0]-a[0],m[1]-a[1])>16).map(m=>m[2])),l=Math.min(a[2]+1.15,c-.35),f=[0,0,-1e9];for(let m=-30;m<=-8;m+=.3)for(let u=28;u<=44;u+=.3){let d=s(m,u);d>f[2]&&Math.hypot(m,u)<47&&(f=[m,u,d])}return{H:t,h:s,grad:r,low:a,lows:o,dry:c,water:l,start:f}}var Au=n=>({x:n.start[0],z:n.start[1],y:n.start[2]+Za,vx:0,vz:0,vy:0,air:!1,head:0,wet:0,time:0});function Ru(n,e,t,i,s){e.time+=s,e.head+=t*2.1*s;let r=Math.sin(e.head),a=-Math.cos(e.head),o=14,[c,l]=n.grad(e.x,e.z),f=1+c*c+l*l,m=i>0?i*5.6:i*4.2;if(!e.air){e.vx+=(-o*c/f+r*m)*s,e.vz+=(-o*l/f+a*m)*s;let I=e.vx*-a+e.vz*r,g=1-Math.exp(-1.5*s);e.vx-=-a*I*g,e.vz-=r*I*g}let u=Math.exp(-(e.wet?2.4:e.air?.02:.3)*s);e.vx*=u,e.vz*=u,e.x+=e.vx*s,e.z+=e.vz*s;let d=Math.hypot(e.x,e.z);d>72&&(e.x*=72/d,e.z*=72/d,e.vx*=.9,e.vz*=.9);let v=n.h(e.x,e.z)+Za*.93;if(e.air)e.vy-=o*s,e.y+=e.vy*s,e.y<=v&&(e.land=Math.min(1,-e.vy/9),e.y=v,e.air=!1);else{let I=e.y-v,g=(v-e.y)/s;I>.05&&Math.hypot(e.vx,e.vz)>6?(e.air=!0,e.vy=vc(e.up||0,-2,3.2),e.y+=e.vy*s):(e.up=g,e.y=v)}if(!e.wet&&n.h(e.x,e.z)<n.water-.12&&e.y<n.water+Za&&(e.wet=e.time),e.wet){let I=n.water+Za*.1;e.y<I&&(e.y=I)}}function Cu(n){let[e,t]=n.start;e+=.4,t+=.6;let i=[[e,t]],s=0,r=0;for(let a=0;a<6e3;a++){let[o,c]=n.grad(e,t,.4);if(s=s*.9-o*.012,r=r*.9-c*.012,e+=s,t+=r,a%6===0&&i.push([e,t]),a>300&&Math.hypot(s,r)<2e-4)break}return{path:i,end:[e,t],above:n.h(e,t)-n.water}}var{SIZE:ts,N:En,R:sr}=Iu,Pu=new ie(.42,.2,-1).normalize(),jr=`
precision highp float;
uniform vec3 uSun,uSunC,uHor,uZen; uniform float uTime,uFog,uLow;
float h21(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
vec3 h33(vec2 p){ vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973)); q+=dot(q,q.yxz+33.33); return fract((q.xxy+q.yzz)*q.zyx); }
float vn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y); }
float fb(vec2 p){ return vn(p)*.5+vn(p*2.03+7.)*.25+vn(p*4.1+3.)*.125+vn(p*8.3+9.)*.0625; }
vec3 air(vec3 d,float s){ float y=max(d.y,0.); vec3 c=mix(uHor,uZen,pow(y,.6)); float veil=fb(d.xz/(y+.22)*.9+uTime*.006); return c*(.86+.3*veil)+uSunC*(.055*pow(s,5.)+.16*pow(s,40.)*(.6+.8*veil)); }
vec3 sky(vec3 d){ float s=max(dot(d,uSun),0.); return air(d,s)+uSunC*(.55*pow(s,500.)+3.*smoothstep(.99965,.9999,s)); }
vec3 mist(vec3 c,vec3 v,float d,float y){ vec3 f=normalize(vec3(v.x,max(v.y,0.)*.5+.015,v.z)); float low=exp(-max(y+4.,0.)*.16)*uLow; float a=1.-exp(-pow(d*uFog*(1.+.7*low),1.45)); return mix(c,air(f,max(dot(v,uSun),0.))*.97,a); }
vec2 huv(vec2 p){ return p/${ts.toFixed(1)}*${((En-1)/En).toFixed(8)}+.5; }`,$p="varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,1.,1.); }";function Yp(n,{reduced:e=!1,onEvent:t=()=>{}}={}){let i=new Ms({canvas:n,antialias:!1,powerPreference:"high-performance"});i.toneMapping=Wn,i.autoClear=!1;let s=new Wt,r=new gn(34,1,.12,400),a=new xc,o={uSun:{value:Pu},uSunC:{value:new gt(3.4,2.75,2.1)},uHor:{value:new gt(.66,.67,.68)},uZen:{value:new gt(.27,.3,.345)},uTime:{value:0},uFog:{value:.017},uLow:{value:1}},c=(De,Ge,rt={},ct={})=>new bt({vertexShader:De,fragmentShader:Ge,uniforms:{...o,...rt},...ct}),l=matchMedia("(pointer: coarse)").matches,f=null,m=new ii(new Uint16Array(En*En*4),En,En,on,St);m.minFilter=m.magFilter=mt;let u=1024,d=new At(u,u,{type:St,depthBuffer:!1,generateMipmaps:!0,minFilter:pn,anisotropy:8}),v=2048,I=new At(v,v,{depthBuffer:!1,generateMipmaps:!0,minFilter:pn,anisotropy:8}),g=c($p,jr+`varying vec2 vUv; uniform sampler2D uH;
    float H(vec2 p){ return texture2D(uH,huv(p)).r; }
    void main(){ vec2 p=(vUv-.5)*${ts.toFixed(1)}; float y=H(p); vec3 s=normalize(uSun); float vis=1.,t=.25; for(int i=0;i<90;i++){ vec3 q=vec3(p.x,y+.04,p.y)+s*t; if(abs(q.x)>79.||abs(q.z)>79.) break; vis=min(vis,.5+.5*(q.y-H(q.xz))/(t*.035+.03)); t+=.16+t*.045; }
      float ao=0.; for(int a=0;a<16;a++){ float an=(float(a)+.5)*.3927; vec2 d=vec2(cos(an),sin(an)); float hz=0.; for(int k=1;k<11;k++){ float r=float(k*k)*.16+.2; hz=max(hz,(H(p+d*r)-y)/r); } ao+=1.-hz/sqrt(1.+hz*hz); }
      gl_FragColor=vec4(smoothstep(0.,1.,vis),pow(ao/16.,1.25),0.,1.); }`,{uH:{value:m}},{depthTest:!1,depthWrite:!1}),h=(De,Ge)=>{a.material=De,i.setRenderTarget(Ge),a.render(i)},b=new ft(new Lr(300,48,24),c("varying vec3 d; void main(){ d=position; gl_Position=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.); }",jr+"varying vec3 d; void main(){ gl_FragColor=vec4(sky(normalize(d)),1.); }",{},{side:dn,depthWrite:!1,depthTest:!1}));b.renderOrder=-10,b.layers.enable(1),b.frustumCulled=!1,s.add(b);let C={uH:{value:m},uL:{value:d.texture},uT:{value:I.texture},uC:{value:new tt},uBall:{value:new ie},uWater:{value:0},uClip:{value:-1e3},uMap:{value:0},uAcc:{value:new gt("#0b0c0d")}},E=c(jr+"uniform sampler2D uH; uniform vec2 uC; varying vec3 vW; void main(){ vec2 p=position.xz+uC; vW=vec3(p.x,texture2D(uH,huv(clamp(p,-79.8,79.8))).r,p.y); gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.); }",jr+`
    uniform sampler2D uH,uL,uT; uniform vec3 uBall,uAcc; uniform float uWater,uClip,uMap; varying vec3 vW;
    const vec2 WD=vec2(.305,.952);
    float rq(vec2 p){ return dot(p,WD)*2.55+1.9*vn(p*.23)+.75*vn(p*.8+4.)+.12*vn(p*3.1); }
    float rip(vec2 p){ float q=rq(p)*6.2832; return sin(q+.75*sin(q+.4)); }
    void main(){ if(vW.y<uClip) discard; vec2 p=vW.xz; vec4 h=texture2D(uH,huv(p)); vec2 g=h.yz; vec3 V=cameraPosition-vW; float d=length(V); V/=d;
      vec4 li=texture2D(uL,p/${ts.toFixed(1)}+.5); float slope=length(g);
      // wind ripples, fading with distance and on the steep slip faces
      float fw=fwidth(rq(p)); float amp=(.35+.65*smoothstep(.3,.65,vn(p*.11+20.)))*(1.-smoothstep(.36,.52,slope))*(1.-smoothstep(.12,.42,fw)); float wet=1.-smoothstep(.06,.75,vW.y-uWater); amp*=1.-wet;
      float e=.022; float r0=rip(p); vec2 rg=vec2(rip(p+vec2(e,0))-r0,rip(p+vec2(0,e))-r0)/e*.0135*amp;
      // lumps and streaks between ripple and dune scale
      float e2=.05; float m0=fb(p*1.3); vec2 mg=vec2(fb((p+vec2(e2,0.))*1.3)-m0,fb((p+vec2(0.,e2))*1.3)-m0)/e2*.09*(1.-smoothstep(12.,60.,d));
      // the ball's track: a groove with raised sides
      vec2 tu=p/${ts.toFixed(1)}+.5; float te=.7/2048.; vec4 tk=texture2D(uT,tu); vec2 tg=vec2(texture2D(uT,tu+vec2(te,0.)).r-texture2D(uT,tu-vec2(te,0.)).r,texture2D(uT,tu+vec2(0.,te)).r-texture2D(uT,tu-vec2(0.,te)).r); float berm=tk.r<.45?1.:-1.;
      rg*=1.-smoothstep(.1,.5,tk.r)*.92; vec2 G=g+rg+mg*(1.-wet)+tg*berm*.55;
      vec3 n=normalize(vec3(-G.x,1.,-G.y));
      // grains, only where a pixel is smaller than a grain
      float px=fwidth(p.x)+fwidth(p.y); float near=1.-smoothstep(.006,.022,px); vec2 cell=floor(p*150.); vec3 r=h33(cell)-.5; vec3 ng=normalize(n+r*.55*near*(1.-wet*.6));
      vec3 S=uSun; float vis=li.r; vec3 bc=uBall-vW; float al=dot(bc,S); float off=length(bc-S*al); if(al>0.) vis*=smoothstep(${(sr*.86).toFixed(3)},${(sr*1.12).toFixed(3)}+al*.03,off+.001);
      float bl=max(length(bc),${(sr*1.001).toFixed(4)}); float occ=1.-clamp(dot(n,bc/bl),0.,1.)*${(sr*sr).toFixed(4)}/(bl*bl)*.96; float ao=li.g*occ*(1.-.35*smoothstep(.3,.9,tk.r));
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
      gl_FragColor=vec4(mist(col,-V,d,vW.y),1.); }`,C,{side:dn});function T(De,Ge,rt){let ct=[0,0,0],at=[],_t=Math.log(rt/.2+1)/De;for(let ge=1;ge<=De;ge++){let ke=.2*(Math.exp(_t*ge)-1);for(let Ye=0;Ye<Ge;Ye++){let Ke=Ye/Ge*Math.PI*2;ct.push(Math.cos(Ke)*ke,0,Math.sin(Ke)*ke)}}for(let ge=0;ge<Ge;ge++)at.push(0,1+(ge+1)%Ge,1+ge);for(let ge=0;ge<De-1;ge++)for(let ke=0;ke<Ge;ke++){let Ye=1+ge*Ge+ke,Ke=1+ge*Ge+(ke+1)%Ge;at.push(Ye,Ke,Ye+Ge,Ke,Ke+Ge,Ye+Ge)}let zt=new vn;return zt.setAttribute("position",new sn(ct,3)),zt.setIndex(at),zt}let R=new ft(l?T(170,260,150):T(380,640,150),E),L=new ft(T(64,96,150),E);R.frustumCulled=L.frustumCulled=!1,L.layers.set(1),s.add(R,L);let M=new At(2,2,{type:St,samples:4}),A=new gn,_=new Jt;A.matrixAutoUpdate=A.matrixWorldAutoUpdate=!1,A.layers.enable(2),A.layers.disable(0),A.layers.enable(1);let y={uH:{value:m},uM:{value:M.texture},uRes:{value:new tt},uHit:{value:new ie(0,0,-100)},uHasM:{value:0}},x=new ft(new $t(60,60,1,1).rotateX(-Math.PI/2),c("varying vec3 vW; void main(){ vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }",jr+`
    uniform sampler2D uH,uM; uniform vec2 uRes; uniform vec3 uHit; uniform float uHasM; varying vec3 vW;
    void main(){ vec2 p=vW.xz; float dep=vW.y-texture2D(uH,huv(p)).r; if(dep<=0.) discard; vec3 V=cameraPosition-vW; float d=length(V); V/=d;
      vec2 g=(vec2(vn(p*1.6+uTime*.35),vn(p*1.6+40.-uTime*.3))-.5)*.008+(vec2(vn(p*6.+uTime*.7),vn(p*6.+9.+uTime*.6))-.5)*.006; g*=smoothstep(60.,8.,d)*smoothstep(0.,.3,dep);
      vec2 q=p-uHit.xy; float l=length(q),t=uTime-uHit.z; g+=q/max(l,.01)*sin(l*7.-t*9.)*.07*exp(-l*.22-t*.55)*smoothstep(t*2.6+.6,t*2.6-.4,l);
      vec3 n=normalize(vec3(-g.x,1.,-g.y)); vec3 rf=reflect(-V,n); rf.y=abs(rf.y); float f=.03+.97*pow(1.-max(dot(n,V),0.),4.2);
      vec2 uv=gl_FragCoord.xy/uRes+g*vec2(.9,1.6); vec3 tm=vec3(0.); float tw=0.; for(int i=-4;i<=4;i++){ float k=float(i),wt=exp(-k*k*.14); tm+=min(texture2D(uM,uv+vec2(0.,k*.0032)).rgb,vec3(9.))*wt; tw+=wt; } vec3 m=mix(sky(rf),tm/tw,uHasM);
      vec3 col=mix(vec3(.010,.014,.017),m,clamp(f,.10,1.)); gl_FragColor=vec4(mist(col,-V,d,vW.y),smoothstep(0.,.10,dep)); }`,y,{transparent:!0}));x.layers.set(2),s.add(x);let S=new Vr(l?128:384,{type:St,generateMipmaps:!0,minFilter:pn}),p=new Dr(.2,400,S);p.layers.disable(0),p.layers.enable(1);let w=c("varying vec3 vN,vP,vO; void main(){ vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz; vO=position; vN=normalize(mat3(modelMatrix)*normal); gl_Position=projectionMatrix*viewMatrix*w; }",jr+`
    uniform samplerCube uCube; uniform float uVis; varying vec3 vN,vP,vO;
    void main(){ vec3 N=normalize(vN),O=normalize(vO); vec3 V=normalize(cameraPosition-vP),Rf=reflect(-V,N); float fr=pow(1.-max(dot(N,V),0.),5.);
      float dust=smoothstep(.2,.8,vn(O.xy*9.+O.z*7.))*.05; vec3 c=textureLod(uCube,Rf,.4+dust*20.).rgb*.95+textureLod(uCube,Rf,4.).rgb*.05; c*=mix(vec3(.93,.935,.945),vec3(1.),fr); c=mix(c,vec3(.10),dust);
      c+=uSunC*uVis*(9.*pow(max(dot(Rf,uSun),0.),2600.)+.12*pow(max(dot(Rf,uSun),0.),60.)); gl_FragColor=vec4(mist(c,-V,length(cameraPosition-vP),vP.y),1.); }`,{uCube:{value:S.texture},uVis:{value:1}},{side:dn}),P=new ft(new Lr(sr,128,96),w);P.layers.set(2),s.add(P,p),r.layers.enable(2);let D=new Wt,F=new Yi(-ts/2,ts/2,ts/2,-ts/2,-1,1),N={a:{value:new tt},b:{value:new tt},w:{value:.6},ch:{value:new ie(1,0,0)}},k=new ft(new $t(1,1),new bt({uniforms:N,depthTest:!1,blending:vs,blendEquation:ll,blendSrc:_i,blendDst:_i,vertexShader:"varying vec2 p; void main(){ vec4 q=modelMatrix*vec4(position,1.); p=q.xy; gl_Position=projectionMatrix*viewMatrix*q; }",fragmentShader:"uniform vec2 a,b; uniform float w; uniform vec3 ch; varying vec2 p; void main(){ vec2 d=b-a; float t=clamp(dot(p-a,d)/max(dot(d,d),1e-6),0.,1.); float l=length(p-a-d*t); gl_FragColor=vec4(ch*(1.-smoothstep(w*.12,w,l)),1.); }"}));k.frustumCulled=!1,D.add(k);function B(De,Ge,rt,ct,at,_t){N.a.value.set(De,Ge),N.b.value.set(rt,ct),N.w.value=at,N.ch.value.set(_t?0:1,_t?1:0,0),k.position.set((De+rt)/2,(Ge+ct)/2,0),k.scale.set(Math.abs(rt-De)+at*2.2,Math.abs(ct-Ge)+at*2.2,1),i.setRenderTarget(I),i.render(D,F)}let q=(De,Ge)=>new bt({vertexShader:$p,fragmentShader:De,uniforms:Ge,depthTest:!1,depthWrite:!1,blending:Gt}),V=()=>({value:null}),G=()=>({value:new tt}),Z=q(`varying vec2 vUv; uniform sampler2D c,dep; uniform vec2 px; uniform float focus,ap,mx,st; float lz(vec2 u){ float d=texture2D(dep,u).r; return 48./(400.-d*399.88); } float coc(float z){ return clamp(abs(1.-focus/z)*ap,0.,1.)*mx; }
    void main(){ float cz=lz(vUv),cs=coc(cz); vec3 col=texture2D(c,vUv).rgb; float tot=1.,r=st,a=0.; for(int i=0;i<140;i++){ if(r>=mx) break; vec2 u=vUv+vec2(cos(a),sin(a))*px*r; vec3 s=min(texture2D(c,u).rgb,vec3(7.)); float z=lz(u),k=coc(z); if(z>cz) k=min(k,cs*2.); float m=smoothstep(r-.5,r+.5,k); col+=mix(col/tot,s,m); tot+=1.; a+=2.39996323; r+=st/r; } gl_FragColor=vec4(col/tot,1.); }`,{c:V(),dep:V(),px:G(),focus:{value:8},ap:{value:1},mx:{value:9},st:{value:.8}}),X=q("varying vec2 vUv; uniform sampler2D c; void main(){ vec3 v=min(texture2D(c,vUv).rgb,vec3(8.)); float l=max(v.r,max(v.g,v.b)); gl_FragColor=vec4(v*smoothstep(.95,2.2,l),1.); }",{c:V()}),O=q("varying vec2 vUv; uniform sampler2D c; uniform vec2 d; void main(){ vec3 s=vec3(0.); float w=0.; for(int i=-12;i<=12;i++){ float g=exp(-float(i*i)/52.); s+=texture2D(c,vUv+d*float(i)).rgb*g; w+=g; } gl_FragColor=vec4(s/w,1.); }",{c:V(),d:G()}),W=q(`varying vec2 vUv; uniform sampler2D c,bl; uniform float t,asp,expo; float h(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
    vec3 film(vec3 x){ return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.); }
    void main(){ vec2 d=vUv-.5; vec2 o=d*dot(d,d)*.002; vec3 k=vec3(texture2D(c,vUv+o).r,texture2D(c,vUv).g,texture2D(c,vUv-o).b)+texture2D(bl,vUv).rgb*.16; k=film(k*expo); float lu=dot(k,vec3(.3,.6,.1)); k=mix(vec3(lu),k,1.12); k=mix(k,k*k*(3.-2.*k),.42); k*=1.-.26*smoothstep(.25,.95,length(d*vec2(min(asp,1.7)/1.7,1.)*1.25)); k=mix(k*12.92,1.055*pow(max(k,vec3(1e-5)),vec3(1./2.4))-.055,step(vec3(.0031308),k)); k+=(h(gl_FragCoord.xy+fract(t)*97.)-.5)*.014; gl_FragColor=vec4(k,1.); }`,{c:V(),bl:V(),t:{value:0},asp:{value:1},expo:{value:.9}}),Y=[[2,.8,9],[1.5,.9,8],[1.2,1.1,7],[1,1.5,6],[.72,2.2,4]],se=l?2:devicePixelRatio>1.4?1:0,re=se,fe=1,be=1,ye,pe,ve,me,_e=tu(Y.length-se,De=>{re=se+De,Ee()});function Ee(){if(fe=n.clientWidth,be=n.clientHeight,!fe||!be)return;let[De,Ge,rt]=Y[re],ct=Math.min(devicePixelRatio||1,De),at=Math.round(fe*ct),_t=Math.round(be*ct);i.setPixelRatio(1),i.setSize(at,_t,!1),[ye,pe,ve,me].forEach(ge=>ge?.dispose()),ye=new At(at,_t,{type:St,samples:4,depthTexture:new Pi(at,_t,Xn)});let zt={type:St,depthBuffer:!1};pe=new At(at,_t,zt),ve=new At(at>>2,_t>>2,zt),me=ve.clone(),M.setSize(at>>1,_t>>1),Z.uniforms.px.value.set(1/at,1/_t),Z.uniforms.mx.value=rt*ct,Z.uniforms.st.value=Ge*Math.max(1,ct*.8),W.uniforms.asp.value=fe/be,r.aspect=fe/be,Ae=!0}let oe,Q=[],we=null,$=0,Fe="watch",Ne=0,H=0,U=0,j=0,ne=[0,0],ue=new Vn,Me=new Vn,Te=new ie,ce=[0,0],de=[0,0],Pe=[0,0],ze=[0,0];function Ie(De){if(De!==$){$=De,f=Tu(De);let Ge=m.image.data,rt=ni.toHalfFloat,ct=2*ts/(En-1),at=rt(1);for(let _t=0;_t<En;_t++)for(let zt=0;zt<En;zt++){let ge=_t*En+zt,ke=Math.max(0,zt-1),Ye=Math.min(En-1,zt+1),Ke=Math.max(0,_t-1),_n=Math.min(En-1,_t+1);Ge[ge*4]=rt(f.H[ge]),Ge[ge*4+1]=rt((f.H[_t*En+Ye]-f.H[_t*En+ke])/ct),Ge[ge*4+2]=rt((f.H[_n*En+zt]-f.H[Ke*En+zt])/ct),Ge[ge*4+3]=at}m.needsUpdate=!0,h(g,d),we=null,x.position.set(f.low[0],f.water,f.low[1]),C.uWater.value=f.water}i.setRenderTarget(I),i.setClearColor(0,1),i.clear(),oe=Au(f),ne=[oe.x,oe.z],Q=[ne],y.uHit.value.z=-100,C.uMap.value=0,j=0,U=0,ue.identity().setFromEuler(new Ii(.5,.35,.2))}let Re=new ie,qe=new ie,$e=new ie,je=new ie,K=new ie,Ae=!0,he=34,Se=0,Ce=[0,0],xe=[0,0],Ze={x:.36,y:-.34,d:8.4},Xe={watch(){let De=-.2+ze[0]*.045+(Ne-.5)*.22,Ge=fe<be*.9;$e.set(oe.x+Math.sin(De)*Ze.d,oe.y+.22-ze[1]*.1,oe.z+Math.cos(De)*Ze.d),je.set(oe.x,oe.y+.35,oe.z),he=Ge?40:30,xe=fe<be*1.4?[0,fe>420?.26:Ge?.1:.42]:[Ze.x,Ze.y],Z.uniforms.ap.value=1.5},play(De){let Ge=Math.hypot(oe.vx,oe.vz),rt=oe.head-Se;rt=Math.atan2(Math.sin(rt),Math.cos(rt)),Se+=rt*(1-Math.exp(-3.6*De));let ct=5.4+Ge*.12;$e.set(oe.x-Math.sin(Se)*ct,oe.y+1.75+Ge*.03,oe.z+Math.cos(Se)*ct),je.set(oe.x+Math.sin(Se)*3.4,oe.y+.55,oe.z-Math.cos(Se)*3.4),he=(fe<be?58:46)+Ge*.75,xe=[0,0],Z.uniforms.ap.value=.85},win(){let De=.4+(H-U)*.1;$e.set(oe.x+Math.sin(De)*8.5,f.water+1.5,oe.z+Math.cos(De)*8.5),je.set(oe.x,f.water+.5,oe.z),he=fe<be?56:42,xe=[0,.08],Z.uniforms.ap.value=.8},map(){let De=(f.start[0]+f.low[0])/2,Ge=(f.start[1]+f.low[1])/2,rt=fe<be,ct=f.low[0]-f.start[0],at=f.low[1]-f.start[1],_t=Math.hypot(ct,at);ct/=_t,at/=_t,rt||([ct,at]=[-at,ct]),ct*Pu.x+at*Pu.z<0&&(ct=-ct,at=-at);let zt=Q.reduce((ke,Ye)=>Math.max(ke,Math.hypot(Ye[0]-De,Ye[1]-Ge)),_t/2)+7,ge=zt*2.35;$e.set(De-ct*ge*.62,ge*.78,Ge-at*ge*.62),je.set(De,-3,Ge),he=46,xe=rt?[0,.3]:[fe<1100?.3:.16,.1],Z.uniforms.ap.value=0}};function It(De){let Ge=Fe;Xe[Ge](De);let rt=Ae?1:1-Math.exp(-(Ge==="play"?7:Ge==="map"?1.5:2.2)*De);Re.lerp($e,rt),qe.lerp(je,rt),r.fov+=(he-r.fov)*(Ae?1:1-Math.exp(-3*De)),Ce[0]+=(xe[0]-Ce[0])*rt,Ce[1]+=(xe[1]-Ce[1])*rt;let ct=Math.max(f.h(Re.x,Re.z),f.water)+.42;Re.y<ct&&(Re.y=ct),r.position.copy(Re),r.lookAt(qe),r.setViewOffset(fe,be,-Ce[0]*fe/2,Ce[1]*be/2,fe,be),r.updateMatrixWorld();let at=Fe==="map"?1:0,_t=Ae?1:1-Math.exp(-1.6*De);o.uFog.value+=((at?.0032:Ge==="watch"?.0115:.0195)-o.uFog.value)*_t,o.uLow.value+=((at?0:1)-o.uLow.value)*_t,C.uMap.value+=(at-C.uMap.value)*_t;let zt=Math.max(1,K.copy(P.position).applyMatrix4(r.matrixWorldInverse).z*-1);Z.uniforms.focus.value+=(zt-Z.uniforms.focus.value)*(Ae?1:1-Math.exp(-6*De)),Ae=!1}function dt(De){if(H+=De,ze[0]+=(Pe[0]-ze[0])*Math.min(1,De*2.5),ze[1]+=(Pe[1]-ze[1])*Math.min(1,De*2.5),Fe==="play"||Fe==="win"||Fe==="map"){let Ge=Math.max(1,Math.round(De*240)),rt=De/Ge,ct=Fe!=="play",at=1-Math.exp(-9*De);de[0]+=((ct?0:ce[0])-de[0])*at,de[1]+=((ct?0:ce[1])-de[1])*at;let _t=oe.x,zt=oe.z;for(let Ke=0;Ke<Ge;Ke++)Ru(f,oe,de[0],de[1],rt);ct&&(oe.time=oe.wet);let ge=oe.x-_t,ke=oe.z-zt,Ye=Math.hypot(ge,ke);if(Ye>1e-5&&(Te.set(ke,0,-ge).normalize(),Me.setFromAxisAngle(Te,Ye/sr),ue.premultiply(Me)),oe.land&&(t("land",oe.land),oe.land=0),!oe.air&&!oe.wet?Math.hypot(oe.x-ne[0],oe.z-ne[1])>.12&&(B(ne[0],ne[1],oe.x,oe.z,.5),ne=[oe.x,oe.z],Q.push(ne)):ne=[oe.x,oe.z],oe.wet&&Fe==="play"&&(Fe="win",U=H,y.uHit.value.set(oe.x,oe.z,o.uTime.value),we=we||Cu(f),t("win",{time:oe.wet,above:we.above})),Fe==="map"&&we&&j<we.path.length-1)for(let Ke=0;Ke<Math.ceil(we.path.length/90)&&j<we.path.length-1;Ke++,j++)B(...we.path[j],...we.path[j+1],.55,!0)}P.position.set(oe.x,oe.y,oe.z),P.quaternion.copy(ue),C.uBall.value.copy(P.position)}function an(De){if(b.position.set(0,0,0),C.uC.value.set(P.position.x,P.position.z),(re<3||De%3===0)&&(P.visible=!1,x.visible=!0,y.uHasM.value=0,p.position.copy(P.position),p.update(i,s),P.visible=!0),Math.hypot(r.position.x-f.low[0],r.position.z-f.low[1])<55&&Fe!=="map"){let rt=f.water;_.set(1,0,0,0,0,-1,0,2*rt,0,0,1,0,0,0,0,1),A.matrixWorldInverse.multiplyMatrices(r.matrixWorldInverse,_),A.matrixWorld.multiplyMatrices(_,r.matrixWorld),A.projectionMatrix.copy(r.projectionMatrix),A.projectionMatrixInverse.copy(r.projectionMatrixInverse),y.uRes.value.set(ye.width,ye.height),x.visible=!1,C.uClip.value=rt-.03,A.layers.enable(0),A.layers.disable(1),i.setRenderTarget(M),i.clear(),i.render(s,A),x.visible=!0,C.uClip.value=-1e3,y.uHasM.value=1}C.uC.value.set(r.position.x,r.position.z),i.setRenderTarget(ye),i.clear(),i.render(s,r),Z.uniforms.c.value=ye.texture,Z.uniforms.dep.value=ye.depthTexture,h(Z,pe),X.uniforms.c.value=pe.texture,h(X,ve),O.uniforms.c.value=ve.texture,O.uniforms.d.value.set(1.5/ve.width,0),h(O,me),O.uniforms.c.value=me.texture,O.uniforms.d.value.set(0,1.5/ve.height),h(O,ve),W.uniforms.c.value=pe.texture,W.uniforms.bl.value=ve.texture,h(W,null)}let mn=!1,is=0,ss=0,ht=!0,tn=3,Zn=!1;function rs(De){if(Zn)return;requestAnimationFrame(rs);let Ge=(De-is)/1e3;if(is=De,!mn||!ht||document.hidden||!ye||e&&Fe==="watch"&&tn<=0)return;tn--;let rt=Math.min(.04,Ge||.016);o.uTime.value+=rt,W.uniforms.t.value=o.uTime.value,dt(rt),It(rt),an(ss++),ss>40&&_e(Ge)}let zi=new ResizeObserver(()=>{Ee(),tn=3});return zi.observe(n),{async warm(){Ee();let De=[],Ge=new Wt,rt=new si;for(let ct of[g,Z,X,O,W]){let at=new ft(new $t(2,2),ct);at.frustumCulled=!1,Ge.add(at),i.setRenderTarget(ct===W?null:ct===g?d:pe),De.push(i.compileAsync(Ge,rt)),Ge.remove(at)}i.setRenderTarget(ye),De.push(i.compileAsync(s,r)),i.setRenderTarget(null),await Promise.all(De)},start(){mn||Zn||(Ie(1),Ee(),P.position.set(oe.x,oe.y,oe.z),mn=!0,requestAnimationFrame(rs))},dispose(){Zn=!0,zi.disconnect(),i.dispose(),i.forceContextLoss()},view(De){De!==Ne&&(tn=Math.max(tn,2)),Ne=De},visible(De){ht=De},play(De=1){Ie(De),Fe="play",Se=0,oe.head=0,ce[0]=ce[1]=de[0]=de[1]=0},leave(){($!==1||oe.time)&&Ie(1),Fe="watch",Ae=!0,tn=3},map(){Fe="map"},steer(De,Ge){ce[0]=Math.max(-1,Math.min(1,De)),ce[1]=Math.max(-1,Math.min(1,Ge))},mouse(De,Ge){Pe[0]=De,Pe[1]=Ge},marks(){if(!we)return[];let De=we.path[we.path.length-1];return[f.start,f.low,De].map(([Ge,rt])=>(K.set(Ge,Math.max(f.h(Ge,rt),f.water),rt).project(r),[(K.x+1)/2*fe,(1-K.y)/2*be]))},get ball(){return oe},get land(){return f},get state(){return{mode:Fe,tier:re,seed:$,size:[n.width,n.height]}},get above(){return Math.max(0,f.h(oe.x,oe.z)-f.water)},get speed(){return Math.hypot(oe.vx,oe.vz)}}}function Zp({touch:n,reduced:e,onleave:t}){let i=x=>document.getElementById(x),s=null,r=!1,a=0,o=null,c=!1,l,f;function m(){o=new AudioContext;let x=o.createBuffer(1,o.sampleRate*4,o.sampleRate),S=x.getChannelData(0);for(let w=0;w<S.length;w++)S[w]=Math.random()*2-1;let p=(w,P,D)=>{let F=o.createBufferSource();F.buffer=x,F.loop=!0;let N=o.createBiquadFilter();N.type=w,N.frequency.value=P,N.Q.value=D;let k=o.createGain();return k.gain.value=0,F.connect(N).connect(k).connect(o.destination),F.start(0,Math.random()*3),{f:N,g:k}};l=p("bandpass",380,.8),f=p("lowpass",240,.4)}function u(x,S,p,w){if(!c)return;let P=o.createOscillator(),D=o.createGain(),F=o.currentTime;P.frequency.setValueAtTime(x,F),w&&P.frequency.exponentialRampToValueAtTime(w,F+S),D.gain.setValueAtTime(p,F),D.gain.exponentialRampToValueAtTime(1e-4,F+S),P.connect(D).connect(o.destination),P.start(F),P.stop(F+S)}function d(x,S){x==="land"&&u(90,.16,.3*S,45),x==="win"&&(u(620,.5,.14,180),setTimeout(()=>u(930,.9,.06,420),160),n&&(i("stick").hidden=!0),i("hint").style.opacity=0,setTimeout(()=>{r&&(i("endh").textContent=`Found it in ${S.time.toFixed(0)} seconds.`,i("endp").textContent=`Gradient descent, started from the same ridge, stopped in a dry valley ${S.above.toFixed(1)} meters up.`,i("map").hidden=!1,i("end").hidden=!1,i("map").focus({preventScroll:!0}))},1600))}let v=40,I=(x,S)=>{clearTimeout(I.t),i("hint").textContent=x,i("hint").style.opacity=1,I.t=setTimeout(()=>{i("hint").style.opacity=0},S)};function g(){let x=s.ball,[S,p]=s.land.low,w=S-x.x,P=p-x.z,D=Math.atan2(w,-P)-x.head;D=Math.atan2(Math.sin(D),Math.cos(D));let F=D<0?"left":"right",N=Math.abs(D);I(`The water is ${Math.round(Math.hypot(w,P)/5)*5} meters away, ${N<.45?"straight ahead":N<1.2?"ahead and to the "+F:N<2.2?"to your "+F:"behind you"}.`,5e3)}function h(x){v=40,i("arena").focus({preventScroll:!0}),i("end").hidden=i("marks").hidden=!0,i("stick").hidden=!0,s.play(x),I(n?"Drag to steer. Pull up to push forward.":"Arrow keys or WASD to push and steer. Or hold the mouse button and point.",6500)}function b(x){if(s&&x&&s.start(),s||b.off)return s;try{let S=s=Yp(i("world"),{reduced:e,onEvent:d});if(x)S.start();else{let p=()=>S.start();S.warm().then(p,p)}}catch(S){console.error(S),s=null,b.off=!0,i("play").closest(".tile").hidden=!0}return window.__world=s,s}function C(x){return x&&b(!0),s?(r=x,T.clear(),A=null,document.body.classList.toggle("desert",x),i("hud").hidden=!x,x?(a=0,s.visible(!0),h(ir[0])):s.leave(),!0):!1}function E(){if(i("marks").hidden||!r)return;let x=s.marks();x.forEach(([S,p],w)=>{let P=i("marks").children[w],D=S<x[0][0],F=D?S-P.offsetWidth>20:S+P.offsetWidth<innerWidth-20;P.style.transform=`translate(${S}px,${p}px) translate(${w<2?"-50%,calc(-100% - 22px)":F?D?"calc(-100% - 12px),-50%":"12px,-50%":"-50%,18px"})`}),requestAnimationFrame(E)}let T=new Set,R={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,1],ArrowDown:[0,-1],a:[-1,0],d:[1,0],w:[0,1],s:[0,-1]},L=x=>x.key.length===1?x.key.toLowerCase():x.key,M=()=>{let x=0,S=0;T.forEach(p=>{x+=R[p][0],S+=R[p][1]}),s.steer(x*.8,S)};addEventListener("keydown",x=>{if(!r)return;if(x.key==="Escape")return t();let S=L(x);R[S]&&(x.preventDefault(),T.add(S),M())}),addEventListener("keyup",x=>{T.delete(L(x))&&r&&M()}),addEventListener("blur",()=>{T.clear(),r&&s.steer(0,0)});let A=null,_=i("arena");_.addEventListener("pointerdown",x=>{if(!(!r||x.target.closest("button,#end")))if(A=[x.clientX,x.clientY],_.setPointerCapture(x.pointerId),x.pointerType!=="mouse"){let S=i("stick");S.style.left=x.clientX+"px",S.style.top=x.clientY+"px",S.hidden=!1,S.firstElementChild.style.transform=""}else y(x)});function y(x){if(x.pointerType==="mouse")return s.steer((x.clientX/innerWidth-.5)*3,(.72-x.clientY/innerHeight)*3);let S=(x.clientX-A[0])/52,p=(x.clientY-A[1])/52,w=Math.max(1,Math.hypot(S,p));S/=w,p/=w,i("stick").firstElementChild.style.transform=`translate(${S*40}px,${p*40}px)`,s.steer(S*.85,-p)}_.addEventListener("pointermove",x=>{r&&A&&y(x)});for(let x of["pointerup","pointercancel"])_.addEventListener(x,()=>{A&&(A=null,i("stick").hidden=!0,r&&s.steer(0,0))});return i("leave").addEventListener("click",()=>t()),i("again").addEventListener("click",()=>h(ir[a%ir.length])),i("next").addEventListener("click",()=>h(ir[++a%ir.length])),i("map").addEventListener("click",()=>{s.map(),i("map").hidden=!0,setTimeout(()=>{r&&s.state.mode==="map"&&(i("marks").hidden=!1,E())},2600),i("endp").textContent="Your track is pale. Gradient descent\u2019s is black, and it only ever walks downhill."}),i("sound").addEventListener("click",()=>{o||m(),c=!c,i("sound").textContent=c?"Sound on":"Sound off",i("sound").setAttribute("aria-pressed",c)}),setInterval(()=>{if(!s||!r){o&&(l.g.gain.setTargetAtTime(0,o.currentTime,.2),f.g.gain.setTargetAtTime(0,o.currentTime,.1));return}if(i("above").textContent=s.above.toFixed(1),s.state.mode==="play"&&s.ball.time>v&&(v+=20,g()),o){let x=c?s.speed:0;l.g.gain.setTargetAtTime(c?.035+x*.006:0,o.currentTime,.3),l.f.frequency.setTargetAtTime(330+x*45,o.currentTime,.4),f.g.gain.setTargetAtTime(s.ball.air?0:Math.min(.3,x*.035),o.currentTime,.06)}},70),{build:b,open:C,see(){if(!s)return;let x=i("arena").getBoundingClientRect(),S=x.height>0&&x.top<innerHeight&&x.bottom>0;s.visible(S),S&&s.view(Math.max(0,Math.min(1,(innerHeight-x.top)/(innerHeight+x.height))))},hide(){s?.visible(!1)},mouse(x,S){s?.mouse(x,S)},mend(){if(!s)return;r&&t(),s.dispose(),s=null;let x=i("world");x.replaceWith(x.cloneNode()),b()},get playing(){return r},get world(){return s}}}function Jp(n,{reduced:e=!1,onpoint:t}={}){let i=[...n.querySelectorAll("a")],s=document.createElement("div");s.className="ink",s.setAttribute("aria-hidden","true"),s.innerHTML=i.map(E=>`<span>${E.innerHTML}</span>`).join(""),n.append(s);let r=-1,a=-1,o=[0,0],c=[0,0],l=[0,0],f=40,m=0,u=0,d=[],v=[0,0],I=0,g=()=>{let E=n.getBoundingClientRect();f=E.height,E.width&&document.documentElement.style.setProperty("--menu",E.width+"px"),d=i.map(T=>{let R=T.getBoundingClientRect();return[R.left-E.left,R.right-E.left]}),C()};function h(E){let T=Math.min(.03,(E-u)/1e3||.016);u=E;let R=a>=0?a:r,L=d[R],M=!0,A=4,_=T/A;for(let y=0;y<A;y++){let x=L?(L[0]+L[1])/2>(o[0]+c[0])/2:0,S=(p,w,P)=>{let D=(w-p[0])*P-p[1]*2*.8*Math.sqrt(P);p[1]+=D*_,p[0]+=p[1]*_,(Math.abs(w-p[0])>.15||Math.abs(p[1])>2)&&(M=!1)};L&&(S(o,L[0],x?190:620),S(c,L[1],x?620:190)),S(l,L?1:0,260),S(v,I,500)}b(),m=M?0:requestAnimationFrame(h)}function b(){let E=Math.max(0,l[0]),T=Math.min(1,E*1.15),R=(o[0]+Math.max(c[0],o[0]+4))/2,L=R-(R-o[0]-3)*T,M=R+(Math.max(c[0],o[0]+10)-R-3)*T,A=d[a>=0?a:r],_=A?A[1]-A[0]:M-L,y=Math.max(0,(M-L)/Math.max(1,_)-1),x=(f/2-3)*E*(1-v[0]*.1)*(1-Math.min(.3,y*.16)),S=f/2,p=Math.min(x,(M-L)/2),w=Math.min(.62,y*.42),P=(L+M)/2,D=x*(1-w),F=.5523*p,N=.5523*x;s.style.clipPath=E<.02?"inset(50%)":`path("M${L+p} ${S-x}C${L+p+(P-L-p)*.5} ${S-x} ${P-(P-L-p)*.45} ${S-D} ${P} ${S-D}C${P+(M-p-P)*.45} ${S-D} ${M-p-(M-p-P)*.5} ${S-x} ${M-p} ${S-x}C${M-p+F} ${S-x} ${M} ${S-N} ${M} ${S}C${M} ${S+N} ${M-p+F} ${S+x} ${M-p} ${S+x}C${M-p-(M-p-P)*.5} ${S+x} ${P+(M-p-P)*.45} ${S+D} ${P} ${S+D}C${P-(P-L-p)*.45} ${S+D} ${L+p+(P-L-p)*.5} ${S+x} ${L+p} ${S+x}C${L+p-F} ${S+x} ${L} ${S+N} ${L} ${S}C${L} ${S-N} ${L+p-F} ${S-x} ${L+p} ${S-x}Z")`,s.style.setProperty("--x",`${P}px`)}let C=()=>{if(d.length){if(e){let E=d[a>=0?a:r];return E&&(o=[E[0],0],c=[E[1],0]),l=[E?1:0,0],b()}m||(u=performance.now(),m=requestAnimationFrame(h))}};return i.forEach((E,T)=>{E.addEventListener("pointerenter",R=>{R.pointerType==="mouse"&&(r<0&&a<0&&l[0]<.1&&(o=[d[T][0]+18,0],c=[d[T][1]-18,0]),a=T,C(),t?.(T))}),E.addEventListener("focus",()=>{E.matches(":focus-visible")&&(a=T,C(),t?.(T))}),E.addEventListener("blur",()=>{a=-1,C(),t?.(-1)}),E.addEventListener("pointerdown",()=>{I=1,C()})}),n.addEventListener("pointerleave",()=>{a=-1,I=0,C(),t?.(-1)}),addEventListener("pointerup",()=>{I&&(I=0,C())}),new ResizeObserver(g).observe(n),document.fonts?.ready.then(g),g(),{set(E){E!==r&&(r<0&&d[E]&&(o=[d[E][0]+18,0],c=[d[E][1]-18,0]),r=E,i.forEach((T,R)=>R===E?T.setAttribute("aria-current","true"):T.removeAttribute("aria-current")),C())},measure:g,get busy(){return!!m},peek:()=>({at:r,hot:a,L:o[0],R:c[0],size:l[0]})}}var Ja=40,f_=`precision highp float; precision highp int; varying vec2 q; uniform vec2 size; uniform vec4 A[${Ja}], B[${Ja}]; uniform int n; uniform float join,night,metal,far,t;
  // A drop is a long puddle: round at the ends, fullest in the middle, with no straight sides. How far a point is from its edge
  vec2 plump(vec2 o, vec4 a){ float e=min(abs(o.x)/(a.z+a.w),1.2), k=min(a.z/a.w,1.); return vec2(o.x,o.y*(1.+.15*k*e*e)); }
  float along(float x, float z){ if(z<.5) return 0.; float e=min(abs(x)/z,9.); return x*pow(1.+e*e*e*e*e,-.2); }
  float bristle(vec2 p, vec4 a, vec4 b, float n){ vec2 o=plump(p-a.xy,a); float c=along(o.x,b.z); vec2 v=vec2(o.x-c,o.y); float l=length(v), d=l-a.w, s=c+asin(clamp(v.x/max(l,1e-3),-1.,1.))*a.w, S=2.*a.z+3.14159*a.w, m=floor(S/(a.w*.60)+.5), z=6.28318*s/S*m, i=floor(s/S*m+.5)+(o.y>0.?m+3.:0.); return d-b.x*a.w*(pow(.5+.5*cos(z),2.7)*(1.12+.30*sin(i*2.4+n)+.14*sin(t*1.9+i*1.7+n))-.10)*smoothstep(-a.w*.62,a.w*.05,d); }
  float R=1., calm=0., shine=0.;
  // All the drops at once. Where two come close, their edges flow together. Returns the distance and which way the surface slopes
  vec3 field(vec2 p){ float d=1e5; vec2 g=vec2(0.,1.); for(int i=0;i<${Ja};i++){ if(i>=n) break; vec4 a=A[i], b=B[i]; float e; vec2 f; if(b.x>.002){ float n=float(i)*1.7; e=bristle(p,a,b,n); f=vec2(bristle(p+vec2(1.,0.),a,b,n),bristle(p+vec2(0.,1.),a,b,n))-e; } else { vec2 o=plump(p-a.xy,a); o.x-=along(o.x,b.z); float l=length(o); e=l-a.w; f=o/max(l,1e-3); } float h=clamp(.5+.5*(d-e)/join,0.,1.); d=mix(d,e,h)-join*h*(1.-h); g=mix(g,f,h); R=mix(R,a.w,h); calm=mix(calm,b.y,h); shine=mix(shine,b.w,h); } return vec3(d,g); }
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
    float s=0.; if(a<1.){ float u=1.-smoothstep(-far*.5,far*1.25,field(p-vec2(far*.06,far*.42)).x), v=1.-smoothstep(-1.,far*.28,f.x); s=(u*u*.17+v*.10)*(1.-calm*.8)*(1.-night); } gl_FragColor=vec4(c*a+vec3(.045,.047,.06)*s*(1.-a),a+s*(1.-a)); }`,d_=(n,e)=>n<.5?0:(n+e)/((1+e/n)**5-1)**.2,yc=null,Lu=null;function p_(){let n=()=>Array.from({length:Ja},()=>new vt);yc=new bt({depthTest:!1,depthWrite:!1,blending:Gt,uniforms:{size:{value:new tt},A:{value:n()},B:{value:n()},n:{value:0},join:{value:10},night:{value:0},metal:{value:0},far:{value:20},t:{value:0}},vertexShader:"varying vec2 q; void main(){ q=vec2(uv.x,1.-uv.y); gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:f_}),Lu=new Wt;let e=new ft(new $t(2,2),yc);e.frustumCulled=!1,Lu.add(e)}function Ka(n,e,t,i,s,{join:r=10,far:a=20,look:o="liquid",t:c=0}={}){let l=s.filter(v=>v.r>.4).slice(0,Ja),f=Math.round(e*i),m=Math.round(t*i);if(!l.length||!f||!m)return!0;let u=Ni(f,m);if(!u){for(let v of l)n.fillStyle=v.calm>.5?o==="night"?"#1d2023":"#e4e5e3":o==="night"?"#e8e9e7":"#0b0c0d",n.beginPath(),n.roundRect(v.x-v.half-v.r,v.y-v.r,(v.half+v.r)*2,v.r*2,v.r),n.fill();return!1}yc||p_();let d=yc.uniforms;return l.forEach((v,I)=>{d.A.value[I].set(v.x*i,v.y*i,Math.max(0,v.half)*i,v.r*i),d.B.value[I].set(v.spike||0,v.calm||0,d_(Math.max(0,v.half)*i,v.r*i),v.shine||0)}),d.n.value=l.length,d.size.value.set(f,m),d.join.value=r*i,d.far.value=a*i,d.night.value=+(o==="night"),d.metal.value=+(o==="mercury"),d.t.value=c,Ui(u,Lu,n,f,m,0,0,e,t),!0}var ja=()=>document.body.classList.contains("dark"),ks=()=>document.body.dataset.look||"liquid",Us=n=>(n=le(n),n*n*(3-2*n)),Du=n=>1-(1-le(n))**3,eo=n=>{let e=document.createElement("template");return e.innerHTML=n.trim(),e.content.firstChild},wc=n=>{let e=Math.min(devicePixelRatio||1,2),t=n.clientWidth,i=n.clientHeight;if(!t||!i)return null;(n.width!==Math.round(t*e)||n.height!==Math.round(i*e))&&(n.width=Math.round(t*e),n.height=Math.round(i*e));let s=n.getContext("2d");return s.setTransform(e,0,0,e,0,0),s.clearRect(0,0,t,i),[s,t,i]};function Fu(n,e,t){let i={x:-999,y:-999,near:0,over:!1,live:!1},s=0,r=0;if(t)return{...i,ease(){},lean:()=>[0,0,0]};let a=o=>{let c=e.getBoundingClientRect();s=o.clientX-c.left,r=o.clientY-c.top,i.near||(i.x=s,i.y=r),i.over=i.live=!0};for(let o of["pointermove","pointerdown"])n.addEventListener(o,a,{passive:!0});for(let o of["pointerleave","pointercancel"])n.addEventListener(o,()=>{i.over=!1,i.live=!0});return i.ease=o=>{let c=+i.over,l=1-Math.exp(-o*13);i.near+=(c-i.near)*(1-Math.exp(-o*9)),i.x+=(s-i.x)*l,i.y+=(r-i.y)*l,Math.abs(c-i.near)<.004&&Math.hypot(s-i.x,r-i.y)<.2&&(i.near=c,i.live=!1)},i.lean=(o,c,l,f)=>{if(!i.near)return[0,0,0];let m=Math.sign(i.x-o)*Math.max(0,Math.abs(i.x-o)-l),u=i.y-c,d=i.near*Math.exp(-(m*m+u*u)/(f*f));return[m*d*.24,u*d*.24,d]},i}var m_=["0041","0042","0043","0044","0045","0046"],g_=["0041","0042","0042","0044","0045","0099"],x_=[[0,0],[1,1],[3,3],[4,4]],v_={L:[0,1,2,3,4,5],R:[0,1,1.45,3,4,6]};function jp({reduced:n}={}){let e=eo('<div class="film" style="--long:2.4"><div class="still orders"><canvas aria-hidden="true"></canvas><div class="heads"><div><b>6</b><span>paid orders</span></div><div class="mid"><b>=</b><span>The totals match</span></div><div><b>6</b><span>jobs in the queue</span></div></div><div class="board" aria-hidden="true"></div><p class="says" role="status"></p></div></div>'),t=e.querySelector("canvas"),i=e.querySelector(".board"),s=e.querySelector(".says"),[r,a,o]=e.querySelectorAll(".heads>div"),c=Fu(e.querySelector(".still"),t,n),l=[...m_.map((d,v)=>({n:d,i:v,side:"L"})),...g_.map((d,v)=>({n:d,i:v,side:"R"}))].map(d=>({...d,e:i.appendChild(eo(`<i class="card">${d.n}</i>`)),at:v_[d.side][d.i],pair:x_.some(v=>v[d.side==="L"?0:1]===d.i),turn:d.i*2+(d.side==="R"?1:0)})),f="",m=!1;function u(d,v,I=1,g=0){let h=wc(t);if(!h)return;c.ease(v);let[b,C,E]=h,T=i.clientWidth,R=i.clientHeight,L=i.offsetLeft,M=i.offsetTop,A=T/3,_=Math.min(R/6,88),y=_*.76,x=le(A*.52,Math.min(78,A*.8),y*2.15),S=Math.min(28,Math.max(19,innerHeight*.029))*2.5,p=(d-.04)/.88*7,w=T/2,P=_*3,D=ks()==="night",F=[],N=l.map(X=>le((I-.42-X.turn*.026)/.3)),k=N.reduce((X,O)=>X+1-Us(O),0),B=Math.min(R*.42,A*.8,Math.sqrt(k*x*y*.9/Math.PI)),q=0;m=!1,l.forEach((X,O)=>{let W=Us(N[O]),Y=p-X.at,se=X.side==="L"?A/2:T-A/2,re=(X.i+.5)*_,fe=X.pair?Us(Y/.85):0,be=Math.sin(fe*Math.PI),ye=Math.sin(W*Math.PI),pe=X.pair?en(.8,1.25,Y):0,ve=X.pair?0:Du((Y-.1)/.9),me=nt(w,nt(se,w,fe),W),_e=nt(P,re,W),Ee=y/2,oe=nt(Math.max(B,Ee*.6),Ee,le(W*2.6))*(1-.14*be),Q=Math.max(0,x/2-Ee)*le(W*1.6-.6)*(1+.55*be+.55*en(.7,1,fe))+Ee*.5*ye,[we,$,Fe]=c.lean(L+me,M+_e,Q,y*1.7);F.push({x:L+me+we,y:M+_e+$,half:Q,r:oe*(1+.07*Fe)*(1-(T<600?.24:.17)*ve)*(X.side==="R"?1-pe:1),spike:ve*.31,calm:pe,shine:D?ve:0}),ve>.01&&(m=!0),pe>.5&&X.side==="L"&&q++;let Ne=X.pair?Math.abs(me-w)*2/S:9;X.e.style.transform=`translate3d(${((Ne<1.2?w:me)+we).toFixed(2)}px,${(_e+$).toFixed(2)}px,0) translate(-50%,-50%) scale(${1-ve*(T<600?.16:.04)})`,X.e.style.opacity=en(.86,1,W)*Math.max(en(1.4,1.9,Ne),X.side==="L"?1-en(.45,1,Ne):0),X.e.classList.toggle("done",pe>.5),X.e.classList.toggle("odd",ve>.3)}),e.classList.toggle("plain",!Ka(b,C,E,t.width/C,F,{join:Math.min(y*.42,(_-y)*1.6),far:le(y*.26,9,16),look:ks(),t:g/1e3}));let V=p<0?0:p<6.4?1:2,G=V+":"+q;if(G===f)return;f=G,e.dataset.phase=V;let Z=(X,O,W)=>{X.firstElementChild.textContent=O,X.lastElementChild.textContent=W};V?(Z(a,String(q),"matched"),V===2?(Z(r,"2","missing jobs"),Z(o,"2","extra jobs")):(Z(r,"6","paid orders"),Z(o,"6","jobs in the queue"))):(Z(r,"6","paid orders"),Z(a,"=","The totals match"),Z(o,"6","jobs in the queue")),s.textContent=V===2?"0043 and 0046 have no job. 0042 is in the queue twice, and nobody paid for 0099.":V?"Now compare them one order at a time.":"Counting tells you nothing is wrong."}return{root:e,draw:u,scrub:!0,alive:()=>m||c.live}}var Oi=[[6,42,[0,0,3,0,0,0],"Supply agreement","Revise the indemnity clause"],[48,66,[1,1,1],"Supply agreement","Emails on the new clause"],[90,120,[2,2,2,2,2],"Lease dispute","Call with landlord\u2019s counsel"],[126,198,[3,3,0,3,3,3,0,3,3,0,0,0],"Lease dispute","Research notice periods"],[252,264,[1,1],"Lease dispute","Book a room for the inspection","Not billable to this client"],[270,378,[0,0,0,1,0,0,0,0,1,0,0,0,0,1,0,0,0,0],"Supply agreement","Draft the closing checklist"],[396,420,[2,2,2,2],"Supply agreement","Call on the closing date"],[432,480,[1,0,0,0,3,0,0,0],"Lease dispute","Reply to the inspection report"]],y_=["Documents","Email","Calls","Web"],_c=540;function Qp({reduced:n}={}){let e=eo(`<div class="film" style="--long:2.7"><div class="still day"><div class="sum"><b>0.0</b><span>billable hours</span><time>9:00</time></div><canvas aria-hidden="true"></canvas><ol class="entries">${Oi.map(([u,d,,v,I,g])=>`<li><b>${((d-u)/60).toFixed(1)}</b><div><span>${I}</span><small>${g||v}</small></div></li>`).join("")}</ol></div></div>`),t=e.querySelector("canvas"),i=e.querySelector(".sum b"),s=e.querySelector("time"),r=[...e.querySelectorAll("li")],a=Oi.flatMap(([u,,d],v)=>d.reduce((I,g,h)=>{let b=I[I.length-1];return b?.lane===g?b.n++:I.push({e:v,i:h,n:1,lane:g,at:u+h*6}),I},[])),o=Fu(e.querySelector(".still"),t,n),c=Oi.map(()=>0),l="",f=0;function m(u,d,v=1){let I=wc(t);if(!I)return;o.ease(d);let[g,h,b]=I,C=t.getBoundingClientRect(),E=r[0].getBoundingClientRect().left-C.left,T=h-E*2,R=le(Us((v-.5)/.5)*.12+u/.93*.88)*_c,L=T<600,M=L?0:104,A=(T-M)/90,_=O=>M+O/6*A,y=L?b<600?7:12:14,x=L?b<600?28:32:Math.min(48,b*.068),S=L?9:Math.min(20,x*.42),p=L?.7:1.5,w=O=>{g.font=`400 ${O}px "Inter Tight",system-ui,sans-serif`};g.translate(E,0),g.textBaseline="middle";for(let O=0;O<4;O++){let W=y+x*(O+.5);g.strokeStyle=ja()?"rgba(255,255,255,.16)":"rgba(11,12,13,.12)",g.lineWidth=1,g.beginPath(),g.moveTo(M,W+.5),g.lineTo(T,W+.5),g.stroke(),g.fillStyle=ja()?"#9a9fa4":"#666a6e",w(L?13:x<24?14:16),g.fillText(y_[O],0,L?W-14:W)}let P=_(R),D=[],F=r.map(O=>{let W=O.getBoundingClientRect();return[W.left-C.left-E,W.top-C.top+W.height/2,W.width,W.height]}),N=L?12:le(F[0][3]*.46,12,28),k=O=>{let W=Oi[O][2].length,[Y,se,re]=F[O];return L?[Y+re-W*A,se]:[Y+80,se]},B=O=>le((R-Oi[O.e][1]-O.i*1.1)/36),q=(O,W,Y,se,re)=>{if(Y>.8){let fe=Math.min(Y,se)/2;D.push({x:E+O+Y/2,y:W,half:Y/2-fe,r:fe,calm:re?1:0,shine:ja()&&!re?1:0})}};f=0,F.forEach(([,O,,W],Y)=>{let se=o.over&&Math.abs(o.y-O)<W/2&&R>Oi[Y][1]+Oi[Y][2].length*1.1+38?1:0;c[Y]+=(se-c[Y])*(n?1:1-Math.exp(-d*11)),Math.abs(se-c[Y])<.01?c[Y]=se:o.live=!0,f=Math.max(f,c[Y])}),Oi.forEach(([,O,W,,,Y],se)=>{let re=le((R-O-10)/26),fe=Us((R-O-W.length*1.1-24)/14),[be,ye]=k(se);fe>0&&q(be+W.length*A*(1-fe)/2,ye,W.length*A*fe,N,Y),r[se].style.setProperty("--k",re),r[se].style.setProperty("--in",`${(1-Du(re))*14}px`),r[se].full=fe>=1});for(let O of a){let W=!!Oi[O.e][5],Y=B(O),se=_(O.at),re=y+x*(O.lane+.5),[fe,be]=k(O.e),ye=O.n*A-p,pe=c[O.e],ve=(me,_e)=>nt(nt(me,me*.45,f),_e,pe);if(g.fillStyle=ja()?`rgba(255,255,255,${ve(.22-.07*Y,.92)})`:`rgba(11,12,13,${ve(.16-.05*Y,.86)})`,g.beginPath(),g.roundRect(se,re-S/2,ye,S,Math.min(ye,S)/2),g.fill(),!Y)q(se,re,Math.min(ye,P-se),S,W);else if(!r[O.e].full){let me=Us(Y/.56),_e=Us((Y-.34)/.66);q(nt(se,fe+O.i*A,me),nt(re,be,_e),nt(ye,O.n*A,me),nt(S,N,en(.5,1,Y)),W)}}for(let O of D){let[W,Y,se]=o.lean(O.x,O.y,O.half,S*2.6);O.x+=W,O.y+=Y,O.r*=1+.1*se}g.translate(-E,0),Ka(g,h,b,t.width/h,D,{join:L?5:11,far:L?6:9,look:ks()}),g.translate(E,0);let V=en(_c-1,_c,R);if(g.globalAlpha=1-V,g.fillStyle=ja()?"#f3f3ef":"#0b0c0d",L)for(let O=0;O<4;O++)g.fillRect(P-.75,y+x*(O+.5)-5,1.5,13);else g.fillRect(P-.5,0,1,y+x*4+4);g.globalAlpha=1;let G=Oi.reduce((O,[W,Y,,,,se])=>O+(R>Y+14&&!se?(Y-W)/60:0),0).toFixed(1),Z=Math.min(R,_c)+540,X=`${((Z/60|0)+11)%12+1}:${String(Math.floor(Z%60/6)*6).padStart(2,"0")}`;l!==G+X&&(l=G+X,i.textContent=G,s.textContent=X)}return{root:e,draw:m,scrub:!0,alive:()=>o.live}}function e0(n,e){let t=0,i=!0,s=n.map(a=>({d:a,p:-1,q:0}));for(let a of s)a.d.poke=()=>{a.live=!1};function r(a){requestAnimationFrame(r);let o=Math.min(.05,(a-t)/1e3||.016);if(t=a,!(document.hidden||!i))for(let c of s){let l=c.d.root.getBoundingClientRect(),f=innerHeight;if(!l.height||l.top>f||l.bottom<0){l.height&&(c.p=c.q=l.top>0?0:1),c.live=!1;continue}let m=e?1:le(-l.top/(l.height-f)),u=e?1:le(1-l.top/f),d=c.p+c.q,v=1-Math.exp(-o*9);c.p=c.p<0||e?m:c.p+(m-c.p)*v,c.q=e?1:c.q+(u-c.q)*v,Math.abs(c.p-m)<1e-4&&(c.p=m),Math.abs(c.q-u)<1e-4&&(c.q=u);let I=innerWidth+"x"+f;(c.d.scrub?c.p+c.q!==d||!e&&c.d.alive?.()||!c.live||c.size!==I:!c.d.still||!c.live||c.size!==I)&&c.d.draw(c.p,o,c.q,e?0:a),c.live=!0,c.size=I}}return requestAnimationFrame(r),{pause(a){i=!a},redraw(){for(let a of s)a.live=!1}}}var Kp=[["Model A",[11,26]],["Model B",[]]],Qa=40;function t0({reduced:n}={}){let e=eo(`<div class="tally" data-days="false"><div class="pick" role="group" aria-label="How the work arrived"><button aria-pressed="true">All at once</button><button aria-pressed="false">Day by day</button></div>${Kp.map(([v])=>`<div class="model"><p><b>40</b><span>of 40 right<br>${v}</span></p><canvas aria-hidden="true"></canvas></div>`).join("")}<p class="says" role="status"></p></div>`),t=[...e.querySelectorAll(".pick button")],i=e.querySelector(".says"),s=[...e.querySelectorAll(".model")].map((v,I)=>({c:v.querySelector("canvas"),b:v.querySelector("b"),bad:Kp[I][1],x:-999,y:-999,near:0,over:!1})),r=!1,a=0,o=n?1:0,c=0,l=!1,f=!0,m=v=>{r=v,e.dataset.days=v,t.forEach((I,g)=>I.setAttribute("aria-pressed",!!g===v)),i.textContent=v?"Then the requests came in one day at a time. Model\xA0A got two customers wrong. In both, a second request could have been a reminder or another order.":"With the whole month in front of them, both models got every invoice right to the cent.",f=!0,d.poke?.()};t.forEach((v,I)=>v.addEventListener("click",()=>{l=!0,m(!!I)}));for(let v of s){v.c.addEventListener("pointermove",I=>{let g=v.c.getBoundingClientRect();v.x=I.clientX-g.left,v.y=I.clientY-g.top,v.over=!0,f=!0,d.poke?.()});for(let I of["pointerleave","pointercancel"])v.c.addEventListener(I,()=>{v.over=!1,f=!0,d.poke?.()})}function u(v,I,g,h){g>.12&&(o=Math.min(1,o+I/1.5)),g>.36&&(c+=I),!l&&!r&&(n?g>.2:c>1.5)&&m(!0);let b=+r;a=n?b:b>a?Math.min(1,a+I/1.8):Math.max(0,a-I/.7);let C=a!==b||o<1;for(let E of s){let T=wc(E.c);if(!T)continue;let[R,L,M]=T,A=L>640?20:10,_=Qa/A,y=L/A,x=M/_,S=Math.min(y,x)*.31,p=[],w=E.over?1:0;E.near+=(w-E.near)*(1-Math.exp(-I*10)),Math.abs(w-E.near)>.01?C=!0:E.near=w;for(let D=0;D<Qa;D++){let F=D/Qa,N=Du((o*1.7-F*.7)/.9),k=E.bad.includes(D),B=le((a*1.25-F)/.16),q=Math.sin(B*Math.PI),V=k?Us((a*1.25-F-.04)/.2):0,G=(D%A+.5)*y,Z=(Math.floor(D/A)+.5)*x,X=E.x-G,O=E.y-Z,W=E.near*Math.exp(-(X*X+O*O)/(y*y*2.6));G+=X*W*.22,Z+=O*W*.22,p.push({x:G,y:Z-q*S*.5,half:0,r:N*S*(1+.18*W-.1*q+.16*V),spike:V*.3,shine:ks()==="night"?V:0})}Ka(R,L,M,E.c.width/L,p,{join:S*.7,far:S*.55,look:ks(),t:h/1e3});let P=Qa-E.bad.filter(D=>a*1.25-D/Qa>.12).length;E.b.textContent!==String(P)&&(E.b.textContent=P)}f=C||a>.2||s.some(E=>E.over)||!l&&!r}let d={root:e,draw:u,scrub:!0,alive:()=>f};return m(!1),d}var Mc=[["1.6","Draft the answer to the amended complaint"],["0.4","Call with the client about case strategy"],["1.2","Prepare responses to the first interrogatories"]],__="3.2";function n0({reduced:n}={}){let e=eo(`<div class="split" data-cut="false"><div class="stage"><canvas aria-hidden="true"></canvas><b class="whole">${__}</b>${Mc.map(([y])=>`<b class="bit">${y}</b>`).join("")}<p class="block">${Mc.map(([,y],x)=>x?y[0].toLowerCase()+y.slice(1):y).join("; ")}.</p>${Mc.map(([,y])=>`<p class="task">${y}</p>`).join("")}</div><div class="rule"><p class="says" role="status"></p><button></button></div></div>`),t=e.querySelector("canvas"),i=e.querySelector(".stage"),s=e.querySelector(".whole"),r=[...e.querySelectorAll(".bit")],a=[...e.querySelectorAll(".task")],o=e.querySelector(".block"),c=e.querySelector(".says"),l=e.querySelector("button"),f=Mc.map(([y])=>+y),m=f.reduce((y,x)=>y+x),u=!1,d=0,v=0,I=0,g=!1,h=!0,b=0,C=0,E=0,T=[],R=Fu(i,t,n),L=y=>{u=y,e.dataset.cut=y,c.textContent=y?"One entry per task. A lawyer looks it over and accepts.":"Client rule: no block billing. PointOne catches the entry before it reaches a bill.",l.textContent=y?"Put it back":"Split the entry",h=!0,_.poke?.()};l.addEventListener("click",()=>{g=!0,L(!u)});let M=y=>{let x=t.getBoundingClientRect(),S=y.clientX-x.left,p=y.clientY-x.top;return T.some(w=>Math.hypot(Math.max(0,Math.abs(S-w.x)-w.half),p-w.y)<w.r)};i.addEventListener("click",y=>{M(y)&&(g=!0,L(!u))}),i.addEventListener("pointermove",y=>{i.style.cursor=M(y)?"pointer":""});function A(y,x,S){S>.42&&(I+=x),!g&&!u&&(n?S>.2:I>2)&&L(!0);let p=+u;if(n)d=p;else{let _e=x/4;for(let Ee=0;Ee<4;Ee++)v+=((p-d)*60-v*11)*_e,d+=v*_e;Math.abs(p-d)<5e-4&&Math.abs(v)<.005&&(d=p,v=0)}let w=t.offsetLeft,P=t.clientWidth+w*2,D=P<700,F=D?27:Math.min(46,P*.034);if(P!==b){b=P;let me=D?F+8:F+14;a.forEach(_e=>{_e.style.width=`${D?P:(P-P*.07)/3}px`}),C=me+F+(D?12:26)+o.offsetHeight,E=D?me+236+F+8+a[2].offsetHeight:me+F+26+Math.max(...a.map(_e=>_e.offsetHeight)),t.style.height=`${Math.max(C,E)}px`}i.style.height=`${nt(C,E,le(d)).toFixed(1)}px`;let N=wc(t);if(!N)return;R.ease(x);let[k,B,q]=N,V=D?P*.94:P*.66,G=(V-F*0)/m,Z=D?0:P*.035,X=[],O=0,W=(P+Z)/3,Y=D?F+8:F+14,se=Math.max(0,d),re=O,fe=le((se-.02)/.5),be=f.map((me,_e)=>{let Ee=me*G,oe=re;re+=Ee;let Q=_e?oe-F:oe,we=oe+Ee+(_e<2?F:0),$=D?0:_e*W,Fe=Math.max(Ee*(D?.98:Math.min(1,(W-Z)/(f[0]*G))),F*2),Ne=nt(Q,$,se),H=nt(we,$+Fe,se),U=nt(Y,D?Y+_e*118:Y,se);return[Ne,H,U]});if(fe<=0)X.push({x:(be[0][0]+be[2][1])/2-w,y:Y,half:(be[2][1]-be[0][0])/2-F,r:F,shine:+(ks()==="night")});else for(let[me,_e,Ee]of be)X.push({x:(me+_e)/2-w,y:Ee,half:Math.max(0,(_e-me)/2-F),r:F*(1-.1*Math.sin(le(se)*Math.PI)),shine:+(ks()==="night")});let ye=X.map(me=>{let _e=R.lean(me.x,me.y,me.half,F*2.2);return me.x+=_e[0],me.y+=_e[1],me.r*=1+.07*_e[2],_e}),pe=me=>ye[ye.length>1?me:0];T=X,Ka(k,B,q,t.width/B,X,{join:.5+F*.85*Math.sin(le(se*1.1)*Math.PI),far:le(F*.34,9,16),look:ks()});let ve=(me,_e,Ee,oe)=>{me.style.transform=`translate3d(${_e.toFixed(1)}px,${Ee.toFixed(1)}px,0)`,me.style.opacity=le(oe).toFixed(3)};ve(s,O+F*1.4-s.offsetWidth/2+pe(0)[0],Y+pe(0)[1],1-se*3),be.forEach(([me,_e,Ee],oe)=>{ve(r[oe],Math.min(me+F*1.4,(me+_e)/2)-r[oe].offsetWidth/2+pe(oe)[0],Ee+pe(oe)[1],(se-.55)*3),ve(a[oe],D?0:oe*W,Ee+F+(D?8:26),(se-.6)*3)}),ve(o,0,Y+F+(D?12:26),1-se*2.6),h=d!==p||!g&&!u||R.live}let _={root:e,draw:A,scrub:!0,alive:()=>h||R.live};return L(!1),_}var kt=n=>document.getElementById(n),ns=document.body,c0=n=>[...document.querySelectorAll(n)],Vu=n=>n.getBoundingClientRect(),di=()=>innerHeight,bi=matchMedia("(prefers-reduced-motion: reduce)").matches,ro=matchMedia("(pointer: coarse)").matches,h0=(n,e)=>{try{if(e===void 0)return localStorage.getItem(n);localStorage.setItem(n,e)}catch{return null}},u0=matchMedia("(max-width:700px) and (orientation:portrait),(max-width:700px) and (min-height:501px)"),M_=matchMedia("(max-height:500px) and (orientation:landscape)"),Uu=Object.fromEntries(bs.map(n=>[n.id,n.name])),i0=n=>ai.indexOf(n),w_=(()=>{try{let n=document.createElement("canvas").getContext("webgl2",{failIfMajorPerformanceCaveat:!0});if(!n)return!0;let e=n.getExtension("WEBGL_debug_renderer_info"),t=String(n.getParameter(e?e.UNMASKED_RENDERER_WEBGL:n.RENDERER));return n.getExtension("WEBGL_lose_context")?.loseContext(),/swiftshader|llvmpipe|softpipe|basic render|software/i.test(t)}catch{return!0}})();if(w_){let n=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(e,...t){return/webgl/.test(e)?null:n.call(this,e,...t)},Ah((e,t,...i)=>{/WebGL context/.test(t)||console[e](t,...i)})}for(let n of ai)n==="lab"?kt(n).querySelector(".intro")||kt(n).insertAdjacentHTML("afterbegin",lu[n]()):kt(n).innerHTML=lu[n]();var b_={orders:jp,billing:t0,day:Qp,split:n0},S_=c0("[data-film]").map(n=>{let e=b_[n.dataset.film]({reduced:bi});return n.replaceWith(e.root),e}),Qr=e0(S_,bi),Ec={games:["desert","magnet","sling","four","balance","go","hockey","route","mirrors"],minds:["drive","walk","learn","write","slime"],sims:["water","ink","snow","bridge","wind","strings","flock","coral","prism","pendulums","galaxies","market"]},s0={drive:"Try driving",water:"Explore water"},E_=n=>n==="desert"?"":`<article class="tile${{water:" big far",drive:" big",market:" wide"}[n]||""}"><div class="pic" data-toy="${n}"><canvas aria-hidden="true"></canvas>${s0[n]?`<span class="cue" aria-hidden="true">${s0[n]}</span>`:""}</div><h3><a href="${jt("lab-"+n)}">${nr[n].name}</a></h3><p>${nr[n].line}</p></article>`;for(let n in Ec)kt(n).insertAdjacentHTML("beforeend",Ec[n].map(E_).join(""));var io=c0("#tabs button"),ku="";function so(n){if(n!==ku){ku=n;for(let e of io){let t=e.dataset.wall===n;e.setAttribute("aria-selected",t),e.tabIndex=t?0:-1,kt(e.dataset.wall).hidden=!t}Bi.see()}}io.forEach((n,e)=>{n.addEventListener("click",()=>so(n.dataset.wall)),n.addEventListener("keydown",t=>{let i={ArrowRight:1,ArrowLeft:-1}[t.key];if(!i)return;t.preventDefault();let s=io[(e+i+io.length)%io.length];so(s.dataset.wall),s.focus()})});var T_=new URLSearchParams(location.search),A_=["liquid","mercury","night"],or=T_.get("look")||h0("look")||"liquid";A_.includes(or)||(or="liquid");var Ln=null,Tn="",kn="",Gu=!1,Wu=!1,Yn="",r0=0,f0=null,Ou=innerWidth,d0=Jp(kt("menu"),{reduced:bi,onpoint:n=>Ln?.tease(n<0?-1:Bu(ai[n]))}),p0=()=>{let n=or==="night";ns.dataset.look=or,ns.classList.toggle("dark",n),document.querySelector("meta[name=theme-color]").content=n?"#08090b":"#f6f6f4",Qr.redraw()};function lr(){let n=!!(Tn||Yn||kn);Ln&&(Ln.on=!n,Ln.drain(Tn?Math.min(1,.35+Math.max(0,scrollY/di())):0),Ln.see(!Yn&&!kn&&(!Tn||scrollY<di()*.85))),ns.dataset.view=Yn?"essay":Tn,kt("bar").classList.toggle("solid",Yn?scrollY>24:!!Tn&&scrollY>kt("home").offsetTop-76),ns.classList.toggle("named",!n&&Ln?.at===0),d0.set(Yn?3:Tn?i0(Tn):Ln?i0(bs[Ln.at].id):-1)}var m0=()=>{let n=Yn?oi.find(e=>e.id===Yn).title:kn?kn==="desert"?"Desert":nr[kn].name:Tn?Uu[Tn]:"";document.title=n?`${n}, Krish Sharma`:"Krish Sharma"};function R_(){if(innerWidth!==Ou)return;let n=di();for(let e of[kt("post"),...ai.map(kt)]){let t=Vu(e);if(t.height&&t.top<=n/2&&t.bottom>n/2){f0={e,f:(n/2-t.top)/t.height};return}}}var a0=0,to=0;function C_(){let n=scrollY,e=n-a0;if(a0=n,!e)return;to=e>0==to>0?to+e:e,!(Tn||Yn)||n<di()*.4||u0.matches&&n+di()>document.documentElement.scrollHeight-140||to<-14?ns.classList.remove("reading"):to>30&&ns.classList.add("reading")}addEventListener("scroll",()=>{Wu||(R_(),lr(),C_(),Bi.see())},{passive:!0});addEventListener("resize",()=>{let n=f0,e=ro&&innerWidth!==Ou&&!Wu;Ou=innerWidth,Qr.redraw(),e&&n&&requestAnimationFrame(()=>{let t=Vu(n.e);t.height&&scrollTo({top:t.top+scrollY+n.f*t.height-di()/2,behavior:"instant"})})});document.fonts?.ready.then(()=>Qr.redraw());var I_="cubic-bezier(.6,.02,.1,1)",P_=(n,e)=>`inset(${n.top}px ${innerWidth-n.right}px ${e===void 0?di()-n.bottom+"px":`calc(${e}px - ${n.bottom}px)`} ${n.left}px round ${typeof n.round=="string"?n.round:Math.max(0,n.round||0)+"px"})`;function bc(n,e,t,i,s,r){if(n.getAnimations().forEach(o=>o.cancel()),bi||!e||!n.animate)return i?.();let a=n.animate([{clipPath:P_(e,s),opacity:r?0:1},...r?[{opacity:1,offset:.3}]:[],{opacity:1,clipPath:`inset(0px 0px ${s===void 0?"0px":s-di()+"px"} 0px round 0px)`}],{duration:720,easing:I_,direction:t?"reverse":"normal",fill:"both"});a.onfinish=()=>{i?.(),a.cancel()}}var Bi=Zp({touch:ro,reduced:bi,onleave:()=>qu()}),rr=qp({touch:ro,reduced:bi,onleave:()=>qu()}),L_=n=>document.querySelector(`a[href="${jt("lab-"+n)}"]`).closest(".tile").querySelector(".pic"),Sc=n=>{let e=Vu(n);return e.height&&e.bottom>40&&e.top<di()-40?e:null};function Nu(n){if(n===kn)return;let e=kn;so(Object.keys(Ec).find(s=>Ec[s].includes(n||e)));let t=L_(n||e);if(e==="desert"&&Bi.open(!1),kn=n,Wu=!!n,m0(),n){e&&e!=="desert"&&rr.exit();let s=Sc(t);if(document.documentElement.style.overflow="hidden",Qr.pause(!0),n==="desert"){if(ns.classList.add("playing"),!Bi.open(!0))return qu();bc(kt("arena"),s)}else{Bi.hide(),rr.enter(n);let r=()=>{kn===n&&ns.classList.add("playing")};s?bc(kt("room"),s,!1,r):r()}return lr()}ns.classList.remove("playing"),document.documentElement.style.overflow="",Qr.pause(!1),Gu=!1;let i=t.closest(".tile").querySelector("a");if(Sc(t)||t.closest(".tile").scrollIntoView({block:"center",behavior:"instant"}),e!=="desert"){let s=Sc(t);s&&!bi?bc(kt("room"),s,!0,()=>{kn||rr.exit()}):rr.exit()}i.focus({preventScroll:!0}),lr(),Bi.see()}function qu(){let n=kn,e=()=>{history.replaceState(null,"",jt("lab")),Rc()};if(!Gu)return e();history.back(),setTimeout(()=>{kn===n&&e()},400)}kt("lab").addEventListener("click",n=>{n.target.closest(".tile a")&&!(n.metaKey||n.ctrlKey||n.shiftKey)&&(Gu=!0)});var D_="cubic-bezier(.16,.9,.2,1)",Bu=n=>bs.findIndex(e=>e.id===n),no=null;function F_(n){if(n===Tn)return;let e=Tn,t=kt("home"),i=()=>{no=null,t.hidden=!0;for(let r of ai)kt(r).classList.remove("now")};if(Tn=n,no?.cancel(),no=null,!n){Ln.to(Tc?0:Bu(e),!0);let r=Math.min(scrollY,di());if(scrollTo({top:0,behavior:"instant"}),lr(),bi||!t.animate)return i();no=t.animate([{transform:`translateY(${-r}px)`},{transform:`translateY(${di()*.4}px)`}],{duration:520,easing:"cubic-bezier(.5,0,.3,1)"}),no.onfinish=i;return}t.hidden=!1;for(let r of ai)kt(r).classList.toggle("now",r===n);let s=ai[(ai.indexOf(n)+1)%ai.length];kt("onward").href=jt(s),kt("onward").innerHTML=`<b>${Uu[s]}</b><span>${bs.find(r=>r.id===s).text}</span>`,kt("onward").setAttribute("aria-label","Next: "+Uu[s]),ar||scrollTo({top:0,behavior:"instant"}),Ln.to(Bu(n),ar),lr(),Qr.redraw(),Bi.see(),!(ar||bi||!t.animate)&&t.animate([{transform:`translateY(${di()*.4}px)`},{transform:"none"}],{duration:1100,delay:e?220:0,easing:D_,fill:"backwards"})}var ar=!0,Tc=!1,zu=n=>n===""||ai.includes(n)||n==="lab-desert"||n?.startsWith("lab-")&&!!nr[n.slice(4)]||oi.some(e=>e.id===n),N_={work:"constant",contact:"about"};function Ac(){let n=decodeURIComponent(location.hash.slice(1)),e=N_[n]||n;if(n&&zu(e))return history.replaceState(history.state,"",jt(e)+location.search),requestAnimationFrame(()=>{Ac()===e&&scrollTo({top:0,behavior:"instant"})}),e;let t=ru(location.pathname);return zu(t)?t:""}var g0=()=>history.replaceState({...history.state,y:Math.round(scrollY)},""),o0=n=>{g0(),history.pushState({},"",jt(n)),Rc()};function Rc(n=0){let e=Ac(),t=e.startsWith("lab-")?e.slice(4):"",i=oi.find(r=>r.id===e),s=!!Yn;if(i){kn&&Nu(""),Yn||(r0=scrollY);let r=document.querySelector(`#list a[href="${jt(e)}"]`),a=r&&Sc(r);Yn=e,kt("post").innerHTML=qd(i),kt("post").hidden=!1,kt("home").hidden=!0,rr.quiet(!0),ar||(scrollTo({top:n,behavior:"instant"}),bc(kt("post"),a,!1,null,kt("post").offsetHeight))}else{let r=t?"lab":e,a=r!==Tn;Yn&&(Yn="",kt("post").hidden=!0,kt("home").hidden=!Tn,rr.quiet(!1)),kn&&!t&&Nu(""),a?F_(r):s&&!ar&&scrollTo({top:r0,behavior:"instant"}),n&&r&&a&&scrollTo({top:n,behavior:"instant"}),t&&Nu(t)}Tc&&Ln.to(0,!0),ar&&n&&scrollTo({top:n,behavior:"instant"}),ar=Tc=!1,m0(),lr()}history.scrollRestoration="manual";addEventListener("pagehide",g0);addEventListener("popstate",n=>Rc(n.state?.y));document.addEventListener("click",n=>{let e=n.target.closest?.("a[href]");if(!e||n.defaultPrevented||n.button||n.metaKey||n.ctrlKey||n.shiftKey||n.altKey||e.target||e.origin!==location.origin||e.hash)return;let t=ru(e.pathname);if(!zu(t))return;n.preventDefault();let i=Ac();t?t!==i?o0(t):e.closest(".tile")||scrollTo({top:0,behavior:bi?"instant":"smooth"}):i?(Tc=!0,o0("")):Ln.to(0)});so("games");p0();Ln=Xd(kt("lander"),{reduced:bi,touch:ro,cards:bs,look:or,upright:()=>u0.matches,low:()=>M_.matches,tools:kt("bar"),onstep:()=>{Ln&&lr()},onlook:(n,e)=>{or=n,e&&h0("look",n),p0()}});Rc(history.state?.y);window.__room=rr;window.__nav=d0;window.__home=Ln;window.__page={get view(){return Tn},get look(){return or},get group(){return ku},get here(){return Ac()},showGroup:so};new IntersectionObserver((n,e)=>{n.some(t=>t.isIntersecting)&&(e.disconnect(),setTimeout(()=>{Bi.build(),Bi.see()},ro?800:1300))},{rootMargin:"130% 0px"}).observe(kt("arena"));var Hu=new Set,l0=0;function x0(){document.hidden||!Hu.size||l0>5||(l0++,Hu.delete("world")&&Bi.mend())}document.addEventListener("webglcontextlost",n=>{Hu.add(n.target.id),setTimeout(x0,250)},!0);document.addEventListener("visibilitychange",()=>setTimeout(x0,250));
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
