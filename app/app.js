var s0=Object.defineProperty;var r0=(n,e)=>{for(var t in e)s0(n,t,{get:e[t],enumerable:!0})};var ef=0,Wc=1,tf=2;var ga=1,nf=2,Pr=3,fs=0,Ln=1,pn=2,Vt=0,Ir=1,qc=2,Xc=3,$c=4,ds=5;var xi=100,sf=101,rf=102,af=103,jo=104,of=200,vi=201,lf=202,cf=203,Yc=204,Zc=205,hf=206,uf=207,ff=208,df=209,pf=210,mf=211,gf=212,xf=213,vf=214,bo=0,wo=1,So=2,Mr=3,Eo=4,To=5,Ao=6,Ro=7,Jc=0,yf=1,_f=2,Wn=0,Kc=1,jc=2,Qc=3,eh=4,th=5,nh=6,ih=7;var sh=300,ps=301,Gs=302,Qo=303,el=304,xa=306,Co=1e3,Si=1001,Po=1002,dn=1003,Mf=1004;var va=1005;var gt=1006,tl=1007;var mn=1008;var qn=1009,rh=1010,ah=1011,Lr=1012,nl=1013,Xn=1014,Nn=1015,Ct=1016,il=1017,sl=1018,Dr=1020,oh=35902,lh=35899,ch=1021,hh=1022,cn=1023,Ei=1026,ms=1027,ya=1028,rl=1029,Ci=1030,al=1031;var ol=1033,_a=33776,Ma=33777,ba=33778,wa=33779,ll=35840,cl=35841,hl=35842,ul=35843,fl=36196,dl=37492,pl=37496,ml=37488,gl=37489,Sa=37490,xl=37491,vl=37808,yl=37809,_l=37810,Ml=37811,bl=37812,wl=37813,Sl=37814,El=37815,Tl=37816,Al=37817,Rl=37818,Cl=37819,Pl=37820,Il=37821,Ll=36492,Dl=36494,Fl=36495,Nl=36283,Ul=36284,Ea=36285,kl=36286;var na=2300,Io=2301,_o=2302,Oc=2303,Bc=2400,zc=2401,Hc=2402;var bf=3200;var uh=0,wf=1,ni="",Hn="srgb",ia="srgb-linear",sa="linear",Ot="srgb";var Mo=7680;var Sf=519,Ef=512,Tf=513,Af=514,Ol=515,Rf=516,Cf=517,Bl=518,Pf=519,If=35044;var Ta="300 es",gi=2e3,ra=2001;function a0(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function o0(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function aa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Lf(){let n=aa("canvas");return n.style.display="block",n}var Fu={},Hs=null;function fh(n){Hs=n}function dh(...n){let e="THREE."+n.shift();Hs?Hs("log",e,...n):console.log(e,...n)}function Df(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function nt(...n){n=Df(n);let e="THREE."+n.shift();if(Hs)Hs("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function rt(...n){n=Df(n);let e="THREE."+n.shift();if(Hs)Hs("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function zs(...n){let e=n.join(" ");e in Fu||(Fu[e]=!0,nt(...n))}function Ff(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Nf={[bo]:wo,[So]:Ao,[Eo]:Ro,[Mr]:To,[wo]:bo,[Ao]:So,[Ro]:Eo,[To]:Mr},Ti=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},wn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Nu=1234567,ea=Math.PI/180,br=180/Math.PI;function Fr(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(wn[n&255]+wn[n>>8&255]+wn[n>>16&255]+wn[n>>24&255]+"-"+wn[e&255]+wn[e>>8&255]+"-"+wn[e>>16&15|64]+wn[e>>24&255]+"-"+wn[t&63|128]+wn[t>>8&255]+"-"+wn[t>>16&255]+wn[t>>24&255]+wn[i&255]+wn[i>>8&255]+wn[i>>16&255]+wn[i>>24&255]).toLowerCase()}function _t(n,e,t){return Math.max(e,Math.min(t,n))}function ph(n,e){return(n%e+e)%e}function l0(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function c0(n,e,t){return n!==e?(t-n)/(e-n):0}function ta(n,e,t){return(1-t)*n+t*e}function h0(n,e,t,i){return ta(n,e,1-Math.exp(-t*i))}function u0(n,e=1){return e-Math.abs(ph(n,e*2)-e)}function f0(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function d0(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function p0(n,e){return n+Math.floor(Math.random()*(e-n+1))}function m0(n,e){return n+Math.random()*(e-n)}function g0(n){return n*(.5-Math.random())}function x0(n){n!==void 0&&(Nu=n);let e=Nu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function v0(n){return n*ea}function y0(n){return n*br}function _0(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function M0(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function b0(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function w0(n,e,t,i,s){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+i)/2),f=a((e+i)/2),d=r((e-i)/2),u=a((e-i)/2),m=r((i-e)/2),y=a((i-e)/2);switch(s){case"XYX":n.set(o*f,c*d,c*u,o*l);break;case"YZY":n.set(c*u,o*f,c*d,o*l);break;case"ZXZ":n.set(c*d,c*u,o*f,o*l);break;case"XZX":n.set(o*f,c*y,c*m,o*l);break;case"YXY":n.set(c*m,o*f,c*y,o*l);break;case"ZYZ":n.set(c*y,c*m,o*f,o*l);break;default:nt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function yr(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:case Uint8ClampedArray:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function Pn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var mh={DEG2RAD:ea,RAD2DEG:br,generateUUID:Fr,clamp:_t,euclideanModulo:ph,mapLinear:l0,inverseLerp:c0,lerp:ta,damp:h0,pingpong:u0,smoothstep:f0,smootherstep:d0,randInt:p0,randFloat:m0,randFloatSpread:g0,seededRandom:x0,degToRad:v0,radToDeg:y0,isPowerOfTwo:_0,ceilPowerOfTwo:M0,floorPowerOfTwo:b0,setQuaternionFromProperEuler:w0,normalize:Pn,denormalize:yr},_h=class _h{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=_t(this.x,e.x,t.x),this.y=_t(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=_t(this.x,e,t),this.y=_t(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(_t(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(_t(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};_h.prototype.isVector2=!0;var Qe=_h,Vn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let c=i[s+0],l=i[s+1],f=i[s+2],d=i[s+3],u=r[a+0],m=r[a+1],y=r[a+2],P=r[a+3];if(d!==P||c!==u||l!==m||f!==y){let v=c*u+l*m+f*y+d*P;v<0&&(u=-u,m=-m,y=-y,P=-P,v=-v);let h=1-o;if(v<.9995){let M=Math.acos(v),A=Math.sin(M);h=Math.sin(h*M)/A,o=Math.sin(o*M)/A,c=c*h+u*o,l=l*h+m*o,f=f*h+y*o,d=d*h+P*o}else{c=c*h+u*o,l=l*h+m*o,f=f*h+y*o,d=d*h+P*o;let M=1/Math.sqrt(c*c+l*l+f*f+d*d);c*=M,l*=M,f*=M,d*=M}}e[t]=c,e[t+1]=l,e[t+2]=f,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],c=i[s+1],l=i[s+2],f=i[s+3],d=r[a],u=r[a+1],m=r[a+2],y=r[a+3];return e[t]=o*y+f*d+c*m-l*u,e[t+1]=c*y+f*u+l*d-o*m,e[t+2]=l*y+f*m+o*u-c*d,e[t+3]=f*y-o*d-c*u-l*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(i/2),f=o(s/2),d=o(r/2),u=c(i/2),m=c(s/2),y=c(r/2);switch(a){case"XYZ":this._x=u*f*d+l*m*y,this._y=l*m*d-u*f*y,this._z=l*f*y+u*m*d,this._w=l*f*d-u*m*y;break;case"YXZ":this._x=u*f*d+l*m*y,this._y=l*m*d-u*f*y,this._z=l*f*y-u*m*d,this._w=l*f*d+u*m*y;break;case"ZXY":this._x=u*f*d-l*m*y,this._y=l*m*d+u*f*y,this._z=l*f*y+u*m*d,this._w=l*f*d-u*m*y;break;case"ZYX":this._x=u*f*d-l*m*y,this._y=l*m*d+u*f*y,this._z=l*f*y-u*m*d,this._w=l*f*d+u*m*y;break;case"YZX":this._x=u*f*d+l*m*y,this._y=l*m*d+u*f*y,this._z=l*f*y-u*m*d,this._w=l*f*d-u*m*y;break;case"XZY":this._x=u*f*d-l*m*y,this._y=l*m*d-u*f*y,this._z=l*f*y+u*m*d,this._w=l*f*d+u*m*y;break;default:nt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],f=t[6],d=t[10],u=i+o+d;if(u>0){let m=.5/Math.sqrt(u+1);this._w=.25/m,this._x=(f-c)*m,this._y=(r-l)*m,this._z=(a-s)*m}else if(i>o&&i>d){let m=2*Math.sqrt(1+i-o-d);this._w=(f-c)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+l)/m}else if(o>d){let m=2*Math.sqrt(1+o-i-d);this._w=(r-l)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(c+f)/m}else{let m=2*Math.sqrt(1+d-i-o);this._w=(a-s)/m,this._x=(r+l)/m,this._y=(c+f)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(_t(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,f=t._w;return this._x=i*f+a*o+s*l-r*c,this._y=s*f+a*c+r*o-i*l,this._z=r*f+a*l+i*c-s*o,this._w=a*f-i*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),f=Math.sin(l);c=Math.sin(c*l)/f,t=Math.sin(t*l)/f,this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Mh=class Mh{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Uu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Uu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*i),f=2*(o*t-r*s),d=2*(r*i-a*t);return this.x=t+c*l+a*d-o*f,this.y=i+c*f+o*l-r*d,this.z=s+c*d+r*f-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=_t(this.x,e.x,t.x),this.y=_t(this.y,e.y,t.y),this.z=_t(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=_t(this.x,e,t),this.y=_t(this.y,e,t),this.z=_t(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(_t(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return vc.copy(this).projectOnVector(e),this.sub(vc)}reflect(e){return this.sub(vc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(_t(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Mh.prototype.isVector3=!0;var ee=Mh,vc=new ee,Uu=new Vn,bh=class bh{constructor(e,t,i,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l)}set(e,t,i,s,r,a,o,c,l){let f=this.elements;return f[0]=e,f[1]=s,f[2]=o,f[3]=t,f[4]=r,f[5]=c,f[6]=i,f[7]=a,f[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],f=i[4],d=i[7],u=i[2],m=i[5],y=i[8],P=s[0],v=s[3],h=s[6],M=s[1],A=s[4],w=s[7],R=s[2],C=s[5],I=s[8];return r[0]=a*P+o*M+c*R,r[3]=a*v+o*A+c*C,r[6]=a*h+o*w+c*I,r[1]=l*P+f*M+d*R,r[4]=l*v+f*A+d*C,r[7]=l*h+f*w+d*I,r[2]=u*P+m*M+y*R,r[5]=u*v+m*A+y*C,r[8]=u*h+m*w+y*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],f=e[8];return t*a*f-t*o*l-i*r*f+i*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],f=e[8],d=f*a-o*l,u=o*c-f*r,m=l*r-a*c,y=t*d+i*u+s*m;if(y===0)return this.set(0,0,0,0,0,0,0,0,0);let P=1/y;return e[0]=d*P,e[1]=(s*l-f*i)*P,e[2]=(o*i-s*a)*P,e[3]=u*P,e[4]=(f*t-s*c)*P,e[5]=(s*r-o*t)*P,e[6]=m*P,e[7]=(i*c-l*t)*P,e[8]=(a*t-i*r)*P,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return zs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(yc.makeScale(e,t)),this}rotate(e){return zs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(yc.makeRotation(-e)),this}translate(e,t){return zs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(yc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};bh.prototype.isMatrix3=!0;var lt=bh,yc=new lt,ku=new lt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ou=new lt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function S0(){let n={enabled:!0,workingColorSpace:ia,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ot&&(s.r=Wi(s.r),s.g=Wi(s.g),s.b=Wi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ot&&(s.r=_r(s.r),s.g=_r(s.g),s.b=_r(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ni?sa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return zs("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return zs("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ia]:{primaries:e,whitePoint:i,transfer:sa,toXYZ:ku,fromXYZ:Ou,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Hn},outputColorSpaceConfig:{drawingBufferColorSpace:Hn}},[Hn]:{primaries:e,whitePoint:i,transfer:Ot,toXYZ:ku,fromXYZ:Ou,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Hn}}}),n}var St=S0();function Wi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function _r(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var ar,Lo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{ar===void 0&&(ar=aa("canvas")),ar.width=e.width,ar.height=e.height;let s=ar.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=ar}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=aa("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Wi(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Wi(t[i]/255)*255):t[i]=Wi(t[i]);return{data:t,width:e.width,height:e.height}}else return nt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},E0=0,wr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:E0++}),this.uuid=Fr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(_c(s[a].image)):r.push(_c(s[a]))}else r=_c(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function _c(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Lo.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(nt("Texture: Unable to serialize Texture."),{})}var T0=0,Mc=new ee,In=class n extends Ti{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Si,s=Si,r=gt,a=mn,o=cn,c=qn,l=n.DEFAULT_ANISOTROPY,f=ni){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:T0++}),this.uuid=Fr(),this.name="",this.source=new wr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Qe(0,0),this.repeat=new Qe(1,1),this.center=new Qe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new lt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Mc).x}get height(){return this.source.getSize(Mc).y}get depth(){return this.source.getSize(Mc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){nt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){nt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==sh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Co:e.x=e.x-Math.floor(e.x);break;case Si:e.x=e.x<0?0:1;break;case Po:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Co:e.y=e.y-Math.floor(e.y);break;case Si:e.y=e.y<0?0:1;break;case Po:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};In.DEFAULT_IMAGE=null;In.DEFAULT_MAPPING=sh;In.DEFAULT_ANISOTROPY=1;var wh=class wh{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,l=c[0],f=c[4],d=c[8],u=c[1],m=c[5],y=c[9],P=c[2],v=c[6],h=c[10];if(Math.abs(f-u)<.01&&Math.abs(d-P)<.01&&Math.abs(y-v)<.01){if(Math.abs(f+u)<.1&&Math.abs(d+P)<.1&&Math.abs(y+v)<.1&&Math.abs(l+m+h-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let A=(l+1)/2,w=(m+1)/2,R=(h+1)/2,C=(f+u)/4,I=(d+P)/4,b=(y+v)/4;return A>w&&A>R?A<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(A),s=C/i,r=I/i):w>R?w<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),i=C/s,r=b/s):R<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),i=I/r,s=b/r),this.set(i,s,r,t),this}let M=Math.sqrt((v-y)*(v-y)+(d-P)*(d-P)+(u-f)*(u-f));return Math.abs(M)<.001&&(M=1),this.x=(v-y)/M,this.y=(d-P)/M,this.z=(u-f)/M,this.w=Math.acos((l+m+h-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=_t(this.x,e.x,t.x),this.y=_t(this.y,e.y,t.y),this.z=_t(this.z,e.z,t.z),this.w=_t(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=_t(this.x,e,t),this.y=_t(this.y,e,t),this.z=_t(this.z,e,t),this.w=_t(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(_t(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};wh.prototype.isVector4=!0;var Et=wh,Do=class extends Ti{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:gt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Et(0,0,e,t),this.scissorTest=!1,this.viewport=new Et(0,0,e,t),this.textures=[];let s={width:e,height:t,depth:i.depth},r=new In(s),a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:gt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new wr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pt=class extends Do{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},oa=class extends In{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=dn,this.minFilter=dn,this.wrapR=Si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Fo=class extends In{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=dn,this.minFilter=dn,this.wrapR=Si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Ko=class Ko{constructor(e,t,i,s,r,a,o,c,l,f,d,u,m,y,P,v){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l,f,d,u,m,y,P,v)}set(e,t,i,s,r,a,o,c,l,f,d,u,m,y,P,v){let h=this.elements;return h[0]=e,h[4]=t,h[8]=i,h[12]=s,h[1]=r,h[5]=a,h[9]=o,h[13]=c,h[2]=l,h[6]=f,h[10]=d,h[14]=u,h[3]=m,h[7]=y,h[11]=P,h[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ko().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/or.setFromMatrixColumn(e,0).length(),r=1/or.setFromMatrixColumn(e,1).length(),a=1/or.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),l=Math.sin(s),f=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let u=a*f,m=a*d,y=o*f,P=o*d;t[0]=c*f,t[4]=-c*d,t[8]=l,t[1]=m+y*l,t[5]=u-P*l,t[9]=-o*c,t[2]=P-u*l,t[6]=y+m*l,t[10]=a*c}else if(e.order==="YXZ"){let u=c*f,m=c*d,y=l*f,P=l*d;t[0]=u+P*o,t[4]=y*o-m,t[8]=a*l,t[1]=a*d,t[5]=a*f,t[9]=-o,t[2]=m*o-y,t[6]=P+u*o,t[10]=a*c}else if(e.order==="ZXY"){let u=c*f,m=c*d,y=l*f,P=l*d;t[0]=u-P*o,t[4]=-a*d,t[8]=y+m*o,t[1]=m+y*o,t[5]=a*f,t[9]=P-u*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let u=a*f,m=a*d,y=o*f,P=o*d;t[0]=c*f,t[4]=y*l-m,t[8]=u*l+P,t[1]=c*d,t[5]=P*l+u,t[9]=m*l-y,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let u=a*c,m=a*l,y=o*c,P=o*l;t[0]=c*f,t[4]=P-u*d,t[8]=y*d+m,t[1]=d,t[5]=a*f,t[9]=-o*f,t[2]=-l*f,t[6]=m*d+y,t[10]=u-P*d}else if(e.order==="XZY"){let u=a*c,m=a*l,y=o*c,P=o*l;t[0]=c*f,t[4]=-d,t[8]=l*f,t[1]=u*d+P,t[5]=a*f,t[9]=m*d-y,t[2]=y*d-m,t[6]=o*f,t[10]=P*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(A0,e,R0)}lookAt(e,t,i){let s=this.elements;return Bn.subVectors(e,t),Bn.lengthSq()===0&&(Bn.z=1),Bn.normalize(),ns.crossVectors(i,Bn),ns.lengthSq()===0&&(Math.abs(i.z)===1?Bn.x+=1e-4:Bn.z+=1e-4,Bn.normalize(),ns.crossVectors(i,Bn)),ns.normalize(),eo.crossVectors(Bn,ns),s[0]=ns.x,s[4]=eo.x,s[8]=Bn.x,s[1]=ns.y,s[5]=eo.y,s[9]=Bn.y,s[2]=ns.z,s[6]=eo.z,s[10]=Bn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],f=i[1],d=i[5],u=i[9],m=i[13],y=i[2],P=i[6],v=i[10],h=i[14],M=i[3],A=i[7],w=i[11],R=i[15],C=s[0],I=s[4],b=s[8],g=s[12],T=s[1],S=s[5],x=s[9],E=s[13],p=s[2],_=s[6],L=s[10],D=s[14],N=s[3],F=s[7],O=s[11],k=s[15];return r[0]=a*C+o*T+c*p+l*N,r[4]=a*I+o*S+c*_+l*F,r[8]=a*b+o*x+c*L+l*O,r[12]=a*g+o*E+c*D+l*k,r[1]=f*C+d*T+u*p+m*N,r[5]=f*I+d*S+u*_+m*F,r[9]=f*b+d*x+u*L+m*O,r[13]=f*g+d*E+u*D+m*k,r[2]=y*C+P*T+v*p+h*N,r[6]=y*I+P*S+v*_+h*F,r[10]=y*b+P*x+v*L+h*O,r[14]=y*g+P*E+v*D+h*k,r[3]=M*C+A*T+w*p+R*N,r[7]=M*I+A*S+w*_+R*F,r[11]=M*b+A*x+w*L+R*O,r[15]=M*g+A*E+w*D+R*k,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],f=e[2],d=e[6],u=e[10],m=e[14],y=e[3],P=e[7],v=e[11],h=e[15],M=c*m-l*u,A=o*m-l*d,w=o*u-c*d,R=a*m-l*f,C=a*u-c*f,I=a*d-o*f;return t*(P*M-v*A+h*w)-i*(y*M-v*R+h*C)+s*(y*A-P*R+h*I)-r*(y*w-P*C+v*I)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],f=e[10];return t*(a*f-o*l)-i*(r*f-o*c)+s*(r*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],f=e[8],d=e[9],u=e[10],m=e[11],y=e[12],P=e[13],v=e[14],h=e[15],M=t*o-i*a,A=t*c-s*a,w=t*l-r*a,R=i*c-s*o,C=i*l-r*o,I=s*l-r*c,b=f*P-d*y,g=f*v-u*y,T=f*h-m*y,S=d*v-u*P,x=d*h-m*P,E=u*h-m*v,p=M*E-A*x+w*S+R*T-C*g+I*b;if(p===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let _=1/p;return e[0]=(o*E-c*x+l*S)*_,e[1]=(s*x-i*E-r*S)*_,e[2]=(P*I-v*C+h*R)*_,e[3]=(u*C-d*I-m*R)*_,e[4]=(c*T-a*E-l*g)*_,e[5]=(t*E-s*T+r*g)*_,e[6]=(v*w-y*I-h*A)*_,e[7]=(f*I-u*w+m*A)*_,e[8]=(a*x-o*T+l*b)*_,e[9]=(i*T-t*x-r*b)*_,e[10]=(y*C-P*w+h*M)*_,e[11]=(d*w-f*C-m*M)*_,e[12]=(o*g-a*S-c*b)*_,e[13]=(t*S-i*g+s*b)*_,e[14]=(P*A-y*R-v*M)*_,e[15]=(f*R-d*A+u*M)*_,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,c=e.z,l=r*a,f=r*o;return this.set(l*a+i,l*o-s*c,l*c+s*o,0,l*o+s*c,f*o+i,f*c-s*a,0,l*c-s*o,f*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,f=a+a,d=o+o,u=r*l,m=r*f,y=r*d,P=a*f,v=a*d,h=o*d,M=c*l,A=c*f,w=c*d,R=i.x,C=i.y,I=i.z;return s[0]=(1-(P+h))*R,s[1]=(m+w)*R,s[2]=(y-A)*R,s[3]=0,s[4]=(m-w)*C,s[5]=(1-(u+h))*C,s[6]=(v+M)*C,s[7]=0,s[8]=(y+A)*I,s[9]=(v-M)*I,s[10]=(1-(u+P))*I,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=or.set(s[0],s[1],s[2]).length(),o=or.set(s[4],s[5],s[6]).length(),c=or.set(s[8],s[9],s[10]).length();r<0&&(a=-a),fi.copy(this);let l=1/a,f=1/o,d=1/c;return fi.elements[0]*=l,fi.elements[1]*=l,fi.elements[2]*=l,fi.elements[4]*=f,fi.elements[5]*=f,fi.elements[6]*=f,fi.elements[8]*=d,fi.elements[9]*=d,fi.elements[10]*=d,t.setFromRotationMatrix(fi),i.x=a,i.y=o,i.z=c,this}makePerspective(e,t,i,s,r,a,o=gi,c=!1){let l=this.elements,f=2*r/(t-e),d=2*r/(i-s),u=(t+e)/(t-e),m=(i+s)/(i-s),y,P;if(c)y=r/(a-r),P=a*r/(a-r);else if(o===gi)y=-(a+r)/(a-r),P=-2*a*r/(a-r);else if(o===ra)y=-a/(a-r),P=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=f,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=d,l[9]=m,l[13]=0,l[2]=0,l[6]=0,l[10]=y,l[14]=P,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=gi,c=!1){let l=this.elements,f=2/(t-e),d=2/(i-s),u=-(t+e)/(t-e),m=-(i+s)/(i-s),y,P;if(c)y=1/(a-r),P=a/(a-r);else if(o===gi)y=-2/(a-r),P=-(a+r)/(a-r);else if(o===ra)y=-1/(a-r),P=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=f,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=d,l[9]=0,l[13]=m,l[2]=0,l[6]=0,l[10]=y,l[14]=P,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Ko.prototype.isMatrix4=!0;var Qt=Ko,or=new ee,fi=new Qt,A0=new ee(0,0,0),R0=new ee(1,1,1),ns=new ee,eo=new ee,Bn=new ee,Bu=new Qt,zu=new Vn,Ai=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],f=s[9],d=s[2],u=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(_t(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-_t(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(_t(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-_t(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(_t(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-_t(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-f,m),this._y=0);break;default:nt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Bu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Bu,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return zu.setFromEuler(this),this.setFromQuaternion(zu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ai.DEFAULT_ORDER="XYZ";var la=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},C0=0,Hu=new ee,lr=new Vn,Oi=new Qt,to=new ee,Jr=new ee,P0=new ee,I0=new Vn,Vu=new ee(1,0,0),Gu=new ee(0,1,0),Wu=new ee(0,0,1),qu={type:"added"},L0={type:"removed"},cr={type:"childadded",child:null},bc={type:"childremoved",child:null},jn=class n extends Ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:C0++}),this.uuid=Fr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new ee,t=new Ai,i=new Vn,s=new ee(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Qt},normalMatrix:{value:new lt}}),this.matrix=new Qt,this.matrixWorld=new Qt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new la,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return lr.setFromAxisAngle(e,t),this.quaternion.multiply(lr),this}rotateOnWorldAxis(e,t){return lr.setFromAxisAngle(e,t),this.quaternion.premultiply(lr),this}rotateX(e){return this.rotateOnAxis(Vu,e)}rotateY(e){return this.rotateOnAxis(Gu,e)}rotateZ(e){return this.rotateOnAxis(Wu,e)}translateOnAxis(e,t){return Hu.copy(e).applyQuaternion(this.quaternion),this.position.add(Hu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Vu,e)}translateY(e){return this.translateOnAxis(Gu,e)}translateZ(e){return this.translateOnAxis(Wu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Oi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?to.copy(e):to.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Jr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Oi.lookAt(Jr,to,this.up):Oi.lookAt(to,Jr,this.up),this.quaternion.setFromRotationMatrix(Oi),s&&(Oi.extractRotation(s.matrixWorld),lr.setFromRotationMatrix(Oi),this.quaternion.premultiply(lr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(rt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(qu),cr.child=e,this.dispatchEvent(cr),cr.child=null):rt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(L0),bc.child=e,this.dispatchEvent(bc),bc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Oi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Oi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Oi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(qu),cr.child=e,this.dispatchEvent(cr),cr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Jr,e,P0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Jr,I0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,f=c.length;l<f;l++){let d=c[l];r(e.shapes,d)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),f=a(e.images),d=a(e.shapes),u=a(e.skeletons),m=a(e.animations),y=a(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),f.length>0&&(i.images=f),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),m.length>0&&(i.animations=m),y.length>0&&(i.nodes=y)}return i.object=s,i;function a(o){let c=[];for(let l in o){let f=o[l];delete f.metadata,c.push(f)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};jn.DEFAULT_UP=new ee(0,1,0);jn.DEFAULT_MATRIX_AUTO_UPDATE=!0;jn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Bs=class extends jn{constructor(){super(),this.isGroup=!0,this.type="Group"}},D0={type:"move"},Sr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Bs,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Bs,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ee,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ee),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Bs,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ee,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ee,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let P of e.hand.values()){let v=t.getJointPose(P,i),h=this._getHandJoint(l,P);v!==null&&(h.matrix.fromArray(v.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=v.radius),h.visible=v!==null}let f=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=f.position.distanceTo(d.position),m=.02,y=.005;l.inputState.pinching&&u>m+y?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=m-y&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(D0)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Bs;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Uf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},is={h:0,s:0,l:0},no={h:0,s:0,l:0};function wc(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var xt=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Hn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,St.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=St.workingColorSpace){return this.r=e,this.g=t,this.b=i,St.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=St.workingColorSpace){if(e=ph(e,1),t=_t(t,0,1),i=_t(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=wc(a,r,e+1/3),this.g=wc(a,r,e),this.b=wc(a,r,e-1/3)}return St.colorSpaceToWorking(this,s),this}setStyle(e,t=Hn){function i(r){r!==void 0&&parseFloat(r)<1&&nt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:nt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);nt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Hn){let i=Uf[e.toLowerCase()];return i!==void 0?this.setHex(i,t):nt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Wi(e.r),this.g=Wi(e.g),this.b=Wi(e.b),this}copyLinearToSRGB(e){return this.r=_r(e.r),this.g=_r(e.g),this.b=_r(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Hn){return St.workingToColorSpace(Sn.copy(this),e),Math.round(_t(Sn.r*255,0,255))*65536+Math.round(_t(Sn.g*255,0,255))*256+Math.round(_t(Sn.b*255,0,255))}getHexString(e=Hn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=St.workingColorSpace){St.workingToColorSpace(Sn.copy(this),t);let i=Sn.r,s=Sn.g,r=Sn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),c,l,f=(o+a)/2;if(o===a)c=0,l=0;else{let d=a-o;switch(l=f<=.5?d/(a+o):d/(2-a-o),a){case i:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-i)/d+2;break;case r:c=(i-s)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=f,e}getRGB(e,t=St.workingColorSpace){return St.workingToColorSpace(Sn.copy(this),t),e.r=Sn.r,e.g=Sn.g,e.b=Sn.b,e}getStyle(e=Hn){St.workingToColorSpace(Sn.copy(this),e);let t=Sn.r,i=Sn.g,s=Sn.b;return e!==Hn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(is),this.setHSL(is.h+e,is.s+t,is.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(is),e.getHSL(no);let i=ta(is.h,no.h,t),s=ta(is.s,no.s,t),r=ta(is.l,no.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Sn=new xt;xt.NAMES=Uf;var Gt=class extends jn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ai,this.environmentIntensity=1,this.environmentRotation=new Ai,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},di=new ee,Bi=new ee,Sc=new ee,zi=new ee,hr=new ee,ur=new ee,Xu=new ee,Ec=new ee,Tc=new ee,Ac=new ee,Rc=new Et,Cc=new Et,Pc=new Et,os=class n{constructor(e=new ee,t=new ee,i=new ee){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),di.subVectors(e,t),s.cross(di);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){di.subVectors(s,t),Bi.subVectors(i,t),Sc.subVectors(e,t);let a=di.dot(di),o=di.dot(Bi),c=di.dot(Sc),l=Bi.dot(Bi),f=Bi.dot(Sc),d=a*l-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,m=(l*c-o*f)*u,y=(a*f-o*c)*u;return r.set(1-m-y,y,m)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,zi)===null?!1:zi.x>=0&&zi.y>=0&&zi.x+zi.y<=1}static getInterpolation(e,t,i,s,r,a,o,c){return this.getBarycoord(e,t,i,s,zi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,zi.x),c.addScaledVector(a,zi.y),c.addScaledVector(o,zi.z),c)}static getInterpolatedAttribute(e,t,i,s,r,a){return Rc.setScalar(0),Cc.setScalar(0),Pc.setScalar(0),Rc.fromBufferAttribute(e,t),Cc.fromBufferAttribute(e,i),Pc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Rc,r.x),a.addScaledVector(Cc,r.y),a.addScaledVector(Pc,r.z),a}static isFrontFacing(e,t,i,s){return di.subVectors(i,t),Bi.subVectors(e,t),di.cross(Bi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return di.subVectors(this.c,this.b),Bi.subVectors(this.a,this.b),di.cross(Bi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;hr.subVectors(s,i),ur.subVectors(r,i),Ec.subVectors(e,i);let c=hr.dot(Ec),l=ur.dot(Ec);if(c<=0&&l<=0)return t.copy(i);Tc.subVectors(e,s);let f=hr.dot(Tc),d=ur.dot(Tc);if(f>=0&&d<=f)return t.copy(s);let u=c*d-f*l;if(u<=0&&c>=0&&f<=0)return a=c/(c-f),t.copy(i).addScaledVector(hr,a);Ac.subVectors(e,r);let m=hr.dot(Ac),y=ur.dot(Ac);if(y>=0&&m<=y)return t.copy(r);let P=m*l-c*y;if(P<=0&&l>=0&&y<=0)return o=l/(l-y),t.copy(i).addScaledVector(ur,o);let v=f*y-m*d;if(v<=0&&d-f>=0&&m-y>=0)return Xu.subVectors(r,s),o=(d-f)/(d-f+(m-y)),t.copy(s).addScaledVector(Xu,o);let h=1/(v+P+u);return a=P*h,o=u*h,t.copy(i).addScaledVector(hr,a).addScaledVector(ur,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ls=class{constructor(e=new ee(1/0,1/0,1/0),t=new ee(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(pi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(pi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=pi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,pi):pi.fromBufferAttribute(r,a),pi.applyMatrix4(e.matrixWorld),this.expandByPoint(pi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),io.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),io.copy(i.boundingBox)),io.applyMatrix4(e.matrixWorld),this.union(io)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,pi),pi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Kr),so.subVectors(this.max,Kr),fr.subVectors(e.a,Kr),dr.subVectors(e.b,Kr),pr.subVectors(e.c,Kr),ss.subVectors(dr,fr),rs.subVectors(pr,dr),Ns.subVectors(fr,pr);let t=[0,-ss.z,ss.y,0,-rs.z,rs.y,0,-Ns.z,Ns.y,ss.z,0,-ss.x,rs.z,0,-rs.x,Ns.z,0,-Ns.x,-ss.y,ss.x,0,-rs.y,rs.x,0,-Ns.y,Ns.x,0];return!Ic(t,fr,dr,pr,so)||(t=[1,0,0,0,1,0,0,0,1],!Ic(t,fr,dr,pr,so))?!1:(ro.crossVectors(ss,rs),t=[ro.x,ro.y,ro.z],Ic(t,fr,dr,pr,so))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,pi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(pi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Hi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Hi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Hi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Hi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Hi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Hi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Hi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Hi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Hi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Hi=[new ee,new ee,new ee,new ee,new ee,new ee,new ee,new ee],pi=new ee,io=new ls,fr=new ee,dr=new ee,pr=new ee,ss=new ee,rs=new ee,Ns=new ee,Kr=new ee,so=new ee,ro=new ee,Us=new ee;function Ic(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Us.fromArray(n,r);let o=s.x*Math.abs(Us.x)+s.y*Math.abs(Us.y)+s.z*Math.abs(Us.z),c=e.dot(Us),l=t.dot(Us),f=i.dot(Us);if(Math.max(-Math.max(c,l,f),Math.min(c,l,f))>o)return!1}return!0}var Gi=F0();function F0(){let n=new ArrayBuffer(4),e=new Float32Array(n),t=new Uint32Array(n),i=new Uint32Array(512),s=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(i[c]=0,i[c|256]=32768,s[c]=24,s[c|256]=24):l<-14?(i[c]=1024>>-l-14,i[c|256]=1024>>-l-14|32768,s[c]=-l-1,s[c|256]=-l-1):l<=15?(i[c]=l+15<<10,i[c|256]=l+15<<10|32768,s[c]=13,s[c|256]=13):l<128?(i[c]=31744,i[c|256]=64512,s[c]=24,s[c|256]=24):(i[c]=31744,i[c|256]=64512,s[c]=13,s[c|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,f=0;for(;(l&8388608)===0;)l<<=1,f-=8388608;l&=-8388609,f+=947912704,r[c]=l|f}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)a[c]=c<<23;a[31]=1199570944,a[32]=2147483648;for(let c=33;c<63;++c)a[c]=2147483648+(c-32<<23);a[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(o[c]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function N0(n){Math.abs(n)>65504&&nt("DataUtils.toHalfFloat(): Value out of range."),n=_t(n,-65504,65504),Gi.floatView[0]=n;let e=Gi.uint32View[0],t=e>>23&511;return Gi.baseTable[t]+((e&8388607)>>Gi.shiftTable[t])}function U0(n){let e=n>>10;return Gi.uint32View[0]=Gi.mantissaTable[Gi.offsetTable[e]+(n&1023)]+Gi.exponentTable[e],Gi.floatView[0]}var Qn=class{static toHalfFloat(e){return N0(e)}static fromHalfFloat(e){return U0(e)}},an=new ee,ao=new Qe,k0=0,xn=class extends Ti{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:k0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=If,this.updateRanges=[],this.gpuType=Nn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)ao.fromBufferAttribute(this,t),ao.applyMatrix3(e),this.setXY(t,ao.x,ao.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)an.fromBufferAttribute(this,t),an.applyMatrix3(e),this.setXYZ(t,an.x,an.y,an.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)an.fromBufferAttribute(this,t),an.applyMatrix4(e),this.setXYZ(t,an.x,an.y,an.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)an.fromBufferAttribute(this,t),an.applyNormalMatrix(e),this.setXYZ(t,an.x,an.y,an.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)an.fromBufferAttribute(this,t),an.transformDirection(e),this.setXYZ(t,an.x,an.y,an.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=yr(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Pn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=yr(t,this.array)),t}setX(e,t){return this.normalized&&(t=Pn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=yr(t,this.array)),t}setY(e,t){return this.normalized&&(t=Pn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=yr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Pn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=yr(t,this.array)),t}setW(e,t){return this.normalized&&(t=Pn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Pn(t,this.array),i=Pn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=Pn(t,this.array),i=Pn(i,this.array),s=Pn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=Pn(t,this.array),i=Pn(i,this.array),s=Pn(s,this.array),r=Pn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}};var ca=class extends xn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var ha=class extends xn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var on=class extends xn{constructor(e,t,i){super(new Float32Array(e),t,i)}},O0=new ls,jr=new ee,Lc=new ee,Er=class{constructor(e=new ee,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):O0.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;jr.subVectors(e,this.center);let t=jr.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(jr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Lc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(jr.copy(e.center).add(Lc)),this.expandByPoint(jr.copy(e.center).sub(Lc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},B0=0,Kn=new Qt,Dc=new jn,mr=new ee,zn=new ls,Qr=new ls,fn=new ee,vn=class n extends Ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:B0++}),this.uuid=Fr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(a0(e)?ha:ca)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new lt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Kn.makeRotationFromQuaternion(e),this.applyMatrix4(Kn),this}rotateX(e){return Kn.makeRotationX(e),this.applyMatrix4(Kn),this}rotateY(e){return Kn.makeRotationY(e),this.applyMatrix4(Kn),this}rotateZ(e){return Kn.makeRotationZ(e),this.applyMatrix4(Kn),this}translate(e,t,i){return Kn.makeTranslation(e,t,i),this.applyMatrix4(Kn),this}scale(e,t,i){return Kn.makeScale(e,t,i),this.applyMatrix4(Kn),this}lookAt(e){return Dc.lookAt(e),Dc.updateMatrix(),this.applyMatrix4(Dc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(mr).negate(),this.translate(mr.x,mr.y,mr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new on(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&nt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ls);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){rt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ee(-1/0,-1/0,-1/0),new ee(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];zn.setFromBufferAttribute(r),this.morphTargetsRelative?(fn.addVectors(this.boundingBox.min,zn.min),this.boundingBox.expandByPoint(fn),fn.addVectors(this.boundingBox.max,zn.max),this.boundingBox.expandByPoint(fn)):(this.boundingBox.expandByPoint(zn.min),this.boundingBox.expandByPoint(zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&rt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Er);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){rt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ee,1/0);return}if(e){let i=this.boundingSphere.center;if(zn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Qr.setFromBufferAttribute(o),this.morphTargetsRelative?(fn.addVectors(zn.min,Qr.min),zn.expandByPoint(fn),fn.addVectors(zn.max,Qr.max),zn.expandByPoint(fn)):(zn.expandByPoint(Qr.min),zn.expandByPoint(Qr.max))}zn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)fn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(fn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,f=o.count;l<f;l++)fn.fromBufferAttribute(o,l),c&&(mr.fromBufferAttribute(e,l),fn.add(mr)),s=Math.max(s,i.distanceToSquared(fn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&rt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){rt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new xn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],c=[];for(let b=0;b<i.count;b++)o[b]=new ee,c[b]=new ee;let l=new ee,f=new ee,d=new ee,u=new Qe,m=new Qe,y=new Qe,P=new ee,v=new ee;function h(b,g,T){l.fromBufferAttribute(i,b),f.fromBufferAttribute(i,g),d.fromBufferAttribute(i,T),u.fromBufferAttribute(r,b),m.fromBufferAttribute(r,g),y.fromBufferAttribute(r,T),f.sub(l),d.sub(l),m.sub(u),y.sub(u);let S=1/(m.x*y.y-y.x*m.y);isFinite(S)&&(P.copy(f).multiplyScalar(y.y).addScaledVector(d,-m.y).multiplyScalar(S),v.copy(d).multiplyScalar(m.x).addScaledVector(f,-y.x).multiplyScalar(S),o[b].add(P),o[g].add(P),o[T].add(P),c[b].add(v),c[g].add(v),c[T].add(v))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let b=0,g=M.length;b<g;++b){let T=M[b],S=T.start,x=T.count;for(let E=S,p=S+x;E<p;E+=3)h(e.getX(E+0),e.getX(E+1),e.getX(E+2))}let A=new ee,w=new ee,R=new ee,C=new ee;function I(b){R.fromBufferAttribute(s,b),C.copy(R);let g=o[b];A.copy(g),A.sub(R.multiplyScalar(R.dot(g))).normalize(),w.crossVectors(C,g);let S=w.dot(c[b])<0?-1:1;a.setXYZW(b,A.x,A.y,A.z,S)}for(let b=0,g=M.length;b<g;++b){let T=M[b],S=T.start,x=T.count;for(let E=S,p=S+x;E<p;E+=3)I(e.getX(E+0)),I(e.getX(E+1)),I(e.getX(E+2))}this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new xn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,m=i.count;u<m;u++)i.setXYZ(u,0,0,0);let s=new ee,r=new ee,a=new ee,o=new ee,c=new ee,l=new ee,f=new ee,d=new ee;if(e)for(let u=0,m=e.count;u<m;u+=3){let y=e.getX(u+0),P=e.getX(u+1),v=e.getX(u+2);s.fromBufferAttribute(t,y),r.fromBufferAttribute(t,P),a.fromBufferAttribute(t,v),f.subVectors(a,r),d.subVectors(s,r),f.cross(d),o.fromBufferAttribute(i,y),c.fromBufferAttribute(i,P),l.fromBufferAttribute(i,v),o.add(f),c.add(f),l.add(f),i.setXYZ(y,o.x,o.y,o.z),i.setXYZ(P,c.x,c.y,c.z),i.setXYZ(v,l.x,l.y,l.z)}else for(let u=0,m=t.count;u<m;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),f.subVectors(a,r),d.subVectors(s,r),f.cross(d),i.setXYZ(u+0,f.x,f.y,f.z),i.setXYZ(u+1,f.x,f.y,f.z),i.setXYZ(u+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)fn.fromBufferAttribute(e,t),fn.normalize(),e.setXYZ(t,fn.x,fn.y,fn.z)}toNonIndexed(){function e(o,c){let l=o.array,f=o.itemSize,d=o.normalized,u=new l.constructor(c.length*f),m=0,y=0;for(let P=0,v=c.length;P<v;P++){o.isInterleavedBufferAttribute?m=c[P]*o.data.stride+o.offset:m=c[P]*f;for(let h=0;h<f;h++)u[y++]=l[m++]}return new xn(u,f,d)}if(this.index===null)return nt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,i);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let f=0,d=l.length;f<d;f++){let u=l[f],m=e(u,i);c.push(m)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],f=[];for(let d=0,u=l.length;d<u;d++){let m=l[d];f.push(m.toJSON(e.data))}f.length>0&&(s[c]=f,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let l in s){let f=s[l];this.setAttribute(l,f.clone(t))}let r=e.morphAttributes;for(let l in r){let f=[],d=r[l];for(let u=0,m=d.length;u<m;u++)f.push(d[u].clone(t));this.morphAttributes[l]=f}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,f=a.length;l<f;l++){let d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Fc=new ee,z0=new ee,H0=new lt,mi=class{constructor(e=new ee(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Fc.subVectors(i,t).cross(z0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(Fc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||H0.getNormalMatrix(e),s=this.coplanarPoint(Fc).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},V0=0,Vs=class extends Ti{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:V0++}),this.uuid=Fr(),this.name="",this.type="Material",this.blending=Ir,this.side=fs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Yc,this.blendDst=Zc,this.blendEquation=xi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new xt(0,0,0),this.blendAlpha=0,this.depthFunc=Mr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Sf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Mo,this.stencilZFail=Mo,this.stencilZPass=Mo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){nt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){nt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new xt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new mi().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Qe().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Qe().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Vi=new ee,Nc=new ee,oo=new ee,lo=new ee,No=class{constructor(e=new ee,t=new ee(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Vi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Vi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Vi.copy(this.origin).addScaledVector(this.direction,t),Vi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Nc.copy(e).add(t).multiplyScalar(.5),oo.copy(t).sub(e).normalize(),lo.copy(this.origin).sub(Nc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(oo),o=lo.dot(this.direction),c=-lo.dot(oo),l=lo.lengthSq(),f=Math.abs(1-a*a),d,u,m,y;if(f>0)if(d=a*c-o,u=a*o-c,y=r*f,d>=0)if(u>=-y)if(u<=y){let P=1/f;d*=P,u*=P,m=d*(d+a*u+2*o)+u*(a*d+u+2*c)+l}else u=r,d=Math.max(0,-(a*u+o)),m=-d*d+u*(u+2*c)+l;else u=-r,d=Math.max(0,-(a*u+o)),m=-d*d+u*(u+2*c)+l;else u<=-y?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-c),r),m=-d*d+u*(u+2*c)+l):u<=y?(d=0,u=Math.min(Math.max(-r,-c),r),m=u*(u+2*c)+l):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-c),r),m=-d*d+u*(u+2*c)+l);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),m=-d*d+u*(u+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Nc).addScaledVector(oo,u),m}intersectSphere(e,t){if(e.radius<0)return null;Vi.subVectors(e.center,this.origin);let i=Vi.dot(this.direction),s=Vi.dot(Vi)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,c,l=1/this.direction.x,f=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(i=(e.min.x-u.x)*l,s=(e.max.x-u.x)*l):(i=(e.max.x-u.x)*l,s=(e.min.x-u.x)*l),f>=0?(r=(e.min.y-u.y)*f,a=(e.max.y-u.y)*f):(r=(e.max.y-u.y)*f,a=(e.min.y-u.y)*f),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-u.z)*d,c=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,c=(e.min.z-u.z)*d),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Vi)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,f=o.z,d=e.x-a.x,u=e.y-a.y,m=e.z-a.z,y=t.x-a.x,P=t.y-a.y,v=t.z-a.z,h=i.x-a.x,M=i.y-a.y,A=i.z-a.z,w=Math.abs(c),R=Math.abs(l),C=Math.abs(f),I,b,g,T,S,x,E,p,_,L,D,N;if(w>=R&&w>=C?(g=c,x=d,_=y,N=h,c>=0?(I=l,b=f,T=u,S=m,E=P,p=v,L=M,D=A):(I=f,b=l,T=m,S=u,E=v,p=P,L=A,D=M)):R>=C?(g=l,x=u,_=P,N=M,l>=0?(I=f,b=c,T=m,S=d,E=v,p=y,L=A,D=h):(I=c,b=f,T=d,S=m,E=y,p=v,L=h,D=A)):(g=f,x=m,_=v,N=A,f>=0?(I=c,b=l,T=d,S=u,E=y,p=P,L=h,D=M):(I=l,b=c,T=u,S=d,E=P,p=y,L=M,D=h)),g===0)return null;let F=I/g,O=b/g,k=1/g,W=T-F*x,V=S-O*x,G=E-F*_,q=p-O*_,X=L-F*N,z=D-O*N,$=X*q-z*G,Q=W*z-V*X,re=G*V-q*W;if(s){if($<0||Q<0||re<0)return null}else if(($<0||Q<0||re<0)&&($>0||Q>0||re>0))return null;let ie=$+Q+re;if(ie===0)return null;let ue=k*($*x+Q*_+re*N);return(ie>0?ue<0:ue>0)?null:this.at(ue/ie,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ua=class extends Vs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ai,this.combine=Jc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},$u=new Qt,ks=new No,co=new Er,Yu=new ee,ho=new ee,uo=new ee,fo=new ee,Uc=new ee,po=new ee,Zu=new ee,mo=new ee,ft=class extends jn{constructor(e=new vn,t=new ua){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){po.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let f=o[c],d=r[c];f!==0&&(Uc.fromBufferAttribute(d,e),a?po.addScaledVector(Uc,f):po.addScaledVector(Uc.sub(t),f))}t.add(po)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),co.copy(i.boundingSphere),co.applyMatrix4(r),ks.copy(e.ray).recast(e.near),!(co.containsPoint(ks.origin)===!1&&(ks.intersectSphere(co,Yu)===null||ks.origin.distanceToSquared(Yu)>(e.far-e.near)**2))&&($u.copy(r).invert(),ks.copy(e.ray).applyMatrix4($u),!(i.boundingBox!==null&&ks.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ks)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,f=r.attributes.uv1,d=r.attributes.normal,u=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let y=0,P=u.length;y<P;y++){let v=u[y],h=a[v.materialIndex],M=Math.max(v.start,m.start),A=Math.min(o.count,Math.min(v.start+v.count,m.start+m.count));for(let w=M,R=A;w<R;w+=3){let C=o.getX(w),I=o.getX(w+1),b=o.getX(w+2);s=go(this,h,e,i,l,f,d,C,I,b),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=v.materialIndex,t.push(s))}}else{let y=Math.max(0,m.start),P=Math.min(o.count,m.start+m.count);for(let v=y,h=P;v<h;v+=3){let M=o.getX(v),A=o.getX(v+1),w=o.getX(v+2);s=go(this,a,e,i,l,f,d,M,A,w),s&&(s.faceIndex=Math.floor(v/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let y=0,P=u.length;y<P;y++){let v=u[y],h=a[v.materialIndex],M=Math.max(v.start,m.start),A=Math.min(c.count,Math.min(v.start+v.count,m.start+m.count));for(let w=M,R=A;w<R;w+=3){let C=w,I=w+1,b=w+2;s=go(this,h,e,i,l,f,d,C,I,b),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=v.materialIndex,t.push(s))}}else{let y=Math.max(0,m.start),P=Math.min(c.count,m.start+m.count);for(let v=y,h=P;v<h;v+=3){let M=v,A=v+1,w=v+2;s=go(this,a,e,i,l,f,d,M,A,w),s&&(s.faceIndex=Math.floor(v/3),t.push(s))}}}};function G0(n,e,t,i,s,r,a,o){let c;if(e.side===Ln?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,e.side===fs,o),c===null)return null;mo.copy(o),mo.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(mo);return l<t.near||l>t.far?null:{distance:l,point:mo.clone(),object:n}}function go(n,e,t,i,s,r,a,o,c,l){n.getVertexPosition(o,ho),n.getVertexPosition(c,uo),n.getVertexPosition(l,fo);let f=G0(n,e,t,i,ho,uo,fo,Zu);if(f){let d=new ee;os.getBarycoord(Zu,ho,uo,fo,d),s&&(f.uv=os.getInterpolatedAttribute(s,o,c,l,d,new Qe)),r&&(f.uv1=os.getInterpolatedAttribute(r,o,c,l,d,new Qe)),a&&(f.normal=os.getInterpolatedAttribute(a,o,c,l,d,new ee),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));let u={a:o,b:c,c:l,normal:new ee,materialIndex:0};os.getNormal(ho,uo,fo,u.normal),f.face=u,f.barycoord=d}return f}var ei=class extends In{constructor(e=null,t=1,i=1,s,r,a,o,c,l=dn,f=dn,d,u){super(null,a,o,c,l,f,s,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Os=new Er,W0=new Qe(.5,.5),xo=new ee,fa=class{constructor(e=new mi,t=new mi,i=new mi,s=new mi,r=new mi,a=new mi){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=gi,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],f=r[4],d=r[5],u=r[6],m=r[7],y=r[8],P=r[9],v=r[10],h=r[11],M=r[12],A=r[13],w=r[14],R=r[15];if(s[0].setComponents(l-a,m-f,h-y,R-M).normalize(),s[1].setComponents(l+a,m+f,h+y,R+M).normalize(),s[2].setComponents(l+o,m+d,h+P,R+A).normalize(),s[3].setComponents(l-o,m-d,h-P,R-A).normalize(),i)s[4].setComponents(c,u,v,w).normalize(),s[5].setComponents(l-c,m-u,h-v,R-w).normalize();else if(s[4].setComponents(l-c,m-u,h-v,R-w).normalize(),t===gi)s[5].setComponents(l+c,m+u,h+v,R+w).normalize();else if(t===ra)s[5].setComponents(c,u,v,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Os.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Os.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Os)}intersectsSprite(e){Os.center.set(0,0,0);let t=W0.distanceTo(e.center);return Os.radius=.7071067811865476+t,Os.applyMatrix4(e.matrixWorld),this.intersectsSphere(Os)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(xo.x=s.normal.x>0?e.max.x:e.min.x,xo.y=s.normal.y>0?e.max.y:e.min.y,xo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(xo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var da=class extends In{constructor(e=[],t=ps,i,s,r,a,o,c,l,f){super(e,t,i,s,r,a,o,c,l,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Tr=class extends In{constructor(e,t,i,s,r,a,o,c,l){super(e,t,i,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ri=class extends In{constructor(e,t,i=Xn,s,r,a,o=dn,c=dn,l,f=Ei,d=1){if(f!==Ei&&f!==ms)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,s,r,a,o,c,f,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new wr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Uo=class extends Ri{constructor(e,t=Xn,i=ps,s,r,a=dn,o=dn,c,l=Ei){let f={width:e,height:e,depth:1},d=[f,f,f,f,f,f];super(e,e,t,i,s,r,a,o,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},pa=class extends In{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ar=class n extends vn{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],f=[],d=[],u=0,m=0;y("z","y","x",-1,-1,i,t,e,a,r,0),y("z","y","x",1,-1,i,t,-e,a,r,1),y("x","z","y",1,1,e,i,t,s,a,2),y("x","z","y",1,-1,e,i,-t,s,a,3),y("x","y","z",1,-1,e,t,i,s,r,4),y("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new on(l,3)),this.setAttribute("normal",new on(f,3)),this.setAttribute("uv",new on(d,2));function y(P,v,h,M,A,w,R,C,I,b,g){let T=w/I,S=R/b,x=w/2,E=R/2,p=C/2,_=I+1,L=b+1,D=0,N=0,F=new ee;for(let O=0;O<L;O++){let k=O*S-E;for(let W=0;W<_;W++){let V=W*T-x;F[P]=V*M,F[v]=k*A,F[h]=p,l.push(F.x,F.y,F.z),F[P]=0,F[v]=0,F[h]=C>0?1:-1,f.push(F.x,F.y,F.z),d.push(W/I),d.push(1-O/b),D+=1}}for(let O=0;O<b;O++)for(let k=0;k<I;k++){let W=u+k+_*O,V=u+k+_*(O+1),G=u+(k+1)+_*(O+1),q=u+(k+1)+_*O;c.push(W,V,q),c.push(V,G,q),N+=6}o.addGroup(m,N,g),m+=N,u+=D}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Yt=class n extends vn{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),c=Math.floor(s),l=o+1,f=c+1,d=e/o,u=t/c,m=[],y=[],P=[],v=[];for(let h=0;h<f;h++){let M=h*u-a;for(let A=0;A<l;A++){let w=A*d-r;y.push(w,-M,0),P.push(0,0,1),v.push(A/o),v.push(1-h/c)}}for(let h=0;h<c;h++)for(let M=0;M<o;M++){let A=M+l*h,w=M+l*(h+1),R=M+1+l*(h+1),C=M+1+l*h;m.push(A,w,C),m.push(w,R,C)}this.setIndex(m),this.setAttribute("position",new on(y,3)),this.setAttribute("normal",new on(P,3)),this.setAttribute("uv",new on(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var Rr=class n extends vn{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(a+o,Math.PI),l=0,f=[],d=new ee,u=new ee,m=[],y=[],P=[],v=[];for(let h=0;h<=i;h++){let M=[],A=h/i,w=a+A*o,R=e*Math.cos(w),C=Math.sqrt(e*e-R*R),I=0;h===0&&a===0?I=.5/t:h===i&&c===Math.PI&&(I=-.5/t);for(let b=0;b<=t;b++){let g=b/t,T=s+g*r;d.x=-C*Math.cos(T),d.y=R,d.z=C*Math.sin(T),y.push(d.x,d.y,d.z),u.copy(d).normalize(),P.push(u.x,u.y,u.z),v.push(g+I,1-A),M.push(l++)}f.push(M)}for(let h=0;h<i;h++)for(let M=0;M<t;M++){let A=f[h][M+1],w=f[h][M],R=f[h+1][M],C=f[h+1][M+1];(h!==0||a>0)&&m.push(A,w,C),(h!==i-1||c<Math.PI)&&m.push(w,R,C)}this.setIndex(m),this.setAttribute("position",new on(y,3)),this.setAttribute("normal",new on(P,3)),this.setAttribute("uv",new on(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function Ws(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(Ju(s))s.isRenderTargetTexture?(nt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Ju(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function En(n){let e={};for(let t=0;t<n.length;t++){let i=Ws(n[t]);for(let s in i)e[s]=i[s]}return e}function Ju(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function q0(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function gh(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:St.workingColorSpace}var kf={clone:Ws,merge:En},X0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Rt=class extends Vs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=X0,this.fragmentShader=$0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ws(e.uniforms),this.uniformsGroups=q0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new xt().setHex(s.value);break;case"v2":this.uniforms[i].value=new Qe().fromArray(s.value);break;case"v3":this.uniforms[i].value=new ee().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Et().fromArray(s.value);break;case"m3":this.uniforms[i].value=new lt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Qt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ko=class extends Rt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Oo=class extends Vs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=bf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Bo=class extends Vs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function gr(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function kc(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var cs=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},zo=class extends cs{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Bc,endingEnd:Bc}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case zc:r=e,o=2*t-i;break;case Hc:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case zc:a=e,c=2*i-t;break;case Hc:a=1,c=i+s[1]-s[0];break;default:a=e-1,c=t}let l=(i-t)*.5,f=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-i),this._offsetPrev=r*f,this._offsetNext=a*f}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,f=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,m=this._weightNext,y=(i-t)/(s-t),P=y*y,v=P*y,h=-u*v+2*u*P-u*y,M=(1+u)*v+(-1.5-2*u)*P+(-.5+u)*y+1,A=(-1-m)*v+(1.5+m)*P+.5*y,w=m*v-m*P;for(let R=0;R!==o;++R)r[R]=h*a[f+R]+M*a[l+R]+A*a[c+R]+w*a[d+R];return r}},Ho=class extends cs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,f=(i-t)/(s-t),d=1-f;for(let u=0;u!==o;++u)r[u]=a[l+u]*d+a[c+u]*f;return r}},Vo=class extends cs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Go=class extends cs{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,f=this.inTangents,d=this.outTangents;if(!f||!d){let y=(i-t)/(s-t),P=1-y;for(let v=0;v!==o;++v)r[v]=a[l+v]*P+a[c+v]*y;return r}let u=o*2,m=e-1;for(let y=0;y!==o;++y){let P=a[l+y],v=a[c+y],h=m*u+y*2,M=d[h],A=d[h+1],w=e*u+y*2,R=f[w],C=f[w+1],I=Z0(i,t,M,R,s);r[y]=Of(I,P,A,C,v)}return r}};function Of(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function Y0(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function Z0(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=Of(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let c=Y0(r,e,t,i,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var Gn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=gr(t,this.TimeBufferType),this.values=gr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:gr(e.times,Array),values:gr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),kc(e.settings)&&(i.settings={inTangents:gr(e.settings.inTangents,Array),outTangents:gr(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Vo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ho(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new zo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Go(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case na:t=this.InterpolantFactoryMethodDiscrete;break;case Io:t=this.InterpolantFactoryMethodLinear;break;case _o:t=this.InterpolantFactoryMethodSmooth;break;case Oc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return nt("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return na;case this.InterpolantFactoryMethodLinear:return Io;case this.InterpolantFactoryMethodSmooth:return _o;case this.InterpolantFactoryMethodBezier:return Oc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;kc(this.settings)&&(Ku(this.settings.inTangents,e),Ku(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(rt("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(rt("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){rt("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){rt("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&o0(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){rt("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===_o,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],f=e[o+1];if(l!==f&&(o!==1||l!==e[0]))if(s)c=!0;else{let d=o*i,u=d-i,m=d+i;for(let y=0;y!==i;++y){let P=t[d+y];if(P!==t[u+y]||P!==t[m+y]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let d=o*i,u=a*i;for(let m=0;m!==i;++m)t[u+m]=t[d+m]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,c=a*i,l=0;l!==i;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,kc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Ku(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Gn.prototype.ValueTypeName="";Gn.prototype.TimeBufferType=Float32Array;Gn.prototype.ValueBufferType=Float32Array;Gn.prototype.DefaultInterpolation=Io;var hs=class extends Gn{constructor(e,t,i){super(e,t,i)}};hs.prototype.ValueTypeName="bool";hs.prototype.ValueBufferType=Array;hs.prototype.DefaultInterpolation=na;hs.prototype.InterpolantFactoryMethodLinear=void 0;hs.prototype.InterpolantFactoryMethodSmooth=void 0;var Wo=class extends Gn{constructor(e,t,i,s){super(e,t,i,s)}};Wo.prototype.ValueTypeName="color";var qo=class extends Gn{constructor(e,t,i,s){super(e,t,i,s)}};qo.prototype.ValueTypeName="number";var Xo=class extends cs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-t)/(s-t),l=e*o;for(let f=l+o;l!==f;l+=4)Vn.slerpFlat(r,0,a,l-o,a,l,c);return r}},ma=class extends Gn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Xo(this.times,this.values,this.getValueSize(),e)}};ma.prototype.ValueTypeName="quaternion";ma.prototype.InterpolantFactoryMethodSmooth=void 0;var us=class extends Gn{constructor(e,t,i){super(e,t,i)}};us.prototype.ValueTypeName="string";us.prototype.ValueBufferType=Array;us.prototype.DefaultInterpolation=na;us.prototype.InterpolantFactoryMethodLinear=void 0;us.prototype.InterpolantFactoryMethodSmooth=void 0;var $o=class extends Gn{constructor(e,t,i,s){super(e,t,i,s)}};$o.prototype.ValueTypeName="vector";var Yo=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(f){o++,r===!1&&s.onStart!==void 0&&s.onStart(f,a,o),r=!0},this.itemEnd=function(f){a++,s.onProgress!==void 0&&s.onProgress(f,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),c?c(f):f},this.setURLModifier=function(f){return c=f,this},this.addHandler=function(f,d){return l.push(f,d),this},this.removeHandler=function(f){let d=l.indexOf(f);return d!==-1&&l.splice(d,2),this},this.getHandler=function(f){for(let d=0,u=l.length;d<u;d+=2){let m=l[d],y=l[d+1];if(m.global&&(m.lastIndex=0),m.test(f))return y}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Bf=new Yo,Zo=class{constructor(e){this.manager=e!==void 0?e:Bf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Zo.DEFAULT_MATERIAL_NAME="__DEFAULT";var vo=new ee,yo=new Vn,wi=new ee,ti=class extends jn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Qt,this.projectionMatrix=new Qt,this.projectionMatrixInverse=new Qt,this.coordinateSystem=gi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(vo,yo,wi),wi.x===1&&wi.y===1&&wi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(vo,yo,wi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(vo,yo,wi),wi.x===1&&wi.y===1&&wi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(vo,yo,wi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},as=new ee,ju=new Qe,Qu=new Qe,gn=class extends ti{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=br*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ea*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return br*2*Math.atan(Math.tan(ea*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){as.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(as.x,as.y).multiplyScalar(-e/as.z),as.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(as.x,as.y).multiplyScalar(-e/as.z)}getViewSize(e,t){return this.getViewBounds(e,ju,Qu),t.subVectors(Qu,ju)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ea*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*i/l,s*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var qi=class extends ti{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=f*this.view.offsetY,c=o-f*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var xr=-90,vr=1,Cr=class extends jn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new gn(xr,vr,e,t);s.layers=this.layers,this.add(s);let r=new gn(xr,vr,e,t);r.layers=this.layers,this.add(r);let a=new gn(xr,vr,e,t);a.layers=this.layers,this.add(a);let o=new gn(xr,vr,e,t);o.layers=this.layers,this.add(o);let c=new gn(xr,vr,e,t);c.layers=this.layers,this.add(c);let l=new gn(xr,vr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===gi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===ra)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,f]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),y=e.xr.enabled;e.xr.enabled=!1;let P=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let v=!1;e.isWebGLRenderer===!0?v=e.state.buffers.depth.getReversed():v=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,4,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.generateMipmaps=P,e.setRenderTarget(i,5,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),e.setRenderTarget(d,u,m),e.xr.enabled=y,i.texture.needsPMREMUpdate=!0}},Jo=class extends gn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var xh="\\[\\]\\.:\\/",J0=new RegExp("["+xh+"]","g"),vh="[^"+xh+"]",K0="[^"+xh.replace("\\.","")+"]",j0=/((?:WC+[\/:])*)/.source.replace("WC",vh),Q0=/(WCOD+)?/.source.replace("WCOD",K0),em=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",vh),tm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",vh),nm=new RegExp("^"+j0+Q0+em+tm+"$"),im=["material","materials","bones","map"],Vc=class{constructor(e,t,i){let s=i||$t.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},$t=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(J0,"")}static parseTrackName(e){let t=nm.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);im.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=i(o.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){nt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){rt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){rt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){rt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===l){l=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){rt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){rt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){rt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){rt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;rt("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){rt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){rt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};$t.Composite=Vc;$t.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};$t.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};$t.prototype.GetterByBindingType=[$t.prototype._getValue_direct,$t.prototype._getValue_array,$t.prototype._getValue_arrayElement,$t.prototype._getValue_toArray];$t.prototype.SetterByBindingTypeAndVersioning=[[$t.prototype._setValue_direct,$t.prototype._setValue_direct_setNeedsUpdate,$t.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[$t.prototype._setValue_array,$t.prototype._setValue_array_setNeedsUpdate,$t.prototype._setValue_array_setMatrixWorldNeedsUpdate],[$t.prototype._setValue_arrayElement,$t.prototype._setValue_arrayElement_setNeedsUpdate,$t.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[$t.prototype._setValue_fromArray,$t.prototype._setValue_fromArray_setNeedsUpdate,$t.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var __=new Float32Array(1);var Sh=class Sh{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};Sh.prototype.isMatrix2=!0;var Gc=Sh;function yh(n,e,t,i){let s=sm(i);switch(t){case ch:return n*e;case ya:return n*e/s.components*s.byteLength;case rl:return n*e/s.components*s.byteLength;case Ci:return n*e*2/s.components*s.byteLength;case al:return n*e*2/s.components*s.byteLength;case hh:return n*e*3/s.components*s.byteLength;case cn:return n*e*4/s.components*s.byteLength;case ol:return n*e*4/s.components*s.byteLength;case _a:case Ma:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ba:case wa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case cl:case ul:return Math.max(n,16)*Math.max(e,8)/4;case ll:case hl:return Math.max(n,8)*Math.max(e,8)/2;case fl:case dl:case ml:case gl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case pl:case Sa:case xl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case vl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case yl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case _l:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Ml:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case bl:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case wl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Sl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case El:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Tl:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Al:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Rl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Cl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Pl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Il:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Ll:case Dl:case Fl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Nl:case Ul:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Ea:case kl:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function sm(n){switch(n){case qn:case rh:return{byteLength:1,components:1};case Lr:case ah:case Ct:return{byteLength:2,components:1};case il:case sl:return{byteLength:2,components:4};case Xn:case nl:case Nn:return{byteLength:4,components:1};case oh:case lh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?nt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");function od(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function am(n){let e=new WeakMap;function t(o,c){let l=o.array,f=o.usage,d=l.byteLength,u=n.createBuffer();n.bindBuffer(c,u),n.bufferData(c,l,f),o.onUploadCallback();let m;if(l instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)m=n.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?m=n.HALF_FLOAT:m=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)m=n.SHORT;else if(l instanceof Uint32Array)m=n.UNSIGNED_INT;else if(l instanceof Int32Array)m=n.INT;else if(l instanceof Int8Array)m=n.BYTE;else if(l instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:m,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,c,l){let f=c.array,d=c.updateRanges;if(n.bindBuffer(l,o),d.length===0)n.bufferSubData(l,0,f);else{d.sort((m,y)=>m.start-y.start);let u=0;for(let m=1;m<d.length;m++){let y=d[u],P=d[m];P.start<=y.start+y.count+1?y.count=Math.max(y.count,P.start+P.count-y.start):(++u,d[u]=P)}d.length=u+1;for(let m=0,y=d.length;m<y;m++){let P=d[m];n.bufferSubData(l,P.start*f.BYTES_PER_ELEMENT,f,P.start,P.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(n.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let f=e.get(o);(!f||f.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var om=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,lm=`#ifdef USE_ALPHAHASH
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
#endif`,cm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,hm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,um=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,fm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,dm=`#ifdef USE_AOMAP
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
#endif`,pm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,mm=`#ifdef USE_BATCHING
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
#endif`,gm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,xm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,vm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ym=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,_m=`#ifdef USE_IRIDESCENCE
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
#endif`,Mm=`#ifdef USE_BUMPMAP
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
#endif`,bm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,wm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Sm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Em=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Tm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Am=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Rm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Cm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Pm=`#define PI 3.141592653589793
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
} // validated`,Im=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Lm=`vec3 transformedNormal = objectNormal;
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
#endif`,Dm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Fm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Nm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Um=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,km="gl_FragColor = linearToOutputTexel( gl_FragColor );",Om=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Bm=`#ifdef USE_ENVMAP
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
#endif`,zm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Hm=`#ifdef USE_ENVMAP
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
#endif`,Vm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Gm=`#ifdef USE_ENVMAP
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
#endif`,Wm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,qm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Xm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,$m=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ym=`#ifdef USE_GRADIENTMAP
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
}`,Zm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Jm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Km=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,jm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Qm=`#ifdef USE_ENVMAP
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
#endif`,eg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,tg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ng=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ig=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,sg=`PhysicalMaterial material;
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
#endif`,rg=`uniform sampler2D dfgLUT;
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
}`,ag=`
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
#endif`,og=`#if defined( RE_IndirectDiffuse )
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
#endif`,lg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,cg=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,hg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ug=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,pg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,mg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,gg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,xg=`#if defined( USE_POINTS_UV )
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
#endif`,vg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,yg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,_g=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Mg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,bg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wg=`#ifdef USE_MORPHTARGETS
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
#endif`,Sg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Eg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Tg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ag=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Pg=`#ifdef USE_NORMALMAP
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
#endif`,Ig=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Lg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Dg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Fg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ng=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ug=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,kg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Og=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Bg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,zg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Hg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Vg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Gg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Xg=`float getShadowMask() {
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
}`,$g=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Yg=`#ifdef USE_SKINNING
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
#endif`,Zg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Jg=`#ifdef USE_SKINNING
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
#endif`,Kg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,jg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Qg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,e1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,t1=`#ifdef USE_TRANSMISSION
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
#endif`,n1=`#ifdef USE_TRANSMISSION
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
#endif`,i1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,s1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,r1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,a1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,o1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,l1=`uniform sampler2D t2D;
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
}`,c1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,h1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,u1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,f1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,d1=`#include <common>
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
}`,p1=`#if DEPTH_PACKING == 3200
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
}`,m1=`#define DISTANCE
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
}`,g1=`#define DISTANCE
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
}`,x1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,v1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,y1=`uniform float scale;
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
}`,_1=`uniform vec3 diffuse;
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
}`,M1=`#include <common>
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
}`,b1=`uniform vec3 diffuse;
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
}`,w1=`#define LAMBERT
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
}`,S1=`#define LAMBERT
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
}`,E1=`#define MATCAP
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
}`,T1=`#define MATCAP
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
}`,A1=`#define NORMAL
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
}`,R1=`#define NORMAL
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
}`,C1=`#define PHONG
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
}`,P1=`#define PHONG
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
}`,I1=`#define STANDARD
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
}`,L1=`#define STANDARD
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
}`,D1=`#define TOON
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
}`,F1=`#define TOON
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
}`,N1=`uniform float size;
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
}`,U1=`uniform vec3 diffuse;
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
}`,k1=`#include <common>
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
}`,O1=`uniform vec3 color;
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
}`,B1=`uniform float rotation;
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
}`,z1=`uniform vec3 diffuse;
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
}`,dt={alphahash_fragment:om,alphahash_pars_fragment:lm,alphamap_fragment:cm,alphamap_pars_fragment:hm,alphatest_fragment:um,alphatest_pars_fragment:fm,aomap_fragment:dm,aomap_pars_fragment:pm,batching_pars_vertex:mm,batching_vertex:gm,begin_vertex:xm,beginnormal_vertex:vm,bsdfs:ym,iridescence_fragment:_m,bumpmap_pars_fragment:Mm,clipping_planes_fragment:bm,clipping_planes_pars_fragment:wm,clipping_planes_pars_vertex:Sm,clipping_planes_vertex:Em,color_fragment:Tm,color_pars_fragment:Am,color_pars_vertex:Rm,color_vertex:Cm,common:Pm,cube_uv_reflection_fragment:Im,defaultnormal_vertex:Lm,displacementmap_pars_vertex:Dm,displacementmap_vertex:Fm,emissivemap_fragment:Nm,emissivemap_pars_fragment:Um,colorspace_fragment:km,colorspace_pars_fragment:Om,envmap_fragment:Bm,envmap_common_pars_fragment:zm,envmap_pars_fragment:Hm,envmap_pars_vertex:Vm,envmap_physical_pars_fragment:Qm,envmap_vertex:Gm,fog_vertex:Wm,fog_pars_vertex:qm,fog_fragment:Xm,fog_pars_fragment:$m,gradientmap_pars_fragment:Ym,lightmap_pars_fragment:Zm,lights_lambert_fragment:Jm,lights_lambert_pars_fragment:Km,lights_pars_begin:jm,lights_toon_fragment:eg,lights_toon_pars_fragment:tg,lights_phong_fragment:ng,lights_phong_pars_fragment:ig,lights_physical_fragment:sg,lights_physical_pars_fragment:rg,lights_fragment_begin:ag,lights_fragment_maps:og,lights_fragment_end:lg,lightprobes_pars_fragment:cg,logdepthbuf_fragment:hg,logdepthbuf_pars_fragment:ug,logdepthbuf_pars_vertex:fg,logdepthbuf_vertex:dg,map_fragment:pg,map_pars_fragment:mg,map_particle_fragment:gg,map_particle_pars_fragment:xg,metalnessmap_fragment:vg,metalnessmap_pars_fragment:yg,morphinstance_vertex:_g,morphcolor_vertex:Mg,morphnormal_vertex:bg,morphtarget_pars_vertex:wg,morphtarget_vertex:Sg,normal_fragment_begin:Eg,normal_fragment_maps:Tg,normal_pars_fragment:Ag,normal_pars_vertex:Rg,normal_vertex:Cg,normalmap_pars_fragment:Pg,clearcoat_normal_fragment_begin:Ig,clearcoat_normal_fragment_maps:Lg,clearcoat_pars_fragment:Dg,iridescence_pars_fragment:Fg,opaque_fragment:Ng,packing:Ug,premultiplied_alpha_fragment:kg,project_vertex:Og,dithering_fragment:Bg,dithering_pars_fragment:zg,roughnessmap_fragment:Hg,roughnessmap_pars_fragment:Vg,shadowmap_pars_fragment:Gg,shadowmap_pars_vertex:Wg,shadowmap_vertex:qg,shadowmask_pars_fragment:Xg,skinbase_vertex:$g,skinning_pars_vertex:Yg,skinning_vertex:Zg,skinnormal_vertex:Jg,specularmap_fragment:Kg,specularmap_pars_fragment:jg,tonemapping_fragment:Qg,tonemapping_pars_fragment:e1,transmission_fragment:t1,transmission_pars_fragment:n1,uv_pars_fragment:i1,uv_pars_vertex:s1,uv_vertex:r1,worldpos_vertex:a1,background_vert:o1,background_frag:l1,backgroundCube_vert:c1,backgroundCube_frag:h1,cube_vert:u1,cube_frag:f1,depth_vert:d1,depth_frag:p1,distance_vert:m1,distance_frag:g1,equirect_vert:x1,equirect_frag:v1,linedashed_vert:y1,linedashed_frag:_1,meshbasic_vert:M1,meshbasic_frag:b1,meshlambert_vert:w1,meshlambert_frag:S1,meshmatcap_vert:E1,meshmatcap_frag:T1,meshnormal_vert:A1,meshnormal_frag:R1,meshphong_vert:C1,meshphong_frag:P1,meshphysical_vert:I1,meshphysical_frag:L1,meshtoon_vert:D1,meshtoon_frag:F1,points_vert:N1,points_frag:U1,shadow_vert:k1,shadow_frag:O1,sprite_vert:B1,sprite_frag:z1},Fe={common:{diffuse:{value:new xt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new lt}},envmap:{envMap:{value:null},envMapRotation:{value:new lt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new lt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new lt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new lt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new lt},normalScale:{value:new Qe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new lt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new lt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new lt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new lt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new xt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new ee},probesMax:{value:new ee},probesResolution:{value:new ee}},points:{diffuse:{value:new xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0},uvTransform:{value:new lt}},sprite:{diffuse:{value:new xt(16777215)},opacity:{value:1},center:{value:new Qe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}}},Ii={basic:{uniforms:En([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.fog]),vertexShader:dt.meshbasic_vert,fragmentShader:dt.meshbasic_frag},lambert:{uniforms:En([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,Fe.lights,{emissive:{value:new xt(0)},envMapIntensity:{value:1}}]),vertexShader:dt.meshlambert_vert,fragmentShader:dt.meshlambert_frag},phong:{uniforms:En([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,Fe.lights,{emissive:{value:new xt(0)},specular:{value:new xt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:dt.meshphong_vert,fragmentShader:dt.meshphong_frag},standard:{uniforms:En([Fe.common,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.roughnessmap,Fe.metalnessmap,Fe.fog,Fe.lights,{emissive:{value:new xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag},toon:{uniforms:En([Fe.common,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.gradientmap,Fe.fog,Fe.lights,{emissive:{value:new xt(0)}}]),vertexShader:dt.meshtoon_vert,fragmentShader:dt.meshtoon_frag},matcap:{uniforms:En([Fe.common,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,{matcap:{value:null}}]),vertexShader:dt.meshmatcap_vert,fragmentShader:dt.meshmatcap_frag},points:{uniforms:En([Fe.points,Fe.fog]),vertexShader:dt.points_vert,fragmentShader:dt.points_frag},dashed:{uniforms:En([Fe.common,Fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:dt.linedashed_vert,fragmentShader:dt.linedashed_frag},depth:{uniforms:En([Fe.common,Fe.displacementmap]),vertexShader:dt.depth_vert,fragmentShader:dt.depth_frag},normal:{uniforms:En([Fe.common,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,{opacity:{value:1}}]),vertexShader:dt.meshnormal_vert,fragmentShader:dt.meshnormal_frag},sprite:{uniforms:En([Fe.sprite,Fe.fog]),vertexShader:dt.sprite_vert,fragmentShader:dt.sprite_frag},background:{uniforms:{uvTransform:{value:new lt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:dt.background_vert,fragmentShader:dt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new lt}},vertexShader:dt.backgroundCube_vert,fragmentShader:dt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:dt.cube_vert,fragmentShader:dt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:dt.equirect_vert,fragmentShader:dt.equirect_frag},distance:{uniforms:En([Fe.common,Fe.displacementmap,{referencePosition:{value:new ee},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:dt.distance_vert,fragmentShader:dt.distance_frag},shadow:{uniforms:En([Fe.lights,Fe.fog,{color:{value:new xt(0)},opacity:{value:1}}]),vertexShader:dt.shadow_vert,fragmentShader:dt.shadow_frag}};Ii.physical={uniforms:En([Ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new lt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new lt},clearcoatNormalScale:{value:new Qe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new lt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new lt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new lt},sheen:{value:0},sheenColor:{value:new xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new lt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new lt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new lt},transmissionSamplerSize:{value:new Qe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new lt},attenuationDistance:{value:0},attenuationColor:{value:new xt(0)},specularColor:{value:new xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new lt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new lt},anisotropyVector:{value:new Qe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new lt}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag};var zl={r:0,b:0,g:0},H1=new Qt,ld=new lt;ld.set(-1,0,0,0,1,0,0,0,1);function V1(n,e,t,i,s,r){let a=new xt(0),o=s===!0?0:1,c,l,f=null,d=0,u=null;function m(M){let A=M.isScene===!0?M.background:null;if(A&&A.isTexture){let w=M.backgroundBlurriness>0;A=e.get(A,w)}return A}function y(M){let A=!1,w=m(M);w===null?v(a,o):w&&w.isColor&&(v(w,1),A=!0);let R=n.xr.getEnvironmentBlendMode();R==="additive"?t.buffers.color.setClear(0,0,0,1,r):R==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||A)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function P(M,A){let w=m(A);w&&(w.isCubeTexture||w.mapping===xa)?(l===void 0&&(l=new ft(new Ar(1,1,1),new Rt({name:"BackgroundCubeMaterial",uniforms:Ws(Ii.backgroundCube.uniforms),vertexShader:Ii.backgroundCube.vertexShader,fragmentShader:Ii.backgroundCube.fragmentShader,side:Ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(R,C,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=w,l.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(H1.makeRotationFromEuler(A.backgroundRotation)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(ld),l.material.toneMapped=St.getTransfer(w.colorSpace)!==Ot,(f!==w||d!==w.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,f=w,d=w.version,u=n.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null)):w&&w.isTexture&&(c===void 0&&(c=new ft(new Yt(2,2),new Rt({name:"BackgroundMaterial",uniforms:Ws(Ii.background.uniforms),vertexShader:Ii.background.vertexShader,fragmentShader:Ii.background.fragmentShader,side:fs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=w,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.toneMapped=St.getTransfer(w.colorSpace)!==Ot,w.matrixAutoUpdate===!0&&w.updateMatrix(),c.material.uniforms.uvTransform.value.copy(w.matrix),(f!==w||d!==w.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,f=w,d=w.version,u=n.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function v(M,A){M.getRGB(zl,gh(n)),t.buffers.color.setClear(zl.r,zl.g,zl.b,A,r)}function h(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,A=1){a.set(M),o=A,v(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(M){o=M,v(a,o)},render:y,addToRenderList:P,dispose:h}}function G1(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function o(S,x,E,p,_){let L=!1,D=d(S,p,E,x);r!==D&&(r=D,l(r.object)),L=m(S,p,E,_),L&&y(S,p,E,_),_!==null&&e.update(_,n.ELEMENT_ARRAY_BUFFER),(L||a)&&(a=!1,w(S,x,E,p),_!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(_).buffer))}function c(){return n.createVertexArray()}function l(S){return n.bindVertexArray(S)}function f(S){return n.deleteVertexArray(S)}function d(S,x,E,p){let _=p.wireframe===!0,L=i[x.id];L===void 0&&(L={},i[x.id]=L);let D=S.isInstancedMesh===!0?S.id:0,N=L[D];N===void 0&&(N={},L[D]=N);let F=N[E.id];F===void 0&&(F={},N[E.id]=F);let O=F[_];return O===void 0&&(O=u(c()),F[_]=O),O}function u(S){let x=[],E=[],p=[];for(let _=0;_<t;_++)x[_]=0,E[_]=0,p[_]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:x,enabledAttributes:E,attributeDivisors:p,object:S,attributes:{},index:null}}function m(S,x,E,p){let _=r.attributes,L=x.attributes,D=0,N=E.getAttributes();for(let F in N)if(N[F].location>=0){let k=_[F],W=L[F];if(W===void 0&&(F==="instanceMatrix"&&S.instanceMatrix&&(W=S.instanceMatrix),F==="instanceColor"&&S.instanceColor&&(W=S.instanceColor)),k===void 0||k.attribute!==W||W&&k.data!==W.data)return!0;D++}return r.attributesNum!==D||r.index!==p}function y(S,x,E,p){let _={},L=x.attributes,D=0,N=E.getAttributes();for(let F in N)if(N[F].location>=0){let k=L[F];k===void 0&&(F==="instanceMatrix"&&S.instanceMatrix&&(k=S.instanceMatrix),F==="instanceColor"&&S.instanceColor&&(k=S.instanceColor));let W={};W.attribute=k,k&&k.data&&(W.data=k.data),_[F]=W,D++}r.attributes=_,r.attributesNum=D,r.index=p}function P(){let S=r.newAttributes;for(let x=0,E=S.length;x<E;x++)S[x]=0}function v(S){h(S,0)}function h(S,x){let E=r.newAttributes,p=r.enabledAttributes,_=r.attributeDivisors;E[S]=1,p[S]===0&&(n.enableVertexAttribArray(S),p[S]=1),_[S]!==x&&(n.vertexAttribDivisor(S,x),_[S]=x)}function M(){let S=r.newAttributes,x=r.enabledAttributes;for(let E=0,p=x.length;E<p;E++)x[E]!==S[E]&&(n.disableVertexAttribArray(E),x[E]=0)}function A(S,x,E,p,_,L,D){D===!0?n.vertexAttribIPointer(S,x,E,_,L):n.vertexAttribPointer(S,x,E,p,_,L)}function w(S,x,E,p){P();let _=p.attributes,L=E.getAttributes(),D=x.defaultAttributeValues;for(let N in L){let F=L[N];if(F.location>=0){let O=_[N];if(O===void 0&&(N==="instanceMatrix"&&S.instanceMatrix&&(O=S.instanceMatrix),N==="instanceColor"&&S.instanceColor&&(O=S.instanceColor)),O!==void 0){let k=O.normalized,W=O.itemSize,V=e.get(O);if(V===void 0)continue;let G=V.buffer,q=V.type,X=V.bytesPerElement,z=q===n.INT||q===n.UNSIGNED_INT||O.gpuType===nl;if(O.isInterleavedBufferAttribute){let $=O.data,Q=$.stride,re=O.offset;if($.isInstancedInterleavedBuffer){for(let ie=0;ie<F.locationSize;ie++)h(F.location+ie,$.meshPerAttribute);S.isInstancedMesh!==!0&&p._maxInstanceCount===void 0&&(p._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let ie=0;ie<F.locationSize;ie++)v(F.location+ie);n.bindBuffer(n.ARRAY_BUFFER,G);for(let ie=0;ie<F.locationSize;ie++)A(F.location+ie,W/F.locationSize,q,k,Q*X,(re+W/F.locationSize*ie)*X,z)}else{if(O.isInstancedBufferAttribute){for(let $=0;$<F.locationSize;$++)h(F.location+$,O.meshPerAttribute);S.isInstancedMesh!==!0&&p._maxInstanceCount===void 0&&(p._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let $=0;$<F.locationSize;$++)v(F.location+$);n.bindBuffer(n.ARRAY_BUFFER,G);for(let $=0;$<F.locationSize;$++)A(F.location+$,W/F.locationSize,q,k,W*X,W/F.locationSize*$*X,z)}}else if(D!==void 0){let k=D[N];if(k!==void 0)switch(k.length){case 2:n.vertexAttrib2fv(F.location,k);break;case 3:n.vertexAttrib3fv(F.location,k);break;case 4:n.vertexAttrib4fv(F.location,k);break;default:n.vertexAttrib1fv(F.location,k)}}}}M()}function R(){g();for(let S in i){let x=i[S];for(let E in x){let p=x[E];for(let _ in p){let L=p[_];for(let D in L)f(L[D].object),delete L[D];delete p[_]}}delete i[S]}}function C(S){if(i[S.id]===void 0)return;let x=i[S.id];for(let E in x){let p=x[E];for(let _ in p){let L=p[_];for(let D in L)f(L[D].object),delete L[D];delete p[_]}}delete i[S.id]}function I(S){for(let x in i){let E=i[x];for(let p in E){let _=E[p];if(_[S.id]===void 0)continue;let L=_[S.id];for(let D in L)f(L[D].object),delete L[D];delete _[S.id]}}}function b(S){for(let x in i){let E=i[x],p=S.isInstancedMesh===!0?S.id:0,_=E[p];if(_!==void 0){for(let L in _){let D=_[L];for(let N in D)f(D[N].object),delete D[N];delete _[L]}delete E[p],Object.keys(E).length===0&&delete i[x]}}}function g(){T(),a=!0,r!==s&&(r=s,l(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:g,resetDefaultState:T,dispose:R,releaseStatesOfGeometry:C,releaseStatesOfObject:b,releaseStatesOfProgram:I,initAttributes:P,enableAttribute:v,disableUnusedAttributes:M}}function W1(n,e,t){let i;function s(c){i=c}function r(c,l){n.drawArrays(i,c,l),t.update(l,i,1)}function a(c,l,f){f!==0&&(n.drawArraysInstanced(i,c,l,f),t.update(l,i,f))}function o(c,l,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,f);let u=0;for(let m=0;m<f;m++)u+=l[m];t.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function q1(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let I=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(I){return!(I!==cn&&i.convert(I)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(I){let b=I===Ct&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(I!==qn&&I!==Nn&&!b&&i.convert(I)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(I){if(I==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",f=c(l);f!==l&&(nt("WebGLRenderer:",l,"not supported, using",f,"instead."),l=f);let d=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&u===!1&&nt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),P=n.getParameter(n.MAX_TEXTURE_SIZE),v=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),h=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),A=n.getParameter(n.MAX_VARYING_VECTORS),w=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),R=n.getParameter(n.MAX_SAMPLES),C=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:m,maxVertexTextures:y,maxTextureSize:P,maxCubemapSize:v,maxAttributes:h,maxVertexUniforms:M,maxVaryings:A,maxFragmentUniforms:w,maxSamples:R,samples:C}}function X1(n){let e=this,t=null,i=0,s=!1,r=!1,a=new mi,o=new lt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let m=d.length!==0||u||i!==0||s;return s=u,i=d.length,m},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=f(d,u,0)},this.setState=function(d,u,m){let y=d.clippingPlanes,P=d.clipIntersection,v=d.clipShadows,h=n.get(d);if(!s||y===null||y.length===0||r&&!v)r?f(null):l();else{let M=r?0:i,A=M*4,w=h.clippingState||null;c.value=w,w=f(y,u,A,m);for(let R=0;R!==A;++R)w[R]=t[R];h.clippingState=w,this.numIntersection=P?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function f(d,u,m,y){let P=d!==null?d.length:0,v=null;if(P!==0){if(v=c.value,y!==!0||v===null){let h=m+P*4,M=u.matrixWorldInverse;o.getNormalMatrix(M),(v===null||v.length<h)&&(v=new Float32Array(h));for(let A=0,w=m;A!==P;++A,w+=4)a.copy(d[A]).applyMatrix4(M,o),a.normal.toArray(v,w),v[w+3]=a.constant}c.value=v,c.needsUpdate=!0}return e.numPlanes=P,e.numIntersection=0,v}}var Ur=4,$1=6,Y1=20,Z1=256,Aa=new qi,zf=new xt,Eh=null,Th=0,Ah=0,Rh=!1,J1=new ee,qs=new ee,Vl=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=J1}=r;Eh=this._renderer.getRenderTarget(),Th=this._renderer.getActiveCubeFace(),Ah=this._renderer.getActiveMipmapLevel(),Rh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,s,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Gf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Vf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Eh,Th,Ah),this._renderer.xr.enabled=Rh,e.scissorTest=!1,Nr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ps||e.mapping===Gs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Eh=this._renderer.getRenderTarget(),Th=this._renderer.getActiveCubeFace(),Ah=this._renderer.getActiveMipmapLevel(),Rh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:gt,minFilter:gt,generateMipmaps:!1,type:Ct,format:cn,colorSpace:ia,depthBuffer:!1},s=Hf(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Hf(e,t,i);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=K1(r)),this._blurMaterial=Q1(r,e,t),this._ggxMaterial=j1(r,e,t)}return s}_compileMaterial(e){let t=new ft(new vn,e);this._renderer.compile(t,Aa)}_sceneToCubeUV(e,t,i,s,r){let c=new gn(90,1,t,i),l=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,m=d.toneMapping;d.getClearColor(zf),d.toneMapping=Wn,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new ft(new Ar,new ua({name:"PMREM.Background",side:Ln,depthWrite:!1,depthTest:!1})));let P=this._backgroundBox,v=P.material,h=!1,M=e.background;M?M.isColor&&(v.color.copy(M),e.background=null,h=!0):(v.color.copy(zf),h=!0);for(let A=0;A<6;A++){let w=A%3;w===0?(c.up.set(0,l[A],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+f[A],r.y,r.z)):w===1?(c.up.set(0,0,l[A]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+f[A],r.z)):(c.up.set(0,l[A],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+f[A]));let R=this._cubeSize;Nr(s,w*R,A>2?R:0,R,R),d.setRenderTarget(s),h&&d.render(P,c),d.render(e,c)}d.toneMapping=m,d.autoClear=u,e.background=M}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===ps||e.mapping===Gs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Gf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Vf());let r=s?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;let o=r.uniforms;o.envMap.value=e;let c=this._cubeSize;Nr(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(a,Aa)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=i}_applyGGXFilter(e,t,i){let s=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[i];o.material=a;let c=a.uniforms,l=i/(this._lodMeshes.length-1),f=t/(this._lodMeshes.length-1),d=Math.sqrt(l*l-f*f),u=l*1.25,m=d*u,{_lodMax:y}=this,P=this._sizeLods[i],v=3*P*(i>y-Ur?i-y+Ur:0),h=4*(this._cubeSize-P);c.envMap.value=e.texture,c.roughness.value=m,c.mipInt.value=y-t,Nr(r,v,h,3*P,2*P),s.setRenderTarget(r),s.render(o,Aa),c.envMap.value=r.texture,c.roughness.value=0,c.mipInt.value=y-i,Nr(e,v,h,3*P,2*P),s.setRenderTarget(e),s.render(o,Aa)}_blur(e,t,i,s){let r=this._pingPongRenderTarget,a=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(e,r,t,i,a),this._blurPass(r,e,i,i,a)}_blurPass(e,t,i,s,r){let a=this._renderer,o=this._blurMaterial,c=this._lodMeshes[s];c.material=o;let l=o.uniforms;l.envMap.value=e.texture,l.sigma.value=r,l.mipInt.value=this._lodMax-i;let f=this._sizeLods[s],d=3*f*(s>this._lodMax-Ur?s-this._lodMax+Ur:0),u=4*(this._cubeSize-f);Nr(t,d,u,3*f,2*f),a.setRenderTarget(t),a.render(c,Aa)}};function K1(n){let e=[],t=[],i=n,s=n-Ur+1+$1;for(let r=0;r<s;r++){let a=Math.pow(2,i);e.push(a);let o=1/(a-2),c=-o,l=1+o,f=[c,c,l,c,l,l,c,c,l,l,c,l],d=6,u=6,m=3,y=new Float32Array(m*u*d),P=new Float32Array(m*u*d);for(let h=0;h<d;h++){let M=h%3*2/3-1,A=h>2?0:-1,w=[M,A,0,M+2/3,A,0,M+2/3,A+1,0,M,A,0,M+2/3,A+1,0,M,A+1,0];y.set(w,m*u*h);for(let R=0;R<u;R++){let C=f[R*2]*2-1,I=f[R*2+1]*2-1;h===0?qs.set(1,I,C):h===1?qs.set(-C,1,-I):h===2?qs.set(-C,I,1):h===3?qs.set(-1,I,-C):h===4?qs.set(-C,-1,I):qs.set(C,I,-1),qs.toArray(P,(h*u+R)*m)}}let v=new vn;v.setAttribute("position",new xn(y,m)),v.setAttribute("outputDirection",new xn(P,m)),t.push(new ft(v,null)),i>Ur&&i--}return{lodMeshes:t,sizeLods:e}}function Hf(n,e,t){let i=new Pt(n,e,t);return i.texture.mapping=xa,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Nr(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function j1(n,e,t){return new Rt({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Z1,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Gl(),fragmentShader:`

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
		`,blending:Vt,depthTest:!1,depthWrite:!1})}function Q1(n,e,t){return new Rt({name:"SphericalGaussianBlur",defines:{SAMPLES:Y1,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:Gl(),fragmentShader:`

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
		`,blending:Vt,depthTest:!1,depthWrite:!1})}function Vf(){return new Rt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Gl(),fragmentShader:`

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
		`,blending:Vt,depthTest:!1,depthWrite:!1})}function Gf(){return new Rt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Gl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Vt,depthTest:!1,depthWrite:!1})}function Gl(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var Or=class extends Pt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new da(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ar(5,5,5),r=new Rt({name:"CubemapFromEquirect",uniforms:Ws(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ln,blending:Vt});r.uniforms.tEquirect.value=t;let a=new ft(s,r),o=t.minFilter;return t.minFilter===mn&&(t.minFilter=gt),new Cr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}};function ex(n){let e=new WeakMap,t=new WeakMap,i=null;function s(u,m=!1){return u==null?null:m?a(u):r(u)}function r(u){if(u&&u.isTexture){let m=u.mapping;if(m===Qo||m===el)if(e.has(u)){let y=e.get(u).texture;return o(y,u.mapping)}else{let y=u.image;if(y&&y.height>0){let P=new Or(y.height);return P.fromEquirectangularTexture(n,u),e.set(u,P),u.addEventListener("dispose",l),o(P.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture){let m=u.mapping,y=m===Qo||m===el,P=m===ps||m===Gs;if(y||P){let v=t.get(u),h=v!==void 0?v.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==h)return i===null&&(i=new Vl(n)),v=y?i.fromEquirectangular(u,v):i.fromCubemap(u,v),v.texture.pmremVersion=u.pmremVersion,t.set(u,v),v.texture;if(v!==void 0)return v.texture;{let M=u.image;return y&&M&&M.height>0||P&&M&&c(M)?(i===null&&(i=new Vl(n)),v=y?i.fromEquirectangular(u):i.fromCubemap(u),v.texture.pmremVersion=u.pmremVersion,t.set(u,v),u.addEventListener("dispose",f),v.texture):null}}}return u}function o(u,m){return m===Qo?u.mapping=ps:m===el&&(u.mapping=Gs),u}function c(u){let m=0,y=6;for(let P=0;P<y;P++)u[P]!==void 0&&m++;return m===y}function l(u){let m=u.target;m.removeEventListener("dispose",l);let y=e.get(m);y!==void 0&&(e.delete(m),y.dispose())}function f(u){let m=u.target;m.removeEventListener("dispose",f);let y=t.get(m);y!==void 0&&(t.delete(m),y.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function tx(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&zs("WebGLRenderer: "+i+" extension not supported."),s}}}function nx(n,e,t,i){let s={},r=new WeakMap;function a(d){let u=d.target;u.index!==null&&e.remove(u.index);for(let y in u.attributes)e.remove(u.attributes[y]);u.removeEventListener("dispose",a),delete s[u.id];let m=r.get(u);m&&(e.remove(m),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function o(d,u){return s[u.id]===!0||(u.addEventListener("dispose",a),s[u.id]=!0,t.memory.geometries++),u}function c(d){let u=d.attributes;for(let m in u)e.update(u[m],n.ARRAY_BUFFER)}function l(d){let u=[],m=d.index,y=d.attributes.position,P=0;if(y===void 0)return;if(m!==null){let M=m.array;P=m.version;for(let A=0,w=M.length;A<w;A+=3){let R=M[A+0],C=M[A+1],I=M[A+2];u.push(R,C,C,I,I,R)}}else{let M=y.array;P=y.version;for(let A=0,w=M.length/3-1;A<w;A+=3){let R=A+0,C=A+1,I=A+2;u.push(R,C,C,I,I,R)}}let v=new(y.count>=65535?ha:ca)(u,1);v.version=P;let h=r.get(d);h&&e.remove(h),r.set(d,v)}function f(d){let u=r.get(d);if(u){let m=d.index;m!==null&&u.version<m.version&&l(d)}else l(d);return r.get(d)}return{get:o,update:c,getWireframeAttribute:f}}function ix(n,e,t){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,u){n.drawElements(i,u,r,d*a),t.update(u,i,1)}function l(d,u,m){m!==0&&(n.drawElementsInstanced(i,u,r,d*a,m),t.update(u,i,m))}function f(d,u,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,d,0,m);let P=0;for(let v=0;v<m;v++)P+=u[v];t.update(P,i,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=f}function sx(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:rt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function rx(n,e,t){let i=new WeakMap,s=new Et;function r(a,o,c){let l=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=f!==void 0?f.length:0,u=i.get(o);if(u===void 0||u.count!==d){let g=function(){I.dispose(),i.delete(o),o.removeEventListener("dispose",g)};u!==void 0&&u.texture.dispose();let m=o.morphAttributes.position!==void 0,y=o.morphAttributes.normal!==void 0,P=o.morphAttributes.color!==void 0,v=o.morphAttributes.position||[],h=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],A=0;m===!0&&(A=1),y===!0&&(A=2),P===!0&&(A=3);let w=o.attributes.position.count*A,R=1;w>e.maxTextureSize&&(R=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);let C=new Float32Array(w*R*4*d),I=new oa(C,w,R,d);I.type=Nn,I.needsUpdate=!0;let b=A*4;for(let T=0;T<d;T++){let S=v[T],x=h[T],E=M[T],p=w*R*4*T;for(let _=0;_<S.count;_++){let L=_*b;m===!0&&(s.fromBufferAttribute(S,_),C[p+L+0]=s.x,C[p+L+1]=s.y,C[p+L+2]=s.z,C[p+L+3]=0),y===!0&&(s.fromBufferAttribute(x,_),C[p+L+4]=s.x,C[p+L+5]=s.y,C[p+L+6]=s.z,C[p+L+7]=0),P===!0&&(s.fromBufferAttribute(E,_),C[p+L+8]=s.x,C[p+L+9]=s.y,C[p+L+10]=s.z,C[p+L+11]=E.itemSize===4?s.w:1)}}u={count:d,texture:I,size:new Qe(w,R)},i.set(o,u),o.addEventListener("dispose",g)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let m=0;for(let P=0;P<l.length;P++)m+=l[P];let y=o.morphTargetsRelative?1:1-m;c.getUniforms().setValue(n,"morphTargetBaseInfluence",y),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function ax(n,e,t,i,s){let r=new WeakMap;function a(l){let f=s.render.frame,d=l.geometry,u=e.get(l,d);if(r.get(u)!==f&&(e.update(u),r.set(u,f)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==f&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,f))),l.isSkinnedMesh){let m=l.skeleton;r.get(m)!==f&&(m.update(),r.set(m,f))}return u}function o(){r=new WeakMap}function c(l){let f=l.target;f.removeEventListener("dispose",c),i.releaseStatesOfObject(f),t.remove(f.instanceMatrix),f.instanceColor!==null&&t.remove(f.instanceColor)}return{update:a,dispose:o}}var ox={[Kc]:"LINEAR_TONE_MAPPING",[jc]:"REINHARD_TONE_MAPPING",[Qc]:"CINEON_TONE_MAPPING",[eh]:"ACES_FILMIC_TONE_MAPPING",[nh]:"AGX_TONE_MAPPING",[ih]:"NEUTRAL_TONE_MAPPING",[th]:"CUSTOM_TONE_MAPPING"};function lx(n,e,t,i,s,r){let a=new Pt(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=new vn;l.setAttribute("position",new on([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute("uv",new on([0,2,0,0,2,0],2));let f=new ko({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new ft(l,f),u=new qi(-1,1,1,-1,0,1),m=null,y=null,P=!1,v,h=null,M=[],A=!1;this.setSize=function(w,R){a.setSize(w,R),o!==null&&o.setSize(w,R),c!==null&&c.setSize(w,R);for(let C=0;C<M.length;C++){let I=M[C];I.setSize&&I.setSize(w,R)}},this.setEffects=function(w){M=w,A=M.length>0&&M[0].isRenderPass===!0;let R=a.width,C=a.height;M.length>0&&o===null&&(o=new Pt(R,C,{type:Ct,depthBuffer:!1,stencilBuffer:!1}),c=new Pt(R,C,{type:Ct,depthBuffer:!1,stencilBuffer:!1}));for(let I=0;I<M.length;I++){let b=M[I];b.setSize&&b.setSize(R,C)}},this.begin=function(w,R){if(P||w.toneMapping===Wn&&M.length===0)return!1;if(h=R,R!==null){let C=R.width,I=R.height;(a.width!==C||a.height!==I)&&this.setSize(C,I)}return A===!1&&w.setRenderTarget(a),v=w.toneMapping,w.toneMapping=Wn,!0},this.hasRenderPass=function(){return A},this.end=function(w,R){w.toneMapping=v,P=!0;let C=a,I=o;for(let b=0;b<M.length;b++){let g=M[b];g.enabled!==!1&&(g.render(w,I,C,R),g.needsSwap!==!1&&(C=I,I=I===o?c:o))}if(m!==w.outputColorSpace||y!==w.toneMapping){m=w.outputColorSpace,y=w.toneMapping,f.defines={},St.getTransfer(m)===Ot&&(f.defines.SRGB_TRANSFER="");let b=ox[y];b&&(f.defines[b]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=C.texture,w.setRenderTarget(h),w.render(d,u),h=null,P=!1},this.isCompositing=function(){return P},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l.dispose(),f.dispose()}}var cd=new In,Ih=new Ri(1,1),hd=new oa,ud=new Fo,fd=new da,Wf=[],qf=[],Xf=new Float32Array(16),$f=new Float32Array(9),Yf=new Float32Array(4);function Br(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Wf[s];if(r===void 0&&(r=new Float32Array(s),Wf[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function hn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function un(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Wl(n,e){let t=qf[e];t===void 0&&(t=new Int32Array(e),qf[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function cx(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function hx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(hn(t,e))return;n.uniform2fv(this.addr,e),un(t,e)}}function ux(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(hn(t,e))return;n.uniform3fv(this.addr,e),un(t,e)}}function fx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(hn(t,e))return;n.uniform4fv(this.addr,e),un(t,e)}}function dx(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(hn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),un(t,e)}else{if(hn(t,i))return;Yf.set(i),n.uniformMatrix2fv(this.addr,!1,Yf),un(t,i)}}function px(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(hn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),un(t,e)}else{if(hn(t,i))return;$f.set(i),n.uniformMatrix3fv(this.addr,!1,$f),un(t,i)}}function mx(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(hn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),un(t,e)}else{if(hn(t,i))return;Xf.set(i),n.uniformMatrix4fv(this.addr,!1,Xf),un(t,i)}}function gx(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function xx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(hn(t,e))return;n.uniform2iv(this.addr,e),un(t,e)}}function vx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(hn(t,e))return;n.uniform3iv(this.addr,e),un(t,e)}}function yx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(hn(t,e))return;n.uniform4iv(this.addr,e),un(t,e)}}function _x(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Mx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(hn(t,e))return;n.uniform2uiv(this.addr,e),un(t,e)}}function bx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(hn(t,e))return;n.uniform3uiv(this.addr,e),un(t,e)}}function wx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(hn(t,e))return;n.uniform4uiv(this.addr,e),un(t,e)}}function Sx(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Ih.compareFunction=t.isReversedDepthBuffer()?Bl:Ol,r=Ih):r=cd,t.setTexture2D(e||r,s)}function Ex(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||ud,s)}function Tx(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||fd,s)}function Ax(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||hd,s)}function Rx(n){switch(n){case 5126:return cx;case 35664:return hx;case 35665:return ux;case 35666:return fx;case 35674:return dx;case 35675:return px;case 35676:return mx;case 5124:case 35670:return gx;case 35667:case 35671:return xx;case 35668:case 35672:return vx;case 35669:case 35673:return yx;case 5125:return _x;case 36294:return Mx;case 36295:return bx;case 36296:return wx;case 35678:case 36198:case 36298:case 36306:case 35682:return Sx;case 35679:case 36299:case 36307:return Ex;case 35680:case 36300:case 36308:case 36293:return Tx;case 36289:case 36303:case 36311:case 36292:return Ax}}function Cx(n,e){n.uniform1fv(this.addr,e)}function Px(n,e){let t=Br(e,this.size,2);n.uniform2fv(this.addr,t)}function Ix(n,e){let t=Br(e,this.size,3);n.uniform3fv(this.addr,t)}function Lx(n,e){let t=Br(e,this.size,4);n.uniform4fv(this.addr,t)}function Dx(n,e){let t=Br(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Fx(n,e){let t=Br(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Nx(n,e){let t=Br(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Ux(n,e){n.uniform1iv(this.addr,e)}function kx(n,e){n.uniform2iv(this.addr,e)}function Ox(n,e){n.uniform3iv(this.addr,e)}function Bx(n,e){n.uniform4iv(this.addr,e)}function zx(n,e){n.uniform1uiv(this.addr,e)}function Hx(n,e){n.uniform2uiv(this.addr,e)}function Vx(n,e){n.uniform3uiv(this.addr,e)}function Gx(n,e){n.uniform4uiv(this.addr,e)}function Wx(n,e,t){let i=this.cache,s=e.length,r=Wl(t,s);hn(i,r)||(n.uniform1iv(this.addr,r),un(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Ih:a=cd;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function qx(n,e,t){let i=this.cache,s=e.length,r=Wl(t,s);hn(i,r)||(n.uniform1iv(this.addr,r),un(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||ud,r[a])}function Xx(n,e,t){let i=this.cache,s=e.length,r=Wl(t,s);hn(i,r)||(n.uniform1iv(this.addr,r),un(i,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||fd,r[a])}function $x(n,e,t){let i=this.cache,s=e.length,r=Wl(t,s);hn(i,r)||(n.uniform1iv(this.addr,r),un(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||hd,r[a])}function Yx(n){switch(n){case 5126:return Cx;case 35664:return Px;case 35665:return Ix;case 35666:return Lx;case 35674:return Dx;case 35675:return Fx;case 35676:return Nx;case 5124:case 35670:return Ux;case 35667:case 35671:return kx;case 35668:case 35672:return Ox;case 35669:case 35673:return Bx;case 5125:return zx;case 36294:return Hx;case 36295:return Vx;case 36296:return Gx;case 35678:case 36198:case 36298:case 36306:case 35682:return Wx;case 35679:case 36299:case 36307:return qx;case 35680:case 36300:case 36308:case 36293:return Xx;case 36289:case 36303:case 36311:case 36292:return $x}}var Lh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Rx(t.type)}},Dh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Yx(t.type)}},Fh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},Ch=/(\w+)(\])?(\[|\.)?/g;function Zf(n,e){n.seq.push(e),n.map[e.id]=e}function Zx(n,e,t){let i=n.name,s=i.length;for(Ch.lastIndex=0;;){let r=Ch.exec(i),a=Ch.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Zf(t,l===void 0?new Lh(o,n,e):new Dh(o,n,e));break}else{let d=t.map[o];d===void 0&&(d=new Fh(o),Zf(t,d)),t=d}}}var kr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);Zx(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function Jf(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Jx=37297,Kx=0;function jx(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var Kf=new lt;function Qx(n){St._getMatrix(Kf,St.workingColorSpace,n);let e=`mat3( ${Kf.elements.map(t=>t.toFixed(4))} )`;switch(St.getTransfer(n)){case sa:return[e,"LinearTransferOETF"];case Ot:return[e,"sRGBTransferOETF"];default:return nt("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function jf(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+jx(n.getShaderSource(e),o)}else return r}function ev(n,e){let t=Qx(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}var tv={[Kc]:"Linear",[jc]:"Reinhard",[Qc]:"Cineon",[eh]:"ACESFilmic",[nh]:"AgX",[ih]:"Neutral",[th]:"Custom"};function nv(n,e){let t=tv[e];return t===void 0?(nt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Hl=new ee;function iv(){St.getLuminanceCoefficients(Hl);let n=Hl.x.toFixed(4),e=Hl.y.toFixed(4),t=Hl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function sv(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ca).join(`
`)}function rv(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function av(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Ca(n){return n!==""}function Qf(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function ed(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var ov=/^[ \t]*#include +<([\w\d./]+)>/gm;function Nh(n){return n.replace(ov,cv)}var lv=new Map;function cv(n,e){let t=dt[e];if(t===void 0){let i=lv.get(e);if(i!==void 0)t=dt[i],nt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return Nh(t)}var hv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function td(n){return n.replace(hv,uv)}function uv(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function nd(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var fv={[ga]:"SHADOWMAP_TYPE_PCF",[Pr]:"SHADOWMAP_TYPE_VSM"};function dv(n){return fv[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var pv={[ps]:"ENVMAP_TYPE_CUBE",[Gs]:"ENVMAP_TYPE_CUBE",[xa]:"ENVMAP_TYPE_CUBE_UV"};function mv(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":pv[n.envMapMode]||"ENVMAP_TYPE_CUBE"}var gv={[Gs]:"ENVMAP_MODE_REFRACTION"};function xv(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":gv[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var vv={[Jc]:"ENVMAP_BLENDING_MULTIPLY",[yf]:"ENVMAP_BLENDING_MIX",[_f]:"ENVMAP_BLENDING_ADD"};function yv(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":vv[n.combine]||"ENVMAP_BLENDING_NONE"}function _v(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Mv(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=dv(t),l=mv(t),f=xv(t),d=yv(t),u=_v(t),m=sv(t),y=rv(r),P=s.createProgram(),v,h,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y].filter(Ca).join(`
`),v.length>0&&(v+=`
`),h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y].filter(Ca).join(`
`),h.length>0&&(h+=`
`)):(v=[nd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ca).join(`
`),h=[nd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+f:"",t.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Wn?"#define TONE_MAPPING":"",t.toneMapping!==Wn?dt.tonemapping_pars_fragment:"",t.toneMapping!==Wn?nv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",dt.colorspace_pars_fragment,ev("linearToOutputTexel",t.outputColorSpace),iv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ca).join(`
`)),a=Nh(a),a=Qf(a,t),a=ed(a,t),o=Nh(o),o=Qf(o,t),o=ed(o,t),a=td(a),o=td(o),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,v=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,h=["#define varying in",t.glslVersion===Ta?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ta?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);let A=M+v+a,w=M+h+o,R=Jf(s,s.VERTEX_SHADER,A),C=Jf(s,s.FRAGMENT_SHADER,w);s.attachShader(P,R),s.attachShader(P,C),t.index0AttributeName!==void 0?s.bindAttribLocation(P,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(P,0,"position"),s.linkProgram(P);function I(S){if(n.debug.checkShaderErrors){let x=s.getProgramInfoLog(P)||"",E=s.getShaderInfoLog(R)||"",p=s.getShaderInfoLog(C)||"",_=x.trim(),L=E.trim(),D=p.trim(),N=!0,F=!0;if(s.getProgramParameter(P,s.LINK_STATUS)===!1)if(N=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,P,R,C);else{let O=jf(s,R,"vertex"),k=jf(s,C,"fragment");rt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(P,s.VALIDATE_STATUS)+`

Material Name: `+S.name+`
Material Type: `+S.type+`

Program Info Log: `+_+`
`+O+`
`+k)}else _!==""?nt("WebGLProgram: Program Info Log:",_):(L===""||D==="")&&(F=!1);F&&(S.diagnostics={runnable:N,programLog:_,vertexShader:{log:L,prefix:v},fragmentShader:{log:D,prefix:h}})}s.deleteShader(R),s.deleteShader(C),b=new kr(s,P),g=av(s,P)}let b;this.getUniforms=function(){return b===void 0&&I(this),b};let g;this.getAttributes=function(){return g===void 0&&I(this),g};let T=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=s.getProgramParameter(P,Jx)),T},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(P),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Kx++,this.cacheKey=e,this.usedTimes=1,this.program=P,this.vertexShader=R,this.fragmentShader=C,this}var bv=0,Uh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new kh(e),t.set(e,i)),i}},kh=class{constructor(e){this.id=bv++,this.code=e,this.usedTimes=0}};function wv(n){return n===Ci||n===Sa||n===Ea}function Sv(n,e,t,i,s,r){let a=new la,o=new Uh,c=new Set,l=[],f=new Map,d=i.logarithmicDepthBuffer,u=i.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(b){return c.add(b),b===0?"uv":`uv${b}`}function P(b,g,T,S,x,E){let p=S.fog,_=x.geometry,L=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?S.environment:null,D=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,N=e.get(b.envMap||L,D),F=N&&N.mapping===xa?N.image.height:null,O=m[b.type];b.precision!==null&&(u=i.getMaxPrecision(b.precision),u!==b.precision&&nt("WebGLProgram.getParameters:",b.precision,"not supported, using",u,"instead."));let k=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,W=k!==void 0?k.length:0,V=0;_.morphAttributes.position!==void 0&&(V=1),_.morphAttributes.normal!==void 0&&(V=2),_.morphAttributes.color!==void 0&&(V=3);let G,q,X,z;if(O){let Tt=Ii[O];G=Tt.vertexShader,q=Tt.fragmentShader}else{G=b.vertexShader,q=b.fragmentShader;let Tt=o.getVertexShaderStage(b),bt=o.getFragmentShaderStage(b);o.update(b,Tt,bt),X=Tt.id,z=bt.id}let $=n.getRenderTarget(),Q=n.state.buffers.depth.getReversed(),re=x.isInstancedMesh===!0,ie=x.isBatchedMesh===!0,ue=!!b.map,_e=!!b.matcap,ge=!!N,pe=!!b.aoMap,j=!!b.lightMap,fe=!!b.bumpMap&&b.wireframe===!1,ve=!!b.normalMap,Se=!!b.displacementMap,me=!!b.emissiveMap,Ze=!!b.metalnessMap,Ve=!!b.roughnessMap,Y=b.anisotropy>0,$e=b.clearcoat>0,Be=b.dispersion>0,H=b.retroreflectivity>0,U=b.iridescence>0,K=b.sheen>0,te=b.transmission>0,he=Y&&!!b.anisotropyMap,ye=$e&&!!b.clearcoatMap,Ee=$e&&!!b.clearcoatNormalMap,oe=$e&&!!b.clearcoatRoughnessMap,de=U&&!!b.iridescenceMap,Pe=U&&!!b.iridescenceThicknessMap,Ne=K&&!!b.sheenColorMap,Ae=K&&!!b.sheenRoughnessMap,Te=!!b.specularMap,ke=!!b.specularColorMap,ze=!!b.specularIntensityMap,Je=te&&!!b.transmissionMap,Z=te&&!!b.thicknessMap,Re=!!b.gradientMap,ce=!!b.alphaMap,Me=b.alphaTest>0,we=!!b.alphaHash,xe=!!b.extensions,Ge=Wn;b.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(Ge=n.toneMapping);let He={shaderID:O,shaderType:b.type,shaderName:b.name,vertexShader:G,fragmentShader:q,defines:b.defines,customVertexShaderID:X,customFragmentShaderID:z,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:u,batching:ie,batchingColor:ie&&x._colorsTexture!==null,instancing:re,instancingColor:re&&x.instanceColor!==null,instancingMorph:re&&x.morphTexture!==null,outputColorSpace:$===null?n.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:St.workingColorSpace,alphaToCoverage:!!b.alphaToCoverage,map:ue,matcap:_e,envMap:ge,envMapMode:ge&&N.mapping,envMapCubeUVHeight:F,aoMap:pe,lightMap:j,bumpMap:fe,normalMap:ve,displacementMap:Se,emissiveMap:me,normalMapObjectSpace:ve&&b.normalMapType===wf,normalMapTangentSpace:ve&&b.normalMapType===uh,packedNormalMap:ve&&b.normalMapType===uh&&wv(b.normalMap.format),metalnessMap:Ze,roughnessMap:Ve,anisotropy:Y,anisotropyMap:he,clearcoat:$e,clearcoatMap:ye,clearcoatNormalMap:Ee,clearcoatRoughnessMap:oe,dispersion:Be,retroreflection:H,iridescence:U,iridescenceMap:de,iridescenceThicknessMap:Pe,sheen:K,sheenColorMap:Ne,sheenRoughnessMap:Ae,specularMap:Te,specularColorMap:ke,specularIntensityMap:ze,transmission:te,transmissionMap:Je,thicknessMap:Z,gradientMap:Re,opaque:b.transparent===!1&&b.blending===Ir&&b.alphaToCoverage===!1,alphaMap:ce,alphaTest:Me,alphaHash:we,combine:b.combine,mapUv:ue&&y(b.map.channel),aoMapUv:pe&&y(b.aoMap.channel),lightMapUv:j&&y(b.lightMap.channel),bumpMapUv:fe&&y(b.bumpMap.channel),normalMapUv:ve&&y(b.normalMap.channel),displacementMapUv:Se&&y(b.displacementMap.channel),emissiveMapUv:me&&y(b.emissiveMap.channel),metalnessMapUv:Ze&&y(b.metalnessMap.channel),roughnessMapUv:Ve&&y(b.roughnessMap.channel),anisotropyMapUv:he&&y(b.anisotropyMap.channel),clearcoatMapUv:ye&&y(b.clearcoatMap.channel),clearcoatNormalMapUv:Ee&&y(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:oe&&y(b.clearcoatRoughnessMap.channel),iridescenceMapUv:de&&y(b.iridescenceMap.channel),iridescenceThicknessMapUv:Pe&&y(b.iridescenceThicknessMap.channel),sheenColorMapUv:Ne&&y(b.sheenColorMap.channel),sheenRoughnessMapUv:Ae&&y(b.sheenRoughnessMap.channel),specularMapUv:Te&&y(b.specularMap.channel),specularColorMapUv:ke&&y(b.specularColorMap.channel),specularIntensityMapUv:ze&&y(b.specularIntensityMap.channel),transmissionMapUv:Je&&y(b.transmissionMap.channel),thicknessMapUv:Z&&y(b.thicknessMap.channel),alphaMapUv:ce&&y(b.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(ve||Y),vertexNormals:!!_.attributes.normal,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:x.isPoints===!0&&!!_.attributes.uv&&(ue||ce),fog:!!p,useFog:b.fog===!0,fogExp2:!!p&&p.isFogExp2,flatShading:b.wireframe===!1&&(b.flatShading===!0||_.attributes.normal===void 0&&ve===!1&&(b.isMeshLambertMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isMeshPhysicalMaterial)),sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Q,skinning:x.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:W,morphTextureStride:V,numSunLights:g.sun.length,numDirLights:g.directional.length,numPointLights:g.point.length,numSpotLights:g.spot.length,numSpotLightMaps:g.spotLightMap.length,numRectAreaLights:g.rectArea.length,numHemiLights:g.hemi.length,numSunLightShadows:g.sunShadowMap.length,numDirLightShadows:g.directionalShadowMap.length,numPointLightShadows:g.pointShadowMap.length,numSpotLightShadows:g.spotShadowMap.length,numSpotLightShadowsWithMaps:g.numSpotLightShadowsWithMaps,numLightProbes:g.numLightProbes,numLightProbeGrids:E.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&T.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ge,decodeVideoTexture:ue&&b.map.isVideoTexture===!0&&St.getTransfer(b.map.colorSpace)===Ot,decodeVideoTextureEmissive:me&&b.emissiveMap.isVideoTexture===!0&&St.getTransfer(b.emissiveMap.colorSpace)===Ot,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===pn,flipSided:b.side===Ln,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:xe&&b.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(xe&&b.extensions.multiDraw===!0||ie)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return He.vertexUv1s=c.has(1),He.vertexUv2s=c.has(2),He.vertexUv3s=c.has(3),c.clear(),He}function v(b){let g=[];if(b.shaderID?g.push(b.shaderID):(g.push(b.customVertexShaderID),g.push(b.customFragmentShaderID)),b.defines!==void 0)for(let T in b.defines)g.push(T),g.push(b.defines[T]);return b.isRawShaderMaterial===!1&&(h(g,b),M(g,b),g.push(n.outputColorSpace)),g.push(b.customProgramCacheKey),g.join()}function h(b,g){b.push(g.precision),b.push(g.outputColorSpace),b.push(g.envMapMode),b.push(g.envMapCubeUVHeight),b.push(g.mapUv),b.push(g.alphaMapUv),b.push(g.lightMapUv),b.push(g.aoMapUv),b.push(g.bumpMapUv),b.push(g.normalMapUv),b.push(g.displacementMapUv),b.push(g.emissiveMapUv),b.push(g.metalnessMapUv),b.push(g.roughnessMapUv),b.push(g.anisotropyMapUv),b.push(g.clearcoatMapUv),b.push(g.clearcoatNormalMapUv),b.push(g.clearcoatRoughnessMapUv),b.push(g.iridescenceMapUv),b.push(g.iridescenceThicknessMapUv),b.push(g.sheenColorMapUv),b.push(g.sheenRoughnessMapUv),b.push(g.specularMapUv),b.push(g.specularColorMapUv),b.push(g.specularIntensityMapUv),b.push(g.transmissionMapUv),b.push(g.thicknessMapUv),b.push(g.combine),b.push(g.fogExp2),b.push(g.sizeAttenuation),b.push(g.morphTargetsCount),b.push(g.morphAttributeCount),b.push(g.numSunLights),b.push(g.numDirLights),b.push(g.numPointLights),b.push(g.numSpotLights),b.push(g.numSpotLightMaps),b.push(g.numHemiLights),b.push(g.numRectAreaLights),b.push(g.numSunLightShadows),b.push(g.numDirLightShadows),b.push(g.numPointLightShadows),b.push(g.numSpotLightShadows),b.push(g.numSpotLightShadowsWithMaps),b.push(g.numLightProbes),b.push(g.shadowMapType),b.push(g.toneMapping),b.push(g.numClippingPlanes),b.push(g.numClipIntersection),b.push(g.depthPacking)}function M(b,g){a.disableAll(),g.instancing&&a.enable(0),g.instancingColor&&a.enable(1),g.instancingMorph&&a.enable(2),g.matcap&&a.enable(3),g.envMap&&a.enable(4),g.normalMapObjectSpace&&a.enable(5),g.normalMapTangentSpace&&a.enable(6),g.clearcoat&&a.enable(7),g.iridescence&&a.enable(8),g.alphaTest&&a.enable(9),g.vertexColors&&a.enable(10),g.vertexAlphas&&a.enable(11),g.vertexUv1s&&a.enable(12),g.vertexUv2s&&a.enable(13),g.vertexUv3s&&a.enable(14),g.vertexTangents&&a.enable(15),g.anisotropy&&a.enable(16),g.alphaHash&&a.enable(17),g.batching&&a.enable(18),g.dispersion&&a.enable(19),g.retroreflection&&a.enable(24),g.batchingColor&&a.enable(20),g.gradientMap&&a.enable(21),g.packedNormalMap&&a.enable(22),g.vertexNormals&&a.enable(23),b.push(a.mask),a.disableAll(),g.fog&&a.enable(0),g.useFog&&a.enable(1),g.flatShading&&a.enable(2),g.logarithmicDepthBuffer&&a.enable(3),g.reversedDepthBuffer&&a.enable(4),g.skinning&&a.enable(5),g.morphTargets&&a.enable(6),g.morphNormals&&a.enable(7),g.morphColors&&a.enable(8),g.premultipliedAlpha&&a.enable(9),g.shadowMapEnabled&&a.enable(10),g.doubleSided&&a.enable(11),g.flipSided&&a.enable(12),g.useDepthPacking&&a.enable(13),g.dithering&&a.enable(14),g.transmission&&a.enable(15),g.sheen&&a.enable(16),g.opaque&&a.enable(17),g.pointsUvs&&a.enable(18),g.decodeVideoTexture&&a.enable(19),g.decodeVideoTextureEmissive&&a.enable(20),g.alphaToCoverage&&a.enable(21),g.numLightProbeGrids>0&&a.enable(22),g.hasPositionAttribute&&a.enable(23),b.push(a.mask)}function A(b){let g=m[b.type],T;if(g){let S=Ii[g];T=kf.clone(S.uniforms)}else T=b.uniforms;return T}function w(b,g){let T=f.get(g);return T!==void 0?++T.usedTimes:(T=new Mv(n,g,b,s),l.push(T),f.set(g,T)),T}function R(b){if(--b.usedTimes===0){let g=l.indexOf(b);l[g]=l[l.length-1],l.pop(),f.delete(b.cacheKey),b.destroy()}}function C(b){o.remove(b)}function I(){o.dispose()}return{getParameters:P,getProgramCacheKey:v,getUniforms:A,acquireProgram:w,releaseProgram:R,releaseShaderCache:C,programs:l,dispose:I}}function Ev(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,c){n.get(a)[o]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function Tv(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function id(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function sd(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(u){let m=0;return u.isInstancedMesh&&(m+=2),u.isSkinnedMesh&&(m+=1),m}function o(u,m,y,P,v,h){let M=n[e];return M===void 0?(M={id:u.id,object:u,geometry:m,material:y,materialVariant:a(u),groupOrder:P,renderOrder:u.renderOrder,z:v,group:h},n[e]=M):(M.id=u.id,M.object=u,M.geometry=m,M.material=y,M.materialVariant=a(u),M.groupOrder=P,M.renderOrder=u.renderOrder,M.z=v,M.group=h),e++,M}function c(u,m,y,P,v,h,M){M.reversedDepth===!0&&(v=-v);let A=o(u,m,y,P,v,h);y.transmission>0?i.push(A):y.transparent===!0?s.push(A):t.push(A)}function l(u,m,y,P,v,h){let M=o(u,m,y,P,v,h);y.transmission>0?i.unshift(M):y.transparent===!0?s.unshift(M):t.unshift(M)}function f(u,m){t.length>1&&t.sort(u||Tv),i.length>1&&i.sort(m||id),s.length>1&&s.sort(m||id)}function d(){for(let u=e,m=n.length;u<m;u++){let y=n[u];if(y.id===null)break;y.id=null,y.object=null,y.geometry=null,y.material=null,y.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:c,unshift:l,finish:d,sort:f}}function Av(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new sd,n.set(i,[a])):s>=r.length?(a=new sd,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function Rv(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new ee,color:new xt};break;case"SpotLight":t={position:new ee,direction:new ee,color:new xt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new ee,color:new xt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new ee,skyColor:new xt,groundColor:new xt};break;case"RectAreaLight":t={color:new xt,position:new ee,halfWidth:new ee,halfHeight:new ee};break}return n[e.id]=t,t}}}function Cv(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var Pv=0;function Iv(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Lv(n){let e=new Rv,t=Cv(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new ee);let s=new ee,r=new Qt,a=new Qt;function o(l){let f=0,d=0,u=0;for(let x=0;x<9;x++)i.probe[x].set(0,0,0);let m=0,y=0,P=0,v=0,h=0,M=0,A=0,w=0,R=0,C=0,I=0,b=0,g=0,T=0;l.sort(Iv);for(let x=0,E=l.length;x<E;x++){let p=l[x],_=p.color,L=p.intensity,D=p.distance,N=null;if(p.shadow&&p.shadow.map&&(p.shadow.map.texture.format===Ci?N=p.shadow.map.texture:N=p.shadow.map.depthTexture||p.shadow.map.texture),p.isAmbientLight)f+=_.r*L,d+=_.g*L,u+=_.b*L;else if(p.isLightProbe){for(let F=0;F<9;F++)i.probe[F].addScaledVector(p.sh.coefficients[F],L);T++}else if(p.isSunLight){let F=e.get(p);if(F.color.copy(p.color).multiplyScalar(p.intensity),p.castShadow){let O=p.shadow,k=t.get(p);k.shadowIntensity=O.intensity,k.shadowBias=O.bias,k.shadowNormalBias=O.normalBias,k.shadowRadius=O.radius,k.shadowMapSize.copy(O.mapSize).multiply(O.getFrameExtents()),i.sunShadow[y]=k,i.sunShadowMap[y]=N;let W=O.getViewportCount();for(let V=0;V<W;V++)i.sunShadowMatrix[P+V]=O.getMatrix(V),i.sunShadowCascade[P+V]=O._cascadeData[V];P+=W,y++}i.sun[m]=F,m++}else if(p.isDirectionalLight){let F=e.get(p);if(F.color.copy(p.color).multiplyScalar(p.intensity),p.castShadow){let O=p.shadow,k=t.get(p);k.shadowIntensity=O.intensity,k.shadowBias=O.bias,k.shadowNormalBias=O.normalBias,k.shadowRadius=O.radius,k.shadowMapSize=O.mapSize,i.directionalShadow[v]=k,i.directionalShadowMap[v]=N,i.directionalShadowMatrix[v]=p.shadow.matrix,R++}i.directional[v]=F,v++}else if(p.isSpotLight){let F=e.get(p);F.position.setFromMatrixPosition(p.matrixWorld),F.color.copy(_).multiplyScalar(L),F.distance=D,F.coneCos=Math.cos(p.angle),F.penumbraCos=Math.cos(p.angle*(1-p.penumbra)),F.decay=p.decay,i.spot[M]=F;let O=p.shadow;if(p.map&&(i.spotLightMap[b]=p.map,b++,O.updateMatrices(p),p.castShadow&&g++),i.spotLightMatrix[M]=O.matrix,p.castShadow){let k=t.get(p);k.shadowIntensity=O.intensity,k.shadowBias=O.bias,k.shadowNormalBias=O.normalBias,k.shadowRadius=O.radius,k.shadowMapSize=O.mapSize,i.spotShadow[M]=k,i.spotShadowMap[M]=N,I++}M++}else if(p.isRectAreaLight){let F=e.get(p);F.color.copy(_).multiplyScalar(L),F.halfWidth.set(p.width*.5,0,0),F.halfHeight.set(0,p.height*.5,0),i.rectArea[A]=F,A++}else if(p.isPointLight){let F=e.get(p);if(F.color.copy(p.color).multiplyScalar(p.intensity),F.distance=p.distance,F.decay=p.decay,p.castShadow){let O=p.shadow,k=t.get(p);k.shadowIntensity=O.intensity,k.shadowBias=O.bias,k.shadowNormalBias=O.normalBias,k.shadowRadius=O.radius,k.shadowMapSize=O.mapSize,k.shadowCameraNear=O.camera.near,k.shadowCameraFar=O.camera.far,i.pointShadow[h]=k,i.pointShadowMap[h]=N,i.pointShadowMatrix[h]=p.shadow.matrix,C++}i.point[h]=F,h++}else if(p.isHemisphereLight){let F=e.get(p);F.skyColor.copy(p.color).multiplyScalar(L),F.groundColor.copy(p.groundColor).multiplyScalar(L),i.hemi[w]=F,w++}}A>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Fe.LTC_FLOAT_1,i.rectAreaLTC2=Fe.LTC_FLOAT_2):(i.rectAreaLTC1=Fe.LTC_HALF_1,i.rectAreaLTC2=Fe.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=d,i.ambient[2]=u;let S=i.hash;(S.sunLength!==m||S.directionalLength!==v||S.pointLength!==h||S.spotLength!==M||S.rectAreaLength!==A||S.hemiLength!==w||S.numSunShadows!==y||S.numDirectionalShadows!==R||S.numPointShadows!==C||S.numSpotShadows!==I||S.numSpotMaps!==b||S.numLightProbes!==T)&&(i.sun.length=m,i.directional.length=v,i.spot.length=M,i.rectArea.length=A,i.point.length=h,i.hemi.length=w,i.sunShadow.length=y,i.sunShadowMap.length=y,i.sunShadowMatrix.length=P,i.sunShadowCascade.length=P,i.directionalShadow.length=R,i.directionalShadowMap.length=R,i.directionalShadowMatrix.length=R,i.pointShadow.length=C,i.pointShadowMap.length=C,i.pointShadowMatrix.length=C,i.spotShadow.length=I,i.spotShadowMap.length=I,i.spotLightMatrix.length=I+b-g,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=g,i.numLightProbes=T,S.sunLength=m,S.directionalLength=v,S.pointLength=h,S.spotLength=M,S.rectAreaLength=A,S.hemiLength=w,S.numSunShadows=y,S.numDirectionalShadows=R,S.numPointShadows=C,S.numSpotShadows=I,S.numSpotMaps=b,S.numLightProbes=T,i.version=Pv++)}function c(l,f){let d=0,u=0,m=0,y=0,P=0,v=0,h=f.matrixWorldInverse;for(let M=0,A=l.length;M<A;M++){let w=l[M];if(w.isSunLight){let R=i.sun[d];R.direction.setFromMatrixPosition(w.matrixWorld),R.direction.transformDirection(h),d++}else if(w.isDirectionalLight){let R=i.directional[u];R.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(h),u++}else if(w.isSpotLight){let R=i.spot[y];R.position.setFromMatrixPosition(w.matrixWorld),R.position.applyMatrix4(h),R.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(h),y++}else if(w.isRectAreaLight){let R=i.rectArea[P];R.position.setFromMatrixPosition(w.matrixWorld),R.position.applyMatrix4(h),a.identity(),r.copy(w.matrixWorld),r.premultiply(h),a.extractRotation(r),R.halfWidth.set(w.width*.5,0,0),R.halfHeight.set(0,w.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),P++}else if(w.isPointLight){let R=i.point[m];R.position.setFromMatrixPosition(w.matrixWorld),R.position.applyMatrix4(h),m++}else if(w.isHemisphereLight){let R=i.hemi[v];R.direction.setFromMatrixPosition(w.matrixWorld),R.direction.transformDirection(h),v++}}}return{setup:o,setupView:c,state:i}}function rd(n){let e=new Lv(n),t=[],i=[],s=[];function r(u){d.camera=u,t.length=0,i.length=0,s.length=0}function a(u){t.push(u)}function o(u){i.push(u)}function c(u){s.push(u)}function l(){e.setup(t)}function f(u){e.setupView(t,u)}let d={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:l,setupLightsView:f,pushLight:a,pushShadow:o,pushLightProbeGrid:c}}function Dv(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new rd(n),e.set(s,[o])):r>=a.length?(o=new rd(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var Fv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Nv=`uniform sampler2D shadow_pass;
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
}`,Uv=[new ee(1,0,0),new ee(-1,0,0),new ee(0,1,0),new ee(0,-1,0),new ee(0,0,1),new ee(0,0,-1)],kv=[new ee(0,-1,0),new ee(0,-1,0),new ee(0,0,1),new ee(0,0,-1),new ee(0,-1,0),new ee(0,-1,0)],ad=new Qt,Ra=new ee,Ph=new ee;function Ov(n,e,t){let i=new fa,s=new Qe,r=new Qe,a=new Et,o=new Oo,c=new Bo,l={},f=t.maxTextureSize,d={[fs]:Ln,[Ln]:fs,[pn]:pn},u=new Rt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Qe},radius:{value:4}},vertexShader:Fv,fragmentShader:Nv}),m=u.clone();m.defines.HORIZONTAL_PASS=1;let y=new vn;y.setAttribute("position",new xn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let P=new ft(y,u),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ga;let h=this.type;this.render=function(C,I,b){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||C.length===0)return;this.type===nf&&(nt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ga);let g=n.getRenderTarget(),T=n.getActiveCubeFace(),S=n.getActiveMipmapLevel(),x=n.state;x.setBlending(Vt),x.buffers.depth.getReversed()===!0?x.buffers.color.setClear(0,0,0,0):x.buffers.color.setClear(1,1,1,1),x.buffers.depth.setTest(!0),x.setScissorTest(!1);let E=h!==this.type;E&&I.traverse(function(p){p.material&&(Array.isArray(p.material)?p.material.forEach(_=>_.needsUpdate=!0):p.material.needsUpdate=!0)});for(let p=0,_=C.length;p<_;p++){let L=C[p],D=L.shadow;if(D===void 0){nt("WebGLShadowMap:",L,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;s.copy(D.mapSize);let N=D.getFrameExtents();s.multiply(N),r.copy(D.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/N.x),s.x=r.x*N.x,D.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/N.y),s.y=r.y*N.y,D.mapSize.y=r.y));let F=n.state.buffers.depth.getReversed();if(D.camera._reversedDepth=F,D.map===null||E===!0){if(D.map!==null&&(D.map.depthTexture!==null&&(D.map.depthTexture.dispose(),D.map.depthTexture=null),D.map.dispose()),this.type===Pr){if(L.isPointLight){nt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}D.map=new Pt(s.x,s.y,{format:Ci,type:Ct,minFilter:gt,magFilter:gt,generateMipmaps:!1}),D.map.texture.name=L.name+".shadowMap",D.map.depthTexture=new Ri(s.x,s.y,Nn),D.map.depthTexture.name=L.name+".shadowMapDepth",D.map.depthTexture.format=Ei,D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=dn,D.map.depthTexture.magFilter=dn}else L.isPointLight?(D.map=new Or(s.x),D.map.depthTexture=new Uo(s.x,Xn)):(D.map=new Pt(s.x,s.y),D.map.depthTexture=new Ri(s.x,s.y,Xn)),D.map.depthTexture.name=L.name+".shadowMap",D.map.depthTexture.format=Ei,this.type===ga?(D.map.depthTexture.compareFunction=F?Bl:Ol,D.map.depthTexture.minFilter=gt,D.map.depthTexture.magFilter=gt):(D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=dn,D.map.depthTexture.magFilter=dn);D.camera.updateProjectionMatrix()}D.map.isWebGLCubeRenderTarget!==!0&&(D.map.width!==s.x||D.map.height!==s.y)&&D.map.setSize(s.x,s.y);let O=D.map.isWebGLCubeRenderTarget?6:D.getViewportCount();L.isPointLight!==!0&&D.updateMatrices(L,b);for(let k=0;k<O;k++){let W=D.getCamera(k);if(L.isPointLight){let V=D.camera,G=D.matrix,q=L.distance||V.far;q!==V.far&&(V.far=q,V.updateProjectionMatrix()),Ra.setFromMatrixPosition(L.matrixWorld),V.position.copy(Ra),Ph.copy(V.position),Ph.add(Uv[k]),V.up.copy(kv[k]),V.lookAt(Ph),V.updateMatrixWorld(),G.makeTranslation(-Ra.x,-Ra.y,-Ra.z),ad.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),D._frustum.setFromProjectionMatrix(ad,V.coordinateSystem,V.reversedDepth)}if(D.map.isWebGLCubeRenderTarget)n.setRenderTarget(D.map,k),n.clear();else{k===0&&(n.setRenderTarget(D.map),n.clear());let V=D.getViewport(k);a.set(r.x*V.x,r.y*V.y,r.x*V.z,r.y*V.w),x.viewport(a)}i=D.getFrustum(k),w(I,b,W,L,this.type)}D.isPointLightShadow!==!0&&this.type===Pr&&M(D,b),D.needsUpdate=!1}h=this.type,v.needsUpdate=!1,n.setRenderTarget(g,T,S)};function M(C,I){let b=e.update(P);u.defines.VSM_SAMPLES!==C.blurSamples&&(u.defines.VSM_SAMPLES=C.blurSamples,m.defines.VSM_SAMPLES=C.blurSamples,u.needsUpdate=!0,m.needsUpdate=!0),C.mapPass===null?C.mapPass=new Pt(s.x,s.y,{format:Ci,type:Ct}):(C.mapPass.width!==C.map.width||C.mapPass.height!==C.map.height)&&C.mapPass.setSize(C.map.width,C.map.height),u.uniforms.shadow_pass.value=C.map.depthTexture,u.uniforms.resolution.value.set(C.map.width,C.map.height),u.uniforms.radius.value=C.radius,n.setRenderTarget(C.mapPass),n.clear(),n.renderBufferDirect(I,null,b,u,P,null),m.uniforms.shadow_pass.value=C.mapPass.texture,m.uniforms.resolution.value.set(C.map.width,C.map.height),m.uniforms.radius.value=C.radius,n.setRenderTarget(C.map),n.clear(),n.renderBufferDirect(I,null,b,m,P,null)}function A(C,I,b,g){let T=null,S=b.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(S!==void 0)T=S;else if(T=b.isPointLight===!0?c:o,n.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0||I.alphaToCoverage===!0){let x=T.uuid,E=I.uuid,p=l[x];p===void 0&&(p={},l[x]=p);let _=p[E];_===void 0&&(_=T.clone(),p[E]=_,I.addEventListener("dispose",R)),T=_}if(T.visible=I.visible,T.wireframe=I.wireframe,g===Pr?T.side=I.shadowSide!==null?I.shadowSide:I.side:T.side=I.shadowSide!==null?I.shadowSide:d[I.side],T.alphaMap=I.alphaMap,T.alphaTest=I.alphaToCoverage===!0?.5:I.alphaTest,T.map=I.map,T.clipShadows=I.clipShadows,T.clippingPlanes=I.clippingPlanes,T.clipIntersection=I.clipIntersection,T.displacementMap=I.displacementMap,T.displacementScale=I.displacementScale,T.displacementBias=I.displacementBias,T.wireframeLinewidth=I.wireframeLinewidth,T.linewidth=I.linewidth,b.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let x=n.properties.get(T);x.light=b}return T}function w(C,I,b,g,T){if(C.visible===!1)return;if(C.layers.test(I.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&T===Pr)&&(!C.frustumCulled||C.intersectsFrustum(i))){C.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,C.matrixWorld);let E=e.update(C),p=C.material;if(Array.isArray(p)){let _=E.groups;for(let L=0,D=_.length;L<D;L++){let N=_[L],F=p[N.materialIndex];if(F&&F.visible){let O=A(C,F,g,T);C.onBeforeShadow(n,C,I,b,E,O,N),n.renderBufferDirect(b,null,E,O,C,N),C.onAfterShadow(n,C,I,b,E,O,N)}}}else if(p.visible){let _=A(C,p,g,T);C.onBeforeShadow(n,C,I,b,E,_,null),n.renderBufferDirect(b,null,E,_,C,null),C.onAfterShadow(n,C,I,b,E,_,null)}}let x=C.children;for(let E=0,p=x.length;E<p;E++)w(x[E],I,b,g,T)}function R(C){C.target.removeEventListener("dispose",R);for(let b in l){let g=l[b],T=C.target.uuid;T in g&&(g[T].dispose(),delete g[T])}}}function Bv(n,e){function t(){let Z=!1,Re=new Et,ce=null,Me=new Et(0,0,0,0);return{setMask:function(we){ce!==we&&!Z&&(n.colorMask(we,we,we,we),ce=we)},setLocked:function(we){Z=we},setClear:function(we,xe,Ge,He,Tt){Tt===!0&&(we*=He,xe*=He,Ge*=He),Re.set(we,xe,Ge,He),Me.equals(Re)===!1&&(n.clearColor(we,xe,Ge,He),Me.copy(Re))},reset:function(){Z=!1,ce=null,Me.set(-1,0,0,0)}}}function i(){let Z=!1,Re=!1,ce=null,Me=null,we=null;return{setReversed:function(xe){if(Re!==xe){let Ge=e.get("EXT_clip_control");xe?Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.ZERO_TO_ONE_EXT):Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.NEGATIVE_ONE_TO_ONE_EXT),Re=xe;let He=we;we=null,this.setClear(He)}},getReversed:function(){return Re},setTest:function(xe){xe?$(n.DEPTH_TEST):Q(n.DEPTH_TEST)},setMask:function(xe){ce!==xe&&!Z&&(n.depthMask(xe),ce=xe)},setFunc:function(xe){if(Re&&(xe=Nf[xe]),Me!==xe){switch(xe){case bo:n.depthFunc(n.NEVER);break;case wo:n.depthFunc(n.ALWAYS);break;case So:n.depthFunc(n.LESS);break;case Mr:n.depthFunc(n.LEQUAL);break;case Eo:n.depthFunc(n.EQUAL);break;case To:n.depthFunc(n.GEQUAL);break;case Ao:n.depthFunc(n.GREATER);break;case Ro:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Me=xe}},setLocked:function(xe){Z=xe},setClear:function(xe){we!==xe&&(we=xe,Re&&(xe=1-xe),n.clearDepth(xe))},reset:function(){Z=!1,ce=null,Me=null,we=null,Re=!1}}}function s(){let Z=!1,Re=null,ce=null,Me=null,we=null,xe=null,Ge=null,He=null,Tt=null;return{setTest:function(bt){Z||(bt?$(n.STENCIL_TEST):Q(n.STENCIL_TEST))},setMask:function(bt){Re!==bt&&!Z&&(n.stencilMask(bt),Re=bt)},setFunc:function(bt,_n,Mn){(ce!==bt||Me!==_n||we!==Mn)&&(n.stencilFunc(bt,_n,Mn),ce=bt,Me=_n,we=Mn)},setOp:function(bt,_n,Mn){(xe!==bt||Ge!==_n||He!==Mn)&&(n.stencilOp(bt,_n,Mn),xe=bt,Ge=_n,He=Mn)},setLocked:function(bt){Z=bt},setClear:function(bt){Tt!==bt&&(n.clearStencil(bt),Tt=bt)},reset:function(){Z=!1,Re=null,ce=null,Me=null,we=null,xe=null,Ge=null,He=null,Tt=null}}}let r=new t,a=new i,o=new s,c=new WeakMap,l=new WeakMap,f={},d={},u={},m=new WeakMap,y=[],P=null,v=!1,h=null,M=null,A=null,w=null,R=null,C=null,I=null,b=new xt(0,0,0),g=0,T=!1,S=null,x=null,E=null,p=null,_=null,L=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,N=0,F=n.getParameter(n.VERSION);F.indexOf("WebGL")!==-1?(N=parseFloat(/^WebGL (\d)/.exec(F)[1]),D=N>=1):F.indexOf("OpenGL ES")!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),D=N>=2);let O=null,k={},W=n.getParameter(n.SCISSOR_BOX),V=n.getParameter(n.VIEWPORT),G=new Et().fromArray(W),q=new Et().fromArray(V);function X(Z,Re,ce,Me){let we=new Uint8Array(4),xe=n.createTexture();n.bindTexture(Z,xe),n.texParameteri(Z,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(Z,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ge=0;Ge<ce;Ge++)Z===n.TEXTURE_3D||Z===n.TEXTURE_2D_ARRAY?n.texImage3D(Re,0,n.RGBA,1,1,Me,0,n.RGBA,n.UNSIGNED_BYTE,we):n.texImage2D(Re+Ge,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,we);return xe}let z={};z[n.TEXTURE_2D]=X(n.TEXTURE_2D,n.TEXTURE_2D,1),z[n.TEXTURE_CUBE_MAP]=X(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),z[n.TEXTURE_2D_ARRAY]=X(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),z[n.TEXTURE_3D]=X(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),$(n.DEPTH_TEST),a.setFunc(Mr),fe(!1),ve(Wc),$(n.CULL_FACE),pe(Vt);function $(Z){f[Z]!==!0&&(n.enable(Z),f[Z]=!0)}function Q(Z){f[Z]!==!1&&(n.disable(Z),f[Z]=!1)}function re(Z,Re){return u[Z]!==Re?(n.bindFramebuffer(Z,Re),u[Z]=Re,Z===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=Re),Z===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=Re),!0):!1}function ie(Z,Re){let ce=y,Me=!1;if(Z){ce=m.get(Re),ce===void 0&&(ce=[],m.set(Re,ce));let we=Z.textures;if(ce.length!==we.length||ce[0]!==n.COLOR_ATTACHMENT0){for(let xe=0,Ge=we.length;xe<Ge;xe++)ce[xe]=n.COLOR_ATTACHMENT0+xe;ce.length=we.length,Me=!0}}else ce[0]!==n.BACK&&(ce[0]=n.BACK,Me=!0);Me&&n.drawBuffers(ce)}function ue(Z){return P!==Z?(n.useProgram(Z),P=Z,!0):!1}let _e={[xi]:n.FUNC_ADD,[sf]:n.FUNC_SUBTRACT,[rf]:n.FUNC_REVERSE_SUBTRACT};_e[af]=n.MIN,_e[jo]=n.MAX;let ge={[of]:n.ZERO,[vi]:n.ONE,[lf]:n.SRC_COLOR,[Yc]:n.SRC_ALPHA,[pf]:n.SRC_ALPHA_SATURATE,[ff]:n.DST_COLOR,[hf]:n.DST_ALPHA,[cf]:n.ONE_MINUS_SRC_COLOR,[Zc]:n.ONE_MINUS_SRC_ALPHA,[df]:n.ONE_MINUS_DST_COLOR,[uf]:n.ONE_MINUS_DST_ALPHA,[mf]:n.CONSTANT_COLOR,[gf]:n.ONE_MINUS_CONSTANT_COLOR,[xf]:n.CONSTANT_ALPHA,[vf]:n.ONE_MINUS_CONSTANT_ALPHA};function pe(Z,Re,ce,Me,we,xe,Ge,He,Tt,bt){if(Z===Vt){v===!0&&(Q(n.BLEND),v=!1);return}if(v===!1&&($(n.BLEND),v=!0),Z!==ds){if(Z!==h||bt!==T){if((M!==xi||R!==xi)&&(n.blendEquation(n.FUNC_ADD),M=xi,R=xi),bt)switch(Z){case Ir:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case qc:n.blendFunc(n.ONE,n.ONE);break;case Xc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case $c:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:rt("WebGLState: Invalid blending: ",Z);break}else switch(Z){case Ir:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case qc:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Xc:rt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case $c:rt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:rt("WebGLState: Invalid blending: ",Z);break}A=null,w=null,C=null,I=null,b.set(0,0,0),g=0,h=Z,T=bt}return}we=we||Re,xe=xe||ce,Ge=Ge||Me,(Re!==M||we!==R)&&(n.blendEquationSeparate(_e[Re],_e[we]),M=Re,R=we),(ce!==A||Me!==w||xe!==C||Ge!==I)&&(n.blendFuncSeparate(ge[ce],ge[Me],ge[xe],ge[Ge]),A=ce,w=Me,C=xe,I=Ge),(He.equals(b)===!1||Tt!==g)&&(n.blendColor(He.r,He.g,He.b,Tt),b.copy(He),g=Tt),h=Z,T=!1}function j(Z,Re){Z.side===pn?Q(n.CULL_FACE):$(n.CULL_FACE);let ce=Z.side===Ln;Re&&(ce=!ce),fe(ce),Z.blending===Ir&&Z.transparent===!1?pe(Vt):pe(Z.blending,Z.blendEquation,Z.blendSrc,Z.blendDst,Z.blendEquationAlpha,Z.blendSrcAlpha,Z.blendDstAlpha,Z.blendColor,Z.blendAlpha,Z.premultipliedAlpha),a.setFunc(Z.depthFunc),a.setTest(Z.depthTest),a.setMask(Z.depthWrite),r.setMask(Z.colorWrite);let Me=Z.stencilWrite;o.setTest(Me),Me&&(o.setMask(Z.stencilWriteMask),o.setFunc(Z.stencilFunc,Z.stencilRef,Z.stencilFuncMask),o.setOp(Z.stencilFail,Z.stencilZFail,Z.stencilZPass)),me(Z.polygonOffset,Z.polygonOffsetFactor,Z.polygonOffsetUnits),Z.alphaToCoverage===!0?$(n.SAMPLE_ALPHA_TO_COVERAGE):Q(n.SAMPLE_ALPHA_TO_COVERAGE)}function fe(Z){S!==Z&&(Z?n.frontFace(n.CW):n.frontFace(n.CCW),S=Z)}function ve(Z){Z!==ef?($(n.CULL_FACE),Z!==x&&(Z===Wc?n.cullFace(n.BACK):Z===tf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Q(n.CULL_FACE),x=Z}function Se(Z){Z!==E&&(D&&n.lineWidth(Z),E=Z)}function me(Z,Re,ce){Z?($(n.POLYGON_OFFSET_FILL),(p!==Re||_!==ce)&&(p=Re,_=ce,a.getReversed()&&(Re=-Re),n.polygonOffset(Re,ce))):Q(n.POLYGON_OFFSET_FILL)}function Ze(Z){Z?$(n.SCISSOR_TEST):Q(n.SCISSOR_TEST)}function Ve(Z){Z===void 0&&(Z=n.TEXTURE0+L-1),O!==Z&&(n.activeTexture(Z),O=Z)}function Y(Z,Re,ce){ce===void 0&&(O===null?ce=n.TEXTURE0+L-1:ce=O);let Me=k[ce];Me===void 0&&(Me={type:void 0,texture:void 0},k[ce]=Me),(Me.type!==Z||Me.texture!==Re)&&(O!==ce&&(n.activeTexture(ce),O=ce),n.bindTexture(Z,Re||z[Z]),Me.type=Z,Me.texture=Re)}function $e(){let Z=k[O];Z!==void 0&&Z.type!==void 0&&(n.bindTexture(Z.type,null),Z.type=void 0,Z.texture=void 0)}function Be(){try{n.compressedTexImage2D(...arguments)}catch(Z){rt("WebGLState:",Z)}}function H(){try{n.compressedTexImage3D(...arguments)}catch(Z){rt("WebGLState:",Z)}}function U(){try{n.texSubImage2D(...arguments)}catch(Z){rt("WebGLState:",Z)}}function K(){try{n.texSubImage3D(...arguments)}catch(Z){rt("WebGLState:",Z)}}function te(){try{n.compressedTexSubImage2D(...arguments)}catch(Z){rt("WebGLState:",Z)}}function he(){try{n.compressedTexSubImage3D(...arguments)}catch(Z){rt("WebGLState:",Z)}}function ye(){try{n.texStorage2D(...arguments)}catch(Z){rt("WebGLState:",Z)}}function Ee(){try{n.texStorage3D(...arguments)}catch(Z){rt("WebGLState:",Z)}}function oe(){try{n.texImage2D(...arguments)}catch(Z){rt("WebGLState:",Z)}}function de(){try{n.texImage3D(...arguments)}catch(Z){rt("WebGLState:",Z)}}function Pe(Z){return d[Z]!==void 0?d[Z]:n.getParameter(Z)}function Ne(Z,Re){d[Z]!==Re&&(n.pixelStorei(Z,Re),d[Z]=Re)}function Ae(Z){G.equals(Z)===!1&&(n.scissor(Z.x,Z.y,Z.z,Z.w),G.copy(Z))}function Te(Z){q.equals(Z)===!1&&(n.viewport(Z.x,Z.y,Z.z,Z.w),q.copy(Z))}function ke(Z,Re){let ce=l.get(Re);ce===void 0&&(ce=new WeakMap,l.set(Re,ce));let Me=ce.get(Z);Me===void 0&&(Me=n.getUniformBlockIndex(Re,Z.name),ce.set(Z,Me))}function ze(Z,Re){let Me=l.get(Re).get(Z);c.get(Re)!==Me&&(n.uniformBlockBinding(Re,Me,Z.__bindingPointIndex),c.set(Re,Me))}function Je(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),f={},d={},O=null,k={},u={},m=new WeakMap,y=[],P=null,v=!1,h=null,M=null,A=null,w=null,R=null,C=null,I=null,b=new xt(0,0,0),g=0,T=!1,S=null,x=null,E=null,p=null,_=null,G.set(0,0,n.canvas.width,n.canvas.height),q.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:$,disable:Q,bindFramebuffer:re,drawBuffers:ie,useProgram:ue,setBlending:pe,setMaterial:j,setFlipSided:fe,setCullFace:ve,setLineWidth:Se,setPolygonOffset:me,setScissorTest:Ze,activeTexture:Ve,bindTexture:Y,unbindTexture:$e,compressedTexImage2D:Be,compressedTexImage3D:H,texImage2D:oe,texImage3D:de,pixelStorei:Ne,getParameter:Pe,updateUBOMapping:ke,uniformBlockBinding:ze,texStorage2D:ye,texStorage3D:Ee,texSubImage2D:U,texSubImage3D:K,compressedTexSubImage2D:te,compressedTexSubImage3D:he,scissor:Ae,viewport:Te,reset:Je}}function zv(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Qe,f=new WeakMap,d=new Set,u,m=new WeakMap,y=!1;try{y=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function P(H,U){return y?new OffscreenCanvas(H,U):aa("canvas")}function v(H,U,K){let te=1,he=Be(H);if((he.width>K||he.height>K)&&(te=K/Math.max(he.width,he.height)),te<1)if(typeof HTMLImageElement<"u"&&H instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&H instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&H instanceof ImageBitmap||typeof VideoFrame<"u"&&H instanceof VideoFrame){let ye=Math.floor(te*he.width),Ee=Math.floor(te*he.height);u===void 0&&(u=P(ye,Ee));let oe=U?P(ye,Ee):u;return oe.width=ye,oe.height=Ee,oe.getContext("2d").drawImage(H,0,0,ye,Ee),nt("WebGLRenderer: Texture has been resized from ("+he.width+"x"+he.height+") to ("+ye+"x"+Ee+")."),oe}else return"data"in H&&nt("WebGLRenderer: Image in DataTexture is too big ("+he.width+"x"+he.height+")."),H;return H}function h(H){return H.generateMipmaps}function M(H){n.generateMipmap(H)}function A(H){return H.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:H.isWebGL3DRenderTarget?n.TEXTURE_3D:H.isWebGLArrayRenderTarget||H.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function w(H,U,K,te,he,ye=!1){if(H!==null){if(n[H]!==void 0)return n[H];nt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+H+"'")}let Ee;te&&(Ee=e.get("EXT_texture_norm16"),Ee||nt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let oe=U;if(U===n.RED&&(K===n.FLOAT&&(oe=n.R32F),K===n.HALF_FLOAT&&(oe=n.R16F),K===n.UNSIGNED_BYTE&&(oe=n.R8),K===n.UNSIGNED_SHORT&&Ee&&(oe=Ee.R16_EXT),K===n.SHORT&&Ee&&(oe=Ee.R16_SNORM_EXT)),U===n.RED_INTEGER&&(K===n.UNSIGNED_BYTE&&(oe=n.R8UI),K===n.UNSIGNED_SHORT&&(oe=n.R16UI),K===n.UNSIGNED_INT&&(oe=n.R32UI),K===n.BYTE&&(oe=n.R8I),K===n.SHORT&&(oe=n.R16I),K===n.INT&&(oe=n.R32I)),U===n.RG&&(K===n.FLOAT&&(oe=n.RG32F),K===n.HALF_FLOAT&&(oe=n.RG16F),K===n.UNSIGNED_BYTE&&(oe=n.RG8),K===n.UNSIGNED_SHORT&&Ee&&(oe=Ee.RG16_EXT),K===n.SHORT&&Ee&&(oe=Ee.RG16_SNORM_EXT)),U===n.RG_INTEGER&&(K===n.UNSIGNED_BYTE&&(oe=n.RG8UI),K===n.UNSIGNED_SHORT&&(oe=n.RG16UI),K===n.UNSIGNED_INT&&(oe=n.RG32UI),K===n.BYTE&&(oe=n.RG8I),K===n.SHORT&&(oe=n.RG16I),K===n.INT&&(oe=n.RG32I)),U===n.RGB_INTEGER&&(K===n.UNSIGNED_BYTE&&(oe=n.RGB8UI),K===n.UNSIGNED_SHORT&&(oe=n.RGB16UI),K===n.UNSIGNED_INT&&(oe=n.RGB32UI),K===n.BYTE&&(oe=n.RGB8I),K===n.SHORT&&(oe=n.RGB16I),K===n.INT&&(oe=n.RGB32I)),U===n.RGBA_INTEGER&&(K===n.UNSIGNED_BYTE&&(oe=n.RGBA8UI),K===n.UNSIGNED_SHORT&&(oe=n.RGBA16UI),K===n.UNSIGNED_INT&&(oe=n.RGBA32UI),K===n.BYTE&&(oe=n.RGBA8I),K===n.SHORT&&(oe=n.RGBA16I),K===n.INT&&(oe=n.RGBA32I)),U===n.RGB&&(K===n.UNSIGNED_SHORT&&Ee&&(oe=Ee.RGB16_EXT),K===n.SHORT&&Ee&&(oe=Ee.RGB16_SNORM_EXT),K===n.UNSIGNED_INT_5_9_9_9_REV&&(oe=n.RGB9_E5),K===n.UNSIGNED_INT_10F_11F_11F_REV&&(oe=n.R11F_G11F_B10F)),U===n.RGBA){let de=ye?sa:St.getTransfer(he);K===n.FLOAT&&(oe=n.RGBA32F),K===n.HALF_FLOAT&&(oe=n.RGBA16F),K===n.UNSIGNED_BYTE&&(oe=de===Ot?n.SRGB8_ALPHA8:n.RGBA8),K===n.UNSIGNED_SHORT&&Ee&&(oe=Ee.RGBA16_EXT),K===n.SHORT&&Ee&&(oe=Ee.RGBA16_SNORM_EXT),K===n.UNSIGNED_SHORT_4_4_4_4&&(oe=n.RGBA4),K===n.UNSIGNED_SHORT_5_5_5_1&&(oe=n.RGB5_A1)}return(oe===n.R16F||oe===n.R32F||oe===n.RG16F||oe===n.RG32F||oe===n.RGBA16F||oe===n.RGBA32F)&&e.get("EXT_color_buffer_float"),oe}function R(H,U){let K;return H?U===null||U===Xn||U===Dr?K=n.DEPTH24_STENCIL8:U===Nn?K=n.DEPTH32F_STENCIL8:U===Lr&&(K=n.DEPTH24_STENCIL8,nt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):U===null||U===Xn||U===Dr?K=n.DEPTH_COMPONENT24:U===Nn?K=n.DEPTH_COMPONENT32F:U===Lr&&(K=n.DEPTH_COMPONENT16),K}function C(H,U){return h(H)===!0||H.isFramebufferTexture&&H.minFilter!==dn&&H.minFilter!==gt?Math.log2(Math.max(U.width,U.height))+1:H.mipmaps!==void 0&&H.mipmaps.length>0?H.mipmaps.length:H.isCompressedTexture&&Array.isArray(H.image)?U.mipmaps.length:1}function I(H){let U=H.target;U.removeEventListener("dispose",I),g(U),U.isVideoTexture&&f.delete(U),U.isHTMLTexture&&d.delete(U)}function b(H){let U=H.target;U.removeEventListener("dispose",b),S(U)}function g(H){let U=i.get(H);if(U.__webglInit===void 0)return;let K=H.source,te=m.get(K);if(te){let he=te[U.__cacheKey];he.usedTimes--,he.usedTimes===0&&T(H),Object.keys(te).length===0&&m.delete(K)}i.remove(H)}function T(H){let U=i.get(H);n.deleteTexture(U.__webglTexture);let K=H.source,te=m.get(K);delete te[U.__cacheKey],a.memory.textures--}function S(H){let U=i.get(H);if(H.depthTexture&&(H.depthTexture.dispose(),i.remove(H.depthTexture)),H.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(U.__webglFramebuffer[te]))for(let he=0;he<U.__webglFramebuffer[te].length;he++)n.deleteFramebuffer(U.__webglFramebuffer[te][he]);else n.deleteFramebuffer(U.__webglFramebuffer[te]);U.__webglDepthbuffer&&n.deleteRenderbuffer(U.__webglDepthbuffer[te])}else{if(Array.isArray(U.__webglFramebuffer))for(let te=0;te<U.__webglFramebuffer.length;te++)n.deleteFramebuffer(U.__webglFramebuffer[te]);else n.deleteFramebuffer(U.__webglFramebuffer);if(U.__webglDepthbuffer&&n.deleteRenderbuffer(U.__webglDepthbuffer),U.__webglMultisampledFramebuffer&&n.deleteFramebuffer(U.__webglMultisampledFramebuffer),U.__webglColorRenderbuffer)for(let te=0;te<U.__webglColorRenderbuffer.length;te++)U.__webglColorRenderbuffer[te]&&n.deleteRenderbuffer(U.__webglColorRenderbuffer[te]);U.__webglDepthRenderbuffer&&n.deleteRenderbuffer(U.__webglDepthRenderbuffer)}let K=H.textures;for(let te=0,he=K.length;te<he;te++){let ye=i.get(K[te]);ye.__webglTexture&&(n.deleteTexture(ye.__webglTexture),a.memory.textures--),i.remove(K[te])}i.remove(H)}let x=0;function E(){x=0}function p(){return x}function _(H){x=H}function L(){let H=x;return H>=s.maxTextures&&nt("WebGLTextures: Trying to use "+(H+1)+" texture units while this GPU supports only "+s.maxTextures),x+=1,H}function D(H){let U=[];return U.push(H.wrapS),U.push(H.wrapT),U.push(H.wrapR||0),U.push(H.magFilter),U.push(H.minFilter),U.push(H.anisotropy),U.push(H.internalFormat),U.push(H.format),U.push(H.type),U.push(H.generateMipmaps),U.push(H.premultiplyAlpha),U.push(H.flipY),U.push(H.unpackAlignment),U.push(H.colorSpace),U.join()}function N(H,U){let K=i.get(H);if(H.isVideoTexture&&Y(H),H.isRenderTargetTexture===!1&&H.isExternalTexture!==!0&&H.version>0&&K.__version!==H.version){let te=H.image;if(te===null)nt("WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)nt("WebGLRenderer: Texture marked for update but image is incomplete");else{Q(K,H,U);return}}else H.isExternalTexture&&(K.__webglTexture=H.sourceTexture?H.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,K.__webglTexture,n.TEXTURE0+U)}function F(H,U){let K=i.get(H);if(H.isRenderTargetTexture===!1&&H.version>0&&K.__version!==H.version){Q(K,H,U);return}else H.isExternalTexture&&(K.__webglTexture=H.sourceTexture?H.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,K.__webglTexture,n.TEXTURE0+U)}function O(H,U){let K=i.get(H);if(H.isRenderTargetTexture===!1&&H.version>0&&K.__version!==H.version){Q(K,H,U);return}t.bindTexture(n.TEXTURE_3D,K.__webglTexture,n.TEXTURE0+U)}function k(H,U){let K=i.get(H);if(H.isCubeDepthTexture!==!0&&H.version>0&&K.__version!==H.version){re(K,H,U);return}t.bindTexture(n.TEXTURE_CUBE_MAP,K.__webglTexture,n.TEXTURE0+U)}let W={[Co]:n.REPEAT,[Si]:n.CLAMP_TO_EDGE,[Po]:n.MIRRORED_REPEAT},V={[dn]:n.NEAREST,[Mf]:n.NEAREST_MIPMAP_NEAREST,[va]:n.NEAREST_MIPMAP_LINEAR,[gt]:n.LINEAR,[tl]:n.LINEAR_MIPMAP_NEAREST,[mn]:n.LINEAR_MIPMAP_LINEAR},G={[Ef]:n.NEVER,[Pf]:n.ALWAYS,[Tf]:n.LESS,[Ol]:n.LEQUAL,[Af]:n.EQUAL,[Bl]:n.GEQUAL,[Rf]:n.GREATER,[Cf]:n.NOTEQUAL};function q(H,U){if(U.type===Nn&&e.has("OES_texture_float_linear")===!1&&(U.magFilter===gt||U.magFilter===tl||U.magFilter===va||U.magFilter===mn||U.minFilter===gt||U.minFilter===tl||U.minFilter===va||U.minFilter===mn)&&nt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(H,n.TEXTURE_WRAP_S,W[U.wrapS]),n.texParameteri(H,n.TEXTURE_WRAP_T,W[U.wrapT]),(H===n.TEXTURE_3D||H===n.TEXTURE_2D_ARRAY)&&n.texParameteri(H,n.TEXTURE_WRAP_R,W[U.wrapR]),n.texParameteri(H,n.TEXTURE_MAG_FILTER,V[U.magFilter]),n.texParameteri(H,n.TEXTURE_MIN_FILTER,V[U.minFilter]),U.compareFunction&&(n.texParameteri(H,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(H,n.TEXTURE_COMPARE_FUNC,G[U.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(U.magFilter===dn||U.minFilter!==va&&U.minFilter!==mn||U.type===Nn&&e.has("OES_texture_float_linear")===!1)return;if(U.anisotropy>1||i.get(U).__currentAnisotropy){let K=e.get("EXT_texture_filter_anisotropic");n.texParameterf(H,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(U.anisotropy,s.getMaxAnisotropy())),i.get(U).__currentAnisotropy=U.anisotropy}}}function X(H,U){let K=!1;H.__webglInit===void 0&&(H.__webglInit=!0,U.addEventListener("dispose",I));let te=U.source,he=m.get(te);he===void 0&&(he={},m.set(te,he));let ye=D(U);if(ye!==H.__cacheKey){he[ye]===void 0&&(he[ye]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,K=!0),he[ye].usedTimes++;let Ee=he[H.__cacheKey];Ee!==void 0&&(he[H.__cacheKey].usedTimes--,Ee.usedTimes===0&&T(U)),H.__cacheKey=ye,H.__webglTexture=he[ye].texture}return K}function z(H,U,K){return Math.floor(Math.floor(H/K)/U)}function $(H,U,K,te){let ye=H.updateRanges;if(ye.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,U.width,U.height,K,te,U.data);else{ye.sort((Ne,Ae)=>Ne.start-Ae.start);let Ee=0;for(let Ne=1;Ne<ye.length;Ne++){let Ae=ye[Ee],Te=ye[Ne],ke=Ae.start+Ae.count,ze=z(Te.start,U.width,4),Je=z(Ae.start,U.width,4);Te.start<=ke+1&&ze===Je&&z(Te.start+Te.count-1,U.width,4)===ze?Ae.count=Math.max(Ae.count,Te.start+Te.count-Ae.start):(++Ee,ye[Ee]=Te)}ye.length=Ee+1;let oe=t.getParameter(n.UNPACK_ROW_LENGTH),de=t.getParameter(n.UNPACK_SKIP_PIXELS),Pe=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,U.width);for(let Ne=0,Ae=ye.length;Ne<Ae;Ne++){let Te=ye[Ne],ke=Math.floor(Te.start/4),ze=Math.ceil(Te.count/4),Je=ke%U.width,Z=Math.floor(ke/U.width),Re=ze,ce=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Je),t.pixelStorei(n.UNPACK_SKIP_ROWS,Z),t.texSubImage2D(n.TEXTURE_2D,0,Je,Z,Re,ce,K,te,U.data)}H.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,oe),t.pixelStorei(n.UNPACK_SKIP_PIXELS,de),t.pixelStorei(n.UNPACK_SKIP_ROWS,Pe)}}function Q(H,U,K){let te=n.TEXTURE_2D;(U.isDataArrayTexture||U.isCompressedArrayTexture)&&(te=n.TEXTURE_2D_ARRAY),U.isData3DTexture&&(te=n.TEXTURE_3D);let he=X(H,U),ye=U.source;t.bindTexture(te,H.__webglTexture,n.TEXTURE0+K);let Ee=i.get(ye);if(ye.version!==Ee.__version||he===!0){if(t.activeTexture(n.TEXTURE0+K),(typeof ImageBitmap<"u"&&U.image instanceof ImageBitmap)===!1){let ce=St.getPrimaries(St.workingColorSpace),Me=U.colorSpace===ni?null:St.getPrimaries(U.colorSpace),we=U.colorSpace===ni||ce===Me?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,U.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,we)}t.pixelStorei(n.UNPACK_ALIGNMENT,U.unpackAlignment);let de=v(U.image,!1,s.maxTextureSize);de=$e(U,de);let Pe=r.convert(U.format,U.colorSpace),Ne=r.convert(U.type),Ae=w(U.internalFormat,Pe,Ne,U.normalized,U.colorSpace,U.isVideoTexture);q(te,U);let Te,ke=U.mipmaps,ze=U.isVideoTexture!==!0,Je=Ee.__version===void 0||he===!0,Z=ye.dataReady,Re=C(U,de);if(U.isDepthTexture)Ae=R(U.format===ms,U.type),Je&&(ze?t.texStorage2D(n.TEXTURE_2D,1,Ae,de.width,de.height):t.texImage2D(n.TEXTURE_2D,0,Ae,de.width,de.height,0,Pe,Ne,null));else if(U.isDataTexture)if(ke.length>0){ze&&Je&&t.texStorage2D(n.TEXTURE_2D,Re,Ae,ke[0].width,ke[0].height);for(let ce=0,Me=ke.length;ce<Me;ce++)Te=ke[ce],ze?Z&&t.texSubImage2D(n.TEXTURE_2D,ce,0,0,Te.width,Te.height,Pe,Ne,Te.data):t.texImage2D(n.TEXTURE_2D,ce,Ae,Te.width,Te.height,0,Pe,Ne,Te.data);U.generateMipmaps=!1}else ze?(Je&&t.texStorage2D(n.TEXTURE_2D,Re,Ae,de.width,de.height),Z&&$(U,de,Pe,Ne)):t.texImage2D(n.TEXTURE_2D,0,Ae,de.width,de.height,0,Pe,Ne,de.data);else if(U.isCompressedTexture)if(U.isCompressedArrayTexture){ze&&Je&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Re,Ae,ke[0].width,ke[0].height,de.depth);for(let ce=0,Me=ke.length;ce<Me;ce++)if(Te=ke[ce],U.format!==cn)if(Pe!==null)if(ze){if(Z)if(U.layerUpdates.size>0){let we=yh(Te.width,Te.height,U.format,U.type);for(let xe of U.layerUpdates){let Ge=Te.data.subarray(xe*we/Te.data.BYTES_PER_ELEMENT,(xe+1)*we/Te.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,xe,Te.width,Te.height,1,Pe,Ge)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,0,Te.width,Te.height,de.depth,Pe,Te.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ce,Ae,Te.width,Te.height,de.depth,0,Te.data,0,0);else nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ze?Z&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,0,Te.width,Te.height,de.depth,Pe,Ne,Te.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ce,Ae,Te.width,Te.height,de.depth,0,Pe,Ne,Te.data);U.layerUpdates.size>0&&U.clearLayerUpdates()}else{ze&&Je&&t.texStorage2D(n.TEXTURE_2D,Re,Ae,ke[0].width,ke[0].height);for(let ce=0,Me=ke.length;ce<Me;ce++)Te=ke[ce],U.format!==cn?Pe!==null?ze?Z&&t.compressedTexSubImage2D(n.TEXTURE_2D,ce,0,0,Te.width,Te.height,Pe,Te.data):t.compressedTexImage2D(n.TEXTURE_2D,ce,Ae,Te.width,Te.height,0,Te.data):nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ze?Z&&t.texSubImage2D(n.TEXTURE_2D,ce,0,0,Te.width,Te.height,Pe,Ne,Te.data):t.texImage2D(n.TEXTURE_2D,ce,Ae,Te.width,Te.height,0,Pe,Ne,Te.data)}else if(U.isDataArrayTexture)if(ze){if(Je&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Re,Ae,de.width,de.height,de.depth),Z)if(U.layerUpdates.size>0){let ce=yh(de.width,de.height,U.format,U.type);for(let Me of U.layerUpdates){let we=de.data.subarray(Me*ce/de.data.BYTES_PER_ELEMENT,(Me+1)*ce/de.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Me,de.width,de.height,1,Pe,Ne,we)}U.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,de.width,de.height,de.depth,Pe,Ne,de.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ae,de.width,de.height,de.depth,0,Pe,Ne,de.data);else if(U.isData3DTexture)ze?(Je&&t.texStorage3D(n.TEXTURE_3D,Re,Ae,de.width,de.height,de.depth),Z&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,de.width,de.height,de.depth,Pe,Ne,de.data)):t.texImage3D(n.TEXTURE_3D,0,Ae,de.width,de.height,de.depth,0,Pe,Ne,de.data);else if(U.isFramebufferTexture){if(Je)if(ze)t.texStorage2D(n.TEXTURE_2D,Re,Ae,de.width,de.height);else{let ce=de.width,Me=de.height;for(let we=0;we<Re;we++)t.texImage2D(n.TEXTURE_2D,we,Ae,ce,Me,0,Pe,Ne,null),ce>>=1,Me>>=1}}else if(U.isHTMLTexture){if("texElementImage2D"in n){let ce=n.canvas;if(ce.hasAttribute("layoutsubtree")||ce.setAttribute("layoutsubtree","true"),de.parentNode!==ce){ce.appendChild(de),d.add(U),ce.onpaint=Me=>{let we=Me.changedElements;for(let xe of d)we.includes(xe.image)&&(xe.needsUpdate=!0)},ce.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,de);else{let we=n.RGBA,xe=n.RGBA,Ge=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,we,xe,Ge,de)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ke.length>0){if(ze&&Je){let ce=Be(ke[0]);t.texStorage2D(n.TEXTURE_2D,Re,Ae,ce.width,ce.height)}for(let ce=0,Me=ke.length;ce<Me;ce++)Te=ke[ce],ze?Z&&t.texSubImage2D(n.TEXTURE_2D,ce,0,0,Pe,Ne,Te):t.texImage2D(n.TEXTURE_2D,ce,Ae,Pe,Ne,Te);U.generateMipmaps=!1}else if(ze){if(Je){let ce=Be(de);t.texStorage2D(n.TEXTURE_2D,Re,Ae,ce.width,ce.height)}Z&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Pe,Ne,de)}else t.texImage2D(n.TEXTURE_2D,0,Ae,Pe,Ne,de);h(U)&&M(te),Ee.__version=ye.version,U.onUpdate&&U.onUpdate(U)}H.__version=U.version}function re(H,U,K){if(U.image.length!==6)return;let te=X(H,U),he=U.source;t.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+K);let ye=i.get(he);if(he.version!==ye.__version||te===!0){t.activeTexture(n.TEXTURE0+K);let Ee=St.getPrimaries(St.workingColorSpace),oe=U.colorSpace===ni?null:St.getPrimaries(U.colorSpace),de=U.colorSpace===ni||Ee===oe?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,U.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,U.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,de);let Pe=U.isCompressedTexture||U.image[0].isCompressedTexture,Ne=U.image[0]&&U.image[0].isDataTexture,Ae=[];for(let xe=0;xe<6;xe++)!Pe&&!Ne?Ae[xe]=v(U.image[xe],!0,s.maxCubemapSize):Ae[xe]=Ne?U.image[xe].image:U.image[xe],Ae[xe]=$e(U,Ae[xe]);let Te=Ae[0],ke=r.convert(U.format,U.colorSpace),ze=r.convert(U.type),Je=w(U.internalFormat,ke,ze,U.normalized,U.colorSpace),Z=U.isVideoTexture!==!0,Re=ye.__version===void 0||te===!0,ce=he.dataReady,Me=C(U,Te);q(n.TEXTURE_CUBE_MAP,U);let we;if(Pe){Z&&Re&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Me,Je,Te.width,Te.height);for(let xe=0;xe<6;xe++){we=Ae[xe].mipmaps;for(let Ge=0;Ge<we.length;Ge++){let He=we[Ge];U.format!==cn?ke!==null?Z?ce&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ge,0,0,He.width,He.height,ke,He.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ge,Je,He.width,He.height,0,He.data):nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Z?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ge,0,0,He.width,He.height,ke,ze,He.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ge,Je,He.width,He.height,0,ke,ze,He.data)}}}else{if(we=U.mipmaps,Z&&Re){we.length>0&&Me++;let xe=Be(Ae[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Me,Je,xe.width,xe.height)}for(let xe=0;xe<6;xe++)if(Ne){Z?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,Ae[xe].width,Ae[xe].height,ke,ze,Ae[xe].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,Je,Ae[xe].width,Ae[xe].height,0,ke,ze,Ae[xe].data);for(let Ge=0;Ge<we.length;Ge++){let Tt=we[Ge].image[xe].image;Z?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ge+1,0,0,Tt.width,Tt.height,ke,ze,Tt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ge+1,Je,Tt.width,Tt.height,0,ke,ze,Tt.data)}}else{Z?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,ke,ze,Ae[xe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,Je,ke,ze,Ae[xe]);for(let Ge=0;Ge<we.length;Ge++){let He=we[Ge];Z?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ge+1,0,0,ke,ze,He.image[xe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ge+1,Je,ke,ze,He.image[xe])}}}h(U)&&M(n.TEXTURE_CUBE_MAP),ye.__version=he.version,U.onUpdate&&U.onUpdate(U)}H.__version=U.version}function ie(H,U,K,te,he,ye){let Ee=r.convert(K.format,K.colorSpace),oe=r.convert(K.type),de=w(K.internalFormat,Ee,oe,K.normalized,K.colorSpace),Pe=i.get(U),Ne=i.get(K);if(Ne.__renderTarget=U,!Pe.__hasExternalTextures){let Ae=Math.max(1,U.width>>ye),Te=Math.max(1,U.height>>ye);he===n.TEXTURE_3D||he===n.TEXTURE_2D_ARRAY?t.texImage3D(he,ye,de,Ae,Te,U.depth,0,Ee,oe,null):t.texImage2D(he,ye,de,Ae,Te,0,Ee,oe,null)}t.bindFramebuffer(n.FRAMEBUFFER,H),Ve(U)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,te,he,Ne.__webglTexture,0,Ze(U)):(he===n.TEXTURE_2D||he>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&he<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,te,he,Ne.__webglTexture,ye),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ue(H,U,K){if(n.bindRenderbuffer(n.RENDERBUFFER,H),U.depthBuffer){let te=U.depthTexture,he=te&&te.isDepthTexture?te.type:null,ye=R(U.stencilBuffer,he),Ee=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Ve(U)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ze(U),ye,U.width,U.height):K?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ze(U),ye,U.width,U.height):n.renderbufferStorage(n.RENDERBUFFER,ye,U.width,U.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ee,n.RENDERBUFFER,H)}else{let te=U.textures;for(let he=0;he<te.length;he++){let ye=te[he],Ee=r.convert(ye.format,ye.colorSpace),oe=r.convert(ye.type),de=w(ye.internalFormat,Ee,oe,ye.normalized,ye.colorSpace);Ve(U)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ze(U),de,U.width,U.height):K?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ze(U),de,U.width,U.height):n.renderbufferStorage(n.RENDERBUFFER,de,U.width,U.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function _e(H,U,K){let te=U.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,H),!(U.depthTexture&&U.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let he=i.get(U.depthTexture);if(he.__renderTarget=U,(!he.__webglTexture||U.depthTexture.image.width!==U.width||U.depthTexture.image.height!==U.height)&&(U.depthTexture.image.width=U.width,U.depthTexture.image.height=U.height,U.depthTexture.needsUpdate=!0),te){if(he.__webglInit===void 0&&(he.__webglInit=!0,U.depthTexture.addEventListener("dispose",I)),he.__webglTexture===void 0){he.__webglTexture=n.createTexture(),t.bindTexture(n.TEXTURE_CUBE_MAP,he.__webglTexture),q(n.TEXTURE_CUBE_MAP,U.depthTexture);let Pe=r.convert(U.depthTexture.format),Ne=r.convert(U.depthTexture.type),Ae;U.depthTexture.format===Ei?Ae=n.DEPTH_COMPONENT24:U.depthTexture.format===ms&&(Ae=n.DEPTH24_STENCIL8);for(let Te=0;Te<6;Te++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,Ae,U.width,U.height,0,Pe,Ne,null)}}else N(U.depthTexture,0);let ye=he.__webglTexture,Ee=Ze(U),oe=te?n.TEXTURE_CUBE_MAP_POSITIVE_X+K:n.TEXTURE_2D,de=U.depthTexture.format===ms?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(U.depthTexture.format===Ei)Ve(U)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,de,oe,ye,0,Ee):n.framebufferTexture2D(n.FRAMEBUFFER,de,oe,ye,0);else if(U.depthTexture.format===ms)Ve(U)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,de,oe,ye,0,Ee):n.framebufferTexture2D(n.FRAMEBUFFER,de,oe,ye,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ge(H){let U=i.get(H),K=H.isWebGLCubeRenderTarget===!0;if(U.__boundDepthTexture!==H.depthTexture){let te=H.depthTexture;if(U.__depthDisposeCallback&&U.__depthDisposeCallback(),te){let he=()=>{delete U.__boundDepthTexture,delete U.__depthDisposeCallback,te.removeEventListener("dispose",he)};te.addEventListener("dispose",he),U.__depthDisposeCallback=he}U.__boundDepthTexture=te}if(H.depthTexture&&!U.__autoAllocateDepthBuffer)if(K)for(let te=0;te<6;te++)_e(U.__webglFramebuffer[te],H,te);else{let te=H.texture.mipmaps;te&&te.length>0?_e(U.__webglFramebuffer[0],H,0):_e(U.__webglFramebuffer,H,0)}else if(K){U.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(n.FRAMEBUFFER,U.__webglFramebuffer[te]),U.__webglDepthbuffer[te]===void 0)U.__webglDepthbuffer[te]=n.createRenderbuffer(),ue(U.__webglDepthbuffer[te],H,!1);else{let he=H.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ye=U.__webglDepthbuffer[te];n.bindRenderbuffer(n.RENDERBUFFER,ye),n.framebufferRenderbuffer(n.FRAMEBUFFER,he,n.RENDERBUFFER,ye)}}else{let te=H.texture.mipmaps;if(te&&te.length>0?t.bindFramebuffer(n.FRAMEBUFFER,U.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,U.__webglFramebuffer),U.__webglDepthbuffer===void 0)U.__webglDepthbuffer=n.createRenderbuffer(),ue(U.__webglDepthbuffer,H,!1);else{let he=H.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ye=U.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ye),n.framebufferRenderbuffer(n.FRAMEBUFFER,he,n.RENDERBUFFER,ye)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function pe(H,U,K){let te=i.get(H);U!==void 0&&ie(te.__webglFramebuffer,H,H.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),K!==void 0&&ge(H)}function j(H){let U=H.texture,K=i.get(H),te=i.get(U);H.addEventListener("dispose",b);let he=H.textures,ye=H.isWebGLCubeRenderTarget===!0,Ee=he.length>1;if(Ee||(te.__webglTexture===void 0&&(te.__webglTexture=n.createTexture()),te.__version=U.version,a.memory.textures++),ye){K.__webglFramebuffer=[];for(let oe=0;oe<6;oe++)if(U.mipmaps&&U.mipmaps.length>0){K.__webglFramebuffer[oe]=[];for(let de=0;de<U.mipmaps.length;de++)K.__webglFramebuffer[oe][de]=n.createFramebuffer()}else K.__webglFramebuffer[oe]=n.createFramebuffer()}else{if(U.mipmaps&&U.mipmaps.length>0){K.__webglFramebuffer=[];for(let oe=0;oe<U.mipmaps.length;oe++)K.__webglFramebuffer[oe]=n.createFramebuffer()}else K.__webglFramebuffer=n.createFramebuffer();if(Ee)for(let oe=0,de=he.length;oe<de;oe++){let Pe=i.get(he[oe]);Pe.__webglTexture===void 0&&(Pe.__webglTexture=n.createTexture(),a.memory.textures++)}if(H.samples>0&&Ve(H)===!1){K.__webglMultisampledFramebuffer=n.createFramebuffer(),K.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let oe=0;oe<he.length;oe++){let de=he[oe];K.__webglColorRenderbuffer[oe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,K.__webglColorRenderbuffer[oe]);let Pe=r.convert(de.format,de.colorSpace),Ne=r.convert(de.type),Ae=w(de.internalFormat,Pe,Ne,de.normalized,de.colorSpace,H.isXRRenderTarget===!0),Te=Ze(H);n.renderbufferStorageMultisample(n.RENDERBUFFER,Te,Ae,H.width,H.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+oe,n.RENDERBUFFER,K.__webglColorRenderbuffer[oe])}n.bindRenderbuffer(n.RENDERBUFFER,null),H.depthBuffer&&(K.__webglDepthRenderbuffer=n.createRenderbuffer(),ue(K.__webglDepthRenderbuffer,H,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ye){t.bindTexture(n.TEXTURE_CUBE_MAP,te.__webglTexture),q(n.TEXTURE_CUBE_MAP,U);for(let oe=0;oe<6;oe++)if(U.mipmaps&&U.mipmaps.length>0)for(let de=0;de<U.mipmaps.length;de++)ie(K.__webglFramebuffer[oe][de],H,U,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,de);else ie(K.__webglFramebuffer[oe],H,U,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0);h(U)&&M(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ee){for(let oe=0,de=he.length;oe<de;oe++){let Pe=he[oe],Ne=i.get(Pe),Ae=n.TEXTURE_2D;(H.isWebGL3DRenderTarget||H.isWebGLArrayRenderTarget)&&(Ae=H.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Ae,Ne.__webglTexture),q(Ae,Pe),ie(K.__webglFramebuffer,H,Pe,n.COLOR_ATTACHMENT0+oe,Ae,0),h(Pe)&&M(Ae)}t.unbindTexture()}else{let oe=n.TEXTURE_2D;if((H.isWebGL3DRenderTarget||H.isWebGLArrayRenderTarget)&&(oe=H.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(oe,te.__webglTexture),q(oe,U),U.mipmaps&&U.mipmaps.length>0)for(let de=0;de<U.mipmaps.length;de++)ie(K.__webglFramebuffer[de],H,U,n.COLOR_ATTACHMENT0,oe,de);else ie(K.__webglFramebuffer,H,U,n.COLOR_ATTACHMENT0,oe,0);h(U)&&M(oe),t.unbindTexture()}H.depthBuffer&&ge(H)}function fe(H){let U=H.textures;for(let K=0,te=U.length;K<te;K++){let he=U[K];if(h(he)){let ye=A(H),Ee=i.get(he).__webglTexture;t.bindTexture(ye,Ee),M(ye),t.unbindTexture()}}}let ve=[],Se=[];function me(H){if(H.samples>0){if(Ve(H)===!1){let U=H.textures,K=H.width,te=H.height,he=n.COLOR_BUFFER_BIT,ye=H.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ee=i.get(H),oe=U.length>1;if(oe)for(let Pe=0;Pe<U.length;Pe++)t.bindFramebuffer(n.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ee.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer);let de=H.texture.mipmaps;de&&de.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer);for(let Pe=0;Pe<U.length;Pe++){if(H.resolveDepthBuffer&&(H.depthBuffer&&(he|=n.DEPTH_BUFFER_BIT),H.stencilBuffer&&H.resolveStencilBuffer&&(he|=n.STENCIL_BUFFER_BIT)),oe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ee.__webglColorRenderbuffer[Pe]);let Ne=i.get(U[Pe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ne,0)}n.blitFramebuffer(0,0,K,te,0,0,K,te,he,n.NEAREST),c===!0&&(ve.length=0,Se.length=0,ve.push(n.COLOR_ATTACHMENT0+Pe),H.depthBuffer&&H.storeMultisampledDepthBuffer===!1&&(ve.push(ye),Se.push(ye),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Se)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ve))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),oe)for(let Pe=0;Pe<U.length;Pe++){t.bindFramebuffer(n.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pe,n.RENDERBUFFER,Ee.__webglColorRenderbuffer[Pe]);let Ne=i.get(U[Pe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ee.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pe,n.TEXTURE_2D,Ne,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer)}else if(H.depthBuffer&&H.storeMultisampledDepthBuffer===!1&&c){let U=H.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[U])}}}function Ze(H){return Math.min(s.maxSamples,H.samples)}function Ve(H){let U=i.get(H);return H.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&U.__useRenderToTexture!==!1}function Y(H){let U=a.render.frame;f.get(H)!==U&&(f.set(H,U),H.update())}function $e(H,U){let K=H.colorSpace,te=H.format,he=H.type;return H.isCompressedTexture===!0||H.isVideoTexture===!0||K!==ia&&K!==ni&&(St.getTransfer(K)===Ot?(te!==cn||he!==qn)&&nt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):rt("WebGLTextures: Unsupported texture color space:",K)),U}function Be(H){return typeof HTMLImageElement<"u"&&H instanceof HTMLImageElement?(l.width=H.naturalWidth||H.width,l.height=H.naturalHeight||H.height):typeof VideoFrame<"u"&&H instanceof VideoFrame?(l.width=H.displayWidth,l.height=H.displayHeight):(l.width=H.width,l.height=H.height),l}this.allocateTextureUnit=L,this.resetTextureUnits=E,this.getTextureUnits=p,this.setTextureUnits=_,this.setTexture2D=N,this.setTexture2DArray=F,this.setTexture3D=O,this.setTextureCube=k,this.rebindTextures=pe,this.setupRenderTarget=j,this.updateRenderTargetMipmap=fe,this.updateMultisampleRenderTarget=me,this.setupDepthRenderbuffer=ge,this.setupFrameBufferTexture=ie,this.useMultisampledRTT=Ve,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function Hv(n,e){function t(i,s=ni){let r,a=St.getTransfer(s);if(i===qn)return n.UNSIGNED_BYTE;if(i===il)return n.UNSIGNED_SHORT_4_4_4_4;if(i===sl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===oh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===lh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===rh)return n.BYTE;if(i===ah)return n.SHORT;if(i===Lr)return n.UNSIGNED_SHORT;if(i===nl)return n.INT;if(i===Xn)return n.UNSIGNED_INT;if(i===Nn)return n.FLOAT;if(i===Ct)return n.HALF_FLOAT;if(i===ch)return n.ALPHA;if(i===hh)return n.RGB;if(i===cn)return n.RGBA;if(i===Ei)return n.DEPTH_COMPONENT;if(i===ms)return n.DEPTH_STENCIL;if(i===ya)return n.RED;if(i===rl)return n.RED_INTEGER;if(i===Ci)return n.RG;if(i===al)return n.RG_INTEGER;if(i===ol)return n.RGBA_INTEGER;if(i===_a||i===Ma||i===ba||i===wa)if(a===Ot)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===_a)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===_a)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ma)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ba)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===wa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ll||i===cl||i===hl||i===ul)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===ll)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===cl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===hl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ul)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===fl||i===dl||i===pl||i===ml||i===gl||i===Sa||i===xl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===fl||i===dl)return a===Ot?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===pl)return a===Ot?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===ml)return r.COMPRESSED_R11_EAC;if(i===gl)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Sa)return r.COMPRESSED_RG11_EAC;if(i===xl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===vl||i===yl||i===_l||i===Ml||i===bl||i===wl||i===Sl||i===El||i===Tl||i===Al||i===Rl||i===Cl||i===Pl||i===Il)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===vl)return a===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===yl)return a===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===_l)return a===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ml)return a===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===bl)return a===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===wl)return a===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Sl)return a===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===El)return a===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Tl)return a===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Al)return a===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Rl)return a===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Cl)return a===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Pl)return a===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Il)return a===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ll||i===Dl||i===Fl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Ll)return a===Ot?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Dl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Fl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Nl||i===Ul||i===Ea||i===kl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Nl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Ul)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ea)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===kl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Dr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Vv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Gv=`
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

}`,Oh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new pa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Rt({vertexShader:Vv,fragmentShader:Gv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ft(new Yt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Bh=class extends Ti{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,f=null,d=null,u=null,m=null,y=null,P=typeof XRWebGLBinding<"u",v=new Oh,h={},M=t.getContextAttributes(),A=null,w=null,R=[],C=[],I=new Qe,b=null,g=null,T=new gn;T.viewport=new Et;let S=new gn;S.viewport=new Et;let x=[T,S],E=new Jo,p=null,_=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let $=R[z];return $===void 0&&($=new Sr,R[z]=$),$.getTargetRaySpace()},this.getControllerGrip=function(z){let $=R[z];return $===void 0&&($=new Sr,R[z]=$),$.getGripSpace()},this.getHand=function(z){let $=R[z];return $===void 0&&($=new Sr,R[z]=$),$.getHandSpace()};function L(z){let $=C.indexOf(z.inputSource);if($===-1)return;let Q=R[$];Q!==void 0&&(Q.update(z.inputSource,z.frame,l||a),Q.dispatchEvent({type:z.type,data:z.inputSource}))}function D(){s.removeEventListener("select",L),s.removeEventListener("selectstart",L),s.removeEventListener("selectend",L),s.removeEventListener("squeeze",L),s.removeEventListener("squeezestart",L),s.removeEventListener("squeezeend",L),s.removeEventListener("end",D),s.removeEventListener("inputsourceschange",N);for(let z=0;z<R.length;z++){let $=C[z];$!==null&&(C[z]=null,R[z].disconnect($))}p=null,_=null,v.reset();for(let z in h)delete h[z];if(e.setRenderTarget(A),m=null,u=null,d=null,s=null,w=null,X.stop(),i.isPresenting=!1,e.setPixelRatio(b),e.setSize(I.width,I.height,!1),g!==null){let z=g.camera;z.fov=g.fov,z.zoom=g.zoom,z.updateProjectionMatrix(),g=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){r=z,i.isPresenting===!0&&nt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){o=z,i.isPresenting===!0&&nt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(z){l=z},this.getBaseLayer=function(){return u!==null?u:m},this.getBinding=function(){return d===null&&P&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return y},this.getSession=function(){return s},this.setSession=async function(z){if(s=z,s!==null){if(A=e.getRenderTarget(),s.addEventListener("select",L),s.addEventListener("selectstart",L),s.addEventListener("selectend",L),s.addEventListener("squeeze",L),s.addEventListener("squeezestart",L),s.addEventListener("squeezeend",L),s.addEventListener("end",D),s.addEventListener("inputsourceschange",N),M.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(I),P&&"createProjectionLayer"in XRWebGLBinding.prototype){let Q=null,re=null,ie=null;M.depth&&(ie=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Q=M.stencil?ms:Ei,re=M.stencil?Dr:Xn);let ue={colorFormat:t.RGBA8,depthFormat:ie,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(ue),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),w=new Pt(u.textureWidth,u.textureHeight,{format:cn,type:qn,depthTexture:new Ri(u.textureWidth,u.textureHeight,re,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Q={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,Q),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),w=new Pt(m.framebufferWidth,m.framebufferHeight,{format:cn,type:qn,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),X.setContext(s),X.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function N(z){for(let $=0;$<z.removed.length;$++){let Q=z.removed[$],re=C.indexOf(Q);re>=0&&(C[re]=null,R[re].disconnect(Q))}for(let $=0;$<z.added.length;$++){let Q=z.added[$],re=C.indexOf(Q);if(re===-1){for(let ue=0;ue<R.length;ue++)if(ue>=C.length){C.push(Q),re=ue;break}else if(C[ue]===null){C[ue]=Q,re=ue;break}if(re===-1)break}let ie=R[re];ie&&ie.connect(Q)}}let F=new ee,O=new ee;function k(z,$,Q){F.setFromMatrixPosition($.matrixWorld),O.setFromMatrixPosition(Q.matrixWorld);let re=F.distanceTo(O),ie=$.projectionMatrix.elements,ue=Q.projectionMatrix.elements,_e=ie[14]/(ie[10]-1),ge=ie[14]/(ie[10]+1),pe=(ie[9]+1)/ie[5],j=(ie[9]-1)/ie[5],fe=(ie[8]-1)/ie[0],ve=(ue[8]+1)/ue[0],Se=_e*fe,me=_e*ve,Ze=re/(-fe+ve),Ve=Ze*-fe;if($.matrixWorld.decompose(z.position,z.quaternion,z.scale),z.translateX(Ve),z.translateZ(Ze),z.matrixWorld.compose(z.position,z.quaternion,z.scale),z.matrixWorldInverse.copy(z.matrixWorld).invert(),ie[10]===-1)z.projectionMatrix.copy($.projectionMatrix),z.projectionMatrixInverse.copy($.projectionMatrixInverse);else{let Y=_e+Ze,$e=ge+Ze,Be=Se-Ve,H=me+(re-Ve),U=pe*ge/$e*Y,K=j*ge/$e*Y;z.projectionMatrix.makePerspective(Be,H,U,K,Y,$e),z.projectionMatrixInverse.copy(z.projectionMatrix).invert()}}function W(z,$){$===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices($.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(s===null)return;let $=z.near,Q=z.far;v.texture!==null&&(v.depthNear>0&&($=v.depthNear),v.depthFar>0&&(Q=v.depthFar)),E.near=S.near=T.near=$,E.far=S.far=T.far=Q,(p!==E.near||_!==E.far)&&(s.updateRenderState({depthNear:E.near,depthFar:E.far}),p=E.near,_=E.far),E.layers.mask=z.layers.mask|6,T.layers.mask=E.layers.mask&-5,S.layers.mask=E.layers.mask&-3;let re=z.parent,ie=E.cameras;W(E,re);for(let ue=0;ue<ie.length;ue++)W(ie[ue],re);ie.length===2?k(E,T,S):E.projectionMatrix.copy(T.projectionMatrix),g===null&&z.isPerspectiveCamera&&(g={camera:z,fov:z.fov,zoom:z.zoom}),V(z,E,re)};function V(z,$,Q){Q===null?z.matrix.copy($.matrixWorld):(z.matrix.copy(Q.matrixWorld),z.matrix.invert(),z.matrix.multiply($.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy($.projectionMatrix),z.projectionMatrixInverse.copy($.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=br*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(u===null&&m===null))return c},this.setFoveation=function(z){c=z,u!==null&&(u.fixedFoveation=z),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=z)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(E)},this.getCameraTexture=function(z){return h[z]};let G=null;function q(z,$){if(f=$.getViewerPose(l||a),y=$,f!==null){let Q=f.views;m!==null&&(e.setRenderTargetFramebuffer(w,m.framebuffer),e.setRenderTarget(w));let re=!1;Q.length!==E.cameras.length&&(E.cameras.length=0,re=!0);for(let ge=0;ge<Q.length;ge++){let pe=Q[ge],j=null;if(m!==null)j=m.getViewport(pe);else{let ve=d.getViewSubImage(u,pe);j=ve.viewport,ge===0&&(e.setRenderTargetTextures(w,ve.colorTexture,ve.depthStencilTexture),e.setRenderTarget(w))}let fe=x[ge];fe===void 0&&(fe=new gn,fe.layers.enable(ge),fe.viewport=new Et,x[ge]=fe),fe.matrix.fromArray(pe.transform.matrix),fe.matrix.decompose(fe.position,fe.quaternion,fe.scale),fe.projectionMatrix.fromArray(pe.projectionMatrix),fe.projectionMatrixInverse.copy(fe.projectionMatrix).invert(),fe.viewport.set(j.x,j.y,j.width,j.height),ge===0&&(E.matrix.copy(fe.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),re===!0&&E.cameras.push(fe)}let ie=s.enabledFeatures;if(ie&&ie.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&P){d=i.getBinding();let ge=d.getDepthInformation(Q[0]);ge&&ge.isValid&&ge.texture&&v.init(ge,s.renderState)}if(ie&&ie.includes("camera-access")&&P){e.state.unbindTexture(),d=i.getBinding();for(let ge=0;ge<Q.length;ge++){let pe=Q[ge].camera;if(pe){let j=h[pe];j||(j=new pa,h[pe]=j);let fe=d.getCameraImage(pe);j.sourceTexture=fe}}}}for(let Q=0;Q<R.length;Q++){let re=C[Q],ie=R[Q];re!==null&&ie!==void 0&&ie.update(re,$,l||a)}G&&G(z,$),$.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:$}),y=null}let X=new od;X.setAnimationLoop(q),this.setAnimationLoop=function(z){G=z},this.dispose=function(){}}},Wv=new Qt,dd=new lt;dd.set(-1,0,0,0,1,0,0,0,1);function qv(n,e){function t(v,h){v.matrixAutoUpdate===!0&&v.updateMatrix(),h.value.copy(v.matrix)}function i(v,h){h.color.getRGB(v.fogColor.value,gh(n)),h.isFog?(v.fogNear.value=h.near,v.fogFar.value=h.far):h.isFogExp2&&(v.fogDensity.value=h.density)}function s(v,h,M,A,w){h.isNodeMaterial?h.uniformsNeedUpdate=!1:h.isMeshBasicMaterial?r(v,h):h.isMeshLambertMaterial?(r(v,h),h.envMap&&(v.envMapIntensity.value=h.envMapIntensity)):h.isMeshToonMaterial?(r(v,h),d(v,h)):h.isMeshPhongMaterial?(r(v,h),f(v,h),h.envMap&&(v.envMapIntensity.value=h.envMapIntensity)):h.isMeshStandardMaterial?(r(v,h),u(v,h),h.isMeshPhysicalMaterial&&m(v,h,w)):h.isMeshMatcapMaterial?(r(v,h),y(v,h)):h.isMeshDepthMaterial?r(v,h):h.isMeshDistanceMaterial?(r(v,h),P(v,h)):h.isMeshNormalMaterial?r(v,h):h.isLineBasicMaterial?(a(v,h),h.isLineDashedMaterial&&o(v,h)):h.isPointsMaterial?c(v,h,M,A):h.isSpriteMaterial?l(v,h):h.isShadowMaterial?(v.color.value.copy(h.color),v.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function r(v,h){v.opacity.value=h.opacity,h.color&&v.diffuse.value.copy(h.color),h.emissive&&v.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(v.map.value=h.map,t(h.map,v.mapTransform)),h.alphaMap&&(v.alphaMap.value=h.alphaMap,t(h.alphaMap,v.alphaMapTransform)),h.bumpMap&&(v.bumpMap.value=h.bumpMap,t(h.bumpMap,v.bumpMapTransform),v.bumpScale.value=h.bumpScale,h.side===Ln&&(v.bumpScale.value*=-1)),h.normalMap&&(v.normalMap.value=h.normalMap,t(h.normalMap,v.normalMapTransform),v.normalScale.value.copy(h.normalScale),h.side===Ln&&v.normalScale.value.negate()),h.displacementMap&&(v.displacementMap.value=h.displacementMap,t(h.displacementMap,v.displacementMapTransform),v.displacementScale.value=h.displacementScale,v.displacementBias.value=h.displacementBias),h.emissiveMap&&(v.emissiveMap.value=h.emissiveMap,t(h.emissiveMap,v.emissiveMapTransform)),h.specularMap&&(v.specularMap.value=h.specularMap,t(h.specularMap,v.specularMapTransform)),h.alphaTest>0&&(v.alphaTest.value=h.alphaTest);let M=e.get(h),A=M.envMap,w=M.envMapRotation;A&&(v.envMap.value=A,v.envMapRotation.value.setFromMatrix4(Wv.makeRotationFromEuler(w)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&v.envMapRotation.value.premultiply(dd),v.reflectivity.value=h.reflectivity,v.ior.value=h.ior,v.refractionRatio.value=h.refractionRatio),h.lightMap&&(v.lightMap.value=h.lightMap,v.lightMapIntensity.value=h.lightMapIntensity,t(h.lightMap,v.lightMapTransform)),h.aoMap&&(v.aoMap.value=h.aoMap,v.aoMapIntensity.value=h.aoMapIntensity,t(h.aoMap,v.aoMapTransform))}function a(v,h){v.diffuse.value.copy(h.color),v.opacity.value=h.opacity,h.map&&(v.map.value=h.map,t(h.map,v.mapTransform))}function o(v,h){v.dashSize.value=h.dashSize,v.totalSize.value=h.dashSize+h.gapSize,v.scale.value=h.scale}function c(v,h,M,A){v.diffuse.value.copy(h.color),v.opacity.value=h.opacity,v.size.value=h.size*M,v.scale.value=A*.5,h.map&&(v.map.value=h.map,t(h.map,v.uvTransform)),h.alphaMap&&(v.alphaMap.value=h.alphaMap,t(h.alphaMap,v.alphaMapTransform)),h.alphaTest>0&&(v.alphaTest.value=h.alphaTest)}function l(v,h){v.diffuse.value.copy(h.color),v.opacity.value=h.opacity,v.rotation.value=h.rotation,h.map&&(v.map.value=h.map,t(h.map,v.mapTransform)),h.alphaMap&&(v.alphaMap.value=h.alphaMap,t(h.alphaMap,v.alphaMapTransform)),h.alphaTest>0&&(v.alphaTest.value=h.alphaTest)}function f(v,h){v.specular.value.copy(h.specular),v.shininess.value=Math.max(h.shininess,1e-4)}function d(v,h){h.gradientMap&&(v.gradientMap.value=h.gradientMap)}function u(v,h){v.metalness.value=h.metalness,h.metalnessMap&&(v.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,v.metalnessMapTransform)),v.roughness.value=h.roughness,h.roughnessMap&&(v.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,v.roughnessMapTransform)),h.envMap&&(v.envMapIntensity.value=h.envMapIntensity)}function m(v,h,M){v.ior.value=h.ior,h.sheen>0&&(v.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),v.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(v.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,v.sheenColorMapTransform)),h.sheenRoughnessMap&&(v.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,v.sheenRoughnessMapTransform))),h.clearcoat>0&&(v.clearcoat.value=h.clearcoat,v.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(v.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,v.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(v.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Ln&&v.clearcoatNormalScale.value.negate())),h.dispersion>0&&(v.dispersion.value=h.dispersion),h.retroreflectivity>0&&(v.retroreflectivity.value=h.retroreflectivity),h.iridescence>0&&(v.iridescence.value=h.iridescence,v.iridescenceIOR.value=h.iridescenceIOR,v.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],v.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(v.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,v.iridescenceMapTransform)),h.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),h.transmission>0&&(v.transmission.value=h.transmission,v.transmissionSamplerMap.value=M.texture,v.transmissionSamplerSize.value.set(M.width,M.height),h.transmissionMap&&(v.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,v.transmissionMapTransform)),v.thickness.value=h.thickness,h.thicknessMap&&(v.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=h.attenuationDistance,v.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(v.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(v.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=h.specularIntensity,v.specularColor.value.copy(h.specularColor),h.specularColorMap&&(v.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,v.specularColorMapTransform)),h.specularIntensityMap&&(v.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,v.specularIntensityMapTransform))}function y(v,h){h.matcap&&(v.matcap.value=h.matcap)}function P(v,h){let M=e.get(h).light;v.referencePosition.value.setFromMatrixPosition(M.matrixWorld),v.nearDistance.value=M.shadow.camera.near,v.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Xv(n,e,t,i){let s={},r={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(w,R){let C=R.program;i.uniformBlockBinding(w,C)}function l(w,R){let C=s[w.id];C===void 0&&(v(w),C=f(w),s[w.id]=C,w.addEventListener("dispose",M));let I=R.program;i.updateUBOMapping(w,I);let b=e.render.frame;r[w.id]!==b&&(u(w),r[w.id]=b)}function f(w){let R=d();w.__bindingPointIndex=R;let C=n.createBuffer(),I=w.__size,b=w.usage;return n.bindBuffer(n.UNIFORM_BUFFER,C),n.bufferData(n.UNIFORM_BUFFER,I,b),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,R,C),C}function d(){for(let w=0;w<o;w++)if(a.indexOf(w)===-1)return a.push(w),w;return rt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(w){let R=s[w.id],C=w.uniforms,I=w.__cache;n.bindBuffer(n.UNIFORM_BUFFER,R);for(let b=0,g=C.length;b<g;b++){let T=C[b];if(Array.isArray(T))for(let S=0,x=T.length;S<x;S++)m(T[S],b,S,I);else m(T,b,0,I)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function m(w,R,C,I){if(P(w,R,C,I)===!0){let b=w.__offset,g=w.value;if(Array.isArray(g)){let T=0;for(let S=0;S<g.length;S++){let x=g[S],E=h(x);y(x,w.__data,T),typeof x!="number"&&typeof x!="boolean"&&!x.isMatrix3&&!ArrayBuffer.isView(x)&&(T+=E.storage/Float32Array.BYTES_PER_ELEMENT)}}else y(g,w.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,b,w.__data)}}function y(w,R,C){typeof w=="number"||typeof w=="boolean"?R[0]=w:w.isMatrix3?(R[0]=w.elements[0],R[1]=w.elements[1],R[2]=w.elements[2],R[3]=0,R[4]=w.elements[3],R[5]=w.elements[4],R[6]=w.elements[5],R[7]=0,R[8]=w.elements[6],R[9]=w.elements[7],R[10]=w.elements[8],R[11]=0):ArrayBuffer.isView(w)?R.set(new w.constructor(w.buffer,w.byteOffset,R.length)):w.toArray(R,C)}function P(w,R,C,I){let b=w.value,g=R+"_"+C;if(I[g]===void 0)return typeof b=="number"||typeof b=="boolean"?I[g]=b:ArrayBuffer.isView(b)?I[g]=b.slice():I[g]=b.clone(),!0;{let T=I[g];if(typeof b=="number"||typeof b=="boolean"){if(T!==b)return I[g]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(T.equals(b)===!1)return T.copy(b),!0}}return!1}function v(w){let R=w.uniforms,C=0,I=16;for(let g=0,T=R.length;g<T;g++){let S=Array.isArray(R[g])?R[g]:[R[g]];for(let x=0,E=S.length;x<E;x++){let p=S[x],_=Array.isArray(p.value)?p.value:[p.value];for(let L=0,D=_.length;L<D;L++){let N=_[L],F=h(N),O=C%I,k=O%F.boundary,W=O+k;C+=k,W!==0&&I-W<F.storage&&(C+=I-W),p.__data=new Float32Array(F.storage/Float32Array.BYTES_PER_ELEMENT),p.__offset=C,C+=F.storage}}}let b=C%I;return b>0&&(C+=I-b),w.__size=C,w.__cache={},this}function h(w){let R={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(R.boundary=4,R.storage=4):w.isVector2?(R.boundary=8,R.storage=8):w.isVector3||w.isColor?(R.boundary=16,R.storage=12):w.isVector4?(R.boundary=16,R.storage=16):w.isMatrix3?(R.boundary=48,R.storage=48):w.isMatrix4?(R.boundary=64,R.storage=64):w.isTexture?nt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(w)?(R.boundary=16,R.storage=w.byteLength):nt("WebGLRenderer: Unsupported uniform value type.",w),R}function M(w){let R=w.target;R.removeEventListener("dispose",M);let C=a.indexOf(R.__bindingPointIndex);a.splice(C,1),n.deleteBuffer(s[R.id]),delete s[R.id],delete r[R.id]}function A(){for(let w in s)n.deleteBuffer(s[w]);a=[],s={},r={}}return{bind:c,update:l,dispose:A}}var $v=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Pi=null;function Yv(){return Pi===null&&(Pi=new ei($v,16,16,Ci,Ct),Pi.name="DFG_LUT",Pi.minFilter=gt,Pi.magFilter=gt,Pi.wrapS=Si,Pi.wrapT=Si,Pi.generateMipmaps=!1,Pi.needsUpdate=!0),Pi}var gs=class{constructor(e={}){let{canvas:t=Lf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:m=qn}=e;this.isWebGLRenderer=!0;let y;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");y=i.getContextAttributes().alpha}else y=a;let P=m,v=new Set([ol,al,rl]),h=new Set([qn,Xn,Lr,Dr,il,sl]),M=new Uint32Array(4),A=new Int32Array(4),w=new ee,R=null,C=null,I=[],b=[],g=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Wn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,S=!1,x=null,E=null,p=null,_=null;this._outputColorSpace=Hn;let L=0,D=0,N=null,F=-1,O=null,k=new Et,W=new Et,V=null,G=new xt(0),q=0,X=t.width,z=t.height,$=1,Q=null,re=null,ie=new Et(0,0,X,z),ue=new Et(0,0,X,z),_e=!1,ge=new fa,pe=!1,j=!1,fe=new Qt,ve=new ee,Se=new Et,me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ze=!1;function Ve(){return N===null?$:1}let Y=i;function $e(B,J){return t.getContext(B,J)}let Be,H,U,K,te,he,ye,Ee,oe,de,Pe,Ne,Ae,Te,ke,ze,Je,Z,Re,ce,Me,we,xe;try{let B={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:f,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"186"}`),t.addEventListener("webglcontextlost",Tt,!1),t.addEventListener("webglcontextrestored",bt,!1),t.addEventListener("webglcontextcreationerror",_n,!1),Y===null){let J="webgl2";if(Y=$e(J,B),Y===null)throw $e(J)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ge()}catch(B){throw t.removeEventListener("webglcontextlost",Tt,!1),t.removeEventListener("webglcontextrestored",bt,!1),t.removeEventListener("webglcontextcreationerror",_n,!1),rt("WebGLRenderer: "+B.message),B}function Ge(){Be=new tx(Y),Be.init(),Me=new Hv(Y,Be),H=new q1(Y,Be,e,Me),U=new Bv(Y,Be),H.reversedDepthBuffer&&u&&U.buffers.depth.setReversed(!0),E=Y.createFramebuffer(),p=Y.createFramebuffer(),_=Y.createFramebuffer(),K=new sx(Y),te=new Ev,he=new zv(Y,Be,U,te,H,Me,K),ye=new ex(T),Ee=new am(Y),we=new G1(Y,Ee),oe=new nx(Y,Ee,K,we),de=new ax(Y,oe,Ee,we,K),Z=new rx(Y,H,he),ke=new X1(te),Pe=new Sv(T,ye,Be,H,we,ke),Ne=new qv(T,te),Ae=new Av,Te=new Dv(Be),Je=new V1(T,ye,U,de,y,c),ze=new Ov(T,de,H),xe=new Xv(Y,K,H,U),Re=new W1(Y,Be,K),ce=new ix(Y,Be,K),K.programs=Pe.programs,T.capabilities=H,T.extensions=Be,T.properties=te,T.renderLists=Ae,T.shadowMap=ze,T.state=U,T.info=K}P!==qn&&(g=new lx(P,t.width,t.height,o,s,r));let He=new Bh(T,Y);this.xr=He,this.getContext=function(){return Y},this.getContextAttributes=function(){return Y.getContextAttributes()},this.forceContextLoss=function(){let B=Be.get("WEBGL_lose_context");B&&B.loseContext()},this.forceContextRestore=function(){let B=Be.get("WEBGL_lose_context");B&&B.restoreContext()},this.getPixelRatio=function(){return $},this.setPixelRatio=function(B){B!==void 0&&($=B,this.setSize(X,z,!1))},this.getSize=function(B){return B.set(X,z)},this.setSize=function(B,J,ae=!0){if(He.isPresenting){nt("WebGLRenderer: Can't change size while VR device is presenting.");return}X=B,z=J,t.width=Math.floor(B*$),t.height=Math.floor(J*$),ae===!0&&(t.style.width=B+"px",t.style.height=J+"px"),g!==null&&g.setSize(t.width,t.height),this.setViewport(0,0,B,J)},this.getDrawingBufferSize=function(B){return B.set(X*$,z*$).floor()},this.setDrawingBufferSize=function(B,J,ae){X=B,z=J,$=ae,t.width=Math.floor(B*ae),t.height=Math.floor(J*ae),this.setViewport(0,0,B,J)},this.setEffects=function(B){if(P===qn){rt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(B){for(let J=0;J<B.length;J++)if(B[J].isOutputPass===!0){nt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}g.setEffects(B||[])},this.getCurrentViewport=function(B){return B.copy(k)},this.getViewport=function(B){return B.copy(ie)},this.setViewport=function(B,J,ae,se){B.isVector4?ie.set(B.x,B.y,B.z,B.w):ie.set(B,J,ae,se),U.viewport(k.copy(ie).multiplyScalar($).round())},this.getScissor=function(B){return B.copy(ue)},this.setScissor=function(B,J,ae,se){B.isVector4?ue.set(B.x,B.y,B.z,B.w):ue.set(B,J,ae,se),U.scissor(W.copy(ue).multiplyScalar($).round())},this.getScissorTest=function(){return _e},this.setScissorTest=function(B){U.setScissorTest(_e=B)},this.setOpaqueSort=function(B){Q=B},this.setTransparentSort=function(B){re=B},this.getClearColor=function(B){return B.copy(Je.getClearColor())},this.setClearColor=function(){Je.setClearColor(...arguments)},this.getClearAlpha=function(){return Je.getClearAlpha()},this.setClearAlpha=function(){Je.setClearAlpha(...arguments)},this.clear=function(B=!0,J=!0,ae=!0){let se=0;if(B){let ne=!1;if(N!==null){let Le=N.texture.format;ne=v.has(Le)}if(ne){let Le=N.texture.type,Oe=h.has(Le),De=Je.getClearColor(),We=Je.getClearAlpha(),Ye=De.r,ht=De.g,pt=De.b;Oe?(M[0]=Ye,M[1]=ht,M[2]=pt,M[3]=We,Y.clearBufferuiv(Y.COLOR,0,M)):(A[0]=Ye,A[1]=ht,A[2]=pt,A[3]=We,Y.clearBufferiv(Y.COLOR,0,A))}else se|=Y.COLOR_BUFFER_BIT}J&&(se|=Y.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ae&&(se|=Y.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),se!==0&&Y.clear(se)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(B){B.setRenderer(this),x=B},this.dispose=function(){t.removeEventListener("webglcontextlost",Tt,!1),t.removeEventListener("webglcontextrestored",bt,!1),t.removeEventListener("webglcontextcreationerror",_n,!1),Je.dispose(),Ae.dispose(),Te.dispose(),te.dispose(),ye.dispose(),de.dispose(),we.dispose(),xe.dispose(),Pe.dispose(),He.dispose(),He.removeEventListener("sessionstart",et),He.removeEventListener("sessionend",ot),Ce.stop()};function Tt(B){B.preventDefault(),dh("WebGLRenderer: Context Lost."),S=!0}function bt(){dh("WebGLRenderer: Context Restored."),S=!1;let B=K.autoReset,J=ze.enabled,ae=ze.autoUpdate,se=ze.needsUpdate,ne=ze.type;Ge(),K.autoReset=B,ze.enabled=J,ze.autoUpdate=ae,ze.needsUpdate=se,ze.type=ne}function _n(B){rt("WebGLRenderer: A WebGL context could not be created. Reason: ",B.statusMessage)}function Mn(B){let J=B.target;J.removeEventListener("dispose",Mn),Ds(J)}function Ds(B){Fs(B),te.remove(B)}function Fs(B){let J=te.get(B).programs;J!==void 0&&(J.forEach(function(ae){Pe.releaseProgram(ae)}),B.isShaderMaterial&&Pe.releaseShaderCache(B))}this.renderBufferDirect=function(B,J,ae,se,ne,Le){J===null&&(J=me);let Oe=ne.isMesh&&ne.matrixWorld.determinantAffine()<0,De=qt(B,J,ae,se,ne);U.setMaterial(se,Oe);let We=ae.index,Ye=1;if(se.wireframe===!0){if(We=oe.getWireframeAttribute(ae),We===void 0)return;Ye=2}let ht=ae.drawRange,pt=ae.attributes.position,qe=ht.start*Ye,wt=(ht.start+ht.count)*Ye;Le!==null&&(qe=Math.max(qe,Le.start*Ye),wt=Math.min(wt,(Le.start+Le.count)*Ye)),We!==null?(qe=Math.max(qe,0),wt=Math.min(wt,We.count)):pt!=null&&(qe=Math.max(qe,0),wt=Math.min(wt,pt.count));let tn=wt-qe;if(tn<0||tn===1/0)return;we.setup(ne,se,De,ae,We);let Ht,vt=Re;if(We!==null&&(Ht=Ee.get(We),vt=ce,vt.setIndex(Ht)),ne.isMesh)se.wireframe===!0?(U.setLineWidth(se.wireframeLinewidth*Ve()),vt.setMode(Y.LINES)):vt.setMode(Y.TRIANGLES);else if(ne.isLine){let sn=se.linewidth;sn===void 0&&(sn=1),U.setLineWidth(sn*Ve()),ne.isLineSegments?vt.setMode(Y.LINES):ne.isLineLoop?vt.setMode(Y.LINE_LOOP):vt.setMode(Y.LINE_STRIP)}else ne.isPoints?vt.setMode(Y.POINTS):ne.isSprite&&vt.setMode(Y.TRIANGLES);if(ne.isBatchedMesh)if(Be.get("WEBGL_multi_draw"))vt.renderMultiDraw(ne._multiDrawStarts,ne._multiDrawCounts,ne._multiDrawCount);else{let sn=ne._multiDrawStarts,Ue=ne._multiDrawCounts,jt=ne._multiDrawCount,yt=We?Ee.get(We).bytesPerElement:1,Dn=te.get(se).currentProgram.getUniforms();for(let Fn=0;Fn<jt;Fn++)Dn.setValue(Y,"_gl_DrawID",Fn),vt.render(sn[Fn]/yt,Ue[Fn])}else if(ne.isInstancedMesh)vt.renderInstances(qe,tn,ne.count);else if(ae.isInstancedBufferGeometry){let sn=ae._maxInstanceCount!==void 0?ae._maxInstanceCount:1/0,Ue=Math.min(ae.instanceCount,sn);vt.renderInstances(qe,tn,Ue)}else vt.render(qe,tn)};function es(B,J,ae,se){x!==null&&B.isNodeMaterial&&x.setObject(se,B),pe===!0&&ke.setState(B,ae,!1),B.transparent===!0&&B.side===pn&&B.forceSinglePass===!1?(B.side=Ln,B.needsUpdate=!0,mt(B,J,se),B.side=fs,B.needsUpdate=!0,mt(B,J,se),B.side=pn):mt(B,J,se)}this.compile=function(B,J,ae=null){ae===null&&(ae=B),x!==null&&x.renderStart(B,J,ae),C=Te.get(ae),C.init(J),b.push(C),ae.traverseVisible(function(ne){ne.isLight&&ne.layers.test(J.layers)&&(C.pushLight(ne),ne.castShadow&&C.pushShadow(ne))}),B!==ae&&B.traverseVisible(function(ne){ne.isLight&&ne.layers.test(J.layers)&&(C.pushLight(ne),ne.castShadow&&C.pushShadow(ne))}),C.setupLights(),x!==null&&x.updateLights(C.state.lightsArray),j=this.localClippingEnabled,pe=ke.init(this.clippingPlanes,j),pe===!0&&ke.setGlobalState(this.clippingPlanes,J),x!==null&&ze.render(C.state.shadowsArray,ae,J);let se=new Set;return B.traverse(function(ne){if(!(ne.isMesh||ne.isPoints||ne.isLine||ne.isSprite))return;let Le=ne.material;if(Le)if(Array.isArray(Le))for(let Oe=0;Oe<Le.length;Oe++){let De=Le[Oe];es(De,ae,J,ne),se.add(De)}else es(Le,ae,J,ne),se.add(Le)}),C=b.pop(),x!==null&&x.renderEnd(),se},this.compileAsync=function(B,J,ae=null){let se=this.compile(B,J,ae);return new Promise(ne=>{function Le(){if(se.forEach(function(Oe){let We=te.get(Oe).currentProgram;(We===void 0||We.isReady())&&se.delete(Oe)}),se.size===0){ne(B);return}setTimeout(Le,10)}Be.get("KHR_parallel_shader_compile")!==null?Le():setTimeout(Le,10)})};let be=null;function Xe(B){be&&be(B)}function et(){Ce.stop()}function ot(){Ce.start()}let Ce=new od;Ce.setAnimationLoop(Xe),typeof self<"u"&&Ce.setContext(self),this.setAnimationLoop=function(B){be=B,He.setAnimationLoop(B),B===null?Ce.stop():Ce.start()},He.addEventListener("sessionstart",et),He.addEventListener("sessionend",ot),this.render=function(B,J){if(J!==void 0&&J.isCamera!==!0){rt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;x!==null&&x.renderStart(B,J);let ae=He.enabled===!0&&He.isPresenting===!0,se=g!==null&&(N===null||ae)&&g.begin(T,N);if(B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),J.parent===null&&J.matrixWorldAutoUpdate===!0&&J.updateMatrixWorld(),He.enabled===!0&&He.isPresenting===!0&&(g===null||g.isCompositing()===!1)&&(He.cameraAutoUpdate===!0&&He.updateCamera(J),J=He.getCamera()),B.isScene===!0&&B.onBeforeRender(T,B,J,N),C=Te.get(B,b.length),C.init(J),C.state.textureUnits=he.getTextureUnits(),b.push(C),fe.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),ge.setFromProjectionMatrix(fe,gi,J.reversedDepth),j=this.localClippingEnabled,pe=ke.init(this.clippingPlanes,j),R=Ae.get(B,I.length),R.init(),I.push(R),He.enabled===!0&&He.isPresenting===!0){let Oe=T.xr.getDepthSensingMesh();Oe!==null&&Ie(Oe,J,-1/0,T.sortObjects)}Ie(B,J,0,T.sortObjects),R.finish(),x!==null&&x.updateLights(C.state.lightsArray),T.sortObjects===!0&&R.sort(Q,re),Ze=He.enabled===!1||He.isPresenting===!1||He.hasDepthSensing()===!1,Ze&&Je.addToRenderList(R,B),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),pe===!0&&ke.beginShadows();let ne=C.state.shadowsArray;if(ze.render(ne,B,J),pe===!0&&ke.endShadows(),(se&&g.hasRenderPass())===!1){let Oe=R.opaque,De=R.transmissive;if(C.setupLights(),J.isArrayCamera){let We=J.cameras;if(De.length>0)for(let Ye=0,ht=We.length;Ye<ht;Ye++){let pt=We[Ye];tt(Oe,De,B,pt)}Ze&&Je.render(B);for(let Ye=0,ht=We.length;Ye<ht;Ye++){let pt=We[Ye];Ke(R,B,pt,pt.viewport)}}else De.length>0&&tt(Oe,De,B,J),Ze&&Je.render(B),Ke(R,B,J)}N!==null&&D===0&&(he.updateMultisampleRenderTarget(N),he.updateRenderTargetMipmap(N)),se&&g.end(T),B.isScene===!0&&B.onAfterRender(T,B,J),we.resetDefaultState(),F=-1,O=null,b.pop(),b.length>0?(C=b[b.length-1],he.setTextureUnits(C.state.textureUnits),pe===!0&&ke.setGlobalState(T.clippingPlanes,C.state.camera)):C=null,I.pop(),I.length>0?R=I[I.length-1]:R=null,x!==null&&x.renderEnd()};function Ie(B,J,ae,se){if(B.visible===!1)return;if(B.layers.test(J.layers)){if(B.isGroup)ae=B.renderOrder;else if(B.isLOD)B.autoUpdate===!0&&B.update(J);else if(B.isLightProbeGrid)C.pushLightProbeGrid(B);else if(B.isLight)C.pushLight(B),B.castShadow&&C.pushShadow(B);else if(B.isSprite){if(!B.frustumCulled||B.intersectsFrustum(ge)){se&&Se.setFromMatrixPosition(B.matrixWorld).applyMatrix4(fe);let Oe=de.update(B),De=B.material;De.visible&&R.push(B,Oe,De,ae,Se.z,null,J)}}else if((B.isMesh||B.isLine||B.isPoints)&&(!B.frustumCulled||B.intersectsFrustum(ge))){let Oe=de.update(B),De=B.material;if(se&&(B.boundingSphere!==void 0?(B.boundingSphere===null&&B.computeBoundingSphere(),Se.copy(B.boundingSphere.center)):(Oe.boundingSphere===null&&Oe.computeBoundingSphere(),Se.copy(Oe.boundingSphere.center)),Se.applyMatrix4(B.matrixWorld).applyMatrix4(fe)),Array.isArray(De)){let We=Oe.groups;for(let Ye=0,ht=We.length;Ye<ht;Ye++){let pt=We[Ye],qe=De[pt.materialIndex];qe&&qe.visible&&R.push(B,Oe,qe,ae,Se.z,pt,J)}}else De.visible&&R.push(B,Oe,De,ae,Se.z,null,J)}}let Le=B.children;for(let Oe=0,De=Le.length;Oe<De;Oe++)Ie(Le[Oe],J,ae,se)}function Ke(B,J,ae,se){let{opaque:ne,transmissive:Le,transparent:Oe}=B;C.setupLightsView(ae),pe===!0&&ke.setGlobalState(T.clippingPlanes,ae),se&&U.viewport(k.copy(se)),ne.length>0&&je(ne,J,ae),Le.length>0&&je(Le,J,ae),Oe.length>0&&je(Oe,J,ae),U.buffers.depth.setTest(!0),U.buffers.depth.setMask(!0),U.buffers.color.setMask(!0),U.setPolygonOffset(!1)}function tt(B,J,ae,se){if((ae.isScene===!0?ae.overrideMaterial:null)!==null)return;if(C.state.transmissionRenderTarget[se.id]===void 0){let qe=Be.has("EXT_color_buffer_half_float")||Be.has("EXT_color_buffer_float");C.state.transmissionRenderTarget[se.id]=new Pt(1,1,{generateMipmaps:!0,type:qe?Ct:qn,minFilter:mn,samples:Math.max(4,H.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:St.workingColorSpace})}let Le=C.state.transmissionRenderTarget[se.id],Oe=se.viewport||k;Le.setSize(Oe.z*T.transmissionResolutionScale,Oe.w*T.transmissionResolutionScale);let De=T.getRenderTarget(),We=T.getActiveCubeFace(),Ye=T.getActiveMipmapLevel();T.setRenderTarget(Le),T.getClearColor(G),q=T.getClearAlpha(),q<1&&T.setClearColor(16777215,.5),T.clear(),Ze&&Je.render(ae);let ht=T.toneMapping;T.toneMapping=Wn;let pt=se.viewport;if(se.viewport!==void 0&&(se.viewport=void 0),C.setupLightsView(se),pe===!0&&ke.setGlobalState(T.clippingPlanes,se),je(B,ae,se),he.updateMultisampleRenderTarget(Le),he.updateRenderTargetMipmap(Le),Be.has("WEBGL_multisampled_render_to_texture")===!1){let qe=!1;for(let wt=0,tn=J.length;wt<tn;wt++){let Ht=J[wt],{object:vt,geometry:sn,material:Ue,group:jt}=Ht;if(Ue.side===pn&&vt.layers.test(se.layers)){let yt=Ue.side;Ue.side=Ln,Ue.needsUpdate=!0,at(vt,ae,se,sn,Ue,jt),Ue.side=yt,Ue.needsUpdate=!0,qe=!0}}qe===!0&&(he.updateMultisampleRenderTarget(Le),he.updateRenderTargetMipmap(Le))}T.setRenderTarget(De,We,Ye),T.setClearColor(G,q),pt!==void 0&&(se.viewport=pt),T.toneMapping=ht}function je(B,J,ae){let se=J.isScene===!0?J.overrideMaterial:null;for(let ne=0,Le=B.length;ne<Le;ne++){let Oe=B[ne],{object:De,geometry:We,group:Ye}=Oe,ht=Oe.material;ht.allowOverride===!0&&se!==null&&(ht=se),De.layers.test(ae.layers)&&at(De,J,ae,We,ht,Ye)}}function at(B,J,ae,se,ne,Le){x!==null&&ne.isNodeMaterial&&x.setObject(B,ne),B.onBeforeRender(T,J,ae,se,ne,Le),B.modelViewMatrix.multiplyMatrices(ae.matrixWorldInverse,B.matrixWorld),B.normalMatrix.getNormalMatrix(B.modelViewMatrix),ne.onBeforeRender(T,J,ae,se,B,Le),ne.transparent===!0&&ne.side===pn&&ne.forceSinglePass===!1?(ne.side=Ln,ne.needsUpdate=!0,T.renderBufferDirect(ae,J,se,ne,B,Le),ne.side=fs,ne.needsUpdate=!0,T.renderBufferDirect(ae,J,se,ne,B,Le),ne.side=pn):T.renderBufferDirect(ae,J,se,ne,B,Le),B.onAfterRender(T,J,ae,se,ne,Le)}function mt(B,J,ae){J.isScene!==!0&&(J=me);let se=te.get(B),ne=C.state.lights,Le=C.state.shadowsArray,Oe=ne.state.version,De=Pe.getParameters(B,ne.state,Le,J,ae,C.state.lightProbeGridArray),We=Pe.getProgramCacheKey(De),Ye=se.programs;se.environment=B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial?J.environment:null,se.fog=J.fog;let ht=B.isMeshStandardMaterial||B.isMeshLambertMaterial&&!B.envMap||B.isMeshPhongMaterial&&!B.envMap;se.envMap=ye.get(B.envMap||se.environment,ht),se.envMapRotation=se.environment!==null&&B.envMap===null?J.environmentRotation:B.envMapRotation,Ye===void 0&&(B.addEventListener("dispose",Mn),Ye=new Map,se.programs=Ye);let pt=Ye.get(We);if(pt!==void 0){if(se.currentProgram===pt&&se.lightsStateVersion===Oe)return Ut(B,De),pt}else De.uniforms=Pe.getUniforms(B),x!==null&&B.isNodeMaterial&&x.build(B,ae,De),B.onBeforeCompile(De,T),pt=Pe.acquireProgram(De,We),Ye.set(We,pt),se.uniforms=De.uniforms;let qe=se.uniforms;return(!B.isShaderMaterial&&!B.isRawShaderMaterial||B.clipping===!0)&&(qe.clippingPlanes=ke.uniform),Ut(B,De),se.needsLights=bn(B),se.lightsStateVersion=Oe,se.needsLights&&(qe.ambientLightColor.value=ne.state.ambient,qe.lightProbe.value=ne.state.probe,qe.sunLights.value=ne.state.sun,qe.sunLightShadows.value=ne.state.sunShadow,qe.directionalLights.value=ne.state.directional,qe.directionalLightShadows.value=ne.state.directionalShadow,qe.spotLights.value=ne.state.spot,qe.spotLightShadows.value=ne.state.spotShadow,qe.rectAreaLights.value=ne.state.rectArea,qe.ltc_1.value=ne.state.rectAreaLTC1,qe.ltc_2.value=ne.state.rectAreaLTC2,qe.pointLights.value=ne.state.point,qe.pointLightShadows.value=ne.state.pointShadow,qe.hemisphereLights.value=ne.state.hemi,qe.sunShadowMatrix.value=ne.state.sunShadowMatrix,qe.sunShadowCascade.value=ne.state.sunShadowCascade,qe.directionalShadowMatrix.value=ne.state.directionalShadowMatrix,qe.spotLightMatrix.value=ne.state.spotLightMatrix,qe.spotLightMap.value=ne.state.spotLightMap,qe.pointShadowMatrix.value=ne.state.pointShadowMatrix),se.lightProbeGrid=C.state.lightProbeGridArray.length>0,se.currentProgram=pt,se.uniformsList=null,pt}function ct(B){if(B.uniformsList===null){let J=B.currentProgram.getUniforms();B.uniformsList=kr.seqWithValue(J.seq,B.uniforms)}return B.uniformsList}function Ut(B,J){let ae=te.get(B);ae.outputColorSpace=J.outputColorSpace,ae.batching=J.batching,ae.batchingColor=J.batchingColor,ae.instancing=J.instancing,ae.instancingColor=J.instancingColor,ae.instancingMorph=J.instancingMorph,ae.skinning=J.skinning,ae.morphTargets=J.morphTargets,ae.morphNormals=J.morphNormals,ae.morphColors=J.morphColors,ae.morphTargetsCount=J.morphTargetsCount,ae.numClippingPlanes=J.numClippingPlanes,ae.numIntersection=J.numClipIntersection,ae.vertexAlphas=J.vertexAlphas,ae.vertexTangents=J.vertexTangents,ae.toneMapping=J.toneMapping}function Zt(B,J){if(B.length===0)return null;if(B.length===1)return B[0].texture!==null?B[0]:null;w.setFromMatrixPosition(J.matrixWorld);for(let ae=0,se=B.length;ae<se;ae++){let ne=B[ae];if(ne.texture!==null&&ne.boundingBox.containsPoint(w))return ne}return null}function qt(B,J,ae,se,ne){J.isScene!==!0&&(J=me),he.resetTextureUnits();let Le=J.fog,Oe=se.isMeshStandardMaterial||se.isMeshLambertMaterial||se.isMeshPhongMaterial?J.environment:null,De=N===null?T.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:St.workingColorSpace,We=se.isMeshStandardMaterial||se.isMeshLambertMaterial&&!se.envMap||se.isMeshPhongMaterial&&!se.envMap,Ye=ye.get(se.envMap||Oe,We),ht=se.vertexColors===!0&&!!ae.attributes.color&&ae.attributes.color.itemSize===4,pt=!!ae.attributes.tangent&&(!!se.normalMap||se.anisotropy>0),qe=!!ae.morphAttributes.position,wt=!!ae.morphAttributes.normal,tn=!!ae.morphAttributes.color,Ht=Wn;se.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(Ht=T.toneMapping);let vt=ae.morphAttributes.position||ae.morphAttributes.normal||ae.morphAttributes.color,sn=vt!==void 0?vt.length:0,Ue=te.get(se),jt=C.state.lights;if(pe===!0&&(j===!0||B!==O)){let kt=B===O&&se.id===F;ke.setState(se,B,kt)}let yt=!1;se.version===Ue.__version?(Ue.needsLights&&Ue.lightsStateVersion!==jt.state.version||Ue.outputColorSpace!==De||ne.isBatchedMesh&&Ue.batching===!1||!ne.isBatchedMesh&&Ue.batching===!0||ne.isBatchedMesh&&Ue.batchingColor===!0&&ne._colorsTexture===null||ne.isBatchedMesh&&Ue.batchingColor===!1&&ne._colorsTexture!==null||ne.isInstancedMesh&&Ue.instancing===!1||!ne.isInstancedMesh&&Ue.instancing===!0||ne.isSkinnedMesh&&Ue.skinning===!1||!ne.isSkinnedMesh&&Ue.skinning===!0||ne.isInstancedMesh&&Ue.instancingColor===!0&&ne.instanceColor===null||ne.isInstancedMesh&&Ue.instancingColor===!1&&ne.instanceColor!==null||ne.isInstancedMesh&&Ue.instancingMorph===!0&&ne.morphTexture===null||ne.isInstancedMesh&&Ue.instancingMorph===!1&&ne.morphTexture!==null||Ue.envMap!==Ye||se.fog===!0&&Ue.fog!==Le||Ue.numClippingPlanes!==void 0&&(Ue.numClippingPlanes!==ke.numPlanes||Ue.numIntersection!==ke.numIntersection)||Ue.vertexAlphas!==ht||Ue.vertexTangents!==pt||Ue.morphTargets!==qe||Ue.morphNormals!==wt||Ue.morphColors!==tn||Ue.toneMapping!==Ht||Ue.morphTargetsCount!==sn||!!Ue.lightProbeGrid!=C.state.lightProbeGridArray.length>0)&&(yt=!0):(yt=!0,Ue.__version=se.version);let Dn=Ue.currentProgram;yt===!0&&(Dn=mt(se,J,ne),x&&se.isNodeMaterial&&x.onUpdateProgram(se,Dn,Ue));let Fn=!1,Zn=!1,hi=!1,At=Dn.getUniforms(),Jt=Ue.uniforms;if(U.useProgram(Dn.program)&&(Fn=!0,Zn=!0,hi=!0),se.id!==F&&(F=se.id,Zn=!0),Ue.needsLights){let kt=Zt(C.state.lightProbeGridArray,ne);Ue.lightProbeGrid!==kt&&(Ue.lightProbeGrid=kt,Zn=!0)}if(Fn||O!==B){U.buffers.depth.getReversed()&&B.reversedDepth!==!0&&(B._reversedDepth=!0,B.updateProjectionMatrix()),At.setValue(Y,"projectionMatrix",B.projectionMatrix),At.setValue(Y,"viewMatrix",B.matrixWorldInverse);let Jn=At.map.cameraPosition;Jn!==void 0&&Jn.setValue(Y,ve.setFromMatrixPosition(B.matrixWorld)),H.logarithmicDepthBuffer&&At.setValue(Y,"logDepthBufFC",2/(Math.log(B.far+1)/Math.LN2)),(se.isMeshPhongMaterial||se.isMeshToonMaterial||se.isMeshLambertMaterial||se.isMeshBasicMaterial||se.isMeshStandardMaterial||se.isShaderMaterial)&&At.setValue(Y,"isOrthographic",B.isOrthographicCamera===!0),O!==B&&(O=B,Zn=!0,hi=!0)}if(Ue.needsLights&&(jt.state.sunShadowMap.length>0&&At.setValue(Y,"sunShadowMap",jt.state.sunShadowMap,he),jt.state.directionalShadowMap.length>0&&At.setValue(Y,"directionalShadowMap",jt.state.directionalShadowMap,he),jt.state.spotShadowMap.length>0&&At.setValue(Y,"spotShadowMap",jt.state.spotShadowMap,he),jt.state.pointShadowMap.length>0&&At.setValue(Y,"pointShadowMap",jt.state.pointShadowMap,he)),ne.isSkinnedMesh){At.setOptional(Y,ne,"bindMatrix"),At.setOptional(Y,ne,"bindMatrixInverse");let kt=ne.skeleton;kt&&(kt.boneTexture===null&&kt.computeBoneTexture(),At.setValue(Y,"boneTexture",kt.boneTexture,he))}ne.isBatchedMesh&&(At.setOptional(Y,ne,"batchingTexture"),At.setValue(Y,"batchingTexture",ne._matricesTexture,he),At.setOptional(Y,ne,"batchingIdTexture"),At.setValue(Y,"batchingIdTexture",ne._indirectTexture,he),At.setOptional(Y,ne,"batchingColorTexture"),ne._colorsTexture!==null&&At.setValue(Y,"batchingColorTexture",ne._colorsTexture,he));let ui=ae.morphAttributes;if((ui.position!==void 0||ui.normal!==void 0||ui.color!==void 0)&&Z.update(ne,ae,Dn),(Zn||Ue.receiveShadow!==ne.receiveShadow)&&(Ue.receiveShadow=ne.receiveShadow,At.setValue(Y,"receiveShadow",ne.receiveShadow)),(se.isMeshStandardMaterial||se.isMeshLambertMaterial||se.isMeshPhongMaterial)&&se.envMap===null&&J.environment!==null&&(Jt.envMapIntensity.value=J.environmentIntensity),Jt.dfgLUT!==void 0&&(Jt.dfgLUT.value=Yv()),Zn){if(At.setValue(Y,"toneMappingExposure",T.toneMappingExposure),Ue.needsLights&&Ui(Jt,hi),Le&&se.fog===!0&&Ne.refreshFogUniforms(Jt,Le),Ne.refreshMaterialUniforms(Jt,se,$,z,C.state.transmissionRenderTarget[B.id]),Ue.needsLights&&Ue.lightProbeGrid){let kt=Ue.lightProbeGrid;Jt.probesSH.value=kt.texture,Jt.probesMin.value.copy(kt.boundingBox.min),Jt.probesMax.value.copy(kt.boundingBox.max),Jt.probesResolution.value.copy(kt.resolution)}kr.upload(Y,ct(Ue),Jt,he)}if(se.isShaderMaterial&&se.uniformsNeedUpdate===!0&&(kr.upload(Y,ct(Ue),Jt,he),se.uniformsNeedUpdate=!1),se.isSpriteMaterial&&At.setValue(Y,"center",ne.center),At.setValue(Y,"modelViewMatrix",ne.modelViewMatrix),At.setValue(Y,"normalMatrix",ne.normalMatrix),At.setValue(Y,"modelMatrix",ne.matrixWorld),se.uniformsGroups!==void 0){let kt=se.uniformsGroups;for(let Jn=0,ki=kt.length;Jn<ki;Jn++){let st=kt[Jn];xe.update(st,Dn),xe.bind(st,Dn)}}return Dn}function Ui(B,J){B.ambientLightColor.needsUpdate=J,B.lightProbe.needsUpdate=J,B.sunLights.needsUpdate=J,B.sunLightShadows.needsUpdate=J,B.directionalLights.needsUpdate=J,B.directionalLightShadows.needsUpdate=J,B.pointLights.needsUpdate=J,B.pointLightShadows.needsUpdate=J,B.spotLights.needsUpdate=J,B.spotLightShadows.needsUpdate=J,B.rectAreaLights.needsUpdate=J,B.hemisphereLights.needsUpdate=J}function bn(B){return B.isMeshLambertMaterial||B.isMeshToonMaterial||B.isMeshPhongMaterial||B.isMeshStandardMaterial||B.isShadowMaterial||B.isShaderMaterial&&B.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(B,J,ae){let se=te.get(B);se.__autoAllocateDepthBuffer=B.resolveDepthBuffer===!1,se.__autoAllocateDepthBuffer===!1&&(se.__useRenderToTexture=!1),te.get(B.texture).__webglTexture=J,te.get(B.depthTexture).__webglTexture=se.__autoAllocateDepthBuffer?void 0:ae,se.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(B,J){let ae=te.get(B);ae.__webglFramebuffer=J,ae.__useDefaultFramebuffer=J===void 0},this.setRenderTarget=function(B,J=0,ae=0){N=B,L=J,D=ae;let se=null,ne=!1,Le=!1;if(B){let De=te.get(B);if(De.__useDefaultFramebuffer!==void 0){U.bindFramebuffer(Y.FRAMEBUFFER,De.__webglFramebuffer),k.copy(B.viewport),W.copy(B.scissor),V=B.scissorTest,U.viewport(k),U.scissor(W),U.setScissorTest(V),F=-1;return}else if(De.__webglFramebuffer===void 0)he.setupRenderTarget(B);else if(De.__hasExternalTextures)he.rebindTextures(B,te.get(B.texture).__webglTexture,te.get(B.depthTexture).__webglTexture);else if(B.depthBuffer){let ht=B.depthTexture;if(De.__boundDepthTexture!==ht){if(ht!==null&&te.has(ht)&&(B.width!==ht.image.width||B.height!==ht.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");he.setupDepthRenderbuffer(B)}}let We=B.texture;(We.isData3DTexture||We.isDataArrayTexture||We.isCompressedArrayTexture)&&(Le=!0);let Ye=te.get(B).__webglFramebuffer;B.isWebGLCubeRenderTarget?(Array.isArray(Ye[J])?se=Ye[J][ae]:se=Ye[J],ne=!0):B.samples>0&&he.useMultisampledRTT(B)===!1?se=te.get(B).__webglMultisampledFramebuffer:Array.isArray(Ye)?se=Ye[ae]:se=Ye,k.copy(B.viewport),W.copy(B.scissor),V=B.scissorTest}else k.copy(ie).multiplyScalar($).floor(),W.copy(ue).multiplyScalar($).floor(),V=_e;if(ae!==0&&(se=E),U.bindFramebuffer(Y.FRAMEBUFFER,se)&&U.drawBuffers(B,se),U.viewport(k),U.scissor(W),U.setScissorTest(V),ne){let De=te.get(B.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_CUBE_MAP_POSITIVE_X+J,De.__webglTexture,ae)}else if(Le){let De=J;for(let We=0;We<B.textures.length;We++){let Ye=te.get(B.textures[We]);Y.framebufferTextureLayer(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0+We,Ye.__webglTexture,ae,De)}}else if(B!==null&&ae!==0){let De=te.get(B.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,De.__webglTexture,ae)}F=-1};function Cn(B){let J=te.get(B);return(J.__readFormat!==B.format||J.__readType!==B.type)&&(J.__readFormat=B.format,J.__readType=B.type,J.__formatReadable=H.textureFormatReadable(B.format),J.__typeReadable=H.textureTypeReadable(B.type)),J}this.readRenderTargetPixels=function(B,J,ae,se,ne,Le,Oe,De=0){if(!(B&&B.isWebGLRenderTarget)){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let We=te.get(B).__webglFramebuffer;if(B.isWebGLCubeRenderTarget&&Oe!==void 0&&(We=We[Oe]),We){U.bindFramebuffer(Y.FRAMEBUFFER,We);try{let Ye=B.textures[De],ht=Ye.format,pt=Ye.type;B.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+De);let qe=Cn(Ye);if(qe.__formatReadable===!1){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(qe.__typeReadable===!1){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}J>=0&&J<=B.width-se&&ae>=0&&ae<=B.height-ne&&Y.readPixels(J,ae,se,ne,Me.convert(ht),Me.convert(pt),Le)}finally{let Ye=N!==null?te.get(N).__webglFramebuffer:null;U.bindFramebuffer(Y.FRAMEBUFFER,Ye)}}},this.readRenderTargetPixelsAsync=async function(B,J,ae,se,ne,Le,Oe,De=0){if(!(B&&B.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let We=te.get(B).__webglFramebuffer;if(B.isWebGLCubeRenderTarget&&Oe!==void 0&&(We=We[Oe]),We)if(J>=0&&J<=B.width-se&&ae>=0&&ae<=B.height-ne){U.bindFramebuffer(Y.FRAMEBUFFER,We);let Ye=B.textures[De],ht=Ye.format,pt=Ye.type;B.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+De);let qe=Cn(Ye);if(qe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(qe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let wt=Y.createBuffer();Y.bindBuffer(Y.PIXEL_PACK_BUFFER,wt),Y.bufferData(Y.PIXEL_PACK_BUFFER,Le.byteLength,Y.STREAM_READ),Y.readPixels(J,ae,se,ne,Me.convert(ht),Me.convert(pt),0),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,null);let tn=N!==null?te.get(N).__webglFramebuffer:null;U.bindFramebuffer(Y.FRAMEBUFFER,tn);let Ht=Y.fenceSync(Y.SYNC_GPU_COMMANDS_COMPLETE,0);return Y.flush(),await Ff(Y,Ht,4),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,wt),Y.getBufferSubData(Y.PIXEL_PACK_BUFFER,0,Le),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,null),Y.deleteBuffer(wt),Y.deleteSync(Ht),Le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(B,J=null,ae=0){let se=Math.pow(2,-ae),ne=Math.floor(B.image.width*se),Le=Math.floor(B.image.height*se),Oe=J!==null?J.x:0,De=J!==null?J.y:0;he.setTexture2D(B,0),Y.copyTexSubImage2D(Y.TEXTURE_2D,ae,0,0,Oe,De,ne,Le),U.unbindTexture()},this.copyTextureToTexture=function(B,J,ae=null,se=null,ne=0,Le=0){let Oe,De,We,Ye,ht,pt,qe,wt,tn,Ht=B.isCompressedTexture?B.mipmaps[Le]:B.image;if(ae!==null)Oe=ae.max.x-ae.min.x,De=ae.max.y-ae.min.y,We=ae.isBox3?ae.max.z-ae.min.z:1,Ye=ae.min.x,ht=ae.min.y,pt=ae.isBox3?ae.min.z:0;else{let Jt=Math.pow(2,-ne);Oe=Math.floor(Ht.width*Jt),De=Math.floor(Ht.height*Jt),B.isDataArrayTexture?We=Ht.depth:B.isData3DTexture?We=Math.floor(Ht.depth*Jt):We=1,Ye=0,ht=0,pt=0}se!==null?(qe=se.x,wt=se.y,tn=se.z):(qe=0,wt=0,tn=0);let vt=Me.convert(J.format),sn=Me.convert(J.type),Ue;J.isData3DTexture?(he.setTexture3D(J,0),Ue=Y.TEXTURE_3D):J.isDataArrayTexture||J.isCompressedArrayTexture?(he.setTexture2DArray(J,0),Ue=Y.TEXTURE_2D_ARRAY):(he.setTexture2D(J,0),Ue=Y.TEXTURE_2D),U.activeTexture(Y.TEXTURE0),U.pixelStorei(Y.UNPACK_FLIP_Y_WEBGL,J.flipY),U.pixelStorei(Y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),U.pixelStorei(Y.UNPACK_ALIGNMENT,J.unpackAlignment);let jt=U.getParameter(Y.UNPACK_ROW_LENGTH),yt=U.getParameter(Y.UNPACK_IMAGE_HEIGHT),Dn=U.getParameter(Y.UNPACK_SKIP_PIXELS),Fn=U.getParameter(Y.UNPACK_SKIP_ROWS),Zn=U.getParameter(Y.UNPACK_SKIP_IMAGES);U.pixelStorei(Y.UNPACK_ROW_LENGTH,Ht.width),U.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,Ht.height),U.pixelStorei(Y.UNPACK_SKIP_PIXELS,Ye),U.pixelStorei(Y.UNPACK_SKIP_ROWS,ht),U.pixelStorei(Y.UNPACK_SKIP_IMAGES,pt);let hi=B.isDataArrayTexture||B.isData3DTexture,At=J.isDataArrayTexture||J.isData3DTexture;if(B.isDepthTexture){let Jt=te.get(B),ui=te.get(J),kt=te.get(Jt.__renderTarget),Jn=te.get(ui.__renderTarget);U.bindFramebuffer(Y.READ_FRAMEBUFFER,kt.__webglFramebuffer),U.bindFramebuffer(Y.DRAW_FRAMEBUFFER,Jn.__webglFramebuffer);for(let ki=0;ki<We;ki++)hi&&(Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,te.get(B).__webglTexture,ne,pt+ki),Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,te.get(J).__webglTexture,Le,tn+ki)),Y.blitFramebuffer(Ye,ht,Oe,De,qe,wt,Oe,De,Y.DEPTH_BUFFER_BIT,Y.NEAREST);U.bindFramebuffer(Y.READ_FRAMEBUFFER,null),U.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else if(ne!==0||B.isRenderTargetTexture||te.has(B)){let Jt=te.get(B),ui=te.get(J);U.bindFramebuffer(Y.READ_FRAMEBUFFER,p),U.bindFramebuffer(Y.DRAW_FRAMEBUFFER,_);for(let kt=0;kt<We;kt++)hi?Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Jt.__webglTexture,ne,pt+kt):Y.framebufferTexture2D(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,Jt.__webglTexture,ne),At?Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,ui.__webglTexture,Le,tn+kt):Y.framebufferTexture2D(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,ui.__webglTexture,Le),ne!==0?Y.blitFramebuffer(Ye,ht,Oe,De,qe,wt,Oe,De,Y.COLOR_BUFFER_BIT,Y.NEAREST):At?Y.copyTexSubImage3D(Ue,Le,qe,wt,tn+kt,Ye,ht,Oe,De):Y.copyTexSubImage2D(Ue,Le,qe,wt,Ye,ht,Oe,De);U.bindFramebuffer(Y.READ_FRAMEBUFFER,null),U.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else At?B.isDataTexture||B.isData3DTexture?Y.texSubImage3D(Ue,Le,qe,wt,tn,Oe,De,We,vt,sn,Ht.data):J.isCompressedArrayTexture?Y.compressedTexSubImage3D(Ue,Le,qe,wt,tn,Oe,De,We,vt,Ht.data):Y.texSubImage3D(Ue,Le,qe,wt,tn,Oe,De,We,vt,sn,Ht):B.isDataTexture?Y.texSubImage2D(Y.TEXTURE_2D,Le,qe,wt,Oe,De,vt,sn,Ht.data):B.isCompressedTexture?Y.compressedTexSubImage2D(Y.TEXTURE_2D,Le,qe,wt,Ht.width,Ht.height,vt,Ht.data):Y.texSubImage2D(Y.TEXTURE_2D,Le,qe,wt,Oe,De,vt,sn,Ht);U.pixelStorei(Y.UNPACK_ROW_LENGTH,jt),U.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,yt),U.pixelStorei(Y.UNPACK_SKIP_PIXELS,Dn),U.pixelStorei(Y.UNPACK_SKIP_ROWS,Fn),U.pixelStorei(Y.UNPACK_SKIP_IMAGES,Zn),Le===0&&J.generateMipmaps&&Y.generateMipmap(Ue),U.unbindTexture()},this.initRenderTarget=function(B){te.get(B).__webglFramebuffer===void 0&&he.setupRenderTarget(B)},this.initTexture=function(B){B.isCubeTexture?he.setTextureCube(B,0):B.isData3DTexture?he.setTexture3D(B,0):B.isDataArrayTexture||B.isCompressedArrayTexture?he.setTexture2DArray(B,0):he.setTexture2D(B,0),U.unbindTexture()},this.resetState=function(){L=0,D=0,N=null,U.reset(),we.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return gi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=St._getDrawingBufferColorSpace(e),t.unpackColorSpace=St._getUnpackColorSpace()}};var Xs=`vec4 cubic(sampler2D T, vec2 uv, int l){ vec2 z=vec2(textureSize(T,l)), p=uv*z-.5, f=fract(p), g=1.-f; p-=f; vec2 a=g*g*g/6., b=(4.-6.*f*f+3.*f*f*f)/6., d=f*f*f/6., c=1.-a-b-d, s=a+b, t=c+d, h=(p-.5+b/s)/z, k=(p+1.5+d/t)/z; float L=float(l);
  return (textureLod(T,h,L)*s.x+textureLod(T,vec2(k.x,h.y),L)*t.x)*s.y+(textureLod(T,vec2(h.x,k.y),L)*s.x+textureLod(T,k,L)*t.x)*t.y; }`;var pd=21;function zh(n,e){let t=0,i=0,s=0,r=0,a=0,o=0;return c=>{if(c>1)return;if(o>0){o-=c;return}if(i+=c,++s<6||i<.7)return;let l=i/s*1e3;if(i=s=0,l<pd){r=0;return}++r<2||(t<n-1?(t||(a=l),e(++t),o=.25,r=1):t&&l>a*.92&&(pd=a*1.2,e(t=0),o=.25,r=0))}}var md=[1,.8,.62,.5];function Hh(n,{reduced:e=!1,dense:t=!1},i){let s=new gs({canvas:n,antialias:!t,alpha:!0,powerPreference:"high-performance"});s.setClearColor(0,0);let r={W:0,H:0,area:{x:0,y:0,w:1,h:1},aim:{x:0,y:0,w:1,h:1},mx:0,my:0,sx:0,sy:0,scroll:0,near:!1,down:!1,which:0,clock:0,scale:1,boost:1,reduced:e,small:matchMedia("(pointer: coarse)").matches},a=!1,o=!1,c=!1,l=0,f=3,d=-9;r.fit=h=>{r.boost=h,r.scale=1,y()},r.sure=!1;let u=i(s,r),m=zh(md.length,h=>{r.scale=md[h],y()});function y(){if(r.W=n.clientWidth,r.H=n.clientHeight,!r.W||!r.H)return;let h=devicePixelRatio||1;s.setPixelRatio((t?h<1.5?1.5:Math.min(h,2)*.8:Math.min(h,2))*r.scale*r.boost),s.setSize(r.W,r.H,!1),u.resize(s.getPixelRatio()),f=3}function P(h){if(c)return;requestAnimationFrame(P);let M=(h-l)/1e3||.016;if(l=h,!a||!o||document.hidden||!r.W||e&&f<=0)return;f--;let A=Math.min(M,.09);e||(r.clock+=A);let w=1-Math.exp(-(t?4.2:3)*A),R=1-Math.exp(-3.2*A);for(let C in r.area)r.area[C]+=(r.aim[C]-r.area[C])*(e?1:w);r.sx+=(r.mx-r.sx)*R,r.sy+=(r.my-r.sy)*R,u.render(A,r.near&&!r.down&&r.clock-d<2.6),!e&&!r.sure&&!r.hold&&m(M)}let v=new ResizeObserver(y);return v.observe(n),{start(){y(),Object.assign(r.area,r.aim),u.show(r.which,!0),a=!0,requestAnimationFrame(P)},show(h){h!==r.which&&(r.which=h,u.show(h,e),f=3)},visible(h){o=h,h&&(f=Math.max(f,2))},frame(h,M,A,w,R){Object.assign(r.aim,{x:h,y:M,w:A,h:w}),(R||!a)&&Object.assign(r.area,r.aim),u.frame?.(),f=Math.max(f,2)},mouse(h,M,A){r.mx=h,r.my=M,r.near=A,d=r.clock},away(){r.near=!1},drop(h){e||(r.down=h)},spin(h){e||u.spin?.(h)},sink(){u.sink?.()},drain(h){u.drain?.(h),f=Math.max(f,2)},dispose(){c=!0,v.disconnect(),u.dispose(),s.dispose(),s.forceContextLoss()},calm(...h){u.calm?.(...h),f=Math.max(f,2)},name(h){u.name?.(h),f=Math.max(f,2)},scroll(h){r.scroll=h},get which(){return r.which},get view(){return u},get state(){return{dropped:r.down,scale:r.scale,size:[r.W,r.H],...u.state?.()}}}}var Gh=3.7,gd=.235,Pa={liquid:[0,0],mercury:[0,1],night:[1,0]},Zv={from:[0,.62,4.5],tilt:0,zoom:2.1,wide:1.5,edge:0,poles:[],rings:[],bias:-1.12,size:.235,tall:.4,hill:.12,splay:0,spire:0,drops:0,fall:0,print:0,mirror:1,mist:[5.2,3.4],sharp:4.4,open:[.19,.035,0,1],held:[.19,.035,0,1],read:1},Vh=[{from:[0,.74,4.5],tilt:.02,zoom:2.15,wide:1.9,poles:[[0,-.15,1.75,1]],tall:.8,hill:.3,splay:.16,mirror:0,sharp:4.35},{from:[0,1.75,4.4],tilt:.25,zoom:2.15,wide:2.3,edge:.1,rings:[[-1.1,.05,.81,1],[.5,-.26,.54,-1],[1.65,.08,.38,1]],size:.34,tall:.62,hill:.04,mirror:0,mist:[5.2,2.4],sharp:4.6,open:[-.75,0,.002,1]},{from:[0,.6,4.6],wide:.9,spire:1,sharp:4.6,held:[-.1,0,-.022,.7],read:0},{from:[0,.7,4.6],drops:1,sharp:4.5,held:[0,0,.02,.88],read:0},{from:[0,.95,4.5],tilt:.06,wide:.9,fall:1,sharp:4.4,open:[-.42,0,0,1],held:[-.42,0,0,1]},{from:[0,3.2,3.5],tilt:.62,zoom:1.95,wide:1.35,edge:.18,bias:-.05,size:.15,tall:.085,hill:.1,print:1,mirror:0,mist:[5.5,.78],sharp:4.65,open:[-.85,0,-.01,.56],held:[-.8,0,-.008,.6]}].map(n=>({...Zv,...n})),Jv="out vec2 uv0; void main(){ uv0=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); }",xs="precision highp float; precision highp int; in vec2 uv0;",ql=`
  const float HALF=${Gh.toFixed(3)};
  float rnd(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
  vec4 cubic(sampler2D T, vec2 uv){ vec2 z=vec2(textureSize(T,0)), p=uv*z-.5, f=fract(p), g=1.-f; p-=f; vec2 a=g*g*g/6., b=(4.-6.*f*f+3.*f*f*f)/6., d=f*f*f/6., c=1.-a-b-d, s=a+b, t=c+d, h=(p-.5+b/s)/z, k=(p+1.5+d/t)/z; return (textureLod(T,h,0.)*s.x+textureLod(T,vec2(k.x,h.y),0.)*t.x)*s.y+(textureLod(T,vec2(h.x,k.y),0.)*s.x+textureLod(T,k,0.)*t.x)*t.y; }`,Kv=`${xs} out vec4 o; uniform sampler2D S; uniform vec2 dir; uniform float s1,s2; uniform bool one;
  void main(){ vec2 px=dir/vec2(textureSize(S,0)), acc=vec2(0.), w=vec2(0.); for(int i=-TAPS;i<=TAPS;i++){ float x=float(i); vec2 g=exp(-x*x*.5/vec2(s1*s1,s2*s2)); vec4 t=textureLod(S,uv0+px*x,0.); acc+=g*(one?t.xx:t.xy); w+=g; } o=vec4(acc/w,0.,1.); }`,jv=`${xs} out vec4 o; uniform sampler2D S,B; uniform vec4 poles[2], rings[3], mag; uniform vec2 teeth[3]; uniform float dt,t,bias,press,print,size; uniform vec2 finger; uniform bool fresh;
  ${ql}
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
    o=vec4(mix(s.x,u,1.-exp(-dt*14.)),s.y+(m-s.y)*(1.-exp(-dt*(m>s.y?3.4:5.2))),0.,1.); }`,Qv=`${xs} out vec4 o; uniform sampler2D V; uniform vec4 hits[3]; uniform float dt;
  ${ql}
  void main(){ vec2 e=1./vec2(textureSize(V,0)), p=(uv0*2.-1.)*HALF; vec4 s=textureLod(V,uv0,0.); float n=0.; for(int j=-1;j<=1;j++) for(int i=-1;i<=1;i++) n+=textureLod(V,uv0+e*vec2(i,j),0.).x*(i==0&&j==0?0.:(i==0||j==0?.2:.05)); float dx=2.*HALF*e.x, v=s.y+dt*(1.25*1.25/(dx*dx)*3.*(n-s.x)-s.x*.6); v*=exp(-dt*.85); float h=s.x+v*dt; for(int i=0;i<3;i++){ vec2 d=(p-hits[i].xy)/hits[i].z; h+=hits[i].w*(1.-dot(d,d))*exp(-dot(d,d)); } h*=smoothstep(1.,.9,max(abs(uv0.x*2.-1.),abs(uv0.y*2.-1.))); o=vec4(clamp(h,-.16,.16),v,0.,1.); }`,ey=`${xs} out vec4 o; uniform sampler2D S,B; uniform float tall,hill;
  ${ql}
  void main(){ float a=cubic(S,uv0).y, c=clamp((cubic(B,uv0).x+.90)/1.80,0.,1.), cone=pow(1.-sqrt(max(0.,1.-c)),1.5), base=hill*a*a*(3.-2.*min(a,1.)); float most=tall*smoothstep(.10,.95,a)*(.30+.70*a); o=vec4(base+most*cone,base,a,base+most); }`,ty=`${xs} out vec4 o; uniform sampler2D H,V,W; uniform vec3 eye,cx,cy,cz; uniform vec2 mid,res,mist,point; uniform vec4 mag,drops[8]; uniform float foc,t,gentle,lid,wordy,night,metal,splay,spire,girth,many,wall,floorY;
  ${ql}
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
    float bend=length(normal(p+side*reach,px*1.2)-n)/reach*px; vec3 col=min(shade(p,rd,g,n,clamp(bend*2.2,0.,.6),clamp(sqrt(bend*1.3),.02,.60)),vec3(14.)); float al=exp(-pow(max(0.,g-mist.x)/mist.y,2.)*1.4); o=vec4(col.r*al,g,col.b*al,al); }`,ny=`${xs} out vec4 o; uniform sampler2D C; uniform vec2 res; uniform float sharp,open,night,grain,foot,metal;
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
    vec4 glow=(pic(uv0,3.)+pic(uv0,4.)+pic(uv0,5.)+pic(uv0,6.))*.25; acc.rgb+=max(glow.rgb-vec3(.25)*glow.a,0.)*mix(.02,.09,night); vec3 col=acc.rgb/max(acc.a,.001); col=col*(2.51*col+.03)/(col*(2.43*col+.59)+.14); col=pow(clamp(col,0.,1.),vec3(1./2.2)); col*=mix(.36,1.,smoothstep(foot,foot+res.y*mix(.13,.26,metal),gl_FragCoord.y)); o=vec4(clamp(col,0.,1.)*acc.a,acc.a); }`,iy=`${xs} out vec4 o; uniform sampler2D F,P; uniform float k; void main(){ ivec2 c=ivec2(gl_FragCoord.xy), m=textureSize(F,0)-1; vec4 now=texelFetch(F,c,0), a=now, b=now, s=now, q=now*now; for(int j=-1;j<=1;j++) for(int i=-1;i<=1;i++) if(i!=0||j!=0){ vec4 v=texelFetch(F,clamp(c+ivec2(i,j),ivec2(0),m),0); a=min(a,v); b=max(b,v); s+=v; q+=v*v; } s/=9.; vec4 d=sqrt(max(q/9.-s*s,0.))*1.6; vec4 old=clamp(texelFetch(P,c,0),max(a,s-d),min(b,s+d)); o=mix(old,now,k); }`,sy=`${xs} out vec4 o; uniform sampler2D F; uniform vec2 px; uniform float soft,grain,night; void main(){ vec2 h=px*soft; o=(texture(F,uv0+vec2(h.x,h.y*.4))+texture(F,uv0+vec2(-h.x*.4,h.y))+texture(F,uv0+vec2(-h.x,-h.y*.4))+texture(F,uv0+vec2(h.x*.4,-h.y)))*.25; o.rgb=clamp(o.rgb+(fract(52.9829189*fract(dot(gl_FragCoord.xy+grain,vec2(.06711056,.00583715))))-.5)*mix(1.6,2.4,night)/255.*o.a,0.,o.a); }`,xd=(n,{reduced:e,look:t="liquid",start:i=0})=>Hh(n,{reduced:e,dense:!0},(s,r)=>{let a=r.small,o=a?384:640,c=a?96:160,l=(be=0,Xe=0,et=0)=>new ee(be,Xe,et),f=(be=0,Xe=0)=>new Qe(be,Xe),d=be=>Array.from({length:be},()=>new Et),u=s.extensions.has("OES_texture_float_linear")&&s.extensions.has("EXT_color_buffer_float"),m=u?Nn:Ct,y=be=>new Pt(be,be,{type:m,minFilter:gt,magFilter:gt,depthBuffer:!1}),P=y(o),v=y(o),h=y(c),M=y(c),A=y(o),w=y(o),R=y(a?896:1792),C=new Pt(4,4,{type:Ct,minFilter:gt,magFilter:gt,depthBuffer:!1}),I=new Pt(4,4,{minFilter:gt,magFilter:gt,depthBuffer:!1}),b=()=>new Pt(4,4,{type:Ct,minFilter:gt,magFilter:gt,depthBuffer:!1}),g=b(),T=b(),S=0,x=!0;C.texture.generateMipmaps=!0,C.texture.minFilter=mn;let E=new ti,p=new Gt,_=new ft(new Yt(2,2));_.frustumCulled=!1,p.add(_);let L=gd/6.54*o/(2*Gh),D=L*1.9,N=(be,Xe,et={})=>new Rt({glslVersion:Ta,vertexShader:Jv,fragmentShader:be,uniforms:Xe,defines:et,depthTest:!1,depthWrite:!1,blending:Vt}),F=be=>Object.fromEntries(Object.entries(be).map(([Xe,et])=>[Xe,{value:et}])),O=document.createElement("canvas"),k=new Tr(O);O.width=O.height=4,k.generateMipmaps=!0,k.minFilter=mn,k.colorSpace=ni;let W=F({S:null,dir:f(1,0),s1:L,s2:D,one:!0}),V=F({S:null,B:null,poles:d(2),rings:d(3),teeth:Array.from({length:3},()=>f()),mag:new Et(9,9,0,0),dt:1/60,t:0,bias:-1.1,press:0,print:0,size:gd,finger:f(),fresh:!0}),G=F({V:null,hits:d(3),dt:1/120}),q=F({S:null,B:null,tall:0,hill:0}),X=F({H:R.texture,V:null,W:k,eye:l(),cx:l(),cy:l(),cz:l(),mid:f(),res:f(4,4),mist:f(5,3),point:f(),mag:l(9,9,0),drops:d(8),foc:1,t:0,gentle:.24,lid:1.6,wordy:0,night:0,metal:0,splay:0,spire:0,girth:1,floorY:0,many:0,wall:-3.4}),z=F({C:C.texture,res:f(4,4),sharp:4,open:.055,night:0,grain:0,foot:0,metal:0}),$=F({F:null,px:f(1,1),soft:.36,grain:0,night:0}),Q=F({F:I.texture,P:null,k:1});X.mag.value=new Et(9,9,0,0);let re={blur:N(Kv,W,{TAPS:Math.ceil(D*2.6*1.45)}),grow:N(jv,V),waves:N(Qv,G),raise:N(ey,q),scene:N(ty,X,{STEPS:a?160:240,FULL:"false",FINE:a?".0003":".0002",BOUNCE:a?24:40}),lens:N(ny,z,{BLUR:a?14:36}),keep:N(iy,Q),clean:N(sy,$)},ie=(be,Xe)=>{_.material=be,s.setRenderTarget(Xe),s.render(p,E)},ue=!1,_e=!1,ge=!1,pe=0,j=i,fe=i,ve=-1,Se=new Uint8Array(4);(async()=>{await Promise.resolve();let be=[];for(let Xe of Object.keys(re).reverse()){let et=new ft(_.geometry,re[Xe]),ot=new Gt;et.frustumCulled=!1,ot.add(et),s.setRenderTarget(Xe==="scene"?C:Xe==="lens"?I:Xe==="keep"?g:Xe==="clean"?null:P),be.push(s.compileAsync(ot,E))}s.setRenderTarget(null),await Promise.all(be),ue=!_e})();let me=mh.clamp,Ze=(be,Xe,et)=>be+(Xe-be)*et,Ve=(be,Xe,et)=>{let ot=me((et-be)/(Xe-be),0,1);return ot*ot*(3-2*ot)},Y=["tilt","zoom","wide","edge","bias","size","tall","hill","splay","spire","drops","fall","print","mirror","sharp","read"],$e=be=>({...Object.fromEntries(Y.map(Xe=>[Xe,be[Xe]])),...Object.fromEntries(["open","held"].flatMap(Xe=>be[Xe].map((et,ot)=>[Xe+ot,et]))),x:be.from[0],y:be.from[1],z:be.from[2],m0:be.mist[0],m1:be.mist[1]}),Be=Vh.map($e),H={...Be[i]},U={...H},K=9,te=1.7,he=be=>be<.5?8*be*be*be*be:1-Math.pow(-2*be+2,4)/2,ye={n:Pa[t][0],m:Pa[t][1],tn:Pa[t][0],tm:Pa[t][1]},Ee=0,oe=1,de=0,Pe=0,Ne=0,Ae=0,Te=0,ke=!1,ze=!0,Je=400,Z=0,Re=0,ce=0,Me=0,we=f(9,9),xe=f(9,9),Ge=f(),He=[],Tt=(be,Xe,et,ot)=>{He.length<6&&He.push([be,Xe,et,ot])};function bt(be){W.one.value=!0,W.S.value=P.texture,W.dir.value.set(1,0),ie(re.blur,A),W.one.value=!1,W.S.value=A.texture,W.dir.value.set(0,1),ie(re.blur,w),V.S.value=P.texture,V.B.value=w.texture,V.dt.value=be,V.t.value+=be,ie(re.grow,v),[P,v]=[v,P],V.fresh.value=!1}let _n=(be,Xe)=>Math.round(2*Math.PI*be/Xe);function Mn(be){let Xe=V.t.value*.2*2*Math.PI/be.size,et=0;be.rings.forEach((ot,Ce)=>{let Ie=_n(ot[2],be.size),Ke=be.rings[Ce-1];if(Ke){let tt=Math.atan2(ot[1]-Ke[1],ot[0]-Ke[0]);et=Math.PI-(_n(Ke[2],be.size)*tt+et)-Ie*(tt+Math.PI)}V.teeth.value[Ce].set(Ie,et-Math.sign(ot[3])*Xe)})}function Ds(be){Mn(be),V.poles.value.forEach((Xe,et)=>{let ot=be.poles[et];ot?Xe.set(ot[0],ot[1],ot[2],ot[3]):Xe.w=0}),V.rings.value.forEach((Xe,et)=>{let ot=be.rings[et];ot?Xe.set(ot[0],ot[1],ot[2],ot[3]):Xe.w=0})}function Fs(){W.s1.value=H.size/6.54*o/(2*Gh),W.s2.value=W.s1.value*1.9,V.size.value=H.size,V.print.value=H.print,V.bias.value=H.bias}function es(be){Ds(Vh[j]),Fs(),V.press.value=be,V.fresh.value=!0;for(let Xe=0;Xe<320;Xe++)bt(1/40)}return{show(be,Xe){be===j&&!Xe||(j=be,Object.assign(U,H),K=0,(Xe||r.reduced)&&(Object.assign(H,Be[be]),K=9,r.reduced&&(Z=0)))},tone(be,Xe){[ye.tn,ye.tm]=Pa[be],(Xe||r.reduced)&&(ye.n=ye.tn,ye.m=ye.tm)},words(be){if(Ae=0,!be)return;(()=>{let et=r.W,ot=r.H,Ce=Math.min(1,1400/et),Ie=O.getContext("2d");O.width=Math.round(et*Ce),O.height=Math.round(ot*Ce),Ie.scale(Ce,Ce),Ie.fillStyle="#fff";let Ke=getComputedStyle(be),tt=n.getBoundingClientRect();Ie.font=`${Ke.fontWeight} ${Ke.fontSize} ${Ke.fontFamily}`,Ie.letterSpacing=Ke.letterSpacing,Ie.textBaseline="alphabetic";let je=document.createRange(),at=document.createTreeWalker(be,NodeFilter.SHOW_TEXT),mt;for(;mt=at.nextNode();){let ct="",Ut=null,Zt=0,qt=0,Ui=()=>{if(!ct.trim())return;let bn=Ie.measureText(ct),Cn=qt-Ut;Ie.fillText(ct,Zt-tt.left,Ut-tt.top+(Cn+bn.fontBoundingBoxAscent-bn.fontBoundingBoxDescent)/2)};for(let bn=0;bn<mt.length;bn++){je.setStart(mt,bn),je.setEnd(mt,bn+1);let Cn=je.getClientRects()[0];Cn&&((Ut===null||Math.abs(Cn.top-Ut)>4)&&(Ui(),ct="",Ut=Cn.top,Zt=Cn.left,qt=Cn.bottom),ct+=mt.data[bn])}Ui()}k.dispose(),k.needsUpdate=!0,Ae=1})()},room(be){Je=be},hush(){Ae=0},spin(be){ce+=be},drain(be){Pe=be},splash:Tt,resize(be){let Xe=Math.round(r.W*be),et=Math.round(r.H*be);for(let ot of[C,I,g,T])ot.setSize(Xe,et);x=!0,$.px.value.set(1/Xe,1/et),X.res.value.set(Xe,et),z.res.value.set(Xe,et)},render(be,Xe){if(r.hold=!ue||ve<0||r.clock-ve<1.6||K<1,!ue)return;let et=r.clock,ot=st=>r.reduced?1:1-Math.exp(-st*be),Ce=ve<0;Ce&&(es(0),oe=0,ve=et),K+=be/te;let Ie=K>=1?1:he(K),Ke=Be[j];for(let st in H)H[st]=Ze(U[st],Ke[st],Ie);K<1&&(H.y+=Math.sin(Math.PI*Ie)*.35),ye.n+=(ye.tn-ye.n)*ot(3.2),ye.m+=(ye.tm-ye.m)*ot(3.2),X.night.value=z.night.value=ye.n,X.metal.value=z.metal.value=ye.m,Ne+=(Ae-Ne)*ot(Ae?3:9),X.wordy.value=Ne*H.mirror*(1-me(de/.35,0,1)*(1-H.read));let tt=!Ce&&(r.down||et-ve<.42&&!r.reduced);oe+=((tt?1:0)-oe)*ot(tt?12:6),de+=(Pe-de)*ot(8);let{W:je,H:at,area:mt}=r,ct=s.getPixelRatio(),Ut=me(de/.35,0,1),Zt=Math.max(0,de-.35),qt=je<at*1.15?"held":"open",Ui=Math.hypot(H.z,H.y*.4),bn=Math.min(mt.h*H.zoom,je/2*Ui/H.wide,je<at*1.15?Je/.52/Math.max(.01,H.print):1e5)*(1+.05*Zt)*Ze(qt==="held"?1+.12*Math.max(H.spire,H.fall,H.drops):1,H[qt+3],Ut),Cn=r.reduced?0:1,B=H.x+r.sx*.42+Cn*.1*Math.sin(et*.13),J=me(H.fall,0,1),ae=H.y-r.sy*.1+Cn*.03*Math.sin(et*.21)+Ut*H[qt+0]+Zt*.55*(1-J),se=H.tilt+Ut*H[qt+1]+Zt*.1*(1-J),ne=X.eye.value.set(B,Math.max(.2,ae),H.z),Le=X.cz.value.set(-B/H.z*.9,-Math.tan(se),-1).normalize(),Oe=X.cx.value.set(-Le.z,0,Le.x).normalize();X.cy.value.crossVectors(Oe,Le);let De=mt.x+mt.w/2,We=Math.tan(se),Ye=ae*H.edge,ht=mt.y-bn*(Ye-We)/(1+Ye*We)-Ut*H[qt+2]*at;X.mid.value.set(De*ct,(at-ht)*ct),X.foc.value=bn*ct,X.mist.value.set(H.m0,H.m1),X.splay.value=H.splay,X.spire.value=H.spire*(1-.92*oe)*(je<at*1.15?.35:1),X.girth.value=je<at*1.15?.56:1,X.floorY.value=(at-mt.y-Je)*ct,z.foot.value=(at-mt.y-Je-6)*ct,X.many.value=Math.max(H.drops,H.fall),X.lid.value=Math.max(.1,H.tall+H.hill+.06,H.spire*1.62,H.drops*1.95,H.fall*2),X.gentle.value=me(.24*3.4/Math.max(.1,H.tall/H.size),.24,.6)*(a?1.1:1),z.sharp.value=H.sharp;let pt=((r.mx*.5+.5)*je-De)/bn,qe=-((r.my*.5+.5)*at-ht)/bn,wt=l().copy(Le).addScaledVector(Oe,pt).addScaledVector(X.cy.value,qe),tn=wt.y<-.02?(ne.y-.12)/-wt.y:9,Ht=Math.min(tn,6.2/Math.max(.2,-wt.z));if(Ge.set(ne.x+wt.x*Ht,me(ne.z+wt.z*Ht,-2.2,1.35)),Xe&&(we.x>8&&we.copy(Ge),we.lerp(Ge,ot(9))),Ee+=((Xe?1:0)-Ee)*ot(Xe?5:1.6),we.x<8){let st=Math.min(1.5,Math.hypot(we.x-xe.x,we.y-xe.y)/Math.max(be,.008));Xe&&st>.15&&!r.reduced&&Tt(we.x,we.y,.16,-.0035*st*Math.min(1,be*60))}xe.copy(we),V.mag.value.set(we.x,we.y,0,Ee*(j===0?.55:.95)),X.mag.value.set(we.x,we.y,Ee*.45,0),V.press.value=oe,Ds(Vh[j]),j===0&&V.poles.value[0].set(.16*Math.sin(et*.23)*Cn,-.15+.1*Math.sin(et*.31)*Cn,1.75,1),Fs(),q.tall.value=H.tall,q.hill.value=H.hill;let vt=je<at*1.15,sn=(st,Xt=0)=>(vt?Xt:st)*je/2/bn*Ui;X.point.value.set(sn(.6,.46),-.1),V.finger.value.set(sn(.4),vt?.1:-.12);let Ue=Math.floor(et/6);Ue!==Te&&(Te=Ue,H.spire>.5&&!r.reduced&&Tt(X.point.value.x,X.point.value.y,.3,.024));let jt=et%4.4,yt=jt<.86,Dn=1.9-2.45*jt*jt,Fn=me((jt-.98)/1.35,0,1),Zn=(vt?.55:.92)*Math.sin(Math.PI*Math.pow(Fn,.8)),hi=me((jt-1.35)/1.25,0,1),At=sn(.4,.42);if(!yt&&!ke&&(ke=!0,H.fall>.5&&!r.reduced&&Tt(At,.1,.17,-.12)),yt&&(ke=ze=!1),!ze&&jt>2.55&&(ze=!0,H.fall>.5&&!r.reduced&&Tt(At,.1,.12,-.05)),X.drops.value.forEach((st,Xt)=>{if(H.fall>H.drops){if(Xt&&!r.reduced){let Lu=vt?.72:1;if(Xt===7)return st.set(At,hi>0&&hi<1?Zn*.2+(vt?.62:1.05)*Math.sin(Math.PI*(.38+.62*hi)):-3,.1,.075*Lu*H.fall*Ve(0,.1,hi));let Du=(Xt-1)/5;return st.set(At,Fn>0&&Fn<1?Zn*Du:-3,.1,Ze(.15,.06,Math.pow(Du,.7))*Lu*H.fall*Ve(0,.25,Zn))}let i0=Xt?.001:(vt?.085:.145)*me(jt<.86?1:0,0,1)*H.fall;return st.set(At,Xt?-3:r.reduced?.75:yt?Dn:-3,.1,r.reduced&&!Xt?.145:i0)}let rr=et*.2+Xt*2.39996+.4*Math.sin(et*.4+Xt),ts=Xt?.46+.14*Xt:.05,Pu=.78+.5*Math.sin(et*(.34+.03*Xt)+Xt*2.1)+(Xt?.14:.1),t0=vt?.55-.13*Ut:1.35,n0=[.4,.25,.18,.22,.14,.17,.11,.13][Xt]*(vt?.72:1);st.set(sn(.34,.3+.16*Ut)+Math.cos(rr)*ts*t0,Ze(-.7,vt?Pu*.62+.04:Pu,H.drops),Math.sin(rr)*ts*.75-.1,n0*(1-.25*oe));let Iu=st.y-st.w;H.drops>.8&&Iu<.02&&Iu>-.1&&Math.random()<be*5&&!r.reduced&&Tt(st.x,st.z,.12,-.01),Ee>.01&&(st.x+=(we.x-st.x)*Ee*.22,st.z+=(we.y-st.z)*Ee*.16)}),ce*=Math.exp(-2*be),Re+=ce*be,Me=Math.min(Me+be*(K<1.4?1.7:1),.07),r.reduced)for(let st=0;st<200;st++)bt(1/40);else{let st=0;for(;Me>=1/60&&st++<3;)bt(1/60),Me-=1/60}for(let st=0;st<2;st++)G.hits.value.forEach((Xt,rr)=>{let ts=st?0:He.shift();ts?Xt.set(...ts):Xt.set(9,9,1,0)}),G.V.value=h.texture,G.dt.value=Math.min(be,.02)/2,ie(re.waves,M),[h,M]=[M,h];W.one.value=!0,W.S.value=P.texture,W.dir.value.set(1,0),ie(re.blur,A),W.one.value=!1,W.S.value=A.texture,W.dir.value.set(0,1),ie(re.blur,w),q.S.value=P.texture,q.B.value=w.texture,ie(re.raise,R),X.V.value=h.texture,X.t.value=r.reduced?3:et;let Jt=X.mid.value.clone(),ui=(st,Xt)=>{let rr=1,ts=0;for(;st;)rr/=Xt,ts+=rr*(st%Xt),st=st/Xt|0;return ts},kt=st=>{S=S%16+1,X.mid.value.set(Jt.x+ui(S,2)-.5,Jt.y+ui(S,3)-.5),z.grain.value=S*5.588,$.grain.value=r.reduced?0:S*7.13,$.night.value=ye.n,Q.k.value=x?1:st,Q.P.value=T.texture,ie(re.scene,C),ie(re.lens,I),ie(re.keep,g),$.F.value=g.texture,ie(re.clean,null),[g,T]=[T,g],x=!1};if(r.reduced&&!Ce)for(let st=0;st<12;st++)kt(1/(st+1));else kt(K<1?.5:Xe?.22:.12);if(!Ce)return;let Jn=s.getContext(),ki=()=>Jn.readPixels(0,0,1,1,Jn.RGBA,Jn.UNSIGNED_BYTE,Se);ki(),pe=1e3;for(let st=0;st<2;st++){let Xt=performance.now();kt(),ki(),pe=Math.min(pe,performance.now()-Xt)}r.sure=pe>.2&&pe<(a?2.5:6),pe>.2&&pe<7?r.fit(a?pe<2?1.75:pe<3.5?1.4:1:1.33):pe>11&&r.fit(me(Math.sqrt(10/pe),.4,1)),r.reduced||(es(1),oe=1),ge=!0},state:()=>({shot:j,beat:+(r.clock%4.4).toFixed(2),go:+Math.min(1,K).toFixed(2),ready:ge,cost:+pe.toFixed(1),power:+Ee.toFixed(2),calm:+oe.toFixed(2),night:+ye.n.toFixed(2),metal:+ye.m.toFixed(2),words:+Ne.toFixed(2)}),dispose(){_e=!0;for(let be of[P,v,A,w,R,h,M,C,I,g,T,k,_.geometry,...Object.values(re)])be.dispose()}}});var Xl={constant:"constant-machines",pointone:"pointone",lab:"lab",essays:"essays",about:"about"},yi=Object.keys(Xl),Wh=typeof document>"u"?"/":new URL("..",import.meta.url).pathname,nn=n=>Wh+(n?Xl[n]?Xl[n]+"/":n.startsWith("lab-")?`lab/${n.slice(4)}/`:`essays/${n}/`:"");function qh(n){if(!n.startsWith(Wh))return null;let[e,t,i]=n.slice(Wh.length).replace(/index\.html$/,"").split("/").filter(Boolean);if(!e)return"";let s=yi.find(r=>Xl[r]===e);return!s||i?null:t?s==="lab"?"lab-"+t:s==="essays"?t:null:s}var yd="krishsharma2308@gmail.com",vd=(n,e)=>`<a href="${nn(n)}">${e}</a>`,vs=[{id:"",name:"Krish Sharma",em:5.18,em2:2.99,text:`Engineer in New York. I work on AI for invoices, orders and billable hours, at ${vd("constant","Constant Machines")} and ${vd("pointone","PointOne")}.`,acts:[]},{id:"constant",name:"Constant Machines",em:7.9,em2:4.12,text:"AI that checks invoices, chases missing documents and keeps orders moving.",acts:[["See it work",nn("constant")]]},{id:"pointone",name:"PointOne",em:4.12,text:"Where I\u2019m an engineer. It writes up a lawyer\u2019s day as time entries.",acts:[["See it work",nn("pointone")]]},{id:"lab",name:"Lab",em:1.67,text:"Games, small AI models and simulations. All of them run in the page.",acts:[["Open the Lab",nn("lab")]]},{id:"essays",name:"Essays",em:3.13,text:"Three short essays on progress, luck and proof.",acts:[["Read them",nn("essays")]]},{id:"about",name:"About",em:2.71,text:"Before this, Morgan Stanley and machine learning research at Georgia Tech.",acts:[["More",nn("about")],["Email me",`mailto:${yd}`]]}],$s="https://constantmachines.com",_d="https://pointone.com",Md=_d+"/blog/join-startup-vs-start-company",Xh={constant:{text:"AI that works the way you do. We build and run tools that check invoices, chase missing documents and keep orders moving, inside the systems a business already uses.",link:["constantmachines.com",$s+"/"],first:["Six paid orders. Six jobs in the queue. Two orders are missing.","Check your own",$s+"/order-check"],second:["We had two AI models do the billing for 40 made-up customers.","Read the test",$s+"/billing-test"],more:[["The shift that missed Friday\u2019s invoice","Staffing. Eight hours approved twelve minutes late.",$s+"/staffing"],["Two shops, one booking number","Auto repair. An AI receptionist and a brake inspection.",$s+"/bookings"],["What happens when a buyer clicks Send twice?","A test of our own quote form.",$s+"/form-retries"],["How much time did the AI actually save?","Counting the checking and the corrections too.",$s+"/cost-of-review"]]},pointone:{text:"I\u2019ve been an engineer here since January 2026. PointOne captures a lawyer\u2019s work as it happens, writes it up as time entries, and checks each one against the client\u2019s billing rules before it reaches a bill.",link:["pointone.com",_d+"/"],first:["A lawyer\u2019s day comes in pieces. The bill needs it in tenths of an hour.","A made-up day."],second:["This client won\u2019t pay for three tasks billed as one.","A made-up entry."],figures:[["270+","firms use PointOne"],["9<i>\u2013</i>15%","more billable hours captured"],["30 min","saved per person, every day"]],source:"PointOne\u2019s own figures, December 2026",quote:"I felt that if this exact same group of people were building in nearly any other space, they would still be one of the highest-performing teams.",from:["Why I joined PointOne",Md]}},$h={lead:"I\u2019m an engineer in New York. I work on turning a day\u2019s work into an accurate bill.",text:[`I joined PointOne in January 2026 instead of starting another company. I\u2019d cofounded a few by then. Some failed and one was acquired. What decided it was the team, and <a href="${Md}">PointOne wrote about why</a>.`,"At Constant Machines we look at the same kind of problem in other businesses: an order that never reached the queue, a shift that missed the invoice, one booking number used by two shops.","I studied computer science at Georgia Tech. Before PointOne I worked on portfolio models at Morgan Stanley, and on neural networks that predict crystal structures."]},bd=[["Constant Machines","AI consulting and implementation","Now"],["PointOne","Engineer","Since January 2026"],["Morgan Stanley","Technology analyst intern in wealth management. Portfolio optimization models and the data behind them","2025"],["Fung Group, Georgia Tech","Machine learning intern. Graph neural networks for new materials","2024"],["Georgia Tech","Computer science, with a minor in FinTech","2022 \u2013 2025"]],wd=[["Cofounded",[["Deployo.ai, acquired 2025"],["Valence Ledger, 2025"]]],["Won",[["HackUTD"],["CornellRX"],["Hacklytics"],["Lightning Fast AI"],["VandyHacks, twice"],["UGA Idea Accelerator"],["Delta Innovation Hub pitch playoff"]]],["Built",[["InvestIQ","https://devpost.com/software/investiq-1b0cio"],["StepSync","https://devpost.com/software/stepsync-b9jz16"],["Music recognition","https://krish-shar.github.io/music-recognition-pages/"],["10-K insights","https://github.com/krish-shar/fintech-lab-project"],["Options pricing"]]]],$l={mail:yd,links:[["GitHub","https://github.com/krish-shar"],["LinkedIn","https://www.linkedin.com/in/krish-shar"],["Devpost","https://devpost.com/Kraken2308"]]};var ii=[{id:"nearest-valley",title:"The Nearest Valley",date:"December 2026",teaser:"Doing more of what works is good advice with a flaw you can\u2019t see while you\u2019re following it.",text:["Most advice about getting better is the same advice. Notice what\u2019s working. Do more of it. Repeat.","It\u2019s good advice, and it has a flaw that\u2019s hard to see while you\u2019re following it. It can only take you to the nearest valley.","There\u2019s a procedure in machine learning that does exactly this. You put a ball on a hilly landscape where low is good, and at each step you move it a little in whichever direction goes down. It works surprisingly well. But if that\u2019s all you do, the ball comes to rest in the first dip it rolls into. There may be a much deeper valley one ridge over. The ball will never know, because every way out starts by going up.","What interests me is how the bottom of a small valley looks from inside. It doesn\u2019t look like failure. You tried things, they got better, and now every change you try makes things worse. That\u2019s also exactly what the best place in the world would look like. From where you\u2019re standing, you can\u2019t tell the two apart.","So people who are stuck rarely say they\u2019re stuck. They say they\u2019ve figured out what works. A company that has tuned the same product for five years says this. So does someone who is very good at a job they stopped liking. They aren\u2019t fooling themselves, or not in the usual way. Every experiment they run confirms it, because every experiment they run is small.","How do you get out? The people who train models had to solve this, and their answers are worth stealing.","One is noise. You deliberately move in directions that aren\u2019t the best one you can see. In a life, this is reading outside your field, or saying yes to a strange project. Any single one is probably a waste. That\u2019s the price of finding out what\u2019s over the ridge.","Another is momentum. A ball that\u2019s moving fast rolls straight through small dips. I think this is why some ambitious people seem oddly indifferent to their own successes. They noticed the valley. They were just going too fast to stop in it.","The third is to start again from somewhere else. This works best and nobody likes it, because you give back all the progress you made. It also gets more expensive every year, which is a good argument for doing it early.","A useful test is to ask when you last got worse at something on purpose. If you can\u2019t remember, you\u2019re in a valley. It might be the right one. But you haven\u2019t checked."]},{id:"one-life",title:"One Life at a Time",date:"December 2026",teaser:"A bet can be wonderful on average and ruinous for almost everyone who takes it.",text:["Here\u2019s a bet. I flip a coin. Heads, your money goes up by half. Tails, you lose 40% of it. You can play as many times as you like, but each time you bet everything you have.","The average outcome is wonderful. Each flip gains 5% on average, so after a hundred flips the average player has turned $100 into about $13,000.","But if you actually sit down and play, you\u2019ll probably lose nearly all of it. A win and a loss together leave you with 90 cents on the dollar, and a long run of flips is mostly wins and losses in equal number. After a hundred flips the typical player has about 52 cents.","Both of these are true. The average is huge because a few players get absurdly lucky and drag it up. If you could be all the players at once, you should take the bet. But you only get to be one of them.","I think this explains more about life than it should.","Take startups. An investor with a hundred companies gets something close to the average. A founder gets one draw. So when an investor tells a founder to swing for it, the advice is honest, but it\u2019s about a game the founder isn\u2019t playing. Neither of them is wrong. They\u2019re answering different questions, and the word \u201Cexpected\u201D hides it.","Or take advice from people who won. They\u2019ll tell you to go all in, because they went all in. They\u2019re reporting accurately. You just aren\u2019t hearing from everyone else who did.","The strange part is that you don\u2019t need a better coin. If you bet a quarter of your money each time instead of all of it, the typical player comes out ahead, with about $186. Same coin, same odds. Only the size of the bet changed.","People put most of their effort into deciding what to bet on, and almost none into deciding how much. I suspect it should be closer to even. An ordinary bet you can survive is worth more than a great one you can\u2019t, because surviving is how you get to the next one.","None of this is an argument for being timid. Before a big decision, most people ask whether it\u2019s a good bet. Ask instead whether you get to play again if it goes wrong. When the answer is yes, you can be much bolder than most people are. When it\u2019s no, the average is somebody else\u2019s number."]},{id:"easy-to-check",title:"Easy to Check",date:"December 2026",teaser:"Machines don\u2019t learn the easy jobs first. They learn the ones where you can tell who won.",text:["When people argue about which jobs machines will take, they usually sort them by difficulty. Easy ones first, hard ones later. This has turned out to be a bad way to predict anything. Machines beat the best Go players in the world years before they could reliably load a dishwasher.","A better way to sort them is by how easy they are to check.","Go is hard to play well, but checking is free: somebody won. Code passes its tests or it doesn\u2019t. When checking is cheap you can try a million things and keep what works, and something that can try a million things will eventually beat someone who can try ten.","Now think of the opposite kind of question. Was that a good decision? Did that conversation help? Is this essay true? You might find out in ten years, or never. There\u2019s nothing to practise against.","If that\u2019s right, it changes what\u2019s worth being good at. For most of history the bottleneck was making things, so we admired people who could make them. When making gets cheap, the bottleneck moves to knowing whether the thing you made is any good. We used to call that taste, and treat it as a luxury. I think it\u2019s about to become the job.","There\u2019s some arithmetic behind this. Suppose an agent gets each step of a task right 95% of the time. That sounds dependable. But over twenty steps it finishes without a mistake only about a third of the time. The agent didn\u2019t get worse. The task got longer. What rescues it is a check along the way: something that notices step six went wrong before step seven gets built on top of it.","So one question to ask about any piece of work is where the checks are. If there aren\u2019t any, going faster doesn\u2019t help. You just arrive at the wrong place sooner.","It also suggests something to do. Look for the things in your field that everyone agrees matter and nobody knows how to measure. Then figure out how to measure one of them. It\u2019s unglamorous work, and it\u2019s usually what everything else was waiting for.","But be careful which one you pick. Whatever you can check is what you\u2019ll get more of, even when it isn\u2019t quite what you wanted."]}];var zr=(n,e)=>`<a class="more" href="${e}">${n}</a>`,Sd=n=>vs.find(e=>e.id===n).text,ry=n=>n.map(([e,t])=>`<div><dt>${e}</dt><dd>${t.map(([i,s])=>s?`<a href="${s}">${i}</a>`:`<span>${i}</span>`).join("")}</dd></div>`).join(""),Ed=n=>`<header class="intro"><p>${n.text}</p>${zr(...n.link)}</header>`,Yl=([n,e,t])=>`<div class="claim"><h3>${n}</h3><p>${t?zr(e,t):e}</p></div>`,Td=(n,e,t)=>`<section class="scene${t?" on":""}" aria-label="${n.name}" style="--em:${n.em};--phone:${n.em2||n.em}"><h${e?2:1} class="huge">${n.id?`<a href="${nn(n.id)}">${n.name}</a>`:n.name}</h${e?2:1}><div class="foot"><p>${n.text}</p><div class="acts">${n.acts.map(([i,s])=>zr(i,s)).join("")}</div></div></section>`,Yh={constant(){let n=Xh.constant;return`${Ed(n)}${Yl(n.first)}<div data-film="orders"></div>${Yl(n.second)}<div data-film="billing"></div><div class="reads"><h3>More from Constant Machines</h3>${n.more.map(([e,t,i])=>`<a href="${i}"><b>${e}</b><span>${t}</span></a>`).join("")}</div>`},pointone(){let n=Xh.pointone;return`${Ed(n)}${Yl(n.first)}<div data-film="day"></div>${Yl(n.second)}<div data-film="split"></div><dl class="figures">${n.figures.map(([e,t])=>`<div><dt>${e}</dt><dd>${t}</dd></div>`).join("")}</dl><p class="source">${n.source}</p><figure class="quote"><blockquote>\u201C${n.quote}\u201D</blockquote><figcaption>${zr(...n.from)}</figcaption></figure>`},lab:()=>`<header class="intro"><p>${Sd("lab")}</p></header>`,essays:()=>`<header class="intro"><p>${Sd("essays")}</p></header><div id="list">${ii.map(n=>`<a href="${nn(n.id)}"><b>${n.title}</b><span>${n.teaser}</span></a>`).join("")}</div>`,about:()=>`<div class="who"><img src="${nn("")}app/img/krish.webp" width="1000" height="1250" alt="Krish Sharma" decoding="async"><div><p class="hello">${$h.lead}</p><div class="text">${$h.text.map(n=>`<p>${n}</p>`).join("")}</div></div></div><dl id="jobs" class="rows">${bd.map(([n,e,t])=>`<div><dt>${n}</dt><dd>${e}</dd><dd>${t}</dd></div>`).join("")}</dl><details id="more"><summary>Earlier companies, awards and projects</summary><dl id="past" class="rows">${ry(wd)}</dl></details><footer id="contact"><a class="mail" href="mailto:${$l.mail}">${$l.mail}</a><nav aria-label="Profiles">${$l.links.map(([n,e])=>zr(n,e)).join("")}</nav></footer>`};function Ad(n){let e=ii[(ii.indexOf(n)+1)%ii.length];return`<p class="up">${zr("All essays",nn("essays"))}</p><h1>${n.title}</h1><div class="read"><nav class="index" aria-label="Essays">${ii.map(t=>`<a href="${nn(t.id)}"${t===n?' aria-current="page"':""}>${t.title}</a>`).join("")}</nav><div class="text"><p class="date">${n.date}</p>${n.text.map(t=>`<p>${t}</p>`).join("")}</div></div><a class="next" href="${nn(e.id)}" aria-label="Next: ${e.title}"><b>${e.title}</b><span>${e.teaser}</span></a>`}var Zh={liquid:"Black",mercury:"Mercury",night:"Night"};function Rd(n,{reduced:e,touch:t,cards:i,look:s,start:r=0,onstep:a,onlook:o,upright:c,low:l,tools:f}){n.innerHTML=`<canvas id="sea" aria-hidden="true"></canvas>${i.map((j,fe)=>Td(j,fe)).join("")}<button class="down">Scroll</button>`,f.insertAdjacentHTML("beforeend",`<div class="mats" role="group" aria-label="Finish of the liquid">${Object.keys(Zh).map(j=>`<button data-mat="${j}" aria-label="${Zh[j]}" title="${Zh[j]}"></button>`).join("")}</div>`);let d=[...n.querySelectorAll(".scene")],u=[...f.querySelectorAll(".mats button")],m=n.querySelector(".down"),y=i.length-1,P=-1,v=null,h=!0,M=!1,A=1,w=1,R=0;function C(j){A=n.clientWidth,w=n.clientHeight;let fe=d[Math.max(0,P)].querySelector(".huge"),ve=fe.offsetTop+fe.offsetHeight*.93,Se=h?0:parseFloat(getComputedStyle(n).scrollMarginTop)||0;v?.frame(0,ve-Se,A,Math.max(120,w-ve),j),v?.view.room(Math.max(90,d[Math.max(0,P)].querySelector(".foot").offsetTop-14-ve))}let I=0,b=0,g=(j=0)=>{clearTimeout(I),v?.view.words(null),I=setTimeout(()=>v?.view.words(d[P].querySelector(".huge")),j)};function T(j){s=j;for(let fe of u)fe.setAttribute("aria-pressed",fe.dataset.mat===j);o(j),v?.view.tone(j)}function S(){if(v)return;let j=n.querySelector("canvas"),fe=Math.max(0,P),ve=new Image;ve.onload=()=>{v||fe!==Math.max(0,P)||(j.style.backgroundImage=`url("${ve.src}")`,j.classList.add("ready"),n.classList.add("still"))},ve.src=new URL(`still/${c()?"p":"w"}${fe}.webp`,import.meta.url).href}function x(){let j=n.querySelector("canvas"),fe=j.cloneNode();fe.classList.remove("ready"),v?.dispose(),j.replaceWith(fe);try{v=xd(fe,{reduced:e,look:s,start:Math.max(0,P)})}catch(Se){console.warn("No 3D graphics here, so the page is words only.",Se.message),v=null}if(n.classList.toggle("flat",!v),f.classList.toggle("flat",!v),!v)return s!=="liquid"&&T("liquid"),S();v.show(Math.max(0,P)),C(!0),v.visible(_),v.start(),g(300);let ve=()=>{v&&(v.state.ready?requestAnimationFrame(()=>requestAnimationFrame(()=>fe.classList.add("ready"))):setTimeout(ve,40))};ve()}function E(j,fe){if(j=Math.max(0,Math.min(y,j)),j===P)return!1;let ve=j<P;return P=j,n.dataset.at=j,n.classList.toggle("back",ve),n.classList.toggle("quick",!!fe),d.forEach((Se,me)=>{Se.classList.toggle("on",me===j),Se.classList.toggle("past",me<j),Se.inert=me!==j}),m.classList.toggle("on",!j),m.tabIndex=j?-1:0,v?v.show(j):M&&S(),C(),g(fe?60:900),a(j),!0}let p=j=>E(P+j),_=!0,L=0,D=0,N=0,F=0,O=j=>{if(!h||j.ctrlKey)return;j.preventDefault();let fe=performance.now(),ve=j.deltaMode===1?j.deltaY*32:j.deltaMode===2?j.deltaY*w:j.deltaY,Se=Math.abs(ve),me=fe-D>140,Ze=Se>F*1.35+3,Ve=Se>=60&&Math.abs(Se-F)<.5;if(D=fe,F=Se,fe-N<620){L=0;return}if(me&&(L=0),!me&&!Ze&&!Ve&&!L||(L+=ve,Math.abs(L)<28))return;let Y=Math.sign(L);L=0,p(Y)&&(N=fe)},k=j=>v?.mouse(j.clientX/A*2-1,j.clientY/w*2-1,_),W=null,V=0,G=0,q=!1,X=()=>{clearTimeout(G),V=performance.now(),v?.drop(!0)},z=j=>{if(!V)return;let fe=j-(performance.now()-V);V=0,G=setTimeout(()=>{v?.drop(!1),v?.view.splash(0,0,.34,.035)},Math.max(0,fe))},$=j=>{q=!1;let fe=!!j.target.closest("a,button,p");!h||!j.isPrimary||j.pointerType==="mouse"&&(j.button||fe)||(W={id:j.pointerId,link:fe,x:j.clientX,y:j.clientY,done:!1,far:0},j.pointerType==="mouse"?X():fe||k(j))},Q=j=>{if(k(j),!W||j.pointerId!==W.id||j.pointerType==="mouse")return;let fe=j.clientX-W.x,ve=j.clientY-W.y;W.far=Math.max(W.far,Math.hypot(fe,ve)),!W.done&&Math.abs(ve)>36&&Math.abs(ve)>Math.abs(fe)*1.1&&(W.done=q=!0,v?.away(),p(ve<0?1:-1))},re=j=>{if(z(500),j.pointerType!=="mouse"&&v?.away(),!W)return;let fe=W;W=null,j.type==="pointerup"&&j.pointerType!=="mouse"&&fe.far<9&&!fe.link&&(X(),z(700))},ie=()=>v?.away(),ue=j=>{if(!h||j.ctrlKey||j.metaKey||j.altKey)return;let fe=j.target.closest?.("a,button");if(j.key===" "&&fe)return;let ve={ArrowDown:1,ArrowRight:1,PageDown:1," ":j.shiftKey?-1:1,ArrowUp:-1,ArrowLeft:-1,PageUp:-1}[j.key];ve?(j.preventDefault(),p(ve)):j.key==="Home"?E(0):j.key==="End"&&E(y)};n.addEventListener("wheel",O,{passive:!1}),n.addEventListener("pointerdown",$),n.addEventListener("pointermove",Q),n.addEventListener("pointerup",re),n.addEventListener("pointercancel",re),n.addEventListener("pointerleave",ie),n.addEventListener("click",j=>{q&&(q=!1,j.preventDefault())},!0),addEventListener("keydown",ue),addEventListener("blur",()=>z(0)),m.addEventListener("click",()=>p(1)),m.textContent=t?"Swipe up":"Scroll";for(let j of u)j.addEventListener("click",()=>T(j.dataset.mat));let _e=0;new ResizeObserver(()=>{C(!0),n.clientWidth!==_e&&(_e=n.clientWidth,g(120))}).observe(n),document.fonts?.ready.then(()=>{C(!0),g(60)});let ge=!1,pe=()=>{!ge||document.hidden||R>5||(ge=!1,R++,x())};return n.addEventListener("webglcontextlost",()=>{ge=!0,setTimeout(pe,250)},!0),document.addEventListener("visibilitychange",()=>setTimeout(pe,250)),E(r,!0),T(s),M=!0,x(),t||addEventListener("pointermove",j=>{h||k(j)},{passive:!0}),requestAnimationFrame(()=>n.classList.remove("quick")),{to:E,step:p,pour:T,get at(){return P},get look(){return s},set on(j){if(j!==h){if(h=j,n.inert=!j,j||v?.away(),e||!M)return C(!0),g(60);n.classList.add("shift"),clearTimeout(b),b=setTimeout(()=>n.classList.remove("shift"),1300),C(),g(1e3)}},get on(){return h},place:C,drain(j){v?.drain(j)},see(j){j!==_&&(_=j,v?.visible(j),j||v?.away())},peek:()=>({at:P,on:h,look:s,shown:_,...v?v.state:{flat:!0}})}}var Cd="float soft(vec2 p, vec2 c, vec2 h, float r){ vec2 d=abs(p-c)-h; return 1.-smoothstep(-r,r,max(d.x,d.y)); }",Pd=`vec3 room(vec3 r, float inside){ float up=max(r.z,.02), az=atan(r.y,r.x); vec2 c=r.xy/up; vec3 l=vec3(.060,.062,.070)+vec3(.70,.71,.73)*pow(1.-clamp(r.z,0.,1.),2.6); l+=vec3(1.25,1.3,1.42)*pow(clamp(1.-length((c-vec2(-.35,1.02))*vec2(.62,1.05)),0.,1.),1.6); l+=vec3(7.6,7.5,7.3)*soft(c,vec2(-.95,.62),vec2(.40,.15),.03); l+=vec3(3.2,3.3,3.5)*soft(c,vec2(1.45,.35),vec2(.13,.95),.05);
        // Tall lights at the sides, which run up every spike as one thin line
        float low=smoothstep(-.35,-.05,r.z)*(1.-smoothstep(.45,.75,r.z)); l+=low*(vec3(9.,8.9,8.7)*smoothstep(.17,.11,abs(az+2.62))+vec3(5.,5.2,5.6)*smoothstep(.12,.07,abs(az+.42))); vec3 below=mix(vec3(.62,.61,.60),vec3(.035,.037,.042),inside); return mix(below+l*low*.6,l,smoothstep(-.10,.06,r.z)); }`;var ay=Uint16Array.from({length:257},(n,e)=>Qn.toHalfFloat(e/256)),oy=Uint16Array.from({length:1024},(n,e)=>Qn.toHalfFloat(e/1024/256)),Hr=null,Jl=0;function Jh(){if(Hr||Jl>4)return Hr;Jl++;try{let n=document.createElement("canvas"),e=new gs({canvas:n,alpha:!0,antialias:!1});e.setPixelRatio(1),e.setClearColor(0,0),e.setScissorTest(!0);let t={T:{value:null},size:{value:new Qe},deep:{value:20},lo:{value:.2},hi:{value:.6},unit:{value:12},m:{value:new Et(-1e4,0,1,0)},far:{value:10},t:{value:0},cell:{value:1}},i=new Rt({depthTest:!1,depthWrite:!1,blending:Vt,uniforms:t,vertexShader:"varying vec2 q; void main(){ q=vec2(uv.x,1.-uv.y); gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:`precision highp float; varying vec2 q; uniform sampler2D T; uniform vec2 size; uniform vec4 m; uniform float deep,lo,hi,unit,far,t,cell; ${Xs} ${Cd} ${Pd}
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
        gl_FragColor=vec4(c*a+vec3(.05,.05,.07)*s*(1.-a),a+s*(1.-a)); }`}),s=new Gt,r=new ft(new Yt(2,2),i);r.frustumCulled=!1,s.add(r),Hr={canvas:n,r:e,u:t,scene:s,cam:new ti,w:0,h:0,n:0},n.addEventListener("webglcontextlost",a=>{a.preventDefault(),Hr=null})}catch{Jl=9,Hr=null}return Hr}var Zl=0;function Ld(){let n=Jh();if(!n||Zl>1)return!0;if(!Zl){Zl=1;let e=()=>{Zl=2};n.r.compileAsync(n.scene,n.cam).then(e,e),setTimeout(e,4e3)}return!1}var Id=new WeakMap;function ys(n,e){if(matchMedia("(prefers-reduced-motion: reduce)").matches)return!0;let t=Id.get(e[0][0]);if(t)return t.done;let i={done:!1},s=()=>{i.done=!0};return Id.set(e[0][0],i),Promise.all(e.map(([r,a])=>(n.r.setRenderTarget(a),n.r.compileAsync(r,n.cam)))).then(s,s),n.r.setRenderTarget(null),!1}function si(n,e){let t=new Uint16Array(n*e*2),i=new ei(t,n,e,Ci,Ct);i.minFilter=i.magFilter=gt;let s=new Float32Array(n*e),r=null;return{v:s,nx:n,ny:e,paint(a,o,c,l,f,d,{deep:u=20,lo:m=.2,hi:y=.6,unit:P=14,magnet:v=null,far:h=10,t:M=0}={}){let A=Jh(),w=Math.round(l*d),R=Math.round(f*d);if(!w||!R)return;if(!A){r||=Object.assign(document.createElement("canvas"),{width:n,height:e});let I=r.getContext("2d"),b=I.createImageData(n,e);for(let g=0;g<s.length;g++)b.data[g*4+3]=255*Math.max(0,Math.min(1,(s[g]-m)/(y-m)*2));I.putImageData(b,0,0),a.drawImage(r,o,c,l,f);return}for(let I=0;I<s.length;I++){let b=s[I]<=0?0:s[I]>=1?255.999:s[I]*256,g=b|0;t[I*2]=ay[g],t[I*2+1]=oy[(b-g)*1024|0]}i.needsUpdate=!0,(w+2>A.w||R+2>A.h)&&(A.w=Math.max(A.w,w+2),A.h=Math.max(A.h,R+2),A.r.setSize(A.w,A.h,!1));let C=A.u;C.T.value=i,C.size.value.set(w,R),C.deep.value=u*d,C.lo.value=m,C.hi.value=y,C.unit.value=P,C.far.value=h*d,C.t.value=M,C.cell.value=w/n,v?C.m.value.set((v[0]-o)*d,(v[1]-c)*d,v[2]*d,v[3]):C.m.value.set(-1e4,0,1,0),A.r.setViewport(0,0,w,R),A.r.setScissor(0,0,w+2,R+2),A.r.clear(),A.r.render(A.scene,A.cam),++A.n>600&&(Jl=0),a.drawImage(A.canvas,0,A.h-R,w,R,o,c,l,f)},dispose(){i.dispose()}}}function Li(n,e){let t=Jh();return t?((n+2>t.w||e+2>t.h)&&(t.w=Math.max(t.w,n+2),t.h=Math.max(t.h,e+2),t.r.setSize(t.w,t.h,!1)),t):null}function Di(n,e,t,i,s,r,a,o,c){n.r.setRenderTarget(null),n.r.setViewport(0,0,i,s),n.r.setScissor(0,0,i+2,s+2),n.r.clear(),n.r.render(e,n.cam),t.drawImage(n.canvas,0,n.h-s,i,s,r,a,o,c)}var Mt="#0b0c0d",Dt="#0b0c0d",Yi="#6a6e72";var le=(n,e=0,t=1)=>n<e?e:n>t?t:n,it=(n,e,t)=>n+(e-n)*t,rn=(n,e,t)=>(t=le((t-n)/(e-n)),t*t*(3-2*t)),It=n=>()=>{n=n+1831565813|0;let e=Math.imul(n^n>>>15,1|n);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296},yn=n=>Math.sqrt(-2*Math.log(n()||1e-9))*Math.cos(6.2831853*n()),ly=n=>Math.pow(le(n*(2.51*n+.03)/(n*(2.43*n+.59)+.14)),.45454545454545453)*255,Dd=(n,e,t,i,s,r,a)=>1-rn(-a,a,Math.max(Math.abs(n-t)-s,Math.abs(e-i)-r)),Vr=n=>n,Fd=n=>n<.8?.46*n/.8:.46+.54*Math.pow((n-.8)/.2,1.7),Kh=n=>n<.74?.05*n:.037+.963*Math.pow((n-.74)/.26,1.5),cy={black:[[.005,.005,.006],1.9,[1,1,1],0,Vr,1,0],steel:[[.02,.02,.022],1,[.8,.805,.815],1,Vr,1,0],pearl:[[1.23,1.21,1.18],.9,[1,1,1],0,Vr,1,.7],stone:[[.1,.103,.108],1.3,[1,1,1],0,Vr,1.4,0],lamp:[[2.3,2.3,2.3],.6,[1,1,1],0,Vr,1,0,1],slate:[[.0075,.0078,.0085],1.35,[1,1,1],0,Fd,7,0],shell:[[1.33,1.31,1.28],.6,[1,1,1],0,Fd,4,1],chalk:[[1.3,1.29,1.27],.6,[1,1,1],0,Kh,2,.6],disc:[[.006,.006,.007],1.9,[1,1,1],0,Kh,2,0],plate:[[.02,.02,.022],1,[.8,.805,.815],1,Kh,1,0]},$i={},Nd=[.75,.5,.36];function hy(n,e){let t=e>250?512:e>120?256:e>60?128:64,i=n+t;if($i[i])return $i[i];let s=document.createElement("canvas");s.width=s.height=t;let r=s.getContext("2d"),a=r.createImageData(t,t),o=a.data,[c,l,f,d,u,m,y,P]=cy[n];for(let v=0;v<t;v++)for(let h=0;h<t;h++){let M=(h+.5)/t*2-1,A=1-(v+.5)/t*2,w=Math.hypot(M,A),R=le((1-w)*t/2);if(!R)continue;let C=u(Math.min(w,1))/(w||1),I=M*C,b=A*C,g=Math.sqrt(Math.max(0,1-I*I-b*b)),T=u===Vr?0:.16,S=2*g*I+M*T,x=2*g*b+A*T,E=2*g*g-1,p=Math.max(E,.02),_=S/p,L=x/p,D=.055+.945*Math.pow(1-g,5),N=rn(-.35,.35,E),F=.05+.1*rn(.88,1,w),O=.05+.16*Math.pow(1-le(E),2.6)+1.3*Math.pow(le(1-Math.hypot((_+.35)*.62,(L-1.02)*1.05)),1.6)+7.6*Dd(_,L,-.95,.62,.4,.15,.03*m)/Math.sqrt(m)+3.2*Dd(_,L,1.45,.35,.13,.95,.05*m)/Math.sqrt(m);if(O=it(F,O,N),d){let G=-.55*I+.75*b;O=it(.1,.8,rn(-.62,.5,G))+.34*rn(.8,.98,w)*rn(.25,-.7,G),O+=2.6*rn(.3,0,Math.hypot(I+.34,(b-.42)*1.25)),O*=it(1,.55,rn(.92,1,w)*rn(-.2,.6,G))}let k=(-.5*I+.6*b+.9*g)/1.19,W=(v*t+h)*4,V=y?1-.045*y*(.5+.5*Math.sin(A*34+Math.sin(M*3+A*2)*2.2))*rn(1,.5,w):1;for(let G=0;G<3;G++)o[W+G]=ly(c[G]*V*(P?.55+1.5*g*g:y?.16+.98*le((k+Nd[G]*y)/(1+Nd[G]*y)):.42+.66*Math.max(0,k))+O*(d?.92:D*l)*f[G]);o[W+3]=R*255}return r.putImageData(a,0,0),$i[i]=s}function uy(){if($i.shade)return $i.shade;let n=document.createElement("canvas");n.width=n.height=128;let e=n.getContext("2d"),t=e.createRadialGradient(64,64,0,64,64,64);for(let[i,s]of[[0,.42],[.35,.3],[.6,.13],[.8,.035],[1,0]])t.addColorStop(i,`rgba(12,13,18,${s})`);return e.fillStyle=t,e.fillRect(0,0,128,128),$i.shade=n}function Ft(n,e,t,i,s,r=0){let a=s*(1.75+r*.5),o=s*(.42+r);n.drawImage(uy(),t+o*.75-a,i+o-a,a*2,a*2),Kt(n,e,t,i,s)}var Kt=(n,e,t,i,s)=>n.drawImage(hy(e,s*2*Math.abs(n.getTransform().a)),t-s,i-s,s*2,s*2);function Ud(n,e,t,i){if(!$i.spill){let r=document.createElement("canvas"),a=It(9);r.width=r.height=256;let o=r.getContext("2d"),c=o.createImageData(256,256);for(let l=0;l<256*256;l++){let f=Math.hypot(l%256+.5-128,(l/256|0)+.5-128)/128,d=f<1?.62*(1/(1+42*f*f)-1/43)*(1-f*f):0;c.data[l*4]=c.data[l*4+1]=c.data[l*4+2]=255,c.data[l*4+3]=d*255+(d?a()*1.6-.3:0)}o.putImageData(c,0,0),$i.spill=r}n.drawImage($i.spill,e-i,t-i,i*2,i*2)}function _s(n,e,t,i,s,r,a=Mt){n.lineCap="round",n.strokeStyle=a,n.lineWidth=r,n.beginPath(),n.moveTo(e,t),n.lineTo(i,s),n.stroke(),n.strokeStyle="rgba(255,255,255,.34)",n.lineWidth=r*.16;let o=r*.2;n.beginPath(),n.moveTo(e-o,t-o),n.lineTo(i-o,s-o),n.stroke()}function _i(n,e,t,i){if(!(e.length<2)){n.strokeStyle=t,n.lineWidth=i,n.lineJoin=n.lineCap="round",n.beginPath(),n.moveTo(e[0][0],e[0][1]);for(let s=1;s<e.length;s++)n.lineTo(e[s][0],e[s][1]);n.stroke()}}var en=(n,e,t,i,s,r=Yi,a="left")=>{n.font=`400 ${s}px "Inter Tight",system-ui,sans-serif`,n.fillStyle=r,n.textAlign=a,n.textBaseline="alphabetic",n.fillText(e,t,i)};var Ys=13;function kd(n){let e=1,t=1,i=1,s=5,r=3,a=60,o=0,c=0,l=[],f=null,d=null,u=[],m=null,y=0,P=0,v=0,h=0,M=[],A=[0,0],w=n.preview?4:2,R=0,C=0,I=!1;function b(){let x=e>=t*.92,[E,p]=n.preview?[4,4]:[[4,3],[6,4],[7,4],[8,5],[9,6]][Math.min(y,4)];[s,r]=x?[E,p]:[p,E];let _=It(w+y*31),L=new Set,D=new Set([0]),N=[0],F={0:-1},O=(k,W)=>W*s+k;for(;N.length;){let k=N[N.length-1],W=k%s,V=k/s|0,G=[[1,0],[-1,0],[0,1],[0,-1]].map(([$,Q])=>[W+$,V+Q]).filter(([$,Q])=>$>=0&&Q>=0&&$<s&&Q<r&&!D.has(O($,Q)));if(!G.length){N.pop();continue}let[q,X]=G[_()*G.length|0],z=O(q,X);D.add(z),F[z]=k,L.add(Math.min(k,z)+":"+Math.max(k,z)),N.push(z)}M=[];for(let k=s*r-1;k>=0;k=F[k])M.unshift([k%s+.5,(k/s|0)+.5]);l=[[0,0,s,0],[0,r,s,r],[0,0,0,r],[s,0,s,r]];for(let k=0;k<r;k++)for(let W=0;W<s;W++)W<s-1&&!L.has(O(W,k)+":"+O(W+1,k))&&l.push([W+1,k,W+1,k+1]),k<r-1&&!L.has(O(W,k)+":"+O(W,k+1))&&l.push([W,k+1,W+1,k+1]);u=Array.from({length:21},(k,W)=>{let V=W*2.4,G=.075*Math.sqrt(W);return{x:.5+Math.cos(V)*G,y:.5+Math.sin(V)*G,vx:0,vy:0}}),d?.dispose(),d=si(s*Ys,r*Ys),m=null,h=0,R=0,C=0,g()}function g(){let x=n.preview,E=x?0:t>e?130:66,p=x?0:56;a=Math.min((e-(x?0:24)*2)/(s+(x?.55:.2)),(t-E-p)/(r+(x?.55:.2)),190),o=(e-a*s)/2,c=E+(t-E-p-a*r)/2,f=document.createElement("canvas"),f.width=e*i,f.height=t*i;let L=f.getContext("2d");L.setTransform(i*a,0,0,i*a,o*i,c*i),L.lineCap="round",L.lineWidth=.13;for(let[D,N,F,O]of[["rgba(12,13,18,.26)",.16,.06,.085],["rgba(12,13,18,.16)",.03,.012,.018]]){L.shadowColor=D,L.shadowBlur=N*a*i,L.shadowOffsetX=F*a*i,L.shadowOffsetY=O*a*i,L.strokeStyle="#fdfdfc",L.beginPath();for(let[k,W,V,G]of l)L.moveTo(k,W),L.lineTo(V,G);L.stroke()}}function T(x){let p=x/3;for(let _=0;_<3;_++){for(let L of u){let D=0,N=0;if(m){let F=m[0]-L.x,O=m[1]-L.y,k=Math.hypot(F,O)||1e-6,W=15/(1+(k/.75)**2)*Math.min(1,k/.16);D=F/k*W,N=O/k*W}for(let F of u){if(L===F)continue;let O=F.x-L.x,k=F.y-L.y,W=Math.hypot(O,k)||1e-6;if(W<.42){let V=W<.135?-(.135-W)*330:(1-(W-.135)/.285)*2.7;D+=O/W*V,N+=k/W*V}}L.vx=(L.vx+D*p)*Math.exp(-6.5*p),L.vy=(L.vy+N*p)*Math.exp(-6.5*p)}for(let L of u){L.x+=L.vx*p,L.y+=L.vy*p;for(let[D,N,F,O]of l){let k=F-D,W=O-N,V=le(((L.x-D)*k+(L.y-N)*W)/(k*k+W*W)),G=L.x-D-k*V,q=L.y-N-W*V,X=Math.hypot(G,q)||1e-6,z=.165;if(X<z){L.x+=G/X*(z-X),L.y+=q/X*(z-X);let $=(L.vx*G+L.vy*q)/X;$<0&&(L.vx-=$*G/X,L.vy-=$*q/X)}}L.x=le(L.x,.16,s-.16),L.y=le(L.y,.16,r-.16)}}}let S=()=>{let x=0,E=0;for(let p of u)x+=p.x,E+=p.y;return[x/u.length,E/u.length]};return{size(x,E,p){let _=!l.length||x>=E*.92!=e>=t*.92;e=x,t=E,i=p,_?b():g()},step(x){if(v+=x,n.preview){let[E,p]=S();C<M.length-1&&Math.hypot(M[C][0]-E,M[C][1]-p)<.36&&C++;let _=M[C];m||=[E,p];let L=Math.hypot(_[0]-m[0],_[1]-m[1])||1;m[0]+=(_[0]-m[0])/L*Math.min(L,x*1.25),m[1]+=(_[1]-m[1])/L*Math.min(L,x*1.25)}else(A[0]||A[1])&&(m||=S(),m[0]=le(m[0]+A[0]*x*2.6,0,s),m[1]=le(m[1]+A[1]*x*2.6,0,r),I=!0);R+=((m?1:0)-R)*(1-Math.exp(-7*x)),h?(h+=x,m=[s-.5,r-.5],n.preview&&h>1.8&&(y=(y+1)%5,b())):I&&(P+=x),T(x),!h&&u.filter(E=>Math.hypot(E.x-s+.5,E.y-r+.5)<.42).length>=u.length-1&&(h=.001,n.preview||(I=!1,n.tell?.(`${P.toFixed(1)} seconds. Tap for ${y<4?"a bigger maze":"another maze"}`,1e5)))},draw(x){let E=o+(s-.5)*a,p=c+(r-.5)*a;x.strokeStyle=Dt,x.lineWidth=a*.045,x.beginPath(),x.arc(E,p,a*(.3+.012*Math.sin(v*3)),0,7),x.stroke();let _=d.v,L=d.nx,D=d.ny;_.fill(0);let N=.105,F=Math.ceil(N*3*Ys);for(let k of u){let W=k.x*Ys-.5,V=k.y*Ys-.5,G=Math.round(W),q=Math.round(V);for(let X=Math.max(0,q-F);X<=Math.min(D-1,q+F);X++)for(let z=Math.max(0,G-F);z<=Math.min(L-1,G+F);z++){let $=((z-W)**2+(X-V)**2)/(Ys*Ys);_[X*L+z]+=Math.exp(-$/(N*N))}}for(let k=0;k<_.length;k++)_[k]&&(_[k]=_[k]/(_[k]+1.7));let O=m&&[o+m[0]*a,c+m[1]*a,a*.36,R];d.paint(x,o,c,a*s,a*r,i,{deep:a*.27,lo:.3,hi:.86,unit:13,magnet:O,far:a*.1,t:v*.5}),x.drawImage(f,0,0,e,t),O&&!h&&!n.preview&&(x.strokeStyle="rgba(11,12,13,.45)",x.lineWidth=1.2,x.beginPath(),x.arc(O[0],O[1],15,0,7),x.stroke())},down(x,E){if(h){h>.5&&(y++,y>4&&(w+=7),P=0,b(),n.tell?.("",0));return}I=!0,m=[(x-o)/a,(E-c)/a]},move(x,E){h||(m=[(x-o)/a,(E-c)/a],Math.hypot(m[0]-.5,m[1]-.5)<1.2&&(I=!0))},up(){n.touch&&!h&&(m=null)},out(){h||(m=null)},key(x,E){let p={ArrowLeft:[0,-1],ArrowRight:[0,1],ArrowUp:[1,-1],ArrowDown:[1,1]}[x];p&&(A[p[0]]=E?p[1]:0),E&&h&&(x==="Enter"||x===" ")&&this.down(0,0)},read:()=>[P.toFixed(1),"seconds"],restart(){P=0,I=!1,b()},dispose(){d?.dispose()},peek:()=>({level:y,won:h,t:P,at:S().map(x=>+x.toFixed(2)),C:s,R:r,route:M}),lead(x,E){m=[x,E],I=!0}}}var Gr=1/90,jh=8.6;function Od(n){let e=1,t=1,i=1,s=10,r=10,a=1,o=0,c=n.preview?11:3,l=[],f=[0,0],d=[0,0],u=null,m=[],y=null,P=null,v=0,h=0,M=null,A=0,w=0,R=[0,5];function C(p,_,L){let D=f[0],N=f[1],F=L?[[D,N]]:null;for(let O=0;O<640;O++){[D,N,p,_]=I(D,N,p,_),L&&O%3===0&&F.push([D,N]);let k=b(D,N);if(k)return L&&F.push([D,N]),{hit:k===1,t:O*Gr,path:F}}return{hit:!1,t:9,path:F}}function I(p,_,L,D){let N=0,F=0;for(let O of l){let k=O.x-p,W=O.y-_,V=k*k+W*W,G=O.m/(V*Math.sqrt(V));N+=k*G,F+=W*G}return L+=N*Gr,D+=F*Gr,[p+L*Gr,_+D*Gr,L,D]}function b(p,_){if((p-d[0])**2+(_-d[1])**2<.2)return 1;for(let L of l)if((p-L.x)**2+(_-L.y)**2<(L.r+.08)**2)return 2;return p<-5||_<-5||p>s+5||_>r+5?3:0}function g(){let p=s>=r,_=Math.min(4,1+(o+1>>1));for(let L=0;L<60;L++){let D=It(c++),N=n.preview?.5:.24+D()*.5,F=.22+D()*.5;f=p?[s*.13,r*N]:[s*N,r*.8],d=p?[s*.87,r*F]:[s*F,r*.24],l=[];for(let k=0;k<_*12&&l.length<_;k++){let W=l.length?.22+D()*.6:.42+D()*.16,V=l.length?(D()-.5)*6:(D()-.5)*.7,G=d[0]-f[0],q=d[1]-f[1],X=Math.hypot(G,q),z=.55+D()*.62,$=f[0]+G*W-q/X*V,Q=f[1]+q*W+G/X*V;$<z+.4||Q<z+.9||$>s-z-.4||Q>r-z-.9||l.some(re=>Math.hypot(re.x-$,re.y-Q)<re.r+z+.7)||Math.hypot($-f[0],Q-f[1])<z+1.1||Math.hypot($-d[0],Q-d[1])<z+.9||l.push({x:$,y:Q,r:z,m:z*z*17})}if(l.length<_)continue;let O=0;u=null;for(let k=4.4;k<jh;k+=.95)for(let W=0;W<90;W++){let V=W/90*6.2831853,G=C(Math.cos(V)*k,Math.sin(V)*k);G.hit&&(O++,(!u||G.t>u.t)&&(u={t:G.t,q:V,s:k}))}if(O>2&&O<30&&u.t>1.4)break}u||={q:0,s:6},R=[Math.atan2(d[1]-f[1],d[0]-f[0]),6],m=[],y=null,h=0,A=n.preview?.7:0,M=null,n.preview&&T()}function T(){let p=document.createElement("canvas");p.width=e*a,p.height=t*a;let _=p.getContext("2d");_.scale(a*i,a*i);let L=[];for(let D=0;D<150;D++){let N=u.q+D/150*6.2831853,F=C(Math.cos(N)*u.s,Math.sin(N)*u.s,!0);F.hit?L.push(F.path):_i(_,F.path,"rgba(11,12,13,.15)",.9/i)}for(let D of L)_i(_,D,Dt,1.4/i);M=p}function S(p,_){y={x:f[0],y:f[1],vx:p,vy:_,path:[[...f]],n:0},v++}let x=()=>{o++,v=0,g(),n.tell?.("Drag back and let go",3500)},E=()=>{let p=P[0]-P[2],_=P[1]-P[3],L=Math.hypot(p,_)||1e-6,D=Math.min(jh,L*3.1);return[p/L*D,_/L*D,L]};return{size(p,_,L){let D=!l.length||Math.abs(p/_-e/t)>.02;e=p,t=_,a=L,i=Math.min(e,t)/(n.preview?8.4:e>700?10:8.4),s=e/i,r=t/i,D?g():M&&T()},step(p){if(w+=p,h){h+=p,n.preview&&h>2.2&&(o=(o+1)%6,g());return}if(n.preview&&!y&&(A-=p)<0&&S(Math.cos(u.q)*u.s,Math.sin(u.q)*u.s),!!y)for(let _=0;_<Math.round(p/Gr*1.15)+1;_++){[y.x,y.y,y.vx,y.vy]=I(y.x,y.y,y.vx,y.vy),y.n++%3===0&&y.path.push([y.x,y.y]);let L=b(y.x,y.y);if(L||y.n>1500){y.path.push([y.x,y.y]),m.push(y.path),m.length>14&&m.shift(),L===1?(h=.001,n.preview||(T(),n.tell?.(`${v===1?"First shot":v+" shots"}. Tap for the next one`,9e3))):n.preview&&(A=.8),y=null;break}}},draw(p){M&&(p.globalAlpha=n.preview?1:le(h*1.6),p.drawImage(M,0,0,e,t),p.globalAlpha=1),p.save(),p.scale(i,i);let _=1.2/i;m.forEach((D,N)=>_i(p,D,h&&N===m.length-1?Dt:`rgba(11,12,13,${n.preview?0:.1+.22*(N+1)/m.length})`,h&&N===m.length-1?2.2/i:_)),y&&_i(p,y.path,Mt,1.6/i);for(let D of l)Ft(p,"black",D.x,D.y,D.r);let L=.4+.05*Math.sin(w*3);if(p.strokeStyle=Dt,p.lineWidth=_,p.beginPath(),p.arc(d[0],d[1],L,0,7),p.stroke(),Ft(p,"steel",d[0],d[1],.2),P){let[D,N,F]=E(),O=f[0],k=f[1],W=D,V=N;p.fillStyle=Mt;for(let q=0;q<80;q++)[O,k,W,V]=I(O,k,W,V),q%6===5&&(p.globalAlpha=1-q/90,p.beginPath(),p.arc(O,k,.045,0,7),p.fill());p.globalAlpha=1;let G=Math.min(1,2.8/F);_i(p,[f,[f[0]-(P[0]-P[2])*G,f[1]-(P[1]-P[3])*G]],Mt,1.4/i),Ft(p,"steel",f[0]-(P[0]-P[2])*G,f[1]-(P[1]-P[3])*G,.17)}else y||Ft(p,"steel",f[0],f[1],.17);p.strokeStyle="rgba(11,12,13,.35)",p.lineWidth=_,p.beginPath(),p.arc(f[0],f[1],.32,0,7),p.stroke(),y&&Kt(p,"steel",y.x,y.y,.17),p.restore()},down(p,_){if(h)return x();y||(P=[p/i,_/i,p/i,_/i])},move(p,_){P&&(P[2]=p/i,P[3]=_/i)},up(){if(!P)return;let[p,_,L]=E();P=null,L>.3&&S(p,_)},key(p,_){if(_){if(h){(p==="Enter"||p===" ")&&x();return}if(!y){if(p==="Enter"||p===" ")return P=null,S(Math.cos(R[0])*R[1],Math.sin(R[0])*R[1]);if(p==="ArrowLeft"&&(R[0]-=.05),p==="ArrowRight"&&(R[0]+=.05),p==="ArrowUp"&&(R[1]=Math.min(jh,R[1]+.2)),p==="ArrowDown"&&(R[1]=Math.max(2,R[1]-.2)),p.startsWith("Arrow")){let L=R[1]/3.1;P=[Math.cos(R[0])*L,Math.sin(R[0])*L,0,0]}}}},read:()=>[v,v===1?"shot":"shots"],restart(){o=0,v=0,c=3+Math.floor(w*7),g()},peek:()=>({level:o,shots:v,won:h,best:u,planets:l.length}),win(){S(Math.cos(u.q)*u.s,Math.sin(u.q)*u.s)}}}var ai=7,oi=6,ri=(n,e)=>n*oi+e;function Bd(n,e,t){let i=n[ri(e,t)];for(let[s,r]of[[1,0],[0,1],[1,1],[1,-1]]){let a=1,o=[[e,t]];for(let c of[1,-1])for(let l=1;l<4;l++){let f=e+s*l*c,d=t+r*l*c;if(f<0||d<0||f>=ai||d>=oi||n[ri(f,d)]!==i)break;a++,o.push([f,d])}if(a>3)return o}return null}function fy(n,e,t=Math.random){let i={n:0,w:0,kids:null,c:-1},s=new Int8Array(42),r=new Int8Array(ai),a=0,o=d=>{d.kids=[];for(let u=0;u<ai;u++)r[u]<oi&&d.kids.push({n:0,w:0,kids:null,c:u,over:0})};function c(){s.set(n);for(let v=0;v<ai;v++){let h=0;for(;h<oi&&s[ri(v,h)];)h++;r[v]=h}let d=i,u=e,m=0,y=[i];for(;d.kids||o(d),!!d.kids.length;){let v=null,h=-1e9,M=Math.log(d.n+1);for(let A of d.kids){let w=A.n?A.w/A.n+1.15*Math.sqrt(M/A.n):1e3+t();w>h&&(h=w,v=A)}if(s[ri(v.c,r[v.c])]=u,r[v.c]++,y.push(v),v.over||v.n===0&&Bd(s,v.c,r[v.c]-1)){v.over=1,m=u;break}if(u=-u,v.n===0){m=l(u);break}d=v}let P=e;for(let v=0;v<y.length;v++){let h=y[v];h.n++,v&&(h.w+=m===P?1:m?0:.5,P=-P)}a++}function l(d){for(;;){let u=0;for(let v=0;v<ai;v++)r[v]<oi&&u++;if(!u)return 0;let m=t()*u|0,y=0;for(;!(r[y]<oi&&m--===0);y++);s[ri(y,r[y])]=d;let P=r[y]++;if(f(y,P,d))return d;d=-d}}function f(d,u,m){if(u>2&&s[ri(d,u-1)]===m&&s[ri(d,u-2)]===m&&s[ri(d,u-3)]===m)return!0;for(let y=-1;y<2;y++){let P=1;for(let v=d+1,h=u+y;v<ai&&h>=0&&h<oi&&s[ri(v,h)]===m;v++,h+=y)P++;for(let v=d-1,h=u-y;v>=0&&h>=0&&h<oi&&s[ri(v,h)]===m;v--,h-=y)P++;if(P>3)return!0}return!1}return{run(d){for(let u=0;u<d;u++)c()},get count(){return a},share(){let d=new Float32Array(ai);for(let u of i.kids||[])d[u.c]=u.n/(i.n||1);return d},get move(){let d=null;for(let u of i.kids||[])(!d||u.n>d.n)&&(d=u);return d}}}function zd(n){let e=[500,1500,5e3,14e3,4e4],t=1,i=1,s=40,r=0,a=0,o,c,l,f,d,u,m=3,y=new Float32Array(ai),P=new Float32Array(ai),v=.5,h=0,M=0,A=0,w=0,R=!1,C=It(n.preview?21:Date.now()&65535),I=()=>{o=new Int8Array(42),c=[],l=1,f=null,u=null,P.fill(0),v=.5,A=0,h=n.preview?.5:0};I();let b=T=>{let S=0;for(;S<oi&&o[ri(T,S)];)S++;return S<oi?S:-1};function g(T,S){let x=b(T);if(x<0)return!1;o[ri(T,x)]=S,c.push({c:T,r:x,who:S,y:-1.1,v:0});let E=Bd(o,T,x);return E?u={who:S,L:E,t:0}:c.length===42&&(u={who:0,L:[],t:0}),l=-S,h=0,u&&!n.preview&&(u.who===1&&(w=Math.min(w+1,e.length-1)),n.tell?.(u.who===1?"You win. It looks further ahead next time. Tap to play again":u.who?"The computer wins. Tap to play again":"A draw. Tap to play again",9e3)),!0}return{size(T,S){t=T,i=S;let x=n.preview;s=Math.min(t/(x?8.6:8.2),i/(x?8.9:t>i?i<500?10.8:9.8:12)),r=t/2-s*3,a=x?i/2+s*2.75:i/2+s*(t>i?i<500?2.5:2.7:2.9)},step(T){M+=T;for(let _ of c){let L=oi-1-_.r;(_.y<L||_.v)&&(_.v+=46*T,_.y+=_.v*T,_.y>L&&(_.y=L,_.v=_.v>5?-_.v*.28:0))}for(let _=0;_<ai;_++)y[_]+=(P[_]-y[_])*(1-Math.exp(-9*T));if(u){u.t+=T,n.preview&&u.t>2.6&&I();return}if(!(n.preview||l===-1))return;h+=T,f||=fy(o,l,C);let x=n.preview?900:e[w],E=performance.now();for(;f.count<x*le(h/.9)&&performance.now()-E<(n.preview?1.5:9);)f.run(25);P.set(f.share()),A=f.count;let p=f.move;if(p&&l===-1&&(v=p.w/p.n),h>(n.preview?1.15:1.05)&&f.count>=x){let _=p.c;f=null,g(_,l)}},draw(T){let S=_=>a-(oi-1-_)*s,x=_=>r+_*s,E=s*.43;T.lineCap="round";for(let _=0;_<ai;_++){let L=!n.preview&&!u&&l===1&&_===m;T.strokeStyle=L?"rgba(11,12,13,.75)":"rgba(11,12,13,.26)",T.lineWidth=Math.max(1,s*.022),T.beginPath(),T.moveTo(x(_),S(0)-s*.62),T.lineTo(x(_),a+s*.62),T.stroke()}T.strokeStyle=Mt,T.lineWidth=Math.max(1,s*.03),T.beginPath(),T.moveTo(r-s*.5,a+s*.62),T.lineTo(r+s*6.5,a+s*.62),T.stroke(),!n.preview&&!u&&l===1&&b(m)>=0&&(T.globalAlpha=.38,Kt(T,"steel",x(m),S(0)-s*1.02,E),T.globalAlpha=1);for(let _ of c)u?.who&&u.t>.45&&!u.L.some(([L,D])=>L===_.c&&D===_.r)&&(T.globalAlpha=.22),Ft(T,_.who===1?"steel":"black",x(_.c),S(_.y),E),T.globalAlpha=1;let p=a+s*.62+s*.16;for(let _=0;_<ai;_++){let L=y[_];T.fillStyle=L>.02&&L===Math.max(...y)?Mt:"rgba(11,12,13,.28)",T.fillRect(x(_)-s*.2,p,s*.4,Math.max(1,L*s*(n.preview?.9:i<500?.5:.85)))}},down(T){if(R=!u,u){u.t>.5&&(I(),n.tell?.("",0));return}m=le(Math.round((T-r)/s),0,6)},move(T){m=le(Math.round((T-r)/s),0,6)},up(){R&&!u&&l===1&&g(m,1),R=!1},key(T,S){S&&(T==="ArrowLeft"&&(m=Math.max(0,m-1)),T==="ArrowRight"&&(m=Math.min(6,m+1)),(T==="Enter"||T===" "||T==="ArrowDown")&&(u?I():l===1&&g(m,1)))},read:()=>[`${Math.round(v*100)}%`,A?`chance it wins, after trying ${A.toLocaleString("en-US")} games`:"chance it wins"],restart:I,peek:()=>({drops:c.length,turn:l,over:u?.who,looked:A,level:w})}}var Ql=9.8,Ia=.62,La=.62,Hd=.6,Kl=.6;function dy(n,e){let[,,t,i,s,r]=n,a=Math.cos(t-s),o=Math.sin(t-s),c=(Hd+Kl)*Ia,l=Kl*La*a,f=Ia*a,d=La,u=-Kl*La*r*r*o+(Hd+Kl)*(Ql*Math.sin(t)-e*Math.cos(t)),m=Ia*i*i*o+Ql*Math.sin(s)-e*Math.cos(s),y=c*d-l*f;return[(u*d-l*m)/y,(c*m-f*u)/y]}var Vd=(n,e)=>{let[t,i]=dy(n,e);return[n[1],e,n[3],t-n[3]*.05,n[5],i-n[5]*.05]},jl=(n,e,t)=>{let i=Vd(n,e),s=n.map((a,o)=>a+i[o]*t/2),r=Vd(s,e);return n.map((a,o)=>a+r[o]*t)},Qh=null;function py(){if(Qh)return Qh;let n=1/120,e=[0,0,0,0,0,0],t=1e-4,i=e.map(()=>e.slice()),s=[6,.6,30,1,30,1],r=.012;for(let d=0;d<6;d++){let u=e.slice(),m=e.slice();u[d]=t,m[d]=-t;let y=jl(u,0,n),P=jl(m,0,n);for(let v=0;v<6;v++)i[v][d]=(y[v]-P[v])/2/t}let a=jl(e,t,n).map(d=>d/t),o=(d,u)=>d.map(m=>e.map((y,P)=>m.reduce((v,h,M)=>v+h*u[M][P],0))),c=e.map((d,u)=>i.map(m=>m[u])),l=e.map((d,u)=>e.map((m,y)=>u===y?s[u]:0)),f=e;for(let d=0;d<900;d++){let u=l.map(h=>h.reduce((M,A,w)=>M+A*a[w],0)),m=r+a.reduce((h,M,A)=>h+M*u[A],0),y=o(l,i),P=e.map((h,M)=>a.reduce((A,w,R)=>A+w*y[R][M],0));f=P.map(h=>h/m);let v=o(c,y).map((h,M)=>h.map((A,w)=>A-P[M]*f[w]+(M===w?s[M]:0)));l=v.map((h,M)=>h.map((A,w)=>(A+v[w][M])/2))}return Qh=f}function Gd(n){let e=1,t=1,i=100,s,r,a=0,o=0,c=!1,l=0,f=null,d=0,u=0,m=2,y=0,P=0,v=py(),h=()=>{s={x:0,v:0,a:.03,p:0,L:1.35,down:0},r=[0,0,.03,0,-.02,0],a=0,c=n.preview,d=0,l=0,u=0,m=2.4};return h(),{size(M,A){e=M,t=A},lanes(){let M=e>t;return n.preview?[null,{cx:e/2,y:t*.74,S:e*.4,half:1}]:M?[{cx:e*.265,y:t*.76,S:Math.min(t*.4,e*.18),half:1.12},{cx:e*.735,y:t*.76,S:Math.min(t*.4,e*.18),half:1.12}]:[{cx:e/2,y:t*.85,S:Math.min(t*.235,e*.38),half:1.12},{cx:e/2,y:t*.44,S:Math.min(t*.2,e*.38),half:1.12}]},step(M){if(y+=M,d&&(d+=M),!n.preview&&!c){s.x+=(l-s.x)*(1-Math.exp(-14*M));return}d||(a+=M),m-=M,m<0&&(u=(Math.random()<.5?-1:1)*(.35+Math.min(.55,a*.012))*(n.preview?.7:1),m=1.6+Math.random()*1.8,r[5]+=u*.55,r[3]+=u*.2,s.p+=u*.34),u*=Math.exp(-3*M),P&&(l=le(l+P*M*2.6,-1.12,1.12));let A=Math.max(1,Math.round(M*240)),w=M/A,R=.26+.44*rn(0,30,a);for(let C=0;C<A;C++){let I=0;for(let b=0;b<6;b++)I-=v[b]*r[b];if(r=jl(r,le(I,-60,60),w),s.down)s.v*=1-5*w,s.p+=Ql*Math.sin(s.a)/s.L*w,Math.abs(s.a)<1.52&&(s.a+=s.p*w);else{let b=le((l-s.x)*190-s.v*25,-46,46);s.v+=b*w,s.x+=s.v*w,s.p+=(Ql*R*Math.sin(s.a)-b*Math.cos(s.a))/s.L*w-s.p*.12*w,s.a+=s.p*w}}(r.some(C=>!(Math.abs(C)<9))||Math.abs(r[2])>1.2)&&(r=[0,0,.02,0,0,0]),s.L=1.35-.75*rn(4,70,a),!n.preview&&!s.down&&Math.abs(s.a)>1.05&&(s.down=1,d=.001,o=Math.max(o,a),n.tell?.(`${a.toFixed(1)} seconds. Tap to try again`,1e5))},draw(M){let[A,w]=this.lanes(),R=p=>{M.strokeStyle="rgba(11,12,13,.8)",M.lineWidth=1,M.beginPath(),M.moveTo(p.cx-p.half*p.S*1.06,p.y),M.lineTo(p.cx+p.half*p.S*1.06,p.y),M.stroke()},C=(p,_)=>{let L=p.cx+_*p.S,D=p.S*.16;return _s(M,L-D,p.y-p.S*.08,L+D,p.y-p.S*.08,p.S*.15),[L,p.y-p.S*.1]};if(A){R(A);let[p,_]=C(A,s.x),L=s.L*A.S*.86,D=p+Math.sin(s.a)*L,N=Math.min(A.y-A.S*.1,_-Math.cos(s.a)*L);_s(M,p,_,D,N,A.S*.062),Kt(M,"steel",D,N,A.S*.135),en(M,"You",A.cx,A.y+32,17,Mt,"center")}R(w);let[I,b]=C(w,le(r[0],-1.1,1.1)),g=w.S*(n.preview?1:.98),T=I+Math.sin(r[2])*Ia*g,S=b-Math.cos(r[2])*Ia*g,x=T+Math.sin(r[4])*La*g,E=S-Math.cos(r[4])*La*g;_s(M,I,b,T,S,w.S*.062),_s(M,T,S,x,E,w.S*.062),Kt(M,"steel",T,S,w.S*.075),Kt(M,"black",x,E,w.S*.135),n.preview||en(M,"The computer",w.cx,w.y+32,17,Mt,"center")},down(M){if(d){d>.6&&(h(),c=!0,n.tell?.("",0));return}c=!0,f=M},move(M){let A=this.lanes()[0];A&&f!==null&&(l=le(l+(M-f)/A.S,-1.12,1.12)),f=M},up(){n.touch&&(f=null)},key(M,A){M==="ArrowLeft"&&(P=A?-1:0),M==="ArrowRight"&&(P=A?1:0),A&&P&&(c=!0),A&&(M===" "||M==="Enter")&&(d&&h(),c=!0)},read:()=>[a.toFixed(1),o?`seconds. Best: ${o.toFixed(1)}`:"seconds"],restart(){h()},peek:()=>({t:a,on:c,over:d,it:r.map(M=>+M.toFixed(3)),a:+s.a.toFixed(3)})}}var Zs=[-1.35,-.75,-.35,0,.35,.75,1.35],my=Zs.length+1,Da=6,eu=(my+1)*Da+(Da+1)*2,Mi=5.2,ec=46;function tc(n,e,t){let i=n.map(u=>u.slice()),s=260,r=u=>{let m=[0];for(let h=0;h<u.length;h++){let M=u[h],A=u[(h+1)%u.length];m.push(m[h]+Math.hypot(A[0]-M[0],A[1]-M[1]))}let y=m[u.length],P=[],v=0;for(let h=0;h<s;h++){let M=h/s*y;for(;m[v+1]<M;)v++;let A=(M-m[v])/(m[v+1]-m[v]||1),w=u[v],R=u[(v+1)%u.length];P.push([w[0]+(R[0]-w[0])*A,w[1]+(R[1]-w[1])*A])}return[P,y]},a;[i]=r(i);for(let u=0;u<54;u++)i=i.map((m,y)=>{let P=i[(y+s-1)%s],v=i[(y+1)%s];return[(P[0]+m[0]*2+v[0])/4,(P[1]+m[1]*2+v[1])/4]});[i,a]=r(i);let o=1.25,c=Math.ceil(e/o)+1,l=Math.ceil(t/o)+1,f=new Float32Array(c*l).fill(30),d=Math.ceil((Mi+3)/o);for(let u=0;u<s;u++){let m=i[u],y=i[(u+1)%s],P=y[0]-m[0],v=y[1]-m[1],h=P*P+v*v||1,M=Math.round(m[0]/o),A=Math.round(m[1]/o);for(let w=Math.max(0,A-d);w<=Math.min(l-1,A+d);w++)for(let R=Math.max(0,M-d);R<=Math.min(c-1,M+d);R++){let C=R*o-m[0],I=w*o-m[1],b=le((C*P+I*v)/h),g=Math.hypot(C-P*b,I-v*b);g<f[w*c+R]&&(f[w*c+R]=g)}}return{p:i,n:s,all:a,W:e,H:t,at(u,m){if(u/=o,m/=o,u<0||m<0||u>=c-1||m>=l-1)return 30;let y=u|0,P=m|0,v=u-y,h=m-P,M=P*c+y;return(f[M]*(1-v)+f[M+1]*v)*(1-h)+(f[M+c]*(1-v)+f[M+c+1]*v)*h}}}function Wd(n,e){let t=n>=e;return tc([[.1,.52],[.13,.2],[.32,.13],[.42,.34],[.54,.46],[.64,.22],[.8,.13],[.92,.32],[.86,.6],[.72,.66],[.7,.86],[.5,.87],[.4,.68],[.28,.84],[.13,.8]].map(([s,r])=>t?[s*n,r*e]:[(1-r)*n,s*e]),n,e)}var gy=n=>tc([[.12,.52],[.13,.24],[.3,.11],[.48,.2],[.62,.32],[.78,.24],[.9,.38],[.88,.66],[.76,.86],[.52,.88],[.4,.72],[.26,.78],[.15,.7]].map(([e,t])=>[e*n,t*n]),n,n);function xy(n,e,t=5,i){let s=It(t),r=new Float32Array(Da),a=new Float32Array(Zs.length),o=1,c,l=0,f=0,d=null,u=0,m=()=>Float32Array.from({length:eu},()=>yn(s)*.9),y=h=>{let M=n.p[0],A=n.p[2];return{w:h,x:M[0],y:M[1],a:Math.atan2(A[1]-M[1],A[0]-M[0]),v:6,i:0,went:0,mark:0,idle:0,out:0,feel:new Float32Array(Zs.length)}};c=Array.from({length:e},(h,M)=>y(i?.[M%i.length]||m())),d=c[0];function P(h,M){for(let g=0;g<Zs.length;g++){let T=h.a+Zs[g],S=Math.cos(T),x=Math.sin(T),E=0;for(let p=0;p<16&&E<ec;p++){let _=Mi-n.at(h.x+S*E,h.y+x*E);if(_<.3)break;E+=Math.max(.5,_*.95)}a[g]=Math.min(E,ec)/ec}h.feel.set(a);let A=h.w,w=0;for(let g=0;g<Da;g++){let T=A[w++];for(let S=0;S<Zs.length;S++)T+=A[w++]*a[S]*2.4;T+=A[w++]*h.v/30,r[g]=Math.tanh(T)}let R=A[w++],C=A[w++];for(let g=0;g<Da;g++)R+=A[w++]*r[g],C+=A[w++]*r[g];R=Math.tanh(R),C=Math.tanh(C+.4),h.v=le(h.v+((C>0?C*20:C*34)-h.v*.42)*M,0,40),h.a+=R*3.1*M*Math.min(1,h.v/7),h.x+=Math.cos(h.a)*h.v*M,h.y+=Math.sin(h.a)*h.v*M;let I=0,b=1e9;for(let g=-4;g<=7;g++){let T=n.p[(h.i+g+n.n)%n.n],S=(T[0]-h.x)**2+(T[1]-h.y)**2;S<b&&(b=S,I=g)}h.i=(h.i+I+n.n)%n.n,h.went+=I,h.went>h.mark+1?(h.mark=h.went,h.idle=0):h.idle+=M,(n.at(h.x,h.y)>Mi-.7||h.idle>2.2)&&(h.out=.001)}function v(){c.sort((w,R)=>R.went-w.went);let h=c.slice(0,Math.max(4,e*.16|0)),M=h.slice(0,Math.max(2,e*.07|0)).map(w=>w.w),A=h[0].went<n.n*.9;for(;M.length<e;){if(M.length>e*.94&&A){M.push(m());continue}let w=h[s()*s()*h.length|0].w,R=h[s()*h.length|0].w,C=new Float32Array(eu),I=s()<.4,b=s()<.5?.1:.35;for(let g=0;g<eu;g++)C[g]=(I&&s()<.5?R[g]:w[g])+(s()<.3?yn(s)*b:0);M.push(C)}o++,l=0,f=0,c=M.map(y),d=c[0]}return{step(h){l+=h;let M=0;for(let A of c){if(A.out){A.out+=h;continue}P(A,h),A.out||M++,A.went>f&&(f=A.went,A!==d&&(d.out||A.went>d.went+4)&&(d=A))}u=Math.max(u,f/n.n),(!M||l>34||f>n.n*3)&&v()},get gen(){return o},get cars(){return c},get lead(){return d},get laps(){return f/n.n},get ever(){return u},brains:h=>c.slice().sort((M,A)=>A.went-M.went).slice(0,h).map(M=>M.w)}}function qd(n){let e=1,t=1,i=1,s=160,r=100,a=null,o=null,c=null,l=1,f=null,d=n.preview?1:2,u=null,m=null,y=h=>{a=h,o=xy(a,n.preview||n.touch?36:48,7,u),P()};function P(){c=document.createElement("canvas"),c.width=e*l,c.height=t*l;let h=c.getContext("2d");h.scale(i*l,i*l),h.lineJoin=h.lineCap="round",h.beginPath(),a.p.forEach(([R,C],I)=>I?h.lineTo(R,C):h.moveTo(R,C)),h.closePath(),h.shadowColor="rgba(12,13,18,.20)",h.shadowBlur=16*l,h.shadowOffsetX=5*l,h.shadowOffsetY=7*l,h.strokeStyle="#fff",h.lineWidth=Mi*2,h.stroke(),h.shadowColor="transparent",h.strokeStyle="rgba(11,12,13,.13)",h.lineWidth=.22,h.setLineDash([1.6,2.4]),h.stroke(),h.setLineDash([]);let[M,A]=[a.p[1],a.p[3]],w=Math.atan2(A[1]-M[1],A[0]-M[0]);h.save(),h.translate(...M),h.rotate(w),h.fillStyle=Mt,h.fillRect(-.18,-Mi,.36,Mi*2),h.restore()}function v(h,M,A){h.save(),h.translate(M.x,M.y),h.rotate(M.a),n.preview&&h.scale(1.5,1.5),h.fillStyle=A,h.beginPath(),h.roundRect?h.roundRect(-1.75,-.95,3.5,1.9,.85):h.rect(-1.75,-.95,3.5,1.9),h.fill(),h.fillStyle="rgba(255,255,255,.42)",h.fillRect(.25,-.6,.55,1.2),h.restore()}return{size(h,M,A){let w=h/M,R=e/t;e=h,t=M,l=A;let C=n.preview?0:1,I=n.preview?Math.max(0,(t-e)/2):t>e?118:70,b=C*50,g=e,T=t-I-b;!a||Math.abs(w-R)>.02?(r=g>=T?100:100*T/g,s=g>=T?100*g/T:100,n.preview&&(s=r=96),m=null,i=g/s,this.top=I,y(n.preview?gy(96):Wd(s,r))):(i=g/s,P()),this.top=I},step(h){let M=n.preview?3:d;for(let A=0;A<M;A++)o.step(Math.min(h,1/50))},draw(h){h.save(),h.translate(0,this.top),h.drawImage(c,0,0,e,t),h.scale(i,i);for(let A of o.cars)A.out&&(h.globalAlpha=le(.3-A.out*.05,.07,.3),v(h,A,Mt));h.globalAlpha=1;let M=o.lead;M&&!M.out&&(h.strokeStyle="rgba(11,12,13,.55)",h.lineWidth=.2,Zs.forEach((A,w)=>{let R=M.feel[w]*ec;h.beginPath(),h.moveTo(M.x,M.y),h.lineTo(M.x+Math.cos(M.a+A)*R,M.y+Math.sin(M.a+A)*R),h.stroke()}));for(let A of o.cars)!A.out&&A!==M&&v(h,A,Mt);M&&!M.out&&v(h,M,Dt),f&&(h.strokeStyle="rgba(11,12,13,.12)",h.lineWidth=Mi*2,h.lineCap=h.lineJoin="round",h.beginPath(),f.forEach(([A,w],R)=>R?h.lineTo(A,w):h.moveTo(A,w)),h.stroke()),h.restore()},down(h,M){f=[[h/i,(M-this.top)/i]]},move(h,M){if(!f)return;let A=f[f.length-1],w=[le(h/i,Mi+1,s-Mi-1),le((M-this.top)/i,Mi+1,r-Mi-1)];Math.hypot(w[0]-A[0],w[1]-A[1])>1.5&&f.push(w)},up(){let h=f;if(f=null,!h)return;let M=0;for(let A=1;A<h.length;A++)M+=Math.hypot(h[A][0]-h[A-1][0],h[A][1]-h[A-1][1]);M>110?(m=h.slice(1),y(tc(m,s,r)),n.tell?.("New road. They start again from nothing",4e3)):M>8&&n.tell?.("Draw a longer loop",2500)},more:()=>[[`Speed ${d}\xD7`,()=>{d=d===2?8:d===8?1:2}]],read:()=>[o.gen,`${o.gen===1?"generation":"generations"}. Best run: ${o.laps.toFixed(1)} laps`],restart(){y(m?tc(m,s,r):Wd(s,r))},peek:()=>({gen:o.gen,laps:o.laps,ever:o.ever})}}var vy=[[0,1,.62],[0,2,.5],[2,3,.5],[0,4,.5],[4,5,.5]],Fa=[2.2,1.6,.6,.45,.6,.45],tu=15,Na=12,Yd=4,$w=(tu+1)*Na+(Na+1)*Yd,Zi=240,yy=(n,e)=>{let t=n<0?-n:n,i=e<0?-e:e,s=(t<i?t:i)/((t>i?t:i)||1),r=s*s,a=((-.0464964749*r+.15931422)*r-.327622764)*r*s+s;return i>t&&(a=1.57079637-a),n<0&&(a=3.14159274-a),e<0?-a:a},Js=n=>n>3.14159265?n-6.2831853:n<-3.14159265?n+6.2831853:n,Xd=n=>(n=(n-Math.floor(n))*2-1,4*n*(1-(n<0?-n:n))),$d=n=>n/(1+(n<0?-n:n));function Zd(n){let e=[0,.02,.12,.02,-.1,-.2],t=[.97,1.59,.485,0,.49,0],i=e.slice(),s=t.slice(),r=new Float64Array(6),a=new Float64Array(6),o=new Float64Array(tu),c=new Float64Array(Na),l=[0,0,0,0],f=[0,0],d=0,u=0,m=!1,y=[0,0,0,0,0],P=0,v=1/Zi,h=(R,C)=>yy(e[C]-e[R],t[C]-t[R]),M=(R,C,I)=>{let b=e[C]-e[R],g=t[C]-t[R],T=b*b+g*g,S=I/T;r[C]-=g*S,a[C]+=b*S,r[R]+=g*S,a[R]-=b*S};function A(R){let C=(e[0]-i[0])*Zi,I=(t[0]-s[0])*Zi,[b,g,T,S,x]=R,E=Zi/4,p=0;o[0]=b*2,o[1]=Js(b-y[0])*E*.25,o[2]=(t[0]-.9)*4,o[3]=C*.6,o[4]=I*.5,o[5]=g,o[6]=T,o[7]=S,o[8]=x,o[9]=(g-y[1])*E*.1,o[10]=(S-y[3])*E*.1,o[11]=f[0],o[12]=f[1],o[13]=Xd(d*1.35),o[14]=Xd(d*1.35+.25);for(let _=0;_<Na;_++){let L=n[p++];for(let D=0;D<tu;D++)L+=n[p++]*o[D];c[_]=$d(L)*1.6}for(let _=0;_<Yd;_++){let L=n[p++];for(let D=0;D<Na;D++)L+=n[p++]*c[D];l[_]=$d(L)}for(let _=0;_<5;_++)y[_]=R[_]}function w(){let R=Js(h(0,1)-1.57079637),C=h(0,2),I=h(2,3),b=h(0,4),g=h(4,5),T=Js(C+1.57079637-R),S=Js(I-C),x=Js(b+1.57079637-R),E=Js(g-b);u%4===0&&A([R,T,S,x,E]);for(let F=0;F<6;F++)r[F]=0,a[F]=-9.8*Fa[F];let p=(F,O,k,W,V,G,q)=>{let X=Js(k-W)*Zi,z=V*(O-k)-G*X;return z=z>q?q:z<-q?-q:z,P+=(z<0?-z:z)*(X<0?-X:X)*v,z},_=p(0,.25+l[0]*1.1,T,w.h1??T,70,3.2,34),L=p(1,-.55+l[1]*.75,S,w.k1??S,60,2.4,28),D=p(2,.25+l[2]*1.1,x,w.h2??x,70,3.2,34),N=p(3,-.55+l[3]*.75,E,w.k2??E,60,2.4,28);w.h1=T,w.k1=S,w.h2=x,w.k2=E,M(0,2,_-L),M(0,1,-(_+D)),M(2,3,L),M(0,4,D-N),M(4,5,N);for(let F=0;F<6;F++){let O=e[F]+(e[F]-i[F])*.9995+r[F]/Fa[F]*v*v,k=t[F]+(t[F]-s[F])*.9995+a[F]/Fa[F]*v*v;i[F]=e[F],s[F]=t[F],e[F]=O,t[F]=k}f[0]=f[1]=0;for(let F=0;F<7;F++){for(let[O,k,W]of vy){let V=e[k]-e[O],G=t[k]-t[O],q=Math.sqrt(V*V+G*G)||1e-6,X=1/Fa[O],z=1/Fa[k],$=(q-W)/q/(X+z);e[O]+=V*$*X,t[O]+=G*$*X,e[k]-=V*$*z,t[k]-=G*$*z}for(let O=0;O<6;O++)if(t[O]<0){let k=-t[O];t[O]=0;let W=e[O]-i[O],V=k*1.1+12e-5;e[O]=W>V?e[O]-V:W<-V?e[O]+V:i[O],s[O]<0&&(s[O]=0),O===3&&(f[0]=1),O===5&&(f[1]=1)}}d+=v,u++,(t[0]<.52||t[1]<t[0]+.12)&&(m=!0)}return{x:e,y:t,step:w,shove(R){i[0]-=R/Zi,i[1]-=R*1.2/Zi},get t(){return d},get down(){return m},get work(){return P}}}var Jd=[[0,[-.011,.125,-.161,-.469,.076,.334,-.391,-.358,-.397,.352,-.119,.21,-.164,-.136,.117,.193,.074,-.064,.039,-.006,.133,-.189,-.126,.115,.487,-.226,.019,-.268,-.093,.419,.652,.248,.207,.278,.056,.157,-.621,.103,.153,.136,-.234,-.323,-.019,-.108,-.08,-.527,-.242,.109,-.239,.076,.249,.184,-.153,-.342,.353,.103,.055,-.077,-.071,.34,.045,-.276,.103,.011,-.204,-.001,-.238,.219,.171,.044,-.272,-.155,-.198,.204,.315,-.177,-.096,-.322,.179,.314,.042,.154,-.04,.128,-.176,-.009,-.288,.007,-.319,.035,-.26,-.224,.024,.036,-.142,.604,.125,.021,.015,.218,-.283,.548,-.215,-.256,.068,-.006,.001,-.263,.297,-.1,-.298,-.036,.031,.068,-.44,.28,-.027,-.104,-.297,.117,-.215,.032,.165,.095,-.312,.05,-.228,-.167,-.199,.18,-.116,.041,.185,.411,.239,-.316,.068,-.018,-.08,.125,.036,-.026,-.481,.08,-.412,.09,.03,-.454,.424,.081,.284,-.121,-.136,.441,.091,-.081,-.486,-.058,.123,.063,.034,-.169,-.11,.01,.214,-.096,-.025,-.212,-.066,.177,.199,.132,-.022,-.225,.45,-.558,.138,-.044,-.102,.081,.232,.034,-.078,.036,.164,.071,.321,.113,-.226,.22,.073,.098,.118,-.245,-.1,.213,.102,-.011,-.158,-.072,-.26,.242,.09,.023,.207,.117,.236,.093,-.223,-.164,.078,.523,-.057,-.017,-.03,-.465,-.119,.352,.014,-.007,-.024,-.331,-.042,.022,-.215,-.169,.765,-.008,-.056,-.119,-.162,-.224,-.068,.254,.023,.293,.492,.368,.36,.119,-.037,.364,.063,.021]],[5,[-.087,.148,-.16,-.349,.087,.19,-.508,-.531,-.368,.515,-.163,.298,-.264,-.234,.198,.065,.04,-.045,.067,-.165,.155,-.156,-.168,.091,.464,-.217,.021,-.13,-.069,.267,.719,.267,.36,.38,.008,.034,-.573,.237,.314,.07,-.254,-.228,.061,-.051,-.174,-.409,-.258,.023,-.169,.164,.274,.313,-.025,-.24,.304,.093,.065,-.042,-.229,.199,.113,-.157,-.026,-.103,-.074,.102,-.128,.161,.155,-.095,-.208,-.178,-.079,.066,.224,-.215,.069,-.296,.155,.437,.03,.221,.069,.069,-.223,.095,-.315,.092,-.284,.024,-.178,-.081,.023,.094,-.279,.736,.159,.15,.075,.148,-.235,.62,-.073,-.301,-.084,-.132,.072,-.313,.19,-.03,-.242,.011,-.105,.111,-.523,.374,.027,-.17,-.412,.059,-.189,.143,.126,.143,-.218,-.096,-.07,-.194,-.267,.134,-.036,.119,.136,.458,.234,-.323,.07,.041,-.017,.073,-.066,-.157,-.564,.048,-.246,.131,.157,-.576,.522,.239,.161,-.18,-.275,.34,.032,.054,-.332,.034,.049,.07,.069,-.301,-.174,.124,.192,-.013,-.034,-.344,.019,.052,.231,.097,.152,-.088,.59,-.504,.135,-.037,-.174,.097,.201,.006,-.114,-.071,.208,.198,.284,.085,-.144,.275,.187,.172,.263,-.398,-.008,.068,.044,-.143,-.1,.1,-.239,.308,-.034,-.056,.179,.027,.382,-.062,-.098,-.083,.033,.418,-.074,-.043,.094,-.482,.045,.22,-.152,.113,.002,-.428,.034,-.038,-.171,-.086,.894,.081,-.148,-.064,-.205,-.156,-.028,.145,.169,.315,.336,.537,.411,.084,.086,.233,-.051,-.08]],[20,[-.135,-.015,-.017,-.412,-.086,.076,-.474,-.58,-.216,.591,-.184,.527,-.216,-.315,.268,-.067,.091,.028,.172,-.279,.014,-.111,-.186,.197,.611,-.223,.111,-.049,-.21,.032,.524,.199,.649,.484,.045,-.103,-.691,.284,.43,-.157,-.163,-.09,-.031,-.037,-.041,-.449,-.408,.047,-.031,.166,.237,.31,.073,-.243,.418,-.055,-.082,.108,-.266,.191,.148,-.136,-.281,-.04,.075,.027,-.195,-.106,.231,-.378,-.182,-.167,.028,-.088,.301,-.421,.101,-.286,.105,.61,.098,.441,.303,-.107,-.254,.198,-.122,.187,-.15,.05,-.056,.013,-.103,.231,-.578,.836,.115,.259,-.123,.104,-.308,.576,.035,-.5,-.143,-.293,.107,-.464,-.053,.082,-.383,.345,-.127,-.078,-.438,.307,.165,-.136,-.421,.132,-.222,.317,.295,.14,-.212,-.205,.144,.02,-.09,.14,-.058,.007,.085,.399,.248,-.452,.039,.055,-.02,.055,-.209,-.092,-.848,.093,.144,.146,.107,-.688,.571,.432,.338,-.315,-.41,.208,-.091,-.021,-.043,.189,.032,.002,-.044,-.294,-.051,.221,.215,-.022,.033,-.38,.084,.104,.364,.27,.312,.011,.599,-.549,.011,-.019,-.185,.051,-.053,-.17,-.182,-.099,.156,.311,.264,.309,-.182,.412,.055,.181,.285,-.295,-.164,-.09,-.075,-.285,.161,.395,-.305,.505,.014,-.298,.268,-.266,.664,.048,-.175,.125,.151,.197,-.223,.165,.133,-.52,.336,.083,-.243,.056,-.177,-.54,-.032,-.106,.142,-.073,.932,.109,-.261,.081,-.269,-.129,-.259,-.269,.464,.207,.393,.873,.443,-.074,.127,.208,-.335,.118]],[160,[.177,-.13,.575,.045,-.149,-.033,-.441,-.09,-.517,1.004,.034,.378,.338,-1.025,.4,-1.264,.108,.153,-.119,.457,.174,-.143,-.745,-.183,.421,.073,.187,.777,.052,-.07,.691,-.504,1.597,.276,-.438,-.565,-.898,.662,.567,-.835,.276,.029,.471,.238,-.197,-.683,-.521,-.231,-.378,.321,.255,.054,-.17,-.896,.263,-.682,.355,-.16,-.141,.16,.963,-.553,.56,.071,.031,.042,.133,-.164,.413,-.885,.001,.047,.247,.491,.089,-.131,.051,-.373,.024,.482,.563,.539,.616,-.612,.119,-.069,-.561,.709,-.39,-.116,.229,-.697,-.367,.437,-1.261,.689,-.544,.869,.57,.429,-.092,1.005,.611,-.336,.482,-.345,.007,-.825,-.287,.227,-.429,1.036,-.593,-.541,-.488,-.286,.547,-.191,-1.089,.341,-.213,.446,.043,.368,-.513,-.62,.566,1.013,-.047,.378,.233,.14,-.311,.624,-.17,.296,-.172,.149,.04,-.497,-.413,.363,-.69,.251,-.089,.719,.149,-1.014,.959,.39,.779,-.44,-.747,-.036,-.366,-.549,.192,.55,.626,.586,-.192,-.635,.395,.468,.041,.169,-.324,-.721,-.104,-.149,.158,-.148,-.638,-.533,.977,-.555,-.029,-.699,-.444,.232,-.365,-.228,-.403,.089,.161,.919,.79,1.173,-.453,.47,-.369,-.175,-.14,-.018,-.229,.186,.131,-.089,.292,.826,-.531,.564,.718,-1.094,.406,-.895,.727,.824,-1.037,.199,.614,.516,-.381,1.254,-.317,-1.145,.624,-.026,.099,.466,-.088,-.645,-.047,.583,-.114,-.101,.838,.428,.149,.255,-.047,.347,-.99,-.845,.39,.045,.826,1.374,.775,.51,.467,.157,-.633,-.599]]];function Kd(n){let e=1,t=1,i=[],s=0,r=["No practice","5 rounds","20 rounds","160 rounds"],a=n.preview?[3]:[0,1,2,3],o=l=>({k:l,b:Zd(Jd[l][1]),cam:0,fell:0,best:0,over:0,falls:0});i=a.map(o);function c(l,f,d,u){let m=R=>[f.x[R]*d,-f.y[R]*d],[y,P]=m(0),[v,h]=m(1),M=(R,C,I,b)=>_s(l,...m(R),...m(C),I*u,b);M(0,4,.105*d,"#2b2d30"),M(4,5,.085*d,"#2b2d30");let A=it(y,v,.8),w=it(P,h,.8);_s(l,y,P,A,w,.17*d*u),M(0,2,.115*d,Dt),M(2,3,.092*d,Dt),Kt(l,"black",v+(v-y)*.12,h+(h-P)*.12,.125*d*u)}return{size(l,f){e=l,t=f},step(l){for(let f of i){let d=Math.round(l*Zi);for(let u=0;u<d;u++)(!f.b.down||f.fell<.7)&&f.b.step();if(f.b.down&&(f.fell+=l),f.best=Math.max(f.best,f.b.x[0]),f.cam+=(f.b.x[0]-f.cam)*(1-Math.exp(-6*l)),f.fell>1.8||f.b.x[0]>400){let u=f.falls+1,m=f.best;Object.assign(f,o(f.k)),f.falls=u,f.best=m}}},draw(l){let f=i.length,d=n.preview?0:t>e?118:Math.min(96,t*.2),u=t-d-(n.preview?0:54),m=u/f,y=n.preview?t*.36:Math.min(m*.46,e*.2);i.forEach((P,v)=>{let h=d+m*(v+1)-(n.preview?t*.2:m*.12),M=n.preview?e*.5:e>t?e*.56:e*.6;l.save(),l.beginPath(),l.rect(0,d+m*v-y*.3,e,m+y*.4),l.clip(),l.strokeStyle="rgba(11,12,13,.8)",l.lineWidth=1,l.beginPath(),l.moveTo(0,h),l.lineTo(e,h),l.stroke();let A=Math.floor(P.cam-M/y)-1,w=P.cam+(e-M)/y+1;l.strokeStyle="rgba(11,12,13,.4)";for(let R=Math.max(0,A);R<w;R++){let C=M+(R-P.cam)*y;l.beginPath(),l.moveTo(C,h),l.lineTo(C,h+(R%5?4:9)),l.stroke(),R%5===0&&!n.preview&&m>84&&en(l,R+" m",C+5,h+14,12)}if(l.translate(M+(P.b.x[0]-P.cam)*y-P.b.x[0]*y,h),c(l,P.b,y,1),l.restore(),!n.preview){let R=e>700?le(e*.024,18,40):18,C=`${Math.max(0,P.b.x[0]).toFixed(1)} m`;m<90?(en(l,r[P.k],R,h-11,17,Mt),en(l,C,R+96,h-11,15)):(en(l,r[P.k],R,h-m*.3,m>110?22:17,Mt),en(l,C,R,h-m*.3+(m>110?24:19),15))}})},down(l,f){if(n.preview)return;let d=t>e?118:Math.min(96,t*.2),u=le(Math.floor((f-d)/((t-d-54)/i.length)),0,i.length-1);i[u].b.shove(l>e*.56?-1.3:1.3)},key(l,f){if(f&&(l===" "||l==="Enter"))for(let d of i)d.b.shove(1.3)},read:()=>null,restart(){i=a.map(o)},peek:()=>i.map(l=>[l.k,+l.b.x[0].toFixed(1),l.falls])}}var jd=5,_y=.5,My=.5,nc=1024/6.2831853,Qd=Float32Array.from({length:1024},(n,e)=>Math.cos(e/nc)),ep=Float32Array.from({length:1024},(n,e)=>Math.sin(e/nc));function tp(n){let e=1,t=1,i=0,s=1,r=0,a=0,o,c,l,f,d,u,m=0,y=[],P=null,v=1,h=0,M=It(9),A=()=>(e>t*1.2?[[.22,.34],[.36,.74],[.52,.26],[.66,.7],[.8,.32],[.13,.72],[.89,.76]]:[[.24,.2],[.76,.16],[.5,.42],[.17,.6],[.83,.56],[.34,.86],[.72,.84]]).map(([T,S])=>[T*e,S*t]);function w(){o.fill(0);for(let T=0;T<m;T++)R(T);C()}function R(T){f[T]=2+M()*(r-5),d[T]=2+M()*(a-5),u[T]=M()*1024}function C(){for(let T=0;T<a;T++)for(let S=0;S<r;S++){let x=Math.max(0,1-Math.min(S,r-1-S)/20),E=Math.max(0,1-Math.min(T,a-1-T)/20);l[T*r+S]=-26*(x*x+E*E)}for(let[T,S]of y){let x=T/v,E=S/v;for(let p=Math.max(0,E-90|0);p<Math.min(a,E+90);p++)for(let _=Math.max(0,x-90|0);_<Math.min(r,x+90);_++)l[p*r+_]+=1.5*Math.exp(-Math.hypot(_-x,p-E)/25)}}function I(){let T=.10055555555555556;for(let x=1;x<a-1;x++){let E=x*r,p=o[E-r]+o[E]+o[E+r],_=o[E-r+1]+o[E+1]+o[E+r+1];for(let L=1;L<r-1;L++){E++;let D=o[E-r+1]+o[E+1]+o[E+r+1];c[E]=(p+_+D)*T,p=_,_=D}}let S=o;o=c,c=S}let b=(T,S,x)=>{x&=1023;let E=T+Qd[x]*jd|0,p=S+ep[x]*jd|0;if(E<1||p<1||E>=r-1||p>=a-1)return-40;let _=p*r+E;return o[_]+l[_]};function g(){let T=_y*nc|0,S=My*nc;for(let x=m*.002;x>0;x--)(x>=1||M()<x)&&R(M()*m|0);for(let x=0;x<m;x++){let E=u[x]|0,p=f[x],_=d[x],L=b(p,_,E),D=b(p,_,E-T),N=b(p,_,E+T);L<D||L<N?E+=D>N?-S:D<N||M()<.5?S:-S:E+=(M()-.5)*26,E&=1023;let F=p+Qd[E]*.95,O=_+ep[E]*.95;(F<1||O<1||F>=r-1||O>=a-1)&&(E=M()*1024|0,F=p,O=_),f[x]=F,d[x]=O,u[x]=E;let k=(O|0)*r+(F|0);o[k]=Math.min(2,o[k]+.8)}for(let x of y){let E=x[0]/v|0,p=x[1]/v|0;for(let _=-3;_<=3;_++)for(let L=-3;L<=3;L++)if(L*L+_*_<10&&E+L>0&&E+L<r&&p+_>0&&p+_<a){let D=(p+_)*r+E+L;o[D]=Math.min(6,o[D]+1.2)}}}return{size(T,S,x){let E=n.preview?0:S>T?140:84,p=!n.preview&&S<500?34:0,_=e,L=t,D=r&&Math.abs(T-e)+Math.abs(S-E-p-t)<4;if(e=T,t=S-E-p,i=E,s=x,D)return;let N=n.preview?34e3:n.touch?46e3:92e3;v=Math.sqrt(e*t/N),r=Math.ceil(e/v)+1,a=Math.ceil(t/v)+1,o=new Float32Array(r*a),c=new Float32Array(r*a),l=new Float32Array(r*a),m=N*.092|0,f=new Float32Array(m),d=new Float32Array(m),u=new Float32Array(m),P?.dispose(),P=si(r,a),y=y.length?y.map(([F,O])=>[F/_*e,O/L*t]):A(),w()},step(){h++,g(),I(),n.preview&&h%1500===0&&w()},draw(T){let S=P.v;for(let x=0;x<S.length;x++){let E=o[x];S[x]=E/(E+1.1)}P.paint(T,0,i,r*v,a*v,s,{deep:v*3.4,lo:.26,hi:.66,far:v*2.8});for(let[x,E]of y)Ft(T,"steel",x,E+i,n.preview?e*.024:n.touch?10:12)},down(T,S){S-=i;let x=y.findIndex(E=>Math.hypot(E[0]-T,E[1]-S)<24);x>=0&&y.length>2?y.splice(x,1):x<0&&y.length<24&&y.push([le(T,26,e-26),le(S,26,t-26)]),C()},read:()=>[y.length,"pieces of food"],restart(){y=A(),w()},dispose(){P?.dispose()},peek:()=>({n:m,nx:r,ny:a,food:y.length})}}var ut=72,iu=24,Fi=iu*2,Lt=32,np=160,Ms=Fi*Lt+Lt+Lt*Lt+Lt+Lt+1,by={star:[Array.from({length:11},(n,e)=>{let t=-Math.PI/2+e*Math.PI/5,i=e%2?.17:.4;return[.5+Math.cos(t)*i,.53+Math.sin(t)*i]})],spiral:[Array.from({length:90},(n,e)=>{let t=e/89,i=t*14;return[.5+Math.cos(i)*t*.37,.5+Math.sin(i)*t*.37]})],face:[Array.from({length:41},(n,e)=>[.5+Math.cos(e/40*6.283)*.36,.5+Math.sin(e/40*6.283)*.36]),[[.38,.4],[.38,.45]],[[.62,.4],[.62,.45]],Array.from({length:15},(n,e)=>{let t=.5+e/14*2.14;return[.5+Math.cos(t)*.19,.51+Math.sin(t)*.17]})],k:[[[.3,.16],[.3,.84]],[[.72,.18],[.32,.55]],[[.45,.44],[.74,.84]]]};function nu(n){let e=It(n),t=new Float32Array(Ms),i=new Float32Array(Ms),s=new Float32Array(Ms),r=new Float32Array(Ms),a=Float32Array.from({length:iu*2},()=>yn(e)*5.2),o=new Float32Array(Fi),c=new Float32Array(Lt),l=new Float32Array(Lt),f=new Float32Array(Lt),d=new Float32Array(Lt),u=Fi*Lt+Lt,m=u+Lt*Lt+Lt,y=0;for(let h=0;h<Fi*Lt;h++)t[h]=yn(e)*.2;for(let h=0;h<Lt*Lt;h++)t[u+h]=yn(e)*.25;for(let h=0;h<Lt;h++)t[m+h]=yn(e)*.2;t[Ms-1]=-1.5;function P(h,M){h=h*2-1,M=M*2-1;for(let w=0;w<iu;w++){let R=a[w*2]*h+a[w*2+1]*M;o[w*2]=Math.sin(R),o[w*2+1]=Math.cos(R)}for(let w=0;w<Lt;w++){let R=t[Fi*Lt+w],C=w*Fi;for(let I=0;I<Fi;I++)R+=t[C+I]*o[I];c[w]=R>0?R:R*.05}let A=t[Ms-1];for(let w=0;w<Lt;w++){let R=t[u+Lt*Lt+w],C=u+w*Lt;for(let I=0;I<Lt;I++)R+=t[C+I]*c[I];l[w]=R>0?R:R*.05,A+=t[m+w]*l[w]}return 1/(1+Math.exp(-A))}function v(h,M){r.fill(0);for(let C=0;C<np;C++){let I,b,g;M.length&&C%3===0?(g=M[e()*M.length|0],I=g%ut,b=g/ut|0):(I=e()*ut|0,b=e()*ut|0,g=b*ut+I);let T=(P((I+.5)/ut,(b+.5)/ut)-h[g])/np;f.fill(0);for(let S=0;S<Lt;S++){let x=T*t[m+S]*(l[S]>0?1:.05);r[m+S]+=T*l[S],r[u+Lt*Lt+S]+=x;let E=u+S*Lt;for(let p=0;p<Lt;p++)r[E+p]+=x*c[p],f[p]+=x*t[E+p]}r[Ms-1]+=T;for(let S=0;S<Lt;S++){let x=f[S]*(c[S]>0?1:.05);r[Fi*Lt+S]+=x;let E=S*Fi;for(let p=0;p<Fi;p++)r[E+p]+=x*o[p]}}y++;let A=1-.9**y,w=1-.995**y,R=.006/(1+y/1500);for(let C=0;C<Ms;C++)i[C]=i[C]*.9+r[C]*.1,s[C]=s[C]*.995+r[C]*r[C]*.005,t[C]-=R*i[C]/A/(Math.sqrt(s[C]/w)+1e-7)}return{ask:P,teach:v,get t(){return y}}}function ip(n){let e=1,t=1,i=1,s=[],r,a=new Float32Array(ut*ut),o=[],c=0,l=new Float32Array(ut*ut),f=new Float32Array(ut*ut),d=0,u=null,m=!1,y=0,P=0,v=3,h=si(ut,ut),M=["star","spiral","face","k"],A=document.createElement("canvas");A.width=A.height=ut;let w=A.getContext("2d",{willReadFrequently:!0});function R(){w.clearRect(0,0,ut,ut),w.save(),w.scale(ut,ut);for(let S of s)_i(w,S.length>1?S:[S[0],[S[0][0]+.002,S[0][1]]],"#000",.085);w.restore();let T=w.getImageData(0,0,ut,ut).data;o=[];for(let S=0;S<ut*ut;S++)a[S]=T[S*4+3]/255,a[S]>.4&&o.push(S)}let C=new Float32Array(ut*ut),I=(T,S)=>{for(let x=0;x<ut;x++)for(let E=0;E<ut;E++){let p=x*ut+E,_=E?-1:0,L=E<ut-1?1:0,D=x?-ut:0,N=x<ut-1?ut:0;S[p]=(T[p]*4+(T[p+_]+T[p+L]+T[p+D]+T[p+N])*2+T[p+_+D]+T[p+L+D]+T[p+_+N]+T[p+L+N])/16}},b=T=>{s=by[T].map(S=>S.map(x=>x.slice())),R(),r=nu(v++),l.fill(0),P=0},g=()=>{let T=0,S=0;for(let x=0;x<ut*ut;x++){let E=l[x]>.5,p=a[x]>.5;E&&p&&T++,(E||p)&&S++}d=S?T/S:0};return b(n.preview?"star":"k"),m=!0,{size(T,S,x){e=T,t=S,i=x},boxes(){if(n.preview)return[null,[0,0,e]];let T=e>t,S=T?Math.min(t-190,e*.4):Math.min(e-48,(t-276)/2);return T?[[e/2-S-14,(t-S)/2+16,S],[e/2+14,(t-S)/2+16,S]]:[[(e-S)/2,152,S],[(e-S)/2,152+S+40,S]]},step(T){P+=T;let S=performance.now(),x=n.preview?1.6:7,E=n.preview?1:6;if(!u)for(let D=0;D<E&&performance.now()-S<x;D++)r.teach(a,o);let p=n.preview?7:14;for(let D=0;D<p;D++){let N=c;for(let F=0;F<ut;F++)l[N*ut+F]=r.ask((F+.5)/ut,(N+.5)/ut);c=(c+1)%ut,c||g()}let _=h.v,L=1-Math.exp(-10*T);for(let D=0;D<ut*ut;D++)f[D]+=(l[D]-f[D])*L;I(f,C),I(C,_),I(_,C),I(C,_),n.preview&&P>11&&b(M[++y%M.length])},draw(T){let[S,x]=this.boxes();if(S){for(let[E,p,_]of[S,x])T.fillStyle="#ebebe8",T.fillRect(E,p,_,_);T.save(),T.beginPath(),T.rect(S[0],S[1],S[2],S[2]),T.clip(),T.translate(S[0],S[1]),T.scale(S[2],S[2]);for(let E of s)_i(T,E.length>1?E:[E[0],[E[0][0]+.002,E[0][1]]],Dt,.085);T.restore(),en(T,"Yours. Draw here",S[0],S[1]+S[2]+26,16,Mt),en(T,"The network\u2019s",x[0],x[1]+x[2]+26,16,Mt)}h.paint(T,x[0],x[1],x[2],x[2],i,{deep:x[2]*.044,lo:.36,hi:.98,far:x[2]*.03})},down(T,S){let[x,E,p]=this.boxes()[0];T<x||S<E||T>x+p||S>E+p||(m&&(s=[],m=!1,r=nu(v++)),u=[[(T-x)/p,(S-E)/p]],s.push(u),R())},move(T,S){if(!u)return;let[x,E,p]=this.boxes()[0],_=[le((T-x)/p),le((S-E)/p)],L=u[u.length-1];Math.hypot(_[0]-L[0],_[1]-L[1])>.008&&(u.push(_),R())},up(){u=null},read:()=>[`${Math.round(d*100)}%`,`match after ${r.t.toLocaleString("en-US")} lessons`],restart(){s=[],R(),r=nu(v++),m=!1},redo:"Clear",dispose(){h.dispose()},peek:()=>({match:d,t:r.t})}}function wy(n){let e=n*n,t=Array.from({length:e},(d,u)=>{let m=u%n,y=u/n|0,P=[];return m&&P.push(u-1),m<n-1&&P.push(u+1),y&&P.push(u-n),y<n-1&&P.push(u+n),P}),i=new Int32Array(e),s=new Int16Array(e),r=new Int16Array(e),a=0;function o(d,u,m){let y=d[u];a+=2;let P=1,v=0;for(s[0]=u,i[u]=a;P;){let h=t[s[--P]];for(let M=0;M<h.length;M++){let A=h[M];if(i[A]>=a)continue;let w=d[A];if(w===y)i[A]=a,s[P++]=A;else if(!w&&(i[A]=a+1,r[v++]=A,v>=m))return v}}return v}let c=(d,u)=>{let m=d[u],y=[u],P=new Set(y);for(let v of y)for(let h of t[v])d[h]===m&&!P.has(h)&&(P.add(h),y.push(h));return y};return{S:n,n:e,nb:t,breath:o,group:c,takes:(d,u,m)=>{d[u]=m;let y=null;for(let P of t[u])d[P]===-m&&!o(d,P,1)&&(y=(y||[]).concat(c(d,P)));return d[u]=0,y},legal:(d,u,m)=>{if(d[u])return!1;d[u]=m;let y=o(d,u,1)>0;if(!y)for(let P of t[u])d[P]===-m&&!o(d,P,1)&&(y=!0);return d[u]=0,y},at:r}}function Sy(n,e,t,i=-1,s=Math.random,[r,a,o]=[.3,.7,2]){let{n:c,S:l,nb:f,breath:d,at:u}=n,m=new Int8Array(c),y={n:0,w:0,kids:null,c:i,end:0},P=0;function v(A,w){let R=[],C=-2;for(let I=0;I<c;I++)if(m[I]===-w&&d(m,I,2)===1){A.kids=[{n:0,w:0,kids:null,c:u[0],p:1,end:w}];return}for(let I=0;I<c;I++)m[I]===w&&d(m,I,2)===1&&(C=C===-2||C===u[0]?u[0]:-1);for(let I=0;I<c;I++){if(m[I]||C!==-2&&C!==I)continue;m[I]=w;let b=d(m,I,5),g=0;if(b>1){let T=I%l,S=I/l|0,x=Math.min(T,S,l-1-T,l-1-S),E=0;for(let p of f[I])if(m[p]===-w){E++;let _=d(m,p,4);g+=_===1?.22:_===2?.12:_===3?.05:0}else m[p]===w&&E++;if(E?g+=.04:g-=x?0:.2,g+=b>3?.03:b<3?-.06:0,A.c>=0){let p=Math.abs(A.c%l-T)+Math.abs((A.c/l|0)-S);g+=p<3?.06:p<4?.03:0}x||(g-=.05),R.push({n:0,w:0,kids:null,c:I,p:g,end:0})}m[I]=0}A.kids=R,R.length||(A.end=-w)}function h(A,w){let R=-1;for(let C=0;C<c*1.5;C++){if(w>=0&&d(m,w,2)===1)return A;if(R>=0){let b=f[R];for(let g=0;g<b.length;g++)if(m[b[g]]===-A&&d(m,b[g],2)===1)return A}let I=-1;if(w>=0){let b=f[w],g=-1;for(let T=0;T<b.length;T++)if(m[b[T]]===A){let S=d(m,b[T],3);if(S===1){I=u[0];break}S===2&&s()<.5&&(g=u[s()*2|0])}if(I>=0){if(m[I]=A,d(m,I,2)<2)return-A}else{if(g<0&&s()<.5){let T=d(m,w,3);T<4&&(g=u[s()*T|0])}g>=0&&!m[g]&&(m[g]=A,d(m,g,2)<2?m[g]=0:I=g)}}if(I<0){let b=0;for(;b<9;b++){let g=s()*c|0;if(!m[g]){if(m[g]=A,d(m,g,2)<2){m[g]=0;continue}I=g;break}}if(I<0)return C&1?A:-A}R=w,w=I,A=-A}return 0}function M(){m.set(e);let A=y,w=t,R=0,C=[y];for(;;){if(A.kids||v(A,w),A.end){R=A.end;break}let b=null,g=-1e9,T=Math.log(A.n+1);for(let S of A.kids){let x=S.n?S.w/S.n+r*Math.sqrt(T/S.n)+o*S.p/(1+S.n*.1):a+o*S.p+s()*.01;x>g&&(g=x,b=S)}if(C.push(b),m[b.c]=w,b.end){R=b.end;break}if(w=-w,!b.n){R=h(w,b.c);break}A=b}let I=t;for(let b=0;b<C.length;b++){let g=C[b];g.n++,b&&(g.w+=R===I?1:R?0:.5,I=-I)}P++}return{run(A){for(let w=0;w<A;w++)M()},get count(){return P},get kids(){return y.kids||[]},get size(){return y.n},get move(){let A=null;for(let w of y.kids||[])(!A||w.n>A.n)&&(A=w);return A}}}function sp(n){let e=n.preview?7:9,t=wy(e),i=[150,600,2500,9e3,26e3],s=It(n.preview?5:Date.now()&65535),r=1,a=1,o=40,c=0,l=0,f,d,u,m,y,P=-1,v=new Float32Array(t.n),h=.5,M=0,A=0,w=0,R=!1,C=-1,I=0,b=[];function g(){f=new Int8Array(t.n),d=[],u=1,m=null,y=null,C=-1,h=.5,M=0,A=n.preview?.3:0,v.fill(0),b=[]}g();let T=p=>[c+p%e*o,l+(p/e|0)*o],S=(p,_)=>{let L=Math.round((p-c)/o),D=Math.round((_-l)/o);return L<0||D<0||L>=e||D>=e||Math.hypot(c+L*o-p,l+D*o-_)>o*.75?-1:D*e+L},x=()=>{b=[];let p=new Set;for(let _=0;_<t.n;_++)if(f[_]&&t.breath(f,_,2)===1){let L=t.at[0];p.has(L)||(p.add(L),b.push(L))}};function E(p,_){if(!t.legal(f,p,_))return!1;let L=t.takes(f,p,_);return f[p]=_,C=p,d.push({c:p,who:_,t:0,turn:s()*6}),u=-_,A=0,m=null,L?(y={who:_,t:0,hit:new Set(L)},b=[],n.preview||(_===1&&(w=Math.min(w+1,i.length-1)),n.tell?.(_===1?"You took the first stone. It looks further ahead next time. Tap to play again":"It took the first stone. Tap to play again",9e3))):(x(),d.length>t.n-6&&(y={who:0,t:0,hit:new Set},n.tell?.("Nobody can take anything. A draw. Tap to play again",9e3))),!0}return{size(p,_){r=p,a=_;let L=n.preview,D=a>r;o=(L?r*.8:D?Math.min(r-40,a-330):Math.min(a-(a<500?96:210),r*.7))/(e-1+1.3),c=r/2-o*(e-1)/2,l=(L?a/2:a/2+(D?22:a<500?4:18))-o*(e-1)/2},step(p){I+=p;for(let W of d)W.t+=p;let _=m?.move?.n||1,L=1-Math.exp(-10*p),D=new Float32Array(t.n);if(m)for(let W of m.kids)D[W.c]=W.n/_;for(let W=0;W<t.n;W++)v[W]+=(D[W]-v[W])*L;if(y){y.t+=p,n.preview&&y.t>3&&g();return}if(!n.preview&&u===1)return;A+=p,m||=Sy(t,f,u,C,s);let N=n.preview?500:i[w],F=performance.now(),O=n.preview?1.4:9;for(;m.count<N*le(A/.8)&&performance.now()-F<O;)m.run(4);let k=m.move;M=m.count,k&&k.n&&u===-1&&(h=k.w/k.n),A>.95&&(m.count>=N||A>4)&&(k?E(k.c,u):y={who:0,t:0,hit:new Set})},draw(p){let _=o*(e-1),L=o*.65;p.save(),p.shadowColor="rgba(12,13,18,.20)",p.shadowBlur=o*.6*(n.preview?1:1.2),p.shadowOffsetX=o*.18,p.shadowOffsetY=o*.26,p.fillStyle="#fff",p.fillRect(c-L,l-L,_+L*2,_+L*2),p.restore(),p.strokeStyle="rgba(11,12,13,.42)",p.lineWidth=Math.max(.75,o*.018),p.beginPath();for(let F=0;F<e;F++)p.moveTo(c,l+F*o),p.lineTo(c+_,l+F*o),p.moveTo(c+F*o,l),p.lineTo(c+F*o,l+_);p.stroke(),p.fillStyle="rgba(11,12,13,.55)";let D=e===9?[2,6]:[2,4];for(let F of D)for(let O of D)p.beginPath(),p.arc(c+F*o,l+O*o,o*.055,0,7),p.fill();p.beginPath(),p.arc(c+_/2,l+_/2,o*.055,0,7),p.fill();for(let F=0;F<t.n;F++)if(v[F]>.03&&!f[F]){let[O,k]=T(F);p.fillStyle=`rgba(11,12,13,${.18+.4*v[F]})`,p.beginPath(),p.arc(O,k,o*.27*Math.sqrt(v[F]),0,7),p.fill()}for(let F of b){let[O,k]=T(F);p.strokeStyle=Dt,p.lineWidth=Math.max(1.2,o*.045),p.beginPath(),p.arc(O,k,o*.2,0,7),p.stroke()}let N=o*.475;for(let F of d){let[O,k]=T(F.c),V=Math.max(0,1-F.t/.16)**2*.9,G=Math.min(1,F.t/.07);if(y?.hit.has(F.c)&&y.t>.35){let q=le((y.t-.35)/.9);V=q*q*1.6,G=1-q*q,k-=o*q*q*.9}p.globalAlpha=G,Ft(p,F.who===1?"slate":"shell",O,k,N*(1+V*.12),0+V*.5),F.c===C&&!y&&(p.fillStyle=F.who===1?"#f6f6f4":Mt,p.beginPath(),p.arc(O,k,o*.075,0,7),p.fill()),p.globalAlpha=1}!n.preview&&!y&&u===1&&P>=0&&!f[P]&&t.legal(f,P,1)&&(p.globalAlpha=.45,Kt(p,"slate",...T(P),N),p.globalAlpha=1)},down(p,_){if(R=!y,y){y.t>.6&&(g(),n.tell?.("",0));return}P=S(p,_)},move(p,_){P=S(p,_)},out(){P=-1},up(){R&&!y&&u===1&&P>=0&&(E(P,1)?n.touch&&(P=-1):f[P]||n.tell?.("That stone would have no space around it",2500)),R=!1},key(p,_){if(!_)return;P<0&&(P=t.n>>1);let L=P%e,D=P/e|0;p==="ArrowLeft"&&L&&P--,p==="ArrowRight"&&L<e-1&&P++,p==="ArrowUp"&&D&&(P-=e),p==="ArrowDown"&&D<e-1&&(P+=e),(p==="Enter"||p===" ")&&(y?g():u===1&&E(P,1))},read:()=>[`${Math.round(h*100)}%`,M?`chance it wins, after trying ${M.toLocaleString("en-US")} games`:"chance it wins"],restart:g,peek:()=>({stones:d.length,turn:u,over:y?.who,looked:M,level:w,X:c,Y:l,u:o})}}var zt=100,Wr=40,Wt=4.6,Tn=6.6,li=15,su=260;function Ey(n,e=Math.random){let t={x:zt/2,y:n/2,vx:0,vy:0},i=[{x:zt/2,y:n-16,vx:0,vy:0,tx:zt/2,ty:n-16,max:420},{x:zt/2,y:16,vx:0,vy:0,tx:zt/2,ty:16,max:150}],s=0,r=0,a=0,o=0,c=u=>{t.x=zt/2+(e()-.5)*20,t.y=n/2+u*n*.12,t.vx=t.vy=0,s=0,r=a=0};function l(u){if(Math.abs(t.vy)<4||(u-t.y)/t.vy<0)return null;let m=(u-t.y)/t.vy,y=Wt,P=zt-Wt,v=[[t.x,t.y]],h=t.x,M=t.y,A=t.vx,w=m;for(let R=0;R<7&&w>0;R++){let C=A>0?(P-h)/A:A<0?(y-h)/A:1e9,I=Math.min(C,w);h+=A*I,M+=t.vy*I,w-=I,v.push([h,M]),I===C&&(A=-A)}return{x:h,y:M,t:m,pts:v}}function f(u){let m=Math.max(1,Math.ceil(u*600)),y=u/m;for(let v=0;v<m&&!s;v++){i.forEach((C,I)=>{let b=I?Tn:n/2+Tn,g=I?n/2-Tn:n-Tn,T=le(C.tx,Tn,zt-Tn)-C.x,S=le(C.ty,b,g)-C.y,x=Math.hypot(T,S),E=Math.min(C.max,x*42),p=x?E/x:0;C.vx=T*p,C.vy=S*p,C.x+=C.vx*y,C.y+=C.vy*y});let h=Math.exp(-.22*y);t.vx*=h,t.vy*=h,t.x+=t.vx*y,t.y+=t.vy*y;for(let C of i){let I=t.x-C.x,b=t.y-C.y,g=Math.hypot(I,b)||1e-6,T=Wt+Tn;if(g<T){let S=I/g,x=b/g,E=(t.vx-C.vx)*S+(t.vy-C.vy)*x;t.x=C.x+S*T,t.y=C.y+x*T,E<0&&(t.vx-=1.86*E*S,t.vy-=1.86*E*x,o++)}}let M=Math.abs(t.x-zt/2)<Wr/2-Wt*.55;t.x<Wt&&(t.x=Wt,t.vx=Math.abs(t.vx)*.94),t.x>zt-Wt&&(t.x=zt-Wt,t.vx=-Math.abs(t.vx)*.94),M||(t.y<Wt&&t.y>-Wt&&(t.y=Wt,t.vy=Math.abs(t.vy)*.94),t.y>n-Wt&&t.y<n+Wt&&(t.y=n-Wt,t.vy=-Math.abs(t.vy)*.94));let A=t.x<li?li:t.x>zt-li?zt-li:0,w=t.y<li?li:t.y>n-li?n-li:0;if(A&&w&&!M){let C=t.x-A,I=t.y-w,b=Math.hypot(C,I)||1e-6,g=li-Wt;if(b>g){let T=C/b,S=I/b,x=t.vx*T+t.vy*S;t.x=A+T*g,t.y=w+S*g,x>0&&(t.vx-=1.94*x*T,t.vy-=1.94*x*S)}}for(let C of i){let I=Math.hypot(t.x-C.x,t.y-C.y),b=Wt+Tn;I<b-.05&&(C.x-=(t.x-C.x)/(I||1)*(b-I),C.y-=(t.y-C.y)/(I||1)*(b-I))}let R=Math.hypot(t.vx,t.vy);R>su&&(t.vx*=su/R,t.vy*=su/R),t.y<-Wt*1.6&&(s=1),t.y>n+Wt*1.6&&(s=-1)}r=Math.hypot(t.vx,t.vy)<5?r+u:0,a=Math.min(t.x,zt-t.x)<li&&Math.min(t.y,n-t.y)<li?a+u:0}function d(u,m,y,P){let v=i[u],h=u?1:-1,M=u?15:n-15,A=u?t.y<n/2:t.y>n/2,w=t.vy*h<-4,R=Math.hypot(t.vx,t.vy);v.max=it(52,175,m),P.wait=(P.wait||0)-y;let C=w?l(M+h*2):null;if(P.wait<=0){P.wait=it(.34,.09,m);let I=(e()+e()-1)*it(21,10,m)*le(R/100,.35,2.1);P.see=C&&C.t<1.6?le((m<.3&&C.pts.length>2?t.x:C.x)+I,16,zt-16):null}if(P.path=C&&C.t<2.2?C.pts:null,A&&(R<it(70,130,m)||!w&&R<60)&&(t.y-v.y)*h>-1){let I=P.aim??=(e()<.5?-1:1)*Wr*(.12+e()*.2),b=P.bank??=e()<.45?e()<.5?-1:1:0,g=b?b>0?2*(zt-Wt)-zt/2:2*Wt-zt/2:zt/2+I,T=u?n:0,S=g-t.x,x=T-t.y,E=Math.hypot(S,x),p=.05,_=t.x+t.vx*p,L=t.y+t.vy*p,D=_-S/E*(Wt+Tn+3),N=L-x/E*(Wt+Tn+3);Math.hypot(v.x-D,v.y-N)<5||P.go>0?(v.max=it(130,235,m),P.go=(P.go>0?P.go:.22)-y,v.tx=_+S/E*8,v.ty=L+x/E*8):(v.tx=D,v.ty=N)}else P.aim=P.bank=void 0,P.go=0,A&&(t.y-v.y)*h<0?(v.tx=t.x+(t.x>zt/2?-13:13),v.ty=M-h*9):w&&P.see!=null?(v.tx=P.see,v.ty=M):(v.tx=zt/2+(t.x-zt/2)*.35,v.ty=M+h*4)}return{H:n,p:t,m:i,meet:l,step:f,play:d,serve:c,get goal(){return s},get still(){return a>2.5?9:r},get hits(){return o}}}function rp(n){let e=1,t=1,i=4,s=0,r=0,a=null,o=[0,0],c=0,l=0,f=0,d=[],u=!1,m=0,y=[],P=0,v=It(n.preview?11:Date.now()&65535),h=[{},{}],M={},A=5,w=()=>{o=[0,0],c=0,l=.7,d=[],a.serve(n.preview?-1:1),n.preview&&(a.p.vx=60,a.p.vy=-90)};return{size(R,C,I){let b=a?.H;e=R,t=C;let g=n.preview,T=g?t*.05:t>e?148:t<500?14:132,S=g?t*.05:t<500?14:t>e?60:56,x=!g&&e>t*1.1;this.lay=x;let E=x?e-(t<500?n.edge*2+234:300):t-T-S,p=x?t-T-S:e-(g?e*.18:36),_=le(E/p*100,128,178);i=Math.min(p/100,E/_),_=Math.round(_),x?(s=e/2-i*_/2+(t<500?17:0),r=T+(t-T-S-i*100)/2):(s=(e-i*100)/2,r=T+(t-T-S-i*_)/2),(!a||Math.abs(b-_)>1)&&(a=Ey(_,v),w())},to(R,C){return this.lay?[s+(a.H-C)*i,r+R*i]:[s+R*i,r+C*i]},from(R,C){return this.lay?[(C-r)/i,a.H-(R-s)/i]:[(R-s)/i,(C-r)/i]},step(R){if(m=Math.max(0,m-R*2.2),c){c+=R,n.preview&&c>2&&w();return}let C=n.preview?.72:le(.18+f*.16+(o[0]-o[1])*.05,.08,1);if(l>0&&(l-=R,l<=0&&a.goal&&(a.serve(a.goal),d=[])),a.play(1,C,R,h[1]),n.preview)a.play(0,.66,R,h[0]);else{let b=a.m[0],g=95*R;if(M.ArrowLeft||M.ArrowRight||M.ArrowUp||M.ArrowDown){let T=(M.ArrowRight?1:0)-(M.ArrowLeft?1:0),S=(M.ArrowDown?1:0)-(M.ArrowUp?1:0);this.lay&&([T,S]=[S,-T]),b.tx=le(b.x+T*g*2.4,Tn,zt-Tn),b.ty=le(b.y+S*g*2.4,a.H/2+Tn,a.H-Tn)}}if(a.goal&&l<=0&&(o[a.goal>0?0:1]++,l=.9,m=1,o[0]===A||o[1]===A)){c=.001;let b=o[0]===A;b&&f++,n.preview||n.tell?.(b?"You win. It gets quicker next time. Tap to play again":"The computer wins. Tap to play again",9e3);return}a.step(R),a.still>(n.preview?.8:3.5)&&(a.serve(a.p.y>a.H/2?1:-1),n.preview&&(a.p.vy=100,a.p.vx=50),d=[]),d.push([a.p.x,a.p.y]),d.length>16&&d.shift();let I=h[1].path;I?(y=I,P=1):P=Math.max(0,P-R*5)},draw(R){let C=this.lay,I=(C?a.H:100)*i,b=(C?100:a.H)*i,g=i*li;R.save(),R.shadowColor="rgba(12,13,18,.20)",R.shadowBlur=i*9,R.shadowOffsetX=i*2.4,R.shadowOffsetY=i*3.4,R.fillStyle="#fff",R.beginPath(),R.roundRect?R.roundRect(s,r,I,b,g):R.rect(s,r,I,b),R.fill(),R.restore();let T=(x,E,p,_,L)=>{let[D,N]=this.to(x,E),F=C?Math.PI/2:0;R.beginPath(),R.arc(D,N,p*i,_+F,L+F),R.stroke()},S=(x,E,p,_)=>{R.beginPath(),R.moveTo(...this.to(x,E)),R.lineTo(...this.to(p,_)),R.stroke()};R.strokeStyle="rgba(11,12,13,.16)",R.lineWidth=Math.max(1,i*.4),S(0,a.H/2,zt,a.H/2),T(zt/2,a.H/2,13,0,7),T(zt/2,0,Wr/2,0,Math.PI),T(zt/2,a.H,Wr/2,Math.PI,Math.PI*2),R.lineCap="butt",R.lineWidth=Math.max(2,i*1.5);for(let[x,E]of[[0,0],[a.H,1]]){R.strokeStyle=m>0&&a.goal===(E?-1:1)?Dt:Mt;let p=x?-.6:.6;S(zt/2-Wr/2,x+p,zt/2+Wr/2,x+p)}if(P>0&&!a.goal&&y.length>1){R.globalAlpha=P*.75,R.strokeStyle=Dt,R.lineWidth=Math.max(1,i*.36),R.lineJoin="round",R.beginPath(),y.forEach((E,p)=>p?R.lineTo(...this.to(...E)):R.moveTo(...this.to(...h[1].path?[a.p.x,a.p.y]:E))),R.stroke();let x=y[y.length-1];R.beginPath(),R.arc(...this.to(...x),i*1.3,0,7),R.stroke(),R.globalAlpha=1}for(let x=0;x<d.length-1;x+=2){let E=x/d.length;R.fillStyle=`rgba(11,12,13,${E*E*.13})`,R.beginPath(),R.arc(...this.to(...d[x]),Wt*i*it(.5,.95,E),0,7),R.fill()}a.p.y>-Wt*1.5&&a.p.y<a.H+Wt*1.5&&Ft(R,"disc",...this.to(a.p.x,a.p.y),Wt*i,0),a.m.forEach((x,E)=>{let[p,_]=this.to(x.x,x.y);Ft(R,E?"chalk":"plate",p,_,Tn*i,.05),Ft(R,E?"pearl":"steel",p,_,Tn*i*.44,.1)})},down(R,C){if(c){c>.7&&(w(),n.tell?.("",0));return}u=!0,this.move(R,C)},move(R,C){if(n.touch&&!u)return;let[I,b]=this.from(R,C-(n.touch?34:0));a.m[0].tx=I,a.m[0].ty=b},up(){u=!1},key(R,C){M[R]=C,C&&c>.7&&(R==="Enter"||R===" ")&&w()},read:()=>[`${o[0]}\u2013${o[1]}`,"you and the computer, first to 5"],restart(){w()},peek:()=>({score:[...o],puck:[Math.round(a.p.x),Math.round(a.p.y)],me:[Math.round(a.m[0].x),Math.round(a.m[0].y)],level:f,hits:a.hits,done:c})}}function Ty(n){let e=n.length,t=n.map(c=>n.map(l=>Math.hypot(c[0]-l[0],c[1]-l[1]))),i=c=>{let l=0;for(let f=0;f<c.length;f++)l+=t[c[f]][c[(f+1)%c.length]];return l};function s(c){let l=-1e-7,f=null;for(let u=0;u<e-1;u++)for(let m=u+2;m<e;m++){if(!u&&m===e-1)continue;let y=c[u],P=c[u+1],v=c[m],h=c[(m+1)%e],M=t[y][v]+t[P][h]-t[y][P]-t[v][h];M<l&&(l=M,f=[u,m])}let d=null;for(let u=1;u<4&&u<e-2;u++)for(let m=0;m<e;m++){let y=c[(m+e-1)%e],P=c[m],v=c[(m+u-1)%e],h=c[(m+u)%e],M=t[y][P]+t[v][h]-t[y][h];for(let A=0;A<e-u-1;A++){let w=c[(m+u+A)%e],R=c[(m+u+A+1)%e],C=Math.min(t[w][P]+t[v][R],t[w][v]+t[P][R])-t[w][R]-M;C<l&&(l=C,d=[m,u,A,t[w][P]+t[v][R]>t[w][v]+t[P][R]])}}if(d){let[u,m,y,P]=d,v=Array.from({length:m},(M,A)=>c[(u+A)%e]),h=Array.from({length:e-m},(M,A)=>c[(u+m+A)%e]);return P&&v.reverse(),h.splice(y+1,0,...v),h}if(f){let u=c.slice(),[m,y]=f;for(let P=m+1,v=y;P<v;P++,v--)[u[P],u[v]]=[u[v],u[P]];return u}return null}let r=c=>{for(let l;l=s(c);)c=l;return c};function a(c,l=Math.random){let f=null,d=1e9;for(let u=0;u<c;u++){let m=f&&u>6?o(f,l):ap(e,l);m=r(m);let y=i(m);y<d-1e-9&&(d=y,f=m)}return f}let o=(c,l)=>{let f=Array.from({length:3},()=>1+(l()*(e-1)|0)).sort((d,u)=>d-u);return[...c.slice(0,f[0]),...c.slice(f[1],f[2]),...c.slice(f[0],f[1]),...c.slice(f[2])]};return{long:i,better:s,best:a,settle:r}}var ap=(n,e)=>{let t=Array.from({length:n},(i,s)=>s);for(let i=n-1;i>0;i--){let s=e()*(i+1)|0;[t[i],t[s]]=[t[s],t[i]]}return t};function Ay(n,e,t,i){let s=[],r=Math.sqrt(e*t/n)*.78;for(let a=0;s.length<n;a++){a>400&&(a=0,r*=.94);let o=[i()*e,i()*t];s.every(c=>Math.hypot(o[0]-c[0],o[1]-c[1])>r)&&s.push(o)}return s}function op(n){let e=[7,9,11,13,16,20],t=1,i=1,s=[0,0,1,1],r=[],a=null,o=[],c=[0,0],l=0,f=null,d=0,u=n.preview?4:Date.now()&65535,m=!1,y=0,P=9,v=null,h=[],M=0,A=0,w=It(u+1),R=S=>[s[0]+r[S][0]*s[2],s[1]+r[S][1]*s[3]];function C(){let S=n.preview?18:e[d],x=s[2]/s[3];r=Ay(S,x,1,w).map(([E,p])=>[E/x,p]),a=Ty(r.map(([E,p])=>[E*x,p])),o=[],l=0,f=null,y=0,M=0,h=[],n.preview?v=ap(S,w):f=a.best(26,w)}let I=(S,x)=>{let E=-1,p=Math.max(26,P*2.4);for(let _=0;_<r.length;_++){let[L,D]=R(_),N=Math.hypot(L-S,D-x);N<p&&(p=N,E=_)}return E};function b(S,x){if(l||S<0)return;let E=o.indexOf(S);E<0?(o.push(S),o.length===r.length&&g()):!x&&E===o.length-1?o.pop():x||(o.length=E+1)}function g(){l=.001;let S=a.long(o),x=a.long(f);A=Math.max(0,(S/x-1)*100);let E=A<.05;E&&(d=Math.min(d+1,e.length-1)),n.tell?.(E?"You found the shortest one. Tap for more pins":`The black loop is ${A<1?A.toFixed(1):Math.round(A)}% shorter. Tap for new pins`.replace(/(\d+(\.\d+)?)% shorter/,()=>{let p=(1-x/S)*100;return`${p<1?p.toFixed(1):Math.round(p)}% shorter`}),12e3)}function T(S,x,E,p,_=!0){let L=(D,N)=>{S.beginPath(),x.forEach(([F,O],k)=>k?S.lineTo(F+D,O+N):S.moveTo(F+D,O+N))};if(S.lineCap=S.lineJoin="round",_)for(let[D,N]of[[2.6,.05],[1.5,.07]])L(p*1.1,p*1.7),S.strokeStyle=`rgba(12,13,18,${N})`,S.lineWidth=p*D,S.stroke();L(0,0),S.strokeStyle=E,S.lineWidth=p,S.stroke()}return{size(S,x){t=S,i=x;let E=n.preview,p=s[2]/s[3],_=E?t*.13:i>t?34:Math.max(60,t*.12),L=E?i*.13:i>t?156:i<500?84:128,D=E?i*.13:i<500?52:84;s=[_,L,t-_*2,i-L-D],P=E?t*.024:le(Math.min(t,i)*.019,10,16),(!r.length||Math.abs(s[2]/s[3]/p-1)>.05)&&C()},step(S){if(l&&(l+=S),!n.preview)return;for(let F of h)F.t+=S/.32;if(h.length&&h[0].t<1||(h=[],y-=S,y>0))return;let x=a.better(v);if(!x){if(f){C();return}f=v,y=3.2;return}let E=(F,O)=>F<O?`${F},${O}`:`${O},${F}`,p=F=>new Set(F.map((O,k)=>E(O,F[(k+1)%F.length]))),_=p(v),L=p(x),D=[..._].filter(F=>!L.has(F)).map(F=>F.split(",").map(Number)),N=[...L].filter(F=>!_.has(F)).map(F=>F.split(",").map(Number));for(let[F,O]of N){let k=D.findIndex(q=>q.includes(F)||q.includes(O));k<0&&(k=0);let W=D.splice(k,1)[0]||[F,O],V=W.includes(F)?F:O,G=V===F?O:F;h.push({keep:V,from:W[0]===V?W[1]:W[0],to:G,t:0,id:E(F,O)})}v=x,y=.1,M++},draw(S){let x=n.preview?Math.max(1.5,t*.008):3;if(n.preview){let E=new Set(h.map(_=>_.id)),p=f?Dt:Mt;v.forEach((_,L)=>{let D=v[(L+1)%v.length];E.has(_<D?`${_},${D}`:`${D},${_}`)||T(S,[R(_),R(D)],p,x)});for(let _ of h){let L=le(_.t),D=L*L*(3-2*L),N=R(_.from),F=R(_.to);T(S,[R(_.keep),[it(N[0],F[0],D),it(N[1],F[1],D)]],p,x)}}else{let E=l?[...o,o[0]]:o,p=E.map(R);if(l>.35&&A>=.05){let _=le((l-.35)/1.3),L=[...f,f[0]].map(R),D=_*(L.length-1),N=L.slice(0,Math.floor(D)+1);if(D%1){let F=L[Math.floor(D)],O=L[Math.floor(D)+1];N.push([it(F[0],O[0],D%1),it(F[1],O[1],D%1)])}p.length>1&&T(S,p,"rgba(11,12,13,.30)",x,!1),T(S,N,Dt,x*1.15)}else p.length&&!l&&p.push(c),p.length>1&&T(S,p,l&&A<.05?Dt:Mt,x)}r.forEach((E,p)=>{let[_,L]=R(p),D=!n.preview&&!l&&p===o[0]&&o.length>1;Ft(S,D?"steel":"black",_,L,P*(n.preview||o.includes(p)||l?1:1.12))})},down(S,x){if(c=[S,x],l){l>.8&&(C(),n.tell?.("",0));return}m=!0,b(I(S,x))},move(S,x){c=[S,x],m&&b(I(S,x),!0)},up(){m=!1,n.touch&&o.length&&!l&&(c=R(o[o.length-1]))},key(S,x){if(!x||l){x&&l>.8&&(S==="Enter"||S===" ")&&C();return}if(S==="ArrowLeft"&&o.length)o.pop(),c=o.length?R(o[o.length-1]):c;else if(S==="ArrowRight"||S==="ArrowUp"||S==="ArrowDown"||S==="Enter"||S===" "){let E=o.length?r[o[o.length-1]]:[0,0],p=-1,_=9;r.forEach((L,D)=>{let N=Math.hypot(L[0]-E[0],L[1]-E[1]);!o.includes(D)&&N<_&&(_=N,p=D)}),b(p),p>=0&&(c=R(p))}},read:()=>l?[A<.05?"Best":`+${A<1?A.toFixed(1):Math.round(A)}%`,A<.05?"nothing shorter found":"longer than it has to be"]:[`${o.length}/${r.length}`,"pins joined"],redo:"New pins",restart(){C(),n.tell?.("",0)},peek:()=>({n:r.length,done:o.length,closed:l,extra:A,level:d,tries:M,xy:r.map((S,x)=>R(x).map(Math.round)),top:f})}}var ru=5.6,qr=3.4,lp=3.4;function sc(n,e=14){let[t,i,s]=n.lamp,r=Math.cos(s),a=Math.sin(s),o=-1,c=!1,l=[[t,i]],f=[];for(let d=0;d<e;d++){let u=1e9,m=null;r>1e-9&&(u=(n.W-t)/r),r<-1e-9&&(u=Math.min(u,-t/r)),a>1e-9&&(u=Math.min(u,(n.H-i)/a)),a<-1e-9&&(u=Math.min(u,-i/a)),n.m.forEach((A,w)=>{if(w===o)return;let R=Math.cos(A[2]),C=Math.sin(A[2]),I=r*C-a*R;if(Math.abs(I)<1e-6)return;let b=((A[0]-t)*C-(A[1]-i)*R)/I,g=((A[0]-t)*a-(A[1]-i)*r)/I;b>1e-4&&b<u&&Math.abs(g)<ru&&(u=b,m=["m",w])});let y=(A,w,R,C)=>{let I=A-t,b=w-i,g=I*r+b*a,T=I*I+b*b-R*R,S=g*g-T;if(S<0)return;let x=g-Math.sqrt(S);x>1e-4&&x<u&&(u=x,m=C)};for(let A of n.balls)y(A[0],A[1],qr,["b"]);if(y(...n.goal,lp,["g"]),t+=r*u,i+=a*u,l.push([t,i]),!m||m[0]==="b")break;if(m[0]==="g"){c=!0;break}let P=n.m[m[1]],v=Math.cos(P[2]),h=Math.sin(P[2]),M=2*(r*v+a*h);r=M*v-r,a=M*h-a,o=m[1],f.push(o)}return{pts:l,lit:c,hits:f,dir:[r,a]}}var Ry=(n,e,t)=>{let i=Math.atan2(e[1]-n[1],e[0]-n[0]),s=Math.atan2(t[1]-e[1],t[0]-e[0]);return(i+s)/2},ic=(n,e,t)=>{let i=t[0]-e[0],s=t[1]-e[1],r=le(((n[0]-e[0])*i+(n[1]-e[1])*s)/(i*i+s*s));return Math.hypot(n[0]-e[0]-i*r,n[1]-e[1]-s*r)};function Cy(n,e,t,i){for(let s=0;s<4e3;s++){let r=e>n,a=r?[it(.2,.8,i())*n,0,Math.PI/2]:[0,it(.2,.8,i())*e,0],o=[[a[0],a[1]]],c=!0;for(let P=0;P<=t&&c;P++){c=!1;for(let v=0;v<40;v++){let h;if(P)h=[it(9,n-9,i()),it(9,e-9,i())];else{let w=it(.3,.85,i());h=r?[a[0],w*e]:[w*n,a[1]]}let M=o[o.length-1];if(!(Math.hypot(h[0]-M[0],h[1]-M[1])<34)){if(P){let w=o[o.length-2],R=Math.atan2(M[1]-w[1],M[0]-w[0]),C=Math.atan2(h[1]-M[1],h[0]-M[0]),I=Math.abs(Math.atan2(Math.sin(C-R),Math.cos(C-R)));if(I<.75||I>2.5)continue}if(!(o.some((w,R)=>R&&R<o.length-1&&ic(w,M,h)<13)||o.slice(0,-1).some((w,R)=>ic(h,w,o[R+1])<13))){o.push(h),c=!0;break}}}}if(!c)continue;let l=o[t+1],f=o.slice(1,-1).map((P,v)=>[P[0],P[1],Ry(o[v],P,o[v+2])]),d=[],u=o.slice(1).map((P,v)=>[o[v],P]),m=P=>u.every(([v,h])=>ic(P,v,h)>qr+3.2)&&f.every(v=>Math.hypot(v[0]-P[0],v[1]-P[1])>ru+qr+2.5)&&d.every(v=>Math.hypot(v[0]-P[0],v[1]-P[1])>qr*2+2)&&Math.hypot(l[0]-P[0],l[1]-P[1])>13&&P[0]>6&&P[1]>6&&P[0]<n-6&&P[1]<e-6;for(let P=0;P<f.length-1&&c;P++)for(let v=P+2;v<=f.length;v++){let h=f[P],M=v===f.length?l:f[v];if(d.some(w=>ic(w,h,M)<qr*.6))continue;let A=!1;for(let w=0;w<30&&!A;w++){let R=it(.25,.75,i()),C=[it(h[0],M[0],R),it(h[1],M[1],R)];m(C)&&(d.push(C),A=!0)}!A&&v===f.length&&(c=!1)}if(!c)continue;for(let P=0;P<60&&d.length<t+2;P++){let v=[it(7,n-7,i()),it(7,e-7,i())];m(v)&&d.push(v)}let y={W:n,H:e,lamp:a,m:f,balls:d,goal:l,answer:f.map(P=>P[2])};if(sc(y).lit){for(let P=0;P<40;P++)if(y.m.forEach((v,h)=>{v[2]=y.answer[h]+(i()<.5?-1:1)*it(.35,1.2,i())}),!sc(y).lit)return y}}return null}function cp(n){let e=[1,2,3,3,4,4,5],t=1,i=1,s=4,r=0,a=0,o=null,c=0,l=-1,f=0,d=0,u=0,m=0,y=0,P=0,v=null,h=null,M=It(n.preview?8:Date.now()&65535);function A(){o=null;for(let g=n.preview?3:e[Math.min(c,e.length-1)];!o;g=Math.max(1,g-1))o=Cy(w.W,w.H,g,M);u=0,d=0,l=-1,m=0,P=0,v=o.m.map(g=>g[2]),h=sc(o)}let w={W:100,H:100},R=(g,T)=>[r+g*s,a+T*s],C=(g,T)=>{let S=-1,x=15;return o.m.forEach((E,p)=>{let _=Math.hypot(E[0]-(g-r)/s,E[1]-(T-a)/s);_<x&&(x=_,S=p)}),S},I=g=>{let T=o.m[g],S=o.answer[g],x=Math.atan2(Math.sin(T[2]-S),Math.cos(T[2]-S));Math.abs(x)<.022?T[2]=S:Math.abs(Math.abs(x)-Math.PI)<.022&&(T[2]=S+Math.PI)};return{size(g,T){t=g,i=T;let S=n.preview,x=S?0:i>t?14:Math.max(24,t*.05),E=S?0:i>t?148:i<500?14:132,p=S?0:i<500?14:56,_=!S&&i<500?Math.max(x,n.edge+117):x,L=t-_*2,D=i-E-p,N=Math.min(L,D)/100,F=Math.round(Math.min(L/N,190)),O=Math.round(Math.min(D/N,190)),k=o&&Math.abs(F-w.W)<3&&Math.abs(O-w.H)<3;s=Math.min(L/F,D/O),r=(t-F*s)/2+(!S&&i<500?17:0),a=E+(D-O*s)/2,k||(w.W=F,w.H=O,A())},step(g){if(y+=g,n.preview&&!u){P+=g;let T=Math.floor(P/1.7),S=le((P-T*1.7)/1.25);if(T<o.m.length){let x=S*S*(3-2*S),E=Math.atan2(Math.sin(o.answer[T]-v[T]),Math.cos(o.answer[T]-v[T]));o.m[T][2]=v[T]+E*x+Math.sin(S*Math.PI)*.12*(1-S)}}h=sc(o),d+=((h.lit?1:0)-d)*(1-Math.exp(-g*(h.lit?7:10))),h.lit&&l<0&&!u&&(u=.001,n.preview||(c++,n.tell?.(c<e.length?"There it is. Tap for the next one":"There it is. Tap for another",9e3))),u&&(u+=g,n.preview&&u>3.2&&A())},draw(g){let{m:T,balls:S,goal:x}=o;g.fillStyle="#1b1d20",n.preview?g.fillRect(0,0,t,i):g.fillRect(r,a,o.W*s,o.H*s),g.save(),n.preview||(g.beginPath(),g.rect(r,a,o.W*s,o.H*s),g.clip());let[E,p]=R(...x),_=lp*s;if(d>.01){let V=_*14;g.globalAlpha=d,Ud(g,E,p,V),g.globalAlpha=1}g.lineJoin="miter",g.lineCap="butt";for(let[V,G]of[[10,.01],[8,.014],[6.2,.02],[4.6,.028],[3.2,.04],[2.1,.065],[1.3,.12]])g.strokeStyle=`rgba(255,255,255,${G})`,g.lineWidth=s*V,g.lineJoin="round",g.beginPath(),h.pts.forEach((q,X)=>X?g.lineTo(...R(...q)):g.moveTo(...R(...q))),g.stroke();let L=qr*s;for(let V of S)Ft(g,"stone",...R(...V),L);Ft(g,"pearl",E,p,_),d>.01&&(g.globalAlpha=d,Kt(g,"lamp",E,p,_),g.globalAlpha=1);for(let V=0;V<T.length;V++)b(g,T[V],V===l||!n.preview&&!n.touch&&V===m&&l<0);g.strokeStyle="#fff",g.lineWidth=Math.max(1.4,s*.62),g.lineCap="round",g.beginPath(),h.pts.forEach((V,G)=>G?g.lineTo(...R(...V)):g.moveTo(...R(...V))),g.stroke();let D=h.pts[h.pts.length-1];if(!h.lit){let[V,G]=R(...D),q=g.createRadialGradient(V,G,0,V,G,s*4);q.addColorStop(0,"rgba(255,255,255,.5)"),q.addColorStop(1,"rgba(255,255,255,0)"),g.fillStyle=q,g.fillRect(V-s*4,G-s*4,s*8,s*8)}for(let V=0;V<T.length;V++)Kt(g,"steel",...R(T[V][0],T[V][1]),s*1.15);g.fillStyle="#e4e5e6";let[N,F,O]=o.lamp,[k,W]=R(N,F);g.save(),g.translate(k,W),g.rotate(O),g.fillRect(-s,-s*2.6,s*3.4,s*5.2),g.restore(),g.restore()},down(g,T){if(u){u>.5&&(A(),n.tell?.("",0));return}if(l=C(g,T),l>=0){m=l;let S=o.m[l];f=[Math.atan2(T-a-S[1]*s,g-r-S[0]*s),S[2]],this.last=[g,T]}},move(g,T){if(l<0){let F=C(g,T);F>=0&&(m=F);return}let S=o.m[l],x=r+S[0]*s,E=a+S[1]*s,p=g-x,_=T-E;if(Math.hypot(p,_)<7){f=[Math.atan2(_,p),S[2]];return}let D=Math.atan2(_,p),N=Math.atan2(Math.sin(D-f[0]),Math.cos(D-f[0]));S[2]=f[1]+N,I(l)},up(){l=-1},key(g,T){if(T){if(u){(g==="Enter"||g===" ")&&A();return}g==="Enter"||g===" "||g==="ArrowUp"||g==="ArrowDown"?m=(m+(g==="ArrowUp"?o.m.length-1:1))%o.m.length:(o.m[m][2]+=g==="ArrowLeft"?-.012:.012,I(m))}},dark:!0,read:()=>[`${c+(u?0:1)}`,u?"lit":`room. ${o.m.length} ${o.m.length===1?"mirror":"mirrors"} to turn`],redo:"New room",restart(){A(),n.tell?.("",0)},peek:()=>({level:c,lit:h.lit,won:u,m:o.m.map(g=>[...R(g[0],g[1]).map(Math.round),+g[2].toFixed(3)]),answer:o.answer,s})};function b(g,[T,S,x],E){let[p,_]=R(T,S),L=ru*s,D=Math.max(2,s*1.05);g.save(),g.translate(p,_),E&&(g.strokeStyle="rgba(255,255,255,.4)",g.lineWidth=1,g.beginPath(),g.arc(0,0,L*1.35,0,7),g.stroke()),g.save(),g.translate(s*.9,s*1.5),g.rotate(x),g.lineCap="round";for(let[O,k]of[[3.2,.05],[2,.09],[1.1,.12]])g.strokeStyle=`rgba(12,13,18,${k})`,g.lineWidth=D*O,g.beginPath(),g.moveTo(-L,0),g.lineTo(L,0),g.stroke();g.restore(),g.rotate(x);let N=Math.cos(x)>=0?1:-1,F=g.createLinearGradient(0,-D/2*N,0,D/2*N);for(let[O,k]of[[0,"#f4f5f6"],[.35,"#c9cbce"],[.55,"#8d9094"],[.8,"#54575b"],[1,"#9a9da0"]])F.addColorStop(O,k);g.fillStyle=F,g.fillRect(-L,-D/2,L*2,D),g.fillStyle="#e4e5e6",g.fillRect(-L-D*.35,-D*.7,D*.7,D*1.4),g.fillRect(L-D*.35,-D*.7,D*.7,D*1.4),g.restore()}}var ka=" abcdefghijklmnopqrstuvwxyz.,\u2019",ln=ka.length,$n=14,Ji=10,Un=144,bs=$n*Ji,Ua=ln*Ji+bs*Un+Un+Un*ln+ln,Py=ii.flatMap(n=>n.text).join(" ").toLowerCase().replace(/[“”"()$%]/g,"").replace(/[?!:;]/g,".").replace(/[^a-z.,’ ]+/g," ").replace(/ +/g," ").replace(/ ([.,])/g,"$1"),Xr=Uint8Array.from(Py,n=>ka.indexOf(n));function Iy(n){let e=It(n),t=new Float32Array(Ua),i=new Float32Array(Ua),s=new Float32Array(Ua),r=new Float32Array(Ua),a=new Float32Array(bs),o=new Float32Array(Un),c=new Float32Array(Un),l=new Float32Array(bs),f=new Float32Array(ln),d=ln*Ji,u=d+bs*Un,m=u+Un,y=m+Un*ln,P=0,v=0,h=new Uint8Array($n);for(let w=0;w<d;w++)t[w]=yn(e)*.5;for(let w=d;w<u;w++)t[w]=yn(e)*.14;for(let w=m;w<y;w++)t[w]=yn(e)*.05;function M(w,R,C=1){for(let g=0;g<$n;g++){let T=w[R+g]*Ji;for(let S=0;S<Ji;S++)a[g*Ji+S]=t[T+S]}for(let g=0;g<Un;g++){let T=t[u+g],S=d+g*bs;for(let x=0;x<bs;x++)T+=t[S+x]*a[x];o[g]=Math.tanh(T)}let I=-1e9;for(let g=0;g<ln;g++){let T=t[y+g],S=m+g*Un;for(let x=0;x<Un;x++)T+=t[S+x]*o[x];f[g]=T/C,f[g]>I&&(I=f[g])}let b=0;for(let g=0;g<ln;g++)b+=f[g]=Math.exp(f[g]-I);for(let g=0;g<ln;g++)f[g]/=b;return f}function A(w=32){r.fill(0);for(let b=0;b<w;b++){let g=e()*(Xr.length-$n-1)|0,T=Xr[g+$n];for(let x=0;x<$n;x++)h[x]=e()<.01?e()*ln|0:Xr[g+x];M(h,0);let S=0;for(let x=1;x<ln;x++)f[x]>f[S]&&(S=x);v+=((S===T?1:0)-v)*.0012,c.fill(0);for(let x=0;x<ln;x++){let E=(f[x]-(x===T?1:0))/w,p=m+x*Un;r[y+x]+=E;for(let _=0;_<Un;_++)r[p+_]+=E*o[_],c[_]+=E*t[p+_]}l.fill(0);for(let x=0;x<Un;x++){let E=c[x]*(1-o[x]*o[x]),p=d+x*bs;r[u+x]+=E;for(let _=0;_<bs;_++)r[p+_]+=E*a[_],l[_]+=E*t[p+_]}for(let x=0;x<$n;x++){let E=h[x]*Ji;for(let p=0;p<Ji;p++)r[E+p]+=l[x*Ji+p]}}P++;let R=1-.9**P,C=1-.99**P,I=.008/(1+P/1200);for(let b=0;b<Ua;b++)i[b]=i[b]*.9+r[b]*.1,s[b]=s[b]*.99+r[b]*r[b]*.01,t[b]-=I*i[b]/R/(Math.sqrt(s[b]/C)+1e-6)}return{guess:M,lesson:A,get t(){return P},get right(){return v},rnd:e}}var hp=(n,e)=>{for(let t=0;t<ln;t++)if(e-=n[t],e<=0)return t;return 0};function up(n){let e=1,t=1,i,s,r=new Float32Array(ln),a=new Float32Array(ln),o=0,c=3,l,f=0,d=-1,u=[],m=-1,y=0,P=[0,100,1e3,5e3],v=.35,h=["Before any lessons","After 100 lessons","After 1,000","After 5,000"],M=()=>{let E=i.rnd()*(Xr.length-400)|0;for(;Xr[E+$n-1];)E++;return[...Xr.subarray(E,E+$n)]},A=0;function w(){i=Iy(c++),s=M(),A=$n,l=[],f=0,d=-1,o=0,y=0,C()}let R=()=>v+.35*Math.exp(-i.t/500),C=()=>{if(r.set(i.guess(s,s.length-$n,R())),s[s.length-1]===0&&r[0]<1){let E=1/(1-r[0]);r[0]=0;for(let p=1;p<ln;p++)r[p]*=E}},I=E=>E.map(p=>ka[p]).join(""),b=()=>I(s.slice(A));function g(E){let p=M();for(let L=0;L<E+14;L++)p.push(hp(i.guess(p,p.length-$n,R()),i.rnd()));let _=I(p.slice($n)).trim().slice(0,E);return _.slice(0,Math.max(_.lastIndexOf(" "),E*.7|0))}w();let T=(E,p)=>{E.font=`400 ${p}px Newsreader,Georgia,serif`,E.textBaseline="alphabetic",E.textAlign="left"};function S(E,p,_){let L=[],D="";for(let N of p.split(" ")){let F=D?D+" "+N:N;for(D&&E.measureText(F).width>_?(L.push(D),D=N):D=F;E.measureText(D).width>_&&D.length>1;){let O=D.length-1;for(;O>1&&E.measureText(D.slice(0,O)).width>_;)O--;L.push(D.slice(0,O)),D=D.slice(O)}}return L.push(D),L}let x=()=>{let E=t>e,p=E?20:Math.max(40,e*.09),_=e-p*2,L=t-(t<500?58:96),D=E?27:t<500?25:le(e*.029,28,46);return{tall:E,x:p,wide:_,barY:L,size:D}};return{size(E,p){e=E,t=p},step(E){let p=performance.now(),_=n.preview?2.2:8;for(;performance.now()-p<_&&(!n.preview&&f<P.length&&i.t>=P[f]&&l.push([h[f++],g(150)]),i.lesson(n.preview?12:32),!(n.preview&&i.t%3===0)););y=Math.max(0,y-E),o+=E;let L=d>=0?0:n.preview?.05:.07;if(o>L&&!(y>0&&d<0)){o=0;let D=d>=0?d:hp(r,i.rnd());d>=0&&(y=.45),d=-1,(D||s[s.length-1])&&s.push(D),s.length>440&&(s.splice(0,60),A=Math.max(0,A-60))}C();for(let D=0;D<ln;D++)a[D]+=(r[D]-a[D])*(1-Math.exp(-E*14));n.preview&&i.t>9e3&&w()},draw(E){if(n.preview){let pe=e*.088,j=e*.09,fe=pe*1.24,ve=7;T(E,pe);let Se=S(E,b(),e*.82),me=Math.max(0,Se.length-ve),Ze=t*.5-ve*fe/2+pe*.95;E.fillStyle=Mt,Se.slice(me).forEach((Y,$e,Be)=>{E.globalAlpha=$e===Be.length-1?1:.28+.72*($e+1)/Be.length,E.fillText(Y,j,Ze+$e*fe)}),E.globalAlpha=1;let Ve=Se[Se.length-1];E.fillStyle=Dt,E.fillRect(j+E.measureText(Ve).width+(s[s.length-1]===0?pe*.24:pe*.05),Ze+(Se.length-me-1)*fe-pe*.74,Math.max(1.5,pe*.07),pe*.95);return}let{tall:p,x:_,wide:L,barY:D,size:N}=x(),F=p?150:t<500?122:Math.max(150,t*.19),O=p?17:t<500?16:le(e*.0145,17,23),k=p?13:15,W=t<500?0:l.length;for(let pe=0;pe<W;pe++){en(E,l[pe][0],_,F,k,Yi),T(E,O),E.fillStyle="rgba(11,12,13,.62)";let j=S(E,l[pe][1],p?L:L-210).slice(0,p?t<720?1:2:1);p?(j.forEach((fe,ve)=>E.fillText(fe,_,F+22+ve*O*1.25)),F+=22+j.length*O*1.25+14):(E.fillText(j[0],_+210,F+1),F+=O*1.95)}let V=N*1.22,G=F+(W?p?10:18:0),q=Math.max(1,Math.floor((D-(t<500?34:64)-G)/V));en(E,"Now",_,G,k,Yi),T(E,N);let X=S(E,b(),L),z=X.slice(-Math.min(q,p?7:4)),$=G+N*1.12;z.forEach((pe,j)=>{E.fillStyle=Mt,E.globalAlpha=j===z.length-1?1:.35+.5*(j+1)/z.length,E.fillText(pe,_,$+j*V)}),E.globalAlpha=1;let Q=z[z.length-1];E.fillStyle=Dt,E.fillRect(_+E.measureText(Q).width+(s[s.length-1]===0?N*.24:N*.05),$+(z.length-1)*V-N*.74,3,N*.95),u=[];let re=p?15:ln,ie=L/re,ue=Math.ceil(ln/re),_e=t<500||p?26:52,ge=_e+28;for(let pe=0;pe<ln;pe++){let j=_+(pe%re+.5)*ie,fe=D-(ue-1-(pe/re|0))*ge,ve=a[pe],Se=ve===Math.max(...a);E.fillStyle=Se?Dt:pe===m?Mt:"rgba(11,12,13,.80)",E.fillRect(j-ie*.28,fe-Math.max(1.5,ve*_e),ie*.56,Math.max(1.5,ve*_e)),en(E,pe?ka[pe]:"\u2423",j,fe+19,p?15:16,pe===m?Mt:Yi,"center"),u.push([j,fe,ie,ge])}},hit(E,p){return u.findIndex(([_,L,D,N])=>Math.abs(E-_)<D/2&&p>L-N+24&&p<L+28)},down(E,p){let _=this.hit(E,p);_>=0&&(d=_)},move(E,p){m=n.touch?-1:this.hit(E,p)},out(){m=-1},up(){},type(E){let p=ka.indexOf(E.toLowerCase()==="'"?"\u2019":E.toLowerCase());return p<0?!1:(s.push(p),y=1.1,C(),!0)},read:()=>[`${Math.round(i.right*100)}%`,`of next letters guessed right, after ${i.t.toLocaleString("en-US")} lessons`],redo:"Start over",restart:w,peek:()=>({t:i.t,right:i.right,text:b().slice(-60),sure:Math.max(...a),past:l.length,cells:u.length})}}var au=(()=>{let e=[.45,.1625,-.275,-.012500000000000011,-.225,-.1625,.049999999999999996,.012500000000000011];return Float64Array.from([0,1,2,3,4,5,6,7,1,0,7,6,5,4,3,2,2,7,0,5,6,3,4,1,3,6,5,0,7,2,1,4,4,5,6,7,0,1,2,3,5,4,3,2,1,0,7,6,6,3,4,1,2,7,0,5,7,2,1,4,3,6,5,0],t=>e[t]/(1-.3*.3))})(),[ws,Ss,Es,Ts,As,Rs,Cs,Ps]=au;function Ly(n,e){let t=n+1,i=t*(e+1)*2,s=n*e,r=new Float64Array(s).fill(1),a=new Float64Array(s),o=new Float64Array(i),c=new Float64Array(i),l=new Float64Array(i),f=new Float64Array(i),d=new Float64Array(i),u=new Float64Array(i),m=new Float64Array(i),y=new Uint8Array(i),P=new Uint8Array(s),v=new Float64Array(s),h=new Float64Array(s),M=new Float64Array(8),A=(C,I)=>{let b=C/n|0,g=(b*t+C-b*n)*2;M[0]=I[g],M[1]=I[g+1],M[2]=I[g+2],M[3]=I[g+3];let T=g+t*2;return M[6]=I[T],M[7]=I[T+1],M[4]=I[T+2],M[5]=I[T+3],g};function w(C,I){I.fill(0);for(let b=0;b<s;b++){let g=A(b,C),T=g+t*2,S=a[b],x=M[0]*S,E=M[1]*S,p=M[2]*S,_=M[3]*S,L=M[4]*S,D=M[5]*S,N=M[6]*S,F=M[7]*S;I[g]+=ws*x+Ss*E+Es*p+Ts*_+As*L+Rs*D+Cs*N+Ps*F,I[g+1]+=Ss*x+ws*E+Ps*p+Cs*_+Rs*L+As*D+Ts*N+Es*F,I[g+2]+=Es*x+Ps*E+ws*p+Rs*_+Cs*L+Ts*D+As*N+Ss*F,I[g+3]+=Ts*x+Cs*E+Rs*p+ws*_+Ps*L+Es*D+Ss*N+As*F,I[T+2]+=As*x+Rs*E+Cs*p+Ps*_+ws*L+Ss*D+Es*N+Ts*F,I[T+3]+=Rs*x+As*E+Ts*p+Es*_+Ss*L+ws*D+Ps*N+Cs*F,I[T]+=Cs*x+Ts*E+As*p+Ss*_+Es*L+Ps*D+ws*N+Rs*F,I[T+1]+=Ps*x+Es*E+Ss*p+As*_+Ts*L+Cs*D+Rs*N+ws*F}for(let b=0;b<i;b++)y[b]&&(I[b]=0)}function R(C,I){m.fill(0);for(let T=0;T<s;T++){a[T]=.002+.998*r[T]**3;let S=T/n|0,x=(S*t+T-S*n)*2,E=x+t*2,p=a[T]*au[0];for(let _=0;_<4;_++)m[x+_]+=p,m[E+_]+=p}w(o,u);let b=0;for(let T=0;T<i;T++)l[T]=y[T]?0:c[T]-u[T],f[T]=l[T]/m[T],d[T]=f[T],b+=l[T]*f[T];let g=0;for(;g<C&&b>1e-12;g++){w(d,u);let T=0;for(let p=0;p<i;p++)T+=d[p]*u[p];let S=b/T,x=0;for(let p=0;p<i;p++)o[p]+=S*d[p],l[p]-=S*u[p],f[p]=l[p]/m[p],x+=l[p]*f[p];let E=x/b;b=x;for(let p=0;p<i;p++)d[p]=f[p]+E*d[p];if(g%4===3&&performance.now()>I)break}return g}return{nx:n,ny:e,x:r,u:o,set(C,I,b=.42){c.fill(0),y.fill(0),P.fill(0);let g=le(Math.round(b*e),2,e-3);for(let T=0;T<n;T++)P[g*n+T]=1;for(let T=0;T<=n;T++)c[(g*t+T)*2+1]=1.6/n;for(let[T,S,x]of C){let E=le(Math.round(T*n),1,n-1),p=le(Math.round(S*e),1,e-1);for(let _=-1;_<=1;_++)for(let L=-1;L<=1;L++){let D=((p+_)*t+E+L)*2;x?y[D]=y[D+1]=1:c[D+1]+=.5/9}for(let _=-2;_<2;_++)for(let L=-2;L<2;L++)E+L>=0&&E+L<n&&p+_>=0&&p+_<e&&Math.hypot(L+.5,_+.5)<2&&(P[(p+_)*n+E+L]=1)}for(let T=0;T<i;T++)y[T]&&(o[T]=0);I&&(r.fill(1),o.fill(0))},loosen(C){let I=0;for(let b=0;b<s;b++)I+=r[b];I/=s;for(let b=0;b<s;b++)r[b]=it(r[b],I,C)},step(C,I,b){let g=performance.now();R(I,g+b);let T=0;for(let p=0;p<s;p++){A(p,o);let _=0;for(let L=0;L<8;L++){let D=0;for(let N=0;N<8;N++)D+=au[L*8+N]*M[N];_+=D*M[L]}v[p]=3*r[p]*r[p]*_,v[p]>T&&(T=v[p])}for(let p=0;p<e;p++)for(let _=0;_<n;_++){let L=0,D=0;for(let F=Math.max(0,p-1);F<=Math.min(e-1,p+1);F++)for(let O=Math.max(0,_-1);O<=Math.min(n-1,_+1);O++){let k=1.8-Math.hypot(O-_,F-p),W=F*n+O;k>0&&(L+=k*r[W]*v[W],D+=k)}let N=p*n+_;h[N]=Math.sqrt(L/D/r[N]/(T||1))}let S=0,x=1e3,E=(p,_)=>P[p]?1:le(r[p]*h[p]/_,Math.max(.02,r[p]-.1),Math.min(1,r[p]+.1));for(let p=0;p<34;p++){let _=(S+x)/2,L=0;for(let D=0;D<s;D++)L+=E(D,_);L>C*s?S=_:x=_}for(let p=0;p<s;p++)r[p]=E(p,x);return performance.now()-g}}}function fp(n){let e=1,t=1,i=1,s=null,r=null,a=[0,0,1,1],o=[],c=-1,l=null,f=1,d=.22,u=0,m=!1,y=.7,P=n.preview?.2:.22,v=n.preview,h=()=>v?[[.09,.88,1],[.91,.88,1],[.5,.76]]:m?[[.09,.8,1],[.91,.8,1],[.5,.64]]:[[.06,.9,1],[.94,.9,1],[.34,.68],[.6,.68]],M=I=>s.set(o,I,y);function A(){o=h(),y=v?.8:m?.66:.7,f=1,u=0,d=P,M(!0)}let w=(I,b)=>[le((I-a[0])/a[2],.03,.97),le((b-a[1])/a[3],.04,.96)],R=(I,b)=>o.findIndex(([g,T])=>Math.hypot(a[0]+g*a[2]-I,a[1]+T*a[3]-b)<30),C=()=>a[1]+y*a[3];return{size(I,b,g){let T=m;e=I,t=b,i=g,m=t>e;let S=v?t*.05:m?136:Math.min(104,t*.24),x=v?t*.05:m?92:62,E=v?e*.05:m?0:Math.max(24,e*.05);if(a=[E,S,e-E*2,t-S-x],s&&T===m)return;let p=v?2500:n.touch?2300:4200,_=Math.sqrt(a[2]*a[3]/p),L=Math.round(a[2]/_),D=Math.round(a[3]/_);r?.dispose(),s=Ly(L,D),r=si(L+2,D+2),A()},step(I){if(u+=I,f+=(d-f)*(1-Math.exp(-I*.8)),v){let b=.5+.32*Math.sin(Math.max(0,u-7)*.26);Math.abs(b-o[2][0])>.02&&(o[2]=[b,.76],M(),s.loosen(.02))}s.step(f,v?14:34,v?2:7)},draw(I){let{nx:b,ny:g,x:T}=s,S=r.v,x=b+2;S.fill(0);for(let L=0;L<g;L++)for(let D=0;D<b;D++)S[(L+1)*x+D+1]=T[L*b+D];let E=a[2]/b,p=a[3]/g;r.paint(I,a[0]-E,a[1]-p,a[2]+E*2,a[3]+p*2,i,{deep:E*1.4,lo:.34,hi:.98,far:E*.9});let _=v?e*.032:n.touch?13:15;for(let[L,D,N]of o)Ft(I,N?"steel":"pearl",a[0]+L*a[2],a[1]+D*a[3],_)},down(I,b){c=R(I,b),c<0&&Math.abs(b-C())<16&&(c=-2),l=[I,b,!1]},move(I,b){if(l&&(Math.hypot(I-l[0],b-l[1])>6&&(l[2]=!0),!(!l[2]||c===-1))){if(c===-2){let g=y;if(y=le((b-a[1])/a[3],.12,.9),Math.abs(y-g)<.004){y=g;return}}else{let[g,T]=w(I,b);o[c]=[g,T,o[c][2]]}M(),s.loosen(.06),f=Math.max(f,d+.05)}},up(){if(l&&!l[2]){let I=o.filter(b=>!b[2]).length;c>=0?!o[c][2]&&I>1&&o.splice(c,1):I<7&&o.push(w(l[0],c===-2?C()-12:l[1])),M(),s.loosen(.5),f=Math.min(1,d+.25)}c=-1,l=null},more:()=>[[`Keep ${Math.round(d*100)}%`,()=>{d=d===.22?.35:d===.35?.15:.22,d>f&&s.loosen(.4)}]],read:()=>{let I=o.filter(b=>!b[2]).length;return[`${Math.round(f*100)}%`,`of the block left, holding a road and ${I} ${I===1?"weight":"weights"}`]},restart:A,dispose(){r?.dispose()},peek:()=>({keep:f,nx:s.nx,ny:s.ny,balls:o.length,road:y,left:s.x.reduce((I,b)=>I+b,0)/s.x.length})}}var Ki=.1;function Dy(n,e,t=.512){let i=n*e,s=()=>Array.from({length:9},()=>new Float32Array(i)),r=s(),a=s(),o=new Float32Array(i).fill(Ki),c=new Float32Array(i),l=new Uint8Array(i),f=new Uint8Array(i),d={fx:0,fy:0},u=4/9,m=1/9,y=1/36,P=[0,3,4,1,2,7,8,5,6],v=[0,1,0,-1,0,1,-1,-1,1],h=[0,0,1,0,-1,1,1,-1,-1],M=[0,-1,-n,1,n,-1-n,1-n,1+n,n-1],A=(R,C,I,b)=>{let g=1-1.5*(I*I+b*b);R[0][C]=u*g;for(let T=1;T<9;T++){let S=3*(v[T]*I+h[T]*b);R[T][C]=(T<5?m:y)*(g+S+S*S/2)}};for(let R=0;R<i;R++)A(r,R,Ki,0),A(a,R,Ki,0);function w(){let[R,C,I,b,g,T,S,x,E]=r,[p,_,L,D,N,F,O,k,W]=a,V=[0,0,0,0,0,0,0,0,0],G=0,q=0;for(let z=1;z<e-1;z++)for(let $=1,Q=z*n+1;$<n-1;$++,Q++){if(l[Q])continue;let re=R[Q],ie,ue,_e,ge,pe,j,fe,ve;if(f[Q]){for(let Me=1;Me<9;Me++)if(l[Q+M[Me]]){let we=r[P[Me]][Q];V[Me]=we,G-=2*we*v[Me],q-=2*we*h[Me]}else V[Me]=r[Me][Q+M[Me]];ie=V[1],ue=V[2],_e=V[3],ge=V[4],pe=V[5],j=V[6],fe=V[7],ve=V[8]}else ie=C[Q-1],ue=I[Q-n],_e=b[Q+1],ge=g[Q+n],pe=T[Q-1-n],j=S[Q+1-n],fe=x[Q+1+n],ve=E[Q-1+n];let Se=re+ie+ue+_e+ge+pe+j+fe+ve,me=(ie+pe+ve-_e-j-fe)/Se,Ze=(ue+pe+j-ge-fe-ve)/Se,Ve=1-1.5*(me*me+Ze*Ze),Y=Se*m,$e=Se*y,Be=3*me,H=3*Ze,U=Be+H,K=Be-H,te=Be*Be/2,he=H*H/2,ye=U*U/2,Ee=K*K/2;o[Q]=me,c[Q]=Ze;let oe=Y*(Ve+Be+te),de=Y*(Ve+H+he),Pe=Y*(Ve-Be+te),Ne=Y*(Ve-H+he),Ae=$e*(Ve+U+ye),Te=$e*(Ve-K+Ee),ke=$e*(Ve-U+ye),ze=$e*(Ve+K+Ee),Je=ie-oe+_e-Pe+pe-Ae+j-Te+fe-ke+ve-ze,Z=ue-de+ge-Ne+pe-Ae+j-Te+fe-ke+ve-ze,Re=pe-Ae-j+Te+fe-ke-ve+ze,ce=1/(.5*(t+Math.sqrt(t*t+.55*Math.sqrt(Je*Je+Z*Z+2*Re*Re)/Se)));p[Q]=re+(Se*u*Ve-re)*ce,_[Q]=ie+(oe-ie)*ce,L[Q]=ue+(de-ue)*ce,D[Q]=_e+(Pe-_e)*ce,N[Q]=ge+(Ne-ge)*ce,F[Q]=pe+(Ae-pe)*ce,O[Q]=j+(Te-j)*ce,k[Q]=fe+(ke-fe)*ce,W[Q]=ve+(ze-ve)*ce}for(let z=0;z<n;z++)A(a,z,Ki,0),A(a,i-n+z,Ki,0);for(let z=1;z<e-1;z++){let $=z*n;A(a,$,Ki,0);for(let Q=0;Q<9;Q++)a[Q][$+n-1]=a[Q][$+n-2];o[$+n-1]=o[$+n-2],c[$+n-1]=c[$+n-2]}d.fx=G,d.fy=q;let X=r;r=a,a=X}return{W:n,H:e,ux:o,uy:c,solid:l,out:d,step:w,fill(R){let C=l.slice();l.fill(0);for(let I=2;I<e-2;I++)for(let b=3;b<n-3;b++){let g=!1;for(let T=0,S=R.length-1;T<R.length;S=T++){let[x,E]=R[T],[p,_]=R[S];E>I!=_>I&&b<(p-x)*(I-E)/(_-E)+x&&(g=!g)}g&&(l[I*n+b]=1)}for(let I=n+1;I<i-n-1;I++){l[I]?o[I]=c[I]=0:C[I]&&(A(r,I,0,0),A(a,I,0,0)),f[I]=0;for(let b=1;b<9;b++)l[I+M[b]]&&(f[I]=1)}},at(R,C,I=o,b=c){R=le(R,0,n-1.001),C=le(C,0,e-1.001);let g=R|0,T=C|0,S=R-g,x=C-T,E=T*n+g,p=(1-S)*(1-x),_=S*(1-x),L=(1-S)*x,D=S*x;return[I[E]*p+I[E+1]*_+I[E+n]*L+I[E+n+1]*D,b[E]*p+b[E+1]*_+b[E+n]*L+b[E+n+1]*D]}}}var Fy=Array.from({length:60},(n,e)=>{let t=e<30?1:-1,i=e<30?e/30:(60-e)/30,s=(1-Math.cos(i*Math.PI))/2,r=5*.17*(.2969*Math.sqrt(s)-.126*s-.3516*s*s+.2843*s**3-.1036*s**4)+.006,a=.07*Math.sin(Math.PI*s);return[s-.42,-a-t*r]}),ou={Wing:[Fy,.1],Ball:[Array.from({length:40},(n,e)=>[Math.cos(e/40*6.2832)*.27,Math.sin(e/40*6.2832)*.27]),0],Plate:[[[-.05,-.4],[.05,-.4],[.05,.4],[-.05,.4]],.3]};function dp(n){let e=1,t=1,i=1,s=null,r=!1,a=1,o="Wing",c=null,l=.1,f=null,d=null,u=null,m=[],y=null,P=0,v=0,h=0,M=0,A=1,w=n.preview?6:5,R=(g,T)=>r?[t>e?e-T*a:0,g*a]:[g*a,T*a],C=(g,T)=>r?[T/a,(e-g)/a]:[g/a,T/a];function I(){let[g]=c?[c]:ou[o],T=n.preview?s.W*.42:Math.min(s.W*.34,s.H*.6),S=c?1:T,x=Math.cos(l),E=Math.sin(l),p=s.W*(n.preview?.36:.32),_=s.H/2,L=g.map(([q,X])=>[p+(q*x-X*E)*S,_+(q*E+X*x)*S]);A=Math.max(...L.map(q=>q[0]))-Math.min(...L.map(q=>q[0])),A=Math.max(A,Math.max(...L.map(q=>q[1]))-Math.min(...L.map(q=>q[1]))),s.fill(L);let D=u.v,N=s.W;D.fill(0);let F=L.map(q=>q[0]),O=L.map(q=>q[1]),k=Math.max(1,Math.min(...F)-6|0),W=Math.min(N-2,Math.max(...F)+7|0),V=Math.max(1,Math.min(...O)-6|0),G=Math.min(s.H-2,Math.max(...O)+7|0);for(let q=V;q<=G;q++)for(let X=k;X<=W;X++){let z=!1,$=1e9;for(let Q=0,re=L.length-1;Q<L.length;re=Q++){let[ie,ue]=L[Q],[_e,ge]=L[re],pe=_e-ie,j=ge-ue;ue>q!=ge>q&&X<pe*(q-ue)/j+ie&&(z=!z);let fe=le(((X-ie)*pe+(q-ue)*j)/(pe*pe+j*j||1)),ve=X-ie-pe*fe,Se=q-ue-j*fe;$=Math.min($,ve*ve+Se*Se)}$=Math.sqrt($)*(z?1:-1),D[r?X*s.H+(s.H-1-q):q*N+X]=le(.42+($+.6)*.11)}}function b(){y=n.preview?[s.ux.slice(),s.uy.slice()]:null;let g=n.preview?22:le(Math.round(s.H*.26),20,44);m=Array.from({length:g},(T,S)=>{let x=(S+.5)/g*(s.H-4)+2;return{y:x,pts:Array.from({length:Math.ceil((s.W-2)/1.4)},(E,p)=>[s.W-2-p*1.4,x]).filter(E=>E[0]>0)}})}return{size(g,T,S){let x=s&&r;e=g,t=T,i=S,r=t>e*1.15;let E=r?t:e,p=r?e:t,_=n.preview?9e3:n.touch?15e3:3e4,L=Math.sqrt(E*p/_);if(s&&x===r&&Math.abs(Math.ceil(E/L)-s.W)<3){a=E/(s.W-1);return}a=L,s=Dy(Math.ceil(E/L)+1,Math.ceil(p/L)+1,n.preview?.518:.512),u?.dispose(),u=si(r?s.H:s.W,r?s.W:s.H),I(),b()},step(g){if(M+=g,P++,n.preview){let p=.1+.16*Math.max(0,Math.sin(M*.45-.6));Math.abs(p-l)>.02&&(l=p,I())}let T=performance.now(),S=0;for(;S<w&&(S<2||performance.now()-T<9);S++)s.step();let x=.5*Ki*Ki*A,E=.03;if(v+=(s.out.fx/x-v)*E,h+=(-s.out.fy/x-h)*E,y){let[_,L]=y;for(let D=0;D<_.length;D++)_[D]+=(s.ux[D]-_[D])*.045,L[D]+=(s.uy[D]-L[D])*.045;for(let D of m){let N=0,F=D.y;D.pts=[[N,F]];for(let O=0;O<240&&N<s.W-1;O++){let[k,W]=s.at(N,F,_,L),V=Math.hypot(k,W)||1;if([k,W]=s.at(N+k/V*.6,F+W/V*.6,_,L),V=Math.hypot(k,W),V<Ki*.03)break;N+=k/V*1.2,F+=W/V*1.2,D.pts.push([N,F])}}return}for(let p of m){for(let _ of p.pts){let[L,D]=s.at(_[0],_[1]),[N,F]=s.at(_[0]+L*S/2,_[1]+D*S/2);_[0]+=N*S,_[1]+=F*S,N<0&&(_[3]=(_[3]||0)+1)}for((!p.pts.length||p.pts[p.pts.length-1][0]>1.3)&&p.pts.push([0,p.y]);p.pts.length>1&&p.pts[1][0]>s.W-1;)p.pts.shift();for(let _=p.pts.length-1;_>0;_--){let L=p.pts[_],D=p.pts[_-1];if(L[3]>90||L[0]<s.W-1&&s.solid[(L[1]+.5|0)*s.W+(L[0]+.5|0)]){D&&(D[2]=1),p.pts.splice(_,1),p.pts[_]&&(p.pts[_][2]=1);continue}if(L[2])continue;let N=Math.hypot(L[0]-D[0],L[1]-D[1]);N>9?L[2]=1:N>2.4&&p.pts.length<560&&p.pts.splice(_,0,[(L[0]+D[0])/2,(L[1]+D[1])/2])}p.pts.length>640&&p.pts.shift()}},draw(g){let T=n.preview?1:1.25,S=(m.length-1)/2;if(g.lineJoin=g.lineCap="round",m.forEach((p,_)=>{let L=Math.abs(_-S)<1.1;g.strokeStyle=L?Dt:"rgba(11,12,13,.62)",g.lineWidth=L?T*1.5:T,g.beginPath(),p.pts.forEach((D,N)=>{let[F,O]=R(D[0],D[1]);N&&!D[2]?g.lineTo(F,O):g.moveTo(F,O)}),y||g.lineTo(...R(0,p.y)),g.stroke()}),!n.preview){let p=t>e,_=0,L=p?0:-20,D=p?250:270,N=p?200:170;g.save(),g.globalCompositeOperation="destination-out",g.translate(_,L),g.scale(D,N);let F=g.createRadialGradient(.3,p?.52:.44,0,.3,p?.52:.44,.62);F.addColorStop(0,"#000"),F.addColorStop(.55,"#000"),F.addColorStop(1,"#0000"),g.fillStyle=F,g.fillRect(-.4,0,1.6,1.2),g.restore()}let x=r?e-(s.H-1)*a-a/2:-a/2,E=-a/2;u.paint(g,x,E,(r?s.H:s.W)*a,(r?s.W:s.H)*a,i,{deep:a*2.2,lo:.42,hi:1,far:a*1.6}),d&&_i(g,d,Mt,3)},down(g,T){let[S,x]=C(g,T),E=s.W*.32,p=s.H/2;Math.hypot(S-E,x-p)<A*.62?f=[Math.atan2(x-p,S-E),l,S,x]:d=[[g,T]]},move(g,T){if(f){let[,S]=C(g,T),x=le(f[1]+(S-f[3])/s.H*2.6*(f[2]<s.W*.32?-1:1),-1.2,1.2);Math.abs(x-l)>.012&&(l=x,I())}else if(d){let S=d[d.length-1];Math.hypot(g-S[0],T-S[1])>5&&d.push([g,T])}},up(){f=null;let g=d;if(d=null,!g)return;let T=g.map(([N,F])=>C(N,F)),S=T.map(N=>N[0]),x=T.map(N=>N[1]),E=Math.max(...S)-Math.min(...S),p=Math.max(...x)-Math.min(...x);if(Math.min(E,p)<5||T.length<8)return n.tell?.("Draw a closed shape",2500);let _=Math.min(1,s.W*.4/E,s.H*.6/p),L=(Math.max(...S)+Math.min(...S))/2,D=(Math.max(...x)+Math.min(...x))/2;c=T.map(([N,F])=>[(N-L)*_,(F-D)*_]),l=0,I()},key(g,T){if(T){if(g==="ArrowUp"||g==="ArrowRight")l=le(l+.05,-1.2,1.2);else if(g==="ArrowDown"||g==="ArrowLeft")l=le(l-.05,-1.2,1.2);else return;I()}},more:()=>[[c?"Yours":o,()=>{let g=Object.keys(ou);o=c?g[0]:g[(g.indexOf(o)+1)%g.length],c=null,l=ou[o][1],I()}]],read:()=>[Math.max(0,v).toFixed(2),`drag. Lift: ${h.toFixed(2)}`],restart(){c=null,o="Wing",l=.1,s=null,this.size(e,t,i)},dispose(){u?.dispose()},peek:()=>({drag:v,lift:h,tilt:l,name:o,own:!!c,W:s.W,H:s.H,ok:s.ux.every(isFinite)})}}function Ny(n,e=1e4){let t=new Map,i=e-1,s=e+1,r=0,a=e,o=e,c=0,l=[],f=h=>t.get(h)||0,d=(h,M)=>{M?t.set(h,M):t.delete(h)},u=()=>{for(let h=0;f(i)<=0&&h<300;h++)i--;for(let h=0;f(s)>=0&&h<300;h++)s++};for(let h=1;h<90;h++){let M=20+18*Math.sqrt(h);d(e-h,Math.round(M*(.5+n()))),d(e+h,-Math.round(M*(.5+n())))}function m(h,M){let A=o,w=M,R=0;for(let C=0;C<400&&w>0;C++){u();let I=h>0?s:i,b=Math.abs(f(I)),g=Math.min(b,w);if(!g)break;d(I,f(I)+h*g),w-=g,R+=g*I,o=I,l.push([I,h*g])}return u(),{got:M-w,price:R/Math.max(1,M-w),from:A,to:o}}function y(h,M,A){(h>0?M>=s:M<=i)||(d(M,f(M)+h*A),h>0?i=Math.max(i,M):s=Math.min(s,M))}function P(h){c+=h,l=[],a+=yn(n)*5.5*Math.sqrt(h),r+=(-r*.5+yn(n)*.9/Math.sqrt(h)*.55)*h;let M=(i+s)/2;for(let A=v(420*h);A>0;A--){let w=n()<.5+le((a-M)*.006,-.2,.2)?1:-1,R=1+Math.floor(-Math.log(n()||1e-9)*13*(n()<.3?2.4:1)),C=n()<.015&&R>6;y(w,w>0?s-R:i+R,C?260+n()*500|0:4+n()*26|0)}for(let[A,w]of t){let R=Math.abs(A-M);R>130?t.delete(A):n()<h*(.3+R*.004)&&d(A,Math.trunc(w*n()*.9))}for(let A=v(30*h*(1+Math.abs(r)*.9));A>0;A--){let w=.5+.34*Math.tanh(r*.9+(a-M)*.035);m(n()<w?1:-1,8+Math.exp(yn(n)*.9+3)|0)}u()}let v=h=>{let M=0,A=Math.exp(-h);if(h>30)return Math.max(0,Math.round(h+yn(n)*Math.sqrt(h)));let w=n();for(;w>A;)M++,w*=n();return M};return{step:P,take:m,book:t,get bid(){return i},get ask(){return s},get last(){return o},get trades(){return l},get mid(){return(i+s)/2},get time(){return c}}}function pp(n){let e=1,t=1,i=1,s=null,r=null,a=null,o=0,c=3,l=6,f=0,d=0,u=1e4,m=[],y=[],P=0,v=1e4,h=0,M=90,A=0,w=0,R=60,C=new Map,I=It(n.preview?12:Date.now()&65535),b=n.preview?.1:.075,g=_=>`$${(_/100).toFixed(2)}`,T=()=>{s=Ny(I),m=[],y=[],C.clear();for(let _=0;_<40;_++)s.step(.1);if(u=v=s.mid,o)for(let _=0;_<o;_++)E()},S=()=>Math.ceil(R);function x(_){let L=1-Math.exp(-_*5);for(let[D,N]of s.book){let F=Math.abs(N),O=C.get(D)||0;C.set(D,O+(F-O)*L)}for(let[D,N]of C)s.book.has(D)||(N<1?C.delete(D):C.set(D,N*(1-L)))}function E(){s.step(b),x(b);let _=Math.floor(s.mid-75),L=new Uint8Array(150);for(let F=0;F<150;F++){let O=C.get(_+F)||0;L[F]=Math.round(255*(1-Math.exp(-O/420)))}let D=0,N=0;for(let[,F]of s.trades)F>0?D+=F:N-=F;m.push({lo:_,c:L,p:v+=(s.mid-v)*.45,bid:s.bid,ask:s.ask,buy:D,sell:N}),m.length>o+2&&(m.shift(),y=y.filter(F=>--F.i>0))}function p(_){let L=s.mid,D=s.take(_,900);if(!D.got)return;y.push({i:m.length-1,p:D.to,side:_});let N=Math.max(1,Math.round(Math.abs(s.mid-L)));n.tell?.(`You ${_>0?"bought":"sold"} ${D.got} at ${g(D.price)} on average. That moved the price ${N} ${N===1?"cent":"cents"}`,5e3)}return{size(_,L,D){e=_,t=L,i=D;let N=n.preview;for(M=N?e*.17:t>e?92:168,A=N?0:t>e?148:t<500?78:132,w=N?0:58,R=N||t<500?34:52,l=(t-A-w)/R,c=N?3:t>e?2.5:4,o=Math.ceil((e-M)/c)+1,r=Object.assign(document.createElement("canvas"),{width:o+1,height:600}),a=r.getContext("2d"),s||T();m.length<o;){let F=m[0];F?m.unshift({...F,buy:0,sell:0}):E()}for(;m.length>o+2;)m.shift()},step(_){for(P+=_,d+=_;d>b;)d-=b,E();u+=(s.mid-u)*(1-Math.exp(-_*1.4))},draw(_){let L=t-A-w,D=z=>A+L/2-(z-u)*l,N=m.length,F=d/b,O=z=>e-M-(N-1-z+F)*c,k=Math.floor(u-75),W=a.createImageData(o+1,600),V=W.data;for(let z=Math.max(0,N-o-1),$=o+1-(N-z);z<N;z++,$++){let{lo:Q,c:re}=m[z];if(!($<0))for(let ie=0;ie<150;ie++){let ue=k+149-ie-Q;if(ue<0||ue>149)continue;let _e=re[ue]*.62;for(let ge=0;ge<3;ge++){let pe=((ie*4+ge)*(o+1)+$)*4;V[pe]=11,V[pe+1]=12,V[pe+2]=13,V[pe+3]=_e}}}a.putImageData(W,0,0),_.save(),_.beginPath(),_.rect(0,A,e-M,L),_.clip(),_.imageSmoothingEnabled=!1,_.drawImage(r,O(N-1)-o*c,D(k+149)-l/2,(o+1)*c,150*l),_.imageSmoothingEnabled=!0;let G=n.preview?1.8:2.4;for(let[z,$]of[["rgba(246,246,244,.9)",G*3],[Dt,G]]){_.strokeStyle=z,_.lineWidth=$,_.lineJoin="round",_.beginPath();for(let Q=0;Q<N;Q++){let re=O(Q)+c/2,ie=D(m[Q].p);Q?_.lineTo(re,ie):_.moveTo(re,ie)}_.lineTo(e-M,D(v)),_.stroke()}for(let z of y){let $=O(z.i)+c/2,Q=D(m[z.i].p);_.fillStyle="#fff",_.strokeStyle=Mt,_.lineWidth=2,_.beginPath(),_.arc($,Q,6,0,7),_.fill(),_.stroke()}_.restore();let q=e-M+(n.preview?6:10),X=M-(n.preview?8:t>e?58:88);for(let[z,$]of C){let Q=D(z);if(Q<A||Q>A+L)continue;let re=X*(1-Math.exp(-$/420));_.fillStyle=z<=s.bid?"rgba(11,12,13,.85)":"rgba(11,12,13,.42)",_.fillRect(q,Q-l/2+.75,re,Math.max(1,l-1.5))}if(!n.preview){let z=t>e?13:15,$=10;for(let ue=Math.ceil((u-R/2+2)/$)*$;ue<u+R/2-1;ue+=$)Math.abs(ue-v)>3&&en(_,g(ue),e-(t>e?8:18),D(ue)+z*.35,z,Yi,"right");let Q=D(v);_.fillStyle=Dt;let re=t>e?50:66,ie=z+10;_.beginPath(),_.roundRect?_.roundRect(e-re-(t>e?3:10),Q-ie/2,re,ie,4):_.rect(e-re-10,Q-ie/2,re,ie),_.fill(),en(_,g(v),e-(t>e?8:18),Q+z*.35,z,"#fff","right")}},key(_,L){L&&(_==="ArrowUp"&&p(1),_==="ArrowDown"&&p(-1))},more:()=>[["Buy 900",()=>p(1)],["Sell 900",()=>p(-1)]],read:()=>{let _=s.ask-s.bid;return[g(v),`buyers and sellers are ${_} ${_===1?"cent":"cents"} apart`]},restart:T,peek:()=>({last:s.last,bid:s.bid,ask:s.ask,levels:s.book.size,mine:y.length})}}var Uy=Uint16Array.from({length:65536},(n,e)=>Qn.toHalfFloat((e-32768)/4096)),lu=n=>Uy[n<=-8?0:n>=7.99?65535:n*4096+32768|0],ky=.105,mp=[.55,.75];function gp(n){let e=1,t=1,i=1,s=0,r=0,a,o,c,l,f=1,d=0,u=[],m=-1,y=null,P=!1,v=1.2,h=null,M=null,A=null,w=null,R=null,C=It(4),I=Array.from({length:7},(L,D)=>{let N=[.5,1.9,3.3,4.4,5.6,.1,2.6][D],F=[10,13.5,12,17,15,24,29][D];return{x:Math.cos(N)*F,y:Math.sin(N)*F,s:Math.sqrt(F)*.62,a:.74/Math.pow(F/9,1.05),p:D*1.7}}),b,g,T,S;function x(L,D,N,F){let O=L/f,k=D/f,W=Math.max(1.5,N/f),V=Math.ceil(W*3.4);for(let G=Math.max(1,k-V|0);G<Math.min(r-1,k+V);G++)for(let q=Math.max(1,O-V|0);q<Math.min(s-1,O+V);q++){let X=((q-O)**2+(G-k)**2)/(W*W);X<11&&(o[G*s+q]+=F*Math.exp(-X)*(1-X*.55))}}function E(){let L=Math.min(e,t);u=[["steel",.36,.42,.066],["black",.62,.6,.088],["pearl",.7,.3,.048]].map(([D,N,F,O])=>({k:D,x:N*e,y:F*t,r:O*L*(n.preview?1.15:1),vx:0,vy:0}))}function p(L){if(R===L)return;R=L;let D=n.preview?n.touch?220:420:n.touch?240:400,N=new Yt(1,1,D,Math.round(D*t/e));M=new Pt(8,8,{type:Ct,depthBuffer:!1,samples:4});let F={T:{value:null},size:{value:new Qe},deep:{value:1}};h=new Gt;let O=new ft(N,new Rt({depthTest:!1,depthWrite:!1,side:pn,transparent:!0,blending:ds,blendEquation:xi,blendSrc:vi,blendDst:vi,uniforms:F,vertexShader:`precision highp float;uniform sampler2D T;uniform vec2 size;uniform float deep;varying vec2 a,b;${Xs} void main(){vec2 s=vec2(uv.x,1.-uv.y)*1.36-.18;vec2 G=cubic(T,clamp(s,0.,1.),0).gb;a=s*size;b=a-G*deep*1.0;vec2 q=b/size;gl_Position=vec4(q.x*2.-1.,q.y*2.-1.,0.,1.);}`,fragmentShader:`precision highp float;varying vec2 a,b;uniform sampler2D T;uniform vec2 size;uniform float deep;${Xs}
      vec2 G(vec2 p){return cubic(T,clamp(p/size,0.,1.),0).gb;}
      void main(){float e=size.x/float(textureSize(T,0).x)*.75;vec2 x=(G(a+vec2(e,0.))-G(a-vec2(e,0.)))*deep/(2.*e),y=(G(a+vec2(0.,e))-G(a-vec2(0.,e)))*deep/(2.*e);float n=(1.-x.x)*(1.-y.y)-x.y*y.x;gl_FragColor=vec4(1./sqrt(n*n+.0045));}`}));O.frustumCulled=!1,h.add(O);let k={...F,C:{value:M.texture},B:{value:[0,1,2].map(()=>new Et)},tile:{value:100},unit:{value:1}};w=new Gt;let W=new ft(new Yt(2,2),new Rt({depthTest:!1,depthWrite:!1,blending:Vt,uniforms:k,vertexShader:"varying vec2 q;void main(){q=vec2(uv.x,1.-uv.y);gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`precision highp float;varying vec2 q;uniform sampler2D T,C;uniform vec2 size;uniform float deep,tile,unit;uniform vec4 B[3];${Xs}
      float hash(vec2 p){vec3 a=fract(vec3(p.xyx)*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
      float ray(vec2 s,vec2 w){return texture2D(C,s).r*.28+(texture2D(C,s+w*vec2(1.,.4)).r+texture2D(C,s+w*vec2(-.4,1.)).r+texture2D(C,s-w*vec2(1.,.4)).r+texture2D(C,s-w*vec2(-.4,1.)).r)*.18;}
      vec3 light(vec2 f){vec2 s=f/size,w=vec2(deep*.0115)/size;float l=ray(s,w);l=l/(1.+l*.05);return vec3(l);}
      void main(){vec2 p=q*size;vec3 g=cubic(T,q,0).rgb;vec2 G=g.gb,f=p-G*deep*.62;vec2 c=abs(fract(f/tile)-.5)*tile,id=floor(f/tile);float j=tile*.5-max(c.x,c.y),seam=1.-smoothstep(unit*.8,unit*2.2,j),tone=hash(id+3.);vec3 stone=vec3(.80,.815,.80)*(.945+.075*tone);stone*=mix(1.,.60,seam);stone*=.985+.03*hash(floor(f/unit*.8));
       vec3 L=light(f);float sh=1.;for(int i=0;i<3;i++){float d=length(f-B[i].xy-vec2(${mp[0]},${mp[1]})*deep*.62)/B[i].z;sh*=mix(.16,1.,smoothstep(.72,1.22,d));float e=length(p-B[i].xy)/B[i].z;sh*=mix(.62,1.,smoothstep(.96,1.10,e));}
       vec3 col=stone*(vec3(.235,.27,.29)*(1.-.35*(1.-sh))+vec3(.80,.765,.70)*(L*.41+.07)*sh);col*=vec3(.66,.925,.95);
       vec3 n=normalize(vec3(-G*1.15,1.)),r=vec3(2.*n.z*n.x,-2.*n.z*n.y,2.*n.z*n.z-1.);float F=.035+.9*pow(1.-n.z,3.);float sky=smoothstep(-.7,.9,r.y*.8-r.x*.5);col+=vec3(1.,.99,.97)*(.25+1.9*sky*sky)*F;
       col=col*1.18;col=col*(2.51*col+.03)/(col*(2.43*col+.59)+.14);gl_FragColor=vec4(pow(clamp(col,0.,1.),vec3(1./2.2))+(hash(gl_FragCoord.xy)-.5)/255.,1.);}`}));W.frustumCulled=!1,w.add(W),w.u=k}let _=(L,D)=>{let N=le(L/f|0,1,s-2),F=le(D/f|0,1,r-2),O=F*s+N;return[c[O*4+4]-c[O*4-4],c[(O+s)*4]-c[(O-s)*4]]};return{size(L,D,N){let F=e,O=t;e=L,t=D,i=N;let k=n.preview?15e3:n.touch?22e3:46e3;if(f=Math.sqrt(e*t/k),s=Math.ceil(e/f)+1,r=Math.ceil(t/f)+1,a=new Float32Array(s*r),o=new Float32Array(s*r),c=new Float32Array(s*r*4),l?.dispose(),l=new ei(new Uint16Array(s*r*4),s,r,cn,Ct),l.minFilter=l.magFilter=gt,[b,g]=[0,1].map(()=>I.map(()=>new Float32Array(s))),[T,S]=[0,1].map(()=>I.map(()=>new Float32Array(r))),u.length)for(let W of u)W.x*=e/F,W.y*=t/O;else E();R=null,M?.dispose()},step(L){d+=L;let D=n.preview?3:2;d>v&&(v=d+(P?.05+C()*.08:n.preview?1.6+C()*2:3+C()*3),(P||n.preview)&&x(C()*e,C()*t,Math.min(e,t)*(P?.012:.09),P?-.42:-.05));for(let G=0;G<D;G++){for(let q=1;q<r-1;q++)for(let X=1,z=q*s+1;X<s-1;X++,z++)o[z]=(o[z]+((a[z-1]+a[z+1]+a[z-s]+a[z+s])*.25-a[z])*.62)*.9925;for(let q=0;q<a.length;q++)a[q]+=o[q];for(let q=0;q<s;q++)a[q]=a[q+s],a[(r-1)*s+q]=a[(r-2)*s+q];for(let q=0;q<r;q++)a[q*s]=a[q*s+1],a[q*s+s-1]=a[q*s+s-2]}let N=Math.max(e,t);I.forEach((G,q)=>{for(let X=0;X<s;X++){let z=G.x*X*f/N*1.7-G.s*d+G.p;b[q][X]=Math.sin(z)*G.a,g[q][X]=Math.cos(z)*G.a}for(let X=0;X<r;X++){let z=G.y*X*f/N*1.7;T[q][X]=Math.sin(z),S[q][X]=Math.cos(z)}});let F=0;for(let G=0;G<a.length;G+=7)F+=a[G];F/=a.length/7;for(let G=0,q=0;G<r;G++)for(let X=0;X<s;X++,q++){let z=a[q]-F;for(let $=0;$<7;$++)z+=b[$][X]*S[$][G]+g[$][X]*T[$][G];c[q*4]=z}let O=26/(N/f)*10,k=l.image.data,W=N/f/100*.56;for(let G=0,q=0;G<r;G++)for(let X=0;X<s;X++,q++){let z=X?q-1:q,$=X<s-1?q+1:q,Q=G?q-s:q,re=G<r-1?q+s:q;k[q*4]=lu(c[q*4]),k[q*4+1]=lu((c[$*4]-c[z*4])*W),k[q*4+2]=lu((c[re*4]-c[Q*4])*W)}l.needsUpdate=!0;let V=Math.min(e,t);u.forEach((G,q)=>{if(q===m&&y){let z=G.x,$=G.y;G.x+=(y[0]-G.x)*Math.min(1,L*14),G.y+=(y[1]-G.y)*Math.min(1,L*14),G.vx=(G.x-z)/L,G.vy=(G.y-$)/L}else{let[z,$]=_(G.x,G.y);G.vx+=-z*W*V*1.5*L,G.vy+=-$*W*V*1.5*L;let Q=Math.exp(-L*.9);G.vx*=Q,G.vy*=Q,G.x+=G.vx*L,G.y+=G.vy*L}G.x<G.r&&(G.x=G.r,G.vx=Math.abs(G.vx)*.6),G.x>e-G.r&&(G.x=e-G.r,G.vx=-Math.abs(G.vx)*.6),G.y<G.r&&(G.y=G.r,G.vy=Math.abs(G.vy)*.6),G.y>t-G.r&&(G.y=t-G.r,G.vy=-Math.abs(G.vy)*.6);let X=Math.hypot(G.vx,G.vy);if(X>V*.05){let z=Math.min(1,X/V)*(n.preview?.05:.1);x(G.x+G.vx/X*G.r*.8,G.y+G.vy/X*G.r*.8,G.r*.55,z),x(G.x-G.vx/X*G.r*.8,G.y-G.vy/X*G.r*.8,G.r*.55,-z)}for(let z of u){if(z===G)continue;let $=z.x-G.x,Q=z.y-G.y,re=Math.hypot($,Q)||1,ie=G.r+z.r-re;if(ie>0){let ue=$/re,_e=Q/re;G.x-=ue*ie/2,G.y-=_e*ie/2,z.x+=ue*ie/2,z.y+=_e*ie/2;let ge=(G.vx-z.vx)*ue+(G.vy-z.vy)*_e;ge>0&&(G.vx-=ue*ge*.9,G.vy-=_e*ge*.9,z.vx+=ue*ge*.9,z.vy+=_e*ge*.9)}}})},draw(L){let D=Math.round(e*i),N=Math.round(t*i),F=Li(D,N);if(!F){L.fillStyle="#b9d3d6",L.fillRect(0,0,e,t);for(let V of u)Kt(L,V.k,V.x,V.y,V.r);return}if(p(F),n.preview&&!ys(F,[[w,null],[h,M]]))return;let O=w.u,k=Math.max(e,t),W=n.touch?Math.min(1.1,1e3/D):Math.min(1.7,2e3/D);M.setSize(Math.round(D*W),Math.round(N*W)),O.T.value=l,O.size.value.set(D,N),O.deep.value=k*ky*i*(n.preview?.92:.72),O.tile.value=Math.min(e,t)*i/(n.preview?3:5),O.unit.value=Math.max(1,i*.9),u.forEach((V,G)=>O.B.value[G].set(V.x*i,V.y*i,V.r*i,0)),F.r.setRenderTarget(M),F.r.clear(),F.r.render(h,F.cam),Di(F,w,L,D,N,0,0,e,t);for(let V of u)Kt(L,V.k,V.x,V.y,V.r)},down(L,D){y=[L,D],m=u.findIndex(N=>Math.hypot(N.x-L,N.y-D)<N.r+14),m<0&&x(L,D,Math.min(e,t)*.034,-.42)},move(L,D){let N=y||[L,D],F=Math.hypot(L-N[0],D-N[1]);m<0&&F>1&&F<300&&x(L,D,Math.min(e,t)*.026,-Math.min(.11,F*.005)),y=[L,D]},up(){m=-1,n.touch&&(y=null)},out(){m<0&&(y=null)},read:()=>null,restart(){a.fill(0),o.fill(0),u=[],E()},redo:"Calm",more:()=>[[P?"Stop the rain":"Rain",()=>{P=!P,v=d}]],dispose(){l?.dispose(),M?.dispose()},peek:()=>({nx:s,ny:r,balls:u.map(L=>[L.x|0,L.y|0]),rain:P,top:a.reduce((L,D)=>Math.max(L,Math.abs(D)),0)})}}var Oa=[["Coral",.056,.062],["Maze",.03,.057],["Spots",.035,.0648],["Worms",.054,.063]];function xp(n){let e=1,t=1,i=0,s=1,r=0,a=0,o,c,l,f,d=null,u=1,m=0,y=0,P=null,v=!1,h=0,M=[0,0],A=10,w=0,R=It(12);function C(T,S,x){let E=T/u,p=S/u;for(let _=Math.max(1,p-x|0);_<=Math.min(a-2,p+x);_++)for(let L=Math.max(1,E-x|0);L<=Math.min(r-2,E+x);L++)if((L-E)**2+(_-p)**2<=x*x){let D=_*r+L;c[D]=.5+R()*.1,o[D]=.35}}function I(){o.fill(1),c.fill(0),M=[e/2,t/2];for(let T=0;T<9;T++){let S=T/9*6.2832+R()*.5;C(M[0]+Math.cos(S)*A*(1.5+R()*.5),M[1]+Math.sin(S)*A*(1.5+R()*.5),2.6)}y=0}function b(){let[,T,S]=Oa[m],x=T+S;for(let E=1;E<a-1;E++){let p=E*r+1;for(let _=1;_<r-1;_++,p++){let L=o[p],D=c[p],N=L*D*D;l[p]=L+.208*(o[p-1]+o[p+1]+o[p-r]+o[p+r]-4*L)-N+T*(1-L),f[p]=D+.104*(c[p-1]+c[p+1]+c[p-r]+c[p+r]-4*D)+N-x*D}}for(let E=0;E<r;E++)l[E]=l[(a-1)*r+E]=1,f[E]=f[(a-1)*r+E]=0;for(let E=0;E<a;E++)l[E*r]=l[E*r+r-1]=1,f[E*r]=f[E*r+r-1]=0;[o,l]=[l,o],[c,f]=[f,c]}function g(){let T=M[0]/u,S=M[1]/u,x=A/u*1.75;for(let E=Math.max(1,S-x|0);E<=Math.min(a-2,S+x);E++)for(let p=Math.max(1,T-x|0);p<=Math.min(r-2,T+x);p++){let _=Math.hypot(p-T,E-S)/x;if(_<1){let L=E*r+p,D=_<.72?0:(_-.72)/.28;c[L]*=.75+.25*D}}}return{size(T,S,x){let E=n.preview?0:S>T?148:108,p=!n.preview&&S<500?34:n.preview?0:54;if(r&&Math.abs(T-e)+Math.abs(S-E-p-t)<4){s=x;return}e=T,t=S-E-p,i=E,s=x;let _=n.preview?11500:n.touch?19e3:4e4;u=Math.sqrt(e*t/_),r=Math.ceil(e/u)+1,a=Math.ceil(t/u)+1,[o,c,l,f]=[0,1,2,3].map(()=>new Float32Array(r*a)),A=Math.max(12,Math.min(e,t)*(n.preview?.065:.042)),d?.dispose(),d=si(r,a),I(),h=n.preview?1500:0},step(T){y+=T;let S=performance.now();for(;h>0&&performance.now()-S<7;)b(),g(),h--;let x=n.preview?7:n.touch?9:12;for(let p=0;p<x;p++)b();g(),P&&v==="draw"&&C(P[0],P[1],2.6),n.preview&&y>34&&(m=(m+1)%3,I());let E=0;for(let p=0;p<c.length;p+=5)c[p]>.16&&E++;w=E*5/c.length},draw(T){let S=d.v;for(let x=0;x<S.length;x++)S[x]=c[x]*2.3;d.paint(T,0,i,r*u,a*u,s,{deep:u*3,lo:.3,hi:.86,far:u*3}),Ft(T,"steel",M[0],M[1]+i,A)},down(T,S){S-=i,Math.hypot(T-M[0],S-M[1])<A+14?v="stone":(v="draw",P=[T,S])},move(T,S){if(S-=i,v==="stone")M=[le(T,A,e-A),le(S,A,t-A)];else if(v==="draw"){let x=P,E=Math.hypot(T-x[0],S-x[1]),p=Math.ceil(E/(u*3));for(let _=1;_<=p;_++)C(x[0]+(T-x[0])*_/p,x[1]+(S-x[1])*_/p,2.6);P=[T,S]}},up(){v=!1,P=null},read:()=>[Math.round(w*100)+"%","of the dish covered"],restart:I,redo:"Clear",more:()=>[[Oa[(m+1)%Oa.length][0],()=>{m=(m+1)%Oa.length}]],dispose(){d?.dispose()},peek:()=>({nx:r,ny:a,full:w,kind:Oa[m][0],bad:c.some(T=>!(T>-1&&T<2))})}}function yp(n){let e=1,t=1,i=0,s,r,a,o,c,l,f,d,u,m=1,y=0,P=0,v=0,h=null,M=4,A=1,w,R=0,C=It(21),I=new Int32Array(8),b=new Float32Array(8),g=null;function T(){for(let x=0;x<i;x++){let E=C()*6.2832,p=Math.sqrt(C())*A*.22;s[x]=e/2+Math.cos(E)*p,r[x]=t/2+Math.sin(E)*p,a[x]=.3+C()*.4,o[x]=A*.24,c[x]=(C()-.5)*A*.1,l[x]=0}}function S(){if(g)return g;g=document.createElement("canvas"),g.width=g.height=64;let x=g.getContext("2d"),E=x.createRadialGradient(32,32,0,32,32,32);for(let[p,_]of[[0,.34],[.4,.21],[.7,.07],[1,0]])E.addColorStop(p,`rgba(12,13,18,${_})`);return x.fillStyle=E,x.fillRect(0,0,64,64),g}return{size(x,E){let p=e,_=t,L=i;e=x,t=E,A=Math.min(Math.max(e,t*1.1),t*1.6);let D=n.preview?260:n.touch?420:900;if(M=n.preview?Math.max(2.6,e*.0125):n.touch?4.4:6,D!==L)i=D,[s,r,a,o,c,l,f]=Array.from({length:7},()=>new Float32Array(i)),d=new Int32Array(i),w=Array.from({length:i},(N,F)=>F),T();else for(let N=0;N<i;N++)s[N]*=e/p,r[N]*=t/_;m=A*.055,y=Math.ceil(e/m)+2,P=Math.ceil(t/m)+2,u=new Int32Array(y*P)},step(x){v+=x;let E=A*.27,p=e/2+Math.sin(v*.37)*e*.24+Math.sin(v*.91)*e*.06,_=t/2+Math.sin(v*.53+1)*t*.2,L=.5+.3*Math.sin(v*.61),D=h||(n.preview&&v%13>9.5?[e*((v%13-9.5)/3.5),t*(.3+.4*Math.sin(Math.floor(v/13)*2.4)**2)]:null),N=A*(n.preview?.17:.13),F=M*4.7;u.fill(-1);for(let k=0;k<i;k++){let W=le(r[k]/m|0,0,P-1)*y+le(s[k]/m|0,0,y-1);d[k]=u[W],u[W]=k}let O=0;for(let k=0;k<i;k++){let W=0,V=le(s[k]/m|0,0,y-1),G=le(r[k]/m|0,0,P-1);for(let fe=Math.max(0,G-1);fe<=Math.min(P-1,G+1);fe++)for(let ve=Math.max(0,V-1);ve<=Math.min(y-1,V+1);ve++){let Se=0;for(let me=u[fe*y+ve];me>=0&&Se<26;me=d[me]){if(me===k)continue;Se++;let Ze=s[me]-s[k],Ve=r[me]-r[k],Y=(a[me]-a[k])*A*.3,$e=Ze*Ze+Ve*Ve+Y*Y;if(W<7||$e<b[W-1]){let Be=W<7?W++:6;for(;Be>0&&b[Be-1]>$e;)b[Be]=b[Be-1],I[Be]=I[Be-1],Be--;b[Be]=$e,I[Be]=me}}}let q=0,X=0,z=0;if(W){let fe=0,ve=0,Se=0,me=0,Ze=0,Ve=0;for(let Y=0;Y<W;Y++){let $e=I[Y],Be=Math.sqrt(b[Y])||1;if(fe+=s[$e],ve+=r[$e],Se+=a[$e],me+=o[$e],Ze+=c[$e],Ve+=l[$e],Be<F){let H=(1-Be/F)*A*3.4;q-=(s[$e]-s[k])/Be*H,X-=(r[$e]-r[k])/Be*H,z-=Math.sign(a[$e]-a[k])*(1-Be/F)*2.6}}q+=(fe/W-s[k])*5+(me/W-o[k])*4.2,X+=(ve/W-r[k])*5+(Ze/W-c[k])*4.2,z+=(Se/W-a[k])*3+(Ve/W-l[k])*3}let $=p-s[k],Q=_-r[k],re=Math.hypot($,Q)||1;q+=$/re*Math.min(re,A*.35)*1.05,X+=Q/re*Math.min(re,A*.35)*1.05,z+=(L-a[k])*1.4,O+=re;let ie=0;if(D){let fe=s[k]-D[0],ve=r[k]-D[1],Se=Math.hypot(fe,ve)||1;Se<N&&(ie=1-Se/N,q+=fe/Se*ie*A*8,X+=ve/Se*ie*A*8,z+=(a[k]>.5?1:-1)*ie*5)}f[k]=Math.max(f[k]*Math.exp(-x*1.6),ie);let ue=(s[k]-e/2)/(e*.43),_e=(r[k]-t/2)/(t*.4),ge=Math.hypot(ue,_e);if(ge>.86){let fe=(ge-.86)*A*9/ge;q-=ue*fe,X-=_e*fe}o[k]+=(q+(C()-.5)*A*.6)*x,c[k]+=(X+(C()-.5)*A*.6)*x,l[k]=le((l[k]+z*x)*.99,-.8,.8);let pe=Math.hypot(o[k],c[k])||1,j=le(pe,E*.7,E*(1.35+f[k]*.9))/pe;o[k]*=j,c[k]*=j}for(let k=0;k<i;k++)s[k]=le(s[k]+o[k]*x,1,e-1),r[k]=le(r[k]+c[k]*x,1,t-1),a[k]=le(a[k]+l[k]*x,.02,1);R=O/i/A,h&&(h[2]=(h[2]||0)+x),vp.f=D},draw(x){let E=S();w.sort((_,L)=>a[_]-a[L]);for(let _ of w){let L=M*(.62+a[_]*.95),D=M*(1+a[_]*6.5),N=L*(1.5+a[_]*1.5);x.globalAlpha=1-a[_]*.55,x.drawImage(E,s[_]+D*.62-N,r[_]+D-N,N*2,N*2)}x.globalAlpha=1;for(let _ of w)Kt(x,"black",s[_],r[_],M*(.62+a[_]*.95));let p=vp.f;if(p&&(h||n.preview)){let _=M*2.6,L=_*2;x.drawImage(E,p[0]+_*1.1-L,p[1]+_*1.7-L,L*2,L*2),Kt(x,"steel",p[0],p[1],_)}},down(x,E){h=[x,E,0]},move(x,E){(h||!n.touch)&&(h=[x,E,h?.[2]||0])},up(){n.touch&&(h=null)},out(){h=null},read:()=>[i,"birds, each watching seven"],restart:T,redo:"Regroup",peek:()=>({n:i,loose:R,bad:s.some(x=>!(x>=0&&x<=e))})}}var vp={};var Ba=56,_p=["Prism","Drop","Lens","Block"],Oy=(()=>{let n=(i,s,r,a,o)=>s*Math.exp(-.5*((i-r)*(i<r?a:o))**2),e=[],t=[0,0,0];for(let i=0;i<Ba;i++){let s=400+290*(i+.5)/Ba,r=n(s,.362,442,.0624,.0374)+n(s,1.056,599.8,.0264,.0323)+n(s,-.065,501.1,.049,.0382),a=n(s,.821,568.8,.0213,.0247)+n(s,.286,530.9,.0613,.0322),o=n(s,1.217,437,.0845,.0278)+n(s,.681,459,.0385,.0725),c=[3.2406*r-1.5372*a-.4986*o,-.9689*r+1.8758*a+.0415*o,.0557*r-.204*a+1.057*o].map(l=>Math.max(0,l+.02));c.forEach((l,f)=>{t[f]+=l}),e.push([s/1e3,c])}return e.map(([i,s])=>[1.385+.0345/(i*i),s.map((r,a)=>r/t[a])])})();function Mp(n){let e=1,t=1,i=1,s=0,r=[.5,.5],a=.12,o=1,c=0,l=null,f=!0,d=null,u=null,m=null,y=null,P=null,v=0,h=[],M=!1,A=Ba*(n.preview?14:22)*7;function w(){let g=o;if(M=!1,s===0){let T=g*.27;h=[0,1,2].map(S=>[Math.cos(-Math.PI/2+S*2.0944)*T,Math.sin(-Math.PI/2+S*2.0944)*T])}else if(s===3){let T=g*.105,S=g*.25;h=[[-T,-S],[T,-S],[T,S],[-T,S]]}else if(s===1)M=!0,h=Array.from({length:120},(T,S)=>{let x=S/120*6.2832;return[Math.cos(x)*g*.21,Math.sin(x)*g*.21]});else{M=!0;let T=g*.4,S=g*.25,x=Math.sqrt(T*T-S*S),E=Math.asin(S/T);h=[];for(let p=0;p<60;p++){let _=-E+2*E*p/60;h.push([Math.cos(_)*T-x,Math.sin(_)*T])}for(let p=0;p<60;p++){let _=-E+2*E*p/60;h.push([x-Math.cos(_)*T,-Math.sin(_)*T])}}}function R(g,T,S,x){let E=1e9,p=0,_=0,L=Math.cos(a),D=Math.sin(a),N=h.length,F=(g-r[0]*e)*L+(T-r[1]*t)*D,O=-(g-r[0]*e)*D+(T-r[1]*t)*L,k=S*L+x*D,W=-S*D+x*L;for(let G=0;G<N;G++){let q=h[G],X=h[(G+1)%N],z=X[0]-q[0],$=X[1]-q[1],Q=k*$-W*z;if(Math.abs(Q)<1e-9)continue;let re=((q[0]-F)*$-(q[1]-O)*z)/Q,ie=((q[0]-F)*W-(q[1]-O)*k)/Q;if(re>.02&&re<E&&ie>=0&&ie<=1)if(E=re,M&&s===1)p=q[0]+z*ie,_=q[1]+$*ie;else if(M){let ue=o*.4,_e=Math.sqrt(ue*ue-(o*.25)**2),ge=G<60?1:-1;p=q[0]+z*ie+ge*_e,_=q[1]+$*ie}else p=$,_=-z}if(E>1e8)return null;let V=Math.hypot(p,_);return p/=V,_/=V,[E,p*L-_*D,p*D+_*L]}function C(){let g=d.attributes.position.array,T=d.attributes.color.array,S=d.attributes.side.array,x=A/Ba/7,E=o*(s===0?.02:s===3?.03:.2),p=s===0||s===3?o*.0042:o*.0032,_=0,L=e+t,D=t*(n.preview||t>e?.5:.52),N=(F,O,k,W,V,G)=>{if(_>=A)return;let q=k-F,X=W-O,z=Math.hypot(q,X)||1,$=-X/z*p,Q=q/z*p;for(let re=0;re<4;re++){let ie=re<2,ue=re%2?1:-1,_e=_*4+re;g[_e*3]=(ie?F:k)+$*ue,g[_e*3+1]=(ie?O:W)+Q*ue,S[_e]=ue;for(let ge=0;ge<3;ge++)T[_e*3+ge]=V[ge]*G}_++};for(let F=0;F<x;F++){let O=((F+.5)/x-.5)*E,k=Math.exp(-1.6*((F+.5)/x*2-1)**2)*21/x;for(let W=0;W<Ba;W++){let[V,G]=Oy[W],q=[[-20,D+O+((W*7+F*3)%11/11-.5)*E/x,1,0,k,!1,0]];for(;q.length;){let[X,z,$,Q,re,ie,ue]=q.pop(),_e=R(X,z,$,Q);if(!_e){N(X,z,X+$*L,z+Q*L,G,re);continue}let ge=X+$*_e[0],pe=z+Q*_e[0];if(N(X,z,ge,pe,G,re*(ie?.75:1)),ue>4)continue;let[,j,fe]=_e,ve=-($*j+Q*fe);ve<0&&(j=-j,fe=-fe,ve=-ve);let Se=ie?V:1/V,me=Se*Se*(1-ve*ve),Ze=$+2*ve*j,Ve=Q+2*ve*fe;if(me>=1){q.push([ge,pe,Ze,Ve,re,ie,ue+1]);continue}let Y=Math.sqrt(1-me),$e=ie?V:1,Be=ie?1:V,H=(($e*ve-Be*Y)/($e*ve+Be*Y))**2,U=(($e*Y-Be*ve)/($e*Y+Be*ve))**2,K=(H+U)/2;re*K>k*.018&&q.push([ge,pe,Ze,Ve,re*K*.6,ie,ue+1]),q.push([ge,pe,Se*$+(Se*ve-Y)*j,Se*Q+(Se*ve-Y)*fe,re*(1-K),!ie,ue+1])}}}v=_,d.setDrawRange(0,_*6);for(let F of["position","color","side"])d.attributes[F].needsUpdate=!0}function I(g){if(P===g)return;P=g,d=new vn,d.setAttribute("position",new xn(new Float32Array(A*12),3)),d.setAttribute("color",new xn(new Float32Array(A*12),3)),d.setAttribute("side",new xn(new Float32Array(A*4),1));let T=new Uint32Array(A*6);for(let _=0;_<A;_++)T.set([_*4,_*4+1,_*4+2,_*4+2,_*4+1,_*4+3],_*6);d.setIndex(new xn(T,1));let S={value:new Qe(1,1)};u=new Gt;let x=new ft(d,new Rt({depthTest:!1,depthWrite:!1,side:pn,transparent:!0,blending:ds,blendEquation:xi,blendSrc:vi,blendDst:vi,uniforms:{size:S},vertexShader:"attribute vec3 color;attribute float side;uniform vec2 size;varying vec3 c;varying float s;void main(){c=color;s=side;gl_Position=vec4(position.x/size.x*2.-1.,1.-position.y/size.y*2.,0.,1.);}",fragmentShader:"varying vec3 c;varying float s;void main(){float k=1.-s*s;gl_FragColor=vec4(c*k*k*1.5,1.);}"}));x.frustumCulled=!1,u.add(x),y=new Pt(8,8,{type:Ct,depthBuffer:!1,generateMipmaps:!0,minFilter:mn});let E={L:{value:y.texture},size:S,at:{value:new ee},S:{value:1},kind:{value:0},px:{value:1}};m=new Gt,m.u=E;let p=new ft(new Yt(2,2),new Rt({depthTest:!1,depthWrite:!1,blending:Vt,uniforms:E,vertexShader:"varying vec2 q;void main(){q=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`precision highp float;varying vec2 q;uniform sampler2D L;uniform vec2 size;uniform vec3 at;uniform float S,kind,px;
      float hash(vec2 p){vec3 a=fract(vec3(p.xyx)*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
      float glass(vec2 p){p-=at.xy;float c=cos(at.z),s=sin(at.z);p=vec2(p.x*c+p.y*s,-p.x*s+p.y*c);if(kind<.5){float d=-1e9;for(int i=0;i<3;i++){float b=float(i)*2.0944+1.5708;d=max(d,dot(p,vec2(cos(b),sin(b)))-S*.135);}return d;}if(kind<1.5)return length(p)-S*.21;if(kind<2.5){float R=S*.40,o=sqrt(R*R-S*S*.0625);return max(length(p+vec2(o,0))-R,length(p-vec2(o,0))-R);}vec2 e=abs(p)-vec2(S*.105,S*.25);return max(e.x,e.y);}
      void main(){vec2 p=vec2(q.x,1.-q.y)*size;vec3 c=texture2D(L,q).rgb,g=vec3(0);for(int i=0;i<4;i++){float l=float(i)+3.+log2(1./px);vec2 o=exp2(l)*.35/(size/px);g+=(textureLod(L,q+o*vec2(1.,.4),l).rgb+textureLod(L,q+o*vec2(-.4,1.),l).rgb+textureLod(L,q-o*vec2(1.,.4),l).rgb+textureLod(L,q-o*vec2(-.4,1.),l).rgb)*.25*(i==0?.05:i==1?.045:i==2?.04:.035);}c+=g;
       float d=glass(p),e=S*.0016+px*.5,in0=smoothstep(px*.7,-px*.7,d);vec2 n=vec2(glass(p+vec2(e,0))-glass(p-vec2(e,0)),glass(p+vec2(0,e))-glass(p-vec2(0,e)))/(2.*e);float rim=exp(min(d,0.)/(S*.0055)),mid=exp(min(d,0.)/(S*.05)),top=max(dot(n,normalize(vec2(-.5,-.85))),0.),low=max(dot(n,normalize(vec2(.6,.8))),0.);
       vec3 base=vec3(.0042,.0044,.0050)+vec3(.010,.0105,.012)*exp(-dot(q-vec2(.42,.62),q-vec2(.42,.62))*2.6);vec2 o=p-at.xy-vec2(S*.035,S*.05);base*=mix(.45,1.,smoothstep(-S*.02,S*.09,glass(p-vec2(S*.03,S*.045))));
       base=mix(base,vec3(.0125,.0135,.0155)+vec3(.030,.033,.037)*mid*(.3+top*1.5+low*.5)+vec3(.55,.58,.62)*rim*(.05+.75*top*top+.30*low*low),in0);c+=base;c*=1.25;c=c*(2.51*c+.03)/(c*(2.43*c+.59)+.14);gl_FragColor=vec4(pow(clamp(c,0.,1.),vec3(1./2.2))+(hash(gl_FragCoord.xy)-.5)/255.,1.);}`}));p.frustumCulled=!1,m.add(p),f=!0}let b=g=>{s=g,w(),a=[.12,0,0,.5][g],r=[e>t?.42:.44,.5],g===0&&(r[1]=.5+o*.045/t),f=!0};return{size(g,T,S){e=g,t=T,i=S,o=Math.min(e*1.05,t)*(n.preview?1.25:1.05),o=Math.min(o,e*1.5),b(s),P=null,y?.dispose(),d?.dispose()},step(g){c+=g,n.preview&&(a=.12+Math.sin(c*.42)*.24,f=!0)},draw(g){let T=Math.round(e*i),S=Math.round(t*i),x=Li(T,S);if(!x){g.fillStyle="#0b0c0d",g.fillRect(0,0,e,t),n.preview||(g.fillStyle="#c9ccce",g.font='400 18px "Inter Tight",system-ui,sans-serif',g.textAlign="center",g.fillText("This piece needs 3D graphics,",e/2,t/2-12),g.fillText("and this browser has them off.",e/2,t/2+12),g.textAlign="left");return}if(I(x),n.preview&&!ys(x,[[m,null],[u,y]]))return;let E=m.u;E.size.value.set(e,t),E.at.value.set(r[0]*e,r[1]*t,a),E.S.value=o,E.kind.value=s,E.px.value=1/i,(f||y.width!==T)&&(f=!1,y.setSize(T,S),C(),x.r.setRenderTarget(y),x.r.clear(),x.r.render(u,x.cam)),Di(x,m,g,T,S,0,0,e,t)},down(g,T){let S=g-r[0]*e,x=T-r[1]*t;l=Math.hypot(S,x)<o*.09?["move",S,x]:["turn",Math.atan2(x,S)-a]},move(g,T){l&&(l[0]==="move"?r=[le((g-l[1])/e,.1,.9),le((T-l[2])/t,.15,.85)]:a=Math.atan2(T-r[1]*t,g-r[0]*e)-l[1],f=!0)},up(){l=null},key(g,T){if(!T)return;let S={ArrowLeft:-.05,ArrowRight:.05}[g];S&&(a+=S,f=!0)},read:()=>null,restart(){b(s)},dark:!0,more:()=>[[_p[(s+1)%4],()=>b((s+1)%4)]],dispose(){d?.dispose(),y?.dispose()},peek:()=>({used:v,MOST:A,kind:_p[s],a})}}function bp(n){let e=1,t=1,i=0,s,r,a=0,o=[],c=.5,l=.62,f=null,d=3,u=null,m=1,y=0,P=.012,v=()=>n.preview?2300:n.touch?4600:12e3;function h(){let w=It(d),R=()=>Math.sqrt(-2*Math.log(w()||1e-9))*Math.cos(6.2832*w());i=v(),s=new Float32Array(i*3),r=new Float32Array(i*3);let C=.45+w()*.5,I=w()<.5?1:-1,b=.3+w()*.24,g=1,T=g+C,S=1.5,x=Math.sqrt(2*T/S)*.94,E=Math.asin(le(b/S*1.5,0,.9))*I,p=-Math.cos(E)*x,_=Math.sin(E)*x;o=[{m:g,p:[-S*C/T,0,0],v:[-p*C/T,-_*C/T,0],r:.44},{m:C,p:[S*g/T,0,(w()-.5)*.2],v:[p*g/T,_*g/T,0],r:.3}];let L=[[w()*.7-.35,w()*6.28,I],[.5+w()*.9,w()*6.28,w()<.7?I:-I]];for(let D=0;D<i;D++){let N=D<i*.62?0:1,F=o[N],[O,k,W]=L[N],V=Math.min(F.r*1.25,F.r*(.1+.42*Math.sqrt(-Math.log(1-w()*.93)))),G=w()*6.2832,q=G-.62*Math.sin(2*(G+6.5*V/F.r*W)),X=Math.sqrt(F.m*V*V/Math.pow(V*V+P,1.5))*W,z=Math.cos(q)*V,$=Math.sin(q)*V,Q=R()*.012,re=-Math.sin(q)*X,ie=Math.cos(q)*X,ue=Math.cos(O),_e=Math.sin(O),ge=Math.cos(k),pe=Math.sin(k),j=(Se,me,Ze)=>{let Ve=me*ue-Ze*_e,Y=me*_e+Ze*ue;return[Se*ge-Ve*pe,Se*pe+Ve*ge,Y]},fe=j(z,$,Q),ve=j(re,ie,R()*.03);for(let Se=0;Se<3;Se++)s[D*3+Se]=F.p[Se]+fe[Se],r[D*3+Se]=F.v[Se]+ve[Se]}a=0}function M(){if(u)return u;u=document.createElement("canvas"),u.width=u.height=16;let w=u.getContext("2d"),R=w.createRadialGradient(8,8,0,8,8,8);return R.addColorStop(0,"rgba(11,12,13,1)"),R.addColorStop(.45,"rgba(11,12,13,.85)"),R.addColorStop(1,"rgba(11,12,13,0)"),w.fillStyle=R,w.fillRect(0,0,16,16),u}let A=(w,R,C)=>{let I=w*Math.cos(c)-R*Math.sin(c),b=w*Math.sin(c)+R*Math.cos(c),g=Math.cos(l),T=Math.sin(l),S=b*T-C*g,x=b*g+C*T,E=1/(1+x*.16);return[e/2+I*m*E,t/2+S*m*E,x,E]};return{size(w,R){e=w,t=R,m=Math.min(e,t*1.25)*(n.preview?.5:.44),i!==v()&&h()},step(w){f||(c+=w*.05+y*w),y*=Math.exp(-w*2);let R=Math.min(w,.033)*.21,C=2,I=R/C;a+=w;for(let b=0;b<C;b++){let[g,T]=o,S=T.p[0]-g.p[0],x=T.p[1]-g.p[1],E=T.p[2]-g.p[2],p=S*S+x*x+E*E,_=1/Math.pow(p+.03,1.5),L=[0,1,2].map(X=>T.v[X]-g.v[X]),D=.55*Math.exp(-p*5.5);[S,x,E].forEach((X,z)=>{g.v[z]+=(X*_*T.m+L[z]*D*T.m/(g.m+T.m))*I,T.v[z]-=(X*_*g.m+L[z]*D*g.m/(g.m+T.m))*I});for(let X of o)for(let z=0;z<3;z++)X.p[z]+=X.v[z]*I;let[N,F,O]=g.p,[k,W,V]=T.p,G=g.m*I,q=T.m*I;for(let X=0;X<i*3;X+=3){let z=s[X],$=s[X+1],Q=s[X+2],re=N-z,ie=F-$,ue=O-Q,_e=k-z,ge=W-$,pe=V-Q,j=re*re+ie*ie+ue*ue+P,fe=_e*_e+ge*ge+pe*pe+P,ve=G/(j*Math.sqrt(j)),Se=q/(fe*Math.sqrt(fe));r[X]+=re*ve+_e*Se,r[X+1]+=ie*ve+ge*Se,r[X+2]+=ue*ve+pe*Se,s[X]=z+r[X]*I,s[X+1]=$+r[X+1]*I,s[X+2]=Q+r[X+2]*I}}a>(n.preview?30:75)&&(d++,h())},draw(w){let R=M(),C=n.preview?Math.max(.75,e*.003):n.touch?1:1.45,I=Math.cos(c),b=Math.sin(c),g=Math.cos(l),T=Math.sin(l),S=le((n.preview?30:75)-a,0,1)*le(a*1.5);w.globalAlpha=.62*S;for(let x=0;x<i*3;x+=3){let E=s[x],p=s[x+1],_=s[x+2],L=E*b+p*I,D=L*g+_*T,N=1/(1+D*.16),F=C*N*(.75+x%7*.09);w.drawImage(R,e/2+(E*I-p*b)*m*N-F,t/2+(L*T-_*g)*m*N-F,F*2,F*2)}w.globalAlpha=S,o.map((x,E)=>[...A(...x.p),E]).sort((x,E)=>E[2]-x[2]).forEach(([x,E,,p,_])=>Ft(w,_?"steel":"black",x,E,m*(_?.024:.031)*p)),w.globalAlpha=1},down(w,R){f=[w,R],y=0},move(w,R){if(!f)return;let C=(w-f[0])/m;c-=C*1.6,y=-C*14,l=le(l+(R-f[1])/m*1.4,.05,1.5),f=[w,R]},up(){f=null,y=le(y,-2,2)},read:()=>[i.toLocaleString("en-US"),"stars"],restart(){d++,h()},redo:"New pair",peek:()=>({n:i,t:a,bad:s.some(w=>!(Math.abs(w)<1e4)),apart:Math.hypot(...[0,1,2].map(w=>o[0].p[w]-o[1].p[w]))})}}var By="precision highp float;varying vec2 q;uniform sampler2D A,B;uniform vec2 px,asp;uniform float dt,k;",wp={push:"uniform vec4 at;uniform vec3 what;void main(){vec2 d=(q-at.xy)*asp;vec4 c=texture2D(A,q);gl_FragColor=c+vec4(what,0.)*exp(-dot(d,d)/at.z);}",carry:"void main(){vec2 c=q-dt*texture2D(B,q).xy/asp;gl_FragColor=texture2D(A,c)/(1.+k*dt);}",curl:"void main(){float l=texture2D(A,q-vec2(px.x,0)).y,r=texture2D(A,q+vec2(px.x,0)).y,b=texture2D(A,q-vec2(0,px.y)).x,t=texture2D(A,q+vec2(0,px.y)).x;gl_FragColor=vec4((r-l-t+b)*.5,0,0,1);}",swirl:"void main(){float l=abs(texture2D(B,q-vec2(px.x,0)).x),r=abs(texture2D(B,q+vec2(px.x,0)).x),b=abs(texture2D(B,q-vec2(0,px.y)).x),t=abs(texture2D(B,q+vec2(0,px.y)).x),c=texture2D(B,q).x;vec2 f=vec2(t-b,l-r)*.5;f=f/(length(f)+1e-4)*k*c;gl_FragColor=vec4(texture2D(A,q).xy+f*dt,0,1);}",spread:"void main(){float l=texture2D(A,q-vec2(px.x,0)).x,r=texture2D(A,q+vec2(px.x,0)).x,b=texture2D(A,q-vec2(0,px.y)).y,t=texture2D(A,q+vec2(0,px.y)).y;vec2 c=texture2D(A,q).xy;if(q.x-px.x<0.)l=-c.x;if(q.x+px.x>1.)r=-c.x;if(q.y-px.y<0.)b=-c.y;if(q.y+px.y>1.)t=-c.y;gl_FragColor=vec4((r-l+t-b)*.5,0,0,1);}",press:"void main(){float l=texture2D(A,q-vec2(px.x,0)).x,r=texture2D(A,q+vec2(px.x,0)).x,b=texture2D(A,q-vec2(0,px.y)).x,t=texture2D(A,q+vec2(0,px.y)).x;gl_FragColor=vec4((l+r+b+t-texture2D(B,q).x)*.25,0,0,1);}",settle:"void main(){float l=texture2D(B,q-vec2(px.x,0)).x,r=texture2D(B,q+vec2(px.x,0)).x,b=texture2D(B,q-vec2(0,px.y)).x,t=texture2D(B,q+vec2(0,px.y)).x;gl_FragColor=vec4(texture2D(A,q).xy-vec2(r-l,t-b)*.5,0,1);}",fade:"void main(){gl_FragColor=texture2D(A,q)*k;}",look:`float hash(vec2 p){vec3 a=fract(vec3(p.xyx)*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}float thick(vec2 u){vec2 c=texture2D(A,u).xy;return 1.-exp(-(c.x+c.y)*1.3);}
   void main(){vec2 c=max(texture2D(A,q).xy,0.);float e=1.6;vec2 g=vec2(thick(q+vec2(px.x*e,0))-thick(q-vec2(px.x*e,0)),thick(q+vec2(0,px.y*e))-thick(q-vec2(0,px.y*e)));float sh=0.;for(int i=1;i<=6;i++)sh+=thick(q+vec2(-.010,.017)*float(i)*.6/vec2(asp.x,1.))*(1.-float(i)/7.);
   vec3 paper=vec3(.900,.900,.885)*(1.03-.10*length(q-vec2(.32,.72)));paper*=1.-.055*sh;vec3 col=paper*exp(-c.x*vec3(3.5,3.25,2.95)-c.y*vec3(.02,2.55,5.0));float lit=dot(g,normalize(vec2(-.55,.80)));col*=1.+clamp(-lit*1.5,-.35,.5);col+=vec3(1.,.99,.97)*.10*smoothstep(.02,.30,-lit)*smoothstep(.2,1.4,c.x+c.y);gl_FragColor=vec4(pow(clamp(col,0.,1.),vec3(1./2.2))+(hash(gl_FragCoord.xy)-.5)/255.,1.);}`};function $r(n){let e=1,t=1,i=1,s=null,r=null,a=null,o=null,c=[],l=[],f=[],d=null,u=null,m=0,y=0,P=0,v=0,h=0,M=0,A=null,w=[],R=0,C=0,I=.016,b=null,g=null,T=(N,F)=>new Pt(N,F,{type:Ct,format:cn,depthBuffer:!1,minFilter:gt,magFilter:gt,generateMipmaps:!1}),S=()=>{for(let N of[...c,...l,...f,d,u])N?.dispose();c=[],l=[],f=[],d=u=null};function x(){if(!o){o={};for(let N in wp)o[N]=new Rt({depthTest:!1,depthWrite:!1,blending:Vt,uniforms:{A:{value:null},B:{value:null},px:{value:new Qe},asp:{value:new Qe(1,1)},dt:{value:.016},k:{value:0},at:{value:new Et},what:{value:new ee}},vertexShader:"varying vec2 q;void main(){q=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:By+wp[N]});a=new ft(new Yt(2,2),o.push),a.frustumCulled=!1,r=new Gt,r.add(a)}}function E(N){if(s===N&&c.length)return;S(),s=N;let F=n.preview?96:n.touch?128:176,O=n.preview?360:n.touch?640:1100,k=Math.min(e,t);m=Math.round(F*e/k),y=Math.round(F*t/k),P=Math.min(1800,Math.round(O*e/k)),v=Math.min(1800,Math.round(O*t/k)),c=[T(m,y),T(m,y)],f=[T(m,y),T(m,y)],d=T(m,y),u=T(m,y),l=[T(P,v),T(P,v)],x();for(let W of[...c,...l,...f])N.r.setRenderTarget(W),N.r.clear();if(n.preview)for(let W=0;W<260;W++)D(1/60),L(N,1/60)}function p(N,F,O,k,W,V,G=0){let q=o[F],X=q.uniforms;return a.material=q,X.A.value=O.texture,X.B.value=k?k.texture:null,X.px.value.set(1/(F==="look"?P:m),1/(F==="look"?v:y)),X.asp.value.set(e/t,1),X.dt.value=V,X.k.value=G,W&&(N.r.setRenderTarget(W),N.r.render(r,N.cam)),X}function _(N,F,O,k,W,V,G,q){let X=(z,$,Q)=>{let re=o.push.uniforms;re.at.value.set(F/e,1-O/t,Q,0),re.what.value.set(...$),p(N,"push",z[0],null,z[1],0),z.reverse()};X(c,[k/t,-W/t,0],V*V*1.9),G&&X(l,q?[0,G,0]:[G,0,0],V*V)}function L(N,F){for(let O of w)_(N,...O);w=[],R>0&&(R-=F,p(N,"fade",l[0],null,l[1],F,.93),l.reverse()),p(N,"curl",c[0],null,d,F),p(N,"swirl",c[0],d,c[1],F,n.preview?9:13),c.reverse(),p(N,"spread",c[0],null,u,F),p(N,"fade",f[0],null,f[1],F,.8),f.reverse();for(let O=0;O<(n.touch||n.preview?14:22);O++)p(N,"press",f[0],u,f[1],F),f.reverse();p(N,"settle",c[0],f[0],c[1],F),c.reverse(),p(N,"carry",c[0],c[0],c[1],F,.16),c.reverse(),p(N,"carry",l[0],c[0],l[1],F,n.preview?.17:.05),l.reverse()}function D(N){if(h+=N,!(n.preview||C<1))return;let F=Math.min(e,t);for(let[O,k]of[[0,0],[1,0]]){let W=h*(.62+O*.17)+O*3.1,V=e/2+Math.cos(W)*e*.3,G=t/2+Math.sin(W*1.31+O)*t*.3,q=-Math.sin(W)*F*.9+Math.cos(h*2.1+O)*F*.35,X=Math.cos(W*1.31+O)*F*.9+Math.sin(h*1.7+O)*F*.35;w.push([V,G,q*.22,X*.22,.026,k?.15:.135,k])}}return{size(N,F,O){Math.abs(N-e)+Math.abs(F-t)>1&&S(),e=N,t=F,i=O},step(N){I=N,D(N)},draw(N){let F=Math.round(e*i),O=Math.round(t*i),k=Li(F,O);if(!k){N.fillStyle="#ebebe8",N.fillRect(0,0,e,t),n.preview||en(N,"This one needs 3D graphics, which are off in this browser.",e/2,t/2,16,Yi,"center");return}x(),!(n.preview&&!ys(k,b||=Object.keys(o).map(W=>{let V=new ft(a.geometry,o[W]),G=new Gt;return V.frustumCulled=!1,G.add(V),[G,W==="look"?null:g||=T(4,4)]})))&&(E(k),L(k,le(I,.004,.033)),p(k,"look",l[0],null,null,0),Di(k,r,N,F,O,0,0,e,t))},down(N,F){C=1,A=[N,F];let O=Math.min(e,t);w.push([N,F,0,0,.04,.95,M])},move(N,F){let O=A;if(!O){if(!n.touch){C=Math.max(C,.5);let G=$r.last;G&&w.push([N,F,(N-G[0])*5,(F-G[1])*5,.03,0,0]),$r.last=[N,F]}return}let k=N-O[0],W=F-O[1],V=Math.min(12,Math.ceil(Math.hypot(k,W)/14));for(let G=1;G<=V;G++)w.push([O[0]+k*G/V,O[1]+W*G/V,k*13/V,W*13/V,.02,M?.55:.42,M]);A=[N,F]},up(){A=null},out(){$r.last=null},read:()=>null,restart(){R=.9,C=1},redo:"Clean water",dispose(){if(S(),o)for(let N in o)o[N].dispose();a?.geometry.dispose(),o=null,$r.last=null},peek:()=>({gw:m,gh:y,dw:P,color:M,any:C,live:c.length})}}var zy=Uint16Array.from({length:4097},(n,e)=>Qn.toHalfFloat(e/1024));function Sp(n){let e=n.preview?92:n.touch?130:170,t=e*2+1,i=1,s=1,r=1,a=new Float32Array(t*t),o=new Float32Array(t*t),c=new Uint8Array(t*t),l=new Uint8Array(t*t),f=null,d=null,u=null,m=1,y=0,P=.42,v=.001,h=null,M=0,A=0,w=[],R=.42,C=null,I=0,b=new Uint8Array(t*t),g=[];for(let L=1;L<t-1;L++)for(let D=1;D<t-1;D++){let N=D-e,F=L-e;Math.max(Math.abs(N),Math.abs(F),Math.abs(N+F))<e-1&&(b[L*t+D]=1,g.push(L*t+D))}let T=Int32Array.from(g),S=[1,-1,t,-t,t-1,1-t];function x(){R=.36+Math.random()*.16,w=Array.from({length:5},()=>[le(R+(Math.random()-.5)*.3,.28,.72),Math.pow(10,-3.6+Math.random()*1.5)]),h=null,a.fill(0);for(let D of T)a[D]=w[0][0];let L=e*t+e;a[L]=1.2,m=1,y=0,I++,A=Math.random()*1.05}function E(){let L=w[Math.min(4,Math.floor(m/e*5.4))];P+=((h===null?L[0]:.3+h*.42)-P)*.02,v+=(L[1]-v)*.02;for(let N of T)l[N]=a[N]>=1?1:0;for(let N of T){let F=l[N]||l[N+1]||l[N-1]||l[N+t]||l[N-t]||l[N+t-1]||l[N-t+1]?1:0;c[N]=F,o[N]=F?0:a[N]}for(let N of T){let F=o[N],O=(b[N+1]?o[N+1]:P)+(b[N-1]?o[N-1]:P)+(b[N+t]?o[N+t]:P)+(b[N-t]?o[N-t]:P)+(b[N+t-1]?o[N+t-1]:P)+(b[N-t+1]?o[N-t+1]:P);a[N]=(c[N]?a[N]+v:0)+F+.5*(O/6-F)}let D=e*t+e;for(;m<e-2&&a[D+m+1]>=1;)m++}function p(L){if(u===L)return;u=L,f?.dispose(),f=new ei(new Uint16Array(t*t),t,t,ya,Ct),f.minFilter=f.magFilter=gt;let D={T:{value:f},res:{value:new Qe},c:{value:new ee},spin:{value:0},n:{value:t},sway:{value:0}},N=new ft(new Yt(2,2),new Rt({depthTest:!1,depthWrite:!1,blending:Vt,uniforms:D,vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`precision highp float;uniform sampler2D T;uniform vec2 res;uniform vec3 c;uniform float spin,n,sway;
      float hash(vec2 p){vec3 a=fract(vec3(p.xyx)*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
      float ice(vec2 p){float j=p.y*1.1547005,i=p.x-j*.5;return texture2D(T,(vec2(i,j)+n*.5)/n).r;}
      float high(vec2 p){float s=ice(p);return smoothstep(.72,1.12,s)*.75+.55*(1.-exp(-max(s-1.,0.)*1.15));}
      vec3 night(vec2 q){float d=length(q-vec2(-.35,.45));return mix(vec3(.056,.060,.067),vec3(.0068,.0075,.0090),smoothstep(0.,1.5,d));}
      void main(){vec2 s=gl_FragCoord.xy,q=(s-res*.5)/min(res.x,res.y)*2.;vec2 p=(s-c.xy)/c.z;float a=cos(spin),b=sin(spin);p=vec2(p.x*a-p.y*b,p.x*b+p.y*a);float e=max(.55,.8/c.z);
       float h=high(p),m=smoothstep(.25,.62,ice(p)>.0?smoothstep(.86,1.04,ice(p)):0.);vec2 g=vec2(high(p+vec2(e,0))-high(p-vec2(e,0)),high(p+vec2(0,e))-high(p-vec2(0,e)))/(2.*e);g=vec2(g.x*a+g.y*b,-g.x*b+g.y*a);
       vec3 nn=normalize(vec3(-g*2.6,1.)),bg=night(q),col=bg;float halo=0.;for(int i=1;i<=8;i++){float f=float(i)/8.;halo+=smoothstep(.8,1.05,ice(p*(1.-f*.05)-vec2(0.,0.)))*(1.-f);}
       if(m>0.){vec3 L=normalize(vec3(-.55,.70,.62)),V=vec3(0,0,1),H=normalize(L+V);float lit=dot(nn,L),edge=length(g);vec3 through=night(q+nn.xy*1.3)*2.3;vec3 col2=through+vec3(.38,.41,.45)*(.10+.45*h)*smoothstep(-.4,1.,lit)+vec3(.72,.78,.85)*smoothstep(.06,.62,edge)*.55*(.45+.55*smoothstep(-.5,.7,lit));
        col2+=vec3(1.,.985,.95)*(1.3*pow(max(dot(nn,H),0.),46.)*smoothstep(.02,.2,edge)+2.6*pow(max(dot(nn,normalize(vec3(-.62,.50,.60))),0.),180.))+vec3(1.)*.40*pow(max(dot(nn,normalize(vec3(.80,-.42,.42))),0.),26.);col=mix(bg,col2,m);}
       col=col*1.55;col=col*(2.51*col+.03)/(col*(2.43*col+.59)+.14);gl_FragColor=vec4(pow(clamp(col,0.,1.),vec3(1./2.2))+(hash(s)-.5)/255.,1.);}`}));N.frustumCulled=!1,d=new Gt,d.add(N),d.u=D,d.q=N}x();let _=n.preview;return{dark:!0,size(L,D,N){i=L,s=D,r=N},step(L){if(M+=L,m<e-3){let D=n.preview?2:n.touch?3:4;for(let N=0;N<D;N++)E();if(_){let N=performance.now();for(;performance.now()-N<7&&m<e*.6;)E();_=m<e*.6}}else y+=L,n.preview&&y>4.5&&x()},draw(L){let D=Math.round(i*r),N=Math.round(s*r),F=Li(D,N);if(!F){L.fillStyle="#141517",L.fillRect(0,0,i,s),n.preview||en(L,"This one needs 3D graphics, which are off in this browser.",i/2,s/2,16,"#c9ccce","center");return}if(p(F),n.preview&&!ys(F,[[d,null]]))return;let O=f.image.data;for(let G=0;G<a.length;G++)O[G]=zy[Math.min(4096,a[G]*1024)|0];f.needsUpdate=!0;let k=d.u,W=!n.preview&&s<500,V=(n.preview?.445:W?.42:i<s?.46:.43)*Math.min(i,s);k.res.value.set(D,N),k.c.value.set(D/2,N/2+(n.preview||W?0:6*r),V*r/e),k.spin.value=A+M*.035,Di(F,d,L,D,N,0,0,i,s)},down(L,D){C=D,h=le(1-D/s)},move(L,D){C!==null&&(h=le(1-D/s))},up(){C=null},key(L,D){D&&(L==="ArrowUp"&&(h=le((h??.5)+.1)),L==="ArrowDown"&&(h=le((h??.5)-.1)))},read:()=>[(m/e*4).toFixed(1)+" mm",h===null?"across, falling through its own weather":`across, in ${h>.66?"damp":h>.33?"ordinary":"dry"} air`],restart:x,redo:"New flake",dispose(){f?.dispose(),d?.q.material.dispose(),d?.q.geometry.dispose()},peek:()=>({reach:m,R:e,count:I,wet:h,bad:a.some(L=>!(L>=0&&L<1e3))})}}var Hy=[0,3,5,7,10],Vy=n=>98*Math.pow(2,(Hy[n%5]+12*Math.floor(n/5))/12);function Ep(n){let e=1,t=1,i=[],s=null,r=0,a=0,o=0,c=!0,l=null,f=null,d={x:.2,y:.3,vx:.33,vy:.21},u=0,m=n.preview?9:0;function y(){let M=m||le(Math.round(e/58),7,21),A=n.preview?e*.13:Math.max(26,e*.055);r=n.preview?t*.1:t>e?132:t<500?78:104,a=n.preview?t*.9:t-(t<500?46:74),i=Array.from({length:M},(w,R)=>({i:R,x:it(A,e-A,M>1?R/(M-1):.5),a:new Float32Array(6),p:new Float32Array(6),s:it(n.preview?3.2:4.4,1.5,R/(M-1||1)),heat:0,buf:null}))}function P(M,A,w){if(!(n.preview||!c))try{if(l||(l=new(window.AudioContext||window.webkitAudioContext),f=l.createDynamicsCompressor(),f.connect(l.destination)),l.state==="suspended"&&l.resume(),!M.buf){let b=l.sampleRate,g=Vy(M.i),T=Math.round(b*3.2),S=Math.max(2,Math.round(b/g-.5)),x=l.createBuffer(1,T,b),E=x.getChannelData(0),p=new Float32Array(S),_=0;for(let D=0;D<S;D++)_+=(Math.random()*2-1-_)*.55,p[D]=_;let L=Math.pow(.001,1/(g*4.2));for(let D=0,N=0;D<T;D++){let F=(N+1)%S,O=p[N];E[D]=O*Math.min(1,(T-D)/(b*.3)),p[N]=(p[N]+p[F])*.5*L,N=F}M.buf=x}let R=l.createBufferSource(),C=l.createGain(),I=l.createBiquadFilter();if(R.buffer=M.buf,I.type="lowpass",I.frequency.value=900+5200*A+1800*Math.abs(w-.5),C.gain.value=.12+.42*A,R.connect(I),I.connect(C),l.createStereoPanner){let b=l.createStereoPanner();b.pan.value=le(M.x/e*2-1,-1,1)*.6,C.connect(b),b.connect(f)}else C.connect(f);R.start(),R.onended=()=>{R.disconnect(),C.disconnect()}}catch{c=!1}}function v(M,A,w){let R=le((A-r)/(a-r),.04,.96),C=le(w,.12,1),I=v.dir||1;for(let b=0;b<6;b++){let g=b+1;M.a[b]=M.a[b]*.4+I*C*2*Math.sin(g*Math.PI*R)/(g*g*Math.PI*Math.PI*R*(1-R)),M.p[b]=0}M.heat=1,u++,P(M,C,R)}function h(M,A,w){for(let R of i)if((M[0]-R.x)*(A[0]-R.x)<=0&&M[0]!==A[0]){let C=(R.x-M[0])/(A[0]-M[0]),I=M[1]+(A[1]-M[1])*C;I>r&&I<a&&(v.dir=Math.sign(A[0]-M[0]),v(R,I,w))}}return{size(M,A){e=M,t=A,y()},step(M){o+=M;for(let A of i){for(let w=0;w<6;w++)A.p[w]+=M*6.2832*(3.4+A.i*.42*9/Math.max(9,i.length))*(w+1),A.a[w]*=Math.exp(-M*(.75+w*.55));A.heat*=Math.exp(-M*1.3)}if(n.preview){let A=[d.x*e,d.y*t];d.x+=d.vx*M,d.y+=d.vy*M,(d.x<.06||d.x>.94)&&(d.vx*=-1,d.x=le(d.x,.06,.94)),(d.y<.2||d.y>.8)&&(d.vy*=-1,d.y=le(d.y,.2,.8)),h(A,[d.x*e,d.y*t],.75)}},draw(M){let A=Math.min(n.preview?e*.05:34,(i[1]?.x-i[0]?.x||60)*.62),w=34,R=(b,g,T)=>{let S=0;for(let x=0;x<6;x++)S+=b.a[x]*Math.sin((x+1)*Math.PI*g)*Math.cos(b.p[x]-T*(x+1));return S*A},C=(b,g,T,S)=>{M.beginPath();for(let x=0;x<=w;x++){let E=x/w,p=b.x+R(b,E,g)+T*(.4+Math.sin(Math.PI*E)),_=r+(a-r)*E+S;x?M.lineTo(p,_):M.moveTo(p,_)}};M.lineCap="butt",M.lineJoin="round";for(let b of i){let g=n.preview?5:9;for(let[T,S]of[[5,.045],[3,.06],[1.4,.08]])C(b,0,g*.7,g),M.strokeStyle=`rgba(12,13,18,${S})`,M.lineWidth=b.s*T,M.stroke()}for(let b of i){let g=le(b.heat),T=Math.abs(b.a[0])+Math.abs(b.a[1])>.02,S=[126,130,134].map(x=>Math.round(it(x,9,g))).join();if(T)for(let x=1;x<=7;x++)C(b,x*.42,0,0),M.strokeStyle=`rgba(${S},${(.17*(1-x/8)).toFixed(3)})`,M.lineWidth=b.s,M.stroke();C(b,0,0,0),M.strokeStyle=`rgb(${S})`,M.lineWidth=b.s,M.stroke(),M.save(),M.translate(-b.s*.17,0),M.strokeStyle="rgba(255,255,255,.82)",M.lineWidth=b.s*.3,C(b,0,0,0),M.stroke(),M.restore()}let I=n.preview?t*.028:11;for(let b of[r,a]){let g=i[0].x-I*1.6,T=i[i.length-1].x+I*1.6;M.save(),M.shadowColor="rgba(12,13,18,.30)",M.shadowBlur=I*1.5*M.getTransform().a,M.shadowOffsetY=I*.8*M.getTransform().a;let S=M.createLinearGradient(0,b-I/2,0,b+I/2);S.addColorStop(0,"#4a4d51"),S.addColorStop(.22,"#1d1f21"),S.addColorStop(1,"#08090a"),M.fillStyle=S,M.beginPath(),M.roundRect?M.roundRect(g,b-I/2,T-g,I,I/2):M.rect(g,b-I/2,T-g,I),M.fill(),M.restore();for(let x of i)Ft(M,"steel",x.x,b,I*.62,-.25)}n.preview&&Ft(M,"steel",d.x*e,d.y*t,e*.034,.5)},down(M,A){s=[M,A,performance.now()];let w=null,R=16;for(let C of i)Math.abs(C.x-M)<R&&(R=Math.abs(C.x-M),w=C);w&&A>r&&A<a&&(v.dir=1,v(w,A,.55))},move(M,A){let w=performance.now();if(s){let R=Math.abs(M-s[0])/Math.max(6,w-s[2]);h(s,[M,A],.16+R*.3)}s=[M,A,w]},up(){n.touch&&(s=null)},out(){s=null},key(M,A){if(!A)return;let w={ArrowLeft:-1,ArrowRight:1}[M];w&&(this.at=le((this.at??(w>0?-1:i.length))+w,0,i.length-1),v(i[this.at],it(r,a,.3),.6))},type(M){let A="asdfghjkl;qwertyuiop".indexOf(M.toLowerCase());return A<0||!i[A]?!1:(v(i[A],it(r,a,.3),.6),!0)},read:()=>null,restart(){for(let M of i)M.a.fill(0)},redo:"Quiet",more:()=>[[c?"Sound off":"Sound on",()=>{c=!c}]],dispose(){l?.close?.(),l=null},peek:()=>({n:i.length,played:u,loud:c,state:l?.state,move:Math.max(...i.map(M=>Math.abs(M.a[0])))})}}function Tp(n){let e=1,t=1,i=n.preview?7:0,s=15,r=1,a=-1,o=null,c=1,l=[],f=10,d=0,u=1,m=n.preview?40:60,y=n.preview?14:22;function P(){s=n.preview||e<700?13:19;let h=n.preview?e*.1:Math.max(24,e*.07),M=(e-h*2)/(s-1);f=Math.min(M*.4,t*(n.preview?.045:.04)),l=Array.from({length:s},(R,C)=>h+C*M);let A=n.preview?t*.12:t>e?150:t<500?80:118,w=n.preview?t*.88:t-(t<500?52:84);d=(A+w)/2,u=(w-A)/2-f}let v=h=>{let M=(y+h)/m*6.28318,A=o?o[h]:c;return Math.cos(M*i)*A};return{size(h,M){e=h,t=M,P()},step(h){a<0&&(i+=h*r)},draw(h){let M=Math.max(1,f*.07);for(let A=0;A<s;A++)h.strokeStyle="rgba(12,13,18,.13)",h.lineWidth=M,h.beginPath(),h.moveTo(l[A],d-u),h.lineTo(l[A],d+u),h.stroke();for(let A=0;A<s;A++){let w=v(A);Ft(h,A===s>>1?"steel":"black",l[A],d+w*u,f,.35+.55*w*w)}},down(h,M){let A=0;for(let w=0;w<s;w++)Math.abs(l[w]-h)<Math.abs(l[A]-h)&&(A=w);a=A,o||(o=l.map(()=>c)),this.move(h,M)},move(h,M){if(a<0)return;let A=0;for(let I=0;I<s;I++)Math.abs(l[I]-h)<Math.abs(l[A]-h)&&(A=I);let w=le((M-d)/u,-1,1),R=Math.min(a,A),C=Math.max(a,A);i=0;for(let I=R;I<=C;I++)o[I]=w;a=A},up(){a=-1},read:()=>[Math.max(0,Math.ceil(m-i%m))+" s","until they line up again"],restart(){i=0,o=null,c=1},redo:"Line them up",more:()=>[[r===1?"Slow motion":"Normal speed",()=>{r=r===1?.3:1}]],peek:()=>({n:s,t:i,own:!!o})}}var Ks={magnet:{make:kd,name:"Magnet",line:"Pull a drop of liquid through a maze.",hint:["Move the magnet to lead the liquid","Drag to lead the liquid"]},sling:{make:Od,name:"Slingshot",line:"One push, then gravity takes over.",hint:["Drag back and let go","Drag back and let go"]},four:{make:zd,name:"Four in a row",line:"Against a computer that shows its thinking.",hint:["Yours are steel. Pick a wire","Yours are steel. Tap a wire"]},balance:{make:Gd,name:"Balance",line:"You balance one rod. It balances two.",hint:["Click, then move the mouse to keep the rod up","Drag left and right to keep the rod up"]},go:{make:sp,name:"Go",line:"First to capture a stone wins.",hint:["You are black. Surround a white stone","You are black. Surround a white stone"]},hockey:{make:rp,name:"Air hockey",line:"It works out where the puck will be.",hint:["Move the steel mallet","Drag to move the steel mallet"]},route:{make:op,name:"Shortest route",line:"One loop through every pin.",hint:["Click the pins one after another","Drag through the pins, one after another"]},mirrors:{make:cp,name:"Light",line:"Turn the mirrors until it gets there.",hint:["Drag around a mirror to turn it. Light the white ball","Drag around a mirror to turn it. Light the white ball"]},drive:{make:qd,name:"Learning to drive",line:"They start with no idea what a road is.",hint:["Draw a loop to give them a new road","Draw a loop to give them a new road"]},walk:{make:Kd,name:"Learning to walk",line:"One body, before and after practice.",hint:["Click a walker to push it","Tap a walker to push it"]},slime:{make:tp,name:"Slime mold",line:"No brain, and it still joins the food up.",hint:["Click to put down food, or to take it away","Tap to put down food, or to take it away"]},learn:{make:ip,name:"Learning to draw",line:"Draw something and a network copies it.",hint:["Draw anything in the first square","Draw anything in the first square"]},write:{make:up,name:"Learning to write",line:"A tiny language model reads my essays.",hint:["Type a few letters and it carries on","Tap a letter to choose what comes next"]},bridge:{make:fp,name:"Bridge",line:"It cuts away whatever isn\u2019t helping.",hint:["Drag the road, the steel supports or the white weights","Drag the road, the steel supports or the white weights"]},wind:{make:dp,name:"Wind tunnel",line:"Tilt the wing, or draw your own.",hint:["Drag the wing to tilt it, or draw a shape","Drag the wing to tilt it, or draw a shape"]},market:{make:pp,name:"Market",line:"Nobody sets the price.",hint:["Darker means more orders waiting at that price","Darker means more orders waiting at that price"]},water:{make:gp,name:"Water",line:"Every bright line is sunlight, bent by the surface.",hint:["Move over the water, or drag a ball","Drag across the water, or drag a ball"]},coral:{make:xp,name:"Coral",line:"Two chemicals and one rule.",hint:["Draw to start it growing somewhere new","Draw to start it growing somewhere new"]},flock:{make:yp,name:"Flock",line:"Each bird watches the seven nearest.",hint:["You are the hawk. Move through them","You are the hawk. Drag through them"]},prism:{make:Mp,name:"Prism",line:"Glass bends every color differently.",hint:["Drag the edge of the glass to turn it, or the middle to move it","Drag the edge of the glass to turn it, or the middle to move it"]},ink:{make:$r,name:"Ink",line:"Water, worked out sixty times a second.",hint:["Drag to pour ink, or stir without pressing","Drag to pour ink"]},snow:{make:Sp,name:"Snowflake",line:"Grown while you watch. Never the same twice.",hint:["Drag up for damper air, down for drier","Drag up for damper air, down for drier"]},strings:{make:Ep,name:"Strings",line:"Steel wire you can play.",hint:["Sweep across the wires. This one has sound","Swipe across the wires. This one has sound"]},pendulums:{make:Tp,name:"Pendulums",line:"They drift apart, then find each other again.",hint:["Drag across them to start them somewhere else","Drag across them to start them somewhere else"]},galaxies:{make:bp,name:"Galaxies",line:"Two meet, and hardly a star collides.",hint:["Drag to look around them","Drag to look around them"]}},hu=()=>Math.min(devicePixelRatio||1,2);function rc(n,e,t=hu()){let i=n.clientWidth,s=n.clientHeight;return!i||!s?!1:((n.width!==Math.round(i*t)||n.height!==Math.round(s*t))&&(n.width=Math.round(i*t),n.height=Math.round(s*t),e.size(i,s,t)),!0)}function cu(n,e,t=hu()){let i=n.getContext("2d");i.setTransform(t,0,0,t,0,0),i.clearRect(0,0,n.clientWidth,n.clientHeight),e.draw(i)}function Ap({touch:n,reduced:e,onleave:t}){let i=C=>document.getElementById(C),s=[...document.querySelectorAll("[data-toy]")].map(C=>({id:C.dataset.toy,c:C.querySelector("canvas"),toy:null,on:!1,still:!1})),r=!1,a=null,o=0,c=0,l=new IntersectionObserver(C=>{for(let I of C){let b=s.find(g=>g.c===I.target);b.on=I.isIntersecting}},{rootMargin:"45% 0px"});for(let C of s)l.observe(C.c);let f=i("room"),d=i("floor"),u=f.querySelector(".gauge b"),m=f.querySelector(".gauge span"),y=f.querySelector(".say"),P=[i("extra"),i("extra2")],v="",h=0,M=(C,I)=>{clearTimeout(M.t),C&&(y.textContent=C),y.style.opacity=C?1:0,C&&I<5e4&&(M.t=setTimeout(()=>{y.style.opacity=0},I))},A=()=>{let C=a.toy.more?.()||[];P.forEach((I,b)=>{I.hidden=!C[b],C[b]&&I.textContent!==C[b][0]&&(I.textContent=C[b][0])})};function w(C){requestAnimationFrame(w);let I=Math.min(.05,(C-c)/1e3||.016);if(c=C,document.hidden)return;if(a){if(!rc(d,a.toy))return;a.toy.step(I),cu(d,a.toy);let S=a.toy.read(),x=S?S.join("|"):"";x!==v&&(v=x,u.textContent=S?S[0]:"",m.textContent=S?S[1]:""),A();return}if(r||!s.some(S=>S.on)||!Ld())return;o++;let b=!1,g=h>13?4:h>8?3:2,T=performance.now();s.forEach((S,x)=>{if(S.on){if(!S.toy){if(b)return;if(b=!0,S.toy=Ks[S.id].make({preview:!0,touch:n}),rc(S.c,S.toy),e)for(let E=0;E<420;E++)S.toy.step(1/60);S.c.classList.add("ready")}if(e){let E=S.c.width;(!S.still||!S.c.clientWidth||Math.round(S.c.clientWidth*hu())!==E)&&(rc(S.c,S.toy),cu(S.c,S.toy),S.still=!0);return}(o+x)%g||rc(S.c,S.toy)&&(S.toy.step(Math.min(.05,I*g)),cu(S.c,S.toy))}}),h+=(performance.now()-T-h)*.03}requestAnimationFrame(w);let R=C=>{let I=d.getBoundingClientRect();return[C.clientX-I.left,C.clientY-I.top]};return d.addEventListener("pointerdown",C=>{!a||C.pointerType==="mouse"&&C.button||(d.setPointerCapture(C.pointerId),y.style.opacity!=="0"&&M.t&&M("",0),a.toy.down?.(...R(C)))}),d.addEventListener("pointermove",C=>{C.isPrimary&&a?.toy.move?.(...R(C))}),d.addEventListener("pointerup",C=>a?.toy.up?.(...R(C))),d.addEventListener("pointercancel",C=>a?.toy.up?.(...R(C))),d.addEventListener("pointerleave",()=>a?.toy.out?.()),addEventListener("keydown",C=>{if(a){if(C.key==="Escape")return t();if(!(C.target.closest("button")&&(C.key==="Enter"||C.key===" "))){if(C.key.length===1&&!C.ctrlKey&&!C.metaKey&&!C.altKey&&a.toy.type?.(C.key))return C.preventDefault();/^Arrow|^ $|^Enter$/.test(C.key)&&(C.preventDefault(),a.toy.key?.(C.key,!0))}}}),addEventListener("keyup",C=>a?.toy.key?.(C.key,!1)),i("redo").addEventListener("click",()=>a?.toy.restart()),i("exit").addEventListener("click",()=>t()),P.forEach((C,I)=>C.addEventListener("click",()=>a?.toy.more?.()[I]?.[1]())),{enter(C){let I=Ks[C];this.exit(),f.hidden=!1,f.dataset.id=C,d.width=d.height=0;let b=I.make({preview:!1,touch:n,tell:M,get edge(){return u.parentElement.offsetLeft}});a={id:C,toy:b},f.setAttribute("aria-label",I.name),d.setAttribute("aria-label",`${I.name}. ${I.line} ${I.hint[n?1:0]}`),f.classList.toggle("dark",!!b.dark),i("redo").textContent=b.redo||"Restart",A(),v="",u.textContent=m.textContent="",M(I.hint[n?1:0],6e3),d.focus({preventScroll:!0})},exit(){a&&(a.toy.dispose?.(),a=null,f.hidden=!0,clearTimeout(M.t))},quiet(C){r=C},get id(){return a?.id},get toy(){return a?.toy},get tiles(){return s}}}var Gy=new qi(-1,1,1,-1,0,1),uu=class extends vn{constructor(){super(),this.setAttribute("position",new on([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new on([0,2,0,0,2,0],2))}},Wy=new uu,ac=class{constructor(e){this._mesh=new ft(Wy,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Gy)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var gu={};r0(gu,{N:()=>Nt,PROVEN:()=>js,R:()=>Ga,SIZE:()=>Va,descend:()=>mu,makeLand:()=>fu,newBall:()=>du,step:()=>pu});var js=[1,2,3,4,7,8,11,12,13,18,20,22,23,25],Va=160,Nt=512,Ga=.55,oc=(n,e,t)=>Math.min(t,Math.max(e,n)),Rp=(n,e,t)=>{let i=oc((t-n)/(e-n),0,1);return i*i*(3-2*i)},Ha=(n,e)=>{let t=Math.imul(n,374761393)+Math.imul(e,668265263)|0;return t=Math.imul(t^t>>>13,1274126177),((t^t>>>16)>>>0)/4294967296},qy=(n,e)=>{let t=Math.floor(n),i=Math.floor(e),s=n-t,r=e-i,a=s*s*s*(s*(s*6-15)+10),o=r*r*r*(r*(r*6-15)+10),c=Ha(t,i),l=Ha(t+1,i),f=Ha(t,i+1),d=Ha(t+1,i+1);return c+(l-c)*a+(f-c)*o+(c-l-f+d)*a*o},za=(n,e,t=3)=>{let i=0,s=.5,r=0;for(let a=0;a<t;a++)i+=s*qy(n,e),r+=s,s*=.5,n=n*2.02+13.7,e=e*2.02+7.1;return i/r},Xy=n=>{let e=i=>Ha(n*31+i,n*17+5)-.5,t=n%2?1:-1;return{o:n===1?0:n*37.7,basins:[[t*(16+e(1)*14),-30+e(2)*10,-7.6,13],[-t*(30+e(3)*8),-16+e(4)*14,-4.6,11],[t*(34+e(5)*6),10+e(6)*12,-4.4,10],[e(7)*24-6*t,6+e(8)*8,-3.6,9]]}};function $y(n,e,{o:t,basins:i}){let s=(za(n*.021+3+t,e*.021+8)-.5)*46,r=(za(n*.034+40+t,e*.034+2)-.5)*9,a=(e+.32*n+s+r)/23,o=a-Math.floor(a),l=(o<.68?Math.pow(o/.68,1.55):Math.pow(1-(o-.68)/.32,1.35))*(1.6+3.6*Rp(.3,.72,za(n*.03+21+t,e*.03+5,2)))+3.2*(za(n*.02+70+t,e*.02+30,2)-.5);for(let[d,u,m,y]of i)l+=m*Math.exp(-((n-d)**2+(e-u)**2)/(2*y*y));let f=Math.hypot(n,e);return l+15*Rp(50,82,f+(za(n*.03,e*.03,2)-.5)*16)}function Yy(n){let e=Math.tan(.4712041884816754)*Va/(Nt-1),t=.24;for(let i=0;i<70;i++){let s=0,r=i&1;for(let a=0;a<(Nt-1)*(Nt-1);a++){let o=r?(Nt-1)*(Nt-1)-1-a:a,c=o%(Nt-1),l=(o/(Nt-1)|0)*Nt+c,f=n[l]-n[l+1];if(f>e||f<-e){let d=(f-Math.sign(f)*e)*t*2;n[l]-=d,n[l+1]+=d,s++}if(f=n[l]-n[l+Nt],f>e||f<-e){let d=(f-Math.sign(f)*e)*t*2;n[l]-=d,n[l+Nt]+=d,s++}}if(s<40)break}}function fu(n=1){let e=Xy(n),t=new Float32Array(Nt*Nt),i=d=>(d/(Nt-1)-.5)*Va;for(let d=0;d<Nt;d++)for(let u=0;u<Nt;u++)t[d*Nt+u]=$y(i(u),i(d),e);Yy(t);let s=(d,u)=>{let m=oc((d/Va+.5)*(Nt-1),0,Nt-1.001),y=oc((u/Va+.5)*(Nt-1),0,Nt-1.001),P=m|0,v=y|0,h=m-P,M=y-v,A=v*Nt+P;return(t[A]*(1-h)+t[A+1]*h)*(1-M)+(t[A+Nt]*(1-h)+t[A+Nt+1]*h)*M},r=(d,u,m=.5)=>[(s(d+m,u)-s(d-m,u))/(2*m),(s(d,u+m)-s(d,u-m))/(2*m)],a=[0,0,1e9],o=[];for(let d=6;d<Nt-6;d+=1)for(let u=6;u<Nt-6;u+=1){let m=t[d*Nt+u];m<a[2]&&(a=[i(u),i(d),m]),m<=t[d*Nt+u-1]&&m<=t[d*Nt+u+1]&&m<=t[(d-1)*Nt+u]&&m<=t[(d+1)*Nt+u]&&o.push([i(u),i(d),m])}let c=Math.min(...o.filter(d=>Math.hypot(d[0]-a[0],d[1]-a[1])>16).map(d=>d[2])),l=Math.min(a[2]+1.15,c-.35),f=[0,0,-1e9];for(let d=-30;d<=-8;d+=.3)for(let u=28;u<=44;u+=.3){let m=s(d,u);m>f[2]&&Math.hypot(d,u)<47&&(f=[d,u,m])}return{H:t,h:s,grad:r,low:a,lows:o,dry:c,water:l,start:f}}var du=n=>({x:n.start[0],z:n.start[1],y:n.start[2]+Ga,vx:0,vz:0,vy:0,air:!1,head:0,wet:0,time:0});function pu(n,e,t,i,s){e.time+=s,e.head+=t*2.1*s;let r=Math.sin(e.head),a=-Math.cos(e.head),o=14,[c,l]=n.grad(e.x,e.z),f=1+c*c+l*l,d=i>0?i*5.6:i*4.2;if(!e.air){e.vx+=(-o*c/f+r*d)*s,e.vz+=(-o*l/f+a*d)*s;let P=e.vx*-a+e.vz*r,v=1-Math.exp(-1.5*s);e.vx-=-a*P*v,e.vz-=r*P*v}let u=Math.exp(-(e.wet?2.4:e.air?.02:.3)*s);e.vx*=u,e.vz*=u,e.x+=e.vx*s,e.z+=e.vz*s;let m=Math.hypot(e.x,e.z);m>72&&(e.x*=72/m,e.z*=72/m,e.vx*=.9,e.vz*=.9);let y=n.h(e.x,e.z)+Ga*.93;if(e.air)e.vy-=o*s,e.y+=e.vy*s,e.y<=y&&(e.land=Math.min(1,-e.vy/9),e.y=y,e.air=!1);else{let P=e.y-y,v=(y-e.y)/s;P>.05&&Math.hypot(e.vx,e.vz)>6?(e.air=!0,e.vy=oc(e.up||0,-2,3.2),e.y+=e.vy*s):(e.up=v,e.y=y)}if(!e.wet&&n.h(e.x,e.z)<n.water-.12&&e.y<n.water+Ga&&(e.wet=e.time),e.wet){let P=n.water+Ga*.1;e.y<P&&(e.y=P)}}function mu(n){let[e,t]=n.start;e+=.4,t+=.6;let i=[[e,t]],s=0,r=0;for(let a=0;a<6e3;a++){let[o,c]=n.grad(e,t,.4);if(s=s*.9-o*.012,r=r*.9-c*.012,e+=s,t+=r,a%6===0&&i.push([e,t]),a>300&&Math.hypot(s,r)<2e-4)break}return{path:i,end:[e,t],above:n.h(e,t)-n.water}}var{SIZE:ji,N:An,R:Qs}=gu,xu=new ee(.42,.2,-1).normalize(),Yr=`
precision highp float;
uniform vec3 uSun,uSunC,uHor,uZen; uniform float uTime,uFog,uLow;
float h21(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
vec3 h33(vec2 p){ vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973)); q+=dot(q,q.yxz+33.33); return fract((q.xxy+q.yzz)*q.zyx); }
float vn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y); }
float fb(vec2 p){ return vn(p)*.5+vn(p*2.03+7.)*.25+vn(p*4.1+3.)*.125+vn(p*8.3+9.)*.0625; }
vec3 air(vec3 d,float s){ float y=max(d.y,0.); vec3 c=mix(uHor,uZen,pow(y,.6)); float veil=fb(d.xz/(y+.22)*.9+uTime*.006); return c*(.86+.3*veil)+uSunC*(.055*pow(s,5.)+.16*pow(s,40.)*(.6+.8*veil)); }
vec3 sky(vec3 d){ float s=max(dot(d,uSun),0.); return air(d,s)+uSunC*(.55*pow(s,500.)+3.*smoothstep(.99965,.9999,s)); }
vec3 mist(vec3 c,vec3 v,float d,float y){ vec3 f=normalize(vec3(v.x,max(v.y,0.)*.5+.015,v.z)); float low=exp(-max(y+4.,0.)*.16)*uLow; float a=1.-exp(-pow(d*uFog*(1.+.7*low),1.45)); return mix(c,air(f,max(dot(v,uSun),0.))*.97,a); }
vec2 huv(vec2 p){ return p/${ji.toFixed(1)}*${((An-1)/An).toFixed(8)}+.5; }`,Cp="varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,1.,1.); }";function Pp(n,{reduced:e=!1,onEvent:t=()=>{}}={}){let i=new gs({canvas:n,antialias:!1,powerPreference:"high-performance"});i.toneMapping=Wn,i.autoClear=!1;let s=new Gt,r=new gn(34,1,.12,400),a=new ac,o={uSun:{value:xu},uSunC:{value:new xt(3.4,2.75,2.1)},uHor:{value:new xt(.66,.67,.68)},uZen:{value:new xt(.27,.3,.345)},uTime:{value:0},uFog:{value:.017},uLow:{value:1}},c=(Ce,Ie,Ke={},tt={})=>new Rt({vertexShader:Ce,fragmentShader:Ie,uniforms:{...o,...Ke},...tt}),l=matchMedia("(pointer: coarse)").matches,f=null,d=new ei(new Uint16Array(An*An*4),An,An,cn,Ct);d.minFilter=d.magFilter=gt;let u=1024,m=new Pt(u,u,{type:Ct,depthBuffer:!1,generateMipmaps:!0,minFilter:mn,anisotropy:8}),y=2048,P=new Pt(y,y,{depthBuffer:!1,generateMipmaps:!0,minFilter:mn,anisotropy:8}),v=c(Cp,Yr+`varying vec2 vUv; uniform sampler2D uH;
    float H(vec2 p){ return texture2D(uH,huv(p)).r; }
    void main(){ vec2 p=(vUv-.5)*${ji.toFixed(1)}; float y=H(p); vec3 s=normalize(uSun); float vis=1.,t=.25; for(int i=0;i<90;i++){ vec3 q=vec3(p.x,y+.04,p.y)+s*t; if(abs(q.x)>79.||abs(q.z)>79.) break; vis=min(vis,.5+.5*(q.y-H(q.xz))/(t*.035+.03)); t+=.16+t*.045; }
      float ao=0.; for(int a=0;a<16;a++){ float an=(float(a)+.5)*.3927; vec2 d=vec2(cos(an),sin(an)); float hz=0.; for(int k=1;k<11;k++){ float r=float(k*k)*.16+.2; hz=max(hz,(H(p+d*r)-y)/r); } ao+=1.-hz/sqrt(1.+hz*hz); }
      gl_FragColor=vec4(smoothstep(0.,1.,vis),pow(ao/16.,1.25),0.,1.); }`,{uH:{value:d}},{depthTest:!1,depthWrite:!1}),h=(Ce,Ie)=>{a.material=Ce,i.setRenderTarget(Ie),a.render(i)},M=new ft(new Rr(300,48,24),c("varying vec3 d; void main(){ d=position; gl_Position=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.); }",Yr+"varying vec3 d; void main(){ gl_FragColor=vec4(sky(normalize(d)),1.); }",{},{side:pn,depthWrite:!1,depthTest:!1}));M.renderOrder=-10,M.layers.enable(1),M.frustumCulled=!1,s.add(M);let A={uH:{value:d},uL:{value:m.texture},uT:{value:P.texture},uC:{value:new Qe},uBall:{value:new ee},uWater:{value:0},uClip:{value:-1e3},uMap:{value:0},uAcc:{value:new xt("#0b0c0d")}},w=c(Yr+"uniform sampler2D uH; uniform vec2 uC; varying vec3 vW; void main(){ vec2 p=position.xz+uC; vW=vec3(p.x,texture2D(uH,huv(clamp(p,-79.8,79.8))).r,p.y); gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.); }",Yr+`
    uniform sampler2D uH,uL,uT; uniform vec3 uBall,uAcc; uniform float uWater,uClip,uMap; varying vec3 vW;
    const vec2 WD=vec2(.305,.952);
    float rq(vec2 p){ return dot(p,WD)*2.55+1.9*vn(p*.23)+.75*vn(p*.8+4.)+.12*vn(p*3.1); }
    float rip(vec2 p){ float q=rq(p)*6.2832; return sin(q+.75*sin(q+.4)); }
    void main(){ if(vW.y<uClip) discard; vec2 p=vW.xz; vec4 h=texture2D(uH,huv(p)); vec2 g=h.yz; vec3 V=cameraPosition-vW; float d=length(V); V/=d;
      vec4 li=texture2D(uL,p/${ji.toFixed(1)}+.5); float slope=length(g);
      // wind ripples, fading with distance and on the steep slip faces
      float fw=fwidth(rq(p)); float amp=(.35+.65*smoothstep(.3,.65,vn(p*.11+20.)))*(1.-smoothstep(.36,.52,slope))*(1.-smoothstep(.12,.42,fw)); float wet=1.-smoothstep(.06,.75,vW.y-uWater); amp*=1.-wet;
      float e=.022; float r0=rip(p); vec2 rg=vec2(rip(p+vec2(e,0))-r0,rip(p+vec2(0,e))-r0)/e*.0135*amp;
      // lumps and streaks between ripple and dune scale
      float e2=.05; float m0=fb(p*1.3); vec2 mg=vec2(fb((p+vec2(e2,0.))*1.3)-m0,fb((p+vec2(0.,e2))*1.3)-m0)/e2*.09*(1.-smoothstep(12.,60.,d));
      // the ball's track: a groove with raised sides
      vec2 tu=p/${ji.toFixed(1)}+.5; float te=.7/2048.; vec4 tk=texture2D(uT,tu); vec2 tg=vec2(texture2D(uT,tu+vec2(te,0.)).r-texture2D(uT,tu-vec2(te,0.)).r,texture2D(uT,tu+vec2(0.,te)).r-texture2D(uT,tu-vec2(0.,te)).r); float berm=tk.r<.45?1.:-1.;
      rg*=1.-smoothstep(.1,.5,tk.r)*.92; vec2 G=g+rg+mg*(1.-wet)+tg*berm*.55;
      vec3 n=normalize(vec3(-G.x,1.,-G.y));
      // grains, only where a pixel is smaller than a grain
      float px=fwidth(p.x)+fwidth(p.y); float near=1.-smoothstep(.006,.022,px); vec2 cell=floor(p*150.); vec3 r=h33(cell)-.5; vec3 ng=normalize(n+r*.55*near*(1.-wet*.6));
      vec3 S=uSun; float vis=li.r; vec3 bc=uBall-vW; float al=dot(bc,S); float off=length(bc-S*al); if(al>0.) vis*=smoothstep(${(Qs*.86).toFixed(3)},${(Qs*1.12).toFixed(3)}+al*.03,off+.001);
      float bl=max(length(bc),${(Qs*1.001).toFixed(4)}); float occ=1.-clamp(dot(n,bc/bl),0.,1.)*${(Qs*Qs).toFixed(4)}/(bl*bl)*.96; float ao=li.g*occ*(1.-.35*smoothstep(.3,.9,tk.r));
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
      gl_FragColor=vec4(mist(col,-V,d,vW.y),1.); }`,A,{side:pn});function R(Ce,Ie,Ke){let tt=[0,0,0],je=[],at=Math.log(Ke/.2+1)/Ce;for(let ct=1;ct<=Ce;ct++){let Ut=.2*(Math.exp(at*ct)-1);for(let Zt=0;Zt<Ie;Zt++){let qt=Zt/Ie*Math.PI*2;tt.push(Math.cos(qt)*Ut,0,Math.sin(qt)*Ut)}}for(let ct=0;ct<Ie;ct++)je.push(0,1+(ct+1)%Ie,1+ct);for(let ct=0;ct<Ce-1;ct++)for(let Ut=0;Ut<Ie;Ut++){let Zt=1+ct*Ie+Ut,qt=1+ct*Ie+(Ut+1)%Ie;je.push(Zt,qt,Zt+Ie,qt,qt+Ie,Zt+Ie)}let mt=new vn;return mt.setAttribute("position",new on(tt,3)),mt.setIndex(je),mt}let C=new ft(l?R(170,260,150):R(380,640,150),w),I=new ft(R(64,96,150),w);C.frustumCulled=I.frustumCulled=!1,I.layers.set(1),s.add(C,I);let b=new Pt(2,2,{type:Ct,samples:4}),g=new gn,T=new Qt;g.matrixAutoUpdate=g.matrixWorldAutoUpdate=!1,g.layers.enable(2),g.layers.disable(0),g.layers.enable(1);let S={uH:{value:d},uM:{value:b.texture},uRes:{value:new Qe},uHit:{value:new ee(0,0,-100)},uHasM:{value:0}},x=new ft(new Yt(60,60,1,1).rotateX(-Math.PI/2),c("varying vec3 vW; void main(){ vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }",Yr+`
    uniform sampler2D uH,uM; uniform vec2 uRes; uniform vec3 uHit; uniform float uHasM; varying vec3 vW;
    void main(){ vec2 p=vW.xz; float dep=vW.y-texture2D(uH,huv(p)).r; if(dep<=0.) discard; vec3 V=cameraPosition-vW; float d=length(V); V/=d;
      vec2 g=(vec2(vn(p*1.6+uTime*.35),vn(p*1.6+40.-uTime*.3))-.5)*.008+(vec2(vn(p*6.+uTime*.7),vn(p*6.+9.+uTime*.6))-.5)*.006; g*=smoothstep(60.,8.,d)*smoothstep(0.,.3,dep);
      vec2 q=p-uHit.xy; float l=length(q),t=uTime-uHit.z; g+=q/max(l,.01)*sin(l*7.-t*9.)*.07*exp(-l*.22-t*.55)*smoothstep(t*2.6+.6,t*2.6-.4,l);
      vec3 n=normalize(vec3(-g.x,1.,-g.y)); vec3 rf=reflect(-V,n); rf.y=abs(rf.y); float f=.03+.97*pow(1.-max(dot(n,V),0.),4.2);
      vec2 uv=gl_FragCoord.xy/uRes+g*vec2(.9,1.6); vec3 tm=vec3(0.); float tw=0.; for(int i=-4;i<=4;i++){ float k=float(i),wt=exp(-k*k*.14); tm+=min(texture2D(uM,uv+vec2(0.,k*.0032)).rgb,vec3(9.))*wt; tw+=wt; } vec3 m=mix(sky(rf),tm/tw,uHasM);
      vec3 col=mix(vec3(.010,.014,.017),m,clamp(f,.10,1.)); gl_FragColor=vec4(mist(col,-V,d,vW.y),smoothstep(0.,.10,dep)); }`,S,{transparent:!0}));x.layers.set(2),s.add(x);let E=new Or(l?128:384,{type:Ct,generateMipmaps:!0,minFilter:mn}),p=new Cr(.2,400,E);p.layers.disable(0),p.layers.enable(1);let _=c("varying vec3 vN,vP,vO; void main(){ vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz; vO=position; vN=normalize(mat3(modelMatrix)*normal); gl_Position=projectionMatrix*viewMatrix*w; }",Yr+`
    uniform samplerCube uCube; uniform float uVis; varying vec3 vN,vP,vO;
    void main(){ vec3 N=normalize(vN),O=normalize(vO); vec3 V=normalize(cameraPosition-vP),Rf=reflect(-V,N); float fr=pow(1.-max(dot(N,V),0.),5.);
      float dust=smoothstep(.2,.8,vn(O.xy*9.+O.z*7.))*.05; vec3 c=textureLod(uCube,Rf,.4+dust*20.).rgb*.95+textureLod(uCube,Rf,4.).rgb*.05; c*=mix(vec3(.93,.935,.945),vec3(1.),fr); c=mix(c,vec3(.10),dust);
      c+=uSunC*uVis*(9.*pow(max(dot(Rf,uSun),0.),2600.)+.12*pow(max(dot(Rf,uSun),0.),60.)); gl_FragColor=vec4(mist(c,-V,length(cameraPosition-vP),vP.y),1.); }`,{uCube:{value:E.texture},uVis:{value:1}},{side:pn}),L=new ft(new Rr(Qs,128,96),_);L.layers.set(2),s.add(L,p),r.layers.enable(2);let D=new Gt,N=new qi(-ji/2,ji/2,ji/2,-ji/2,-1,1),F={a:{value:new Qe},b:{value:new Qe},w:{value:.6},ch:{value:new ee(1,0,0)}},O=new ft(new Yt(1,1),new Rt({uniforms:F,depthTest:!1,blending:ds,blendEquation:jo,blendSrc:vi,blendDst:vi,vertexShader:"varying vec2 p; void main(){ vec4 q=modelMatrix*vec4(position,1.); p=q.xy; gl_Position=projectionMatrix*viewMatrix*q; }",fragmentShader:"uniform vec2 a,b; uniform float w; uniform vec3 ch; varying vec2 p; void main(){ vec2 d=b-a; float t=clamp(dot(p-a,d)/max(dot(d,d),1e-6),0.,1.); float l=length(p-a-d*t); gl_FragColor=vec4(ch*(1.-smoothstep(w*.12,w,l)),1.); }"}));O.frustumCulled=!1,D.add(O);function k(Ce,Ie,Ke,tt,je,at){F.a.value.set(Ce,Ie),F.b.value.set(Ke,tt),F.w.value=je,F.ch.value.set(at?0:1,at?1:0,0),O.position.set((Ce+Ke)/2,(Ie+tt)/2,0),O.scale.set(Math.abs(Ke-Ce)+je*2.2,Math.abs(tt-Ie)+je*2.2,1),i.setRenderTarget(P),i.render(D,N)}let W=(Ce,Ie)=>new Rt({vertexShader:Cp,fragmentShader:Ce,uniforms:Ie,depthTest:!1,depthWrite:!1,blending:Vt}),V=()=>({value:null}),G=()=>({value:new Qe}),q=W(`varying vec2 vUv; uniform sampler2D c,dep; uniform vec2 px; uniform float focus,ap,mx,st; float lz(vec2 u){ float d=texture2D(dep,u).r; return 48./(400.-d*399.88); } float coc(float z){ return clamp(abs(1.-focus/z)*ap,0.,1.)*mx; }
    void main(){ float cz=lz(vUv),cs=coc(cz); vec3 col=texture2D(c,vUv).rgb; float tot=1.,r=st,a=0.; for(int i=0;i<140;i++){ if(r>=mx) break; vec2 u=vUv+vec2(cos(a),sin(a))*px*r; vec3 s=min(texture2D(c,u).rgb,vec3(7.)); float z=lz(u),k=coc(z); if(z>cz) k=min(k,cs*2.); float m=smoothstep(r-.5,r+.5,k); col+=mix(col/tot,s,m); tot+=1.; a+=2.39996323; r+=st/r; } gl_FragColor=vec4(col/tot,1.); }`,{c:V(),dep:V(),px:G(),focus:{value:8},ap:{value:1},mx:{value:9},st:{value:.8}}),X=W("varying vec2 vUv; uniform sampler2D c; void main(){ vec3 v=min(texture2D(c,vUv).rgb,vec3(8.)); float l=max(v.r,max(v.g,v.b)); gl_FragColor=vec4(v*smoothstep(.95,2.2,l),1.); }",{c:V()}),z=W("varying vec2 vUv; uniform sampler2D c; uniform vec2 d; void main(){ vec3 s=vec3(0.); float w=0.; for(int i=-12;i<=12;i++){ float g=exp(-float(i*i)/52.); s+=texture2D(c,vUv+d*float(i)).rgb*g; w+=g; } gl_FragColor=vec4(s/w,1.); }",{c:V(),d:G()}),$=W(`varying vec2 vUv; uniform sampler2D c,bl; uniform float t,asp,expo; float h(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
    vec3 film(vec3 x){ return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.); }
    void main(){ vec2 d=vUv-.5; vec2 o=d*dot(d,d)*.002; vec3 k=vec3(texture2D(c,vUv+o).r,texture2D(c,vUv).g,texture2D(c,vUv-o).b)+texture2D(bl,vUv).rgb*.16; k=film(k*expo); float lu=dot(k,vec3(.3,.6,.1)); k=mix(vec3(lu),k,1.12); k=mix(k,k*k*(3.-2.*k),.42); k*=1.-.26*smoothstep(.25,.95,length(d*vec2(min(asp,1.7)/1.7,1.)*1.25)); k=mix(k*12.92,1.055*pow(max(k,vec3(1e-5)),vec3(1./2.4))-.055,step(vec3(.0031308),k)); k+=(h(gl_FragCoord.xy+fract(t)*97.)-.5)*.014; gl_FragColor=vec4(k,1.); }`,{c:V(),bl:V(),t:{value:0},asp:{value:1},expo:{value:.9}}),Q=[[2,.8,9],[1.5,.9,8],[1.2,1.1,7],[1,1.5,6],[.72,2.2,4]],re=l?2:devicePixelRatio>1.4?1:0,ie=re,ue=1,_e=1,ge,pe,j,fe,ve=zh(Q.length-re,Ce=>{ie=re+Ce,Se()});function Se(){if(ue=n.clientWidth,_e=n.clientHeight,!ue||!_e)return;let[Ce,Ie,Ke]=Q[ie],tt=Math.min(devicePixelRatio||1,Ce),je=Math.round(ue*tt),at=Math.round(_e*tt);i.setPixelRatio(1),i.setSize(je,at,!1),[ge,pe,j,fe].forEach(ct=>ct?.dispose()),ge=new Pt(je,at,{type:Ct,samples:4,depthTexture:new Ri(je,at,Xn)});let mt={type:Ct,depthBuffer:!1};pe=new Pt(je,at,mt),j=new Pt(je>>2,at>>2,mt),fe=j.clone(),b.setSize(je>>1,at>>1),q.uniforms.px.value.set(1/je,1/at),q.uniforms.mx.value=Ke*tt,q.uniforms.st.value=Ie*Math.max(1,tt*.8),$.uniforms.asp.value=ue/_e,r.aspect=ue/_e,Re=!0}let me,Ze=[],Ve=null,Y=0,$e="watch",Be=0,H=0,U=0,K=0,te=[0,0],he=new Vn,ye=new Vn,Ee=new ee,oe=[0,0],de=[0,0],Pe=[0,0],Ne=[0,0];function Ae(Ce){if(Ce!==Y){Y=Ce,f=fu(Ce);let Ie=d.image.data,Ke=Qn.toHalfFloat,tt=2*ji/(An-1),je=Ke(1);for(let at=0;at<An;at++)for(let mt=0;mt<An;mt++){let ct=at*An+mt,Ut=Math.max(0,mt-1),Zt=Math.min(An-1,mt+1),qt=Math.max(0,at-1),Ui=Math.min(An-1,at+1);Ie[ct*4]=Ke(f.H[ct]),Ie[ct*4+1]=Ke((f.H[at*An+Zt]-f.H[at*An+Ut])/tt),Ie[ct*4+2]=Ke((f.H[Ui*An+mt]-f.H[qt*An+mt])/tt),Ie[ct*4+3]=je}d.needsUpdate=!0,h(v,m),Ve=null,x.position.set(f.low[0],f.water,f.low[1]),A.uWater.value=f.water}i.setRenderTarget(P),i.setClearColor(0,1),i.clear(),me=du(f),te=[me.x,me.z],Ze=[te],S.uHit.value.z=-100,A.uMap.value=0,K=0,U=0,he.identity().setFromEuler(new Ai(.5,.35,.2))}let Te=new ee,ke=new ee,ze=new ee,Je=new ee,Z=new ee,Re=!0,ce=34,Me=0,we=[0,0],xe=[0,0],Ge={x:.36,y:-.34,d:8.4},He={watch(){let Ce=-.2+Ne[0]*.045+(Be-.5)*.22,Ie=ue<_e*.9;ze.set(me.x+Math.sin(Ce)*Ge.d,me.y+.22-Ne[1]*.1,me.z+Math.cos(Ce)*Ge.d),Je.set(me.x,me.y+.35,me.z),ce=Ie?40:30,xe=ue<_e*1.4?[0,ue>420?.26:Ie?.1:.42]:[Ge.x,Ge.y],q.uniforms.ap.value=1.5},play(Ce){let Ie=Math.hypot(me.vx,me.vz),Ke=me.head-Me;Ke=Math.atan2(Math.sin(Ke),Math.cos(Ke)),Me+=Ke*(1-Math.exp(-3.6*Ce));let tt=5.4+Ie*.12;ze.set(me.x-Math.sin(Me)*tt,me.y+1.75+Ie*.03,me.z+Math.cos(Me)*tt),Je.set(me.x+Math.sin(Me)*3.4,me.y+.55,me.z-Math.cos(Me)*3.4),ce=(ue<_e?58:46)+Ie*.75,xe=[0,0],q.uniforms.ap.value=.85},win(){let Ce=.4+(H-U)*.1;ze.set(me.x+Math.sin(Ce)*8.5,f.water+1.5,me.z+Math.cos(Ce)*8.5),Je.set(me.x,f.water+.5,me.z),ce=ue<_e?56:42,xe=[0,.08],q.uniforms.ap.value=.8},map(){let Ce=(f.start[0]+f.low[0])/2,Ie=(f.start[1]+f.low[1])/2,Ke=ue<_e,tt=f.low[0]-f.start[0],je=f.low[1]-f.start[1],at=Math.hypot(tt,je);tt/=at,je/=at,Ke||([tt,je]=[-je,tt]),tt*xu.x+je*xu.z<0&&(tt=-tt,je=-je);let mt=Ze.reduce((Ut,Zt)=>Math.max(Ut,Math.hypot(Zt[0]-Ce,Zt[1]-Ie)),at/2)+7,ct=mt*2.35;ze.set(Ce-tt*ct*.62,ct*.78,Ie-je*ct*.62),Je.set(Ce,-3,Ie),ce=46,xe=Ke?[0,.3]:[ue<1100?.3:.16,.1],q.uniforms.ap.value=0}};function Tt(Ce){let Ie=$e;He[Ie](Ce);let Ke=Re?1:1-Math.exp(-(Ie==="play"?7:Ie==="map"?1.5:2.2)*Ce);Te.lerp(ze,Ke),ke.lerp(Je,Ke),r.fov+=(ce-r.fov)*(Re?1:1-Math.exp(-3*Ce)),we[0]+=(xe[0]-we[0])*Ke,we[1]+=(xe[1]-we[1])*Ke;let tt=Math.max(f.h(Te.x,Te.z),f.water)+.42;Te.y<tt&&(Te.y=tt),r.position.copy(Te),r.lookAt(ke),r.setViewOffset(ue,_e,-we[0]*ue/2,we[1]*_e/2,ue,_e),r.updateMatrixWorld();let je=$e==="map"?1:0,at=Re?1:1-Math.exp(-1.6*Ce);o.uFog.value+=((je?.0032:Ie==="watch"?.0115:.0195)-o.uFog.value)*at,o.uLow.value+=((je?0:1)-o.uLow.value)*at,A.uMap.value+=(je-A.uMap.value)*at;let mt=Math.max(1,Z.copy(L.position).applyMatrix4(r.matrixWorldInverse).z*-1);q.uniforms.focus.value+=(mt-q.uniforms.focus.value)*(Re?1:1-Math.exp(-6*Ce)),Re=!1}function bt(Ce){if(H+=Ce,Ne[0]+=(Pe[0]-Ne[0])*Math.min(1,Ce*2.5),Ne[1]+=(Pe[1]-Ne[1])*Math.min(1,Ce*2.5),$e==="play"||$e==="win"||$e==="map"){let Ie=Math.max(1,Math.round(Ce*240)),Ke=Ce/Ie,tt=$e!=="play",je=1-Math.exp(-9*Ce);de[0]+=((tt?0:oe[0])-de[0])*je,de[1]+=((tt?0:oe[1])-de[1])*je;let at=me.x,mt=me.z;for(let qt=0;qt<Ie;qt++)pu(f,me,de[0],de[1],Ke);tt&&(me.time=me.wet);let ct=me.x-at,Ut=me.z-mt,Zt=Math.hypot(ct,Ut);if(Zt>1e-5&&(Ee.set(Ut,0,-ct).normalize(),ye.setFromAxisAngle(Ee,Zt/Qs),he.premultiply(ye)),me.land&&(t("land",me.land),me.land=0),!me.air&&!me.wet?Math.hypot(me.x-te[0],me.z-te[1])>.12&&(k(te[0],te[1],me.x,me.z,.5),te=[me.x,me.z],Ze.push(te)):te=[me.x,me.z],me.wet&&$e==="play"&&($e="win",U=H,S.uHit.value.set(me.x,me.z,o.uTime.value),Ve=Ve||mu(f),t("win",{time:me.wet,above:Ve.above})),$e==="map"&&Ve&&K<Ve.path.length-1)for(let qt=0;qt<Math.ceil(Ve.path.length/90)&&K<Ve.path.length-1;qt++,K++)k(...Ve.path[K],...Ve.path[K+1],.55,!0)}L.position.set(me.x,me.y,me.z),L.quaternion.copy(he),A.uBall.value.copy(L.position)}function _n(Ce){if(M.position.set(0,0,0),A.uC.value.set(L.position.x,L.position.z),(ie<3||Ce%3===0)&&(L.visible=!1,x.visible=!0,S.uHasM.value=0,p.position.copy(L.position),p.update(i,s),L.visible=!0),Math.hypot(r.position.x-f.low[0],r.position.z-f.low[1])<55&&$e!=="map"){let Ke=f.water;T.set(1,0,0,0,0,-1,0,2*Ke,0,0,1,0,0,0,0,1),g.matrixWorldInverse.multiplyMatrices(r.matrixWorldInverse,T),g.matrixWorld.multiplyMatrices(T,r.matrixWorld),g.projectionMatrix.copy(r.projectionMatrix),g.projectionMatrixInverse.copy(r.projectionMatrixInverse),S.uRes.value.set(ge.width,ge.height),x.visible=!1,A.uClip.value=Ke-.03,g.layers.enable(0),g.layers.disable(1),i.setRenderTarget(b),i.clear(),i.render(s,g),x.visible=!0,A.uClip.value=-1e3,S.uHasM.value=1}A.uC.value.set(r.position.x,r.position.z),i.setRenderTarget(ge),i.clear(),i.render(s,r),q.uniforms.c.value=ge.texture,q.uniforms.dep.value=ge.depthTexture,h(q,pe),X.uniforms.c.value=pe.texture,h(X,j),z.uniforms.c.value=j.texture,z.uniforms.d.value.set(1.5/j.width,0),h(z,fe),z.uniforms.c.value=fe.texture,z.uniforms.d.value.set(0,1.5/j.height),h(z,j),$.uniforms.c.value=pe.texture,$.uniforms.bl.value=j.texture,h($,null)}let Mn=!1,Ds=0,Fs=0,es=!0,be=3,Xe=!1;function et(Ce){if(Xe)return;requestAnimationFrame(et);let Ie=(Ce-Ds)/1e3;if(Ds=Ce,!Mn||!es||document.hidden||!ge||e&&$e==="watch"&&be<=0)return;be--;let Ke=Math.min(.04,Ie||.016);o.uTime.value+=Ke,$.uniforms.t.value=o.uTime.value,bt(Ke),Tt(Ke),_n(Fs++),Fs>40&&ve(Ie)}let ot=new ResizeObserver(()=>{Se(),be=3});return ot.observe(n),{async warm(){Se();let Ce=[],Ie=new Gt,Ke=new ti;for(let tt of[v,q,X,z,$]){let je=new ft(new Yt(2,2),tt);je.frustumCulled=!1,Ie.add(je),i.setRenderTarget(tt===$?null:tt===v?m:pe),Ce.push(i.compileAsync(Ie,Ke)),Ie.remove(je)}i.setRenderTarget(ge),Ce.push(i.compileAsync(s,r)),i.setRenderTarget(null),await Promise.all(Ce)},start(){Mn||Xe||(Ae(1),Se(),L.position.set(me.x,me.y,me.z),Mn=!0,requestAnimationFrame(et))},dispose(){Xe=!0,ot.disconnect(),i.dispose(),i.forceContextLoss()},view(Ce){Ce!==Be&&(be=Math.max(be,2)),Be=Ce},visible(Ce){es=Ce},play(Ce=1){Ae(Ce),$e="play",Me=0,me.head=0,oe[0]=oe[1]=de[0]=de[1]=0},leave(){(Y!==1||me.time)&&Ae(1),$e="watch",Re=!0,be=3},map(){$e="map"},steer(Ce,Ie){oe[0]=Math.max(-1,Math.min(1,Ce)),oe[1]=Math.max(-1,Math.min(1,Ie))},mouse(Ce,Ie){Pe[0]=Ce,Pe[1]=Ie},marks(){if(!Ve)return[];let Ce=Ve.path[Ve.path.length-1];return[f.start,f.low,Ce].map(([Ie,Ke])=>(Z.set(Ie,Math.max(f.h(Ie,Ke),f.water),Ke).project(r),[(Z.x+1)/2*ue,(1-Z.y)/2*_e]))},get ball(){return me},get land(){return f},get state(){return{mode:$e,tier:ie,seed:Y,size:[n.width,n.height]}},get above(){return Math.max(0,f.h(me.x,me.z)-f.water)},get speed(){return Math.hypot(me.vx,me.vz)}}}function Ip({touch:n,reduced:e,onleave:t}){let i=x=>document.getElementById(x),s=null,r=!1,a=0,o=null,c=!1,l,f;function d(){o=new AudioContext;let x=o.createBuffer(1,o.sampleRate*4,o.sampleRate),E=x.getChannelData(0);for(let _=0;_<E.length;_++)E[_]=Math.random()*2-1;let p=(_,L,D)=>{let N=o.createBufferSource();N.buffer=x,N.loop=!0;let F=o.createBiquadFilter();F.type=_,F.frequency.value=L,F.Q.value=D;let O=o.createGain();return O.gain.value=0,N.connect(F).connect(O).connect(o.destination),N.start(0,Math.random()*3),{f:F,g:O}};l=p("bandpass",380,.8),f=p("lowpass",240,.4)}function u(x,E,p,_){if(!c)return;let L=o.createOscillator(),D=o.createGain(),N=o.currentTime;L.frequency.setValueAtTime(x,N),_&&L.frequency.exponentialRampToValueAtTime(_,N+E),D.gain.setValueAtTime(p,N),D.gain.exponentialRampToValueAtTime(1e-4,N+E),L.connect(D).connect(o.destination),L.start(N),L.stop(N+E)}function m(x,E){x==="land"&&u(90,.16,.3*E,45),x==="win"&&(u(620,.5,.14,180),setTimeout(()=>u(930,.9,.06,420),160),n&&(i("stick").hidden=!0),i("hint").style.opacity=0,setTimeout(()=>{r&&(i("endh").textContent=`Found it in ${E.time.toFixed(0)} seconds.`,i("endp").textContent=`Gradient descent, started from the same ridge, stopped in a dry valley ${E.above.toFixed(1)} meters up.`,i("map").hidden=!1,i("end").hidden=!1,i("map").focus({preventScroll:!0}))},1600))}let y=40,P=(x,E)=>{clearTimeout(P.t),i("hint").textContent=x,i("hint").style.opacity=1,P.t=setTimeout(()=>{i("hint").style.opacity=0},E)};function v(){let x=s.ball,[E,p]=s.land.low,_=E-x.x,L=p-x.z,D=Math.atan2(_,-L)-x.head;D=Math.atan2(Math.sin(D),Math.cos(D));let N=D<0?"left":"right",F=Math.abs(D);P(`The water is ${Math.round(Math.hypot(_,L)/5)*5} meters away, ${F<.45?"straight ahead":F<1.2?"ahead and to the "+N:F<2.2?"to your "+N:"behind you"}.`,5e3)}function h(x){y=40,i("arena").focus({preventScroll:!0}),i("end").hidden=i("marks").hidden=!0,i("stick").hidden=!0,s.play(x),P(n?"Drag to steer. Pull up to push forward.":"Arrow keys or WASD to push and steer. Or hold the mouse button and point.",6500)}function M(x){if(s&&x&&s.start(),s||M.off)return s;try{let E=s=Pp(i("world"),{reduced:e,onEvent:m});if(x)E.start();else{let p=()=>E.start();E.warm().then(p,p)}}catch(E){console.error(E),s=null,M.off=!0,i("play").closest(".tile").hidden=!0}return window.__world=s,s}function A(x){return x&&M(!0),s?(r=x,R.clear(),g=null,document.body.classList.toggle("desert",x),i("hud").hidden=!x,x?(a=0,s.visible(!0),h(js[0])):s.leave(),!0):!1}function w(){if(i("marks").hidden||!r)return;let x=s.marks();x.forEach(([E,p],_)=>{let L=i("marks").children[_],D=E<x[0][0],N=D?E-L.offsetWidth>20:E+L.offsetWidth<innerWidth-20;L.style.transform=`translate(${E}px,${p}px) translate(${_<2?"-50%,calc(-100% - 22px)":N?D?"calc(-100% - 12px),-50%":"12px,-50%":"-50%,18px"})`}),requestAnimationFrame(w)}let R=new Set,C={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,1],ArrowDown:[0,-1],a:[-1,0],d:[1,0],w:[0,1],s:[0,-1]},I=x=>x.key.length===1?x.key.toLowerCase():x.key,b=()=>{let x=0,E=0;R.forEach(p=>{x+=C[p][0],E+=C[p][1]}),s.steer(x*.8,E)};addEventListener("keydown",x=>{if(!r)return;if(x.key==="Escape")return t();let E=I(x);C[E]&&(x.preventDefault(),R.add(E),b())}),addEventListener("keyup",x=>{R.delete(I(x))&&r&&b()}),addEventListener("blur",()=>{R.clear(),r&&s.steer(0,0)});let g=null,T=i("arena");T.addEventListener("pointerdown",x=>{if(!(!r||x.target.closest("button,#end")))if(g=[x.clientX,x.clientY],T.setPointerCapture(x.pointerId),x.pointerType!=="mouse"){let E=i("stick");E.style.left=x.clientX+"px",E.style.top=x.clientY+"px",E.hidden=!1,E.firstElementChild.style.transform=""}else S(x)});function S(x){if(x.pointerType==="mouse")return s.steer((x.clientX/innerWidth-.5)*3,(.72-x.clientY/innerHeight)*3);let E=(x.clientX-g[0])/52,p=(x.clientY-g[1])/52,_=Math.max(1,Math.hypot(E,p));E/=_,p/=_,i("stick").firstElementChild.style.transform=`translate(${E*40}px,${p*40}px)`,s.steer(E*.85,-p)}T.addEventListener("pointermove",x=>{r&&g&&S(x)});for(let x of["pointerup","pointercancel"])T.addEventListener(x,()=>{g&&(g=null,i("stick").hidden=!0,r&&s.steer(0,0))});return i("leave").addEventListener("click",()=>t()),i("again").addEventListener("click",()=>h(js[a%js.length])),i("next").addEventListener("click",()=>h(js[++a%js.length])),i("map").addEventListener("click",()=>{s.map(),i("map").hidden=!0,setTimeout(()=>{r&&s.state.mode==="map"&&(i("marks").hidden=!1,w())},2600),i("endp").textContent="Your track is pale. Gradient descent\u2019s is black, and it only ever walks downhill."}),i("sound").addEventListener("click",()=>{o||d(),c=!c,i("sound").textContent=c?"Sound on":"Sound off",i("sound").setAttribute("aria-pressed",c)}),setInterval(()=>{if(!s||!r){o&&(l.g.gain.setTargetAtTime(0,o.currentTime,.2),f.g.gain.setTargetAtTime(0,o.currentTime,.1));return}if(i("above").textContent=s.above.toFixed(1),s.state.mode==="play"&&s.ball.time>y&&(y+=20,v()),o){let x=c?s.speed:0;l.g.gain.setTargetAtTime(c?.035+x*.006:0,o.currentTime,.3),l.f.frequency.setTargetAtTime(330+x*45,o.currentTime,.4),f.g.gain.setTargetAtTime(s.ball.air?0:Math.min(.3,x*.035),o.currentTime,.06)}},70),{build:M,open:A,see(){if(!s)return;let x=i("arena").getBoundingClientRect(),E=x.height>0&&x.top<innerHeight&&x.bottom>0;s.visible(E),E&&s.view(Math.max(0,Math.min(1,(innerHeight-x.top)/(innerHeight+x.height))))},hide(){s?.visible(!1)},mouse(x,E){s?.mouse(x,E)},mend(){if(!s)return;r&&t(),s.dispose(),s=null;let x=i("world");x.replaceWith(x.cloneNode()),M()},get playing(){return r},get world(){return s}}}function Lp(n,{reduced:e=!1}={}){let t=[...n.querySelectorAll("a")],i=document.createElement("div");i.className="ink",i.setAttribute("aria-hidden","true"),i.innerHTML=t.map(A=>`<span>${A.innerHTML}</span>`).join(""),n.append(i);let s=-1,r=-1,a=[0,0],o=[0,0],c=[0,0],l=40,f=0,d=0,u=[],m=[0,0],y=0,P=()=>{let A=n.getBoundingClientRect();l=A.height,A.width&&document.documentElement.style.setProperty("--menu",A.width+"px"),u=t.map(w=>{let R=w.getBoundingClientRect();return[R.left-A.left,R.right-A.left]}),M()};function v(A){let w=Math.min(.03,(A-d)/1e3||.016);d=A;let R=r>=0?r:s,C=u[R],I=!0,b=4,g=w/b;for(let T=0;T<b;T++){let S=C?(C[0]+C[1])/2>(a[0]+o[0])/2:0,x=(E,p,_)=>{let L=(p-E[0])*_-E[1]*2*.8*Math.sqrt(_);E[1]+=L*g,E[0]+=E[1]*g,(Math.abs(p-E[0])>.15||Math.abs(E[1])>2)&&(I=!1)};C&&(x(a,C[0],S?190:620),x(o,C[1],S?620:190)),x(c,C?1:0,260),x(m,y,500)}h(),f=I?0:requestAnimationFrame(v)}function h(){let A=Math.max(0,c[0]),w=Math.min(1,A*1.15),R=(a[0]+Math.max(o[0],a[0]+4))/2,C=R-(R-a[0]-3)*w,I=R+(Math.max(o[0],a[0]+10)-R-3)*w,b=u[r>=0?r:s],g=b?b[1]-b[0]:I-C,T=Math.max(0,(I-C)/Math.max(1,g)-1),S=(l/2-3)*A*(1-m[0]*.1)*(1-Math.min(.3,T*.16)),x=l/2,E=Math.min(S,(I-C)/2),p=Math.min(.62,T*.42),_=(C+I)/2,L=S*(1-p),D=.5523*E,N=.5523*S;i.style.clipPath=A<.02?"inset(50%)":`path("M${C+E} ${x-S}C${C+E+(_-C-E)*.5} ${x-S} ${_-(_-C-E)*.45} ${x-L} ${_} ${x-L}C${_+(I-E-_)*.45} ${x-L} ${I-E-(I-E-_)*.5} ${x-S} ${I-E} ${x-S}C${I-E+D} ${x-S} ${I} ${x-N} ${I} ${x}C${I} ${x+N} ${I-E+D} ${x+S} ${I-E} ${x+S}C${I-E-(I-E-_)*.5} ${x+S} ${_+(I-E-_)*.45} ${x+L} ${_} ${x+L}C${_-(_-C-E)*.45} ${x+L} ${C+E+(_-C-E)*.5} ${x+S} ${C+E} ${x+S}C${C+E-D} ${x+S} ${C} ${x+N} ${C} ${x}C${C} ${x-N} ${C+E-D} ${x-S} ${C+E} ${x-S}Z")`,i.style.setProperty("--x",`${_}px`)}let M=()=>{if(u.length){if(e){let A=u[r>=0?r:s];return A&&(a=[A[0],0],o=[A[1],0]),c=[A?1:0,0],h()}f||(d=performance.now(),f=requestAnimationFrame(v))}};return t.forEach((A,w)=>{A.addEventListener("pointerenter",R=>{R.pointerType==="mouse"&&(s<0&&r<0&&c[0]<.1&&(a=[u[w][0]+18,0],o=[u[w][1]-18,0]),r=w,M())}),A.addEventListener("focus",()=>{A.matches(":focus-visible")&&(r=w,M())}),A.addEventListener("blur",()=>{r=-1,M()}),A.addEventListener("pointerdown",()=>{y=1,M()})}),n.addEventListener("pointerleave",()=>{r=-1,y=0,M()}),addEventListener("pointerup",()=>{y&&(y=0,M())}),new ResizeObserver(P).observe(n),document.fonts?.ready.then(P),P(),{set(A){A!==s&&(s<0&&u[A]&&(a=[u[A][0]+18,0],o=[u[A][1]-18,0]),s=A,t.forEach((w,R)=>R===A?w.setAttribute("aria-current","true"):w.removeAttribute("aria-current")),M())},measure:P,get busy(){return!!f},peek:()=>({at:s,hot:r,L:a[0],R:o[0],size:c[0]})}}var Wa=40,Zy=`precision highp float; precision highp int; varying vec2 q; uniform vec2 size; uniform vec4 A[${Wa}], B[${Wa}]; uniform int n; uniform float join,night,metal,far,t;
  // A drop is a long puddle: round at the ends, fullest in the middle, with no straight sides. How far a point is from its edge
  vec2 plump(vec2 o, vec4 a){ float e=min(abs(o.x)/(a.z+a.w),1.2), k=min(a.z/a.w,1.); return vec2(o.x,o.y*(1.+.15*k*e*e)); }
  float along(float x, float z){ if(z<.5) return 0.; float e=min(abs(x)/z,9.); return x*pow(1.+e*e*e*e*e,-.2); }
  float bristle(vec2 p, vec4 a, vec4 b, float n){ vec2 o=plump(p-a.xy,a); float c=along(o.x,b.z); vec2 v=vec2(o.x-c,o.y); float l=length(v), d=l-a.w, s=c+asin(clamp(v.x/max(l,1e-3),-1.,1.))*a.w, S=2.*a.z+3.14159*a.w, m=floor(S/(a.w*.60)+.5), z=6.28318*s/S*m, i=floor(s/S*m+.5)+(o.y>0.?m+3.:0.); return d-b.x*a.w*(pow(.5+.5*cos(z),2.7)*(1.12+.30*sin(i*2.4+n)+.14*sin(t*1.9+i*1.7+n))-.10)*smoothstep(-a.w*.62,a.w*.05,d); }
  float R=1., calm=0., shine=0.;
  // All the drops at once. Where two come close, their edges flow together. Returns the distance and which way the surface slopes
  vec3 field(vec2 p){ float d=1e5; vec2 g=vec2(0.,1.); for(int i=0;i<${Wa};i++){ if(i>=n) break; vec4 a=A[i], b=B[i]; float e; vec2 f; if(b.x>.002){ float n=float(i)*1.7; e=bristle(p,a,b,n); f=vec2(bristle(p+vec2(1.,0.),a,b,n),bristle(p+vec2(0.,1.),a,b,n))-e; } else { vec2 o=plump(p-a.xy,a); o.x-=along(o.x,b.z); float l=length(o); e=l-a.w; f=o/max(l,1e-3); } float h=clamp(.5+.5*(d-e)/join,0.,1.); d=mix(d,e,h)-join*h*(1.-h); g=mix(g,f,h); R=mix(R,a.w,h); calm=mix(calm,b.y,h); shine=mix(shine,b.w,h); } return vec3(d,g); }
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
    float s=0.; if(a<1.){ float u=1.-smoothstep(-far*.5,far*1.25,field(p-vec2(far*.06,far*.42)).x), v=1.-smoothstep(-1.,far*.28,f.x); s=(u*u*.17+v*.10)*(1.-calm*.8)*(1.-night); } gl_FragColor=vec4(c*a+vec3(.045,.047,.06)*s*(1.-a),a+s*(1.-a)); }`,Jy=(n,e)=>n<.5?0:(n+e)/((1+e/n)**5-1)**.2,lc=null,vu=null;function Ky(){let n=()=>Array.from({length:Wa},()=>new Et);lc=new Rt({depthTest:!1,depthWrite:!1,blending:Vt,uniforms:{size:{value:new Qe},A:{value:n()},B:{value:n()},n:{value:0},join:{value:10},night:{value:0},metal:{value:0},far:{value:20},t:{value:0}},vertexShader:"varying vec2 q; void main(){ q=vec2(uv.x,1.-uv.y); gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:Zy}),vu=new Gt;let e=new ft(new Yt(2,2),lc);e.frustumCulled=!1,vu.add(e)}function qa(n,e,t,i,s,{join:r=10,far:a=20,look:o="liquid",t:c=0}={}){let l=s.filter(y=>y.r>.4).slice(0,Wa),f=Math.round(e*i),d=Math.round(t*i);if(!l.length||!f||!d)return!0;let u=Li(f,d);if(!u){for(let y of l)n.fillStyle=y.calm>.5?o==="night"?"#1d2023":"#e4e5e3":o==="night"?"#e8e9e7":"#0b0c0d",n.beginPath(),n.roundRect(y.x-y.half-y.r,y.y-y.r,(y.half+y.r)*2,y.r*2,y.r),n.fill();return!1}lc||Ky();let m=lc.uniforms;return l.forEach((y,P)=>{m.A.value[P].set(y.x*i,y.y*i,Math.max(0,y.half)*i,y.r*i),m.B.value[P].set(y.spike||0,y.calm||0,Jy(Math.max(0,y.half)*i,y.r*i),y.shine||0)}),m.n.value=l.length,m.size.value.set(f,d),m.join.value=r*i,m.far.value=a*i,m.night.value=+(o==="night"),m.metal.value=+(o==="mercury"),m.t.value=c,Di(u,vu,n,f,d,0,0,e,t),!0}var Xa=()=>document.body.classList.contains("dark"),Ls=()=>document.body.dataset.look||"liquid",Is=n=>(n=le(n),n*n*(3-2*n)),yu=n=>1-(1-le(n))**3,Ya=n=>{let e=document.createElement("template");return e.innerHTML=n.trim(),e.content.firstChild},uc=n=>{let e=Math.min(devicePixelRatio||1,2),t=n.clientWidth,i=n.clientHeight;if(!t||!i)return null;(n.width!==Math.round(t*e)||n.height!==Math.round(i*e))&&(n.width=Math.round(t*e),n.height=Math.round(i*e));let s=n.getContext("2d");return s.setTransform(e,0,0,e,0,0),s.clearRect(0,0,t,i),[s,t,i]},jy=["0041","0042","0043","0044","0045","0046"],Qy=["0041","0042","0042","0044","0045","0099"],e_=[[0,0],[1,1],[3,3],[4,4]],t_={L:[0,1,2,3,4,5],R:[0,1,1.45,3,4,6]};function Fp(){let n=Ya('<div class="film" style="--long:2.4"><div class="still orders"><canvas aria-hidden="true"></canvas><div class="heads"><div><b>6</b><span>paid orders</span></div><div class="mid"><b>=</b><span>The totals match</span></div><div><b>6</b><span>jobs in the queue</span></div></div><div class="board" aria-hidden="true"></div><p class="says" role="status"></p></div></div>'),e=n.querySelector("canvas"),t=n.querySelector(".board"),i=n.querySelector(".says"),[s,r,a]=n.querySelectorAll(".heads>div"),o=[...jy.map((d,u)=>({n:d,i:u,side:"L"})),...Qy.map((d,u)=>({n:d,i:u,side:"R"}))].map(d=>({...d,e:t.appendChild(Ya(`<i class="card">${d.n}</i>`)),at:t_[d.side][d.i],pair:e_.some(u=>u[d.side==="L"?0:1]===d.i),turn:d.i*2+(d.side==="R"?1:0)})),c="",l=!1;function f(d,u,m=1,y=0){let P=uc(e);if(!P)return;let[v,h,M]=P,A=t.clientWidth,w=t.clientHeight,R=t.offsetLeft,C=t.offsetTop,I=A/3,b=Math.min(w/6,88),g=b*.76,T=le(I*.52,Math.min(78,I*.8),g*2.15),S=Math.min(28,Math.max(19,innerHeight*.029))*2.5,x=(d-.04)/.88*7,E=A/2,p=b*3,_=Ls()==="night",L=[],D=o.map(G=>le((m-.42-G.turn*.026)/.3)),N=D.reduce((G,q)=>G+1-Is(q),0),F=Math.min(w*.42,I*.8,Math.sqrt(N*T*g*.9/Math.PI)),O=0;l=!1,o.forEach((G,q)=>{let X=Is(D[q]),z=x-G.at,$=G.side==="L"?I/2:A-I/2,Q=(G.i+.5)*b,re=G.pair?Is(z/.85):0,ie=Math.sin(re*Math.PI),ue=Math.sin(X*Math.PI),_e=G.pair?rn(.8,1.25,z):0,ge=G.pair?0:yu((z-.1)/.9),pe=it(E,it($,E,re),X),j=it(p,Q,X),fe=g/2,ve=it(Math.max(F,fe*.6),fe,le(X*2.6))*(1-.14*ie),Se=Math.max(0,T/2-fe)*le(X*1.6-.6)*(1+.55*ie+.55*rn(.7,1,re))+fe*.5*ue;L.push({x:R+pe,y:C+j,half:Se,r:ve*(1-(A<600?.24:.17)*ge)*(G.side==="R"?1-_e:1),spike:ge*.31,calm:_e,shine:_?ge:0}),ge>.01&&(l=!0),_e>.5&&G.side==="L"&&O++;let me=G.pair?Math.abs(pe-E)*2/S:9;G.e.style.transform=`translate3d(${(me<1.2?E:pe).toFixed(2)}px,${j.toFixed(2)}px,0) translate(-50%,-50%) scale(${1-ge*(A<600?.16:.04)})`,G.e.style.opacity=rn(.86,1,X)*Math.max(rn(1.4,1.9,me),G.side==="L"?1-rn(.45,1,me):0),G.e.classList.toggle("done",_e>.5),G.e.classList.toggle("odd",ge>.3)}),n.classList.toggle("plain",!qa(v,h,M,e.width/h,L,{join:Math.min(g*.42,(b-g)*1.6),far:le(g*.26,9,16),look:Ls(),t:y/1e3}));let k=x<0?0:x<6.4?1:2,W=k+":"+O;if(W===c)return;c=W,n.dataset.phase=k;let V=(G,q,X)=>{G.firstElementChild.textContent=q,G.lastElementChild.textContent=X};k?(V(r,String(O),"matched"),k===2?(V(s,"2","missing jobs"),V(a,"2","extra jobs")):(V(s,"6","paid orders"),V(a,"6","jobs in the queue"))):(V(s,"6","paid orders"),V(r,"=","The totals match"),V(a,"6","jobs in the queue")),i.textContent=k===2?"0043 and 0046 have no job. 0042 is in the queue twice, and nobody paid for 0099.":k?"Now compare them one order at a time.":"Counting tells you nothing is wrong."}return{root:n,draw:f,scrub:!0,alive:()=>l}}var er=[[6,42,[0,0,3,0,0,0],"Supply agreement","Revise the indemnity clause"],[48,66,[1,1,1],"Supply agreement","Emails on the new clause"],[90,120,[2,2,2,2,2],"Lease dispute","Call with landlord\u2019s counsel"],[126,198,[3,3,0,3,3,3,0,3,3,0,0,0],"Lease dispute","Research notice periods"],[252,264,[1,1],"Lease dispute","Book a room for the inspection","Not billable to this client"],[270,378,[0,0,0,1,0,0,0,0,1,0,0,0,0,1,0,0,0,0],"Supply agreement","Draft the closing checklist"],[396,420,[2,2,2,2],"Supply agreement","Call on the closing date"],[432,480,[1,0,0,0,3,0,0,0],"Lease dispute","Reply to the inspection report"]],n_=["Documents","Email","Calls","Web"],cc=540;function Np(){let n=Ya(`<div class="film" style="--long:2.7"><div class="still day"><div class="sum"><b>0.0</b><span>billable hours</span><time>9:00</time></div><canvas aria-hidden="true"></canvas><ol class="entries">${er.map(([c,l,,f,d,u])=>`<li><b>${((l-c)/60).toFixed(1)}</b><div><span>${d}</span><small>${u||f}</small></div></li>`).join("")}</ol></div></div>`),e=n.querySelector("canvas"),t=n.querySelector(".sum b"),i=n.querySelector("time"),s=[...n.querySelectorAll("li")],r=er.flatMap(([c,,l],f)=>l.reduce((d,u,m)=>{let y=d[d.length-1];return y?.lane===u?y.n++:d.push({e:f,i:m,n:1,lane:u,at:c+m*6}),d},[])),a="";function o(c,l,f=1){let d=uc(e);if(!d)return;let[u,m,y]=d,P=e.getBoundingClientRect(),v=s[0].getBoundingClientRect().left-P.left,h=m-v*2,M=le(Is((f-.5)/.5)*.12+c/.93*.88)*cc,A=h<600,w=A?0:104,R=(h-w)/90,C=V=>w+V/6*R,I=A?y<600?7:12:14,b=A?y<600?28:32:Math.min(48,y*.068),g=A?9:Math.min(20,b*.42),T=A?.7:1.5,S=V=>{u.font=`400 ${V}px "Inter Tight",system-ui,sans-serif`};u.translate(v,0),u.textBaseline="middle";for(let V=0;V<4;V++){let G=I+b*(V+.5);u.strokeStyle=Xa()?"rgba(255,255,255,.16)":"rgba(11,12,13,.12)",u.lineWidth=1,u.beginPath(),u.moveTo(w,G+.5),u.lineTo(h,G+.5),u.stroke(),u.fillStyle=Xa()?"#9a9fa4":"#666a6e",S(A?13:b<24?14:16),u.fillText(n_[V],0,A?G-14:G)}let x=C(M),E=[],p=s.map(V=>{let G=V.getBoundingClientRect();return[G.left-P.left-v,G.top-P.top+G.height/2,G.width,G.height]}),_=A?12:le(p[0][3]*.46,12,28),L=V=>{let G=er[V][2].length,[q,X,z]=p[V];return A?[q+z-G*R,X]:[q+80,X]},D=V=>le((M-er[V.e][1]-V.i*1.1)/36),N=(V,G,q,X,z)=>{if(q>.8){let $=Math.min(q,X)/2;E.push({x:v+V+q/2,y:G,half:q/2-$,r:$,calm:z?1:0,shine:Xa()&&!z?1:0})}};er.forEach(([,V,G,,,q],X)=>{let z=le((M-V-10)/26),$=Is((M-V-G.length*1.1-24)/14),[Q,re]=L(X);$>0&&N(Q+G.length*R*(1-$)/2,re,G.length*R*$,_,q),s[X].style.setProperty("--k",z),s[X].style.setProperty("--in",`${(1-yu(z))*14}px`),s[X].full=$>=1});for(let V of r){let G=!!er[V.e][5],q=D(V),X=C(V.at),z=I+b*(V.lane+.5),[$,Q]=L(V.e),re=V.n*R-T;if(u.fillStyle=Xa()?`rgba(255,255,255,${.22-.07*q})`:`rgba(11,12,13,${.16-.05*q})`,u.beginPath(),u.roundRect(X,z-g/2,re,g,Math.min(re,g)/2),u.fill(),!q)N(X,z,Math.min(re,x-X),g,G);else if(!s[V.e].full){let ie=Is(q/.56),ue=Is((q-.34)/.66);N(it(X,$+V.i*R,ie),it(z,Q,ue),it(re,V.n*R,ie),it(g,_,rn(.5,1,q)),G)}}u.translate(-v,0),qa(u,m,y,e.width/m,E,{join:A?5:11,far:A?6:9,look:Ls()}),u.translate(v,0);let F=rn(cc-1,cc,M);if(u.globalAlpha=1-F,u.fillStyle=Xa()?"#f3f3ef":"#0b0c0d",A)for(let V=0;V<4;V++)u.fillRect(x-.75,I+b*(V+.5)-5,1.5,13);else u.fillRect(x-.5,0,1,I+b*4+4);u.globalAlpha=1;let O=er.reduce((V,[G,q,,,,X])=>V+(M>q+14&&!X?(q-G)/60:0),0).toFixed(1),k=Math.min(M,cc)+540,W=`${((k/60|0)+11)%12+1}:${String(Math.floor(k%60/6)*6).padStart(2,"0")}`;a!==O+W&&(a=O+W,t.textContent=O,i.textContent=W)}return{root:n,draw:o,scrub:!0}}function Up(n,e){let t=0,i=!0,s=n.map(a=>({d:a,p:-1,q:0}));for(let a of s)a.d.poke=()=>{a.live=!1};function r(a){requestAnimationFrame(r);let o=Math.min(.05,(a-t)/1e3||.016);if(t=a,!(document.hidden||!i))for(let c of s){let l=c.d.root.getBoundingClientRect(),f=innerHeight;if(!l.height||l.top>f||l.bottom<0){l.height&&(c.p=c.q=l.top>0?0:1),c.live=!1;continue}let d=e?1:le(-l.top/(l.height-f)),u=e?1:le(1-l.top/f),m=c.p+c.q,y=1-Math.exp(-o*9);c.p=c.p<0||e?d:c.p+(d-c.p)*y,c.q=e?1:c.q+(u-c.q)*y,Math.abs(c.p-d)<1e-4&&(c.p=d),Math.abs(c.q-u)<1e-4&&(c.q=u);let P=innerWidth+"x"+f;(c.d.scrub?c.p+c.q!==m||!e&&c.d.alive?.()||!c.live||c.size!==P:!c.d.still||!c.live||c.size!==P)&&c.d.draw(c.p,o,c.q,e?0:a),c.live=!0,c.size=P}}return requestAnimationFrame(r),{pause(a){i=!a},redraw(){for(let a of s)a.live=!1}}}var Dp=[["Model A",[11,26]],["Model B",[]]],$a=40;function kp({reduced:n}={}){let e=Ya(`<div class="tally" data-days="false"><div class="pick" role="group" aria-label="How the work arrived"><button aria-pressed="true">All at once</button><button aria-pressed="false">Day by day</button></div>${Dp.map(([y])=>`<div class="model"><p><b>40</b><span>of 40 right<br>${y}</span></p><canvas aria-hidden="true"></canvas></div>`).join("")}<p class="says" role="status"></p></div>`),t=[...e.querySelectorAll(".pick button")],i=e.querySelector(".says"),s=[...e.querySelectorAll(".model")].map((y,P)=>({c:y.querySelector("canvas"),b:y.querySelector("b"),bad:Dp[P][1],x:-999,y:-999,near:0,over:!1})),r=!1,a=0,o=n?1:0,c=0,l=!1,f=!0,d=y=>{r=y,e.dataset.days=y,t.forEach((P,v)=>P.setAttribute("aria-pressed",!!v===y)),i.textContent=y?"Then the requests came in one day at a time. Model\xA0A got two customers wrong. In both, a second request could have been a reminder or another order.":"With the whole month in front of them, both models got every invoice right to the cent.",f=!0,m.poke?.()};t.forEach((y,P)=>y.addEventListener("click",()=>{l=!0,d(!!P)}));for(let y of s){y.c.addEventListener("pointermove",P=>{let v=y.c.getBoundingClientRect();y.x=P.clientX-v.left,y.y=P.clientY-v.top,y.over=!0,f=!0,m.poke?.()});for(let P of["pointerleave","pointercancel"])y.c.addEventListener(P,()=>{y.over=!1,f=!0,m.poke?.()})}function u(y,P,v,h){v>.12&&(o=Math.min(1,o+P/1.5)),v>.36&&(c+=P),!l&&!r&&(n?v>.2:c>1.5)&&d(!0);let M=+r;a=n?M:M>a?Math.min(1,a+P/1.8):Math.max(0,a-P/.7);let A=a!==M||o<1;for(let w of s){let R=uc(w.c);if(!R)continue;let[C,I,b]=R,g=I>640?20:10,T=$a/g,S=I/g,x=b/T,E=Math.min(S,x)*.31,p=[],_=w.over?1:0;w.near+=(_-w.near)*(1-Math.exp(-P*10)),Math.abs(_-w.near)>.01?A=!0:w.near=_;for(let D=0;D<$a;D++){let N=D/$a,F=yu((o*1.7-N*.7)/.9),O=w.bad.includes(D),k=le((a*1.25-N)/.16),W=Math.sin(k*Math.PI),V=O?Is((a*1.25-N-.04)/.2):0,G=(D%g+.5)*S,q=(Math.floor(D/g)+.5)*x,X=w.x-G,z=w.y-q,$=w.near*Math.exp(-(X*X+z*z)/(S*S*2.6));G+=X*$*.22,q+=z*$*.22,p.push({x:G,y:q-W*E*.5,half:0,r:F*E*(1+.18*$-.1*W+.16*V),spike:V*.3,shine:Ls()==="night"?V:0})}qa(C,I,b,w.c.width/I,p,{join:E*.7,far:E*.55,look:Ls(),t:h/1e3});let L=$a-w.bad.filter(D=>a*1.25-D/$a>.12).length;w.b.textContent!==String(L)&&(w.b.textContent=L)}f=A||a>.2||s.some(w=>w.over)||!l&&!r}let m={root:e,draw:u,scrub:!0,alive:()=>f};return d(!1),m}var hc=[["1.6","Draft the answer to the amended complaint"],["0.4","Call with the client about case strategy"],["1.2","Prepare responses to the first interrogatories"]],i_="3.2";function Op({reduced:n}={}){let e=Ya(`<div class="split" data-cut="false"><div class="stage"><canvas aria-hidden="true"></canvas><b class="whole">${i_}</b>${hc.map(([b])=>`<b class="bit">${b}</b>`).join("")}<p class="block">${hc.map(([,b],g)=>g?b[0].toLowerCase()+b.slice(1):b).join("; ")}.</p>${hc.map(([,b])=>`<p class="task">${b}</p>`).join("")}</div><div class="rule"><p class="says" role="status"></p><button></button></div></div>`),t=e.querySelector("canvas"),i=e.querySelector(".stage"),s=e.querySelector(".whole"),r=[...e.querySelectorAll(".bit")],a=[...e.querySelectorAll(".task")],o=e.querySelector(".block"),c=e.querySelector(".says"),l=e.querySelector("button"),f=hc.map(([b])=>+b),d=f.reduce((b,g)=>b+g),u=!1,m=0,y=0,P=0,v=!1,h=!0,M=0,A=0,w=0,R=b=>{u=b,e.dataset.cut=b,c.textContent=b?"One entry per task. A lawyer looks it over and accepts.":"Client rule: no block billing. PointOne catches the entry before it reaches a bill.",l.textContent=b?"Put it back":"Split the entry",h=!0,I.poke?.()};l.addEventListener("click",()=>{v=!0,R(!u)});function C(b,g,T){T>.42&&(P+=g),!v&&!u&&(n?T>.2:P>2)&&R(!0);let S=+u;if(n)m=S;else{let _e=g/4;for(let ge=0;ge<4;ge++)y+=((S-m)*60-y*11)*_e,m+=y*_e;Math.abs(S-m)<5e-4&&Math.abs(y)<.005&&(m=S,y=0)}let x=t.offsetLeft,E=t.clientWidth+x*2,p=E<700,_=p?27:Math.min(46,E*.034);if(E!==M){M=E;let ue=p?_+8:_+14;a.forEach(_e=>{_e.style.width=`${p?E:(E-E*.07)/3}px`}),A=ue+_+(p?12:26)+o.offsetHeight,w=p?ue+236+_+8+a[2].offsetHeight:ue+_+26+Math.max(...a.map(_e=>_e.offsetHeight)),t.style.height=`${Math.max(A,w)}px`}i.style.height=`${it(A,w,le(m)).toFixed(1)}px`;let L=uc(t);if(!L)return;let[D,N,F]=L,O=p?E*.94:E*.66,k=(O-_*0)/d,W=p?0:E*.035,V=[],G=0,q=(E+W)/3,X=p?_+8:_+14,z=Math.max(0,m),$=G,Q=le((z-.02)/.5),re=f.map((ue,_e)=>{let ge=ue*k,pe=$;$+=ge;let j=_e?pe-_:pe,fe=pe+ge+(_e<2?_:0),ve=p?0:_e*q,Se=Math.max(ge*(p?.98:Math.min(1,(q-W)/(f[0]*k))),_*2),me=it(j,ve,z),Ze=it(fe,ve+Se,z),Ve=it(X,p?X+_e*118:X,z);return[me,Ze,Ve]});if(Q<=0)V.push({x:(re[0][0]+re[2][1])/2-x,y:X,half:(re[2][1]-re[0][0])/2-_,r:_,shine:+(Ls()==="night")});else for(let[ue,_e,ge]of re)V.push({x:(ue+_e)/2-x,y:ge,half:Math.max(0,(_e-ue)/2-_),r:_*(1-.1*Math.sin(le(z)*Math.PI)),shine:+(Ls()==="night")});qa(D,N,F,t.width/N,V,{join:.5+_*.85*Math.sin(le(z*1.1)*Math.PI),far:le(_*.34,9,16),look:Ls()});let ie=(ue,_e,ge,pe)=>{ue.style.transform=`translate3d(${_e.toFixed(1)}px,${ge.toFixed(1)}px,0)`,ue.style.opacity=le(pe).toFixed(3)};ie(s,G+_*1.4-s.offsetWidth/2,X,1-z*3),re.forEach(([ue,_e,ge],pe)=>{ie(r[pe],Math.min(ue+_*1.4,(ue+_e)/2)-r[pe].offsetWidth/2,ge,(z-.55)*3),ie(a[pe],p?0:pe*q,ge+_+(p?8:26),(z-.6)*3)}),ie(o,0,X+_+(p?12:26),1-z*2.6),h=m!==S||!v&&!u}let I={root:e,draw:C,scrub:!0,alive:()=>h};return R(!1),I}var Bt=n=>document.getElementById(n),Qi=document.body,Xp=n=>[...document.querySelectorAll(n)],Tu=n=>n.getBoundingClientRect(),ci=()=>innerHeight,bi=matchMedia("(prefers-reduced-motion: reduce)").matches,Qa=matchMedia("(pointer: coarse)").matches,$p=(n,e)=>{try{if(e===void 0)return localStorage.getItem(n);localStorage.setItem(n,e)}catch{return null}},Yp=matchMedia("(max-width:700px) and (orientation:portrait),(max-width:700px) and (min-height:501px)"),s_=matchMedia("(max-height:500px) and (orientation:landscape)"),Mu=Object.fromEntries(vs.map(n=>[n.id,n.name])),Bp=n=>yi.indexOf(n),r_=(()=>{try{let n=document.createElement("canvas").getContext("webgl2",{failIfMajorPerformanceCaveat:!0});if(!n)return!0;let e=n.getExtension("WEBGL_debug_renderer_info"),t=String(n.getParameter(e?e.UNMASKED_RENDERER_WEBGL:n.RENDERER));return n.getExtension("WEBGL_lose_context")?.loseContext(),/swiftshader|llvmpipe|softpipe|basic render|software/i.test(t)}catch{return!0}})();if(r_){let n=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(e,...t){return/webgl/.test(e)?null:n.call(this,e,...t)},fh((e,t,...i)=>{/WebGL context/.test(t)||console[e](t,...i)})}for(let n of yi)n==="lab"?Bt(n).querySelector(".intro")||Bt(n).insertAdjacentHTML("afterbegin",Yh[n]()):Bt(n).innerHTML=Yh[n]();var a_={orders:Fp,billing:kp,day:Np,split:Op},o_=Xp("[data-film]").map(n=>{let e=a_[n.dataset.film]({reduced:bi});return n.replaceWith(e.root),e}),Zr=Up(o_,bi),pc={games:["desert","magnet","sling","four","balance","go","hockey","route","mirrors"],minds:["drive","walk","learn","write","slime"],sims:["water","ink","snow","bridge","wind","strings","flock","coral","prism","pendulums","galaxies","market"]},zp={drive:"Try driving",water:"Explore water"},l_=n=>n==="desert"?"":`<article class="tile${{water:" big far",drive:" big",market:" wide"}[n]||""}"><div class="pic" data-toy="${n}"><canvas aria-hidden="true"></canvas>${zp[n]?`<span class="cue" aria-hidden="true">${zp[n]}</span>`:""}</div><h3><a href="${nn("lab-"+n)}">${Ks[n].name}</a></h3><p>${Ks[n].line}</p></article>`;for(let n in pc)Bt(n).insertAdjacentHTML("beforeend",pc[n].map(l_).join(""));var Ka=Xp("#tabs button"),bu="";function ja(n){if(n!==bu){bu=n;for(let e of Ka){let t=e.dataset.wall===n;e.setAttribute("aria-selected",t),e.tabIndex=t?0:-1,Bt(e.dataset.wall).hidden=!t}Ni.see()}}Ka.forEach((n,e)=>{n.addEventListener("click",()=>ja(n.dataset.wall)),n.addEventListener("keydown",t=>{let i={ArrowRight:1,ArrowLeft:-1}[t.key];if(!i)return;t.preventDefault();let s=Ka[(e+i+Ka.length)%Ka.length];ja(s.dataset.wall),s.focus()})});var c_=new URLSearchParams(location.search),h_=["liquid","mercury","night"],ir=c_.get("look")||$p("look")||"liquid";h_.includes(ir)||(ir="liquid");var kn=null,Rn="",On="",Au=!1,Ru=!1,Yn="",Hp=0,Zp=null,wu=innerWidth,Jp=Lp(Bt("menu"),{reduced:bi}),Kp=()=>{let n=ir==="night";Qi.dataset.look=ir,Qi.classList.toggle("dark",n),document.querySelector("meta[name=theme-color]").content=n?"#08090b":"#f6f6f4",Zr.redraw()};function sr(){let n=!!(Rn||Yn||On);kn&&(kn.on=!n,kn.drain(Rn?Math.min(1,.35+Math.max(0,scrollY/ci())):0),kn.see(!Yn&&!On&&(!Rn||scrollY<ci()*.85))),Qi.dataset.view=Yn?"essay":Rn,Bt("bar").classList.toggle("solid",Yn?scrollY>24:!!Rn&&scrollY>Bt("home").offsetTop-76),Qi.classList.toggle("named",!n&&kn?.at===0),Jp.set(Yn?3:Rn?Bp(Rn):kn?Bp(vs[kn.at].id):-1)}var jp=()=>{let n=Yn?ii.find(e=>e.id===Yn).title:On?On==="desert"?"Desert":Ks[On].name:Rn?Mu[Rn]:"";document.title=n?`${n}, Krish Sharma`:"Krish Sharma"};function u_(){if(innerWidth!==wu)return;let n=ci();for(let e of[Bt("post"),...yi.map(Bt)]){let t=Tu(e);if(t.height&&t.top<=n/2&&t.bottom>n/2){Zp={e,f:(n/2-t.top)/t.height};return}}}var Vp=0,Za=0;function f_(){let n=scrollY,e=n-Vp;if(Vp=n,!e)return;Za=e>0==Za>0?Za+e:e,!(Rn||Yn)||n<ci()*.4||Yp.matches&&n+ci()>document.documentElement.scrollHeight-140||Za<-14?Qi.classList.remove("reading"):Za>30&&Qi.classList.add("reading")}addEventListener("scroll",()=>{Ru||(u_(),sr(),f_(),Ni.see())},{passive:!0});addEventListener("resize",()=>{let n=Zp,e=Qa&&innerWidth!==wu&&!Ru;wu=innerWidth,Zr.redraw(),e&&n&&requestAnimationFrame(()=>{let t=Tu(n.e);t.height&&scrollTo({top:t.top+scrollY+n.f*t.height-ci()/2,behavior:"instant"})})});document.fonts?.ready.then(()=>Zr.redraw());var d_="cubic-bezier(.6,.02,.1,1)",p_=(n,e)=>`inset(${n.top}px ${innerWidth-n.right}px ${e===void 0?ci()-n.bottom+"px":`calc(${e}px - ${n.bottom}px)`} ${n.left}px round ${typeof n.round=="string"?n.round:Math.max(0,n.round||0)+"px"})`;function fc(n,e,t,i,s,r){if(n.getAnimations().forEach(o=>o.cancel()),bi||!e||!n.animate)return i?.();let a=n.animate([{clipPath:p_(e,s),opacity:r?0:1},...r?[{opacity:1,offset:.3}]:[],{opacity:1,clipPath:`inset(0px 0px ${s===void 0?"0px":s-ci()+"px"} 0px round 0px)`}],{duration:720,easing:d_,direction:t?"reverse":"normal",fill:"both"});a.onfinish=()=>{i?.(),a.cancel()}}var Ni=Ip({touch:Qa,reduced:bi,onleave:()=>Cu()}),tr=Ap({touch:Qa,reduced:bi,onleave:()=>Cu()}),m_=n=>document.querySelector(`a[href="${nn("lab-"+n)}"]`).closest(".tile").querySelector(".pic"),dc=n=>{let e=Tu(n);return e.height&&e.bottom>40&&e.top<ci()-40?e:null};function _u(n){if(n===On)return;let e=On;ja(Object.keys(pc).find(s=>pc[s].includes(n||e)));let t=m_(n||e);if(e==="desert"&&Ni.open(!1),On=n,Ru=!!n,jp(),n){e&&e!=="desert"&&tr.exit();let s=dc(t);if(document.documentElement.style.overflow="hidden",Zr.pause(!0),n==="desert"){if(Qi.classList.add("playing"),!Ni.open(!0))return Cu();fc(Bt("arena"),s)}else{Ni.hide(),tr.enter(n);let r=()=>{On===n&&Qi.classList.add("playing")};s?fc(Bt("room"),s,!1,r):r()}return sr()}Qi.classList.remove("playing"),document.documentElement.style.overflow="",Zr.pause(!1),Au=!1;let i=t.closest(".tile").querySelector("a");if(dc(t)||t.closest(".tile").scrollIntoView({block:"center",behavior:"instant"}),e!=="desert"){let s=dc(t);s&&!bi?fc(Bt("room"),s,!0,()=>{On||tr.exit()}):tr.exit()}i.focus({preventScroll:!0}),sr(),Ni.see()}function Cu(){let n=On,e=()=>{history.replaceState(null,"",nn("lab")),xc()};if(!Au)return e();history.back(),setTimeout(()=>{On===n&&e()},400)}Bt("lab").addEventListener("click",n=>{n.target.closest(".tile a")&&!(n.metaKey||n.ctrlKey||n.shiftKey)&&(Au=!0)});var g_="cubic-bezier(.16,.9,.2,1)",Gp=n=>vs.findIndex(e=>e.id===n),Ja=null;function x_(n){if(n===Rn)return;let e=Rn,t=Bt("home"),i=()=>{Ja=null,t.hidden=!0;for(let r of yi)Bt(r).classList.remove("now")};if(Rn=n,Ja?.cancel(),Ja=null,!n){kn.to(mc?0:Gp(e),!0);let r=Math.min(scrollY,ci());if(scrollTo({top:0,behavior:"instant"}),sr(),bi||!t.animate)return i();Ja=t.animate([{transform:`translateY(${-r}px)`},{transform:`translateY(${ci()*.4}px)`}],{duration:520,easing:"cubic-bezier(.5,0,.3,1)"}),Ja.onfinish=i;return}t.hidden=!1;for(let r of yi)Bt(r).classList.toggle("now",r===n);let s=yi[(yi.indexOf(n)+1)%yi.length];Bt("onward").href=nn(s),Bt("onward").innerHTML=`<b>${Mu[s]}</b><span>${vs.find(r=>r.id===s).text}</span>`,Bt("onward").setAttribute("aria-label","Next: "+Mu[s]),nr||scrollTo({top:0,behavior:"instant"}),kn.to(Gp(n),nr),sr(),Zr.redraw(),Ni.see(),!(nr||bi||!t.animate)&&t.animate([{transform:`translateY(${ci()*.4}px)`},{transform:"none"}],{duration:1100,delay:e?220:0,easing:g_,fill:"backwards"})}var nr=!0,mc=!1,Su=n=>n===""||yi.includes(n)||n==="lab-desert"||n?.startsWith("lab-")&&!!Ks[n.slice(4)]||ii.some(e=>e.id===n),v_={work:"constant",contact:"about"};function gc(){let n=decodeURIComponent(location.hash.slice(1)),e=v_[n]||n;if(n&&Su(e))return history.replaceState(history.state,"",nn(e)+location.search),requestAnimationFrame(()=>{gc()===e&&scrollTo({top:0,behavior:"instant"})}),e;let t=qh(location.pathname);return Su(t)?t:""}var Qp=()=>history.replaceState({...history.state,y:Math.round(scrollY)},""),Wp=n=>{Qp(),history.pushState({},"",nn(n)),xc()};function xc(n=0){let e=gc(),t=e.startsWith("lab-")?e.slice(4):"",i=ii.find(r=>r.id===e),s=!!Yn;if(i){On&&_u(""),Yn||(Hp=scrollY);let r=document.querySelector(`#list a[href="${nn(e)}"]`),a=r&&dc(r);Yn=e,Bt("post").innerHTML=Ad(i),Bt("post").hidden=!1,Bt("home").hidden=!0,tr.quiet(!0),nr||(scrollTo({top:n,behavior:"instant"}),fc(Bt("post"),a,!1,null,Bt("post").offsetHeight))}else{let r=t?"lab":e,a=r!==Rn;Yn&&(Yn="",Bt("post").hidden=!0,Bt("home").hidden=!Rn,tr.quiet(!1)),On&&!t&&_u(""),a?x_(r):s&&!nr&&scrollTo({top:Hp,behavior:"instant"}),n&&r&&a&&scrollTo({top:n,behavior:"instant"}),t&&_u(t)}mc&&kn.to(0,!0),nr&&n&&scrollTo({top:n,behavior:"instant"}),nr=mc=!1,jp(),sr()}history.scrollRestoration="manual";addEventListener("pagehide",Qp);addEventListener("popstate",n=>xc(n.state?.y));document.addEventListener("click",n=>{let e=n.target.closest?.("a[href]");if(!e||n.defaultPrevented||n.button||n.metaKey||n.ctrlKey||n.shiftKey||n.altKey||e.target||e.origin!==location.origin||e.hash)return;let t=qh(e.pathname);if(!Su(t))return;n.preventDefault();let i=gc();t?t!==i?Wp(t):e.closest(".tile")||scrollTo({top:0,behavior:bi?"instant":"smooth"}):i?(mc=!0,Wp("")):kn.to(0)});ja("games");Kp();kn=Rd(Bt("lander"),{reduced:bi,touch:Qa,cards:vs,look:ir,upright:()=>Yp.matches,low:()=>s_.matches,tools:Bt("bar"),onstep:()=>{kn&&sr()},onlook:n=>{ir=n,$p("look",n),Kp()}});xc(history.state?.y);window.__room=tr;window.__nav=Jp;window.__home=kn;window.__page={get view(){return Rn},get look(){return ir},get group(){return bu},get here(){return gc()},showGroup:ja};new IntersectionObserver((n,e)=>{n.some(t=>t.isIntersecting)&&(e.disconnect(),setTimeout(()=>{Ni.build(),Ni.see()},Qa?800:1300))},{rootMargin:"130% 0px"}).observe(Bt("arena"));var Eu=new Set,qp=0;function e0(){document.hidden||!Eu.size||qp>5||(qp++,Eu.delete("world")&&Ni.mend())}document.addEventListener("webglcontextlost",n=>{Eu.add(n.target.id),setTimeout(e0,250)},!0);document.addEventListener("visibilitychange",()=>setTimeout(e0,250));
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
